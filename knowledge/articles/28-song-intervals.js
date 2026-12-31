// Lauscher • Wissen – articles/28-song-intervals
"use strict";

registerArticle({
  id: "art-song-intervals",
  icon: articleIcon("cat-intervals"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum erkenne ich Intervalle in Songs nicht wieder?",
    "en": "Why can’t I recognize intervals in songs?",
    "fr": "Pourquoi je ne reconnais pas les intervalles dans les chansons ?",
    "es": "¿Por qué no reconozco los intervalos en las canciones?",
    "it": "Perché non riconosco gli intervalli nelle canzoni?",
    "nl": "Waarom herken ik intervallen niet terug in liedjes?",
    "da": "Hvorfor genkender jeg ikke intervaller i sange?",
    "no": "Hvorfor kjenner jeg ikke igjen intervaller i sanger?",
    "pl": "Dlaczego nie rozpoznaję interwałów w piosenkach?",
    "cs": "Proč v písních nepoznávám intervaly?",
    "tr": "Şarkılarda aralıkları neden tanıyamıyorum?",
    "uk": "Чому я не впізнаю інтервали в піснях?",
    "ur": "مجھے گانوں میں انٹرول کیوں پہچان میں نہیں آتے؟",
    "ar": "لماذا لا أتعرّف على المسافات في الأغاني؟",
    "sv": "Varför känner jag inte igen intervall i låtar?",
    "el": "Γιατί δεν αναγνωρίζω τα διαστήματα στα τραγούδια;",
    fi: "Miksi en tunnista intervalleja lauluista?",
    pt: "Por que não reconheço intervalos nas músicas?",
    ja: "曲の中だと、なぜ音程がわからない？",
    ko: "왜 노래 속에서는 음정을 못 알아볼까요?",
    hu: "Miért nem ismerem fel a hangközöket a dalokban?"
  }),
  subtitle: text({
    "de": "Finde eine große Terz in einer Melodie und sing den fehlenden Ton.",
    "en": "Find a major third in a melody and sing the missing note.",
    "fr": "Repère une tierce majeure dans une mélodie et chante la note manquante.",
    "es": "Encuentra una tercera mayor en una melodía y canta la nota que falta.",
    "it": "Trova una terza maggiore in una melodia e canta la nota mancante.",
    "nl": "Zoek een grote terts in een melodie en zing de ontbrekende toon.",
    "da": "Find en stor terts i en melodi og syng tonen som mangler.",
    "no": "Finn en stor ters i en melodi og syng tonen som mangler.",
    "pl": "Znajdź w melodii tercję wielką i zaśpiewaj brakujący dźwięk.",
    "cs": "Najdi v melodii velkou tercii a zazpívej chybějící tón.",
    "tr": "Melodideki büyük üçlüyü bul ve eksik notayı söyle.",
    "uk": "Знайди в мелодії велику терцію й заспівай пропущену ноту.",
    "ur": "دھن میں میجر تھرڈ تلاش کیجیے اور چھوٹا ہوا سُر گائیے۔",
    "ar": "اعثر على ثالثة كبيرة في لحن وغنِّ النغمة الناقصة.",
    "sv": "Hitta en stor ters i en melodi och sjung tonen som saknas.",
    "el": "Βρες μια μεγάλη τρίτη σε μια μελωδία και τραγούδησε τη νότα που λείπει.",
    fi: "Etsi suuri terssi melodiasta ja laula puuttuva sävel.",
    pt: "Encontre a terça maior em uma melodia e cante a nota que falta.",
    ja: "メロディの中の長3度を見つけて、足りない音を歌う",
    ko: "멜로디에서 장3도를 찾고 빠진 음을 불러 보세요.",
    hu: "Találj meg egy nagy tercet egy dallamban, és énekeld el a hiányzó hangot."
  }),
  tag: text({
    "de": "Intervalle im Song",
    "en": "Intervals in songs",
    "fr": "Intervalles en chanson",
    "es": "Intervalos en canciones",
    "it": "Intervalli nelle canzoni",
    "nl": "Intervallen in liedjes",
    "da": "Intervaller i sange",
    "no": "Intervaller i sanger",
    "pl": "Interwały w piosenkach",
    "cs": "Intervaly v písni",
    "tr": "Şarkılarda aralıklar",
    "uk": "Інтервали в піснях",
    "ur": "گانوں میں انٹرول",
    "ar": "المسافات في الأغاني",
    "sv": "Intervall i låtar",
    "el": "Διαστήματα στα τραγούδια",
    fi: "Intervallit lauluissa",
    pt: "Intervalos em músicas",
    ja: "曲の中の音程",
    ko: "노래 속 음정",
    hu: "Hangközök a dalokban"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wo steckt der Sprung?</h2>
        <p class="article-lead">Zwei Töne, eine kurze Pause zum Nachdenken, und du weißt es. Im Song ist die Melodie schon drei Töne weiter, während du noch überlegst. Probier aus, was dir hilft, die Stelle wiederzufinden.</p>

        <div class="article-highlight-box">
          <h3>Erst allein, dann mittendrin</h3>
          <p>Hör dir die beiden Flötentöne an und summ sie nach. Vom C hinauf zum E sind es vier Halbtöne, eine <strong>große Terz</strong>. Spiel dann die Melodie mit Klavier. Heb einen Finger, sobald du denselben Sprung in der Flöte hörst.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C und E allein</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flöte mit Klavier</button>
          </div>
        </div>

        <h3>Warum ist das schwieriger?</h3>
        <p>In der Übung ist schon klar, welche zwei Töne du vergleichen sollst. Im Song musst du erst <strong>eine Stimme verfolgen</strong> und darin <strong>zwei aufeinanderfolgende Töne auswählen</strong>. Wenn du vom tiefen Klavierton zur Flöte wechselst, hörst du einen ganz anderen Abstand.</p>
        <p>Auch der Rhythmus spielt mit. Vorhin hattest du Zeit, das C nachzusummen. In der Melodie setzt schon eine Viertelsekunde nach dem C das E ein. Dieses lange E fällt viel mehr auf. Genau dort kannst du ansetzen.</p>

        <div class="article-highlight-box">
          <h3>Geh vom langen Ton einen Schritt zurück</h3>
          <p>Hör die Flöte ohne Klavier. Sing das lange E in der Mitte mit. Hör noch einmal hin und nimm den kurzen Ton direkt davor dazu.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flöte allein</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Die Flöte spielt E – D – <strong>C – E</strong> – F – D – C. Der dritte und vierte Ton bilden die gesuchte Terz.</p>
        </div>

        <h3>Kannst du den Zielton schon hören?</h3>
        <p>Jetzt hört die Flöte nach dem C auf. Stell dir den nächsten Ton kurz vor und sing ihn auf „la“. Spiel danach die ganze Stelle und sing diesmal über das Klavier hinweg mit.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Bis zum C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Mit Klavier prüfen</button>
        </div>

        <h3>Wie hilft dir ein vertrauter Liedanfang?</h3>
        <p>Ein Liedanfang kann dir helfen, eine Terz zu benennen. Aber vielleicht erkennst du den Sprung nur, wenn der Rhythmus und die nächsten Töne auch zum Lied passen. Sing deshalb nur die beiden Töne, zwischen denen der Sprung liegt. Halt nach dem zweiten an. Sing das Paar erst schnell, dann langsam und schließlich von einem anderen Ausgangston aus.</p>

        <div class="article-highlight-box">
          <h3>Hörtest mit neuem Ausgangston</h3>
          <p>Beide Melodien beginnen mit G und F. Hör auf den Sprung vom <strong>zweiten zum dritten Ton</strong>. In welcher Melodie geht es vom F eine große Terz nach oben?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Auflösung zum Hörtest</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodie B.</strong> Von F nach A sind es vier Halbtöne, genau wie von C nach E. In Melodie A geht es von F nach As, also nur drei Halbtöne hinauf. Das ist eine kleine Terz. Sing bei beiden das F mit und achte darauf, wie weit du danach nach oben musst.</p>
            </div>
          </details>
        </div>

        <h3>Beim nächsten Song</h3>
        <p>Such dir im Refrain einen langen Ton. Spul ein paar Sekunden zurück. Sing nur den Ton direkt davor und dann den langen Ton. Wiederhole die zwei Töne ohne Text auf „la“. Jetzt hast du dir aus dem Song eine eigene Intervallaufgabe gemacht.</p>
      </div>
    `,
    en: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Where’s the leap?</h2>
        <p class="article-lead">Two notes, a moment to think, and you know the answer. In a song, the melody has already moved on by three notes while you’re still thinking. Try a few ways to find that spot again.</p>

        <div class="article-highlight-box">
          <h3>On its own, then in a phrase</h3>
          <p>Listen to the two flute notes and hum them back. From C up to E is four semitones, a <strong>major third</strong>. Now play the melody with piano. Lift a finger when you hear the flute make that same leap.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C and E alone</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flute with piano</button>
          </div>
        </div>

        <h3>What makes it harder?</h3>
        <p>In an exercise, you already know which two notes to compare. In a song, you first have to <strong>follow one part</strong> and <strong>pick two consecutive notes</strong> in it. If you switch from a low piano note to the flute, you’ll hear a very different interval.</p>
        <p>Rhythm matters, too. You had time to hum the C in the first example. In the melody the E comes just a quarter of a second after the C. That long E stands out much more. That gives you a place to start.</p>

        <div class="article-highlight-box">
          <h3>Work back one note from the long note</h3>
          <p>Listen to the flute without the piano. Sing along with the long E in the middle. Listen again and add the short note just before it.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flute alone</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>The flute plays E – D – <strong>C – E</strong> – F – D – C. The third and fourth notes form the major third you’re looking for.</p>
        </div>

        <h3>Can you already hear the next note?</h3>
        <p>This time the flute stops after C. Imagine the next note, then sing it on “la.” Play the whole phrase and sing along over the piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Up to C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Check with piano</button>
        </div>

        <h3>How can a familiar song help?</h3>
        <p>The start of a familiar song can help you name a third. But you might only recognize the leap when the rhythm and the notes that follow also match the song. Try singing just the two notes of the leap. Stop after the second one. Sing the pair quickly, then slowly, then from a different starting note.</p>

        <div class="article-highlight-box">
          <h3>Listening test with a new starting note</h3>
          <p>Both melodies start with G and F. Listen for the leap from the <strong>second note to the third</strong>. In which melody does the flute go up a major third from F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melody A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melody B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Listening test answer</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melody B.</strong> From F to A is four semitones, just like C to E. In melody A the flute goes from F to A♭, up just three semitones. That’s a minor third. Sing the F in both examples and notice how far up you have to go next.</p>
            </div>
          </details>
        </div>

        <h3>Try it with your next song</h3>
        <p>Find a long note in the chorus. Go back a few seconds. Sing just the note before it and then the long note itself. Repeat the two notes on “la” without the words. You’ve just turned a song into your own interval exercise.</p>
      </div>
    `,
    fr: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Où se cache le saut ?</h2>
        <p class="article-lead">Deux notes, un instant de réflexion et tu as la réponse. Dans une chanson, le temps d’y réfléchir, la mélodie a déjà avancé de trois notes. Essaie ces astuces pour retrouver le passage.</p>

        <div class="article-highlight-box">
          <h3>D’abord seul, puis dans la mélodie</h3>
          <p>Écoute les deux notes de flûte et fredonne-les. De Do à Mi en montant, il y a quatre demi-tons, soit une <strong>tierce majeure</strong>. Écoute maintenant la mélodie avec le piano. Lève un doigt dès que tu entends la flûte faire le même saut.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Do et Mi seuls</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flûte et piano</button>
          </div>
        </div>

        <h3>Pourquoi est-ce plus difficile ?</h3>
        <p>Dans l’exercice, tu sais déjà quelles notes comparer. Dans une chanson, il faut d’abord <strong>suivre une voix</strong> et y <strong>choisir deux notes consécutives</strong>. Si tu passes d’une note grave du piano à la flûte, tu entends un tout autre intervalle.</p>
        <p>Le rythme joue aussi. Au début, tu avais le temps de fredonner le Do. Dans la mélodie, le Mi arrive un quart de seconde après le Do. Ce long Mi se remarque bien plus facilement. Prends-le comme point de repère.</p>

        <div class="article-highlight-box">
          <h3>Remonte d’une note à partir de la note tenue</h3>
          <p>Écoute la flûte sans le piano. Chante avec elle le long Mi du milieu. Réécoute et ajoute la note brève juste avant.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flûte seule</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Ré</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Ré</span><span data-pitch="C">Do</span>
          </div>
          <p>La flûte joue Mi – Ré – <strong>Do – Mi</strong> – Fa – Ré – Do. Les troisième et quatrième notes forment la tierce majeure que tu cherches.</p>
        </div>

        <h3>Entends-tu déjà la note suivante ?</h3>
        <p>Cette fois, la flûte s’arrête après le Do. Imagine la note suivante et chante-la sur « la ». Puis écoute toute la phrase et chante avec la flûte par-dessus le piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Jusqu’au Do</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Vérifier avec le piano</button>
        </div>

        <h3>Comment t’aider d’une chanson connue ?</h3>
        <p>Le début d’une chanson peut t’aider à nommer une tierce. Mais peut-être ne reconnais-tu le saut qu’avec le rythme et la suite de la chanson. Chante juste les deux notes du saut. Arrête-toi après la deuxième. Chante ces deux notes vite, puis lentement, puis à partir d’une autre note de départ.</p>

        <div class="article-highlight-box">
          <h3>Test avec une autre note de départ</h3>
          <p>Les deux mélodies commencent par Sol et Fa. Écoute le saut de la <strong>deuxième à la troisième note</strong>. Dans quelle mélodie la flûte monte-t-elle d’une tierce majeure à partir du Fa ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Mélodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Mélodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Réponse au test</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Mélodie B.</strong> De Fa à La, il y a quatre demi-tons, comme de Do à Mi. Dans la mélodie A, la flûte passe de Fa à La♭, soit trois demi-tons seulement. C’est une tierce mineure. Chante le Fa dans les deux exemples et compare la distance à parcourir en montant.</p>
            </div>
          </details>
        </div>

        <h3>À la prochaine chanson</h3>
        <p>Repère une note tenue dans le refrain. Reviens quelques secondes en arrière. Chante juste la note qui précède, puis la note tenue. Reprends ces deux notes sur « la », sans les paroles. Tu viens de créer ton propre exercice d’intervalles.</p>
      </div>
    `,
    es: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Dónde está el salto?</h2>
        <p class="article-lead">Dos notas, un momento para pensar y ya sabes la respuesta. En una canción, mientras te lo piensas, la melodía ya va tres notas por delante. Prueba estas ideas para volver a encontrar ese pasaje.</p>

        <div class="article-highlight-box">
          <h3>Primero a solas, luego en la melodía</h3>
          <p>Escucha las dos notas de la flauta y tararéalas. De Do a Mi hay cuatro semitonos de subida, una <strong>tercera mayor</strong>. Ahora escucha la melodía con piano. Levanta un dedo cuando oigas ese mismo salto en la flauta.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Solo Do y Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flauta con piano</button>
          </div>
        </div>

        <h3>¿Por qué cuesta más?</h3>
        <p>En el ejercicio ya sabes qué dos notas comparar. En una canción primero tienes que <strong>seguir una voz</strong> y <strong>elegir dos notas consecutivas</strong> de esa voz. Si pasas de una nota grave del piano a la flauta, oirás un intervalo muy distinto.</p>
        <p>El ritmo también influye. Antes tenías tiempo de tararear el Do. En la melodía, el Mi llega apenas un cuarto de segundo después del Do. Ese Mi largo destaca mucho más. Úsalo como referencia.</p>

        <div class="article-highlight-box">
          <h3>Desde la nota larga, retrocede una nota</h3>
          <p>Escucha la flauta sin piano. Canta con ella el Mi largo del medio. Vuelve a escuchar y añade la nota corta que va justo antes.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flauta sola</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Re</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Re</span><span data-pitch="C">Do</span>
          </div>
          <p>La flauta toca Mi – Re – <strong>Do – Mi</strong> – Fa – Re – Do. La tercera y la cuarta nota forman la tercera mayor que buscas.</p>
        </div>

        <h3>¿Ya oyes la nota siguiente?</h3>
        <p>Esta vez la flauta se detiene después del Do. Imagina la nota siguiente y cántala con la sílaba «la». Luego escucha la frase entera y canta con la flauta sobre el acompañamiento del piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Hasta el Do</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Comprobar con piano</button>
        </div>

        <h3>¿Cómo te ayuda una canción conocida?</h3>
        <p>El inicio de una canción puede ayudarte a identificar una tercera. Pero quizá solo reconozcas el salto si el ritmo y las notas siguientes también coinciden con la canción. Canta solo las dos notas del salto. Para después de la segunda. Canta el par deprisa, luego despacio y por último desde otra nota inicial.</p>

        <div class="article-highlight-box">
          <h3>Prueba con otra nota inicial</h3>
          <p>Las dos melodías empiezan con Sol y Fa. Escucha el salto de la <strong>segunda nota a la tercera</strong>. ¿En qué melodía sube la flauta una tercera mayor desde Fa?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodía A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodía B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Respuesta de la prueba</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodía B.</strong> De Fa a La hay cuatro semitonos, igual que de Do a Mi. En la melodía A la flauta pasa de Fa a La♭, solo tres semitonos de subida. Es una tercera menor. Canta el Fa en ambos ejemplos y fíjate en cuánto tienes que subir después.</p>
            </div>
          </details>
        </div>

        <h3>La próxima canción que escuches</h3>
        <p>Busca una nota larga en el estribillo. Retrocede unos segundos. Canta solo la nota anterior y luego la nota larga. Repite las dos con la sílaba «la», sin la letra. Acabas de crear tu propio ejercicio de intervalos.</p>
      </div>
    `,
    it: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Dov’è il salto?</h2>
        <p class="article-lead">Due note, un attimo per pensarci e sai la risposta. In una canzone, mentre ci pensi, la melodia è già tre note più avanti. Prova a ritrovare quel passaggio con questi accorgimenti.</p>

        <div class="article-highlight-box">
          <h3>Prima da solo, poi nella melodia</h3>
          <p>Ascolta le due note del flauto e canticchiale. Dal Do al Mi si sale di quattro semitoni, una <strong>terza maggiore</strong>. Ora ascolta la melodia con il pianoforte. Alza un dito quando senti il flauto fare lo stesso salto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Solo Do e Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flauto e pianoforte</button>
          </div>
        </div>

        <h3>Perché è più difficile?</h3>
        <p>Nell’esercizio sai già quali note confrontare. In una canzone devi prima <strong>seguire una voce</strong> e <strong>scegliere due note consecutive</strong> di quella voce. Se passi da una nota grave del pianoforte al flauto, senti un intervallo completamente diverso.</p>
        <p>Anche il ritmo conta. Prima avevi il tempo di canticchiare il Do. Nella melodia il Mi arriva appena un quarto di secondo dopo il Do. Quel Mi lungo si nota molto di più. Parti da lì.</p>

        <div class="article-highlight-box">
          <h3>Dalla nota lunga torna indietro di una nota</h3>
          <p>Ascolta il flauto senza il pianoforte. Canta insieme al flauto il Mi lungo al centro. Riascolta e aggiungi la nota breve che lo precede.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flauto solo</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Re</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Re</span><span data-pitch="C">Do</span>
          </div>
          <p>Il flauto suona Mi – Re – <strong>Do – Mi</strong> – Fa – Re – Do. La terza e la quarta nota formano la terza maggiore che cerchi.</p>
        </div>

        <h3>Senti già la nota successiva?</h3>
        <p>Stavolta il flauto si ferma dopo il Do. Immagina la nota successiva e cantala sulla sillaba «la». Poi ascolta la frase intera e canta insieme al flauto con l’accompagnamento del pianoforte.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Fino al Do</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Verifica col pianoforte</button>
        </div>

        <h3>Come ti aiuta una canzone che conosci?</h3>
        <p>L’inizio di una canzone può aiutarti a dare un nome a una terza. Ma forse riconosci il salto solo se anche il ritmo e le note successive coincidono con la canzone. Canta solo le due note del salto. Fermati dopo la seconda. Cantale velocemente, poi lentamente e infine da un’altra nota iniziale.</p>

        <div class="article-highlight-box">
          <h3>Prova con una nuova nota iniziale</h3>
          <p>Entrambe le melodie iniziano con Sol e Fa. Ascolta il salto dalla <strong>seconda alla terza nota</strong>. In quale melodia il flauto sale di una terza maggiore a partire dal Fa?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Soluzione della prova</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> Dal Fa al La ci sono quattro semitoni, come dal Do al Mi. Nella melodia A il flauto va dal Fa al La♭, salendo di soli tre semitoni. È una terza minore. Canta il Fa in entrambi gli esempi e nota di quanto devi salire subito dopo.</p>
            </div>
          </details>
        </div>

        <h3>La prossima canzone che ascolti</h3>
        <p>Cerca una nota lunga nel ritornello. Torna indietro di qualche secondo. Canta solo la nota che la precede e poi la nota lunga. Ripeti le due note sulla sillaba «la», senza le parole. Hai appena creato il tuo esercizio sugli intervalli.</p>
      </div>
    `,
    nl: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Waar zit de sprong?</h2>
        <p class="article-lead">Twee tonen, even nadenken en je weet het antwoord. In een liedje is de melodie al drie tonen verder terwijl jij nog nadenkt. Probeer eens wat je helpt om die plek terug te vinden.</p>

        <div class="article-highlight-box">
          <h3>Eerst los, dan in de melodie</h3>
          <p>Luister naar de twee fluittonen en neurie ze na. Van C omhoog naar E zijn het vier halve tonen, een <strong>grote terts</strong>. Speel nu de melodie met piano af. Steek een vinger op zodra je de fluit dezelfde sprong hoort maken.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Alleen C en E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fluit met piano</button>
          </div>
        </div>

        <h3>Wat maakt het moeilijker?</h3>
        <p>In de oefening weet je al welke twee tonen je moet vergelijken. In een liedje moet je eerst <strong>één stem volgen</strong> en daaruit <strong>twee opeenvolgende tonen kiezen</strong>. Als je van een lage pianotoon naar de fluit overschakelt, hoor je een heel ander interval.</p>
        <p>Ook het ritme speelt mee. Eerst had je de tijd om de C na te neuriën. In de melodie komt de E al een kwart seconde na de C. Die lange E valt veel meer op. Gebruik die als houvast.</p>

        <div class="article-highlight-box">
          <h3>Ga vanaf de lange toon één toon terug</h3>
          <p>Luister naar de fluit zonder piano. Zing de lange E in het midden mee. Luister nog eens en zing nu ook de korte toon vlak ervoor.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Alleen fluit</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>De fluit speelt E – D – <strong>C – E</strong> – F – D – C. De derde en vierde toon vormen de grote terts die je zoekt.</p>
        </div>

        <h3>Hoor je de volgende toon al?</h3>
        <p>Nu stopt de fluit na de C. Stel je de volgende toon voor en zing hem op ‘la’. Speel daarna de hele zin af en zing met de fluit mee terwijl de piano begeleidt.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Tot en met de C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Controleren met piano</button>
        </div>

        <h3>Hoe helpt een bekend liedje?</h3>
        <p>Het begin van een liedje kan je helpen een terts te benoemen. Maar misschien herken je de sprong alleen als ook het ritme en de volgende tonen kloppen met het liedje. Zing alleen de twee tonen van de sprong. Stop na de tweede. Zing het paar eerst snel, dan langzaam en tot slot vanaf een andere begintoon.</p>

        <div class="article-highlight-box">
          <h3>Luistertest met een andere begintoon</h3>
          <p>Beide melodieën beginnen met G en F. Luister naar de sprong van de <strong>tweede naar de derde toon</strong>. In welke melodie gaat de fluit vanaf de F een grote terts omhoog?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Antwoord op de luistertest</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodie B.</strong> Van F naar A zijn het vier halve tonen, net als van C naar E. In melodie A gaat de fluit van F naar As, maar drie halve tonen omhoog. Dat is een kleine terts. Zing in beide voorbeelden de F mee en let op hoe ver je daarna omhoog moet.</p>
            </div>
          </details>
        </div>

        <h3>Bij het volgende liedje</h3>
        <p>Zoek een lange toon in het refrein. Spoel een paar seconden terug. Zing alleen de toon vlak ervoor en dan de lange toon. Herhaal die twee tonen op ‘la’, zonder de tekst. Zo heb je van het liedje je eigen intervaloefening gemaakt.</p>
      </div>
    `,
    da: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvor er springet?</h2>
        <p class="article-lead">To toner, et øjeblik til at tænke, og du ved svaret. I en sang er melodien allerede tre toner videre mens du endnu tænker. Prøv nogle måder at finde igen stedet på.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så midt i melodien</h3>
          <p>Lyt til de to fløjtetoner og nyn dem bagefter. Fra C op til E er der fire halvtoner, en <strong>stor terts</strong>. Spil nu melodien med klaver. Løft en finger når du hører fløjten gøre det samme spring.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Kun C og E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fløjte med klaver</button>
          </div>
        </div>

        <h3>Hvorfor er det vanskeligere?</h3>
        <p>I øvelsen ved du allerede hvilke to toner du skal sammenligne. I en sang må du først <strong>følge én stemme</strong> og <strong>vælge to toner som kommer lige efter hinanden</strong> i den stemme. Hvis du går fra en dyb klavertone til fløjten, hører du et helt andet interval.</p>
        <p>Rytmen spiller også ind. I starten havde du tid til at nynne C-en. I melodien kommer E-en kun et kvart sekund efter C-en. Den lange E-en er meget lettere at lægge mærke til. Begynd der.</p>

        <div class="article-highlight-box">
          <h3>Gå én tone tilbage fra den lange tone</h3>
          <p>Lyt til fløjten uden klaver. Syng med på den lange E-en i midten. Lyt igen og tag med den korte tone lige før.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fløjte alene</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Fløjten spiller E – D – <strong>C – E</strong> – F – D – C. Den tredje og fjerde tonen danner den store terts du leder efter.</p>
        </div>

        <h3>Hører du allerede næste tone?</h3>
        <p>Nu stopper fløjten efter C-en. Forestil dig hvordan næste tone klinger, og syng den på »la«. Spil så hele frasen og syng med fløjten mens klaveret spiller til.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Til og med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Tjek med klaver</button>
        </div>

        <h3>Hvordan kan en kendt sang hjælpe?</h3>
        <p>En kendt sang kan hjælpe dig med at huske en terts. Men genkender du også springet uden rytmen og de næste toner? Syng kun springets to toner. Syng dem hurtigt, så langsomt og til sidst fra en anden udgangstone.</p>

        <div class="article-highlight-box">
          <h3>Lyttetest med ny udgangstone</h3>
          <p>Begge melodier begynder med G og F. Lyt til springet fra <strong>andre til tredje tone</strong>. I hvilken melodi går fløjten en stor terts op fra F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodi A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodi B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Svar på lyttetesten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodi B.</strong> Fra F til A er der fire halvtoner, præcis som fra C til E. I melodi A går fløjten fra F til As, kun tre halvtoner op. Det er en lille terts. Syng med på F-en i begge eksempler og læg mærke til hvor langt op du må bagefter.</p>
            </div>
          </details>
        </div>

        <h3>Næste gang du hører en sang</h3>
        <p>Find en lang tone i omkvædet. Spol nogle sekunder tilbage. Syng kun tonen lige før og så den lange tone. Gentag de to toner på »la« uden teksten. Nu har du lavet din egen intervaløvelse af sangen.</p>
      </div>
    `,
    no: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hvor er spranget?</h2>
        <p class="article-lead">To toner, et øyeblikk til å tenke, og du vet svaret. I en sang er melodien allerede tre toner videre mens du ennå tenker. Prøv noen måter å finne igjen stedet på.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så midt i melodien</h3>
          <p>Lytt til de to fløytetonene og nynn dem etterpå. Fra C opp til E er det fire halvtoner, en <strong>stor ters</strong>. Spill nå melodien med piano. Løft en finger når du hører fløyten gjøre det samme spranget.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Bare C og E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fløyte med piano</button>
          </div>
        </div>

        <h3>Hvorfor er det vanskeligere?</h3>
        <p>I øvelsen vet du allerede hvilke to toner du skal sammenligne. I en sang må du først <strong>følge én stemme</strong> og <strong>velge to toner som kommer rett etter hverandre</strong> i den stemmen. Hvis du går fra en dyp pianotone til fløyten, hører du et helt annet intervall.</p>
        <p>Rytmen spiller også inn. I starten hadde du tid til å nynne C-en. I melodien kommer E-en bare et kvart sekund etter C-en. Den lange E-en er mye lettere å legge merke til. Begynn der.</p>

        <div class="article-highlight-box">
          <h3>Gå én tone tilbake fra den lange tonen</h3>
          <p>Lytt til fløyten uten piano. Syng med på den lange E-en i midten. Lytt igjen og ta med den korte tonen rett før.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fløyte alene</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Fløyten spiller E – D – <strong>C – E</strong> – F – D – C. Den tredje og fjerde tonen danner den store tersen du leter etter.</p>
        </div>

        <h3>Hører du allerede neste tone?</h3>
        <p>Nå stopper fløyten etter C-en. Se for deg hvordan neste tone klinger, og syng den på «la». Spill så hele frasen og syng med fløyten mens pianoet spiller til.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Til og med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Sjekk med piano</button>
        </div>

        <h3>Hvordan kan en kjent sang hjelpe?</h3>
        <p>Starten på en kjent sang kan hjelpe deg å sette navn på en ters. Men kanskje kjenner du bare igjen spranget når rytmen og de neste tonene også stemmer med sangen. Syng bare de to tonene i spranget. Stopp etter den andre. Syng dem raskt, så langsomt og til slutt fra en annen utgangstone.</p>

        <div class="article-highlight-box">
          <h3>Lyttetest med ny utgangstone</h3>
          <p>Begge melodiene begynner med G og F. Lytt til spranget fra <strong>andre til tredje tone</strong>. I hvilken melodi går fløyten en stor ters opp fra F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodi A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodi B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Svar på lyttetesten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodi B.</strong> Fra F til A er det fire halvtoner, akkurat som fra C til E. I melodi A går fløyten fra F til Ass, bare tre halvtoner opp. Det er en liten ters. Syng med på F-en i begge eksemplene og legg merke til hvor langt opp du må etterpå.</p>
            </div>
          </details>
        </div>

        <h3>Neste gang du hører en sang</h3>
        <p>Finn en lang tone i refrenget. Spol noen sekunder tilbake. Syng bare tonen rett før og så den lange tonen. Gjenta de to tonene på «la» uten teksten. Nå har du laget din egen intervalløvelse av sangen.</p>
      </div>
    `,
    pl: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Gdzie jest skok?</h2>
        <p class="article-lead">Dwa dźwięki, chwila namysłu i znasz odpowiedź. W piosence, zanim się zastanowisz, melodia jest już trzy dźwięki dalej. Sprawdź, co pomoże ci odnaleźć to miejsce.</p>

        <div class="article-highlight-box">
          <h3>Najpierw osobno, potem w melodii</h3>
          <p>Posłuchaj dwóch dźwięków fletu i zanuć je. Od C w górę do E są cztery półtony, czyli <strong>tercja wielka</strong>. Teraz posłuchaj melodii z fortepianem. Unieś palec, gdy usłyszysz ten sam skok we flecie.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Tylko C i E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flet z fortepianem</button>
          </div>
        </div>

        <h3>Dlaczego jest trudniej?</h3>
        <p>W ćwiczeniu wiesz już, które dwa dźwięki porównać. W piosence trzeba najpierw <strong>śledzić jeden głos</strong> i <strong>wybrać w nim dwa kolejne dźwięki</strong>. Jeśli przeniesiesz uwagę z niskiego dźwięku fortepianu na flet, usłyszysz zupełnie inny interwał.</p>
        <p>Rytm też ma znaczenie. Na początku był czas, żeby zanucić C. W melodii E pojawia się zaledwie ćwierć sekundy po C. Długie E znacznie łatwiej zauważyć. Zacznij od niego.</p>

        <div class="article-highlight-box">
          <h3>Od długiego dźwięku cofnij się o jeden</h3>
          <p>Posłuchaj fletu bez fortepianu. Zaśpiewaj razem z fletem długie E w środku melodii. Posłuchaj jeszcze raz i dodaj krótki dźwięk tuż przed nim.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Sam flet</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Flet gra E – D – <strong>C – E</strong> – F – D – C. Trzeci i czwarty dźwięk tworzą szukaną tercję wielką.</p>
        </div>

        <h3>Czy słyszysz już kolejny dźwięk?</h3>
        <p>Tym razem flet milknie po C. Wyobraź sobie kolejny dźwięk i zaśpiewaj go na sylabie „la”. Potem włącz całą frazę i śpiewaj razem z fletem przy akompaniamencie fortepianu.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Do C włącznie</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Sprawdź z fortepianem</button>
        </div>

        <h3>Jak pomaga znajoma piosenka?</h3>
        <p>Początek znajomej piosenki może pomóc ci nazwać tercję. Może się jednak zdarzyć, że rozpoznajesz skok tylko wtedy, gdy zgadzają się też rytm i kolejne dźwięki. Zaśpiewaj tylko dwa dźwięki, między którymi jest skok. Zatrzymaj się po drugim. Zaśpiewaj je szybko, potem wolno, a na koniec od innego dźwięku wyjściowego.</p>

        <div class="article-highlight-box">
          <h3>Próba z nowym dźwiękiem wyjściowym</h3>
          <p>Obie melodie zaczynają się od G i F. Posłuchaj skoku od <strong>drugiego do trzeciego dźwięku</strong>. W której melodii flet idzie od F o tercję wielką w górę?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Rozwiązanie próby słuchowej</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> Od F do A są cztery półtony, tak jak od C do E. W melodii A flet przechodzi od F do As, czyli tylko o trzy półtony w górę. To tercja mała. Zaśpiewaj F w obu przykładach i zwróć uwagę, o ile wyżej trzeba potem zaśpiewać.</p>
            </div>
          </details>
        </div>

        <h3>Przy następnej piosence</h3>
        <p>Znajdź długi dźwięk w refrenie. Cofnij nagranie o kilka sekund. Zaśpiewaj tylko dźwięk tuż przed nim, a potem ten długi. Powtórz oba na sylabie „la”, bez słów. Tak z piosenki powstaje twoje własne ćwiczenie interwałów.</p>
      </div>
    `,
    cs: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Kde se skrývá skok?</h2>
        <p class="article-lead">Dva tóny, krátká pauza na rozmyšlenou, a víš to. V písni je melodie už o tři tóny dál, zatímco ty ještě přemýšlíš. Vyzkoušej, co ti pomůže to místo znovu najít.</p>

        <div class="article-highlight-box">
          <h3>Nejdřív samostatně, potom uprostřed</h3>
          <p>Poslechni si oba tóny flétny a zabroukej je. Od C nahoru k E jsou to čtyři půltóny, <strong>velká tercie</strong>. Potom si přehraj melodii s klavírem. Zvedni prst, jakmile ve flétně uslyšíš stejný skok.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Samotné C a E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flétna s klavírem</button>
          </div>
        </div>

        <h3>Proč je to těžší?</h3>
        <p>Ve cvičení je předem jasné, které dva tóny máš porovnat. V písni musíš nejdřív <strong>sledovat jeden hlas</strong> a v něm <strong>vybrat dva po sobě jdoucí tóny</strong>. Když přeskočíš od hlubokého tónu klavíru k flétně, uslyšíš úplně jinou vzdálenost.</p>
        <p>Svou roli hraje i rytmus. Předtím byl čas C zabroukat. V melodii nastoupí E už čtvrt sekundy po C. Toto dlouhé E je mnohem nápadnější. Právě tam můžeš začít.</p>

        <div class="article-highlight-box">
          <h3>Od dlouhého tónu o krok zpátky</h3>
          <p>Poslechni si flétnu bez klavíru. Zpívej s ní dlouhé E uprostřed. Poslechni si ji znovu a přidej krátký tón těsně před ním.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Samotná flétna</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Flétna hraje E – D – <strong>C – E</strong> – F – D – C. Třetí a čtvrtý tón tvoří hledanou tercii.</p>
        </div>

        <h3>Slyšíš už cílový tón předem?</h3>
        <p>Teď flétna po C skončí. Krátce si další tón představ a zazpívej ho na „la“. Potom přehraj celé místo a tentokrát zpívej přes klavír.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Až k C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Ověřit s klavírem</button>
        </div>

        <h3>Jak ti pomůže známý začátek písně?</h3>
        <p>Začátek písně ti může pomoct tercii pojmenovat. Možná ale skok poznáš, jen když k písni sedí i rytmus a další tóny. Zazpívej proto jen dva tóny, mezi kterými je skok. Po druhém se zastav. Zazpívej dvojici nejdřív rychle, potom pomalu a nakonec od jiného výchozího tónu.</p>

        <div class="article-highlight-box">
          <h3>Poslechový test s novým výchozím tónem</h3>
          <p>Obě melodie začínají tóny G a F. Poslouchej skok od <strong>druhého ke třetímu tónu</strong>. Ve které melodii jde od F velká tercie nahoru?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Řešení poslechového testu</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodie B.</strong> Od F k A jsou to čtyři půltóny, přesně jako od C k E. V melodii A to jde od F k As, tedy jen tři půltóny nahoru. To je malá tercie. Zpívej v obou F a všímej si, jak daleko pak musíš nahoru.</p>
            </div>
          </details>
        </div>

        <h3>U další písně</h3>
        <p>Najdi si v refrénu dlouhý tón. Přetoč o pár sekund zpátky. Zazpívej jen tón těsně před ním a potom dlouhý tón. Opakuj oba tóny bez textu na „la“. A z písně je tvoje vlastní úloha na intervaly.</p>
      </div>
    `,
    tr: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Sıçrama nerede?</h2>
        <p class="article-lead">İki nota, düşünmek için kısa bir an ve cevabı buldun. Şarkıda ise sen daha düşünürken melodi üç nota ilerlemiş oluyor. O bölümü yeniden bulmak için birkaç yol dene.</p>

        <div class="article-highlight-box">
          <h3>Önce tek başına, sonra melodinin içinde</h3>
          <p>Flütün çaldığı iki notayı dinle ve mırıldan. Do’dan Mi’ye çıkarken dört yarım ton, yani bir <strong>büyük üçlü</strong> duyarsın. Şimdi melodiyi piyano eşliğinde dinle. Flütte aynı sıçramayı duyduğun anda bir parmağını kaldır.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Yalnızca Do ve Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Piyano eşliğinde flüt</button>
          </div>
        </div>

        <h3>Neden daha zor?</h3>
        <p>Alıştırmada hangi iki notayı karşılaştıracağın belli. Şarkıda önce <strong>tek bir partiyi takip etmen</strong> ve o partide <strong>art arda gelen iki notayı seçmen</strong> gerekiyor. Piyanonun pes bir notasından flüte geçersen bambaşka bir aralık duyarsın.</p>
        <p>Ritmin de etkisi var. İlk örnekte Do’yu mırıldanmak için zamanın vardı. Melodide ise Do’dan yalnızca çeyrek saniye sonra Mi geliyor. Uzun Mi çok daha belirgin. Oradan başlayabilirsin.</p>

        <div class="article-highlight-box">
          <h3>Uzun notadan bir nota geriye git</h3>
          <p>Flütü piyanosuz dinle. Ortadaki uzun Mi’ye eşlik et. Bir daha dinle ve hemen öncesindeki kısa notayı da söyle.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Yalnız flüt</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Re</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Re</span><span data-pitch="C">Do</span>
          </div>
          <p>Flütün çaldığı notalar Mi – Re – <strong>Do – Mi</strong> – Fa – Re – Do. Aradığın büyük üçlüyü üçüncü ve dördüncü notalar oluşturuyor.</p>
        </div>

        <h3>Sıradaki notayı şimdiden duyabiliyor musun?</h3>
        <p>Bu kez flüt Do’dan sonra susuyor. Sonraki notayı zihninde canlandır ve “la” hecesiyle söyle. Sonra müzik cümlesinin tamamını çal ve piyano eşliğinde flütle birlikte söyle.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Do’ya kadar</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Piyanoyla kontrol et</button>
        </div>

        <h3>Bildiğin bir şarkı nasıl yardımcı olur?</h3>
        <p>Bildiğin bir şarkının başlangıcı üçlüyü tanımana yardımcı olabilir. Ama belki de sıçramayı yalnızca ritim ve sonraki notalar da şarkıyla örtüştüğünde tanıyorsun. Sadece sıçramayı oluşturan iki notayı söyle. İkinciden sonra dur. İki notayı önce hızlı, sonra yavaş, en son da başka bir başlangıç sesinden söyle.</p>

        <div class="article-highlight-box">
          <h3>Yeni bir başlangıç sesiyle dinleme testi</h3>
          <p>İki melodi de Sol ve Fa ile başlıyor. <strong>İkinci notadan üçüncüye</strong> sıçramayı dinle. Hangi melodide flüt Fa’dan bir büyük üçlü yukarı çıkıyor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ A melodisi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ B melodisi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Dinleme testinin cevabı</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>B melodisi.</strong> Fa’dan La’ya dört yarım ton var, tıpkı Do’dan Mi’ye olduğu gibi. A melodisinde flüt Fa’dan La♭’e yalnızca üç yarım ton çıkıyor. Bu bir küçük üçlü. İki örnekte de Fa’ya eşlik et ve ardından ne kadar tizleşmen gerektiğine dikkat et.</p>
            </div>
          </details>
        </div>

        <h3>Bir sonraki şarkıda dene</h3>
        <p>Nakaratta uzun bir nota bul. Birkaç saniye geri sar. Sadece uzun notanın hemen öncesindeki notayı ve ardından uzun notayı söyle. Sözleri bırakıp iki notayı “la” hecesiyle tekrarla. Böylece şarkıdan kendi aralık alıştırmanı oluşturdun.</p>
      </div>
    `,
    uk: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Де ховається стрибок?</h2>
        <p class="article-lead">Дві ноти, мить на роздуми — і ти знаєш відповідь. А в пісні, поки ти думаєш, мелодія вже на три ноти попереду. Спробуй кілька способів знову знайти це місце.</p>

        <div class="article-highlight-box">
          <h3>Спочатку окремо, потім у мелодії</h3>
          <p>Послухай дві ноти флейти й наспівай їх. Від До вгору до Мі чотири півтони, тобто <strong>велика терція</strong>. Тепер послухай мелодію з фортепіано. Підніми палець, щойно почуєш такий самий стрибок у партії флейти.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Лише До й Мі</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Флейта з фортепіано</button>
          </div>
        </div>

        <h3>Чому так складніше?</h3>
        <p>У вправі ти вже знаєш, які дві ноти порівнювати. У пісні спершу треба <strong>стежити за одним голосом</strong> і <strong>вибрати в ньому дві ноти, що йдуть одна за одною</strong>. Якщо переключишся з низької ноти фортепіано на флейту, почуєш зовсім інший інтервал.</p>
        <p>Ритм теж має значення. У першому прикладі був час наспівати До. У мелодії Мі звучить уже за чверть секунди після До. Це довге Мі набагато помітніше. Почни з нього.</p>

        <div class="article-highlight-box">
          <h3>Повернися на одну ноту назад від довгої</h3>
          <p>Послухай флейту без фортепіано. Підспівай довге Мі посередині. Послухай іще раз і додай коротку ноту перед ним.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Лише флейта</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Мі</span><span data-pitch="D">Ре</span><span class="target" data-pitch="C">До</span><span class="target" data-pitch="E">Мі</span><span data-pitch="F">Фа</span><span data-pitch="D">Ре</span><span data-pitch="C">До</span>
          </div>
          <p>Флейта грає Мі – Ре – <strong>До – Мі</strong> – Фа – Ре – До. Третя й четверта ноти утворюють велику терцію, яку ти шукаєш.</p>
        </div>

        <h3>Уже чуєш наступну ноту?</h3>
        <p>Цього разу флейта замовкає після До. Уяви наступну ноту й заспівай її на склад «ла». Потім увімкни всю фразу й підспівуй флейті під акомпанемент фортепіано.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ До ноти До включно</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Перевірити з фортепіано</button>
        </div>

        <h3>Як допомагає знайома пісня?</h3>
        <p>Початок знайомої пісні може підказати, що ти чуєш терцію. Але, можливо, ти впізнаєш стрибок, лише коли ритм і наступні ноти теж збігаються з піснею. Заспівай тільки дві ноти, між якими є стрибок. Зупинися після другої. Заспівай обидві швидко, потім повільно й нарешті від іншого початкового тону.</p>

        <div class="article-highlight-box">
          <h3>Слуховий тест із новим початковим тоном</h3>
          <p>Обидві мелодії починаються з нот Соль і Фа. Прислухайся до стрибка від <strong>другої ноти до третьої</strong>. У якій мелодії флейта піднімається від Фа на велику терцію?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Мелодія A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Мелодія B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Відповідь до слухового тесту</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Мелодія B.</strong> Від Фа до Ля чотири півтони, як і від До до Мі. У мелодії A флейта піднімається від Фа до Ля♭ лише на три півтони. Це мала терція. Підспівай Фа в обох прикладах і зверни увагу, наскільки вище треба співати далі.</p>
            </div>
          </details>
        </div>

        <h3>Коли слухатимеш наступну пісню</h3>
        <p>Знайди довгу ноту в приспіві. Відмотай запис на кілька секунд назад. Заспівай лише ноту перед довгою, а потім саму довгу ноту. Повтори ці дві ноти без слів на склад «ла». Ось і твоя власна вправа на інтервали з пісні.</p>
      </div>
    `,
    ur: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>سُر کہاں چھلانگ لگاتا ہے؟</h2>
        <p class="article-lead">دو سُر، سوچنے کے لیے ایک لمحہ اور جواب مل گیا۔ گانے میں آپ ابھی سوچ ہی رہے ہوتے ہیں کہ دھن تین سُر آگے نکل جاتی ہے۔ اس جگہ کو دوبارہ تلاش کرنے کے لیے یہ طریقے آزمائیے۔</p>

        <div class="article-highlight-box">
          <h3>پہلے الگ، پھر دھن کے بیچ میں</h3>
          <p>بانسری کے دونوں سُر سنیے اور گنگنائیے۔ ⁦C⁩ سے ⁦E⁩ تک اوپر جانے میں چار سیمی ٹون کا فاصلہ ہے، یعنی ایک <strong>میجر تھرڈ</strong>۔ اب پیانو کے ساتھ دھن سنیے۔ بانسری پر وہی چھلانگ سنائی دے تو ایک انگلی اٹھائیے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ صرف ⁦C⁩ اور ⁦E⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ پیانو کے ساتھ بانسری</button>
          </div>
        </div>

        <h3>یہ زیادہ مشکل کیوں ہے؟</h3>
        <p>مشق میں آپ کو پہلے سے معلوم ہوتا ہے کہ کن دو سُروں کا موازنہ کرنا ہے۔ گانے میں پہلے <strong>ایک آواز پر دھیان دیجیے</strong> اور پھر <strong>اس کے دو لگاتار سُر چنیے</strong>۔ اگر آپ پیانو کے کسی نیچے سُر سے بانسری کی طرف دھیان لے جائیں تو بالکل مختلف انٹرول سنائی دے گا۔</p>
        <p>تال کا بھی اثر ہوتا ہے۔ پہلے آپ کے پاس ⁦C⁩ گنگنانے کا وقت تھا۔ دھن میں ⁦C⁩ کے صرف چوتھائی سیکنڈ بعد ⁦E⁩ آ جاتا ہے۔ یہ لمبا ⁦E⁩ زیادہ نمایاں ہے۔ یہیں سے شروع کیجیے۔</p>

        <div class="article-highlight-box">
          <h3>لمبے سُر سے ایک سُر پیچھے جائیے</h3>
          <p>پیانو کے بغیر بانسری سنیے۔ درمیان کا لمبا ⁦E⁩ ساتھ گائیے۔ دوبارہ سنیے اور اس سے ٹھیک پہلے والا مختصر سُر بھی ساتھ گائیے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ صرف بانسری</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>بانسری کے سُر ہیں ⁦E ‑ D ‑ <strong>C ‑ E</strong> ‑ F ‑ D ‑ C⁩۔ تیسرا اور چوتھا سُر مل کر وہ میجر تھرڈ بناتے ہیں جس کی آپ کو تلاش ہے۔</p>
        </div>

        <h3>کیا اگلا سُر ابھی سے سنائی دے رہا ہے؟</h3>
        <p>اس بار بانسری ⁦C⁩ کے بعد رک جاتی ہے۔ اگلے سُر کا تصور کیجیے اور اسے «لا» پر گائیے۔ پھر پورا ٹکڑا چلائیے اور پیانو کی سنگت میں بانسری کے ساتھ گائیے۔</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ ⁦C⁩ تک</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ پیانو کے ساتھ جانچیے</button>
        </div>

        <h3>جانا پہچانا گانا کیسے مدد کرتا ہے؟</h3>
        <p>کسی مانوس گانے کی شروعات سے تھرڈ پہچاننے میں مدد مل سکتی ہے۔ لیکن شاید آپ کو چھلانگ اسی وقت پہچان میں آتی ہو جب تال اور اگلے سُر بھی گانے سے ملتے ہوں۔ صرف وہ دو سُر گائیے جن کے بیچ چھلانگ ہے۔ دوسرے کے بعد رک جائیے۔ دونوں سُر پہلے تیزی سے، پھر آہستہ اور آخر میں کسی اور ابتدائی سُر سے گائیے۔</p>

        <div class="article-highlight-box">
          <h3>نئے ابتدائی سُر کے ساتھ سماعت کا امتحان</h3>
          <p>دونوں دھنیں ⁦G⁩ اور پھر ⁦F⁩ سے شروع ہوتی ہیں۔ <strong>دوسرے سُر سے تیسرے سُر تک</strong> کی چھلانگ پر دھیان دیجیے۔ کس دھن میں بانسری ⁦F⁩ سے ایک میجر تھرڈ اوپر جاتی ہے؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ دھن ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ دھن ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>امتحان کا جواب</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>دھن ⁦B⁩۔</strong> ⁦F⁩ سے ⁦A⁩ تک چار سیمی ٹون ہیں، بالکل جیسے ⁦C⁩ سے ⁦E⁩ تک۔ دھن ⁦A⁩ میں بانسری ⁦F⁩ سے ⁦A♭⁩ تک صرف تین سیمی ٹون اوپر جاتی ہے۔ یہ مائنر تھرڈ ہے۔ دونوں مثالوں میں ⁦F⁩ ساتھ گائیے اور غور کیجیے کہ اس کے بعد آپ کو کتنا اوپر جانا پڑتا ہے۔</p>
            </div>
          </details>
        </div>

        <h3>اگلی بار گانا سنتے ہوئے</h3>
        <p>گانے کے مکھڑے میں کوئی لمبا سُر تلاش کیجیے۔ چند سیکنڈ پیچھے جائیے۔ صرف اس سے ٹھیک پہلے والا سُر اور پھر وہ لمبا سُر گائیے۔ الفاظ کے بغیر دونوں سُر «لا» پر دہرائیے۔ یوں آپ نے گانے سے انٹرول کی اپنی مشق بنا لی۔</p>
      </div>
    `,
    ar: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>أين القفزة؟</h2>
        <p class="article-lead">نغمتان ولحظة للتفكير، وها أنت تعرف الإجابة. أما في الأغنية فيكون اللحن قد سبقك بثلاث نغمات وأنت لا تزال تفكر. جرّب هذه الطرق لتجد الموضع من جديد.</p>

        <div class="article-highlight-box">
          <h3>المسافة وحدها ثم وسط اللحن</h3>
          <p>استمع إلى نغمتَي الفلوت ثم دندن بهما. من ⁦C⁩ صعودًا إلى ⁦E⁩ أربعة أنصاف أبعاد، أي <strong>ثالثة كبيرة</strong>. شغّل الآن اللحن بمصاحبة البيانو. ارفع إصبعًا حين تسمع الفلوت يقفز القفزة نفسها.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ ⁦C⁩ و⁦E⁩ فقط</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ فلوت مع بيانو</button>
          </div>
        </div>

        <h3>لماذا يصعب الأمر؟</h3>
        <p>في التمرين تعرف مسبقًا أيّ نغمتين ستقارن. في الأغنية عليك أولًا أن <strong>تتابع صوتًا واحدًا</strong> ثم <strong>تختار نغمتين متتاليتين</strong> فيه. إذا انتقلت من نغمة غليظة في البيانو إلى الفلوت فستسمع مسافة مختلفة تمامًا.</p>
        <p>للإيقاع دور أيضًا. في البداية كان لديك وقت لتدندن بنغمة ⁦C⁩. في اللحن تأتي ⁦E⁩ بعد ⁦C⁩ بربع ثانية فقط. نغمة ⁦E⁩ الطويلة أوضح بكثير. ابدأ منها.</p>

        <div class="article-highlight-box">
          <h3>من النغمة الطويلة ارجع نغمة واحدة</h3>
          <p>استمع إلى الفلوت من دون البيانو. غنِّ معه نغمة ⁦E⁩ الطويلة في الوسط. استمع مرة أخرى وأضف النغمة القصيرة التي تسبقها مباشرة.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ الفلوت وحده</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>يعزف الفلوت ⁦E ‑ D ‑ <strong>C ‑ E</strong> ‑ F ‑ D ‑ C⁩. المسافة بين النغمتين الثالثة والرابعة هي الثالثة الكبيرة التي تبحث عنها.</p>
        </div>

        <h3>هل تسمع النغمة التالية في خيالك؟</h3>
        <p>هذه المرة يتوقف الفلوت بعد ⁦C⁩. تخيّل النغمة التالية وغنِّها على المقطع «لا». ثم شغّل الجملة كاملة وغنِّ مع الفلوت بمصاحبة البيانو.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ حتى نغمة ⁦C⁩</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ تحقّق مع البيانو</button>
        </div>

        <h3>كيف تساعدك أغنية مألوفة؟</h3>
        <p>قد تساعدك بداية أغنية تعرفها على تمييز مسافة الثالثة. لكنك قد لا تتعرّف على القفزة إلا إذا تطابق الإيقاع والنغمات التالية أيضًا مع الأغنية. غنِّ نغمتي القفزة فقط. توقّف بعد الثانية. غنِّهما بسرعة ثم ببطء ثم غيّر نغمة البداية وغنِّهما من جديد.</p>

        <div class="article-highlight-box">
          <h3>اختبار سمعي بنغمة بداية جديدة</h3>
          <p>يبدأ اللحنان بنغمة ⁦G⁩ ثم ⁦F⁩. استمع إلى القفزة من <strong>النغمة الثانية إلى الثالثة</strong>. في أيّ لحن يصعد الفلوت ثالثة كبيرة من ⁦F⁩؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ اللحن ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ اللحن ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>إجابة الاختبار السمعي</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>اللحن ⁦B⁩.</strong> من ⁦F⁩ إلى ⁦A⁩ أربعة أنصاف أبعاد، تمامًا كما من ⁦C⁩ إلى ⁦E⁩. في اللحن ⁦A⁩ يصعد الفلوت من ⁦F⁩ إلى ⁦A♭⁩ ثلاثة أنصاف أبعاد فقط. هذه ثالثة صغيرة. غنِّ نغمة ⁦F⁩ في المثالين ولاحظ كم عليك أن تصعد بعدها.</p>
            </div>
          </details>
        </div>

        <h3>مع الأغنية التالية</h3>
        <p>ابحث عن نغمة طويلة في اللازمة. ارجع بضع ثوانٍ إلى الوراء. غنِّ فقط النغمة التي تسبقها مباشرة ثم النغمة الطويلة نفسها. كرّر النغمتين على المقطع «لا» من دون الكلمات. هكذا صنعت من الأغنية تمرينك الخاص على المسافات.</p>
      </div>
    `,
    sv: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Var finns språnget?</h2>
        <p class="article-lead">Två toner, en stund att tänka och du vet svaret. I en låt har melodin redan hunnit tre toner längre medan du fortfarande funderar. Prova vad som hjälper dig att hitta tillbaka till rätt ställe.</p>

        <div class="article-highlight-box">
          <h3>Först för sig, sedan mitt i melodin</h3>
          <p>Lyssna på de två flöjttonerna och härma dem genom att nynna. Från C upp till E är det fyra halvtoner, en <strong>stor ters</strong>. Spela nu melodin med piano. Lyft ett finger när du hör flöjten göra samma språng.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Bara C och E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flöjt med piano</button>
          </div>
        </div>

        <h3>Vad gör det svårare?</h3>
        <p>I övningen vet du redan vilka två toner du ska jämföra. I en låt behöver du först <strong>följa en stämma</strong> och <strong>välja två toner som följer direkt på varandra</strong> i den stämman. Om du växlar från en låg pianoton till flöjten hör du ett helt annat intervall.</p>
        <p>Rytmen spelar också in. Först hade du tid att nynna på C:et. I melodin kommer E:et bara en kvarts sekund efter C:et. Det långa E:et är mycket lättare att lägga märke till. Börja där.</p>

        <div class="article-highlight-box">
          <h3>Gå en ton tillbaka från den långa tonen</h3>
          <p>Lyssna på flöjten utan piano. Sjung med i det långa E:et i mitten. Lyssna igen och ta med den korta tonen precis före.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Enbart flöjt</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Flöjten spelar E – D – <strong>C – E</strong> – F – D – C. Den tredje och fjärde tonen bildar den stora ters du letar efter.</p>
        </div>

        <h3>Hör du redan nästa ton?</h3>
        <p>Nu stannar flöjten efter C:et. Föreställ dig hur nästa ton låter och sjung den på ”la”. Spela sedan hela frasen och sjung med flöjten till pianots ackompanjemang.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Till och med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Kolla med piano</button>
        </div>

        <h3>Hur kan en bekant låt hjälpa?</h3>
        <p>Början av en låt kan hjälpa dig att sätta namn på en ters. Men kanske känner du bara igen språnget när rytmen och de följande tonerna också stämmer med låten. Sjung bara språngets två toner. Stanna efter den andra. Sjung dem snabbt, sedan långsamt och till sist från en annan startton.</p>

        <div class="article-highlight-box">
          <h3>Lyssningstest med ny startton</h3>
          <p>Båda melodierna börjar med G och F. Lyssna efter språnget från <strong>andra till tredje tonen</strong>. I vilken melodi går flöjten upp en stor ters från F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodi A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodi B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Svar på lyssningstestet</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodi B.</strong> Från F till A är det fyra halvtoner, precis som från C till E. I melodi A går flöjten från F till Ass, bara tre halvtoner upp. Det är en liten ters. Sjung med i F:et i båda exemplen och lägg märke till hur långt upp du behöver gå sedan.</p>
            </div>
          </details>
        </div>

        <h3>Nästa gång du hör en låt</h3>
        <p>Leta upp en lång ton i refrängen. Spola tillbaka några sekunder. Sjung bara tonen precis före och sedan den långa tonen. Upprepa de två tonerna på ”la” utan texten. Nu har du gjort en egen intervallövning av låten.</p>
      </div>
    `,
    el: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Πείραμα ακρόασης</span>
        <h2>Πού κρύβεται το άλμα;</h2>
        <p class="article-lead">Δύο νότες, μια στιγμή για να σκεφτείς και ξέρεις την απάντηση. Στο τραγούδι, όσο σκέφτεσαι, η μελωδία έχει ήδη προχωρήσει τρεις νότες. Δοκίμασε μερικούς τρόπους για να ξαναβρείς το σημείο.</p>

        <div class="article-highlight-box">
          <h3>Πρώτα μόνο του, μετά μέσα στη μελωδία</h3>
          <p>Άκου τις δύο νότες του φλάουτου και σιγοτραγούδησέ τες. Από το Ντο προς τα πάνω ως το Μι είναι τέσσερα ημιτόνια, δηλαδή μια <strong>μεγάλη τρίτη</strong>. Τώρα άκου τη μελωδία με πιάνο. Σήκωσε ένα δάχτυλο μόλις ακούσεις το ίδιο άλμα στο φλάουτο.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Μόνο Ντο και Μι</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Φλάουτο με πιάνο</button>
          </div>
        </div>

        <h3>Γιατί δυσκολεύεσαι περισσότερο;</h3>
        <p>Στην άσκηση ξέρεις ήδη ποιες δύο νότες να συγκρίνεις. Στο τραγούδι πρέπει πρώτα να <strong>παρακολουθήσεις μία φωνή</strong> και να <strong>διαλέξεις δύο διαδοχικές νότες</strong> της. Αν περάσεις από μια χαμηλή νότα του πιάνου στο φλάουτο, θα ακούσεις ένα εντελώς διαφορετικό διάστημα.</p>
        <p>Παίζει ρόλο και ο ρυθμός. Πριν είχες χρόνο να σιγοτραγουδήσεις το Ντο. Στη μελωδία το Μι έρχεται μόλις ένα τέταρτο του δευτερολέπτου μετά το Ντο. Αυτό το παρατεταμένο Μι ξεχωρίζει πολύ περισσότερο. Ξεκίνα από εκεί.</p>

        <div class="article-highlight-box">
          <h3>Από τη νότα που κρατάει, γύρνα μία πίσω</h3>
          <p>Άκου το φλάουτο χωρίς πιάνο. Τραγούδησε μαζί του το παρατεταμένο Μι στη μέση. Άκου ξανά και πρόσθεσε τη σύντομη νότα ακριβώς πριν από το Μι.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Μόνο φλάουτο</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Μι</span><span data-pitch="D">Ρε</span><span class="target" data-pitch="C">Ντο</span><span class="target" data-pitch="E">Μι</span><span data-pitch="F">Φα</span><span data-pitch="D">Ρε</span><span data-pitch="C">Ντο</span>
          </div>
          <p>Το φλάουτο παίζει Μι – Ρε – <strong>Ντο – Μι</strong> – Φα – Ρε – Ντο. Η τρίτη και η τέταρτη νότα σχηματίζουν τη μεγάλη τρίτη που ψάχνεις.</p>
        </div>

        <h3>Ακούς ήδη την επόμενη νότα;</h3>
        <p>Αυτή τη φορά το φλάουτο σταματά μετά το Ντο. Φαντάσου την επόμενη νότα και τραγούδησέ τη στη συλλαβή «λα». Μετά άκου ολόκληρη τη φράση και τραγούδησε μαζί με το φλάουτο με συνοδεία πιάνου.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Μέχρι και το Ντο</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Έλεγχος με πιάνο</button>
        </div>

        <h3>Πώς βοηθά ένα γνωστό τραγούδι;</h3>
        <p>Η αρχή ενός γνωστού τραγουδιού μπορεί να σε βοηθήσει να αναγνωρίσεις μια τρίτη. Ίσως όμως αναγνωρίζεις το άλμα μόνο όταν ταιριάζουν και ο ρυθμός και οι επόμενες νότες. Τραγούδησε μόνο τις δύο νότες του άλματος. Σταμάτα μετά τη δεύτερη. Τραγούδησέ τες γρήγορα, μετά αργά και τέλος από άλλη αρχική νότα.</p>

        <div class="article-highlight-box">
          <h3>Δοκιμή με νέα αρχική νότα</h3>
          <p>Και οι δύο μελωδίες αρχίζουν με Σολ και Φα. Άκου το άλμα από τη <strong>δεύτερη στην τρίτη νότα</strong>. Σε ποια μελωδία ανεβαίνει το φλάουτο μια μεγάλη τρίτη από το Φα;</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Μελωδία A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Μελωδία B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Απάντηση στη δοκιμή</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Μελωδία B.</strong> Από το Φα ως το Λα είναι τέσσερα ημιτόνια, όπως από το Ντο ως το Μι. Στη μελωδία A το φλάουτο ανεβαίνει από το Φα ως το Λα♭ μόνο τρία ημιτόνια. Είναι μια μικρή τρίτη. Τραγούδησε το Φα και στα δύο παραδείγματα και πρόσεξε πόσο πρέπει να ανέβεις μετά.</p>
            </div>
          </details>
        </div>

        <h3>Στο επόμενο τραγούδι</h3>
        <p>Βρες μια νότα που κρατάει στο ρεφρέν. Γύρνα λίγα δευτερόλεπτα πίσω. Τραγούδησε μόνο την προηγούμενη νότα και μετά τη νότα που κρατάει. Επανάλαβε τις δύο νότες στη συλλαβή «λα», χωρίς τα λόγια. Μόλις έφτιαξες τη δική σου άσκηση διαστημάτων.</p>
      </div>
    `,
    fi: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Missä hyppy on?</h2>
        <p class="article-lead">Kaksi säveltä, hetki miettimistä, ja tiedät vastauksen. Kappaleessa melodia on jo kolme säveltä edellä, kun vielä mietit. Kokeile muutamaa tapaa löytää kohta uudelleen.</p>

        <div class="article-highlight-box">
          <h3>Ensin yksin, sitten fraasissa</h3>
          <p>Kuuntele huilun kaksi säveltä ja hyräile ne perässä. C:stä ylös E:hen on neljä puolisävelaskelta, <strong>suuri terssi</strong>. Soita nyt melodia pianon kanssa. Nosta sormi, kun kuulet huilun tekevän saman hypyn.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C ja E yksin</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Huilu ja piano</button>
          </div>
        </div>

        <h3>Mikä siitä tekee vaikeampaa?</h3>
        <p>Harjoituksessa tiedät jo, mitä kahta säveltä vertaat. Kappaleessa sinun täytyy ensin <strong>seurata yhtä ääntä</strong> ja <strong>poimia siitä kaksi peräkkäistä säveltä</strong>. Jos siirryt pianon matalasta sävelestä huiluun, kuulet aivan toisen intervallin.</p>
        <p>Myös rytmi vaikuttaa. Ensimmäisessä esimerkissä ehdit hyräillä C:n. Melodiassa E tulee vain neljännessekunnin C:n jälkeen. Pitkä E erottuu paljon selvemmin. Siitä saat lähtökohdan.</p>

        <div class="article-highlight-box">
          <h3>Palaa pitkästä sävelestä yksi taaksepäin</h3>
          <p>Kuuntele huilu ilman pianoa. Laula mukana keskellä olevaa pitkää E:tä. Kuuntele uudelleen ja lisää sitä juuri edeltävä lyhyt sävel.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Huilu yksin</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Huilu soittaa E – D – <strong>C – E</strong> – F – D – C. Kolmas ja neljäs sävel muodostavat etsimäsi suuren terssin.</p>
        </div>

        <h3>Kuuletko jo seuraavan sävelen?</h3>
        <p>Tällä kertaa huilu pysähtyy C:hen. Kuvittele seuraava sävel ja laula se sitten tavulla ”la”. Soita koko fraasi ja laula mukana pianon päällä.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ C:hen asti</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Tarkista pianon kanssa</button>
        </div>

        <h3>Miten tuttu kappale voi auttaa?</h3>
        <p>Tutun kappaleen alku voi auttaa nimeämään terssin. Ehkä tunnistat hypyn kuitenkin vain silloin, kun myös rytmi ja seuraavat sävelet sopivat kappaleeseen. Kokeile laulaa vain hypyn kaksi säveltä. Pysähdy toisen jälkeen. Laula pari ensin nopeasti, sitten hitaasti ja lopuksi toisesta aloitussävelestä.</p>

        <div class="article-highlight-box">
          <h3>Kuuntelukoe uudesta aloitussävelestä</h3>
          <p>Molemmat melodiat alkavat sävelillä G ja F. Kuuntele hyppyä <strong>toisesta sävelestä kolmanteen</strong>. Kummassa melodiassa huilu nousee F:stä suuren terssin?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Kuuntelukokeen ratkaisu</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> F:stä A:han on neljä puolisävelaskelta, aivan kuten C:stä E:hen. Melodiassa A huilu kulkee F:stä As:ään eli vain kolme puolisävelaskelta ylös. Se on pieni terssi. Laula F molemmissa esimerkeissä ja huomaa, kuinka paljon sinun täytyy sen jälkeen nousta.</p>
            </div>
          </details>
        </div>

        <h3>Kokeile seuraavassa kappaleessa</h3>
        <p>Etsi kertosäkeestä pitkä sävel. Palaa muutama sekunti taaksepäin. Laula vain sitä edeltävä sävel ja sitten itse pitkä sävel. Toista molemmat tavulla ”la” ilman sanoja. Teit juuri kappaleesta oman intervalliharjoituksen.</p>
      </div>
    `,
    pt: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Onde está o salto?</h2>
        <p class="article-lead">Duas notas, um momento para pensar, e você sabe a resposta. Em uma música, a melodia já andou três notas enquanto você ainda pensa. Experimente alguns caminhos para reencontrar o ponto.</p>

        <div class="article-highlight-box">
          <h3>Primeiro sozinho, depois na frase</h3>
          <p>Ouça as duas notas da flauta e repita murmurando. De Dó até Mi, para cima, são quatro semitons: uma <strong>terça maior</strong>. Agora toque a melodia com piano. Levante um dedo quando ouvir a flauta dar o mesmo salto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Só Dó e Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flauta com piano</button>
          </div>
        </div>

        <h3>O que torna mais difícil?</h3>
        <p>No exercício, você já sabe quais duas notas comparar. Na música, primeiro é preciso <strong>seguir uma voz</strong> e nela <strong>escolher duas notas vizinhas</strong>. Se você passar de uma nota grave do piano para a flauta, vai ouvir um intervalo bem diferente.</p>
        <p>O ritmo também conta. No primeiro exemplo, houve tempo para murmurar o Dó. Na melodia, o Mi vem só um quarto de segundo depois do Dó. O Mi longo se destaca muito mais. Esse é o seu ponto de partida.</p>

        <div class="article-highlight-box">
          <h3>Volte uma nota a partir da nota longa</h3>
          <p>Ouça a flauta sem piano. Cante junto o Mi longo do meio. Ouça de novo e acrescente a nota curta logo antes dele.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Só a flauta</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Ré</span><span class="target" data-pitch="C">Dó</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fá</span><span data-pitch="D">Ré</span><span data-pitch="C">Dó</span>
          </div>
          <p>A flauta toca Mi – Ré – <strong>Dó – Mi</strong> – Fá – Ré – Dó. A terceira e a quarta nota formam a terça maior que você procura.</p>
        </div>

        <h3>Você já ouve a próxima nota?</h3>
        <p>Desta vez, a flauta para depois do Dó. Imagine a próxima nota e então cante-a com a sílaba “na”. Toque a frase inteira e cante junto por cima do piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Até o Dó</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Conferir com piano</button>
        </div>

        <h3>Como uma música conhecida pode ajudar?</h3>
        <p>O começo de uma música conhecida pode ajudar você a reconhecer uma terça. Mas talvez você só perceba o salto quando o ritmo e as notas seguintes também combinam com a música. Experimente cantar só as duas notas do salto. Pare depois da segunda. Cante o par rápido, depois devagar e depois a partir de outra nota inicial.</p>

        <div class="article-highlight-box">
          <h3>Teste de escuta com nova nota inicial</h3>
          <p>As duas melodias começam com Sol e Fá. Preste atenção no salto da <strong>segunda para a terceira nota</strong>. Em qual melodia a flauta sobe uma terça maior a partir de Fá?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Solução do teste de escuta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> De Fá a Lá são quatro semitons, como de Dó a Mi. Na melodia A, a flauta vai de Fá a Lá♭, só três semitons para cima. É uma terça menor. Cante o Fá nos dois exemplos e observe até onde você precisa subir em seguida.</p>
            </div>
          </details>
        </div>

        <h3>Experimente com a sua próxima música</h3>
        <p>Encontre uma nota longa no refrão. Volte alguns segundos. Cante só a nota anterior e depois a própria nota longa. Repita as duas notas em “na”, sem a letra. Você acaba de transformar uma música em seu próprio exercício de intervalos.</p>
      </div>
    `,
    ja: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>跳躍はどこ？</h2>
        <p class="article-lead">2つの音を聴いて、少し考えれば答えられる。でも曲の中では、考えている間に、メロディがもう3つ先の音へ進んでいます。その場所を見つけ直す方法を、いくつか試してみましょう。</p>

        <div class="article-highlight-box">
          <h3>まず単独で、次にフレーズの中で</h3>
          <p>フルートの2つの音を聴いて、ハミングで返しましょう。Cから上のEまでは、半音4つ分、<strong>長3度</strong>です。次に、ピアノつきのメロディを鳴らします。フルートが同じ跳躍をしたら、指を上げましょう。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ CとEだけ</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ フルートとピアノ</button>
          </div>
        </div>

        <h3>何が難しくしている？</h3>
        <p>練習では、比べる2つの音が、はじめからわかっています。曲の中では、まず<strong>1つの声部を追い</strong>、その中で<strong>隣り合う2つの音を選ぶ</strong>必要があります。低いピアノの音からフルートへ移ると、まったく違う音程になってしまいます。</p>
        <p>リズムも関係します。1つ目の例では、Cをハミングする時間がありました。メロディでは、Cのわずか4分の1秒あとにEが来ます。その長いEが、ずっと目立ちます。そこが手がかりになります。</p>

        <div class="article-highlight-box">
          <h3>長い音から、1つ前へ戻る</h3>
          <p>ピアノなしのフルートを聴きましょう。真ん中の長いEを、いっしょに歌います。もう一度聴いて、そのすぐ前の短い音も加えましょう。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ フルートだけ</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>フルートはE – D – <strong>C – E</strong> – F – D – Cと吹いています。3番目と4番目の音が、探していた長3度です。</p>
        </div>

        <h3>次の音が、もう聞こえる？</h3>
        <p>今度は、フルートがCのあとで止まります。次の音を思い浮かべて、「ルー」で歌いましょう。それからフレーズ全体を鳴らし、ピアノに合わせていっしょに歌います。</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Cまで</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ ピアノつきで確かめる</button>
        </div>

        <h3>知っている曲は、どう役立つ？</h3>
        <p>知っている曲の出だしは、3度の名前を思い出す助けになります。でも、リズムや続きの音も同じときだけ、跳躍に気づくのかもしれません。跳躍する2音だけを歌ってみましょう。2つ目で止めます。早く、ゆっくり、そして違う音から始めてみます。</p>

        <div class="article-highlight-box">
          <h3>新しい始まりの音で、聴くテスト</h3>
          <p>どちらのメロディも、GとFで始まります。<strong>2番目の音から3番目の音</strong>への跳躍に耳をすませましょう。フルートがFから長3度上がるのは、どちらのメロディですか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ メロディA</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ メロディB</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>聴くテストの答え</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>メロディBです。</strong>FからAまでは、CからEまでと同じ、半音4つ分です。メロディAでは、フルートがFからA♭へ、半音3つ分だけ上がります。これは短3度です。両方の例でFを歌い、次の音までどれだけ上がるかを感じましょう。</p>
            </div>
          </details>
        </div>

        <h3>次の曲で試してみる</h3>
        <p>サビの中の長い音を見つけます。数秒戻って、その1つ前の音だけを歌い、続けて長い音を歌います。歌詞なしで、「ルー」で2つの音を繰り返しましょう。これで、曲が自分だけの音程の練習になりました。</p>
      </div>
    `,
    ko: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>도약은 어디에 숨어 있을까요?</h2>
        <p class="article-lead">연습에서는 두 음이 울리고 생각할 틈이 잠깐 있으면 알아맞혀요. 노래에서는 아직 생각하는 동안 멜로디가 벌써 세 음이나 앞서 가 있어요. 그 자리를 다시 찾는 데 무엇이 도움이 되는지 시험해 보세요.</p>

        <div class="article-highlight-box">
          <h3>먼저 따로, 그다음 한가운데서</h3>
          <p>플루트의 두 음을 듣고 따라 흥얼거려 보세요. C에서 E까지는 위로 반음 네 개, <strong>장3도</strong>예요. 그다음 피아노가 있는 멜로디를 재생하세요. 플루트에서 같은 도약이 들리면 바로 손가락을 드세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C와 E만</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ 플루트와 피아노</button>
          </div>
        </div>

        <h3>왜 더 어려울까요?</h3>
        <p>연습에서는 어느 두 음을 견주어야 할지 벌써 정해져 있어요. 노래에서는 먼저 <strong>한 성부를 따라가고</strong>, 그 안에서 <strong>이어지는 두 음을 골라내야</strong> 해요. 낮은 피아노 음에서 플루트로 옮겨 가면 전혀 다른 간격이 들려요.</p>
        <p>리듬도 한몫해요. 아까는 C를 따라 흥얼거릴 시간이 있었어요. 멜로디에서는 C가 나오고 4분의 1초 만에 벌써 E가 들어와요. 이 긴 E가 훨씬 귀에 띄어요. 바로 거기서 시작하면 돼요.</p>

        <div class="article-highlight-box">
          <h3>긴 음에서 한 걸음 뒤로</h3>
          <p>피아노 없이 플루트만 들어 보세요. 가운데의 긴 E를 함께 불러요. 한 번 더 듣고 바로 앞의 짧은 음도 함께 불러 보세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ 플루트만</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>플루트는 E – D – <strong>C – E</strong> – F – D – C를 연주해요. 셋째 음과 넷째 음이 찾던 3도예요.</p>
        </div>

        <h3>목표 음이 벌써 들리나요?</h3>
        <p>이번에는 플루트가 C 다음에 멈춰요. 다음 음을 잠깐 떠올리고 ‘라’로 불러 보세요. 그다음 이 부분 전체를 재생하고, 이번에는 피아노 소리 위로 함께 불러 보세요.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ C까지</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ 피아노와 함께 확인</button>
        </div>

        <h3>익숙한 노래 첫머리는 어떻게 도움이 될까요?</h3>
        <p>노래 첫머리는 3도의 이름을 대는 데 도움이 될 수 있어요. 하지만 리듬과 다음 음까지 그 노래와 맞을 때만 알아듣는지도 몰라요. 그러니 도약하는 두 음만 불러 보세요. 두 번째 음에서 멈추세요. 그 두 음을 처음에는 빠르게, 그다음 느리게, 마지막에는 다른 첫 음에서 불러 보세요.</p>

        <div class="article-highlight-box">
          <h3>새로운 첫 음으로 듣기 테스트</h3>
          <p>두 멜로디 모두 G와 F로 시작해요. <strong>둘째 음에서 셋째 음으로</strong> 가는 도약을 들어 보세요. 어느 멜로디가 F에서 장3도 위로 가나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ 멜로디 A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ 멜로디 B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>듣기 테스트 정답</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>멜로디 B예요.</strong> F에서 A까지는 C에서 E까지와 똑같이 반음 네 개예요. 멜로디 A는 F에서 A♭으로, 겨우 반음 세 개 올라가요. 단3도예요. 두 번 다 F를 함께 부르고, 그다음 얼마나 위로 올라가야 하는지 느껴 보세요.</p>
            </div>
          </details>
        </div>

        <h3>다음 노래에서는</h3>
        <p>후렴에서 긴 음 하나를 찾으세요. 몇 초 앞으로 되감으세요. 바로 앞의 음만 부르고, 그다음 긴 음을 부르세요. 가사 없이 ‘라’로 두 음을 되풀이하세요. 이제 노래에서 나만의 음정 문제를 만든 거예요.</p>
      </div>
    `,
    hu: `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Hol rejtőzik az ugrás?</h2>
        <p class="article-lead">Két hang, egy rövid szünet a gondolkodáshoz, és már tudod is. A dalban a dallam már három hanggal előrébb jár, amíg te még gondolkodsz. Próbáld ki, mi segít megtalálni a helyét.</p>

        <div class="article-highlight-box">
          <h3>Előbb egyedül, aztán a sűrűjében</h3>
          <p>Hallgasd meg a két fuvolahangot, és dúdold utánuk. A C-től felfelé az E-ig négy félhang van, ez egy <strong>nagy terc</strong>. Aztán játszd le a dallamot zongorával. Emeld fel az ujjad, amint ugyanezt az ugrást hallod a fuvolán.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C és E egyedül</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fuvola zongorával</button>
          </div>
        </div>

        <h3>Miért nehezebb ez?</h3>
        <p>A gyakorlatban már tudjuk, melyik két hangot kell összehasonlítani. A dalban előbb <strong>követned kell egy szólamot</strong>, és abból <strong>ki kell választanod két egymást követő hangot</strong>. Ha a mély zongorahangról a fuvolára ugrasz, egészen más távolságot hallasz.</p>
        <p>A ritmus is beleszól. Az imént volt időd eldúdolni a C-t. A dallamban már negyed másodperccel a C után megszólal az E. Ez a hosszú E sokkal feltűnőbb. Éppen itt fogódzkodhatsz meg.</p>

        <div class="article-highlight-box">
          <h3>Lépj vissza egyet a hosszú hangtól</h3>
          <p>Hallgasd meg a fuvolát zongora nélkül. Énekeld a középen lévő hosszú E-t. Hallgasd meg még egyszer, és vedd hozzá a közvetlenül előtte álló rövid hangot.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fuvola egyedül</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>A fuvola ezt játssza: E – D – <strong>C – E</strong> – F – D – C. A harmadik és a negyedik hang adja a keresett tercet.</p>
        </div>

        <h3>Hallod már a célhangot?</h3>
        <p>A fuvola most a C után elhallgat. Képzeld el röviden a következő hangot, és énekeld el „lá”-zva. Utána játszd le az egész részletet, és ezúttal énekelj a zongora fölött is.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ A C-ig</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Ellenőrzés zongorával</button>
        </div>

        <h3>Hogyan segít egy ismerős dalkezdet?</h3>
        <p>Egy dalkezdet segíthet megnevezni egy tercet. De lehet, hogy az ugrást csak akkor ismered fel, ha a ritmus és a következő hangok is a dalhoz illenek. Énekeld ezért csak azt a két hangot, amelyek között az ugrás van. A második után állj meg. Énekeld a párt előbb gyorsan, aztán lassan, végül más kiindulóhangról.</p>

        <div class="article-highlight-box">
          <h3>Halláspróba új kiindulóhanggal</h3>
          <p>Mindkét dallam G-vel és F-fel kezdődik. Figyelj a <strong>második és a harmadik hang</strong> közötti ugrásra. Melyik dallamban megy az F-ről egy nagy terccel felfelé?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ A dallam</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ B dallam</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>A halláspróba megoldása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A B dallam.</strong> Az F-től az A-ig négy félhang van, pontosan annyi, mint C-től E-ig. Az A dallamban az F-ről az Aszra lép, tehát csak három félhanggal felfelé. Ez kis terc. Énekeld mindkettőnél az F-et, és figyeld meg, mennyit kell utána felfelé menned.</p>
            </div>
          </details>
        </div>

        <h3>A következő dalnál</h3>
        <p>Keress a refrénben egy hosszú hangot. Tekerj vissza néhány másodpercet. Énekeld el csak a közvetlenül előtte álló hangot, majd a hosszú hangot. Ismételd el a két hangot szöveg nélkül, „lá”-zva. Ezzel saját hangközfeladatot készítettél magadnak a dalból.</p>
      </div>
    `
  }))
});
