// Lauscher • Wissen – Jazzverbindungen
"use strict";

registerArticle({
  id: "art-jazz-progressions",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4"/></svg>',
  badgeClass: "badge-sage",
  title: text({
    "de": "Jazzverbindungen hören",
    "en": "Hearing jazz progressions",
    "fr": "Entendre les progressions jazz",
    "es": "Escuchar progresiones de jazz",
    "it": "Ascoltare le progressioni jazz",
    "nl": "Jazzprogressies horen",
    "da": "At høre jazzprogressioner",
    "no": "Å høre jazzprogresjoner",
    "pl": "Słyszenie progresji jazzowych",
    "cs": "Jak slyšet jazzové postupy",
    "tr": "Caz akor yürüyüşlerini duymak",
    "uk": "Слухання джазових послідовностей",
    "ur": "جاز پروگریشنز سننا",
    "ar": "سماع تتابعات الجاز",
    sv: "Hör ackordföljder i jazz",
    el: "Άκου διαδοχές της τζαζ",
    fi: "Jazzin sointukulkujen kuuleminen",
    pt: "Ouvir progressões de jazz",
    ja: "ジャズのコード進行を聴く",
    ko: "재즈 코드 연결 듣기",
    hu: "Jazzmenetek hallás után"
  }),
  subtitle: text({
    "de": "Vom ii–V–I zum Turnaround und zur Tritonussubstitution",
    "en": "From ii–V–I to turnarounds and tritone substitution",
    "fr": "Du ii–V–I aux turnarounds et à la substitution tritonique",
    "es": "Del ii–V–I a los turnarounds y la sustitución de tritono",
    "it": "Dal ii–V–I ai turnaround e alla sostituzione di tritono",
    "nl": "Van ii–V–I naar turnarounds en tritonussubstitutie",
    "da": "Fra ii–V–I til turnaround og tritonussubstitution",
    "no": "Fra ii–V–I til turnaround og tritonussubstitusjon",
    "pl": "Od ii–V–I do turnaroundów i substytucji trytonowej",
    "cs": "Od ii–V–I k turnaroundu a tritónové substituci",
    "tr": "ii–V–I'dan turnaround'lara ve triton ikamesine",
    "uk": "Від ii–V–I до зворотів turnaround і тритонової заміни",
    "ur": "ii–V–I سے ٹرن اراؤنڈز اور ٹرائی ٹون متبادل تک",
    "ar": "من ii–V–I إلى التتابعات الختامية (turnarounds) واستبدال الترايتون",
    sv: "Från ii–V–I till turnarounds och tritonussubstitution",
    el: "Από το ii–V–I ως τα turnaround και την αντικατάσταση τριτόνου",
    fi: "Kulusta ii–V–I turnaroundeihin ja tritonuskorvaukseen",
    pt: "Do ii–V–I ao turnaround e à substituição tritonal",
    ja: "ii–V–Iから、ターンアラウンドと裏コードまで",
    ko: "ii–V–I에서 턴어라운드와 트라이톤 대리까지",
    hu: "A ii–V–I menettől a turnaroundig és a tritónuszhelyettesítésig"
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
    "ur": "جاز ہارمنی",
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
        <h2>Zwei Wege nach C-Dur</h2>
        <p class="article-lead">Hör auf den Bass. Beginnt er auf D oder F? Beide Folgen führen über G7 zurück zur Tonika Cmaj7. Hier hörst du die Folgen direkt. In der Übung erklingt zuerst die Tonika als Orientierung.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 steht auf der zweiten Stufe. Die Verbindung ii7–V7–Imaj7 heißt kurz ii–V–I. Das F aus Dm7 bleibt in G7 liegen und sinkt dann einen Halbton zum E. Im zweiten Beispiel startet der Bass auf der vierten Stufe.</p>
        </div>
        <h3>In Moll</h3>
        <p>Über D hörst du jetzt F, As und C. Die verminderte Quinte As macht aus Dm7 einen halbverminderten Akkord (iiø7). Vergleiche ihn mit Fm7 (iv7). G7 löst sich hier in einen einfachen c-Moll-Dreiklang auf.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Ein Turnaround führt zurück zum Anfang</h3>
        <p>Höre die Folge zweimal hintereinander. Das offene Ende auf G7 zieht wieder zu Cmaj7. Im zweiten Beispiel steigt die Terz von Am7 von C auf Cis. So wird aus vi7 die Zwischendominante A7 (VI7), die zu Dm7 drängt.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Ersetze G7 durch Des7 (♭II7). Die Grundtöne G und Des liegen einen Tritonus auseinander. Die beiden Leittöne H und F aus G7 bleiben im Klang erhalten. In Des7 heißt das H nun Ces. Terz und Septime tauschen ihre Rollen. Der Bass geht in zwei Halbtonschritten von D über Des nach C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`,
    en: `
      <div class="article-body">
        <h2>Two paths to C major</h2>
        <p class="article-lead">Follow the bass. Does it start on D or F? Both progressions lead through G7 back to the tonic Cmaj7. These examples start right away. In the exercise you hear the tonic first for orientation.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 is built on the second degree. We call ii7–V7–Imaj7 a ii–V–I for short. The F in Dm7 stays in G7 and then drops a semitone to E. In the second example the bass starts on the fourth degree.</p>
        </div>
        <h3>In minor</h3>
        <p>Above D you now hear F, A♭ and C. The diminished fifth A♭ turns Dm7 into a half-diminished chord (iiø7). Compare it with Fm7 (iv7). Here G7 resolves to a plain C minor triad.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>A turnaround leads back to the start</h3>
        <p>Play the progression twice in a row. The open ending on G7 pulls back to Cmaj7. In the second example the third of Am7 rises from C to C♯. This turns vi7 into the secondary dominant A7 (VI7), leading to Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritone substitution</h3>
        <p>Replace G7 with D♭7 (♭II7). Their roots G and D♭ are a tritone apart. Both guide tones of G7, B and F, still sound. In D♭7 we spell B as C♭. The third and seventh swap roles. The bass moves down two semitones from D through D♭ to C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    fr: `
      <div class="article-body">
        <h2>Deux chemins vers do majeur</h2>
        <p class="article-lead">Suis la basse. Commence-t-elle par D ou par F ? Les deux progressions passent par G7 pour revenir à la tonique Cmaj7. Ces exemples démarrent tout de suite. Dans l'exercice, tu entends d'abord la tonique pour te repérer.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 est construit sur le deuxième degré. On appelle ii7–V7–Imaj7 un ii–V–I en abrégé. Le F de Dm7 reste dans G7, puis descend d'un demi-ton vers E. Dans le deuxième exemple, la basse commence sur le quatrième degré.</p>
        </div>
        <h3>En mineur</h3>
        <p>Au-dessus de D, tu entends maintenant F, A♭ et C. La quinte diminuée A♭ transforme Dm7 en accord demi-diminué (iiø7). Compare-le avec Fm7 (iv7). Ici, G7 se résout sur une simple triade de do mineur.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Un turnaround ramène au début</h3>
        <p>Écoute la progression deux fois de suite. La fin ouverte sur G7 attire de nouveau vers Cmaj7. Dans le deuxième exemple, la tierce de Am7 monte de C à C♯. Cela transforme vi7 en dominante secondaire A7 (VI7), qui mène vers Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Substitution tritonique</h3>
        <p>Remplace G7 par D♭7 (♭II7). Leurs fondamentales G et D♭ sont séparées par un triton. Les deux notes guides de G7, B et F, continuent de sonner. Dans D♭7, B s'écrit C♭. La tierce et la septième échangent leurs rôles. La basse descend de deux demi-tons, de D à C en passant par D♭.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    es: `
      <div class="article-body">
        <h2>Dos caminos hacia Do mayor</h2>
        <p class="article-lead">Sigue el bajo. ¿Empieza en D o en F? Ambas progresiones pasan por G7 y vuelven a la tónica Cmaj7. Estos ejemplos suenan directamente. En el ejercicio oyes primero la tónica para orientarte.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 se construye sobre el segundo grado. Llamamos ii7–V7–Imaj7 simplemente ii–V–I. El F de Dm7 se mantiene en G7 y luego baja un semitono hasta E. En el segundo ejemplo, el bajo empieza en el cuarto grado.</p>
        </div>
        <h3>En menor</h3>
        <p>Sobre D ahora oyes F, A♭ y C. La quinta disminuida A♭ convierte Dm7 en un acorde semidisminuido (iiø7). Compáralo con Fm7 (iv7). Aquí G7 resuelve en una tríada simple de Do menor.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Un turnaround te lleva de vuelta al principio</h3>
        <p>Escucha la progresión dos veces seguidas. El final abierto en G7 vuelve a tirar hacia Cmaj7. En el segundo ejemplo, la tercera de Am7 sube de C a C♯. Así vi7 se convierte en la dominante secundaria A7 (VI7), que empuja hacia Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Sustitución de tritono</h3>
        <p>Sustituye G7 por D♭7 (♭II7). Sus fundamentales G y D♭ están separadas por un tritono. Las dos notas guía de G7, B y F, siguen sonando. En D♭7 escribimos B como C♭. La tercera y la séptima intercambian sus papeles. El bajo desciende dos semitonos desde D pasando por D♭ hasta C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    it: `
      <div class="article-body">
        <h2>Due strade verso Do maggiore</h2>
        <p class="article-lead">Segui il basso. Parte da D o da F? Entrambe le progressioni passano per G7 e tornano alla tonica Cmaj7. Questi esempi partono subito. Nell'esercizio senti prima la tonica per orientarti.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 si trova sul secondo grado. Chiamiamo ii7–V7–Imaj7 in breve ii–V–I. Il F di Dm7 resta in G7 e poi scende di un semitono fino a E. Nel secondo esempio il basso parte dal quarto grado.</p>
        </div>
        <h3>In minore</h3>
        <p>Sopra D ora senti F, A♭ e C. La quinta diminuita A♭ trasforma Dm7 in un accordo semidiminuito (iiø7). Confrontalo con Fm7 (iv7). Qui G7 risolve su una semplice triade di Do minore.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Un turnaround riporta all'inizio</h3>
        <p>Ascolta la progressione due volte di fila. Il finale aperto su G7 richiama di nuovo verso Cmaj7. Nel secondo esempio la terza di Am7 sale da C a C♯. Così vi7 diventa la dominante secondaria A7 (VI7), che spinge verso Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Sostituzione di tritono</h3>
        <p>Sostituisci G7 con D♭7 (♭II7). Le loro fondamentali G e D♭ distano un tritono. Entrambe le note guida di G7, B e F, continuano a suonare. In D♭7 scriviamo B come C♭. Terza e settima si scambiano i ruoli. Il basso scende di due semitoni da D passando per D♭ fino a C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    nl: `
      <div class="article-body">
        <h2>Twee wegen naar C-majeur</h2>
        <p class="article-lead">Luister naar de bas. Begint die op D of F? Beide progressies leiden via G7 terug naar de tonica Cmaj7. Hier hoor je de progressies meteen. In de oefening klinkt eerst de tonica ter oriëntatie.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 staat op de tweede trap. De verbinding ii7–V7–Imaj7 heet kortweg ii–V–I. De F uit Dm7 blijft in G7 liggen en zakt daarna een halve toon naar E. In het tweede voorbeeld begint de bas op de vierde trap.</p>
        </div>
        <h3>In mineur</h3>
        <p>Boven D hoor je nu F, As en C. De verminderde kwint As maakt van Dm7 een halfverminderd akkoord (iiø7). Vergelijk het met Fm7 (iv7). G7 lost hier op in een eenvoudige c-mineurdrieklank.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Een turnaround leidt terug naar het begin</h3>
        <p>Luister twee keer achter elkaar naar de progressie. Het open einde op G7 trekt weer naar Cmaj7. In het tweede voorbeeld stijgt de terts van Am7 van C naar Cis. Zo wordt vi7 de tussendominant A7 (VI7), die naar Dm7 stuwt.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitutie</h3>
        <p>Vervang G7 door D♭7 (♭II7). De grondtonen G en Des liggen een tritonus uit elkaar. Beide leidtonen van G7, B en F, blijven in de klank behouden. In D♭7 wordt de B als Ces geschreven. Terts en septiem wisselen van rol. De bas daalt in twee halve tonen van D via Des naar C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    da: `
      <div class="article-body">
        <h2>To veje til c-dur</h2>
        <p class="article-lead">Lyt til bassen. Begynder den på D eller F? Begge progressioner fører via G7 tilbage til tonika Cmaj7. Her hører du progressionerne direkte. I øvelsen klinger tonika først som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på det andet trin. Forbindelsen ii7–V7–Imaj7 kaldes kort ii–V–I. F-en fra Dm7 bliver liggende i G7 og synker så én halvtone til E. I det andet eksemplet starter bassen på det fjerde trin.</p>
        </div>
        <h3>I mol</h3>
        <p>Over D hører du nu F, As og C. Den formindskede kvint As gør Dm7 om til en halvformindsket akkord (iiø7). Sammenlign den med Fm7 (iv7). G7 løser sig her op i en enkel c-mol-treklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tilbage til starten</h3>
        <p>Hør progressionen to gange efter hinanden. Den åbne slutning på G7 trækker tilbage til Cmaj7. I det andet eksemplet stiger tertsen i Am7 fra C til Cis. Sådan bliver vi7 til bidominanten A7 (VI7), som presser mod Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Erstat G7 med Des7 (♭II7). Grundtonerne G og Des ligger én tritonus fra hinanden. Begge guide tones H og F fra G7 bliver værende i klangen. I Des7 kaldes H nu Ces. Terts og septim skifter roller. Bassen går i to halvtonetrin fra D via Des til C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`,
    no: `
      <div class="article-body">
        <h2>To veier til C-dur</h2>
        <p class="article-lead">Lytt til bassen. Begynner den på D eller F? Begge progresjonene fører via G7 tilbake til tonika Cmaj7. Her hører du progresjonene direkte. I øvelsen klinger tonika først som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på det andre trinnet. Forbindelsen ii7–V7–Imaj7 kalles kort ii–V–I. F-en fra Dm7 blir liggende i G7 og synker så én halvtone til E. I det andre eksempelet starter bassen på det fjerde trinnet.</p>
        </div>
        <h3>I moll</h3>
        <p>Over D hører du nå F, Ass og C. Den forminskede kvinten Ass gjør Dm7 om til en halvforminsket akkord (iiø7). Sammenlign den med Fm7 (iv7). G7 løser seg her opp i en enkel c-moll-treklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tilbake til starten</h3>
        <p>Hør progresjonen to ganger etter hverandre. Den åpne slutten på G7 trekker tilbake til Cmaj7. I det andre eksempelet stiger tersen i Am7 fra C til Ciss. Slik blir vi7 til bidominanten A7 (VI7), som presser mot Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitusjon</h3>
        <p>Erstatt G7 med Dess7 (♭II7). Grunntonene G og Dess ligger én tritonus fra hverandre. Begge guide tones H og F fra G7 blir værende i klangen. I Dess7 kalles H nå Cess. Ters og septim bytter roller. Bassen går i to halvtonetrinn fra D via Dess til C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Dess7 – Cmaj7</button>
      </div>`,
    pl: `
      <div class="article-body">
        <h2>Dwie drogi do C-dur</h2>
        <p class="article-lead">Śledź linię basu. Zaczyna się od D czy od F? Oba połączenia prowadzą przez G7 z powrotem do toniki Cmaj7. Te przykłady słyszysz od razu. W ćwiczeniu najpierw zabrzmi tonika dla orientacji.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 leży na drugim stopniu. Połączenie ii7–V7–Imaj7 nazywamy w skrócie ii–V–I. Dźwięk F z Dm7 zostaje w G7, a potem opada o półton na E. W drugim przykładzie bas startuje na czwartym stopniu.</p>
        </div>
        <h3>W moll</h3>
        <p>Nad dźwiękiem D słyszysz teraz F, As i C. Kwinta zmniejszona As zamienia Dm7 w akord półzmniejszony (iiø7). Porównaj go z Fm7 (iv7). Tutaj G7 rozwiązuje się na zwykły trójdźwięk c-moll.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround prowadzi z powrotem na początek</h3>
        <p>Posłuchaj tej progresji dwa razy z rzędu. Otwarte zakończenie na G7 znów ciągnie do Cmaj7. W drugim przykładzie tercja akordu Am7 podnosi się z C na Cis. Dzięki temu vi7 staje się dominantą wtrąconą A7 (VI7), która dąży do Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Substytucja trytonowa</h3>
        <p>Zastąp G7 akordem Des7 (♭II7). Ich prymy G i Des dzieli tryton. Oba dźwięki prowadzące z G7 — H i F — nadal brzmią w tym współbrzmieniu. W Des7 dźwięk H zapisujemy jako Ces. Tercja i septyma zamieniają się rolami. Bas schodzi o dwa półtony z D przez Des do C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`,
    cs: `
      <div class="article-body">
        <h2>Dvě cesty do C dur</h2>
        <p class="article-lead">Poslouchej bas. Začíná na D, nebo na F? Oba postupy vedou přes G7 zpátky na tóniku Cmaj7. Tady slyšíš postupy rovnou. Ve cvičení zazní nejdřív pro orientaci tónika.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 stojí na druhém stupni. Postupu ii7–V7–Imaj7 se krátce říká ii–V–I. Tón F z Dm7 zůstává v G7 ležet a potom klesne o půltón na E. Ve druhé ukázce začíná bas na čtvrtém stupni.</p>
        </div>
        <h3>V moll</h3>
        <p>Nad D teď slyšíš F, As a C. Zmenšená kvinta As udělá z Dm7 zmenšeně malý septakord (iiø7). Porovnej ho s Fm7 (iv7). G7 se tu rozvádí do prostého kvintakordu c moll.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround vede zpátky na začátek</h3>
        <p>Poslechni si postup dvakrát za sebou. Otevřený konec na G7 táhne zase ke Cmaj7. Ve druhé ukázce stoupne tercie z Am7 z C na Cis. Z vi7 se tak stane mimotonální dominanta A7 (VI7), která se žene k Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritónová substituce</h3>
        <p>Nahraď G7 akordem Des7 (♭II7). Základní tóny G a Des jsou od sebe vzdálené tritón. Oba vodicí tóny H a F z G7 ve zvuku zůstanou. V Des7 se H jmenuje Ces. Tercie a septima si vymění role. Bas jde dvěma půltónovými kroky z D přes Des na C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`,
    tr: `
      <div class="article-body">
        <h2>Do majöre giden iki yol</h2>
        <p class="article-lead">Bas çizgisini takip et. D ile mi başlıyor yoksa F ile mi? Her iki yürüyüş de G7 üzerinden tonik Cmaj7'ye geri döner. Buradaki örnekler doğrudan başlar. Alıştırmada ise yönünü bulman için önce tonik duyulur.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 ikinci derece üzerinde kurulur. ii7–V7–Imaj7 bağlantısına kısaca ii–V–I deriz. Dm7 içindeki F sesi G7'de de kalır ve ardından yarım ses inerek E'ye gider. İkinci örnekte bas dördüncü dereceden başlar.</p>
        </div>
        <h3>Minörde</h3>
        <p>D üzerinde artık F, A♭ ve C duyarsın. Eksik beşli A♭, Dm7'yi yarı eksiltilmiş akora (iiø7) dönüştürür. Onu Fm7 (iv7) ile karşılaştır. Burada G7 sade bir Do minör üçlüsüne çözülür.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround başa geri götürür</h3>
        <p>Akor yürüyüşünü arka arkaya iki kez dinle. G7 üzerindeki açık bitiş yeniden Cmaj7'ye çeker. İkinci örnekte Am7'nin üçlüsü C'den C♯'e yükselir. Böylece vi7, Dm7'ye yönelen ikincil dominant A7'ye (VI7) dönüşür.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Triton ikamesi</h3>
        <p>G7 yerine D♭7 (♭II7) kullan. Kök sesleri G ve D♭ birbirinden bir triton uzaklıktadır. G7'nin her iki kılavuz sesi olan B ve F tınlamaya devam eder. D♭7 içinde B sesini C♭ olarak yazarız. Üçlü ve yedili rollerini değişir. Bas D'den D♭ üzerinden iki yarım ses inerek C'ye ulaşır.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    uk: `
      <div class="article-body">
        <h2>Два шляхи до до мажору</h2>
        <p class="article-lead">Стеж за басом. Він починається з D чи з F? Обидві послідовності через G7 повертаються до тоніки Cmaj7. Ці приклади звучать одразу. У вправі ти спершу почуєш тоніку для орієнтації.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 будується на другому ступені. Послідовність ii7–V7–Imaj7 скорочено називають ii–V–I. Нота F із Dm7 лишається в G7, а потім опускається на півтон до E. У другому прикладі бас стартує з четвертого ступеня.</p>
        </div>
        <h3>У мінорі</h3>
        <p>Над D ти тепер чуєш F, A♭ і C. Зменшена квінта A♭ перетворює Dm7 на напівзменшений акорд (iiø7). Порівняй його з Fm7 (iv7). Тут G7 розв'язується у простий тризвук до мінору.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Зворот turnaround веде назад до початку</h3>
        <p>Послухай послідовність двічі поспіль. Відкрите завершення на G7 знову тягне до Cmaj7. У другому прикладі терція акорду Am7 підіймається з C до C♯. Так vi7 стає побічною домінантою A7 (VI7), що веде до Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Тритонова заміна</h3>
        <p>Заміни G7 на D♭7 (♭II7). Їхні основні тони G і D♭ розташовані на відстані тритону. Обидва провідні тони G7 — B і F — продовжують звучати. У D♭7 звук B записують як C♭. Терція та септима міняються ролями. Бас спускається на два півтони від D через D♭ до C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    ur: `
      <div class="article-body">
        <h2>C میجر کی طرف دو راستے</h2>
        <p class="article-lead">باس کو غور سے سنیں۔ کیا یہ D سے شروع ہوتا ہے یا F سے؟ دونوں پروگریشنز G7 سے گزرتے ہوئے واپس ٹانک Cmaj7 پر آتی ہیں۔ یہ مثالیں فوراً شروع ہو جاتی ہیں۔ مشق میں رہنمائی کے لیے پہلے ٹانک سنائی دیتا ہے۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 دوسرے درجے پر بنتا ہے۔ ہم ii7–V7–Imaj7 کو مختصراً ii–V–I کہتے ہیں۔ Dm7 کا F سُر G7 میں برقرار رہتا ہے اور پھر ایک سیمی ٹون نیچے اتر کر E بن جاتا ہے۔ دوسری مثال میں باس چوتھے درجے سے شروع ہوتا ہے۔</p>
        </div>
        <h3>مائنر میں</h3>
        <p>D کے اوپر اب آپ F، A♭ اور C سنتے ہیں۔ کم ففتھ A♭ کی وجہ سے Dm7 ہاف ڈمنشڈ کورڈ (iiø7) بن جاتا ہے۔ اس کا موازنہ Fm7 (iv7) سے کریں۔ یہاں G7 ایک سادہ C مائنر ٹرائیڈ پر حل ہوتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>ٹرن اراؤنڈ واپس شروعات پر لے آتا ہے</h3>
        <p>پروگریشن کو لگاتار دو بار سنیں۔ G7 پر کھلا اختتام دوبارہ Cmaj7 کی طرف کھینچتا ہے۔ دوسری مثال میں Am7 کا تھرڈ C سے بڑھ کر C♯ ہو جاتا ہے۔ اس طرح vi7 سیکنڈری ڈومیننٹ A7 (VI7) بن جاتا ہے، جو Dm7 کی طرف لے جاتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>ٹرائی ٹون متبادل</h3>
        <p>G7 کی جگہ D♭7 (⁦♭II7⁩) رکھیں۔ ان کے بنیادی سُر G اور D♭ ایک ٹرائی ٹون کے فاصلے پر ہیں۔ G7 کے دونوں گائیڈ ٹونز، B اور F، اب بھی سنائی دیتے ہیں۔ D♭7 میں ہم B کو C♭ لکھتے ہیں۔ تھرڈ اور سیونتھ اپنے کردار بدل لیتے ہیں۔ باس دو سیمی ٹون نیچے اتر کر D سے D♭ کے راستے C پر آتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    ar: `
      <div class="article-body">
        <h2>طريقان إلى دو الكبير</h2>
        <p class="article-lead">تتبّع صوت الباس. هل يبدأ على D أم على F؟ كلا التتابعين يمرّ عبر G7 ليعود إلى درجة القرار Cmaj7. تبدأ هذه الأمثلة فوراً، أما في التمرين فتسمع درجة القرار أولاً لتحديد الاتجاه.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>يُبنى Dm7 على الدرجة الثانية. ونسمّي التتابع ii7–V7–Imaj7 اختصاراً ii–V–I. تبقى نغمة F من Dm7 حاضرة في G7 ثم تهبط نصف درجة إلى E. في المثال الثاني يبدأ الباس على الدرجة الرابعة.</p>
        </div>
        <h3>في الصغير</h3>
        <p>فوق D تسمع الآن F وA♭ وC. الخامسة الناقصة A♭ تحوّل Dm7 إلى تآلف نصف ناقص (iiø7). قارنه مع Fm7 (iv7). هنا يستقرّ G7 على ثلاثي دو الصغير البسيط.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>التتابع الختامي (turnaround) يعيدك إلى البداية</h3>
        <p>استمع إلى التتابع مرتين متتاليتين. النهاية المفتوحة على G7 تجذبك مجدداً نحو Cmaj7. في المثال الثاني ترتفع ثالثة Am7 من C إلى C♯، فيتحول vi7 إلى مسيطرة ثانوية A7 (VI7) تقود إلى Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>استبدال الترايتون</h3>
        <p>استبدل G7 بـ D♭7 (⁦♭II7⁩). يفصل بين أساسيْهما G وD♭ بُعد ترايتون. ولا تزال نغمتا التوجيه في G7، وهما B وF، مسموعتين في الصوت. في D♭7 نكتب B بصيغة C♭، وتتبادل الثالثة والسابعة أدوارهما. يهبط الباس نصفي درجة من D مروراً بـ D♭ إلى C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    sv: `
      <div class="article-body">
        <h2>Två vägar till C-dur</h2>
        <p class="article-lead">Lyssna på basen. Börjar den på D eller F? Båda följderna leder via G7 tillbaka till tonikan Cmaj7. Här hör du följderna direkt. I övningen hörs först tonikan som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på andra steget. Förbindelsen ii7–V7–Imaj7 kallas kort ii–V–I. F från Dm7 ligger kvar i G7 och sjunker sedan en halvton till E. I det andra exemplet börjar basen på fjärde steget.</p>
        </div>
        <h3>I moll</h3>
        <p>Över D hör du nu F, Ass och C. Den förminskade kvinten Ass gör Dm7 till ett halvförminskat ackord (iiø7). Jämför det med Fm7 (iv7). G7 löses här upp till en enkel c-molltreklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tillbaka till början</h3>
        <p>Hör följden två gånger i rad. Det öppna slutet på G7 drar tillbaka till Cmaj7. I det andra exemplet stiger tersen i Am7 från C till Ciss. Då blir vi7 till mellandominanten A7 (VI7), som driver mot Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Byt G7 mot Dess7 (♭II7). Grundtonerna G och Dess ligger en tritonus ifrån varandra. De båda ledtonerna B och F från G7 finns kvar i klangen. I Dess7 heter B nu Cess. Ters och septima byter roll. Basen går i två halvtonssteg från D via Dess till C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Dess7 – Cmaj7</button>
      </div>`,
    el: `
      <div class="article-body">
        <h2>Δύο δρόμοι προς τη Ντο μείζονα</h2>
        <p class="article-lead">Ακολούθησε το μπάσο. Ξεκινά από ρε ή από φα; Και οι δύο διαδοχές γυρίζουν μέσα από τη G7 στην τονική Cmaj7. Αυτά τα παραδείγματα ξεκινούν αμέσως. Στην άσκηση ακούς πρώτα την τονική για προσανατολισμό.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Η Dm7 στηρίζεται στη δεύτερη βαθμίδα. Τη διαδοχή ii7–V7–Imaj7 τη λέμε σύντομα ii–V–I. Η φα της Dm7 μένει στη G7 και μετά κατεβαίνει ένα ημιτόνιο στη μι. Στο δεύτερο παράδειγμα το μπάσο ξεκινά από την τέταρτη βαθμίδα.</p>
        </div>
        <h3>Σε ελάσσονα</h3>
        <p>Πάνω από τη ρε ακούς τώρα φα, λα♭ και ντο. Η ελαττωμένη πέμπτη λα♭ κάνει τη Dm7 ημιελαττωμένη (iiø7). Σύγκρινέ τη με την Fm7 (iv7). Εδώ η G7 λύνεται σε μια απλή ελάσσονα τρίφωνη, τη Cm.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Ένα turnaround γυρίζει στην αρχή</h3>
        <p>Παίξε τη διαδοχή δύο φορές στη σειρά. Το ανοιχτό τέλος στη G7 τραβά πίσω στη Cmaj7. Στο δεύτερο παράδειγμα η τρίτη της Am7 ανεβαίνει από ντο σε ντο♯. Έτσι η vi7 γίνεται η παρενθετική δεσπόζουσα A7 (VI7), που οδηγεί στη Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Αντικατάσταση τριτόνου</h3>
        <p>Βάλε στη θέση της G7 τη D♭7 (♭II7). Οι θεμέλιοι σολ και ρε♭ απέχουν ένα τρίτονο. Και οι δύο νότες-οδηγοί της G7, η σι και η φα, ακούγονται ακόμη. Στη D♭7 γράφουμε τη σι ως ντο♭. Η τρίτη και η εβδόμη αλλάζουν ρόλους. Το μπάσο κατεβαίνει με δύο ημιτόνια, από τη ρε μέσα από τη ρε♭ στη ντο.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    fi: `
      <div class="article-body">
        <h2>Kaksi reittiä C-duuriin</h2>
        <p class="article-lead">Seuraa bassoa. Alkaako se D:stä vai F:stä? Molemmat kulut johtavat G7:n kautta takaisin toonikalle Cmaj7. Nämä esimerkit alkavat heti. Harjoituksessa kuulet ensin toonikan, jotta löydät sävellajin.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 rakentuu toiselle asteelle. Kulkua ii7–V7–Imaj7 kutsutaan lyhyesti nimellä ii–V–I. Dm7:n F pysyy paikallaan G7:ssä ja laskee sitten puolisävelaskelen E:hen. Toisessa esimerkissä basso alkaa neljänneltä asteelta.</p>
        </div>
        <h3>Mollissa</h3>
        <p>D:n päällä kuulet nyt sävelet F, As ja C. Vähennetty kvintti As tekee Dm7:stä puolivähennetyn soinnun (iiø7). Vertaa sitä sointuun Fm7 (iv7). G7 purkautuu tässä tavalliseen c-mollikolmisointuun.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround vie takaisin alkuun</h3>
        <p>Soita kulku kahdesti peräkkäin. Avoin loppu G7:llä vetää takaisin Cmaj7:ään. Toisessa esimerkissä Am7:n terssi nousee C:stä Cis:iin. Näin vi7:stä tulee välidominantti A7 (VI7), joka johtaa Dm7:ään.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonuskorvaus</h3>
        <p>Korvaa G7 soinnulla Des7 (♭II7). Pohjasävelet G ja Des ovat tritonuksen päässä toisistaan. G7:n molemmat johtavat sävelet, H ja F, soivat yhä. Des7:ssä H kirjoitetaan nimellä Ces. Terssi ja septimi vaihtavat rooleja. Basso laskee kaksi puolisävelaskelta: D, Des, C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`,
    pt: `
      <div class="article-body">
        <h2>Dois caminhos até Dó maior</h2>
        <p class="article-lead">Siga o baixo. Ele começa em Ré ou em Fá? As duas progressões passam pelo G7 e voltam à tônica Cmaj7. Estes exemplos começam direto. No exercício, você ouve primeiro a tônica para se orientar.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>O Dm7 é construído sobre o segundo grau. Chamamos ii7–V7–Imaj7 de ii–V–I, em resumo. O Fá do Dm7 continua no G7 e depois desce um semitom até o Mi. No segundo exemplo, o baixo começa no quarto grau.</p>
        </div>
        <h3>Em menor</h3>
        <p>Acima do Ré, você ouve agora Fá, Lá♭ e Dó. A quinta diminuta Lá♭ transforma o Dm7 em um acorde meio-diminuto (iiø7). Compare com o Fm7 (iv7). Aqui o G7 se resolve em uma simples tríade de Dó menor.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>O turnaround leva de volta ao começo</h3>
        <p>Toque a progressão duas vezes seguidas. O final aberto no G7 puxa de volta para o Cmaj7. No segundo exemplo, a terça do Am7 sobe de Dó para Dó♯. Assim, o vi7 vira a dominante secundária A7 (VI7), que leva ao Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Substituição tritonal</h3>
        <p>Troque o G7 por D♭7 (♭II7). As fundamentais Sol e Ré♭ estão a um trítono de distância. As duas notas-guia do G7, Si e Fá, continuam soando. No D♭7, o Si se escreve Dó♭. A terça e a sétima trocam de papel. O baixo desce dois semitons, de Ré por Ré♭ até Dó.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    ja: `
      <div class="article-body">
        <h2>ハ長調への2つの道</h2>
        <p class="article-lead">バスを追いましょう。始まりはDですか、Fですか？ どちらの進行も、G7を通って主和音Cmaj7に戻ります。ここの例はすぐに始まります。練習では、手がかりとして、はじめに主和音が鳴ります。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7は、第2音の上のコードです。ii7–V7–Imaj7を、短くii–V–I（ツー・ファイブ・ワン）と呼びます。Dm7のFはG7にも残り、そのあと半音下がってEになります。2つ目の例では、バスが第4音から始まります。</p>
        </div>
        <h3>短調では</h3>
        <p>Dの上に、今度はF、A♭、Cが聞こえます。減5度のA♭が、Dm7をハーフディミニッシュ（iiø7）に変えます。Fm7（iv7）と比べましょう。ここではG7が、素朴なCマイナーの三和音に解決します。</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>ターンアラウンドは、始めへ戻る道</h3>
        <p>進行を2回続けて弾いてみましょう。G7の開いた終わりが、Cmaj7へ引き戻します。2つ目の例では、Am7の3度がCからC♯へ上がります。すると、vi7が副属和音のA7（VI7）になり、Dm7へ導きます。</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>裏コード</h3>
        <p>G7をD♭7（♭II7）に置き換えます（裏コード）。根音のGとD♭は、トライトーンの関係です。G7の2つのガイドトーン、BとFは、そのまま鳴ります。D♭7では、BをC♭と書きます。3度と7度の役割が入れ替わるのです。バスは、DからD♭を通ってCへ、半音ずつ2回下がります。</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    ko: `
      <div class="article-body">
        <h2>C 메이저로 가는 두 가지 길</h2>
        <p class="article-lead">베이스를 들어 보세요. D에서 시작하나요, F에서 시작하나요? 두 진행 모두 G7을 지나 으뜸화음 Cmaj7로 돌아가요. 여기서는 진행이 바로 나와요. 연습에서는 기준이 되도록 으뜸화음이 먼저 울려요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7은 2도 화음이에요. ii7–V7–Imaj7 연결을 짧게 ii–V–I(투-파이브-원)라고 해요. Dm7의 F는 G7에서도 그대로 남아 있다가 반음 내려가 E가 돼요. 두 번째 예에서는 베이스가 4도에서 시작해요.</p>
        </div>
        <h3>단조에서는</h3>
        <p>이번에는 D 위에서 F, A♭, C가 들려요. 감5도 A♭이 Dm7을 하프 디미니쉬드 코드(iiø7)로 만들어요. Fm7(iv7)과 견주어 보세요. G7은 여기서 단순한 C 마이너 3화음으로 풀려요.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>턴어라운드는 처음으로 되돌려 줘요</h3>
        <p>진행을 두 번 이어서 들어 보세요. G7에서 열린 끝이 다시 Cmaj7로 끌어당겨요. 두 번째 예에서는 Am7의 3음이 C에서 C♯으로 올라가요. 그래서 vi7이 부속딸림화음 A7(VI7)로 바뀌고, Dm7로 밀고 가요.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>트라이톤 대리</h3>
        <p>G7을 D♭7(♭II7)로 바꿔 보세요. 근음 G와 D♭은 트라이톤만큼 떨어져 있어요. G7에서 긴장을 만드는 두 음 B와 F는 소리에 그대로 남아요. D♭7에서는 B를 C♭이라고 적어요. 3음과 7음이 서로 역할을 바꿔요. 베이스는 D에서 D♭을 거쳐 C까지 반음 두 걸음으로 내려가요.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`,
    hu: `
      <div class="article-body">
        <h2>Két út C-dúrba</h2>
        <p class="article-lead">Figyeld a basszust. D-n vagy F-en kezdődik? Mindkét menet G7-en át vezet vissza a Cmaj7 tonikára. Itt közvetlenül hallod a meneteket. A gyakorlatban tájékozódásul előbb a tonika szólal meg.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>A Dm7 a második fokon áll. Az ii7–V7–Imaj7 kapcsolat rövid neve ii–V–I. A Dm7 F hangja a G7-ben fekve marad, majd egy félhanggal az E-re süllyed. A második példában a basszus a negyedik fokról indul.</p>
        </div>
        <h3>Mollban</h3>
        <p>A D fölött most F, Asz és C szól. Az Asz szűkített kvint a Dm7-ből félszűkített akkordot formál (iiø7). Hasonlítsd össze az Fm7-tel (iv7). A G7 itt egyszerű c-moll hármashangzatra oldódik.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>A turnaround visszavezet az elejére</h3>
        <p>Hallgasd meg a menetet kétszer egymás után. A G7-en nyitva maradó vég újra a Cmaj7 felé húz. A második példában az Am7 terce C-ről Ciszre emelkedik. Így lesz a vi7-ből az A7 mellékdomináns (VI7), amely a Dm7 felé tör.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritónuszhelyettesítés</h3>
        <p>Cseréld a G7-et Desz7-re (♭II7). A G és a Desz alaphang egy tritónusznyira van egymástól. A G7 két feszültséghangja, a H és az F megmarad a hangzásban. A Desz7-ben a H neve már Cesz. A terc és a szeptim szerepet cserél. A basszus két félhanglépéssel megy D-ről Deszen át C-re.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Desz7 – Cmaj7</button>
      </div>`
  }))
});
