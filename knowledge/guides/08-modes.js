// Lauscher • Wissen – guides/08-modes
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "modes", {
  tagClass: "tag-peach",
  tag: text({
    "de": "Anleitung • Tonleitern & Modi",
    "en": "How It Works • Scales & Modes",
    "fr": "Mode d’emploi • Gammes & Modes",
    "es": "Instrucciones • Escalas & modos",
    "it": "Istruzioni • Scale & modi",
    "nl": "Hoe het werkt • Toonladders & modi",
    "da": "Vejledning • Skalaer og kirketonearter",
    "no": "Veiledning • Skalaer og modi",
    "pl": "Instrukcja • Skale i tryby",
    "cs": "Návod • Stupnice a mody",
    "tr": "Rehber • Diziler & Modlar",
    "uk": "Як це працює • Лади й гами",
    "ur": "طریقہ کار • اسکیلز اور موڈز",
    "ar": "كيف يعمل • السلالم والأنماط",
    sv: "Guide • Skalor & modus",
    el: "Οδηγός • Κλίμακες και τρόποι",
    fi: "Näin se toimii: Asteikot ja moodit",
    pt: "Como funciona • Escalas e modos",
    ja: "仕組み • 音階とモード",
    ko: "안내 • 음계와 선법",
    hu: "Útmutató • Skálák és móduszok"
  }),
  title: text({
    "de": "So funktioniert das Training für Tonleitern & Modi",
    "en": "How Scales & Modes Training Works",
    "fr": "Comment fonctionne l’entraînement aux gammes & modes",
    "es": "Cómo funciona el entrenamiento de escalas & modos",
    "it": "Come funziona l’allenamento su scale & modi",
    "nl": "Zo werkt de training voor toonladders & modi",
    "da": "Sådan fungerer træningen for skalaer og kirketonearter",
    "no": "Slik fungerer treningen for skalaer og modi",
    "pl": "Jak działa trening skal i trybów",
    "cs": "Jak funguje trénink stupnic a modů",
    "tr": "Dizi & mod çalışması nasıl işler?",
    "uk": "Як працює тренування ладів і гам",
    "ur": "اسکیلز اور موڈز کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب السلالم والأنماط",
    sv: "Så fungerar skal- & modusträningen",
    el: "Πώς λειτουργεί η εξάσκηση στις κλίμακες και τους τρόπους",
    fi: "Näin asteikko- ja moodiharjoitus toimii",
    pt: "Como funciona o treino de escalas e modos",
    ja: "音階とモードの練習の仕組み",
    ko: "음계와 선법 연습은 이렇게 해요",
    hu: "Így működik a skálák és móduszok gyakorlata"
  }),
  lead: text({
    "de": "Statt trockener Intervall-Tabellen hörst du jede Kirchentonart in ihrer echten Klangfarbe – über denselben Grundton oder transponiert, auf Wunsch mit zuschaltbarer Grundton-Streicherfläche.",
    "en": "Skip dry fingerboard memorization: hear every church mode in live musical color — anchored over one root or transposed across keys, with an optional sustained strings root pad underneath.",
    "fr": "Oublie la mémorisation abstraite : écoute chaque mode en pleine couleur musicale — sur une même fondamentale ou transposé dans d’autres tonalités, avec une nappe de cordes sur la fondamentale activable.",
    "es": "Olvida la memorización abstracta: escucha cada modo con todo su color musical, sobre una misma fundamental o transpuesto a otras tonalidades, con un colchón de cuerdas en la fundamental que puedes activar.",
    "it": "Dimentica la memorizzazione astratta: ascolta ogni modo in tutto il suo colore musicale — sulla stessa fondamentale o trasposto in altre tonalità — con un tappeto d’archi sulla fondamentale attivabile a piacere.",
    "nl": "Sla het droge stampen van grepen op de toets over: hoor elke kerktoonladder in levendige muzikale kleur — verankerd op één grondtoon of getransponeerd naar andere toonsoorten, optioneel met een aangehouden strijkersklank op de grondtoon eronder.",
    "da": "I stedet for tørre intervaltabeller hører du hver kirketoneart i sin ægte klangfarve – over samme grundtone eller transponeret, valgfrit med indkoblingsbar grundtone-strygerklang.",
    "no": "I stedet for tørre intervalltabeller hører du hver kirketoneart i sin ekte klangfarge – over samme grunntone eller transponert, valgfritt med innkoblingsbar grunntone-strykerflate.",
    "pl": "Zapomnij o mechanicznym wkuwaniu schematów: usłysz każdą skalę modalną po jej żywej barwie — od jednego wspólnego dźwięku bazowego lub w transpozycjach, z opcją stałej smyczkowej plamy podstawy.",
    "cs": "Místo suchých tabulek intervalů slyšíš každý církevní modus v jeho skutečné barvě – nad stejným základním tónem nebo transponovaně, na přání se zapínatelným smyčcovým podkladem na základním tónu.",
    "tr": "Soyut ezberi unut: her modu tüm müzikal rengiyle — aynı kök ses üzerinde ya da başka tonlara transpoze edilmiş olarak — isteğe bağlı yaylı kök ses demi eşliğinde dinle.",
    "uk": "Забудь сухе зубріння: почуй кожен лад у живій музичній барві — від однієї спільної ноти чи в транспозиціях, з опцією підкласти суцільну струнну педаль основного тону.",
    "ur": "خشک رٹّا بھول جائیں: ہر موڈ کو جیتے جاگتے رنگ میں سنیں — ایک جڑ پر یا بدلتی کلیدوں پر، اختیاری مسلسل اسٹرنگز بنیادی سُر کے پیڈ کے ساتھ۔",
    "ar": "تجاوز الحفظ الجاف لأشكال الأصابع: اسمع كل نمط كنسي بلونه الموسيقي الحيّ — مرتكزاً على أساس واحد أو منقولاً عبر السلالم، مع وسادة وتريات اختيارية ممتدة في الأسفل.",
    sv: "Slipp torrt pluggande av fingersättningar: hör varje kyrkotonart i levande klangfärg, förankrad på en och samma grundton eller transponerad mellan tonarter, och om du vill med en liggande grundtonsmatta av stråkar under.",
    el: "Χωρίς ξερή αποστήθιση δακτυλισμών: ακούς κάθε τρόπο με ζωντανό μουσικό χρώμα, πάνω από μία θεμέλιο ή σε διαφορετικές τονικότητες, και αν θέλεις με ένα κρατημένο χαλί εγχόρδων από κάτω.",
    fi: "Älä pänttää otteita ulkoa: kuule jokainen moodi elävänä sointivärinä – saman perussävelen päällä tai eri sävellajeihin siirrettynä, halutessasi pitkän jousimaton kannattelemana.",
    pt: "Nada de decorar digitações a seco: ouça cada modo grego com sua cor musical viva, sobre uma tônica fixa ou em tonalidades variadas, com uma base de cordas contínua opcional por baixo.",
    ja: "指板の形を丸暗記するのではなく、教会旋法の色合いを音で感じます。1つの主音の上でも、いろいろな調でも練習でき、必要ならストリングスの主音パッドを下に敷けます。",
    ko: "메마른 음정 표 대신 교회선법마다 진짜 색깔을 들어요. 같은 으뜸음 위에서 또는 으뜸음을 옮겨서 듣고, 원하면 으뜸음을 현악기 지속음으로 켤 수 있어요.",
    hu: "Száraz hangköztáblázatok helyett minden modális hangsort a valódi színében hallasz – ugyanarról az alaphangról vagy transzponálva, kívánságra bekapcsolható, vonósokon kitartott alaphanggal."
  }),
  sections: html({
    de: `
      <h3>Die Übungen im Überblick</h3>
      <ul class="article-steps-list">
        <li><strong>Modus / Tonleiter erkennen:</strong> Nach der neutralen <strong>Anker-Quinte</strong> (Grundton + Quinte ohne Terz) erklingt die 8-tönige Tonleiter aufwärts: Stufe 1 prüft die 4 Grund-Modi (<code>Ionisch, Äolisch, Dorisch, Mixolydisch</code>), Stufe 2 alle 7 Kirchentonarten in <code>C</code> und Stufe 3 alle 7 mit wechselndem Grundton.</li>
        <li><strong>Charakterton &amp; Klangfarbe:</strong> Nach der Anker-Quinte fokussiert eine kurze Wendung den Charakterton (<code>♯4</code> Lydisch, <code>♭7</code> Mixolydisch, <code>♮6</code> Dorisch, <code>♭2</code> Phrygisch oder den Leitton <code>♯7</code> in <strong>Harmonisch Moll</strong>) – getrennt in Stufe 1 (Dur-Modi), Stufe 2 (Moll-Modi) und Stufe 3 (Alle 7 + Harmonisch Moll auf freien Grundtönen).</li>
        <li><strong>Modale Kadenzen &amp; Akkordpendel:</strong> Pendel-Akkorde (z. B. <code>i – IV</code> Dorisch, <code>I – ♭VII</code> Mixolydisch, <code>I – II</code> Lydisch, <code>i – ♭II</code> Phrygisch) erst über 4 Standard-Akkordpendel in <code>C</code> (Stufe 1) und dann als alle 6 modalen Akkordpendel transponiert (Stufe 2). Ein Akkordpendel sind zwei oder drei Akkorde, die sich immer wieder abwechseln, so wird die Farbe des Modus hörbar.</li>
        <li><strong>Tonleitern &amp; Modi spielen:</strong> Spiele die angezeigte Tonleiter Schritt für Schritt aufwärts, auf deinem Keyboard oder auf der Bildschirm-Klaviatur. Nach Dur und Moll kommen die Kirchentonarten, danach harmonisch und melodisch Moll und die Pentatonik.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Grundton-Fläche, Anker-Quinte &amp; Vergleichen</h4>
        <p>Vergleiche Modi anfangs parallel vom <strong>selben Grundton</strong> (z. B. <strong>C-Ionisch</strong> vs. <strong>C-Mixolydisch</strong>). Über den Button <strong>„Grundton-Fläche: An/Aus“</strong> unterlegst du jede Aufgabe mit einer durchgehenden Streicher-Fläche; ein Tipp auf <strong>„Anker-Quinte“</strong> (oder die linke Karte) ruft den neutralen Quintrahmen auf, und nach einem Irrtum hörst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Modi über demselben Grundton. Auch <strong>Loop</strong>, <strong>Nur hören</strong> und die <strong>Kategorie-Prüfung</strong> stehen bereit.</p>
      </div>
    `,
    en: `
      <h3>The Exercises at a Glance</h3>
      <ul class="article-steps-list">
        <li><strong>Mode / Scale Recognition:</strong> A neutral <strong>Anchor Fifth</strong> rings out first (root + 5th, intentionally without a 3rd), followed by the ascending 8-note scale: Level 1 teaches 4 core modes (<code>Ionian, Aeolian, Dorian, Mixolydian</code>), Level 2 covers all 7 in <code>C</code>, and Level 3 rotates root pitches.</li>
        <li><strong>Characteristic Note &amp; Color:</strong> After the anchor fifth, a melodic turn highlights each mode’s signature tone (<code>♯4</code> Lydian, <code>♭7</code> Mixolydian, <code>♮6</code> Dorian, <code>♭2</code> Phrygian, or leading <code>♯7</code> in <strong>Harmonic Minor</strong>) across Major modes (Level 1), Minor modes (Level 2), and All 7 + Harmonic Minor on random roots (Level 3).</li>
        <li><strong>Modal Cadences &amp; Chord Loops:</strong> Hear signature modal loops (e.g. <code>i – IV</code> Dorian, <code>I – ♭VII</code> Mixolydian, <code>I – II</code> Lydian, <code>i – ♭II</code> Phrygian) — starting with 4 standard chord loops in <code>C</code> (Level 1) up to all 6 transposed modal chord loops (Level 2). A chord loop is two or three chords alternating again and again, revealing the color of the mode.</li>
        <li><strong>Play Scales &amp; Modes:</strong> Play the scale shown step by step upward, on your keyboard or on the on-screen keyboard. Major and minor come first, then the church modes, then harmonic and melodic minor and the pentatonic scales.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Root Pad, Anchor Fifth &amp; Comparing</h4>
        <p>Think parallel, not relative: compare modes starting on the <strong>same root</strong> (e.g., <strong>C Ionian</strong> vs. <strong>C Mixolydian</strong>). Toggle <strong>“Root Pad: On/Off”</strong> at the top of the stage to sustain a warm strings drone under any task; tap <strong>“Anchor Fifth”</strong> (or the left card) anytime, and after a miss use <strong>Your pick</strong> and <strong>Target</strong> to hear both modes over that exact root. <strong>Loop</strong>, <strong>Listen Only</strong>, and the <strong>Category Exam</strong> are ready too.</p>
      </div>
    `,
    fr: `
      <h3>Les exercices en un coup d’œil</h3>
      <ul class="article-steps-list">
        <li><strong>Reconnaître un mode / une gamme :</strong> Une <strong>Quinte d’ancrage</strong> neutre résonne d’abord (sans tierce), suivie de la gamme ascendante de 8 notes : 4 modes de base au Niveau 1 (<code>Ionien, Éolien, Dorien, Mixolydien</code>), les 7 en <code>Do</code> au Niveau 2, et les 7 transposés au Niveau 3.</li>
        <li><strong>Note caractéristique &amp; Couleur :</strong> Après la quinte d’ancrage, une brève tournure isole le degré signature (<code>♯4</code> Lydien, <code>♭7</code> Mixolydien, <code>♮6</code> Dorien, <code>♭2</code> Phrygien ou sensible <code>♯7</code> du <strong>Mineur harmonique</strong>) — séparé en modes majeurs (Niveau 1), mineurs (Niveau 2) et Tous + Mineur harmonique sur fondamentales variées (Niveau 3).</li>
        <li><strong>Cadences &amp; boucles d’accords modales :</strong> Enchaînements caractéristiques à deux ou trois accords (<code>i – IV</code> Dorien, <code>I – ♭VII</code> Mixolydien, <code>I – II</code> Lydien, <code>i – ♭II</code> Phrygien) : 4 boucles standard en <code>Do</code> (Niveau 1), puis les 6 boucles modales transposées (Niveau 2). Une boucle d’accords, ce sont deux ou trois accords qui alternent encore et encore et font entendre la couleur du mode.</li>
        <li><strong>Jouer gammes &amp; modes :</strong> Joue la gamme affichée pas à pas vers l’aigu, sur ton clavier ou sur le clavier à l’écran. Après le majeur et le mineur viennent les modes anciens, puis les mineurs harmonique et mélodique et les gammes pentatoniques.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Nappe de fondamentale, Quinte d’ancrage &amp; comparaison</h4>
        <p>Pense parallèle plutôt que relatif : compare chaque mode sur la <strong>même fondamentale</strong>. Le bouton <strong>« Nappe de fondamentale : oui/non »</strong> ajoute une nappe de cordes continue sous le mode ; touche <strong>« Quinte d’ancrage »</strong> (ou la carte de gauche) à tout moment, et compare les deux couleurs après une erreur avec <strong>Ton choix</strong> et <strong>Recherché</strong>. <strong>Boucle</strong>, <strong>Écoute seule</strong> et l’<strong>Examen</strong> sont inclus.</p>
      </div>
    `,
    es: `
      <h3>Los ejercicios de un vistazo</h3>
      <ul class="article-steps-list">
        <li><strong>Reconocer un modo / una escala:</strong> Primero suena una <strong>quinta de anclaje</strong> neutra (sin tercera), seguida de la escala ascendente de 8 notas: 4 modos básicos en el nivel 1 (<code>jónico, eólico, dórico, mixolidio</code>), los 7 en <code>Do</code> en el nivel 2 y los 7 transpuestos en el nivel 3.</li>
        <li><strong>Nota característica &amp; color:</strong> Tras la quinta de anclaje, un breve giro aísla el grado distintivo (<code>♯4</code> lidio, <code>♭7</code> mixolidio, <code>♮6</code> dórico, <code>♭2</code> frigio o la sensible <code>♯7</code> de la <strong>menor armónica</strong>), separado en modos mayores (nivel 1), menores (nivel 2) y todos + menor armónica sobre fundamentales variadas (nivel 3).</li>
        <li><strong>Cadencias modales &amp; bucles de acordes:</strong> Encadenamientos característicos de dos o tres acordes (<code>i – IV</code> dórico, <code>I – ♭VII</code> mixolidio, <code>I – II</code> lidio, <code>i – ♭II</code> frigio): 4 bucles estándar en <code>Do</code> (nivel 1) y luego los 6 bucles modales transpuestos (nivel 2). Un bucle de acordes son dos o tres acordes que se alternan una y otra vez y hacen audible el color del modo.</li>
        <li><strong>Tocar escalas y modos:</strong> Toca la escala indicada paso a paso hacia arriba, en tu teclado o en el teclado en pantalla. Después de mayor y menor llegan los modos, y luego las menores armónica y melódica y las pentatónicas.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Colchón de fundamental, quinta de anclaje &amp; comparación</h4>
        <p>Piensa en paralelo y no en relativo: compara cada modo sobre la <strong>misma fundamental</strong>. El botón <strong>«Colchón de fundamental: sí/no»</strong> añade un colchón de cuerdas continuo bajo el modo; toca <strong>«Quinta de anclaje»</strong> (o la tarjeta de la izquierda) en cualquier momento y compara los dos colores tras un error con <strong>Tu elección</strong> y <strong>Buscado</strong>. <strong>Bucle</strong>, <strong>Solo escucha</strong> y el <strong>Examen</strong> están incluidos.</p>
      </div>
    `,
    it: `
      <h3>Gli esercizi in breve</h3>
      <ul class="article-steps-list">
        <li><strong>Riconoscere un modo / una scala:</strong> Prima suona una <strong>quinta di ancoraggio</strong> neutra (senza terza), seguita dalla scala ascendente di 8 note: 4 modi di base al livello 1 (<code>ionico, eolio, dorico, misolidio</code>), tutti e 7 su <code>Do</code> al livello 2 e tutti e 7 trasposti al livello 3.</li>
        <li><strong>Nota caratteristica &amp; colore:</strong> Dopo la quinta di ancoraggio, un breve giro isola il grado distintivo (<code>♯4</code> lidio, <code>♭7</code> misolidio, <code>♮6</code> dorico, <code>♭2</code> frigio oppure la sensibile <code>♯7</code> della <strong>minore armonica</strong>), suddiviso in modi maggiori (livello 1), minori (livello 2) e tutti + minore armonica su fondamentali variate (livello 3).</li>
        <li><strong>Cadenze modali &amp; loop di accordi:</strong> Concatenazioni caratteristiche di due o tre accordi (<code>i – IV</code> dorico, <code>I – ♭VII</code> misolidio, <code>I – II</code> lidio, <code>i – ♭II</code> frigio): 4 loop standard in <code>Do</code> (livello 1) e poi tutti e 6 i loop modali trasposti (livello 2). Un loop di accordi è formato da due o tre accordi che si alternano continuamente rendendo subito udibile il colore del modo.</li>
        <li><strong>Suonare scale e modi:</strong> Suona la scala indicata passo dopo passo verso l’alto, sulla tua tastiera o su quella dello schermo. Dopo maggiore e minore arrivano i modi, poi le minori armonica e melodica e le pentatoniche.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Tappeto di fondamentale, quinta di ancoraggio &amp; confronto</h4>
        <p>Ragiona in parallelo e non in relativo: confronta ogni modo sulla <strong>stessa fondamentale</strong>. Il pulsante <strong>«Tappeto di fondamentale: sì/no»</strong> aggiunge un tappeto d’archi continuo sotto il modo; tocca <strong>«Quinta di ancoraggio»</strong> (o la scheda a sinistra) in qualsiasi momento e confronta i due colori dopo un errore con <strong>La tua scelta</strong> e <strong>Cercato</strong>. <strong>Loop</strong>, <strong>Solo ascolto</strong> e l’<strong>Esame</strong> sono inclusi.</p>
      </div>
    `,
    nl: `
      <h3>De oefeningen in vogelvlucht</h3>
      <ul class="article-steps-list">
        <li><strong>Modus / toonladder herkennen:</strong> Eerst klinkt een neutrale <strong>ankerkwint</strong> (grondtoon + kwint, bewust zonder terts), gevolgd door de stijgende 8-tonige toonladder: Niveau 1 behandelt 4 basismodi (<code>Ionian, Aeolian, Dorian, Mixolydian</code>), Niveau 2 behandelt alle 7 in <code>C</code>, en Niveau 3 wisselt van grondtoon.</li>
        <li><strong>Karaktertoon &amp; klankkleur:</strong> Na de ankerkwint benadrukt een korte melodische wending de kenmerkende toon van elke modus (<code>♯4</code> lydisch, <code>♭7</code> mixolydisch, <code>♮6</code> dorisch, <code>♭2</code> frygisch, of de leidtoon <code>♯7</code> in <strong>harmonisch mineur</strong>) — verdeeld over majeurmodi (Niveau 1), mineurmodi (Niveau 2) en alle 7 + harmonisch mineur op willekeurige grondtonen (Niveau 3).</li>
        <li><strong>Modale cadensen &amp; akkoordpendels:</strong> Hoor kenmerkende modale lussen van twee of drie akkoorden (<code>i – IV</code> dorisch, <code>I – ♭VII</code> mixolydisch, <code>I – II</code> lydisch, <code>i – ♭II</code> frygisch) — beginnend met 4 standaard akkoordpendels in <code>C</code> (Niveau 1) tot alle 6 getransponeerde modale akkoordpendels (Niveau 2). Een akkoordpendel bestaat uit twee of drie akkoorden die elkaar steeds afwisselen, waardoor de kleur van de modus hoorbaar wordt.</li>
        <li><strong>Toonladders &amp; modi spelen:</strong> Speel de getoonde toonladder stap voor stap omhoog, op je eigen keyboard of op het klavier op het scherm. Majeur en mineur komen eerst, daarna de kerktoonladders, en vervolgens harmonisch en melodisch mineur en de pentatonische toonladders.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Grondtoonklank, ankerkwint &amp; vergelijken</h4>
        <p>Denk parallel, niet relatief: vergelijk modi vanaf <strong>dezelfde grondtoon</strong> (bijv. <strong>C-ionisch</strong> vs. <strong>C-mixolydisch</strong>). Schakel bovenaan <strong>“Grondtoonklank: Aan/Uit”</strong> in om onder elke opdracht een warme strijkersklank te laten doorklinken; tik op elk moment op <strong>“Ankerkwint”</strong> (of de linker kaart), en gebruik na een fout <strong>Jouw keuze</strong> en <strong>Gezocht</strong> om beide modi over precies die grondtoon te horen. <strong>Loop</strong>, <strong>Alleen luisteren</strong> en het <strong>Categorie-examen</strong> staan ook klaar.</p>
      </div>
    `,
    da: `
      <h3>Øvelserne i oversigt</h3>
      <ul class="article-steps-list">
        <li><strong>Genkend kirketoneart / skala:</strong> Efter den neutrale <strong>ankerkvinten</strong> (grundtone + kvint uden terts) klinger den 8-toners skalaen opad: Niveau 1 prøver de 4 grundformer (<code>Jonisk, Æolisk, Dorisk, Mixolydisk</code>), niveau 2 alle de 7 kirketonearter i <code>C</code> og niveau 3 alle 7 med vekslende grundtone.</li>
        <li><strong>Karaktertone og klangfarve:</strong> Efter ankerkvinten fokuserer en kort vending på karaktertonen (<code>♯4</code> lydisk, <code>♭7</code> mixolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledetonen <code>♯7</code> i <strong>harmonisk mol</strong>) – delt ind i niveau 1 (dur-kirketonearter), niveau 2 (mol-kirketonearter) og niveau 3 (alle 7 + harmonisk mol på frie grundtoner).</li>
        <li><strong>Modale kadencer og akkordpendler:</strong> Pendelakkorder (f.eks. <code>i – IV</code> dorisk, <code>I – ♭VII</code> mixolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk) først over 4 standard akkordpendler i <code>C</code> (niveau 1) og derefter som alle 6 modale akkordpendler transponeret (niveau 2). En akkordpendel er to eller tre akkorder som veksler om og om igen, så farven til modus bliver hørbar.</li>
        <li><strong>Spil skalaer og kirketonearter:</strong> Spil den viste skala trin for trin opad, på dit keyboard eller på skærmklaviaturet. Efter dur og mol kommer kirketonearterne, derefter harmonisk og melodisk mol og pentatonik.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Bordun, ankerkvint og sammenligning</h4>
        <p>Sammenlign kirketonearter i starten parallelt fra <strong>samme grundtone</strong> (f.eks. <strong>C-jonisk</strong> mod <strong>C-mixolydisk</strong>). Med knappen <strong>»Bordun: Til/Fra«</strong> lægger du en gennemgående strygerklang under hver opgave; et tryk på <strong>»Ankerkvint«</strong> (eller det venstre kort) henter frem den neutrale kvintramme, og efter en fejl hører du med <strong>Dit valg</strong> og <strong>Facit</strong> begge kirketonearter over den samme grundtone. Også <strong>Løkke</strong>, <strong>Lyt kun</strong> og <strong>kategoriprøven</strong> står klare.</p>
      </div>
    `,
    no: `
      <h3>Øvelsene i oversikt</h3>
      <ul class="article-steps-list">
        <li><strong>Gjenkjenne modus / skala:</strong> Etter den nøytrale <strong>ankerkvinten</strong> (grunntone + kvint uten ters) klinger den 8-toners skalaen oppover: Nivå 1 prøver de 4 grunnmodiene (<code>Jonisk, Eolisk, Dorisk, Miksolydisk</code>), nivå 2 alle de 7 kirketoneartene i <code>C</code> og nivå 3 alle 7 med vekslende grunntone.</li>
        <li><strong>Karaktertone og klangfarge:</strong> Etter ankerkvinten fokuserer en kort vending på karaktertonen (<code>♯4</code> lydisk, <code>♭7</code> miksolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledetonen <code>♯7</code> i <strong>harmonisk moll</strong>) – delt inn i nivå 1 (dur-modi), nivå 2 (moll-modi) og nivå 3 (alle 7 + harmonisk moll på frie grunntoner).</li>
        <li><strong>Modale kadenser og akkordpendler:</strong> Pendelakkorder (f.eks. <code>i – IV</code> dorisk, <code>I – ♭VII</code> miksolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk) først over 4 standard akkordpendler i <code>C</code> (nivå 1) og deretter som alle 6 modale akkordpendler transponert (nivå 2). En akkordpendel er to eller tre akkorder som veksler om og om igjen, slik at fargen til moduset blir hørbar.</li>
        <li><strong>Spille skalaer og modi:</strong> Spill den viste skalaen trinn for trinn oppover, på keyboardet ditt eller på skjermklaviaturet. Etter dur og moll kommer kirketoneartene, deretter harmonisk og melodisk moll og pentatonikk.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Grunntoneflate, ankerkvint og sammenligning</h4>
        <p>Sammenlign modi i starten parallelt fra <strong>samme grunntone</strong> (f.eks. <strong>C-jonisk</strong> mot <strong>C-miksolydisk</strong>). Med knappen <strong>«Grunntoneflate: På/Av»</strong> legger du en gjennomgående strykerflate under hver oppgave; et trykk på <strong>«Ankerkvint»</strong> (eller det venstre kortet) henter frem den nøytrale kvintrammen, og etter en feil hører du med <strong>Ditt valg</strong> og <strong>Fasit</strong> begge modiene over den samme grunntonen. Også <strong>Sløyfe</strong>, <strong>Bare lytt</strong> og <strong>kategoriprøven</strong> står klare.</p>
      </div>
    `,
    pl: `
      <h3>Ćwiczenia w skrócie</h3>
      <ul class="article-steps-list">
        <li><strong>Rozpoznaj tryb / skalę:</strong> Najpierw brzmi neutralna <strong>Kwinta oparcia</strong> (bez tercji), a po niej 8-nutowa skala w górę: Poziom 1 to 4 podstawowe barwy (<code>Joński, Eolski, Dorycki, Miksolidyjski</code>), Poziom 2 obejmuje wszystkie 7 w <code>C</code>, a Poziom 3 zmienia dźwięki bazowe.</li>
        <li><strong>Dźwięk charakterystyczny i barwa:</strong> Po kwincie oparcia krótki motyw akcentuje stopień tworzący charakter trybu (<code>♯4</code> lidyjski, <code>♭7</code> miksolidyjski, <code>♮6</code> dorycki, <code>♭2</code> frygijski lub dźwięk prowadzący <code>♯7</code> w <strong>Mol harmoniczny</strong>) — w podziale na tryby durowe (Poziom 1), molowe (Poziom 2) oraz Wszystkie + Mol harmoniczny od różnych podstaw (Poziom 3).</li>
        <li><strong>Kadencje i progresje modalne:</strong> Wahadła z dwóch lub trzech akordów (<code>i – IV</code> dorycka, <code>I – ♭VII</code> miksolidyjska, <code>I – II</code> lidyjska, <code>i – ♭II</code> frygijska): najpierw 4 standardy w <code>C</code> (Poziom 1), potem wszystkie 6 transponowanych progresji (Poziom 2).</li>
        <li><strong>Graj gamy i skale:</strong> Zagraj podaną gamę krok po kroku w górę, na swojej klawiaturze lub na klawiaturze ekranowej. Po dur i moll przychodzą skale modalne, potem moll harmoniczna i melodyczna oraz pentatonika.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Plama podstawy, Kwinta oparcia i porównywanie</h4>
        <p>Porównuj tryby równolegle od <strong>tej samej podstawy</strong> (np. <strong>C joński</strong> vs <strong>C miksolidyjski</strong>). Przycisk <strong>„Plama podstawy: wł./wył.”</strong> podkłada ciągły smyczkowy burdon pod każde zadanie; kliknięcie <strong>„Kwinty oparcia”</strong> (lub lewej karty) przywołuje neutralną ramę, a po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba tryby na tym samym dźwięku. Dostępne są też <strong>Pętla</strong>, <strong>Tylko słuchaj</strong> i <strong>Egzamin kategorii</strong>.</p>
      </div>
    `,
    cs: `
      <h3>Přehled cvičení</h3>
      <ul class="article-steps-list">
        <li><strong>Poznávání modu / stupnice:</strong> Po neutrální <strong>opěrné kvintě</strong> (základní tón + kvinta bez tercie) zazní stupnice vzestupně přes celou oktávu: úroveň 1 prověří 4 základní mody (<code>jónský, aiolský, dórský, mixolydický</code>), úroveň 2 všech 7 církevních modů od <code>C</code> a úroveň 3 všech 7 s proměnlivým základním tónem.</li>
        <li><strong>Charakteristický tón a barva:</strong> Po opěrné kvintě zaměří krátký obrat pozornost na charakteristický tón (<code>♯4</code> lydický, <code>♭7</code> mixolydický, <code>♮6</code> dórský, <code>♭2</code> frygický nebo citlivý tón <code>♯7</code> v <strong>harmonické moll</strong>) – rozděleno na úroveň 1 (durové mody), úroveň 2 (mollové mody) a úroveň 3 (všech 7 + harmonická moll na volných základních tónech).</li>
        <li><strong>Modální kadence a akordové smyčky:</strong> Smyčky (např. <code>i – IV</code> dórský, <code>I – ♭VII</code> mixolydický, <code>I – II</code> lydický, <code>i – ♭II</code> frygický) nejdřív jako 4 standardní akordové smyčky od <code>C</code> (úroveň 1) a potom všech 6 modálních smyček transponovaně (úroveň 2). Akordová smyčka jsou tu dva nebo tři akordy, které se pořád střídají, takže barva modu je dobře slyšet.</li>
        <li><strong>Hraní stupnic a modů:</strong> Zahraj zobrazenou stupnici krok za krokem nahoru, na svých klávesách nebo na klaviatuře na obrazovce. Po dur a moll přijdou církevní mody, potom harmonická a melodická moll a pentatonika.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Držený základní tón, opěrná kvinta a porovnávání</h4>
        <p>Mody porovnávej ze začátku od <strong>stejného základního tónu</strong> (např. <strong>C jónská</strong> vs. <strong>C mixolydická</strong>). Tlačítkem <strong>„Držený základní tón: zapnuto/vypnuto“</strong> podložíš každou úlohu souvislým smyčcovým podkladem; klepnutí na <strong>„Kvinta jako opora“</strong> (nebo na levou kartu) zahraje neutrální kvintový rámec a po omylu uslyšíš přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> oba mody nad stejným základním tónem. K dispozici jsou i <strong>Smyčka</strong>, <strong>Jen poslech</strong> a <strong>zkouška kategorie</strong>.</p>
      </div>
    `,
    tr: `
      <h3>Alıştırmalara genel bakış</h3>
      <ul class="article-steps-list">
        <li><strong>Mod / Gam tanı:</strong> Önce üçlüsüz nötr bir <strong>dayanak beşlisi</strong> çalar, ardından 8 notalık çıkıcı dizi gelir: seviye 1'de 4 temel mod (<code>iyonik, eolyen, doryen, miksolidyen</code>), seviye 2'de <code>Do</code> üzerinde 7 modun tamamı ve seviye 3'te transpoze edilmiş 7 modun tamamı.</li>
        <li><strong>Karakter sesi &amp; tını:</strong> Dayanak beşlisinin ardından kısa bir dönüş ayırt edici dereceyi öne çıkarır (lidyen <code>♯4</code>, miksolidyen <code>♭7</code>, doryen <code>♮6</code>, frigyen <code>♭2</code> veya <strong>armonik minörün</strong> yeden sesi <code>♯7</code>): seviye 1 majör modlar, seviye 2 minör modlar, seviye 3 çeşitli kök seslerde tümü + armonik minör.</li>
        <li><strong>Modal kadanslar &amp; akor salınımları:</strong> Karakteristik iki ya da üç akorlu yürüyüşler (doryen <code>i – IV</code>, miksolidyen <code>I – ♭VII</code>, lidyen <code>I – II</code>, frigyen <code>i – ♭II</code>): seviye 1'de <code>Do</code> üzerinde 4 standart döngü, seviye 2'de transpoze edilmiş 6 modal döngünün tamamı. Akor döngüsü, modun rengini anında duyulur kılan iki ya da üç akorun sürekli değişiminden oluşur.</li>
        <li><strong>Gam ve modları çal:</strong> Gösterilen diziyi kendi klavyende veya ekrandaki klavyede adım adım yukarı doğru çal. Majör ve minörden sonra kilise modları, ardından armonik ve melodik minör ile pentatonik diziler gelir.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kök ses demi, dayanak beşlisi &amp; karşılaştırma</h4>
        <p>İlgili değil paralel düşün: her modu <strong>aynı kök ses</strong> üzerinde karşılaştır. <strong>«Kök ses demi: açık/kapalı»</strong> düğmesi modun altına kesintisiz bir yaylı demi ekler; istediğin an <strong>«Dayanak beşlisi»</strong>'ne (veya soldaki karta) dokun ve bir hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong> ile iki rengi kıyasla. <strong>Döngü</strong>, <strong>Yalnızca Dinle</strong> ve <strong>Sınav</strong> dahildir.</p>
      </div>
    `,
    uk: `
      <h3>Огляд вправ</h3>
      <ul class="article-steps-list">
        <li><strong>Розпізнавання ладу / гами:</strong> Спочатку звучить нейтральна <strong>Опорна квінта</strong> (без терції), а потім висхідна 8-нотна гама: Рівень 1 — 4 базові лади (<code>Іонійський, Еолійський, Дорійський, Міксолідійський</code>), Рівень 2 — усі 7 у <code>C</code>, Рівень 3 — усі 7 зі зміною тоніки.</li>
        <li><strong>Характерний ступінь і барва:</strong> Після опорної квінти короткий зворот виділяє ключовий тон (<code>♯4</code> лідійський, <code>♭7</code> міксолідійський, <code>♮6</code> дорійський, <code>♭2</code> фригійський або <code>♯7</code> у <strong>гармонічному мінорі</strong>) — поділено на мажорні лади (Рівень 1), мінорні (Рівень 2) та Усі + гармонічний мінор від різних звуків (Рівень 3).</li>
        <li><strong>Модальні каданси та звороти:</strong> Класичні петлі з двох або трьох акордів (<code>i – IV</code> дорійський, <code>I – ♭VII</code> міксолідійський, <code>I – II</code> лідійський, <code>i – ♭II</code> фригійський): 4 базові вампи в <code>C</code> (Рівень 1) та всі 6 у різних тональностях (Рівень 2).</li>
        <li><strong>Грай гами та лади:</strong> Зіграй указану гаму крок за кроком угору на своїй клавіатурі або на екранній. Після мажору й мінору йдуть церковні лади, далі гармонічний і мелодичний мінор та пентатоніка.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Підкладка основного тону, Опорна квінта й порівняння</h4>
        <p>Порівнюй лади паралельно від <strong>тієї самої тоніки</strong> (напр. <strong>До іонійський</strong> проти <strong>До міксолідійського</strong>). Кнопка <strong>«Підкладка основного тону: увімк./вимк.»</strong> підкладає теплі струнні під кожне завдання; натискай <strong>«Опорна квінта»</strong> (або ліву картку) будь-коли, а після помилки порівнюй лади кнопками <strong>Твій вибір</strong> і <strong>Шукане</strong>. Також доступні <strong>Повтор</strong>, <strong>Лише слухати</strong> та <strong>Іспит</strong>.</p>
      </div>
    `,
    ur: `
      <h3>مشقوں کا جائزہ</h3>
      <ul class="article-steps-list">
        <li><strong>موڈ / اسکیل کی پہچان:</strong> پہلے غیر جانبدار <strong>لنگر ففتھ</strong> (بغیر تھرڈ) بجتی ہے، پھر 8 سُروں کا چڑھتا اسکیل: لیول 1 میں 4 بنیادی موڈز (<code>آئیونین، ایولین، ڈورین، مکسولیڈین</code>)، لیول 2 میں C پر تمام 7 اور لیول 3 میں بدلتی جڑیں شامل ہیں۔</li>
        <li><strong>امتیازی سُر اور رنگت:</strong> لنگر ففتھ کے بعد مختصر موڑ خاص سُر ابھارتا ہے (<code>♯4</code> لِڈین، <code>♭7</code> مکسولیڈین، <code>♮6</code> ڈورین، <code>♭2</code> فریجین، یا <code>♯7</code> <strong>ہارمونک مائنر</strong> میں) — میجر (لیول 1)، مائنر (لیول 2) اور سب + ہارمونک مائنر (لیول 3) میں منقسم۔</li>
        <li><strong>موڈل کیڈنسز اور کورڈ لوپس:</strong> دو یا تین کورڈز کے کلاسک لوپس (<code>i–IV</code>، <code>I–♭VII</code>، <code>I–II</code>، <code>i–♭II</code>): پہلے C پر 4 معیاری (لیول 1) پھر بدلتی کلیدوں میں تمام 6 موڈل ویمپس (لیول 2)۔</li>
        <li><strong>اسکیلز اور موڈز بجائیں:</strong> دکھایا گیا اسکیل قدم بہ قدم اوپر کی طرف اپنے کی بورڈ یا اسکرین کے کی بورڈ پر بجائیں۔ میجر اور مائنر کے بعد چرچ موڈز آتے ہیں، پھر ہارمونک اور میلوڈک مائنر اور پینٹاٹونک۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>بنیادی سُر کا پیڈ، لنگر ففتھ اور موازنہ</h4>
        <p>شروع میں تمام موڈز <strong>ایک ہی جڑ</strong> سے پرکھیں۔ اوپر <strong>«بنیادی سُر کا پیڈ: آن/آف»</strong> بٹن سے اسٹرنگز ڈرون شامل کریں؛ <strong>«لنگر ففتھ»</strong> (یا بائیں کارڈ) سے کسی بھی وقت چیک کریں اور غلطی پر <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> سے دونوں موڈز سنیں۔ <strong>لوپ</strong>، <strong>صرف سنیں</strong> اور <strong>امتحان</strong> بھی تیار ہیں۔</p>
      </div>
    `,
    ar: `
      <h3>نظرة على التمارين</h3>
      <ul class="article-steps-list">
        <li><strong>التعرّف على النمط / السلم:</strong> تصدح أولاً <strong>خامسة ارتكاز</strong> محايدة (الأساس + الخامسة، بلا ثالثة عن قصد)، يليها السلم الصاعد من 8 نغمات: يعلّم المستوى 1 أربعة أنماط أساسية (<code>الأيوني، الإيولي، الدوري، الميكسوليدي</code>)، ويغطي المستوى 2 جميع السبعة على <code>C</code>، بينما يغيّر المستوى 3 نغمات الأساس.</li>
        <li><strong>النغمة المميِّزة &amp; اللون الصوتي:</strong> بعد خامسة الارتكاز، تبرز التفافة لحنية النغمة المميزة لكل نمط (<code>♯4</code> الليدي، <code>♭7</code> الميكسوليدي، <code>♮6</code> الدوري، <code>♭2</code> الفريجي، أو الحساسة <code>♯7</code> في <strong>الصغير الهارموني</strong>) عبر الأنماط الكبيرة (المستوى 1)، والأنماط الصغيرة (المستوى 2)، وجميع السبعة + الصغير الهارموني على أساسات عشوائية (المستوى 3).</li>
        <li><strong>القفلات النمطية &amp; حلقات التآلفات:</strong> استمع لدورات تآلفات نمطية مميزة من تآلفين أو ثلاثة (<code>i – IV</code> دوري، <code>I – ♭VII</code> ميكسوليدي، <code>I – II</code> ليدي، <code>i – ♭II</code> فريجي) — بدءاً من 4 دورات قياسية على <code>C</code> (المستوى 1) حتى جميع الدورات الست المنقولة (المستوى 2). دورة التآلفات هي تآلفان أو ثلاثة تتناوب باستمرار لتكشف لون النمط.</li>
        <li><strong>عزف السلالم والمقامات:</strong> اعزف السلم المعروض خطوة خطوة صعوداً على لوحة مفاتيحك أو على لوحة المفاتيح على الشاشة. بعد الكبير والصغير تأتي المقامات الكنسية، ثم الصغير الهارموني واللحني والسلالم الخماسية.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>وسادة الأساس، خامسة الارتكاز والمقارنة</h4>
        <p>فكّر بشكل متوازٍ لا نسبي: قارن الأنماط البادئة من <strong>الأساس نفسه</strong> (مثلاً <strong>دو الأيوني</strong> مقابل <strong>دو الميكسوليدي</strong>). فعّل <strong>«وسادة الأساس: تشغيل/إيقاف»</strong> أعلى المنصة لاستمرار نغمة وتريات دافئة تحت أي تمرين؛ وانقر <strong>«خامسة الارتكاز»</strong> (أو البطاقة الجانبية) في أي وقت، وبعد الخطأ استخدم <strong>اختيارك</strong> و<strong>المطلوب</strong> لسماع النمطين فوق الأساس نفسه تماماً. كما تتوفر <strong>التكرار</strong> و<strong>الاستماع فقط</strong> و<strong>اختبار الفئة</strong>.</p>
      </div>
    `,
    sv: `
      <h3>Övningarna i en överblick</h3>
      <ul class="article-steps-list">
        <li><strong>Känn igen modus / skala:</strong> Efter den neutrala <strong>ankarkvinten</strong> (grundton + kvint utan ters) spelas skalan med 8 toner uppåt: nivå 1 frågar efter de 4 grundläggande modusen (<code>jonisk, eolisk, dorisk, mixolydisk</code>), nivå 2 alla 7 kyrkotonarter i <code>C</code> och nivå 3 alla 7 med växlande grundton.</li>
        <li><strong>Karaktärston och klangfärg:</strong> Efter ankarkvinten lyfter en kort vändning fram karaktärstonen (<code>♯4</code> lydisk, <code>♭7</code> mixolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledtonen <code>♯7</code> i <strong>harmonisk moll</strong>), uppdelat i nivå 1 (durmodus), nivå 2 (mollmodus) och nivå 3 (alla 7 + harmonisk moll på fria grundtoner).</li>
        <li><strong>Modala kadenser och ackordslingor:</strong> Slingor (t.ex. <code>i – IV</code> dorisk, <code>I – ♭VII</code> mixolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk), först 4 standardslingor i <code>C</code> (nivå 1) och sedan alla 6 modala ackordslingor transponerade (nivå 2). En ackordslinga är två eller tre ackord som växlar om och om igen, så att färgen i moduset hörs.</li>
        <li><strong>Spela skalor och modus:</strong> Spela skalan som visas steg för steg uppåt, på ditt keyboard eller på klaviaturen på skärmen. Efter dur och moll kommer kyrkotonarterna, sedan harmonisk och melodisk moll och pentatonik.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Grundtonsmatta, ankarkvint &amp; jämförelser</h4>
        <p>Jämför i början modus från <strong>samma grundton</strong> (t.ex. <strong>C-jonisk</strong> och <strong>C-mixolydisk</strong>). Med knappen <strong>”Grundtonsmatta: på/av”</strong> lägger du en genomgående stråkmatta under varje uppgift. Ett tryck på <strong>”Ankarkvint”</strong> (eller det vänstra kortet) spelar den neutrala kvintramen, och efter ett fel hör du med <strong>Ditt val</strong> och <strong>Rätt svar</strong> båda modusen över samma grundton. Även <strong>Slinga</strong>, <strong>Bara lyssna</strong> och <strong>kategoriprovet</strong> finns.</p>
      </div>
    `,
    el: `
      <h3>Οι ασκήσεις με μια ματιά</h3>
      <ul class="article-steps-list">
        <li><strong>Αναγνώριση τρόπου / κλίμακας:</strong> Πρώτα ηχεί μια ουδέτερη <strong>πέμπτη-άγκυρα</strong> (θεμέλιος + πέμπτη, σκόπιμα χωρίς τρίτη) και μετά η κλίμακα των 8 νοτών προς τα πάνω: το επίπεδο 1 έχει 4 βασικούς τρόπους (<code>ιωνικός, αιολικός, δώριος, μιξολύδιος</code>), το επίπεδο 2 και τους 7 από <code>Ντο</code> και στο επίπεδο 3 αλλάζει η θεμέλιος.</li>
        <li><strong>Χαρακτηριστική νότα και ηχόχρωμα:</strong> Μετά την πέμπτη-άγκυρα μια μελωδική στροφή δείχνει τη χαρακτηριστική νότα κάθε τρόπου (<code>♯4</code> λύδιος, <code>♭7</code> μιξολύδιος, <code>♮6</code> δώριος, <code>♭2</code> φρύγιος ή ο προσαγωγέας <code>♯7</code> στην <strong>αρμονική ελάσσονα</strong>): μείζονες τρόποι (επίπεδο 1), ελάσσονες τρόποι (επίπεδο 2) και οι 7 μαζί με αρμονική ελάσσονα σε τυχαίες θεμελίους (επίπεδο 3).</li>
        <li><strong>Τροπικές πτώσεις και λούπες συγχορδιών:</strong> Άκου χαρακτηριστικές λούπες με δύο ή τρεις συγχορδίες (<code>i – IV</code> δώριος, <code>I – ♭VII</code> μιξολύδιος, <code>I – II</code> λύδιος, <code>i – ♭II</code> φρύγιος), από 4 βασικές λούπες σε <code>Ντο</code> (επίπεδο 1) ως και τις 6 σε διάφορες τονικότητες (επίπεδο 2). Λούπα συγχορδιών είναι δύο ή τρεις συγχορδίες που εναλλάσσονται ξανά και ξανά και δείχνουν το χρώμα του τρόπου.</li>
        <li><strong>Παίξε κλίμακες και τρόπους:</strong> Παίξε την κλίμακα που βλέπεις βήμα βήμα προς τα πάνω, στο keyboard σου ή στα πλήκτρα της οθόνης. Πρώτα έρχονται μείζονα και ελάσσονα, μετά οι εκκλησιαστικοί τρόποι και ύστερα η αρμονική και η μελωδική ελάσσονα και οι πεντατονικές.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Χαλί θεμέλιου, πέμπτη-άγκυρα και σύγκριση</h4>
        <p>Σύγκρινε τρόπους που ξεκινούν από την <strong>ίδια θεμέλιο</strong> (π.χ. <strong>Ντο ιωνικός</strong> με <strong>Ντο μιξολύδιος</strong>) και όχι τρόπους με τις ίδιες νότες. Με το <strong>«Χαλί θεμέλιου: Ναι/Όχι»</strong> στην κορυφή της σκηνής κρατάς έναν ζεστό ισοκράτη εγχόρδων κάτω από κάθε άσκηση. Η <strong>«Πέμπτη-άγκυρα»</strong> (ή η αριστερή κάρτα) παίζει όποτε θέλεις και μετά από λάθος η <strong>Επιλογή σου</strong> και ο <strong>Στόχος</strong> παίζουν και τους δύο τρόπους από την ίδια θεμέλιο. Υπάρχουν επίσης <strong>Συνεχής επανάληψη</strong>, <strong>Μόνο ακρόαση</strong> και <strong>εξέταση κατηγορίας</strong>.</p>
      </div>
    `,
    fi: `
      <h3>Harjoitukset yhdellä silmäyksellä</h3>
      <ul class="article-steps-list">
        <li><strong>Moodin / asteikon tunnistus:</strong> Ensin soi neutraali <strong>ankkurikvintti</strong> (perussävel + kvintti, tarkoituksella ilman terssiä), sitten nouseva kahdeksan sävelen asteikko: tasolla 1 opit 4 perusmoodia (<code>jooninen, aiolinen, doorinen, miksolyydinen</code>), tasolla 2 kaikki 7 <code>C</code>:stä alkaen, ja tasolla 3 perussävel vaihtelee.</li>
        <li><strong>Tunnussävel ja sointiväri:</strong> Ankkurikvintin jälkeen melodinen käänne tuo esiin moodin tunnussävelen (lyydisen <code>♯4</code>, miksolyydisen <code>♭7</code>, doorisen <code>♮6</code>, fryygisen <code>♭2</code> tai <strong>harmonisen mollin</strong> johtosävelen <code>♯7</code>) – duurimoodeissa (taso 1), mollimoodeissa (taso 2) ja kaikissa 7 moodissa + harmonisessa mollissa vaihtelevilta perussäveliltä (taso 3).</li>
        <li><strong>Modaaliset kadenssit ja sointuluupit:</strong> Kuuntele tunnusomaisia kahden tai kolmen soinnun luuppeja (doorinen <code>i – IV</code>, miksolyydinen <code>I – ♭VII</code>, lyydinen <code>I – II</code>, fryyginen <code>i – ♭II</code>) – ensin 4 tavallista sointuluuppia <code>C</code>:ssä (taso 1), lopuksi kaikki 6 modaalista sointuluuppia eri sävellajeissa (taso 2). Sointuluupissa kaksi tai kolme sointua vuorottelee yhä uudelleen, ja moodin väri tulee esiin.</li>
        <li><strong>Soita asteikkoja ja moodeja:</strong> Soita näytetty asteikko askel askeleelta ylöspäin omalla koskettimistollasi tai näytön koskettimilla. Ensin tulevat duuri ja molli, sitten kirkkosävellajit ja lopuksi harmoninen ja melodinen molli sekä pentatoniset asteikot.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Perussävelmatto, ankkurikvintti ja vertailu</h4>
        <p>Vertaa moodeja <strong>samalta perussäveleltä</strong> (esim. <strong>C-jooninen</strong> ja <strong>C-miksolyydinen</strong>), älä samojen valkoisten koskettimien kautta. Kytke näyttämön yläosasta <strong>”Perussävelmatto: päällä/pois”</strong>, niin lämmin jousiborduna soi tehtävän alla; napauta <strong>”Ankkurikvintti”</strong> (tai vasenta korttia) milloin tahansa, ja kuuntele virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> samalta perussäveleltä. Käytössäsi ovat myös <strong>Jatkuva toisto</strong>, <strong>Vain kuuntelu</strong> ja <strong>kategoriakoe</strong>.</p>
      </div>
    `,
    pt: `
      <h3>Os exercícios em resumo</h3>
      <ul class="article-steps-list">
        <li><strong>Reconhecer modos e escalas:</strong> primeiro soa uma <strong>quinta vazia</strong> neutra (tônica + 5ª, de propósito sem terça), depois a escala ascendente de 8 notas: o nível 1 ensina os 4 modos principais (<code>jônio, eólio, dórico, mixolídio</code>), o nível 2 traz os 7 em <code>Dó</code>, e o nível 3 muda a tônica.</li>
        <li><strong>Nota característica &amp; cor:</strong> depois da quinta vazia, uma frase melódica destaca a nota típica de cada modo (<code>♯4</code> lídio, <code>♭7</code> mixolídio, <code>♮6</code> dórico, <code>♭2</code> frígio ou a sensível <code>♯7</code> na <strong>menor harmônica</strong>): modos maiores (nível 1), modos menores (nível 2) e os 7 modos + menor harmônica com tônica aleatória (nível 3).</li>
        <li><strong>Cadências modais &amp; loops de acordes:</strong> ouça loops modais típicos de dois ou três acordes (<code>i – IV</code> dórico, <code>I – ♭VII</code> mixolídio, <code>I – II</code> lídio, <code>i – ♭II</code> frígio), de 4 loops básicos em <code>Dó</code> (nível 1) até os 6 loops modais transpostos (nível 2). Um loop de acordes são dois ou três acordes que se alternam sem parar e revelam a cor do modo.</li>
        <li><strong>Tocar escalas e modos:</strong> toque a escala indicada, nota por nota, subindo, no seu teclado ou no teclado da tela. Primeiro vêm maior e menor, depois os modos gregos e então menor harmônica, menor melódica e as pentatônicas.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Base da tônica, quinta vazia &amp; comparação</h4>
        <p>Pense em paralelo, não em relativo: compare modos a partir da <strong>mesma tônica</strong> (por exemplo, <strong>Dó jônio</strong> e <strong>Dó mixolídio</strong>). Use <strong>“Base da tônica: ligada/desligada”</strong>, no alto, para sustentar um tapete quente de cordas em qualquer exercício; toque em <strong>“Quinta vazia”</strong> (ou no cartão da esquerda) quando quiser e, depois de um erro, use <strong>Sua escolha</strong> e <strong>Solução</strong> para ouvir os dois modos sobre a mesma tônica. A <strong>repetição</strong>, <strong>Só ouvir</strong> e a <strong>prova de categoria</strong> também estão disponíveis.</p>
      </div>
    `,
    ja: `
      <h3>練習の一覧</h3>
      <ul class="article-steps-list">
        <li><strong>モード／音階の聴き分け：</strong>まず中立的な<strong>基準の5度</strong>（主音＋5度、あえて第3音なし）が鳴り、続いて8音の音階が上行します。レベル1は基本の4つのモード（<code>イオニア、エオリア、ドリア、ミクソリディア</code>）、レベル2は<code>C</code>の上の7つすべて、レベル3では主音が変わります。</li>
        <li><strong>特性音と色合い：</strong>基準の5度のあと、旋律の動きが、それぞれのモードの特性音（リディアの<code>♯4</code>、ミクソリディアの<code>♭7</code>、ドリアの<code>♮6</code>、フリジアの<code>♭2</code>、導音<code>♯7</code>をもつ<strong>和声短音階</strong>）を際立たせます。長調系（レベル1）、短調系（レベル2）、7つすべて＋和声短音階をランダムな主音で（レベル3）。</li>
        <li><strong>モードの終止形とコードループ：</strong>モードらしさの出る2つか3つのコードを聴きます（ドリア<code>i – IV</code>、ミクソリディア<code>I – ♭VII</code>、リディア<code>I – II</code>、フリジア<code>i – ♭II</code>）。<code>C</code>の上の代表的な4種類（レベル1）から、移調した6種類すべて（レベル2）へ進みます。コードループとは、2つか3つのコードが交代しながら繰り返され、モードの色合いを示すものです。</li>
        <li><strong>音階とモードを弾く：</strong>表示された音階を、キーボードか画面の鍵盤で、1音ずつ上へ弾きます。まず長音階と短音階、次に教会旋法、そのあと和声・旋律短音階とペンタトニックです。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>主音パッド、基準の5度、聴き比べ</h4>
        <p>同じ主音で比べるのがコツです。<strong>同じ主音</strong>から始まるモード（<strong>Cイオニア</strong>と<strong>Cミクソリディア</strong>など）を聴き比べましょう。ステージの上の<strong>「主音パッド：オン／オフ」</strong>で、どの問題にも温かいストリングスの持続音を敷けます。<strong>「基準の5度」</strong>（または左のカード）はいつでもタップでき、間違えたときは<strong>自分の答え</strong>と<strong>正解</strong>で、同じ主音の上の両方のモードを聴き比べられます。<strong>ループ</strong>、<strong>聴くだけ</strong>、<strong>分野テスト</strong>もあります。</p>
      </div>
    `,
    ko: `
      <h3>연습 한눈에 보기</h3>
      <ul class="article-steps-list">
        <li><strong>선법과 음계 알아맞히기:</strong> 중립적인 <strong>기준 5도</strong>(으뜸음 + 5음, 3음 없음) 다음에 8음 음계가 위로 울려요. 레벨 1은 기본 선법 4개(<code>아이오니안, 에올리안, 도리안, 믹솔리디안</code>), 레벨 2는 <code>C</code>의 교회선법 7개, 레벨 3은 으뜸음을 바꿔 가며 7개 모두예요.</li>
        <li><strong>특징음과 색깔:</strong> 기준 5도 다음에 짧은 가락이 특징음(<code>♯4</code> 리디안, <code>♭7</code> 믹솔리디안, <code>♮6</code> 도리안, <code>♭2</code> 프리지안, <strong>화성단음계</strong>의 이끎음 <code>♯7</code>)을 또렷이 보여 줘요. 레벨 1(장조 계열 선법), 레벨 2(단조 계열 선법), 레벨 3(7개 모두 + 화성단음계, 자유로운 으뜸음)으로 나뉘어요.</li>
        <li><strong>선법 종지와 코드 루프:</strong> 짧은 코드 루프(예: <code>i – IV</code> 도리안, <code>I – ♭VII</code> 믹솔리디안, <code>I – II</code> 리디안, <code>i – ♭II</code> 프리지안)예요. 먼저 <code>C</code>의 기본 루프 4가지(레벨 1), 그다음 으뜸음을 옮긴 선법 루프 6가지 모두(레벨 2)가 나와요. 여기서 코드 루프는 두세 코드가 번갈아 되풀이되는 것이에요. 그래서 선법의 색이 들려요.</li>
        <li><strong>음계와 선법 연주하기:</strong> 화면에 나온 음계를 키보드나 화면 건반으로 한 음씩 위로 연주하세요. 장조와 단조 다음에 교회선법, 그다음 화성단음계와 가락단음계, 펜타토닉이 나와요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>으뜸음 지속음, 기준 5도 &amp; 비교</h4>
        <p>처음에는 <strong>같은 으뜸음</strong>에서 선법을 견주어 보세요(예: <strong>C 아이오니안</strong>과 <strong>C 믹솔리디안</strong>). <strong>‘으뜸음 지속음: 켜짐/꺼짐’</strong> 버튼으로 문제마다 끊이지 않는 현악기 소리를 깔 수 있어요. <strong>‘기준 5도’</strong>(또는 왼쪽 카드)를 누르면 중립적인 5도 틀이 울려요. 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 선법을 같은 으뜸음 위에서 들을 수 있어요. <strong>반복 재생</strong>, <strong>듣기만</strong>, <strong>분야별 테스트</strong>도 있어요.</p>
      </div>
    `,
    hu: `
      <h3>A gyakorlatok áttekintése</h3>
      <ul class="article-steps-list">
        <li><strong>Módusz / skála felismerése:</strong> a semleges <strong>támaszkvint</strong> (alaphang + kvint, terc nélkül) után megszólal a 8 hangos skála felfelé: az 1. szint a 4 alapmóduszt kérdezi (<code>ión, eol, dór, mixolíd</code>), a 2. szint mind a 7 modális hangsort <code>C</code>-ről, a 3. szint mind a 7-et változó alaphanggal.</li>
        <li><strong>Karakterhang és hangszín:</strong> a támaszkvint után egy rövid fordulat a karakterhangra irányítja a figyelmet (<code>♯4</code> líd, <code>♭7</code> mixolíd, <code>♮6</code> dór, <code>♭2</code> fríg, illetve a <code>♯7</code> vezetőhang az <strong>összhangzatos mollban</strong>) – külön az 1. szinten (dúr jellegű móduszok), a 2. szinten (moll jellegű móduszok) és a 3. szinten (mind a 7 + összhangzatos moll szabad alaphangokról).</li>
        <li><strong>Modális kadenciák és akkordinga:</strong> ingázó akkordok (pl. <code>i – IV</code> dór, <code>I – ♭VII</code> mixolíd, <code>I – II</code> líd, <code>i – ♭II</code> fríg), előbb 4 szokásos akkordinga <code>C</code>-ről (1. szint), aztán mind a 6 modális akkordinga transzponálva (2. szint). Az akkordinga két vagy három akkord, amely újra meg újra váltja egymást, így hallhatóvá válik a módusz színe.</li>
        <li><strong>Skálák és móduszok játszása:</strong> játszd el a jelzett skálát lépésről lépésre felfelé, a billentyűzeteden vagy a képernyő-billentyűzeten. A dúr és a moll után a modális hangsorok jönnek, majd az összhangzatos és a dallamos moll meg a pentatónia.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Kitartott alaphang, támaszkvint és összehasonlítás</h4>
        <p>A móduszokat eleinte <strong>ugyanarról az alaphangról</strong> hasonlítsd össze (pl. <strong>C-ión</strong> és <strong>C-mixolíd</strong>). A <strong>„Kitartott alaphang: be/ki”</strong> gombbal minden feladat alá folyamatos vonósszőnyeget teríthetsz; a <strong>„Támaszkvint”</strong> gomb (vagy a bal oldali kártya) előhívja a semleges kvintkeretet, tévedés után pedig <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal mindkét móduszt ugyanarról az alaphangról hallod. Az <strong>Ismétlés</strong>, a <strong>Csak hallgatás</strong> és a <strong>kategóriavizsga</strong> is rendelkezésre áll.</p>
      </div>
    `
  })
});
