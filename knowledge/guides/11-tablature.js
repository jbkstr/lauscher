// Lauscher • Wissen – guides/11-tablature
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature",
    "fr": "Mode d’emploi • Tablature",
    "es": "Instrucciones • Tablatura",
    "it": "Istruzioni • Tablatura",
    "nl": "Handleiding • Tabulatuur",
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
    "de": "So funktioniert „Tabs lesen“",
    "en": "How “Reading tabs” works",
    "fr": "Comment fonctionne « Lire des tablatures »",
    "es": "Cómo funciona «Leer tablaturas»",
    "it": "Come funziona «Leggere le tablature»",
    "nl": "Zo werkt “Tabs lezen”",
    "da": "Sådan fungerer »Læs tabulatur«",
    "no": "Slik fungerer «Lese tabs»",
    "pl": "Jak działa „Czytanie tabulatury”",
    "cs": "Jak funguje „Čtení tabulatur“",
    "tr": "“Tab okuma” nasıl işler?",
    "uk": "Як працює «Читання табулатури»",
    "ur": "«ٹیب پڑھنا» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «قراءة التابلاتشر»",
    sv: "Så fungerar ”Läsa tabbar”",
    el: "Πώς λειτουργεί η «Ανάγνωση ταμπλατούρας»",
    fi: "Näin ”Tabulatuurin luku” toimii",
    pt: "Como funciona “Ler tablaturas”",
    ja: "「タブ譜を読む」の仕組み",
    ko: "‘타브 읽기’는 이렇게 해요",
    hu: "Így működik a „Tabok olvasása”"
  }),
  lead: text({
    "de": "Ein Tab zeigt dir, wo du greifst. Hier lernst du, dazu Saite und Ton zu nennen.",
    "en": "A tab shows you where to play. Here you learn to name the string and the note.",
    "fr": "Une tablature te montre où poser les doigts. Ici, tu apprends à nommer la corde et la note.",
    "es": "Una tablatura te muestra dónde poner los dedos. Aquí aprendes a nombrar la cuerda y la nota.",
    "it": "Una tablatura ti mostra dove mettere le dita. Qui impari a dire il nome della corda e della nota.",
    "nl": "Een tab laat je zien waar je moet spelen. Hier leer je de snaar en de noot te benoemen.",
    "da": "En tab viser dig hvor du skal tage greb. Her lærer du at navngiv streng og tone.",
    "no": "En tab viser deg hvor du skal ta grep. Her lærer du å navngi streng og tone.",
    "pl": "Tabulatura pokazuje, gdzie położyć palce. Tutaj uczysz się nazywać strunę i dźwięk.",
    "cs": "Tabulatura ti ukáže, kam sáhnout. Tady se naučíš pojmenovat k tomu strunu a tón.",
    "tr": "Tab, parmaklarını nereye koyacağını gösterir. Burada teli ve notayı söylemeyi öğrenirsin.",
    "uk": "Табулатура показує, де притискати струни. Тут ти вчишся називати струну й ноту.",
    "ur": "ٹیب دکھاتا ہے کہ انگلیاں کہاں رکھنی ہیں۔ یہاں آپ تار اور سُر کا نام بتانا سیکھتے ہیں۔",
    "ar": "يريك التابلاتشر أين تضع أصابعك. هنا تتعلّم تسمية الوتر والنغمة.",
    sv: "En tabb visar var du ska spela. Här lär du dig att namnge strängen och tonen.",
    el: "Η ταμπλατούρα δείχνει πού πιάνεις. Εδώ μαθαίνεις να λες τη χορδή και τη νότα.",
    fi: "Tabulatuuri näyttää, mistä kohdasta soitat. Täällä opit nimeämään kielen ja sävelen.",
    pt: "A tablatura mostra onde tocar. Aqui você aprende a dizer o nome da corda e da nota.",
    ja: "タブ譜は、弾く場所を示します。ここでは、弦と音の名前を答えられるようになります。",
    ko: "타브는 어디를 짚는지 보여 줘요. 여기서는 그 줄과 음을 말하는 법을 배워요.",
    hu: "A tab megmutatja, hol kell lefognod. Itt megtanulod megnevezni hozzá a húrt és a hangot."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Erste Zahl ansehen:</strong> Gefragt ist immer die erste, kräftige Zahl. Die blassen Zahlen dahinter kommen als Nächstes.</li>
        <li><strong>2. Antworten:</strong> In Stufe 1 tippst du auf die Saite, ab Stufe 2 auf den Ton in der Klaviatur. Die Oktave spielt keine Rolle.</li>
        <li><strong>3. Hören:</strong> Nach der richtigen Antwort klingt der Ton und die Reihe rückt nach. Mit <strong>Ton anhören</strong> hörst du ihn schon vorher.</li>
        <li><strong>4. Fehler:</strong> Die Bühne zeigt dir, wie du zur Lösung zählst. Dieselbe Stelle kommt später noch einmal.</li>
      </ul>

      <h3>Die vier Stufen</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Stufe 1, Linie und Saite:</strong> Oben liegt die hohe e-Saite, unten die tiefe E-Saite. Saite 1 ist die höchste.</li>
        <li data-tab-instrument="bass"><strong>Stufe 1, Linie und Saite:</strong> Oben liegt die hohe G-Saite, unten die tiefe E-Saite. Saite 1 ist die höchste.</li>
        <li><strong>Stufe 2, Töne bis zum 3. Bund:</strong> Zähle von der leeren Saite aufwärts, jeder Bund ist ein Halbton.</li>
        <li><strong>Stufe 3, erste Lage mit ♯ und ♭:</strong> Jetzt kommen alle Töne bis zum 4. Bund dazu.</li>
        <li data-tab-instrument="guitar"><strong>Stufe 4, Bünde 5 bis 12:</strong> Der 5. Bund klingt wie die nächsthöhere leere Saite, auf der G-Saite schon der 4. Bund. Im 12. Bund beginnt der Name der Saite von vorn.</li>
        <li data-tab-instrument="bass"><strong>Stufe 4, Bünde 5 bis 12:</strong> Der 5. Bund klingt wie die nächsthöhere leere Saite. Im 12. Bund beginnt der Name der Saite von vorn.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ohne Ton üben</h4>
        <p>Mit <strong>Notenton: An/Aus</strong> über den Antworten schaltest du den Ton nach der Antwort aus. <strong>Nur hören</strong> spielt die Zahlen nacheinander vor und nennt dir die Lösung.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Look at the first number:</strong> The question is always about the first, bold number. The pale numbers after it come next.</li>
        <li><strong>2. Answer:</strong> At level 1 you tap the string, from level 2 the note on the keyboard. The octave does not matter.</li>
        <li><strong>3. Listen:</strong> After a correct answer the note sounds and the row moves on. Tap <strong>Hear Note</strong> to hear it beforehand.</li>
        <li><strong>4. Mistakes:</strong> The stage shows you how to count to the answer. The same spot comes back later.</li>
      </ul>

      <h3>The four levels</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Level 1, lines and strings:</strong> The high e string is at the top, the low E string at the bottom. String 1 is the highest.</li>
        <li data-tab-instrument="bass"><strong>Level 1, lines and strings:</strong> The high G string is at the top, the low E string at the bottom. String 1 is the highest.</li>
        <li><strong>Level 2, notes up to fret 3:</strong> Count up from the open string, each fret is a semitone.</li>
        <li><strong>Level 3, first position with ♯ and ♭:</strong> Now all notes up to fret 4 are included.</li>
        <li data-tab-instrument="guitar"><strong>Level 4, frets 5 to 12:</strong> Fret 5 sounds like the next higher open string, on the G string it is fret 4. At fret 12 the string’s own name comes round again.</li>
        <li data-tab-instrument="bass"><strong>Level 4, frets 5 to 12:</strong> Fret 5 sounds like the next higher open string. At fret 12 the string’s own name comes round again.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Practicing without sound</h4>
        <p>Use <strong>Note Audio: On/Off</strong> above the answers to mute the note after each answer. <strong>Listen Only</strong> plays the numbers one after another and tells you the answer.</p>
      </div>
    `,
    fr: `
      <h3>Déroulement d’une série</h3>
      <ul class="article-steps-list">
        <li><strong>1. Regarde le premier chiffre :</strong> La question porte toujours sur le premier chiffre, celui qui ressort. Les chiffres pâles viennent ensuite.</li>
        <li><strong>2. Réponds :</strong> Au niveau 1, tu touches la corde, à partir du niveau 2 la note sur le clavier. L’octave ne compte pas.</li>
        <li><strong>3. Écoute :</strong> Après la bonne réponse, la note sonne et la suite avance. Avec <strong>Écouter la note</strong>, tu l’entends avant de répondre.</li>
        <li><strong>4. Erreurs :</strong> La scène te montre comment compter jusqu’à la réponse. Le même endroit revient plus tard.</li>
      </ul>

      <h3>Les quatre niveaux</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Niveau 1, lignes et cordes :</strong> La corde e aiguë est en haut, la corde E grave en bas. La corde 1 est la plus aiguë.</li>
        <li data-tab-instrument="bass"><strong>Niveau 1, lignes et cordes :</strong> La corde G aiguë est en haut, la corde E grave en bas. La corde 1 est la plus aiguë.</li>
        <li><strong>Niveau 2, notes jusqu’à la case 3 :</strong> Compte en montant depuis la corde à vide, chaque case est un demi-ton.</li>
        <li><strong>Niveau 3, première position avec ♯ et ♭ :</strong> Toutes les notes jusqu’à la case 4 s’ajoutent.</li>
        <li data-tab-instrument="guitar"><strong>Niveau 4, cases 5 à 12 :</strong> La case 5 sonne comme la corde à vide suivante, plus aiguë. Sur la corde G, c’est déjà la case 4. À la case 12, on retrouve le nom de la corde.</li>
        <li data-tab-instrument="bass"><strong>Niveau 4, cases 5 à 12 :</strong> La case 5 sonne comme la corde à vide suivante, plus aiguë. À la case 12, on retrouve le nom de la corde.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>S’entraîner sans le son</h4>
        <p>Avec <strong>Son note : Oui/Non</strong> au-dessus des réponses, tu coupes la note qui suit la réponse. <strong>Écoute seule</strong> joue les chiffres l’un après l’autre et te donne la réponse.</p>
      </div>
    `,
    es: `
      <h3>Cómo es una ronda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Mira el primer número:</strong> Siempre se pregunta por el primer número, el que más resalta. Los números claros vienen después.</li>
        <li><strong>2. Responde:</strong> En el nivel 1 tocas la cuerda; desde el nivel 2, la nota en el teclado. La octava no importa.</li>
        <li><strong>3. Escucha:</strong> Tras la respuesta correcta suena la nota y la fila avanza. Con <strong>Escuchar la nota</strong> la oyes antes de responder.</li>
        <li><strong>4. Errores:</strong> El escenario te muestra cómo contar hasta la respuesta. El mismo punto vuelve más tarde.</li>
      </ul>

      <h3>Los cuatro niveles</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Nivel 1, líneas y cuerdas:</strong> La cuerda e aguda está arriba y la cuerda E grave, abajo. La cuerda 1 es la más aguda.</li>
        <li data-tab-instrument="bass"><strong>Nivel 1, líneas y cuerdas:</strong> La cuerda G aguda está arriba y la cuerda E grave, abajo. La cuerda 1 es la más aguda.</li>
        <li><strong>Nivel 2, notas hasta el traste 3:</strong> Cuenta hacia arriba desde la cuerda al aire; cada traste es un semitono.</li>
        <li><strong>Nivel 3, primera posición con ♯ y ♭:</strong> Ahora se suman todas las notas hasta el traste 4.</li>
        <li data-tab-instrument="guitar"><strong>Nivel 4, trastes 5 a 12:</strong> El traste 5 suena como la siguiente cuerda más aguda al aire. En la cuerda G es ya el traste 4. En el traste 12 vuelve a aparecer el nombre de la cuerda.</li>
        <li data-tab-instrument="bass"><strong>Nivel 4, trastes 5 a 12:</strong> El traste 5 suena como la siguiente cuerda más aguda al aire. En el traste 12 vuelve a aparecer el nombre de la cuerda.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Practicar sin sonido</h4>
        <p>Con <strong>Sonido de nota: sí/no</strong>, encima de las respuestas, desactivas la nota que suena tras responder. <strong>Solo escuchar</strong> toca los números uno tras otro y te dice la respuesta.</p>
      </div>
    `,
    it: `
      <h3>Come si svolge un turno</h3>
      <ul class="article-steps-list">
        <li><strong>1. Guarda il primo numero:</strong> La domanda riguarda sempre il primo numero, quello più marcato. I numeri chiari vengono dopo.</li>
        <li><strong>2. Rispondi:</strong> Al livello 1 tocchi la corda, dal livello 2 la nota sulla tastiera. L’ottava non conta.</li>
        <li><strong>3. Ascolta:</strong> Dopo la risposta giusta senti la nota e la fila avanza. Con <strong>Ascolta la nota</strong> la senti già prima.</li>
        <li><strong>4. Errori:</strong> Il palco ti mostra come contare fino alla soluzione. Lo stesso punto ritorna più avanti.</li>
      </ul>

      <h3>I quattro livelli</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Livello 1, linee e corde:</strong> In alto c’è la corda e acuta, in basso la corda E grave. La corda 1 è la più acuta.</li>
        <li data-tab-instrument="bass"><strong>Livello 1, linee e corde:</strong> In alto c’è la corda G acuta, in basso la corda E grave. La corda 1 è la più acuta.</li>
        <li><strong>Livello 2, note fino al tasto 3:</strong> Conta a salire dalla corda a vuoto: ogni tasto è un semitono.</li>
        <li><strong>Livello 3, prima posizione con ♯ e ♭:</strong> Ora si aggiungono tutte le note fino al tasto 4.</li>
        <li data-tab-instrument="guitar"><strong>Livello 4, tasti da 5 a 12:</strong> Il tasto 5 suona come la corda a vuoto successiva, più acuta. Sulla corda G è già il tasto 4. Al tasto 12 ritorna il nome della corda.</li>
        <li data-tab-instrument="bass"><strong>Livello 4, tasti da 5 a 12:</strong> Il tasto 5 suona come la corda a vuoto successiva, più acuta. Al tasto 12 ritorna il nome della corda.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Esercitarsi senza suono</h4>
        <p>Con <strong>Suono nota: Sì/No</strong>, sopra le risposte, disattivi la nota dopo la risposta. <strong>Solo ascolto</strong> suona i numeri uno dopo l’altro e ti dice la soluzione.</p>
      </div>
    `,
    nl: `
      <h3>Zo werkt een ronde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Bekijk het eerste cijfer:</strong> De vraag gaat altijd over het eerste, dikgedrukte cijfer. De lichte cijfers erna komen daarna.</li>
        <li><strong>2. Antwoorden:</strong> Op niveau 1 tik je op de snaar, vanaf niveau 2 op de noot op het klavier. Het octaaf speelt geen rol.</li>
        <li><strong>3. Luisteren:</strong> Na een goed antwoord klinkt de noot en schuift de reeks op. Tik op <strong>Noot horen</strong> om hem alvast te horen.</li>
        <li><strong>4. Fouten:</strong> Het speelveld laat zien hoe je naar het antwoord telt. Dezelfde plek komt later nog eens terug.</li>
      </ul>

      <h3>De vier niveaus</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Niveau 1, lijnen en snaren:</strong> Bovenaan ligt de hoge e-snaar, onderaan de lage E-snaar. Snaar 1 is de hoogste.</li>
        <li data-tab-instrument="bass"><strong>Niveau 1, lijnen en snaren:</strong> Bovenaan ligt de hoge G-snaar, onderaan de lage E-snaar. Snaar 1 is de hoogste.</li>
        <li><strong>Niveau 2, noten tot en met de 3e fret:</strong> Tel vanaf de losse snaar omhoog, elke fret is een halve toon.</li>
        <li><strong>Niveau 3, eerste positie met ♯ en ♭:</strong> Nu doen alle noten tot en met de 4e fret mee.</li>
        <li data-tab-instrument="guitar"><strong>Niveau 4, fret 5 tot en met 12:</strong> De 5e fret klinkt als de eerstvolgende hogere losse snaar; op de G-snaar is dat al de 4e fret. Bij de 12e fret begint de naam van de snaar opnieuw.</li>
        <li data-tab-instrument="bass"><strong>Niveau 4, fret 5 tot en met 12:</strong> De 5e fret klinkt als de eerstvolgende hogere losse snaar. Bij de 12e fret begint de naam van de snaar opnieuw.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Oefenen zonder geluid</h4>
        <p>Met <strong>Nootgeluid: Aan/Uit</strong> boven de antwoorden zet je het geluid na elk antwoord uit. <strong>Alleen luisteren</strong> speelt de cijfers achter elkaar voor en geeft je het antwoord.</p>
      </div>
    `,
    da: `
      <h3>Sådan går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Se på det første tal:</strong> Spørgsmålet gælder altid det første, kraftige tallet. De svage tal bag kommer bagefter.</li>
        <li><strong>2. Svare:</strong> På niveau 1 trykker du på strengen, fra niveau 2 på tonen i klaviaturet. Oktaven spiller ingen rolle.</li>
        <li><strong>3. Lytte:</strong> Efter rigtigt svar klinger tonen, og rækken flytter videre. Med <strong>Hør tone</strong> hører du den allerede på forhånd.</li>
        <li><strong>4. Fejl:</strong> Scenen viser dig hvordan du tæller frem til løsningen. Det samme steder kommerbage senere.</li>
      </ul>

      <h3>De fire niveauer</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Niveau 1, linje og streng:</strong> Øverst ligger den lyse e-streng, nederst den dybe E-streng. Streng 1 er den lyseste.</li>
        <li data-tab-instrument="bass"><strong>Niveau 1, linje og streng:</strong> Øverst ligger den lyse G-streng, nederst den dybe E-streng. Streng 1 er den lyseste.</li>
        <li><strong>Niveau 2, toner op til 3. bånd:</strong> Tæl opad fra den løse streng, hvert bånd er én halvtone.</li>
        <li><strong>Niveau 3, første position med ♯ og ♭:</strong> Nu kommer alle toner op til 4. bånd med.</li>
        <li data-tab-instrument="guitar"><strong>Niveau 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den næste lysere løse strengen, på G-strengen allerede det 4. båndet. I 12. bånd starter navnet på strengen igen.</li>
        <li data-tab-instrument="bass"><strong>Niveau 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den næste lysere løse strengen. I 12. bånd starter navnet på strengen igen.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Øve uden lyd</h4>
        <p>Med <strong>Nodelyd: Til/Fra</strong> kan du vælge, om du vil høre tonen, når du har svaret. Med <strong>Lyt kun</strong> hører du tonerne én ad gangen og får vist løsningen.</p>
      </div>
    `,
    no: `
      <h3>Slik går en runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Se på det første tallet:</strong> Spørsmålet gjelder alltid det første, kraftige tallet. De svake tallene bak kommer etterpå.</li>
        <li><strong>2. Svare:</strong> På nivå 1 trykker du på strengen, fra nivå 2 på tonen i klaviaturet. Oktaven spiller ingen rolle.</li>
        <li><strong>3. Lytte:</strong> Etter riktig svar klinger tonen, og rekken flytter videre. Med <strong>Hør tone</strong> hører du den allerede på forhånd.</li>
        <li><strong>4. Feil:</strong> Scenen viser deg hvordan du teller frem til løsningen. Det samme stedet kommer tilbake senere.</li>
      </ul>

      <h3>De fire nivåene</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Nivå 1, linje og streng:</strong> Øverst ligger den lyse e-strengen, nederst den dype E-strengen. Streng 1 er den lyseste.</li>
        <li data-tab-instrument="bass"><strong>Nivå 1, linje og streng:</strong> Øverst ligger den lyse G-strengen, nederst den dype E-strengen. Streng 1 er den lyseste.</li>
        <li><strong>Nivå 2, toner opptil 3. bånd:</strong> Tell oppover fra den åpne strengen, hvert bånd er én halvtone.</li>
        <li><strong>Nivå 3, første posisjon med ♯ og ♭:</strong> Nå kommer alle toner opptil 4. bånd med.</li>
        <li data-tab-instrument="guitar"><strong>Nivå 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den neste lysere åpne strengen, på G-strengen allerede det 4. båndet. I 12. bånd starter navnet på strengen på nytt.</li>
        <li data-tab-instrument="bass"><strong>Nivå 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den neste lysere åpne strengen. I 12. bånd starter navnet på strengen på nytt.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Øve uten lyd</h4>
        <p>Med <strong>Notelyd: På/Av</strong> over svarene slår du av tonen etter svaret. <strong>Bare lytt</strong> spiller tallene etter hverandre og forteller deg løsningen.</p>
      </div>
    `,
    pl: `
      <h3>Jak przebiega runda</h3>
      <ul class="article-steps-list">
        <li><strong>1. Spójrz na pierwszą liczbę:</strong> Pytanie dotyczy zawsze pierwszej, wyraźnej liczby. Blade liczby za nią przyjdą później.</li>
        <li><strong>2. Odpowiedz:</strong> Na poziomie 1 stukasz strunę, od poziomu 2 dźwięk na klawiaturze. Oktawa nie ma znaczenia.</li>
        <li><strong>3. Posłuchaj:</strong> Po dobrej odpowiedzi słychać dźwięk, a szereg się przesuwa. Przycisk <strong>Posłuchaj nuty</strong> zagra go już wcześniej.</li>
        <li><strong>4. Błędy:</strong> Scena pokazuje, jak doliczyć się do odpowiedzi. To samo miejsce wróci później.</li>
      </ul>

      <h3>Cztery poziomy</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Poziom 1, linie i struny:</strong> Na górze jest wysoka struna e, na dole niska struna E. Struna 1 jest najwyższa.</li>
        <li data-tab-instrument="bass"><strong>Poziom 1, linie i struny:</strong> Na górze jest wysoka struna G, na dole niska struna E. Struna 1 jest najwyższa.</li>
        <li><strong>Poziom 2, dźwięki do 3. progu:</strong> Licz w górę od pustej struny, każdy próg to półton.</li>
        <li><strong>Poziom 3, pierwsza pozycja z ♯ i ♭:</strong> Dochodzą wszystkie dźwięki do 4. progu.</li>
        <li data-tab-instrument="guitar"><strong>Poziom 4, progi od 5 do 12:</strong> 5. próg brzmi jak następna, wyższa pusta struna, a na strunie G już 4. próg. Na 12. progu wraca nazwa struny.</li>
        <li data-tab-instrument="bass"><strong>Poziom 4, progi od 5 do 12:</strong> 5. próg brzmi jak następna, wyższa pusta struna. Na 12. progu wraca nazwa struny.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ćwiczenie bez dźwięku</h4>
        <p>Przyciskiem <strong>Dźwięk nuty: Wł./Wył.</strong> nad odpowiedziami wyłączysz dźwięk po odpowiedzi. <strong>Tylko słuchaj</strong> gra liczby po kolei i podaje rozwiązanie.</p>
      </div>
    `,
    cs: `
      <h3>Jak probíhá kolo</h3>
      <ul class="article-steps-list">
        <li><strong>1. Podívej se na první číslo:</strong> Úloha se ptá vždy na první, výrazné číslo. Bledá čísla za ním přijdou na řadu potom.</li>
        <li><strong>2. Odpověz:</strong> Na úrovni 1 klepneš na strunu, od úrovně 2 na tón na klaviatuře. Na oktávě nezáleží.</li>
        <li><strong>3. Poslouchej:</strong> Po správné odpovědi tón zazní a řada se posune. Tlačítkem <strong>Poslechnout tón</strong> ho uslyšíš už předem.</li>
        <li><strong>4. Chyba:</strong> Obrazovka ti ukáže, jak se k řešení dopočítat. Stejné místo se později objeví ještě jednou.</li>
      </ul>

      <h3>Čtyři úrovně</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Úroveň 1, linka a struna:</strong> Nahoře je vysoká struna e, dole hluboká struna E. Struna 1 je nejvyšší.</li>
        <li data-tab-instrument="bass"><strong>Úroveň 1, linka a struna:</strong> Nahoře je vysoká struna G, dole hluboká struna E. Struna 1 je nejvyšší.</li>
        <li><strong>Úroveň 2, tóny do 3. pražce:</strong> Počítej od prázdné struny nahoru, každý pražec je jeden půltón.</li>
        <li><strong>Úroveň 3, první poloha s ♯ a ♭:</strong> Teď přibydou všechny tóny do 4. pražce.</li>
        <li data-tab-instrument="guitar"><strong>Úroveň 4, pražce 5 až 12:</strong> 5. pražec zní jako nejbližší vyšší prázdná struna, na struně G už 4. pražec. Na 12. pražci začínají názvy znovu od názvu struny.</li>
        <li data-tab-instrument="bass"><strong>Úroveň 4, pražce 5 až 12:</strong> 5. pražec zní jako nejbližší vyšší prázdná struna. Na 12. pražci začínají názvy znovu od názvu struny.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Cvičit bez zvuku</h4>
        <p>Tlačítkem <strong>Zvuk not: zap./vyp.</strong> nad odpověďmi vypneš zvuk po odpovědi. <strong>Jen poslech</strong> přehraje čísla po sobě a řekne ti řešení.</p>
      </div>
    `,
    tr: `
      <h3>Bir tur nasıl ilerler?</h3>
      <ul class="article-steps-list">
        <li><strong>1. İlk sayıya bak:</strong> Soru her zaman ilk, belirgin sayıyla ilgilidir. Arkasındaki soluk sayılar sonra gelir.</li>
        <li><strong>2. Cevapla:</strong> 1. seviyede tele, 2. seviyeden itibaren klavyedeki notaya dokunursun. Oktav önemli değildir.</li>
        <li><strong>3. Dinle:</strong> Doğru cevaptan sonra nota çalar ve sıra ilerler. <strong>Sesi dinle</strong> ile notayı önceden duyabilirsin.</li>
        <li><strong>4. Hatalar:</strong> Sahne, cevaba nasıl sayacağını gösterir. Aynı yer daha sonra yeniden gelir.</li>
      </ul>

      <h3>Dört seviye</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Seviye 1, çizgiler ve teller:</strong> Üstte tiz e teli, altta pes E teli vardır. 1. tel en tizidir.</li>
        <li data-tab-instrument="bass"><strong>Seviye 1, çizgiler ve teller:</strong> Üstte tiz G teli, altta pes E teli vardır. 1. tel en tizidir.</li>
        <li><strong>Seviye 2, 3. perdeye kadar notalar:</strong> Boş telden yukarı say, her perde bir yarım tondur.</li>
        <li><strong>Seviye 3, ♯ ve ♭ ile birinci pozisyon:</strong> Artık 4. perdeye kadar tüm notalar eklenir.</li>
        <li data-tab-instrument="guitar"><strong>Seviye 4, 5–12. perdeler:</strong> 5. perde bir sonraki daha tiz boş tel gibi tınlar, G telinde ise 4. perde. 12. perdede telin adı yeniden gelir.</li>
        <li data-tab-instrument="bass"><strong>Seviye 4, 5–12. perdeler:</strong> 5. perde bir sonraki daha tiz boş tel gibi tınlar. 12. perdede telin adı yeniden gelir.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Sessiz çalışmak</h4>
        <p>Cevapların üstündeki <strong>Nota sesi: Açık/Kapalı</strong> ile cevaptan sonraki sesi kapatırsın. <strong>Sadece Dinle</strong> sayıları sırayla çalar ve cevabı söyler.</p>
      </div>
    `,
    uk: `
      <h3>Як проходить раунд</h3>
      <ul class="article-steps-list">
        <li><strong>1. Поглянь на першу цифру:</strong> Питання завжди про першу, чітку цифру. Бліді цифри за нею йдуть далі.</li>
        <li><strong>2. Відповідай:</strong> На рівні 1 ти натискаєш струну, з рівня 2 — ноту на клавіатурі. Октава не має значення.</li>
        <li><strong>3. Слухай:</strong> Після правильної відповіді звучить нота, і ряд зсувається. Кнопка <strong>Послухати ноту</strong> зіграє її заздалегідь.</li>
        <li><strong>4. Помилки:</strong> Сцена показує, як дорахувати до відповіді. Те саме місце повернеться пізніше.</li>
      </ul>

      <h3>Чотири рівні</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Рівень 1, лінії та струни:</strong> Угорі висока струна e, унизу низька струна E. Струна 1 — найвища.</li>
        <li data-tab-instrument="bass"><strong>Рівень 1, лінії та струни:</strong> Угорі висока струна G, унизу низька струна E. Струна 1 — найвища.</li>
        <li><strong>Рівень 2, ноти до 3-го ладу:</strong> Рахуй угору від відкритої струни, кожен лад — це півтон.</li>
        <li><strong>Рівень 3, перша позиція з ♯ і ♭:</strong> Тепер додаються всі ноти до 4-го ладу.</li>
        <li data-tab-instrument="guitar"><strong>Рівень 4, лади з 5 по 12:</strong> 5-й лад звучить як наступна, вища відкрита струна, а на струні G — уже 4-й лад. На 12-му ладу назва струни повторюється.</li>
        <li data-tab-instrument="bass"><strong>Рівень 4, лади з 5 по 12:</strong> 5-й лад звучить як наступна, вища відкрита струна. На 12-му ладу назва струни повторюється.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Вправлятися без звуку</h4>
        <p>Кнопкою <strong>Звук ноти: Так/Ні</strong> над відповідями ти вимикаєш ноту після відповіді. <strong>Лише слухати</strong> грає цифри одну за одною й називає відповідь.</p>
      </div>
    `,
    ur: `
      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>
      <ul class="article-steps-list">
        <li><strong>1. پہلا عدد دیکھیں:</strong> سوال ہمیشہ پہلے، نمایاں عدد کا ہوتا ہے۔ اس کے بعد والے ہلکے اعداد آگے آئیں گے۔</li>
        <li><strong>2. جواب دیں:</strong> لیول 1 میں تار پر ٹیپ کریں، لیول 2 سے کی بورڈ پر سُر پر۔ اوکٹیو سے فرق نہیں پڑتا۔</li>
        <li><strong>3. سنیں:</strong> درست جواب کے بعد سُر بجتا ہے اور قطار آگے بڑھتی ہے۔ <strong>نوٹ سنیں</strong> سے آپ اسے پہلے ہی سن سکتے ہیں۔</li>
        <li><strong>4. غلطیاں:</strong> اسٹیج دکھاتا ہے کہ جواب تک کیسے گننا ہے۔ وہی جگہ بعد میں پھر آتی ہے۔</li>
      </ul>

      <h3>چار درجے</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>لیول 1، لکیریں اور تار:</strong> سب سے اوپر اونچا e تار ہے، سب سے نیچے نیچا E تار۔ تار 1 سب سے اونچا ہے۔</li>
        <li data-tab-instrument="bass"><strong>لیول 1، لکیریں اور تار:</strong> سب سے اوپر اونچا G تار ہے، سب سے نیچے نیچا E تار۔ تار 1 سب سے اونچا ہے۔</li>
        <li><strong>لیول 2، فریٹ 3 تک کے سُر:</strong> کھلے تار سے اوپر کی طرف گنیں، ہر فریٹ ایک سیمی ٹون ہے۔</li>
        <li><strong>لیول 3، پہلی پوزیشن، ♯ اور ♭ کے ساتھ:</strong> اب فریٹ 4 تک کے تمام سُر شامل ہو جاتے ہیں۔</li>
        <li data-tab-instrument="guitar"><strong>لیول 4، فریٹ 5 تا 12:</strong> فریٹ 5 اگلے، زیادہ اونچے کھلے تار جیسا بجتا ہے، G تار پر یہ فریٹ 4 ہی ہے۔ فریٹ 12 پر تار کا اپنا نام پھر آ جاتا ہے۔</li>
        <li data-tab-instrument="bass"><strong>لیول 4، فریٹ 5 تا 12:</strong> فریٹ 5 اگلے، زیادہ اونچے کھلے تار جیسا بجتا ہے۔ فریٹ 12 پر تار کا اپنا نام پھر آ جاتا ہے۔</li>
      </ul>

      <div class="article-highlight-box">
        <h4>آواز کے بغیر مشق</h4>
        <p>جوابات کے اوپر <strong>نوٹ آواز: آن/آف</strong> سے آپ جواب کے بعد کا سُر بند کر سکتے ہیں۔ <strong>صرف سنیں</strong> اعداد کو باری باری بجاتا ہے اور جواب بتاتا ہے۔</p>
      </div>
    `,
    ar: `
      <h3>كيف تسير الجولة</h3>
      <ul class="article-steps-list">
        <li><strong>1. انظر إلى الرقم الأول:</strong> السؤال دائمًا عن الرقم الأول البارز. أما الأرقام الباهتة بعده فتأتي لاحقًا.</li>
        <li><strong>2. أجب:</strong> في المستوى 1 تنقر على الوتر، وابتداءً من المستوى 2 على النغمة في لوحة المفاتيح. لا أهمية للأوكتاف.</li>
        <li><strong>3. استمع:</strong> بعد الإجابة الصحيحة ترنّ النغمة ويتقدّم الصف. وبزر <strong>سماع النغمة</strong> تسمعها قبل أن تجيب.</li>
        <li><strong>4. الأخطاء:</strong> تريك المنصة كيف تصل بالعدّ إلى الحل. ويعود الموضع نفسه لاحقًا.</li>
      </ul>

      <h3>المستويات الأربعة</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>المستوى 1، الخطوط والأوتار:</strong> في الأعلى وتر e الحاد، وفي الأسفل وتر E الغليظ. الوتر 1 هو الأكثر حدّة.</li>
        <li data-tab-instrument="bass"><strong>المستوى 1، الخطوط والأوتار:</strong> في الأعلى وتر G الحاد، وفي الأسفل وتر E الغليظ. الوتر 1 هو الأكثر حدّة.</li>
        <li><strong>المستوى 2، النغمات حتى الحاجز 3:</strong> عُدّ صعودًا من الوتر المفتوح، فكل حاجز نصف نغمة.</li>
        <li><strong>المستوى 3، الوضعية الأولى مع ♯ و♭:</strong> تنضم الآن كل النغمات حتى الحاجز 4.</li>
        <li data-tab-instrument="guitar"><strong>المستوى 4، الحواجز من 5 إلى 12:</strong> الحاجز 5 يعطي صوت الوتر المفتوح التالي الأكثر حدّة، وعلى وتر G يكون ذلك عند الحاجز 4. عند الحاجز 12 يعود اسم الوتر من جديد.</li>
        <li data-tab-instrument="bass"><strong>المستوى 4، الحواجز من 5 إلى 12:</strong> الحاجز 5 يعطي صوت الوتر المفتوح التالي الأكثر حدّة. عند الحاجز 12 يعود اسم الوتر من جديد.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>التمرّن بلا صوت</h4>
        <p>بزر <strong>صوت النغمة: تشغيل/إيقاف</strong> فوق الإجابات توقف النغمة التي تلي الإجابة. أما <strong>الاستماع فقط</strong> فيعزف الأرقام واحدًا تلو الآخر ويخبرك بالحل.</p>
      </div>
    `,
    sv: `
      <h3>Så går en omgång till</h3>
      <ul class="article-steps-list">
        <li><strong>1. Titta på första siffran:</strong> Det är alltid den första, tydliga siffran som gäller. De bleka siffrorna bakom kommer sedan.</li>
        <li><strong>2. Svara:</strong> På nivå 1 trycker du på strängen, från nivå 2 på tonen på klaviaturen. Oktaven spelar ingen roll.</li>
        <li><strong>3. Lyssna:</strong> Efter rätt svar klingar tonen och raden flyttas fram. Med <strong>Lyssna på tonen</strong> hör du den redan innan.</li>
        <li><strong>4. Fel:</strong> Du får se hur du räknar dig fram till lösningen. Samma ställe kommer tillbaka senare.</li>
      </ul>

      <h3>De fyra nivåerna</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Nivå 1, linje och sträng:</strong> Överst ligger den höga e-strängen, underst den låga E-strängen. Sträng 1 är den högsta.</li>
        <li data-tab-instrument="bass"><strong>Nivå 1, linje och sträng:</strong> Överst ligger den höga G-strängen, underst den låga E-strängen. Sträng 1 är den högsta.</li>
        <li><strong>Nivå 2, toner till och med 3:e bandet:</strong> Räkna uppåt från den lösa strängen, varje band är ett halvtonssteg.</li>
        <li><strong>Nivå 3, första läget med ♯ och ♭:</strong> Nu tillkommer alla toner till och med 4:e bandet.</li>
        <li data-tab-instrument="guitar"><strong>Nivå 4, band 5 till 12:</strong> 5:e bandet låter som nästa högre lösa sträng, på G-strängen redan 4:e bandet. På 12:e bandet börjar strängens tonnamn om från början.</li>
        <li data-tab-instrument="bass"><strong>Nivå 4, band 5 till 12:</strong> 5:e bandet låter som nästa högre lösa sträng. På 12:e bandet börjar strängens tonnamn om från början.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Öva utan ljud</h4>
        <p>Med <strong>Notljud: på/av</strong> ovanför svaren stänger du av tonen efter svaret. <strong>Bara lyssna</strong> spelar upp siffrorna en efter en och säger lösningen.</p>
      </div>
    `,
    el: `
      <h3>Πώς λειτουργεί ένας γύρος</h3>
      <ul class="article-steps-list">
        <li><strong>1. Κοίτα τον πρώτο αριθμό:</strong> Η ερώτηση αφορά πάντα τον πρώτο, έντονο αριθμό. Οι θαμποί αριθμοί έρχονται μετά.</li>
        <li><strong>2. Απάντησε:</strong> Στο επίπεδο 1 πατάς τη χορδή, από το επίπεδο 2 τη νότα στα πλήκτρα. Η οκτάβα δεν παίζει ρόλο.</li>
        <li><strong>3. Άκου:</strong> Μετά από σωστή απάντηση ηχεί η νότα και η σειρά προχωρά. Με το <strong>Άκου τη νότα</strong> την ακούς από πριν.</li>
        <li><strong>4. Λάθη:</strong> Η σκηνή σου δείχνει πώς μετράς ως τη λύση. Το ίδιο σημείο επιστρέφει αργότερα.</li>
      </ul>

      <h3>Τα τέσσερα επίπεδα</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Επίπεδο 1, γραμμές και χορδές:</strong> Η ψηλή χορδή μι είναι επάνω, η χαμηλή χορδή μι κάτω. Η 1η χορδή είναι η πιο ψηλή.</li>
        <li data-tab-instrument="bass"><strong>Επίπεδο 1, γραμμές και χορδές:</strong> Η ψηλή χορδή σολ είναι επάνω, η χαμηλή χορδή μι κάτω. Η 1η χορδή είναι η πιο ψηλή.</li>
        <li><strong>Επίπεδο 2, νότες ως το τάστο 3:</strong> Μέτρα από την ανοιχτή χορδή προς τα πάνω, κάθε τάστο είναι ένα ημιτόνιο.</li>
        <li><strong>Επίπεδο 3, πρώτη θέση με ♯ και ♭:</strong> Τώρα μπαίνουν όλες οι νότες ως το τάστο 4.</li>
        <li data-tab-instrument="guitar"><strong>Επίπεδο 4, τάστα 5 έως 12:</strong> Το τάστο 5 ακούγεται όπως η επόμενη ψηλότερη ανοιχτή χορδή, στη χορδή σολ είναι το τάστο 4. Στο τάστο 12 ξανάρχεται η νότα της ίδιας της χορδής.</li>
        <li data-tab-instrument="bass"><strong>Επίπεδο 4, τάστα 5 έως 12:</strong> Το τάστο 5 ακούγεται όπως η επόμενη ψηλότερη ανοιχτή χορδή. Στο τάστο 12 ξανάρχεται η νότα της ίδιας της χορδής.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Εξάσκηση χωρίς ήχο</h4>
        <p>Με το <strong>Ήχος νοτών: Ναι/Όχι</strong> πάνω από τις απαντήσεις κλείνεις τη νότα μετά από κάθε απάντηση. Το <strong>Μόνο ακρόαση</strong> παίζει τους αριθμούς τον έναν μετά τον άλλο και σου λέει τη λύση.</p>
      </div>
    `,
    fi: `
      <h3>Näin kierros etenee</h3>
      <ul class="article-steps-list">
        <li><strong>1. Katso ensimmäistä lukua:</strong> Kysymys koskee aina ensimmäistä, lihavoitua lukua. Sen perässä olevat vaaleat luvut tulevat vuoroon seuraavaksi.</li>
        <li><strong>2. Vastaa:</strong> Tasolla 1 napautat kieltä, tasosta 2 alkaen säveltä koskettimilla. Oktaavilla ei ole väliä.</li>
        <li><strong>3. Kuuntele:</strong> Oikean vastauksen jälkeen sävel soi ja rivi siirtyy eteenpäin. <strong>Kuuntele sävel</strong> soittaa sen jo etukäteen.</li>
        <li><strong>4. Virheet:</strong> Näyttämöllä näet, miten lasket vastaukseen. Sama paikka tulee myöhemmin uudelleen.</li>
      </ul>

      <h3>Neljä tasoa</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Taso 1, viivat ja kielet:</strong> Korkea e-kieli on ylimpänä, matala E-kieli alimpana. 1. kieli on korkein.</li>
        <li data-tab-instrument="bass"><strong>Taso 1, viivat ja kielet:</strong> Korkea G-kieli on ylimpänä, matala E-kieli alimpana. 1. kieli on korkein.</li>
        <li><strong>Taso 2, sävelet 3. nauhaan asti:</strong> Laske vapaasta kielestä ylöspäin, jokainen nauha on puolisävelaskel.</li>
        <li><strong>Taso 3, ensimmäinen asema, mukana ♯ ja ♭:</strong> Nyt mukana ovat kaikki sävelet 4. nauhaan asti.</li>
        <li data-tab-instrument="guitar"><strong>Taso 4, nauhat 5–12:</strong> 5. nauha kuulostaa samalta kuin seuraava korkeampi vapaa kieli, G-kielellä se on 4. nauha. 12. nauhalla kielen oma nimi tulee taas vastaan.</li>
        <li data-tab-instrument="bass"><strong>Taso 4, nauhat 5–12:</strong> 5. nauha kuulostaa samalta kuin seuraava korkeampi vapaa kieli. 12. nauhalla kielen oma nimi tulee taas vastaan.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Harjoittelu ilman ääntä</h4>
        <p>Vastausten yläpuolella olevasta kohdasta <strong>Nuotin ääni: päällä/pois</strong> voit mykistää sävelen, joka soi vastauksen jälkeen. <strong>Vain kuuntelu</strong> soittaa luvut peräkkäin ja kertoo ratkaisun.</p>
      </div>
    `,
    pt: `
      <h3>Como funciona uma rodada</h3>
      <ul class="article-steps-list">
        <li><strong>1. Olhe o primeiro número:</strong> a pergunta é sempre sobre o primeiro número, em destaque. Os números claros depois dele vêm em seguida.</li>
        <li><strong>2. Responda:</strong> no nível 1, toque na corda; a partir do nível 2, na nota do teclado. A oitava não importa.</li>
        <li><strong>3. Ouça:</strong> depois de um acerto, a nota soa, e a fila avança. Toque em <strong>Ouvir a nota</strong> para ouvi-la antes.</li>
        <li><strong>4. Erros:</strong> o palco mostra como contar até a resposta. O mesmo ponto volta mais tarde.</li>
      </ul>

      <h3>Os quatro níveis</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>Nível 1, linhas e cordas:</strong> a corda Mi aguda fica em cima, e a Mi grave, embaixo. A 1ª corda é a mais aguda.</li>
        <li data-tab-instrument="bass"><strong>Nível 1, linhas e cordas:</strong> a corda Sol, aguda, fica em cima, e a Mi, grave, embaixo. A 1ª corda é a mais aguda.</li>
        <li><strong>Nível 2, notas até a casa 3:</strong> conte a partir da corda solta; cada casa é um semitom.</li>
        <li><strong>Nível 3, primeira posição com ♯ e ♭:</strong> agora entram todas as notas até a casa 4.</li>
        <li data-tab-instrument="guitar"><strong>Nível 4, casas 5 a 12:</strong> a casa 5 soa como a próxima corda solta mais aguda; na corda Sol, é a casa 4. Na casa 12, o nome da própria corda se repete.</li>
        <li data-tab-instrument="bass"><strong>Nível 4, casas 5 a 12:</strong> a casa 5 soa como a próxima corda solta mais aguda. Na casa 12, o nome da própria corda se repete.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Praticar sem som</h4>
        <p>Use <strong>Som da nota: ligado/desligado</strong>, acima das respostas, para silenciar a nota depois de cada resposta. <strong>Só ouvir</strong> toca os números um depois do outro e diz a solução.</p>
      </div>
    `,
    ja: `
      <h3>1回の流れ</h3>
      <ul class="article-steps-list">
        <li><strong>1. 最初の数字を見る：</strong>答えるのは、いつも最初の太い数字です。続く薄い数字は、このあとの問題です。</li>
        <li><strong>2. 答える：</strong>レベル1では弦をタップし、レベル2からは鍵盤で音をタップします。オクターブは問いません。</li>
        <li><strong>3. 聴く：</strong>正解すると音が鳴り、列が進みます。先に聴きたいときは、<strong>音を聴く</strong>をタップしてください。</li>
        <li><strong>4. 間違えたとき：</strong>答えまでの数え方が、ステージに表示されます。同じ場所が、あとでもう一度出てきます。</li>
      </ul>

      <h3>4つのレベル</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>レベル1、線と弦：</strong>いちばん上が高いe弦、いちばん下が低いE弦です。第1弦がいちばん高い弦です。</li>
        <li data-tab-instrument="bass"><strong>レベル1、線と弦：</strong>いちばん上が高いG弦、いちばん下が低いE弦です。第1弦がいちばん高い弦です。</li>
        <li><strong>レベル2、3フレットまでの音：</strong>開放弦から上へ数えます。1フレットが半音1つ分です。</li>
        <li><strong>レベル3、♯と♭を含む第1ポジション：</strong>4フレットまでの、すべての音が出てきます。</li>
        <li data-tab-instrument="guitar"><strong>レベル4、5〜12フレット：</strong>5フレットは、次に高い弦の開放弦と同じ音です（G弦だけは4フレット）。12フレットで、弦の名前と同じ音に戻ります。</li>
        <li data-tab-instrument="bass"><strong>レベル4、5〜12フレット：</strong>5フレットは、次に高い弦の開放弦と同じ音です。12フレットで、弦の名前と同じ音に戻ります。</li>
      </ul>

      <div class="article-highlight-box">
        <h4>音なしで練習する</h4>
        <p>答える部分の上の<strong>音符の音：オン／オフ</strong>で、答えたあとの音を消せます。<strong>聴くだけ</strong>では、数字が順番に鳴り、答えが表示されます。</p>
      </div>
    `,
    ko: `
      <h3>한 번의 연습은 이렇게 진행돼요</h3>
      <ul class="article-steps-list">
        <li><strong>1. 첫 숫자 보기:</strong> 문제는 언제나 맨 앞의 진한 숫자예요. 뒤의 흐린 숫자는 그다음 차례예요.</li>
        <li><strong>2. 답하기:</strong> 레벨 1에서는 줄을, 레벨 2부터는 건반에서 음을 눌러요. 옥타브는 상관없어요.</li>
        <li><strong>3. 듣기:</strong> 맞히면 음이 울리고 줄이 앞으로 넘어가요. <strong>음 듣기</strong>를 누르면 미리 들을 수 있어요.</li>
        <li><strong>4. 틀렸을 때:</strong> 정답까지 어떻게 세는지 화면에 보여 줘요. 같은 자리가 나중에 한 번 더 나와요.</li>
      </ul>

      <h3>네 가지 레벨</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>레벨 1, 선과 줄:</strong> 맨 위가 높은 e줄, 맨 아래가 낮은 E줄이에요. 1번 줄이 가장 높아요.</li>
        <li data-tab-instrument="bass"><strong>레벨 1, 선과 줄:</strong> 맨 위가 높은 G줄, 맨 아래가 낮은 E줄이에요. 1번 줄이 가장 높아요.</li>
        <li><strong>레벨 2, 3프렛까지의 음:</strong> 개방현에서 위로 세세요. 프렛 하나가 반음이에요.</li>
        <li><strong>레벨 3, ♯과 ♭이 있는 첫 포지션:</strong> 이제 4프렛까지의 모든 음이 더해져요.</li>
        <li data-tab-instrument="guitar"><strong>레벨 4, 5–12프렛:</strong> 5프렛은 다음 높은 줄의 개방현과 같은 소리예요. G줄에서는 4프렛이 그래요. 12프렛에서 줄 이름이 처음부터 다시 시작돼요.</li>
        <li data-tab-instrument="bass"><strong>레벨 4, 5–12프렛:</strong> 5프렛은 다음 높은 줄의 개방현과 같은 소리예요. 12프렛에서 줄 이름이 처음부터 다시 시작돼요.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>소리 없이 연습하기</h4>
        <p>답 위의 <strong>음표 소리: 켜짐/꺼짐</strong>으로 답한 뒤의 소리를 끌 수 있어요. <strong>듣기만</strong>은 숫자를 차례로 들려주고 정답을 말해 줘요.</p>
      </div>
    `,
    hu: `
      <h3>Így zajlik egy kör</h3>
      <ul class="article-steps-list">
        <li><strong>1. Nézd meg az első számot:</strong> mindig az első, erős szám a kérdés. A mögötte álló halvány számok jönnek utána.</li>
        <li><strong>2. Válaszolj:</strong> az 1. szinten a húrra koppintasz, a 2. szinttől a hangra a klaviatúrán. Az oktáv nem számít.</li>
        <li><strong>3. Hallgasd meg:</strong> a helyes válasz után megszólal a hang, és a sor továbblép. A <strong>Hang meghallgatása</strong> gombbal már előbb is hallhatod.</li>
        <li><strong>4. Hiba:</strong> a feladatmező megmutatja, hogyan számolsz el a megoldásig. Ugyanaz a hely később még egyszer előkerül.</li>
      </ul>

      <h3>A négy szint</h3>
      <ul class="article-steps-list">
        <li data-tab-instrument="guitar"><strong>1. szint, vonal és húr:</strong> felül van a magas e-húr, alul a mély E-húr. Az 1. húr a legmagasabb.</li>
        <li data-tab-instrument="bass"><strong>1. szint, vonal és húr:</strong> felül van a magas G-húr, alul a mély E-húr. Az 1. húr a legmagasabb.</li>
        <li><strong>2. szint, hangok a 3. bundig:</strong> számolj az üres húrtól felfelé, minden bund egy félhang.</li>
        <li><strong>3. szint, első fekvés ♯ és ♭ jelekkel:</strong> most a 4. bundig minden hang hozzájön.</li>
        <li data-tab-instrument="guitar"><strong>4. szint, 5–12. bund:</strong> az 5. bund úgy szól, mint a következő magasabb üres húr, a G-húron már a 4. bund. A 12. bundnál elölről kezdődik a húr neve.</li>
        <li data-tab-instrument="bass"><strong>4. szint, 5–12. bund:</strong> az 5. bund úgy szól, mint a következő magasabb üres húr. A 12. bundnál elölről kezdődik a húr neve.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Gyakorlás hang nélkül</h4>
        <p>A válaszok fölötti <strong>Hang: be/ki</strong> gombbal kikapcsolod a válasz utáni hangot. A <strong>Csak hallgatás</strong> egymás után lejátssza a számokat, és megmondja a megoldást.</p>
      </div>
    `
  })
});
