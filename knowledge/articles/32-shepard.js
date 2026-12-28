// Lauscher • Wissen – articles/32-shepard
"use strict";

registerArticle({
  id: "art-shepard",
  icon: articleIcon("inst-electronic"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Die Tonleiter, die niemals endet",
    "en": "The scale that never ends",
    "fr": "La gamme sans fin",
    "es": "La escala que nunca termina",
    "it": "La scala che non finisce mai",
    "nl": "De toonladder die nooit ophoudt",
    "da": "Skalaen som aldrig tager slut",
    "no": "Skalaen som aldri tar slutt",
    "pl": "Skala, która nigdy się nie kończy",
    "cs": "Stupnice, která nikdy nekončí",
    "tr": "Hiç bitmeyen gam",
    "uk": "Гама, що ніколи не закінчується",
    "ur": "وہ اسکیل جو کبھی ختم نہیں ہوتا",
    "ar": "السلم الموسيقي الذي لا ينتهي",
    "sv": "Skalan som aldrig tar slut",
    "el": "Η κλίμακα που δεν τελειώνει ποτέ",
    fi: "Asteikko, joka ei lopu koskaan",
    pt: "A escala que nunca termina",
    ja: "終わらない音階",
    ko: "끝없이 올라가는 음계",
    hu: "A skála, amely sosem ér véget"
  }),
  subtitle: text({
    "de": "Hör die Shepard-Tonleiter und entdecke, wie drei Stimmen eine endlose Treppe bilden.",
    "en": "Hear the Shepard scale and discover how three voices build an endless staircase.",
    "fr": "Écoute la gamme de Shepard et découvre comment trois voix forment un escalier sans fin.",
    "es": "Escucha la escala de Shepard y descubre cómo tres voces forman una escalera sin fin.",
    "it": "Ascolta la scala di Shepard e scopri come tre voci creano una scala senza fine.",
    "nl": "Luister naar de Shepardtoonladder en ontdek hoe drie stemmen een eindeloze trap vormen.",
    "da": "Hør Shepard-skalaen og opdag hvordan tre stemmer danner en endeløs trappe.",
    "no": "Hør Shepard-skalaen og oppdag hvordan tre stemmer danner en endeløs trapp.",
    "pl": "Posłuchaj skali Sheparda i odkryj, jak trzy głosy tworzą schody bez końca.",
    "cs": "Poslechni si Shepardovu stupnici a objev, jak tři hlasy vytvoří nekonečné schody.",
    "tr": "Shepard gamını dinle ve üç sesin nasıl sonsuz bir merdiven oluşturduğunu keşfet.",
    "uk": "Послухай гаму Шепарда й дізнайся, як три голоси утворюють нескінченні сходи.",
    "ur": "شیپرڈ اسکیل سنیں اور جانیں کہ تین آوازیں مل کر ایسی سیڑھی کیسے بناتی ہیں جس کا کوئی سرا نہیں۔",
    "ar": "استمع إلى سلّم شيبرد واكتشف كيف تشكّل ثلاثة أصوات درجًا لا نهاية له.",
    "sv": "Lyssna på Shepard-skalan och upptäck hur tre stämmor bildar en oändlig trappa.",
    "el": "Άκου την κλίμακα του Σέπαρντ και ανακάλυψε πώς τρεις φωνές φτιάχνουν ατελείωτα σκαλοπάτια.",
    fi: "Kuuntele Shepardin asteikko ja selvitä, miten kolme ääntä rakentaa loputtomat portaat.",
    pt: "Ouça a escala de Shepard e descubra como três vozes constroem uma escada sem fim.",
    ja: "シェパード・トーンを聴いて、3つの声が終わりのない階段を作る仕組みを見つける",
    ko: "셰퍼드 음계를 듣고, 세 성부가 어떻게 끝없는 계단을 만드는지 알아보세요.",
    hu: "Hallgasd meg a Shepard-skálát, és fedezd fel, hogyan alkot három szólam végtelen lépcsőt."
  }),
  tag: text({
    "de": "Hörillusion",
    "en": "Auditory illusion",
    "fr": "Illusion sonore",
    "es": "Ilusión auditiva",
    "it": "Illusione sonora",
    "nl": "Gehoorillusie",
    "da": "Lydillusion",
    "no": "Lydillusjon",
    "pl": "Złudzenie słuchowe",
    "cs": "Sluchový klam",
    "tr": "İşitsel yanılsama",
    "uk": "Слухова ілюзія",
    "ur": "سماعت کا دھوکا",
    "ar": "خداع سمعي",
    "sv": "Ljudillusion",
    "el": "Ακουστική πλάνη",
    fi: "Kuuloharha",
    pt: "Ilusão auditiva",
    ja: "音の錯覚",
    ko: "청각 착각",
    hu: "Hallási illúzió"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wie hoch kommt die Tonleiter?</h2>
        <p class="article-lead">Lauschebär hat eine Treppe aus Tönen gebaut. Schließ die Augen und geh mit der Hand bei jedem Schritt ein Stück mit. Wo ist deine Hand, wenn der letzte Ton verklingt?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Die Klangtreppe</span><span class="demo-action">Abspielen</span></button>
        <p>Wie viel höher klingt der letzte Ton als der erste? Versuch, den Abstand zu schätzen. Ein kleiner Schritt, eine Oktave oder sogar mehrere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Nur Anfang und Ende</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Wie weit bist du gekommen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du bist wieder am Ausgangspunkt. Nach zwölf Halbtonschritten hörst du wieder genau den Anfangsklang. In diesem Beispiel hast du die Runde dreimal gemacht. Wenn deine Hand jetzt weit oben ist, hat die Täuschung funktioniert.</p>
          </div>
        </details>

        <h3>Wer übernimmt die nächste Stufe?</h3>
        <p>Stell dir vor, drei Menschen singen dieselbe Melodie. Eine Stimme singt tief, die zweite eine Oktave höher und die dritte noch eine Oktave darüber. Alle steigen gemeinsam Halbton für Halbton auf.</p>
        <p>Jetzt wird die höchste Stimme immer leiser. Gleichzeitig kommt von unten eine leise Stimme immer deutlicher durch. So kannst du dem Aufstieg folgen, obwohl der Klang als Ganzes in derselben Höhenlage bleibt. Diese Hörtäuschung heißt <strong>Shepard-Tonleiter</strong>.</p>

        <div class="article-highlight-box">
          <h3>Hör dir die drei Schichten an</h3>
          <p>Lauschebär nimmt dafür reine Sinustöne. Jeder Balken steht für einen Klang der Runde. Seine Höhe zeigt, wie laut die jeweilige Schicht eingemischt wird. Hör zuerst oben hin.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Oben</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Die Töne steigen und verschwinden dabei fast unbemerkt. Ab wann hörst du sie nicht mehr?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Unten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Hier beginnt es mit Stille. Hörst du, wie sich die tiefen Töne nach vorn schieben?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Mitte</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Diese Stimme ist auf halbem Weg am stärksten. Sie verbindet die beiden anderen.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Eine Runde zusammen</span><span class="demo-action">Abspielen</span></button>
          <p>Am Ende klingt die untere Stimme genau so hoch und so laut wie die mittlere am Anfang. Die mittlere hat den Platz der oberen übernommen. Damit kann die nächste Runde beginnen.</p>
        </div>

        <h3>Geht es auch bergab?</h3>
        <p>Dreh die Treppe um. An welchem Ende muss jetzt eine Stimme leiser werden, damit der Abstieg immer weitergehen kann?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Die Treppe abwärts</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Die Richtung prüfen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Diesmal verschwindet die tiefste Stimme. Oben kommt eine neue hinzu. Wenn du einen Wechsel hörst, folge beim nächsten Mal nur dem Abstand zwischen zwei aufeinanderfolgenden Klängen.</p>
          </div>
        </details>

        <h3>Beim nächsten Musikhören</h3>
        <p>Achte beim nächsten langen Anstieg vor einem Refrain auf den Bass. Steigt er mit der Melodie auf, bleibt er liegen oder setzt er zwischendurch tiefer wieder ein? Hör die Stelle zweimal und folge jedes Mal einer anderen Stimme.</p>
        <p>Im Frequenztraining kannst du mit einzelnen Sinustönen üben, tiefe, mittlere und hohe Lagen zu unterscheiden.</p>
      </div>`,
    en: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>How high does the scale go?</h2>
        <p class="article-lead">Lauschebär has built a staircase out of sound. Close your eyes and move your hand a little with each step. Where is your hand when the last note fades?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>The sound staircase</span><span class="demo-action">Play</span></button>
        <p>How much higher does the last note sound than the first? Take a guess. A small step, an octave or even several octaves?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Just the first and last notes</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>How far did you get?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>You’re back where you started. After twelve semitones you hear exactly the same sound as at the start. You went around three times in this example. If your hand is way up in the air, the illusion worked.</p>
          </div>
        </details>

        <h3>Who takes the next step?</h3>
        <p>Imagine three people singing the same melody. One voice sings low, the second an octave higher and the third another octave above that. All three climb together, one semitone at a time.</p>
        <p>Now the highest voice gets quieter and quieter. At the same time a soft voice down below comes through more clearly. You can follow the climb even though the sound as a whole stays in the same range. This illusion is called the <strong>Shepard scale</strong>.</p>

        <div class="article-highlight-box">
          <h3>Listen to the three layers</h3>
          <p>Lauschebär uses pure sine tones for the voices. Each bar represents one sound in the cycle. Its height shows the level of that layer in the mix. Start at the top.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>High layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>The notes rise and fade almost imperceptibly. When do you lose track of them?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Low layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>This one starts in silence. Can you hear the low notes gradually coming to the fore?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Middle layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>This voice is strongest halfway through. It ties the other two together.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>One cycle together</span><span class="demo-action">Play</span></button>
          <p>At the end, the low voice matches the pitch and level of the middle voice at the start. The middle voice has taken the place of the high one. Now the next cycle can begin.</p>
        </div>

        <h3>Can you go down too?</h3>
        <p>Turn the staircase around. Which end needs to fade away now for the descent to keep going?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Down the stairs</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check the direction</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>This time the lowest voice fades away. A new one comes in at the top. If you hear the changeover, try listening just to the distance between successive sounds next time.</p>
          </div>
        </details>

        <h3>Next time you listen to music</h3>
        <p>Listen to the bass the next time you hear a long climb into a chorus. Does it rise with the melody, stay on one note or start again lower down along the way? Play the passage twice and follow a different voice each time.</p>
        <p>In frequency training you can practice telling low, middle and high registers apart using individual sine tones.</p>
      </div>`,
    fr: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Jusqu’où monte la gamme ?</h2>
        <p class="article-lead">Lauschebär a construit un escalier en sons. Ferme les yeux et déplace un peu la main à chaque marche. Où est ta main quand la dernière note s’éteint ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>L’escalier sonore</span><span class="demo-action">Écouter</span></button>
        <p>De combien la dernière note te paraît-elle plus aiguë que la première ? Essaie d’estimer l’écart. Un petit intervalle, une octave ou même plusieurs ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Le début et la fin seuls</span><span class="demo-action">Écouter</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Où en es-tu ?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Te voilà au point de départ. Après douze demi-tons, tu entends exactement le même son qu’au début. Ici, tu as fait trois tours. Si ta main est tout en haut, l’illusion a fonctionné.</p>
          </div>
        </details>

        <h3>Qui prend le relais ?</h3>
        <p>Imagine trois personnes qui chantent la même mélodie. La première chante dans le grave, la deuxième une octave plus haut et la troisième encore une octave au-dessus. Toutes trois montent ensemble, demi-ton par demi-ton.</p>
        <p>La voix la plus aiguë s’estompe peu à peu. En même temps, une voix discrète se fait de mieux en mieux entendre dans le grave. Tu peux suivre la montée alors que l’ensemble reste dans le même registre. Cette illusion s’appelle la <strong>gamme de Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Écoute les trois voix</h3>
          <p>Lauschebär utilise des sons sinusoïdaux purs. Chaque barre correspond à un son du cycle. Sa hauteur indique le volume de la voix dans le mélange. Commence par la voix aiguë.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Aigu</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Écouter</span></button>
          <p>Les notes montent et s’effacent presque sans que tu t’en aperçoives. À quel moment cesses-tu de les entendre ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Écouter</span></button>
          <p>Tout commence dans le silence. Entends-tu les notes graves passer peu à peu au premier plan ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Médium</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Écouter</span></button>
          <p>Cette voix est la plus forte à mi-chemin. Elle relie les deux autres.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Un tour à trois voix</span><span class="demo-action">Écouter</span></button>
          <p>À la fin, la voix grave a la même hauteur et le même volume que la voix du milieu au départ. Celle du milieu a pris la place de la voix aiguë. Le tour suivant peut commencer.</p>
        </div>

        <h3>Et si on descendait ?</h3>
        <p>Prends l’escalier dans l’autre sens. De quel côté une voix doit-elle s’effacer pour que la descente puisse continuer ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>En descendant</span><span class="demo-action">Écouter</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vérifie le sens</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Cette fois, la voix la plus grave disparaît. Une autre entre dans l’aigu. Si tu entends le passage de relais, essaie de suivre seulement l’écart entre deux sons successifs à la prochaine écoute.</p>
          </div>
        </details>

        <h3>À ta prochaine écoute</h3>
        <p>La prochaine fois que tu entends une longue montée avant un refrain, écoute la basse. Monte-t-elle avec la mélodie, reste-t-elle sur une note ou repart-elle plus bas en cours de route ? Écoute deux fois le passage en suivant une voix différente à chaque fois.</p>
        <p>Dans l’entraînement aux fréquences, des sons sinusoïdaux isolés t’aident à distinguer le grave, le médium et l’aigu.</p>
      </div>`,
    es: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Hasta dónde sube la escala?</h2>
        <p class="article-lead">Lauschebär ha construido una escalera de sonidos. Cierra los ojos y mueve un poco la mano con cada peldaño. ¿Dónde está tu mano cuando se apaga la última nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>La escalera sonora</span><span class="demo-action">Reproducir</span></button>
        <p>¿Cuánto más aguda te parece la última nota que la primera? Intenta calcular la distancia. ¿Un intervalo pequeño, una octava o incluso varias?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Solo el principio y el final</span><span class="demo-action">Reproducir</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>¿Hasta dónde has llegado?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Has vuelto al punto de partida. Tras doce semitonos oyes exactamente el mismo sonido que al principio. En este ejemplo has dado tres vueltas. Si tienes la mano en alto, la ilusión ha funcionado.</p>
          </div>
        </details>

        <h3>¿Quién toma el relevo?</h3>
        <p>Imagina a tres personas cantando la misma melodía. Una canta en el registro grave, la segunda una octava más arriba y la tercera otra octava por encima. Las tres suben juntas, semitono a semitono.</p>
        <p>La voz más aguda pierde volumen poco a poco. Al mismo tiempo, una voz suave empieza a oírse cada vez más en los graves. Puedes seguir el ascenso aunque el conjunto se mantenga en el mismo registro. Esta ilusión se llama <strong>escala de Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Escucha las tres capas</h3>
          <p>Lauschebär usa tonos sinusoidales puros. Cada barra representa un sonido del ciclo. Su altura indica el volumen de esa capa en la mezcla. Empieza por la voz aguda.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Aguda</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Reproducir</span></button>
          <p>Las notas suben y se desvanecen casi sin que te des cuenta. ¿Cuándo dejas de oírlas?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Reproducir</span></button>
          <p>Aquí todo empieza en silencio. ¿Oyes cómo las notas graves pasan poco a poco a primer plano?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Media</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Reproducir</span></button>
          <p>Esta voz alcanza su máximo volumen a mitad de camino. Une las otras dos.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Una vuelta con las tres voces</span><span class="demo-action">Reproducir</span></button>
          <p>Al final, la voz grave tiene la misma altura y el mismo volumen que la voz media al principio. La voz media ha ocupado el lugar de la aguda. Ya puede empezar la siguiente vuelta.</p>
        </div>

        <h3>¿Y si bajamos?</h3>
        <p>Recorre la escalera al revés. ¿En qué extremo debe perder volumen una voz para que el descenso pueda continuar?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Escalera abajo</span><span class="demo-action">Reproducir</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comprueba la dirección</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Esta vez desaparece la voz más grave. Por arriba entra una nueva. Si notas el relevo, la próxima vez fíjate solo en la distancia entre dos sonidos consecutivos.</p>
          </div>
        </details>

        <h3>La próxima vez que escuches música</h3>
        <p>Cuando oigas una subida larga antes de un estribillo, presta atención al bajo. ¿Sube con la melodía, mantiene una nota o vuelve a empezar más abajo en algún momento? Escucha el pasaje dos veces y sigue una voz distinta cada vez.</p>
        <p>En el entrenamiento de frecuencias puedes practicar con tonos sinusoidales aislados para distinguir los registros grave, medio y agudo.</p>
      </div>`,
    it: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Quanto sale la scala?</h2>
        <p class="article-lead">Lauschebär ha costruito una scala fatta di suoni. Chiudi gli occhi e sposta un po’ la mano a ogni gradino. Dove si trova la tua mano quando si spegne l’ultima nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>La scala di suoni</span><span class="demo-action">Riproduci</span></button>
        <p>Quanto ti sembra più acuta l’ultima nota rispetto alla prima? Prova a stimare la distanza. Un piccolo intervallo, un’ottava o addirittura più ottave?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Solo l’inizio e la fine</span><span class="demo-action">Riproduci</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>A che punto sei?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Sei di nuovo al punto di partenza. Dopo dodici semitoni senti esattamente lo stesso suono dell’inizio. In questo esempio hai fatto tre giri. Se hai la mano in alto, l’illusione ha funzionato.</p>
          </div>
        </details>

        <h3>Chi prende il posto di chi?</h3>
        <p>Immagina tre persone che cantano la stessa melodia. Una canta nel registro grave, la seconda un’ottava sopra e la terza un’altra ottava più in alto. Salgono tutte insieme, semitono dopo semitono.</p>
        <p>La voce più acuta si affievolisce. Intanto una voce sommessa si fa sentire sempre più chiaramente nel registro grave. Riesci a seguire la salita anche se il suono d’insieme resta nello stesso registro. Questa illusione si chiama <strong>scala di Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Ascolta le tre voci</h3>
          <p>Lauschebär usa suoni sinusoidali puri. Ogni barra rappresenta un suono del giro. La sua altezza indica il volume di quella voce nel mix. Inizia dalla voce acuta.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Acuta</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Riproduci</span></button>
          <p>Le note salgono e svaniscono quasi senza che tu te ne accorga. Quando smetti di sentirle?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Riproduci</span></button>
          <p>Qui si parte dal silenzio. Senti come le note gravi emergono a poco a poco?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Media</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Riproduci</span></button>
          <p>Questa voce raggiunge il massimo volume a metà percorso. Collega le altre due.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Un giro a tre voci</span><span class="demo-action">Riproduci</span></button>
          <p>Alla fine la voce grave ha la stessa altezza e lo stesso volume che aveva la voce media all’inizio. La voce media ha preso il posto di quella acuta. Può iniziare il giro successivo.</p>
        </div>

        <h3>Funziona anche in discesa?</h3>
        <p>Percorri la scala al contrario. A quale estremità deve affievolirsi una voce perché la discesa possa continuare?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Giù per la scala</span><span class="demo-action">Riproduci</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controlla la direzione</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Stavolta scompare la voce più grave. In alto ne entra una nuova. Se senti il cambio, al prossimo ascolto concentrati solo sulla distanza fra due suoni consecutivi.</p>
          </div>
        </details>

        <h3>Al prossimo ascolto</h3>
        <p>Quando senti una lunga salita prima di un ritornello, fai attenzione al basso. Sale con la melodia, resta su una nota o a un certo punto riparte più in basso? Ascolta il passaggio due volte seguendo ogni volta una voce diversa.</p>
        <p>Nell’allenamento sulle frequenze puoi esercitarti a distinguere i registri grave, medio e acuto con singoli suoni sinusoidali.</p>
      </div>`,
    nl: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Hoe hoog komt de toonladder?</h2>
        <p class="article-lead">Lauschebär heeft een trap van tonen gebouwd. Sluit je ogen en beweeg je hand bij elke trede een stukje mee. Waar is je hand als de laatste toon wegsterft?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>De klanktrap</span><span class="demo-action">Afspelen</span></button>
        <p>Hoeveel hoger klinkt de laatste toon dan de eerste? Probeer de afstand te schatten. Een klein stapje, een octaaf of zelfs meerdere octaven?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Alleen het begin en het einde</span><span class="demo-action">Afspelen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hoe ver ben je gekomen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Je bent terug bij het begin. Na twaalf halve tonen hoor je precies dezelfde klank als aan het begin. In dit voorbeeld heb je drie rondjes gemaakt. Als je hand nu hoog in de lucht hangt, heeft de illusie gewerkt.</p>
          </div>
        </details>

        <h3>Wie neemt het over?</h3>
        <p>Stel je voor dat drie mensen dezelfde melodie zingen. De eerste zingt laag, de tweede een octaaf hoger en de derde nog een octaaf daarboven. Alle drie gaan ze samen omhoog, telkens een halve toon.</p>
        <p>De hoogste stem klinkt steeds zachter. Tegelijk hoor je van onderaf een zachte stem steeds duidelijker. Zo kun je de stijgende lijn volgen terwijl de klank als geheel in hetzelfde register blijft. Deze illusie heet de <strong>Shepardtoonladder</strong>.</p>

        <div class="article-highlight-box">
          <h3>Luister naar de drie lagen</h3>
          <p>Lauschebär gebruikt zuivere sinustonen. Elk staafje staat voor één klank in het rondje. De hoogte laat zien hoe hard die laag in de mix klinkt. Begin bovenaan.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Hoog</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspelen</span></button>
          <p>De tonen stijgen en verdwijnen bijna ongemerkt. Wanneer hoor je ze niet meer?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Laag</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspelen</span></button>
          <p>Hier begint het met stilte. Hoor je hoe de lage tonen langzaam naar voren komen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Midden</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspelen</span></button>
          <p>Deze stem klinkt halverwege het sterkst. Ze verbindt de andere twee.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Samen een rondje</span><span class="demo-action">Afspelen</span></button>
          <p>Aan het eind klinkt de lage stem even hoog en even hard als de middelste aan het begin. De middelste heeft de plaats van de hoogste ingenomen. Nu kan het volgende rondje beginnen.</p>
        </div>

        <h3>Kan het ook omlaag?</h3>
        <p>Neem de trap in de andere richting. Aan welke kant moet een stem nu zachter worden om te kunnen blijven dalen?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>De trap af</span><span class="demo-action">Afspelen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controleer de richting</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Nu verdwijnt de laagste stem. Bovenaan komt er een nieuwe bij. Hoor je de wissel? Let dan de volgende keer alleen op de afstand tussen twee opeenvolgende klanken.</p>
          </div>
        </details>

        <h3>De volgende keer dat je muziek luistert</h3>
        <p>Let bij een lange stijgende lijn voor een refrein eens op de bas. Gaat die met de melodie mee omhoog, blijft hij op één toon of begint hij onderweg weer lager? Luister twee keer naar het fragment en volg telkens een andere stem.</p>
        <p>In de frequentietraining kun je met losse sinustonen oefenen om lage, middelhoge en hoge tonen te onderscheiden.</p>
      </div>`,
    da: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvor højt går skalaen?</h2>
        <p class="article-lead">Lauschebär har bygd en trappe af toner. Luk øjnene og flyt hånden lidt for hvert trin. Hvor er hånden når den sidste tone dør ud?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Lydtrappen</span><span class="demo-action">Afspil</span></button>
        <p>Hvor meget højere høres den sidste tone ud end den første? Prøv at anslå afstanden. Et lille trin, en oktav eller måske flere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Kun starten og slutningen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hvor langt kom du?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du er tilbage der du startet. Efter tolv halvtoner hører du præcis samme klang som i starten. I dette eksempel gik du tre runder. Hvis hånden di nu er højt i været, har illusionen virket.</p>
          </div>
        </details>

        <h3>Hvem tager over?</h3>
        <p>Forestil dig tre personer som synger samme melodi. Den første synger dybt, den anden en oktav højere og den tredje endnu en oktav over. Alle tre går opad sammen, en halvtone om gangen.</p>
        <p>Den højeste stemme bliver stadig svagere. Samtidig hører du en svag stemme nedenfra stadig tydeligere. Sådan kan du følge stigningen selv om klangen som helhed holder sig i samme register. Denne illusion kaldes <strong>Shepard-skalaen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lyt til de tre lagene</h3>
          <p>Lauschebär bruger rene sinustoner. Hver søjle svarer til én lyd i øvelsen. Jo højere søjlen er, jo kraftigere er lyden i mixet. Begynd øverst.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Øverst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspil</span></button>
          <p>Tonerne stiger og forsvinder næsten uden at du mærker det. Når slutter du at høre dem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Nederst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspil</span></button>
          <p>Her begynder det i stilhed. Hører du hvordan de dybe toner gradvis træder frem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Midten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspil</span></button>
          <p>Denne stemme er stærkest halvvejs. Den binder sammen de to andre.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Én runde sammen</span><span class="demo-action">Afspil</span></button>
          <p>Til sidst har den nederste stemme samme tonehøjde og styrke som den midterste havde i starten. Den midterste har taget pladsen til den øverste. Nu kan næste runde begynde.</p>
        </div>

        <h3>Går det an at gå ned også?</h3>
        <p>Gå nu ned ad trappen. I hvilken ende skal en stemme gradvist blive svagere, for at du kan blive ved med at høre bevægelsen nedad?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Ned trappen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek retningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Denne gang forsvinder den nederste stemme. En ny kommer ind øverst. Hvis du hører skiftet, kan du prøve at lytte kun til afstanden mellem to påfølgende klange næste gang.</p>
          </div>
        </details>

        <h3>Næste gang du hører på musik</h3>
        <p>Lyt til bassen næste gang du hører en lang stigning før et omkvæd. Går den op med melodien, holder den samme tone, eller begynder den igen længere nede undervejs? Hør partiet to gange og følg en ny stemme anden gang.</p>
        <p>I frekvenstræningen kan du øve med enkeltstående sinustoner på at skille mellem dybe, mellemlyse og lyse toner.</p>
      </div>`,
    no: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hvor høyt går skalaen?</h2>
        <p class="article-lead">Lauschebär har bygd en trapp av toner. Lukk øynene og flytt hånda litt for hvert trinn. Hvor er hånda når den siste tonen dør ut?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Lydtrappa</span><span class="demo-action">Spill av</span></button>
        <p>Hvor mye høyere høres den siste tonen ut enn den første? Prøv å anslå avstanden. Et lite trinn, en oktav eller kanskje flere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Bare starten og slutten</span><span class="demo-action">Spill av</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hvor langt kom du?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du er tilbake der du startet. Etter tolv halvtoner hører du nøyaktig samme klang som i starten. I dette eksemplet gikk du tre runder. Hvis hånda di nå er høyt i været, har illusjonen virket.</p>
          </div>
        </details>

        <h3>Hvem tar over?</h3>
        <p>Se for deg tre personer som synger samme melodi. Den første synger dypt, den andre en oktav høyere og den tredje enda en oktav over. Alle tre går oppover sammen, en halvtone om gangen.</p>
        <p>Den høyeste stemmen blir stadig svakere. Samtidig hører du en svak stemme nedenfra stadig tydeligere. Slik kan du følge stigningen selv om klangen som helhet holder seg i samme register. Denne illusjonen kalles <strong>Shepard-skalaen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lytt til de tre lagene</h3>
          <p>Lauschebär bruker rene sinustoner. Hver søyle står for én klang i runden. Høyden viser hvor sterkt dette laget er i miksen. Begynn øverst.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Øverst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spill av</span></button>
          <p>Tonene stiger og forsvinner nesten uten at du merker det. Når slutter du å høre dem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Nederst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spill av</span></button>
          <p>Her begynner det i stillhet. Hører du hvordan de dype tonene gradvis trer fram?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Midten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spill av</span></button>
          <p>Denne stemmen er sterkest halvveis. Den binder sammen de to andre.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Én runde sammen</span><span class="demo-action">Spill av</span></button>
          <p>På slutten har den nederste stemmen samme tonehøyde og styrke som den midterste hadde i starten. Den midterste har tatt plassen til den øverste. Nå kan neste runde begynne.</p>
        </div>

        <h3>Går det an å gå ned også?</h3>
        <p>Gå den andre veien i trappa. I hvilken ende må en stemme nå bli svakere for at vi skal kunne fortsette nedover?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Ned trappa</span><span class="demo-action">Spill av</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sjekk retningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Denne gangen forsvinner den nederste stemmen. En ny kommer inn øverst. Hvis du hører skiftet, kan du prøve å lytte bare til avstanden mellom to påfølgende klanger neste gang.</p>
          </div>
        </details>

        <h3>Neste gang du hører på musikk</h3>
        <p>Lytt til bassen neste gang du hører en lang stigning før et refreng. Går den opp med melodien, holder den samme tone, eller begynner den på nytt lenger nede underveis? Hør partiet to ganger og følg en ny stemme andre gang.</p>
        <p>I frekvenstreningen kan du øve med enkeltstående sinustoner på å skille mellom dype, mellomlyse og lyse toner.</p>
      </div>`,
    pl: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Jak wysoko sięga skala?</h2>
        <p class="article-lead">Lauschebär zbudował schody z dźwięków. Zamknij oczy i przy każdym stopniu przesuń nieco dłoń. Gdzie jest twoja dłoń, gdy wybrzmiewa ostatni dźwięk?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Dźwiękowe schody</span><span class="demo-action">Odtwórz</span></button>
        <p>O ile wyższy wydaje ci się ostatni dźwięk od pierwszego? Spróbuj ocenić odległość. Mały krok, oktawa, a może nawet kilka oktaw?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Tylko początek i koniec</span><span class="demo-action">Odtwórz</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Jak daleko udało ci się dojść?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Jesteś z powrotem w punkcie wyjścia. Po dwunastu półtonach słyszysz dokładnie to samo brzmienie co na początku. W tym przykładzie były trzy okrążenia. Jeśli trzymasz teraz dłoń wysoko w górze, złudzenie zadziałało.</p>
          </div>
        </details>

        <h3>Kto przejmuje kolejną nutę?</h3>
        <p>Wyobraź sobie trzy osoby śpiewające tę samą melodię. Pierwsza śpiewa nisko, druga o oktawę wyżej, a trzecia jeszcze o oktawę wyżej. Wszystkie trzy głosy wznoszą się razem, półton po półtonie.</p>
        <p>Najwyższy głos stopniowo cichnie. Jednocześnie coraz wyraźniej słychać cichy głos dochodzący z dołu. Możesz więc śledzić ruch w górę, choć całość pozostaje w tym samym rejestrze. To złudzenie nazywamy <strong>skalą Sheparda</strong>.</p>

        <div class="article-highlight-box">
          <h3>Posłuchaj trzech warstw</h3>
          <p>Lauschebär używa czystych tonów sinusoidalnych. Każdy słupek oznacza jedno współbrzmienie w cyklu. Jego wysokość pokazuje głośność danej warstwy w miksie. Zacznij od góry.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Góra</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Odtwórz</span></button>
          <p>Dźwięki wznoszą się i zanikają niemal niepostrzeżenie. Kiedy przestajesz je słyszeć?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Dół</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Odtwórz</span></button>
          <p>Tu na początku panuje cisza. Słyszysz, jak niskie dźwięki stopniowo wysuwają się na pierwszy plan?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Środek</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Odtwórz</span></button>
          <p>Ten głos brzmi najgłośniej w połowie drogi. Łączy dwa pozostałe.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Jeden cykl razem</span><span class="demo-action">Odtwórz</span></button>
          <p>Na końcu dolny głos brzmi tak samo wysoko i głośno jak środkowy na początku. Środkowy zajął miejsce górnego. Można rozpocząć kolejny cykl.</p>
        </div>

        <h3>A czy można też zejść?</h3>
        <p>Rusz po schodach w drugą stronę. Na którym końcu musi teraz cichnąć głos, żeby można było schodzić bez końca?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Po schodach w dół</span><span class="demo-action">Odtwórz</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sprawdź kierunek</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tym razem zanika najniższy głos. Na górze pojawia się nowy. Jeśli słyszysz zmianę, następnym razem skup się tylko na odległości między dwoma kolejnymi współbrzmieniami.</p>
          </div>
        </details>

        <h3>Przy kolejnym słuchaniu muzyki</h3>
        <p>Gdy usłyszysz długi pochód w górę przed refrenem, zwróć uwagę na bas. Czy wznosi się razem z melodią, trzyma jeden dźwięk, a może w pewnym momencie zaczyna od nowa niżej? Posłuchaj fragmentu dwa razy, za każdym razem śledząc inny głos.</p>
        <p>W treningu częstotliwości możesz ćwiczyć rozróżnianie niskiego, średniego i wysokiego rejestru na pojedynczych tonach sinusoidalnych.</p>
      </div>`,
    cs: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Jak vysoko stupnice dojde?</h2>
        <p class="article-lead">Lauschebär postavil schody z tónů. Zavři oči a s každým krokem posuň ruku o kousek. Kde bude tvoje ruka, až dozní poslední tón?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Zvukové schody</span><span class="demo-action">Přehrát</span></button>
        <p>O kolik výš zní poslední tón než první? Zkus vzdálenost odhadnout. Malý krok, oktáva, nebo dokonce několik oktáv?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Jen začátek a konec</span><span class="demo-action">Přehrát</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Jak vysoko teď jsi?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Jsi zase na začátku. Po dvanácti půltónových krocích slyšíš znovu přesně počáteční zvuk. V této ukázce zazní celé kolo třikrát. Jestli je tvoje ruka teď vysoko nahoře, klam zafungoval.</p>
          </div>
        </details>

        <h3>Kdo převezme další stupeň?</h3>
        <p>Představ si, že tutéž melodii zpívají tři lidé. Jeden hlas zpívá hluboko, druhý o oktávu výš a třetí ještě o oktávu výš. Všichni stoupají společně půltón za půltónem.</p>
        <p>Teď nejvyšší hlas postupně slábne. Zároveň zdola čím dál zřetelněji proniká slabý hlas. Díky tomu můžeš sledovat stoupání, i když zvuk jako celek zůstává ve stejné poloze. Tento sluchový klam se jmenuje <strong>Shepardova stupnice</strong>.</p>

        <div class="article-highlight-box">
          <h3>Poslechni si tři vrstvy</h3>
          <p>Lauschebär k tomu používá čisté sinusové tóny. Každý sloupec představuje jeden zvuk z kola. Jeho výška ukazuje, jak hlasitě je daná vrstva přimíchaná. Poslouchej nejdřív nahoře.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Nahoře</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Přehrát</span></button>
          <p>Tóny stoupají a skoro nepozorovaně přitom mizí. Od kdy je už neslyšíš?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Dole</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Přehrát</span></button>
          <p>Tady to začíná tichem. Slyšíš, jak se hluboké tóny derou dopředu?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Uprostřed</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Přehrát</span></button>
          <p>Tento hlas je nejsilnější v půlce cesty. Spojuje oba ostatní.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Jedno kolo společně</span><span class="demo-action">Přehrát</span></button>
          <p>Na konci zní spodní hlas přesně stejně vysoko a stejně hlasitě jako prostřední na začátku. Prostřední převzal místo vrchního. Tím může začít další kolo.</p>
        </div>

        <h3>Jde to i dolů?</h3>
        <p>Otoč schody obráceně. Na kterém konci teď musí hlas slábnout, aby sestup mohl jít pořád dál?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Schody dolů</span><span class="demo-action">Přehrát</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Ověřit směr</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tentokrát mizí nejhlubší hlas. Nahoře přibývá nový. Když zaslechneš změnu, sleduj příště jen vzdálenost mezi dvěma po sobě jdoucími zvuky.</p>
          </div>
        </details>

        <h3>Při dalším poslechu hudby</h3>
        <p>Až příště uslyšíš dlouhé stoupání před refrénem, všímej si basu. Stoupá s melodií, zůstává ležet, nebo mezitím nastoupí znovu níž? Poslechni si to místo dvakrát a pokaždé sleduj jiný hlas.</p>
        <p>V tréninku frekvencí si můžeš na jednotlivých sinusových tónech procvičit rozlišování hlubokých, středních a vysokých poloh.</p>
      </div>`,
    tr: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Gam ne kadar yükseliyor?</h2>
        <p class="article-lead">Lauschebär seslerden bir merdiven yaptı. Gözlerini kapat ve her basamakta elini biraz hareket ettir. Son ses söndüğünde elin nerede?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Ses merdiveni</span><span class="demo-action">Çal</span></button>
        <p>Son ses ilkinden ne kadar tiz geliyor? Aradaki mesafeyi tahmin et. Küçük bir adım mı, bir oktav mı, yoksa birkaç oktav mı?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Yalnızca ilk ve son ses</span><span class="demo-action">Çal</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Ne kadar ilerledin?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Başladığın yere döndün. On iki yarım ton sonra başlangıçtaki sesin aynısını duyuyorsun. Bu örnekte üç tur attın. Elin şimdi havadaysa yanılsama işe yaradı.</p>
          </div>
        </details>

        <h3>Sıradaki basamağı kim devralıyor?</h3>
        <p>Üç kişinin aynı melodiyi söylediğini düşün. Biri pes bir sesle söylüyor, ikincisi ondan bir oktav, üçüncüsü de ikinciden bir oktav daha tiz söylüyor. Üçü de her adımda yarım ton yükseliyor.</p>
        <p>En tiz ses giderek hafifliyor. Aynı anda aşağıdan gelen hafif bir ses gittikçe daha belirgin hâle geliyor. Böylece seslerin bütünü aynı bölgede kalsa da yükselişi takip edebiliyorsun. Bu işitsel yanılsamaya <strong>Shepard gamı</strong> denir.</p>

        <div class="article-highlight-box">
          <h3>Üç katmanı dinle</h3>
          <p>Lauschebär saf sinüs tonları kullanıyor. Her çubuk turdaki bir adımı gösteriyor. Çubuğun yüksekliği o katmanın miksteki ses düzeyini belirtiyor. En üstten başla.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Üst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Çal</span></button>
          <p>Sesler yükselirken neredeyse fark ettirmeden kayboluyor. Hangi noktadan sonra onları duyamıyorsun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Alt</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Çal</span></button>
          <p>Burada önce sessizlik var. Pes seslerin yavaş yavaş öne çıktığını duyuyor musun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Orta</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Çal</span></button>
          <p>Bu ses tam ortada en güçlü hâline ulaşıyor. Diğer ikisini birbirine bağlıyor.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Bir tur hep birlikte</span><span class="demo-action">Çal</span></button>
          <p>Turun sonunda alt ses, orta sesin başlangıçtaki perdesine ve ses düzeyine ulaşıyor. Orta ses de üst sesin yerini alıyor. Artık yeni tur başlayabilir.</p>
        </div>

        <h3>Peki ya aşağı inerken?</h3>
        <p>Merdiveni ters yönde kullan. İnişin sürüp gidebilmesi için bu kez hangi uçtaki sesin hafiflemesi gerekiyor?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Merdivenden aşağı</span><span class="demo-action">Çal</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Yönü kontrol et</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bu kez en pes ses kayboluyor. Yukarıdan yeni bir ses katılıyor. Değişimi duyarsan bir sonraki dinleyişte yalnızca art arda gelen iki ses arasındaki mesafeye odaklan.</p>
          </div>
        </details>

        <h3>Bir dahaki sefere müzik dinlerken</h3>
        <p>Nakarattan önce uzun bir yükseliş duyduğunda basa dikkat et. Bas melodiyle birlikte mi yükseliyor, aynı notada mı kalıyor, yoksa bir noktada daha pesten mi başlıyor? O bölümü iki kez dinle ve her seferinde farklı bir sesi takip et.</p>
        <p>Frekans alıştırmasında tek tek sinüs tonlarını dinleyerek pes, orta ve tiz ses bölgelerini ayırt etme pratiği yapabilirsin.</p>
      </div>`,
    uk: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Як високо піднімається гама?</h2>
        <p class="article-lead">Lauschebär побудував сходи зі звуків. Заплющ очі й на кожній сходинці трохи пересувай руку. Де твоя рука, коли стихає останній звук?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Звукові сходи</span><span class="demo-action">Грати</span></button>
        <p>Наскільки вищим за перший здається тобі останній звук? Спробуй оцінити відстань. Невеликий крок, октава чи навіть кілька октав?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Лише початок і кінець</span><span class="demo-action">Грати</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Як далеко вдалося піднятися?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Ти знову на початку. Через дванадцять півтонів чуєш те саме звучання, що й на старті. У цьому прикладі було три кола. Якщо твоя рука зараз високо вгорі, ілюзія спрацювала.</p>
          </div>
        </details>

        <h3>Хто підхоплює наступну ноту?</h3>
        <p>Уяви, що троє людей співають ту саму мелодію. Перший голос звучить низько, другий на октаву вище, а третій ще на октаву вище. Усі три голоси разом піднімаються на півтон за крок.</p>
        <p>Найвищий голос поступово стихає. Водночас знизу дедалі виразніше чути тихий голос. Так ти можеш стежити за рухом угору, хоча загальне звучання залишається в тому самому регістрі. Ця ілюзія має назву «<strong>гама Шепарда</strong>».</p>

        <div class="article-highlight-box">
          <h3>Послухай три шари</h3>
          <p>Lauschebär використовує чисті синусоїдальні тони. Кожен стовпчик відповідає одному кроку в колі. Його висота показує гучність цього шару в міксі. Почни з верхнього.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Верхній</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Грати</span></button>
          <p>Звуки піднімаються й майже непомітно зникають. Коли ти перестаєш їх чути?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Нижній</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Грати</span></button>
          <p>Тут спочатку тиша. Чуєш, як низькі звуки поступово виходять на передній план?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Середній</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Грати</span></button>
          <p>Цей голос найгучніший на півдорозі. Він поєднує два інші.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Одне коло разом</span><span class="demo-action">Грати</span></button>
          <p>Наприкінці нижній голос має таку саму висоту й гучність, як середній на початку. Середній зайняв місце верхнього. Можна починати наступне коло.</p>
        </div>

        <h3>А можна й униз?</h3>
        <p>Пройди сходами у зворотному напрямку. З якого краю тепер має стихати голос, щоб спуск міг тривати без кінця?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Сходами вниз</span><span class="demo-action">Грати</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Перевір напрямок</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Цього разу зникає найнижчий голос. Угорі з’являється новий. Якщо чуєш зміну, наступного разу зосередься лише на відстані між двома сусідніми співзвуччями.</p>
          </div>
        </details>

        <h3>Коли знову слухатимеш музику</h3>
        <p>Коли почуєш довгий підйом перед приспівом, зверни увагу на бас. Він піднімається разом із мелодією, тримає одну ноту чи в якийсь момент знову починає нижче? Послухай уривок двічі й щоразу стеж за іншим голосом.</p>
        <p>У вправі на розпізнавання частот можна вчитися розрізняти низький, середній і високий регістри за окремими синусоїдальними тонами.</p>
      </div>`,
    ur: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>اسکیل کتنی بلندی تک جاتا ہے؟</h2>
        <p class="article-lead">⁦Lauschebär⁩ نے سُروں کی ایک سیڑھی بنائی ہے۔ آنکھیں بند کریں اور ہر زینے کے ساتھ اپنا ہاتھ تھوڑا سا حرکت دیں۔ جب آخری سُر مدھم ہو کر ختم ہوتا ہے تو آپ کا ہاتھ کہاں ہوتا ہے؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>سُروں کی سیڑھی</span><span class="demo-action">چلائیں</span></button>
        <p>آخری سُر آپ کو پہلے سُر سے کتنا اونچا لگتا ہے؟ فاصلے کا اندازہ لگائیں۔ ایک چھوٹا سا قدم، ایک آکٹیو یا کئی آکٹیو؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>صرف پہلا اور آخری سُر</span><span class="demo-action">چلائیں</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>آپ کہاں تک پہنچے؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>آپ واپس وہیں پہنچ گئے ہیں جہاں سے چلے تھے۔ بارہ سیمی ٹون کے بعد آپ کو بالکل وہی آواز سنائی دیتی ہے جو شروع میں سنی تھی۔ اس مثال میں آپ نے تین چکر لگائے۔ اگر اب آپ کا ہاتھ ہوا میں کافی اوپر ہے تو آپ کے کانوں نے دھوکا کھایا ہے۔</p>
          </div>
        </details>

        <h3>اگلا قدم کون سی آواز اٹھاتی ہے؟</h3>
        <p>تصور کریں کہ تین لوگ ایک ہی دھن گا رہے ہیں۔ ایک نیچے سُروں میں گاتا ہے، دوسرا اس سے ایک آکٹیو اوپر اور تیسرا دوسرے سے ایک آکٹیو مزید اوپر۔ تینوں آوازیں ہر قدم پر ایک ساتھ ایک سیمی ٹون اوپر جاتی ہیں۔</p>
        <p>سب سے اونچی آواز آہستہ آہستہ مدھم ہوتی جاتی ہے۔ ساتھ ہی نیچے سے آنے والی ایک ہلکی سی آواز زیادہ واضح سنائی دینے لگتی ہے۔ یوں آپ کو سُر مسلسل اوپر جاتے محسوس ہوتے ہیں حالانکہ مجموعی آواز ایک ہی دائرے میں رہتی ہے۔ سماعت کے اس دھوکے کو <strong>شیپرڈ اسکیل</strong> کہتے ہیں۔</p>

        <div class="article-highlight-box">
          <h3>تینوں تہوں کو الگ الگ سنیں</h3>
          <p>⁦Lauschebär⁩ اس کے لیے خالص سائن ٹون استعمال کرتا ہے۔ ہر ستون چکر کے ایک سُر کو ظاہر کرتا ہے۔ ستون کی اونچائی بتاتی ہے کہ تمام آوازوں میں اس تہہ کی آواز کتنی بلند رکھی گئی ہے۔ پہلے اوپر والی تہہ سنیں۔</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>اوپر</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">چلائیں</span></button>
          <p>سُر اوپر جاتے ہیں اور اتنی آہستگی سے مدھم ہوتے ہیں کہ پتا ہی نہیں چلتا۔ آپ کو وہ کب سنائی دینا بند ہوتے ہیں؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>نیچے</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">چلائیں</span></button>
          <p>یہاں ابتدا خاموشی سے ہوتی ہے۔ کیا آپ کو نچلے سُر رفتہ رفتہ نمایاں ہوتے سنائی دیتے ہیں؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>درمیان</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">چلائیں</span></button>
          <p>یہ آواز آدھے راستے پر سب سے زیادہ زور سے سنائی دیتی ہے۔ یہ باقی دونوں آوازوں کو جوڑتی ہے۔</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>تینوں کا ایک چکر ایک ساتھ</span><span class="demo-action">چلائیں</span></button>
          <p>آخر میں نچلی آواز کا سُر اور اس کی شدت وہی ہوتی ہے جو شروع میں درمیانی آواز کی تھی۔ درمیانی آواز نے اوپر والی کی جگہ لے لی ہے۔ اب اگلا چکر شروع ہو سکتا ہے۔</p>
        </div>

        <h3>کیا نیچے بھی جا سکتے ہیں؟</h3>
        <p>سیڑھی پر الٹی سمت میں چلیں۔ اب کس سرے پر ایک آواز کو مدھم ہونا چاہیے تاکہ اترنے کا سلسلہ چلتا رہے؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>سیڑھی سے نیچے</span><span class="demo-action">چلائیں</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>سمت کی جانچ کریں</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>اس بار سب سے نچلی آواز غائب ہوتی ہے اور اوپر ایک نئی آواز شامل ہو جاتی ہے۔ اگر آپ کو یہ تبدیلی سنائی دے تو اگلی بار صرف دو لگاتار سُروں کے درمیان فاصلے پر توجہ دیں۔</p>
          </div>
        </details>

        <h3>اگلی بار جب آپ موسیقی سنیں</h3>
        <p>جب کسی گانے کے مکھڑے سے پہلے سُر دیر تک اوپر جاتے رہیں تو بیس پر توجہ دیں۔ کیا یہ دھن کے ساتھ اوپر جاتی ہے، ایک ہی سُر پر رہتی ہے یا بیچ میں کہیں نیچے سے دوبارہ شروع ہوتی ہے؟ اس حصے کو دو بار سنیں اور ہر بار ایک الگ آواز پر توجہ دیں۔</p>
        <p>فریکوئنسی کی مشق میں آپ الگ الگ سائن ٹون سن کر نچلے، درمیانی اور اونچے سُروں میں فرق کرنا سیکھ سکتے ہیں۔</p>
      </div>`,
    ar: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>إلى أي ارتفاع يصل السلّم؟</h2>
        <p class="article-lead">بنى ⁦Lauschebär⁩ درجًا من الأصوات. أغمض عينيك وحرّك يدك قليلًا مع كل درجة. أين تكون يدك حين تخفت النغمة الأخيرة؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>درج الأصوات</span><span class="demo-action">تشغيل</span></button>
        <p>بكم تبدو النغمة الأخيرة أعلى من الأولى؟ حاول تقدير المسافة. هل هي خطوة صغيرة أم أوكتاف واحد أم عدة أوكتافات؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>البداية والنهاية فقط</span><span class="demo-action">تشغيل</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>إلى أين وصلت؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>عدت إلى نقطة البداية. بعد اثنتي عشرة خطوة، كل منها نصف بُعد، تسمع الصوت نفسه الذي سمعته في البداية. أكملت في هذا المثال ثلاث دورات. إذا كانت يدك الآن عالية في الهواء فقد نجح الخداع السمعي.</p>
          </div>
        </details>

        <h3>أي صوت يتولّى الخطوة التالية؟</h3>
        <p>تخيّل ثلاثة أشخاص يغنّون اللحن نفسه. يغنّي الأول في طبقة منخفضة، والثاني أعلى منه بأوكتاف، والثالث أعلى من الثاني بأوكتاف آخر. تصعد الأصوات الثلاثة معًا بمقدار نصف بُعد في كل خطوة.</p>
        <p>يخفت الصوت الأكثر حدّة تدريجيًا. وفي الوقت نفسه يزداد وضوح صوت خافت يأتي من الطبقة المنخفضة. هكذا يمكنك تتبّع الصعود مع أن الأصوات مجتمعة تظل في النطاق نفسه. يُسمّى هذا الخداع السمعي <strong>سلّم شيبرد</strong>.</p>

        <div class="article-highlight-box">
          <h3>استمع إلى الطبقات الثلاث</h3>
          <p>يستخدم ⁦Lauschebär⁩ نغمات جيبية نقية. يمثّل كل عمود صوتًا واحدًا في الدورة، ويدلّ ارتفاعه على شدّة هذه الطبقة في المزيج. ابدأ بالطبقة العليا.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>العليا</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">تشغيل</span></button>
          <p>ترتفع النغمات وتتلاشى من دون أن تكاد تلاحظ ذلك. متى تتوقف عن سماعها؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>السفلى</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">تشغيل</span></button>
          <p>هنا تبدأ بالصمت. هل تسمع كيف تبرز النغمات المنخفضة شيئًا فشيئًا؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>الوسطى</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">تشغيل</span></button>
          <p>يبلغ هذا الصوت أقصى شدّته في منتصف الطريق. وهو يربط بين الصوتين الآخرين.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>دورة واحدة معًا</span><span class="demo-action">تشغيل</span></button>
          <p>في النهاية يصبح صوت الطبقة السفلى مساويًا لصوت الطبقة الوسطى في البداية من حيث الارتفاع والشدّة. ويأخذ صوت الطبقة الوسطى مكان صوت الطبقة العليا. الآن يمكن أن تبدأ الدورة التالية.</p>
        </div>

        <h3>هل يمكن النزول أيضًا؟</h3>
        <p>اسلك الدرج في الاتجاه المعاكس. عند أي طرف يجب أن يخفت أحد الأصوات هذه المرة كي يستمر النزول بلا نهاية؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>نزول الدرج</span><span class="demo-action">تشغيل</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>تحقّق من الاتجاه</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>هذه المرة يختفي الصوت الأغلظ ويظهر صوت جديد في الأعلى. إذا لاحظت التبدّل فحاول في المرة القادمة التركيز على المسافة بين كل صوتين متتاليين فقط.</p>
          </div>
        </details>

        <h3>في المرة القادمة التي تستمع فيها إلى الموسيقى</h3>
        <p>عندما تسمع صعودًا طويلًا قبل اللازمة، انتبه إلى الباص. هل يصعد مع اللحن أم يبقى على نغمة واحدة أم يبدأ من جديد في طبقة أخفض أثناء الصعود؟ استمع إلى المقطع مرتين وتابع صوتًا مختلفًا في كل مرة.</p>
        <p>في تدريب التردّدات يمكنك التدرّب على التمييز بين الطبقات المنخفضة والوسطى والعالية بالاستماع إلى نغمات جيبية منفردة.</p>
      </div>`,
    sv: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Hur högt når skalan?</h2>
        <p class="article-lead">Lauschebär har byggt en trappa av toner. Blunda och flytta handen en liten bit för varje steg. Var är handen när den sista tonen klingar ut?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Ljudtrappan</span><span class="demo-action">Spela</span></button>
        <p>Hur mycket högre låter den sista tonen än den första? Försök uppskatta avståndet. Ett litet steg, en oktav eller kanske flera?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Bara början och slutet</span><span class="demo-action">Spela</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hur långt kom du?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du är tillbaka där du började. Efter tolv halvtoner hör du precis samma klang som i början. I det här exemplet gick du tre varv. Om du håller handen högt i luften nu har illusionen fungerat.</p>
          </div>
        </details>

        <h3>Vem tar över?</h3>
        <p>Föreställ dig tre personer som sjunger samma melodi. Den första sjunger lågt, den andra en oktav högre och den tredje ytterligare en oktav upp. Alla tre går uppåt tillsammans, en halvton i taget.</p>
        <p>Den högsta stämman blir allt svagare. Samtidigt hör du en svag stämma nerifrån allt tydligare. På så sätt kan du följa stigningen trots att klangen som helhet ligger kvar i samma register. Den här illusionen kallas <strong>Shepard-skalan</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lyssna på de tre stämmorna</h3>
          <p>Lauschebär använder rena sinustoner. Varje stapel står för en klang under varvet. Höjden visar hur starkt stämman hörs i mixen. Börja högst upp.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Överst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spela</span></button>
          <p>Tonerna stiger och försvinner nästan utan att du märker det. När slutar du höra dem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Nederst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spela</span></button>
          <p>Här börjar det med tystnad. Hör du hur de låga tonerna gradvis träder fram?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Mitten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spela</span></button>
          <p>Den här stämman är starkast halvvägs. Den binder ihop de andra två.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Ett varv tillsammans</span><span class="demo-action">Spela</span></button>
          <p>I slutet har den nedersta stämman samma tonhöjd och styrka som den mellersta hade i början. Den mellersta har tagit den överstas plats. Nu kan nästa varv börja.</p>
        </div>

        <h3>Går det att gå ner också?</h3>
        <p>Ta trappan åt andra hållet. I vilken ände måste en stämma nu bli svagare för att vi ska kunna fortsätta neråt?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Nerför trappan</span><span class="demo-action">Spela</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kontrollera riktningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Den här gången försvinner den nedersta stämman. En ny kommer in högst upp. Om du hör bytet kan du nästa gång försöka lyssna bara på avståndet mellan två klanger i följd.</p>
          </div>
        </details>

        <h3>Nästa gång du lyssnar på musik</h3>
        <p>Lyssna på basen nästa gång du hör en lång stigning före en refräng. Går den upp med melodin, ligger den kvar på en ton eller börjar den om längre ner på vägen? Lyssna på avsnittet två gånger och följ en ny stämma andra gången.</p>
        <p>I frekvensträningen kan du öva på att skilja mellan lågt, mellanliggande och högt register med hjälp av enskilda sinustoner.</p>
      </div>`,
    el: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Πείραμα ακρόασης</span>
        <h2>Πόσο ψηλά φτάνει η κλίμακα;</h2>
        <p class="article-lead">Ο Lauschebär έφτιαξε σκαλοπάτια από ήχους. Κλείσε τα μάτια και μετακίνησε λίγο το χέρι σου σε κάθε σκαλοπάτι. Πού βρίσκεται το χέρι σου όταν σβήνει η τελευταία νότα;</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Ηχητικά σκαλοπάτια</span><span class="demo-action">Αναπαραγωγή</span></button>
        <p>Πόσο ψηλότερα από την πρώτη σού ακούγεται η τελευταία νότα; Δοκίμασε να εκτιμήσεις την απόσταση. Ένα μικρό βήμα, μια οκτάβα ή μήπως περισσότερες;</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Μόνο η αρχή και το τέλος</span><span class="demo-action">Αναπαραγωγή</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Πόσο μακριά έφτασες;</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Είσαι πάλι στην αρχή. Μετά από δώδεκα ημιτόνια ακούς ακριβώς τον ίδιο ήχο με αυτόν που άκουσες στην αρχή. Στο παράδειγμα έκανες τρεις κύκλους. Αν το χέρι σου είναι τώρα ψηλά, η πλάνη λειτούργησε.</p>
          </div>
        </details>

        <h3>Ποια φωνή παίρνει τη σκυτάλη;</h3>
        <p>Φαντάσου τρία άτομα να τραγουδούν την ίδια μελωδία. Η πρώτη φωνή τραγουδά χαμηλά, η δεύτερη μια οκτάβα ψηλότερα και η τρίτη άλλη μια οκτάβα πιο πάνω. Ανεβαίνουν και οι τρεις μαζί, ένα ημιτόνιο τη φορά.</p>
        <p>Η πιο ψηλή φωνή ακούγεται όλο και πιο σιγά. Ταυτόχρονα μια απαλή φωνή από χαμηλά ακούγεται όλο και πιο καθαρά. Έτσι μπορείς να παρακολουθείς την άνοδο, παρόλο που ο συνολικός ήχος μένει στην ίδια περιοχή. Αυτή η ακουστική πλάνη λέγεται <strong>κλίμακα του Σέπαρντ</strong>.</p>

        <div class="article-highlight-box">
          <h3>Άκου τις τρεις φωνές</h3>
          <p>Ο Lauschebär χρησιμοποιεί καθαρούς ημιτονοειδείς ήχους. Κάθε ράβδος αντιστοιχεί σε έναν ήχο του κύκλου. Το ύψος της δείχνει την ένταση της φωνής στη μίξη. Ξεκίνα από την ψηλή φωνή.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Ψηλή</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Αναπαραγωγή</span></button>
          <p>Οι νότες ανεβαίνουν και χάνονται σχεδόν ανεπαίσθητα. Πότε παύεις να τις ακούς;</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Χαμηλή</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Αναπαραγωγή</span></button>
          <p>Εδώ όλα ξεκινούν με σιωπή. Ακούς πώς οι χαμηλές νότες έρχονται σιγά σιγά στο προσκήνιο;</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Μεσαία</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Αναπαραγωγή</span></button>
          <p>Αυτή η φωνή ακούγεται πιο δυνατά στα μισά της διαδρομής. Συνδέει τις άλλες δύο.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Ένας κύκλος με όλες μαζί</span><span class="demo-action">Αναπαραγωγή</span></button>
          <p>Στο τέλος η χαμηλή φωνή έχει το ίδιο ύψος και την ίδια ένταση που είχε η μεσαία στην αρχή. Η μεσαία έχει πάρει τη θέση της ψηλής. Τώρα μπορεί να ξεκινήσει ο επόμενος κύκλος.</p>
        </div>

        <h3>Μπορείς και να κατέβεις;</h3>
        <p>Πάρε τα σκαλοπάτια ανάποδα. Σε ποιο άκρο πρέπει τώρα να σβήνει μια φωνή για να συνεχίζεται η κάθοδος;</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Κατεβαίνοντας</span><span class="demo-action">Αναπαραγωγή</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Έλεγξε την κατεύθυνση</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Αυτή τη φορά χάνεται η πιο χαμηλή φωνή. Ψηλά μπαίνει μια καινούργια. Αν ακούς την αλλαγή, την επόμενη φορά πρόσεξε μόνο την απόσταση ανάμεσα σε δύο διαδοχικούς ήχους.</p>
          </div>
        </details>

        <h3>Την επόμενη φορά που θα ακούσεις μουσική</h3>
        <p>Όταν ακούσεις μια μεγάλη άνοδο πριν από το ρεφρέν, πρόσεξε το μπάσο. Ανεβαίνει μαζί με τη μελωδία, κρατά την ίδια νότα ή κάποια στιγμή ξεκινά πάλι πιο χαμηλά; Άκου το απόσπασμα δύο φορές και ακολούθησε διαφορετική φωνή κάθε φορά.</p>
        <p>Στην εξάσκηση με τις συχνότητες μπορείς να μάθεις να ξεχωρίζεις τη χαμηλή, τη μεσαία και την ψηλή περιοχή ακούγοντας μεμονωμένους ημιτονοειδείς ήχους.</p>
      </div>`,
    fi: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Kuinka korkealle asteikko nousee?</h2>
        <p class="article-lead">Lauschebär on rakentanut portaat äänestä. Sulje silmäsi ja liikuta kättäsi vähän jokaisella askelmalla. Missä kätesi on, kun viimeinen ääni vaimenee?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Portaat äänestä</span><span class="demo-action">Soita</span></button>
        <p>Kuinka paljon korkeammalta viimeinen ääni kuulostaa kuin ensimmäinen? Arvaa. Pienen askelen, oktaavin vai jopa monta oktaavia?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Vain ensimmäinen ja viimeinen ääni</span><span class="demo-action">Soita</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kuinka pitkälle pääsit?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Olet palannut lähtöpisteeseen. Kahdentoista puolisävelaskelen jälkeen kuulet täsmälleen saman äänen kuin alussa. Tässä esimerkissä kiersit kierroksen kolmesti. Jos kätesi on korkealla ilmassa, harha onnistui.</p>
          </div>
        </details>

        <h3>Kuka jatkaa seuraavaksi?</h3>
        <p>Kuvittele kolme ihmistä laulamassa samaa melodiaa. Yksi laulaa matalalta, toinen oktaavin ylempää ja kolmas vielä oktaavin sitäkin ylempää. Kaikki kolme nousevat yhdessä, puolisävelaskel kerrallaan.</p>
        <p>Nyt korkein ääni hiljenee hiljenemistään. Samaan aikaan alhaalla alkaa kuulua selvemmin hiljainen matala ääni. Voit seurata nousua, vaikka sointi kokonaisuutena pysyy samalla alueella. Tämä harha on nimeltään <strong>Shepardin asteikko</strong>.</p>

        <div class="article-highlight-box">
          <h3>Kuuntele kolme kerrosta</h3>
          <p>Lauschebär käyttää ääninä puhtaita siniääniä. Jokainen pylväs vastaa yhtä kierroksen ääntä. Sen korkeus näyttää, kuinka voimakkaana kerros on mukana. Aloita ylhäältä.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Korkea kerros</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Soita</span></button>
          <p>Sävelet nousevat ja vaimenevat melkein huomaamatta. Missä kohdassa kadotat ne?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Matala kerros</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Soita</span></button>
          <p>Tämä alkaa hiljaisuudesta. Kuuletko, miten matalat sävelet nousevat vähitellen esiin?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Keskimmäinen kerros</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Soita</span></button>
          <p>Tämä ääni on voimakkaimmillaan puolivälissä. Se yhdistää kaksi muuta.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Yksi kierros yhdessä</span><span class="demo-action">Soita</span></button>
          <p>Lopussa matala ääni on samalla sävelkorkeudella ja yhtä voimakas kuin keskimmäinen ääni alussa. Keskimmäinen on siirtynyt korkean paikalle. Nyt seuraava kierros voi alkaa.</p>
        </div>

        <h3>Pääseekö myös alaspäin?</h3>
        <p>Käännä portaat ympäri. Kumman pään täytyy nyt häipyä, jotta lasku voi jatkua?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Portaat alas</span><span class="demo-action">Soita</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tarkista suunta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tällä kertaa matalin ääni häipyy. Ylhäällä tulee mukaan uusi. Jos kuulet vaihdon, kuuntele seuraavalla kerralla vain peräkkäisten äänten välistä etäisyyttä.</p>
          </div>
        </details>

        <h3>Kun seuraavan kerran kuuntelet musiikkia</h3>
        <p>Kiinnitä huomiota bassoon, kun musiikki seuraavan kerran nousee pitkään kohti kertosäettä. Nouseeko basso melodian mukana, pysyykö se yhdellä sävelellä vai alkaako se matkan varrella uudelleen alempaa? Soita kohta kahdesti ja seuraa joka kerta eri ääntä.</p>
        <p>Taajuusharjoituksissa voit harjoitella matalan, keskimmäisen ja korkean alueen erottamista yksittäisillä siniäänillä.</p>
      </div>`,
    pt: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Até que altura vai a escada?</h2>
        <p class="article-lead">O Lauschebär construiu uma escada de sons. Feche os olhos e mova a mão um pouco a cada passo. Onde está a sua mão quando a última nota some?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>A escada de sons</span><span class="demo-action">Tocar</span></button>
        <p>Quanto a última nota soa mais aguda que a primeira? Dê um palpite. Um passo pequeno, uma oitava ou até várias oitavas?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Só a primeira e a última nota</span><span class="demo-action">Tocar</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Até onde você chegou?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Você está de volta ao começo. Depois de doze semitons, ouve-se exatamente o mesmo som do início. Neste exemplo, você deu três voltas. Se a sua mão está lá no alto, a ilusão funcionou.</p>
          </div>
        </details>

        <h3>Quem dá o próximo passo?</h3>
        <p>Imagine três pessoas cantando a mesma melodia. Uma voz canta no grave, a segunda uma oitava acima e a terceira mais uma oitava acima. As três sobem juntas, um semitom por vez.</p>
        <p>Agora a voz mais aguda fica cada vez mais fraca. Ao mesmo tempo, uma voz suave lá embaixo aparece com mais clareza. Você consegue seguir a subida, embora o som como um todo continue na mesma região. Essa ilusão se chama <strong>escala de Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Ouça as três camadas</h3>
          <p>O Lauschebär usa tons senoidais puros como vozes. Cada barra representa um som do ciclo. A altura dela mostra o volume daquela camada na mistura. Comece por cima.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Camada aguda</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Tocar</span></button>
          <p>As notas sobem e somem quase sem que se perceba. Quando você as perde?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Camada grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Tocar</span></button>
          <p>Esta começa no silêncio. Você ouve as notas graves aparecendo aos poucos?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Camada média</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Tocar</span></button>
          <p>Esta voz é mais forte no meio do ciclo. Ela liga as outras duas.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Um ciclo com todas</span><span class="demo-action">Tocar</span></button>
          <p>No fim, a voz grave tem a mesma altura e o mesmo volume que a voz média tinha no começo. A voz média ocupou o lugar da aguda. Agora o próximo ciclo pode começar.</p>
        </div>

        <h3>Dá para descer também?</h3>
        <p>Vire a escada. Qual ponta precisa sumir agora para a descida continuar?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Descer a escada</span><span class="demo-action">Tocar</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Conferir a direção</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Desta vez, é a voz mais grave que some. Uma nova entra em cima. Se você ouvir a passagem, preste atenção na próxima vez só na distância entre dois sons seguidos.</p>
          </div>
        </details>

        <h3>Na próxima vez que ouvir música</h3>
        <p>Quando ouvir uma longa subida até o refrão, preste atenção no baixo. Ele sobe com a melodia, fica em uma nota ou recomeça mais grave no caminho? Toque o trecho duas vezes e siga uma voz diferente em cada uma.</p>
        <p>No treino de frequências, você pratica distinguir os registros grave, médio e agudo com tons senoidais isolados.</p>
      </div>`,
    ja: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>この音階は、どこまで上がる？</h2>
        <p class="article-lead">Lauschebärが、音で階段を作りました。目を閉じて、1段ごとに手を少しずつ動かしましょう。最後の音が消えるとき、手はどこにありますか？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>音の階段</span><span class="demo-action">再生</span></button>
        <p>最後の音は、最初の音よりどのくらい高く聞こえますか？ 予想してみましょう。小さな1歩？ 1オクターブ？ それとも何オクターブも？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>最初と最後の音だけ</span><span class="demo-action">再生</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>どこまで来た？</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>始めの場所に戻っています。半音を12回上がると、始まりとまったく同じ響きになります。この例では、3周しました。手がずっと上にあるなら、錯覚は大成功です。</p>
          </div>
        </details>

        <h3>次の1段は、誰が上がる？</h3>
        <p>同じメロディを歌う3人を思い浮かべてください。1人は低く、2人目は1オクターブ上、3人目はさらに1オクターブ上で歌います。3人いっしょに、半音ずつ上がっていきます。</p>
        <p>いちばん高い声が、だんだん小さくなります。同時に、下から静かな声がはっきり聞こえてきます。響き全体は同じ音域にとどまっているのに、上がっていくように聞こえます。この錯覚を<strong>シェパード・トーン（無限音階）</strong>と呼びます。</p>

        <div class="article-highlight-box">
          <h3>3つの層を聴く</h3>
          <p>Lauschebärは、声の代わりに純粋なサイン波を使います。どの棒も、1周の中の1つの響きを表します。高さは、混ぜたときのその層の大きさです。上から始めましょう。</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>高い層</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">再生</span></button>
          <p>音は、ほとんど気づかないうちに、上がりながら消えていきます。どこで聞こえなくなりますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>低い層</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">再生</span></button>
          <p>こちらは静けさの中から始まります。低い音が、少しずつ前に出てくるのが聞こえますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>真ん中の層</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">再生</span></button>
          <p>この声は、途中の真ん中でいちばん強くなります。ほかの2つをつなぎます。</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>1周をいっしょに</span><span class="demo-action">再生</span></button>
          <p>終わりでは、低い声が、始まりの真ん中の声と同じ高さ、同じ大きさになります。真ん中の声は、高い声の場所に来ています。これで、次の1周を始められます。</p>
        </div>

        <h3>下りもできる？</h3>
        <p>階段を逆さまにしましょう。下り続けるには、今度はどちらの端が消えればいいでしょう？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>階段を下りる</span><span class="demo-action">再生</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>方向を確かめる</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>今度は、いちばん低い声が消えていきます。上から、新しい声が入ってきます。入れ替わりに気づいたら、次は、隣り合う響きの間の幅だけを聴いてみましょう。</p>
          </div>
        </details>

        <h3>次に音楽を聴くときに</h3>
        <p>サビへ向かって長く上がっていくところで、ベースに耳をすませましょう。メロディといっしょに上がりますか？ 同じ音にとどまりますか？ それとも、途中でまた低いところから始まりますか？ その場面を2回鳴らして、毎回違う声を追いましょう。</p>
        <p>周波数の練習では、1つずつのサイン波で、低音、中音、高音の聴き分けを練習できます。</p>
      </div>`,
    ko: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>이 음계는 얼마나 높이 올라갈까요?</h2>
        <p class="article-lead">라쿤이 음으로 계단을 만들었어요. 눈을 감고 한 걸음마다 손도 조금씩 따라 올려 보세요. 마지막 음이 사라질 때 손은 어디에 있나요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>소리 계단</span><span class="demo-action">재생</span></button>
        <p>마지막 음은 첫 음보다 얼마나 더 높게 들리나요? 간격을 짐작해 보세요. 작은 한 걸음, 한 옥타브, 아니면 여러 옥타브일까요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>처음과 끝만</span><span class="demo-action">재생</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>얼마나 멀리 왔을까요?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>다시 출발한 자리예요. 반음을 열두 번 올라가면 처음과 똑같은 소리가 다시 들려요. 이 예에서는 세 바퀴를 돌았어요. 지금 손이 아주 높이 있다면 착각이 성공한 거예요.</p>
          </div>
        </details>

        <h3>다음 계단은 누가 이어받을까요?</h3>
        <p>세 사람이 같은 멜로디를 부른다고 떠올려 보세요. 한 목소리는 낮게, 두 번째는 한 옥타브 위에서, 세 번째는 또 한 옥타브 위에서 불러요. 모두 함께 반음씩 올라가요.</p>
        <p>이제 가장 높은 목소리가 점점 여려져요. 동시에 아래에서 작은 목소리가 점점 또렷해져요. 그래서 소리 전체는 같은 높이에 머무는데도 올라가는 것처럼 따라갈 수 있어요. 이 착각을 <strong>셰퍼드 음계</strong>라고 해요.</p>

        <div class="article-highlight-box">
          <h3>세 층을 하나씩 들어 보세요</h3>
          <p>라쿤은 여기에 순수한 사인파를 써요. 막대 하나가 한 바퀴 안의 소리 하나예요. 막대의 높이는 그 층을 얼마나 크게 섞는지 보여 줘요. 먼저 위쪽을 들어 보세요.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>위</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">재생</span></button>
          <p>음이 올라가면서 거의 눈치채지 못하게 사라져요. 언제부터 들리지 않나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>아래</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">재생</span></button>
          <p>여기는 고요에서 시작해요. 낮은 음이 앞으로 나오는 것이 들리나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>가운데</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">재생</span></button>
          <p>이 목소리는 중간쯤에서 가장 커요. 나머지 둘을 이어 줘요.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>한 바퀴 함께</span><span class="demo-action">재생</span></button>
          <p>끝에서 아래 목소리는 처음의 가운데 목소리와 똑같은 높이, 똑같은 크기로 들려요. 가운데 목소리는 위 목소리의 자리를 이어받았어요. 그래서 다음 바퀴가 시작될 수 있어요.</p>
        </div>

        <h3>내려갈 수도 있을까요?</h3>
        <p>계단을 뒤집어 보세요. 끝없이 내려가려면 이번에는 어느 쪽 끝의 목소리가 여려져야 할까요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>내려가는 계단</span><span class="demo-action">재생</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>방향 확인하기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>이번에는 가장 낮은 목소리가 사라져요. 위에서는 새 목소리가 들어와요. 바뀌는 것이 들린다면 다음에는 이어지는 두 소리 사이의 간격만 따라가 보세요.</p>
          </div>
        </details>

        <h3>다음에 음악을 들을 때</h3>
        <p>후렴 앞에서 길게 올라가는 부분이 나오면 베이스에 귀 기울여 보세요. 멜로디와 함께 올라가나요, 가만히 있나요, 아니면 중간에 더 낮은 곳에서 다시 시작하나요? 그 부분을 두 번 듣고 매번 다른 성부를 따라가 보세요.</p>
        <p>주파수 연습에서는 사인파 하나하나로 낮은 음역, 가운데 음역, 높은 음역을 구별하는 연습을 할 수 있어요.</p>
      </div>`,
    hu: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Milyen magasra jut a skála?</h2>
        <p class="article-lead">Lauschebär hangokból épített lépcsőt. Hunyd be a szemed, és minden lépésnél emeld egy kicsit a kezed. Hol van a kezed, amikor az utolsó hang elhal?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>A hanglépcső</span><span class="demo-action">Lejátszás</span></button>
        <p>Mennyivel magasabb az utolsó hang az elsőnél? Próbáld megbecsülni a távolságot. Egy kis lépés, egy oktáv vagy akár több is?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Csak az eleje és a vége</span><span class="demo-action">Lejátszás</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Milyen messzire jutottál?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Újra a kiindulópontnál vagy. Tizenkét félhanglépés után megint pontosan a kezdő hangzást hallod. Ebben a példában háromszor tetted meg a kört. Ha a kezed most magasan van, működött az érzékcsalódás.</p>
          </div>
        </details>

        <h3>Ki veszi át a következő fokot?</h3>
        <p>Képzeld el, hogy három ember ugyanazt a dallamot énekli. Az egyik hang mélyen, a második egy oktávval feljebb, a harmadik még egy oktávval magasabban. Együtt emelkednek félhangról félhangra.</p>
        <p>Most a legmagasabb hang egyre halkul. Közben alulról egy halk hang egyre tisztábban áttör. Így követni tudod az emelkedést, bár a hangzás egésze ugyanabban a magasságban marad. Ennek a hallási illúziónak a neve <strong>Shepard-skála</strong>.</p>

        <div class="article-highlight-box">
          <h3>Hallgasd meg a három réteget</h3>
          <p>Lauschebär ehhez tiszta szinuszhangokat használ. Minden oszlop a kör egy hangzását jelöli. A magassága azt mutatja, milyen hangosan van bekeverve az adott réteg. Először a felsőre figyelj.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Fent</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Lejátszás</span></button>
          <p>A hangok emelkednek, és közben szinte észrevétlenül eltűnnek. Mikortól nem hallod már őket?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Lent</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Lejátszás</span></button>
          <p>Itt csenddel kezdődik. Hallod, ahogy a mély hangok előretolakodnak?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Középen</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Lejátszás</span></button>
          <p>Ez a szólam félúton a legerősebb. Összeköti a másik kettőt.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Egy kör együtt</span><span class="demo-action">Lejátszás</span></button>
          <p>A végén az alsó szólam pontosan olyan magas és olyan hangos, mint az elején a középső. A középső átvette a felső helyét. Ezzel kezdődhet a következő kör.</p>
        </div>

        <h3>Lefelé is működik?</h3>
        <p>Fordítsd meg a lépcsőt. Melyik végén kell most halkulnia egy szólamnak, hogy az ereszkedés mindig folytatódhasson?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>A lépcső lefelé</span><span class="demo-action">Lejátszás</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Az irány ellenőrzése</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Ezúttal a legmélyebb szólam tűnik el. Felül egy új lép be. Ha meghallod a váltást, legközelebb csak a két egymást követő hangzás távolságát kövesd.</p>
          </div>
        </details>

        <h3>A következő zenehallgatáskor</h3>
        <p>A következő hosszú, refrén előtti emelkedésnél figyelj a basszusra. A dallammal együtt emelkedik, fekve marad, vagy közben mélyebbről újrakezdi? Hallgasd meg kétszer a részletet, és mindkétszer más szólamot kövess.</p>
        <p>A frekvenciagyakorlatban egyes szinuszhangokkal gyakorolhatod a mély, a közepes és a magas fekvés megkülönböztetését.</p>
      </div>`
  }))
});
