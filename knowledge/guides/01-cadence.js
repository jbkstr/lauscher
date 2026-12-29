// Lauscher • Wissen – guides/01-cadence
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "cadence", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Kadenzen",
    "en": "How It Works • Cadences",
    "fr": "Mode d’emploi • Cadences",
    "es": "Instrucciones • Cadencias",
    "it": "Istruzioni • Cadenze",
    "nl": "Uitleg • Cadensen",
    "da": "Sådan fungerer det • Kadencer",
    "no": "Slik fungerer det • Kadenser",
    "pl": "Instrukcja • Kadencje",
    "cs": "Návod • Kadence",
    "tr": "Rehber • Kadanslar",
    "uk": "Як це працює • Каданси",
    "ur": "طریقہ کار • کیڈنسز",
    "ar": "كيف يعمل • القفلات الموسيقية",
    sv: "Guide • Kadenser",
    el: "Οδηγός • Πτώσεις",
    fi: "Näin se toimii: Kadenssit",
    pt: "Como funciona • Cadências",
    ja: "仕組み • カデンツ",
    ko: "안내 • 화음 진행",
    hu: "Útmutató • Kadenciák"
  }),
  title: text({
    "de": "So funktioniert das Kadenz-Training",
    "en": "How Cadence Training Works",
    "fr": "Comment fonctionne l’entraînement aux cadences",
    "es": "Cómo funciona el entrenamiento de cadencias",
    "it": "Come funziona l’allenamento sulle cadenze",
    "nl": "Zo werkt de cadenstraining",
    "da": "Sådan fungerer kadencetræningen",
    "no": "Slik fungerer kadenstreningen",
    "pl": "Jak działają ćwiczenia z kadencji",
    "cs": "Jak funguje trénink kadencí",
    "tr": "Kadans çalışması nasıl işler?",
    "uk": "Як влаштовані вправи на каданси",
    "ur": "کیڈنسز کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب القفلات الموسيقية",
    sv: "Så fungerar kadensträningen",
    el: "Πώς λειτουργεί η εξάσκηση στις πτώσεις",
    fi: "Näin kadenssiharjoitus toimii",
    pt: "Como funciona o treino de cadências",
    ja: "カデンツの練習の仕組み",
    ko: "화음 진행 연습은 이렇게 해요",
    hu: "Így működik a kadenciagyakorlat"
  }),
  lead: text({
    "de": "Statt einzelne Akkorde isoliert zu raten, hörst du hier komplette viertaktige Akkordfolgen im Zusammenhang – in <strong>Dur</strong> und in <strong>Moll</strong> – und bestimmst die gesuchte Akkordstufe am Fragezeichen. Dazu kommen Schlussarten, Modulationen, Jazzverbindungen und Diktate.",
    "en": "Instead of guessing chords in isolation, you hear a complete four-bar progression in context — in both <strong>Major</strong> and <strong>Minor</strong> — and identify the missing harmonic function at the question mark. You also practice cadence endings, modulations, jazz progressions and dictation.",
    "fr": "Au lieu de deviner des accords hors contexte, tu écoutes une progression complète sur quatre mesures — en <strong>Majeur</strong> et en <strong>Mineur</strong> — et identifies la fonction manquante au point d’interrogation. Tu travailles aussi les types de cadences, les modulations, les progressions jazz et les dictées.",
    "es": "En lugar de adivinar acordes fuera de contexto, escuchas una progresión completa de cuatro compases, en <strong>mayor</strong> y en <strong>menor</strong>, e identificas la función que falta en el signo de interrogación. También practicas tipos de cadencia, modulaciones, progresiones de jazz y dictados.",
    "it": "Invece di indovinare accordi fuori contesto, ascolti un’intera progressione di quattro battute — in <strong>maggiore</strong> e in <strong>minore</strong> — e riconosci la funzione mancante sul punto interrogativo. Ti eserciti anche con tipi di cadenza, modulazioni, progressioni jazz e dettati.",
    "nl": "In plaats van losse akkoorden te raden, hoor je hier een complete akkoordprogressie van vier maten in context — zowel in <strong>majeur</strong> als in <strong>mineur</strong> — en bepaal je de ontbrekende harmonische functie bij het vraagteken. Daarnaast oefen je cadenssluitingen, modulaties, jazzprogressies en dictees.",
    "da": "I stedet for at gætte isolerede akkorder hører du en hel firetakters progression i sammenhæng – i både <strong>dur</strong> og <strong>mol</strong> – og genkender den manglende harmoniske funktionen ved spørgsmålstegnet. Du øver også slutningstyper, modulationer, jazzprogressioner og diktat.",
    "no": "I stedet for å gjette isolerte akkorder hører du en hel firetakters progresjon i sammenheng – i både <strong>dur</strong> og <strong>moll</strong> – og kjenner igjen den manglende harmoniske funksjonen ved spørsmålstegnet. Du øver også kadenstyper, modulasjoner, jazzprogresjoner og diktat.",
    "pl": "Zamiast zgadywać pojedyncze akordy w próżni, słyszysz pełny czterotaktowy przebieg ustanawiający tonację — w <strong>dur</strong> i w <strong>moll</strong> — i rozpoznajesz funkcję pod znakiem zapytania. Ćwiczysz też rodzaje kadencji, modulacje, progresje jazzowe i dyktanda.",
    "cs": "Místo hádání jednotlivých akordů tu slyšíš celé čtyřtaktové akordové postupy v souvislosti – v <strong>dur</strong> i v <strong>moll</strong> – a určuješ hledaný stupeň u otazníku. K tomu patří druhy závěrů, modulace, jazzové spoje a diktáty.",
    "tr": "Akorları bağlamından kopuk tahmin etmek yerine, hem <strong>majör</strong> hem <strong>minör</strong> tonlarda dört ölçülük tam bir yürüyüş dinler ve soru işareti olan yerdeki eksik işlevi tanırsın. Kadans türlerini, modülasyonları, caz yürüyüşlerini ve dikteleri de çalışırsın.",
    "uk": "Замість вгадування ізольованих акордів ти чуєш цілий чотиритактовий зворот у контексті — в <strong>мажорі</strong> та <strong>мінорі</strong> — і визначаєш функцію під знаком питання. Також вправляєш види кадансів, модуляції, джазові послідовності й диктанти.",
    "ur": "بغیر سیاق کے کورڈز کا اندازہ لگانے کے بجائے آپ چار بار کا پورا سلسلہ سنتے ہیں — <strong>میجر</strong> اور <strong>مائنر</strong> دونوں میں — اور سوالیہ نشان پر غائب درجہ پہچانتے ہیں۔ آپ کیڈنس کی اقسام، سُر کی تبدیلی، جاز پروگریشنز اور املا کی مشق بھی کرتے ہیں۔",
    "ar": "بدلاً من تخمين تآلفات معزولة، تسمع تتابعاً كاملاً من أربع موازير في سياقه — في كلٍّ من <strong>الكبير</strong> و<strong>الصغير</strong> — وتحدد الوظيفة الهارمونية الناقصة عند علامة الاستفهام. وتتدرّب أيضاً على أنواع القفلات والانتقال المقامي وتتابعات الجاز والإملاءات.",
    sv: "I stället för att gissa enskilda ackord hör du en hel ackordföljd på fyra takter i sitt sammanhang, i både <strong>dur</strong> och <strong>moll</strong>, och ringar in den funktion som saknas vid frågetecknet. Du övar också slutfall, modulationer, jazzföljder och diktat.",
    el: "Αντί να μαντεύεις μεμονωμένες συγχορδίες, ακούς μια ολόκληρη διαδοχή τεσσάρων μέτρων, σε <strong>μείζονα</strong> και σε <strong>ελάσσονα</strong>, και βρίσκεις την αρμονική λειτουργία που λείπει στο ερωτηματικό. Εξασκείς επίσης είδη πτώσεων, μετατροπίες, διαδοχές της τζαζ και υπαγορεύσεις.",
    fi: "Et arvaile irrallisia sointuja, vaan kuulet kokonaisen neljän tahdin sointukulun yhteydessään – sekä <strong>duurissa</strong> että <strong>mollissa</strong> – ja tunnistat kysymysmerkin kohdalta puuttuvan harmonisen tehon. Lisäksi harjoittelet lopukkeita, modulaatioita, jazzin sointukulkuja ja diktaatteja.",
    pt: "Em vez de adivinhar acordes isolados, você ouve uma progressão completa de quatro compassos no contexto, em <strong>maior</strong> e <strong>menor</strong>, e identifica a função harmônica que falta no ponto de interrogação. Também pratica finais de cadência, modulações, progressões de jazz e ditados.",
    ja: "コードを1つだけ当てるのではなく、流れの中で4小節の進行を聴き、<strong>長調</strong>と<strong>短調</strong>の両方で、「？」に入る和音の働きを聴き取ります。終止形、転調、ジャズの進行、聴音も練習できます。",
    ko: "화음을 하나씩 떼어 짐작하지 않고, <strong>장조</strong>와 <strong>단조</strong>의 네 마디 화음 진행 전체를 흐름 속에서 듣고 물음표 자리의 화음을 알아맞혀요. 종지의 종류, 조바꿈, 재즈 진행, 받아쓰기도 있어요.",
    hu: "Itt nem egyes akkordokat találgatsz elszigetelten, hanem teljes, négyütemes akkordmeneteket hallasz összefüggésben – <strong>dúrban</strong> és <strong>mollban</strong> –, és meghatározod a kérdőjelnél keresett akkordfokot. Ehhez jönnek a zárlatok, a modulációk, a jazzmenetek és a diktálások."
  }),
  sections: html({
    de: `
      <h3>Den fehlenden Akkord finden (Dur &amp; Moll)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dur • Letzter Akkord gesucht</h5>
          <p>Die Takte 1–3 sind sichtbar und gründen die Dur-Tonart. Du hörst alle vier Takte und bestimmst den fehlenden Akkord für <strong>Takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dur • Zufälliger Takt (1–4)</h5>
          <p>Das Fragezeichen wandert zufällig auf Takt 1, 2, 3 oder 4. Auch wenn Takt 1 gesucht ist, bleibt immer eine sichtbare Tonika (<strong>I</strong>) erhalten.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Moll • Letzter Akkord gesucht</h5>
          <p>Dieselben Hör-Aufgaben in echten Moll-Tonarten (z. B. <code>i–iv–V</code>): Höre drei Takte Kontext und wähle die fehlende Moll-Funktion in <strong>Takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Moll • Zufälliger Takt (1–4)</h5>
          <p>Das Fragezeichen steht irgendwo in Takt 1–4; zur sicheren Orientierung bleibt stets mindestens eine sichtbare Moll-Tonika (<strong>i</strong>) im System.</p>
        </div>
      </div>

      <h3>Schwierigkeitsstufen (Dur &amp; Moll)</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1 – Basis (I–V / i–V):</strong> Die vier Grundpfeiler: in Dur <code>I, IV, V, vi</code>, in Moll <code>i, iv, V, VI</code>.</li>
        <li><strong>Stufe 2 – Diatonisch (ii–vi / ii°–VII):</strong> Alle leitereigenen Hauptstufen (in Dur inkl. <code>ii</code> &amp; <code>iii</code>; in Moll inkl. <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Stufe 3 – Erweitert (V/V / N6):</strong> Neben <code>V7</code> und Zwischendominante <code>V/V</code> taucht in Moll der Neapolitaner <code>N6</code> auf.</li>
        <li><strong>Stufe 4 – Jazz &amp; Tritonus (♭II7 / iiø7):</strong> Voller Umfang bis hin zu Tritonussubstitution <code>♭II7</code> sowie Moll-<code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Stufe 5 – Umkehrungen (I⁶, I⁶₄–V, V⁶₅ …):</strong> Akkord <em>und</em> Stellung bestimmen: Sextakkorde (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), Quintsextakkorde (<code>ii⁶₅</code>, <code>V⁶₅</code>) und der Quartsextvorhalt <code>I⁶₄</code> vor der Dominante – im vierstimmigen Satz mit geführter Bassstimme (Moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Schlussarten erkennen</h3>
      <p>Hier sind Takt 3 und 4 verdeckt. Du bestimmst, <strong>wie die Phrase endet</strong>. <strong>Ganzschluss</strong> (<code>V → I</code>, angekommen), <strong>Halbschluss</strong> (<code>… → V</code>, offen), <strong>Trugschluss</strong> (<code>V → vi</code> bzw. <code>V → VI</code>, überraschend) und <strong>Plagalschluss</strong> (<code>IV → I</code> bzw. <code>iv → i</code>, wie ein „Amen“). Stufe 1 beginnt mit Ganz- und Halbschluss, Stufe 4 mischt alle vier mit Umkehrungen und Quartsextvorhalt. In Moll erklingt immer die Dur-Dominante mit Leitton.</p>

      <h3>Modulation erkennen</h3>
      <p>Vier Akkorde festigen die Ausgangstonart. Vier weitere führen in eine neue Tonart. Von C-Dur aus führt die Dominante nach G-Dur, die Subdominante nach F-Dur und die Parallele nach a-Moll. Von a-Moll aus sind die Ziele e-Moll, d-Moll und C-Dur. Die letzten beiden Akkorde bestätigen die neue Tonika.</p>

      <h3>Weitere Übungen</h3>
      <ul class="article-steps-list">
        <li><strong>Schluss und Akkorde:</strong> Nach der Tonika hörst du den Schluss. Bestimme erst die Schlussart, dann die Akkorde.</li>
        <li><strong>Welcher Akkord passt?</strong> Höre eine kurze Melodie und wähle zu jedem Takt einen Begleitakkord. „Abspielen“ nimmt deine Akkorde mit. Oft passen mehrere, nach dem Prüfen kannst du eine andere Begleitung anhören.</li>
        <li><strong>Jazzverbindungen:</strong> Höre die Tonika und dann die Folge. Trage die fehlenden Akkorde ein, von <code>ii–V–I</code> bis zur Tritonussubstitution.</li>
        <li><strong>Akkordfolgen-Diktat:</strong> Notiere vierstimmige Akkordfolgen. Am Anfang genügen die Symbole, später kommen Stellung, Bass und Oberstimme dazu.</li>
      </ul>

      <h3>Stufen oder Funktionen?</h3>
      <p>Über der Stufenauswahl (oder in den Einstellungen unter „Akkordbezeichnung“) schaltest du zwischen römischen Stufen (<code>I – IV – V</code>) und Funktionssymbolen um (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in Moll <code>t – s – D</code>). Eine tiefgestellte Zahl nennt den Basston (<code>T₃</code> = Terz im Bass). Dein Fortschritt bleibt dabei gleich.</p>

      <div class="article-highlight-box">
        <h4>Steuerung, Nur hören &amp; Prüfung</h4>
        <p>Oben im Aufgabenfeld wählst du <strong>Tonart</strong> und <strong>Tempo (BPM)</strong>. Unten geben dir <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> und <strong>Akkord nochmal</strong> direkten Halt; links aktiviert der <strong>Loop-Button</strong> die Endlosschleife, rechts <strong>Nur hören</strong> den automatischen Durchlauf. Nach einem Irrtum hörst du mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> beide Akkorde im Vergleich, und <strong>Basston hören</strong> spielt nur den Bass. In der <strong>Kategorie-Prüfung</strong> hast du einen Versuch pro Frage.</p>
      </div>
    `,
    en: `
      <h3>Finding the Missing Chord (Major &amp; Minor)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Major • Find the Last Chord</h5>
          <p>Bars 1–3 are shown to establish the Major key. Listen to all four bars and pick the missing chord for <strong>Bar 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Major • Random Bar (1–4)</h5>
          <p>The question mark moves unpredictably across Bars 1–4. Even when Bar 1 is hidden, a visible Tonic (<strong>I</strong>) remains to ground your ear.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Minor • Find the Last Chord</h5>
          <p>The same contextual drills in true Minor keys (e.g. <code>i–iv–V</code>): hear three bars of setup and choose the missing Minor chord in <strong>Bar 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Minor • Random Bar (1–4)</h5>
          <p>The hidden bar shifts anywhere across Bars 1–4; at least one visible Minor Tonic (<strong>i</strong>) stays on screen for clear orientation.</p>
        </div>
      </div>

      <h3>Difficulty Levels (Major &amp; Minor)</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1 – Basics (I–V / i–V):</strong> The four core pillars: <code>I, IV, V, vi</code> in Major, or <code>i, iv, V, VI</code> in Minor.</li>
        <li><strong>Level 2 – Diatonic (ii–vi / ii°–VII):</strong> All diatonic scale degrees (Major adds <code>ii</code> &amp; <code>iii</code>; Minor includes <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Level 3 – Extended (V/V / N6):</strong> Adds Dominant 7th (<code>V7</code>) and secondary dominant <code>V/V</code>, plus the Neapolitan chord <code>N6</code> in Minor.</li>
        <li><strong>Level 4 – Jazz &amp; Tritone (♭II7 / iiø7):</strong> Full harmonic palette up to tritone substitution <code>♭II7</code> and Minor <code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Level 5 – Inversions (I⁶, I⁶₄–V, V⁶₅ …):</strong> Name the chord <em>and</em> its position: first inversions (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), six-five chords (<code>ii⁶₅</code>, <code>V⁶₅</code>) and the cadential six-four <code>I⁶₄</code> before the dominant – in four-part writing with a moving bass line (minor: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Identifying cadence endings</h3>
      <p>Here, bars 3 and 4 are hidden. You decide <strong>how the phrase ends</strong>. <strong>Authentic cadence</strong> (<code>V → I</code>, arrived), <strong>half cadence</strong> (<code>… → V</code>, open), <strong>deceptive cadence</strong> (<code>V → vi</code> or <code>V → VI</code>, a surprise) and <strong>plagal cadence</strong> (<code>IV → I</code> or <code>iv → i</code>, like an “Amen”). Level 1 starts with authentic and half, level 4 mixes all four with inversions and the cadential six-four. In minor you always hear the major dominant with its leading tone.</p>

      <h3>Identify the modulation</h3>
      <p>Four chords establish the starting key. Four more lead to a new key. From C major, the dominant key is G major, the subdominant F major and the relative A minor. From A minor the destinations are E minor, D minor and C major. The last two chords confirm the new tonic.</p>

      <h3>More exercises</h3>
      <ul class="article-steps-list">
        <li><strong>Endings and chords:</strong> You hear the tonic, then the ending. Name the cadence type first, then the chords.</li>
        <li><strong>Which chord fits?</strong> Listen to a short melody and choose a chord for each bar. “Play” includes the chords you have chosen. Often more than one fits, and after checking you can listen to another accompaniment.</li>
        <li><strong>Jazz progressions:</strong> Listen to the tonic, then the progression. Fill in the missing chords, from <code>ii–V–I</code> to the tritone substitution.</li>
        <li><strong>Chord Progression Dictation:</strong> Notate four-part chord progressions. At first the symbols are enough, later you add inversion, bass and soprano.</li>
      </ul>

      <h3>Degrees or functions?</h3>
      <p>Above the level list (or in Settings under “Chord Labels”) you can switch between Roman numerals (<code>I – IV – V</code>) and German function symbols (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in minor <code>t – s – D</code>). A subscript number names the bass note (<code>T₃</code> = third in the bass). Your progress stays the same.</p>

      <div class="article-highlight-box">
        <h4>Controls, Listen Only &amp; Exam</h4>
        <p>Above the stage, adjust <strong>Key</strong> and <strong>Tempo (BPM)</strong> anytime. Below, <strong>Tonic (I)</strong> / <strong>Tonic (i)</strong> and <strong>Replay Chord</strong> anchor your ear; at the bottom, <strong>Loop</strong> repeats continuously and <strong>Listen Only</strong> plays and reveals solutions automatically. After a miss, <strong>Your pick</strong> and <strong>Target</strong> play both chords for comparison, and <strong>Hear Bass Note</strong> plays just the bass. The <strong>Category Exam</strong> gives you one try per question.</p>
      </div>
    `,
    fr: `
      <h3>Trouver l’accord manquant (majeur &amp; mineur)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Majeur • Cible : Mesure 4</h5>
          <p>Les mesures 1 à 3 installent la tonalité majeure. Écoute les quatre accords et choisis l’harmonie manquante pour la <strong>mesure 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Majeur • Mesure aléatoire (1–4)</h5>
          <p>Le point d’interrogation se déplace sur les mesures 1 à 4. Même si la mesure 1 est masquée, un repère visuel de Tonique (<strong>I</strong>) reste affiché.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Mineur • Cible : Mesure 4</h5>
          <p>Les mêmes exercices en vraies tonalités mineures (ex. <code>i–iv–V</code>) : écoute trois mesures de contexte et identifie la 4e fonction.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mineur • Mesure aléatoire (1–4)</h5>
          <p>La mesure cachée varie de 1 à 4 ; au moins une Tonique mineure (<strong>i</strong>) reste visible à l’écran pour orienter l’oreille.</p>
        </div>
      </div>

      <h3>Niveaux de difficulté (majeur &amp; mineur)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1 – Bases (I–V / i–V) :</strong> Les quatre piliers essentiels : <code>I, IV, V, vi</code> en majeur ou <code>i, iv, V, VI</code> en mineur.</li>
        <li><strong>Niveau 2 – Diatonique (ii–vi / ii°–VII) :</strong> Tous les degrés diatoniques principaux (majeur avec <code>ii</code> &amp; <code>iii</code> ; mineur avec <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Niveau 3 – Enrichi (V/V / N6) :</strong> Introduit <code>V7</code>, la dominante secondaire <code>V/V</code> ainsi que l’accord napolitain <code>N6</code> en mineur.</li>
        <li><strong>Niveau 4 – Jazz &amp; Triton (♭II7 / iiø7) :</strong> Vocabulaire complet jusqu’à la substitution tritonique <code>♭II7</code> et le <code>ii–V</code> mineur (<code>iiø7</code>).</li>
        <li><strong>Niveau 5 – Renversements (I⁶, I⁶₄–V, V⁶₅ …) :</strong> nommer l’accord <em>et</em> sa position : accords de sixte (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), accords de quinte et sixte (<code>ii⁶₅</code>, <code>V⁶₅</code>) et la quarte et sixte de cadence <code>I⁶₄</code> avant la dominante – à quatre voix avec une basse conduite (mineur : <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Reconnaître les cadences</h3>
      <p>Ici, les mesures 3 et 4 sont masquées. Tu détermines <strong>comment finit la phrase</strong>. <strong>Cadence parfaite</strong> (<code>V → I</code>, arrivée), <strong>demi-cadence</strong> (<code>… → V</code>, ouverte), <strong>cadence rompue</strong> (<code>V → vi</code> ou <code>V → VI</code>, surprise) et <strong>cadence plagale</strong> (<code>IV → I</code> ou <code>iv → i</code>, comme un « Amen »). Le niveau 1 commence par parfaite et demi-cadence, le niveau 4 mélange les quatre avec renversements et quarte et sixte de cadence. En mineur, on entend toujours la dominante majeure avec sa sensible.</p>

      <h3>Reconnaître la modulation</h3>
      <p>Quatre accords établissent la tonalité de départ. Quatre autres mènent à la nouvelle tonalité. En do majeur, la dominante mène à sol majeur, la sous-dominante à fa majeur et la relative à la mineur. En la mineur, les destinations sont mi mineur, ré mineur et do majeur. Les deux derniers accords confirment la nouvelle tonique.</p>

      <h3>Autres exercices</h3>
      <ul class="article-steps-list">
        <li><strong>Cadences et accords :</strong> Tu entends la tonique, puis la cadence. Trouve d’abord le type de cadence, puis les accords.</li>
        <li><strong>Quel accord convient ?</strong> Écoute une courte mélodie et choisis un accord pour chaque mesure. « Écouter » joue aussi tes accords. Souvent, plusieurs conviennent, et après la vérification tu peux écouter un autre accompagnement.</li>
        <li><strong>Progressions jazz :</strong> Écoute la tonique, puis la progression. Complète les accords manquants, de <code>ii–V–I</code> à la substitution tritonique.</li>
        <li><strong>Dictée d’enchaînements d’accords :</strong> Note des enchaînements à quatre voix. Au début, les symboles suffisent. Plus tard s’ajoutent le renversement, la basse et la voix supérieure.</li>
      </ul>

      <h3>Degrés ou fonctions ?</h3>
      <p>Au-dessus de la liste des niveaux (ou dans les réglages sous « Notation des accords »), tu passes des chiffres romains (<code>I – IV – V</code>) aux symboles de fonction allemands (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, en mineur <code>t – s – D</code>). Un chiffre en indice indique la basse (<code>T₃</code> = tierce à la basse). Ta progression reste la même.</p>

      <div class="article-highlight-box">
        <h4>Commandes, Écoute seule &amp; Examen</h4>
        <p>En haut de la scène, règle <strong>Tonalité</strong> et <strong>Tempo (BPM)</strong>. En dessous, <strong>Tonique (I)</strong> / <strong>Tonique (i)</strong> et <strong>Réécouter l’accord</strong> ancrent ton oreille ; le bouton <strong>Boucle</strong> répète en continu et <strong>Écoute seule</strong> déroule les exercices avec révélation automatique. Après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong> font entendre les deux accords, et <strong>Écouter la basse</strong> ne joue que la basse. À l’<strong>Examen de catégorie</strong>, tu as un seul essai par question.</p>
      </div>
    `,
    es: `
      <h3>Encontrar el acorde que falta (mayor &amp; menor)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Mayor • Objetivo: compás 4</h5>
          <p>Los compases 1 a 3 establecen la tonalidad mayor. Escucha los cuatro acordes y elige la armonía que falta en el <strong>compás 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mayor • Compás aleatorio (1–4)</h5>
          <p>El signo de interrogación se desplaza por los compases 1 a 4. Aunque el compás 1 esté oculto, sigue visible una referencia de tónica (<strong>I</strong>).</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Menor • Objetivo: compás 4</h5>
          <p>Los mismos ejercicios en tonalidades menores reales (p. ej., <code>i–iv–V</code>): escucha tres compases de contexto e identifica la 4.ª función.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Menor • Compás aleatorio (1–4)</h5>
          <p>El compás oculto varía del 1 al 4; al menos una tónica menor (<strong>i</strong>) sigue visible en pantalla para orientar al oído.</p>
        </div>
      </div>

      <h3>Niveles de dificultad (mayor &amp; menor)</h3>
      <ul class="article-steps-list">
        <li><strong>Nivel 1 – Bases (I–V / i–V):</strong> Los cuatro pilares esenciales: <code>I, IV, V, vi</code> en mayor o <code>i, iv, V, VI</code> en menor.</li>
        <li><strong>Nivel 2 – Diatónico (ii–vi / ii°–VII):</strong> Todos los grados diatónicos principales (mayor con <code>ii</code> &amp; <code>iii</code>; menor con <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Nivel 3 – Ampliado (V/V / N6):</strong> Introduce <code>V7</code>, la dominante secundaria <code>V/V</code> y el acorde napolitano <code>N6</code> en menor.</li>
        <li><strong>Nivel 4 – Jazz &amp; tritono (♭II7 / iiø7):</strong> Vocabulario completo hasta la sustitución tritonal <code>♭II7</code> y el <code>ii–V</code> menor (<code>iiø7</code>).</li>
        <li><strong>Nivel 5 – Inversiones (I⁶, I⁶₄–V, V⁶₅ …):</strong> nombra el acorde <em>y</em> su posición: acordes de sexta (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), de quinta y sexta (<code>ii⁶₅</code>, <code>V⁶₅</code>) y el seis-cuatro cadencial <code>I⁶₄</code> antes de la dominante, a cuatro voces con línea de bajo conducida (menor: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Reconocer las cadencias</h3>
      <p>Aquí los compases 3 y 4 están ocultos. Tú decides <strong>cómo termina la frase</strong>. <strong>Cadencia auténtica</strong> (<code>V → I</code>, llegada), <strong>semicadencia</strong> (<code>… → V</code>, abierta), <strong>cadencia rota</strong> (<code>V → vi</code> o <code>V → VI</code>, sorpresa) y <strong>cadencia plagal</strong> (<code>IV → I</code> o <code>iv → i</code>, como un «Amén»). El nivel 1 empieza con auténtica y semicadencia; el nivel 4 mezcla las cuatro con inversiones y seis-cuatro cadencial. En menor siempre suena la dominante mayor con su sensible.</p>

      <h3>Reconocer la modulación</h3>
      <p>Cuatro acordes establecen la tonalidad inicial y otros cuatro conducen a la nueva. Desde do mayor, la dominante lleva a sol mayor, la subdominante a fa mayor y la relativa a la menor. Desde la menor se llega a mi menor, re menor y do mayor. Los dos últimos acordes confirman la nueva tónica.</p>

      <h3>Más ejercicios</h3>
      <ul class="article-steps-list">
        <li><strong>Cadencias y acordes:</strong> Oyes la tónica y después la cadencia. Elige primero el tipo de cadencia y luego los acordes.</li>
        <li><strong>¿Qué acorde encaja?</strong> Escucha una melodía corta y elige un acorde para cada compás. «Escuchar» incluye tus acordes. A menudo encajan varios, y después de comprobar puedes escuchar otro acompañamiento.</li>
        <li><strong>Progresiones de jazz:</strong> Escucha la tónica y después la progresión. Completa los acordes que faltan, desde <code>ii–V–I</code> hasta la sustitución tritonal.</li>
        <li><strong>Dictado de progresiones:</strong> Escribe progresiones a cuatro voces. Al principio bastan los símbolos, después se añaden la inversión, el bajo y la voz superior.</li>
      </ul>

      <h3>¿Grados o funciones?</h3>
      <p>Encima de la lista de niveles (o en Ajustes, en «Notación de acordes») cambias entre números romanos (<code>I – IV – V</code>) y símbolos funcionales alemanes (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, en menor <code>t – s – D</code>). Un número en subíndice indica el bajo (<code>T₃</code> = tercera en el bajo). Tu progreso no cambia.</p>

      <div class="article-highlight-box">
        <h4>Controles, solo escucha &amp; examen</h4>
        <p>En la parte superior de la escena, ajusta <strong>Tonalidad</strong> y <strong>Tempo (BPM)</strong>. Debajo, <strong>Tónica (I)</strong> / <strong>Tónica (i)</strong> y <strong>Volver a escuchar el acorde</strong> anclan tu oído; el botón <strong>Bucle</strong> repite de forma continua y <strong>Solo escucha</strong> pasa los ejercicios con revelación automática. Tras un error, <strong>Tu elección</strong> y <strong>Buscado</strong> reproducen los dos acordes, y <strong>Escuchar el bajo</strong> toca solo el bajo. En el <strong>Examen de categoría</strong> tienes un intento por pregunta.</p>
      </div>
    `,
    it: `
      <h3>Trovare l’accordo mancante (maggiore &amp; minore)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Maggiore • Obiettivo: battuta 4</h5>
          <p>Le battute da 1 a 3 stabiliscono la tonalità maggiore. Ascolta i quattro accordi e scegli l’armonia mancante nella <strong>battuta 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Maggiore • Battuta casuale (1–4)</h5>
          <p>Il punto interrogativo si sposta tra le battute 1 e 4. Anche quando la battuta 1 è nascosta, resta visibile un riferimento di tonica (<strong>I</strong>).</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Minore • Obiettivo: battuta 4</h5>
          <p>Gli stessi esercizi in vere tonalità minori (es. <code>i–iv–V</code>): ascolta tre battute di contesto e identifica la 4ª funzione.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Minore • Battuta casuale (1–4)</h5>
          <p>La battuta nascosta varia da 1 a 4; almeno una tonica minore (<strong>i</strong>) rimane visibile sullo schermo per orientare il tuo orecchio.</p>
        </div>
      </div>

      <h3>Livelli di difficoltà (maggiore &amp; minore)</h3>
      <ul class="article-steps-list">
        <li><strong>Livello 1 – Basi (I–V / i–V):</strong> I quattro pilastri essenziali: <code>I, IV, V, vi</code> in maggiore oppure <code>i, iv, V, VI</code> in minore.</li>
        <li><strong>Livello 2 – Diatonico (ii–vi / ii°–VII):</strong> Tutti i gradi diatonici principali (maggiore con <code>ii</code> &amp; <code>iii</code>; minore con <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Livello 3 – Esteso (V/V / N6):</strong> Introduce <code>V7</code>, la dominante secondaria <code>V/V</code> e l’accordo napoletano <code>N6</code> in minore.</li>
        <li><strong>Livello 4 – Jazz &amp; tritono (♭II7 / iiø7):</strong> Vocabolario completo fino alla sostituzione di tritono <code>♭II7</code> e al <code>ii–V</code> minore (<code>iiø7</code>).</li>
        <li><strong>Livello 5 – Rivolti (I⁶, I⁶₄–V, V⁶₅ …):</strong> riconosci l’accordo <em>e</em> la posizione: accordi di sesta (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), di quinta e sesta (<code>ii⁶₅</code>, <code>V⁶₅</code>) e la quarta e sesta di cadenza <code>I⁶₄</code> prima della dominante – a quattro voci con basso condotto (minore: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Riconoscere le cadenze</h3>
      <p>Qui le battute 3 e 4 sono nascoste. Stabilisci <strong>come finisce la frase</strong>. <strong>Cadenza perfetta</strong> (<code>V → I</code>, arrivo), <strong>cadenza sospesa</strong> (<code>… → V</code>, aperta), <strong>cadenza d’inganno</strong> (<code>V → vi</code> o <code>V → VI</code>, sorpresa) e <strong>cadenza plagale</strong> (<code>IV → I</code> o <code>iv → i</code>, come un «Amen»). Il livello 1 inizia con perfetta e sospesa, il livello 4 mescola tutte e quattro con rivolti e quarta e sesta di cadenza. In minore si sente sempre la dominante maggiore con la sensibile.</p>

      <h3>Riconosci la modulazione</h3>
      <p>Quattro accordi stabiliscono la tonalità iniziale e altri quattro portano alla nuova. Da do maggiore, la dominante porta a sol maggiore, la sottodominante a fa maggiore e la relativa a la minore. Da la minore si passa a mi minore, re minore e do maggiore. Gli ultimi due accordi confermano la nuova tonica.</p>

      <h3>Altri esercizi</h3>
      <ul class="article-steps-list">
        <li><strong>Cadenze e accordi:</strong> Senti la tonica e poi la cadenza. Scegli prima il tipo di cadenza, poi gli accordi.</li>
        <li><strong>Quale accordo si adatta?</strong> Ascolta una breve melodia e scegli un accordo per ogni battuta. «Riproduci» include i tuoi accordi. Spesso se ne adattano diversi, e dopo la verifica puoi ascoltare un altro accompagnamento.</li>
        <li><strong>Progressioni jazz:</strong> Ascolta la tonica e poi la progressione. Completa gli accordi mancanti, da <code>ii–V–I</code> alla sostituzione di tritono.</li>
        <li><strong>Dettato di progressioni:</strong> Scrivi progressioni a quattro voci. All’inizio bastano i simboli, poi si aggiungono rivolto, basso e voce superiore.</li>
      </ul>

      <h3>Gradi o funzioni?</h3>
      <p>Sopra l’elenco dei livelli (o nelle impostazioni, alla voce «Notazione degli accordi») passi dai numeri romani (<code>I – IV – V</code>) ai simboli funzionali tedeschi (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in minore <code>t – s – D</code>). Un numero in pedice indica il basso (<code>T₃</code> = terza al basso). I tuoi progressi restano invariati.</p>

      <div class="article-highlight-box">
        <h4>Comandi, solo ascolto &amp; esame</h4>
        <p>In alto nella schermata puoi regolare <strong>Tonalità</strong> e <strong>Tempo (BPM)</strong>. Sotto, <strong>Tonica (I)</strong> / <strong>Tonica (i)</strong> e <strong>Riascolta l’accordo</strong> ancorano il tuo orecchio; il pulsante <strong>Loop</strong> ripete in modo continuo e <strong>Solo ascolto</strong> fa scorrere gli esercizi con rivelazione automatica. Dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong> fanno sentire i due accordi, e <strong>Ascolta il basso</strong> suona solo il basso. Nell’<strong>Esame di categoria</strong> hai un tentativo per domanda.</p>
      </div>
    `,
    nl: `
      <h3>Het ontbrekende akkoord vinden (majeur &amp; mineur)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Majeur • Laatste akkoord zoeken</h5>
          <p>Maten 1–3 zijn zichtbaar om de majeurtoonsoort neer te zetten. Luister naar alle vier de maten en kies het ontbrekende akkoord voor <strong>maat 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Majeur • Willekeurige maat (1–4)</h5>
          <p>Het vraagteken verplaatst zich willekeurig over maat 1–4. Zelfs als maat 1 verborgen is, blijft een zichtbare tonica (<strong>I</strong>) staan als houvast voor je gehoor.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Mineur • Laatste akkoord zoeken</h5>
          <p>Dezelfde oefeningen in context in echte mineurtoonsoorten (bijv. <code>i–iv–V</code>): luister naar drie maten context en kies het ontbrekende mineurakkoord in <strong>maat 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mineur • Willekeurige maat (1–4)</h5>
          <p>De verborgen maat verschuift ergens tussen maat 1–4; er blijft altijd minstens één zichtbare mineurtonica (<strong>i</strong>) op het scherm voor duidelijke oriëntatie.</p>
        </div>
      </div>

      <h3>Moeilijkheidsgraden (majeur &amp; mineur)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1 – Basis (I–V / i–V):</strong> De vier basispijlers: <code>I, IV, V, vi</code> in majeur, of <code>i, iv, V, VI</code> in mineur.</li>
        <li><strong>Niveau 2 – Diatonisch (ii–vi / ii°–VII):</strong> Alle toonladdereigen trappen (in majeur komen <code>ii</code> &amp; <code>iii</code> erbij; in mineur <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Niveau 3 – Uitgebreid (V/V / N6):</strong> Voegt het dominantseptiemakkoord (<code>V7</code>) en tussendominant <code>V/V</code> toe, plus het Napolitaanse sextakkoord <code>N6</code> in mineur.</li>
        <li><strong>Niveau 4 – Jazz &amp; tritonus (♭II7 / iiø7):</strong> Volledig harmonisch palet tot en met tritonussubstitutie <code>♭II7</code> en mineur <code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Niveau 5 – Omkeringen (I⁶, I⁶₄–V, V⁶₅ …):</strong> Benoem het akkoord <em>én</em> de ligging: eerste omkeringen (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kwintsextakkoorden (<code>ii⁶₅</code>, <code>V⁶₅</code>) en het cadens-kwartsextakkoord <code>I⁶₄</code> vóór de dominant – in vierstemmige zetting met een leidende baslijn (mineur: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Cadenssluitingen herkennen</h3>
      <p>Hier zijn maat 3 en 4 verborgen. Jij bepaalt <strong>hoe de frase eindigt</strong>. <strong>Authentieke cadens</strong> (<code>V → I</code>, afgerond), <strong>halve cadens</strong> (<code>… → V</code>, open), <strong>bedrieglijke cadens</strong> (<code>V → vi</code> of <code>V → VI</code>, verrassend) en <strong>plagale cadens</strong> (<code>IV → I</code> of <code>iv → i</code>, zoals een “Amen”). Niveau 1 begint met authentieke en halve cadensen, niveau 4 mengt alle vier met omkeringen en het cadens-kwartsextakkoord. In mineur hoor je altijd de majeurdominant met zijn leidtoon.</p>

      <h3>De modulatie herkennen</h3>
      <p>Vier akkoorden zetten de begintoonsoort neer. Vier andere leiden naar een nieuwe toonsoort. Vanuit C-majeur is de dominanttoonsoort G-majeur, de subdominant F-majeur en de parallel a-mineur. Vanuit a-mineur zijn de doelen e-mineur, d-mineur en C-majeur. De laatste twee akkoorden bevestigen de nieuwe tonica.</p>

      <h3>Meer oefeningen</h3>
      <ul class="article-steps-list">
        <li><strong>Sluitingen en akkoorden:</strong> Je hoort eerst de tonica, daarna het slot. Benoem eerst het type cadens, daarna de akkoorden.</li>
        <li><strong>Welk akkoord past?</strong> Luister naar een korte melodie en kies bij elke maat een akkoord. “Afspelen” speelt jouw akkoorden mee. Vaak passen er meerdere, en na het controleren kun je een andere begeleiding beluisteren.</li>
        <li><strong>Jazzprogressies:</strong> Luister naar de tonica en daarna naar de progressie. Vul de ontbrekende akkoorden in, van <code>ii–V–I</code> tot de tritonussubstitutie.</li>
        <li><strong>Akkoordprogressiedictee:</strong> Noteer vierstemmige akkoordprogressies. In het begin volstaan de symbolen, later voeg je omkering, bas en sopraan toe.</li>
      </ul>

      <h3>Trappen of functies?</h3>
      <p>Boven de niveaulijst (of in Instellingen onder “Akkoordlabels”) schakel je tussen Romeinse cijfers (<code>I – IV – V</code>) en Duitse functiesymbolen (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in mineur <code>t – s – D</code>). Een subscriptcijfer geeft de basnoot aan (<code>T₃</code> = terts in de bas). Je voortgang blijft hetzelfde.</p>

      <div class="article-highlight-box">
        <h4>Bediening, Alleen luisteren &amp; toets</h4>
        <p>Boven het oefenveld pas je altijd <strong>Toonsoort</strong> en <strong>Tempo (BPM)</strong> aan. Daaronder geven <strong>Tonica (I)</strong> / <strong>Tonica (i)</strong> en <strong>Akkoord opnieuw</strong> je gehoor houvast; onderaan herhaalt <strong>Loop</strong> doorlopend en speelt en toont <strong>Alleen luisteren</strong> de oplossingen automatisch. Na een fout spelen <strong>Jouw keuze</strong> en <strong>Gezocht</strong> beide akkoorden ter vergelijking, en speelt <strong>Basnoot horen</strong> alleen de bas. Het <strong>Categorie-examen</strong> geeft je één poging per vraag.</p>
      </div>
    `,
    da: `
      <h3>Finde den manglende akkord (dur og mol)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dur • Sidste akkord mangler</h5>
          <p>Takt 1–3 er synlige og etablerer durtonearten. Du hører alle fire takter og bestemmer den manglende akkord for <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dur • Tilfældig takt (1–4)</h5>
          <p>Spørgsmålstegnet flytter sig tilfældig til takt 1, 2, 3 eller 4. Selv når takt 1 er skjult, bliver det altid stående en synlig tonika (<strong>I</strong>) som støtte.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Mol • Sidste akkord mangler</h5>
          <p>De samme lytteopgaver i ægte moltonearter (f.eks. <code>i–iv–V</code>): Hør tre takter med kontekst og vælg den manglende molfunktion i <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mol • Tilfældig takt (1–4)</h5>
          <p>Spørgsmålstegnet står et sted i takt 1–4; for tryg orientering bliver det altid mindst én synlig moltonika (<strong>i</strong>) stående i nodesystemet.</p>
        </div>
      </div>

      <h3>Sværhedsgrader (dur og mol)</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1 – Grundlæggende (I–V / i–V):</strong> De fire grundpilarer: i dur <code>I, IV, V, vi</code>, i mol <code>i, iv, V, VI</code>.</li>
        <li><strong>Niveau 2 – Diatonisk (ii–vi / ii°–VII):</strong> Alle skalaegne trin (i dur inklusive <code>ii</code> og <code>iii</code>; i mol inklusive <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Niveau 3 – Udvidet (V/V og N6)</strong> Ud over <code>V7</code> og bidominanten <code>V/V</code> kan du i mol høre den neapolitanske sekstakkord <code>N6</code>.</li>
        <li><strong>Niveau 4 – Jazz og tritonus (♭II7 / iiø7):</strong> Fuldt omfang helt op til tritonussubstitution <code>♭II7</code> samt mol-<code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Niveau 5 – Omvendinger (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestem akkord <em>og</em> stilling: sekstakkorder (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsekstakkorder (<code>ii⁶₅</code>, <code>V⁶₅</code>) og kvartsekstforudholdet <code>I⁶₄</code> før dominanten – i firstemmig sats med ført bastemme (mol: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Genkende slutningstyper</h3>
      <p>Her er takt 3 og 4 skjult. Du bestemmer <strong>hvordan frasen slutter</strong>. <strong>Helslutning</strong> (<code>V → I</code>, fremme i mål), <strong>halvslutning</strong> (<code>… → V</code>, åben), <strong>skuffende slutning</strong> (<code>V → vi</code> eller <code>V → VI</code>, overraskende) og <strong>plagal slutning</strong> (<code>IV → I</code> eller <code>iv → i</code>, som et »amen«). Niveau 1 starter med hel- og halvslutning, mens niveau 4 blander alle fire med omvendinger og kvartsekstforudhold. I mol klinger altid durdominanten med ledetone.</p>

      <h3>Genkende modulation</h3>
      <p>Fire akkorder befæster udgangstonearten. Fire til fører til en ny toneart. Fra c-dur fører dominanten til g-dur, subdominanten til f-dur og parallelen til a-mol. Fra a-mol er målene e-mol, d-mol og c-dur. De to sidste akkorder bekræfter den nye tonika.</p>

      <h3>Flere øvelser</h3>
      <ul class="article-steps-list">
        <li><strong>Kadence og akkorder:</strong> Efter tonika hører du slutningen. Bestem først kadencetypen, derefter akkorderne.</li>
        <li><strong>Hvilken akkord passer?</strong> Lyt til en kort melodi, og vælg en akkord til hver takt. »Afspil« tager dine akkorder med. Ofte passer flere, og når du har tjekket, kan du høre et andet akkompagnement.</li>
        <li><strong>Jazzprogressioner:</strong> Hør tonika og derefter akkordfølgen. Fyld ind de manglende akkorder, fra <code>ii–V–I</code> til tritonussubstitution.</li>
        <li><strong>Akkordfølge-diktat:</strong> Noder firstemmige akkordfølger. I starten holder det med symbolerne, senere kommer stilling, bas og overstemme i tillæg.</li>
      </ul>

      <h3>Trin eller funktioner?</h3>
      <p>Over niveaulisten (eller i indstillingerne under »Akkordbetegnelse«) veksler du mellem romertalstrin (<code>I – IV – V</code>) og funktionssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i mol <code>t – s – D</code>). Et sænket tal angiver bastonen (<code>T₃</code> = terts i bassen). Dine fremskridt forbliver uændret.</p>

      <div class="article-highlight-box">
        <h4>Styring, Kun lyt og prøve</h4>
        <p>Øverst i opgavefeltet vælger du <strong>Toneart</strong> og <strong>Tempo (BPM)</strong>. Nedenfor giver <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> og <strong>Akkord igen</strong> dig tryg støtte; til venstre slår <strong>Løkke-knappen</strong> på gentagelse, og til højre starter <strong>Lyt kun</strong> automatisk gennemspilning. Efter en fejl kan du med <strong>Dit valg</strong> og <strong>Facit</strong> høre begge akkorder sammenlignet, og <strong>Hør bastone</strong> spiller kun bassen. I <strong>kategoriprøven</strong> har du ét forsøg per spørgsmål.</p>
      </div>
    `,
    no: `
      <h3>Finne den manglende akkorden (dur og moll)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dur • Siste akkord mangler</h5>
          <p>Takt 1–3 er synlige og etablerer durtonearten. Du hører alle fire taktene og bestemmer den manglende akkorden for <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dur • Tilfeldig takt (1–4)</h5>
          <p>Spørsmålstegnet flytter seg tilfeldig til takt 1, 2, 3 eller 4. Selv når takt 1 er skjult, blir det alltid stående en synlig tonika (<strong>I</strong>) som støtte.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Moll • Siste akkord mangler</h5>
          <p>De samme lytteoppgavene i ekte molltonearter (f.eks. <code>i–iv–V</code>): Hør tre takter med kontekst og velg den manglende mollfunksjonen i <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Moll • Tilfeldig takt (1–4)</h5>
          <p>Spørsmålstegnet står et sted i takt 1–4; for trygg orientering blir det alltid minst én synlig molltonika (<strong>i</strong>) stående i notesystemet.</p>
        </div>
      </div>

      <h3>Vanskelighetsgrader (dur og moll)</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1 – Grunnleggende (I–V / i–V):</strong> De fire grunnpilarene: i dur <code>I, IV, V, vi</code>, i moll <code>i, iv, V, VI</code>.</li>
        <li><strong>Nivå 2 – Diatonisk (ii–vi / ii°–VII):</strong> Alle skalaegne trinn (i dur inkludert <code>ii</code> og <code>iii</code>; i moll inkludert <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Nivå 3 – Utvidet (V/V / N6):</strong> I tillegg til <code>V7</code> og bidominanten <code>V/V</code> dukker neapolitaneren <code>N6</code> opp i moll.</li>
        <li><strong>Nivå 4 – Jazz og tritonus (♭II7 / iiø7):</strong> Fullt omfang helt opp til tritonussubstitusjon <code>♭II7</code> samt moll-<code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Nivå 5 – Omvendinger (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestem akkord <em>og</em> stilling: sekstakkorder (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsekstakkorder (<code>ii⁶₅</code>, <code>V⁶₅</code>) og kvartsekstforholdningen <code>I⁶₄</code> før dominanten – i firstemmig sats med ført basstemme (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Gjenkjenne kadenstyper</h3>
      <p>Her er takt 3 og 4 skjult. Du bestemmer <strong>hvordan frasen slutter</strong>. <strong>Helkadens</strong> (<code>V → I</code>, fremme i mål), <strong>halvkadens</strong> (<code>… → V</code>, åpen), <strong>skuffende kadens</strong> (<code>V → vi</code> eller <code>V → VI</code>, overraskende) og <strong>plagalkadens</strong> (<code>IV → I</code> eller <code>iv → i</code>, som et «amen»). Nivå 1 starter med hel- og halvkadens, mens nivå 4 blander alle fire med omvendinger og kvartsekstforholdning. I moll klinger alltid durdominanten med ledetone.</p>

      <h3>Gjenkjenne modulasjon</h3>
      <p>Fire akkorder befester utgangstonearten. Fire til fører til en ny toneart. Fra C-dur fører dominanten til G-dur, subdominanten til F-dur og parallellen til a-moll. Fra a-moll er målene e-moll, d-moll og C-dur. De to siste akkordene bekrefter den nye tonikaen.</p>

      <h3>Flere øvelser</h3>
      <ul class="article-steps-list">
        <li><strong>Kadens og akkorder:</strong> Etter tonika hører du slutningen. Bestem først kadenstypen, deretter akkordene.</li>
        <li><strong>Hvilken akkord passer?</strong> Lytt til en kort melodi og velg en akkord til hver takt. «Spill av» tar med akkordene dine. Ofte passer flere, og når du har sjekket, kan du høre et annet akkompagnement.</li>
        <li><strong>Jazzprogresjoner:</strong> Hør tonika og deretter akkordrekken. Fyll inn de manglende akkordene, fra <code>ii–V–I</code> til tritonussubstitusjon.</li>
        <li><strong>Akkordrekke-diktat:</strong> Noter firstemmige akkordrekker. I starten holder det med symbolene, senere kommer stilling, bass og overstemme i tillegg.</li>
      </ul>

      <h3>Trinn eller funksjoner?</h3>
      <p>Over nivålisten (eller i innstillingene under «Akkordbetegnelse») veksler du mellom romertallstrinn (<code>I – IV – V</code>) og funksjonssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i moll <code>t – s – D</code>). Et senket tall angir basstonen (<code>T₃</code> = ters i bassen). Fremgangen din forblir uendret.</p>

      <div class="article-highlight-box">
        <h4>Styring, Bare lytt og prøve</h4>
        <p>Øverst i oppgavefeltet velger du <strong>Toneart</strong> og <strong>Tempo (BPM)</strong>. Nedenfor gir <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> og <strong>Akkord på nytt</strong> deg trygg støtte; til venstre slår <strong>Sløyfe-knappen</strong> på gjentakelse, og til høyre starter <strong>Bare lytt</strong> automatisk gjennomspilling. Etter en feil kan du med <strong>Ditt valg</strong> og <strong>Fasit</strong> høre begge akkordene sammenlignet, og <strong>Hør basstone</strong> spiller bare bassen. I <strong>kategoriprøven</strong> har du ett forsøk per spørsmål.</p>
      </div>
    `,
    pl: `
      <h3>Szukanie brakującego akordu (dur i moll)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dur • Cel: Takt 4</h5>
          <p>Takty 1–3 są odkryte i osadzają tonację durową. Posłuchaj czterech taktów i wskaż brakującą funkcję w <strong>4. takcie</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dur • Losowy takt (1–4)</h5>
          <p>Znak zapytania ląduje w dowolnym takcie 1–4. Nawet gdy zakryty jest 1. takt, widoczna Tonika (<strong>I</strong>) utrzymuje punkt odniesienia.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Moll • Cel: Takt 4</h5>
          <p>Takie same zadania w tonacjach molowych (np. <code>i–iv–V</code>): wysłuchaj trzech taktów kontekstu i wskaż akord dla <strong>4. taktu</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Moll • Losowy takt (1–4)</h5>
          <p>Szukany takt zmienia położenie w obrębie 1–4; co najmniej jedna widoczna Tonika molowa (<strong>i</strong>) zawsze orientuje słuch.</p>
        </div>
      </div>

      <h3>Poziomy trudności (dur i moll)</h3>
      <ul class="article-steps-list">
        <li><strong>Poziom 1 — Podstawy (I–V / i–V):</strong> Cztery filary: w dur <code>I, IV, V, vi</code>, w moll <code>i, iv, V, VI</code>.</li>
        <li><strong>Poziom 2 — Diatonika (ii–vi / ii°–VII):</strong> Wszystkie główne stopnie skali (w dur także <code>ii</code> i <code>iii</code>; w moll <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Poziom 3 — Rozszerzony (V/V / N6):</strong> Dochodzą <code>V7</code>, dominanta wtrącona <code>V/V</code> oraz w moll akord neapolitański <code>N6</code>.</li>
        <li><strong>Poziom 4 — Jazz i tryton (♭II7 / iiø7):</strong> Pełny zakres aż po substytut trytonowy <code>♭II7</code> oraz molowe <code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Poziom 5 — Przewroty (I⁶, I⁶₄–V, V⁶₅ …):</strong> rozpoznaj akord <em>i</em> jego przewrót: akordy sekstowe (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kwintsekstowe (<code>ii⁶₅</code>, <code>V⁶₅</code>) i kwartsekstakord kadencyjny <code>I⁶₄</code> przed dominantą – czterogłosowo z prowadzoną linią basu (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Rozpoznawanie kadencji</h3>
      <p>Tutaj takty 3 i 4 są zakryte. Ustalasz, <strong>jak kończy się fraza</strong>. <strong>Kadencja doskonała</strong> (<code>V → I</code>, na miejscu), <strong>półkadencja</strong> (<code>… → V</code>, otwarta), <strong>kadencja zwodnicza</strong> (<code>V → vi</code> lub <code>V → VI</code>, niespodzianka) i <strong>kadencja plagalna</strong> (<code>IV → I</code> lub <code>iv → i</code>, jak „Amen”). Poziom 1 zaczyna się od doskonałej i półkadencji, poziom 4 łączy wszystkie cztery z przewrotami i kwartsekstakordem kadencyjnym. W moll zawsze brzmi dominanta durowa z dźwiękiem prowadzącym.</p>

      <h3>Rozpoznaj modulację</h3>
      <p>Cztery akordy ustalają tonację początkową, a kolejne cztery prowadzą do nowej. Z C-dur dominanta prowadzi do G-dur, subdominanta do F-dur, a tonacja równoległa to a-moll. Z a-moll celami są e-moll, d-moll i C-dur. Ostatnie dwa akordy potwierdzają nową tonikę.</p>

      <h3>Inne ćwiczenia</h3>
      <ul class="article-steps-list">
        <li><strong>Kadencje i akordy:</strong> Słyszysz tonikę, a potem kadencję. Najpierw wybierz rodzaj kadencji, potem akordy.</li>
        <li><strong>Który akord pasuje?</strong> Posłuchaj krótkiej melodii i wybierz akord do każdego taktu. „Odtwórz” gra też twoje akordy. Często pasuje kilka, a po sprawdzeniu możesz posłuchać innego akompaniamentu.</li>
        <li><strong>Progresje jazzowe:</strong> Posłuchaj toniki, a potem progresji. Uzupełnij brakujące akordy, od <code>ii–V–I</code> po substytucję trytonową.</li>
        <li><strong>Dyktando pochodów akordów:</strong> Zapisuj czterogłosowe pochody akordów. Na początku wystarczą symbole, później dochodzą przewrót, bas i głos górny.</li>
      </ul>

      <h3>Stopnie czy funkcje?</h3>
      <p>Nad listą poziomów (albo w ustawieniach w punkcie „Oznaczenia akordów”) przełączasz między cyframi rzymskimi (<code>I – IV – V</code>) a symbolami funkcji (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, w moll <code>t – s – D</code>). Liczba w indeksie dolnym oznacza bas (<code>T₃</code> = tercja w basie). Twoje postępy pozostają bez zmian.</p>

      <div class="article-highlight-box">
        <h4>Sterowanie, Tryb słuchania i Egzamin</h4>
        <p>U góry zmienisz <strong>Tonację</strong> i <strong>Tempo (BPM)</strong>. Poniżej przyciski <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> oraz <strong>Powtórz akord</strong> dają bezpośrednie oparcie; <strong>Pętla</strong> zapętla odsłuch, a <strong>Tylko słuchaj</strong> prowadzi serię z automatycznym odkryciem odpowiedzi. Po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba akordy, a <strong>Posłuchaj basu</strong> gra sam bas. W <strong>Egzaminie kategorii</strong> masz jedną próbę na pytanie.</p>
      </div>
    `,
    cs: `
      <h3>Najít chybějící akord (dur a moll)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dur • Hledá se poslední akord</h5>
          <p>Takty 1–3 jsou vidět a upevňují durovou tóninu. Slyšíš všechny čtyři takty a určíš chybějící akord pro <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dur • Náhodný takt (1–4)</h5>
          <p>Otazník se náhodně přesouvá na takt 1, 2, 3 nebo 4. I když se hledá takt 1, vždycky zůstane viditelná jedna tónika (<strong>I</strong>).</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Moll • Hledá se poslední akord</h5>
          <p>Stejné poslechové úlohy ve skutečných mollových tóninách (např. <code>i–iv–V</code>): poslechni si tři takty kontextu a zvol chybějící mollovou funkci v <strong>taktu 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Moll • Náhodný takt (1–4)</h5>
          <p>Otazník je někde v taktech 1–4; pro jistou orientaci zůstává v zápisu vždy aspoň jedna viditelná mollová tónika (<strong>i</strong>).</p>
        </div>
      </div>

      <h3>Úrovně obtížnosti (dur a moll)</h3>
      <ul class="article-steps-list">
        <li><strong>Úroveň 1 – Základ (I–V / i–V):</strong> Čtyři základní pilíře: v dur <code>I, IV, V, vi</code>, v moll <code>i, iv, V, VI</code>.</li>
        <li><strong>Úroveň 2 – Diatonické (ii–vi / ii°–VII):</strong> Všechny hlavní stupně patřící do tóniny (v dur včetně <code>ii</code> a <code>iii</code>; v moll včetně <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Úroveň 3 – Rozšířené (V/V / N6):</strong> Vedle <code>V7</code> a mimotonální dominanty <code>V/V</code> se v moll objeví neapolský sextakord <code>N6</code>.</li>
        <li><strong>Úroveň 4 – Jazz a tritón (♭II7 / iiø7):</strong> Plný rozsah až po tritónovou substituci <code>♭II7</code> a mollové <code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Úroveň 5 – Obraty (I⁶, I⁶₄–V, V⁶₅ …):</strong> Určit akord <em>i</em> obrat: sextakordy (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsextakordy (<code>ii⁶₅</code>, <code>V⁶₅</code>) a průtažný kvartsextakord <code>I⁶₄</code> před dominantou – ve čtyřhlasé sazbě s vedeným basem (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Poznávání druhů závěrů</h3>
      <p>Tady jsou zakryté takty 3 a 4. Určuješ, <strong>jak fráze končí</strong>. <strong>Autentický závěr</strong> (<code>V → I</code>, doma), <strong>poloviční závěr</strong> (<code>… → V</code>, otevřený), <strong>klamný závěr</strong> (<code>V → vi</code> nebo <code>V → VI</code>, překvapivý) a <strong>plagální závěr</strong> (<code>IV → I</code> nebo <code>iv → i</code>, jako „amen“). Úroveň 1 začíná autentickým a polovičním závěrem, úroveň 4 míchá všechny čtyři s obraty a průtažným kvartsextakordem. V moll zní vždy durová dominanta s citlivým tónem.</p>

      <h3>Poznávání modulací</h3>
      <p>Čtyři akordy upevní výchozí tóninu. Další čtyři vedou do nové tóniny. Z C dur vede dominanta do G dur, subdominanta do F dur a paralelní tónina do a moll. Z a moll jsou cílem e moll, d moll a C dur. Poslední dva akordy novou tóniku potvrdí.</p>

      <h3>Další cvičení</h3>
      <ul class="article-steps-list">
        <li><strong>Závěr a akordy:</strong> Po tónice slyšíš závěr. Urči nejdřív druh závěru, potom akordy.</li>
        <li><strong>Který akord se hodí?</strong> Poslechni si krátkou melodii a ke každému taktu zvol akord. „Přehrát“ zahraje i tvoje akordy. Často se jich hodí víc a po kontrole si můžeš poslechnout jiný doprovod.</li>
        <li><strong>Jazzové spoje:</strong> Poslechni si tóniku a potom postup. Doplň chybějící akordy, od <code>ii–V–I</code> až po tritónovou substituci.</li>
        <li><strong>Diktát akordových postupů:</strong> Zapisuj čtyřhlasé akordové postupy. Na začátku stačí značky, později přibude obrat, bas a vrchní hlas.</li>
      </ul>

      <h3>Stupně, nebo funkce?</h3>
      <p>Nad výběrem úrovní (nebo v nastavení v části „Označení akordů“) přepínáš mezi římskými stupni (<code>I – IV – V</code>) a funkčními značkami (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, v moll <code>t – s – D</code>). Číslo dole udává basový tón (<code>T₃</code> = tercie v base). Tvůj postup přitom zůstává stejný.</p>

      <div class="article-highlight-box">
        <h4>Ovládání, Jen poslech a zkouška</h4>
        <p>Nahoře v poli úlohy zvolíš <strong>tóninu</strong> a <strong>tempo (BPM)</strong>. Dole ti dají přímou oporu <strong>Tónika (I)</strong> / <strong>Tónika (i)</strong> a <strong>Akord ještě jednou</strong>; vlevo zapíná <strong>tlačítko Smyčka</strong> nekonečné opakování, vpravo <strong>Jen poslech</strong> automatický průchod. Po omylu si pomocí <strong>Tvoje volba</strong> a <strong>Hledá se</strong> porovnáš oba akordy a <strong>Poslechnout basový tón</strong> zahraje jen bas. Ve <strong>zkoušce kategorie</strong> máš na každou otázku jeden pokus.</p>
      </div>
    `,
    tr: `
      <h3>Eksik akoru bul (majör &amp; minör)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Majör • Hedef: 4. ölçü</h5>
          <p>1'den 3'e kadar olan ölçüler majör tonu kurar. Dört akoru dinle ve <strong>4. ölçüdeki</strong> eksik armoniyi seç.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Majör • Rastgele ölçü (1–4)</h5>
          <p>Soru işareti 1. ile 4. ölçü arasında gezer. 1. ölçü gizlense bile ekranda bir tonik (<strong>I</strong>) referansı görünür kalır.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Minör • Hedef: 4. ölçü</h5>
          <p>Aynı çalışma gerçek minör tonlarda (ör. <code>i–iv–V</code>): üç ölçülük bağlamı dinle ve 4. işlevi belirle.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Minör • Rastgele ölçü (1–4)</h5>
          <p>Gizli ölçü 1'den 4'e kadar değişir; kulağına yön vermesi için en az bir minör tonik (<strong>i</strong>) ekranda görünür kalır.</p>
        </div>
      </div>

      <h3>Zorluk seviyeleri (majör &amp; minör)</h3>
      <ul class="article-steps-list">
        <li><strong>Seviye 1 – Temeller (I–V / i–V):</strong> Dört temel dayanak: majörde <code>I, IV, V, vi</code> veya minörde <code>i, iv, V, VI</code>.</li>
        <li><strong>Seviye 2 – Diyatonik (ii–vi / ii°–VII):</strong> Tüm ana diyatonik dereceler (majörde <code>ii</code> &amp; <code>iii</code>; minörde <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Seviye 3 – Genişletilmiş (V/V / N6):</strong> <code>V7</code>, ikincil dominant <code>V/V</code> ve minörde Napoliten akor <code>N6</code> eklenir.</li>
        <li><strong>Seviye 4 – Caz &amp; triton (♭II7 / iiø7):</strong> Triton ikamesi <code>♭II7</code> ve minör <code>ii–V</code> (<code>iiø7</code>) dahil tam sözlük.</li>
        <li><strong>Seviye 5 – Çevrimler (I⁶, I⁶₄–V, V⁶₅ …):</strong> Akoru <em>ve</em> pozisyonunu bul: altılı akorlar (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), beşli-altılı akorlar (<code>ii⁶₅</code>, <code>V⁶₅</code>) ve dominanttan önce kadans altı-dörtlüsü <code>I⁶₄</code> – yönlendirilmiş bas hattıyla dört sesli yazı (minör: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Kadans türlerini tanımak</h3>
      <p>Burada 3. ve 4. ölçü gizlidir. <strong>cümlenin nasıl bittiğini</strong> belirlersin. <strong>Tam kadans</strong> (<code>V → I</code>, vardı), <strong>yarım kadans</strong> (<code>… → V</code>, açık), <strong>aldatıcı kadans</strong> (<code>V → vi</code> ya da <code>V → VI</code>, sürpriz) ve <strong>plagal kadans</strong> (<code>IV → I</code> ya da <code>iv → i</code>, bir “Amin” gibi). Seviye 1 tam ve yarım kadansla başlar, seviye 4 dördünü çevrimler ve kadans altı-dörtlüsüyle karıştırır. Minörde her zaman yedenli majör dominant duyulur.</p>

      <h3>Modülasyonu tanı</h3>
      <p>İlk dört akor başlangıç tonunu belirler. Sonraki dört akor yeni tona götürür. Do majörde dominant Sol majöre, subdominant Fa majöre, ilgili minör ise La minöre götürür. La minörden hedefler Mi minör, Re minör ve Do majördür. Son iki akor yeni toniği doğrular.</p>

      <h3>Diğer alıştırmalar</h3>
      <ul class="article-steps-list">
        <li><strong>Kadanslar ve akorlar:</strong> Önce toniği, sonra kadansı duyarsın. Önce kadans türünü, sonra akorları seç.</li>
        <li><strong>Hangi akor uyar?</strong> Kısa bir melodi dinle ve her ölçüye bir akor seç. “Çal”, seçtiğin akorları da çalar. Çoğu zaman birkaçı uyar, kontrol ettikten sonra başka bir eşlik dinleyebilirsin.</li>
        <li><strong>Caz yürüyüşleri:</strong> Önce toniği, sonra yürüyüşü dinle. <code>ii–V–I</code>’den triton ikamesine kadar eksik akorları tamamla.</li>
        <li><strong>Akor dizisi diktesi:</strong> Dört sesli akor dizilerini yaz. Başta semboller yeterlidir, sonra çevrim, bas ve üst ses eklenir.</li>
      </ul>

      <h3>Dereceler mi, işlevler mi?</h3>
      <p>Seviye listesinin üstünde (ya da Ayarlar’da “Akor Gösterimi” altında) Roma rakamları (<code>I – IV – V</code>) ile Alman işlev sembolleri (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, minörde <code>t – s – D</code>) arasında geçiş yaparsın. Alt simge sayı bas sesini gösterir (<code>T₃</code> = basta üçlü). İlerlemen aynı kalır.</p>

      <div class="article-highlight-box">
        <h4>Kontroller, yalnızca dinleme &amp; sınav</h4>
        <p>Ekranın üstünde <strong>Ton</strong> ve <strong>Tempo (BPM)</strong> ayarlarını yapabilirsin. Altta <strong>Tonik (I)</strong> / <strong>Tonik (i)</strong> ve <strong>Akoru tekrar çal</strong> kulağını sabitler; <strong>Döngü</strong> kesintisiz tekrarlar, <strong>Yalnızca Dinle</strong> ise çözümleri otomatik göstererek ilerler. Bir hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong> iki akoru da çalar, <strong>Bas sesini dinle</strong> ise yalnızca bası çalar. <strong>Kategori Sınavı</strong>’nda her soru için tek hakkın vardır.</p>
      </div>
    `,
    uk: `
      <h3>Знайти пропущений акорд (мажор і мінор)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Мажор • Ціль: такт 4</h5>
          <p>Такти 1–3 відкриті й задають мажорну тональність. Послухай усі чотири такти й обери гармонію для <strong>4-го такту</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Мажор • Випадковий такт (1–4)</h5>
          <p>Знак питання рухається тактами 1–4. Навіть коли приховано 1-й такт, на екрані лишається видимий орієнтир Тоніки (<strong>I</strong>).</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Мінор • Ціль: такт 4</h5>
          <p>Ті самі вправи в мінорних тональностях (напр. <code>i–iv–V</code>): прослухай три такти контексту й обери функцію для <strong>4-го такту</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Мінор • Випадковий такт (1–4)</h5>
          <p>Прихований такт переміщується в межах 1–4; принаймні одна видима мінорна Тоніка (<strong>i</strong>) завжди тримає ладовий орієнтир.</p>
        </div>
      </div>

      <h3>Рівні складності (мажор і мінор)</h3>
      <ul class="article-steps-list">
        <li><strong>Рівень 1 — Основа (I–V / i–V):</strong> Чотири головні опори: у мажорі <code>I, IV, V, vi</code>, у мінорі <code>i, iv, V, VI</code>.</li>
        <li><strong>Рівень 2 — Діатоніка (ii–vi / ii°–VII):</strong> Усі основні діатонічні ступені (у мажорі також <code>ii</code> та <code>iii</code>; у мінорі <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Рівень 3 — Розширені (V/V / N6):</strong> Додаються <code>V7</code>, побічна домінанта <code>V/V</code> та неаполітанський акорд <code>N6</code> у мінорі.</li>
        <li><strong>Рівень 4 — Джаз і тритонова заміна (♭II7 / iiø7):</strong> Повний арсенал до тритонової заміни <code>♭II7</code> і мінорного <code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Рівень 5 — Обернення (I⁶, I⁶₄–V, V⁶₅ …):</strong> визнач акорд <em>і</em> його обернення: секстакорди (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), квінтсекстакорди (<code>ii⁶₅</code>, <code>V⁶₅</code>) і кадансовий квартсекстакорд <code>I⁶₄</code> перед домінантою – чотириголосно з ведучою басовою лінією (мінор: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Розпізнавання кадансів</h3>
      <p>Тут такти 3 і 4 приховані. Ти визначаєш, <strong>як закінчується фраза</strong>. <strong>Повний каданс</strong> (<code>V → I</code>, прибули), <strong>половинний каданс</strong> (<code>… → V</code>, відкрито), <strong>перерваний каданс</strong> (<code>V → vi</code> або <code>V → VI</code>, несподіванка) і <strong>плагальний каданс</strong> (<code>IV → I</code> або <code>iv → i</code>, як «Амінь»). Рівень 1 починається з повного й половинного, рівень 4 поєднує всі чотири з оберненнями та кадансовим квартсекстакордом. У мінорі завжди звучить мажорна домінанта зі ввідним тоном.</p>

      <h3>Розпізнай модуляцію</h3>
      <p>Перші чотири акорди утверджують початкову тональність, наступні чотири ведуть до нової. З до мажору домінанта веде в соль мажор, субдомінанта — у фа мажор, а паралельна тональність — ля мінор. З ля мінору цілі — мі мінор, ре мінор і до мажор. Останні два акорди підтверджують нову тоніку.</p>

      <h3>Інші вправи</h3>
      <ul class="article-steps-list">
        <li><strong>Каданси й акорди:</strong> Ти чуєш тоніку, а потім каданс. Спершу вибери вид кадансу, потім акорди.</li>
        <li><strong>Який акорд пасує?</strong> Послухай коротку мелодію і вибери акорд до кожного такту. «Слухати» відтворює і твої акорди. Часто пасує кілька, а після перевірки можна послухати інший супровід.</li>
        <li><strong>Джазові послідовності:</strong> Послухай тоніку, а потім послідовність. Доповни пропущені акорди, від <code>ii–V–I</code> до тритонової заміни.</li>
        <li><strong>Диктант акордових послідовностей:</strong> Записуй чотириголосі послідовності. Спочатку досить символів, згодом додаються обернення, бас і верхній голос.</li>
      </ul>

      <h3>Ступені чи функції?</h3>
      <p>Над списком рівнів (або в налаштуваннях у пункті «Позначення акордів») ти перемикаєшся між римськими цифрами (<code>I – IV – V</code>) і німецькими функційними символами (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, у мінорі <code>t – s – D</code>). Нижній індекс показує бас (<code>T₃</code> = терція в басу). Твій поступ не змінюється.</p>

      <div class="article-highlight-box">
        <h4>Керування, Режим слухання та Іспит</h4>
        <p>Над сценою обирай <strong>Тональність</strong> і <strong>Темп (BPM)</strong>. Унизу <strong>Тоніка (I)</strong> / <strong>Тоніка (i)</strong> та <strong>Ще раз акорд</strong> тримають опору; <strong>Повтор по колу</strong> зациклює зворот, а <strong>Лише слухати</strong> веде пасивний прогін із підказкою. Після помилки <strong>Твій вибір</strong> і <strong>Шукане</strong> відтворюють обидва акорди, а <strong>Почути басову ноту</strong> грає лише бас. В <strong>Іспиті категорії</strong> маєш одну спробу на запитання.</p>
      </div>
    `,
    ur: `
      <h3>غائب کورڈ تلاش کرنا (میجر اور مائنر)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>میجر • ہدف: بار 4</h5>
          <p>میجر کلید قائم کرنے کے لیے بار 1 تا 3 دکھائے جاتے ہیں۔ چاروں کورڈز سنیں اور <strong>بار 4</strong> کی غائب ہارمونی چنیں۔</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>میجر • بے ترتیب بار (1–4)</h5>
          <p>سوالیہ نشان بار 1 تا 4 میں کہیں بھی آ سکتا ہے۔ بار 1 چھپا ہو تب بھی ٹانک (<strong>I</strong>) کا نشان رہنمائی کے لیے موجود رہتا ہے۔</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>مائنر • ہدف: بار 4</h5>
          <p>حقیقی مائنر کلیدوں میں یہی مشق (مثلاً <code>i–iv–V</code>): تین بار سیاق سن کر <strong>بار 4</strong> کا مائنر کورڈ منتخب کریں۔</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>مائنر • بے ترتیب بار (1–4)</h5>
          <p>مطلوبہ بار 1–4 میں بدلتا رہتا ہے اور کم از کم ایک مائنر ٹانک (<strong>i</strong>) واضح نظر آتی رہتی ہے۔</p>
        </div>
      </div>

      <h3>مشکل کی سطحیں (میجر اور مائنر)</h3>
      <ul class="article-steps-list">
        <li><strong>لیول 1 – بنیادی ستون (I–V / i–V):</strong> چار کلیدی ستون: میجر میں <code>I, IV, V, vi</code> اور مائنر میں <code>i, iv, V, VI</code>۔</li>
        <li><strong>لیول 2 – ڈایاٹونک (ii–vi / ii°–VII):</strong> تمام ڈایاٹونک درجات (میجر میں <code>ii</code> اور <code>iii</code>؛ مائنر میں <code>ii°, III, v, V, VII</code>)۔</li>
        <li><strong>لیول 3 – توسیعی (V/V / N6):</strong> <code>V7</code>، سیکنڈری ڈومیننٹ <code>V/V</code> اور مائنر میں نیپولٹن <code>N6</code> شامل۔</li>
        <li><strong>لیول 4 – جاز اور ٹرائی ٹون (⁦♭II7 / iiø7⁩):</strong> ٹرائی ٹون متبادل <code>♭II7</code> اور مائنر <code>ii–V</code> (<code>iiø7</code>) تک مکمل ذخیرہ۔</li>
        <li><strong>لیول 5 – اُلٹاؤ (I⁶، I⁶₄–V، V⁶₅ …):</strong> کورڈ <em>اور</em> اس کی پوزیشن پہچانیں: سکستھ کورڈز (<code>I⁶</code>، <code>ii⁶</code>، <code>V⁶</code>)، فِفتھ-سکستھ کورڈز (<code>ii⁶₅</code>، <code>V⁶₅</code>) اور ڈومیننٹ سے پہلے کیڈنشل سکس-فور <code>I⁶₄</code> – رواں باس لائن کے ساتھ چار آوازی ترتیب میں (مائنر: <code>i⁶</code>، <code>ii°⁶</code>، <code>iiø⁶₅</code> …)۔</li>
      </ul>

      <h3>کیڈنس کی اقسام پہچانیں</h3>
      <p>یہاں بار 3 اور 4 چھپے ہوتے ہیں۔ آپ طے کرتے ہیں کہ <strong>جملہ کیسے ختم ہوتا ہے</strong>۔ <strong>مکمل کیڈنس</strong> (<code>V → I</code>، پہنچ گئے)، <strong>نصف کیڈنس</strong> (<code>… → V</code>، کھلا)، <strong>فریبی کیڈنس</strong> (<code>V → vi</code> یا <code>V → VI</code>، حیرت) اور <strong>پلیگل کیڈنس</strong> (<code>IV → I</code> یا <code>iv → i</code>، ”آمین“ کی طرح)۔ لیول 1 مکمل اور نصف کیڈنس سے شروع ہوتا ہے، لیول 4 چاروں کو اُلٹاؤ اور کیڈنشل سکس-فور کے ساتھ ملاتا ہے۔ مائنر میں ہمیشہ لیڈنگ ٹون والا میجر ڈومیننٹ سنائی دیتا ہے۔</p>

      <h3>سُر کی تبدیلی پہچانیں</h3>
      <p>پہلے چار کورڈ ابتدائی کی قائم کرتے ہیں اور اگلے چار نئی کی تک لے جاتے ہیں۔ سی میجر سے ڈومیننٹ جی میجر، سب ڈومیننٹ ایف میجر اور متعلقہ مائنر اے مائنر ہے۔ اے مائنر سے یہ ای مائنر، ڈی مائنر اور سی میجر ہیں۔ آخری دو کورڈ نئے بنیادی سُر کی تصدیق کرتے ہیں۔</p>

      <h3>مزید مشقیں</h3>
      <ul class="article-steps-list">
        <li><strong>اختتام اور کورڈ:</strong> آپ پہلے ٹانک اور پھر اختتام سنتے ہیں۔ پہلے کیڈنس کی قسم چنیں، پھر کورڈز۔</li>
        <li><strong>کون سا کورڈ موزوں ہے؟</strong> ایک مختصر دھن سنیں اور ہر بار کے لیے ایک کورڈ چنیں۔ «چلائیں» آپ کے کورڈ بھی ساتھ بجاتا ہے۔ اکثر کئی کورڈ موزوں ہوتے ہیں، اور جانچنے کے بعد آپ دوسری سنگت سن سکتے ہیں۔</li>
        <li><strong>جاز پروگریشنز:</strong> پہلے ٹانک اور پھر پروگریشن سنیں۔ غائب کورڈز مکمل کریں، <code>ii–V–I</code> سے لے کر ٹرائی ٹون سبسٹی ٹیوشن تک۔</li>
        <li><strong>کورڈ پروگریشن املا:</strong> چار آوازوں کی پروگریشنز لکھیں۔ شروع میں علامتیں کافی ہیں، بعد میں اُلٹاؤ، باس اور اوپری آواز بھی شامل ہوتی ہیں۔</li>
      </ul>

      <h3>درجات یا فنکشنز؟</h3>
      <p>لیولز کی فہرست کے اوپر (یا سیٹنگز میں ”کورڈ کی علامات“ کے تحت) آپ رومن اعداد (<code>I – IV – V</code>) اور جرمن فنکشن علامات (<code>T – S – D</code>، <code>Tp</code>، <code>DD</code>، <code>D⁷</code>، <code>S⁶₅</code>، مائنر میں <code>t – s – D</code>) کے درمیان بدل سکتے ہیں۔ نیچے لکھا عدد باس کا سُر بتاتا ہے (<code>T₃</code> = باس میں تیسرا)۔ آپ کی پیش رفت وہی رہتی ہے۔</p>

      <div class="article-highlight-box">
        <h4>کنٹرولز، صرف سنیں اور امتحان</h4>
        <p>اوپر چِپس سے <strong>کلید</strong> اور <strong>ٹیمپو (BPM)</strong> بدلیں۔ نیچے <strong>ٹانک (I)</strong> / <strong>ٹانک (i)</strong> اور <strong>کورڈ دوبارہ سنیں</strong> سہارا دیتے ہیں؛ <strong>لوپ</strong> مسلسل بجاتا ہے اور <strong>صرف سنیں</strong> خودکار جواب دکھاتا ہے۔ غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> دونوں کورڈز سناتے ہیں اور <strong>باس نوٹ سنیں</strong> صرف باس بجاتا ہے۔ <strong>زمرہ امتحان</strong> میں ہر سوال کے لیے ایک کوشش ملتی ہے۔</p>
      </div>
    `,
    ar: `
      <h3>إيجاد التآلف الناقص (كبير وصغير)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>كبير • الهدف: المازورة 4</h5>
          <p>تظهر الموازير 1–3 لترسيخ السلم الكبير. استمع للموازير الأربع واختر التآلف الناقص في <strong>المازورة 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>كبير • مازورة عشوائية (1–4)</h5>
          <p>تنتقل علامة الاستفهام عشوائياً بين الموازير 1–4. وحتى عندما تكون المازورة 1 مخفية، تبقى درجة قرار (<strong>I</strong>) ظاهرة لترسيخ أذنك.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>صغير • الهدف: المازورة 4</h5>
          <p>التدريبات السياقية نفسها في سلالم صغيرة حقيقية (مثل <code>i–iv–V</code>): استمع لثلاث موازير تمهيدية واختر التآلف الصغير الناقص في <strong>المازورة 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>صغير • مازورة عشوائية (1–4)</h5>
          <p>تنتقل المازورة المخفية في أي موضع بين 1–4؛ وتبقى درجة قرار صغيرة (<strong>i</strong>) واحدة على الأقل ظاهرة على الشاشة للتوجيه الواضح.</p>
        </div>
      </div>

      <h3>مستويات الصعوبة (كبير وصغير)</h3>
      <ul class="article-steps-list">
        <li><strong>المستوى 1 – الأساسيات (I–V / i–V):</strong> الركائز الأربع الأساسية: <code>I, IV, V, vi</code> في الكبير، أو <code>i, iv, V, VI</code> في الصغير.</li>
        <li><strong>المستوى 2 – الدياتوني (ii–vi / ii°–VII):</strong> جميع درجات السلم الدياتونية (يضيف الكبير <code>ii</code> و <code>iii</code>؛ ويشمل الصغير <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>المستوى 3 – الموسّع (V/V / N6):</strong> يضيف الدومينانت السباعي (<code>V7</code>) والدومينانت الثانوي <code>V/V</code>، إضافةً إلى التآلف النابولي <code>N6</code> في الصغير.</li>
        <li><strong>المستوى 4 – الجاز والترايتون (⁦♭II7 / iiø7⁩):</strong> اللوحة الهارمونية الكاملة وصولاً إلى استبدال الترايتون <code>♭II7</code> وتتابع <code>ii–V</code> الصغير (<code>iiø7</code>).</li>
        <li><strong>المستوى 5 – الانقلابات (I⁶ وI⁶₄–V وV⁶₅ …):</strong> حدّد التآلف <em>و</em>وضعه: تآلفات السادسة (<code>I⁶</code>، <code>ii⁶</code>، <code>V⁶</code>)، وتآلفات الخامسة والسادسة (<code>ii⁶₅</code>، <code>V⁶₅</code>)، والسادسة والرابعة القفلية <code>I⁶₄</code> قبل المسيطر – بكتابة رباعية الأصوات مع خط باص متحرك (في الصغير: <code>i⁶</code>، <code>ii°⁶</code>، <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>تمييز أنواع القفلات</h3>
      <p>هنا تكون المازورتان 3 و4 مخفيتين. تحدد <strong>كيف تنتهي الجملة</strong>. <strong>القفلة التامة</strong> (<code>V → I</code>، وصول)، <strong>نصف القفلة</strong> (<code>… → V</code>، مفتوحة)، <strong>القفلة الخادعة</strong> (<code>V → vi</code> أو <code>V → VI</code>، مفاجأة) و<strong>القفلة البلاغالية</strong> (<code>IV → I</code> أو <code>iv → i</code>، مثل «آمين»). يبدأ المستوى 1 بالتامة ونصف القفلة، ويمزج المستوى 4 الأربع مع الانقلابات والسادسة والرابعة القفلية. في السلم الصغير يُسمع دائمًا المسيطر الكبير مع الحساسة.</p>

      <h3>تعرّف على الانتقال المقامي</h3>
      <p>تحدّد التآلفات الأربعة الأولى السلم الأصلي، وتقود الأربعة التالية إلى سلم جديد. من دو الكبير تقود المسيطرة إلى صول الكبير، وتحت المسيطرة إلى فا الكبير، والسلم القريب هو لا الصغير. من لا الصغير تكون الوجهات مي الصغير وري الصغير ودو الكبير. يؤكد التآلفان الأخيران درجة الأساس الجديدة.</p>

      <h3>تمارين أخرى</h3>
      <ul class="article-steps-list">
        <li><strong>القفلات والتآلفات:</strong> تسمع القرار ثم القفلة. حدّد نوع القفلة أولاً، ثم التآلفات.</li>
        <li><strong>أي تآلف يناسب؟</strong> استمع إلى لحن قصير واختر تآلفًا لكل مازورة. «تشغيل» يعزف تآلفاتك أيضًا. غالبًا ما يناسب أكثر من واحد، وبعد التحقّق يمكنك الاستماع إلى مرافقة أخرى.</li>
        <li><strong>تتابعات الجاز:</strong> استمع إلى القرار ثم إلى التتابع. أكمل التآلفات الناقصة، من <code>ii–V–I</code> إلى استبدال التريتون.</li>
        <li><strong>إملاء تتابعات الكوردات:</strong> دوّن تتابعات من أربعة أصوات. في البداية تكفي الرموز، ثم يُضاف الانقلاب والباص والصوت الأعلى.</li>
      </ul>

      <h3>درجات أم وظائف؟</h3>
      <p>فوق قائمة المستويات (أو في الإعدادات تحت «تسمية التآلفات») تنتقل بين الأرقام الرومانية (<code>I – IV – V</code>) والرموز الوظيفية الألمانية (<code>T – S – D</code>، <code>Tp</code>، <code>DD</code>، <code>D⁷</code>، <code>S⁶₅</code>، وفي الصغير <code>t – s – D</code>). يدل الرقم السفلي على الباص (<code>T₃</code> = الثالثة في الباص). يبقى تقدمك كما هو.</p>

      <div class="article-highlight-box">
        <h4>أدوات التحكم، الاستماع فقط والاختبار</h4>
        <p>فوق المنصة، اضبط <strong>السلم</strong> و<strong>سرعة الإيقاع (BPM)</strong> في أي وقت. وفي الأسفل، يرسّخ <strong>القرار (I)</strong> / <strong>القرار (i)</strong> و<strong>إعادة التآلف</strong> أذنك؛ وفي القاع يكرر <strong>التكرار (Loop)</strong> باستمرار بينما يشغّل <strong>الاستماع فقط</strong> الحلول ويكشفها تلقائياً. وبعد الخطأ، يُسمعك <strong>اختيارك</strong> و<strong>المطلوب</strong> التآلفين للمقارنة، ويعزف <strong>سماع نغمة الباص</strong> الباص وحده. وفي <strong>اختبار الفئة</strong> لديك محاولة واحدة لكل سؤال.</p>
      </div>
    `,
    sv: `
      <h3>Hitta ackordet som saknas (dur &amp; moll)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dur • hitta det sista ackordet</h5>
          <p>Takterna 1–3 syns och slår fast durtonarten. Du hör alla fyra takterna och bestämmer ackordet som saknas i <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dur • slumpad takt (1–4)</h5>
          <p>Frågetecknet hamnar slumpvis på takt 1, 2, 3 eller 4. Även när takt 1 söks finns alltid en synlig tonika (<strong>I</strong>) kvar.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Moll • hitta det sista ackordet</h5>
          <p>Samma lyssningsuppgifter i riktiga molltonarter (t.ex. <code>i–iv–V</code>): hör tre takters sammanhang och välj mollfunktionen som saknas i <strong>takt 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Moll • slumpad takt (1–4)</h5>
          <p>Frågetecknet finns någonstans i takt 1–4. För säker orientering finns alltid minst en synlig molltonika (<strong>i</strong>) kvar.</p>
        </div>
      </div>

      <h3>Svårighetsnivåer (dur &amp; moll)</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1 – grund (I–V / i–V):</strong> De fyra grundpelarna: i dur <code>I, IV, V, vi</code>, i moll <code>i, iv, V, VI</code>.</li>
        <li><strong>Nivå 2 – diatoniskt (ii–vi / ii°–VII):</strong> Alla tonartens huvudsteg (i dur även <code>ii</code> &amp; <code>iii</code>, i moll även <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Nivå 3 – utökat (V/V / N6):</strong> Utöver <code>V7</code> och mellandominanten <code>V/V</code> dyker i moll det neapolitanska ackordet <code>N6</code> upp.</li>
        <li><strong>Nivå 4 – jazz &amp; tritonus (♭II7 / iiø7):</strong> Hela omfånget, ända till tritonussubstitutionen <code>♭II7</code> och mollens <code>ii–V</code> (<code>iiø7</code>).</li>
        <li><strong>Nivå 5 – omvändningar (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestäm ackord <em>och</em> läge: sextackord (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsextackord (<code>ii⁶₅</code>, <code>V⁶₅</code>) och kvartsextförhållningen <code>I⁶₄</code> före dominanten, i fyrstämmig sats med genomtänkt basstämma (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Känn igen slutfall</h3>
      <p>Här är takt 3 och 4 dolda. Du bestämmer <strong>hur frasen slutar</strong>: <strong>helkadens</strong> (<code>V → I</code>, framme), <strong>halvkadens</strong> (<code>… → V</code>, öppet), <strong>bedräglig kadens</strong> (<code>V → vi</code> eller <code>V → VI</code>, överraskande) och <strong>plagal kadens</strong> (<code>IV → I</code> eller <code>iv → i</code>, som ett ”Amen”). Nivå 1 börjar med hel- och halvkadens, och nivå 4 blandar alla fyra med omvändningar och kvartsextförhållning. I moll hörs alltid durdominanten med ledton.</p>

      <h3>Känn igen modulation</h3>
      <p>Fyra ackord slår fast utgångstonarten. Fyra till leder till en ny tonart. Från C-dur leder dominanten till G-dur, subdominanten till F-dur och parallelltonarten till a-moll. Från a-moll är målen e-moll, d-moll och C-dur. De två sista ackorden bekräftar den nya tonikan.</p>

      <h3>Fler övningar</h3>
      <ul class="article-steps-list">
        <li><strong>Slut och ackord:</strong> Efter tonikan hör du slutet. Bestäm först slutfallet, sedan ackorden.</li>
        <li><strong>Vilket ackord passar?</strong> Lyssna på en kort melodi och välj ett ackord till varje takt. ”Spela” tar med dina ackord. Ofta passar flera, och efter kontrollen kan du lyssna på ett annat ackompanjemang.</li>
        <li><strong>Jazzkadenser:</strong> Hör tonikan och sedan följden. Fyll i ackorden som saknas, från <code>ii–V–I</code> till tritonussubstitution.</li>
        <li><strong>Ackordföljdsdiktat:</strong> Notera fyrstämmiga ackordföljder. I början räcker symbolerna, senare tillkommer läge, bas och överstämma.</li>
      </ul>

      <h3>Steg eller funktioner?</h3>
      <p>Ovanför valet av steg (eller i inställningarna under ”Ackordbeteckning”) växlar du mellan romerska siffror (<code>I – IV – V</code>) och funktionssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i moll <code>t – s – D</code>). En nedsänkt siffra anger bastonen (<code>T₃</code> = tersen i basen). Dina framsteg påverkas inte.</p>

      <div class="article-highlight-box">
        <h4>Reglage, Bara lyssna &amp; prov</h4>
        <p>Högst upp i uppgiften väljer du <strong>tonart</strong> och <strong>tempo (BPM)</strong>. Längst ner ger <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> och <strong>Ackordet igen</strong> dig fotfäste. Till vänster startar <strong>slingknappen</strong> den oändliga slingan, och till höger startar <strong>Bara lyssna</strong> den automatiska genomgången. Efter ett fel jämför du båda ackorden med <strong>Ditt val</strong> och <strong>Rätt svar</strong>, och <strong>Lyssna på bastonen</strong> spelar bara basen. I <strong>kategoriprovet</strong> har du ett försök per fråga.</p>
      </div>
    `,
    el: `
      <h3>Βρες τη συγχορδία που λείπει (μείζονα και ελάσσονα)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Μείζονα • Βρες την τελευταία συγχορδία</h5>
          <p>Τα μέτρα 1–3 φαίνονται και στερεώνουν τη μείζονα τονικότητα. Άκου και τα τέσσερα μέτρα και διάλεξε τη συγχορδία που λείπει στο <strong>μέτρο 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Μείζονα • Τυχαίο μέτρο (1–4)</h5>
          <p>Το ερωτηματικό αλλάζει θέση απρόβλεπτα ανάμεσα στα μέτρα 1–4. Ακόμη κι όταν είναι κρυμμένο το μέτρο 1, μένει ορατή μια τονική (<strong>I</strong>) για να πατά το αυτί σου.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Ελάσσονα • Βρες την τελευταία συγχορδία</h5>
          <p>Οι ίδιες ασκήσεις σε αληθινές ελάσσονες τονικότητες (π.χ. <code>i–iv–V</code>): άκου τρία μέτρα και διάλεξε την ελάσσονα συγχορδία που λείπει στο <strong>μέτρο 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Ελάσσονα • Τυχαίο μέτρο (1–4)</h5>
          <p>Το κρυμμένο μέτρο αλλάζει θέση ανάμεσα στα μέτρα 1–4. Τουλάχιστον μία ελάσσονα τονική (<strong>i</strong>) μένει στην οθόνη για καθαρό προσανατολισμό.</p>
        </div>
      </div>

      <h3>Επίπεδα δυσκολίας (μείζονα και ελάσσονα)</h3>
      <ul class="article-steps-list">
        <li><strong>Επίπεδο 1: Βασικά (I–V / i–V):</strong> Οι τέσσερις βασικοί πυλώνες: <code>I, IV, V, vi</code> σε μείζονα ή <code>i, iv, V, VI</code> σε ελάσσονα.</li>
        <li><strong>Επίπεδο 2: Διατονικά (ii–vi / ii°–VII):</strong> Όλες οι διατονικές βαθμίδες (στη μείζονα προστίθενται <code>ii</code> και <code>iii</code>, στην ελάσσονα έχεις <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Επίπεδο 3: Διευρυμένο (V/V / N6):</strong> Προσθέτει δεσπόζουσα με εβδόμη (<code>V7</code>) και δεσπόζουσα της δεσπόζουσας <code>V/V</code>, στην ελάσσονα και τη ναπολιτάνικη <code>N6</code>.</li>
        <li><strong>Επίπεδο 4: Τζαζ και τρίτονο (♭II7 / iiø7):</strong> Όλη η αρμονική παλέτα ως την αντικατάσταση τριτόνου <code>♭II7</code> και το <code>ii–V</code> της ελάσσονας (<code>iiø7</code>).</li>
        <li><strong>Επίπεδο 5: Αναστροφές (I⁶, I⁶₄–V, V⁶₅ …):</strong> Πες τη συγχορδία <em>και</em> τη θέση της: πρώτες αναστροφές (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), συγχορδίες 6/5 (<code>ii⁶₅</code>, <code>V⁶₅</code>) και η πτωτική 6/4 <code>I⁶₄</code> πριν από τη δεσπόζουσα, σε τετράφωνη γραφή με μπάσο που κινείται (ελάσσονα: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Αναγνώρισε τα είδη πτώσεων</h3>
      <p>Εδώ είναι κρυμμένα τα μέτρα 3 και 4. Αποφασίζεις <strong>πώς τελειώνει η φράση</strong>. <strong>Τέλεια πτώση</strong> (<code>V → I</code>, έφτασε), <strong>μισή πτώση</strong> (<code>… → V</code>, ανοιχτή), <strong>απατηλή πτώση</strong> (<code>V → vi</code> ή <code>V → VI</code>, έκπληξη) και <strong>πλάγια πτώση</strong> (<code>IV → I</code> ή <code>iv → i</code>, όπως ένα «Αμήν»). Το επίπεδο 1 ξεκινά με τέλεια και μισή, το επίπεδο 4 ανακατεύει και τις τέσσερις με αναστροφές και πτωτική 6/4. Στην ελάσσονα ακούς πάντα τη μείζονα δεσπόζουσα με τον προσαγωγέα της.</p>

      <h3>Αναγνώριση μετατροπίας</h3>
      <p>Τέσσερις συγχορδίες στερεώνουν την αρχική τονικότητα. Άλλες τέσσερις οδηγούν σε μια νέα. Από τη Ντο μείζονα η τονικότητα της δεσπόζουσας είναι η Σολ μείζονα, της υποδεσπόζουσας η Φα μείζονα και η σχετική η Λα ελάσσονα. Από τη Λα ελάσσονα οι στόχοι είναι η Μι ελάσσονα, η Ρε ελάσσονα και η Ντο μείζονα. Οι δύο τελευταίες συγχορδίες επιβεβαιώνουν τη νέα τονική.</p>

      <h3>Περισσότερες ασκήσεις</h3>
      <ul class="article-steps-list">
        <li><strong>Καταλήξεις και συγχορδίες:</strong> Ακούς την τονική και μετά την κατάληξη. Πες πρώτα το είδος της πτώσης και μετά τις συγχορδίες.</li>
        <li><strong>Ποια συγχορδία ταιριάζει;</strong> Άκου μια σύντομη μελωδία και διάλεξε μια συγχορδία για κάθε μέτρο. Η «Αναπαραγωγή» παίζει και τις συγχορδίες σου. Συχνά ταιριάζουν περισσότερες και μετά τον έλεγχο μπορείς να ακούσεις μια άλλη συνοδεία.</li>
        <li><strong>Διαδοχές της τζαζ:</strong> Άκου την τονική και μετά τη διαδοχή. Συμπλήρωσε τις συγχορδίες που λείπουν, από το <code>ii–V–I</code> ως την αντικατάσταση τριτόνου.</li>
        <li><strong>Υπαγόρευση συγχορδιών:</strong> Γράψε τετράφωνες διαδοχές συγχορδιών. Στην αρχή αρκούν τα σύμβολα, αργότερα προσθέτεις αναστροφή, μπάσο και σοπράνο.</li>
      </ul>

      <h3>Βαθμίδες ή λειτουργίες;</h3>
      <p>Πάνω από τη λίστα των επιπέδων (ή στις Ρυθμίσεις, στις «Ονομασία συγχορδιών») αλλάζεις ανάμεσα σε λατινικούς αριθμούς (<code>I – IV – V</code>) και γερμανικά σύμβολα λειτουργιών (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, στην ελάσσονα <code>t – s – D</code>). Ένας αριθμός από κάτω δείχνει τη νότα του μπάσου (<code>T₃</code> = τρίτη στο μπάσο). Η πρόοδός σου μένει ίδια.</p>

      <div class="article-highlight-box">
        <h4>Χειρισμός, μόνο ακρόαση και εξέταση</h4>
        <p>Πάνω από τη σκηνή ρυθμίζεις όποτε θέλεις <strong>τονικότητα</strong> και <strong>τέμπο (BPM)</strong>. Κάτω, η <strong>Τονική (I)</strong> / <strong>Τονική (i)</strong> και <strong>Η συγχορδία ξανά</strong> δίνουν στήριγμα στο αυτί. Η <strong>Συνεχής επανάληψη</strong> παίζει ξανά και ξανά και το <strong>Μόνο ακρόαση</strong> παίζει και αποκαλύπτει αυτόματα τις λύσεις. Μετά από λάθος η <strong>Επιλογή σου</strong> και ο <strong>Στόχος</strong> παίζουν και τις δύο συγχορδίες για σύγκριση και το <strong>Άκου τη νότα του μπάσου</strong> παίζει μόνο το μπάσο. Στην <strong>εξέταση κατηγορίας</strong> έχεις μία προσπάθεια σε κάθε ερώτηση.</p>
      </div>
    `,
    fi: `
      <h3>Puuttuvan soinnun löytäminen (duuri ja molli)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Duuri • Etsi viimeinen sointu</h5>
          <p>Tahdit 1–3 näytetään, jotta duurisävellaji vakiintuu korvaasi. Kuuntele kaikki neljä tahtia ja valitse <strong>tahdin 4</strong> puuttuva sointu.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Duuri • Satunnainen tahti (1–4)</h5>
          <p>Kysymysmerkki siirtyy arvaamatta tahdeissa 1–4. Vaikka juuri tahti 1 olisi piilossa, näkyviin jää aina toonika (<strong>I</strong>), josta korva saa kiinni.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Molli • Etsi viimeinen sointu</h5>
          <p>Sama harjoitus aidoissa mollisävellajeissa (esim. <code>i–iv–V</code>): kuulet kolme johdattelevaa tahtia ja valitset <strong>tahdin 4</strong> puuttuvan sointuasteen.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Molli • Satunnainen tahti (1–4)</h5>
          <p>Piilotettu tahti vaihtelee tahdeissa 1–4; vähintään yksi näkyvä mollitoonika (<strong>i</strong>) pysyy näytöllä kiintopisteenä.</p>
        </div>
      </div>

      <h3>Vaikeustasot (duuri ja molli)</h3>
      <ul class="article-steps-list">
        <li><strong>Taso 1 – Perusteet (I–V / i–V):</strong> Neljä tukipilaria: duurissa <code>I, IV, V, vi</code>, mollissa <code>i, iv, V, VI</code>.</li>
        <li><strong>Taso 2 – Diatoninen (ii–vi / ii°–VII):</strong> Kaikki sävellajin omat asteet (duuriin tulevat <code>ii</code> ja <code>iii</code>, molliin <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Taso 3 – Laajennettu (V/V / N6):</strong> Lisää dominanttiseptimisoinnun (<code>V7</code>), välidominantin <code>V/V</code> ja mollissa napolilaisen soinnun <code>N6</code>.</li>
        <li><strong>Taso 4 – Jazz ja tritonus (♭II7 / iiø7):</strong> Koko harmoninen paletti tritonuskorvaukseen <code>♭II7</code> ja mollin <code>ii–V</code>-kulkuun (<code>iiø7</code>) asti.</li>
        <li><strong>Taso 5 – Käännökset (I⁶, I⁶₄–V, V⁶₅ …):</strong> Nimeä sointu <em>ja</em> sen asema: sekstisoinnut (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvinttisekstisoinnut (<code>ii⁶₅</code>, <code>V⁶₅</code>) ja kadensoiva kvarttisekstisointu <code>I⁶₄</code> ennen dominanttia – neliäänisenä satsina, jossa bassolinja liikkuu (mollissa <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Lopukkeiden tunnistaminen</h3>
      <p>Tässä tahdit 3 ja 4 ovat piilossa. Sinä päätät, <strong>miten fraasi loppuu</strong>. <strong>Kokolopuke</strong> (<code>V → I</code>, perillä), <strong>puolilopuke</strong> (<code>… → V</code>, avoin), <strong>harhalopuke</strong> (<code>V → vi</code> tai <code>V → VI</code>, yllätys) ja <strong>plagaalinen lopuke</strong> (<code>IV → I</code> tai <code>iv → i</code>, kuin ”aamen”). Taso 1 alkaa koko- ja puolilopukkeella, tasolla 4 ovat mukana kaikki neljä käännöksineen ja kadensoivine kvarttisekstisointuineen. Mollissa kuulet aina duurimuotoisen dominantin, jossa on johtosävel.</p>

      <h3>Tunnista modulaatio</h3>
      <p>Neljä sointua vakiinnuttaa lähtösävellajin. Neljä seuraavaa vie uuteen. C-duurista dominanttisävellaji on G-duuri, subdominanttisävellaji F-duuri ja rinnakkaissävellaji a-molli. a-mollista kohteet ovat e-molli, d-molli ja C-duuri. Kaksi viimeistä sointua vahvistavat uuden toonikan.</p>

      <h3>Muita harjoituksia</h3>
      <ul class="article-steps-list">
        <li><strong>Lopukkeet ja soinnut:</strong> Kuulet ensin toonikan ja sitten lopun. Nimeä ensin lopuketyyppi, sitten soinnut.</li>
        <li><strong>Mikä sointu sopii?</strong> Kuuntele lyhyt melodia ja valitse jokaiseen tahtiin sointu. ”Soita” ottaa mukaan myös valitsemasi soinnut. Usein useampi sopii, ja tarkistuksen jälkeen voit kuunnella toisen säestyksen.</li>
        <li><strong>Jazzin sointukulut:</strong> Kuuntele toonika ja sitten sointukulku. Täydennä puuttuvat soinnut kulusta <code>ii–V–I</code> tritonuskorvaukseen asti.</li>
        <li><strong>Sointudiktaatti:</strong> Kirjoita neliäänisiä sointukulkuja. Aluksi riittävät sointumerkit, myöhemmin lisäät käännöksen, basson ja sopraanon.</li>
      </ul>

      <h3>Asteet vai tehot?</h3>
      <p>Tasoluettelon yläpuolella (tai asetuksissa kohdassa ”Sointujen merkintä”) voit vaihtaa roomalaisten numeroiden (<code>I – IV – V</code>) ja tehomerkkien (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, mollissa <code>t – s – D</code>) välillä. Alaindeksi ilmoittaa bassosävelen (<code>T₃</code> = terssi bassossa). Edistymisesi säilyy ennallaan.</p>

      <div class="article-highlight-box">
        <h4>Ohjaimet, Vain kuuntelu ja koe</h4>
        <p>Yläosassa säädät milloin tahansa <strong>sävellajin</strong> ja <strong>tempon (BPM)</strong>. Sen alla <strong>Toonika (I)</strong> / <strong>Toonika (i)</strong> ja <strong>Sointu uudelleen</strong> auttavat korvaa; alhaalla <strong>Jatkuva toisto</strong> kertaa tauotta ja <strong>Vain kuuntelu</strong> soittaa ja näyttää ratkaisut itsestään. Virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat soinnut vertailtavaksi, ja <strong>Kuuntele bassosävel</strong> soittaa vain basson. <strong>Kategoriakokeessa</strong> sinulla on yksi yritys kysymystä kohti.</p>
      </div>
    `,
    pt: `
      <h3>Encontrar o acorde que falta (maior &amp; menor)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Maior • Encontrar o último acorde</h5>
          <p>Os compassos 1–3 aparecem para firmar a tonalidade maior. Ouça os quatro compassos e escolha o acorde que falta no <strong>compasso 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Maior • Compasso aleatório (1–4)</h5>
          <p>O ponto de interrogação muda de lugar entre os compassos 1–4. Mesmo quando o compasso 1 está oculto, uma tônica visível (<strong>I</strong>) continua orientando o ouvido.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Menor • Encontrar o último acorde</h5>
          <p>O mesmo exercício em contexto, em tonalidades menores de verdade (por exemplo, <code>i–iv–V</code>): ouça três compassos de preparação e escolha o acorde menor que falta no <strong>compasso 4</strong>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Menor • Compasso aleatório (1–4)</h5>
          <p>O compasso oculto pode ser qualquer um de 1 a 4; pelo menos uma tônica menor (<strong>i</strong>) continua visível para orientar.</p>
        </div>
      </div>

      <h3>Níveis de dificuldade (maior &amp; menor)</h3>
      <ul class="article-steps-list">
        <li><strong>Nível 1 – Básico (I–V / i–V):</strong> os quatro pilares: <code>I, IV, V, vi</code> em maior ou <code>i, iv, V, VI</code> em menor.</li>
        <li><strong>Nível 2 – Diatônico (ii–vi / ii°–VII):</strong> todos os graus diatônicos (em maior, entram <code>ii</code> &amp; <code>iii</code>; em menor, <code>ii°, III, v, V, VII</code>).</li>
        <li><strong>Nível 3 – Ampliado (V/V / N6):</strong> acrescenta a sétima da dominante (<code>V7</code>), a dominante secundária <code>V/V</code> e, em menor, o acorde napolitano <code>N6</code>.</li>
        <li><strong>Nível 4 – Jazz &amp; trítono (♭II7 / iiø7):</strong> toda a paleta harmônica até a substituição tritonal <code>♭II7</code> e o <code>ii–V</code> menor (<code>iiø7</code>).</li>
        <li><strong>Nível 5 – Inversões (I⁶, I⁶₄–V, V⁶₅ …):</strong> identifique o acorde <em>e</em> a posição: primeiras inversões (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), acordes de quinta e sexta (<code>ii⁶₅</code>, <code>V⁶₅</code>) e o 6/4 cadencial <code>I⁶₄</code> antes da dominante, a quatro vozes, com linha de baixo em movimento (menor: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Reconhecer tipos de cadência</h3>
      <p>Aqui os compassos 3 e 4 ficam ocultos. Você decide <strong>como a frase termina</strong>: <strong>cadência autêntica</strong> (<code>V → I</code>, chegada), <strong>semicadência</strong> (<code>… → V</code>, aberta), <strong>cadência de engano</strong> (<code>V → vi</code> ou <code>V → VI</code>, surpresa) ou <strong>cadência plagal</strong> (<code>IV → I</code> ou <code>iv → i</code>, como um “amém”). O nível 1 começa com autêntica e semicadência; o nível 4 mistura as quatro com inversões e o 6/4 cadencial. Em menor, você sempre ouve a dominante maior com a sensível.</p>

      <h3>Reconhecer a modulação</h3>
      <p>Quatro acordes firmam a tonalidade inicial. Outros quatro levam a uma nova tonalidade. A partir de Dó maior, a tonalidade da dominante é Sol maior, a da subdominante é Fá maior e a relativa é Lá menor. A partir de Lá menor, os destinos são Mi menor, Ré menor e Dó maior. Os dois últimos acordes confirmam a nova tônica.</p>

      <h3>Mais exercícios</h3>
      <ul class="article-steps-list">
        <li><strong>Finais e acordes:</strong> você ouve a tônica e depois o final. Identifique primeiro o tipo de cadência e depois os acordes.</li>
        <li><strong>Que acorde encaixa?</strong> Ouça uma melodia curta e escolha um acorde para cada compasso. “Ouvir” toca também os seus acordes. Muitas vezes mais de um encaixa e, depois de conferir, você pode ouvir outro acompanhamento.</li>
        <li><strong>Progressões de jazz:</strong> ouça a tônica e depois a progressão. Complete os acordes que faltam, do <code>ii–V–I</code> à substituição tritonal.</li>
        <li><strong>Ditado de acordes:</strong> escreva progressões a quatro vozes. No começo bastam os símbolos; depois entram inversão, baixo e soprano.</li>
      </ul>

      <h3>Graus ou funções?</h3>
      <p>Acima da lista de níveis (ou nos Ajustes, em “Nomes dos acordes”), você escolhe entre algarismos romanos (<code>I – IV – V</code>) e símbolos funcionais (<code>T – S – D</code>, <code>Tr</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, em menor <code>t – s – D</code>). O número subscrito indica a nota do baixo (<code>T₃</code> = terça no baixo). Seu progresso continua o mesmo.</p>

      <div class="article-highlight-box">
        <h4>Controles, Só ouvir &amp; prova</h4>
        <p>No alto, ajuste <strong>Tonalidade</strong> e <strong>Andamento (BPM)</strong> quando quiser. Embaixo, <strong>Tônica (I)</strong> / <strong>Tônica (i)</strong> e <strong>Acorde de novo</strong> orientam o ouvido; bem embaixo, a <strong>repetição</strong> toca sem parar, e <strong>Só ouvir</strong> toca e revela as soluções automaticamente. Depois de um erro, <strong>Sua escolha</strong> e <strong>Solução</strong> tocam os dois acordes para comparar, e <strong>Ouvir a nota do baixo</strong> toca só o baixo. A <strong>prova de categoria</strong> dá uma tentativa por pergunta.</p>
      </div>
    `,
    ja: `
      <h3>抜けているコードを見つける（長調・短調）</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>長調 • 最後のコードを見つける</h5>
          <p>1〜3小節目が表示され、長調の響きが定まります。4小節すべてを聴いて、<strong>4小節目</strong>のコードを選びます。</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>長調 • ランダムな小節（1〜4）</h5>
          <p>「？」が1〜4小節目のどこかに、予測できない形で現れます。1小節目が隠れていても、よりどころになるトニック（<strong>I</strong>）が1つは表示されます。</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>短調 • 最後のコードを見つける</h5>
          <p>同じ練習を短調で行います（<code>i–iv–V</code>など）。3小節を聴いて、<strong>4小節目</strong>のコードを選びます。</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>短調 • ランダムな小節（1〜4）</h5>
          <p>隠れる小節が1〜4小節目のどこかに移ります。よりどころになる短調のトニック（<strong>i</strong>）が、必ず1つは表示されます。</p>
        </div>
      </div>

      <h3>難しさのレベル（長調・短調）</h3>
      <ul class="article-steps-list">
        <li><strong>レベル1 – 基本（I–V / i–V）：</strong>4つの柱となるコード。長調では<code>I、IV、V、vi</code>、短調では<code>i、iv、V、VI</code>です。</li>
        <li><strong>レベル2 – ダイアトニック（ii–vi / ii°–VII）：</strong>音階の上のすべてのコード（長調では<code>ii</code>と<code>iii</code>が加わり、短調では<code>ii°、III、v、V、VII</code>が出てきます）。</li>
        <li><strong>レベル3 – 拡張（V/V / N6）：</strong>属七の和音（<code>V7</code>）と副属和音<code>V/V</code>、短調ではナポリの和音<code>N6</code>も加わります。</li>
        <li><strong>レベル4 – ジャズとトライトーン（♭II7 / iiø7）：</strong>裏コード<code>♭II7</code>や、短調の<code>ii–V</code>（<code>iiø7</code>）まで、すべての響きが出てきます。</li>
        <li><strong>レベル5 – 転回形（I⁶、I⁶₄–V、V⁶₅など）：</strong>コード<em>と</em>その配置を答えます。第1転回形（<code>I⁶</code>、<code>ii⁶</code>、<code>V⁶</code>）、五六の和音（<code>ii⁶₅</code>、<code>V⁶₅</code>）、ドミナントの前の終止の四六の和音<code>I⁶₄</code>。四声体で、バスが動いていきます（短調では<code>i⁶</code>、<code>ii°⁶</code>、<code>iiø⁶₅</code>など）。</li>
      </ul>

      <h3>終止形を聴き分ける</h3>
      <p>ここでは3小節目と4小節目が隠れています。<strong>フレーズがどう終わるか</strong>を聴き取りましょう。<strong>全終止</strong>（<code>V → I</code>、到着）、<strong>半終止</strong>（<code>… → V</code>、開いたまま）、<strong>偽終止</strong>（<code>V → vi</code>や<code>V → VI</code>、意外な展開）、<strong>変終止</strong>（<code>IV → I</code>や<code>iv → i</code>、「アーメン」のように）です。レベル1は全終止と半終止から始まり、レベル4では4種類すべてに、転回形と終止の四六の和音が混ざります。短調では、いつも導音をもつメジャーのドミナントが鳴ります。</p>

      <h3>転調先を聴き取る</h3>
      <p>4つのコードが、始めの調を定めます。続く4つのコードが、新しい調へ導きます。ハ長調からは、属調がト長調、下属調がヘ長調、平行調がイ短調です。イ短調からは、ホ短調、ニ短調、ハ長調へ進みます。最後の2つのコードが、新しいトニックを確かめます。</p>

      <h3>ほかの練習</h3>
      <ul class="article-steps-list">
        <li><strong>終止形と和音：</strong>まず主和音、次に終わりの部分が鳴ります。先に終止形の種類を、次に和音を答えます。</li>
        <li><strong>合うコードはどれ？</strong>短いメロディを聴いて、小節ごとに伴奏のコードを選びます。「再生」では選んだコードも一緒に鳴ります。合うコードは1つとは限らず、確認のあとで別の伴奏も聴けます。</li>
        <li><strong>ジャズの進行：</strong>まずトニックを、次に進行を聴きます。<code>ii–V–I</code>から裏コードまで、抜けているコードを埋めます。</li>
        <li><strong>和声聴音：</strong>四声体の和音進行を書き取ります。はじめは記号だけ、あとから転回形、バス、ソプラノも加わります。</li>
      </ul>

      <h3>度数？ 機能？</h3>
      <p>レベル一覧の上（または設定の「コードの表示」）で、ローマ数字（<code>I – IV – V</code>）とドイツ式の機能記号（<code>T – S – D</code>、<code>Tp</code>、<code>DD</code>、<code>D⁷</code>、<code>S⁶₅</code>、短調では<code>t – s – D</code>）を切り替えられます。下付きの数字はバス音です（<code>T₃</code>＝第3音がバス）。進み具合はそのまま残ります。</p>

      <div class="article-highlight-box">
        <h4>操作、聴くだけ、テスト</h4>
        <p>ステージの上で、<strong>調</strong>と<strong>テンポ（BPM）</strong>をいつでも変えられます。その下の<strong>主和音（I）</strong>／<strong>主和音（i）</strong>と<strong>コードをもう一度</strong>が、耳のよりどころになります。いちばん下では、<strong>ループ</strong>で繰り返し再生し、<strong>聴くだけ</strong>で自動的に再生して答えを表示します。間違えたときは、<strong>自分の答え</strong>と<strong>正解</strong>で2つのコードを聴き比べられ、<strong>バス音を聴く</strong>でバスだけを聴けます。<strong>分野テスト</strong>では、1問につき答えるのは1回だけです。</p>
      </div>
    `,
    ko: `
      <h3>빠진 화음 찾기 (장조 &amp; 단조)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>장조 • 마지막 화음 맞히기</h5>
          <p>1–3마디는 보이고 장조의 조성을 다져 줘요. 네 마디를 모두 듣고 <strong>4마디</strong>에 빠진 화음을 알아맞혀요.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>장조 • 무작위 마디 (1–4)</h5>
          <p>물음표가 1, 2, 3, 4마디 가운데 아무 데나 나와요. 1마디가 문제일 때도 눈에 보이는 으뜸화음(<strong>I</strong>)이 언제나 하나는 남아 있어요.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>단조 • 마지막 화음 맞히기</h5>
          <p>같은 듣기 문제를 진짜 단조로 풀어요(예: <code>i–iv–V</code>). 세 마디의 흐름을 듣고 <strong>4마디</strong>에 빠진 단조의 화음을 고르세요.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>단조 • 무작위 마디 (1–4)</h5>
          <p>물음표가 1–4마디 어딘가에 있어요. 기준을 잃지 않도록 눈에 보이는 단조 으뜸화음(<strong>i</strong>)이 언제나 적어도 하나 남아 있어요.</p>
        </div>
      </div>

      <h3>난이도 레벨 (장조 &amp; 단조)</h3>
      <ul class="article-steps-list">
        <li><strong>레벨 1 – 기초 (I–V / i–V):</strong> 네 개의 기둥이에요. 장조는 <code>I, IV, V, vi</code>, 단조는 <code>i, iv, V, VI</code>.</li>
        <li><strong>레벨 2 – 온음계 (ii–vi / ii°–VII):</strong> 조 안의 주요 화음 모두예요(장조는 <code>ii</code>와 <code>iii</code> 포함, 단조는 <code>ii°, III, v, V, VII</code> 포함).</li>
        <li><strong>레벨 3 – 확장 (V/V / N6):</strong> <code>V7</code>과 부속딸림화음 <code>V/V</code>, 단조에서는 나폴리 화음 <code>N6</code>도 나와요.</li>
        <li><strong>레벨 4 – 재즈 &amp; 트라이톤 (♭II7 / iiø7):</strong> 트라이톤 대리 <code>♭II7</code>과 단조의 <code>ii–V</code>(<code>iiø7</code>)까지 모두 나와요.</li>
        <li><strong>레벨 5 – 자리바꿈 (I⁶, I⁶₄–V, V⁶₅ …):</strong> 화음<em>과</em> 자리바꿈을 함께 알아맞혀요. 6화음(<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), 6/5화음(<code>ii⁶₅</code>, <code>V⁶₅</code>), 딸림화음 앞의 종지 6/4화음 <code>I⁶₄</code>가 베이스 성부가 움직이는 4성부로 나와요(단조: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>종지 알아맞히기</h3>
      <p>여기서는 3마디와 4마디가 가려져 있어요. <strong>프레이즈가 어떻게 끝나는지</strong> 알아맞혀요. <strong>정격종지</strong>(<code>V → I</code>, 도착했어요), <strong>반종지</strong>(<code>… → V</code>, 열려 있어요), <strong>거짓종지</strong>(<code>V → vi</code>, 단조는 <code>V → VI</code>, 뜻밖이에요), <strong>변격종지</strong>(<code>IV → I</code>, 단조는 <code>iv → i</code>, ‘아멘’ 같아요)가 있어요. 레벨 1은 정격종지와 반종지로 시작하고, 레벨 4는 네 가지를 자리바꿈과 종지 6/4화음까지 섞어요. 단조에서는 언제나 이끎음이 있는 장화음 딸림화음이 울려요.</p>

      <h3>조바꿈 알아맞히기</h3>
      <p>네 화음이 처음 조를 다지고, 이어지는 네 화음이 새 조로 이끌어요. 다장조에서는 딸림음조인 사장조, 버금딸림음조인 바장조, 나란한조인 가단조로 가요. 가단조에서는 마단조, 라단조, 다장조로 가요. 마지막 두 화음이 새 으뜸화음을 확인해 줘요.</p>

      <h3>다른 연습</h3>
      <ul class="article-steps-list">
        <li><strong>종지와 화음:</strong> 으뜸화음 다음에 끝맺음이 들려요. 먼저 종지의 종류를, 그다음 화음을 알아맞혀요.</li>
        <li><strong>어떤 코드가 어울릴까요?</strong> 짧은 멜로디를 듣고 마디마다 반주 코드를 고르세요. ‘재생’을 누르면 고른 코드도 함께 들려요. 여러 개가 어울릴 때가 많고, 확인한 뒤에 다른 반주도 들어 볼 수 있어요.</li>
        <li><strong>재즈 진행:</strong> 으뜸화음을 듣고 그다음 진행을 들으세요. <code>ii–V–I</code>부터 트라이톤 대리까지 빠진 코드를 채워요.</li>
        <li><strong>화음 진행 받아쓰기:</strong> 4성부 화음 진행을 적어요. 처음에는 기호만으로 충분하고, 나중에는 자리바꿈, 베이스, 맨 위 성부가 더해져요.</li>
      </ul>

      <h3>로마 숫자로 할까요, 기능으로 할까요?</h3>
      <p>화음 선택 칸 위에서(또는 설정의 ‘화음 표기’에서) 로마 숫자(<code>I – IV – V</code>)와 기능 기호(<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, 단조는 <code>t – s – D</code>)를 바꿀 수 있어요. 아래에 작게 쓴 숫자는 베이스음을 나타내요(<code>T₃</code> = 3음이 베이스). 한국에서는 로마 숫자가 익숙해요. 바꿔도 연습 진도는 그대로예요.</p>

      <div class="article-highlight-box">
        <h4>조절, 듣기만 &amp; 테스트</h4>
        <p>문제 화면 위쪽에서 <strong>조</strong>와 <strong>템포(BPM)</strong>를 골라요. 아래쪽의 <strong>으뜸화음 (I)</strong> / <strong>으뜸화음 (i)</strong>과 <strong>코드 다시 듣기</strong>가 바로 기준을 잡아 줘요. 왼쪽 <strong>반복 재생 버튼</strong>은 끝없이 되풀이하고, 오른쪽 <strong>듣기만</strong>은 자동으로 넘어가요. 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 화음을 견주어 들을 수 있고, <strong>베이스음 듣기</strong>는 베이스만 들려줘요. <strong>분야별 테스트</strong>에서는 문제마다 기회가 한 번이에요.</p>
      </div>
    `,
    hu: `
      <h3>A hiányzó akkord megtalálása (dúr és moll)</h3>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Dúr • Keresd az utolsó akkordot</h5>
          <p>Az 1–3. ütem látható, és megalapozza a dúr hangnemet. Mind a négy ütemet hallod, és meghatározod a <strong>4. ütem</strong> hiányzó akkordját.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Dúr • Véletlen ütem (1–4)</h5>
          <p>A kérdőjel véletlenszerűen az 1., a 2., a 3. vagy a 4. ütemre vándorol. Akkor is mindig marad egy látható tonika (<strong>I</strong>), ha az 1. ütemet keresed.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>Moll • Keresd az utolsó akkordot</h5>
          <p>Ugyanezek a hallásfeladatok valódi moll hangnemekben (pl. <code>i–iv–V</code>): hallgass meg három ütemnyi összefüggést, és válaszd ki a <strong>4. ütem</strong> hiányzó moll funkcióját.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Moll • Véletlen ütem (1–4)</h5>
          <p>A kérdőjel valahol az 1–4. ütemben áll; a biztos tájékozódáshoz mindig marad legalább egy látható moll tonika (<strong>i</strong>) a kottában.</p>
        </div>
      </div>

      <h3>Nehézségi szintek (dúr és moll)</h3>
      <ul class="article-steps-list">
        <li><strong>1. szint – Alapok (I–V / i–V):</strong> a négy alappillér: dúrban <code>I, IV, V, vi</code>, mollban <code>i, iv, V, VI</code>.</li>
        <li><strong>2. szint – Diatonikus (ii–vi / ii°–VII):</strong> minden fő fok a hangnem saját hangjaiból (dúrban a <code>ii</code> és a <code>iii</code> is; mollban a <code>ii°, III, v, V, VII</code> is).</li>
        <li><strong>3. szint – Bővített (V/V / N6):</strong> a <code>V7</code> és a <code>V/V</code> mellékdomináns mellett mollban megjelenik a nápolyi akkord, az <code>N6</code>.</li>
        <li><strong>4. szint – Jazz és tritónusz (♭II7 / iiø7):</strong> a teljes kör, egészen a tritónuszhelyettesítésig (<code>♭II7</code>) és a moll <code>ii–V</code> menetig (<code>iiø7</code>).</li>
        <li><strong>5. szint – Fordítások (I⁶, I⁶₄–V, V⁶₅ …):</strong> az akkordot <em>és</em> a helyzetet is meg kell határozni: szextakkordok (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintszextakkordok (<code>ii⁶₅</code>, <code>V⁶₅</code>) és a domináns előtti késleltető kvartszext, az <code>I⁶₄</code> – négyszólamú szerkesztésben, vezetett basszusszólammal (mollban: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>
      </ul>

      <h3>Zárlatok felismerése</h3>
      <p>Itt a 3. és a 4. ütem rejtve van. Te határozod meg, <strong>hogyan végződik a frázis</strong>. <strong>Egész zárlat</strong> (<code>V → I</code>, megérkezett), <strong>félzárlat</strong> (<code>… → V</code>, nyitott), <strong>álzárlat</strong> (<code>V → vi</code>, illetve <code>V → VI</code>, meglepő) és <strong>plagális zárlat</strong> (<code>IV → I</code>, illetve <code>iv → i</code>, mint egy „ámen”). Az 1. szint egész és félzárlattal kezdődik, a 4. szint mind a négyet vegyíti fordításokkal és késleltető kvartszexttel. Mollban mindig a vezetőhangos dúr domináns szól.</p>

      <h3>Moduláció felismerése</h3>
      <p>Négy akkord megszilárdítja a kiinduló hangnemet. További négy új hangnembe vezet. C-dúrból a domináns G-dúrba, a szubdomináns F-dúrba, a párhuzamos hangnem a-mollba vezet. A-mollból a célok: e-moll, d-moll és C-dúr. Az utolsó két akkord megerősíti az új tonikát.</p>

      <h3>További gyakorlatok</h3>
      <ul class="article-steps-list">
        <li><strong>Zárlatok és akkordok:</strong> a tonika után a zárlatot hallod. Előbb a zárlat fajtáját határozd meg, aztán az akkordokat.</li>
        <li><strong>Melyik akkord illik ide?</strong> Hallgass meg egy rövid dallamot, és válassz minden ütemhez egy akkordot. A „Lejátszás” a te akkordjaidat is megszólaltatja. Gyakran több is illik, és az ellenőrzés után meghallgathatsz egy másik kíséretet.</li>
        <li><strong>Jazz-akkordmenetek:</strong> hallgasd meg a tonikát, majd a menetet. Írd be a hiányzó akkordokat, a <code>ii–V–I</code> menettől a tritónuszhelyettesítésig.</li>
        <li><strong>Akkordmenet-diktálás:</strong> jegyezz le négyszólamú akkordmeneteket. Kezdetben elegendők a jelek, később jön hozzá a helyzet, a basszus és a felső szólam.</li>
      </ul>

      <h3>Fokok vagy funkciók?</h3>
      <p>A fokválasztó fölött (vagy a beállításokban az „Akkordjelölés” alatt) válthatsz a római számok (<code>I – IV – V</code>) és a funkciós jelek között (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, mollban <code>t – s – D</code>). Az alsó indexben álló szám a basszushangot nevezi meg (<code>T₃</code> = terc a basszusban). A haladásod közben változatlan marad.</p>

      <div class="article-highlight-box">
        <h4>Vezérlés, Csak hallgatás és vizsga</h4>
        <p>A feladatmező tetején kiválasztod a <strong>hangnemet</strong> és a <strong>tempót (BPM)</strong>. Alul a <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> és az <strong>Akkord még egyszer</strong> gomb ad közvetlen támpontot; balra az <strong>Ismétlés gomb</strong> kapcsolja be a végtelen ismétlést, jobbra a <strong>Csak hallgatás</strong> az önműködő lejátszást. Tévedés után <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal összehasonlíthatod a két akkordot, a <strong>Basszushang meghallgatása</strong> pedig csak a basszust játssza le. A <strong>kategóriavizsgában</strong> kérdésenként egy próbálkozásod van.</p>
      </div>
    `
  })
});
