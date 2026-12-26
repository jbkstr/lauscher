// Lauscher • Wissen – instruments/02-woodwinds
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "woodwinds", {
  title: text({
    "de": "Holzblasinstrumente",
    "en": "Woodwinds",
    "fr": "Bois",
    "es": "Viento madera",
    "it": "Legni",
    "nl": "Houtblazers",
    "pl": "Dęte drewniane",
    "tr": "Tahta üflemeliler",
    "uk": "Дерев’яні духові",
    "ur": "لکڑی کے پھونک ساز (Woodwinds)",
    "ar": "آلات النفخ الخشبية",
    sv: "Träblåsinstrument"
  }),
  subtitle: text({
    "de": "Luftblatt, Einfach- & Doppelrohrblatt, Klangfarben & Saxophon",
    "en": "Air reeds, single & double reeds, tone colors & saxophone",
    "fr": "Biseau, anche simple, anche double, timbres & saxophone",
    "es": "Bisel, lengüeta simple, lengüeta doble, timbres y saxofón",
    "it": "Imboccatura libera, ancia semplice, ancia doppia, colori timbrici e sassofono",
    "nl": "Luchtstroom, enkel- & dubbelriet, klankkleuren & saxofoon",
    "pl": "Krawędź zadęcia, pojedynczy i podwójny stroik, barwy i saksofon",
    "tr": "Serbest ağızlık, tek kamış, çift kamış, tını renkleri ve saksafon",
    "uk": "Повітряний струмінь, одинарна й подвійна тростини, тембри та саксофон",
    "ur": "ہوا کا دھارا، سنگل و ڈبل ریڈ، آواز کی رنگتیں اور سیکسوفون",
    "ar": "حافة النفخ، الريشة المفردة والمزدوجة، الألوان الصوتية وعائلة الساكسفون"
  }),
  icon: variants({de: "inst-woodwinds"}),
  familyChart: variants({de: true}),
  intro: {
    tag: text({
      "de": "Akustik der Luftsäule",
      "en": "Air-Column Acoustics",
      "fr": "Tuyaux & Anches",
      "es": "Tubos & lengüetas",
      "it": "Acustica della colonna d’aria",
      "nl": "Akoestiek van de luchtkolom",
      "pl": "Akustyka słupa powietrza",
      "tr": "Hava sütunu akustiği",
      "uk": "Акустика повітряного стовпа",
      "ur": "ہوائی ستون کی صوتیات",
      "ar": "الأنابيب والريش"
    }),
    tagClass: "tag-sage",
    chip: text({
      "de": "3 Anblasprinzipien",
      "en": "3 Excitation Principles",
      "fr": "3 Modes d’excitation",
      "es": "3 modos de excitación",
      "it": "3 modi di eccitazione",
      "nl": "3 aanblaasprincipes",
      "pl": "3 sposoby wzbudzania",
      "tr": "3 ses üretim yöntemi",
      "uk": "3 способи збудження",
      "ur": "3 آواز پیدا کرنے کے اصول",
      "ar": "3 طرق لإنتاج الصوت"
    }),
    heading: text({
      "de": "Warum das metallene Saxophon zu den Holzbläsern gehört",
      "en": "Why a Metal Saxophone Counts as a Woodwind",
      "fr": "Du souffle pur aux anches vibrantes",
      "es": "Del soplo puro a las lengüetas vibrantes",
      "it": "Perché il sassofono di metallo appartiene ai legni",
      "nl": "Waarom de metalen saxofoon bij de houtblazers hoort",
      "pl": "Dlaczego mosiężny saksofon należy do instrumentów dętych drewnianych",
      "tr": "Metal saksafon neden tahta üflemelilere girer?",
      "uk": "Чому металевий саксофон належить до дерев’яних духових",
      "ur": "دھاتی سیکسوفون «وڈونڈ» کیوں کہلاتا ہے؟",
      "ar": "لماذا ينتمي الساكسفون المعدني إلى آلات النفخ الخشبية؟"
    }),
    body: text({
      "de": "Entscheidend für die Einordnung als Holzblasinstrument ist heute nicht das Material (Querflöten bestehen meist aus Silber/Gold, Saxophone aus Messing), sondern die <strong>Tonerzeugung und Überblastechnik über Tonlöcher</strong>: Entweder bricht sich ein Luftstrahl an einer scharfen Kante (Flöten), oder ein bzw. zwei elastische Rohrblätter aus Schilfrohr versetzen die Luftsäule im Inneren in Schwingung.",
      "en": "Membership isn’t decided by material (modern flutes are silver or gold, saxophones brass), but by <strong>sound production and tone holes</strong>: either a jet of air splits against a sharp edge (flutes), or one or two springy cane reeds buzz inside the mouthpiece to excite the air column.",
      "fr": "Contrairement aux cordes unifiées, les bois rassemblent trois mécanismes sonores très contrastés : la flûte fend un jet d’air sur une arête vive, la clarinette et le saxophone font battre une lame de roseau (<em>anche simple</em>) sur un bec, et le hautbois comme le basson serrent deux fines lamelles l’une contre l’autre (<em>anche double</em>) — donnant à chaque instrument sa couleur irremplaçable.",
      "es": "A diferencia de las cuerdas, homogéneas, la madera reúne tres mecanismos sonoros muy contrastados: la flauta corta un chorro de aire contra un bisel afilado, el clarinete y el saxofón hacen batir una lámina de caña (<em>lengüeta simple</em>) sobre una boquilla, y el oboe y el fagot aprietan dos finas láminas una contra otra (<em>lengüeta doble</em>), lo que da a cada instrumento su color insustituible.",
      "it": "Ciò che definisce un legno non è il materiale (i flauti traversi oggi sono in argento o oro, i sassofoni in ottone), bensì <strong>la produzione del suono e i fori lungo il tubo</strong>: il flusso d’aria si spezza su uno spigolo (flauti), oppure una o due ance elastiche di canna mettono in vibrazione la colonna d’aria interna.",
      "nl": "Of een instrument bij de houtblazers hoort, hangt niet af van het materiaal (moderne dwarsfluiten zijn van zilver of goud, saxofoons van messing), maar van de <strong>klankopwekking en toongaten</strong>: óf een luchtstraal breekt tegen een scherpe rand (fluiten), óf één of twee veerkrachtige rietbladen brengen de luchtkolom van binnenuit in trilling.",
      "pl": "O przynależności nie decyduje materiał korpusu (współczesne flety bywają srebrne lub złote, a saksofony mosiężne), lecz <strong>sposób wzbudzania fali dźwiękowej i system klap</strong>: powietrze rozcina się o ostrą krawędź wargową (flety) albo wprawia w drganie jeden lub dwa elastyczne stroiki trzcinowe.",
      "tr": "Bir çalgının tahta üflemeli sayılmasını belirleyen şey gövde malzemesi (yan flütler gümüş/altın, saksafonlar pirinçtir) değil, <strong>ses üretme biçimi ve perde delikleridir</strong>: hava akımı keskin bir kenarda kırılır (flütler) ya da bir veya iki esnek kamış içerideki hava sütununu titreştirir.",
      "uk": "Належність до родини визначає не матеріал корпусу (сучасні флейти срібні чи золоті, а саксофони з латуні), а <strong>спосіб видобування звуку й клапанні отвори</strong>: повітря або розсікається об гострий край (флейти), або одна чи дві пружні очеретяні тростини вібрують у мундштуці.",
      "ur": "گروہ بندی مادے سے نہیں (جدید بانسری چاندی یا سونے کی ہوتی ہے) بلکہ <strong>آواز بننے کے طریقے اور سوراخوں</strong> سے طے ہوتی ہے: یا تو ہوا کا دھارا تیز کنارے سے ٹکراتا ہے (بانسری)، یا ایک یا دو لچکدار ریڈز تھرتھرا کر ہوا کو حرکت دیتی ہیں۔",
      "ar": "لا يحدد التصنيف اليوم نوع المعدن أو الخشب (فآلات الفلوت غالباً من الفضة أو الذهب، والساكسفون من النحاس)، بل <strong>آلية إنتاج الصوت وتغيير الطبقة عبر الثقوب</strong>: إما انشطار تيار الهواء على حافة حادة (الفلوت)، أو اهتزاز ريشة أو ريشتين من القصب داخل المبسم لتحريك عمود الهواء."
    })
  },
  items: [
    {
      name: text({
        "de": "Querflöte & Piccolo",
        "en": "Flute & Piccolo",
        "fr": "Flûte traversière & Piccolo",
        "es": "Flauta travesera & flautín",
        "it": "Flauto traverso & ottavino",
        "nl": "Dwarsfluit & piccolo",
        "pl": "Flet poprzeczny i piccolo",
        "tr": "Yan flüt & pikolo",
        "uk": "Флейта й піколо",
        "ur": "فلوٹ / بانسری اور پِکولو",
        "ar": "الفلوت المستعرض والبيكولو (Flute & Piccolo)"
      }),
      icon: variants({de: "inst-flute"}),
      tag: text({
        "de": "Luftblatt (ohne Rohrblatt)",
        "en": "Edge-Blown Air Jet (Reedless)",
        "fr": "Jet d’air sur biseau (sans anche)",
        "es": "Chorro de aire sobre bisel (sin lengüeta)",
        "it": "Getto d’aria su spigolo (senza ancia)",
        "nl": "Luchtstraal over een rand (zonder riet)",
        "pl": "Krawędź powietrzna (bez stroika)",
        "tr": "Kenar üflemeli (kamışsız)",
        "uk": "Повітряний край (без тростини)",
        "ur": "بغیر ریڈ کے ہوا کا دھارا",
        "ar": "نفخ على الحافة (بلا ريشة)"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "c¹ – d⁴ (Piccolo d² – c⁵)",
        "en": "C4 – D7 (Piccolo D5 – C8)",
        "fr": "Do4 – Ré7 (Piccolo Ré5 – Do8)",
        "es": "Do4 – Re7 (flautín Re5 – Do8)",
        "it": "Do4 – Re7 (ottavino Re5 – Do8)",
        "nl": "C4 – D7 (piccolo D5 – C8)",
        "pl": "c¹ – d⁴ (Piccolo d² – c⁵)",
        "tr": "Do4 – Re7 (pikolo Re5 – Do8)",
        "uk": "C4 – D7 (Піколо D5 – C8)",
        "ur": "C4 – D7 (پِکولو D5 – C8)",
        "ar": "C4 – D7 (البيكولو D5 – C8)"
      }),
      rangeMidi: variants({de: [60, 108]}),
      tuning: text({
        "de": "Klingend in C (Piccolo +1 Oktave)",
        "en": "Concert Pitch in C (Piccolo +1 octave)",
        "fr": "En Ut (Piccolo +1 octave)",
        "es": "En Do (flautín +1 octava)",
        "it": "In Do (ottavino +1 ottava)",
        "nl": "Klinkend in C (piccolo +1 octaaf)",
        "pl": "Strój w C (Piccolo +1 oktawa)",
        "tr": "Do tonunda (pikolo +1 oktav)",
        "uk": "Стрій у До C (Піколо +1 октава)",
        "ur": "کنسرٹ پِچ C میں (پِکولو +1 آکٹیو)",
        "ar": "بدرجة C (البيكولو +1 أوكتاف)"
      }),
      role: text({
        "de": "Silbrige Oberstimmen, Triller & Vogelstimmen",
        "en": "Silvery top lines, trills & birdsong color",
        "fr": "Lignes aériennes argentées, trilles & chants d’oiseaux",
        "es": "Líneas aéreas plateadas, trinos y cantos de pájaro",
        "it": "Linee aeree argentee, trilli e canti d’uccello",
        "nl": "Zilverachtige bovenstemmen, trillers & vogelzang",
        "pl": "Srebrzysta góra, tryle i ptasia lekkość",
        "tr": "Gümüşi, ferah çizgiler, triller ve kuş sesleri",
        "uk": "Сріблястий верх, трелі й пташина легкість",
        "ur": "چاندی جیسی اوپری دھنیں اور پرندوں جیسی لچک",
        "ar": "خطوط فضية خفيفة، زخارف وتغريدات"
      }),
      earTip: text({
        "de": "Luftig-reiner, silbriger Ton mit sanftem Atemhauch und fast ohne scharfe Nebengeräusche – klarer als jedes Rohrblatt.",
        "en": "Airy, pure, silvery tone with a soft breath halo and almost no harsh edge — cleaner than any reed instrument.",
        "fr": "Son pur, aérien et argenté, entouré d’un doux souffle et presque sans aspérités — plus limpide que toute anche.",
        "es": "Sonido aireado, puro y plateado con un suave aliento y casi sin asperezas: más limpio que cualquier lengüeta.",
        "it": "Suono puro, arioso e argenteo con un soffio delicato e quasi privo di asperità: più limpido di qualsiasi strumento ad ancia.",
        "nl": "Luchtige, zuivere en zilverachtige toon met een zacht ademruisje en vrijwel zonder scherpe bijgeluiden – helderder dan elk rietinstrument.",
        "pl": "Powietrzny, czysty, srebrzysty dźwięk z miękkim szmerem oddechu i bez ostrych przydźwięków — klarowniejszy niż jakikolwiek stroik.",
        "tr": "Hafif nefes buğusu taşıyan, sert yan seslerden arınmış, saf ve gümüşi tını — tüm kamışlılardan daha berrak.",
        "uk": "Повітряно-чистий, сріблястий тон із м’яким подихом і майже без гострих призвуків — прозоріший за будь-яку тростину.",
        "ur": "ہوا دار، خالص اور چاندی جیسا سُر جس میں سانس کی نرم مہک ہو اور کوئی تیکھا ریڈ شور نہ ہو۔",
        "ar": "نغمة فضية نقية وهوائية بلمسة نفس ناعمة دون أي شوائب حادة — أصفى من أي آلة بريشة."
      }),
      desc: text({
        "de": "Der Luftstrom trifft auf die Kante des Mundlochs und schwingt hin und her. In der tiefen Lage klingt die Querflöte hauchig-weich und dunkel, in der dritten Oktave strahlend und scharf. Die winzige Piccoloflöte ist oft das höchste Instrument im ganzen Orchester.",
        "en": "Your breath splits against the embouchure hole edge, oscillating rapidly in and out. Low notes sound breathy and dark, while the third octave cuts cleanly with silvery brilliance. Tiny piccolos regularly top the entire orchestra.",
        "fr": "Le souffle vient se briser sur le bord de l’embouchure et oscille rapidement dedans-dehors. Le grave est doux et sombre, tandis que la troisième octave perce tout l’orchestre avec un éclat argenté. Le minuscule piccolo couronne souvent les tuttis.",
        "es": "El soplo se rompe contra el borde de la embocadura y oscila rápidamente hacia dentro y hacia fuera. El grave es suave y oscuro, mientras que la tercera octava atraviesa toda la orquesta con un brillo plateado. El diminuto flautín corona a menudo los tuttis.",
        "it": "Il soffio si spezza contro il bordo della boccola oscillando rapidamente verso l’interno e l’esterno. Il grave è morbido e scuro, mentre la terza ottava attraversa l’intera orchestra con uno splendore argenteo. Il piccolo ottavino corona spesso i tutti.",
        "nl": "Je luchtstroom botst tegen de rand van het mondgat en trilt razendsnel heen en weer. In de laagte klinkt de dwarsfluit zacht, omfloerst en donker; in het derde octaaf snijdt hij helder en stralend door. De kleine piccolo is vaak het hoogst klinkende instrument van het hele orkest.",
        "pl": "Strumień powietrza rozbija się o krawędź otworu główki fletu, oscylując szybko do środka i na zewnątrz. Niskie dźwięki brzmią aksamitnie i ciemno, a trzecia oktawa świeci srebrem. Malutkie piccolo przebija nawet potężne tutti orkiestry.",
        "tr": "Nefes, ağızlık kenarında kırılarak hızla içe ve dışa salınır. Pes bölgesi yumuşak ve koyudur; üçüncü oktav ise gümüşi bir parlaklıkla tüm orkestrayı yarar. Küçük pikolo çoğu zaman tüm orkestranın zirvesini taçlandırır.",
        "uk": "Видих б’є об край отвору голівки флейти й швидко коливається всередину та назовні. Нижні ноти звучать оксамитово й темно, а третя октава дзвенить сріблястим променем. Мініатюрна піколо перекрикує навіть повне оркестрове фортісимо.",
        "ur": "سانس کنارے سے کٹ کر تیزی سے اندر باہر لرزتی ہے۔ نچلے سُر سانس بھرے اور گہرے، جبکہ اونچا آکٹیو چاندی کی طرح پورے آرکسٹرا کے اوپر چمکتا ہے۔",
        "ar": "ينشطر النفس على حافة فتحة النفخ متذبذباً بسرعة إلى الداخل والخارج. المنطقة الجهيرة ناعمة وداكنة، بينما يخترق الأوكتاف الثالث الأوركسترا بأكملها ببريق فضي. وكثيراً ما يتوّج البيكولو الصغير قمة الصوت الأوركسترالي."
      }),
      demos: [
        {
          label: text({
            "de": "Querflöte (lyrisches Legato)",
            "en": "Flute (Lyrical Legato)",
            "fr": "Flûte traversière (Legato lyrique)",
            "es": "Flauta travesera (legato lírico)",
            "it": "Flauto traverso (legato lirico)",
            "nl": "Dwarsfluit (lyrisch legato)",
            "pl": "Flet poprzeczny (liryczne legato)",
            "tr": "Yan flüt (lirik legato)",
            "uk": "Флейта (ліричне Legato)",
            "ur": "فلوٹ (غنائی Legato)",
            "ar": "فلوت مستعرض (Legato غنائي)"
          }),
          style: "flute",
          notes: "G4,A4,B4,D5,E5,G5",
          dur: 0.95,
          step: 290,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Blockflöte & Panflöte",
        "en": "Recorder & Pan Flute",
        "fr": "Flûte à bec & Flûte de Pan",
        "es": "Flauta dulce & flauta de Pan",
        "it": "Flauto dolce & flauto di Pan",
        "nl": "Blokfluit & panfluit",
        "pl": "Flet prosty i fletnia Pana",
        "tr": "Blokflüt & pan flüt",
        "uk": "Блокфлейта й флейта Пана",
        "ur": "ریکارڈر اور پین فلوٹ",
        "ar": "الريكوردر والبان فلوت (Recorder & Pan Flute)"
      }),
      icon: variants({de: "inst-recorder"}),
      tag: text({
        "de": "Kernspalt- & Röhrenflöten",
        "en": "Fipple & Pan Flutes",
        "fr": "Flûtes à conduit & de Pan",
        "es": "Flautas de pico & de tubos",
        "it": "Flauti a fischietto & a canne",
        "nl": "Kernspleet- & buisfluiten",
        "pl": "Flety szczelinowe i wielopiszczałkowe",
        "tr": "Düdük ağızlıklı & borulu flütler",
        "uk": "Свисткові й багатоствольні флейти",
        "ur": "فپل اور بند نلی کی بانسریاں",
        "ar": "فلوت الشق الهوائي والأنابيب المتعددة"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "f – d⁴ (Bass- bis Sopranblockflöte, klingend)",
        "en": "F3 – D7 sounding (Bass to Soprano Recorder)",
        "fr": "Fa3 – Ré7 en son réel (de la basse à la soprano)",
        "es": "Fa3 – Re7 en sonido real (de flauta baja a soprano)",
        "it": "Fa3 – Re7 in suono reale (dal basso al soprano)",
        "nl": "F3 – D7 klinkend (bas- tot sopraanblokfluit)",
        "pl": "f – d⁴ (realne brzmienie, od basowego po sopranowy)",
        "tr": "Gerçek seste Fa3 – Re7 (bas blokflütten sopranoya)",
        "uk": "F3 – D7 (реальне звучання, від басової до сопранової блокфлейти)",
        "ur": "F3 – D7 (اصل آواز، باس تا سوپرانو ریکارڈر)",
        "ar": "F3 – D7 فعلياً (من الباص حتى السوبرانو)"
      }),
      rangeMidi: variants({de: [53, 98]}),
      tuning: text({
        "de": "Meist C (Sopran/Tenor) oder F (Alt/Bass)",
        "en": "Usually C (Soprano/Tenor) or F (Alto/Bass)",
        "fr": "Surtout en Ut (soprano/ténor) ou Fa (alto/basse)",
        "es": "Casi siempre en Do (soprano/tenor) o Fa (contralto/baja)",
        "it": "Di solito in Do (soprano/tenore) o Fa (contralto/basso)",
        "nl": "Meestal C (sopraan/tenor) of F (alt/bas)",
        "pl": "Najczęściej C (sopran/tenor) lub F (alt/bas)",
        "tr": "Genellikle Do (soprano/tenor) veya Fa (alto/bas)",
        "uk": "Зазвичай у C (сопрано/тенор) або F (альт/бас)",
        "ur": "عموماً C (سوپرانو/ٹینر) یا F (آلٹو/باس)",
        "ar": "غالباً في C (سوبرانو/تينور) أو F (ألتو/باص)"
      }),
      role: text({
        "de": "Barocke Kammermusik, Folk & früher Einstieg",
        "en": "Baroque chamber music, folk & early learning",
        "fr": "Musique de chambre baroque, folk & initiation",
        "es": "Música de cámara barroca, folk e iniciación musical",
        "it": "Musica da camera barocca, folk e primo approccio musicale",
        "nl": "Barokkamermuziek, folk & vroege instap",
        "pl": "Barokowa kameralistyka, folk i pierwszy krok w nauce",
        "tr": "Barok oda müziği, folk ve müziğe erken başlangıç",
        "uk": "Барокова камерна музика, фолк і легкий старт",
        "ur": "باروک چیمبر میوزک، لوک موسیقی اور ابتدائی تربیت",
        "ar": "موسيقى حجرة الباروك، الفولكلور والبدايات التعليمية"
      }),
      earTip: text({
        "de": "Direkt, rein-holzig und geradlinig ohne Vibrato – klarer als die Querflöte mit leichtem Anblas-Puff.",
        "en": "Direct, purely woody, and straight without vibrato — crisper than a concert flute with a gentle breath puff on attack.",
        "fr": "Directe, boisée et droite sans vibrato — plus franche que la flûte traversière avec une légère attaque soufflée.",
        "es": "Directa, pura de madera y recta sin vibrato: más clara que la travesera, con un suave golpe de aire al atacar.",
        "it": "Diretto, puro, legnoso e lineare senza vibrato: più nitido del flauto traverso, con un lieve soffio all’attacco.",
        "nl": "Direct, puur houtachtig en rechtlijnig zonder vibrato — helderder dan een dwarsfluit, met een zacht aanblaas-pufje bij de aanzet.",
        "pl": "Bezpośredni, czysto drewniany i prostolinijny bez wibrata — wyraźniejszy niż flet poprzeczny, z delikatnym „pufnięciem” przy zadęciu.",
        "tr": "Vibratosuz, doğrudan, saf ahşap tını — yan flütten daha net ve başında hafif bir üfleme dokunuşuyla.",
        "uk": "Прямий, чисто-дерев’яний і рівний тон без вібрато — прозоріший за поперечну флейту, з легким призвуком вдування.",
        "ur": "سیدھی، خالص لکڑی جیسی اور بغیر وائبراٹو آواز — کنسرٹ فلوٹ سے زیادہ شفاف، آغاز میں ہلکی سی پھونک کے ساتھ۔",
        "ar": "صوت مباشر وخشبي نقي ومستقيم بلا فيبراتو — أوضح من الفلوت المستعرض مع نفحة بداية خفيفة."
      }),
      desc: text({
        "de": "Bei der <em>Blockflöte</em> lenkt ein fester Holzblock im Mundstück die Luft direkt auf die Schneidekante (Labium). Eine komplette Blockflötenfamilie reicht vom winzigen Sopranino bis zur mannshohen Subbass-Flöte. Bei der <em>Panflöte</em> hat jede Tonhöhe ihr eigenes unterschiedlich langes Rohr.",
        "en": "In a <em>recorder</em>, a fixed wooden block (fipple) channels the airstream directly across a sharp labium edge. A complete recorder consort spans from tiny sopranino to human-sized sub-bass. On a <em>pan flute</em>, each pitch has its own tube of distinct length.",
        "fr": "Dans la <em>flûte à bec</em>, un bloc de bois fixe dirige l’air droit sur le biseau (labium). La famille complète va du minuscule sopranino à la contrebasse géante. Sur la <em>flûte de Pan</em>, chaque hauteur possède son propre tuyau de longueur différente.",
        "es": "En la <em>flauta dulce</em>, un bloque de madera fijo dirige el aire directamente hacia el bisel (labium). La familia completa abarca desde el diminuto sopranino hasta la gigantesca subbaja. En la <em>flauta de Pan</em>, cada nota tiene su propio tubo de distinta longitud.",
        "it": "Nel <em>flauto dolce</em> un blocchetto di legno nell’imboccatura dirige l’aria contro lo spigolo (labium). La famiglia spazia dal minuscolo sopranino al contrabbasso alto quanto una persona. Nel <em>flauto di Pan</em> ogni nota possiede una canna dedicata di lunghezza diversa.",
        "nl": "Bij een <em>blokfluit</em> leidt een vast houten blok in het mondstuk de luchtstroom rechtstreeks langs een scherpe rand (het labium). Een complete blokfluitfamilie reikt van de piepkleine sopranino tot de manshoge subbas. Bij een <em>panfluit</em> heeft elke toonhoogte zijn eigen buis met een specifieke lengte.",
        "pl": "W <em>flecie prostym</em> drewniany klocek w ustniku kieruje powietrze prosto na krawędź wargową (labium). Cała rodzina sięga od maleńkiego sopranino po dwumetrowy flet subbasowy. W <em>fletni Pana</em> każda wysokość ma własną piszczałkę odpowiedniej długości.",
        "tr": "<em>Blokflüt</em>te ağızlıktaki sabit ahşap blok havayı doğrudan keskin kenara (labium) yönlendirir. Aile minik sopraninodan insan boyundaki subbas blokflüte kadar uzanır. <em>Pan flüt</em>te ise her notanın kendi uzunluğunda ayrı bir borusu vardır.",
        "uk": "У <em>блокфлейті</em> фіксована дерев’яна вставка в мундштуці спрямовує струмінь повітря точно на гострий край (лабіум). Повна родина блокфлейт сягає від крихітної сопраніно до двометрової суббасової. У <em>флейти Пана</em> кожна висота має власну трубку відповідної довжини.",
        "ur": "<em>ریکارڈر</em> میں ماؤتھ پیس کے اندر لکڑی کا ٹکڑا ہوا کو سیدھا تیز کنارے (لیبیم) پر بھیجتا ہے۔ اس کا مکمل خاندان ننھے سوپرانینو سے قدِ آدم سب باس تک پھیلا ہے۔ <em>پین فلوٹ</em> میں ہر سُر کے لیے الگ لمبائی کی نلی ہوتی ہے۔",
        "ar": "في آلة <em>الريكوردر</em> يوجّه كتلة خشبية داخل المبسم تيار الهواء مباشرة نحو الحافة القاطعة (اللابيوم)، وتمتد عائلتها من السوبرانينو الصغير حتى الساب-باص العملاق. أما في <em>البان فلوت</em> فلكل نغمة أنبوب خاص بطول مختلف."
      }),
      demos: [
        {
          label: text({
            "de": "Blockflöte (klarer Holzklang)",
            "en": "Recorder (Clear Wood Tone)",
            "fr": "Flûte à bec (Timbre boisé clair)",
            "es": "Flauta dulce (timbre claro de madera)",
            "it": "Flauto dolce (timbro legnoso)",
            "nl": "Blokfluit (heldere houtklank)",
            "pl": "Flet prosty (czyste drewno)",
            "tr": "Blokflüt (berrak ahşap tını)",
            "uk": "Блокфлейта (чистий дерев’яний тон)",
            "ur": "ریکارڈر (صاف لکڑی جیسا سُر)",
            "ar": "ريكوردر (صوت خشبي نقي)"
          }),
          style: "recorder",
          notes: "C5,D5,E5,G5,E5,C5",
          dur: 0.85,
          step: 260,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Oboe & Englischhorn",
        "en": "Oboe & English Horn",
        "fr": "Hautbois & Cor anglais",
        "es": "Oboe & corno inglés",
        "it": "Oboe & corno inglese",
        "nl": "Hobo & Engelse hoorn",
        "pl": "Obój i rożek angielski",
        "tr": "Obua & korangle (İngiliz kornosu)",
        "uk": "Гобой та англійський ріжок",
        "ur": "اوبو اور انگلش ہارن (Oboe)",
        "ar": "الأوبوا والكورنو الإنجليزي (Oboe & English Horn)"
      }),
      icon: variants({de: "inst-oboe"}),
      tag: text({
        "de": "Doppelrohrblatt (konisch)",
        "en": "Double Reed (Narrow Conical)",
        "fr": "Anche double (Perce conique étroite)",
        "es": "Lengüeta doble (tubo cónico estrecho)",
        "it": "Ancia doppia (canneggio conico stretto)",
        "nl": "Dubbelriet (smal conisch)",
        "pl": "Podwójny stroik (wąski stożek)",
        "tr": "Çift kamış (dar konik boru)",
        "uk": "Подвійна тростина (вузький конус)",
        "ur": "ڈبل ریڈ (تنگ مخروطی نلی)",
        "ar": "ريشة مزدوجة (أنبوب مخروطي ضيق)"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "b – a³ (Englischhorn in F: klingend e – c³)",
        "en": "Bb3 – A6 (English horn in F: sounding E3 – C6)",
        "fr": "Si♭3 – La6 (cor anglais en Fa : Mi3 – Do6 en son réel)",
        "es": "Si♭3 – La6 (corno inglés en Fa: Mi3 – Do6 en sonido real)",
        "it": "Si♭3 – La6 (corno inglese in Fa: Mi3 – Do6 in suono reale)",
        "nl": "Bes3 – A6 (Engelse hoorn in F: klinkend E3 – C6)",
        "pl": "b – a³ (rożek angielski w F: realnie e – c³)",
        "tr": "Si♭3 – La6 (Fa tonunda korangle: gerçek seste Mi3 – Do6)",
        "uk": "Bb3 – A6 (англійський ріжок у F: реально E3 – C6)",
        "ur": "Bb3 – A6 (انگلش ہارن F میں: اصل آواز E3 – C6)",
        "ar": "Bb3 – A6 (الكورنو الإنجليزي في F: فعلياً E3 – C6)"
      }),
      rangeMidi: variants({de: [58, 93]}),
      tuning: text({
        "de": "Oboe in C • Kammerton a¹",
        "en": "Oboe in C • Gives Tuning A4",
        "fr": "Hautbois en Ut • Donne le La4 d’accord",
        "es": "Oboe en Do • da el La4 de afinación",
        "it": "Oboe in Do • dà il La4 d’accordatura",
        "nl": "Hobo in C • Geeft stemtoon A4",
        "pl": "Obój w C • Wyznacza strój orkiestry a¹",
        "tr": "Do tonunda obua • akort La4'ünü verir",
        "uk": "Гобой у До • Задає концертне Ля (A4)",
        "ur": "C میں • پورے آرکسٹرا کو A4 دیتا ہے",
        "ar": "الأوبوا بدرجة C • تعطي نغمة الضبط A4"
      }),
      role: text({
        "de": "Stimmton-Geberin & ausdrucksvolle Solokantilenen",
        "en": "Orchestral pitch anchor & poignant solos",
        "fr": "Référence d’accord de l’orchestre & solos poignants",
        "es": "Referencia de afinación de la orquesta y solos conmovedores",
        "it": "Riferimento d’accordatura dell’orchestra e assoli commoventi",
        "nl": "Stemtoon-anker van het orkest & expressieve solo's",
        "pl": "Kamerton orkiestry i przejmujące melodie",
        "tr": "Orkestranın akort referansı ve dokunaklı sololar",
        "uk": "Оркестровий камертон і щемливі соло",
        "ur": "آرکسٹرا کا پِچ لنگر اور پُردرد سولو",
        "ar": "مرجع ضبط الأوركسترا والمقاطع المنفردة الشجية"
      }),
      earTip: text({
        "de": "Sofort erkennbar am fokussierten, leicht näselnden, seelenvoll-eindringlichen Kern, der dünn durchs ganze Orchester schneidet.",
        "en": "Instantly recognizable by its focused, slightly nasal, soulful core that slices cleanly through the whole orchestra.",
        "fr": "Reconnaissable à son noyau focalisé, légèrement nasillard et expressif qui traverse finement tout l’orchestre.",
        "es": "Inconfundible por su núcleo enfocado, ligeramente nasal y emotivo que atraviesa con nitidez toda la orquesta.",
        "it": "Subito riconoscibile per il nucleo concentrato, lievemente nasale e intenso che attraversa sottilmente l’intera orchestra.",
        "nl": "Direct herkenbaar aan de gefocuste, licht nasale, zielvolle klankkern die helder door het hele orkest snijdt.",
        "pl": "Natychmiast rozpoznawalny po skupionym, lekko nosowym i przejmującym rdzeniu, który cienką nicią przebija całą orkiestrę.",
        "tr": "Tüm orkestrayı incecik kesip geçen odaklı, hafif genizden ve dokunaklı çekirdeğiyle anında tanınır.",
        "uk": "Миттєво впізнається за сфокусованим, злегка гугнявим і проникливо-душевним ядром, що тонко прорізає весь оркестр.",
        "ur": "فوراً پہچانی جانے والی مرتکز، ہلکی سی گنگنی اور سوز بھری آواز جو پورے آرکسٹرا کو چیر کر گزر جاتی ہے۔",
        "ar": "تُعرف فوراً من نواتها المركّزة والأنفيّة قليلاً والمفعمة بالشجن، التي تخترق الأوركسترا كلها بوضوح."
      }),
      desc: text({
        "de": "Zwei winzige, aufeinander gebundene Schilfblättchen vibrieren gegeneinander in einem eng-konischen Holzrohr. Das liefert ein extrem obertonreiches, leicht näselnd-eindringliches Timbre. Weil ihr Ton so durchdringend ist und sich ihre Stimmung spontan kaum anpassen lässt, stimmt sich das gesamte Sinfonieorchester auf das <strong>a¹ der Oboe</strong> ein. Das Englischhorn ist ihre große Alt-Schwester mit birnenförmigem Becher für wehmütige Soli.",
        "en": "Two wafer-thin bound cane blades vibrate against each other inside a slim conical bore, producing an intense, overtone-rich, plaintive singing tone. Because its pitch barely drifts with breath changes, the whole symphony tunes to the <strong>oboe’s A4</strong>. Its larger alto cousin, the English horn, has a pear-shaped bell built for melancholic solos.",
        "fr": "Deux très fines lames de roseau liées vibrent l’une contre l’autre dans une perce conique étroite, produisant un chant pénétrant, riche en harmoniques et plein de nostalgie. Sa justesse étant très stable, tout l’orchestre s’accorde sur le <strong>La4 du hautbois</strong>. Son grand frère alto, le cor anglais, possède un pavillon piriforme fait pour les solos mélancoliques.",
        "es": "Dos finísimas láminas de caña unidas vibran una contra otra en un tubo cónico estrecho, produciendo un canto penetrante, rico en armónicos y lleno de nostalgia. Como su afinación es muy estable, toda la orquesta afina con el <strong>La4 del oboe</strong>. Su hermano mayor, el corno inglés, tiene una campana en forma de pera hecha para los solos melancólicos.",
        "it": "Due sottilissime lamelle di canna legate vibrano l’una contro l’altra in un tubo conico stretto, producendo un canto penetrante, ricco di armonici e carico di nostalgia. Poiché la sua intonazione è molto stabile, tutta l’orchestra si accorda sul <strong>La4 dell’oboe</strong>. Il fratello maggiore, il corno inglese, ha una campana a forma di pera perfetta per gli assoli malinconici.",
        "nl": "Twee flinterdunne, op elkaar gebonden rietblaadjes trillen tegen elkaar in een smalle conische houten buis. Dat levert een intens, boventoonrijk, licht nasaal en zangerig timbre op. Omdat de toonhoogte nauwelijks verschuift bij ademvariaties, stemt het hele symfonieorkest af op de <strong>A4 van de hobo</strong>. De grotere alt-variant, de Engelse hoorn, heeft een peervormige beker die gemaakt is voor melancholische solo's.",
        "pl": "Dwie cienkie sklejone płytki trzciny drgają przeciwko sobie na szczycie wąskiego stożkowego korpusu, dając skupiony, bogaty w alikwoty ton. Ponieważ strój oboju jest stabilny, cała orkiestra stroi się do <strong>jego dźwięku a¹</strong>. Altowy rożek angielski z gruszkowatą czarą brzmi wyjątkowo nostalgicznie.",
        "tr": "Birbirine bağlı iki çok ince kamış dar konik bir boruda titreşerek delici, doğuşkanlarca zengin ve nostaljik bir tını üretir. Entonasyonu çok kararlı olduğundan tüm orkestra <strong>obuanın La4 sesine</strong> göre akortlanır. Büyük kardeşi korangle, armut biçimli kalak yapısıyla melankolik sololar için biçilmiş kaftandır.",
        "uk": "Дві тонкі з’єднані пластинки очерету б’ються одна об одну у вузькому конічному каналі, даючи насичений обертонами, проникливо-пісенний тон. Оскільки висота гобоя дуже стабільна, увесь симфонічний оркестр настроюється саме за <strong>його нотою A4</strong>. Альт-брат — англійський ріжок із грушоподібним розтрубом — звучить особливо елегійно.",
        "ur": "بندھی ہوئی دو باریک سرکنڈے کی پتیوں کے ٹکراؤ سے گہری، اوورٹونز سے بھری سوزناک آواز نکلتی ہے۔ اس کا سُر سانس سے شاذ ہی ہلتا ہے، اس لیے پورا آرکسٹرا <strong>اوبو کے A4</strong> سے ٹیون ہوتا ہے۔",
        "ar": "تهتز ريشتان رقيقتان من القصب ضد بعضهما داخل أنبوب مخروطي ضيق، لتنتجا صوتاً نافذاً وغنياً بالتوافقيات ومفعماً بالحنين. وبسبب ثبات طبقتها العالي، تضبط الأوركسترا كلها على <strong>نغمة A4 من الأوبوا</strong>. أما شقيقها الأكبر الكورنو الإنجليزي ذو الجرس الكمثري، فمثالي للمقاطع المنفردة الحزينة."
      }),
      demos: [
        {
          label: text({
            "de": "Oboe (Doppelrohrblatt-Legato)",
            "en": "Oboe (Double-Reed Legato)",
            "fr": "Hautbois (Legato à anche double)",
            "es": "Oboe (legato de lengüeta doble)",
            "it": "Oboe (legato ad ancia doppia)",
            "nl": "Hobo (dubbelriet-legato)",
            "pl": "Obój (legato podwójnego stroika)",
            "tr": "Obua (çift kamış legato)",
            "uk": "Гобой (Legato подвійної тростини)",
            "ur": "اوبو (ڈبل ریڈ Legato)",
            "ar": "أوبوا (Legato بالريشة المزدوجة)"
          }),
          style: "oboe",
          notes: "A4,C5,E5,D5,C5,A4",
          dur: 0.95,
          step: 330,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Klarinette & Bassklarinette",
        "en": "Clarinet & Bass Clarinet",
        "fr": "Clarinette & Clarinette basse",
        "es": "Clarinete & clarinete bajo",
        "it": "Clarinetto & clarinetto basso",
        "nl": "Klarinet & basklarinet",
        "pl": "Klarnet i klarnet basowy",
        "tr": "Klarnet & bas klarnet",
        "uk": "Кларнет і бас-кларнет",
        "ur": "کلارنیٹ اور باس کلارنیٹ",
        "ar": "الكلارينيت وباص كلارينيت (Clarinet & Bass Clarinet)"
      }),
      icon: variants({de: "inst-clarinet"}),
      tag: text({
        "de": "Einfachrohrblatt (zylindrisch)",
        "en": "Single Reed (Cylindrical)",
        "fr": "Anche simple (Perce cylindrique)",
        "es": "Lengüeta simple (tubo cilíndrico)",
        "it": "Ancia semplice (canneggio cilindrico)",
        "nl": "Enkelriet (cilindrisch)",
        "pl": "Pojedynczy stroik (cylinder)",
        "tr": "Tek kamış (silindirik boru)",
        "uk": "Одинарна тростина (циліндр)",
        "ur": "سنگل ریڈ (سلنڈر نما)",
        "ar": "ريشة مفردة (أنبوب أسطواني)"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "d – b³ (klingend; Bassklarinette bis B₁)",
        "en": "D3 – Bb6 sounding (Bass Clarinet down to Bb1)",
        "fr": "Ré3 – Si♭6 en son réel (clarinette basse jusqu’à Si♭1)",
        "es": "Re3 – Si♭6 en sonido real (clarinete bajo hasta Si♭1)",
        "it": "Re3 – Si♭6 in suono reale (clarinetto basso fino a Si♭1)",
        "nl": "D3 – Bes6 klinkend (basklarinet tot Bes1)",
        "pl": "d – b³ realnie (klarnet basowy do B₁)",
        "tr": "Gerçek seste Re3 – Si♭6 (bas klarnet Si♭1'e kadar)",
        "uk": "D3 – Bb6, реально (бас-кларнет до Bb1)",
        "ur": "D3 – Bb6 اصل آواز (باس کلارنیٹ تا Bb1)",
        "ar": "D3 – Bb6 فعلياً (الباص كلارينيت حتى Bb1)"
      }),
      rangeMidi: variants({de: [50, 94]}),
      tuning: text({
        "de": "Meist in B oder A (transponierend)",
        "en": "Usually in Bb or A (transposing)",
        "fr": "Généralement en Si♭ ou en La (transpositrice)",
        "es": "Normalmente en Si♭ o en La (transpositor)",
        "it": "Di solito in Si♭ o in La (traspositore)",
        "nl": "Meestal in Bes of A (transponerend)",
        "pl": "Najczęściej w B lub A (transponujący)",
        "tr": "Genellikle Si♭ veya La (transpoze çalgı)",
        "uk": "Зазвичай у Bb або A (транспонуючий)",
        "ur": "عموماً Bb یا A میں (ٹرانسپوزنگ)",
        "ar": "غالباً في Bb أو A (آلة ناقلة للطبقة)"
      }),
      role: text({
        "de": "Von samtiger Tiefe bis zu brillantem Jazz & Klezmer",
        "en": "Velvety low warmth to fiery jazz & klezmer",
        "fr": "Chaleur veloutée du grave aux envolées jazz & klezmer",
        "es": "Calidez aterciopelada, del grave a los vuelos de jazz y klezmer",
        "it": "Calore vellutato, dal grave ai voli jazz e klezmer",
        "nl": "Fluwelige laagte tot vurige jazz & klezmer",
        "pl": "Od ciepłego rejestru dolnego po jazz i klezmer",
        "tr": "Kadifemsi sıcaklık, pesten caz ve klezmer uçuşlarına",
        "uk": "Від теплого низу до джазу й клезмера",
        "ur": "مخملی گہری گرمائش تا شعلہ دار جاز",
        "ar": "دفء مخملي جهير حتى تحليقات الجاز والكليزمر"
      }),
      earTip: text({
        "de": "In der Tiefe samtig-hohl und holzig (fast nur ungerade Obertöne), in der Höhe klar, rund und beweglich.",
        "en": "Velvety, hollow, and woody down low (mostly odd harmonics), turning clear, round, and nimble up high.",
        "fr": "Veloutée, creuse et boisée dans le grave (harmoniques impaires), puis claire, ronde et agile dans l’aigu.",
        "es": "Aterciopelado, hueco y amaderado en el grave (armónicos impares), claro, redondo y ágil en el agudo.",
        "it": "Nel registro grave è vellutato, cavo e legnoso (quasi solo armonici dispari); nell’acuto diventa chiaro, rotondo e agilissimo.",
        "nl": "In de laagte fluwelig, hol en houtachtig (vooral oneven boventonen), en in de hoogte helder, rond en beweeglijk.",
        "pl": "W dole aksamitnie pusty i drewniany (prawie same nieparzyste alikwoty), w górze jasny, okrągły i bardzo zwinny.",
        "tr": "Peste kadifemsi, oyuk ve ahşap (neredeyse yalnız tek sayılı doğuşkanlar); tizde berrak, yuvarlak ve çok çevik.",
        "uk": "Унизу оксамитово-порожнистий і дерев’янистий (майже самі непарні обертони), угорі чистий, округлий і рухливий.",
        "ur": "نیچے مخملی، کھوکھلا اور لکڑی جیسا (زیادہ تر طاق اوورٹونز)، جبکہ اوپر روشن، گول اور لچکدار۔",
        "ar": "في الجهير مخملي ومجوف وخشبي (توافقيات فردية غالباً)، وفي العالي صافٍ ومستدير ورشيق."
      }),
      desc: text({
        "de": "Ein einzelnes Rohrblatt schwingt gegen ein festes Mundstück auf einem zylindrischen Rohr. Akustische Besonderheit: Sie verhält sich wie ein einseitig geschlossenes Rohr! Daher klingen in ihrem dunklen, warmen <em>Chalumeau-Register</em> fast nur ungeradzahlige Obertöne, und beim Überblasen springt sie nicht in die Oktave, sondern gleich um eine <strong>Duodezime</strong> (Oktave + Quinte) nach oben.",
        "en": "One cane reed beats against a rigid mouthpiece on a cylindrical bore. Acoustic quirk: it behaves like a closed-end pipe! So its dark <em>chalumeau</em> register favors odd harmonics only — and when overblowing, it leaps a <strong>12th (octave + 5th)</strong> instead of a standard octave.",
        "fr": "Une anche de roseau bat contre un bec rigide sur un tuyau cylindrique. Particularité acoustique : elle réagit comme un tuyau fermé à une extrémité ! Son registre grave <em>chalumeau</em> privilégie les harmoniques impaires — et au changement d’octave, elle octavie à la <strong>douzième (octave + quinte)</strong>.",
        "es": "Una lengüeta de caña bate contra una boquilla rígida sobre un tubo cilíndrico. Particularidad acústica: ¡reacciona como un tubo cerrado por un extremo! Su registro grave, el <em>chalumeau</em>, favorece los armónicos impares, y al cambiar de registro no salta a la octava sino a la <strong>duodécima (octava + quinta)</strong>.",
        "it": "Un’ancia di canna batte contro un bocchino rigido su un tubo cilindrico. Particolarità acustica: si comporta come una canna chiusa a un’estremità! Il registro grave, lo <em>chalumeau</em>, privilegia gli armonici dispari e, cambiando registro, lo strumento non salta all’ottava ma alla <strong>duodecima (ottava + quinta)</strong>.",
        "nl": "Eén enkel riet trilt tegen een vast mondstuk op een cilindrische buis. Akoestische bijzonderheid: het instrument gedraagt zich als een eenzijdig gesloten pijp! Daardoor klinken in het donkere, warme <em>chalumeau</em>-register vrijwel alleen oneven boventonen — en bij het overblazen springt de toon een <strong>duodeciem (octaaf + kwint)</strong> omhoog in plaats van een gewoon octaaf.",
        "pl": "Pojedynczy stroik drga przy płaskim ustniku na cylindrycznej rurze. Ciekawostka fizyczna: cylinder zachowuje się jak piszczałka zamknięta z jednej strony! Dlatego ciemny rejestr <em>chalumeau</em> wzmacnia nieparzyste alikwoty, a przy przedęciu klarnet przeskakuje nie o oktawę, lecz o <strong>duodecymę (oktawa + kwinta)</strong>.",
        "tr": "Tek bir kamış silindirik bir boru üzerindeki sert ağızlığa çarpar. Akustik özelliği: bir ucu kapalı boru gibi davranır! Pes bölgesi olan <em>chalumeau</em> tek sayılı doğuşkanları öne çıkarır ve register değiştirirken oktava değil <strong>onikiliye (oktav + beşli)</strong> atlar.",
        "uk": "Одна тростина вібрує об жорсткий мундштук на циліндричній трубці. Акустичний фокус: труба поводиться як закрита з одного боку! Тому глибокий регістр <em>шалюмо</em> звучить переважно непарними обертонами, а при передуванні інструмент стрибає не на октаву, а на <strong>дуодециму (октава + квінта)</strong>.",
        "ur": "ایک ریڈ سخت ماؤتھ پیس پر لرزتی ہے۔ صوتی خصوصیت: یہ بند نلی کی طرح برتاؤ کرتی ہے! چنانچہ گہرا نچلا رجسٹر طاق اوورٹونز رکھتا ہے اور اوپر جاتے وقت آکٹیو کے بجائے <strong>12ویں (آکٹیو + ففتھ)</strong> پر چھلانگ مارتا ہے۔",
        "ar": "تضرب ريشة واحدة على مبسم صلب متصل بأنبوب أسطواني. ميزته الصوتية الفريدة: يتصرف كأنبوب مغلق من أحد طرفيه! لذلك تبرز منطقته الجهيرة <em>الخالومو (Chalumeau)</em> التوافقيات الفردية فقط، وعند الانتقال للمنطقة العليا يقفز مسافة <strong>ثانية عشرة (أوكتاف + خامسة)</strong> بدلاً من أوكتاف."
      }),
      demos: [
        {
          label: text({
            "de": "Klarinette (Chalumeau → hell)",
            "en": "Clarinet (Chalumeau → Bright)",
            "fr": "Clarinette (Chalumeau → Clair)",
            "es": "Clarinete (chalumeau → brillante)",
            "it": "Clarinetto (chalumeau → acuto)",
            "nl": "Klarinet (chalumeau → helder)",
            "pl": "Klarnet (chalumeau → góra)",
            "tr": "Klarnet (chalumeau → tiz)",
            "uk": "Кларнет (шалюмо → світлий верх)",
            "ur": "کلارنیٹ (نچلا رجسٹر ← روشن)",
            "ar": "كلارينيت (خالومو ← ساطع)"
          }),
          style: "clarinet",
          notes: "D3,F3,A3,C4,E4,A4",
          dur: 0.95,
          step: 300,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Fagott & Kontrafagott",
        "en": "Bassoon & Contrabassoon",
        "fr": "Basson & Contrebasson",
        "es": "Fagot & contrafagot",
        "it": "Fagotto & controfagotto",
        "nl": "Fagot & contrafagot",
        "pl": "Fagot i kontrafagot",
        "tr": "Fagot & kontrfagot",
        "uk": "Фагот і контрафагот",
        "ur": "بسون اور کانٹرا بسون (Bassoon)",
        "ar": "الباصون والكونتراباصون (Bassoon & Contrabassoon)"
      }),
      icon: variants({de: "inst-bassoon"}),
      tag: text({
        "de": "Doppelrohrblatt (Bass)",
        "en": "Double Reed (Bass)",
        "fr": "Anche double (Basse)",
        "es": "Lengüeta doble (bajo)",
        "it": "Ancia doppia (basso)",
        "nl": "Dubbelriet (bas)",
        "pl": "Podwójny stroik (bas)",
        "tr": "Çift kamış (bas)",
        "uk": "Подвійна тростина (бас)",
        "ur": "ڈبل ریڈ (باس)",
        "ar": "ريشة مزدوجة (باص)"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "B₁ – e² (Kontrafagott ab B₂)",
        "en": "Bb1 – E5 (Contra down to Bb0)",
        "fr": "Si♭1 – Mi5 (Contre jusqu’à Si♭0)",
        "es": "Si♭1 – Mi5 (contrafagot hasta Si♭0)",
        "it": "Si♭1 – Mi5 (controfagotto fino a Si♭0)",
        "nl": "Bes1 – E5 (contrafagot tot Bes0)",
        "pl": "B₁ – e² (Kontrafagot do B₂)",
        "tr": "Si♭1 – Mi5 (kontrfagot Si♭0'a kadar)",
        "uk": "Bb1 – E5 (Контра до Bb0)",
        "ur": "Bb1 – E5 (کانٹرا تا Bb0)",
        "ar": "Bb1 – E5 (الكونتراباصون حتى Bb0)"
      }),
      rangeMidi: variants({de: [34, 76]}),
      tuning: text({
        "de": "Klingend in C (gefaltetes Rohr)",
        "en": "Concert Pitch in C (folded U-tube)",
        "fr": "En Ut (tuyau en bois replié en U)",
        "es": "En Do (tubo de madera doblado en U)",
        "it": "In Do (tubo di legno ripiegato a U)",
        "nl": "Klinkend in C (gevouwen U-buis)",
        "pl": "Strój w C (rura złożona w literę U)",
        "tr": "Do tonunda (U biçiminde katlı ahşap boru)",
        "uk": "Стрій у До C (складена U-труба)",
        "ur": "کنسرٹ پِچ C (U-مڑی نلی)",
        "ar": "بدرجة C (أنبوب خشبي مطوي بشكل U)"
      }),
      role: text({
        "de": "Trockener Staccato-Bass & singender Tenor",
        "en": "Dry staccato bass & singing baritone tenor",
        "fr": "Basses staccato incisives & ténor chantant",
        "es": "Bajos staccato incisivos y tenor cantable",
        "it": "Bassi staccati incisivi e registro tenorile cantabile",
        "nl": "Droge staccato-bas & zangerige bariton-tenor",
        "pl": "Suche staccato w basie i śpiewny tenor",
        "tr": "Keskin staccato baslar ve şarkısal tenor bölgesi",
        "uk": "Сухе стакато в басу й співучий тенор",
        "ur": "خشک اسٹاکاٹو باس اور بیریٹون غنائیت",
        "ar": "خطوط باص متقطعة حادة ومنطقة تينور غنائية"
      }),
      earTip: text({
        "de": "Kurz angestoßen trocken-knackig und verschmitzt; gebunden warm-holzig wie ein melancholischer Bariton.",
        "en": "Dry, crisp, and mischievous when tongued short; warm and woody like a melancholic baritone when played legato.",
        "fr": "Sec, vif et malicieux en staccato ; chaud et boisé comme un baryton mélancolique en jeu lié.",
        "es": "Seco, crujiente y pícaro en staccato; cálido y amaderado como un barítono melancólico en legato.",
        "it": "Asciutto, scattante e malizioso nello staccato; caldo e legnoso nel legato, simile a un baritono malinconico.",
        "nl": "Kort aangestoten klinkt hij droog, knapperig en ondeugend; gebonden (legato) juist warm en houtachtig als een melancholische bariton.",
        "pl": "Krótko grany — suchy, sprężysty i figlarny; w legato ciepły i drewniany niczym melancholijny baryton.",
        "tr": "Kısa çalındığında kuru, kıvrak ve muzip; bağlı çalındığında melankolik bir bariton gibi sıcak ve ahşap.",
        "uk": "На короткому штриху сухий, хрусткий і пустотливий; на зв’язному легато — тепло-дерев’яний, мов меланхолійний баритон.",
        "ur": "مختصر ضرب پر خشک، کٹیلا اور شوخ؛ جُڑے ہوئے انداز میں اُداس بیریٹون جیسا گرم اور لکڑی دار۔",
        "ar": "في النقر القصير جاف وحاد ومرح؛ وفي العزف المتصل دافئ وخشبي كصوت باريتون حالم."
      }),
      desc: text({
        "de": "Fast 2,60 m konische Röhre werden durch eine U-Krümmung handlich gefaltet. Tief angestoßen liefert das Fagott trockene, humorvoll-knackige Staccati; gebunden in der Mittellage singt es warm wie ein menschlicher Bariton. Das Kontrafagott klingt eine Oktave tiefer als notiert und reicht bis zum Subkontra-B (B₂) hinab.",
        "en": "Nearly 2.6 m (8.5 feet) of conical wooden tubing folded into a U-bend. Tongued short in the basement it sounds crisp and witty; played legato in mid-register it sings warmly like a human baritone. The contrabassoon sounds an octave below written and reaches down to sub-contra Bb0.",
        "fr": "Près de 2,60 m de tube conique en bois replié en U. Piqué sec dans le grave, il a un mordant plein d’esprit ; lié dans le médium, il chante avec une chaleur proche du baryton humain. Le contrebasson sonne une octave plus bas qu’écrit et descend jusqu’au Si♭0.",
        "es": "Casi 2,60 m de tubo cónico de madera doblado en U. En staccato seco en el grave tiene un mordiente lleno de ingenio; ligado en el registro medio canta con una calidez cercana al barítono humano. El contrafagot suena una octava más grave de lo escrito y desciende hasta el Si♭0.",
        "it": "Oltre 2,60 m di tubo conico di legno ripiegato a U. Nello staccato secco sul grave ha uno spirito arguto e incisivo; legato nel registro medio canta con un calore vicino al baritono umano. Il controfagotto suona un’ottava sotto lo scritto e scende fino al Si♭0.",
        "nl": "Bijna 2,60 m aan conische houten buis is via een U-bocht handzaam opgevouwen. Kort aangestoten in de laagte klinkt de fagot droog en gevat; legato in het middenregister zingt hij warm als een menselijke bariton. De contrafagot klinkt een octaaf lager dan genoteerd en daalt af tot subcontra-Bes (Bes0).",
        "pl": "Ponad 2,60 m stożkowej drewnianej rury złożonej w kształt litery U. W krótkim staccato brzmi dowcipnie i wyraziście, natomiast w górnym rejestrze kantylenowym śpiewa ciepło niczym baryton. Kontrafagot brzmi o oktawę niżej niż w zapisie i sięga aż do subkontra B₂.",
        "tr": "U biçiminde katlanmış 2,60 m'yi aşan konik ahşap boru. Peste kuru staccato'da nüktedan ve çevik; orta bölgede legato çalındığında insan baritonuna yakın bir sıcaklıkla şarkı söyler. Kontrfagot yazıldığından bir oktav pes tınlar ve Si♭0'a kadar iner.",
        "uk": "Майже 2,60 м конічної дерев’яної трубки, складеної петлею навпіл. На короткому стакато внизу фагот звучить лукаво й виразно, а на кантиленному легато в середині співає тепло, немов баритон. Контрафагот звучить на октаву нижче написаного й спускається аж до субконтр-Сі♭ (Bb0).",
        "ur": "تقریباً 2.60 میٹر لمبی لکڑی کی نلی U شکل میں مڑی ہوتی ہے۔ نیچے کٹیلے انداز میں بجے تو مزاحیہ، اور درمیان میں گائے تو انسانی بیریٹون جیسی گرم لگتی ہے۔ کانٹرا بسون لکھے سے ایک آکٹیو نیچے بجتا ہے اور سب کانٹرا Bb0 تک اترتا ہے۔",
        "ar": "أنبوب خشبي مخروطي يبلغ طوله نحو 2.60 متر ومطوي على شكل حرف U. في الجهير يبدو مرحاً ورشيقاً بالعزف المتقطع (Staccato)، وفي المنطقة الوسطى بالعزف المتصل (Legato) يغني بدفء قريب من صوت الباريتون البشري. ويُسمع الكونتراباصون أخفض بأوكتاف مما هو مكتوب ويصل نزولاً حتى Bb0."
      }),
      demos: [
        {
          label: text({
            "de": "Fagott Staccato (trocken)",
            "en": "Bassoon Staccato (Dry)",
            "fr": "Basson Staccato (sec)",
            "es": "Fagot staccato (seco)",
            "it": "Fagotto staccato (asciutto)",
            "nl": "Fagot staccato (droog)",
            "pl": "Fagot staccato (suchy)",
            "tr": "Fagot staccato (kuru)",
            "uk": "Фагот стакато (сухий бас)",
            "ur": "بسون اسٹاکاٹو (خشک باس)",
            "ar": "باصون Staccato (جاف)"
          }),
          style: "bassoon",
          notes: "Bb1,F2,Bb2,D3,F3,D3",
          dur: 0.5,
          step: 240,
          articulation: "staccato"
        },
        {
          label: text({
            "de": "Fagott Legato (Tenor)",
            "en": "Bassoon Legato (Tenor)",
            "fr": "Basson Legato (ténor)",
            "es": "Fagot legato (tenor)",
            "it": "Fagotto legato (registro tenorile)",
            "nl": "Fagot legato (tenor)",
            "pl": "Fagot legato (tenor)",
            "tr": "Fagot legato (tenor)",
            "uk": "Фагот легато (тенор)",
            "ur": "بسون لیگاٹو (ٹینر)",
            "ar": "باصون Legato (تينور)"
          }),
          style: "bassoon",
          notes: "F2,A2,C3,D3,C3",
          dur: 0.95,
          step: 340,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Saxophon-Familie (Sopran, Alt, Tenor, Bariton)",
        "en": "Saxophone Family (Soprano, Alto, Tenor, Baritone)",
        "fr": "Famille des Saxophones (Soprano, Alto, Ténor, Baryton)",
        "es": "Familia de los saxofones (soprano, alto, tenor, barítono)",
        "it": "Famiglia dei sassofoni (soprano, contralto, tenore, baritono)",
        "nl": "Saxofoonfamilie (sopraan, alt, tenor, bariton)",
        "pl": "Rodzina saksofonów (sopranowy, altowy, tenorowy, barytonowy)",
        "tr": "Saksafon ailesi (soprano, alto, tenor, bariton)",
        "uk": "Родина саксофонів (сопрано, альт, тенор, баритон)",
        "ur": "سیکسوفون خاندان (سوپرانو، آلٹو، ٹینر، بیریٹون)",
        "ar": "عائلة الساكسفون (سوبرانو، ألتو، تينور، باريتون)"
      }),
      icon: variants({de: "inst-saxophone"}),
      tag: text({
        "de": "Moderne Holzbläser-Brücke",
        "en": "Modern Woodwind Bridge",
        "fr": "Pont moderne des bois",
        "es": "Puente moderno de la madera",
        "it": "Ponte moderno dei legni",
        "nl": "Moderne brug bij de houtblazers",
        "pl": "Nowoczesna hybryda",
        "tr": "Modern tahta üflemeli köprüsü",
        "uk": "Сучасний гібрид",
        "ur": "جدید وڈونڈ پل",
        "ar": "جسر النفخ الخشبي الحديث"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Je nach Typ ca. Des bis es³ (klingend)",
        "en": "Db2 to Eb6 sounding (across sizes)",
        "fr": "Ré♭2 à Mi♭6 en son réel (selon les tailles)",
        "es": "Re♭2 a Mi♭6 en sonido real (según el tamaño)",
        "it": "Re♭2 a Mi♭6 in suono reale (secondo la taglia)",
        "nl": "Des2 tot Es6 klinkend (afhankelijk van het type)",
        "pl": "Des – es³ (realne brzmienie)",
        "tr": "Gerçek seste Re♭2 – Mi♭6 (boyuta göre)",
        "uk": "Db2 – Eb6 (реальне звучання)",
        "ur": "Db2 تا Eb6",
        "ar": "من Db2 إلى Eb6 فعلياً (حسب الحجم)"
      }),
      rangeMidi: variants({de: [37, 87]}),
      tuning: text({
        "de": "Meist Es (Alt/Bariton) oder B (Sopran/Tenor)",
        "en": "Alternating Eb (Alto/Bari) & Bb (Sop/Tenor)",
        "fr": "Alternance Mi♭ (Alto/Baryton) & Si♭ (Sop./Ténor)",
        "es": "Alternancia Mi♭ (alto/barítono) & Si♭ (soprano/tenor)",
        "it": "Alternanza Mi♭ (contralto/baritono) & Si♭ (soprano/tenore)",
        "nl": "Afwisselend Es (alt/bariton) en Bes (sopraan/tenor)",
        "pl": "Naprzemiennie Es (Alt/Baryton) i B (Sopran/Tenor)",
        "tr": "Dönüşümlü Mi♭ (alto/bariton) & Si♭ (soprano/tenor)",
        "uk": "Чергування Eb (Альт/Баритон) і Bb (Сопрано/Тенор)",
        "ur": "باری باری Eb (آلٹو/بیری) اور Bb (سوپ/ٹینر)",
        "ar": "بالتناوب Eb (ألتو/باريتون) وBb (سوبرانو/تينور)"
      }),
      role: text({
        "de": "Jazz, Bigband, Funk, Soul & Pop-Solo",
        "en": "Jazz, big band, funk, soul & pop leads",
        "fr": "Jazz, big band, funk, soul & chorus pop",
        "es": "Jazz, big band, funk, soul y solos de pop",
        "it": "Jazz, big band, funk, soul e assoli pop",
        "nl": "Jazz, bigband, funk, soul & popsolo's",
        "pl": "Jazz, big-band, funk, soul i popowe solówki",
        "tr": "Caz, big band, funk, soul ve pop soloları",
        "uk": "Джаз, біг-бенд, фанк, соул і поп-соло",
        "ur": "جاز، بگ بینڈ، فنک، سول اور پاپ لیڈز",
        "ar": "الجاز، البيغ باند، الفانك، السول ومقاطع البوب المنفردة"
      }),
      earTip: text({
        "de": "Wärmer und kerniger als die Klarinette, runder als die Oboe – mit unverwechselbarem, gesanglichem Biss.",
        "en": "Warmer and punchier than clarinet, rounder than oboe — with an unmistakable vocal bite.",
        "fr": "Plus chaud et nerveux que la clarinette, plus rond que le hautbois — avec un mordant vocal inimitable.",
        "es": "Más cálido y con más nervio que el clarinete, más redondo que el oboe, con un mordiente vocal inconfundible.",
        "it": "Più caldo e corposo del clarinetto, più rotondo dell’oboe, con un morso vocale inconfondibile.",
        "nl": "Warmer en pittiger dan de klarinet, ronder dan de hobo — met een onmiskenbare, zangerige bite.",
        "pl": "Cieplejszy i bardziej zadziorny niż klarnet, pełniejszy niż obój — z niepowtarzalną śpiewną ostrością.",
        "tr": "Klarnetten daha sıcak ve dolgulu, obuadan daha yuvarlak — kendine özgü şarkısal bir ısırıkla.",
        "uk": "Тепліший і щільніший за кларнет, округліший за гобой — із неповторною співочою гостротою.",
        "ur": "کلارنیٹ سے زیادہ گرم اور جاندار، اوبو سے زیادہ گول — ایک بے مثال گنگناتی کاٹ کے ساتھ۔",
        "ar": "أدفأ وأكثر امتلاءً من الكلارينيت، وأكثر استدارة من الأوبوا — بحضور غنائي لا يُخطئه السمع."
      }),
      desc: text({
        "de": "Um 1840 von Adolphe Sax erfunden als akustischer Hybrid: Es verbindet das Einfachrohrblatt der Klarinette mit einem weiten konischen Messingkorpus. Dadurch überbläst es normal in die Oktave, vereint bläserische Durchschlagskraft mit Holzbläser-Beweglichkeit und lässt sich vom hauchenden Subtone bis zum schreienden Growl extrem verbiegen.",
        "en": "Invented around 1840 by Adolphe Sax as an acoustic hybrid: pairing the clarinet’s easy single reed with an oboe-like wide conical flare cast in brass. It overblows normally at the octave, cuts like brass with woodwind agility, and bends fluidly from whisper subtone to gritty growl.",
        "fr": "Inventé vers 1840 par Adolphe Sax comme un hybride génial : l’anche simple souple de la clarinette associée à une large perce conique en laiton. Il octavie normalement à l’octave, projette presque comme un cuivre tout en gardant l’agilité des bois, du murmure subtone au growl râpeux.",
        "es": "Inventado hacia 1840 por Adolphe Sax como un híbrido genial: la lengüeta simple y flexible del clarinete unida a un amplio tubo cónico de latón. Salta a la octava con normalidad y proyecta casi como un metal, conservando la agilidad de la madera, del susurro subtone al growl rasposo.",
        "it": "Inventato intorno al 1840 da Adolphe Sax come geniale ibrido: l’ancia semplice e flessibile del clarinetto unita a un ampio tubo conico in ottone. Salta regolarmente all’ottava e proietta quasi come un ottone, conservando l’agilità dei legni, dal sussurro subtone al growl graffiante.",
        "nl": "Rond 1840 uitgevonden door Adolphe Sax als een akoestische hybride: het combineert het enkelriet van de klarinet met een wijde, conische messing buis zoals bij een hobo. Daardoor overblaast de saxofoon gewoon op het octaaf, koppelt hij de slagkracht van koper aan de wendbaarheid van hout en laat hij zich vloeiend buigen van fluisterende subtone tot rauwe growl.",
        "pl": "Skonstruowany około 1840 r. przez Adolpha Saxa jako pomost akustyczny: zwinny pojedynczy stroik klarnetu + szeroki stożkowy korpus z mosiądzu. Przedęwa klasycznie o oktawę, łącząc ruchliwość drewnianych z mocą blachy — od szeptanego subtone po rockowy pazur.",
        "tr": "1840 civarında Adolphe Sax tarafından dahiyane bir melez olarak icat edildi: klarnetin esnek tek kamışı, geniş konik pirinç bir boruyla birleşir. Düzenli olarak oktava atlar, neredeyse bir bakır üflemeli kadar güçlü ses verir ama fısıltılı subtone'dan pürüzlü growl'a kadar tahta üflemeli çevikliğini korur.",
        "uk": "Винайдений близько 1840 року Адольфом Саксом як акустичний міст: легка одинарна тростина кларнета + широкий конічний корпус із латуні. Передувається звично на октаву, поєднує рухливість дерев’яних із міццю міді та легко змінює тембр від інтимного сабтону до хрипкого драйву.",
        "ur": "ایڈولف سیکس کا ایجاد کردہ صوتی ملاپ: کلارنیٹ کی آسان سنگل ریڈ کو پیتل کے چوڑے مخروطی جسم کے ساتھ جوڑا گیا۔ آکٹیو پر معمول کے مطابق چڑھتا اور سرگوشی سے گرج تک ہر رنگ دیتا ہے۔",
        "ar": "ابتكره أدولف ساكس قرابة عام 1840 كهجين عبقري يجمع ريشة الكلارينيت المفردة المرنة مع أنبوب نحاسي مخروطي واسع. يقفز بانتظام إلى الأوكتاف، ويقارب النحاسيات في قوته مع احتفاظه برشاقة الخشبيات من الهمس الناعم (Subtone) إلى الزمجرة الخشنة (Growl)."
      }),
      demos: [
        {
          label: text({
            "de": "Alt-/Tenor-Saxophon (Blues-Phrase)",
            "en": "Alto/Tenor Sax (Blues Phrase)",
            "fr": "Saxophone Alto / Ténor (Phrase blues)",
            "es": "Saxo alto / tenor (frase de blues)",
            "it": "Sax contralto / tenore (frase blues)",
            "nl": "Alt-/tenorsaxofoon (bluesfrase)",
            "pl": "Saksofon altowy/tenorowy (fraza bluesowa)",
            "tr": "Alto / tenor saksafon (blues cümlesi)",
            "uk": "Альт-/тенор-саксофон (блюзова фраза)",
            "ur": "آلٹو/ٹینر سیکسوفون (بلوز جملہ)",
            "ar": "ساكسفون ألتو / تينور (جملة بلوز)"
          }),
          style: "sax",
          notes: "C4,Eb4,F4,F#4,G4,Bb4",
          dur: 0.95,
          step: 270,
          articulation: "legato"
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Klangfarben-Vergleich & transponierende Blasinstrumente",
      "en": "Timbre Comparison & Transposing Winds",
      "fr": "Comparaison des timbres & vents transpositeurs",
      "es": "Comparación de timbres y vientos transpositores",
      "it": "Confronto timbrico & strumenti a fiato traspositori",
      "nl": "Klankkleurvergelijking & transponerende blaasinstrumenten",
      "pl": "Porównanie barw i instrumenty dęte transponujące",
      "tr": "Tını karşılaştırması & transpoze üflemeliler",
      "uk": "Порівняння тембрів і транспонуючі духові",
      "ur": "آواز کی رنگت کا موازنہ اور ٹرانسپوزنگ ساز",
      "ar": "مقارنة الألوان الصوتية وآلات النفخ الناقلة للطبقة"
    }),
    facts: [
      {
        title: text({
          "de": "Derselbe Ton a¹, vier verschiedene Welten",
          "en": "Same Pitch A4, Four Different Worlds",
          "fr": "Un même La4, quatre univers sonores",
          "es": "La misma nota La4, cuatro mundos distintos",
          "it": "La stessa nota La4, quattro mondi diversi",
          "nl": "Dezelfde toon A4, vier verschillende werelden",
          "pl": "Ten sam dźwięk a¹, cztery różne światy",
          "tr": "Aynı La4 notası, dört farklı dünya",
          "uk": "Та сама нота A4 — чотири різні світи",
          "ur": "ایک ہی سُر A4، چار الگ دنیائیں",
          "ar": "النغمة نفسها A4، أربعة عوالم مختلفة"
        }),
        text: text({
          "de": "Hör unten direkt nacheinander denselben Ton <strong>a¹ (440 Hz)</strong>: Die <em>Flöte</em> bleibt luftig-rein, die <em>Oboe</em> fokussiert näselnd, die <em>Klarinette</em> rund-hohl und das <em>Saxophon</em> warm-kernig.",
          "en": "Hear the exact same pitch <strong>A4 (440 Hz)</strong> back to back below: the <em>flute</em> stays airy and pure, the <em>oboe</em> is focused and nasal, the <em>clarinet</em> round and hollow, and the <em>saxophone</em> warm and punchy.",
          "fr": "Écoutez ci-dessous la même note <strong>La4 (440 Hz)</strong> à la suite : la <em>flûte</em> reste pure et aérienne, le <em>hautbois</em> focalisé et nasal, la <em>clarinette</em> ronde et creuse, et le <em>saxophone</em> chaud et nerveux.",
          "es": "Escucha abajo la misma nota <strong>La4 (440 Hz)</strong> seguida: la <em>flauta</em> es aireada y pura, el <em>oboe</em> enfocado y nasal, el <em>clarinete</em> redondo y hueco, y el <em>saxofón</em> cálido y con cuerpo.",
          "it": "Ascolta qui sotto in sequenza la stessa nota <strong>La4 (440 Hz)</strong>: il <em>flauto</em> resta arioso e puro, l’<em>oboe</em> concentrato e nasale, il <em>clarinetto</em> rotondo e cavo, il <em>sassofono</em> caldo e corposo.",
          "nl": "Luister hieronder direct na elkaar naar exact dezelfde toon <strong>A4 (440 Hz)</strong>: de <em>fluit</em> blijft luchtig en zuiver, de <em>hobo</em> klinkt gefocust en nasaal, de <em>klarinet</em> rond en hol, en de <em>saxofoon</em> warm en pittig.",
          "pl": "Posłuchaj poniżej po kolei tego samego dźwięku <strong>a¹ (440 Hz)</strong>: <em>flet</em> brzmi powietrznie i czysto, <em>obój</em> skupionie i nosowo, <em>klarnet</em> okrągło i pusto, a <em>saksofon</em> ciepło i soczyście.",
          "tr": "Aşağıda aynı <strong>La4 (440 Hz)</strong> notasını art arda dinle: <em>flüt</em> ferah ve saf kalır, <em>obua</em> odaklı ve genizden, <em>klarnet</em> yuvarlak ve oyuk, <em>saksafon</em> ise sıcak ve dolgun tınlar.",
          "uk": "Послухай нижче поспіль одну й ту саму ноту <strong>A4 (440 Гц)</strong>: <em>флейта</em> лишається повітряно-чистою, <em>гобой</em> — сфокусовано-гугнявим, <em>кларнет</em> — округло-порожнистим, а <em>саксофон</em> — тепло-щільним.",
          "ur": "نیچے یکے بعد دیگرے ایک ہی سُر <strong>A4 (440 Hz)</strong> سنیں: <em>فلوٹ</em> ہوا دار و صاف، <em>اوبو</em> مرتکز و گنگنا، <em>کلارنیٹ</em> گول و کھوکھلا، اور <em>سیکسوفون</em> گرم و جاندار لگتا ہے۔",
          "ar": "استمع أدناه بالتتابع إلى النغمة نفسها <strong>A4 (440 Hz)</strong>: يبقى <em>الفلوت</em> هوائياً نقياً، و<em>الأوبوا</em> مركّزاً وأنفيّاً، و<em>الكلارينيت</em> مستديراً ومجوفاً، بينما يبرز <em>الساكسفون</em> دافئاً وحيوياً."
        })
      },
      {
        title: text({
          "de": "Warum stehen B-, Es- oder F-Instrumente in den Noten?",
          "en": "Why Are Winds Written in Bb, Eb, or F?",
          "fr": "Pourquoi certains vents lisent-ils en Si♭, Mi♭ ou Fa ?",
          "es": "¿Por qué algunos vientos leen en Si♭, Mi♭ o Fa?",
          "it": "Perché alcuni fiati leggono in Si♭, Mi♭ o Fa?",
          "nl": "Waarom staan blaasinstrumenten in Bes, Es of F genoteerd?",
          "pl": "Dlaczego dęte piszą w B, Es lub F?",
          "tr": "Bazı üflemeliler neden Si♭, Mi♭ veya Fa okur?",
          "uk": "Навіщо духові пишуть у Bb, Eb чи F?",
          "ur": "Bb، Eb یا F میں تحریر کیوں؟",
          "ar": "لماذا تُكتب بعض آلات النفخ في Bb أو Eb أو F؟"
        }),
        text: text({
          "de": "Damit Musiker zwischen verschiedenen Baugrößen (z. B. Alt- und Baritonsaxophon) exakt dieselben Fingersätze behalten! Steht ein geschriebenes <em>C</em> auf einem B-Instrument, klingt ein reales <em>B</em> (einen Ganzton tiefer).",
          "en": "So a saxophonist switching between Alto and Baritone — or clarinetist switching horns — keeps identical fingerings! Play a written <em>C</em> on a Bb trumpet or tenor sax, and concert pitch <em>Bb</em> sounds (one whole step lower).",
          "fr": "Pour qu’un saxophoniste passant de l’Alto au Baryton — ou un clarinettiste changeant d’instrument — conserve exactement les mêmes doigtés ! Jouer un <em>Do</em> écrit sur une trompette ou un sax ténor en Si♭ fait sonner un <em>Si♭</em> réel (un ton plus bas).",
          "es": "¡Para que un saxofonista que pasa del alto al barítono, o un clarinetista que cambia de instrumento, conserve exactamente las mismas digitaciones! Tocar un <em>Do</em> escrito en una trompeta o un saxo tenor en Si♭ hace sonar un <em>Si♭</em> real (un tono más grave).",
          "it": "Così un sassofonista che passa dal contralto al baritono, o un clarinettista che cambia taglia, mantiene esattamente le stesse diteggiature! Suonare un <em>Do</em> scritto su uno strumento in Si♭ produce un <em>Si♭</em> reale (un tono più grave).",
          "nl": "Zodat een saxofonist die wisselt tussen alt en bariton — of een klarinettist die van instrument wisselt — exact dezelfde grepen behoudt! Speel je een genoteerde <em>C</em> op een Bes-trompet of tenorsaxofoon, dan klinkt er in werkelijkheid een <em>Bes</em> (een hele toon lager).",
          "pl": "Aby saksofonista przechodzący z altu na baryton — lub klarnecista na inny klarnet — zachował identyczne chwyty palców! Zagranie zapisanego <em>C</em> na instrumencie w B daje w rzeczywistości dźwięk <em>B</em> (o sekundę wielką niżej).",
          "tr": "Böylece altodan baritona geçen bir saksafoncu ya da boyut değiştiren bir klarnetçi birebir aynı parmak düzenini kullanır! Si♭ bir çalgıda yazılı <em>Do</em> çalmak gerçekte <em>Si♭</em> (bir tam ton pes) üretir.",
          "uk": "Щоб саксофоніст при переході з альта на баритон — чи кларнетист на іншому кларнеті — зберігав ту саму аплікатуру пальців! Натискаєш написане <em>До</em> на трубі Bb чи тенор-саксі, а реально звучить <em>Сі♭</em> (на велику секунду нижче).",
          "ur": "تاکہ آلٹو اور ٹینر سیکس بدلنے پر انگلیوں کا انداز یکساں رہے! Bb ٹرمپٹ یا ٹینر سیکس پر لکھا ہوا <em>C</em> بجانے پر اصل آواز <em>Bb</em> نکلتی ہے۔",
          "ar": "لكي يحتفظ عازف الساكسفون المنتقل بين الألتو والباريتون — أو عازف الكلارينيت بين أحجامه — بنفس مواضع الأصابع تماماً! فعزف نغمة <em>C</em> مكتوبة على ترومبيت Bb أو تينور ساكسفون يُصدر فعلياً نغمة <em>Bb</em> (أخفض ببُعد كامل)."
        })
      },
      {
        title: text({
          "de": "Klangmischung im Orchester",
          "en": "Orchestral Color Blending",
          "fr": "L’art orchestral du mélange des timbres",
          "es": "El arte orquestal de mezclar timbres",
          "it": "L’arte orchestrale di mescolare i timbri",
          "nl": "Klankmenging in het orkest",
          "pl": "Orkiestrowe mieszanie barw",
          "tr": "Orkestrada tını karıştırma sanatı",
          "uk": "Оркестрове змішування барв",
          "ur": "آرکسٹرا رنگوں کا امتزاج",
          "ar": "فن مزج الألوان في الأوركسترا"
        }),
        text: text({
          "de": "Da jedes Holzblasinstrument eine eigenwillige Obertonfarbe besitzt (anders als die einheitliche Streicherfamilie), mischt man sie gern: Flöte + Oboe ergibt Silberschimmer mit Kern; Klarinette + Horn verschmilzt zu warmem Samt.",
          "en": "Unlike the unified string family, every woodwind has a bold harmonic fingerprint — orchestrators love blending them: Flute + Oboe merges shimmer with core; Clarinet + Horn creates molten velvet.",
          "fr": "Contrairement aux cordes homogènes, chaque bois a un profil spectral marqué — les orchestrateurs adorent les marier : Flûte + Hautbois unit brillance et noyau ; Clarinette + Cor crée un velours soyeux.",
          "es": "A diferencia de las cuerdas, homogéneas, cada instrumento de madera tiene un perfil espectral marcado, y a los orquestadores les encanta combinarlos: flauta + oboe une brillo y núcleo; clarinete + trompa crea un terciopelo sedoso.",
          "it": "A differenza degli archi, omogenei, ogni legno ha un profilo spettrale marcato e gli orchestratori adorano combinarli: flauto + oboe unisce brillantezza e nucleo; clarinetto + corno crea un velluto setoso.",
          "nl": "Anders dan de uniforme strijkersfamilie heeft elk houtblaasinstrument een uitgesproken boventoonkleur — orkestrators mengen ze graag: fluit + hobo combineert zilverachtige glans met kern; klarinet + hoorn smelt samen tot warm fluweel.",
          "pl": "W przeciwieństwie do jednolitej sekcji smyczkowej, każdy instrument drewniany ma odrębną osobowość — kompozytorzy kochają mieszanki: flet + obój łączą srebro ze skupieniem; klarnet + waltornia dają płynny aksamit.",
          "tr": "Homojen yaylıların aksine her tahta üflemelinin keskin bir spektral profili vardır ve orkestratörler bunları harmanlamayı sever: flüt + obua parlaklık ile çekirdeği; klarnet + korno ise ipeksi bir kadifeyi birleştirir.",
          "uk": "На відміну від однорідних струнних, кожен дерев’яний дух має яскраве обличчя — оркестровники обожнюють мікси: Флейта + Гобой поєднують срібло зі стрижнем; Кларнет + Валторна створюють плинний оксамит.",
          "ur": "اسٹرنگز کے برعکس ہر وڈونڈ کا اپنا تیکھا کردار ہے — بانسری + اوبو چمک اور مرکز کو جوڑتے ہیں؛ کلارنیٹ + ہارن پگھلی ہوئی مخمل بناتے ہیں۔",
          "ar": "خلافاً للوتريات المتجانسة، لكل آلة نفخ خشبية بصمة طيفية واضحة يعشق الموزعون مزجها: الفلوت + الأوبوا يجمعان البريق مع النواة الصوتية، بينما يخلق الكلارينيت + الهورن مخملاً حريرياً دافئاً."
        })
      }
    ],
    demos: [
      {
        label: text({
          "de": "Flöte auf a¹",
          "en": "Flute on A4",
          "fr": "Flûte sur La4",
          "es": "Flauta en La4",
          "it": "Flauto su La4",
          "nl": "Fluit op A4",
          "pl": "Flet na a¹",
          "tr": "La4'te flüt",
          "uk": "Флейта на A4",
          "ur": "فلوٹ پر A4",
          "ar": "الفلوت على A4"
        }),
        style: "flute",
        notes: "A4",
        dur: 1.35,
        step: 0
      },
      {
        label: text({
          "de": "Oboe auf a¹ (Stimmton)",
          "en": "Oboe on A4 (Tuning Pitch)",
          "fr": "Hautbois sur La4 (Diapason)",
          "es": "Oboe en La4 (afinación)",
          "it": "Oboe su La4 (diapason)",
          "nl": "Hobo op A4 (stemtoon)",
          "pl": "Obój na a¹ (kamerton)",
          "tr": "La4'te obua (akort sesi)",
          "uk": "Гобой на A4 (камертон)",
          "ur": "اوبو پر A4 (ٹیوننگ سُر)",
          "ar": "الأوبوا على A4 (نغمة الضبط)"
        }),
        style: "oboe",
        notes: "A4",
        dur: 1.35,
        step: 0
      },
      {
        label: text({
          "de": "Klarinette auf a¹",
          "en": "Clarinet on A4",
          "fr": "Clarinette sur La4",
          "es": "Clarinete en La4",
          "it": "Clarinetto su La4",
          "nl": "Klarinet op A4",
          "pl": "Klarnet na a¹",
          "tr": "La4'te klarnet",
          "uk": "Кларнет на A4",
          "ur": "کلارنیٹ پر A4",
          "ar": "الكلارينيت على A4"
        }),
        style: "clarinet",
        notes: "A4",
        dur: 1.35,
        step: 0
      },
      {
        label: text({
          "de": "Saxophon auf a¹",
          "en": "Saxophone on A4",
          "fr": "Saxophone sur La4",
          "es": "Saxofón en La4",
          "it": "Sassofono su La4",
          "nl": "Saxofoon op A4",
          "pl": "Saksofon na a¹",
          "tr": "La4'te saksafon",
          "uk": "Саксофон на A4",
          "ur": "سیکسوفون پر A4",
          "ar": "الساكسفون على A4"
        }),
        style: "sax",
        notes: "A4",
        dur: 1.35,
        step: 0
      }
    ]
  },
  toolLinks: variants({de: [{"type": "tool", "target": "transpose"}]})
});
