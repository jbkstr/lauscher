// Lauscher • Wissen – Jazz-Voicings
"use strict";

registerArticle({
  id: "art-jazz-voicings",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 19h18M3 12h18M3 5h18"/><circle cx="7" cy="19" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="17" cy="5" r="2" fill="currentColor"/></svg>',
  badgeClass: "badge-peach",
  title: text({
    "de": "Jazz-Voicings hören",
    "en": "Hearing jazz voicings",
    "fr": "Entendre les voicings de jazz",
    "es": "Escuchar voicings de jazz",
    "it": "Ascoltare i voicing jazz",
    "nl": "Jazzvoicings horen",
    "da": "At høre jazzvoicings",
    "no": "Å høre jazzvoicinger",
    "pl": "Słyszenie voicingów jazzowych",
    "cs": "Jak slyšet jazzové voicingy",
    "tr": "Caz voicinglerini duymak",
    "uk": "Слухати джазові войсінги",
    "ur": "جاز وائسنگز سننا",
    "ar": "سماع توزيعات الجاز",
    sv: "Hör jazzvoicings",
    el: "Άκου voicings της τζαζ",
    fi: "Jazzhajotusten kuuleminen",
    pt: "Ouvir voicings de jazz",
    ja: "ジャズのヴォイシングを聴く",
    ko: "재즈 보이싱 듣기",
    hu: "Jazzfelrakások hallás után"
  }),
  subtitle: text({
    "de": "Wie Terz und Septime den Klang prägen und wann die Quinte entscheidet",
    "en": "How the third and seventh shape the sound and when the fifth matters",
    "fr": "Comment la tierce et la septième façonnent le son et quand la quinte fait la différence",
    "es": "Cómo la tercera y la séptima moldean el sonido y cuándo importa la quinta",
    "it": "Come la terza e la settima plasmano il suono e quando conta la quinta",
    "nl": "Hoe terts en septiem de klank bepalen en wanneer de kwint telt",
    "da": "Hvordan terts og septim præger klangen og når kvinten afgør",
    "no": "Hvordan ters og septim preger klangen og når kvinten avgjør",
    "pl": "Jak tercja i septyma kształtują brzmienie i kiedy decyduje kwinta",
    "cs": "Jak tercie a septima určují zvuk a kdy rozhoduje kvinta",
    "tr": "Üçlü ve yedilinin tınıyı nasıl şekillendirdiği ve beşlinin ne zaman belirleyici olduğu",
    "uk": "Як терція і септима формують звучання та коли вирішальною є квінта",
    "ur": "تھرڈ اور سیونتھ آواز کو کیسے ڈھالتے ہیں اور ففتھ کب فیصلہ کن ہوتا ہے",
    "ar": "كيف تشكّل الثالثة والسابعة الصوت، ومتى تحسم الخامسة الفارق",
    sv: "Hur tersen och septiman formar klangen och när kvinten spelar roll",
    el: "Πώς η τρίτη και η εβδόμη πλάθουν τον ήχο και πότε μετράει η πέμπτη",
    fi: "Miten terssi ja septimi muovaavat sointia ja milloin kvintillä on merkitystä",
    pt: "Como a terça e a sétima definem o som e quando a quinta é importante",
    ja: "3度と7度がどう響きを決めるか、5度が大切なのはいつか",
    ko: "3음과 7음이 소리를 어떻게 정하는지, 5음은 언제 결정적인지",
    hu: "Hogyan formálja a terc és a szeptim a hangzást, és mikor dönt a kvint"
  }),
  tag: text({
    "de": "Jazzharmonik",
    "en": "Jazz harmony",
    "fr": "Harmonie jazz",
    "es": "Armonía de jazz",
    "it": "Armonia jazz",
    "nl": "Jazzharmonie",
    "da": "Jazzharmonik",
    "no": "Jazzharmonikk",
    "pl": "Harmonia jazzowa",
    "cs": "Jazzová harmonie",
    "tr": "Caz armonisi",
    "uk": "Джазова гармонія",
    "ur": "جاز ہارمونی",
    "ar": "هارمونية الجاز",
    sv: "Jazzharmonik",
    el: "Αρμονία της τζαζ",
    fi: "Jazzharmonia",
    pt: "Harmonia do jazz",
    ja: "ジャズの和声",
    ko: "재즈 화성",
    hu: "Jazzharmónia"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <h2>Ein Akkord, zwei Lagen</h2>
        <p class="article-lead">Ein Voicing ist die Verteilung der Akkordtöne auf die Stimmen. Höre zweimal C7. Der Grundton C bleibt im Bass. Welcher Ton wandert nach oben?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 eng</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 weit</button>
          <p>Die Terz E springt eine Oktave nach oben. Jetzt liegt die kleine Septime unter der Terz. Sie heißt in deutscher Schreibweise B, international B♭.</p>
        </div>
        <h3>Was du weglassen kannst</h3>
        <p>Beide Beispiele kommen ohne die Quinte G aus. Über dem C hörst du schon an der großen Terz und der kleinen Septime, dass es C7 ist. Hebst du die Septime um einen Halbton an, entsteht Cmaj7. Mit der großen None D wird daraus Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 ohne Quinte</button>
        <h3>Wann ein Halbton entscheidet</h3>
        <p>Bei den nächsten beiden Klängen bleiben Grundton, kleine Terz und kleine Septime gleich. Verfolge die Quinte G zwischen den anderen Tönen. Im zweiten Beispiel sinkt sie um einen Halbton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Erst die verminderte Quinte macht den halbverminderten Akkord hörbar.</p>
        </div>
        <p>Übe maj9, 7♭9 und 7♯9 auch unter „Akkorde (Gleichzeitig)“ auf Stufe 4.</p>
      </div>`,
    en: `
      <div class="article-body">
        <h2>One chord, two voicings</h2>
        <p class="article-lead">A voicing is the way chord tones are distributed among the voices. Listen to C7 twice. The root C stays in the bass. Which note moves up?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Close C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Open C7</button>
          <p>The third, E, jumps up an octave. The minor seventh now lies below the third. This note is called B♭ in international notation and B in German notation.</p>
        </div>
        <h3>What you can leave out</h3>
        <p>Both examples omit the fifth, G. Above C, the major third and minor seventh already identify C7. Raise the seventh by a semitone to get Cmaj7. Add D, the major ninth, to make Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 without the fifth</button>
        <h3>When one semitone matters</h3>
        <p>The next two chords share the same root, minor third and minor seventh. Listen for the fifth, G, among the other notes. In the second example it drops a semitone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>That diminished fifth is what makes the half-diminished chord stand out.</p>
        </div>
        <p>For more practice with maj9, 7♭9 and 7♯9, try level 4 of “Chords (Simultaneous)”.</p>
      </div>`,
    fr: `
      <div class="article-body">
        <h2>Un accord, deux voicings</h2>
        <p class="article-lead">Un voicing est la manière dont les notes d’un accord sont réparties entre les voix. Écoute C7 deux fois. La fondamentale Do reste à la basse. Quelle note monte ?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 serré</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 large</button>
          <p>La tierce, Mi, saute d’une octave vers le haut. La septième mineure se trouve maintenant sous la tierce. Cette note (Si♭) s’appelle B♭ en notation internationale et B en notation allemande.</p>
        </div>
        <h3>Ce que tu peux omettre</h3>
        <p>Les deux exemples se passent de la quinte, Sol. Au-dessus de Do, la tierce majeure et la septième mineure suffisent déjà à reconnaître C7. Monte la septième d’un demi-ton pour obtenir Cmaj7. Ajoute Ré, la neuvième majeure, pour former Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 sans quinte</button>
        <h3>Quand un demi-ton décide tout</h3>
        <p>Les deux accords suivants partagent la même fondamentale, la même tierce mineure et la même septième mineure. Repère la quinte, Sol, parmi les autres notes. Dans le deuxième exemple, elle descend d’un demi-ton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>C’est cette quinte diminuée qui rend l’accord demi-diminué reconnaissable.</p>
        </div>
        <p>Pour t’exercer davantage avec maj9, 7♭9 et 7♯9, essaie le niveau 4 d’« Accords (Simultanés) ».</p>
      </div>`,
    es: `
      <div class="article-body">
        <h2>Un acorde, dos voicings</h2>
        <p class="article-lead">Un voicing es la forma en que se reparten las notas de un acorde entre las voces. Escucha C7 dos veces. La fundamental Do permanece en el bajo. ¿Qué nota sube?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 cerrado</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 abierto</button>
          <p>La tercera, Mi, salta una octava hacia arriba. Ahora la séptima menor queda debajo de la tercera. Esta nota (Si♭) se llama B♭ en notación internacional y B en notación alemana.</p>
        </div>
        <h3>Lo que puedes omitir</h3>
        <p>Ambos ejemplos prescinden de la quinta, Sol. Sobre Do, la tercera mayor y la séptima menor ya identifican a C7. Sube la séptima un semitono para obtener Cmaj7. Añade Re, la novena mayor, para formar Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 sin quinta</button>
        <h3>Cuando un semitono decide</h3>
        <p>Los dos acordes siguientes comparten la misma fundamental, tercera menor y séptima menor. Sigue la pista a la quinta, Sol, entre las demás notas. En el segundo ejemplo baja un semitono.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Esa quinta disminuida es la que hace audible el acorde semidisminuido.</p>
        </div>
        <p>Para practicar más con maj9, 7♭9 y 7♯9, prueba el nivel 4 de «Acordes (simultáneos)».</p>
      </div>`,
    it: `
      <div class="article-body">
        <h2>Un accordo, due voicing</h2>
        <p class="article-lead">Un voicing è il modo in cui le note di un accordo vengono distribuite tra le voci. Ascolta C7 due volte. La fondamentale Do resta al basso. Quale nota sale?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 stretto</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 aperto</button>
          <p>La terza, Mi, salta di un’ottava verso l’alto. Ora la settima minore si trova sotto la terza. Questa nota (Si♭) si chiama B♭ nella notazione internazionale e B in quella tedesca.</p>
        </div>
        <h3>Cosa puoi tralasciare</h3>
        <p>Entrambi gli esempi omettono la quinta, Sol. Sopra Do, la terza maggiore e la settima minore bastano già a riconoscere C7. Alza la settima di un semitono per ottenere Cmaj7. Aggiungi Re, la nona maggiore, per formare Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 senza quinta</button>
        <h3>Quando un semitono fa la differenza</h3>
        <p>I due accordi seguenti condividono la stessa fondamentale, terza minore e settima minore. Segui la quinta, Sol, tra le altre note. Nel secondo esempio scende di un semitono.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Proprio quella quinta diminuita rende riconoscibile l’accordo semidiminuito.</p>
        </div>
        <p>Per esercitarti ancora con maj9, 7♭9 e 7♯9, prova il livello 4 di «Accordi (simultanei)».</p>
      </div>`,
    nl: `
      <div class="article-body">
        <h2>Eén akkoord, twee liggingen</h2>
        <p class="article-lead">Een ligging (voicing) is de manier waarop de akkoordtonen over de stemmen zijn verdeeld. Luister twee keer naar C7. De grondtoon C blijft in de bas. Welke toon schuift omhoog?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 nauwe ligging</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 wijde ligging</button>
          <p>De terts E springt een octaaf omhoog. Nu ligt de kleine septiem onder de terts. Deze noot heet internationaal B♭ (Bes) en in de Duitse notatie B.</p>
        </div>
        <h3>Wat je kunt weglaten</h3>
        <p>Beide voorbeelden laten de kwint G weg. Boven de C hoor je aan de grote terts en de kleine septiem al dat het om C7 gaat. Verhoog je de septiem met een halve toon, dan ontstaat Cmaj7. Voeg je de grote none D toe, dan krijg je Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 zonder kwint</button>
        <h3>Wanneer één halve toon het verschil maakt</h3>
        <p>De volgende twee akkoorden hebben dezelfde grondtoon, kleine terts en kleine septiem. Let op de kwint G tussen de andere tonen. In het tweede voorbeeld zakt die een halve toon.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Pas die verminderde kwint maakt het halfverminderde akkoord hoorbaar.</p>
        </div>
        <p>Oefen maj9, 7♭9 en 7♯9 ook bij “Akkoorden (Gelijktijdig)” op niveau 4.</p>
      </div>`,
    da: `
      <div class="article-body">
        <h2>Én akkord, to beliggenheder</h2>
        <p class="article-lead">En voicing er fordelingen af akkordtonerne på stemmerne. Hør på C7 to gange. Grundtonen C bliver værende i bassen. Hvilken tone vandrer opad?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tæt</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 åben</button>
          <p>Tertsen E hopper én oktav op. Nu ligger den lille septim under tertsen. Den hedder B i dansk og tysk skrivemåde, internationalt B♭.</p>
        </div>
        <h3>Hvad du kan udelade</h3>
        <p>Begge eksempler klarer sig uden kvinten G. Over C hører du allerede på den store terts og den lille septim at det er C7. Hæver du septimen med én halvtone, opstår Cmaj7. Med den store nonen D bliver det Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 uden kvint</button>
        <h3>Når én halvtone afgør</h3>
        <p>I de to næste klange forbliver grundtone, lille terts og lille septim lige. Følg kvinten G mellem de andre toner. I det andet eksemplet synker den med én halvtone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Først den formindskede kvint gør den halvformindskede akkord hørbar.</p>
        </div>
        <p>Øv også på maj9, 7♭9 og 7♯9 under »Akkorder (samklang)« på niveau 4.</p>
      </div>`,
    no: `
      <div class="article-body">
        <h2>Én akkord, to leier</h2>
        <p class="article-lead">En voicing er fordelingen av akkordtonene på stemmene. Hør på C7 to ganger. Grunntonen C blir værende i bassen. Hvilken tone vandrer oppover?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tett</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 åpen</button>
          <p>Tersen E hopper én oktav opp. Nå ligger den lille septimen under tersen. Den heter B i norsk og tysk skrivemåte, internasjonalt B♭.</p>
        </div>
        <h3>Hva du kan utelate</h3>
        <p>Begge eksemplene klarer seg uten kvinten G. Over C hører du allerede på den store tersen og den lille septimen at det er C7. Hever du septimen med én halvtone, oppstår Cmaj7. Med den store nonen D blir det Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 uten kvint</button>
        <h3>Når én halvtone avgjør</h3>
        <p>I de to neste klangene forblir grunntone, liten ters og liten septim like. Følg kvinten G mellom de andre tonene. I det andre eksempelet synker den med én halvtone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Først den forminskede kvinten gjør den halvforminskede akkorden hørbar.</p>
        </div>
        <p>Øv også på maj9, 7♭9 og 7♯9 under «Akkorder (samtidig)» på nivå 4.</p>
      </div>`,
    pl: `
      <div class="article-body">
        <h2>Jeden akord, dwa voicingi</h2>
        <p class="article-lead">Voicing to sposób rozłożenia składników akordu między głosy. Posłuchaj dwukrotnie C7. Pryma C zostaje w basie. Który dźwięk wędruje w górę?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 skupiony</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 rozległy</button>
          <p>Tercja E skacze o oktawę w górę. Teraz septyma mała leży poniżej tercji. Dźwięk ten w zapisie międzynarodowym nazywa się B♭, a w zapisie niemieckim B.</p>
        </div>
        <h3>Co możesz pominąć</h3>
        <p>Oba przykłady obywają się bez kwinty G. Nad dźwiękiem C już sama tercja wielka i septyma mała pozwalają rozpoznać C7. Podnieś septymę o półton, a powstanie Cmaj7. Dodaj D, czyli nonę wielką, aby uzyskać Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 bez kwinty</button>
        <h3>Kiedy decyduje jeden półton</h3>
        <p>Kolejne dwa akordy mają tę samą prymę, tercję małą i septymę małą. Śledź kwintę G pośród pozostałych dźwięków. W drugim przykładzie opada ona o półton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Dopiero ta kwinta zmniejszona sprawia, że akord półzmniejszony staje się wyraźnie słyszalny.</p>
        </div>
        <p>Aby poćwiczyć więcej z maj9, 7♭9 i 7♯9, wypróbuj poziom 4 w trybie „Akordy (Jednoczesne)”.</p>
      </div>`,
    cs: `
      <div class="article-body">
        <h2>Jeden akord, dvě úpravy</h2>
        <p class="article-lead">Voicing je rozložení akordických tónů do hlasů. Poslechni si dvakrát C7. Základní tón C zůstává v base. Který tón se přesune nahoru?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 úzce</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 široce</button>
          <p>Tercie E skočí o oktávu nahoru. Malá septima teď leží pod tercií. V českém zápisu se jmenuje B, mezinárodně B♭.</p>
        </div>
        <h3>Co můžeš vynechat</h3>
        <p>Obě ukázky se obejdou bez kvinty G. Nad C slyšíš už podle velké tercie a malé septimy, že je to C7. Když septimu zvýšíš o půltón, vznikne Cmaj7. S velkou nonou D z něj bude Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 bez kvinty</button>
        <h3>Kdy rozhoduje půltón</h3>
        <p>V dalších dvou akordech zůstává základní tón, malá tercie i malá septima stejná. Sleduj kvintu G mezi ostatními tóny. Ve druhé ukázce klesne o půltón.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Teprve podle zmenšené kvinty poznáš zmenšeně malý septakord.</p>
        </div>
        <p>Akordy maj9, 7♭9 a 7♯9 si procvičíš i v části „Akordy (současně)“ na úrovni 4.</p>
      </div>`,
    tr: `
      <div class="article-body">
        <h2>Bir akor, iki voicing</h2>
        <p class="article-lead">Voicing, akor seslerinin partiler arasında nasıl dağıtıldığıdır. C7’yi iki kez dinle. Kök ses C basta kalır. Hangi nota yukarı çıkar?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Dar C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Geniş C7</button>
          <p>Üçlü olan E, bir oktav yukarı sıçrar. Şimdi küçük yedili, üçlünün altında yer alır. Bu nota uluslararası yazımda B♭, Alman yazımında ise B olarak adlandırılır.</p>
        </div>
        <h3>Neleri çıkarabilirsin</h3>
        <p>Her iki örnekte de beşli olan G kullanılmaz. C üzerinde büyük üçlü ve küçük yedili, bunun C7 olduğunu anlamak için şimdiden yeterlidir. Yediliyi yarım ses tizleştirirsen Cmaj7 elde edersin. Büyük dokuzlu olan D’yi eklersen Cmaj9 olur.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Beşlisiz Cmaj9</button>
        <h3>Bir yarım sesin belirleyici olduğu an</h3>
        <p>Sonraki iki akor aynı kök sese, küçük üçlüye ve küçük yediliye sahiptir. Diğer sesler arasında beşli G’yi takip et. İkinci örnekte bir yarım ses pestleşir.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Yarı eksik akoru duyulur kılan da işte bu eksik beşlidir.</p>
        </div>
        <p>maj9, 7♭9 ve 7♯9 ile daha fazla alıştırma yapmak için “Akorlar (Eşzamanlı)” modunun 4. seviyesini dene.</p>
      </div>`,
    uk: `
      <div class="article-body">
        <h2>Один акорд, два войсінги</h2>
        <p class="article-lead">Войсінг — це спосіб розподілу тонів акорду між голосами. Послухай C7 двічі. Основний тон C залишається в басу. Яка нота переміщується вгору?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Тісний C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Широкий C7</button>
          <p>Терція E стрибає на октаву вгору. Тепер мала септима опиняється під терцією. У міжнародній системі запису ця нота називається B♭, а в німецькій — B.</p>
        </div>
        <h3>Що можна опустити</h3>
        <p>Обидва приклади обходяться без квінти G. Над C велика терція та мала септима вже самі по собі дають почути C7. Підвищ септиму на півтон — і вийде Cmaj7. Додай D, велику нону, щоб отримати Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 без квінти</button>
        <h3>Коли вирішує один півтон</h3>
        <p>Наступні два акорди мають однакові основний тон, малу терцію та малу септиму. Простеж за квінтою G серед інших нот. У другому прикладі вона знижується на півтон.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Саме ця зменшена квінта робить напівзменшений акорд виразно чутним.</p>
        </div>
        <p>Щоб більше потренувати maj9, 7♭9 і 7♯9, спробуй рівень 4 у режимі «Акорди (Одночасні)».</p>
      </div>`,
    ur: `
      <div class="article-body">
        <h2>ایک کورڈ، دو وائسنگز</h2>
        <p class="article-lead">وائسنگ سے مراد آوازوں میں کورڈ کے سُروں کی تقسیم ہے۔ C7 کو دو بار سنیں۔ بنیادی سُر C باس میں رہتا ہے۔ کون سا سُر اوپر جاتا ہے؟</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ قریبی C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ کھلا C7</button>
          <p>تھرڈ یعنی E ایک آکٹیو اوپر چھلانگ لگاتا ہے۔ اب چھوٹا سیونتھ، تھرڈ کے نیچے آ جاتا ہے۔ بین الاقوامی تحریر میں اس سُر کو B♭ اور جرمن تحریر میں B کہا جاتا ہے۔</p>
        </div>
        <h3>آپ کیا چھوڑ سکتے ہیں</h3>
        <p>دونوں مثالوں میں ففتھ یعنی G شامل نہیں ہے۔ C کے اوپر بڑا تھرڈ اور چھوٹا سیونتھ پہلے ہی بتا دیتے ہیں کہ یہ C7 ہے۔ سیونتھ کو ایک سیمی ٹون اوپر اٹھائیں تو Cmaj7 بن جاتا ہے۔ بڑا نائنتھ یعنی D شامل کریں تو Cmaj9 بن جاتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ ففتھ کے بغیر Cmaj9</button>
        <h3>جب ایک سیمی ٹون فیصلہ کرتا ہے</h3>
        <p>اگلے دو کورڈز میں بنیادی سُر، چھوٹا تھرڈ اور چھوٹا سیونتھ ایک جیسے رہتے ہیں۔ باقی سُروں کے درمیان ففتھ یعنی G پر دھیان دیں۔ دوسری مثال میں یہ ایک سیمی ٹون نیچے اترتا ہے۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>یہی ڈمنشڈ ففتھ، ہاف ڈمنشڈ کورڈ کو نمایاں بناتا ہے۔</p>
        </div>
        <p>maj9، ⁦7♭9⁩ اور ⁦7♯9⁩ کی مزید مشق کے لیے «کورڈز (بیک وقت)» کا لیول 4 آزمائیں۔</p>
      </div>`,
    ar: `
      <div class="article-body">
        <h2>تآلف واحد، توزيعان</h2>
        <p class="article-lead">التوزيع (Voicing) هو الطريقة التي تتوزّع بها نغمات التآلف بين الأصوات. استمع إلى C7 مرتين. تبقى النغمة الأساسية C في الباص. أي نغمة تصعد إلى الأعلى؟</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 ضيّق</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 واسع</button>
          <p>تقفز الثالثة E أوكتافًا إلى الأعلى. والآن تقع السابعة الصغيرة تحت الثالثة. تُسمّى هذه النغمة B♭ في التدوين الدولي وB في التدوين الألماني.</p>
        </div>
        <h3>ما يمكنك الاستغناء عنه</h3>
        <p>يستغني كلا المثالين عن الخامسة G. فوق C، تكفي الثالثة الكبيرة والسابعة الصغيرة لتمييز C7. ارفع السابعة نصف نغمة لتحصل على Cmaj7. وأضِف التاسعة الكبيرة D لتصنع Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 بدون الخامسة</button>
        <h3>عندما يحسم نصف نغمة الفارق</h3>
        <p>يشترك التآلفان التاليان في النغمة الأساسية نفسها والثالثة الصغيرة والسابعة الصغيرة. تتبّع الخامسة G بين النغمات الأخرى. في المثال الثاني تهبط بمقدار نصف نغمة.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>تلك الخامسة الناقصة هي ما يجعل التآلف نصف الناقص مسموعًا بوضوح.</p>
        </div>
        <p>وللمزيد من التمرّن على maj9 و⁦7♭9⁩ و⁦7♯9⁩، جرّب المستوى 4 في «التآلفات (متزامنة)».</p>
      </div>`,
    sv: `
      <div class="article-body">
        <h2>Ett ackord, två lägen</h2>
        <p class="article-lead">En voicing är hur ackordets toner fördelas på stämmorna. Hör C7 två gånger. Grundtonen C ligger kvar i basen. Vilken ton flyttar uppåt?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tätt</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 spritt</button>
          <p>Tersen E hoppar upp en oktav. Nu ligger den lilla septiman under tersen. Den skrivs B♭ och kallas Bess på svenska.</p>
        </div>
        <h3>Vad du kan utelämna</h3>
        <p>Båda exemplen klarar sig utan kvinten G. Redan den stora tersen och den lilla septiman över C visar att det är C7. Höjer du septiman en halvton får du Cmaj7. Med den stora nonan D blir det Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 utan kvint</button>
        <h3>När en halvton avgör</h3>
        <p>I de två nästa klangerna är grundton, liten ters och liten septima desamma. Följ kvinten G mellan de andra tonerna. I det andra exemplet sjunker den en halvton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Först den förminskade kvinten gör det halvförminskade ackordet hörbart.</p>
        </div>
        <p>Öva även maj9, 7♭9 och 7♯9 under ”Ackord (samtidigt)” på nivå 4.</p>
      </div>`,
    el: `
      <div class="article-body">
        <h2>Μία συγχορδία, δύο voicings</h2>
        <p class="article-lead">Voicing είναι ο τρόπος που μοιράζονται οι νότες της συγχορδίας στις φωνές. Άκου τη C7 δύο φορές. Η θεμέλιος ντο μένει στο μπάσο. Ποια νότα ανεβαίνει;</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 σε κλειστή θέση</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 σε ανοιχτή θέση</button>
          <p>Η τρίτη, η μι, πηδά μία οκτάβα πιο πάνω. Η μικρή εβδόμη, η σι♭, βρίσκεται τώρα κάτω από την τρίτη. Στα σύμβολα συγχορδιών αυτή η νότα γράφεται B♭.</p>
        </div>
        <h3>Τι μπορείς να αφήσεις έξω</h3>
        <p>Και στα δύο παραδείγματα λείπει η πέμπτη, η σολ. Πάνω από τη ντο, η μεγάλη τρίτη και η μικρή εβδόμη αρκούν για να αναγνωρίσεις τη C7. Αν ανεβάσεις την εβδόμη ένα ημιτόνιο, έχεις Cmaj7. Αν προσθέσεις τη ρε, τη μεγάλη ενάτη, γίνεται Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 χωρίς την πέμπτη</button>
        <h3>Όταν μετρά ένα ημιτόνιο</h3>
        <p>Οι επόμενες δύο συγχορδίες έχουν την ίδια θεμέλιο, την ίδια μικρή τρίτη και την ίδια μικρή εβδόμη. Πρόσεξε την πέμπτη, τη σολ, ανάμεσα στις άλλες νότες. Στο δεύτερο παράδειγμα κατεβαίνει ένα ημιτόνιο.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Από αυτή την ελαττωμένη πέμπτη αναγνωρίζεις την ημιελαττωμένη συγχορδία.</p>
        </div>
        <p>Για περισσότερη εξάσκηση με maj9, 7♭9 και 7♯9 δοκίμασε το επίπεδο 4 στις «Συγχορδίες (ταυτόχρονες)».</p>
      </div>`,
    fi: `
      <div class="article-body">
        <h2>Yksi sointu, kaksi hajotusta</h2>
        <p class="article-lead">Hajotus (engl. voicing) kertoo, miten soinnun sävelet jakautuvat eri äänille. Kuuntele C7 kahdesti. Pohjasävel C pysyy bassossa. Mikä sävel siirtyy ylemmäs?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7, ahdas asettelu</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7, hajallinen asettelu</button>
          <p>Terssi E hyppää oktaavin ylemmäs. Pieni septimi on nyt terssin alapuolella. Suomessa tämän sävelen nimi on B, kansainvälisesti B♭.</p>
        </div>
        <h3>Mitä voit jättää pois</h3>
        <p>Kummastakin esimerkistä puuttuu kvintti G. C:n päällä jo suuri terssi ja pieni septimi tekevät soinnusta C7:n. Kun nostat septimiä puolisävelaskelen, saat Cmaj7:n. Lisää suuri nooni D, niin syntyy Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 ilman kvinttiä</button>
        <h3>Kun puolisävelaskel ratkaisee</h3>
        <p>Seuraavissa kahdessa soinnussa on sama pohjasävel, sama pieni terssi ja sama pieni septimi. Etsi muiden sävelten joukosta kvintti G. Toisessa esimerkissä se laskee puolisävelaskelen.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Juuri tästä vähennetystä kvintistä puolivähennetyn soinnun tunnistaa.</p>
        </div>
        <p>Sointuja maj9, 7♭9 ja 7♯9 voit harjoitella lisää harjoituksen ”Soinnut (yhtä aikaa)” tasolla 4.</p>
      </div>`,
    pt: `
      <div class="article-body">
        <h2>Um acorde, dois voicings</h2>
        <p class="article-lead">Voicing é a forma como as notas do acorde se distribuem entre as vozes. Ouça o C7 duas vezes. A fundamental Dó fica no baixo. Qual nota sobe?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 fechado</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 aberto</button>
          <p>A terça, Mi, salta uma oitava para cima. A sétima menor fica agora abaixo da terça. Essa nota se chama Si♭: B♭ na notação internacional e B na alemã.</p>
        </div>
        <h3>O que dá para omitir</h3>
        <p>Os dois exemplos omitem a quinta, Sol. Acima do Dó, a terça maior e a sétima menor já identificam o C7. Suba a sétima um semitom, e você tem o Cmaj7. Acrescente Ré, a nona maior, e surge o Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 sem quinta</button>
        <h3>Quando um semitom decide</h3>
        <p>Os próximos dois acordes têm a mesma fundamental, a mesma terça menor e a mesma sétima menor. Preste atenção na quinta, Sol, entre as outras notas. No segundo exemplo, ela desce um semitom.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>É essa quinta diminuta que faz o acorde meio-diminuto se destacar.</p>
        </div>
        <p>Para praticar mais maj9, 7♭9 e 7♯9, experimente o nível 4 de “Acordes (em bloco)”.</p>
      </div>`,
    ja: `
      <div class="article-body">
        <h2>1つのコード、2つのヴォイシング</h2>
        <p class="article-lead">ヴォイシングとは、コードの音を声部に振り分ける方法です。C7を2回聴きましょう。根音のCは、いちばん下のままです。どの音が上へ移りますか？</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7（クローズ）</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7（オープン）</button>
          <p>3度のEが、1オクターブ上へ跳びます。すると、短7度は3度より下になります。この音は国際式でB♭、ドイツ式でBと書きます。</p>
        </div>
        <h3>省いてもよい音</h3>
        <p>どちらの例にも、5度のGがありません。Cの上の長3度と短7度だけで、もうC7だとわかります。7度を半音上げるとCmaj7、長9度のDを足すとCmaj9になります。</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ 5度のないCmaj9</button>
        <h3>半音1つが大切なとき</h3>
        <p>次の2つのコードは、根音、短3度、短7度が同じです。ほかの音の中から、5度のGを聴き取りましょう。2つ目の例では、それが半音下がります。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>この減5度が、ハーフディミニッシュの決め手です。</p>
        </div>
        <p>maj9、7♭9、7♯9をもっと練習するなら、「コード（同時）」のレベル4へどうぞ。</p>
      </div>`,
    ko: `
      <div class="article-body">
        <h2>코드 하나, 배치 두 가지</h2>
        <p class="article-lead">보이싱은 코드톤을 성부에 나누어 놓는 방법이에요. C7을 두 번 들어 보세요. 근음 C는 베이스에 그대로 있어요. 어느 음이 위로 옮겨 가나요?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 좁게</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 넓게</button>
          <p>3음 E가 한 옥타브 위로 뛰어요. 이제 7음 B♭이 3음 아래에 있어요.</p>
        </div>
        <h3>빼도 되는 음</h3>
        <p>두 예 모두 5음 G가 없어요. C 위의 장3도와 단7도만으로도 C7인 것을 알아들을 수 있어요. 7음을 반음 올리면 Cmaj7이 돼요. 장9도 음 D를 더하면 Cmaj9가 돼요.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ 5음을 뺀 Cmaj9</button>
        <h3>반음 하나가 결정할 때</h3>
        <p>다음 두 소리에서는 근음, 단3도, 단7도가 그대로예요. 다른 음 사이에 있는 5음 G를 따라가 보세요. 두 번째 예에서는 반음 내려가요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>감5도가 되어야 비로소 하프 디미니쉬드 코드로 들려요.</p>
        </div>
        <p>maj9, 7♭9, 7♯9는 ‘코드 (동시에)’ 연습의 레벨 4에서도 연습할 수 있어요.</p>
      </div>`,
    hu: `
      <div class="article-body">
        <h2>Egy akkord, két fekvés</h2>
        <p class="article-lead">A felrakás az akkordhangok elosztása a szólamok között. Hallgasd meg kétszer a C7-et. A C alaphang a basszusban marad. Melyik hang vándorol felfelé?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 szűk fekvésben</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tág fekvésben</button>
          <p>Az E terc egy oktávval feljebb ugrik. Így a kis szeptim a terc alá kerül. Magyar neve B, nemzetközi jelölése B♭.</p>
        </div>
        <h3>Mit hagyhatsz el</h3>
        <p>Mindkét példa megvan a G kvint nélkül. A C fölött már a nagy tercből és a kis szeptimből hallod, hogy C7. Ha a szeptimet egy félhanggal felemeled, Cmaj7 lesz belőle. A D nagy nónával pedig Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 kvint nélkül</button>
        <h3>Amikor egy félhang dönt</h3>
        <p>A következő két hangzásban az alaphang, a kis terc és a kis szeptim ugyanaz marad. Kövesd a G kvintet a többi hang között. A második példában egy félhanggal lejjebb kerül.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Csak a szűkített kvint teszi hallhatóvá a félszűkített akkordot.</p>
        </div>
        <p>A maj9, a 7♭9 és a 7♯9 akkordot az „Akkordok (egyszerre)” gyakorlat 4. szintjén is gyakorolhatod.</p>
      </div>`
  }))
});
