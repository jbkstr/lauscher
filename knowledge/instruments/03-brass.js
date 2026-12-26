// Lauscher • Wissen – instruments/03-brass
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "brass", {
  title: text({
    "de": "Blechblasinstrumente",
    "en": "Brass",
    "fr": "Cuivres",
    "es": "Viento metal",
    "it": "Ottoni",
    "nl": "Koperblaasinstrumenten",
    "pl": "Dęte blaszane",
    "tr": "Bakır üflemeliler",
    "uk": "Мідні духові",
    "ur": "پیتل کے پھونک ساز (Brass)",
    "ar": "آلات النفخ النحاسية",
    sv: "Bleckblåsinstrument"
  }),
  subtitle: text({
    "de": "Naturtonreihe, Ventile, Züge & Dämpfer im Hörvergleich",
    "en": "Harmonic series, valves, slides & mutes in listening comparison",
    "fr": "Série harmonique, pistons, coulisse & sourdines en écoute comparée",
    "es": "Serie armónica, pistones, vara y sordinas en comparación auditiva",
    "it": "Serie degli armonici, pistoni, coulisse e sordine a confronto",
    "nl": "Natuurtonenreeks, ventielen, schuiven & dempers in luistervergelijking",
    "pl": "Alikwoty naturalne, wentyle, suwak i tłumiki w porównaniu słuchowym",
    "tr": "Doğuşkanlar serisi, pistonlar, kulis ve karşılaştırmalı susturucular",
    "uk": "Натуральні обертони, вентилі, куліса та сурдини у порівнянні",
    "ur": "اوورٹون سلسلہ، والوز، سلائیڈز اور میوٹس کا سماعتی موازنہ",
    "ar": "سلسلة التوافقيات، الصمامات، المنزلقة ومقارنة كواتم الصوت"
  }),
  icon: variants({de: "inst-brass"}),
  familyChart: variants({de: true}),
  intro: {
    tag: text({
      "de": "Lippenschwingung",
      "en": "Lip Vibration",
      "fr": "Vibration des lèvres",
      "es": "Vibración de los labios",
      "it": "Vibrazione delle labbra",
      "nl": "Liptrilling",
      "pl": "Wibracja warg",
      "tr": "Dudak titreşimi",
      "uk": "Вібрація губ",
      "ur": "ہونٹوں کی تھرتھراہٹ",
      "ar": "اهتزاز الشفتين"
    }),
    tagClass: "tag-lilac",
    chip: text({
      "de": "Naturtöne + Mechanik",
      "en": "Overtones + Tubing",
      "fr": "Harmoniques + Longueur de tube",
      "es": "Armónicos + longitud de tubo",
      "it": "Armonici + lunghezza del tubo",
      "nl": "Natuurtonen + mechaniek",
      "pl": "Alikwoty + długość rury",
      "tr": "Doğuşkanlar + boru uzunluğu",
      "uk": "Обертони + довжина трубки",
      "ur": "اوورٹونز + نلیاں",
      "ar": "التوافقيات + طول الأنبوب"
    }),
    heading: text({
      "de": "Nicht das Metall erzeugt den Ton – sondern die Lippen!",
      "en": "Not the Metal Vibrates — Your Lips Do!",
      "fr": "Ce n’est pas le métal qui vibre — ce sont vos lèvres !",
      "es": "No vibra el metal: ¡vibran tus labios!",
      "it": "Non vibra il metallo: vibrano le tue labbra!",
      "nl": "Niet het metaal trilt — maar je lippen!",
      "pl": "Nie drga metal — wibrują Twoje wargi!",
      "tr": "Titreşen metal değil, dudaklarındır!",
      "uk": "Звучить не метал — вібрують твої губи!",
      "ur": "دھات نہیں — آپ کے ہونٹ تھرتھراتے ہیں!",
      "ar": "المعدن لا يهتز — بل شفتاك هما مصدر الاهتزاز!"
    }),
    body: text({
      "de": "Bei Trompete, Horn, Posaune oder Tuba schwingen die zusammengepressten Lippen des Spielers direkt im Kessel- oder Trichtermundstück als schwingende Membran. Ohne Ventile kann ein Blechblasinstrument nur die jeweilige <strong>Naturtonreihe</strong> seiner Rohrlänge spielen (wie eine alte Signaltrompete). <strong>Ventile</strong> (Dreh- oder Pumpventile) oder ein <strong>Zug</strong> schalten in Sekundenbruchteilen zusätzliche Rohrschleifen zu und machen so alle 12 Halbtöne spielbar.",
      "en": "On trumpet, horn, trombone, or tuba, the player’s buzzed lips act as a living membrane pressed into a cup or funnel mouthpiece. With zero valves pressed, a brass horn plays only the natural <strong>harmonic overtone series</strong> of its tube length (like a bugle). <strong>Valves</strong> or a telescoping <strong>slide</strong> add calibrated loops of tubing on the fly to unlock all 12 chromatic pitches.",
      "fr": "À la trompette, au cor, au trombone ou au tuba, les lèvres du musicien agissent comme une membrane vivante contre l’embouchure. Sans actionner aucun piston, un cuivre ne joue que les <strong>harmoniques naturelles</strong> de son tube (comme un clairon). <strong>Pistons, palettes</strong> ou <strong>coulisse</strong> ajoutent instantanément des longueurs de tube calibrées pour obtenir les 12 notes chromatiques.",
      "es": "En la trompeta, la trompa, el trombón o la tuba, los labios del músico actúan como una membrana viva contra la boquilla. Sin accionar ningún pistón, un metal solo toca los <strong>armónicos naturales</strong> de su tubo (como una corneta). Los <strong>pistones, cilindros</strong> o la <strong>vara</strong> añaden al instante longitudes de tubo calibradas para obtener las 12 notas cromáticas.",
      "it": "Nella tromba, nel corno, nel trombone o nella tuba, le labbra del musicista agiscono come una membrana viva contro il bocchino. Senza azionare alcun pistone, un ottone suona solo gli <strong>armonici naturali</strong> del suo tubo (come una tromba militare). I <strong>pistoni, i cilindri</strong> o la <strong>coulisse</strong> aggiungono all’istante porzioni calibrate di tubo per ottenere tutte le 12 note cromatiche.",
      "nl": "Bij trompet, hoorn, trombone of tuba werken de tegen elkaar geperste lippen van de speler als een trillend membraan in het ketel- of trechtermondstuk. Zonder ventielen kan een koperblaasinstrument alleen de natuurlijke <strong>boventoonreeks</strong> van zijn buislengte spelen (zoals een signaaltrompet). <strong>Ventielen</strong> (draai- of pompventielen) of een uitschuifbare <strong>schuif</strong> schakelen razendsnel extra buislussen bij, zodat alle 12 chromatische tonen speelbaar worden.",
      "pl": "Na trąbce, waltorni, puzonie czy tubie napięte wargi grajka pełnią rolę żywego stroika w kociołkowatym ustniku. Bez użycia wentyli blacha gra wyłącznie naturalny <strong>szereg alikwotowy</strong> swojej rury (jak dawny róg myśliwski). <strong>Wentyle</strong> lub wysuwany <strong>suwak</strong> błyskawicznie wydłużają słup powietrza, dając pełną skalę chromatyczną.",
      "tr": "Trompet, korno, trombon veya tubada çalıcının dudakları ağızlığa karşı canlı bir zar gibi çalışır. Hiçbir pistona basmadan bir bakır üflemeli yalnızca borusunun <strong>doğal doğuşkanlarını</strong> (borazan gibi) çalar. <strong>Pistonlar, valfler</strong> veya <strong>kulis</strong>, 12 kromatik notanın tamamını elde etmek için anında hassas boru parçaları ekler.",
      "uk": "На трубі, валторні, тромбоні чи тубі саме напружені губи музиканта працюють живою мембраною в мундштуці. Без натиснутих вентилів мідний інструмент бере лише натуральний <strong>обертоновий звукоряд</strong> своєї трубки (як мисливський ріг). <strong>Вентилі</strong> або висувна <strong>куліса</strong> миттєво додають відрізки труби, відкриваючи всі 12 хроматичних нот.",
      "ur": "ٹرمپٹ، ہارن، ٹرامبون یا ٹیوبا میں نوازندے کے بند ہونٹ جھلّی کا کام کرتے ہیں۔ بغیر والو دبائے ساز صرف قدرتی <strong>ہارمونک اوورٹون سلسلہ</strong> بجا سکتا ہے۔ <strong>والوز</strong> یا <strong>سلائیڈ</strong> نلی کی لمبائی بڑھا کر تمام 12 سیمی ٹونز کھول دیتے ہیں۔",
      "ar": "في الترومبيت والهورن والترومبون والتوبا، تعمل شفتا العازف كغشاء حي مضغوط على المبسم. ودون الضغط على أي صمام، تعزف الآلة النحاسية <strong>سلسلة التوافقيات الطبيعية</strong> لطول أنبوبها فقط (مثل البوق العسكري). وتضيف <strong>الصمامات</strong> أو <strong>المنزلقة</strong> فوراً أطوالاً دقيقة من الأنبوب لإتاحة جميع النغمات الكروماتية الاثنتي عشرة."
    })
  },
  items: [
    {
      name: text({
        "de": "Trompete & Flügelhorn",
        "en": "Trumpet & Flugelhorn",
        "fr": "Trompette & Bugle (Flugelhorn)",
        "es": "Trompeta & fliscorno (flugelhorn)",
        "it": "Tromba & flicorno soprano (flugelhorn)",
        "nl": "Trompet & bugel",
        "pl": "Trąbka i skrzydłówka (flugelhorn)",
        "tr": "Trompet & flügelhorn",
        "uk": "Труба і флюгельгорн",
        "ur": "ٹرمپٹ اور فلوگل ہارن",
        "ar": "الترومبيت والفلوغلهورن (Trumpet & Flugelhorn)"
      }),
      icon: variants({de: "inst-trumpet"}),
      tag: text({
        "de": "Hoch-Blech (zylindrisch vs. konisch)",
        "en": "High Brass (Cylindrical vs. Conical)",
        "fr": "Cuivres aigus (Cylindrique vs Conique)",
        "es": "Metales agudos (cilíndrico vs. cónico)",
        "it": "Ottoni acuti (cilindrico vs. conico)",
        "nl": "Hoog koper (cilindrisch vs. conisch)",
        "pl": "Wysoka blacha (cylinder vs. stożek)",
        "tr": "Tiz bakırlar (silindirik vs. konik)",
        "uk": "Висока мідь (циліндр vs. конус)",
        "ur": "اونچا براس",
        "ar": "نحاسيات حادة (أسطواني مقابل مخروطي)"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "e – c³ (klingend)",
        "en": "E3 – C6 (sounding)",
        "fr": "Mi3 – Do6 (en son réel)",
        "es": "Mi3 – Do6 (en sonido real)",
        "it": "Mi3 – Do6 (in suono reale)",
        "nl": "E3 – C6 (klinkend)",
        "pl": "e – c³ (realnie)",
        "tr": "Mi3 – Do6 (gerçek ses)",
        "uk": "E3 – C6 (реальне звучання)",
        "ur": "E3 – C6",
        "ar": "E3 – C6 (الصوت الفعلي)"
      }),
      rangeMidi: variants({de: [52, 84]}),
      tuning: text({
        "de": "Meist in B oder C",
        "en": "Most commonly in Bb or C",
        "fr": "Le plus souvent en Si♭ ou en Ut",
        "es": "Casi siempre en Si♭ o en Do",
        "it": "Quasi sempre in Si♭ o in Do",
        "nl": "Meestal in Bes of C",
        "pl": "Najczęściej w B lub C",
        "tr": "Çoğunlukla Si♭ veya Do",
        "uk": "Найчастіше в Bb або C",
        "ur": "عموماً Bb یا C میں",
        "ar": "غالباً في Bb أو C"
      }),
      role: text({
        "de": "Fanfaren, Bigband-Lead & glanzvolle Melodien",
        "en": "Fanfare shine, big-band lead & radiant melodies",
        "fr": "Éclat des fanfares, lead de big band & thèmes héroïques",
        "es": "Brillo de fanfarria, lead de big band y temas heroicos",
        "it": "Splendore di fanfara, lead di big band e temi eroici",
        "nl": "Fanfares, bigband-lead & stralende melodieën",
        "pl": "Fanfary, lead w big-bandzie i lśniące melodie",
        "tr": "Fanfar ihtişamı, big band liderliği ve kahramanlık temaları",
        "uk": "Блиск фанфар, лід у біг-бенді та яскраві мелодії",
        "ur": "فین فیئر چمک، بگ بینڈ لیڈ اور روشن دھنیں",
        "ar": "بريق الفانفار، قيادة البيغ باند، والألحان البطولية"
      }),
      earTip: text({
        "de": "Die Trompete strahlt hell, scharf und signalhaft; das Flügelhorn klingt bei denselben Tönen spürbar weicher, dunkler und samtiger.",
        "en": "The trumpet shines bright, sharp, and heraldic; on the very same notes the flugelhorn sounds noticeably softer, darker, and more velvety.",
        "fr": "La trompette brille avec éclat et mordant ; sur les mêmes notes, le bugle sonne nettement plus doux, sombre et velouté.",
        "es": "La trompeta brilla luminosa y cortante; en las mismas notas, el fliscorno suena claramente más suave, oscuro y aterciopelado.",
        "it": "La tromba squilla chiara, tagliente e brillante; sulle stesse note il flicorno suona sensibilmente più morbido, scuro e vellutato.",
        "nl": "De trompet klinkt helder, scherp en signaalachtig; bij precies dezelfde tonen klinkt de bugel merkbaar zachter, donkerder en fluweelachtiger.",
        "pl": "Trąbka świeci jasno, ostro i sygnałowo; skrzydłówka w tej samej skali brzmi wyraźnie miękcej, ciemniej i bardziej aksamitnie.",
        "tr": "Trompet parlak, keskin ve işaret verir gibi çınlar; flügelhorn aynı notalarda belirgin biçimde daha yumuşak, koyu ve kadifemsidir.",
        "uk": "Труба сяє яскраво, гостро й сигнально; флюгельгорн на тих самих нотах звучить помітно м’якше, темніше й оксамитовіше.",
        "ur": "ٹرمپٹ تیز، چمکدار اور بگل کی طرح گونجتا ہے؛ فلوگل ہارن انہی سُروں پر نمایاں طور پر نرم، گہرا اور مخملی لگتا ہے۔",
        "ar": "يشعّ الترومبيت بحدة ساطعة وإشارية؛ بينما يبدو الفلوغلهورن على النغمات نفسها أنعم وأكثر دكنة ومخملية."
      }),
      desc: text({
        "de": "Die Trompete hat auf fast 2/3 ihrer Länge ein eng-zylindrisches Rohr: Das macht den Klang bei Lautstärke scharf, strahlend und trompetend durchsetzungsfähig. Das verwandte <em>Flügelhorn</em> (weit-konisch) hat bei gleichem Tonumfang einen deutlich weicheren, dunkleren Jazz-Balladen-Klang.",
        "en": "About two-thirds of a trumpet’s tubing stays tightly cylindrical before flaring out — making loud notes bright, biting, and electric. The twin-sister <em>flugelhorn</em> tapers wider from end to end, wrapping the exact same notes in dark, warm jazz ballad velvet.",
        "fr": "Environ deux tiers du tube de la trompette restent étroitement cylindriques avant le pavillon — rendant les nuances fortes brillantes, tranchantes et électriques. Son cousin le <em>bugle</em> s’évase coniquement de bout en bout, enveloppant les mêmes notes d’un velours sombre idéal en ballade jazz.",
        "es": "Unos dos tercios del tubo de la trompeta son estrechamente cilíndricos antes de la campana, lo que hace los fuertes brillantes, cortantes y eléctricos. Su primo el <em>fliscorno</em> se ensancha cónicamente de punta a punta y envuelve las mismas notas en un terciopelo oscuro, ideal para baladas de jazz.",
        "it": "Circa due terzi del tubo della tromba sono strettamente cilindrici prima della campana, rendendo i forte brillanti, taglienti ed elettrici. Suo cugino, il <em>flicorno soprano</em>, si allarga conicamente da un capo all’altro e avvolge le stesse note in un velluto scuro, ideale per le ballate jazz.",
        "nl": "Ongeveer tweederde van de buis van een trompet is nauw en cilindrisch voordat hij wijd uitloopt: dat maakt harde noten helder, scherp en doordringend. De verwante <em>bugel</em> loopt over de hele lengte conisch wijder uit en hult precies dezelfde tonen in een donkere, warme jazzballadeklank.",
        "pl": "Blisko dwie trzecie rury trąbki pozostają wąsko cylindryczne przed rozszerzeniem czary — dlatego w głośnej dynamice dźwięk błyszczy ostro i przeszywająco. Krewny <em>flugelhorn</em> rozszerza się stożkowo od samego ustnika, otulając tę samą skalę ciepłym jazzowym matem.",
        "tr": "Trompet borusunun yaklaşık üçte ikisi kalaktan önce dar ve silindiriktir; bu da forte sesleri parlak, keskin ve elektrikli kılar. Kuzeni <em>flügelhorn</em> baştan sona konik olarak genişler ve aynı notaları caz baladları için ideal koyu bir kadifeye sarar.",
        "uk": "Майже дві третини трубки у труби вузькі й циліндричні перед розтрубом — тому форте звучить сліпуче, гостро й електрично. Близнюк <em>флюгельгорн</em> плавно розширюється конусом від початку до кінця, огортаючи ті самі ноти теплим джазовим оксамитом.",
        "ur": "ٹرمپٹ کی دو تہائی نلی تنگ سلنڈر رہتی ہے جو تیز آواز کو برقی اور چمکدار بناتی ہے۔ اس کا جڑواں <em>فلوگل ہارن</em> شروع ہی سے چوڑا کھلتا ہے اور جاز بیلڈز کو مخملی نرمی دیتا ہے۔",
        "ar": "يبقى نحو ثلثي أنبوب الترومبيت ضيقاً وأسطوانياً قبل الجرس، مما يجعل النغمات القوية لامعة وحادة ومكهربة. أما شقيقه <em>الفلوغلهورن</em> فيتسع بشكل مخروطي من البداية للنهاية، فيغلف نفس النغمات بمخمل داكن مثالي لمقطوعات الجاز الهادئة."
      }),
      demos: [
        {
          label: text({
            "de": "Trompeten-Fanfare (strahlend)",
            "en": "Trumpet Fanfare (Bright)",
            "fr": "Fanfare de trompette (éclatante)",
            "es": "Fanfarria de trompeta (brillante)",
            "it": "Fanfara di tromba (brillante)",
            "nl": "Trompetfanfare (stralend)",
            "pl": "Fanfara trąbki (promienna)",
            "tr": "Trompet fanfarı (parlak)",
            "uk": "Фанфара труби (сяюча)",
            "ur": "ٹرمپٹ فین فیئر (روشن)",
            "ar": "فانفار ترومبيت (ساطع)"
          }),
          style: "trumpet",
          notes: "C4,G4,C5,E5",
          dur: 0.95,
          step: 290,
          articulation: "legato"
        },
        {
          label: text({
            "de": "Flügelhorn (weich & dunkel)",
            "en": "Flugelhorn (Soft & Dark)",
            "fr": "Bugle (doux & sombre)",
            "es": "Fliscorno (suave & oscuro)",
            "it": "Flicorno soprano (morbido & scuro)",
            "nl": "Bugel (zacht & donker)",
            "pl": "Skrzydłówka (miękka i ciemna)",
            "tr": "Flügelhorn (yumuşak & koyu)",
            "uk": "Флюгельгорн (м’який і темний)",
            "ur": "فلوگل ہارن (نرم اور گہرا)",
            "ar": "فلوغلهورن (ناعم وداكن)"
          }),
          style: "flugelhorn",
          notes: "C4,G4,C5,E5",
          dur: 1,
          step: 340,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Waldhorn (Horn in F / Doppelhorn)",
        "en": "French Horn (F / Bb Double Horn)",
        "fr": "Cor d’harmonie (Cor double Fa / Si♭)",
        "es": "Trompa (trompa doble Fa / Si♭)",
        "it": "Corno (corno doppio Fa / Si♭)",
        "nl": "Hoorn (F- / Bes-dubbelhoorn)",
        "pl": "Waltornia / Róg (podwójny F / B)",
        "tr": "Korno (Fa / Si♭ çift korno)",
        "uk": "Валторна (подвійна F / Bb)",
        "ur": "فرنچ ہارن (F / Bb ڈبل ہارن)",
        "ar": "الهورن الفرنسي (هورن مزدوج F / Bb)"
      }),
      icon: variants({de: "inst-french-horn"}),
      tag: text({
        "de": "Eng-konisch + Hand im Trichter",
        "en": "Narrow Conical + Hand in Bell",
        "fr": "Conique étroit + Main dans le pavillon",
        "es": "Cónico estrecho + mano en la campana",
        "it": "Conico stretto + mano nella campana",
        "nl": "Nauw-conisch + hand in de beker",
        "pl": "Wąski stożek + ręka w czarze",
        "tr": "Dar konik + kalakta el",
        "uk": "Вузький конус + рука в розтрубі",
        "ur": "گول نلی + گھنٹی میں ہاتھ",
        "ar": "مخروطي ضيق + اليد داخل الجرس"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "H₁ – f² (klingend)",
        "en": "B1 – F5 (sounding)",
        "fr": "Si1 – Fa5 (en son réel)",
        "es": "Si1 – Fa5 (en sonido real)",
        "it": "Si1 – Fa5 (in suono reale)",
        "nl": "B1 – F5 (klinkend)",
        "pl": "H₁ – f² (realnie)",
        "tr": "Si1 – Fa5 (gerçek ses)",
        "uk": "B1 – F5 (реальне звучання)",
        "ur": "B1 – F5",
        "ar": "B1 – F5 (الصوت الفعلي)"
      }),
      rangeMidi: variants({de: [35, 77]}),
      tuning: text({
        "de": "F / B Doppelhorn",
        "en": "F / Bb Double Horn",
        "fr": "Cor double Fa / Si♭",
        "es": "Trompa doble Fa / Si♭",
        "it": "Corno doppio Fa / Si♭",
        "nl": "F / Bes dubbelhoorn",
        "pl": "Podwójna waltornia F / B",
        "tr": "Çift korno Fa / Si♭",
        "uk": "Подвійна валторна F / Bb",
        "ur": "F / Bb ڈبل ہارن",
        "ar": "هورن مزدوج F / Bb"
      }),
      role: text({
        "de": "Epische Filmmusik-Melodien & warme Klangbrücke",
        "en": "Epic film themes & seamless orchestral glue",
        "fr": "Thèmes de cinéma épiques & liant naturel de l’orchestre",
        "es": "Temas épicos de cine y nexo natural de la orquesta",
        "it": "Temi epici da cinema e collante naturale dell’orchestra",
        "nl": "Epische filmmuziekthema's & warme klankbrug in het orkest",
        "pl": "Epickie tematy filmowe i spoiwo orkiestry",
        "tr": "Epik film temaları ve orkestranın doğal tutkalı",
        "uk": "Епічні кінотеми й благородний клей оркестру",
        "ur": "عظیم فلمی تھیمز اور آرکسٹرا کا جوڑ",
        "ar": "ألحان الأفلام الملحمية والرابط الطبيعي للأوركسترا"
      }),
      earTip: text({
        "de": "Weit, edel und rund mit weichem Einschwingen – wirkt wie ein goldener Glanz zwischen Holz- und Blechbläsern.",
        "en": "Expansive, noble, and round with a soft bloom on attack — glowing like gold between the woodwinds and brass.",
        "fr": "Ample, noble et rond avec une attaque souple — rayonne comme un éclat doré entre les bois et les cuivres.",
        "es": "Amplia, noble y redonda con ataque suave: brilla como un halo dorado entre la madera y el metal.",
        "it": "Ampio, nobile e rotondo, con un attacco soffice: splende come un ponte dorato tra legni e ottoni.",
        "nl": "Ruim, nobel en rond met een zachte aanzet – glanst als goud tussen de hout- en koperblazers.",
        "pl": "Szeroka, szlachetna i okrągła z miękkim początkiem dźwięku — lśni jak złoty pomost między drewnem a blachą.",
        "tr": "Yumuşak başlangıçlı, geniş, asil ve yuvarlak — tahta ve bakır üflemeliler arasında altın bir parıltı gibi durur.",
        "uk": "Широкий, шляхетний і округлий звук із м’якою атакою — немов золотий місток між дерев’яними й мідними.",
        "ur": "وسیع، شاہانہ اور گول آواز جس کا آغاز نرم ہو — لکڑی اور پیتل کے سازوں کے درمیان سنہری چمک کی طرح۔",
        "ar": "واسع ونبيل ومستدير ببداية ناعمة — يلمع كجسر ذهبي بين الخشبيات والنحاسيات."
      }),
      desc: text({
        "de": "Entwickelt aus dem rund 3,7 Meter langen Jagdhorn und gewunden aufgewickelt. Weil es überwiegend eng-konisch in den hohen Naturtönen spielt, klingt es edel, weit und rund – es bildet die perfekte klangliche Brücke zwischen Holzbläsern und tiefem Blech. Mit der rechten Hand tief im Schalltrichter lassen sich die Höhen abrunden oder schmetternd <em>stopfen</em> (Cuivré).",
        "en": "Evolved from coiled ~3.7 m (12-foot) hunting horns. Playing high up inside its harmonic series gives the French horn a noble, glowing roundness that glues woodwinds and heavy brass together. Placing the right hand inside the bell shades the tone dark or unleashes brassy <em>stopped/cuivré</em> snarl.",
        "fr": "Issu des longs cors de chasse enroulés (~3,7 m de tube). Évoluer haut dans ses harmoniques lui confère une rondeur noble qui soude bois et cuivres lourds. Glisser la main droite dans le pavillon assombrit le son ou déclenche le mordant cuivré des <em>sons bouchés</em>.",
        "es": "Procede de las largas trompas de caza enrolladas (~3,7 m de tubo). Moverse en lo alto de sus armónicos le da una redondez noble que une la madera y los metales pesados. Meter la mano derecha en la campana oscurece el sonido o provoca el mordiente metálico de los <em>sonidos tapados</em>.",
        "it": "Deriva dai lunghi corni da caccia avvolti a spirale (~3,7 m di tubo). Muoversi nella parte alta dei suoi armonici gli conferisce una rotondità nobile che lega i legni agli ottoni gravi. Infilare la mano destra nella campana scurisce il timbro o genera il morso metallico dei <em>suoni chiusi (bouché)</em>.",
        "nl": "Ontwikkeld uit de rond 3,7 m lange opgerolde jachthoorn. Doordat de hoorn grotendeels nauw-conisch is en hoog in zijn boventoonreeks speelt, klinkt hij nobel, ruim en rond – en vormt zo de perfecte klankbrug tussen houtblazers en zwaar koper. Met de rechterhand in de beker kun je de klank donkerder kleuren of scherp <em>gestopt (cuivré)</em> laten snerpen.",
        "pl": "Wywodzi się ze zwiniętego rogu myśliwskiego o długości ok. 3,7 m. Granie wysoko w szeregu alikwotów nadaje waltorni szlachetną głębię łączącą drewno z ciężką blachą. Prawa dłoń w czarze ociepla barwę, a pełne zatkanie (<em>cuivré</em>) wyzwala metaliczny warczący efekt.",
        "tr": "Sarmal sarılmış uzun av kornolarından (~3,7 m boru) türemiştir. Doğuşkan serisinin üst bölgesinde gezinmesi ona tahta üflemelilerle pes bakırları kaynaştıran asil bir yuvarlaklık verir. Sağ eli kalağa sokmak tınıyı koyulaştırır veya <em>kapalı (bouché)</em> seslerin metalik keskinliğini doğurur.",
        "uk": "Походить від закрученого 3,7 м мисливського рога. Гра високо в обертоновому ряді надає валторні шляхетної округлості, що безшовно з’єднує дерев’яні та важку мідь. Права долоня в розтрубі затемнює тембр або при сильному закритті (<em>cuivré</em>) народжує мідний рик.",
        "ur": "تقریباً 3.7 میٹر لمبی مڑی شکار کی نلی سے ارتقا پذیر۔ ہارمونک سلسلے میں اونچا بجنے سے شاہانہ گولائی ملتی ہے جو لکڑی اور پیتل کے سازوں کو آپس میں جوڑ دیتی ہے۔",
        "ar": "تطور من أبواق الصيد الطويلة الملفوفة (~3.7 متر من الأنبوب). ويمنحه العزف في المنطقة العليا من سلسلة التوافقيات استدارةً نبيلةً تدمج الخشبيات مع النحاسيات الجهيرة. كما أن إدخال اليد اليمنى في الجرس يعمّق اللون أو يطلق الحدة المعدنية للصوت <em>المكتوم (Stopped / Bouché)</em>."
      }),
      demos: [
        {
          label: text({
            "de": "Horn-Ruf (Quinte & Terz)",
            "en": "Horn Call (5th & 3rd)",
            "fr": "Appel de cor (Quinte & Tierce)",
            "es": "Llamada de trompa (quinta & tercera)",
            "it": "Richiamo di corno (quinta & terza)",
            "nl": "Hoornroep (kwint & terts)",
            "pl": "Zawołanie waltorni (kwinta i tercja)",
            "tr": "Korno çağrısı (beşli & üçlü)",
            "uk": "Заклик валторни (квінта й терція)",
            "ur": "ہارن کی پکار (ففتھ اور تھرڈ)",
            "ar": "نداء الهورن (خامسة وثالثة)"
          }),
          style: "horn",
          notes: "F3,C4,F4,A4",
          dur: 1.05,
          step: 380,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Posaune (Tenor- & Bassposaune)",
        "en": "Trombone (Tenor & Bass)",
        "fr": "Trombone (Ténor & Basse)",
        "es": "Trombón (tenor & bajo)",
        "it": "Trombone (tenore & basso)",
        "nl": "Trombone (tenor- & bastrombone)",
        "pl": "Puzon (tenorowy i basowy)",
        "tr": "Trombon (tenor & bas)",
        "uk": "Тромбон (тенор і бас)",
        "ur": "ٹرامبون (ٹینر اور باس)",
        "ar": "الترومبون (تينور وباص)"
      }),
      icon: variants({de: "inst-trombone"}),
      tag: text({
        "de": "Stufenloser Zug (7 Positionen)",
        "en": "Stepless Slide (7 Positions)",
        "fr": "Coulisse continue (7 positions)",
        "es": "Vara continua (7 posiciones)",
        "it": "Coulisse continua (7 posizioni)",
        "nl": "Traploze schuif (7 posities)",
        "pl": "Płynny suwak (7 pozycji)",
        "tr": "Sürekli kulis (7 pozisyon)",
        "uk": "Безступенева куліса (7 позицій)",
        "ur": "بے درجہ سلائیڈ (7 پوزیشنز)",
        "ar": "منزلقة متصلة (7 مواضع)"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "E – f² (mit Quartventil bis H₁)",
        "en": "E2 – F5 (to B1 with F-trigger)",
        "fr": "Mi2 – Fa5 (jusqu’à Si1 avec noix de Fa)",
        "es": "Mi2 – Fa5 (hasta Si1 con transpositor en Fa)",
        "it": "Mi2 – Fa5 (fino a Si1 con ritorta in Fa)",
        "nl": "E2 – F5 (tot B1 met kwartventiel)",
        "pl": "E – f² (do H₁ z wentylem kwartowym)",
        "tr": "Mi2 – Fa5 (Fa valfiyle Si1'e kadar)",
        "uk": "E2 – F5 (до B1 з квартвентилем)",
        "ur": "E2 – F5 (F-ٹریگر کے ساتھ B1 تک)",
        "ar": "E2 – F5 (حتى B1 بصمام F)"
      }),
      rangeMidi: variants({de: [40, 77]}),
      tuning: text({
        "de": "Grundstimmung B, notiert klingend (nicht transponierend)",
        "en": "Non-transposing concert pitch (Bb fundamental)",
        "fr": "Non transpositeur en Ut (fondamentale Si♭)",
        "es": "No transpositor, en Do (fundamental Si♭)",
        "it": "Non traspositore, in Do (fondamentale Si♭)",
        "nl": "Niet-transponerend, klinkend genoteerd (grondtoon Bes)",
        "pl": "Zapis nietransponujący w C (podstawa B)",
        "tr": "Transpoze değil, Do (kök ses Si♭)",
        "uk": "Нетранспонуючий стрій у C (основа Bb)",
        "ur": "کنسرٹ پِچ (Bb بنیادی سُر)",
        "ar": "غير ناقل بدرجة C (الأساس Bb)"
      }),
      role: text({
        "de": "Satter Akkordsatz, Glissando & Jazz-Soli",
        "en": "Rich chord pads, smooth glissando & jazz punch",
        "fr": "Nappes d’accords charnues, glissandi fluides & punch jazz",
        "es": "Colchones de acordes carnosos, glisandos fluidos y pegada de jazz",
        "it": "Tappeti d’accordi corposi, glissandi fluidi e spinta jazz",
        "nl": "Volle akkoordklanken, vloeiende glissando's & jazzsolo's",
        "pl": "Pełne pedały, płynne glissando i siła w jazzie",
        "tr": "Dolgun akor halıları, akıcı glissandolar ve caz enerjisi",
        "uk": "Насичені педали, плавне глісандо й джазова міць",
        "ur": "گہرے کارڈ پیڈز، ہموار گلسانڈو اور جاز پنچ",
        "ar": "بساط تآلفات غني، غليساندو سلس وطاقة الجاز"
      }),
      earTip: text({
        "de": "Kraftvolle, klare tiefe Mitten – und unverwechselbar, sobald ein stufenloses Zug-Glissando von Ton zu Ton gleitet.",
        "en": "Bold, clear low-mid brass — and unmistakable the moment a seamless slide glissando glides from pitch to pitch.",
        "fr": "Médium-grave puissant et franc — et impossible à confondre dès qu’un glissando continu glisse d’une note à l’autre.",
        "es": "Medios graves potentes y claros, e inconfundible en cuanto un glisando continuo de vara desliza de nota en nota.",
        "it": "Medi gravi pieni e definiti — e inconfondibile non appena la coulisse scivola senza gradini da una nota all’altra.",
        "nl": "Krachtig, helder laag-midden – en direct herkenbaar zodra een traploos schuifglissando van toon naar toon glijdt.",
        "pl": "Potężny, wyrazisty niski środek — i nie do pomylenia, gdy suwak płynnie prześlizguje się w glissando z dźwięku na dźwięk.",
        "tr": "Güçlü ve net orta-pesler — kulis bir notadan diğerine kesintisiz kaydığı anda hiç şaşılmaz.",
        "uk": "Потужна, чітка низька середина — і безпомилкова впізнаваність, щойно куліса плавно ковзає в глісандо.",
        "ur": "طاقتور، واضح نچلی درمیانی آواز — اور جب سلائیڈ ایک سُر سے دوسرے پر پھسلتی ہے تو گلسانڈو فوراً پہچان لیا جاتا ہے۔",
        "ar": "منطقة وسطى-جهيرة قوية وواضحة — ويُعرف فوراً حين ينزلق الصوت بسلاسة في غليساندو متصل."
      }),
      desc: text({
        "de": "Statt Ventilen verlängert ein leichtgängiger U-Zug das zylindrische Rohr in 7 Halbton-Positionen. Vorteil: Posaunisten können Mikrointervalle völlig rein nach Gehör korrigieren und echte stufenlose <strong>Glissandi</strong> (gleitende Übergänge von Ton zu Ton) spielen.",
        "en": "Instead of valves, a smooth U-slide lengthens the cylindrical tube across 7 semitone positions. Players can micro-adjust intonation purely by ear and execute unmistakable stepless <strong>glissandi</strong>.",
        "fr": "Au lieu de pistons, une coulisse télescopique allonge le tube cylindrique sur 7 positions chromatiques. Le musicien règle chaque justesse finement à l’oreille et réalise d’incomparables <strong>glissandi</strong> continus.",
        "es": "En lugar de pistones, una vara telescópica alarga el tubo cilíndrico en 7 posiciones cromáticas. El músico ajusta cada afinación con precisión de oído y realiza incomparables <strong>glisandos</strong> continuos.",
        "it": "Al posto dei pistoni, una coulisse telescopica allunga il tubo cilindrico in 7 posizioni cromatiche. Il musicista rifinisce ogni intonazione a orecchio ed esegue incomparabili <strong>glissandi</strong> continui.",
        "nl": "In plaats van ventielen verlengt een soepele U-schuif de cilindrische buis in 7 halve-toonposities. Het voordeel: trombonisten kunnen de intonatie op het gehoor tot op de micro-interval zuiver bijstellen en echte traploze <strong>glissandi</strong> spelen.",
        "pl": "Zamiast wentyli suwak w kształcie litery U wydłuża rurę w 7 pozycjach co półton. Puzonista koryguje strój uchem z dokładnością co do ułamka centa i wykonuje niepowtarzalne płynne <strong>glissando</strong>.",
        "tr": "Pistonlar yerine teleskopik bir kulis silindirik boruyu 7 kromatik pozisyonda uzatır. Çalıcı her entonasyonu kulaktan incelikle ayarlar ve benzersiz kesintisiz <strong>glissandolar</strong> yapar.",
        "uk": "Замість вентилів U-подібна куліса подовжує трубку на 7 півтонових позицій. Музикант мікроскопічно підправляє інтонацію просто на слух і виконує фірмове неперервне <strong>глісандо</strong>.",
        "ur": "والوز کے بجائے U-شکل سلائیڈ 7 سیمی ٹون پوزیشنز میں نلی لمبی کرتی ہے۔ نوازندے کان سے پِچ بالکل درست رکھ سکتے اور بے مثال <strong>گلسانڈو</strong> پھسلن بجا سکتے ہیں۔",
        "ar": "بدلاً من الصمامات، تطيل منزلقة تلسكوبية الأنبوب الأسطواني عبر 7 مواضع كروماتية. يضبط العازف كل نغمة بدقة متناهية عبر أذنه، ويؤدي انتقالات <strong>غليساندو (Glissando)</strong> متصلة لا تضاهى."
      }),
      demos: [
        {
          label: text({
            "de": "Posaune (tiefe Mitten)",
            "en": "Trombone (Low-Mid Brass)",
            "fr": "Trombone (médium-grave)",
            "es": "Trombón (medios graves)",
            "it": "Trombone (medi gravi)",
            "nl": "Trombone (laag-midden)",
            "pl": "Puzon (niski środek)",
            "tr": "Trombon (orta-pesler)",
            "uk": "Тромбон (низька середина)",
            "ur": "ٹرامبون (نچلی درمیانی آواز)",
            "ar": "ترومبون (المنطقة الوسطى الجهيرة)"
          }),
          style: "trombone",
          notes: "Bb2,F3,Bb3,D4",
          dur: 1,
          step: 330,
          articulation: "legato"
        },
        {
          label: text({
            "de": "Posaunen-Glissando (Zug)",
            "en": "Trombone Glissando (Slide)",
            "fr": "Glissando de trombone (coulisse)",
            "es": "Glisando de trombón (vara)",
            "it": "Glissando di trombone (coulisse)",
            "nl": "Trombone-glissando (schuif)",
            "pl": "Glissando puzonu (suwak)",
            "tr": "Trombon glissandosu (kulis)",
            "uk": "Глісандо тромбона (куліса)",
            "ur": "ٹرامبون گلسانڈو (سلائیڈ)",
            "ar": "غليساندو الترومبون (بالمنزلقة)"
          }),
          style: "trombone-gliss",
          notes: "F3,Bb3",
          dur: 1.2,
          step: 520
        }
      ]
    },
    {
      name: text({
        "de": "Tuba & Euphonium",
        "en": "Tuba & Euphonium",
        "fr": "Tuba & Euphonium",
        "es": "Tuba & bombardino",
        "it": "Tuba & eufonio",
        "nl": "Tuba & euphonium",
        "pl": "Tuba i eufonium",
        "tr": "Tuba & öfonyum",
        "uk": "Туба та еуфоніум",
        "ur": "ٹیوبا اور یوفونیم",
        "ar": "التوبا والإيوفونيوم (Tuba & Euphonium)"
      }),
      icon: variants({de: "inst-tuba"}),
      tag: text({
        "de": "Weit-konischer Bass",
        "en": "Wide Conical Bass",
        "fr": "Graves coniques larges",
        "es": "Graves cónicos anchos",
        "it": "Gravi conici larghi",
        "nl": "Wijd-conische bas",
        "pl": "Szeroki stożkowy bas",
        "tr": "Geniş konik pesler",
        "uk": "Широкий конічний бас",
        "ur": "چوڑا مخروطی باس",
        "ar": "باص مخروطي واسع"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "D₁ – f¹ (Kontrabasstuba ab B₂)",
        "en": "D1 – F4 (Contrabass Tuba down to Bb0)",
        "fr": "Ré1 – Fa4 (Tuba contrebasse jusqu’à Si♭0)",
        "es": "Re1 – Fa4 (tuba contrabajo hasta Si♭0)",
        "it": "Re1 – Fa4 (tuba contrabbassa fino a Si♭0)",
        "nl": "D1 – F4 (contrabastuba tot Bes0)",
        "pl": "D₁ – f¹ (tuba kontrabasowa do B₂)",
        "tr": "Re1 – Fa4 (kontrbas tuba Si♭0'a kadar)",
        "uk": "D1 – F4 (контрабас-туба до Bb0)",
        "ur": "D1 – F4 (کانٹرا باس تا Bb0)",
        "ar": "D1 – F4 (كونتراباص توبا حتى Bb0)"
      }),
      rangeMidi: variants({de: [26, 65]}),
      tuning: text({
        "de": "In F, Es, C oder B",
        "en": "Built in F, Eb, C, or Bb",
        "fr": "En Fa, Mi♭, Ut ou Si♭",
        "es": "En Fa, Mi♭, Do o Si♭",
        "it": "In Fa, Mi♭, Do o Si♭",
        "nl": "Gebouwd in F, Es, C of Bes",
        "pl": "Stroje w F, Es, C lub B",
        "tr": "Fa, Mi♭, Do veya Si♭",
        "uk": "Строї в F, Eb, C або Bb",
        "ur": "F, Eb, C یا Bb میں",
        "ar": "في F أو Eb أو C أو Bb"
      }),
      role: text({
        "de": "Majestätisches Bassfundament & weicher Tiefenklang",
        "en": "Majestic sub weight & buttery low harmonies",
        "fr": "Profondeur majestueuse & basses harmoniques soyeuses",
        "es": "Profundidad majestuosa y bajos armónicos sedosos",
        "it": "Profondità maestosa e bassi armonici setosi",
        "nl": "Majestueus basfundament & warme, zachte diepte",
        "pl": "Dostojny subbas i miękkie wsparcie orkiestry",
        "tr": "Görkemli derinlik ve ipeksi armonik baslar",
        "uk": "Величний суб-бас і м’яка опора гармонії",
        "ur": "شاندار نچلا وزن اور مکھن جیسی گہری ہارمونی",
        "ar": "عمق مهيب وهارمونيات جهيرة حريرية"
      }),
      earTip: text({
        "de": "Satt, rund und samtig-tief ohne scharfes Schnarren – trägt das gesamte Blech wie ein weiches Fundament.",
        "en": "Full, round, and velvety-deep without sharp buzz — cradling the entire brass section like a plush cushion.",
        "fr": "Ample, rond et profond sans grésillement dur — porte toute la famille des cuivres sur un coussin velouté.",
        "es": "Llena, redonda y profundamente aterciopelada sin estridencia metálica: sostiene todo el viento metal como una base mullida.",
        "it": "Pieno, rotondo e vellutato nei bassi, senza asprezze metalliche: sostiene tutti gli ottoni come una base soffice.",
        "nl": "Vol, rond en fluweelzacht-diep zonder scherp gesnerp – draagt de hele kopersectie als een zacht fundament.",
        "pl": "Pełny, okrągły i aksamitnie głęboki dół bez ostrego brzęczenia — podtrzymuje całą blachę jak miękki fundament.",
        "tr": "Sert cızırtı olmadan dolgun, yuvarlak ve kadifemsi derinlik — tüm bakır grubunu yumuşak bir temel gibi taşır.",
        "uk": "Соковитий, округлий і оксамитово-глибокий тон без різкого брязкоту — м’яко підтримує всю мідну групу.",
        "ur": "بھرپور، گول اور مخملی گہرائی بغیر کسی کھردری جھنکار کے — پورے براس سیکشن کو نرم بنیاد فراہم کرتا ہے۔",
        "ar": "غني ومستدير وعميق بلا خشونة معدنية — يحمل قسم النحاسيات كله كأساس مخملي ناعم."
      }),
      desc: text({
        "de": "Rund 3,7 m (F-Tuba) bis 5,5 m (B-Tuba) weit-konisches Messingrohr sorgen für einen erstaunlich warmen, runden und fülligen Bass – völlig ohne das schneidende Scheppern engerer Blechinstrumente. Im Blasorchester liefert die Tuba (oft zusammen mit dem sanft-singenden <em>Euphonium</em>) das tragende Fundament.",
        "en": "Roughly 3.7 m (F tuba) to 5.5 m (Bb tuba) of gently flaring wide conical brass yields an astonishingly warm, round, plush foundation without harsh metallic rasp. In concert bands, tuba and singing <em>euphonium</em> form the velvety bottom end.",
        "fr": "De 3,7 m (tuba en Fa) à 5,5 m (tuba en Si♭) de laiton largement conique produisent une fondation étonnamment douce, ronde et généreuse sans dureté métallique. En orchestre d’harmonie, tuba et <em>euphonium</em> chantant forment une assise veloutée.",
        "es": "Entre 3,7 m (tuba en Fa) y 5,5 m (tuba en Si♭) de latón ampliamente cónico producen una base sorprendentemente suave, redonda y generosa, sin dureza metálica. En la banda de música, la tuba y el cantable <em>bombardino</em> forman una base aterciopelada.",
        "it": "Da 3,7 m (tuba in Fa) a 5,5 m (tuba in Si♭) di ottone ampiamente conico producono una base sorprendentemente morbida, rotonda e generosa, senza alcuna durezza metallica. Nella banda, la tuba e il cantabile <em>eufonio</em> costruiscono un fondamento vellutato.",
        "nl": "Ongeveer 3,7 m (F-tuba) tot 5,5 m (Bes-tuba) aan wijd-conische messing buis zorgt voor een opvallend warme, ronde en volle bas – helemaal zonder het schelle gekletter van nauwere koperinstrumenten. In het harmonie- en fanfareorkest vormen de tuba en het zangerige <em>euphonium</em> het dragende fundament.",
        "pl": "Od 3,7 do 5,5 m (tuba F lub B) szeroko rozwartej rury mosiężnej daje zdumiewająco okrągły, miękki i pluszowy bas bez ostrego metalicznego brzęku. W orkiestrach dętych tuba wraz ze śpiewnym <em>eufonium</em> buduje głęboki dół.",
        "tr": "3,7 m (Fa tuba) ile 5,5 m (Si♭ tuba) arası geniş konik pirinç boru, hiçbir metalik sertlik olmadan şaşırtıcı derecede yumuşak, yuvarlak ve cömert bir temel üretir. Bandoda tuba ve şarkısal <em>öfonyum</em> kadifemsi bir taban kurar.",
        "uk": "Від 3,7 м (туба in F) до 5,5 м (туба in B♭) широкої конічної латуні дарують напрочуд круглий, теплий і плюшевий бас без різкого металевого брязкоту. У духових оркестрах туба й співучий <em>еуфоніум</em> будують глибоке дно.",
        "ur": "3.7 سے 5.5 میٹر لمبی چوڑی نلی بغیر کسی کھردری دھاتی جھنجھناہٹ کے حیران کن طور پر گرم، گول اور گہری بنیاد بناتی ہے۔",
        "ar": "من 3.7 إلى 5.5 متر من الأنبوب النحاسي المخروطي الواسع تنتج أساساً ناعماً ومستديراً وسخياً على نحو مدهش دون أي قسوة معدنية. وفي فرق النفخ، يشكل التوبا و<em>الإيوفونيوم</em> الغنائي قاعدة مخملية متينة."
      }),
      demos: [
        {
          label: text({
            "de": "Tuba-Fundament (Oktave + Quinte)",
            "en": "Tuba Foundation (Octave + 5th)",
            "fr": "Fondation de tuba (Octave + Quinte)",
            "es": "Base de tuba (octava + quinta)",
            "it": "Base di tuba (ottava + quinta)",
            "nl": "Tubafundament (octaaf + kwint)",
            "pl": "Fundament tuby (oktawa + kwinta)",
            "tr": "Tuba temeli (oktav + beşli)",
            "uk": "Фундамент туби (октава + квінта)",
            "ur": "ٹیوبا بنیاد (آکٹیو + ففتھ)",
            "ar": "أساس التوبا (أوكتاف + خامسة)"
          }),
          style: "tuba",
          notes: "F1,C2,F2",
          dur: 1.05,
          step: 420,
          articulation: "legato"
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Klangverwandlung durch Dämpfer (Mutes) im Hörvergleich",
      "en": "Transforming Brass With Mutes in Listening Comparison",
      "fr": "Transformer les cuivres avec les sourdines en écoute comparée",
      "es": "Transformar los metales con sordinas en comparación auditiva",
      "it": "Trasformare gli ottoni con le sordine a confronto",
      "nl": "Klankverandering door dempers (mutes) in luistervergelijking",
      "pl": "Jak klasyczne tłumiki zmieniają barwę blachy w odsłuchu",
      "tr": "Susturucularla (sordino) tını dönüşümü — karşılaştırmalı dinle",
      "uk": "Як змінюють тембр сурдини (у слуховому порівнянні)",
      "ur": "میوٹس (Mutes) سے براس کے رنگ بدلنے کا سماعتی موازنہ",
      "ar": "تحويل لون النحاسيات بكواتم الصوت (Mutes) في مقارنة سمعية"
    }),
    facts: [
      {
        title: text({
          "de": "Straight Mute (Spitzdämpfer)",
          "en": "Straight Mute",
          "fr": "Sourdine sèche (Straight Mute)",
          "es": "Sordina seca (straight mute)",
          "it": "Sordina dritta (straight mute)",
          "nl": "Straight mute (puntdemper)",
          "pl": "Straight Mute (tłumik prosty)",
          "tr": "Düz susturucu (straight mute)",
          "uk": "Straight Mute (пряма сурдина)",
          "ur": "اسٹریٹ میوٹ",
          "ar": "الكاتم المستقيم (Straight Mute)"
        }),
        text: text({
          "de": "Aus Metall oder Fiberglas: filtert die tiefen Anteile heraus und macht Trompete/Posaune metallisch-spitz und scharf (oft im Jazz & bei Schostakowitsch).",
          "en": "Cone-shaped aluminum or fiber mute: trims lows and turns trumpet/trombone bright, metallic, and razor-edged (jazz & film scores).",
          "fr": "Cône en aluminium ou fibre : coupe le grave et rend la trompette ou le trombone perçant, métallique et acéré (jazz & musiques de film).",
          "es": "Cono de aluminio o fibra: recorta el grave y vuelve la trompeta o el trombón penetrante, metálico y afilado (jazz y música de cine).",
          "it": "Cono in alluminio o fibra: asciuga le basse e rende tromba o trombone penetranti, metallici e affilati (jazz e musica da film).",
          "nl": "Kegelvormige demper van aluminium of fiberglas: filtert de lage tonen weg en maakt trompet of trombone metaalachtig, puntig en vlijmscherp (veel gebruikt in jazz en filmmuziek).",
          "pl": "Stożek z aluminium lub fibry: wycina najniższy dół i nadaje trąbce lub puzonowi ostry, metaliczny pazur (jazz i muzyka filmowa).",
          "tr": "Alüminyum veya fiber koni: pesleri kurutur; trompet veya trombonu delici, metalik ve keskin hale getirir (caz ve film müziği).",
          "uk": "Конусна алюмінієва чи фіброва насадка: підрізає низи й робить трубу чи тромбон яскравими, металевими й колючими (джаз і кіномузика).",
          "ur": "ایلومینیم یا فائبر مخروط جو نچلی فریکوئنسی کم کر کے ٹرمپٹ کو تیز، دھاتی اور نوکیلا بناتا ہے۔",
          "ar": "مخروط من الألمنيوم أو الألياف: يقلل الترددات الجهيرة ويحول الترومبيت أو الترومبون إلى صوت نافذ ومعدني وحاد (الجاز وموسيقى الأفلام)."
        })
      },
      {
        title: text({
          "de": "Harmon / Wah-Wah Mute",
          "en": "Harmon (Wah-Wah) Mute",
          "fr": "Sourdine Harmon (Wah-Wah)",
          "es": "Sordina Harmon (wah-wah)",
          "it": "Sordina Harmon (wah-wah)",
          "nl": "Harmon (wah-wah) mute",
          "pl": "Harmon (Wah-Wah) Mute",
          "tr": "Harmon susturucu (wah-wah)",
          "uk": "Harmon (Wah-Wah) Mute",
          "ur": "ہارمون (Wah-Wah) میوٹ",
          "ar": "كاتم هارمون (Wah-Wah Mute)"
        }),
        text: text({
          "de": "Berühmt durch Miles Davis: verschließt den Schallbecher komplett und lässt den Klang nur durch eine kleine Röhre austreten – intim, näselnd und durch Öffnen/Schließen mit der Hand entsteht der „Wah-Wah“-Effekt.",
          "en": "Made iconic by Miles Davis: seals the bell tightly with only a small center stem open — intimate, buzzy, and waving a hand over the stem creates the classic “wah-wah” vocal cry.",
          "fr": "Rendue mythique par Miles Davis : obstrue le pavillon en ne laissant qu’un tube central ouvert — son intime et nasillard ; ouvrir et fermer la main devant le tube crée le célèbre cri « wah-wah ».",
          "es": "Mítica gracias a Miles Davis: tapa la campana dejando abierto solo un tubo central, con un sonido íntimo y nasal; abrir y cerrar la mano delante del tubo crea el famoso grito «wah-wah».",
          "it": "Resa leggendaria da Miles Davis: chiude la campana lasciando aperto solo un tubicino centrale, dal suono intimo e nasale; aprire e chiudere la mano davanti al tubo crea il celebre effetto «wah-wah».",
          "nl": "Beroemd geworden door Miles Davis: sluit de beker volledig af zodat het geluid alleen via een klein buisje ontsnapt – intiem en nasaal, en door de opening met de hand te openen en te sluiten ontstaat het klassieke ‘wah-wah’-effect.",
          "pl": "Słynny z nagrań Milesa Davisa: szczelnie zamyka czarę z małym otworem na wylocie — brzmienie jest kameralne, bzyczące, a przysłanianie dłonią daje efekt „łau-łau”.",
          "tr": "Miles Davis ile efsaneleşti: kalağı kapatıp ortada yalnızca ince bir boru bırakarak samimi ve genizden bir ses verir; borunun önünde eli açıp kapatmak ünlü «wah-wah» efektini yaratır.",
          "uk": "Уславлена Майлзом Девісом: щільно закриває розтруб, лишаючи вузьку центральну трубочку — звук камерний, дзижчастий, а прикриття рукою дає знамените вокальне «вау-вау».",
          "ur": "مائلس ڈیوس کا مشہور کردہ: گھنٹی کو بند کر کے درمیان باریک نلی چھوڑتا ہے جس پر ہاتھ ہلانے سے «واہ-واہ» آواز نکلتی ہے۔",
          "ar": "اشتهر به مايلز ديفيس: يغلق الجرس تاركاً أنبوباً رفيعاً في المنتصف، فيمنح صوتاً حميمياً وأنفيّاً، وتحريك اليد أمام الفتحة يخلق تأثير «واه-واه» الشهير."
        })
      },
      {
        title: text({
          "de": "Cup Mute & Plunger",
          "en": "Cup Mute & Plunger",
          "fr": "Sourdine Cup & Plunger",
          "es": "Sordina cup & plunger",
          "it": "Sordina cup & plunger",
          "nl": "Cup mute & plunger",
          "pl": "Cup Mute i Plunger",
          "tr": "Cup & plunger susturucu",
          "uk": "Cup Mute та Plunger",
          "ur": "کپ میوٹ اور پلنجر",
          "ar": "كاتم الكوب والمكبس (Cup & Plunger)"
        }),
        text: text({
          "de": "Ein Becherdämpfer rundet schrille Höhen samtig ab; mit dem <em>Plunger</em> (einfache Gummisaugglocke!) „spricht“ ein Bigband-Bläser förmlich über das Instrument.",
          "en": "A cup mute rounds off glare into smoky softness; big-band players literally make horns “talk” by opening and closing a rubber <em>plunger</em> over the bell.",
          "fr": "La sourdine Cup adoucit l’éclat en velours feutré ; en big band, on fait littéralement « parler » les cuivres avec une ventouse en caoutchouc (<em>plunger</em>) devant le pavillon.",
          "es": "La sordina cup suaviza el brillo en un terciopelo amortiguado; en la big band se hace literalmente «hablar» a los metales con una ventosa de goma (<em>plunger</em>) delante de la campana.",
          "it": "La sordina cup ammorbidisce la brillantezza in un velluto smorzato; nella big band si fanno letteralmente «parlare» gli ottoni agitando una ventosa di gomma (<em>plunger</em>) davanti alla campana.",
          "nl": "Een cup mute (bekerdemper) rondt scherpe hoge tonen fluweelzacht af; met een rubberen <em>plunger</em> (gootsteenontstopper!) laat een bigbandblazer zijn instrument letterlijk ‘praten’ door de beker te openen en te sluiten.",
          "pl": "<em>Cup mute</em> łagodzi górę w aksamitne, zadymione ciepło; w big-bandach grajki potrafią „mówić” instrumentem, poruszając gumowym <em>plungerem</em> przed czarą.",
          "tr": "Cup susturucu parlaklığı boğuk bir kadifeye yumuşatır; big band'de ise kalağın önünde lastik bir pompa (<em>plunger</em>) sallayarak bakırlar adeta «konuşturulur».",
          "uk": "Чашкова сурдина (cup) пом’якшує блиск у димчасте тепло; у біг-бендах музиканти буквально змушують мідь «говорити», відкриваючи розтруб гумовим <em>вантузом (plunger)</em>.",
          "ur": "کپ میوٹ چمک کو مدھم اور دھوئیں دار بناتا ہے؛ بگ بینڈ نوازندے ربڑ کا پلنجر کھول بند کر کے ساز سے باتیں کرواتے ہیں۔",
          "ar": "ينعّم كاتم الكوب الحدة إلى مخمل خافت؛ وفي البيغ باند، يجعل العازفون الآلات النحاسية «تتكلم» بتحريك مكبس مطاطي (<em>Plunger</em>) أمام الجرس."
        })
      }
    ],
    demos: [
      {
        label: text({
          "de": "Offene Trompete",
          "en": "Open Trumpet",
          "fr": "Trompette ouverte",
          "es": "Trompeta abierta",
          "it": "Tromba aperta",
          "nl": "Open trompet",
          "pl": "Otwarta trąbka",
          "tr": "Açık trompet",
          "uk": "Відкрита труба",
          "ur": "کھلا ٹرمپٹ",
          "ar": "ترومبيت مفتوح"
        }),
        style: "trumpet",
        notes: "G4,C5,E5,G5",
        dur: 0.95,
        step: 280,
        articulation: "legato"
      },
      {
        label: text({
          "de": "Straight Mute (spitz)",
          "en": "Straight Mute (Pointed)",
          "fr": "Sourdine sèche (acérée)",
          "es": "Sordina seca (afilada)",
          "it": "Straight mute (affilata)",
          "nl": "Straight mute (puntig)",
          "pl": "Straight Mute (ostry)",
          "tr": "Straight mute (keskin)",
          "uk": "Straight Mute (колюча)",
          "ur": "اسٹریٹ میوٹ (تیکھا)",
          "ar": "كاتم مستقيم (حاد)"
        }),
        style: "brass-mute",
        notes: "G4,C5,E5,G5",
        dur: 0.95,
        step: 280,
        articulation: "legato"
      },
      {
        label: text({
          "de": "Harmon / Wah-Wah Mute",
          "en": "Harmon / Wah-Wah Mute",
          "fr": "Sourdine Harmon / Wah-Wah",
          "es": "Sordina Harmon / wah-wah",
          "it": "Harmon / wah-wah mute",
          "nl": "Harmon / wah-wah mute",
          "pl": "Harmon / Wah-Wah Mute",
          "tr": "Harmon / wah-wah mute",
          "uk": "Harmon / Wah-Wah Mute",
          "ur": "ہارمون / واہ-واہ میوٹ",
          "ar": "كاتم هارمون / واه-واه"
        }),
        style: "brass-wah",
        notes: "G4,Bb4,C5,G4",
        dur: 1.05,
        step: 340,
        articulation: "legato"
      }
    ]
  },
  toolLinks: variants({de: [{"type": "tool", "target": "transpose"}, {"type": "ref", "target": "intonation"}]})
});
