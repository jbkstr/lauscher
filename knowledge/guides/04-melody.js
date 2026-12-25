// Lauscher • Wissen – guides/04-melody
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "melody", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Melodien",
    "en": "How It Works • Melodies",
    "fr": "Mode d’emploi • Mélodies",
    "es": "Instrucciones • Melodías",
    "it": "Istruzioni • Melodie",
    "pl": "Instrukcja • Melodie",
    "tr": "Rehber • Melodiler",
    "uk": "Як це працює • Мелодії",
    "ur": "طریقہ کار • دھنیں",
    "ar": "كيف يعمل • الألحان"
  }),
  title: text({
    "de": "So funktioniert das Melodie-Training",
    "en": "How Melody Training Works",
    "fr": "Comment fonctionne l’entraînement mélodique",
    "es": "Cómo funciona el entrenamiento melódico",
    "it": "Come funziona l’allenamento melodico",
    "pl": "Jak działa trening melodyczny",
    "tr": "Melodi çalışması nasıl işler?",
    "uk": "Як працює мелодичне тренування",
    "ur": "دھنوں کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الألحان"
  }),
  lead: text({
    "de": "Hier verbindest du dein Solfège-Gehör mit echtem Taktgefühl direkt im Notensystem: Nach einer kurzen Kadenz und einem Takt Einzähler hörst du eine Phrase und löst sie Ton für Ton. Dazu kommen Übungen zum Vergleichen, zum Heraushören einzelner Stimmen und zum Singen.",
    "en": "Combine your Solfège ear with real musical phrasing directly on a 5-line musical staff: after a short cadence and a one-bar count-in, you hear a phrase and solve it note by note. Other exercises let you compare phrases, follow single voices and sing.",
    "fr": "Associez votre oreille de solfège au sens du rythme directement sur une véritable portée à 5 lignes : une cadence de 4 accords enchaîne sur 1 mesure de décompte et une phrase de 4 à 6 notes.",
    "es": "Une tu oído de solfeo al sentido del ritmo directamente sobre un auténtico pentagrama de 5 líneas: una cadencia de 4 acordes da paso a 1 compás de cuenta previa y a una frase de 4 a 6 notas.",
    "it": "Unisci l’orecchio del solfeggio al senso del ritmo direttamente su un vero pentagramma a 5 righe: una cadenza di 4 accordi lascia spazio a 1 battuta di conteggio iniziale e a una frase di 4–6 note.",
    "pl": "Połącz słyszenie stopni w tonacji z pulsem rytmicznym wprost na 5-liniowej pięciolinii: kadencja wprowadzająca przechodzi w 1-taktowe odliczanie i frazę 4–6 nut.",
    "tr": "Solfej kulağını ritim duygunla doğrudan gerçek 5 çizgili bir dizek üzerinde birleştir: 4 akorluk bir kadansın ardından 1 ölçülük ön sayım ve 4–6 notalık bir cümle gelir.",
    "uk": "Поєднай ладовий слух із ритмом просто на 5-лінійному нотному стані: фіксований 4-акордовий каданс переходить в 1-тактовий відлік і фразу з 4–6 нот.",
    "ur": "اپنی سولفیج سماعت کو اصل ردھم اور نبض کے ساتھ براہِ راست 5 لائن اسٹاف پر جوڑیں: 4 کارڈ کی کیڈینس کے بعد 1 بار گنتی آتی ہے اور پھر 4–6 نوٹس کی دھن بجتی ہے۔",
    "ar": "ادمج أذن الصولفيج مع الصياغة اللحنية الحقيقية مباشرةً على مدرج موسيقي من 5 خطوط: تقودك قفلة سياقية من 4 تآلفات عبر مازورة عدّ تمهيدية مباشرةً إلى جملة من 4–6 نغمات."
  }),
  sections: html({
    de: `
      <h3>Melodien nach Gehör lösen</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kadenz, Einzähler &amp; echtes Notensystem:</strong> Eine Referenzkadenz (<code>I – vi – IV – V</code>) richtet dein Ohr auf die Tonart ein. Nach 1 Takt Einzähler erklingt eine kurze Phrase, sichtbar als Notenbild im 5-Linien-System.</li>
        <li><strong>2. Wählbare Melodie-Stile:</strong> Auf der Auswahlseite wählst du zwischen <strong>Rhythmische Melodie</strong> (Notenwerte stehen bereits im System, Fokus auf Tonhöhe), <strong>Kombi-Diktat</strong> (Tonhöhe auf der Klaviatur <em>und</em> Notenwert <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> darunter in beliebiger Reihenfolge lösen) und <strong>Gleichmäßig (Basis)</strong> (ruhige halbe Noten zum Einstieg).</li>
        <li><strong>3. Schritt für Schritt im Notenbild lösen:</strong> Sobald ein Ton gelöst ist, erscheint seine Solfège-Silbe (oder Stufenzahl <code>1–7</code>) direkt unter der Note, und der Fokus wandert zum nächsten Fragezeichen weiter.</li>
        <li><strong>4. Wiederholen &amp; einzelne Töne antippen:</strong> Mit <strong>▶ Abspielen</strong> hörst du die ganze Phrase ohne Fortschrittsverlust neu. <strong>Ton nochmal</strong> (oder das Antippen einer bereits gelösten/aktiven Note im System) spielt gezielt nur diesen Ton mit kurzem Vorpuls.</li>
      </ul>

      <h3>Stufen, Tonarten &amp; Steuerung</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1 – Do–Fa:</strong> Kurze Phrasen aus dem unteren Tetrachord (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Stufe 2 – Sol–Do:</strong> Kurze Phrasen aus dem oberen Raum bis zur Oktave (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Stufe 3 – Ganze Tonart:</strong> Alle sieben Solfège-Stufen (<code>Do</code> bis <code>Do</code>).</li>
        <li><strong>Stufe 4 – Harmonisch Moll:</strong> Die Tonleiter in Moll mit erhöhtem Leitton (<code>Ti</code>).</li>
        <li><strong>Stufe 5 &amp; 6 – Lange Phrasen:</strong> Mehr Töne und Dreiklangssprünge, erst in Dur, dann in harmonisch Moll.</li>
        <li><strong>Tonart und Umfang:</strong> Über der Stufenliste wählst du <strong>C-Dur / c-Moll</strong> oder <strong>Zufallstonarten</strong> und <strong>1 Oktave</strong> oder <strong>Mehrere Oktaven</strong>. Der Fortschritt zählt für jede Kombination einzeln. „Auch geübt“ nennt an jeder Stufe die anderen Kombinationen, die du schon kennst.</li>
        <li><strong>Helfer:</strong> Oben steuerst du <strong>Tonart</strong>, <strong>Puls: An/Aus</strong> und <strong>Tempo (BPM)</strong>; unten liegen <strong>Tonika (Do)</strong>, <strong>Auto-Weiter</strong> (links), <strong>Nur hören</strong> und die <strong>Kategorie-Prüfung</strong>.</li>
      </ul>

      <h3>Melodien vergleichen und beschreiben</h3>
      <p><strong>Fehlerhören:</strong> Vergleiche A mit B. In Stufe 3 bilden je zwei Schläge einen Takt. In Stufe 5 hörst du nur eine Fassung. Zähle die Noten von links und finde den falschen Ton.</p>
      <p><strong>Musikalische Merkmale:</strong> Wird die Phrase lauter oder leiser? Achte bei der Artikulation auf Lücken und beim Tempo auf die Abstände zwischen den Tonanfängen. Die Terz über dem Schlusston hilft dir, Dur und Moll zu unterscheiden.</p>

      <h3>Mehrstimmig, Jazz und Singen</h3>
      <ul class="article-steps-list">
        <li><strong>Stimmen heraushören:</strong> Mehrere Stimmen erklingen zusammen. Wähle das Notenbild der angesagten Stimme.</li>
        <li><strong>Zwei Hörfragen:</strong> Höre eine Phrase und beantworte beide Fragen, bevor du prüfst.</li>
        <li><strong>Jazzphrasen:</strong> Kurze Jazzmotive, vom Erkennen über das Ergänzen bis zum Swing-Diktat.</li>
        <li><strong>Eine Stimme nachsingen:</strong> Höre mehrere Stimmen und singe danach die gefragte allein. Nur die Tonfolge zählt.</li>
        <li><strong>Melodien treffen:</strong> Lauscher spielt eine kurze Melodie vor, du singst sie nach. Über das Mikrofon bekommst du zu jedem Ton eine Rückmeldung.</li>
      </ul>
    `,
    en: `
      <h3>Solving melodies by ear</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadence, Count-In &amp; Musical Staff:</strong> A fixed 4-chord progression (<code>I – vi – IV – V</code>) grounds your ear in the key, followed by a 1-bar count-in and a short phrase shown right on the staff.</li>
        <li><strong>2. Selectable Styles:</strong> On the category screen, pick <strong>Rhythmic Melody</strong> (note durations appear directly on the staff while you solve pitch), <strong>Full Dictation</strong> (solve both pitch on the keyboard <em>and</em> note value — <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> — below in either order), or <strong>Steady (Basics)</strong> (even half notes for a gentle start).</li>
        <li><strong>3. Step-by-Step Staff Discovery:</strong> Once a note is fully solved, its <strong>Solfège name</strong> (or degree number <code>1–7</code>) appears below the staff and focus moves cleanly to the next question mark.</li>
        <li><strong>4. Replay &amp; Tap Notes Directly:</strong> Tap <strong>▶ Play</strong> anytime to re-hear the full phrase while solved notes stay visible. <strong>Replay Tone</strong> (or tapping a solved/current note right on the staff) isolates just that note with a short pulse reference.</li>
      </ul>

      <h3>Levels, Keys &amp; Controls</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1 – Do–Fa:</strong> Short phrases drawn from the lower tetrachord (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Level 2 – Sol–Do:</strong> Short phrases focused on the upper tension space (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Level 3 – Full Key:</strong> All seven Solfège degrees (<code>Do</code> through <code>Do</code>).</li>
        <li><strong>Level 4 – Harmonic Minor:</strong> The minor scale with a raised leading tone (<code>Ti</code>).</li>
        <li><strong>Levels 5 &amp; 6 – Long Phrases:</strong> More notes and triad leaps, first in major, then in harmonic minor.</li>
        <li><strong>Key and range:</strong> Above the level list, choose <strong>C Major / C minor</strong> or <strong>Random keys</strong>, and <strong>1 Octave</strong> or <strong>Multi-Octave</strong>. Progress counts separately for each combination. “Also practiced” on a level names the other combinations you already know.</li>
        <li><strong>Helpers:</strong> Above the staff, control <strong>Key</strong>, <strong>Pulse: On/Off</strong>, and <strong>Tempo (BPM)</strong>; below sit <strong>Tonic (Do)</strong>, <strong>Auto-Next</strong> (bottom left), <strong>Listen Only</strong> and the <strong>Category Exam</strong>.</li>
      </ul>

      <h3>Comparing phrases and identifying features</h3>
      <p><strong>Spot the change:</strong> Compare A with B. In level 3 each pair of beats forms one bar. In level 5 you hear just one version. Count from the left to find the wrong note in the score.</p>
      <p><strong>Musical features:</strong> Is the phrase getting louder or softer? Listen for gaps to judge articulation and the time between attacks to judge tempo. The third above the final note helps you tell major from minor.</p>

      <h3>Several voices, jazz and singing</h3>
      <ul class="article-steps-list">
        <li><strong>Hear voices:</strong> Several voices sound together. Pick the notation of the voice you are asked for.</li>
        <li><strong>Two listening questions:</strong> Listen to one phrase and answer both questions before checking.</li>
        <li><strong>Jazz phrases:</strong> Short jazz motifs, from recognizing and completing them to swing dictation.</li>
        <li><strong>Sing a voice back:</strong> Hear several voices, then sing the one you are asked for on your own. Only pitch order counts.</li>
        <li><strong>Sing Melodies:</strong> Lauscher plays a short melody and you sing it back. The microphone gives you feedback on every note.</li>
      </ul>
    `,
    fr: `
      <h3>Comparaison et caractéristiques</h3>
      <p>Compare A et B. Au niveau 3, chaque mesure compte deux temps. Au niveau 5, tu entends une seule version. Compte depuis la gauche pour trouver la fausse note sur la partition.</p>
      <p>Le volume augmente-t-il ou diminue-t-il ? Écoute les silences pour distinguer l’articulation et l’intervalle entre les attaques pour le tempo. La tierce au-dessus de la note finale aide à distinguer majeur et mineur.</p>

      <h3>Dictée mélodique</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadence, décompte &amp; vraie portée musicale :</strong> Une progression d’ancrage (<code>I – vi – IV – V</code>) fixe la tonalité, suivie d’une mesure de décompte en <code>4/4</code> ou <code>3/4</code> avant 4 à 6 notes (croches, noires, noires pointées, blanches et silences) affichées directement sur la portée.</li>
        <li><strong>2. Trois styles au choix :</strong> Sur la page de sélection, choisissez <strong>Mélodie rythmée</strong> (les durées s’affichent déjà sur la portée pour se concentrer sur la hauteur), <strong>Dictée combinée</strong> (trouvez la hauteur au clavier <em>et</em> la valeur rythmique <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> en dessous dans n’importe quel ordre) ou <strong>Régulier (Bases)</strong> (4 blanches régulières pour démarrer).</li>
        <li><strong>3. Résolution pas à pas sur la portée :</strong> Dès qu’une note est validée, son nom (<code>Do–Ti</code> ou chiffre de degré <code>1–7</code>) apparaît sous la portée et le curseur passe au point d’interrogation suivant.</li>
        <li><strong>4. Réécouter &amp; toucher les notes directement :</strong> Touchez <strong>▶ Écouter</strong> pour réentendre toute la phrase sans perdre votre progression. <strong>Réécouter</strong> (ou un appui direct sur une note déjà résolue ou active sur la portée) isole cette note avec un court repère rythmique.</li>
      </ul>

      <h3>Niveaux, tonalités &amp; commandes</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1 – Do–Fa :</strong> Phrases de 4 à 5 notes issues du tétracorde inférieur (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Niveau 2 – Sol–Do :</strong> Phrases de 4 à 6 notes sur la moitié supérieure (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Niveau 3 – Tonalité complète :</strong> Les sept degrés (<code>Do</code> à <code>Do</code>) sur 4 à 6 notes.</li>
        <li><strong>Examen de catégorie, niveaux 4 &amp; 5 :</strong> le niveau 4 – Maître utilise toute la gamme dans des tonalités changeantes sur plusieurs octaves ; le niveau 5 est une dictée mélodique combinée (hauteur &amp; rythme, 4 à 6 notes).</li>
        <li><strong>Tonalités, octaves &amp; aides :</strong> Entraînez-vous en <code>Do majeur</code> ou dans des tonalités aléatoires, sur 1 ou plusieurs octaves. En haut, réglez <strong>Tonalité</strong>, <strong>Pulsation : Oui/Non</strong> et <strong>Tempo (BPM)</strong> ; en bas se trouvent <strong>Tonique (Do)</strong>, <strong>Suivant auto</strong> (à gauche), <strong>Écoute seule</strong> ainsi que l’<strong>Examen</strong> à 5 niveaux.</li>
      </ul>
    `,
    es: `
      <h3>Comparación y rasgos musicales</h3>
      <p>Compara A con B. En el nivel 3 cada compás tiene dos pulsos. En el nivel 5 escuchas una sola versión. Cuenta desde la izquierda para localizar la nota incorrecta en la partitura.</p>
      <p>¿Sube o baja el volumen? Escucha las pausas para reconocer la articulación y el tiempo entre ataques para el tempo. La tercera sobre la nota final ayuda a distinguir mayor y menor.</p>

      <h3>Dictado melódico</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadencia, cuenta previa &amp; pentagrama real:</strong> Una progresión de anclaje (<code>I – vi – IV – V</code>) fija la tonalidad, seguida de un compás de cuenta previa en <code>4/4</code> o <code>3/4</code> antes de 4 a 6 notas (corcheas, negras, negras con puntillo, blancas y silencios) que se muestran directamente en el pentagrama.</li>
        <li><strong>2. Tres estilos a elegir:</strong> En la página de selección, elige <strong>Melodía rítmica</strong> (las duraciones ya se muestran en el pentagrama para concentrarte en la altura), <strong>Dictado combinado</strong> (encuentra la altura en el teclado <em>y</em> la figura rítmica <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> debajo, en cualquier orden) o <strong>Regular (bases)</strong> (4 blancas regulares para empezar).</li>
        <li><strong>3. Resolución paso a paso en el pentagrama:</strong> En cuanto se valida una nota, su nombre (<code>Do–Ti</code> o número de grado <code>1–7</code>) aparece bajo el pentagrama y el cursor pasa al siguiente signo de interrogación.</li>
        <li><strong>4. Volver a escuchar &amp; tocar las notas directamente:</strong> Toca <strong>▶ Escuchar</strong> para oír de nuevo toda la frase sin perder tu progreso. <strong>Repetir</strong> (o tocar directamente una nota ya resuelta o activa en el pentagrama) aísla esa nota con una breve referencia rítmica.</li>
      </ul>

      <h3>Niveles, tonalidades &amp; controles</h3>
      <ul class="article-steps-list">
        <li><strong>Nivel 1 – Do–Fa:</strong> Frases de 4 a 5 notas del tetracordo inferior (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Nivel 2 – Sol–Do:</strong> Frases de 4 a 6 notas sobre la mitad superior (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Nivel 3 – Tonalidad completa:</strong> Los siete grados (<code>Do</code> a <code>Do</code>) en 4 a 6 notas.</li>
        <li><strong>Examen de categoría, niveles 4 y 5:</strong> el nivel 4 – Maestro usa toda la escala en tonalidades cambiantes y en varias octavas; el nivel 5 es un dictado melódico combinado (altura y ritmo, 4 a 6 notas).</li>
        <li><strong>Tonalidades, octavas &amp; ayudas:</strong> Practica en <code>Do mayor</code> o en tonalidades aleatorias, en 1 o varias octavas. Arriba, ajusta <strong>Tonalidad</strong>, <strong>Pulso: sí/no</strong> y <strong>Tempo (BPM)</strong>; abajo están <strong>Tónica (Do)</strong>, <strong>Siguiente automático</strong> (a la izquierda), <strong>Solo escucha</strong> y el <strong>Examen</strong> de 5 niveles.</li>
      </ul>
    `,
    it: `
      <h3>Confronto e caratteristiche musicali</h3>
      <p>Confronta A e B. Al livello 3 ogni battuta ha due pulsazioni. Al livello 5 ascolti una sola versione. Conta da sinistra per trovare la nota errata sullo spartito.</p>
      <p>Il volume aumenta o diminuisce? Ascolta i silenzi per riconoscere l’articolazione e la distanza tra gli attacchi per il tempo. La terza sopra la nota finale aiuta a distinguere maggiore e minore.</p>

      <h3>Dettato melodico</h3>
      <ul class="article-steps-list">
        <li><strong>1. Cadenza, conteggio iniziale &amp; vero pentagramma:</strong> Una progressione di ancoraggio (<code>I – vi – IV – V</code>) fissa la tonalità, seguita da una battuta di conteggio iniziale in <code>4/4</code> o <code>3/4</code> prima di 4–6 note (crome, semiminime, semiminime col punto, minime e pause) visualizzate direttamente sul pentagramma.</li>
        <li><strong>2. Tre stili a scelta:</strong> Nella pagina di selezione scegli <strong>Melodia ritmica</strong> (le durate sono già visibili sul pentagramma per concentrarti sulle altezze), <strong>Dettato combinato</strong> (trova l’altezza sulla tastiera <em>e</em> la figura ritmica <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> sotto, in qualsiasi ordine) oppure <strong>Regolare (basi)</strong> (4 minime regolari per iniziare).</li>
        <li><strong>3. Risoluzione passo dopo passo sul pentagramma:</strong> Non appena una nota è confermata, il suo nome (<code>Do–Ti</code> o numero di grado <code>1–7</code>) compare sotto il pentagramma e il cursore passa al punto interrogativo successivo.</li>
        <li><strong>4. Riascoltare &amp; toccare direttamente le note:</strong> Tocca <strong>▶ Ascolta</strong> per risentire tutta la frase senza perdere i tuoi progressi. <strong>Ripeti</strong> (oppure toccare direttamente una nota già risolta o attiva sul pentagramma) isola quella singola nota con un breve riferimento ritmico.</li>
      </ul>

      <h3>Livelli, tonalità &amp; comandi</h3>
      <ul class="article-steps-list">
        <li><strong>Livello 1 – Do–Fa:</strong> Frasi di 4–5 note del tetracordo inferiore (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Livello 2 – Sol–Do:</strong> Frasi di 4–6 note sulla metà superiore (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Livello 3 – Tonalità completa:</strong> Tutti e sette i gradi (da <code>Do</code> a <code>Do</code>) in 4–6 note.</li>
        <li><strong>Esame di categoria, livelli 4 e 5:</strong> il livello 4 – Maestro usa tutta la scala in tonalità che cambiano su più ottave; il livello 5 è un dettato melodico combinato (altezza e ritmo, 4–6 note).</li>
        <li><strong>Tonalità, ottave &amp; aiuti:</strong> Allenati in <code>Do maggiore</code> o in tonalità casuali, su 1 o più ottave. In alto regoli <strong>Tonalità</strong>, <strong>Battito: sì/no</strong> e <strong>Tempo (BPM)</strong>; sotto trovi <strong>Tonica (Do)</strong>, <strong>Avanti automatico</strong> (a sinistra), <strong>Solo ascolto</strong> e l’<strong>Esame</strong> su 5 livelli.</li>
      </ul>
    `,
    pl: `
      <h3>Porównywanie fraz i cechy muzyczne</h3>
      <p>Porównaj A z B. Na poziomie 3 każdy takt ma dwa uderzenia. Na poziomie 5 słyszysz jedną wersję. Licz od lewej, aby znaleźć błędną nutę w zapisie.</p>
      <p>Czy głośność rośnie, czy maleje? Przerwy między dźwiękami wskazują artykulację, a odstępy między ich początkami wskazują tempo. Tercja nad ostatnim dźwiękiem pomaga rozróżnić dur i moll.</p>

      <h3>Dyktando melodyczne</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kadencja, odliczanie i prawdziwa pięciolinia:</strong> Progresja <code>I – vi – IV – V</code> osadza tonację, po czym następuje 1 takt odliczania w <code>4/4</code> lub <code>3/4</code> i melodia 4–6 nut (ósemki, ćwierćnuty, ćwierćnuty z kropką, półnuty i pauzy) zapisana na pięciolinii.</li>
        <li><strong>2. Trzy style melodii:</strong> Na stronie kategorii wybierz <strong>Melodia rytmiczna</strong> (wartości nut są już widoczne na pięciolinii, skupiasz się na wysokości), <strong>Dyktando kombi</strong> (określasz wysokość na klawiaturze <em>i</em> długość <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> poniżej w dowolnej kolejności) albo <strong>Równomiernie (Baza)</strong> (4 równe półnuty na lekki start).</li>
        <li><strong>3. Odkrywanie krok po kroku:</strong> Po odgadnięciu nuty jej nazwa (<code>Do–Ti</code> lub cyfra stopnia <code>1–7</code>) pojawia się pod pięciolinią, a uwaga przechodzi dalej.</li>
        <li><strong>4. Odsłuch i dotykanie nut na pięciolinii:</strong> Klikaj <strong>▶ Odtwórz</strong>, aby powtórzyć całą frazę bez utraty postępu. <strong>Powtórz dźwięk</strong> (lub dotknięcie odgadniętej albo aktywnej nuty bezpośrednio na pięciolinii) odtwarza ten jeden dźwięk z krótkim pulsem odniesienia.</li>
      </ul>

      <h3>Poziomy, tonacje i sterowanie</h3>
      <ul class="article-steps-list">
        <li><strong>Poziom 1 — Do–Fa:</strong> Frazy 4–5-nutowe w dolnym tetrachordzie (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Poziom 2 — Sol–Do:</strong> Frazy 4–6-nutowe w górnym rejestrze (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Poziom 3 — Cała gama:</strong> Wszystkie siedem stopni (od <code>Do</code> do <code>Do</code>) w frazach 4–6-nutowych.</li>
        <li><strong>Egzamin kategorii, poziomy 4 i 5:</strong> poziom 4 — Mistrz obejmuje całą gamę w zmiennych tonacjach i kilku oktawach; poziom 5 to dyktando kombi (wysokość i rytm, 4–6 nut).</li>
        <li><strong>Tonacje, oktawy i pomoce:</strong> Ćwicz w stałym <code>C-dur</code> lub losowych tonacjach, w jednej lub wielu oktawach. U góry ustawisz <strong>Tonację</strong>, <strong>Puls: Wł./Wył.</strong> i <strong>Tempo (BPM)</strong>; u dołu czekają <strong>Tonika (Do)</strong>, przycisk <strong>Autonastępne</strong> (po lewej), <strong>Tylko słuchaj</strong> oraz 5-poziomowy <strong>Egzamin kategorii</strong>.</li>
      </ul>
    `,
    tr: `
      <h3>Karşılaştırma ve müzikal özellikler</h3>
      <p>A ile B’yi karşılaştır. 3. seviyede her ölçü iki vuruştur. 5. seviyede tek bir yorum dinlersin. Yanlış notayı bulmak için soldan say.</p>
      <p>Ses gürleşiyor mu, hafifliyor mu? Artikülasyon için boşlukları, tempo için ses başlangıçları arasındaki süreyi dinle. Son sesin üzerindeki üçlü, majör ve minörü ayırt etmene yardımcı olur.</p>

      <h3>Melodi diktesi</h3>
      <ul class="article-steps-list">
        <li><strong>1. Kadans, ön sayım &amp; gerçek dizek:</strong> Bir sabitleme yürüyüşü (<code>I – vi – IV – V</code>) tonu kurar; ardından <code>4/4</code> veya <code>3/4</code>'te bir ölçülük ön sayım ve doğrudan dizekte görünen 4–6 nota (sekizlik, dörtlük, noktalı dörtlük, ikilik ve suslar) gelir.</li>
        <li><strong>2. Üç stil seçeneği:</strong> Seçim sayfasında <strong>Ritmik melodi</strong> (perdelere odaklanman için süreler dizekte hazırdır), <strong>Birleşik dikte</strong> (klavyeden perdeyi <em>ve</em> alttan ritim değerini <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> istediğin sırayla bul) veya <strong>Düzenli (temel)</strong> (başlangıç için 4 eşit ikilik nota) arasında seçim yap.</li>
        <li><strong>3. Dizekte adım adım çözüm:</strong> Bir nota doğrulandığı anda adı (<code>Do–Ti</code> veya derece numarası <code>1–7</code>) dizeğin altında belirir ve imleç bir sonraki soru işaretine geçer.</li>
        <li><strong>4. Tekrar dinleme &amp; notalara doğrudan dokunma:</strong> İlerlemeni kaybetmeden tüm cümleyi yeniden dinlemek için <strong>▶ Dinle</strong>'ye dokun. <strong>Tekrarla</strong> (veya dizekte çözülmüş ya da aktif bir notaya doğrudan dokunmak) o tek notayı kısa bir ritmik referansla yalıtır.</li>
      </ul>

      <h3>Seviyeler, tonlar &amp; kontroller</h3>
      <ul class="article-steps-list">
        <li><strong>Seviye 1 – Do–Fa:</strong> Alt dörtlüden (<code>Do, Re, Mi, Fa</code>) 4–5 notalık cümleler.</li>
        <li><strong>Seviye 2 – Sol–Do:</strong> Üst yarıdan (<code>Sol, La, Ti, Do</code>) 4–6 notalık cümleler.</li>
        <li><strong>Seviye 3 – Tam ton:</strong> 4–6 notada yedi derecenin tamamı (<code>Do</code>'dan <code>Do</code>'ya).</li>
        <li><strong>Kategori sınavı, seviye 4 ve 5:</strong> Seviye 4 – Usta, değişen tonlarda ve birden fazla oktavda dizinin tamamını kullanır; seviye 5 birleşik bir melodi diktesidir (perde ve ritim, 4–6 nota).</li>
        <li><strong>Tonlar, oktavlar &amp; yardımcılar:</strong> <code>Do majör</code> veya rastgele tonlarda, 1 ya da birden fazla oktavda çalış. Üstte <strong>Ton</strong>, <strong>Vuruş: açık/kapalı</strong> ve <strong>Tempo (BPM)</strong> ayarlanır; altta <strong>Tonik (Do)</strong>, <strong>Otomatik İleri</strong> (solda), <strong>Yalnızca Dinle</strong> ve 5 seviyeli <strong>Sınav</strong> yer alır.</li>
      </ul>
    `,
    uk: `
      <h3>Порівняння фраз і музичні ознаки</h3>
      <p>Порівняй A і B. На рівні 3 у кожному такті дві долі. На рівні 5 звучить один варіант. Рахуй зліва, щоб знайти хибну ноту в записі.</p>
      <p>Гучність зростає чи спадає? Для артикуляції слухай паузи, для темпу — час між початками звуків. Терція над останнім звуком допомагає розрізнити мажор і мінор.</p>

      <h3>Мелодичний диктант</h3>
      <ul class="article-steps-list">
        <li><strong>1. Каданс, відлік і справжній нотний стан:</strong> Послідовність <code>I – vi – IV – V</code> фіксує тональність, далі йде 1 такт відліку в розмірі <code>4/4</code> або <code>3/4</code>, а потім 4–6 нот (восьмі, чверті, чверті з крапкою, половинні та паузи), видимі на нотному стані.</li>
        <li><strong>2. Три стилі мелодій:</strong> На сторінці категорії обирай <strong>Ритмічна мелодія</strong> (тривалості вже показано на стані, фокус на висоті), <strong>Комбо-диктант</strong> (визначаєш висоту на клавіатурі <em>і</em> тривалість <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> унизу в будь-якому порядку) або <strong>Рівномірно (База)</strong> (4 рівні половинні ноти для старту).</li>
        <li><strong>3. Послідовне розкриття на нотоносці:</strong> Щойно нота розгадана, її назва (<code>Do–Ti</code> або цифра ступеня <code>1–7</code>) з’являється під нотним станом, а фокус іде до наступного знака питання.</li>
        <li><strong>4. Повтор і натискання на ноти:</strong> Натискай <strong>▶ Слухати</strong>, щоб почути всю фразу без втрати прогресу. <strong>Ще раз ноту</strong> (або клік по вже розгаданій чи поточній ноті на стані) програє окремо цей звук із коротким пульсом.</li>
      </ul>

      <h3>Рівні, тональності та керування</h3>
      <ul class="article-steps-list">
        <li><strong>Рівень 1 — Do–Fa:</strong> Фрази з 4–5 нот у нижньому тетрахорді (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>Рівень 2 — Sol–Do:</strong> Фрази з 4–6 нот у верхньому діапазоні (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>Рівень 3 — Уся тональність:</strong> Усі сім ступенів (від <code>Do</code> до <code>Do</code>) у фразах з 4–6 нот.</li>
        <li><strong>Іспит категорії, рівні 4 і 5:</strong> рівень 4 — Майстер охоплює всю гаму в змінних тональностях і кількох октавах; рівень 5 — комбо-диктант мелодії (висота й ритм, 4–6 нот).</li>
        <li><strong>Тональності, октави й помічники:</strong> Тренуйся в <code>до мажорі</code> чи змінних тональностях, в одній або кількох октавах. Угорі керуй <strong>Тональністю</strong>, <strong>Пульсом</strong> і <strong>Темпом (BPM)</strong>; унизу є <strong>Тоніка (Do)</strong>, кнопка <strong>Авто-переходу</strong> (ліворуч), <strong>Лише слухати</strong> та 5-рівневий <strong>Іспит категорії</strong>.</li>
      </ul>
    `,
    ur: `
      <h3>دھنوں کا موازنہ اور خصوصیات</h3>
      <p>A اور B کا موازنہ کریں۔ سطح 3 پر ہر میزان میں دو ضربیں ہیں۔ سطح 5 پر صرف ایک دھن سنائی دیتی ہے۔ غلط سُر تلاش کرنے کے لیے بائیں سے گنیں۔</p>
      <p>کیا آواز بلند ہو رہی ہے یا مدھم؟ ادائیگی کے لیے وقفوں اور رفتار کے لیے سُروں کی شروعات کے درمیان وقت پر توجہ دیں۔ آخری سُر سے اوپر کا تیسرا سُر میجر اور مائنر میں فرق بتاتا ہے۔</p>

      <h3>دھن کی املا</h3>
      <ul class="article-steps-list">
        <li><strong>1. کیڈینس، گنتی اور اصلی میوزک اسٹاف:</strong> سلسلہ (<code>I – vi – IV – V</code>) کان کو کلید میں جماتا ہے، پھر <code>4/4</code> یا <code>3/4</code> گنتی کے بعد 4–6 نوٹس اسٹاف پر نظر آتے اور بجتے ہیں۔</li>
        <li><strong>2. تین قابلِ انتخاب انداز:</strong> چنیں <strong>ردھمک دھن</strong> (لمبائی اسٹاف پر نظر آتی ہے، آپ سُر پہچانتے ہیں)، <strong>مکمل ڈکٹیشن</strong> (کی بورڈ پر سُر <em>اور</em> نیچے نوٹ کا دورانیہ <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> کسی بھی ترتیب میں حل کریں) یا <strong>یکساں (بنیادی)</strong> (4 سادہ ہاف نوٹس)۔</li>
        <li><strong>3. اسٹاف پر قدم بہ قدم دریافت:</strong> ہر نوٹ حل ہونے پر اس کا نام (<code>Do–Ti</code> یا درجہ نمبر <code>1–7</code>) نیچے ظاہر ہوتا اور اگلا سوالیہ نشان فعال ہو جاتا ہے۔</li>
        <li><strong>4. دوبارہ سنیں اور نوٹس پر ٹیپ کریں:</strong> <strong>▶ چلائیں</strong> دبا کر پوری دھن سنیں، یا <strong>سُر دوبارہ سنیں</strong> (یا اسٹاف پر حل شدہ/موجودہ نوٹ پر ٹیپ) سے صرف اس ایک نوٹ کو سنیں۔</li>
      </ul>

      <h3>لیولز، کلیدیں اور کنٹرولز</h3>
      <ul class="article-steps-list">
        <li><strong>لیول 1 – Do–Fa:</strong> زیریں ٹیٹرا کارڈ (<code>Do, Re, Mi, Fa</code>) سے 4–5 نوٹس۔</li>
        <li><strong>لیول 2 – Sol–Do:</strong> بالائی حصے (<code>Sol, La, Ti, Do</code>) سے 4–6 نوٹس۔</li>
        <li><strong>لیول 3 – مکمل کلید:</strong> تمام سات درجات (<code>Do</code> تا <code>Do</code>) پر 4–6 نوٹس۔</li>
        <li><strong>زمرہ امتحان، لیول 4 اور 5:</strong> لیول 4 – ماسٹر بدلتی کلیدوں اور کئی آکٹیو میں پورا اسکیل استعمال کرتا ہے؛ لیول 5 مکمل دھن ڈکٹیشن ہے (سُر اور ردھم، 4–6 نوٹس)۔</li>
        <li><strong>کلیدیں، آکٹیو اور مددگار بٹن:</strong> <code>C میجر</code> یا بدلتی کلیدوں اور ایک یا متعدد آکٹیو میں مشق کریں۔ اوپر <strong>کلید</strong>، <strong>نبض: آن/آف</strong> اور <strong>ٹیمپو (BPM)</strong> بدلیں؛ نیچے <strong>ٹانک (Do)</strong>، بائیں جانب <strong>خودکار اگلا</strong> بٹن، <strong>صرف سنیں</strong> اور 5 سطحی <strong>زمرہ امتحان</strong> موجود ہیں۔</li>
      </ul>
    `,
    ar: `
      <h3>مقارنة الجمل والسمات الموسيقية</h3>
      <p>قارن بين A وB. في المستوى 3 تتكون كل مازورة من نبضتين. في المستوى 5 تسمع نسخة واحدة. عدّ من اليسار لتحديد النغمة الخاطئة في المدونة.</p>
      <p>هل يزداد الصوت أم يخفت؟ انتبه إلى الفواصل الصامتة لتمييز أسلوب الأداء وإلى الوقت بين بدايات النغمات لتحديد السرعة. تساعدك الثالثة فوق النغمة الأخيرة على تمييز السلم الكبير من الصغير.</p>

      <h3>الإملاء اللحني</h3>
      <ul class="article-steps-list">
        <li><strong>1. القفلة، العدّ التمهيدي والمدرج الموسيقي:</strong> يرسّخ تتابع ثابت من 4 تآلفات (<code>I – vi – IV – V</code>) أذنك في السلم، تليه مازورة عدّ في <code>4/4</code> أو <code>3/4</code> قبل عزف 4–6 نغمات موسيقية بأثمان وأرباع وأرباع منقوطة وأنصاف وسكتات تظهر مباشرةً على المدرج.</li>
        <li><strong>2. ثلاثة أنماط قابلة للاختيار:</strong> في صفحة الفئة، اختر <strong>لحن إيقاعي</strong> (تظهر أزمنة النغمات مباشرةً على المدرج بينما تحلّ الطبقة)، أو <strong>إملاء كامل</strong> (تحلّ الطبقة على لوحة المفاتيح <em>وكذلك</em> قيمة النغمة — <code>1/8</code>، <code>1/4</code>، <code>1/4.</code>، <code>1/2</code> — في الأسفل بأي ترتيب)، أو <strong>ثابت (الأساسيات)</strong> (4 أنصاف متساوية لبداية ميسّرة).</li>
        <li><strong>3. اكتشاف المدرج خطوةً بخطوة:</strong> ما إن تُحلّ نغمة بالكامل، يظهر <strong>اسم الصولفيج</strong> (أو رقم الدرجة <code>1–7</code>) تحت المدرج وينتقل التركيز تلقائياً إلى علامة الاستفهام التالية.</li>
        <li><strong>4. الإعادة والنقر المباشر على النغمات:</strong> انقر <strong>▶ تشغيل</strong> في أي وقت لإعادة سماع الجملة كاملة مع بقاء النغمات المحلولة ظاهرة. ويعزل <strong>إعادة النغمة</strong> (أو النقر على نغمة محلولة/حالية مباشرةً على المدرج) تلك النغمة وحدها مع مرجع نبضي قصير.</li>
      </ul>

      <h3>المستويات والسلالم وأدوات التحكم</h3>
      <ul class="article-steps-list">
        <li><strong>المستوى 1 – Do–Fa:</strong> جمل من 4–5 نغمات مأخوذة من التتراكورد السفلي (<code>Do, Re, Mi, Fa</code>).</li>
        <li><strong>المستوى 2 – Sol–Do:</strong> جمل من 4–6 نغمات مركّزة على فضاء التوتر العلوي (<code>Sol, La, Ti, Do</code>).</li>
        <li><strong>المستوى 3 – السلم الكامل:</strong> جميع درجات الصولفيج السبع (من <code>Do</code> إلى <code>Do</code>) عبر 4–6 نغمات.</li>
        <li><strong>اختبار الفئة، المستويان 4 و5:</strong> يستخدم المستوى 4 – المحترف السلم كاملاً في سلالم متغيرة عبر عدة أوكتافات؛ والمستوى 5 إملاء لحني كامل (طبقة الصوت والإيقاع، 4–6 نغمات).</li>
        <li><strong>أوضاع السلم والأوكتافات والمساعدات:</strong> تدرّب في <code>دو الكبير</code> الثابت أو في سلالم عشوائية، وضمن أوكتاف واحد أو عبر عدة طبقات. وفوق المدرج تحكّم في <strong>السلم</strong> و<strong>النبض: تشغيل/إيقاف</strong> و<strong>سرعة الإيقاع (BPM)</strong>؛ وتحته تجد <strong>القرار (Do)</strong> و<strong>التالي تلقائياً</strong> و<strong>الاستماع فقط</strong>، بالإضافة إلى <strong>اختبار الفئة</strong> ذي الـ 5 مستويات.</li>
      </ul>
    `
  })
});
