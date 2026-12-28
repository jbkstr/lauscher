// Lauscher • Wissen – articles/08-minor-plagal
"use strict";

registerArticle({
  id: "art-minor-plagal",
  icon: variants({de: articleIcon("minor-chord"), default: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>"}),
  badgeClass: "badge-lilac",
  title: text({
    "de": "Der Gänsehaut-Trick: Moll-Subdominante (iv → I)",
    "en": "The Goosebump Move: Minor iv → I",
    "fr": "L’effet frisson : Sous-dominante mineure iv → I",
    "es": "El efecto escalofrío: subdominante menor iv → I",
    "it": "L’effetto brivido: sottodominante minore iv → I",
    "nl": "De kippenveltruc: mineur-subdominant (iv → I)",
    "da": "Gåsehudstricket: Molsubdominant (iv → I)",
    "no": "Gåsehudtrikset: Mollsubdominant (iv → I)",
    "pl": "Chwyt na gęsią skórkę: molowe iv → I",
    "cs": "Trik na husí kůži: mollová subdominanta (iv → I)",
    "tr": "Tüyleri diken diken eden etki: minör subdominant iv → I",
    "uk": "Хід до мурашок: мінорна iv → I",
    "ur": "رونگٹے کھڑے کرنے والی چال: مائنر iv → I",
    "ar": "حركة القشعريرة: الصغير iv → I",
    sv: "Gåshudstricket: moll-iv → I",
    el: "Η κίνηση που φέρνει ανατριχίλα: iv → I",
    fi: "Kylmien väreiden sointukulku: molli-iv → I",
    pt: "O acorde do arrepio: iv menor → I",
    ja: "鳥肌の立つ進行：短調のivからIへ",
    ko: "소름 돋는 비결: 단조의 버금딸림화음 (iv → I)",
    hu: "A libabőrös trükk: moll szubdomináns (iv → I)"
  }),
  subtitle: text({
    "de": "Von den Beatles bis Radiohead & Disney: Wenn Dur kurz wehmütig wird",
    "en": "From The Beatles to Radiohead & Disney: major harmony turns bittersweet",
    "fr": "Des Beatles à Radiohead & Disney : quand le majeur devient doux-amer",
    "es": "De los Beatles a Radiohead y Disney: cuando el mayor se vuelve agridulce",
    "it": "Dai Beatles ai Radiohead e a Disney: quando il maggiore si fa agrodolce",
    "nl": "Van The Beatles tot Radiohead & Disney: als majeur even bitterzoet wordt",
    "da": "Fra The Beatles til Radiohead og Disney: Når dur bliver kortvarig vemodig",
    "no": "Fra The Beatles til Radiohead og Disney: Når dur blir kortvarig vemodig",
    "pl": "Od The Beatles po Radiohead i Disneya: jak dur nabiera słodkiej nostalgii",
    "cs": "Od Beatles přes Radiohead po Disneyho: když dur na chvíli posmutní",
    "tr": "Beatles'tan Radiohead'e ve Disney'e: majör tatlı-acıya dönüştüğünde",
    "uk": "Від The Beatles до Radiohead і Disney: як мажор раптом набуває солодкої ностальгії",
    "ur": "دی بیٹلز سے ریڈیو ہیڈ اور ڈزنی تک: جب میجر ہارمونی میٹھی اداسی میں ڈھل جائے",
    "ar": "من The Beatles إلى Radiohead وديزني: حين تكتسي الهارمونية الكبيرة بشجن حلو ومُر",
    sv: "Från The Beatles till Radiohead & Disney: när dur plötsligt blir bitterljuvt",
    el: "Από τους Beatles ως τους Radiohead και την Disney: η μείζονα γίνεται γλυκόπικρη",
    fi: "Beatlesista Radioheadiin ja Disneyyn: duuri muuttuu haikeaksi",
    pt: "Dos Beatles a Radiohead e Disney: a harmonia maior fica agridoce",
    ja: "ビートルズからレディオヘッド、ディズニーまで：長調がほろ苦くなる瞬間",
    ko: "비틀스부터 라디오헤드, 디즈니까지: 장조가 잠깐 애틋해질 때",
    hu: "A Beatlestől a Radioheaden át a Disneyig: amikor a dúr egy pillanatra elborong"
  }),
  tag: text({
    "de": "Songwriting-Geheimnis",
    "en": "Songwriting Secret",
    "fr": "Secret de composition",
    "es": "Secreto de composición",
    "it": "Segreto di composizione",
    "nl": "Songwriting-geheim",
    "da": "Sangskriverhemmelighed",
    "no": "Låtskriverhemmelighet",
    "pl": "Sekret songwritingu",
    "cs": "Tajemství psaní písní",
    "tr": "Beste sırrı",
    "uk": "Секрет сонграйтингу",
    "ur": "کمپوزیشن کا راز",
    "ar": "سرّ التأليف",
    sv: "Låtskrivarhemlighet",
    el: "Μυστικό τραγουδοποιίας",
    fi: "Laulunteon salaisuus",
    pt: "Segredo de compositor",
    ja: "作曲の秘密",
    ko: "곡 쓰기의 비밀",
    hu: "A dalírás titka"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonische Farben</span>
        <h2>Der schönste Akkordwechsel der Popgeschichte?</h2>
        <p class="article-lead">
          Stell dir einen warmen Sommertag vor (Dur-Tonika <strong>I</strong>), es zieht eine helle Wolke auf (Subdominante <strong>IV</strong>) – und plötzlich färbt sich der Himmel für einen Augenblick golden-melancholisch, bevor die Sonne wieder durchbricht.
        </p>

        <h3>Was passiert bei IV → iv → I?</h3>
        <p>
          In C-Dur ist die Subdominante ein <strong>F-Dur-Akkord (F – A – C)</strong>. Wenn wir nun den mittleren Ton <strong>A</strong> um einen halben Ton nach unten auf <strong>As</strong> absenken, wird daraus <strong>F-Moll (iv)</strong>. Dieser Ton <strong>As</strong> ist aus C-Moll „ausgeliehen“ und gleitet danach butterweich weiter hinab zum <strong>G</strong> des C-Dur-Akkords (<strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Höre den direkten Vergleich:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Normal: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Mit Moll-Trick: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Berühmte Songs mit genau diesem Effekt</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – „In My Life“</strong></li>
          <li><strong>Radiohead – „Creep“</strong> (die kompletten Strophen und der Refrain: G – H – C – Cm)</li>
          <li><strong>Oasis – „Don’t Look Back in Anger“</strong> (vor dem Ende des Refrains)</li>
          <li><strong>Green Day – „Wake Me Up When September Ends“</strong></li>
        </ul>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonic Color</span>
        <h2>Pop Music’s Most Heartfelt Chord Change?</h2>
        <p class="article-lead">
          Picture a sunny summer afternoon (major Tonic <strong>I</strong>), a bright cloud drifting across (Subdominant <strong>IV</strong>) — and for one poignant moment the light turns golden and nostalgic before sunshine returns.
        </p>

        <h3>What Happens in IV → iv → I?</h3>
        <p>
          In C Major, the Subdominant is an <strong>F Major triad (F – A – C)</strong>. Lower its middle note <strong>A</strong> down a semitone to <strong>Ab</strong> and it turns into <strong>F Minor (iv)</strong>. That borrowed <strong>Ab</strong> comes from C parallel minor and glides seamlessly downward onto <strong>G</strong> in C Major (creating a velvety chromatic line: <strong>A → Ab → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hear the side-by-side comparison:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Standard: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Minor Trick: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Iconic Songs Built Around This Move</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – “In My Life”</strong></li>
          <li><strong>Radiohead – “Creep”</strong> (the entire verse and chorus loop: G – B – C – Cm)</li>
          <li><strong>Oasis – “Don’t Look Back in Anger”</strong> (right at the tail of the pre-chorus)</li>
          <li><strong>Green Day – “Wake Me Up When September Ends”</strong></li>
          <li>Countless golden-age <strong>Disney &amp; Pixar finales</strong></li>
        </ul>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Couleur harmonique</span>
        <h2>Le changement d’accord le plus touchant de la pop ?</h2>
        <p class="article-lead">
          Imagine un après-midi d’été ensoleillé (Tonique majeure <strong>I</strong>), un nuage clair qui passe (Sous-dominante <strong>IV</strong>) — puis l’instant d’après une lumière dorée et nostalgique juste avant que le soleil ne revienne.
        </p>

        <h3>Que se passe-t-il dans IV → iv → I ?</h3>
        <p>
          En Do majeur, la sous-dominante est un <strong>Fa majeur (Fa – La – Do)</strong>. Abaisse sa tierce <strong>La</strong> d’un demi-ton vers <strong>Lab</strong> et l’accord devient <strong>Fa mineur (iv)</strong>. Ce <strong>Lab</strong> emprunté au mode de Do mineur glisse ensuite tout naturellement vers <strong>Sol</strong> sur la tonique (dessinant une ligne chromatique soyeuse : <strong>La → Lab → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Écoute la comparaison directe :</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Classique : Do – Fa – Do</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Touche mineure : Do – Fa – Fam – Do</button>
          </div>
        </div>

        <h3>Morceaux cultes bâtis sur ce tour harmonique</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – « In My Life »</strong></li>
          <li><strong>Radiohead – « Creep »</strong> (toute la boucle du morceau : Sol – Si – Do – Dom)</li>
          <li><strong>Oasis – « Don’t Look Back in Anger »</strong> (à la fin du pré-refrain)</li>
          <li><strong>Green Day – « Wake Me Up When September Ends »</strong></li>
          <li>D’innombrables finales de l’âge d’or <strong>Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Color armónico</span>
        <h2>¿El cambio de acorde más conmovedor del pop?</h2>
        <p class="article-lead">
          Imagina una tarde soleada de verano (tónica mayor <strong>I</strong>), una nube clara que pasa (subdominante <strong>IV</strong>) y, un instante después, una luz dorada y nostálgica justo antes de que vuelva el sol.
        </p>

        <h3>¿Qué ocurre en IV → iv → I?</h3>
        <p>
          En Do mayor, la subdominante es un <strong>Fa mayor (Fa – La – Do)</strong>. Baja su tercera <strong>La</strong> un semitono hasta <strong>Lab</strong> y el acorde se convierte en <strong>Fa menor (iv)</strong>. Ese <strong>Lab</strong>, tomado del modo de Do menor, se desliza luego con toda naturalidad hacia <strong>Sol</strong> sobre la tónica (dibujando una sedosa línea cromática: <strong>La → Lab → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Escucha la comparación directa:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Clásico: Do – Fa – Do</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Toque menor: Do – Fa – Fam – Do</button>
          </div>
        </div>

        <h3>Canciones de culto construidas sobre este giro armónico</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (todo el bucle de la canción: Sol – Si – Do – Dom)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (al final del preestribillo)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Innumerables finales de la edad de oro de <strong>Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Colore armonico</span>
        <h2>Il cambio d’accordo più commovente del pop?</h2>
        <p class="article-lead">
          Immagina un pomeriggio estivo di sole (tonica maggiore <strong>I</strong>), una nuvola chiara di passaggio (sottodominante <strong>IV</strong>) e, un attimo dopo, una luce dorata e nostalgica proprio prima che torni il sereno.
        </p>

        <h3>Che cosa succede in IV → iv → I?</h3>
        <p>
          In Do maggiore, la sottodominante è un <strong>Fa maggiore (Fa – La – Do)</strong>. Abbassa la sua terza <strong>La</strong> di un semitono fino a <strong>La♭</strong> e l’accordo diventa <strong>Fa minore (iv)</strong>. Quel <strong>La♭</strong>, preso in prestito dal modo di Do minore, scivola poi con totale naturalezza verso <strong>Sol</strong> sulla tonica (disegnando una setosa linea cromatica: <strong>La → La♭ → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Ascolta il confronto diretto:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Classico: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Tocco minore: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Brani cult costruiti su questa svolta armonica</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (l’intero giro del brano: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (alla fine del pre-ritornello)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Innumerevoli finali dell’età d’oro di <strong>Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonische kleur</span>
        <h2>De meest ontroerende akkoordwisseling uit de popmuziek?</h2>
        <p class="article-lead">
          Stel je een zonnige zomermiddag voor (majeur-tonica <strong>I</strong>), er drijft een lichte wolk voorbij (subdominant <strong>IV</strong>) — en voor één weemoedig moment kleurt het licht goudkleurig en nostalgisch voordat de zon weer doorbreekt.
        </p>

        <h3>Wat gebeurt er bij IV → iv → I?</h3>
        <p>
          In C-majeur is de subdominant een <strong>F-majeurdrieklank (F – A – C)</strong>. Verlaag de middelste noot <strong>A</strong> met een halve toon naar <strong>As</strong> en hij verandert in <strong>F-mineur (iv)</strong>. Die geleende <strong>As</strong> komt uit het gelijknamige C-mineur en glijdt daarna naadloos omlaag naar de <strong>G</strong> van C-majeur (wat een fluweelzachte chromatische lijn oplevert: <strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Luister naar de directe vergelijking:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Standaard: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Mineurtruc: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Iconische nummers met deze wending</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – “In My Life”</strong></li>
          <li><strong>Radiohead – “Creep”</strong> (de hele couplet- en refreinreeks: G – B – C – Cm)</li>
          <li><strong>Oasis – “Don’t Look Back in Anger”</strong> (precies aan het eind van de pre-chorus)</li>
          <li><strong>Green Day – “Wake Me Up When September Ends”</strong></li>
          <li>Talloze <strong>Disney- &amp; Pixar-finales</strong> uit de gouden tijd</li>
        </ul>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoniske farver</span>
        <h2>Pophistoriens vakreste akkordskifte?</h2>
        <p class="article-lead">
          Spil først tonika i dur (<strong>I</strong>) og derefter subdominanten (<strong>IV</strong>). Læg mærke til, hvad der sker, når du nu spiller subdominanten i mol. Kan du finde den ene tone, der er blevet sænket?
        </p>

        <h3>Hvad sker i IV → iv → I?</h3>
        <p>
          I c-dur er subdominanten en <strong>f-dur-treklang (F – A – C)</strong>. Hvis vi nu sænker den midterste tone <strong>A</strong> med én halvtone ned til <strong>As</strong>, bliver den til <strong>f-mol (iv)</strong>. Denne tone <strong>As</strong> er »lånt« fra c-mol og glider derefter silkeblødt videre ned til <strong>G</strong> i c-dur-akkorden (<strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hør den direkte sammenligning:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Almindelig: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Med moltrick: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Sange, hvor du kan høre molsubdominanten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – »In My Life«</strong></li>
          <li><strong>Radiohead – »Creep«</strong> (hele verset og omkvædet: G – H – C – Cm)</li>
          <li><strong>Oasis – »Don’t Look Back in Anger«</strong> (lige før slutningen af før-omkvædet)</li>
          <li><strong>Green Day – »Wake Me Up When September Ends«</strong></li>
          <li>Utallige klassiske finaler fra <strong>Disney og Pixar</strong></li>
        </ul>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoniske farger</span>
        <h2>Pophistoriens vakreste akkordskifte?</h2>
        <p class="article-lead">
          Se for deg en varm sommerdag (durtonika <strong>I</strong>), en lys sky driver forbi (subdominant <strong>IV</strong>) – og plutselig farges himmelen gyllen og vemodig et lite øyeblikk før solen bryter gjennom igjen.
        </p>

        <h3>Hva skjer i IV → iv → I?</h3>
        <p>
          I C-dur er subdominanten en <strong>F-dur-treklang (F – A – C)</strong>. Hvis vi nå senker den midterste tonen <strong>A</strong> med én halvtone ned til <strong>Ass</strong>, blir den til <strong>F-moll (iv)</strong>. Denne tonen <strong>Ass</strong> er «lånt» fra C-moll og glir deretter silkemykt videre ned til <strong>G</strong> i C-dur-akkorden (<strong>A → Ass → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hør den direkte sammenligningen:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Vanlig: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Med molltriks: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kjente låter med akkurat denne effekten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (hele verset og refrenget: G – H – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (rett før slutten av før-refrenget)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Utallige klassiske finaler fra <strong>Disney og Pixar</strong></li>
        </ul>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Barwa harmonii</span>
        <h2>Najbardziej wzruszający zwrot akordowy muzyki pop?</h2>
        <p class="article-lead">
          Wyobraź sobie słoneczny letni dzień (durowa tonika <strong>I</strong>), lekką chmurkę na niebie (subdominanta <strong>IV</strong>) — i nagle na krótką chwilę światło staje się złociste i nostalgiczne, zanim znów zaświeci słońce.
        </p>

        <h3>Co dzieje się w progresji IV → iv → I?</h3>
        <p>
          W C-dur subdominanta to <strong>F-dur (F – A – C)</strong>. Obniż środkowe <strong>A</strong> zaledwie o półton do <strong>As</strong> — i dur zmienia się w <strong>f-moll (iv)</strong>. Ta pożyczona nuta <strong>As</strong> (z c-moll) spływa miękko na <strong>G</strong> w C-dur, rysując aksamitną linię chromatyczną: <strong>A → As → G</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Porównaj oba warianty bezpośrednio po sobie:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Klasycznie: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Molowy czar: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kultowe utwory z tym chwytem</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles — „In My Life”</strong></li>
          <li><strong>Radiohead — „Creep”</strong> (cały fundament zwrotki i refrenu: G – H – C – Cm)</li>
          <li><strong>Oasis — „Don’t Look Back in Anger”</strong> (finał pre-chorusu)</li>
          <li><strong>Green Day — „Wake Me Up When September Ends”</strong></li>
          <li>Niezliczone finały filmów <strong>Disneya i Pixara</strong></li>
        </ul>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonické barvy</span>
        <h2>Nejkrásnější změna akordu v dějinách popu?</h2>
        <p class="article-lead">
          Představ si teplý letní den (durová tónika <strong>I</strong>), připluje světlý mrak (subdominanta <strong>IV</strong>) – a nebe se najednou na okamžik zbarví zlatě a melancholicky, než slunce znovu prorazí.
        </p>

        <h3>Co se děje při IV → iv → I?</h3>
        <p>
          V C dur je subdominantou <strong>akord F dur (F – A – C)</strong>. Když jeho prostřední tón <strong>A</strong> snížíme o půltón na <strong>As</strong>, vznikne <strong>f moll (iv)</strong>. Tento tón <strong>As</strong> je „vypůjčený“ z c moll a potom hebce sklouzne dál dolů na <strong>G</strong> z akordu C dur (<strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Poslechni si přímé srovnání:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Běžně: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ S mollovým trikem: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Slavné písně právě s tímto efektem</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – „In My Life“</strong></li>
          <li><strong>Radiohead – „Creep“</strong> (celé sloky i refrén: G – H – C – Cm)</li>
          <li><strong>Oasis – „Don’t Look Back in Anger“</strong> (před koncem refrénu)</li>
          <li><strong>Green Day – „Wake Me Up When September Ends“</strong></li>
        </ul>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armonik renk</span>
        <h2>Pop müziğin en dokunaklı akor değişimi mi?</h2>
        <p class="article-lead">
          Güneşli bir yaz öğleden sonrasını (majör tonik <strong>I</strong>), geçip giden açık bir bulutu (subdominant <strong>IV</strong>) ve hemen ardından gökyüzü yeniden açılmadan önceki o altın, nostaljik ışığı hayal et.
        </p>

        <h3>IV → iv → I içinde ne olur?</h3>
        <p>
          Do majörde subdominant akoru <strong>Fa majördür (Fa – La – Do)</strong>. Üçlüsü olan <strong>La</strong>'yı bir yarım ton indirip <strong>La♭</strong> yaptığında akor <strong>Fa minör (iv)</strong> olur. Do minör modundan ödünç alınan bu <strong>La♭</strong>, ardından tonik üzerindeki <strong>Sol</strong>'e doğalca kayar ve ipeksi bir kromatik çizgi oluşturur: <strong>La → La♭ → Sol</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Doğrudan karşılaştırmayı dinle:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Klasik: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Minör dokunuş: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Bu armonik dönüş üzerine kurulu kült parçalar</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (tüm parçanın döngüsü: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don't Look Back in Anger»</strong> (nakarat öncesi köprünün sonunda)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li><strong>Disney &amp; Pixar</strong> altın çağının sayısız film finali</li>
        </ul>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Барва гармонії</span>
        <h2>Найзворушливіший акордовий поворот поп-музики?</h2>
        <p class="article-lead">
          Уяви сонячний літній день (мажорна тоніка <strong>I</strong>), легку хмаринку в небі (субдомінанта <strong>IV</strong>) — і раптом на мить світло стає золотистим та ностальгійним, перед тим як знову засяє сонце.
        </p>

        <h3>Що відбувається у звороті IV → iv → I?</h3>
        <p>
          У до мажорі субдомінанта — це <strong>фа мажор (F – A – C)</strong>. Опусти її середній звук <strong>A</strong> усього на півтон до <strong>Ab</strong> — і мажор перетвориться на <strong>фа мінор (iv)</strong>. Ця запозичена нота <strong>Ab</strong> (з однойменного до мінору) м’яко стікає на <strong>G</strong> у до мажорі, утворюючи оксамитову хроматичну лінію: <strong>A → Ab → G</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Порівняй обидва варіанти поруч:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Звичайний: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Мінорний трюк: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Культові пісні з цим прийомом</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles — «In My Life»</strong></li>
          <li><strong>Radiohead — «Creep»</strong> (уся гармонійна основа куплету й приспіву: G – B – C – Cm)</li>
          <li><strong>Oasis — «Don’t Look Back in Anger»</strong> (фінал передприспіву)</li>
          <li><strong>Green Day — «Wake Me Up When September Ends»</strong></li>
          <li>Безліч класичних фіналів <strong>Disney та Pixar</strong></li>
        </ul>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">ہارمونک رنگت</span>
        <h2>پاپ موسیقی کا سب سے دل گداز کورڈ موڑ؟</h2>
        <p class="article-lead">
          تصور کریں دھوپ بھرا دوپہر (میجر ٹانک <strong>I</strong>)، سامنے ایک روشن بادل آتا ہے (سب ڈومیننٹ <strong>IV</strong>) — اور لمحہ بھر کو روشنی سنہری یادوں میں بدل کر دوبارہ دھوپ لوٹ آتی ہے۔
        </p>

        <h3>IV → iv → I میں کیا ہوتا ہے؟</h3>
        <p>
          C میجر میں سب ڈومیننٹ <strong>F میجر ٹرائڈ (F – A – C)</strong> ہوتا ہے۔ اس کے درمیانی سُر <strong>A</strong> کو آدھا قدم نیچے <strong>Ab</strong> پر لائیں تو یہ <strong>F مائنر (iv)</strong> بن جاتا ہے۔ یہ ادھار لیا گیا <strong>Ab</strong> متوازی C مائنر سے آتا ہے اور نرمی سے نیچے <strong>G</strong> پر پھسل جاتا ہے (مخملی لکیر: <strong>A → Ab → G</strong>)۔
        </p>

        <div class="article-highlight-box">
          <h4>دونوں کا آمنے سامنے موازنہ سنیں:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ معیاری: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ مائنر چال: C – F – Fm – C</button>
          </div>
        </div>

        <h3>اس موڑ پر مبنی مشہور گانے</h3>
        <ul class="article-steps-list">
          <li><strong>دی بیٹلز – «In My Life»</strong></li>
          <li><strong>ریڈیو ہیڈ – «Creep»</strong> (پورا بند اور کورس: G – B – C – Cm)</li>
          <li><strong>اویسس – «Don’t Look Back in Anger»</strong> (پری کورس کے آخر میں)</li>
          <li><strong>گرین ڈے – «Wake Me Up When September Ends»</strong></li>
          <li>کلاسک <strong>ڈزنی اور پکسار فلموں کے اختتام</strong></li>
        </ul>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">اللون الهارموني</span>
        <h2>أكثر انتقال تآلفي مؤثّر في موسيقى البوب؟</h2>
        <p class="article-lead">
          تخيّل ظهيرة صيفية مشمسة (درجة القرار الكبيرة <strong>I</strong>)، تعبرها سحابة بيضاء مضيئة (تحت المسيطرة <strong>IV</strong>) — وللحظة شاعرية واحدة يتحول الضوء إلى ذهبي حالم ومليء بالحنين قبل أن تعود الشمس من جديد.
        </p>

        <h3>ماذا يحدث في IV → iv → I؟</h3>
        <p>
          في دو الكبير، تكون تحت المسيطرة هي <strong>تآلف فا الكبير الثلاثي (F – A – C)</strong>. اخفض نغمته الوسطى <strong>A</strong> نصف خطوة إلى <strong>Ab</strong> فيتحول إلى <strong>فا الصغير (iv)</strong>. هذه النغمة المستعارة <strong>Ab</strong> تأتي من دو الصغير الموازي وتنزلق بسلاسة للأسفل نحو <strong>G</strong> في دو الكبير (صانعةً خطاً كروماتياً مخملياً: <strong>A → Ab → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>استمع للمقارنة جنباً إلى جنب:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ القياسي: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ حيلة الصغير: C – F – Fm – C</button>
          </div>
        </div>

        <h3>أغانٍ أيقونية بُنيت حول هذه الحركة</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (دورة المقطع واللازمة بأكملها: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (في نهاية ما قبل اللازمة مباشرةً)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>عدد لا يُحصى من خاتمات <strong>ديزني وبيكسار</strong> الكلاسيكية</li>
        </ul>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoniska färger</span>
        <h2>Pophistoriens vackraste ackordbyte?</h2>
        <p class="article-lead">
          Tänk dig en varm sommardag (durtonika <strong>I</strong>), ett ljust moln drar in (subdominant <strong>IV</strong>), och plötsligt färgas himlen en stund gyllene och melankolisk innan solen bryter fram igen.
        </p>

        <h3>Vad händer vid IV → iv → I?</h3>
        <p>
          I C-dur är subdominanten ett <strong>F-durackord (F – A – C)</strong>. Sänker vi mittentonen <strong>A</strong> en halvton till <strong>Ass</strong> blir det <strong>f-moll (iv)</strong>. Tonen <strong>Ass</strong> är ”lånad” från c-moll och glider sedan mjukt vidare ner till <strong>G</strong> i C-durackordet (<strong>A → Ass → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Jämför direkt:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Vanligt: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Med molltricket: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kända låtar med just den effekten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – ”In My Life”</strong></li>
          <li><strong>Radiohead – ”Creep”</strong> (alla verser och refrängen: G – B – C – Cm)</li>
          <li><strong>Oasis – ”Don’t Look Back in Anger”</strong> (före refrängens slut)</li>
          <li><strong>Green Day – ”Wake Me Up When September Ends”</strong></li>
        </ul>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Χρώμα της αρμονίας</span>
        <h2>Η πιο συγκινητική αλλαγή συγχορδίας της ποπ;</h2>
        <p class="article-lead">
          Φαντάσου ένα ηλιόλουστο καλοκαιρινό απόγευμα (μείζονα τονική <strong>I</strong>) και ένα φωτεινό σύννεφο που περνά (υποδεσπόζουσα <strong>IV</strong>). Για μια στιγμή το φως γίνεται χρυσαφί και νοσταλγικό, πριν γυρίσει ο ήλιος.
        </p>

        <h3>Τι συμβαίνει στο IV → iv → I;</h3>
        <p>
          Στη Ντο μείζονα η υποδεσπόζουσα είναι η <strong>συγχορδία F (φα – λα – ντο)</strong>. Αν κατεβάσεις τη μεσαία νότα <strong>λα</strong> ένα ημιτόνιο, στη <strong>λα♭</strong>, γίνεται <strong>Fm (iv)</strong>. Η <strong>λα♭</strong> είναι δανεική από την ομώνυμη Ντο ελάσσονα και γλιστρά απρόσκοπτα προς τα κάτω, στη <strong>σολ</strong> της Ντο μείζονας (μια βελούδινη χρωματική γραμμή: <strong>λα → λα♭ → σολ</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Άκου την άμεση σύγκριση:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Συνηθισμένα: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Με την ελάσσονα: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Διάσημα τραγούδια χτισμένα σε αυτή την κίνηση</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (όλη η λούπα κουπλέ και ρεφρέν: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (ακριβώς στο τέλος του προ-ρεφρέν)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Αμέτρητα <strong>φινάλε της Disney και της Pixar</strong></li>
        </ul>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonian väri</span>
        <h2>Popmusiikin tunteikkain soinnunvaihto?</h2>
        <p class="article-lead">
          Kuvittele aurinkoinen kesäpäivä (duuritoonika <strong>I</strong>), kirkas pilvi lipuu ohi (subdominantti <strong>IV</strong>) – ja yhden haikean hetken ajan valo on kultainen ja nostalginen, ennen kuin aurinko palaa.
        </p>

        <h3>Mitä kulussa IV → iv → I tapahtuu?</h3>
        <p>
          C-duurissa subdominantti on <strong>F-duurikolmisointu (F – A – C)</strong>. Laske sen keskimmäistä säveltä <strong>A</strong> puolisävelaskel <strong>As</strong>:ksi, niin siitä tulee <strong>f-molli (iv)</strong>. Tämä lainattu <strong>As</strong> tulee C-duurin muunnosmollista ja liukuu saumattomasti alas C-duurin <strong>G</strong>:hen (samettinen kromaattinen linja: <strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Kuuntele suora vertailu:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Tavallinen: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Mollikikka: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kuuluisia kappaleita, joissa tämä käänne kuullaan</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – ”In My Life”</strong></li>
          <li><strong>Radiohead – ”Creep”</strong> (säkeistön ja kertosäkeen koko kierto: G – H – C – Cm)</li>
          <li><strong>Oasis – ”Don’t Look Back in Anger”</strong> (aivan esikertosäkeen lopussa)</li>
          <li><strong>Green Day – ”Wake Me Up When September Ends”</strong></li>
          <li>Lukemattomat <strong>Disneyn ja Pixarin loppukohtaukset</strong></li>
        </ul>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Cor harmônica</span>
        <h2>A troca de acordes mais comovente do pop?</h2>
        <p class="article-lead">
          Imagine uma tarde ensolarada de verão (tônica maior <strong>I</strong>), uma nuvem clara que passa (subdominante <strong>IV</strong>) e, por um instante comovente, a luz fica dourada e nostálgica antes de o sol voltar.
        </p>

        <h3>O que acontece em IV → iv → I?</h3>
        <p>
          Em Dó maior, a subdominante é a <strong>tríade de Fá maior (F – A – C)</strong>. Baixe a nota do meio, <strong>Lá</strong>, um semitom, até <strong>Lá♭</strong>, e ela vira <strong>Fá menor (iv)</strong>. Esse <strong>Lá♭</strong> emprestado vem de Dó menor, a tonalidade homônima, e desliza sem emendas até o <strong>Sol</strong> em Dó maior (criando uma linha cromática aveludada: <strong>Lá → Lá♭ → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Ouça a comparação direta:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Normal: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Truque menor: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Músicas famosas com esse movimento</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles, “In My Life”</strong></li>
          <li><strong>Radiohead, “Creep”</strong> (o loop da estrofe e do refrão: G – B – C – Cm)</li>
          <li><strong>Oasis, “Don’t Look Back in Anger”</strong> (bem no fim do pré-refrão)</li>
          <li><strong>Green Day, “Wake Me Up When September Ends”</strong></li>
          <li>Inúmeros <strong>finais da Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">和声の色</span>
        <h2>ポップスでいちばん心に響くコードチェンジ？</h2>
        <p class="article-lead">
          晴れた夏の午後（長調のトニック<strong>I</strong>）に、明るい雲が流れてきます（サブドミナント<strong>IV</strong>）。そして一瞬だけ、光が金色の懐かしい色に変わり、また日が差します。
        </p>

        <h3>IV → iv → Iで何が起こる？</h3>
        <p>
          ハ長調のサブドミナントは、<strong>Fメジャーの三和音（F – A – C）</strong>です。真ん中の音<strong>A</strong>を半音下げて<strong>A♭</strong>にすると、<strong>Fマイナー（iv）</strong>になります（サブドミナント・マイナー）。この借りてきた<strong>A♭</strong>は、同主調のハ短調の音です。ハ長調の<strong>G</strong>へなめらかに下がり、ビロードのような半音の線ができます：<strong>A → A♭ → G</strong>。
        </p>

        <div class="article-highlight-box">
          <h4>並べて聴き比べましょう：</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ ふつう：C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ マイナーの魔法：C – F – Fm – C</button>
          </div>
        </div>

        <h3>この進行を使った有名な曲</h3>
        <ul class="article-steps-list">
          <li><strong>ビートルズ「イン・マイ・ライフ」</strong></li>
          <li><strong>レディオヘッド「クリープ」</strong>（曲全体が、G – B – C – Cmの繰り返し）</li>
          <li><strong>オアシス「ドント・ルック・バック・イン・アンガー」</strong>（サビの直前）</li>
          <li><strong>グリーン・デイ「ウェイク・ミー・アップ・ホエン・セプテンバー・エンズ」</strong></li>
          <li>数えきれない<strong>ディズニーやピクサーのフィナーレ</strong></li>
        </ul>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">화성의 색</span>
        <h2>팝 음악에서 가장 아름다운 코드 바꿈?</h2>
        <p class="article-lead">
          따뜻한 여름날(장조의 으뜸화음 <strong>I</strong>)을 떠올려 보세요. 밝은 구름이 다가오고(버금딸림화음 <strong>IV</strong>), 갑자기 하늘이 잠깐 금빛으로 애틋하게 물들었다가 다시 해가 비쳐요.
        </p>

        <h3>IV → iv → I에서는 무슨 일이 일어날까요?</h3>
        <p>
          다장조의 버금딸림화음은 <strong>F 메이저 코드(F – A – C)</strong>예요. 가운데 음 <strong>A</strong>를 반음 내려 <strong>A♭</strong>으로 바꾸면 <strong>F 마이너 코드(iv)</strong>가 돼요. 이 <strong>A♭</strong>은 같은으뜸음조인 다단조에서 ‘빌려온’ 음이고, 이어서 C 메이저 코드의 <strong>G</strong>로 부드럽게 미끄러져 내려가요(<strong>A → A♭ → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>바로 견주어 들어 보세요:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ 보통: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ 마이너를 넣어서: C – F – Fm – C</button>
          </div>
        </div>

        <h3>바로 이 효과가 나오는 유명한 노래</h3>
        <ul class="article-steps-list">
          <li><strong>비틀스 – “In My Life”</strong></li>
          <li><strong>라디오헤드 – “Creep”</strong> (벌스와 후렴 내내: G – B – C – Cm)</li>
          <li><strong>오아시스 – “Don’t Look Back in Anger”</strong> (후렴이 끝나기 전)</li>
          <li><strong>그린 데이 – “Wake Me Up When September Ends”</strong></li>
        </ul>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmóniai színek</span>
        <h2>A poptörténet legszebb akkordváltása?</h2>
        <p class="article-lead">
          Képzelj el egy meleg nyári napot (dúr tonika, <strong>I</strong>), feltűnik egy világos felhő (szubdomináns, <strong>IV</strong>) – és az ég hirtelen egy pillanatra aranyló-mélabús színt ölt, mielőtt újra áttör a nap.
        </p>

        <h3>Mi történik a IV → iv → I menetben?</h3>
        <p>
          C-dúrban a szubdomináns egy <strong>F-dúr akkord (F – A – C)</strong>. Ha a középső <strong>A</strong> hangot egy félhanggal leszállítjuk <strong>Asz</strong>-ra, <strong>f-moll (iv)</strong> lesz belőle. Ezt az <strong>Asz</strong> hangot a c-mollból „kölcsönözzük”, és utána vajpuhán siklik tovább lefelé a C-dúr akkord <strong>G</strong> hangjára (<strong>A → Asz → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hallgasd meg a közvetlen összehasonlítást:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Szokásos: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Molltrükkel: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Híres dalok pontosan ezzel a hatással</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – „In My Life”</strong></li>
          <li><strong>Radiohead – „Creep”</strong> (az összes versszak és a refrén: G – H – C – Cm)</li>
          <li><strong>Oasis – „Don’t Look Back in Anger”</strong> (a refrén vége előtt)</li>
          <li><strong>Green Day – „Wake Me Up When September Ends”</strong></li>
        </ul>
      </div>
    `
  }))
});
