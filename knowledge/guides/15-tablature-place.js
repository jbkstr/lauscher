// Lauscher • Wissen – guides/15-tablature-place
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-place", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature",
    "fr": "Mode d’emploi • Tablature",
    "es": "Instrucciones • Tablatura",
    "it": "Istruzioni • Tablatura",
    "nl": "Uitleg • Tabulatuur",
    "da": "Vejledning • Tabulatur",
    "no": "Veiledning • Tabulatur",
    "pl": "Instrukcja • Tabulatura",
    "cs": "Návod • Tabulatura",
    "tr": "Rehber • Tablatür",
    "uk": "Як це працює • Табулатура",
    "ur": "طریقہ کار • ٹیبلیچر",
    "ar": "كيف يعمل • التابلاتشر",
    sv: "Guide • Tabulatur",
    el: "Οδηγός • Ταμπλατούρα",
    fi: "Näin se toimii: Tabulatuuri",
    pt: "Como funciona • Tablatura",
    ja: "仕組み • タブ譜",
    ko: "안내 • 타브 악보",
    hu: "Útmutató • Tabulatúra"
  }),
  title: text({
    "de": "So funktioniert „Griffe setzen“",
    "en": "How “Find the frets” works",
    "fr": "Comment fonctionne « Placer les doigts »",
    "es": "Cómo funciona «Colocar los dedos»",
    "it": "Come funziona «Posizionare le dita»",
    "nl": "Zo werkt “Grepen plaatsen”",
    "da": "Sådan fungerer »Placer greb«",
    "no": "Slik fungerer «Plasser grep»",
    "pl": "Jak działa „Ustawianie palców”",
    "cs": "Jak funguje „Hledání hmatů“",
    "tr": "“Parmak yerleştirme” nasıl işler?",
    "uk": "Як працює «Пошук ладів»",
    "ur": "«انگلیاں رکھنا» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «وضع الأصابع»",
    sv: "Så fungerar ”Sätt greppen”",
    el: "Πώς λειτουργεί το «Βρες τα τάστα»",
    fi: "Näin ”Etsi otteet” toimii",
    pt: "Como funciona “Marcar as casas”",
    ja: "「フレットを探す」の仕組み",
    ko: "‘운지 놓기’는 이렇게 해요",
    hu: "Így működik a „Fogások elhelyezése”"
  }),
  lead: text({
    "de": "Hier setzt du selbst: Du liest einen Ton oder Akkord und tippst auf dem Griffbrett auf Saite und Bund.",
    "en": "Here you do the placing: you read a note or chord and tap the string and fret on the fretboard.",
    "fr": "Ici, c’est toi qui places : tu lis une note ou un accord et tu touches la corde et la case sur le manche.",
    "es": "Aquí colocas tú: lees una nota o un acorde y tocas la cuerda y el traste en el mástil.",
    "it": "Qui posizioni tu: leggi una nota o un accordo e tocchi corda e tasto sulla tastiera.",
    "nl": "Hier plaats je zelf: je leest een toon of akkoord en tikt op de toets op snaar en fret.",
    "da": "Her sætter du ind selv: Du læser en tone eller akkord og trykker på streng og bånd på gribebrættet.",
    "no": "Her setter du inn selv: Du leser en tone eller akkord og trykker på streng og bånd på gripebrettet.",
    "pl": "Tutaj ustawiasz samodzielnie: czytasz dźwięk lub akord i dotykasz struny i progu na gryfie.",
    "cs": "Tady hmatáš ty: přečteš si tón nebo akord a na hmatníku klepneš na strunu a pražec.",
    "tr": "Burada yerleştiren sensin: Bir ses ya da akor okur, klavyede tele ve perdeye dokunursun.",
    "uk": "Тут ти ставиш усе самостійно: читаєш ноту або акорд і торкаєшся струни та ладу на грифі.",
    "ur": "یہاں آپ خود رکھتے ہیں: ایک سُر یا کورڈ پڑھیں اور فریٹ بورڈ پر تار اور فریٹ پر ٹیپ کریں۔",
    "ar": "هنا تضع الأصابع بنفسك: تقرأ نغمة أو تآلفًا وتنقر على الوتر والحاجز على رقبة الجيتار.",
    sv: "Här är det du som placerar: du läser en ton eller ett ackord och trycker på sträng och band på greppbrädan.",
    el: "Εδώ τοποθετείς εσύ: διαβάζεις μια νότα ή μια συγχορδία και πατάς χορδή και τάστο στην ταστιέρα.",
    fi: "Täällä asetat sormet itse: luet sävelen tai soinnun ja napautat kieltä ja nauhaa otelaudalla.",
    pt: "Aqui é você quem marca: leia uma nota ou um acorde e toque na corda e na casa certas no braço.",
    ja: "ここでは、自分で場所を決めます。音やコードを読んで、指板の弦とフレットをタップしましょう。",
    ko: "여기서는 직접 놓아요. 음이나 코드를 읽고 지판에서 줄과 프렛을 눌러요.",
    hu: "Itt te rakod le az ujjakat: elolvasol egy hangot vagy akkordot, és a fogólapon a húrra és a bundra koppintasz."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lesen:</strong> Die Bühne nennt einen Ton oder Akkord. Das Griffbrett liegt wie im Tab, die hohe Saite oben.</li>
        <li><strong>2. Setzen:</strong> Tippe auf Saite und Bund. Jeder Ton klingt. Bei Akkorden macht ein zweiter Tipp aus dem Ton ein <strong>X</strong>: Diese Saite spielst du nicht. Der dritte Tipp leert das Feld wieder. Ein anderer Bund auf derselben Saite verschiebt den Finger.</li>
        <li><strong>3. Werten:</strong> Töne zählen sofort. Bei Akkorden tippst du auf <strong>Prüfen</strong>, sobald dein Griff steht.</li>
        <li><strong>4. Fehler:</strong> Markiert wird nur, was nicht passt. Mit <strong>Gesucht</strong> hörst du dann, wie der Akkord klingen soll. Mit <strong>Weiter</strong> löst du die Aufgabe auf.</li>
      </ul>

      <h3>Die fünf Stufen</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1, ein Ton:</strong> Stammtöne bis zum 4. Bund. Eine richtige Stelle genügt, die Ringe zeigen danach die übrigen.</li>
        <li><strong>Stufe 2, alle Stellen:</strong> Alle zwölf Töne in Ausschnitten bis zum 12. Bund. Hier suchst du jede Stelle, an der der Ton liegt.</li>
        <li><strong>Stufe 3, offene Griffe:</strong> Acht Akkorde mit leeren Saiten.</li>
        <li><strong>Stufe 4, Septakkorde:</strong> Acht offene Griffe mit Septime.</li>
        <li><strong>Stufe 5, Barré und Powerchords:</strong> Verschiebbare Formen bis zum 9. Bund, ohne leere Saiten.</li>
      </ul>
      <p>Stufe 1 und 2 gibt es auch für den Bass, die Akkordstufen nur für die Gitarre.</p>

      <h3>Wann ein Griff zählt</h3>
      <ul class="article-steps-list">
        <li><strong>Nur Akkordtöne:</strong> Kein Ton gehört woandershin, und keiner fehlt. Bei Septakkorden darf die Quinte fehlen, wie im üblichen C7.</li>
        <li><strong>Grundton unten:</strong> Der tiefste Ton ist der Grundton.</li>
        <li><strong>Spielbar:</strong> Vier Finger reichen aus. Es muss nicht der bekannteste Griff sein, und drei Saiten genügen oft.</li>
        <li><strong>Stumme Saiten:</strong> Eine Saite mit X und eine unberührte Saite zählen gleich, beide klingen nicht. Das X hilft dir beim Überlegen, Pflicht ist es nicht. Eine leere Saite, die mitklingt, trägt die 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Mit der Tastatur</h4>
        <p>Die Pfeiltasten bewegen dich über das Griffbrett, Enter oder die Leertaste tippt auf das Feld, Entf leert die Saite. Sind Tastaturkürzel eingeschaltet, setzt eine Ziffer direkt den Bund auf der aktuellen Saite.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Read:</strong> The stage names a note or chord. The fretboard is laid out like a tab, with the high string at the top.</li>
        <li><strong>2. Place:</strong> Tap a string and fret. Every note sounds. For chords, a second tap turns the note into an <strong>X</strong>: you don’t play this string. The third tap clears the spot again. Tap another fret on the same string to move the finger.</li>
        <li><strong>3. Check:</strong> Notes count right away. For chords, tap <strong>Check</strong> once your shape is ready.</li>
        <li><strong>4. Mistakes:</strong> Only what doesn’t fit is marked. <strong>Target</strong> then lets you hear how the chord should sound. <strong>Next</strong> shows you the answer.</li>
      </ul>

      <h3>The five levels</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1, one note:</strong> Natural notes up to fret 4. One correct spot is enough, and the rings then show you the others.</li>
        <li><strong>Level 2, every spot:</strong> All twelve notes in sections up to fret 12. Here you look for every spot where the note sits.</li>
        <li><strong>Level 3, open chords:</strong> Eight chords with open strings.</li>
        <li><strong>Level 4, seventh chords:</strong> Eight open chords with a seventh.</li>
        <li><strong>Level 5, barre and power chords:</strong> Movable shapes up to fret 9, without open strings.</li>
      </ul>
      <p>Levels 1 and 2 are also available for bass, the chord levels are for guitar only.</p>

      <h3>When a shape counts</h3>
      <ul class="article-steps-list">
        <li><strong>Chord notes only:</strong> No note is out of place and none is missing. In seventh chords the fifth may be left out, as in the usual C7.</li>
        <li><strong>Root at the bottom:</strong> The lowest note is the root note.</li>
        <li><strong>Playable:</strong> Four fingers are enough. It doesn’t have to be the best-known shape, and three strings are often enough.</li>
        <li><strong>Silent strings:</strong> A string with an X and an untouched string count the same, neither one sounds. The X helps you think it through, but it isn’t required. An open string that rings carries the 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Using a keyboard</h4>
        <p>The arrow keys move you around the fretboard, Enter or Space taps the spot, and Delete clears the string. With keyboard shortcuts turned on, a number key places that fret on the current string.</p>
      </div>
    `,
    fr: `
      <h3>Déroulement d’une série</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lis :</strong> La scène nomme une note ou un accord. Le manche est orienté comme la tablature, la corde aiguë en haut.</li>
        <li><strong>2. Place :</strong> Touche une corde et une case. Chaque note sonne. Pour les accords, une deuxième touche transforme la note en <strong>X</strong> : tu ne joues pas cette corde. La troisième vide de nouveau l’endroit. Une autre case de la même corde déplace le doigt.</li>
        <li><strong>3. Vérifie :</strong> Les notes comptent tout de suite. Pour les accords, touche <strong>Vérifier</strong> dès que ton doigté est prêt.</li>
        <li><strong>4. Erreurs :</strong> Seul ce qui ne convient pas est marqué. <strong>Recherché</strong> te fait alors entendre comment l’accord doit sonner. <strong>Suivant</strong> donne la solution.</li>
      </ul>

      <h3>Les cinq niveaux</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1, une note :</strong> Notes naturelles jusqu’à la case 4. Un seul endroit correct suffit, les cercles montrent ensuite les autres.</li>
        <li><strong>Niveau 2, tous les endroits :</strong> Les douze notes, par sections jusqu’à la case 12. Ici, tu cherches chaque endroit où se trouve la note.</li>
        <li><strong>Niveau 3, accords ouverts :</strong> Huit accords avec des cordes à vide.</li>
        <li><strong>Niveau 4, accords de septième :</strong> Huit accords ouverts avec une septième.</li>
        <li><strong>Niveau 5, barrés et power chords :</strong> Formes déplaçables jusqu’à la case 9, sans cordes à vide.</li>
      </ul>
      <p>Les niveaux 1 et 2 existent aussi pour la basse, les niveaux d’accords seulement pour la guitare.</p>

      <h3>Quand un doigté compte</h3>
      <ul class="article-steps-list">
        <li><strong>Seulement les notes de l’accord :</strong> Aucune note étrangère, et aucune ne manque. Dans les accords de septième, la quinte peut manquer, comme dans le C7 habituel.</li>
        <li><strong>Fondamentale en bas :</strong> La note la plus grave est la fondamentale.</li>
        <li><strong>Jouable :</strong> Quatre doigts suffisent. Le doigté n’a pas besoin d’être le plus connu, et trois cordes suffisent souvent.</li>
        <li><strong>Cordes muettes :</strong> Une corde avec un X et une corde non touchée comptent pareil, aucune ne sonne. Le X t’aide à réfléchir, mais il n’est pas obligatoire. Une corde à vide qui sonne porte le 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Avec le clavier</h4>
        <p>Les flèches te déplacent sur le manche, Entrée ou Espace touche l’endroit choisi, Suppr vide la corde. Si les raccourcis clavier sont activés, un chiffre place directement cette case sur la corde actuelle.</p>
      </div>
    `,
    es: `
      <h3>Cómo es una ronda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lee:</strong> El escenario nombra una nota o un acorde. El mástil está orientado como la tablatura, con la cuerda aguda arriba.</li>
        <li><strong>2. Coloca:</strong> Toca una cuerda y un traste. Cada nota suena. En los acordes, un segundo toque convierte la nota en una <strong>X</strong>: esa cuerda no se toca. El tercer toque vuelve a vaciar el sitio. Otro traste de la misma cuerda mueve el dedo.</li>
        <li><strong>3. Comprueba:</strong> Las notas cuentan al momento. En los acordes, toca <strong>Comprobar</strong> cuando tu posición esté lista.</li>
        <li><strong>4. Errores:</strong> Solo se marca lo que no encaja. Con <strong>Buscado</strong> oyes entonces cómo debe sonar el acorde. Con <strong>Siguiente</strong> ves la solución.</li>
      </ul>

      <h3>Los cinco niveles</h3>
      <ul class="article-steps-list">
        <li><strong>Nivel 1, una nota:</strong> Notas naturales hasta el traste 4. Basta con un sitio correcto; después, los círculos muestran los demás.</li>
        <li><strong>Nivel 2, todos los sitios:</strong> Las doce notas, por zonas hasta el traste 12. Aquí buscas cada sitio donde está la nota.</li>
        <li><strong>Nivel 3, acordes abiertos:</strong> Ocho acordes con cuerdas al aire.</li>
        <li><strong>Nivel 4, acordes de séptima:</strong> Ocho acordes abiertos con séptima.</li>
        <li><strong>Nivel 5, cejilla y power chords:</strong> Formas móviles hasta el traste 9, sin cuerdas al aire.</li>
      </ul>
      <p>Los niveles 1 y 2 también existen para bajo; los de acordes, solo para guitarra.</p>

      <h3>Cuándo vale una posición</h3>
      <ul class="article-steps-list">
        <li><strong>Solo notas del acorde:</strong> No sobra ninguna nota y no falta ninguna. En los acordes de séptima puede faltar la quinta, como en el C7 habitual.</li>
        <li><strong>Fundamental abajo:</strong> La nota más grave es la fundamental.</li>
        <li><strong>Se puede tocar:</strong> Bastan cuatro dedos. No tiene que ser la posición más conocida, y a menudo bastan tres cuerdas.</li>
        <li><strong>Cuerdas mudas:</strong> Una cuerda con X y una cuerda sin marcar cuentan igual, ninguna suena. La X te ayuda a pensar, pero no es obligatoria. Una cuerda al aire que suena lleva el 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Con el teclado</h4>
        <p>Las flechas te mueven por el mástil, Intro o la barra espaciadora toca el sitio elegido y Supr vacía la cuerda. Si los atajos de teclado están activados, un número coloca directamente ese traste en la cuerda actual.</p>
      </div>
    `,
    it: `
      <h3>Come si svolge un turno</h3>
      <ul class="article-steps-list">
        <li><strong>1. Leggi:</strong> Il palco nomina una nota o un accordo. La tastiera è orientata come la tablatura, con la corda acuta in alto.</li>
        <li><strong>2. Posiziona:</strong> Tocca una corda e un tasto. Ogni nota suona. Negli accordi un secondo tocco trasforma la nota in una <strong>X</strong>: questa corda non si suona. Il terzo tocco svuota di nuovo il punto. Un altro tasto della stessa corda sposta il dito.</li>
        <li><strong>3. Verifica:</strong> Le note contano subito. Con gli accordi tocca <strong>Verifica</strong> quando la tua posizione è pronta.</li>
        <li><strong>4. Errori:</strong> Viene segnato solo ciò che non va. Con <strong>Cercato</strong> senti allora come deve suonare l’accordo. Con <strong>Avanti</strong> vedi la soluzione.</li>
      </ul>

      <h3>I cinque livelli</h3>
      <ul class="article-steps-list">
        <li><strong>Livello 1, una nota:</strong> Note naturali fino al 4º tasto. Basta un punto giusto, poi i cerchietti mostrano gli altri.</li>
        <li><strong>Livello 2, tutti i punti:</strong> Tutte e dodici le note, in sezioni fino al 12º tasto. Qui cerchi ogni punto in cui si trova la nota.</li>
        <li><strong>Livello 3, accordi aperti:</strong> Otto accordi con corde a vuoto.</li>
        <li><strong>Livello 4, accordi di settima:</strong> Otto accordi aperti con la settima.</li>
        <li><strong>Livello 5, barré e power chord:</strong> Forme mobili fino al 9º tasto, senza corde a vuoto.</li>
      </ul>
      <p>I livelli 1 e 2 ci sono anche per il basso, quelli con gli accordi solo per la chitarra.</p>

      <h3>Quando vale una posizione</h3>
      <ul class="article-steps-list">
        <li><strong>Solo note dell’accordo:</strong> Nessuna nota è di troppo e nessuna manca. Negli accordi di settima può mancare la quinta, come nel solito C7.</li>
        <li><strong>Fondamentale in basso:</strong> La nota più grave è la fondamentale.</li>
        <li><strong>Suonabile:</strong> Bastano quattro dita. Non deve essere la posizione più nota, e spesso bastano tre corde.</li>
        <li><strong>Corde mute:</strong> Una corda con la X e una corda non toccata contano allo stesso modo, nessuna delle due suona. La X ti aiuta a ragionare, ma non è obbligatoria. Una corda a vuoto che suona porta lo 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Con la tastiera del computer</h4>
        <p>Le frecce ti spostano sul manico, Invio o la barra spaziatrice tocca il punto scelto, Canc svuota la corda. Se le scorciatoie da tastiera sono attive, una cifra imposta direttamente quel tasto sulla corda attuale.</p>
      </div>
    `,
    nl: `
      <h3>Zo werkt een ronde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lezen:</strong> Het podium noemt een noot of akkoord. De toets ligt zoals in een tab, met de hoogste snaar bovenaan.</li>
        <li><strong>2. Plaatsen:</strong> Tik op een snaar en fret. Elke noot klinkt. Bij akkoorden maakt een tweede tik van de noot een <strong>X</strong>: deze snaar speel je niet. De derde tik maakt het vakje weer leeg. Tik op een andere fret op dezelfde snaar om je vinger te verplaatsen.</li>
        <li><strong>3. Controleren:</strong> Noten tellen meteen mee. Bij akkoorden tik je op <strong>Controleren</strong> zodra je greep klaarstaat.</li>
        <li><strong>4. Fouten:</strong> Alleen wat niet klopt wordt gemarkeerd. Met <strong>Doel</strong> hoor je vervolgens hoe het akkoord hoort te klinken. Met <strong>Volgende</strong> krijg je het antwoord te zien.</li>
      </ul>

      <h3>De vijf niveaus</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1, één noot:</strong> Stamtonen tot de 4e fret. Eén juiste plek is genoeg; de ringen laten daarna de overige plekken zien.</li>
        <li><strong>Niveau 2, alle plekken:</strong> Alle twaalf noten in vakken tot de 12e fret. Hier zoek je elke plek waar de noot ligt.</li>
        <li><strong>Niveau 3, open akkoorden:</strong> Acht akkoorden met losse snaren.</li>
        <li><strong>Niveau 4, septiemakkoorden:</strong> Acht open akkoorden met een septiem.</li>
        <li><strong>Niveau 5, barré- en powerchords:</strong> Verschuifbare grepen tot de 9e fret, zonder losse snaren.</li>
      </ul>
      <p>Niveau 1 en 2 zijn er ook voor basgitaar; de akkoordniveaus zijn alleen voor gitaar.</p>

      <h3>Wanneer een greep telt</h3>
      <ul class="article-steps-list">
        <li><strong>Alleen akkoordnoten:</strong> Geen enkele noot hoort ergens anders thuis en er ontbreekt er geen. Bij septiemakkoorden mag de kwint worden weggelaten, zoals bij een gebruikelijke C7.</li>
        <li><strong>Grondtoon onderaan:</strong> De laagste noot is de grondtoon.</li>
        <li><strong>Speelbaar:</strong> Vier vingers zijn genoeg. Het hoeft niet de bekendste greep te zijn en drie snaren zijn vaak al voldoende.</li>
        <li><strong>Gedempte snaren:</strong> Een snaar met een X en een onaangeraakte snaar tellen hetzelfde, geen van beide klinkt. De X helpt je bij het nadenken, maar is niet verplicht. Een losse snaar die meeklinkt krijgt de 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Met het toetsenbord</h4>
        <p>De pijltjestoetsen bewegen je over de toets, Enter of spatie tikt op het vakje en Delete maakt de snaar leeg. Als sneltoetsen zijn ingeschakeld, zet een cijfertoets direct die fret op de huidige snaar.</p>
      </div>
    `,
    da: `
      <h3>Sådan går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Læse:</strong> Scenen angiver en tone eller akkord. Gribebrættet ligger som i tabulaturen, med den lyse streng øverst.</li>
        <li><strong>2. Sætte ind:</strong> Tryk på streng og bånd. Hver tone klinger. Ved akkorder gør endnu et tryk tonen om til en <strong>X</strong>: denne streng spiller du ikke. Det tredje tryk tømmer feltet igen. Et andet bånd på samme streng flytter fingeren.</li>
        <li><strong>3. Vurdere:</strong> Toner tæller med det samme. Ved akkorder trykker du på <strong>Tjek</strong> så snart dit greb er klart.</li>
        <li><strong>4. Fejl:</strong> Kun det som ikke passer bliver markeret. Med <strong>Facit</strong> hører du hvordan akkorden skal lyde. Med <strong>Næste</strong> får du se løsningen.</li>
      </ul>

      <h3>De fem niveauer</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1, én tone:</strong> Stamtoner op til 4. bånd. Ét rigtigt sted er nok, ringene viser derefter de øvrige.</li>
        <li><strong>Niveau 2, alle steder:</strong> Alle tolv toner i udsnit op til 12. bånd. Her leder du op hvert sted der tonen ligger.</li>
        <li><strong>Niveau 3, åbne greb:</strong> Otte akkorder med løse strenge.</li>
        <li><strong>Niveau 4, septimakkorder:</strong> Otte åbne greb med septim.</li>
        <li><strong>Niveau 5, barré og powerchords:</strong> Flytbare former op til 9. bånd, uden løse strenge.</li>
      </ul>
      <p>Niveau 1 og 2 findes også for bas, akkordniveauerne kun for guitar.</p>

      <h3>Når et greb godkendes</h3>
      <ul class="article-steps-list">
        <li><strong>Kun akkordtoner:</strong> Ingen tone hører hjemme et andet sted, og ingen mangler. I septimakkorder kan kvinten udelades, som i almindelig C7.</li>
        <li><strong>Grundtone nederst:</strong> Den dybeste tone er grundtonen.</li>
        <li><strong>Spilbart:</strong> Fire fingre er nok. Det behøver ikke at være det mest kendte grebet, og tre strenge holder ofte.</li>
        <li><strong>Stumme strenge:</strong> En streng med X og en urørt streng tæller ens, ingen af dem klinger. X-en hjælper dig at tænke gennem grebet, men er ikke påbudt. En åben streng som klinger med, har 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Med tastaturet</h4>
        <p>Piletasterne flytter dig over gribebrættet, Enter eller mellemrumstasten trykker på feltet, Delete tømmer strengen. Når hurtigtaster er slået på, sætter et ciffer direkte ind båndet på den aktuelle streng.</p>
      </div>
    `,
    no: `
      <h3>Slik går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lese:</strong> Scenen oppgir en tone eller akkord. Gripebrettet ligger som i taben, med den lyse strengen øverst.</li>
        <li><strong>2. Sette inn:</strong> Trykk på streng og bånd. Hver tone klinger. Ved akkorder gjør et andre trykk tonen om til en <strong>X</strong>: denne strengen spiller du ikke. Det tredje trykket tømmer feltet igjen. Et annet bånd på samme streng flytter fingeren.</li>
        <li><strong>3. Vurdere:</strong> Toner teller med én gang. Ved akkorder trykker du på <strong>Sjekk</strong> så snart grepet ditt er klart.</li>
        <li><strong>4. Feil:</strong> Bare det som ikke passer blir markert. Med <strong>Fasit</strong> hører du hvordan akkorden skal låte. Med <strong>Neste</strong> får du se løsningen.</li>
      </ul>

      <h3>De fem nivåene</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1, én tone:</strong> Stamtoner opptil 4. bånd. Ett riktig sted er nok, ringene viser deretter de øvrige.</li>
        <li><strong>Nivå 2, alle steder:</strong> Alle tolv toner i utsnitt opptil 12. bånd. Her leter du opp hvert sted der tonen ligger.</li>
        <li><strong>Nivå 3, åpne grep:</strong> Åtte akkorder med åpne strenger.</li>
        <li><strong>Nivå 4, septimakkorder:</strong> Åtte åpne grep med septim.</li>
        <li><strong>Nivå 5, barré og powerchords:</strong> Flyttbare former opptil 9. bånd, uten åpne strenger.</li>
      </ul>
      <p>Nivå 1 og 2 finnes også for bass, akkordnivåene bare for gitar.</p>

      <h3>Når et grep godkjennes</h3>
      <ul class="article-steps-list">
        <li><strong>Bare akkordtoner:</strong> Ingen tone hører hjemme et annet sted, og ingen mangler. I septimakkorder kan kvinten utelates, som i vanlig C7.</li>
        <li><strong>Grunntone nederst:</strong> Den dypeste tonen er grunntonen.</li>
        <li><strong>Spillbart:</strong> Fire fingre er nok. Det trenger ikke å være det mest kjente grepet, og tre strenger holder ofte.</li>
        <li><strong>Stumme strenger:</strong> En streng med X og en urørt streng teller likt, ingen av dem klinger. X-en hjelper deg å tenke gjennom grepet, men er ikke påbudt. En åpen streng som klinger med, har 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Med tastaturet</h4>
        <p>Piltastene flytter deg over gripebrettet, Enter eller mellomromstasten trykker på feltet, Delete tømmer strengen. Når hurtigtaster er slått på, setter et siffer direkte inn båndet på den aktuelle strengen.</p>
      </div>
    `,
    pl: `
      <h3>Jak przebiega runda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Przeczytaj:</strong> Scena podaje dźwięk lub akord. Gryf leży tak jak w tabulaturze, z wysoką struną na górze.</li>
        <li><strong>2. Ustaw:</strong> Dotknij struny i progu. Każdy dźwięk brzmi. Przy akordach drugie stuknięcie zamienia dźwięk w <strong>X</strong>: tej struny nie grasz. Trzecie stuknięcie znów opróżnia pole. Inny próg na tej samej strunie przesuwa palec.</li>
        <li><strong>3. Sprawdź:</strong> Dźwięki liczą się od razu. Przy akordach stuknij <strong>Sprawdź</strong>, gdy chwyt jest gotowy.</li>
        <li><strong>4. Błędy:</strong> Zaznaczone jest tylko to, co nie pasuje. Przycisk <strong>Szukane</strong> pozwala wtedy usłyszeć, jak akord ma brzmieć. Przycisk <strong>Dalej</strong> pokazuje rozwiązanie.</li>
      </ul>

      <h3>Pięć poziomów</h3>
      <ul class="article-steps-list">
        <li><strong>Poziom 1, jeden dźwięk:</strong> Dźwięki naturalne do 4. progu. Wystarczy jedno dobre miejsce, a kółka pokażą potem pozostałe.</li>
        <li><strong>Poziom 2, wszystkie miejsca:</strong> Wszystkie dwanaście dźwięków, we fragmentach do 12. progu. Tutaj szukasz każdego miejsca, w którym leży dźwięk.</li>
        <li><strong>Poziom 3, otwarte chwyty:</strong> Osiem akordów z pustymi strunami.</li>
        <li><strong>Poziom 4, akordy septymowe:</strong> Osiem otwartych chwytów z septymą.</li>
        <li><strong>Poziom 5, barré i powerchordy:</strong> Przesuwne układy do 9. progu, bez pustych strun.</li>
      </ul>
      <p>Poziomy 1 i 2 są też dla basu, a poziomy z akordami tylko dla gitary.</p>

      <h3>Kiedy chwyt się liczy</h3>
      <ul class="article-steps-list">
        <li><strong>Tylko dźwięki akordu:</strong> Żaden dźwięk nie jest obcy i żadnego nie brakuje. W akordach septymowych może brakować kwinty, jak w typowym C7.</li>
        <li><strong>Dźwięk podstawowy na dole:</strong> Najniższy dźwięk to dźwięk podstawowy.</li>
        <li><strong>Da się zagrać:</strong> Wystarczą cztery palce. Nie musi to być najbardziej znany chwyt, a trzy struny często wystarczą.</li>
        <li><strong>Nieme struny:</strong> Struna z X i struna niedotknięta liczą się tak samo, żadna nie brzmi. X pomaga w myśleniu, ale nie jest obowiązkowy. Pusta struna, która brzmi, ma 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Z klawiaturą</h4>
        <p>Strzałki przesuwają cię po gryfie, Enter lub spacja stuka w wybrane pole, a Delete czyści strunę. Gdy skróty klawiszowe są włączone, cyfra od razu ustawia ten próg na bieżącej strunie.</p>
      </div>
    `,
    cs: `
      <h3>Jak probíhá kolo</h3>
      <ul class="article-steps-list">
        <li><strong>1. Čti:</strong> Obrazovka uvádí tón nebo akord. Hmatník je otočený jako tabulatura, vysoká struna je nahoře.</li>
        <li><strong>2. Hmatej:</strong> Klepni na strunu a pražec. Každý tón zazní. U akordů změní druhé klepnutí tón na <strong>X</strong>: tuto strunu nehraješ. Třetí klepnutí políčko zase vyprázdní. Jiný pražec na stejné struně prst přesune.</li>
        <li><strong>3. Vyhodnocení:</strong> Tóny se počítají hned. U akordů klepneš na <strong>Zkontrolovat</strong>, jakmile je hmat hotový.</li>
        <li><strong>4. Chyba:</strong> Označí se jen to, co nesedí. Přes <strong>Hledá se</strong> potom uslyšíš, jak má akord znít. Tlačítkem <strong>Dál</strong> zobrazíš řešení.</li>
      </ul>

      <h3>Pět úrovní</h3>
      <ul class="article-steps-list">
        <li><strong>Úroveň 1, jeden tón:</strong> Tóny bez posuvek do 4. pražce. Stačí jedno správné místo, kroužky potom ukážou ostatní.</li>
        <li><strong>Úroveň 2, všechna místa:</strong> Všech dvanáct tónů ve výřezech do 12. pražce. Tady hledáš každé místo, kde tón leží.</li>
        <li><strong>Úroveň 3, otevřené hmaty:</strong> Osm akordů s prázdnými strunami.</li>
        <li><strong>Úroveň 4, septakordy:</strong> Osm otevřených hmatů se septimou.</li>
        <li><strong>Úroveň 5, barré a power chordy:</strong> Posuvné tvary do 9. pražce, bez prázdných strun.</li>
      </ul>
      <p>Úrovně 1 a 2 existují i pro basu, úrovně s akordy jen pro kytaru.</p>

      <h3>Kdy se hmat počítá</h3>
      <ul class="article-steps-list">
        <li><strong>Jen akordické tóny:</strong> Žádný tón nepatří jinam a žádný nechybí. U septakordů smí chybět kvinta, jako v běžném C7.</li>
        <li><strong>Základní tón dole:</strong> Nejhlubší tón je základní tón.</li>
        <li><strong>Hratelně:</strong> Stačí čtyři prsty. Nemusí to být nejznámější hmat a často stačí tři struny.</li>
        <li><strong>Němé struny:</strong> Struna s X a nedotčená struna se počítají stejně, obě nezní. X ti pomáhá při přemýšlení, povinné není. Prázdná struna, která zní, má 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>S klávesnicí</h4>
        <p>Šipkami se pohybuješ po hmatníku, Enter nebo mezerník klepne na políčko, Delete strunu vyprázdní. Když jsou zapnuté klávesové zkratky, číslice umístí prst přímo na pražec aktuální struny.</p>
      </div>
    `,
    tr: `
      <h3>Bir tur nasıl ilerler?</h3>
      <ul class="article-steps-list">
        <li><strong>1. Oku:</strong> Sahne bir ses ya da akor söyler. Klavye tabdaki gibi durur, tiz tel üsttedir.</li>
        <li><strong>2. Yerleştir:</strong> Bir tele ve perdeye dokun. Her nota ses verir. Akorlarda ikinci dokunuş notayı <strong>X</strong> yapar: Bu teli çalmazsın. Üçüncü dokunuş yeri yeniden boşaltır. Aynı telde başka bir perde parmağı kaydırır.</li>
        <li><strong>3. Kontrol et:</strong> Tek sesler hemen sayılır. Akorlarda basışın hazır olunca <strong>Kontrol et</strong> düğmesine dokun.</li>
        <li><strong>4. Hatalar:</strong> Yalnızca uymayan işaretlenir. <strong>Aranan</strong> ile akorun nasıl duyulması gerektiğini dinlersin. <strong>İleri</strong> sana çözümü gösterir.</li>
      </ul>

      <h3>Beş seviye</h3>
      <ul class="article-steps-list">
        <li><strong>Seviye 1, tek ses:</strong> 4. perdeye kadar doğal notalar. Doğru tek yer yeter, ardından halkalar diğerlerini gösterir.</li>
        <li><strong>Seviye 2, tüm yerler:</strong> On iki notanın hepsi, bölümler hâlinde 12. perdeye kadar. Burada sesin bulunduğu her yeri ararsın.</li>
        <li><strong>Seviye 3, açık akorlar:</strong> Boş telli sekiz akor.</li>
        <li><strong>Seviye 4, yedili akorlar:</strong> Yedilisi olan sekiz açık akor.</li>
        <li><strong>Seviye 5, bare ve power akorlar:</strong> 9. perdeye kadar kaydırılabilen şekiller, boş tel olmadan.</li>
      </ul>
      <p>Seviye 1 ve 2 bas için de vardır, akor seviyeleri yalnızca gitar içindir.</p>

      <h3>Bir basış ne zaman geçerlidir?</h3>
      <ul class="article-steps-list">
        <li><strong>Yalnızca akor sesleri:</strong> Yabancı ses yoktur ve hiçbiri eksik değildir. Yedili akorlarda beşli eksik olabilir, alışılmış C7’deki gibi.</li>
        <li><strong>Kök ses altta:</strong> En pes ses kök sestir.</li>
        <li><strong>Çalınabilir:</strong> Dört parmak yeter. En bilinen basış olması gerekmez ve çoğu zaman üç tel yeter.</li>
        <li><strong>Sessiz teller:</strong> X’li tel ile dokunulmayan tel aynı sayılır, ikisi de ses vermez. X düşünmene yardım eder ama zorunlu değildir. Ses veren boş telde 0 yazar.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Bilgisayar klavyesiyle</h4>
        <p>Ok tuşları seni gitar klavyesinde gezdirir, Enter veya boşluk tuşu seçili yere dokunur, Delete teli boşaltır. Klavye kısayolları açıksa bir rakam, o perdeyi doğrudan geçerli tele yerleştirir.</p>
      </div>
    `,
    uk: `
      <h3>Як проходить раунд</h3>
      <ul class="article-steps-list">
        <li><strong>1. Читай:</strong> Сцена називає ноту або акорд. Гриф розташований як у табулатурі, висока струна вгорі.</li>
        <li><strong>2. Став:</strong> Торкнися струни й ладу. Кожна нота звучить. В акордах другий дотик перетворює ноту на <strong>X</strong>: на цій струні ти не граєш. Третій дотик знову очищає поле. Інший лад на тій самій струні пересуває палець.</li>
        <li><strong>3. Перевіряй:</strong> Ноти зараховуються одразу. В акордах натисни <strong>Перевірити</strong>, щойно позиція готова.</li>
        <li><strong>4. Помилки:</strong> Позначається лише те, що не підходить. Кнопка <strong>Шукаємо</strong> тоді дає почути, як має звучати акорд. Кнопка <strong>Далі</strong> показує розв’язок.</li>
      </ul>

      <h3>П’ять рівнів</h3>
      <ul class="article-steps-list">
        <li><strong>Рівень 1, одна нота:</strong> Натуральні ноти до 4-го ладу. Досить одного правильного місця, а кільця потім покажуть решту.</li>
        <li><strong>Рівень 2, усі місця:</strong> Усі дванадцять нот, ділянками до 12-го ладу. Тут ти шукаєш кожне місце, де є ця нота.</li>
        <li><strong>Рівень 3, відкриті акорди:</strong> Вісім акордів із відкритими струнами.</li>
        <li><strong>Рівень 4, септакорди:</strong> Вісім відкритих акордів із септимою.</li>
        <li><strong>Рівень 5, баре та пауер-акорди:</strong> Рухомі форми до 9-го ладу, без відкритих струн.</li>
      </ul>
      <p>Рівні 1 і 2 є також для баса, рівні з акордами — лише для гітари.</p>

      <h3>Коли позиція зараховується</h3>
      <ul class="article-steps-list">
        <li><strong>Лише звуки акорду:</strong> Немає зайвих звуків, і жодного не бракує. У септакордах може бракувати квінти, як у звичному C7.</li>
        <li><strong>Основний тон унизу:</strong> Найнижчий звук є основним тоном.</li>
        <li><strong>Можна зіграти:</strong> Досить чотирьох пальців. Це не мусить бути найвідоміша позиція, і часто досить трьох струн.</li>
        <li><strong>Німі струни:</strong> Струна з X і незачеплена струна рахуються однаково, обидві не звучать. X допомагає міркувати, але він не обов’язковий. Відкрита струна, що звучить, має 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>З клавіатурою</h4>
        <p>Стрілки пересувають тебе по грифу, Enter або пробіл торкається вибраного поля, Delete очищає струну. Якщо клавіатурні скорочення ввімкнено, цифра одразу ставить цей лад на поточній струні.</p>
      </div>
    `,
    ur: `
      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>
      <ul class="article-steps-list">
        <li><strong>1. پڑھیں:</strong> اسٹیج ایک سُر یا کورڈ کا نام دیتا ہے۔ فریٹ بورڈ ٹیب کی طرح رکھا ہے، اونچا تار اوپر۔</li>
        <li><strong>2. رکھیں:</strong> تار اور فریٹ پر ٹیپ کریں۔ ہر سُر بجتا ہے۔ کورڈز میں دوسرا ٹیپ سُر کو <strong>X</strong> بنا دیتا ہے: یہ تار آپ نہیں بجاتے۔ تیسرا ٹیپ جگہ کو پھر خالی کر دیتا ہے۔ اسی تار کے دوسرے فریٹ پر ٹیپ کرنے سے انگلی وہاں سرک جاتی ہے۔</li>
        <li><strong>3. جانچیں:</strong> سُر فوراً شمار ہوتے ہیں۔ کورڈز میں جب گرفت تیار ہو تو <strong>جانچیں</strong> پر ٹیپ کریں۔</li>
        <li><strong>4. غلطیاں:</strong> صرف وہی نشان زد ہوتا ہے جو درست نہیں۔ پھر <strong>مطلوبہ</strong> سے آپ سنتے ہیں کہ کورڈ کو کیسا بجنا چاہیے۔ <strong>اگلا</strong> سے حل دکھائی دیتا ہے۔</li>
      </ul>

      <h3>پانچ درجے</h3>
      <ul class="article-steps-list">
        <li><strong>لیول 1، ایک سُر:</strong> چوتھے فریٹ تک خالص سُر۔ ایک درست جگہ کافی ہے، پھر حلقے باقی جگہیں دکھاتے ہیں۔</li>
        <li><strong>لیول 2، تمام جگہیں:</strong> تمام بارہ سُر، حصوں میں بارہویں فریٹ تک۔ یہاں آپ ہر وہ جگہ ڈھونڈتے ہیں جہاں سُر موجود ہے۔</li>
        <li><strong>لیول 3، کھلے کورڈز:</strong> کھلے تاروں والے آٹھ کورڈز۔</li>
        <li><strong>لیول 4، سیونتھ کورڈز:</strong> سیونتھ والے آٹھ کھلے کورڈز۔</li>
        <li><strong>لیول 5، بیری اور پاور کورڈز:</strong> نویں فریٹ تک سرکنے والی شکلیں، کھلے تاروں کے بغیر۔</li>
      </ul>
      <p>لیول 1 اور 2 باس کے لیے بھی ہیں، کورڈز والے درجے صرف گٹار کے لیے۔</p>

      <h3>گرفت کب مانی جاتی ہے</h3>
      <ul class="article-steps-list">
        <li><strong>صرف کورڈ کے سُر:</strong> کوئی سُر باہر کا نہیں اور کوئی کم نہیں۔ سیونتھ کورڈز میں ففتھ چھوٹ سکتا ہے، جیسے عام C7 میں۔</li>
        <li><strong>جڑ سب سے نیچے:</strong> سب سے نیچا سُر کورڈ کی جڑ ہے۔</li>
        <li><strong>بجانے کے قابل:</strong> چار انگلیاں کافی ہیں۔ سب سے مشہور گرفت ہونا ضروری نہیں، اور اکثر تین تار ہی کافی ہوتے ہیں۔</li>
        <li><strong>خاموش تار:</strong> X والا تار اور وہ تار جسے نہ چھوا ہو برابر شمار ہوتے ہیں، دونوں نہیں بجتے۔ X سوچنے میں مدد دیتا ہے، مگر لازمی نہیں۔ جو کھلا تار بجتا ہے اس پر 0 لکھا ہوتا ہے۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>کی بورڈ کے ساتھ</h4>
        <p>تیر والی کلیدیں آپ کو فریٹ بورڈ پر حرکت دیتی ہیں، Enter یا اسپیس منتخب جگہ پر ٹیپ کرتا ہے، Delete تار خالی کرتا ہے۔ اگر کی بورڈ شارٹ کٹس آن ہوں تو عدد والی کلید موجودہ تار پر سیدھا وہی فریٹ رکھ دیتی ہے۔</p>
      </div>
    `,
    ar: `
      <h3>كيف تسير الجولة</h3>
      <ul class="article-steps-list">
        <li><strong>1. اقرأ:</strong> تذكر المنصة نغمة أو تآلفًا. رقبة الجيتار مرتّبة كما في التابلاتشر، والوتر الحادّ في الأعلى.</li>
        <li><strong>2. ضع:</strong> انقر على وتر وحاجز. كل نغمة تُسمع. في التآلفات تحوّل النقرة الثانية النغمة إلى <strong>X</strong>: هذا الوتر لا تعزفه. والنقرة الثالثة تُفرغ الموضع من جديد. والنقر على حاجز آخر من الوتر نفسه ينقل الإصبع.</li>
        <li><strong>3. تحقّق:</strong> تُحتسب النغمات فورًا. أما في التآلفات فانقر على <strong>تحقّق</strong> عندما تصبح مسكتك جاهزة.</li>
        <li><strong>4. الأخطاء:</strong> لا يُعلَّم إلا ما لا يناسب. وبزر <strong>مطلوب</strong> تسمع عندها كيف يجب أن يكون صوت التآلف. وبزر <strong>التالي</strong> يظهر لك الحل.</li>
      </ul>

      <h3>المستويات الخمسة</h3>
      <ul class="article-steps-list">
        <li><strong>المستوى 1، نغمة واحدة:</strong> نغمات طبيعية حتى الحاجز 4. يكفي موضع صحيح واحد، ثم تُظهر الحلقات المواضع الأخرى.</li>
        <li><strong>المستوى 2، كل المواضع:</strong> النغمات الاثنتا عشرة كلها، في مقاطع حتى الحاجز 12. هنا تبحث عن كل موضع توجد فيه النغمة.</li>
        <li><strong>المستوى 3، تآلفات مفتوحة:</strong> ثمانية تآلفات بأوتار مطلقة.</li>
        <li><strong>المستوى 4، تآلفات سباعية:</strong> ثمانية تآلفات مفتوحة مع السابعة.</li>
        <li><strong>المستوى 5، الباريه والباور كورد:</strong> أشكال قابلة للنقل حتى الحاجز 9، دون أوتار مطلقة.</li>
      </ul>
      <p>المستويان 1 و2 متاحان للباص أيضًا، أما مستويات التآلفات فللجيتار فقط.</p>

      <h3>متى تُحتسب المسكة</h3>
      <ul class="article-steps-list">
        <li><strong>نغمات التآلف فقط:</strong> لا نغمة غريبة ولا نغمة ناقصة. في التآلفات السباعية يمكن أن تغيب الخامسة، كما في C7 المعتاد.</li>
        <li><strong>النغمة الأساسية في الأسفل:</strong> أخفض نغمة هي النغمة الأساسية.</li>
        <li><strong>قابلة للعزف:</strong> تكفي أربع أصابع. ليس من الضروري أن تكون المسكة الأشهر، وغالبًا ما تكفي ثلاثة أوتار.</li>
        <li><strong>الأوتار الصامتة:</strong> الوتر الذي عليه X والوتر الذي لم تلمسه يُحتسبان بالطريقة نفسها، فكلاهما لا يُسمع. تساعدك علامة X على التفكير، لكنها ليست إلزامية. أما الوتر المطلق الذي يُسمع فيحمل الرقم 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>باستخدام لوحة المفاتيح</h4>
        <p>تنقلك الأسهم على رقبة الجيتار، وينقر Enter أو مفتاح المسافة على الموضع المحدد، ويُفرغ Delete الوتر. وإذا كانت اختصارات لوحة المفاتيح مفعّلة، يضع الرقم الحاجز مباشرة على الوتر الحالي.</p>
      </div>
    `,
    sv: `
      <h3>Så går en omgång till</h3>
      <ul class="article-steps-list">
        <li><strong>1. Läs:</strong> Du får en ton eller ett ackord. Greppbrädan ligger som i tabben, med den höga strängen överst.</li>
        <li><strong>2. Sätt:</strong> Tryck på sträng och band. Varje ton klingar. Vid ackord gör ett andra tryck tonen till ett <strong>X</strong>: den strängen spelar du inte. Ett tredje tryck tömmer fältet igen. Ett annat band på samma sträng flyttar fingret.</li>
        <li><strong>3. Rättning:</strong> Toner räknas direkt. Vid ackord trycker du på <strong>Kontrollera</strong> när greppet är klart.</li>
        <li><strong>4. Fel:</strong> Bara det som inte stämmer markeras. Med <strong>Rätt svar</strong> hör du sedan hur ackordet ska låta. Med <strong>Nästa</strong> visar du lösningen.</li>
      </ul>

      <h3>De fem nivåerna</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1, en ton:</strong> Stamtoner till och med 4:e bandet. Ett rätt ställe räcker, ringarna visar sedan de andra.</li>
        <li><strong>Nivå 2, alla ställen:</strong> Alla tolv toner i utsnitt upp till 12:e bandet. Här letar du upp varje ställe där tonen finns.</li>
        <li><strong>Nivå 3, öppna grepp:</strong> Åtta ackord med lösa strängar.</li>
        <li><strong>Nivå 4, septimackord:</strong> Åtta öppna grepp med septima.</li>
        <li><strong>Nivå 5, barré och powerackord:</strong> Flyttbara former upp till 9:e bandet, utan lösa strängar.</li>
      </ul>
      <p>Nivå 1 och 2 finns även för bas, ackordnivåerna bara för gitarr.</p>

      <h3>När ett grepp räknas</h3>
      <ul class="article-steps-list">
        <li><strong>Bara ackordtoner:</strong> Ingen ton hör hemma någon annanstans, och ingen saknas. I septimackord får kvinten saknas, som i det vanliga C7.</li>
        <li><strong>Grundtonen underst:</strong> Den lägsta tonen är grundtonen.</li>
        <li><strong>Spelbart:</strong> Fyra fingrar räcker. Det behöver inte vara det vanligaste greppet, och ofta räcker tre strängar.</li>
        <li><strong>Tysta strängar:</strong> En sträng med X och en orörd sträng räknas lika, ingen av dem klingar. X:et hjälper dig att tänka men är inget krav. En lös sträng som klingar med har en 0:a.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Med tangentbordet</h4>
        <p>Med piltangenterna rör du dig över greppbrädan, Enter eller mellanslag trycker på fältet och Delete tömmer strängen. Är kortkommandon påslagna sätter en siffra bandet direkt på den aktuella strängen.</p>
      </div>
    `,
    el: `
      <h3>Πώς λειτουργεί ένας γύρος</h3>
      <ul class="article-steps-list">
        <li><strong>1. Διάβασε:</strong> Η σκηνή λέει μια νότα ή μια συγχορδία. Η ταστιέρα είναι όπως στην ταμπλατούρα, με την ψηλή χορδή επάνω.</li>
        <li><strong>2. Βάλε:</strong> Πάτησε χορδή και τάστο. Κάθε νότα ηχεί. Στις συγχορδίες ένα δεύτερο πάτημα κάνει τη νότα <strong>X</strong>: αυτή τη χορδή δεν την παίζεις. Το τρίτο πάτημα αδειάζει ξανά τη θέση. Αν πατήσεις άλλο τάστο στην ίδια χορδή, μετακινείς το δάχτυλο.</li>
        <li><strong>3. Έλεγξε:</strong> Οι νότες μετρούν αμέσως. Στις συγχορδίες πάτησε <strong>Έλεγχος</strong> όταν είναι έτοιμο το σχήμα σου.</li>
        <li><strong>4. Λάθη:</strong> Σημειώνεται μόνο ό,τι δεν ταιριάζει. Μετά με τον <strong>Στόχο</strong> ακούς πώς πρέπει να ηχεί η συγχορδία. Με το <strong>Επόμενο</strong> βλέπεις τη λύση.</li>
      </ul>

      <h3>Τα πέντε επίπεδα</h3>
      <ul class="article-steps-list">
        <li><strong>Επίπεδο 1, μία νότα:</strong> Φυσικές νότες ως το τάστο 4. Αρκεί ένα σωστό σημείο και μετά οι δακτύλιοι σου δείχνουν τα υπόλοιπα.</li>
        <li><strong>Επίπεδο 2, όλα τα σημεία:</strong> Και οι δώδεκα νότες, σε τμήματα ως το τάστο 12. Εδώ ψάχνεις κάθε σημείο όπου βρίσκεται η νότα.</li>
        <li><strong>Επίπεδο 3, ανοιχτές συγχορδίες:</strong> Οκτώ συγχορδίες με ανοιχτές χορδές.</li>
        <li><strong>Επίπεδο 4, συγχορδίες με εβδόμη:</strong> Οκτώ ανοιχτές συγχορδίες με εβδόμη.</li>
        <li><strong>Επίπεδο 5, μπαρέ και power chords:</strong> Σχήματα που μετακινούνται ως το τάστο 9, χωρίς ανοιχτές χορδές.</li>
      </ul>
      <p>Τα επίπεδα 1 και 2 υπάρχουν και για μπάσο, τα επίπεδα με συγχορδίες μόνο για κιθάρα.</p>

      <h3>Πότε μετρά ένα σχήμα</h3>
      <ul class="article-steps-list">
        <li><strong>Μόνο νότες της συγχορδίας:</strong> Καμία νότα δεν είναι ξένη και καμία δεν λείπει. Στις συγχορδίες με εβδόμη μπορεί να λείπει η πέμπτη, όπως στη συνηθισμένη C7.</li>
        <li><strong>Η θεμέλιος κάτω:</strong> Η πιο χαμηλή νότα είναι η θεμέλιος.</li>
        <li><strong>Να παίζεται:</strong> Φτάνουν τέσσερα δάχτυλα. Δεν χρειάζεται να είναι το πιο γνωστό σχήμα και συχνά αρκούν τρεις χορδές.</li>
        <li><strong>Βουβές χορδές:</strong> Μια χορδή με X και μια χορδή που δεν άγγιξες μετρούν το ίδιο, δεν ηχεί καμία. Το X σε βοηθά να σκεφτείς, αλλά δεν είναι υποχρεωτικό. Μια ανοιχτή χορδή που ηχεί έχει το 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Με πληκτρολόγιο</h4>
        <p>Με τα βέλη κινείσαι στην ταστιέρα, με Enter ή πλήκτρο διαστήματος πατάς το σημείο και με Delete αδειάζεις τη χορδή. Αν είναι ενεργές οι συντομεύσεις πληκτρολογίου, ένας αριθμός βάζει αυτό το τάστο στην τωρινή χορδή.</p>
      </div>
    `,
    fi: `
      <h3>Näin kierros etenee</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lue:</strong> Näyttämöllä on sävelen tai soinnun nimi. Otelauta on samoin päin kuin tabulatuuri, korkea kieli ylimpänä.</li>
        <li><strong>2. Aseta:</strong> Napauta kieltä ja nauhaa. Jokainen sävel soi. Soinnuissa toinen napautus muuttaa sävelen <strong>X</strong>:ksi: tätä kieltä et soita. Kolmas napautus tyhjentää kohdan. Kun napautat saman kielen toista nauhaa, sormi siirtyy sinne.</li>
        <li><strong>3. Tarkista:</strong> Yksittäiset sävelet lasketaan heti. Soinnuissa napauta <strong>Tarkista</strong>, kun otteesi on valmis.</li>
        <li><strong>4. Virheet:</strong> Vain se, mikä ei sovi, merkitään. <strong>Haettu</strong> soittaa silloin, miltä soinnun pitäisi kuulostaa. <strong>Seuraava</strong> näyttää ratkaisun.</li>
      </ul>

      <h3>Viisi tasoa</h3>
      <ul class="article-steps-list">
        <li><strong>Taso 1, yksi sävel:</strong> Sävelet ilman ylennyksiä ja alennuksia 4. nauhaan asti. Yksi oikea paikka riittää, ja renkaat näyttävät sitten muut.</li>
        <li><strong>Taso 2, kaikki paikat:</strong> Kaikki kaksitoista säveltä osissa 12. nauhaan asti. Tässä etsit kaikki paikat, joista sävel löytyy.</li>
        <li><strong>Taso 3, avosoinnut:</strong> Kahdeksan sointua, joissa on vapaita kieliä.</li>
        <li><strong>Taso 4, septimisoinnut:</strong> Kahdeksan avosointua, joissa on septimi.</li>
        <li><strong>Taso 5, barré- ja voimasoinnut:</strong> Siirrettäviä otteita 9. nauhaan asti ilman vapaita kieliä.</li>
      </ul>
      <p>Tasot 1 ja 2 ovat myös bassolle, sointutasot vain kitaralle.</p>

      <h3>Milloin ote kelpaa</h3>
      <ul class="article-steps-list">
        <li><strong>Vain sointusäveliä:</strong> Mukana ei ole vieraita säveliä eikä mitään puutu. Septimisoinnuista kvintti voi jäädä pois, kuten tavallisesta C7-otteesta.</li>
        <li><strong>Pohjasävel alimpana:</strong> Matalin sävel on pohjasävel.</li>
        <li><strong>Soitettavissa:</strong> Neljä sormea riittää. Otteen ei tarvitse olla tunnetuin, ja usein kolme kieltä riittää.</li>
        <li><strong>Hiljaiset kielet:</strong> X:llä merkitty ja koskematon kieli ovat sama asia, kumpikaan ei soi. X auttaa ajattelemaan, mutta se ei ole pakollinen. Soiva vapaa kieli merkitään nollalla.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Näppäimistöllä</h4>
        <p>Nuolinäppäimillä liikut otelaudalla, Enter tai välilyönti napauttaa kohtaa ja Delete tyhjentää kielen. Kun pikanäppäimet ovat käytössä, numeronäppäin asettaa kyseisen nauhan nykyiselle kielelle.</p>
      </div>
    `,
    pt: `
      <h3>Como funciona uma rodada</h3>
      <ul class="article-steps-list">
        <li><strong>1. Leia:</strong> o palco mostra o nome de uma nota ou de um acorde. O braço está disposto como na tablatura, com a corda aguda em cima.</li>
        <li><strong>2. Marque:</strong> toque na corda e na casa. Cada nota soa. Nos acordes, um segundo toque transforma a nota em <strong>X</strong>: essa corda não é tocada. O terceiro toque limpa o lugar. Toque em outra casa da mesma corda para mover o dedo.</li>
        <li><strong>3. Confira:</strong> notas contam na hora. Nos acordes, toque em <strong>Conferir</strong> quando a forma estiver pronta.</li>
        <li><strong>4. Erros:</strong> só o que não serve é marcado. <strong>Solução</strong> mostra então como o acorde deveria soar. <strong>Próximo</strong> mostra a resposta.</li>
      </ul>

      <h3>Os cinco níveis</h3>
      <ul class="article-steps-list">
        <li><strong>Nível 1, uma nota:</strong> notas naturais até a casa 4. Basta um lugar certo; depois, círculos mostram os outros.</li>
        <li><strong>Nível 2, todos os lugares:</strong> as doze notas em trechos até a casa 12. Aqui você procura todos os lugares em que a nota está.</li>
        <li><strong>Nível 3, acordes abertos:</strong> oito acordes com cordas soltas.</li>
        <li><strong>Nível 4, acordes de sétima:</strong> oito acordes abertos com sétima.</li>
        <li><strong>Nível 5, pestana e power chords:</strong> formas móveis até a casa 9, sem cordas soltas.</li>
      </ul>
      <p>Os níveis 1 e 2 também existem para baixo; os níveis de acordes são só para violão e guitarra.</p>

      <h3>Quando uma forma vale</h3>
      <ul class="article-steps-list">
        <li><strong>Só notas do acorde:</strong> nenhuma nota sobra e nenhuma falta. Em acordes de sétima, a quinta pode ficar de fora, como no C7 comum.</li>
        <li><strong>Fundamental embaixo:</strong> a nota mais grave é a fundamental.</li>
        <li><strong>Tocável:</strong> quatro dedos bastam. Não precisa ser a forma mais conhecida, e muitas vezes três cordas já são suficientes.</li>
        <li><strong>Cordas em silêncio:</strong> uma corda com X e uma corda sem marca valem o mesmo: nenhuma soa. O X ajuda a pensar, mas não é obrigatório. Uma corda solta que soa leva o 0.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Usar o teclado do computador</h4>
        <p>As setas movem você pelo braço, Enter ou espaço marca o lugar, e Delete limpa a corda. Com os atalhos de teclado ativos, uma tecla numérica marca a casa correspondente na corda atual.</p>
      </div>
    `,
    ja: `
      <h3>1回の流れ</h3>
      <ul class="article-steps-list">
        <li><strong>1. 読む：</strong>ステージに音名かコード名が表示されます。指板はタブ譜と同じ向きで、いちばん上が高い弦です。</li>
        <li><strong>2. 置く：</strong>弦とフレットをタップします。どの音も鳴ります。コードでは、2回目のタップで音が<strong>X</strong>（弾かない弦）に変わり、3回目で消えます。同じ弦の別のフレットをタップすると、指が移ります。</li>
        <li><strong>3. 確認する：</strong>単音はすぐに判定されます。コードは、形ができたら<strong>確認</strong>をタップします。</li>
        <li><strong>4. 間違えたとき：</strong>合わないところだけに印が付きます。<strong>正解</strong>で、コードの本来の響きを聴けます。<strong>次へ</strong>で答えが表示されます。</li>
      </ul>

      <h3>5つのレベル</h3>
      <ul class="article-steps-list">
        <li><strong>レベル1、1つの音：</strong>4フレットまでの幹音。正しい場所を1か所見つければ十分で、ほかの場所は輪で示されます。</li>
        <li><strong>レベル2、すべての場所：</strong>12フレットまでを区切って、12の音すべてを扱います。その音がある場所を、全部探しましょう。</li>
        <li><strong>レベル3、オープンコード：</strong>開放弦を使う8つのコード。</li>
        <li><strong>レベル4、七の和音：</strong>7thを加えた8つのオープンコード。</li>
        <li><strong>レベル5、バレーコードとパワーコード：</strong>9フレットまでの、開放弦を使わないずらせる形。</li>
      </ul>
      <p>レベル1と2はベースでも練習できます。コードのレベルはギターだけです。</p>

      <h3>正解になる形</h3>
      <ul class="article-steps-list">
        <li><strong>コードの音だけ：</strong>余分な音も、足りない音もないこと。七の和音では、よく使うC7のように、5度を省いてもかまいません。</li>
        <li><strong>根音がいちばん下：</strong>いちばん低い音が根音です。</li>
        <li><strong>弾ける形：</strong>指4本で押さえられること。いちばん有名な形でなくてもよく、弦が3本で足りることもよくあります。</li>
        <li><strong>鳴らさない弦：</strong>Xの付いた弦も、触れていない弦も扱いは同じで、どちらも鳴りません。Xは考えを整理するためのもので、必須ではありません。鳴らす開放弦には0を付けます。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>キーボードで操作する</h4>
        <p>矢印キーで指板の上を移動し、Enterかスペースでその場所をタップ、Deleteでその弦を消します。キーボードショートカットをオンにすると、数字キーで今の弦のそのフレットに置けます。</p>
      </div>
    `,
    ko: `
      <h3>한 번의 연습은 이렇게 진행돼요</h3>
      <ul class="article-steps-list">
        <li><strong>1. 읽기:</strong> 화면에 음이나 코드 이름이 나와요. 지판은 타브처럼 높은 줄이 위에 있어요.</li>
        <li><strong>2. 놓기:</strong> 줄과 프렛을 누르세요. 누를 때마다 음이 울려요. 코드에서는 한 번 더 누르면 <strong>X</strong>가 돼요. 그 줄은 치지 않는다는 뜻이에요. 세 번째 누르면 다시 비워져요. 같은 줄의 다른 프렛을 누르면 손가락이 옮겨 가요.</li>
        <li><strong>3. 채점:</strong> 음 하나는 바로 채점해요. 코드는 다 놓은 다음 <strong>확인</strong>을 누르세요.</li>
        <li><strong>4. 틀렸을 때:</strong> 맞지 않는 곳만 표시해요. <strong>문제</strong>를 누르면 코드가 어떻게 울려야 하는지 들을 수 있어요. <strong>다음</strong>을 누르면 정답이 나와요.</li>
      </ul>

      <h3>다섯 가지 레벨</h3>
      <ul class="article-steps-list">
        <li><strong>레벨 1, 음 하나:</strong> 4프렛까지의 ♯이나 ♭이 없는 음이에요. 맞는 자리 하나면 되고, 나머지 자리는 나중에 동그라미로 보여 줘요.</li>
        <li><strong>레벨 2, 모든 자리:</strong> 12프렛까지 나눈 구간에서 열두 음 모두가 나와요. 그 음이 있는 자리를 모두 찾아요.</li>
        <li><strong>레벨 3, 오픈 코드:</strong> 개방현이 있는 코드 여덟 개.</li>
        <li><strong>레벨 4, 7 코드:</strong> 7음이 있는 오픈 코드 여덟 개.</li>
        <li><strong>레벨 5, 바레와 파워 코드:</strong> 9프렛까지 옮길 수 있는 폼, 개방현 없음.</li>
      </ul>
      <p>레벨 1과 2는 베이스에도 있고, 코드 레벨은 기타에만 있어요.</p>

      <h3>이런 폼이면 정답이에요</h3>
      <ul class="article-steps-list">
        <li><strong>코드톤만:</strong> 다른 음이 섞이지 않고 빠진 음도 없어요. 7 코드에서는 흔히 쓰는 C7처럼 5음이 없어도 돼요.</li>
        <li><strong>근음이 맨 아래:</strong> 가장 낮은 음이 근음이에요.</li>
        <li><strong>연주할 수 있게:</strong> 손가락 네 개로 충분해요. 가장 유명한 폼이 아니어도 되고, 줄 세 개로 충분할 때도 많아요.</li>
        <li><strong>치지 않는 줄:</strong> X가 있는 줄과 건드리지 않은 줄은 똑같이 봐요. 둘 다 울리지 않아요. X는 생각을 정리하는 데 도움이 될 뿐 꼭 넣지 않아도 돼요. 함께 울리는 개방현에는 0을 놓아요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>키보드로</h4>
        <p>화살표 키로 지판 위를 움직이고, Enter나 스페이스 바로 칸을 누르고, Del로 줄을 비워요. 키보드 단축키가 켜져 있으면 숫자를 눌러 지금 줄의 프렛을 바로 놓을 수 있어요.</p>
      </div>
    `,
    hu: `
      <h3>Így zajlik egy kör</h3>
      <ul class="article-steps-list">
        <li><strong>1. Olvasd el:</strong> a feladatmező megnevez egy hangot vagy akkordot. A fogólap úgy fekszik, mint a tabban, a magas húr felül van.</li>
        <li><strong>2. Helyezd el:</strong> koppints a húrra és a bundra. Minden hang megszólal. Akkordoknál a második koppintás <strong>X</strong>-et csinál a hangból: ezt a húrt nem játszod. A harmadik koppintás újra kiüríti a mezőt. Ha ugyanazon a húron másik bundra koppintasz, az ujj oda kerül.</li>
        <li><strong>3. Értékelés:</strong> az egyes hangok azonnal számítanak. Akkordoknál akkor koppints az <strong>Ellenőrzés</strong> gombra, amikor kész a fogásod.</li>
        <li><strong>4. Hiba:</strong> csak azt jelöljük meg, ami nem illik. A <strong>Keresett</strong> gombbal meghallgatod, hogyan kell szólnia az akkordnak. A <strong>Tovább</strong> gombbal felfeded a megoldást.</li>
      </ul>

      <h3>Az öt szint</h3>
      <ul class="article-steps-list">
        <li><strong>1. szint, egy hang:</strong> törzshangok a 4. bundig. Egy helyes hely elég, a gyűrűk utána megmutatják a többit.</li>
        <li><strong>2. szint, minden hely:</strong> mind a tizenkét hang, részletekben a 12. bundig. Itt minden helyet megkeresel, ahol a hang megtalálható.</li>
        <li><strong>3. szint, nyitott fogások:</strong> nyolc akkord üres húrokkal.</li>
        <li><strong>4. szint, szeptimakkordok:</strong> nyolc nyitott fogás szeptimmel.</li>
        <li><strong>5. szint, barré és power chordok:</strong> eltolható formák a 9. bundig, üres húrok nélkül.</li>
      </ul>
      <p>Az 1. és a 2. szint basszusgitárra is elérhető, az akkordszintek csak gitárra.</p>

      <h3>Mikor számít helyesnek egy fogás</h3>
      <ul class="article-steps-list">
        <li><strong>Csak akkordhangok:</strong> egyetlen hang sem tartozik máshová, és egy sem hiányzik. Szeptimakkordoknál a kvint hiányozhat, mint a szokásos C7-ben.</li>
        <li><strong>Alaphang alul:</strong> a legmélyebb hang az alaphang.</li>
        <li><strong>Eljátszható:</strong> négy ujj elegendő hozzá. Nem kell a legismertebb fogásnak lennie, és gyakran három húr is elég.</li>
        <li><strong>Néma húrok:</strong> az X-szel jelölt és az érintetlen húr egyformán számít, egyik sem szól. Az X segít a gondolkodásban, de nem kötelező. A megszólaló üres húron 0 áll.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Billentyűzettel</h4>
        <p>A nyílbillentyűkkel mozogsz a fogólapon, az Enter vagy a szóköz a mezőre koppint, a Delete kiüríti a húrt. Ha be vannak kapcsolva a gyorsbillentyűk, egy számjegy közvetlenül beállítja a bundot az aktuális húron.</p>
      </div>
    `
  })
});
