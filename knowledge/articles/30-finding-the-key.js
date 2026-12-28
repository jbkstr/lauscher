// Lauscher • Wissen – articles/30-finding-the-key
"use strict";

registerArticle({
  id: "art-finding-key",
  icon: articleIcon("cat-degrees"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Wie hört man die Tonart heraus?",
    "en": "How do you find the key by ear?",
    "fr": "Comment trouver la tonalité à l’oreille ?",
    "es": "¿Cómo se reconoce la tonalidad de oído?",
    "it": "Come riconoscere la tonalità a orecchio?",
    "nl": "Hoe vind je de toonsoort op het gehoor?",
    "da": "Hvordan finder du tonearten på gehør?",
    "no": "Hvordan finner du tonearten på gehør?",
    "pl": "Jak rozpoznać tonację ze słuchu?",
    "cs": "Jak sluchem najít tóninu?",
    "tr": "Bir parçanın tonu kulaktan nasıl bulunur?",
    "uk": "Як визначити тональність на слух?",
    "ur": "سن کر کلید کیسے پہچانیں؟",
    "ar": "كيف تحدّد المقام بالسمع؟",
    "sv": "Hur hittar du tonarten på gehör?",
    "el": "Πώς βρίσκεις την τονικότητα με το αυτί;",
    fi: "Miten sävellajin kuulee?",
    pt: "Como descobrir a tonalidade de ouvido?",
    ja: "耳で調を見つけるには？",
    ko: "조성은 어떻게 알아들을까요?",
    hu: "Hogyan halljuk ki a hangnemet?"
  }),
  subtitle: text({
    "de": "Den Grundton summen und Dur von Moll unterscheiden",
    "en": "Hum the home note and tell major from minor",
    "fr": "Fredonne la tonique et distingue le majeur du mineur",
    "es": "Tararea la tónica y distingue entre mayor y menor",
    "it": "Canticchia la tonica e distingui il maggiore dal minore",
    "nl": "Neurie de grondtoon en hoor het verschil tussen majeur en mineur",
    "da": "Nyn grundtonen og hør forskel på dur og mol",
    "no": "Nynn grunntonen og hør forskjell på dur og moll",
    "pl": "Zanuć pierwszy stopień gamy i odróżnij dur od moll",
    "cs": "Zabroukat základní tón a rozlišit dur od moll",
    "tr": "Tonik sesi mırıldan ve majörle minörü ayırt et",
    "uk": "Наспівай тоніку й розрізни мажор і мінор",
    "ur": "بنیادی سُر گنگنائیں اور میجر اور مائنر میں فرق سنیں",
    "ar": "دندن درجة القرار وميّز بين السلّم الكبير والصغير",
    "sv": "Nynna grundtonen och hör skillnad på dur och moll",
    "el": "Σιγοτραγούδησε την τονική και ξεχώρισε τη μείζονα από την ελάσσονα",
    fi: "Hyräile kotisävel ja erota duuri mollista",
    pt: "Murmure a nota de casa e distinga maior e menor",
    ja: "「家」の音をハミングして、長調と短調を聴き分ける",
    ko: "으뜸음을 흥얼거리고 장조와 단조 구별하기",
    hu: "Az alaphang eldúdolása, a dúr és a moll megkülönböztetése"
  }),
  tag: text({
    "de": "Tonart hören",
    "en": "Finding the key",
    "fr": "Trouver la tonalité",
    "es": "Reconocer la tonalidad",
    "it": "Riconoscere la tonalità",
    "nl": "De toonsoort vinden",
    "da": "Find tonearten",
    "no": "Finn tonearten",
    "pl": "Rozpoznawanie tonacji",
    "cs": "Poslech tóniny",
    "tr": "Tonu bulma",
    "uk": "Визначення тональності",
    "ur": "کلید کی پہچان",
    "ar": "تحديد المقام",
    "sv": "Hitta tonarten",
    "el": "Βρες την τονικότητα",
    fi: "Sävellajin kuuleminen",
    pt: "Ouvir a tonalidade",
    ja: "調を見つける",
    ko: "조성 듣기",
    hu: "Hangnem hallás után"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wie würdest du die Melodie beenden?</h2>
        <p class="article-lead">Flöte und Klavier hören kurz vor dem Schluss auf. Summ in die Stille hinein den Ton, auf dem das Stück für dich zu Ende sein könnte. Wie er heißt, kannst du gleich herausfinden.</p>

        <div class="article-highlight-box">
          <h3>Dein Ton im Vergleich</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodie ohne Schluss</button>
          </div>
          <p>Summ weiter und spiel die Töne einzeln dazu. Welcher trifft deinen Ton? Wenn du eine Oktave höher oder tiefer singst, zählt das auch.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Welcher Ton bringt Ruhe?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Die Flöte bleibt auf dem E stehen. Hast du das E weitergesummt? Versuch jetzt, einen ganzen Ton tiefer auf dem <strong>D</strong> zu landen. Hör, wie sich dabei die Spannung im Klavier löst. Das D ist hier der <strong>Grundton</strong> der Tonart.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Mit Schluss prüfen</button>
            </div>
          </details>
        </div>

        <h3>Dur oder Moll?</h3>
        <p>Summ bei beiden Schlüssen denselben Grundton mit. Die Flöte landet beide Male auf dem D. Achte beim letzten Akkord auf den höchsten Klavierton.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-Dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-Moll</button>
        </div>
        <p>Schon am Anfang hörst du ein Fis. Der Schluss in <strong>D-Dur</strong> greift es wieder auf. Beim zweiten Schluss rutscht nur dieses Fis um einen Halbton zum F. Damit wird aus der großen Terz über D eine kleine. So kannst du die Farbe des Schlussakkords wechseln, während dein Summton gleich bleibt.</p>

        <div class="article-highlight-box">
          <h3>Noch einmal ohne Vorgabe</h3>
          <p>Die Flöte beginnt auf dem E. Wo möchtest du am Ende ankommen? Summ deinen Schlusston und such ihn auf einem Instrument. Hör noch einmal auf den ersten Klavierakkord. Klingt er nach Dur oder Moll?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Zweite Melodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Tonart aufdecken</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Vom letzten Flötenton Gis geht es einen Halbton hinauf zum <strong>A</strong>. Das Klavier kehrt zum ersten Akkord zurück. A, C und E ergeben <strong>a-Moll</strong>. Für A-Dur müsstest du das C zum Cis erhöhen.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Mit A mitsummen</button>
            </div>
          </details>
        </div>

        <h3>Probier es mit einem Song</h3>
        <p>Halt kurz vor dem Ende einer Refrainzeile an. Summ den Ton, auf dem du die Zeile beenden würdest. Such ihn Taste für Taste auf einem Klavier. Dafür brauchst du kein absolutes Gehör. Spiel auf diesem Grundton einen Dur- und einen Molldreiklang und vergleich beide mit der Stelle, an der der Refrain zur Ruhe kommt.</p>
        <p>Wiederhol das an einer zweiten Stelle. Eine Melodie kann auch auf der Terz oder Quinte enden. Und selbst alle Töne zusammen verraten die Tonart manchmal noch nicht. C-Dur und natürliches a-Moll teilen sich dieselben sieben Töne. Entscheidend ist, ob du immer wieder zum C oder zum A zurückwillst.</p>
        <p>Bleibt beides plausibel? Manche Akkordschleifen lassen das offen. Und wenn sich in der Strophe ein anderer Grundton einpendelt als im Refrain, kann die Tonart gewechselt haben.</p>
      </div>`,
    en: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>How would you finish the tune?</h2>
        <p class="article-lead">The flute and piano stop just before the ending. Hum the note that would bring the tune to a satisfying end. You can put a name to it in a moment.</p>

        <div class="article-highlight-box">
          <h3>Match your note</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Tune without the ending</button>
          </div>
          <p>Keep humming and play these notes one at a time. Which one matches yours? An octave higher or lower counts too.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Which note feels like home?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>The flute stops on E. Did you keep humming that E? Try coming down a whole tone to <strong>D</strong>. Listen to the tension in the piano part release as you land. D is the <strong>tonic</strong>, the home note of this key.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Check the ending</button>
            </div>
          </details>
        </div>

        <h3>Major or minor?</h3>
        <p>Hum the same home note over both endings. The flute lands on D both times. Listen for the highest piano note in the final chord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D major</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D minor</button>
        </div>
        <p>You hear F♯ right at the start. The <strong>D major</strong> ending brings it back. In the second ending, just that F♯ drops a semitone to F. The major third above D becomes a minor third. The color of the final chord changes while the note you hum stays the same.</p>

        <div class="article-highlight-box">
          <h3>Try it again without hints</h3>
          <p>The flute starts on E. Where do you want to land at the end? Hum your final note and find it on an instrument. Listen again to the first piano chord. Does it sound major or minor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Second tune</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Reveal the key</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>From G♯, the last note you heard on the flute, go up a semitone to <strong>A</strong>. The piano returns to its opening chord. A, C and E make <strong>A minor</strong>. For A major you’d raise C to C♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Hum along on A</button>
            </div>
          </details>
        </div>

        <h3>Try it with a song</h3>
        <p>Pause just before the end of a line in the chorus. Hum the note you’d end the line on. Find it on a piano, one key at a time. You don’t need perfect pitch for this. Build a major and a minor triad on that note and compare each with the point where the chorus comes to rest.</p>
        <p>Try a second spot in the song. A melody can also end on the third or fifth. Even a list of all the notes can leave you guessing. C major and A natural minor share the same seven notes. What matters is whether you keep wanting to come back to C or to A.</p>
        <p>Do both seem possible? Some chord loops leave the question open. And if a different note feels like home in the verse and the chorus, the key may have changed.</p>
      </div>`,
    fr: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Comment finirais-tu la mélodie ?</h2>
        <p class="article-lead">La flûte et le piano s’arrêtent juste avant la fin. Dans le silence, fredonne la note sur laquelle tu aimerais terminer. Tu pourras lui donner un nom dans un instant.</p>

        <div class="article-highlight-box">
          <h3>Compare ta note</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Mélodie sans la fin</button>
          </div>
          <p>Continue de fredonner et joue ces notes une à une. Laquelle correspond à la tienne ? Une octave plus haut ou plus bas, ça marche aussi.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ré</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Quelle note donne une impression de repos ?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>La flûte s’arrête sur Mi. Tu as prolongé ce Mi ? Essaie de descendre d’un ton entier jusqu’au <strong>Ré</strong>. Écoute la tension se relâcher au piano. Ré est la <strong>tonique</strong>, la note autour de laquelle s’organise la tonalité.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Vérifier avec la fin</button>
            </div>
          </details>
        </div>

        <h3>Majeur ou mineur ?</h3>
        <p>Fredonne la même tonique sur les deux fins. La flûte arrive chaque fois sur Ré. Écoute la note la plus aiguë du piano dans le dernier accord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ré majeur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ré mineur</button>
        </div>
        <p>Tu entends un Fa♯ dès le début. La fin en <strong>Ré majeur</strong> le reprend. Dans la seconde fin, seul ce Fa♯ descend d’un demi-ton pour devenir Fa. La tierce majeure au-dessus de Ré devient mineure. L’accord final change de couleur et tu fredonnes toujours la même note.</p>

        <div class="article-highlight-box">
          <h3>À toi, sans indice</h3>
          <p>La flûte commence sur Mi. Où as-tu envie de finir ? Fredonne ta dernière note et retrouve-la sur un instrument. Réécoute le premier accord du piano. Est-il majeur ou mineur ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Deuxième mélodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Découvrir la tonalité</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Du Sol♯ de la flûte, monte d’un demi-ton jusqu’au <strong>La</strong>. Le piano revient à son premier accord. La, Do et Mi forment un accord de <strong>La mineur</strong>. Pour obtenir La majeur, il faudrait remplacer Do par Do♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Fredonner le La</button>
            </div>
          </details>
        </div>

        <h3>Essaie avec une chanson</h3>
        <p>Fais une pause juste avant la fin d’une phrase du refrain. Fredonne la note qui la terminerait pour toi. Cherche-la au piano, touche par touche. Pas besoin d’avoir l’oreille absolue. Sur cette note, joue une triade majeure puis une triade mineure. Compare-les au passage où le refrain se pose.</p>
        <p>Essaie à un autre endroit. Une mélodie peut aussi finir sur la tierce ou la quinte. Même la liste de toutes les notes ne suffit pas toujours. Do majeur et La mineur naturel ont les sept mêmes notes. Vers laquelle as-tu envie de revenir, Do ou La ?</p>
        <p>Les deux te semblent possibles ? Certaines boucles d’accords laissent planer le doute. Et si la note de repos change entre le couplet et le refrain, la tonalité a peut-être changé.</p>
      </div>`,
    es: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Prueba de oído</span>
        <h2>¿Cómo terminarías la melodía?</h2>
        <p class="article-lead">La flauta y el piano se detienen justo antes del final. En ese silencio, tararea la nota con la que cerrarías la melodía. Enseguida podrás ponerle nombre.</p>

        <div class="article-highlight-box">
          <h3>Compara tu nota</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodía sin el final</button>
          </div>
          <p>Sigue tarareando y toca estas notas una a una. ¿Cuál coincide con la tuya? También vale si cantas una octava más arriba o más abajo.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Re</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>¿En qué nota descansa la melodía?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>La flauta se queda en Mi. ¿Has seguido tarareando ese Mi? Prueba a bajar un tono entero hasta <strong>Re</strong>. Escucha cómo se disipa la tensión en el piano. Re es la <strong>tónica</strong>, el centro de esta tonalidad.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Comprobar con el final</button>
            </div>
          </details>
        </div>

        <h3>¿Mayor o menor?</h3>
        <p>Tararea la misma tónica en los dos finales. La flauta acaba en Re en ambos. Fíjate en la nota más aguda del piano en el último acorde.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Re mayor</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Re menor</button>
        </div>
        <p>Ya al principio suena un Fa♯. El final en <strong>Re mayor</strong> lo recupera. En el segundo final solo cambia ese Fa♯, que baja un semitono hasta Fa. La tercera mayor sobre Re se convierte en menor. El acorde final cambia de color mientras tú sigues tarareando la misma nota.</p>

        <div class="article-highlight-box">
          <h3>Ahora sin pistas</h3>
          <p>La flauta empieza en Mi. ¿A qué nota te pide el oído llegar? Tararéala y búscala en un instrumento. Vuelve a escuchar el primer acorde del piano. ¿Te suena a mayor o a menor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Segunda melodía</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Ver la tonalidad</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Desde el último Sol♯ de la flauta, sube un semitono hasta <strong>La</strong>. El piano vuelve al primer acorde. La, Do y Mi forman un acorde de <strong>La menor</strong>. Para obtener La mayor tendrías que subir el Do a Do♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Tararear el La</button>
            </div>
          </details>
        </div>

        <h3>Pruébalo con una canción</h3>
        <p>Haz una pausa justo antes de que termine una frase del estribillo. Tararea la nota con la que la cerrarías. Búscala en el piano tecla por tecla. No hace falta tener oído absoluto. Toca una tríada mayor y otra menor sobre esa nota y compáralas con el momento en que el estribillo llega a un punto de reposo.</p>
        <p>Prueba en otro pasaje. Una melodía también puede terminar en la tercera o en la quinta. Incluso con todas las notas puedes tener dudas. Do mayor y La menor natural comparten las mismas siete notas. ¿A cuál te apetece volver una y otra vez, a Do o a La?</p>
        <p>¿Te encajan las dos? Algunas secuencias de acordes en bucle dejan la cuestión abierta. Y si en la estrofa sientes el reposo en otra nota que en el estribillo, puede que haya cambiado la tonalidad.</p>
      </div>`,
    it: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Prova d’ascolto</span>
        <h2>Come finiresti la melodia?</h2>
        <p class="article-lead">Flauto e pianoforte si fermano poco prima della fine. Nel silenzio canticchia la nota su cui concluderesti il brano. Tra poco potrai darle un nome.</p>

        <div class="article-highlight-box">
          <h3>Confronta la tua nota</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia senza finale</button>
          </div>
          <p>Continua a canticchiare e suona queste note una alla volta. Quale coincide con la tua? Va bene anche un’ottava sopra o sotto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Re</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Quale nota dà un senso di riposo?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Il flauto si ferma sul Mi. Hai continuato a cantare quel Mi? Prova a scendere di un tono intero fino al <strong>Re</strong>. Ascolta come si scioglie la tensione al pianoforte. Il Re è la <strong>tonica</strong>, il centro di questa tonalità.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Verifica con il finale</button>
            </div>
          </details>
        </div>

        <h3>Maggiore o minore?</h3>
        <p>Canticchia la stessa tonica sui due finali. Il flauto arriva sempre al Re. Fai attenzione alla nota più acuta del pianoforte nell’ultimo accordo.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Re maggiore</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Re minore</button>
        </div>
        <p>Il Fa♯ che senti all’inizio ritorna nel finale in <strong>Re maggiore</strong>. Nel secondo finale cambia solo il Fa♯, che scende di un semitono fino al Fa. La terza maggiore sopra il Re diventa minore. L’accordo finale cambia colore mentre tu continui a cantare la stessa nota.</p>

        <div class="article-highlight-box">
          <h3>Ora senza suggerimenti</h3>
          <p>Il flauto parte dal Mi. Dove vorresti arrivare? Canticchia l’ultima nota e cercala su uno strumento. Riascolta il primo accordo del pianoforte. Ti sembra maggiore o minore?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Seconda melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Scopri la tonalità</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Dall’ultimo Sol♯ del flauto sali di un semitono fino al <strong>La</strong>. Il pianoforte torna al primo accordo. La, Do e Mi formano l’accordo di <strong>La minore</strong>. Per ottenere La maggiore dovresti alzare il Do a Do♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Canticchia il La</button>
            </div>
          </details>
        </div>

        <h3>Prova con una canzone</h3>
        <p>Metti in pausa poco prima che finisca una frase del ritornello. Canticchia la nota su cui la concluderesti. Cercala sul pianoforte, tasto dopo tasto. Non serve l’orecchio assoluto. Su quella nota costruisci una triade maggiore e una minore e confrontale con il punto in cui il ritornello trova riposo.</p>
        <p>Prova in un altro punto. Una melodia può finire anche sulla terza o sulla quinta. A volte nemmeno conoscere tutte le note basta. Do maggiore e La minore naturale hanno le stesse sette note. A quale ti viene da tornare ogni volta, al Do o al La?</p>
        <p>Ti convincono entrambe? Alcuni giri di accordi lasciano la questione aperta. E se nella strofa senti il riposo su una nota diversa rispetto al ritornello, la tonalità potrebbe essere cambiata.</p>
      </div>`,
    nl: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Hoe zou jij de melodie afmaken?</h2>
        <p class="article-lead">De fluit en de piano stoppen vlak voor het einde. Neurie in de stilte de toon waarop je het stuk zou laten eindigen. Straks kun je die toon een naam geven.</p>

        <div class="article-highlight-box">
          <h3>Vergelijk je toon</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodie zonder slot</button>
          </div>
          <p>Blijf neuriën en speel deze tonen één voor één. Welke komt overeen met die van jou? Een octaaf hoger of lager telt ook.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Welke toon geeft rust?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>De fluit stopt op de E. Heb je die E aangehouden? Probeer eens een hele toon te zakken naar de <strong>D</strong>. Luister hoe de spanning in de pianopartij verdwijnt. De D is hier de <strong>grondtoon</strong> van de toonsoort.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Controleer met het slot</button>
            </div>
          </details>
        </div>

        <h3>Majeur of mineur?</h3>
        <p>Neurie bij beide versies dezelfde grondtoon. De fluit eindigt beide keren op de D. Let op de hoogste pianotoon in het slotakkoord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D majeur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D mineur</button>
        </div>
        <p>Meteen aan het begin hoor je een Fis. In het slot in <strong>D majeur</strong> komt die terug. In het tweede slot zakt alleen de Fis een halve toon naar de F. De grote terts boven de D wordt een kleine terts. Het slotakkoord verandert van kleur terwijl jij dezelfde toon blijft neuriën.</p>

        <div class="article-highlight-box">
          <h3>Nu zonder hints</h3>
          <p>De fluit begint op de E. Waar wil je uitkomen? Neurie je slottoon en zoek hem op een instrument. Luister nog eens naar het eerste pianoakkoord. Klinkt het als majeur of mineur?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Tweede melodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Bekijk de toonsoort</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Ga vanaf de laatste fluittoon, de Gis, een halve toon omhoog naar de <strong>A</strong>. De piano keert terug naar het eerste akkoord. A, C en E vormen samen <strong>A mineur</strong>. Voor A majeur zou je de C moeten verhogen naar Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Neurie de A mee</button>
            </div>
          </details>
        </div>

        <h3>Probeer het met een liedje</h3>
        <p>Pauzeer vlak voor het einde van een regel van het refrein. Neurie de toon waarop jij die regel zou afsluiten. Zoek hem toets voor toets op een piano. Daar heb je geen absoluut gehoor voor nodig. Speel op die grondtoon een majeur- en een mineurdrieklank en vergelijk ze met het punt waar het refrein tot rust komt.</p>
        <p>Probeer het op een andere plek. Een melodie kan ook eindigen op de terts of de kwint. Zelfs als je alle tonen kent, kun je nog twijfelen. C majeur en natuurlijk A mineur hebben dezelfde zeven tonen. Waar wil je steeds naar terug, naar de C of naar de A?</p>
        <p>Kan het allebei? Sommige akkoorden die zich steeds herhalen laten dat in het midden. En als je in het couplet op een andere toon tot rust komt dan in het refrein, kan de toonsoort veranderd zijn.</p>
      </div>`,
    da: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvordan ville du afsluttet melodien?</h2>
        <p class="article-lead">Fløjten og klaveret stopper lige før slutningen. Nyn den tone du synes stykket kan slutte på. Snart kan du sætte navn på den.</p>

        <div class="article-highlight-box">
          <h3>Sammenlign din tone</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi uden slut</button>
          </div>
          <p>Fortsæt med at nynne og spil én tone ad gangen. Hvilken stemmer med din? En oktav højere eller lavere tæller også.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvilken tone giver ro?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fløjten stopper på E. Nynnet du videre på E? Prøv at gå en heltone ned til <strong>D</strong>. Hør hvordan spændingen i klaverstemmen løser sig op. D er <strong>grundtonen</strong> i denne toneart.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Tjek med slutningen</button>
            </div>
          </details>
        </div>

        <h3>Dur eller mol?</h3>
        <p>Nyn den samme grundtone til begge afslutninger. Fløjten lander på D begge gange. Lyt efter den højeste klavertone i den sidste akkord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ d-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-mol</button>
        </div>
        <p>Du hører Fis helt i starten. I afslutningen i <strong>d-dur</strong> kommer den tilbage. I den anden afslutningen går kun Fis en halvtone ned til F. Den store terts over D bliver en lille terts. Slutakkorden skifter farve mens du nynner den samme tone.</p>

        <div class="article-highlight-box">
          <h3>Prøv igen uden hint</h3>
          <p>Fløjten begynder på E. Hvor får du lyst til at slutte? Nyn din sluttone, og find den på et instrument. Lyt så til den første klaverakkord igen. Lyder den som dur eller mol?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Anden melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Vis tonearten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fra Gis, den sidste tone i fløjten, går du en halvtone op til <strong>A</strong>. Klaveret vender tilbage til den første akkord. A, C og E giver <strong>a-mol</strong>. For at få a-dur må du hæve C til Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nyn med på A</button>
            </div>
          </details>
        </div>

        <h3>Prøv med en sang</h3>
        <p>Sæt sangen på pause lige før slutningen af en linje i omkvædet. Nyn tonen du ville afsluttet linjen på. Find den på klaveret, tangent for tangent. Du behøver ikke absolut gehør. Spil en durtreklang og en moltreklang med denne grundtone. Sammenlign dem med stedet der omkvædet falder til ro.</p>
        <p>Prøv et andet sted i sangen. En melodi kan også slutte på tertsen eller kvinten. Selv om du kender alle toner, kan du stadig være i tvivl. c-dur og naturlig a-mol har de samme syv toner. Hvilken tone vil du stadig tilbage til, C eller A?</p>
        <p>Passer begge? Nogle akkordfølger som går i løkke, giver ikke noget klart svar. Og hvis du finder ro på en anden tone i verset end i omkvædet, kan tonearten ha skiftet.</p>
      </div>`,
    no: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hvordan ville du avsluttet melodien?</h2>
        <p class="article-lead">Fløyta og pianoet stopper like før slutten. Nynn den tonen du synes stykket kan slutte på. Snart kan du sette navn på den.</p>

        <div class="article-highlight-box">
          <h3>Sammenlign tonen din</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi uten slutt</button>
          </div>
          <p>Fortsett å nynne og spill én tone om gangen. Hvilken stemmer med din? En oktav høyere eller lavere teller også.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvilken tone gir ro?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fløyta stopper på E. Nynnet du videre på E? Prøv å gå en heltone ned til <strong>D</strong>. Hør hvordan spenningen i pianostemmen løser seg opp. D er <strong>grunntonen</strong> i denne tonearten.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Sjekk med slutten</button>
            </div>
          </details>
        </div>

        <h3>Dur eller moll?</h3>
        <p>Nynn den samme grunntonen til begge avslutningene. Fløyta lander på D begge gangene. Lytt etter den høyeste pianotonen i den siste akkorden.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D-moll</button>
        </div>
        <p>Du hører Fiss helt i starten. I avslutningen i <strong>D-dur</strong> kommer den tilbake. I den andre avslutningen går bare Fiss en halvtone ned til F. Den store tersen over D blir en liten ters. Sluttakkorden skifter farge mens du nynner den samme tonen.</p>

        <div class="article-highlight-box">
          <h3>Prøv igjen uten hint</h3>
          <p>Fløyta begynner på E. Hvor vil du lande? Nynn slutttonen din og finn den på et instrument. Lytt til den første pianoakkorden igjen. Høres den ut som dur eller moll?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Andre melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Vis tonearten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fra Giss, den siste tonen i fløyta, går du en halvtone opp til <strong>A</strong>. Pianoet vender tilbake til den første akkorden. A, C og E gir <strong>A-moll</strong>. For å få A-dur må du heve C til Ciss.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nynn med på A</button>
            </div>
          </details>
        </div>

        <h3>Prøv med en sang</h3>
        <p>Sett sangen på pause like før slutten av en linje i refrenget. Nynn tonen du ville avsluttet linjen på. Finn den på pianoet, tangent for tangent. Du trenger ikke absolutt gehør. Spill en durtreklang og en molltreklang med denne grunntonen. Sammenlign dem med stedet der refrenget faller til ro.</p>
        <p>Prøv et annet sted i sangen. En melodi kan også slutte på tersen eller kvinten. Selv om du kjenner alle tonene, kan du fortsatt være i tvil. C-dur og naturlig A-moll har de samme sju tonene. Hvilken tone vil du stadig tilbake til, C eller A?</p>
        <p>Passer begge? Noen akkordrekker som går i sløyfe, gir ikke noe klart svar. Og hvis du finner ro på en annen tone i verset enn i refrenget, kan tonearten ha skiftet.</p>
      </div>`,
    pl: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Próba słuchowa</span>
        <h2>Jak zakończysz melodię?</h2>
        <p class="article-lead">Flet i fortepian milkną tuż przed końcem. W tej ciszy zanuć dźwięk, na którym utwór mógłby się według ciebie skończyć. Za chwilę poznasz jego nazwę.</p>

        <div class="article-highlight-box">
          <h3>Porównaj swój dźwięk</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia bez zakończenia</button>
          </div>
          <p>Nuć dalej i zagraj kolejno te dźwięki. Który pasuje do twojego? Oktawa wyżej lub niżej też się liczy.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Który dźwięk daje poczucie spoczynku?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flet zatrzymuje się na E. Nadal nucisz E? Spróbuj zejść o cały ton do <strong>D</strong>. Posłuchaj, jak znika napięcie w partii fortepianu. D to <strong>pierwszy stopień</strong> tej tonacji, jej punkt odniesienia.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Sprawdź z zakończeniem</button>
            </div>
          </details>
        </div>

        <h3>Dur czy moll?</h3>
        <p>W obu zakończeniach nuć ten sam dźwięk. Flet za każdym razem dochodzi do D. Zwróć uwagę na najwyższy dźwięk fortepianu w ostatnim akordzie.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-moll</button>
        </div>
        <p>Już na początku słychać Fis. W zakończeniu w <strong>D-dur</strong> ten dźwięk powraca. W drugim zakończeniu tylko Fis obniża się o półton do F. Tercja wielka nad D staje się tercją małą. Ostatni akord zmienia barwę, a ty wciąż nucisz ten sam dźwięk.</p>

        <div class="article-highlight-box">
          <h3>Jeszcze raz bez podpowiedzi</h3>
          <p>Flet zaczyna od E. Na jakim dźwięku chcesz zakończyć melodię? Zanuć go i znajdź na instrumencie. Posłuchaj jeszcze raz pierwszego akordu fortepianu. Jest durowy czy molowy?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Druga melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Pokaż tonację</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Od ostatniego dźwięku fletu, Gis, przejdź o półton w górę do <strong>A</strong>. Fortepian wraca do pierwszego akordu. A, C i E tworzą akord <strong>a-moll</strong>. Żeby uzyskać A-dur, wystarczy podwyższyć C do Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Zanuć A z fletem</button>
            </div>
          </details>
        </div>

        <h3>Spróbuj z piosenką</h3>
        <p>Zatrzymaj nagranie tuż przed końcem jednej z fraz refrenu. Zanuć dźwięk, którym chcesz ją zakończyć. Odszukaj go na fortepianie, klawisz po klawiszu. Nie potrzebujesz słuchu absolutnego. Zbuduj na tym dźwięku trójdźwięk durowy i molowy. Porównaj oba z miejscem, w którym napięcie w refrenie ustępuje.</p>
        <p>Spróbuj w innym miejscu. Melodia może się też kończyć na tercji lub kwincie akordu tonicznego. Nawet lista wszystkich dźwięków nie zawsze wystarcza. Gamy C-dur i a-moll naturalna mają te same siedem dźwięków. Do którego ciągle chcesz wracać, do C czy do A?</p>
        <p>Pasują oba? Niektóre zapętlone ciągi akordów pozostawiają tę kwestię otwartą. Jeśli w zwrotce inny dźwięk daje poczucie spoczynku niż w refrenie, być może zmieniła się tonacja.</p>
      </div>`,
    cs: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Jak by podle tebe měla melodie skončit?</h2>
        <p class="article-lead">Flétna a klavír přestanou hrát těsně před závěrem. Zabroukej do ticha tón, na kterém by podle tebe mohla skladba skončit. Jak se jmenuje, zjistíš hned potom.</p>

        <div class="article-highlight-box">
          <h3>Tvůj tón ve srovnání</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodie bez závěru</button>
          </div>
          <p>Broukej dál a přehrávej si k tomu jednotlivé tóny. Který odpovídá tvému tónu? Když zpíváš o oktávu výš nebo níž, počítá se to také.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Který tón přináší klid?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flétna zůstane stát na E. Zní u tebe dál E? Zkus teď přistát o celý tón níž na <strong>D</strong>. Poslechni si, jak se přitom uvolní napětí v klavíru. D je tady <strong>základní tón</strong> tóniny.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ověřit se závěrem</button>
            </div>
          </details>
        </div>

        <h3>Dur, nebo moll?</h3>
        <p>Broukej si u obou závěrů stejný základní tón. Flétna přistane v obou případech na D. U posledního akordu si všímej nejvyššího tónu klavíru.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d moll</button>
        </div>
        <p>Hned na začátku slyšíš Fis. Závěr v <strong>D dur</strong> se k němu vrátí. U druhého závěru klesne jen toto Fis o půltón na F. Z velké tercie nad D se tak stane malá. Můžeš tedy změnit barvu závěrečného akordu, zatímco tvůj broukaný tón zůstává stejný.</p>

        <div class="article-highlight-box">
          <h3>Ještě jednou bez nápovědy</h3>
          <p>Flétna začíná na E. Kam chceš na konci dojít? Zabroukej svůj závěrečný tón a najdi ho na nástroji. Poslechni si ještě jednou první akord klavíru. Zní durově, nebo mollově?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Druhá melodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Odhalit tóninu</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Od posledního tónu flétny, Gis, to jde o půltón nahoru na <strong>A</strong>. Klavír se vrátí k prvnímu akordu. A, C a E dávají <strong>a moll</strong>. Pro A dur by se C muselo zvýšit na Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Broukat s A</button>
            </div>
          </details>
        </div>

        <h3>Zkus to s písní</h3>
        <p>Zastav těsně před koncem řádku refrénu. Zabroukej tón, na kterém by podle tebe měl řádek skončit. Hledej ho klávesu po klávese na klavíru. Absolutní sluch k tomu nepotřebuješ. Zahraj na tomto základním tónu durový a mollový kvintakord a oba porovnej s místem, kde se refrén uklidní.</p>
        <p>Zopakuj to na druhém místě. Melodie může skončit i na tercii nebo kvintě. A někdy tóninu neprozradí ani všechny tóny dohromady. C dur a přirozená a moll mají stejných sedm tónů. Rozhoduje, jestli tě to pořád táhne zpátky k C, nebo k A.</p>
        <p>Dává smysl obojí? Některé akordové smyčky to nechávají otevřené. A když se ve sloce usadí jiný základní tón než v refrénu, mohla se změnit tónina.</p>
      </div>`,
    tr: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Melodiyi nasıl bitirirdin?</h2>
        <p class="article-lead">Flüt ve piyano tam sona gelmeden susuyor. Sessizlikte, parçayı bitirmek istediğin sesi mırıldan. Birazdan bu sesin adını bulabilirsin.</p>

        <div class="article-highlight-box">
          <h3>Sesini karşılaştır</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Sonu eksik melodi</button>
          </div>
          <p>Mırıldanmaya devam et ve bu notaları tek tek çal. Hangisi söylediğin sesle aynı? Bir oktav yukarıdan ya da aşağıdan söylemen de olur.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Re</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hangi seste rahatlıyorsun?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flüt Mi’de duruyor. Sen de Mi’yi uzattın mı? Bir tam ses aşağı inip <strong>Re</strong> sesine ulaşmayı dene. Piyanodaki gerilimin nasıl çözüldüğünü dinle. Burada Re, parçanın <strong>tonik</strong> sesi.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Sonunu dinleyip kontrol et</button>
            </div>
          </details>
        </div>

        <h3>Majör mü, minör mü?</h3>
        <p>İki bitişte de aynı tonik sesi mırıldan. Flüt her iki seferde de Re’de bitiriyor. Son akorda piyanonun çaldığı en ince sese dikkat et.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Re majör</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Re minör</button>
        </div>
        <p>Başta duyduğun Fa♯, <strong>Re majör</strong> bitişte geri geliyor. İkinci bitişte yalnızca Fa♯ yarım ton aşağı inerek Fa oluyor. Re’nin üzerindeki büyük üçlü küçük üçlüye dönüşüyor. Sen aynı sesi mırıldanırken son akorun rengi değişiyor.</p>

        <div class="article-highlight-box">
          <h3>Şimdi ipucu olmadan dene</h3>
          <p>Flüt Mi ile başlıyor. Hangi seste bitirmek istiyorsun? O sesi mırıldan ve bir çalgıda bul. Piyanonun ilk akorunu tekrar dinle. Kulağına majör mü geliyor, minör mü?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ İkinci melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Tonu göster</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flütün son sesi Sol♯ sesinden yarım ton yukarı çıkıp <strong>La</strong> sesine ulaş. Piyano ilk akora dönüyor. La, Do ve Mi sesleri <strong>La minör</strong> akorunu oluşturuyor. La majör için Do’yu Do♯ sesine yükseltmen gerekir.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ La sesini birlikte mırıldan</button>
            </div>
          </details>
        </div>

        <h3>Bir şarkıyla dene</h3>
        <p>Nakaratta bir dize bitmeden hemen önce şarkıyı durdur. Dizeyi bitirmek istediğin sesi mırıldan. Piyanoda tuşları tek tek deneyerek bu sesi bul. Bunun için mutlak kulağa ihtiyacın yok. Bu ses üzerine bir majör, bir de minör üçlü akor kur. İkisini de nakaratta gerilimin çözüldüğü yerle karşılaştır.</p>
        <p>Şarkının başka bir yerinde de dene. Melodi tonik akorun üçlüsünde ya da beşlisinde de bitebilir. Bazen bütün notaları bilmek bile yetmez. Do majör ve doğal La minör aynı yedi sesi kullanır. Sürekli hangisine dönmek istiyorsun, Do’ya mı, La’ya mı?</p>
        <p>İkisi de uyuyor mu? Bazı akor döngüleri bu soruyu açık bırakır. Kıtada ve nakaratta farklı seslerde rahatlıyorsan parçanın tonu değişmiş olabilir.</p>
      </div>`,
    uk: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Як тобі хочеться завершити мелодію?</h2>
        <p class="article-lead">Флейта й фортепіано замовкають перед самим кінцем. У тиші наспівай звук, на якому тобі хочеться завершити твір. За мить ти дізнаєшся його назву.</p>

        <div class="article-highlight-box">
          <h3>Порівняй свій звук</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Мелодія без закінчення</button>
          </div>
          <p>Продовжуй наспівувати й зіграй ці ноти по черзі. Яка збігається з твоєю? На октаву вище чи нижче теж підходить.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ До</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ре</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Мі</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Який звук дає відчуття спокою?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Флейта зупиняється на Мі. Ти й далі співаєш Мі? Спробуй спуститися на цілий тон до <strong>Ре</strong>. Послухай, як зникає напруження в партії фортепіано. Ре тут є <strong>тонікою</strong>, головним звуком тональності.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Перевірити із закінченням</button>
            </div>
          </details>
        </div>

        <h3>Мажор чи мінор?</h3>
        <p>В обох варіантах наспівуй ту саму тоніку. Флейта щоразу завершує мелодію на Ре. Прислухайся до найвищого звука фортепіано в останньому акорді.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ре мажор</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ре мінор</button>
        </div>
        <p>На початку вже звучить Фа♯. У закінченні в <strong>Ре мажорі</strong> цей звук повертається. У другому варіанті лише Фа♯ опускається на півтон до Фа. Велика терція від Ре стає малою. Барва останнього акорду змінюється, а ти наспівуєш той самий звук.</p>

        <div class="article-highlight-box">
          <h3>Ще раз без підказок</h3>
          <p>Флейта починає з Мі. На якій ноті хочеться закінчити? Наспівай її та знайди на інструменті. Ще раз послухай перший акорд фортепіано. Він мажорний чи мінорний?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Друга мелодія</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Показати тональність</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Від останньої ноти флейти Соль♯ піднімися на півтон до <strong>Ля</strong>. Фортепіано повертається до першого акорду. Ля, До й Мі утворюють тризвук <strong>Ля мінор</strong>. Щоб отримати Ля мажор, треба підвищити До до До♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Наспівуй Ля разом із флейтою</button>
            </div>
          </details>
        </div>

        <h3>Спробуй на прикладі пісні</h3>
        <p>Зупини запис перед кінцем одного з рядків приспіву. Наспівай звук, яким хочеш завершити рядок. Знайди його на фортепіано, перебираючи клавішу за клавішею. Абсолютний слух для цього не потрібен. Побудуй від цього звука мажорний і мінорний тризвуки. Порівняй їх із тим місцем приспіву, де спадає напруження.</p>
        <p>Спробуй в іншому місці. Мелодія може закінчитися й на терції або квінті тонічного тризвуку. Навіть усі ноти разом не завжди дають відповідь. До мажор і натуральний Ля мінор мають ті самі сім звуків. До якого з них постійно хочеться повертатися, до До чи до Ля?</p>
        <p>Підходять обидва? Деякі послідовності акордів, що повторюються по колу, залишають це питання відкритим. А якщо в куплеті відчуття спокою дає інший звук, ніж у приспіві, можливо, змінилася тональність.</p>
      </div>`,
    ur: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>آپ دھن کیسے ختم کریں گے؟</h2>
        <p class="article-lead">بانسری اور پیانو اختتام سے ذرا پہلے رک جاتے ہیں۔ اس خاموشی میں وہ سُر گنگنائیں جس پر آپ دھن ختم کرنا چاہیں گے۔ تھوڑی دیر میں آپ اس کا نام بھی جان لیں گے۔</p>

        <div class="article-highlight-box">
          <h3>اپنے سُر سے ملائیں</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ آخری سُر کے بغیر دھن</button>
          </div>
          <p>گنگناتے رہیں اور یہ سُر ایک ایک کر کے بجائیں۔ کون سا سُر آپ کے سُر سے ملتا ہے؟ اگر آپ ایک آکٹیو اوپر یا نیچے گا رہے ہیں تو بھی ٹھیک ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ ⁦C⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ ⁦D⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ ⁦E⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>کس سُر پر ٹھہراؤ محسوس ہوتا ہے؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>بانسری ⁦E⁩ پر رک جاتی ہے۔ کیا آپ بھی ⁦E⁩ گنگناتے رہے؟ اب ایک پورا سُر نیچے آ کر <strong>⁦D⁩</strong> پر ٹھہرنے کی کوشش کریں۔ سنیں کہ پیانو کی آواز میں تناؤ کیسے ختم ہوتا ہے۔ یہاں ⁦D⁩ اس کلید کا <strong>بنیادی سُر</strong> ہے جسے ٹانک کہتے ہیں۔</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ اختتام سن کر جانچیں</button>
            </div>
          </details>
        </div>

        <h3>میجر یا مائنر؟</h3>
        <p>دونوں اختتام کے ساتھ ایک ہی بنیادی سُر گنگنائیں۔ بانسری دونوں بار ⁦D⁩ پر آ کر رکتی ہے۔ آخری کورڈ میں پیانو کے سب سے اونچے سُر پر دھیان دیں۔</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ ⁦D⁩ میجر</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ ⁦D⁩ مائنر</button>
        </div>
        <p>شروع ہی میں آپ کو ⁦F♯⁩ سنائی دیتا ہے۔ <strong>⁦D⁩ میجر</strong> پر اختتام میں یہی سُر واپس آتا ہے۔ دوسرے اختتام میں صرف ⁦F♯⁩ ایک سیمی ٹون نیچے آ کر ⁦F⁩ بن جاتا ہے۔ یوں ⁦D⁩ سے اوپر کا میجر تھرڈ مائنر تھرڈ بن جاتا ہے۔ آخری کورڈ کا رنگ بدل جاتا ہے جبکہ آپ وہی سُر گنگناتے رہتے ہیں۔</p>

        <div class="article-highlight-box">
          <h3>اب بغیر اشارے کے آزمائیں</h3>
          <p>بانسری ⁦E⁩ سے شروع ہوتی ہے۔ آپ کس سُر پر رکنا چاہیں گے؟ وہ سُر گنگنائیں اور کسی ساز پر تلاش کریں۔ پیانو کا پہلا کورڈ دوبارہ سنیں۔ یہ میجر لگتا ہے یا مائنر؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ دوسری دھن</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>کلید دیکھیں</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>بانسری کے آخری سُر ⁦G♯⁩ سے ایک سیمی ٹون اوپر <strong>⁦A⁩</strong> پر جائیں۔ پیانو پہلے کورڈ پر واپس آتا ہے۔ ⁦A⁩، ⁦C⁩ اور ⁦E⁩ مل کر <strong>⁦A⁩ مائنر</strong> بناتے ہیں۔ ⁦A⁩ میجر کے لیے ⁦C⁩ کو بڑھا کر ⁦C♯⁩ کرنا ہو گا۔</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ ساتھ ساتھ ⁦A⁩ گنگنائیں</button>
            </div>
          </details>
        </div>

        <h3>کسی گانے پر آزمائیں</h3>
        <p>کورس کی کسی سطر کے اختتام سے ذرا پہلے گانا روک دیں۔ وہ سُر گنگنائیں جس پر آپ سطر ختم کرنا چاہیں گے۔ پیانو کی ایک ایک کنجی بجا کر وہ سُر تلاش کریں۔ اس کے لیے مطلق سماعت کی ضرورت نہیں۔ اسی بنیادی سُر پر ایک میجر اور ایک مائنر ٹرائڈ بجائیں۔ دونوں کا الگ الگ موازنہ اس جگہ سے کریں جہاں کورس کی دھن میں ٹھہراؤ آتا ہے۔</p>
        <p>گانے میں کسی اور جگہ بھی آزمائیں۔ دھن تیسرے یا پانچویں درجے پر بھی ختم ہو سکتی ہے۔ کبھی سب سُر معلوم ہوں تب بھی فیصلہ مشکل ہوتا ہے۔ ⁦C⁩ میجر اور ⁦A⁩ نیچرل مائنر کے ساتوں سُر ایک ہی ہیں۔ آپ بار بار کس سُر پر لوٹنا چاہتے ہیں، ⁦C⁩ یا ⁦A⁩؟</p>
        <p>کیا دونوں ٹھیک لگتے ہیں؟ کورڈز کی کچھ ترتیبیں بار بار دہرائی جائیں تو بھی جواب واضح نہیں ہوتا۔ اگر انترے اور کورس میں الگ الگ سُروں پر ٹھہراؤ محسوس ہو تو ممکن ہے کہ کلید بدل گئی ہو۔</p>
      </div>`,
    ar: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>كيف تنهي اللحن؟</h2>
        <p class="article-lead">يتوقف الفلوت والبيانو قبل النهاية بقليل. دندن في الصمت النغمة التي تحب أن تنتهي بها المقطوعة. ستعرف اسمها بعد قليل.</p>

        <div class="article-highlight-box">
          <h3>قارن نغمتك</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ اللحن من دون خاتمة</button>
          </div>
          <p>واصل الدندنة واعزف هذه النغمات واحدة تلو الأخرى. أيّها يطابق نغمتك؟ لا بأس إن كنت تغنّي أعلى أو أخفض بأوكتاف.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ ⁦C⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ ⁦D⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ ⁦E⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>عند أي نغمة تشعر بالاستقرار؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>يتوقف الفلوت عند ⁦E⁩. هل واصلت دندنة ⁦E⁩؟ جرّب أن تهبط بُعدًا كاملًا إلى <strong>⁦D⁩</strong>. استمع كيف يزول التوتر في عزف البيانو. هنا تكون ⁦D⁩ هي <strong>درجة القرار</strong> التي يدور حولها اللحن.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ تحقّق بسماع الخاتمة</button>
            </div>
          </details>
        </div>

        <h3>سلّم كبير أم صغير؟</h3>
        <p>دندن درجة القرار نفسها مع الخاتمتين. يصل الفلوت إلى ⁦D⁩ في المرتين. ركّز على أحدّ نغمة يعزفها البيانو في التآلف الأخير.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ ⁦D⁩ الكبير</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ ⁦D⁩ الصغير</button>
        </div>
        <p>تسمع ⁦F♯⁩ منذ البداية وتعود هذه النغمة في خاتمة <strong>⁦D⁩ الكبير</strong>. في الخاتمة الثانية تهبط ⁦F♯⁩ وحدها نصف بُعد لتصبح ⁦F⁩. هكذا تتحول الثالثة الكبيرة فوق ⁦D⁩ إلى ثالثة صغيرة. يتغيّر لون التآلف الأخير وأنت تدندن النغمة نفسها.</p>

        <div class="article-highlight-box">
          <h3>جرّب مرة أخرى من دون تلميحات</h3>
          <p>يبدأ الفلوت بنغمة ⁦E⁩. إلى أي نغمة تريد أن تصل؟ دندن نغمة الختام وابحث عنها على آلة موسيقية. استمع مجددًا إلى أول تآلف يعزفه البيانو. هل يبدو لك كبيرًا أم صغيرًا؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ اللحن الثاني</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>اكشف المقام</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>من آخر نغمة سمعتها على الفلوت، وهي ⁦G♯⁩، اصعد نصف بُعد إلى <strong>⁦A⁩</strong>. يعود البيانو إلى التآلف الأول. تكوّن النغمات ⁦A⁩ و⁦C⁩ و⁦E⁩ تآلف <strong>⁦A⁩ الصغير</strong>. للحصول على تآلف ⁦A⁩ الكبير ارفع ⁦C⁩ إلى ⁦C♯⁩.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ دندن نغمة ⁦A⁩ مع الفلوت</button>
            </div>
          </details>
        </div>

        <h3>جرّب مع أغنية</h3>
        <p>أوقف الأغنية قبل نهاية إحدى جمل اللازمة بقليل. دندن النغمة التي تودّ أن تختم بها الجملة. ابحث عنها على البيانو مفتاحًا تلو الآخر. لا تحتاج إلى سمع مطلق لهذا. اعزف على هذه النغمة تآلفًا ثلاثيًا كبيرًا وآخر صغيرًا وقارن كلًّا منهما بالموضع الذي يستقر فيه لحن اللازمة.</p>
        <p>جرّب في موضع آخر. قد ينتهي اللحن على الدرجة الثالثة أو الخامسة أيضًا. حتى لو عرفت جميع النغمات فقد يبقى لديك بعض الشك. يشترك سلّم ⁦C⁩ الكبير وسلّم ⁦A⁩ الصغير الطبيعي في النغمات السبع نفسها. إلى أيّهما تميل إلى العودة كل مرة، ⁦C⁩ أم ⁦A⁩؟</p>
        <p>هل يبدو الخياران ممكنين؟ بعض تتابعات التآلفات المتكرّرة تترك السؤال مفتوحًا. وإذا شعرت بالاستقرار عند نغمة مختلفة في المقطع عمّا في اللازمة، فربما تغيّر المقام.</p>
      </div>`,
    sv: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lyssningsövning</span>
        <h2>Hur skulle du avsluta melodin?</h2>
        <p class="article-lead">Flöjten och pianot tystnar strax före slutet. Nynna den ton som du vill att stycket ska sluta på. Snart kan du sätta namn på den.</p>

        <div class="article-highlight-box">
          <h3>Jämför din ton</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi utan slut</button>
          </div>
          <p>Fortsätt nynna och spela en ton i taget. Vilken stämmer med din? En oktav högre eller lägre går lika bra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>På vilken ton hittar du vila?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flöjten stannar på E. Fortsatte du nynna på E? Prova att gå ner en helton till <strong>D</strong>. Hör hur spänningen i pianostämman släpper. D är <strong>grundtonen</strong> i den här tonarten.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Kontrollera med slutet</button>
            </div>
          </details>
        </div>

        <h3>Dur eller moll?</h3>
        <p>Nynna samma grundton till båda sluten. Flöjten landar på D båda gångerna. Lyssna efter den högsta pianotonen i sista ackordet.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D-moll</button>
        </div>
        <p>Du hör ett Fiss redan i början. I slutet i <strong>D-dur</strong> kommer det tillbaka. I det andra slutet är det bara Fiss som sänks en halvton till F. Den stora tersen över D blir en liten ters. Slutackordet skiftar färg medan du nynnar samma ton.</p>

        <div class="article-highlight-box">
          <h3>Försök igen utan ledtrådar</h3>
          <p>Flöjten börjar på E. Var vill du landa? Nynna din slutton och leta upp den på ett instrument. Lyssna på det första pianoackordet igen. Låter det som dur eller moll?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Andra melodin</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Visa tonarten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Från flöjtens sista ton Giss går du upp en halvton till <strong>A</strong>. Pianot återvänder till första ackordet. A, C och E bildar <strong>A-moll</strong>. För att få A-dur behöver du höja C till Ciss.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nynna med på A</button>
            </div>
          </details>
        </div>

        <h3>Prova med en låt</h3>
        <p>Pausa strax innan en rad i refrängen tar slut. Nynna den ton du skulle avsluta raden på. Leta upp den på pianot, tangent för tangent. Du behöver inget absolut gehör. Spela en durtreklang och en molltreklang med den grundtonen och jämför dem med stället där refrängen kommer till ro.</p>
        <p>Prova på ett annat ställe i låten. En melodi kan också sluta på tersen eller kvinten. Till och med om du känner till alla toner kan du vara osäker. C-dur och naturlig A-moll har samma sju toner. Vilken vill du hela tiden tillbaka till, C eller A?</p>
        <p>Fungerar båda? Vissa ackordföljder som går runt ger inget entydigt svar. Och om melodin vilar på en annan ton i versen än i refrängen kan tonarten ha ändrats.</p>
      </div>`,
    el: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Δοκιμή ακρόασης</span>
        <h2>Πώς θα τελείωνες τη μελωδία;</h2>
        <p class="article-lead">Το φλάουτο και το πιάνο σταματούν λίγο πριν από το τέλος. Μέσα στη σιωπή σιγοτραγούδησε τη νότα στην οποία θα ήθελες να τελειώσει το κομμάτι. Σε λίγο θα βρεις το όνομά της.</p>

        <div class="article-highlight-box">
          <h3>Σύγκρινε τη νότα σου</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Μελωδία χωρίς τέλος</button>
          </div>
          <p>Συνέχισε να σιγοτραγουδάς και παίξε τις νότες μία μία. Ποια ταιριάζει με τη δική σου; Μια οκτάβα πάνω ή κάτω μετράει κι αυτή.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ντο</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ρε</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Μι</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Ποια νότα δίνει αίσθηση ηρεμίας;</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Το φλάουτο σταματά στο Μι. Συνέχισες να τραγουδάς το Μι; Δοκίμασε να κατέβεις έναν ολόκληρο τόνο μέχρι το <strong>Ρε</strong>. Άκου πώς λύνεται η ένταση στο πιάνο. Εδώ το Ρε είναι η <strong>τονική</strong>, το κέντρο της τονικότητας.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Άκου το τέλος για έλεγχο</button>
            </div>
          </details>
        </div>

        <h3>Μείζονα ή ελάσσονα;</h3>
        <p>Σιγοτραγούδησε την ίδια τονική και στις δύο καταλήξεις. Το φλάουτο καταλήγει και τις δύο φορές στο Ρε. Πρόσεξε την ψηλότερη νότα του πιάνου στην τελευταία συγχορδία.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ρε μείζονα</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ρε ελάσσονα</button>
        </div>
        <p>Το Φα♯ που ακούς στην αρχή επιστρέφει στην κατάληξη σε <strong>Ρε μείζονα</strong>. Στη δεύτερη κατάληξη μόνο το Φα♯ κατεβαίνει ένα ημιτόνιο και γίνεται Φα. Η μεγάλη τρίτη πάνω από το Ρε γίνεται μικρή. Η τελευταία συγχορδία αλλάζει χρώμα ενώ εσύ τραγουδάς την ίδια νότα.</p>

        <div class="article-highlight-box">
          <h3>Πάλι από την αρχή χωρίς βοήθεια</h3>
          <p>Το φλάουτο αρχίζει από το Μι. Πού θέλεις να καταλήξεις; Σιγοτραγούδησε την τελευταία νότα και βρες τη σε ένα όργανο. Άκου ξανά την πρώτη συγχορδία του πιάνου. Σου ακούγεται μείζονα ή ελάσσονα;</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Δεύτερη μελωδία</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Δες την τονικότητα</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Από το Σολ♯, την τελευταία νότα του φλάουτου, ανέβα ένα ημιτόνιο στο <strong>Λα</strong>. Το πιάνο επιστρέφει στην πρώτη συγχορδία. Το Λα, το Ντο και το Μι σχηματίζουν τη συγχορδία της <strong>Λα ελάσσονας</strong>. Για τη Λα μείζονα θα έπρεπε να ανεβάσεις το Ντο σε Ντο♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Σιγοτραγούδησε το Λα</button>
            </div>
          </details>
        </div>

        <h3>Δοκίμασέ το με ένα τραγούδι</h3>
        <p>Πάτησε παύση λίγο πριν τελειώσει ένας στίχος του ρεφρέν. Σιγοτραγούδησε τη νότα με την οποία θα έκλεινες τον στίχο. Ψάξε τη στο πιάνο πλήκτρο πλήκτρο. Δεν χρειάζεται να έχεις απόλυτη ακοή. Παίξε πάνω σε αυτή τη νότα μια μείζονα και μια ελάσσονα τρίφωνη συγχορδία. Σύγκρινέ τες με το σημείο όπου ηρεμεί το ρεφρέν.</p>
        <p>Δοκίμασε και σε άλλο σημείο. Μια μελωδία μπορεί να τελειώνει και στην τρίτη ή την πέμπτη της τονικής συγχορδίας. Ακόμη κι αν ξέρεις όλες τις νότες, μπορεί να έχεις αμφιβολίες. Η Ντο μείζονα και η φυσική Λα ελάσσονα έχουν τις ίδιες επτά νότες. Σε ποια θέλεις να επιστρέφεις κάθε φορά, στο Ντο ή στο Λα;</p>
        <p>Ταιριάζουν και οι δύο; Κάποιες ακολουθίες συγχορδιών που επαναλαμβάνονται αφήνουν το ερώτημα ανοιχτό. Αν στο κουπλέ βρίσκεις ηρεμία σε άλλη νότα από ό,τι στο ρεφρέν, ίσως έχει αλλάξει η τονικότητα.</p>
      </div>`,
    fi: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Miten sinä päättäisit melodian?</h2>
        <p class="article-lead">Huilu ja piano pysähtyvät juuri ennen loppua. Hyräile sävel, johon melodia mielestäsi kauniisti päättyisi. Kohta voit antaa sille nimen.</p>

        <div class="article-highlight-box">
          <h3>Etsi sävelesi</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia ilman loppua</button>
          </div>
          <p>Hyräile edelleen ja soita nämä sävelet yksitellen. Mikä niistä on sama kuin omasi? Oktaavia korkeampi tai matalampikin käy.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Mikä sävel tuntuu kodilta?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Huilu pysähtyy E:hen. Jäitkö hyräilemään tätä E:tä? Laskeudu kokeeksi kokosävelaskel <strong>D:hen</strong>. Kuuntele, miten pianon jännite purkautuu, kun saavut perille. D on tämän sävellajin <strong>toonika</strong> eli kotisävel.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Tarkista loppu</button>
            </div>
          </details>
        </div>

        <h3>Duuri vai molli?</h3>
        <p>Hyräile samaa kotisäveltä molempien loppujen päällä. Huilu päätyy kummallakin kerralla D:hen. Kuuntele loppusoinnun korkeinta pianosäveltä.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-duuri</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-molli</button>
        </div>
        <p>Fis soi heti alussa. <strong>D-duuriloppu</strong> tuo sen takaisin. Toisessa lopussa vain tämä Fis laskee puolisävelaskelen F:ään. D:n yläpuolella olevasta suuresta terssistä tulee pieni terssi. Loppusoinnun väri muuttuu, mutta hyräilemäsi sävel pysyy samana.</p>

        <div class="article-highlight-box">
          <h3>Kokeile uudelleen ilman vihjeitä</h3>
          <p>Huilu alkaa E:stä. Mihin haluaisit lopuksi päätyä? Hyräile loppusäveltäsi ja etsi se soittimelta. Kuuntele uudelleen pianon ensimmäinen sointu. Kuulostaako se duurilta vai mollilta?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Toinen melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Paljasta sävellaji</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Nouse Gis:stä, viimeisestä huilulla kuulemastasi sävelestä, puolisävelaskel <strong>A:han</strong>. Piano palaa alkusointuunsa. A, C ja E muodostavat <strong>a-mollin</strong>. A-duuria varten nostaisit C:n Cis:iin.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Hyräile mukana A:ta</button>
            </div>
          </details>
        </div>

        <h3>Kokeile kappaleella</h3>
        <p>Pysäytä kertosäe juuri ennen säkeen loppua. Hyräile sävel, johon päättäisit säkeen. Etsi se pianolta kosketin kerrallaan. Absoluuttista sävelkorvaa et tarvitse. Rakenna tälle sävelelle duuri- ja mollikolmisointu ja vertaa kumpaakin kohtaan, jossa kertosäe tulee lepoon.</p>
        <p>Kokeile toista kohtaa kappaleessa. Melodia voi päättyä myös terssiin tai kvinttiin. Edes luettelo kaikista sävelistä ei aina ratkaise asiaa. C-duurissa ja luonnollisessa a-mollissa on samat seitsemän säveltä. Ratkaisevaa on, haluatko palata yhä uudelleen C:hen vai A:han.</p>
        <p>Tuntuvatko molemmat mahdollisilta? Jotkin sointukierrot jättävät kysymyksen avoimeksi. Ja jos säkeistössä ja kertosäkeessä eri sävel tuntuu kodilta, sävellaji on ehkä vaihtunut.</p>
      </div>`,
    pt: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Como você terminaria a melodia?</h2>
        <p class="article-lead">A flauta e o piano param logo antes do fim. Murmure a nota que daria à melodia um final satisfatório. O nome dela, você descobre já já.</p>

        <div class="article-highlight-box">
          <h3>Encontre a sua nota</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia sem o final</button>
          </div>
          <p>Continue murmurando e toque estas notas uma por uma. Qual é igual à sua? Uma oitava acima ou abaixo também vale.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Dó</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ré</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Qual nota parece a casa?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>A flauta para em Mi. Você continuou murmurando esse Mi? Experimente descer um tom até <strong>Ré</strong>. Ouça como a tensão do piano se desfaz quando você chega. Ré é a <strong>tônica</strong>, a nota de casa desta tonalidade.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Conferir o final</button>
            </div>
          </details>
        </div>

        <h3>Maior ou menor?</h3>
        <p>Murmure a mesma nota de casa sobre os dois finais. Nas duas vezes, a flauta pousa em Ré. Preste atenção na nota mais aguda do piano no acorde final.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ré maior</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ré menor</button>
        </div>
        <p>Você ouve o Fá♯ logo no começo. O final em <strong>Ré maior</strong> o traz de volta. No segundo final, só esse Fá♯ desce um semitom, até Fá. A terça maior acima de Ré vira uma terça menor. A cor do acorde final muda, e a nota que você murmura continua a mesma.</p>

        <div class="article-highlight-box">
          <h3>Mais uma vez, sem ajuda</h3>
          <p>A flauta começa em Mi. Onde você quer pousar no final? Murmure sua nota final e encontre-a em um instrumento. Ouça de novo o primeiro acorde do piano. Ele soa maior ou menor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Segunda melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Revelar a tonalidade</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Do Sol♯, a última nota da flauta, suba um semitom até <strong>Lá</strong>. O piano volta ao acorde inicial. Lá, Dó e Mi formam <strong>Lá menor</strong>. Para Lá maior, o Dó subiria para Dó♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Murmurar junto em Lá</button>
            </div>
          </details>
        </div>

        <h3>Experimente com uma música</h3>
        <p>Pause logo antes do fim de um verso do refrão. Murmure a nota com que você terminaria o verso. Procure-a no piano, tecla por tecla. Você não precisa de ouvido absoluto para isso. Monte sobre essa nota uma tríade maior e uma menor e compare cada uma com o ponto em que o refrão repousa.</p>
        <p>Teste um segundo ponto da música. Uma melodia também pode terminar na terça ou na quinta. Nem uma lista de todas as notas resolve sempre a dúvida: Dó maior e Lá menor natural têm as mesmas sete notas. O que conta é se você quer sempre voltar para Dó ou para Lá.</p>
        <p>As duas parecem possíveis? Alguns loops de acordes deixam a questão em aberto. E, se a nota de casa parece outra na estrofe e no refrão, talvez a tonalidade tenha mudado.</p>
      </div>`,
    ja: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>この旋律、どう終わらせる？</h2>
        <p class="article-lead">フルートとピアノは、終わりの直前で止まります。気持ちよく終わる音を、ハミングしてみましょう。音の名前は、このあとでわかります。</p>

        <div class="article-highlight-box">
          <h3>自分の音と合わせる</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ 終わりのない旋律</button>
          </div>
          <p>ハミングを続けながら、この音を1つずつ鳴らしましょう。自分の音と同じなのは、どれですか？ 1オクターブ高くても低くてもかまいません。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>どの音が「家」に感じる？</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>フルートはEで止まります。そのEをハミングし続けていましたか？ 全音1つ下がって、<strong>D</strong>にしてみましょう。着いた瞬間、ピアノの緊張がほどけるのを聴いてください。Dは<strong>主音</strong>、この調の「家」の音です。</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ 終わりを確かめる</button>
            </div>
          </details>
        </div>

        <h3>メジャーかマイナーか</h3>
        <p>2つの終わり方で、同じ「家」の音をハミングしましょう。フルートは、どちらもDに着きます。最後のコードの、いちばん高いピアノの音に注目してください。</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ ニ長調</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ ニ短調</button>
        </div>
        <p>F♯は、始まりにもう聞こえます。<strong>ニ長調</strong>の終わりでは、それが戻ってきます。2つ目の終わりでは、このF♯だけが半音下がってFになります。Dの上の長3度が、短3度に変わるのです。最後のコードの色は変わりますが、ハミングしている音は同じです。</p>

        <div class="article-highlight-box">
          <h3>今度は手がかりなしで</h3>
          <p>フルートはEから始まります。最後はどこに着きたいですか？ 終わりの音をハミングして、楽器で探しましょう。最初のピアノのコードを、もう一度聴きます。メジャーですか、マイナーですか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ 2つ目の旋律</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>調の答えを見る</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>フルートの最後の音G♯から、半音上がって<strong>A</strong>へ。ピアノは最初のコードに戻ります。A、C、Eは<strong>イ短調</strong>です。イ長調なら、CがC♯になります。</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Aでいっしょにハミング</button>
            </div>
          </details>
        </div>

        <h3>曲で試してみる</h3>
        <p>サビの1行が終わる直前で止めます。その行を終わらせたい音をハミングして、ピアノで1つずつ鍵盤を試して見つけましょう。絶対音感はいりません。その音の上にメジャーとマイナーの三和音を作り、サビが落ち着くところと、それぞれ比べてみましょう。</p>
        <p>曲の別の場所でも試しましょう。メロディは、第3音や第5音で終わることもあります。使われている音をすべて並べても、まだ決められないことがあります。ハ長調とイ短調（自然短音階）は、同じ7つの音だからです。大切なのは、何度も帰りたくなるのがCかAかです。</p>
        <p>どちらもありそう？ コードのループには、答えを開いたままにするものもあります。Aメロとサビで「家」に感じる音が違うなら、転調しているのかもしれません。</p>
      </div>`,
    ko: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>이 멜로디를 어떻게 끝내고 싶나요?</h2>
        <p class="article-lead">플루트와 피아노가 끝나기 직전에 멈춰요. 고요 속에서, 곡이 끝날 것 같은 음을 흥얼거려 보세요. 음이름은 바로 알아낼 수 있어요.</p>

        <div class="article-highlight-box">
          <h3>내 음과 견주기</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ 끝이 없는 멜로디</button>
          </div>
          <p>계속 흥얼거리면서 음을 하나씩 재생하세요. 어느 음이 내 음과 맞나요? 한 옥타브 높거나 낮게 불러도 괜찮아요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>어느 음에서 편안해지나요?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>플루트는 E에서 멈춰요. 그 E를 계속 흥얼거렸나요? 이번에는 온음 아래의 <strong>D</strong>에 내려앉아 보세요. 그때 피아노의 긴장이 어떻게 풀리는지 들어 보세요. 여기서는 D가 이 조의 <strong>으뜸음</strong>이에요.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ 끝까지 들으며 확인</button>
            </div>
          </details>
        </div>

        <h3>장조일까요, 단조일까요?</h3>
        <p>두 가지 끝에서 같은 으뜸음을 함께 흥얼거리세요. 플루트는 두 번 다 D에 내려앉아요. 마지막 화음에서 피아노의 가장 높은 음에 귀 기울여 보세요.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ 라장조 (D)</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ 라단조 (Dm)</button>
        </div>
        <p>처음부터 F♯이 들려요. <strong>라장조</strong>의 끝은 이 음을 다시 가져와요. 두 번째 끝에서는 이 F♯만 반음 내려가 F가 돼요. 그래서 D 위의 장3도가 단3도로 바뀌어요. 흥얼거리는 음은 그대로인데 마지막 화음의 색만 바뀌는 거예요.</p>

        <div class="article-highlight-box">
          <h3>이번에는 힌트 없이</h3>
          <p>플루트가 E에서 시작해요. 마지막에 어디에 닿고 싶나요? 끝낼 음을 흥얼거리고 악기에서 찾아보세요. 첫 피아노 화음을 한 번 더 들어 보세요. 장화음처럼 들리나요, 단화음처럼 들리나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ 두 번째 멜로디</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>조성 확인하기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>플루트의 마지막 음 G♯에서 반음 위 <strong>A</strong>로 가요. 피아노는 첫 화음으로 돌아와요. A, C, E가 모이면 <strong>가단조</strong>예요. 가장조가 되려면 C를 C♯으로 올려야 해요.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ A로 함께 흥얼거리기</button>
            </div>
          </details>
        </div>

        <h3>노래로 해 보세요</h3>
        <p>후렴 한 줄이 끝나기 직전에 멈추세요. 그 줄을 끝내고 싶은 음을 흥얼거리세요. 피아노에서 건반을 하나씩 눌러 그 음을 찾으세요. 절대음감은 필요 없어요. 그 으뜸음 위에 장3화음과 단3화음을 쳐 보고, 후렴이 편안해지는 곳과 견주어 보세요.</p>
        <p>다른 곳에서도 되풀이해 보세요. 멜로디는 3음이나 5음에서 끝나기도 해요. 게다가 모든 음을 다 모아도 조성을 알 수 없을 때가 있어요. 다장조와 자연단음계의 가단조는 똑같은 일곱 음을 써요. 중요한 것은 자꾸 C(도)로 돌아가고 싶은지, A(라)로 돌아가고 싶은지예요.</p>
        <p>둘 다 그럴듯한가요? 어떤 코드 루프는 일부러 열어 둬요. 그리고 벌스와 후렴에서 다른 으뜸음이 자리 잡는다면 조가 바뀐 것일 수 있어요.</p>
      </div>`,
    hu: `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Te hogyan fejeznéd be a dallamot?</h2>
        <p class="article-lead">A fuvola és a zongora kevéssel a befejezés előtt elhallgat. Dúdold bele a csendbe azt a hangot, amelyen szerinted véget érhetne a darab. Hogy mi a neve, rögtön kiderítheted.</p>

        <div class="article-highlight-box">
          <h3>A te hangod összehasonlításban</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Dallam befejezés nélkül</button>
          </div>
          <p>Dúdolj tovább, és játszd hozzá egyenként a hangokat. Melyik találja el a tiédet? Ha egy oktávval magasabban vagy mélyebben énekelsz, az is jó.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Melyik hang hoz nyugalmat?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>A fuvola az E-n áll meg. Tovább dúdoltad az E-t? Próbálj most egy egészhanggal mélyebben, a <strong>D</strong>-n megérkezni. Figyeld meg, hogyan oldódik közben a zongora feszültsége. Itt a D a hangnem <strong>alaphangja</strong>.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ellenőrzés befejezéssel</button>
            </div>
          </details>
        </div>

        <h3>Dúr vagy moll?</h3>
        <p>Dúdold mindkét befejezésnél ugyanazt az alaphangot. A fuvola mindkétszer a D-re érkezik. Az utolsó akkordnál figyelj a zongora legmagasabb hangjára.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dúr</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-moll</button>
        </div>
        <p>Már az elején hallasz egy Fiszt. A <strong>D-dúr</strong> befejezés ezt veszi elő újra. A második befejezésnél csak ez a Fisz csúszik egy félhanggal lejjebb, az F-re. Így lesz a D fölötti nagy tercből kis terc. Ezzel megváltoztathatod a záróakkord színét, miközben a dúdolt hangod ugyanaz marad.</p>

        <div class="article-highlight-box">
          <h3>Még egyszer, segítség nélkül</h3>
          <p>A fuvola az E-n kezd. Hová szeretnél a végén megérkezni? Dúdold el a záróhangodat, és keresd meg egy hangszeren. Figyelj még egyszer az első zongoraakkordra. Dúrnak vagy mollnak hangzik?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Második dallam</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>A hangnem felfedése</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Az utolsó fuvolahangtól, a Gisztől egy félhanggal feljebb jutunk az <strong>A</strong>-ra. A zongora visszatér az első akkordhoz. Az A, a C és az E együtt <strong>a-moll</strong>. Az A-dúrhoz a C-t Ciszre kellene emelned.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Dúdold vele az A-t</button>
            </div>
          </details>
        </div>

        <h3>Próbáld ki egy dallal</h3>
        <p>Állj meg kevéssel egy refrénsor vége előtt. Dúdold azt a hangot, amelyen befejeznéd a sort. Keresd meg billentyűről billentyűre egy zongorán. Ehhez nem kell abszolút hallás. Játssz erre az alaphangra egy dúr és egy moll hármashangzatot, és hasonlítsd össze mindkettőt azzal a hellyel, ahol a refrén megnyugszik.</p>
        <p>Ismételd meg ezt egy másik helyen is. Egy dallam a tercen vagy a kvinten is végződhet. És néha még az összes hang együtt sem árulja el a hangnemet. A C-dúr és a természetes a-moll ugyanazon a hét hangon osztozik. Az a döntő, hogy újra meg újra a C-hez vagy az A-hoz vágysz-e vissza.</p>
        <p>Mindkettő lehetséges marad? Néhány akkordkör ezt nyitva hagyja. Ha pedig a versszakban más alaphang szilárdul meg, mint a refrénben, akkor lehet, hogy hangnemet váltott a dal.</p>
      </div>`
  }))
});
