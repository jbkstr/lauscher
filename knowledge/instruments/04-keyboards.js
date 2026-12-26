// Lauscher • Wissen – instruments/04-keyboards
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "keyboards", {
  title: text({
    "de": "Tasteninstrumente",
    "en": "Keyboard Instruments",
    "fr": "Instruments à clavier",
    "es": "Instrumentos de teclado",
    "it": "Strumenti a tastiera",
    "nl": "Toetsinstrumenten",
    "pl": "Klawiszowe",
    "tr": "Tuşlu çalgılar",
    "uk": "Клавішні інструменти",
    "ur": "کی بورڈ ساز (Keyboards)",
    "ar": "الآلات ذات المفاتيح",
    sv: "Klaverinstrument"
  }),
  subtitle: text({
    "de": "Hammer, Federkiel, Pfeifenluft, Elektromechanik & Balg",
    "en": "Hammers, plucked quills, organ pipes, electromechanics & bellows",
    "fr": "Marteaux, plectres, tuyaux d’orgue, électromécanique & soufflet",
    "es": "Martillos, púas, tubos de órgano, electromecánica y fuelle",
    "it": "Martelletti, plettri, canne d’organo, elettromeccanica e mantice",
    "nl": "Hamers, getokkelde veren, orgelpijpen, elektromechanica & balg",
    "pl": "Młoteczki, skoczki szarpiące, piszczałki, elektromechanika i miech",
    "tr": "Çekiçler, mızraplar, org boruları, elektromekanik ve körük",
    "uk": "Молоточки, плектри, органні труби, електромеханіка та міх",
    "ur": "ہتھوڑیاں، مضرابی تار، آرگن پائپس، برقی-میکانکی اور دھونکنی",
    "ar": "المطارق، الريش الناتفة، أنابيب الأورغن، الكهروميكانيك والمنفاخ"
  }),
  icon: variants({de: "tool-keyboard"}),
  familyChart: variants({de: true}),
  intro: {
    tag: text({
      "de": "Polyphone Alleskönner",
      "en": "Polyphonic Powerhouses",
      "fr": "Géants polyphoniques",
      "es": "Gigantes polifónicos",
      "it": "Giganti polifonici",
      "nl": "Polyfone alleskunners",
      "pl": "Polifoniczni giganci",
      "tr": "Çoksesli devler",
      "uk": "Поліфонічні велетні",
      "ur": "کثیر آواز طاقتور ساز",
      "ar": "عمالقة تعدد الأصوات"
    }),
    tagClass: "tag-peach",
    chip: text({
      "de": "Tasten-Steuerung",
      "en": "Shared Key Interface",
      "fr": "Même interface à 12 touches",
      "es": "La misma interfaz de 12 teclas",
      "it": "La stessa interfaccia a 12 tasti",
      "nl": "Gedeelde toetsbediening",
      "pl": "Wspólna klawiatura",
      "tr": "Aynı 12 tuşlu arayüz",
      "uk": "Спільна клавіатура",
      "ur": "مشترکہ کی بورڈ نقشہ",
      "ar": "واجهة الـ 12 مفتاحاً نفسها"
    }),
    heading: text({
      "de": "Eine Tastatur – völlig verschiedene Klangwelten",
      "en": "One Keyboard — Completely Different Sound Worlds",
      "fr": "Un seul clavier — des univers sonores radicalement différents",
      "es": "Un solo teclado, universos sonoros completamente distintos",
      "it": "Una sola tastiera, universi sonori completamente diversi",
      "nl": "Eén klavier — totaal verschillende klankwerelden",
      "pl": "Ten sam układ klawiszy — zupełnie różne światy brzmienia",
      "tr": "Tek klavye, bambaşka ses dünyaları",
      "uk": "Одна клавіатура — абсолютно різні звукові світи",
      "ur": "ایک ہی کی بورڈ — بالکل مختلف صوتی دنیائیں",
      "ar": "لوحة مفاتيح واحدة — عوالم صوتية مختلفة كلياً"
    }),
    body: text({
      "de": "Was Klavier, Cembalo, Kirchenorgel, Fender Rhodes und Akkordeon eint, ist allein das Interface: 12 Tasten pro Oktave (7 weiße, 5 schwarze) erlauben einem einzelnen Menschen, gleichzeitig Bass, vollständige Akkorde und Melodie zu spielen. Was unter der Haube beim Tastendruck passiert, unterscheidet sich physikalisch wie Tag und Nacht.",
      "en": "Piano, harpsichord, pipe organ, Fender Rhodes, and accordion all share the same intuitive 12-key octave layout (7 white, 5 black), letting one player cover bass, full chords, and melody at once. Yet what happens under the hood when you press a key differs like night and day physically.",
      "fr": "Piano, clavecin, orgue à tuyaux, Fender Rhodes et accordéon partagent la même géométrie intuitive de 12 touches par octave (7 blanches, 5 noires), permettant à un seul musicien de jouer basse, accords complets et mélodie ensemble. Mais ce qui se passe sous le capot relève de mécanismes physiques opposés.",
      "es": "El piano, el clave, el órgano de tubos, el Fender Rhodes y el acordeón comparten la misma geometría intuitiva de 12 teclas por octava (7 blancas, 5 negras), que permite a una sola persona tocar a la vez bajo, acordes completos y melodía. Pero lo que ocurre detrás de la tecla responde a principios físicos opuestos.",
      "it": "Pianoforte, clavicembalo, organo a canne, Fender Rhodes e fisarmonica condividono la stessa geometria intuitiva di 12 tasti per ottava (7 bianchi, 5 neri), che permette a due mani di suonare insieme basso, accordi e melodia. Ma ciò che accade dietro al tasto risponde a meccanismi fisici opposti.",
      "nl": "Piano, klavecimbel, pijporgel, Fender Rhodes en accordeon delen allemaal dezelfde intuïtieve indeling van 12 toetsen per octaaf (7 witte, 5 zwarte), zodat één speler tegelijk bas, volledige akkoorden en melodie kan spelen. Maar wat er onder de motorkap gebeurt zodra je een toets indrukt, verschilt natuurkundig als dag en nacht.",
      "pl": "Fortepian, klawesyn, organy, Fender Rhodes i akordeon dzielą tę samą intuicyjną klawiaturę 12 klawiszy na oktawę (7 białych, 5 czarnych), aby dwie ręce naraz mogły grać bas, harmonię i melodię. Jednak to, co kryje się za klawiszem, wytwarza dźwięk zupełnie inaczej.",
      "tr": "Piyano, klavsen, borulu org, Fender Rhodes ve akordeon aynı sezgisel 12 tuşlu (7 beyaz, 5 siyah) geometriyi paylaşır; bu sayede iki el aynı anda bas, akor ve melodi çalabilir. Ancak tuşun arkasında olup bitenler birbirinden tamamen farklı fiziksel mekanizmalara dayanır.",
      "uk": "Фортепіано, клавесин, орган, Fender Rhodes і акордеон об’єднує лише інтерфейс: 12 клавіш в октаві (7 білих, 5 чорних) дозволяють одній людині одночасно вести бас, акорди й мелодію. Але фізично за клавішею відбуваються геть різні процеси.",
      "ur": "پیانو، ہارپسی کارڈ، پائپ آرگن، فینڈر روڈز اور اکارڈین سب ایک ہی 12 کنجیوں والے آکٹیو (7 سفید، 5 کالی) پر چلتے ہیں تاکہ ایک ہی نوازندہ بیک وقت باس، کارڈز اور دھن سنبھال سکے — مگر کنجی کے پیچھے ہر ساز کی فزکس دن رات کی طرح مختلف ہے۔",
      "ar": "ما يجمع البيانو والهاربسيكورد وأورغن الأنابيب وفندر رودز والأكورديون هو الواجهة وحدها: 12 مفتاحاً لكل أوكتاف (7 بيضاء و5 سوداء) تتيح لعازف واحد أداء الباص والتآلفات واللحن معاً. أما ما يحدث فيزيائياً خلف المفتاح فيختلف كاختلاف الليل والنهار."
    })
  },
  items: [
    {
      name: text({
        "de": "Klavier & Konzertflügel",
        "en": "Acoustic Upright & Concert Grand Piano",
        "fr": "Piano droit & Piano à queue de concert",
        "es": "Piano vertical & piano de cola de concierto",
        "it": "Pianoforte verticale & pianoforte a coda da concerto",
        "nl": "Akoestische piano & concertvleugel",
        "pl": "Pianino i fortepian koncertowy",
        "tr": "Duvar piyanosu & konser kuyruklu piyano",
        "uk": "Акустичне піаніно й концертний рояль",
        "ur": "ایکوسٹک اپ رائٹ اور کنسرٹ گرینڈ پیانو",
        "ar": "البيانو العمودي وبيانو الحفلات الكبير (Grand Piano)"
      }),
      icon: variants({de: "inst-grand-piano"}),
      tag: text({
        "de": "Saiten angeschlagen (Hammermechanik)",
        "en": "Struck Strings (Hammer Action)",
        "fr": "Cordes frappées (Mécanique à marteaux)",
        "es": "Cuerdas percutidas (mecánica de martillos)",
        "it": "Corde percosse (meccanica a martelletti)",
        "nl": "Aangeslagen snaren (hamermechaniek)",
        "pl": "Uderzenie w struny (mechanizm młoteczkowy)",
        "tr": "Vurmalı teller (çekiç mekanizması)",
        "uk": "Удар по струнах (молоточкова механіка)",
        "ur": "ہتھوڑی کی ضرب والے تار",
        "ar": "أوتار مطروقة (آلية المطارق)"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "A₂ – c⁵ (88 Tasten • 27,5 – 4.186 Hz)",
        "en": "A0 – C8 (88 Keys • 27.5 – 4,186 Hz)",
        "fr": "La0 – Do8 (88 touches • 27,5 – 4 186 Hz)",
        "es": "La0 – Do8 (88 teclas • 27,5 – 4186 Hz)",
        "it": "La0 – Do8 (88 tasti • 27,5 – 4186 Hz)",
        "nl": "A0 – C8 (88 toetsen • 27,5 – 4.186 Hz)",
        "pl": "A₂ – c⁵ (88 klawiszy • 27,5 – 4186 Hz)",
        "tr": "La0 – Do8 (88 tuş • 27,5 – 4186 Hz)",
        "uk": "A0 – C8 (88 клавіш • 27,5 – 4186 Гц)",
        "ur": "A0 – C8 (88 کنجیاں • 27.5 – 4,186 Hz)",
        "ar": "A0 – C8 (88 مفتاحاً • 27.5 – 4186 Hz)"
      }),
      rangeMidi: variants({de: [21, 108]}),
      tuning: text({
        "de": "Gleichstufig temperiert (ca. 230 Saiten)",
        "en": "12-TET with stretch tuning (~230 strings)",
        "fr": "Tempérament égal étiré (~230 cordes)",
        "es": "Temperamento igual estirado (~230 cuerdas)",
        "it": "Temperamento equabile stirato (~230 corde)",
        "nl": "12-toons gelijkzwevend met spreiding (~230 snaren)",
        "pl": "12-TET z rozciągniętym strojem (~230 strun)",
        "tr": "Esnetilmiş eşit tampere (~230 tel)",
        "uk": "12-TET із розтягнутим строєм (~230 струн)",
        "ur": "12-TET مع اسٹریچ ٹیوننگ (~230 تار)",
        "ar": "تعديل متساوٍ ممتد (~230 وتراً)"
      }),
      role: text({
        "de": "Universal-Instrument in Klassik, Jazz, Pop & Komposition",
        "en": "Universal workhorse of classical, jazz, pop & songwriting",
        "fr": "Piliers universels du classique, du jazz, de la pop & de la composition",
        "es": "Pilar universal de la música clásica, el jazz, el pop y la composición",
        "it": "Pilastro universale di classica, jazz, pop e composizione",
        "nl": "Universeel werkpaard in klassiek, jazz, pop & compositie",
        "pl": "Uniwersalny lider klasyki, jazzu, popu i kompozycji",
        "tr": "Klasik, caz, pop ve besteciliğin evrensel dayanağı",
        "uk": "Універсал класики, джазу, попу й композиції",
        "ur": "کلاسیکل، جاز، پاپ اور کمپوزنگ کا ہمہ گیر مرکز",
        "ar": "الركيزة العالمية للكلاسيك والجاز والبوب والتأليف"
      }),
      earTip: text({
        "de": "Klarer, dynamischer Hammer-Anschlag gefolgt von einem natürlichen, langen Ausklang – extrem variabel von flüsterleise bis kraftvoll.",
        "en": "Clear, dynamic hammer attack followed by a long, natural decay — wildly expressive from whisper-soft to thunderous.",
        "fr": "Attaque franche et dynamique du marteau suivie d’une longue résonance naturelle — du murmure à la puissance orchestrale.",
        "es": "Ataque claro y dinámico del martillo seguido de un largo decaimiento natural: desde el susurro hasta la máxima potencia.",
        "it": "Attacco netto e dinamico del martelletto seguito da un lungo decadimento naturale, dal sussurro al fortissimo.",
        "nl": "Heldere, dynamische hameraanslag gevolgd door een lange, natuurlijke uitklank — enorm expressief van fluisterzacht tot donderend.",
        "pl": "Wyraźny, dynamiczny atak młoteczka, po którym następuje naturalne, długie wybrzmiewanie — od szeptu aż po potężne forte.",
        "tr": "Net ve dinamik çekiç vuruşunun ardından gelen uzun, doğal sönüm — fısıltıdan güçlü forteye son derece esnek.",
        "uk": "Чітка, динамічна атака молоточка з природним довгим згасанням — від ледь чутного піанісимо до могутнього форте.",
        "ur": "واضح، جاندار ہتھوڑی کی ضرب جس کے بعد فطری لمبی گونج آہستہ بجھتی ہے — سرگوشی سے گرج تک بے پناہ لچک۔",
        "ar": "طرقة مطرقة واضحة وديناميكية يتبعها تلاشي طبيعي طويل — متدرج بحرية من الهمس إلى القوة الكاملة."
      }),
      desc: text({
        "de": "Filzbezogene Hämmer <strong>schlagen</strong> gegen gespannte Stahlsaiten (im Diskant je 3 Chor-Saiten pro Ton!) und fallen sofort zurück, damit die Saite frei schwingt. Das rechte <em>Haltepedal</em> hebt alle Dämpfer gleichzeitig: ungespielte Saiten schwingen durch Obertöne sympathisch mit und schaffen ein leuchtendes Klangbad.",
        "en": "Felt-tipped hammers <strong>strike</strong> high-tension steel strings (up to 3 unison strings per note!) and rebound instantly so strings ring freely. Pressing the right <em>sustain pedal</em> lifts every damper simultaneously, letting unplayed strings shimmer in sympathetic resonance.",
        "fr": "Des marteaux garnis de feutre <strong>frappent</strong> des cordes d’acier très tendues (jusqu’à 3 cordes à l’unisson par note !) et rebondissent aussitôt pour les laisser vibrer librement. La <em>pédale forte</em> lève tous les étouffoirs ensemble, faisant briller les cordes non jouées par résonance sympathique.",
        "es": "Unos martillos forrados de fieltro <strong>golpean</strong> cuerdas de acero muy tensas (¡hasta 3 cuerdas al unísono por nota!) y rebotan enseguida para dejarlas vibrar libremente. El <em>pedal de resonancia</em> levanta todos los apagadores a la vez y hace brillar por simpatía las cuerdas que no se tocan.",
        "it": "Martelletti rivestiti di feltro <strong>percuotono</strong> corde d’acciaio ad alta tensione (fino a 3 corde all’unisono per nota!) e rimbalzano subito per lasciarle vibrare liberamente. Il <em>pedale di risonanza</em> solleva tutti gli smorzatori insieme facendo vibrare per simpatia anche le corde non percosse.",
        "nl": "Met vilt beklede hamers <strong>slaan</strong> tegen strak gespannen stalen snaren (tot 3 eenstemmige snaren per noot!) en veren direct terug zodat de snaren vrij kunnen trillen. Als je het rechter <em>sustainpedaal</em> indrukt, gaan alle dempers tegelijk omhoog, waardoor ongespeelde snaren door boventonen sympathisch meetrillen.",
        "pl": "Filcowe młoteczki <strong>uderzają</strong> w mocno napięte stalowe struny (nawet 3 na jedną nutę!) i natychmiast odskakują, pozwalając im swobodnie drgać. Prawy <em>pedał sustain</em> podnosi wszystkie tłumiki naraz, wzbudzając bogaty rezonans sąsiednich strun.",
        "tr": "Keçe kaplı çekiçler yüksek gerilimli çelik tellere (nota başına 3 ünison tele kadar!) <strong>vurur</strong> ve serbestçe titreşmeleri için hemen geri seker. <em>Sustain (uzatma) pedalı</em> tüm susturucuları aynı anda kaldırarak vurulmayan tellerin de sempatik titreşimle tınlamasını sağlar.",
        "uk": "Фільцові молоточки <strong>б’ють</strong> по сильно натягнутих сталевих струнах (до 3 струн на ноту!) й миттєво відскакують, щоб струна вільно дзвеніла. Права <em>педаль сустейну</em> піднімає всі демпфери одразу — і вільні струни починають м’яко резонувати у відповідь.",
        "ur": "نمدے کی ہتھوڑیاں کشیدہ فولادی تاروں (ہر نوٹ پر 3 تک یکساں تار!) پر <strong>ضرب لگا کر</strong> فوراً پلٹتی ہیں۔ دایاں <em>سسٹین پیڈل</em> تمام ڈیمپرز اٹھا کر پورے پیانو میں گونج بھر دیتا ہے۔",
        "ar": "<strong>تطرق</strong> مطارق مكسوة باللباد أوتاراً فولاذية عالية الشد (حتى 3 أوتار متطابقة لكل نغمة!) ثم ترتد فوراً لتتركها تهتز بحرية. وترفع <em>دواسة الاستدامة (Sustain)</em> جميع الكواتم معاً فتتناغم الأوتار غير المضروبة بالرنين التعاطفي."
      }),
      demos: [
        {
          label: text({
            "de": "Flügel-Klang (Pedal-Arpeggio)",
            "en": "Grand Piano (Pedal Arpeggio)",
            "fr": "Piano à queue (Arpège avec pédale)",
            "es": "Piano de cola (arpegio con pedal)",
            "it": "Pianoforte a coda (arpeggio con pedale)",
            "nl": "Concertvleugel (pedaal-arpeggio)",
            "pl": "Fortepian (arpeggio z pedałem)",
            "tr": "Kuyruklu piyano (pedallı arpej)",
            "uk": "Рояль (арпеджіо з педаллю)",
            "ur": "گرینڈ پیانو (پیڈل آرپیجیو)",
            "ar": "بيانو كبير (أربيج بالدواسة)"
          }),
          style: "piano",
          notes: "C3,G3,E4,G4,B4,D5",
          dur: 1.25,
          step: 210,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "Cembalo (Harpsichord)",
        "en": "Harpsichord",
        "fr": "Clavecin",
        "es": "Clave (clavecín)",
        "it": "Clavicembalo",
        "nl": "Klavecimbel",
        "pl": "Klawesyn",
        "tr": "Klavsen",
        "uk": "Клавесин",
        "ur": "ہارپسی کارڈ (Harpsichord)",
        "ar": "الهاربسيكورد (Harpsichord / Cembalo)"
      }),
      icon: variants({de: "inst-harpsichord"}),
      tag: text({
        "de": "Saiten gezupft (Kiele / Plektren)",
        "en": "Plucked Strings (Plectra / Quills)",
        "fr": "Cordes pincées (Plectres / Plumes)",
        "es": "Cuerdas pulsadas (púas / plumas)",
        "it": "Corde pizzicate (plettri / penne)",
        "nl": "Getokkelde snaren (plectra / veren)",
        "pl": "Szarpnięcie struny (piórko / plektron)",
        "tr": "Çekmeli teller (mızrap / tüy)",
        "uk": "Щипок струн (плектр / перо)",
        "ur": "چٹکی سے چھیڑے جانے والے تار",
        "ar": "أوتار منتوفة (ريشة / مِضراب)"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "F₁ – f³",
        "en": "F1 – F6",
        "fr": "Fa1 – Fa6",
        "es": "Fa1 – Fa6",
        "it": "Fa1 – Fa6",
        "nl": "F1 – F6",
        "pl": "F₁ – f³",
        "tr": "Fa1 – Fa6",
        "uk": "F1 – F6",
        "ur": "F1 – F6",
        "ar": "F1 – F6"
      }),
      rangeMidi: variants({de: [29, 89]}),
      tuning: text({
        "de": "Oft historische Temperierungen (Werckmeister/Vallotti)",
        "en": "Often historical temperaments (Werckmeister / Vallotti)",
        "fr": "Souvent tempéraments historiques (Werckmeister / Vallotti)",
        "es": "A menudo temperamentos históricos (Werckmeister / Vallotti)",
        "it": "Spesso temperamenti storici (Werckmeister / Vallotti)",
        "nl": "Vaak historische stemmingen (Werckmeister / Vallotti)",
        "pl": "Często historyczne stroje (Werckmeister / Vallotti)",
        "tr": "Çoğunlukla tarihsel akortlar (Werckmeister / Vallotti)",
        "uk": "Часто історичні темперації (Веркмейстер / Валлотті)",
        "ur": "اکثر تاریخی ٹیوننگز (Werckmeister)",
        "ar": "غالباً أنظمة ضبط تاريخية (Werckmeister / Vallotti)"
      }),
      role: text({
        "de": "Barocke Basso-Continuo-Basis & silbriger Anschlag",
        "en": "Baroque basso continuo & crisp silvery attack",
        "fr": "Basse continue baroque & attaque claire argentée",
        "es": "Bajo continuo barroco y ataque claro y plateado",
        "it": "Basso continuo barocco e attacco nitido e argenteo",
        "nl": "Barokke basso continuo & heldere, zilverachtige aanslag",
        "pl": "Barokowe basso continuo i srebrzysty atak",
        "tr": "Barok sürekli bas ve gümüşi, keskin atak",
        "uk": "Бароковий basso continuo й срібляста атака",
        "ur": "باروک دور کی بنیاد اور کرسٹل جیسی تیز ضرب",
        "ar": "الباص المتصل في الباروك وبداية فضية حادة"
      }),
      earTip: text({
        "de": "Metallisch-silbriges, rasches Zupfen mit kurzem Nachklang und kaum Lautstärkeunterschied – sofort barock.",
        "en": "Metallic, silvery, rapid pluck with a short decay and barely any volume change — unmistakably Baroque.",
        "fr": "Pincement métallique, argenté et rapide au déclin bref, presque sans écart de volume — immédiatement baroque.",
        "es": "Pulsación metálica, plateada y ágil con cola corta y apenas variación de volumen: al instante suena barroco.",
        "it": "Pizzico rapido, metallico e argenteo con coda breve e volume quasi uniforme: inconfondibilmente barocco.",
        "nl": "Metaalachtig, zilverig, snel getokkel met een korte uitklank en nauwelijks volumeverschil — onmiskenbaar barok.",
        "pl": "Metalicznie srebrzyste, szybkie szarpnięcie z krótkim wybrzmieniem i niemal stałą głośnością — natychmiast barokowe.",
        "tr": "Kısa sönümlü, neredeyse sabit ses şiddetinde hızlı, metalik ve gümüşi tel çekişi — anında Barok havası.",
        "uk": "Металево-сріблястий, різкий щипок із коротким згасанням і майже однаковою гучністю — одразу впізнаване бароко.",
        "ur": "دھاتی-چاندی جیسی تیز چٹکی، مختصر گونج اور تقریباً یکساں والیوم — سنتے ہی باروک دور کا احساس دلاتا ہے۔",
        "ar": "نتفة فضية معدنية سريعة بتلاشٍ قصير وفارق ضئيل جداً في الشدة — طابع باروكي فوري."
      }),
      desc: text({
        "de": "Statt Hämmer zu werfen, zupft ein kleiner Federkiel (heute Delrin) beim Tastendruck die Saite an. Darum hat der Fingerdruck kaum Einfluss auf die Lautstärke: Dynamik entsteht beim Cembalo durch Registerzüge (4', 8', Koppeln) und durch dichte vs. lichte Akkorde und Verzierungen. Extrem obertonreich und rhythmisch prägnant.",
        "en": "Rather than hammers, a tiny plectrum (traditionally crow quill, now Delrin) <strong>plucks</strong> the string at key press. Finger force barely changes loudness — contrast comes from pulling register stops (4', 8', couplers) and thinning or thickening chords. Rich in bright upper harmonics.",
        "fr": "Au lieu d’un marteau, un minuscule bec (jadis en plume de corbeau, aujourd’hui en Delrin) <strong>pince</strong> la corde au moment de l’enfoncement. La force du doigt change peu le volume — les contrastes viennent des jeux de registres (4', 8', accouplement) et de la densité d’écriture. Très riche en harmoniques aiguës.",
        "es": "En lugar de un martillo, una diminuta púa (antes de pluma de cuervo, hoy de Delrin) <strong>pulsa</strong> la cuerda al bajar la tecla. La fuerza del dedo apenas cambia el volumen: los contrastes vienen de los registros (4', 8', acoplamiento) y de la densidad de la escritura. Muy rico en armónicos agudos.",
        "it": "Invece di un martelletto, un minuscolo plettro (un tempo di penna di corvo, oggi in Delrin) <strong>pizzica</strong> la corda quando abbassi il tasto. La forza del dito cambia pochissimo il volume: i contrasti nascono dai registri (4', 8', unione) e dalla densità della scrittura. Ricchissimo di armonici acuti.",
        "nl": "In plaats van hamers <strong>tokkelt</strong> een klein plectrum (vroeger een kraaienveer, nu Delrin) de snaar aan bij een toetsaanslag. Vingerkracht verandert het volume nauwelijks — contrast ontstaat door registers uit te trekken (4', 8', koppels) en akkoorden dunner of voller te spelen. Rijk aan heldere boventonen.",
        "pl": "Zamiast młoteczków malutkie piórko (dawniej krucze, dziś z delrynu) <strong>szarpie</strong> strunę podczas nacisku. Siła uderzenia niemal nie zmienia głośności — dynamikę buduje się rejestrami (4′, 8′, sprzęganiem manuałów) i gęstością faktury. Niezwykle bogaty w jasne alikwoty.",
        "tr": "Çekiç yerine minik bir mızrap (eskiden kuzgun tüyü, bugün Delrin) tuşa bastığında teli <strong>çeker</strong>. Parmak gücü ses şiddetini neredeyse hiç değiştirmez: zıtlıklar register'lardan (4', 8', birleştirme) ve yazım yoğunluğundan doğar. Tiz doğuşkanlarca çok zengindir.",
        "uk": "Замість молоточків крихітний плектр (колись із воронячого пера, нині з делрину) <strong>щипає</strong> струну при натисканні. Сила удару пальця майже не міняє гучності — динаміка твориться зміною регістрів (4′, 8′, копула) і щільністю фактури. Дуже багатий на яскраві обертони.",
        "ur": "ہتھوڑی کے بجائے ایک باریک مضراب (Plectrum) کنجی دبانے پر تار کو <strong>چھیڑتا</strong> ہے۔ انگلی کی طاقت سے والیوم زیادہ نہیں بدلتا، مگر بالائی اوورٹونز کی چمک بے مثال ہوتی ہے۔",
        "ar": "بدلاً من المطارق، يقوم مِضراب صغير (قديماً من ريش الغراب واليوم من الديلرين) بـ<strong>نتف</strong> الوتر عند الضغط على المفتاح. ولا تكاد قوة الإصبع تغيّر شدة الصوت: بل تنشأ التباينات من السجلات (4'، 8'، الدمج) وكثافة الكتابة. غني جداً بالتوافقيات العليا."
      }),
      demos: [
        {
          label: text({
            "de": "Cembalo-Silberklang",
            "en": "Harpsichord Silver Pluck",
            "fr": "Clavecin (éclat argenté)",
            "es": "Clave (brillo plateado)",
            "it": "Argento del clavicembalo",
            "nl": "Zilverige klavecimbelklank",
            "pl": "Srebrzyste brzmienie klawesynu",
            "tr": "Klavsenin gümüşi tınısı",
            "uk": "Сріблястий щипок клавесина",
            "ur": "ہارپسی کارڈ کی چاندی جیسی ضرب",
            "ar": "رنين الهاربسيكورد الفضي"
          }),
          style: "cembalo",
          notes: "D4,F4,A4,D5,C#5,D5",
          dur: 0.72,
          step: 195,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "Pfeifenorgel & Harmonium",
        "en": "Pipe Organ & Harmonium",
        "fr": "Orgue à tuyaux & Harmonium",
        "es": "Órgano de tubos & armonio",
        "it": "Organo a canne & armonium",
        "nl": "Pijporgel & harmonium",
        "pl": "Organy piszczałkowe i fisharmonia",
        "tr": "Borulu org & armonyum",
        "uk": "Духовий орган і фісгармонія",
        "ur": "پائپ آرگن اور ہارمونیم",
        "ar": "أورغن الأنابيب والهارمونيوم (Pipe Organ & Harmonium)"
      }),
      icon: variants({de: "inst-pipe-organ"}),
      tag: text({
        "de": "Aerophon (Windladen & Register)",
        "en": "Aerophone (Windchest & Stops)",
        "fr": "Aérophone (Sommier à vent & Jeux)",
        "es": "Aerófono (secreto de viento & registros)",
        "it": "Aerofono (somiere & registri)",
        "nl": "Aerofoon (windlade & registers)",
        "pl": "Aerofon (wiatrownica i głosy)",
        "tr": "Aerofon (rüzgâr sandığı & register'lar)",
        "uk": "Аерофон (віндлада й регістри)",
        "ur": "ہوائی ساز (بیلو اور اسٹاپس)",
        "ar": "آلة هوائية (صندوق هواء وسجلات)"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Pedal bis 32' (C₂ ≈ 16,4 Hz) bis 1'-Mixturen",
        "en": "Pedal down to 32' (C0 ≈ 16.4 Hz) up to 1' mixtures",
        "fr": "Pédale jusqu’au 32' (Do0 ≈ 16,4 Hz) et mixtures de 1'",
        "es": "Pedal hasta 32' (Do0 ≈ 16,4 Hz) y mixturas de 1'",
        "it": "Pedale fino a 32' (Do0 ≈ 16,4 Hz) e misture da 1'",
        "nl": "Pedaal tot 32' (C0 ≈ 16,4 Hz) tot 1'-mixturen",
        "pl": "Pedał do 32′ (C₂ ≈ 16,4 Hz) po mikstury 1′",
        "tr": "Pedalda 32' (Do0 ≈ 16,4 Hz) – 1' mikstürler",
        "uk": "Педаль до 32′ (C0 ≈ 16,4 Гц) до мікстур 1′",
        "ur": "پیڈل 32' (C0 ≈ 16.4 Hz) تا 1' مکسچرز",
        "ar": "من دواسة 32' (C0 ≈ 16.4 Hz) حتى 1'"
      }),
      rangeMidi: variants({de: [21, 108]}),
      tuning: text({
        "de": "Labial- & Lingualpfeifen in Fußlagen",
        "en": "Flue & Reed Pipes by Footage",
        "fr": "Tuyaux à bouche & à anche par hauteur de pied",
        "es": "Tubos labiales y de lengüeta por altura en pies",
        "it": "Canne ad anima e ad ancia per altezza in piedi",
        "nl": "Labiaal- & tongwerkpijpen per voetmaat",
        "pl": "Piszczałki wargowe i języczkowe w stopażach",
        "tr": "Ayak boyuna göre dudaklı ve dilli borular",
        "uk": "Лабіальні та язичкові труби за футажем",
        "ur": "فلو اور ریڈ پائپس",
        "ar": "أنابيب شفهية ولسانية حسب الطول بالقدم"
      }),
      role: text({
        "de": "Monumentale Mehrstimmigkeit mit endlosem Sustain",
        "en": "Monumental polyphony with endless sustain",
        "fr": "Polyphonie monumentale à tenue infinie",
        "es": "Polifonía monumental de duración infinita",
        "it": "Polifonia monumentale a tenuta infinita",
        "nl": "Monumentale meerstemmigheid met eindeloze sustain",
        "pl": "Monumentalna polifonia z nieskończonym wybrzmieniem",
        "tr": "Sonsuz uzayan anıtsal çokseslilik",
        "uk": "Монументальна поліфонія з нескінченним сустейном",
        "ur": "لامحدود ٹھہراؤ کے ساتھ عظیم الشان کثیر آوازیت",
        "ar": "تعدد أصوات صرحي باستدامة لا متناهية"
      }),
      earTip: text({
        "de": "Der Ton verklingt nicht nach dem Anschlag, sondern steht gleichmäßig voll im Raum, bis die Taste losgelassen wird.",
        "en": "The note never fades after attack — it fills the room at steady full strength until you lift the key.",
        "fr": "La note ne faiblit jamais après l’attaque : elle remplit l’espace à pleine intensité jusqu’au relâchement de la touche.",
        "es": "La nota no decae tras el ataque: se sostiene uniforme y llena en el espacio hasta que se suelta la tecla.",
        "it": "Il suono non decade dopo l’attacco ma riempie stabilmente lo spazio finché il tasto non viene rilasciato.",
        "nl": "De toon sterft na de aanslag niet uit, maar vult de ruimte op constante volle sterkte tot je de toets loslaat.",
        "pl": "Dźwięk nie gaśnie po naciśnięciu klawisza, lecz stoi pełną mocą w przestrzeni, dopóki nie puścisz klawisza.",
        "tr": "Ses vuruştan sonra sönmez; tuş bırakılana kadar mekânda aynı dolgunlukla dimdik durur.",
        "uk": "Звук не згасає після натискання, а рівномірно й повно стоїть у просторі, доки не відпустиш клавішу.",
        "ur": "سُر ضرب کے بعد مدھم نہیں ہوتا بلکہ کنجی چھوڑنے تک پوری طاقت کے ساتھ فضا میں جما رہتا ہے۔",
        "ar": "لا يتلاشى الصوت بعد الضغط على المفتاح، بل يبقى ثابتاً وممتلئاً في الفضاء حتى ترفع إصبعك."
      }),
      desc: text({
        "de": "Der Organist steuert mit Händen (Manuale) und Füßen (Pedal) Ventile unter hunderten bis tausenden Metall- und Holzpfeifen. <em>Labialpfeifen</em> funktionieren wie Blockflöten, <em>Zungenpfeifen</em> schnarren wie Klarinetten/Trompeten. Ein Ton hält exakt so lange voll laut an, bis man den Finger hebt! Das <strong>Harmonium</strong> erzeugt den Ton dagegen mit durchschlagenden Metallzungen – verwandt mit Akkordeon und Mundharmonika.",
        "en": "Pressing keys and pedals opens valves feeding pressurized air into hundreds or thousands of metal and wood pipes. <em>Flue pipes</em> whistle like giant recorders; <em>reed pipes</em> snarl like clarinets or trumpets. A note holds at steady full volume until the instant your finger lifts! The <strong>harmonium</strong>, by contrast, sounds through free-beating metal reeds — a cousin of the accordion and harmonica.",
        "fr": "Touches et pédalier ouvrent des soupapes envoyant de l’air sous pression dans des centaines ou milliers de tuyaux d’étain et de bois. Les <em>jeux de fond</em> sifflent comme d’immenses flûtes ; les <em>jeux d’anches</em> éclatent comme des trompettes. Chaque note tient à pleine intensité tant que le doigt reste posé ! L’<strong>harmonium</strong>, lui, sonne grâce à des anches libres en métal, cousines de celles de l’accordéon et de l’harmonica.",
        "es": "Teclas y pedalero abren válvulas que envían aire a presión a cientos o miles de tubos de estaño y madera. Los <em>registros labiales</em> silban como inmensas flautas; los <em>registros de lengüeta</em> estallan como trompetas. ¡Cada nota se mantiene a plena intensidad mientras el dedo siga apoyado! El <strong>armonio</strong>, en cambio, suena con lengüetas libres de metal, parientes del acordeón y la armónica.",
        "it": "Tastiere e pedaliera aprono valvole che inviano aria in pressione a centinaia o migliaia di canne di stagno e legno. I <em>registri ad anima</em> cantano come immensi flauti; i <em>registri ad ancia</em> squillano come trombe. Ogni nota resta a piena intensità finché il dito rimane abbassato! L’<strong>armonium</strong> invece suona con ance libere di metallo, parenti di quelle di fisarmonica e armonica a bocca.",
        "nl": "Door toetsen en pedalen in te drukken openen kleppen die lucht onder druk naar honderden of duizenden metalen en houten pijpen sturen. <em>Labiaalpijpen</em> fluiten als reusachtige blokfluiten; <em>tongwerkpijpen</em> knorren als klarinetten of trompetten. Een noot klinkt op constant vol volume door tot het moment dat je je vinger optilt! Het <strong>harmonium</strong> klinkt daarentegen door vrij doorslaande metalen tongen — familie van de accordeon en mondharmonica.",
        "pl": "Klawisze manuałów i klawiatury nożnej otwierają wentyle, kierując sprężone powietrze do setek lub tysięcy piszczałek. <em>Piszczałki wargowe</em> brzmią jak flety, a <em>języczkowe</em> jak trąbki czy oboje. Dźwięk trwa z pełną mocą tak długo, jak długo trzymasz klawisz! <strong>Fisharmonia</strong> brzmi natomiast dzięki przelotowym metalowym stroikom – jak akordeon i harmonijka ustna.",
        "tr": "El klavyeleri ve ayak pedalları, basınçlı havayı yüzlerce veya binlerce kalay ve ahşap boruya gönderen valfleri açar. <em>Dudaklı register'lar</em> dev flütler gibi, <em>dilli register'lar</em> trompetler gibi tınlar. Parmak basılı kaldığı sürece her nota tam güçle sürer! <strong>Armonyum</strong> ise akordeon ve mızıkadaki gibi serbest titreşen metal dillerle ses verir.",
        "uk": "Клавіші й педалі відкривають клапани, подаючи стиснене повітря до сотень чи тисяч металевих і дерев’яних труб. <em>Лабіальні труби</em> свистять подібно до флейт, а <em>язичкові</em> гарчать, як мідні духові. Звук тримається на повній силі рівно до миті, поки не відпустиш клавішу! <strong>Фісгармонія</strong> ж звучить завдяки металевим язичкам, що вільно коливаються, – як акордеон і губна гармоніка.",
        "ur": "کنجیاں دبانے سے دباؤ والی ہوا سینکڑوں دھاتی و لکڑی کے پائپوں میں داخل ہوتی ہے (جنوبی ایشیائی <strong>ہارمونیم</strong> اسی اصول پر دستی دھونکنی اور ریڈز سے چلتا ہے!)۔ جب تک کنجی دبی رہے، سُر بغیر کمزور ہوئے بجتا رہتا ہے۔",
        "ar": "تفتح لوحات المفاتيح اليدوية ودواسات القدم صمامات تدفع الهواء المضغوط عبر مئات أو آلاف الأنابيب المعدنية والخشبية. تشبه <em>السجلات الشفهية</em> الفلوت العملاق، وتزأر <em>السجلات اللسانية</em> كالأبواق. وتستمر كل نغمة بكامل قوتها ما دام الإصبع ضاغطاً! أما <strong>الهارمونيوم</strong> فيصدر صوته عبر ألسنة معدنية حرة الاهتزاز، كقريبه الأكورديون والهارمونيكا."
      }),
      demos: [
        {
          label: text({
            "de": "Pfeifenorgel (Vollklang)",
            "en": "Pipe Organ (Full Registration)",
            "fr": "Orgue à tuyaux (Plein-jeu)",
            "es": "Órgano de tubos (lleno)",
            "it": "Organo a canne (ripieno)",
            "nl": "Pijporgel (volle registratie)",
            "pl": "Organy piszczałkowe (pełna registracja)",
            "tr": "Borulu org (dolgun plenum)",
            "uk": "Орган (потужна регістрація)",
            "ur": "پائپ آرگن (مکمل رجسٹریشن)",
            "ar": "أورغن الأنابيب (صوت كامل)"
          }),
          style: "organ",
          notes: "C3,G3,C4,E4,G4",
          dur: 2,
          step: 0
        }
      ]
    },
    {
      name: text({
        "de": "Fender Rhodes & Stage Piano",
        "en": "Fender Rhodes & Stage Piano",
        "fr": "Fender Rhodes & Piano de scène",
        "es": "Fender Rhodes & piano de escenario",
        "it": "Fender Rhodes & stage piano",
        "nl": "Fender Rhodes & stagepiano",
        "pl": "Fender Rhodes i stage piano",
        "tr": "Fender Rhodes & sahne piyanosu (stage piano)",
        "uk": "Fender Rhodes і сценічне піано",
        "ur": "فینڈر روڈز اور اسٹیج پیانو",
        "ar": "فندر رودز وبيانو المسرح (Fender Rhodes & Stage Piano)"
      }),
      icon: variants({de: "inst-epiano"}),
      tag: text({
        "de": "Elektromechanische Stimmzinken",
        "en": "Electromechanical Metal Tines",
        "fr": "Lames métalliques électromécaniques",
        "es": "Varillas metálicas electromecánicas",
        "it": "Astine metalliche elettromeccaniche",
        "nl": "Elektromechanische metalen klankstaven (tines)",
        "pl": "Elektromechaniczne kamertony",
        "tr": "Elektromekanik metal çubuklar",
        "uk": "Електромеханічні камертони",
        "ur": "برقی-میکانکی دھاتی شاخیں",
        "ar": "قضبان رنانة كهروميكانيكية"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "73 bis 88 Tasten (E₁ – e⁴)",
        "en": "73 to 88 Keys (E1 – E7)",
        "fr": "73 à 88 touches (Mi1 – Mi7)",
        "es": "73 a 88 teclas (Mi1 – Mi7)",
        "it": "73–88 tasti (Mi1 – Mi7)",
        "nl": "73 tot 88 toetsen (E1 – E7)",
        "pl": "73 do 88 klawiszy (E₁ – e⁴)",
        "tr": "73–88 tuş (Mi1 – Mi7)",
        "uk": "73–88 клавіш (E1 – E7)",
        "ur": "73 تا 88 کنجیاں (E1 – E7)",
        "ar": "73 إلى 88 مفتاحاً (E1 – E7)"
      }),
      rangeMidi: variants({de: [28, 100]}),
      tuning: text({
        "de": "Metall-Tines über Tonabnehmern",
        "en": "Metal tines above magnetic pickups",
        "fr": "Tiges métalliques devant des micros magnétiques",
        "es": "Varillas metálicas (tines) sobre pastillas magnéticas",
        "it": "Astine metalliche (tines) sopra pickup magnetici",
        "nl": "Metalen tines boven magnetische elementen",
        "pl": "Metalowe pręciki (tines) nad przetwornikami",
        "tr": "Manyetik alıcılar üzerinde metal çubuklar (tines)",
        "uk": "Металеві штифти (tines) над звукознімачами",
        "ur": "پک اپس کے اوپر دھاتی ٹائنز (Tines)",
        "ar": "قضبان معدنية (Tines) فوق لاقطات مغناطيسية"
      }),
      role: text({
        "de": "Jazz, Neo-Soul, Pop-Balladen & Lo-Fi",
        "en": "Jazz, neo-soul, pop ballads & lo-fi",
        "fr": "Jazz, néo-soul, ballades pop & lo-fi",
        "es": "Jazz, neo-soul, baladas pop y lo-fi",
        "it": "Jazz, neo-soul, ballate pop e lo-fi",
        "nl": "Jazz, neo-soul, popballads & lo-fi",
        "pl": "Jazz, neo-soul, ballady popowe i lo-fi",
        "tr": "Caz, neo-soul, pop baladları ve lo-fi",
        "uk": "Джаз, нео-соул, поп-балади та лоу-фай",
        "ur": "جاز، نیو-سول، پاپ بیلڈز اور لو-فائی",
        "ar": "الجاز، النيو-سول، بالادات البوب واللو-فاي"
      }),
      earTip: text({
        "de": "Glockig-warmer Anschlag (wie feines Metall-Pling) über weichem Grundton, oft mit sanft schwebendem Tremolo.",
        "en": "Bell-like, warm attack (like a delicate metal chime) over a soft fundamental, often swimming in gentle tremolo.",
        "fr": "Attaque cristalline et chaude façon clochette sur une fondamentale douce, souvent baignée d’un léger trémolo.",
        "es": "Ataque cálido y acampanado sobre una fundamental suave, a menudo envuelto en un trémolo flotante.",
        "it": "Attacco caldo e campanellato (come un fine tintinnio metallico) su un fondo morbido, spesso con un dolce tremolo.",
        "nl": "Klokachtige, warme aanslag (als een fijn metalen belletje) boven een zachte grondtoon, vaak zwevend in een mild tremolo.",
        "pl": "Dzwoneczkowy, ciepły atak (niczym subtelne metalowe „pling”) nad miękkim tonem podstawowym, często z kołyszącym tremolem.",
        "tr": "Yumuşak bir kök ses üzerinde çansı, sıcak bir atak (ince metal tınlaması gibi), çoğu zaman tatlı bir tremolo eşliğinde.",
        "uk": "Дзвіночково-тепла атака поверх м’якого основного тону, часто з делікатним плавним тремоло.",
        "ur": "نرم بنیادی سُر کے اوپر گھنٹی جیسی گرم جھنکار، اکثر ہلکے جھولتے ٹریمولو کے ساتھ۔",
        "ar": "بداية جرسية دافئة (كرنين معدني لطيف) فوق أساس ناعم، غالباً مع تريمولو عائم هادئ."
      }),
      desc: text({
        "de": "Das legendäre <strong>Fender Rhodes</strong> schlägt echte Metall-Stimmzinken (<em>Tines</em>) mit Filz-/Gummihämmern an, die wie bei einer E-Gitarre elektromagnetisch abgenommen werden. Leise gespielt klingt es kristallklar-samtig, fest angeschlagen entsteht der typische warme „Bark“-Biss. Moderne Stage Pianos bilden Rhodes, Wurlitzer und Konzertflügel portabel für die Bühne nach.",
        "en": "The legendary <strong>Fender Rhodes</strong> strikes real metal tuning tines with felt/rubber hammers right over magnetic guitar-style pickups. Played softly it glows crystal-velvety; hit harder it unlocks that classic warm “bark”. Modern stage pianos recreate Rhodes, Wurlitzer, and grand pianos in portable form.",
        "fr": "Le légendaire <strong>Fender Rhodes</strong> frappe de véritables tiges métalliques (<em>tines</em>) avec des marteaux en feutre/caoutchouc devant des bobines magnétiques comme sur une guitare électrique. Joué doucement il est velouté ; attaqué fort il délivre son célèbre mordant chaud (« bark »). Les pianos de scène modernes recréent Rhodes, Wurlitzer et pianos à queue.",
        "es": "El legendario <strong>Fender Rhodes</strong> golpea auténticas varillas metálicas (<em>tines</em>) con martillos de fieltro o goma frente a pastillas electromagnéticas como las de una guitarra eléctrica. Tocado suave suena cristalino y aterciopelado; golpeado fuerte saca su característico mordiente cálido («bark»). Los pianos de escenario modernos recrean Rhodes, Wurlitzer y pianos de cola.",
        "it": "Il leggendario <strong>Fender Rhodes</strong> percuote vere astine metalliche (<em>tines</em>) con martelletti in feltro e gomma, captate elettromagneticamente come in una chitarra elettrica. Suonato piano è cristallino e vellutato; colpito con forza sprigiona il tipico «bark» caldo e graffiante. Gli stage piano moderni riuniscono Rhodes, Wurlitzer e coda in un formato da palco.",
        "nl": "De legendarische <strong>Fender Rhodes</strong> slaat echte metalen klankstaven (tines) aan met vilt- of rubberhamers vlak boven magnetische gitaarelementen. Zacht gespeeld klinkt hij kristalhelder en fluweelzacht; harder aangeslagen komt die klassieke warme “bark” tevoorschijn. Moderne stagepiano's bootsen Rhodes, Wurlitzer en concertvleugels draagbaar na.",
        "pl": "Legendarny <strong>Fender Rhodes</strong> uderza filcowo-gumowymi młoteczkami w metalowe kamertony (<em>tines</em>), zbierane elektromagnetycznie jak w gitarze elektrycznej. Grany cicho jest krystaliczny i aksamitny; mocniejszy atak wywołuje słynny ciepły „bark”. Nowoczesne stage piana odwzorowują Rhodesa, Wurlitzera i fortepian na scenie.",
        "tr": "Efsanevi <strong>Fender Rhodes</strong>, elektro gitardaki gibi manyetik alıcılarla toplanan gerçek metal çubuklara (<em>tines</em>) keçe/kauçuk çekiçlerle vurur. Yumuşak çalındığında kristal ve kadifemsi, sert basıldığında ise sıcak «bark» ısırığını verir. Modern sahne piyanoları Rhodes, Wurlitzer ve kuyruklu piyanoyu sahneye taşır.",
        "uk": "Легендарний <strong>Fender Rhodes</strong> б’є фільцово-гумовими молоточками по металевих камертонах-штифтах (<em>tines</em>), звук яких знімають електромагнітні датчики, як в електрогітарі. Тихо він звучить кришталево-оксамитово, а сильний удар додає характерного теплого «гарчання». Сучасні сценічні піано відтворюють Rhodes, Wurlitzer і концертний рояль у портативному корпусі.",
        "ur": "مشہور <strong>فینڈر روڈز</strong> نمدے اور ربڑ کی ہتھوڑیوں سے اصل دھاتی شاخوں (<em>Tines</em>) پر ضرب لگاتا ہے جنہیں الیکٹرک گٹار کی طرح مقناطیسی پک اپس پکڑتے ہیں۔ ہلکا بجائیں تو مخملی اور شیشے جیسا، تیز ماریں تو مخصوص گرم «بارک» کاٹ ابھرتی ہے۔ جدید اسٹیج پیانو اسٹیج کے لیے روڈز، ورلٹزر اور گرینڈ پیانو سب سمیٹ لیتے ہیں۔",
        "ar": "يطرق <strong>Fender Rhodes</strong> الأسطوري قضباناً معدنية حقيقية (<em>Tines</em>) بمطارق من اللباد والمطاط، وتلتقطها لاقطات مغناطيسية مثل الجيتار الكهربائي. في العزف الهادئ يكون مخملياً وبلورياً، ومع الضرب القوي يظهر طابعه الدافئ اللاذع (Bark). وتحاكي أجهزة Stage Piano الحديثة صوت رودز وورليتزر والبيانو الكبير للمسرح."
      }),
      demos: [
        {
          label: text({
            "de": "Fender Rhodes (Neo-Soul-Voicing)",
            "en": "Fender Rhodes (Neo-Soul Voicing)",
            "fr": "Fender Rhodes (Voicing néo-soul)",
            "es": "Fender Rhodes (voicing neo-soul)",
            "it": "Fender Rhodes (voicing neo-soul)",
            "nl": "Fender Rhodes (neo-soul-voicing)",
            "pl": "Fender Rhodes (akord neo-soul)",
            "tr": "Fender Rhodes (neo-soul akoru)",
            "uk": "Fender Rhodes (войсинг нео-соул)",
            "ur": "فینڈر روڈز (نیو-سول وائسنگ)",
            "ar": "فندر رودز (توزيع نيو-سول)"
          }),
          style: "rhodes",
          notes: "F3,A3,C4,E4,G4",
          dur: 1.75,
          step: 110,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "Hammond B3 & Clavinet",
        "en": "Hammond B3 & Clavinet",
        "fr": "Hammond B3 & Clavinet",
        "es": "Hammond B3 & clavinet",
        "it": "Hammond B3 & Clavinet",
        "nl": "Hammond B3 & Clavinet",
        "pl": "Hammond B3 i Clavinet",
        "tr": "Hammond B3 & Clavinet",
        "uk": "Hammond B3 і клавінет",
        "ur": "ہیمنڈ B3 اور کلاوینٹ",
        "ar": "هاموند B3 وكلافينيت (Hammond B3 & Clavinet)"
      }),
      icon: variants({de: "inst-hammond"}),
      tag: text({
        "de": "Tonräder, Zugriegel & Funk-Kult",
        "en": "Tonewheels, Drawbars & Funk Icons",
        "fr": "Roues phoniques, tirettes & icônes funk",
        "es": "Ruedas fónicas, barras & iconos del funk",
        "it": "Ruote foniche, drawbar & culto funk",
        "nl": "Toonwielen, drawbars & funkiconen",
        "pl": "Koła tonowe, drawbary i kult funku",
        "tr": "Ton tekerlekleri, drawbar & funk efsanesi",
        "uk": "Тонові колеса, регістри й фанк-культ",
        "ur": "ٹون وہیلز، ڈرا بارز اور فنک کی پہچان",
        "ar": "عجلات نغمية، منزلقات وأيقونة الفانك"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "2 Manuale + Basspedal (C – c⁴)",
        "en": "2 Manuals + Bass Pedals (C2 – C7)",
        "fr": "2 claviers + pédalier (Do2 – Do7)",
        "es": "2 teclados + pedalero (Do2 – Do7)",
        "it": "2 manuali + pedaliera (Do2 – Do7)",
        "nl": "2 manualen + baspedalen (C2 – C7)",
        "pl": "2 manuały + pedał basowy (C – c⁴)",
        "tr": "2 klavye + bas pedalı (Do2 – Do7)",
        "uk": "2 мануали + басова педаль (C2 – C7)",
        "ur": "2 مینوئلز + باس پیڈل (C2 – C7)",
        "ar": "لوحتا مفاتيح + دواسة باص (C2 – C7)"
      }),
      rangeMidi: variants({de: [36, 96]}),
      tuning: text({
        "de": "9 Zugriegel (Drawbars) + Leslie-Kabinett",
        "en": "9 Drawbars + Rotary Leslie Cabinet",
        "fr": "9 tirettes harmoniques + cabine Leslie",
        "es": "9 barras de armónicos (drawbars) + altavoz Leslie",
        "it": "9 drawbar armonici + cassa Leslie",
        "nl": "9 drawbars (trekregisters) + roterend Leslie-kabinet",
        "pl": "9 suwaków (drawbars) + głośnik Leslie",
        "tr": "9 drawbar + Leslie döner hoparlör",
        "uk": "9 регістрів (drawbars) + кабінет Leslie",
        "ur": "9 ڈرا بارز + لیزلی اسپیکر کیبنٹ",
        "ar": "9 منزلقات توافقية (Drawbars) + مكبر Leslie"
      }),
      role: text({
        "de": "Gospel, Soul, Jazz-Trio, Funk & Classic Rock",
        "en": "Gospel, soul, jazz trio, funk & classic rock",
        "fr": "Gospel, soul, trio jazz, funk & rock classique",
        "es": "Gospel, soul, trío de jazz, funk y rock clásico",
        "it": "Gospel, soul, trio jazz, funk e rock classico",
        "nl": "Gospel, soul, jazztrio, funk & classic rock",
        "pl": "Gospel, soul, trio jazzowe, funk i klasyczny rock",
        "tr": "Gospel, soul, caz üçlüsü, funk ve klasik rock",
        "uk": "Госпел, соул, джаз-тріо, фанк і класичний рок",
        "ur": "گاسپل، سول، جاز ٹریو، فنک اور کلاسک راک",
        "ar": "الغوسبل، السول، ثلاثي الجاز، الفانك والروك الكلاسيكي"
      }),
      earTip: text({
        "de": "Kurzer perkussiver Tasten-Klick bei jedem Anschlag, cremige Orgel-Obertöne und wirbelnder Leslie-Schimmer.",
        "en": "Crisp percussive key click on onset, creamy organ harmonics, and swirling Leslie cabinet shimmer.",
        "fr": "Bref clic percussif à l’attaque de la touche, harmoniques crémeuses d’orgue et tournoiement de la cabine Leslie.",
        "es": "Breve clic percusivo al pulsar la tecla, armónicos cremosos de órgano y destello giratorio del altavoz Leslie.",
        "it": "Breve clic percussivo all’attacco del tasto, armonici d’organo cremosi e scintillio rotante del Leslie.",
        "nl": "Korte, percussieve toetsklik bij elke aanslag, romige orgelboventonen en wervelende Leslie-glans.",
        "pl": "Krótki perkusyjny klik klawisza przy starcie, kremowe alikwoty organowe i wirujący blask głośnika Leslie.",
        "tr": "Tuşa basarken duyulan kısa vurmalı tık sesi, kremsi org doğuşkanları ve dönen Leslie parıltısı.",
        "uk": "Короткий перкусійний клік клавіші на старті, кремові органні обертони й вихрове мерехтіння Leslie.",
        "ur": "کنجی دباتے ہی ہلکا پرکسیو کلِک، گاڑھے آرگن اوورٹونز اور گھومتے لیزلی اسپیکر کی جھلملاہٹ۔",
        "ar": "نقرة مفتاح إيقاعية قصيرة عند البدء، وتوافقيات أورغن كريمية وبريق مكبر Leslie الدوّار."
      }),
      desc: text({
        "de": "Die <strong>Hammond B3</strong> mischt per 9 <em>Zugriegeln (Drawbars)</em> elektromagnetisch von rotierenden Tonrädern erzeugte Sinustöne (in Orgel-Fußlagen!) und schickt sie durch einen rotierenden <em>Leslie-Lautsprecher</em>. Das ebenfalls elektromechanische <strong>Clavinet</strong> schlägt echte Saiten mit Gummistempeln gegen einen Metallamboss – der knallige Funk-Klassiker von Stevie Wonder.",
        "en": "The <strong>Hammond B3</strong> blends sine waves generated electromagnetically by spinning tonewheels via 9 <em>drawbars</em> (in organ footages!) and sends them through a rotating <em>Leslie speaker</em>. The electromechanical <strong>Clavinet</strong> strikes real strings with rubber pads — Stevie Wonder’s unmistakable funk weapon.",
        "fr": "L’<strong>orgue Hammond B3</strong> additionne via 9 <em>tirettes harmoniques (drawbars)</em> des ondes sinusoïdales issues de roues phoniques tournantes avant de les projeter dans une <em>cabine Leslie</em> rotative. Le <strong>Clavinet</strong>, lui aussi électromécanique, frappe de vraies cordes avec des tampons — l’arme funk culte de Stevie Wonder.",
        "es": "El <strong>Hammond B3</strong> mezcla mediante 9 <em>barras de armónicos (drawbars)</em> ondas sinusoidales generadas por ruedas fónicas giratorias y las envía a través de un <em>altavoz Leslie</em> rotatorio. El <strong>clavinet</strong>, también electromecánico, golpea cuerdas reales con tacos de goma: el sonido funk clásico de Stevie Wonder.",
        "it": "L’<strong>Hammond B3</strong> miscela tramite 9 <em>drawbar</em> onde sinusoidali generate da ruote foniche rotanti e le invia in un altoparlante rotante <em>Leslie</em>. Anche il <strong>Clavinet</strong> è elettromeccanico: percuote vere corde con tamponcini di gomma, creando lo scatto funk reso celebre da Stevie Wonder.",
        "nl": "De <strong>Hammond B3</strong> mengt sinusgolven die elektromagnetisch worden opgewekt door draaiende toonwielen via 9 <em>drawbars</em> (in orgelvoetmaten!) en stuurt ze door een roterende <em>Leslie-speaker</em>. Het elektromechanische <strong>Clavinet</strong> slaat echte snaren aan met rubberen hamertjes — het onmiskenbare funkwapen van Stevie Wonder.",
        "pl": "<strong>Hammond B3</strong> miesza za pomocą 9 suwaków (<em>drawbars</em>) sinusoidy generowane przez wirujące koła tonowe i przepuszcza je przez obrotową kolumnę <em>Leslie</em>. Elektromechaniczny <strong>Clavinet</strong> uderza gumowymi młoteczkami w prawdziwe struny — to zadziorny klasyk funku znany z nagrań Steviego Wondera.",
        "tr": "<strong>Hammond B3</strong>, dönen ton tekerleklerinden elde edilen sinüs dalgalarını 9 <em>drawbar</em> ile karıştırıp döner bir <em>Leslie hoparlöründen</em> geçirir. Yine elektromekanik olan <strong>Clavinet</strong> ise gerçek tellere kauçuk uçlarla vurarak Stevie Wonder ile özdeşleşen keskin funk tınısını yaratır.",
        "uk": "<strong>Hammond B3</strong> змішує за допомогою 9 <em>регістрів-повзунків (drawbars)</em> синусоїдальні обертони від обертових електромагнітних коліс і пропускає їх крізь обертовий гучномовець <em>Leslie</em>. Електромеханічний <strong>Clavinet</strong> б’є по справжніх струнах гумовими подушечками — це фірмовий гострий фанковий звук Стіві Вандера.",
        "ur": "<strong>ہیمنڈ B3</strong> میں 9 <em>ڈرا بارز</em> گھومتے مقناطیسی ٹون وہیلز کی سائن ویوز کو ملا کر گھومنے والے <em>لیزلی اسپیکر</em> سے گزارتے ہیں۔ اسی دور کا برقی-میکانکی <strong>کلاوینٹ</strong> ربڑ کی پیڈز سے اصل تاروں پر ضرب لگاتا ہے — اسٹیوی ونڈر کی فنک موسیقی کی پہچان۔",
        "ar": "يمزج أورغن <strong>Hammond B3</strong> عبر 9 <em>منزلقات توافقية (Drawbars)</em> موجات جيبية تولّدها عجلات نغمية دوّارة، ثم يمررها عبر مكبر <em>Leslie</em> الدوّار. أما <strong>Clavinet</strong> الكهروميكانيكي فينقر أوتاراً حقيقية بمطارق مطاطية — وهو الصوت الفانكي اللاذع الذي خلدته أعمال ستيفي وندر."
      }),
      demos: [
        {
          label: text({
            "de": "Hammond-Zugriegel (Jazz-Voicing)",
            "en": "Hammond Drawbars (Jazz Voicing)",
            "fr": "Tirettes Hammond (Voicing jazz)",
            "es": "Barras Hammond (voicing de jazz)",
            "it": "Drawbar Hammond (voicing jazz)",
            "nl": "Hammond-drawbars (jazz-voicing)",
            "pl": "Drawbary Hammonda (akord jazzowy)",
            "tr": "Hammond drawbar (caz akoru)",
            "uk": "Регістри Hammond (джазовий войсинг)",
            "ur": "ہیمنڈ ڈرا بارز (جاز وائسنگ)",
            "ar": "منزلقات هاموند (توزيع جاز)"
          }),
          style: "hammond",
          notes: "G3,B3,D4,F4,A4",
          dur: 1.65,
          step: 0
        }
      ]
    },
    {
      name: text({
        "de": "Akkordeon & Bandoneon",
        "en": "Accordion & Bandoneon",
        "fr": "Accordéon & Bandonéon",
        "es": "Acordeón & bandoneón",
        "it": "Fisarmonica & bandoneon",
        "nl": "Accordeon & bandoneon",
        "pl": "Akordeon i bandoneon",
        "tr": "Akordeon & bandoneon",
        "uk": "Акордеон і бандонеон",
        "ur": "اکارڈین اور بینڈونین",
        "ar": "الأكورديون والباندونيون (Accordion & Bandoneon)"
      }),
      icon: variants({de: "inst-accordion"}),
      tag: text({
        "de": "Durchschlagende Zungen + Balg",
        "en": "Free Reeds + Bellows",
        "fr": "Anches libres + Soufflet",
        "es": "Lengüetas libres + fuelle",
        "it": "Ance libere + mantice",
        "nl": "Doorslaande tongen + balg",
        "pl": "Stroiki przelotowe + miech",
        "tr": "Serbest diller + körük",
        "uk": "Язичкові голоси + міх",
        "ur": "آزاد ریڈز + دھونکنی (Bellows)",
        "ar": "ألسنة معدنية حرة + منفاخ"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "f – a³ (Diskant; Bässe klingen tiefer)",
        "en": "F3 – A6 (treble keyboard; basses sound lower)",
        "fr": "Fa3 – La6 (main droite ; les basses sonnent plus grave)",
        "es": "Fa3 – La6 (teclado agudo; los bajos suenan más graves)",
        "it": "Fa3 – La6 (mano destra; i bassi suonano più gravi)",
        "nl": "F3 – A6 (discantklavier; bassen klinken lager)",
        "pl": "f – a³ (dyskant; basy brzmią niżej)",
        "tr": "Fa3 – La6 (sağ el; baslar daha pes)",
        "uk": "F3 – A6 (права клавіатура; баси звучать нижче)",
        "ur": "F3 – A6 (دائیں کنجیاں؛ باس نیچے بجتے ہیں)",
        "ar": "F3 – A6 (اللوحة اليمنى؛ الباص أخفض)"
      }),
      rangeMidi: variants({de: [53, 93]}),
      tuning: text({
        "de": "Stimmzungen-Chöre (oft mit Schwebung/Musette)",
        "en": "Free-reed ranks (often detuned for musette shimmer)",
        "fr": "Jeux d’anches libres (souvent à battement musette)",
        "es": "Coros de lengüetas (a menudo con batimiento musette)",
        "it": "Voci ad ance (spesso con battimento musette)",
        "nl": "Tongkoren (vaak licht ontstemd voor musettezweving)",
        "pl": "Chóry stroikowe (często z lekkim odstrojeniem musette)",
        "tr": "Metal dil koroları (çoğunlukla musette salınımlı)",
        "uk": "Язичкові хори (часто з розливом / мюзет)",
        "ur": "ریڈ کورس (اکثر ہلکی جھلملاہٹ / میوزیٹ)",
        "ar": "صفوف ألسنة (غالباً بتموج ميوزيت خفيف)"
      }),
      role: text({
        "de": "Tango, Chanson, Weltmusik, Folk & Neue Musik",
        "en": "Tango, chanson, world music, folk & contemporary classical",
        "fr": "Tango, chanson, musiques du monde, folk & musique contemporaine",
        "es": "Tango, canción francesa, músicas del mundo, folk y música contemporánea",
        "it": "Tango, chanson, world music, folk e musica contemporanea",
        "nl": "Tango, chanson, wereldmuziek, folk & hedendaagse klassieke muziek",
        "pl": "Tango, chanson, muzyka świata, folk i muzyka nowa",
        "tr": "Tango, şanson, dünya müziği, folk ve çağdaş müzik",
        "uk": "Танго, шансон, фолк, етно та сучасна музика",
        "ur": "ٹینگو، شانسن، عالمی موسیقی، لوک اور جدید ساز",
        "ar": "التانغو، الشانسون، الموسيقى العالمية والفولكلور"
      }),
      earTip: text({
        "de": "Warmer, atmender Balg-Klang mit feiner Schwebung (Tremolo) zwischen leicht verstimmten Zungenchören.",
        "en": "Warm, breathing bellows tone with a delicate beating shimmer (tremolo) between slightly detuned reed ranks.",
        "fr": "Timbre chaud et respirant du soufflet, animé d’un fin battement (trémolo) entre deux jeux d’anches légèrement désaccordés.",
        "es": "Timbre cálido y respirante del fuelle con un fino batimiento (trémolo) entre lengüetas ligeramente desafinadas.",
        "it": "Suono caldo e respirante del mantice con un leggero battimento (tremolo) tra ance lievemente scordate.",
        "nl": "Warme, ademende balgklank met een subtiele zweving (tremolo) tussen licht ontstemde tongenkoren.",
        "pl": "Ciepły, oddychający dźwięk miecha z drobnym falowaniem (tremolem) lekko rozstrojonych chórów stroików.",
        "tr": "Hafifçe farklı akortlu dillerin tatlı dalgalanmasıyla (tremolo) sıcak, nefes alan bir körük tınısı.",
        "uk": "Теплий, «дихаючий» тембр міха з тонким биттям (тремоло) між злегка розстроєними язичковими хорами.",
        "ur": "سانس لیتا ہوا گرم دھونکنی کا رنگ جس میں ہلکی سی الگ ٹیون ریڈز کی باریک لرزش (ٹریمولو) جھلملاتی ہے۔",
        "ar": "صوت منفاخ دافئ ومتنفس بتموج دقيق (تريمولو) ينشأ بين صفوف الألسنة المضبوطة بفارق ضئيل."
      }),
      desc: text({
        "de": "Durch Ziehen und Drücken des <em>Balgs</em> strömt Luft an dutzenden feinen Metall-Stimmzungen vorbei. Wie bei Streichern kann der Spieler den Ton während des Klingens anschwellen lassen (Crescendo auf einer gehaltenen Note!). Das in Deutschland erfundene <em>Bandoneon</em> trägt den sehnsüchtigen Klang des Tangos.",
        "en": "Pulling and pushing the <em>bellows</em> drives air past dozens of tiny metal free reeds. Just like bowed strings, the player can swell a note while holding it (crescendo on a sustained pitch!). The <em>bandoneon</em>, invented in Germany, carries the poignant voice of tango.",
        "fr": "En tirant et poussant le <em>soufflet</em>, l’air fait vibrer des dizaines de fines anches métalliques. Comme sur un violon, l’interprète peut faire enfler une note tenue (crescendo en cours de son !). Le <em>bandonéon</em>, inventé en Allemagne, porte la voix nostalgique du tango.",
        "es": "Al abrir y cerrar el <em>fuelle</em>, el aire hace vibrar decenas de finas lengüetas metálicas. Igual que con las cuerdas frotadas, el intérprete puede hacer crecer una nota mantenida (¡crescendo sobre un sonido sostenido!). El <em>bandoneón</em>, inventado en Alemania, encarna la voz nostálgica del tango.",
        "it": "Aprendo e chiudendo il <em>mantice</em> l’aria fa vibrare decine di sottili ance metalliche. Come sugli archi, si può gonfiare il volume durante una nota tenuta (crescendo su un solo suono!). Il <em>bandoneon</em>, nato in Germania, incarna l’anima malinconica del tango.",
        "nl": "Door aan de <em>balg</em> te trekken en te duwen stroomt er lucht langs tientallen kleine metalen doorslaande tongen. Net als bij strijkers kan de speler een toon laten aanzwellen terwijl deze wordt aangehouden (crescendo op een aangehouden noot!). De in Duitsland uitgevonden <em>bandoneon</em> draagt het weemoedige geluid van de tango.",
        "pl": "Rozciąganie i ściskanie <em>miecha</em> kieruje powietrze przez dziesiątki metalowych stroików. Podobnie jak na smyczkach, grający może wzmacniać dźwięk w trakcie jego trwania (crescendo na jednej nucie!). Wynaleziony w Niemczech <em>bandoneon</em> niesie tęskną duszę tanga.",
        "tr": "<em>Körüğü</em> açıp kapatmak havayı onlarca ince metal dilden geçirir. Yaylılar gibi, tutulan tek bir nota üzerinde sesi büyütmek (crescendo) mümkündür! Almanya'da icat edilen <em>bandoneon</em>, tangonun hasret dolu ruhunu taşır.",
        "uk": "Розтягуючи й стискаючи <em>міх</em>, музикант спрямовує повітря повз десятки тонких металевих язичків. Як і на струнних, гучність можна посилювати просто під час тягнутої ноти (крещендо на одному звуці!). Винайдений у Німеччині <em>бандонеон</em> дарує танго його щемливий голос.",
        "ur": "<em>دھونکنی</em> کو کھینچنے اور دبانے سے ہوا درجنوں باریک دھاتی ریڈز سے گزرتی ہے۔ اسٹرنگز کی طرح نوازندہ کسی چلتے ہوئے سُر کی آواز کو درمیان میں بھی بڑھا سکتا ہے! جرمنی میں ایجاد ہونے والا <em>بینڈونین</em> ٹینگو موسیقی کی پُرسوز روح ہے۔",
        "ar": "بسحب <em>المنفاخ</em> ودفعه يمر الهواء عبر عشرات الألسنة المعدنية الدقيقة. ومثل الوتريات، يستطيع العازف تضخيم النغمة أثناء استمرارها (كريشندو على نغمة ممدودة!). ويحمل <em>الباندونيون</em>، الذي اختُرع في ألمانيا، صوت التانغو المليء بالحنين."
      }),
      demos: [
        {
          label: text({
            "de": "Akkordeon (Musette-Melodie)",
            "en": "Accordion (Musette Melody)",
            "fr": "Accordéon (Mélodie musette)",
            "es": "Acordeón (melodía musette)",
            "it": "Fisarmonica (melodia musette)",
            "nl": "Accordeon (musette-melodie)",
            "pl": "Akordeon (melodia musette)",
            "tr": "Akordeon (musette ezgisi)",
            "uk": "Акордеон (мелодія мюзет)",
            "ur": "اکارڈین (میوزیٹ دھن)",
            "ar": "أكورديون (لحن ميوزيت)"
          }),
          style: "accordion",
          notes: "A3,C4,E4,A4,G4,E4",
          dur: 0.9,
          step: 270,
          articulation: "legato"
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Eine Taste, vier Physik-Welten im Direktvergleich",
      "en": "One Key, Four Physical Worlds in Direct Comparison",
      "fr": "Une touche, quatre physiques sonores en comparaison directe",
      "es": "Una tecla, cuatro físicas sonoras en comparación directa",
      "it": "Un tasto, quattro mondi fisici a confronto diretto",
      "nl": "Eén toets, vier fysieke klankwerelden direct vergeleken",
      "pl": "Jeden klawisz, cztery światy fizyki w bezpośrednim porównaniu",
      "tr": "Tek tuş, dört farklı fizik dünyası doğrudan karşılaştırmada",
      "uk": "Одна клавіша — чотири фізичні світи в прямому порівнянні",
      "ur": "ایک کنجی، چار صوتی دنیائیں براہِ راست موازنے میں",
      "ar": "مفتاح واحد، أربعة عوالم فيزيائية في مقارنة مباشرة"
    }),
    facts: [
      {
        title: text({
          "de": "Hüllkurve macht den Unterschied",
          "en": "The Envelope Makes All the Difference",
          "fr": "L’enveloppe fait toute la différence",
          "es": "La envolvente marca la diferencia",
          "it": "L’inviluppo fa tutta la differenza",
          "nl": "De envelope maakt het verschil",
          "pl": "Obwiednia robi całą różnicę",
          "tr": "Farkı yaratan şey zarf (envelope)",
          "uk": "Огинаюча вирішує все",
          "ur": "آواز کا غلاف (Envelope) فرق بناتا ہے",
          "ar": "غلاف الصوت يصنع الفارق"
        }),
        text: text({
          "de": "Spiele denselben C-Dur-Akkord auf allen vier Instrumenten unten: <em>Klavier</em> schlägt an und klingt langsam ab, <em>Cembalo</em> zupft hell und kurz, <em>Orgel</em> hält endlos voll durch, <em>Rhodes</em> singt glockig-weich.",
          "en": "Hear the exact same C major chord on all four instruments below: <em>piano</em> strikes and decays slowly, <em>harpsichord</em> plucks bright and short, <em>organ</em> sustains endlessly, and <em>Rhodes</em> rings bell-soft.",
          "fr": "Écoutez le même accord de Do majeur sur les quatre instruments ci-dessous : le <em>piano</em> frappe puis décline doucement, le <em>clavecin</em> pince clair et bref, l’<em>orgue</em> tient sans fin et le <em>Rhodes</em> chante en clochette douce.",
          "es": "Escucha el mismo acorde de Do mayor en los cuatro instrumentos de abajo: el <em>piano</em> golpea y decae despacio, el <em>clave</em> pulsa brillante y corto, el <em>órgano</em> sostiene sin fin y el <em>Rhodes</em> canta suave como una campana.",
          "it": "Ascolta lo stesso accordo di Do maggiore sui quattro strumenti qui sotto: il <em>pianoforte</em> percuote e sfuma dolcemente, il <em>clavicembalo</em> pizzica brillante e breve, l’<em>organo</em> tiene senza fine, il <em>Rhodes</em> canta morbido e campanellato.",
          "nl": "Beluister precies hetzelfde C-majeurakkoord op alle vier de instrumenten hieronder: <em>piano</em> slaat aan en klinkt langzaam uit, <em>klavecimbel</em> tokkelt helder en kort, <em>orgel</em> houdt eindeloos aan en <em>Rhodes</em> klinkt klokachtig zacht.",
          "pl": "Posłuchaj tego samego akordu C-dur na czterech instrumentach poniżej: <em>fortepian</em> uderza i powoli gaśnie, <em>klawesyn</em> szarpie jasno i krótko, <em>organy</em> trzymają bez końca, a <em>Rhodes</em> śpiewa miękko i dzwoneczkowo.",
          "tr": "Aşağıdaki dört çalgıda aynı Do majör akorunu dinle: <em>piyano</em> vurup yavaşça söner, <em>klavsen</em> parlak ve kısa çeker, <em>org</em> sonsuza dek gür tutar, <em>Rhodes</em> ise çansı ve yumuşak şarkı söyler.",
          "uk": "Послухай той самий акорд До мажор на чотирьох інструментах нижче: <em>рояль</em> б’є й повільно згасає, <em>клавесин</em> дзвінко й коротко щипає, <em>орган</em> тягне нескінченно, а <em>Rhodes</em> м’яко дзвенить, мов дзвіночок.",
          "ur": "نیچے چاروں سازوں پر ایک ہی C میجر کارڈ سنیں: <em>پیانو</em> ضرب لگا کر آہستہ بجھتا ہے، <em>ہارپسی کارڈ</em> تیز اور مختصر چھیڑتا ہے، <em>آرگن</em> برابر تھما رہتا ہے، اور <em>روڈز</em> گھنٹی کی طرح نرم گاتا ہے۔",
          "ar": "استمع إلى تآلف دو الكبير (C Major) نفسه على الآلات الأربع أدناه: <em>البيانو</em> يطرق ويتلاشى ببطء، <em>الهاربسيكورد</em> ينتف ببريق قصير، <em>الأورغن</em> يمتد بلا نهاية، و<em>رودز</em> يغني بنعومة جرسية."
        })
      },
      {
        title: text({
          "de": "Dynamik über Finger vs. Luft",
          "en": "Dynamics via Fingers vs. Air",
          "fr": "Dynamique par les doigts ou par l’air",
          "es": "Dinámica con los dedos vs. con el aire",
          "it": "Dinamica dalle dita vs. dall’aria",
          "nl": "Dynamiek via vingers vs. lucht",
          "pl": "Dynamika z palców vs. z powietrza",
          "tr": "Parmak hızına karşı hava basıncı",
          "uk": "Динаміка пальців проти повітря",
          "ur": "انگلی کی طاقت بمقابلہ ہوا کا دباؤ",
          "ar": "الديناميك عبر الأصابع مقابل الهواء"
        }),
        text: text({
          "de": "Auf Klavier und Rhodes bestimmt die Anschlagsgeschwindigkeit die Lautstärke. Auf Cembalo und Pfeifenorgel ändern Registerzüge die Klangfülle, beim Akkordeon der Balgdruck.",
          "en": "On piano and Rhodes, key velocity controls volume directly. On harpsichord and pipe organ, stops alter fullness, while on accordion bellows pressure shapes every phrase.",
          "fr": "Sur piano et Rhodes, la vitesse d’enfoncement décide du volume. Sur clavecin et orgue à tuyaux, ce sont les registres qui modulent l’ampleur ; sur l’accordéon, la pression du soufflet.",
          "es": "En el piano y el Rhodes la velocidad al pulsar decide el volumen. En el clave y el órgano de tubos cambian la plenitud los registros, y en el acordeón la presión del fuelle.",
          "it": "Su pianoforte e Rhodes la velocità del tasto controlla il volume. Su clavicembalo e organo a canne sono i registri a variare la pienezza, mentre nella fisarmonica decide la pressione del mantice.",
          "nl": "Op piano en Rhodes bepaalt de aanslagsnelheid direct het volume. Op klavecimbel en pijporgel veranderen registers de klankrijkdom, terwijl bij de accordeon de balgdruk elke frase vormgeeft.",
          "pl": "W fortepianie i Rhodesie głośność zależy od szybkości uderzenia w klawisz. W klawesynie i organach pełnię zmieniają rejestry, a w akordeonie — nacisk miecha.",
          "tr": "Piyano ve Rhodes'ta ses şiddetini tuşa basma hızı belirler. Klavsen ve borulu orgda dolgunluğu register'lar, akordeonda ise körük basıncı değiştirir.",
          "uk": "На фортепіано й Rhodes гучність залежить від швидкості натискання. На клавесині й духовому органі насиченість змінюють регістри, а на акордеоні — тиск міха.",
          "ur": "پیانو اور روڈز پر والیوم انگلی کی رفتار سے بدلتا ہے۔ ہارپسی کارڈ اور پائپ آرگن پر اسٹاپس/رجسٹرز رنگ بدلتے ہیں، جبکہ اکارڈین پر دھونکنی کا دباؤ۔",
          "ar": "في البيانو ورودز تحدد سرعة الضغط شدة الصوت؛ وفي الهاربسيكورد وأورغن الأنابيب تغيّر السجلات امتلاء الصوت، بينما يتحكم ضغط المنفاخ في الأكورديون."
        })
      }
    ],
    demos: [
      {
        label: text({
          "de": "Klavier (C-Dur)",
          "en": "Piano (C Major)",
          "fr": "Piano (Do majeur)",
          "es": "Piano (Do mayor)",
          "it": "Pianoforte (Do maggiore)",
          "nl": "Piano (C majeur)",
          "pl": "Fortepian (C-dur)",
          "tr": "Piyano (Do majör)",
          "uk": "Фортепіано (До мажор)",
          "ur": "پیانو (C میجر)",
          "ar": "بيانو (دو كبير)"
        }),
        style: "piano",
        notes: "C4,E4,G4",
        dur: 1.5,
        step: 0
      },
      {
        label: text({
          "de": "Cembalo (C-Dur)",
          "en": "Harpsichord (C Major)",
          "fr": "Clavecin (Do majeur)",
          "es": "Clave (Do mayor)",
          "it": "Clavicembalo (Do maggiore)",
          "nl": "Klavecimbel (C majeur)",
          "pl": "Klawesyn (C-dur)",
          "tr": "Klavsen (Do majör)",
          "uk": "Клавесин (До мажор)",
          "ur": "ہارپسی کارڈ (C میجر)",
          "ar": "هاربسيكورد (دو كبير)"
        }),
        style: "cembalo",
        notes: "C4,E4,G4",
        dur: 1.2,
        step: 0
      },
      {
        label: text({
          "de": "Orgel (C-Dur)",
          "en": "Organ (C Major)",
          "fr": "Orgue (Do majeur)",
          "es": "Órgano (Do mayor)",
          "it": "Organo (Do maggiore)",
          "nl": "Orgel (C majeur)",
          "pl": "Organy (C-dur)",
          "tr": "Org (Do majör)",
          "uk": "Орган (До мажор)",
          "ur": "آرگن (C میجر)",
          "ar": "أورغن (دو كبير)"
        }),
        style: "organ",
        notes: "C4,E4,G4",
        dur: 1.6,
        step: 0
      },
      {
        label: text({
          "de": "Rhodes (C-Dur)",
          "en": "Rhodes (C Major)",
          "fr": "Rhodes (Do majeur)",
          "es": "Rhodes (Do mayor)",
          "it": "Rhodes (Do maggiore)",
          "nl": "Rhodes (C majeur)",
          "pl": "Rhodes (C-dur)",
          "tr": "Rhodes (Do majör)",
          "uk": "Rhodes (До мажор)",
          "ur": "روڈز (C میجر)",
          "ar": "رودز (دو كبير)"
        }),
        style: "rhodes",
        notes: "C4,E4,G4",
        dur: 1.6,
        step: 0
      }
    ]
  },
  toolLinks: variants({de: [{"type": "tool", "target": "piano-guide"}, {"type": "tool", "target": "freeplay"}]})
});
