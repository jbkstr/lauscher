// Lauscher • Wissen – articles/06-4chords
"use strict";

registerArticle({
  id: "art-4chords",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
  badgeClass: "badge-peach",
  title: text({
    "de": "Das 4-Akkorde-Phänomen",
    "en": "The 4-Chord Phenomenon",
    "fr": "Le phénomène des 4 accords",
    "es": "El fenómeno de los 4 acordes",
    "it": "Il fenomeno dei 4 accordi",
    "nl": "Het 4-akkoordenfenomeen",
    "da": "4-akkord-fænomenet",
    "no": "4-akkord-fenomenet",
    "pl": "Fenomen 4 akordów",
    "cs": "Fenomén 4 akordů",
    "tr": "4 akor fenomeni",
    "uk": "Феномен 4 акордів",
    "ur": "4 کورڈز کا حیرت انگیز راز",
    "ar": "ظاهرة التآلفات الأربعة",
    sv: "Fenomenet med de fyra ackorden",
    el: "Το φαινόμενο των 4 συγχορδιών",
    fi: "Neljän soinnun ilmiö",
    pt: "O fenômeno dos 4 acordes",
    ja: "4つのコードの不思議",
    ko: "네 코드 현상",
    hu: "A négyakkordos jelenség"
  }),
  subtitle: text({
    "de": "Warum hunderte Welthits mit denselben vier Stufen auskommen",
    "en": "Why hundreds of chart hits lean on the exact same four chords",
    "fr": "Pourquoi des centaines de tubes mondiaux reposent sur la même grille",
    "es": "Por qué cientos de éxitos mundiales se basan en la misma progresión",
    "it": "Perché centinaia di successi mondiali poggiano sulla stessa progressione",
    "nl": "Waarom honderden wereldhits precies dezelfde vier akkoorden gebruiken",
    "da": "Hvorfor hundredvis af verdenshits klarer sig med de samme fire trin",
    "no": "Hvorfor hundrevis av verdenshits klarer seg med de samme fire trinnene",
    "pl": "Dlaczego setki światowych hitów opierają się na jednej sekwencji",
    "cs": "Proč si stovky světových hitů vystačí se stejnými čtyřmi stupni",
    "tr": "Yüzlerce dünya hitinin neden aynı akor yürüyüşüne dayandığı",
    "uk": "Чому сотні світових хітів тримаються на одній і тій самій послідовності",
    "ur": "سینکڑوں عالمی ہٹ گانے انہی چار کورڈز پر کیوں چلتے ہیں",
    "ar": "لماذا تعتمد مئات الأغاني الشهيرة على التآلفات الأربعة نفسها بالضبط",
    sv: "Varför hundratals hits bygger på exakt samma fyra ackord",
    el: "Γιατί εκατοντάδες επιτυχίες πατούν στις ίδιες ακριβώς τέσσερις συγχορδίες",
    fi: "Miksi sadat hitit rakentuvat täsmälleen samoista neljästä soinnusta",
    pt: "Por que centenas de sucessos se apoiam exatamente nos mesmos quatro acordes",
    ja: "何百ものヒット曲が、まったく同じ4つのコードでできているわけ",
    ko: "수많은 세계적 히트곡이 같은 네 코드로 충분한 까닭",
    hu: "Miért elég több száz világslágerhez ugyanaz a négy fok"
  }),
  tag: text({
    "de": "Kadenzen & Pop",
    "en": "Cadences & Pop",
    "fr": "Cadences & Pop",
    "es": "Cadencias & pop",
    "it": "Cadenze & pop",
    "nl": "Cadensen & pop",
    "da": "Kadencer og pop",
    "no": "Kadenser og pop",
    "pl": "Kadencje i pop",
    "cs": "Kadence a pop",
    "tr": "Kadanslar & pop",
    "uk": "Каданси й поп-музика",
    "ur": "کیڈنسز اور پاپ",
    "ar": "القفلات والبوب",
    sv: "Kadenser & pop",
    el: "Πτώσεις και ποπ",
    fi: "Kadenssit ja pop",
    pt: "Cadências e pop",
    ja: "カデンツとポップス",
    ko: "코드 진행과 팝",
    hu: "Kadenciák és pop"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenzen in der Popmusik</span>
        <h2>Warum reichen 4 Akkorde für 1.000 Welthits?</h2>
        <p class="article-lead">
          Von den Beatles (<em>Let It Be</em>) über Adele (<em>Someone Like You</em>) bis hin zu Green Day und Taylor Swift: Immer wieder begegnet uns exakt dieselbe Formel: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hör dir die Formel direkt an (in C-Dur: C – G – Am – F):</h4>
          <p>Achte darauf, wie sich die Stimmung von Takt zu Takt wandelt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Pop-Kadenz (I – V – vi – IV) abspielen</button>
        </div>

        <h3>Die Psychologie hinter den 4 Takten</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – Tonika (I):</strong> Alles beginnt stabil, klar und vertraut. Wir wissen sofort, wo wir zu Hause sind.
          </li>
          <li>
            <strong>Takt 2 – Dominante (V):</strong> Es entsteht Weite und ein erster Vorwärtsdrang.
          </li>
          <li>
            <strong>Takt 3 – Moll-Parallele (vi):</strong> Hier passiert die Magie! Statt zurück zur Tonika zu gehen, biegt die Musik in einen <em>Trugschluss</em> ab. Plötzlich mischt sich eine warme, leicht wehmütige Emotion in den Song.
          </li>
          <li>
            <strong>Takt 4 – Subdominante (IV):</strong> Der vierte Takt löst die Frage noch nicht endgültig auf, sondern wirkt wie ein offenes Einatmen – perfekt, um nahtlos wieder in Takt 1 zu springen!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Der Trick mit dem Startpunkt</h4>
          <p>
            Viele Produzenten nutzen exakt dieselben vier Akkorde, starten die Schleife aber einfach auf dem 3. Akkord (also auf der Moll-Parallele: <strong>vi – IV – I – V</strong>), so wie Toto im Refrain von <em>Africa</em>. Sofort klingt derselbe Loop dramatischer und ernster (wie in <em>Numb</em> von Linkin Park oder <em>Save Tonight</em> von Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Moll-Variante (vi – IV – I – V) vergleichen</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmony in Pop Music</span>
        <h2>Why Do 4 Chords Fuel 1,000 World Hits?</h2>
        <p class="article-lead">
          From The Beatles (<em>Let It Be</em>) to Adele (<em>Someone Like You</em>), Green Day, and Taylor Swift — one formula turns up everywhere: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hear the formula straight away (in C Major: C – G – Am – F):</h4>
          <p>Listen to how the emotional color shifts from bar to bar:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Play Pop Progression (I – V – vi – IV)</button>
        </div>

        <h3>The Psychology Inside Those Four Bars</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Bar 1 – Tonic (I):</strong> Everything starts clear, grounded, and unmistakable. We immediately know where home is.
          </li>
          <li>
            <strong>Bar 2 – Dominant (V):</strong> Opens the horizon and adds crisp forward motion.
          </li>
          <li>
            <strong>Bar 3 – Relative Minor (vi):</strong> Here’s the emotional turn! Instead of heading straight back home, the harmony detours via a <em>deceptive cadence</em>, blending warm nostalgia into the chorus.
          </li>
          <li>
            <strong>Bar 4 – Subdominant (IV):</strong> Rather than closing the door, bar 4 stays open like a deep breath — launching seamlessly straight back into bar 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Rotating the Starting Point</h4>
          <p>
            Many producers keep those exact four chords yet start the loop on chord #3 (the relative minor: <strong>vi – IV – I – V</strong>), as Toto do in the chorus of <em>Africa</em>. Instantly the loop turns darker, moodier, and more dramatic (just like Linkin Park’s <em>Numb</em> or Eagle-Eye Cherry’s <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Compare Minor-Start Loop (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonie dans la Pop</span>
        <h2>Pourquoi 4 accords portent-ils 1 000 tubes mondiaux ?</h2>
        <p class="article-lead">
          Des Beatles (<em>Let It Be</em>) à Adele (<em>Someone Like You</em>), en passant par Green Day ou Taylor Swift — une formule revient partout : <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Écoute la formule tout de suite (en Do majeur : Do – Sol – Lam – Fa) :</h4>
          <p>Observe comment la couleur émotionnelle bascule de mesure en mesure :</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Écouter les 4 accords Pop (I – V – vi – IV)</button>
        </div>

        <h3>La psychologie cachée dans ces quatre mesures</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Mesure 1 – Tonique (I) :</strong> Tout commence net, enraciné et évident. Nous savons immédiatement où se trouve le foyer.
          </li>
          <li>
            <strong>Mesure 2 – Dominante (V) :</strong> Ouvre l’horizon et lance un bel élan vers l’avant.
          </li>
          <li>
            <strong>Mesure 3 – Relatif mineur (vi) :</strong> Voici le virage émotionnel ! Au lieu de rentrer sagement à la maison, l’harmonie bifurque par une <em>cadence rompue</em>, injectant une touche douce-amère au cœur du refrain.
          </li>
          <li>
            <strong>Mesure 4 – Sous-dominante (IV) :</strong> Plutôt que de fermer la porte, la mesure 4 reste ouverte comme une grande inspiration — prête à relancer la mesure 1 à l’infini !
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Décaler le point de départ</h4>
          <p>
            Beaucoup de producteurs gardent exactement ces quatre mêmes accords mais commencent la boucle sur le 3e degré (le relatif mineur : <strong>vi – IV – I – V</strong>), comme Toto dans le refrain d’<em>Africa</em>. Aussitôt la boucle devient plus sombre, mélancolique et intense (comme <em>Numb</em> de Linkin Park ou <em>Save Tonight</em>) :
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Comparer le départ mineur (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Armonía en el pop</span>
        <h2>¿Por qué 4 acordes sostienen 1000 éxitos mundiales?</h2>
        <p class="article-lead">
          De los Beatles (<em>Let It Be</em>) a Adele (<em>Someone Like You</em>), Green Day o Taylor Swift, una fórmula aparece por todas partes: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Escucha la fórmula ahora mismo (en Do mayor: Do – Sol – Lam – Fa):</h4>
          <p>Observa cómo cambia el color emocional de compás en compás:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Escuchar los 4 acordes del pop (I – V – vi – IV)</button>
        </div>

        <h3>La psicología escondida en estos cuatro compases</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Compás 1 – Tónica (I):</strong> Todo empieza nítido, enraizado y evidente. Sabemos de inmediato dónde está el hogar.
          </li>
          <li>
            <strong>Compás 2 – Dominante (V):</strong> Abre el horizonte y lanza un bonito impulso hacia delante.
          </li>
          <li>
            <strong>Compás 3 – Relativo menor (vi):</strong> ¡Aquí está el giro emocional! En lugar de volver obedientemente a casa, la armonía se desvía con una <em>cadencia rota</em> e inyecta un toque agridulce en pleno estribillo.
          </li>
          <li>
            <strong>Compás 4 – Subdominante (IV):</strong> En lugar de cerrar la puerta, el compás 4 queda abierto como una gran inspiración, ¡listo para relanzar el compás 1 hasta el infinito!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Desplazar el punto de partida</h4>
          <p>
            Muchos productores mantienen exactamente estos cuatro acordes pero empiezan el bucle en el 3.er acorde (el relativo menor: <strong>vi – IV – I – V</strong>), como Toto en el estribillo de <em>Africa</em>. Al instante el bucle se vuelve más oscuro, melancólico e intenso (como <em>Numb</em> de Linkin Park o <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Comparar el comienzo en menor (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Armonia nel pop</span>
        <h2>Perché 4 accordi sorreggono 1000 successi mondiali?</h2>
        <p class="article-lead">
          Dai Beatles (<em>Let It Be</em>) ad Adele (<em>Someone Like You</em>), dai Green Day fino a Taylor Swift, una formula ricorre ovunque: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Ascolta subito la formula (in Do maggiore: C – G – Am – F):</h4>
          <p>Nota come cambia il colore emotivo battuta dopo battuta:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ascolta i 4 accordi del pop (I – V – vi – IV)</button>
        </div>

        <h3>La psicologia nascosta in queste quattro battute</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Battuta 1 – Tonica (I):</strong> Tutto inizia nitido, radicato ed evidente. Sappiamo all’istante dov’è casa.
          </li>
          <li>
            <strong>Battuta 2 – Dominante (V):</strong> Apre l’orizzonte e lancia un bello slancio in avanti.
          </li>
          <li>
            <strong>Battuta 3 – Relativa minore (vi):</strong> Ecco la svolta emotiva! Invece di rientrare docilmente a casa, l’armonia devia con una <em>cadenza d’inganno</em> e inietta un tocco agrodolce nel cuore del ritornello.
          </li>
          <li>
            <strong>Battuta 4 – Sottodominante (IV):</strong> Anziché chiudere la porta, la battuta 4 rimane aperta come un grande respiro, pronta a rilanciare la battuta 1 all’infinito!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Spostare il punto di partenza</h4>
          <p>
            Molti producer conservano esattamente questi quattro accordi ma fanno partire il loop dal 3° accordo (la relativa minore: <strong>vi – IV – I – V</strong>), come i Toto nel ritornello di <em>Africa</em>. All’istante il giro diventa più scuro, malinconico e intenso (come <em>Numb</em> dei Linkin Park o <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Confronta la partenza in minore (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonie in de popmuziek</span>
        <h2>Waarom zijn 4 akkoorden genoeg voor 1.000 wereldhits?</h2>
        <p class="article-lead">
          Van The Beatles (<em>Let It Be</em>) tot Adele (<em>Someone Like You</em>), Green Day en Taylor Swift: steeds weer duikt precies dezelfde formule op: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Beluister de formule meteen (in C majeur: C – G – Am – F):</h4>
          <p>Let op hoe de sfeer van maat tot maat verandert:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Popcadens (I – V – vi – IV) afspelen</button>
        </div>

        <h3>De psychologie achter deze 4 maten</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Maat 1 – Tonica (I):</strong> Alles begint stabiel, helder en vertrouwd. We weten meteen waar thuis is.
          </li>
          <li>
            <strong>Maat 2 – Dominant (V):</strong> Er ontstaat ruimte en een eerste voorwaartse stuwing.
          </li>
          <li>
            <strong>Maat 3 – Mineurparallel (vi):</strong> Hier gebeurt het! In plaats van terug te keren naar de tonica, buigt de harmonie af in een <em>bedrieglijke cadens</em>. Ineens mengt zich een warm, licht weemoedig gevoel door het nummer.
          </li>
          <li>
            <strong>Maat 4 – Subdominant (IV):</strong> De vierde maat sluit de vraag nog niet definitief af, maar voelt als een open ademteug – ideaal om naadloos weer terug te springen naar maat 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>De truc met het startpunt</h4>
          <p>
            Veel producers gebruiken precies dezelfde vier akkoorden, maar starten de loop gewoon op het 3e akkoord (de mineurparallel: <strong>vi – IV – I – V</strong>), zoals Toto in het refrein van <em>Africa</em>. Meteen klinkt dezelfde loop dramatischer en serieuzer (zoals in <em>Numb</em> van Linkin Park of <em>Save Tonight</em> van Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Mineurvariant (vi – IV – I – V) vergelijken</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadencer i popmusik</span>
        <h2>Hvorfor holder 4 akkorder til 1 000 verdenshits?</h2>
        <p class="article-lead">
          Fra The Beatles (<em>Let It Be</em>) via Adele (<em>Someone Like You</em>) til Green Day og Taylor Swift: Igen og igen møder vi præcis den samme formel: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hør formelen med det samme (i c-dur: C – G – Am – F):</h4>
          <p>Læg mærke til hvordan stemningen skifter fra takt til takt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Afspil popkadence (I – V – vi – IV)</button>
        </div>

        <h3>Psykologien bag de 4 takter</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – Tonika (I):</strong> Alt begynder stabilt, klart og velkendt. Vi ved umiddelbart hvor vi hører hjemme.
          </li>
          <li>
            <strong>Takt 2 – Dominant (V):</strong> Det opstår vidde og et første fremoverdriv.
          </li>
          <li>
            <strong>Takt 3 – Molparallel (vi):</strong> Her sker magien! I stedet for at gå tilbage til tonika svinger musikken af i en <em>skuffende slutning</em>. Pludselig blander en varm, lidt vemodig følelse sig ind i sangen.
          </li>
          <li>
            <strong>Takt 4 – Subdominant (IV):</strong> Lyt til overgangen fra fjerde takt tilbage til første takt. Subdominanten holder slutningen åben, så du får lyst til at høre forløbet igen.
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tricket med startpunktet</h4>
          <p>
            Mange producenter bruger præcis de samme fire akkorder, men starter kun runden på den tredje akkord (altså på molparallelen: <strong>vi – IV – I – V</strong>), som Toto gør i omkvædet på <em>Africa</em>. Straks lyder den samme gentagelse mere dramatisk og alvorlig (som i <em>Numb</em> af Linkin Park eller <em>Save Tonight</em> af Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Sammenlign molvariant (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenser i popmusikk</span>
        <h2>Hvorfor holder 4 akkorder til 1 000 verdenshits?</h2>
        <p class="article-lead">
          Fra The Beatles (<em>Let It Be</em>) via Adele (<em>Someone Like You</em>) til Green Day og Taylor Swift: Gang på gang møter vi nøyaktig den samme formelen: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hør formelen med én gang (i C-dur: C – G – Am – F):</h4>
          <p>Legg merke til hvordan stemningen skifter fra takt til takt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Spill av popkadens (I – V – vi – IV)</button>
        </div>

        <h3>Psykologien bak de 4 taktene</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – Tonika (I):</strong> Alt begynner stabilt, klart og velkjent. Vi vet umiddelbart hvor vi hører hjemme.
          </li>
          <li>
            <strong>Takt 2 – Dominant (V):</strong> Det oppstår vidde og et første fremoverdriv.
          </li>
          <li>
            <strong>Takt 3 – Mollparallell (vi):</strong> Her skjer magien! I stedet for å gå tilbake til tonika svinger musikken av i en <em>skuffende kadens</em>. Plutselig blander en varm, litt vemodig følelse seg inn i låten.
          </li>
          <li>
            <strong>Takt 4 – Subdominant (IV):</strong> Den fjerde takten løser ikke spørsmålet helt, men virker som et åpent innpust – perfekt for å hoppe sømløst rett tilbake til takt 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Trikset med startpunktet</h4>
          <p>
            Mange produsenter bruker nøyaktig de samme fire akkordene, men starter bare runden på den 3. akkorden (altså på mollparallellen: <strong>vi – IV – I – V</strong>), slik Toto gjør i refrenget på <em>Africa</em>. Straks låter den samme loopen mer dramatisk og alvorlig (som i <em>Numb</em> av Linkin Park eller <em>Save Tonight</em> av Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Sammenlign mollvariant (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonia w popie</span>
        <h2>Dlaczego 4 akordy napędzają 1000 przebojów?</h2>
        <p class="article-lead">
          Od The Beatles (<em>Let It Be</em>) po Adele (<em>Someone Like You</em>), Green Day i Taylor Swift — wciąż ta sama sekwencja wraca na szczyty list: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Posłuchaj formuły od razu (w C-dur: C – G – Am – F):</h4>
          <p>Wsłuchaj się, jak zmienia się emocja w każdym kolejnym takcie:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Posłuchaj popowego obiegu (I – V – vi – IV)</button>
        </div>

        <h3>Psychologia ukryta w czterech taktach</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 — Tonika (I):</strong> Wszystko startuje jasno, stabilnie i czytelnie. Ucho natychmiast wie, gdzie jest dom.
          </li>
          <li>
            <strong>Takt 2 — Dominanta (V):</strong> Otwiera horyzont i nadaje sprężysty ruch do przodu.
          </li>
          <li>
            <strong>Takt 3 — Moll równoległy (vi):</strong> To tutaj następuje emocjonalny zwrot! Zamiast wrócić wprost do domu, harmonia skręca w bok przez <em>kadencję zwodniczą</em>, wnosząc ciepłą zadumę.
          </li>
          <li>
            <strong>Takt 4 — Subdominanta (IV):</strong> Zamiast twardej kropki na końcu czwarty takt zostawia uchylone drzwi niczym głęboki wdech — idealnie, by bez szwu zacząć od początku!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zmiana punktu startowego</h4>
          <p>
            Wielu producentów bierze te same cztery akordy, ale zaczyna pętlę od trzeciego taktu (od mola równoległego: <strong>vi – IV – I – V</strong>), jak Toto w refrenie <em>Africa</em>. Atmosfera od razu staje się mroczniejsza i bardziej dramatyczna (jak w <em>Numb</em> Linkin Park albo <em>Save Tonight</em> Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Porównaj start od mola (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadence v popu</span>
        <h2>Proč stačí 4 akordy na 1 000 světových hitů?</h2>
        <p class="article-lead">
          Od Beatles (<em>Let It Be</em>) přes Adele (<em>Someone Like You</em>) až po Green Day a Taylor Swift: znovu a znovu potkáváme přesně tentýž vzorec: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hned si ten vzorec poslechni (v C dur: C – G – Am – F):</h4>
          <p>Všímej si, jak se nálada mění takt od taktu:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Přehrát popový postup (I – V – vi – IV)</button>
        </div>

        <h3>Psychologie čtyř taktů</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – tónika (I):</strong> Všechno začíná stabilně, jasně a důvěrně. Hned víme, kde jsme doma.
          </li>
          <li>
            <strong>Takt 2 – dominanta (V):</strong> Otevírá se prostor a vzniká první tah vpřed.
          </li>
          <li>
            <strong>Takt 3 – paralelní mollový akord (vi):</strong> Tady se děje kouzlo! Místo návratu na tóniku zahne hudba do <em>klamného závěru</em>. Do písně se najednou přimísí teplá, lehce teskná emoce.
          </li>
          <li>
            <strong>Takt 4 – subdominanta (IV):</strong> Čtvrtý takt otázku ještě definitivně neuzavře, ale působí jako otevřený nádech – ideální k plynulému skoku zpátky do taktu 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Trik s výchozím bodem</h4>
          <p>
            V mnoha produkcích zní přesně tytéž čtyři akordy, jen smyčka začíná na 3. akordu (tedy na paralelním mollovém akordu: <strong>vi – IV – I – V</strong>), jako Toto v refrénu písně <em>Africa</em>. Stejná smyčka hned zní dramatičtěji a vážněji (jako v <em>Numb</em> od Linkin Park nebo <em>Save Tonight</em> od Eagle-Eye Cherryho):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Porovnat s mollovou variantou (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Popta armoni</span>
        <h2>Neden 4 akor 1000 dünya hitini sırtlıyor?</h2>
        <p class="article-lead">
          The Beatles'tan (<em>Let It Be</em>) Adele'e (<em>Someone Like You</em>), Green Day'den Taylor Swift'e kadar tek bir formül her yerde karşımıza çıkar: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Formülü hemen dinle (Do majörde: C – G – Am – F):</h4>
          <p>Duygu renginin ölçü ölçü nasıl değiştiğine dikkat et:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Popun 4 akorunu dinle (I – V – vi – IV)</button>
        </div>

        <h3>Bu dört ölçüde gizlenen psikoloji</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1. Ölçü – Tonik (I):</strong> Her şey berrak, sağlam ve net başlar. Evin neresi olduğunu anında biliriz.
          </li>
          <li>
            <strong>2. Ölçü – Dominant (V):</strong> Ufku açar ve güçlü bir ileri ivme başlatır.
          </li>
          <li>
            <strong>3. Ölçü – İlgili minör (vi):</strong> İşte duygusal dönüm noktası! Armoni uslu uslu eve dönmek yerine bir <em>kırık kadansla</em> yön değiştirir ve nakaratın tam kalbine tatlı-acı bir dokunuş katar.
          </li>
          <li>
            <strong>4. Ölçü – Subdominant (IV):</strong> Kapıyı kapatmak yerine 4. ölçü derin bir nefes gibi açık kalır ve 1. ölçüyü sonsuz kez yeniden başlatmaya hazır bekler!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Başlangıç noktasını kaydırmak</h4>
          <p>
            Pek çok prodüktör birebir aynı dört akoru korur ama döngüyü 3. akordan (ilgili minörden: <strong>vi – IV – I – V</strong>) başlatır; Toto da <em>Africa</em>'nın nakaratında böyle yapar. Yürüyüş bir anda daha koyu, melankolik ve yoğun bir hale bürünür (Linkin Park – <em>Numb</em> veya <em>Save Tonight</em> gibi):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Minör başlangıçla karşılaştır (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Гармонія в поп-музиці</span>
        <h2>Чому 4 акорди живлять 1000 світових хітів?</h2>
        <p class="article-lead">
          Від The Beatles (<em>Let It Be</em>) до Адель (<em>Someone Like You</em>), Green Day та Тейлор Свіфт — одна й та сама формула знову й знову очолює чарти: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Почуй формулу просто зараз (у до мажорі: C – G – Am – F):</h4>
          <p>Прислухайся, як від такту до такту змінюється емоційний відтінок:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Послухати поп-формулу (I – V – vi – IV)</button>
        </div>

        <h3>Психологія всередині цих чотирьох тактів</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Такт 1 — Тоніка (I):</strong> Усе починається ясно, стійко й зрозуміло. Вухо миттєво фіксує, де наш дім.
          </li>
          <li>
            <strong>Такт 2 — Домінанта (V):</strong> Відкриває обрій і додає пружного руху вперед.
          </li>
          <li>
            <strong>Такт 3 — Паралельний мінор (vi):</strong> Ось і головний емоційний поворот! Замість прямого повернення додому гармонія звертає вбік через <em>перерваний каданс</em>, вплітаючи нотку теплого суму.
          </li>
          <li>
            <strong>Такт 4 — Субдомінанта (IV):</strong> Замість фінальної крапки четвертий такт лишає двері прочиненими, немов глибокий вдих — ідеально, щоб безшовно повернутися на початок кола!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Зсув точки відліку</h4>
          <p>
            Багато продюсерів беруть ті самі чотири акорди, але запускають петлю з третього такту (з паралельного мінору: <strong>vi – IV – I – V</strong>), як Toto у приспіві <em>Africa</em>. Миттєво атмосфера стає похмурішою й драматичнішою (як у <em>Numb</em> гурту Linkin Park або <em>Save Tonight</em> Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Порівняти мінорний старт (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">پاپ موسیقی کی ہارمونی</span>
        <h2>4 کورڈز نے 1,000 عالمی ہٹ گانے کیسے بنائے؟</h2>
        <p class="article-lead">
          دی بیٹلز (<em>Let It Be</em>) سے لے کر ایڈیل (<em>Someone Like You</em>)، گرین ڈے اور ٹیلر سوئفٹ تک — ایک فارمولا ہر جگہ ملتا ہے: <strong>I – V – vi – IV</strong>۔
        </p>

        <div class="article-highlight-box">
          <h4>فارمولا ابھی سنیں (C میجر میں: C – G – Am – F):</h4>
          <p>سنیں کہ ہر بار میں جذباتی رنگ کیسے بدلتا ہے:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ پاپ سلسلہ چلائیں (I – V – vi – IV)</button>
        </div>

        <h3>ان چار بارز کے اندر چھپی نفسیات</h3>
        <ul class="article-steps-list">
          <li><strong>بار 1 – ٹانک (I):</strong> سب کچھ واضح، مضبوط اور پُراعتماد شروع ہوتا ہے۔ ہمیں فوراً پتا چل جاتا ہے گھر کہاں ہے۔</li>
          <li><strong>بار 2 – ڈومیننٹ (V):</strong> افق کو کھولتا اور آگے بڑھنے کی تڑپ جگاتا ہے۔</li>
          <li><strong>بار 3 – متوازی مائنر (vi):</strong> یہاں جذباتی موڑ آتا ہے! سیدھا گھر لوٹنے کے بجائے ہارمونی <em>دھوکا دہی کیڈنس</em> سے گزر کر میٹھی حسرت بھر دیتی ہے۔</li>
          <li><strong>بار 4 – سب ڈومیننٹ (IV):</strong> دروازہ بند کرنے کے بجائے بار 4 گہری سانس کی طرح کھلا رہتا ہے — اور فوراً بار 1 میں لوٹنے کو تیار ہو جاتا ہے!</li>
        </ul>

        <div class="article-highlight-box">
          <h4>آغاز کا نقطہ گھمانا</h4>
          <p>بہت سے پروڈیوسر یہی چار کورڈز رکھتے ہیں مگر لوپ تیسرے کورڈ (متعلقہ مائنر: <strong>vi – IV – I – V</strong>) سے شروع کرتے ہیں، جیسے ٹوٹو <em>Africa</em> کے کورس میں۔ فوراً پورا ماحول گہرا اور ڈرامائی بن جاتا ہے (جیسے لنکن پارک کا <em>Numb</em>):</p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ مائنر آغاز لوپ سے موازنہ کریں (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">الهارمونية في موسيقى البوب</span>
        <h2>لماذا تحرّك 4 تآلفات 1,000 أغنية عالمية ناجحة؟</h2>
        <p class="article-lead">
          من The Beatles (<em>Let It Be</em>) إلى Adele (<em>Someone Like You</em>) و Green Day و Taylor Swift — صيغة واحدة تظهر في كل مكان: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>استمع للصيغة مباشرةً (في دو الكبير: C – G – Am – F):</h4>
          <p>أصغِ كيف يتبدّل اللون العاطفي من مازورة إلى أخرى:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ تشغيل تتابع البوب (I – V – vi – IV)</button>
        </div>

        <h3>علم النفس داخل تلك الموازير الأربع</h3>
        <ul class="article-steps-list">
          <li>
            <strong>المازورة 1 – درجة القرار (I):</strong> يبدأ كل شيء واضحاً وراسخاً لا لبس فيه. نعرف فوراً أين يقع البيت.
          </li>
          <li>
            <strong>المازورة 2 – الدرجة المسيطرة (V):</strong> تفتح الأفق وتضيف اندفاعاً واضحاً إلى الأمام.
          </li>
          <li>
            <strong>المازورة 3 – الصغير النسبي (vi):</strong> هنا تأتي الانعطافة العاطفية! فبدلاً من العودة المباشرة إلى البيت، تنعطف الهارمونية عبر <em>قفلة مخادعة</em>، فتمزج حنيناً دافئاً في اللازمة.
          </li>
          <li>
            <strong>المازورة 4 – تحت المسيطرة (IV):</strong> بدلاً من إغلاق الباب، تبقى المازورة الرابعة مفتوحة كنفَس عميق — لتنطلق بسلاسة تامة من جديد نحو المازورة الأولى!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>تدوير نقطة البداية</h4>
          <p>
            يحتفظ كثير من المنتجين بالتآلفات الأربعة نفسها لكنهم يبدأون الدورة من التآلف الثالث (الصغير النسبي: <strong>vi – IV – I – V</strong>)، مثل Toto في لازمة <em>Africa</em>. وفوراً تصبح الدورة أغمق وأكثر شجناً ودرامية (تماماً مثل <em>Numb</em> لـ Linkin Park أو <em>Save Tonight</em> لـ Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ قارن الدورة البادئة بالصغير (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenser i popmusiken</span>
        <h2>Varför räcker 4 ackord till 1 000 världshits?</h2>
        <p class="article-lead">
          Från The Beatles (<em>Let It Be</em>) via Adele (<em>Someone Like You</em>) till Green Day och Taylor Swift: gång på gång möter vi exakt samma formel, <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Lyssna direkt på formeln (i C-dur: C – G – Am – F):</h4>
          <p>Lyssna efter hur stämningen förändras från takt till takt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Spela popkadensen (I – V – vi – IV)</button>
        </div>

        <h3>Psykologin bakom de 4 takterna</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – tonika (I):</strong> Allt börjar stabilt, klart och välbekant. Vi vet direkt var vi är hemma.
          </li>
          <li>
            <strong>Takt 2 – dominant (V):</strong> Det öppnar sig, och ett första driv framåt uppstår.
          </li>
          <li>
            <strong>Takt 3 – parallelltonarten i moll (vi):</strong> Här händer det magiska! I stället för att gå tillbaka till tonikan viker musiken av till en <em>bedräglig kadens</em>. Plötsligt blandas en varm, lätt vemodig känsla in i låten.
          </li>
          <li>
            <strong>Takt 4 – subdominant (IV):</strong> Den fjärde takten besvarar inte frågan helt utan känns som en öppen inandning, perfekt för att hoppa tillbaka till takt 1 utan skarv!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tricket med startpunkten</h4>
          <p>
            Många producenter använder exakt samma fyra ackord men startar slingan på det tredje ackordet (alltså parallelltonarten i moll: <strong>vi – IV – I – V</strong>), som Toto gör i refrängen till <em>Africa</em>. Genast låter samma slinga mer dramatisk och allvarlig (som i <em>Numb</em> med Linkin Park eller <em>Save Tonight</em> med Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Jämför mollvarianten (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Αρμονία στην ποπ</span>
        <h2>Γιατί 4 συγχορδίες κινούν 1.000 παγκόσμιες επιτυχίες;</h2>
        <p class="article-lead">
          Από τους Beatles (<em>Let It Be</em>) ως την Adele (<em>Someone Like You</em>), τους Green Day και την Taylor Swift, μία συνταγή εμφανίζεται παντού: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Άκου αμέσως τη συνταγή (σε Ντο μείζονα: C – G – Am – F):</h4>
          <p>Πρόσεξε πώς αλλάζει το συναισθηματικό χρώμα από μέτρο σε μέτρο:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Παίξε την ποπ διαδοχή (I – V – vi – IV)</button>
        </div>

        <h3>Η ψυχολογία μέσα σε αυτά τα τέσσερα μέτρα</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Μέτρο 1 – τονική (I):</strong> Όλα ξεκινούν καθαρά, γειωμένα και αλάνθαστα. Ξέρουμε αμέσως πού είναι το σπίτι.
          </li>
          <li>
            <strong>Μέτρο 2 – δεσπόζουσα (V):</strong> Ανοίγει τον ορίζοντα και δίνει φρέσκια ώθηση προς τα εμπρός.
          </li>
          <li>
            <strong>Μέτρο 3 – σχετική ελάσσονα (vi):</strong> Εδώ είναι η συναισθηματική στροφή! Αντί να γυρίσει κατευθείαν στο σπίτι, η αρμονία κάνει μια παράκαμψη με <em>απατηλή πτώση</em> και βάζει ζεστή νοσταλγία στο ρεφρέν.
          </li>
          <li>
            <strong>Μέτρο 4 – υποδεσπόζουσα (IV):</strong> Το μέτρο 4 δεν κλείνει την πόρτα, μένει ανοιχτό σαν βαθιά ανάσα και οδηγεί ομαλά πίσω στο μέτρο 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Αν αλλάξεις το σημείο εκκίνησης</h4>
          <p>
            Πολλοί παραγωγοί κρατούν τις ίδιες τέσσερις συγχορδίες, αλλά ξεκινούν τη λούπα από την τρίτη (τη σχετική ελάσσονα: <strong>vi – IV – I – V</strong>), όπως οι Toto στο ρεφρέν του <em>Africa</em>. Αμέσως η λούπα γίνεται πιο σκοτεινή, πιο βαριά και πιο δραματική (όπως το <em>Numb</em> των Linkin Park ή το <em>Save Tonight</em> του Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Σύγκρινε τη λούπα με αρχή σε ελάσσονα (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonia popmusiikissa</span>
        <h2>Miksi 4 sointua kuljettaa 1 000 maailmanhittiä?</h2>
        <p class="article-lead">
          Beatlesista (<em>Let It Be</em>) Adeleen (<em>Someone Like You</em>), Green Dayhin ja Taylor Swiftiin – yksi kaava löytyy kaikkialta: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Kuuntele kaava heti (C-duurissa: C – G – Am – F):</h4>
          <p>Kuuntele, miten tunteen väri muuttuu tahdista toiseen:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Soita popin sointukulku (I – V – vi – IV)</button>
        </div>

        <h3>Neljän tahdin psykologia</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Tahti 1 – toonika (I):</strong> Kaikki alkaa selkeänä, vakaana ja erehtymättömänä. Tiedämme heti, missä koti on.
          </li>
          <li>
            <strong>Tahti 2 – dominantti (V):</strong> Avaa näkymän ja vie napakasti eteenpäin.
          </li>
          <li>
            <strong>Tahti 3 – rinnakkaismolli (vi):</strong> Tässä tunne kääntyy! Harmonia ei palaa suoraan kotiin, vaan kiertää <em>harhalopukkeen</em> kautta ja tuo kertosäkeeseen lämmintä nostalgiaa.
          </li>
          <li>
            <strong>Tahti 4 – subdominantti (IV):</strong> Tahti 4 ei sulje ovea, vaan jää auki kuin syvä hengenveto – ja palaa saumattomasti tahtiin 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lähtökohdan vaihtaminen</h4>
          <p>
            Monet tuottajat säilyttävät täsmälleen samat neljä sointua mutta aloittavat kierron 3. soinnusta (rinnakkaismollista: <strong>vi – IV – I – V</strong>), kuten Toto <em>Africa</em>-kappaleen kertosäkeessä. Kierrosta tulee heti tummempi, tunnelmallisempi ja dramaattisempi (kuten Linkin Parkin <em>Numb</em> tai Eagle-Eye Cherryn <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Vertaa mollista alkavaa kiertoa (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonia na música pop</span>
        <h2>Por que 4 acordes movem mil sucessos mundiais?</h2>
        <p class="article-lead">
          Dos Beatles (<em>Let It Be</em>) a Adele (<em>Someone Like You</em>), Green Day e Taylor Swift, uma fórmula aparece por toda parte: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Ouça a fórmula agora (em Dó maior: C – G – Am – F):</h4>
          <p>Ouça como a cor emocional muda de compasso em compasso:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Tocar a progressão pop (I – V – vi – IV)</button>
        </div>

        <h3>A psicologia desses quatro compassos</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Compasso 1 – tônica (I):</strong> tudo começa claro, firme e inconfundível. Sabemos na hora onde é a casa.
          </li>
          <li>
            <strong>Compasso 2 – dominante (V):</strong> abre o horizonte e dá um impulso nítido para a frente.
          </li>
          <li>
            <strong>Compasso 3 – relativa menor (vi):</strong> aqui está a virada emocional! Em vez de voltar direto para casa, a harmonia desvia por uma <em>cadência de engano</em> e mistura uma nostalgia quente ao refrão.
          </li>
          <li>
            <strong>Compasso 4 – subdominante (IV):</strong> em vez de fechar a porta, o compasso 4 fica aberto como uma respiração funda e emenda direto no compasso 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Mudar o ponto de partida</h4>
          <p>
            Muita gente que produz mantém exatamente esses quatro acordes, mas começa o loop no 3º acorde (a relativa menor: <strong>vi – IV – I – V</strong>), como o Toto no refrão de <em>Africa</em>. Na hora, o loop fica mais escuro, pensativo e dramático (como em <em>Numb</em>, do Linkin Park, ou <em>Save Tonight</em>, de Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Comparar loop com começo menor (vi – IV – I – V)</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">ポップスのハーモニー</span>
        <h2>なぜ4つのコードで、1,000曲もの世界的ヒットが？</h2>
        <p class="article-lead">
          ビートルズ（<em>「レット・イット・ビー」</em>）からアデル（<em>「サムワン・ライク・ユー」</em>）、グリーン・デイ、テイラー・スウィフトまで。どこにでも出てくる公式が<strong>I – V – vi – IV</strong>です。
        </p>

        <div class="article-highlight-box">
          <h4>さっそく聴いてみましょう（ハ長調：C – G – Am – F）：</h4>
          <p>1小節ごとに、気分の色が変わるのに耳をすませましょう：</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ ポップスの進行を聴く（I – V – vi – IV）</button>
        </div>

        <h3>4小節の中の心理</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1小節目 – トニック（I）：</strong>はっきりと、落ち着いて始まります。どこが家かが、すぐにわかります。
          </li>
          <li>
            <strong>2小節目 – ドミナント（V）：</strong>視界が開け、前へ進む勢いが加わります。
          </li>
          <li>
            <strong>3小節目 – 平行短調の和音（vi）：</strong>ここで気持ちが動きます！ まっすぐ家に帰らず、<em>偽終止</em>で寄り道をして、サビに温かい懐かしさを混ぜます。
          </li>
          <li>
            <strong>4小節目 – サブドミナント（IV）：</strong>扉を閉めずに、深呼吸のように開いたまま、また1小節目へなめらかに進みます！
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>始まりをずらす</h4>
          <p>
            同じ4つのコードのまま、3つ目のコード（平行短調）からループを始める作り手も多くいます（<strong>vi – IV – I – V</strong>）。TOTOの<em>「アフリカ」</em>のサビもこの形です。すると響きがすぐに暗く、物憂げに、劇的になります（リンキン・パークの<em>「ナム」</em>や、イーグル・アイ・チェリーの<em>「セイヴ・トゥナイト」</em>のように）。ちなみにJ-POPでは、IV – V – iii – vi（王道進行）もとてもよく使われます。
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ マイナーから始まるループと比べる（vi – IV – I – V）</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">팝 음악의 코드 진행</span>
        <h2>네 코드만으로 어떻게 히트곡 1,000개가 나올까요?</h2>
        <p class="article-lead">
          비틀스(<em>Let It Be</em>)부터 아델(<em>Someone Like You</em>), 그린 데이와 테일러 스위프트까지, 똑같은 공식을 자꾸 만나요: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>공식을 바로 들어 보세요 (다장조: C – G – Am – F):</h4>
          <p>마디마다 분위기가 어떻게 바뀌는지 귀 기울여 보세요:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 팝 코드 진행 (I – V – vi – IV) 재생</button>
        </div>

        <h3>네 마디에 담긴 심리</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1마디 – 으뜸화음 (I):</strong> 모든 것이 안정되고 또렷하고 익숙하게 시작돼요. 집이 어디인지 바로 알 수 있어요.
          </li>
          <li>
            <strong>2마디 – 딸림화음 (V):</strong> 공간이 넓어지고 처음으로 앞으로 나아가려는 힘이 생겨요.
          </li>
          <li>
            <strong>3마디 – 버금가온화음 (vi):</strong> 여기서 마법이 일어나요! 으뜸화음으로 돌아가는 대신 <em>거짓종지</em>처럼 옆길로 빠져요. 갑자기 따뜻하고 살짝 애틋한 감정이 노래에 섞여요.
          </li>
          <li>
            <strong>4마디 – 버금딸림화음 (IV):</strong> 네 번째 마디는 물음을 아직 다 풀지 않고, 숨을 들이쉰 채 열어 둬요. 그래서 1마디로 매끄럽게 되돌아가기에 딱 좋아요!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>시작하는 곳을 바꾸는 요령</h4>
          <p>
            많은 프로듀서가 똑같은 네 코드를 쓰면서 루프를 세 번째 코드, 곧 마이너 코드인 vi에서 시작해요(<strong>vi – IV – I – V</strong>). 토토도 <em>Africa</em> 후렴에서 그렇게 해요. 그러면 같은 루프가 바로 더 극적이고 진지하게 들려요. 린킨 파크의 <em>Numb</em>나 이글아이 체리의 <em>Save Tonight</em>이 그래요:
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ 마이너로 시작하는 버전 (vi – IV – I – V) 비교하기</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenciák a popzenében</span>
        <h2>Miért elég 4 akkord 1000 világslágerhez?</h2>
        <p class="article-lead">
          A Beatlestől (<em>Let It Be</em>) Adele-en át (<em>Someone Like You</em>) egészen a Green Dayig és Taylor Swiftig: újra meg újra pontosan ugyanazzal a képlettel találkozunk: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hallgasd meg a képletet (C-dúrban: C – G – Am – F):</h4>
          <p>Figyeld meg, hogyan változik a hangulat ütemről ütemre:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Popkadencia (I – V – vi – IV) lejátszása</button>
        </div>

        <h3>A 4 ütem lélektana</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1. ütem – tonika (I):</strong> minden stabilan, világosan és ismerősen kezdődik. Azonnal tudjuk, hol vagyunk otthon.
          </li>
          <li>
            <strong>2. ütem – domináns (V):</strong> kitágul a tér, és megjelenik az első előrelendület.
          </li>
          <li>
            <strong>3. ütem – a párhuzamos moll (vi):</strong> itt történik a varázslat! A zene nem tér vissza a tonikára, hanem <em>álzárlatba</em> kanyarodik. Hirtelen meleg, enyhén borongós érzés vegyül a dalba.
          </li>
          <li>
            <strong>4. ütem – szubdomináns (IV):</strong> a negyedik ütem még nem válaszolja meg végleg a kérdést, hanem úgy hat, mint egy nyitott belégzés – tökéletes ahhoz, hogy zökkenőmentesen visszaugorjunk az 1. ütemre!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>A kezdőpont trükkje</h4>
          <p>
            Sok producer pontosan ugyanezt a négy akkordot használja, de a kört egyszerűen a 3. akkordon indítja (tehát a párhuzamos mollon: <strong>vi – IV – I – V</strong>), ahogy a Toto is az <em>Africa</em> refrénjében. Ugyanaz a loop azonnal drámaibb és komolyabb lesz (mint a Linkin Park <em>Numb</em> vagy Eagle-Eye Cherry <em>Save Tonight</em> című dalában):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Mollváltozat (vi – IV – I – V) összehasonlítása</button>
        </div>
      </div>
    `
  }))
});
