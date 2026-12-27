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
    "nl": "Handleiding • Productie & Mixing",
    "no": "Veiledning • Produksjon og miksing",
    "pl": "Instrukcja • Produkcja i miks",
    "tr": "Rehber • Prodüksiyon & Miks",
    "uk": "Як це працює • Продакшн і зведення",
    "ur": "طریقہ کار • پروڈکشن اور مکسنگ",
    "ar": "كيف يعمل • الإنتاج والمكساج",
    sv: "Guide • Produktion & mixning",
    el: "Οδηγός • Παραγωγή και μίξη"
  }),
  title: text({
    "de": "So funktioniert das Produktions- & Mixing-Training",
    "en": "How Production & Mixing Training Works",
    "fr": "Comment fonctionne l’entraînement Production & Mixage",
    "es": "Cómo funciona el entrenamiento de producción & mezcla",
    "it": "Come funziona l’allenamento di produzione & mix",
    "nl": "Zo werkt de productie- & mixingtraining",
    "no": "Slik fungerer produksjons- og miksetreningen",
    "pl": "Jak działa trening produkcji i miksu",
    "tr": "Prodüksiyon & Miks çalışması nasıl işler?",
    "uk": "Як працюють вправи з продакшну й зведення",
    "ur": "پروڈکشن اور مکسنگ کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الإنتاج والمكساج",
    sv: "Så fungerar produktions- & mixträningen",
    el: "Πώς λειτουργεί η εξάσκηση στην παραγωγή και τη μίξη"
  }),
  lead: text({
    "de": "Schule dein Studio-Gehör von den Grundlagen bis in den Band-Mix: reine Sinustöne und Pink-Noise-EQ sowie Stereobild, EQ-Boost/Cut, Lautstärke-Balance, Halltiefe und Kompression auf echten Mehrspur-Grooves.",
    "en": "Train your studio ears from fundamentals straight into a band mix: isolated sine waves and pink-noise EQ plus soundstage panning, EQ boost/cut, volume balance, reverb depth, and compression on real multi-track grooves.",
    "fr": "Étalonne tes oreilles de studio avec des exercices concrets : des sinusoïdes pures au boost paramétrique sur bruit rose jusqu’à la localisation stéréo de mixages multipistes.",
    "es": "Calibra tus oídos de estudio con ejercicios prácticos: desde sinusoides puras y realces paramétricos de EQ sobre ruido rosa hasta la ubicación estéreo en mezclas multipista.",
    "it": "Calibra le tue orecchie da studio con esercizi pratici: dalle sinusoidi pure ai boost parametrici di EQ su rumore rosa fino alla localizzazione stereo nei mix multitraccia.",
    "nl": "Kalibreer je studiogehoor met praktijkgerichte oefeningen: van zuivere sinustonen en parametrische EQ-boosts in roze ruis tot nauwkeurige panoramaplaatsing binnen meersporenmixen.",
    "no": "Skoler studioøret ditt med praksisnære øvelser: fra rene sinustoner via parametriske EQ-hevinger i rosa støy til presis panoramaplassering i flersporsmikser.",
    "pl": "Wykalibruj słuch studyjny w praktycznych ćwiczeniach: od czystych sinusoid i parametrycznego EQ w szumie różowym po precyzyjną lokalizację w panoramie wielościeżkowych miksów.",
    "tr": "Stüdyo kulaklarını uygulamalı alıştırmalarla kalibre et: saf sinüs tonlarından pembe gürültüdeki parametrik EQ yükseltmelerine ve çok kanallı mikslerde stereo konum tespitine kadar.",
    "uk": "Відкалібруй слух звукорежисера у практичних вправах: від чистих синусоїд і параметричного EQ у рожевому шумі до точної панорамної локалізації в багатодоріжкових міксах.",
    "ur": "عملی مشقوں سے اپنے اسٹوڈیو کان تیار کریں: خالص سائن ٹونز اور پنک نوائز میں پیرامیٹرک EQ بوسٹس سے لے کر ملٹی ٹریک مکس میں درست پینوراما شناخت تک۔",
    "ar": "عاير أذنيك للعمل في الاستوديو عبر تمارين عملية: من الموجات الجيبية المنفردة وتعزيزات EQ البارامترية في الضوضاء الوردية إلى التموضع الستيريو الدقيق داخل ميكسات متعددة المسارات.",
    sv: "Kalibrera dina studioöron med praktiska övningar: från enskilda sinustoner och EQ-höjningar i rosa brus till exakt placering i stereobilden mitt i en mix med flera spår.",
    el: "Ρύθμισε τα αυτιά σου για το στούντιο με πρακτικές ασκήσεις: από μεμονωμένα ημίτονα και ενισχύσεις EQ σε ροζ θόρυβο ως τον ακριβή εντοπισμό στο πανόραμα μιας μίξης με πολλά όργανα."
  }),
  sections: html({
    de: `
      <h3>Die Übungen</h3>
      <ul class="article-steps-list">
        <li><strong>Frequenzen erkennen (Sinuston):</strong> Höre einen ausgeglichenen Sinuston zwischen Subbass (<code>63 Hz</code>) und Air-Höhen (<code>12 kHz</code>) über <strong>5 Bänder</strong>, <strong>8 Oktavbänder</strong> oder <strong>12 Bänder</strong> und ordne ihn zu. Über <strong>„Ref: 1 kHz“</strong> kalibrierst du dein Ohr jederzeit neu.</li>
        <li><strong>EQ-Boost im Pink Noise:</strong> Im <strong>freien Training</strong> startet das Rosa Rauschen sofort dauerhaft mit dem angehobenen Ziel-EQ (Stufe 1: Breiter EQ <code>+10 dB / Q 1,6</code>, Stufe 2: Oktav-EQ <code>+8,5 dB / Q 2,6</code>, Stufe 3: Chirurgisch <code>+7 dB / Q 4,2</code>). Über die obere Karte <strong>Neutral</strong> oder den Knopf <strong>„Neutral hören“</strong> schaltest du jederzeit auf neutrales Rauschen um. Im Modus <strong>Nur hören</strong> spielt die App erst kurz <em>neutrales Rauschen</em>, dann länger den <em>EQ-Boost</em> und zeigt nach kurzer Denkpause automatisch das Band.</li>
        <li><strong>Stereobild &amp; Panorama:</strong> Höre kurze, mehrspurige Band-Arrangements (z. B. <em>Soul-Funk, Akustik-Pop, Jazz-Bossa, Chamber-Pop</em>) und orte das gesuchte Instrument zwischen Links und Rechts: <strong>Stufe 1</strong> fragt <strong>5 Zonen</strong> (<code>L 100 %</code> bis <code>R 100 %</code>), <strong>Stufe 2</strong> verfeinert auf <strong>7 Nuancen</strong>, <strong>Stufe 3</strong> nutzt einen <strong>stufenlosen Regler</strong> (<code>±15 %</code> Toleranz) und <strong>Stufe 4</strong> lässt dich <strong>3 Instrumente gleichzeitig</strong> auf der Bühne platzieren. Die <strong>Endlosschleife (Loop)</strong> ist automatisch aktiv; mit <strong>„L / R Test“</strong> prüfst du deine Kopfhörer-Seiten, und nach dem Lösen zeigen die <strong>Halbkreis-Bühne</strong> sowie <strong>„Vollmix“ / „Solo“</strong> den gesamten Mix.</li>
        <li><strong>EQ im Band-Mix (Boost &amp; Cut):</strong> Höre parametrische EQ-Eingriffe direkt auf der Band-Summe oder auf einer Einzelspur – von <strong>5 Hauptbändern (+Boost)</strong> über <strong>Boost &amp; Cut</strong> und <strong>7 Bänder</strong> bis zur <strong>Einzelspur im Mix</strong> (mit Live-A/B-Umschalter gegen <strong>Neutral</strong> und Solo-Vergleich nach dem Lösen).</li>
        <li><strong>Lautstärke-Balance:</strong> Schätze Pegel-Abweichungen eines Instruments in <strong>5 oder 7 dB-Zonen</strong> ein oder ziehe auf <strong>Stufe 3 und 4</strong> ein bzw. zwei Instrumente mit <strong>Live-Fadern</strong> exakt in die ausgewogene Referenz-Balance (<code>±1,5 dB</code> Toleranz).</li>
        <li><strong>Halltiefe &amp; Raum:</strong> Erkenne die dritte Dimension im Mix – wie nah oder tief ein Instrument im Raum steht (<strong>3 oder 4 Tiefen-Ebenen</strong>), unterscheide <strong>Raumgrößen</strong> (<em>Trocken · Kleiner Raum · Platte · Großer Saal</em>) und ordne auf <strong>Stufe 4</strong> <strong>3 Instrumente</strong> von vorn nach hinten in den Raum ein.</li>
        <li><strong>Kompression &amp; Dynamik:</strong> Trainiere Dynamik-Hören ohne Lautheits-Trick (mit automatischem Lautheitsausgleich): erkenne im <strong>A/B-Vergleich</strong> den komprimierten Mix, unterscheide <strong>Kompressions-Stärke</strong>, <strong>Attack-Zeit</strong> (<em>Schnell / weich</em> vs. <em>Langsam / knackig</em>) und <strong>Dynamik-Charakter</strong> (<em>Punchy · Weich · Pumpend</em>) – nach der Lösung mit Kennlinie und Live-Gain-Reduction-Meter.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kopfhörer, Gehörschutz &amp; Prüfung</h4>
        <p>Für <strong>Stereobild &amp; Panorama</strong> empfehlen sich geschlossene oder offene <strong>Kopfhörer</strong> (oder sauber ausgerichtete Studio-Monitore); die Band-Mix-Übungen sind zusätzlich so kalibriert, dass sie auch unterwegs auf Mobilgeräten klar hörbar bleiben. Ein -14 dBFS Schutz-Limiter, Lautheits-Ausgleich rund um 2–4 kHz und weiche Blenden verhindern ermüdende Spitzen. Nach Fehlversuchen helfen <strong>Warum? (mit Lösung)</strong>, direkter <strong>Neutral-Vergleich</strong> sowie im Stereobild ein sanftes <strong>Fokus-Anheben</strong> des gesuchten Instruments. Wenn du sicher bist, teste dich in der <strong>Kategorie-Prüfung</strong> – bis hin zu den Studio-Mix-Prüfungen <strong>Stufe 5 (EQ &amp; Balance)</strong> und <strong>Stufe 6 (Raum &amp; Dynamik)</strong>.</p>
      </div>
    `,
    en: `
      <h3>The Exercises</h3>
      <ul class="article-steps-list">
        <li><strong>Frequency Recognition (Sine Wave):</strong> Hear a level-matched sine tone from Sub-Bass (<code>63 Hz</code>) to Air highs (<code>12 kHz</code>) across <strong>5 Main Bands</strong>, <strong>8 Octave Bands</strong>, or <strong>12 Bands</strong>. Tap <strong>“Ref: 1 kHz”</strong> anytime to recalibrate your ear.</li>
        <li><strong>Pink Noise EQ Boost:</strong> In <strong>free practice</strong>, continuous pink noise starts straightaway <strong>with the active EQ boost</strong> (Level 1: Wide EQ <code>+10 dB / Q 1.6</code>, Level 2: Octave EQ <code>+8.5 dB / Q 2.6</code>, Level 3: Surgical <code>+7 dB / Q 4.2</code>). Toggle between boosted and raw sound smoothly anytime via the upper <strong>Neutral</strong> card or the <strong>“Hear Neutral”</strong> button. In <strong>Listen Only</strong> mode, the app plays neutral noise first, then switches to the longer <em>EQ boost</em> before automatically revealing the band.</li>
        <li><strong>Soundstage &amp; Panorama:</strong> Listen to short multi-track band grooves (<em>Soul-Funk, Acoustic Pop, Jazz Bossa, Chamber Pop</em>) and pinpoint the target instrument from Left to Right: <strong>Level 1</strong> uses <strong>5 zones</strong> (<code>L 100%</code> to <code>R 100%</code>), <strong>Level 2</strong> sharpens to <strong>7 nuanced positions</strong>, <strong>Level 3</strong> gives you a <strong>continuous pan slider</strong> (<code>±15%</code> tolerance), and <strong>Level 4</strong> asks you to map <strong>3 instruments at once</strong> on the soundstage. <strong>Loop</strong> turns on automatically, <strong>“L / R Check”</strong> verifies headphone orientation, and after solving, the <strong>semicircle stage</strong> plus <strong>“Full Mix” / “Solo”</strong> let you inspect the mix.</li>
        <li><strong>EQ in Band Mix (Boost &amp; Cut):</strong> Spot parametric EQ moves directly on the full band bus or on a single track — from <strong>5 main bands (+Boost)</strong> to <strong>Boost &amp; Cut</strong>, <strong>7 bands</strong>, and <strong>Single Track in Mix</strong> (with live A/B switching against <strong>Neutral</strong> and solo comparison after solving).</li>
        <li><strong>Volume Balance:</strong> Judge level offsets of a target instrument in <strong>5 or 7 dB zones</strong>, or on <strong>Levels 3 and 4</strong> ride <strong>one or two live faders</strong> until the track matches the balanced reference mix (<code>±1.5 dB</code> tolerance).</li>
        <li><strong>Reverb Depth &amp; Space:</strong> Hear the third dimension in a mix — how close or far back an instrument sits (<strong>3 or 4 depth layers</strong>), tell apart <strong>room sizes</strong> (<em>Dry · Small Room · Plate · Concert Hall</em>), and on <strong>Level 4</strong> place <strong>3 instruments</strong> from front to back.</li>
        <li><strong>Compression &amp; Dynamics:</strong> Train dynamic listening without loudness tricks (using automatic makeup gain): pick the compressed mix in <strong>A/B comparison</strong>, distinguish <strong>compression amount</strong>, <strong>attack time</strong> (<em>Fast / soft</em> vs. <em>Slow / snappy</em>), and <strong>dynamics character</strong> (<em>Punchy · Smooth · Pumping</em>) — complete with transfer curve and live gain-reduction meter once solved.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Headphones, Hearing Safety &amp; Exam</h4>
        <p>Use <strong>headphones</strong> (or balanced stereo monitors) for <strong>Soundstage &amp; Panorama</strong>; the band-mix exercises are also calibrated so differences stay unmistakable on mobile speakers and everyday headphones. A built-in -14 dBFS safety limiter, equal-loudness compensation around 2–4 kHz, and smooth fades protect your ears. After a miss, <strong>Why? (with answer)</strong>, live <strong>Neutral</strong> comparison, and optional gentle <strong>focus lift</strong> on the soundstage target track help you lock in. Once you feel confident, test yourself in the <strong>Category Exam</strong> — including the studio-mix exams at <strong>Level 5 (EQ &amp; Balance)</strong> and <strong>Level 6 (Space &amp; Dynamics)</strong>.</p>
      </div>
    `,
    fr: `
      <h3>Les exercices</h3>
      <ul class="article-steps-list">
        <li><strong>Reconnaître les fréquences (Sinusoïde) :</strong> Écoute un son pur calibré des sub-graves (<code>63 Hz</code>) aux aigus d’air (<code>12 kHz</code>) sur <strong>5 bandes</strong>, <strong>8 bandes d’octave</strong> ou <strong>12 bandes</strong>. Touche <strong>« Réf : 1 kHz »</strong> pour recalibrer ton oreille à tout moment.</li>
        <li><strong>Boost EQ dans du bruit rose :</strong> En <strong>pratique libre</strong>, le bruit rose démarre directement en continu <strong>avec le boost EQ actif</strong> (Niveau 1 : EQ large <code>+10 dB / Q 1,6</code>, Niveau 2 : EQ octave <code>+8,5 dB / Q 2,6</code>, Niveau 3 : Chirurgical <code>+7 dB / Q 4,2</code>). Bascule librement vers le bruit neutre non traité via la carte <strong>Flat</strong> ou le bouton <strong>« Bypass Flat »</strong> (<code>Flat : OUI</code>). En mode <strong>Écoute seule</strong>, tu entends d’abord du bruit <em>Flat</em>, puis plus longtemps le <em>boost EQ</em> avant que la bonne bande ne s’affiche.</li>
        <li><strong>Image stéréo &amp; Panorama :</strong> Écoute de courts arrangements multipistes (<em>Soul-Funk, Pop acoustique, Jazz-Bossa, Chamber Pop</em>) et situe l’instrument recherché entre gauche et droite : <strong>Niveau 1</strong> avec <strong>5 zones</strong> (<code>L 100 %</code> à <code>R 100 %</code>), <strong>Niveau 2</strong> avec <strong>7 nuances</strong>, <strong>Niveau 3</strong> avec un <strong>curseur continu</strong> (tolérance <code>±15 %</code>) et <strong>Niveau 4</strong> pour placer <strong>3 instruments simultanément</strong> sur la scène. La <strong>boucle (Loop)</strong> s’active automatiquement, <strong>« Test G / D »</strong> vérifie ton casque et la <strong>scène en demi-cercle</strong> + <strong>« Mix complet » / « Solo »</strong> dévoilent le mix après la réponse.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Casque, Protection auditive &amp; Examen</h4>
        <p>Un <strong>casque</strong> (ou des enceintes stéréo bien placées) est recommandé pour <strong>Image stéréo &amp; Panorama</strong>. Un limiteur à -14 dBFS, une pondération vers 2–4 kHz et des fondus doux protègent tes oreilles. Après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong>, <strong>Neutre → amplifié</strong> et une légère mise en avant de la piste cible t’aident. Quand tu te sens à l’aise, teste-toi à l’<strong>Examen de catégorie</strong>.</p>
      </div>
    `,
    es: `
      <h3>Los ejercicios</h3>
      <ul class="article-steps-list">
        <li><strong>Reconocer frecuencias (onda sinusoidal):</strong> Escucha un tono puro calibrado de los subgraves (<code>63 Hz</code>) a los agudos de aire (<code>12 kHz</code>) en <strong>5 bandas</strong>, <strong>8 bandas de octava</strong> o <strong>12 bandas</strong>. Toca <strong>«Ref.: 1 kHz»</strong> para recalibrar tu oído en cualquier momento.</li>
        <li><strong>Realce de EQ en ruido rosa:</strong> En la <strong>práctica libre</strong>, el ruido rosa arranca directamente de forma continua <strong>con el realce de EQ activo</strong> (nivel 1: EQ amplio <code>+10 dB / Q 1,6</code>, nivel 2: EQ de octava <code>+8,5 dB / Q 2,6</code>, nivel 3: quirúrgico <code>+7 dB / Q 4,2</code>). Cambia libremente al ruido neutro sin procesar con la tarjeta <strong>Flat</strong> o el botón <strong>«Bypass Flat»</strong> (<code>Flat: SÍ</code>). En el modo <strong>Solo escucha</strong>, oyes primero ruido <em>Flat</em> y luego, durante más tiempo, el <em>realce de EQ</em> antes de que se muestre la banda correcta.</li>
        <li><strong>Imagen estéreo y Panorama:</strong> Escucha arreglos multipista breves (<em>Soul-Funk, Pop acústico, Jazz-Bossa, Chamber Pop</em>) y ubica el instrumento buscado entre izquierda y derecha: <strong>nivel 1</strong> con <strong>5 zonas</strong> (<code>L 100 %</code> a <code>R 100 %</code>), <strong>nivel 2</strong> con <strong>7 matices</strong>, <strong>nivel 3</strong> con un <strong>deslizador continuo</strong> (tolerancia <code>±15 %</code>) y <strong>nivel 4</strong> ubicando <strong>3 instrumentos a la vez</strong> sobre el escenario. El <strong>bucle (Loop)</strong> se activa automáticamente, <strong>«Test I / D»</strong> comprueba tus auriculares y al resolver verás el <strong>escenario semicircular</strong> junto a <strong>«Mezcla completa» / «Solo»</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Auriculares, protección auditiva &amp; examen</h4>
        <p>Para <strong>Imagen estéreo &amp; Panorama</strong> se recomiendan <strong>auriculares</strong> (o monitores estéreo bien centrados). Un limitador a -14 dBFS, una ponderación hacia 2–4 kHz y fundidos suaves protegen tus oídos. Tras un error, <strong>Tu elección</strong> y <strong>Buscado</strong>, <strong>Neutro → realzado</strong> y el realce suave de enfoque en el panorama te ayudan. Cuando te sientas con confianza, ponte a prueba en el <strong>Examen de categoría</strong>.</p>
      </div>
    `,
    it: `
      <h3>Gli esercizi</h3>
      <ul class="article-steps-list">
        <li><strong>Riconoscere le frequenze (tono puro / sinusoide):</strong> Ascolta un tono puro calibrato dai sub-bassi (<code>63 Hz</code>) agli alti d’aria (<code>12 kHz</code>) su <strong>5 bande</strong>, <strong>8 bande d’ottava</strong> o <strong>12 bande</strong>. Tocca <strong>«Rif.: 1 kHz»</strong> per ricalibrare l’orecchio in qualsiasi momento.</li>
        <li><strong>Boost EQ nel rumore rosa:</strong> Nella <strong>pratica libera</strong>, il rumore rosa parte subito in modo continuo <strong>con il boost EQ attivo</strong> (livello 1: EQ largo <code>+10 dB / Q 1,6</code>, livello 2: EQ d’ottava <code>+8,5 dB / Q 2,6</code>, livello 3: chirurgico <code>+7 dB / Q 4,2</code>). Passa liberamente al rumore neutro non processato con la scheda <strong>Flat</strong> o il pulsante <strong>«Bypass Flat»</strong> (<code>Flat: SÌ</code>). Nella modalità <strong>Solo ascolto</strong>, senti prima il rumore <em>Flat</em> e poi, più a lungo, il <em>boost EQ</em> prima che venga mostrata la banda corretta.</li>
        <li><strong>Immagine stereo e Panorama:</strong> Ascolta brevi arrangiamenti multitraccia (<em>Soul-Funk, Pop acustico, Jazz-Bossa, Chamber Pop</em>) e localizza lo strumento cercato da sinistra a destra: <strong>livello 1</strong> con <strong>5 zone</strong> (<code>L 100 %</code> a <code>R 100 %</code>), <strong>livello 2</strong> con <strong>7 sfumature</strong>, <strong>livello 3</strong> con <strong>cursore continuo</strong> (tolleranza <code>±15 %</code>) e <strong>livello 4</strong> posizionando <strong>3 strumenti insieme</strong> sul palco. Il <strong>Loop</strong> si attiva in automatico, <strong>«Test S / D»</strong> verifica le cuffie e dopo la risposta il <strong>palco semicircolare</strong> e <strong>«Mix completo» / «Solo»</strong> mostrano l’intero mix.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Cuffie, protezione uditiva &amp; esame</h4>
        <p>Per <strong>Immagine stereo &amp; Panorama</strong> sono consigliate le <strong>cuffie</strong> (o monitor stereo ben posizionati). Un limiter a -14 dBFS, una ponderazione attorno a 2–4 kHz e dissolvenze morbide proteggono il tuo udito. Dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong>, <strong>Neutro → esaltato</strong> e il leggero focus sulla traccia cercata ti aiutano. Quando ti senti a tuo agio, mettiti alla prova nell’<strong>Esame di categoria</strong>.</p>
      </div>
    `,
    nl: `
      <h3>De oefeningen</h3>
      <ul class="article-steps-list">
        <li><strong>Frequenties herkennen (sinustoon):</strong> Luister naar een qua volume gebalanceerde sinustoon van subbas (<code>63 Hz</code>) tot luchtig hoog (<code>12 kHz</code>) over <strong>5 hoofdbanden</strong>, <strong>8 octaafbanden</strong> of <strong>12 banden</strong>. Tik op elk moment op <strong>“Ref: 1 kHz”</strong> om je gehoor opnieuw te kalibreren.</li>
        <li><strong>EQ-boost in roze ruis:</strong> Bij <strong>vrij oefenen</strong> start de continue roze ruis direct <strong>met de actieve EQ-boost</strong> (Niveau 1: Brede EQ <code>+10 dB / Q 1.6</code>, Niveau 2: Octaaf-EQ <code>+8.5 dB / Q 2.6</code>, Niveau 3: Chirurgisch <code>+7 dB / Q 4.2</code>). Schakel op elk moment vloeiend tussen het versterkte en neutrale geluid via de bovenste kaart <strong>Neutraal</strong> of de knop <strong>“Neutraal horen”</strong>. In de modus <strong>Alleen luisteren</strong> speelt de app eerst neutrale ruis af, schakelt dan over naar de langere <em>EQ-boost</em> en toont daarna automatisch de frequentieband.</li>
        <li><strong>Stereobeeld &amp; panorama:</strong> Luister naar korte meersporige bandgrooves (<em>soul-funk, akoestische pop, jazz-bossa, chamber pop</em>) en bepaal de positie van het gezochte instrument van links naar rechts: <strong>Niveau 1</strong> gebruikt <strong>5 zones</strong> (<code>L 100%</code> tot <code>R 100%</code>), <strong>Niveau 2</strong> verfijnt dit naar <strong>7 genuanceerde posities</strong>, <strong>Niveau 3</strong> geeft je een <strong>traploze panschuifregelaar</strong> (<code>±15%</code> tolerantie) en <strong>Niveau 4</strong> vraagt je om <strong>3 instrumenten tegelijk</strong> op het podium te plaatsen. <strong>Loop</strong> wordt automatisch ingeschakeld, <strong>“L / R Test”</strong> controleert of je koptelefoon goed om zit, en na het oplossen kun je met het <strong>halfronde podium</strong> plus <strong>“Volledige mix” / “Solo”</strong> de hele mix beluisteren.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Koptelefoon, gehoorbescherming &amp; examen</h4>
        <p>Gebruik een <strong>koptelefoon</strong> (of goed uitgelijnde stereomonitoren) voor <strong>Stereobeeld &amp; panorama</strong>. Een ingebouwde -14 dBFS-veiligheidslimiter, luidheidscompensatie rond 2–4 kHz en zachte fades beschermen je oren. Na een fout helpen <strong>Jouw keuze</strong> en <strong>Gezocht</strong>, <strong>Neutraal → Versterkt</strong> en een optionele zachte <strong>focusversterking</strong> op het gezochte spoor je om het scherp te krijgen. Zodra je je zeker voelt, kun je jezelf testen in het <strong>Categorie-examen</strong>.</p>
      </div>
    `,
    no: `
      <h3>Øvelsene</h3>
      <ul class="article-steps-list">
        <li><strong>Gjenkjenne frekvenser (sinustone):</strong> Hør en nivåjustert sinustone mellom subbass (<code>63 Hz</code>) og luftige diskanter (<code>12 kHz</code>) over <strong>5 bånd</strong>, <strong>8 oktavbånd</strong> eller <strong>12 bånd</strong> og plasser den. Via <strong>«Ref: 1 kHz»</strong> kalibrerer du øret ditt når som helst på nytt.</li>
        <li><strong>EQ-heving i rosa støy:</strong> I <strong>fri trening</strong> starter den rosa støyen umiddelbart og vedvarende <strong>med den hevede mål-EQ-en</strong> (nivå 1: Bred EQ <code>+10 dB / Q 1,6</code>, nivå 2: Oktav-EQ <code>+8,5 dB / Q 2,6</code>, nivå 3: Kirurgisk <code>+7 dB / Q 4,2</code>). Via det øverste kortet <strong>Nøytral</strong> eller knappen <strong>«Hør nøytral»</strong> bytter du når som helst til nøytral støy. I modusen <strong>Bare lytt</strong> spiller appen først kort nøytral støy, deretter lengre med <em>EQ-heving</em> og viser automatisk båndet etter en kort tenkepause.</li>
        <li><strong>Stereobilde og panorama:</strong> Hør korte flerspors bandarrangementer (f.eks. <em>soul-funk, akustisk pop, jazz-bossa, kammerpop</em>) og lokaliser det søkte instrumentet mellom venstre og høyre: <strong>Nivå 1</strong> spør etter <strong>5 soner</strong> (<code>L 100 %</code> til <code>R 100 %</code>), <strong>nivå 2</strong> fininnstiller til <strong>7 nyanser</strong>, <strong>nivå 3</strong> bruker en <strong>trinnløs glidebryter</strong> (<code>±15 %</code> toleranse) og <strong>nivå 4</strong> lar deg plassere <strong>3 instrumenter samtidig</strong> på scenen. <strong>Sløyfe</strong> er aktivert automatisk; med <strong>«L / R-test»</strong> sjekker du hodetelefonsidene dine, og etter løsning viser <strong>halvsirkelscenen</strong> samt <strong>«Full miks» / «Solo»</strong> hele miksen.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hodetelefoner, hørselsvern og prøve</h4>
        <p>For <strong>Stereobilde og panorama</strong> anbefales lukkede eller åpne <strong>hodetelefoner</strong> (eller godt oppstilte studiomonitorer). En -14 dBFS beskyttelseslimiter, lydstyrkeutjevning rundt 2–4 kHz og myke overganger forhindrer trettende topper. Etter feilforsøk hjelper <strong>Ditt valg</strong> og <strong>Fasit</strong>, <strong>Nøytral → hevet</strong> samt i stereobildet (med aktive læringshjelpemidler) en forsiktig <strong>fokusheving</strong> av det søkte instrumentet. Når du føler deg trygg, test deg i <strong>kategoriprøven</strong>.</p>
      </div>
    `,
    pl: `
      <h3>Ćwiczenia</h3>
      <ul class="article-steps-list">
        <li><strong>Rozpoznawaj częstotliwości (czysty ton / sinus):</strong> Słyszysz wyrównany ton sinusowy od subbasu (<code>63 Hz</code>) po pasmo powietrza (<code>12 kHz</code>) w układzie <strong>5 pasm</strong>, <strong>8 pasm oktawowych</strong> lub <strong>12 pasm</strong>. Przycisk <strong>„Ref: 1 kHz”</strong> przypomina ton odniesienia w każdej chwili.</li>
        <li><strong>Podbicie EQ w szumie różowym:</strong> W <strong>swobodnym treningu</strong> szum różowy startuje od razu w trybie ciągłym <strong>z aktywnym podbiciem EQ</strong> (Poziom 1: Szeroki EQ <code>+10 dB / Q 1,6</code>, Poziom 2: Oktawowy <code>+8,5 dB / Q 2,6</code>, Poziom 3: Chirurgiczny <code>+7 dB / Q 4,2</code>). Płynnie przełączaj na czysty szum poprzez górną kartę <strong>Flat</strong> lub przycisk <strong>„Bypass Flat”</strong> (<code>Flat: WŁ.</code>). W trybie <strong>Tylko słuchaj</strong> najpierw gra krótko neutralny szum <em>Flat</em>, potem dłużej <em>podbicie EQ</em> i po pauzie pojawia się odpowiedź.</li>
        <li><strong>Scena stereo i Panorama:</strong> Słuchaj krótkich, wielościeżkowych aranżacji (<em>Soul-Funk, Pop akustyczny, Jazz-Bossa, Chamber Pop</em>) i wskaż położenie szukanego instrumentu od lewej do prawej: <strong>Poziom 1</strong> to <strong>5 stref</strong> (<code>L 100 %</code> do <code>R 100 %</code>), <strong>Poziom 2</strong> daje <strong>7 niuansów</strong>, <strong>Poziom 3</strong> oferuje <strong>płynny suwak</strong> (tolerancja <code>±15 %</code>), a <strong>Poziom 4</strong> pozwala rozmieścić <strong>3 instrumenty naraz</strong> na scenie. <strong>Pętla (Loop)</strong> włącza się automatycznie, <strong>„Test L / P”</strong> sprawdza słuchawki, a po rozwiązaniu <strong>półkolista scena</strong> i <strong>„Pełny miks” / „Solo”</strong> ułatwiają porównanie.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Słuchawki, ochrona słuchu i Egzamin</h4>
        <p>Do modułu <strong>Scena stereo i panorama</strong> najlepiej użyć <strong>słuchawek</strong> (lub dobrze ustawionych monitorów stereo). Limiter -14 dBFS, krzywa równej głośności w rejonie 2–4 kHz i miękkie wygładzanie chronią słuch. Po błędzie pomogą <strong>Twój wybór</strong> i <strong>Szukane</strong>, <strong>Neutralny → podbity</strong> oraz delikatne podbicie skupienia na szukanym instrumencie. Gdy poczujesz się pewnie, sprawdź się w <strong>Egzaminie kategorii</strong>.</p>
      </div>
    `,
    tr: `
      <h3>Alıştırmalar</h3>
      <ul class="article-steps-list">
        <li><strong>Frekansları tanı (Saf ton / Sinüs):</strong> Sub-bastan (<code>63 Hz</code>) hava tizlerine (<code>12 kHz</code>) kadar kalibre edilmiş saf bir tonu <strong>5 bant</strong>, <strong>8 oktav bandı</strong> veya <strong>12 bant</strong> üzerinde dinle. Kulağını istediğin an yeniden ayarlamak için <strong>«Ref.: 1 kHz»</strong> düğmesine dokun.</li>
        <li><strong>Pembe Gürültüde EQ Artışı:</strong> <strong>Serbest çalışmada</strong> pembe gürültü hemen <strong>EQ yükseltmesi açık</strong> olarak sürekli başlar (seviye 1: geniş EQ <code>+10 dB / Q 1,6</code>, seviye 2: oktav EQ <code>+8,5 dB / Q 2,6</code>, seviye 3: cerrahi <code>+7 dB / Q 4,2</code>). <strong>Flat</strong> kartıyla veya <strong>«Flat Bypass»</strong> (<code>Flat: AÇIK</code>) düğmesiyle işlenmemiş nötr gürültüye özgürce geç. <strong>Yalnızca Dinle</strong> modunda önce <em>Flat</em> gürültüyü, ardından daha uzun süre <em>EQ yükseltmesini</em> duyarsın ve doğru bant gösterilir.</li>
        <li><strong>Ses Sahnesi ve Panorama:</strong> Kısa çok kanallı düzenlemeleri (<em>Soul-Funk, Akustik Pop, Caz-Bossa, Oda Popu</em>) dinle ve aranan enstrümanın sol-sağ konumunu bul: <strong>Seviye 1</strong>’de <strong>5 bölge</strong> (<code>L 100 %</code> – <code>R 100 %</code>), <strong>Seviye 2</strong>’de <strong>7 ince konum</strong>, <strong>Seviye 3</strong>’te <strong>kademesiz sürgü</strong> (<code>±15 %</code> tolerans) ve <strong>Seviye 4</strong>’te aynı anda <strong>3 enstrümanı</strong> sahneye yerleştir. <strong>Döngü (Loop)</strong> otomatik açılır, <strong>«L / R Testi»</strong> kulaklığını kontrol eder ve çözüm sonrası <strong>yarım daire sahne</strong> ile <strong>«Tam Miks» / «Solo»</strong> karşılaştırma sunar.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kulaklık, işitme koruması &amp; sınav</h4>
        <p><strong>Stereo Alan &amp; Panorama</strong> için <strong>kulaklık</strong> (veya dengeli stereo monitörler) önerilir. -14 dBFS limiter, 2–4 kHz civarında ağırlıklandırma ve yumuşak geçişler kulağını korur. Hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong>, <strong>Nötr → yükseltilmiş</strong> ve hedef kanala hafif odak desteği yardımcı olur. Kendine güvendiğinde <strong>Kategori Sınavı</strong>'nda kendini dene.</p>
      </div>
    `,
    uk: `
      <h3>Вправи</h3>
      <ul class="article-steps-list">
        <li><strong>Розпізнати частоти (чистий синусоїдальний тон):</strong> Почуй вирівняний за гучністю синус від саб-басу (<code>63 Гц</code>) до повітряних верхів (<code>12 кГц</code>) у наборах <strong>5 смуг</strong>, <strong>8 октавних смуг</strong> або <strong>12 смуг</strong>. Натискай <strong>«Опора: 1 кГц»</strong> будь-коли для референсу.</li>
        <li><strong>Підсилення EQ у рожевому шумі:</strong> У <strong>вільному тренуванні</strong> рожевий шум одразу звучить безперервно <strong>з увімкненим підсиленням EQ</strong> (Рівень 1: Широкий EQ <code>+10 дБ / Q 1,6</code>, Рівень 2: Октавний <code>+8,5 дБ / Q 2,6</code>, Рівень 3: Хірургічний <code>+7 дБ / Q 4,2</code>). Плавно перемикайся на чистий шум через верхню картку <strong>Flat</strong> або кнопку <strong>«Байпас Flat»</strong> (<code>Flat: УВІМК.</code>). У режимі <strong>Лише слухати</strong> спочатку коротко звучить нейтральний <em>Flat</em>, далі довший <em>EQ-буст</em> і за кілька секунд відкривається смуга.</li>
        <li><strong>Стереопанорама:</strong> Слухай короткі багатодоріжкові аранжування (<em>Soul-Funk, Акустичний поп, Джаз-боса, Камерний поп</em>) і визначай місце шуканого інструмента між лівим і правим каналами: <strong>Рівень 1</strong> — <strong>5 зон</strong> (<code>L 100 %</code> – <code>R 100 %</code>), <strong>Рівень 2</strong> — <strong>7 нюансів</strong>, <strong>Рівень 3</strong> — <strong>плавний повзунок</strong> (допуск <code>±15 %</code>), <strong>Рівень 4</strong> — розміщення <strong>3 інструментів одночасно</strong> на сцені. <strong>Петля (Loop)</strong> вмикається автоматично, <strong>«Тест L / R»</strong> перевіряє навушники, а після відповіді <strong>півкругла сцена</strong> й кнопки <strong>«Повний мікс» / «Соло»</strong> відкривають увесь мікс.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Навушники, безпека слуху та Іспит</h4>
        <p>Для <strong>Стереополя й панорами</strong> радимо <strong>навушники</strong> (або правильно розташовані стереомонітори). Лімітер на -14 dBFS, корекція чутливості навколо 2–4 кГц і плавні фейди захищають вуха. Після помилки допомагають <strong>Твій вибір</strong> і <strong>Шукане</strong>, <strong>Нейтральний → підсилений</strong> та легке виділення цільової доріжки. Коли відчуєш упевненість, перевір себе в <strong>Іспиті категорії</strong>.</p>
      </div>
    `,
    ur: `
      <h3>مشقیں</h3>
      <ul class="article-steps-list">
        <li><strong>فریکوئنسی کی پہچان (خالص سائن ویو):</strong> سب باس (<code>63 Hz</code>) سے Air ہائیز (<code>12 kHz</code>) تک <strong>5</strong>، <strong>8</strong> یا <strong>12 بینڈز</strong> میں متوازن سائن ٹون سنیں۔ حوالہ تازہ کرنے کے لیے <strong>«حوالہ: 1 kHz»</strong> دبائیں۔</li>
        <li><strong>پنک نوائز میں EQ بوسٹ:</strong> <strong>عام مشق</strong> میں پنک نوائز فوراً مسلسل <strong>فعال EQ بوسٹ کے ساتھ</strong> شروع ہوتا ہے (لیول 1: چوڑا <code>+10 dB / Q 1.6</code>، لیول 2: آکٹیو <code>+8.5 dB / Q 2.6</code>، لیول 3: سرجیکل <code>+7 dB / Q 4.2</code>)۔ اوپری <strong>Flat</strong> کارڈ یا <strong>«فلیٹ بائی پاس»</strong> بٹن (<code>فلیٹ: آن</code>) سے خام آواز سے موازنہ کریں۔ <strong>صرف سنیں</strong> موڈ میں پہلے مختصر <em>Flat</em> اور پھر طویل <em>EQ بوسٹ</em> چل کر خودکار جواب سامنے آتا ہے۔</li>
        <li><strong>ساؤنڈ اسٹیج اور پینوراما:</strong> مختصر ملٹی ٹریک مکس (<em>سول فنک، اکوسٹک پاپ، جاز بوسا، چیمبر پاپ</em>) سنیں اور مطلوبہ ساز کا مقام بائیں سے دائیں پہچانیں: <strong>لیول 1</strong> میں <strong>5 زونز</strong> (<code>L 100%</code> تا <code>R 100%</code>)، <strong>لیول 2</strong> میں <strong>7 باریک مقامات</strong>، <strong>لیول 3</strong> میں <strong>مسلسل سلائیڈر</strong> (<code>±15%</code> گنجائش) اور <strong>لیول 4</strong> میں ایک ساتھ <strong>3 سازوں</strong> کو اسٹیج پر رکھنا شامل ہے۔ <strong>لوپ</strong> خودکار آن رہتا ہے، <strong>«L / R ٹیسٹ»</strong> ہیڈ فون کی سمت جانچتا ہے اور جواب کے بعد <strong>نیم دائرہ اسٹیج</strong> و <strong>«مکمل مکس» / «سولو»</strong> موازنے میں مدد دیتے ہیں۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>ہیڈ فون، سماعت کا تحفظ اور امتحان</h4>
        <p><strong>ساؤنڈ اسٹیج اور پینوراما</strong> کے لیے <strong>ہیڈ فون</strong> (یا متوازن اسٹیریو مانیٹرز) استعمال کریں۔ بلٹ ان -14 dBFS حفاظتی لِمٹر اور 2–4 kHz توازن سازی کانوں کو بچاتے ہیں۔ غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong>، <strong>غیر جانبدار → بڑھایا ہوا</strong> اور ہدف ساز کی ہلکی نمایاں مدد دستیاب ہے۔ جب اعتماد آ جائے تو <strong>زمرہ امتحان</strong> میں خود کو آزمائیں۔</p>
      </div>
    `,
    ar: `
      <h3>التمارين</h3>
      <ul class="article-steps-list">
        <li><strong>التعرّف على الترددات (نغمة نقية / جيبية):</strong> استمع لنغمة جيبية متوازنة الشدة من الباس العميق (<code>63 Hz</code>) حتى بريق الهواء العالي (<code>12 kHz</code>) عبر <strong>5 نطاقات رئيسية</strong> أو <strong>8 نطاقات أوكتاف</strong> أو <strong>12 نطاقاً</strong>. انقر <strong>«مرجع: 1 kHz»</strong> في أي وقت لإعادة معايرة أذنك.</li>
        <li><strong>تعزيز EQ في الضوضاء الوردية:</strong> في <strong>التمرين الحر</strong>، تبدأ الضوضاء الوردية المتصلة فوراً <strong>مع تعزيز الـ EQ النشط</strong> (المستوى 1: EQ واسع <code>+10 dB / Q 1.6</code>، المستوى 2: EQ أوكتاف <code>+8.5 dB / Q 2.6</code>، المستوى 3: دقيق <code>+7 dB / Q 4.2</code>). بدّل بسلاسة بين الصوت المعزّز والخام في أي وقت عبر <strong>بطاقة Flat</strong> العلوية أو زر <strong>«تجاوز Flat»</strong> (<code>Flat: ON</code>). وفي وضع <strong>الاستماع فقط</strong>، يشغّل التطبيق الضوضاء المحايدة <em>Flat</em> أولاً، ثم ينتقل إلى تعزيز الـ EQ الأطول قبل كشف النطاق تلقائياً.</li>
        <li><strong>المجال الستيريو والبانوراما:</strong> استمع لتوزيعات موسيقية قصيرة متعددة المسارات (<em>سول فانك، بوب أكوستيك، جاز بوسا، تشامبر بوب</em>) وحدّد موقع الآلة المطلوبة بين اليسار واليمين: <strong>المستوى 1</strong> عبر <strong>5 مناطق</strong> (<code>L 100%</code> إلى <code>R 100%</code>)، <strong>المستوى 2</strong> عبر <strong>7 درجات دقيقة</strong>، <strong>المستوى 3</strong> عبر <strong>منزلق متدرج</strong> (هامش <code>±15%</code>)، و<strong>المستوى 4</strong> لتحديد مواقع <strong>3 آلات معاً</strong> على المسرح. يعمل <strong>التكرار (Loop)</strong> تلقائياً، ويفحص <strong>«اختبار L / R»</strong> اتجاه السماعات، وبعد الحل يتيح <strong>المسرح نصف الدائري</strong> و<strong>«الميكس الكامل» / «منفرد»</strong> مقارنة التوزيع بدقة.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>السماعات، حماية السمع والاختبار</h4>
        <p>يُنصح باستخدام <strong>سماعات الرأس</strong> (أو سماعات استوديو ستيريو متوازنة) لوحدة <strong>المشهد الستيريو والبانوراما</strong>. ويحمي أذنيك محدد أمان مدمج عند -14 dBFS وتعويض تساوي العلوّ حول 2–4 kHz وتلاشي ناعم. وبعد الخطأ، يساعدك <strong>اختيارك</strong> و<strong>المطلوب</strong> و<strong>محايد → معزَّز</strong> وإبراز التركيز اللطيف للآلة المطلوبة. وعندما تشعر بالثقة، اختبر نفسك في <strong>اختبار الفئة</strong>.</p>
      </div>
    `,
    sv: `
      <h3>Övningarna</h3>
      <ul class="article-steps-list">
        <li><strong>Känn igen frekvenser (sinuston):</strong> Hör en jämn sinuston mellan subbas (<code>63 Hz</code>) och den luftiga höjden (<code>12 kHz</code>) över <strong>5 band</strong>, <strong>8 oktavband</strong> eller <strong>12 band</strong> och placera den rätt. Med <strong>”Ref: 1 kHz”</strong> kalibrerar du örat på nytt när du vill.</li>
        <li><strong>EQ-höjning i rosa brus:</strong> I den <strong>fria träningen</strong> startar det rosa bruset direkt med den sökta EQ-höjningen på (nivå 1: bred EQ <code>+10 dB / Q 1,6</code>, nivå 2: oktav-EQ <code>+8,5 dB / Q 2,6</code>, nivå 3: kirurgisk <code>+7 dB / Q 4,2</code>). Med det övre kortet <strong>Neutralt</strong> eller knappen <strong>”Lyssna neutralt”</strong> växlar du när som helst till neutralt brus. I läget <strong>Bara lyssna</strong> spelar appen först kort <em>neutralt brus</em>, sedan längre <em>EQ-höjningen</em>, och visar bandet automatiskt efter en kort tankepaus.</li>
        <li><strong>Stereobild och panorama:</strong> Hör korta bandarrangemang med flera spår (t.ex. <em>soulfunk, akustisk pop, jazzbossa, kammarpop</em>) och ringa in det sökta instrumentet mellan vänster och höger: <strong>nivå 1</strong> frågar efter <strong>5 zoner</strong> (<code>V 100 %</code> till <code>H 100 %</code>), <strong>nivå 2</strong> förfinar till <strong>7 nyanser</strong>, <strong>nivå 3</strong> har ett <strong>steglöst reglage</strong> (<code>±15 %</code> tolerans) och på <strong>nivå 4</strong> placerar du <strong>3 instrument samtidigt</strong> på scenen. <strong>Slingan</strong> är på automatiskt. Med <strong>”V/H-test”</strong> kontrollerar du hörlurarnas sidor, och efter lösningen visar <strong>halvcirkelscenen</strong> och lägena för <strong>hela mixen och solo</strong> alltihop.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hörlurar, hörselskydd &amp; prov</h4>
        <p>För <strong>Stereobild och panorama</strong> rekommenderas slutna eller öppna <strong>hörlurar</strong> (eller väl placerade studiomonitorer). En skyddslimiter på -14 dBFS, utjämnad ljudstyrka runt 2–4 kHz och mjuka övergångar förhindrar tröttande toppar. Efter ett fel hjälper <strong>Ditt val</strong> och <strong>Rätt svar</strong>, <strong>neutralt → höjt</strong> och i stereobilden (när hjälpen är på) en mjuk <strong>framhävning</strong> av det sökta instrumentet. När du är säker testar du dig i <strong>kategoriprovet</strong>.</p>
      </div>
    `,
    el: `
      <h3>Οι ασκήσεις</h3>
      <ul class="article-steps-list">
        <li><strong>Αναγνώριση συχνότητας (ημίτονο):</strong> Άκου έναν ημιτονοειδή ήχο με εξισωμένη ένταση, από υπομπάσα (<code>63 Hz</code>) ως τον αέρα στα ψηλά (<code>12 kHz</code>), με <strong>5 κύριες ζώνες</strong>, <strong>8 ζώνες οκτάβας</strong> ή <strong>12 ζώνες</strong>. Το <strong>«Αναφ.: 1 kHz»</strong> ρυθμίζει ξανά το αυτί σου όποτε θέλεις.</li>
        <li><strong>EQ σε ροζ θόρυβο:</strong> Στην <strong>ελεύθερη εξάσκηση</strong> ο ροζ θόρυβος ξεκινά αμέσως <strong>με ενεργή ενίσχυση EQ</strong> (επίπεδο 1: φαρδύ EQ <code>+10 dB / Q 1,6</code>, επίπεδο 2: EQ οκτάβας <code>+8,5 dB / Q 2,6</code>, επίπεδο 3: χειρουργικό <code>+7 dB / Q 4,2</code>). Με την κάρτα <strong>Ουδέτερο</strong> επάνω ή το κουμπί <strong>«Άκου ουδέτερο»</strong> αλλάζεις ομαλά ανάμεσα σε ενισχυμένο και ουδέτερο ήχο. Στο <strong>Μόνο ακρόαση</strong> η εφαρμογή παίζει πρώτα ουδέτερο θόρυβο, μετά για περισσότερο την <em>ενίσχυση EQ</em> και ύστερα αποκαλύπτει αυτόματα τη ζώνη.</li>
        <li><strong>Ηχητικός χώρος και πανόραμα:</strong> Άκου σύντομα γκρουβ μπάντας με πολλά κανάλια (<em>soul-funk, ακουστική ποπ, jazz bossa, chamber pop</em>) και βρες πού βρίσκεται το όργανο-στόχος από αριστερά ως δεξιά: Το <strong>επίπεδο 1</strong> έχει <strong>5 ζώνες</strong> (από <code>L 100 %</code> ως <code>R 100 %</code>), το <strong>επίπεδο 2</strong> <strong>7 λεπτές θέσεις</strong>, το <strong>επίπεδο 3</strong> ένα <strong>συνεχές ρυθμιστικό πανοράματος</strong> (ανοχή <code>±15 %</code>) και στο <strong>επίπεδο 4</strong> τοποθετείς <strong>3 όργανα μαζί</strong> στη σκηνή. Η <strong>Συνεχής επανάληψη</strong> ανοίγει αυτόματα, η <strong>«Δοκιμή L / R»</strong> ελέγχει τα ακουστικά και μετά τη λύση βλέπεις τη <strong>σκηνή σε ημικύκλιο</strong> και ακούς <strong>όλη τη μίξη</strong> ή <strong>«Σόλο»</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ακουστικά, προστασία ακοής και εξέταση</h4>
        <p>Για το <strong>Ηχητικός χώρος και πανόραμα</strong> φόρεσε <strong>ακουστικά</strong> (ή χρησιμοποίησε καλά τοποθετημένα στερεοφωνικά ηχεία). Ένας περιοριστής ασφαλείας στα -14 dBFS, εξισορρόπηση έντασης γύρω στα 2–4 kHz και ομαλές αυξομειώσεις προστατεύουν τα αυτιά σου. Μετά από λάθος βοηθούν η <strong>Επιλογή σου</strong> και ο <strong>Στόχος</strong>, το <strong>Ουδέτερο → ενισχυμένο</strong> και μια προαιρετική, απαλή <strong>ανάδειξη</strong> του οργάνου-στόχου. Όταν νιώθεις σιγουριά, δοκίμασε την <strong>εξέταση κατηγορίας</strong>.</p>
      </div>
    `
  })
});
