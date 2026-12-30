// Lauscher • Wissen – articles/15-review-mistakes
"use strict";

registerArticle({
  id: "art-review-mistakes",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>",
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum kommen meine Fehler wieder?",
    "en": "Why Do My Mistakes Keep Coming Back?",
    "fr": "Pourquoi mes erreurs reviennent-elles ?",
    "es": "¿Por qué vuelven mis errores?",
    "it": "Perché i miei errori ritornano?",
    "nl": "Waarom komen mijn fouten steeds terug?",
    "da": "Hvorfor dukker fejlerne mine op igen?",
    "no": "Hvorfor dukker feilene mine opp igjen?",
    "pl": "Dlaczego moje błędy wracają?",
    "cs": "Proč se moje chyby vracejí?",
    "tr": "Hatalarım neden geri geliyor?",
    "uk": "Чому мої помилки повертаються?",
    "ur": "میری غلطیاں بار بار کیوں آتی ہیں؟",
    "ar": "لماذا تعود أخطائي؟",
    sv: "Varför kommer mina fel tillbaka?",
    el: "Γιατί επιστρέφουν τα λάθη μου;",
    fi: "Miksi virheeni palaavat?",
    pt: "Por que meus erros voltam?",
    ja: "同じ間違いが、なぜ戻ってくる？",
    ko: "틀린 문제가 왜 다시 나올까요?",
    hu: "Miért térnek vissza a hibáim?"
  }),
  subtitle: text({
    "de": "Wie Lauscher Verwechslungen gezielt wiederholt – und warum verteiltes Üben so gut wirkt",
    "en": "How Lauscher brings back what you mix up – and why spaced practice works so well",
    "fr": "Comment Lauscher fait revenir ce que tu confonds – et pourquoi la répétition espacée est si efficace",
    "es": "Cómo Lauscher repite lo que confundes – y por qué la práctica espaciada funciona tan bien",
    "it": "Come Lauscher ripropone ciò che confondi – e perché la ripetizione distanziata funziona così bene",
    "nl": "Hoe Lauscher terugbrengt wat je door elkaar haalt – en waarom gespreid oefenen zo goed werkt",
    "da": "Hvordan Lauscher repeterer forvekslinger målrettet – og hvorfor fordelt øvning virker så godt",
    "no": "Hvordan Lauscher repeterer forvekslinger målrettet – og hvorfor fordelt øving virker så godt",
    "pl": "Jak Lauscher powtarza to, co mylisz – i dlaczego rozłożona w czasie nauka działa tak dobrze",
    "cs": "Jak Lauscher cíleně opakuje záměny – a proč tak dobře funguje cvičení rozložené v čase",
    "tr": "Lauscher karıştırdıklarını nasıl tekrar ettiriyor – ve aralıklı öğrenme neden bu kadar iyi işliyor",
    "uk": "Як Lauscher повторює те, що ти плутаєш, – і чому розподілене в часі навчання так добре працює",
    "ur": "Lauscher آپ کی الجھنوں کو کیسے دہراتا ہے – اور وقفے وقفے سے سیکھنا اتنا مؤثر کیوں ہے",
    "ar": "كيف يكرّر Lauscher ما تخلط بينه – ولماذا ينجح التعلّم الموزّع على فترات بهذا الشكل",
    sv: "Så tar Lauscher upp det du blandar ihop – och därför fungerar övning med pauser så bra",
    el: "Πώς ο Lauscher φέρνει πίσω ό,τι μπερδεύεις και γιατί η εξάσκηση με διαλείμματα λειτουργεί τόσο καλά",
    fi: "Miten Lauscher tuo takaisin sen, minkä sekoitat – ja miksi välein kertaaminen toimii niin hyvin",
    pt: "Como o Lauscher traz de volta o que você confunde, e por que praticar com intervalos de tempo funciona tão bem",
    ja: "間違えやすいものをLauscherがもう一度出す仕組みと、間隔をあけた練習が効くわけ",
    ko: "Lauscher가 헷갈린 것을 골라 되풀이하는 방법, 그리고 나누어 연습하면 효과가 좋은 까닭",
    hu: "Hogyan ismétli célzottan a Lauscher az összetévesztett hangzásokat – és miért hat olyan jól az elosztott gyakorlás"
  }),
  tag: text({
    "de": "Lernen & Methode",
    "en": "Learning & Method",
    "fr": "Apprentissage & Méthode",
    "es": "Aprendizaje y método",
    "it": "Apprendimento e metodo",
    "nl": "Leren & methode",
    "da": "Læring & metode",
    "no": "Læring & metode",
    "pl": "Nauka i metoda",
    "cs": "Učení a metoda",
    "tr": "Öğrenme ve yöntem",
    "uk": "Навчання й метод",
    "ur": "سیکھنا اور طریقہ",
    "ar": "التعلّم والمنهج",
    sv: "Lärande & metod",
    el: "Μάθηση και μέθοδος",
    fi: "Oppiminen ja menetelmä",
    pt: "Aprendizagem e método",
    ja: "学び方",
    ko: "배움과 방법",
    hu: "Tanulás és módszer"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lernen mit System</span>
        <h2>Deine Fehler sind dein persönlicher Übungsplan</h2>
        <p class="article-lead">
          Vielleicht ist es dir schon aufgefallen: Hast du eben eine kleine Sexte für eine große gehalten, taucht genau diese kleine Sexte ein paar Aufgaben später wieder auf. Das ist kein Zufall. Lauscher merkt sich, was du verwechselst, und bringt es so lange zurück, bis es sitzt – ohne Punkte, ohne Anzeige, ganz nebenbei.
        </p>

        <h3>Was dabei im Hintergrund passiert</h3>
        <ul class="article-steps-list">
          <li><strong>Erst eine kurze Pause:</strong> Ein verwechseltes Element kommt nie sofort wieder, sondern frühestens 2–3 Aufgaben später. So musst du es wirklich wiedererkennen, statt dich nur an die letzte Antwort zu erinnern.</li>
          <li><strong>Dann mit wachsendem Abstand:</strong> Nach dem ersten Treffer wartet es 5–8 Aufgaben, danach 8–11. Jeder Abstand ist etwas größer – genau so wandert Wissen ins Langzeitgedächtnis.</li>
          <li><strong>Bis es wirklich sitzt:</strong> Erst nach 2 Treffern auf Anhieb gilt es als gelernt. Hast du es mehrmals verwechselt, braucht es 3.</li>
          <li><strong>Auch die Gegenseite:</strong> Die Antwort, die du fälschlich gewählt hast, kommt ebenfalls einmal dran. Eine Verwechslung hat immer zwei Seiten – du übst beide.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>So kann das in einer Übungsrunde aussehen:</strong></div>
          <div>Aufgabe 4: Die kleine Sexte hältst du für eine große. ✗</div>
          <div>Aufgabe 7: Die kleine Sexte kommt wieder – diesmal richtig. ✓</div>
          <div>Aufgabe 8: Zum Vergleich erklingt einmal die große Sexte.</div>
          <div>Aufgabe 14: Noch einmal die kleine Sexte – wieder richtig. ✓ Gelernt!</div>
        </div>

        <h3>Über Tage hinweg: deine Schwächen-Gewichte</h3>
        <p>
          Das Gedächtnis für die laufende Übungsrunde gilt nur, solange die App geöffnet ist. Damit Schwieriges nach einem Neustart nicht einfach verschwindet, legt Lauscher zusätzlich kleine <strong>Schwächen-Gewichte</strong> an: Jeder Fehler erhöht das Gewicht eines Elements, jeder Treffer auf Anhieb senkt es. Bei der ganz normalen Zufallsauswahl werden schwierige Kandidaten dadurch bis zu viermal so oft gezogen.
        </p>
        <p>
          Und weil Fortschritt echt ist, verblassen die Gewichte von selbst: Nach vier Tagen zählt ein alter Fehler nur noch halb so viel. Was du inzwischen kannst, rückt also automatisch wieder ins normale Mittelfeld.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Wo es wirkt</h5>
            <p>In allen Übungen mit festen Antworten: Intervalle, Akkorde, Kadenz-Stufen, Modi, Solfège, Notenlesen, Taktarten und Frequenzbänder.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Wo bewusst nicht</h5>
            <p>In Prüfungen bleibt alles fair zufällig, und im Nur-Hören-Modus wird nichts bewertet. Die Gewichte liegen nur lokal auf deinem Gerät und wandern mit, wenn du dein Profil sicherst.</p>
          </div>
        </div>

        <h3>Warum das so gut funktioniert</h3>
        <ul class="article-steps-list">
          <li><strong>Verteiltes Wiederholen:</strong> Schon Hermann Ebbinghaus beschrieb im 19. Jahrhundert die Vergessenskurve. Seitdem bestätigt die Gedächtnisforschung immer wieder: Was wir mit wachsenden Pausen wiederholen, behalten wir viel länger als Gepauktes am Stück.</li>
          <li><strong>Abrufen statt nur Anhören:</strong> Jede Wiederholung ist ein kleiner Test. Das aktive Erinnern festigt die Spur im Gedächtnis stärker als bloßes erneutes Zuhören.</li>
          <li><strong>Danach nebenbei weiterhören:</strong> Am besten wirkt wohl beides. Schalte nach dem Üben „Nur hören“ ein und lass dieselben Klänge noch ein paar Minuten laufen, während du etwas anderes machst.</li>
          <li><strong>Kontrast schärft das Ohr:</strong> Ähnliche Klänge direkt gegeneinander zu hören, lehrt dein Ohr genau den Unterschied, auf den es ankommt.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hör-Check: eine typische Verwechslung</h4>
          <p>Kleine und große Sexte liegen nur einen Halbton auseinander. Hör beide nacheinander und achte auf die Farbe: weich und wehmütig – oder offen und strahlend?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Kleine Sexte</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Große Sexte</button>
          </div>
        </div>

        <h3>So holst du das Meiste heraus</h3>
        <ul class="article-steps-list">
          <li><strong>Fehler nicht wegklicken:</strong> Nutze nach einer falschen Antwort die A/B-Vergleichsknöpfe und hör dir beide Klänge bewusst an.</li>
          <li><strong>Lieber kurz und oft:</strong> Mehrere kurze Einheiten über die Woche verteilt passen perfekt zu den wachsenden Abständen.</li>
          <li><strong>Hören statt raten:</strong> Ein ehrlicher Fehler hilft mehr als ein Glückstreffer – er zeigt genau, wo dein Ohr noch Futter braucht.</li>
        </ul>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Learning with a System</span>
        <h2>Your mistakes are your personal practice plan</h2>
        <p class="article-lead">
          Maybe you have noticed it already: you just mistook a minor sixth for a major sixth, and a few questions later that very minor sixth shows up again. That is no coincidence. Lauscher remembers what you confuse and keeps bringing it back until it sticks – no points, no counters, quietly in the background.
        </p>

        <h3>What happens behind the scenes</h3>
        <ul class="article-steps-list">
          <li><strong>First a short break:</strong> A confused item never returns right away, but 2–3 questions later at the earliest. That way you have to truly recognize it instead of just remembering your last answer.</li>
          <li><strong>Then with growing gaps:</strong> After the first correct answer it waits 5–8 questions, then 8–11. Each gap is a little longer – exactly how knowledge moves into long-term memory.</li>
          <li><strong>Until it really sticks:</strong> It only counts as learned after 2 correct first-try answers. If you mixed it up several times, it takes 3.</li>
          <li><strong>The other side, too:</strong> The answer you picked by mistake also comes up once. Every mix-up has two sides – you practice both.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>What this can look like in one session:</strong></div>
          <div>Question 4: You hear the minor sixth as a major sixth. ✗</div>
          <div>Question 7: The minor sixth returns – correct this time. ✓</div>
          <div>Question 8: For contrast, the major sixth plays once.</div>
          <div>Question 14: The minor sixth once more – correct again. ✓ Learned!</div>
        </div>

        <h3>Across days: your weak-spot weights</h3>
        <p>
          The memory for the current session only lasts while the app is open. So that difficult items don’t simply vanish after a restart, Lauscher also keeps small <strong>weak-spot weights</strong>: every mistake raises an item’s weight, every correct first-try answer lowers it. In the normal random selection, difficult candidates are then picked up to four times as often.
        </p>
        <p>
          And because progress is real, the weights fade on their own: after four days an old mistake only counts half as much. Whatever you have mastered in the meantime automatically moves back into the normal mix.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Where it works</h5>
            <p>In every exercise with fixed answers: intervals, chords, cadence degrees, modes, solfège, note reading, time signatures and frequency bands.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Where it deliberately doesn’t</h5>
            <p>Exams stay fairly random, and Listen-Only mode isn’t scored. The weights only live locally on your device and travel with your profile backup.</p>
          </div>
        </div>

        <h3>Why this works so well</h3>
        <ul class="article-steps-list">
          <li><strong>Spaced repetition:</strong> Hermann Ebbinghaus described the forgetting curve back in the 19th century. Memory research has confirmed it again and again since: what we repeat with growing breaks stays with us far longer than what we cram in one go.</li>
          <li><strong>Recall beats re-listening:</strong> Every repetition is a small test. Actively remembering strengthens the memory trace more than simply hearing something again.</li>
          <li><strong>Then keep listening on the side:</strong> The two probably work best together. After practicing, turn on “Listen Only” and let the same sounds play for a few more minutes while you do something else.</li>
          <li><strong>Contrast sharpens the ear:</strong> Hearing similar sounds right next to each other teaches your ear exactly the difference that matters.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Listening check: a typical mix-up</h4>
          <p>Minor and major sixths are just one semitone apart. Listen to both in a row and focus on the color: soft and wistful – or open and bright?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Minor sixth</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Major sixth</button>
          </div>
        </div>

        <h3>How to get the most out of it</h3>
        <ul class="article-steps-list">
          <li><strong>Don’t skip past mistakes:</strong> After a wrong answer, use the A/B comparison buttons and listen to both sounds on purpose.</li>
          <li><strong>Short and often:</strong> Several short sessions spread over the week fit the growing gaps perfectly.</li>
          <li><strong>Listen, don’t guess:</strong> An honest mistake helps more than a lucky hit – it shows exactly where your ear still needs food.</li>
        </ul>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Apprendre avec méthode</span>
        <h2>Tes erreurs sont ton programme d’entraînement personnel</h2>
        <p class="article-lead">
          Tu l’as peut-être déjà remarqué : tu viens de prendre une sixte mineure pour une sixte majeure, et quelques questions plus tard, cette même sixte mineure revient. Ce n’est pas un hasard. Lauscher retient ce que tu confonds et le fait revenir jusqu’à ce que ce soit acquis – sans points, sans compteur, discrètement en arrière-plan.
        </p>

        <h3>Ce qui se passe en coulisses</h3>
        <ul class="article-steps-list">
          <li><strong>D’abord une courte pause :</strong> Un élément confondu ne revient jamais tout de suite, mais au plus tôt 2 à 3 questions plus tard. Tu dois donc vraiment le reconnaître, au lieu de simplement te souvenir de ta dernière réponse.</li>
          <li><strong>Puis avec des écarts croissants :</strong> Après la première bonne réponse, il attend 5 à 8 questions, puis 8 à 11. Chaque écart est un peu plus long – c’est exactement ainsi que le savoir passe dans la mémoire à long terme.</li>
          <li><strong>Jusqu’à ce que ce soit vraiment acquis :</strong> Il n’est considéré comme appris qu’après 2 bonnes réponses du premier coup. Si tu l’as confondu plusieurs fois, il en faut 3.</li>
          <li><strong>L’autre côté aussi :</strong> La réponse que tu as choisie par erreur revient elle aussi une fois. Une confusion a toujours deux côtés – tu travailles les deux.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Voici à quoi cela peut ressembler dans une séance :</strong></div>
          <div>Question 4 : tu entends la sixte mineure comme une sixte majeure. ✗</div>
          <div>Question 7 : la sixte mineure revient – juste cette fois. ✓</div>
          <div>Question 8 : pour comparer, la sixte majeure retentit une fois.</div>
          <div>Question 14 : encore la sixte mineure – de nouveau juste. ✓ Acquis !</div>
        </div>

        <h3>Sur plusieurs jours : tes poids de points faibles</h3>
        <p>
          La mémoire de la séance en cours ne dure que tant que l’application est ouverte. Pour que les éléments difficiles ne disparaissent pas après un redémarrage, Lauscher garde aussi de petits <strong>poids de points faibles</strong> : chaque erreur augmente le poids d’un élément, chaque bonne réponse du premier coup le diminue. Lors du tirage aléatoire normal, les éléments difficiles sont alors choisis jusqu’à quatre fois plus souvent.
        </p>
        <p>
          Et comme les progrès sont réels, les poids s’estompent d’eux-mêmes : au bout de quatre jours, une ancienne erreur ne compte plus qu’à moitié. Ce que tu maîtrises entre-temps rejoint donc automatiquement le mélange normal.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Où cela agit</h5>
            <p>Dans tous les exercices à réponses fixes : intervalles, accords, degrés de cadence, modes, solfège, lecture de notes, mesures et bandes de fréquences.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Où, volontairement, non</h5>
            <p>Les examens restent équitablement aléatoires, et le mode Écoute seule n’est pas évalué. Les poids restent uniquement en local sur ton appareil et suivent ta sauvegarde de profil.</p>
          </div>
        </div>

        <h3>Pourquoi cela fonctionne si bien</h3>
        <ul class="article-steps-list">
          <li><strong>Répétition espacée :</strong> Hermann Ebbinghaus décrivait déjà la courbe de l’oubli au XIXᵉ siècle. Depuis, la recherche sur la mémoire le confirme encore et encore : ce que l’on répète avec des pauses croissantes reste bien plus longtemps que ce que l’on bachote d’une traite.</li>
          <li><strong>Se rappeler plutôt que réécouter :</strong> Chaque répétition est un petit test. Se souvenir activement renforce la trace en mémoire davantage qu’une simple nouvelle écoute.</li>
          <li><strong>Continuer ensuite à écouter à côté :</strong> Les deux ensemble sont sans doute le plus efficace. Après l’entraînement, active « Écoute seule » et laisse tourner les mêmes sons encore quelques minutes pendant que tu fais autre chose.</li>
          <li><strong>Le contraste affine l’oreille :</strong> Entendre des sons proches l’un après l’autre apprend à ton oreille exactement la différence qui compte.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Test d’écoute : une confusion typique</h4>
          <p>Les sixtes mineure et majeure ne sont séparées que d’un demi-ton. Écoute-les l’une après l’autre et concentre-toi sur la couleur : douce et mélancolique – ou ouverte et lumineuse ?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sixte mineure</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sixte majeure</button>
          </div>
        </div>

        <h3>Comment en tirer le meilleur parti</h3>
        <ul class="article-steps-list">
          <li><strong>Ne zappe pas tes erreurs :</strong> Après une mauvaise réponse, utilise les boutons de comparaison A/B et écoute consciemment les deux sons.</li>
          <li><strong>Court et souvent :</strong> Plusieurs courtes séances réparties sur la semaine correspondent parfaitement aux écarts croissants.</li>
          <li><strong>Écouter plutôt que deviner :</strong> Une erreur honnête aide davantage qu’un coup de chance – elle montre exactement où ton oreille a encore besoin de matière.</li>
        </ul>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Aprender con sistema</span>
        <h2>Tus errores son tu plan de práctica personal</h2>
        <p class="article-lead">
          Quizá ya lo hayas notado: acabas de confundir una sexta menor con una mayor, y unas preguntas después esa misma sexta menor vuelve a aparecer. No es casualidad. Lauscher recuerda lo que confundes y lo trae de vuelta hasta que lo dominas – sin puntos, sin contadores, discretamente en segundo plano.
        </p>

        <h3>Qué ocurre entre bastidores</h3>
        <ul class="article-steps-list">
          <li><strong>Primero una pausa corta:</strong> Un elemento confundido nunca vuelve de inmediato, sino como pronto 2–3 preguntas después. Así tienes que reconocerlo de verdad, en lugar de recordar solo tu última respuesta.</li>
          <li><strong>Luego con distancias crecientes:</strong> Tras el primer acierto espera 5–8 preguntas, después 8–11. Cada distancia es un poco mayor – justo así pasa el conocimiento a la memoria a largo plazo.</li>
          <li><strong>Hasta que de verdad se asiente:</strong> Solo cuenta como aprendido tras 2 aciertos a la primera. Si lo confundiste varias veces, hacen falta 3.</li>
          <li><strong>También la otra cara:</strong> La respuesta que elegiste por error también aparece una vez. Toda confusión tiene dos caras – practicas ambas.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Así puede verse en una sesión:</strong></div>
          <div>Pregunta 4: oyes la sexta menor como sexta mayor. ✗</div>
          <div>Pregunta 7: vuelve la sexta menor – esta vez bien. ✓</div>
          <div>Pregunta 8: para comparar, suena una vez la sexta mayor.</div>
          <div>Pregunta 14: otra vez la sexta menor – de nuevo bien. ✓ ¡Aprendida!</div>
        </div>

        <h3>A lo largo de los días: tus pesos de puntos débiles</h3>
        <p>
          La memoria de la sesión actual solo dura mientras la app está abierta. Para que lo difícil no desaparezca sin más tras un reinicio, Lauscher guarda además pequeños <strong>pesos de puntos débiles</strong>: cada error aumenta el peso de un elemento, cada acierto a la primera lo reduce. En la selección aleatoria normal, los candidatos difíciles se eligen así hasta cuatro veces más a menudo.
        </p>
        <p>
          Y como el progreso es real, los pesos se desvanecen solos: a los cuatro días, un error antiguo solo cuenta la mitad. Lo que ya dominas vuelve automáticamente a la mezcla normal.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Dónde actúa</h5>
            <p>En todos los ejercicios con respuestas fijas: intervalos, acordes, grados de cadencia, modos, solfeo, lectura de notas, compases y bandas de frecuencia.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Dónde no, a propósito</h5>
            <p>Los exámenes siguen siendo justamente aleatorios, y el modo Solo escuchar no se evalúa. Los pesos se guardan solo en tu dispositivo y viajan con la copia de seguridad de tu perfil.</p>
          </div>
        </div>

        <h3>Por qué funciona tan bien</h3>
        <ul class="article-steps-list">
          <li><strong>Repetición espaciada:</strong> Hermann Ebbinghaus ya describió la curva del olvido en el siglo XIX. Desde entonces, la investigación sobre la memoria lo confirma una y otra vez: lo que repetimos con pausas crecientes lo retenemos mucho más tiempo que lo que estudiamos de un tirón.</li>
          <li><strong>Recordar en vez de volver a escuchar:</strong> Cada repetición es una pequeña prueba. Recordar activamente refuerza la huella en la memoria más que volver a oír algo.</li>
          <li><strong>Después, seguir escuchando de fondo:</strong> Lo que mejor funciona es probablemente combinar ambas cosas. Después de practicar, activa «Solo escuchar» y deja sonar los mismos sonidos unos minutos más mientras haces otra cosa.</li>
          <li><strong>El contraste afina el oído:</strong> Escuchar sonidos parecidos uno junto al otro enseña a tu oído justo la diferencia que importa.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Prueba auditiva: una confusión típica</h4>
          <p>La sexta menor y la mayor solo están a un semitono de distancia. Escucha ambas seguidas y fíjate en el color: ¿suave y nostálgico – o abierto y luminoso?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sexta menor</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sexta mayor</button>
          </div>
        </div>

        <h3>Cómo sacarle el máximo partido</h3>
        <ul class="article-steps-list">
          <li><strong>No pases de largo tus errores:</strong> Tras una respuesta incorrecta, usa los botones de comparación A/B y escucha ambos sonidos con atención.</li>
          <li><strong>Poco y a menudo:</strong> Varias sesiones cortas repartidas por la semana encajan perfectamente con las distancias crecientes.</li>
          <li><strong>Escuchar en vez de adivinar:</strong> Un error honesto ayuda más que un acierto de suerte – muestra exactamente dónde tu oído aún necesita alimento.</li>
        </ul>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Imparare con metodo</span>
        <h2>I tuoi errori sono il tuo piano di studio personale</h2>
        <p class="article-lead">
          Forse l’hai già notato: hai appena scambiato una sesta minore per una maggiore, e qualche domanda dopo quella stessa sesta minore ricompare. Non è un caso. Lauscher ricorda ciò che confondi e lo ripropone finché non lo padroneggi – senza punti, senza contatori, discretamente in sottofondo.
        </p>

        <h3>Cosa succede dietro le quinte</h3>
        <ul class="article-steps-list">
          <li><strong>Prima una breve pausa:</strong> Un elemento confuso non torna mai subito, ma al più presto 2–3 domande dopo. Così devi riconoscerlo davvero, invece di ricordare soltanto la tua ultima risposta.</li>
          <li><strong>Poi con intervalli crescenti:</strong> Dopo la prima risposta giusta aspetta 5–8 domande, poi 8–11. Ogni intervallo è un po’ più lungo – proprio così il sapere passa nella memoria a lungo termine.</li>
          <li><strong>Finché non è davvero acquisito:</strong> Conta come imparato solo dopo 2 risposte giuste al primo colpo. Se l’hai confuso più volte, ne servono 3.</li>
          <li><strong>Anche l’altro lato:</strong> Anche la risposta che hai scelto per errore torna una volta. Ogni confusione ha due lati – li eserciti entrambi.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Ecco come può apparire in una sessione:</strong></div>
          <div>Domanda 4: senti la sesta minore come sesta maggiore. ✗</div>
          <div>Domanda 7: la sesta minore ritorna – stavolta giusta. ✓</div>
          <div>Domanda 8: per confronto suona una volta la sesta maggiore.</div>
          <div>Domanda 14: ancora la sesta minore – di nuovo giusta. ✓ Imparata!</div>
        </div>

        <h3>Nel corso dei giorni: i tuoi pesi dei punti deboli</h3>
        <p>
          La memoria della sessione corrente dura solo finché l’app è aperta. Perché le cose difficili non spariscano dopo un riavvio, Lauscher conserva anche piccoli <strong>pesi dei punti deboli</strong>: ogni errore aumenta il peso di un elemento, ogni risposta giusta al primo colpo lo diminuisce. Nella normale scelta casuale, i candidati difficili vengono così estratti fino a quattro volte più spesso.
        </p>
        <p>
          E poiché i progressi sono reali, i pesi si attenuano da soli: dopo quattro giorni un vecchio errore conta solo la metà. Ciò che nel frattempo padroneggi torna automaticamente nel mix normale.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Dove agisce</h5>
            <p>In tutti gli esercizi con risposte fisse: intervalli, accordi, gradi di cadenza, modi, solfeggio, lettura delle note, tempi e bande di frequenza.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Dove, di proposito, no</h5>
            <p>Gli esami restano equamente casuali e la modalità Solo ascolto non viene valutata. I pesi restano solo in locale sul tuo dispositivo e viaggiano con il backup del profilo.</p>
          </div>
        </div>

        <h3>Perché funziona così bene</h3>
        <ul class="article-steps-list">
          <li><strong>Ripetizione distanziata:</strong> Hermann Ebbinghaus descrisse già nell’Ottocento la curva dell’oblio. Da allora la ricerca sulla memoria lo conferma più e più volte: ciò che ripetiamo con pause crescenti lo ricordiamo molto più a lungo di ciò che studiamo tutto d’un fiato.</li>
          <li><strong>Richiamare invece di riascoltare:</strong> Ogni ripetizione è un piccolo test. Ricordare attivamente rafforza la traccia nella memoria più del semplice riascolto.</li>
          <li><strong>Poi continuare ad ascoltare in sottofondo:</strong> Probabilmente le due cose funzionano meglio insieme. Dopo l’esercizio attiva «Solo ascolto» e lascia scorrere gli stessi suoni ancora per qualche minuto mentre fai altro.</li>
          <li><strong>Il contrasto affina l’orecchio:</strong> Ascoltare suoni simili uno accanto all’altro insegna al tuo orecchio proprio la differenza che conta.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Prova d’ascolto: una confusione tipica</h4>
          <p>La sesta minore e quella maggiore distano solo un semitono. Ascoltale una dopo l’altra e concentrati sul colore: morbido e malinconico – o aperto e luminoso?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sesta minore</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sesta maggiore</button>
          </div>
        </div>

        <h3>Come sfruttarlo al meglio</h3>
        <ul class="article-steps-list">
          <li><strong>Non saltare gli errori:</strong> Dopo una risposta sbagliata usa i pulsanti di confronto A/B e ascolta consapevolmente entrambi i suoni.</li>
          <li><strong>Poco e spesso:</strong> Diverse sessioni brevi distribuite nella settimana si adattano perfettamente agli intervalli crescenti.</li>
          <li><strong>Ascoltare invece di tirare a indovinare:</strong> Un errore onesto aiuta più di un colpo di fortuna – mostra esattamente dove il tuo orecchio ha ancora bisogno di nutrimento.</li>
        </ul>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Leren met systeem</span>
        <h2>Je fouten zijn je persoonlijke oefenplan</h2>
        <p class="article-lead">
          Misschien is het je al opgevallen: je dacht net dat een kleine sext een grote sext was, en een paar opgaven later duikt precies die kleine sext weer op. Dat is geen toeval. Lauscher onthoudt wat je door elkaar haalt en blijft het terughalen tot het erin zit – zonder punten, zonder tellers, gewoon op de achtergrond.
        </p>

        <h3>Wat er achter de schermen gebeurt</h3>
        <ul class="article-steps-list">
          <li><strong>Eerst een korte pauze:</strong> Een verward onderdeel komt nooit meteen terug, maar op z’n vroegst 2–3 opgaven later. Zo moet je het echt herkennen in plaats van alleen je laatste antwoord te onthouden.</li>
          <li><strong>Daarna met steeds grotere tussenpozen:</strong> Na het eerste goede antwoord wacht het 5–8 opgaven, daarna 8–11. Elke tussenpoos is iets langer – precies zo komt kennis in je langetermijngeheugen terecht.</li>
          <li><strong>Tot het echt blijft hangen:</strong> Pas na 2 keer in één keer goed geldt het als geleerd. Heb je het vaker door elkaar gehaald, dan zijn er 3 keer nodig.</li>
          <li><strong>Ook de andere kant:</strong> Het antwoord dat je per ongeluk koos, komt ook een keer voorbij. Een verwarring heeft altijd twee kanten – je oefent ze allebei.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Zo kan dat er in één oefenronde uitzien:</strong></div>
          <div>Opgave 4: Je hoort de kleine sext als een grote sext. ✗</div>
          <div>Opgave 7: De kleine sext komt terug – dit keer goed. ✓</div>
          <div>Opgave 8: Ter vergelijking klinkt eenmaal de grote sext.</div>
          <div>Opgave 14: Nog een keer de kleine sext – weer goed. ✓ Geleerd!</div>
        </div>

        <h3>Over meerdere dagen: je gewichten voor zwakke plekken</h3>
        <p>
          Het geheugen voor de lopende oefenronde werkt alleen zolang de app openstaat. Om te voorkomen dat lastige onderdelen na het opnieuw opstarten zomaar verdwijnen, houdt Lauscher ook kleine <strong>gewichten voor zwakke plekken</strong> bij: elke fout verhoogt het gewicht van een onderdeel, elk antwoord dat in één keer goed is verlaagt het. Bij de normale willekeurige selectie worden lastige kandidaten daardoor tot wel vier keer zo vaak gekozen.
        </p>
        <p>
          En omdat vooruitgang echt is, vervagen de gewichten vanzelf: na vier dagen telt een oude fout nog maar half zo zwaar mee. Wat je intussen onder de knie hebt, schuift dus automatisch weer terug naar het normale gemiddelde.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Waar het werkt</h5>
            <p>In elke oefening met vaste antwoorden: intervallen, akkoorden, cadenstrappen, modi, solfège, noten lezen, maatsoorten en frequentiebanden.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Waar bewust niet</h5>
            <p>Toetsen blijven eerlijk willekeurig, en in de modus Alleen luisteren wordt niets beoordeeld. De gewichten staan alleen lokaal op je apparaat en reizen mee als je een back-up van je profiel maakt.</p>
          </div>
        </div>

        <h3>Waarom dit zo goed werkt</h3>
        <ul class="article-steps-list">
          <li><strong>Gespreide herhaling:</strong> Hermann Ebbinghaus beschreef al in de 19e eeuw de vergeetcurve. Sindsdien bevestigt geheugenonderzoek het keer op keer: wat we met groeiende pauzes herhalen, onthouden we veel langer dan wat we in één keer erin stampen.</li>
          <li><strong>Actief ophalen wint van alleen opnieuw luisteren:</strong> Elke herhaling is een kleine test. Actief herinneren versterkt het geheugenspoor meer dan iets alleen maar nog eens horen.</li>
          <li><strong>Daarna op de achtergrond verder luisteren:</strong> Waarschijnlijk werkt de combinatie het best. Zet na het oefenen “Alleen luisteren” aan en laat dezelfde klanken nog een paar minuten klinken terwijl je iets anders doet.</li>
          <li><strong>Contrast scherpt het gehoor:</strong> Vergelijkbare klanken vlak naast elkaar horen leert je oor precies het verschil dat telt.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Luistercheck: een typische verwarring</h4>
          <p>Kleine en grote sext liggen maar één halve toon uit elkaar. Luister naar allebei achter elkaar en let op de klankkleur: zacht en weemoedig – of open en stralend?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Kleine sext</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Grote sext</button>
          </div>
        </div>

        <h3>Zo haal je er het meeste uit</h3>
        <ul class="article-steps-list">
          <li><strong>Klik fouten niet zomaar weg:</strong> Gebruik na een fout antwoord de A/B-vergelijkingsknoppen en luister bewust naar beide klanken.</li>
          <li><strong>Liever kort en vaak:</strong> Meerdere korte sessies verspreid over de week sluiten perfect aan bij de groeiende tussenpozen.</li>
          <li><strong>Luister, gok niet:</strong> Een eerlijke fout helpt meer dan een gelukstreffer – het laat precies zien waar je oor nog oefenstof nodig heeft.</li>
        </ul>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Systematisk læring</span>
        <h2>Dine fejl er din personlige øvningsplan</h2>
        <p class="article-lead">
          Forvekslede du en lille og en stor sekst? Så kan den lille sekst dukke op igen efter nogle få opgaver. Lauscher husker, hvilke intervaller du forveksler, og lader dig prøve igen. Når du får lidt afstand til dit første svar, kan du lytte til intervallet med friske ører.
        </p>

        <h3>Hvad der sker i baggrunden</h3>
        <ul class="article-steps-list">
          <li><strong>Først en kort pause:</strong> Et forvekslet element kommer aldrig umiddelbart tilbage, men tidligst 2–3 opgaver senere. Sådan må du faktisk kende det igen i stedet for kun at huske det forrige svar.</li>
          <li><strong>Derefter med stigende afstand:</strong> Efter første træf venter det 5–8 opgaver, derefter 8–11. Hvert mellemrum bliver lidt større – præcis sådan flyttes viden over i langtidshukommelsen.</li>
          <li><strong>Helt til det virkelig sidder:</strong> Først efter 2 træf på første forsøg regnes det som lært. Har du forvekslet det flere gange, kræves det 3.</li>
          <li><strong>Også den anden siden:</strong> Svaret du valgte ved en fejl, kommer også op én gang. En forveksling har altid to sider – du øver på begge.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Sådan kan det se ud i en øvningsrunde:</strong></div>
          <div>Opgave 4: Du tager den lille sekst for at være en stor. ✗</div>
          <div>Opgave 7: Den lille sekst kommer tilbage – rigtigt denne gang. ✓</div>
          <div>Opgave 8: Til sammenligning klinger den store sekst én gang.</div>
          <div>Opgave 14: Nok en gang den lille sekst – rigtigt igen. ✓ Lært!</div>
        </div>

        <h3>Over flere dage: dine sværvægter</h3>
        <p>
          Appen husker kun den aktuelle øverunde, så længe den er åben. Derfor gemmer Lauscher også en <strong>vægt</strong> for hver opgave. Svarer du forkert, stiger vægten. Svarer du rigtigt i første forsøg, falder den. På den måde kan du få en svær opgave op til fire gange så ofte som en let, selv når opgaverne vælges tilfældigt.
        </p>
        <p>
          Og fordi fremgang er ægte, falmer vægterne af sig selv: Efter fire dage tæller en gammel fejl kun halvparten så meget. Det du har lært i mellemtiden, glider altså automatisk tilbage til det normale midtfelt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Hvor det virker</h5>
            <p>I alle øvelser med faste svar: intervaller, akkorder, kadencetrin, kirketonearter, solfège, nodelæsning, taktarter og frekvensbånd.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hvor det bevidst ikke virker</h5>
            <p>I prøver forbliver alt retfærdig tilfældig, og i »Lyt kun« bliver ingenting vurderet. Vægterne ligger kun lokalt på din enhed og følger med når du tager sikkerhedskopi af din profil.</p>
          </div>
        </div>

        <h3>Hvorfor dette fungerer så godt</h3>
        <ul class="article-steps-list">
          <li><strong>Fordelt repetition:</strong> Allerede Herman Ebbinghaus beskrev glemselskurven på 1800-tallet. Siden da har hukommelsesforskning bekræftet det igen og igen: Det vi repeterer med stigende pauser, husker vi meget længere end det vi terper i ét stræk.</li>
          <li><strong>Hente frem i stedet for kun at lytte:</strong> Hver repetition er en lille test. Aktiv genkaldelse styrker hukommelsessporet mere end kun at høre noget igen.</li>
          <li><strong>Lyt bagefter videre ved siden af:</strong> De to dele virker nok bedst sammen. Slå »Lyt kun« til efter øvningen, og lad de samme klange køre et par minutter mere, mens du laver noget andet.</li>
          <li><strong>Kontrast skærper øret:</strong> At høre lignende klange lige op mod hinanden lærer dit øre præcis den forskel som betyder noget.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyttetjek: en typisk forveksling</h4>
          <p>Lille og stor sekst ligger kun én halvtone fra hinanden. Hør begge lige efter hinanden og læg mærke til farven: blød og vemodig – eller åben og strålende?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Lille sekst</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Stor sekst</button>
          </div>
        </div>

        <h3>Sådan får du mest mulig ud af det</h3>
        <ul class="article-steps-list">
          <li><strong>Ikke klik dig forbi fejl:</strong> Brug A/B-sammenligningsknapperne efter et galt svar, og lyt bevidst til begge klange.</li>
          <li><strong>Hellere kort og ofte:</strong> Flere korte øvepas spredt udover ugen passer perfekt til de stigende mellemrum.</li>
          <li><strong>Lyt i stedet for at gætte:</strong> En ærlig fejl hjælper mere end et lykketræf – den viser præcis hvor dit øre stadig behøver næring.</li>
        </ul>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Systematisk læring</span>
        <h2>Feilene dine er din personlige øvingsplan</h2>
        <p class="article-lead">
          Kanskje du allerede har lagt merke til det: Tok du nettopp en liten sekst for å være en stor, dukker akkurat den lille seksten opp igjen noen oppgaver senere. Det er ingen tilfeldighet. Lauscher husker hva du forveksler, og henter det tilbake helt til det sitter – uten poeng, uten tellere, helt ubemerket i bakgrunnen.
        </p>

        <h3>Hva som skjer i bakgrunnen</h3>
        <ul class="article-steps-list">
          <li><strong>Først en kort pause:</strong> Et forvekslet element kommer aldri umiddelbart tilbake, men tidligst 2–3 oppgaver senere. Slik må du faktisk kjenne det igjen i stedet for bare å huske det forrige svaret.</li>
          <li><strong>Deretter med økende avstand:</strong> Etter første treff venter det 5–8 oppgaver, deretter 8–11. Hvert mellomrom blir litt større – akkurat slik flyttes kunnskap over i langtidshukommelsen.</li>
          <li><strong>Helt til det virkelig sitter:</strong> Først etter 2 treff på første forsøk regnes det som lært. Har du forvekslet det flere ganger, kreves det 3.</li>
          <li><strong>Også den andre siden:</strong> Svaret du valgte ved en feil, kommer også opp én gang. En forveksling har alltid to sider – du øver på begge.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Slik kan det se ut i en øvingsrunde:</strong></div>
          <div>Oppgave 4: Du tar den lille seksten for å være en stor. ✗</div>
          <div>Oppgave 7: Den lille seksten kommer tilbake – riktig denne gangen. ✓</div>
          <div>Oppgave 8: Til sammenligning klinger den store seksten én gang.</div>
          <div>Oppgave 14: Nok en gang den lille seksten – riktig igjen. ✓ Lært!</div>
        </div>

        <h3>Over flere dager: dine svakhetsvekter</h3>
        <p>
          Hukommelsen for den pågående øvingsrunden varer bare så lenge appen er åpen. For at vanskelige elementer ikke bare skal forsvinne etter en omstart, legger Lauscher i tillegg inn små <strong>svakhetsvekter</strong>: Hver feil øker vekten til et element, hvert treff på første forsøk senker den. Ved helt vanlig tilfeldig utvalg blir vanskelige kandidater dermed trukket opptil fire ganger så ofte.
        </p>
        <p>
          Og fordi fremgang er ekte, blekner vektene av seg selv: Etter fire dager teller en gammel feil bare halvparten så mye. Det du har lært i mellomtiden, glir altså automatisk tilbake til det normale midtfeltet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Hvor det virker</h5>
            <p>I alle øvelser med faste svar: intervaller, akkorder, kadenstrinn, kirketonearter, solfège, notelesing, taktarter og frekvensbånd.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hvor det bevisst ikke virker</h5>
            <p>I prøver forblir alt rettferdig tilfeldig, og i Bare lytt-modusen blir ingenting vurdert. Vektene ligger bare lokalt på enheten din og følger med når du tar sikkerhetskopi av profilen din.</p>
          </div>
        </div>

        <h3>Hvorfor dette fungerer så godt</h3>
        <ul class="article-steps-list">
          <li><strong>Fordelt repetisjon:</strong> Allerede Hermann Ebbinghaus beskrev glemselskurven på 1800-tallet. Siden den gang har hukommelsesforskning bekreftet det igjen og igjen: Det vi repeterer med økende pauser, husker vi mye lenger enn det vi pugger i ett strekk.</li>
          <li><strong>Hente fram i stedet for bare å lytte:</strong> Hver repetisjon er en liten test. Aktiv gjenkalling styrker minnesporet mer enn bare å høre noe på nytt.</li>
          <li><strong>Lytt videre ved siden av etterpå:</strong> De to tingene virker trolig best sammen. Slå på «Bare lytt» etter øvingen, og la de samme klangene gå noen minutter til mens du gjør noe annet.</li>
          <li><strong>Kontrast skjerper øret:</strong> Å høre lignende klanger rett opp mot hverandre lærer øret ditt nøyaktig den forskjellen som betyr noe.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyttesjekk: en typisk forveksling</h4>
          <p>Liten og stor sekst ligger bare én halvtone fra hverandre. Hør begge rett etter hverandre og legg merke til fargen: myk og vemodig – eller åpen og strålende?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Liten sekst</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Stor sekst</button>
          </div>
        </div>

        <h3>Slik får du mest mulig ut av det</h3>
        <ul class="article-steps-list">
          <li><strong>Ikke klikk deg forbi feil:</strong> Bruk A/B-sammenligningsknappene etter et galt svar, og lytt bevisst til begge klangene.</li>
          <li><strong>Hellere kort og ofte:</strong> Flere korte økter spredt utover uken passer perfekt til de økende mellomrommene.</li>
          <li><strong>Lytt i stedet for å gjette:</strong> En ærlig feil hjelper mer enn et lykketreff – den viser nøyaktig hvor øret ditt fortsatt trenger næring.</li>
        </ul>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Nauka z systemem</span>
        <h2>Twoje błędy to twój osobisty plan ćwiczeń</h2>
        <p class="article-lead">
          Może już to zauważyłeś: właśnie pomyliłeś sekstę małą z wielką, a kilka zadań później ta sama seksta mała pojawia się znowu. To nie przypadek. Lauscher zapamiętuje, co mylisz, i przywraca to tak długo, aż się utrwali – bez punktów, bez liczników, po cichu w tle.
        </p>

        <h3>Co dzieje się w tle</h3>
        <ul class="article-steps-list">
          <li><strong>Najpierw krótka przerwa:</strong> Pomylony element nigdy nie wraca od razu, lecz najwcześniej 2–3 zadania później. Dzięki temu musisz go naprawdę rozpoznać, a nie tylko przypomnieć sobie ostatnią odpowiedź.</li>
          <li><strong>Potem w rosnących odstępach:</strong> Po pierwszej trafnej odpowiedzi czeka 5–8 zadań, potem 8–11. Każdy odstęp jest nieco dłuższy – dokładnie tak wiedza trafia do pamięci długotrwałej.</li>
          <li><strong>Aż naprawdę się utrwali:</strong> Element uznaje się za opanowany dopiero po 2 trafieniach za pierwszym razem. Jeśli pomyliłeś go kilka razy, potrzeba 3.</li>
          <li><strong>Także druga strona:</strong> Odpowiedź, którą wybrałeś przez pomyłkę, też pojawi się raz. Każda pomyłka ma dwie strony – ćwiczysz obie.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Tak może to wyglądać w jednej sesji:</strong></div>
          <div>Zadanie 4: słyszysz sekstę małą jako wielką. ✗</div>
          <div>Zadanie 7: seksta mała wraca – tym razem dobrze. ✓</div>
          <div>Zadanie 8: dla porównania raz brzmi seksta wielka.</div>
          <div>Zadanie 14: jeszcze raz seksta mała – znowu dobrze. ✓ Opanowane!</div>
        </div>

        <h3>Przez kolejne dni: twoje wagi słabych punktów</h3>
        <p>
          Pamięć bieżącej sesji działa tylko, dopóki aplikacja jest otwarta. Aby trudne elementy nie znikały po ponownym uruchomieniu, Lauscher prowadzi też małe <strong>wagi słabych punktów</strong>: każdy błąd zwiększa wagę elementu, każde trafienie za pierwszym razem ją zmniejsza. Przy zwykłym losowaniu trudne elementy są dzięki temu wybierane nawet cztery razy częściej.
        </p>
        <p>
          A ponieważ postęp jest prawdziwy, wagi same słabną: po czterech dniach stary błąd liczy się już tylko w połowie. To, co w międzyczasie opanowałeś, automatycznie wraca do zwykłej puli.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Gdzie to działa</h5>
            <p>We wszystkich ćwiczeniach ze stałymi odpowiedziami: interwały, akordy, stopnie kadencji, skale modalne, solmizacja, czytanie nut, metrum i pasma częstotliwości.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Gdzie celowo nie</h5>
            <p>Egzaminy pozostają uczciwie losowe, a tryb Tylko słuchanie nie jest oceniany. Wagi są zapisywane tylko lokalnie na twoim urządzeniu i trafiają do kopii zapasowej profilu.</p>
          </div>
        </div>

        <h3>Dlaczego to tak dobrze działa</h3>
        <ul class="article-steps-list">
          <li><strong>Powtórki rozłożone w czasie:</strong> Hermann Ebbinghaus opisał krzywą zapominania już w XIX wieku. Od tamtej pory badania nad pamięcią wciąż to potwierdzają: to, co powtarzamy w rosnących odstępach, pamiętamy znacznie dłużej niż to, czego uczymy się na jeden raz.</li>
          <li><strong>Przypominanie zamiast ponownego słuchania:</strong> Każda powtórka to mały test. Aktywne przypominanie wzmacnia ślad w pamięci bardziej niż samo ponowne słuchanie.</li>
          <li><strong>Potem słuchaj dalej w tle:</strong> Najlepiej działa prawdopodobnie jedno i drugie razem. Po ćwiczeniu włącz „Tylko słuchaj” i niech te same dźwięki pobrzmią jeszcze kilka minut, gdy zajmujesz się czymś innym.</li>
          <li><strong>Kontrast wyostrza słuch:</strong> Słuchanie podobnych dźwięków tuż obok siebie uczy twoje ucho właśnie tej różnicy, która ma znaczenie.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Test słuchowy: typowa pomyłka</h4>
          <p>Seksta mała i wielka różnią się tylko o półton. Posłuchaj obu po kolei i zwróć uwagę na barwę: miękka i tęskna – czy otwarta i jasna?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Seksta mała</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Seksta wielka</button>
          </div>
        </div>

        <h3>Jak wycisnąć z tego najwięcej</h3>
        <ul class="article-steps-list">
          <li><strong>Nie przeskakuj błędów:</strong> Po złej odpowiedzi użyj przycisków porównania A/B i świadomie posłuchaj obu dźwięków.</li>
          <li><strong>Krótko i często:</strong> Kilka krótkich sesji rozłożonych na tydzień idealnie pasuje do rosnących odstępów.</li>
          <li><strong>Słuchaj zamiast zgadywać:</strong> Uczciwy błąd pomaga bardziej niż szczęśliwe trafienie – pokazuje dokładnie, gdzie twoje ucho wciąż potrzebuje pożywki.</li>
        </ul>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Učení se systémem</span>
        <h2>Tvoje chyby jsou tvůj osobní cvičební plán</h2>
        <p class="article-lead">
          Možná to znáš: malou sextu považuješ za velkou a o pár úloh později se právě ta malá sexta objeví znovu. To není náhoda. Lauscher si pamatuje, co zaměňuješ, a vrací to, dokud to nesedí – bez bodů, bez ukazatelů, úplně mimochodem.
        </p>

        <h3>Co se přitom děje na pozadí</h3>
        <ul class="article-steps-list">
          <li><strong>Nejdřív krátká pauza:</strong> Zaměněný prvek se nikdy nevrátí hned, ale nejdřív po 2–3 úlohách. Musíš ho tak opravdu znovu poznat, a ne si jen vybavit poslední odpověď.</li>
          <li><strong>Potom s rostoucím odstupem:</strong> Po první správné odpovědi čeká 5–8 úloh, potom 8–11. Každý odstup je o něco větší – přesně tak putují znalosti do dlouhodobé paměti.</li>
          <li><strong>Dokud to opravdu nesedí:</strong> Za naučené se považuje až po 2 správných odpovědích hned napoprvé. Po několika záměnách jsou potřeba 3.</li>
          <li><strong>I druhá strana:</strong> Jednou přijde na řadu i mylně zvolená odpověď. Záměna má vždycky dvě strany – procvičíš obě.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>V cvičném kole to může vypadat takto:</strong></div>
          <div>Úloha 4: Malou sextu považuješ za velkou. ✗</div>
          <div>Úloha 7: Malá sexta se vrací – tentokrát správně. ✓</div>
          <div>Úloha 8: Pro srovnání jednou zazní velká sexta.</div>
          <div>Úloha 14: Ještě jednou malá sexta – zase správně. ✓ Naučeno!</div>
        </div>

        <h3>V průběhu dnů: váhy slabých míst</h3>
        <p>
          Paměť probíhajícího cvičného kola platí jen, dokud je aplikace otevřená. Aby obtížné věci po restartu prostě nezmizely, vytváří Lauscher navíc malé <strong>váhy slabých míst</strong>: každá chyba váhu prvku zvýší, každá správná odpověď hned napoprvé ji sníží. Při úplně běžném náhodném výběru se tak obtížní kandidáti vylosují až čtyřikrát častěji.
        </p>
        <p>
          A protože pokrok je skutečný, váhy samy blednou: po čtyřech dnech se stará chyba počítá už jen napůl. Co už mezitím umíš, se tedy automaticky vrátí do běžného průměru.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Kde to působí</h5>
            <p>Ve všech cvičeních s pevnými odpověďmi: intervaly, akordy, stupně kadencí, mody, solmizace, čtení not, druhy taktu a frekvenční pásma.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Kde schválně ne</h5>
            <p>Ve zkouškách zůstává všechno spravedlivě náhodné a v režimu Jen poslech se nic nehodnotí. Váhy jsou uložené jen místně ve tvém zařízení a přenesou se s sebou, když si zálohuješ profil.</p>
          </div>
        </div>

        <h3>Proč to tak dobře funguje</h3>
        <ul class="article-steps-list">
          <li><strong>Opakování rozložené v čase:</strong> Křivku zapomínání popsal už v 19. století Hermann Ebbinghaus. Výzkum paměti od té doby znovu a znovu potvrzuje: co opakujeme s rostoucími přestávkami, si pamatujeme mnohem déle než látku nabiflovanou najednou.</li>
          <li><strong>Vybavovat místo pouhého poslechu:</strong> Každé opakování je malý test. Aktivní vzpomínání upevní stopu v paměti víc než další pouhý poslech.</li>
          <li><strong>Potom poslouchat dál jen tak při něčem:</strong> Nejlépe asi funguje obojí dohromady. Po cvičení zapni „Jen poslech“ a nech stejné zvuky hrát ještě pár minut, zatímco děláš něco jiného.</li>
          <li><strong>Kontrast brousí ucho:</strong> Když slyšíš podobné zvuky přímo proti sobě, naučí se tvé ucho právě ten rozdíl, na kterém záleží.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: typická záměna</h4>
          <p>Malou a velkou sextu dělí jen jediný půltón. Poslechni si obě po sobě a všímej si barvy: měkká a teskná – nebo otevřená a zářivá?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Malá sexta</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Velká sexta</button>
          </div>
        </div>

        <h3>Jak z toho vytěžit co nejvíc</h3>
        <ul class="article-steps-list">
          <li><strong>Chybu jen tak neodklepni:</strong> Po nesprávné odpovědi použij tlačítka pro srovnání A/B a oba zvuky si vědomě poslechni.</li>
          <li><strong>Raději krátce a často:</strong> Několik krátkých cvičení rozložených do týdne se dokonale hodí k rostoucím odstupům.</li>
          <li><strong>Poslouchat místo hádat:</strong> Upřímná chyba pomůže víc než šťastná trefa – ukáže přesně, kde tvé ucho ještě potřebuje potravu.</li>
        </ul>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Sistemli öğrenme</span>
        <h2>Hataların, kişisel çalışma planındır</h2>
        <p class="article-lead">
          Belki fark etmişsindir: küçük altılıyı büyük altılıyla karıştırdın ve birkaç soru sonra aynı küçük altılı yeniden karşına çıkıyor. Bu tesadüf değil. Lauscher neleri karıştırdığını aklında tutar ve oturana kadar geri getirir – puan yok, sayaç yok, sessizce arka planda.
        </p>

        <h3>Arka planda neler oluyor</h3>
        <ul class="article-steps-list">
          <li><strong>Önce kısa bir mola:</strong> Karıştırılan öğe hiçbir zaman hemen geri gelmez, en erken 2–3 soru sonra gelir. Böylece son cevabı hatırlamakla yetinmez, onu gerçekten tanımak zorunda kalırsın.</li>
          <li><strong>Sonra giderek artan aralıklarla:</strong> İlk doğru cevaptan sonra 5–8 soru, ardından 8–11 soru bekler. Her aralık biraz daha uzundur – bilgi tam da böyle uzun süreli belleğe geçer.</li>
          <li><strong>Gerçekten oturana kadar:</strong> Bir öğe ancak ilk denemede 2 kez doğru bilindiğinde tamam sayılır. Birkaç kez karıştırdıysan 3 kez gerekir.</li>
          <li><strong>Diğer taraf da:</strong> Yanlışlıkla seçtiğin cevap da bir kez gelir. Her karıştırmanın iki tarafı vardır – ikisini de çalışırsın.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Bir oturumda şöyle görünebilir:</strong></div>
          <div>Soru 4: Küçük altılıyı büyük altılı sanıyorsun. ✗</div>
          <div>Soru 7: Küçük altılı geri geliyor – bu kez doğru. ✓</div>
          <div>Soru 8: Karşılaştırma için bir kez büyük altılı çalıyor.</div>
          <div>Soru 14: Küçük altılı bir kez daha – yine doğru. ✓ Oturdu!</div>
        </div>

        <h3>Günler boyunca: zayıf nokta ağırlıkların</h3>
        <p>
          Oturum belleği yalnızca uygulama açıkken çalışır. Zor öğelerin yeniden başlatmadan sonra kaybolmaması için Lauscher ayrıca küçük <strong>zayıf nokta ağırlıkları</strong> tutar: her hata bir öğenin ağırlığını artırır, ilk denemedeki her doğru cevap azaltır. Normal rastgele seçimde zor öğeler böylece dört kata kadar daha sık çıkar.
        </p>
        <p>
          İlerleme gerçek olduğu için ağırlıklar kendiliğinden zayıflar: dört gün sonra eski bir hata yalnızca yarı değerindedir. Bu arada öğrendiklerin kendiliğinden normal havuza döner.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Nerede etkili</h5>
            <p>Sabit cevap seçenekli tüm alıştırmalarda: aralıklar, akorlar, kadans dereceleri, modlar, solfej, nota okuma, ölçüler ve frekans bantları.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Bilerek nerede değil</h5>
            <p>Sınavlar adil biçimde rastgele kalır, Yalnızca dinle modu değerlendirilmez. Ağırlıklar yalnızca cihazında yerel olarak saklanır ve profil yedeğine dahil edilir.</p>
          </div>
        </div>

        <h3>Neden bu kadar iyi işliyor</h3>
        <ul class="article-steps-list">
          <li><strong>Aralıklı tekrar:</strong> Hermann Ebbinghaus unutma eğrisini daha 19. yüzyılda tanımladı. Bellek araştırmaları o zamandan beri bunu defalarca doğruluyor: giderek artan aralıklarla tekrarlanan şey, tek seferde çalışılandan çok daha uzun süre akılda kalır.</li>
          <li><strong>Yeniden dinlemek yerine hatırlamak:</strong> Her tekrar küçük bir sınavdır. Aktif olarak hatırlamak, bellekteki izi yalnızca yeniden dinlemekten daha çok güçlendirir.</li>
          <li><strong>Ardından arka planda dinlemeye devam etmek:</strong> İkisi birlikte muhtemelen en iyi sonucu verir. Çalıştıktan sonra “Sadece Dinle”yi aç ve sen başka bir şey yaparken aynı sesler birkaç dakika daha çalsın.</li>
          <li><strong>Karşıtlık kulağı keskinleştirir:</strong> Benzer sesleri yan yana duymak, kulağına tam da önemli olan farkı öğretir.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Dinleme testi: klasik bir karıştırma</h4>
          <p>Küçük ve büyük altılı arasında yalnızca yarım ses fark vardır. İkisini art arda dinle ve renge dikkat et: yumuşak ve özlemli mi – yoksa açık ve parlak mı?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Küçük altılı</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Büyük altılı</button>
          </div>
        </div>

        <h3>En iyi nasıl yararlanırsın</h3>
        <ul class="article-steps-list">
          <li><strong>Hataları geçiştirme:</strong> Yanlış cevaptan sonra A/B karşılaştırma düğmelerini kullan ve iki sesi bilinçli olarak dinle.</li>
          <li><strong>Kısa ve sık:</strong> Haftaya yayılmış birkaç kısa oturum, artan aralıklara mükemmel uyar.</li>
          <li><strong>Tahmin etme, dinle:</strong> Dürüst bir hata, şanslı bir tahminden daha çok işe yarar – kulağının hâlâ nerede beslenmeye ihtiyacı olduğunu tam olarak gösterir.</li>
        </ul>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Навчання з системою</span>
        <h2>Твої помилки – це твій особистий план занять</h2>
        <p class="article-lead">
          Можливо, ти вже помітив: щойно ти сплутав малу сексту з великою, а через кілька завдань та сама мала секста з’являється знову. Це не випадковість. Lauscher запам’ятовує, що ти плутаєш, і повертає це, доки воно не закріпиться, – без балів, без лічильників, тихо у фоні.
        </p>

        <h3>Що відбувається у фоні</h3>
        <ul class="article-steps-list">
          <li><strong>Спершу коротка пауза:</strong> Сплутаний елемент ніколи не повертається одразу, а щонайменше через 2–3 завдання. Так тобі доводиться справді його впізнати, а не просто пригадати останню відповідь.</li>
          <li><strong>Потім із дедалі більшими інтервалами:</strong> Після першої правильної відповіді минає 5–8 завдань, потім 8–11. Кожен проміжок трохи довший – саме так знання переходить у довготривалу пам’ять.</li>
          <li><strong>Доки справді не закріпиться:</strong> Елемент вважається засвоєним лише після 2 влучань з першої спроби. Якщо ти плутав його кілька разів, потрібно 3.</li>
          <li><strong>І з іншого боку:</strong> Відповідь, яку ти обрав помилково, теж з’явиться один раз. Кожна плутанина має дві сторони – ти тренуєш обидві.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Так це може виглядати за одне заняття:</strong></div>
          <div>Завдання 4: ти чуєш малу сексту як велику. ✗</div>
          <div>Завдання 7: мала секста повертається – цього разу правильно. ✓</div>
          <div>Завдання 8: для порівняння один раз звучить велика секста.</div>
          <div>Завдання 14: ще раз мала секста – знову правильно. ✓ Засвоєно!</div>
        </div>

        <h3>Протягом днів: твої ваги слабких місць</h3>
        <p>
          Пам’ять заняття працює лише, поки застосунок відкритий. Щоб складні елементи не губилися після перезапуску, Lauscher також веде невеликі <strong>ваги слабких місць</strong>: кожна помилка збільшує вагу елемента, кожне влучання з першої спроби зменшує її. Під час звичайного випадкового вибору складні елементи таким чином випадають аж учетверо частіше.
        </p>
        <p>
          А оскільки прогрес справжній, ваги слабшають самі: через чотири дні стара помилка важить лише наполовину. Те, що ти тим часом засвоїв, саме повертається до звичайного набору.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Де це діє</h5>
            <p>У всіх вправах із фіксованими варіантами відповіді: інтервали, акорди, ступені каденцій, лади, сольфеджіо, читання нот, розміри й частотні смуги.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Де свідомо ні</h5>
            <p>Іспити залишаються чесно випадковими, а режим «Лише слухати» не оцінюється. Ваги зберігаються лише локально на твоєму пристрої і входять до резервної копії профілю.</p>
          </div>
        </div>

        <h3>Чому це так добре працює</h3>
        <ul class="article-steps-list">
          <li><strong>Інтервальне повторення:</strong> Герман Еббінгауз описав криву забування ще в XIX столітті. Відтоді дослідження пам’яті знову й знову це підтверджують: те, що повторюєш із дедалі більшими проміжками, пам’ятаєш набагато довше, ніж вивчене за один раз.</li>
          <li><strong>Пригадувати замість переслуховувати:</strong> Кожне повторення – маленький тест. Активне пригадування зміцнює слід у пам’яті сильніше, ніж просте переслуховування.</li>
          <li><strong>Потім слухати далі у фоні:</strong> Найкраще, мабуть, діє поєднання обох способів. Після вправ увімкни «Лише слухати», і нехай ті самі звуки лунають ще кілька хвилин, поки ти робиш щось інше.</li>
          <li><strong>Контраст загострює слух:</strong> Схожі звуки, почуті поруч, навчають твоє вухо саме тієї різниці, яка має значення.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Тест на слух: класична плутанина</h4>
          <p>Мала й велика секста відрізняються лише на півтон. Прослухай обидві поспіль і зверни увагу на забарвлення: м’яке й тужливе – чи відкрите й світле?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Мала секста</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Велика секста</button>
          </div>
        </div>

        <h3>Як отримати з цього максимум</h3>
        <ul class="article-steps-list">
          <li><strong>Не проскакуй помилки:</strong> Після неправильної відповіді скористайся кнопками порівняння A/B і свідомо прослухай обидва звуки.</li>
          <li><strong>Коротко й часто:</strong> Кілька коротких занять, розподілених на тиждень, ідеально пасують до зростаючих інтервалів.</li>
          <li><strong>Слухай, а не вгадуй:</strong> Чесна помилка допомагає більше, ніж щасливе влучання, – вона точно показує, де твоєму вуху ще потрібна практика.</li>
        </ul>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">منظم سیکھنا</span>
        <h2>آپ کی غلطیاں آپ کا ذاتی مشق کا منصوبہ ہیں</h2>
        <p class="article-lead">
          شاید آپ نے دیکھا ہو: آپ نے ابھی چھوٹے سکستھ کو بڑا سمجھا، اور چند سوالوں بعد وہی چھوٹا سکستھ پھر سامنے آ جاتا ہے۔ یہ اتفاق نہیں۔ Lauscher یاد رکھتا ہے کہ آپ کیا الجھاتے ہیں اور اسے تب تک واپس لاتا ہے جب تک وہ پکا نہ ہو جائے – نہ پوائنٹس، نہ گنتی، خاموشی سے پس منظر میں۔
        </p>

        <h3>پس منظر میں کیا ہوتا ہے</h3>
        <ul class="article-steps-list">
          <li><strong>پہلے مختصر وقفہ:</strong> الجھی ہوئی چیز کبھی فوراً واپس نہیں آتی، بلکہ کم از کم 2–3 سوالوں بعد۔ یوں آپ کو اسے واقعی پہچاننا پڑتا ہے، صرف پچھلا جواب یاد کرنا کافی نہیں ہوتا۔</li>
          <li><strong>پھر بڑھتے ہوئے وقفوں سے:</strong> پہلے درست جواب کے بعد 5–8 سوال، پھر 8–11 سوال انتظار ہوتا ہے۔ ہر وقفہ تھوڑا لمبا ہوتا ہے – علم بالکل اسی طرح طویل مدتی یادداشت میں جاتا ہے۔</li>
          <li><strong>جب تک واقعی پکا نہ ہو:</strong> کوئی چیز تبھی مکمل سمجھی جاتی ہے جب وہ پہلی کوشش میں 2 بار درست ہو۔ اگر آپ نے اسے کئی بار الجھایا ہو تو 3 بار۔</li>
          <li><strong>دوسرا پہلو بھی:</strong> جو جواب آپ نے غلطی سے چنا تھا، وہ بھی ایک بار آتا ہے۔ ہر الجھن کے دو پہلو ہوتے ہیں – آپ دونوں کی مشق کرتے ہیں۔</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>ایک نشست میں یہ کچھ یوں ہو سکتا ہے:</strong></div>
          <div>سوال 4: آپ چھوٹے سکستھ کو بڑا سکستھ سنتے ہیں۔ ✗</div>
          <div>سوال 7: چھوٹا سکستھ واپس آتا ہے – اس بار درست۔ ✓</div>
          <div>سوال 8: موازنے کے لیے ایک بار بڑا سکستھ بجتا ہے۔</div>
          <div>سوال 14: ایک بار پھر چھوٹا سکستھ – پھر درست۔ ✓ پکا ہو گیا!</div>
        </div>

        <h3>دنوں کے دوران: آپ کی کمزوری کے وزن</h3>
        <p>
          نشست کی یادداشت صرف تب تک کام کرتی ہے جب تک ایپ کھلی ہو۔ تاکہ مشکل چیزیں دوبارہ شروع کرنے کے بعد گم نہ ہوں، Lauscher چھوٹے چھوٹے <strong>کمزوری کے وزن</strong> بھی رکھتا ہے: ہر غلطی کسی چیز کا وزن بڑھاتی ہے، پہلی کوشش میں ہر درست جواب اسے کم کرتا ہے۔ عام بے ترتیب انتخاب میں مشکل چیزیں یوں چار گنا تک زیادہ آتی ہیں۔
        </p>
        <p>
          اور چونکہ ترقی حقیقی ہوتی ہے، وزن خود بخود کم ہوتے جاتے ہیں: چار دن بعد پرانی غلطی صرف آدھی گنی جاتی ہے۔ جو آپ نے اس دوران سیکھ لیا، وہ خود عام ذخیرے میں لوٹ جاتا ہے۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>یہ کہاں کام کرتا ہے</h5>
            <p>مقررہ جوابات والی تمام مشقوں میں: وقفے، کورڈز، کیڈنس کے درجے، موڈز، سولفیج، نوٹ پڑھنا، تال کے پیمانے اور فریکوئنسی بینڈ۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>جان بوجھ کر کہاں نہیں</h5>
            <p>امتحان منصفانہ طور پر بے ترتیب رہتے ہیں، اور صرف سننے کا موڈ جانچا نہیں جاتا۔ وزن صرف آپ کے آلے پر مقامی طور پر محفوظ ہوتے ہیں اور پروفائل بیک اپ میں شامل ہوتے ہیں۔</p>
          </div>
        </div>

        <h3>یہ اتنا اچھا کیوں کام کرتا ہے</h3>
        <ul class="article-steps-list">
          <li><strong>وقفے وقفے سے دہرانا:</strong> ہرمن ایبنگ ہاؤس نے انیسویں صدی میں ہی بھولنے کا خم بیان کیا تھا۔ تب سے یادداشت کی تحقیق بار بار اس کی تصدیق کرتی ہے: جو چیز بڑھتے وقفوں سے دہرائی جائے، وہ ایک ہی بار میں رٹی گئی چیز سے کہیں زیادہ دیر یاد رہتی ہے۔</li>
          <li><strong>دوبارہ سننے کے بجائے یاد کرنا:</strong> ہر دہرائی ایک چھوٹا سا امتحان ہے۔ فعال طور پر یاد کرنا یادداشت کے نشان کو محض دوبارہ سننے سے زیادہ مضبوط کرتا ہے۔</li>
          <li><strong>اس کے بعد ساتھ ساتھ سنتے رہنا:</strong> غالباً دونوں مل کر سب سے اچھا کام کرتے ہیں۔ مشق کے بعد «صرف سنیں» آن کریں اور کوئی اور کام کرتے ہوئے یہی آوازیں چند منٹ مزید چلنے دیں۔</li>
          <li><strong>تضاد کان کو تیز کرتا ہے:</strong> ملتی جلتی آوازیں ساتھ ساتھ سننے سے آپ کا کان وہی فرق سیکھتا ہے جو اہم ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>سننے کا امتحان: ایک عام الجھن</h4>
          <p>چھوٹا اور بڑا سکستھ صرف آدھے سُر کا فرق رکھتے ہیں۔ دونوں کو یکے بعد دیگرے سنیں اور رنگ پر دھیان دیں: نرم اور اداس – یا کھلا اور روشن؟</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ چھوٹا سکستھ</button>
            <button class="btn-tool" data-play-int-asc="9">▶ بڑا سکستھ</button>
          </div>
        </div>

        <h3>اس سے زیادہ سے زیادہ فائدہ کیسے اٹھائیں</h3>
        <ul class="article-steps-list">
          <li><strong>غلطیوں کو نظر انداز نہ کریں:</strong> غلط جواب کے بعد A/B موازنے کے بٹن استعمال کریں اور دونوں آوازیں دھیان سے سنیں۔</li>
          <li><strong>مختصر اور بار بار:</strong> ہفتے بھر میں پھیلی چند مختصر نشستیں بڑھتے وقفوں کے ساتھ بالکل موزوں ہیں۔</li>
          <li><strong>اندازے کے بجائے سنیں:</strong> ایک ایماندار غلطی خوش قسمت اندازے سے زیادہ مدد کرتی ہے – یہ ٹھیک ٹھیک دکھاتی ہے کہ آپ کے کان کو ابھی کہاں مشق کی ضرورت ہے۔</li>
        </ul>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تعلّم منظّم</span>
        <h2>أخطاؤك هي خطة تمرينك الشخصية</h2>
        <p class="article-lead">
          ربما لاحظت ذلك: خلطتَ للتوّ بين السادسة الصغيرة والكبيرة، وبعد بضع مهام تظهر السادسة الصغيرة نفسها من جديد. هذا ليس صدفة. يتذكّر Lauscher ما تخلط بينه ويعيده حتى يترسّخ – بلا نقاط ولا عدّادات، بهدوء في الخلفية.
        </p>

        <h3>ما الذي يحدث في الخلفية</h3>
        <ul class="article-steps-list">
          <li><strong>أولاً استراحة قصيرة:</strong> لا يعود العنصر الذي خلطتَ فيه فوراً أبداً، بل بعد 2–3 مهام على الأقل. هكذا عليك أن تتعرّف عليه فعلاً، لا أن تتذكّر الإجابة الأخيرة فحسب.</li>
          <li><strong>ثم بفواصل متزايدة:</strong> بعد أول إجابة صحيحة ينتظر 5–8 مهام، ثم 8–11. كل فاصل أطول قليلاً – وهكذا بالضبط تنتقل المعرفة إلى الذاكرة طويلة المدى.</li>
          <li><strong>حتى يترسّخ فعلاً:</strong> لا يُعدّ العنصر متقناً إلا بعد إصابتين من المحاولة الأولى. وإن خلطتَ فيه عدة مرات، فثلاث إصابات.</li>
          <li><strong>والجانب الآخر أيضاً:</strong> الإجابة التي اخترتها خطأً تظهر مرة واحدة أيضاً. لكل خلط جانبان – وأنت تتمرّن على كليهما.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>هكذا قد يبدو الأمر في جلسة واحدة:</strong></div>
          <div>المهمة 4: تسمع السادسة الصغيرة على أنها <span class="k-nowrap">كبيرة. ✗</span></div>
          <div>المهمة 7: تعود السادسة الصغيرة – وهذه المرة <span class="k-nowrap">صحيح. ✓</span></div>
          <div>المهمة 8: للمقارنة تُعزف السادسة الكبيرة مرة واحدة.</div>
          <div>المهمة 14: السادسة الصغيرة مرة أخرى – صحيح <span class="k-nowrap">مجدداً. ✓ ترسّخت!</span></div>
        </div>

        <h3>عبر الأيام: أوزان نقاط ضعفك</h3>
        <p>
          ذاكرة الجلسة تعمل فقط ما دام التطبيق مفتوحاً. ولكي لا تضيع العناصر الصعبة بعد إعادة التشغيل، يحتفظ Lauscher أيضاً بـ<strong>أوزان صغيرة لنقاط الضعف</strong>: كل خطأ يزيد وزن العنصر، وكل إصابة من المحاولة الأولى تقلّله. وفي الاختيار العشوائي العادي تظهر العناصر الصعبة بذلك حتى أربع مرات أكثر.
        </p>
        <p>
          ولأن التقدّم حقيقي، تضعف الأوزان من تلقاء نفسها: بعد أربعة أيام لا يُحسب الخطأ القديم إلا بنصف قيمته. وما أتقنته في الأثناء يعود تلقائياً إلى المجموعة العادية.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>أين يعمل ذلك</h5>
            <p>في جميع التمارين ذات الإجابات الثابتة: المسافات، والأكوردات، ودرجات القفلات، والمقامات الكنسية (الأنماط)، والصولفيج، وقراءة النوتة، والموازين، ونطاقات التردد.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>أين لا يعمل عن قصد</h5>
            <p>تبقى الاختبارات عشوائية بإنصاف، ولا يُقيَّم وضع الاستماع فقط. تُحفظ الأوزان محلياً على جهازك فقط وتدخل في النسخة الاحتياطية للملف الشخصي.</p>
          </div>
        </div>

        <h3>لماذا ينجح ذلك بهذا الشكل</h3>
        <ul class="article-steps-list">
          <li><strong>التكرار المتباعد:</strong> وصف هيرمان إبنغهاوس منحنى النسيان منذ القرن التاسع عشر. ومنذ ذلك الحين تؤكّد أبحاث الذاكرة ذلك مراراً: ما تكرّره بفواصل متزايدة تتذكّره أطول بكثير مما تحفظه دفعة واحدة.</li>
          <li><strong>الاستدعاء بدل إعادة الاستماع:</strong> كل تكرار اختبار صغير. الاستدعاء النشط يقوّي أثر الذاكرة أكثر من مجرد إعادة الاستماع.</li>
          <li><strong>ثم مواصلة الاستماع في الخلفية:</strong> الأرجح أن الجمع بين الأمرين هو الأنجع. بعد التمرين فعّل «استماع فقط» ودع الأصوات نفسها تعمل بضع دقائق أخرى بينما تفعل شيئًا آخر.</li>
          <li><strong>التباين يشحذ الأذن:</strong> سماع أصوات متشابهة جنباً إلى جنب يعلّم أذنك بالضبط الفرق الذي يهمّ.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>اختبار سمعي: خلط شائع</h4>
          <p>الفرق بين السادسة الصغيرة والكبيرة نصف درجة فقط. استمع إليهما متتاليتين وانتبه إلى اللون: ناعم وحنين – أم منفتح ومشرق؟</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ السادسة الصغيرة</button>
            <button class="btn-tool" data-play-int-asc="9">▶ السادسة الكبيرة</button>
          </div>
        </div>

        <h3>كيف تستفيد من ذلك إلى أقصى حد</h3>
        <ul class="article-steps-list">
          <li><strong>لا تتجاوز الأخطاء:</strong> بعد إجابة خاطئة استخدم أزرار المقارنة A/B واستمع إلى الصوتين بوعي.</li>
          <li><strong>قصير ومتكرّر:</strong> بضع جلسات قصيرة موزّعة على الأسبوع تناسب الفواصل المتزايدة تماماً.</li>
          <li><strong>استمع بدل أن تخمّن:</strong> الخطأ الصادق يفيد أكثر من التخمين المحظوظ – فهو يبيّن بدقة أين ما زالت أذنك تحتاج إلى تمرين.</li>
        </ul>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lär dig med system</span>
        <h2>Dina fel är din personliga övningsplan</h2>
        <p class="article-lead">
          Kanske har du redan märkt det: om du nyss tog en liten sext för en stor dyker just den lilla sexten upp igen några uppgifter senare. Det är ingen slump. Lauscher minns vad du blandar ihop och tar tillbaka det tills det sitter, utan poäng, utan visning, helt i förbigående.
        </p>

        <h3>Vad som händer i bakgrunden</h3>
        <ul class="article-steps-list">
          <li><strong>Först en kort paus:</strong> Något du har blandat ihop kommer aldrig tillbaka direkt, utan tidigast 2–3 uppgifter senare. Då måste du verkligen känna igen det i stället för att bara minnas det senaste svaret.</li>
          <li><strong>Sedan med växande avstånd:</strong> Efter den första träffen väntar det 5–8 uppgifter, därefter 8–11. Varje avstånd är lite större, och just så vandrar kunskap in i långtidsminnet.</li>
          <li><strong>Tills det verkligen sitter:</strong> Först efter 2 träffar på första försöket räknas det som inlärt. Har du blandat ihop det flera gånger krävs 3.</li>
          <li><strong>Även motparten:</strong> Svaret du valde av misstag kommer också en gång. En förväxling har alltid två sidor, och du övar båda.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Så kan det se ut under en övningsomgång:</strong></div>
          <div>Uppgift 4: Du tar den lilla sexten för en stor. ✗</div>
          <div>Uppgift 7: Den lilla sexten kommer igen, den här gången rätt. ✓</div>
          <div>Uppgift 8: Som jämförelse hörs den stora sexten en gång.</div>
          <div>Uppgift 14: Den lilla sexten en gång till, rätt igen. ✓ Inlärt!</div>
        </div>

        <h3>Dag för dag: dina svaghetsvikter</h3>
        <p>
          Minnet för den pågående övningsomgången gäller bara så länge appen är öppen. För att det svåra inte bara ska försvinna efter en omstart sparar Lauscher dessutom små <strong>svaghetsvikter</strong>: varje fel höjer vikten, varje träff på första försöket sänker den. I det vanliga slumpurvalet kommer svåra kandidater därför upp till fyra gånger så ofta.
        </p>
        <p>
          Och eftersom framsteg är på riktigt bleknar vikterna av sig själva: efter fyra dagar räknas ett gammalt fel bara hälften så mycket. Det du har lärt dig glider alltså automatiskt tillbaka till det normala.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Där det fungerar</h5>
            <p>I alla övningar med fasta svar: intervall, ackord, kadenssteg, modus, solfège, notläsning, taktarter och frekvensband.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Där det medvetet inte används</h5>
            <p>I prov är allt rättvist slumpat, och i läget Bara lyssna bedöms ingenting. Vikterna finns bara lokalt på din enhet och följer med när du säkerhetskopierar din profil.</p>
          </div>
        </div>

        <h3>Varför det fungerar så bra</h3>
        <ul class="article-steps-list">
          <li><strong>Utspridd repetition:</strong> Redan Hermann Ebbinghaus beskrev glömskekurvan på 1800-talet. Sedan dess har minnesforskningen bekräftat det gång på gång: det vi repeterar med växande pauser minns vi mycket längre än det vi pluggar i ett svep.</li>
          <li><strong>Plocka fram i stället för att bara lyssna:</strong> Varje repetition är ett litet test. Att aktivt minnas stärker spåret i minnet mer än att bara höra igen.</li>
          <li><strong>Lyssna sedan vidare vid sidan av:</strong> De två fungerar troligen bäst tillsammans. Slå på ”Bara lyssna” efter övningen och låt samma klanger spela några minuter till medan du gör något annat.</li>
          <li><strong>Kontrast skärper örat:</strong> När du hör liknande klanger direkt mot varandra lär sig örat precis den skillnad som är viktig.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyssningstest: en typisk förväxling</h4>
          <p>Liten och stor sext skiljer sig bara med en halvton. Hör båda efter varandra och lyssna på färgen: mjuk och vemodig, eller öppen och strålande?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Liten sext</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Stor sext</button>
          </div>
        </div>

        <h3>Så får du ut mest</h3>
        <ul class="article-steps-list">
          <li><strong>Klicka inte bort fel:</strong> Använd A/B-knapparna för att jämföra efter ett felaktigt svar, och lyssna medvetet på båda klangerna.</li>
          <li><strong>Hellre kort och ofta:</strong> Flera korta pass utspridda över veckan passar perfekt ihop med de växande avstånden.</li>
          <li><strong>Lyssna i stället för att gissa:</strong> Ett ärligt fel hjälper mer än en lyckträff. Det visar precis var örat behöver mer näring.</li>
        </ul>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Μάθηση με σύστημα</span>
        <h2>Τα λάθη σου είναι το προσωπικό σου πρόγραμμα εξάσκησης</h2>
        <p class="article-lead">
          Ίσως το έχεις ήδη προσέξει: μόλις μπέρδεψες μια μικρή έκτη με μια μεγάλη και λίγες ερωτήσεις αργότερα εμφανίζεται ξανά ακριβώς αυτή η μικρή έκτη. Δεν είναι τυχαίο. Ο Lauscher θυμάται τι μπερδεύεις και το ξαναφέρνει μέχρι να το μάθεις, χωρίς πόντους και χωρίς μετρητές, ήσυχα στο παρασκήνιο.
        </p>

        <h3>Τι συμβαίνει στο παρασκήνιο</h3>
        <ul class="article-steps-list">
          <li><strong>Πρώτα ένα μικρό διάλειμμα:</strong> Κάτι που μπέρδεψες δεν επιστρέφει ποτέ αμέσως, αλλά το νωρίτερο μετά από 2–3 ερωτήσεις. Έτσι πρέπει πραγματικά να το αναγνωρίσεις και όχι απλώς να θυμηθείς την τελευταία σου απάντηση.</li>
          <li><strong>Μετά με όλο και μεγαλύτερες αποστάσεις:</strong> Μετά την πρώτη σωστή απάντηση περιμένει 5–8 ερωτήσεις και ύστερα 8–11. Κάθε απόσταση είναι λίγο μεγαλύτερη. Έτσι ακριβώς περνά η γνώση στη μακρόχρονη μνήμη.</li>
          <li><strong>Μέχρι να μείνει στ’ αλήθεια:</strong> Θεωρείται ότι το έμαθες μετά από 2 σωστές απαντήσεις με την πρώτη. Αν το μπέρδεψες πολλές φορές, χρειάζονται 3.</li>
          <li><strong>Και η άλλη πλευρά:</strong> Μία φορά έρχεται και η απάντηση που διάλεξες κατά λάθος. Κάθε μπέρδεμα έχει δύο πλευρές και εξασκείς και τις δύο.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Έτσι μπορεί να μοιάζει μέσα σε έναν γύρο:</strong></div>
          <div>Ερώτηση 4: Ακούς τη μικρή έκτη σαν μεγάλη. ✗</div>
          <div>Ερώτηση 7: Η μικρή έκτη επιστρέφει, αυτή τη φορά σωστά. ✓</div>
          <div>Ερώτηση 8: Για αντίθεση παίζει μία φορά η μεγάλη έκτη.</div>
          <div>Ερώτηση 14: Η μικρή έκτη άλλη μία φορά, πάλι σωστά. ✓ Το έμαθες!</div>
        </div>

        <h3>Από μέρα σε μέρα: τα βάρη για τα δύσκολα σημεία</h3>
        <p>
          Η μνήμη για τον τρέχοντα γύρο κρατά μόνο όσο είναι ανοιχτή η εφαρμογή. Για να μη χαθούν τα δύσκολα μετά από μια επανεκκίνηση, ο Lauscher κρατά και μικρά <strong>βάρη για τα δύσκολα σημεία</strong>: κάθε λάθος ανεβάζει το βάρος, κάθε σωστή απάντηση με την πρώτη το κατεβάζει. Στην κανονική τυχαία επιλογή τα δύσκολα έρχονται τότε έως και τέσσερις φορές πιο συχνά.
        </p>
        <p>
          Και επειδή η πρόοδος είναι αληθινή, τα βάρη σβήνουν μόνα τους: μετά από τέσσερις μέρες ένα παλιό λάθος μετρά μόνο το μισό. Ό,τι έμαθες στο μεταξύ γυρίζει αυτόματα στο κανονικό ανακάτεμα.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Πού λειτουργεί</h5>
            <p>Σε κάθε άσκηση με συγκεκριμένες απαντήσεις: διαστήματα, συγχορδίες, βαθμίδες σε πτώσεις, τρόποι, σολφέζ, ανάγνωση νοτών, μέτρα και ζώνες συχνοτήτων.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Πού σκόπιμα δεν λειτουργεί</h5>
            <p>Οι εξετάσεις μένουν δίκαια τυχαίες και το «Μόνο ακρόαση» δεν βαθμολογείται. Τα βάρη μένουν μόνο τοπικά στη συσκευή σου και ταξιδεύουν μαζί με το αντίγραφο ασφαλείας του προφίλ.</p>
          </div>
        </div>

        <h3>Γιατί λειτουργεί τόσο καλά</h3>
        <ul class="article-steps-list">
          <li><strong>Επανάληψη σε αποστάσεις:</strong> Ο Hermann Ebbinghaus περιέγραψε την καμπύλη της λήθης ήδη από τον 19ο αιώνα. Από τότε η έρευνα για τη μνήμη την επιβεβαιώνει ξανά και ξανά: ό,τι επαναλαμβάνουμε με όλο και μεγαλύτερα διαλείμματα μένει πολύ περισσότερο από ό,τι μαθαίνουμε μονοκοπανιά.</li>
          <li><strong>Το να θυμάσαι αξίζει περισσότερο από το να ξανακούς:</strong> Κάθε επανάληψη είναι ένα μικρό τεστ. Όταν θυμάσαι ενεργά, το ίχνος στη μνήμη γίνεται πιο δυνατό από ό,τι αν απλώς ακούσεις κάτι ξανά.</li>
          <li><strong>Μετά συνέχισε να ακούς στο βάθος:</strong> Πιθανότατα τα δύο μαζί λειτουργούν καλύτερα. Μετά την εξάσκηση άνοιξε το «Μόνο ακρόαση» και άφησε τους ίδιους ήχους να παίζουν λίγα λεπτά ακόμα, ενώ κάνεις κάτι άλλο.</li>
          <li><strong>Η αντίθεση ακονίζει το αυτί:</strong> Όταν ακούς παρόμοιους ήχους τον έναν δίπλα στον άλλο, το αυτί σου μαθαίνει ακριβώς τη διαφορά που μετρά.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: ένα συνηθισμένο μπέρδεμα</h4>
          <p>Η μικρή και η μεγάλη έκτη απέχουν μόλις ένα ημιτόνιο. Άκουσέ τες τη μία μετά την άλλη και πρόσεξε το χρώμα: απαλή και μελαγχολική ή ανοιχτή και φωτεινή;</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Μικρή έκτη</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Μεγάλη έκτη</button>
          </div>
        </div>

        <h3>Πώς κερδίζεις τα περισσότερα</h3>
        <ul class="article-steps-list">
          <li><strong>Μην προσπερνάς τα λάθη:</strong> Μετά από μια λάθος απάντηση χρησιμοποίησε τα κουμπιά για τη σύγκριση A/B και άκου συνειδητά και τους δύο ήχους.</li>
          <li><strong>Λίγο και συχνά:</strong> Πολλοί μικροί γύροι μέσα στην εβδομάδα ταιριάζουν τέλεια με τις αποστάσεις που μεγαλώνουν.</li>
          <li><strong>Άκου, μη μαντεύεις:</strong> Ένα ειλικρινές λάθος βοηθά περισσότερο από μια τυχερή επιτυχία. Δείχνει ακριβώς πού θέλει ακόμη τροφή το αυτί σου.</li>
        </ul>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Oppimista järjestelmällisesti</span>
        <h2>Virheesi ovat oma harjoitussuunnitelmasi</h2>
        <p class="article-lead">
          Ehkä olet jo huomannut sen: luulit pientä sekstiä suureksi, ja muutaman kysymyksen päästä juuri sama pieni seksti tulee uudelleen vastaan. Se ei ole sattumaa. Lauscher muistaa, mitä sekoitat keskenään, ja tuo sitä takaisin, kunnes se jää mieleen – ilman pisteitä, ilman laskureita, hiljaa taustalla.
        </p>

        <h3>Mitä taustalla tapahtuu</h3>
        <ul class="article-steps-list">
          <li><strong>Ensin lyhyt tauko:</strong> Sekaannus ei koskaan palaa heti, vaan aikaisintaan 2–3 kysymyksen päästä. Silloin sinun täytyy todella tunnistaa se eikä vain muistaa edellistä vastaustasi.</li>
          <li><strong>Sitten yhä pidemmin välein:</strong> Ensimmäisen oikean vastauksen jälkeen tauko on 5–8 kysymystä, sitten 8–11. Jokainen väli on vähän edellistä pidempi – juuri näin tieto siirtyy pitkäkestoiseen muistiin.</li>
          <li><strong>Kunnes se todella pysyy:</strong> Tehtävä on opittu vasta, kun vastaat siihen kahdesti heti oikein. Jos sekoitit sen useita kertoja, tarvitaan kolme kertaa.</li>
          <li><strong>Myös toinen puoli:</strong> Vastaus, jonka valitsit vahingossa, tulee sekin kerran kysyttäväksi. Jokaisessa sekaannuksessa on kaksi puolta – harjoittelet molempia.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Näin se voi näkyä yhdessä harjoituksessa:</strong></div>
          <div>Kysymys 4: Kuulet pienen sekstin suurena sekstinä. ✗</div>
          <div>Kysymys 7: Pieni seksti palaa – tällä kertaa oikein. ✓</div>
          <div>Kysymys 8: Vertailuksi suuri seksti soi kerran.</div>
          <div>Kysymys 14: Pieni seksti vielä kerran – taas oikein. ✓ Opittu!</div>
        </div>

        <h3>Päivästä toiseen: heikkojen kohtien painotukset</h3>
        <p>
          Meneillään olevan harjoituksen muisti säilyy vain niin kauan kuin sovellus on auki. Jotta vaikeat tehtävät eivät katoaisi uudelleenkäynnistyksessä, Lauscher tallentaa lisäksi pieniä <strong>painotuksia heikoille kohdille</strong>: jokainen virhe nostaa tehtävän painoa ja jokainen heti oikein annettu vastaus laskee sitä. Tavallisessa satunnaisvalinnassa vaikeat tehtävät tulevat silloin jopa neljä kertaa useammin.
        </p>
        <p>
          Ja koska kehityt oikeasti, painotukset haalistuvat itsestään: neljän päivän päästä vanha virhe painaa enää puolet. Mitä olet tällä välin oppinut, palaa itsestään tavalliseen vaihteluun.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Missä se toimii</h5>
            <p>Kaikissa harjoituksissa, joissa on valmiit vastausvaihtoehdot: intervallit, soinnut, kadenssien asteet, moodit, solmisaatio, nuottien luku, tahtilajit ja taajuusalueet.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Missä se on tarkoituksella pois päältä</h5>
            <p>Kokeet arvotaan tasapuolisesti, eikä Vain kuuntelu -tilaa pisteytetä. Painotukset ovat vain omalla laitteellasi ja kulkevat mukana profiilin varmuuskopiossa.</p>
          </div>
        </div>

        <h3>Miksi tämä toimii niin hyvin</h3>
        <ul class="article-steps-list">
          <li><strong>Hajautettu kertaus:</strong> Hermann Ebbinghaus kuvasi unohtamiskäyrän jo 1800-luvulla. Muistitutkimus on sen jälkeen vahvistanut asian yhä uudelleen: mitä kertaamme pitenevin tauoin, pysyy mielessä paljon kauemmin kuin yhdellä kertaa päntätty.</li>
          <li><strong>Mieleen palauttaminen voittaa uudelleen kuuntelun:</strong> Jokainen kertaus on pieni testi. Aktiivinen muistaminen vahvistaa muistijälkeä enemmän kuin pelkkä uudelleen kuuleminen.</li>
          <li><strong>Kuuntele sitten vielä taustalla:</strong> Nämä kaksi toimivat luultavasti parhaiten yhdessä. Laita harjoittelun jälkeen ”Vain kuuntelu” päälle ja anna samojen sointien soida vielä muutama minuutti, kun teet jotain muuta.</li>
          <li><strong>Kontrasti terävöittää korvaa:</strong> Kun samankaltaiset soinnit kuulee aivan peräkkäin, korva oppii juuri sen eron, joka ratkaisee.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kuuntelukoe: tyypillinen sekaannus</h4>
          <p>Pienen ja suuren sekstin ero on vain yksi puolisävelaskel. Kuuntele molemmat peräkkäin ja keskity sävyyn: pehmeä ja haikea – vai avoin ja kirkas?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Pieni seksti</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Suuri seksti</button>
          </div>
        </div>

        <h3>Näin saat siitä eniten irti</h3>
        <ul class="article-steps-list">
          <li><strong>Älä ohita virheitä:</strong> Käytä väärän vastauksen jälkeen A/B-vertailun painikkeita ja kuuntele molemmat soinnit ajatuksella.</li>
          <li><strong>Lyhyesti ja usein:</strong> Monta lyhyttä harjoitushetkeä viikon mittaan sopii piteneviin väleihin täydellisesti.</li>
          <li><strong>Kuuntele, älä arvaa:</strong> Vilpitön virhe auttaa enemmän kuin onnekas osuma – se näyttää tarkasti, mitä korvasi vielä kaipaa.</li>
        </ul>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Aprender com sistema</span>
        <h2>Seus erros são seu plano de estudo pessoal</h2>
        <p class="article-lead">
          Talvez você já tenha notado: acabou de confundir uma sexta menor com uma sexta maior e, algumas perguntas depois, a mesma sexta menor aparece de novo. Não é coincidência. O Lauscher lembra o que você confunde e traz de volta até fixar, sem pontos, sem contadores, discretamente em segundo plano.
        </p>

        <h3>O que acontece nos bastidores</h3>
        <ul class="article-steps-list">
          <li><strong>Primeiro, uma pausa curta:</strong> um item confundido nunca volta logo em seguida, só 2–3 perguntas depois, no mínimo. Assim você precisa reconhecê-lo de verdade, e não só lembrar a última resposta.</li>
          <li><strong>Depois, intervalos cada vez maiores:</strong> após o primeiro acerto, ele espera 5–8 perguntas; depois, 8–11. Cada espera é um pouco mais longa, exatamente como o conhecimento passa para a memória de longo prazo.</li>
          <li><strong>Até fixar de verdade:</strong> só conta como aprendido depois de 2 acertos de primeira. Se você confundiu várias vezes, são necessários 3.</li>
          <li><strong>O outro lado também:</strong> a resposta que você escolheu por engano também aparece uma vez. Toda confusão tem dois lados, e você treina os dois.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Como isso pode ser em uma sessão:</strong></div>
          <div>Pergunta 4: você ouve a sexta menor como sexta maior. ✗</div>
          <div>Pergunta 7: a sexta menor volta, e desta vez você acerta. ✓</div>
          <div>Pergunta 8: para contrastar, a sexta maior toca uma vez.</div>
          <div>Pergunta 14: a sexta menor mais uma vez, e você acerta de novo. ✓ Aprendida!</div>
        </div>

        <h3>De um dia para o outro: os pesos dos seus pontos fracos</h3>
        <p>
          A memória da sessão atual só dura enquanto o app está aberto. Para que itens difíceis não sumam ao reiniciar, o Lauscher também guarda pequenos <strong>pesos de pontos fracos</strong>: cada erro aumenta o peso de um item, e cada acerto de primeira o diminui. No sorteio normal, os candidatos difíceis aparecem então até quatro vezes mais.
        </p>
        <p>
          E, como o progresso é real, os pesos diminuem sozinhos: depois de quatro dias, um erro antigo só conta metade. O que você já domina volta automaticamente à mistura normal.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Onde isso funciona</h5>
            <p>Em todos os exercícios com respostas fixas: intervalos, acordes, graus de cadência, modos, solfejo, leitura de notas, fórmulas de compasso e faixas de frequência.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Onde não funciona, de propósito</h5>
            <p>As provas continuam com sorteio justo, e o modo Só ouvir não é avaliado. Os pesos ficam só no seu aparelho e acompanham o backup do perfil.</p>
          </div>
        </div>

        <h3>Por que isso funciona tão bem</h3>
        <ul class="article-steps-list">
          <li><strong>Repetição espaçada:</strong> Hermann Ebbinghaus descreveu a curva do esquecimento já no século XIX. Desde então, a pesquisa sobre memória a confirmou muitas vezes: o que repetimos com pausas crescentes fica por muito mais tempo do que o que decoramos de uma vez.</li>
          <li><strong>Lembrar vale mais que ouvir de novo:</strong> cada repetição é um pequeno teste. Lembrar ativamente fortalece a memória mais que simplesmente ouvir outra vez.</li>
          <li><strong>Depois, continuar ouvindo ao fundo:</strong> os dois juntos provavelmente funcionam melhor. Depois de praticar, ative “Só ouvir” e deixe os mesmos sons tocando por mais alguns minutos enquanto você faz outra coisa.</li>
          <li><strong>O contraste afia o ouvido:</strong> ouvir sons parecidos lado a lado ensina ao ouvido exatamente a diferença que importa.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Teste de escuta: uma confusão típica</h4>
          <p>A sexta menor e a maior estão a só um semitom uma da outra. Ouça as duas em seguida e preste atenção na cor: suave e saudosa ou aberta e clara?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sexta menor</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sexta maior</button>
          </div>
        </div>

        <h3>Como aproveitar ao máximo</h3>
        <ul class="article-steps-list">
          <li><strong>Não passe correndo pelos erros:</strong> depois de uma resposta errada, use os botões de comparação A/B e ouça os dois sons com atenção.</li>
          <li><strong>Pouco e muitas vezes:</strong> várias sessões curtas ao longo da semana combinam perfeitamente com os intervalos crescentes.</li>
          <li><strong>Ouvir, não chutar:</strong> um erro sincero ajuda mais que um acerto na sorte: ele mostra exatamente do que seu ouvido ainda precisa.</li>
        </ul>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">仕組みで学ぶ</span>
        <h2>間違いは、自分だけの練習計画</h2>
        <p class="article-lead">
          もう気づいているかもしれません。さっき短6度を長6度と間違えたら、数問あとに、またその短6度が出てきます。偶然ではありません。Lauscherは間違えやすいものを覚えておき、身につくまで何度も出します。点数もカウンターもなく、裏側で静かに。
        </p>

        <h3>裏側で起きていること</h3>
        <ul class="article-steps-list">
          <li><strong>まず少し休む：</strong>間違えたものは、すぐには戻ってきません。早くても2〜3問あとです。前の答えを覚えているだけではなく、本当に聴き分ける必要があります。</li>
          <li><strong>それから間隔を広げる：</strong>1回正解すると5〜8問あと、次は8〜11問あとに出てきます。間隔は少しずつ長くなります。知識が長期記憶に移るのと、同じ仕組みです。</li>
          <li><strong>本当に身につくまで：</strong>2回、一発正解して、はじめて覚えたと数えます。何度も間違えたものは、3回必要です。</li>
          <li><strong>もう片方も：</strong>間違えて選んだほうの答えも、1回出てきます。間違いにはいつも2つの側があるので、両方を練習します。</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>1回の練習での例：</strong></div>
          <div>4問目：短6度を長6度と聴き間違える。✗</div>
          <div>7問目：短6度がもう一度。今度は正解。✓</div>
          <div>8問目：比べるために、長6度が1回出る。</div>
          <div>14問目：もう一度短6度。また正解。✓ 覚えた！</div>
        </div>

        <h3>日をまたいで：苦手の重み</h3>
        <p>
          1回の練習の記憶は、アプリを開いている間だけです。難しいものが再起動で消えてしまわないように、Lauscherは小さな<strong>苦手の重み</strong>も保存します。間違えるたびに重みが増え、一発正解するたびに減ります。ふつうのランダム出題では、難しいものが最大4倍の頻度で選ばれます。
        </p>
        <p>
          そして、上達は本物なので、重みは自然に薄れていきます。4日たつと、古い間違いの重みは半分になります。その間に身についたものは、自動的にふつうの出題へ戻ります。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>働くところ</h5>
            <p>答えの決まった、すべての練習：音程、コード、カデンツの和音の度数、モード、階名、音符読み、拍子、周波数帯域。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>あえて働かないところ</h5>
            <p>テストは公平なランダムのままで、「聴くだけ」は採点しません。重みは端末の中だけに保存され、プロフィールのバックアップに含まれます。</p>
          </div>
        </div>

        <h3>なぜ効くのか</h3>
        <ul class="article-steps-list">
          <li><strong>間隔をあけた反復：</strong>ヘルマン・エビングハウスは、19世紀にはもう忘却曲線を示していました。それ以来、記憶の研究が何度も確かめています。間をだんだん広げて繰り返したことは、一気に詰め込んだことより、ずっと長く残ります。</li>
          <li><strong>思い出すことは、聴き直すことより強い：</strong>繰り返しは、どれも小さなテストです。自分で思い出すほうが、ただもう一度聴くより、記憶を強くします。</li>
          <li><strong>そのあとは、流して聴き続ける：</strong>おそらく、両方を組み合わせるのがいちばん効果的です。練習のあとに「聴くだけ」をオンにして、ほかのことをしながら、同じ音をもう数分流しておきましょう。</li>
          <li><strong>対比が耳を鋭くする：</strong>似た響きを続けて聴くと、大切な違いそのものを耳が学びます。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>聴いて確かめる：よくある間違い</h4>
          <p>短6度と長6度の違いは、半音1つだけです。続けて聴いて、色に注目しましょう。やわらかく切ない？ それとも開いて明るい？</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ 短6度</button>
            <button class="btn-tool" data-play-int-asc="9">▶ 長6度</button>
          </div>
        </div>

        <h3>効果をいちばん高めるコツ</h3>
        <ul class="article-steps-list">
          <li><strong>間違いを飛ばさない：</strong>間違えたら、A/B比較のボタンで、2つの響きをじっくり聴き比べましょう。</li>
          <li><strong>短く、こまめに：</strong>1週間に分けた短い練習は、広がっていく間隔にぴったりです。</li>
          <li><strong>当てずっぽうより、聴く：</strong>正直な間違いは、まぐれ当たりより役に立ちます。耳にまだ何が必要かを、はっきり示してくれるからです。</li>
        </ul>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">체계적으로 배우기</span>
        <h2>틀린 문제가 바로 나만의 연습 계획이에요</h2>
        <p class="article-lead">
          벌써 눈치챘을지도 몰라요. 방금 단6도를 장6도로 잘못 들었다면, 바로 그 단6도가 몇 문제 뒤에 다시 나와요. 우연이 아니에요. Lauscher는 헷갈린 것을 기억해 두고 확실히 익힐 때까지 다시 가져와요. 점수도, 알림도 없이 조용히 해요.
        </p>

        <h3>뒤에서 일어나는 일</h3>
        <ul class="article-steps-list">
          <li><strong>먼저 짧은 쉼:</strong> 헷갈린 것은 바로 나오지 않고 빨라야 2–3문제 뒤에 나와요. 그래야 마지막 답을 떠올리는 것이 아니라 진짜로 알아들어야 해요.</li>
          <li><strong>그다음은 점점 넓게:</strong> 처음 맞히면 5–8문제, 그다음에는 8–11문제를 기다려요. 간격이 조금씩 넓어져요. 지식은 바로 이렇게 장기 기억으로 옮겨 가요.</li>
          <li><strong>확실히 익힐 때까지:</strong> 두 번을 한 번에 맞혀야 배운 것으로 쳐요. 여러 번 헷갈렸다면 세 번이 필요해요.</li>
          <li><strong>상대편도 함께:</strong> 잘못 고른 답도 한 번 나와요. 헷갈림에는 언제나 두 쪽이 있으니 둘 다 연습해요.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>연습에서는 이렇게 나올 수 있어요:</strong></div>
          <div>4번 문제: 단6도를 장6도로 들었어요. ✗</div>
          <div>7번 문제: 단6도가 다시 나와요. 이번에는 맞혔어요. ✓</div>
          <div>8번 문제: 견주어 보라고 장6도가 한 번 울려요.</div>
          <div>14번 문제: 또 단6도예요. 다시 맞혔어요. ✓ 익혔어요!</div>
        </div>

        <h3>며칠에 걸쳐: 약한 곳의 가중치</h3>
        <p>
          이번 연습의 기억은 앱이 열려 있는 동안만 남아요. 다시 시작했을 때 어려운 것이 그냥 사라지지 않도록, Lauscher는 작은 <strong>약점 가중치</strong>도 저장해요. 틀릴 때마다 그 항목의 가중치가 올라가고, 한 번에 맞힐 때마다 내려가요. 그래서 보통의 무작위 출제에서 어려운 것이 최대 네 배까지 자주 뽑혀요.
        </p>
        <p>
          그리고 실력은 정말로 느니까 가중치는 저절로 옅어져요. 나흘이 지나면 오래된 실수는 절반만 계산돼요. 이제 할 수 있게 된 것은 저절로 보통 빈도로 돌아가요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>이런 곳에서 작동해요</h5>
            <p>답이 정해진 모든 연습: 음정, 화음, 화음 진행의 음도, 선법, 계이름, 악보 읽기, 박자, 주파수 대역.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>일부러 쓰지 않는 곳</h5>
            <p>테스트에서는 모두 공평하게 무작위이고, 듣기만 모드에서는 아무것도 평가하지 않아요. 가중치는 기기 안에만 있고, 프로필을 백업하면 함께 옮겨져요.</p>
          </div>
        </div>

        <h3>왜 이렇게 효과가 좋을까요?</h3>
        <ul class="article-steps-list">
          <li><strong>나누어 되풀이하기:</strong> 헤르만 에빙하우스는 19세기에 벌써 망각 곡선을 설명했어요. 그 뒤로 기억 연구는 거듭 확인하고 있어요. 점점 넓은 간격으로 되풀이한 것은 한꺼번에 몰아서 외운 것보다 훨씬 오래 남아요.</li>
          <li><strong>듣기만 하지 말고 떠올리기:</strong> 되풀이할 때마다 작은 테스트가 돼요. 스스로 떠올리면 그냥 다시 듣는 것보다 기억의 자국이 더 단단해져요.</li>
          <li><strong>그다음에는 틀어 두고 계속 듣기:</strong> 아마 두 가지를 함께 할 때 효과가 가장 좋을 거예요. 연습이 끝나면 “듣기만”을 켜고, 다른 일을 하는 동안 같은 소리를 몇 분 더 틀어 두세요.</li>
          <li><strong>대비가 귀를 날카롭게:</strong> 비슷한 소리를 바로 견주어 들으면 귀가 꼭 필요한 차이를 배워요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>듣기 체크: 흔히 헷갈리는 것</h4>
          <p>단6도와 장6도는 겨우 반음 차이예요. 둘을 차례로 듣고 색깔에 귀 기울여 보세요. 부드럽고 애틋한가요, 아니면 열려 있고 환한가요?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ 단6도</button>
            <button class="btn-tool" data-play-int-asc="9">▶ 장6도</button>
          </div>
        </div>

        <h3>이렇게 하면 효과가 가장 커요</h3>
        <ul class="article-steps-list">
          <li><strong>틀린 문제를 그냥 넘기지 않기:</strong> 틀린 다음에는 A/B 비교 버튼으로 두 소리를 천천히 들어 보세요.</li>
          <li><strong>짧게 자주:</strong> 일주일에 여러 번 나누어 짧게 하면 넓어지는 간격과 딱 맞아요.</li>
          <li><strong>찍지 말고 듣기:</strong> 솔직하게 틀린 것이 운 좋게 맞힌 것보다 도움이 돼요. 귀에 무엇이 더 필요한지 정확히 보여 주니까요.</li>
        </ul>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Tanulás rendszerrel</span>
        <h2>A hibáid a személyes gyakorlási terved</h2>
        <p class="article-lead">
          Talán már feltűnt: ha az imént egy kis szextet nagynak hallottál, néhány feladattal később pontosan ez a kis szext bukkan fel újra. Ez nem véletlen. A Lauscher megjegyzi, mit tévesztesz össze, és addig hozza vissza, amíg biztosan nem megy – pontok és kijelzés nélkül, csak úgy mellékesen.
        </p>

        <h3>Mi történik közben a háttérben</h3>
        <ul class="article-steps-list">
          <li><strong>Előbb egy rövid szünet:</strong> az összetévesztett elem soha nem jön vissza azonnal, legkorábban 2–3 feladattal később. Így valóban fel kell ismerned, nem csupán az előző válaszra emlékezned.</li>
          <li><strong>Aztán növekvő távolsággal:</strong> az első találat után 5–8 feladatot vár, utána 8–11-et. Minden távolság kicsit nagyobb – pontosan így vándorol a tudás a hosszú távú memóriába.</li>
          <li><strong>Amíg valóban biztos nem lesz:</strong> csak 2 elsőre eltalált válasz után számít megtanultnak. Ha többször is összetévesztetted, 3 kell hozzá.</li>
          <li><strong>A másik oldal is:</strong> a tévesen választott válasz is sorra kerül egyszer. Az összetévesztésnek mindig két oldala van – te mindkettőt gyakorlod.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Így nézhet ki ez egy gyakorláson belül:</strong></div>
          <div>4. feladat: a kis szextet nagynak hallod. ✗</div>
          <div>7. feladat: újra a kis szext – ezúttal helyesen. ✓</div>
          <div>8. feladat: összehasonlításul egyszer megszólal a nagy szext.</div>
          <div>14. feladat: még egyszer a kis szext – ismét helyesen. ✓ Megtanultad!</div>
        </div>

        <h3>Napokon át: a gyengeségeid súlyai</h3>
        <p>
          A folyamatban lévő gyakorlás emlékezete csak addig él, amíg az alkalmazás nyitva van. Hogy a nehéz dolgok egy újraindítás után ne tűnjenek el egyszerűen, a Lauscher kis <strong>gyengeségsúlyokat</strong> is vezet: minden hiba növeli egy elem súlyát, minden elsőre eltalált válasz csökkenti. Így az egészen szokásos véletlenszerű válogatásban a nehéz jelöltek akár négyszer olyan gyakran kerülnek elő.
        </p>
        <p>
          És mivel a fejlődés valódi, a súlyok maguktól elhalványulnak: négy nap múlva egy régi hiba már csak feleannyit számít. Amit időközben megtanultál, az tehát magától visszakerül a szokásos középmezőnybe.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ahol működik</h5>
            <p>Minden gyakorlatban, amelynek rögzített válaszai vannak: hangközök, akkordok, kadenciafokok, móduszok, szolmizáció, kottaolvasás, ütemfajták és frekvenciasávok.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ahol tudatosan nem</h5>
            <p>A vizsgákban minden méltányosan véletlenszerű marad, a „Csak hallgatás” módban pedig semmit sem értékelünk. A súlyok csak helyben, az eszközödön vannak, és veled tartanak, ha elmented a profilod.</p>
          </div>
        </div>

        <h3>Miért működik ez ilyen jól</h3>
        <ul class="article-steps-list">
          <li><strong>Elosztott ismétlés:</strong> Hermann Ebbinghaus már a 19. században leírta a felejtési görbét. Azóta az emlékezetkutatás újra meg újra igazolja: amit növekvő szünetekkel ismétlünk, azt sokkal tovább megjegyezzük, mint amit egyszerre bemagolunk.</li>
          <li><strong>Felidézés a puszta hallgatás helyett:</strong> minden ismétlés egy kis teszt. Az aktív emlékezés jobban megerősíti az emléknyomot, mint az egyszerű újrahallgatás.</li>
          <li><strong>Utána hallgasd tovább háttérben:</strong> valószínűleg a kettő együtt hat a legjobban. Gyakorlás után kapcsold be a „Csak hallgatás” módot, és hagyd, hogy ugyanazok a hangzások még néhány percig szóljanak, miközben mást csinálsz.</li>
          <li><strong>A kontraszt élesíti a fület:</strong> ha a hasonló hangzásokat közvetlenül egymás mellett hallod, a füled épp azt a különbséget tanulja meg, amelyik számít.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Halláspróba: egy tipikus összetévesztés</h4>
          <p>A kis és a nagy szext között csak egy félhang a különbség. Hallgasd meg őket egymás után, és figyelj a színükre: lágy és borongós – vagy nyitott és ragyogó?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Kis szext</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Nagy szext</button>
          </div>
        </div>

        <h3>Így hozod ki belőle a legtöbbet</h3>
        <ul class="article-steps-list">
          <li><strong>Ne kattintsd el a hibát:</strong> téves válasz után használd az A/B összehasonlító gombokat, és hallgasd meg tudatosan mindkét hangzást.</li>
          <li><strong>Inkább röviden és gyakran:</strong> a hétre elosztott több rövid gyakorlás tökéletesen illik a növekvő távolságokhoz.</li>
          <li><strong>Hallgass, ne találgass:</strong> egy őszinte hiba többet segít, mint egy szerencsés találat – pontosan megmutatja, hol kell még táplálék a fülednek.</li>
        </ul>
      </div>
    `
  }))
});
