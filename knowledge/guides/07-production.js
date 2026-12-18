// Lauscher • Wissen – guides/07-production
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "production", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Produktion & Mixing",
    "en": "How It Works • Production & Mixing",
    "fr": "Mode d’emploi • Production & Mixage",
    "es": "Instrucciones • Producción & mezcla",
    "it": "Istruzioni • Produzione & mix",
    "pl": "Instrukcja • Produkcja i miks",
    "tr": "Rehber • Prodüksiyon & Miks",
    "uk": "Як це працює • Продакшн і зведення",
    "ur": "طریقہ کار • پروڈکشن اور مکسنگ",
    "ar": "كيف يعمل • الإنتاج والمكساج"
  }),
  title: text({
    "de": "So funktioniert das Produktions- & Mixing-Training",
    "en": "How Production & Mixing Training Works",
    "fr": "Comment fonctionne l’entraînement Production & Mixage",
    "es": "Cómo funciona el entrenamiento de producción & mezcla",
    "it": "Come funziona l’allenamento di produzione & mix",
    "pl": "Jak działa trening produkcji i miksu",
    "tr": "Prodüksiyon & Miks çalışması nasıl işler?",
    "uk": "Як працюють вправи з продакшну й зведення",
    "ur": "پروڈکشن اور مکسنگ کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الإنتاج والمكساج"
  }),
  lead: text({
    "de": "Schule dein Studio-Gehör in drei praxisnahen Modulen: von reinen Sinustönen über parametrische EQ-Boosts im Rosa Rauschen bis zur präzisen Panorama-Ortung mehrspuriger Mixe.",
    "en": "Calibrate your studio ears across three hands-on modules: from isolated sine waves and parametric EQ boosts in pink noise to precise panning localization inside multi-track mixes.",
    "fr": "Étalonnez vos oreilles de studio avec trois modules concrets : des sinusoïdes pures au boost paramétrique sur bruit rose jusqu’à la localisation stéréo de mixages multipistes.",
    "es": "Calibra tus oídos de estudio con tres módulos prácticos: desde sinusoides puras y realces paramétricos de EQ sobre ruido rosa hasta la ubicación estéreo en mezclas multipista.",
    "it": "Calibra le tue orecchie da studio con tre moduli pratici: dalle sinusoidi pure ai boost parametrici di EQ su rumore rosa fino alla localizzazione stereo nei mix multitraccia.",
    "pl": "Wykalibruj słuch studyjny w trzech praktycznych modułach: od czystych sinusoid i parametrycznego EQ w szumie różowym po precyzyjną lokalizację w panoramie wielościeżkowych miksów.",
    "tr": "Stüdyo kulaklarını üç uygulamalı modülle kalibre et: saf sinüs tonlarından pembe gürültüdeki parametrik EQ yükseltmelerine ve çok kanallı mikslerde stereo konum tespitine kadar.",
    "uk": "Відкалібруй слух звукорежисера у трьох практичних модулях: від чистих синусоїд і параметричного EQ у рожевому шумі до точної панорамної локалізації в багатодоріжкових міксах.",
    "ur": "تین عملی ماڈیولز میں اپنے اسٹوڈیو کان تیار کریں: خالص سائن ٹونز اور پنک نوائز میں پیرامیٹرک EQ بوسٹس سے لے کر ملٹی ٹریک مکس میں درست پینوراما شناخت تک۔",
    "ar": "عاير أذنيك للعمل في الاستوديو عبر ثلاث وحدات عملية: من الموجات الجيبية المنفردة وتعزيزات EQ البارامترية في الضوضاء الوردية إلى التموضع الستيريو الدقيق داخل ميكسات متعددة المسارات."
  }),
  sections: html({
    de: `
      <h3>Die 3 Produktions-Module</h3>
      <ul class="article-steps-list">
        <li><strong>1. Frequenzen erkennen (Sinuston, 3 Stufen):</strong> Höre einen ausgeglichenen Sinuston zwischen Subbass (<code>63 Hz</code>) und Air-Höhen (<code>12 kHz</code>) über <strong>5 Bänder</strong>, <strong>8 Oktavbänder</strong> oder <strong>12 Bänder</strong> und ordne ihn zu. Über <strong>„Ref: 1 kHz“</strong> kalibrierst du dein Ohr jederzeit neu.</li>
        <li><strong>2. EQ-Boost im Pink Noise (3 Stufen):</strong> Im <strong>freien Training</strong> startet das Rosa Rauschen sofort dauerhaft mit dem angehobenen Ziel-EQ (Stufe 1: Breiter EQ <code>+10 dB / Q 1,6</code>, Stufe 2: Oktav-EQ <code>+8,5 dB / Q 2,6</code>, Stufe 3: Chirurgisch <code>+7 dB / Q 4,2</code>). Über die obere <strong>Flat-Karte</strong> oder den Button <strong>„Flat-Bypass“</strong> schaltest du jederzeit fließend auf neutrales Rauschen um. Im Modus <strong>Nur Hören</strong> spielt die App erst kurz <em>Flat</em>, dann länger den <em>EQ-Boost</em> und zeigt nach kurzer Denkpause automatisch das Band.</li>
        <li><strong>3. Stereobild &amp; Panorama (4 Stufen):</strong> Höre kurze, mehrspurige Band-Arrangements (z. B. <em>Soul-Funk, Akustik-Pop, Jazz-Bossa, Chamber-Pop</em>) und orte das gesuchte Instrument zwischen Links und Rechts: <strong>Stufe 1</strong> fragt <strong>5 Zonen</strong> (<code>L 100 %</code> bis <code>R 100 %</code>), <strong>Stufe 2</strong> verfeinert auf <strong>7 Nuancen</strong>, <strong>Stufe 3</strong> nutzt einen <strong>stufenlosen Regler</strong> (<code>±15 %</code> Toleranz) und <strong>Stufe 4</strong> lässt dich <strong>3 Instrumente gleichzeitig</strong> auf der Bühne platzieren. Die <strong>Endlosschleife (Loop)</strong> ist automatisch aktiv; mit <strong>„L / R Test“</strong> prüfst du deine Kopfhörer-Seiten, und nach dem Lösen zeigen die <strong>Halbkreis-Bühne</strong> sowie <strong>„Vollmix“ / „Solo“</strong> den gesamten Mix.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kopfhörer, Gehörschutz &amp; Prüfung</h4>
        <p>Für <strong>Stereobild &amp; Panorama</strong> empfehlen sich geschlossene oder offene <strong>Kopfhörer</strong> (oder sauber ausgerichtete Studio-Monitore). Ein -14 dBFS Schutz-Limiter, Lautheits-Ausgleich rund um 2–4 kHz und weiche Blenden verhindern ermüdende Spitzen. Nach Fehlversuchen helfen <strong>A/B Vergleich</strong>, <strong>Flat → Ziel-EQ</strong> sowie im Stereobild (bei aktiven Lernhilfen) ein sanftes <strong>Fokus-Anheben</strong> des gesuchten Instruments. Alle 4 Produktions-Stufen lassen sich auch in der <strong>Kategorie-Prüfung</strong> absolvieren.</p>
      </div>
    `,
    en: `
      <h3>The 3 Production Modules</h3>
      <ul class="article-steps-list">
        <li><strong>1. Frequency Recognition (Sine Wave, 3 Levels):</strong> Hear a level-matched sine tone from Sub-Bass (<code>63 Hz</code>) to Air highs (<code>12 kHz</code>) across <strong>5 Main Bands</strong>, <strong>8 Octave Bands</strong>, or <strong>12 Bands</strong>. Tap <strong>“Ref: 1 kHz”</strong> anytime to recalibrate your ear.</li>
        <li><strong>2. Pink Noise EQ Boost (3 Levels):</strong> In <strong>free practice</strong>, continuous pink noise starts straightaway <strong>with the active EQ boost</strong> (Level 1: Wide EQ <code>+10 dB / Q 1.6</code>, Level 2: Octave EQ <code>+8.5 dB / Q 2.6</code>, Level 3: Surgical <code>+7 dB / Q 4.2</code>). Toggle between boosted and raw sound smoothly anytime via the upper <strong>Flat card</strong> or the <strong>“Flat Bypass”</strong> button (<code>Flat: ON</code>). In <strong>Listen Only</strong> mode, the app plays neutral <em>Flat</em> noise first, then switches to the longer <em>EQ boost</em> before automatically revealing the band.</li>
        <li><strong>3. Soundstage &amp; Panorama (4 Levels):</strong> Listen to short multi-track band grooves (<em>Soul-Funk, Acoustic Pop, Jazz Bossa, Chamber Pop</em>) and pinpoint the target instrument from Left to Right: <strong>Level 1</strong> uses <strong>5 zones</strong> (<code>L 100%</code> to <code>R 100%</code>), <strong>Level 2</strong> sharpens to <strong>7 nuanced positions</strong>, <strong>Level 3</strong> gives you a <strong>continuous pan slider</strong> (<code>±15%</code> tolerance), and <strong>Level 4</strong> asks you to map <strong>3 instruments at once</strong> on the soundstage. <strong>Loop</strong> turns on automatically, <strong>“L / R Check”</strong> verifies headphone orientation, and after solving, the <strong>semicircle stage</strong> plus <strong>“Full Mix” / “Solo”</strong> let you inspect the mix.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Headphones, Hearing Safety &amp; Exam</h4>
        <p>Use <strong>headphones</strong> (or balanced stereo monitors) for <strong>Soundstage &amp; Panorama</strong>. A built-in -14 dBFS safety limiter, equal-loudness compensation around 2–4 kHz, and smooth fades protect your ears. After a miss, <strong>A/B Compare</strong>, <strong>Flat → Target EQ</strong>, and optional gentle <strong>focus lift</strong> on the target track help you lock in — and all 4 production levels are available in the <strong>Category Exam</strong>.</p>
      </div>
    `,
    fr: `
      <h3>Les 3 modules de production</h3>
      <ul class="article-steps-list">
        <li><strong>1. Reconnaissance de fréquences pures (Sinus, 3 niveaux) :</strong> Écoutez un son pur calibré des sub-graves (<code>63 Hz</code>) aux aigus d’air (<code>12 kHz</code>) sur <strong>5 bandes</strong>, <strong>8 bandes d’octave</strong> ou <strong>12 bandes</strong>. Touchez <strong>« Réf : 1 kHz »</strong> pour recalibrer votre oreille à tout moment.</li>
        <li><strong>2. Boost EQ sur bruit rose (3 niveaux) :</strong> En <strong>pratique libre</strong>, le bruit rose démarre directement en continu <strong>avec le boost EQ actif</strong> (Niveau 1 : EQ large <code>+10 dB / Q 1,6</code>, Niveau 2 : EQ octave <code>+8,5 dB / Q 2,6</code>, Niveau 3 : Chirurgical <code>+7 dB / Q 4,2</code>). Basculez librement vers le bruit neutre non traité via la carte <strong>Flat</strong> ou le bouton <strong>« Bypass Flat »</strong> (<code>Flat : OUI</code>). En mode <strong>Écoute seule</strong>, vous entendez d’abord du bruit <em>Flat</em>, puis plus longtemps le <em>boost EQ</em> avant que la bonne bande ne s’affiche.</li>
        <li><strong>3. Image stéréo &amp; Panorama (4 niveaux) :</strong> Écoutez de courts arrangements multipistes (<em>Soul-Funk, Pop acoustique, Jazz-Bossa, Chamber Pop</em>) et situez l’instrument recherché entre gauche et droite : <strong>Niveau 1</strong> avec <strong>5 zones</strong> (<code>L 100 %</code> à <code>R 100 %</code>), <strong>Niveau 2</strong> avec <strong>7 nuances</strong>, <strong>Niveau 3</strong> avec un <strong>curseur continu</strong> (tolérance <code>±15 %</code>) et <strong>Niveau 4</strong> pour placer <strong>3 instruments simultanément</strong> sur la scène. La <strong>boucle (Loop)</strong> s’active automatiquement, <strong>« Test G / D »</strong> vérifie votre casque et la <strong>scène en demi-cercle</strong> + <strong>« Mix complet » / « Solo »</strong> dévoilent le mix après la réponse.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Casque, Protection auditive &amp; Examen</h4>
        <p>Un <strong>casque</strong> (ou des enceintes stéréo bien placées) est recommandé pour <strong>Image stéréo &amp; Panorama</strong>. Un limiteur à -14 dBFS, une pondération vers 2–4 kHz et des fondus doux protègent vos oreilles. Après une erreur, <strong>Comparaison A/B</strong>, <strong>Flat → EQ cible</strong> et une légère mise en avant de la piste cible vous aident — et les 4 niveaux figurent dans l’<strong>Examen de catégorie</strong>.</p>
      </div>
    `,
    es: `
      <h3>Los 3 módulos de producción</h3>
      <ul class="article-steps-list">
        <li><strong>1. Reconocer frecuencias puras (seno, 3 niveles):</strong> Escucha un tono puro calibrado de los subgraves (<code>63 Hz</code>) a los agudos de aire (<code>12 kHz</code>) en <strong>5 bandas</strong>, <strong>8 bandas de octava</strong> o <strong>12 bandas</strong>. Toca <strong>«Ref.: 1 kHz»</strong> para recalibrar tu oído en cualquier momento.</li>
        <li><strong>2. Realce de EQ sobre ruido rosa (3 niveles):</strong> En la <strong>práctica libre</strong>, el ruido rosa arranca directamente de forma continua <strong>con el realce de EQ activo</strong> (nivel 1: EQ amplio <code>+10 dB / Q 1,6</code>, nivel 2: EQ de octava <code>+8,5 dB / Q 2,6</code>, nivel 3: quirúrgico <code>+7 dB / Q 4,2</code>). Cambia libremente al ruido neutro sin procesar con la tarjeta <strong>Flat</strong> o el botón <strong>«Bypass Flat»</strong> (<code>Flat: SÍ</code>). En el modo <strong>Solo escucha</strong>, oyes primero ruido <em>Flat</em> y luego, durante más tiempo, el <em>realce de EQ</em> antes de que se muestre la banda correcta.</li>
        <li><strong>3. Imagen estéreo &amp; Panorama (4 niveles):</strong> Escucha arreglos multipista breves (<em>Soul-Funk, Pop acústico, Jazz-Bossa, Chamber Pop</em>) y ubica el instrumento buscado entre izquierda y derecha: <strong>nivel 1</strong> con <strong>5 zonas</strong> (<code>L 100 %</code> a <code>R 100 %</code>), <strong>nivel 2</strong> con <strong>7 matices</strong>, <strong>nivel 3</strong> con un <strong>deslizador continuo</strong> (tolerancia <code>±15 %</code>) y <strong>nivel 4</strong> ubicando <strong>3 instrumentos a la vez</strong> sobre el escenario. El <strong>bucle (Loop)</strong> se activa automáticamente, <strong>«Test I / D»</strong> comprueba tus auriculares y al resolver verás el <strong>escenario semicircular</strong> junto a <strong>«Mezcla completa» / «Solo»</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Auriculares, protección auditiva &amp; examen</h4>
        <p>Para <strong>Imagen estéreo &amp; Panorama</strong> se recomiendan <strong>auriculares</strong> (o monitores estéreo bien centrados). Un limitador a -14 dBFS, una ponderación hacia 2–4 kHz y fundidos suaves protegen tus oídos. Tras un error, la <strong>comparación A/B</strong>, <strong>Flat → EQ objetivo</strong> y el realce suave de enfoque en el panorama te ayudan; los 4 niveles forman parte del <strong>Examen de categoría</strong>.</p>
      </div>
    `,
    it: `
      <h3>I 3 moduli di produzione</h3>
      <ul class="article-steps-list">
        <li><strong>1. Riconoscere frequenze pure (sinusoide, 3 livelli):</strong> Ascolta un tono puro calibrato dai sub-bassi (<code>63 Hz</code>) agli alti d’aria (<code>12 kHz</code>) su <strong>5 bande</strong>, <strong>8 bande d’ottava</strong> o <strong>12 bande</strong>. Tocca <strong>«Rif.: 1 kHz»</strong> per ricalibrare l’orecchio in qualsiasi momento.</li>
        <li><strong>2. Boost EQ su rumore rosa (3 livelli):</strong> Nella <strong>pratica libera</strong>, il rumore rosa parte subito in modo continuo <strong>con il boost EQ attivo</strong> (livello 1: EQ largo <code>+10 dB / Q 1,6</code>, livello 2: EQ d’ottava <code>+8,5 dB / Q 2,6</code>, livello 3: chirurgico <code>+7 dB / Q 4,2</code>). Passa liberamente al rumore neutro non processato con la scheda <strong>Flat</strong> o il pulsante <strong>«Bypass Flat»</strong> (<code>Flat: SÌ</code>). Nella modalità <strong>Solo ascolto</strong>, senti prima il rumore <em>Flat</em> e poi, più a lungo, il <em>boost EQ</em> prima che venga mostrata la banda corretta.</li>
        <li><strong>3. Immagine stereo &amp; Panorama (4 livelli):</strong> Ascolta brevi arrangiamenti multitraccia (<em>Soul-Funk, Pop acustico, Jazz-Bossa, Chamber Pop</em>) e localizza lo strumento cercato da sinistra a destra: <strong>livello 1</strong> con <strong>5 zone</strong> (<code>L 100 %</code> a <code>R 100 %</code>), <strong>livello 2</strong> con <strong>7 sfumature</strong>, <strong>livello 3</strong> con <strong>cursore continuo</strong> (tolleranza <code>±15 %</code>) e <strong>livello 4</strong> posizionando <strong>3 strumenti insieme</strong> sul palco. Il <strong>Loop</strong> si attiva in automatico, <strong>«Test S / D»</strong> verifica le cuffie e dopo la risposta il <strong>palco semicircolare</strong> e <strong>«Mix completo» / «Solo»</strong> mostrano l’intero mix.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Cuffie, protezione uditiva &amp; esame</h4>
        <p>Per <strong>Immagine stereo &amp; Panorama</strong> sono consigliate le <strong>cuffie</strong> (o monitor stereo ben posizionati). Un limiter a -14 dBFS, una ponderazione attorno a 2–4 kHz e dissolvenze morbide proteggono il tuo udito. Dopo un errore, il <strong>confronto A/B</strong>, <strong>Flat → EQ target</strong> e il leggero focus sulla traccia cercata ti aiutano; tutti e 4 i livelli fanno parte dell’<strong>Esame di categoria</strong>.</p>
      </div>
    `,
    pl: `
      <h3>3 moduły produkcyjne</h3>
      <ul class="article-steps-list">
        <li><strong>1. Rozpoznawanie częstotliwości (Sinus, 3 poziomy):</strong> Słyszysz wyrównany ton sinusowy od subbasu (<code>63 Hz</code>) po pasmo powietrza (<code>12 kHz</code>) w układzie <strong>5 pasm</strong>, <strong>8 pasm oktawowych</strong> lub <strong>12 pasm</strong>. Przycisk <strong>„Ref: 1 kHz”</strong> przypomina ton odniesienia w każdej chwili.</li>
        <li><strong>2. Podbicie EQ w szumie różowym (3 poziomy):</strong> W <strong>swobodnym treningu</strong> szum różowy startuje od razu w trybie ciągłym <strong>z aktywnym podbiciem EQ</strong> (Poziom 1: Szeroki EQ <code>+10 dB / Q 1,6</code>, Poziom 2: Oktawowy <code>+8,5 dB / Q 2,6</code>, Poziom 3: Chirurgiczny <code>+7 dB / Q 4,2</code>). Płynnie przełączaj na czysty szum poprzez górną kartę <strong>Flat</strong> lub przycisk <strong>„Bypass Flat”</strong> (<code>Flat: WŁ.</code>). W trybie <strong>Tylko słuchaj</strong> najpierw gra krótko neutralny szum <em>Flat</em>, potem dłużej <em>podbicie EQ</em> i po pauzie pojawia się odpowiedź.</li>
        <li><strong>3. Scena stereo i panorama (4 poziomy):</strong> Słuchaj krótkich, wielościeżkowych aranżacji (<em>Soul-Funk, Pop akustyczny, Jazz-Bossa, Chamber Pop</em>) i wskaż położenie szukanego instrumentu od lewej do prawej: <strong>Poziom 1</strong> to <strong>5 stref</strong> (<code>L 100 %</code> do <code>R 100 %</code>), <strong>Poziom 2</strong> daje <strong>7 niuansów</strong>, <strong>Poziom 3</strong> oferuje <strong>płynny suwak</strong> (tolerancja <code>±15 %</code>), a <strong>Poziom 4</strong> pozwala rozmieścić <strong>3 instrumenty naraz</strong> na scenie. <strong>Pętla (Loop)</strong> włącza się automatycznie, <strong>„Test L / P”</strong> sprawdza słuchawki, a po rozwiązaniu <strong>półkolista scena</strong> i <strong>„Pełny miks” / „Solo”</strong> ułatwiają porównanie.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Słuchawki, ochrona słuchu i Egzamin</h4>
        <p>Do modułu <strong>Scena stereo i panorama</strong> najlepiej użyć <strong>słuchawek</strong> (lub dobrze ustawionych monitorów stereo). Limiter -14 dBFS, krzywa równej głośności w rejonie 2–4 kHz i miękkie wygładzanie chronią słuch. Po błędzie pomogą <strong>Porównanie A/B</strong>, <strong>Flat → Docelowe EQ</strong> oraz delikatne podbicie skupienia na szukanym instrumencie, a wszystkie 4 poziomy czekają też w <strong>Egzaminie kategorii</strong>.</p>
      </div>
    `,
    tr: `
      <h3>3 prodüksiyon modülü</h3>
      <ul class="article-steps-list">
        <li><strong>1. Saf frekansları tanıma (sinüs, 3 seviye):</strong> Sub-bastan (<code>63 Hz</code>) hava tizlerine (<code>12 kHz</code>) kadar kalibre edilmiş saf bir tonu <strong>5 bant</strong>, <strong>8 oktav bandı</strong> veya <strong>12 bant</strong> üzerinde dinle. Kulağını istediğin an yeniden ayarlamak için <strong>«Ref.: 1 kHz»</strong> düğmesine dokun.</li>
        <li><strong>2. Pembe gürültüde EQ yükseltmesi (3 seviye):</strong> <strong>Serbest çalışmada</strong> pembe gürültü hemen <strong>EQ yükseltmesi açık</strong> olarak sürekli başlar (seviye 1: geniş EQ <code>+10 dB / Q 1,6</code>, seviye 2: oktav EQ <code>+8,5 dB / Q 2,6</code>, seviye 3: cerrahi <code>+7 dB / Q 4,2</code>). <strong>Flat</strong> kartıyla veya <strong>«Flat Bypass»</strong> (<code>Flat: AÇIK</code>) düğmesiyle işlenmemiş nötr gürültüye özgürce geç. <strong>Yalnızca Dinle</strong> modunda önce <em>Flat</em> gürültüyü, ardından daha uzun süre <em>EQ yükseltmesini</em> duyarsın ve doğru bant gösterilir.</li>
        <li><strong>3. Stereo Alan &amp; Panorama (4 seviye):</strong> Kısa çok kanallı düzenlemeleri (<em>Soul-Funk, Akustik Pop, Caz-Bossa, Oda Popu</em>) dinle ve aranan enstrümanın sol-sağ konumunu bul: <strong>Seviye 1</strong>’de <strong>5 bölge</strong> (<code>L 100 %</code> – <code>R 100 %</code>), <strong>Seviye 2</strong>’de <strong>7 ince konum</strong>, <strong>Seviye 3</strong>’te <strong>kademesiz sürgü</strong> (<code>±15 %</code> tolerans) ve <strong>Seviye 4</strong>’te aynı anda <strong>3 enstrümanı</strong> sahneye yerleştir. <strong>Döngü (Loop)</strong> otomatik açılır, <strong>«L / R Testi»</strong> kulaklığını kontrol eder ve çözüm sonrası <strong>yarım daire sahne</strong> ile <strong>«Tam Miks» / «Solo»</strong> karşılaştırma sunar.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kulaklık, işitme koruması &amp; sınav</h4>
        <p><strong>Stereo Alan &amp; Panorama</strong> için <strong>kulaklık</strong> (veya dengeli stereo monitörler) önerilir. -14 dBFS limiter, 2–4 kHz civarında ağırlıklandırma ve yumuşak geçişler kulağını korur. Hatadan sonra <strong>A/B karşılaştırma</strong>, <strong>Flat → Hedef EQ</strong> ve hedef kanala hafif odak desteği yardımcı olur; 4 seviyenin tamamı <strong>Kategori Sınavı</strong>'nda yer alır.</p>
      </div>
    `,
    uk: `
      <h3>3 модулі продакшну</h3>
      <ul class="article-steps-list">
        <li><strong>1. Розпізнавання частот (Синус, 3 рівні):</strong> Почуй вирівняний за гучністю синус від саб-басу (<code>63 Гц</code>) до повітряних верхів (<code>12 кГц</code>) у наборах <strong>5 смуг</strong>, <strong>8 октавних смуг</strong> або <strong>12 смуг</strong>. Натискай <strong>«Опора: 1 кГц»</strong> будь-коли для референсу.</li>
        <li><strong>2. EQ у рожевому шумі (3 рівні):</strong> У <strong>вільному тренуванні</strong> рожевий шум одразу звучить безперервно <strong>з увімкненим підсиленням EQ</strong> (Рівень 1: Широкий EQ <code>+10 дБ / Q 1,6</code>, Рівень 2: Октавний <code>+8,5 дБ / Q 2,6</code>, Рівень 3: Хірургічний <code>+7 дБ / Q 4,2</code>). Плавно перемикайся на чистий шум через верхню картку <strong>Flat</strong> або кнопку <strong>«Байпас Flat»</strong> (<code>Flat: УВІМК.</code>). У режимі <strong>Лише слухати</strong> спочатку коротко звучить нейтральний <em>Flat</em>, далі довший <em>EQ-буст</em> і за кілька секунд відкривається смуга.</li>
        <li><strong>3. Стереополе й панорама (4 рівні):</strong> Слухай короткі багатодоріжкові аранжування (<em>Soul-Funk, Акустичний поп, Джаз-боса, Камерний поп</em>) і визначай місце шуканого інструмента між лівим і правим каналами: <strong>Рівень 1</strong> — <strong>5 зон</strong> (<code>L 100 %</code> – <code>R 100 %</code>), <strong>Рівень 2</strong> — <strong>7 нюансів</strong>, <strong>Рівень 3</strong> — <strong>плавний повзунок</strong> (допуск <code>±15 %</code>), <strong>Рівень 4</strong> — розміщення <strong>3 інструментів одночасно</strong> на сцені. <strong>Петля (Loop)</strong> вмикається автоматично, <strong>«Тест L / R»</strong> перевіряє навушники, а після відповіді <strong>півкругла сцена</strong> й кнопки <strong>«Повний мікс» / «Соло»</strong> відкривають увесь мікс.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Навушники, безпека слуху та Іспит</h4>
        <p>Для <strong>Стереополя й панорами</strong> радимо <strong>навушники</strong> (або правильно розташовані стереомонітори). Лімітер на -14 dBFS, корекція чутливості навколо 2–4 кГц і плавні фейди захищають вуха. Після помилки допомагають <strong>Порівняння A/B</strong>, <strong>Flat → Цільовий EQ</strong> та легке виділення цільової доріжки, а всі 4 рівні доступні в <strong>Іспиті категорії</strong>.</p>
      </div>
    `,
    ur: `
      <h3>3 پروڈکشن ماڈیولز</h3>
      <ul class="article-steps-list">
        <li><strong>1. خالص فریکوئنسی (سائن، 3 سطحیں):</strong> سب باس (<code>63 Hz</code>) سے Air ہائیز (<code>12 kHz</code>) تک <strong>5</strong>، <strong>8</strong> یا <strong>12 بینڈز</strong> میں متوازن سائن ٹون سنیں۔ حوالہ تازہ کرنے کے لیے <strong>«حوالہ: 1 kHz»</strong> دبائیں۔</li>
        <li><strong>2. پنک نوائز EQ بوسٹ (3 سطحیں):</strong> <strong>عام مشق</strong> میں پنک نوائز فوراً مسلسل <strong>فعال EQ بوسٹ کے ساتھ</strong> شروع ہوتا ہے (لیول 1: چوڑا <code>+10 dB / Q 1.6</code>، لیول 2: آکٹیو <code>+8.5 dB / Q 2.6</code>، لیول 3: سرجیکل <code>+7 dB / Q 4.2</code>)۔ اوپری <strong>Flat</strong> کارڈ یا <strong>«فلیٹ بائی پاس»</strong> بٹن (<code>فلیٹ: آن</code>) سے خام آواز سے موازنہ کریں۔ <strong>صرف سنیں</strong> موڈ میں پہلے مختصر <em>Flat</em> اور پھر طویل <em>EQ بوسٹ</em> چل کر خودکار جواب سامنے آتا ہے۔</li>
        <li><strong>3. ساؤنڈ اسٹیج اور پینوراما (4 سطحیں):</strong> مختصر ملٹی ٹریک مکس (<em>سول فنک، اکوسٹک پاپ، جاز بوسا، چیمبر پاپ</em>) سنیں اور مطلوبہ ساز کا مقام بائیں سے دائیں پہچانیں: <strong>لیول 1</strong> میں <strong>5 زونز</strong> (<code>L 100%</code> تا <code>R 100%</code>)، <strong>لیول 2</strong> میں <strong>7 باریک مقامات</strong>، <strong>لیول 3</strong> میں <strong>مسلسل سلائیڈر</strong> (<code>±15%</code> گنجائش) اور <strong>لیول 4</strong> میں ایک ساتھ <strong>3 سازوں</strong> کو اسٹیج پر رکھنا شامل ہے۔ <strong>لوپ</strong> خودکار آن رہتا ہے، <strong>«L / R ٹیسٹ»</strong> ہیڈ فون کی سمت جانچتا ہے اور جواب کے بعد <strong>نیم دائرہ اسٹیج</strong> و <strong>«مکمل مکس» / «سولو»</strong> موازنے میں مدد دیتے ہیں۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>ہیڈ فون، سماعت کا تحفظ اور امتحان</h4>
        <p><strong>ساؤنڈ اسٹیج اور پینوراما</strong> کے لیے <strong>ہیڈ فون</strong> (یا متوازن اسٹیریو مانیٹرز) استعمال کریں۔ بلٹ ان -14 dBFS حفاظتی لِمٹر اور 2–4 kHz توازن سازی کانوں کو بچاتے ہیں۔ غلطی کے بعد <strong>A/B موازنہ</strong>، <strong>Flat → ہدف EQ</strong> اور ہدف ساز کی ہلکی نمایاں مدد دستیاب ہے، اور چاروں سطحیں <strong>زمرہ امتحان</strong> میں شامل ہیں۔</p>
      </div>
    `,
    ar: `
      <h3>وحدات الإنتاج الصوتي الثلاث</h3>
      <ul class="article-steps-list">
        <li><strong>1. تمييز الترددات (موجة جيبية، 3 مستويات):</strong> استمع لنغمة جيبية متوازنة الشدة من الباس العميق (<code>63 Hz</code>) حتى بريق الهواء العالي (<code>12 kHz</code>) عبر <strong>5 نطاقات رئيسية</strong> أو <strong>8 نطاقات أوكتاف</strong> أو <strong>12 نطاقاً</strong>. انقر <strong>«مرجع: 1 kHz»</strong> في أي وقت لإعادة معايرة أذنك.</li>
        <li><strong>2. تعزيز EQ بالضوضاء الوردية (3 مستويات):</strong> في <strong>التمرين الحر</strong>، تبدأ الضوضاء الوردية المتصلة فوراً <strong>مع تعزيز الـ EQ النشط</strong> (المستوى 1: EQ واسع <code>+10 dB / Q 1.6</code>، المستوى 2: EQ أوكتاف <code>+8.5 dB / Q 2.6</code>، المستوى 3: دقيق <code>+7 dB / Q 4.2</code>). بدّل بسلاسة بين الصوت المعزّز والخام في أي وقت عبر <strong>بطاقة Flat</strong> العلوية أو زر <strong>«تجاوز Flat»</strong> (<code>Flat: ON</code>). وفي وضع <strong>الاستماع فقط</strong>، يشغّل التطبيق الضوضاء المحايدة <em>Flat</em> أولاً، ثم ينتقل إلى تعزيز الـ EQ الأطول قبل كشف النطاق تلقائياً.</li>
        <li><strong>3. المشهد الستيريو والبانوراما (4 مستويات):</strong> استمع لتوزيعات موسيقية قصيرة متعددة المسارات (<em>سول فانك، بوب أكوستيك، جاز بوسا، تشامبر بوب</em>) وحدّد موقع الآلة المطلوبة بين اليسار واليمين: <strong>المستوى 1</strong> عبر <strong>5 مناطق</strong> (<code>L 100%</code> إلى <code>R 100%</code>)، <strong>المستوى 2</strong> عبر <strong>7 درجات دقيقة</strong>، <strong>المستوى 3</strong> عبر <strong>منزلق متدرج</strong> (هامش <code>±15%</code>)، و<strong>المستوى 4</strong> لتحديد مواقع <strong>3 آلات معاً</strong> على المسرح. يعمل <strong>التكرار (Loop)</strong> تلقائياً، ويفحص <strong>«اختبار L / R»</strong> اتجاه السماعات، وبعد الحل يتيح <strong>المسرح نصف الدائري</strong> و<strong>«الميكس الكامل» / «منفرد»</strong> مقارنة التوزيع بدقة.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>السماعات، حماية السمع والاختبار</h4>
        <p>يُنصح باستخدام <strong>سماعات الرأس</strong> (أو سماعات استوديو ستيريو متوازنة) لوحدة <strong>المشهد الستيريو والبانوراما</strong>. ويحمي أذنيك محدد أمان مدمج عند -14 dBFS وتعويض تساوي العلوّ حول 2–4 kHz وتلاشي ناعم. وبعد الخطأ، تساعد <strong>المقارنة A/B</strong> و<strong>Flat → EQ المستهدف</strong> وإبراز التركيز اللطيف للآلة المطلوبة — وجميع المستويات الـ 4 متاحة في <strong>اختبار الفئة</strong>.</p>
      </div>
    `
  })
});
