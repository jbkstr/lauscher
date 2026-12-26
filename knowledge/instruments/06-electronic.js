// Lauscher • Wissen – instruments/06-electronic
"use strict";

registerEntry("INSTRUMENT_MODULES_DATA", "electronic", {
  title: text({
    "de": "Moderne & Elektronische Instrumente",
    "en": "Electronic & Studio Instruments",
    "fr": "Électronique & Studio",
    "es": "Electrónica & estudio",
    "it": "Elettronica & studio",
    "nl": "Elektronische & studio-instrumenten",
    "pl": "Elektronika i studio",
    "tr": "Elektronik & stüdyo",
    "uk": "Електроніка і студія",
    "ur": "الیکٹرانک اور اسٹوڈیو ساز",
    "ar": "الآلات الإلكترونية والاستوديو"
  }),
  subtitle: text({
    "de": "Synthesizer-Bausteine, FM, Sampler, Effekte & DAW",
    "en": "Synthesizer building blocks, FM, samplers, effects & DAW",
    "fr": "Synthétiseurs, FM, sampleurs, effets & STAN (DAW)",
    "es": "Sintetizadores, FM, samplers, efectos y DAW",
    "it": "Sintetizzatori, FM, sampler, effetti e missaggio nella DAW",
    "nl": "Synthesizer-bouwstenen, FM, samplers, effecten & DAW",
    "pl": "Syntezatory, FM, samplery, efekty i miks w DAW",
    "tr": "Synthesizer bileşenleri, FM, sampler, efektler ve DAW",
    "uk": "Модулі синтезаторів, FM, семплери, ефекти та DAW",
    "ur": "سنتھیسائزر کے حصے، FM، سیمپلرز، ایفیکٹس اور DAW",
    "ar": "مكونات السنثسايزر، FM، السامبلر، المؤثرات والـ DAW"
  }),
  icon: variants({de: "inst-electronic"}),
  intro: {
    tag: text({
      "de": "Klangdesign & Produktion",
      "en": "Sound Design & Production",
      "fr": "Sound Design & Production",
      "es": "Diseño de sonido & producción",
      "it": "Sound design & produzione",
      "nl": "Sounddesign & productie",
      "pl": "Sound design i produkcja",
      "tr": "Ses tasarımı & prodüksiyon",
      "uk": "Саунд-дизайн і продакшн",
      "ur": "ساؤنڈ ڈیزائن اور پروڈکشن",
      "ar": "تصميم الصوت والإنتاج"
    }),
    tagClass: "tag-sage",
    chip: text({
      "de": "Elektrophon & Digital",
      "en": "Electrophonic & Digital",
      "fr": "Électrophones & Numérique",
      "es": "Electrófonos & digital",
      "it": "Elettrofoni & digitale",
      "nl": "Elektrofoon & digitaal",
      "pl": "Elektrofonia i cyfra",
      "tr": "Elektrofonlar & dijital",
      "uk": "Електрофонія й цифра",
      "ur": "برقی اور ڈیجیٹل",
      "ar": "آلات إلكترونية ورقمية"
    }),
    heading: text({
      "de": "Vom Naturinstrument zur freien Konstruktion der Klangwelle",
      "en": "From Physical Resonance to Sculpting Waveforms Directly",
      "fr": "De la résonance physique à la sculpture directe des formes d’ondes",
      "es": "De la resonancia física a esculpir directamente las formas de onda",
      "it": "Dalla risonanza fisica alla scultura diretta delle forme d’onda",
      "nl": "Van fysieke resonantie naar het rechtstreeks vormgeven van geluidsgolven",
      "pl": "Od fizycznego rezonansu do rzeźbienia fal dźwiękowych",
      "tr": "Fiziksel rezonanstan dalga biçimlerini doğrudan yontmaya",
      "uk": "Від фізичного резонансу до прямого ліплення звукових хвиль",
      "ur": "طبعی گونج سے براہِ راست موجوں کی تراش خراش تک",
      "ar": "من الرنين الفيزيائي إلى نحت الموجات الصوتية مباشرة"
    }),
    body: text({
      "de": "Bei akustischen Instrumenten gibt die Physik von Holz, Messing oder Fell die Klangfarbe weitgehend vor. Elektronische Klangerzeuger beginnen dagegen beim elektrischen Signal oder mathematischen Wellenformen: Du baust selbst, wie viele Obertöne vorhanden sind, wie schnell der Ton einschwingt und wie er sich im Raum bewegt.",
      "en": "Acoustic instruments inherit their timbre from wood, brass, or skin. Electronic instruments start from raw electric voltages or digital waveforms — letting you sculpt exactly how many overtones exist, how fast a note hits, and how it evolves over time.",
      "fr": "Les instruments acoustiques héritent leur timbre du bois, du laiton ou d’une peau tendue. Les instruments électroniques partent d’ondes brutes électriques ou numériques — vous permettant de sculpter exactement la richesse harmonique, la vitesse d’attaque et l’évolution du timbre dans le temps.",
      "es": "Los instrumentos acústicos heredan su timbre de la madera, el latón o un parche tenso. Los instrumentos electrónicos parten de ondas brutas eléctricas o digitales, lo que te permite esculpir exactamente la riqueza armónica, la velocidad de ataque y la evolución del timbre en el tiempo.",
      "it": "Gli strumenti acustici ereditano il loro timbro dal legno, dall’ottone o da una pelle tesa. Gli strumenti elettronici partono da onde grezze elettriche o digitali, permettendoti di scolpire con precisione la ricchezza armonica, la velocità d’attacco e l’evoluzione del timbro nel tempo.",
      "nl": "Akoestische instrumenten danken hun klankkleur aan hout, koper of vel. Elektronische instrumenten beginnen bij elektrische spanningen of digitale golfvormen — zo bepaal je zelf hoeveel boventonen er zijn, hoe snel een noot aanzet en hoe de klank zich in de tijd ontwikkelt.",
      "pl": "Instrumenty akustyczne zawdzięczają barwę drewnu, mosiądzowi lub skórze. Instrumenty elektroniczne zaczynają od czystego napięcia lub cyfrowej próbki — pozwalając precyzyjnie kształtować ilość alikwotów, szybkość ataku i ewolucję dźwięku w czasie.",
      "tr": "Akustik çalgılar tınılarını ahşaptan, pirinçten ya da gergin deriden alır. Elektronik çalgılar ise ham elektrik veya dijital dalgalarla başlar; böylece doğuşkan zenginliğini, atak hızını ve tınının zaman içindeki evrimini hassasça şekillendirebilirsin.",
      "uk": "Акустичні інструменти отримують тембр від дерева, міді чи шкіри. Електронні інструменти стартують із чистої напруги або цифрової хвилі — дозволяючи тобі точно ліпити кількість обертонів, швидкість атаки та розвиток звуку в часі.",
      "ur": "ایکوسٹک ساز لکڑی یا پیتل سے رنگ پاتے ہیں، جبکہ الیکٹرانک ساز براہِ راست برقی وولٹیج یا ڈیجیٹل موجوں سے شروع ہوتے ہیں — یوں آپ خود طے کرتے ہیں کہ کتنے اوورٹونز ہوں، حملہ کتنا تیز ہو اور آواز وقت کے ساتھ کیسے بدلے۔",
      "ar": "تستمد الآلات الأكوستيكية طابعها من الخشب أو النحاس أو الجلد المشدود. أما الآلات الإلكترونية فتبدأ من موجات كهربائية أو رقمية خام، مما يتيح لك تشكيل ثراء التوافقيات، وسرعة البداية، وتطور الطابع الصوتي عبر الزمن بدقة تامة."
    })
  },
  items: [
    {
      name: text({
        "de": "Subtraktive Synthesizer (Analog & Virtual-Analog)",
        "en": "Subtractive Synthesizers (Analog & Virtual Analog)",
        "fr": "Synthétiseurs soustractifs (Analogiques & Virtuels)",
        "es": "Sintetizadores sustractivos (analógicos & virtuales)",
        "it": "Sintetizzatori sottrattivi (analogici & virtuali)",
        "nl": "Subtractieve synthesizers (analoog & virtueel-analoog)",
        "pl": "Syntezatory subtraktywne (analogowe i wirtualne)",
        "tr": "Çıkarımsal synthesizer'lar (analog & sanal)",
        "uk": "Субтрактивні синтезатори (аналогові та віртуальні)",
        "ur": "سب ٹریکٹو سنتھیسائزرز (Analog & Virtual Analog)",
        "ar": "السنثسايزر الطرحي (التناظري والافتراضي)"
      }),
      icon: variants({de: "inst-synth-analog"}),
      tag: text({
        "de": "Oszillator + Filter + Hüllkurve",
        "en": "Oscillator + Filter + Envelope",
        "fr": "Oscillateur + Filtre + Enveloppe",
        "es": "Oscilador + filtro + envolvente",
        "it": "Oscillatore + filtro + inviluppo",
        "nl": "Oscillator + filter + envelope",
        "pl": "Oscylator + Filtr + Obwiednia",
        "tr": "Osilatör + filtre + zarf (ADSR)",
        "uk": "Осцилятор + Фільтр + Огинаюча",
        "ur": "آسیلیٹر + فلٹر + اینویلوپ",
        "ar": "مذبذب + مرشح + غلاف (ADSR)"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "Beliebig (Sub-Bass 20 Hz bis Ultra-Höhen)",
        "en": "Full audible range (20 Hz sub-bass to ultra highs)",
        "fr": "Tout le spectre audible (du sub-grave à 20 Hz aux aigus)",
        "es": "Todo el espectro audible (del subgrave a 20 Hz a los agudos)",
        "it": "Tutto lo spettro udibile (dal sub-basso a 20 Hz agli acuti)",
        "nl": "Volledige hoorbare bereik (20 Hz subbas tot ultrahoog)",
        "pl": "Całe słyszalne pasmo (od 20 Hz subbasu po ultragórę)",
        "tr": "Tüm işitilebilir spektrum (20 Hz sub-bastan tizlere)",
        "uk": "Весь чутний спектр (від 20 Гц саб-басу до ультраверху)",
        "ur": "پوری قابلِ سماعت حد (20 Hz سب تا بلند چمک)",
        "ar": "الطيف السمعي الكامل (من 20 Hz حتى أعلى الترددات)"
      }),
      tuning: text({
        "de": "Volt/Oktave oder MIDI (inkl. Mikrotonalität)",
        "en": "Volt/Octave or MIDI (including microtonal)",
        "fr": "Volt/Octave ou MIDI (dont micro-intervalles)",
        "es": "Voltio/octava o MIDI (incluidos microintervalos)",
        "it": "Volt/ottava o MIDI (inclusi microintervalli)",
        "nl": "Volt/octaaf of MIDI (incl. microtonaal)",
        "pl": "Volt/Octave lub MIDI (aż po mikrotonalność)",
        "tr": "Volt/oktav veya MIDI (mikroaralıklar dahil)",
        "uk": "Volt/Octave або MIDI (до мікротоніки)",
        "ur": "Volt/Octave یا MIDI",
        "ar": "فولت/أوكتاف أو MIDI (بما في ذلك الميكروتونال)"
      }),
      role: text({
        "de": "Fette Bässe, Sägezahn-Leads, warme Flächenpads",
        "en": "Massive basses, saw leads, lush analog pads",
        "fr": "Basses massives, leads incisifs, nappes analogiques veloutées",
        "es": "Bajos masivos, leads incisivos, colchones analógicos aterciopelados",
        "it": "Bassi massicci, lead incisivi, pad analogici vellutati",
        "nl": "Vette bassen, zaagtand-leads, weelderige analoge pads",
        "pl": "Potężne basy, melodyjne leady i ciepłe analogowe pady",
        "tr": "Güçlü baslar, keskin lead'ler, kadifemsi analog pad'ler",
        "uk": "Могутні баси, лід-синти й теплі аналогові педи",
        "ur": "وزنی باس، تیز لیڈز اور وسیع اینالاگ پیڈز",
        "ar": "خطوط باص ضخمة، ألحان ليد حادة، وبادات تناظرية مخملية"
      }),
      earTip: text({
        "de": "Satter, obertonreicher Grundklang, der sich durch Öffnen und Schließen des Resonanz-Filters fließend von dumpf nach strahlend verwandelt.",
        "en": "Rich, overtone-packed core that sweeps smoothly from dark and muted to radiant as the resonant filter opens and closes.",
        "fr": "Timbre dense et riche en harmoniques qui passe avec fluidité de sourd à éclatant lorsqu’on ouvre et ferme le filtre résonant.",
        "es": "Timbre denso y rico en armónicos que pasa con fluidez de apagado a brillante al abrir y cerrar el filtro resonante.",
        "it": "Timbro pieno e ricco di armonici che, aprendo e chiudendo il filtro risonante, passa fluidamente da cupo a splendente.",
        "nl": "Volle, boventoonrijke basisklank die vloeiend van donker en gedempt naar stralend schuift zodra het resonante filter opent en sluit.",
        "pl": "Gęsta, bogata w alikwoty barwa, która przez otwieranie i przymykanie filtra z rezonansem płynnie przechodzi z matowej w lśniącą.",
        "tr": "Rezonanslı filtre açılıp kapandıkça boğuktan parlaklığa akıcı biçimde dönüşen dolgun, doğuşkanlı temel tını.",
        "uk": "Насичений обертонами базовий тембр, який при відкриванні й закриванні резонансного фільтра плавно змінюється від глухого до сяючого.",
        "ur": "اوورٹونز سے بھری گہری بنیاد جو ریزوننس فلٹر کھلنے اور بند ہونے پر دبے ہوئے رنگ سے چمکدار روشنی میں ڈھلتی ہے۔",
        "ar": "صوت أساسي غني بالتوافقيات يتحول بسلاسة من داكن مكتوم إلى مشرق متوهج مع فتح وإغلاق مرشح الرنين."
      }),
      desc: text({
        "de": "Das berühmteste Prinzip seit dem Minimoog: <strong>1. Oszillator (VCO)</strong> erzeugt obertonreiche Grundwellen wie <em>Sägezahn</em> (alle Obertöne – fett & streicherartig), <em>Rechteck/Puls</em> (Rechteck nur ungeradzahlige, schmaler Puls auch gerade – hohl bis nasal) oder <em>Dreieck/Sinus</em> (weich/sub). <strong>2. Filter (VCF)</strong> schneidet per <em>Cutoff</em> und <em>Resonanz</em> Obertöne ab („Wow“-Filterfahrten!). <strong>3. Hüllkurve (ADSR)</strong> regelt Attack, Decay, Sustain und Release.",
        "en": "The classic Minimoog architecture: <strong>1. Oscillator (VCO)</strong> generates harmonically rich raw waveforms like <em>Sawtooth</em> (all harmonics — fat &amp; string-like), <em>Square/Pulse</em> (square: odd harmonics only, narrower pulse adds even ones — hollow to nasal), or <em>Triangle/Sine</em> (pure/sub). <strong>2. Filter (VCF)</strong> sculpts brightness via <em>Cutoff</em> and <em>Resonance</em> sweeps! <strong>3. Envelope (ADSR)</strong> shapes Attack, Decay, Sustain, and Release.",
        "fr": "L’architecture classique popularisée par le Minimoog : <strong>1. L’Oscillateur (VCO)</strong> produit des formes d’ondes riches comme la <em>Dent de scie</em> (toutes harmoniques — large et proche des cordes), le <em>Carré/Impulsion</em> (carré : harmoniques impaires seulement, impulsion étroite : aussi paires — de creux à nasal) ou le <em>Triangle/Sinus</em> (pur/sub). <strong>2. Le Filtre (VCF)</strong> sculpte la brillance avec <em>Cutoff</em> et <em>Résonance</em> ! <strong>3. L’Enveloppe (ADSR)</strong> modèle Attaque, Déclin, Maintien et Relâchement.",
        "es": "La arquitectura clásica popularizada por el Minimoog: <strong>1. El oscilador (VCO)</strong> produce formas de onda ricas como el <em>diente de sierra</em> (todos los armónicos: amplio y cercano a las cuerdas), el <em>cuadrado/pulso</em> (armónicos impares: amaderado y hueco) o el <em>triángulo/seno</em> (puro/sub). ¡<strong>2. El filtro (VCF)</strong> esculpe el brillo con <em>cutoff</em> y <em>resonancia</em>! <strong>3. La envolvente (ADSR)</strong> modela ataque, decaimiento, sostenimiento y relajación.",
        "it": "L’architettura classica resa celebre dal Minimoog: <strong>1. L’oscillatore (VCO)</strong> genera forme d’onda ricche come il <em>dente di sega</em> (tutti gli armonici: ampio e vicino agli archi), l’<em>onda quadra/impulso</em> (armonici dispari: legnosa e cava) o il <em>triangolo/sinusoide</em> (puro/sub). <strong>2. Il filtro (VCF)</strong> scolpisce la brillantezza con <em>cutoff</em> e <em>risonanza</em>! <strong>3. L’inviluppo (ADSR)</strong> modella attacco, decadimento, sostegno e rilascio.",
        "nl": "De klassieke Minimoog-opbouw: <strong>1. Oscillator (VCO)</strong> wekt boventoonrijke basisgolven op zoals <em>zaagtand</em> (alle boventonen — vet &amp; strijkerachtig), <em>blok/puls</em> (blokgolf: alleen oneven boventonen, smallere puls voegt ook even toe — hol tot nasaal) of <em>driehoek/sinus</em> (zuiver/sub). <strong>2. Filter (VCF)</strong> vormt de helderheid met <em>cutoff</em>- en <em>resonantie</em>-sweeps! <strong>3. Envelope (ADSR)</strong> regelt Attack, Decay, Sustain en Release.",
        "pl": "Klasyczny schemat Minimooga: <strong>1. Oscylator (VCO)</strong> generuje surowe fale bogate w alikwoty — <em>piłę</em> (wszystkie składowe: tłusto i smyczkowo), <em>prostokąt/kwadrat</em> (kwadrat tylko nieparzyste, wąski impuls także parzyste — od pustego po nosowy) albo <em>trójkąt/sinus</em> (czysto). <strong>2. Filtr (VCF)</strong> rzeźbi jasność przez <em>Cutoff</em> i <em>Resonance</em>! <strong>3. Obwiednia (ADSR)</strong> steruje Attack, Decay, Sustain i Release.",
        "tr": "Minimoog ile ünlenen klasik mimari: <strong>1. Osilatör (VCO)</strong> <em>testere dişi</em> (tüm doğuşkanlar: geniş ve yaylıya yakın), <em>kare/darbe dalgası</em> (kare yalnızca tek, dar darbe çift doğuşkanları da içerir: oyuktan genizsiye) veya <em>üçgen/sinüs</em> (saf/sub) gibi zengin dalgalar üretir. <strong>2. Filtre (VCF)</strong> <em>cutoff</em> ve <em>rezonans</em> ile parlaklığı yontar! <strong>3. Zarf (ADSR)</strong> atak, düşüş, sürdürme ve bırakmayı şekillendirir.",
        "uk": "Класична архітектура Minimoog: <strong>1. Осцилятор (VCO)</strong> генерує багаті на обертони форми — <em>пилу</em> (усі обертони: жирно й по-струнному), <em>меандр/квадрат</em> (непарні: порожнисто й дерев’янисто) чи <em>трикутник/синус</em> (чисто). <strong>2. Фільтр (VCF)</strong> вирізає яскравість через <em>Cutoff</em> і <em>Resonance</em>! <strong>3. Огинаюча (ADSR)</strong> формує Attack, Decay, Sustain і Release.",
        "ur": "کلاسک Minimoog ڈھانچہ: <strong>1. آسیلیٹر (VCO)</strong> خام موجیں بناتا ہے جیسے <em>Sawtooth</em> یا <em>Square</em>؛ <strong>2. فلٹر (VCF)</strong> <em>Cutoff</em> اور <em>Resonance</em> سے چمک تراشتا ہے؛ اور <strong>3. ADSR اینویلوپ</strong> آغاز و اختتام کی رفتار طے کرتا ہے۔",
        "ar": "البنية الكلاسيكية التي اشتهر بها Minimoog: يولّد <strong>1. المذبذب (VCO)</strong> موجات خام غنية مثل <em>سن المنشار</em> (كل التوافقيات: عريض وشبيه بالوتريات)، أو <em>الموجة المربعة</em> (المربعة توافقيات فردية فقط، والنبضية الضيقة تضيف الزوجية: من المجوف إلى الأنفي)، أو <em>المثلث/الجيب</em> (نقي/ساب). وينحت <strong>2. المرشح (VCF)</strong> البريق عبر <em>التردد القاطع (Cutoff)</em> و<em>الرنين (Resonance)</em>! ويشكّل <strong>3. الغلاف (ADSR)</strong> البداية، الهبوط، الاستدامة، والتلاشي."
      }),
      demos: [
        {
          label: text({
            "de": "Sägezahn-Lead (Legato)",
            "en": "Sawtooth Lead (Legato)",
            "fr": "Lead dent de scie (Legato)",
            "es": "Lead diente de sierra (legato)",
            "it": "Lead a dente di sega (legato)",
            "nl": "Zaagtand-lead (legato)",
            "pl": "Lead z fali piłokształtnej (legato)",
            "tr": "Testere dişi lead (legato)",
            "uk": "Пилоподібний лід (Legato)",
            "ur": "Sawtooth لیڈ (Legato)",
            "ar": "ليد سن المنشار (Legato)"
          }),
          style: "synth-saw",
          notes: "C3,E3,G3,B3,C4",
          dur: 0.85,
          step: 240,
          articulation: "legato"
        },
        {
          label: text({
            "de": "Filter-Sweep (Cutoff + Resonanz)",
            "en": "Filter Sweep (Cutoff + Resonance)",
            "fr": "Balayage de filtre (Cutoff + Résonance)",
            "es": "Barrido de filtro (cutoff + resonancia)",
            "it": "Filter sweep (cutoff + risonanza)",
            "nl": "Filtersweep (cutoff + resonantie)",
            "pl": "Filter sweep (cutoff + rezonans)",
            "tr": "Filtre taraması (cutoff + rezonans)",
            "uk": "Розгортка фільтра (Cutoff + резонанс)",
            "ur": "فلٹر سوئپ (Cutoff + ریزوننس)",
            "ar": "حركة المرشح (Cutoff + رنين)"
          }),
          style: "synth-filter",
          notes: "C2,G2,C3,E3",
          dur: 2.2,
          step: 0
        },
        {
          label: text({
            "de": "Warmes Analog-Pad",
            "en": "Warm Analog Pad",
            "fr": "Nappe analogique chaleureuse",
            "es": "Colchón analógico cálido",
            "it": "Pad analogico caldo",
            "nl": "Warme analoge pad",
            "pl": "Ciepły pad analogowy",
            "tr": "Sıcak analog pad",
            "uk": "Теплий аналоговий пед",
            "ur": "گرم اینالاگ پیڈ",
            "ar": "باد تناظري دافئ"
          }),
          style: "synth-pad",
          notes: "C3,G3,B3,D4,E4",
          dur: 2.2,
          step: 0
        }
      ]
    },
    {
      name: text({
        "de": "FM-, Wavetable- & Granular-Synthese",
        "en": "FM, Wavetable & Granular Synthesis",
        "fr": "Synthèse FM, Tables d’ondes (Wavetable) & Granulaire",
        "es": "Síntesis FM, tablas de ondas (wavetable) & granular",
        "it": "Sintesi FM, wavetable & granulare",
        "nl": "FM-, wavetable- & granulaire synthese",
        "pl": "Synteza FM, wavetable i granularna",
        "tr": "FM, wavetable & granüler sentez",
        "uk": "FM-, таблично-хвильовий та гранулярний синтез",
        "ur": "FM، ویو ٹیبل اور گرینولر سنتھیسس",
        "ar": "التوليف الترددي (FM) والموجات المجدولة (Wavetable) والحبيبي (Granular)"
      }),
      icon: variants({de: "inst-synth-fm"}),
      tag: text({
        "de": "Digitale Klangwelten",
        "en": "Digital Sound Worlds",
        "fr": "Univers sonores numériques",
        "es": "Universos sonoros digitales",
        "it": "Universi sonori digitali",
        "nl": "Digitale klankwerelden",
        "pl": "Cyfrowe pejzaże brzmień",
        "tr": "Dijital ses evrenleri",
        "uk": "Цифрові звукові світи",
        "ur": "ڈیجیٹل آواز کی دنیا",
        "ar": "عوالم صوتية رقمية"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Ultra-flexibel bis zu geräuschhaften Texturen",
        "en": "Clean tones to evolving cinematic textures",
        "fr": "Des sons cristallins aux textures cinématiques mouvantes",
        "es": "De sonidos cristalinos a texturas cinematográficas en movimiento",
        "it": "Dai suoni cristallini alle trame cinematografiche in movimento",
        "nl": "Van heldere tonen tot filmische, bewegende texturen",
        "pl": "Od szklanych dzwonków po żywe tekstury filmowe",
        "tr": "Kristal seslerden hareketli sinematik dokulara",
        "uk": "Від скляних дзвонів до живих кінематографічних текстур",
        "ur": "صاف سُروں سے فلمی ماحول تک",
        "ar": "من النغمات البلورية إلى الملامس السينمائية المتحركة"
      }),
      tuning: text({
        "de": "Digital exakt / frei stimmbar",
        "en": "Sample-accurate / microtunable",
        "fr": "Précision à l’échantillon / microtonale",
        "es": "Precisión de muestra / microtonal",
        "it": "Precisione al singolo campione / microtonale",
        "nl": "Digitaal exact / microtonaal stembaar",
        "pl": "Precyzja próbkowa / mikrostrojenie",
        "tr": "Örnek düzeyinde hassas / mikrotonal",
        "uk": "Посемплова точність / мікроналаштування",
        "ur": "مائیکرو سیکنڈ درستگی",
        "ar": "دقيق على مستوى العينة / قابل للضبط الميكروتوني"
      }),
      role: text({
        "de": "80er-Glocken-E-Pianos, EDM-Bässe & Film-Sounddesign",
        "en": "’80s glass bells & electric pianos, modern bass & soundscapes",
        "fr": "Cloches vitreuses & pianos électriques ’80s, basses modernes & nappes",
        "es": "Campanas vidriosas y pianos eléctricos de los ’80, bajos modernos y colchones",
        "it": "Campane vitree e piani elettrici anni ’80, bassi moderni e pad",
        "nl": "Glazen klokken & e-piano's uit de jaren 80, moderne bassen & soundscapes",
        "pl": "Dzwoneczkowe piana lat 80., nowoczesny bas i ambient",
        "tr": "Camsı çanlar ve 80'ler elektrik piyanoları, modern baslar ve pad'ler",
        "uk": "Дзвонові електропіано 80-х, сучасний бас і ембієнт",
        "ur": "80ء کی شیشے جیسی گھنٹیاں، جدید باس اور ساؤنڈ اسکیپس",
        "ar": "أجراس زجاجية وبيانو كهربائي من الثمانينيات، باص حديث وبادات"
      }),
      earTip: text({
        "de": "Glasklare, glockige oder metallisch schimmernde Obertöne, die sich im Einschwingmoment blitzschnell verändern.",
        "en": "Glassy, bell-like, or metallic shimmering overtones that morph rapidly during the initial attack.",
        "fr": "Harmoniques cristallines, métalliques ou en cloche qui se transforment dès l’instant d’attaque.",
        "es": "Armónicos cristalinos, metálicos o acampanados que se transforman rapidísimo en el instante del ataque.",
        "it": "Armonici cristallini, campanellati o metallici che cambiano fulmineamente già nell’istante d’attacco.",
        "nl": "Glasheldere, klokachtige of metaalachtig glinsterende boventonen die tijdens de aanzet razendsnel veranderen.",
        "pl": "Krystaliczne, dzwoneczkowe lub metalicznie lśniące alikwoty, które błyskawicznie ewoluują w momencie ataku.",
        "tr": "Tam atak anında yıldırım hızıyla değişen, cam gibi berrak, çansı veya metalik parıltılı doğuşkanlar.",
        "uk": "Кришталеві, дзвонові або металево-мерехтливі обертони, що миттєво змінюються в момент атаки.",
        "ur": "شیشے جیسے صاف، گھنٹی نما یا دھاتی جھلملاتے اوورٹونز جو آواز کے پہلے لمحے میں تیزی سے بدلتے ہیں۔",
        "ar": "توافقيات بلورية جرسية أو معدنية متلألئة تتبدل بسرعة خاطفة في لحظة انطلاق الصوت."
      }),
      desc: text({
        "de": "<strong>FM-Synthese</strong> (berühmt durch den Yamaha DX7) moduliert die Frequenz einer Welle mit einer zweiten hörbaren Welle – so entstehen komplexe metallische Glocken, crispe E-Pianos und zupfige Slap-Bässe ohne Filter. <strong>Wavetable-Synths</strong> morphen nahtlos zwischen gespeicherten Einzelwellenformen, während <strong>Granular-Synthese</strong> Aufnahmen in winzige Klangkörnchen („Grains“, 10–50 ms) zerlegt und neu schichtet.",
        "en": "<strong>FM Synthesis</strong> (legendary in the Yamaha DX7) modulates one waveform’s speed at audio rate with another — creating icy metallic bells, crisp ’80s electric pianos, and rubbery slap basses with no filter. <strong>Wavetable synths</strong> glide smoothly across morphed wave frames, while <strong>Granular synths</strong> slice recordings into tiny 10–50 ms grains and re-weave shimmering clouds.",
        "fr": "La <strong>synthèse FM</strong> (légendaire sur le Yamaha DX7) module la fréquence d’une onde à vitesse audio par une autre — produisant sans filtre des cloches métalliques glacées, des pianos électriques ’80s et des basses claquantes. Les synthés à <strong>tables d’ondes</strong> glissent entre des formes d’ondes évolutives, tandis que la <strong>synthèse granulaire</strong> découpe des enregistrements en grains de 10–50 ms pour tisser des nuages sonores.",
        "es": "La <strong>síntesis FM</strong> (legendaria en el Yamaha DX7) modula la frecuencia de una onda a velocidad de audio con otra, produciendo sin filtro campanas metálicas heladas, pianos eléctricos de los ’80 y bajos restallantes. Los sintes de <strong>tablas de ondas</strong> se deslizan entre formas de onda cambiantes, mientras que la <strong>síntesis granular</strong> trocea grabaciones en granos de 10–50 ms para tejer nubes sonoras.",
        "it": "La <strong>sintesi FM</strong> (leggendaria sullo Yamaha DX7) modula la frequenza di un’onda a velocità audio con un’altra, creando senza filtri campane metalliche gelide, piani elettrici anni ’80 e bassi schioccanti. I synth <strong>wavetable</strong> scorrono tra forme d’onda mutevoli, mentre la <strong>sintesi granulare</strong> frammenta registrazioni in grani da 10–50 ms per tessere nuvole sonore.",
        "nl": "<strong>FM-synthese</strong> (beroemd door de Yamaha DX7) moduleert de frequentie van een golfvorm op hoorbare snelheid met een andere — zo ontstaan ijzige metalen klokken, heldere e-piano's uit de jaren 80 en elastische slapbassen zonder filter. <strong>Wavetablesynths</strong> glijden vloeiend tussen opgeslagen golfvormen, terwijl <strong>granulaire synths</strong> opnames in minuscule korrels van 10–50 ms opdelen en opnieuw verweven tot glinsterende klankwolken.",
        "pl": "<strong>Synteza FM</strong> (kultowa Yamaha DX7) moduluje częstotliwość jednej fali drugą w paśmie audio — tworząc krystaliczne dzwony, wyraziste e-piana lat 80. i sprężyste basy slap nawet bez filtra. <strong>Wavetable</strong> płynnie morfuje między klatkami fal, a <strong>Synteza granularna</strong> tnie nagranie na mikro-ziarna (10–50 ms), tkając gęste chmury dźwięku.",
        "tr": "<strong>FM sentezi</strong> (Yamaha DX7'de efsaneleşen) bir dalganın frekansını ses hızında başka bir dalgayla modüle ederek filtresiz buz gibi metalik çanlar, 80'ler elektrik piyanoları ve sert baslar üretir. <strong>Wavetable</strong> synth'ler değişen dalga biçimleri arasında kayar; <strong>granüler sentez</strong> ise kayıtları 10–50 ms'lik taneciklere bölüp ses bulutları örer.",
        "uk": "<strong>FM-синтез</strong> (легендарний Yamaha DX7) модулює швидкість однієї хвилі іншою на аудіочастотах — народжуючи крижані металеві дзвони, чіткі електропіано 80-х і пружні слеп-баси навіть без фільтра. <strong>Wavetable-синти</strong> плавно морфують між кадрами хвиль, а <strong>Гранулярний синтез</strong> ріже запис на 10–50 мс зерна й тче мерехтливі хмари.",
        "ur": "<strong>FM سنتھیسس</strong> (مشہور Yamaha DX7) ایک موج کی رفتار کو دوسری موج سے آڈیو اسپیڈ پر بدلتی ہے — جس سے برفیلی گھنٹیاں اور ربڑی باس بنتا ہے۔ <strong>ویو ٹیبل</strong> موجوں کی شکلوں میں ہموار تیرتا ہے اور <strong>گرینولر</strong> ریکارڈنگ کے ننھے ٹکڑوں (10–50 ms) سے بادل بُنتا ہے۔",
        "ar": "يعدّل <strong>توليف FM</strong> (الأسطوري في Yamaha DX7) تردد موجة بأخرى بسرعة سمعية، مولّداً أجراساً معدنية باردة وبيانو ثمانينيات وباصاً قوياً دون مرشح. وتنزلق أجهزة <strong>Wavetable</strong> بسلاسة بين أشكال موجية متحولة، بينما يقطّع <strong>التوليف الحبيبي</strong> التسجيلات إلى ذرات (10–50 ms) لينسج سحباً صوتية ساحرة."
      }),
      demos: [
        {
          label: text({
            "de": "FM-Glocken / DX7-Charakter",
            "en": "FM Bells / DX7 Character",
            "fr": "Cloches FM / Caractère DX7",
            "es": "Campanas FM / carácter DX7",
            "it": "Campane FM / carattere DX7",
            "nl": "FM-klokken / DX7-karakter",
            "pl": "Dzwony FM / charakter DX7",
            "tr": "FM çanları / DX7 karakteri",
            "uk": "FM-дзвони / характер DX7",
            "ur": "FM گھنٹیاں / DX7 رنگ",
            "ar": "أجراس FM / طابع DX7"
          }),
          style: "fm-bell",
          notes: "C5,G4,E5,B4,C5",
          dur: 1.25,
          step: 260,
          articulation: "arpeggio"
        },
        {
          label: text({
            "de": "Schwebendes Pad-Voicing",
            "en": "Floating Pad Voicing",
            "fr": "Nappe flottante riche en harmoniques",
            "es": "Colchón flotante rico en armónicos",
            "it": "Pad fluttuante ricco di armonici",
            "nl": "Zwevende pad-voicing",
            "pl": "Przestronny pad ambientowy",
            "tr": "Doğuşkanlarca zengin süzülen pad",
            "uk": "Об’ємний невагомий пед",
            "ur": "تیرتا ہوا پیڈ وائسنگ",
            "ar": "باد عائم غني بالتوافقيات"
          }),
          style: "synth-pad",
          notes: "A2,E3,G3,B3,D4",
          dur: 2.2,
          step: 0
        }
      ]
    },
    {
      name: text({
        "de": "Sampler, Mellotron & Drumcomputer (808 / 909 / MPC)",
        "en": "Samplers, Mellotron & Drum Machines (808 / 909 / MPC)",
        "fr": "Sampleurs, Mellotron & Boîtes à rythmes (808 / 909 / MPC)",
        "es": "Samplers, mellotron & cajas de ritmos (808 / 909 / MPC)",
        "it": "Sampler, Mellotron & drum machine (808 / 909 / MPC)",
        "nl": "Samplers, Mellotron & drumcomputers (808 / 909 / MPC)",
        "pl": "Samplery, Mellotron i automaty perkusyjne (808 / 909 / MPC)",
        "tr": "Sampler, Mellotron & drum machine (808 / 909 / MPC)",
        "uk": "Семплери, Меллотрон і драм-машини (808 / 909 / MPC)",
        "ur": "سیمپلرز، میلّوٹرون اور ڈرم مشینز (808 / 909 / MPC)",
        "ar": "السامبلر والميلوترون وآلات الإيقاع (808 / 909 / MPC)"
      }),
      icon: variants({de: "inst-drum-machine"}),
      tag: text({
        "de": "Sampling & Step-Sequencing",
        "en": "Sampling & Step Sequencing",
        "fr": "Échantillonnage & Séquenceurs à pas",
        "es": "Muestreo & secuenciadores por pasos",
        "it": "Campionamento & step sequencer",
        "nl": "Sampling & step-sequencing",
        "pl": "Sampling i sekwencer krokowy",
        "tr": "Örnekleme & adım sıralayıcı",
        "uk": "Семплінг і покроковий секвенсер",
        "ur": "سیمپلنگ اور اسٹیپ سیکوئنسنگ",
        "ar": "أخذ العينات ومنظم الخطوات"
      }),
      tagClass: "tag-peach",
      range: text({
        "de": "Volles Spektrum über Pitch-Shifting",
        "en": "Full pitched range via resampling",
        "fr": "Tessiture chromatique complète par rééchantillonnage",
        "es": "Tesitura cromática completa por remuestreo",
        "it": "Estensione cromatica completa tramite ricampionamento",
        "nl": "Volledig toonbereik via resampling",
        "pl": "Pełna skala poprzez zmianę prędkości/resampling",
        "tr": "Yeniden örneklemeyle tam kromatik aralık",
        "uk": "Весь висотний діапазон через ресемплінг",
        "ur": "ری سیمپلنگ سے مکمل رینج",
        "ar": "مدى كروماتي كامل عبر إعادة المعاينة"
      }),
      tuning: text({
        "de": "Chromatisch spielbar über Tastatur & Pads",
        "en": "Playable chromatically via keys & pads",
        "fr": "Jouables chromatiquement au clavier & aux pads",
        "es": "Tocables cromáticamente en teclado y pads",
        "it": "Suonabili cromaticamente su tastiera e pad",
        "nl": "Chromatisch bespeelbaar via toetsen & pads",
        "pl": "Chromatyczna gra z klawiatury i padów",
        "tr": "Klavye ve pad'lerde kromatik çalınabilir",
        "uk": "Хроматична гра на клавішах і педах",
        "ur": "کنجیوں اور پیڈز سے کرومیٹک",
        "ar": "قابل للعزف الكروماتي عبر المفاتيح والبادات"
      }),
      role: text({
        "de": "Hip-Hop, House, Techno, Pop-Beats & Orchester-Mockups",
        "en": "Hip-hop, house, techno, pop beats & orchestral mockups",
        "fr": "Hip-hop, house, techno, beats pop & maquettes d’orchestre",
        "es": "Hip-hop, house, techno, beats de pop y maquetas orquestales",
        "it": "Hip-hop, house, techno, beat pop e mockup orchestrali",
        "nl": "Hiphop, house, techno, popbeats & orkest-mockups",
        "pl": "Hip-hop, house, techno, bity popowe i makiety orkiestrowe",
        "tr": "Hip-hop, house, tekno, pop beat'leri ve orkestral taslaklar",
        "uk": "Хіп-хоп, хаус, техно, поп-біти й оркестрові макети",
        "ur": "ہپ ہاپ، ہاؤس، ٹیکنو، پاپ بیٹس اور آرکسٹرا ماک اپس",
        "ar": "إيقاعات الهيب هوب والهاوس والتكنو والبوب والنماذج الأوركسترالية"
      }),
      earTip: text({
        "de": "Die 808-Sub-Bass-Linie hörst du als runden, tiefen Sinus-Druck mit kurzem Kick-Stoß ganz am Anfang.",
        "en": "You recognize an 808 sub-bass line by its round, deep sine weight with a short kick punch right at the start.",
        "fr": "La ligne sub-basse 808 se reconnaît à son poids sinusoïdal rond et profond précédé d’un bref impact de kick.",
        "es": "La línea de subbajo 808 se reconoce por su peso sinusoidal redondo y profundo con un breve golpe de bombo al inicio.",
        "it": "La linea di sub-basso 808 si riconosce per la spinta sinusoidale rotonda e profonda preceduta da un breve colpo di cassa.",
        "nl": "Een 808-subbaslijn herken je aan de ronde, diepe sinusdruk met een korte kick-aanzet helemaal aan het begin.",
        "pl": "Linię subbasu 808 rozpoznasz po okrągłym, głębokim sinusoidalnym ciśnieniu z krótkim uderzeniem stopy na samym początku.",
        "tr": "808 sub-bas çizgisi, en başındaki kısa kick darbesinin ardından gelen yuvarlak, derin sinüs basıncıyla tanınır.",
        "uk": "Лінія саб-басу 808 відчувається як округлий, глибокий синусоїдальний тиск із коротким поштовхом бочки на старті.",
        "ur": "808 سب باس لائن گول، گہرے سائن دباؤ کی طرح سنائی دیتی ہے جس کے بالکل شروع میں مختصر کِک کی ضرب ہو۔",
        "ar": "تسمع خط ساب-باص 808 كضغط جيبي عميق ومستدير تسبقه دفعة كيك قصيرة في البداية."
      }),
      desc: text({
        "de": "Ein <strong>Sampler</strong> nimmt beliebige reale Klänge (Chöre, Schallplatten, Alltagsgeräusche) auf und macht sie chromatisch spielbar (Vorläufer war das analoge Tonband-<em>Mellotron</em>, bekannt u. a. durch die Beatles!). Legendäre <strong>Drumcomputer</strong> wie die Roland <em>TR-808</em> schufen ikonische elektronische Kicks, Claps und Cowbells – die abklingende 808-Kick-Sinuswelle dient im Hip-Hop und Trap heute direkt als spielbare Sub-Bass-Melodie!",
        "en": "A <strong>sampler</strong> captures any real-world sound — choirs, vinyl breaks, footsteps — and maps it across a keyboard (prefigured by the tape-based <em>Mellotron</em>!). Classic drum machines like the Roland <em>TR-808</em> gave us iconic synthetic snares, claps, and cowbells — and sustaining its decaying sine kick turns right into modern hip-hop and trap sub-bass melodies!",
        "fr": "Un <strong>sampleur (échantillonneur)</strong> capture n’importe quel son du réel — chœurs, boucles vinyles, bruits du quotidien — et le déploie sur tout un clavier (préfiguré par le <em>Mellotron</em> à bandes magnétiques !). Des boîtes à rythmes cultes comme la Roland <em>TR-808</em> ont offert caisses claires synthétiques, claps et cloches — et prolonger sa grosse caisse sinusoïdale crée les célèbres lignes de sub-basse du hip-hop et de la trap !",
        "es": "Un <strong>sampler (muestreador)</strong> captura cualquier sonido real (coros, bucles de vinilo, ruidos cotidianos) y lo despliega por todo un teclado (¡anticipado por el <em>mellotron</em> de cintas magnéticas!). Cajas de ritmos de culto como la Roland <em>TR-808</em> aportaron cajas sintéticas, palmas y cencerros, y alargar su bombo sinusoidal crea las famosas líneas de subbajo del hip-hop y el trap.",
        "it": "Un <strong>sampler (campionatore)</strong> cattura qualsiasi suono reale (cori, loop in vinile, rumori quotidiani) e lo distribuisce lungo tutta una tastiera (anticipato dal <em>Mellotron</em> a nastri magnetici!). Drum machine di culto come la Roland <em>TR-808</em> hanno regalato rullanti sintetici, clap e campanacci, e allungare la sua cassa sinusoidale crea le celebri linee di sub-basso dell’hip-hop e della trap.",
        "nl": "Een <strong>sampler</strong> neemt elk willekeurig geluid uit de echte wereld op — koren, vinyl-breaks, voetstappen — en maakt het bespeelbaar over een klavier (voorafgegaan door de op tape gebaseerde <em>Mellotron</em>!). Klassieke drumcomputers zoals de Roland <em>TR-808</em> gaven ons iconische synthetische snares, claps en cowbells — en door de uitstervende sinuskick langer aan te houden ontstaat meteen een moderne hiphop- en trap-subbasmelodie!",
        "pl": "<strong>Sampler</strong> nagrywa dowolny dźwięk świata — chór, winylowy break, kroki — i mapuje na klawiaturę (pradziadkiem był taśmowy <em>Mellotron</em>!). Klasyczne maszyny jak Roland <em>TR-808</em> podarowały kultowe werble, klaski i cowbelle — a wydłużona sinusoidalna stopa 808 stała się basową melodią hip-hopu i trapu!",
        "tr": "Bir <strong>sampler</strong> her türlü gerçek sesi (korolar, plak döngüleri, günlük sesler) yakalayıp tüm klavyeye yayar (manyetik bantlı <em>Mellotron</em> bunun öncüsüdür!). Roland <em>TR-808</em> gibi kült drum machine'ler sentetik trampetler, el çırpmaları ve cowbell'ler kazandırdı; sinüs bas davulunu uzatmak ise hip-hop ve trap'in ünlü sub-bas çizgilerini doğurdu.",
        "uk": "<strong>Семплер</strong> записує будь-який звук світу — хор, вініловий брейк, кроки — і розкладає на клавіші (прадідом був плівковий <em>Mellotron</em>!). Класичні драм-машини на кшталт Roland <em>TR-808</em> подарували культові снейри, клепи й ковбели — а подовжений синусний кік 808 став саб-бас мелодіями хіп-хопу й трепу!",
        "ur": "<strong>سیمپلر</strong> کسی بھی حقیقی آواز کو قید کر کے کی بورڈ پر پھیلا دیتا ہے۔ مشہور <em>TR-808</em> ڈرم مشین کی طویل سائن کِک آج جدید ہپ ہاپ اور ٹریپ موسیقی کی بنیادی 808 باس لائن بن چکی ہے!",
        "ar": "يلتقط <strong>السامبلر</strong> أي صوت واقعي (كورالات، مقاطع فينيل، أصوات يومية) ويوزعه على لوحة المفاتيح (وسبقه <em>الميلوترون</em> ذو الأشرطة المغناطيسية!). ومنحتنا آلات إيقاع أيقونية مثل Roland <em>TR-808</em> سنير وتصفيقاً وكاوبيل صناعية، وإطالة نغمة الكيك الجيبية فيها ولّدت خطوط الساب-باص الشهيرة في الهيب هوب والتراب."
      }),
      demos: [
        {
          label: text({
            "de": "808-Sub-Bass-Linie hören",
            "en": "Hear 808 Sub-Bass Line",
            "fr": "Écouter une ligne sub-basse 808",
            "es": "Escuchar una línea de subbajo 808",
            "it": "Ascolta una linea di sub-basso 808",
            "nl": "808-subbaslijn beluisteren",
            "pl": "Posłuchaj linii subbasu 808",
            "tr": "808 sub-bas çizgisini dinle",
            "uk": "Почути лінію саб-басу 808",
            "ur": "808 سب باس لائن سنیں",
            "ar": "استمع لخط ساب-باص 808"
          }),
          style: "sub-808",
          notes: "C2,C2,Eb2,G2,C2",
          dur: 0.72,
          step: 310,
          articulation: "legato"
        }
      ]
    },
    {
      name: text({
        "de": "Effektgeräte & Klangformung (Hall, Delay, Chorus, Drive)",
        "en": "Effects & Sound Shaping (Reverb, Delay, Chorus, Drive)",
        "fr": "Effets & Sculpture sonore (Réverbe, Delay, Chorus, Drive)",
        "es": "Efectos & modelado sonoro (reverb, delay, chorus, drive)",
        "it": "Effetti & modellazione del suono (riverbero, delay, chorus, drive)",
        "nl": "Effecten & klankvorming (galm, delay, chorus, drive)",
        "pl": "Efekty i kształtowanie brzmienia (reverb, delay, chorus, drive)",
        "tr": "Efektler & ses şekillendirme (reverb, delay, chorus, drive)",
        "uk": "Ефекти й формування звуку (Reverb, Delay, Chorus, Drive)",
        "ur": "ایفیکٹس اور آواز کی تراش خراش (Reverb، Delay، Chorus، Drive)",
        "ar": "المؤثرات وتشكيل الصوت (Reverb وDelay وChorus وDrive)"
      }),
      icon: variants({de: "inst-effects-pedal"}),
      tag: text({
        "de": "Raum, Bewegung & Sättigung",
        "en": "Space, Motion & Saturation",
        "fr": "Espace, mouvement & saturation",
        "es": "Espacio, movimiento & saturación",
        "it": "Spazio, movimento & saturazione",
        "nl": "Ruimte, beweging & verzadiging",
        "pl": "Przestrzeń, ruch i nasycenie",
        "tr": "Mekân, hareket & doygunluk",
        "uk": "Простір, рух і насичення",
        "ur": "فضا، حرکت اور گرمائش",
        "ar": "الفضاء والحركة والتشبع"
      }),
      tagClass: "tag-lilac",
      range: text({
        "de": "Hinter jedem Signal – akustisch oder elektronisch",
        "en": "After any signal — acoustic or electronic",
        "fr": "Derrière tout signal — acoustique ou électronique",
        "es": "Detrás de cualquier señal, acústica o electrónica",
        "it": "Dopo qualsiasi sorgente, acustica o elettronica",
        "nl": "Na elk signaal — akoestisch of elektronisch",
        "pl": "Za każdym sygnałem — akustycznym i elektronicznym",
        "tr": "Akustik veya elektronik her sinyalin ardından",
        "uk": "Після будь-якого сигналу — акустичного чи електронного",
        "ur": "ہر سگنل کے بعد — ایکوسٹک ہو یا الیکٹرانک",
        "ar": "خلف أي إشارة — أكوستيكية كانت أو إلكترونية"
      }),
      tuning: text({
        "de": "Dry / Wet-Mischverhältnis",
        "en": "Dry / Wet blend ratio",
        "fr": "Dosage Dry / Wet",
        "es": "Proporción de mezcla dry / wet",
        "it": "Bilanciamento dry / wet",
        "nl": "Dry/wet-mengverhouding",
        "pl": "Proporcja dry / wet",
        "tr": "Dry / wet karışım oranı",
        "uk": "Баланс сухого й обробленого (Dry / Wet)",
        "ur": "Dry / Wet کا توازن",
        "ar": "نسبة المزج بين الجاف والمعالَج (Dry / Wet)"
      }),
      role: text({
        "de": "Räumliche Tiefe, rhythmische Echos & Klangcharakter",
        "en": "Spatial depth, rhythmic echoes & tonal color",
        "fr": "Profondeur spatiale, échos rythmiques & caractère sonore",
        "es": "Profundidad espacial, ecos rítmicos y carácter tonal",
        "it": "Profondità spaziale, echi ritmici e carattere timbrico",
        "nl": "Ruimtelijke diepte, ritmische echo's & klankkleur",
        "pl": "Głębia przestrzeni, rytmiczne echa i charakter barwy",
        "tr": "Mekânsal derinlik, ritmik yankılar ve tını karakteri",
        "uk": "Просторова глибина, ритмічна луна й характер тембру",
        "ur": "کمرے کی گہرائی، تال دار گونج اور آواز کا کردار",
        "ar": "العمق المكاني، الأصداء الإيقاعية وهوية الصوت"
      }),
      earTip: text({
        "de": "Hall legt eine weiche Raumfahne um den Ton; Delay wiederholt ihn klar als rhythmisches Echo.",
        "en": "Reverb wraps the note in a smooth room tail; delay repeats it distinctly as a rhythmic echo.",
        "fr": "La réverbe enveloppe la note d’un halo de salle ; le delay la répète nettement en écho rythmique.",
        "es": "La reverb envuelve la nota en una suave cola de sala; el delay la repite con nitidez como un eco rítmico.",
        "it": "Il riverbero avvolge la nota in una morbida coda ambientale; il delay la ripete nitidamente come un eco ritmico.",
        "nl": "Galm (reverb) legt een zachte ruimtestaart om de noot; delay herhaalt hem helder als een ritmische echo.",
        "pl": "Pogłos otula dźwięk miękkim ogonem sali; delay powtarza go wyraźnie jako rytmiczne echo.",
        "tr": "Reverb notanın etrafına yumuşak bir oda kuyruğu sarar; delay ise onu net bir ritmik yankı olarak tekrarlar.",
        "uk": "Реверберація огортає звук м’яким просторовим шлейфом; ділей виразно повторює його як ритмічну луну.",
        "ur": "ریورب آواز کے گرد نرم فضائی گونج کی چادر پھیلاتا ہے؛ ڈیلے اسی سُر کو صاف تال دار بازگشت میں دہراتا ہے۔",
        "ar": "يحيط الريفيرب الصوت بذيل مكاني ناعم؛ بينما يكرره الديلاي بوضوح كصدى إيقاعي منتظم."
      }),
      desc: text({
        "de": "Effekte sind längst eigenständige Instrumente: <strong>Reverb (Hall)</strong> simuliert echte Räume von der Wohnzimmer-Kammer bis zur Kathedrale. <strong>Delay (Echo)</strong> erzeugt rhythmische Wiederholungen. <strong>Chorus & Phaser</strong> schweben durch winzige Zeit- und Phasenverschiebungen, während <strong>Saturation / Overdrive</strong> warme Obertöne hinzufügt.",
        "en": "Effects have become instruments in their own right: <strong>Reverb</strong> simulates real acoustic spaces from cozy rooms to vast cathedrals. <strong>Delay</strong> creates rhythmic echoes. <strong>Chorus &amp; phaser</strong> shimmer through tiny time and phase shifts, while <strong>saturation / overdrive</strong> adds warm harmonic grit.",
        "fr": "Les effets sont devenus de vrais instruments : la <strong>réverbe (Reverb)</strong> recrée des lieux réels, du salon à la cathédrale. Le <strong>delay</strong> génère des échos rythmiques. <strong>Chorus &amp; phaser</strong> font flotter le son par de infimes décalages de temps et de phase, tandis que <strong>saturation / overdrive</strong> enrichissent en harmoniques chaudes.",
        "es": "Los efectos son ya instrumentos propios: la <strong>reverb (reverberación)</strong> simula espacios reales, de una habitación a una catedral. El <strong>delay (eco)</strong> crea repeticiones rítmicas. <strong>Chorus &amp; phaser</strong> flotan mediante mínimos desfases de tiempo y fase, mientras que la <strong>saturación / overdrive</strong> suma armónicos cálidos.",
        "it": "Gli effetti sono veri strumenti espressivi: il <strong>riverbero (reverb)</strong> ricrea ambienti dalla piccola stanza alla cattedrale; il <strong>delay</strong> genera ripetizioni ritmiche; <strong>chorus e phaser</strong> animano il suono con micro-sfasamenti, mentre <strong>saturazione e overdrive</strong> aggiungono armonici caldi.",
        "nl": "Effecten zijn zelfstandige instrumenten geworden: <strong>Reverb (galm)</strong> bootst echte akoestische ruimtes na, van knusse kamers tot enorme kathedralen. <strong>Delay</strong> zorgt voor ritmische echo's. <strong>Chorus &amp; phaser</strong> geven een zwevend effect door minieme tijd- en faseverschuivingen, terwijl <strong>saturation / overdrive</strong> warme harmonische randjes toevoegt.",
        "pl": "Efekty dawno stały się osobnymi instrumentami: <strong>reverb (pogłos)</strong> symuluje pomieszczenia od pokoju po katedrę, <strong>delay (echo)</strong> tworzy rytmiczne powtórzenia, <strong>chorus i phaser</strong> wprowadzają falowanie mikroopóźnieniami, a <strong>saturacja / overdrive</strong> dokłada ciepłe alikwoty.",
        "tr": "Efektler artık başlı başına birer enstrümandır: <strong>Reverb (yankı)</strong> küçük odadan katedrale gerçek mekânları canlandırır; <strong>delay</strong> ritmik tekrarlar üretir; <strong>chorus &amp; phaser</strong> mikro zaman/faz kaymalarıyla hareket katar; <strong>doygunluk / overdrive</strong> ise sıcak doğuşkanlar ekler.",
        "uk": "Ефекти давно стали повноцінними інструментами: <strong>Reverb (реверберація)</strong> відтворює реальні простори від кімнати до собору. <strong>Delay (луна)</strong> створює ритмічні повтори. <strong>Chorus і Phaser</strong> додають плинного руху за рахунок мікрозатримок і зсувів фази, а <strong>Saturation / Overdrive</strong> збагачує звук теплими обертонами.",
        "ur": "ایفیکٹس اب خود باقاعدہ ساز بن چکے ہیں: <strong>Reverb (ریورب)</strong> چھوٹے کمرے سے بڑے ہال تک حقیقی فضا بناتا ہے۔ <strong>Delay (بازگشت)</strong> تال کے مطابق تکرار پیدا کرتا ہے۔ <strong>Chorus اور Phaser</strong> معمولی وقت و فیز کے فرق سے لہریں لاتے ہیں، جبکہ <strong>Saturation / Overdrive</strong> گرم اوورٹونز شامل کرتا ہے۔",
        "ar": "أصبحت المؤثرات آلات قائمة بذاتها: يحاكي <strong>الريفيرب (Reverb)</strong> فضاءات حقيقية من الغرفة الصغيرة إلى الكاتدرائية. ويصنع <strong>الديلاي (Delay)</strong> تكرارات إيقاعية. ويضيف <strong>Chorus وPhaser</strong> حركة عائمة عبر إزاحات زمنية وطورية دقيقة، بينما يمنح <strong>Saturation / Overdrive</strong> دفئاً وتوافقيات إضافية."
      }),
      demos: [
        {
          label: text({
            "de": "Trocken (Dry)",
            "en": "Dry Signal",
            "fr": "Sec (Dry)",
            "es": "Seco (dry)",
            "it": "Asciutto (dry)",
            "nl": "Droog signaal (Dry)",
            "pl": "Surowy (dry)",
            "tr": "Kuru (dry)",
            "uk": "Сухий звук (Dry)",
            "ur": "خشک آواز (Dry)",
            "ar": "صوت جاف (Dry)"
          }),
          style: "fx-dry",
          notes: "A3,C4,E4,A4",
          dur: 1,
          step: 140,
          articulation: "arpeggio"
        },
        {
          label: text({
            "de": "+ Hall (Reverb)",
            "en": "+ Reverb (Space)",
            "fr": "+ Réverbe (Espace)",
            "es": "+ Reverb (espacio)",
            "it": "+ Riverbero (reverb)",
            "nl": "+ Galm (Reverb)",
            "pl": "+ Pogłos (reverb)",
            "tr": "+ Yankı (reverb)",
            "uk": "+ Ревер (Reverb)",
            "ur": "+ ریورب (Reverb)",
            "ar": "+ ريفيرب (Reverb)"
          }),
          style: "fx-reverb",
          notes: "A3,C4,E4,A4",
          dur: 1.1,
          step: 140,
          articulation: "arpeggio"
        },
        {
          label: text({
            "de": "+ Echo (Delay)",
            "en": "+ Delay (Echo)",
            "fr": "+ Delay (Écho)",
            "es": "+ Delay (eco)",
            "it": "+ Eco (delay)",
            "nl": "+ Delay (Echo)",
            "pl": "+ Echo (delay)",
            "tr": "+ Eko (delay)",
            "uk": "+ Луна (Delay)",
            "ur": "+ بازگشت (Delay)",
            "ar": "+ صدى (Delay)"
          }),
          style: "fx-delay",
          notes: "A3,C4,E4,A4",
          dur: 0.9,
          step: 160,
          articulation: "arpeggio"
        }
      ]
    },
    {
      name: text({
        "de": "DAW, Virtuelle Instrumente & Studio-Mix",
        "en": "DAW, Virtual Instruments & Studio Mix",
        "fr": "STAN (DAW), Instruments virtuels & Mixage studio",
        "es": "DAW, instrumentos virtuales & mezcla de estudio",
        "it": "DAW, strumenti virtuali & missaggio in studio",
        "nl": "DAW, virtuele instrumenten & studiomix",
        "pl": "DAW, instrumenty wirtualne i miks studyjny",
        "tr": "DAW, sanal çalgılar & stüdyo miksi",
        "uk": "DAW, віртуальні інструменти та студійне зведення",
        "ur": "DAW، ورچوئل ساز اور اسٹوڈیو مکس",
        "ar": "محطة العمل الصوتية (DAW)، الآلات الافتراضية وميكس الاستوديو"
      }),
      icon: variants({de: "inst-daw"}),
      tag: text({
        "de": "Die moderne Studio-Werkbank",
        "en": "The Modern Studio Workbench",
        "fr": "L’atelier du studio moderne",
        "es": "El taller del estudio moderno",
        "it": "L’officina dello studio moderno",
        "nl": "De moderne studiowerkbank",
        "pl": "Nowoczesne studio w komputerze",
        "tr": "Modern stüdyonun atölyesi",
        "uk": "Сучасна студія в комп’ютері",
        "ur": "جدید اسٹوڈیو ورک بینچ",
        "ar": "ورشة الاستوديو الحديث"
      }),
      tagClass: "tag-sage",
      range: text({
        "de": "Software-Umgebung (Studio am Rechner)",
        "en": "Computer-based music environment",
        "fr": "Environnement musical informatique complet",
        "es": "Entorno musical informático completo",
        "it": "Ambiente musicale informatico completo",
        "nl": "Muzieksoftware-omgeving op de computer",
        "pl": "Kompletne cyfrowe środowisko produkcji",
        "tr": "Eksiksiz bilgisayar tabanlı müzik ortamı",
        "uk": "Повне цифрове середовище продакшну",
        "ur": "کمپیوٹر پر مبنی موسیقی کا ماحول",
        "ar": "بيئة موسيقية حاسوبية متكاملة"
      }),
      tuning: text({
        "de": "Echtzeit-Pitch & Automation",
        "en": "Real-time pitch & automation",
        "fr": "Hauteur & automation en temps réel",
        "es": "Altura y automatización en tiempo real",
        "it": "Altezza e automazione in tempo reale",
        "nl": "Realtime pitch & automatisering",
        "pl": "Korekcja wysokości i automatyka w czasie rzeczywistym",
        "tr": "Gerçek zamanlı perde ve otomasyon",
        "uk": "Корекція висоти й автоматизація в реальному часі",
        "ur": "لائیو پِچ اور آٹومیشن",
        "ar": "ضبط طبقة وأتمتة بالزمن الحقيقي"
      }),
      role: text({
        "de": "Komposition, Arrangement, Mixing & Mastering",
        "en": "Composing, arranging, mixing & mastering",
        "fr": "Composition, arrangement, mixage & mastering",
        "es": "Composición, arreglo, mezcla y masterización",
        "it": "Composizione, arrangiamento, missaggio e mastering",
        "nl": "Compositie, arrangement, mixen & masteren",
        "pl": "Kompozycja, aranżacja, miks i mastering",
        "tr": "Besteleme, düzenleme, miks ve mastering",
        "uk": "Композиція, аранжування, зведення й мастеринг",
        "ur": "کمپوزنگ، ارینجمنٹ، مکسنگ اور ماسٹرنگ",
        "ar": "التأليف، التوزيع، الميكس، والماسترينغ"
      }),
      earTip: text({
        "de": "Gute Mixes wirken aufgeräumt, weil EQ, Kompression und Panorama jedem Klang seinen klaren Platz geben.",
        "en": "Great mixes feel clean and open because EQ, compression, and panning give every sound its own clear spot.",
        "fr": "Un bon mix paraît aéré parce qu’égalisation, compression et panoramique offrent à chaque son sa place exacte.",
        "es": "Una buena mezcla suena ordenada porque el EQ, la compresión y el panorama dan a cada sonido su sitio claro.",
        "it": "Un buon mix suona ordinato perché EQ, compressione e panorama assegnano a ogni strumento uno spazio nitido.",
        "nl": "Goede mixen klinken opgeruimd en open, omdat EQ, compressie en panning elk geluid zijn eigen duidelijke plek geven.",
        "pl": "Dobre miksy brzmią przejrzyście, bo korekcja EQ, kompresja i panorama dają każdemu brzmieniu własne miejsce.",
        "tr": "İyi miksler derli toplu duyulur; çünkü EQ, kompresör ve panorama her sese kendi net yerini açar.",
        "uk": "Якісний мікс звучить охайно, бо еквалайзер, компресія й панорама відводять кожному інструменту чітке місце.",
        "ur": "اچھا مکس صاف ستھرا لگتا ہے کیونکہ EQ، کمپریسر اور پینوراما ہر آواز کو اس کی واضح جگہ دیتے ہیں۔",
        "ar": "يبدو الميكس المتقن منظماً لأن المعادل والضاغط والتوزيع المجسم يمنح كل صوت مكانه الواضح."
      }),
      desc: text({
        "de": "Heute ersetzt eine <em>Digital Audio Workstation (DAW)</em> ganze Bandmaschinen und Tonstudios: Über <strong>MIDI</strong> steuert man präzise Notenwerte und Dynamik an Software-Synthesizer oder gigantische Orchester-Sample-Libraries. Im Mix formen <strong>Equalizer (EQ)</strong> die Frequenzräume, <strong>Kompressoren</strong> bändigen Lautstärkesprünge, und <strong>Automation</strong> hält den Song lebendig.",
        "en": "A modern <em>Digital Audio Workstation (DAW)</em> packs tape decks, racks of outboard gear, and full virtual orchestras into one screen. Over <strong>MIDI</strong> you drive software synths or multi-gigabyte sample libraries, then sculpt frequency space with <strong>Equalizers (EQ)</strong>, tame peaks with <strong>Compressors</strong>, and keep songs alive with <strong>Automation</strong>.",
        "fr": "Une <em>Station de Travail Audio Numérique (STAN / DAW)</em> réunit magnétophones, racks périphériques et orchestres virtuels sur un écran. En <strong>MIDI</strong>, vous pilotez synthés logiciels et banques d’échantillons, puis vous sculptez l’espace avec les <strong>Égaliseurs (EQ)</strong>, maîtrisez la dynamique avec les <strong>Compresseurs</strong> et faites vivre le morceau par l’<strong>Automation</strong>.",
        "es": "Una <em>estación de trabajo de audio digital (DAW)</em> reúne grabadoras, racks de periféricos y orquestas virtuales en una pantalla. Con <strong>MIDI</strong> controlas sintes de software y bancos de muestras; luego esculpes las frecuencias con <strong>ecualizadores (EQ)</strong>, controlas la dinámica con <strong>compresores</strong> y mantienes viva la canción con <strong>automatización</strong>.",
        "it": "Una <em>Digital Audio Workstation (DAW)</em> riunisce registratori, rack di processori e orchestre virtuali su un solo schermo. Con il <strong>MIDI</strong> controlli synth software e librerie campionate; nel mix gli <strong>equalizzatori (EQ)</strong> scolpiscono le frequenze, i <strong>compressori</strong> controllano la dinamica e le <strong>automazioni</strong> mantengono vivo il brano.",
        "nl": "Een moderne <em>Digital Audio Workstation (DAW)</em> brengt bandrecorders, racks vol randapparatuur en complete virtuele orkesten samen op één scherm. Via <strong>MIDI</strong> stuur je softwaresynthesizers of gigantische samplebibliotheken aan, vervolgens vorm je de frequentieruimte met <strong>equalizers (EQ)</strong>, tem je pieken met <strong>compressors</strong> en houd je nummers levendig met <strong>automatisering</strong>.",
        "pl": "Współczesne <em>Digital Audio Workstation (DAW)</em> mieści magnetofony wielośladowe, racki procesorów i całe wirtualne orkiestry na jednym ekranie. Przez <strong>MIDI</strong> sterujesz syntezatorami i bibliotekami orkiestrowymi; w miksie <strong>korektor (EQ)</strong> porządkuje pasma, <strong>kompresory</strong> panują nad dynamiką, a <strong>automatyka</strong> utrzymuje utwór żywym.",
        "tr": "Bir <em>Digital Audio Workstation (DAW)</em> kayıt cihazlarını, işlemci raflarını ve sanal orkestraları tek ekranda toplar. <strong>MIDI</strong> ile yazılım synth'lerini ve örnek kütüphanelerini yönetir; mikste <strong>ekolayzerler (EQ)</strong> frekans alanlarını oyar, <strong>kompresörler</strong> dinamik sıçramaları dengeler ve <strong>otomasyon</strong> şarkıyı canlı tutar.",
        "uk": "Сучасна <em>Digital Audio Workstation (DAW)</em> вміщує магнітофони, стійки приладів і цілі віртуальні оркестри на одному екрані. По <strong>MIDI</strong> ти керуєш програмними синтами чи гігабайтними бібліотеками, а у зведенні чистиш простір <strong>Еквалайзером (EQ)</strong>, приборкуєш перепади гучності <strong>Компресором</strong> і оживляєш трек <strong>автоматизацією</strong>.",
        "ur": "جدید <em>DAW</em> پوری ورچوئل اسٹوڈیو کو ایک اسکرین میں سمیٹ لیتی ہے۔ <strong>MIDI</strong> کے ذریعے آپ سافٹ ویئر سنتھ بجاتے ہیں اور پھر <strong>EQ</strong>، <strong>کمپریسر</strong> اور <strong>آٹومیشن</strong> سے مکس کو جاندار بناتے ہیں۔",
        "ar": "تجمع <em>محطة العمل الصوتية الرقمية (DAW)</em> أجهزة التسجيل ورفوف المعالجات وأوركسترات افتراضية كاملة في شاشة واحدة. عبر <strong>MIDI</strong> تقود أجهزة السنث البرمجية ومكتبات العينات، وتنحت المساحة بـ<strong>المعادل (EQ)</strong>، وتضبط القوة بـ<strong>الضاغط (Compressor)</strong>، وتبقي الأغنية حية بـ<strong>الأتمتة (Automation)</strong>."
      }),
      demos: [
        {
          label: text({
            "de": "Warmes Synth-Layer hören",
            "en": "Hear Warm Synth Layer",
            "fr": "Écouter une couche synthé chaude",
            "es": "Escuchar capa cálida de sinte",
            "it": "Ascolta uno strato synth caldo",
            "nl": "Warme synth-laag beluisteren",
            "pl": "Posłuchaj ciepłej warstwy synth",
            "tr": "Sıcak synth katmanını dinle",
            "uk": "Почути теплий шар синтезатора",
            "ur": "گرم سنتھ پرت سنیں",
            "ar": "استمع لطبقة سنث دافئة"
          }),
          style: "synth-pad",
          notes: "F2,C3,A3,E4",
          dur: 1.9,
          step: 0
        }
      ]
    }
  ],
  extraBox: {
    heading: text({
      "de": "Die 4 Grundbausteine jedes Synthesizers",
      "en": "The 4 Core Building Blocks of Every Synthesizer",
      "fr": "Les 4 blocs fondamentaux de tout synthétiseur",
      "es": "Los 4 bloques básicos de todo sintetizador",
      "it": "I 4 mattoni fondamentali di ogni sintetizzatore",
      "nl": "De 4 basisbouwstenen van elke synthesizer",
      "pl": "4 podstawowe elementy każdego syntezatora",
      "tr": "Her synthesizer'ın 4 temel yapı taşı",
      "uk": "4 базові блоки кожного синтезатора",
      "ur": "ہر سنتھیسائزر کے 4 بنیادی حصے",
      "ar": "المكوّنات الأربعة الأساسية لكل سنثسايزر"
    }),
    facts: [
      {
        title: text({
          "de": "1. Oszillator (OSC)",
          "en": "1. Oscillator (OSC)",
          "fr": "1. Oscillateur (OSC)",
          "es": "1. Oscilador (OSC)",
          "it": "1. Oscillatore (OSC)",
          "nl": "1. Oscillator (OSC)",
          "pl": "1. Oscylator (OSC)",
          "tr": "1. Osilatör (OSC)",
          "uk": "1. Осцилятор (OSC)",
          "ur": "1. آسیلیٹر (OSC)",
          "ar": "1. المذبذب (OSC)"
        }),
        text: text({
          "de": "Liefert die rohe Grundwelle (Sinus, Dreieck, Sägezahn, Rechteck) und bestimmt Tonhöhe und Ausgangs-Obertongehalt.",
          "en": "Generates the raw waveform (sine, triangle, sawtooth, square) and sets pitch and starting harmonic content.",
          "fr": "Fournit l’onde brute (sinus, triangle, dent de scie, carré) et fixe la hauteur ainsi que la richesse harmonique de départ.",
          "es": "Genera la onda bruta (seno, triángulo, diente de sierra, cuadrada) y determina la afinación y la riqueza armónica inicial.",
          "it": "Genera la forma d’onda grezza (sinusoide, triangolo, dente di sega, quadra) e definisce altezza e contenuto armonico iniziale.",
          "nl": "Wekt de ruwe golfvorm op (sinus, driehoek, zaagtand, blokgolf) en bepaalt de toonhoogte en de hoeveelheid boventonen aan het begin.",
          "pl": "Dostarcza surową falę (sinus, trójkąt, piła, prostokąt) i określa wysokość oraz wyjściową liczbę alikwotów.",
          "tr": "Ham dalga biçimini (sinüs, üçgen, testere dişi, kare) üretir; perdeyi ve başlangıçtaki doğuşkan zenginliğini belirler.",
          "uk": "Генерує сиру вихідну хвилю (синус, трикутник, пила, прямокутник) і визначає висоту та початковий набір обертонів.",
          "ur": "خام بنیادی موج (سائن، مثلث، آری دندانے، مربع) بناتا ہے اور پِچ و ابتدائی اوورٹونز طے کرتا ہے۔",
          "ar": "يولّد الموجة الخام (جيبية، مثلثة، سن منشار، مربعة) ويحدد طبقة الصوت ومحتواه التوافقي الأولي."
        })
      },
      {
        title: text({
          "de": "2. Filter (VCF)",
          "en": "2. Filter (VCF)",
          "fr": "2. Filtre (VCF)",
          "es": "2. Filtro (VCF)",
          "it": "2. Filtro (VCF)",
          "nl": "2. Filter (VCF)",
          "pl": "2. Filtr (VCF)",
          "tr": "2. Filtre (VCF)",
          "uk": "2. Фільтр (VCF)",
          "ur": "2. فلٹر (VCF)",
          "ar": "2. المرشح (VCF)"
        }),
        text: text({
          "de": "Formt die Helligkeit wie ein Bildhauer: Ein Tiefpass nimmt Höhen weg, <em>Resonanz</em> betont die Grenzfrequenz.",
          "en": "Sculpts brightness like a chisel: a low-pass trims highs, while <em>resonance</em> boosts the cutoff frequency.",
          "fr": "Sculpte la brillance comme un ciseau : un passe-bas retire les aigus, et la <em>résonance</em> accentue la fréquence de coupure.",
          "es": "Moldea el brillo como un escultor: un paso bajo recorta agudos y la <em>resonancia</em> realza la frecuencia de corte.",
          "it": "Scolpisce la brillantezza come uno scalpello: il passa-basso attenua gli acuti, mentre la <em>risonanza</em> enfatizza la frequenza di taglio.",
          "nl": "Vormt de helderheid als een beeldhouwer: een laagdoorlaatfilter (low-pass) haalt hoge tonen weg, terwijl <em>resonantie</em> de kantelfrequentie benadrukt.",
          "pl": "Rzeźbi jasność niczym dłuto: dolnoprzepustowy zdejmuje górę, a <em>rezonans</em> podbija punkt odcięcia.",
          "tr": "Bir heykeltıraş gibi parlaklığı yontar: alçak geçiren filtre tizleri keser, <em>rezonans</em> ise kesim frekansını vurgular.",
          "uk": "Ліпить яскравість, мов скульптор: фільтр низьких частот прибирає верхи, а <em>резонанс</em> підкреслює частоту зрізу.",
          "ur": "سنگ تراش کی طرح آواز کی چمک کاٹتا ہے: لو-پاس اونچی فریکوئنسی کم کرتا ہے اور <em>ریزوننس</em> کٹ آف نقطے کو نمایاں کرتا ہے۔",
          "ar": "ينحت إشراق الصوت كالنحات: يقص مرشح التمرير المنخفض الترددات العليا، بينما يبرز <em>الرنين</em> نقطة القطع."
        })
      },
      {
        title: text({
          "de": "3. Hüllkurve (ADSR)",
          "en": "3. Envelope (ADSR)",
          "fr": "3. Enveloppe (ADSR)",
          "es": "3. Envolvente (ADSR)",
          "it": "3. Inviluppo (ADSR)",
          "nl": "3. Envelope / omhullende (ADSR)",
          "pl": "3. Obwiednia (ADSR)",
          "tr": "3. Zarf (ADSR)",
          "uk": "3. Огинаюча (ADSR)",
          "ur": "3. اینویلوپ (ADSR)",
          "ar": "3. الغلاف (ADSR)"
        }),
        text: text({
          "de": "Legt den zeitlichen Verlauf fest: <em>Attack</em> (Einschwingen), <em>Decay</em> (Abfall), <em>Sustain</em> (Haltepegel), <em>Release</em> (Ausklang).",
          "en": "Shapes volume or filter over time: <em>Attack</em> (rise), <em>Decay</em> (drop), <em>Sustain</em> (hold level), and <em>Release</em> (fade-out).",
          "fr": "Définit l’évolution dans le temps : <em>Attack</em> (montée), <em>Decay</em> (descente), <em>Sustain</em> (tenue) et <em>Release</em> (extinction).",
          "es": "Define la evolución temporal: <em>Attack</em> (subida), <em>Decay</em> (caída), <em>Sustain</em> (mantenimiento) y <em>Release</em> (apagado).",
          "it": "Disegna l’evoluzione nel tempo: <em>Attack</em> (attacco), <em>Decay</em> (decadimento), <em>Sustain</em> (livello tenuto) e <em>Release</em> (rilascio).",
          "nl": "Bepaalt het verloop van volume of filter in de tijd: <em>Attack</em> (aanzet), <em>Decay</em> (terugval), <em>Sustain</em> (aanhoudniveau) en <em>Release</em> (uitklank).",
          "pl": "Wyznacza przebieg w czasie: <em>Attack</em> (narastanie), <em>Decay</em> (opadanie), <em>Sustain</em> (poziom podtrzymania), <em>Release</em> (wybrzmienie).",
          "tr": "Sesin zaman içindeki seyrini çizer: <em>Attack</em> (yükseliş), <em>Decay</em> (düşüş), <em>Sustain</em> (tutma seviyesi) ve <em>Release</em> (sönüm).",
          "uk": "Задає розвиток звуку в часі: <em>Attack</em> (наростання), <em>Decay</em> (спад), <em>Sustain</em> (рівень утримання), <em>Release</em> (згасання).",
          "ur": "وقت کے ساتھ آواز کا سفر طے کرتا ہے: <em>Attack</em> (ابھار)، <em>Decay</em> (اتار)، <em>Sustain</em> (ٹھہراؤ)، <em>Release</em> (بجھنا)۔",
          "ar": "يرسم تطور الصوت عبر الزمن: <em>Attack</em> (البداية)، <em>Decay</em> (الهبوط)، <em>Sustain</em> (الثبات)، و<em>Release</em> (التلاشي)."
        })
      },
      {
        title: text({
          "de": "4. LFO (Modulation)",
          "en": "4. LFO (Modulation)",
          "fr": "4. LFO (Modulation)",
          "es": "4. LFO (modulación)",
          "it": "4. LFO (modulazione)",
          "nl": "4. LFO (modulatie)",
          "pl": "4. LFO (modulacja)",
          "tr": "4. LFO (modülasyon)",
          "uk": "4. LFO (модуляція)",
          "ur": "4. LFO (ماڈیولیشن)",
          "ar": "4. المذبذب البطيء (LFO)"
        }),
        text: text({
          "de": "Ein unhörbar langsamer Oszillator (0,1–10 Hz), der Tonhöhe (Vibrato), Lautstärke (Tremolo) oder Filter rhythmisch bewegt.",
          "en": "A sub-audible slow oscillator (0.1–10 Hz) that rhythmically moves pitch (vibrato), volume (tremolo), or filter cutoff.",
          "fr": "Un oscillateur lent inaudible (0,1–10 Hz) qui anime rythmiquement la hauteur (vibrato), le volume (trémolo) ou le filtre.",
          "es": "Un oscilador lento inaudible (0,1–10 Hz) que mueve rítmicamente la afinación (vibrato), el volumen (trémolo) o el filtro.",
          "it": "Un oscillatore lentissimo e non udibile (0,1–10 Hz) che muove ritmicamente intonazione (vibrato), volume (tremolo) o apertura del filtro.",
          "nl": "Een onhoorbaar trage oscillator (0,1–10 Hz) die toonhoogte (vibrato), volume (tremolo) of de filterfrequentie ritmisch laat bewegen.",
          "pl": "Niesłyszalnie wolny oscylator (0,1–10 Hz), który rytmicznie porusza wysokością (vibrato), głośnością (tremolo) lub filtrem.",
          "tr": "Duyulmayacak kadar yavaş bir osilatör (0,1–10 Hz); perdeyi (vibrato), ses şiddetini (tremolo) veya filtreyi ritmik olarak hareket ettirir.",
          "uk": "Нечутно повільний осцилятор (0,1–10 Гц), що ритмічно розгойдує висоту (вібрато), гучність (тремоло) або зріз фільтра.",
          "ur": "نہایت دھیمی موج (0.1–10 Hz) جو پِچ (وائبراٹو)، والیوم (ٹریمولو) یا فلٹر کو تال کے ساتھ جھلاتی رہتی ہے۔",
          "ar": "مذبذب بطيء غير مسموع (0.1–10 Hz) يحرك الطبقة (فيبراتو) أو الشدة (تريمولو) أو المرشح بنبض إيقاعي منتظم."
        })
      }
    ]
  },
  toolLinks: variants({de: [{"type": "ref", "target": "production"}, {"type": "tool", "target": "freeplay"}]})
});
