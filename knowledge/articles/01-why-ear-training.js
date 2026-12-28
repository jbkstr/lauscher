// Lauscher • Wissen – articles/01-why-ear-training
"use strict";

registerArticle({
  id: "art-why-ear-training",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>",
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum überhaupt Gehörbildung?",
    "en": "Why Train Your Ear?",
    "fr": "Pourquoi éduquer son oreille ?",
    "es": "¿Por qué educar el oído?",
    "it": "Perché allenare l’orecchio?",
    "nl": "Waarom je gehoor trainen?",
    "da": "Hvorfor træne gehøret?",
    "no": "Hvorfor trene gehøret?",
    "pl": "Po co ćwiczyć słuch muzyczny?",
    "cs": "Proč vlastně trénovat sluch?",
    "tr": "Neden kulak eğitimi?",
    "uk": "Навіщо розвивати музичний слух?",
    "ur": "کان کی تربیت کیوں ضروری ہے؟",
    "ar": "لماذا تدرّب أذنك الموسيقية؟",
    sv: "Varför träna gehöret?",
    el: "Γιατί εξάσκηση της ακοής;",
    fi: "Miksi sävelkorvaa kannattaa harjoittaa?",
    pt: "Por que treinar a percepção musical?",
    ja: "なぜ耳を育てるの？",
    ko: "음감 훈련은 왜 필요할까요?",
    hu: "Miért érdemes hallást fejleszteni?"
  }),
  subtitle: text({
    "de": "Was trainierte Ohren dir bringen, für wen sie geeignet sind und wie du startest",
    "en": "What trained ears unlock, who it helps most, and how to begin",
    "fr": "Ce qu’une oreille entraînée débloque, à qui cela sert et comment commencer",
    "es": "Lo que desbloquea un oído entrenado, a quién le sirve y cómo empezar",
    "it": "Cosa sblocca un orecchio allenato, a chi serve e come iniziare",
    "nl": "Wat getrainde oren je opleveren, voor wie het bedoeld is en hoe je begint",
    "da": "Hvad trænede ører giver dig, hvem det passer for, og hvordan du kommer i gang",
    "no": "Hva trente ører gir deg, hvem det passer for, og hvordan du kommer i gang",
    "pl": "Co otwiera wyćwiczone ucho, komu służy i jak zacząć mądrze",
    "cs": "Co ti trénovaný sluch přinese, pro koho se hodí a jak začít",
    "tr": "Eğitilmiş bir kulak neleri mümkün kılar, kimin işine yarar ve nasıl başlanır?",
    "uk": "Що відкриває натренований слух, кому це корисно й з чого почати",
    "ur": "تربیت یافتہ سماعت کیا دروازے کھولتی ہے، یہ کس کے لیے ہے اور آغاز کیسے کریں",
    "ar": "ما تفتحه لك الأذن المدرَّبة، ولمن تكون أكثر فائدة، وكيف تبدأ",
    sv: "Vad ett tränat gehör öppnar för dig, vem som har mest nytta av det och hur du kommer igång",
    el: "Τι σου ανοίγει ένα εξασκημένο αυτί, ποιους βοηθά περισσότερο και πώς ξεκινάς",
    fi: "Mitä harjoitettu korva mahdollistaa, ketä se auttaa eniten ja miten pääset alkuun",
    pt: "O que o ouvido treinado proporciona, para quem é e como começar",
    ja: "よく聴ける耳が開く扉、向いている人、始め方",
    ko: "훈련된 귀가 주는 것, 어떤 사람에게 맞는지, 어떻게 시작하는지",
    hu: "Mit ad neked a gyakorlott fül, kinek való, és hogyan kezdj hozzá"
  }),
  tag: text({
    "de": "Grundlagen & Motivation",
    "en": "Foundations & Motivation",
    "fr": "Bases & Motivation",
    "es": "Bases & motivación",
    "it": "Basi & motivazione",
    "nl": "Basis & motivatie",
    "da": "Grundlag og motivation",
    "no": "Grunnlag og motivasjon",
    "pl": "Podstawy i motywacja",
    "cs": "Základy a motivace",
    "tr": "Temeller & motivasyon",
    "uk": "Основи й мотивація",
    "ur": "بنیاد اور ترغیب",
    "ar": "الأساسيات والتحفيز",
    sv: "Grunder & motivation",
    el: "Βάσεις και κίνητρο",
    fi: "Perusteet ja motivaatio",
    pt: "Fundamentos e motivação",
    ja: "基礎とモチベーション",
    ko: "기초와 동기",
    hu: "Alapok és motiváció"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Warum Gehörbildung?</span>
        <h2>Die Brücke zwischen deinem Kopf und der Musik</h2>
        <p class="article-lead">
          Vielleicht kennst du das: Du hast eine Melodie im Kopf oder hörst einen Lieblingssong – doch am Instrument musst du erst lange herumprobieren, bis du die richtigen Töne findest. <strong>Gehörbildung</strong> trainiert genau diese Verbindung: Was dein Ohr wahrnimmt, verstehst du sofort als Muster, Spannung und Rhythmus.
        </p>

        <h3>Was bringt dir Gehörbildung ganz konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Melodien &amp; Songs schneller heraushören:</strong> Statt jeden Ton einzeln zu raten, erkennst du sofort Sprünge (<em>„Das ist eine Quinte aufwärts!“</em>) und typische Akkordfolgen (<em>„Das ist I–V–vi–IV!“</em>).</li>
          <li><strong>Freier spielen, improvisieren &amp; komponieren:</strong> Wer weiß, wie sich eine Subdominante, ein Leitton oder eine Synkope anfühlt, findet beim Jammen, Songwriting oder in der DAW zielsicher den nächsten passenden Klang.</li>
          <li><strong>Sauberer singen &amp; sicherer zusammenspielen:</strong> Dein Ohr merkt früher, ob ein Ton wirklich stimmt, wie zwei Stimmen zusammen verschmelzen und wo in einer Band der gemeinsame Puls liegt.</li>
          <li><strong>Noten und Akkordsymbole innerlich hören:</strong> Ein Akkordblatt oder eine Melodie bleibt kein stummer Text mehr – du hörst beim Lesen innerlich mit, was gleich passieren wird.</li>
        </ul>

        <h3>Für wen ist dieses Training geeignet?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Einsteiger &amp; Neugierige (ab ca. 8 Jahren)</h5>
            <p>Du brauchst weder jahrelangen Unterricht noch perfekte Notenkenntnisse. Du lernst spielerisch durch Hören, Vergleichen und Staunen – und baust von Anfang an echtes Klangverständnis auf.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalist:innen &amp; Sänger:innen</h5>
            <p>Ideal, wenn du Gitarre, Klavier, Blasinstrumente oder Gesang spielst, unabhängiger von Noten werden willst und harmonische Zusammenhänge im Band- oder Choralltag direkt spüren möchtest.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriter, Beatmaker &amp; Produzent:innen</h5>
            <p>In der DAW hilft geschultes Hören beim Erkennen von Kadenzen, Basslines, Grooves und Frequenz-Rollen von Kick, Snare und Percussion.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Fortgeschrittene &amp; Prüfungsvorbereitung</h5>
            <p>Mit Stufen bis zur Tritonussubstitution, allen chromatischen Intervallen und freien Tonartwechseln im Bereich Solfège trainierst du gezielt auch anspruchsvolles Material.</p>
          </div>
        </div>

        <h3>Der größte Mythos: Braucht man ein „absolutes Gehör“?</h3>
        <p>
          <strong>Nein!</strong> Ein absolutes Gehör (einen einzelnen Ton völlig ohne Vergleich mit Namen zu nennen) haben nur sehr wenige Menschen – und im musikalischen Alltag braucht man es kaum. Fast die gesamte Musik lebt vom <strong>relativen (funktionalen) Hören</strong>: Wie verhalten sich Töne und Akkorde <em>zueinander</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Sofort-Beweis: Dein Ohr erkennt Beziehungen automatisch</h4>
          <p>Egal ob in C-Dur oder in F-Dur: Sobald du einen Zusammenhang hörst, spürt dein Ohr die Spannung der Dominante (<strong>V</strong>) und das Heimkommen auf der Tonika (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Vollkadenz (I – IV – V7 – I) anhören</button>
        </div>

        <h3>So wirst du spürbar besser (Die 10-Minuten-Regel)</h3>
        <ul class="article-steps-list">
          <li><strong>Lieber oft kurz als selten lang:</strong> 5 bis 10 Minuten an vier Tagen pro Woche schlagen eine zweistündige Marathonsitzung am Sonntag deutlich.</li>
          <li><strong>Aktiv mitgehen:</strong> Summe den gesuchten Ton leise mit, klopfe den Puls mit dem Fuß oder vergleiche nach einem Irrtum <strong>Deine Wahl</strong> mit <strong>Gesucht</strong>.</li>
          <li><strong>Neugier statt Druck:</strong> Jeder Fehler trainiert dein Gehirn genauso wie ein Treffer – erst durch den direkten Vergleich lernt das Ohr feine Unterschiede.</li>
        </ul>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Why Ear Training?</span>
        <h2>The Bridge Between Your Imagination and Your Music</h2>
        <p class="article-lead">
          You’ve probably felt this before: you hear a catchy melody in your head or play a favorite track, yet at your instrument you fumble around searching for the right notes. <strong>Ear training</strong> wires those two worlds together so patterns, harmonic tension, and groove make instant sense by sound.
        </p>

        <h3>What Concrete Skills Does Ear Training Give You?</h3>
        <ul class="article-steps-list">
          <li><strong>Pick up melodies &amp; songs by ear faster:</strong> Instead of trial-and-error guessing every single note, you recognize leaps (<em>“That’s a Perfect 5th up!”</em>) and familiar progressions (<em>“That’s I–V–vi–IV!”</em>).</li>
          <li><strong>Play freer, improvise &amp; write songs:</strong> Once you recognize how a Subdominant, leading tone, or syncopation feels, jamming, songwriting, and DAW arranging flow straight from your ideas.</li>
          <li><strong>Better pitch &amp; tighter ensemble locking:</strong> You notice sooner whether you’re truly in tune, how two voices blend, and where the pocket sits inside a band.</li>
          <li><strong>Hear sheet music &amp; chord charts silently in your mind:</strong> Lead sheets stop being ink on paper — you hear what comes next before you ever play a key.</li>
        </ul>

        <h3>Who Benefits From This Training?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Beginners &amp; Curious Listeners (Ages 8+)</h5>
            <p>You don’t need years of formal lessons or fluent sight-reading. Learn through curious listening and direct comparison, building real musical intuition from day one.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalists &amp; Singers</h5>
            <p>Great if you play guitar, piano, winds, or sing and want to rely less on sheet music while tuning deeper into band and choir harmony.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriters, Beatmakers &amp; Producers</h5>
            <p>Sharpens DAW workflow for spotting chord loops, bass movement, drum grooves, and frequency balance across kick, snare, and percussion.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Advanced Musicians &amp; Exam Prep</h5>
            <p>Work up to tritone substitutions, all chromatic intervals, odd meters, surgical pink-noise EQ bands, and key changes in Solfège.</p>
          </div>
        </div>

        <h3>The Biggest Myth: Do You Need “Perfect Pitch”?</h3>
        <p>
          <strong>Not at all!</strong> Absolute/perfect pitch (naming an isolated note with zero context) is rare — and barely needed in everyday music-making. Almost all real music thrives on <strong>relative (functional) pitch</strong>: how pitches and chords behave <em>in relation to each other</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Instant Proof: Your Ear Already Hears Context</h4>
          <p>Whether in C Major or F Major, as soon as a key is set, your ear naturally feels the Dominant’s urge (<strong>V</strong>) and the relief of coming home to Tonic (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Hear Authentic Cadence (I – IV – V7 – I)</button>
        </div>

        <h3>How to Improve Steadily (The 10-Minute Habit)</h3>
        <ul class="article-steps-list">
          <li><strong>Short and frequent wins:</strong> 5 to 10 focused minutes four times a week beats one two-hour Sunday marathon every time.</li>
          <li><strong>Engage your body:</strong> Hum the target pitch softly, tap the pulse with your foot, and compare <strong>Your pick</strong> with <strong>Target</strong> after a miss.</li>
          <li><strong>Curiosity over pressure:</strong> Every wrong guess teaches just as much as a bullseye — side-by-side comparison is what rewires your ear.</li>
        </ul>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Pourquoi travailler l’oreille ?</span>
        <h2>Le pont entre ton imagination et ton instrument</h2>
        <p class="article-lead">
          Tu as sûrement déjà vécu cela : tu entends une mélodie entraînante dans ta tête ou écoutes un morceau préféré, mais devant ton instrument tu tâtonnes pour trouver les bonnes notes. La <strong>formation de l’oreille</strong> relie ces deux mondes pour que motifs, tensions harmoniques et groove deviennent immédiatement limpides à l’écoute.
        </p>

        <h3>Quelles compétences concrètes cela t’apporte-t-il ?</h3>
        <ul class="article-steps-list">
          <li><strong>Relever mélodies et morceaux plus vite :</strong> Au lieu de chercher chaque note au hasard, tu reconnais d’emblée les sauts (<em>« C’est une quinte juste montante ! »</em>) et les grilles familières (<em>« C’est un I–V–vi–IV ! »</em>).</li>
          <li><strong>Jouer plus librement, improviser et composer :</strong> Dès que tu sens l’effet d’une sous-dominante, d’une sensible ou d’une syncope, le jeu en groupe, la composition et l’arrangement en STAN coulent de source.</li>
          <li><strong>Meilleure justesse et mise en place collective :</strong> Tu sens plus tôt si ta voix ou ta corde est juste, comment deux timbres fusionnent et où se niche le « pocket » du groupe.</li>
          <li><strong>Entendre les partitions et grilles intérieurement :</strong> Une grille d’accords cesse d’être de l’encre sur papier — tu l’entends avant même de poser les doigts.</li>
        </ul>

        <h3>À qui profite cet entraînement ?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Débutants &amp; Curieux (dès 8 ans)</h5>
            <p>Pas besoin de solfège académique ni de longues études. Apprends par l’écoute curieuse et la comparaison directe en développant une vraie intuition musicale dès le premier jour.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentistes &amp; Chanteurs</h5>
            <p>Idéal pour gagner en autonomie sans partition à la guitare, au piano ou dans les vents, et affiner ton écoute harmonique en chœur ou en groupe.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Auteurs-compositeurs, Beatmakers &amp; Producteurs</h5>
            <p>Accélère ton travail en studio pour repérer boucles d’accords, lignes de basse, grooves de batterie et équilibres de fréquences dans le mix.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Musiciens avancés &amp; Examens</h5>
            <p>Progresse jusqu’aux substitutions tritoniques, aux 15 intervalles chromatiques, aux mesures asymétriques, à l’égalisation chirurgicale et aux modulations en solfège.</p>
          </div>
        </div>

        <h3>Le plus grand mythe : faut-il « l’oreille absolue » ?</h3>
        <p>
          <strong>Pas du tout !</strong> L’oreille absolue (nommer une note isolée sans aucun repère) est rare et guère indispensable au quotidien. Presque toute la musique vivante repose sur <strong>l’oreille relative (fonctionnelle)</strong> : la façon dont hauteurs et accords dialoguent <em>les uns par rapport aux autres</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Preuve immédiate : ton oreille entend déjà le contexte</h4>
          <p>En Do majeur comme en Fa majeur, dès qu’une tonalité est posée, tu ressens naturellement l’appel de la Dominante (<strong>V</strong>) et le soulagement du retour à la Tonique (<strong>I</strong>) :</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Écouter la cadence parfaite (I – IV – V7 – I)</button>
        </div>

        <h3>Progresser régulièrement (la routine des 10 minutes)</h3>
        <ul class="article-steps-list">
          <li><strong>Court et fréquent gagne toujours :</strong> 5 à 10 minutes attentives quatre fois par semaine valent bien mieux qu’un marathon de deux heures le dimanche.</li>
          <li><strong>Implique ton corps :</strong> Fredonne doucement la note cible, marque le temps au pied et compare <strong>Ton choix</strong> et <strong>Recherché</strong> après une erreur.</li>
          <li><strong>La curiosité avant la pression :</strong> Chaque erreur enseigne autant qu’une réussite — c’est précisément la comparaison côte à côte qui sculpte l’oreille.</li>
        </ul>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">¿Por qué trabajar el oído?</span>
        <h2>El puente entre tu imaginación y tu instrumento</h2>
        <p class="article-lead">
          Seguro que te ha pasado: oyes una melodía pegadiza en la cabeza o escuchas una canción favorita, pero ante tu instrumento vas a tientas buscando las notas correctas. La <strong>formación auditiva</strong> une esos dos mundos para que motivos, tensiones armónicas y groove se vuelvan claros al instante al escucharlos.
        </p>

        <h3>¿Qué habilidades concretas te aporta?</h3>
        <ul class="article-steps-list">
          <li><strong>Sacar melodías y canciones más rápido:</strong> En lugar de buscar cada nota al azar, reconoces enseguida los saltos (<em>«¡Es una quinta justa ascendente!»</em>) y las progresiones conocidas (<em>«¡Es un I–V–vi–IV!»</em>).</li>
          <li><strong>Tocar con más libertad, improvisar y componer:</strong> En cuanto sientes el efecto de una subdominante, una sensible o una síncopa, tocar en grupo, componer y arreglar en el DAW fluye solo.</li>
          <li><strong>Mejor afinación y empaste en conjunto:</strong> Notas antes si tu voz o tu cuerda está afinada, cómo se funden dos timbres y dónde está el «pocket» del grupo.</li>
          <li><strong>Oír por dentro partituras y progresiones:</strong> Una progresión de acordes deja de ser tinta sobre papel: la oyes antes incluso de poner los dedos.</li>
        </ul>

        <h3>¿A quién le sirve este entrenamiento?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Principiantes &amp; curiosos (desde 8 años)</h5>
            <p>No hace falta solfeo académico ni largos estudios. Aprende escuchando con curiosidad y comparando directamente, desarrollando una verdadera intuición musical desde el primer día.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentistas &amp; cantantes</h5>
            <p>Ideal para ganar autonomía sin partitura en la guitarra, el piano o los vientos, y para afinar tu escucha armónica en el coro o en el grupo.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Compositores, beatmakers &amp; productores</h5>
            <p>Acelera tu trabajo en el estudio para localizar bucles de acordes, líneas de bajo, grooves de batería y equilibrios de frecuencias en la mezcla.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Músicos avanzados &amp; exámenes</h5>
            <p>Progresa hasta las sustituciones tritonales, los 15 intervalos cromáticos, los compases asimétricos, la ecualización quirúrgica y las modulaciones en solfeo.</p>
          </div>
        </div>

        <h3>El gran mito: ¿hace falta «oído absoluto»?</h3>
        <p>
          <strong>¡Para nada!</strong> El oído absoluto (nombrar una nota aislada sin ninguna referencia) es raro y apenas imprescindible en el día a día. Casi toda la música viva se basa en el <strong>oído relativo (funcional)</strong>: la manera en que alturas y acordes dialogan <em>unos con otros</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prueba inmediata: tu oído ya percibe el contexto</h4>
          <p>Tanto en Do mayor como en Fa mayor, en cuanto se establece una tonalidad, sientes de forma natural la llamada de la dominante (<strong>V</strong>) y el alivio de volver a la tónica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Escuchar la cadencia perfecta (I – IV – V7 – I)</button>
        </div>

        <h3>Progresar con regularidad (la rutina de 10 minutos)</h3>
        <ul class="article-steps-list">
          <li><strong>Breve y frecuente siempre gana:</strong> De 5 a 10 minutos atentos cuatro veces por semana valen mucho más que un maratón de dos horas el domingo.</li>
          <li><strong>Implica a tu cuerpo:</strong> Tararea suavemente la nota objetivo, marca el pulso con el pie y compara <strong>Tu elección</strong> con <strong>Buscado</strong> tras un error.</li>
          <li><strong>Curiosidad antes que presión:</strong> Cada error enseña tanto como un acierto: justamente la comparación lado a lado es la que esculpe el oído.</li>
        </ul>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Perché allenare l’orecchio?</span>
        <h2>Il ponte tra la tua immaginazione e il tuo strumento</h2>
        <p class="article-lead">
          Ti sarà sicuramente capitato: senti in testa una melodia orecchiabile o ascolti una canzone che ami, ma davanti al tuo strumento vai a tentoni cercando le note giuste. L’<strong>allenamento dell’orecchio (ear training)</strong> unisce questi due mondi, rendendo motivi, tensioni armoniche e groove subito chiari all’ascolto.
        </p>

        <h3>Quali abilità concrete ti regala?</h3>
        <ul class="article-steps-list">
          <li><strong>Ricavare melodie e brani più velocemente:</strong> Anziché cercare ogni nota a caso, riconosci subito i salti (<em>«È una quinta giusta ascendente!»</em>) e le progressioni familiari (<em>«È un I–V–vi–IV!»</em>).</li>
          <li><strong>Suonare con più libertà, improvvisare e comporre:</strong> Appena senti l’effetto di una sottodominante, di una sensibile o di una sincope, suonare in gruppo, scrivere brani e arrangiare nella DAW scorre con naturalezza.</li>
          <li><strong>Intonazione migliore e intesa d’insieme:</strong> Ti accorgi prima se la tua voce o la tua corda è intonata, come si fondono due timbri e dov’è il «pocket» della band.</li>
          <li><strong>Sentire interiormente spartiti e progressioni:</strong> Una sequenza di accordi smette di essere inchiostro su carta: la ascolti dentro di te ancora prima di posare le dita.</li>
        </ul>

        <h3>A chi è utile questo allenamento?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Principianti &amp; curiosi (dagli 8 anni)</h5>
            <p>Non servono solfeggio accademico né lunghi studi. Impari ascoltando con curiosità e confrontando direttamente, sviluppando una vera intuizione musicale fin dal primo giorno.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Strumentisti &amp; cantanti</h5>
            <p>Ideale per conquistare autonomia senza spartito alla chitarra, al pianoforte o agli strumenti a fiato, e per affinare l’ascolto armonico nel coro o nella band.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Compositori, beatmaker &amp; producer</h5>
            <p>Velocizza il lavoro in studio per individuare giri di accordi, linee di basso, groove di batteria ed equilibri di frequenza nel mix.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Musicisti avanzati &amp; esami</h5>
            <p>Avanza fino alle sostituzioni di tritono, ai 15 intervalli cromatici, ai metri asimmetrici, all’equalizzazione chirurgica e alle modulazioni nel solfeggio.</p>
          </div>
        </div>

        <h3>Il grande mito: serve l’«orecchio assoluto»?</h3>
        <p>
          <strong>Assolutamente no!</strong> L’orecchio assoluto (nominare una nota isolata senza alcun riferimento) è raro e raramente indispensabile nella pratica quotidiana. Quasi tutta la musica viva si fonda sull’<strong>orecchio relativo (funzionale)</strong>: il modo in cui altezze e accordi dialogano <em>tra loro</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prova immediata: il tuo orecchio percepisce già il contesto</h4>
          <p>Che sia in Do maggiore o in Fa maggiore, appena si stabilisce una tonalità, avverti in modo naturale il richiamo della dominante (<strong>V</strong>) e il sollievo del ritorno alla tonica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Ascolta la cadenza autentica (I – IV – V7 – I)</button>
        </div>

        <h3>Migliorare con costanza (la routine da 10 minuti)</h3>
        <ul class="article-steps-list">
          <li><strong>Breve e frequente vince sempre:</strong> Dai 5 ai 10 minuti concentrati quattro volte a settimana valgono molto più di una maratona di due ore la domenica.</li>
          <li><strong>Coinvolgi il corpo:</strong> Canticchia piano la nota obiettivo, batti il tempo col piede e confronta <strong>La tua scelta</strong> con <strong>Cercato</strong> dopo un errore.</li>
          <li><strong>Curiosità prima della pressione:</strong> Ogni errore insegna quanto una risposta esatta: è proprio il confronto diretto fianco a fianco a scolpire l’orecchio.</li>
        </ul>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Waarom gehoortraining?</span>
        <h2>De brug tussen je verbeelding en je muziek</h2>
        <p class="article-lead">
          Je herkent het vast wel: je hebt een aanstekelijke melodie in je hoofd of luistert naar een favoriet nummer, maar op je instrument blijf je zoeken naar de juiste noten. <strong>Gehoortraining</strong> verbindt die twee werelden met elkaar, zodat patronen, harmonische spanning en groove op het gehoor meteen logisch voelen.
        </p>

        <h3>Wat levert gehoortraining je concreet op?</h3>
        <ul class="article-steps-list">
          <li><strong>Melodieën &amp; nummers sneller op het gehoor uitzoeken:</strong> In plaats van elke noot afzonderlijk te gokken, herken je meteen sprongen (<em>“Dat is een reine kwint omhoog!”</em>) en bekende akkoordenschema’s (<em>“Dat is I–V–vi–IV!”</em>).</li>
          <li><strong>Vrijer spelen, improviseren &amp; nummers schrijven:</strong> Zodra je herkent hoe een subdominant, leidtoon of syncope aanvoelt, vloeien jammen, songwriting en arrangeren in je DAW rechtstreeks voort uit je eigen ideeën.</li>
          <li><strong>Zuiverder zingen &amp; strakker samenspelen:</strong> Je hoort eerder of je echt zuiver zit, hoe twee stemmen samensmelten en waar de groove binnen een band precies ligt.</li>
          <li><strong>Bladmuziek &amp; akkoordenschema’s in gedachten horen:</strong> Een leadsheet is niet langer slechts inkt op papier — je hoort al wat er komt voordat je ook maar één toets aanslaat.</li>
        </ul>

        <h3>Voor wie is deze training geschikt?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Beginners &amp; nieuwsgierige luisteraars (vanaf ca. 8 jaar)</h5>
            <p>Je hebt geen jarenlange muziekles of vlotte notenkennis nodig. Je leert spelenderwijs door nieuwsgierig te luisteren en direct te vergelijken, en bouwt vanaf dag één echte muzikale intuïtie op.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalisten &amp; zangers</h5>
            <p>Ideaal als je gitaar, piano of een blaasinstrument speelt of zingt, minder afhankelijk wilt zijn van bladmuziek en dieper wilt aanvoelen hoe harmonie in een band of koor werkt.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriters, beatmakers &amp; producers</h5>
            <p>Verscherpt je workflow in de DAW voor het herkennen van akkoordloops, baslijnen, drumgrooves en de frequentiebalans tussen kick, snare en percussie.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Gevorderden &amp; examenvoorbereiding</h5>
            <p>Werk toe naar tritonussubstituties, alle chromatische intervallen, onregelmatige maatsoorten, nauwkeurige EQ-banden met roze ruis en toonsoortwisselingen in solfège.</p>
          </div>
        </div>

        <h3>De grootste mythe: heb je een “absoluut gehoor” nodig?</h3>
        <p>
          <strong>Zeker niet!</strong> Een absoluut gehoor (een losse noot zonder enige context kunnen benoemen) is zeldzaam — en in de dagelijkse muziekpraktijk nauwelijks nodig. Vrijwel alle muziek draait om <strong>relatief (functioneel) gehoor</strong>: hoe tonen en akkoorden zich <em>ten opzichte van elkaar</em> gedragen.
        </p>

        <div class="article-highlight-box">
          <h4>Direct bewijs: je oor hoort vanzelf samenhang</h4>
          <p>Of het nu in C-majeur of F-majeur is: zodra een toonsoort vaststaat, voelt je oor vanzelf de spanning van de dominant (<strong>V</strong>) en de ontspanning van het thuiskomen op de tonica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Beluister authentieke cadens (I – IV – V7 – I)</button>
        </div>

        <h3>Zo word je merkbaar beter (de 10-minutenregel)</h3>
        <ul class="article-steps-list">
          <li><strong>Kort en vaak werkt het best:</strong> 5 tot 10 geconcentreerde minuten vier keer per week wint het altijd van een zondagsmarathon van twee uur.</li>
          <li><strong>Doe actief mee:</strong> Neurie de gezochte toon zachtjes mee, tik de puls mee met je voet en vergelijk na een misser <strong>Jouw keuze</strong> met <strong>Gezocht</strong>.</li>
          <li><strong>Nieuwsgierigheid boven druk:</strong> Elke fout leert je net zoveel als een voltreffer — juist door direct te vergelijken traint je oor zich opnieuw.</li>
        </ul>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hvorfor hørelære?</span>
        <h2>Fra at høre en melodi til selv at spille den</h2>
        <p class="article-lead">
          Du kan nynne en melodi, men må lede efter tonerne på dit instrument. Kender du det? Med <strong>hørelære</strong> øver du dig i at genkende det, du hører. Du kan f.eks. lytte efter, hvor melodien tager et spring, og hvor rytmen gentager sig.
        </p>

        <h3>Hvad giver hørelære dig helt konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Spil melodier og sange efter gehør.</strong> Lyt efter et spring, du kender (<em>»Det er en ren kvint op!«</em>), eller en velkendt akkordfølge (<em>»Det er I–V–vi–IV!«</em>).</li>
          <li><strong>Improvisér og skriv musik.</strong> Når du kan høre, hvordan en ledetone søger mod grundtonen, kan du selv vælge, hvornår du vil lade den falde til ro. Prøv det i en melodi på dit instrument eller i dit musikprogram.</li>
          <li><strong>Syng rent og spil sammen.</strong> Lyt efter, hvordan din tone passer til de andre stemmer. Hold samtidig øje med, om du følger gruppens puls.</li>
          <li><strong>Hør musikken for dig, når du læser noder.</strong> Se på de første takter, og prøv at nynne melodien, før du spiller den. Brug også akkordsymbolerne til at forestille dig, hvor harmonien bevæger sig hen.</li>
        </ul>

        <h3>Hvem passer denne træning for?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Begyndere og nysgerrige (fra ca. 8 år)</h5>
            <p>Du behøver hverken årevis med spilletimer eller at kunne læse noder flydende. Du lærer legende let ved at lytte og sammenligne – og bygger ægte musikalsk forståelse fra første dag.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister og sangere</h5>
            <p>Spiller du guitar, klaver eller et blæseinstrument, eller synger du i kor? Når du genkender akkorderne på gehøret, kan du lettere følge med i musikken uden at kigge på noderne hele tiden.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Sangskrivere, beatmakere og producenter</h5>
            <p>I DAW-en hjælper et trent øre dig med at genkende kadencer, baslinjer, grooves og frekvensroller for stortromme, lilletromme og percussion.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Viderekomne og eksamensforberedelse</h5>
            <p>Med akkordtrin helt op til tritonussubstitution, alle kromatiske intervaller, skæve taktarter, præcise EQ-bånd med rosa støj og toneartskifter i solfège får du også krævende udfordringer.</p>
          </div>
        </div>

        <h3>Den største myten: Behøver man »absolut gehør«?</h3>
        <p>
          <strong>Nej!</strong> Absolut gehør (at navngiv en enkelt tone helt uden reference) er det meget få som har – og i musikalsk hverdag behøver man det knapt. Næsten all musik lever af <strong>relativt (funktionelt) gehør</strong>: Hvordan opfører toner og akkorder sig <em>i forhold til hinanden</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Umiddelbart bevis: Dit øre genkender sammenhænge automatisk</h4>
          <p>Enten det er i c-dur eller f-dur: Så snart du hører en musikalsk sammenhæng, kender øret spændingen i dominanten (<strong>V</strong>) og lettelsen ved at komme hjem til tonika (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Hør helslutning (I – IV – V7 – I)</button>
        </div>

        <h3>Sådan bliver du mærkbart bedre (10-minuttersreglen)</h3>
        <ul class="article-steps-list">
          <li><strong>Hellere ofte og kort end sjældent og længe:</strong> 5 til 10 fokuserede minutter fire dage i ugen slår altid én to timers maratonøvelse på søndag.</li>
          <li><strong>Vær aktivt med:</strong> Nyn tonen du leder efter stille for dig selv, tramp pulsen med foden, og sammenlign <strong>Dit valg</strong> med <strong>Facit</strong> efter en fejl.</li>
          <li><strong>Vær nysgerrig, når du rammer forkert.</strong> Lyt først til dit svar og så til den rigtige tone. Hvor er det, klangen ændrer sig?</li>
        </ul>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hvorfor hørelære?</span>
        <h2>Broen mellom hodet ditt og musikken</h2>
        <p class="article-lead">
          Kanskje kjenner du deg igjen: Du har en melodi i hodet eller hører en favorittlåt – men på instrumentet må du lete lenge før du treffer de riktige tonene. <strong>Hørelære</strong> trener opp akkurat denne forbindelsen: Det øret oppfatter, forstår du umiddelbart som mønstre, spenning og rytme.
        </p>

        <h3>Hva gir hørelære deg helt konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Plukke melodier og låter raskere på gehør:</strong> I stedet for å gjette én og én tone gjenkjenner du straks sprang (<em>«Det er en ren kvint opp!»</em>) og typiske akkordrekker (<em>«Det er I–V–vi–IV!»</em>).</li>
          <li><strong>Spille friere, improvisere og komponere:</strong> Når du vet hvordan en subdominant, en ledetone eller en synkope føles, finner du treffsikkert neste riktige klang når du jammer, skriver låter eller jobber i DAW-en.</li>
          <li><strong>Synge renere og spille tryggere sammen med andre:</strong> Øret ditt merker tidligere om en tone faktisk stemmer, hvordan to stemmer klinger sammen, og hvor den felles pulsen ligger i et band.</li>
          <li><strong>Høre noter og akkordskjemaer inni deg:</strong> Et noteark eller et akkordskjema er ikke lenger taus tekst – du hører i hodet hva som kommer før du slår an en eneste tone.</li>
        </ul>

        <h3>Hvem passer denne treningen for?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Nybegynnere og nysgjerrige (fra ca. 8 år)</h5>
            <p>Du trenger verken årevis med spilletimer eller å kunne lese noter flytende. Du lærer lekende lett gjennom å lytte og sammenligne – og bygger ekte musikalsk forståelse fra første dag.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister og sangere</h5>
            <p>Ideelt hvis du spiller gitar, piano, blåseinstrumenter eller synger, vil bli mindre avhengig av noter og kjenne harmoniske sammenhenger tydeligere i band eller kor.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Låtskrivere, beatmakere og produsenter</h5>
            <p>I DAW-en hjelper et trent øre deg med å gjenkjenne kadenser, basslinjer, grooves og frekvensroller for basstromme, skarptromme og perkusjon.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Viderekomne og eksamensforberedelse</h5>
            <p>Med akkordtrinn helt opp til tritonussubstitusjon, alle kromatiske intervaller, skjeve taktarter, presise EQ-bånd med rosa støy og toneartskifter i solfège får du også krevende utfordringer.</p>
          </div>
        </div>

        <h3>Den største myten: Trenger man «absolutt gehør»?</h3>
        <p>
          <strong>Nei!</strong> Absolutt gehør (å navngi en enkelt tone helt uten referanse) er det svært få som har – og i musikalsk hverdag trenger man det knapt. Nesten all musikk lever av <strong>relativt (funksjonelt) gehør</strong>: Hvordan oppfører toner og akkorder seg <em>i forhold til hverandre</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Umiddelbart bevis: Øret ditt gjenkjenner sammenhenger automatisk</h4>
          <p>Enten det er i C-dur eller F-dur: Så snart du hører en musikalsk sammenheng, kjenner øret spenningen i dominanten (<strong>V</strong>) og lettelsen ved å komme hjem til tonika (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Hør helkadens (I – IV – V7 – I)</button>
        </div>

        <h3>Slik blir du merkbart bedre (10-minuttersregelen)</h3>
        <ul class="article-steps-list">
          <li><strong>Hellere ofte og kort enn sjelden og lenge:</strong> 5 til 10 fokuserte minutter fire dager i uka slår alltid én to timers maratonøkt på søndag.</li>
          <li><strong>Vær aktivt med:</strong> Nynn tonen du leter etter stille for deg selv, tramp pulsen med foten, og sammenlign <strong>Ditt valg</strong> med <strong>Fasit</strong> etter en feil.</li>
          <li><strong>Nysgjerrighet fremfor press:</strong> Hver feil lærer hjernen din like mye som et treff – det er nettopp gjennom direkte sammenligning øret lærer fine nyanser.</li>
        </ul>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Po co trenować słuch?</span>
        <h2>Most między muzyką w głowie a instrumentem w dłoniach</h2>
        <p class="article-lead">
          Z pewnością znasz to uczucie: słyszysz w głowie melodię albo ulubiony utwór, lecz na instrumencie musisz po omacku szukać właściwych dźwięków. <strong>Kształcenie słuchu</strong> buduje most, dzięki któremu skoki, akordy i groove stają się natychmiast czytelne dla ucha.
        </p>

        <h3>Co dokładnie daje regularne ćwiczenie słuchu?</h3>
        <ul class="article-steps-list">
          <li><strong>Szybsze granie utworów i melodii ze słuchu:</strong> Zamiast szukać dźwięk po dźwięku, od razu rozpoznajesz skoki (<em>„O, to kwinta czysta w górę!”</em>) oraz znajome kadencje (<em>„To przecież I–V–vi–IV!”</em>).</li>
          <li><strong>Większa swoboda w improwizacji i komponowaniu:</strong> Gdy czujesz w uszach brzmienie subdominanty, dźwięku prowadzącego czy synkopy, dżemowanie, pisanie piosenek i praca w DAW idą prosto za Twoimi pomysłami.</li>
          <li><strong>Czystsza intonacja i lepsze zgranie w zespole:</strong> Natychmiast wychwytujesz czyste brzmienie w chórze lub zespole i dokładniej trzymasz wspólny puls.</li>
          <li><strong>Słyszenie nut oczami wyobraźni:</strong> Zapis nutowy i funkcje akordów przestają być suchymi znakami — słyszysz muzykę jeszcze zanim dotkniesz klawiszy.</li>
        </ul>

        <h3>Dla kogo jest taki trening?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Początkujący i ciekawi świata (od 8 lat)</h5>
            <p>Nie musisz znać biegle nut ani teorii z akademii muzycznej. Uczysz się przez uważne słuchanie i bezpośrednie porównywanie, budując muzyczną intuicję od pierwszego dnia.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentaliści i wokaliści</h5>
            <p>Idealne dla gitarzystów, pianistów, dęciaków i chórzystów, którzy chcą uniezależnić się od tabulatur i pewnie trzymać swoją partię.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriterzy, beatmakerzy i producenci</h5>
            <p>Wyostrza słuch w DAW do błyskawicznego rozpoznawania progresji akordów, linii basu, mikrotajmingu i balansu pasm w miksie.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Zaawansowani i przygotowujący się do egzaminów</h5>
            <p>Rozwijaj słuch na substytutach trytonowych, wszystkich interwałach chromatycznych, metrach nieregularnych, wąskich pasmach EQ i modulacjach.</p>
          </div>
        </div>

        <h3>Największy mit: czy trzeba mieć „słuch absolutny”?</h3>
        <p>
          <strong>Absolutnie nie!</strong> Słuch absolutny (nazwanie przypadkowego dźwięku bez żadnego odniesienia) to rzadkość niemal zbędna w praktyce. Cała muzyka opiera się na <strong>słuchu relatywnym (funkcyjnym)</strong> — czyli na tym, jak dźwięki i akordy oddziałują <em>względem siebie nawzajem</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Natychmiastowy dowód: Twoje ucho już słyszy kontekst</h4>
          <p>Niezależnie od tego, czy utwór jest w C-dur czy w F-dur, gdy tylko pojawi się centrum tonalne, od razu wyczuwasz napięcie dominanty (<strong>V</strong>) i ukojenie powrotu na tonikę (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Posłuchaj kadencji doskonałej (I – IV – V7 – I)</button>
        </div>

        <h3>Jak robić stałe postępy (zasada 10 minut)</h3>
        <ul class="article-steps-list">
          <li><strong>Krótko i systematycznie:</strong> 5–10 skupionych minut cztery razy w tygodniu daje wielokrotnie więcej niż dwugodzinny maraton raz w niedzielę.</li>
          <li><strong>Włącz głos i ciało:</strong> Podśpiewuj po cichu szukany dźwięk, wystukuj puls stopą i po każdym błędzie porównaj <strong>Twój wybór</strong> z <strong>Szukane</strong>.</li>
          <li><strong>Ciekawość zamiast presji:</strong> Pomyłka uczy ucho równie mocno jak trafienie — to porównanie dwóch dźwięków obok siebie kalibruje percepcję.</li>
        </ul>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Proč trénovat sluch?</span>
        <h2>Most mezi tvou hlavou a hudbou</h2>
        <p class="article-lead">
          Možná to znáš: máš v hlavě melodii nebo posloucháš oblíbenou píseň – ale na nástroji pak dlouho zkoušíš, než najdeš správné tóny. <strong>Sluchová výchova</strong> trénuje přesně toto spojení: co zachytí tvé ucho, hned chápeš jako vzorec, napětí a rytmus.
        </p>

        <h3>Co ti trénink sluchu konkrétně přinese?</h3>
        <ul class="article-steps-list">
          <li><strong>Rychleji odposloucháš melodie a písně:</strong> Místo hádání jednotlivých tónů hned poznáš skoky (<em>„To je kvinta nahoru!“</em>) a typické akordové postupy (<em>„To je I–V–vi–IV!“</em>).</li>
          <li><strong>Volnější hra, improvizace a skládání:</strong> Kdo ví, jaký pocit vyvolá subdominanta, citlivý tón nebo synkopa, najde při jamování, psaní písní nebo v DAW s jistotou další zvuk, který sedí.</li>
          <li><strong>Čistší zpěv a jistější souhra:</strong> Tvé ucho dřív pozná, jestli tón opravdu ladí, jak dva hlasy splývají a kde má kapela společný puls.</li>
          <li><strong>Vnitřně slyšet noty a akordové značky:</strong> Akordový zápis nebo melodie už nejsou němý text – při čtení v duchu slyšíš, co přijde.</li>
        </ul>

        <h3>Pro koho se tento trénink hodí?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pro začátek a pro zvědavé uši (asi od 8 let)</h5>
            <p>Nepotřebuješ roky výuky ani dokonalou znalost not. Učíš se hravě poslechem, porovnáváním a objevováním – a od začátku si buduješ skutečné porozumění zvuku.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pro hru na nástroj a zpěv</h5>
            <p>Ideální, když hraješ na kytaru, klavír nebo dechový nástroj, nebo zpíváš, chceš méně záviset na notách a harmonické souvislosti vnímat přímo v kapele nebo ve sboru.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Pro psaní písní, beaty a produkci</h5>
            <p>V DAW pomáhá trénovaný sluch rozpoznat kadence, basové linky, groovy a frekvenční role kopáku, malého bubnu a perkusí.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Pro pokročilé a přípravu na zkoušky</h5>
            <p>Úrovně až po tritónovou substituci, všechny chromatické intervaly a volné změny tóniny v solmizaci ti dají cílený trénink i na náročné látce.</p>
          </div>
        </div>

        <h3>Největší mýtus: Je potřeba „absolutní sluch“?</h3>
        <p>
          <strong>Ne!</strong> Absolutní sluch (pojmenovat jediný tón úplně bez srovnání) má jen velmi málo lidí – a v hudební praxi ho skoro nepotřebuješ. Téměř celá hudba stojí na <strong>relativním (funkčním) sluchu</strong>: Jaký vztah mají tóny a akordy <em>k sobě navzájem</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Důkaz na místě: tvůj sluch poznává vztahy automaticky</h4>
          <p>Ať v C dur, nebo v F dur: jakmile slyšíš souvislost, cítí tvé ucho napětí dominanty (<strong>V</strong>) a návrat domů na tóniku (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Poslechnout celou kadenci (I – IV – V7 – I)</button>
        </div>

        <h3>Jak se znatelně zlepšíš (pravidlo 10 minut)</h3>
        <ul class="article-steps-list">
          <li><strong>Raději často a krátce než zřídka a dlouho:</strong> 5 až 10 minut čtyři dny v týdnu jasně porazí dvouhodinový nedělní maraton.</li>
          <li><strong>Zapoj se aktivně:</strong> Hledaný tón si potichu broukej, vyťukávej puls nohou nebo po omylu porovnej <strong>Tvoji volbu</strong> s tím, co se <strong>hledá</strong>.</li>
          <li><strong>Zvědavost místo tlaku:</strong> Každá chyba trénuje tvůj mozek stejně jako správná odpověď – jemné rozdíly se ucho naučí teprve přímým srovnáním.</li>
        </ul>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Neden kulak eğitimi?</span>
        <h2>Hayal gücünle çalgın arasındaki köprü</h2>
        <p class="article-lead">
          Başına mutlaka gelmiştir: zihninde harika bir melodi dönüyor ya da sevdiğin bir şarkıyı dinliyorsun, ama çalgının başına geçince doğru notaları deneme yanılmayla arıyorsun. <strong>Kulak eğitimi (işitme eğitimi)</strong> bu iki dünyayı birleştirir; motifleri, armonik gerilimleri ve ritmik yapıları duyduğun anda berraklaştırır.
        </p>

        <h3>Sana hangi somut becerileri kazandırır?</h3>
        <ul class="article-steps-list">
          <li><strong>Melodileri ve şarkıları daha hızlı çıkarmak:</strong> Her notayı rastgele aramak yerine atlayışları anında tanırsın (<em>«Bu çıkıcı bir tam beşli!»</em>) ve tanıdık yürüyüşleri hemen yakalarsın (<em>«Bu I–V–vi–IV!»</em>).</li>
          <li><strong>Daha özgür çalmak, doğaçlama yapmak ve bestelemek:</strong> Bir subdominantın, yeden sesin ya da senkopun etkisini duyduğun anda grupla çalmak, şarkı yazmak ve DAW'da düzenleme yapmak kendiliğinden akar.</li>
          <li><strong>Daha iyi entonasyon ve birlikte çalma uyumu:</strong> Sesinin ya da telinin tam tınıda olup olmadığını, iki tınının nasıl kaynaştığını ve grubun «groove» merkezini çok daha erken fark edersin.</li>
          <li><strong>Notaları ve akor yürüyüşlerini içinden duymak:</strong> Bir akor dizisi artık kâğıttaki mürekkepten ibaret kalmaz; parmaklarını koymadan önce onu zihninde duyarsın.</li>
        </ul>

        <h3>Bu çalışma kimler için faydalıdır?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Yeni başlayanlar &amp; meraklılar (8 yaşından itibaren)</h5>
            <p>Akademik solfej ya da uzun yıllar eğitim gerekmez. Merakla dinleyip doğrudan karşılaştırarak öğrenir, ilk günden gerçek bir müzik sezgisi geliştirirsin.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Çalgıcılar &amp; şarkıcılar</h5>
            <p>Gitar, piyano ya da üflemeli çalgılarda notaya bağımlı kalmadan özgürleşmek, koroda veya grupta armonik duyuşu keskinleştirmek için idealdir.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Besteciler, beatmaker'lar &amp; prodüktörler</h5>
            <p>Stüdyoda akor yürüyüşlerini, bas çizgilerini, davul groove'larını ve miksteki frekans dengelerini yakalamayı ciddi biçimde hızlandırır.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>İleri düzey müzisyenler &amp; sınavlar</h5>
            <p>Triton ikameleri, 15 kromatik aralık, aksak ölçüler, hassas EQ farkları ve solfejde modülasyonlara kadar ilerleyebilirsin.</p>
          </div>
        </div>

        <h3>Büyük efsane: «Mutlak kulak» şart mı?</h3>
        <p>
          <strong>Kesinlikle hayır!</strong> Mutlak kulak (hiçbir referans olmadan tek bir notanın adını söylemek) nadirdir ve günlük müzik pratiğinde nadiren gerekir. Canlı müziğin neredeyse tamamı <strong>göreceli (işlevsel) kulağa</strong> dayanır: seslerin ve akorların <em>birbirleriyle</em> nasıl ilişki kurduğuna.
        </p>

        <div class="article-highlight-box">
          <h4>Hemen dene: Kulağın bağlamı zaten hissediyor</h4>
          <p>İster Do majör ister Fa majör olsun, bir tonalite kurulduğu anda dominantın (<strong>V</strong>) çekimini ve toniğe (<strong>I</strong>) dönmenin verdiği rahatlamayı doğal olarak hissedersin:</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Tam kadansı dinle (I – IV – V7 – I)</button>
        </div>

        <h3>Düzenli ilerlemek (10 dakikalık rutin)</h3>
        <ul class="article-steps-list">
          <li><strong>Kısa ve sık çalışma her zaman kazanır:</strong> Haftada dört kez odaklanarak yapılan 5–10 dakika, pazar günü yapılan iki saatlik maratondan çok daha etkilidir.</li>
          <li><strong>Bedenini dahil et:</strong> Hedef notayı hafifçe mırıldan, ayağınla vuruşu tut ve bir hatadan sonra <strong>Senin seçimin</strong> ile <strong>Aranan</strong> düğmelerini karşılaştır.</li>
          <li><strong>Baskı yerine merak:</strong> Her hata en az doğru cevap kadar öğreticidir; kulağı şekillendiren şey iki sesi yan yana doğrudan karşılaştırmaktır.</li>
        </ul>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Навіщо розвивати слух?</span>
        <h2>Міст між уявою в голові та реальною музикою</h2>
        <p class="article-lead">
          Тобі напевно знайоме це відчуття: у голові крутиться мелодія або грає улюблена пісня, а на інструменті доводиться навпомацки шукати правильні ноти. <strong>Розвиток слуху</strong> з’єднує обидва світи так, що гармонія, стрибки й ґрув стають миттєво зрозумілими на слух.
        </p>

        <h3>Що саме дають заняття слухом?</h3>
        <ul class="article-steps-list">
          <li><strong>Швидше підбирати мелодії та пісні на слух:</strong> Замість гадання нота за нотою ти одразу впізнаєш стрибки (<em>«Оце ж чиста квінта вгору!»</em>) та знайомі звороти (<em>«Та це I–V–vi–IV!»</em>).</li>
          <li><strong>Вільніше грати, імпровізувати й писати музику:</strong> Коли знаєш на дотик, як звучать субдомінанта, ввідний тон чи синкопа, джеми, сонграйтинг і робота в DAW ідуть просто за твоїми ідеями.</li>
          <li><strong>Чистіша інтонація та точніша гра в ансамблі:</strong> Ти швидше помічаєш, чи точно звучить унісон або інтервал, як зливаються голоси й де тримається ґрув у гурті.</li>
          <li><strong>Чути ноти й акорди у думках без інструмента:</strong> Цифровки й партитури перестають бути просто чорнилом на папері — ти чуєш розвиток музики ще до натискання клавіші.</li>
        </ul>

        <h3>Кому підходять такі тренування?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Початківцям і допитливим слухачам (від 8 років)</h5>
            <p>Не потрібні роки академічного сольфеджіо чи швидке читання з листа. Ти навчаєшся через уважне слухання й пряме порівняння, будуючи живу музичну інтуїцію з першого дня.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Інструменталістам і вокалістам</h5>
            <p>Ідеально, якщо ти граєш на гітарі, фортепіано, духових чи співаєш і хочеш менше залежати від табулатур і нот та впевненіше тримати партію в хорі й гурті.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Сонграйтерам, бітмейкерам і продюсерам</h5>
            <p>Загострює слух у DAW для швидкого розпізнавання акордових петель, басового руху, ударного ґруву й частотного балансу між бочкою, малим і перкусією.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Просунутим музикантам і підготовці до іспитів</h5>
            <p>Просувайся до тритонових замін, усіх хроматичних інтервалів, складних розмірів, точних смуг еквалайзера на рожевому шумі й модуляцій у сольфеджіо.</p>
          </div>
        </div>

        <h3>Найбільший міф: чи потрібен «абсолютний слух»?</h3>
        <p>
          <strong>Зовсім ні!</strong> Абсолютний слух (уміння назвати випадковий звук без опори) — велика рідкість і майже не потрібен у повсякденній музиці. Майже вся жива музика тримається на <strong>відносному (функціональному) слусі</strong> — на тому, як звуки й акорди поводяться <em>у зв’язку одне з одним</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Миттєвий доказ: твоє вухо вже чує контекст</h4>
          <p>Незалежно від того, до мажор це чи фа мажор, щойно задано тональність, слух природно відчуває напругу домінанти (<strong>V</strong>) і полегшення повернення в тоніку (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Послухати автентичний каданс (I – IV – V7 – I)</button>
        </div>

        <h3>Як стабільно прогресувати (правило 10 хвилин)</h3>
        <ul class="article-steps-list">
          <li><strong>Коротко й регулярно:</strong> 5–10 зосереджених хвилин 4 рази на тиждень приносять набагато більше користі, ніж двогодинний недільний марафон.</li>
          <li><strong>Підключай голос і тіло:</strong> Тихо підспівуй цільовий тон, відстукуй пульс ногою й після помилки порівнюй <strong>Твій вибір</strong> і <strong>Шукане</strong>.</li>
          <li><strong>Цікавість важливіша за тиск:</strong> Кожна помилка тренує слух не гірше за влучне вгадування — саме порівняння поруч переналаштовує сприйняття.</li>
        </ul>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">کان کی تربیت کیوں؟</span>
        <h2>آپ کے تخیل اور آپ کی موسیقی کے درمیان پل</h2>
        <p class="article-lead">
          آپ نے یہ ضرور محسوس کیا ہوگا: دماغ میں ایک خوبصورت دھن گونجتی ہے یا آپ کوئی پسندیدہ گانا سن رہے ہیں، مگر ساز پر صحیح سُر ڈھونڈنے میں الجھن ہوتی ہے۔ <strong>کان کی تربیت</strong> ان دونوں دنیاؤں کو جوڑ دیتی ہے تاکہ نمونے، ہارمونی اور تال آواز سنتے ہی سمجھ آ جائیں۔
        </p>

        <h3>کان کی تربیت آپ کو کون سی عملی صلاحیتیں دیتی ہے؟</h3>
        <ul class="article-steps-list">
          <li><strong>گانے اور دھنیں تیزی سے کان سے نکالنا:</strong> اندھا دھند ہر نوٹ ڈھونڈنے کے بجائے آپ فوراً چھلانگ پہچان لیتے ہیں (<em>«یہ اوپر پرفیکٹ ففتھ ہے!»</em>) اور جانے پہچانے سلسلے (<em>«یہ I–V–vi–IV ہے!»</em>)۔</li>
          <li><strong>آزادانہ بجانا، امپرووائزیشن اور کمپوزنگ:</strong> جب آپ سب ڈومیننٹ، لیڈنگ ٹون یا سنکوپیشن کا مزاج محسوس کر لیتے ہیں تو جیم سیشن اور دھن سازی خود بخود بہنے لگتی ہے۔</li>
          <li><strong>بہتر سُر (Intonation) اور بینڈ/کورس ہم آہنگی:</strong> آپ فوری جان لیتے ہیں کہ کب سُر عین مل رہا ہے، دو آوازیں کیسے جڑتی ہیں اور بینڈ میں گروو کہاں بیٹھتا ہے۔</li>
          <li><strong>کاغذ کی تحریر کو ذہن میں سننا:</strong> نوٹس محض سیاہی نہیں رہتے — آپ کنجی دبانے سے پہلے ہی اگلی آواز اندر سن لیتے ہیں۔</li>
        </ul>

        <h3>اس تربیت سے کون فائدہ اٹھاتا ہے؟</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ابتدائی اور متجسس سامعین (8+ سال)</h5>
            <p>اس کے لیے برسوں کی باقاعدہ کلاس یا رواں نوٹ پڑھنے کی شرط نہیں۔ تجسس کے ساتھ سن کر اور موازنہ کر کے پہلے ہی دن سے موسیقی کا حقیقی فہم بنتا ہے۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>سازندے اور گلوکار</h5>
            <p>گٹار، پیانو، ہارمونیم، بانسری بجانے والوں یا گلوکاروں کے لیے شاندار جو صرف کاغذ پر انحصار کم کر کے بینڈ اور راگ داری کو گہرائی سے محسوس کرنا چاہتے ہیں۔</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>نغمہ نگار، بیٹ میکرز اور پروڈیوسرز</h5>
            <p>DAW میں کورڈ لوپس، باس لائن، ڈرم گرووز اور کِک/اسنیئر کے فریکوئنسی توازن کو پہچاننے کی رفتار کئی گنا بڑھا دیتا ہے۔</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>ماہر موسیقار اور امتحان کی تیاری</h5>
            <p>ٹرائی ٹون متبادل، تمام کرومیٹک انٹرولز، طاق تال، باریک پنک نوائز EQ بینڈز اور سولفیج میں بدلتی کلیدوں تک مشق کریں۔</p>
          </div>
        </div>

        <h3>سب سے بڑا بھرم: کیا «Perfect Pitch» ضروری ہے؟</h3>
        <p>
          <strong>بالکل نہیں!</strong> بغیر کسی حوالے کے اکیلے نوٹ کا نام بتا دینا (Absolute/Perfect Pitch) نایاب ہے اور عملی موسیقی میں شاذ ہی درکار ہوتا ہے۔ تمام حقیقی موسیقی <strong>نسبتی سماعت (Relative Pitch)</strong> پر چلتی ہے: یعنی سُر اور کورڈز <em>ایک دوسرے کے مقابلے میں</em> کیسا رشتہ رکھتے ہیں۔
        </p>

        <div class="article-highlight-box">
          <h4>فوری ثبوت: آپ کا کان پہلے سے سیاق سمجھتا ہے</h4>
          <p>چاہے کلید C میجر ہو یا F میجر، جیسے ہی کلید قائم ہوتی ہے، آپ کا کان خود بخود ڈومیننٹ (<strong>V</strong>) کی تڑپ اور ٹانک (<strong>I</strong>) پر گھر لوٹنے کا سکون محسوس کر لیتا ہے:</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ مستند کیڈنس سنیں (I – IV – V7 – I)</button>
        </div>

        <h3>مستقل بہتری کا طریقہ (10 منٹ کی عادت)</h3>
        <ul class="article-steps-list">
          <li><strong>مختصر اور باقاعدہ مشق بہتر ہے:</strong> ہفتے میں چار بار 5 سے 10 منٹ کی توجہ اتوار کی دو گھنٹے کی تھکا دینے والی مشق سے کہیں بہتر ہے۔</li>
          <li><strong>جسم کو شامل کریں:</strong> مطلوبہ سُر ہلکے سے گنگنائیں، پاؤں سے نبض تھپتھپائیں اور غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> کا موازنہ کریں۔</li>
          <li><strong>دباؤ کے بجائے تجسس:</strong> ہر غلط اندازہ اتنا ہی سکھاتا ہے جتنا صحیح جواب — آمنے سامنے موازنہ ہی کان کے عصبی راستے بناتا ہے۔</li>
        </ul>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">لماذا تدريب الأذن؟</span>
        <h2>الجسر بين خيالك وموسيقاك</h2>
        <p class="article-lead">
          لا بد أنك مررت بهذا الشعور من قبل: تسمع لحناً جميلاً في رأسك أو تشغّل أغنية مفضلة، لكن حين تمسك بآلتك الموسيقية تتلمّس طريقك بحثاً عن النغمات الصحيحة. <strong>تدريب الأذن</strong> يربط بين هذين العالمين حتى تصبح الأنماط والتوتر الهارموني والإيقاع مفهومة فوراً بمجرد السماع.
        </p>

        <h3>ما المهارات العملية التي يمنحك إياها تدريب الأذن؟</h3>
        <ul class="article-steps-list">
          <li><strong>التقاط الألحان والأغاني بالسماع أسرع:</strong> بدلاً من التخمين بالتجربة والخطأ لكل نغمة على حدة، تتعرّف فوراً إلى القفزات (<em>«هذه خامسة تامة صاعدة!»</em>) والتتابعات المألوفة (<em>«هذا تتابع I–V–vi–IV!»</em>).</li>
          <li><strong>العزف بحرية أكبر، الارتجال والتأليف:</strong> ما إن تشعر بطبيعة تحت المسيطرة أو النغمة الحساسة أو السنكوب، حتى ينساب العزف الجماعي وتأليف الأغاني والتوزيع في برامج الإنتاج (DAW) مباشرةً من أفكارك.</li>
          <li><strong>ضبط أدق للطبقة وتناغم أعمق في العزف الجماعي:</strong> تلاحظ أسرع ما إذا كنت على الطبقة الصحيحة تماماً، وكيف يندمج صوتان معاً، وأين يستقر الإيقاع داخل الفرقة.</li>
          <li><strong>سماع النوتة وجداول التآلفات بصمت في ذهنك:</strong> لم تعد الأوراق الموسيقية مجرد حبر على ورق — بل تسمع ما سيأتي تالياً قبل أن تلمس أي مفتاح.</li>
        </ul>

        <h3>من يستفيد من هذا التدريب؟</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>المبتدئون والمستمعون الفضوليون (من عمر 8 سنوات فأكثر)</h5>
            <p>لست بحاجة إلى سنوات من الدروس الأكاديمية أو إتقان قراءة النوتة. تعلّم عبر الاستماع الفضولي والمقارنة المباشرة، وابنِ حدساً موسيقياً حقيقياً منذ اليوم الأول.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>العازفون والمغنّون</h5>
            <p>مثالي إذا كنت تعزف الجيتار أو البيانو أو آلات النفخ أو تغنّي، وتريد الاعتماد بدرجة أقل على النوتة مع اندماج أعمق في هارمونية الفرقة أو الجوقة.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>مؤلفو الأغاني وصنّاع الإيقاعات والمنتجون</h5>
            <p>يشحذ سير العمل في الـ DAW لاكتشاف دورات التآلفات وحركة الباس وإيقاعات الطبول وتوازن الترددات بين الكيك والسنير والإيقاعات.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>الموسيقيون المتقدمون والاستعداد للاختبارات</h5>
            <p>تدرّب وصولاً إلى استبدال الترايتون، وجميع المسافات الكروماتية، والأوزان الفردية، ونطاقات EQ الدقيقة بالضوضاء الوردية، وتغييرات السلم في الصولفيج.</p>
          </div>
        </div>

        <h3>أكبر خرافة: هل تحتاج إلى «الأذن المطلقة»؟</h3>
        <p>
          <strong>إطلاقاً!</strong> الأذن المطلقة (تسمية نغمة منفردة بلا أي سياق) نادرة — ونادراً ما نحتاجها في الممارسة الموسيقية اليومية. كل الموسيقى الحقيقية تقريباً تقوم على <strong>الأذن النسبية (الوظيفية)</strong>: كيف تتصرف النغمات والتآلفات <em>بالنسبة إلى بعضها البعض</em>.
        </p>

        <div class="article-highlight-box">
          <h4>دليل فوري: أذنك تسمع السياق بالفعل</h4>
          <p>سواء في دو الكبير أو فا الكبير، ما إن يتحدد السلم حتى تشعر أذنك تلقائياً باندفاع الدرجة المسيطرة (<strong>V</strong>) وراحة العودة إلى درجة القرار (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ استمع للقفلة الأصيلة (I – IV – V7 – I)</button>
        </div>

        <h3>كيف تتطور بثبات (عادة الدقائق العشر)</h3>
        <ul class="article-steps-list">
          <li><strong>القصير والمتكرر ينتصر دائماً:</strong> 5 إلى 10 دقائق مركّزة أربع مرات أسبوعياً تتفوق دائماً على جلسة ماراثونية من ساعتين مرة واحدة في الأسبوع.</li>
          <li><strong>أشرِك جسدك:</strong> دندن النغمة المستهدفة بصوت خافت، وانقر النبضة بقدمك، وقارن <strong>اختيارك</strong> مع <strong>المطلوب</strong> بعد كل خطأ.</li>
          <li><strong>الفضول أهم من الضغط:</strong> كل إجابة خاطئة تعلّمك بقدر الإجابة الصحيحة تماماً — فالمقارنة جنباً إلى جنب هي ما يعيد تشكيل أذنك.</li>
        </ul>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Varför träna gehöret?</span>
        <h2>Bron mellan ditt huvud och musiken</h2>
        <p class="article-lead">
          Du kanske känner igen det: du har en melodi i huvudet eller hör en favoritlåt, men på instrumentet måste du leta länge innan du hittar rätt toner. <strong>Gehörsträning</strong> tränar just den kopplingen: det örat uppfattar förstår du direkt som mönster, spänning och rytm.
        </p>

        <h3>Vad får du konkret ut av gehörsträning?</h3>
        <ul class="article-steps-list">
          <li><strong>Plocka ut melodier &amp; låtar snabbare:</strong> I stället för att gissa varje ton känner du direkt igen språng (<em>”Det där är en kvint uppåt!”</em>) och typiska ackordföljder (<em>”Det där är I–V–vi–IV!”</em>).</li>
          <li><strong>Spela, improvisera &amp; komponera friare:</strong> När du vet hur en subdominant, en ledton eller en synkop känns hittar du säkert nästa klang som passar, när du jammar, skriver låtar eller sitter i din DAW.</li>
          <li><strong>Sjung renare &amp; spela säkrare ihop:</strong> Örat märker tidigare om en ton verkligen stämmer, hur två stämmor smälter ihop och var bandets gemensamma puls ligger.</li>
          <li><strong>Hör noter och ackordsymboler inom dig:</strong> Ett ackordblad eller en melodi är inte längre stum text. När du läser hör du inom dig vad som kommer.</li>
        </ul>

        <h3>Vem passar träningen för?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Nybörjare &amp; nyfikna (från ungefär 8 år)</h5>
            <p>Du behöver varken många års lektioner eller perfekta notkunskaper. Du lär dig lekfullt genom att lyssna, jämföra och förundras, och bygger upp en riktig förståelse för klang från början.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister &amp; sångare</h5>
            <p>Perfekt om du spelar gitarr, piano eller blåsinstrument eller sjunger, vill bli mindre beroende av noter och vill känna harmoniska samband direkt i bandet eller kören.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Låtskrivare, beatmakare &amp; producenter</h5>
            <p>I din DAW hjälper ett tränat gehör dig att känna igen kadenser, basgångar, grooves och vilka frekvenser som bastrumma, virvel och slagverk tar.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Avancerade &amp; provförberedelse</h5>
            <p>Med nivåer ända till tritonussubstitution, alla kromatiska intervall och fria tonartsbyten i solfègemodulen tränar du även krävande material målmedvetet.</p>
          </div>
        </div>

        <h3>Den största myten: måste man ha ”absolut gehör”?</h3>
        <p>
          <strong>Nej!</strong> Absolut gehör (att namnge en enskild ton helt utan jämförelse) har bara väldigt få människor, och i musikens vardag behövs det knappt. Nästan all musik lever av <strong>relativt (funktionellt) hörande</strong>: hur förhåller sig toner och ackord <em>till varandra</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Direkt bevis: örat hör samband automatiskt</h4>
          <p>Oavsett om det är C-dur eller F-dur: så fort du hör ett sammanhang känner örat spänningen i dominanten (<strong>V</strong>) och hemkomsten på tonikan (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Lyssna på helkadensen (I – IV – V7 – I)</button>
        </div>

        <h3>Så blir du märkbart bättre (tiominutersregeln)</h3>
        <ul class="article-steps-list">
          <li><strong>Hellre kort och ofta än länge och sällan:</strong> 5 till 10 minuter fyra dagar i veckan slår ett två timmar långt maratonpass på söndagen med råge.</li>
          <li><strong>Var aktiv:</strong> Nynna tyst den ton du söker, stampa pulsen med foten eller jämför <strong>Ditt val</strong> med <strong>Rätt svar</strong> när det blev fel.</li>
          <li><strong>Nyfikenhet i stället för press:</strong> Varje fel tränar hjärnan lika mycket som en träff. Det är först genom direkt jämförelse som örat lär sig fina skillnader.</li>
        </ul>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Γιατί εξάσκηση της ακοής;</span>
        <h2>Η γέφυρα ανάμεσα στη φαντασία σου και τη μουσική σου</h2>
        <p class="article-lead">
          Μάλλον το έχεις νιώσει κι εσύ: ακούς στο μυαλό σου μια ωραία μελωδία ή βάζεις ένα αγαπημένο κομμάτι, αλλά στο όργανο ψάχνεις στα τυφλά τις σωστές νότες. Η <strong>εξάσκηση της ακοής</strong> ενώνει αυτούς τους δύο κόσμους, ώστε μοτίβα, αρμονική ένταση και γκρουβ να βγάζουν αμέσως νόημα με το αυτί.
        </p>

        <h3>Τι σου δίνει στην πράξη η εξάσκηση της ακοής;</h3>
        <ul class="article-steps-list">
          <li><strong>Πιάνεις πιο γρήγορα μελωδίες και τραγούδια με το αυτί:</strong> Αντί να μαντεύεις κάθε νότα, αναγνωρίζεις πηδήματα (<em>«Αυτή είναι καθαρή πέμπτη προς τα πάνω!»</em>) και γνωστές διαδοχές (<em>«Αυτό είναι I–V–vi–IV!»</em>).</li>
          <li><strong>Παίζεις πιο ελεύθερα, αυτοσχεδιάζεις και γράφεις τραγούδια:</strong> Όταν ξέρεις πώς νιώθει μια υποδεσπόζουσα, ένας προσαγωγέας ή μια συγκοπή, το τζαμάρισμα, η τραγουδοποιία και η ενορχήστρωση στο DAW βγαίνουν κατευθείαν από τις ιδέες σου.</li>
          <li><strong>Καλύτερη τονική ακρίβεια και πιο δεμένο παίξιμο:</strong> Καταλαβαίνεις νωρίτερα αν είσαι πραγματικά στον τόνο, πώς δένουν δύο φωνές και πού βρίσκεται το pocket στην μπάντα.</li>
          <li><strong>Ακούς νότες και συγχορδίες σιωπηλά στο μυαλό σου:</strong> Τα lead sheets παύουν να είναι μελάνι στο χαρτί. Ακούς τι έρχεται πριν πατήσεις ένα πλήκτρο.</li>
        </ul>

        <h3>Για ποιους είναι αυτή η εξάσκηση;</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Για αρχή και περιέργεια (από 8 ετών)</h5>
            <p>Δεν χρειάζονται χρόνια μαθημάτων ούτε άνετη ανάγνωση νοτών. Μαθαίνεις με περίεργη ακρόαση και άμεση σύγκριση και χτίζεις από την πρώτη μέρα αληθινή μουσική διαίσθηση.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Για όσους παίζουν ή τραγουδούν</h5>
            <p>Ιδανικό αν παίζεις κιθάρα, πιάνο ή πνευστά ή αν τραγουδάς και θέλεις να στηρίζεσαι λιγότερο στις νότες και να ακούς πιο βαθιά την αρμονία της μπάντας ή της χορωδίας.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Για τραγουδοποιία, beats και παραγωγή</h5>
            <p>Κάνει πιο γρήγορη τη δουλειά στο DAW: λούπες συγχορδιών, κίνηση του μπάσου, γκρουβ των ντραμς και ισορροπία συχνοτήτων ανάμεσα σε kick, snare και κρουστά.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Για προχωρημένους και προετοιμασία εξετάσεων</h5>
            <p>Φτάσε ως αντικαταστάσεις τριτόνου, όλα τα χρωματικά διαστήματα, ασύμμετρα μέτρα, ακριβείς ζώνες EQ στον ροζ θόρυβο και αλλαγές τονικότητας στο σολφέζ.</p>
          </div>
        </div>

        <h3>Ο μεγαλύτερος μύθος: χρειάζεσαι «απόλυτο αυτί»;</h3>
        <p>
          <strong>Καθόλου!</strong> Η απόλυτη ακοή (να ονομάζεις μια μεμονωμένη νότα χωρίς κανένα σημείο αναφοράς) είναι σπάνια και στην καθημερινή μουσική σχεδόν δεν χρειάζεται. Σχεδόν όλη η μουσική ζει από τη <strong>σχετική (λειτουργική) ακοή</strong>: πώς συμπεριφέρονται νότες και συγχορδίες <em>η μία σε σχέση με την άλλη</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Άμεση απόδειξη: το αυτί σου ακούει ήδη σχέσεις</h4>
          <p>Είτε σε Ντο μείζονα είτε σε Φα μείζονα, μόλις στερεωθεί μια τονικότητα, το αυτί σου νιώθει φυσικά την ορμή της δεσπόζουσας (<strong>V</strong>) και την ανακούφιση της επιστροφής στην τονική (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Άκου την τέλεια πτώση (I – IV – V7 – I)</button>
        </div>

        <h3>Πώς βελτιώνεσαι σταθερά (η συνήθεια των 10 λεπτών)</h3>
        <ul class="article-steps-list">
          <li><strong>Λίγο και συχνά:</strong> 5 έως 10 συγκεντρωμένα λεπτά τέσσερις φορές την εβδομάδα αξίζουν περισσότερο από έναν δίωρο μαραθώνιο την Κυριακή.</li>
          <li><strong>Βάλε και το σώμα:</strong> Μουρμούρισε σιγά τη νότα-στόχο, χτύπα τον παλμό με το πόδι και μετά από ένα λάθος σύγκρινε την <strong>επιλογή σου</strong> με τον <strong>στόχο</strong>.</li>
          <li><strong>Περιέργεια αντί για πίεση:</strong> Κάθε λάθος σε μαθαίνει όσο και μια επιτυχία. Η άμεση σύγκριση είναι αυτό που αλλάζει το αυτί σου.</li>
        </ul>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Miksi sävelkorvaa kannattaa harjoittaa?</span>
        <h2>Silta mielikuvituksesi ja musiikkisi välillä</h2>
        <p class="article-lead">
          Tämä on varmasti tuttua: kuulet päässäsi tarttuvan melodian tai suosikkikappaleen, mutta soittimen ääressä etsit oikeita säveliä sokkona. <strong>Sävelkorvan harjoittaminen</strong> yhdistää nämä kaksi maailmaa, niin että kuviot, harmonian jännitteet ja groove avautuvat heti kuulemalla.
        </p>

        <h3>Mitä konkreettista sävelkorvan harjoittamisesta saa?</h3>
        <ul class="article-steps-list">
          <li><strong>Poimit melodioita ja kappaleita nopeammin korvakuulolta:</strong> Et arvaile jokaista säveltä, vaan tunnistat hypyt (<em>”Tuo on puhdas kvintti ylöspäin!”</em>) ja tutut sointukulut (<em>”Tuo on I–V–vi–IV!”</em>).</li>
          <li><strong>Soitat vapaammin, improvisoit ja teet kappaleita:</strong> Kun tunnistat, miltä subdominantti, johtosävel tai synkooppi tuntuu, jamit, laulunteko ja sovittaminen virtaavat suoraan ideoistasi.</li>
          <li><strong>Puhtaampi vire ja tiiviimpi yhteissoitto:</strong> Huomaat aiemmin, oletko todella vireessä, miten kaksi ääntä sulautuu yhteen ja missä bändin groove on.</li>
          <li><strong>Kuulet nuotit ja sointulaput mielessäsi:</strong> Nuotti ei ole enää pelkkää mustetta paperilla – kuulet, mitä seuraavaksi tulee, ennen kuin soitat säveltäkään.</li>
        </ul>

        <h3>Kenelle tästä harjoittelusta on hyötyä?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Aloittelijoille ja uteliaille kuuntelijoille (8-vuotiaista alkaen)</h5>
            <p>Et tarvitse vuosien soittotunteja etkä sujuvaa nuotinlukutaitoa. Opit uteliaasti kuuntelemalla ja suoraan vertaamalla ja rakennat aitoa musiikillista vaistoa ensimmäisestä päivästä alkaen.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Soittajille ja laulajille</h5>
            <p>Hienoa, jos soitat kitaraa, pianoa tai puhallinta tai laulat ja haluat olla vähemmän riippuvainen nuoteista ja kuulla bändin ja kuoron harmoniaa syvemmin.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Lauluntekijöille, biitintekijöille ja tuottajille</h5>
            <p>Terävöittää korvaasi sointukiertojen, bassolinjojen ja rumpugrooven tunnistamisessa sekä basarin, virvelin ja lyömäsoittimien taajuustasapainossa.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Edistyneille muusikoille ja kokeisiin valmistautuville</h5>
            <p>Harjoittele tritonuskorvauksiin, kaikkiin kromaattisiin intervalleihin, vaihtojakoisiin tahtilajeihin, kapeisiin EQ-kaistoihin vaaleanpunaisessa kohinassa ja solmisaation sävellajinvaihdoksiin asti.</p>
          </div>
        </div>

        <h3>Suurin myytti: tarvitaanko ”absoluuttinen sävelkorva”?</h3>
        <p>
          <strong>Ei lainkaan!</strong> Absoluuttinen sävelkorva (yksittäisen sävelen nimeäminen ilman yhteyttä) on harvinainen – eikä sitä juuri tarvita musiikin arjessa. Lähes kaikki musiikki elää <strong>suhteellisesta (funktionaalisesta) sävelkorvasta</strong>: siitä, miten sävelet ja soinnut käyttäytyvät <em>suhteessa toisiinsa</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Todiste heti: korvasi kuulee jo yhteyden</h4>
          <p>Olipa sävellaji C- tai F-duuri: heti kun sävellaji on selvä, korvasi tuntee luonnostaan dominantin vedon (<strong>V</strong>) ja helpotuksen, kun palataan kotiin toonikalle (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Kuuntele kokolopuke (I – IV – V7 – I)</button>
        </div>

        <h3>Näin edistyt tasaisesti (10 minuutin tapa)</h3>
        <ul class="article-steps-list">
          <li><strong>Vähän ja usein voittaa:</strong> 5–10 keskittynyttä minuuttia neljä kertaa viikossa voittaa aina yhden kahden tunnin sunnuntaimaratonin.</li>
          <li><strong>Ota keho mukaan:</strong> Hyräile haettua säveltä hiljaa, taputa perussykettä jalalla ja vertaa virheen jälkeen kohtia <strong>Valintasi</strong> ja <strong>Haettu</strong>.</li>
          <li><strong>Uteliaisuutta, ei painetta:</strong> Jokainen väärä vastaus opettaa yhtä paljon kuin osuma – suora vertailu on se, joka kehittää korvaasi.</li>
        </ul>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Por que treinar o ouvido?</span>
        <h2>A ponte entre a sua imaginação e a sua música</h2>
        <p class="article-lead">
          Você talvez conheça a sensação: tem uma melodia marcante na cabeça ou ouve sua música favorita, mas no instrumento procura as notas certas às cegas. O <strong>treino auditivo</strong> liga esses dois mundos, para que padrões, tensão harmônica e groove façam sentido na hora, só pelo som.
        </p>

        <h3>Que habilidades concretas o treino auditivo dá?</h3>
        <ul class="article-steps-list">
          <li><strong>Tirar melodias &amp; músicas de ouvido mais rápido:</strong> em vez de adivinhar nota por nota, você reconhece saltos (<em>“É uma quinta justa para cima!”</em>) e progressões conhecidas (<em>“É I–V–vi–IV!”</em>).</li>
          <li><strong>Tocar com mais liberdade, improvisar &amp; compor:</strong> quando você reconhece como soa uma subdominante, uma sensível ou uma síncope, tocar em grupo, compor e arranjar na DAW flui direto das suas ideias.</li>
          <li><strong>Mais afinação &amp; mais entrosamento:</strong> você percebe mais cedo se está mesmo afinado, como duas vozes se misturam e onde está o pocket da banda.</li>
          <li><strong>Ouvir partituras &amp; cifras por dentro:</strong> cifras deixam de ser só tinta no papel, e você ouve o que vem antes de tocar uma única tecla.</li>
        </ul>

        <h3>Para quem é este treino?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Iniciantes &amp; curiosos (a partir de 8 anos)</h5>
            <p>Não é preciso ter anos de aula nem ler partitura com fluência. Você aprende ouvindo com curiosidade e comparando direto, e desenvolve intuição musical de verdade desde o primeiro dia.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Quem toca &amp; quem canta</h5>
            <p>Ideal para quem toca violão, piano ou sopro, ou canta, e quer depender menos da partitura e se integrar melhor à harmonia da banda ou do coro.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Compositores, beatmakers &amp; produtores</h5>
            <p>Afia o ouvido na DAW para loops de acordes, movimento do baixo, grooves de bateria e equilíbrio de frequências entre bumbo, caixa e percussão.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nível avançado &amp; preparação para provas</h5>
            <p>Avance até substituições tritonais, todos os intervalos cromáticos, compassos irregulares, faixas de EQ precisas em ruído rosa e mudanças de tonalidade no solfejo.</p>
          </div>
        </div>

        <h3>O maior mito: é preciso ter “ouvido absoluto”?</h3>
        <p>
          <strong>De jeito nenhum!</strong> O ouvido absoluto (dar nome a uma nota isolada, sem contexto) é raro e quase não faz falta no dia a dia musical. Quase toda música de verdade vive do <strong>ouvido relativo</strong>: como notas e acordes se comportam <em>uns em relação aos outros</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prova imediata: seu ouvido já entende o contexto</h4>
          <p>Em Dó maior ou em Fá maior, assim que a tonalidade está clara, o ouvido sente naturalmente o impulso da dominante (<strong>V</strong>) e o alívio de voltar para casa, na tônica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Ouvir a cadência autêntica (I – IV – V7 – I)</button>
        </div>

        <h3>Como melhorar sempre (o hábito de 10 minutos)</h3>
        <ul class="article-steps-list">
          <li><strong>Pouco e com frequência:</strong> 5 a 10 minutos concentrados quatro vezes por semana valem mais que uma maratona de duas horas no domingo.</li>
          <li><strong>Use o corpo:</strong> murmure baixinho a nota procurada, marque o pulso com o pé e, depois de um erro, compare <strong>Sua resposta</strong> com <strong>Solução</strong>.</li>
          <li><strong>Curiosidade em vez de pressão:</strong> cada resposta errada ensina tanto quanto um acerto. É a comparação direta que treina o ouvido.</li>
        </ul>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">なぜ聴音の練習を？</span>
        <h2>頭の中の音と、自分の音楽をつなぐ橋</h2>
        <p class="article-lead">
          こんな経験はありませんか？ 頭の中でメロディが鳴っていたり、好きな曲を聴いたりしているのに、楽器の前では音を探して手がさまよってしまう。<strong>聴音の練習</strong>は、この2つの世界をつなぎます。パターン、和音の緊張、グルーヴが、音だけですぐにわかるようになります。
        </p>

        <h3>聴音の練習で、具体的に何ができるようになる？</h3>
        <ul class="article-steps-list">
          <li><strong>メロディや曲を、もっと早く耳コピできる：</strong>1音ずつ当てずっぽうに探す代わりに、跳躍（<em>「これは上への完全5度！」</em>）や、おなじみの進行（<em>「I–V–vi–IVだ！」</em>）がわかります。</li>
          <li><strong>もっと自由に弾く、即興する、作曲する：</strong>サブドミナント、導音、シンコペーションの感じがわかると、セッション、作曲、DAWでの編曲が、アイデアからそのまま流れ出します。</li>
          <li><strong>音程が良くなり、アンサンブルがそろう：</strong>自分の音が合っているか、2つの声がどう溶け合うか、バンドのノリがどこにあるかに、早く気づけます。</li>
          <li><strong>楽譜やコード譜を、頭の中で鳴らせる：</strong>楽譜はただのインクではなくなります。弾く前に、次の音が聞こえてきます。</li>
        </ul>

        <h3>どんな人に向いている？</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>はじめての人、好奇心のある人（8歳くらいから）</h5>
            <p>長年のレッスンも、すらすら読める楽譜の知識もいりません。好奇心をもって聴き、直接比べることで、最初の日から本物の音楽の勘が育ちます。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>楽器を弾く人、歌う人</h5>
            <p>ギター、ピアノ、管楽器を弾く人や歌う人で、楽譜に頼りすぎず、バンドや合唱のハーモニーにもっと深く入り込みたい人にぴったりです。</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>作曲する人、ビートを作る人、プロデューサー</h5>
            <p>コードループ、ベースの動き、ドラムのグルーヴ、キックやスネア、打楽器の周波数のバランスを聴き取る力がつき、DAWでの作業がはかどります。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>経験者と、受験の準備をする人</h5>
            <p>裏コード、すべての音程、変拍子、ピンクノイズの細かなEQ帯域、階名の調の変化まで進めます。音大や音楽科の聴音・新曲視唱の準備にも役立ちます。</p>
          </div>
        </div>

        <h3>いちばん多い誤解：「絶対音感」は必要？</h3>
        <p>
          <strong>まったく必要ありません！</strong> 絶対音感（手がかりなしに、1つの音の名前がわかる力）は珍しく、ふだんの音楽ではほとんど必要ありません。音楽のほとんどは、<strong>相対音感</strong>でできています。音やコードが、<em>互いの関係の中で</em>どう働くかを聴く力です。
        </p>

        <div class="article-highlight-box">
          <h4>その場で確かめる：耳はもう前後関係を聴いている</h4>
          <p>ハ長調でもヘ長調でも、調が定まると、ドミナント（<strong>V</strong>）の「進みたい」感じと、トニック（<strong>I</strong>）に帰る安心感が、自然に感じられます。</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ 全終止を聴く（I – IV – V7 – I）</button>
        </div>

        <h3>着実に上達するには（10分の習慣）</h3>
        <ul class="article-steps-list">
          <li><strong>短く、こまめに：</strong>集中した5〜10分を週4回のほうが、日曜日の2時間より、ずっと効果があります。</li>
          <li><strong>体を使う：</strong>問題の音を小さくハミングし、足で拍を取り、間違えたら<strong>自分の答え</strong>と<strong>正解</strong>を聴き比べましょう。</li>
          <li><strong>プレッシャーより好奇心：</strong>間違いからも、正解と同じだけ学べます。耳を育てるのは、並べて聴き比べることです。</li>
        </ul>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">음감 훈련은 왜 필요할까요?</span>
        <h2>머릿속과 음악을 잇는 다리</h2>
        <p class="article-lead">
          이런 적이 있을 거예요. 머릿속에 멜로디가 떠오르거나 좋아하는 노래가 들리는데, 악기를 잡으면 맞는 음을 찾을 때까지 한참을 더듬어요. <strong>음감 훈련</strong>은 바로 그 연결을 길러요. 귀에 들어온 소리를 무늬, 긴장, 리듬으로 바로 알아듣게 돼요.
        </p>

        <h3>음감 훈련을 하면 무엇이 좋아질까요?</h3>
        <ul class="article-steps-list">
          <li><strong>멜로디와 노래를 더 빨리 따요:</strong> 음을 하나하나 어림짐작하지 않아도 도약(<em>“완전5도 위로 갔네!”</em>)과 자주 나오는 코드 진행(<em>“I–V–vi–IV다!”</em>)을 바로 알아들어요.</li>
          <li><strong>더 자유롭게 연주하고, 즉흥 연주하고, 곡을 써요:</strong> 버금딸림화음, 이끎음, 당김음이 어떤 느낌인지 알면 잼을 할 때도, 곡을 쓸 때도, DAW에서 작업할 때도 다음에 어울리는 소리를 자신 있게 찾아요.</li>
          <li><strong>더 정확하게 노래하고 더 안정감 있게 합주해요:</strong> 음이 정말 맞는지, 두 성부가 어떻게 섞이는지, 밴드에서 함께 느끼는 박이 어디인지 귀가 더 빨리 알아차려요.</li>
          <li><strong>음표와 코드 기호를 마음속으로 들어요:</strong> 코드 악보나 멜로디가 더는 소리 없는 글자가 아니에요. 읽으면서 곧 무슨 일이 일어날지 마음속으로 함께 들려요.</li>
        </ul>

        <h3>이 훈련은 누구에게 맞을까요?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>처음 시작하는 사람과 궁금한 사람 (약 8세부터)</h5>
            <p>오래 레슨을 받지 않았어도, 악보를 잘 읽지 못해도 괜찮아요. 듣고 견주고 놀라면서 놀이처럼 배우고, 처음부터 소리를 진짜로 이해하게 돼요.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>악기를 연주하거나 노래하는 사람</h5>
            <p>기타, 피아노, 관악기를 연주하거나 노래하면서 악보에 덜 기대고 싶고, 밴드나 합창에서 화성의 흐름을 바로 느끼고 싶다면 딱 맞아요.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>송라이터, 비트메이커, 프로듀서</h5>
            <p>DAW에서 작업할 때 훈련된 귀는 코드 진행, 베이스 라인, 그루브, 그리고 킥·스네어·퍼커션의 주파수 역할을 알아듣는 데 도움이 돼요.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>실력을 더 높이려는 사람과 시험을 준비하는 사람</h5>
            <p>트라이톤 대리, 모든 반음계 음정, 시창에서 조를 자유롭게 바꾸는 단계까지 있어서 어려운 내용도 골라서 연습할 수 있어요.</p>
          </div>
        </div>

        <h3>가장 큰 오해: ‘절대음감’이 있어야 할까요?</h3>
        <p>
          <strong>아니에요!</strong> 비교할 소리 없이 음 하나만 듣고 이름을 말하는 절대음감은 아주 적은 사람만 가지고 있어요. 그리고 평소 음악을 하는 데는 거의 필요 없어요. 음악은 거의 모두 <strong>상대음감(기능으로 듣기)</strong>으로 살아 움직여요. 음과 화음이 <em>서로</em> 어떤 관계인가 하는 거예요.
        </p>

        <div class="article-highlight-box">
          <h4>바로 확인: 귀는 저절로 관계를 알아들어요</h4>
          <p>다장조든 바장조든 똑같아요. 앞뒤 흐름이 들리는 순간 귀는 딸림화음(<strong>V</strong>)의 긴장과 으뜸화음(<strong>I</strong>)으로 돌아오는 편안함을 느껴요:</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ 기본 화음 진행 (I – IV – V7 – I) 듣기</button>
        </div>

        <h3>이렇게 하면 느는 게 느껴져요 (10분 규칙)</h3>
        <ul class="article-steps-list">
          <li><strong>가끔 길게보다 짧게 자주:</strong> 일주일에 나흘, 5분에서 10분씩 하는 쪽이 일요일에 두 시간 몰아서 하는 것보다 훨씬 나아요.</li>
          <li><strong>적극적으로 함께하기:</strong> 찾는 음을 작게 흥얼거리고, 발로 박을 두드리고, 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>를 견주어 들어 보세요.</li>
          <li><strong>부담 대신 호기심:</strong> 틀려도 맞힌 것만큼 뇌가 훈련돼요. 바로 견주어 들어야 귀가 작은 차이를 배워요.</li>
        </ul>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Miért hallásfejlesztés?</span>
        <h2>Híd a fejed és a zene között</h2>
        <p class="article-lead">
          Talán ismerős: van egy dallam a fejedben, vagy szól az egyik kedvenc dalod – a hangszereden mégis sokáig kell próbálgatnod, mire megtalálod a megfelelő hangokat. A <strong>hallásfejlesztés</strong> pontosan ezt a kapcsolatot erősíti: amit a füled észlel, azt azonnal mintaként, feszültségként és ritmusként érted.
        </p>

        <h3>Mit ad neked a hallásfejlesztés egészen konkrétan?</h3>
        <ul class="article-steps-list">
          <li><strong>Dallamok és dalok gyorsabb leszedése hallás után:</strong> nem hangonként találgatsz, hanem azonnal felismered az ugrásokat (<em>„Ez egy kvint felfelé!”</em>) és a jellegzetes akkordmeneteket (<em>„Ez I–V–vi–IV!”</em>).</li>
          <li><strong>Szabadabb játék, improvizáció és zeneszerzés:</strong> aki tudja, milyen érzés egy szubdomináns, egy vezetőhang vagy egy szinkópa, az közös zenéléskor, dalíráskor vagy a DAW-ban biztosan megtalálja a következő odaillő hangzást.</li>
          <li><strong>Tisztább éneklés és biztosabb együttjáték:</strong> a füled hamarabb észreveszi, hogy egy hang valóban tiszta-e, hogyan olvad össze két szólam, és hol van egy zenekarban a közös lüktetés.</li>
          <li><strong>Kotta és akkordjelek belső hallása:</strong> egy akkordos lap vagy egy dallam többé nem néma szöveg – olvasás közben belül már hallod, mi következik.</li>
        </ul>

        <h3>Kinek való ez a gyakorlás?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Kezdőknek és kíváncsiaknak (kb. 8 éves kortól)</h5>
            <p>Nem kellenek hozzá évekig tartó zeneórák, sem tökéletes kottaismeret. Játékosan tanulsz: hallgatsz, összehasonlítasz és rácsodálkozol – és a kezdetektől valódi hangzásérzéket építesz.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hangszereseknek és énekeseknek</h5>
            <p>Ideális, ha gitározol, zongorázol, fúvós hangszeren játszol vagy énekelsz, szeretnél függetlenebb lenni a kottától, és közvetlenül érezni a harmóniai összefüggéseket a zenekarban vagy a kórusban.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dalszerzőknek, beatkészítőknek és producereknek</h5>
            <p>A DAW-ban a gyakorlott hallás segít felismerni a kadenciákat, basszusmeneteket, groove-okat, valamint a lábdob, a pergő és az ütősök szerepét a frekvenciák között.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Haladóknak és vizsgára készülőknek</h5>
            <p>A tritónuszhelyettesítésig, az összes kromatikus hangközig és a szolmizáció szabad hangnemváltásaiig vezető szintekkel célzottan gyakorolhatsz igényes anyagot is.</p>
          </div>
        </div>

        <h3>A legnagyobb tévhit: kell-e hozzá „abszolút hallás”?</h3>
        <p>
          <strong>Nem!</strong> Abszolút hallása (vagyis hogy egyetlen hangot minden viszonyítás nélkül meg tudjon nevezni) csak nagyon kevés embernek van – és a zenei hétköznapokban alig van rá szükség. Szinte minden zene a <strong>relatív (funkciós) hallásra</strong> épül: hogyan viszonyulnak a hangok és az akkordok <em>egymáshoz</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Azonnali bizonyíték: a füled magától felismeri a viszonyokat</h4>
          <p>Mindegy, hogy C-dúrban vagy F-dúrban: amint összefüggést hallasz, a füled érzi a domináns (<strong>V</strong>) feszültségét és a hazaérkezést a tonikára (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Teljes kadencia (I – IV – V7 – I) meghallgatása</button>
        </div>

        <h3>Így fejlődsz érezhetően (a 10 perces szabály)</h3>
        <ul class="article-steps-list">
          <li><strong>Inkább gyakran röviden, mint ritkán hosszan:</strong> heti négy napon 5–10 perc jóval többet ér, mint egy kétórás vasárnapi maraton.</li>
          <li><strong>Vegyél részt benne aktívan:</strong> dúdold halkan a keresett hangot, kopogd a lábaddal a lüktetést, vagy tévedés után hasonlítsd össze <strong>A te választásod</strong> és a <strong>Keresett</strong> hangzást.</li>
          <li><strong>Kíváncsiság nyomás helyett:</strong> minden hiba ugyanúgy edzi az agyadat, mint a találat – a fül csak a közvetlen összehasonlításból tanulja meg a finom különbségeket.</li>
        </ul>
      </div>
    `
  }))
});
