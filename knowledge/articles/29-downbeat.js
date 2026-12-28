// Lauscher • Wissen – articles/29-downbeat
"use strict";

registerArticle({
  id: "art-downbeat",
  icon: articleIcon("cat-rhythm"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Wo ist die Eins?",
    "en": "Where’s beat one?",
    "fr": "Où est le premier temps ?",
    "es": "¿Dónde está el uno?",
    "it": "Dov’è l’uno?",
    "nl": "Waar is de één?",
    "da": "Hvor er eneren?",
    "no": "Hvor er eneren?",
    "pl": "Gdzie jest „raz”?",
    "cs": "Kde je jednička?",
    "tr": "Bir nerede?",
    "uk": "Де «раз»?",
    "ur": "پہلی بیٹ کہاں ہے؟",
    "ar": "أين النبضة الأولى؟",
    "sv": "Var är ettan?",
    "el": "Πού είναι το ένα;",
    fi: "Missä ykkönen on?",
    pt: "Onde está o “1”?",
    ja: "1拍目はどこ？",
    ko: "첫 박은 어디일까요?",
    hu: "Hol van az egy?"
  }),
  subtitle: text({
    "de": "Steig mitten im Groove ein und finde den Taktanfang.",
    "en": "Jump into a groove mid-bar and find the downbeat.",
    "fr": "Prends le groove en cours de route et repère le début de la mesure.",
    "es": "Entra en mitad del groove y encuentra el inicio del compás.",
    "it": "Entra nel groove già avviato e trova l’inizio della battuta.",
    "nl": "Val midden in de groove en vind het begin van de maat.",
    "da": "Kom ind midt i groovet og find starten på takten.",
    "no": "Kom inn midt i grooven og finn starten på takten.",
    "pl": "Dołącz w środku groove’u i znajdź początek taktu.",
    "cs": "Naskoč doprostřed groovu a najdi začátek taktu.",
    "tr": "Groove’a ortasından katıl ve ölçünün başını bul.",
    "uk": "Долучися посеред груву й знайди початок такту.",
    "ur": "گروو کے بیچ سے ساتھ دیجیے اور بار کا آغاز تلاش کیجیے۔",
    "ar": "انضمّ إلى الإيقاع من منتصفه واعثر على بداية المازورة.",
    "sv": "Hoppa in mitt i groovet och hitta början på takten.",
    "el": "Μπες στη μέση του γκρουβ και βρες την αρχή του μέτρου.",
    fi: "Hyppää grooveen keskellä tahtia ja etsi ykkönen.",
    pt: "Entre no meio de um groove e encontre o primeiro tempo do compasso.",
    ja: "グルーヴの途中から入って、1拍目を見つける",
    ko: "그루브 한가운데로 들어가서 마디의 시작을 찾아보세요.",
    hu: "Szállj be a groove közepén, és találd meg az ütem elejét."
  }),
  tag: text({
    "de": "Puls & Takt",
    "en": "Pulse & meter",
    "fr": "Pulsation et mesure",
    "es": "Pulso y compás",
    "it": "Pulsazione e battuta",
    "nl": "Puls en maat",
    "da": "Puls og takt",
    "no": "Puls og takt",
    "pl": "Puls i takt",
    "cs": "Puls a takt",
    "tr": "Nabız ve ölçü",
    "uk": "Пульс і такт",
    "ur": "نبض اور بار",
    "ar": "النبض والمازورة",
    "sv": "Puls och takt",
    "el": "Παλμός και μέτρο",
    fi: "Perussyke ja tahti",
    pt: "Pulso e compasso",
    ja: "拍と拍子",
    ko: "박과 박자",
    hu: "Lüktetés és ütem"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Dein Fuß wippt schon. Aber wann sagst du „eins“?</h2>
        <p class="article-lead">Du machst das Radio an. Die Band spielt längst, und nach wenigen Sekunden wippst du mit. Versuch jetzt, im richtigen Moment „eins“ zu sagen. Was verrät dir, wo ein neuer Takt beginnt?</p>
        <div class="article-highlight-box">
          <h3>Steig mitten im Takt ein</h3>
          <p>Wipp zu den gleichmäßigen, hellen Schlägen der Hi-Hat. Lass den Fuß weiterlaufen und klopf mit der Hand nur auf die vermutete Eins. Auf vier Schläge mit dem Fuß kommt ein Klopfen mit der Hand.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Abspielen</span></button>
          <p>Beginnt der Ausschnitt auf der Eins, Zwei, Drei oder Vier? Hör ruhig noch einmal hin, bevor du nachsiehst.</p>
        </div>

        <h3>Was dir die einzelnen Instrumente verraten</h3>
        <p>Die <strong>Hi-Hat</strong> gibt dir hier den Puls. Die Schläge kommen in gleichen Abständen. Im <strong>4/4-Takt</strong> fasst du jeweils vier dieser Schläge zu einer Gruppe zusammen. Der erste Schlag jeder Gruppe ist die Eins.</p>
        <p>Die <strong>Snare</strong> klingt wie ein kräftiges Klatschen. In diesem Groove sitzt sie auf Zwei und Vier. Sag zu jedem Klatschen abwechselnd „zwei“ und „vier“. Wenn du beides vertauschst, passt es immer noch zur Snare.</p>
        <p>Jetzt hör auf die tiefe <strong>Bassdrum</strong>. Einmal spielt sie einen einzelnen Schlag, das andere Mal zwei dicht hintereinander. Welcher davon fällt mit dem Klavier zusammen?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove A auflösen und mitzählen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du steigst auf der <strong>Zwei</strong> ein. Zähl „zwei – drei und – vier – <strong>eins</strong>“. Beim „und“ hörst du den zweiten tiefen Schlag. Dein Fuß bleibt im selben Tempo. Erst beim vierten Fußschlag hörst du das Klavier zusammen mit der einzelnen Bassdrum.</p>
            <p>Jetzt markiert ein heller Holzschlag jede Eins. Die Zahlen zeigen dir, wo du im Takt bist.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A mitzählen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Abspielen</span></button>
          </div>
        </details>

        <h3>Muss die Eins der lauteste Schlag sein?</h3>
        <p>Nein. Die Eins ist eine Stelle im Takt. Eine Band kann dort leise spielen oder sogar eine Pause lassen. Zähl einmal laut „eins, zwei, drei, vier“. Beim nächsten Durchgang denkst du die Eins nur und sprichst erst bei „zwei“ wieder mit. Dein Fuß hält den Platz für die fehlende Eins frei.</p>

        <div class="article-highlight-box">
          <h3>Noch ein Versuch ohne Bassdrum auf der Eins</h3>
          <p>Der zweite Ausschnitt beginnt an einer anderen Stelle. Die Bassdrum spielt nur noch den Doppelschlag. Klopf wieder auf die Eins. Auf welcher Zählzeit steigt die Aufnahme ein?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Abspielen</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove B auflösen und mitzählen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Der Doppelschlag verrät die <strong>Drei</strong>. Zähl „drei und – vier – <strong>eins</strong>“. Das Klavier setzt schon beim dritten Fußschlag ein. Dort beginnt der neue Takt, obwohl die Bassdrum schweigt.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B mitzählen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Abspielen</span></button>
          </div>
        </details>

        <h3>Und bei deinem nächsten Song?</h3>
        <p>Wipp erst mit, ohne zu zählen. Hör dann, wo ein Bassmuster von vorn beginnt oder ein Akkord wechselt. Probier dort deine Eins und zähl ein paar Takte weiter. Passt der nächste Durchgang? Wenn nur ein gleichmäßiger Puls zu hören ist, können mehrere Zählweisen passen. Warte, bis eine weitere Stimme dazukommt.</p>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Your foot is tapping. When do you say “one”?</h2>
        <p class="article-lead">You turn on the radio. The band is already playing, and within seconds you’re tapping along. Now try saying “one” at just the right moment. What tells you when a new bar begins?</p>
        <div class="article-highlight-box">
          <h3>Jump in mid-bar</h3>
          <p>Tap your foot to the bright, steady hits of the hi-hat. Keep your foot going and tap your hand only where you think beat one falls. Your hand should tap once for every four foot taps.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Play</span></button>
          <p>Does the clip start on beat one, two, three or four? Listen again if you like before checking your answer.</p>
        </div>

        <h3>What each instrument tells you</h3>
        <p>The <strong>hi-hat</strong> gives you the pulse here. The hits are evenly spaced. In <strong>4/4 time</strong> you group those beats into fours. The first beat of each group is the downbeat, or beat one.</p>
        <p>The <strong>snare</strong> sounds like a sharp handclap. In this groove it lands on beats two and four. Say “two” and “four” in turn with each clap. Swap them around and they still fit the snare.</p>
        <p>Now listen to the low <strong>kick drum</strong>. It alternates between a single hit and two hits close together. Which one lines up with the piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check groove A and count along</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>You come in on <strong>beat two</strong>. Count “two – three and – four – <strong>one</strong>.” The second low hit lands on “and.” Keep your foot steady. It’s only on your fourth foot tap that you hear the piano join the single kick.</p>
            <p>A bright wooden click now marks each downbeat. The numbers show where you are in the bar.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Count groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Play</span></button>
          </div>
        </details>

        <h3>Does beat one have to be the loudest?</h3>
        <p>No. Beat one is a position in the bar. A band can play softly there or even leave a rest. Count “one, two, three, four” out loud. Next time, think “one” silently and come back in on “two.” Your foot keeps the place of the missing beat.</p>

        <div class="article-highlight-box">
          <h3>Try it without a kick on beat one</h3>
          <p>The second clip starts in a different place. The kick drum now plays only the double hit. Tap your hand on beat one again. Which beat does the clip start on?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Play</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check groove B and count along</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>The double hit gives away <strong>beat three</strong>. Count “three and – four – <strong>one</strong>.” The piano comes in on your third foot tap. That’s the start of the new bar, even though the kick is silent.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Count groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Play</span></button>
          </div>
        </details>

        <h3>Try it with your next song</h3>
        <p>Tap along without counting at first. Listen for a bass pattern starting over or a chord change. Try counting from one there and keep going for a few bars. Does it still fit the next time around? If all you hear is a steady pulse, several ways of counting may fit. Wait for another part to come in.</p>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Ton pied bat déjà la mesure. Quand dis-tu « un » ?</h2>
        <p class="article-lead">Tu allumes la radio. Le groupe joue déjà et en quelques secondes, ton pied suit le rythme. Essaie de dire « un » au bon moment. À quoi reconnais-tu le début d’une nouvelle mesure ?</p>
        <div class="article-highlight-box">
          <h3>En plein milieu de la mesure</h3>
          <p>Tape du pied sur les coups clairs et réguliers du charleston. Garde ce mouvement et tape de la main uniquement là où tu situes le premier temps. Pour quatre coups de pied, ta main tape une fois.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Écouter</span></button>
          <p>L’extrait commence-t-il sur le premier, le deuxième, le troisième ou le quatrième temps ? Réécoute si tu veux avant de vérifier.</p>
        </div>

        <h3>Les indices que donne chaque instrument</h3>
        <p>Ici, le <strong>charleston</strong> te donne la pulsation. Les coups sont régulièrement espacés. Dans une <strong>mesure à 4/4</strong>, tu regroupes les temps par quatre. Le premier de chaque groupe est le « un ».</p>
        <p>La <strong>caisse claire</strong> sonne comme un claquement de mains bien net. Dans ce groove, elle marque les temps deux et quatre. Dis « deux » et « quatre » en alternance sur chaque coup. Même en les inversant, tu tombes toujours sur la caisse claire.</p>
        <p>Écoute maintenant le son grave de la <strong>grosse caisse</strong>. Elle alterne un coup isolé et deux coups rapprochés. Que joue-t-elle au moment où le piano entre ?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vérifie le groove A et compte</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tu arrives sur le <strong>deuxième temps</strong>. Compte « deux – trois et – quatre – <strong>un</strong> ». Le deuxième coup grave tombe sur le « et ». Garde le pied régulier. C’est au quatrième battement du pied que tu entends le piano et le coup isolé de grosse caisse ensemble.</p>
            <p>Un son de bois clair marque maintenant chaque premier temps. Les chiffres indiquent où tu en es dans la mesure.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Compter le groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Écouter</span></button>
          </div>
        </details>

        <h3>Le premier temps est-il forcément le plus fort ?</h3>
        <p>Non. Le premier temps est une place dans la mesure. Le groupe peut y jouer doucement ou même laisser un silence. Compte « un, deux, trois, quatre » à voix haute. Au tour suivant, pense le « un » en silence et reprends à voix haute sur « deux ». Ton pied garde la place du « un ».</p>

        <div class="article-highlight-box">
          <h3>Essaie sans grosse caisse sur le premier temps</h3>
          <p>Le deuxième extrait commence ailleurs dans la mesure. La grosse caisse ne joue plus que les deux coups rapprochés. Tape de nouveau de la main sur le premier temps. Sur quel temps commence l’extrait ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Écouter</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vérifie le groove B et compte</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Le double coup te révèle le <strong>troisième temps</strong>. Compte « trois et – quatre – <strong>un</strong> ». Le piano entre dès le troisième battement du pied. La nouvelle mesure commence là, même si la grosse caisse se tait.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Compter le groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Écouter</span></button>
          </div>
        </details>

        <h3>Et dans la prochaine chanson ?</h3>
        <p>Tape d’abord du pied sans compter. Repère le retour d’un motif de basse ou un changement d’accord. Essaie de placer ton « un » à cet endroit et continue à compter quelques mesures. Est-ce que ça tombe encore juste au tour suivant ? Si tu n’entends qu’une pulsation régulière, plusieurs façons de compter sont possibles. Attends qu’un autre instrument entre.</p>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>Ya sigues el pulso con el pie. ¿Cuándo dices «uno»?</h2>
        <p class="article-lead">Enciendes la radio. La banda ya está tocando y en unos segundos sigues el ritmo con el pie. Intenta decir «uno» en el momento justo. ¿Qué te indica que empieza otro compás?</p>
        <div class="article-highlight-box">
          <h3>Entra en mitad del compás</h3>
          <p>Marca con el pie los golpes agudos y regulares del charles. Sigue con el pie y da un toque con la mano solo donde creas que cae el uno. Por cada cuatro golpes del pie, da uno con la mano.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Reproducir</span></button>
          <p>¿Empieza el fragmento en el primer, segundo, tercer o cuarto tiempo? Puedes volver a escucharlo antes de comprobarlo.</p>
        </div>

        <h3>Las pistas de cada instrumento</h3>
        <p>Aquí el <strong>charles</strong> marca el pulso. Sus golpes están espaciados de manera regular. En un <strong>compás de 4/4</strong> agrupas los tiempos de cuatro en cuatro. El primero de cada grupo es el uno.</p>
        <p>La <strong>caja</strong> suena como una palmada seca. En este groove cae en los tiempos dos y cuatro. Di «dos» y «cuatro» alternativamente con cada golpe. Si los intercambias, siguen coincidiendo con la caja.</p>
        <p>Ahora escucha el sonido grave del <strong>bombo</strong>. Alterna un golpe suelto con dos golpes muy seguidos. ¿Cuál coincide con el piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comprueba el groove A y cuenta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Entras en el <strong>segundo tiempo</strong>. Cuenta «dos – tres y – cuatro – <strong>uno</strong>». El segundo golpe grave cae en la «y». Mantén el pie a ritmo constante. En el cuarto golpe del pie oirás el piano junto al golpe suelto de bombo.</p>
            <p>Un golpe agudo de madera marca ahora cada uno. Los números indican en qué tiempo del compás estás.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Contar el groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Reproducir</span></button>
          </div>
        </details>

        <h3>¿Tiene que ser el uno el golpe más fuerte?</h3>
        <p>No. El uno es una posición en el compás. La banda puede tocar suave en ese punto o incluso dejar un silencio. Cuenta «uno, dos, tres, cuatro» en voz alta. En la siguiente vuelta piensa el «uno» en silencio y vuelve a hablar en el «dos». El pie guarda el lugar del uno.</p>

        <div class="article-highlight-box">
          <h3>Prueba sin bombo en el uno</h3>
          <p>El segundo fragmento empieza en otro punto. El bombo solo toca el golpe doble. Vuelve a marcar el uno con la mano. ¿En qué tiempo empieza el fragmento?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Reproducir</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comprueba el groove B y cuenta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>El golpe doble delata el <strong>tercer tiempo</strong>. Cuenta «tres y – cuatro – <strong>uno</strong>». El piano entra en el tercer golpe del pie. Ahí empieza el nuevo compás aunque el bombo calle.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Contar el groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Reproducir</span></button>
          </div>
        </details>

        <h3>¿Y en la próxima canción?</h3>
        <p>Empieza marcando el pulso sin contar. Escucha cuándo se repite un patrón del bajo o cambia un acorde. Prueba a colocar ahí el uno y sigue contando unos compases. ¿Encaja en la siguiente vuelta? Si solo oyes un pulso regular, puede haber varias formas de contar que encajen. Espera a que entre otra voz.</p>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Il piede va già a tempo. Quando dici «uno»?</h2>
        <p class="article-lead">Accendi la radio. Il gruppo sta già suonando e in pochi secondi batti il piede a tempo. Prova a dire «uno» al momento giusto. Da cosa capisci che inizia una nuova battuta?</p>
        <div class="article-highlight-box">
          <h3>Entra a metà battuta</h3>
          <p>Batti il piede sui colpi acuti e regolari del charleston. Continua con il piede e batti la mano solo dove pensi che cada l’uno. Per ogni quattro colpi del piede, dai un colpo con la mano.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Riproduci</span></button>
          <p>Il brano parte sul primo, secondo, terzo o quarto battito? Se vuoi, riascolta prima di controllare.</p>
        </div>

        <h3>Gli indizi di ogni strumento</h3>
        <p>Qui il <strong>charleston</strong> ti dà la pulsazione. I colpi sono equidistanti. In una <strong>battuta di 4/4</strong> raggruppi i battiti a quattro a quattro. Il primo di ogni gruppo è l’uno.</p>
        <p>Il <strong>rullante</strong> suona come un secco battito di mani. In questo groove cade sul due e sul quattro. Di’ «due» e «quattro» a colpi alterni. Anche se li scambi, coincidono sempre con il rullante.</p>
        <p>Ora ascolta il suono grave della <strong>grancassa</strong>. Alterna un colpo singolo a due colpi ravvicinati. Quale dei due coincide con il pianoforte?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controlla il groove A e conta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Entri sul <strong>secondo battito</strong>. Conta «due – tre e – quattro – <strong>uno</strong>». Il secondo colpo grave cade sulla «e». Mantieni il piede a tempo. Solo al quarto colpo del piede senti il pianoforte insieme al colpo singolo di grancassa.</p>
            <p>Ora un colpo di legno acuto segna ogni uno. I numeri indicano dove ti trovi nella battuta.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Conta il groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Riproduci</span></button>
          </div>
        </details>

        <h3>L’uno deve essere il colpo più forte?</h3>
        <p>No. L’uno è una posizione nella battuta. Il gruppo può suonare piano in quel punto o persino lasciare una pausa. Conta «uno, due, tre, quattro» ad alta voce. Al giro successivo pensa l’uno in silenzio e riprendi a voce alta sul due. Il piede tiene il posto dell’uno.</p>

        <div class="article-highlight-box">
          <h3>Prova senza grancassa sull’uno</h3>
          <p>Il secondo esempio inizia in un punto diverso. La grancassa suona solo il colpo doppio. Batti di nuovo la mano sull’uno. Su quale battito inizia l’esempio?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Riproduci</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controlla il groove B e conta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Il doppio colpo rivela il <strong>terzo battito</strong>. Conta «tre e – quattro – <strong>uno</strong>». Il pianoforte entra già al terzo colpo del piede. Lì inizia la nuova battuta anche se la grancassa tace.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Conta il groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Riproduci</span></button>
          </div>
        </details>

        <h3>E nella prossima canzone?</h3>
        <p>Prima batti il piede senza contare. Ascolta quando ricomincia una figura del basso o cambia un accordo. Prova a mettere lì il tuo uno e continua a contare per qualche battuta. Funziona anche al giro successivo? Se senti solo una pulsazione regolare, possono funzionare più modi di contare. Aspetta che entri un’altra voce.</p>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Je voet tikt al mee. Wanneer zeg je ‘één’?</h2>
        <p class="article-lead">Je zet de radio aan. De band is al aan het spelen en binnen een paar seconden tik je mee. Probeer nu precies op tijd ‘één’ te zeggen. Waaraan hoor je dat er een nieuwe maat begint?</p>
        <div class="article-highlight-box">
          <h3>Val midden in de maat</h3>
          <p>Tik met je voet mee met de heldere, regelmatige slagen van de hi-hat. Blijf doortikken en tik met je hand alleen waar je denkt dat de één valt. Op elke vier tikken van je voet komt één tik van je hand.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Afspelen</span></button>
          <p>Begint het fragment op tel één, twee, drie of vier? Luister gerust nog eens voordat je kijkt.</p>
        </div>

        <h3>Wat elk instrument je vertelt</h3>
        <p>De <strong>hi-hat</strong> geeft hier de puls aan. De tijd tussen de slagen is steeds gelijk. In een <strong>4/4-maat</strong> groepeer je de tellen per vier. De eerste tel van elk groepje is de één.</p>
        <p>De <strong>snaredrum</strong> klinkt als een flinke klap in je handen. In deze groove valt hij op twee en vier. Zeg bij elke klap afwisselend ‘twee’ en ‘vier’. Als je ze omwisselt, klopt het nog steeds met de snaredrum.</p>
        <p>Luister nu naar de lage <strong>basdrum</strong>. Je hoort om de beurt één slag en twee slagen vlak na elkaar. Wat valt er samen met de piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controleer groove A en tel mee</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Je valt in op <strong>tel twee</strong>. Tel ‘twee – drie en – vier – <strong>één</strong>’. De tweede lage slag valt op ‘en’. Houd met je voet hetzelfde tempo aan. Pas bij de vierde tik van je voet hoor je de piano samen met de enkele slag van de basdrum.</p>
            <p>Een heldere houten tik markeert nu elke eerste tel. De cijfers laten zien waar je in de maat bent.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A meetellen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspelen</span></button>
          </div>
        </details>

        <h3>Moet de één het hardst klinken?</h3>
        <p>Nee. De één is een plek in de maat. De band kan daar zacht spelen of zelfs een rust laten vallen. Tel hardop ‘één, twee, drie, vier’. Denk de volgende keer de één in stilte en tel vanaf twee weer hardop. Je voet houdt de plek van de één vrij.</p>

        <div class="article-highlight-box">
          <h3>Probeer het zonder basdrum op de één</h3>
          <p>Het tweede fragment begint op een andere plek. De basdrum speelt alleen nog de dubbele slag. Tik weer met je hand op de één. Op welke tel begint het fragment?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Afspelen</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controleer groove B en tel mee</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>De dubbele slag verraadt <strong>tel drie</strong>. Tel ‘drie en – vier – <strong>één</strong>’. De piano valt al bij de derde tik van je voet in. Daar begint de nieuwe maat, ook al zwijgt de basdrum.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B meetellen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspelen</span></button>
          </div>
        </details>

        <h3>En bij je volgende liedje?</h3>
        <p>Tik eerst mee zonder te tellen. Luister waar een baspatroon opnieuw begint of een akkoord wisselt. Probeer daar je één te zetten en tel een paar maten door. Klopt het de volgende ronde nog? Hoor je alleen een regelmatige puls, dan kunnen meerdere tellingen passen. Wacht tot er een andere partij bijkomt.</p>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Foden følger pulsen. Hvornår siger du »én«?</h2>
        <p class="article-lead">Du tænder for radioen midt i en sang. Efter få sekunder følger din fod allerede musikkens puls. Prøv at sige »én« på første slag i takten. Hvordan ved du, hvor en ny takt begynder?</p>
        <div class="article-highlight-box">
          <h3>Start midt i takten</h3>
          <p>Følg de lyse, jævne slag på hi-hatten med foden. Klap på det slag, du tror er det første i takten. Du skal klappe på hvert fjerde slag med foden.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Afspil</span></button>
          <p>Begynder klippet på første, andet, tredje eller fjerde slag? Lyt gerne igen, før du tjekker dit svar.</p>
        </div>

        <h3>Hvad instrumenterne fortæller dig</h3>
        <p>Lad <strong>hi-hatten</strong> vise dig pulsen. Der er lige lang tid mellem slagene. I <strong>4/4-takt</strong> tæller du fire slag i hver takt. Vi kalder det første slag for ét-slaget.</p>
        <p>Lyden af <strong>lilletrommen</strong> minder om et kraftigt håndklap. I dette groove spiller den på to og fire. Sig skiftevis »to« og »fire«, hver gang du hører den. Prøv at bytte om på tallene. Begge måder passer til lilletrommen, så du har brug for et holdepunkt mere.</p>
        <p>Lyt nu til den dybe <strong>stortromme</strong>. Den veksler mellem et enkelt slag og to hurtige slag efter hinanden. Hvornår spiller klaveret samtidig med stortrommen?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek groove A og tæl med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Klippet begynder på <strong>andet slag</strong>. Tæl »to – tre og – fire – <strong>én</strong>«. Det andet slag i dobbeltslaget falder på »og« efter tre. Hold pulsen med foden. Først fjerde gang foden rammer gulvet, hører du klaveret sammen med det enkelte slag på stortrommen.</p>
            <p>Nu markerer et lyst slag på en træblok første slag i hver takt. Følg med i tallene, mens du lytter.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Tæl med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspil</span></button>
          </div>
        </details>

        <h3>Er første slag altid det kraftigste?</h3>
        <p>Nej. Ét-slaget har en fast plads i takten, selv når ingen spiller på det. Tæl »én, to, tre, fire« højt. Næste gang siger du kun »én« inde i hovedet og tæller højt igen fra »to«. Hold pulsen med foden hele tiden.</p>

        <div class="article-highlight-box">
          <h3>Prøv uden stortromme på første slag</h3>
          <p>Det næste klip begynder et andet sted i takten. Nu spiller stortrommen kun dobbeltslaget. Klap igen på første slag i hver takt. Hvilket slag begynder klippet på?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Afspil</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek groove B og tæl med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dobbeltslaget afslører <strong>tredje slag</strong>. Tæl »tre og – fire – <strong>én</strong>«. Allerede tredje gang foden rammer gulvet, hører du klaveret. Her begynder den nye takt, selv om stortrommen holder pause.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Tæl med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspil</span></button>
          </div>
        </details>

        <h3>Hvad med næste sang?</h3>
        <p>Følg pulsen med foden, før du begynder at tælle. Lyt efter, hvornår et basmønster gentages, eller en akkord skifter. Prøv at tælle fra én dér. Passer det også næste gang? En jævn puls alene kan passe til flere inddelinger. Lyt efter, hvornår endnu en stemme kommer ind.</p>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Foten går allerede i takt. Når sier du «én»?</h2>
        <p class="article-lead">Du slår på radioen. Bandet er i full gang, og etter noen sekunder tramper du takten. Prøv å si «én» på riktig tidspunkt. Hva forteller deg at en ny takt begynner?</p>
        <div class="article-highlight-box">
          <h3>Start midt i takten</h3>
          <p>Følg de lyse, jevne slagene på hi-haten med foten. Hold foten i gang og klapp med hånden bare der du tror eneren er. For hvert fjerde slag med foten slår du én gang med hånden.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Spill av</span></button>
          <p>Begynner klippet på første, andre, tredje eller fjerde slag? Lytt gjerne en gang til før du sjekker.</p>
        </div>

        <h3>Hva instrumentene forteller deg</h3>
        <p>Her gir <strong>hi-haten</strong> deg pulsen. Det er like lang tid mellom slagene. I <strong>4/4-takt</strong> samler du fire og fire slag. Første slag i hver gruppe er eneren.</p>
        <p>Lyden av <strong>skarptrommen</strong> ligner et kraftig håndklapp. I denne grooven kommer den på to og fire. Si «to» og «fire» annenhver gang du hører klappet. Bytter du om på dem, passer det fortsatt med skarptrommen.</p>
        <p>Lytt nå til den dype <strong>stortrommen</strong>. Den veksler mellom et enkelt slag og to slag tett etter hverandre. Hva faller sammen med pianoet?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sjekk groove A og tell med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du kommer inn på <strong>andre slag</strong>. Tell «to – tre og – fire – <strong>én</strong>». Det andre dype slaget kommer på «og». Hold samme tempo med foten. Først på det fjerde slaget med foten hører du pianoet sammen med enkeltslaget på stortrommen.</p>
            <p>Nå markerer et lyst slag på en treblokk hver ener. Tallene viser hvor du er i takten.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Tell med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spill av</span></button>
          </div>
        </details>

        <h3>Må eneren være det sterkeste slaget?</h3>
        <p>Nei. Eneren er en plass i takten. Bandet kan spille svakt der eller til og med ta en pause. Tell «én, to, tre, fire» høyt. Neste gang tenker du «én» inni deg og begynner å telle høyt igjen på «to». Foten holder av plassen til eneren.</p>

        <div class="article-highlight-box">
          <h3>Prøv uten stortromme på eneren</h3>
          <p>Det andre klippet begynner et annet sted. Stortrommen spiller bare dobbeltslaget. Slå igjen med hånden på eneren. Hvilket slag starter klippet på?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Spill av</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sjekk groove B og tell med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dobbeltslaget avslører <strong>tredje slag</strong>. Tell «tre og – fire – <strong>én</strong>». Pianoet kommer inn allerede på det tredje slaget med foten. Der begynner den nye takten selv om stortrommen er stille.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Tell med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spill av</span></button>
          </div>
        </details>

        <h3>Hva med neste sang?</h3>
        <p>Følg pulsen med foten uten å telle først. Lytt etter når et bassmønster begynner på nytt eller en akkord skifter. Prøv å legge eneren der og tell videre i noen takter. Passer det neste gang også? Hvis du bare hører en jevn puls, kan flere måter å telle på passe. Vent til en ny stemme kommer inn.</p>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Stopa już wybija puls. Kiedy powiesz „raz”?</h2>
        <p class="article-lead">Włączasz radio. Zespół już gra i po kilku sekundach wystukujesz rytm stopą. Spróbuj powiedzieć „raz” w odpowiedniej chwili. Po czym poznasz początek nowego taktu?</p>
        <div class="article-highlight-box">
          <h3>Zacznij w środku taktu</h3>
          <p>Wystukuj stopą jasne, równe uderzenia hi-hatu. Nie przerywaj ruchu stopy, a dłonią stukaj tylko tam, gdzie twoim zdaniem wypada „raz”. Na cztery stuknięcia stopą przypada jedno dłonią.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Odtwórz</span></button>
          <p>Czy nagranie zaczyna się na raz, dwa, trzy czy cztery? Jeśli chcesz, posłuchaj jeszcze raz przed sprawdzeniem.</p>
        </div>

        <h3>Co podpowiada każdy instrument</h3>
        <p>Tutaj <strong>hi-hat</strong> wyznacza puls. Uderzenia są równomierne. W <strong>takcie 4/4</strong> grupujesz miary po cztery. Pierwsza miara każdej grupy to „raz”.</p>
        <p>Dźwięk <strong>werbla</strong> przypomina mocne klaśnięcie. W tym groovie werbel gra na dwa i cztery. Przy kolejnych klaśnięciach mów na przemian „dwa” i „cztery”. Jeśli zamienisz je miejscami, nadal będą pasować do werbla.</p>
        <p>Teraz posłuchaj niskiego brzmienia <strong>bębna basowego</strong>. Słychać na zmianę pojedyncze uderzenie i dwa szybkie uderzenia. Które z nich zbiega się z wejściem fortepianu?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sprawdź groove A i licz razem z muzyką</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Zaczynasz na <strong>dwa</strong>. Licz „dwa – trzy i – cztery – <strong>raz</strong>”. Drugie niskie uderzenie wypada na „i”. Stopą utrzymuj stałe tempo. Dopiero przy czwartym stuknięciu stopą usłyszysz fortepian razem z pojedynczym uderzeniem bębna basowego.</p>
            <p>Teraz każde „raz” zaznacza jasny stuk drewnianego klocka. Liczby pokazują, w którym miejscu taktu jesteś.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Licz z groovem A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Odtwórz</span></button>
          </div>
        </details>

        <h3>Czy na „raz” musi być najgłośniej?</h3>
        <p>Nie. „Raz” to miejsce w takcie. Zespół może wtedy zagrać cicho albo nawet zrobić pauzę. Policz głośno „raz, dwa, trzy, cztery”. Za drugim razem powiedz „raz” tylko w myślach i wróć do liczenia na głos na „dwa”. Stopa zaznaczy miejsce brakującej miary.</p>

        <div class="article-highlight-box">
          <h3>Spróbuj bez bębna basowego na „raz”</h3>
          <p>Drugie nagranie zaczyna się w innym miejscu. Bęben basowy gra już tylko podwójne uderzenie. Znowu stukaj dłonią na „raz”. Na której mierze zaczyna się nagranie?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Odtwórz</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sprawdź groove B i licz razem z muzyką</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Podwójne uderzenie zdradza <strong>trzecią miarę</strong>. Licz „trzy i – cztery – <strong>raz</strong>”. Fortepian wchodzi już przy trzecim stuknięciu stopą. Tu zaczyna się nowy takt, choć bęben basowy milczy.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Licz z groovem B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Odtwórz</span></button>
          </div>
        </details>

        <h3>A w następnej piosence?</h3>
        <p>Najpierw wystukuj puls bez liczenia. Posłuchaj, kiedy powtarza się figura basu lub zmienia się akord. Spróbuj tam powiedzieć „raz” i licz dalej przez kilka taktów. Czy za kolejnym razem też pasuje? Jeśli słyszysz tylko równy puls, może pasować kilka sposobów liczenia. Poczekaj, aż dołączy kolejny głos.</p>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Noha už podupává. Ale kdy řekneš „jedna“?</h2>
        <p class="article-lead">Zapneš rádio. Kapela už dávno hraje a za pár vteřin si podupáváš. Zkus teď ve správný okamžik říct „jedna“. Co ti prozradí, kde začíná nový takt?</p>
        <div class="article-highlight-box">
          <h3>Naskoč doprostřed taktu</h3>
          <p>Podupávej si na rovnoměrné, jasné údery hi-hatu. Nech nohu běžet dál a rukou klepni jen tam, kde tušíš jedničku. Na čtyři doby nohou připadne jedno klepnutí rukou.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Přehrát</span></button>
          <p>Začíná ukázka na jedničce, dvojce, trojce, nebo čtyřce? Klidně si ji poslechni ještě jednou, než se podíváš.</p>
        </div>

        <h3>Co ti prozradí jednotlivé nástroje</h3>
        <p><strong>Hi-hat</strong> ti tady dává puls. Údery přicházejí ve stejných odstupech. V <strong>taktu 4/4</strong> spojíš vždy čtyři tyto údery do jedné skupiny. První úder každé skupiny je jednička.</p>
        <p><strong>Malý buben</strong> zní jako silné tlesknutí. V tomto groovu sedí na dvojce a čtyřce. Ke každému tlesknutí řekni střídavě „dva“ a „čtyři“. Když obojí prohodíš, k malému bubnu to bude sedět pořád.</p>
        <p>Teď poslouchej hluboký <strong>kopák</strong>. Jednou zahraje jediný úder, podruhé dva těsně za sebou. Který z nich zazní společně s klavírem?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Řešení groovu A a společné počítání</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Naskočíš na <strong>dvojce</strong>. Počítej „dva – tři a – čtyři – <strong>jedna</strong>“. Na „a“ slyšíš druhý hluboký úder. Noha zůstává ve stejném tempu. Teprve u čtvrtého dupnutí uslyšíš klavír společně s jednotlivým úderem kopáku.</p>
            <p>Teď každou jedničku označí jasný úder na dřevo. Čísla ti ukazují, kde v taktu jsi.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Počítat s groovem A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Přehrát</span></button>
          </div>
        </details>

        <h3>Musí být jednička nejhlasitější úder?</h3>
        <p>Ne. Jednička je místo v taktu. Kapela tam může hrát tiše nebo dokonce nechat pomlku. Počítej jednou nahlas „jedna, dva, tři, čtyři“. Podruhé si jedničku jen mysli a nahlas začni až od „dva“. Noha chybějící jedničce drží místo.</p>

        <div class="article-highlight-box">
          <h3>Ještě jeden pokus bez kopáku na jedničce</h3>
          <p>Druhá ukázka začíná na jiném místě. Kopák hraje už jen dvojitý úder. Znovu klepni na jedničku. Na které době nahrávka naskočí?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Přehrát</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Řešení groovu B a společné počítání</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dvojitý úder prozradí <strong>trojku</strong>. Počítej „tři a – čtyři – <strong>jedna</strong>“. Klavír nastoupí už u třetího dupnutí. Tam začíná nový takt, i když kopák mlčí.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Počítat s groovem B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Přehrát</span></button>
          </div>
        </details>

        <h3>A co tvoje další píseň?</h3>
        <p>Nejdřív si jen podupávej, bez počítání. Potom poslouchej, kde basový vzorec začíná znovu nebo kde se mění akord. Zkus tam svou jedničku a počítej pár taktů dál. Sedí i další kolo? Když je slyšet jen rovnoměrný puls, může sedět víc způsobů počítání. Počkej, až se přidá další hlas.</p>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Ayağın tempoyu tutuyor. Peki ne zaman “bir” dersin?</h2>
        <p class="article-lead">Radyoyu açıyorsun. Grup çoktan çalmaya başlamış, birkaç saniye içinde sen de ayağınla tempo tutuyorsun. Şimdi tam zamanında “bir” demeyi dene. Yeni bir ölçünün başladığını nereden anlıyorsun?</p>
        <div class="article-highlight-box">
          <h3>Ölçünün ortasından başla</h3>
          <p>Hi-hat’in ince ve düzenli vuruşlarına ayağınla eşlik et. Ayağınla devam ederken elinle yalnızca “bir” olduğunu düşündüğün yerde vur. Ayağınla her dört vuruşta elinle bir kez vur.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Çal</span></button>
          <p>Kayıt birinci, ikinci, üçüncü yoksa dördüncü vuruşta mı başlıyor? Cevaba bakmadan önce istersen bir kez daha dinle.</p>
        </div>

        <h3>Çalgıların verdiği ipuçları</h3>
        <p>Burada <strong>hi-hat</strong> sana nabzı veriyor. Vuruşların arası eşit. <strong>4/4’lük ölçüde</strong> vuruşları dörderli gruplarsın. Her grubun ilk vuruşu “bir”dir.</p>
        <p>Duyduğun <strong>trampet</strong> sesi güçlü bir el çırpmasına benziyor. Bu groove’da trampet iki ve dörtte çalıyor. Her el çırpışında sırayla “iki” ve “dört” de. Yerlerini değiştirsen bile trampete uyar.</p>
        <p>Şimdi <strong>bas davulun</strong> pes sesini dinle. Bir tek vuruş, ardından birbirine yakın iki vuruş duyuyorsun. Hangisi piyanoyla aynı anda geliyor?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove A’yı kontrol et ve say</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Kayda <strong>ikinci vuruşta</strong> katılıyorsun. “İki – üç ve – dört – <strong>bir</strong>” diye say. İkinci pes vuruş “ve”ye denk geliyor. Ayağınla aynı tempoyu koru. Piyanoyu bas davulun tek vuruşuyla birlikte ilk kez ayağının dördüncü vuruşunda duyarsın.</p>
            <p>Şimdi her “bir”de ince bir tahta sesi duyacaksın. Sayılar ölçünün neresinde olduğunu gösteriyor.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A ile say</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Çal</span></button>
          </div>
        </details>

        <h3>İlk vuruş en gür ses olmak zorunda mı?</h3>
        <p>Hayır. “Bir” ölçüde bir yeri belirtir. Grup orada hafifçe çalabilir, hatta susabilir. Yüksek sesle “bir, iki, üç, dört” diye say. İkinci turda “bir”i içinden söyle, “iki”de yeniden sesli saymaya başla. Ayağın “bir”in yerini tutar.</p>

        <div class="article-highlight-box">
          <h3>İlk vuruşta bas davul olmadan dene</h3>
          <p>İkinci kayıt başka bir yerden başlıyor. Bas davul artık sadece çift vuruşu çalıyor. Yine “bir”de elinle vur. Kayıt kaçıncı vuruşta başlıyor?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Çal</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove B’yi kontrol et ve say</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Çift vuruş <strong>üçüncü vuruşu</strong> ele veriyor. “Üç ve – dört – <strong>bir</strong>” diye say. Piyano ayağının üçüncü vuruşunda giriyor. Bas davul sussa da yeni ölçü orada başlıyor.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B ile say</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Çal</span></button>
          </div>
        </details>

        <h3>Sıradaki şarkıda dene</h3>
        <p>Önce saymadan tempo tut. Bas kalıbının yeniden başladığı ya da akorun değiştiği yeri dinle. Orada “bir” demeyi dene ve birkaç ölçü daha say. Sonraki turda da uyuyor mu? Yalnızca düzenli bir nabız duyuyorsan birkaç farklı sayma biçimi uyabilir. Başka bir sesin katılmasını bekle.</p>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Нога вже відбиває пульс. А коли сказати «раз»?</h2>
        <p class="article-lead">Вмикаєш радіо. Гурт уже грає, і за кілька секунд ти відбиваєш ритм ногою. Спробуй сказати «раз» саме вчасно. Що підказує тобі, де починається новий такт?</p>
        <div class="article-highlight-box">
          <h3>Почни посеред такту</h3>
          <p>Відбивай ногою дзвінкі рівномірні удари хай-хета. Продовжуй рухати ногою, а рукою стукай лише там, де, на твою думку, припадає «раз». На чотири удари ногою припадає один удар рукою.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Грув A</span><span class="demo-action">Грати</span></button>
          <p>Уривок починається на раз, два, три чи чотири? Можеш послухати ще раз, перш ніж перевіряти.</p>
        </div>

        <h3>Що підказує кожен інструмент</h3>
        <p>Тут <strong>хай-хет</strong> задає пульс. Удари звучать через рівні проміжки часу. У <strong>розмірі 4/4</strong> ти групуєш долі по чотири. Перша доля кожної групи — це «раз».</p>
        <p>Звук <strong>малого барабана</strong> нагадує гучний плескіт у долоні. У цьому груві він звучить на два й чотири. На кожен удар кажи по черзі «два» й «чотири». Навіть якщо поміняєш їх місцями, вони й далі збігатимуться з ударами малого барабана.</p>
        <p>Тепер послухай низький звук <strong>басового барабана</strong>. Поодинокий удар чергується з двома швидкими ударами поспіль. Що збігається зі вступом фортепіано?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Перевір грув A й рахуй разом</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Ти починаєш із <strong>другої долі</strong>. Рахуй «два – три і – чотири – <strong>раз</strong>». Другий низький удар припадає на «і». Ногою тримай той самий темп. Лише на четвертий удар ногою ти почуєш фортепіано разом з одиночним ударом басового барабана.</p>
            <p>Тепер кожну першу долю позначає дзвінкий стукіт дерев’яного бруска. Цифри показують, де ти в такті.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Рахуй із грувом A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Грати</span></button>
          </div>
        </details>

        <h3>Чи обов’язково «раз» звучить найгучніше?</h3>
        <p>Ні. «Раз» — це місце в такті. Гурт може грати там тихо або й зробити паузу. Порахуй уголос «раз, два, три, чотири». Наступного разу скажи «раз» подумки й продовж уголос із «два». Нога позначить місце пропущеної долі.</p>

        <div class="article-highlight-box">
          <h3>Спробуй без басового барабана на «раз»</h3>
          <p>Другий уривок починається в іншому місці. Басовий барабан тепер грає тільки подвійний удар. Знову стукай рукою на «раз». З якої долі починається запис?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Грув B</span><span class="demo-action">Грати</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Перевір грув B й рахуй разом</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Подвійний удар видає <strong>третю долю</strong>. Рахуй «три і – чотири – <strong>раз</strong>». Фортепіано вступає вже на третій удар ногою. Саме тут починається новий такт, хоча басовий барабан мовчить.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Рахуй із грувом B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Грати</span></button>
          </div>
        </details>

        <h3>А в наступній пісні?</h3>
        <p>Спершу відбивай пульс без лічби. Прислухайся, де повторюється басова фігура чи змінюється акорд. Спробуй сказати там «раз» і порахуй ще кілька тактів. Чи збігається наступного разу? Якщо чути тільки рівномірний пульс, може підійти кілька способів лічби. Зачекай, доки долучиться ще один голос.</p>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>پاؤں تال دے رہا ہے۔ «ایک» کب کہیں گے؟</h2>
        <p class="article-lead">آپ ریڈیو چلاتے ہیں۔ بینڈ پہلے ہی بجا رہا ہے اور چند سیکنڈ میں آپ کا پاؤں بھی تال دینے لگتا ہے۔ اب عین وقت پر «ایک» کہنے کی کوشش کیجیے۔ آپ کو کیسے پتا چلتا ہے کہ نیا بار کہاں شروع ہوتا ہے؟</p>
        <div class="article-highlight-box">
          <h3>بار کے بیچ سے شروع کیجیے</h3>
          <p>ہائی ہیٹ کی تیز اور باقاعدہ ضربوں کے ساتھ پاؤں سے تال دیجیے۔ پاؤں چلتا رہنے دیجیے اور ہاتھ سے صرف وہاں تھپکی دیجیے جہاں آپ کے خیال میں پہلی بیٹ آتی ہے۔ پاؤں کی ہر چار ضربوں پر ہاتھ کی ایک تھپکی بنتی ہے۔</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>گروو ⁦A⁩</span><span class="demo-action">چلائیں</span></button>
          <p>کیا یہ ٹکڑا پہلی، دوسری، تیسری یا چوتھی بیٹ پر شروع ہوتا ہے؟ جواب دیکھنے سے پہلے چاہیں تو پھر سنیے۔</p>
        </div>

        <h3>ہر ساز کیا بتاتا ہے؟</h3>
        <p>یہاں <strong>ہائی ہیٹ</strong> آپ کو نبض کا احساس دلاتی ہے۔ ضربوں کے درمیان برابر وقفہ ہے۔ <strong>⁦4/4⁩ کے بار</strong> میں آپ چار چار بیٹ کے گروپ بناتے ہیں۔ ہر گروپ کی پہلی بیٹ پر آپ «ایک» کہتے ہیں۔</p>
        <p>یہاں <strong>سنیئر ڈرم</strong> کی آواز زور سے تالی بجانے جیسی ہے۔ اس گروو میں یہ دوسری اور چوتھی بیٹ پر بجتا ہے۔ ہر تالی کے ساتھ باری باری «دو» اور «چار» کہیے۔ دونوں کی جگہ بدل دیں تب بھی گنتی سنیئر کے ساتھ ملے گی۔</p>
        <p>اب <strong>بیس ڈرم</strong> کی گہری آواز سنیے۔ باری باری ایک اکیلی ضرب اور دو قریب قریب ضربیں آتی ہیں۔ ان میں سے کون سی پیانو کے ساتھ سنائی دیتی ہے؟</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>گروو ⁦A⁩ کا جواب اور ساتھ گنتی</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>آپ <strong>دوسری بیٹ</strong> سے شروع کرتے ہیں۔ یوں گنیے «دو – تین اور – چار – <strong>ایک</strong>»۔ دوسری گہری ضرب «اور» پر آتی ہے۔ پاؤں کی رفتار یکساں رکھیے۔ پاؤں کی چوتھی ضرب پر آپ کو پیانو اور بیس ڈرم کی اکیلی ضرب ایک ساتھ سنائی دیتے ہیں۔</p>
            <p>اب ہر بار کی پہلی بیٹ پر لکڑی کی کھٹک سنائی دیتی ہے۔ اعداد بتاتے ہیں کہ آپ بار میں کہاں ہیں۔</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>گروو ⁦A⁩ کے ساتھ گنیے</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">چلائیں</span></button>
          </div>
        </details>

        <h3>کیا پہلی بیٹ سب سے زور دار ہونی چاہیے؟</h3>
        <p>نہیں۔ پہلی بیٹ بار میں ایک جگہ ہے۔ بینڈ وہاں آہستہ بجا سکتا ہے یا بالکل خاموش بھی رہ سکتا ہے۔ اونچی آواز میں «ایک، دو، تین، چار» گنیے۔ اگلی بار «ایک» دل میں کہیے اور «دو» سے پھر اونچی آواز میں گنیے۔ آپ کا پاؤں غائب بیٹ کی جگہ برقرار رکھتا ہے۔</p>

        <div class="article-highlight-box">
          <h3>پہلی بیٹ پر بیس ڈرم کے بغیر آزمائیے</h3>
          <p>دوسرا ٹکڑا کسی اور جگہ سے شروع ہوتا ہے۔ اب بیس ڈرم پر صرف دوہری ضرب بجتی ہے۔ پھر سے پہلی بیٹ پر ہاتھ سے تھپکی دیجیے۔ ریکارڈنگ کس بیٹ سے شروع ہوتی ہے؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>گروو ⁦B⁩</span><span class="demo-action">چلائیں</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>گروو ⁦B⁩ کا جواب اور ساتھ گنتی</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>دوہری ضرب سے <strong>تیسری بیٹ</strong> کا پتا چلتا ہے۔ یوں گنیے «تین اور – چار – <strong>ایک</strong>»۔ پیانو پاؤں کی تیسری ضرب پر ہی شروع ہو جاتا ہے۔ بیس ڈرم خاموش ہے پھر بھی نیا بار یہیں شروع ہوتا ہے۔</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>گروو ⁦B⁩ کے ساتھ گنیے</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">چلائیں</span></button>
          </div>
        </details>

        <h3>اگلی بار گانا سنتے ہوئے</h3>
        <p>پہلے گنتی کے بغیر پاؤں سے تال دیجیے۔ سنیے کہ بیس کا انداز کہاں دہرایا جاتا ہے یا کورڈ کہاں بدلتا ہے۔ وہاں «ایک» کہہ کر چند بار تک گنتی جاری رکھیے۔ کیا اگلی بار بھی گنتی میل کھاتی ہے؟ اگر صرف باقاعدہ نبض سنائی دے تو گنتی کے کئی طریقے مناسب ہو سکتے ہیں۔ کسی اور آواز کے شامل ہونے کا انتظار کیجیے۔</p>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>قدمك تواكب الإيقاع. متى تقول «واحد»؟</h2>
        <p class="article-lead">تفتح المذياع والفرقة تعزف بالفعل. بعد ثوانٍ تبدأ بتحريك قدمك مع الإيقاع. جرّب الآن أن تقول «واحد» في اللحظة المناسبة. كيف تعرف متى تبدأ مازورة جديدة؟</p>
        <div class="article-highlight-box">
          <h3>ابدأ من منتصف المازورة</h3>
          <p>واكب بقدمك ضربات الهاي هات الحادّة والمنتظمة. واصل تحريك قدمك وانقر بيدك فقط حيث تظن أنّ النبضة الأولى تقع. لكل أربع ضربات بقدمك نقرة واحدة بيدك.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>الإيقاع ⁦A⁩</span><span class="demo-action">تشغيل</span></button>
          <p>هل يبدأ المقطع على النبضة الأولى أم الثانية أم الثالثة أم الرابعة؟ استمع مرة أخرى إن شئت قبل أن تتحقّق.</p>
        </div>

        <h3>ما الذي تخبرك به كل آلة؟</h3>
        <p>هنا يعطيك <strong>الهاي هات</strong> النبض. تفصل بين الضربات فترات متساوية. في <strong>ميزان ⁦4/4⁩</strong> تجمع كل أربع نبضات معًا. أول نبضة في كل مجموعة هي «واحد».</p>
        <p>يشبه صوت <strong>طبل السنير</strong> تصفيقة قوية. في هذا الإيقاع يقع على النبضتين الثانية والرابعة. قل «اثنان» و«أربعة» بالتناوب مع كل تصفيقة. حتى لو بدّلت ترتيبهما يبقى العدّ متوافقًا مع السنير.</p>
        <p>استمع الآن إلى الصوت الغليظ الصادر عن <strong>طبل الباص</strong>. تتناوب ضربة منفردة وضربتان متقاربتان. أيّهما يتزامن مع البيانو؟</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>تحقّق من الإيقاع ⁦A⁩ وعُدّ معه</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>تبدأ على <strong>النبضة الثانية</strong>. عُدّ «اثنان – ثلاثة وَ – أربعة – <strong>واحد</strong>». تقع الضربة الغليظة الثانية على «وَ». حافظ على سرعة ثابتة بقدمك. عند الضربة الرابعة بقدمك تسمع البيانو مع الضربة المنفردة لطبل الباص.</p>
            <p>الآن تسمع نقرة خشبية حادّة مع كل نبضة أولى. تبيّن الأرقام موقعك في المازورة.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>عُدّ مع الإيقاع ⁦A⁩</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">تشغيل</span></button>
          </div>
        </details>

        <h3>هل يجب أن تكون النبضة الأولى هي الأقوى؟</h3>
        <p>لا. النبضة الأولى موضع في المازورة. يمكن للفرقة أن تعزف بهدوء هناك أو حتى أن تترك سكتة. عُدّ بصوت عالٍ «واحد، اثنان، ثلاثة، أربعة». في المرة التالية قل «واحد» في سرّك وواصل بصوت عالٍ من «اثنان». تحفظ قدمك مكان النبضة الغائبة.</p>

        <div class="article-highlight-box">
          <h3>جرّب من دون طبل الباص على النبضة الأولى</h3>
          <p>يبدأ المقطع الثاني في موضع مختلف. الآن لا يعزف طبل الباص إلا الضربة المزدوجة. انقر بيدك مجددًا على النبضة الأولى. على أيّ نبضة يبدأ التسجيل؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>الإيقاع ⁦B⁩</span><span class="demo-action">تشغيل</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>تحقّق من الإيقاع ⁦B⁩ وعُدّ معه</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>تكشف الضربة المزدوجة عن <strong>النبضة الثالثة</strong>. عُدّ «ثلاثة وَ – أربعة – <strong>واحد</strong>». يدخل البيانو عند الضربة الثالثة بقدمك. هنا تبدأ المازورة الجديدة رغم صمت طبل الباص.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>عُدّ مع الإيقاع ⁦B⁩</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">تشغيل</span></button>
          </div>
        </details>

        <h3>وماذا عن أغنيتك التالية؟</h3>
        <p>واكب الإيقاع أولًا من دون عدّ. أصغِ إلى اللحظة التي تتكرّر فيها جملة الباص أو يتغيّر فيها التآلف. جرّب أن تقول «واحد» هناك وواصل العدّ لبضع موازير. هل ينسجم العدّ مع التكرار التالي؟ إذا لم تسمع سوى نبض منتظم فقد تناسبه عدّة طرق للعدّ. انتظر حتى ينضمّ صوت آخر.</p>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Foten går redan i takt. När säger du ”ett”?</h2>
        <p class="article-lead">Du slår på radion. Bandet spelar redan och efter några sekunder stampar du takten. Försök nu säga ”ett” i rätt ögonblick. Vad avslöjar att en ny takt börjar?</p>
        <div class="article-highlight-box">
          <h3>Börja mitt i takten</h3>
          <p>Följ hi-hatens ljusa, jämna slag med foten. Håll foten i gång och slå med handen bara där du tror att ettan ligger. På fyra slag med foten går det ett slag med handen.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Spela</span></button>
          <p>Börjar klippet på ett, två, tre eller fyra? Lyssna gärna en gång till innan du kollar.</p>
        </div>

        <h3>Vad instrumenten berättar</h3>
        <p>Här ger <strong>hi-haten</strong> dig pulsen. Slagen kommer med jämna mellanrum. I <strong>4/4-takt</strong> grupperar du slagen fyra och fyra. Första slaget i varje grupp är ettan.</p>
        <p>Ljudet från <strong>virveltrumman</strong> liknar en kraftig handklapp. I det här groovet hörs den på två och fyra. Säg omväxlande ”två” och ”fyra” vid varje klapp. Byter du plats på dem stämmer det fortfarande med virveltrumman.</p>
        <p>Lyssna nu på den djupa <strong>bastrumman</strong>. Den växlar mellan ett ensamt slag och två täta slag. Vilket av dem sammanfaller med pianot?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kolla groove A och räkna med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du kommer in på <strong>tvåan</strong>. Räkna ”två – tre och – fyra – <strong>ett</strong>”. Det andra djupa slaget kommer på ”och”. Håll samma tempo med foten. Först på fjärde slaget med foten hör du pianot tillsammans med bastrummans enkelslag.</p>
            <p>Nu markerar ett ljust slag på ett träblock varje etta. Siffrorna visar var i takten du är.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Räkna med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spela</span></button>
          </div>
        </details>

        <h3>Måste ettan låta starkast?</h3>
        <p>Nej. Ettan är en plats i takten. Bandet kan spela svagt där eller till och med lägga in en paus. Räkna ”ett, två, tre, fyra” högt. Nästa varv tänker du ”ett” tyst och börjar räkna högt igen på ”två”. Foten håller platsen åt ettan.</p>

        <div class="article-highlight-box">
          <h3>Prova utan bastrumma på ettan</h3>
          <p>Det andra klippet börjar på ett annat ställe. Bastrumman spelar nu bara dubbelslaget. Slå med handen på ettan igen. På vilket slag börjar klippet?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Spela</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kolla groove B och räkna med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dubbelslaget avslöjar <strong>trean</strong>. Räkna ”tre och – fyra – <strong>ett</strong>”. Pianot kommer in redan vid tredje slaget med foten. Där börjar den nya takten fast bastrumman är tyst.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Räkna med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spela</span></button>
          </div>
        </details>

        <h3>Och i nästa låt?</h3>
        <p>Följ pulsen med foten utan att räkna först. Lyssna efter när ett basmönster börjar om eller ett ackord byts. Prova att lägga ettan där och räkna vidare några takter. Stämmer det nästa varv också? Om du bara hör en jämn puls kan flera sätt att räkna passa. Vänta tills en ny stämma kommer in.</p>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Πείραμα ακρόασης</span>
        <h2>Το πόδι σου χτυπά ήδη ρυθμικά. Πότε λες «ένα»;</h2>
        <p class="article-lead">Ανοίγεις το ραδιόφωνο. Η μπάντα παίζει ήδη και σε λίγα δευτερόλεπτα κρατάς τον ρυθμό με το πόδι. Δοκίμασε τώρα να πεις «ένα» την κατάλληλη στιγμή. Πώς καταλαβαίνεις πότε αρχίζει ένα νέο μέτρο;</p>
        <div class="article-highlight-box">
          <h3>Μπες στη μέση του μέτρου</h3>
          <p>Ακολούθησε με το πόδι τα σταθερά, ψιλά χτυπήματα του χάι-χατ. Συνέχισε με το πόδι και χτύπα το χέρι μόνο εκεί που νομίζεις ότι πέφτει το ένα. Σε κάθε τέσσερα χτυπήματα του ποδιού αντιστοιχεί ένα του χεριού.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Γκρουβ A</span><span class="demo-action">Αναπαραγωγή</span></button>
          <p>Το απόσπασμα αρχίζει στο ένα, στο δύο, στο τρία ή στο τέσσερα; Αν θέλεις, άκου ξανά πριν δεις την απάντηση.</p>
        </div>

        <h3>Τι σου δείχνει κάθε όργανο</h3>
        <p>Εδώ το <strong>χάι-χατ</strong> δίνει τον παλμό. Τα χτυπήματα απέχουν το ίδιο μεταξύ τους. Στο <strong>μέτρο 4/4</strong> μετράς τους χτύπους σε ομάδες των τεσσάρων. Ο πρώτος χτύπος κάθε ομάδας είναι το ένα.</p>
        <p>Το <strong>ταμπούρο</strong> ακούγεται σαν δυνατό παλαμάκι. Σε αυτό το γκρουβ πέφτει στο δύο και στο τέσσερα. Σε κάθε παλαμάκι λέγε εναλλάξ «δύο» και «τέσσερα». Ακόμα κι αν τα αντιστρέψεις, πάλι ταιριάζουν με το ταμπούρο.</p>
        <p>Άκου τώρα τον βαθύ ήχο της <strong>κάσας</strong>. Ακούς εναλλάξ ένα μονό χτύπημα και δύο κοντινά χτυπήματα. Ποιο συμπίπτει με το πιάνο;</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Έλεγξε το γκρουβ A και μέτρα μαζί</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Μπαίνεις στον <strong>δεύτερο χτύπο</strong>. Μέτρα «δύο – τρία και – τέσσερα – <strong>ένα</strong>». Το δεύτερο βαθύ χτύπημα πέφτει στο «και». Κράτα σταθερό τέμπο με το πόδι. Μόνο στο τέταρτο χτύπημα του ποδιού ακούς το πιάνο μαζί με το μονό χτύπημα της κάσας.</p>
            <p>Τώρα ένας καθαρός ξύλινος ήχος σημαδεύει κάθε «ένα». Οι αριθμοί δείχνουν πού βρίσκεσαι στο μέτρο.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Μέτρα με το γκρουβ A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Αναπαραγωγή</span></button>
          </div>
        </details>

        <h3>Πρέπει το ένα να ακούγεται πιο δυνατά;</h3>
        <p>Όχι. Το ένα είναι μια θέση στο μέτρο. Η μπάντα μπορεί εκεί να παίξει σιγά ή να αφήσει παύση. Μέτρα δυνατά «ένα, δύο, τρία, τέσσερα». Την επόμενη φορά πες το «ένα» από μέσα σου και συνέχισε δυνατά από το «δύο». Το πόδι σου κρατά τη θέση του ενός.</p>

        <div class="article-highlight-box">
          <h3>Δοκίμασε χωρίς κάσα στο ένα</h3>
          <p>Το δεύτερο απόσπασμα αρχίζει σε άλλο σημείο. Η κάσα παίζει μόνο το διπλό χτύπημα. Χτύπα πάλι το χέρι στο ένα. Σε ποιον χτύπο αρχίζει η ηχογράφηση;</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Γκρουβ B</span><span class="demo-action">Αναπαραγωγή</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Έλεγξε το γκρουβ B και μέτρα μαζί</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Το διπλό χτύπημα προδίδει τον <strong>τρίτο χτύπο</strong>. Μέτρα «τρία και – τέσσερα – <strong>ένα</strong>». Το πιάνο μπαίνει ήδη στο τρίτο χτύπημα του ποδιού. Εκεί αρχίζει το νέο μέτρο, παρόλο που η κάσα σιωπά.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Μέτρα με το γκρουβ B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Αναπαραγωγή</span></button>
          </div>
        </details>

        <h3>Και στο επόμενο τραγούδι;</h3>
        <p>Κράτα πρώτα τον ρυθμό χωρίς να μετράς. Άκου πού ξαναρχίζει ένα μοτίβο του μπάσου ή αλλάζει μια συγχορδία. Δοκίμασε να βάλεις εκεί το ένα και μέτρα μερικά μέτρα ακόμα. Ταιριάζει και την επόμενη φορά; Αν ακούς μόνο έναν σταθερό παλμό, μπορεί να ταιριάζουν πολλοί τρόποι μέτρησης. Περίμενε να μπει άλλη μια φωνή.</p>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Jalkasi käy jo. Milloin sanot ”yksi”?</h2>
        <p class="article-lead">Avaat radion. Bändi soittaa jo, ja muutamassa sekunnissa jalkasi käy mukana. Yritä nyt sanoa ”yksi” juuri oikealla hetkellä. Mistä tiedät, milloin uusi tahti alkaa?</p>
        <div class="article-highlight-box">
          <h3>Hyppää mukaan kesken tahdin</h3>
          <p>Naputa jalalla hi-hatin kirkkaiden, tasaisten lyöntien mukana. Pidä jalka käynnissä ja taputa kädellä vain siihen, missä ykkönen mielestäsi on. Kätesi pitäisi taputtaa kerran neljää jalan naputusta kohti.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Soita</span></button>
          <p>Alkaako katkelma ykköseltä, kakkoselta, kolmoselta vai neloselta? Kuuntele halutessasi uudelleen, ennen kuin tarkistat vastauksen.</p>
        </div>

        <h3>Mitä kukin soitin kertoo</h3>
        <p><strong>Hi-hat</strong> antaa tässä perussykkeen. Sen lyönnit tulevat tasaisin välein. <strong>4/4-tahtilajissa</strong> iskut ryhmitellään neljän ryhmiin. Jokaisen ryhmän ensimmäinen isku on tahdin alku eli ykkönen.</p>
        <p><strong>Virveli</strong> kuulostaa terävältä kädentaputukselta. Tässä groovessa se osuu kakkoselle ja neloselle. Sano jokaisella taputuksella vuorotellen ”kaksi” ja ”neljä”. Vaikka vaihtaisit ne keskenään, ne sopisivat yhä virveliin.</p>
        <p>Kuuntele nyt matalaa <strong>basaria</strong>. Siinä vuorottelevat yksi lyönti ja kaksi lyöntiä tiheästi peräkkäin. Kumpi niistä osuu yhteen pianon kanssa?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tarkista groove A ja laske mukana</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tulet mukaan <strong>kakkosella</strong>. Laske ”kaksi – kolme ja – neljä – <strong>yksi</strong>”. Toinen matala lyönti osuu ”ja”-kohtaan. Pidä jalka tasaisena. Vasta neljännellä jalan naputuksella kuulet pianon yhdessä yksittäisen basarilyönnin kanssa.</p>
            <p>Kirkas puinen naksahdus merkitsee nyt jokaisen ykkösen. Numerot näyttävät, missä kohdassa tahtia olet.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Laske groovea A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Soita</span></button>
          </div>
        </details>

        <h3>Täytyykö ykkösen olla kovin isku?</h3>
        <p>Ei. Ykkönen on paikka tahdissa. Bändi voi soittaa sen hiljaa tai jättää siihen vaikka tauon. Laske ääneen ”yksi, kaksi, kolme, neljä”. Ajattele seuraavalla kerralla ”yksi” hiljaa mielessäsi ja jatka ääneen kohdasta ”kaksi”. Jalkasi pitää puuttuvan iskun paikan.</p>

        <div class="article-highlight-box">
          <h3>Kokeile ilman basaria ykkösellä</h3>
          <p>Toinen katkelma alkaa eri kohdasta. Basari soittaa nyt vain kaksoislyönnin. Taputa taas kädellä ykköselle. Miltä iskulta katkelma alkaa?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Soita</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tarkista groove B ja laske mukana</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Kaksoislyönti paljastaa <strong>kolmosen</strong>. Laske ”kolme ja – neljä – <strong>yksi</strong>”. Piano tulee mukaan kolmannella jalan naputuksella. Siitä alkaa uusi tahti, vaikka basari on hiljaa.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Laske groovea B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Soita</span></button>
          </div>
        </details>

        <h3>Kokeile seuraavassa kappaleessa</h3>
        <p>Naputa ensin laskematta. Etsi kohta, jossa bassokuvio alkaa alusta tai sointu vaihtuu. Kokeile laskea siitä yhdestä alkaen ja jatka muutama tahti. Sopiiko se vielä seuraavallakin kierroksella? Jos kuulet vain tasaisen sykkeen, monta laskutapaa voi sopia. Odota silloin toisen äänen mukaantuloa.</p>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>O pé já está batendo. Quando você diz “um”?</h2>
        <p class="article-lead">Você liga o rádio. A banda já está tocando, e em poucos segundos você bate o pé junto. Agora tente dizer “um” no momento certo. O que mostra quando um novo compasso começa?</p>
        <div class="article-highlight-box">
          <h3>Entrar no meio do compasso</h3>
          <p>Bata o pé com os toques claros e constantes do chimbal. Mantenha o pé batendo e bata a mão só onde você acha que cai o tempo 1. A mão deve bater uma vez a cada quatro batidas do pé.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Tocar</span></button>
          <p>O trecho começa no tempo um, dois, três ou quatro? Ouça de novo, se quiser, antes de conferir a resposta.</p>
        </div>

        <h3>O que cada instrumento revela</h3>
        <p>O <strong>chimbal</strong> dá o pulso aqui. Os toques têm a mesma distância entre si. Em <strong>4/4</strong>, você agrupa esses tempos de quatro em quatro. O primeiro tempo de cada grupo é o tempo forte do compasso, o “um”.</p>
        <p>A <strong>caixa</strong> soa como uma palma seca. Neste groove, ela cai nos tempos dois e quatro. Diga “dois” e “quatro” alternadamente a cada palma. Se você trocar os dois, eles também combinam com a caixa.</p>
        <p>Agora preste atenção no <strong>bumbo</strong> grave. Ele alterna entre um golpe só e dois golpes bem próximos. Qual deles coincide com o piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Conferir o groove A e contar junto</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Você entra no <strong>tempo dois</strong>. Conte “dois – três e – quatro – <strong>um</strong>”. O segundo golpe grave cai no “e”. Mantenha o pé constante. Só na quarta batida do pé você ouve o piano junto com o golpe único do bumbo.</p>
            <p>Um clique claro de madeira marca agora cada tempo 1. Os números mostram onde você está no compasso.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Contar o groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Tocar</span></button>
          </div>
        </details>

        <h3>O tempo 1 precisa ser o mais forte?</h3>
        <p>Não. O tempo 1 é uma posição no compasso. A banda pode tocar baixinho ali ou até deixar uma pausa. Conte “um, dois, três, quatro” em voz alta. Na próxima vez, só pense o “um” e volte no “dois”. O pé guarda o lugar do tempo que falta.</p>

        <div class="article-highlight-box">
          <h3>Agora sem bumbo no tempo 1</h3>
          <p>O segundo trecho começa em outro lugar. O bumbo toca agora só o golpe duplo. Bata a mão de novo no tempo 1. Em qual tempo o trecho começa?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Tocar</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Conferir o groove B e contar junto</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>O golpe duplo revela o <strong>tempo três</strong>. Conte “três e – quatro – <strong>um</strong>”. O piano entra na terceira batida do pé. É ali que começa o novo compasso, embora o bumbo fique em silêncio.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Contar o groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Tocar</span></button>
          </div>
        </details>

        <h3>Experimente com a sua próxima música</h3>
        <p>Primeiro bata junto sem contar. Procure um padrão de baixo que recomeça ou uma troca de acorde. Tente contar a partir do um ali e continue por alguns compassos. Ainda combina na próxima volta? Se você só ouve um pulso constante, várias contagens podem servir. Espere outra voz entrar.</p>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>足はもう動いている。いつ「1」と言う？</h2>
        <p class="article-lead">ラジオをつけると、バンドはもう演奏中。数秒で、足が拍を取り始めます。では、ちょうどいいところで「1」と言ってみましょう。新しい小節の始まりは、何でわかりますか？</p>
        <div class="article-highlight-box">
          <h3>小節の途中から入る</h3>
          <p>ハイハットの明るく均等な音に合わせて、足で拍を取ります。足は動かし続けて、1拍目だと思うところだけ、手で叩きましょう。足が4回動くごとに、手は1回です。</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>グルーヴA</span><span class="demo-action">再生</span></button>
          <p>この例は、1拍目、2拍目、3拍目、4拍目のどこから始まっていますか？ 答えを見る前に、もう一度聴いてもかまいません。</p>
        </div>

        <h3>それぞれの楽器が教えてくれること</h3>
        <p>ここでは<strong>ハイハット</strong>が拍を示します。間隔はどれも同じです。<strong>4/4拍子</strong>では、この拍を4つずつまとめます。まとまりの最初の拍が、1拍目です。</p>
        <p><strong>スネア</strong>は、鋭い手拍子のように聞こえます。このグルーヴでは、2拍目と4拍目に来ます。鳴るたびに、「2」と「4」を交互に言いましょう。入れ替えても、スネアには合ってしまいます。</p>
        <p>次に、低い<strong>キックドラム</strong>を聴きましょう。1回だけの音と、続けて2回の音が交互に来ます。ピアノと同時に鳴るのは、どちらですか？</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>グルーヴAを確かめて、いっしょに数える</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>始まりは<strong>2拍目</strong>です。「2 – 3と – 4 – <strong>1</strong>」と数えましょう。低い音の2回目は、「と」に来ます。足は落ち着いて動かし続けます。4回目の足で、ピアノと1回だけのキックが重なります。</p>
            <p>今度は、1拍目ごとに、明るい木の音が鳴ります。数字は、小節のどこにいるかを示します。</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>グルーヴAを数える</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">再生</span></button>
          </div>
        </details>

        <h3>1拍目は、いちばん大きくないといけない？</h3>
        <p>いいえ。1拍目とは、小節の中の場所のことです。そこで静かに弾いても、休んでもかまいません。声に出して「1、2、3、4」と数えましょう。次は「1」を心の中で言い、「2」からまた声に出します。聞こえない拍の場所は、足が覚えていてくれます。</p>

        <div class="article-highlight-box">
          <h3>1拍目にキックがないときは？</h3>
          <p>2つ目の例は、違うところから始まります。キックドラムは、続けて2回の音だけになりました。もう一度、1拍目を手で叩きましょう。何拍目から始まっていますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>グルーヴB</span><span class="demo-action">再生</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>グルーヴBを確かめて、いっしょに数える</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>続けて2回の音が、<strong>3拍目</strong>を教えてくれます。「3と – 4 – <strong>1</strong>」と数えましょう。3回目の足で、ピアノが入ります。キックは鳴りませんが、そこが新しい小節の始まりです。</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>グルーヴBを数える</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">再生</span></button>
          </div>
        </details>

        <h3>次の曲で試してみる</h3>
        <p>まず、数えずに拍を取ります。ベースのパターンが始めに戻るところや、コードが変わるところに耳をすませましょう。そこを1として、何小節か数え続けます。次にめぐってきたときも、合っていますか？ 一定の拍だけのときは、いくつもの数え方が合うことがあります。そのときは、ほかの楽器が入ってくるのを待ちましょう。</p>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>발은 벌써 까딱까딱해요. 그런데 ‘하나’는 언제 말할까요?</h2>
        <p class="article-lead">라디오를 켜요. 밴드는 벌써 연주하고 있고, 몇 초 지나면 저절로 박을 타요. 이제 맞는 순간에 “하나” 하고 말해 보세요. 새 마디가 어디서 시작하는지 무엇이 알려 줄까요?</p>
        <div class="article-highlight-box">
          <h3>마디 중간에 들어가기</h3>
          <p>하이햇의 고르고 밝은 소리에 맞춰 발을 까딱이세요. 발은 계속 움직이고, 손으로는 첫 박이라고 생각하는 곳만 두드리세요. 발 네 번에 손 한 번이에요.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>그루브 A</span><span class="demo-action">재생</span></button>
          <p>이 부분은 1박, 2박, 3박, 4박 가운데 어디에서 시작하나요? 정답을 보기 전에 편하게 한 번 더 들어 보세요.</p>
        </div>

        <h3>악기마다 알려 주는 것</h3>
        <p>여기서는 <strong>하이햇</strong>이 기본 박을 줘요. 소리가 똑같은 간격으로 와요. <strong>4/4박자</strong>에서는 이 소리를 네 개씩 한 묶음으로 묶어요. 묶음마다 첫 번째가 첫 박이에요.</p>
        <p><strong>스네어</strong>는 힘찬 박수처럼 들려요. 이 그루브에서는 2박과 4박에 있어요. 박수 소리마다 번갈아 “둘”, “넷”이라고 말해 보세요. 둘을 바꿔 말해도 스네어에는 여전히 맞아요.</p>
        <p>이제 낮은 <strong>킥 드럼</strong>을 들어 보세요. 한 번은 하나만 치고, 다른 때는 두 번을 바짝 붙여 쳐요. 어느 쪽이 피아노와 함께 울리나요?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>그루브 A의 정답과 함께 세기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p><strong>2박</strong>에서 들어가요. “둘 – 셋 앤드 – 넷 – <strong>하나</strong>”로 세어 보세요. ‘앤드’에서 두 번째 낮은 소리가 들려요. 발은 같은 빠르기를 지켜요. 네 번째 발에서야 피아노가 킥 하나와 함께 들려요.</p>
            <p>이번에는 밝은 나무 소리가 첫 박마다 표시해 줘요. 숫자가 마디의 어디인지 보여 줘요.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>그루브 A 함께 세기</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">재생</span></button>
          </div>
        </details>

        <h3>첫 박은 꼭 가장 커야 할까요?</h3>
        <p>아니에요. 첫 박은 마디 안의 자리예요. 밴드는 거기서 여리게 연주해도 되고 아예 쉬어도 돼요. 한 번 큰 소리로 “하나, 둘, 셋, 넷” 세어 보세요. 다음에는 “하나”를 마음속으로만 생각하고 “둘”부터 다시 소리 내어 말해요. 빠진 하나의 자리는 발이 지켜 줘요.</p>

        <div class="article-highlight-box">
          <h3>첫 박에 킥이 없는 예도 해 보기</h3>
          <p>두 번째 부분은 다른 곳에서 시작해요. 킥 드럼은 두 번 붙여 치는 소리만 내요. 다시 첫 박에 두드리세요. 음원은 몇 박에서 들어가나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>그루브 B</span><span class="demo-action">재생</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>그루브 B의 정답과 함께 세기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>두 번 붙은 소리가 <strong>3박</strong>을 알려 줘요. “셋 앤드 – 넷 – <strong>하나</strong>”로 세어 보세요. 피아노는 벌써 세 번째 발에서 들어와요. 킥 드럼은 쉬지만 거기서 새 마디가 시작돼요.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>그루브 B 함께 세기</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">재생</span></button>
          </div>
        </details>

        <h3>다음에 듣는 노래에서는?</h3>
        <p>처음에는 세지 말고 박만 타세요. 그다음 베이스 무늬가 처음부터 다시 시작하는 곳이나 코드가 바뀌는 곳을 들어 보세요. 거기를 ‘하나’로 놓고 몇 마디 세어 보세요. 다음 바퀴에도 맞나요? 고른 박만 들릴 때는 여러 가지로 셀 수 있어요. 다른 성부가 들어올 때까지 기다려 보세요.</p>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>A lábad már mozog. De mikor mondod, hogy „egy”?</h2>
        <p class="article-lead">Bekapcsolod a rádiót. A zenekar már régen játszik, és néhány másodperc múlva te is ringatózol. Próbáld meg most a megfelelő pillanatban kimondani, hogy „egy”. Mi árulja el, hol kezdődik új ütem?</p>
        <div class="article-highlight-box">
          <h3>Szállj be az ütem közepén</h3>
          <p>Mozogj a lábcin egyenletes, világos ütéseire. A lábad menjen tovább, a kezeddel pedig csak a sejtett egyre kopogj. Négy lábütésre egy kézzel kopogott ütés jut.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>A groove</span><span class="demo-action">Lejátszás</span></button>
          <p>Az egyen, a kettőn, a hármon vagy a négyen kezdődik a részlet? Nyugodtan hallgasd meg még egyszer, mielőtt megnézed.</p>
        </div>

        <h3>Mit árulnak el az egyes hangszerek</h3>
        <p>Itt a <strong>lábcin</strong> adja a lüktetést. Az ütések egyforma távolságra jönnek egymástól. A <strong>4/4-es ütemben</strong> mindig négy ilyen ütést fogsz össze egy csoporttá. Minden csoport első ütése az egy.</p>
        <p>A <strong>pergő</strong> úgy szól, mint egy erőteljes taps. Ebben a groove-ban a kettőn és a négyen van. Mondd minden tapsra felváltva, hogy „kettő” és „négy”. Ha felcseréled a kettőt, a pergőhöz akkor is illik.</p>
        <p>Most figyelj a mély <strong>lábdobra</strong>. Egyszer egyetlen ütést játszik, máskor kettőt szorosan egymás után. Melyik esik egybe a zongorával?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Az A groove megoldása és számolása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>A <strong>kettőn</strong> szállsz be. Számolj így: „kettő – három és – négy – <strong>egy</strong>”. Az „és”-nél hallod a második mély ütést. A lábad ugyanabban a tempóban marad. A zongorát csak a negyedik lábütésnél hallod az egyetlen lábdobütéssel együtt.</p>
            <p>Most egy világos fahang jelöl minden egyet. A számok megmutatják, hol tartasz az ütemben.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Az A groove számolása</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Lejátszás</span></button>
          </div>
        </details>

        <h3>Az egynek kell a leghangosabb ütésnek lennie?</h3>
        <p>Nem. Az egy egy hely az ütemben. Egy zenekar játszhat ott halkan, sőt akár szünetet is tarthat. Számolj egyszer hangosan: „egy, kettő, három, négy”. A következő menetben az egyet csak gondolod, és csak a „kettőnél” szólalsz meg újra. A lábad szabadon tartja a hiányzó egy helyét.</p>

        <div class="article-highlight-box">
          <h3>Még egy próba lábdob nélkül az egyen</h3>
          <p>A második részlet máshol kezdődik. A lábdob már csak a dupla ütést játssza. Kopogj megint az egyre. Melyik ütésen lép be a felvétel?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>B groove</span><span class="demo-action">Lejátszás</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>A B groove megoldása és számolása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>A dupla ütés elárulja a <strong>hármat</strong>. Számolj így: „három és – négy – <strong>egy</strong>”. A zongora már a harmadik lábütésnél belép. Ott kezdődik az új ütem, bár a lábdob hallgat.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>A B groove számolása</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Lejátszás</span></button>
          </div>
        </details>

        <h3>És a következő dalodnál?</h3>
        <p>Először csak mozogj rá, számolás nélkül. Aztán figyeld meg, hol kezdődik elölről egy basszusminta, vagy hol vált az akkord. Próbáld oda tenni az egyet, és számolj tovább néhány ütemet. Illik a következő kör is? Ha csak egyenletes lüktetés hallható, több számolás is jó lehet. Várd meg, amíg belép még egy szólam.</p>
      </div>
    `
  }))
});
