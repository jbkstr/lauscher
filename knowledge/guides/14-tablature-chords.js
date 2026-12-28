// Lauscher • Wissen – guides/14-tablature-chords
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-chords", {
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
    "de": "So funktioniert „Akkorde im Tab“",
    "en": "How “Chords in tabs” works",
    "fr": "Comment fonctionne « Accords en tablature »",
    "es": "Cómo funciona «Acordes en tablatura»",
    "it": "Come funziona «Accordi in tablatura»",
    "nl": "Zo werkt “Akkoorden in tab”",
    "da": "Sådan fungerer »Akkorder i tab«",
    "no": "Slik fungerer «Akkorder i tab»",
    "pl": "Jak działają „Akordy w tabulaturze”",
    "cs": "Jak fungují „Akordy v tabulatuře“",
    "tr": "“Tabda akorlar” nasıl işler?",
    "uk": "Як працюють «Акорди в табулатурі»",
    "ur": "«ٹیب میں کورڈز» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «التآلفات في التابلاتشر»",
    sv: "Så fungerar ”Ackord i tabb”",
    el: "Πώς λειτουργούν οι «Συγχορδίες στην ταμπλατούρα»",
    fi: "Näin ”Soinnut tabulatuurina” toimii",
    pt: "Como funciona “Acordes na tablatura”",
    ja: "「タブ譜のコード」の仕組み",
    ko: "‘타브 속 코드’는 이렇게 해요",
    hu: "Így működnek az „Akkordok a tabban”"
  }),
  lead: text({
    "de": "Ein Akkord steht im Tab als Zahlenbild. Hier lernst du, dieses Bild auf einen Blick zu erkennen, statt jede Zahl einzeln zu lesen.",
    "en": "In a tab, a chord is a pattern of numbers. Here you learn to recognize that pattern at a glance instead of reading every number.",
    "fr": "Dans une tablature, un accord forme un dessin de chiffres. Ici, tu apprends à le reconnaître d’un coup d’œil, sans lire chaque chiffre un par un.",
    "es": "En una tablatura, un acorde forma un dibujo de números. Aquí aprendes a reconocerlo de un vistazo, sin leer cada número por separado.",
    "it": "In una tablatura un accordo forma un disegno di numeri. Qui impari a riconoscerlo a colpo d’occhio, senza leggere ogni numero da solo.",
    "nl": "In een tab staat een akkoord als een cijferpatroon. Hier leer je dit patroon in één oogopslag te herkennen, in plaats van elk cijfer apart te lezen.",
    "da": "En akkord står i tabulaturen som et talbillede. Her lærer du at genkende dette billede med ét blik i stedet for at læse hvert tal for sig.",
    "no": "En akkord står i taben som et tallbilde. Her lærer du å kjenne igjen dette bildet med ett blikk i stedet for å lese hvert tall for seg.",
    "pl": "W tabulaturze akord tworzy układ liczb. Tutaj nauczysz się rozpoznawać go od razu, bez czytania każdej liczby z osobna.",
    "cs": "Akord vypadá v tabulatuře jako obrázek z čísel. Tady se naučíš tento obrázek poznat jedním pohledem, místo čtení čísla po čísle.",
    "tr": "Tabda bir akor, sayılardan oluşan bir şekildir. Burada her sayıyı tek tek okumak yerine bu şekli bir bakışta tanımayı öğrenirsin.",
    "uk": "У табулатурі акорд утворює малюнок із цифр. Тут ти вчишся впізнавати його з першого погляду, а не читати кожну цифру окремо.",
    "ur": "ٹیب میں کورڈ اعداد کی ایک شکل بناتا ہے۔ یہاں آپ ہر عدد الگ پڑھنے کے بجائے اس شکل کو ایک نظر میں پہچاننا سیکھتے ہیں۔",
    "ar": "في التابلاتشر يرسم التآلف شكلًا من الأرقام. هنا تتعلّم التعرّف على هذا الشكل بنظرة واحدة، بدل قراءة كل رقم وحده.",
    sv: "I en tabb är ett ackord ett mönster av siffror. Här lär du dig känna igen mönstret med en enda blick i stället för att läsa varje siffra.",
    el: "Στην ταμπλατούρα μια συγχορδία είναι μια εικόνα από αριθμούς. Εδώ μαθαίνεις να την αναγνωρίζεις με μια ματιά, χωρίς να διαβάζεις κάθε αριθμό.",
    fi: "Tabulatuurissa sointu on lukujen kuvio. Täällä opit tunnistamaan sen yhdellä silmäyksellä etkä lue jokaista lukua erikseen.",
    pt: "Na tablatura, um acorde é um desenho de números. Aqui você aprende a reconhecer esse desenho de relance, em vez de ler número por número.",
    ja: "タブ譜では、コードは数字の並びです。数字を1つずつ読むのではなく、並びを一目で見分けられるようになりましょう。",
    ko: "코드는 타브에서 숫자로 된 그림이에요. 숫자를 하나씩 읽지 않고 그림을 한눈에 알아보는 법을 배워요.",
    hu: "A tabban az akkord egy számkép. Itt megtanulod, hogy ezt a képet egyetlen pillantással felismerd, ne számonként olvasd."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Ansehen:</strong> Zahlen übereinander schlägst du zusammen an, Zahlen nebeneinander nacheinander. Auf einer Linie ohne Zahl klingt die Saite nicht mit.</li>
        <li><strong>2. Anhören, wenn du magst:</strong> <strong>Akkord anhören</strong> spielt den Griff. So hörst du auch, ob er nach Dur oder Moll klingt.</li>
        <li><strong>3. Antworten:</strong> Tippe auf den passenden Namen. Danach nennt die Bühne die Töne des Griffs.</li>
        <li><strong>4. Fehler:</strong> Die Bühne sagt dir, woran du deinen gewählten Akkord erkennen würdest. Mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> vergleichst du beide im Klang.</li>
      </ul>

      <h3>Die vier Stufen</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1, offene Griffe:</strong> Acht Griffe mit leeren Saiten, zuerst zusammen, dann Ton für Ton.</li>
        <li><strong>Stufe 2, Septakkorde:</strong> Acht offene Griffe mit Septime. Sie bringt Spannung in den Klang.</li>
        <li><strong>Stufe 3, zerlegt:</strong> Griffe aus Stufe 1 und 2 als Zupfmuster. Setze die Zahlen im Kopf wieder zu einem Griff zusammen.</li>
        <li><strong>Stufe 4, Barré und Powerchords:</strong> Hier kannst du die Form verschieben, der Name wandert mit. Ein Powerchord hat nur Grundton und Quinte, deshalb ist er weder Dur noch Moll.</li>
      </ul>

      <h3>Darauf kannst du achten</h3>
      <ul class="article-steps-list">
        <li><strong>Die unterste Zahl:</strong> Bei allen Griffen in dieser Übung ist der tiefste Ton der Grundton.</li>
        <li><strong>Gleiche Zahlen, andere Saiten:</strong> E-Dur und a-Moll haben fast dasselbe Zahlenbild. Bei a-Moll liegt es eine Linie höher.</li>
        <li><strong>Dur oder Moll:</strong> Der Unterschied ist eine einzige Zahl, einen Bund auseinander.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ein Akkord, viele Griffe</h4>
        <p>Jeden Akkord kann man an mehreren Stellen greifen. In den Stufen 1 bis 3 siehst du immer den gleichen Griff, in Stufe 4 manche Akkorde an zwei Stellen. Weitere findest du im Griffbrett unter „Werkzeuge“.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Look:</strong> You strum stacked numbers together and pick numbers side by side one after another. A line without a number means that string stays silent.</li>
        <li><strong>2. Listen if you like:</strong> <strong>Hear Chord</strong> plays the chord. That way you can also hear whether it sounds major or minor.</li>
        <li><strong>3. Answer:</strong> Tap the matching name. The stage then tells you the notes in the chord.</li>
        <li><strong>4. Mistakes:</strong> The stage tells you how to spot the chord you picked. Use <strong>Your pick</strong> and <strong>Target</strong> to compare how they sound.</li>
      </ul>

      <h3>The four levels</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1, open chords:</strong> Eight chords with open strings, first together, then note by note.</li>
        <li><strong>Level 2, seventh chords:</strong> Eight open chords with a seventh, which adds tension to the sound.</li>
        <li><strong>Level 3, broken chords:</strong> Chords from levels 1 and 2 as picking patterns. Put the numbers back together into one chord in your mind.</li>
        <li><strong>Level 4, barre and power chords:</strong> You can move these shapes, and the name moves with them. A power chord has only the root and the fifth, so it is neither major nor minor.</li>
      </ul>

      <h3>What to look for</h3>
      <ul class="article-steps-list">
        <li><strong>The lowest number:</strong> In every chord in this exercise, the lowest note is the root.</li>
        <li><strong>Same numbers, different strings:</strong> E major and A minor have almost the same pattern. For A minor it sits one line higher.</li>
        <li><strong>Major or minor:</strong> The difference is a single number, one fret apart.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>One chord, many shapes</h4>
        <p>You can play every chord in several places. In levels 1 to 3 you always see the same shape, in level 4 some chords appear in two places. You will find more on the fretboard under “Tools”.</p>
      </div>
    `,
    fr: `
      <h3>Déroulement d’une série</h3>
      <ul class="article-steps-list">
        <li><strong>1. Regarde :</strong> Des chiffres superposés se jouent ensemble, des chiffres côte à côte l’un après l’autre. Sur une ligne sans chiffre, la corde ne sonne pas.</li>
        <li><strong>2. Écoute si tu veux :</strong> <strong>Écouter l’accord</strong> joue l’accord. Tu entends ainsi s’il sonne majeur ou mineur.</li>
        <li><strong>3. Réponds :</strong> Touche le bon nom. La scène indique ensuite les notes de l’accord.</li>
        <li><strong>4. Erreurs :</strong> La scène te dit à quoi tu reconnaîtrais l’accord que tu as choisi. Avec <strong>Ton choix</strong> et <strong>Recherché</strong>, tu compares les deux à l’oreille.</li>
      </ul>

      <h3>Les quatre niveaux</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1, accords ouverts :</strong> Huit accords avec des cordes à vide, d’abord ensemble, puis note par note.</li>
        <li><strong>Niveau 2, accords de septième :</strong> Huit accords ouverts avec une septième, qui met de la tension dans le son.</li>
        <li><strong>Niveau 3, arpégés :</strong> Les accords des niveaux 1 et 2 en arpèges. Rassemble les chiffres en un seul accord dans ta tête.</li>
        <li><strong>Niveau 4, barrés et power chords :</strong> Ces formes se déplacent, et le nom change avec elles. Un power chord n’a que la fondamentale et la quinte, il n’est donc ni majeur ni mineur.</li>
      </ul>

      <h3>À quoi faire attention</h3>
      <ul class="article-steps-list">
        <li><strong>Le chiffre le plus bas :</strong> Dans tous les accords de cet exercice, la note la plus grave est la fondamentale.</li>
        <li><strong>Mêmes chiffres, autres cordes :</strong> E et Am ont presque le même dessin. Pour Am, il est une ligne plus haut.</li>
        <li><strong>Majeur ou mineur :</strong> La différence tient à un seul chiffre, à une case d’écart.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Un accord, plusieurs positions</h4>
        <p>Chaque accord peut se jouer à plusieurs endroits du manche. Aux niveaux 1 à 3, tu vois toujours la même position ; au niveau 4, certains accords apparaissent à deux endroits. Tu en trouveras d’autres sur le manche, dans « Outils ».</p>
      </div>
    `,
    es: `
      <h3>Cómo es una ronda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Mira:</strong> Los números uno sobre otro se tocan juntos; los que están uno al lado del otro, uno tras otro. En una línea sin número, la cuerda no suena.</li>
        <li><strong>2. Escucha si quieres:</strong> <strong>Escuchar el acorde</strong> toca el acorde. Así también oyes si suena mayor o menor.</li>
        <li><strong>3. Responde:</strong> Toca el nombre correcto. Después, el escenario muestra las notas del acorde.</li>
        <li><strong>4. Errores:</strong> El escenario te dice cómo reconocerías el acorde que elegiste. Con <strong>Tu elección</strong> y <strong>Buscada</strong> comparas cómo suenan los dos.</li>
      </ul>

      <h3>Los cuatro niveles</h3>
      <ul class="article-steps-list">
        <li><strong>Nivel 1, acordes abiertos:</strong> Ocho acordes con cuerdas al aire, primero juntos y luego nota a nota.</li>
        <li><strong>Nivel 2, acordes de séptima:</strong> Ocho acordes abiertos con séptima, que da tensión al sonido.</li>
        <li><strong>Nivel 3, arpegiados:</strong> Acordes de los niveles 1 y 2 en arpegio. Vuelve a juntar los números en un solo acorde mentalmente.</li>
        <li><strong>Nivel 4, cejilla y power chords:</strong> Estas formas se pueden mover y el nombre cambia con ellas. Un power chord solo tiene fundamental y quinta, por eso no es mayor ni menor.</li>
      </ul>

      <h3>En qué fijarte</h3>
      <ul class="article-steps-list">
        <li><strong>El número más bajo:</strong> En todos los acordes de este ejercicio, la nota más grave es la fundamental.</li>
        <li><strong>Mismos números, otras cuerdas:</strong> E y Am tienen casi el mismo dibujo. En Am está una línea más arriba.</li>
        <li><strong>Mayor o menor:</strong> La diferencia es un solo número, a un traste de distancia.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Un acorde, muchas posiciones</h4>
        <p>Cada acorde se puede tocar en varios sitios. En los niveles 1 a 3 ves siempre la misma posición; en el nivel 4, algunos acordes aparecen en dos sitios. Encontrarás más en el mástil, en «Herramientas».</p>
      </div>
    `,
    it: `
      <h3>Come si svolge un turno</h3>
      <ul class="article-steps-list">
        <li><strong>1. Guarda:</strong> I numeri uno sopra l’altro si suonano insieme, quelli uno accanto all’altro in successione. Su una linea senza numero la corda non suona.</li>
        <li><strong>2. Ascolta, se vuoi:</strong> <strong>Ascolta l’accordo</strong> suona l’accordo. Così senti anche se è maggiore o minore.</li>
        <li><strong>3. Rispondi:</strong> Tocca il nome giusto. Poi il palco mostra le note dell’accordo.</li>
        <li><strong>4. Errori:</strong> Il palco ti dice da cosa riconosceresti l’accordo che hai scelto. Con <strong>La tua scelta</strong> e <strong>Cercato</strong> confronti il suono dei due.</li>
      </ul>

      <h3>I quattro livelli</h3>
      <ul class="article-steps-list">
        <li><strong>Livello 1, accordi aperti:</strong> Otto accordi con corde a vuoto, prima insieme, poi nota per nota.</li>
        <li><strong>Livello 2, accordi di settima:</strong> Otto accordi aperti con la settima, che porta tensione nel suono.</li>
        <li><strong>Livello 3, arpeggiati:</strong> Accordi dei livelli 1 e 2 come arpeggi. Ricomponi mentalmente i numeri in un solo accordo.</li>
        <li><strong>Livello 4, barré e power chord:</strong> Queste forme si possono spostare e il nome cambia con loro. Un power chord ha solo fondamentale e quinta, quindi non è né maggiore né minore.</li>
      </ul>

      <h3>A cosa fare attenzione</h3>
      <ul class="article-steps-list">
        <li><strong>Il numero più in basso:</strong> In tutti gli accordi di questo esercizio la nota più grave è la fondamentale.</li>
        <li><strong>Stessi numeri, altre corde:</strong> E e Am hanno quasi lo stesso disegno. In Am sta una linea più in alto.</li>
        <li><strong>Maggiore o minore:</strong> La differenza è un solo numero, a un tasto di distanza.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Un accordo, tante posizioni</h4>
        <p>Ogni accordo si può suonare in più punti. Nei livelli da 1 a 3 vedi sempre la stessa posizione, nel livello 4 alcuni accordi compaiono in due punti. Ne trovi altre sulla tastiera, in «Strumenti».</p>
      </div>
    `,
    nl: `
      <h3>Zo verloopt een ronde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Bekijken:</strong> Cijfers boven elkaar sla je tegelijk aan, cijfers naast elkaar één voor één. Op een lijn zonder cijfer klinkt die snaar niet mee.</li>
        <li><strong>2. Luisteren als je wilt:</strong> <strong>Akkoord beluisteren</strong> speelt de greep. Zo hoor je ook of het majeur of mineur klinkt.</li>
        <li><strong>3. Antwoorden:</strong> Tik op de bijpassende naam. Daarna noemt het podium de tonen van het akkoord.</li>
        <li><strong>4. Fouten:</strong> Het podium vertelt je waaraan je het gekozen akkoord kunt herkennen. Met <strong>Jouw keuze</strong> en <strong>Gezocht</strong> vergelijk je hoe ze klinken.</li>
      </ul>

      <h3>De vier niveaus</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1, open akkoorden:</strong> Acht grepen met losse snaren, eerst samen, daarna toon voor toon.</li>
        <li><strong>Niveau 2, septiemakkoorden:</strong> Acht open grepen met een septiem. Die brengt spanning in de klank.</li>
        <li><strong>Niveau 3, gebroken akkoorden:</strong> Akkoorden uit niveau 1 en 2 als tokkelpatroon. Voeg de cijfers in gedachten weer samen tot één akkoord.</li>
        <li><strong>Niveau 4, barré- en powerchords:</strong> Deze vormen kun je verschuiven en de naam schuift mee. Een powerchord heeft alleen de grondtoon en de kwint, en is dus noch majeur noch mineur.</li>
      </ul>

      <h3>Waar je op kunt letten</h3>
      <ul class="article-steps-list">
        <li><strong>Het laagste cijfer:</strong> Bij alle akkoorden in deze oefening is de laagste toon de grondtoon.</li>
        <li><strong>Dezelfde cijfers, andere snaren:</strong> E majeur en A mineur hebben bijna hetzelfde cijferpatroon. Bij A mineur staat het een lijn hoger.</li>
        <li><strong>Majeur of mineur:</strong> Het verschil is één enkel cijfer, één fret verderop.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Eén akkoord, veel grepen</h4>
        <p>Elk akkoord kun je op meerdere plekken pakken. In niveau 1 tot en met 3 zie je steeds dezelfde greep, in niveau 4 komen sommige akkoorden op twee plekken voor. Meer vind je op de toets onder “Hulpmiddelen”.</p>
      </div>
    `,
    da: `
      <h3>Sådan går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Se på:</strong> Tal oven på hinanden slår du an samtidig, tal ved siden af hinanden efter tur. På en linje uden tal klinger ikke strengen med.</li>
        <li><strong>2. Lytte, hvis du vil:</strong> <strong>Hør akkord</strong> spiller grebet. Sådan hører du også om den klinger som dur eller mol.</li>
        <li><strong>3. Svare:</strong> Tryk på navnet som passer. Bagefter angiver scenen tonerne i grebet.</li>
        <li><strong>4. Fejl:</strong> Scenen fortæller dig hvordan du ville kendt igen akkorden du valgte. Med <strong>Dit valg</strong> og <strong>Facit</strong> sammenligner du klangen af begge.</li>
      </ul>

      <h3>De fire niveauer</h3>
      <ul class="article-steps-list">
        <li><strong>Niveau 1, åbne greb:</strong> Otte greb med løse strenge, først sammen, så tone for tone.</li>
        <li><strong>Niveau 2, septimakkorder:</strong> Otte åbne greb med septim. Den bringer spænding ind i klangen.</li>
        <li><strong>Niveau 3, brudt:</strong> Greb fra niveau 1 og 2 som plukkemønstre. Sæt tallene sammen igen til ét greb i hovedet.</li>
        <li><strong>Niveau 4, barré og powerchords:</strong> Her kan du flytte formen, og navnet følger med. En powerchord har kun grundtone og kvint, derfor er den hverken dur eller mol.</li>
      </ul>

      <h3>Dette kan du se efter</h3>
      <ul class="article-steps-list">
        <li><strong>Det nederste tal:</strong> I alle greb i denne øvelse er den dybeste tone grundtone.</li>
        <li><strong>Samme tal, andre strenge:</strong> e-dur og a-mol har næsten samme talbillede. For a-mol ligger det én linje højere.</li>
        <li><strong>Dur eller mol:</strong> Forskellen er ét eneste tal, ét bånd fra hinanden.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Én akkord, mange greb</h4>
        <p>Enhver akkord kan tages flere steder. I niveau 1 til 3 ser du altid det samme greb, i niveau 4 nogle akkorder på to steder. Flere finder du i gribebrættet under »Værktøjer«.</p>
      </div>
    `,
    no: `
      <h3>Slik går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Se på:</strong> Tall oppå hverandre slår du an samtidig, tall ved siden av hverandre etter tur. På en linje uten tall klinger ikke strengen med.</li>
        <li><strong>2. Lytte, hvis du vil:</strong> <strong>Hør akkord</strong> spiller grepet. Slik hører du også om den klinger som dur eller moll.</li>
        <li><strong>3. Svare:</strong> Trykk på navnet som passer. Etterpå oppgir scenen tonene i grepet.</li>
        <li><strong>4. Feil:</strong> Scenen forteller deg hvordan du ville kjent igjen akkorden du valgte. Med <strong>Ditt valg</strong> og <strong>Fasit</strong> sammenligner du klangen av begge.</li>
      </ul>

      <h3>De fire nivåene</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1, åpne grep:</strong> Åtte grep med åpne strenger, først sammen, så tone for tone.</li>
        <li><strong>Nivå 2, septimakkorder:</strong> Åtte åpne grep med septim. Den bringer spenning inn i klangen.</li>
        <li><strong>Nivå 3, brutt:</strong> Grep fra nivå 1 og 2 som plukkemønstre. Sett tallene sammen igjen til ett grep i hodet.</li>
        <li><strong>Nivå 4, barré og powerchords:</strong> Her kan du flytte formen, og navnet følger med. En powerchord har bare grunntone og kvint, derfor er den verken dur eller moll.</li>
      </ul>

      <h3>Dette kan du se etter</h3>
      <ul class="article-steps-list">
        <li><strong>Det nederste tallet:</strong> I alle grep i denne øvelsen er den dypeste tonen grunntonen.</li>
        <li><strong>Samme tall, andre strenger:</strong> E-dur og a-moll har nesten samme tallbilde. For a-moll ligger det én linje høyere.</li>
        <li><strong>Dur eller moll:</strong> Forskjellen er ett eneste tall, ett bånd fra hverandre.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Én akkord, mange grep</h4>
        <p>Enhver akkord kan tas flere steder. I nivå 1 til 3 ser du alltid det samme grepet, i nivå 4 noen akkorder på to steder. Flere finner du i gripebrettet under «Verktøy».</p>
      </div>
    `,
    pl: `
      <h3>Jak przebiega runda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Popatrz:</strong> Liczby jedna nad drugą grasz razem, liczby obok siebie po kolei. Na linii bez liczby struna nie brzmi.</li>
        <li><strong>2. Posłuchaj, jeśli chcesz:</strong> <strong>Posłuchaj akordu</strong> odtwarza chwyt. Usłyszysz też, czy brzmi durowo, czy mollowo.</li>
        <li><strong>3. Odpowiedz:</strong> Dotknij pasującej nazwy. Potem scena pokaże dźwięki akordu.</li>
        <li><strong>4. Błędy:</strong> Scena powie ci, po czym można poznać wybrany przez ciebie akord. Przyciski <strong>Twój wybór</strong> i <strong>Szukane</strong> pozwalają porównać brzmienie obu.</li>
      </ul>

      <h3>Cztery poziomy</h3>
      <ul class="article-steps-list">
        <li><strong>Poziom 1, otwarte chwyty:</strong> Osiem chwytów z pustymi strunami, najpierw razem, potem dźwięk po dźwięku.</li>
        <li><strong>Poziom 2, akordy septymowe:</strong> Osiem otwartych chwytów z septymą, która wnosi do brzmienia napięcie.</li>
        <li><strong>Poziom 3, rozłożone:</strong> Chwyty z poziomów 1 i 2 grane arpeggio. Złóż w myślach liczby z powrotem w jeden chwyt.</li>
        <li><strong>Poziom 4, barré i powerchordy:</strong> Te układy można przesuwać, a nazwa zmienia się razem z nimi. Powerchord ma tylko dźwięk podstawowy i kwintę, dlatego nie jest ani durowy, ani mollowy.</li>
      </ul>

      <h3>Na co zwrócić uwagę</h3>
      <ul class="article-steps-list">
        <li><strong>Najniższa liczba:</strong> We wszystkich chwytach w tym ćwiczeniu najniższy dźwięk to dźwięk podstawowy.</li>
        <li><strong>Te same liczby, inne struny:</strong> E i Am mają prawie taki sam układ liczb. W Am leży on o linię wyżej.</li>
        <li><strong>Dur czy moll:</strong> Różnica to jedna liczba, o jeden próg.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Jeden akord, wiele chwytów</h4>
        <p>Każdy akord można zagrać w kilku miejscach. Na poziomach 1–3 widzisz zawsze ten sam chwyt, a na poziomie 4 niektóre akordy pojawiają się w dwóch miejscach. Więcej znajdziesz na gryfie w sekcji „Narzędzia”.</p>
      </div>
    `,
    cs: `
      <h3>Jak probíhá kolo</h3>
      <ul class="article-steps-list">
        <li><strong>1. Podívej se:</strong> Čísla nad sebou zahraješ společně, čísla vedle sebe po sobě. Na lince bez čísla struna nezní.</li>
        <li><strong>2. Jestli chceš, poslechni si to:</strong> <strong>Poslechnout akord</strong> zahraje hmat. Uslyšíš tak i to, jestli zní durově, nebo mollově.</li>
        <li><strong>3. Odpověz:</strong> Klepni na správný název. Potom se na obrazovce ukážou tóny hmatu.</li>
        <li><strong>4. Chyba:</strong> Obrazovka ti řekne, podle čeho poznáš akord, který byl zvolen. Přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> porovnáš zvuk obou.</li>
      </ul>

      <h3>Čtyři úrovně</h3>
      <ul class="article-steps-list">
        <li><strong>Úroveň 1, otevřené hmaty:</strong> Osm hmatů s prázdnými strunami, nejdřív společně, potom tón po tónu.</li>
        <li><strong>Úroveň 2, septakordy:</strong> Osm otevřených hmatů se septimou. Ta dodá zvuku napětí.</li>
        <li><strong>Úroveň 3, rozloženě:</strong> Hmaty z úrovní 1 a 2 jako vybrnkávání. Slož si čísla v hlavě zase do hmatu.</li>
        <li><strong>Úroveň 4, barré a power chordy:</strong> Tady můžeš tvar posouvat a název se posouvá s ním. Power chord má jen základní tón a kvintu, proto není ani dur, ani moll.</li>
      </ul>

      <h3>Čeho si můžeš všímat</h3>
      <ul class="article-steps-list">
        <li><strong>Nejspodnější číslo:</strong> U všech hmatů v tomto cvičení je nejhlubší tón základním tónem.</li>
        <li><strong>Stejná čísla, jiné struny:</strong> E dur a a moll mají skoro stejný číselný obrázek. U a moll leží o linku výš.</li>
        <li><strong>Dur, nebo moll:</strong> Rozdíl je jediné číslo, posunuté o jeden pražec.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Jeden akord, mnoho hmatů</h4>
        <p>Každý akord se dá zahrát na několika místech. Na úrovních 1 až 3 vidíš vždy stejný hmat, na úrovni 4 některé akordy na dvou místech. Další najdeš na hmatníku v části „Nástroje“.</p>
      </div>
    `,
    tr: `
      <h3>Bir tur nasıl ilerler?</h3>
      <ul class="article-steps-list">
        <li><strong>1. Bak:</strong> Üst üste duran sayıları birlikte, yan yana duranları sırayla çalarsın. Sayısı olmayan çizgide tel ses vermez.</li>
        <li><strong>2. İstersen dinle:</strong> <strong>Akoru dinle</strong> akoru çalar. Böylece majör mü minör mü olduğunu da duyarsın.</li>
        <li><strong>3. Yanıtla:</strong> Uyan ada dokun. Ardından sahne akorun seslerini gösterir.</li>
        <li><strong>4. Hatalar:</strong> Sahne, seçtiğin akoru neyinden tanıyacağını söyler. <strong>Seçimin</strong> ve <strong>Aranan</strong> ile ikisini dinleyip karşılaştırırsın.</li>
      </ul>

      <h3>Dört seviye</h3>
      <ul class="article-steps-list">
        <li><strong>Seviye 1, açık akorlar:</strong> Boş telli sekiz akor, önce birlikte, sonra ses ses.</li>
        <li><strong>Seviye 2, yedili akorlar:</strong> Yedilisi olan sekiz açık akor. Yedili, tınıya gerilim katar.</li>
        <li><strong>Seviye 3, kırık akorlar:</strong> Seviye 1 ve 2’deki akorlar arpej olarak. Sayıları zihninde yeniden tek bir akorda birleştir.</li>
        <li><strong>Seviye 4, bare ve power akorlar:</strong> Bu şekilleri kaydırabilirsin, adı da onlarla birlikte değişir. Power akorda yalnızca kök ses ve beşli vardır, bu yüzden ne majör ne minördür.</li>
      </ul>

      <h3>Nelere dikkat etmelisin?</h3>
      <ul class="article-steps-list">
        <li><strong>En alttaki sayı:</strong> Bu alıştırmadaki bütün akorlarda en pes ses kök sestir.</li>
        <li><strong>Aynı sayılar, farklı teller:</strong> E ile Am neredeyse aynı şekle sahiptir. Am’de şekil bir çizgi yukarıdadır.</li>
        <li><strong>Majör mü minör mü:</strong> Fark tek bir sayıdır, bir perde kadar.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Bir akor, birçok basış</h4>
        <p>Her akor birden fazla yerde çalınabilir. 1–3. seviyelerde hep aynı basışı görürsün, 4. seviyede bazı akorlar iki yerde çıkar. Daha fazlasını “Araçlar” altındaki gitar klavyesinde bulursun.</p>
      </div>
    `,
    uk: `
      <h3>Як проходить раунд</h3>
      <ul class="article-steps-list">
        <li><strong>1. Дивись:</strong> Цифри одна над одною грають разом, цифри поруч грають по черзі. На лінії без цифри струна не звучить.</li>
        <li><strong>2. Слухай, якщо хочеш:</strong> <strong>Послухати акорд</strong> програє акорд. Так ти почуєш і те, мажорний він чи мінорний.</li>
        <li><strong>3. Відповідай:</strong> Торкнися правильної назви. Після цього сцена покаже звуки акорду.</li>
        <li><strong>4. Помилки:</strong> Сцена підкаже, за чим можна впізнати обраний тобою акорд. Кнопки <strong>Твій вибір</strong> і <strong>Шукаємо</strong> дають порівняти їхнє звучання.</li>
      </ul>

      <h3>Чотири рівні</h3>
      <ul class="article-steps-list">
        <li><strong>Рівень 1, відкриті акорди:</strong> Вісім акордів із відкритими струнами, спершу разом, потім звук за звуком.</li>
        <li><strong>Рівень 2, септакорди:</strong> Вісім відкритих акордів із септимою, яка додає звучанню напруги.</li>
        <li><strong>Рівень 3, перебором:</strong> Акорди з рівнів 1 і 2 перебором. Подумки збери цифри назад в один акорд.</li>
        <li><strong>Рівень 4, баре та пауер-акорди:</strong> Ці форми можна пересувати, і назва змінюється разом із ними. Пауер-акорд має лише основний тон і квінту, тому він ні мажорний, ні мінорний.</li>
      </ul>

      <h3>На що звертати увагу</h3>
      <ul class="article-steps-list">
        <li><strong>Найнижча цифра:</strong> В усіх акордах цієї вправи найнижчий звук є основним тоном.</li>
        <li><strong>Ті самі цифри, інші струни:</strong> E та Am мають майже однаковий малюнок. В Am він на лінію вище.</li>
        <li><strong>Мажор чи мінор:</strong> Різниця лише в одній цифрі, на один лад.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Один акорд, багато позицій</h4>
        <p>Кожен акорд можна зіграти в кількох місцях. На рівнях 1–3 ти завжди бачиш ту саму позицію, а на рівні 4 деякі акорди трапляються у двох місцях. Більше знайдеш на грифі в розділі «Інструменти».</p>
      </div>
    `,
    ur: `
      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>
      <ul class="article-steps-list">
        <li><strong>1. دیکھیں:</strong> اوپر نیچے لکھے اعداد ایک ساتھ بجائے جاتے ہیں، ساتھ ساتھ لکھے ایک کے بعد ایک۔ جس لکیر پر عدد نہ ہو، وہ تار نہیں بجتا۔</li>
        <li><strong>2. چاہیں تو سنیں:</strong> <strong>کورڈ سنیں</strong> کورڈ بجاتا ہے۔ یوں آپ یہ بھی سن لیتے ہیں کہ وہ میجر ہے یا مائنر۔</li>
        <li><strong>3. جواب دیں:</strong> درست نام پر ٹیپ کریں۔ پھر اسٹیج پر کورڈ کے سُر لکھے آتے ہیں۔</li>
        <li><strong>4. غلطیاں:</strong> اسٹیج بتاتا ہے کہ آپ کا چنا ہوا کورڈ کس بات سے پہچانا جاتا ہے۔ <strong>آپ کا انتخاب</strong> اور <strong>مطلوبہ</strong> سے آپ دونوں کی آواز کا موازنہ کر سکتے ہیں۔</li>
      </ul>

      <h3>چار درجے</h3>
      <ul class="article-steps-list">
        <li><strong>لیول 1، کھلے کورڈز:</strong> کھلے تاروں والے آٹھ کورڈز، پہلے اکٹھے، پھر ایک ایک سُر۔</li>
        <li><strong>لیول 2، سیونتھ کورڈز:</strong> سیونتھ والے آٹھ کھلے کورڈز۔ سیونتھ آواز میں تناؤ لاتا ہے۔</li>
        <li><strong>لیول 3، الگ الگ سُروں میں:</strong> لیول 1 اور 2 کے کورڈز، ایک ایک تار چھیڑ کر۔ ذہن میں اعداد کو پھر سے ایک کورڈ میں جوڑیں۔</li>
        <li><strong>لیول 4، بیری اور پاور کورڈز:</strong> یہ شکلیں سرکائی جا سکتی ہیں اور نام ان کے ساتھ بدلتا ہے۔ پاور کورڈ میں صرف جڑ اور ففتھ ہوتے ہیں، اس لیے وہ نہ میجر ہے نہ مائنر۔</li>
      </ul>

      <h3>کن باتوں پر دھیان دیں</h3>
      <ul class="article-steps-list">
        <li><strong>سب سے نیچے کا عدد:</strong> اس مشق کے تمام کورڈز میں سب سے نیچا سُر ہی جڑ ہے۔</li>
        <li><strong>وہی اعداد، دوسرے تار:</strong> E اور Am کی شکل تقریباً ایک جیسی ہے۔ Am میں یہ ایک لکیر اوپر ہوتی ہے۔</li>
        <li><strong>میجر یا مائنر:</strong> فرق صرف ایک عدد کا ہے، ایک فریٹ کے فاصلے پر۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>ایک کورڈ، کئی جگہیں</h4>
        <p>ہر کورڈ کئی جگہوں پر بجایا جا سکتا ہے۔ لیول 1 سے 3 میں آپ ہمیشہ ایک ہی جگہ دیکھتے ہیں، لیول 4 میں کچھ کورڈز دو جگہوں پر آتے ہیں۔ مزید آپ کو «اوزار» کے فریٹ بورڈ میں ملیں گے۔</p>
      </div>
    `,
    ar: `
      <h3>كيف تسير الجولة</h3>
      <ul class="article-steps-list">
        <li><strong>1. انظر:</strong> الأرقام التي فوق بعضها تُعزف معًا، والمتجاورة تُعزف واحدًا تلو الآخر. وعلى الخط الخالي من رقم لا يصدر الوتر صوتًا.</li>
        <li><strong>2. استمع إن أردت:</strong> <strong>سماع التآلف</strong> يعزف التآلف. وهكذا تسمع أيضًا إن كان كبيرًا أم صغيرًا.</li>
        <li><strong>3. أجب:</strong> المس الاسم المطابق. بعد ذلك تعرض المنصة نغمات التآلف.</li>
        <li><strong>4. الأخطاء:</strong> تخبرك المنصة بما يميّز التآلف الذي اخترته. وباستخدام <strong>اختيارك</strong> و<strong>مطلوب</strong> تقارن صوت الاثنين.</li>
      </ul>

      <h3>المستويات الأربعة</h3>
      <ul class="article-steps-list">
        <li><strong>المستوى 1، تآلفات مفتوحة:</strong> ثمانية تآلفات بأوتار مطلقة، معًا أولًا ثم نغمة تلو الأخرى.</li>
        <li><strong>المستوى 2، تآلفات سباعية:</strong> ثمانية تآلفات مفتوحة مع السابعة التي تضيف توترًا إلى الصوت.</li>
        <li><strong>المستوى 3، تآلفات مفرّقة:</strong> تآلفات المستويين 1 و2 بنقر الأوتار تباعًا. اجمع الأرقام في ذهنك من جديد في تآلف واحد.</li>
        <li><strong>المستوى 4، الباريه والباور كورد:</strong> يمكنك نقل هذه الأشكال، ويتغيّر الاسم معها. لا يحتوي الباور كورد إلا على النغمة الأساسية والخامسة، لذلك ليس كبيرًا ولا صغيرًا.</li>
      </ul>

      <h3>ما الذي تنتبه إليه</h3>
      <ul class="article-steps-list">
        <li><strong>الرقم الأسفل:</strong> في كل تآلفات هذا التمرين، أخفض نغمة هي النغمة الأساسية.</li>
        <li><strong>الأرقام نفسها، أوتار مختلفة:</strong> للتآلفين E وAm الشكل نفسه تقريبًا. وفي Am يكون أعلى بخط واحد.</li>
        <li><strong>كبير أم صغير:</strong> الفرق رقم واحد فقط، بفارق حاجز واحد.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>تآلف واحد، مواضع كثيرة</h4>
        <p>يمكن عزف كل تآلف في أكثر من موضع. في المستويات من 1 إلى 3 ترى الموضع نفسه دائمًا، وفي المستوى 4 تظهر بعض التآلفات في موضعين. وستجد المزيد على رقبة الجيتار ضمن «الأدوات».</p>
      </div>
    `,
    sv: `
      <h3>Så går en omgång till</h3>
      <ul class="article-steps-list">
        <li><strong>1. Titta:</strong> Siffror ovanpå varandra slår du an tillsammans, siffror bredvid varandra efter varandra. På en linje utan siffra klingar strängen inte med.</li>
        <li><strong>2. Lyssna om du vill:</strong> <strong>Lyssna på ackordet</strong> spelar greppet. Då hör du också om det låter som dur eller moll.</li>
        <li><strong>3. Svara:</strong> Tryck på namnet som passar. Sedan visas tonerna i greppet.</li>
        <li><strong>4. Fel:</strong> Du får veta hur du skulle känna igen ackordet du valde. Med <strong>Ditt val</strong> och <strong>Rätt svar</strong> jämför du hur båda låter.</li>
      </ul>

      <h3>De fyra nivåerna</h3>
      <ul class="article-steps-list">
        <li><strong>Nivå 1, öppna grepp:</strong> Åtta grepp med lösa strängar, först tillsammans, sedan ton för ton.</li>
        <li><strong>Nivå 2, septimackord:</strong> Åtta öppna grepp med septima. Den ger klangen spänning.</li>
        <li><strong>Nivå 3, brutna:</strong> Grepp från nivå 1 och 2 som plockmönster. Sätt ihop siffrorna till ett grepp igen i huvudet.</li>
        <li><strong>Nivå 4, barré och powerackord:</strong> Här kan du flytta formen, och namnet följer med. Ett powerackord har bara grundton och kvint, därför är det varken dur eller moll.</li>
      </ul>

      <h3>Det här kan du titta efter</h3>
      <ul class="article-steps-list">
        <li><strong>Den understa siffran:</strong> I alla grepp i den här övningen är den lägsta tonen grundton.</li>
        <li><strong>Samma siffror, andra strängar:</strong> E-dur och a-moll har nästan samma sifferbild. I a-moll ligger den en linje högre.</li>
        <li><strong>Dur eller moll:</strong> Skillnaden är en enda siffra, ett band ifrån.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ett ackord, många grepp</h4>
        <p>Varje ackord går att ta på flera ställen. På nivå 1 till 3 ser du alltid samma grepp, på nivå 4 vissa ackord på två ställen. Fler hittar du på greppbrädan under ”Verktyg”.</p>
      </div>
    `,
    el: `
      <h3>Πώς λειτουργεί ένας γύρος</h3>
      <ul class="article-steps-list">
        <li><strong>1. Κοίτα:</strong> Τους αριθμούς που είναι ο ένας πάνω στον άλλο τους παίζεις μαζί, αυτούς που είναι δίπλα δίπλα τον έναν μετά τον άλλο. Μια γραμμή χωρίς αριθμό σημαίνει ότι η χορδή μένει βουβή.</li>
        <li><strong>2. Άκου, αν θέλεις:</strong> Το <strong>Άκου τη συγχορδία</strong> παίζει τη συγχορδία. Έτσι ακούς κι αν είναι μείζονα ή ελάσσονα.</li>
        <li><strong>3. Απάντησε:</strong> Πάτησε το όνομα που ταιριάζει. Μετά η σκηνή σου λέει τις νότες της συγχορδίας.</li>
        <li><strong>4. Λάθη:</strong> Η σκηνή σου λέει από τι αναγνωρίζεις τη συγχορδία που διάλεξες. Με την <strong>Επιλογή σου</strong> και τον <strong>Στόχο</strong> συγκρίνεις πώς ακούγονται.</li>
      </ul>

      <h3>Τα τέσσερα επίπεδα</h3>
      <ul class="article-steps-list">
        <li><strong>Επίπεδο 1, ανοιχτές συγχορδίες:</strong> Οκτώ συγχορδίες με ανοιχτές χορδές, πρώτα μαζί και μετά νότα νότα.</li>
        <li><strong>Επίπεδο 2, συγχορδίες με εβδόμη:</strong> Οκτώ ανοιχτές συγχορδίες με εβδόμη, που βάζει ένταση στον ήχο.</li>
        <li><strong>Επίπεδο 3, σπασμένες συγχορδίες:</strong> Συγχορδίες από τα επίπεδα 1 και 2 σε αρπισμό. Ένωσε στο μυαλό σου τους αριθμούς πάλι σε μία συγχορδία.</li>
        <li><strong>Επίπεδο 4, μπαρέ και power chords:</strong> Αυτά τα σχήματα μετακινούνται και μαζί τους αλλάζει και το όνομα. Ένα power chord έχει μόνο θεμέλιο και πέμπτη, γι’ αυτό δεν είναι ούτε μείζονα ούτε ελάσσονα.</li>
      </ul>

      <h3>Τι να προσέχεις</h3>
      <ul class="article-steps-list">
        <li><strong>Ο πιο χαμηλός αριθμός:</strong> Σε κάθε συγχορδία αυτής της άσκησης η πιο χαμηλή νότα είναι η θεμέλιος.</li>
        <li><strong>Ίδιοι αριθμοί, άλλες χορδές:</strong> Η E και η Am έχουν σχεδόν το ίδιο σχήμα. Στην Am βρίσκεται μία γραμμή πιο πάνω.</li>
        <li><strong>Μείζονα ή ελάσσονα:</strong> Η διαφορά είναι ένας μόνο αριθμός, ένα τάστο δίπλα.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Μία συγχορδία, πολλά σχήματα</h4>
        <p>Κάθε συγχορδία παίζεται σε πολλά σημεία. Στα επίπεδα 1 έως 3 βλέπεις πάντα το ίδιο σχήμα, στο επίπεδο 4 μερικές συγχορδίες εμφανίζονται σε δύο σημεία. Περισσότερα θα βρεις στην ταστιέρα, στα «Εργαλεία».</p>
      </div>
    `,
    fi: `
      <h3>Näin kierros etenee</h3>
      <ul class="article-steps-list">
        <li><strong>1. Katso:</strong> Päällekkäiset luvut soitat yhtä aikaa, vierekkäiset näppäät yksitellen. Jos viivalla ei ole lukua, kieli on hiljaa.</li>
        <li><strong>2. Kuuntele halutessasi:</strong> <strong>Kuuntele sointu</strong> soittaa soinnun. Näin kuulet myös, onko se duurin vai mollin sävyinen.</li>
        <li><strong>3. Vastaa:</strong> Napauta sopivaa nimeä. Näyttämöllä näet sen jälkeen, mitä säveliä soinnussa on.</li>
        <li><strong>4. Virheet:</strong> Näyttämöllä kerrotaan, mistä valitsemasi soinnun tunnistaa. <strong>Valintasi</strong> ja <strong>Haettu</strong> -painikkeilla vertaat, miltä ne kuulostavat.</li>
      </ul>

      <h3>Neljä tasoa</h3>
      <ul class="article-steps-list">
        <li><strong>Taso 1, avosoinnut:</strong> Kahdeksan sointua, joissa on vapaita kieliä, ensin yhtä aikaa ja sitten sävel kerrallaan.</li>
        <li><strong>Taso 2, septimisoinnut:</strong> Kahdeksan avosointua, joissa on septimi. Se tuo sointiin jännitettä.</li>
        <li><strong>Taso 3, murtosoinnut:</strong> Tasojen 1 ja 2 soinnut näppäilykuvioina. Kokoa luvut mielessäsi takaisin yhdeksi soinnuksi.</li>
        <li><strong>Taso 4, barré- ja voimasoinnut:</strong> Näitä otteita voi siirtää, ja nimi siirtyy mukana. Voimasoinnussa on vain pohjasävel ja kvintti, joten se ei ole duuri eikä molli.</li>
      </ul>

      <h3>Mihin kannattaa kiinnittää huomiota</h3>
      <ul class="article-steps-list">
        <li><strong>Matalin luku:</strong> Tämän harjoituksen kaikissa soinnuissa matalin sävel on pohjasävel.</li>
        <li><strong>Samat luvut, eri kielet:</strong> E-duurilla ja a-mollilla on lähes sama kuvio. a-mollissa se on yhtä viivaa ylempänä.</li>
        <li><strong>Duuri vai molli:</strong> Eron tekee yksi ainoa luku, yhden nauhan verran.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Yksi sointu, monta otetta</h4>
        <p>Jokaisen soinnun voi soittaa monessa paikassa. Tasoilla 1–3 näet aina saman otteen, tasolla 4 jotkin soinnut esiintyvät kahdessa paikassa. Lisää löydät otelaudalta kohdasta ”Työkalut”.</p>
      </div>
    `,
    pt: `
      <h3>Como funciona uma rodada</h3>
      <ul class="article-steps-list">
        <li><strong>1. Olhe:</strong> números um sobre o outro são tocados juntos; números lado a lado, um depois do outro. Linha sem número significa que a corda fica em silêncio.</li>
        <li><strong>2. Ouça, se quiser:</strong> <strong>Ouvir o acorde</strong> toca o acorde. Assim você também percebe se ele soa maior ou menor.</li>
        <li><strong>3. Responda:</strong> toque no nome certo. O palco então mostra as notas do acorde.</li>
        <li><strong>4. Erros:</strong> o palco mostra como reconhecer o acorde que você escolheu. Compare o som com <strong>Sua escolha</strong> e <strong>Solução</strong>.</li>
      </ul>

      <h3>Os quatro níveis</h3>
      <ul class="article-steps-list">
        <li><strong>Nível 1, acordes abertos:</strong> oito acordes com cordas soltas, primeiro juntos, depois nota por nota.</li>
        <li><strong>Nível 2, acordes de sétima:</strong> oito acordes abertos com sétima, que acrescenta tensão ao som.</li>
        <li><strong>Nível 3, acordes dedilhados:</strong> acordes dos níveis 1 e 2 como padrões de dedilhado. Junte mentalmente os números de volta em um só acorde.</li>
        <li><strong>Nível 4, pestana e power chords:</strong> essas formas podem ser deslocadas, e o nome vai junto. Um power chord tem só a fundamental e a quinta, por isso não é maior nem menor.</li>
      </ul>

      <h3>O que observar</h3>
      <ul class="article-steps-list">
        <li><strong>O número mais grave:</strong> em todos os acordes deste exercício, a nota mais grave é a fundamental.</li>
        <li><strong>Mesmos números, outras cordas:</strong> Mi maior e Lá menor têm quase o mesmo desenho. Em Lá menor, ele fica uma linha acima.</li>
        <li><strong>Maior ou menor:</strong> a diferença é um único número, a uma casa de distância.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Um acorde, muitas formas</h4>
        <p>Dá para tocar cada acorde em vários lugares. Nos níveis 1 a 3, você vê sempre a mesma forma; no nível 4, alguns acordes aparecem em dois lugares. Há mais formas no braço, em “Ferramentas”.</p>
      </div>
    `,
    ja: `
      <h3>1回の流れ</h3>
      <ul class="article-steps-list">
        <li><strong>1. 見る：</strong>縦に重なった数字は同時に、横に並んだ数字は順番に弾きます。数字のない線の弦は鳴りません。</li>
        <li><strong>2. 必要なら聴く：</strong><strong>コードを聴く</strong>でコードが鳴ります。メジャーかマイナーかも、耳で確かめられます。</li>
        <li><strong>3. 答える：</strong>合う名前をタップします。続けて、コードの構成音が表示されます。</li>
        <li><strong>4. 間違えたとき：</strong>選んだコードの見分け方が表示されます。<strong>自分の答え</strong>と<strong>正解</strong>で、響きを聴き比べられます。</li>
      </ul>

      <h3>4つのレベル</h3>
      <ul class="article-steps-list">
        <li><strong>レベル1、オープンコード：</strong>開放弦を使う8つのコード。まず同時に、次に1音ずつ。</li>
        <li><strong>レベル2、七の和音：</strong>7thを加えた8つのオープンコード。響きに緊張が加わります。</li>
        <li><strong>レベル3、分散和音：</strong>レベル1と2のコードを、アルペジオの形で。数字を頭の中で1つのコードにまとめましょう。</li>
        <li><strong>レベル4、バレーコードとパワーコード：</strong>この形はそのままずらせて、名前もいっしょに変わります。パワーコードは根音と5度だけなので、メジャーでもマイナーでもありません。</li>
      </ul>

      <h3>見るポイント</h3>
      <ul class="article-steps-list">
        <li><strong>いちばん低い数字：</strong>この練習のコードは、どれもいちばん低い音が根音です。</li>
        <li><strong>同じ数字、違う弦：</strong>EメジャーとAマイナーは、並びがほとんど同じです。Aマイナーでは、1本上の線にずれています。</li>
        <li><strong>メジャーかマイナーか：</strong>違いは数字1つ、1フレット分だけです。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>1つのコード、たくさんの形</h4>
        <p>どのコードも、いろいろな場所で弾けます。レベル1〜3ではいつも同じ形、レベル4では2か所に出てくるコードもあります。もっと知りたいときは、「ツール」の指板を開きましょう。</p>
      </div>
    `,
    ko: `
      <h3>한 번의 연습은 이렇게 진행돼요</h3>
      <ul class="article-steps-list">
        <li><strong>1. 보기:</strong> 위아래로 쌓인 숫자는 함께, 나란히 있는 숫자는 차례로 쳐요. 숫자가 없는 선의 줄은 울리지 않아요.</li>
        <li><strong>2. 원하면 듣기:</strong> <strong>코드 듣기</strong>가 코드를 들려줘요. 메이저인지 마이너인지도 들을 수 있어요.</li>
        <li><strong>3. 답하기:</strong> 맞는 이름을 누르세요. 그러면 코드의 음이 화면에 나와요.</li>
        <li><strong>4. 틀렸을 때:</strong> 고른 코드라면 어떻게 보였을지 화면에 알려 줘요. <strong>고른 답</strong>과 <strong>문제</strong>로 두 소리를 견주어 들어 보세요.</li>
      </ul>

      <h3>네 가지 레벨</h3>
      <ul class="article-steps-list">
        <li><strong>레벨 1, 오픈 코드:</strong> 개방현이 있는 코드 여덟 개예요. 먼저 함께, 그다음 한 음씩 나와요.</li>
        <li><strong>레벨 2, 7 코드:</strong> 7음이 있는 오픈 코드 여덟 개예요. 7음이 소리에 긴장을 줘요.</li>
        <li><strong>레벨 3, 펼쳐서:</strong> 레벨 1과 2의 코드가 핑거링 패턴으로 나와요. 머릿속에서 숫자를 다시 하나의 코드로 모아 보세요.</li>
        <li><strong>레벨 4, 바레와 파워 코드:</strong> 여기서는 손 모양을 옮길 수 있고 이름도 함께 바뀌어요. 파워 코드에는 근음과 5음만 있어서 메이저도 마이너도 아니에요.</li>
      </ul>

      <h3>이런 점을 살펴보세요</h3>
      <ul class="article-steps-list">
        <li><strong>맨 아래 숫자:</strong> 이 연습의 모든 코드에서 가장 낮은 음이 근음이에요.</li>
        <li><strong>같은 숫자, 다른 줄:</strong> E와 Am은 숫자 그림이 거의 같아요. Am은 한 선 위에 있어요.</li>
        <li><strong>메이저 아니면 마이너:</strong> 숫자 딱 하나, 프렛 하나 차이예요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>코드 하나, 여러 가지 폼</h4>
        <p>코드마다 짚을 수 있는 자리가 여러 군데 있어요. 레벨 1~3에서는 언제나 같은 폼이, 레벨 4에서는 몇몇 코드가 두 자리에서 나와요. 다른 폼은 ‘도구’의 지판에서 찾을 수 있어요.</p>
      </div>
    `,
    hu: `
      <h3>Így zajlik egy kör</h3>
      <ul class="article-steps-list">
        <li><strong>1. Nézd meg:</strong> az egymás fölötti számokat együtt, az egymás mellettieket egymás után pengeted. Ahol a vonalon nincs szám, az a húr nem szól.</li>
        <li><strong>2. Hallgasd meg, ha szeretnéd:</strong> az <strong>Akkord meghallgatása</strong> lejátssza a fogást. Így azt is hallod, dúrnak vagy mollnak hangzik-e.</li>
        <li><strong>3. Válaszolj:</strong> koppints a megfelelő névre. Utána a feladatmező megnevezi a fogás hangjait.</li>
        <li><strong>4. Hiba:</strong> a feladatmező megmondja, miről ismernéd fel a választott akkordot. <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal hangzásban is összehasonlíthatod a kettőt.</li>
      </ul>

      <h3>A négy szint</h3>
      <ul class="article-steps-list">
        <li><strong>1. szint, nyitott fogások:</strong> nyolc fogás üres húrokkal, előbb együtt, aztán hangonként.</li>
        <li><strong>2. szint, szeptimakkordok:</strong> nyolc nyitott fogás szeptimmel. Ez feszültséget visz a hangzásba.</li>
        <li><strong>3. szint, felbontva:</strong> az 1. és 2. szint fogásai pengetésmintaként. Rakd össze fejben a számokat újra egyetlen fogássá.</li>
        <li><strong>4. szint, barré és power chordok:</strong> itt eltolhatod a formát, és a név vele vándorol. A power chordban csak alaphang és kvint van, ezért se nem dúr, se nem moll.</li>
      </ul>

      <h3>Erre érdemes figyelned</h3>
      <ul class="article-steps-list">
        <li><strong>A legalsó szám:</strong> ebben a gyakorlatban minden fogás legmélyebb hangja az alaphang.</li>
        <li><strong>Ugyanazok a számok, más húrok:</strong> az E-dúr és az a-moll számképe csaknem azonos. Az a-mollnál egy vonallal feljebb van.</li>
        <li><strong>Dúr vagy moll:</strong> a különbség egyetlen szám, egyetlen bundnyi eltéréssel.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Egy akkord, sok fogás</h4>
        <p>Minden akkordot több helyen is le lehet fogni. Az 1–3. szinten mindig ugyanazt a fogást látod, a 4. szinten néhány akkordot két helyen is. Továbbiakat az „Eszközök” között, a fogólapon találsz.</p>
      </div>
    `
  })
});
