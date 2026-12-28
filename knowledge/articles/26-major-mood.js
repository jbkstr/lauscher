// Lauscher • Wissen – articles/26-major-mood
"use strict";

registerArticle({
  id: "art-major-mood",
  icon: articleIcon("cat-chords"),
  badgeClass: "badge-lilac",
  title: text({
    "de": "Warum klingt Dur manchmal traurig?",
    "en": "Why can a major key sound sad?",
    "fr": "Pourquoi le majeur sonne-t-il parfois triste ?",
    "es": "¿Por qué a veces suena triste el modo mayor?",
    "it": "Perché il modo maggiore a volte suona triste?",
    "nl": "Waarom klinkt majeur soms verdrietig?",
    "da": "Hvorfor kan dur høres trist ud?",
    "no": "Hvorfor kan dur høres trist ut?",
    "pl": "Dlaczego dur czasem brzmi smutno?",
    "cs": "Proč dur někdy zní smutně?",
    "tr": "Majör bazen neden hüzünlü gelir?",
    "uk": "Чому мажор іноді звучить сумно?",
    "ur": "میجر کبھی کبھی اداس کیوں لگتا ہے؟",
    "ar": "لماذا يبدو السلم الكبير حزينًا أحيانًا؟",
    "sv": "Varför låter dur ibland sorgligt?",
    "el": "Γιατί η μείζονα ακούγεται κάποιες φορές λυπητερή;",
    fi: "Miksi duuri voi kuulostaa surulliselta?",
    pt: "Por que uma música em maior pode soar triste?",
    ja: "長調なのに、なぜ悲しく聞こえる？",
    ko: "장조는 왜 가끔 슬프게 들릴까요?",
    hu: "Miért hangzik a dúr néha szomorúnak?"
  }),
  subtitle: text({
    "de": "Vier Akkorde, drei Fassungen. Was machen Tempo und Melodie mit der Stimmung?",
    "en": "Four chords, three versions. How do tempo and melody change the mood?",
    "fr": "Quatre accords, trois versions. Comment le tempo et la mélodie changent-ils l’ambiance ?",
    "es": "Cuatro acordes, tres versiones. ¿Cómo influyen el tempo y la melodía en lo que sientes?",
    "it": "Quattro accordi, tre versioni. Come cambia l’atmosfera con il tempo e la melodia?",
    "nl": "Vier akkoorden, drie versies. Wat doen tempo en melodie met de sfeer?",
    "da": "Fire akkorder, tre versioner. Hvad gør tempo og melodi med stemningen?",
    "no": "Fire akkorder, tre versjoner. Hva gjør tempo og melodi med stemningen?",
    "pl": "Cztery akordy, trzy wersje. Jak tempo i melodia wpływają na nastrój?",
    "cs": "Čtyři akordy, tři verze. Co udělá s náladou tempo a melodie?",
    "tr": "Dört akor, üç yorum. Tempo ve melodi müziğin havasını nasıl değiştirir?",
    "uk": "Чотири акорди, три версії. Як темп і мелодія змінюють настрій?",
    "ur": "چار کورڈ، تین انداز۔ رفتار اور دھن سے موسیقی کا تاثر کیسے بدلتا ہے؟",
    "ar": "أربعة تآلفات وثلاث نسخ. كيف تؤثر السرعة واللحن في إحساسك بالموسيقى؟",
    "sv": "Fyra ackord, tre versioner. Hur påverkar tempo och melodi stämningen?",
    "el": "Τέσσερις συγχορδίες, τρεις εκδοχές. Πώς αλλάζουν το τέμπο και η μελωδία τη διάθεση;",
    fi: "Neljä sointua, kolme versiota. Miten tempo ja melodia muuttavat tunnelmaa?",
    pt: "Quatro acordes, três versões. Como andamento e melodia mudam o clima?",
    ja: "4つのコード、3つのバージョン。テンポとメロディで気分はどう変わる？",
    ko: "네 코드, 세 가지 버전. 빠르기와 멜로디는 분위기를 어떻게 바꿀까요?",
    hu: "Négy akkord, három változat. Mit tesz a tempó és a dallam a hangulattal?"
  }),
  tag: text({
    "de": "Dur & Gefühl",
    "en": "Major keys & mood",
    "fr": "Majeur et émotions",
    "es": "Modo mayor y emociones",
    "it": "Modo maggiore ed emozioni",
    "nl": "Majeur en gevoel",
    "da": "Dur og følelser",
    "no": "Dur og følelser",
    "pl": "Dur i emocje",
    "cs": "Dur a emoce",
    "tr": "Majör ve duygular",
    "uk": "Мажор і почуття",
    "ur": "میجر اور احساس",
    "ar": "السلم الكبير والمشاعر",
    "sv": "Dur och känslor",
    "el": "Μείζονα και συναίσθημα",
    fi: "Duuri ja tunne",
    pt: "Maior e emoção",
    ja: "長調と気分",
    ko: "장조와 감정",
    hu: "Dúr és érzelem"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hörversuch</span>
        <h2>Wiedersehen oder Abschied?</h2>
        <p class="article-lead">Zwei Menschen winken sich am Bahnsteig zu. Kommt der Zug gerade an oder fährt er ab? Hör dir beide Fassungen an. Welche passt für dich zu welcher Szene?</p>

        <div class="article-highlight-box">
          <h3>Was ändert sich beim zweiten Mal?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Zügig</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsam</button>
          </div>
        </div>

        <p>In beiden Fassungen hörst du <strong>C-Dur, F-Dur, G-Dur und wieder C-Dur</strong>. Sogar die höchsten Töne steigen genau gleich an. In B dauert es aber zweieinhalbmal so lange, bis der nächste Akkord kommt. Sing den höchsten Ton mit. Spürst du beim dritten Akkord, wie lange du auf den letzten Ton wartest?</p>

        <h3>Was verrät dir das Wort „Dur“?</h3>
        <p>Spielst du C, E und G zusammen, hörst du einen C-Dur-Dreiklang. Das E liegt eine große Terz über dem C. Daran erkennst du hier Dur. Ob die Musik auf dich fröhlich, ruhig oder wehmütig wirkt, hängt auch davon ab, <strong>wie sich die Töne bewegen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Folge jetzt dem höchsten Ton</h3>
          <p>Vergleiche B und C. Beide sind gleich langsam. Summ erst die eine Linie mit, dann die andere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Aufwärts</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Abwärts</button>
          </div>
        </div>

        <p>In B steigt die Oberstimme Schritt für Schritt zum Grundton hinauf <strong>(G – A – H – C)</strong>. In C sinkt sie <strong>(C – A – G – E)</strong>. Alle übrigen Stimmen bleiben gleich. Die fallende Linie kann wie ein Seufzer klingen. Vielleicht hörst du darin auch Erleichterung.</p>
        <p>Probier das mit deiner Stimme aus. Sag zweimal „Bis bald“, einmal schnell und mit steigender Stimme, dann langsam und mit sinkender Stimme. Beim zweiten Mal klingt vielleicht schon ein bisschen Abschied mit. Solche vertrauten Bewegungen können wir auch in einer Melodie hören.</p>
        <h3>Zurück an den Bahnsteig</h3>
        <p>Spiel C noch einmal und stell dir vor, jemand steigt endlich aus dem Zug. Dann hör dieselbe Fassung zum Bild des abfahrenden Zuges. Ändert sich dein Eindruck? Auch die Geschichte, die du im Kopf hast, prägt das, was du fühlst.</p>
        <p><strong>Beim nächsten Song</strong> beschreibe zuerst die Stimmung. Hör dann auf das Tempo und sing die Melodie mit. Prüfe erst danach, ob der Schlussakkord Dur oder Moll ist. So kannst du beides auseinanderhalten, selbst wenn ein Abschied in Dur klingt.</p>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Listening experiment</span>
        <h2>A reunion or a goodbye?</h2>
        <p class="article-lead">Two people wave to each other at a train station. Is the train pulling in or pulling away? Listen to both versions. Which one fits each scene for you?</p>

        <div class="article-highlight-box">
          <h3>What changes the second time?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Brisk</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Slow</button>
          </div>
        </div>

        <p>Both versions use <strong>C major, F major, G major and C major again</strong>. Even the top notes rise in exactly the same way. In B, though, each new chord takes two and a half times as long to arrive. Sing along with the top notes. On the third chord, can you feel the wait for the last note?</p>

        <h3>What does “major” tell you?</h3>
        <p>Play C, E and G together and you hear a C major triad. E is a major third above C. That interval tells you this triad is major. Whether the music feels cheerful, calm or wistful also depends on <strong>how the notes move</strong>.</p>

        <div class="article-highlight-box">
          <h3>Now follow the top note</h3>
          <p>Compare B and C. Both are equally slow. Hum along with one line, then the other.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Rising</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Falling</button>
          </div>
        </div>

        <p>In B the top line climbs step by step to the tonic <strong>(G – A – B – C)</strong>. In C it falls <strong>(C – A – G – E)</strong>. All the other parts stay the same. The falling line might sound like a sigh. You might even hear relief in it.</p>
        <p>Try it with your own voice. Say “See you soon” twice, first quickly with a rising voice, then slowly with a falling voice. The second time you might hear a hint of sadness in the goodbye. We can hear those familiar patterns of speech in a melody, too.</p>
        <h3>Back at the station</h3>
        <p>Play C again and picture someone finally stepping off the train. Then listen to that same version as you imagine the train pulling away. Does it feel different? The story you have in mind shapes what you feel, too.</p>
        <p><strong>Next time you hear a song,</strong> describe its mood first. Then listen for the tempo and sing along with the melody. Only then check whether the final chord is major or minor. That way you can tell the two questions apart, even when a goodbye is in a major key.</p>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Expérience d’écoute</span>
        <h2>Retrouvailles ou adieux ?</h2>
        <p class="article-lead">Sur le quai, deux personnes se font signe. Le train arrive ou il repart ? Écoute les deux versions. Laquelle choisirais-tu pour chaque scène ?</p>

        <div class="article-highlight-box">
          <h3>Qu’est-ce qui change à la deuxième écoute ?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Vif</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lent</button>
          </div>
        </div>

        <p>Dans les deux versions, tu entends <strong>Do majeur, Fa majeur, Sol majeur et à nouveau Do majeur</strong>. Même les notes les plus aiguës montent de la même façon. Mais dans B, il faut attendre deux fois et demie plus longtemps entre deux accords. Chante la note la plus aiguë de chaque accord. Au troisième, tu sens comme la dernière note se fait attendre ?</p>

        <h3>Que veut dire « majeur » ?</h3>
        <p>Joue Do, Mi et Sol ensemble. Tu entends l’accord parfait de Do majeur. Du Do au Mi, il y a une tierce majeure. C’est à elle que tu reconnais ici le majeur. Que la musique te semble joyeuse, paisible ou mélancolique dépend aussi du <strong>mouvement des notes</strong>.</p>

        <div class="article-highlight-box">
          <h3>Suis la note la plus aiguë</h3>
          <p>Compare B et C. Les deux versions sont aussi lentes l’une que l’autre. Fredonne une ligne, puis l’autre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · En montant</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · En descendant</button>
          </div>
        </div>

        <p>Dans B, la voix du haut monte pas à pas vers la tonique <strong>(Sol – La – Si – Do)</strong>. Dans C, elle descend <strong>(Do – La – Sol – Mi)</strong>. Toutes les autres voix restent identiques. La descente peut évoquer un soupir. Peut-être même un soupir de soulagement.</p>
        <p>Essaie avec ta voix. Dis deux fois « À bientôt », d’abord vite en montant, puis lentement en descendant. La deuxième fois, tu ressens peut-être déjà un peu la tristesse du départ. On retrouve ces inflexions familières de la parole dans les mélodies.</p>
        <h3>Retour sur le quai</h3>
        <p>Réécoute C en imaginant que la personne que tu attends descend enfin du train. Puis écoute la même version en imaginant le train qui s’éloigne. Ton impression change ? L’histoire que tu imagines joue aussi sur ce que tu ressens.</p>
        <p><strong>La prochaine fois que tu écoutes une chanson,</strong> décris d’abord son ambiance. Écoute ensuite le tempo et chante la mélodie. Puis vérifie si le dernier accord est majeur ou mineur. Tu apprendras à distinguer les deux, même quand les adieux sont en majeur.</p>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Experimento de escucha</span>
        <h2>¿Reencuentro o despedida?</h2>
        <p class="article-lead">Dos personas se saludan con la mano en el andén. ¿Llega el tren o se va? Escucha las dos versiones. ¿Cuál elegirías para cada escena?</p>

        <div class="article-highlight-box">
          <h3>¿Qué cambia la segunda vez?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Ágil</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lento</button>
          </div>
        </div>

        <p>En ambas versiones oyes <strong>Do mayor, Fa mayor, Sol mayor y de nuevo Do mayor</strong>. Hasta las notas más agudas suben igual. Pero en B el tiempo entre acordes se multiplica por dos y medio. Canta la nota más aguda de cada acorde. Al llegar al tercero, ¿sientes cuánto tarda en llegar la última nota?</p>

        <h3>¿Qué te dice la palabra «mayor»?</h3>
        <p>Toca Do, Mi y Sol a la vez. Oirás la tríada de Do mayor. De Do a Mi hay una tercera mayor. Así reconoces que esta tríada es mayor. Que la música te parezca alegre, tranquila o melancólica también depende de <strong>cómo se mueven las notas</strong>.</p>

        <div class="article-highlight-box">
          <h3>Sigue la nota más aguda</h3>
          <p>Compara B y C. Las dos versiones son igual de lentas. Tararea primero una línea y luego la otra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Ascendente</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Descendente</button>
          </div>
        </div>

        <p>En B la voz superior sube paso a paso hasta la tónica <strong>(Sol – La – Si – Do)</strong>. En C baja <strong>(Do – La – Sol – Mi)</strong>. Las demás voces siguen igual. La bajada puede sonar como un suspiro. Quizá hasta notes cierto alivio.</p>
        <p>Pruébalo con tu voz. Di «Hasta pronto» dos veces, primero deprisa y subiendo la voz de tono, luego despacio y bajando el tono. Tal vez la segunda vez ya sientas la tristeza de la despedida. En una melodía también podemos reconocer esas inflexiones del habla.</p>
        <h3>De vuelta en el andén</h3>
        <p>Vuelve a escuchar C e imagina que por fin baja del tren la persona que esperas. Luego escucha la misma versión mientras imaginas que el tren se aleja. ¿Cambia tu impresión? La historia que imaginas también influye en lo que sientes.</p>
        <p><strong>La próxima vez que escuches una canción,</strong> describe primero qué te transmite. Después fíjate en el tempo y canta la melodía. Solo entonces comprueba si el acorde final es mayor o menor. Así podrás distinguir ambas cosas, incluso cuando la despedida suene en modo mayor.</p>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Esperimento di ascolto</span>
        <h2>Un incontro o un addio?</h2>
        <p class="article-lead">Due persone si salutano con la mano sul binario. Il treno arriva o parte? Ascolta entrambe le versioni. Quale sceglieresti per ciascuna scena?</p>

        <div class="article-highlight-box">
          <h3>Cosa cambia la seconda volta?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Vivace</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lento</button>
          </div>
        </div>

        <p>In entrambe le versioni senti <strong>Do maggiore, Fa maggiore, Sol maggiore e di nuovo Do maggiore</strong>. Anche le note più acute salgono allo stesso modo. In B, però, l’attesa tra un accordo e l’altro dura due volte e mezzo tanto. Canta la nota più acuta di ogni accordo. Al terzo, senti quanto si fa aspettare l’ultima nota?</p>

        <h3>Cosa ti dice la parola «maggiore»?</h3>
        <p>Suona insieme Do, Mi e Sol. Sentirai la triade di Do maggiore. Tra Do e Mi c’è una terza maggiore. È da questa che riconosci la triade maggiore. Che la musica ti sembri allegra, tranquilla o malinconica dipende anche da <strong>come si muovono le note</strong>.</p>

        <div class="article-highlight-box">
          <h3>Segui la nota più acuta</h3>
          <p>Confronta B e C. Sono lente allo stesso modo. Canticchia prima una linea, poi l’altra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Ascendente</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Discendente</button>
          </div>
        </div>

        <p>In B la voce superiore sale per gradi fino alla tonica <strong>(Sol – La – Si – Do)</strong>. In C scende <strong>(Do – La – Sol – Mi)</strong>. Tutte le altre voci restano uguali. La discesa può sembrare un sospiro. Magari ci senti anche un po’ di sollievo.</p>
        <p>Prova con la tua voce. Di’ «A presto» due volte, prima in fretta e alzando il tono, poi lentamente e abbassandolo. La seconda volta potresti già sentire un po’ della tristezza del distacco. Anche in una melodia possiamo riconoscere queste inflessioni del parlato.</p>
        <h3>Di nuovo in stazione</h3>
        <p>Riascolta C e immagina che la persona che aspetti scenda finalmente dal treno. Poi ascolta la stessa versione immaginando il treno che si allontana. Cambia la tua impressione? Anche la storia che hai in mente influisce su ciò che provi.</p>
        <p><strong>La prossima volta che ascolti una canzone,</strong> descrivi prima l’atmosfera. Poi fai attenzione al tempo e canta la melodia. Solo alla fine controlla se l’ultimo accordo è maggiore o minore. Così imparerai a distinguere le due cose, anche quando un addio suona in maggiore.</p>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Luisterproef</span>
        <h2>Weerzien of afscheid?</h2>
        <p class="article-lead">Twee mensen zwaaien naar elkaar op het perron. Komt de trein aan of vertrekt hij? Luister naar beide versies. Welke past volgens jou bij welk tafereel?</p>

        <div class="article-highlight-box">
          <h3>Wat verandert er de tweede keer?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Vlot</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langzaam</button>
          </div>
        </div>

        <p>In beide versies hoor je <strong>C majeur, F majeur, G majeur en weer C majeur</strong>. Zelfs de hoogste tonen gaan precies zo omhoog. Maar in B duurt het tweeënhalf keer zo lang voor het volgende akkoord klinkt. Zing de hoogste toon van elk akkoord mee. Voel je bij het derde akkoord hoe lang je op de laatste toon wacht?</p>

        <h3>Wat zegt het woord ‘majeur’?</h3>
        <p>Speel C, E en G tegelijk en je hoort de drieklank van C majeur. De E ligt een grote terts boven de C. Daaraan herken je hier majeur. Of je de muziek vrolijk, rustig of weemoedig vindt, hangt ook af van <strong>hoe de tonen bewegen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Volg nu de hoogste toon</h3>
          <p>Vergelijk B en C. Ze zijn allebei even langzaam. Neurie eerst de ene lijn mee en dan de andere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Stijgend</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Dalend</button>
          </div>
        </div>

        <p>In B stijgt de bovenstem stap voor stap naar de grondtoon <strong>(G – A – B – C)</strong>. In C daalt de bovenstem <strong>(C – A – G – E)</strong>. Alle andere stemmen blijven gelijk. De dalende lijn kan als een zucht klinken. Misschien hoor je er ook opluchting in.</p>
        <p>Probeer het met je eigen stem. Zeg twee keer ‘Tot gauw’, eerst snel met je stem omhoog en dan langzaam met je stem omlaag. De tweede keer klinkt er misschien al wat verdriet in door. Zulke vertrouwde bewegingen uit de spreektaal hoor je ook in een melodie.</p>
        <h3>Terug op het perron</h3>
        <p>Speel C nog eens af en stel je voor dat degene op wie je wacht eindelijk uitstapt. Luister dan naar dezelfde versie terwijl je de trein in gedachten ziet wegrijden. Voelt het anders? Ook het verhaal in je hoofd bepaalt wat je voelt.</p>
        <p><strong>De volgende keer dat je een liedje hoort,</strong> beschrijf je eerst de sfeer. Let dan op het tempo en zing de melodie mee. Ga pas daarna na of het slotakkoord majeur of mineur is. Zo houd je die twee dingen uit elkaar, ook als een afscheid in majeur klinkt.</p>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytteforsøg</span>
        <h2>Gensyn eller afsked?</h2>
        <p class="article-lead">To personer vinker til hinanden på perronen. Kommer toget ind eller kører det af gårde? Lyt til begge versioner. Hvilken synes du passer til hver scene?</p>

        <div class="article-highlight-box">
          <h3>Hvad ændrer sig anden gang?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Hurtigt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsomt</button>
          </div>
        </div>

        <p>I begge versioner hører du <strong>c-dur, f-dur, g-dur og c-dur igen</strong>. Selv de højeste toner stiger helt ens. Men i B tager det to og en halv gang så lang tid før næste akkord kommer. Syng med på den højeste tone i hver akkord. Mærker du ved den tredje akkord hvor længe du venter på den sidste tone?</p>

        <h3>Hvad fortæller ordet »dur« dig?</h3>
        <p>Spiller du C, E og G samtidig, hører du en C-durtreklang. E ligger en stor terts over C. Det er sådan du genkender dur her. Om musikken virker glad, rolig eller vemodig, afhænger også af <strong>hvordan tonerne bevæger sig</strong>.</p>

        <div class="article-highlight-box">
          <h3>Følg den højeste tone</h3>
          <p>Sammenlign B og C. Begge går lige langsomt. Nyn først den ene linje, så den anden.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Opad</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedad</button>
          </div>
        </div>

        <p>I B stiger overstemmen trinvist op til grundtonen <strong>(G – A – H – C)</strong>. I C falder den <strong>(C – A – G – E)</strong>. De andre stemmer er uændrede. Lyder den faldende linje som et suk? Eller hører du en lettelse?</p>
        <p>Prøv med din egen stemme. Sig »Vi ses« to gange, først hurtigt med stigende tonefald, så langsomt med faldende tonefald. Anden gang hører du måske lidt af vemodet ved at tage farvel. Sådanne kendte tonefald kan vi også høre i en melodi.</p>
        <h3>Tilbage på perronen</h3>
        <p>Spil C igen og forestil dig at den du venter på, endelig går af toget. Lyt så til samme version mens du ser for dig at toget kører af gårde. Ændrer indtrykket sig? Historien du ser for dig, påvirker også hvad du føler.</p>
        <p><strong>Næste gang du hører en sang,</strong> kan du først beskrive stemningen. Lyt så til tempoet og syng med på melodien. Først bagefter tjekker du om slutakkorden er dur eller mol. Sådan kan du skille de to ting fra hinanden, selv når en afsked går i dur.</p>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytteforsøk</span>
        <h2>Gjensyn eller avskjed?</h2>
        <p class="article-lead">To personer vinker til hverandre på perrongen. Kommer toget inn eller kjører det av gårde? Lytt til begge versjonene. Hvilken synes du passer til hver scene?</p>

        <div class="article-highlight-box">
          <h3>Hva endrer seg andre gang?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Raskt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsomt</button>
          </div>
        </div>

        <p>I begge versjonene hører du <strong>C-dur, F-dur, G-dur og C-dur igjen</strong>. Selv de høyeste tonene stiger helt likt. Men i B tar det to og en halv gang så lang tid før neste akkord kommer. Syng med på den høyeste tonen i hver akkord. Merker du ved den tredje akkorden hvor lenge du venter på den siste tonen?</p>

        <h3>Hva forteller ordet «dur» deg?</h3>
        <p>Spiller du C, E og G samtidig, hører du en C-durtreklang. E ligger en stor ters over C. Det er slik du kjenner igjen dur her. Om musikken virker glad, rolig eller vemodig, avhenger også av <strong>hvordan tonene beveger seg</strong>.</p>

        <div class="article-highlight-box">
          <h3>Følg den høyeste tonen</h3>
          <p>Sammenlign B og C. Begge går like langsomt. Nynn først den ene linjen, så den andre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Oppover</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedover</button>
          </div>
        </div>

        <p>I B stiger overstemmen trinn for trinn opp til grunntonen <strong>(G – A – H – C)</strong>. I C synker den <strong>(C – A – G – E)</strong>. Alle de andre stemmene er uendret. Den fallende linjen kan høres ut som et sukk. Kanskje hører du også lettelse.</p>
        <p>Prøv med din egen stemme. Si «Vi ses» to ganger, først raskt med stigende tonefall, så langsomt med fallende tonefall. Andre gang hører du kanskje litt av vemodet ved å ta farvel. Slike kjente tonefall kan vi også høre i en melodi.</p>
        <h3>Tilbake på perrongen</h3>
        <p>Spill C igjen og se for deg at den du venter på, endelig går av toget. Lytt så til samme versjon mens du ser for deg at toget kjører av gårde. Endrer inntrykket seg? Historien du ser for deg, påvirker også hva du føler.</p>
        <p><strong>Neste gang du hører en sang,</strong> kan du først beskrive stemningen. Lytt så til tempoet og syng med på melodien. Først etterpå sjekker du om sluttakkorden er dur eller moll. Slik kan du skille de to tingene fra hverandre, selv når en avskjed går i dur.</p>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Eksperyment słuchowy</span>
        <h2>Powitanie czy pożegnanie?</h2>
        <p class="article-lead">Dwie osoby machają do siebie na peronie. Pociąg właśnie przyjeżdża czy odjeżdża? Posłuchaj obu wersji. Która według ciebie pasuje do której sceny?</p>

        <div class="article-highlight-box">
          <h3>Co się zmienia za drugim razem?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Żwawo</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Wolno</button>
          </div>
        </div>

        <p>W obu wersjach słyszysz <strong>C-dur, F-dur, G-dur i znów C-dur</strong>. Nawet najwyższe dźwięki wznoszą się tak samo. Ale w wersji B na kolejny akord czekasz dwa i pół raza dłużej. Śpiewaj najwyższy dźwięk każdego akordu. Czujesz przy trzecim akordzie, jak długo czekasz na ostatni dźwięk?</p>

        <h3>Co mówi ci słowo „dur”?</h3>
        <p>Zagraj jednocześnie C, E i G, a usłyszysz trójdźwięk C-dur. E leży o tercję wielką wyżej niż C. Po tym poznasz tu trójdźwięk durowy. To, czy muzyka wydaje ci się radosna, spokojna czy melancholijna, zależy też od tego, <strong>jak poruszają się głosy</strong>.</p>

        <div class="article-highlight-box">
          <h3>Śledź najwyższy dźwięk</h3>
          <p>Porównaj B i C. Obie wersje są równie wolne. Zanuć najpierw jedną linię, potem drugą.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · W górę</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · W dół</button>
          </div>
        </div>

        <p>W wersji B najwyższy głos wznosi się krok po kroku do toniki <strong>(G – A – H – C)</strong>. W wersji C opada <strong>(C – A – G – E)</strong>. Pozostałe głosy się nie zmieniają. Opadająca linia może brzmieć jak westchnienie. Może słyszysz w nim też ulgę?</p>
        <p>Spróbuj użyć własnego głosu. Powiedz dwa razy „Do zobaczenia”, najpierw szybko z intonacją wznoszącą, potem wolno z opadającą. Za drugim razem może już słychać odrobinę smutku pożegnania. Takie znajome zmiany intonacji można usłyszeć także w melodii.</p>
        <h3>Z powrotem na peronie</h3>
        <p>Włącz jeszcze raz wersję C i wyobraź sobie, że ktoś, na kogo czekasz, wreszcie wysiada z pociągu. Potem posłuchaj tej samej wersji i wyobraź sobie odjeżdżający pociąg. Czy zmienia się twoje wrażenie? Na to, co czujesz, wpływa też historia, którą sobie wyobrażasz.</p>
        <p><strong>Gdy następnym razem usłyszysz piosenkę,</strong> najpierw opisz jej nastrój. Potem wsłuchaj się w tempo i zaśpiewaj melodię. Dopiero wtedy sprawdź, czy ostatni akord jest durowy, czy molowy. To pomoże ci rozróżnić te dwie rzeczy, nawet gdy pożegnanie brzmi w tonacji durowej.</p>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Poslechový pokus</span>
        <h2>Shledání, nebo loučení?</h2>
        <p class="article-lead">Dva lidé si na nástupišti mávají. Vlak právě přijíždí, nebo odjíždí? Poslechni si obě verze. Která se ti hodí ke které scéně?</p>

        <div class="article-highlight-box">
          <h3>Co se podruhé změní?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Svižně</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Pomalu</button>
          </div>
        </div>

        <p>V obou verzích slyšíš <strong>C dur, F dur, G dur a zase C dur</strong>. Dokonce i nejvyšší tóny stoupají přesně stejně. V B ale trvá dvaapůlkrát déle, než přijde další akord. Zpívej s nejvyšším tónem. Cítíš u třetího akordu, jak dlouho čekáš na poslední tón?</p>

        <h3>Co ti prozradí slovo „dur“?</h3>
        <p>Když zahraješ C, E a G společně, uslyšíš kvintakord C dur. E leží velkou tercii nad C. Podle toho tu poznáš dur. Jestli na tebe hudba působí vesele, klidně, nebo teskně, závisí také na tom, <strong>jak se tóny pohybují</strong>.</p>

        <div class="article-highlight-box">
          <h3>Teď sleduj nejvyšší tón</h3>
          <p>Porovnej B a C. Obě verze jsou stejně pomalé. Broukej si nejdřív jednu linku, potom druhou.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Nahoru</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Dolů</button>
          </div>
        </div>

        <p>V B stoupá vrchní hlas krok za krokem k základnímu tónu <strong>(G – A – H – C)</strong>. V C klesá <strong>(C – A – G – E)</strong>. Všechny ostatní hlasy zůstávají stejné. Klesající linka může znít jako povzdech. Možná v ní uslyšíš i úlevu.</p>
        <p>Vyzkoušej to svým hlasem. Řekni dvakrát „Tak ahoj“, jednou rychle a se stoupajícím hlasem, potom pomalu a s klesajícím hlasem. Podruhé v tom možná zazní už trochu loučení. Takové známé pohyby můžeme slyšet i v melodii.</p>
        <h3>Zpátky na nástupiště</h3>
        <p>Přehraj si C ještě jednou a představ si, že někdo konečně vystupuje z vlaku. Potom si tutéž verzi poslechni k obrazu odjíždějícího vlaku. Mění se tvůj dojem? I příběh, který máš v hlavě, ovlivňuje to, co cítíš.</p>
        <p><strong>U další písně</strong> nejdřív popiš náladu. Potom poslouchej tempo a zpívej s melodií. Teprve pak ověř, jestli je závěrečný akord dur, nebo moll. Obojí tak dokážeš rozlišit, i když loučení zní v dur.</p>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Dinleme deneyi</span>
        <h2>Kavuşma mı, veda mı?</h2>
        <p class="article-lead">Peronda iki kişi birbirine el sallıyor. Tren istasyona mı giriyor, yoksa kalkıyor mu? İki yorumu da dinle. Sence hangisi hangi sahneye yakışıyor?</p>

        <div class="article-highlight-box">
          <h3>İkinci dinleyişte ne değişiyor?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Canlı</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Yavaş</button>
          </div>
        </div>

        <p>Her iki yorumda da <strong>Do majör, Fa majör, Sol majör ve yine Do majör</strong> duyuyorsun. En üstteki sesler bile aynı şekilde yükseliyor. Ama B’de bir sonraki akora kadar geçen süre iki buçuk katına çıkıyor. Her akorun en tiz sesine eşlik et. Üçüncü akorda son sesi ne kadar beklediğini hissediyor musun?</p>

        <h3>“Majör” sözcüğü sana ne anlatır?</h3>
        <p>Do, Mi ve Sol seslerini birlikte çalınca Do majör akorunu duyarsın. Mi, Do’nun bir büyük üçlü üzerindedir. Bu akorun majör olduğunu buradan anlarsın. Müziğin sana neşeli, sakin ya da hüzünlü gelmesinde <strong>seslerin nasıl hareket ettiği</strong> de rol oynar.</p>

        <div class="article-highlight-box">
          <h3>Şimdi en tiz sesi takip et</h3>
          <p>B ile C’yi karşılaştır. İkisi de aynı yavaşlıkta. Önce birini, sonra diğerini mırıldan.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Çıkıcı</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · İnici</button>
          </div>
        </div>

        <p>B’de en üst ses adım adım toniğe çıkar <strong>(Sol – La – Si – Do)</strong>. C’de ise iner <strong>(Do – La – Sol – Mi)</strong>. Diğer sesler aynı kalır. İnen melodi bir iç çekiş gibi gelebilir. Belki bir rahatlama da duyarsın.</p>
        <p>Kendi sesinle dene. İki kez “Görüşürüz” de. İlkinde hızlı söyle ve sesini tizleştir, ikincisinde yavaş söyle ve sesini pesleştir. İkincisinde biraz veda hüznü duyabilirsin. Konuşmadan tanıdığımız bu tonlamaları melodilerde de duyabiliriz.</p>
        <h3>Yeniden peronda</h3>
        <p>C’yi tekrar dinlerken beklediğin kişinin sonunda trenden indiğini hayal et. Sonra aynı yorumu bir de trenin uzaklaştığını düşünerek dinle. Hislerin değişti mi? Aklındaki hikâye de ne hissettiğini etkiler.</p>
        <p><strong>Bir dahaki sefere bir şarkı dinlerken</strong> önce şarkının havasını tarif et. Sonra tempoya kulak ver ve melodiye eşlik et. Ancak bundan sonra son akorun majör mü minör mü olduğuna bak. Böylece veda majör tonda olsa bile ikisini ayırt edebilirsin.</p>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Слуховий експеримент</span>
        <h2>Зустріч чи прощання?</h2>
        <p class="article-lead">Двоє людей махають одне одному на пероні. Потяг прибуває чи від’їжджає? Послухай обидві версії. Яка, на твою думку, пасує до кожної сцени?</p>

        <div class="article-highlight-box">
          <h3>Що змінюється вдруге?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Жваво</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Повільно</button>
          </div>
        </div>

        <p>В обох версіях звучать <strong>До мажор, Фа мажор, Соль мажор і знову До мажор</strong>. Навіть найвищі звуки піднімаються однаково. Але у версії B на наступний акорд доводиться чекати у два з половиною рази довше. Підспівуй найвищий звук кожного акорду. Відчуваєш на третьому акорді, як довго ти чекаєш на останній звук?</p>

        <h3>Про що говорить слово «мажор»?</h3>
        <p>Зіграй одночасно До, Мі й Соль, і ти почуєш тризвук До мажор. Мі на велику терцію вище за До. Саме за цією терцією ти впізнаєш мажорний тризвук. А чи здається тобі музика радісною, спокійною або тужливою, залежить і від того, <strong>як рухаються голоси</strong>.</p>

        <div class="article-highlight-box">
          <h3>Простеж за найвищим звуком</h3>
          <p>Порівняй B і C. Обидві версії однаково повільні. Наспівай спочатку одну мелодію, потім іншу.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Вгору</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Вниз</button>
          </div>
        </div>

        <p>У версії B верхній голос крок за кроком піднімається до тоніки <strong>(Соль – Ля – Сі – До)</strong>. У версії C він спускається <strong>(До – Ля – Соль – Мі)</strong>. Інші голоси не змінюються. Низхідна мелодія може нагадувати зітхання. Можливо, ти чуєш у ньому й полегшення.</p>
        <p>Спробуй це власним голосом. Двічі скажи «До зустрічі», спершу швидко й підвищуючи тон, потім повільно й знижуючи його. Вдруге, можливо, вже відчуєш легкий смуток прощання. Такі знайомі мовні інтонації можна почути й у мелодії.</p>
        <h3>Знову на пероні</h3>
        <p>Ще раз увімкни C й уяви, що людина, на яку ти чекаєш, нарешті виходить із потяга. Потім послухай ту саму версію й уяви, як потяг віддаляється. Чи змінилося твоє враження? Історія, яку ти уявляєш, теж впливає на твої почуття.</p>
        <p><strong>Коли наступного разу почуєш пісню,</strong> спочатку опиши її настрій. Потім прислухайся до темпу й наспівай мелодію. Лише тоді перевір, який останній акорд, мажорний чи мінорний. Так ти зможеш розрізняти ці дві речі, навіть коли прощання звучить у мажорі.</p>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">سننے کا تجربہ</span>
        <h2>ملاقات یا الوداع؟</h2>
        <p class="article-lead">پلیٹ فارم پر دو لوگ ایک دوسرے کو ہاتھ ہلا کر اشارہ کر رہے ہیں۔ ٹرین آ رہی ہے یا جا رہی ہے؟ دونوں انداز سنیے۔ آپ کے خیال میں کس منظر کے لیے کون سا انداز موزوں ہے؟</p>

        <div class="article-highlight-box">
          <h3>دوسری بار کیا بدلتا ہے؟</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · تیز</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · آہستہ</button>
          </div>
        </div>

        <p>دونوں بار آپ کو <strong>⁦C⁩ میجر، ⁦F⁩ میجر، ⁦G⁩ میجر اور پھر ⁦C⁩ میجر</strong> سنائی دیتے ہیں۔ یہاں تک کہ سب سے اونچے سُر بھی ایک ہی طرح اوپر جاتے ہیں۔ مگر انداز ⁦B⁩ میں اگلے کورڈ تک کا وقفہ ڈھائی گنا ہو جاتا ہے۔ ہر کورڈ کا سب سے اونچا سُر ساتھ ساتھ گائیے۔ تیسرے کورڈ پر محسوس کیجیے کہ آخری سُر کے لیے کتنا انتظار کرنا پڑتا ہے۔</p>

        <h3>لفظ «میجر» سے کیا پتا چلتا ہے؟</h3>
        <p>⁦C⁩، ⁦E⁩ اور ⁦G⁩ ایک ساتھ بجائیے تو آپ کو ⁦C⁩ میجر کا تین سُروں والا کورڈ سنائی دے گا۔ ⁦E⁩ کا سُر ⁦C⁩ سے ایک میجر تھرڈ اوپر ہے۔ اسی سے آپ پہچانتے ہیں کہ یہ کورڈ میجر ہے۔ موسیقی آپ کو خوش گوار، پُرسکون یا اداس لگتی ہے، اس کا انحصار اس بات پر بھی ہے کہ <strong>سُر کس طرح حرکت کرتے ہیں</strong>۔</p>

        <div class="article-highlight-box">
          <h3>اب سب سے اونچے سُر پر دھیان دیجیے</h3>
          <p>⁦B⁩ اور ⁦C⁩ کا موازنہ کیجیے۔ دونوں کی رفتار یکساں طور پر دھیمی ہے۔ پہلے ایک دھن کے ساتھ گنگنائیے، پھر دوسری کے ساتھ۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · اوپر کی طرف</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · نیچے کی طرف</button>
          </div>
        </div>

        <p>انداز ⁦B⁩ میں سب سے اونچی آواز قدم بہ قدم ٹانک تک چڑھتی ہے <strong>⁦(G ‑ A ‑ B ‑ C)⁩</strong>۔ انداز ⁦C⁩ میں یہ نیچے اترتی ہے <strong>⁦(C ‑ A ‑ G ‑ E)⁩</strong>۔ باقی تمام آوازیں وہی رہتی ہیں۔ اترتی ہوئی دھن ایک آہ جیسی لگ سکتی ہے۔ شاید آپ کو اس میں سکون کی سانس بھی سنائی دے۔</p>
        <p>اپنی آواز سے آزمائیے۔ دو بار کہیے «پھر ملیں گے»۔ پہلی بار تیزی سے سُر اوپر لے جاتے ہوئے اور دوسری بار آہستہ سے سُر نیچے لاتے ہوئے۔ شاید دوسری بار آپ کو جدائی کی ہلکی سی اداسی محسوس ہو۔ بول چال کے یہ مانوس اتار چڑھاؤ ہمیں دھن میں بھی سنائی دے سکتے ہیں۔</p>
        <h3>پھر اسی پلیٹ فارم پر</h3>
        <p>دوبارہ ⁦C⁩ سنیے اور تصور کیجیے کہ جس کا آپ انتظار کر رہے ہیں وہ آخرکار ٹرین سے اتر رہا ہے۔ اب یہی دھن پھر سنیے اور تصور کیجیے کہ ٹرین دور جا رہی ہے۔ کیا آپ کا تاثر بدلا؟ آپ کے ذہن میں چلنے والی کہانی بھی آپ کے احساس پر اثر ڈالتی ہے۔</p>
        <p><strong>اگلی بار جب کوئی گانا سنیں تو</strong> پہلے بتائیے کہ اس سے کیسا احساس ہوتا ہے۔ پھر رفتار پر دھیان دیجیے اور دھن کے ساتھ گائیے۔ اس کے بعد دیکھیے کہ آخری کورڈ میجر ہے یا مائنر۔ یوں آپ دونوں باتوں میں فرق کر سکیں گے، چاہے الوداع کی دھن میجر ہی میں کیوں نہ ہو۔</p>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">تجربة استماع</span>
        <h2>لقاء أم وداع؟</h2>
        <p class="article-lead">شخصان يلوّح كل منهما للآخر على رصيف المحطة. هل القطار قادم أم مغادر؟ استمع إلى النسختين. أيّهما تناسب كل مشهد في رأيك؟</p>

        <div class="article-highlight-box">
          <h3>ما الذي يتغيّر في المرة الثانية؟</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · بنشاط</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · ببطء</button>
          </div>
        </div>

        <p>في النسختين تسمع <strong>⁦C⁩ كبير، ثم ⁦F⁩ كبير، ثم ⁦G⁩ كبير، ثم ⁦C⁩ كبير من جديد</strong>. حتى النغمات الأعلى تصعد بالطريقة نفسها. لكن في النسخة ⁦B⁩ يستغرق الانتقال إلى التآلف التالي ضعفين ونصف ضعف الوقت. غنِّ أعلى نغمة في كل تآلف مع الموسيقى. عند التآلف الثالث، هل تشعر بطول انتظارك للنغمة الأخيرة؟</p>

        <h3>ماذا تعني كلمة «كبير»؟</h3>
        <p>اعزف النغمات ⁦C⁩ و⁦E⁩ و⁦G⁩ معًا لتسمع تآلف ⁦C⁩ الكبير الثلاثي. تفصل بين ⁦C⁩ و⁦E⁩ مسافة ثالثة كبيرة صعودًا. منها تعرف أن التآلف كبير. أما إحساسك بالفرح أو الهدوء أو الشجن فيعتمد أيضًا على <strong>حركة النغمات</strong>.</p>

        <div class="article-highlight-box">
          <h3>تتبّع الآن أعلى نغمة</h3>
          <p>قارن بين النسختين ⁦B⁩ و⁦C⁩. كلتاهما بالسرعة البطيئة نفسها. دندن مع اللحن الأول ثم مع الثاني.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · صعودًا</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · هبوطًا</button>
          </div>
        </div>

        <p>في النسخة ⁦B⁩ يصعد الصوت الأعلى خطوة خطوة إلى درجة القرار <strong>⁦(G ‑ A ‑ B ‑ C)⁩</strong>. وفي النسخة ⁦C⁩ يهبط <strong>⁦(C ‑ A ‑ G ‑ E)⁩</strong>. تبقى الأصوات الأخرى كما هي. قد يبدو هبوط اللحن كأنه تنهيدة. وربما تسمع فيها شيئًا من الارتياح.</p>
        <p>جرّب بصوتك. قل «إلى اللقاء» مرتين، أولًا بسرعة مع رفع نبرة صوتك، ثم ببطء مع خفضها. ربما تشعر في المرة الثانية بشيء من حزن الوداع. يمكننا أن نسمع في اللحن أيضًا هذه النبرات المألوفة من كلامنا.</p>
        <h3>عودة إلى رصيف المحطة</h3>
        <p>استمع مجددًا إلى النسخة ⁦C⁩ وتخيّل أن الشخص الذي تنتظره ينزل أخيرًا من القطار. ثم استمع إلى النسخة نفسها وتخيّل القطار يبتعد. هل تغيّر انطباعك؟ القصة التي تتخيّلها تؤثر هي أيضًا في مشاعرك.</p>
        <p><strong>في المرة القادمة التي تسمع فيها أغنية،</strong> صِف أولًا الجو الذي توحي به. ثم انتبه إلى السرعة وغنِّ مع اللحن. بعد ذلك فقط تحقّق مما إذا كان التآلف الأخير كبيرًا أم صغيرًا. هكذا تميّز بين نوع التآلف وإحساسك، حتى لو كان الوداع على سلم كبير.</p>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lyssningsexperiment</span>
        <h2>Återseende eller avsked?</h2>
        <p class="article-lead">Två personer vinkar till varandra på perrongen. Rullar tåget in eller är det på väg bort? Lyssna på båda versionerna. Vilken tycker du passar till vilken scen?</p>

        <div class="article-highlight-box">
          <h3>Vad förändras andra gången?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Snabbt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Långsamt</button>
          </div>
        </div>

        <p>I båda versionerna hör du <strong>C-dur, F-dur, G-dur och C-dur igen</strong>. Till och med de högsta tonerna stiger på precis samma sätt. Men i B tar det två och en halv gång så lång tid innan nästa ackord kommer. Sjung med i den högsta tonen i varje ackord. Känner du vid det tredje ackordet hur länge du väntar på den sista tonen?</p>

        <h3>Vad säger ordet ”dur”?</h3>
        <p>Spela C, E och G samtidigt så hör du en treklang i C-dur. E ligger en stor ters över C. Det är så du känner igen dur här. Om musiken känns glad, lugn eller vemodig beror också på <strong>hur tonerna rör sig</strong>.</p>

        <div class="article-highlight-box">
          <h3>Följ den högsta tonen</h3>
          <p>Jämför B och C. Båda går lika långsamt. Nynna först med i den ena stämman och sedan i den andra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Uppåt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedåt</button>
          </div>
        </div>

        <p>I B stiger överstämman steg för steg till grundtonen <strong>(G – A – B – C)</strong>. I C sjunker den <strong>(C – A – G – E)</strong>. Alla andra stämmor är oförändrade. Den fallande linjen kan låta som en suck. Kanske hör du också en känsla av lättnad.</p>
        <p>Prova med din egen röst. Säg ”Vi ses” två gånger, först snabbt med stigande tonfall och sedan långsamt med fallande tonfall. Andra gången kanske du redan hör lite av avskedets vemod. Sådana välbekanta tonfall kan vi också höra i en melodi.</p>
        <h3>Tillbaka på perrongen</h3>
        <p>Spela C igen och föreställ dig att den du väntat på äntligen kliver av tåget. Lyssna sedan på samma version medan du ser framför dig hur tåget åker iväg. Ändras ditt intryck? Berättelsen du har i huvudet påverkar också vad du känner.</p>
        <p><strong>Nästa gång du hör en låt,</strong> börja med att beskriva stämningen. Lyssna sedan på tempot och sjung med i melodin. Först därefter tar du reda på om slutackordet är dur eller moll. Så kan du skilja på de två sakerna, även när ett avsked går i dur.</p>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Πείραμα ακρόασης</span>
        <h2>Αντάμωμα ή αποχαιρετισμός;</h2>
        <p class="article-lead">Δύο άνθρωποι χαιρετιούνται κουνώντας το χέρι στην αποβάθρα. Το τρένο φτάνει ή φεύγει; Άκου και τις δύο εκδοχές. Ποια σου ταιριάζει σε κάθε σκηνή;</p>

        <div class="article-highlight-box">
          <h3>Τι αλλάζει τη δεύτερη φορά;</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Ζωηρά</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Αργά</button>
          </div>
        </div>

        <p>Και στις δύο εκδοχές ακούς <strong>Ντο μείζονα, Φα μείζονα, Σολ μείζονα και πάλι Ντο μείζονα</strong>. Ακόμη και οι ψηλότερες νότες ανεβαίνουν με τον ίδιο τρόπο. Στην εκδοχή B όμως περιμένεις δυόμισι φορές περισσότερο μέχρι την επόμενη συγχορδία. Τραγούδησε την ψηλότερη νότα κάθε συγχορδίας. Στην τρίτη, νιώθεις πόσο περιμένεις την τελευταία νότα;</p>

        <h3>Τι σου λέει η λέξη «μείζονα»;</h3>
        <p>Παίξε μαζί Ντο, Μι και Σολ. Θα ακούσεις τη συγχορδία Ντο μείζονα. Το Μι είναι μια μεγάλη τρίτη πάνω από το Ντο. Από αυτή την τρίτη καταλαβαίνεις ότι η συγχορδία είναι μείζονα. Το αν η μουσική σού φαίνεται χαρούμενη, ήρεμη ή μελαγχολική εξαρτάται και από το <strong>πώς κινούνται οι νότες</strong>.</p>

        <div class="article-highlight-box">
          <h3>Ακολούθησε την ψηλότερη νότα</h3>
          <p>Σύγκρινε τις εκδοχές B και C. Είναι εξίσου αργές. Σιγοτραγούδησε πρώτα τη μία γραμμή και μετά την άλλη.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Ανοδικά</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Καθοδικά</button>
          </div>
        </div>

        <p>Στην εκδοχή B η ψηλότερη φωνή ανεβαίνει βήμα βήμα ως την τονική <strong>(Σολ – Λα – Σι – Ντο)</strong>. Στην εκδοχή C κατεβαίνει <strong>(Ντο – Λα – Σολ – Μι)</strong>. Όλες οι άλλες φωνές μένουν ίδιες. Η καθοδική γραμμή μπορεί να μοιάζει με αναστεναγμό. Ίσως ακούς και λίγη ανακούφιση.</p>
        <p>Δοκίμασέ το με τη φωνή σου. Πες δύο φορές «Τα λέμε», πρώτα γρήγορα ανεβάζοντας τον τόνο και μετά αργά χαμηλώνοντάς τον. Τη δεύτερη φορά ίσως νιώσεις λίγη από τη θλίψη του αποχαιρετισμού. Τέτοιες γνώριμες κινήσεις της φωνής όταν μιλάμε τις ακούμε και στη μελωδία.</p>
        <h3>Πίσω στην αποβάθρα</h3>
        <p>Άκου ξανά την εκδοχή C και φαντάσου ότι το πρόσωπο που περιμένεις κατεβαίνει επιτέλους από το τρένο. Μετά άκου την ίδια εκδοχή και φαντάσου το τρένο να απομακρύνεται. Αλλάζει η εντύπωσή σου; Η ιστορία που έχεις στο μυαλό σου επηρεάζει κι αυτή το πώς νιώθεις.</p>
        <p><strong>Την επόμενη φορά που θα ακούσεις ένα τραγούδι,</strong> περίγραψε πρώτα τη διάθεση που σου δημιουργεί. Μετά πρόσεξε το τέμπο και τραγούδησε τη μελωδία. Μόνο τότε έλεγξε αν η τελευταία συγχορδία είναι μείζονα ή ελάσσονα. Έτσι θα ξεχωρίζεις τα δύο, ακόμη κι όταν ο αποχαιρετισμός ακούγεται σε μείζονα.</p>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kuuntelukoe</span>
        <h2>Jälleennäkeminen vai hyvästit?</h2>
        <p class="article-lead">Kaksi ihmistä vilkuttaa toisilleen rautatieasemalla. Saapuuko juna vai lähteekö se? Kuuntele molemmat versiot. Kumpi sopii mielestäsi kumpaankin tilanteeseen?</p>

        <div class="article-highlight-box">
          <h3>Mikä muuttuu toisella kerralla?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Reipas</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Hidas</button>
          </div>
        </div>

        <p>Molemmissa versioissa ovat <strong>C-duuri, F-duuri, G-duuri ja taas C-duuri</strong>. Ylimmät sävelet nousevat täsmälleen samalla tavalla. B:ssä jokaista uutta sointua saa kuitenkin odottaa kaksi ja puoli kertaa kauemmin. Laula ylimpiä säveliä mukana. Tunnetko kolmannella soinnulla, miten odotat viimeistä säveltä?</p>

        <h3>Mitä ”duuri” kertoo?</h3>
        <p>Soita C, E ja G yhtä aikaa, niin kuulet C-duurikolmisoinnun. E on suuren terssin C:n yläpuolella. Siitä tunnistat tämän kolmisoinnun duuriksi. Se, tuntuuko musiikki iloiselta, rauhalliselta vai haikealta, riippuu myös siitä, <strong>miten sävelet liikkuvat</strong>.</p>

        <div class="article-highlight-box">
          <h3>Seuraa nyt ylintä säveltä</h3>
          <p>Vertaa B:tä ja C:tä. Molemmat ovat yhtä hitaita. Hyräile ensin toista linjaa, sitten toista.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Nouseva</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Laskeva</button>
          </div>
        </div>

        <p>B:ssä ylin linja nousee askel askeleelta toonikaan <strong>(G – A – H – C)</strong>. C:ssä se laskee <strong>(C – A – G – E)</strong>. Kaikki muut äänet pysyvät samoina. Laskeva linja voi kuulostaa huokaukselta. Ehkä kuulet siinä jopa helpotusta.</p>
        <p>Kokeile omalla äänelläsi. Sano ”Nähdään pian” kahdesti, ensin nopeasti nousevalla äänellä, sitten hitaasti laskevalla. Toisella kerralla hyvästeistä voi kuulua hiven surua. Samoja tuttuja puheen kaaria voimme kuulla myös melodiassa.</p>
        <h3>Takaisin asemalle</h3>
        <p>Soita C vielä kerran ja kuvittele, miten joku viimein astuu junasta. Kuuntele sitten täsmälleen sama versio ja kuvittele, että juna lähtee. Tuntuuko se erilaiselta? Myös tarina mielessäsi muovaa sitä, mitä tunnet.</p>
        <p><strong>Kun seuraavan kerran kuulet kappaleen,</strong> kuvaile ensin sen tunnelma. Kiinnitä sitten huomiota tempoon ja laula melodiaa mukana. Tarkista vasta sen jälkeen, onko loppusointu duuria vai mollia. Näin erotat kysymykset toisistaan, vaikka hyvästit olisivat duurissa.</p>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Experimento de escuta</span>
        <h2>Reencontro ou despedida?</h2>
        <p class="article-lead">Duas pessoas acenam uma para a outra na estação. O trem está chegando ou partindo? Ouça as duas versões. Qual combina com cada cena, para você?</p>

        <div class="article-highlight-box">
          <h3>O que muda na segunda vez?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Animada</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lenta</button>
          </div>
        </div>

        <p>As duas versões usam <strong>Dó maior, Fá maior, Sol maior e de novo Dó maior</strong>. Até as notas de cima sobem exatamente do mesmo jeito. Mas, em B, cada novo acorde demora duas vezes e meia mais para chegar. Cante junto as notas de cima. No terceiro acorde, você sente a espera pela última nota?</p>

        <h3>O que “maior” diz?</h3>
        <p>Toque Dó, Mi e Sol juntos, e você ouve uma tríade de Dó maior. O Mi fica uma terça maior acima do Dó. Esse intervalo mostra que a tríade é maior. Se a música parece alegre, calma ou saudosa, depende também de <strong>como as notas se movem</strong>.</p>

        <div class="article-highlight-box">
          <h3>Agora siga a nota de cima</h3>
          <p>Compare B e C. As duas têm a mesma lentidão. Murmure junto uma linha e depois a outra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Subindo</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Descendo</button>
          </div>
        </div>

        <p>Em B, a linha de cima sobe grau por grau até a tônica <strong>(Sol – Lá – Si – Dó)</strong>. Em C, ela desce <strong>(Dó – Lá – Sol – Mi)</strong>. Todas as outras vozes continuam iguais. A linha descendente pode soar como um suspiro. Talvez você ouça nela até um alívio.</p>
        <p>Experimente com a própria voz. Diga “até logo” duas vezes: primeiro rápido, com a voz subindo; depois devagar, com a voz descendo. Na segunda vez, talvez você ouça um toque de tristeza na despedida. Reconhecemos esses padrões conhecidos da fala também na melodia.</p>
        <h3>De volta à estação</h3>
        <p>Toque C de novo e imagine alguém finalmente descendo do trem. Depois ouça a mesma versão enquanto imagina o trem partindo. A sensação muda? A história que você tem em mente também molda o que você sente.</p>
        <p><strong>Na próxima vez que ouvir uma música,</strong> descreva primeiro o clima. Depois preste atenção no andamento e cante a melodia junto. Só então verifique se o acorde final é maior ou menor. Assim você separa as duas perguntas, mesmo quando uma despedida está em maior.</p>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">聴く実験</span>
        <h2>再会？ それとも別れ？</h2>
        <p class="article-lead">駅で、2人が手を振り合っています。電車は着いたところ？ それとも出ていくところ？ 両方のバージョンを聴きましょう。どちらの場面に、どちらが合いますか？</p>

        <div class="article-highlight-box">
          <h3>2回目は、何が変わる？</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · 軽快</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · ゆっくり</button>
          </div>
        </div>

        <p>どちらも<strong>Cメジャー、Fメジャー、Gメジャー、そしてまたCメジャー</strong>です。いちばん上の音も、まったく同じように上がります。でもBでは、新しいコードが来るまでの時間が2.5倍です。上の音をいっしょに歌いましょう。3つ目のコードで、最後の音を待つ感じがしますか？</p>

        <h3>「長調」からわかること</h3>
        <p>C、E、Gを同時に弾くと、Cメジャーの三和音が聞こえます。EはCの長3度上で、この音程が長三和音の印です。明るく、穏やかに、それとも切なく感じるかは、<strong>音がどう動くか</strong>にもよります。</p>

        <div class="article-highlight-box">
          <h3>今度は上の音を追う</h3>
          <p>BとCを比べましょう。どちらも同じくらいゆっくりです。まず片方の線を、次にもう片方をハミングしましょう。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · 上がる</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · 下がる</button>
          </div>
        </div>

        <p>Bでは、いちばん上の線が1歩ずつ主音へ上がります<strong>（G – A – B – C）</strong>。Cでは下がります<strong>（C – A – G – E）</strong>。ほかの声部はすべて同じです。下がる線は、ため息のように聞こえるかもしれません。ほっとした気持ちが聞こえるかもしれません。</p>
        <p>自分の声でも試しましょう。「またね」を2回言います。1回目は早く、声を上げて。2回目はゆっくり、声を下げて。2回目には、別れの寂しさが少し聞こえるかもしれません。話し方のおなじみの形は、メロディの中にも聞こえるのです。</p>
        <h3>もう一度、駅で</h3>
        <p>Cをもう一度鳴らして、待っていた人がやっと電車から降りてくるところを思い浮かべてください。次に、電車が出ていくところを思い浮かべながら、同じバージョンを聴きます。違って感じますか？ 頭の中の物語も、感じ方を変えます。</p>
        <p><strong>次に曲を聴くときは、</strong>まず気分を言葉にしてみましょう。それからテンポに耳をすませ、メロディをいっしょに歌います。最後のコードがメジャーかマイナーかを確かめるのは、そのあとです。そうすれば、別れの歌が長調でも、2つの問いを分けて考えられます。</p>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">듣기 실험</span>
        <h2>만남일까요, 헤어짐일까요?</h2>
        <p class="article-lead">기차역 승강장에서 두 사람이 손을 흔들어요. 기차가 막 들어오는 걸까요, 떠나는 걸까요? 두 버전을 들어 보세요. 어느 쪽이 어느 장면에 어울리나요?</p>

        <div class="article-highlight-box">
          <h3>두 번째에는 무엇이 달라지나요?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · 빠르게</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · 느리게</button>
          </div>
        </div>

        <p>두 버전 모두 <strong>C 메이저, F 메이저, G 메이저, 다시 C 메이저</strong> 코드예요. 가장 높은 음도 똑같이 올라가요. 하지만 B에서는 다음 코드가 올 때까지 두 배 반이나 걸려요. 가장 높은 음을 함께 불러 보세요. 세 번째 코드에서 마지막 음을 얼마나 오래 기다리는지 느껴지나요?</p>

        <h3>‘장조’라는 말은 무엇을 알려 줄까요?</h3>
        <p>C, E, G를 함께 연주하면 C 장3화음이 들려요. E는 C보다 장3도 위에 있어요. 그래서 장조의 소리인 것을 알 수 있어요. 음악이 기쁜지 차분한지 애틋한지는 <strong>음이 어떻게 움직이는지</strong>에도 달려 있어요.</p>

        <div class="article-highlight-box">
          <h3>이제 가장 높은 음을 따라가 보세요</h3>
          <p>B와 C를 견주어 보세요. 둘 다 똑같이 느려요. 먼저 한 선을, 그다음 다른 선을 흥얼거려 보세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · 위로</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · 아래로</button>
          </div>
        </div>

        <p>B에서는 맨 위 성부가 한 걸음씩 으뜸음으로 올라가요<strong>(G – A – B – C)</strong>. C에서는 내려가요<strong>(C – A – G – E)</strong>. 나머지 성부는 모두 그대로예요. 내려가는 선은 한숨처럼 들릴 수 있어요. 어쩌면 안도감이 들릴지도 몰라요.</p>
        <p>목소리로 해 보세요. “또 봐요”를 두 번 말하는데, 한 번은 빠르고 끝을 올려서, 한 번은 느리고 끝을 내려서 말해요. 두 번째에는 벌써 헤어지는 느낌이 조금 묻어날지도 몰라요. 이렇게 익숙한 움직임을 멜로디에서도 들을 수 있어요.</p>
        <h3>다시 승강장으로</h3>
        <p>C를 한 번 더 재생하고, 누군가 드디어 기차에서 내리는 모습을 떠올려 보세요. 그다음 같은 버전을 떠나는 기차의 모습과 함께 들어 보세요. 느낌이 달라지나요? 머릿속의 이야기도 느낌을 만들어요.</p>
        <p><strong>다음에 노래를 들을 때는</strong> 먼저 분위기를 말로 그려 보세요. 그다음 빠르기를 듣고 멜로디를 따라 불러 보세요. 마지막에야 끝 화음이 장화음인지 단화음인지 확인하세요. 그러면 헤어짐이 장조로 들려도 둘을 나누어 들을 수 있어요.</p>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hallási kísérlet</span>
        <h2>Viszontlátás vagy búcsú?</h2>
        <p class="article-lead">Két ember integet egymásnak a peronon. Most érkezik a vonat, vagy éppen indul? Hallgasd meg mindkét változatot. Szerinted melyik melyik jelenethez illik?</p>

        <div class="article-highlight-box">
          <h3>Mi változik másodszorra?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Lendületesen</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lassan</button>
          </div>
        </div>

        <p>Mindkét változatban ezt hallod: <strong>C-dúr, F-dúr, G-dúr és újra C-dúr</strong>. Még a legmagasabb hangok is pontosan ugyanúgy emelkednek. A B-ben azonban két és félszer annyi idő telik el a következő akkordig. Énekeld a legmagasabb hangot. Érzed a harmadik akkordnál, milyen sokáig vársz az utolsó hangra?</p>

        <h3>Mit árul el a „dúr” szó?</h3>
        <p>Ha együtt játszod a C, az E és a G hangot, C-dúr hármashangzatot hallasz. Az E egy nagy terccel van a C fölött. Erről ismered fel itt a dúrt. Hogy a zene vidámnak, nyugodtnak vagy borongósnak hat-e rád, az attól is függ, <strong>hogyan mozognak a hangok</strong>.</p>

        <div class="article-highlight-box">
          <h3>Most kövesd a legmagasabb hangot</h3>
          <p>Hasonlítsd össze a B-t és a C-t. Mindkettő egyformán lassú. Dúdold előbb az egyik vonalat, aztán a másikat.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Felfelé</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Lefelé</button>
          </div>
        </div>

        <p>A B-ben a felső szólam lépésről lépésre emelkedik az alaphangig <strong>(G – A – H – C)</strong>. A C-ben ereszkedik <strong>(C – A – G – E)</strong>. Az összes többi szólam ugyanaz marad. Az ereszkedő vonal sóhajnak hangozhat. Talán megkönnyebbülést is hallasz benne.</p>
        <p>Próbáld ki a saját hangoddal. Mondd ki kétszer: „Viszlát!”, egyszer gyorsan és emelkedő hanggal, aztán lassan és ereszkedő hanggal. Másodszorra talán már egy kis búcsú is cseng benne. Az ilyen ismerős mozgásokat egy dallamban is meghallhatjuk.</p>
        <h3>Vissza a peronra</h3>
        <p>Játszd le még egyszer a C-t, és képzeld el, hogy végre leszáll valaki a vonatról. Aztán hallgasd meg ugyanazt a változatot az induló vonat képével. Megváltozik a benyomásod? A fejedben lévő történet is alakítja, amit érzel.</p>
        <p><strong>A következő dalnál</strong> előbb írd le a hangulatot. Aztán figyelj a tempóra, és énekeld a dallamot. Csak utána nézd meg, dúr vagy moll-e a záróakkord. Így szét tudod választani a kettőt, akkor is, ha egy búcsú dúrban szól.</p>
      </div>
    `
  }))
});
