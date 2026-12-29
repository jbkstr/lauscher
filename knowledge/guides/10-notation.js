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
    "nl": "Uitleg • Notatie & noten lezen",
    "da": "Vejledning • Notation & nodelæsning",
    "no": "Veiledning • Notasjon & notelesing",
    "pl": "Instrukcja • Czytanie nut",
    "cs": "Návod • Notace a čtení not",
    "tr": "Rehber • Notasyon & Nota Okuma",
    "uk": "Як це працює • Нотна грамота",
    "ur": "طریقہ کار • نوٹیشن اور اسٹاف ریڈنگ",
    "ar": "كيف يعمل • التدوين وقراءة النوتة",
    sv: "Guide • Notation & notläsning",
    el: "Οδηγός • Σημειογραφία και ανάγνωση",
    fi: "Näin se toimii: Nuotit ja nuotinluku",
    pt: "Como funciona • Notação e leitura",
    ja: "仕組み • 楽譜と初見読譜",
    ko: "안내 • 기보와 악보 읽기",
    hu: "Útmutató • Kotta és kottaolvasás"
  }),
  title: text({
    "de": "So funktioniert das Notenlesen-Training",
    "en": "How Sight-Reading Training Works",
    "fr": "Comment fonctionne l’entraînement à la lecture de notes",
    "es": "Cómo funciona el entrenamiento de lectura de notas",
    "it": "Come funziona l’allenamento di lettura delle note",
    "nl": "Zo werkt de notenleestraining",
    "da": "Sådan fungerer nodelæsning-træningen",
    "no": "Slik fungerer notelesing-treningen",
    "pl": "Jak działa trening czytania nut",
    "cs": "Jak funguje trénink čtení not",
    "tr": "Nota okuma çalışması nasıl işler?",
    "uk": "Як працює тренування читання з листа",
    "ur": "اسٹاف ریڈنگ کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب قراءة النوتة الفورية",
    sv: "Så fungerar notläsningsträningen",
    el: "Πώς λειτουργεί η εξάσκηση στην ανάγνωση",
    fi: "Näin nuotinlukuharjoitus toimii",
    pt: "Como funciona o treino de leitura",
    ja: "初見読譜の練習の仕組み",
    ko: "악보 읽기 연습은 이렇게 해요",
    hu: "Így működik a kottaolvasó gyakorlat"
  }),
  lead: text({
    "de": "Lies Noten, Intervalle und Akkorde in verschiedenen Schlüsseln, bilde sie selbst und schreibe nach Gehör auf, was du hörst.",
    "en": "Read notes, intervals and chords in different clefs, write them yourself and notate what you hear.",
    "fr": "Lis des notes, des intervalles et des accords dans différentes clés, écris-les toi-même et note ce que tu entends.",
    "es": "Lee notas, intervalos y acordes en distintas claves, escríbelos tú y anota lo que oyes.",
    "it": "Leggi note, intervalli e accordi in varie chiavi, scrivili tu e annota ciò che senti.",
    "nl": "Lees noten, intervallen en akkoorden in verschillende sleutels, schrijf ze zelf en noteer op gehoor wat je hoort.",
    "da": "Læs noder, intervaller og akkorder i forskellige nøgler, byg dem selv og skriv ned det du hører efter gehør.",
    "no": "Les noter, intervaller og akkorder i ulike nøkler, bygg dem selv og skriv ned det du hører etter gehør.",
    "pl": "Czytaj nuty, interwały i akordy w różnych kluczach, zapisuj je samodzielnie i notuj to, co słyszysz.",
    "cs": "Čti noty, intervaly a akordy v různých klíčích, tvoř je a podle sluchu zapisuj, co slyšíš.",
    "tr": "Farklı anahtarlarda nota, aralık ve akor oku, bunları kendin yaz ve duyduklarını notaya dök.",
    "uk": "Читай ноти, інтервали й акорди в різних ключах, записуй їх самостійно й нотуй те, що чуєш.",
    "ur": "مختلف کلیف میں سُر، وقفے اور کورڈز پڑھیں، انہیں خود لکھیں اور جو سنیں اسے نوٹ کریں۔",
    "ar": "اقرأ النغمات والمسافات والتآلفات في مفاتيح مختلفة، واكتبها بنفسك، ودوّن ما تسمعه.",
    sv: "Läs toner, intervall och ackord i olika klaver, skriv dem själv och notera det du hör.",
    el: "Διάβασε νότες, διαστήματα και συγχορδίες σε διάφορα κλειδιά, γράψε τα κι εσύ και σημείωσε αυτό που ακούς.",
    fi: "Lue nuotteja, intervalleja ja sointuja eri avaimilla, kirjoita niitä itse ja nuotinna kuulemasi.",
    pt: "Leia notas, intervalos e acordes em várias claves, escreva-os você mesmo e anote o que ouve.",
    ja: "いろいろな音部記号で音符、音程、コードを読み、自分でも書き、聴いた音楽を書き取ります。",
    ko: "여러 음자리표에서 음표, 음정, 화음을 읽고, 직접 만들고, 들은 것을 귀로 받아써요.",
    hu: "Olvass hangokat, hangközöket és akkordokat különböző kulcsokban, építs ilyeneket te magad, és írd le hallás után, amit hallasz."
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
        <li><strong>Tonleitern bilden:</strong> Die acht Noten stehen schon da. Setze die Kreuze und Bes, die noch fehlen, und höre dir deine Leiter vor dem Prüfen an.</li>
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
        <li><strong>Writing scales:</strong> The eight notes are already there. Add the missing sharps and flats, and listen to your scale before you check it.</li>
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
      <h3>Lire les notes</h3>
      <ul class="article-steps-list">
        <li><strong>Notes seules :</strong> En clés de <strong>Sol</strong>, <strong>Fa</strong>, <strong>Ut 3</strong>, <strong>Ut 4</strong>, en <strong>Mix de clés</strong> (alterne toutes les 3 notes avec annonce) ou sur la <strong>Grand portée</strong> (Sol + Fa réunies par une accolade), la bande colorée à gauche indique la note à jouer sur le clavier pour faire avancer la file.</li>
        <li><strong>Lire des accords :</strong> Des triades et accords de septième empilés s’affichent sur la portée. Choisis la bonne <strong>tuile de symbole</strong> (ex. <code>E, Em, E7, Esus4</code>) : Niveau 1 (triades en Sol), Niveau 2 (triades en Fa), Niveau 3 (renversements sur les deux clés) et Niveau 4 (tous types &amp; septièmes).</li>
        <li><strong>Lire les intervalles :</strong> Les notes se suivent pour un intervalle mélodique et se superposent pour un intervalle harmonique. Compte les deux notes. Dès le niveau 3, précise aussi la qualité. En mode aléatoire, la tonalité change après huit paires.</li>
        <li><strong>Lecture avec armures :</strong> Lis des phrases entières avec l’armure en début de portée.</li>
        <li><strong>Chant à vue :</strong> Tu entends la première note, puis tu chantes à ton propre tempo. Le micro vérifie les hauteurs.</li>
        <li><strong>Erreurs &amp; Passer :</strong> Une mauvaise touche ou tuile est signalée comme fausse et met la file en pause, pour vérifier tranquillement la position, la clé ou le renversement. Touche <strong>Passer</strong> pour voir la réponse et continuer.</li>
      </ul>

      <h3>Écrire soi-même</h3>
      <ul class="article-steps-list">
        <li><strong>Former un intervalle :</strong> Touche la portée pour placer la deuxième note, choisis son altération et vérifie.</li>
        <li><strong>Former un accord :</strong> Place les notes manquantes au-dessus de la basse, en position serrée. Pour modifier une note, sélectionne-la en bas.</li>
        <li><strong>Former une gamme :</strong> Les huit notes sont déjà là. Ajoute les dièses et les bémols qui manquent, et écoute ta gamme avant de la vérifier.</li>
      </ul>

      <h3>Dictées</h3>
      <ul class="article-steps-list">
        <li><strong>Mélodie à trous :</strong> Écoute toute la mélodie, choisis un trou et place la hauteur sur la portée. Le rythme est donné.</li>
        <li><strong>Noter le rythme :</strong> Écris librement chaque mesure sur la ligne rythmique, avec valeurs, silences, points, liaisons et triolets.</li>
        <li><strong>Dictée mélodique (libre) :</strong> Choisis la valeur et place la hauteur sur la portée. Ici, tu écris toi-même le rythme et les notes.</li>
        <li><strong>Dictée à deux voix :</strong> Deux voix résonnent ensemble. Au début, tu en notes une, plus tard les deux.</li>
      </ul>

      <h3>Théorie musicale et tablature</h3>
      <ul class="article-steps-list">
        <li><strong>Identifier la tonalité :</strong> Lis la tonalité d’après l’armure. Une même armure peut correspondre au majeur ou au mineur.</li>
        <li><strong>Identifier la gamme :</strong> Les demi-tons révèlent le type.</li>
        <li><strong>Lire la mesure :</strong> Chaque crochet indique un temps. Le 2/2 (alla breve) se bat à deux temps à la blanche, le 4/4 à quatre temps à la noire.</li>
        <li><strong>Symboles &amp; indications :</strong> Nuances, tempo, articulation, ornements et signes de parcours comme <strong>Segno</strong> et <strong>Coda</strong>. Pour les retrouver, ouvre <strong>Signes &amp; indications</strong> dans l’espace Savoir, avec exemples sonores.</li>
        <li><strong>Tablature :</strong> Lis chiffres et accords pour guitare et basse, place des doigtés et note des phrases à l’oreille. La tablature a ses propres modes d’emploi.</li>
      </ul>

      <h3>Niveaux &amp; Armures</h3>
      <ul class="article-steps-list">
        <li><strong>Notes seules :</strong> Niveau 1 (5 lignes &amp; 4 interlignes), Niveau 2 (<code>±2 lignes suppl.</code>), Niveau 3 (<code>±3 lignes suppl.</code>) et Niveau 4 avec dièses/bémols (<code>♯</code>/<code>♭</code>) ou <strong>bécarres (<code>♮</code>)</strong> lorsqu’une armure est active — en notation internationale ou allemande.</li>
        <li><strong>Armures (1–6 ♯/♭) :</strong> Sélectionne une tonalité précise ou un groupe tournant (Facile, Intermédiaire, Toutes) sur la page Notation ou via <strong>Tonalité</strong> en cours d’exercice.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Commandes audio, Écoute seule &amp; Examen</h4>
        <p>Au-dessus des réponses, <strong>Son note : Oui/Non</strong> coupe entièrement l’audio pour lire à vue en silence. En bas, <strong>▶ Écouter la note</strong> / <strong>▶ Écouter l’accord</strong> donne un repère optionnel en jeu libre — alors que dans l’<strong>Examen de catégorie</strong>, le bouton devient <strong>▶ Repère</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) afin de ne pas révéler la solution. À droite, <strong>Écoute seule</strong> déroule la lecture automatique selon le <strong>Tempo</strong> choisi (<em>Très lent</em> à <em>Très rapide</em>).</p>
      </div>
    `,
    es: `
      <h3>Leer notas</h3>
      <ul class="article-steps-list">
        <li><strong>Notas sueltas:</strong> En clave de <strong>Sol</strong>, <strong>Fa</strong>, <strong>Do en 3.ª</strong>, <strong>Do en 4.ª</strong>, en <strong>mezcla de claves</strong> (alterna cada 3 notas con aviso) o en el <strong>gran pentagrama</strong> (Sol + Fa unidos por una llave), la franja de color de la izquierda indica la nota que hay que tocar en el teclado para que avance la fila.</li>
        <li><strong>Leer acordes:</strong> Se muestran en el pentagrama tríadas y acordes de séptima apilados. Elige la <strong>ficha de símbolo</strong> correcta (p. ej., <code>E, Em, E7, Esus4</code>): nivel 1 (tríadas en Sol), nivel 2 (tríadas en Fa), nivel 3 (inversiones en ambas claves) y nivel 4 (todos los tipos &amp; séptimas).</li>
        <li><strong>Leer intervalos:</strong> Las notas se suceden en un intervalo melódico y se superponen en uno armónico. Cuenta ambas. Desde el nivel 3, indica también la calidad. La tonalidad aleatoria cambia cada ocho pares.</li>
        <li><strong>Lectura con armaduras:</strong> Lee frases enteras con la armadura al principio del pentagrama.</li>
        <li><strong>Canto a primera vista:</strong> Oyes la primera nota y cantas a tu propio ritmo. El micrófono comprueba las alturas.</li>
        <li><strong>Errores &amp; Saltar:</strong> Una tecla o ficha equivocada se marca como error y pausa la fila para comprobar con calma la posición, la clave o la inversión. Toca <strong>Saltar</strong> para ver la respuesta y continuar.</li>
      </ul>

      <h3>Escribir notas</h3>
      <ul class="article-steps-list">
        <li><strong>Escribir intervalos:</strong> Coloca la segunda nota en el pentagrama, elige su alteración y compruébala.</li>
        <li><strong>Escribir acordes:</strong> Añade las notas que faltan sobre el bajo en posición cerrada. Para cambiar una nota, selecciónala abajo.</li>
        <li><strong>Escribir escalas:</strong> Las ocho notas ya están puestas. Añade los sostenidos y bemoles que faltan y escucha tu escala antes de comprobarla.</li>
      </ul>

      <h3>Dictados</h3>
      <ul class="article-steps-list">
        <li><strong>Huecos melódicos:</strong> Escucha toda la melodía, elige un hueco y coloca la altura en el pentagrama. El ritmo ya está dado.</li>
        <li><strong>Notación rítmica:</strong> Escribe cada compás libremente en la línea rítmica, con figuras, silencios, puntillos, ligaduras y tresillos.</li>
        <li><strong>Dictado melódico (libre):</strong> Elige la figura y coloca la altura en el pentagrama. Aquí escribes tú el ritmo y las notas.</li>
        <li><strong>Dictado a dos voces:</strong> Suenan dos voces a la vez. Al principio escribes una, después las dos.</li>
      </ul>

      <h3>Teoría musical y tablatura</h3>
      <ul class="article-steps-list">
        <li><strong>Identificar la tonalidad:</strong> Reconoce la tonalidad por la armadura. La misma armadura puede ser mayor o menor.</li>
        <li><strong>Identificar la escala:</strong> Los semitonos revelan el tipo.</li>
        <li><strong>Leer el compás:</strong> Cada corchete marca un pulso. El 2/2 (alla breve) tiene dos pulsos de blanca y el 4/4, cuatro de negra.</li>
        <li><strong>Símbolos e indicaciones:</strong> Dinámica, tempo, articulación, adornos y signos de recorrido como <strong>Segno</strong> y <strong>Coda</strong>. Para consultarlos, abre <strong>Símbolos e indicaciones</strong> en la sección Saber, con ejemplos sonoros.</li>
        <li><strong>Tablatura:</strong> Lee números y acordes para guitarra y bajo, coloca digitaciones y escribe frases de oído. La tablatura tiene sus propias instrucciones.</li>
      </ul>

      <h3>Niveles &amp; armaduras</h3>
      <ul class="article-steps-list">
        <li><strong>Notas sueltas:</strong> Nivel 1 (5 líneas &amp; 4 espacios), nivel 2 (<code>±2 líneas adicionales</code>), nivel 3 (<code>±3 líneas adicionales</code>) y nivel 4 con sostenidos/bemoles (<code>♯</code>/<code>♭</code>) o <strong>becuadros (<code>♮</code>)</strong> cuando hay una armadura activa, en notación internacional o alemana.</li>
        <li><strong>Armaduras (1–6 ♯/♭):</strong> Selecciona una tonalidad concreta o un grupo rotativo (fácil, intermedio, todas) en la página de notación o mediante <strong>Tonalidad</strong> durante el ejercicio.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Controles de audio, solo escucha &amp; examen</h4>
        <p>Encima de las respuestas, <strong>Sonido de nota: sí/no</strong> silencia por completo el audio para leer a primera vista en silencio. Abajo, <strong>▶ Escuchar la nota</strong> / <strong>▶ Escuchar el acorde</strong> da una referencia opcional en la práctica libre, mientras que en el <strong>Examen de categoría</strong> el botón pasa a ser <strong>▶ Referencia</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) para no revelar la solución. A la derecha, <strong>Solo escucha</strong> avanza con lectura automática según el <strong>Tempo</strong> elegido (de <em>muy lento</em> a <em>muy rápido</em>).</p>
      </div>
    `,
    it: `
      <h3>Leggere le note</h3>
      <ul class="article-steps-list">
        <li><strong>Note singole:</strong> In chiave di <strong>violino</strong>, <strong>basso</strong>, <strong>contralto</strong>, <strong>tenore</strong>, in <strong>mix di chiavi</strong> (alterna ogni 3 note con avviso) o sul <strong>doppio pentagramma</strong> (Sol + Fa uniti da una graffa), la fascia colorata a sinistra indica la nota da suonare sulla tastiera per far avanzare la fila.</li>
        <li><strong>Leggere gli accordi:</strong> Sul pentagramma compaiono triadi e accordi di settima sovrapposti. Scegli la <strong>scheda simbolo</strong> corretta (es. <code>E, Em, E7, Esus4</code>): livello 1 (triadi in Sol), livello 2 (triadi in Fa), livello 3 (rivolti in entrambe le chiavi) e livello 4 (tutti i tipi &amp; settime).</li>
        <li><strong>Leggere gli intervalli:</strong> Le note sono affiancate negli intervalli melodici e sovrapposte in quelli armonici. Contale entrambe. Dal livello 3 indica anche la qualità. La tonalità casuale cambia ogni otto coppie.</li>
        <li><strong>Lettura con armature:</strong> Leggi frasi intere con l’armatura all’inizio del rigo.</li>
        <li><strong>Canto a prima vista:</strong> Senti la prima nota e canti al tuo ritmo. Il microfono controlla le altezze.</li>
        <li><strong>Errori &amp; Salta:</strong> Un tasto o una scheda sbagliati vengono segnati come errore e mettono in pausa la fila per verificare con calma posizione, chiave o rivolto. Tocca <strong>Salta</strong> per vedere la risposta e proseguire.</li>
      </ul>

      <h3>Scrivere le note</h3>
      <ul class="article-steps-list">
        <li><strong>Scrivere intervalli:</strong> Tocca il pentagramma per inserire la seconda nota, scegli la sua alterazione e verifica.</li>
        <li><strong>Scrivere accordi:</strong> Aggiungi le note mancanti sopra il basso in posizione stretta. Per cambiare una nota, selezionala in basso.</li>
        <li><strong>Scrivere scale:</strong> Le otto note ci sono già. Aggiungi i diesis e i bemolli che mancano e ascolta la tua scala prima di verificarla.</li>
      </ul>

      <h3>Dettati</h3>
      <ul class="article-steps-list">
        <li><strong>Melodia con lacune:</strong> Ascolta tutta la melodia, scegli una lacuna e inserisci l’altezza sul pentagramma. Il ritmo è già dato.</li>
        <li><strong>Notazione ritmica:</strong> Scrivi liberamente ogni battuta sulla linea ritmica, con figure, pause, punti, legature e terzine.</li>
        <li><strong>Dettato melodico (libero):</strong> Scegli la figura e inserisci l’altezza sul pentagramma. Qui scrivi tu sia il ritmo sia le note.</li>
        <li><strong>Dettato a due voci:</strong> Due voci suonano insieme. All’inizio ne scrivi una, poi entrambe.</li>
      </ul>

      <h3>Teoria musicale e tablatura</h3>
      <ul class="article-steps-list">
        <li><strong>Riconosci la tonalità:</strong> Riconosci la tonalità dall’armatura. La stessa armatura può indicare maggiore o minore.</li>
        <li><strong>Riconosci la scala:</strong> I semitoni rivelano il tipo.</li>
        <li><strong>Leggi il metro:</strong> Ogni parentesi indica un battito. Il 2/2 (alla breve) ha due battiti di minima, il 4/4 quattro di semiminima.</li>
        <li><strong>Simboli e indicazioni:</strong> Dinamica, tempo, articolazione, abbellimenti e segni di percorso come <strong>Segno</strong> e <strong>Coda</strong>. Per consultarli, apri <strong>Segni e indicazioni</strong> nella sezione Sapere, con esempi sonori.</li>
        <li><strong>Tablatura:</strong> Leggi numeri e accordi per chitarra e basso, posiziona le dita e scrivi frasi a orecchio. La tablatura ha istruzioni proprie.</li>
      </ul>

      <h3>Livelli &amp; armature di chiave</h3>
      <ul class="article-steps-list">
        <li><strong>Note singole:</strong> Livello 1 (5 righe &amp; 4 spazi), livello 2 (<code>±2 tagli addizionali</code>), livello 3 (<code>±3 tagli addizionali</code>) e livello 4 con diesis/bemolli (<code>♯</code>/<code>♭</code>) o <strong>bequadri (<code>♮</code>)</strong> quando è attiva un’armatura di chiave, in notazione internazionale o tedesca.</li>
        <li><strong>Armature (1–6 ♯/♭):</strong> Seleziona una tonalità precisa o un gruppo a rotazione (facile, intermedio, tutte) nella pagina di notazione oppure tramite <strong>Tonalità</strong> durante l’esercizio.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Comandi audio, solo ascolto &amp; esame</h4>
        <p>Sopra le risposte, <strong>Suono della nota: sì/no</strong> silenzia del tutto l’audio per leggere a prima vista in silenzio. Sotto, <strong>▶ Ascolta la nota</strong> / <strong>▶ Ascolta l’accordo</strong> offre un riferimento opzionale nella pratica libera, mentre nell’<strong>Esame di categoria</strong> il pulsante diventa <strong>▶ Riferimento</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) per non svelare la soluzione. A destra, <strong>Solo ascolto</strong> avanza con lettura automatica secondo il <strong>Tempo</strong> scelto (da <em>molto lento</em> a <em>molto veloce</em>).</p>
      </div>
    `,
    nl: `
      <h3>Noten lezen</h3>
      <ul class="article-steps-list">
        <li><strong>Losse noten:</strong> In de <strong>Vioolsleutel</strong>, <strong>Bassleutel</strong>, <strong>Altsleutel</strong>, <strong>Tenorsleutel</strong>, <strong>Gemengde sleutels</strong> (wisselt elke 3 noten met een kleine sleutelaanduiding) en de tweeregelige <strong>Dubbele notenbalk</strong> (viool- + bassleutel verbonden door een piano-accolade) markeert de meest linkse strook de doelnoot. Speel deze op het klavier hieronder om het juiste octaaf te horen en door te gaan.</li>
        <li><strong>Akkoorden lezen:</strong> Gestapelde drieklanken en septiemakkoorden verschijnen op de notenbalk. In plaats van losse toetsen kies je passende <strong>akkoordsymbool-tegels</strong> (bijv. <code>E, Em, E7, Esus4</code>): Niveau 1 (Drieklanken in vioolsleutel), Niveau 2 (Drieklanken in bassleutel), Niveau 3 (Omkeringen in beide sleutels) en Niveau 4 (Alle typen &amp; septiemakkoorden).</li>
        <li><strong>Intervallen lezen:</strong> Melodische noten staan naast elkaar, harmonische noten boven elkaar. Tel beide noten mee. Vanaf niveau 3 benoem je ook de hoedanigheid. Willekeurige toonsoorten wisselen na acht paren.</li>
        <li><strong>Van blad lezen met voortekens:</strong> Lees hele frasen met kruisen of mollen aan het begin van de notenbalk.</li>
        <li><strong>Van blad zingen:</strong> Je hoort de eerste noot en zingt de noten in je eigen tempo. De microfoon controleert de toonhoogtes.</li>
        <li><strong>Foute keuzes &amp; Overslaan:</strong> Foute toetsen of tegels worden als fout gemarkeerd en zetten de reeks stil, zodat je rustig de positie op de notenbalk, de sleutel of de omkering kunt controleren. Tik op <strong>Overslaan</strong> om het antwoord te zien en verder te gaan.</li>
      </ul>

      <h3>Noten schrijven</h3>
      <ul class="article-steps-list">
        <li><strong>Intervallen schrijven:</strong> Tik de tweede noot op de notenbalk, kies het voorteken en controleer het.</li>
        <li><strong>Akkoorden schrijven:</strong> Zet de ontbrekende noten in nauwe ligging boven de bas. Om een noot te wijzigen, selecteer je deze hieronder.</li>
        <li><strong>Toonladders schrijven:</strong> De acht noten staan er al. Zet de kruisen en mollen die nog ontbreken en luister naar je toonladder voordat je hem controleert.</li>
      </ul>

      <h3>Dictees</h3>
      <ul class="article-steps-list">
        <li><strong>Open plekken in melodie:</strong> Luister naar de hele melodie, kies een lege plek en tik de toonhoogte op de notenbalk. Het ritme is gegeven.</li>
        <li><strong>Ritme noteren:</strong> Schrijf elke maat vrij op de ritmeregel, met nootwaarden, rusten, punteringen, overbindingen en triolen.</li>
        <li><strong>Vrij melodiedictee:</strong> Kies een nootwaarde en tik de toonhoogte op de notenbalk. Hier noteer je zowel het ritme als de noten zelf.</li>
        <li><strong>Tweestemmig dictee:</strong> Twee stemmen klinken samen. Eerst noteer je er één, later allebei.</li>
      </ul>

      <h3>Muziektheorie en tabulatuur</h3>
      <ul class="article-steps-list">
        <li><strong>Toonsoort bepalen:</strong> Lees de toonsoort af aan de voortekens. Dezelfde voortekening kan voor majeur of mineur staan.</li>
        <li><strong>Toonladder herkennen:</strong> De halve tonen verraden het type.</li>
        <li><strong>Maatsoort lezen:</strong> Elke haak markeert één tel. Zo heeft 2/2 (alla breve) twee tellen van een halve noot en 4/4 vier tellen van een kwartnoot.</li>
        <li><strong>Symbolen &amp; speelaanwijzingen:</strong> Dynamiek, tempo, articulatie, versieringen en navigatietekens zoals <strong>Segno</strong> en <strong>Coda</strong>. Om ze op te zoeken open je <strong>Voordrachtstekens &amp; symbolen</strong> in de kennishub, met audiovoorbeelden.</li>
        <li><strong>Tabulatuur:</strong> Lees cijfers en akkoorden voor gitaar en bas, plaats vingerzettingen en noteer frasen op gehoor. Hiervoor zijn aparte handleidingen beschikbaar.</li>
      </ul>

      <h3>Moeilijkheidsgraden &amp; vaste voortekens</h3>
      <ul class="article-steps-list">
        <li><strong>Losse noten:</strong> Niveau 1 (5 notenbalklijnen &amp; 4 tussenruimten), Niveau 2 (<code>±2 Ledger Lines</code>), Niveau 3 (<code>±3 Ledger Lines</code>) en Niveau 4 met toevallige kruisen/mollen (<code>♯</code>/<code>♭</code>) of <strong>herstellingstekens (<code>♮</code>)</strong> wanneer een toonsoort actief is — in internationale (<code>B / B♭ / F♯</code>) of Duitse notatie (<code>H / B / Fis</code>).</li>
        <li><strong>Vaste voortekens (1–6 ♯/♭):</strong> Kies een losse toonsoort of een wisselende selectie (Makkelijk, Gemiddeld, Alle 12) op de pagina Notatie of via de knop <strong>Toonsoort</strong> in de kopbalk. Kruisen en mollen staan net als in echte bladmuziek alleen bij de sleutel.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Audiobediening, Alleen luisteren &amp; Examen</h4>
        <p>Boven het invoerveld kun je met <strong>Nootgeluid: Aan/Uit</strong> de weergave volledig dempen als je geluidloos van blad wilt lezen. Hieronder geeft <strong>▶ Noot beluisteren</strong> / <strong>▶ Akkoord beluisteren</strong> een optionele geluidshint bij vrij oefenen — in het <strong>Categorie-examen</strong> verandert dit in <strong>▶ Ankertoon</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) zodat het antwoord niet wordt verklapt. Rechts start <strong>Alleen luisteren</strong> automatisch van blad lezen op het door jou gekozen <strong>Tempo</strong> (<em>Zeer langzaam</em> tot <em>Zeer snel</em>).</p>
      </div>
    `,
    da: `
      <h3>Læse noder</h3>
      <ul class="article-steps-list">
        <li><strong>Enkeltoner:</strong> I <strong>G-</strong>, <strong>F-</strong>, <strong>alt-</strong>, <strong>tenornøgle</strong> og i <strong>Alle nøgler blandet</strong> (skifter hver 3. node med et lille nøglesignal) samt i det tolinjede <strong>dobbeltnodesystemet</strong> (G- &amp; F-nøgle sammen) lyser den aktuelle målnode til venstre. Du trykker den ind på klaviaturet nedenfor – ved træf flytter rækken sig smidig videre.</li>
        <li><strong>Læse akkorder:</strong> Stablede treklange &amp; septimakkorder vises direkte i nodesystemet. I stedet for enkelttangenter vælger du nedenfor blandt <strong>akkordsymbolbrikker</strong> (f.eks. <code>E, Em, E7, Esus4</code>): niveau 1 i G-nøgle, niveau 2 i F-nøgle, niveau 3 med omvendinger i begge nøgler og niveau 4 med alle typer &amp; septimakkorder.</li>
        <li><strong>Læs intervaller:</strong> Melodisk står noderne ved siden af hinanden, harmonisk oven på hinanden. Tæl med begge noder. Fra niveau 3 tæller også kvaliteten. Med tilfældig toneart skifter tonearten efter otte nodepar.</li>
        <li><strong>Bladspil med fortegn:</strong> Læs hele fraser med faste fortegn i starten af systemet.</li>
        <li><strong>Syng fra bladet:</strong> Du hører starttonen og synger noderne i dit eget tempo. Mikrofonen tjekker tonehøjderne.</li>
        <li><strong>Fejl &amp; Spring over:</strong> Fejl tangenter eller brikker markeres som fejl og stopper rækken, så du rolig kan tjekke placering, nøgle eller omvending. Med <strong>Spring over</strong> ser du løsningen og går videre.</li>
      </ul>

      <h3>Bygge selv</h3>
      <ul class="article-steps-list">
        <li><strong>Byg intervaller:</strong> Tryk ind den anden node i systemet, vælg dens fortegn og tjek den.</li>
        <li><strong>Byg akkorder:</strong> Sæt ind de manglende toner i tæt beliggenhed over bassen. For at skifte vælger du en tone nedenfor.</li>
        <li><strong>Byg skalaer:</strong> De otte noder står der allerede. Sæt de krydser og b’er, der mangler, og hør din skala, før du tjekker den.</li>
      </ul>

      <h3>Diktat</h3>
      <ul class="article-steps-list">
        <li><strong>Melodihuller:</strong> Hør hele melodien, vælg en hul og tryk tonehøjden ind i systemet. Rytmen er git.</li>
        <li><strong>Notere rytme:</strong> Skriv hver takt frit på rytmelinjen, med nodeværdier, pauser, punkteringer, buebindinger og trioler.</li>
        <li><strong>Melodidiktat (frit):</strong> Vælg nodeværdi og tryk tonehøjden ind i nodesystemet. Her skriver du både rytme og toner selv.</li>
        <li><strong>Tostemmigt diktat:</strong> To stemmer klinger sammen. I starten noterer du én af dem, senere begge.</li>
      </ul>

      <h3>Musiklære og tabulatur</h3>
      <ul class="article-steps-list">
        <li><strong>Bestemme toneart:</strong> Læs tonearten ud fra fortegnene. Samme fortegn kan stå for dur eller mol.</li>
        <li><strong>Genkende skala:</strong> Halvtonetrinene afslører typen.</li>
        <li><strong>Læse taktart:</strong> Hver klamme markerer ét slag. Sådan genkender du for eksempel to halvnodeslag i 2/2-takt (alla breve) og fire fjerdedelsslag i 4/4-takt.</li>
        <li><strong>Symboler &amp; spilleanvisninger:</strong> Dynamik, tempo, artikulation, udsmykninger og forløbstegn som <strong>Segno</strong> og <strong>Coda</strong>. Som opslagsværk finder du <strong>Foredragstegn og symboler</strong> med lydeksempler i videnshubben.</li>
        <li><strong>Tabulatur:</strong> Læs tal og akkorder for guitar og bas, placer greb og skriv ned fraser efter gehør. Dette har egne vejledninger.</li>
      </ul>

      <h3>Sværhedsgrader &amp; faste fortegn</h3>
      <ul class="article-steps-list">
        <li><strong>Enkeltoner:</strong> Niveau 1 (5 linjer &amp; 4 mellemrum), niveau 2 (<code>±2 hjælpelinjer</code>), niveau 3 (<code>±3 hjælpelinjer</code>) og niveau 4 med tilfældige fortegn (<code>♯</code>/<code>♭</code> ) eller <strong>opløsningstegn (<code>♮</code>)</strong> ved aktiv toneart – i dansk (<code>H / B / Fis</code>) eller international skrivemåde (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Faste fortegn (1–6 ♯/♭):</strong> Vælg enkelte tonearter eller roterende udvalg (Let, Middel, Alle 12) øverst på udvalgssiden eller direkte via knappen <strong>Toneart</strong> i opgavehovedet. Fortegnene står i starten af systemet, præcis som i et ægte nodehefte.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Lydstyring, Kun lyt &amp; prøve</h4>
        <p>Med <strong>Nodelyd: Til/Fra</strong> kan du slå lyden fra, når du øver dig i at læse noder. Tryk på <strong>▶ Hør tone</strong> eller <strong>▶ Hør akkord</strong>, hvis du vil høre opgaven. I <strong>kategoriprøven</strong> får du i stedet en <strong>▶ Ankertone</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>), så du selv kan finde svaret. Med <strong>Lyt kun</strong> afspilles noderne automatisk i det valgte <strong>tempo</strong> fra <em>Meget langsomt</em> til <em>Meget hurtigt</em>.</p>
      </div>
    `,
    no: `
      <h3>Lese noter</h3>
      <ul class="article-steps-list">
        <li><strong>Enkeltoner:</strong> I <strong>G-</strong>, <strong>F-</strong>, <strong>alt-</strong>, <strong>tenornøkkel</strong> og i <strong>Alle nøkler blandet</strong> (bytter hver 3. note med et lite nøkkelsignal) samt i det tolinjers <strong>dobbeltnotesystemet</strong> (G- &amp; F-nøkkel sammen) lyser den aktuelle målnoten til venstre. Du trykker den inn på klaviaturet nedenfor – ved treff flytter rekken seg smidig videre.</li>
        <li><strong>Lese akkorder:</strong> Stablede treklanger &amp; septimakkorder vises direkte i notesystemet. I stedet for enkelttangenter velger du nedenfor blant <strong>akkordsymbolbrikker</strong> (f.eks. <code>E, Em, E7, Esus4</code>): nivå 1 i G-nøkkel, nivå 2 i F-nøkkel, nivå 3 med omvendinger i begge nøkler og nivå 4 med alle typer &amp; septimakkorder.</li>
        <li><strong>Lese intervaller:</strong> Melodisk står notene ved siden av hverandre, harmonisk oppå hverandre. Tell med begge notene. Fra nivå 3 teller også kvaliteten. I tilfeldig modus bytter tonearten etter åtte notepar.</li>
        <li><strong>Bladspill med fortegn:</strong> Les hele fraser med faste fortegn i starten av systemet.</li>
        <li><strong>Syng fra bladet:</strong> Du hører starttonen og synger notene i ditt eget tempo. Mikrofonen sjekker tonehøydene.</li>
        <li><strong>Feil &amp; Hopp over:</strong> Feil tangenter eller brikker markeres som feil og stopper rekken, slik at du rolig kan sjekke plassering, nøkkel eller omvending. Med <strong>Hopp over</strong> ser du løsningen og går videre.</li>
      </ul>

      <h3>Bygge selv</h3>
      <ul class="article-steps-list">
        <li><strong>Bygge intervaller:</strong> Trykk inn den andre noten i systemet, velg fortegnet dens og sjekk den.</li>
        <li><strong>Bygge akkorder:</strong> Sett inn de manglende tonene i tett leie over bassen. For å endre velger du en tone nedenfor.</li>
        <li><strong>Bygge skalaer:</strong> De åtte notene står der allerede. Sett inn kryssene og b-ene som mangler, og hør på skalaen din før du sjekker den.</li>
      </ul>

      <h3>Diktat</h3>
      <ul class="article-steps-list">
        <li><strong>Melodiluker:</strong> Hør hele melodien, velg en luke og trykk tonehøyden inn i systemet. Rytmen er gitt.</li>
        <li><strong>Notere rytme:</strong> Skriv hver takt fritt på rytmelinjen, med noteverdier, pauser, punkteringer, buebindinger og trioler.</li>
        <li><strong>Melodidiktat (fritt):</strong> Velg noteverdi og trykk tonehøyden inn i notesystemet. Her skriver du både rytme og toner selv.</li>
        <li><strong>Tostemt diktat:</strong> To stemmer klinger sammen. I starten noterer du én av dem, senere begge.</li>
      </ul>

      <h3>Musikklære og tabulatur</h3>
      <ul class="article-steps-list">
        <li><strong>Bestemme toneart:</strong> Les tonearten ut fra fortegnene. Samme fortegn kan stå for dur eller moll.</li>
        <li><strong>Gjenkjenne skala:</strong> Halvtonetrinnene avslører typen.</li>
        <li><strong>Lese taktart:</strong> Hver klamme markerer ett slag. Slik gjenkjenner du for eksempel to halvnoteslag i 2/2-takt (alla breve) og fire fjerdedelsslag i 4/4-takt.</li>
        <li><strong>Symboler &amp; spillanvisninger:</strong> Dynamikk, tempo, artikulasjon, forsiringer og forløpstegn som <strong>Segno</strong> og <strong>Coda</strong>. Som oppslagsverk finner du <strong>Foredragstegn og symboler</strong> med lydeksempler i kunnskapshubben.</li>
        <li><strong>Tabulatur:</strong> Les tall og akkorder for gitar og bass, plasser grep og skriv ned fraser etter gehør. Dette har egne veiledninger.</li>
      </ul>

      <h3>Vanskelighetsgrader &amp; faste fortegn</h3>
      <ul class="article-steps-list">
        <li><strong>Enkeltoner:</strong> Nivå 1 (5 linjer &amp; 4 mellomrom), nivå 2 (<code>±2 hjelpelinjer</code>), nivå 3 (<code>±3 hjelpelinjer</code>) og nivå 4 med tilfeldige fortegn (<code>♯</code>/<code>♭</code> ) eller <strong>oppløsningstegn (<code>♮</code>)</strong> ved aktiv toneart – i norsk (<code>H / B / Fiss</code>) eller internasjonal skrivemåte (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Faste fortegn (1–6 ♯/♭):</strong> Velg enkelte tonearter eller roterende utvalg (Lett, Middels, Alle 12) øverst på utvalgssiden eller direkte via knappen <strong>Toneart</strong> i oppgavehodet. Fortegnene står i starten av systemet, akkurat som i et ekte notehefte.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Lydstyring, Bare lytt &amp; prøve</h4>
        <p>Over inntastingen slår <strong>Notelyd: På/Av</strong> lyden helt av når du vil øve på stille bladlesing. Nedenfor spiller <strong>▶ Hør tone</strong> eller <strong>▶ Hør akkord</strong> av måltonen til venstre som valgfri lyttehjelp – i <strong>kategoriprøven</strong> endres knappen til <strong>▶ Ankertone</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>) for ikke å røpe løsningen. Til høyre starter <strong>Bare lytt</strong> automatisk bladlesing i det valgte <strong>tempoet</strong> (<em>Svært sakte</em> til <em>Svært hurtig</em>).</p>
      </div>
    `,
    pl: `
      <h3>Czytanie nut</h3>
      <ul class="article-steps-list">
        <li><strong>Pojedyncze nuty:</strong> W kluczu <strong>wiolinowym</strong>, <strong>basowym</strong>, <strong>altowym</strong>, <strong>tenorowym</strong>, w <strong>Miksie kluczy</strong> (zmiana co 3 nuty z podpowiedzią klucza) oraz na <strong>Systemie fortepianowym</strong> (klucz wiolinowy + basowy z klamrą) kolorowe wyróżnienie po lewej wskazuje nutę do zagrania na klawiaturze.</li>
        <li><strong>Czytanie akordów:</strong> Trójdźwięki i czterodźwięki zapisane pionowo na pięciolinii. Zamiast klawiszy wybierasz pasujące <strong>kafelki symboli</strong> (np. <code>E, Em, E7, Esus4</code>): Poziom 1 (trójdźwięki w wiolinowym), Poziom 2 (trójdźwięki w basowym), Poziom 3 (przewroty w obu kluczach) oraz Poziom 4 (wszystkie typy i septymowe).</li>
        <li><strong>Czytanie interwałów:</strong> W interwale melodycznym nuty są obok siebie, w harmonicznym jedna nad drugą. Wlicz obie nuty. Od poziomu 3 podaj również jakość interwału. Losowa tonacja zmienia się co osiem par.</li>
        <li><strong>Czytanie ze znakami przykluczowymi:</strong> Czytaj całe frazy ze znakami przykluczowymi na początku pięciolinii.</li>
        <li><strong>Śpiewanie z nut:</strong> Słyszysz pierwszy dźwięk i śpiewasz nuty we własnym tempie. Mikrofon sprawdza wysokości.</li>
        <li><strong>Pomyłki i „Pomiń”:</strong> Błędny klawisz lub kafelek zostaje oznaczony jako błąd i zatrzymuje kolejkę, by spokojnie sprawdzić położenie, klucz lub przewrót. Kliknij <strong>Pomiń</strong>, aby zobaczyć rozwiązanie i przejść dalej.</li>
      </ul>

      <h3>Samodzielne zapisywanie</h3>
      <ul class="article-steps-list">
        <li><strong>Budowanie interwałów:</strong> Wstaw drugą nutę na pięciolinię, wybierz jej znak i sprawdź.</li>
        <li><strong>Budowanie akordów:</strong> Uzupełnij brakujące dźwięki nad basem w układzie skupionym. Aby zmienić nutę, wybierz ją na dole.</li>
        <li><strong>Budowanie gam:</strong> Osiem nut jest już zapisanych. Dodaj brakujące krzyżyki i bemole i posłuchaj swojej gamy, zanim ją sprawdzisz.</li>
      </ul>

      <h3>Dyktanda</h3>
      <ul class="article-steps-list">
        <li><strong>Luki w melodii:</strong> Posłuchaj całej melodii, wybierz lukę i wstaw wysokość na pięciolinię. Rytm jest podany.</li>
        <li><strong>Zapis rytmu:</strong> Zapisz każdy takt swobodnie na linii rytmicznej: wartości, pauzy, kropki, łuki i triole.</li>
        <li><strong>Dyktando melodyczne (swobodne):</strong> Wybierz wartość nuty i wstaw wysokość na pięciolinię. Tutaj samodzielnie zapisujesz rytm i dźwięki.</li>
        <li><strong>Dyktando dwugłosowe:</strong> Dwa głosy brzmią razem. Na początku zapisujesz jeden z nich, później oba.</li>
      </ul>

      <h3>Teoria muzyki i tabulatura</h3>
      <ul class="article-steps-list">
        <li><strong>Rozpoznaj tonację:</strong> Rozpoznaj tonację po znakach przykluczowych. Te same znaki mogą oznaczać dur lub moll.</li>
        <li><strong>Rozpoznaj skalę:</strong> Rodzaj zdradzają półtony.</li>
        <li><strong>Odczytaj metrum:</strong> Każdy nawias oznacza jedno uderzenie. W 2/2 (alla breve) są dwa uderzenia półnutowe, a w 4/4 cztery ćwierćnutowe.</li>
        <li><strong>Symbole i oznaczenia:</strong> Dynamika, tempo, artykulacja, ozdobniki i znaki przebiegu, takie jak <strong>Segno</strong> i <strong>Coda</strong>. Znajdziesz je w dziale Wiedza pod hasłem <strong>Symbole i oznaczenia</strong>, z przykładami dźwiękowymi.</li>
        <li><strong>Tabulatura:</strong> Czytaj liczby i akordy na gitarę i bas, ustawiaj chwyty i zapisuj frazy ze słuchu. Tabulatura ma własne instrukcje.</li>
      </ul>

      <h3>Poziomy trudności i znaki przykluczowe</h3>
      <ul class="article-steps-list">
        <li><strong>Pojedyncze nuty:</strong> Poziom 1 (5 linii i 4 pola), Poziom 2 (<code>±2 linie dodane</code>), Poziom 3 (<code>±3 linie dodane</code>) oraz Poziom 4 z przygodnymi znakami (<code>♯</code>/<code>♭</code>) lub <strong>kasownikami (<code>♮</code>)</strong> przy aktywnej tonacji — w notacji tradycyjnej PL/DE (<code>H / B / Fis</code>) lub międzynarodowej (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Znaki przykluczowe (1–6 ♯/♭):</strong> Wybierz tonację albo rotacyjny zestaw (Łatwe, Średnie, Wszystkie 12) na stronie Czytania nut lub przyciskiem <strong>Tonacja</strong> w trakcie gry.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Audio, Tylko słuchaj i Egzamin</h4>
        <p>Nad klawiaturą przełącznik <strong>Dźwięk nuty: Wł./Wył.</strong> pozwala czytać nuty zupełnie bezgłośnie. Na dole <strong>▶ Posłuchaj nuty</strong> / <strong>▶ Posłuchaj akordu</strong> służy za opcjonalną podpowiedź w treningu — natomiast w <strong>Egzaminie kategorii</strong> zmienia się w <strong>▶ Dźwięk oparcia</strong> (<code>g¹</code> / <code>f</code> / <code>c¹</code>), by nie zdradzać odpowiedzi. Po prawej <strong>Tylko słuchaj</strong> uruchamia automatyczne czytanie w wybranym <strong>Tempie</strong> (<em>Bardzo wolno</em> do <em>Bardzo szybko</em>).</p>
      </div>
    `,
    cs: `
      <h3>Číst noty</h3>
      <ul class="article-steps-list">
        <li><strong>Jednotlivé noty:</strong> V <strong>houslovém</strong>, <strong>basovém</strong>, <strong>altovém</strong> a <strong>tenorovém klíči</strong>, ve <strong>všech klíčích dohromady</strong> (mění se každé 3 noty s malým upozorněním na klíč) i v dvouřádkové <strong>klavírní osnově</strong> (houslový a basový klíč společně) svítí vlevo aktuální cílová nota. Klepneš na ni dole na klaviatuře – po správné odpovědi se řada plynule posune.</li>
        <li><strong>Čtení akordů:</strong> Kvintakordy a septakordy zapsané nad sebou se objeví přímo v osnově. Místo jednotlivých kláves dole vybíráš z <strong>dlaždic s akordovými značkami</strong> (např. <code>E, Em, E7, Esus4</code>): úroveň 1 v houslovém klíči, úroveň 2 v basovém klíči, úroveň 3 s obraty v obou klíčích a úroveň 4 se všemi druhy a septakordy.</li>
        <li><strong>Čtení intervalů:</strong> Melodicky stojí noty vedle sebe, harmonicky nad sebou. Počítej i obě krajní noty. Od úrovně 3 rozhoduje i druh intervalu. V náhodném režimu se tónina mění po osmi dvojicích not.</li>
        <li><strong>Čtení z listu v tóninách:</strong> Čti celé fráze s předznamenáním na začátku osnovy.</li>
        <li><strong>Zpěv z listu:</strong> Uslyšíš počáteční tón a noty zpíváš vlastním tempem. Mikrofon kontroluje výšky tónů.</li>
        <li><strong>Omyly a přeskakování:</strong> Nesprávné klávesy nebo dlaždice se označí jako chybné a řada se zastaví, takže máš klid na kontrolu polohy, klíče nebo obratu. Tlačítkem <strong>Přeskočit</strong> uvidíš řešení a posuneš se dál.</li>
      </ul>

      <h3>Tvořit</h3>
      <ul class="article-steps-list">
        <li><strong>Tvoření intervalů:</strong> Klepnutím umísti druhou notu do osnovy, zvol její posuvku a zkontroluj ji.</li>
        <li><strong>Tvoření akordů:</strong> Doplň chybějící tóny v úzké harmonii nad bas. Když chceš něco změnit, vyber tón dole.</li>
        <li><strong>Tvoření stupnic:</strong> Osm not už je zapsaných. Doplň chybějící křížky a béčka a poslechni si svou stupnici, než ji zkontroluješ.</li>
      </ul>

      <h3>Diktáty</h3>
      <ul class="article-steps-list">
        <li><strong>Mezery v melodii:</strong> Poslechni si celou melodii, vyber mezeru a klepnutím zadej výšku do osnovy. Rytmus je daný.</li>
        <li><strong>Zápis rytmu:</strong> Každý takt zapisuješ volně na rytmickou linku: délky not, pomlky, noty s tečkou, ligatury i trioly.</li>
        <li><strong>Melodický diktát (volný):</strong> Zvol délku noty a klepnutím zadej výšku do osnovy. Tady zapisuješ rytmus i tóny.</li>
        <li><strong>Dvojhlasý diktát:</strong> Dva hlasy zní společně. Na začátku zapisuješ jeden z nich, později oba.</li>
      </ul>

      <h3>Hudební nauka a tabulatura</h3>
      <ul class="article-steps-list">
        <li><strong>Určování tóniny:</strong> Odečti tóninu z předznamenání. Stejné předznamenání může znamenat dur i moll.</li>
        <li><strong>Poznávání stupnic:</strong> Druh stupnice prozradí půltónové kroky.</li>
        <li><strong>Čtení druhu taktu:</strong> Každá svorka označuje jednu dobu. Poznáš tak třeba dvě půlové doby v taktu 2/2 (alla breve) a čtyři čtvrťové doby v taktu 4/4.</li>
        <li><strong>Značky a přednesové pokyny:</strong> Dynamika, tempo, artikulace, ozdoby a značky průběhu jako <strong>segno</strong> a <strong>coda</strong>. K vyhledání slouží ve Znalostech <strong>Přednesová označení a značky</strong> se zvukovými ukázkami.</li>
        <li><strong>Tabulatura:</strong> Čti čísla a akordy pro kytaru a basu, hledej hmaty a zapisuj fráze podle sluchu. Každé cvičení má vlastní návod.</li>
      </ul>

      <h3>Úrovně obtížnosti a předznamenání</h3>
      <ul class="article-steps-list">
        <li><strong>Jednotlivé noty:</strong> Úroveň 1 (5 linek a 4 mezery), úroveň 2 (<code>±2 pomocné linky</code>), úroveň 3 (<code>±3 pomocné linky</code>) a úroveň 4 s posuvkami (<code>♯</code>/<code>♭</code>) nebo s <strong>odrážkami (<code>♮</code>)</strong>, když je nastavená tónina – v českém (<code>H / B / Fis</code>) nebo mezinárodním zápisu (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Předznamenání (1–6 ♯/♭):</strong> Nahoře na stránce výběru nebo přímo ve cvičení tlačítkem <strong>Tónina</strong> v hlavičce úlohy zvolíš jednotlivé tóniny nebo střídající se skupiny (lehké, střední, všech 12). Předznamenání je na začátku osnovy jako ve skutečných notách.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ovládání zvuku, Jen poslech a zkouška</h4>
        <p>Nad zadáváním ztlumíš zvuk tlačítkem <strong>Zvuk not: zap./vyp.</strong>, když chceš číst z listu úplně potichu. Dole zahraje <strong>▶ Poslechnout tón</strong> nebo <strong>▶ Poslechnout akord</strong> notu či akord vlevo jako volitelnou nápovědu – ve <strong>zkoušce kategorie</strong> se tlačítko změní na <strong>▶ Opěrný tón</strong> (<code>g¹</code> / <code>f</code> / <code>c¹</code>), aby řešení neprozradilo. Vpravo spustí <strong>Jen poslech</strong> s volitelným <strong>tempem</strong> (<em>Velmi pomalu</em> až <em>Velmi rychle</em>) automatické čtení.</p>
      </div>
    `,
    tr: `
      <h3>Nota okuma</h3>
      <ul class="article-steps-list">
        <li><strong>Tek notalar:</strong> <strong>Sol</strong>, <strong>Fa</strong>, <strong>Alto</strong> ve <strong>Tenor</strong> anahtarında, <strong>karışık anahtarda</strong> (uyarıyla her 3 notada bir değişir) veya <strong>çift dizekte</strong> (akoladla birleşik Sol + Fa), soldaki renkli şerit diziyi ilerletmek için klavyede basman gereken notayı işaretler.</li>
        <li><strong>Akor okuma:</strong> Dizekte üst üste dizilmiş üçlü ve yedili akorlar görünür. Doğru <strong>sembol kartını</strong> (ör. <code>E, Em, E7, Esus4</code>) seç: seviye 1 (Sol anahtarında üçlüler), seviye 2 (Fa anahtarında üçlüler), seviye 3 (her iki anahtarda çevrimler) ve seviye 4 (tüm türler &amp; yedililer).</li>
        <li><strong>Aralık okuma:</strong> Melodik aralıkta notalar yan yana, armonik aralıkta üst üstedir. İki notayı da say. 3. seviyeden itibaren aralığın niteliğini de belirt. Rastgele ton her sekiz çiftten sonra değişir.</li>
        <li><strong>Tonlarla deşifre:</strong> Donanımı dizeğin başında verilen cümleleri baştan sona oku.</li>
        <li><strong>Deşifre söyleme:</strong> İlk notayı duyar ve kendi temponda söylersin. Mikrofon ses yüksekliklerini kontrol eder.</li>
        <li><strong>Hatalar &amp; Atla:</strong> Yanlış tuş veya kart yanlış olarak işaretlenir ve konumu, anahtarı ya da çevrimi sakince kontrol edebilmen için akışı duraklatır. Cevabı görüp devam etmek için <strong>Atla</strong>'ya dokun.</li>
      </ul>

      <h3>Kendin yazmak</h3>
      <ul class="article-steps-list">
        <li><strong>Aralık kurma:</strong> İkinci notayı dizeğe yerleştir, değiştirici işaretini seç ve kontrol et.</li>
        <li><strong>Akor kurma:</strong> Eksik sesleri basın üzerine dar konumda ekle. Bir notayı değiştirmek için onu altta seç.</li>
        <li><strong>Gam kurma:</strong> Sekiz nota zaten yazılı. Eksik diyez ve bemolleri ekle, kontrol etmeden önce gamını dinle.</li>
      </ul>

      <h3>Dikteler</h3>
      <ul class="article-steps-list">
        <li><strong>Melodi boşlukları:</strong> Melodinin tamamını dinle, bir boşluk seç ve ses yüksekliğini dizeğe yerleştir. Ritim verilmiştir.</li>
        <li><strong>Ritim yazımı:</strong> Her ölçüyü ritim çizgisine serbestçe yaz: nota değerleri, suslar, noktalar, bağlar ve üçlemeler.</li>
        <li><strong>Melodi diktesi (serbest):</strong> Nota değerini seç ve ses yüksekliğini dizeğe yerleştir. Burada hem ritmi hem notaları kendin yazarsın.</li>
        <li><strong>İki sesli dikte:</strong> İki ses birlikte duyulur. Başta birini, sonra ikisini de yazarsın.</li>
      </ul>

      <h3>Müzik teorisi ve tablatür</h3>
      <ul class="article-steps-list">
        <li><strong>Tonu bul:</strong> Tonu donanımdan oku. Aynı donanım majör veya minör olabilir.</li>
        <li><strong>Diziyi bul:</strong> Türü yarım sesler ele verir.</li>
        <li><strong>Ölçüyü oku:</strong> Her ayraç bir vuruşu gösterir. 2/2 (alla breve) iki ikilik, 4/4 ise dört dörtlük vuruştan oluşur.</li>
        <li><strong>Semboller ve çalım yönergeleri:</strong> Dinamikler, tempo, artikülasyon, süslemeler ve <strong>Segno</strong> ile <strong>Coda</strong> gibi akış işaretleri. Bakmak için Bilgi bölümünde ses örnekli <strong>İfade işaretleri ve semboller</strong> sayfasını aç.</li>
        <li><strong>Tablatür:</strong> Gitar ve bas için sayıları ve akorları oku, parmakları yerleştir ve cümleleri kulaktan yaz. Tablatürün kendi rehberleri vardır.</li>
      </ul>

      <h3>Seviyeler &amp; donanımlar</h3>
      <ul class="article-steps-list">
        <li><strong>Tek notalar:</strong> Seviye 1 (5 çizgi &amp; 4 aralık), seviye 2 (<code>±2 ek çizgi</code>), seviye 3 (<code>±3 ek çizgi</code>) ve seviye 4 diyez/bemollerle (<code>♯</code>/<code>♭</code>) ya da donanım aktifken <strong>natürel (<code>♮</code>)</strong> işaretleriyle, uluslararası veya Almanca gösterimde.</li>
        <li><strong>Donanımlar (1–6 ♯/♭):</strong> Notasyon sayfasından veya alıştırma sırasında <strong>Ton</strong> seçeneğinden belirli bir tonu ya da dönüşümlü bir grubu (kolay, orta, tümü) seç.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ses kontrolleri, yalnızca dinleme &amp; sınav</h4>
        <p>Yanıtların üstündeki <strong>Nota sesi: açık/kapalı</strong> sessiz deşifre için sesi tamamen kapatır. Altta <strong>▶ Notayı dinle</strong> / <strong>▶ Akoru dinle</strong> serbest çalışmada isteğe bağlı referans sunar; <strong>Kategori Sınavı</strong>'nda ise çözümü ele vermemek için düğme <strong>▶ Referans</strong>'a (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) dönüşür. Sağda <strong>Yalnızca Dinle</strong> seçilen <strong>Tempo</strong>'ya göre (<em>çok yavaş</em>tan <em>çok hızlı</em>ya) otomatik ilerler.</p>
      </div>
    `,
    uk: `
      <h3>Читання нот</h3>
      <ul class="article-steps-list">
        <li><strong>Окремі ноти:</strong> У <strong>скрипковому</strong>, <strong>басовому</strong>, <strong>альтовому</strong> і <strong>теноровому</strong> ключах, у <strong>Міксі ключів</strong> (зміна кожні 3 ноти з підказкою) і на <strong>Подвійному нотному стані</strong> (скрипковий + басовий з фігурною дужкою) крайня ліва підсвічена нота грається на клавіатурі внизу.</li>
        <li><strong>Читання акордів:</strong> Тризвуки й септакорди записані вертикально на стані. Замість клавіш ти обираєш відповідну <strong>картку символу</strong> (напр. <code>E, Em, E7, Esus4</code>): Рівень 1 (тризвуки у скрипковому), Рівень 2 (тризвуки в басовому), Рівень 3 (обернення в обох ключах) і Рівень 4 (усі типи й септакорди).</li>
        <li><strong>Читання інтервалів:</strong> У мелодичному інтервалі ноти стоять поруч, у гармонічному — одна над одною. Рахуй обидві ноти. З рівня 3 визначай і якість інтервалу. Випадкова тональність змінюється кожні вісім пар.</li>
        <li><strong>Читання з ключовими знаками:</strong> Читай цілі фрази з ключовими знаками на початку стану.</li>
        <li><strong>Спів з аркуша:</strong> Ти чуєш перший звук і співаєш ноти у власному темпі. Мікрофон перевіряє висоту.</li>
        <li><strong>Помилки та «Пропустити»:</strong> Хибна клавіша чи картка позначається як помилка і ставить стрічку на паузу, щоб спокійно перевірити розташування, ключ чи обернення. Кнопка <strong>Пропустити</strong> показує відповідь і рухає далі.</li>
      </ul>

      <h3>Пиши самостійно</h3>
      <ul class="article-steps-list">
        <li><strong>Побудова інтервалів:</strong> Постав другу ноту на стан, вибери її знак і перевір.</li>
        <li><strong>Побудова акордів:</strong> Додай пропущені звуки над басом у тісному розташуванні. Щоб змінити ноту, вибери її внизу.</li>
        <li><strong>Побудова гам:</strong> Вісім нот уже записані. Додай дієзи та бемолі, яких бракує, і послухай свою гаму, перш ніж перевірити її.</li>
      </ul>

      <h3>Диктанти</h3>
      <ul class="article-steps-list">
        <li><strong>Пропуски в мелодії:</strong> Послухай усю мелодію, вибери пропуск і постав висоту на стан. Ритм уже дано.</li>
        <li><strong>Запис ритму:</strong> Вільно записуй кожен такт на ритмічній лінії: тривалості, паузи, крапки, ліги й тріолі.</li>
        <li><strong>Мелодичний диктант (вільний):</strong> Вибери тривалість і постав висоту на стан. Тут ти самостійно записуєш і ритм, і ноти.</li>
        <li><strong>Двоголосий диктант:</strong> Два голоси звучать разом. Спочатку записуєш один із них, згодом обидва.</li>
      </ul>

      <h3>Теорія музики й табулатура</h3>
      <ul class="article-steps-list">
        <li><strong>Визнач тональність:</strong> Визнач тональність за ключовими знаками. Однакові знаки можуть означати мажор або мінор.</li>
        <li><strong>Визнач гаму:</strong> Тип видають півтони.</li>
        <li><strong>Прочитай розмір:</strong> Кожна дужка позначає одну долю. У розмірі 2/2 (alla breve) дві половинні долі, а в 4/4 чотири чвертні.</li>
        <li><strong>Символи й позначення:</strong> Динаміка, темп, артикуляція, прикраси та знаки порядку виконання, як-от <strong>Segno</strong> і <strong>Coda</strong>. Довідник зі звуковими прикладами є в розділі «Знання»: <strong>Символи й позначення</strong>.</li>
        <li><strong>Табулатура:</strong> Читай цифри й акорди для гітари та баса, став аплікатури й записуй фрази на слух. Табулатура має власні інструкції.</li>
      </ul>

      <h3>Рівні та ключові знаки</h3>
      <ul class="article-steps-list">
        <li><strong>Окремі ноти:</strong> Рівень 1 (5 лінійок і 4 проміжки), Рівень 2 (<code>±2 додаткові</code>), Рівень 3 (<code>±3 додаткові</code>) та Рівень 4 з випадковими знаками (<code>♯</code>/<code>♭</code>) чи <strong>бекарами (<code>♮</code>)</strong> за активної тональності — у міжнародній або німецькій нотації.</li>
        <li><strong>Ключові знаки (1–6 ♯/♭):</strong> Обери конкретну тональність або змінну добірку (Легкі, Середні, Усі 12) на сторінці нотації чи кнопкою <strong>Тональність</strong> угорі вправи.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Керування звуком, Лише слухати та Іспит</h4>
        <p>Над відповідями кнопка <strong>Звук ноти: Так/Ні</strong> вимикає звук для абсолютно тихого читання з листа. Унизу <strong>▶ Послухати ноту</strong> / <strong>▶ Послухати акорд</strong> дає опціональну аудіопідказку у вільному режимі — а в <strong>Іспиті категорії</strong> перетворюється на <strong>▶ Опорний звук</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), щоб не підказувати відповідь. Праворуч <strong>Лише слухати</strong> запускає автоматичний потік у вибраному <strong>Темпі</strong> (від <em>Дуже повільно</em> до <em>Дуже швидко</em>).</p>
      </div>
    `,
    ur: `
      <h3>نوٹس پڑھنا</h3>
      <ul class="article-steps-list">
        <li><strong>اکیلے نوٹس:</strong> اسٹاف ہمیشہ بائیں سے دائیں رہتا ہے! <strong>ٹریبل</strong>، <strong>باس</strong>، <strong>آلٹو</strong>، <strong>ٹینر</strong>، <strong>کلیف مکس</strong> (ہر 3 نوٹس بعد کلیف بدلتا ہے) اور <strong>گرینڈ اسٹاف</strong> (ٹریبل + باس) میں بائیں جانب چمکتا نوٹ کی بورڈ پر دبائیں۔</li>
        <li><strong>کورڈز پڑھنا:</strong> اوپر تلے لکھے کورڈز پڑھ کر نیچے درست <strong>کورڈ علامت ٹائل</strong> (جیسے <code>E, Em, E7, Esus4</code>) چنیں: لیول 1 (ٹریبل ٹرائڈز)، لیول 2 (باس ٹرائڈز)، لیول 3 (دونوں کلیف میں انورژنز) اور لیول 4 (تمام اقسام و سیونتھ کورڈز)۔</li>
        <li><strong>وقفے پڑھیں:</strong> میلَوڈک وقفے میں سُر ساتھ ساتھ اور ہارمونک وقفے میں اوپر نیچے ہوتے ہیں۔ دونوں کو گنیں۔ تیسرے درجے سے وقفے کی قسم بھی بتائیں۔ بے ترتیب انتخاب میں ہر آٹھ جوڑوں کے بعد اسکیل بدلتا ہے۔</li>
        <li><strong>کی سگنیچر کے ساتھ ریڈنگ:</strong> اسٹاف کے شروع میں دی گئی کی سگنیچر کے ساتھ پورے فقرے پڑھیں۔</li>
        <li><strong>نوٹ دیکھ کر گائیں:</strong> آپ پہلا سُر سنتے ہیں اور اپنی رفتار سے نوٹس گاتے ہیں۔ مائیکروفون سُروں کی اونچائی جانچتا ہے۔</li>
        <li><strong>غلطی اور چھوڑیں:</strong> غلط کنجی یا ٹائل غلط نشان زد ہو کر قطار روک دیتی ہے تاکہ آپ آرام سے جگہ، کلیف یا اُلٹاؤ جانچ سکیں۔ <strong>چھوڑیں</strong> دبا کر جواب دیکھیں اور آگے بڑھیں۔</li>
      </ul>

      <h3>خود لکھنا</h3>
      <ul class="article-steps-list">
        <li><strong>وقفے بنائیں:</strong> دوسرا نوٹ اسٹاف پر رکھیں، اس کی علامت چنیں اور جانچیں۔</li>
        <li><strong>کورڈ بنائیں:</strong> باس کے اوپر غائب سُر قریبی ترتیب میں لگائیں۔ کسی نوٹ کو بدلنے کے لیے اسے نیچے چنیں۔</li>
        <li><strong>اسکیل بنائیں:</strong> آٹھوں نوٹ پہلے سے موجود ہیں۔ جو شارپ اور فلیٹ باقی ہیں وہ لگائیں، اور جانچنے سے پہلے اپنا اسکیل سنیں۔</li>
      </ul>

      <h3>املا</h3>
      <ul class="article-steps-list">
        <li><strong>دُھن کے خلا:</strong> پوری دھن سنیں، ایک خلا چنیں اور سُر کو اسٹاف پر رکھیں۔ ردھم پہلے سے دیا گیا ہے۔</li>
        <li><strong>تال لکھیں:</strong> ہر بار کو ردھم کی لکیر پر آزادانہ لکھیں: نوٹ کے دورانیے، وقفے، نقطے، ٹائی اور ٹرپلٹ۔</li>
        <li><strong>دھن ڈکٹیشن (آزاد):</strong> نوٹ کا دورانیہ چنیں اور سُر کو اسٹاف پر رکھیں۔ یہاں ردھم اور سُر دونوں آپ خود لکھتے ہیں۔</li>
        <li><strong>دو آوازوں کا املا:</strong> دو آوازیں ایک ساتھ بجتی ہیں۔ شروع میں آپ ایک لکھتے ہیں، بعد میں دونوں۔</li>
      </ul>

      <h3>موسیقی کا نظریہ اور ٹیبلیچر</h3>
      <ul class="article-steps-list">
        <li><strong>کی پہچانیں:</strong> کی سگنیچر سے کلید پہچانیں۔ ایک ہی سگنیچر میجر یا مائنر دونوں کی ہو سکتی ہے۔</li>
        <li><strong>اسکیل پہچانیں:</strong> نصف سُر قسم ظاہر کرتے ہیں۔</li>
        <li><strong>میزان پڑھیں:</strong> ہر قوس ایک ضرب دکھاتی ہے۔ 2/2 (الا بریوے) میں دو نصف نوٹ کی ضربیں ہیں اور 4/4 میں چار چوتھائی نوٹ کی۔</li>
        <li><strong>علامات اور ہدایات:</strong> ڈائنامکس، ٹیمپو، آرٹیکولیشن، آرائشیں اور <strong>Segno</strong> اور <strong>Coda</strong> جیسے ترتیب کے نشان۔ دیکھنے کے لیے علم کے حصے میں <strong>علامات اور ہدایات</strong> کھولیں، آواز کی مثالوں کے ساتھ۔</li>
        <li><strong>ٹیبلیچر:</strong> گٹار اور باس کے نمبر اور کورڈز پڑھیں، انگلیوں کی جگہ لگائیں اور فقرے سن کر لکھیں۔ ٹیبلیچر کی اپنی ہدایات ہیں۔</li>
      </ul>

      <h3>سطحیں اور کی سگنیچرز (Key Signatures)</h3>
      <ul class="article-steps-list">
        <li><strong>اکیلے نوٹس:</strong> لیول 1 (5 لائنیں و 4 خانے)، لیول 2 (<code>±2 لیجرز</code>)، لیول 3 (<code>±3 لیجرز</code>) اور لیول 4 میں <code>♯</code>/<code>♭</code> یا فعال کلید پر <strong>نیچرل (<code>♮</code>)</strong> شامل ہیں — عالمی یا جرمن تحریر میں۔</li>
        <li><strong>کی سگنیچرز (1–6 ♯/♭):</strong> نوٹیشن صفحے یا اوپر <strong>کلید</strong> چِپ سے کوئی کلید یا گروپ چنیں؛ شروعاتی نشان پورے اسٹاف پر نافذ رہتے ہیں۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>آڈیو کنٹرولز، صرف سنیں اور امتحان</h4>
        <p><strong>نوٹ آواز: آن/آف</strong> سے بالکل خاموش سائٹ ریڈنگ کریں۔ نیچے <strong>▶ نوٹ سنیں</strong> / <strong>▶ کورڈ سنیں</strong> عام مشق میں آواز سنانے کی مدد دیتا ہے — مگر <strong>زمرہ امتحان</strong> میں یہ <strong>▶ لنگر سُر</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) بن جاتا ہے تاکہ جواب ظاہر نہ ہو۔ دائیں جانب <strong>صرف سنیں</strong> منتخب <strong>ٹیمپو</strong> (<em>بہت آہستہ</em> تا <em>بہت تیز</em>) پر خودکار چلتا ہے۔</p>
      </div>
    `,
    ar: `
      <h3>قراءة النوتات</h3>
      <ul class="article-steps-list">
        <li><strong>نغمات مفردة:</strong> في <strong>مفتاح صول</strong> و<strong>مفتاح فا</strong> و<strong>مفتاح ألتو</strong> و<strong>مفتاح التينور</strong> و<strong>مزيج المفاتيح</strong> (يتبدل كل 3 نغمات مع معاينة صغيرة للمفتاح) و<strong>المدرج المزدوج</strong> (صول + فا مرتبطين بقوس البيانو)، يحدد الشريط الأيسر النغمة المستهدفة. اعزفها على لوحة المفاتيح أدناه لسماع أوكتافها الحقيقي والتقدم في التدفق.</li>
        <li><strong>قراءة التآلفات:</strong> تظهر تآلفات ثلاثية وسباعية متراكبة على المدرج. وبدلاً من المفاتيح الفردية، اختر <strong>بطاقات رموز التآلف</strong> المطابقة (مثل <code>E, Em, E7, Esus4</code>): المستوى 1 (ثلاثية في مفتاح صول)، المستوى 2 (ثلاثية في مفتاح فا)، المستوى 3 (انقلابات في المفتاحين)، والمستوى 4 (جميع الأنواع والسباعية).</li>
        <li><strong>قراءة المسافات:</strong> تتجاور النغمتان في المسافة اللحنية وتتراكبان في المسافة الهارمونية. احسب النغمتين. بدءًا من المستوى الثالث حدّد نوع المسافة أيضًا. يتغير السلم العشوائي بعد كل ثمانية أزواج.</li>
        <li><strong>قراءة المقامات:</strong> اقرأ جملاً كاملة مع دليل المقام في بداية المدرج.</li>
        <li><strong>الغناء من النوتة:</strong> تسمع النغمة الأولى ثم تغني النوتات بسرعتك الخاصة. ويتحقق الميكروفون من طبقات النغمات.</li>
        <li><strong>الأخطاء والتخطي:</strong> تُميَّز المفاتيح أو البطاقات الخاطئة كأخطاء وتوقف الصف مؤقتاً لتتفحص الموضع أو المفتاح أو الانقلاب بهدوء. انقر <strong>تخطّي</strong> لرؤية الإجابة والمتابعة.</li>
      </ul>

      <h3>الكتابة بنفسك</h3>
      <ul class="article-steps-list">
        <li><strong>كتابة المسافات:</strong> ضع النغمة الثانية على المدرج، واختر علامة تحويلها ثم تحقق منها.</li>
        <li><strong>كتابة التآلفات:</strong> أضف النغمات الناقصة فوق الباص في وضع متقارب. ولتغيير نغمة، حدّدها في الأسفل.</li>
        <li><strong>كتابة السلالم:</strong> النغمات الثماني موجودة بالفعل. أضف علامات الدييز والبيمول الناقصة، واستمع إلى سلمك قبل التحقّق منه.</li>
      </ul>

      <h3>الإملاءات</h3>
      <ul class="article-steps-list">
        <li><strong>فجوات اللحن:</strong> استمع إلى اللحن كاملاً، واختر فجوة وضع طبقة النغمة على المدرج. الإيقاع معطى.</li>
        <li><strong>تدوين الإيقاع:</strong> اكتب كل مازورة بحرية على خط الإيقاع: القيم والسكتات والنقاط والأربطة والثلاثيات.</li>
        <li><strong>إملاء لحني (حر):</strong> اختر قيمة النغمة وضع طبقتها على المدرج. هنا تكتب الإيقاع والنغمات بنفسك.</li>
        <li><strong>إملاء بصوتين:</strong> يُسمع صوتان معاً. في البداية تدوّن أحدهما، ثم كليهما.</li>
      </ul>

      <h3>نظرية الموسيقى والتابلاتشر</h3>
      <ul class="article-steps-list">
        <li><strong>تحديد السلم:</strong> حدّد السلم من دليل المقام. قد يدل الدليل نفسه على سلم كبير أو صغير.</li>
        <li><strong>تمييز السلم:</strong> تكشف أنصاف الأبعاد النوع.</li>
        <li><strong>قراءة الميزان:</strong> يشير كل قوس إلى نبضة واحدة. في ميزان 2/2 (ألا بريفي) نبضتان بقيمة نصف نغمة، وفي 4/4 أربع نبضات بقيمة ربع نغمة.</li>
        <li><strong>الرموز وتعليمات الأداء:</strong> الديناميكية والسرعة والنطق الموسيقي والزخارف وعلامات المسار مثل <strong>Segno</strong> و<strong>Coda</strong>. للرجوع إليها افتح <strong>علامات الأداء والرموز</strong> في قسم المعرفة، مع أمثلة صوتية.</li>
        <li><strong>تابلاتشر:</strong> اقرأ الأرقام والتآلفات للغيتار والباص، وضع الأصابع، ودوّن الجمل بالسمع. وللتابلاتشر إرشاداته الخاصة.</li>
      </ul>

      <h3>مستويات الصعوبة ودليل المقام</h3>
      <ul class="article-steps-list">
        <li><strong>نغمات مفردة:</strong> المستوى 1 (5 خطوط و 4 فراغات)، المستوى 2 (<code>±2 خط إضافي</code>)، المستوى 3 (<code>±3 خطوط إضافية</code>)، والمستوى 4 مع علامات تحويل محلية (<code>♯</code>/<code>♭</code>) أو <strong>علامات البيكار الملغية (<code>♮</code>)</strong> عند تفعيل دليل المقام — بالتسمية الدولية (<code>B / B♭ / F♯</code>) أو الألمانية (<code>H / B / Fis</code>).</li>
        <li><strong>دليل المقام (1–6 ♯/♭):</strong> اختر أي سلم فردي أو مجموعة متناوبة (سهل، متوسط، الكل 12) في صفحة التدوين أو عبر شريحة <strong>السلم</strong> الحية في الأعلى. وتظهر علامات الدييز والبيمول عند المفتاح فقط تماماً كالنوتة الحقيقية.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>التحكم بالصوت، الاستماع فقط والاختبار</h4>
        <p>فوق منطقة الإدخال، يتيح لك <strong>صوت النغمات: تشغيل/إيقاف</strong> كتم التشغيل تماماً للتدرب الصامت على قراءة النوتة. وفي الأسفل، يمنح <strong>▶ سماع النغمة</strong> / <strong>▶ سماع التآلف</strong> تلميحاً صوتياً اختيارياً في التمرين الحر — بينما يتحول داخل <strong>اختبار الفئة</strong> إلى <strong>▶ نغمة الارتكاز</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) حتى لا يكشف الإجابة. وعلى الجانب، يشغّل <strong>الاستماع فقط</strong> قراءة تلقائية بالسرعة التي تختارها (من <em>بطيء جداً</em> إلى <em>سريع جداً</em>).</p>
      </div>
    `,
    sv: `
      <h3>Läsa noter</h3>
      <ul class="article-steps-list">
        <li><strong>Enskilda noter:</strong> I <strong>G-klav</strong>, <strong>basklav</strong>, <strong>altklav</strong>, <strong>tenorklav</strong> och <strong>Alla klaver blandade</strong> (byter var tredje not med en liten klavsignal) samt i <strong>dubbelsystemet</strong> med två rader (G-klav &amp; basklav tillsammans) lyser den aktuella målnoten till vänster. Tryck på den nere på klaviaturen. Vid träff flyttas raden mjukt vidare.</li>
        <li><strong>Läsa ackord:</strong> Staplade treklanger &amp; septimackord visas direkt i notsystemet. I stället för enskilda tangenter väljer du bland <strong>brickor med ackordsymboler</strong> (t.ex. <code>E, Em, E7, Esus4</code>): nivå 1 i G-klav, nivå 2 i basklav, nivå 3 med omvändningar i båda klaverna och nivå 4 med alla typer &amp; septimackord.</li>
        <li><strong>Läsa intervall:</strong> Melodiskt står noterna bredvid varandra, harmoniskt ovanför varandra. Räkna med båda noterna. Från nivå 3 räknas även kvaliteten. I slumpläget byts tonarten efter åtta notpar.</li>
        <li><strong>Notläsning i tonarter:</strong> Läs hela fraser med fasta förtecken i början av systemet.</li>
        <li><strong>Sjunga från bladet:</strong> Du hör starttonen och sjunger noterna i din egen takt. Mikrofonen kontrollerar tonhöjden.</li>
        <li><strong>Misstag &amp; hoppa över:</strong> Fel tangenter eller brickor markeras och stoppar raden, så att du i lugn och ro kan kontrollera läge, klav eller omvändning. Med <strong>Hoppa över</strong> ser du lösningen och går vidare.</li>
      </ul>

      <h3>Skriv själv</h3>
      <ul class="article-steps-list">
        <li><strong>Skriva intervall:</strong> Tryck in den andra noten i systemet, välj dess förtecken och kontrollera den.</li>
        <li><strong>Skriva ackord:</strong> Sätt ut de toner som saknas i sammanträngt läge ovanför basen. Vill du ändra något väljer du en ton längst ner.</li>
        <li><strong>Skriva skalor:</strong> De åtta noterna står redan där. Sätt ut de kors och b-förtecken som saknas och lyssna på din skala innan du kontrollerar den.</li>
      </ul>

      <h3>Diktat</h3>
      <ul class="article-steps-list">
        <li><strong>Melodiluckor:</strong> Hör hela melodin, välj en lucka och tryck in tonhöjden i systemet. Rytmen är given.</li>
        <li><strong>Notera rytm:</strong> Skriv varje takt fritt på rytmraden, med notvärden, pauser, punkteringar, bindebågar och trioler.</li>
        <li><strong>Melodidiktat (fritt):</strong> Välj notvärde och tryck in tonhöjden i notsystemet. Här skriver du både rytm och toner själv.</li>
        <li><strong>Tvåstämmigt diktat:</strong> Två stämmor klingar tillsammans. I början noterar du en av dem, senare båda.</li>
      </ul>

      <h3>Musiklära och tabulatur</h3>
      <ul class="article-steps-list">
        <li><strong>Bestäm tonarten:</strong> Läs av tonarten på förtecknen. Samma förtecken kan stå för dur eller moll.</li>
        <li><strong>Känn igen skalan:</strong> Halvtonsstegen avslöjar typen.</li>
        <li><strong>Läs taktarten:</strong> Varje klammer markerar ett slag. Så känner du till exempel igen två halvnotsslag i 2/2-takt (alla breve) och fyra fjärdedelsslag i 4/4-takt.</li>
        <li><strong>Symboler och spelanvisningar:</strong> Dynamik, tempo, artikulation, ornament och formtecken som <strong>Segno</strong> och <strong>Coda</strong>. Vill du slå upp något finns <strong>Föredragsbeteckningar och symboler</strong> med ljudexempel under Kunskap.</li>
        <li><strong>Tabulatur:</strong> Läs siffror och ackord för gitarr och bas, sätt grepp och skriv ner fraser på gehör. Det finns egna anvisningar för det.</li>
      </ul>

      <h3>Svårighetsnivåer &amp; fasta förtecken</h3>
      <ul class="article-steps-list">
        <li><strong>Enskilda noter:</strong> Nivå 1 (5 linjer &amp; 4 mellanrum), nivå 2 (<code>±2 hjälplinjer</code>), nivå 3 (<code>±3 hjälplinjer</code>) och nivå 4 med tillfälliga förtecken (<code>♯</code>/<code>♭</code> eller återställningstecken <code>♮</code> när en tonart är vald), med traditionellt (<code>H / B / Fiss</code>) eller internationellt skrivsätt (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Fasta förtecken (1–6 ♯/♭):</strong> Välj högst upp på urvalssidan, eller under övningen med knappen <strong>Tonart</strong>, enskilda tonarter eller växlande grupper (lätt, medel, alla 12). Förtecknen står i början av systemet precis som i ett riktigt nothäfte.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ljud, Bara lyssna &amp; prov</h4>
        <p>Ovanför svaren stänger <strong>Notljud: på/av</strong> av ljudet om du vill läsa helt tyst. Längst ner spelar <strong>▶ Lyssna på tonen</strong> eller <strong>▶ Lyssna på ackordet</strong> den vänstra målnoten som frivillig hjälp. I <strong>kategoriprovet</strong> blir knappen i stället <strong>▶ Ankarton</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>), så att lösningen inte avslöjas. Till höger startar <strong>Bara lyssna</strong> den automatiska genomläsningen i valt <strong>tempo</strong> (<em>mycket långsamt</em> till <em>mycket snabbt</em>).</p>
      </div>
    `,
    el: `
      <h3>Ανάγνωση νοτών</h3>
      <ul class="article-steps-list">
        <li><strong>Μεμονωμένες νότες:</strong> Σε <strong>κλειδί του σολ</strong>, <strong>του φα</strong>, <strong>του άλτο</strong>, <strong>του τενόρου</strong>, <strong>ανάμεικτα κλειδιά</strong> (αλλάζουν κάθε 3 νότες με μικρή προεπισκόπηση) και <strong>διπλό πεντάγραμμο</strong> (κλειδί του σολ και του φα με αγκύλη πιάνου). Η αριστερή λωρίδα δείχνει τη νότα-στόχο. Παίξε τη στα πλήκτρα από κάτω, άκου την πραγματική της οκτάβα και συνέχισε.</li>
        <li><strong>Ανάγνωση συγχορδιών:</strong> Στο πεντάγραμμο εμφανίζονται στοιβαγμένες τρίφωνες και συγχορδίες με εβδόμη. Αντί για πλήκτρα διαλέγεις <strong>πλακίδια με σύμβολα συγχορδιών</strong> (π.χ. <code>E, Em, E7, Esus4</code>): επίπεδο 1 (τρίφωνες στο κλειδί του σολ), επίπεδο 2 (τρίφωνες στο κλειδί του φα), επίπεδο 3 (αναστροφές και στα δύο κλειδιά) και επίπεδο 4 (όλα τα είδη και συγχορδίες με εβδόμη).</li>
        <li><strong>Ανάγνωση διαστημάτων:</strong> Οι μελωδικές νότες είναι δίπλα δίπλα, οι αρμονικές η μία πάνω στην άλλη. Μέτρα και τις δύο νότες. Από το επίπεδο 3 λες και το είδος. Οι τυχαίες τονικότητες αλλάζουν μετά από οκτώ ζευγάρια.</li>
        <li><strong>Πρώτη ανάγνωση με οπλισμό:</strong> Διάβασε ολόκληρες φράσεις με διέσεις ή υφέσεις στην αρχή του πενταγράμμου.</li>
        <li><strong>Τραγούδι με πρώτη ανάγνωση:</strong> Ακούς την πρώτη νότα και τραγουδάς τις νότες στον δικό σου ρυθμό. Το μικρόφωνο ελέγχει τα ύψη.</li>
        <li><strong>Λάθη και παράλειψη:</strong> Τα λάθος πλήκτρα ή πλακίδια σημειώνονται και η σειρά σταματά, ώστε να ελέγξεις ήρεμα τη θέση, το κλειδί ή την αναστροφή. Με την <strong>Παράλειψη</strong> βλέπεις τη λύση και συνεχίζεις.</li>
      </ul>

      <h3>Γραφή νοτών</h3>
      <ul class="article-steps-list">
        <li><strong>Γραφή διαστημάτων:</strong> Βάλε τη δεύτερη νότα στο πεντάγραμμο, διάλεξε την αλλοίωση και έλεγξέ τη.</li>
        <li><strong>Γραφή συγχορδιών:</strong> Συμπλήρωσε τις νότες που λείπουν σε κλειστή θέση πάνω από το μπάσο. Για να αλλάξεις μια νότα, διάλεξέ τη από κάτω.</li>
        <li><strong>Γραφή κλιμάκων:</strong> Οι οκτώ νότες είναι ήδη στη θέση τους. Βάλε τις διέσεις και τις υφέσεις που λείπουν και άκου την κλίμακά σου πριν την ελέγξεις.</li>
      </ul>

      <h3>Υπαγόρευση</h3>
      <ul class="article-steps-list">
        <li><strong>Κενά στη μελωδία:</strong> Άκου όλη τη μελωδία, διάλεξε ένα κενό και βάλε το ύψος στο πεντάγραμμο. Ο ρυθμός είναι δοσμένος.</li>
        <li><strong>Γραφή ρυθμού:</strong> Γράψε ελεύθερα κάθε μέτρο στη γραμμή του ρυθμού, με αξίες, παύσεις, στιγμές, συζεύξεις διαρκείας και τρίηχα.</li>
        <li><strong>Ελεύθερη μελωδική υπαγόρευση:</strong> Διάλεξε αξία και βάλε το ύψος στο πεντάγραμμο. Εδώ γράφεις και τον ρυθμό και τις νότες.</li>
        <li><strong>Δίφωνη υπαγόρευση:</strong> Δύο φωνές ηχούν μαζί. Στην αρχή γράφεις τη μία, αργότερα και τις δύο.</li>
      </ul>

      <h3>Θεωρία και ταμπλατούρα</h3>
      <ul class="article-steps-list">
        <li><strong>Αναγνώριση τονικότητας:</strong> Διάβασε την τονικότητα από τον οπλισμό. Ο ίδιος οπλισμός μπορεί να σημαίνει μείζονα ή ελάσσονα.</li>
        <li><strong>Αναγνώριση κλίμακας:</strong> Τα ημιτόνια δείχνουν το είδος.</li>
        <li><strong>Ανάγνωση μέτρου:</strong> Κάθε αγκύλη δείχνει έναν χτύπο. Για παράδειγμα, τα 2/2 (alla breve) έχουν δύο χτύπους μισών και τα 4/4 τέσσερις χτύπους τετάρτων.</li>
        <li><strong>Σύμβολα και ενδείξεις:</strong> Δυναμική, τέμπο, άρθρωση, στολίδια και σημεία πορείας όπως <strong>Segno</strong> και <strong>Coda</strong>. Για αναζήτηση άνοιξε στις Γνώσεις τις <strong>Ενδείξεις έκφρασης και σύμβολα</strong>, με παραδείγματα ήχου.</li>
        <li><strong>Ταμπλατούρα:</strong> Διάβασε αριθμούς και συγχορδίες για κιθάρα και μπάσο, βάλε δακτυλοθεσίες και γράψε φράσεις με το αυτί. Έχει δικούς της οδηγούς.</li>
      </ul>

      <h3>Επίπεδα δυσκολίας και οπλισμοί</h3>
      <ul class="article-steps-list">
        <li><strong>Μεμονωμένες νότες:</strong> Επίπεδο 1 (5 γραμμές και 4 διαστήματα), επίπεδο 2 (<code>±2 βοηθητικές γραμμές</code>), επίπεδο 3 (<code>±3 βοηθητικές γραμμές</code>) και επίπεδο 4 με αλλοιώσεις (<code>♯</code>/<code>♭</code>) ή <strong>αναιρέσεις (<code>♮</code>)</strong> όταν υπάρχει οπλισμός, με ελληνικά ονόματα (<code>Σι / Σι♭ / Φα♯</code>) ή στη γερμανική γραφή (<code>H / B / Fis</code>).</li>
        <li><strong>Οπλισμοί (1–6 ♯/♭):</strong> Διάλεξε μία τονικότητα ή μια ομάδα που αλλάζει (εύκολες, μεσαίες, και οι 12) στη σελίδα της σημειογραφίας ή ζωντανά από το κουμπί <strong>Τονικότητα</strong> επάνω. Διέσεις και υφέσεις φαίνονται μόνο δίπλα στο κλειδί, όπως στις αληθινές παρτιτούρες.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ήχος, μόνο ακρόαση και εξέταση</h4>
        <p>Πάνω από τις απαντήσεις το <strong>Ήχος νοτών: Ναι/Όχι</strong> κλείνει εντελώς τον ήχο για σιωπηλή ανάγνωση. Κάτω, το <strong>▶ Άκου τη νότα</strong> / <strong>▶ Άκου τη συγχορδία</strong> δίνει στην ελεύθερη εξάσκηση προαιρετική βοήθεια με ήχο. Στην <strong>εξέταση κατηγορίας</strong> γίνεται <strong>▶ Νότα-άγκυρα</strong> (<code>Σολ4</code> / <code>Φα3</code> / <code>Ντο4</code>), ώστε να μην προδίδει τη λύση. Δεξιά, το <strong>Μόνο ακρόαση</strong> διαβάζει αυτόματα με την <strong>ταχύτητα</strong> που διάλεξες (από <em>πολύ αργά</em> ως <em>πολύ γρήγορα</em>).</p>
      </div>
    `,
    fi: `
      <h3>Nuottien luku</h3>
      <ul class="article-steps-list">
        <li><strong>Yksittäiset nuotit:</strong> Avaimina <strong>G-avain</strong>, <strong>F-avain</strong>, <strong>alttoavain</strong>, <strong>tenoriavain</strong>, <strong>Avaimet sekaisin</strong> (vaihtuu 3 nuotin välein, pieni avain näyttää seuraavan) ja kaksirivinen <strong>kaksoisviivasto</strong> (G- ja F-avain pianon aaltosulkeella yhdistettynä); vasemmanpuoleinen palkki merkitsee haetun nuotin. Soita se alla olevilla koskettimilla, niin kuulet sen oikeassa oktaavissa ja rivi etenee.</li>
        <li><strong>Sointujen luku:</strong> Viivastolla näkyy pinottuja kolmi- ja septimisointuja. Yksittäisten koskettimien sijaan valitset sopivan <strong>sointumerkin</strong> (esim. <code>E, Em, E7, Esus4</code>): taso 1 (kolmisoinnut G-avaimella), taso 2 (kolmisoinnut F-avaimella), taso 3 (käännökset molemmilla avaimilla) ja taso 4 (kaikki tyypit ja septimisoinnut).</li>
        <li><strong>Intervallien luku:</strong> Melodisen intervallin nuotit ovat vierekkäin, harmonisen päällekkäin. Laske molemmat nuotit mukaan. Tasosta 3 alkaen nimeät myös laadun. Arvotut sävellajit vaihtuvat kahdeksan parin jälkeen.</li>
        <li><strong>Nuotinluku eri sävellajeissa:</strong> Lue kokonaisia fraaseja, joiden viivaston alussa on ylennys- tai alennusmerkkejä.</li>
        <li><strong>Prima vista -laulu:</strong> Kuulet ensimmäisen sävelen ja laulat nuotit omaan tahtiisi. Mikrofoni tarkistaa sävelkorkeudet.</li>
        <li><strong>Väärät valinnat ja Ohita:</strong> Väärät koskettimet ja ruudut merkitään vääriksi ja rivi pysähtyy, joten voit rauhassa tarkistaa nuotin paikan, avaimen tai käännöksen. Napauta <strong>Ohita</strong>, niin näet ratkaisun ja pääset eteenpäin.</li>
      </ul>

      <h3>Nuottien kirjoitus</h3>
      <ul class="article-steps-list">
        <li><strong>Intervallien kirjoitus:</strong> Napauta toinen nuotti viivastolle, valitse sen etumerkki ja tarkista.</li>
        <li><strong>Sointujen kirjoitus:</strong> Lisää puuttuvat sävelet ahtaassa asettelussa basson yläpuolelle. Kun haluat muuttaa nuottia, valitse se alta.</li>
        <li><strong>Asteikkojen kirjoitus:</strong> Kahdeksan nuottia on jo paikoillaan. Lisää puuttuvat ylennykset ja alennukset ja kuuntele asteikkosi ennen kuin tarkistat sen.</li>
      </ul>

      <h3>Diktaatti</h3>
      <ul class="article-steps-list">
        <li><strong>Melodian aukot:</strong> Kuuntele koko melodia, valitse aukko ja napauta sen sävelkorkeus viivastolle. Rytmi on annettu valmiiksi.</li>
        <li><strong>Rytmin nuotinnus:</strong> Kirjoita jokainen tahti vapaasti rytmiviivalle aika-arvoin, tauoin, pistein, sidekaarin ja triolein.</li>
        <li><strong>Vapaa melodiadiktaatti:</strong> Valitse aika-arvo ja napauta sävelkorkeus viivastolle. Tässä kirjoitat itse sekä rytmin että sävelet.</li>
        <li><strong>Kaksiääninen diktaatti:</strong> Kaksi ääntä soi yhtä aikaa. Aluksi kirjoitat niistä toisen, myöhemmin molemmat.</li>
      </ul>

      <h3>Musiikinteoria ja tabulatuuri</h3>
      <ul class="article-steps-list">
        <li><strong>Tunnista sävellaji:</strong> Lue sävellaji etumerkinnästä. Sama etumerkintä voi tarkoittaa duuria tai mollia.</li>
        <li><strong>Tunnista asteikko:</strong> Puolisävelaskeleet paljastavat tyypin.</li>
        <li><strong>Lue tahtilaji:</strong> Jokainen hakanen merkitsee yhden iskun. Esimerkiksi tahtilajissa 2/2 (alla breve) on kaksi puolinuotin iskua ja tahtilajissa 4/4 neljä neljäsosaiskua.</li>
        <li><strong>Merkit ja termit:</strong> Dynamiikka, tempo, artikulaatio, koristeet ja kertausmerkit kuten <strong>segno</strong> ja <strong>coda</strong>. Ne löydät ääniesimerkkeineen tietopankin kohdasta <strong>Esitysmerkinnät ja symbolit</strong>.</li>
        <li><strong>Tabulatuuri:</strong> Lue lukuja ja sointuja kitaralle ja bassolle, aseta otteita ja kirjoita fraaseja korvakuulolta. Sille on omat oppaat.</li>
      </ul>

      <h3>Vaikeustasot ja etumerkinnät</h3>
      <ul class="article-steps-list">
        <li><strong>Yksittäiset nuotit:</strong> Taso 1 (5 viivaa ja 4 väliä), taso 2 (<code>±2 apuviivaa</code>), taso 3 (<code>±3 apuviivaa</code>) ja taso 4, jossa on tilapäisiä ylennyksiä ja alennuksia (<code>♯</code>/<code>♭</code>) tai <strong>palautusmerkkejä (<code>♮</code>)</strong>, kun etumerkintä on käytössä – suomalaisin (<code>H / B / Fis</code>) tai kansainvälisin nimin (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Etumerkinnät (1–6 ♯/♭):</strong> Valitse nuottien sivulla tai yläosan <strong>Sävellaji</strong>-painikkeesta mikä tahansa yksittäinen sävellaji tai vaihteleva valikoima (helppo, keskitaso, kaikki 12). Ylennys- ja alennusmerkit näkyvät vain avaimen vieressä kuten oikeissa nuoteissa.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Äänen säätö, Vain kuuntelu ja koe</h4>
        <p>Syöttöalueen yläpuolella <strong>Nuotin ääni: päällä/pois</strong> mykistää äänen kokonaan, kun haluat lukea nuotteja hiljaa. Alla <strong>▶ Kuuntele sävel</strong> / <strong>▶ Kuuntele sointu</strong> antaa vapaassa harjoittelussa kuunteluvihjeen – <strong>kategoriakokeessa</strong> sen tilalla on <strong>▶ Vertailusävel</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), jotta vastaus ei paljastu. Oikealla <strong>Vain kuuntelu</strong> vie nuotinlukua eteenpäin itsestään valitsemallasi <strong>tempolla</strong> (<em>hyvin hidas</em> – <em>hyvin nopea</em>).</p>
      </div>
    `,
    pt: `
      <h3>Ler notas</h3>
      <ul class="article-steps-list">
        <li><strong>Notas isoladas:</strong> na <strong>clave de sol</strong>, de <strong>fá</strong>, de <strong>dó na 3ª linha</strong>, de <strong>dó na 4ª linha</strong>, em <strong>claves misturadas</strong> (muda a cada 3 notas, com uma pequena prévia da clave) e no <strong>sistema de piano</strong> de duas pautas (sol + fá unidas por uma chave), a faixa mais à esquerda marca a nota pedida. Toque-a no teclado abaixo para ouvi-la na oitava real e seguir em frente.</li>
        <li><strong>Ler acordes:</strong> tríades e acordes de sétima empilhados aparecem na pauta. Em vez de teclas, escolha o <strong>cartão com a cifra</strong> certa (por exemplo, <code>E, Em, E7, Esus4</code>): nível 1 (tríades na clave de sol), nível 2 (tríades na clave de fá), nível 3 (inversões nas duas claves) e nível 4 (todos os tipos &amp; acordes de sétima).</li>
        <li><strong>Ler intervalos:</strong> notas melódicas aparecem lado a lado, e harmônicas, uma sobre a outra. Conte as duas notas. A partir do nível 3, diga também a qualidade. Tonalidades aleatórias mudam a cada oito pares.</li>
        <li><strong>Leitura com armadura de clave:</strong> leia frases inteiras com sustenidos ou bemóis no começo da pauta.</li>
        <li><strong>Cantar à primeira vista:</strong> você ouve a primeira nota e canta as notas no seu ritmo. O microfone confere as alturas.</li>
        <li><strong>Respostas erradas &amp; pular:</strong> teclas ou cartões errados são marcados e pausam a fila, para você conferir com calma a posição na pauta, a clave ou a inversão. Toque em <strong>Pular</strong> para ver a solução e continuar.</li>
      </ul>

      <h3>Escrever notas</h3>
      <ul class="article-steps-list">
        <li><strong>Formar intervalos:</strong> toque na pauta para colocar a segunda nota, escolha o acidente e confira.</li>
        <li><strong>Formar acordes:</strong> complete as notas que faltam em posição fechada acima do baixo. Para mudar uma nota, selecione-a embaixo.</li>
        <li><strong>Formar escalas:</strong> as oito notas já estão na pauta. Acrescente os sustenidos e bemóis que faltam e ouça sua escala antes de conferir.</li>
      </ul>

      <h3>Ditado</h3>
      <ul class="article-steps-list">
        <li><strong>Lacunas na melodia:</strong> ouça a melodia inteira, selecione uma lacuna e toque a altura na pauta. O ritmo já está dado.</li>
        <li><strong>Escrever ritmos:</strong> escreva cada compasso livremente na linha rítmica, com figuras, pausas, pontos, ligaduras e tercinas.</li>
        <li><strong>Ditado melódico livre:</strong> escolha uma figura e toque a altura na pauta. Aqui você mesmo escreve ritmo e notas.</li>
        <li><strong>Ditado a duas vozes:</strong> duas vozes soam juntas. No começo, você escreve uma delas; depois, as duas.</li>
      </ul>

      <h3>Teoria musical e tablatura</h3>
      <ul class="article-steps-list">
        <li><strong>Identificar a tonalidade:</strong> leia a tonalidade pela armadura. A mesma armadura pode indicar maior ou menor.</li>
        <li><strong>Identificar a escala:</strong> os semitons revelam o tipo.</li>
        <li><strong>Ler a fórmula de compasso:</strong> cada colchete marca um tempo. Por exemplo, 2/2 (alla breve) tem dois tempos de mínima, e 4/4 tem quatro tempos de semínima.</li>
        <li><strong>Símbolos e termos:</strong> dinâmica, andamento, articulação, ornamentos e sinais de roteiro, como <strong>Segno</strong> e <strong>coda</strong>. Para consultar, abra <strong>Sinais de expressão e símbolos</strong> em Conhecimento, com exemplos sonoros.</li>
        <li><strong>Tablatura:</strong> leia números e acordes para violão, guitarra e baixo, marque as casas e escreva frases de ouvido. Ela tem guias próprios.</li>
      </ul>

      <h3>Níveis de dificuldade &amp; armaduras</h3>
      <ul class="article-steps-list">
        <li><strong>Notas isoladas:</strong> nível 1 (5 linhas &amp; 4 espaços da pauta), nível 2 (<code>±2 linhas suplementares</code>), nível 3 (<code>±3 linhas suplementares</code>) e nível 4 com sustenidos/bemóis avulsos (<code>♯</code>/<code>♭</code>) ou <strong>bequadros (<code>♮</code>)</strong>, quando há armadura, na escrita internacional (<code>B / B♭ / F♯</code>) ou alemã (<code>H / B / Fis</code>).</li>
        <li><strong>Armaduras (1–6 ♯/♭):</strong> escolha uma tonalidade específica ou um grupo variado (fácil, médio, todas as 12) na página de Notação ou pelo botão <strong>Tonalidade</strong>, no alto. Sustenidos e bemóis aparecem só junto à clave, como em uma partitura de verdade.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Controles de som, Só ouvir &amp; prova</h4>
        <p>Acima da área de resposta, <strong>Som da nota: ligado/desligado</strong> silencia o som para praticar só a leitura. Abaixo, <strong>▶ Ouvir a nota</strong> / <strong>▶ Ouvir o acorde</strong> dá uma dica sonora opcional na prática livre; na <strong>prova de categoria</strong>, vira <strong>▶ Nota de referência</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), para não revelar as respostas. À direita, <strong>Só ouvir</strong> conduz uma leitura automática na <strong>velocidade</strong> escolhida (de <em>muito lento</em> a <em>muito rápido</em>).</p>
      </div>
    `,
    ja: `
      <h3>楽譜を読む</h3>
      <ul class="article-steps-list">
        <li><strong>単音：</strong><strong>ト音記号</strong>、<strong>ヘ音記号</strong>、<strong>アルト記号</strong>、<strong>テノール記号</strong>、<strong>音部記号ミックス</strong>（3音ごとに切り替わり、次の音部記号が小さく表示されます）、2段の<strong>大譜表</strong>（ト音＋ヘ音をかっこで結んだもの）で、左端の帯が問題の音を示します。下の鍵盤で弾くと、本来のオクターブで鳴り、次へ進みます。</li>
        <li><strong>コードを読む：</strong>五線に、三和音や七の和音が重なって現れます。鍵盤の代わりに、合う<strong>コード記号のタイル</strong>（<code>E、Em、E7、Esus4</code>など）を選びます。レベル1（ト音記号の三和音）、レベル2（ヘ音記号の三和音）、レベル3（両方の音部記号で転回形）、レベル4（すべての種類と七の和音）です。</li>
        <li><strong>音程を読む：</strong>旋律的音程は横に並び、和声的音程は縦に重なります。両方の音を含めて数えましょう。レベル3からは、長・短・完全も答えます。ランダムな調は、8組ごとに変わります。</li>
        <li><strong>調号つきの初見読譜：</strong>五線の始めに♯や♭が付いたフレーズ全体を読みます。</li>
        <li><strong>視唱：</strong>最初の音を聴き、自分のテンポで楽譜を歌います。マイクが音の高さを確かめます。</li>
        <li><strong>間違いとスキップ：</strong>間違えた鍵盤やタイルには印が付き、列が止まります。線や間の位置、音部記号、転回形を、落ち着いて確かめましょう。<strong>スキップ</strong>をタップすると答えが表示され、先へ進みます。</li>
      </ul>

      <h3>楽譜を書く</h3>
      <ul class="article-steps-list">
        <li><strong>音程を書く：</strong>五線に2つ目の音をタップし、臨時記号を選んで確認します。</li>
        <li><strong>和音を書く：</strong>バスの上に、足りない音を密集配置で書き足します。音を直すには、下で選んでください。</li>
        <li><strong>音階を書く：</strong>8つの音符はもう並んでいます。足りないシャープとフラットを付け、確認する前に書いた音階を聴いてみましょう。</li>
      </ul>

      <h3>聴音</h3>
      <ul class="article-steps-list">
        <li><strong>メロディの穴埋め：</strong>メロディ全体を聴き、空いているところを選んで、五線の上で音の高さをタップします。リズムは書かれています。</li>
        <li><strong>リズムを書き取る：</strong>1小節ずつ、線の上に自由に書きます。音符、休符、付点、タイ、3連符が使えます。</li>
        <li><strong>自由な旋律聴音：</strong>音符の種類を選び、五線で音の高さをタップします。リズムも音も、自分で書きます。</li>
        <li><strong>二声聴音：</strong>2つの声部が同時に鳴ります。はじめは片方だけ、あとから両方を書き取ります。</li>
      </ul>

      <h3>楽典とタブ譜</h3>
      <ul class="article-steps-list">
        <li><strong>調を判定する：</strong>調号から調を読み取ります。同じ調号が、長調にも短調にもなります。</li>
        <li><strong>音階を判定する：</strong>半音の位置から、種類がわかります。</li>
        <li><strong>拍子を読む：</strong>かぎかっこ1つが1拍です。たとえば2/2（アラ・ブレーヴェ）は2分音符2拍、4/4は4分音符4拍です。</li>
        <li><strong>記号と演奏指示：</strong>強弱、速度、アーティキュレーション、装飾音、<strong>セーニョ</strong>や<strong>コーダ</strong>のような進行の記号です。調べるときは、解説の<strong>演奏記号と用語</strong>を開きましょう。音の例もあります。</li>
        <li><strong>タブ譜：</strong>ギターとベースの数字やコードを読み、押さえる場所を置き、フレーズを耳で書き取ります。専用の説明があります。</li>
      </ul>

      <h3>難しさのレベルと調号</h3>
      <ul class="article-steps-list">
        <li><strong>単音：</strong>レベル1（5本の線と4つの間）、レベル2（<code>加線±2本</code>）、レベル3（<code>加線±3本</code>）、レベル4では臨時記号（<code>♯</code>／<code>♭</code>）が付き、調号があるときは<strong>ナチュラル（<code>♮</code>）</strong>も出てきます。音名は国際式（<code>B / B♭ / F♯</code>）かドイツ式（<code>H / B / Fis</code>）で表示できます。</li>
        <li><strong>調号（♯/♭ 1〜6個）：</strong>楽譜の画面、または練習中の上の<strong>調</strong>の表示で、1つの調か、交代する調の組（やさしい、中くらい、12調すべて）を選びます。♯や♭は、本物の楽譜と同じく音部記号のところにだけ付きます。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>音の操作、聴くだけ、テスト</h4>
        <p>答える部分の上にある<strong>音符の音：オン／オフ</strong>で、音をすべて消して、読むだけの静かな練習ができます。その下の<strong>▶ 音を聴く</strong>／<strong>▶ コードを聴く</strong>は、自由練習での音のヒントです。<strong>分野テスト</strong>では、答えがわからないように<strong>▶ 基準の音</strong>（<code>G4</code>／<code>F3</code>／<code>C4</code>）に変わります。右の<strong>聴くだけ</strong>では、選んだ<strong>テンポ</strong>（<em>とても遅い</em>〜<em>とても速い</em>）で、自動的に譜面が進みます。</p>
      </div>
    `,
    ko: `
      <h3>악보 읽기</h3>
      <ul class="article-steps-list">
        <li><strong>음표 하나씩:</strong> <strong>높은음자리표</strong>, <strong>낮은음자리표</strong>, <strong>알토표</strong>, <strong>테너표</strong>, <strong>모든 음자리표 섞기</strong>(음표 3개마다 짧은 신호와 함께 바뀌어요), 두 단짜리 <strong>큰보표</strong>(높은음자리표와 낮은음자리표 함께)에서 왼쪽의 지금 음표가 빛나요. 아래 건반에서 그 음을 누르세요. 맞히면 줄이 매끄럽게 넘어가요.</li>
        <li><strong>코드 읽기:</strong> 쌓인 3화음과 7화음이 오선에 바로 나와요. 건반 대신 아래의 <strong>코드 기호 타일</strong>(예: <code>E, Em, E7, Esus4</code>)에서 골라요. 레벨 1은 높은음자리표, 레벨 2는 낮은음자리표, 레벨 3은 두 음자리표에서 자리바꿈까지, 레벨 4는 모든 종류와 7화음이에요.</li>
        <li><strong>음정 읽기:</strong> 가락 음정은 음표가 나란히, 화성 음정은 위아래로 놓여요. 셀 때는 두 음표를 모두 넣어 세세요. 레벨 3부터는 음정의 성질도 맞혀야 해요. 무작위 모드에서는 음표 여덟 쌍마다 조가 바뀌어요.</li>
        <li><strong>조표가 있는 악보 읽기:</strong> 줄 맨 앞에 조표가 있는 프레이즈 전체를 읽어요.</li>
        <li><strong>시창:</strong> 첫 음을 듣고 음표를 자기 빠르기로 노래해요. 마이크가 음높이를 확인해요.</li>
        <li><strong>틀렸을 때 &amp; 건너뛰기:</strong> 틀린 건반이나 타일은 표시되고 줄이 멈춰요. 자리, 음자리표, 자리바꿈을 차분히 확인할 수 있어요. <strong>건너뛰기</strong>를 누르면 정답을 보고 다음으로 넘어가요.</li>
      </ul>

      <h3>직접 만들기</h3>
      <ul class="article-steps-list">
        <li><strong>음정 만들기:</strong> 두 번째 음표를 오선에 놓고 임시표를 고른 다음 확인하세요.</li>
        <li><strong>화음 만들기:</strong> 베이스 위에 빠진 음을 밀집배치로 놓으세요. 고치려면 아래에서 음을 고르세요.</li>
        <li><strong>음계 만들기:</strong> 여덟 음표는 이미 놓여 있어요. 빠진 올림표와 내림표를 붙이고, 확인하기 전에 직접 쓴 음계를 들어 보세요.</li>
      </ul>

      <h3>받아쓰기</h3>
      <ul class="article-steps-list">
        <li><strong>멜로디 빈칸 채우기:</strong> 멜로디 전체를 듣고 빈칸을 골라 음높이를 오선에 놓으세요. 리듬은 주어져 있어요.</li>
        <li><strong>리듬 적기:</strong> 리듬 보표에 마디마다 음길이, 쉼표, 점, 붙임줄, 셋잇단음표를 자유롭게 적으세요.</li>
        <li><strong>멜로디 받아쓰기 (자유):</strong> 음길이를 고르고 음높이를 오선에 놓으세요. 여기서는 리듬도 음도 직접 적어요.</li>
        <li><strong>2성부 받아쓰기:</strong> 두 성부가 함께 울려요. 처음에는 한 성부만, 나중에는 둘 다 적어요.</li>
      </ul>

      <h3>음악 이론과 타브 악보</h3>
      <ul class="article-steps-list">
        <li><strong>조 알아맞히기:</strong> 조표에서 조를 읽어요. 같은 조표가 장조일 수도 단조일 수도 있어요.</li>
        <li><strong>음계 알아맞히기:</strong> 반음의 자리가 음계의 종류를 알려 줘요.</li>
        <li><strong>박자표 읽기:</strong> 묶음 표시 하나가 한 박이에요. 그래서 2/2박자(알라 브레베)는 2분음표 두 박, 4/4박자는 4분음표 네 박인 것을 알 수 있어요.</li>
        <li><strong>기호와 나타냄말:</strong> 셈여림, 빠르기, 아티큘레이션, 꾸밈음, 그리고 <strong>세뇨</strong>와 <strong>코다</strong> 같은 연주 순서 기호예요. 지식의 <strong>나타냄말과 기호</strong>에서 소리 예시와 함께 찾아볼 수 있어요.</li>
        <li><strong>타브 악보:</strong> 기타와 베이스의 숫자와 코드를 읽고, 운지를 놓고, 귀로 프레이즈를 받아써요. 여기에는 따로 안내가 있어요.</li>
      </ul>

      <h3>난이도 레벨 &amp; 조표</h3>
      <ul class="article-steps-list">
        <li><strong>음표 하나씩:</strong> 레벨 1(다섯 줄 &amp; 네 칸), 레벨 2(<code>덧줄 ±2개</code>), 레벨 3(<code>덧줄 ±3개</code>), 레벨 4는 임시표(<code>♯</code>/<code>♭</code>, 조표가 있으면 제자리표 <code>♮</code>)까지 나와요. 음이름은 국제 표기(<code>B / B♭ / F♯</code>)나 독일식(<code>H / B / Fis</code>)으로 볼 수 있어요.</li>
        <li><strong>조표 (♯/♭ 1–6개):</strong> 선택 화면 위쪽이나 문제 위의 <strong>조</strong> 버튼에서 조 하나나 번갈아 나오는 묶음(쉬움, 보통, 12개 전체)을 골라요. 조표는 진짜 악보처럼 줄 맨 앞에 있어요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>소리 조절, 듣기만 &amp; 테스트</h4>
        <p>입력 칸 위의 <strong>음표 소리: 켜짐/꺼짐</strong>으로 소리를 끄면 아주 조용히 악보를 읽을 수 있어요. 아래쪽의 <strong>▶ 음 듣기</strong>나 <strong>▶ 코드 듣기</strong>는 왼쪽의 문제를 도움 삼아 들려줘요. <strong>분야별 테스트</strong>에서는 정답이 드러나지 않도록 이 버튼이 <strong>▶ 기준음</strong>(<code>G4</code> / <code>F3</code> / <code>C4</code>)으로 바뀌어요. 오른쪽의 <strong>듣기만</strong>은 고른 <strong>빠르기</strong>(<em>아주 느리게</em>~<em>아주 빠르게</em>)로 자동으로 읽어 줘요.</p>
      </div>
    `,
    hu: `
      <h3>Kottaolvasás</h3>
      <ul class="article-steps-list">
        <li><strong>Egyes hangok:</strong> <strong>violin-</strong>, <strong>basszus-</strong>, <strong>alt-</strong> és <strong>tenorkulcsban</strong>, a <strong>Minden kulcs vegyesen</strong> szinten (3 hangonként vált, kis kulcsjelzéssel), valamint a kétsoros <strong>zongorakottában</strong> (violin- és basszuskulcs együtt) bal oldalt világít az aktuális célhang. Alul, a klaviatúrán koppintasz rá – találat után a sor simán továbblép.</li>
        <li><strong>Akkordolvasás:</strong> egymásra épített hármashangzatok és szeptimakkordok jelennek meg közvetlenül a vonalrendszerben. Egyes billentyűk helyett alul <strong>akkordjeles csempék</strong> közül választasz (pl. <code>E, Em, E7, Esus4</code>): 1. szint violinkulcsban, 2. szint basszuskulcsban, 3. szint fordításokkal mindkét kulcsban, 4. szint minden típussal és szeptimakkorddal.</li>
        <li><strong>Hangközök olvasása:</strong> dallami formában a hangok egymás mellett, harmonikus formában egymás fölött állnak. Mindkét hangot számold bele. A 3. szinttől a minőség is számít. Véletlen módban nyolc hangpár után vált a hangnem.</li>
        <li><strong>Lapról olvasás hangnemekben:</strong> olvass egész frázisokat a sor elején álló előjegyzéssel.</li>
        <li><strong>Éneklés lapról:</strong> meghallgatod a kezdőhangot, és a saját tempódban elénekled a hangokat. A mikrofon a hangmagasságokat ellenőrzi.</li>
        <li><strong>Tévedés és kihagyás:</strong> a téves billentyűt vagy csempét hibásnak jelöljük, és a sor megáll, hogy nyugodtan ellenőrizhesd a helyet, a kulcsot vagy a fordítást. A <strong>Kihagyás</strong> gombbal látod a megoldást, és továbblépsz.</li>
      </ul>

      <h3>Te magad építed</h3>
      <ul class="article-steps-list">
        <li><strong>Hangközök építése:</strong> koppintsd a második hangot a vonalrendszerbe, válaszd ki a módosítójelét, és ellenőrizd.</li>
        <li><strong>Akkordok építése:</strong> tedd a hiányzó hangokat szűk fekvésben a basszus fölé. Módosításhoz alul válassz ki egy hangot.</li>
        <li><strong>Skálák építése:</strong> a nyolc hang már ott van. Tedd ki a hiányzó kereszteket és béket, és hallgasd meg a skáládat, mielőtt ellenőrzöd.</li>
      </ul>

      <h3>Diktálások</h3>
      <ul class="article-steps-list">
        <li><strong>Hiányos dallam:</strong> hallgasd meg az egész dallamot, válassz egy üres helyet, és koppintsd a hangmagasságot a vonalrendszerbe. A ritmus adott.</li>
        <li><strong>Ritmus lejegyzése:</strong> írj le szabadon minden ütemet a ritmussorba, hangértékekkel, szünetekkel, pontozással, átkötésekkel és triolákkal.</li>
        <li><strong>Dallamdiktálás (szabadon):</strong> válaszd ki a hangértéket, és koppintsd a hangmagasságot a vonalrendszerbe. Itt a ritmust és a hangokat is te írod.</li>
        <li><strong>Kétszólamú diktálás:</strong> két szólam szól együtt. Kezdetben az egyiket jegyzed le, később mindkettőt.</li>
      </ul>

      <h3>Zeneelmélet és tabulatúra</h3>
      <ul class="article-steps-list">
        <li><strong>Hangnem meghatározása:</strong> olvasd le a hangnemet az előjegyzésről. Ugyanaz az előjegyzés dúrt és mollt is jelenthet.</li>
        <li><strong>Skála felismerése:</strong> a félhanglépések elárulják a típust.</li>
        <li><strong>Ütemfajta leolvasása:</strong> minden kapocs egy ütést jelöl. Így ismered fel például a két félkottányi ütést a 2/2-es ütemben (alla breve) és a négy negyedet a 4/4-es ütemben.</li>
        <li><strong>Jelek és előadói utasítások:</strong> dinamika, tempó, artikuláció, díszítések és sorrendi jelek, mint a <strong>segno</strong> és a <strong>coda</strong>. A Tudástárban utánanézhetsz: az <strong>Előadási jelek és szimbólumok</strong> hangzó példákat is tartalmaz.</li>
        <li><strong>Tabulatúra:</strong> olvass számokat és akkordokat gitárra és basszusgitárra, helyezz el fogásokat, és írj le frázisokat hallás után. Ezekhez külön útmutatók vannak.</li>
      </ul>

      <h3>Nehézségi szintek és előjegyzés</h3>
      <ul class="article-steps-list">
        <li><strong>Egyes hangok:</strong> 1. szint (5 vonal és 4 vonalköz), 2. szint (<code>±2 pótvonal</code>), 3. szint (<code>±3 pótvonal</code>) és 4. szint módosítójelekkel (<code>♯</code>/<code>♭</code>, illetve <code>♮</code> feloldójel bekapcsolt hangnemnél) – magyar (<code>H / B / Fisz</code>) vagy nemzetközi írásmóddal (<code>B / B♭ / F♯</code>).</li>
        <li><strong>Előjegyzés (1–6 ♯/♭):</strong> a választóoldal tetején vagy közben, a feladat fejlécében lévő <strong>Hangnem</strong> gombbal választhatsz egyes hangnemeket vagy váltakozó csoportokat (könnyű, közepes, mind a 12). Az előjegyzés a sor elején áll, mint egy valódi kottafüzetben.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Hangvezérlés, Csak hallgatás és vizsga</h4>
        <p>A beviteli mező fölött a <strong>Hang: be/ki</strong> némítja a megszólalást, ha teljesen hangtalanul szeretnél lapról olvasni. Alul a <strong>▶ Hang meghallgatása</strong>, illetve a <strong>▶ Akkord meghallgatása</strong> választható hallási segítségként megszólaltatja a bal oldali célt – a <strong>kategóriavizsgában</strong> a gomb <strong>▶ Támaszhanggá</strong> alakul (<code>g'</code> / <code>f</code> / <code>c'</code>), hogy ne árulja el a megoldást. Jobbra a <strong>Csak hallgatás</strong> indítja el az önműködő olvasást választható <strong>tempóval</strong> (<em>nagyon lassútól</em> <em>nagyon gyorsig</em>).</p>
      </div>
    `
  })
});
