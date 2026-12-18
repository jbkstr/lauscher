// Lauscher • Wissen – copy/intonation
"use strict";

registerData("INTONATION_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Was ist Intonation?",
    "en": "1. What Is Intonation?",
    "fr": "1. Qu’est-ce que l’intonation ?",
    "es": "1. ¿Qué es la entonación?",
    "it": "1. Che cos’è l’intonazione?",
    "pl": "1. Czym jest intonacja?",
    "tr": "1. Entonasyon Nedir?",
    "uk": "1. Що таке інтонація?",
    "ur": "1. انٹونیشن کیا ہے؟",
    "ar": "1. ما هو التنغيم (ضبط الطبقة)؟"
  }),
  sec1Chip: text({
    "de": "Cent & Feinabstimmung",
    "en": "Cents & Fine Tuning",
    "fr": "Cents & réglage fin",
    "es": "Cents y ajuste fino",
    "it": "Cent e regolazione fine",
    "pl": "Centy i precyzja stroju",
    "tr": "Cent ve ince ayar",
    "uk": "Центи й точність висоти",
    "ur": "سینٹس اور باریک سُر",
    "ar": "السنت والضبط الدقيق"
  }),
  sec1Title: text({
    "de": "Mehr als „richtig oder falsch“ – die Kunst des exakten Treffens",
    "en": "More Than “Right or Wrong” — the Art of Hitting Pitch Cleanly",
    "fr": "Plus que « juste ou faux » — l’art de poser la note avec précision",
    "es": "Más que «bien o mal»: el arte de clavar la altura exacta",
    "it": "Più di «giusto o sbagliato»: l’arte di centrare l’altezza esatta",
    "pl": "Więcej niż „dobrze czy źle” – sztuka czystego trafiania w dźwięk",
    "tr": "“Doğru ya da yanlış”tan fazlası — notayı tam yerinden yakalama sanatı",
    "uk": "Більше ніж «правильно чи неправильно» — мистецтво чистого звучання",
    "ur": "صرف ”درست یا غلط“ نہیں — سُر کو عین مرکز پر لگانے کا فن",
    "ar": "أكثر من «صح أو خطأ» — فنّ إصابة النغمة بدقّة تامّة"
  }),
  sec1Lead: text({
    "de": "<strong>Intonation</strong> bedeutet, einen Ton nicht nur ungefähr, sondern im Klangzusammenhang exakt sauber zu treffen – bezogen auf einen Grundton, einen Akkord oder das Ensemble. Feine Abweichungen messen Musiker:innen in <strong>Cent</strong>: 100 Cent sind genau ein Halbton, 1.200 Cent eine Oktave.",
    "en": "<strong>Intonation</strong> means landing squarely on a pitch in musical context — relative to a root, a chord or an ensemble, not just in isolation. Musicians measure fine pitch offsets in <strong>cents</strong>: 100 cents equal one semitone, and 1,200 cents equal one octave.",
    "fr": "L’<strong>intonation</strong> consiste à atteindre une hauteur exactement juste dans son contexte musical — par rapport à une tonique, un accord ou un ensemble, et non de façon isolée. Les musiciens mesurent ces micro-écarts en <strong>cents</strong> : 100 cents valent un demi-ton, 1 200 cents une octave.",
    "es": "La <strong>entonación</strong> consiste en afinar una nota con precisión dentro de su contexto musical — respecto a una tónica, un acorde o un conjunto, no de forma aislada. Estas microdesviaciones se miden en <strong>cents</strong>: 100 cents equivalen a un semitono y 1.200 cents a una octava.",
    "it": "L’<strong>intonazione</strong> consiste nel centrare con precisione una nota nel contesto musicale — rispetto a una tonica, a un accordo o all’ensemble, non in isolamento. Le micro-variazioni si misurano in <strong>cent</strong>: 100 cent equivalgono a un semitono, 1.200 cent a un’ottava.",
    "pl": "<strong>Intonacja</strong> to precyzyjne trafienie w wysokość dźwięku w kontekście muzycznym – względem prymy, akordu lub zespołu, a nie w próżni. Drobne odchylenia mierzy się w <strong>centach</strong>: 100 centów to dokładnie jeden półton, a 1200 centów to oktawa.",
    "tr": "<strong>Entonasyon</strong>, bir notayı tek başına değil müzikal bağlam içinde — temel sese, akora veya topluluğa göre — tertemiz tutturmak demektir. İnce perde sapmaları <strong>cent</strong> ile ölçülür: 100 cent bir yarım sese, 1.200 cent bir oktava eşittir.",
    "uk": "<strong>Інтонація</strong> — це точне потрапляння у висоту звука в музичному контексті: відносно тоніки, акорду чи ансамблю, а не ізольовано. Мікровідхилення музиканти вимірюють у <strong>центах</strong>: 100 центів дорівнюють одному півтону, а 1 200 центів — октаві.",
    "ur": "<strong>انٹونیشن</strong> کا مطلب ہے کسی سُر کو تنہا نہیں بلکہ موسیقی کے سیاق میں — بنیادی سُر، کورڈ یا گروپ کے ساتھ — بالکل صاف لگانا۔ سُر کے باریک فرق کو <strong>سینٹس</strong> میں ناپا جاتا ہے: <span dir=\"ltr\">100 cents</span> ایک نیم سُر اور <span dir=\"ltr\">1,200 cents</span> ایک آکٹیو کے برابر ہوتے ہیں۔",
    "ar": "يعني <strong>التنغيم</strong> إصابة النغمة بنقاء داخل السياق الموسيقي — نسبةً إلى نغمة أساس أو تآلف أو فرقة، لا بمعزل عنها. يقيس الموسيقيون الانحرافات الدقيقة بوحدة <strong>السنت</strong>: <span dir=\"ltr\">100 cents</span> تساوي نصف بُعد، و<span dir=\"ltr\">1,200 cents</span> تساوي أوكتافاً كاملاً."
  }),
  sec1LeftTitle: text({
    "de": "Zu tief (flat, − Cent)",
    "en": "Too low (flat, − cents)",
    "fr": "Trop bas (bémol, − cents)",
    "es": "Baja (bemol, − cents)",
    "it": "Calante (flat, − cent)",
    "pl": "Za nisko (flat, − centy)",
    "tr": "Pes (alçak, − cent)",
    "uk": "Нижче (занижено, − центи)",
    "ur": "نیچا (فلیٹ، <span dir=\"ltr\">− cents</span>)",
    "ar": "منخفض (فلات، <span dir=\"ltr\">− cents</span>)"
  }),
  sec1LeftText: text({
    "de": "Klingt matt, schwer oder „hängend“. Im Chor, bei Streichern und Bläsern passiert das oft bei sinkender Körperspannung oder in absteigenden Linien.",
    "en": "Sounds dull, heavy or “sagging”. In choirs, strings and winds this most often happens when breath support drops or during descending lines.",
    "fr": "Sonne terne, lourd ou « affaissé ». En chœur, aux cordes ou aux vents, cela arrive souvent quand le soutien baisse ou dans les lignes descendantes.",
    "es": "Suena apagada, pesada o «caída». En coros, cuerdas y vientos suele aparecer al perder apoyo o en frases descendentes.",
    "it": "Suona opaca, pesante o «cedevole». Nel coro, negli archi e nei fiati accade spesso quando cala il sostegno o nelle frasi discendenti.",
    "pl": "Brzmi matowo, ciężko lub „opada”. W chórze, smyczkach i dętych pojawia się często przy słabszym podparciu lub w liniach opadających.",
    "tr": "Mat, ağır ya da “sarkık” duyulur. Koro, yaylılar ve nefeslilerde genellikle nefes desteği düştüğünde veya inen cümlelerde ortaya çıkar.",
    "uk": "Звучить тьмяно, важко або «просідає». У хорі, струнних і духових це часто трапляється при ослабленні опори чи у низхідних лініях.",
    "ur": "دھندلا، بوجھل یا ”ڈھلتا ہوا“ لگتا ہے۔ کورس، تار والے اور پھونک والے سازوں میں یہ اکثر سانس کا سہارا کم ہونے یا اترتی دھنوں میں ہوتا ہے۔",
    "ar": "يبدو باهتاً أو ثقيلاً أو «هابطاً». يحدث كثيراً في الكورال والوتريات وآلات النفخ عند ضعف دعم النفس أو في الجمل الهابطة."
  }),
  sec1RightTitle: text({
    "de": "Zu hoch (sharp, + Cent)",
    "en": "Too high (sharp, + cents)",
    "fr": "Trop haut (dièse, + cents)",
    "es": "Alta (sostenida, + cents)",
    "it": "Crescente (sharp, + cent)",
    "pl": "Za wysoko (sharp, + centy)",
    "tr": "Tiz (yüksek, + cent)",
    "uk": "Вище (завищено, + центи)",
    "ur": "اونچا (شارپ، <span dir=\"ltr\">+ cents</span>)",
    "ar": "مرتفع (شارب، <span dir=\"ltr\">+ cents</span>)"
  }),
  sec1RightText: text({
    "de": "Klingt eng, gedrückt oder schrill. Entsteht häufig bei zu viel Druck, Luft oder Anspannung – besonders in hohen Lagen und bei lauten Stellen.",
    "en": "Sounds pinched, strained or bright. Often caused by too much tension, air pressure or grip force — especially in high registers and loud passages.",
    "fr": "Sonne pincé, tendu ou criard. Souvent causé par un excès de pression, d’air ou de crispation — surtout dans l’aigu et les nuances fortes.",
    "es": "Suena tensa, apretada o chillona. Suele deberse a exceso de presión, aire o tensión — sobre todo en el registro agudo y pasajes fuertes.",
    "it": "Suona stretta, forzata o stridula. Nasce spesso da troppa tensione, pressione d’aria o spinta — specie nel registro acuto e nei passi forti.",
    "pl": "Brzmi ciasno, napięto lub ostro. Często wynika ze zbyt dużego nacisku, napięcia albo parcia powietrza – szczególnie w wysokim rejestrze i głośnych miejscach.",
    "tr": "Sıkışık, gergin ya da keskin duyulur. Çoğunlukla fazla baskı, hava veya kas gerginliğinden kaynaklanır — özellikle tiz bölgede ve yüksek seslerde.",
    "uk": "Звучить затиснуто, напружено або різко. Часто виникає через надмірний тиск, напругу чи подачу повітря — особливо у високому регістрі та на форте.",
    "ur": "تنگ، دبا ہوا یا تیز لگتا ہے۔ عموماً زیادہ دباؤ، ہوا یا کھنچاؤ سے پیدا ہوتا ہے — خاص طور پر اونچے رجسٹر اور بلند آواز میں۔",
    "ar": "يبدو مشدوداً أو ضيّقاً أو حادّاً. ينتج غالباً عن فرط الضغط أو التوتر أو دفع الهواء — خصوصاً في الطبقات العالية والمقاطع القوية."
  }),
  sec1BtnFlat: text({
    "de": "▶ Zu tief (−25 ct)",
    "en": "▶ Too low (−25 ct)",
    "fr": "▶ Trop bas (−25 ct)",
    "es": "▶ Baja (−25 ct)",
    "it": "▶ Calante (−25 ct)",
    "pl": "▶ Za nisko (−25 ct)",
    "tr": "▶ Pes (−25 ct)",
    "uk": "▶ Нижче (−25 ct)",
    "ur": "▶ نیچا (<span dir=\"ltr\">−25 ct</span>)",
    "ar": "▶ منخفض (<span dir=\"ltr\">−25 ct</span>)"
  }),
  sec1BtnClean: text({
    "de": "▶ Sauber (0 ct)",
    "en": "▶ In tune (0 ct)",
    "fr": "▶ Juste (0 ct)",
    "es": "▶ Afinada (0 ct)",
    "it": "▶ Intonata (0 ct)",
    "pl": "▶ Czysto (0 ct)",
    "tr": "▶ Temiz (0 ct)",
    "uk": "▶ Чисто (0 ct)",
    "ur": "▶ صاف (<span dir=\"ltr\">0 ct</span>)",
    "ar": "▶ مضبوط (<span dir=\"ltr\">0 ct</span>)"
  }),
  sec1BtnSharp: text({
    "de": "▶ Zu hoch (+25 ct)",
    "en": "▶ Too high (+25 ct)",
    "fr": "▶ Trop haut (+25 ct)",
    "es": "▶ Alta (+25 ct)",
    "it": "▶ Crescente (+25 ct)",
    "pl": "▶ Za wysoko (+25 ct)",
    "tr": "▶ Tiz (+25 ct)",
    "uk": "▶ Вище (+25 ct)",
    "ur": "▶ اونچا (<span dir=\"ltr\">+25 ct</span>)",
    "ar": "▶ مرتفع (<span dir=\"ltr\">+25 ct</span>)"
  }),
  sec2Tag: text({
    "de": "2. Schwebungen hören",
    "en": "2. Hearing Acoustic Beating",
    "fr": "2. Entendre les battements",
    "es": "2. Escuchar los batimientos",
    "it": "2. Ascoltare i battimenti",
    "pl": "2. Słyszenie dudnień",
    "tr": "2. Vurumları (Dalgalanmayı) Duymak",
    "uk": "2. Слухаємо биття",
    "ur": "2. آواز کی دھڑکنیں (بیٹنگ) سننا",
    "ar": "2. سماع النبضات الصوتية"
  }),
  sec2Chip: text({
    "de": "Akustischer Kompass",
    "en": "Built-In Compass",
    "fr": "Boussole acoustique",
    "es": "Brújula acústica",
    "it": "Bussola acustica",
    "pl": "Akustyczny kompas",
    "tr": "Akustik pusula",
    "uk": "Акустичний компас",
    "ur": "سمعی قطب نما",
    "ar": "البوصلة السمعية"
  }),
  sec2Title: text({
    "de": "Warum das Ohr Verstimmungen als „Wabern“ spürt",
    "en": "Why Your Ear Feels Out-of-Tune Notes as a “Wobble”",
    "fr": "Pourquoi l’oreille perçoit une fausseté comme une « oscillation »",
    "es": "Por qué el oído percibe la desafinación como un «vaivén»",
    "it": "Perché l’orecchio sente una stonatura come un «ondeggiamento»",
    "pl": "Dlaczego ucho odbiera nieczystość jako „falowanie”",
    "tr": "Kulak akortsuzluğu neden “dalgalanma” olarak hisseder?",
    "uk": "Чому вухо відчуває неточність як «коливання»",
    "ur": "کان بے سُرے پن کو ”لہرانے“ کی طرح کیوں محسوس کرتا ہے؟",
    "ar": "لماذا تشعر الأذن بعدم الضبط كـ «تموّج»؟"
  }),
  sec2Lead: text({
    "de": "Sind zwei Töne minimal gegeneinander verstimmt, verstärken und schwächen sich ihre Schallwellen abwechselnd – ein rhythmisches Pulsieren entsteht: die <strong>Schwebung</strong>. Je größer der Abstand, desto schneller das Flirren. Rückt der Ton an die saubere Stelle, wird das Wogen langsamer und verschwindet schließlich ganz. Wie schnell, hängt auch von der Tonhöhe ab: Bei a¹ (440 Hz) ergeben 30 Cent etwa 8 Schwebungen pro Sekunde, 10 Cent etwa 2,5 – eine Oktave tiefer nur halb so viele.",
    "en": "When two pitches are slightly out of tune, their sound waves alternately reinforce and cancel each other, creating a rhythmic pulsing called <strong>beating</strong>. The further apart they are, the faster the flutter. As the note slides into tune, the waves slow down and vanish into a steady glow. How fast also depends on pitch: at A4 (440 Hz), 30 cents give about 8 beats per second and 10 cents about 2.5 — an octave lower, only half as many.",
    "fr": "Lorsque deux notes sont légèrement désaccordées, leurs ondes se renforcent et s’annulent tour à tour, créant une pulsation rythmique appelée <strong>battement</strong>. Plus l’écart est grand, plus le tremblement est rapide. Quand la note rejoint le point juste, le battement ralentit puis disparaît dans une lumière stable. La vitesse dépend aussi de la hauteur : au La4 (440 Hz), 30 cents donnent environ 8 battements par seconde et 10 cents environ 2,5 — une octave plus bas, deux fois moins.",
    "es": "Cuando dos notas están ligeramente desafinadas, sus ondas se refuerzan y se cancelan de forma alterna, produciendo un pulso rítmico llamado <strong>batimiento</strong>. Cuanto mayor es el desvío, más rápido es el temblor. Al acercarse al punto exacto, el pulso se frena hasta desaparecer en una calma luminosa. La velocidad depende también de la altura: en La4 (440 Hz), 30 cents dan unos 8 batimientos por segundo y 10 cents unos 2,5; una octava más abajo, la mitad.",
    "it": "Quando due note sono leggermente scordate, le loro onde sonore si rafforzano e si annullano a vicenda, creando una pulsazione ritmica chiamata <strong>battimento</strong>. Più ampio è lo scarto, più rapido è lo sfarfallio. Quando la nota raggiunge il punto esatto, il battimento rallenta e svanisce in una calma luminosa. La velocità dipende anche dall’altezza: sul La4 (440 Hz) 30 cent danno circa 8 battimenti al secondo e 10 cent circa 2,5; un’ottava sotto, la metà.",
    "pl": "Gdy dwa dźwięki są minimalnie rozstrojone, ich fale na przemian się wzmacniają i znoszą, tworząc rytmiczne pulsowanie zwane <strong>dudnieniem</strong>. Im większy błąd, tym szybsze migotanie. Gdy dźwięk zbliża się do czystego miejsca, falowanie zwalnia i znika w spokojnym rezonansie. Tempo zależy też od wysokości: przy a¹ (440 Hz) 30 centów daje ok. 8 dudnień na sekundę, a 10 centów ok. 2,5 – oktawę niżej tylko połowę.",
    "tr": "İki ses birbirine göre azıcık akortsuz olduğunda ses dalgaları sırayla birbirini güçlendirir ve zayıflatır; buna <strong>vurum (beating)</strong> denir. Sapma büyüdükçe titreşim hızlanır. Nota temiz noktaya yaklaştıkça dalgalanma yavaşlar ve dingin bir parıltıda kaybolur. Hız perdeye de bağlıdır: La4'te (440 Hz) 30 sent saniyede yaklaşık 8, 10 sent yaklaşık 2,5 vurum verir; bir oktav peste bunun yarısı.",
    "uk": "Коли два звуки трохи розстроєні один відносно одного, їхні хвилі почергово підсилюються і гасять одна одну — виникає ритмічна пульсація, яку називають <strong>биттям</strong>. Чим більше відхилення, тим швидше мерехтіння. Коли звук стає на чисте місце, хвилі сповільнюються і зникають у спокійному резонансі. Швидкість залежить і від висоти: на A4 (440 Гц) 30 центів дають близько 8 биттів за секунду, 10 центів – близько 2,5, а октавою нижче – удвічі менше.",
    "ur": "جب دو سُر آپس میں ذرا سے بے سُرے ہوں تو ان کی موجیں باری باری ایک دوسرے کو تیز اور مدہم کرتی ہیں — اس تال دار تھرتھراہٹ کو <strong>بیٹنگ (دھڑکن)</strong> کہتے ہیں۔ فرق جتنا زیادہ ہو، کپکپاہٹ اتنی ہی تیز ہوتی ہے۔ سُر کے عین درست جگہ پہنچتے ہی لہرانا سست ہو کر پُرسکون چمک میں غائب ہو جاتا ہے۔ رفتار سُر کی بلندی پر بھی منحصر ہے: A4 (440 Hz) پر 30 سینٹ تقریباً 8 دھڑکنیں فی سیکنڈ اور 10 سینٹ تقریباً 2.5 دیتے ہیں — ایک آکٹیو نیچے اس کا آدھا۔",
    "ar": "عندما تنحرف نغمتان قليلاً إحداهما عن الأخرى، تتعزّز موجتاهما وتضعفان بالتناوب، فيظهر نبض إيقاعي يُعرف بـ <strong>النبضات (Beating)</strong>. كلّما زاد الانحراف تسارع الارتجاف؛ وحين تستقرّ النغمة في مكانها الصحيح يبطؤ التموّج حتى يختفي في صفاء هادئ. وتتوقف السرعة أيضاً على الطبقة: عند A4 (440 Hz) يعطي انحراف 30 سنتاً نحو 8 نبضات في الثانية، و10 سنتات نحو 2.5 — وفي الأوكتاف الأدنى نصف ذلك."
  }),
  sec2Facts: [
    {
      name: text({
        "de": "±30–35 ct (deutlich)",
        "en": "±30–35 ct (clear)",
        "fr": "±30–35 ct (net)",
        "es": "±30–35 ct (claro)",
        "it": "±30–35 ct (netto)",
        "pl": "±30–35 ct (wyraźne)",
        "tr": "±30–35 ct (belirgin)",
        "uk": "±30–35 ct (помітно)",
        "ur": "<span dir=\"ltr\">±30–35 ct</span> (واضح)",
        "ar": "<span dir=\"ltr\">±30–35 ct</span> (واضح)"
      }),
      desc: text({
        "de": "Schnelles, unruhiges Flirren – leicht zu hören und ideal für den Einstieg.",
        "en": "Fast, restless flutter — easy to spot and ideal for starting out.",
        "fr": "Tremblement rapide et agité — facile à repérer et idéal pour débuter.",
        "es": "Temblor rápido e inquieto — fácil de detectar e ideal para empezar.",
        "it": "Sfarfallio veloce e agitato — facile da riconoscere e ideale per iniziare.",
        "pl": "Szybkie, niespokojne drżenie – łatwe do usłyszenia i idealne na start.",
        "tr": "Hızlı ve huzursuz titreme — duyması kolaydır, başlangıç için idealdir.",
        "uk": "Швидке, неспокійне мерехтіння — легко розпізнати й ідеально для початку.",
        "ur": "تیز، بے چین تھرتھراہٹ — سننے میں آسان اور آغاز کے لیے بہترین۔",
        "ar": "ارتجاف سريع وقلق — سهل التمييز ومثالي للبداية."
      })
    },
    {
      name: text({
        "de": "±15–20 ct (mittel)",
        "en": "±15–20 ct (moderate)",
        "fr": "±15–20 ct (moyen)",
        "es": "±15–20 ct (medio)",
        "it": "±15–20 ct (medio)",
        "pl": "±15–20 ct (średnie)",
        "tr": "±15–20 ct (orta)",
        "uk": "±15–20 ct (середньо)",
        "ur": "<span dir=\"ltr\">±15–20 ct</span> (درمیانہ)",
        "ar": "<span dir=\"ltr\">±15–20 ct</span> (متوسط)"
      }),
      desc: text({
        "de": "Klar hörbares Pulsieren wie ein sanftes Tremolo über dem Klang.",
        "en": "Distinct pulsing, like a gentle tremolo riding over the sound.",
        "fr": "Pulsation clairement audible, comme un léger trémolo dans le son.",
        "es": "Pulsación claramente audible, como un trémolo suave sobre el sonido.",
        "it": "Pulsazione ben udibile, simile a un leggero tremolo sopra il suono.",
        "pl": "Wyraźne pulsowanie przypominające łagodne tremolo w brzmieniu.",
        "tr": "Sesin üzerinde yumuşak bir tremolo gibi net biçimde duyulan nabız.",
        "uk": "Чітка пульсація, схожа на м’яке тремоло поверх звучання.",
        "ur": "آواز کے اوپر ہلکے ٹریمولو جیسی واضح دھڑکن۔",
        "ar": "نبض مسموع بوضوح يشبه تريمولو ناعماً فوق الصوت."
      })
    },
    {
      name: text({
        "de": "±5–10 ct (fein)",
        "en": "±5–10 ct (fine)",
        "fr": "±5–10 ct (fin)",
        "es": "±5–10 ct (fino)",
        "it": "±5–10 ct (fine)",
        "pl": "±5–10 ct (subtelne)",
        "tr": "±5–10 ct (ince)",
        "uk": "±5–10 ct (тонко)",
        "ur": "<span dir=\"ltr\">±5–10 ct</span> (باریک)",
        "ar": "<span dir=\"ltr\">±5–10 ct</span> (دقيق)"
      }),
      desc: text({
        "de": "Langsames, träges Wogen – der Feinbereich für Chor, Orchester und Studio.",
        "en": "Slow, lazy swelling — the precision zone for choirs, orchestras and studio work.",
        "fr": "Ondulation lente et souple — le domaine de précision du chœur, de l’orchestre et du studio.",
        "es": "Vaivén lento y sutil — la zona de precisión para coro, orquesta y estudio.",
        "it": "Ondeggiamento lento e sottile — la fascia di precisione per coro, orchestra e studio.",
        "pl": "Powolne, miękkie falowanie – strefa precyzji chóru, orkiestry i studia.",
        "tr": "Yavaş, sakin dalgalanma — koro, orkestra ve stüdyo için hassas bölge.",
        "uk": "Повільне, плавне коливання — зона точності для хору, оркестру й студії.",
        "ur": "سست، نرم لہر — کورس، آرکسٹرا اور اسٹوڈیو کی باریک حد۔",
        "ar": "تموّج بطيء وهادئ — نطاق الدقّة للجوقة والأوركسترا والاستوديو."
      })
    },
    {
      name: text({
        "de": "0 ct (eingerastet)",
        "en": "0 ct (locked in)",
        "fr": "0 ct (verrouillé)",
        "es": "0 ct (encajado)",
        "it": "0 ct (agganciato)",
        "pl": "0 ct (zaskoczenie)",
        "tr": "0 ct (oturmuş)",
        "uk": "0 ct (влучно)",
        "ur": "<span dir=\"ltr\">0 ct</span> (پوری طرح بیٹھا ہوا)",
        "ar": "<span dir=\"ltr\">0 ct</span> (مستقر تماماً)"
      }),
      desc: text({
        "de": "Ruhiges Leuchten und spürbare Resonanz – der Ton „rastet ein“.",
        "en": "Calm radiance and open resonance — the pitch “clicks into place”.",
        "fr": "Calme lumineux et résonance ouverte — la note « s’enclenche ».",
        "es": "Brillo tranquilo y resonancia abierta — la nota «encaja» en su sitio.",
        "it": "Luce calma e risonanza piena — la nota «scatta al suo posto».",
        "pl": "Spokojny blask i otwarty rezonans – dźwięk „wskakuje na miejsce”.",
        "tr": "Sakin parlaklık ve açık rezonans — ses adeta “yerine oturur”.",
        "uk": "Спокійне сяйво й відкритий резонанс — звук «стає на місце».",
        "ur": "پُرسکون چمک اور کھلی گونج — سُر گویا ”اپنی جگہ بیٹھ جاتا ہے“۔",
        "ar": "إشراق هادئ ورنين مفتوح — «تستقر» النغمة في موضعها."
      })
    }
  ],
  sec2BtnFast: text({
    "de": "▶ Starkes Flirren (+30 ct)",
    "en": "▶ Fast flutter (+30 ct)",
    "fr": "▶ Battement rapide (+30 ct)",
    "es": "▶ Batimiento rápido (+30 ct)",
    "it": "▶ Battimento rapido (+30 ct)",
    "pl": "▶ Szybkie dudnienie (+30 ct)",
    "tr": "▶ Hızlı vurum (+30 ct)",
    "uk": "▶ Швидке биття (+30 ct)",
    "ur": "▶ تیز دھڑکن (<span dir=\"ltr\">+30 ct</span>)",
    "ar": "▶ نبض سريع (<span dir=\"ltr\">+30 ct</span>)"
  }),
  sec2BtnSlow: text({
    "de": "▶ Langsames Wogen (+10 ct)",
    "en": "▶ Slow wobble (+10 ct)",
    "fr": "▶ Ondulation lente (+10 ct)",
    "es": "▶ Vaivén lento (+10 ct)",
    "it": "▶ Ondeggiamento lento (+10 ct)",
    "pl": "▶ Wolne falowanie (+10 ct)",
    "tr": "▶ Yavaş dalgalanma (+10 ct)",
    "uk": "▶ Повільне коливання (+10 ct)",
    "ur": "▶ سست لہر (<span dir=\"ltr\">+10 ct</span>)",
    "ar": "▶ تموّج بطيء (<span dir=\"ltr\">+10 ct</span>)"
  }),
  sec2BtnLocked: text({
    "de": "▶ Eingerastet (0 ct)",
    "en": "▶ Locked in (0 ct)",
    "fr": "▶ Verrouillé (0 ct)",
    "es": "▶ Encajado (0 ct)",
    "it": "▶ Agganciato (0 ct)",
    "pl": "▶ Czysto w punkt (0 ct)",
    "tr": "▶ Yerine oturmuş (0 ct)",
    "uk": "▶ Чисто на місці (0 ct)",
    "ur": "▶ بالکل صاف (<span dir=\"ltr\">0 ct</span>)",
    "ar": "▶ مستقر تماماً (<span dir=\"ltr\">0 ct</span>)"
  }),
  sec3Tag: text({
    "de": "3. Reine vs. gleichstufige Stimmung",
    "en": "3. Just vs. Equal Temperament",
    "fr": "3. Intonation juste vs. tempérament égal",
    "es": "3. Afinación justa vs. temperamento igual",
    "it": "3. Intonazione giusta vs. temperamento equabile",
    "pl": "3. Strój czysty a równomiernie temperowany",
    "tr": "3. Doğal Akort vs. Eşit Tampereman",
    "uk": "3. Чистий стрій vs. рівномірна темперація",
    "ur": "3. خالص سُر بمقابلہ مساوی ٹیمپرامینٹ",
    "ar": "3. الضبط الخالص مقابل التعديل المتساوي"
  }),
  sec3Chip: text({
    "de": "Warum 5 : 4 einrastet",
    "en": "Why 5 : 4 Locks In",
    "fr": "Pourquoi 5 : 4 s’enclenche",
    "es": "Por qué 5 : 4 encaja",
    "it": "Perché 5 : 4 si aggancia",
    "pl": "Dlaczego 5 : 4 „zaskakuje”",
    "tr": "5 : 4 neden oturur?",
    "uk": "Чому 5 : 4 «клацає»",
    "ur": "<span dir=\"ltr\">5 : 4</span> کیوں بیٹھتا ہے",
    "ar": "لماذا تستقر نسبة <span dir=\"ltr\">5 : 4</span>"
  }),
  sec3Title: text({
    "de": "Im Akkord klingt „rein“ anders als am Klavier",
    "en": "In a Chord, “In Tune” Sounds Different From a Piano",
    "fr": "Dans un accord, « juste » ne sonne pas comme au piano",
    "es": "En un acorde, «afinado» suena distinto que en un piano",
    "it": "In un accordo, «intonato» suona diverso dal pianoforte",
    "pl": "W akordzie „czysto” brzmi inaczej niż na fortepianie",
    "tr": "Akorda “temiz” tınlamak piyanodan farklıdır",
    "uk": "В акорді «чисто» звучить інакше, ніж на фортепіано",
    "ur": "کورڈ میں ”صاف“ سُر پیانو سے مختلف سنائی دیتا ہے",
    "ar": "في التآلف، «المضبوط» يختلف صوته عن البيانو"
  }),
  sec3Lead: text({
    "de": "Ein Klavier nutzt die <strong>gleichstufige Stimmung</strong> (jeder Halbton genau 100 Cent), damit alle 24 Tonarten gleichermaßen funktionieren. Stimmen, Streicher und Bläser können jeden Ton flexibel anpassen und stimmen Akkorde <strong>rein</strong>, sodass sich die Obertöne ohne Schwebung treffen:",
    "en": "A piano uses <strong>equal temperament</strong> (every semitone is exactly 100 cents) so all 24 keys work equally well. Voices, strings and wind instruments can adjust every note live and tune chords in <strong>just intonation</strong> so the overtones align without beating:",
    "fr": "Un piano utilise le <strong>tempérament égal</strong> (chaque demi-ton fait exactement 100 cents) afin que les 24 tonalités fonctionnent pareillement. Voix, cordes et vents peuvent ajuster chaque note en direct et accorder les accords en <strong>intonation juste</strong> pour aligner les harmoniques sans battements :",
    "es": "El piano usa el <strong>temperamento igual</strong> (cada semitono mide exactamente 100 cents) para que las 24 tonalidades funcionen igual. Voces, cuerdas y vientos ajustan cada nota en directo y afinan acordes en <strong>entonación justa</strong> para que los armónicos coincidan sin batimientos:",
    "it": "Il pianoforte usa il <strong>temperamento equabile</strong> (ogni semitono misura esattamente 100 cent) così tutte le 24 tonalità funzionano allo stesso modo. Voci, archi e fiati possono modellare ogni nota in tempo reale e accordare gli accordi in <strong>intonazione giusta</strong>, allineando gli armonici senza battimenti:",
    "pl": "Fortepian korzysta ze <strong>stroju równomiernie temperowanego</strong> (każdy półton ma równo 100 centów), dzięki czemu wszystkie 24 tonacje działają jednakowo. Głosy, smyczki i dęte mogą korygować każdy dźwięk na żywo i stroić akordy <strong>czysto</strong>, aby alikwoty spotkały się bez dudnień:",
    "tr": "Piyano, 24 tonun tamamının eşit çalışması için <strong>eşit tampereman</strong> kullanır (her yarım ses tam 100 cent). İnsan sesi, yaylılar ve nefesliler her notayı anlık ayarlayabilir; akorları doğuşkanların vurumsuz örtüştüğü <strong>doğal (saf) entonasyonla</strong> tınlatır:",
    "uk": "Фортепіано використовує <strong>рівномірно темперований стрій</strong> (кожний півтон рівно 100 центів), щоб усі 24 тональності звучали однаково. Голоси, струнні й духові можуть гнучко підлаштовувати кожен звук і будують акорди в <strong>чистому строї</strong>, де обертони збігаються без биття:",
    "ur": "پیانو <strong>مساوی ٹیمپرامینٹ</strong> استعمال کرتا ہے (ہر نیم سُر پورا <span dir=\"ltr\">100 cents</span>) تاکہ تمام 24 سکیلز یکساں چلیں۔ آواز، تار والے اور پھونک والے ساز ہر سُر کو براہِ راست سنوار سکتے ہیں اور کورڈز کو <strong>خالص انٹونیشن</strong> میں بجاتے ہیں تاکہ اوورٹونز بغیر دھڑکن کے مل جائیں:",
    "ar": "يعتمد البيانو <strong>التعديل المتساوي</strong> (كل نصف بُعد يساوي <span dir=\"ltr\">100 cents</span> تماماً) لتعمل السلالم الـ 24 بالتساوي. أمّا الصوت البشري والوتريات وآلات النفخ فتستطيع تعديل كل نغمة حيّاً وضبط التآلفات بـ <strong>الضبط الخالص</strong> حتى تتطابق التوافقيات بلا نبضات:"
  }),
  sec3Ratios: [
    {
      name: text({
        "de": "Oktave (2 : 1)",
        "en": "Octave (2 : 1)",
        "fr": "Octave (2 : 1)",
        "es": "Octava (2 : 1)",
        "it": "Ottava (2 : 1)",
        "pl": "Oktawa (2 : 1)",
        "tr": "Oktav (2 : 1)",
        "uk": "Октава (2 : 1)",
        "ur": "آکٹیو (<span dir=\"ltr\">2 : 1</span>)",
        "ar": "الأوكتاف (<span dir=\"ltr\">2 : 1</span>)"
      }),
      offset: "0 ct",
      desc: text({
        "de": "In beiden Stimmungen identisch – absolut ruhig, offen und ohne Reibung.",
        "en": "Identical in both systems — completely still, open and friction-free.",
        "fr": "Identique dans les deux systèmes — parfaitement stable, ouverte et sans frottement.",
        "es": "Idéntica en ambos sistemas — completamente quieta, abierta y sin roce.",
        "it": "Identica in entrambi i sistemi — del tutto ferma, aperta e priva di attrito.",
        "pl": "Identyczna w obu systemach – całkowicie spokojna, otwarta i bez tarcia.",
        "tr": "İki sistemde de birebir aynı — tamamen sakin, açık ve sürtünmesiz.",
        "uk": "Однакова в обох системах — абсолютно спокійна, відкрита й без тертя.",
        "ur": "دونوں نظاموں میں بالکل ایک جیسا — مکمل پُرسکون، کھلا اور بے رگڑ۔",
        "ar": "متطابق في النظامين — ساكن تماماً ومفتوح بلا احتكاك."
      })
    },
    {
      name: text({
        "de": "Reine Quinte (3 : 2)",
        "en": "Pure Fifth (3 : 2)",
        "fr": "Quinte pure (3 : 2)",
        "es": "Quinta pura (3 : 2)",
        "it": "Quinta pura (3 : 2)",
        "pl": "Czysta kwinta (3 : 2)",
        "tr": "Tam Beşli (3 : 2)",
        "uk": "Чиста квінта (3 : 2)",
        "ur": "خالص پانچواں (<span dir=\"ltr\">3 : 2</span>)",
        "ar": "الخامسة التامّة (<span dir=\"ltr\">3 : 2</span>)"
      }),
      offset: "+2 ct",
      desc: text({
        "de": "Nur winzige 2 Cent weiter als am Klavier – das stabile Rückgrat im Ensemble.",
        "en": "Just a tiny 2 cents wider than on a piano — the steady backbone of any ensemble.",
        "fr": "À peine 2 cents plus large qu’au piano — la colonne vertébrale stable de tout ensemble.",
        "es": "Solo 2 cents más amplia que en el piano — la columna vertebral del conjunto.",
        "it": "Appena 2 cent più ampia del pianoforte — la spina dorsale stabile di ogni ensemble.",
        "pl": "Zaledwie 2 centy szersza niż na fortepianie – stabilny kręgosłup każdego zespołu.",
        "tr": "Piyanodan yalnızca 2 cent daha geniş — her topluluğun sağlam omurgası.",
        "uk": "Лише на 2 центи ширша, ніж на фортепіано — міцний хребет ансамблю.",
        "ur": "پیانو سے محض 2 سینٹس کشادہ — ہر گروپ کی مضبوط ریڑھ کی ہڈی۔",
        "ar": "أوسع من البيانو بسنتَين فقط — العمود الفقري الثابت لأي فرقة."
      })
    },
    {
      name: text({
        "de": "Große Terz (5 : 4)",
        "en": "Major Third (5 : 4)",
        "fr": "Tierce majeure (5 : 4)",
        "es": "Tercera mayor (5 : 4)",
        "it": "Terza maggiore (5 : 4)",
        "pl": "Tercja wielka (5 : 4)",
        "tr": "Büyük Üçlü (5 : 4)",
        "uk": "Велика терція (5 : 4)",
        "ur": "بڑا تیسرا (<span dir=\"ltr\">5 : 4</span>)",
        "ar": "الثالثة الكبيرة (<span dir=\"ltr\">5 : 4</span>)"
      }),
      offset: "−14 ct",
      desc: text({
        "de": "Spürbar tiefer als am Klavier! Im Dur-Akkord erzeugt genau das den warmen, strahlenden „Einrast-Effekt“.",
        "en": "Noticeably lower than on a piano! In a major chord, that slight relaxation creates the warm, glowing lock-in.",
        "fr": "Nettement plus basse qu’au piano ! Dans l’accord majeur, c’est ce léger relâchement qui crée la chaleur lumineuse.",
        "es": "¡Notablemente más baja que en el piano! En el acorde mayor crea esa calidez luminosa al encajar.",
        "it": "Sensibilmente più bassa del pianoforte! Nell’accordo maggiore crea quel caldo effetto di fusione luminosa.",
        "pl": "Wyraźnie niższa niż na fortepianie! W akordzie durowym właśnie to daje ciepły, świetlisty efekt „zaskoczenia”.",
        "tr": "Piyanodan hissedilir derecede daha pes! Majör akorda o sıcak, ışıklı oturma hissini bu yaratır.",
        "uk": "Відчутно нижча, ніж на фортепіано! У мажорному акорді саме це дає тепле, прозоре злиття.",
        "ur": "پیانو سے واضح طور پر نیچا! میجر کورڈ میں یہی ہلکا سکون گرم، روشن ہم آہنگی پیدا کرتا ہے۔",
        "ar": "أخفض بوضوح من البيانو! هذا الاسترخاء الطفيف يمنح التآلف الكبير دفئاً واستقراراً مشرقاً."
      })
    },
    {
      name: text({
        "de": "Kleine Terz (6 : 5)",
        "en": "Minor Third (6 : 5)",
        "fr": "Tierce mineure (6 : 5)",
        "es": "Tercera menor (6 : 5)",
        "it": "Terza minore (6 : 5)",
        "pl": "Tercja mała (6 : 5)",
        "tr": "Küçük Üçlü (6 : 5)",
        "uk": "Мала терція (6 : 5)",
        "ur": "چھوٹا تیسرا (<span dir=\"ltr\">6 : 5</span>)",
        "ar": "الثالثة الصغيرة (<span dir=\"ltr\">6 : 5</span>)"
      }),
      offset: "+16 ct",
      desc: text({
        "de": "Spürbar höher als am Klavier – schenkt Moll-Akkorden klare Ruhe statt stumpfem Druck.",
        "en": "Noticeably higher than on a piano — gives minor chords clear calm instead of muddy tension.",
        "fr": "Nettement plus haute qu’au piano — apporte aux accords mineurs un calme clair plutôt qu’une lourdeur sourde.",
        "es": "Notablemente más alta que en el piano — da a los acordes menores claridad serena en lugar de pesadez.",
        "it": "Sensibilmente più alta del pianoforte — dona agli accordi minori limpidezza calma anziché pesantezza.",
        "pl": "Wyraźnie wyższa niż na fortepianie – daje akordom molowym klarowny spokój zamiast ciężkości.",
        "tr": "Piyanodan hissedilir derecede daha tiz — minör akorlara boğukluk yerine berrak dinginlik verir.",
        "uk": "Відчутно вища, ніж на фортепіано — дарує мінорним акордам ясний спокій замість глухої напруги.",
        "ur": "پیانو سے واضح طور پر اونچا — مائنر کورڈز کو بھاری پن کے بجائے صاف سکون دیتا ہے۔",
        "ar": "أعلى بوضوح من البيانو — تمنح التآلف الصغير صفاءً هادئاً بدل الثقل."
      })
    }
  ],
  sec3Note: text({
    "de": "<strong>Wichtig für die Übung:</strong> Im Intonations-Trainer gilt deshalb <em>rein gestimmt</em> zum Bordun oder Akkord als „sauber“ – genau so, wie Streicher, Bläser und Chöre in der Praxis intonieren.",
    "en": "<strong>Good to know for training:</strong> In the Intonation Trainer, <em>just intonation</em> against the drone or chord counts as “in tune” — just the way choirs, string quartets and wind sections tune in real life.",
    "fr": "<strong>Bon à savoir pour l’exercice :</strong> Dans l’entraîneur d’intonation, c’est l’<em>intonation juste</em> par rapport au bourdon ou à l’accord qui compte comme « juste » — exactement comme en chœur, quatuor ou orchestre.",
    "es": "<strong>Clave para el entrenamiento:</strong> En el Entrenador de entonación se considera «afinado» el ajuste en <em>entonación justa</em> respecto al bordón o acorde, tal como afinan coros, cuerdas y vientos.",
    "it": "<strong>Utile per l’allenamento:</strong> Nell’Allenamento intonazione vale quindi l’<em>intonazione giusta</em> rispetto al bordone o all’accordo come «intonata», proprio come in coro, quartetto e orchestra.",
    "pl": "<strong>Ważne w ćwiczeniu:</strong> W Trenerze intonacji za „czysto” uznaje się właśnie <em>strój czysty</em> względem burdonu lub akordu – tak samo, jak intonują chóry, smyczki i dęte.",
    "tr": "<strong>Alıştırma için önemli:</strong> Entonasyon Çalıştırıcısı’nda dem sesine veya akora göre <em>doğal akort</em> “temiz” sayılır — tıpkı koroların, yaylıların ve nefeslilerin gerçekte yaptığı gibi.",
    "uk": "<strong>Важливо для тренування:</strong> У Тренажері інтонації «чистим» вважається саме <em>чистий стрій</em> відносно бурдону або акорду — так, як інтонують хори, струнні й духові на практиці.",
    "ur": "<strong>مشق کے لیے اہم:</strong> اسی لیے انٹونیشن ٹرینر میں ڈرون یا کورڈ کے ساتھ <em>خالص انٹونیشن</em> کو ”صاف“ مانا جاتا ہے — بالکل ویسے ہی جیسے کورس، اسٹرنگ کوارٹیٹ اور آرکسٹرا کرتے ہیں۔",
    "ar": "<strong>مهم للتمرين:</strong> لذلك يُعَدّ <em>الضبط الخالص</em> نسبةً إلى نغمة البردون أو التآلف هو «المضبوط» في مدرّب التنغيم — تماماً كما يضبط الكورال والوتريات وآلات النفخ في العزف الحي."
  }),
  sec3BtnThirdEt: text({
    "de": "▶ Dur-Terz gleichstufig (+14 ct)",
    "en": "▶ Equal-tempered major 3rd (+14 ct)",
    "fr": "▶ Tierce majeure tempérée (+14 ct)",
    "es": "▶ 3.ª mayor temperada (+14 ct)",
    "it": "▶ 3.ª maggiore equabile (+14 ct)",
    "pl": "▶ Tercja wielka temperowana (+14 ct)",
    "tr": "▶ Eşit tampereman büyük 3’lü (+14 ct)",
    "uk": "▶ Велика терція темперована (+14 ct)",
    "ur": "▶ مساوی بڑا تیسرا (<span dir=\"ltr\">+14 ct</span>)",
    "ar": "▶ ثالثة كبيرة بالتعديل المتساوي (<span dir=\"ltr\">+14 ct</span>)"
  }),
  sec3BtnThirdJust: text({
    "de": "▶ Dur-Terz rein (5 : 4)",
    "en": "▶ Just major 3rd (5 : 4)",
    "fr": "▶ Tierce majeure juste (5 : 4)",
    "es": "▶ 3.ª mayor justa (5 : 4)",
    "it": "▶ 3.ª maggiore giusta (5 : 4)",
    "pl": "▶ Tercja wielka czysta (5 : 4)",
    "tr": "▶ Doğal büyük 3’lü (5 : 4)",
    "uk": "▶ Велика терція чиста (5 : 4)",
    "ur": "▶ خالص بڑا تیسرا (<span dir=\"ltr\">5 : 4</span>)",
    "ar": "▶ ثالثة كبيرة خالصة (<span dir=\"ltr\">5 : 4</span>)"
  }),
  sec3BtnChordCompare: text({
    "de": "▶ Dur-Akkord: gleichstufig → rein",
    "en": "▶ Major chord: equal → just",
    "fr": "▶ Accord majeur : tempéré → juste",
    "es": "▶ Acorde mayor: temperado → justo",
    "it": "▶ Accordo maggiore: equabile → giusto",
    "pl": "▶ Akord durowy: temperowany → czysty",
    "tr": "▶ Majör akor: eşit → doğal",
    "uk": "▶ Мажорний акорд: темперований → чистий",
    "ur": "▶ میجر کورڈ: مساوی → خالص",
    "ar": "▶ تآلف كبير: متساوٍ → خالص"
  }),
  sec4Tag: text({
    "de": "4. Intonation im Zusammenklang",
    "en": "4. Context-Sensitive Intonation",
    "fr": "4. L’intonation selon le contexte",
    "es": "4. Entonación en contexto",
    "it": "4. Intonazione nel contesto musicale",
    "pl": "4. Intonacja w kontekście",
    "tr": "4. Bağlama Göre Entonasyon",
    "uk": "4. Інтонація у співзвуччі",
    "ur": "4. سیاق کے مطابق انٹونیشن",
    "ar": "4. التنغيم داخل السياق الموسيقي"
  }),
  sec4Chip: text({
    "de": "Harmonie & Melodie",
    "en": "Harmony & Melody",
    "fr": "Harmonie & mélodie",
    "es": "Armonía y melodía",
    "it": "Armonia e melodia",
    "pl": "Harmonia i melodia",
    "tr": "Armoni ve melodi",
    "uk": "Гармонія і мелодія",
    "ur": "ہارمنی اور دھن",
    "ar": "الهارموني واللحن"
  }),
  sec4Title: text({
    "de": "Dieselbe Note braucht je nach Rolle eine andere Feinabstimmung",
    "en": "The Same Note Needs Different Micro-Tuning Depending on Its Role",
    "fr": "Une même note demande un micro-réglage différent selon son rôle",
    "es": "La misma nota cambia de microajuste según su función",
    "it": "La stessa nota cambia micro-intonazione a seconda del ruolo",
    "pl": "Ten sam dźwięk wymaga innego dostrojenia zależnie od roli",
    "tr": "Aynı nota görevine göre farklı ince ayar ister",
    "uk": "Одна й та сама нота потребує різного підлаштування залежно від ролі",
    "ur": "ایک ہی نوٹ اپنے کردار کے مطابق مختلف باریک توازن مانگتا ہے",
    "ar": "النغمة نفسها تحتاج ضبطاً دقيقاً مختلفاً حسب دورها"
  }),
  sec4Lead: text({
    "de": "Gute Intonation ist nicht starr – Musizierende balancieren ständig zwischen <strong>vertikalem</strong> (Akkord-) und <strong>horizontalem</strong> (Melodie-)Hören:",
    "en": "Great intonation is never rigid — musicians constantly balance <strong>vertical</strong> (chordal) and <strong>horizontal</strong> (melodic) listening:",
    "fr": "Une belle intonation n’est jamais figée — les musiciens équilibrent sans cesse écoute <strong>verticale</strong> (harmonique) et écoute <strong>horizontale</strong> (mélodique) :",
    "es": "La buena entonación nunca es rígida: quien toca o canta equilibra constantemente la escucha <strong>vertical</strong> (acorde) y la <strong>horizontal</strong> (melodía):",
    "it": "Una buona intonazione non è mai rigida: i musicisti bilanciano di continuo l’ascolto <strong>verticale</strong> (armonico) e quello <strong>orizzontale</strong> (melodico):",
    "pl": "Dobra intonacja nie jest sztywna – muzycy nieustannie równoważą słyszenie <strong>pionowe</strong> (akordowe) i <strong>poziome</strong> (melodyczne):",
    "tr": "İyi entonasyon katı değildir; müzisyenler sürekli <strong>dikey</strong> (akor) ve <strong>yatay</strong> (melodi) dinleme arasında denge kurar:",
    "uk": "Добра інтонація ніколи не є жорсткою — музиканти постійно балансують між <strong>вертикальним</strong> (акордовим) і <strong>горизонтальним</strong> (мелодичним) слухом:",
    "ur": "عمدہ انٹونیشن جامد نہیں ہوتی — موسیقار مسلسل <strong>عمودی</strong> (کورڈ) اور <strong>افقی</strong> (دھن) سماعت کے درمیان توازن رکھتے ہیں:",
    "ar": "التنغيم الجيّد ليس جامداً أبداً؛ فالموسيقي يوازن باستمرار بين الاستماع <strong>العمودي</strong> (التآلفي) و<strong>الأفقي</strong> (اللحني):"
  }),
  sec4Items: [
    text({
      "de": "<strong>Akkord-Terzen (vertikal):</strong> In liegenden Dur-Akkorden die große Terz leicht entspannen (−14 ct), in Moll-Akkorden die kleine Terz sanft anheben (+16 ct), bis das Flirren verschwindet.",
      "en": "<strong>Chord thirds (vertical):</strong> Relax major thirds slightly (−14 ct) in sustained major chords and lift minor thirds gently (+16 ct) in minor chords until the flutter disappears.",
      "fr": "<strong>Tierces d’accord (vertical) :</strong> Détendre légèrement la tierce majeure (−14 ct) dans un accord majeur tenu, et relever doucement la tierce mineure (+16 ct) en mineur jusqu’à ce que le battement cesse.",
      "es": "<strong>Terceras de acorde (vertical):</strong> Relaja un poco la tercera mayor (−14 ct) en acordes mayores sostenidos y eleva suavemente la tercera menor (+16 ct) en menores hasta que el batimiento desaparezca.",
      "it": "<strong>Terze dell’accordo (verticale):</strong> Rilassa leggermente la terza maggiore (−14 ct) negli accordi maggiori tenuti e sostieni leggermente la terza minore (+16 ct) nei minori finché i battimenti spariscono.",
      "pl": "<strong>Tercje akordowe (pionowo):</strong> W trzymanych akordach durowych delikatnie obniż tercję wielką (−14 ct), a w molowych lekko podnieś tercję małą (+16 ct), aż znikną dudnienia.",
      "tr": "<strong>Akor üçlüleri (dikey):</strong> Uzun majör akorlarda büyük üçlüyü hafifçe gevşet (−14 ct), minör akorlarda küçük üçlüyü nazikçe yükselt (+16 ct); dalgalanma kaybolana kadar dinle.",
      "uk": "<strong>Акордові терції (вертикально):</strong> У витриманих мажорних акордах злегка розслабляй велику терцію (−14 ct), а в мінорних м’яко піднімай малу (+16 ct), доки не зникне биття.",
      "ur": "<strong>کورڈ کے تیسرے سُر (عمودی):</strong> ٹھہرے ہوئے میجر کورڈ میں بڑے تیسرے کو ہلکا سا نیچا (<span dir=\"ltr\">−14 ct</span>) اور مائنر کورڈ میں چھوٹے تیسرے کو نرمی سے اونچا (<span dir=\"ltr\">+16 ct</span>) رکھیں یہاں تک کہ تھرتھراہٹ ختم ہو جائے۔",
      "ar": "<strong>ثالثات التآلف (عمودياً):</strong> أرخِ الثالثة الكبيرة قليلاً (<span dir=\"ltr\">−14 ct</span>) في التآلف الكبير الممتد، وارفع الثالثة الصغيرة بلطف (<span dir=\"ltr\">+16 ct</span>) في الصغير حتى تختفي النبضات."
    }),
    text({
      "de": "<strong>Leittöne (horizontal):</strong> In einer Melodie zieht der Leitton (z. B. H vor C) oft ein Stück nach oben zum Zielton – das erhöht die melodische Spannung.",
      "en": "<strong>Leading tones (horizontal):</strong> In melodic lines, the leading tone (e.g. B moving to C) often leans slightly upward into its target note for expressive pull.",
      "fr": "<strong>Sensibles (horizontal) :</strong> Dans une mélodie, la sensible (par ex. Si vers Do) tire souvent un peu vers le haut pour renforcer l’attraction mélodique.",
      "es": "<strong>Sensibles (horizontal):</strong> En una melodía, la sensible (p. ej. Si hacia Do) suele inclinarse ligeramente hacia arriba para aumentar la atracción hacia la tónica.",
      "it": "<strong>Sensibili (orizzontale):</strong> In una melodia la sensibile (es. Si verso Do) tende spesso un po’ verso l’alto, aumentando l’attrazione verso la nota d’arrivo.",
      "pl": "<strong>Dźwięki prowadzące (poziomo):</strong> W melodii dźwięk prowadzący (np. H przed C) często lekko ciąży w górę ku tonice, wzmacniając napięcie melodyczne.",
      "tr": "<strong>Yeden sesler (yatay):</strong> Melodi içinde yeden ses (ör. Do’ya giden Si) çoğu zaman hedef sese doğru hafifçe yukarı çekilir — bu melodik çekimi güçlendirir.",
      "uk": "<strong>Ввідні тони (горизонтально):</strong> У мелодії ввідний тон (наприклад, Сі перед До) часто тяжіє трохи вгору до цільового звука — це підсилює мелодичну напругу.",
      "ur": "<strong>لیڈنگ ٹونز (افقی):</strong> دھن میں ساتواں سُر (مثلاً <span dir=\"ltr\">C</span> سے پہلے <span dir=\"ltr\">B</span>) اکثر ہلکا سا اوپر کی طرف کھنچتا ہے تاکہ منزل کے سُر کی کشش بڑھے۔",
      "ar": "<strong>النغمات الحسّاسة (أفقياً):</strong> في اللحن غالباً ما تميل النغمة الحسّاسة (مثل سي نحو دو) قليلاً إلى الأعلى لزيادة التجاذب نحو نغمة القرار."
    }),
    text({
      "de": "<strong>Grundton &amp; Quinte als Anker:</strong> Bass und Quinte tragen das Fundament. Stehen sie ruhig, finden Terzen und Sexten fast von selbst ihren Platz.",
      "en": "<strong>Root &amp; fifth as anchors:</strong> Bass and fifth build the harmonic floor. When they sit rock-solid, thirds and sixths slot in almost automatically.",
      "fr": "<strong>Tonique &amp; quinte comme ancres :</strong> Basse et quinte forment le socle. Quand elles sont stables, tierces et sixtes trouvent leur place presque seules.",
      "es": "<strong>Tónica y quinta como anclas:</strong> El bajo y la quinta sostienen la base. Si están firmes, terceras y sextas encajan casi solas.",
      "it": "<strong>Tonica e quinta come ancore:</strong> Basso e quinta reggono le fondamenta. Quando sono fermi, terze e seste trovano posto quasi da sole.",
      "pl": "<strong>Pryma i kwinta jako kotwice:</strong> Bas i kwinta tworzą fundament. Gdy stoją stabilnie, tercje i seksty niemal same odnajdują swoje miejsce.",
      "tr": "<strong>Temel ses ve beşli çapa gibidir:</strong> Bas ve beşli zemini taşır. Onlar sabit durduğunda üçlüler ve altılılar neredeyse kendiliğinden yerleşir.",
      "uk": "<strong>Тоніка й квінта як якорі:</strong> Бас і квінта тримають фундамент. Коли вони стабільні, терції й сексти знаходять своє місце майже самі.",
      "ur": "<strong>بنیادی سُر اور پانچواں بطور لنگر:</strong> بیس اور پانچواں بنیاد سنبھالتے ہیں۔ اگر وہ مضبوط ہوں تو تیسرے اور چھٹے سُر خود بخود جگہ پا لیتے ہیں۔",
      "ar": "<strong>الأساس والخامسة كمرساة:</strong> يحمل الباص والخامسة القاعدة. وحين يثبتان، تجد الثالثات والسادسات مكانها بسهولة."
    }),
    text({
      "de": "<strong>Lautstärke &amp; Lage:</strong> Beim lauter Werden oder in hohen Lagen rutschen viele Stimmen und Instrumente nach oben – bewusst locker bleiben und nach unten hören.",
      "en": "<strong>Volume &amp; register:</strong> Crescendos and high notes easily push voices and instruments sharp — stay physically relaxed and listen downward toward the bass.",
      "fr": "<strong>Volume &amp; registre :</strong> Dans les crescendos ou l’aigu, beaucoup de voix et d’instruments montent trop haut — rester détendu et écouter vers la basse.",
      "es": "<strong>Volumen y registro:</strong> Al crecer en intensidad o subir al agudo es fácil quedarse alto — mantén el cuerpo suelto y escucha hacia el bajo.",
      "it": "<strong>Volume e registro:</strong> Nei crescendo o nell’acuto voci e strumenti tendono a crescere — resta morbido e ascolta verso il basso.",
      "pl": "<strong>Głośność i rejestr:</strong> W crescendo i wysokich dźwiękach łatwo pójść za wysoko – zachowaj swobodę i słuchaj w dół ku basowi.",
      "tr": "<strong>Gürlük ve bölge:</strong> Ses yükseldikçe veya tizlere çıkıldıkça tizleşme eğilimi artar — rahat kal ve aşağıya, basa doğru dinle.",
      "uk": "<strong>Гучність і регістр:</strong> На крещендо або у високих нотах голоси й інструменти легко завищують — залишайся вільним і слухай униз, до басу.",
      "ur": "<strong>آواز کی بلندی اور رجسٹر:</strong> تیز آواز یا اونچے سُروں میں اکثر پِچ اوپر چڑھ جاتی ہے — جسم کو پُرسکون رکھیں اور نیچے بیس کی طرف سنیں۔",
      "ar": "<strong>الشدّة والطبقة:</strong> عند تصاعد الصوت أو في الطبقات العالية تميل الأصوات والآلات للارتفاع — حافظ على الاسترخاء واستمع نحو الباص."
    })
  ],
  sec4BtnChordSharp: text({
    "de": "▶ Dur-Akkord: Terz zu hoch (+18 ct über rein)",
    "en": "▶ Major chord: 3rd too sharp (+18 ct over just)",
    "fr": "▶ Accord majeur : tierce trop haute (+18 ct sur la juste)",
    "es": "▶ Acorde mayor: 3.ª alta (+18 ct sobre la justa)",
    "it": "▶ Accordo maggiore: 3.ª crescente (+18 ct sulla giusta)",
    "pl": "▶ Akord durowy: tercja za wysoko (+18 ct ponad czystą)",
    "tr": "▶ Majör akor: 3’lü tiz (saf üçlüye göre +18 ct)",
    "uk": "▶ Мажорний акорд: терція завищена (+18 ct від чистої)",
    "ur": "▶ میجر کورڈ: تیسرا اونچا (خالص سے <span dir=\"ltr\">+18 ct</span>)",
    "ar": "▶ تآلف كبير: ثالثة مرتفعة (<span dir=\"ltr\">+18 ct</span> فوق النقية)"
  }),
  sec4BtnChordJust: text({
    "de": "▶ Dur-Akkord: rein gestimmt",
    "en": "▶ Major chord: justly tuned",
    "fr": "▶ Accord majeur : accordage juste",
    "es": "▶ Acorde mayor: afinación justa",
    "it": "▶ Accordo maggiore: intonazione giusta",
    "pl": "▶ Akord durowy: strój czysty",
    "tr": "▶ Majör akor: doğal akort",
    "uk": "▶ Мажорний акорд: чистий стрій",
    "ur": "▶ میجر کورڈ: خالص سُر",
    "ar": "▶ تآلف كبير: ضبط خالص"
  }),
  sec4BtnMinorJust: text({
    "de": "▶ Moll-Akkord: rein gestimmt",
    "en": "▶ Minor chord: justly tuned",
    "fr": "▶ Accord mineur : accordage juste",
    "es": "▶ Acorde menor: afinación justa",
    "it": "▶ Accordo minore: intonazione giusta",
    "pl": "▶ Akord molowy: strój czysty",
    "tr": "▶ Minör akor: doğal akort",
    "uk": "▶ Мінорний акорд: чистий стрій",
    "ur": "▶ مائنر کورڈ: خالص سُر",
    "ar": "▶ تآلف صغير: ضبط خالص"
  }),
  sec5Tag: text({
    "de": "5. Typische Fallen in der Praxis",
    "en": "5. Common Real-World Traps",
    "fr": "5. Pièges courants en pratique",
    "es": "5. Trampas habituales en la práctica",
    "it": "5. Insidie tipiche nella pratica",
    "pl": "5. Typowe pułapki w praktyce",
    "tr": "5. Pratikteki Tipik Tuzaklar",
    "uk": "5. Типові пастки на практиці",
    "ur": "5. عملی مشق کی عام غلطیاں",
    "ar": "5. أخطاء شائعة في العزف والغناء"
  }),
  sec5Chip: text({
    "de": "Stimme, Streicher, Bläser",
    "en": "Voice, Strings, Winds",
    "fr": "Voix, cordes, vents",
    "es": "Voz, cuerdas, vientos",
    "it": "Voce, archi, fiati",
    "pl": "Głos, smyczki, dęte",
    "tr": "Ses, yaylılar, nefesliler",
    "uk": "Голос, струнні, духові",
    "ur": "آواز، تار، پھونک",
    "ar": "الصوت، الوتريات، النفخ"
  }),
  sec5Title: text({
    "de": "Worauf unterschiedliche Instrumente besonders achten",
    "en": "What Different Instruments Watch Out For",
    "fr": "Ce à quoi chaque famille d’instruments fait particulièrement attention",
    "es": "En qué se fija especialmente cada familia de instrumentos",
    "it": "A che cosa presta particolare attenzione ogni strumento",
    "pl": "Na co szczególnie zwracają uwagę różne instrumenty",
    "tr": "Farklı çalgıların özellikle dikkat ettiği noktalar",
    "uk": "На що особливо звертають увагу різні інструменти",
    "ur": "مختلف ساز کن باتوں کا خاص خیال رکھتے ہیں",
    "ar": "ما الذي تنتبه إليه الآلات المختلفة خصوصاً؟"
  }),
  sec5Lead: text({
    "de": "Jedes Instrument hat eigene Intonations-Tücken – wer sie kennt, korrigiert blitzschnell nach Gehör:",
    "en": "Every instrument has its own intonation quirks — knowing them lets you adjust by ear in a split second:",
    "fr": "Chaque instrument a ses propres tendances d’intonation — les connaître permet de corriger instantanément à l’oreille :",
    "es": "Cada instrumento tiene sus tendencias propias: conocerlas permite corregir al instante de oído:",
    "it": "Ogni strumento ha le sue abitudini d’intonazione: conoscerle permette di correggere all’istante a orecchio:",
    "pl": "Każdy instrument ma własne nawyki intonacyjne – ich znajomość pozwala błyskawicznie korygować strój ze słuchu:",
    "tr": "Her çalgının kendine özgü entonasyon eğilimleri vardır; bunları bilmek kulakla anında düzeltme yapmayı kolaylaştırır:",
    "uk": "Кожен інструмент має власні інтонаційні звички — знаючи їх, можна миттєво виправляти висоту на слух:",
    "ur": "ہر ساز کے اپنے انٹونیشن رجحانات ہوتے ہیں — انہیں جاننے سے کان فوراً درستگی کر لیتا ہے:",
    "ar": "لكل آلة ميولها الخاصة في التنغيم؛ ومعرفتها تتيح تصحيح الطبقة فوراً بالأذن:"
  }),
  sec5Tips: [
    {
      name: text({
        "de": "Gesang &amp; Chor",
        "en": "Voice &amp; Choir",
        "fr": "Voix &amp; chœur",
        "es": "Voz y coro",
        "it": "Canto e coro",
        "pl": "Śpiew i chór",
        "tr": "Şan ve Koro",
        "uk": "Голос і хор",
        "ur": "گلوکاری اور کورس",
        "ar": "الغناء والكورال"
      }),
      desc: text({
        "de": "Absteigende Linien und lange Haltetöne sinken oft ab; große Terzen im Schlussakkord dafür lieber entspannt und nicht hochdrücken.",
        "en": "Descending phrases and long held notes tend to sag flat; conversely, keep final major thirds relaxed instead of pushing them sharp.",
        "fr": "Les lignes descendantes et les notes longues ont tendance à baisser ; à l’inverse, garder la tierce majeure finale détendue sans la pousser vers le haut.",
        "es": "Las líneas descendentes y notas largas tienden a bajarse; en cambio, conviene relajar la tercera mayor en el acorde final sin empujarla hacia arriba.",
        "it": "Linee discendenti e note lunghe tendono a calare; al contrario, tieni rilassata la terza maggiore nell’accordo finale senza spingerla in alto.",
        "pl": "Opadające frazy i długie nuty często zjeżdżają w dół; z kolei wielką tercję w akordzie końcowym lepiej rozluźnić, zamiast wypychać ją w górę.",
        "tr": "İnen ezgiler ve uzun tutulan notalar pesleşmeye yatkındır; bitiş akorundaki büyük üçlüyü ise yukarı itmek yerine rahat bırakmak gerekir.",
        "uk": "Низхідні лінії та довгі ноти часто сповзають донизу; натомість велику терцію у фінальному акорді краще тримати вільною й не тиснути вгору.",
        "ur": "اترتی ہوئی لکیریں اور لمبے سُر اکثر نیچے گر جاتے ہیں؛ اس کے برعکس اختتامی میجر کورڈ کے تیسرے سُر کو اوپر دھکیلنے کے بجائے پُرسکون رکھیں۔",
        "ar": "تميل الجمل الهابطة والنغمات الطويلة للهبوط؛ وفي المقابل يُفضّل إبقاء الثالثة الكبيرة في التآلف الختامي مسترخية دون دفعها للأعلى."
      })
    },
    {
      name: text({
        "de": "Streicher (Geige, Cello …)",
        "en": "Strings (Violin, Cello …)",
        "fr": "Cordes (violon, violoncelle …)",
        "es": "Cuerdas (violín, chelo …)",
        "it": "Archi (violino, violoncello …)",
        "pl": "Smyczki (skrzypce, wiolonczela …)",
        "tr": "Yaylılar (Keman, Çello …)",
        "uk": "Струнні (скрипка, віолончель …)",
        "ur": "تار والے ساز (وائلن، چیلو …)",
        "ar": "الوتريات (الكمان، التشيلو …)"
      }),
      desc: text({
        "de": "Leere Saiten als reine Quinten-Referenz nutzen und beim Lagenwechsel den Zielton erst innerlich hören, dann greifen.",
        "en": "Use open strings as pure fifth references and hear the target pitch inwardly before shifting positions.",
        "fr": "Utiliser les cordes à vide comme repères de quintes pures et entendre intérieurement la note cible avant de démancher.",
        "es": "Usa las cuerdas al aire como referencia de quintas puras y escucha internamente la nota destino antes de cambiar de posición.",
        "it": "Usa le corde a vuoto come riferimento di quinte pure e ascolta interiormente la nota d’arrivo prima del cambio di posizione.",
        "pl": "Wykorzystuj puste struny jako czyste kwinty odniesienia i przy zmianie pozycji najpierw usłysz dźwięk w głowie, a potem połóż palec.",
        "tr": "Boş telleri saf beşli referansı olarak kullan ve pozisyon değiştirirken hedef sesi basmadan önce içinden duy.",
        "uk": "Використовуй відкриті струни як чисті квінти-орієнтири й при зміні позиції спершу почуй цільовий звук внутрішньо, а тоді став палець.",
        "ur": "کھلی تاروں کو خالص پانچویں کے حوالے کے طور پر استعمال کریں اور پوزیشن بدلتے وقت پہلے ہدف سُر ذہن میں سنیں، پھر انگلی رکھیں۔",
        "ar": "استعن بالأوتار المطلقة كمرجع لخامسات خالصة، واسمع النغمة المستهدفة داخلياً قبل الانتقال بين المواضع."
      })
    },
    {
      name: text({
        "de": "Bläser (Holz &amp; Blech)",
        "en": "Winds (Woodwinds &amp; Brass)",
        "fr": "Vents (bois &amp; cuivres)",
        "es": "Vientos (madera y metal)",
        "it": "Fiati (legni e ottoni)",
        "pl": "Dęte (drewniane i blaszane)",
        "tr": "Nefesliler (Tahta ve Bakır)",
        "uk": "Духові (дерев’яні й мідні)",
        "ur": "پھونک والے ساز (لکڑی اور پیتل)",
        "ar": "آلات النفخ (الخشبية والنحاسية)"
      }),
      desc: text({
        "de": "Ansatz, Luftführung und Raumtemperatur verschieben einzelne Töne – regelmäßiges Üben mit Bordun schult den automatischen Ausgleich.",
        "en": "Embouchure, airflow and room temperature shift specific notes — practicing scales over a drone builds automatic reflex correction.",
        "fr": "L’embouchure, le débit d’air et la température déplacent certaines notes — travailler sur bourdon automatise la correction.",
        "es": "Embocadura, columna de aire y temperatura desplazan notas concretas — practicar con bordón entrena la corrección automática.",
        "it": "Imboccatura, colonna d’aria e temperatura spostano singole note — esercitarsi col bordone rende automatico il compenso.",
        "pl": "Zadęcie, powietrze i temperatura zmieniają wysokość wybranych dźwięków – ćwiczenie z burdonem uczy odruchowej korekty.",
        "tr": "Ağızlık, hava akışı ve oda sıcaklığı belirli notaları kaydırır — dem sesiyle çalışmak otomatik dengeleme refleksi kazandırır.",
        "uk": "Амбушюр, повітряний стовп і температура зміщують окремі ноти — заняття з бурдоном формують автоматичну корекцію.",
        "ur": "ہونٹوں کی پوزیشن، ہوا کا بہاؤ اور درجہ حرارت بعض سُروں کو ہلا دیتے ہیں — ڈرون کے ساتھ مشق خودکار توازن سکھاتی ہے۔",
        "ar": "وضعية الفم وتدفق الهواء ودرجة الحرارة تغيّر بعض النغمات — التمرين مع البردون يبني تصحيحاً تلقائياً."
      })
    },
    {
      name: text({
        "de": "Gitarre &amp; Bünde",
        "en": "Guitar &amp; Frets",
        "fr": "Guitare &amp; frettes",
        "es": "Guitarra y trastes",
        "it": "Chitarra e tasti",
        "pl": "Gitara i progi",
        "tr": "Gitar ve Perdeler",
        "uk": "Гітара й лади",
        "ur": "گٹار اور فریٹس",
        "ar": "الغيتار والدستانات"
      }),
      desc: text({
        "de": "Zu fester Griffdruck oder seitliches Ziehen macht Töne zu hoch; Saiten direkt hinter dem Bundstäbchen mit leichtem Druck greifen.",
        "en": "Pressing too hard or pulling strings sideways bends notes sharp; fret just behind the wire with minimal finger pressure.",
        "fr": "Appuyer trop fort ou tirer latéralement fait monter la note ; poser le doigt juste derrière la frette avec une pression légère.",
        "es": "Apretar demasiado o tirar lateralmente sube la nota; pisa justo detrás de la varilla del traste con presión ligera.",
        "it": "Premere troppo forte o tirare lateralmente fa crescere la nota; premi appena dietro la barretta con pressione leggera.",
        "pl": "Zbyt mocny docisk albo podciąganie struny w bok zawyża dźwięk; dociskaj strunę tuż za progiem lekką ręką.",
        "tr": "Fazla bastırmak veya teli yana çekmek sesi tizleştirir; parmağı perde demirinin hemen arkasına hafif baskıyla koy.",
        "uk": "Надмірний натиск або зміщення струни вбік завищують ноту; притискай струну прямо біля поріжка легким рухом.",
        "ur": "زیادہ زور سے دبانے یا تار کو ایک طرف کھینچنے سے سُر اونچا ہو جاتا ہے؛ فریٹ کے بالکل پیچھے ہلکے دباؤ سے پکڑیں۔",
        "ar": "الضغط الزائد أو شدّ الوتر جانبياً يرفع النغمة؛ اضغط خلف الدستان مباشرةً بضغط خفيف."
      })
    }
  ],
  sec6Tag: text({
    "de": "6. Übe-Kompass für feine Ohren",
    "en": "6. Practice Compass for Fine Ears",
    "fr": "6. Boussole d’entraînement",
    "es": "6. Brújula de práctica",
    "it": "6. Bussola di studio",
    "pl": "6. Kompas ćwiczeń dla wrażliwych uszu",
    "tr": "6. İnce Kulaklar İçin Çalışma Pusulası",
    "uk": "6. Компас для тренування тонкого слуху",
    "ur": "6. باریک کان کے لیے مشق کا راستہ",
    "ar": "6. بوصلة التمرين لأذن دقيقة"
  }),
  sec6Chip: text({
    "de": "Praxis-Strategie",
    "en": "Training Strategy",
    "fr": "Stratégie pratique",
    "es": "Estrategia diaria",
    "it": "Strategia pratica",
    "pl": "Strategia praktyki",
    "tr": "Pratik strateji",
    "uk": "Стратегія занять",
    "ur": "عملی حکمتِ عملی",
    "ar": "استراتيجية عملية"
  }),
  sec6Title: text({
    "de": "In 4 Schritten zu sicherer Intonation",
    "en": "4 Steps to Confident Intonation",
    "fr": "4 étapes vers une intonation sûre",
    "es": "4 pasos hacia una entonación segura",
    "it": "4 passi verso un’intonazione sicura",
    "pl": "4 kroki do pewnej intonacji",
    "tr": "4 Adımda Güvenli Entonasyon",
    "uk": "4 кроки до впевненої інтонації",
    "ur": "مضبوط انٹونیشن کے 4 قدم",
    "ar": "4 خطوات نحو تنغيم واثق"
  }),
  sec6Lead: text({
    "de": "Intonation ist kein angeborenes Talent, sondern gezielte Gewöhnung – schon wenige Minuten täglich über einem ruhigen Bezugston verändern das Hören spürbar:",
    "en": "Fine intonation isn’t an innate gift — it’s trained familiarity. Just a few minutes a day against a steady reference noticeably sharpens your hearing:",
    "fr": "La justesse n’est pas un don inné, mais une habitude fine : quelques minutes par jour sur une référence stable affinent nettement l’écoute :",
    "es": "La entonación fina no es un don innato, sino hábito auditivo: unos pocos minutos al día sobre una referencia estable transforman tu oído:",
    "it": "L’intonazione fine non è un dono innato, ma un’abitudine d’ascolto: pochi minuti al giorno su un suono di riferimento affinano subito l’orecchio:",
    "pl": "Czysta intonacja to nie wrodzony dar, lecz codzienne osłuchanie – już kilka minut dziennie nad spokojnym dźwiękiem odniesienia wyraźnie wyostrza słuch:",
    "tr": "İnce entonasyon doğuştan gelen bir mucize değil, düzenli alışkanlıktır — sabit bir referans ses üzerinde günde birkaç dakika kulağı belirgin biçimde keskinleştirir:",
    "uk": "Точна інтонація — не вроджений дар, а натренована звичка: кілька хвилин щодня над спокійним опорним тоном помітно загострюють слух:",
    "ur": "باریک انٹونیشن پیدائشی کرشمہ نہیں بلکہ باقاعدہ عادت ہے — روزانہ چند منٹ ایک مستقل حوالے کے ساتھ سننا کان کو نمایاں طور پر تیز کر دیتا ہے:",
    "ar": "دقّة التنغيم ليست موهبة فطرية، بل عادة سمعية — بضع دقائق يومياً فوق نغمة مرجعية ثابتة تصقل الأذن بوضوح:"
  }),
  sec6Steps: [
    text({
      "de": "<strong>1. Erst das Fundament wirken lassen:</strong> Höre bewusst in den Bordun oder Akkord hinein, bevor du urteilst – suche das ruhige „Einrasten“, nicht eine isolierte Tonhöhe.",
      "en": "<strong>1. Let the foundation settle first:</strong> Absorb the drone or chord for a moment before judging — listen for calm “lock-in” rather than an isolated pitch.",
      "fr": "<strong>1. Laisser le socle s’installer :</strong> Imprègne-toi du bourdon ou de l’accord avant de juger — cherche le « verrouillage » calme plutôt qu’une hauteur isolée.",
      "es": "<strong>1. Deja asentarse la base primero:</strong> Escucha el bordón o acorde un instante antes de juzgar — busca el «encaje» sereno y no una nota aislada.",
      "it": "<strong>1. Lascia prima assestare la base:</strong> Assorbi per un attimo il bordone o l’accordo prima di giudicare — cerca l’«aggancio» calmo, non una nota isolata.",
      "pl": "<strong>1. Najpierw usłysz fundament:</strong> Pozwól burdonowi lub akordowi chwilę wybrzmieć, zanim ocenisz – szukaj spokojnego „zaskoczenia”, nie oderwanej wysokości.",
      "tr": "<strong>1. Önce zeminin oturmasını bekle:</strong> Karar vermeden önce dem sesini veya akoru bir an içine al — tekil bir perde değil, sakin “yerine oturma”yı ara.",
      "uk": "<strong>1. Спочатку відчуй фундамент:</strong> Дай бурдону чи акорду мить розкритися, перш ніж оцінювати — шукай спокійне «злиття», а не окрему висоту.",
      "ur": "<strong>1. پہلے بنیاد کو جمنے دیں:</strong> فیصلہ کرنے سے پہلے ڈرون یا کورڈ کو لمحہ بھر محسوس کریں — الگ تھلگ پِچ کے بجائے پُرسکون ”بیٹھ جانا“ تلاش کریں۔",
      "ar": "<strong>1. دع الأساس يستقرّ أولاً:</strong> استمع للبردون أو التآلف لحظة قبل الحكم — ابحث عن «الاستقرار» الهادئ لا عن نغمة معزولة."
    }),
    text({
      "de": "<strong>2. Leise mitsummen:</strong> Bei Unsicherheit zuerst den Bezugston und dann den Zielton kurz mitsummen – oft spürt der Körper sofort, ob der Ton nach oben oder unten will.",
      "en": "<strong>2. Hum softly along:</strong> When unsure, hum the reference and then the target note — your voice often feels immediately whether it wants to move up or down.",
      "fr": "<strong>2. Fredonner doucement :</strong> En cas de doute, fredonne d’abord la référence puis la note cible — le corps sent souvent aussitôt si la note veut monter ou descendre.",
      "es": "<strong>2. Tararea en voz baja:</strong> Si dudas, tararea primero la referencia y luego la nota objetivo: el cuerpo suele notar al instante si pide subir o bajar.",
      "it": "<strong>2. Canticchia sottovoce:</strong> Nel dubbio, canticchia prima il riferimento e poi la nota bersaglio: il corpo sente spesso subito se vuole salire o scendere.",
      "pl": "<strong>2. Cicho zanuć:</strong> Gdy masz wątpliwość, zanuć najpierw odniesienie, a potem dźwięk docelowy – ciało często od razu czuje, czy trzeba pójść wyżej czy niżej.",
      "tr": "<strong>2. Hafifçe mırıldan:</strong> Emin olamadığında önce referansı, sonra hedef sesi mırıldan — beden çoğu zaman sesin yukarı mı aşağı mı gitmek istediğini hemen hisseder.",
      "uk": "<strong>2. Тихо підспівай:</strong> Якщо сумніваєшся, промугикай спочатку опорний звук, а потім цільовий — тіло часто одразу підкаже, куди звук проситься.",
      "ur": "<strong>2. آہستہ گنگنائیں:</strong> شک ہو تو پہلے حوالہ سُر اور پھر ہدف سُر ہلکا سا گنگنائیں — جسم اکثر فوراً محسوس کر لیتا ہے کہ سُر اوپر جانا چاہتا ہے یا نیچے۔",
      "ar": "<strong>2. دندِن بخفوت:</strong> عند الشك، دندِن المرجع أولاً ثم النغمة المستهدفة — غالباً ما يشعر الجسد فوراً هل تميل للصعود أم للهبوط."
    }),
    text({
      "de": "<strong>3. Kopfhörer &amp; mittlere Lautstärke:</strong> Gerade bei ±5–15 Cent sind feine Schwebungen über Kopfhörer deutlich klarer als über kleine Handylautsprecher.",
      "en": "<strong>3. Use headphones at moderate volume:</strong> Especially at ±5–15 cents, subtle beating is far clearer on headphones than through tiny phone speakers.",
      "fr": "<strong>3. Casque &amp; volume modéré :</strong> Surtout entre ±5 et 15 cents, les battements subtils ressortent bien mieux au casque que sur un haut-parleur de téléphone.",
      "es": "<strong>3. Auriculares y volumen medio:</strong> Sobre todo entre ±5 y 15 cents, los batimientos finos se distinguen mucho mejor con auriculares que con el altavoz del móvil.",
      "it": "<strong>3. Cuffie e volume moderato:</strong> Specie tra ±5 e 15 cent, i battimenti sottili sono molto più nitidi in cuffia che dall’altoparlante del telefono.",
      "pl": "<strong>3. Słuchawki i umiarkowana głośność:</strong> Szczególnie przy ±5–15 centach subtelne dudnienia słychać w słuchawkach znacznie wyraźniej niż z głośnika telefonu.",
      "tr": "<strong>3. Kulaklık ve orta ses seviyesi:</strong> Özellikle ±5–15 cent aralığında ince vurumlar kulaklıkla telefon hoparlöründen çok daha net duyulur.",
      "uk": "<strong>3. Навушники й помірна гучність:</strong> Особливо в межах ±5–15 центів тонке биття в навушниках чути значно виразніше, ніж із динаміка телефону.",
      "ur": "<strong>3. ہیڈفون اور درمیانی آواز:</strong> خاص طور پر <span dir=\"ltr\">±5–15 cents</span> میں باریک دھڑکنیں فون اسپیکر کے مقابلے میں ہیڈفون پر کہیں زیادہ واضح سنائی دیتی ہیں۔",
      "ar": "<strong>3. سمّاعات الرأس ومستوى صوت معتدل:</strong> خصوصاً بين <span dir=\"ltr\">±5–15 cents</span> تكون النبضات الدقيقة أوضح بكثير عبر السمّاعات مقارنةً بمكبّر الهاتف."
    }),
    text({
      "de": "<strong>4. Bordun + Trainer kombinieren:</strong> Spiele oder singe langsame Tonleitern zum Werkzeug <em>Bordun &amp; Stimmton</em> und verfeinere dein Urteil im <em>Intonations-Trainer</em> von Stufe 1 bis 5.",
      "en": "<strong>4. Pair the Drone with the Trainer:</strong> Play or sing slow scales over the <em>Drone &amp; Reference Pitch</em> tool, then sharpen your judgment from Level 1 to 5 in the <em>Intonation Trainer</em>.",
      "fr": "<strong>4. Associer Bourdon et Entraîneur :</strong> Joue ou chante des gammes lentes sur l’outil <em>Bourdon &amp; Diapason</em>, puis affine ton oreille du niveau 1 au niveau 5 dans l’<em>Entraîneur d’intonation</em>.",
      "es": "<strong>4. Combina Bordón y Entrenador:</strong> Toca o canta escalas lentas con la herramienta <em>Bordón y nota de referencia</em> y afina tu criterio del nivel 1 al 5 en el <em>Entrenador de entonación</em>.",
      "it": "<strong>4. Unisci Bordone e Allenamento:</strong> Suona o canta scale lente con lo strumento <em>Bordone e nota di riferimento</em> e affina il giudizio dal livello 1 al 5 nell’<em>Allenamento intonazione</em>.",
      "pl": "<strong>4. Łącz Burdon z Trenerem:</strong> Graj lub śpiewaj wolne skale z narzędziem <em>Burdon i dźwięk odniesienia</em>, a potem szlifuj ucho od poziomu 1 do 5 w <em>Trenerze intonacji</em>.",
      "tr": "<strong>4. Dem Sesi + Çalıştırıcıyı birleştir:</strong> <em>Dem Sesi ve Referans Ton</em> aracıyla yavaş gamlar çal veya söyle, ardından <em>Entonasyon Çalıştırıcısı</em>’nda Seviye 1’den 5’e kulağını incelt.",
      "uk": "<strong>4. Поєднуй Бурдон і Тренажер:</strong> Грай або співай повільні гами з інструментом <em>Бурдон і еталонний тон</em>, а потім відточуй слух від рівня 1 до 5 у <em>Тренажері інтонації</em>.",
      "ur": "<strong>4. ڈرون اور ٹرینر کو ساتھ چلائیں:</strong> <em>ڈرون اور حوالہ سُر</em> ٹول کے ساتھ دھیمی سکیلز بجائیں یا گائیں، پھر <em>انٹونیشن ٹرینر</em> میں لیول 1 سے 5 تک اپنی پرکھ نکھاریں۔",
      "ar": "<strong>4. اجمع بين البردون والمدرّب:</strong> اعزف أو غنّ سلالم بطيئة مع أداة <em>البردون ونغمة الضبط</em>، ثم صقل حكمك من المستوى 1 إلى 5 في <em>مدرّب التنغيم</em>."
    })
  ],
  sec6JumpIntervals: text({
    "de": "Zu Intervalle →",
    "en": "To Intervals →",
    "fr": "Vers les Intervalles →",
    "es": "Ir a Intervalos →",
    "it": "Vai agli Intervalli →",
    "pl": "Do Interwałów →",
    "tr": "Aralıklara Git →",
    "uk": "До Інтервалів →",
    "ur": "انٹرولز کی طرف →",
    "ar": "إلى المسافات الموسيقية →"
  }),
  sec6JumpVocals: text({
    "de": "Zu Gesang &amp; Stimme →",
    "en": "To Voice &amp; Singing →",
    "fr": "Vers Voix &amp; Chant →",
    "es": "Ir a Voz y canto →",
    "it": "Vai a Canto e voce →",
    "pl": "Do Śpiewu i głosu →",
    "tr": "Ses ve Şan’a Git →",
    "uk": "До Голосу і співу →",
    "ur": "گلوکاری اور آواز کی طرف →",
    "ar": "إلى الصوت والغناء →"
  }),
  sec6JumpPhysics: text({
    "de": "Zu Physik &amp; Klang →",
    "en": "To Physics &amp; Sound →",
    "fr": "Vers Physique &amp; Son →",
    "es": "Ir a Física y sonido →",
    "it": "Vai a Fisica e suono →",
    "pl": "Do Fizyki i dźwięku →",
    "tr": "Fizik ve Ses’e Git →",
    "uk": "До Фізики й звуку →",
    "ur": "طبیعیات اور آواز کی طرف →",
    "ar": "إلى الفيزياء والصوت →"
  }),
  sec6JumpTemperament: text({
    "de": "Artikel: Stimmung &amp; Komma →",
    "en": "Article: Temperament &amp; Comma →",
    "fr": "Article : Tempérament &amp; Comma →",
    "es": "Artículo: Afinación y coma →",
    "it": "Articolo: Temperamento e comma →",
    "pl": "Artykuł: Strój i komat →",
    "tr": "Makale: Tampereman ve Koma →",
    "uk": "Стаття: Стрій і кома →",
    "ur": "مضمون: ٹیمپرامینٹ اور کومہ →",
    "ar": "مقال: التعديل والكوما →"
  })
});
