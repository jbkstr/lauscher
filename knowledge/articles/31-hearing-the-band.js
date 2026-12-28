// Lauscher • Wissen – articles/31-hearing-the-band
"use strict";

registerArticle({
  id: "art-hearing-the-band",
  icon: articleIcon("cat-intervals"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum höre ich immer nur die Melodie?",
    "en": "Why do I only hear the melody?",
    "fr": "Pourquoi je n’entends que la mélodie ?",
    "es": "¿Por qué siempre oigo solo la melodía?",
    "it": "Perché sento sempre e solo la melodia?",
    "nl": "Waarom hoor ik altijd alleen de melodie?",
    "da": "Hvorfor hører jeg altid kun melodien?",
    "no": "Hvorfor hører jeg alltid bare melodien?",
    "pl": "Dlaczego zawsze słyszę tylko melodię?",
    "cs": "Proč slyším vždycky jen melodii?",
    "tr": "Neden hep sadece melodiyi duyuyorum?",
    "uk": "Чому я завжди чую лише мелодію?",
    "ur": "مجھے ہمیشہ صرف دھن ہی کیوں سنائی دیتی ہے؟",
    "ar": "لماذا لا أسمع دائمًا إلا اللحن؟",
    "sv": "Varför hör jag alltid bara melodin?",
    "el": "Γιατί ακούω πάντα μόνο τη μελωδία;",
    fi: "Miksi kuulen vain melodian?",
    pt: "Por que só ouço a melodia?",
    ja: "なぜメロディしか聞こえない？",
    ko: "왜 늘 멜로디만 들릴까요?",
    hu: "Miért csak a dallamot hallom mindig?"
  }),
  subtitle: text({
    "de": "Finde Bass, Schlagzeug und Klavier im Klang der ganzen Band wieder.",
    "en": "Pick out the bass, drums and piano when the whole band plays.",
    "fr": "Retrouve la basse, la batterie et le piano quand tout le groupe joue.",
    "es": "Distingue el bajo, la batería y el piano cuando toca toda la banda.",
    "it": "Ritrova il basso, la batteria e il pianoforte quando suona tutta la band.",
    "nl": "Herken bas, drums en piano als de hele band speelt.",
    "da": "Find igen bas, trommer og klaver når hele bandet spiller.",
    "no": "Finn igjen bass, trommer og piano når hele bandet spiller.",
    "pl": "Wyłów bas, perkusję i fortepian z brzmienia całego zespołu.",
    "cs": "Najdi basu, bicí a klavír ve zvuku celé kapely.",
    "tr": "Tüm grup çalarken bası, davulu ve piyanoyu ayırt et.",
    "uk": "Розрізни бас, ударні й фортепіано, коли грає весь гурт.",
    "ur": "جب پورا بینڈ بجے تو بیس، ڈرم اور پیانو کی آوازیں الگ الگ پہچانیں۔",
    "ar": "ميّز صوت الباص والطبول والبيانو حين تعزف الفرقة كلها.",
    "sv": "Hitta bas, trummor och piano när hela bandet spelar.",
    "el": "Ξεχώρισε το μπάσο, τα ντραμς και το πιάνο όταν παίζει όλο το συγκρότημα.",
    fi: "Poimi basso, rummut ja piano, kun koko bändi soittaa.",
    pt: "Destaque baixo, bateria e piano quando a banda inteira toca.",
    ja: "バンド全体の演奏から、ベース、ドラム、ピアノを聴き取る",
    ko: "밴드 전체의 소리에서 베이스, 드럼, 피아노를 찾아보세요.",
    hu: "Találd meg a basszust, a dobot és a zongorát az egész zenekar hangzásában."
  }),
  tag: text({
    "de": "Gezielt hinhören",
    "en": "Focused listening",
    "fr": "Suivre une voix",
    "es": "Escucha selectiva",
    "it": "Ascolto mirato",
    "nl": "Gericht luisteren",
    "da": "Målrettet lytning",
    "no": "Målrettet lytting",
    "pl": "Słuchanie selektywne",
    "cs": "Cílený poslech",
    "tr": "Odaklanarak dinleme",
    "uk": "Вибіркове слухання",
    "ur": "توجہ سے سننا",
    "ar": "الاستماع المركّز",
    "sv": "Riktat lyssnande",
    "el": "Εστιασμένη ακρόαση",
    fi: "Kohdennettu kuuntelu",
    pt: "Escuta direcionada",
    ja: "的をしぼって聴く",
    ko: "골라서 듣기",
    hu: "Célzott odafigyelés"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Was summst du gleich nach?</h2>
        <p class="article-lead">Lass die Band einmal spielen. Wenn es still wird, summ oder klopf das Erste nach, das dir im Ohr geblieben ist.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Die ganze Band</span><span class="demo-action">Abspielen</span></button>
        <p>Waren es vier hohe Töne, die nach und nach tiefer werden? Dann bist du den Streichern gefolgt. Vielleicht haben dich auch die schnellen Klaviertöne oder das Wummern der großen Trommel gepackt.</p>

        <h3>Eine Stimme unter vielen</h3>
        <p>Stell dir vor, du sitzt mit Freunden an einem vollen Tisch. Alle reden durcheinander. Dann hörst du deinen Namen und plötzlich kannst du dem Gespräch am anderen Ende folgen.</p>
        <p>Auch beim Musikhören kannst du deine Aufmerksamkeit lenken. Töne mit ähnlicher Klangfarbe, die in derselben Höhe bleiben oder sich in kleinen Schritten bewegen, hörst du leicht als zusammenhängende Linie. Wenn du sie innerlich schon mitsingst, bleibst du oft bei ihr.</p>
        <p>Wie findest du nun den Bass? Gib deinem Ohr etwas, das es wiedererkennen kann. Lauschebär lässt die Band dafür kurz aussetzen.</p>

        <div class="article-highlight-box">
          <h3>Erst allein, dann zusammen</h3>
          <p>Wähle ein Instrument. Nach zwei Takten beginnt es von vorn und die anderen spielen mit. Bleib bei deiner Stimme. Mit Kopfhörern hörst du den Bass oft besser als über den Handylautsprecher.</p>
          <p><strong>Bass</strong> · Summ die vier tiefen Töne mit. Wohin springt der letzte Ton?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, dann Band</span><span class="demo-action">Abspielen</span></button>
          <p><strong>Schlagzeug</strong> · Klopf beim tiefen Wumm auf dein Knie und beim helleren Schlag in die Hände. Schaffst du den Wechsel auch mit der Band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Schlagzeug, dann Band</span><span class="demo-action">Abspielen</span></button>
          <p><strong>Klavier</strong> · Lass deine Finger mit den ersten vier Tönen über den Tisch wandern. Hörst du, wie die nächste Gruppe wieder tiefer anfängt?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klavier, dann Band</span><span class="demo-action">Abspielen</span></button>
        </div>

        <h3>Jetzt ohne Vorsprung</h3>
        <p>Hier spielt die Band genau wie am Anfang. Folge diesmal dem Bass bis zum Schluss. Gehen Bass und Streicher beim letzten Ton in dieselbe Richtung?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Die Band noch einmal</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Die letzten beiden Töne vergleichen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Der Bass springt <strong>nach oben</strong>. Kurz darauf gehen die Streicher noch einen Schritt <strong>nach unten</strong>. Spiel den Ausschnitt zweimal und zeichne mit der Hand erst die eine Bewegung in die Luft, dann die andere.</p>
          </div>
        </details>

        <h3>Bei deinem Lieblingslied</h3>
        <p>Such dir einen Refrain aus, den du mitsingen kannst. Hör ihn einmal an und klopf nur den Rhythmus des Basses mit. Beim zweiten Mal singst du wieder mit. An welcher Stelle macht der Bass etwas Spannendes, während du einen langen Ton hältst?</p>
        <p>Auch die Richtung kann dir helfen, ein Instrument wiederzufinden. In <strong>Stereobild &amp; Panorama</strong> hörst du mit Kopfhörern, wo es zwischen links und rechts spielt.</p>
      </div>`,
    en: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>What will you hum back?</h2>
        <p class="article-lead">Let the band play once. When it goes quiet, hum or tap the first thing that stuck in your ear.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>The whole band</span><span class="demo-action">Play</span></button>
        <p>Was it four high notes getting lower each time? You were following the strings. Maybe the quick piano notes or the thump of the kick drum caught your ear instead.</p>

        <h3>One voice among many</h3>
        <p>Imagine sitting at a crowded table with friends. Everyone is talking at once. Then you hear your name and suddenly you can follow the conversation at the far end.</p>
        <p>You can shift your attention in music too. When notes share a tone color and stay at the same pitch or move in small steps, it’s easy to hear them as a single line. Once you start singing along in your head, you tend to stick with it.</p>
        <p>So how do you find the bass? Give your ear something it can recognize. Lauschebär will ask the rest of the band to sit out for a moment.</p>

        <div class="article-highlight-box">
          <h3>First solo, then together</h3>
          <p>Choose an instrument. After two bars it starts over and the others join in. Stick with your part. Headphones can make the bass easier to hear than a phone speaker.</p>
          <p><strong>Bass</strong> · Hum along with the four low notes. Which way does the last note leap?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, then band</span><span class="demo-action">Play</span></button>
          <p><strong>Drums</strong> · Tap your knee on the low thump and clap on the brighter stroke. Can you keep alternating when the band joins in?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Drums, then band</span><span class="demo-action">Play</span></button>
          <p><strong>Piano</strong> · Walk your fingers across the table with the first four notes. Can you hear the next group start lower again?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, then band</span><span class="demo-action">Play</span></button>
        </div>

        <h3>Now without a head start</h3>
        <p>Here’s the same mix you heard at the start. Follow the bass all the way through. Do the bass and strings move in the same direction on their last note?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hear the band again</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Compare the last two notes</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>The bass leaps <strong>up</strong>. A moment later the strings take another step <strong>down</strong>. Play the clip twice and trace each movement in the air with your hand, one at a time.</p>
          </div>
        </details>

        <h3>Try it with your favorite song</h3>
        <p>Pick a chorus you can sing along to. Listen once and tap just the rhythm of the bass. The second time, sing along. Where does the bass do something interesting while you hold a long note?</p>
        <p>Direction can help you pick out an instrument too. In <strong>Soundstage &amp; Panorama</strong>, use headphones to tell where it sits between left and right.</p>
      </div>`,
    fr: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Qu’est-ce que tu vas fredonner ?</h2>
        <p class="article-lead">Écoute le groupe une fois. Dès que le silence revient, fredonne ou tape la première chose qui te reste en tête.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Tout le groupe</span><span class="demo-action">Écouter</span></button>
        <p>Quatre notes aiguës qui descendent ? Tu as suivi les cordes. Peut-être que les notes rapides du piano ou les coups sourds de la grosse caisse ont capté ton attention.</p>

        <h3>Une voix parmi les autres</h3>
        <p>Imagine un repas entre amis autour d’une grande table. Tout le monde parle en même temps. Tu entends ton prénom et soudain tu arrives à suivre la conversation à l’autre bout de la table.</p>
        <p>En musique aussi, tu peux diriger ton attention. Des sons de timbre proche, à la même hauteur ou séparés par de petits intervalles, forment facilement une ligne à ton oreille. Dès que tu la chantes dans ta tête, tu as tendance à la suivre.</p>
        <p>Comment repérer la basse ? Donne à ton oreille un point de repère. Lauschebär propose aux autres de faire une petite pause.</p>

        <div class="article-highlight-box">
          <h3>D’abord en solo, puis ensemble</h3>
          <p>Choisis un instrument. Après deux mesures, il reprend depuis le début et les autres le rejoignent. Continue à le suivre. On entend souvent mieux la basse au casque que sur le haut-parleur du téléphone.</p>
          <p><strong>Basse</strong> · Fredonne les quatre notes graves. Dans quel sens saute la dernière ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basse, puis groupe</span><span class="demo-action">Écouter</span></button>
          <p><strong>Batterie</strong> · Tape sur ton genou au son grave et dans tes mains au son plus clair. Peux-tu garder cette alternance avec le groupe ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Batterie, puis groupe</span><span class="demo-action">Écouter</span></button>
          <p><strong>Piano</strong> · Fais marcher tes doigts sur la table au fil des quatre premières notes. Tu entends le groupe de notes suivant repartir plus bas ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, puis groupe</span><span class="demo-action">Écouter</span></button>
        </div>

        <h3>À toi sans le solo</h3>
        <p>Voici le même extrait qu’au début. Suis la basse jusqu’au bout. Sur la dernière note, la basse et les cordes vont-elles dans le même sens ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Réécouter le groupe</span><span class="demo-action">Écouter</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comparer les deux dernières notes</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>La basse fait un saut <strong>vers l’aigu</strong>. Juste après, les cordes font encore un pas <strong>vers le grave</strong>. Écoute deux fois et trace chaque mouvement dans l’air avec la main, l’un après l’autre.</p>
          </div>
        </details>

        <h3>Avec ta chanson préférée</h3>
        <p>Choisis un refrain que tu sais chanter. À la première écoute, tape seulement le rythme de la basse. À la deuxième, chante. Que fait la basse pendant que tu tiens une longue note ?</p>
        <p>La direction du son aussi peut t’aider à retrouver un instrument. Dans <strong>Image stéréo &amp; Panorama</strong>, mets un casque et repère sa position entre la gauche et la droite.</p>
      </div>`,
    es: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Qué vas a tararear?</h2>
        <p class="article-lead">Escucha a la banda una vez. Cuando se haga el silencio, tararea o marca con golpes lo primero que se te haya quedado en la cabeza.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Toda la banda</span><span class="demo-action">Reproducir</span></button>
        <p>¿Eran cuatro notas agudas cada vez más graves? Has seguido a las cuerdas. Quizá te llamaron más la atención las notas rápidas del piano o el retumbar del bombo.</p>

        <h3>Una voz entre muchas</h3>
        <p>Imagina que estás en una mesa larga con tus amigos. Todos hablan a la vez. De pronto oyes tu nombre y consigues seguir la conversación del otro extremo de la mesa.</p>
        <p>También puedes dirigir tu atención al escuchar música. Es fácil percibir como una sola línea los sonidos de timbre parecido que mantienen la altura o se mueven en pequeños pasos. Cuando empiezas a cantar esa línea por dentro, sueles seguirla.</p>
        <p>¿Cómo encuentras el bajo? Dale a tu oído algo que pueda reconocer. Lauschebär les pide a los demás que descansen un momento.</p>

        <div class="article-highlight-box">
          <h3>Primero a solas, luego en grupo</h3>
          <p>Elige un instrumento. Tras dos compases vuelve a empezar y se suman los demás. Sigue escuchando tu instrumento. El bajo suele oírse mejor con auriculares que por el altavoz del móvil.</p>
          <p><strong>Bajo</strong> · Tararea las cuatro notas graves. ¿Hacia dónde salta la última?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bajo y luego banda</span><span class="demo-action">Reproducir</span></button>
          <p><strong>Batería</strong> · Golpea tu rodilla con el sonido grave y da una palmada con el más claro. ¿Puedes mantener la alternancia cuando entra la banda?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Batería y luego banda</span><span class="demo-action">Reproducir</span></button>
          <p><strong>Piano</strong> · Haz caminar los dedos por la mesa al ritmo de las cuatro primeras notas. ¿Oyes que el siguiente grupo empieza más abajo?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano y luego banda</span><span class="demo-action">Reproducir</span></button>
        </div>

        <h3>Ahora sin escuchar el solo</h3>
        <p>Vuelve a sonar la misma mezcla del principio. Sigue el bajo hasta el final. ¿Se mueven el bajo y las cuerdas en la misma dirección al llegar a la última nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Otra vez la banda</span><span class="demo-action">Reproducir</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comparar las dos últimas notas</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>El bajo salta <strong>hacia arriba</strong>. Justo después, las cuerdas dan otro paso <strong>hacia abajo</strong>. Escucha el fragmento dos veces y dibuja en el aire con la mano primero un movimiento y luego el otro.</p>
          </div>
        </details>

        <h3>Prueba con tu canción favorita</h3>
        <p>Elige un estribillo que sepas cantar. Escúchalo una vez y marca solo el ritmo del bajo. La segunda vez, canta. ¿Qué hace el bajo mientras sostienes una nota larga?</p>
        <p>La dirección del sonido también te ayuda a localizar un instrumento. En <strong>Imagen estéreo y Panorama</strong>, usa auriculares para distinguir dónde suena entre la izquierda y la derecha.</p>
      </div>`,
    it: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Che cosa canticchierai?</h2>
        <p class="article-lead">Ascolta la band una volta. Quando torna il silenzio, canticchia o batti con le dita la prima cosa che ti è rimasta in testa.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Tutta la band</span><span class="demo-action">Riproduci</span></button>
        <p>Erano quattro note acute che scendevano sempre più in basso? Hai seguito gli archi. Forse ti hanno colpito le note veloci del pianoforte o i colpi profondi della grancassa.</p>

        <h3>Una voce fra tante</h3>
        <p>Immagina una lunga tavolata di amici. Tutti parlano insieme. A un tratto senti il tuo nome e riesci a seguire la conversazione all’altro capo del tavolo.</p>
        <p>Anche nella musica puoi dirigere la tua attenzione. Suoni di timbro simile che restano alla stessa altezza o si muovono a piccoli passi si legano facilmente in un’unica linea all’orecchio. Quando inizi a cantarla dentro di te, tendi a seguirla.</p>
        <p>Come trovi il basso? Dai al tuo orecchio qualcosa da riconoscere. Lauschebär chiede agli altri di fermarsi un attimo.</p>

        <div class="article-highlight-box">
          <h3>Prima da soli, poi insieme</h3>
          <p>Scegli uno strumento. Dopo due battute ricomincia da capo e si uniscono gli altri. Continua a seguirlo. Spesso il basso si sente meglio in cuffia che dall’altoparlante del telefono.</p>
          <p><strong>Basso</strong> · Canticchia le quattro note gravi. In che direzione salta l’ultima?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basso, poi band</span><span class="demo-action">Riproduci</span></button>
          <p><strong>Batteria</strong> · Batti sul ginocchio sul colpo grave e batti le mani su quello più chiaro. Riesci ad alternarli anche quando entra la band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Batteria, poi band</span><span class="demo-action">Riproduci</span></button>
          <p><strong>Pianoforte</strong> · Fai camminare le dita sul tavolo seguendo le prime quattro note. Senti come il gruppo successivo riparte più in basso?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Pianoforte, poi band</span><span class="demo-action">Riproduci</span></button>
        </div>

        <h3>Ora senza il solo iniziale</h3>
        <p>Ecco lo stesso mix dell’inizio. Segui il basso fino alla fine. Il basso e gli archi vanno nella stessa direzione sull’ultima nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ancora la band</span><span class="demo-action">Riproduci</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Confronta le ultime due note</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Il basso salta <strong>verso l’alto</strong>. Poco dopo gli archi fanno un altro passo <strong>verso il basso</strong>. Ascolta il brano due volte e disegna in aria con la mano prima un movimento e poi l’altro.</p>
          </div>
        </details>

        <h3>Prova con la tua canzone preferita</h3>
        <p>Scegli un ritornello che sai cantare. Al primo ascolto batti solo il ritmo del basso. Al secondo canta anche tu. Che cosa fa il basso mentre tieni una nota lunga?</p>
        <p>Anche la direzione del suono ti aiuta a ritrovare uno strumento. In <strong>Immagine stereo e Panorama</strong>, usa le cuffie per capire dove si trova tra sinistra e destra.</p>
      </div>`,
    nl: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Wat neurie je straks na?</h2>
        <p class="article-lead">Luister één keer naar de band. Neurie of tik zodra het stil wordt het eerste na dat is blijven hangen.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>De hele band</span><span class="demo-action">Afspelen</span></button>
        <p>Waren het vier hoge tonen die steeds lager werden? Dan volgde je de strijkers. Misschien vielen juist de snelle pianotonen of de dreunen van de grote trom je op.</p>

        <h3>Eén stem uit vele</h3>
        <p>Stel je voor dat je met vrienden aan een volle tafel zit. Iedereen praat door elkaar. Dan hoor je je naam en ineens kun je het gesprek aan het andere eind volgen.</p>
        <p>Ook bij muziek kun je je aandacht sturen. Tonen met een vergelijkbare klankkleur die even hoog blijven of kleine stapjes maken, hoor je al gauw als één lijn. Als je die in gedachten meezingt, blijf je haar vaak volgen.</p>
        <p>Hoe vind je de bas? Geef je oor iets om te herkennen. Lauschebär vraagt de rest van de band even te pauzeren.</p>

        <div class="article-highlight-box">
          <h3>Eerst alleen, dan samen</h3>
          <p>Kies een instrument. Na twee maten begint het opnieuw en spelen de anderen mee. Blijf jouw instrument volgen. Met een koptelefoon hoor je de bas vaak beter dan via de luidspreker van je telefoon.</p>
          <p><strong>Bas</strong> · Neurie de vier lage tonen mee. Welke kant springt de laatste toon op?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, dan band</span><span class="demo-action">Afspelen</span></button>
          <p><strong>Drums</strong> · Tik bij de lage dreun op je knie en klap bij de heldere slag in je handen. Lukt dat om en om ook met de band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Drums, dan band</span><span class="demo-action">Afspelen</span></button>
          <p><strong>Piano</strong> · Laat je vingers met de eerste vier tonen over tafel lopen. Hoor je hoe het volgende groepje weer lager begint?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, dan band</span><span class="demo-action">Afspelen</span></button>
        </div>

        <h3>Nu zonder voorsprong</h3>
        <p>Je hoort dezelfde mix als aan het begin. Volg de bas tot het einde. Gaan de bas en de strijkers bij de laatste toon dezelfde kant op?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>De band nog eens</span><span class="demo-action">Afspelen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vergelijk de laatste twee tonen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>De bas springt <strong>omhoog</strong>. Vlak daarna gaan de strijkers nog een stapje <strong>omlaag</strong>. Speel het fragment twee keer af en teken met je hand eerst de ene beweging in de lucht en dan de andere.</p>
          </div>
        </details>

        <h3>Probeer het met je lievelingslied</h3>
        <p>Kies een refrein dat je kunt meezingen. Luister één keer en tik alleen het ritme van de bas mee. Zing de tweede keer mee. Wat doet de bas terwijl jij een lange toon aanhoudt?</p>
        <p>Ook de richting van het geluid helpt je een instrument terug te vinden. In <strong>Stereobeeld &amp; panorama</strong> hoor je met een koptelefoon waar het tussen links en rechts klinkt.</p>
      </div>`,
    da: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvad nynner du bagefter?</h2>
        <p class="article-lead">Hør på bandet én gang. Når det bliver stille, nynner eller banker du det første du husker.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hele bandet</span><span class="demo-action">Afspil</span></button>
        <p>Var det fire lyse toner som blev stadig dybere? Da fulgte du strygerne. Måske du heller lagde mærke til de hurtige klavertoner eller dunkene fra stortrommen.</p>

        <h3>Én stemme blandt mange</h3>
        <p>Tænk dig at du sidder sammen med venner rundt et fuldt bord. Alle snakker i munden på hinanden. Så hører du dit navn og kan pludselig følge samtalen i den anden enden af bordet.</p>
        <p>Du kan styre opmærksomheden når du lytter til musik også. Toner med ens klangfarve som holder samme tonehøjde eller bevæger sig i små trin, hører du let som én sammenhængende linje. Når du synger med inde i dig, fortsætter du gerne at følge den.</p>
        <p>Hvordan finder du bassen? Giv øret noget at genkende. Lauschebär ber resten af bandet tag en lille pause.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så sammen</h3>
          <p>Vælg ét instrument. Efter to takter begynder det forfra, og resten af bandet spiller med. Bliv ved med at følge det samme instrument. Bassen er ofte nemmere at høre i hovedtelefoner end gennem telefonens højttaler.</p>
          <p><strong>Bas</strong> · Nyn med på de fire dybe toner. Hvilken vej hopper den sidste tone?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, så band</span><span class="demo-action">Afspil</span></button>
          <p><strong>Trommer</strong> · Slå på knæet, når du hører det dybe slag, og klap i hænderne, når du hører det lyse. Kan du blive ved, når resten af bandet kommer med?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trommer, så band</span><span class="demo-action">Afspil</span></button>
          <p><strong>Klaver</strong> · Lad fingrene gå over bordet i takt med de fire første toner. Hører du at næste gruppe starter dybere igen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klaver, så band</span><span class="demo-action">Afspil</span></button>
        </div>

        <h3>Nu uden forspring</h3>
        <p>Her er samme mix som i starten. Følg bassen helt til slut. Går bassen og strygerne i samme retning på den sidste tone?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hør bandet igen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sammenlign de to sidste toner</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bassen hopper <strong>op</strong>. Lige efter går strygerne endnu et trin <strong>ned</strong>. Afspil uddraget to gange og tegn først den ene bevægelse i luften med hånden, så den anden.</p>
          </div>
        </details>

        <h3>Prøv med din yndlingssang</h3>
        <p>Vælg et omkvæd du kan synge med på. Lyt én gang og bank kun rytmen til bassen. Syng med den anden gang. Hvad gør bassen mens du holder en lang tone?</p>
        <p>Retningen på lyden kan også hjælpe dig at finde igen et instrument. I <strong>Stereobillede &amp; panorama</strong> hører du med hovedtelefoner hvor det ligger mellem venstre og højre.</p>
      </div>`,
    no: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hva nynner du etterpå?</h2>
        <p class="article-lead">Hør på bandet én gang. Når det blir stille, nynner eller banker du det første du husker.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hele bandet</span><span class="demo-action">Spill av</span></button>
        <p>Var det fire lyse toner som ble stadig dypere? Da fulgte du strykerne. Kanskje du heller la merke til de raske pianotonene eller dunkene fra stortromma.</p>

        <h3>Én stemme blant mange</h3>
        <p>Tenk deg at du sitter sammen med venner rundt et fullt bord. Alle snakker i munnen på hverandre. Så hører du navnet ditt og kan plutselig følge samtalen i den andre enden av bordet.</p>
        <p>Du kan styre oppmerksomheten når du lytter til musikk også. Toner med lik klangfarge som holder samme tonehøyde eller beveger seg i små trinn, hører du lett som én sammenhengende linje. Når du synger med inni deg, fortsetter du gjerne å følge den.</p>
        <p>Hvordan finner du bassen? Gi øret noe å kjenne igjen. Lauschebär ber resten av bandet ta en liten pause.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så sammen</h3>
          <p>Velg et instrument. Etter to takter begynner det på nytt, og de andre spiller med. Fortsett å følge instrumentet ditt. Du hører ofte bassen bedre med hodetelefoner enn gjennom mobilhøyttaleren.</p>
          <p><strong>Bass</strong> · Nynn med på de fire dype tonene. Hvilken vei hopper den siste tonen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, så band</span><span class="demo-action">Spill av</span></button>
          <p><strong>Trommer</strong> · Klapp på kneet ved det dype dunket og i hendene ved det lysere slaget. Klarer du å veksle også når bandet blir med?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trommer, så band</span><span class="demo-action">Spill av</span></button>
          <p><strong>Piano</strong> · La fingrene gå over bordet i takt med de fire første tonene. Hører du at neste gruppe starter dypere igjen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, så band</span><span class="demo-action">Spill av</span></button>
        </div>

        <h3>Nå uten forsprang</h3>
        <p>Her er samme miks som i starten. Følg bassen helt til slutt. Går bassen og strykerne i samme retning på den siste tonen?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hør bandet igjen</span><span class="demo-action">Spill av</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sammenlign de to siste tonene</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bassen hopper <strong>opp</strong>. Like etter går strykerne enda et trinn <strong>ned</strong>. Spill av utdraget to ganger og tegn først den ene bevegelsen i lufta med hånda, så den andre.</p>
          </div>
        </details>

        <h3>Prøv med favorittsangen din</h3>
        <p>Velg et refreng du kan synge med på. Lytt én gang og bank bare rytmen til bassen. Syng med den andre gangen. Hva gjør bassen mens du holder en lang tone?</p>
        <p>Retningen på lyden kan også hjelpe deg å finne igjen et instrument. I <strong>Stereobilde &amp; panorama</strong> hører du med hodetelefoner hvor det ligger mellom venstre og høyre.</p>
      </div>`,
    pl: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Co teraz zanucisz?</h2>
        <p class="article-lead">Posłuchaj zespołu jeden raz. Gdy zapadnie cisza, zanuć lub wystukaj to, co od razu wpadło ci w ucho.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Cały zespół</span><span class="demo-action">Odtwórz</span></button>
        <p>Cztery wysokie dźwięki, każdy coraz niższy? To były smyczki. Może twoją uwagę przyciągnęły szybkie dźwięki fortepianu albo dudnienie wielkiego bębna.</p>

        <h3>Jeden głos wśród wielu</h3>
        <p>Wyobraź sobie spotkanie z przyjaciółmi przy dużym stole. Wszyscy mówią naraz. Nagle słyszysz swoje imię i udaje ci się śledzić rozmowę na drugim końcu stołu.</p>
        <p>Słuchając muzyki, też możesz kierować swoją uwagą. Dźwięki o podobnej barwie, które pozostają na tej samej wysokości albo poruszają się małymi krokami, łatwo łączysz w jedną linię. Gdy zaczniesz ją nucić w myślach, zwykle dalej za nią podążasz.</p>
        <p>Jak wyłowić bas? Daj uszom coś, co później rozpoznają. Lauschebär prosi resztę zespołu o chwilę przerwy.</p>

        <div class="article-highlight-box">
          <h3>Najpierw solo, potem razem</h3>
          <p>Wybierz instrument. Po dwóch taktach zacznie grać od początku, a reszta dołączy. Nadal słuchaj wybranego instrumentu. Bas często słychać lepiej w słuchawkach niż przez głośnik telefonu.</p>
          <p><strong>Bas</strong> · Zanuć cztery niskie dźwięki. W którą stronę skacze ostatni?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, potem zespół</span><span class="demo-action">Odtwórz</span></button>
          <p><strong>Perkusja</strong> · Przy niskim uderzeniu klepnij się w kolano, a przy jaśniejszym klaśnij. Czy potrafisz robić to na zmianę, gdy dołącza zespół?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Perkusja, potem zespół</span><span class="demo-action">Odtwórz</span></button>
          <p><strong>Fortepian</strong> · Przejdź palcami po stole w rytmie pierwszych czterech dźwięków. Słyszysz, jak kolejna grupa znów zaczyna się niżej?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Fortepian, potem zespół</span><span class="demo-action">Odtwórz</span></button>
        </div>

        <h3>Teraz bez solówki na początek</h3>
        <p>To ten sam miks co na początku. Śledź bas do końca. Czy przy ostatnim dźwięku bas i smyczki poruszają się w tym samym kierunku?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Jeszcze raz cały zespół</span><span class="demo-action">Odtwórz</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Porównaj dwa ostatnie dźwięki</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bas skacze <strong>w górę</strong>. Chwilę później smyczki robią jeszcze jeden krok <strong>w dół</strong>. Odtwórz fragment dwa razy i narysuj dłonią w powietrzu najpierw jeden ruch, potem drugi.</p>
          </div>
        </details>

        <h3>Spróbuj z ulubioną piosenką</h3>
        <p>Wybierz refren, który umiesz zaśpiewać. Za pierwszym razem wystukaj tylko rytm basu. Za drugim zaśpiewaj. Co robi bas, kiedy trzymasz długi dźwięk?</p>
        <p>Kierunek, z którego dochodzi dźwięk, też pomaga odnaleźć instrument. W ćwiczeniu <strong>Scena stereo i Panorama</strong> załóż słuchawki i określ, gdzie między lewą a prawą stroną go słyszysz.</p>
      </div>`,
    cs: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Co si potom zabroukáš?</h2>
        <p class="article-lead">Nech kapelu jednou zahrát. Až bude ticho, zabroukej nebo vyťukej to první, co ti zůstalo v uchu.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Celá kapela</span><span class="demo-action">Přehrát</span></button>
        <p>Byly to čtyři vysoké tóny, které postupně klesají? Potom tvé ucho sledovalo smyčce. Možná tě ale zaujaly rychlé tóny klavíru nebo dunění velkého bubnu.</p>

        <h3>Jeden hlas z mnoha</h3>
        <p>Představ si, že sedíš s přáteli u plného stolu. Všichni mluví přes sebe. Potom zaslechneš své jméno a najednou dokážeš sledovat rozhovor na druhém konci.</p>
        <p>I při poslechu hudby můžeš svou pozornost řídit. Tóny podobné barvy, které zůstávají ve stejné výšce nebo se pohybují po malých krocích, slyšíš snadno jako souvislou linku. Když si ji v duchu zpíváš, často u ní vydržíš.</p>
        <p>Jak teď najít basu? Dej uchu něco, co dokáže znovu poznat. Lauschebär kvůli tomu nechá kapelu na chvíli odmlčet.</p>

        <div class="article-highlight-box">
          <h3>Nejdřív samostatně, potom společně</h3>
          <p>Vyber si nástroj. Po dvou taktech začne znovu a ostatní se přidají. Zůstaň u svého hlasu. Se sluchátky uslyšíš basu často lépe než z reproduktoru telefonu.</p>
          <p><strong>Basa</strong> · Broukej s ní čtyři hluboké tóny. Kam skočí poslední tón?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basa, potom kapela</span><span class="demo-action">Přehrát</span></button>
          <p><strong>Bicí</strong> · Na hluboké „bum“ se plácni do kolena a na jasnější úder tleskni. Zvládneš střídání i s kapelou?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Bicí, potom kapela</span><span class="demo-action">Přehrát</span></button>
          <p><strong>Klavír</strong> · Nech prsty putovat po stole s prvními čtyřmi tóny. Slyšíš, jak další skupina začíná zase níž?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klavír, potom kapela</span><span class="demo-action">Přehrát</span></button>
        </div>

        <h3>Teď bez náskoku</h3>
        <p>Kapela tu hraje přesně jako na začátku. Tentokrát sleduj basu až do konce. Jdou basa a smyčce u posledního tónu stejným směrem?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Kapela ještě jednou</span><span class="demo-action">Přehrát</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Porovnat poslední dva tóny</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Basa skočí <strong>nahoru</strong>. Krátce potom jdou smyčce ještě o krok <strong>dolů</strong>. Přehraj si ukázku dvakrát a rukou kresli do vzduchu nejdřív jeden pohyb, potom druhý.</p>
          </div>
        </details>

        <h3>U tvé oblíbené písně</h3>
        <p>Vyber si refrén, který umíš zpívat. Jednou si ho poslechni a vyťukávej jen rytmus basy. Podruhé zase zpívej. Na kterém místě dělá basa něco zajímavého, zatímco ty držíš dlouhý tón?</p>
        <p>Nástroj ti pomůže najít i směr. V části <strong>Stereo obraz a panorama</strong> uslyšíš se sluchátky, kde mezi levou a pravou stranou hraje.</p>
      </div>`,
    tr: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Aklında ne kalacak?</h2>
        <p class="article-lead">Grubu bir kez dinle. Ses kesilince aklında kalan ilk şeyi mırıldan ya da ritmini parmaklarınla vur.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Tüm grup</span><span class="demo-action">Çal</span></button>
        <p>Giderek pesleşen dört ince ses mi duydun? Öyleyse yaylıları takip ettin. Belki de piyanonun hızlı notaları ya da bas davulun gümbürtüsü dikkatini çekti.</p>

        <h3>Birçok ses arasından biri</h3>
        <p>Arkadaşlarınla kalabalık bir masada oturduğunu düşün. Herkes aynı anda konuşuyor. Birden adını duyuyorsun ve masanın öbür ucundaki konuşmayı takip etmeye başlıyorsun.</p>
        <p>Müzik dinlerken de dikkatini yönlendirebilirsin. Tınıları birbirine benzeyen ve aynı perdede kalan ya da küçük adımlarla ilerleyen sesleri tek bir çizgi olarak algılamak kolaydır. İçinden eşlik etmeye başlayınca genellikle o çizgiyi takip etmeyi sürdürürsün.</p>
        <p>Peki bası nasıl bulacaksın? Kulağına tanıyabileceği bir ipucu ver. Lauschebär grubun geri kalanından biraz ara vermesini istiyor.</p>

        <div class="article-highlight-box">
          <h3>Önce tek başına, sonra birlikte</h3>
          <p>Bir çalgı seç. İki ölçü sonra başa dönecek ve diğerleri de ona katılacak. Seçtiğin çalgıyı takip etmeye devam et. Bası kulaklıkla duymak çoğu zaman telefonun hoparlöründen duymaktan daha kolaydır.</p>
          <p><strong>Bas</strong> · Dört pes sesi mırıldan. Son ses hangi yöne sıçrıyor?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Önce bas, sonra grup</span><span class="demo-action">Çal</span></button>
          <p><strong>Davul</strong> · Derin sesi duyunca dizine vur, daha parlak sesi duyunca ellerini çırp. Grup katılınca da sırayı koruyabiliyor musun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Önce davul, sonra grup</span><span class="demo-action">Çal</span></button>
          <p><strong>Piyano</strong> · İlk dört notayla birlikte parmaklarını masada yürüt. Sonraki nota grubunun yine daha pesten başladığını duyuyor musun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Önce piyano, sonra grup</span><span class="demo-action">Çal</span></button>
        </div>

        <h3>Şimdi doğrudan grupla</h3>
        <p>Başta dinlediğin miksin aynısı. Bası sonuna kadar takip et. Son notaya geçerken bas ve yaylılar aynı yöne mi gidiyor?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Grubu tekrar dinle</span><span class="demo-action">Çal</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Son iki notayı karşılaştır</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bas <strong>yukarı</strong> sıçrıyor. Hemen ardından yaylılar <strong>aşağı</strong> doğru bir adım daha atıyor. Bu bölümü iki kez dinle. Elinle havada önce bir hareketi, sonra diğerini çiz.</p>
          </div>
        </details>

        <h3>En sevdiğin şarkıyla dene</h3>
        <p>Eşlik edebildiğin bir nakarat seç. İlk dinleyişte sadece basın ritmini vur. İkinci seferde sen de söyle. Sen uzun bir sesi tutarken bas ne yapıyor?</p>
        <p>Sesin geldiği yön de çalgıyı bulmana yardımcı olur. <strong>Ses Sahnesi ve Panorama</strong> alıştırmasında kulaklıkla dinleyerek çalgının soldan sağa nerede olduğunu bul.</p>
      </div>`,
    uk: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Що ти наспіваєш?</h2>
        <p class="article-lead">Послухай гурт один раз. Коли западе тиша, наспівай або вистукай перше, що запам’яталося.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Весь гурт</span><span class="demo-action">Грати</span></button>
        <p>Чотири високі звуки, кожен нижчий за попередній? Тоді ти стежиш за струнними. А може, твою увагу привернули швидкі ноти фортепіано чи гупання великого барабана.</p>

        <h3>Один голос серед багатьох</h3>
        <p>Уяви, що ти сидиш із друзями за великим столом. Усі говорять одночасно. Раптом ти чуєш своє ім’я й уже можеш стежити за розмовою на іншому кінці столу.</p>
        <p>Коли слухаєш музику, теж можна спрямовувати увагу. Звуки зі схожим тембром, які лишаються на одній висоті або рухаються малими кроками, легко сприйняти як одну лінію. Коли подумки підспівуєш, то зазвичай і далі стежиш за цією лінією.</p>
        <p>Як же почути бас? Дай вуху щось знайоме, що можна буде впізнати. Lauschebär попросить решту гурту трохи перепочити.</p>

        <div class="article-highlight-box">
          <h3>Спочатку соло, потім разом</h3>
          <p>Вибери інструмент. За два такти він почне спочатку, а інші приєднаються. Стеж далі за своїм інструментом. У навушниках бас часто чути краще, ніж через динамік телефона.</p>
          <p><strong>Бас</strong> · Наспівай чотири низькі звуки. Куди стрибає останній?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Бас, потім гурт</span><span class="demo-action">Грати</span></button>
          <p><strong>Ударні</strong> · На глухий удар плесни по коліну, а на дзвінкіший — у долоні. Чи вдається чергувати їх, коли долучається гурт?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Ударні, потім гурт</span><span class="demo-action">Грати</span></button>
          <p><strong>Фортепіано</strong> · Пройдися пальцями по столу в ритмі перших чотирьох нот. Чуєш, як наступна група знову починається нижче?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Фортепіано, потім гурт</span><span class="demo-action">Грати</span></button>
        </div>

        <h3>А тепер одразу з гуртом</h3>
        <p>Звучить той самий мікс, що й на початку. Стеж за басом до кінця. Чи рухаються бас і струнні в одному напрямку, коли переходять до останньої ноти?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ще раз увесь гурт</span><span class="demo-action">Грати</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Порівняй дві останні ноти</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Бас стрибає <strong>вгору</strong>. За мить струнні роблять іще один крок <strong>униз</strong>. Прослухай уривок двічі й намалюй рукою в повітрі спочатку один рух, потім інший.</p>
          </div>
        </details>

        <h3>Спробуй з улюбленою піснею</h3>
        <p>Вибери приспів, який можеш підспівувати. Першого разу вистукай лише ритм баса. Другого разу підспівуй. Що робить бас, поки ти тягнеш довгу ноту?</p>
        <p>Напрямок звуку теж допомагає знайти інструмент. У вправі «<strong>Стереопанорама</strong>» у навушниках визнач, де між лівим і правим краєм панорами він звучить.</p>
      </div>`,
    ur: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>آپ کیا گنگنائیں گے؟</h2>
        <p class="article-lead">بینڈ کو ایک بار سنیں۔ جیسے ہی خاموشی چھا جائے، جو آواز سب سے پہلے یاد آئے اسے گنگنائیں یا اس کی تال انگلیوں سے بجائیں۔</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>پورا بینڈ</span><span class="demo-action">چلائیں</span></button>
        <p>کیا چار اونچے سُر تھے جو ایک ایک کر کے نیچے آ رہے تھے؟ تو آپ تاروں والے سازوں کی آواز کا پیچھا کر رہے تھے۔ شاید پیانو کے تیز رفتار سُروں یا بڑے ڈرم کی دھمک نے آپ کی توجہ کھینچی ہو۔</p>

        <h3>کئی آوازوں میں سے ایک</h3>
        <p>سوچیں کہ آپ دوستوں کے ساتھ ایک بڑی میز پر بیٹھے ہیں۔ سب ایک ساتھ بول رہے ہیں۔ اچانک آپ کو اپنا نام سنائی دیتا ہے اور آپ میز کے دوسرے سرے پر ہونے والی گفتگو سمجھنے لگتے ہیں۔</p>
        <p>موسیقی سنتے ہوئے بھی آپ اپنی توجہ کسی خاص آواز کی طرف موڑ سکتے ہیں۔ جب سُروں کی آواز کا رنگ ملتا جلتا ہو اور وہ ایک ہی بلندی پر رہیں یا چھوٹے چھوٹے قدموں سے اوپر نیچے ہوں تو وہ ایک ہی سلسلے کی طرح سنائی دیتے ہیں۔ جب آپ دل ہی دل میں اسے گنگنانے لگتے ہیں تو اکثر آپ کی توجہ اسی پر رہتی ہے۔</p>
        <p>پھر بیس کو کیسے پہچانیں؟ پہلے اس کی آواز سے اپنے کان کو آشنا کریں۔ ⁦Lauschebär⁩ باقی بینڈ سے کہے گا کہ ذرا دیر رک جائے۔</p>

        <div class="article-highlight-box">
          <h3>پہلے اکیلا ساز، پھر سب ساتھ</h3>
          <p>ایک ساز چنیں۔ دو میزانوں کے بعد وہ دوبارہ شروع سے بجے گا اور باقی ساز بھی شامل ہو جائیں گے۔ اپنے چنے ہوئے ساز پر توجہ رکھیں۔ اکثر فون کے اسپیکر کی نسبت ہیڈفون پر بیس زیادہ صاف سنائی دیتی ہے۔</p>
          <p><strong>بیس</strong> · چاروں نیچے سُر ساتھ ساتھ گنگنائیں۔ آخری سُر کس طرف چھلانگ لگاتا ہے؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>پہلے بیس، پھر بینڈ</span><span class="demo-action">چلائیں</span></button>
          <p><strong>ڈرم</strong> · بھاری دھمک پر گھٹنے پر ہاتھ ماریں اور تیز کھنک پر تالی بجائیں۔ جب بینڈ ساتھ بجنے لگے تو کیا آپ باری باری یہ دونوں کام کر سکتے ہیں؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>پہلے ڈرم، پھر بینڈ</span><span class="demo-action">چلائیں</span></button>
          <p><strong>پیانو</strong> · پہلے چار سُروں کے ساتھ میز پر انگلیاں چلائیں۔ کیا آپ کو سنائی دیتا ہے کہ اگلا سلسلہ پھر نیچے سے شروع ہوتا ہے؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>پہلے پیانو، پھر بینڈ</span><span class="demo-action">چلائیں</span></button>
        </div>

        <h3>اب شروع سے ہی پورا بینڈ</h3>
        <p>یہ وہی ملی جلی آواز ہے جو آپ نے شروع میں سنی تھی۔ آخر تک بیس پر توجہ رکھیں۔ کیا آخری سُر پر بیس اور تاروں والے ساز ایک ہی سمت میں جاتے ہیں؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>بینڈ دوبارہ سنیں</span><span class="demo-action">چلائیں</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>آخری دو سُروں کا موازنہ کریں</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>بیس کا سُر <strong>اوپر</strong> کی طرف چھلانگ لگاتا ہے۔ ذرا دیر بعد تاروں والے ساز ایک قدم اور <strong>نیچے</strong> جاتے ہیں۔ اس حصے کو دو بار سنیں اور ہاتھ سے ہوا میں پہلے ایک حرکت بنائیں، پھر دوسری۔</p>
          </div>
        </details>

        <h3>اپنے پسندیدہ گانے کے ساتھ آزمائیں</h3>
        <p>کوئی ایسا مکھڑا چنیں جو آپ ساتھ گا سکتے ہوں۔ پہلی بار صرف بیس کی تال تھپتھپائیں۔ دوسری بار ساتھ گائیں۔ جب آپ ایک سُر کو دیر تک کھینچتے ہیں تو بیس کیا کرتی ہے؟</p>
        <p>آواز کی سمت بھی ساز کو پہچاننے میں مدد دیتی ہے۔ «<strong>ساؤنڈ اسٹیج اور پینوراما</strong>» کی مشق میں ہیڈفون لگا کر سنیں کہ ساز کی آواز بائیں اور دائیں کے درمیان کہاں سے آ رہی ہے۔</p>
      </div>`,
    ar: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>ماذا ستدندن؟</h2>
        <p class="article-lead">استمع إلى الفرقة مرة واحدة. حين يسود الصمت، دندن أو انقر بأصابعك أول ما علق في ذهنك.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>الفرقة كاملة</span><span class="demo-action">تشغيل</span></button>
        <p>هل كانت أربع نغمات حادة تزداد غلظًا واحدة تلو الأخرى؟ إذن كنت تتابع الوتريات. وربما لفتت انتباهك نغمات البيانو السريعة أو دقات الطبل الكبير العميقة.</p>

        <h3>صوت واحد بين أصوات كثيرة</h3>
        <p>تخيّل أنك تجلس مع أصدقائك حول مائدة مزدحمة. يتكلم الجميع في الوقت نفسه. فجأة تسمع اسمك فتستطيع متابعة الحديث عند الطرف الآخر من المائدة.</p>
        <p>يمكنك توجيه انتباهك عند سماع الموسيقى أيضًا. يسهل أن تسمع النغمات كخط واحد متصل إذا تشابه لونها الصوتي وبقيت على الارتفاع نفسه أو تحركت بخطوات صغيرة. وحين تبدأ بدندنة ذلك الخط في سرّك، غالبًا ما تواصل تتبّعه.</p>
        <p>فكيف تميّز الباص؟ أعطِ أذنك شيئًا تتعرّف إليه لاحقًا. سيطلب ⁦Lauschebär⁩ من بقية الفرقة التوقف قليلًا.</p>

        <div class="article-highlight-box">
          <h3>أولًا بمفردها ثم مع الفرقة</h3>
          <p>اختر آلة. بعد مازورتين تبدأ من جديد وتنضم إليها بقية الآلات. واصل تتبّع آلتك. غالبًا ما تسمع الباص بسماعات الرأس أوضح مما تسمعه عبر مكبّر الهاتف.</p>
          <p><strong>الباص</strong> · دندن مع النغمات الأربع الغليظة. في أي اتجاه تقفز النغمة الأخيرة؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>الباص ثم الفرقة</span><span class="demo-action">تشغيل</span></button>
          <p><strong>الطبول</strong> · اضرب بيدك على ركبتك مع الدقة العميقة وصفّق مع الدقة الأكثر حدة. هل تستطيع مواصلة التناوب حين تنضم الفرقة؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>الطبول ثم الفرقة</span><span class="demo-action">تشغيل</span></button>
          <p><strong>البيانو</strong> · حرّك أصابعك كأنها تمشي على المائدة مع النغمات الأربع الأولى. هل تسمع كيف تبدأ المجموعة التالية من نغمة أخفض من جديد؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>البيانو ثم الفرقة</span><span class="demo-action">تشغيل</span></button>
        </div>

        <h3>الآن من دون مقدمة منفردة</h3>
        <p>هذا هو المزيج نفسه الذي سمعته في البداية. تابع الباص حتى النهاية. هل يتحرك الباص والوتريات في الاتجاه نفسه عند الانتقال إلى النغمة الأخيرة؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>الفرقة مرة أخرى</span><span class="demo-action">تشغيل</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>قارن بين النغمتين الأخيرتين</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>يقفز الباص <strong>إلى أعلى</strong>. وبعده بلحظة تخطو الوتريات خطوة أخرى <strong>إلى أسفل</strong>. شغّل المقطع مرتين وارسم بيدك في الهواء الحركة الأولى ثم الثانية.</p>
          </div>
        </details>

        <h3>جرّب مع أغنيتك المفضلة</h3>
        <p>اختر لازمة تستطيع غناءها. في المرة الأولى انقر إيقاع الباص وحده. وفي الثانية غنِّ مع الأغنية. ماذا يفعل الباص وأنت تمدّ نغمة طويلة؟</p>
        <p>يساعدك اتجاه الصوت أيضًا على تمييز الآلة. في تمرين «<strong>المجال الستيريو والبانوراما</strong>» استخدم سماعات الرأس وحدّد موضع صوت الآلة بين اليسار واليمين.</p>
      </div>`,
    sv: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Vad kommer du att nynna?</h2>
        <p class="article-lead">Lyssna på bandet en gång. När det blir tyst kan du nynna eller knacka det första som fastnade.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hela bandet</span><span class="demo-action">Spela</span></button>
        <p>Var det fyra ljusa toner som blev allt lägre? Då följde du stråkarna. Kanske fastnade du i stället för de snabba pianotonerna eller dunket från bastrumman.</p>

        <h3>En röst bland många</h3>
        <p>Tänk dig att du sitter med vänner vid ett fullsatt bord. Alla pratar i munnen på varandra. Så hör du ditt namn och kan plötsligt följa samtalet i andra änden av bordet.</p>
        <p>Du kan styra din uppmärksamhet även när du lyssnar på musik. Toner med liknande klangfärg som ligger kvar på samma tonhöjd eller rör sig i små steg hör du lätt som en sammanhängande linje. När du sjunger med tyst för dig själv brukar du fortsätta följa den.</p>
        <p>Hur hittar du basen? Ge örat något att känna igen. Lauschebär ber resten av bandet att ta en kort paus.</p>

        <div class="article-highlight-box">
          <h3>Först ensam, sedan tillsammans</h3>
          <p>Välj ett instrument. Efter två takter börjar det om och de andra spelar med. Fortsätt följa ditt instrument. Med hörlurar hör du ofta basen bättre än genom mobilens högtalare.</p>
          <p><strong>Bas</strong> · Nynna med i de fyra låga tonerna. Åt vilket håll hoppar den sista tonen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, sedan band</span><span class="demo-action">Spela</span></button>
          <p><strong>Trummor</strong> · Klappa på knät vid det djupa dunket och i händerna vid det ljusare slaget. Kan du fortsätta växla när bandet kommer in?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trummor, sedan band</span><span class="demo-action">Spela</span></button>
          <p><strong>Piano</strong> · Låt fingrarna gå över bordet i takt med de fyra första tonerna. Hör du hur nästa grupp börjar längre ner igen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, sedan band</span><span class="demo-action">Spela</span></button>
        </div>

        <h3>Nu utan försprång</h3>
        <p>Här är samma mix som i början. Följ basen ända till slutet. Går basen och stråkarna åt samma håll på sista tonen?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hör bandet igen</span><span class="demo-action">Spela</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Jämför de två sista tonerna</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Basen hoppar <strong>uppåt</strong>. Strax efter tar stråkarna ännu ett steg <strong>nedåt</strong>. Spela upp avsnittet två gånger och rita först den ena rörelsen i luften med handen och sedan den andra.</p>
          </div>
        </details>

        <h3>Prova med din favoritlåt</h3>
        <p>Välj en refräng du kan sjunga med i. Lyssna en gång och knacka bara basens rytm. Sjung med andra gången. Vad gör basen medan du håller ut en lång ton?</p>
        <p>Ljudets riktning kan också hjälpa dig att hitta ett instrument. I <strong>Stereobild och panorama</strong> hör du med hörlurar var det ligger mellan vänster och höger.</p>
      </div>`,
    el: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Πείραμα ακρόασης</span>
        <h2>Τι θα σιγοτραγουδήσεις;</h2>
        <p class="article-lead">Άκου το συγκρότημα μία φορά. Μόλις σταματήσει η μουσική, σιγοτραγούδησε ή χτύπα ρυθμικά με τα δάχτυλα το πρώτο πράγμα που σου έμεινε.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Όλο το συγκρότημα</span><span class="demo-action">Αναπαραγωγή</span></button>
        <p>Ήταν τέσσερις ψηλές νότες που κατέβαιναν όλο και πιο χαμηλά; Τότε ακολούθησες τα έγχορδα. Ίσως πάλι να σου τράβηξαν την προσοχή οι γρήγορες νότες του πιάνου ή ο βαθύς χτύπος της μπότας.</p>

        <h3>Μια φωνή ανάμεσα σε πολλές</h3>
        <p>Φαντάσου ότι κάθεσαι με φίλους σε ένα μεγάλο τραπέζι. Όλοι μιλούν ταυτόχρονα. Ακούς το όνομά σου και ξαφνικά μπορείς να παρακολουθήσεις τη συζήτηση στην άλλη άκρη του τραπεζιού.</p>
        <p>Και στη μουσική μπορείς να κατευθύνεις την προσοχή σου. Ήχους με παρόμοια χροιά που μένουν στο ίδιο ύψος ή κινούνται με μικρά βήματα τους ακούς εύκολα σαν ενιαία γραμμή. Όταν αρχίζεις να την τραγουδάς από μέσα σου, συνήθως συνεχίζεις να την ακολουθείς.</p>
        <p>Πώς θα βρεις το μπάσο; Δώσε στο αυτί σου κάτι που θα αναγνωρίσει. Ο Lauschebär ζητά από τους υπόλοιπους να κάνουν ένα μικρό διάλειμμα.</p>

        <div class="article-highlight-box">
          <h3>Πρώτα σόλο, μετά όλοι μαζί</h3>
          <p>Διάλεξε ένα όργανο. Μετά από δύο μέτρα ξεκινά από την αρχή και μπαίνουν και τα υπόλοιπα. Συνέχισε να ακολουθείς το όργανό σου. Με ακουστικά ακούς συχνά το μπάσο καλύτερα απ’ ό,τι από το ηχείο του κινητού.</p>
          <p><strong>Μπάσο</strong> · Σιγοτραγούδησε τις τέσσερις χαμηλές νότες. Προς τα πού πηδά η τελευταία;</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Μπάσο, μετά όλοι</span><span class="demo-action">Αναπαραγωγή</span></button>
          <p><strong>Ντραμς</strong> · Στον βαθύ χτύπο χτύπα το γόνατό σου και στον πιο λαμπερό χτύπα παλαμάκια. Μπορείς να συνεχίσεις εναλλάξ όταν μπουν και οι άλλοι;</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Ντραμς, μετά όλοι</span><span class="demo-action">Αναπαραγωγή</span></button>
          <p><strong>Πιάνο</strong> · Περπάτησε με τα δάχτυλα πάνω στο τραπέζι στον ρυθμό των τεσσάρων πρώτων νοτών. Ακούς πώς η επόμενη ομάδα ξεκινά πάλι πιο χαμηλά;</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Πιάνο, μετά όλοι</span><span class="demo-action">Αναπαραγωγή</span></button>
        </div>

        <h3>Τώρα χωρίς το αρχικό σόλο</h3>
        <p>Άκου την ίδια μίξη με την αρχή. Ακολούθησε το μπάσο μέχρι το τέλος. Στην τελευταία νότα κινούνται το μπάσο και τα έγχορδα προς την ίδια κατεύθυνση;</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ξανά όλο το συγκρότημα</span><span class="demo-action">Αναπαραγωγή</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Σύγκρινε τις δύο τελευταίες νότες</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Το μπάσο κάνει άλμα προς τα <strong>πάνω</strong>. Αμέσως μετά τα έγχορδα κάνουν άλλο ένα βήμα προς τα <strong>κάτω</strong>. Άκου το απόσπασμα δύο φορές και σχεδίασε με το χέρι στον αέρα πρώτα τη μία κίνηση και μετά την άλλη.</p>
          </div>
        </details>

        <h3>Δοκίμασε με το αγαπημένο σου τραγούδι</h3>
        <p>Διάλεξε ένα ρεφρέν που μπορείς να τραγουδήσεις. Την πρώτη φορά χτύπα μόνο τον ρυθμό του μπάσου. Τη δεύτερη τραγούδησε κι εσύ. Τι κάνει το μπάσο όσο κρατάς μια μεγάλη νότα;</p>
        <p>Η κατεύθυνση του ήχου σε βοηθά επίσης να εντοπίσεις ένα όργανο. Στην άσκηση «<strong>Ηχητικός χώρος και πανόραμα</strong>» φόρεσε ακουστικά και βρες πού ακούγεται ανάμεσα στο αριστερό και το δεξί άκρο.</p>
      </div>`,
    fi: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Mitä hyräilet perässä?</h2>
        <p class="article-lead">Anna bändin soittaa kerran. Kun se hiljenee, hyräile tai taputa ensimmäinen asia, joka jäi korvaasi.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Koko bändi</span><span class="demo-action">Soita</span></button>
        <p>Olivatko ne neljä korkeaa säveltä, jotka laskivat joka kerta? Silloin seurasit jousia. Ehkä korvaasi tarttuivat sen sijaan pianon nopeat sävelet tai basarin kumahdus.</p>

        <h3>Yksi ääni monen joukossa</h3>
        <p>Kuvittele istuvasi täydessä pöydässä ystävien kanssa. Kaikki puhuvat yhtä aikaa. Sitten kuulet nimesi, ja yhtäkkiä pystyt seuraamaan keskustelua pöydän toisessa päässä.</p>
        <p>Myös musiikissa voit siirtää huomiotasi. Kun sävelillä on sama sointiväri ja ne pysyvät samalla korkeudella tai liikkuvat pienin askelin, ne on helppo kuulla yhtenä linjana. Kun alat laulaa mielessäsi mukana, pysyt yleensä siinä.</p>
        <p>Miten siis löydät basson? Anna korvallesi jotain tunnistettavaa. Lauschebär pyytää muuta bändiä pitämään hetken taukoa.</p>

        <div class="article-highlight-box">
          <h3>Ensin yksin, sitten yhdessä</h3>
          <p>Valitse soitin. Kahden tahdin jälkeen se alkaa alusta ja muut tulevat mukaan. Pysy omassa äänessäsi. Kuulokkeilla basson voi kuulla paremmin kuin puhelimen kaiuttimesta.</p>
          <p><strong>Basso</strong> · Hyräile mukana neljää matalaa säveltä. Mihin suuntaan viimeinen sävel hyppää?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basso, sitten bändi</span><span class="demo-action">Soita</span></button>
          <p><strong>Rummut</strong> · Taputa polvea matalalla kumahduksella ja lyö kädet yhteen kirkkaammalla lyönnillä. Pystytkö jatkamaan vuorottelua, kun bändi tulee mukaan?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Rummut, sitten bändi</span><span class="demo-action">Soita</span></button>
          <p><strong>Piano</strong> · Kävelytä sormiasi pöydällä neljän ensimmäisen sävelen tahdissa. Kuuletko, miten seuraava ryhmä alkaa taas matalammalta?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, sitten bändi</span><span class="demo-action">Soita</span></button>
        </div>

        <h3>Nyt ilman etumatkaa</h3>
        <p>Tässä on sama miksaus kuin alussa. Seuraa bassoa koko ajan. Liikkuvatko basso ja jouset viimeisellä sävelellään samaan suuntaan?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Kuuntele bändi uudelleen</span><span class="demo-action">Soita</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vertaa kahta viimeistä säveltä</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Basso hyppää <strong>ylös</strong>. Hetkeä myöhemmin jouset ottavat vielä askelen <strong>alas</strong>. Soita katkelma kahdesti ja piirrä liikkeet kädelläsi ilmaan, yksi kerrallaan.</p>
          </div>
        </details>

        <h3>Kokeile lempikappaleellasi</h3>
        <p>Valitse kertosäe, jonka osaat laulaa mukana. Kuuntele kerran ja taputa vain basson rytmi. Laula toisella kerralla mukana. Missä basso tekee jotain kiinnostavaa sillä aikaa, kun pidät pitkää säveltä?</p>
        <p>Myös suunta voi auttaa erottamaan soittimen. Harjoituksessa <strong>Äänikuva ja panorointi</strong> kuuntelet kuulokkeilla, missä kohdassa vasemman ja oikean välissä soitin on.</p>
      </div>`,
    pt: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>O que você vai repetir?</h2>
        <p class="article-lead">Deixe a banda tocar uma vez. Quando ficar em silêncio, murmure ou bata a primeira coisa que ficou no seu ouvido.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>A banda inteira</span><span class="demo-action">Tocar</span></button>
        <p>Foram quatro notas agudas, cada uma mais grave que a anterior? Você seguiu as cordas. Talvez tenham sido as notas rápidas do piano ou a batida grave do bumbo.</p>

        <h3>Uma voz entre muitas</h3>
        <p>Imagine uma mesa cheia de amigos. Todo mundo fala ao mesmo tempo. Aí você ouve o seu nome e, de repente, consegue acompanhar a conversa na outra ponta.</p>
        <p>Na música, também dá para mudar o foco da atenção. Quando as notas têm o mesmo timbre e ficam na mesma altura ou andam em passos pequenos, é fácil ouvi-las como uma linha só. E, quando você começa a cantar junto na cabeça, costuma ficar com ela.</p>
        <p>Então, como encontrar o baixo? Dê ao ouvido algo que ele reconheça. O Lauschebär pede ao resto da banda que espere um momento.</p>

        <div class="article-highlight-box">
          <h3>Primeiro sozinho, depois juntos</h3>
          <p>Escolha um instrumento. Depois de dois compassos, ele recomeça, e os outros entram. Fique com a sua voz. Com fones, o baixo pode ser mais fácil de ouvir que no alto-falante do celular.</p>
          <p><strong>Baixo</strong> · Murmure junto as quatro notas graves. Para que lado vai o salto da última?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Baixo, depois banda</span><span class="demo-action">Tocar</span></button>
          <p><strong>Bateria</strong> · Bata no joelho com o golpe grave e bata palma no golpe mais claro. Você consegue continuar alternando quando a banda entra?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Bateria, depois banda</span><span class="demo-action">Tocar</span></button>
          <p><strong>Piano</strong> · Caminhe com os dedos sobre a mesa nas quatro primeiras notas. Você ouve que o próximo grupo recomeça mais grave?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, depois banda</span><span class="demo-action">Tocar</span></button>
        </div>

        <h3>Agora sem ajuda</h3>
        <p>Aqui está a mesma mixagem do começo. Siga o baixo até o fim. Na última nota, o baixo e as cordas se movem na mesma direção?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ouvir a banda de novo</span><span class="demo-action">Tocar</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comparar as duas últimas notas</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>O baixo salta <strong>para cima</strong>. Pouco depois, as cordas dão mais um passo <strong>para baixo</strong>. Toque o trecho duas vezes e desenhe cada movimento no ar com a mão, um de cada vez.</p>
          </div>
        </details>

        <h3>Experimente com a sua música favorita</h3>
        <p>Escolha um refrão que você sabe cantar. Na primeira vez, só bata o ritmo do baixo. Na segunda, cante junto. Onde o baixo faz algo interessante enquanto você segura uma nota longa?</p>
        <p>A direção também ajuda a destacar um instrumento. Em <strong>Palco sonoro e panorama</strong>, use fones para descobrir onde ele está entre esquerda e direita.</p>
      </div>`,
    ja: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>最初に口ずさむのは、何？</h2>
        <p class="article-lead">バンドの演奏を、1回鳴らしましょう。静かになったら、最初に耳に残ったものを、ハミングするか叩いてみます。</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>バンド全体</span><span class="demo-action">再生</span></button>
        <p>だんだん低くなる、4つの高い音でしたか？ それならストリングスを追っていました。ピアノのすばやい音や、キックドラムの低い音が耳に残ったかもしれません。</p>

        <h3>たくさんの声の中の、1つの声</h3>
        <p>友だちと、にぎやかなテーブルに座っているところを思い浮かべてください。みんなが同時に話しています。そのとき、自分の名前が聞こえると、急に、いちばん端の会話も追えるようになります。</p>
        <p>音楽でも、注意を移すことができます。音色が同じで、同じ高さか、小さな歩みで動く音は、1本の線として聞こえやすくなります。頭の中でいっしょに歌い始めると、その線についていきやすくなります。</p>
        <p>では、ベースはどう見つける？ 耳に目印をあげましょう。Lauschebärが、ほかの楽器に少しの間休んでもらいます。</p>

        <div class="article-highlight-box">
          <h3>まずソロで、次にみんなで</h3>
          <p>楽器を1つ選びましょう。2小節のあと、もう一度始まって、ほかの楽器も加わります。自分の声部についていきましょう。スマートフォンのスピーカーより、ヘッドホンのほうがベースを聴き取りやすくなります。</p>
          <p><strong>ベース</strong> · 4つの低い音をいっしょにハミングしましょう。最後の音は、どちらへ跳びますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>ベース、次にバンド</span><span class="demo-action">再生</span></button>
          <p><strong>ドラム</strong> · 低い音で膝を叩き、明るい音で手を叩きましょう。バンドが加わっても、交互に続けられますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>ドラム、次にバンド</span><span class="demo-action">再生</span></button>
          <p><strong>ピアノ</strong> · 最初の4つの音に合わせて、指を机の上で歩かせましょう。次のまとまりが、また低いところから始まるのが聞こえますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>ピアノ、次にバンド</span><span class="demo-action">再生</span></button>
        </div>

        <h3>今度は、目印なしで</h3>
        <p>はじめに聴いたのと同じミックスです。最後までベースを追いましょう。ベースとストリングスは、最後の音で同じ方向へ動きますか？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>もう一度バンドを聴く</span><span class="demo-action">再生</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>最後の2つの音を比べる</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>ベースは<strong>上へ</strong>跳びます。少しあとに、ストリングスがもう1歩<strong>下へ</strong>進みます。例を2回鳴らして、それぞれの動きを、1つずつ手で空中に描いてみましょう。</p>
          </div>
        </details>

        <h3>好きな曲で試してみる</h3>
        <p>いっしょに歌えるサビを選びます。1回目は、ベースのリズムだけを叩きます。2回目は、いっしょに歌います。自分が長い音を伸ばしている間、ベースがおもしろい動きをするのはどこですか？</p>
        <p>方向も、楽器を聴き取る助けになります。<strong>ステレオ音場と定位</strong>の練習では、ヘッドホンで、楽器が左右のどこにあるかを聴き分けます。</p>
      </div>`,
    ko: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>무엇을 바로 따라 흥얼거리게 되나요?</h2>
        <p class="article-lead">밴드를 한 번 들어 보세요. 조용해지면 귀에 가장 먼저 남은 것을 흥얼거리거나 두드려 보세요.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>밴드 전체</span><span class="demo-action">재생</span></button>
        <p>조금씩 낮아지는 높은 음 네 개였나요? 그렇다면 현악기를 따라간 거예요. 빠른 피아노 음이나 큰 북의 쿵쿵거림에 끌렸을지도 몰라요.</p>

        <h3>많은 소리 가운데 하나</h3>
        <p>친구들과 북적이는 식탁에 앉아 있다고 떠올려 보세요. 모두가 한꺼번에 떠들어요. 그때 내 이름이 들리면, 갑자기 식탁 끝의 이야기를 따라갈 수 있어요.</p>
        <p>음악을 들을 때도 주의를 옮길 수 있어요. 음색이 비슷하고 같은 높이에 머물거나 작은 걸음으로 움직이는 음은 하나로 이어진 선처럼 들리기 쉬워요. 마음속으로 벌써 따라 부르고 있다면 그 선에 계속 머물 때가 많아요.</p>
        <p>그러면 베이스는 어떻게 찾을까요? 귀가 알아볼 만한 것을 주세요. 라쿤이 그동안 밴드를 잠깐 쉬게 해요.</p>

        <div class="article-highlight-box">
          <h3>먼저 따로, 그다음 함께</h3>
          <p>악기 하나를 고르세요. 두 마디가 지나면 처음부터 다시 시작하고 다른 악기도 함께 연주해요. 고른 소리에 계속 머무르세요. 베이스는 휴대폰 스피커보다 헤드폰으로 더 잘 들릴 때가 많아요.</p>
          <p><strong>베이스</strong> · 낮은 음 네 개를 함께 흥얼거리세요. 마지막 음은 어디로 뛰나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>베이스, 그다음 밴드</span><span class="demo-action">재생</span></button>
          <p><strong>드럼</strong> · 낮게 쿵 할 때는 무릎을, 더 밝은 소리에는 손뼉을 치세요. 밴드와 함께여도 바꿔 칠 수 있나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>드럼, 그다음 밴드</span><span class="demo-action">재생</span></button>
          <p><strong>피아노</strong> · 처음 네 음에 맞춰 손가락으로 책상 위를 걸어가 보세요. 다음 묶음이 다시 낮게 시작하는 것이 들리나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>피아노, 그다음 밴드</span><span class="demo-action">재생</span></button>
        </div>

        <h3>이제 미리 듣기 없이</h3>
        <p>밴드가 처음과 똑같이 연주해요. 이번에는 끝까지 베이스를 따라가세요. 마지막 음에서 베이스와 현악기는 같은 쪽으로 가나요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>밴드 한 번 더</span><span class="demo-action">재생</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>마지막 두 음 비교하기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>베이스는 <strong>위로</strong> 뛰어요. 바로 이어서 현악기는 한 걸음 더 <strong>아래로</strong> 내려가요. 이 부분을 두 번 재생하고, 손으로 먼저 한 움직임을, 그다음 다른 움직임을 허공에 그려 보세요.</p>
          </div>
        </details>

        <h3>좋아하는 노래에서는</h3>
        <p>따라 부를 수 있는 후렴을 고르세요. 한 번 들으면서 베이스의 리듬만 두드리세요. 두 번째에는 다시 따라 부르세요. 긴 음을 부르는 동안 베이스가 재미있는 일을 하는 곳은 어디인가요?</p>
        <p>방향도 악기를 다시 찾는 데 도움이 돼요. <strong>스테레오 이미지와 패닝</strong>에서는 헤드폰으로 악기가 왼쪽과 오른쪽 사이 어디에 있는지 들을 수 있어요.</p>
      </div>`,
    hu: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Mit fogsz elsőként utánadúdolni?</h2>
        <p class="article-lead">Hagyd játszani egyszer a zenekart. Amikor csend lesz, dúdold vagy kopogd el az elsőt, ami a füledben maradt.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Az egész zenekar</span><span class="demo-action">Lejátszás</span></button>
        <p>Négy magas hang volt, amely egyre mélyebbre lép? Akkor a vonósokat követted. De az is lehet, hogy a gyors zongorahangok vagy a nagydob dübörgése ragadott meg.</p>

        <h3>Egy szólam a sok közül</h3>
        <p>Képzeld el, hogy barátokkal ülsz egy zsúfolt asztalnál. Mindenki egyszerre beszél. Aztán meghallod a nevedet, és hirtelen követni tudod a beszélgetést az asztal másik végén.</p>
        <p>Zenehallgatás közben is irányíthatod a figyelmedet. A hasonló hangszínű hangokat, amelyek azonos magasságban maradnak vagy kis lépésekben mozognak, könnyen összefüggő vonalnak hallod. Ha belül már vele énekelsz, gyakran vele is maradsz.</p>
        <p>Hogyan találod meg hát a basszust? Adj a fülednek valamit, amit felismerhet. Lauschebär ehhez rövid időre elhallgattatja a zenekart.</p>

        <div class="article-highlight-box">
          <h3>Előbb egyedül, aztán együtt</h3>
          <p>Válassz egy hangszert. Két ütem után elölről kezdi, és a többiek is belépnek. Maradj a saját szólamodnál. Fejhallgatóval a basszust gyakran jobban hallod, mint a telefon hangszóróján.</p>
          <p><strong>Basszus</strong> · Dúdold a négy mély hangot. Merre ugrik az utolsó hang?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basszus, aztán zenekar</span><span class="demo-action">Lejátszás</span></button>
          <p><strong>Dob</strong> · A mély dobbanásra üss a térdedre, a világosabb ütésre tapsolj. A zenekarral együtt is sikerül a váltás?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Dob, aztán zenekar</span><span class="demo-action">Lejátszás</span></button>
          <p><strong>Zongora</strong> · Járasd végig az ujjaidat az asztalon az első négy hanggal. Hallod, hogy a következő csoport megint mélyebbről indul?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Zongora, aztán zenekar</span><span class="demo-action">Lejátszás</span></button>
        </div>

        <h3>Most előny nélkül</h3>
        <p>Itt a zenekar pontosan úgy játszik, mint az elején. Ezúttal kövesd a basszust a végéig. Az utolsó hangnál ugyanabba az irányba megy a basszus és a vonósok?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>A zenekar még egyszer</span><span class="demo-action">Lejátszás</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Az utolsó két hang összehasonlítása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>A basszus <strong>felfelé</strong> ugrik. Nem sokkal később a vonósok még egyet lépnek <strong>lefelé</strong>. Játszd le kétszer a részletet, és rajzold a kezeddel a levegőbe előbb az egyik, aztán a másik mozgást.</p>
          </div>
        </details>

        <h3>A kedvenc dalodnál</h3>
        <p>Válassz egy refrént, amelyet te is tudsz énekelni. Hallgasd meg egyszer, és közben csak a basszus ritmusát kopogd. Másodszorra énekelj megint. Hol csinál a basszus valami izgalmasat, miközben te hosszú hangot tartasz?</p>
        <p>Az irány is segíthet újra megtalálni egy hangszert. A <strong>Sztereókép és panoráma</strong> gyakorlatban fejhallgatóval hallod, hol játszik a bal és a jobb oldal között.</p>
      </div>`
  }))
});
