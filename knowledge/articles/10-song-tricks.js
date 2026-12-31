// Lauscher • Wissen – articles/10-song-tricks
"use strict";

registerArticle({
  id: "art-song-tricks",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>",
  badgeClass: "badge-peach",
  title: text({
    "de": "Die besten Song-Eselsbrücken für Intervalle",
    "en": "Best Song Cues for Recognizing Intervals",
    "fr": "Les meilleurs airs repères pour les intervalles",
    "es": "Las mejores canciones de referencia para los intervalos",
    "it": "Le migliori canzoni di riferimento per gli intervalli",
    "nl": "De beste nummers als ezelsbruggetje voor het herkennen van intervallen",
    "da": "De bedste huskeregler for intervaller",
    "no": "De beste låt-huskereglene for intervaller",
    "pl": "Ściągawka melodii do interwałów",
    "cs": "Nejlepší písničkové pomůcky pro intervaly",
    "tr": "Aralıklar için en iyi referans şarkılar",
    "uk": "Шпаргалка мелодій для інтервалів",
    "ur": "انٹرولز پہچاننے کے لیے مشہور دھنوں کے اشارے",
    "ar": "أفضل الأغاني الدليلية لتمييز المسافات",
    sv: "De bästa låtarna att känna igen intervall med",
    el: "Τα καλύτερα τραγούδια για να αναγνωρίζεις διαστήματα",
    fi: "Parhaat laulut intervallien tunnistamiseen",
    pt: "As melhores músicas para reconhecer intervalos",
    ja: "音程を覚える、おすすめの曲",
    ko: "음정을 외우기 좋은 노래들",
    hu: "A legjobb dalkezdetek a hangközökhöz"
  }),
  subtitle: text({
    "de": "Von Star Wars bis zu den Simpsons",
    "en": "From the Jaws motif to Star Wars and The Simpsons",
    "fr": "Des Dents de la mer à Star Wars, Frère Jacques et Les Simpson",
    "es": "De «Tiburón» a Star Wars, «Martinillo» y Los Simpson",
    "it": "Da «Lo squalo» a Star Wars, «Fra Martino» e I Simpson",
    "nl": "Van het Jaws-motief tot Star Wars en The Simpsons",
    "da": "Fra Dødens gab til Star Wars og The Simpsons",
    "no": "Fra Haisommer til Star Wars og The Simpsons",
    "pl": "Od „Szczęk” po „Gwiezdne wojny” i „Simpsonów”",
    "cs": "Od Čelistí přes Hvězdné války až po Simpsonovy",
    "tr": "«Jaws»tan Star Wars'a, «Daha Dün Annemizin» ve The Simpsons'a",
    "uk": "Від «Щелеп» до «Зоряних воєн» і «Сімпсонів»",
    "ur": "Jaws کے سسپنس سے لے کر Star Wars اور The Simpsons تک",
    "ar": "من لحن Jaws إلى Star Wars و The Simpsons",
    sv: "Från hajmotivet till Star Wars och Simpsons",
    el: "Από το μοτίβο του «Jaws» ως το Star Wars και τους Simpsons",
    fi: "Tappajahain motiivista Tähtien sotaan ja Simpsoneihin",
    pt: "Do motivo de Tubarão a Star Wars e Os Simpsons",
    ja: "「ジョーズ」から「スター・ウォーズ」「ザ・シンプソンズ」まで",
    ko: "죠스부터 스타워즈, 심슨 가족까지",
    hu: "A Star Warstól a Simpson családig"
  }),
  tag: text({
    "de": "Praxis-Guide",
    "en": "Practice Guide",
    "fr": "Méthode pratique",
    "es": "Método práctico",
    "it": "Metodo pratico",
    "nl": "Praktijkgids",
    "da": "Praksisguide",
    "no": "Praksisguide",
    "pl": "Skojarzenia",
    "cs": "Praktický průvodce",
    "tr": "Pratik yöntem",
    "uk": "Пам’ятки",
    "ur": "عملی رہنمائی",
    "ar": "دليل التمرين",
    sv: "Praktisk guide",
    el: "Πρακτικός οδηγός",
    fi: "Käytännön opas",
    pt: "Guia prático",
    ja: "練習のヒント",
    ko: "실전 안내",
    hu: "Gyakorlati útmutató"
  }),
  render: variants({
    de: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Merkhilfen fürs Training</span>
        <h2>Intervalle erkennen mit Liedanfängen</h2>
        <p class="article-lead">
          Der schnellste Weg, ein Intervall im Alltag sofort zu erkennen, ist ein vertrautes Lied im Kopf, in dessen Anfang genau dieser Tonsprung steckt. Bei „Happy Birthday“, „Seven Nation Army“ und „Morgen kommt der Weihnachtsmann“ wiederholt sich erst der Ton, dann kommt der Sprung. Hier ist der Spickzettel für die wichtigsten Sprünge aufwärts:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Sekunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Der weiße Hai (Jaws)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Große Sekunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Alle meine Entchen</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Terz (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Große Terz (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>Oh When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Quarte (P4)</strong>
              <span>Harry Potter / Brautchor (Treulich geführt)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>Die Simpsons („The Simp-sons“)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Quinte (P5)</strong>
              <span>Star Wars / Morgen kommt der Weihnachtsmann</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Große Sexte (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Hören</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Oktave (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Hören</button>
          </div>
        </div>
      </div>
    `,
    en: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Memory Anchors</span>
        <h2>Spot Intervals Instantly With Famous Openings</h2>
        <p class="article-lead">
          The fastest mental shortcut for identifying any leap is anchoring it to the opening of an unforgettable melody. In “Happy Birthday,” “Seven Nation Army” and “Twinkle, Twinkle, Little Star,” the first note repeats before the leap. Here is your ascending cheat sheet:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Minor 2nd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws Theme / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Major 2nd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Minor 3rd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Major 3rd (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 4th (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritone (TT)</strong>
              <span>The Simpsons (“The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 5th (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Major 6th (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Listen</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect Octave (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Listen</button>
          </div>
        </div>
      </div>
    `,
    nl: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Geheugensteuntjes</span>
        <h2>Herken intervallen direct aan bekende beginmelodieën</h2>
        <p class="article-lead">
          De snelste mentale geheugensteun om elke toonsprong te herkennen, is hem koppelen aan het begin van een onvergetelijke melodie. Bij “Happy Birthday”, “Seven Nation Army” en “Altijd is Kortjakje ziek” wordt de eerste toon eerst herhaald, daarna komt de sprong. Hier is je spiekbriefje voor stijgende intervallen:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine secunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws-thema / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Grote secunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Vader Jacob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Grote terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwart (P4)</strong>
              <span>Harry Potter / Bruidsmars</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>The Simpsons (“The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwint (P5)</strong>
              <span>Star Wars / Altijd is Kortjakje ziek</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Grote sext (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Rein octaaf (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Luister</button>
          </div>
        </div>
      </div>
    `,
    da: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler</span>
        <h2>Genkend intervaller straks på kendte sangindledninger</h2>
        <p class="article-lead">
          Tænk på begyndelsen af en melodi, du kender. Syng kun det første spring. Prøv så at synge det fra en anden begyndelsestone. Her er nogle melodier, der kan hjælpe dig med at huske intervaller opad.
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Lille sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Dødens gab-temaet / Den rosa panteren</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Fader Jakob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Lille terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (P4)</strong>
              <span>Harry Potter / Brudekoret</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>The Simpsons (»The Simp-sons«) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (P5)</strong>
              <span>Star Wars / Blinke, blinke, stjernelille</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekst (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Lyt</button>
          </div>
        </div>
      </div>
    `,
    no: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler</span>
        <h2>Kjenn igjen intervaller straks på kjente sangåpninger</h2>
        <p class="article-lead">
          Den raskeste mentale snarveien for å gjenkjenne ethvert tonesprang er å koble det til begynnelsen av en uforglemmelig melodi. I «Happy Birthday», «Seven Nation Army» og «Blinke, blinke stjernelill» gjentas den første tonen før spranget kommer. Her er jukselappen din for oppadgående intervaller:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Haisommer-temaet / Den rosa panteren</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Fader Jakob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (P4)</strong>
              <span>Harry Potter / Brudekoret</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (P5)</strong>
              <span>Star Wars / Blinke, blinke stjernelill</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekst (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Lytt</button>
          </div>
        </div>
      </div>
    `,
    fr: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ancrages mélodiques</span>
        <h2>Reconnaître les intervalles grâce aux débuts célèbres</h2>
        <p class="article-lead">
          L’astuce mentale la plus rapide pour identifier un saut est de le rattacher au début d’un thème inoubliable. Dans « Joyeux Anniversaire », « Seven Nation Army », « La Marseillaise » et « Ah ! vous dirai-je, maman », la première note se répète avant le saut. Voici ton antisèche ascendante :
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconde mineure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Les Dents de la mer (Jaws) / La Panthère rose</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Seconde majeure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Frère Jacques / Joyeux Anniversaire</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tierce mineure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tierce majeure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarte juste (P4)</strong>
              <span>La Marseillaise / Harry Potter / Marche nuptiale (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Triton (TT)</strong>
              <span>Les Simpson (« The Simp-sons ») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinte juste (P5)</strong>
              <span>Star Wars / Ah ! vous dirai-je, maman</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sixte majeure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Octave juste (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Écouter</button>
          </div>
        </div>
      </div>
    `,
    es: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Anclajes melódicos</span>
        <h2>Reconocer intervalos gracias a comienzos famosos</h2>
        <p class="article-lead">
          El truco mental más rápido para identificar un salto es asociarlo al comienzo de un tema inolvidable. En «Cumpleaños feliz», «Seven Nation Army», «La Marsellesa» y «Estrellita, ¿dónde estás?», la primera nota se repite antes del salto. Aquí tienes tu chuleta ascendente:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Segunda menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Tiburón (Jaws) / La Pantera Rosa</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Segunda mayor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Martinillo / Cumpleaños feliz</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercera menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercera mayor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Cuarta justa (P4)</strong>
              <span>La Marsellesa / Harry Potter / Marcha nupcial (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritono (TT)</strong>
              <span>Los Simpson («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta justa (P5)</strong>
              <span>Star Wars / Estrellita, ¿dónde estás?</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sexta mayor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Octava justa (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Escuchar</button>
          </div>
        </div>
      </div>
    `,
    it: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ancoraggi melodici</span>
        <h2>Riconoscere gli intervalli grazie a incipit famosi</h2>
        <p class="article-lead">
          Il trucco mentale più rapido per identificare un salto è associarlo all’inizio di un tema indimenticabile. In «Tanti auguri a te», «Seven Nation Army», «La Marsigliese» e «Twinkle, Twinkle, Little Star» la prima nota si ripete prima del salto. Ecco il tuo promemoria ascendente:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconda minore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws (Lo squalo) / La Pantera Rosa</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Seconda maggiore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Fra Martino / Tanti auguri a te (Happy Birthday)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Terza minore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Terza maggiore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarta giusta (P4)</strong>
              <span>La Marsigliese / Harry Potter / Marcia nuziale (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritono (TT)</strong>
              <span>I Simpson («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta giusta (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sesta maggiore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ottava giusta (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Ascolta</button>
          </div>
        </div>
      </div>
    `,
    pl: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kotwice słuchowe</span>
        <h2>Rozpoznawaj interwały natychmiast dzięki znanym motywom</h2>
        <p class="article-lead">
          Najszybsza droga do zapamiętania każdego skoku to skojarzenie go z początkiem niezapomnianej melodii. W „Happy Birthday”, „Seven Nation Army” i „Twinkle, Twinkle, Little Star” pierwsza nuta najpierw się powtarza, a dopiero potem jest skok. Oto Twoja ściągawka dla interwałów w górę:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Sekunda mała (2m)</strong>
              <span>Motyw „Szczęk” (Jaws) / „Różowa Pantera”</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sekunda wielka (2w)</strong>
              <span>Happy Birthday / Panie Janie</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercja mała (3m)</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercja wielka (3w)</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwarta czysta (P4)</strong>
              <span>Harry Potter / Marsz weselny Wagnera</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tryton (TT)</strong>
              <span>Simpsonowie („The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwinta czysta (P5)</strong>
              <span>Gwiezdne wojny / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Seksta wielka (6w)</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Oktawa czysta (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Odtwórz</button>
          </div>
        </div>
      </div>
    `,
    cs: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pomůcky pro trénink</span>
        <h2>Poznávání intervalů podle začátků písní</h2>
        <p class="article-lead">
          Nejrychlejší cesta, jak interval hned poznat, je známá píseň v hlavě, na jejímž začátku právě tento skok zazní. V písních „Hodně štěstí, zdraví“, „Seven Nation Army“ a „Twinkle, Twinkle, Little Star“ se tón nejdřív zopakuje a teprve pak přijde skok. Tady je tahák na nejdůležitější intervaly směrem nahoru:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Malá sekunda (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong> <span>Čelisti</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Velká sekunda (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong> <span>Kočka leze dírou / Hodně štěstí, zdraví</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Malá tercie (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong> <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Velká tercie (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong> <span>Ovčáci, čtveráci / Oh When the Saints</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá kvarta (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P4") : "P4"})</strong> <span>Chodíme, chodíme / Svatební pochod (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritón (TT)</strong> <span>Simpsonovi („The Simp-sons“)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá kvinta (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P5") : "P5"})</strong> <span>Hvězdné války / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Velká sexta (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong> <span>U panského dvora / My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá oktáva (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P8") : "P8"})</strong> <span>Sil jsem proso / Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Poslechnout</button>
          </div>
        </div>
      </div>
    `,
    tr: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Melodik çapalar</span>
        <h2>Ünlü başlangıçlarla aralıkları tanımak</h2>
        <p class="article-lead">
          Bir atlayışı tanımanın en hızlı zihinsel yolu, onu unutulmaz bir temanın başlangıcıyla eşleştirmektir. «İyi ki Doğdun», «Seven Nation Army», «La Marseillaise» ve «Daha Dün Annemizin» önce ilk notayı tekrarlar, atlayış sonra gelir. İşte çıkıcı aralıklar için cep rehberin:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Küçük ikili (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws / Pembe Panter</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Büyük ikili (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Frère Jacques / İyi ki Doğdun (Happy Birthday)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Küçük üçlü (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Büyük üçlü (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam dörtlü (P4)</strong>
              <span>La Marseillaise / Harry Potter / Düğün Marşı (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Triton (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam beşli (P5)</strong>
              <span>Star Wars / Daha Dün Annemizin (Twinkle, Twinkle)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Büyük altılı (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam sekizli / Oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Dinle</button>
          </div>
        </div>
      </div>
    `,
    uk: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Слухові якорі</span>
        <h2>Миттєво впізнавай інтервали за знайомими мотивами</h2>
        <p class="article-lead">
          Найшвидший спосіб запам’ятати будь-який стрибок — прив’язати його до початку незабутньої мелодії. У «Happy Birthday», «Seven Nation Army» і «Twinkle, Twinkle, Little Star» перша нота спершу повторюється, а вже потім іде стрибок. Ось твоя шпаргалка для висхідних інтервалів:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Мала секунда (m2)</strong>
              <span>Тема «Щелепи» (Jaws) / «Рожева пантера»</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Велика секунда (M2)</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Мала терція (m3)</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Велика терція (M3)</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста кварта (P4)</strong>
              <span>Гаррі Поттер / Весільний марш Вагнера</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Тритон (TT)</strong>
              <span>Сімпсони («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста квінта (P5)</strong>
              <span>Зоряні війни / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Велика секста (M6)</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста октава (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Слухати</button>
          </div>
        </div>
      </div>
    `,
    ur: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">یادداشت کے لنگر</span>
        <h2>مشہور گانوں کے آغاز سے فوراً انٹرول پہچانیں</h2>
        <p class="article-lead">
          کسی بھی سُر کی چھلانگ پہچاننے کا تیز ترین طریقہ اسے کسی یادگار دھن کے آغاز سے جوڑ لینا ہے۔ “Happy Birthday”، “Seven Nation Army” اور “Twinkle, Twinkle, Little Star” میں پہلا سُر دہرایا جاتا ہے، چھلانگ اس کے بعد آتی ہے۔ چڑھتے انٹرولز کا فوری نقشہ یہ ہے:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>مائنر سیکنڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws تھیم / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>میجر سیکنڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مائنر تھرڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>میجر تھرڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ فورتھ (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ٹرائی ٹون (TT)</strong>
              <span>The Simpsons / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ ففتھ (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>میجر سکستھ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ آکٹیو (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ سنیں</button>
          </div>
        </div>
      </div>
    `,
    ar: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">مرتكزات الذاكرة</span>
        <h2>تعرّف إلى المسافات فوراً عبر افتتاحيات شهيرة</h2>
        <p class="article-lead">
          أسرع اختصار ذهني لتحديد أي قفزة هو ربطها ببداية لحن لا يُنسى. في «Happy Birthday» و«Seven Nation Army» و«Twinkle, Twinkle, Little Star» تتكرر النغمة الأولى قبل القفزة. إليك بطاقتك السريعة للمسافات الصاعدة:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ثانية صغيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>لحن Jaws / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثانية كبيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثالثة صغيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثالثة كبيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>رابعة تامة (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ترايتون (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>خامسة تامة (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>سادسة كبيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>أوكتاف تام (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ استمع</button>
          </div>
        </div>
      </div>
    `,
    sv: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Minnesregler för träningen</span>
        <h2>Känn igen intervall på hur låtar börjar</h2>
        <p class="article-lead">
          Det snabbaste sättet att direkt känna igen ett intervall är en välbekant låt i huvudet där just det språnget finns i början. I ”Happy Birthday”, ”Seven Nation Army” och ”Blinka lilla stjärna” upprepas den första tonen innan språnget kommer. Här är fusklappen för de viktigaste sprången uppåt:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Hajen (Jaws)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Broder Jakob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>Oh When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (P4)</strong>
              <span>Harry Potter / Bröllopsmarschen (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>Simpsons (”The Simp-sons”)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (P5)</strong>
              <span>Star Wars / Blinka lilla stjärna</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sext (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Lyssna</button>
          </div>
        </div>
      </div>
    `,
    el: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Άγκυρες μνήμης</span>
        <h2>Αναγνώρισε αμέσως διαστήματα από γνωστές αρχές τραγουδιών</h2>
        <p class="article-lead">
          Ο πιο γρήγορος δρόμος για να αναγνωρίσεις ένα πήδημα είναι να το δέσεις με την αρχή μιας αξέχαστης μελωδίας. Στα «Happy Birthday», «Seven Nation Army» και «Φεγγαράκι μου λαμπρό» η πρώτη νότα επαναλαμβάνεται πριν από το πήδημα. Εδώ είναι το σκονάκι σου για ανιόντα διαστήματα:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Μικρή δευτέρα (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Θέμα του «Jaws» / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Μεγάλη δευτέρα (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Μικρή τρίτη (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Μεγάλη τρίτη (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Καθαρή τετάρτη (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Τρίτονο (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Καθαρή πέμπτη (P5)</strong>
              <span>Star Wars / Φεγγαράκι μου λαμπρό</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Μεγάλη έκτη (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Άκου</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Καθαρή οκτάβα (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Άκου</button>
          </div>
        </div>
      </div>
    `,
    fi: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Muistiankkurit</span>
        <h2>Tunnista intervallit heti kuuluisista aluista</h2>
        <p class="article-lead">
          Nopein muistikikka minkä tahansa hypyn tunnistamiseen on ankkuroida se unohtumattoman melodian alkuun. Kappaleissa ”Paljon onnea vaan”, ”Seven Nation Army” ja ”Tuiki, tuiki, tähtönen” ensimmäinen sävel toistuu ennen hyppyä. Tässä on nousevien intervallien lunttilappu:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Pieni sekunti (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Tappajahai / Vaaleanpunainen pantteri</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Suuri sekunti (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Paljon onnea vaan / Jaakko kulta</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Pieni terssi (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Suuri terssi (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvartti (P4)</strong>
              <span>Harry Potter / Wagnerin häämarssi</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>Simpsonit (”The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvintti (P5)</strong>
              <span>Tähtien sota / Tuiki, tuiki, tähtönen</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Suuri seksti (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas oktaavi (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Kuuntele</button>
          </div>
        </div>
      </div>
    `,
    pt: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Âncoras de memória</span>
        <h2>Reconheça intervalos na hora com começos famosos</h2>
        <p class="article-lead">
          O atalho mental mais rápido para reconhecer um salto é ligá-lo ao começo de uma melodia inesquecível. Em “Parabéns pra você”, “Seven Nation Army” e “Brilha, brilha, estrelinha”, a primeira nota se repete antes do salto. Aqui está a sua cola para intervalos ascendentes:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>2ª menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Tema de Tubarão / A Pantera Cor-de-Rosa</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2ª maior (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Parabéns pra você (2ª → 3ª nota) / Noite feliz</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3ª menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3ª maior (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4ª justa (4J)</strong>
              <span>Hino Nacional Brasileiro / Harry Potter</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Trítono (TT)</strong>
              <span>Os Simpsons (“The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5ª justa (5J)</strong>
              <span>Star Wars / Brilha, brilha, estrelinha</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>6ª maior (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>8ª justa (8J)</strong>
              <span>Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Ouvir</button>
          </div>
        </div>
      </div>
    `,
    ja: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">記憶の手がかり</span>
        <h2>有名な出だしで、音程をすぐに見つける</h2>
        <p class="article-lead">
          音程をいちばん早く見分けるコツは、忘れられないメロディの出だしと結びつけることです。「Seven Nation Army」と「きらきら星」では、最初の音がくり返されてから跳躍します。上行の音程の早見表です：
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>短2度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"}）</strong>
              <span>「ジョーズ」のテーマ／「エリーゼのために」（下がって戻る形）</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>長2度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"}）</strong>
              <span>「チューリップ」／「かえるの合唱」</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>短3度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"}）</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>長3度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"}）</strong>
              <span>「聖者の行進」／「雨にぬれた朝」</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全4度（P4）</strong>
              <span>「蛍の光」／「赤とんぼ」</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>トライトーン（TT）</strong>
              <span>「ザ・シンプソンズ」／「マリア」（ウエスト・サイド・ストーリー）</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全5度（P5）</strong>
              <span>「スター・ウォーズ」／「きらきら星」（2音目から3音目）</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>長6度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"}）</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全8度・オクターブ（P8）</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ 聴く</button>
          </div>
        </div>
      </div>
    `,
    ko: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">연습에 도움이 되는 기억법</span>
        <h2>노래의 첫머리로 음정 알아듣기</h2>
        <p class="article-lead">
          평소에 음정을 바로 알아듣는 가장 빠른 방법은, 첫머리에 바로 그 도약이 나오는 익숙한 노래를 머릿속에 두는 거예요. “생일 축하합니다”, “Seven Nation Army”, “작은 별”에서는 첫 음이 되풀이된 다음에 도약이 나와요. 위로 가는 중요한 음정을 한눈에 볼 수 있게 모았어요.
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>단2도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>죠스</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>장2도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>학교종(솔 → 라) / 생일 축하합니다</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>단3도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>장3도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>성자의 행진 / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전4도 (P4)</strong>
              <span>애국가 / 바그너 결혼 행진곡</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>트라이톤 (TT)</strong>
              <span>심슨 가족 / 마리아 (웨스트 사이드 스토리)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전5도 (P5)</strong>
              <span>작은 별 / 스타워즈</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>장6도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전8도 (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ 듣기</button>
          </div>
        </div>
      </div>
    `,
    hu: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Emlékeztetők a gyakorláshoz</span>
        <h2>Hangközök felismerése dalkezdetekről</h2>
        <p class="article-lead">
          Egy hangközt úgy ismersz fel leggyorsabban, ha a fejedben van egy ismerős dal, amelynek az elején pontosan ez az ugrás szerepel. A „Happy Birthday”, a „Seven Nation Army” és az „Ábécédé, rajtam kezdé” előbb megismétli az első hangot, és csak utána ugrik. Itt a puska a legfontosabb felfelé lépő hangközökhöz:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kis szekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "k2"})</strong>
              <span>A cápa (főtéma)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Nagy szekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "N2"})</strong>
              <span>János bácsi / Happy Birthday</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kis terc (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "k3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Nagy terc (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "N3"})</strong>
              <span>Boci, boci tarka / Oh When the Saints</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta kvart (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P4") : "T4"})</strong>
              <span>Harry Potter / Nászinduló</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritónusz (TT)</strong>
              <span>A Simpson család („The Simp-sons”)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta kvint (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P5") : "T5"})</strong>
              <span>Star Wars / Ábécédé, rajtam kezdé</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Nagy szext (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "N6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta oktáv (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P8") : "T8"})</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Meghallgatás</button>
          </div>
        </div>
      </div>
    `
  })
});
