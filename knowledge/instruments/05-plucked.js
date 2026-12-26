// Lauscher • Wissen – instruments/05-plucked
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "plucked", {
  title: text({
    "de": "Zupf- & Gitarreninstrumente",
    "en": "Plucked Strings & Guitars",
    "fr": "Cordes pincées & Guitares",
    "es": "Cuerda pulsada & guitarras",
    "it": "Strumenti a pizzico & chitarre",
    "nl": "Tokkelinstrumenten & gitaren",
    "pl": "Szarpane i gitary",
    "tr": "Mızraplılar & gitarlar",
    "uk": "Щипкові й гітари",
    "ur": "مضرابی ساز اور گٹار (Plucked Strings)",
    "ar": "الوتريات النقرية والجيتارات"
  }),
  subtitle: text({
    "de": "Nylon, Stahl, Pickups, E-Bass, Harfe & Welt-Zupfinstrumente",
    "en": "Nylon, steel, pickups, electric bass, harp & world plucked strings",
    "fr": "Nylon, acier, micros, basse électrique, harpe & cordes du monde",
    "es": "Nailon, acero, pastillas, bajo eléctrico, arpa y cuerdas del mundo",
    "it": "Nylon, acciaio, pickup magnetici, basso elettrico, arpa e corde dal mondo",
    "nl": "Nylon, staal, elementen, elektrische bas, harp & wereldtokkelinstrumenten",
    "pl": "Nylon, stal, przetworniki, bas, harfa i szarpane instrumenty świata",
    "tr": "Naylon, çelik, manyetik alıcılar, bas gitar, arp ve dünya mızraplıları",
    "uk": "Нейлон, сталь, звукознімачі, бас-гітара, арфа й щипкові світу",
    "ur": "نائلون، اسٹیل، پک اپس، الیکٹرک باس، ہارپ اور عالمی مضرابی ساز",
    "ar": "النايلون، الفولاذ، اللاقطات، جيتار الباص، الهارب والوتريات العالمية"
  }),
  icon: variants({de: "inst-plucked"}),
  familyChart: variants({de: true}),
  intro: {
    tag: text({
      "de": "Anzupfen der Saite",
      "en": "Plucked Impulse",
      "fr": "Impulsion pincée",
      "es": "Impulso pulsado",
      "it": "Impulso pizzicato",
      "nl": "Aantokkelen van de snaar",
      "pl": "Impuls szarpnięcia",
      "tr": "Çekilen tel darbesi",
      "uk": "Щипковий імпульс",
      "ur": "چھیڑنے کی ضرب",
      "ar": "نبضة الوتر المنتوف"
    }),
    tagClass: "tag-sage",
    chip: text({
      "de": "Steiler Attack & Ausklang",
      "en": "Crisp Attack & Natural Decay",
      "fr": "Attaque franche & déclin naturel",
      "es": "Ataque franco y decaimiento natural",
      "it": "Attacco franco e decadimento naturale",
      "nl": "Scherpe attack & natuurlijk uitklinken",
      "pl": "Wyraźny atak i naturalne wygaszanie",
      "tr": "Net atak ve doğal sönüm",
      "uk": "Чітка атака й природне згасання",
      "ur": "تیز اٹیک اور فطری زوال",
      "ar": "بداية واضحة وتلاشٍ طبيعي"
    }),
    heading: text({
      "de": "Anschlagsort verändert das Obertonspektrum",
      "en": "Where You Pluck Reshapes the Tone",
      "fr": "L’endroit où vous pincez sculpte instantanément le timbre",
      "es": "El punto donde pulsas esculpe el timbre al instante",
      "it": "Il punto in cui pizzichi scolpisce subito il timbro",
      "nl": "De aanslagplek verandert het boventoonspectrum",
      "pl": "Miejsce szarpnięcia całkowicie zmienia barwę",
      "tr": "Teli nereden çektiğin tınıyı anında şekillendirir",
      "uk": "Місце щипка докорінно змінює тембр",
      "ur": "آپ تار کہاں سے چھیڑتے ہیں، اس سے آواز بدلتی ہے",
      "ar": "موضع نقرك للوتر يشكّل اللون الصوتي فوراً"
    }),
    body: text({
      "de": "Wird eine Saite mit Finger, Nagel oder Plektrum gezupft, entsteht ein starker Einschwing-Impuls (Attack), und hohe Obertöne klingen danach schneller aus als die Grundschwingung. Zupft man dicht am <strong>Steg</strong> (<em>sul ponticello</em>), klingt das Instrument hart, metallisch und brillant; zupft man mittig über dem <strong>Griffbrett</strong> (<em>sul tasto</em>), klingt derselbe Ton rund, glockig und warm.",
      "en": "Plucking a string with flesh, nail, or pick creates a punchy transient (attack), followed by high overtones fading faster than the root. Pluck tight by the <strong>bridge</strong> (<em>sul ponticello</em>) for bright metallic twang; pluck softly over the <strong>fingerboard</strong> (<em>sul tasto</em>) for round, harp-like warmth.",
      "fr": "Pincer une corde à la pulpe, à l’ongle ou au médiator crée une attaque franche dont les harmoniques aiguës s’éteignent plus vite que la fondamentale. Pincez près du <strong>chevalet</strong> (<em>sul ponticello</em>) pour un claquant métallique tranchant ; jouez au-dessus de la <strong>touche</strong> (<em>sul tasto</em>) pour une chaleur ronde proche de la harpe.",
      "es": "Pulsar una cuerda con la yema, la uña o la púa crea un ataque franco cuyos armónicos agudos se apagan antes que la fundamental. Pulsa cerca del <strong>puente</strong> (<em>sul ponticello</em>) para un chasquido metálico y cortante; toca sobre el <strong>diapasón</strong> (<em>sul tasto</em>) para una calidez redonda cercana al arpa.",
      "it": "Pizzicare una corda con il polpastrello, l’unghia o il plettro crea un attacco netto i cui armonici acuti si spengono prima della fondamentale. Pizzica vicino al <strong>ponticello</strong> (<em>sul ponticello</em>) per uno schiocco metallico e tagliente; suona sopra la <strong>tastiera</strong> (<em>sul tasto</em>) per un calore rotondo vicino all’arpa.",
      "nl": "Door een snaar met vinger, nagel of plectrum aan te tokkelen ontstaat een krachtige aanzet (attack), waarna hoge boventonen sneller uitsterven dan de grondtoon. Tokkel vlak bij de <strong>brug</strong> (<em>sul ponticello</em>) voor een helder, metaalachtig geluid; tokkel zacht boven de <strong>toets</strong> (<em>sul tasto</em>) voor een ronde, harpachtige warmte.",
      "pl": "Szarpnięcie struny opuszkiem, paznokciem lub kostką wywołuje sprężysty atak, po którym wyższe alikwoty gasną szybciej niż ton podstawowy. Szarpnij przy samym <strong>mostku</strong> (<em>sul ponticello</em>) — usłyszysz metaliczny, ostry „twang”; szarpnij nad <strong>gryfem</strong> (<em>sul tasto</em>) — uzyskasz ciepło podobne do harfy.",
      "tr": "Bir teli parmak ucu, tırnak veya penayla çekmek, tiz doğuşkanların kök sesten önce söndüğü net bir atak yaratır. Metalik ve keskin bir tını için <strong>köprüye yakın</strong> (<em>sul ponticello</em>) çal; arpa yakın yuvarlak bir sıcaklık için <strong>klavye üzerinden</strong> (<em>sul tasto</em>) çek.",
      "uk": "Щипок струни пучкою пальця, нігтем чи медіатором дає пружну атаку, після якої верхні обертони згасають швидше за основний тон. Зачепи струну біля самої <strong>підставки</strong> (<em>sul ponticello</em>) — і зазвучить гострий металевий твенг; щипни над <strong>грифом</strong> (<em>sul tasto</em>) — отримаєш кругле тепло арфи.",
      "ur": "انگلی، ناخن یا پِک (مضراب) سے تار چھیڑنے پر پہلے ایک تیز جھٹکا ملتا ہے، پھر اونچے اوورٹونز بنیادی سُر سے پہلے بجھتے ہیں۔ <strong>برِج</strong> کے قریب چھیڑیں تو دھاتی تیکھا پن ملتا ہے، اور <strong>فنگر بورڈ</strong> کے اوپر چھیڑیں تو گول، نرم گرمائش۔",
      "ar": "يُنتج نقر الوتر بأطراف الأصابع أو الأظافر أو الريشة بدايةً حادةً تتلاشى بعدها التوافقيات العليا أسرع من النغمة الأساسية. اعزف <strong>قرب الفرس</strong> (<em>Sul Ponticello</em>) لطابع معدني حاد، أو <strong>فوق لوحة الأصابع</strong> (<em>Sul Tasto</em>) لدفء مستدير يشبه الهارب."
    })
  },
  items: [
    {
      name: text({
        "de": "Konzertgitarre (Nylon) & Westerngitarre (Stahl)",
        "en": "Classical Guitar (Nylon) & Steel-String Acoustic",
        "fr": "Guitare classique (Nylon) & Guitare folk (Acier)",
        "es": "Guitarra clásica (nailon) & guitarra acústica (acero)",
        "it": "Chitarra classica (nylon) & chitarra acustica (acciaio)",
        "nl": "Klassieke gitaar (nylon) & westerngitaar (staal)",
        "pl": "Gitara klasyczna (nylon) i akustyczna (stal)",
        "tr": "Klasik gitar (naylon) & akustik gitar (çelik)",
        "uk": "Класична (нейлон) і вестерн-акустика (сталь)",
        "ur": "کلاسیکل گٹار (نائلون) اور اسٹیل اسٹرنگ ایکوسٹک",
        "ar": "الجيتار الكلاسيكي (نايلون) والجيتار الأكوستيك (فولاذ)"
      }),
      icon: variants({de: "inst-acoustic-guitar"}),
      tag: text({
        "de": "Akustische Resonanzkörper",
        "en": "Acoustic Resonant Bodies",
        "fr": "Caisses de résonance acoustiques",
        "es": "Cajas de resonancia acústicas",
        "it": "Casse di risonanza acustiche",
        "nl": "Akoestische klankkasten",
        "pl": "Pudła rezonansowe",
        "tr": "Akustik rezonans gövdeleri",
        "uk": "Акустичні резонансні корпуси",
        "ur": "ایکوسٹک گونجتے باکس",
        "ar": "صناديق رنين صوتية"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "E – h² (klingend • notiert +1 Oktave)",
        "en": "E2 – B5 (sounding • written +1 octave)",
        "fr": "Mi2 – Si5 (en son réel • écrite +1 octave)",
        "es": "Mi2 – Si5 (en sonido real • escrita +1 octava)",
        "it": "Mi2 – Si5 (in suono reale • scritta +1 ottava)",
        "nl": "E2 – B5 (klinkend • genoteerd +1 octaaf)",
        "pl": "E – h² (realnie • w nutach o oktawę wyżej)",
        "tr": "Mi2 – Si5 (gerçek ses • +1 oktav yazılır)",
        "uk": "E2 – B5 (реально • у нотах на октаву вище)",
        "ur": "E2 – B5",
        "ar": "E2 – B5 (فعلياً • يُكتب +1 أوكتاف)"
      }),
      rangeMidi: variants({de: [40, 83]}),
      tuning: text({
        "de": "Standard: E – A – d – g – h – e¹",
        "en": "Standard: E2 – A2 – D3 – G3 – B3 – E4",
        "fr": "Accordage standard : Mi2 – La2 – Ré3 – Sol3 – Si3 – Mi4",
        "es": "Afinación estándar: Mi2 – La2 – Re3 – Sol3 – Si3 – Mi4",
        "it": "Accordatura standard: Mi2 – La2 – Re3 – Sol3 – Si3 – Mi4",
        "nl": "Standaard: E2 – A2 – D3 – G3 – B3 – E4",
        "pl": "Standard: E – A – d – g – h – e¹",
        "tr": "Standart akort: Mi2 – La2 – Re3 – Sol3 – Si3 – Mi4",
        "uk": "Стандарт: E2 – A2 – D3 – G3 – B3 – E4",
        "ur": "معیاری: E2 – A2 – D3 – G3 – B3 – E4",
        "ar": "الضبط القياسي: E2 – A2 – D3 – G3 – B3 – E4"
      }),
      role: text({
        "de": "Begleitung, Fingerpicking, Flamenco & Songwriting",
        "en": "Strumming, fingerpicking, flamenco & songwriting",
        "fr": "Accompagnement rythmique, fingerpicking, flamenco & chanson",
        "es": "Acompañamiento rítmico, fingerpicking, flamenco y canción",
        "it": "Accompagnamento ritmico, fingerpicking, flamenco e canzone",
        "nl": "Akkoordbegeleiding, fingerpicking, flamenco & songwriting",
        "pl": "Akompaniament akordowy, fingerstyle, flamenco i poezja śpiewana",
        "tr": "Ritim eşliği, fingerpicking, flamenko ve şarkı eşliği",
        "uk": "Бій, фінгерпікінг, фламенко й авторська пісня",
        "ur": "اسٹرمنگ، فنگر پکنگ، فلیمنکو اور نغمہ نگاری",
        "ar": "المرافقة الإيقاعية، العزف بالأصابع، الفلامنكو، وكتابة الأغاني"
      }),
      earTip: text({
        "de": "Nylon klingt weich, rund und holzig; Stahlsaiten glitzern deutlich heller, länger und metallisch-präsent.",
        "en": "Nylon sounds soft, round, and woody; steel strings sparkle noticeably brighter, longer, and more metallic.",
        "fr": "Le nylon sonne doux, rond et boisé ; les cordes en acier scintillent nettement plus clair, plus longtemps et plus métalliquement.",
        "es": "El nailon suena suave, redondo y amaderado; las cuerdas de acero destellan mucho más brillantes, largas y metálicas.",
        "it": "Il nylon è morbido, rotondo e legnoso; le corde d’acciaio brillano molto più a lungo con un tintinnio metallico e presente.",
        "nl": "Nylon klinkt zacht, rond en houtachtig; stalen snaren sprankelen merkbaar helderder, langer en metaalachtiger.",
        "pl": "Nylon brzmi miękko, okrągło i drewniano; struny stalowe lśnią znacznie jaśniej, dłużej i bardziej metalicznie.",
        "tr": "Naylon yumuşak, yuvarlak ve ahşap tınlar; çelik teller ise çok daha parlak, uzun ve metalik bir ışıltı yayar.",
        "uk": "Нейлон звучить м’яко, округло й дерев’яно; сталеві струни іскряться помітно яскравіше, довше й дзвінкіше.",
        "ur": "نائلون کی آواز نرم، گول اور لکڑی جیسی لگتی ہے؛ اسٹیل کے تار نمایاں طور پر زیادہ روشن، لمبے اور دھاتی چمک رکھتے ہیں۔",
        "ar": "النايلون دافئ ومستدير وخشبي؛ أما أوتار الفولاذ فتلتمع بإشراق أطول وحضور معدني واضح."
      }),
      desc: text({
        "de": "Die klassische <em>Konzertgitarre</em> mit Nylonsaiten (und umwickelten Basssaiten) überzeugt durch runde Wärme, klare Stimmtrennung und weiches Vibrato. Die <em>Westerngitarre</em> mit Stahlsaiten steht unter deutlich höherem Zug und schneidet mit hellen, glitzernden Obertönen viel lauter durch ein Arrangement (Strumming/Akustik-Pop).",
        "en": "Nylon-strung <em>classical guitars</em> charm with mellow warmth, clear polyphonic separation, and soft touch. <em>Steel-string acoustics</em> carry higher tension, slicing cleanly through dense mixes with sparkling, shimmering chord strums.",
        "fr": "Les <em>guitares classiques à cordes nylon</em> charment par leur douceur chaleureuse et la netteté polyphonique du jeu aux doigts. Les <em>guitares folk à cordes acier</em> sont plus tendues et percent un mix grâce à leurs accords scintillants et riches en aigus.",
        "es": "Las <em>guitarras clásicas con cuerdas de nailon</em> seducen por su suavidad cálida y la nitidez polifónica del toque con los dedos. Las <em>guitarras acústicas con cuerdas de acero</em> están más tensas y atraviesan una mezcla gracias a sus acordes brillantes y ricos en agudos.",
        "it": "Le <em>chitarre classiche con corde in nylon</em> conquistano per la morbidezza calda e la nitidezza polifonica del tocco con le dita. Le <em>chitarre acustiche con corde in acciaio</em> hanno una tensione maggiore e bucano un mix grazie ad accordi brillanti e ricchi di acuti.",
        "nl": "De <em>klassieke gitaar</em> met nylonsnaren overtuigt door zachte warmte, heldere stemscheiding en een soepele aanslag. De <em>westerngitaar</em> met stalen snaren staat onder hogere spanning en snijdt met sprankelende, glinsterende akkoordaanslagen moeiteloos door een volle mix heen.",
        "pl": "<em>Gitary klasyczne</em> ze strunami nylonowymi oczarowują miękkim ciepłem, przejrzystością głosów i wrażliwością na artykulację. <em>Akustyki stalowe</em> mają wyższy naciąg, błyszczącą górę i łatwo przebijają się w zespole.",
        "tr": "<em>Naylon telli klasik gitarlar</em> parmak dokunuşunun sıcak yumuşaklığı ve çoksesli berraklığıyla büyüler. <em>Çelik telli akustik gitarlar</em> daha yüksek gerilime sahiptir ve parlak, tizce zengin akorlarla miksin içinden kolayca sıyrılır.",
        "uk": "<em>Класичні гітари</em> з нейлоновими струнами зачаровують м’яким теплом, роздільною поліфонією й чутливою нюансировкою. <em>Стальні акустики</em> мають вищий натяг, прорізають щільний мікс іскристим дзвоном акордів.",
        "ur": "نائلون تاروں والا <em>کلاسیکل گٹار</em> نرم گرمائش اور صاف کثیر آوازیت رکھتا ہے، جبکہ <em>اسٹیل اسٹرنگ ایکوسٹک</em> زیادہ تناؤ کے باعث بھرے مکس کو چیر کر چمکدار کارڈز سناتا ہے۔",
        "ar": "تأسر <em>الجيتارات الكلاسيكية ذات أوتار النايلون</em> بنعومة ملمس الأصابع ووضوح تعدد الأصوات. أما <em>الجيتارات الأكوستيك ذات الأوتار الفولاذية</em> فتتميز بشدٍّ أعلى وتآلفات لامعة غنية بالترددات العليا تخترق الميكس بسهولة."
      }),
      demos: [
        {
          label: text({
            "de": "Konzertgitarre (Nylon, warm)",
            "en": "Classical Guitar (Nylon, Warm)",
            "fr": "Guitare classique (Nylon, chaude)",
            "es": "Guitarra clásica (nailon, cálida)",
            "it": "Chitarra classica (nylon, calda)",
            "nl": "Klassieke gitaar (nylon, warm)",
            "pl": "Gitara klasyczna (nylon, ciepła)",
            "tr": "Klasik gitar (naylon, sıcak)",
            "uk": "Класична гітара (нейлон, тепло)",
            "ur": "کلاسیکل گٹار (نائلون، گرم)",
            "ar": "جيتار كلاسيكي (نايلون دافئ)"
          }),
          style: "nylon",
          notes: "E2,B2,E3,G#3,B3,E4",
          dur: 1.3,
          step: 165,
          articulation: "arpeggio"
        },
        {
          label: text({
            "de": "Westerngitarre (Stahl, brillant)",
            "en": "Steel-String Acoustic (Bright)",
            "fr": "Guitare folk (Acier, brillante)",
            "es": "Guitarra acústica (acero, brillante)",
            "it": "Chitarra acustica (acciaio, brillante)",
            "nl": "Westerngitaar (staal, helder)",
            "pl": "Gitara akustyczna (stal, jasna)",
            "tr": "Akustik gitar (çelik, parlak)",
            "uk": "Вестерн-гітара (сталь, яскраво)",
            "ur": "اسٹیل ایکوسٹک گٹار (روشن)",
            "ar": "جيتار أكوستيك (فولاذ ساطع)"
          }),
          style: "guitar",
          notes: "E2,B2,E3,G#3,B3,E4",
          dur: 1.3,
          step: 165,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "E-Gitarre & Effektkette",
        "en": "Electric Guitar & Signal Chain",
        "fr": "Guitare électrique & Chaîne du signal",
        "es": "Guitarra eléctrica & cadena de señal",
        "it": "Chitarra elettrica & catena del segnale",
        "nl": "Elektrische gitaar & effectketen",
        "pl": "Gitara elektryczna i tor sygnału",
        "tr": "Elektro gitar & sinyal zinciri",
        "uk": "Електрогітара та ланцюг ефектів",
        "ur": "الیکٹرک گٹار اور ایفیکٹ چین",
        "ar": "الجيتار الكهربائي وسلسلة المؤثرات"
      }),
      icon: variants({de: "inst-electric-guitar"}),
      tag: text({
        "de": "Magnetische Tonabnehmer + Amp",
        "en": "Magnetic Pickups + Amp",
        "fr": "Micros magnétiques + Ampli",
        "es": "Pastillas magnéticas + amplificador",
        "it": "Pickup magnetici + amplificatore",
        "nl": "Magnetische elementen + versterker",
        "pl": "Przetworniki magnetyczne + wzmacniacz",
        "tr": "Manyetik alıcılar + amfi",
        "uk": "Магнітні датчики + підсилювач",
        "ur": "مقناطیسی پک اپس + ایمپ",
        "ar": "لاقطات مغناطيسية + مضخم"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "E – e³ (klingend • notiert +1 Oktave; mit Bending & Harmonics)",
        "en": "E2 – E6 (sounding • written +1 octave; plus bends & harmonics)",
        "fr": "Mi2 – Mi6 (en son réel • écrite +1 octave ; avec bends & harmoniques)",
        "es": "Mi2 – Mi6 (en sonido real • escrita +1 octava; con bends y armónicos)",
        "it": "Mi2 – Mi6 (in suono reale • scritta +1 ottava; con bending e armonici)",
        "nl": "E2 – E6 (klinkend • genoteerd +1 octaaf; plus bends & flazoletten)",
        "pl": "E – e³ (realnie • w nutach o oktawę wyżej; plus podciągnięcia i flageolety)",
        "tr": "Mi2 – Mi6 (gerçek ses • +1 oktav yazılır; bending ve doğuşkanlarla)",
        "uk": "E2 – E6 (реально • у нотах на октаву вище; плюс бенди й флажолети)",
        "ur": "E2 – E6 (بشمول بینڈز اور ہارمونکس)",
        "ar": "E2 – E6 (فعلياً • يُكتب +1 أوكتاف؛ مع ثني الأوتار والتوافقيات)"
      }),
      rangeMidi: variants({de: [40, 88]}),
      tuning: text({
        "de": "E – A – d – g – h – e¹ (oft auch Drop-Tunings)",
        "en": "E – A – D – G – B – E (plus drop tunings)",
        "fr": "Mi – La – Ré – Sol – Si – Mi (et accordages abaissés)",
        "es": "Mi – La – Re – Sol – Si – Mi (y afinaciones bajadas)",
        "it": "Mi – La – Re – Sol – Si – Mi (e accordature ribassate)",
        "nl": "E – A – D – G – B – E (en drop-tunings)",
        "pl": "E – A – d – g – h – e¹ (oraz obniżone stroje)",
        "tr": "Mi – La – Re – Sol – Si – Mi (ve düşürülmüş akortlar)",
        "uk": "E – A – D – G – B – E (та понижені строї)",
        "ur": "E – A – D – G – B – E (اور ڈراپ ٹیوننگز)",
        "ar": "E – A – D – G – B – E (وضبطات منخفضة)"
      }),
      role: text({
        "de": "Funk-Riffs, Clean-Chords, Rock-Riffs & singende Leads",
        "en": "Funk riffs, chimey cleans, crunch & singing leads",
        "fr": "Riffs funk, arpèges clairs cristallins, crunch & solos chantants",
        "es": "Riffs de funk, arpegios limpios y cristalinos, crunch y solos cantables",
        "it": "Riff funk, arpeggi puliti e cristallini, crunch e assoli cantabili",
        "nl": "Funk-riffs, sprankelende cleans, crunch & zingende solo's",
        "pl": "Funkowe riffy, krystaliczny clean, crunch i śpiewne solówki",
        "tr": "Funk riff'leri, kristal temiz arpejler, crunch ve şarkısal sololar",
        "uk": "Фанкові рифи, кришталевий клін, рок-рифи й співучі соло",
        "ur": "فنک رفس، صاف کلین کارڈز، راک رفس اور گاتی لیڈز",
        "ar": "ريفات الفانك، التآلفات الصافية، ريفات الروك والصولوهات الغنائية"
      }),
      earTip: text({
        "de": "Clean perlt sie glasklar und direkt; mit Overdrive/Verzerrung verdichten Obertöne den Ton zu tragenden Rock-Riffs.",
        "en": "Clean, it chimes crystal-clear and direct; with overdrive or distortion, dense harmonics turn notes into singing rock riffs.",
        "fr": "En son clair, elle perle avec une netteté cristalline ; en overdrive/saturation, ses harmoniques denses portent les riffs rock.",
        "es": "En limpio suena cristalina y directa; con overdrive o distorsión, los armónicos condensan el tono en potentes riffs de rock.",
        "it": "Pulita risuona cristallina e diretta; con overdrive o distorsione gli armonici si addensano in riff rock sostenuti.",
        "nl": "Clean klinkt hij kristalhelder en direct; met overdrive of distortion verdichten de boventonen het geluid tot zingende rock-riffs.",
        "pl": "Na kanale clean perli się krystalicznie i bezpośrednio; z przesterem alikwoty zagęszczają dźwięk w nośne riffy rockowe.",
        "tr": "Clean tonda cam gibi berrak ve doğrudandır; overdrive/distortion ile doğuşkanlar yoğunlaşıp güçlü rock riff'lerine dönüşür.",
        "uk": "У чистому звуці вона переливається кришталево й прозоро; з овердрайвом обертони згущуються в щільний роковий риф.",
        "ur": "کلین ٹون میں شیشے کی طرح شفاف اور براہِ راست؛ اوور ڈرائیو کے ساتھ اوورٹونز گاڑھے ہو کر طاقتور راک رفس بن جاتے ہیں۔",
        "ar": "في الصوت الصافي (Clean) يتلألأ بوضوح بلوري مباشر؛ ومع Overdrive تتكاثف التوافقيات إلى ريفات روك ممتدة."
      }),
      desc: text({
        "de": "Eine Massivholz-E-Gitarre besitzt fast keinen akustischen Resonanzkörper: Magnetische Spulen (<em>Pickups</em>) wandeln die Saitenschwingung in Wechselstrom um. <strong>Single Coils</strong> (Strat/Tele) klingen klar, perlend und knackig; doppelspulige <strong>Humbucker</strong> (Les Paul) unterdrücken Brummen und liefern fette, cremige Mitten. Erst Verstärker, Overdrive/Verzerrung und Effekte machen den Ton komplett.",
        "en": "A solid-body electric guitar makes almost no acoustic room sound on its own: wire coils (<em>pickups</em>) translate vibrating steel strings into electric current. <strong>Single coils</strong> (Strat/Tele) sound snappy and glassy; twin-coil <strong>humbuckers</strong> (Les Paul) kill hum and pump thick creamy mids — brought to life by amps, overdrive, and effects.",
        "fr": "Une guitare électrique à corps plein produit très peu de son acoustique seule : des bobinages (<em>micros</em>) captent la vibration des cordes d’acier en signal électrique. Les <strong>simples bobinages</strong> (Strat/Tele) sonnent claquants et cristallins ; les <strong>humbuckers</strong> à double bobinage suppriment le souffle et délivrent des médiums crémeux — sculptés ensuite par l’ampli, la saturation et les effets.",
        "es": "Una guitarra eléctrica de cuerpo macizo produce muy poco sonido acústico por sí sola: unas bobinas (<em>pastillas</em>) captan la vibración de las cuerdas de acero como señal eléctrica. Las <strong>pastillas de bobina simple</strong> (Strat/Tele) suenan restallantes y cristalinas; los <strong>humbuckers</strong> de doble bobina eliminan el zumbido y entregan medios cremosos, completados por el amplificador, el overdrive y los efectos.",
        "it": "Una chitarra elettrica solid-body produce pochissimo volume acustico da sola: delle bobine (<em>pickup</em>) captano la vibrazione delle corde d’acciaio trasformandola in segnale elettrico. I <strong>pickup single-coil</strong> (Strat/Tele) suonano schioccanti e cristallini; gli <strong>humbucker</strong> a doppia bobina eliminano il ronzio e offrono medi cremosi, plasmati poi da amplificatore valvolare, saturazione, delay e riverbero.",
        "nl": "Een massieve elektrische gitaar maakt van zichzelf nauwelijks akoestisch geluid: magnetische spoelen (<em>pickups</em>) zetten de trilling van de stalen snaren om in elektrische stroom. <strong>Single coils</strong> (Strat/Tele) klinken helder, scherp en glasachtig; dubbelspoels <strong>humbuckers</strong> (Les Paul) onderdrukken brom en leveren dikke, romige middentonen — en pas met versterkers, overdrive en effecten komt de klank echt tot leven.",
        "pl": "Elektryczna deska bez podłączenia ledwo szepcze w pokoju: cewki z magnesami (<em>przetworniki</em>) zamieniają ruch stalowej struny w sygnał elektryczny. <strong>Single-coile</strong> (Strat/Tele) dźwięczą szklisto i klarownie; podwójne <strong>humbuckery</strong> (Les Paul) tłumią brum i dają kremowy środek — rozkwitając przez lampowy wzmacniacz, overdrive, delay i reverb.",
        "tr": "Masif gövdeli bir elektro gitar tek başına çok az akustik ses çıkarır: bobinler (<em>manyetikler / pickup</em>) çelik tellerin titreşimini elektrik sinyaline dönüştürür. <strong>Single-coil</strong> manyetikler (Strat/Tele) parlak ve keskindir; çift bobinli <strong>humbucker</strong>'lar dip gürültüsünü kesip kremsi orta frekanslar verir — ardından lambalı amfi, overdrive, delay ve reverb ile şekillenir.",
        "uk": "Цільнокорпусна електрогітара сама по собі майже не звучить у кімнаті: котушки дроту (<em>звукознімачі</em>) перетворюють коливання сталевих струн на електричний струм. <strong>Сингли</strong> (Strat/Tele) звучать прозоро й дзвінко; двійні <strong>хамбакери</strong> (Les Paul) прибирають фон і дають кремову середину — оживаючи крізь ламповий підсилювач, овердрайв, ділей і ревер.",
        "ur": "ٹھوس لکڑی کا الیکٹرک گٹار خود سے کمرے میں کم آواز بناتا ہے: <em>پک اپس</em> کی کوائلز تار کی تھرتھراہٹ کو بجلی میں بدلتی ہیں۔ <strong>سنگل کوائل</strong> شیشے جیسا تیز اور <strong>ہمبکر</strong> موٹی گرمائش دیتا ہے — جسے ٹیوب ایمپ، اوور ڈرائیو، ڈیلے اور ریورب زندہ کر دیتے ہیں۔",
        "ar": "لا يكاد الجيتار الكهربائي ذو الجسم المصمت يصدر صوتاً أكوستيكياً بمفرده: إذ تحوّل الملفات (<em>اللاقطات / Pickups</em>) اهتزاز الأوتار الفولاذية إلى إشارة كهربائية. تمنح لاقطات <strong>Single-Coil</strong> صوتاً لامعاً وحاداً، بينما تلغي لاقطات <strong>Humbucker</strong> المزدوجة الطنين وتضخ وسطاً كريمياً دسماً — ثم يُشكَّل الصوت عبر المضخم والتشويه (Overdrive) والمؤثرات."
      }),
      demos: [
        {
          label: text({
            "de": "E-Gitarre Clean (Quart-Voicing)",
            "en": "Electric Guitar Clean (Quartal Voicing)",
            "fr": "Guitare électrique Clean (Voicing en quartes)",
            "es": "Guitarra eléctrica limpia (voicing por cuartas)",
            "it": "Chitarra elettrica pulita (voicing per quarte)",
            "nl": "Elektrische gitaar clean (kwart-voicing)",
            "pl": "Gitara elektryczna clean (akord kwartowy)",
            "tr": "Elektro gitar clean (dörtlü akor)",
            "uk": "Електрогітара Clean (квартовий войсинг)",
            "ur": "الیکٹرک گٹار کلین (فورتھ وائسنگ)",
            "ar": "جيتار كهربائي Clean (تآلف رابعات)"
          }),
          style: "eguitar-clean",
          notes: "A2,D3,G3,C4,E4",
          dur: 1.35,
          step: 120,
          articulation: "arpeggio"
        },
        {
          label: text({
            "de": "E-Gitarre Overdrive (Rock-Riff)",
            "en": "Electric Guitar Overdrive (Rock Riff)",
            "fr": "Guitare électrique Overdrive (Riff rock)",
            "es": "Guitarra eléctrica overdrive (riff de rock)",
            "it": "Chitarra elettrica overdrive (riff rock)",
            "nl": "Elektrische gitaar overdrive (rock-riff)",
            "pl": "Gitara elektryczna overdrive (riff rockowy)",
            "tr": "Elektro gitar overdrive (rock riff)",
            "uk": "Електрогітара Overdrive (рок-риф)",
            "ur": "الیکٹرک گٹار اوور ڈرائیو (راک رف)",
            "ar": "جيتار كهربائي Overdrive (ريف روك)"
          }),
          style: "eguitar-overdrive",
          notes: "E2,G2,A2,E2,G2,B2,A2",
          dur: 0.55,
          step: 220,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "E-Bass (4-, 5-Saiter & Fretless)",
        "en": "Electric Bass (4-, 5-String & Fretless)",
        "fr": "Basse électrique (4, 5 cordes & Fretless)",
        "es": "Bajo eléctrico (4, 5 cuerdas & fretless)",
        "it": "Basso elettrico (4, 5 corde & fretless)",
        "nl": "Elektrische bas (4-, 5-snarig & fretless)",
        "pl": "Gitara basowa (4-, 5-strunowa i bezprogowa)",
        "tr": "Bas gitar (4, 5 telli & perdesiz)",
        "uk": "Бас-гітара (4-, 5-струнна й безладова)",
        "ur": "الیکٹرک باس (4، 5 تار اور فریٹ لیس)",
        "ar": "جيتار الباص (4 و5 أوتار وعديم الدساتين)"
      }),
      icon: variants({de: "inst-electric-bass"}),
      tag: text({
        "de": "Verbindung von Kick & Harmonie",
        "en": "Bridge Between Kick & Harmony",
        "fr": "Le lien entre grosse caisse & harmonie",
        "es": "El vínculo entre bombo & armonía",
        "it": "Il legame tra grancassa & armonia",
        "nl": "Schakel tussen kick & harmonie",
        "pl": "Pomost między stopą a harmonią",
        "tr": "Bas davul ile armoni arasındaki bağ",
        "uk": "Міст між бочкою та гармонією",
        "ur": "کِک اور ہارمونی کے بیچ پل",
        "ar": "الرابط بين الكيك والهارموني"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "E₁ (oder H₂ beim 5-Saiter) – g¹ (klingend • notiert +1 Oktave)",
        "en": "E1 (or B0 on 5-string) – G4 (sounding • written +1 octave)",
        "fr": "Mi1 (ou Si0 en 5 cordes) – Sol4 (en son réel • écrite +1 octave)",
        "es": "Mi1 (o Si0 con 5 cuerdas) – Sol4 (en sonido real • escrito +1 octava)",
        "it": "Mi1 (o Si0 sul 5 corde) – Sol4 (in suono reale • scritto +1 ottava)",
        "nl": "E1 (of B0 op 5-snarig) – G4 (klinkend • genoteerd +1 octaaf)",
        "pl": "E₁ (lub H₂ w 5-strunowej) – g¹ (realnie • w nutach o oktawę wyżej)",
        "tr": "Mi1 (5 tellide Si0) – Sol4 (gerçek ses • +1 oktav yazılır)",
        "uk": "E1 (або B0 на 5-струнній) – G4 (реально • у нотах на октаву вище)",
        "ur": "E1 (یا B0) – G4",
        "ar": "E1 (أو B0 في ذي 5 أوتار) – G4 (فعلياً • يُكتب +1 أوكتاف)"
      }),
      rangeMidi: variants({de: [28, 67]}),
      tuning: text({
        "de": "E₁ – A₁ – D – G",
        "en": "E1 – A1 – D2 – G2",
        "fr": "Mi1 – La1 – Ré2 – Sol2",
        "es": "Mi1 – La1 – Re2 – Sol2",
        "it": "Mi1 – La1 – Re2 – Sol2",
        "nl": "E1 – A1 – D2 – G2",
        "pl": "E₁ – A₁ – D – G",
        "tr": "Mi1 – La1 – Re2 – Sol2",
        "uk": "E1 – A1 – D2 – G2",
        "ur": "E1 – A1 – D2 – G2",
        "ar": "E1 – A1 – D2 – G2"
      }),
      role: text({
        "de": "Groove-Anker mit Schlagzeug, Fundament aller Bandstile",
        "en": "Groove anchor with drums, harmonic bottom across styles",
        "fr": "Assise du groove avec la batterie, fondation harmonique universelle",
        "es": "Base del groove junto a la batería, fundamento armónico universal",
        "it": "Base del groove insieme alla batteria, fondamento armonico universale",
        "nl": "Groove-anker met drums, harmonisch fundament in alle stijlen",
        "pl": "Fundament groovu z perkusją, wsparcie basu w każdym gatunku",
        "tr": "Bateriyle groove temeli, evrensel armonik dayanak",
        "uk": "Основа ґруву з ударними, гармонійний низ у всіх жанрах",
        "ur": "ڈرمز کے ساتھ گروو لنگر اور ہارمونک بنیاد",
        "ar": "أساس الإيقاع مع الدرامز والركيزة الهارمونية الشاملة"
      }),
      earTip: text({
        "de": "Fester, definierter Tiefen-Anschlag eine Oktave unter der Gitarre – verknüpft Rhythmus und Akkord-Grundtöne.",
        "en": "Firm, defined low attack one octave beneath the guitar — fusing rhythm and chord roots into one anchor.",
        "fr": "Attaque grave ferme et bien définie une octave sous la guitare — relie rythme et fondamentales d’accords.",
        "es": "Ataque grave firme y definido una octava por debajo de la guitarra: enlaza el ritmo con las fundamentales de los acordes.",
        "it": "Attacco grave saldo e definito un’ottava sotto la chitarra: unisce il ritmo alle fondamentali degli accordi.",
        "nl": "Stevige, gedefinieerde lage aanzet een octaaf onder de gitaar — verbindt ritme en akkoordgrondtonen tot één anker.",
        "pl": "Zwarty, klarowny atak oktawę pod gitarą — łączy rytm z prymami akordów.",
        "tr": "Gitarın bir oktav altında sağlam, net pes vuruş — ritimle akor kök seslerini birbirine bağlar.",
        "uk": "Щільна, чітка низька атака на октаву нижче за гітару — пов’язує ритм із басовими тонами акордів.",
        "ur": "گٹار سے ایک آکٹیو نیچے مضبوط اور واضح گہری ضرب — تال اور کارڈ کے بنیادی سُروں کو آپس میں باندھتا ہے۔",
        "ar": "نقرة جهيرة ثابتة ومحددة أخفض بأوكتاف من الجيتار — تربط الإيقاع بجذور التآلفات."
      }),
      desc: text({
        "de": "Akustisch eine Oktave tiefer als die Gitarre und identisch mit dem Kontrabass gestimmt – jedoch mit Bünden für exakte Intonation. Gespielt wird mit den Fingern (warm, rund), dem Plektrum (knackig mit starkem Attack im Rock/Punk) oder per <strong>Slap & Pop</strong> (Daumenschlag + Angerissenes für Funk). Der <em>Fretless-Bass</em> verzichtet auf Bünde und ermöglicht singendes Vibrato.",
        "en": "Pitched an octave beneath guitar and tuned like an upright bass — yet fitted with frets for dead-on intonation. Finger-plucked it glows round and fat; picked it bites cleanly through rock mixes; <strong>slap &amp; pop</strong> (thumb thump + plucked snap) ignites funk; and <em>fretless bass</em> glides with liquid vocal vibrato.",
        "fr": "Accordée une octave sous la guitare comme une contrebasse, mais frettée pour une justesse immédiate. Jouée aux doigts elle est ronde et profonde ; au médiator elle perce les mix rock ; en <strong>slap &amp; pop</strong> (pouce frappé + corde tirée) elle électrise le funk ; et sans frettes (<em>fretless</em>), elle glisse avec un vibrato vocal liquide.",
        "es": "Afinado una octava por debajo de la guitarra, como un contrabajo, pero con trastes para una afinación inmediata. Tocado con los dedos es redondo y profundo; con púa atraviesa las mezclas de rock; en <strong>slap &amp; pop</strong> (pulgar que golpea + cuerda que se tira) electriza el funk; y sin trastes (<em>fretless</em>) se desliza con un vibrato vocal líquido.",
        "it": "Accordato un’ottava sotto la chitarra, come un contrabbasso, ma dotato di tasti per un’intonazione immediata. Suonato con le dita è rotondo e profondo; col plettro attraversa i mix rock; in <strong>slap &amp; pop</strong> (pollice che percuote + corda strappata) elettrizza il funk; senza tasti (<em>fretless</em>) scivola con un vibrato vocale liquido.",
        "nl": "Een octaaf lager dan de gitaar en net zo gestemd als de contrabas — maar dan met frets voor zuivere intonatie. Met de vingers getokkeld klinkt hij rond en vet; met plectrum snijdt hij strak door rockmixen; <strong>slap &amp; pop</strong> (duimslag + aangetrokken snaar) brengt funk tot leven; en de <em>fretless bas</em> glijdt met een zangerig vibrato.",
        "pl": "Strojona identycznie jak kontrabas i o oktawę niżej od gitary, lecz progi gwarantują precyzyjną intonację. Palcami brzmi tłusto i okrągło; kostką przebija rockowy miks; <strong>slap &amp; pop</strong> (kciuk + szarpnięcie) rozpala funk, a bas <em>bezprogowy (fretless)</em> śpiewa płynnym wokalnym vibrato.",
        "tr": "Kontrbas gibi gitarın bir oktav pesinden akortlanır ama anında temiz entonasyon için perdelidir. Parmakla çalındığında yuvarlak ve derin; penayla rock mikslerini yarar; <strong>slap &amp; pop</strong> (başparmak vuruşu + tel çekişi) ile funk'ı ateşler; perdesiz (<em>fretless</em>) halde akışkan, vokal benzeri bir vibratoyla kayar.",
        "uk": "Звучить на октаву нижче за гітару і має стрій контрабаса, але лади забезпечують миттєву точну інтонацію. Пальцями звучить тепло й об’ємно; медіатором пробиває роковий мікс; <strong>слеп і поп</strong> (удар великого пальця + клацання струни) запалює фанк, а <em>безладовий (fretless)</em> бас співає текучим вокальним вібрато.",
        "ur": "گٹار سے ایک آکٹیو نیچے اور ڈبل باس کی طرح ٹیون — مگر درست پِچ کے لیے فریٹس کے ساتھ۔ انگلیوں سے گرم و موٹا، پِک سے راک میں کٹیلا، اور <strong>سلیپ اینڈ پاپ</strong> فنک میں جان بھر دیتا ہے۔",
        "ar": "يُضبط أخفض بأوكتاف من الجيتار تماماً كالكونتراباص، لكنه مزود بدساتين لضبط فوري دقيق. بالعزف بالأصابع يكون مستديراً وعميقاً، وبالريشة يخترق ميكسات الروك، وبأسلوب <strong>Slap &amp; Pop</strong> يشعل الفانك، وفي النسخة عديمة الدساتين (<em>Fretless</em>) ينزلق بفيبراتو سائل شبيه بالصوت البشري."
      }),
      demos: [
        {
          label: text({
            "de": "E-Bass-Groove (Oktave & Quinte)",
            "en": "Electric Bass Groove (Octave & 5th)",
            "fr": "Groove de basse électrique (Octave & Quinte)",
            "es": "Groove de bajo eléctrico (octava & quinta)",
            "it": "Groove di basso elettrico (ottava & quinta)",
            "nl": "Elektrische basgroove (octaaf & kwint)",
            "pl": "Groove basu elektrycznego (oktawa i kwinta)",
            "tr": "Bas gitar groove'u (oktav & beşli)",
            "uk": "Ґрув бас-гітари (октава і квінта)",
            "ur": "الیکٹرک باس گروو (آکٹیو اور ففتھ)",
            "ar": "إيقاع جيتار باص (أوكتاف وخامسة)"
          }),
          style: "ebass",
          notes: "E1,E1,G1,A1,B1,E2",
          dur: 0.65,
          step: 260,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Konzertharfe (Doppelpedalharfe)",
        "en": "Concert Harp (Double-Action Pedal Harp)",
        "fr": "Harpe de concert (Harpe à double mouvement)",
        "es": "Arpa de concierto (arpa de doble pedal)",
        "it": "Arpa da concerto (arpa a doppia azione)",
        "nl": "Concertharp (dubbelpedaalharp)",
        "pl": "Harfa koncertowa (dwupedałowa)",
        "tr": "Konser arpı (çift pedallı arp)",
        "uk": "Концертна арфа (подвійна педальна)",
        "ur": "کنسرٹ ہارپ (ڈبل ایکشن پیڈل ہارپ)",
        "ar": "الهارب الكونسرتي (ذو الدواسات المزدوجة)"
      }),
      icon: variants({de: "inst-harp"}),
      tag: text({
        "de": "47 Saiten & 7 Doppelpedale",
        "en": "47 Strings & 7 Double Pedals",
        "fr": "47 cordes & 7 pédales doubles",
        "es": "47 cuerdas & 7 pedales dobles",
        "it": "47 corde & 7 pedali doppi",
        "nl": "47 snaren & 7 dubbelpedalen",
        "pl": "47 strun i 7 podwójnych pedałów",
        "tr": "47 tel & 7 çift pedal",
        "uk": "47 струн і 7 подвійних педалей",
        "ur": "47 تار اور 7 ڈبل پیڈلز",
        "ar": "47 وتراً و7 دواسات مزدوجة"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "Ces₁ – ges⁴ (über 6,5 Oktaven)",
        "en": "Cb1 – Gb7 (over 6.5 octaves)",
        "fr": "Do♭1 – Sol♭7 (plus de 6,5 octaves)",
        "es": "Do♭1 – Sol♭7 (más de 6,5 octavas)",
        "it": "Do♭1 – Sol♭7 (oltre 6,5 ottave)",
        "nl": "Ces1 – Ges7 (ruim 6,5 octaven)",
        "pl": "Ces₁ – ges⁴ (ponad 6,5 oktawy)",
        "tr": "Do♭1 – Sol♭7 (6,5 oktavdan fazla)",
        "uk": "Cb1 – Gb7 (понад 6,5 октави)",
        "ur": "Cb1 – Gb7 (6.5 آکٹیو سے زائد)",
        "ar": "Cb1 – Gb7 (أكثر من 6.5 أوكتاف)"
      }),
      rangeMidi: variants({de: [23, 102]}),
      tuning: text({
        "de": "Diatonisch (rot = C, blau/schwarz = F)",
        "en": "Diatonic (red = C, blue/black = F)",
        "fr": "Diatonique (rouge = Do, bleu/noir = Fa)",
        "es": "Diatónica (rojo = Do, azul/negro = Fa)",
        "it": "Diatonica (rosso = Do, blu/nero = Fa)",
        "nl": "Diatonisch (rood = C, blauw/zwart = F)",
        "pl": "Diatoniczna (czerwone = C, niebieskie/czarne = F)",
        "tr": "Diyatonik (kırmızı = Do, mavi/siyah = Fa)",
        "uk": "Діатонічний стрій (червоні = C, сині/чорні = F)",
        "ur": "ڈایاٹونک (لال = C، نیلا/کالا = F)",
        "ar": "سلم دياتوني (أحمر = C، أزرق/أسود = F)"
      }),
      role: text({
        "de": "Schimmernde Glissandi, Arpeggien & Orchester-Glanz",
        "en": "Shimmering glissandos, arpeggios & orchestral glow",
        "fr": "Glissandos lumineux, arpèges & éclat orchestral",
        "es": "Glisandos luminosos, arpegios y brillo orquestal",
        "it": "Glissandi scintillanti, arpeggi e splendore orchestrale",
        "nl": "Glinsterende glissando's, arpeggio's & orkestrale glans",
        "pl": "Lśniące glissanda, arpeggia i orkiestrowy blask",
        "tr": "Parıltılı glissandolar, arpejler ve orkestral ışıltı",
        "uk": "Сяючі глісандо, арпеджіо та оркестровий блиск",
        "ur": "چمکتے گلسانڈو، آرپیجیو اور آرکسٹرا کی چمک",
        "ar": "غليساندو متلألئ، أربيجات وبريق أوركسترالي"
      }),
      earTip: text({
        "de": "Schwereloses, glockig-fließendes Perlen mit langem Nachklang – unvergleichlich bei schnellen Harfen-Glissandi.",
        "en": "Weightless, bell-like flowing ripple with a long ring — unmistakable in sweeping harp glissandos.",
        "fr": "Ruissellement cristallin et léger à longue résonance — inimitable lors des grands glissandos de harpe.",
        "es": "Cascada etérea y acampanada con larga resonancia, inconfundible en los rápidos glisandos de arpa.",
        "it": "Scintillio leggero, scorrevole e campanellato con lunga risonanza, inconfondibile nei rapidi glissandi.",
        "nl": "Gewichtloos, klokachtig vloeiend parelen met een lange naklank — onmiskenbaar bij snelle harpglissando's.",
        "pl": "Nieważkie, dzwoneczkowe perlenie z długim wybrzmieniem — niepowtarzalne w szybkich glissandach harfowych.",
        "tr": "Uzun tınlayan, ağırlıksız ve çansı inci gibi akış — hızlı arp glissandolarında benzersiz.",
        "uk": "Невагомі, дзвіночково-плинні переливи з довгим післязвучанням — ні з чим не сплутати у стрімких глісандо.",
        "ur": "بے وزن، گھنٹی جیسی بہتی ہوئی جھنکار اور طویل گونج — تیز ہارپ گلسانڈو میں فوراً پہچانا جاتا ہے۔",
        "ar": "تدفق خفيف كالأجراس برنين طويل — لا مثيل له عند انزلاق الأصابع في غليساندو الهارب السريع."
      }),
      desc: text({
        "de": "Jede der 47 Saiten einer Konzertharfe hat ihre eigene diatonische Tonstufe. Sieben Fußpedale mit je drei Einraststufen (♭, ♮, ♯) stimmen alle Oktaven eines Stammtons blitzschnell mechanisch um. So kann die Harfe sogar über alle Saiten hinweg ein schillerndes Glissando in exakt einem einzigen Akkord spielen.",
        "en": "Each of a concert harp’s 47 strings corresponds to one diatonic scale degree. Seven foot pedals with three notches each (♭, ♮, ♯) instantly retune every octave of a letter name mechanically — allowing a shimmering glissando across every string in one single chord.",
        "fr": "Chacune des 47 cordes d’une harpe de concert porte son propre degré diatonique. Sept pédales à trois crans (♭, ♮, ♯) changent instantanément l’altération d’une note sur toutes les octaves, permettant un glissando chatoyant sur toutes les cordes dans un seul accord.",
        "es": "Cada una de las 47 cuerdas del arpa de concierto corresponde a un grado diatónico. Siete pedales con tres posiciones (♭, ♮, ♯) cambian al instante todas las octavas de una nota, permitiendo un glisando centelleante por todas las cuerdas dentro de un único acorde.",
        "it": "Ciascuna delle 47 corde di un’arpa da concerto ha la propria nota diatonica. Sette pedali a tre tacche (♭, ♮, ♯) cambiano all’istante l’intonazione di tutte le ottave di una nota, permettendo persino di spazzolare tutte le corde in un glissando costruito su un unico accordo.",
        "nl": "Elke van de 47 snaren van een concertharp hoort bij één diatonische toonladdertrap. Zeven voetpedalen met elk drie standen (♭, ♮, ♯) stemmen alle octaven van een stamtoon razendsnel mechanisch om — zo kan de harp zelfs een glinsterend glissando over alle snaren heen in één enkel akkoord spelen.",
        "pl": "Każda z 47 strun harfy koncertowej odpowiada własnemu stopniowi diatonicznemu. Siedem pedałów nożnych o trzech położeniach (♭, ♮, ♯) błyskawicznie przestraja wszystkie oktawy danego dźwięku, dzięki czemu harfa może zagrać olśniewające glissando w obrębie jednego akordu.",
        "tr": "Konser arpının 47 telinden her biri kendi diyatonik notasını taşır. Her biri üç konumlu (♭, ♮, ♯) yedi ayak pedalı aynı nota adının tüm oktavlarını anında yeniden akortlar; böylece arp tüm teller boyunca tek bir akor içinde parıltılı glissando çalabilir.",
        "uk": "Кожна з 47 струн концертної арфи відповідає власному діатонічному ступеню. Сім педалей із трьома фіксаціями (♭, ♮, ♯) миттєво перестроюють усі октави однойменної ноти. Завдяки цьому арфа здатна провести осяйне глісандо через усі струни в межах одного акорду.",
        "ur": "کنسرٹ ہارپ کے 47 تاروں میں سے ہر تار کا اپنا الگ ڈایاٹونک درجہ ہوتا ہے۔ سات پیڈلز (♭، ♮، ♯ کی تین پوزیشنز کے ساتھ) کسی بھی سُر کے تمام آکٹیو لمحہ بھر میں بدل دیتے ہیں، چنانچہ ہارپ ایک ہی کارڈ میں تمام تاروں پر چمکتا گلسانڈو بجا سکتا ہے۔",
        "ar": "يحمل كل وتر من أوتار الهارب الـ 47 درجة سلمية دياتونية خاصة. وتغيّر سبع دواسات قدم ذات ثلاث وضعيات (♭، ♮، ♯) ضبط جميع أوكتافات النغمة نفسها في لحظة، مما يسمح بعزف غليساندو متلألئ عبر كل الأوتار ضمن تآلف واحد محدد."
      }),
      demos: [
        {
          label: text({
            "de": "Harfen-Glissando (Pentatonik)",
            "en": "Harp Glissando (Pentatonic)",
            "fr": "Glissando de harpe (Pentatonique)",
            "es": "Glisando de arpa (pentatónica)",
            "it": "Glissando d’arpa (pentatonico)",
            "nl": "Harpglissando (pentatonisch)",
            "pl": "Glissando harfy (pentatonika)",
            "tr": "Arp glissandosu (pentatonik)",
            "uk": "Глісандо арфи (пентатоніка)",
            "ur": "ہارپ گلسانڈو (پینٹاٹونک)",
            "ar": "غليساندو الهارب (سلم خماسي)"
          }),
          style: "harp",
          notes: "C3,D3,E3,G3,A3,C4,D4,E4,G4",
          dur: 1.15,
          step: 115,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "Ukulele, Mandoline & Banjo",
        "en": "Ukulele, Mandolin & Banjo",
        "fr": "Ukulélé, Mandoline & Banjo",
        "es": "Ukelele, mandolina & banjo",
        "it": "Ukulele, mandolino & banjo",
        "nl": "Ukelele, mandoline & banjo",
        "pl": "Ukulele, mandolina i banjo",
        "tr": "Ukulele, mandolin & banjo",
        "uk": "Укулеле, мандоліна й банджо",
        "ur": "یوکولیلے، مینڈولن اور بینجو",
        "ar": "اليوكوليلي والماندولين والبانجو"
      }),
      icon: variants({de: "inst-banjo"}),
      tag: text({
        "de": "Kompakte Folk- & Acoustic-Farben",
        "en": "Compact Folk & Acoustic Colors",
        "fr": "Couleurs folk & acoustiques compactes",
        "es": "Colores folk & acústicos compactos",
        "it": "Colori folk & acustici compatti",
        "nl": "Compacte folk- & akoestische klankkleuren",
        "pl": "Kompaktowe barwy folkowe i akustyczne",
        "tr": "Kompakt folk & akustik renkler",
        "uk": "Компактні фолк- та акустичні барви",
        "ur": "مختصر لوک اور ایکوسٹک رنگ",
        "ar": "ألوان فولكلورية وأكوستيكية مدمجة"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "d – a³ (Banjo ab d, Mandoline ab g, Ukulele ab c¹)",
        "en": "D3 – A6 (banjo from D3, mandolin from G3, ukulele from C4)",
        "fr": "Ré3 – La6 (banjo dès Ré3, mandoline dès Sol3, ukulélé dès Do4)",
        "es": "Re3 – La6 (banjo desde Re3, mandolina desde Sol3, ukelele desde Do4)",
        "it": "Re3 – La6 (banjo da Re3, mandolino da Sol3, ukulele da Do4)",
        "nl": "D3 – A6 (banjo vanaf D3, mandoline vanaf G3, ukelele vanaf C4)",
        "pl": "d – a³ (banjo od d, mandolina od g, ukulele od c¹)",
        "tr": "Re3 – La6 (banjo Re3'ten, mandolin Sol3'ten, ukulele Do4'ten)",
        "uk": "D3 – A6 (банджо від D3, мандоліна від G3, укулеле від C4)",
        "ur": "D3 – A6 (بینجو D3 سے، مینڈولن G3 سے، یوکولیلے C4 سے)",
        "ar": "D3 – A6 (البانجو من D3، المندولين من G3، اليوكوليلي من C4)"
      }),
      rangeMidi: variants({de: [50, 93]}),
      tuning: text({
        "de": "Ukulele: g¹–c¹–e¹–a¹ • Mandoline: wie Violine",
        "en": "Ukulele: G4–C4–E4–A4 • Mandolin: same as violin",
        "fr": "Ukulélé : Sol4–Do4–Mi4–La4 • Mandoline : comme le violon",
        "es": "Ukelele: Sol4–Do4–Mi4–La4 • mandolina: como el violín",
        "it": "Ukulele: Sol4–Do4–Mi4–La4 • Mandolino: come il violino",
        "nl": "Ukelele: G4–C4–E4–A4 • Mandoline: zelfde als viool",
        "pl": "Ukulele: g¹–c¹–e¹–a¹ • Mandolina: jak skrzypce",
        "tr": "Ukulele: Sol4–Do4–Mi4–La4 • Mandolin: kemanla aynı",
        "uk": "Укулеле: G4–C4–E4–A4 • Мандоліна: як скрипка",
        "ur": "یوکولیلے: G4–C4–E4–A4 • مینڈولن: وائلن کی طرح",
        "ar": "اليوكوليلي: G4–C4–E4–A4 • الماندولين: كالكمان"
      }),
      role: text({
        "de": "Sonnige Begleitung, Bluegrass, Folk & Indie-Pop",
        "en": "Sunny accompaniment, bluegrass, folk & indie pop",
        "fr": "Accompagnement ensoleillé, bluegrass, folk & indie pop",
        "es": "Acompañamiento soleado, bluegrass, folk e indie pop",
        "it": "Accompagnamenti solari, bluegrass, folk e indie pop",
        "nl": "Zonnige begeleiding, bluegrass, folk & indiepop",
        "pl": "Słoneczny akompaniament, bluegrass, folk i indie pop",
        "tr": "Güneşli eşlikler, bluegrass, folk ve indie pop",
        "uk": "Сонячний акомпанемент, блюграс, фолк та інді-поп",
        "ur": "خوشگوار سنگت، بلو گراس، لوک اور انڈی پاپ",
        "ar": "مرافقة مشرقة، البلوغراس، الفولك والإندي بوب"
      }),
      earTip: text({
        "de": "Ukulele leicht, hoch und sonnig; Mandoline silbrig mit doppelchörigem Tremolo; Banjo scharf-perkussiv dank Trommelfell.",
        "en": "Ukulele is light, high, and breezy; mandolin shimmers with double-course tremolo; banjo snaps brightly off its drumhead.",
        "fr": "Ukulélé léger, aigu et solaire ; mandoline argentée au trémolo à cordes doubles ; banjo claquant grâce à sa peau tendue.",
        "es": "Ukelele ligero, agudo y soleado; mandolina plateada con trémolo de cuerdas dobles; banjo agudo y percusivo gracias al parche.",
        "it": "Ukulele leggero, acuto e solare; mandolino argenteo col tremolo su corde doppie; banjo incisivo e percussivo grazie alla pelle tesa.",
        "nl": "De ukelele is licht, hoog en luchtig; de mandoline glinstert met dubbelkorige tremolo; de banjo klinkt fel en percussief dankzij het trommelvel.",
        "pl": "Ukulele lekkie, wysokie i słoneczne; mandolina srebrzysta z podwójnym tremolem; banjo ostre i perkusyjne dzięki membranie bębnowej.",
        "tr": "Ukulele hafif, tiz ve neşeli; mandolin çift telli gümüşi tremolosuyla; banjo ise davul derisi sayesinde keskin ve vurmalı.",
        "uk": "Укулеле легке, високе й сонячне; мандоліна срібляста з тремоло подвійних струн; банджо різко-перкусійне завдяки барабанній мембрані.",
        "ur": "یوکولیلے ہلکا، اونچا اور دھوپ جیسا؛ مینڈولن دوہرے تاروں کے ٹریمولو کے ساتھ چاندی جیسا؛ بینجو ڈرم جھلّی کی وجہ سے تیکھا اور پرکسیو۔",
        "ar": "اليوكوليلي خفيف وحاد ومشرق؛ الماندولين فضي بتريمولو الأوتار المزدوجة؛ والبانجو حاد وإيقاعي بفضل جلده المشدود."
      }),
      desc: text({
        "de": "Die hawaiianische <strong>Ukulele</strong> nutzt 4 weiche Nylonsaiten in rückläufiger Stimmung (die oberste Saite ist hoch gestimmt!). Die <strong>Mandoline</strong> hat vier doppelchörige Stahlsaitenpaare wie eine Geige. Beim <strong>Banjo</strong> überträgt der Steg die Schwingung auf ein gespanntes Trommelfell – daher sein extrem direkter, heller Twang.",
        "en": "The Hawaiian <strong>ukulele</strong> uses 4 soft nylon strings in re-entrant tuning (the top string is tuned high!). The <strong>mandolin</strong> pairs four double steel courses tuned like a violin. On a <strong>banjo</strong>, the bridge drives a taut drumhead — giving it that ultra-direct, snappy twang.",
        "fr": "L’<strong>ukulélé</strong> hawaïen utilise 4 douces cordes nylon en accordage rentrant (la corde supérieure est aiguë !). La <strong>mandoline</strong> aligne quatre paires de cordes acier accordées comme un violon. Sur le <strong>banjo</strong>, le chevalet transmet la vibration à une peau de tambour tendue — d’où son twang vif et percutant.",
        "es": "El <strong>ukelele</strong> hawaiano usa 4 suaves cuerdas de nailon en afinación reentrante (¡la cuerda superior está afinada aguda!). La <strong>mandolina</strong> lleva cuatro pares dobles de acero afinados como un violín. En el <strong>banjo</strong>, el puente transmite la vibración a un parche tenso: de ahí su twang tan directo y brillante.",
        "it": "L’<strong>ukulele</strong> hawaiano monta 4 morbide corde di nylon con accordatura rientrante (la corda superiore è acuta!). Il <strong>mandolino</strong> ha quattro coppie di corde d’acciaio accordate come il violino. Nel <strong>banjo</strong> il ponticello poggia su una membrana da tamburo, generando il suo «twang» brillante e immediato.",
        "nl": "De Hawaïaanse <strong>ukelele</strong> gebruikt 4 zachte nylonsnaren in een terugkerende stemming (de bovenste snaar is hoog gestemd!). De <strong>mandoline</strong> heeft vier dubbele stalen snarenkoren, gestemd als een viool. Bij een <strong>banjo</strong> brengt de kam de trilling over op een strakgespannen trommelvel — vandaar die uiterst directe, heldere twang.",
        "pl": "Hawajskie <strong>ukulele</strong> ma 4 miękkie nylonowe struny w stroju re-entrant (górna struna brzmi wysoko!). <strong>Mandolina</strong> używa czterech par stalowych strun strojonych jak skrzypce. W <strong>banjo</strong> mostek przekazuje drgania na naciągniętą membranę, dając ostry, bezpośredni twang.",
        "tr": "Hawaii <strong>ukulele</strong>'si ters akortlu 4 yumuşak naylon tel kullanır (en üst tel tiz akortludur!). <strong>Mandolin</strong> keman gibi akortlu dört çift çelik tele sahiptir. <strong>Banjo</strong>'da köprü titreşimi gergin bir davul derisine iletir — keskin, parlak «twang» tınısı buradan gelir.",
        "uk": "Гавайське <strong>укулеле</strong> має 4 м’які нейлонові струни з високим строєм верхньої струни. <strong>Мандоліна</strong> налічує чотири пари подвійних сталевих струн, як у скрипки. У <strong>банджо</strong> підставка передає коливання на натягнуту барабанну мембрану — звідси його надзвичайно прямий, яскравий твенг.",
        "ur": "ہوائی کا <strong>یوکولیلے</strong> 4 نرم نائلون تار استعمال کرتا ہے جن میں اوپری تار بھی اونچا ٹیون ہوتا ہے۔ <strong>مینڈولن</strong> میں وائلن کی طرح 4 جوڑے اسٹیل تار ہوتے ہیں۔ <strong>بینجو</strong> میں برِج جھلّی پر ٹکا ہوتا ہے — اسی لیے اس میں تیز، روشن کھنک پیدا ہوتی ہے۔",
        "ar": "يعتمد <strong>اليوكوليلي</strong> من هاواي على 4 أوتار نايلون ناعمة بضبط راجع (حيث يُضبط الوتر الأعلى بدرجة حادة!). ويضم <strong>الماندولين</strong> أربعة أزواج من الأوتار الفولاذية كالكمان. أما في <strong>البانجو</strong> فينقل الفرس الاهتزاز إلى جلد طبل مشدود يمنحه رنينه الساطع الحاد."
      }),
      demos: [
        {
          label: text({
            "de": "Ukulele (sonniges Zupfen)",
            "en": "Ukulele (Sunny Pluck)",
            "fr": "Ukulélé (Pincement ensoleillé)",
            "es": "Ukelele (pulsación soleada)",
            "it": "Ukulele (arpeggio solare)",
            "nl": "Ukelele (zonnig tokkelen)",
            "pl": "Ukulele (słoneczne szarpanie)",
            "tr": "Ukulele (güneşli arpej)",
            "uk": "Укулеле (сонячний щипок)",
            "ur": "یوکولیلے (خوشگوار چھیڑ)",
            "ar": "يوكوليلي (نقر مشرق)"
          }),
          style: "ukulele",
          notes: "G4,C4,E4,A4,G4,C5",
          dur: 0.85,
          step: 150,
          articulation: "arpeggio"
        },
        {
          label: text({
            "de": "Banjo (knackiger Twang)",
            "en": "Banjo (Crisp Twang)",
            "fr": "Banjo (Twang incisif)",
            "es": "Banjo (twang incisivo)",
            "it": "Banjo (twang secco)",
            "nl": "Banjo (felle twang)",
            "pl": "Banjo (sprężysty twang)",
            "tr": "Banjo (keskin twang)",
            "uk": "Банджо (пружний твенг)",
            "ur": "بینجو (تیکھی کھنک)",
            "ar": "بانجو (رنين حاد ومباشر)"
          }),
          style: "banjo",
          notes: "G4,D3,G3,B3,D4,B3",
          dur: 0.55,
          step: 155,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "Welt-Zupfinstrumente: Oud, Sitar & Koto",
        "en": "World Plucked Strings: Oud, Sitar & Koto",
        "fr": "Cordes pincées du monde : Oud, Sitar & Koto",
        "es": "Cuerdas pulsadas del mundo: oud, sitar & koto",
        "it": "Strumenti a pizzico del mondo: oud, sitar & koto",
        "nl": "Tokkelinstrumenten uit de wereldmuziek: oud, sitar & koto",
        "pl": "Szarpane instrumenty świata: oud, sitar i koto",
        "tr": "Dünya mızraplıları: Ud, sitar & koto",
        "uk": "Щипкові світу: уд, ситар і кото",
        "ur": "عالمی مضرابی ساز: عود، ستار اور کوتو",
        "ar": "وتريات نقرية عالمية: العود والسيتار والكوتو"
      }),
      icon: variants({de: "inst-oud"}),
      tag: text({
        "de": "Globale Saitentraditionen",
        "en": "Global String Traditions",
        "fr": "Traditions mondiales des cordes",
        "es": "Tradiciones globales de cuerda",
        "it": "Tradizioni globali a corda",
        "nl": "Wereldwijde snaartradities",
        "pl": "Globalne tradycje strunowe",
        "tr": "Küresel telli gelenekler",
        "uk": "Світові струнні традиції",
        "ur": "عالمی تاردار روایات",
        "ar": "تقاليد وترية عالمية"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Ca. D – g² (je nach Kulturkreis)",
        "en": "Approx. D2 – G5 (depending on tradition)",
        "fr": "Env. Ré2 – Sol5 (selon la tradition)",
        "es": "Aprox. Re2 – Sol5 (según la tradición)",
        "it": "Ca. Re2 – Sol5 (a seconda della tradizione)",
        "nl": "Ca. D2 – G5 (afhankelijk van de traditie)",
        "pl": "Ok. D – g² (zależnie od tradycji)",
        "tr": "Yaklaşık Re2 – Sol5 (geleneğe göre)",
        "uk": "Прибл. D2 – G5 (залежно від традиції)",
        "ur": "تقریباً D2 – G5 (روایت کے مطابق)",
        "ar": "نحو D2 – G5 (حسب الثقافة الموسيقية)"
      }),
      rangeMidi: variants({de: [38, 79]}),
      tuning: text({
        "de": "Oud: bundlos (Maqam) • Sitar: Resonanzsaiten",
        "en": "Oud: fretless (Maqam) • Sitar: sympathetic strings",
        "fr": "Oud : sans frettes (Maqam) • Sitar : cordes sympathiques",
        "es": "Oud: sin trastes (maqam) • sitar: cuerdas simpáticas",
        "it": "Oud: senza tasti (maqam) • Sitar: corde di simpatia",
        "nl": "Oud: fretloos (maqam) • Sitar: resonantiesnaren",
        "pl": "Oud: bezprogowy (maqam) • Sitar: struny rezonansowe",
        "tr": "Ud: perdesiz (makam) • Sitar: rezonans telleri",
        "uk": "Уд: без ладів (макам) • Ситар: резонансні струни",
        "ur": "عود: بغیر فریٹس (مقام) • ستار: ہمنوا تَرَب کے تار",
        "ar": "العود: بلا دساتين (مقامات) • السيتار: أوتار رنين"
      }),
      role: text({
        "de": "Arabische Maqam-Musik, indische Ragas & japanische Klassik",
        "en": "Arabic Maqam music, Indian Ragas & classical Japanese music",
        "fr": "Musique arabe (Maqam), ragas indiens & classique japonais",
        "es": "Música árabe (maqam), ragas indios y clásica japonesa",
        "it": "Musica araba maqam, raga indiani e classica giapponese",
        "nl": "Arabische maqammuziek, Indiase raga's & klassieke Japanse muziek",
        "pl": "Arabska muzyka maqam, indyjskie ragi i klasyka japońska",
        "tr": "Makam müziği, Hint ragaları ve Japon klasiği",
        "uk": "Арабський макам, індійські раґи та японська класика",
        "ur": "عربی مقام، برِصغیر کے راگ اور جاپانی کلاسیکی موسیقی",
        "ar": "الموسيقى العربية المقامية، الراغا الهندية والكلاسيك الياباني"
      }),
      earTip: text({
        "de": "Oud klingt warm, rund und holzig-intuitiv ohne Bünde; Sitar schwirrt obertonreich über mitschwingenden Saiten.",
        "en": "Oud sounds warm, round, and woody without frets; sitar buzzes with shimmering overtones over sympathetic strings.",
        "fr": "L’oud sonne chaud, rond et boisé sans frettes ; le sitar bourdonne d’harmoniques chatoyantes sur ses cordes sympathiques.",
        "es": "El oud suena cálido, redondo y amaderado sin trastes; el sitar zumba rico en armónicos sobre sus cuerdas simpáticas.",
        "it": "L’oud è caldo, rotondo e legnoso senza tasti; il sitar vibra ricco di armonici sopra un tappeto di corde risonanti.",
        "nl": "De oud klinkt warm, rond en houtachtig zonder frets; de sitar zoemt met glinsterende boventonen boven resonantiesnaren.",
        "pl": "Oud brzmi ciepło, okrągło i drewniano bez progów; sitar wibruje bogactwem alikwotów nad dywanem strun rezonansowych.",
        "tr": "Ud perdesiz klavyesiyle sıcak, yuvarlak ve ahşap tınlar; sitar ise birlikte titreşen teller üzerinde doğuşkanlarla uğuldar.",
        "uk": "Уд звучить тепло, округло й інтуїтивно-дерев’яно без ладів; ситар дзижчить багатими обертонами поверх співзвучних струн.",
        "ur": "عود بغیر فریٹس کے گرم، گول اور لکڑی دار بجتا ہے؛ ستار ہمنوا تاروں کے اوپر گونج دار جھنکار بکھیرتا ہے۔",
        "ar": "العود دافئ ومستدير وخشبي بلا دساتين؛ أما السيتار فيرنّ بثراء توافقي فوق أوتار تعاطفية مهتزة."
      }),
      desc: text({
        "de": "Die bundlose arabische <strong>Oud</strong> ist die historische Vorfahrin unserer europäischen Laute – ihr glattes Griffbrett erlaubt feinste Vierteltöne und neutrale Terzen. Die indische <strong>Sitar</strong> besitzt bis zu 13 zusätzliche Resonanzsaiten, die einen schimmernden Oberton-Teppich tragen, während die japanische <strong>Koto</strong> 13 lange Seiden- oder Nylonsaiten über beweglichen Stegen zupft.",
        "en": "The fretless Arabic <strong>oud</strong> is the historical ancestor of the European lute — its smooth fingerboard unlocks quarter-tones and neutral thirds. The Indian <strong>sitar</strong> adds up to 13 sympathetic strings that weave a shimmering harmonic halo, while Japan’s <strong>koto</strong> plucks 13 long silk or nylon strings across movable bridges.",
        "fr": "L’<strong>oud</strong> arabe sans frettes est l’ancêtre du luth européen : sa touche lisse ouvre l’accès aux quarts de ton et aux tierces neutres. Le <strong>sitar</strong> indien possède jusqu’à 13 cordes sympathiques tissant un halo d’harmoniques, tandis que le <strong>koto</strong> japonais pince 13 longues cordes de soie ou nylon sur des chevalets mobiles.",
        "es": "El <strong>oud</strong> árabe sin trastes es el antepasado del laúd europeo: su diapasón liso permite cuartos de tono y terceras neutras. El <strong>sitar</strong> indio añade hasta 13 cuerdas simpáticas que crean un halo vibrante de armónicos, mientras el <strong>koto</strong> japonés pulsa 13 largas cuerdas de seda o nailon sobre puentes móviles.",
        "it": "L’<strong>oud</strong> arabo senza tasti è l’antenato storico del liuto europeo e permette quarti di tono e terze neutre. Il <strong>sitar</strong> indiano aggiunge fino a 13 corde di simpatia per un alone cangiante di armonici, mentre il <strong>koto</strong> giapponese pizzica 13 lunghe corde su ponticelli mobili.",
        "nl": "De fretloze Arabische <strong>oud</strong> is de historische voorouder van de Europese luit — de gladde toets maakt kwarttonen en neutrale tertsen mogelijk. De Indiase <strong>sitar</strong> heeft tot wel 13 extra resonantiesnaren die een glinsterend boventoonkleed weven, terwijl de Japanse <strong>koto</strong> 13 lange zijden of nylon snaren over verplaatsbare kammen tokkelt.",
        "pl": "Bezprogowy arabski <strong>oud</strong> jest historycznym przodkiem europejskiej lutni — gładka podstrunnica umożliwia ćwierćtony i neutralne tercje. Indyjski <strong>sitar</strong> posiada do 13 strun rezonansowych tworzących lśniącą poświatę, a japońskie <strong>koto</strong> szarpie 13 długich strun nad ruchomymi podstawkami.",
        "tr": "Perdesiz <strong>ud</strong>, Avrupa lavtasının tarihsel atasıdır ve düz klavyesiyle komalar ile mikrotonal makam aralıklarını özgürce çalar. Hint <strong>sitar</strong>'ı 13'e kadar ek rezonans teliyle parıltılı bir doğuşkan halısı örer; Japon <strong>koto</strong>'su ise hareketli köprüler üzerinde 13 uzun teli çeker.",
        "uk": "Безладовий арабський <strong>уд</strong> — історичний предок європейської лютні: його гладкий гриф дає змогу брати чвертьтони й нейтральні терції. Індійський <strong>ситар</strong> має до 13 додаткових резонансних струн, що створюють мерехтливий обертоновий килим, а японське <strong>кото</strong> звучить 13 довгими шовковими чи нейлоновими струнами на рухомих підставках.",
        "ur": "بغیر فریٹس والا عربی <strong>عود</strong> یورپی لیوٹ کا تاریخی پیش رو ہے، جس پر چوتھائی سُر اور باریک سُری کیفیتیں آسانی سے بجتی ہیں۔ برِصغیر کے <strong>ستار</strong> میں 13 تک ہمنوا (تَرَب) تار چمکدار گونج کی چادر بُنتے ہیں، جبکہ جاپانی <strong>کوتو</strong> میں متحرک برِجز پر 13 لمبے تار چھیڑے جاتے ہیں۔",
        "ar": "<strong>العود</strong> العربي عديم الدساتين هو الأصل التاريخي للّيوت الأوروبي، ويتيح زنده الأملس عزف أرباع الأصوات والثالثات المتوسطة بدقة فائقة. ويملك <strong>السيتار</strong> الهندي حتى 13 وتراً تعاطفياً تنسج بساطاً توافقياً متلألئاً، بينما تُنقر أوتار <strong>الكوتو</strong> الياباني الـ 13 فوق فَرَسات متحركة."
      }),
      demos: [
        {
          label: text({
            "de": "Oud (warme Maqam-Figur)",
            "en": "Oud (Warm Maqam Phrase)",
            "fr": "Oud (Phrase Maqam chaleureuse)",
            "es": "Oud (frase maqam cálida)",
            "it": "Oud (frase maqam calda)",
            "nl": "Oud (warme maqamfrase)",
            "pl": "Oud (ciepła figura maqam)",
            "tr": "Ud (sıcak makam cümlesi)",
            "uk": "Уд (тепла фраза в макамі)",
            "ur": "عود (گرم مقامی جملہ)",
            "ar": "عود (جملة مقامية دافئة)"
          }),
          style: "oud",
          notes: "D3,Eb3,F#3,G3,A3,G3,F#3,D3",
          dur: 0.85,
          step: 270,
          articulation: "legato"
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Anschlagsort direkt hören: Sul tasto vs. Sul ponticello",
      "en": "Hear Plucking Position Directly: Sul Tasto vs. Sul Ponticello",
      "fr": "Entendre le point de pincement : Sul tasto vs Sul ponticello",
      "es": "Escuchar el punto de pulsación: sul tasto vs. sul ponticello",
      "it": "Ascolta il punto di pizzico: sul tasto vs. sul ponticello",
      "nl": "Aanslagplek direct horen: sul tasto vs. sul ponticello",
      "pl": "Posłuchaj miejsca szarpnięcia: sul tasto vs. sul ponticello",
      "tr": "Tel çekme noktasını duy: sul tasto vs. sul ponticello",
      "uk": "Почути місце щипка: Sul tasto проти Sul ponticello",
      "ur": "چھیڑنے کی جگہ کا فرق سنیں: Sul tasto بمقابلہ Sul ponticello",
      "ar": "اسمع أثر موضع النقر مباشرة: Sul tasto مقابل Sul ponticello"
    }),
    facts: [
      {
        title: text({
          "de": "Sul tasto (über dem Griffbrett)",
          "en": "Sul Tasto (Over the Fingerboard)",
          "fr": "Sul tasto (au-dessus de la touche)",
          "es": "Sul tasto (sobre el diapasón)",
          "it": "Sul tasto (sopra la tastiera)",
          "nl": "Sul tasto (boven de toets)",
          "pl": "Sul tasto (nad gryfem)",
          "tr": "Sul tasto (klavye üzerinde)",
          "uk": "Sul tasto (над грифом)",
          "ur": "Sul tasto (فنگر بورڈ کے اوپر)",
          "ar": "Sul tasto (فوق لوحة الأصابع)"
        }),
        text: text({
          "de": "Zupfst du nah an der Saitenmitte, dominieren Grundton und warme tiefe Obertöne – der Klang wird rund, glockig und weich.",
          "en": "Plucking near the middle of the string emphasizes the fundamental and warm lower overtones — round, bell-like, and mellow.",
          "fr": "Pincer près du milieu de la corde favorise la fondamentale et les harmoniques graves — le son devient rond, doux et velouté.",
          "es": "Al pulsar cerca del centro de la cuerda dominan la fundamental y los armónicos graves cálidos: el sonido se vuelve redondo, acampanado y suave.",
          "it": "Pizzicando vicino al centro della corda prevalgono la fondamentale e gli armonici gravi: il suono diventa rotondo, morbido e quasi campanellato.",
          "nl": "Als je dicht bij het midden van de snaar tokkelt, overheersen de grondtoon en warme lage boventonen — rond, klokachtig en zacht.",
          "pl": "Szarpnięcie bliżej środka struny wzmacnia ton podstawowy i ciepłe dolne alikwoty — brzmienie staje się okrągłe, dzwoneczkowe i miękkie.",
          "tr": "Telin ortasına yakın çektiğinde kök ses ve sıcak pes doğuşkanlar öne çıkar — ses yuvarlak, çansı ve yumuşak olur.",
          "uk": "Якщо щипати струну ближче до її середини, переважають основний тон і теплі нижні обертони — звук стає округлим, м’яким і дзвониковим.",
          "ur": "تار کے وسط کے قریب چھیڑنے سے بنیادی سُر اور گرم نچلے اوورٹونز نمایاں ہوتے ہیں — آواز گول، نرم اور گھنٹی جیسی ہو جاتی ہے۔",
          "ar": "عند نقر الوتر قرب منتصفه تطغى النغمة الأساسية والتوافقيات الدافئة المنخفضة — فيغدو الصوت مستديراً وناعماً وجرسياً."
        })
      },
      {
        title: text({
          "de": "Sul ponticello (dicht am Steg)",
          "en": "Sul Ponticello (Close to the Bridge)",
          "fr": "Sul ponticello (près du chevalet)",
          "es": "Sul ponticello (junto al puente)",
          "it": "Sul ponticello (vicino al ponte)",
          "nl": "Sul ponticello (dicht bij de kam)",
          "pl": "Sul ponticello (tuż przy mostku)",
          "tr": "Sul ponticello (köprüye yakın)",
          "uk": "Sul ponticello (біля підставки)",
          "ur": "Sul ponticello (برِج کے بالکل قریب)",
          "ar": "Sul ponticello (ملاصقاً للفرس)"
        }),
        text: text({
          "de": "Direkt am Steg lassen sich vor allem hohe Obertöne anregen – derselbe Ton klingt plötzlich hell, metallisch, schlank und durchsetzungsfähig.",
          "en": "Plucking right beside the bridge excites upper harmonics — the exact same pitch turns bright, metallic, lean, and cutting.",
          "fr": "Tout près du chevalet, ce sont les harmoniques aiguës qui ressortent — la même note devient claire, métallique, fine et incisive.",
          "es": "Pegado al puente se excitan sobre todo los armónicos agudos: la misma nota suena de pronto brillante, metálica, estilizada y penetrante.",
          "it": "Vicino al ponticello si eccitano soprattutto gli armonici acuti: la stessa nota diventa subito brillante, metallica, asciutta e penetrante.",
          "nl": "Direct bij de kam worden vooral hoge boventonen aangeslagen — precies dezelfde toonhoogte wordt ineens helder, metaalachtig, slank en doordringend.",
          "pl": "Tuż przy mostku pobudzasz głównie wysokie alikwoty — ten sam dźwięk staje się jasny, metaliczny, smukły i bardzo wyrazisty.",
          "tr": "Köprünün hemen yanında özellikle tiz doğuşkanlar uyarılır — aynı nota bir anda parlak, metalik, ince ve delici tınlar.",
          "uk": "Біля самої підставки активніше збуджуються високі обертони — та сама нота раптом звучить яскраво, металево, сухо й пробивно.",
          "ur": "برِج کے پاس چھیڑنے سے اونچے اوورٹونز ابھرتے ہیں — وہی سُر فوراً روشن، دھاتی، پتلا اور تیکھا سنائی دیتا ہے۔",
          "ar": "قرب الفرس تنشط التوافقيات العليا أساساً — فتصبح النغمة نفسها فجأة ساطعة ومعدنية ورشيقة ونافذة."
        })
      }
    ],
    demos: [
      {
        label: text({
          "de": "Sul tasto (weich am Griffbrett)",
          "en": "Sul Tasto (Soft Over Fingerboard)",
          "fr": "Sul tasto (doux sur la touche)",
          "es": "Sul tasto (suave sobre el diapasón)",
          "it": "Sul tasto (morbido sulla tastiera)",
          "nl": "Sul tasto (zacht boven de toets)",
          "pl": "Sul tasto (miękko nad gryfem)",
          "tr": "Sul tasto (klavye üstü yumuşak)",
          "uk": "Sul tasto (м’яко над грифом)",
          "ur": "Sul tasto (فنگر بورڈ پر نرم)",
          "ar": "Sul tasto (ناعم فوق لوحة الأصابع)"
        }),
        style: "sul-tasto",
        notes: "E3,G3,B3,E4",
        dur: 1.2,
        step: 170,
        articulation: "arpeggio"
      },
      {
        label: text({
          "de": "Sul ponticello (brillant am Steg)",
          "en": "Sul Ponticello (Bright at Bridge)",
          "fr": "Sul ponticello (brillant au chevalet)",
          "es": "Sul ponticello (brillante en el puente)",
          "it": "Sul ponticello (brillante al ponte)",
          "nl": "Sul ponticello (helder bij de kam)",
          "pl": "Sul ponticello (jasno przy mostku)",
          "tr": "Sul ponticello (köprüde parlak)",
          "uk": "Sul ponticello (яскраво біля підставки)",
          "ur": "Sul ponticello (برِج پر روشن)",
          "ar": "Sul ponticello (ساطع قرب الفرس)"
        }),
        style: "sul-ponticello",
        notes: "E3,G3,B3,E4",
        dur: 1.2,
        step: 170,
        articulation: "arpeggio"
      }
    ]
  },
  toolLinks: variants({de: [{"type": "tool", "target": "fretboard"}, {"type": "tool", "target": "capo"}, {"type": "tool", "target": "tuner"}]})
});
