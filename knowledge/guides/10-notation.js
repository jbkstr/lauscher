// Lauscher • Wissen – guides/10-notation
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "notation", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Notation & Notenlesen",
    "en": "How It Works • Notation & Sight-Reading",
    "fr": "Mode d’emploi • Notation & Lecture de notes",
    "es": "Instrucciones • Notación & lectura de notas",
    "it": "Istruzioni • Notazione & lettura delle note",
    "pl": "Instrukcja • Czytanie nut",
    "tr": "Rehber • Notasyon & Nota Okuma",
    "uk": "Як це працює • Нотна грамота",
    "ur": "طریقہ کار • نوٹیشن اور اسٹاف ریڈنگ",
    "ar": "كيف يعمل • التدوين وقراءة النوتة"
  }),
  title: text({
    "de": "So funktioniert das Notenlesen-Training",
    "en": "How Sight-Reading Training Works",
    "fr": "Comment fonctionne l’entraînement à la lecture de notes",
    "es": "Cómo funciona el entrenamiento de lectura de notas",
    "it": "Come funziona l’allenamento di lettura delle note",
    "pl": "Jak działa trening czytania nut",
    "tr": "Nota okuma çalışması nasıl işler?",
    "uk": "Як працює тренування читання з листа",
    "ur": "اسٹاف ریڈنگ کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب قراءة النوتة الفورية"
  }),
  lead: text({
    "de": "Lies Noten, Intervalle und Akkorde in verschiedenen Schlüsseln, bilde sie selbst und schreibe nach Gehör auf, was du hörst.",
    "en": "Read notes, intervals and chords in different clefs, write them yourself and notate what you hear.",
    "fr": "Lis des notes, des intervalles et des accords dans différentes clés ou sur une double portée.",
    "es": "Lee notas, intervalos y acordes en distintas claves o practica en el doble pentagrama.",
    "it": "Leggi note, intervalli e accordi in varie chiavi o esercitati sul doppio pentagramma.",
    "pl": "Czytaj nuty, interwały i akordy w różnych kluczach lub ćwicz na dwóch pięcioliniach.",
    "tr": "Farklı anahtarlarda nota, aralık ve akor oku veya çift dizekte çalış.",
    "uk": "Читай ноти, інтервали й акорди в різних ключах або тренуйся на подвійному нотному стані.",
    "ur": "مختلف کلیف میں سُر، وقفے اور کارڈز پڑھیں یا گرینڈ اسٹاف پر مشق کریں۔",
    "ar": "اقرأ النغمات والمسافات والتآلفات في مفاتيح مختلفة أو تمرّن على المدرج المزدوج."
  }),
  sections: html({
    de: `
      <h3>Noten lesen</h3>
      <ul class="article-steps-list">
        <li><strong>Einzelne Noten:</strong> Im <strong>Violin-</strong>, <strong>Bass-</strong>, <strong>Altschlüssel</strong>, <strong>Tenorschlüssel</strong> und bei <strong>Alle Schlüssel gemischt</strong> (wechselt alle 3 Noten mit kleinem Schlüsselsignal) sowie im zweizeiligen <strong>Doppelsystem</strong> (Violin- &amp; Bassschlüssel gemeinsam) leuchtet links die aktuelle Zielnote. Du tippst sie unten auf der Klaviatur an – bei Treffer rückt die Reihe flüssig weiter.</li>
        <li><strong>Akkorde lesen:</strong> Gestapelte Dreiklänge &amp; Septakkorde erscheinen direkt im Notensystem. Statt Einzeltasten wählst du unten aus <strong>Akkordsymbol-Kacheln</strong> (z. B. <code>E, Em, E7, Esus4</code>): Stufe 1 im Violinschlüssel, Stufe 2 im Bassschlüssel, Stufe 3 mit Umkehrungen in beiden Schlüsseln und Stufe 4 mit allen Typen &amp; Septakkorden.</li>
        <li><strong>Intervalle lesen:</strong> Melodisch stehen die Noten nebeneinander, harmonisch übereinander. Zähle beide Noten mit. Ab Stufe 3 zählt auch die Qualität. Im Zufallsmodus wechselt die Tonart nach acht Notenpaaren.</li>
        <li><strong>Tonarten-Blattspiel:</strong> Lies ganze Phrasen mit Vorzeichen am Systemanfang.</li>
        <li><strong>Vom Blatt singen:</strong> Du hörst den Startton und singst die Noten im eigenen Tempo. Das Mikrofon prüft die Tonhöhen.</li>
        <li><strong>Irrtümer &amp; Überspringen:</strong> Falsche Tasten oder Kacheln werden als falsch markiert und stoppen die Reihe, damit du Position, Schlüssel oder Umkehrung ruhig prüfen kannst. Mit <strong>Überspringen</strong> siehst du die Lösung und rückst weiter.</li>
      </ul>

      <h3>Selbst bilden</h3>
      <ul class="article-steps-list">
        <li><strong>Intervalle bilden:</strong> Tippe die zweite Note ins System, wähle ihr Vorzeichen und prüfe sie.</li>
        <li><strong>Akkorde bilden:</strong> Setze die fehlenden Töne in enger Lage über den Bass. Zum Ändern wählst du unten einen Ton aus.</li>
      </ul>

      <h3>Diktate</h3>
      <ul class="article-steps-list">
        <li><strong>Melodielücken:</strong> Höre die ganze Melodie, wähle eine Lücke und tippe die Tonhöhe ins System. Der Rhythmus ist vorgegeben.</li>
        <li><strong>Rhythmus notieren:</strong> Schreibe jeden Takt frei auf die Rhythmuszeile, mit Notenwerten, Pausen, Punktierungen, Haltebögen und Triolen.</li>
        <li><strong>Melodiediktat (frei):</strong> Wähle den Notenwert und tippe die Tonhöhe ins Notensystem. Hier schreibst du Rhythmus und Töne selbst.</li>
        <li><strong>Zweistimmiges Diktat:</strong> Zwei Stimmen erklingen zusammen. Am Anfang notierst du eine davon, später beide.</li>
      </ul>

      <h3>Musiklehre und Tabulatur</h3>
      <ul class="article-steps-list">
        <li><strong>Tonart bestimmen:</strong> Lies die Tonart aus den Vorzeichen ab. Dieselbe Vorzeichnung kann für Dur oder Moll stehen.</li>
        <li><strong>Tonleiter erkennen:</strong> Die Halbtonschritte verraten den Typ.</li>
        <li><strong>Taktart lesen:</strong> Jede Klammer markiert einen Schlag. So erkennst du etwa zwei halbe Schläge im 2/2-Takt (alla breve) und vier Viertelschläge im 4/4-Takt.</li>
        <li><strong>Symbole &amp; Spielanweisungen:</strong> Dynamik, Tempo, Artikulation, Verzierungen und Ablaufzeichen wie <strong>Segno</strong> und <strong>Coda</strong>. Zum Nachschlagen gibt es im Wissens-Hub <strong>Vortragszeichen &amp; Symbole</strong> mit Hörbeispielen.</li>
        <li><strong>Tabulatur:</strong> Lies Zahlen und Akkorde für Gitarre und Bass, setze Griffe und schreibe Phrasen nach Gehör auf. Dazu gibt es eigene Anleitungen.</li>
      </ul>

      <h3>Schwierigkeitsstufen &amp; Generalvorzeichen</h3>
      <ul class="article-steps-list">
        <li><strong>Einzelne Noten:</strong> Stufe 1 (5 Linien &amp; 4 Zwischenräume), Stufe 2 (<code>±2 Hilfslinien</code>), Stufe 3 (<code>±3 Hilfslinien</code>) und Stufe 4 mit Versetzungszeichen (<code>♯</code>/<code>♭</code> bzw. Auflösungszeichen <code>♮</code> bei aktiver Tonart) – in deutscher (<code>H / B / Fis</code>) oder internationaler Schreibweise (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Generalvorzeichen (1–6 ♯/♭):</strong> Wähle oben auf der Auswahlseite oder live über den Button <strong>Tonart</strong> im Aufgabenkopf einzelne Tonarten oder rotierende Pools (Leicht, Mittel, Alle 12). Die Vorzeichen stehen wie im echten Notenheft am Systemanfang.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Audio-Steuerung, Nur hören &amp; Prüfung</h4>
        <p>Über der Eingabe schaltet <strong>Notenton: An/Aus</strong> die Klangwiedergabe stumm, wenn du ganz lautlos vom Blatt lesen willst. Unten spielt <strong>▶ Ton anhören</strong> bzw. <strong>▶ Akkord anhören</strong> die linke Zielvorgabe als optionale Hörhilfe vor – in der <strong>Kategorie-Prüfung</strong> verwandelt sich der Button in <strong>▶ Ankerton</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>), um die Lösung nicht zu verraten. Rechts startet <strong>Nur hören</strong> mit dem wählbaren <strong>Tempo</strong> (<em>Sehr langsam</em> bis <em>Sehr schnell</em>) den automatischen Lesedurchlauf.</p>
      </div>
    `,
    en: `
      <h3>Reading notes</h3>
      <ul class="article-steps-list">
        <li><strong>Single notes:</strong> In <strong>Treble</strong>, <strong>Bass</strong>, <strong>Alto</strong>, <strong>Tenor</strong>, <strong>Mixed Clefs</strong> (switches every 3 notes with a small clef preview), and two-line <strong>Grand Staff</strong> (Treble + Bass joined by a piano brace), the leftmost band marks the target note. Play it on the keyboard below to hear its true octave and advance the flow.</li>
        <li><strong>Chord Reading:</strong> Stacked triads and seventh chords appear on the staff. Instead of individual keys, pick matching <strong>chord symbol tiles</strong> (e.g., <code>E, Em, E7, Esus4</code>): Level 1 (Triads in Treble), Level 2 (Triads in Bass), Level 3 (Inversions in both clefs), and Level 4 (All Types &amp; 7th Chords).</li>
        <li><strong>Reading intervals:</strong> Melodic notes appear side by side, harmonic notes are stacked. Count both notes. From level 3, name the quality too. Random keys change after eight pairs.</li>
        <li><strong>Key-Signature Sight-Reading:</strong> Read whole phrases with sharps or flats at the start of the staff.</li>
        <li><strong>Sight-Singing:</strong> You hear the first note and sing the notes at your own pace. The microphone checks the pitches.</li>
        <li><strong>Wrong Picks &amp; Skip:</strong> Wrong keys or tiles are marked as wrong and pause the row so you can check the staff position, clef or inversion calmly. Tap <strong>Skip</strong> to see the answer and continue.</li>
      </ul>

      <h3>Writing notes</h3>
      <ul class="article-steps-list">
        <li><strong>Writing intervals:</strong> Tap the second note onto the staff, choose its accidental and check it.</li>
        <li><strong>Writing chords:</strong> Add the missing notes in close position above the bass. To change a note, select it below.</li>
      </ul>

      <h3>Dictation</h3>
      <ul class="article-steps-list">
        <li><strong>Melody gaps:</strong> Listen to the whole melody, select a gap and tap its pitch on the staff. The rhythm is given.</li>
        <li><strong>Rhythm notation:</strong> Write each bar freely on the rhythm line, with note values, rests, dots, ties and triplets.</li>
        <li><strong>Free melody dictation:</strong> Pick a note value and tap the pitch on the staff. Here you write both rhythm and notes yourself.</li>
        <li><strong>Two-Voice Dictation:</strong> Two voices sound together. At first you notate one of them, later both.</li>
      </ul>

      <h3>Music theory and tablature</h3>
      <ul class="article-steps-list">
        <li><strong>Identify the key:</strong> Read the key from its signature. The same signature can stand for major or minor.</li>
        <li><strong>Identify the scale:</strong> The semitones reveal the type.</li>
        <li><strong>Read the meter:</strong> Each bracket marks one beat. For example, 2/2 (alla breve) has two half-note beats and 4/4 has four quarter-note beats.</li>
        <li><strong>Symbols &amp; Markings:</strong> Dynamics, tempo, articulation, ornaments and roadmap signs such as <strong>Segno</strong> and <strong>Coda</strong>. To look them up, open <strong>Expression Marks &amp; Symbols</strong> in the Knowledge hub, with audio examples.</li>
        <li><strong>Tablature:</strong> Read numbers and chords for guitar and bass, place fingerings and write down phrases by ear. It has its own guides.</li>
      </ul>

      <h3>Difficulty Levels &amp; Key Signatures</h3>
      <ul class="article-steps-list">
        <li><strong>Single notes:</strong> Level 1 (5 staff lines &amp; 4 spaces), Level 2 (<code>±2 Ledger Lines</code>), Level 3 (<code>±3 Ledger Lines</code>), and Level 4 with local sharps/flats (<code>♯</code>/<code>♭</code>) or <strong>natural cancellations (<code>♮</code>)</strong> when a key signature is active — in International (<code>B / B♭ / F♯</code>) or German spelling (<code>H / B / Fis</code>).</li>
        <li><strong>Key signatures (1–6 ♯/♭):</strong> Pick any individual key or rotating pool (Easy, Medium, All 12) on the Notation page or via the live <strong>Key</strong> chip in the header. Sharps and flats appear only at the clef like real sheet music.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Audio Controls, Listen Only &amp; Exam</h4>
        <p>Above the input area, <strong>Note Audio: On/Off</strong> lets you mute playback completely for silent sheet-reading practice. Below, <strong>▶ Hear Note</strong> / <strong>▶ Hear Chord</strong> gives an optional audio hint in free practice — while inside the <strong>Category Exam</strong> it switches to <strong>▶ Anchor Pitch</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) so answers aren’t given away. On the right, <strong>Listen Only</strong> drives automatic sight-reading at your chosen <strong>Pace</strong> (<em>Very slow</em> to <em>Very fast</em>).</p>
      </div>
    `,
    fr: `
      <h3>Les modes &amp; la saisie</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lecture de notes isolées (flux de 6 notes) :</strong> En clés de <strong>Sol</strong>, <strong>Fa</strong>, <strong>Ut 3</strong>, <strong>Ut 4</strong>, en <strong>Mix de clés</strong> (alterne toutes les 3 notes avec annonce) ou sur la <strong>Grand portée</strong> (Sol + Fa réunies par une accolade), la bande colorée à gauche indique la note à jouer sur le clavier pour faire avancer la file.</li>
        <li><strong>2. Lire des accords (5 accords, QCM) :</strong> Des triades et accords de septième empilés s’affichent sur la portée. Choisissez la bonne <strong>tuile de symbole</strong> (ex. <code>E, Em, E7, Esus4</code>) sur <strong>4 niveaux</strong> : Niveau 1 (triades en Sol), Niveau 2 (triades en Fa), Niveau 3 (renversements sur les deux clés) et Niveau 4 (tous types &amp; septièmes).</li>
        <li><strong>3. Erreurs &amp; bouton Passer :</strong> Une mauvaise touche ou tuile est signalée comme fausse et met la file en pause pour vérifier tranquillement clé, altération ou renversement. Touchez <strong>Passer</strong> pour voir la réponse et continuer.</li>
        <li><strong>4. Lire les intervalles</strong> Les notes se suivent pour un intervalle mélodique et se superposent pour un intervalle harmonique. Compte les deux notes. Dès le niveau 3, précise aussi la qualité. En mode aléatoire, la tonalité change après huit paires.</li>
        <li><strong>5. Théorie musicale</strong> Lis l’armure et vérifie si on demande le majeur ou le mineur. Pour identifier une gamme, repère les demi-tons. Chaque crochet indique un temps. Le 2/2 (alla breve) se bat à deux temps à la blanche, le 4/4 à quatre temps à la noire.</li>
      </ul>

      <h3>Niveaux &amp; Armures</h3>
      <ul class="article-steps-list">
        <li><strong>Notes isolées Niveaux 1–4 :</strong> Niveau 1 (5 lignes &amp; 4 interlignes), Niveau 2 (<code>±2 lignes suppl.</code>), Niveau 3 (<code>±3 lignes suppl.</code>) et Niveau 4 avec dièses/bémols (<code>♯</code>/<code>♭</code>) ou <strong>bécarres (<code>♮</code>)</strong> lorsqu’une armure est active — en notation internationale ou allemande.</li>
        <li><strong>Lecture avec armures (1–6 ♯/♭) :</strong> Sélectionnez une tonalité précise ou un groupe tournant (Facile, Intermédiaire, Toutes) sur la page Notation ou via <strong>Tonalité</strong> en cours d’exercice.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Commandes audio, Écoute seule &amp; Examen</h4>
        <p>Au-dessus des réponses, <strong>Son note : Oui/Non</strong> coupe entièrement l’audio pour lire à vue en silence. En bas, <strong>▶ Écouter la note</strong> / <strong>▶ Écouter l’accord</strong> donne un repère optionnel en jeu libre — alors que dans l’<strong>Examen de catégorie</strong> (6 niveaux), le bouton devient <strong>▶ Repère</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) afin de ne pas révéler la solution. À droite, <strong>Écoute seule</strong> déroule la lecture automatique selon le <strong>Tempo</strong> choisi (<em>Très lent</em> à <em>Très rapide</em>).</p>
      </div>
    `,
    es: `
      <h3>Los modos &amp; la entrada</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lectura de notas sueltas (flujo de 6 notas):</strong> En clave de <strong>Sol</strong>, <strong>Fa</strong>, <strong>Do en 3.ª</strong>, <strong>Do en 4.ª</strong>, en <strong>mezcla de claves</strong> (alterna cada 3 notas con aviso) o en el <strong>gran pentagrama</strong> (Sol + Fa unidos por una llave), la franja de color de la izquierda indica la nota que hay que tocar en el teclado para que avance la fila.</li>
        <li><strong>2. Leer acordes (5 acordes, opción múltiple):</strong> Se muestran en el pentagrama tríadas y acordes de séptima apilados. Elige la <strong>ficha de símbolo</strong> correcta (p. ej., <code>E, Em, E7, Esus4</code>) en <strong>4 niveles</strong>: nivel 1 (tríadas en Sol), nivel 2 (tríadas en Fa), nivel 3 (inversiones en ambas claves) y nivel 4 (todos los tipos &amp; séptimas).</li>
        <li><strong>3. Errores &amp; botón Saltar:</strong> Una tecla o ficha equivocada se marca como error y pausa la fila para comprobar con calma la clave, la alteración o la inversión. Toca <strong>Saltar</strong> para ver la respuesta y continuar.</li>
        <li><strong>4. Leer intervalos</strong> Las notas se suceden en un intervalo melódico y se superponen en uno armónico. Cuenta ambas. Desde el nivel 3, indica también la calidad. La tonalidad aleatoria cambia cada ocho pares.</li>
        <li><strong>5. Teoría musical</strong> Lee la armadura y fíjate si se pide mayor o menor. Para identificar la escala, busca los semitonos. Cada corchete marca un pulso. El 2/2 (alla breve) tiene dos pulsos de blanca y el 4/4, cuatro de negra.</li>
      </ul>

      <h3>Niveles &amp; armaduras</h3>
      <ul class="article-steps-list">
        <li><strong>Notas sueltas, niveles 1–4:</strong> Nivel 1 (5 líneas &amp; 4 espacios), nivel 2 (<code>±2 líneas adicionales</code>), nivel 3 (<code>±3 líneas adicionales</code>) y nivel 4 con sostenidos/bemoles (<code>♯</code>/<code>♭</code>) o <strong>becuadros (<code>♮</code>)</strong> cuando hay una armadura activa, en notación internacional o alemana.</li>
        <li><strong>Lectura con armaduras (1–6 ♯/♭):</strong> Selecciona una tonalidad concreta o un grupo rotativo (fácil, intermedio, todas) en la página de notación o mediante <strong>Tonalidad</strong> durante el ejercicio.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Controles de audio, solo escucha &amp; examen</h4>
        <p>Encima de las respuestas, <strong>Sonido de nota: sí/no</strong> silencia por completo el audio para leer a primera vista en silencio. Abajo, <strong>▶ Escuchar la nota</strong> / <strong>▶ Escuchar el acorde</strong> da una referencia opcional en la práctica libre, mientras que en el <strong>Examen de categoría</strong> (6 niveles) el botón pasa a ser <strong>▶ Referencia</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) para no revelar la solución. A la derecha, <strong>Solo escucha</strong> avanza con lectura automática según el <strong>Tempo</strong> elegido (de <em>muy lento</em> a <em>muy rápido</em>).</p>
      </div>
    `,
    it: `
      <h3>Modalità &amp; l’inserimento</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lettura di note singole (flusso di 6 note):</strong> In chiave di <strong>violino</strong>, <strong>basso</strong>, <strong>contralto</strong>, <strong>tenore</strong>, in <strong>mix di chiavi</strong> (alterna ogni 3 note con avviso) o sul <strong>doppio pentagramma</strong> (Sol + Fa uniti da una graffa), la fascia colorata a sinistra indica la nota da suonare sulla tastiera per far avanzare la fila.</li>
        <li><strong>2. Leggere gli accordi (5 accordi, scelta multipla):</strong> Sul pentagramma compaiono triadi e accordi di settima sovrapposti. Scegli la <strong>scheda simbolo</strong> corretta (es. <code>E, Em, E7, Esus4</code>) su <strong>4 livelli</strong>: livello 1 (triadi in Sol), livello 2 (triadi in Fa), livello 3 (rivolti in entrambe le chiavi) e livello 4 (tutti i tipi &amp; settime).</li>
        <li><strong>3. Errori &amp; pulsante Salta:</strong> Un tasto o una scheda sbagliati vengono segnati come errore e mettono in pausa la fila per verificare con calma chiave, alterazione o rivolto. Tocca <strong>Salta</strong> per vedere la risposta e proseguire.</li>
        <li><strong>4. Leggere gli intervalli</strong> Le note sono affiancate negli intervalli melodici e sovrapposte in quelli armonici. Contale entrambe. Dal livello 3 indica anche la qualità. La tonalità casuale cambia ogni otto coppie.</li>
        <li><strong>5. Teoria musicale</strong> Leggi l’armatura e controlla se si chiede maggiore o minore. Cerca i semitoni per riconoscere la scala. Ogni parentesi indica un battito. Il 2/2 (alla breve) ha due battiti di minima, il 4/4 quattro di semiminima.</li>
      </ul>

      <h3>Livelli &amp; armature di chiave</h3>
      <ul class="article-steps-list">
        <li><strong>Note singole, livelli 1–4:</strong> Livello 1 (5 righe &amp; 4 spazi), livello 2 (<code>±2 tagli addizionali</code>), livello 3 (<code>±3 tagli addizionali</code>) e livello 4 con diesis/bemolli (<code>♯</code>/<code>♭</code>) o <strong>bequadri (<code>♮</code>)</strong> quando è attiva un’armatura di chiave, in notazione internazionale o tedesca.</li>
        <li><strong>Lettura con armature di chiave (1–6 ♯/♭):</strong> Seleziona una tonalità precisa o un gruppo a rotazione (facile, intermedio, tutte) nella pagina di notazione oppure tramite <strong>Tonalità</strong> durante l’esercizio.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Comandi audio, solo ascolto &amp; esame</h4>
        <p>Sopra le risposte, <strong>Suono della nota: sì/no</strong> silenzia del tutto l’audio per leggere a prima vista in silenzio. Sotto, <strong>▶ Ascolta la nota</strong> / <strong>▶ Ascolta l’accordo</strong> offre un riferimento opzionale nella pratica libera, mentre nell’<strong>Esame di categoria</strong> (6 livelli) il pulsante diventa <strong>▶ Riferimento</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) per non svelare la soluzione. A destra, <strong>Solo ascolto</strong> avanza con lettura automatica secondo il <strong>Tempo</strong> scelto (da <em>molto lento</em> a <em>molto veloce</em>).</p>
      </div>
    `,
    pl: `
      <h3>Wszystkie trybów i sposób odpowiedzi</h3>
      <ul class="article-steps-list">
        <li><strong>1. Pojedyncze nuty (potok 6 nut):</strong> W kluczu <strong>wiolinowym</strong>, <strong>basowym</strong>, <strong>altowym</strong>, <strong>tenorowym</strong>, w <strong>Miksie kluczy</strong> (zmiana co 3 nuty z podpowiedzią klucza) oraz na <strong>Systemie fortepianowym</strong> (klucz wiolinowy + basowy z klamrą) kolorowe wyróżnienie po lewej wskazuje nutę do zagrania na klawiaturze.</li>
        <li><strong>2. Czytanie akordów (5 akordów, wybór wielokrotny):</strong> Trójdźwięki i czterodźwięki zapisane pionowo na pięciolinii. Zamiast klawiszy wybierasz pasujące <strong>kafelki symboli</strong> (np. <code>E, Em, E7, Esus4</code>) na <strong>4 poziomach</strong>: Poziom 1 (trójdźwięki w wiolinowym), Poziom 2 (trójdźwięki w basowym), Poziom 3 (przewroty w obu kluczach) oraz Poziom 4 (wszystkie typy i septymowe).</li>
        <li><strong>3. Pomyłki i „Pomiń”:</strong> Błędny klawisz lub kafelek zostaje oznaczony jako błąd bez przesuwania kolejki, by spokojnie sprawdzić klucz, znaki lub przewrót. Kliknij <strong>Pomiń</strong>, aby odsłonić rozwiązanie i przejść dalej.</li>
        <li><strong>4. Czytanie interwałów</strong> W interwale melodycznym nuty są obok siebie, w harmonicznym jedna nad drugą. Wlicz obie nuty. Od poziomu 3 podaj również jakość interwału. Losowa tonacja zmienia się co osiem par.</li>
        <li><strong>5. Teoria muzyki</strong> Odczytaj znaki przykluczowe i sprawdź, czy chodzi o dur czy moll. Rozpoznaj skalę po położeniu półtonów. Każdy nawias oznacza jedno uderzenie. W 2/2 (alla breve) są dwa uderzenia półnutowe, a w 4/4 cztery ćwierćnutowe.</li>
      </ul>

      <h3>Poziomy trudności i znaki przykluczowe</h3>
      <ul class="article-steps-list">
        <li><strong>Pojedyncze nuty Poziomy 1–4:</strong> Poziom 1 (5 linii i 4 pola), Poziom 2 (<code>±2 linie dodane</code>), Poziom 3 (<code>±3 linie dodane</code>) oraz Poziom 4 z przygodnymi znakami (<code>♯</code>/<code>♭</code>) lub <strong>kasownikami (<code>♮</code>)</strong> przy aktywnej tonacji — w notacji tradycyjnej PL/DE (<code>H / B / Fis</code>) lub międzynarodowej (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Czytanie z przykluczowymi (1–6 ♯/♭):</strong> Wybierz tonację albo rotacyjny zestaw (Łatwe, Średnie, Wszystkie 12) na stronie Czytania nut lub przyciskiem <strong>Tonacja</strong> w trakcie gry.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Audio, Tylko słuchaj i Egzamin</h4>
        <p>Nad klawiaturą przełącznik <strong>Dźwięk nuty: Wł./Wył.</strong> pozwala czytać nuty zupełnie bezgłośnie. Na dole <strong>▶ Posłuchaj nuty</strong> / <strong>▶ Posłuchaj akordu</strong> służy za opcjonalną podpowiedź w treningu — natomiast w 6-poziomowym <strong>Egzaminie kategorii</strong> zmienia się w <strong>▶ Dźwięk oparcia</strong> (<code>g¹</code> / <code>f</code> / <code>c¹</code>), by nie zdradzać odpowiedzi. Po prawej <strong>Tylko słuchaj</strong> uruchamia automatyczne czytanie w wybranym <strong>Tempie</strong> (<em>Bardzo wolno</em> do <em>Bardzo szybko</em>).</p>
      </div>
    `,
    tr: `
      <h3>mod &amp; yanıt girişi</h3>
      <ul class="article-steps-list">
        <li><strong>1. Tek nota okuma (6 notalık akış):</strong> <strong>Sol</strong>, <strong>Fa</strong>, <strong>Alto</strong> ve <strong>Tenor</strong> anahtarında, <strong>karışık anahtarda</strong> (uyarıyla her 3 notada bir değişir) veya <strong>çift dizekte</strong> (akoladla birleşik Sol + Fa), soldaki renkli şerit diziyi ilerletmek için klavyede basman gereken notayı işaretler.</li>
        <li><strong>2. Akor okuma (5 akor, çoktan seçmeli):</strong> Dizekte üst üste dizilmiş üçlü ve yedili akorlar görünür. <strong>4 seviyede</strong> doğru <strong>sembol kartını</strong> (ör. <code>E, Em, E7, Esus4</code>) seç: seviye 1 (Sol anahtarında üçlüler), seviye 2 (Fa anahtarında üçlüler), seviye 3 (her iki anahtarda çevrimler) ve seviye 4 (tüm türler &amp; yedililer).</li>
        <li><strong>3. Hatalar &amp; Atla düğmesi:</strong> Yanlış tuş veya kart yanlış olarak işaretlenir ve anahtarı, değiştirici işareti ya da çevrimi sakince kontrol edebilmen için akışı duraklatır. Cevabı görüp devam etmek için <strong>Atla</strong>'ya dokun.</li>
        <li><strong>4. Aralık okuma</strong> Melodik aralıkta notalar yan yana, armonik aralıkta üst üstedir. İki notayı da say. 3. seviyeden itibaren aralığın niteliğini de belirt. Rastgele ton her sekiz çiftten sonra değişir.</li>
        <li><strong>5. Müzik teorisi</strong> Donanımı oku ve majör mü minör mü sorulduğuna bak. Diziyi tanımak için yarım sesleri bul. Her ayraç bir vuruşu gösterir. 2/2 (alla breve) iki ikilik, 4/4 ise dört dörtlük vuruştan oluşur.</li>
      </ul>

      <h3>Seviyeler &amp; donanımlar</h3>
      <ul class="article-steps-list">
        <li><strong>Tek notalar, seviye 1–4:</strong> Seviye 1 (5 çizgi &amp; 4 aralık), seviye 2 (<code>±2 ek çizgi</code>), seviye 3 (<code>±3 ek çizgi</code>) ve seviye 4 diyez/bemollerle (<code>♯</code>/<code>♭</code>) ya da donanım aktifken <strong>natürel (<code>♮</code>)</strong> işaretleriyle, uluslararası veya Almanca gösterimde.</li>
        <li><strong>Donanımlı okuma (1–6 ♯/♭):</strong> Notasyon sayfasından veya alıştırma sırasında <strong>Ton</strong> seçeneğinden belirli bir tonu ya da dönüşümlü bir grubu (kolay, orta, tümü) seç.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ses kontrolleri, yalnızca dinleme &amp; sınav</h4>
        <p>Yanıtların üstündeki <strong>Nota sesi: açık/kapalı</strong> sessiz deşifre için sesi tamamen kapatır. Altta <strong>▶ Notayı dinle</strong> / <strong>▶ Akoru dinle</strong> serbest çalışmada isteğe bağlı referans sunar; <strong>Kategori Sınavı</strong>'nda (6 seviye) ise çözümü ele vermemek için düğme <strong>▶ Referans</strong>'a (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) dönüşür. Sağda <strong>Yalnızca Dinle</strong> seçilen <strong>Tempo</strong>'ya göre (<em>çok yavaş</em>tan <em>çok hızlı</em>ya) otomatik ilerler.</p>
      </div>
    `,
    uk: `
      <h3>Усі режимів і введення</h3>
      <ul class="article-steps-list">
        <li><strong>1. Одиночні ноти (потік із 6 нот):</strong> У <strong>скрипковому</strong>, <strong>басовому</strong>, <strong>альтовому</strong> і <strong>теноровому</strong> ключах, у <strong>Міксі ключів</strong> (зміна кожні 3 ноти з підказкою) і на <strong>Подвійному нотному стані</strong> (скрипковий + басовий з фігурною дужкою) крайня ліва підсвічена нота грається на клавіатурі внизу.</li>
        <li><strong>2. Читання акордів (5 акордів, тести з вибором):</strong> Тризвуки й септакорди записані вертикально на стані. Замість клавіш ти обираєш відповідну <strong>картку символу</strong> (напр. <code>E, Em, E7, Esus4</code>) на <strong>4 рівнях</strong>: Рівень 1 (тризвуки у скрипковому), Рівень 2 (тризвуки в басовому), Рівень 3 (обернення в обох ключах) і Рівень 4 (усі типи й септакорди).</li>
        <li><strong>3. Помилки та «Пропустити»:</strong> Хибна клавіша чи картка позначається як помилка і ставить стрічку на паузу, щоб спокійно перевірити ключ, знаки чи обернення. Кнопка <strong>Пропустити</strong> відкриває правильну назву та рухає далі.</li>
        <li><strong>4. Читання інтервалів</strong> У мелодичному інтервалі ноти стоять поруч, у гармонічному — одна над одною. Рахуй обидві ноти. З рівня 3 визначай і якість інтервалу. Випадкова тональність змінюється кожні вісім пар.</li>
        <li><strong>5. Теорія музики</strong> Прочитай знаки при ключі й перевір, чи запитують про мажор чи мінор. Щоб визначити гаму, знайди півтони. Кожна дужка позначає одну долю. У розмірі 2/2 (alla breve) дві половинні долі, а в 4/4 чотири чвертні.</li>
      </ul>

      <h3>Рівні та ключові знаки</h3>
      <ul class="article-steps-list">
        <li><strong>Одиночні ноти Рівні 1–4:</strong> Рівень 1 (5 лінійок і 4 проміжки), Рівень 2 (<code>±2 додаткові</code>), Рівень 3 (<code>±3 додаткові</code>) та Рівень 4 з випадковими знаками (<code>♯</code>/<code>♭</code>) чи <strong>бекарами (<code>♮</code>)</strong> за активної тональності — у міжнародній або німецькій нотації.</li>
        <li><strong>Читання з ключовими знаками (1–6 ♯/♭):</strong> Обери конкретну тональність або змінну добірку (Легкі, Середні, Усі 12) на сторінці нотації чи кнопкою <strong>Тональність</strong> угорі вправи.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Керування звуком, Лише слухати та Іспит</h4>
        <p>Над відповідями кнопка <strong>Звук ноти: Так/Ні</strong> вимикає звук для абсолютно тихого читання з листа. Унизу <strong>▶ Послухати ноту</strong> / <strong>▶ Послухати акорд</strong> дає опціональну аудіопідказку у вільному режимі — а в 7-рівневому <strong>Іспиті категорії</strong> перетворюється на <strong>▶ Опорний звук</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), щоб не підказувати відповідь. Праворуч <strong>Лише слухати</strong> запускає автоматичний потік у вибраному <strong>Темпі</strong> (від <em>Дуже повільно</em> до <em>Дуже швидко</em>).</p>
      </div>
    `,
    ur: `
      <h3>تمام مشقیں اور جواب دینے کا طریقہ</h3>
      <ul class="article-steps-list">
        <li><strong>1. سنگل نوٹ کلیف (بائیں سے دائیں 6 نوٹس):</strong> اسٹاف ہمیشہ بائیں سے دائیں رہتا ہے! <strong>ٹریبل</strong>، <strong>باس</strong>، <strong>آلٹو</strong>، <strong>ٹینر</strong>، <strong>کلیف مکس</strong> (ہر 3 نوٹس بعد کلیف بدلتا ہے) اور <strong>گرینڈ اسٹاف</strong> (ٹریبل + باس) میں بائیں جانب چمکتا نوٹ کی بورڈ پر دبائیں۔</li>
        <li><strong>2. کارڈز پڑھنا (5 کارڈز، کثیر الانتخاب):</strong> اوپر تلے لکھے کارڈز پڑھ کر نیچے درست <strong>کارڈ علامت ٹائل</strong> (جیسے <code>E, Em, E7, Esus4</code>) چنیں — <strong>4 سطحوں</strong> میں: لیول 1 (ٹریبل ٹرائڈز)، لیول 2 (باس ٹرائڈز)، لیول 3 (دونوں کلیف میں انورژنز) اور لیول 4 (تمام اقسام و سیونتھ کارڈز)۔</li>
        <li><strong>3. غلطی اور چھوڑیں:</strong> غلط کنجی یا ٹائل غلط نشان زد ہو کر قطار روک دیتی ہے تاکہ آپ آرام سے کلیف یا اُلٹاؤ جانچ سکیں۔ <strong>چھوڑیں</strong> دبا کر صحیح جواب دیکھیں۔</li>
        <li><strong>4. وقفے پڑھیں</strong> میلَوڈک وقفے میں سُر ساتھ ساتھ اور ہارمونک وقفے میں اوپر نیچے ہوتے ہیں۔ دونوں کو گنیں۔ تیسرے درجے سے وقفے کی قسم بھی بتائیں۔ بے ترتیب انتخاب میں ہر آٹھ جوڑوں کے بعد اسکیل بدلتا ہے۔</li>
        <li><strong>5. موسیقی کا نظریہ</strong> علامتیں پڑھیں اور دیکھیں کہ میجر پوچھا گیا ہے یا مائنر۔ اسکیل پہچاننے کے لیے نصف سُر تلاش کریں۔ ہر قوس ایک ضرب دکھاتی ہے۔ 2/2 (الا بریوے) میں دو نصف نوٹ کی ضربیں ہیں اور 4/4 میں چار چوتھائی نوٹ کی۔</li>
      </ul>

      <h3>سطحیں اور کی سگنیچرز (Key Signatures)</h3>
      <ul class="article-steps-list">
        <li><strong>سنگل نوٹس لیول 1–4:</strong> لیول 1 (5 لائنیں و 4 خانے)، لیول 2 (<code>±2 لیجرز</code>)، لیول 3 (<code>±3 لیجرز</code>) اور لیول 4 میں <code>♯</code>/<code>♭</code> یا فعال کلید پر <strong>نیچرل (<code>♮</code>)</strong> شامل ہیں — عالمی یا جرمن تحریر میں۔</li>
        <li><strong>کی سگنیچر ریڈنگ (1–6 ♯/♭):</strong> نوٹیشن صفحے یا اوپر <strong>کلید</strong> چِپ سے کوئی کلید یا گروپ چنیں؛ شروعاتی نشان پورے اسٹاف پر نافذ رہتے ہیں۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>آڈیو کنٹرولز، صرف سنیں اور امتحان</h4>
        <p><strong>نوٹ آواز: آن/آف</strong> سے بالکل خاموش سائٹ ریڈنگ کریں۔ نیچے <strong>▶ نوٹ سنیں</strong> / <strong>▶ کارڈ سنیں</strong> عام مشق میں آواز سنانے کی مدد دیتا ہے — مگر 6 سطحی <strong>زمرہ امتحان</strong> میں یہ <strong>▶ لنگر سُر</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) بن جاتا ہے تاکہ جواب ظاہر نہ ہو۔ دائیں جانب <strong>صرف سنیں</strong> منتخب <strong>ٹیمپو</strong> (<em>بہت آہستہ</em> تا <em>بہت تیز</em>) پر خودکار چلتا ہے۔</p>
      </div>
    `,
    ar: `
      <h3>أوضاع التمرين وطريقة الإدخال</h3>
      <ul class="article-steps-list">
        <li><strong>1. مفاتيح النغمة الواحدة (تدفق من 6 نغمات):</strong> في <strong>مفتاح صول</strong> و<strong>مفتاح فا</strong> و<strong>مفتاح ألتو</strong> و<strong>مفتاح التينور</strong> و<strong>مزيج المفاتيح</strong> (يتبدل كل 3 نغمات مع معاينة صغيرة للمفتاح) و<strong>المدرج المزدوج</strong> (صول + فا مرتبطين بقوس البيانو)، يحدد الشريط الأيسر النغمة المستهدفة. اعزفها على لوحة المفاتيح أدناه لسماع أوكتافها الحقيقي والتقدم في التدفق.</li>
        <li><strong>2. قراءة التآلفات (5 تآلفات، اختيار من متعدد):</strong> تظهر تآلفات ثلاثية وسباعية متراكبة على المدرج. وبدلاً من المفاتيح الفردية، اختر <strong>بطاقات رموز التآلف</strong> المطابقة (مثل <code>E, Em, E7, Esus4</code>) عبر <strong>4 مستويات</strong>: المستوى 1 (ثلاثية في مفتاح صول)، المستوى 2 (ثلاثية في مفتاح فا)، المستوى 3 (انقلابات في المفتاحين)، والمستوى 4 (جميع الأنواع والسباعية).</li>
        <li><strong>3. الاختيارات الخاطئة والتخطي:</strong> تُميَّز المفاتيح أو بطاقات التآلف الخاطئة كأخطاء وتوقف الصف مؤقتاً لتتفحص موضع المدرج أو المفتاح أو الانقلاب بهدوء. انقر <strong>تخطي</strong> في أي وقت لكشف الإجابة على المنصة والمتابعة.</li>
        <li><strong>4. قراءة المسافات</strong> تتجاور النغمتان في المسافة اللحنية وتتراكبان في المسافة الهارمونية. احسب النغمتين. بدءًا من المستوى الثالث حدّد نوع المسافة أيضًا. يتغير السلم العشوائي بعد كل ثمانية أزواج.</li>
        <li><strong>5. نظرية الموسيقى</strong> اقرأ علامات التحويل وانتبه إلى المطلوب، سلم كبير أم صغير. حدّد السلم من مواضع أنصاف الأبعاد. يشير كل قوس إلى نبضة واحدة. في ميزان 2/2 (ألا بريفي) نبضتان بقيمة نصف نغمة، وفي 4/4 أربع نبضات بقيمة ربع نغمة.</li>
      </ul>

      <h3>مستويات الصعوبة ودليل المقام</h3>
      <ul class="article-steps-list">
        <li><strong>مستويات النغمة الواحدة 1–4:</strong> المستوى 1 (5 خطوط و 4 فراغات)، المستوى 2 (<code>±2 خط إضافي</code>)، المستوى 3 (<code>±3 خطوط إضافية</code>)، والمستوى 4 مع علامات تحويل محلية (<code>♯</code>/<code>♭</code>) أو <strong>علامات البيكار الملغية (<code>♮</code>)</strong> عند تفعيل دليل المقام — بالتسمية الدولية (<code>B / B♭ / F♯</code>) أو الألمانية (<code>H / B / Fis</code>).</li>
        <li><strong>قراءة النوتة مع دليل المقام (1–6 ♯/♭):</strong> اختر أي سلم فردي أو مجموعة متناوبة (سهل، متوسط، الكل 12) في صفحة التدوين أو عبر شريحة <strong>السلم</strong> الحية في الأعلى. وتظهر علامات الدييز والبيمول عند المفتاح فقط تماماً كالنوتة الحقيقية.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>التحكم بالصوت، الاستماع فقط والاختبار</h4>
        <p>فوق منطقة الإدخال، يتيح لك <strong>صوت النغمات: تشغيل/إيقاف</strong> كتم التشغيل تماماً للتدرب الصامت على قراءة النوتة. وفي الأسفل، يمنح <strong>▶ سماع النغمة</strong> / <strong>▶ سماع التآلف</strong> تلميحاً صوتياً اختيارياً في التمرين الحر — بينما يتحول داخل <strong>اختبار الفئة</strong> ذي الـ 6 مستويات إلى <strong>▶ نغمة الارتكاز</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) حتى لا يكشف الإجابة. وعلى الجانب، يشغّل <strong>الاستماع فقط</strong> قراءة تلقائية بالسرعة التي تختارها (من <em>بطيء جداً</em> إلى <em>سريع جداً</em>).</p>
      </div>
    `
  })
});
