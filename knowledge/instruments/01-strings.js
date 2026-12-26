// Lauscher • Wissen – instruments/01-strings
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "strings", {
  title: text({
    "de": "Streichinstrumente",
    "en": "Bowed Strings",
    "fr": "Cordes frottées",
    "es": "Cuerda frotada",
    "it": "Archi",
    "nl": "Strijkinstrumenten",
    "pl": "Smyczkowe",
    "tr": "Yaylılar",
    "uk": "Смичкові струнні",
    "ur": "تار والے کمانی ساز (Bowed Strings)",
    "ar": "الوتريات القوسية",
    sv: "Stråkinstrument"
  }),
  subtitle: text({
    "de": "Akustik des Bogens, Orchesterfamilie, Tonumfänge & Spieltechniken",
    "en": "Physics of the bow, orchestral string family, ranges & articulations",
    "fr": "Physique de l’archet, famille orchestrale, étendues & articulations",
    "es": "Física del arco, familia orquestal, registros y articulaciones",
    "it": "Fisica dell’arco, famiglia degli archi d’orchestra, estensioni e tecniche esecutive",
    "nl": "Akoestiek van de strijkstok, orkestfamilie, toonbereiken & speeltechnieken",
    "pl": "Fizyka smyczka, rodzina smyczkowa w orkiestrze, skale i techniki gry",
    "tr": "Yay fiziği, orkestra yaylıları ailesi, ses aralıkları ve çalma teknikleri",
    "uk": "Фізика смичка, оркестрова родина, діапазони та штрихи",
    "ur": "کمان کی فزکس، آرکسٹرا خاندان، سُری حدود اور بجانے کی تکنیکیں",
    "ar": "فيزياء القوس، عائلة الأوركسترا، المدى الصوتي وتقنيات العزف"
  }),
  icon: variants({de: "inst-strings"}),
  familyChart: variants({de: true}),
  intro: {
    tag: text({
      "de": "Physik & Bauart",
      "en": "Physics & Craft",
      "fr": "Physique & Lutherie",
      "es": "Física & lutería",
      "it": "Fisica & liuteria",
      "nl": "Fysica & bouw",
      "pl": "Fizyka i lutnictwo",
      "tr": "Fizik & lutiyelik",
      "uk": "Фізика й майстерність",
      "ur": "فزکس اور ہنر",
      "ar": "الفيزياء وصناعة الآلات"
    }),
    tagClass: "tag-peach",
    chip: text({
      "de": "Helmholtz-Schwingung",
      "en": "Helmholtz Slip-Stick Motion",
      "fr": "Mouvement « Stick-Slip » de Helmholtz",
      "es": "Movimiento «stick-slip» de Helmholtz",
      "it": "Moto «stick-slip» di Helmholtz",
      "nl": "Helmholtz-beweging (stick-slip)",
      "pl": "Ruch Helmholtza",
      "tr": "Helmholtz «tut-bırak» hareketi",
      "uk": "Ковзання й зчеплення Гельмгольца",
      "ur": "ہیلم ہولٹز چپک-پھسل حرکت",
      "ar": "حركة هلمهولتز «الالتصاق والانزلاق»"
    }),
    heading: text({
      "de": "Wie entsteht der Streicherklang?",
      "en": "How a Bow Makes Strings Sing",
      "fr": "Comment l’archet fait chanter les cordes",
      "es": "Cómo hace cantar el arco a las cuerdas",
      "it": "Come l’arco fa cantare le corde",
      "nl": "Hoe ontstaat de strijkersklank?",
      "pl": "Jak smyczek sprawia, że struna śpiewa",
      "tr": "Yay telleri nasıl şarkı söyler hale getirir?",
      "uk": "Як смичок змушує струни співати",
      "ur": "کمان تاروں کو کیسے گوا دیتی ہے",
      "ar": "كيف يجعل القوس الأوتار تغنّي؟"
    }),
    body: text({
      "de": "Ein Bogen aus Pferdehaaren wird mit <em>Kolophonium</em> (Baumharz) eingerieben. Dadurch entsteht beim Streichen ein winziger Haft-Gleit-Zyklus: Der Bogen zieht die Saite kurz mit, sie rutscht zurück, wird wieder gegriffen – Hunderte Male pro Sekunde. Der hölzerne <em>Steg</em> überträgt diese Schwingung auf die Fichtendecke des hohlen Resonanzkörpers, während im Inneren Stimmstock und Bassbalken für den charakteristischen Klang sorgen. Da Geige, Bratsche, Cello und Kontrabass keine Bünde haben, können sie absolut stufenlos und rein intonieren.",
      "en": "Horsehair rubbed with sticky <em>rosin</em> catches and releases the string hundreds of times per second in a crisp stick-slip cycle. A carved maple <em>bridge</em> channels those vibrations into the hollow spruce top, shaped inside by the soundpost and bass bar. With no frets, string players adjust every pitch freely into pure intonation.",
      "fr": "Le crin de cheval frotté de <em>colophane</em> collante accroche puis relâche la corde des centaines de fois par seconde selon un cycle net d’adhérence-glissement. Un <em>chevalet</em> en érable sculpté transmet ces vibrations à la table d’harmonie creuse en épicéa, soutenue à l’intérieur par l’âme et la barre d’harmonie. Sans frettes, les cordes ajustent chaque note librement en intonation pure.",
      "es": "La crin de caballo frotada con <em>colofonia</em> pegajosa engancha y suelta la cuerda cientos de veces por segundo en un ciclo nítido de adherencia y deslizamiento. Un <em>puente</em> de arce tallado transmite esas vibraciones a la tapa armónica hueca de abeto, sostenida por dentro por el alma y la barra armónica. Sin trastes, las cuerdas ajustan cada nota libremente en afinación pura.",
      "it": "I crini di cavallo strofinati con la <em>pece greca (colofonia)</em> agganciano e rilasciano la corda centinaia di volte al secondo in un ciclo netto di aderenza e scorrimento. Un <em>ponticello</em> intagliato in acero trasmette queste vibrazioni alla tavola armonica cava in abete rosso, sostenuta all’interno dall’anima e dalla catena. Senza tasti, gli archi intonano ogni nota liberamente con purezza.",
      "nl": "Paardenhaar dat met kleverige <em>hars</em> (colofonium) is ingewreven, grijpt en lost de snaar honderden keren per seconde in een strakke stick-slipcyclus. Een uitgesneden esdoornhouten <em>kam</em> geeft die trillingen door aan het holle sparrenhouten bovenblad, dat van binnen wordt gevormd door de stapel en de zangbalk. Omdat er geen frets zijn, stemmen strijkers elke toonhoogte vrij af voor een zuivere intonatie.",
      "pl": "Końskie włosie natarte lepką <em>kalafonią</em> setki razy na sekundę chwyta i puszcza strunę w cyklu przyczepienia i poślizgu. Rzeźbiony klonowy <em>podstawek (mostek)</em> przenosi drgania na świerkową płytę wierzchnią, wspieraną wewnątrz przez duszę i belkę basową. Brak progów pozwala smyczkowcom korygować każdy dźwięk na bieżąco do czystego stroju.",
      "tr": "<em>Reçine</em> sürülmüş at kılları, saniyede yüzlerce kez keskin bir tutunma ve kayma döngüsüyle teli yakalayıp bırakır. Akçaağaçtan yontulmuş bir <em>köprü</em> bu titreşimleri içi boş ladin ses tahtasına iletir; içeride can direği ve bas balkonu bu yapıyı destekler. Perdesiz oldukları için yaylılar her notayı özgürce ve saf entonasyonla çalabilir.",
      "uk": "Кінський волос, натертий липкою <em>каніфоллю</em>, сотні разів на секунду підхоплює й відпускає струну в чіткому циклі зчеплення-зісковзування. Різьблена кленова <em>підставка (кобилка)</em> передає ці коливання на порожнисту ялинову деку, яку всередині підсилюють душка й пружина. Без ладів струнники вільно підлаштовують кожен тон у чистий стрій.",
      "ur": "گھوڑے کے بالوں پر لگی چپچپی <em>روزِن (Rosin)</em> فی سیکنڈ سینکڑوں بار تار کو کھینچتی اور چھوڑتی ہے۔ میپل لکڑی کا <em>برِج</em> ان لہروں کو کھوکھلے صنوبر (Spruce) کے باکس میں پہنچاتا ہے۔ بغیر فریٹس کے باعث نوازندے ہر سُر کو مکمل خالص ٹیون کر سکتے ہیں۔",
      "ar": "يلتقط شعر الخيل الممسوح بـ<em>القلفونية (Rosin)</em> الوترَ ويطلقه مئات المرات في الثانية ضمن دورة دقيقة من الالتصاق والانزلاق. وينقل <em>الفرس (Bridge)</em> المنحوت من خشب القيقب هذه الاهتزازات إلى الصندوق الصوتي الأجوف من خشب التنوب، المدعوم من الداخل بعمود الصوت والعارضة الجهيرة. وبما أن الوتريات القوسية بلا دساتين، يمكن للعازفين ضبط كل نغمة بحرية وفق الضبط الطبيعي الصافي."
    })
  },
  items: [
    {
      name: text({
        "de": "Violine (Geige)",
        "en": "Violin",
        "fr": "Violon",
        "es": "Violín",
        "it": "Violino",
        "nl": "Viool",
        "pl": "Skrzypce",
        "tr": "Keman",
        "uk": "Скрипка",
        "ur": "وائلن (Violin)",
        "ar": "الكمان (Violin)"
      }),
      icon: variants({de: "inst-violin"}),
      tag: text({
        "de": "Sopran der Streicher",
        "en": "Soprano of the Strings",
        "fr": "Soprano des cordes",
        "es": "Soprano de la cuerda",
        "it": "Soprano degli archi",
        "nl": "Sopraan van de strijkers",
        "pl": "Sopran wśród smyczków",
        "tr": "Yaylıların sopranosu",
        "uk": "Сопрано серед струнних",
        "ur": "تاروں کا سوپرانو",
        "ar": "سوبرانو الوتريات"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "g – a⁴",
        "en": "G3 – A7",
        "fr": "Sol3 – La7 (G3 – A7)",
        "es": "Sol3 – La7 (G3 – A7)",
        "it": "Sol3 – La7 (G3 – A7)",
        "nl": "G3 – A7",
        "pl": "g – a⁴ (G3 – A7)",
        "tr": "Sol3 – La7 (G3 – A7)",
        "uk": "G3 – A7",
        "ur": "G3 – A7",
        "ar": "G3 – A7"
      }),
      rangeMidi: variants({de: [55, 105]}),
      tuning: text({
        "de": "Quinten: g – d¹ – a¹ – e²",
        "en": "Tuned in 5ths: G3 – D4 – A4 – E5",
        "fr": "Accordé par quintes : Sol3 – Ré4 – La4 – Mi5",
        "es": "Afinado por quintas: Sol3 – Re4 – La4 – Mi5",
        "it": "Accordato per quinte: Sol3 – Re4 – La4 – Mi5",
        "nl": "Gestemd in kwinten: G3 – D4 – A4 – E5",
        "pl": "Kwinty czyste: g – d¹ – a¹ – e²",
        "tr": "Beşlilerle akortlu: Sol3 – Re4 – La4 – Mi5",
        "uk": "Стрій по квінтах: G3 – D4 – A4 – E5",
        "ur": "ففتھس میں ٹیون: G3 – D4 – A4 – E5",
        "ar": "مضبوط على خامسات: G3 – D4 – A4 – E5"
      }),
      role: text({
        "de": "Hauptmelodie, Brillanz & Virtuosität",
        "en": "Lead melody, sparkle & agile virtuosity",
        "fr": "Mélodie principale, éclat & virtuosité agile",
        "es": "Melodía principal, brillo y virtuosismo ágil",
        "it": "Melodia principale, brillantezza e virtuosismo agile",
        "nl": "Hoofdmelodie, briljantie & virtuositeit",
        "pl": "Główna melodia, blask i wirtuozeria",
        "tr": "Ana melodi, parlaklık ve kıvrak virtüözite",
        "uk": "Головна мелодія, блиск і рухлива віртуозність",
        "ur": "مرکزی دھن، چمک اور تیز مہارت",
        "ar": "اللحن الرئيسي، البريق والبراعة السريعة"
      }),
      earTip: text({
        "de": "Strahlend, singend und wendig in der höchsten Streicherlage; schnelle Läufe sprechen federleicht an.",
        "en": "Radiant, singing, and agile in the highest string register; rapid runs speak with feather-light ease.",
        "fr": "Lumineux, chantant et agile dans le registre le plus aigu des cordes ; les traits rapides répondent avec légèreté.",
        "es": "Radiante, cantable y ágil en el registro más agudo de las cuerdas; los pasajes rápidos responden con total ligereza.",
        "it": "Luminoso, cantabile e agilissimo nel registro più acuto degli archi; i passaggi veloci rispondono con leggerezza.",
        "nl": "Stralend, zangerig en wendbaar in het hoogste strijkersregister; snelle loopjes spreken vederlicht aan.",
        "pl": "Promienne, śpiewne i zwinne w najwyższym rejestrze smyczków; szybkie pasaże odzywają się lekko jak piórko.",
        "tr": "En tiz yaylı bölgesinde parlak, şarkısal ve kıvrak; hızlı pasajlar tüy gibi hafif tepki verir.",
        "uk": "Сяючий, співучий і рухливий звук у найвищому регістрі струнних; швидкі пасажі відгукуються легко й миттєво.",
        "ur": "سب سے اونچی اسٹرنگ رینج میں روشن، گنگناتی اور پھرتیلی آواز؛ تیز تانیں پر کی طرح ہلکے پن سے ابھرتی ہیں۔",
        "ar": "مشرق، غنائي ورشيق في أعلى منطقة للوتريات؛ وتستجيب الجمل السريعة بخفة فائقة."
      }),
      desc: text({
        "de": "Das höchste und beweglichste Mitglied der Familie. Im Sinfonieorchester wird sie in Violine I (oft melodietragend in hoher Lage) und Violine II (zweite Stimme, harmonische Mitte) geteilt. Durch geringes Eigengewicht sprechen schnelle Läufe blitzschnell an.",
        "en": "The highest, fastest member of the family. Orchestras divide violins into Violin I (often soaring on high melodies) and Violin II (inner voices and harmony). Short, light strings respond cleanly to lightning-fast passages.",
        "fr": "Le membre le plus aigu et le plus agile de la famille. À l’orchestre, les violons se divisent en Violons I (souvent en vol plané dans l’aigu) et Violons II (voix intérieures et harmonie). Ses cordes courtes et légères répondent instantanément aux traits les plus rapides.",
        "es": "El miembro más agudo y ágil de la familia. En la orquesta, los violines se dividen en violines I (a menudo planeando en el agudo) y violines II (voces interiores y armonía). Sus cuerdas cortas y ligeras responden al instante a los pasajes más rápidos.",
        "it": "Il membro più acuto e agile della famiglia. In orchestra, i violini si dividono in violini I (spesso librati nel registro acuto) e violini II (voci interne e armonia). Le corde corte e leggere rispondono all’istante ai passaggi più veloci.",
        "nl": "Het hoogste en snelste lid van de familie. Orkesten verdelen de violen in Viool I (vaak hoog zwevend op de hoofdmelodie) en Viool II (middenstemmen en harmonie). Korte, lichte snaren reageren moeiteloos op razendsnelle passages.",
        "pl": "Najwyższy i najbardziej zwinny głos rodziny. W orkiestrze dzieli się na I skrzypce (często w wysokim rejestrze) oraz II skrzypce (wypełnienie harmoniczne i dialog). Krótkie, lekkie struny reagują błyskawicznie na szybkie pasaże.",
        "tr": "Ailenin en tiz ve en çevik üyesi. Orkestrada kemanlar I. kemanlar (çoğunlukla tiz bölgede uçan) ve II. kemanlar (iç sesler ve armoni) olarak ikiye ayrılır. Kısa ve hafif telleri en hızlı pasajlara anında yanıt verir.",
        "uk": "Найвищий і найрухливіший голос родини. В оркестрі поділяється на перші (часто літають у високій мелодії) та другі (внутрішні голоси й гармонія). Короткі легкі струни миттєво відгукуються на стрімкі пасажі.",
        "ur": "اس خاندان کا سب سے اونچا اور تیز ترین ساز۔ آرکسٹرا میں وائلن I (اونچی دھنیں) اور وائلن II (اندرونی ہارمونی) الگ الگ رکھے جاتے ہیں۔ چھوٹے ہلکے تار بجلی جیسی تیزی کو سنبھال لیتے ہیں۔",
        "ar": "أعلى وأرشق عضو في العائلة. تنقسم آلات الكمان في الأوركسترا إلى كمان أول (غالباً ما يحلّق بالألحان العالية) وكمان ثانٍ (الأصوات الداخلية والهارموني). وتستجيب أوتاره القصيرة والخفيفة فوراً لأسرع المقاطع."
      }),
      demos: [
        {
          label: text({
            "de": "Violine gestrichen (Legato)",
            "en": "Violin Bowed (Legato)",
            "fr": "Violon à l’archet (Legato)",
            "es": "Violín con arco (legato)",
            "it": "Violino con arco (legato)",
            "nl": "Viool gestreken (legato)",
            "pl": "Skrzypce smyczkiem (legato)",
            "tr": "Yaylı keman (legato)",
            "uk": "Скрипка смичком (Legato)",
            "ur": "وائلن کمان سے (Legato)",
            "ar": "كمان بالقوس (Legato)"
          }),
          style: "violin",
          notes: "G4,A4,B4,D5,E5,G5",
          dur: 0.95,
          step: 310,
          articulation: "legato"
        },
        {
          label: text({
            "de": "Violine gezupft (Pizzicato)",
            "en": "Violin Plucked (Pizzicato)",
            "fr": "Violon pincé (Pizzicato)",
            "es": "Violín pulsado (pizzicato)",
            "it": "Violino pizzicato (pizzicato)",
            "nl": "Viool getokkeld (pizzicato)",
            "pl": "Skrzypce szarpane (pizzicato)",
            "tr": "Parmakla çekilen keman (pizzicato)",
            "uk": "Скрипка щипком (Pizzicato)",
            "ur": "وائلن انگلی سے چھیڑنا (Pizzicato)",
            "ar": "كمان بالنقر بالإصبع (Pizzicato)"
          }),
          style: "pizzicato",
          notes: "G4,B4,D5,G5,D5,B4",
          dur: 0.45,
          step: 210
        }
      ]
    },
    {
      name: text({
        "de": "Viola (Bratsche)",
        "en": "Viola",
        "fr": "Alto",
        "es": "Viola",
        "it": "Viola",
        "nl": "Altviool",
        "pl": "Altówka",
        "tr": "Viyola",
        "uk": "Альт",
        "ur": "وائولا (Viola)",
        "ar": "الفيولا (Viola)"
      }),
      icon: variants({de: "inst-viola"}),
      tag: text({
        "de": "Alt der Streicher",
        "en": "Alto of the Strings",
        "fr": "Alto des cordes",
        "es": "Contralto de la cuerda",
        "it": "Contralto degli archi",
        "nl": "Alt van de strijkers",
        "pl": "Alt wśród smyczków",
        "tr": "Yaylıların altosu",
        "uk": "Альт серед струнних",
        "ur": "تاروں کا آلٹو",
        "ar": "ألتو الوتريات"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "c – e³",
        "en": "C3 – E6",
        "fr": "Do3 – Mi6 (C3 – E6)",
        "es": "Do3 – Mi6 (C3 – E6)",
        "it": "Do3 – Mi6 (C3 – E6)",
        "nl": "C3 – E6",
        "pl": "c – e³ (C3 – E6)",
        "tr": "Do3 – Mi6 (C3 – E6)",
        "uk": "C3 – E6",
        "ur": "C3 – E6",
        "ar": "C3 – E6"
      }),
      rangeMidi: variants({de: [48, 88]}),
      tuning: text({
        "de": "Quinten: c – g – d¹ – a¹",
        "en": "Tuned in 5ths: C3 – G3 – D4 – A4",
        "fr": "Accordé par quintes : Do3 – Sol3 – Ré4 – La4",
        "es": "Afinada por quintas: Do3 – Sol3 – Re4 – La4",
        "it": "Accordata per quinte: Do3 – Sol3 – Re4 – La4",
        "nl": "Gestemd in kwinten: C3 – G3 – D4 – A4",
        "pl": "Kwinty czyste: c – g – d¹ – a¹",
        "tr": "Beşlilerle akortlu: Do3 – Sol3 – Re4 – La4",
        "uk": "Стрій по квінтах: C3 – G3 – D4 – A4",
        "ur": "ففتھس میں ٹیون: C3 – G3 – D4 – A4",
        "ar": "مضبوطة على خامسات: C3 – G3 – D4 – A4"
      }),
      role: text({
        "de": "Harmonisches Herz & dunkle Gegenmelodie",
        "en": "Inner harmonic warmth & smoky counterlines",
        "fr": "Chaleur harmonique intérieure & contre-chants feutrés",
        "es": "Calidez armónica interior y contracantos velados",
        "it": "Calore armonico interno e controcanti velati",
        "nl": "Harmonische warmte & donkere tegenmelodieën",
        "pl": "Ciepło środka harmonii i aksamitne kontrapunkty",
        "tr": "İç armonik sıcaklık ve buğulu karşı ezgiler",
        "uk": "Внутрішнє тепло гармонії та оксамитові підголоски",
        "ur": "اندرونی ہارمونک گرمائش اور دھوئیں دار جوابی دھنیں",
        "ar": "الدفء الهارموني الداخلي والألحان المضادة الدافئة"
      }),
      earTip: text({
        "de": "Weicher, samtiger und leicht gedeckt-melancholischer als die Geige – das warme Bindeglied in der Mitte.",
        "en": "Softer, more velvety, and slightly more veiled and melancholic than the violin — the warm middle link.",
        "fr": "Plus doux, velouté et légèrement voilé-mélancolique que le violon — le liant chaleureux du centre.",
        "es": "Más suave, aterciopelada y ligeramente velada y melancólica que el violín: el nexo cálido del centro.",
        "it": "Più morbida, vellutata e velatamente malinconica del violino: il caldo anello di congiunzione al centro.",
        "nl": "Zachter, fluweelachtiger en iets gedempter en melancholischer dan de viool — de warme schakel in het midden.",
        "pl": "Miększa, bardziej aksamitna i lekko przytłumiono-melancholijna niż skrzypce — ciepłe ogniwo w środku zespołu.",
        "tr": "Kemana göre daha yumuşak, kadifemsi ve hafif buğulu-melankolik — ortadaki sıcak bağlayıcı ses.",
        "uk": "М’якший, оксамитовіший і трохи приглушено-меланхолійний порівняно зі скрипкою — тепла зв’язка в середині.",
        "ur": "وائلن سے زیادہ نرم، مخملی اور ہلکی سی اُداس و دبی ہوئی رنگت — درمیانی حصے کی گرم کڑی۔",
        "ar": "أنعم وأكثر مخملية وداكنة الشجن قليلاً مقارنة بالكمان — حلقة الوصل الدافئة في الوسط."
      }),
      desc: text({
        "de": "Eine Quinte tiefer gestimmt als die Violine und im traditionellen <em>Altschlüssel</em> notiert. Ihr Korpus ist eigentlich etwas kleiner als für ihre tiefen Töne akustisch ideal wäre – genau das erzeugt den leicht gedeckten, samtigen, melancholisch-warmen Bratschenklang.",
        "en": "Pitched a 5th lower than the violin and traditionally written in <em>alto clef</em>. Its body is slightly smaller than ideal physics would call for its low range — giving the viola its signature dusky, velvety, expressive tone.",
        "fr": "Accordé une quinte plus bas que le violon et noté traditionnellement en <em>clé d’ut 3e</em>. Sa caisse est légèrement plus petite que ne le voudrait la physique pour son grave — ce qui confère à l’alto son timbre sombre, velouté et profondément expressif.",
        "es": "Afinada una quinta por debajo del violín y escrita tradicionalmente en <em>clave de do en 3.ª</em>. Su caja es algo más pequeña de lo que exigiría la física para su registro grave, lo que da a la viola su timbre oscuro, aterciopelado y profundamente expresivo.",
        "it": "Accordata una quinta sotto il violino e scritta tradizionalmente in <em>chiave di contralto (Do sul 3° rigo)</em>. La sua cassa è leggermente più piccola di quanto richiederebbe la fisica per il suo registro grave: proprio questo dona alla viola il suo timbro scuro, vellutato e profondamente espressivo.",
        "nl": "Een kwint lager gestemd dan de viool en traditioneel genoteerd in de <em>altsleutel</em>. De klankkast is eigenlijk iets kleiner dan akoestisch ideaal zou zijn voor zijn lage bereik — precies dat geeft de altviool zijn kenmerkende gedempte, fluwelen en expressieve klank.",
        "pl": "O kwintę niższa od skrzypiec i tradycyjnie zapisywana w <em>kluczu altowym</em>. Pudło jest odrobinę mniejsze niż wymagałaby idealna akustyka jej niskiej skali — właśnie stąd bierze się jej charakterystyczny ciemny, gęsty i śpiewny tembr.",
        "tr": "Kemandan bir beşli pesten akortlanır ve geleneksel olarak <em>alto anahtarında (3. çizgi Do)</em> yazılır. Gövdesi pes ses aralığı için fiziğin gerektirdiğinden biraz daha küçüktür: viyolaya koyu, kadifemsi ve derinden duygusal tınısını veren de tam budur.",
        "uk": "На квінту нижчий за скрипку й традиційно пишеться в <em>альтовому ключі</em>. Корпус трохи менший, ніж того вимагала б ідеальна акустика для його низького діапазону — саме це дарує альту фірмовий матовий, густий і співучий тембр.",
        "ur": "وائلن سے ایک ففتھ نیچے اور روایتی طور پر <em>آلٹو کلیف</em> میں لکھا جاتا ہے۔ اس کا حجم اپنی نچلی رینج کے مقابلے میں ذرا چھوٹا ہوتا ہے — یہی اسے مخصوص گہری، مخملی اور پُردرد آواز دیتا ہے۔",
        "ar": "أخفض من الكمان بخامسة تامة وتُكتب تقليدياً في <em>مفتاح الألتو (دو على الخط الثالث)</em>. حجم صندوقها أصغر قليلاً مما تقتضيه الفيزياء المثالية لمداها الجهير، وهو تحديداً ما يمنح الفيولا طابعها الداكن والمخملي العميق التعبير."
      }),
      demos: [
        {
          label: text({
            "de": "Bratsche (samtiges Legato)",
            "en": "Viola (Velvety Legato)",
            "fr": "Alto (Legato velouté)",
            "es": "Viola (legato aterciopelado)",
            "it": "Viola (legato vellutato)",
            "nl": "Altviool (fluwelig legato)",
            "pl": "Altówka (aksamitne legato)",
            "tr": "Viyola (kadifemsi legato)",
            "uk": "Альт (оксамитове Legato)",
            "ur": "وائولا (مخملی Legato)",
            "ar": "فيولا (Legato مخملي)"
          }),
          style: "viola",
          notes: "C3,E3,G3,A3,G3,D4",
          dur: 1,
          step: 350,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Violoncello (Cello)",
        "en": "Violoncello (Cello)",
        "fr": "Violoncelle",
        "es": "Violonchelo",
        "it": "Violoncello",
        "nl": "Violoncello (cello)",
        "pl": "Wiolonczela",
        "tr": "Viyolonsel (Çello)",
        "uk": "Віолончель",
        "ur": "چیلّو (Violoncello / Cello)",
        "ar": "التشيلو (Violoncello)"
      }),
      icon: variants({de: "inst-cello"}),
      tag: text({
        "de": "Tenor & Bariton",
        "en": "Tenor & Baritone",
        "fr": "Ténor & Baryton",
        "es": "Tenor & barítono",
        "it": "Tenore & baritono",
        "nl": "Tenor & bariton",
        "pl": "Tenor i baryton",
        "tr": "Tenor & bariton",
        "uk": "Тенор і баритон",
        "ur": "ٹینر اور بیریٹون",
        "ar": "تينور وباريتون"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "C – a²",
        "en": "C2 – A5",
        "fr": "Do2 – La5 (C2 – A5)",
        "es": "Do2 – La5 (C2 – A5)",
        "it": "Do2 – La5 (C2 – A5)",
        "nl": "C2 – A5",
        "pl": "C – a² (C2 – A5)",
        "tr": "Do2 – La5 (C2 – A5)",
        "uk": "C2 – A5",
        "ur": "C2 – A5",
        "ar": "C2 – A5"
      }),
      rangeMidi: variants({de: [36, 81]}),
      tuning: text({
        "de": "Quinten: C – G – d – a",
        "en": "Tuned in 5ths: C2 – G2 – D3 – A3",
        "fr": "Accordé par quintes : Do2 – Sol2 – Ré3 – La3",
        "es": "Afinado por quintas: Do2 – Sol2 – Re3 – La3",
        "it": "Accordato per quinte: Do2 – Sol2 – Re3 – La3",
        "nl": "Gestemd in kwinten: C2 – G2 – D3 – A3",
        "pl": "Kwinty czyste: C – G – d – a",
        "tr": "Beşlilerle akortlu: Do2 – Sol2 – Re3 – La3",
        "uk": "Стрій по квінтах: C2 – G2 – D3 – A3",
        "ur": "ففتھس میں ٹیون: C2 – G2 – D3 – A3",
        "ar": "مضبوط على خامسات: C2 – G2 – D3 – A3"
      }),
      role: text({
        "de": "Warmes Fundament & gesangliche Solokantilenen",
        "en": "Rich foundation & lyrical solo melodies",
        "fr": "Assise profonde & grandes mélodies lyriques",
        "es": "Base profunda y grandes melodías líricas",
        "it": "Base profonda e grandi melodie liriche",
        "nl": "Warm fundament & zangerige solomelodieën",
        "pl": "Aksamitny fundament i liryczne partie solowe",
        "tr": "Derin temel ve büyük lirik melodiler",
        "uk": "Оксамитовий фундамент і ліричні соло",
        "ur": "بھرپور بنیاد اور گنگناتی سولو دھنیں",
        "ar": "الأساس العميق والألحان الغنائية الكبرى"
      }),
      earTip: text({
        "de": "Kommt der menschlichen Gesangsstimme verblüffend nahe – tief sonor und knorrig, hoch warm und leidenschaftlich.",
        "en": "Uncannily close to the human singing voice — deep, resonant, and earthy down low; warm and passionate up high.",
        "fr": "Étonnamment proche de la voix humaine — grave sonore et boisé en bas, chaud et passionné dans l’aigu.",
        "es": "Asombrosamente cercano a la voz humana: grave sonoro y robusto abajo, cálido y apasionado en lo agudo.",
        "it": "Sorprendentemente vicino alla voce umana: sonoro e ricco nel grave, caldo e appassionato nell’acuto.",
        "nl": "Komt verbluffend dicht bij de menselijke zangstem – diep, sonoor en aards in de laagte; warm en hartstochtelijk in de hoogte.",
        "pl": "Zdumiewająco bliska ludzkiemu głosowi — w dole soczysta i głęboka, w górze ciepła i żarliwa.",
        "tr": "İnsan sesine şaşırtıcı derecede yakın — peste tok ve gür, tizde sıcak ve tutkulu.",
        "uk": "Напрочуд близька до людського голосу — внизу сонорна й густа, угорі тепла та пристрасна.",
        "ur": "انسانی گلوکاری کی آواز کے حیران کن حد تک قریب — نیچے گہرا اور گھمبیر، اوپر گرم اور پُرجوش۔",
        "ar": "يقترب بشكل مذهل من الصوت البشري الغنائي — رخيم وجزِل في الجهير، دافئ ومفعم بالعاطفة في العالي."
      }),
      desc: text({
        "de": "Klingt exakt eine Oktave tiefer als die Bratsche und kommt dem menschlichen Stimmumfang enorm nahe. Im Bass liefert es sonore Fülle, auf der obersten A-Saite singt es leidenschaftliche, fast tenoral-baritonale Solomelodien.",
        "en": "One full octave below the viola and remarkably close to the human vocal range. Its low strings supply deep warmth while its top A string sings aching, baritone-to-tenor solos.",
        "fr": "Une octave entière sous l’alto et remarquablement proche de la voix humaine. Ses cordes graves offrent un socle chaleureux tandis que sa corde de La chante d’émouvants solos de baryton à ténor.",
        "es": "Una octava entera por debajo de la viola y notablemente cercano a la voz humana. Sus cuerdas graves ofrecen una base cálida, mientras que su cuerda La canta emotivos solos de barítono a tenor.",
        "it": "Un’ottava intera sotto la viola e straordinariamente vicino alla voce umana. Le corde gravi offrono una base calda, mentre la corda di La canta intensi assoli da baritono a tenore.",
        "nl": "Klinkt precies een octaaf lager dan de altviool en komt opvallend dicht bij het menselijk stembereik. De lage snaren zorgen voor sonore warmte, terwijl de hoogste A-snaar hartstochtelijke, bariton- tot tenorachtige solo's zingt.",
        "pl": "O całą oktawę niższa od altówki i zadziwiająco bliska skali ludzkiego głosu. Dolne struny niosą głębokie ciepło, a struna A śpiewa przejmujące solówki w rejestrze tenorowym i barytonowym.",
        "tr": "Viyoladan tam bir oktav pes ve insan sesine olağanüstü yakındır. Pes telleri sıcak bir temel sunarken, La teli baritondan tenora uzanan yoğun sololar söyler.",
        "uk": "На цілу октаву нижча за альт і дивовижно близька до діапазону людського голосу. Нижні струни дають глибоке тепло, а верхня струна Ля співає проникливі тенорові й баритональні соло.",
        "ur": "وائولا سے پورا ایک آکٹیو نیچے اور انسانی آواز کے بے حد قریب۔ نچلے تار گہرا سہارا دیتے ہیں جبکہ اوپر والا A تار دل چھونے والی سولو دھنیں گاتا ہے۔",
        "ar": "أخفض بأوكتاف كامل من الفيولا، وقريب على نحو مدهش من مدى الصوت البشري. تمنح أوتاره الجهيرة دفئاً راسخاً، بينما يغني وتر A العلوي مقاطع منفردة مؤثرة تمتد من الباريتون إلى التينور."
      }),
      demos: [
        {
          label: text({
            "de": "Cello-Kantilene (Legato)",
            "en": "Cello Cantilena (Legato)",
            "fr": "Cantilène de violoncelle (Legato)",
            "es": "Cantilena de violonchelo (legato)",
            "it": "Cantilena di violoncello (legato)",
            "nl": "Cellocantilene (legato)",
            "pl": "Kantylena wiolonczeli (legato)",
            "tr": "Çello kantileni (legato)",
            "uk": "Кантилена віолончелі (Legato)",
            "ur": "چیلّو غنائی دھن (Legato)",
            "ar": "جملة غنائية للتشيلو (Legato)"
          }),
          style: "cello",
          notes: "C2,G2,E3,D3,C3,G3",
          dur: 1.05,
          step: 370,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Kontrabass",
        "en": "Double Bass (Upright Bass)",
        "fr": "Contrebasse",
        "es": "Contrabajo",
        "it": "Contrabbasso",
        "nl": "Contrabas",
        "pl": "Kontrabas",
        "tr": "Kontrbas",
        "uk": "Контрабас",
        "ur": "ڈبل باس (Upright Bass)",
        "ar": "الكونتراباص (Double Bass)"
      }),
      icon: variants({de: "inst-double-bass"}),
      tag: text({
        "de": "Tiefen-Fundament",
        "en": "Sub Foundation",
        "fr": "Fondation sub-grave",
        "es": "Base subgrave",
        "it": "Base sub-grave",
        "nl": "Laag fundament",
        "pl": "Subfundament",
        "tr": "Sub-pes temel",
        "uk": "Суб-фундамент",
        "ur": "گہری بنیاد (Sub)",
        "ar": "أساس الترددات العميقة"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "E₁ (bzw. C₁) – g¹ (klingend)",
        "en": "E1 (or C1 w/ extension) – G4",
        "fr": "Mi1 (ou Do1 avec rallonge) – Sol4",
        "es": "Mi1 (o Do1 con extensión) – Sol4",
        "it": "Mi1 (o Do1 con estensione) – Sol4",
        "nl": "E1 (of C1 met extensie) – G4",
        "pl": "E₁ (lub C₁ z przedłużką) – g¹",
        "tr": "Mi1 (uzatmayla Do1) – Sol4",
        "uk": "E1 (або C1 з екстендером) – G4",
        "ur": "E1 (یا C1) – G4",
        "ar": "E1 (أو C1 بالتمديد) – G4"
      }),
      rangeMidi: variants({de: [28, 67]}),
      tuning: text({
        "de": "Quarten: E₁ – A₁ – D – G",
        "en": "Tuned in 4ths: E1 – A1 – D2 – G2",
        "fr": "Accordée par quartes : Mi1 – La1 – Ré2 – Sol2",
        "es": "Afinado por cuartas: Mi1 – La1 – Re2 – Sol2",
        "it": "Accordato per quarte: Mi1 – La1 – Re2 – Sol2",
        "nl": "Gestemd in kwarten: E1 – A1 – D2 – G2",
        "pl": "Kwarty czyste: E₁ – A₁ – D – G",
        "tr": "Dörtlülerle akortlu: Mi1 – La1 – Re2 – Sol2",
        "uk": "Стрій по квартах: E1 – A1 – D2 – G2",
        "ur": "فورتھس میں ٹیون: E1 – A1 – D2 – G2",
        "ar": "مضبوط على رابعات: E1 – A1 – D2 – G2"
      }),
      role: text({
        "de": "Orchester-Basis & Jazz Walking-Bass",
        "en": "Orchestral bass & jazz walking bass",
        "fr": "Basse d’orchestre & walking bass jazz",
        "es": "Bajo de orquesta y walking bass de jazz",
        "it": "Basso d’orchestra e walking bass jazz",
        "nl": "Orkestbasis & jazz walking bass",
        "pl": "Bas orkiestrowy i jazzowy walking bass",
        "tr": "Orkestra bası ve caz yürüyen bas (walking bass)",
        "uk": "Оркестровий бас і джазовий «крокуючий бас»",
        "ur": "آرکسٹرا باس اور جاز واکنگ باس",
        "ar": "باص الأوركسترا والباص الماشي في الجاز (Walking Bass)"
      }),
      earTip: text({
        "de": "Tiefes, erdiges Grollen mit dem Bogen oder runder, holziger Puls im gezupften Jazz-Walking-Bass.",
        "en": "Deep, earthy growl under the bow, or a round, woody pulse when plucked in a jazz walking bassline.",
        "fr": "Grondement profond et terrien à l’archet, ou pulsation ronde et boisée dans un walking bass jazz pincé.",
        "es": "Rugido profundo y terroso con arco, o pulso redondo y amaderado en un walking bass de jazz pulsado.",
        "it": "Brontolio profondo e terreno con l’arco, oppure pulsazione rotonda e legnosa nel walking bass pizzicato del jazz.",
        "nl": "Een diep, aards grommen met de strijkstok, of een ronde, houtachtige puls bij een getokkelde jazz-walking-bass.",
        "pl": "Głębokie, ziemiste mruczenie pod smyczkiem albo okrągły, drewniany puls w szarpanym jazzowym walking basie.",
        "tr": "Yayla derin ve topraksı bir uğultu; cazdaki pizzicato walking bass'ta ise yuvarlak, ahşap bir nabız.",
        "uk": "Глибокий, землистий гул зі смичком або округлий дерев’яний пульс у щипковому джазовому Walking Bass.",
        "ur": "کمان کے ساتھ گہری، زمینی گرج یا انگلی سے چھیڑے گئے جاز واکنگ باس میں گول، لکڑی جیسی نبض۔",
        "ar": "هدير أرضي عميق بالقوس، أو نبض خشبي مستدير عند النقر في الباص الماشي للجاز."
      }),
      desc: text({
        "de": "Wird wegen der großen Abstände für die linke Hand meist <em>in Quarten</em> statt Quinten gestimmt und klingt <strong>eine Oktave tiefer</strong> als notiert. Während er im Orchester meist mit dem Bogen tiefe Grundtöne trägt, dominiert im Jazz und Acoustic-Pop das gezupfte Pizzicato (Walking Bass).",
        "en": "Tuned <em>in 4ths</em> rather than 5ths to keep finger stretches playable, sounding <strong>one octave lower</strong> than written. Bowed slowly it gives orchestras vast depth; plucked pizzicato it drives jazz and acoustic swing.",
        "fr": "Accordée <em>en quartes</em> plutôt qu’en quintes pour garder des écarts jouables à la main gauche, elle sonne <strong>une octave plus bas</strong> qu’écrit. À l’archet elle offre une profondeur majestueuse ; en pizzicato elle propulse le jazz et le swing.",
        "es": "Afinado <em>en cuartas</em> en lugar de en quintas para mantener distancias tocables con la mano izquierda, suena <strong>una octava más grave</strong> de lo escrito. Con arco ofrece una profundidad majestuosa; en pizzicato impulsa el jazz y el swing.",
        "it": "Accordato <em>per quarte</em> anziché per quinte per mantenere distanze comode per la mano sinistra, suona <strong>un’ottava più grave</strong> di quanto scritto. Con l’arco offre una profondità maestosa; in pizzicato spinge il jazz e lo swing.",
        "nl": "Wordt vanwege de grote vingerafstanden meestal <em>in kwarten</em> in plaats van kwinten gestemd en klinkt <strong>een octaaf lager</strong> dan genoteerd. Gestreken geeft hij het orkest een enorm diep fundament; getokkeld (pizzicato) drijft hij als walking bass jazz en akoestische muziek aan.",
        "pl": "Strojony <em>kwartami</em> zamiast kwint dla wygodniejszych zasięgów lewej ręki; brzmi o <strong>oktawę niżej</strong> niż w zapisie nutowym. Prowadzony smyczkiem daje orkiestrze potężną głębię, a szarpany pizzicato napędza jazz i swing.",
        "tr": "Sol el mesafelerini rahat tutmak için beşli yerine <em>dörtlü</em> aralıklarla akortlanır ve yazıldığından <strong>bir oktav pes</strong> tınlar. Yayla görkemli bir derinlik sunar; pizzicato ile caz ve swing'i ileri iter.",
        "uk": "Настроєний <em>по квартах</em> замість квінт, щоб зручніше було дотягуватися пальцями; звучить на <strong>октаву нижче</strong> написаного в нотах. Повільним смичком надає оркестру монументальної глибини, а щипком піцикато качає джаз і свінг.",
        "ur": "انگلیوں کی رسائی کے لیے ففتھس کے بجائے <em>فورتھس میں ٹیون</em> ہوتا ہے اور لکھے سے <strong>ایک آکٹیو نیچے</strong> بجتا ہے۔ کمان سے گہری گونج اور انگلی سے جاز کا جھول دیتا ہے۔",
        "ar": "يُضبط على مسافات <em>الرابعة</em> بدلاً من الخامسة لتبقى مسافات أصابع اليد اليسرى مريحة، ويُسمع <strong>أخفض بأوكتاف</strong> مما هو مكتوب. بالقوس يمنح الأوركسترا عمقاً مهيباً، وبالنقر (Pizzicato) يدفع موسيقى الجاز والسوِينغ للأمام."
      }),
      demos: [
        {
          label: text({
            "de": "Kontrabass Arco (Orchester)",
            "en": "Double Bass Arco (Orchestral)",
            "fr": "Contrebasse Arco (Orchestral)",
            "es": "Contrabajo con arco (orquestal)",
            "it": "Contrabbasso con arco (orchestrale)",
            "nl": "Contrabas arco (orkest)",
            "pl": "Kontrabas arco (orkiestra)",
            "tr": "Yaylı kontrbas (orkestral)",
            "uk": "Контрабас смичком (Оркестр)",
            "ur": "ڈبل باس آرکو (آرکسٹرا)",
            "ar": "كونتراباص بالقوس (أوركسترالي)"
          }),
          style: "contrabass",
          notes: "E1,A1,D2,G2",
          dur: 1.05,
          step: 420,
          articulation: "legato"
        },
        {
          label: text({
            "de": "Jazz Walking-Bass (Pizzicato)",
            "en": "Jazz Walking Bass (Pizzicato)",
            "fr": "Walking Bass Jazz (Pizzicato)",
            "es": "Walking bass de jazz (pizzicato)",
            "it": "Walking bass jazz (pizzicato)",
            "nl": "Jazz walking bass (pizzicato)",
            "pl": "Jazzowy walking bass (pizzicato)",
            "tr": "Caz walking bass (pizzicato)",
            "uk": "Джазовий Walking Bass (Pizzicato)",
            "ur": "جاز واکنگ باس (پِزیکاٹو)",
            "ar": "باص جاز ماشٍ (Pizzicato)"
          }),
          style: "pizzicato",
          notes: "C2,E2,G2,A2,Bb2,A2,G2,E2",
          dur: 0.42,
          step: 270
        }
      ]
    },
    {
      name: text({
        "de": "Viola da Gamba, Hardangerfiedel & E-Geige",
        "en": "Viola da Gamba, Hardanger Fiddle & Electric Violin",
        "fr": "Viole de gambe, Violon Hardanger & Violon électrique",
        "es": "Viola da gamba, violín Hardanger & violín eléctrico",
        "it": "Viola da gamba, violino Hardanger & violino elettrico",
        "nl": "Viola da gamba, hardangerviool & elektrische viool",
        "pl": "Viola da gamba, skrzypce Hardanger i skrzypce elektryczne",
        "tr": "Viola da gamba, Hardanger kemanı & elektro keman",
        "uk": "Віола да ґамба, хардангерфеле й електроскрипка",
        "ur": "وائولا دا گامبا، ہارڈینگر فِڈل اور الیکٹرک وائلن",
        "ar": "فيولا دا غامبا وكمان هاردانغر والكمان الكهربائي"
      }),
      icon: variants({de: "inst-string-modern"}),
      tag: text({
        "de": "Historisch, Folk & Elektrisch",
        "en": "Historical, Folk & Electric",
        "fr": "Historique, Folk & Électrique",
        "es": "Histórico, folk & eléctrico",
        "it": "Storico, folk & elettrico",
        "nl": "Historisch, folk & elektrisch",
        "pl": "Historyczne, folkowe i elektryczne",
        "tr": "Tarihsel, folk & elektrikli",
        "uk": "Історичні, фолк та електричні",
        "ur": "تاریخی، لوک اور الیکٹرک",
        "ar": "تاريخي، فولكلوري وكهربائي"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "D – e⁴ (je nach Bauform)",
        "en": "D2 – E7 (depending on build)",
        "fr": "Ré2 – Mi7 (selon le modèle)",
        "es": "Re2 – Mi7 (según el modelo)",
        "it": "Re2 – Mi7 (a seconda del modello)",
        "nl": "D2 – E7 (afhankelijk van de bouw)",
        "pl": "D – e⁴ (zależnie od odmiany)",
        "tr": "Re2 – Mi7 (modele göre)",
        "uk": "D2 – E7 (залежно від моделі)",
        "ur": "D2 – E7 (ساخت کے مطابق)",
        "ar": "D2 – E7 (حسب الطراز)"
      }),
      rangeMidi: variants({de: [38, 100]}),
      tuning: text({
        "de": "Gamba: 6–7 Saiten mit Bünden • E-Geige: wie Violine",
        "en": "Gamba: 6–7 fretted strings • Electric Violin: same as violin",
        "fr": "Gambe : 6–7 cordes frettées • Violon électrique : comme le violon",
        "es": "Gamba: 6–7 cuerdas con trastes • violín eléctrico: como el violín",
        "it": "Gamba: 6–7 corde con tasti • Elettrico: come il violino",
        "nl": "Gamba: 6–7 snaren met fretten • Elektrische viool: zoals een viool",
        "pl": "Gamba: 6–7 strun z progami • Elektryczne: jak skrzypce",
        "tr": "Gamba: perdeli 6–7 tel • Elektro: kemanla aynı",
        "uk": "Ґамба: 6–7 струн із ладами • Електроскрипка: як скрипка",
        "ur": "گامبا: 6–7 فریٹ والے تار • الیکٹرک وائلن: وائلن کی طرح",
        "ar": "غامبا: 6–7 أوتار بدساتين • الكمان الكهربائي: كالكمان"
      }),
      role: text({
        "de": "Alte Musik, nordische Folktradition & Bühnen-Rock/Pop",
        "en": "Early music, Nordic folk tradition & live rock/pop",
        "fr": "Musique ancienne, folk nordique & scène rock/pop",
        "es": "Música antigua, tradición folk nórdica y escena rock/pop",
        "it": "Musica antica, tradizione folk nordica e pop/rock dal vivo",
        "nl": "Oude muziek, Scandinavische folktraditie & live rock/pop",
        "pl": "Muzyka dawna, nordycki folk oraz rock i pop sceniczny",
        "tr": "Erken dönem müziği, İskandinav halk geleneği ve sahne rock/pop",
        "uk": "Старовинна музика, північний фолк та сценічний рок/поп",
        "ur": "قدیم موسیقی، نارڈک لوک روایت اور اسٹیج راک/پاپ",
        "ar": "الموسيقى القديمة، التراث الإسكندنافي، والروك/البوب المسرحي"
      }),
      earTip: text({
        "de": "Gamben klingen silbrig-intim und zart; Resonanzsaiten der Hardangerfiedel erzeugen schimmernde Nachklang-Wolken; E-Geigen tragen Effekte wie eine E-Gitarre.",
        "en": "Gambas sound silvery, intimate, and delicate; Hardanger sympathetic strings add a shimmering halo; electric violins take effects like an electric guitar.",
        "fr": "La gambe sonne argentée et intime ; les cordes sympathiques du Hardanger créent un halo chatoyant ; le violon électrique accepte les effets d’une guitare.",
        "es": "La gamba suena plateada e íntima; las cuerdas simpáticas del Hardanger crean un halo centelleante; el violín eléctrico admite efectos como una guitarra.",
        "it": "La viola da gamba suona argentea, intima e delicata; le corde di simpatia dell’Hardanger creano aloni scintillanti; il violino elettrico usa effetti come una chitarra elettrica.",
        "nl": "Gamba's klinken zilverachtig, intiem en verfijnd; de resonantiesnaren van de hardangerviool voegen een glinsterende naklank toe; elektrische violen kunnen net als een elektrische gitaar effecten gebruiken.",
        "pl": "Gamba brzmi srebrzyście, kameralnie i delikatnie; struny rezonansowe Hardangera tworzą lśniącą poświatę; skrzypce elektryczne niosą efekty jak gitara elektryczna.",
        "tr": "Gamba gümüşi, samimi ve narindir; Hardanger'in rezonans telleri parıltılı bir yankı bulutu yaratır; elektro keman elektro gitar gibi efekt taşır.",
        "uk": "Ґамби звучать сріблясто-камерно й делікатно; резонансні струни хардангерфеле творять мерехтливий шлейф; електроскрипки працюють з ефектами, як електрогітара.",
        "ur": "گامبا کی آواز چاندی جیسی نرم اور نجی لگتی ہے؛ ہارڈینگر فِڈل کے ہمنوا تار جھلملاتی گونج بُنتے ہیں؛ الیکٹرک وائلن الیکٹرک گٹار کی طرح ایفیکٹس قبول کرتی ہے۔",
        "ar": "صوت الغامبا فضي وحميمي رقيق؛ أوتار الرنين في هاردانغر تنسج هالة متلألئة؛ والكمان الكهربائي يتفاعل مع المؤثرات كالجيتار الكهربائي."
      }),
      desc: text({
        "de": "Vor der modernen Geigenfamilie dominierten <em>Gamben</em> mit 6–7 Darmsaiten und Bünden die Renaissance- und Barockmusik. In Norwegen bereichert die <em>Hardangerfiedel</em> den Klang über mitschwingende Resonanzsaiten. Moderne <em>E-Geigen</em> und <em>E-Celli</em> verzichten auf den Resonanzkasten und nutzen Tonabnehmer plus Hall, Delay oder Verzerrung.",
        "en": "Before the modern violin family, <em>viols (violas da gamba)</em> with 6–7 gut strings and tied frets ruled Renaissance and Baroque music. In Norway, the <em>Hardanger fiddle</em> enriches its voice with resonating sympathetic strings. Modern <em>electric violins</em> and <em>electric cellos</em> drop the hollow body for pickups plus reverb, delay, or overdrive.",
        "fr": "Avant la famille moderne du violon, les <em>violes de gambe</em> à 6–7 cordes en boyau et frettes dominaient la Renaissance et le Baroque. En Norvège, le <em>violon Hardanger</em> enrichit le son par des cordes sympathiques résonantes. Les <em>violons</em> et <em>violoncelles électriques</em> modernes remplacent la caisse par des micros avec réverbe, delay ou saturation.",
        "es": "Antes de la familia moderna del violín, las <em>violas da gamba</em> de 6–7 cuerdas de tripa con trastes dominaban el Renacimiento y el Barroco. En Noruega, el <em>violín Hardanger</em> enriquece su timbre con cuerdas simpáticas resonantes. Los <em>violines</em> y <em>violonchelos eléctricos</em> modernos prescinden de la caja hueca y usan pastillas con reverb, delay o saturación.",
        "it": "Prima della famiglia moderna del violino, le <em>viole da gamba</em> con 6–7 corde di budello e tasti dominavano il Rinascimento e il Barocco. In Norvegia il <em>violino Hardanger</em> arricchisce il timbro grazie a corde di risonanza. I moderni <em>violini</em> e <em>violoncelli elettrici</em> rinunciano alla cassa acustica e usano pickup con riverbero, delay o distorsione.",
        "nl": "Vóór de moderne vioolfamilie domineerden <em>gamba's (viola da gamba)</em> met 6–7 darmsnaren en gebonden fretten de renaissance- en barokmuziek. In Noorwegen verrijkt de <em>hardangerviool</em> zijn klank met meetrillende resonantiesnaren. Moderne <em>elektrische violen</em> en <em>elektrische cello's</em> hebben geen klankkast meer en gebruiken elementen in combinatie met galm, delay of overdrive.",
        "pl": "Przed współczesną rodziną skrzypcową w renesansie i baroku królowały <em>viole da gamba</em> z 6–7 strunami jelitowymi i progami. W Norwegii <em>skrzypce Hardanger</em> wzbogacają brzmienie dzięki współdrgającym strunom rezonansowym. Nowoczesne <em>skrzypce</em> i <em>wiolonczele elektryczne</em> rezygnują z pudła i korzystają z przetworników oraz pogłosu, delaya lub przesteru.",
        "tr": "Modern keman ailesinden önce Rönesans ve Barok müziğe perdeli, 6–7 bağırsak telli <em>viola da gamba</em>'lar hâkimdi. Norveç'te <em>Hardanger kemanı</em> birlikte titreşen rezonans telleriyle tınıyı zenginleştirir. Modern <em>elektro keman</em> ve <em>elektro çellolar</em> ise gövde yerine manyetik alıcılarla reverb, delay veya overdrive kullanır.",
        "uk": "До появи сучасної скрипкової родини в музиці Ренесансу й бароко панували <em>віоли да ґамба</em> із 6–7 жильними струнами й ладами. У Норвегії <em>хардангерфеле</em> збагачує звук завдяки додатковим резонансним струнам. Сучасні <em>електроскрипки</em> й <em>електровіолончелі</em> не мають резонансного корпусу й поєднують звукознімачі з ревером, ділеєм або овердрайвом.",
        "ur": "جدید وائلن خاندان سے پہلے رینائسانس اور باروک موسیقی میں 6–7 تاروں اور فریٹس والے <em>گامبا</em> ساز چھائے ہوئے تھے۔ ناروے کی <em>ہارڈینگر فِڈل</em> میں نیچے لگے اضافی ہمنوا تار آواز کو رنگین گونج دیتے ہیں۔ جدید <em>الیکٹرک وائلن</em> اور <em>الیکٹرک چیلّو</em> کھوکھلے باکس کے بغیر پک اپس اور ریورب، ڈیلے یا ڈسٹورشن استعمال کرتے ہیں۔",
        "ar": "قبل عائلة الكمان الحديثة سادت آلات <em>فيولا دا غامبا</em> ذات الأوتار الـ 6–7 والدساتين موسيقى النهضة والباروك. وفي النرويج تُثري <em>كمان هاردانغر</em> صوتها بأوتار رنين تعاطفية إضافية. أما <em>الكمان والتشيلو الكهربائيان</em> فيستغنيان عن الصندوق الصوتي لصالح اللاقطات والريفيرب والديلاي والتشويه."
      }),
      demos: [
        {
          label: text({
            "de": "Ätherisches Flageolett hören",
            "en": "Hear Ethereal Harmonics",
            "fr": "Écouter des harmoniques éthérées",
            "es": "Escuchar armónicos etéreos",
            "it": "Ascolta gli armonici eterei",
            "nl": "Beluister etherische flageoletten",
            "pl": "Posłuchaj eterycznych flageoletów",
            "tr": "Büyülü flajole (doğuşkan) dinle",
            "uk": "Почути ефірний флажолет",
            "ur": "آسمانی ہارمونکس (Flageolet) سنیں",
            "ar": "استمع للتوافقيات الأثيرية (Flageolet)"
          }),
          style: "strings-harmonics",
          notes: "E5,B5,E6",
          dur: 1.25,
          step: 440,
          articulation: "legato"
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Wichtige Spieltechniken der Streicher im Hörvergleich",
      "en": "Key String Articulations in Direct Listening Comparison",
      "fr": "Principales articulations des cordes en comparaison directe",
      "es": "Principales articulaciones de cuerda en comparación directa",
      "it": "Principali articolazioni degli archi a confronto",
      "nl": "Belangrijke speeltechnieken bij strijkers in luistervergelijking",
      "pl": "Techniki artykulacyjne smyczkowców w porównaniu słuchowym",
      "tr": "Kulaktan karşılaştırmalı başlıca yaylı teknikleri",
      "uk": "Головні штрихи струнних у слуховому порівнянні",
      "ur": "اسٹرنگز کی اہم تکنیکوں کا سماعتی موازنہ",
      "ar": "أبرز تقنيات الوتريات في مقارنة سمعية مباشرة"
    }),
    facts: [
      {
        title: text({
          "de": "Arco vs. Pizzicato",
          "en": "Arco vs. Pizzicato",
          "fr": "Arco vs Pizzicato",
          "es": "Arco vs. pizzicato",
          "it": "Arco vs. pizzicato",
          "nl": "Arco vs. pizzicato",
          "pl": "Arco vs. pizzicato",
          "tr": "Arco vs. pizzicato",
          "uk": "Arco проти Pizzicato",
          "ur": "Arco بمقابلہ Pizzicato",
          "ar": "Arco مقابل Pizzicato"
        }),
        text: text({
          "de": "<em>Arco</em> bedeutet normal mit dem Bogen gestrichen (langer, tragender Ton). <em>Pizzicato</em> heißt mit dem Finger gezupft (kurz, perkussiv, rund).",
          "en": "<em>Arco</em> means bowed smoothly for sustained lines; <em>pizzicato</em> means plucked with a finger for short, warm percussive notes.",
          "fr": "<em>Arco</em> signifie joué à l’archet pour des lignes tenues et chantantes ; <em>pizzicato</em> signifie pincé du doigt pour des notes courtes, chaudes et percussives.",
          "es": "<em>Arco</em> significa tocado con el arco, para líneas tenidas y cantables; <em>pizzicato</em> significa pulsado con el dedo, para notas cortas, cálidas y percusivas.",
          "it": "<em>Arco</em> indica l’esecuzione con l’archetto, per linee tenute e cantabili; <em>pizzicato</em> indica la corda pizzicata col dito, per note brevi, calde e percussive.",
          "nl": "<em>Arco</em> betekent met de strijkstok gestreken voor lange, dragende tonen; <em>pizzicato</em> betekent met de vinger getokkeld voor korte, warme, percussieve noten.",
          "pl": "<em>Arco</em> to gra smyczkiem dająca śpiewne, ciągnięte linie; <em>pizzicato</em> to szarpnięcie palcem o krótkim, ciepłym i perkusyjnym ataku.",
          "tr": "<em>Arco</em> uzun ve şarkısal çizgiler için yayla çalmayı; <em>pizzicato</em> kısa, sıcak ve vurmalı sesler için teli parmakla çekmeyi ifade eder.",
          "uk": "<em>Arco</em> — гра смичком для плавних тягнучих ліній; <em>pizzicato</em> — щипок пальцем для короткого, теплого перкусійного звуку.",
          "ur": "<em>Arco</em> کا مطلب کمان سے طویل کھینچا سُر؛ <em>Pizzicato</em> کا مطلب انگلی سے چھیڑ کر مختصر گرم ضرب لگانا۔",
          "ar": "يعني <em>Arco</em> العزف بالسحب المتصل للقوس لإنتاج خطوط غنائية ممتدة؛ بينما يعني <em>Pizzicato</em> نقر الوتر بالإصبع لإصدار نغمات قصيرة ودافئة وإيقاعية."
        })
      },
      {
        title: text({
          "de": "Spiccato & Martelé",
          "en": "Spiccato & Martelé",
          "fr": "Spiccato & Martelé",
          "es": "Spiccato & martelé",
          "it": "Spiccato & martellato",
          "nl": "Spiccato & martelé",
          "pl": "Spiccato i martelé",
          "tr": "Spiccato & martelé",
          "uk": "Spiccato і Martelé",
          "ur": "Spiccato اور Martelé",
          "ar": "Spiccato وMartelé"
        }),
        text: text({
          "de": "Springender Bogen, der von der Saite abhebt, für leichte, perlend-schnelle Figuren vs. scharf akzentuierter Bogen-„Hammerschlag“.",
          "en": "<em>Spiccato</em> bounces the bow lightly off the string for sparkling agility; <em>martelé</em> attacks sharply with crisp bite.",
          "fr": "Le <em>spiccato</em> fait rebondir légèrement l’archet sur la corde pour une agilité scintillante ; le <em>martelé</em> attaque avec un mordant sec et précis.",
          "es": "El <em>spiccato</em> hace rebotar ligeramente el arco sobre la cuerda para una agilidad chispeante; el <em>martelé</em> ataca con un mordiente seco y preciso.",
          "it": "Lo <em>spiccato</em> fa rimbalzare leggermente l’arco sulla corda per un’agilità scintillante; il <em>martellato (martelé)</em> attacca con un morso secco e preciso.",
          "nl": "<em>Spiccato</em> laat de strijkstok lichtjes van de snaar opveren voor sprankelende, snelle figuren; <em>martelé</em> zet scherp en krachtig aan als een kleine hamerslag.",
          "pl": "<em>Spiccato</em> polega na sprężystym podskakiwaniu smyczka dla lekkiej, iskrzącej ruchliwości; <em>martelé</em> to ostre, „kute” uderzenia smyczkiem z wyraźnym akcentem.",
          "tr": "<em>Spiccato</em> parıltılı bir çeviklik için yayı tel üzerinde hafifçe sektirir; <em>martelé</em> ise keskin ve net bir atakla vurur.",
          "uk": "<em>Spiccato</em> — легке підстрибування смичка від струни для іскристої жвавості; <em>martelé</em> — різкий акцентований удар із чіткою атакою.",
          "ur": "<em>Spiccato</em> ہلکی اچھلتی کمان سے چمک پیدا کرتا ہے؛ <em>Martelé</em> تیز اور کٹیلا حملہ کرتا ہے۔",
          "ar": "في <em>Spiccato</em> يرتد القوس بخفة فوق الوتر ليمنح رشاقة متلألئة؛ أما <em>Martelé</em> فيضرب الوتر ببداية حادة وحاسمة."
        })
      },
      {
        title: text({
          "de": "Tremolo & Sul ponticello",
          "en": "Tremolo & Sul Ponticello",
          "fr": "Tremolo & Sul Ponticello",
          "es": "Trémolo & sul ponticello",
          "it": "Tremolo & sul ponticello",
          "nl": "Tremolo & sul ponticello",
          "pl": "Tremolo i sul ponticello",
          "tr": "Tremolo & sul ponticello",
          "uk": "Tremolo і Sul Ponticello",
          "ur": "Tremolo اور Sul Ponticello",
          "ar": "Tremolo وSul Ponticello"
        }),
        text: text({
          "de": "Rasendes Hin- und Herstreichen erzeugt flirrende Spannung (Filmmusik). Streichen direkt am Steg (<em>sul ponticello</em>) klingt glasig und gespenstisch obertonreich.",
          "en": "Rapid back-and-forth bow strokes create shivering suspense (classic film tension). Bowing right by the bridge (<em>sul ponticello</em>) turns glassy and ghostly.",
          "fr": "De rapides allers-retours d’archet créent un frémissement de suspense (classique au cinéma). Jouer tout près du chevalet (<em>sul ponticello</em>) rend le timbre vitreux et fantomatique.",
          "es": "Rápidos movimientos de ida y vuelta del arco crean un temblor de suspense (un clásico del cine). Tocar muy cerca del puente (<em>sul ponticello</em>) vuelve el timbre vidrioso y fantasmal.",
          "it": "Rapidi movimenti avanti e indietro dell’arco creano un brivido di suspense (un classico del cinema). Suonare vicinissimo al ponticello (<em>sul ponticello</em>) rende il timbro vitreo e spettrale.",
          "nl": "Razendsnel heen en weer strijken wekt zinderende spanning op (klassieke filmmuziek). Vlak bij de kam strijken (<em>sul ponticello</em>) klinkt glazig en spookachtig boventoonrijk.",
          "pl": "Szybkie drżenie smyczka w miejscu buduje napięcie filmowe (<em>tremolo</em>). Gra tuż przy podstawku (<em>sul ponticello</em>) wydobywa szklane, niesamowite brzmienie.",
          "tr": "Yayın hızla ileri geri hareketi gerilim ürpertisi yaratır (sinema klasiği). Köprüye çok yakın çalmak (<em>sul ponticello</em>) tınıyı camsı ve hayaletimsi yapar.",
          "uk": "Швидкий рух смичком туди-сюди створює тремтливу тривогу (улюблений кіноефект). Гра біля самої підставки (<em>sul ponticello</em>) дає скляний, примарний тембр.",
          "ur": "کمان کو تیزی سے آگے پیچھے چلانا فلمی سسپنس بناتا ہے۔ برِج کے قریب بجانا (<em>sul ponticello</em>) شیشے جیسی سحر انگیز آواز نکالتا ہے۔",
          "ar": "تخلق حركة القوس السريعة ذهاباً وإياباً ارتعاشاً مشحوناً بالتوتر (كلاسيكية موسيقى الأفلام). والعزف ملاصقاً للفرس (<em>Sul Ponticello</em>) يحوّل الصوت إلى طابع زجاجي وشبحي."
        })
      },
      {
        title: text({
          "de": "Flageolett & Con sordino",
          "en": "Harmonics & Con Sordino",
          "fr": "Harmoniques & Con Sordino",
          "es": "Armónicos & con sordino",
          "it": "Armonici & con sordina",
          "nl": "Flageolet & con sordino",
          "pl": "Flageolety i con sordino",
          "tr": "Doğuşkanlar (flajole) & sordino",
          "uk": "Флажолети й Con Sordino",
          "ur": "Harmonics اور Con Sordino",
          "ar": "التوافقيات (Flageolet) وكاتم الصوت (Sordino)"
        }),
        text: text({
          "de": "Leichtes Aufsetzen des Fingers an Schwingungsknoten (Halbierung/Drittelung) isoliert reine, ätherische Obertöne. Ein Dämpfer (<em>Sordino</em>) auf dem Steg macht den Klang seidig-verhalten.",
          "en": "Touching the string lightly at node points isolates eerie, bell-like overtones. Clipping a mute (<em>con sordino</em>) onto the bridge veils the tone into silk.",
          "fr": "Effleurer la corde sur ses nœuds vibratoires isole des sons flûtés cristallins. Poser une sourdine (<em>con sordino</em>) sur le chevalet voile le timbre d’un reflet soyeux.",
          "es": "Rozar la cuerda en sus nodos de vibración aísla sonidos aflautados y cristalinos. Poner una sordina (<em>con sordino</em>) sobre el puente vela el timbre con un reflejo sedoso.",
          "it": "Sfiorare la corda nei suoi nodi di vibrazione isola suoni flautati e cristallini. Applicare una sordina (<em>con sordina</em>) sul ponticello vela il timbro di un riflesso setoso.",
          "nl": "Het licht aanraken van de snaar op trillingsknopen isoleert zuivere, klokachtige boventonen. Een demper (<em>con sordino</em>) op de kam maakt de klank zijdezacht en ingetogen.",
          "pl": "Lekki dotyk w węzłach fali wyzwala kryształowe alikwoty. Tłumik na podstawku (<em>con sordino</em>) otula brzmienie jedwabistą mgiełką.",
          "tr": "Tele titreşim düğüm noktalarında hafifçe dokunmak flütümsü, kristal sesler çıkarır. Köprüye susturucu (<em>con sordino</em>) takmak tınıyı ipeksi bir tülle örter.",
          "uk": "Легкий дотик у вузлах струни видобуває кришталеві обертони. Судінка на підставці (<em>con sordino</em>) вкриває звук ніжною шовковою вуаллю.",
          "ur": "تار کے گرہ نقاط کو ہلکا چھونے سے گھنٹی جیسے سُر نکلتے ہیں۔ برِج پر مِیوٹ لگانا آواز کو ریشمی بنا دیتا ہے۔",
          "ar": "لمس الوتر بخفة عند نقاط العقد الاهتزازية يُخرج نغمات بلورية شبيهة بالفلوت. وتركيب كاتم الصوت (<em>Con Sordino</em>) على الفرس يغلف الطابع الصوتي بوشاح حريري."
        })
      }
    ],
    demos: [
      {
        label: text({
          "de": "Arco (gestrichen)",
          "en": "Arco (Bowed)",
          "fr": "Arco (à l’archet)",
          "es": "Arco (frotado)",
          "it": "Arco (con archetto)",
          "nl": "Arco (gestreken)",
          "pl": "Arco (smyczkiem)",
          "tr": "Arco (yaylı)",
          "uk": "Arco (смичком)",
          "ur": "Arco (کمان سے)",
          "ar": "Arco (بالقوس)"
        }),
        style: "violin",
        notes: "D4,F#4,A4,D5",
        dur: 0.9,
        step: 300,
        articulation: "legato"
      },
      {
        label: text({
          "de": "Spiccato (springend)",
          "en": "Spiccato (Bouncing)",
          "fr": "Spiccato (rebondissant)",
          "es": "Spiccato (saltado)",
          "it": "Spiccato (rimbalzato)",
          "nl": "Spiccato (springend)",
          "pl": "Spiccato (skaczące)",
          "tr": "Spiccato (seken yay)",
          "uk": "Spiccato (підстрибуючи)",
          "ur": "Spiccato (اچھلتی کمان)",
          "ar": "Spiccato (قوس مرتد)"
        }),
        style: "violin",
        notes: "D4,F#4,A4,D5,A4,F#4",
        dur: 0.4,
        step: 190,
        articulation: "staccato"
      },
      {
        label: text({
          "de": "Tremolo (Spannung)",
          "en": "Tremolo (Suspense)",
          "fr": "Tremolo (Suspense)",
          "es": "Trémolo (suspense)",
          "it": "Tremolo (tensione)",
          "nl": "Tremolo (spanning)",
          "pl": "Tremolo (napięcie)",
          "tr": "Tremolo (gerilim)",
          "uk": "Tremolo (напруга)",
          "ur": "Tremolo (سسپنس)",
          "ar": "Tremolo (توتر درامي)"
        }),
        style: "strings",
        notes: "D4,F4,A4",
        dur: 1.6,
        step: 0,
        articulation: "tremolo"
      },
      {
        label: text({
          "de": "Con sordino (gedämpft)",
          "en": "Con Sordino (Muted)",
          "fr": "Con sordino (en sourdine)",
          "es": "Con sordino (apagado)",
          "it": "Con sordina (velato)",
          "nl": "Con sordino (gedempt)",
          "pl": "Con sordino (z tłumikiem)",
          "tr": "Con sordino (susturuculu)",
          "uk": "Con sordino (із судінкою)",
          "ur": "Con sordino (میوٹ کے ساتھ)",
          "ar": "Con sordino (بكاتم الصوت)"
        }),
        style: "strings-sordino",
        notes: "D4,F#4,A4,D5",
        dur: 0.95,
        step: 320,
        articulation: "legato"
      }
    ]
  },
  toolLinks: variants({de: [{"type": "ref", "target": "intonation"}, {"type": "tool", "target": "tuner"}]})
});
