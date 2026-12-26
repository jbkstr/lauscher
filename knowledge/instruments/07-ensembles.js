// Lauscher • Wissen – instruments/07-ensembles
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "ensembles", {
  title: text({
    "de": "Orchester, Band & Ensembles",
    "en": "Orchestras, Bands & Ensembles",
    "fr": "Orchestres, Groupes & Ensembles",
    "es": "Orquestas, grupos & conjuntos",
    "it": "Orchestre, band & ensemble",
    "nl": "Orkesten, bands & ensembles",
    "pl": "Orkiestry i zespoły",
    "tr": "Orkestralar, gruplar & topluluklar",
    "uk": "Оркестри та гурти",
    "ur": "آرکسٹرا، بینڈز اور اینسمبلز",
    "ar": "الأوركسترا والفرق والمجموعات الموسيقية"
  }),
  subtitle: text({
    "de": "Warum verschiedene Instrumente zusammen nicht im Klangbrei versinken",
    "en": "Why dozens of instruments together stay clear instead of turning to mud",
    "fr": "Pourquoi des dizaines d’instruments sonnent clair ensemble au lieu de se brouiller",
    "es": "Por qué decenas de instrumentos suenan claros juntos en lugar de emborronarse",
    "it": "Perché decine di strumenti suonano nitidi insieme invece di impastarsi",
    "nl": "Waarom tientallen instrumenten samen helder blijven in plaats van één klankbrij te worden",
    "pl": "Dlaczego dziesiątki instrumentów naraz brzmią czytelnie zamiast zamienić się w ścianę hałasu",
    "tr": "Onlarca çalgı neden birbirine karışmak yerine berrak tınlar?",
    "uk": "Чому десятки інструментів разом звучать чисто, а не перетворюються на кашу",
    "ur": "درجنوں ساز ایک ساتھ گدلا ہوئے بغیر صاف کیسے سنائی دیتے ہیں",
    "ar": "لماذا تبدو عشرات الآلات واضحة معاً بدلاً من أن تتداخل وتتشوش؟"
  }),
  icon: variants({de: "inst-ensembles"}),
  intro: {
    tag: text({
      "de": "Arrangement & Frequenzraum",
      "en": "Arrangement & Frequency Space",
      "fr": "Arrangement & Espace fréquentiel",
      "es": "Arreglo & espacio de frecuencias",
      "it": "Arrangiamento & spazio di frequenze",
      "nl": "Arrangement & frequentieruimte",
      "pl": "Aranżacja i przestrzeń pasm",
      "tr": "Düzenleme & frekans alanı",
      "uk": "Аранжування і частотний простір",
      "ur": "ارینجمنٹ اور فریکوئنسی اسپیس",
      "ar": "التوزيع ومساحة الترددات"
    }),
    tagClass: "tag-peach",
    chip: text({
      "de": "Arbeitsteilung im Klang",
      "en": "Sonic Division of Labor",
      "fr": "Répartition acoustique des tâches",
      "es": "Reparto acústico de tareas",
      "it": "Suddivisione acustica dei compiti",
      "nl": "Taakverdeling in klank",
      "pl": "Dźwiękowy podział pracy",
      "tr": "Akustik görev paylaşımı",
      "uk": "Звуковий поділ праці",
      "ur": "آواز کی تقسیمِ کار",
      "ar": "توزيع المهام الصوتية"
    }),
    heading: text({
      "de": "Das Geheimnis guter Besetzungen: Frequenz + Rolle",
      "en": "The Secret of Great Instrumentation: Frequency + Role",
      "fr": "Le secret d’une grande orchestration : Fréquence + Rôle",
      "es": "El secreto de una gran orquestación: frecuencia + función",
      "it": "Il segreto di una grande orchestrazione: frequenza + funzione",
      "nl": "Het geheim van een goede bezetting: frequentie + rol",
      "pl": "Sekret udanej orkiestracji: częstotliwość + rola",
      "tr": "İyi bir orkestrasyonun sırrı: frekans + işlev",
      "uk": "Секрет вдалої оркестровки: частота + роль",
      "ur": "عظیم ساز ترتیب کا راز: فریکوئنسی + کردار",
      "ar": "سر التوزيع الأوركسترالي الناجح: التردد + الدور"
    }),
    body: text({
      "de": "Wenn 80 Personen im Sinfonieorchester oder 5 Musiker einer Rockband gleichzeitig spielen, muss jedes Instrument seinen eigenen <strong>Frequenzbereich</strong> (Tiefen, Mitten, Höhen) und seine eigene <strong>rhythmische oder harmonische Aufgabe</strong> übernehmen. Genau danach sind historisch alle großen Besetzungen gewachsen.",
      "en": "When 80 symphony players or 5 rock bandmates perform simultaneously, each instrument must claim its own <strong>frequency lane</strong> (lows, mids, highs) and clear <strong>rhythmic or harmonic job</strong>. Every classic ensemble evolved to solve that exact puzzle.",
      "fr": "Quand 80 musiciens symphoniques ou 5 membres d’un groupe rock jouent simultanément, chaque instrument doit occuper sa propre <strong>bande de fréquences</strong> (graves, médiums, aigus) et un <strong>rôle rythmique ou harmonique clair</strong>. Chaque formation classique est née pour résoudre cette équation.",
      "es": "Cuando 80 músicos sinfónicos o 5 miembros de un grupo de rock tocan a la vez, cada instrumento debe ocupar su propia <strong>banda de frecuencias</strong> (graves, medios, agudos) y una <strong>función rítmica o armónica clara</strong>. Cada formación clásica nació para resolver esta ecuación.",
      "it": "Quando 80 musicisti sinfonici o 5 componenti di una band rock suonano insieme, ogni strumento deve occupare la propria <strong>banda di frequenza</strong> (bassi, medi, alti) e svolgere una <strong>funzione ritmica o armonica chiara</strong>. Ogni formazione classica è nata proprio per risolvere questa equazione.",
      "nl": "Als 80 musici in een symfonieorkest of 5 muzikanten in een rockband tegelijkertijd spelen, moet elk instrument zijn eigen <strong>frequentiegebied</strong> (laag, midden, hoog) en een duidelijke <strong>ritmische of harmonische taak</strong> op zich nemen. Elke klassieke bezetting is ontstaan om precies dat vraagstuk op te lossen.",
      "pl": "Gdy 80 muzyków orkiestry lub 5 członków zespołu rockowego gra jednocześnie, każdy instrument musi zająć swoje własne <strong>pasmo częstotliwości</strong> (dół, środek, góra) oraz czytelną <strong>rolę rytmiczną lub harmoniczną</strong>. Wszystkie klasyczne składy wykrystalizowały się jako genialne rozwiązanie tej właśnie zagadki.",
      "tr": "80 senfoni müzisyeni ya da 5 kişilik bir rock grubu birlikte çaldığında her çalgının kendi <strong>frekans bandını</strong> (bas, orta, tiz) doldurması ve net bir <strong>ritmik veya armonik işlev</strong> üstlenmesi gerekir. Her klasik topluluk düzeni tam da bu denklemi çözmek için doğmuştur.",
      "uk": "Коли 80 оркестрантів або 5 учасників рок-гурту грають одночасно, кожен інструмент має зайняти свою <strong>частотну смугу</strong> (низи, середина, верхи) та чітку <strong>ритмічну чи гармонійну роль</strong>. Кожен класичний склад викристалізувався саме як вирішення цієї задачі.",
      "ur": "جب 80 آرکسٹرا نوازندے یا 5 راک بینڈ ساتھی ایک ساتھ بجائیں تو ہر ساز کو اپنا الگ <strong>فریکوئنسی راستہ</strong> (نیچا، درمیانہ، اونچا) اور واضح <strong>ردھمک یا ہارمونک کام</strong> سنبھالنا ہوتا ہے۔",
      "ar": "عندما يعزف 80 موسيقياً في سيمفونية أو 5 أعضاء في فرقة روك معاً، يجب أن تشغل كل آلة <strong>نطاقها الترددي</strong> الخاص (جهير، وسط، حاد) وأن تؤدي <strong>وظيفة إيقاعية أو هارمونية</strong> واضحة. وقد نشأت كل تشكيلة موسيقية كلاسيكية لحل هذه المعادلة بالذات."
    })
  },
  items: [
    {
      name: text({
        "de": "Das Sinfonieorchester (ca. 70–100 Musiker)",
        "en": "The Symphony Orchestra (~70–100 Musicians)",
        "fr": "L’Orchestre symphonique (~70–100 musiciens)",
        "es": "La orquesta sinfónica (~70–100 músicos)",
        "it": "L’orchestra sinfonica (~70–100 musicisti)",
        "nl": "Het symfonieorkest (ca. 70–100 musici)",
        "pl": "Orkiestra symfoniczna (~70–100 muzyków)",
        "tr": "Senfoni orkestrası (~70–100 müzisyen)",
        "uk": "Симфонічний оркестр (~70–100 музикантів)",
        "ur": "سمفنی آرکسٹرا (~70–100 موسیقار)",
        "ar": "الأوركسترا السيمفونية (~70–100 موسيقي)"
      }),
      icon: variants({de: "inst-orchestra"}),
      tag: text({
        "de": "4 klassische Gruppen",
        "en": "4 Classic Families",
        "fr": "Les 4 grandes familles",
        "es": "Las 4 grandes familias",
        "it": "Le 4 grandi famiglie",
        "nl": "4 klassieke instrumentgroepen",
        "pl": "4 klasyczne sekcje",
        "tr": "4 büyük aile",
        "uk": "4 класичні групи",
        "ur": "4 کلاسک خاندان",
        "ar": "4 عائلات كبرى"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "Kontra-Bass bis Piccolo-Höhe (ca. 28 Hz – > 4 kHz)",
        "en": "Contrabass sub-lows to piccolo shine (~28 Hz – > 4 kHz)",
        "fr": "Du sub-grave de contrebasse au brillant du piccolo (~28 Hz – > 4 kHz)",
        "es": "Del subgrave del contrabajo al brillo del flautín (~28 Hz – > 4 kHz)",
        "it": "Dal sub-grave del contrabbasso allo splendore dell’ottavino (~28 Hz – > 4 kHz)",
        "nl": "Van contrabas-laag tot piccolo-hoogte (ca. 28 Hz – > 4 kHz)",
        "pl": "Od subbasu kontrabasów po blask piccolo (~28 Hz – > 4 kHz)",
        "tr": "Kontrbasın sub-pesinden pikolonun parıltısına (~28 Hz – > 4 kHz)",
        "uk": "Від субнизу контрабасів до блиску піколо (~28 Гц – > 4 кГц)",
        "ur": "کانٹرا باس تا پِکولو (~28 Hz – > 4 kHz)",
        "ar": "من ساب-باص الكونتراباص إلى بريق البيكولو (~28 Hz – > 4 kHz)"
      }),
      tuning: text({
        "de": "Einheits-Kammerton a¹ = 440 bis 443 Hz",
        "en": "Concert A4 = 440–443 Hz",
        "fr": "La4 de concert = 440–443 Hz",
        "es": "La4 de concierto = 440–443 Hz",
        "it": "La4 da concerto = 440–443 Hz",
        "nl": "Kamertoon A4 = 440–443 Hz",
        "pl": "Strój koncertowy a¹ = 440–443 Hz",
        "tr": "Konser La4 = 440–443 Hz",
        "uk": "Концертне Ля A4 = 440–443 Гц",
        "ur": "کنسرٹ A4 = 440–443 Hz",
        "ar": "نغمة الحفل A4 = 440–443 Hz"
      }),
      role: text({
        "de": "Maximale Dynamik- & Klangfarbenpalette",
        "en": "Vast dynamic sweep & orchestral color palette",
        "fr": "Amplitude dynamique immense & palette orchestrale totale",
        "es": "Inmenso rango dinámico y paleta orquestal completa",
        "it": "Immense escursioni dinamiche e tavolozza orchestrale completa",
        "nl": "Enorm dynamisch bereik & orkestraal kleurenpalet",
        "pl": "Maksymalna rozpiętość dynamiki i bogactwo barw",
        "tr": "Devasa dinamik aralık ve eksiksiz orkestral palet",
        "uk": "Максимальний динамічний розмах і палітра тембрів",
        "ur": "وسعت اور آرکسٹرا رنگوں کا سمندر",
        "ar": "مدى ديناميكي هائل ولوحة ألوان أوركسترالية كاملة"
      }),
      earTip: text({
        "de": "Breiter, tragender Streicher-Teppich als Basis, darüber gezielte Holzbläser-Farben und glanzvolle Blech-Höhepunkte.",
        "en": "A broad, sustaining string bed as the foundation, topped by distinct woodwind colors and radiant brass climaxes.",
        "fr": "Large tapis continu des cordes en base, ponctué de couleurs de bois ciblées et de sommets éclatants aux cuivres.",
        "es": "Amplio colchón de cuerdas como base, coronado por colores puntuales de madera y clímax resplandecientes del metal.",
        "it": "Ampio tappeto d’archi come base, sopra il quale spiccano i colori mirati dei legni e i culmini splendenti degli ottoni.",
        "nl": "Een breed, dragend strijkerstapijt als fundament, met daarboven sprekende houtblazerskleuren en stralende koperclimaxen.",
        "pl": "Szeroki, nośny dywan smyczków jako podstawa, nad nim punktowe barwy drewna i promienne kulminacje blachy.",
        "tr": "Tabanda geniş ve taşıyıcı yaylı halısı, üzerinde seçkin tahta üflemeli renkleri ve görkemli bakır zirveleri.",
        "uk": "Широкий, суцільний килим струнних як основа, поверх якого звучать точкові барви дерев’яних і сяючі кульмінації міді.",
        "ur": "بنیاد پر اسٹرنگز کا وسیع ریشمی فرش، اس کے اوپر وڈونڈز کے رنگ اور براس کے شاندار عروج۔",
        "ar": "بساط عريض ومتواصل من الوتريات كأساس، تعلوه ألوان الخشبيات المنتقاة وذروات النحاسيات الساطعة."
      }),
      desc: text({
        "de": "Warum sitzen im Orchester über 50 Streicher neben nur je 2–4 Holz- und Blechbläsern? Weil eine einzige Trompete oder Posaune lauter schmettert als viele Violinen zusammen! Die großen Streichergruppen bilden das weiche, flächendeckende <em>Fundament</em>, während die individuell gefärbten Holzbläser Akzente setzen, das Blech glanzvolle Höhepunkte türmt und Pauke/Schlagwerk rhythmische Dramatik liefern.",
        "en": "Why sit over 50 string players across from just 2–4 winds or brass? Because a single trumpet cuts straight through ten violins! Large string sections weave the warm sustaining <em>fabric</em>, individually voiced woodwinds sketch agile melodies, brass raises towering climaxes, and timpani &amp; percussion drive drama.",
        "fr": "Pourquoi plus de 50 cordes face à seulement 2 à 4 bois ou cuivres ? Parce qu’une seule trompette perce à travers dix violons ! Le grand pupitre des cordes tisse le <em>tapis</em> continu, les bois solistes dessinent les lignes agiles, les cuivres dressent les sommets héroïques et timbales &amp; percussions insufflent le souffle dramatique.",
        "es": "¿Por qué más de 50 cuerdas frente a solo 2 a 4 maderas o metales? ¡Porque una sola trompeta atraviesa diez violines! La gran sección de cuerda teje la <em>alfombra</em> continua, las maderas solistas dibujan las líneas ágiles, los metales levantan las cumbres heroicas y los timbales &amp; la percusión insuflan el aliento dramático.",
        "it": "Perché oltre 50 archi contro appena 2–4 legni o ottoni? Perché una sola tromba supera dieci violini! La grande sezione d’archi tesse il <em>tappeto</em> continuo, i legni solisti disegnano linee agili, gli ottoni innalzano le vette eroiche e timpani &amp; percussioni infondono il respiro drammatico.",
        "nl": "Waarom zitten er in een orkest meer dan 50 strijkers tegenover slechts 2–4 hout- of koperblazers? Omdat één enkele trompet moeiteloos boven tien violen uitkomt! Grote strijkersgroepen vormen het warme, dragende <em>fundament</em>, individueel gekleurde houtblazers schetsen wendbare melodieën, het koper bouwt grootse climaxen op en pauken &amp; slagwerk zorgen voor ritmische dramatiek.",
        "pl": "Dlaczego naprzeciw 50+ smyczkowców siedzi zaledwie 2–4 trąbki? Bo jedna trąbka potrafi przekrzyczeć dziesięć skrzypiec! Liczne smyczki tkają ciepłą ciągłą <em>kanwę</em>, solowe dęte drewniane rysują giętkie melodie, blacha buduje monumentalne kulminacje, a kotły i perkusja napędzają dramaturgię.",
        "tr": "Neden 2–4 tahta veya bakır üflemeliye karşılık 50'den fazla yaylı vardır? Çünkü tek bir trompet on kemanı bastırır! Büyük yaylı grubu kesintisiz <em>halıyı</em> dokur, solo tahta üflemeliler çevik çizgiler çizer, bakırlar kahramanca zirveler kurar, timpani ve vurmalılar ise dramatik nefesi üfler.",
        "uk": "Чому навпроти 50+ струнників сидять усього 2–4 духовики? Бо одна труба перекриє десять скрипок! Великі групи струнних тчуть теплу тягучу <em>тканину</em>, солістичні дерев’яні вимальовують гнучкі мелодії, мідь будує величні кульмінації, а литаври й перкусія тримають драматургію.",
        "ur": "صرف 2–4 ٹرمپٹ کے سامنے 50 اسٹرنگز کیوں؟ کیونکہ ایک ٹرمپٹ دس وائلنوں کی آواز چیر دیتا ہے! اسٹرنگز نرم بنیاد بُنتے ہیں، وڈونڈز دھنیں سجاتے ہیں، براس عروج اٹھاتا ہے اور پرکشن ڈرامہ بھرتا ہے۔",
        "ar": "لماذا يوجد أكثر من 50 عازف وتريات مقابل 2–4 آلات نفخ خشبية أو نحاسية؟ لأن ترومبيت واحداً يطغى على عشر آلات كمان! ينسج قسم الوتريات الكبير <em>البساط</em> الصوتي المتصل، وترسم الخشبيات المنفردة خطوطاً رشيقة، وتبني النحاسيات الذروات البطولية، بينما تضخ التيمباني والإيقاعات النفس الدرامي."
      }),
      demos: [
        {
          label: text({
            "de": "Streicher-Teppich + Blech-Fanfare",
            "en": "String Bed + Brass Fanfare",
            "fr": "Tapis de cordes + Fanfare de cuivres",
            "es": "Colchón de cuerdas + fanfarria de metales",
            "it": "Tappeto d’archi + fanfara d’ottoni",
            "nl": "Strijkerstapijt + koperfanfare",
            "pl": "Dywan smyczków + fanfara blachy",
            "tr": "Yaylı halısı + bakır fanfarı",
            "uk": "Килим струнних + фанфара міді",
            "ur": "اسٹرنگز فرش + براس فین فیئر",
            "ar": "بساط وتريات + فانفار نحاسية"
          }),
          ensembleKey: "ens-orchestra"
        }
      ]
    },
    {
      name: text({
        "de": "Kammermusik (Streichquartett & Bläserquintett)",
        "en": "Chamber Music (String Quartet & Woodwind Quintet)",
        "fr": "Musique de chambre (Quatuor à cordes & Quintette à vent)",
        "es": "Música de cámara (cuarteto de cuerda & quinteto de viento)",
        "it": "Musica da camera (quartetto d’archi & quintetto di fiati)",
        "nl": "Kamermuziek (strijkkwartet & blaaskwintet)",
        "pl": "Muzyka kameralna (kwartet smyczkowy i kwintet dęty)",
        "tr": "Oda müziği (yaylı dörtlüsü & üflemeli beşlisi)",
        "uk": "Камерна музика (струнний квартет і духовий квінтет)",
        "ur": "چیمبر میوزک (اسٹرنگ کوارٹیٹ اور وڈونڈ کوئنٹیٹ)",
        "ar": "موسيقى الحجرة (الرباعي الوتري والخماسي النفخي)"
      }),
      icon: variants({de: "inst-quartet"}),
      tag: text({
        "de": "Solistische Transparenz",
        "en": "Soloistic Transparency",
        "fr": "Transparence soliste",
        "es": "Transparencia solista",
        "it": "Trasparenza solistica",
        "nl": "Solistische transparantie",
        "pl": "Przejrzystość solowa",
        "tr": "Solo şeffaflığı",
        "uk": "Сольна прозорість",
        "ur": "سولو جیسی شفافیت",
        "ar": "شفافية فردية"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "4 bis 5 gleichberechtigte Stimmen",
        "en": "4–5 equal conversational voices",
        "fr": "4 à 5 voix égales en dialogue",
        "es": "4 a 5 voces iguales en diálogo",
        "it": "4 o 5 voci paritarie in dialogo",
        "nl": "4 tot 5 gelijkwaardige stemmen",
        "pl": "4–5 równoprawnych rozmówców",
        "tr": "Diyalog halindeki 4 veya 5 eşit ses",
        "uk": "4–5 рівноправних співрозмовників",
        "ur": "4–5 برابر گفتگو کرتی آوازیں",
        "ar": "4 أو 5 أصوات متكافئة في حوار متصل"
      }),
      tuning: text({
        "de": "Reine Intonation im Zusammenspiel",
        "en": "Pure adaptive ensemble intonation",
        "fr": "Intonation adaptative pure en ensemble",
        "es": "Afinación pura adaptativa en conjunto",
        "it": "Intonazione giusta adattiva d’insieme",
        "nl": "Zuivere intonatie in het samenspel",
        "pl": "Żywa adaptacyjna intonacja zespołowa",
        "tr": "Topluluk içi uyumlu saf entonasyon",
        "uk": "Жива адаптивна інтонація в ансамблі",
        "ur": "خالص باہمی ہم آہنگی",
        "ar": "ضبط طبيعي متناغم داخل المجموعة"
      }),
      role: text({
        "de": "Feines Wechselgespräch wie im Chorsatz",
        "en": "Intimate interplay just like four-part SATB singing",
        "fr": "Jeu d’ensemble intime comparable au quatuor vocal SATB",
        "es": "Juego de conjunto íntimo, comparable al cuarteto vocal SATB",
        "it": "Gioco d’insieme intimo, paragonabile al quartetto vocale SATB",
        "nl": "Intiem samenspel net als in een vierstemmig SATB-koor",
        "pl": "Subtelny dialog głosów jak w chórze SATB",
        "tr": "SATB vokal dörtlüsüne benzer samimi birlikte çalma",
        "uk": "Тонка перекличка голосів на кшталт хору SATB",
        "ur": "SATB کورس کی طرح قریبی مکالمہ",
        "ar": "تفاعل حميمي شبيه بكورال SATB الرباعي"
      }),
      earTip: text({
        "de": "Jede einzelne Stimme bleibt glasklar verfolgbar – wie ein Gespräch unter vier gleichberechtigten Personen.",
        "en": "Every single voice remains crystal-clear to follow — like an intimate conversation among four equals.",
        "fr": "Chaque voix reste limpide et facile à suivre — comme une conversation entre quatre partenaires égaux.",
        "es": "Cada voz se sigue con claridad cristalina, como una conversación entre cuatro personas en igualdad.",
        "it": "Ogni singola voce resta limpida e seguibile, come una conversazione tra quattro persone alla pari.",
        "nl": "Elke afzonderlijke stem blijft glashelder te volgen — als een goed gesprek tussen vier gelijkwaardige partners.",
        "pl": "Każdy pojedynczy głos da się śledzić jak na dłoni — niczym rozmowę czworga równorzędnych partnerów.",
        "tr": "Her tekil ses cam gibi net takip edilir — dört eşit kişinin sohbeti gibi.",
        "uk": "Кожен окремий голос залишається кришталево чітким — наче жива розмова чотирьох рівноправних співрозмовників.",
        "ur": "ہر ایک آواز شیشے کی طرح الگ پیچھا کی جا سکتی ہے — گویا چار برابر ساتھی آپس میں گفتگو کر رہے ہوں۔",
        "ar": "يبقى كل صوت منفرداً واضحاً كالبلور — كحوار حي بين أربعة متحدثين متكافئين."
      }),
      desc: text({
        "de": "Im klassischen <strong>Streichquartett</strong> (2 Violinen, Viola, Cello) bilden die vier Instrumente exakt das Gegenstück zum vierstimmigen SATB-Chor: homogen im Klang, maximal durchsichtig und beweglich. Im <strong>Bläserquintett</strong> (Flöte, Oboe, Klarinette, Fagott + Waldhorn!) reizt genau das Gegenteil: fünf völlig unterschiedliche Klangfarben verschmelzen durch das vermittelnde Horn.",
        "en": "A classic <strong>string quartet</strong> (2 violins, viola, cello) mirrors a four-part choir cleanly: unified timbre, razor clarity, and agile counterpoint. The <strong>woodwind quintet</strong> (flute, oboe, clarinet, bassoon + French horn!) embraces the exact opposite — five contrasting voices blended smoothly together by the warm horn.",
        "fr": "Le <strong>quatuor à cordes</strong> classique (2 violons, alto, violoncelle) reflète idéalement un chœur à quatre voix : timbre unifié, lisibilité chirurgicale et contrepoint souple. Le <strong>quintette à vent</strong> (flûte, hautbois, clarinette, basson + cor d’harmonie !) relève le défi inverse : cinq couleurs opposées fondues ensemble par la chaleur du cor.",
        "es": "El <strong>cuarteto de cuerda</strong> clásico (2 violines, viola, violonchelo) refleja idealmente un coro a cuatro voces: timbre unificado, legibilidad quirúrgica y contrapunto flexible. El <strong>quinteto de viento</strong> (flauta, oboe, clarinete, fagot + ¡trompa!) afronta el reto inverso: cinco colores opuestos fundidos gracias a la calidez de la trompa.",
        "it": "Il <strong>quartetto d’archi</strong> classico (2 violini, viola, violoncello) rispecchia idealmente un coro a quattro voci: timbro unificato, leggibilità chirurgica e contrappunto flessibile. Il <strong>quintetto di fiati</strong> (flauto, oboe, clarinetto, fagotto + corno!) affronta la sfida opposta: cinque colori contrastanti fusi grazie al calore del corno.",
        "nl": "Een klassiek <strong>strijkkwartet</strong> (2 violen, altviool, cello) is het exacte spiegelbeeld van een vierstemmig koor: een homogeen klankbeeld, uiterst transparant en wendbaar. Het <strong>blaaskwintet</strong> (fluit, hobo, klarinet, fagot + hoorn!) zoekt juist het tegenovergestelde op — vijf sterk verschillende klankkleuren die door de warme hoorn prachtig samensmelten.",
        "pl": "Klasyczny <strong>kwartet smyczkowy</strong> (2 skrzypiec, altówka, wiolonczela) idealnie odwzorowuje chór czterogłosowy: spójny jednorodny timbr, laserowa klarowność i żywy kontrapunkt. <strong>Kwintet dęty</strong> (flet, obój, klarnet, fagot + waltornia!) wybiera odwrotną drogę — pięć kontrastowych głosów, które miękko skleja ciepła waltornia.",
        "tr": "Klasik <strong>yaylı dörtlüsü</strong> (2 keman, viyola, çello) dört sesli bir koroyu mükemmel biçimde yansıtır: bütünlüklü tını, cerrahi netlik ve esnek kontrpuan. <strong>Üflemeli beşlisi</strong> (flüt, obua, klarnet, fagot + korno!) ise tam tersi meydan okumayı üstlenir: kornonun sıcaklığı sayesinde kaynaşan beş zıt renk.",
        "uk": "Класичний <strong>струнний квартет</strong> (2 скрипки, альт, віолончель) точно дзеркалить чотириголосний хор: єдиний тембр, бритвена чистота й жвавий контрапункт. <strong>Духовий квінтет</strong> (флейта, гобой, кларнет, фагот + валторна!) бере зворотний шлях — п’ять контрастних тембрів, які м’яко зшиває тепла валторна.",
        "ur": "<strong>اسٹرنگ کوارٹیٹ</strong> (2 وائلن، وائولا، چیلّو) چار حصوں کے کورس کا آئینہ دار ہے، جبکہ <strong>وڈونڈ کوئنٹیٹ</strong> (فلوٹ، اوبو، کلارنیٹ، بسون + فرنچ ہارن) پانچ الگ رنگوں کو خوبصورتی سے ملاتا ہے۔",
        "ar": "يعكس <strong>الرباعي الوتري</strong> الكلاسيكي (كمانان، فيولا، تشيلو) الكورال رباعي الأصوات بدقة: لون متجانس، وضوح جراحي، وكونترابنط مرن. أما <strong>الخماسي النفخي</strong> (فلوت، أوبوا، كلارينيت، باصون + هورن!) فيخوض التحدي المعاكس: خمسة ألوان متباينة يصهرها دفء الهورن."
      }),
      demos: [
        {
          label: text({
            "de": "Streichquartett (4 Stimmen bauen auf)",
            "en": "String Quartet (4 Voices Building)",
            "fr": "Quatuor à cordes (4 voix empilées)",
            "es": "Cuarteto de cuerda (4 voces en construcción)",
            "it": "Quartetto d’archi (4 voci in entrata)",
            "nl": "Strijkkwartet (4 stemmen bouwen op)",
            "pl": "Kwartet smyczkowy (4 głosy wchodzą po kolei)",
            "tr": "Yaylı dörtlüsü (4 ses katmanlanır)",
            "uk": "Струнний квартет (4 голоси вибудовуються)",
            "ur": "اسٹرنگ کوارٹیٹ (4 آوازیں جڑتی ہوئی)",
            "ar": "رباعي وتري (تراكم الأصوات الأربعة)"
          }),
          ensembleKey: "ens-quartet"
        }
      ]
    },
    {
      name: text({
        "de": "Bigband & Jazz-Combo",
        "en": "Big Band & Jazz Combo",
        "fr": "Big Band & Formation Jazz",
        "es": "Big band & formación de jazz",
        "it": "Big band & formazione jazz",
        "nl": "Bigband & jazzcombo",
        "pl": "Big-band i combo jazzowe",
        "tr": "Big band & caz topluluğu",
        "uk": "Біг-бенд і джаз-комбо",
        "ur": "بگ بینڈ اور جاز کومبو",
        "ar": "البيغ باند وفرقة الجاز (Big Band & Jazz Combo)"
      }),
      icon: variants({de: "inst-bigband"}),
      tag: text({
        "de": "Rhythmusgruppe vs. Horn-Section",
        "en": "Rhythm Section vs. Horn Section",
        "fr": "Section rythmique vs Pupitres de soufflants",
        "es": "Sección rítmica vs. secciones de viento",
        "it": "Sezione ritmica vs. sezioni di fiati",
        "nl": "Ritmesectie vs. blazerssectie",
        "pl": "Sekcja rytmiczna vs. sekcja dęta",
        "tr": "Ritim bölümü vs. üflemeli grupları",
        "uk": "Ритм-секція vs. Духова секція",
        "ur": "ردھم سیکشن بمقابلہ ہارن سیکشن",
        "ar": "قسم الإيقاع مقابل قسم النفخ"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Komplette Jazz-Satztechnik (Block-Voicings)",
        "en": "Tight jazz section writing (block voicings)",
        "fr": "Écriture serrée en blocs d’accords (block voicings)",
        "es": "Escritura cerrada en bloques de acordes (block voicings)",
        "it": "Scrittura stretta a blocchi d’accordi (block voicings)",
        "nl": "Strakke jazz-zetting (block voicings)",
        "pl": "Gęste układy jazzowe (block voicings)",
        "tr": "Sıkı blok akor yazımı (block voicings)",
        "uk": "Щільне джазове аранжування (block voicings)",
        "ur": "کسے ہوئے جاز بلاک وائسنگز",
        "ar": "كتابة تآلفات متقاربة (Block Voicings)"
      }),
      tuning: text({
        "de": "Swing-Phrasierung & Call-and-Response",
        "en": "Swing phrasing & call-and-response",
        "fr": "Phrasé swing & questions-réponses",
        "es": "Fraseo swing y pregunta-respuesta",
        "it": "Fraseggio swing e domanda-risposta",
        "nl": "Swing-frasering & call-and-response",
        "pl": "Frazowanie swingowe i zawołanie–odpowiedź",
        "tr": "Swing cümleleme ve soru-cevap",
        "uk": "Свінгове фразування й питання-відповідь",
        "ur": "سوئنگ اور سوال و جواب",
        "ar": "تعبير السوينغ والسؤال والجواب"
      }),
      role: text({
        "de": "Antrieb durch Walking Bass/Drums + Bläser-Riffs",
        "en": "Driving walking bass & drums beneath stacked horns",
        "fr": "Walking bass & batterie propulsives sous des cuivres superposés",
        "es": "Walking bass y batería propulsoras bajo metales superpuestos",
        "it": "Walking bass e batteria propulsivi sotto gli ottoni sovrapposti",
        "nl": "Aandrijving door walking bass & drums onder blazersriffs",
        "pl": "Sprężysty walking bass i bębny pod sekcją dętą",
        "tr": "Üst üste bakırların altında itici walking bass ve bateri",
        "uk": "Пружний walking bass і барабани під духовими пачками",
        "ur": "چلتے باس اور ڈرمز کے اوپر کڑکتے ہارنز",
        "ar": "باص ماشٍ ودرامز دافعان تحت طبقات النحاسيات"
      }),
      earTip: text({
        "de": "Durchlaufender Swing-Puls von Becken & Walking Bass unter präzisen, synkopierten Bläser-Einwürfen.",
        "en": "A continuous swing pulse from ride cymbal and walking bass beneath tight, syncopated horn punches.",
        "fr": "Pulsation swing continue de la cymbale ride et du walking bass sous des interventions syncopées des soufflants.",
        "es": "Pulso swing continuo de platos y walking bass bajo intervenciones sincopadas y precisas de los vientos.",
        "it": "Pulsazione swing continua di piatto ride e walking bass sotto interventi sincopati e precisi dei fiati.",
        "nl": "Een doorlopende swingpuls van ride-bekken en walking bass onder strakke, gesyncopeerde blazersaccenten.",
        "pl": "Nieprzerwany swingowy puls talerza i walking basu pod precyzyjnymi, synkopowanymi wejściami sekcji dętej.",
        "tr": "Keskin ve senkoplu üflemeli girişlerinin altında ziller ve walking bass'ın kesintisiz swing nabzı.",
        "uk": "Неперервний свінговий пульс тарілок і walking bass під точними синкопованими вкиданнями духових.",
        "ur": "سمبلز اور واکنگ باس کی مسلسل سوئنگ نبض کے اوپر ہارنز کے چست، سنکوپیٹڈ جملے۔",
        "ar": "نبض سوينغ متواصل من الصنوج والباص الماشي تحت مداخلات متقطعة دقيقة من قسم النفخ."
      }),
      desc: text({
        "de": "Eine klassische Bigband teilt sich klar auf: Die <strong>Rhythmusgruppe</strong> (Schlagzeug, Kontra-/E-Bass, Piano, Gitarre) liefert durchgehend Puls, Harmoniegerüst und Swing. Gegenüber steht die <strong>Horn-Section</strong> aus bis zu 5 Saxophonen, 4 Posaunen und 4 Trompeten, die sich in kompakten, reibungsreichen Jazz-Akkorden (<em>Drop-2-Voicings</em>) musikalische Bälle zuwerfen.",
        "en": "Big bands split cleanly in two: the <strong>rhythm section</strong> (drums, upright/electric bass, piano, guitar) supplies nonstop groove, swing, and changes, while the <strong>horn section</strong> (5 saxophones, 4 trombones, 4 trumpets) tosses punchy jazz voicings (like <em>Drop-2 chords</em>) back and forth in thrilling call-and-response.",
        "fr": "Le big band s’équilibre en deux pôles : la <strong>section rythmique</strong> (batterie, contrebasse/basse, piano, guitare) fournit sans relâche swing et harmonie, pendant que les <strong>soufflants</strong> (5 saxophones, 4 trombones, 4 trompettes) s’échangent des renversements serrés (tels les <em>Drop-2</em>) dans un vif jeu de questions-réponses.",
        "es": "La big band se equilibra en dos polos: la <strong>sección rítmica</strong> (batería, contrabajo/bajo, piano, guitarra) aporta sin descanso swing y armonía, mientras los <strong>vientos</strong> (5 saxofones, 4 trombones, 4 trompetas) se intercambian inversiones cerradas (como los <em>drop-2</em>) en un vivo juego de pregunta y respuesta.",
        "it": "La big band si regge su due poli: la <strong>sezione ritmica</strong> (batteria, contrabbasso/basso, pianoforte, chitarra) fornisce senza sosta swing e armonia, mentre i <strong>fiati</strong> (5 sassofoni, 4 tromboni, 4 trombe) si scambiano rivolti serrati (come i <em>drop-2</em>) in un vivace botta e risposta.",
        "nl": "Een klassieke bigband bestaat duidelijk uit twee delen: de <strong>ritmesectie</strong> (drums, contrabas/basgitaar, piano, gitaar) levert onafgebroken groove, swing en het harmonisch fundament, terwijl de <strong>blazerssectie</strong> (tot wel 5 saxofoons, 4 trombones en 4 trompetten) elkaar krachtige jazzakkoorden (zoals <em>Drop-2-voicings</em>) toespeelt in een meeslepend vraag-en-antwoordspel.",
        "pl": "Big-band dzieli się na dwie drużyny: <strong>sekcja rytmiczna</strong> (perkusja, kontrabas/bas, fortepian, gitara) stale utrzymuje swing i harmonię, a <strong>sekcje dęte</strong> (5 saksofonów, 4 puzony, 4 trąbki) przerzucają się gęstymi akordowymi blokami (np. <em>Drop-2 voicings</em>) w energetycznym dialogu.",
        "tr": "Big band iki kutup üzerinde yükselir: <strong>ritim bölümü</strong> (bateri, kontrbas/bas, piyano, gitar) kesintisiz swing ve armoni sağlar; <strong>üflemeliler</strong> (5 saksafon, 4 trombon, 4 trompet) ise canlı bir çağrı-yanıt içinde sıkı çevrimler (<em>drop-2</em> gibi) paslaşır.",
        "uk": "Біг-бенд ділиться навпіл: <strong>ритм-секція</strong> (ударні, контрабас/бас, рояль, гітара) безупинно тримає свінг і гармонію, а <strong>духові секції</strong> (5 саксофонів, 4 тромбони, 4 труби) перекидаються соковитими джазовими пачками (на кшталт <em>Drop-2 войсингів</em>) в енергійному діалозі.",
        "ur": "<strong>ردھم سیکشن</strong> (ڈرمز، باس، پیانو، گٹار) مسلسل گروو اور کارڈز دیتا ہے، جبکہ <strong>ہارن سیکشن</strong> (سیکسز، ٹرامبون، ٹرمپٹ) شاندار سوال و جواب میں جاز کارڈز اچھالتا ہے۔",
        "ar": "يقوم البيغ باند على قطبين: <strong>قسم الإيقاع</strong> (درامز، كونتراباص/باص، بيانو، جيتار) الذي يؤمّن السوينغ والهارموني المتواصلين؛ و<strong>قسم النفخ</strong> (5 ساكسفونات، 4 ترومبونات، 4 ترومبيتات) الذي يتبادل توزيعات محكمة (مثل <em>Drop-2</em>) في حوار حيوي من النداء والاستجابة."
      }),
      demos: [
        {
          label: text({
            "de": "Bigband (Walking Bass + Horn-Section)",
            "en": "Big Band (Walking Bass + Horn Section)",
            "fr": "Big Band (Walking Bass + Section de cuivres)",
            "es": "Big band (walking bass + sección de vientos)",
            "it": "Big band (walking bass + sezione fiati)",
            "nl": "Bigband (walking bass + blazerssectie)",
            "pl": "Big-band (walking bass + sekcja dęta)",
            "tr": "Big band (walking bass + üflemeli grubu)",
            "uk": "Біг-бенд (Walking Bass + духова секція)",
            "ur": "بگ بینڈ (واکنگ باس + ہارن سیکشن)",
            "ar": "بيغ باند (باص ماشٍ + قسم النفخ)"
          }),
          ensembleKey: "ens-bigband"
        }
      ]
    },
    {
      name: text({
        "de": "Moderne Pop-, Rock- & Funkband",
        "en": "Modern Pop, Rock & Funk Band",
        "fr": "Groupe moderne Pop, Rock & Funk",
        "es": "Grupo moderno de pop, rock & funk",
        "it": "Band moderna di pop, rock & funk",
        "nl": "Moderne pop-, rock- & funkband",
        "pl": "Współczesny zespół pop, rock i funk",
        "tr": "Modern pop, rock & funk grubu",
        "uk": "Сучасний поп-, рок- та фанк-гурт",
        "ur": "جدید پاپ، راک اور فنک بینڈ",
        "ar": "فرقة البوب والروك والفانك الحديثة"
      }),
      icon: variants({de: "inst-rockband"}),
      tag: text({
        "de": "Kompakte Rollenverteilung",
        "en": "Focused Sonic Lanes",
        "fr": "Pistes fréquentielles ciblées",
        "es": "Pistas de frecuencia definidas",
        "it": "Corsie di frequenza ben definite",
        "nl": "Duidelijke rolverdeling",
        "pl": "Skupione pasma brzmieniowe",
        "tr": "Net ayrılmış frekans şeritleri",
        "uk": "Сфокусовані звукові доріжки",
        "ur": "مخصوص صوتی گلیاں",
        "ar": "مسارات ترددية مفصولة بوضوح"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "Sub-Fundament bis Präsenz-Vokalbereich",
        "en": "Sub-bass floor to vocal presence air",
        "fr": "De l’assise sub-basse à l’air de présence vocale",
        "es": "De la base de subbajo al aire de la presencia vocal",
        "it": "Dalla base di sub-basso all’aria della presenza vocale",
        "nl": "Van subbas-fundament tot vocale presentie",
        "pl": "Od subbasowego fundamentu po powietrze wokalu",
        "tr": "Sub-bas temelinden vokal varlığının havasına",
        "uk": "Від саб-низового фундаменту до вокального повітря",
        "ur": "سب باس سے آواز کی چمک تک",
        "ar": "من أرضية الساب-باص إلى هواء حضور الصوت الغنائي"
      }),
      tuning: text({
        "de": "Tightes Timing zwischen Kick & Bass",
        "en": "Locked pocket between kick & bass",
        "fr": "Pocket verrouillé entre grosse caisse & basse",
        "es": "Pocket bloqueado entre bombo y bajo",
        "it": "Pocket serrato tra grancassa e basso",
        "nl": "Strakke timing tussen kick & bas",
        "pl": "Zazębiony „pocket” między stopą a basem",
        "tr": "Bas davul ile bas gitar arasında sıkı pocket",
        "uk": "Замкнена кишеня між бочкою й басом",
        "ur": "کِک اور باس کا بندھا پاکٹ",
        "ar": "تلاحم محكم بين الكيك وجيتار الباص"
      }),
      role: text({
        "de": "Groove, eingängige Hooks & Gesangsfokus",
        "en": "Tight groove, memorable hooks & clear vocal spotlight",
        "fr": "Groove solide, refrains mémorables & mise en valeur de la voix",
        "es": "Groove sólido, estribillos memorables y realce de la voz",
        "it": "Groove solido, ritornelli memorabili e risalto della voce",
        "nl": "Strakke groove, pakkende hooks & focus op de zang",
        "pl": "Nośny groove, wyraziste riffy i miejsce na wokal",
        "tr": "Sağlam groove, akılda kalıcı nakaratlar ve öne çıkan vokal",
        "uk": "Щільний ґрув, чіпкі хуки та простір для вокалу",
        "ur": "کسا ہوا گروو، یادگار ہُکس اور واضح لیڈ آواز",
        "ar": "إيقاع متماسك، لوازِم لا تُنسى وصوت غنائي بارز"
      }),
      earTip: text({
        "de": "Kick & E-Bass schweißen den Boden zusammen, Snare markiert 2 & 4, Tasten/Gitarren füllen die Mitten mit Raum für Gesang.",
        "en": "Kick and electric bass weld the floor together, snare marks 2 & 4, and keys/guitars fill the mids with space for the vocal.",
        "fr": "Grosse caisse et basse soudent le socle, la caisse claire marque 2 & 4, claviers et guitares remplissent les médiums en laissant respirer la voix.",
        "es": "Bombo y bajo sueldan el suelo, la caja marca 2 y 4, y teclados o guitarras llenan los medios dejando sitio a la voz.",
        "it": "Grancassa e basso saldano il fondo, il rullante scandisce 2 e 4, tastiere e chitarre riempiono i medi lasciando aria alla voce.",
        "nl": "Kick en elektrische bas leggen samen de basis, de snare markeert tel 2 & 4 en toetsen/gitaren vullen het midden met ruimte voor de zang.",
        "pl": "Stopa i bas spajają dół, werbel wyznacza 2 i 4, a klawisze i gitary wypełniają środek, zostawiając przestrzeń dla wokalu.",
        "tr": "Bas davul ve bas tabanı kilitler, trampet 2 ve 4'ü işaretler, tuşlular ve gitarlar vokale yer bırakarak orta bölgeyi doldurur.",
        "uk": "Бочка й бас-гітара зварюють низ, малий тримає 2 і 4, а клавішні з гітарами заповнюють середину, залишаючи простір для вокалу.",
        "ur": "کِک اور باس نچلا فرش جوڑتے ہیں، اسنیئر 2 اور 4 پر نشان لگاتا ہے، اور گٹار و کی بورڈز گلوکاری کے لیے جگہ چھوڑ کر درمیان بھرتے ہیں۔",
        "ar": "يلتحم الكيك وجيتار الباص في القاع، ويؤكد السنير النبضتين 2 و4، وتملأ المفاتيح والجيتارات الوسط مع ترك مساحة للغناء."
      }),
      desc: text({
        "de": "<strong>Bassdrum + E-Bass (oder 808)</strong> teilen sich den Bassbereich (40–250 Hz) als gemeinsamer Motor. <strong>Snare & Hi-Hat</strong> spannen das rhythmische Netz. <strong>Gitarren, Klavier oder Synths</strong> besetzen den warmen Mittelbereich (300 Hz – 3 kHz) – und halten sich bei der Strophe oft zurück, um dem <strong>Gesang</strong> in der Präsenz-Mitte (1–4 kHz) Luft zu lassen.",
        "en": "<strong>Kick + bass guitar (or 808)</strong> lock into the low-end pocket (40–250 Hz). <strong>Snare &amp; hi-hat</strong> snap the rhythmic frame. <strong>Guitars, keys, or synths</strong> fill warm mids (300 Hz – 3 kHz) while ducking politely back in verses to leave open breathing room for the <strong>lead vocal</strong> (1–4 kHz).",
        "fr": "<strong>Grosse caisse + basse électrique (ou 808)</strong> verrouillent le socle grave (40–250 Hz). <strong>Caisse claire &amp; charleston</strong> découpent le cadre rythmique. <strong>Guitares, claviers ou synthés</strong> habillent le médium (300 Hz – 3 kHz) tout en s’effaçant légèrement dans les couplets pour laisser respirer le <strong>chant principal</strong> (1–4 kHz).",
        "es": "<strong>Bombo + bajo eléctrico (o 808)</strong> cierran la base grave (40–250 Hz). <strong>Caja &amp; charles</strong> recortan el marco rítmico. <strong>Guitarras, teclados o sintes</strong> visten los medios (300 Hz – 3 kHz) mientras se retiran un poco en las estrofas para dejar respirar a la <strong>voz principal</strong> (1–4 kHz).",
        "it": "<strong>Grancassa + basso elettrico (o 808)</strong> sigillano le fondamenta gravi (40–250 Hz). <strong>Rullante &amp; hi-hat</strong> scolpiscono la cornice ritmica. <strong>Chitarre, tastiere o synth</strong> vestono i medi (300 Hz – 3 kHz) ritraendosi leggermente nelle strofe per lasciare respirare la <strong>voce principale</strong> (1–4 kHz).",
        "nl": "<strong>Bassdrum + basgitaar (of 808)</strong> vormen samen het strakke laag (40–250 Hz). <strong>Snare &amp; hihat</strong> zetten het ritmische kader neer. <strong>Gitaren, toetsen of synths</strong> vullen het warme middengebied (300 Hz – 3 kHz), maar houden zich in de coupletten vaak wat in om ademruimte te laten voor de <strong>zang</strong> (1–4 kHz).",
        "pl": "<strong>Stopa + gitara basowa (lub 808)</strong> zazębiają się w niskim „pocket” (40–250 Hz). <strong>Werbel i hi-hat</strong> definiują ramę rytmiczną. <strong>Gitary, klawisze i syntezatory</strong> wypełniają środek (300 Hz – 3 kHz), zostawiając w zwrotkach otwarte okno dla <strong>głównego wokalu</strong> (1–4 kHz).",
        "tr": "<strong>Bas davul + bas gitar (veya 808)</strong> pes temeli (40–250 Hz) mühürler. <strong>Trampet &amp; hi-hat</strong> ritmik çerçeveyi yontar. <strong>Gitarlar, tuşlular veya synth'ler</strong> orta bölgeyi (300 Hz – 3 kHz) doldurur ve <strong>ana vokalin</strong> (1–4 kHz) nefes alması için kıtalarda hafifçe geri çekilir.",
        "uk": "<strong>Бочка + бас-гітара (або 808)</strong> зчіплюються в низькій «кишені» (40–250 Гц). <strong>Малий і хай-хет</strong> тримають ритмічну рамку. <strong>Гітари, клавішні й синти</strong> заповнюють середину (300 Гц – 3 кГц), тактовно поступаючись місцем у куплетах <strong>головному вокалу</strong> (1–4 кГц).",
        "ur": "<strong>کِک + باس</strong> (40–250 Hz) نچلا پاکٹ تھامتے ہیں۔ <strong>اسنیئر و ہائی ہیٹ</strong> تال کا فریم بناتے ہیں۔ <strong>گٹار و کی بورڈز</strong> درمیانی رینج بھرتے اور <strong>مرکزی گلوکار</strong> (1–4 kHz) کے لیے کھلی جگہ چھوڑتے ہیں۔",
        "ar": "يحكم <strong>الكيك + جيتار الباص (أو 808)</strong> القاعدة الجهيرة (40–250 Hz). وينحت <strong>السنير والهاي-هات</strong> الإطار الإيقاعي. وتملأ <strong>الجيتارات والمفاتيح أو السنث</strong> المنطقة الوسطى (300 Hz – 3 kHz) مع تراجع لطيف في المقاطع ليتنفس <strong>الصوت الغنائي الرئيسي</strong> (1–4 kHz) بوضوح."
      }),
      demos: [
        {
          label: text({
            "de": "Band-Groove (Drums + Bass + Piano)",
            "en": "Band Groove (Drums + Bass + Piano)",
            "fr": "Groove de groupe (Batterie + Basse + Piano)",
            "es": "Groove de banda (batería + bajo + piano)",
            "it": "Groove di band (batteria + basso + piano)",
            "nl": "Bandgroove (drums + bas + piano)",
            "pl": "Groove zespołu (perkusja + bas + piano)",
            "tr": "Grup groove'u (bateri + bas + piyano)",
            "uk": "Ґрув гурту (ударні + бас + піаніно)",
            "ur": "بینڈ گروو (ڈرمز + باس + پیانو)",
            "ar": "إيقاع الفرقة (درامز + باص + بيانو)"
          }),
          ensembleKey: "ens-rockband"
        }
      ]
    },
    {
      name: text({
        "de": "Chor & Vokalensemble (SATB)",
        "en": "Choir & Vocal Ensemble (SATB)",
        "fr": "Chœur & Ensemble vocal (SATB)",
        "es": "Coro & conjunto vocal (SATB)",
        "it": "Coro & ensemble vocale (SATB)",
        "nl": "Koor & vocaal ensemble (SATB)",
        "pl": "Chór i zespół wokalny (SATB)",
        "tr": "Koro & vokal topluluğu (SATB)",
        "uk": "Хор і вокальний ансамбль (SATB)",
        "ur": "کوائر اور ووکل اینسمبل (SATB)",
        "ar": "الكورال والمجموعة الغنائية (SATB)"
      }),
      icon: variants({de: "inst-choir-ensemble"}),
      tag: text({
        "de": "Stimmen als Instrument",
        "en": "Voices as an Instrument",
        "fr": "Les voix comme instrument",
        "es": "Las voces como instrumento",
        "it": "Le voci come strumento",
        "nl": "Stemmen als instrument",
        "pl": "Głosy jako instrument",
        "tr": "Enstrüman olarak insan sesi",
        "uk": "Голоси як інструмент",
        "ur": "آوازیں بطور ساز",
        "ar": "الأصوات كآلة موسيقية"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Bass E bis Sopran c³ (SATB)",
        "en": "Bass E2 to Soprano C6 (SATB)",
        "fr": "De la basse Mi2 au soprano Do6 (SATB)",
        "es": "Del bajo Mi2 a la soprano Do6 (SATB)",
        "it": "Dal basso Mi2 al soprano Do6 (SATB)",
        "nl": "Bas E2 tot sopraan C6 (SATB)",
        "pl": "Bas E do sopranu c³ (SATB)",
        "tr": "Bas Mi2'den soprano Do6'ya (SATB)",
        "uk": "Від баса E2 до сопрано C6 (SATB)",
        "ur": "باس E2 سے سوپرانو C6 تک (SATB)",
        "ar": "من الباص E2 إلى السوبرانو C6 (SATB)"
      }),
      tuning: text({
        "de": "Flexible reine Intonation ohne feste Tasten",
        "en": "Flexible pure intonation without fixed keys",
        "fr": "Intonation pure flexible sans touches fixes",
        "es": "Afinación pura flexible sin teclas fijas",
        "it": "Intonazione giusta flessibile senza tasti fissi",
        "nl": "Flexibele zuivere intonatie zonder vaste toetsen",
        "pl": "Elastyczna czysta intonacja bez stałych klawiszy",
        "tr": "Sabit tuşlar olmadan esnek saf entonasyon",
        "uk": "Гнучка чиста інтонація без фіксованих клавіш",
        "ur": "بغیر مقررہ کنجیوں کے خالص لچکدار سُر",
        "ar": "ضبط طبيعي مرن بلا مفاتيح ثابتة"
      }),
      role: text({
        "de": "Reine Akkordverschmelzung, Text & menschliche Wärme",
        "en": "Seamless chord blend, text & human warmth",
        "fr": "Fusion harmonique pure, texte & chaleur humaine",
        "es": "Fusión armónica pura, texto y calidez humana",
        "it": "Fusione pura degli accordi, testo e calore umano",
        "nl": "Zuivere akkoordversmelting, tekst & menselijke warmte",
        "pl": "Czyste stapianie akordów, tekst i ludzkie ciepło",
        "tr": "Saf akor kaynaşması, söz ve insani sıcaklık",
        "uk": "Чисте злиття акордів, слово та людське тепло",
        "ur": "خالص کارڈ امتزاج، بول اور انسانی گرمائش",
        "ar": "اندماج تآلفات صافٍ، الكلمة، والدفء الإنساني"
      }),
      earTip: text({
        "de": "Nahtlose Verschmelzung von Sopran, Alt, Tenor und Bass – im A-cappella-Klang oft reiner und strahlender als Tasteninstrumente.",
        "en": "Seamless blend of soprano, alto, tenor, and bass — often purer and more radiant a cappella than any keyboard.",
        "fr": "Fusion homogène de soprano, alto, ténor et basse — souvent plus pure et rayonnante a cappella que tout clavier.",
        "es": "Fusión perfecta de soprano, contralto, tenor y bajo: a capela suele sonar más puro y radiante que cualquier teclado.",
        "it": "Fusione omogenea di soprano, contralto, tenore e basso: a cappella gli accordi risuonano spesso più puri e luminosi di una tastiera.",
        "nl": "Naadloze versmelting van sopraan, alt, tenor en bas — a capella vaak nog zuiverder en stralender dan welk toetsinstrument ook.",
        "pl": "Płynne stopienie sopranu, altu, tenoru i basu — w śpiewie a cappella akordy brzmią często czyściej i jaśniej niż na klawiaturze.",
        "tr": "Soprano, alto, tenor ve basın kusursuz kaynaşması — a cappella akorlar çoğu zaman tuşlu çalgılardan daha saf ve parlak tınlar.",
        "uk": "Безшовне злиття сопрано, альта, тенора й баса — в a cappella акорди часто звучать чистіше й осяйніше за клавішні.",
        "ur": "سوپرانو، آلٹو، ٹینر اور باس کا بے جوڑ ملاپ — آ کاپیلا (بغیر ساز) کارڈز اکثر کی بورڈ سے زیادہ صاف اور روشن لگتے ہیں۔",
        "ar": "اندماج سلس بين السوبرانو والألتو والتينور والباص — وغالباً ما يبدو الغناء الجماعي بلا آلات أصفى وأكثر إشراقاً من الآلات ذات المفاتيح."
      }),
      desc: text({
        "de": "Ein gemischter Chor teilt sich wie ein Streichquartett in vier Lagen (<strong>Sopran, Alt, Tenor, Bass</strong>). Weil menschliche Stimmen Tonhöhen stufenlos angleichen können, rasten reine Terzen und Quinten schwebungsfrei ein – ein Effekt, den man besonders im Barbershop- und A-cappella-Gesang hört.",
        "en": "A mixed choir divides like a string quartet into four ranges (<strong>soprano, alto, tenor, bass</strong>). Because human voices can adjust pitch continuously, pure thirds and fifths lock in beat-free — a ring you hear most vividly in barbershop and a cappella singing.",
        "fr": "Un chœur mixte se divise comme un quatuor à cordes en quatre registres (<strong>soprano, alto, ténor, basse</strong>). Parce que les voix humaines ajustent les hauteurs en continu, les tierces et quintes pures s’emboîtent sans battements — un rayonnement saisissant en chant barbershop et a cappella.",
        "es": "Un coro mixto se divide como un cuarteto de cuerda en cuatro tesituras (<strong>soprano, contralto, tenor, bajo</strong>). Como las voces humanas ajustan la altura sin escalones, las terceras y quintas puras encajan sin batimientos, un efecto muy nítido en el canto barbershop y a capela.",
        "it": "Un coro misto si divide come un quartetto d’archi in quattro registri (<strong>soprano, contralto, tenore, basso</strong>). Poiché la voce umana può affinare ogni altezza senza gradini, terze e quinte pure si incastrano senza battimenti: un effetto chiarissimo nel canto a cappella e nel barbershop.",
        "nl": "Een gemengd koor verdeelt zich net als een strijkkwartet in vier stemgroepen (<strong>sopraan, alt, tenor, bas</strong>). Omdat menselijke stemmen hun toonhoogte traploos kunnen bijstellen, klikken reine kwinten en zuivere tertsen zonder enige zweving in elkaar — een effect dat je heel duidelijk hoort bij barbershop- en a-capellazang.",
        "pl": "Chór mieszany dzieli się jak kwartet smyczkowy na cztery głosy (<strong>sopran, alt, tenor, bas</strong>). Ponieważ ludzki głos dostraja wysokość płynnie, czyste tercje i kwinty stapiają się bez dudnień — szczególnie słyszalne w muzyce a cappella i barbershop.",
        "tr": "Karma bir koro tıpkı yaylı dörtlüsü gibi dört ses grubuna ayrılır (<strong>soprano, alto, tenor, bas</strong>). İnsan sesi perdeyi kademesiz ayarlayabildiği için saf üçlüler ve beşliler vurmasız biçimde kilitlenir — özellikle a cappella ve barbershop müziğinde hemen duyulan bir etki.",
        "uk": "Мішаний хор, як і струнний квартет, поділяється на чотири голоси (<strong>сопрано, альт, тенор, бас</strong>). Оскільки людський голос може плавно підлаштовувати висоту, чисті терції та квінти сходяться без биття — цей ефект особливо відчутний у барбершоп- і a cappella співі.",
        "ur": "مخلوط کوائر اسٹرنگ کوارٹیٹ کی طرح چار حصوں (<strong>سوپرانو، آلٹو، ٹینر، باس</strong>) میں بٹتا ہے۔ چونکہ انسانی آواز پِچ کو باریکی سے ایڈجسٹ کر سکتی ہے، اس لیے خالص تھرڈز اور ففتھس بغیر کسی لرزش کے جڑ جاتے ہیں۔",
        "ar": "ينقسم الكورال المختلط مثل الرباعي الوتري إلى أربع طبقات (<strong>سوبرانو، ألتو، تينور، باص</strong>). ولأن الأصوات البشرية تضبط الطبقة بسلاسة فائقة، تستقر الثالثات والخامسات النقية دون اهتزاز ترددي — وهو أثر يبرز بوضوح في غناء الأ كابيلا والباربرشوب."
      }),
      demos: [
        {
          label: text({
            "de": "SATB-Chor (Bass → Sopran)",
            "en": "SATB Choir (Bass → Soprano)",
            "fr": "Chœur SATB (Basse → Soprano)",
            "es": "Coro SATB (bajo → soprano)",
            "it": "Coro SATB (dal basso al soprano)",
            "nl": "SATB-koor (bas → sopraan)",
            "pl": "Chór SATB (bas → sopran)",
            "tr": "SATB koro (bastan sopranoya)",
            "uk": "Хор SATB (бас → сопрано)",
            "ur": "SATB کوائر (باس ← سوپرانو)",
            "ar": "كورال SATB (الباص ← السوبرانو)"
          }),
          ensembleKey: "ens-choir"
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Goldene Regeln für transparentes Zusammenspiel",
      "en": "Golden Rules for Transparent Ensemble Playing",
      "fr": "Règles d’or pour un jeu d’ensemble transparent",
      "es": "Reglas de oro para tocar en conjunto con transparencia",
      "it": "Regole d’oro per un suono d’insieme trasparente",
      "nl": "Gouden regels voor transparant samenspel",
      "pl": "Złote zasady przejrzystego brzmienia zespołowego",
      "tr": "Şeffaf toplu çalma için altın kurallar",
      "uk": "Золоті правила прозорого ансамблевого звучання",
      "ur": "صاف اور متوازن اجتماعی ساز بندی کے سنہری اصول",
      "ar": "القواعد الذهبية لتوزيع جماعي شفاف ومتوازن"
    }),
    facts: [
      {
        title: text({
          "de": "Jeder bekommt sein Frequenz-Stockwerk",
          "en": "Give Everyone Their Own Frequency Floor",
          "fr": "À chacun son étage fréquentiel",
          "es": "Cada uno en su planta de frecuencias",
          "it": "A ognuno il proprio piano di frequenza",
          "nl": "Geef iedereen zijn eigen frequentiegebied",
          "pl": "Każdy ma własne piętro częstotliwości",
          "tr": "Herkesin kendi frekans katı vardır",
          "uk": "Кожному — свій частотний поверх",
          "ur": "ہر ساز کی اپنی فریکوئنسی منزل",
          "ar": "لكل آلة طابقها الترددي"
        }),
        text: text({
          "de": "Spielen Bass, linke Klavierhand und Posaune gleichzeitig tiefe Akkorde unter 150 Hz, entsteht sofort Klangbrei. Gute Arrangements verteilen tief, mittel und hoch sauber.",
          "en": "If bass, piano left hand, and trombone all play thick chords below 150 Hz at once, mud appears instantly. Great arrangements space lows, mids, and highs cleanly.",
          "fr": "Si basse, main gauche du piano et trombone jouent ensemble des accords serrés sous 150 Hz, le son se brouille aussitôt. Un bon arrangement répartit clairement graves, médiums et aigus.",
          "es": "Si el bajo, la mano izquierda del piano y el trombón tocan a la vez acordes graves por debajo de 150 Hz, el sonido se embarra al instante. Los buenos arreglos reparten con limpieza graves, medios y agudos.",
          "it": "Se basso, mano sinistra del pianoforte e trombone suonano insieme accordi fitti sotto i 150 Hz, il suono si impasta subito. Un buon arrangiamento distribuisce in modo ordinato bassi, medi e acuti.",
          "nl": "Als bas, linkerhand op de piano en trombone tegelijk dikke akkoorden onder de 150 Hz spelen, ontstaat direct een klankbrij. Goede arrangementen verdelen laag, midden en hoog netjes.",
          "pl": "Gdy bas, lewa ręka pianisty i puzon grają jednocześnie gęste akordy poniżej 150 Hz, od razu robi się błoto. Dobra aranżacja czysto dzieli dół, środek i górę.",
          "tr": "Bas, piyanonun sol eli ve trombon 150 Hz altında aynı anda yoğun akorlar çalarsa ses hemen çamurlaşır. İyi bir düzenleme pes, orta ve tiz katmanları temizce ayırır.",
          "uk": "Якщо бас, ліва рука піаніно й тромбон одночасно грають щільні акорди нижче 150 Гц, одразу виникає гул. Хороше аранжування чітко розділяє низи, середину й верхи.",
          "ur": "اگر باس، پیانو کا بایاں ہاتھ اور ٹرامبون سب 150 Hz سے نیچے بھاری کارڈز بجائیں تو فوراً گدلا پن بن جاتا ہے۔ عمدہ ارینجمنٹ نیچے، درمیان اور اوپر کو الگ رکھتا ہے۔",
          "ar": "إذا عزف الباص واليد اليسرى للبيانو والترومبون تآلفات كثيفة تحت 150 Hz في آن واحد، يتشوّش الصوت فوراً. التوزيع الجيد يوزّع الجهير والوسط والحاد بنقاء."
        })
      },
      {
        title: text({
          "de": "Frage und Antwort (Call & Response)",
          "en": "Question and Answer (Call & Response)",
          "fr": "Question et réponse (Call & Response)",
          "es": "Pregunta y respuesta (call & response)",
          "it": "Domanda e risposta (call & response)",
          "nl": "Vraag en antwoord (call & response)",
          "pl": "Pytanie i odpowiedź (call & response)",
          "tr": "Soru ve cevap (call & response)",
          "uk": "Питання й відповідь (Call & Response)",
          "ur": "سوال اور جواب (Call & Response)",
          "ar": "السؤال والجواب (Call & Response)"
        }),
        text: text({
          "de": "Statt dass alle gleichzeitig spielen, wechseln sich Gruppen ab: Singt die Melodie, ruhen die Bläser – in der Gesangspause antwortet das Riff.",
          "en": "Instead of everyone playing nonstop, sections take turns: while the vocal carries the melody, horns rest — and jump in during the gaps.",
          "fr": "Au lieu que tous jouent en permanence, les pupitres se relaient : quand la voix chante, les cuivres s’effacent et répondent dans les respirations.",
          "es": "En lugar de tocar todos a la vez, los grupos se turnan: cuando canta la melodía descansan los vientos, y responden en las pausas vocales.",
          "it": "Invece di suonare tutti insieme, i gruppi si danno il cambio: mentre la voce canta la melodia i fiati tacciono, e nelle pause entra il riff.",
          "nl": "In plaats van dat iedereen constant tegelijk speelt, wisselen groepen elkaar af: zingt de melodie, dan rusten de blazers — en in de zangpauzes valt het riff in.",
          "pl": "Zamiast grać wszyscy naraz, sekcje wymieniają się rolami: gdy wokal prowadzi melodię, dęte milczą — w przerwie wchodzi ich riff.",
          "tr": "Herkes aynı anda çalmak yerine gruplar sırayla öne çıkar: vokal melodiyi söylerken üflemeliler susar, nefes boşluğunda riff yanıt verir.",
          "uk": "Замість того щоб усі грали безперервно, групи чергуються: коли звучить вокал, духові відпочивають — а в паузі вокалу відповідає риф.",
          "ur": "سب ایک ساتھ بجانے کے بجائے گروہ باری لیتے ہیں: جب گلوکار گائے تو ہارنز خاموش، اور وقفے میں رف جواب دیتا ہے۔",
          "ar": "بدلاً من عزف الجميع معاً طوال الوقت، تتناوب المجموعات: حين يغني اللحن تهدأ آلات النفخ، وفي وقفة الغناء يجيب الريف."
        })
      },
      {
        title: text({
          "de": "Bühnen- & Stereo-Staffelung",
          "en": "Stage & Stereo Depth",
          "fr": "Placement scénique & stéréo",
          "es": "Escenario & panorama estéreo",
          "it": "Disposizione sul palco & panorama stereo",
          "nl": "Podium- & stereodiepte",
          "pl": "Ustawienie sceniczne i panorama stereo",
          "tr": "Sahne dizilimi & stereo panorama",
          "uk": "Сценічне й стерео-розташування",
          "ur": "اسٹیج اور اسٹیریو ترتیب",
          "ar": "توزيع المسرح والستيريو"
        }),
        text: text({
          "de": "Im Konzertsaal sitzen leise Streicher vorn und lautes Blech/Schlagwerk hinten; im Studio verteilt das Stereo-Panorama Instrumente nach links, Mitte und rechts.",
          "en": "In a concert hall, softer strings sit up front while loud brass and percussion sit in the back; in the studio, stereo panning spreads instruments left, center, and right.",
          "fr": "En salle de concert, les cordes douces sont devant et cuivres/percussions puissants derrière ; en studio, le panoramique stéréo répartit les instruments à gauche, au centre et à droite.",
          "es": "En la sala de conciertos las cuerdas suaves se sientan delante y el metal y la percusión detrás; en estudio el panorama estéreo reparte los instrumentos entre izquierda, centro y derecha.",
          "it": "In sala da concerto gli archi più delicati siedono davanti e ottoni e percussioni dietro; in studio il panorama stereo distribuisce gli strumenti tra sinistra, centro e destra.",
          "nl": "In een concertzaal zitten zachte strijkers vooraan en luid koper en slagwerk achteraan; in de studio verdeelt de stereopanorama-regeling instrumenten naar links, midden en rechts.",
          "pl": "W sali koncertowej cichsze smyczki siedzą z przodu, a głośna blacha i perkusja z tyłu; w studiu panorama stereo rozkłada instrumenty na lewo, środek i prawo.",
          "tr": "Konser salonunda daha yumuşak yaylılar önde, gür bakır ve vurmalılar arkada oturur; stüdyoda ise stereo panorama çalgıları sol, orta ve sağa dağıtır.",
          "uk": "У концертному залі тихіші струнні сидять попереду, а гучна мідь і ударні — позаду; у студії стереопанорама розводить інструменти ліворуч, по центру й праворуч.",
          "ur": "کنسرٹ ہال میں نرم اسٹرنگز آگے اور بلند براس و پرکشن پیچھے بیٹھتے ہیں؛ اسٹوڈیو میں اسٹیریو پینوراما سازوں کو بائیں، درمیان اور دائیں بانٹتا ہے۔",
          "ar": "في قاعة الحفلات تجلس الوتريات الهادئة في المقدمة والنحاسيات والإيقاعات القوية في الخلف؛ وفي الاستوديو يوزّع الستيريو الآلات يساراً ووسطاً ويميناً."
        })
      }
    ]
  },
  toolLinks: variants({de: [{"type": "ref", "target": "vocals"}, {"type": "ref", "target": "arranging"}]})
});
