// Lauscher • Wissen – articles/25-earworms
"use strict";

registerArticle({
  id: "art-earworms",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>",
  badgeClass: "badge-lilac",
  title: text({
    "de": "Warum bekommen wir einen Ohrwurm?",
    "en": "Why Do We Get Earworms?",
    "fr": "Pourquoi a-t-on un air coincé dans la tête ?",
    "es": "¿Por qué se nos queda pegada una canción?",
    "it": "Perché una melodia ci resta in testa?",
    "nl": "Waarom krijg je een oorwurm?",
    "da": "Hvorfor får vi en ørehænger?",
    "no": "Hvorfor får vi en øreorm?",
    "pl": "Dlaczego melodia chodzi nam po głowie?",
    "cs": "Proč nám písnička uvízne v hlavě?",
    "tr": "Bir melodi neden aklımıza takılır?",
    "uk": "Чому мелодія застрягає в голові?",
    "ur": "کوئی دھن ہمارے ذہن میں کیوں اٹک جاتی ہے؟",
    "ar": "لماذا يعلق لحن في أذهاننا؟",
    "sv": "Varför får vi en öronmask?",
    "el": "Γιατί μας κολλάει μια μελωδία;",
    fi: "Miksi saamme korvamatoja?",
    pt: "Por que uma música gruda na cabeça?",
    ja: "なぜ曲が頭から離れない？",
    ko: "노래가 왜 머릿속에서 맴돌까요?",
    hu: "Miért ragad a fülünkbe egy dallam?"
  }),
  subtitle: text({
    "de": "Wie Wiederholung, Erwartung und musikalisches Gedächtnis Melodien im Kopf kreisen lassen",
    "en": "How repetition, expectation, and musical memory keep a melody looping in your head",
    "fr": "Comment répétition, attente et mémoire musicale font tourner une mélodie en boucle",
    "es": "Cómo la repetición, la expectativa y la memoria musical mantienen una melodía en bucle",
    "it": "Come ripetizione, attesa e memoria musicale fanno girare una melodia in testa",
    "nl": "Hoe herhaling, verwachting en muzikaal geheugen een melodie in je hoofd laten rondzingen",
    "da": "Hvordan gentagelse, forventning og musikalsk hukommelse får en melodi til at gå i ring i hovedet",
    "no": "Hvordan gjentakelse, forventning og musikalsk minne får en melodi til å gå i ring i hodet",
    "pl": "Jak powtórzenie, oczekiwanie i pamięć muzyczna wprawiają melodię w niekończącą się pętlę",
    "cs": "Jak opakování, očekávání a hudební paměť roztáčejí melodie v hlavě",
    "tr": "Tekrar, beklenti ve müzikal hafızanın bir melodiyi zihinde nasıl döndürdüğü",
    "uk": "Як повторення, очікування та музична пам’ять крутять мелодію в голові по колу",
    "ur": "تکرار، توقع اور موسیقی کی یادداشت کسی دھن کو ذہن میں کیسے گھماتی رہتی ہیں",
    "ar": "كيف تجعل الإعادة والتوقّع والذاكرة الموسيقية لحنًا يدور في ذهنك بلا توقّف",
    "sv": "Hur upprepning, förväntan och musikaliskt minne får en melodi att snurra i huvudet",
    "el": "Πώς η επανάληψη, η προσδοκία και η μουσική μνήμη κάνουν μια μελωδία να γυρίζει στο μυαλό",
    fi: "Miten toisto, odotus ja musiikkimuisti pitävät melodian pyörimässä päässäsi",
    pt: "Como repetição, expectativa e memória musical fazem uma melodia girar na cabeça",
    ja: "繰り返し、予想、音楽の記憶が、頭の中でメロディをめぐらせる仕組み",
    ko: "반복, 기대, 음악 기억이 어떻게 멜로디를 머릿속에서 돌게 할까요",
    hu: "Hogyan forgatja a fejünkben a dallamokat az ismétlés, az elvárás és a zenei emlékezet"
  }),
  tag: text({
    "de": "Hören & Gedächtnis",
    "en": "Listening & Memory",
    "fr": "Écoute & Mémoire",
    "es": "Escucha y memoria",
    "it": "Ascolto e memoria",
    "nl": "Luisteren & geheugen",
    "da": "Lytning og hukommelse",
    "no": "Lytting og hukommelse",
    "pl": "Słuch i pamięć",
    "cs": "Poslech a paměť",
    "tr": "Dinleme ve hafıza",
    "uk": "Слух і пам’ять",
    "ur": "سننا اور یادداشت",
    "ar": "الاستماع والذاكرة",
    "sv": "Lyssning & minne",
    "el": "Ακρόαση και μνήμη",
    fi: "Kuuntelu ja muisti",
    pt: "Escuta e memória",
    ja: "聴くことと記憶",
    ko: "듣기와 기억",
    hu: "Hallás és emlékezet"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hören &amp; Gedächtnis</span>
        <h2>Eine Endlosschleife, die dein Gehirn selbst baut</h2>
        <p class="article-lead">
          Du hörst im Vorbeigehen ein paar Takte eines Songs – und Stunden später läuft genau diese Zeile noch immer in deinem Kopf. In der Musikpsychologie heißt das <strong>unwillkürliche musikalische Vorstellung</strong>, im Alltag einfach <strong>Ohrwurm</strong>. Dass eine Melodie so hartnäckig hängenbleibt, ist kein Fehler im System, sondern das Zusammenspiel aus <strong>Wiederholung</strong>, <strong>Erwartung</strong> und <strong>musikalischem Gedächtnis</strong>.
        </p>

        <h3>1. Wiederholung: Warum dein Gehirn Muster liebt</h3>
        <p>
          Ein Ohrwurm ist fast nie ein ganzes Lied, sondern ein kompakter Ausschnitt – meist ein Refrain oder ein kurzes Motiv von zwei bis vier Takten. Genau solche Bausteine kann dein Gehirn in einem Zug greifen und immer wieder abspielen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kurze, singbare Kontur:</strong> Typische Ohrwürmer bewegen sich überwiegend in kleinen, gut singbaren Schritten und Sprüngen (Sekunden und Terzen). Dein Ohr folgt der Linie mühelos wie einem gesprochenen Satz.</li>
          <li><strong>Ein einziger markanter Haken:</strong> Zu glatt wird schnell langweilig, zu sprunghaft lässt sich kaum merken. Besonders eingängig wird eine Melodie, wenn sie auf eine ruhige Linie <em>einen</em> auffälligen Sprung oder eine kleine rhythmische Verschiebung setzt.</li>
          <li><strong>Wiederholung mit leichter Drehung:</strong> Kehrt dasselbe Motiv direkt danach noch einmal wieder – leicht versetzt oder mit verändertem Zielton –, wirkt es sofort vertraut und bleibt gleichzeitig spannend.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hör-Check: Was bleibt eher hängen?</h4>
          <p>Beide Beispiele nutzen dieselbe Tonart und dasselbe Tempo. Das erste baut auf einem wiederkehrenden Motiv mit einem klaren Sprung nach oben auf; das zweite wandert ohne Wiederholung durch weite Sprünge:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Eingängige Schleife (Motiv + Haken)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: ohne Wiederholung</button>
          </div>
        </div>

        <h3>2. Erwartung: Der Sog der offenen Schleife</h3>
        <p>
          Dein Gehirn hört Musik nie nur passiv mit – es rät ständig einen Schritt voraus. Es erwartet den nächsten Pulsschlag, die nächste Tonleiterstufe und vor allem die harmonische Auflösung zurück auf den Grundton (die <strong>Tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Unvollständiges bleibt präsenter:</strong> Bricht eine vertraute Phrase auf einer gespannten Stufe ab – etwa auf der Dominante oder dem Leitton –, fehlt dem Ohr der Ruhepunkt. Ähnlich wie beim <strong>Zeigarnik-Effekt</strong> für unerledigte Aufgaben hält das Gehirn offene musikalische Gedanken länger wach als sauber abgeschlossene.</li>
          <li><strong>Der nahtlose Rücksprung:</strong> Viele Pop-Refrains und 4-Akkord-Schleifen landen am Ende gar nicht dauerhaft auf einer ruhigen Schluss-Tonika, sondern führen harmonisch und rhythmisch direkt wieder in den ersten Takt zurück. Das Ende bereitet den Anfang vor – eine gebaute Endlosschleife.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Spür den Sog: offen oder angekommen?</h4>
          <p>Hör zuerst die offene Fassung: Sie bricht auf dem Leitton <strong>H</strong> über der Dominante ab, sodass dein Kopf das fehlende <strong>C</strong> fast von selbst ergänzt. Danach hör dieselbe Phrase mit ruhigem Schluss:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Offenes Ende (drängt weiter)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Geschlossener Schluss (kommt an)</button>
          </div>
        </div>

        <h3>3. Musikalisches Gedächtnis: Die innere Hörschleife</h3>
        <p>
          Dass du eine Melodie ohne Lautsprecher im Kopf hören kannst, liegt an der <strong>phonologischen Schleife</strong> im Arbeitsgedächtnis. Es ist derselbe kurze Zwischenspeicher, mit dem du dir eine Telefonnummer merkst, indem du sie lautlos wiederholst – nur eben für Tonhöhen, Klangfarben und Rhythmen.
        </p>
        <p>
          Dabei arbeiten Hören und Bewegung eng zusammen: Schon beim rein innerlichen Mitsingen werden motorische Bereiche für Stimme, Atmung und Takt mit angeregt. Und je öfter eine Melodie im Langzeitgedächtnis verknüpft wurde, desto leichter springt sie an, sobald deine Aufmerksamkeit gerade nicht voll belegt ist – beim Zähneputzen, Spazierengehen, Duschen oder kurz vor dem Einschlafen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Typische Auslöser im Alltag</h5>
            <p>Ein einzelnes Wort aus dem Songtext, ein ähnlicher Rhythmus wie Schritte oder ein Blinker, ein vertrauter Ort oder schlicht ruhige Routine im Leerlauf des Gehirns.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Dein Vorteil beim Gehörtraining</h5>
            <p>Genau diese innere Hörschleife macht <strong>Audiation</strong> möglich – das innere Vorhören von Intervallen, Stufen und Melodien. Wer Ohrwürmer bekommt, hat bereits ein sehr waches musikalisches Gedächtnis.</p>
          </div>
        </div>

        <h3>4. Ohrwürmer nutzen – und wieder loswerden</h3>
        <p>
          Statt dich über eine hartnäckige Melodie zu ärgern, kannst du sie direkt als kleine Hör-Übung nehmen: Welcher Tonsprung bildet den markanten Haken? Steigt die Linie am Ende, oder fällt sie ruhig auf den Grundton zurück? Oft reicht genau dieses bewusste Hinhören schon, um die Schleife zu durchbrechen.
        </p>
        <p>
          Wenn eine Melodie trotzdem einfach nicht weiterziehen will, helfen vier schlichte Wege:
        </p>
        <ul class="article-steps-list">
          <li><strong>Einmal bis zum echten Schluss hören:</strong> Gib deinem Gehirn die fehlende Auflösung. Sobald der Song sauber zu Ende klingt, schließt sich die offene Erwartung oft von selbst.</li>
          <li><strong>Die innere Schleife anders beschäftigen:</strong> Ein kurzes Worträtsel, lautes Lesen oder ein paar Rechenaufgaben nutzen denselben Arbeitsspeicher und verdrängen die Melodie.</li>
          <li><strong>Ein kurzes Gegenmotiv anspielen:</strong> Eine schlichte, klar abgeschlossene Melodie kann die hängende Spur im Arbeitsgedächtnis überschreiben.</li>
          <li><strong>Nicht krampfhaft wegdrücken:</strong> Wer sich zwingt, nicht an den Song zu denken, prüft ständig nach, ob er noch da ist – und startet die Schleife dabei jedes Mal neu.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Zur Melodie-Referenz →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetismus im Ohr →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Warum kommen meine Fehler wieder? →</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Listening &amp; Memory</span>
        <h2>A loop your brain builds all by itself</h2>
        <p class="article-lead">
          You catch a few bars of a song in passing – and hours later that exact line is still spinning in your head. Music psychologists call this <strong>involuntary musical imagery</strong>; in everyday life, it is an <strong>earworm</strong>. A melody sticking like that is not a glitch in the system, but the result of <strong>repetition</strong>, <strong>expectation</strong>, and <strong>musical memory</strong> working closely together.
        </p>

        <h3>1. Repetition: Why your brain loves patterns</h3>
        <p>
          An earworm is almost never a full song. It is usually a compact snippet – a chorus hook or a short motif of two to four bars. Pieces of that size fit easily into working memory and replay effortlessly:
        </p>
        <ul class="article-steps-list">
          <li><strong>Short, singable contour:</strong> Catchy tunes move mostly in small, easy-to-sing steps and leaps (seconds and thirds). Your ear follows the line as naturally as a spoken phrase.</li>
          <li><strong>One memorable hook:</strong> Too smooth feels predictable; too jumpy is hard to hold onto. A melody sticks best when a calm stepwise line is paired with <em>one</em> distinctive leap or rhythmic twist.</li>
          <li><strong>Repetition with a gentle turn:</strong> When the same motif returns right away – slightly shifted or landing on a fresh note – it feels instantly familiar while staying engaging.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Listen &amp; compare: What sticks more easily?</h4>
          <p>Both examples share the same key and tempo. The first builds on a repeating motif with one clear upward hook; the second wanders through wide leaps with no repetition:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Catchy loop (motif + hook)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contrast: no repetition</button>
          </div>
        </div>

        <h3>2. Expectation: The pull of an open loop</h3>
        <p>
          Your brain never listens to music passively – it is always predicting one step ahead. It anticipates the next beat, the next scale degree, and above all the harmonic release back to the home note (the <strong>tonic</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Unfinished thoughts stay active:</strong> When a familiar phrase pauses on a tense degree – such as the dominant or the leading tone – your ear notices the missing landing. Much like the <strong>Zeigarnik effect</strong> for unfinished tasks, the brain keeps open musical ideas closer to the surface than neatly resolved ones.</li>
          <li><strong>Built to circle back:</strong> Many pop choruses and 4-chord loops never settle onto a final resting tonic. Instead, the last chord and pickup notes lean straight back into bar one – an intentional endless loop.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Feel the pull: open or settled?</h4>
          <p>Hear the open version first: it stops on the leading tone <strong>B</strong> over the dominant, so your mind almost supplies the missing <strong>C</strong> on its own. Then hear the same phrase come peacefully to rest:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Open ending (pulls forward)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Closed ending (comes to rest)</button>
          </div>
        </div>

        <h3>3. Musical memory: The inner listening loop</h3>
        <p>
          The reason you can hear a tune inside your head without speakers is the <strong>phonological loop</strong> in working memory. It is the same short mental scratchpad you use to hold a phone number by silently repeating it – only here it stores pitch, timbre, and rhythm.
        </p>
        <p>
          Listening and movement are tightly linked in that loop: even silent mental singing activates motor areas for voice, breath, and pulse. Once a melody is well worn into long-term memory, it tends to surface whenever your attention is lightly occupied – brushing your teeth, going for a walk, showering, or drifting toward sleep.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Common everyday triggers</h5>
            <p>A stray word from the lyrics, a matching rhythm like footsteps or a turn signal, a familiar place, or simple quiet routine when your mind is idling.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Why this helps your ear training</h5>
            <p>That exact inner listening loop powers <strong>audiation</strong> – hearing intervals, scale degrees, and melodies silently in your mind. Getting earworms means your musical memory is already wide awake.</p>
          </div>
        </div>

        <h3>4. Turning earworms into practice – and letting them go</h3>
        <p>
          Instead of fighting a stubborn melody, try treating it as a quick listening exercise: which leap creates the hook? Does the phrase end suspended, or does it settle calmly on the tonic? Often that shift to curious listening is enough to untangle the loop.
        </p>
        <p>
          When a tune still refuses to move on, four simple steps usually help:
        </p>
        <ul class="article-steps-list">
          <li><strong>Listen all the way to a real ending:</strong> Give your brain the resolution it keeps reaching for. Hearing the song finish cleanly often closes the open expectation.</li>
          <li><strong>Give working memory a different job:</strong> A quick word puzzle, reading aloud, or a bit of mental math uses the same inner loop and gently nudges the tune aside.</li>
          <li><strong>Play a short, resolved tune instead:</strong> A simple melody with a clear final cadence can overwrite the stuck snippet in working memory.</li>
          <li><strong>Avoid forcing it away:</strong> Trying hard <em>not</em> to think of a melody makes you keep checking whether it is still there – restarting the loop each time.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">To the Melody reference →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Article: Musical Magnetism →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Article: Why Do My Mistakes Keep Coming Back? →</button>
        </div>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Écoute &amp; Mémoire</span>
        <h2>Une boucle sans fin que ton cerveau construit tout seul</h2>
        <p class="article-lead">
          Tu entends au passage quelques mesures d’une chanson – et des heures plus tard, cette même phrase tourne encore dans ta tête. En psychologie de la musique, on appelle cela l’<strong>imagerie musicale involontaire</strong>, et au quotidien un <strong>ver d’oreille</strong>. Si une mélodie s’accroche ainsi, ce n’est pas un défaut : c’est le jeu combiné de la <strong>répétition</strong>, de l’<strong>attente</strong> et de la <strong>mémoire musicale</strong>.
        </p>

        <h3>1. La répétition : pourquoi ton cerveau aime les motifs</h3>
        <p>
          Un air qui reste en tête n’est presque jamais une chanson entière, mais un extrait compact – souvent un refrain ou un court motif de deux à quatre mesures. Ton cerveau saisit facilement ces petits blocs et les rejoue sans effort :
        </p>
        <ul class="article-steps-list">
          <li><strong>Un contour court et chantant :</strong> les mélodies accrocheuses avancent surtout par petits intervalles faciles à chanter (secondes et tierces). Ton oreille suit la ligne aussi naturellement qu’une phrase parlée.</li>
          <li><strong>Un seul crochet marquant :</strong> trop lisse devient vite fade, trop heurté reste difficile à retenir. Une mélodie marque l’esprit lorsqu’une ligne calme par degrés conjoints s’accompagne d’<em>un</em> saut expressif ou d’un petit décalage rythmique.</li>
          <li><strong>La répétition avec un léger détour :</strong> quand le même motif revient aussitôt – un peu déplacé ou avec une note d’arrivée différente –, il paraît familier tout en gardant de l’élan.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Écoute et compare : qu’est-ce qui reste le mieux ?</h4>
          <p>Les deux exemples partagent la même tonalité et le même tempo. Le premier repose sur un motif répété avec un crochet ascendant net ; le second erre par grands sauts sans répétition :</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Boucle accrocheuse (motif + crochet)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contraste : sans répétition</button>
          </div>
        </div>

        <h3>2. L’attente : l’attrait d’une boucle ouverte</h3>
        <p>
          Ton cerveau n’écoute jamais la musique de manière passive : il devine sans cesse l’étape suivante. Il anticipe la prochaine pulsation, le prochain degré et surtout la détente harmonique vers la note de repos (la <strong>tonique</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>L’inachevé reste actif :</strong> quand une phrase familière s’arrête sur un degré tendu – comme la dominante ou la note sensible –, ton oreille remarque l’absence de repos. Un peu comme l’<strong>effet Zeigarnik</strong> pour les tâches inachevées, le cerveau garde plus longtemps en mémoire une idée musicale ouverte qu’une phrase bien close.</li>
          <li><strong>Conçue pour repartir au début :</strong> beaucoup de refrains pop et de boucles de 4 accords ne s’installent jamais durablement sur une tonique finale. Les derniers temps et les notes d’anacrouse relancent directement la première mesure : une boucle prête à tourner sans fin.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Sens l’élan : ouvert ou résolu ?</h4>
          <p>Écoute d’abord la version ouverte : elle s’arrête sur la note sensible <strong>Si</strong> au-dessus de la dominante, si bien que ton esprit complète presque seul le <strong>Do</strong> manquant. Écoute ensuite la même phrase qui se pose calmement :</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Fin ouverte (pousse vers la suite)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Fin fermée (arrive au repos)</button>
          </div>
        </div>

        <h3>3. La mémoire musicale : la boucle d’écoute intérieure</h3>
        <p>
          Si tu arrives à entendre un air dans ta tête sans haut-parleur, c’est grâce à la <strong>boucle phonologique</strong> de ta mémoire de travail. C’est le même court bloc-notes mental qui te sert à retenir un numéro de téléphone en le répétant en silence – appliqué ici aux hauteurs, aux timbres et au rythme.
        </p>
        <p>
          Écoute et mouvement y sont liés : chanter silencieusement dans sa tête active aussi les zones motrices de la voix, du souffle et de la pulsation. Une fois qu’une mélodie est bien ancrée dans la mémoire à long terme, elle refait surface dès que ton attention tourne au ralenti – en te brossant les dents, en marchant, sous la douche ou juste avant de dormir.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Déclencheurs courants du quotidien</h5>
            <p>Un mot isolé tiré des paroles, un rythme proche comme des pas ou un clignotant, un lieu familier ou simplement une routine calme quand ton esprit vagabonde.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ton atout pour la formation de l’oreille</h5>
            <p>Cette même boucle intérieure rend possible l’<strong>audiation</strong> – entendre intérieurement des intervalles, des degrés et des mélodies. Avoir un air en tête montre déjà une mémoire musicale très éveillée.</p>
          </div>
        </div>

        <h3>4. Tirer parti d’un air en tête – et le laisser partir</h3>
        <p>
          Au lieu de lutter contre une mélodie tenace, utilise-la comme un petit exercice d’écoute : quel intervalle crée le crochet ? La phrase reste-t-elle suspendue ou retombe-t-elle calmement sur la tonique ? Ce simple passage à une écoute curieuse suffit souvent à dénouer la boucle.
        </p>
        <p>
          Si l’air refuse malgré tout de partir, quatre moyens simples aident souvent :
        </p>
        <ul class="article-steps-list">
          <li><strong>L’écouter jusqu’à une vraie fin :</strong> donne à ton cerveau la résolution qu’il attend. Entendre la chanson se conclure proprement referme souvent l’attente ouverte.</li>
          <li><strong>Confier une autre tâche à la mémoire de travail :</strong> un petit jeu de mots, lire à voix haute ou un peu de calcul mental occupent la même boucle intérieure et chassent doucement la mélodie.</li>
          <li><strong>Jouer une courte mélodie bien résolue :</strong> un motif simple qui conclut sur une cadence nette remplace facilement l’extrait coincé.</li>
          <li><strong>Ne pas forcer pour l’oublier :</strong> essayer à tout prix de ne <em>pas</em> penser à une chanson oblige ton esprit à vérifier sans cesse si elle est encore là – ce qui relance la boucle à chaque fois.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Vers la référence Mélodie →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Article : Magnétisme musical →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Article : Pourquoi mes erreurs reviennent-elles ? →</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Escucha y memoria</span>
        <h2>Un bucle infinito que tu cerebro construye solo</h2>
        <p class="article-lead">
          Escuchas de paso unos pocos compases de una canción y, horas después, esa misma frase sigue girando en tu cabeza. En psicología de la música se llama <strong>imaginería musical involuntaria</strong> y en el día a día hablamos de una <strong>canción pegadiza</strong>. Que una melodía insista así no es un fallo: es el trabajo conjunto de la <strong>repetición</strong>, la <strong>expectativa</strong> y la <strong>memoria musical</strong>.
        </p>

        <h3>1. Repetición: por qué a tu cerebro le encantan los patrones</h3>
        <p>
          Casi nunca se te queda pegada una canción entera, sino un fragmento breve: un estribillo o un motivo de dos a cuatro compases. Bloques así caben cómodamente en la memoria de trabajo y se reproducen sin esfuerzo:
        </p>
        <ul class="article-steps-list">
          <li><strong>Contorno corto y fácil de cantar:</strong> las melodías pegadizas se mueven sobre todo por intervalos pequeños y fáciles de cantar (segundas y terceras). Tu oído sigue la línea con la naturalidad de una frase hablada.</li>
          <li><strong>Un único gancho llamativo:</strong> lo demasiado plano aburre pronto; lo demasiado anguloso cuesta recordarlo. Una melodía se graba mejor cuando combina una línea tranquila por pasos con <em>un</em> salto claro o un pequeño giro rítmico.</li>
          <li><strong>Repetición con un ligero cambio:</strong> cuando el mismo motivo vuelve enseguida – un poco desplazado o terminando en otra nota –, resulta familiar al instante sin perder frescura.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Escucha y compara: ¿cuál se queda antes?</h4>
          <p>Los dos ejemplos tienen la misma tonalidad y el mismo tempo. El primero se apoya en un motivo repetido con un salto ascendente claro; el segundo vaga por saltos amplios sin repetición:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Bucle pegadizo (motivo + gancho)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contraste: sin repetición</button>
          </div>
        </div>

        <h3>2. Expectativa: la fuerza de un bucle abierto</h3>
        <p>
          Tu cerebro nunca escucha música de forma pasiva: siempre intenta adivinar el siguiente paso. Espera el próximo pulso, el siguiente grado de la escala y, sobre todo, la resolución armónica hacia la nota de reposo (la <strong>tónica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Lo inacabado sigue activo:</strong> si una frase conocida se detiene en un grado tenso – como la dominante o la sensible –, el oído nota que falta el punto de llegada. De forma parecida al <strong>efecto Zeigarnik</strong> en tareas pendientes, el cerebro mantiene más presentes las ideas musicales abiertas que las cerradas.</li>
          <li><strong>Pensado para volver al principio:</strong> muchos estribillos pop y bucles de 4 acordes nunca reposan del todo en una tónica final. En lugar de cerrar, el último compás empuja directamente hacia el primero y crea un bucle continuo.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Siente el tirón: ¿abierto o resuelto?</h4>
          <p>Escucha primero la versión abierta: se detiene en la sensible <strong>Si</strong> sobre la dominante, de modo que tu cabeza casi añade sola el <strong>Do</strong> que falta. Luego escucha la misma frase llegar con calma:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Final abierto (pide continuar)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Final cerrado (llega al reposo)</button>
          </div>
        </div>

        <h3>3. Memoria musical: el bucle de escucha interior</h3>
        <p>
          Que puedas oír una melodía en tu cabeza sin altavoces se debe al <strong>bucle fonológico</strong> de la memoria de trabajo. Es el mismo cuaderno mental con el que retienes un número de teléfono repitiéndolo en silencio, solo que aquí guarda alturas, timbres y ritmos.
        </p>
        <p>
          Escucha y movimiento van de la mano: incluso cantar en silencio activa zonas motoras de la voz, la respiración y el pulso. Cuando una melodía está bien grabada en la memoria a largo plazo, reaparece justo cuando tu atención queda libre: al lavarte los dientes, pasear, ducharte o antes de dormir.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Detonantes habituales del día a día</h5>
            <p>Una palabra suelta de la letra, un ritmo parecido como unos pasos o un intermitente, un lugar conocido o simplemente una rutina tranquila con la mente en reposo.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tu ventaja en el entrenamiento auditivo</h5>
            <p>Ese mismo bucle interior hace posible la <strong>audiación</strong>: oír por dentro intervalos, grados y melodías. Que una canción se te quede pegada demuestra que tu memoria musical ya está muy despierta.</p>
          </div>
        </div>

        <h3>4. Aprovechar una melodía pegadiza – y dejarla marchar</h3>
        <p>
          En vez de pelearte con una melodía insistente, úsala como un breve ejercicio de escucha: ¿qué salto forma el gancho? ¿La frase queda en el aire o descansa en la tónica? A menudo basta ese cambio hacia una escucha curiosa para deshacer el bucle.
        </p>
        <p>
          Si aun así la canción no se va, suelen funcionar cuatro recursos sencillos:
        </p>
        <ul class="article-steps-list">
          <li><strong>Escucharla hasta un final real:</strong> dale a tu cerebro la resolución que busca. Oír el cierre completo de la canción suele apagar la expectativa abierta.</li>
          <li><strong>Dar otra tarea a la memoria de trabajo:</strong> un pequeño pasatiempo de palabras, leer en voz alta o hacer algo de cálculo mental ocupan el mismo bucle interior y desplazan la melodía.</li>
          <li><strong>Poner otra melodía breve y resuelta:</strong> un motivo sencillo con una cadencia final clara puede sustituir el fragmento atascado.</li>
          <li><strong>No intentar expulsarla a la fuerza:</strong> obligarte a <em>no</em> pensar en una canción te hace comprobar una y otra vez si sigue ahí, y así vuelves a encenderla.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">A la referencia de melodía →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artículo: Magnetismo musical →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artículo: ¿Por qué vuelven mis errores? →</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ascolto e memoria</span>
        <h2>Un loop infinito che il tuo cervello costruisce da solo</h2>
        <p class="article-lead">
          Senti di sfuggita poche battute di una canzone – e ore dopo quella stessa riga continua a girarti in testa. In psicologia della musica si chiama <strong>immaginazione musicale involontaria</strong>, nella vita di tutti i giorni un <strong>tormentone in testa</strong>. Il fatto che una melodia resti così ostinata non è un errore del sistema, ma l’incontro tra <strong>ripetizione</strong>, <strong>attesa</strong> e <strong>memoria musicale</strong>.
        </p>

        <h3>1. Ripetizione: perché il cervello ama gli schemi</h3>
        <p>
          Quasi mai ci resta in testa un brano intero, ma un frammento compatto – di solito un ritornello o un breve motivo di due o quattro battute. Il cervello afferra questi piccoli blocchi in un colpo solo e li ripete senza fatica:
        </p>
        <ul class="article-steps-list">
          <li><strong>Profilo breve e cantabile:</strong> le melodie che restano impresse procedono soprattutto per piccoli intervalli facili da cantare (seconde e terze). L’orecchio segue la linea con la naturalezza di una frase parlata.</li>
          <li><strong>Un solo gancio memorabile:</strong> troppo lineare annoia presto, troppo spigoloso si dimentica facilmente. Una melodia si fissa quando a una linea scorrevole affianca <em>un</em> salto spiccato o un piccolo spostamento ritmico.</li>
          <li><strong>Ripetizione con una leggera svolta:</strong> quando lo stesso motivo ritorna subito dopo – un po’ spostato o con una nota d’arrivo diversa –, suona familiare ma resta vivo.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ascolta e confronta: che cosa resta più impresso?</h4>
          <p>Entrambi gli esempi hanno la stessa tonalità e lo stesso tempo. Il primo si basa su un motivo ripetuto con un netto salto verso l’alto; il secondo vaga tra salti ampi senza ripetizioni:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Loop orecchiabile (motivo + gancio)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contrasto: senza ripetizione</button>
          </div>
        </div>

        <h3>2. Attesa: il richiamo del loop aperto</h3>
        <p>
          Il cervello non ascolta mai la musica in modo passivo: prova continuamente a prevedere il passo successivo. Si aspetta la prossima pulsazione, il prossimo grado della scala e soprattutto la risoluzione armonica verso la nota di riposo (la <strong>tonica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Ciò che resta incompiuto rimane attivo:</strong> se una frase familiare si ferma su un grado teso – come la dominante o la sensibile –, l’orecchio avverte che manca il punto di arrivo. In modo simile all’<strong>effetto Zeigarnik</strong> per le attività interrotte, il cervello tiene più vive le idee musicali aperte rispetto a quelle concluse.</li>
          <li><strong>Costruita per ricominciare:</strong> molti ritornelli pop e giri di 4 accordi non si fermano mai su una tonica conclusiva. L’ultima battuta rilancia armonia e ritmo direttamente verso la prima, creando un cerchio continuo.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Senti la spinta: aperta o risolta?</h4>
          <p>Ascolta prima la versione aperta: si ferma sulla sensibile <strong>Si</strong> sopra la dominante, così che la tua mente aggiunge quasi da sola il <strong>Do</strong> mancante. Poi ascolta la stessa frase arrivare a riposo:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Finale aperto (spinge avanti)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Finale chiuso (arriva a riposo)</button>
          </div>
        </div>

        <h3>3. Memoria musicale: il circuito dell’ascolto interiore</h3>
        <p>
          Se riesci a sentire una melodia in testa senza altoparlanti è merito del <strong>circuito fonologico</strong> della memoria di lavoro. È lo stesso breve taccuino mentale che usi per ricordare un numero di telefono ripetendolo in silenzio – qui dedicato ad altezze, timbri e ritmi.
        </p>
        <p>
          Ascolto e movimento sono strettamente intrecciati: anche cantare in silenzio attiva le aree motorie di voce, respiro e pulsazione. Quando una melodia è ben consolidata nella memoria a lungo termine, riemerge appena la tua attenzione è poco impegnata – mentre ti lavi i denti, cammini, fai la doccia o prima di addormentarti.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Inneschi comuni di ogni giorno</h5>
            <p>Una singola parola del testo, un ritmo simile come dei passi o una freccia dell’auto, un luogo familiare o una semplice routine tranquilla a mente libera.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Il tuo vantaggio nell’allenamento dell’orecchio</h5>
            <p>Quello stesso circuito interiore rende possibile l’<strong>audiazione</strong> – ascoltare dentro di sé intervalli, gradi e melodie. Se una melodia ti resta in testa, la tua memoria musicale è già molto sveglia.</p>
          </div>
        </div>

        <h3>4. Usare una melodia in testa – e lasciarla andare</h3>
        <p>
          Invece di combattere una melodia ostinata, trasformala in un breve esercizio d’ascolto: quale salto crea il gancio? La frase resta sospesa o scende con calma sulla tonica? Spesso basta questo ascolto curioso per sciogliere il loop.
        </p>
        <p>
          Se la melodia continua comunque a girare, aiutano quattro strategie semplici:
        </p>
        <ul class="article-steps-list">
          <li><strong>Ascoltarla fino a un vero finale:</strong> offri al cervello la risoluzione che cerca. Sentire il brano chiudersi in modo chiaro spegne spesso l’attesa aperta.</li>
          <li><strong>Impegnare la memoria di lavoro con altro:</strong> un piccolo gioco di parole, leggere ad alta voce o fare due calcoli a mente usano lo stesso spazio di lavoro e spostano la melodia.</li>
          <li><strong>Ascoltare un breve motivo ben concluso:</strong> una melodia semplice con una cadenza finale chiara può sostituire il frammento bloccato.</li>
          <li><strong>Non scacciarla a forza:</strong> sforzarti di <em>non</em> pensare a una canzone ti porta a controllare di continuo se c’è ancora – riavviando il loop ogni volta.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Alla guida sulla melodia →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Articolo: Magnetismo musicale →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Articolo: Perché i miei errori ritornano? →</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Luisteren &amp; geheugen</span>
        <h2>Een eindeloze lus die je brein zelf bouwt</h2>
        <p class="article-lead">
          Je vangt in het voorbijgaan een paar maten van een lied op – en uren later draait precies die regel nog steeds in je hoofd. In de muziekpsychologie heet dit <strong>onwillekeurige muzikale voorstelling</strong>, in het dagelijks leven gewoon een <strong>oorwurm</strong>. Dat een melodie zo hardnekkig blijft hangen is geen foutje, maar het samenspel van <strong>herhaling</strong>, <strong>verwachting</strong> en <strong>muzikaal geheugen</strong>.
        </p>

        <h3>1. Herhaling: waarom je brein dol is op patronen</h3>
        <p>
          Een oorwurm is bijna nooit een heel lied, maar een compact fragment – meestal een refrein of een kort motief van twee tot vier maten. Zulke bouwstenen pakt je brein in één keer op en speelt ze moeiteloos opnieuw af:
        </p>
        <ul class="article-steps-list">
          <li><strong>Korte, zingbare contour:</strong> typische oorwurmen bewegen vooral in kleine, goed zingbare stappen en sprongen (secunden en tertsen). Je oor volgt de lijn net zo vanzelfsprekend als een gesproken zin.</li>
          <li><strong>Eén opvallende haak:</strong> te glad wordt snel saai, te springerig blijft nauwelijks hangen. Een melodie nestelt zich het best wanneer een rustige lijn wordt gecombineerd met <em>één</em> duidelijke sprong of een kleine ritmische verschuiving.</li>
          <li><strong>Herhaling met een kleine draai:</strong> komt hetzelfde motief meteen daarna terug – licht verschoven of met een andere doeltoon –, dan voelt het direct vertrouwd en blijft het toch boeiend.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Luister en vergelijk: wat blijft eerder hangen?</h4>
          <p>Beide voorbeelden hebben dezelfde toonsoort en hetzelfde tempo. Het eerste bouwt op een terugkerend motief met een duidelijke sprong omhoog; het tweede zwerft zonder herhaling door grote sprongen:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Pakkende lus (motief + haak)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contrast: zonder herhaling</button>
          </div>
        </div>

        <h3>2. Verwachting: de trekkracht van een open lus</h3>
        <p>
          Je brein luistert nooit alleen passief naar muziek – het schat voortdurend één stap vooruit. Het verwacht de volgende puls, de volgende trap van de toonladder en vooral de harmonische oplossing terug naar de grondtoon (de <strong>tonica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Onvoltooide gedachten blijven actief:</strong> stopt een vertrouwde frase op een gespannen trap – zoals de dominant of de leidtoon –, dan mist je oor het rustpunt. Vergelijkbaar met het <strong>Zeigarnik-effect</strong> bij onafgemaakte taken houdt je brein open muzikale zinnen langer wakker dan netjes afgeronde.</li>
          <li><strong>Gemaakt om rond te lopen:</strong> veel poprefreinen en 4-akkoordenlussen landen aan het eind niet echt op een rustige slottonica, maar sturen harmonie en ritme direct terug naar de eerste maat – een gebouwde herhaallus.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Voel de spanning: open of geland?</h4>
          <p>Luister eerst naar de open versie: die stopt op de leidtoon <strong>B</strong> boven de dominant, waardoor je hoofd de ontbrekende <strong>C</strong> haast vanzelf aanvult. Luister daarna naar dezelfde frase met een rustig slot:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Open einde (trekt verder)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Gesloten slot (komt tot rust)</button>
          </div>
        </div>

        <h3>3. Muzikaal geheugen: de innerlijke luisterlus</h3>
        <p>
          Dat je een melodie zonder luidsprekers in je hoofd kunt horen, komt door de <strong>fonologische lus</strong> in je werkgeheugen. Dat is hetzelfde korte kladblok waarmee je een telefoonnummer onthoudt door het in stilte te herhalen – alleen dan voor toonhoogtes, klankkleuren en ritmes.
        </p>
        <p>
          Luisteren en bewegen werken daarbij nauw samen: zelfs bij stil meezingen in je hoofd worden motorische gebieden voor stem, adem en puls mee geactiveerd. Zodra een melodie stevig in je langetermijngeheugen zit, springt ze makkelijk aan wanneer je aandacht weinig te doen heeft – bij het tandenpoetsen, wandelen, douchen of vlak voor het slapen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Veelvoorkomende triggers</h5>
            <p>Een los woord uit de tekst, een vergelijkbaar ritme zoals voetstappen of een knipperlicht, een vertrouwde plek of gewoon een rustige routine zonder veel denkwerk.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Jouw voordeel bij gehoortraining</h5>
            <p>Precies die innerlijke luisterlus maakt <strong>audiatie</strong> mogelijk – het innerlijk voorhoren van intervallen, trappen en melodieën. Wie oorwurmen krijgt, heeft al een heel wakker muzikaal geheugen.</p>
          </div>
        </div>

        <h3>4. Een oorwurm benutten – en weer loslaten</h3>
        <p>
          In plaats van je te ergeren aan een hardnekkige melodie kun je haar als kleine luisteroefening gebruiken: welke sprong vormt de haak? Blijft de zin open hangen of zakt ze rustig terug naar de tonica? Vaak doorbreekt dat nieuwsgierige luisteren de lus al.
        </p>
        <p>
          Blijft het deuntje toch maar rondzingen, dan helpen vier eenvoudige manieren:
        </p>
        <ul class="article-steps-list">
          <li><strong>Eén keer tot een echt slot luisteren:</strong> geef je brein de oplossing waar het op wacht. Zodra het nummer netjes eindigt, sluit de open verwachting zich vaak vanzelf.</li>
          <li><strong>Je werkgeheugen iets anders geven:</strong> een korte woordpuzzel, hardop lezen of een paar rekensommen gebruiken dezelfde lus en schuiven de melodie opzij.</li>
          <li><strong>Een korte, afgeronde melodie opzetten:</strong> een eenvoudig motief met een duidelijke slotcadens kan het vastgelopen fragment overschrijven.</li>
          <li><strong>Niet krampachtig wegdrukken:</strong> wie zich dwingt om <em>niet</em> aan een lied te denken, controleert steeds of het er nog is – en start de lus telkens opnieuw.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Naar de melodie-referentie →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetisme in het oor →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Waarom komen mijn fouten steeds terug? →</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytning og hukommelse</span>
        <h2>En evig løkke som din hjerne bygger selv</h2>
        <p class="article-lead">
          Du hører et par takter af en sang i forbifarten. Flere timer senere kører den samme lille stump stadig rundt i hovedet. Musikpsykologer kalder det en <strong>ufrivillig musikalsk forestilling</strong>. Til daglig taler vi om en <strong>ørehænger</strong>. Lyt efter, hvordan <strong>gentagelse</strong>, <strong>forventning</strong> og <strong>musikalsk hukommelse</strong> spiller sammen.
        </p>

        <h3>1. Gentagelse: hvorfor hjernen elsker mønstre</h3>
        <p>
          En ørehænger er næsten aldrig en hel sang, men et kompakt uddrag – som regel et omkvæd eller et kort motiv på to til fire takter. Sådanne små byggeklodser får let plads i arbejdshukommelsen og kan afspilles om og om igen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sangbar kontur:</strong> typiske ørehængere bevæger sig mest i små, lette trin og spring (sekunder og tertser). Øret følger linjen lige uanstrengt som en talt sætning.</li>
          <li><strong>Én tydelig krog:</strong> bliver det for glat, mister vi interessen; bliver det for hoppende, er det svært at huske. En melodi sætter sig bedst når en rolig trinvis linje har <em>ét</em> tydelig spring eller en lille rytmisk forskydning.</li>
          <li><strong>Gentagelse med en lille drej:</strong> når det samme motiv kommer tilbage med det samme – lidt forskudt eller med en ny sluttone –, føles det både kendt og spændende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyt og sammenlign: hvad fester sig lettest?</h4>
          <p>Begge eksempler bruger samme toneart og samme tempo. Det første bygger på et gentog motiv med ét tydelig spring opad; det andet vandrer gennem store spring uden gentagelse:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Fengende løkke (motiv + krog)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: uden gentagelse</button>
          </div>
        </div>

        <h3>2. Forventning: dragsuget i en åben løkke</h3>
        <p>
          Hjernen lytter aldrig kun passivt til musik – den gætter hele tiden ét trin fremover. Den venter på næste pulsslag, næste skalatrin og ikke mindst den harmoniske opløsning tilbage til grundtonen (<strong>tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>En uafsluttet frase kan blive hængende:</strong> Syng en kendt melodi, og stop på ledetonen lige før grundtonen. Kan du høre den sidste tone for dit indre øre? Det minder om <strong>Zeigarnik-effekten</strong>, hvor uafsluttede opgaver bliver ved med at optage os.</li>
          <li><strong>Bygget for at rulle videre:</strong> mange popomkvæd og 4-akkordsløkker lander aldrig helt til ro på en slut-tonika, men leder harmonisk og rytmisk lige tilbage til første takt. Slutningen forbereder starten – en færdig evighedsløkke.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Mærk draget: åben eller færdig?</h4>
          <p>Lyt først til den åbne version: den stopper på ledetonen <strong>H</strong> over dominanten, så dit hoved næsten lægger til den manglende <strong>C</strong>-en selv. Lyt derefter til den samme frase med en rolig afslutning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Åben slut (trækker videre)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lukket slut (kommer til ro)</button>
          </div>
        </div>

        <h3>3. Musikalsk hukommelse: den indre lytteløkke</h3>
        <p>
          Når du gentager et telefonnummer for dig selv, bruger du en del af arbejdshukommelsen, der kaldes den <strong>fonologiske løkke</strong>. Prøv noget lignende med en kort melodi. Kan du høre rytmen og tonerne for dit indre øre, når musikken er holdt op?
        </p>
        <p>
          Her samarbejder lytning og bevægelse tæt: selv stille nynnen i tankerne vækker motoriske områder for stemme, åndedræt og puls. Når en melodi først ligger godt gemt i langtidshukommelsen, dukker den let op når opmærksomheden går på tomgang – mens du børster tænder, går tur, bader eller skal sove.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Almindelige udløsere i hverdagen</h5>
            <p>Et enkelt ord fra sangteksten, en lignende rytme som fodtrin eller blinklys, et kendt sted eller simpelthen rolige rutiner uden meget tankearbejde.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Din fordel i hørelæren</h5>
            <p>Lige denne indre lytteløkke gør <strong>audiation</strong> mulig – at høre intervaller, trin og melodier inde i dig. Får du ørehængere, har du allerede et meget vågent musikalsk hukommelse.</p>
          </div>
        </div>

        <h3>4. Brug ørehængeren – og blive kvit den igen</h3>
        <p>
          I stedet for at irritere dig over en stædig melodi kan du gøre den til en lille lytteøvelse: hvilket spring danner krogen? Ender frasen åbent, eller falder den rolig ned til tonika? Ofte er det nok at lytte nysgerrig for at løse op løkken.
        </p>
        <p>
          Hvis melodien alligevel ikke vil slippe taget, hjælper gerne fire enkle greb:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hør sangen helt til en ægte slut:</strong> giv hjernen opløsningen den venter på. Når sangen afsluttes ordentlig, falder ofte den åben forventningen til ro.</li>
          <li><strong>Giv arbejdshukommelsen en anden opgave:</strong> Læs højt, løs en ordgåde, eller prøv lidt hovedregning. Det kan hjælpe dig med at flytte opmærksomheden væk fra melodien.</li>
          <li><strong>Spil en kort, afrundet melodi:</strong> et enkelt motiv med en tydelig slutkadence kan overskrive det fastlåste klip.</li>
          <li><strong>Ikke tving den bort:</strong> prøver du hårdt at <em>ikke</em> tænke på sangen, tjekker du hele tiden om den stadig er der – og starter løkken igen.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Til melodiguiden →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetisme i øret →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Hvorfor dukker fejlerne mine op igen? →</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytting og hukommelse</span>
        <h2>En evig løkke som hjernen din bygger selv</h2>
        <p class="article-lead">
          Du hører noen få takter av en låt i forbifarten – og timer senere går akkurat den linjen fortsatt i ring i hodet ditt. Innen musikkpsykologi kalles dette <strong>ufrivillig musikalsk forestilling</strong>, og i hverdagen rett og slett en <strong>øreorm</strong>. At en melodi fester seg så godt, er ingen feil i systemet, men samspillet mellom <strong>gjentakelse</strong>, <strong>forventning</strong> og <strong>musikalsk minne</strong>.
        </p>

        <h3>1. Gjentakelse: hvorfor hjernen elsker mønstre</h3>
        <p>
          En øreorm er nesten aldri en hel sang, men et kompakt utdrag – som regel et refreng eller et kort motiv på to til fire takter. Slike små byggeklosser får lett plass i arbeidsminnet og kan spilles av om og om igjen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sangbar kontur:</strong> typiske øreormer beveger seg mest i små, lette trinn og sprang (sekunder og terser). Øret følger linjen like uanstrengt som en talt setning.</li>
          <li><strong>Én tydelig krok:</strong> blir det for glatt, mister vi interessen; blir det for hoppete, er det vanskelig å huske. En melodi setter seg best når en rolig trinnvis linje har <em>ett</em> tydelig sprang eller en liten rytmisk forskyvning.</li>
          <li><strong>Gjentakelse med en liten vri:</strong> når det samme motivet kommer tilbake med en gang – litt forskjøvet eller med en ny sluttone –, føles det både kjent og spennende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytt og sammenlign: hva fester seg lettest?</h4>
          <p>Begge eksemplene bruker samme toneart og samme tempo. Det første bygger på et gjentatt motiv med ett tydelig sprang oppover; det andre vandrer gjennom store sprang uten gjentakelse:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Fengende løkke (motiv + krok)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: uten gjentakelse</button>
          </div>
        </div>

        <h3>2. Forventning: dragsuget i en åpen løkke</h3>
        <p>
          Hjernen lytter aldri bare passivt til musikk – den gjetter hele tiden ett steg fremover. Den venter på neste pulsslag, neste skalatrinn og ikke minst den harmoniske oppløsningen tilbake til grunntonen (<strong>tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Det ufullstendige blir hengende igjen:</strong> stanser en kjent frase på et spent trinn – som dominant eller ledetone –, savner øret hvilepunktet. I slekt med <strong>Zeigarnik-effekten</strong> for uferdige oppgaver holder hjernen åpne musikalske tanker mer våkne enn de som er ryddig avsluttet.</li>
          <li><strong>Bygget for å rulle videre:</strong> mange poprefreng og 4-akkordsløkker lander aldri helt til ro på en slutt-tonika, men leder harmonisk og rytmisk rett tilbake til første takt. Slutten forbereder starten – en ferdig evighetsløkke.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kjenn draget: åpen eller ferdig?</h4>
          <p>Lytt først til den åpne versjonen: den stopper på ledetonen <strong>H</strong> over dominanten, slik at hodet ditt nesten legger til den manglende <strong>C</strong>-en selv. Lytt deretter til den samme frasen med en rolig avslutning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Åpen slutt (drar videre)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lukket slutt (kommer til ro)</button>
          </div>
        </div>

        <h3>3. Musikalsk minne: den indre lytteløkken</h3>
        <p>
          Grunnen til at du kan høre en melodi i hodet uten høyttalere, er den <strong>fonologiske løkken</strong> i arbeidsminnet. Det er den samme korte huskelappen du bruker for å huske et telefonnummer ved å gjenta det inni deg – bare for tonehøyder, klangfarger og rytmer.
        </p>
        <p>
          Her samarbeider lytting og bevegelse tett: selv stille nynning i tankene vekker motoriske områder for stemme, pust og puls. Når en melodi først ligger godt lagret i langtidsminnet, dukker den lett opp når oppmerksomheten går på tomgang – mens du pusser tenner, går tur, dusjer eller skal sove.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Vanlige utløsere i hverdagen</h5>
            <p>Et enkelt ord fra sangteksten, en lignende rytme som fottrinn eller blinklys, et kjent sted eller rett og slett rolige rutiner uten mye tankearbeid.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Din fordel i hørelæren</h5>
            <p>Nettopp denne indre lytteløkken gjør <strong>audiasjon</strong> mulig – å høre intervaller, trinn og melodier inni deg. Får du øreormer, har du allerede et veldig våkent musikalsk minne.</p>
          </div>
        </div>

        <h3>4. Bruk øreormen – og bli kvitt den igjen</h3>
        <p>
          I stedet for å irritere deg over en sta melodi kan du gjøre den til en liten lytteøvelse: hvilket sprang danner kroken? Ender frasen åpent, eller faller den rolig ned til tonika? Ofte er det nok å lytte nysgjerrig for å løse opp løkken.
        </p>
        <p>
          Hvis melodien likevel ikke vil slippe taket, hjelper gjerne fire enkle grep:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hør sangen helt til en ekte slutt:</strong> gi hjernen oppløsningen den venter på. Når låten avsluttes ordentlig, faller ofte den åpne forventningen til ro.</li>
          <li><strong>Gi arbeidsminnet en annen oppgave:</strong> en kort ordgåte, høytlesning eller litt hoderegning bruker den samme indre løkken og dytter melodien til side.</li>
          <li><strong>Spill en kort, avrundet melodi:</strong> et enkelt motiv med en tydelig sluttkadens kan overskrive det fastlåste klippet.</li>
          <li><strong>Ikke tving den bort:</strong> prøver du hardt å <em>ikke</em> tenke på sangen, sjekker du hele tiden om den fortsatt er der – og starter løkken på nytt.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Til melodiguiden →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikkel: Magnetisme i øret →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikkel: Hvorfor dukker feilene mine opp igjen? →</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Słuch i pamięć</span>
        <h2>Pętla bez końca, którą twój mózg układa sam</h2>
        <p class="article-lead">
          Słyszysz przelotem kilka taktów piosenki – a wiele godzin później ta sama linijka nadal krąży w twojej głowie. Psychologia muzyki nazywa to <strong>mimowolnym wyobrażeniem muzycznym</strong>, a na co dzień mówimy po prostu o <strong>melodii, która wpadła w ucho</strong>. To żaden błąd systemu, lecz wspólne działanie <strong>powtórzenia</strong>, <strong>oczekiwania</strong> i <strong>pamięci muzycznej</strong>.
        </p>

        <h3>1. Powtórzenie: dlaczego mózg lubi wzory</h3>
        <p>
          W głowie prawie nigdy nie gra cały utwór, lecz krótki wycinek – najczęściej refren albo motyw trwający dwa do czterech taktów. Takie porcje bez trudu mieszczą się w pamięci roboczej i dają się odtwarzać raz za razem:
        </p>
        <ul class="article-steps-list">
          <li><strong>Krótki, śpiewny kontur:</strong> chwytliwe melodie poruszają się głównie małymi, łatwymi do zaśpiewania krokami i skokami (sekundami i tercjami). Ucho podąża za taką linią równie swobodnie jak za wypowiedzianym zdaniem.</li>
          <li><strong>Jeden wyrazisty haczyk:</strong> zbyt gładka linia szybko się nudzi, a zbyt skoczna trudno zostaje w pamięci. Najbardziej zapada w pamięć spokojna melodia przełamana <em>jednym</em> wyraźnym skokiem albo drobnym przesunięciem rytmicznym.</li>
          <li><strong>Powtórzenie z lekką zmianą:</strong> gdy ten sam motyw wraca od razu po chwili – nieznacznie przesunięty lub z innym dźwiękiem docelowym –, brzmi znajomo, a zarazem wciąż ciekawie.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Posłuchaj i porównaj: co łatwiej zapada w pamięć?</h4>
          <p>Oba przykłady mają tę samą tonację i to samo tempo. Pierwszy opiera się na powtarzanym motywie z wyraźnym skokiem w górę; drugi błądzi szerokimi skokami bez powtórzeń:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Chwytliwa pętla (motyw + haczyk)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: bez powtórzeń</button>
          </div>
        </div>

        <h3>2. Oczekiwanie: siła otwartej pętli</h3>
        <p>
          Twój mózg nigdy nie słucha muzyki biernie – cały czas zgaduje kolejny krok. Oczekuje następnego pulsu, kolejnego stopnia skali, a przede wszystkim rozwiązania harmonicznego z powrotem na dźwięk spoczynku (<strong>tonikę</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Niedokończone myśli zostają dłużej:</strong> jeśli znana fraza urywa się na napiętym stopniu – na przykład na dominancie lub dźwięku prowadzącym –, uchu brakuje punktu oparcia. Podobnie jak w <strong>efekcie Zeigarnik</strong> przy niedokończonych zadaniach, mózg dłużej podtrzymuje otwarte myśli muzyczne niż te wyraźnie zamknięte.</li>
          <li><strong>Zaprojektowana do powrotu:</strong> wiele popowych refrenów i czteroakordowych pętli wcale nie zatrzymuje się na spokojnej tonice końcowej, lecz harmonicznie i rytmicznie wraca prosto do pierwszego taktu. Koniec od razu przygotowuje początek.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Poczuj przyciąganie: otwarte czy rozwiązane?</h4>
          <p>Posłuchaj najpierw wersji otwartej: zatrzymuje się na dźwięku prowadzącym <strong>H</strong> nad dominantą, więc głowa niemal sama dopowiada brakujące <strong>C</strong>. Potem posłuchaj tej samej frazy ze spokojnym zakończeniem:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Otwarte zakończenie (ciągnie dalej)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Zamknięte zakończenie (uspokaja)</button>
          </div>
        </div>

        <h3>3. Pamięć muzyczna: wewnętrzna pętla słuchowa</h3>
        <p>
          To, że słyszysz melodię w głowie bez głośników, zawdzięczasz <strong>pętli fonologicznej</strong> w pamięci roboczej. To ten sam podręczny notatnik, w którym powtarzasz w myślach numer telefonu – tyle że tutaj przechowuje wysokości dźwięków, barwę i rytm.
        </p>
        <p>
          Słuch i ruch działają w niej razem: samo ciche podśpiewywanie w myślach uruchamia obszary ruchowe odpowiedzialne za głos, oddech i puls. Gdy melodia utrwali się w pamięci długotrwałej, chętnie wraca zawsze wtedy, gdy twoja uwaga nie jest mocno zajęta – przy myciu zębów, na spacerze, pod prysznicem czy tuż przed snem.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Częste wyzwalacze na co dzień</h5>
            <p>Pojedyncze słowo z tekstu piosenki, podobny rytm kroków lub kierunkowskazu, znajome miejsce albo po prostu spokojna rutyna na luzie.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Twój atut w kształceniu słuchu</h5>
            <p>Ta sama wewnętrzna pętla umożliwia <strong>audiację</strong> – słyszenie interwałów, stopni i melodii w myślach. Jeśli melodie łatwo ci się wkręcają, masz już bardzo czujną pamięć muzyczną.</p>
          </div>
        </div>

        <h3>4. Jak wykorzystać taką melodię – i jak ją odpuścić</h3>
        <p>
          Zamiast złościć się na upartą melodię, potraktuj ją jak krótkie ćwiczenie słuchowe: jaki skok tworzy haczyk? Czy fraza zostaje zawieszona, czy opada spokojnie na tonikę? Często już samo uważne posłuchanie rozplątuje pętlę.
        </p>
        <p>
          Gdy melodia nadal nie chce ustąpić, zazwyczaj pomagają cztery proste sposoby:
        </p>
        <ul class="article-steps-list">
          <li><strong>Wysłuchaj utworu do prawdziwego końca:</strong> daj mózgowi rozwiązanie, którego wypatruje. Wyraźne zakończenie piosenki często zamyka otwarte oczekiwanie.</li>
          <li><strong>Zajmij pamięć roboczą czymś innym:</strong> krótka łamigłówka słowna, czytanie na głos albo proste liczenie w pamięci korzystają z tej samej pętli i delikatnie spychają melodię na bok.</li>
          <li><strong>Włącz inną krótką, zamkniętą melodię:</strong> prosty motyw z wyraźną kadencją końcową potrafi nadpisać zablokowany fragment.</li>
          <li><strong>Nie wypychaj jej na siłę:</strong> gdy zmuszasz się, by <em>nie</em> myśleć o piosence, co chwilę sprawdzasz, czy nadal tam jest – i za każdym razem włączasz ją od nowa.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Do przewodnika po melodii →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artykuł: Muzyczny magnetyzm →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artykuł: Dlaczego moje błędy wracają? →</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Poslech a paměť</span>
        <h2>Nekonečná smyčka, kterou si mozek staví sám</h2>
        <p class="article-lead">
          V chůzi zaslechneš pár taktů písně – a o několik hodin později ti přesně tenhle řádek pořád běží hlavou. V psychologii hudby se tomu říká <strong>mimovolná hudební představa</strong>, v běžné řeči třeba <strong>ušní červ</strong>. Že se melodie drží tak tvrdošíjně, není chyba v systému, ale souhra <strong>opakování</strong>, <strong>očekávání</strong> a <strong>hudební paměti</strong>.
        </p>

        <h3>1. Opakování: proč tvůj mozek miluje vzorce</h3>
        <p>
          V hlavě skoro nikdy neuvízne celá píseň, ale kompaktní úsek – většinou refrén nebo krátký motiv o dvou až čtyřech taktech. Právě takové stavební díly dokáže mozek uchopit najednou a přehrávat je znovu a znovu:
        </p>
        <ul class="article-steps-list">
          <li><strong>Krátká, zpěvná kontura:</strong> Typické chytlavé melodie se pohybují převážně v malých, dobře zpívatelných krocích a skocích (sekundy a tercie). Tvé ucho sleduje linku bez námahy jako vyslovenou větu.</li>
          <li><strong>Jediný výrazný háček:</strong> Příliš hladká melodie rychle nudí, příliš skákavá se skoro nedá zapamatovat. Obzvlášť chytlavá je, když na klidnou linku posadí <em>jeden</em> nápadný skok nebo malý rytmický posun.</li>
          <li><strong>Opakování s lehkou obměnou:</strong> Když se tentýž motiv hned potom vrátí – trochu posunutý nebo se změněným cílovým tónem –, působí okamžitě povědomě a zároveň zůstává zajímavý.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: Co spíš uvízne?</h4>
          <p>Obě ukázky mají stejnou tóninu i tempo. První staví na vracejícím se motivu s jasným skokem nahoru; druhá bloudí bez opakování širokými skoky:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Chytlavá smyčka (motiv + háček)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: bez opakování</button>
          </div>
        </div>

        <h3>2. Očekávání: tah otevřené smyčky</h3>
        <p>
          Tvůj mozek nikdy neposlouchá hudbu jen pasivně – pořád hádá o krok dopředu. Očekává další úder pulsu, další stupeň stupnice a hlavně harmonický rozvod zpátky na základní tón (<strong>tóniku</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Neúplné zůstává živější:</strong> Když známá fráze skončí na napjatém stupni – třeba na dominantě nebo citlivém tónu –, chybí uchu bod klidu. Podobně jako u <strong>efektu Zeigarnikové</strong> s nedokončenými úkoly drží mozek otevřené hudební myšlenky vzhůru déle než čistě uzavřené.</li>
          <li><strong>Plynulý skok zpátky:</strong> Mnoho popových refrénů a smyček o 4 akordech na konci vůbec nespočine na klidné závěrečné tónice, ale harmonicky i rytmicky vede rovnou zpátky do prvního taktu. Konec připravuje začátek – hotová nekonečná smyčka.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Vnímej tah: otevřeno, nebo doma?</h4>
          <p>Poslechni si nejdřív otevřenou verzi: skončí na citlivém tónu <strong>H</strong> nad dominantou, takže chybějící <strong>C</strong> si hlava doplní skoro sama. Potom si poslechni tutéž frázi s klidným závěrem:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Otevřený konec (žene se dál)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Uzavřený závěr (dorazí domů)</button>
          </div>
        </div>

        <h3>3. Hudební paměť: vnitřní poslechová smyčka</h3>
        <p>
          To, že slyšíš melodii v hlavě bez reproduktoru, umožňuje <strong>fonologická smyčka</strong> v pracovní paměti. Je to tentýž krátký mezisklad, díky kterému si zapamatuješ telefonní číslo, když si ho neslyšně opakuješ – jen pro výšky tónů, barvy zvuku a rytmy.
        </p>
        <p>
          Poslech a pohyb přitom úzce spolupracují: už při čistě vnitřním zpěvu se zapojují i motorické oblasti pro hlas, dech a takt. A čím častěji se melodie propojila v dlouhodobé paměti, tím snáz naskočí, jakmile tvoje pozornost není úplně zaměstnaná – při čištění zubů, procházce, sprchování nebo těsně před usnutím.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Typické spouštěče v běžném dni</h5>
            <p>Jediné slovo z textu písně, podobný rytmus jako kroky nebo blinkr, známé místo nebo prostě klidná rutina, kdy mozek běží naprázdno.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tvoje výhoda při tréninku sluchu</h5>
            <p>Právě tato vnitřní poslechová smyčka umožňuje <strong>audiaci</strong> – slyšet intervaly, stupně a melodie předem v duchu. Komu melodie uvíznou v hlavě, ten už má velmi bdělou hudební paměť.</p>
          </div>
        </div>

        <h3>4. Jak uvízlou melodii využít – a jak se jí zbavit</h3>
        <p>
          Místo rozčilování nad neodbytnou melodií z ní můžeš udělat malé poslechové cvičení: Který skok tvoří ten výrazný háček? Stoupá linka na konci, nebo klidně klesá na základní tón? Často už toto vědomé naslouchání stačí, aby se smyčka přerušila.
        </p>
        <p>
          Když melodie přesto nechce jít dál, pomohou čtyři prosté cesty:
        </p>
        <ul class="article-steps-list">
          <li><strong>Jednou doposlouchat až do skutečného závěru:</strong> Dej mozku chybějící rozvod. Jakmile píseň čistě dozní, otevřené očekávání se často uzavře samo.</li>
          <li><strong>Zaměstnat vnitřní smyčku jinak:</strong> Krátká slovní hádanka, hlasité čtení nebo pár početních úloh využívají stejnou pracovní paměť a melodii vytlačí.</li>
          <li><strong>Zahrát krátký protimotiv:</strong> Prostá, jasně uzavřená melodie může přepsat uvízlou stopu v pracovní paměti.</li>
          <li><strong>Nevytlačovat ji silou:</strong> Kdo se nutí na píseň <em>nemyslet</em>, pořád kontroluje, jestli tam ještě je – a pokaždé tím smyčku spustí znovu.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Na přehled melodie →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Článek: Magnetismus v uchu →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Článek: Proč se moje chyby vracejí? →</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Dinleme ve hafıza</span>
        <h2>Beyninin kendi kendine kurduğu sonsuz döngü</h2>
        <p class="article-lead">
          Yoldan geçerken bir şarkının yalnızca birkaç ölçüsünü duyarsın – saatler sonra bile o satır hâlâ zihninde dönüp durur. Müzik psikolojisinde buna <strong>istemsiz müzikal imgeleme</strong>, günlük dilde ise <strong>dilime dolanan melodi</strong> denir. Bir melodinin bu kadar inatçı kalması bir hata değil; <strong>tekrar</strong>, <strong>beklenti</strong> ve <strong>müzikal hafızanın</strong> birlikte çalışmasının sonucudur.
        </p>

        <h3>1. Tekrar: Beynin kalıpları neden sever?</h3>
        <p>
          Aklına takılan şey neredeyse hiçbir zaman bütün bir şarkı değildir; genellikle iki ila dört ölçülük kısa bir nakarat ya da küçük bir motiftir. Bu boyuttaki parçalar çalışma belleğine kolayca sığar ve zahmetsizce tekrarlanır:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kısa ve söylenmesi kolay hat:</strong> Akılda kalan melodiler çoğunlukla küçük, rahatça mırıldanılabilen aralıklarla (ikililer ve üçlülerle) ilerler. Kulağın bu çizgiyi konuşma cümlesi gibi kolayca takip eder.</li>
          <li><strong>Tek bir çarpıcı kanca:</strong> Fazla düz bir çizgi çabuk sıkar, fazla sıçramalı bir çizgi ise zor hatırlanır. Sakin adım adım giden bir hatta <em>tek</em> belirgin bir sıçrama ya da küçük bir ritmik kayma eklendiğinde melodi hemen iz bırakır.</li>
          <li><strong>Küçük bir dönüşle tekrar:</strong> Aynı motif hemen ardından biraz kaydırılarak ya da farklı bir hedef seste biterek döndüğünde hem tanıdık hem de canlı duyulur.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Dinle ve karşılaştır: Hangisi daha kolay akılda kalır?</h4>
          <p>İki örnek de aynı tonda ve aynı tempodadır. İlki tekrarlanan bir motif ve net bir yukarı sıçrama üzerine kuruludur; ikincisi tekrarsız geniş sıçramalarla dolaşır:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Akılda kalan döngü (motif + kanca)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Karşıtlık: tekrarsız çizgi</button>
          </div>
        </div>

        <h3>2. Beklenti: Açık kalan döngünün çekimi</h3>
        <p>
          Beynin müziği hiçbir zaman yalnızca pasif biçimde dinlemez; sürekli bir adım sonrasını tahmin eder. Sıradaki nabzı, bir sonraki dereceyi ve özellikle kök sese (<strong>toniğe</strong>) doğru armonik çözülmeyi bekler.
        </p>
        <ul class="article-steps-list">
          <li><strong>Yarım kalan şey daha canlı kalır:</strong> Tanıdık bir cümle gerilimli bir derecede – örneğin dominant ya da yeden seste – durduğunda kulağın eksik kalan durağı hemen hisseder. Yarım bırakılan işlerdeki <strong>Zeigarnik etkisine</strong> benzer biçimde beyin, açık kalan müzikal düşünceleri kapanmış olanlardan daha uzun süre canlı tutar.</li>
          <li><strong>Başa dönmek için kurulmuştur:</strong> Pek çok pop nakaratı ve 4 akorlu döngü sonda huzurlu bir tonikte durmaz; armonik ve ritmik olarak doğrudan ilk ölçüye geri iter. Bitiş, başlangıcı hazırlar.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Çekimi hisset: Açık mı, çözülmüş mü?</h4>
          <p>Önce açık sürümü dinle: Dominant üzerindeki yeden ses <strong>Si</strong>’de durur ve zihnin eksik kalan <strong>Do</strong> sesini neredeyse kendiliğinden tamamlar. Ardından aynı cümlenin sakin bitişini dinle:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Açık bitiş (ileri çeker)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Kapalı bitiş (dinlenir)</button>
          </div>
        </div>

        <h3>3. Müzikal hafıza: İçsel dinleme döngüsü</h3>
        <p>
          Hoparlör olmadan bir melodiyi zihninde duyabilmeni sağlayan şey çalışma belleğindeki <strong>fonolojik döngüdür</strong>. Bir telefon numarasını içinden sessizce tekrar ederek aklında tuttuğun kısa bellek alanı, burada ses yüksekliklerini, tınıyı ve ritmi taşır.
        </p>
        <p>
          Dinleme ve hareket bu döngüde iç içe çalışır: Sadece içinden mırıldanırken bile ses, nefes ve nabızla ilgili motor alanlar harekete geçer. Bir melodi uzun süreli belleğe yerleştikten sonra, dikkatin boş kaldığı anlarda kolayca yüzeye çıkar – diş fırçalarken, yürürken, duşta ya da uykuya dalarken.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Günlük tetikleyiciler</h5>
            <p>Şarkı sözünden tek bir kelime, adım ya da sinyal sesi gibi benzer bir ritim, tanıdık bir mekân ya da zihnin serbest kaldığı sakin bir rutin.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Kulak eğitimindeki avantajın</h5>
            <p>Aynı içsel döngü <strong>iç işitme (audiation)</strong> becerisini mümkün kılar: aralıkları, dereceleri ve melodileri zihninde önceden duymak. Melodilerin aklına takılması, müzikal hafızanın şimdiden çok uyanık olduğunu gösterir.</p>
          </div>
        </div>

        <h3>4. Takılan melodiyi kullanmak – ve bırakmak</h3>
        <p>
          İnatçı bir melodiye kızmak yerine onu kısa bir dinleme alıştırmasına dönüştürebilirsin: Kancayı hangi aralık oluşturuyor? Cümle havada mı kalıyor, yoksa sakin bir biçimde toniğe mi iniyor? Çoğu zaman yalnızca bu meraklı dinleme bile döngüyü çözer.
        </p>
        <p>
          Melodi yine de zihninden gitmiyorsa dört basit yol genellikle işe yarar:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gerçek bir sona kadar dinle:</strong> Beynine aradığı çözülmeyi ver. Şarkının net biçimde bittiğini duymak çoğu zaman açık beklentiyi kapatır.</li>
          <li><strong>Çalışma belleğine başka iş ver:</strong> Kısa bir kelime bulmacası, sesli okumak ya da basit zihinden hesaplar aynı iç döngüyü kullanır ve melodiyi usulca kenara iter.</li>
          <li><strong>Kısa ve net biten başka bir melodi çal:</strong> Açık bir kadansla kapanan sade bir motif, takılı kalan parçanın yerini alabilir.</li>
          <li><strong>Zorla kovmaya çalışma:</strong> Bir şarkıyı <em>düşünmemeye</em> zorlandığında hâlâ orada mı diye sürekli kontrol edersin – ve döngüyü her seferinde yeniden başlatırsın.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Melodi rehberine →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Makale: Müzikal mıknatıs →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Makale: Hatalarım neden geri geliyor? →</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Слух і пам’ять</span>
        <h2>Нескінченна петля, яку мозок будує сам</h2>
        <p class="article-lead">
          Ти мимохідь чуєш кілька тактів пісні – і через кілька годин саме цей рядок досі крутиться в голові. У музичній психології це називають <strong>мимовільними музичними образами</strong>, а в побуті кажуть, що <strong>мелодія причепилася</strong>. Це не збій системи, а злагоджена робота <strong>повторення</strong>, <strong>очікування</strong> та <strong>музичної пам’яті</strong>.
        </p>

        <h3>1. Повторення: чому мозок любить візерунки</h3>
        <p>
          У голові майже ніколи не звучить уся пісня цілком – зазвичай це короткий фрагмент, приспів або мотив на два-чотири такти. Такі компактні блоки легко вміщуються в робочій пам’яті й без зусиль повторюються:
        </p>
        <ul class="article-steps-list">
          <li><strong>Короткий, співучий контур:</strong> нав’язливі мелодії здебільшого рухаються невеликими, зручними для співу кроками й стрибками (секундами й терціями). Вухо стежить за такою лінією так само легко, як за звичайною фразою.</li>
          <li><strong>Один яскравий гачок:</strong> надто рівна лінія швидко набридає, а надто стрибкоподібна погано запам’ятовується. Найкраще тримається в голові спокійна поступенева мелодія з <em>одним</em> виразним стрибком або невеликим ритмічним зсувом.</li>
          <li><strong>Повторення з легким поворотом:</strong> коли той самий мотив одразу повертається – трохи зміщений або з іншим кінцевим звуком –, він здається знайомим і водночас живим.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Послухай і порівняй: що запам’ятається швидше?</h4>
          <p>Обидва приклади звучать в одній тональності й одному темпі. Перший побудований на повторюваному мотиві з чітким стрибком угору; другий блукає широкими стрибками без повторів:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Чіпка петля (мотив + гачок)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Контраст: без повторення</button>
          </div>
        </div>

        <h3>2. Очікування: тяжіння відкритої петлі</h3>
        <p>
          Твій мозок ніколи не слухає музику пасивно – він щомиті передбачає наступний крок. Він чекає на наступний удар пульсу, наступний ступінь гами, а передусім на гармонічне розв’язання до опорного тону (<strong>тоніки</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Незавершене тримається довше:</strong> якщо знайома фраза зупиняється на напруженому ступені – наприклад, на домінанті або ввідному тоні –, слух відчуває брак спокою. Подібно до <strong>ефекту Зейгарнік</strong> для незавершених справ, мозок довше тримає напоготові відкриті музичні думки, ніж завершені.</li>
          <li><strong>Створена для повернення:</strong> багато поп-приспівів і чотиритактових послідовностей наприкінці не зупиняються на спокійній тоніці, а гармонічно й ритмічно підштовхують просто в перший такт. Кінець одразу готує початок.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Відчуй тяжіння: відкрито чи завершено?</h4>
          <p>Спершу послухай відкритий варіант: він зупиняється на ввідному тоні <strong>Сі</strong> над домінантою, тож думка майже сама додає відсутнє <strong>До</strong>. А потім послухай ту саму фразу зі спокійним завершенням:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Відкритий фінал (тягне далі)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Закритий фінал (приходить до спокою)</button>
          </div>
        </div>

        <h3>3. Музична пам’ять: внутрішня слухова петля</h3>
        <p>
          Здатність чути мелодію в голові без динаміків забезпечує <strong>фонологічна петля</strong> в робочій пам’яті. Це той самий короткий уявний блокнот, яким ти утримуєш номер телефону, подумки повторюючи його – тільки тут зберігаються висота звуку, тембр і ритм.
        </p>
        <p>
          Слух і рух працюють у ній разом: навіть тихий спів подумки активує рухові зони голосу, дихання та пульсу. Коли мелодія добре закріпилася в довготривалій пам’яті, вона легко спливає щойно увага стає вільною – під час чищення зубів, прогулянки, душу чи перед сном.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Типові щоденні поштовхи</h5>
            <p>Окреме слово з тексту пісні, схожий ритм кроків або поворотника, знайоме місце чи просто спокійна рутина, коли думки відпочивають.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Твоя перевага в тренуванні слуху</h5>
            <p>Саме ця внутрішня петля робить можливою <strong>аудіацію</strong> – внутрішнє передчуття інтервалів, ступенів і мелодій. Якщо мелодії легко причіплюються, твоя музична пам’ять уже дуже жвава.</p>
          </div>
        </div>

        <h3>4. Як використати нав’язливу мелодію – і як її відпустити</h3>
        <p>
          Замість дратуватися через упертий мотив, перетвори його на коротку вправу для слуху: який стрибок створює гачок? Фраза зависає в повітрі чи спокійно спускається на тоніку? Часто вже саме це уважне слухання розриває петлю.
        </p>
        <p>
          Якщо мелодія все ж не відступає, зазвичай допомагають чотири прості кроки:
        </p>
        <ul class="article-steps-list">
          <li><strong>Дослухай до справжнього фіналу:</strong> дай мозку розв’язання, якого він чекає. Чітке завершення пісні часто закриває відкрите очікування.</li>
          <li><strong>Займи робочу пам’ять чимось іншим:</strong> коротка словесна головоломка, читання вголос або простий усний рахунок задіюють ту саму внутрішню петлю й м’яко витісняють мелодію.</li>
          <li><strong>Увімкни іншу коротку завершену мелодію:</strong> простий мотив із чітким заключним кадансом здатен перезаписати фрагмент, що застряг.</li>
          <li><strong>Не виганяй її силоміць:</strong> коли змушуєш себе <em>не</em> думати про пісню, ти постійно перевіряєш, чи вона ще там – і щоразу запускаєш петлю знову.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">До довідника з мелодії →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Стаття: Музичний магнетизм →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Стаття: Чому мої помилки повертаються? →</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">سننا اور یادداشت</span>
        <h2>ایک مسلسل چکر جو آپ کا دماغ خود بناتا ہے</h2>
        <p class="article-lead">
          آپ چلتے پھرتے کسی گانے کے صرف چند بار سن لیتے ہیں – اور گھنٹوں بعد بھی وہی سطر آپ کے ذہن میں گھومتی رہتی ہے۔ موسیقی کی نفسیات میں اسے <strong>غیر ارادی موسیقی کا تصور</strong> کہا جاتا ہے، اور عام بول چال میں ہم کہتے ہیں کہ <strong>کوئی دھن ذہن میں اٹک گئی</strong>۔ کسی دھن کا یوں چپک جانا کوئی خرابی نہیں، بلکہ <strong>تکرار</strong>، <strong>توقع</strong> اور <strong>موسیقی کی یادداشت</strong> کے باہمی تال میل کا نتیجہ ہے۔
        </p>

        <h3>1. تکرار: آپ کا دماغ نمونوں کو کیوں پسند کرتا ہے</h3>
        <p>
          ذہن میں اٹکنے والی چیز شاذ ہی پورا گانا ہوتی ہے؛ عموماً یہ دو سے چار بار کا ایک مختصر ٹکڑا یا کورس ہوتا ہے۔ اتنا چھوٹا حصہ ورکنگ میموری میں آسانی سے سما جاتا ہے اور بار بار چلتا رہتا ہے:
        </p>
        <ul class="article-steps-list">
          <li><strong>مختصر اور گانے کے قابل لکیر:</strong> یاد رہنے والی دھنیں زیادہ تر چھوٹے اور آسان انٹرولز (سیکنڈ اور تھرڈ) میں چلتی ہیں۔ آپ کا کان اس لکیر کے ساتھ یوں چلتا ہے جیسے کوئی سادہ جملہ سن رہا ہو۔</li>
          <li><strong>ایک نمایاں ہُک:</strong> بہت زیادہ سیدھی دھن جلدی بے رنگ لگتی ہے، اور بہت زیادہ اچھل کود والی دھن یاد رکھنا مشکل ہوتا ہے۔ دھن تب سب سے زیادہ اثر چھوڑتی ہے جب پرسکون قدموں کے ساتھ <em>ایک</em> نمایاں چھلانگ یا ہلکا سا ردھم کا موڑ شامل ہو۔</li>
          <li><strong>ہلکے بدلاؤ کے ساتھ تکرار:</strong> جب وہی موٹف فوراً دوبارہ آتا ہے – تھوڑا سا اوپر نیچے یا نئے اختتامی سُر کے ساتھ – تو وہ مانوس بھی لگتا ہے اور دلچسپ بھی رہتا ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>سنیں اور موازنہ کریں: کون سی دھن زیادہ یاد رہتی ہے؟</h4>
          <p>دونوں مثالیں ایک ہی کلید اور ایک ہی ٹیمپو میں ہیں۔ پہلی مثال ایک بار بار آنے والے موٹف اور اوپر کی واضح چھلانگ پر بنی ہے؛ دوسری بغیر تکرار کے بڑی چھلانگوں میں بھٹکتی ہے:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ یاد رہنے والا چکر (موٹف + ہُک)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ موازنہ: بغیر تکرار کے</button>
          </div>
        </div>

        <h3>2. توقع: کھلے چکر کی کشش</h3>
        <p>
          آپ کا دماغ موسیقی کو کبھی محض خاموشی سے نہیں سنتا – وہ ہر وقت ایک قدم آگے کا اندازہ لگاتا رہتا ہے۔ وہ اگلی نبض، اسکیل کے اگلے درجے اور خاص طور پر بنیادی سُر (<strong>ٹانک</strong>) پر واپس لوٹنے کے سکون کا منتظر رہتا ہے۔
        </p>
        <ul class="article-steps-list">
          <li><strong>ادھوری بات زیادہ جاگتی رہتی ہے:</strong> جب کوئی مانوس جملہ تناؤ والے درجے پر رک جائے – جیسے ڈومیننٹ یا لیڈنگ ٹون – تو کان کو ٹھہراؤ کی کمی فوراً محسوس ہوتی ہے۔ ادھورے کاموں کے <strong>زیگارنک اثر</strong> کی طرح، دماغ کھلے ہوئے موسیقی کے خیال کو مکمل جملے کے مقابلے میں زیادہ دیر تک تازہ رکھتا ہے۔</li>
          <li><strong>دوبارہ شروع کی طرف واپسی:</strong> بہت سے پاپ کورس اور 4 کورڈ والے چکر آخر میں پرسکون ٹانک پر رکتے ہی نہیں، بلکہ آخری کورڈ سیدھا پہلے بار کی طرف دھکیل دیتا ہے – یوں ایک مسلسل چکر بن جاتا ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>کشش محسوس کریں: کھلا یا مکمل؟</h4>
          <p>پہلے کھلا ورژن سنیں: یہ ڈومیننٹ کے اوپر لیڈنگ ٹون <strong>B</strong> پر رک جاتا ہے، اور آپ کا ذہن تقریباً خود ہی غائب سُر <strong>C</strong> جوڑ لیتا ہے۔ پھر اسی جملے کا پرسکون اختتام سنیں:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ کھلا اختتام (آگے کھینچتا ہے)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ مکمل اختتام (سکون پر آتا ہے)</button>
          </div>
        </div>

        <h3>3. موسیقی کی یادداشت: اندرونی سماعتی چکر</h3>
        <p>
          اسپیکر کے بغیر ذہن کے اندر کوئی دھن سن سکنے کی وجہ ورکنگ میموری کا <strong>فونولوجیکل لوپ</strong> ہے۔ یہ وہی مختصر ذہنی کاپی ہے جس میں آپ کسی فون نمبر کو خاموشی سے دہرا کر یاد رکھتے ہیں – بس یہاں یہ سُروں کی اونچائی، آواز کے رنگ اور ردھم کو سنبھالتا ہے۔
        </p>
        <p>
          اس میں سننا اور حرکت ایک ساتھ کام کرتے ہیں: محض دل میں گنگنانے سے بھی آواز، سانس اور نبض سے جڑے حصے متحرک ہو جاتے ہیں۔ جب کوئی دھن طویل مدتی یادداشت میں مضبوط ہو جائے تو وہ تب ابھر آتی ہے جب آپ کا دھیان ہلکا ہو – دانت برش کرتے ہوئے، چہل قدمی میں، نہاتے وقت یا سونے سے ذرا پہلے۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>روزمرہ کے عام محرکات</h5>
            <p>گانے کے بول کا کوئی ایک لفظ، قدموں یا انڈیکیٹر جیسا ملتا جلتا ردھم، کوئی مانوس جگہ یا پھر دماغ کے فارغ لمحوں کی پرسکون روٹین۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>کان کی تربیت میں آپ کا فائدہ</h5>
            <p>یہی اندرونی سماعتی چکر <strong>آڈییشن</strong> کو ممکن بناتا ہے – یعنی انٹرولز، درجوں اور دھنوں کو ذہن کے اندر سن لینا۔ اگر دھنیں آپ کے ذہن میں اٹک جاتی ہیں تو آپ کی موسیقی کی یادداشت پہلے ہی بہت بیدار ہے۔</p>
          </div>
        </div>

        <h3>4. اٹکی ہوئی دھن سے فائدہ اٹھانا – اور اسے جانے دینا</h3>
        <p>
          کسی ضدی دھن سے الجھنے کے بجائے اسے ایک چھوٹی سی سماعتی مشق بنا لیں: کون سی چھلانگ اس کا ہُک بناتی ہے؟ کیا جملہ ہوا میں معلق رہتا ہے یا سکون سے ٹانک پر اترتا ہے؟ اکثر صرف یہ تجسس بھرا سننا ہی چکر کو توڑ دیتا ہے۔
        </p>
        <p>
          اگر دھن پھر بھی نہ جائے تو چار آسان طریقے عموماً مدد کرتے ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>ایک بار اصلی اختتام تک سن لیں:</strong> اپنے دماغ کو وہ حل دے دیں جس کا وہ انتظار کر رہا ہے۔ گانے کا صاف اختتام سن لینے سے کھلی توقع اکثر بند ہو جاتی ہے۔</li>
          <li><strong>ورکنگ میموری کو دوسرا کام دیں:</strong> کوئی مختصر لفظی معما، بلند آواز میں پڑھنا یا ذہنی حساب اسی اندرونی چکر کو مصروف کر کے دھن کو ہٹا دیتا ہے۔</li>
          <li><strong>کوئی اور مختصر، مکمل دھن چلا لیں:</strong> واضح اختتامی کیڈنس والا ایک سادہ موٹف اٹکے ہوئے ٹکڑے کی جگہ لے سکتا ہے۔</li>
          <li><strong>زبردستی بھگانے کی کوشش نہ کریں:</strong> جب آپ خود کو گانے کے بارے میں <em>نہ</em> سوچنے پر مجبور کرتے ہیں تو بار بار جانچتے ہیں کہ وہ اب بھی ہے یا نہیں – اور یوں چکر دوبارہ شروع ہو جاتا ہے۔</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">دھن کے رہنما کی طرف ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">مضمون: موسیقی کی کشش ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">مضمون: میری غلطیاں بار بار کیوں آتی ہیں؟ ←</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الاستماع والذاكرة</span>
        <h2>حلقة متكررة يبنيها دماغك بنفسه</h2>
        <p class="article-lead">
          تسمع عابرًا بضع موازير من أغنية، وبعد ساعات ما يزال السطر نفسه يدور في ذهنك. يسمّي علم نفس الموسيقى هذه الظاهرة <strong>التخيّل الموسيقي اللاإرادي</strong>، وفي الحياة اليومية نقول إن <strong>اللحن علق في الرأس</strong>. بقاء اللحن بهذا الشكل ليس خللًا، بل هو تفاعل دقيق بين <strong>الإعادة</strong> و<strong>التوقّع</strong> و<strong>الذاكرة الموسيقية</strong>.
        </p>

        <h3>1. الإعادة: لماذا يحبّ دماغك الأنماط؟</h3>
        <p>
          نادرًا ما يعلق في ذهنك عمل كامل؛ بل يكون في الغالب مقطعًا قصيرًا – لازمة أو جملة صغيرة من مازورتين إلى أربع موازير. هذه القطع المدمجة تسعها الذاكرة العاملة بسهولة وتعيد تشغيلها من دون جهد:
        </p>
        <ul class="article-steps-list">
          <li><strong>خط قصير سهل الغناء:</strong> الألحان التي تلتصق بالذهن تتحرك غالبًا بمسافات صغيرة يسهل غناؤها (ثوانٍ وثوالث). فتتبعها أذنك بسلاسة كما تتبع جملة منطوقة.</li>
          <li><strong>خطّاف واحد مميّز:</strong> الخط السلس أكثر من اللازم يملّ سريعًا، وكثير القفزات يصعب حفظه. يرسخ اللحن بقوة حين يجمع بين خط هادئ متدرّج و<em>قفزة واحدة</em> لافتة أو إزاحة إيقاعية خفيفة.</li>
          <li><strong>إعادة مع التفاتة لطيفة:</strong> عندما يعود الدافع اللحني نفسه مباشرة – مزاحًا قليلًا أو منتهيًا على نغمة جديدة – يبدو مألوفًا فورًا ويبقى حيويًا في الوقت نفسه.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>استمع وقارن: أيّهما يعلق أسرع؟</h4>
          <p>يشترك المثالان في المقام نفسه والسرعة نفسها. الأول يعتمد على دافع متكرّر مع قفزة صاعدة واضحة؛ والثاني يتجوّل بقفزات واسعة من دون إعادة:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ حلقة جذّابة (دافع + خطّاف)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ مقابل: من دون إعادة</button>
          </div>
        </div>

        <h3>2. التوقّع: جاذبية الحلقة المفتوحة</h3>
        <p>
          لا يستمع دماغك للموسيقى باستسلام أبدًا، بل يتوقّع دائمًا الخطوة التالية. ينتظر النبضة القادمة، والدرجة التالية في السلم، وقبل كل شيء الحلّ الهارموني العائد إلى نغمة الاستقرار (<strong>درجة القرار</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>الناقص يبقى حاضرًا:</strong> إذا توقّفت جملة مألوفة على درجة متوترة – مثل المسيطرة أو النغمة الحساسة – تفتقد الأذن نقطة الاستقرار. وبشكل قريب من <strong>تأثير زيجارنيك</strong> للمهام غير المكتملة، يُبقي الدماغ الأفكار الموسيقية المفتوحة أكثر حضورًا من المنتهية تمامًا.</li>
          <li><strong>مصمّمة للعودة إلى البداية:</strong> كثير من لازمات البوب وتتابعات التآلفات الأربعة لا تستقر في نهايتها على قرار هادئ، بل تدفع الهارموني والإيقاع مباشرة نحو المازورة الأولى – حلقة معدّة لتدور بلا توقّف.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>اشعر بالشدّ: مفتوحة أم مستقرّة؟</h4>
          <p>استمع أولًا إلى النسخة المفتوحة: تتوقف على النغمة الحساسة <strong>B</strong> فوق المسيطرة، فيكاد ذهنك يكمّل نغمة <strong>C</strong> الناقصة من تلقاء نفسه. ثم استمع إلى الجملة نفسها وهي تصل إلى الاستقرار:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ نهاية مفتوحة (تشدّ للأمام)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ نهاية مغلقة (تستقر بهدوء)</button>
          </div>
        </div>

        <h3>3. الذاكرة الموسيقية: حلقة الاستماع الداخلية</h3>
        <p>
          قدرتك على سماع لحن داخل رأسك من دون سمّاعات تعود إلى <strong>الحلقة الفونولوجية</strong> في الذاكرة العاملة. إنها المفكرة الذهنية القصيرة نفسها التي تحفظ بها رقم هاتف عبر تكراره صامتًا – لكنها تحفظ هنا طبقة الصوت ولونه وإيقاعه.
        </p>
        <p>
          وفي هذه الحلقة يعمل السمع والحركة معًا: فمجرد الغناء الصامت في الذهن ينشّط المناطق الحركية للصوت والتنفس والنبض. وحين يرسخ لحن في الذاكرة طويلة المدى، يطفو بسهولة كلما خفّ انشغال انتباهك – عند تنظيف الأسنان أو المشي أو الاستحمام أو قبيل النوم.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>محفّزات يومية شائعة</h5>
            <p>كلمة عابرة من كلمات الأغنية، أو إيقاع مشابه مثل وقع الخطوات أو إشارة السيارة، أو مكان مألوف، أو روتين هادئ حين يرتاح الذهن.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ميزتك في تدريب الأذن</h5>
            <p>هذه الحلقة الداخلية نفسها هي ما يتيح <strong>السمع الداخلي</strong> للمسافات والدرجات والألحان. أن يعلق لحن في ذهنك يعني أن ذاكرتك الموسيقية يقظة بالفعل.</p>
          </div>
        </div>

        <h3>4. استثمار اللحن العالق – والتخلّص منه</h3>
        <p>
          بدل الانزعاج من لحن عنيد، حوّله إلى تمرين استماع سريع: أيّ قفزة تصنع الخطّاف؟ هل تبقى الجملة معلّقة أم تهبط بهدوء إلى درجة القرار؟ غالبًا ما يكفي هذا الاستماع الفضولي لفكّ الحلقة.
        </p>
        <p>
          وإذا أصرّ اللحن على البقاء، فغالبًا ما تفيد أربع طرق بسيطة:
        </p>
        <ul class="article-steps-list">
          <li><strong>الاستماع حتى نهاية حقيقية:</strong> امنح دماغك الحلّ الذي ينتظره. سماع الأغنية وهي تُختتم بوضوح يغلق التوقّع المفتوح في كثير من الأحيان.</li>
          <li><strong>إشغال الذاكرة العاملة بمهمة أخرى:</strong> لغز كلمات قصير أو القراءة بصوت مسموع أو حساب ذهني بسيط يشغل الحلقة الداخلية نفسها ويزيح اللحن بلطف.</li>
          <li><strong>تشغيل لحن قصير ومختوم بوضوح:</strong> جملة بسيطة تنتهي بقفلة موسيقية واضحة يمكنها أن تحلّ محلّ المقطع العالق.</li>
          <li><strong>تجنّب طرده بالقوّة:</strong> إجبار نفسك على <em>عدم</em> التفكير في الأغنية يجعلك تتحقق باستمرار هل ما زالت هناك – فتعيد تشغيل الحلقة كل مرة.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">إلى مرجع اللحن ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">مقال: المغناطيسية الموسيقية ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">مقال: لماذا تعود أخطائي؟ ←</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lyssning &amp; minne</span>
        <h2>En oändlig loop som din hjärna bygger själv</h2>
        <p class="article-lead">
          Du hör några takter av en låt i förbifarten – och timmar senare snurrar just den raden fortfarande i huvudet. Inom musikpsykologin kallas det <strong>ofrivilliga musikaliska minnesbilder</strong>, och i vardagen helt enkelt en <strong>öronmask</strong>. Att en melodi biter sig fast så är inget fel i systemet, utan ett samspel mellan <strong>upprepning</strong>, <strong>förväntan</strong> och <strong>musikaliskt minne</strong>.
        </p>

        <h3>1. Upprepning: varför hjärnan gillar mönster</h3>
        <p>
          En öronmask är nästan aldrig en hel låt, utan ett kompakt utdrag – oftast en refräng eller ett kort motiv på två till fyra takter. Sådana små byggstenar ryms lätt i arbetsminnet och kan spelas upp om och om igen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sångbar kontur:</strong> typiska öronmaskar rör sig mest i små, lättsjungna steg och språng (sekunder och terser). Örat följer linjen lika ledigt som en talad mening.</li>
          <li><strong>En enda tydlig krok:</strong> för slätt blir snabbt tråkigt, för hoppigt är svårt att minnas. En melodi fastnar bäst när en lugn stegvis linje får <em>ett</em> tydligt språng eller en liten rytmisk förskjutning.</li>
          <li><strong>Upprepning med en lätt vändning:</strong> när samma motiv kommer tillbaka direkt – lite förskjutet eller med en ny slutton – känns det genast välbekant utan att tappa spänning.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyssna och jämför: vad fastnar lättast?</h4>
          <p>Båda exemplen har samma tonart och samma tempo. Det första bygger på ett återkommande motiv med ett tydligt språng uppåt; det andra vandrar med vida språng utan upprepning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Medryckande loop (motiv + krok)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: utan upprepning</button>
          </div>
        </div>

        <h3>2. Förväntan: suget i en öppen loop</h3>
        <p>
          Din hjärna lyssnar aldrig bara passivt på musik – den gissar hela tiden ett steg framåt. Den väntar på nästa pulsslag, nästa skalsteg och framför allt den harmoniska upplösningen tillbaka till grundtonen (<strong>tonikan</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Det ofullbordade ligger kvar:</strong> stannar en välbekant fras på ett spänt skalsteg – som dominanten eller ledtonen – märker örat att vilan saknas. Ungefär som vid <strong>Zeigarnik-effekten</strong> för oavslutade uppgifter håller hjärnan öppna musikaliska tankar mer vakna än tydligt avslutade.</li>
          <li><strong>Byggd för att rulla vidare:</strong> många poprefränger och 4-ackordsloopar landar aldrig riktigt på en lugn sluttonika, utan leder harmoniskt och rytmiskt rakt tillbaka till första takten. Slutet förbereder början – en färdig evighetsloop.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Känn suget: öppet eller i mål?</h4>
          <p>Lyssna först på den öppna versionen: den stannar på ledtonen <strong>B</strong> över dominanten, så att huvudet nästan fyller i det saknade <strong>C</strong>-et självt. Lyssna sedan på samma fras med ett lugnt slut:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Öppet slut (drar vidare)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Slutet slut (kommer till ro)</button>
          </div>
        </div>

        <h3>3. Musikaliskt minne: den inre lyssningsloopen</h3>
        <p>
          Att du kan höra en melodi i huvudet utan högtalare beror på den <strong>fonologiska loopen</strong> i arbetsminnet. Det är samma korta minnesyta som hjälper dig att hålla kvar ett telefonnummer genom att upprepa det tyst – bara att den här lagrar tonhöjder, klangfärger och rytm.
        </p>
        <p>
          Lyssning och rörelse samarbetar tätt: även när du bara sjunger tyst i tanken aktiveras motoriska områden för röst, andning och puls. När en melodi väl har satt sig i långtidsminnet dyker den lätt upp när uppmärksamheten går på tomgång – när du borstar tänderna, promenerar, duschar eller ska sova.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Vanliga utlösare i vardagen</h5>
            <p>Ett enstaka ord ur låttexten, en liknande rytm som fotsteg eller blinkers, en bekant plats eller helt enkelt en lugn rutin utan mycket tankearbete.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Din fördel i gehörsträningen</h5>
            <p>Just den här inre loopen gör <strong>audiation</strong> möjlig – att höra intervall, skalsteg och melodier tyst i huvudet. Får du öronmaskar har du redan ett mycket vaket musikaliskt minne.</p>
          </div>
        </div>

        <h3>4. Använd öronmasken – och släpp den igen</h3>
        <p>
          I stället för att reta dig på en envis melodi kan du göra den till en liten lyssningsövning: vilket språng skapar kroken? Slutar frasen öppet eller faller den lugnt ned på tonikan? Ofta räcker det med det nyfikna lyssnandet för att lösa upp loopen.
        </p>
        <p>
          Om melodin ändå inte vill släppa hjälper ofta fyra enkla knep:
        </p>
        <ul class="article-steps-list">
          <li><strong>Lyssna till ett riktigt slut:</strong> ge hjärnan upplösningen den väntar på. När låten får sluta rent stänger sig ofta den öppna förväntningen av sig själv.</li>
          <li><strong>Ge arbetsminnet en annan uppgift:</strong> en kort ordgåta, högläsning eller lite huvudräkning använder samma inre loop och knuffar mjukt bort melodin.</li>
          <li><strong>Spela en kort, tydligt avslutad melodi:</strong> ett enkelt motiv med en klar slutkadens kan skriva över det fastnade klippet.</li>
          <li><strong>Tvinga inte bort den:</strong> försöker du hårt att <em>inte</em> tänka på låten kollar du hela tiden om den är kvar – och startar loopen på nytt varje gång.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Till melodiguiden →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetism i örat →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Varför kommer mina fel tillbaka? →</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ακρόαση και μνήμη</span>
        <h2>Ένας ατέρμονος κύκλος που φτιάχνει το μυαλό μόνο του</h2>
        <p class="article-lead">
          Ακούς περαστικά λίγα μέτρα από ένα τραγούδι – και ώρες αργότερα η ίδια ακριβώς φράση γυρίζει ακόμη στο μυαλό σου. Στη μουσική ψυχολογία αυτό ονομάζεται <strong>ακούσια μουσική νοερή απεικόνιση</strong>, ενώ στην καθημερινότητα λέμε απλώς ότι <strong>μας κόλλησε μια μελωδία</strong>. Δεν είναι σφάλμα του μυαλού, αλλά η συνεργασία ανάμεσα στην <strong>επανάληψη</strong>, την <strong>προσδοκία</strong> και τη <strong>μουσική μνήμη</strong>.
        </p>

        <h3>1. Επανάληψη: γιατί ο εγκέφαλος αγαπά τα μοτίβα</h3>
        <p>
          Σχεδόν ποτέ δεν κολλάει στο μυαλό ένα ολόκληρο τραγούδι, αλλά ένα σύντομο απόσπασμα – συνήθως ένα ρεφρέν ή ένα μικρό μοτίβο δύο έως τεσσάρων μέτρων. Τέτοια κομμάτια χωρούν άνετα στη μνήμη εργασίας και παίζουν ξανά και ξανά χωρίς κόπο:
        </p>
        <ul class="article-steps-list">
          <li><strong>Σύντομο, τραγουδιστό περίγραμμα:</strong> οι μελωδίες που μένουν κινούνται κυρίως με μικρά, εύκολα βήματα και πηδήματα (δευτέρες και τρίτες). Το αυτί ακολουθεί τη γραμμή τόσο φυσικά όσο μια προφορική φράση.</li>
          <li><strong>Ένα μόνο ξεχωριστό αγκίστρι:</strong> ό,τι είναι πολύ επίπεδο κουράζει γρήγορα, ενώ ό,τι πηδάει διαρκώς δεν μένει εύκολα. Μια μελωδία αποτυπώνεται όταν μια ήρεμη βηματική γραμμή συνδυάζεται με <em>ένα</em> χαρακτηριστικό άλμα ή μια μικρή ρυθμική μετατόπιση.</li>
          <li><strong>Επανάληψη με μικρή στροφή:</strong> όταν το ίδιο μοτίβο επιστρέφει αμέσως – λίγο μετατοπισμένο ή με άλλη νότα κατάληξης –, ακούγεται αμέσως οικείο αλλά και ζωντανό.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Άκου και σύγκρινε: τι μένει πιο εύκολα;</h4>
          <p>Και τα δύο παραδείγματα έχουν την ίδια τονικότητα και την ίδια ταχύτητα. Το πρώτο στηρίζεται σε επαναλαμβανόμενο μοτίβο με ένα καθαρό ανοδικό άλμα· το δεύτερο περιπλανιέται με μεγάλα άλματα χωρίς επανάληψη:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Κολλητικός κύκλος (μοτίβο + αγκίστρι)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Αντίθεση: χωρίς επανάληψη</button>
          </div>
        </div>

        <h3>2. Προσδοκία: η έλξη του ανοιχτού κύκλου</h3>
        <p>
          Ο εγκέφαλος δεν ακούει ποτέ μουσική παθητικά – μαντεύει διαρκώς το επόμενο βήμα. Περιμένει τον επόμενο παλμό, την επόμενη βαθμίδα της κλίμακας και κυρίως την αρμονική λύση πίσω στη νότα ηρεμίας (την <strong>τονική</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Ό,τι μένει μισό μένει ενεργό:</strong> όταν μια γνωστή φράση σταματά σε μια βαθμίδα με ένταση – όπως η δεσπόζουσα ή ο προσαγωγέας –, το αυτί νιώθει πως λείπει η ανάπαυση. Παρόμοια με το <strong>φαινόμενο Zeigarnik</strong> στις ημιτελείς δουλειές, ο εγκέφαλος κρατά πιο ζωντανές τις ανοιχτές μουσικές ιδέες από τις ολοκληρωμένες.</li>
          <li><strong>Φτιαγμένο για να ξαναρχίζει:</strong> πολλά ποπ ρεφρέν και κύκλοι τεσσάρων συγχορδιών δεν κλείνουν ήρεμα σε μια τελική τονική, αλλά οδηγούν αρμονικά και ρυθμικά κατευθείαν πίσω στο πρώτο μέτρο – ένας κύκλος έτοιμος να γυρίζει ασταμάτητα.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Νιώσε την έλξη: ανοιχτό ή λυμένο;</h4>
          <p>Άκου πρώτα την ανοιχτή εκδοχή: σταματά στον προσαγωγέα <strong>Σι</strong> πάνω από τη δεσπόζουσα, έτσι που το μυαλό σου σχεδόν συμπληρώνει μόνο του το <strong>Ντο</strong> που λείπει. Μετά άκου την ίδια φράση με ήρεμο κλείσιμο:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Ανοιχτό τέλος (τραβάει μπροστά)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Κλειστό τέλος (ηρεμεί)</button>
          </div>
        </div>

        <h3>3. Μουσική μνήμη: ο εσωτερικός βρόχος ακρόασης</h3>
        <p>
          Το ότι ακούς μια μελωδία στο μυαλό σου χωρίς ηχεία οφείλεται στον <strong>φωνολογικό βρόχο</strong> της μνήμης εργασίας. Είναι το ίδιο μικρό νοερό σημειωματάριο με το οποίο κρατάς έναν αριθμό τηλεφώνου επαναλαμβάνοντάς τον σιωπηλά – μόνο που εδώ αποθηκεύει τονικό ύψος, ηχόχρωμα και ρυθμό.
        </p>
        <p>
          Ακρόαση και κίνηση συνεργάζονται στενά: ακόμη και το σιωπηλό τραγούδι στο μυαλό ενεργοποιεί κινητικές περιοχές για τη φωνή, την αναπνοή και τον παλμό. Μόλις μια μελωδία ριζώσει στη μακροπρόθεσμη μνήμη, ξεπετάγεται εύκολα όταν η προσοχή σου μένει χαλαρή – στο βούρτσισμα των δοντιών, στο περπάτημα, στο ντους ή λίγο πριν τον ύπνο.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Συνηθισμένες αφορμές της ημέρας</h5>
            <p>Μια τυχαία λέξη από τους στίχους, ένας παρόμοιος ρυθμός όπως βήματα ή φλας αυτοκινήτου, ένα οικείο μέρος ή απλώς μια ήρεμη ρουτίνα χωρίς έντονη σκέψη.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Το πλεονέκτημά σου στην εξάσκηση της ακοής</h5>
            <p>Ο ίδιος εσωτερικός βρόχος κάνει δυνατή την <strong>εσωτερική ακρόαση</strong> – να ακούς νοερά διαστήματα, βαθμίδες και μελωδίες. Όταν σου κολλάει μια μελωδία, η μουσική σου μνήμη είναι ήδη πολύ ζωντανή.</p>
          </div>
        </div>

        <h3>4. Πώς να αξιοποιήσεις τη μελωδία – και πώς να φύγει</h3>
        <p>
          Αντί να εκνευρίζεσαι με μια επίμονη μελωδία, κάνε την μια μικρή άσκηση ακοής: ποιο άλμα φτιάχνει το αγκίστρι; Μένει η φράση μετέωρη ή κατεβαίνει ήρεμα στην τονική; Συχνά αρκεί αυτή η προσεκτική ακρόαση για να λυθεί ο κύκλος.
        </p>
        <p>
          Αν η μελωδία επιμένει παρ’ όλα αυτά, συνήθως βοηθούν τέσσερις απλοί τρόποι:
        </p>
        <ul class="article-steps-list">
          <li><strong>Άκουσέ τη ως ένα αληθινό τέλος:</strong> δώσε στον εγκέφαλο τη λύση που περιμένει. Όταν το τραγούδι κλείνει καθαρά, η ανοιχτή προσδοκία συχνά σβήνει μόνη της.</li>
          <li><strong>Δώσε άλλη δουλειά στη μνήμη εργασίας:</strong> ένα μικρό παιχνίδι λέξεων, διάβασμα δυνατά ή λίγες νοερές πράξεις απασχολούν τον ίδιο βρόχο και παραμερίζουν τη μελωδία.</li>
          <li><strong>Βάλε ένα σύντομο, ολοκληρωμένο μοτίβο:</strong> μια απλή μελωδία με καθαρή τελική πτώση μπορεί να αντικαταστήσει το απόσπασμα που έχει κολλήσει.</li>
          <li><strong>Μην τη διώχνεις με το ζόρι:</strong> όταν πιέζεις τον εαυτό σου να <em>μην</em> τη σκεφτεί, ελέγχεις διαρκώς αν είναι ακόμη εκεί – και ξαναρχίζεις τον κύκλο κάθε φορά.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Στον οδηγό μελωδίας →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Άρθρο: Μουσικός μαγνητισμός →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Άρθρο: Γιατί επιστρέφουν τα λάθη μου; →</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kuuntelu ja muisti</span>
        <h2>Luuppi, jonka aivosi rakentavat ihan itse</h2>
        <p class="article-lead">
          Kuulet ohimennen muutaman tahdin jostakin kappaleesta – ja tuntien päästä juuri se säe pyörii yhä päässäsi. Musiikkipsykologit kutsuvat tätä <strong>tahattomaksi musiikilliseksi mielikuvaksi</strong>, arjessa se on <strong>korvamato</strong>. Kun melodia jää näin kiinni, se ei ole häiriö vaan seurausta siitä, että <strong>toisto</strong>, <strong>odotus</strong> ja <strong>musiikillinen muisti</strong> toimivat tiiviisti yhdessä.
        </p>

        <h3>1. Toisto: miksi aivosi rakastavat kuvioita</h3>
        <p>
          Korvamato on tuskin koskaan koko kappale. Yleensä se on tiivis pätkä – kertosäkeen koukku tai lyhyt, kahden tai neljän tahdin aihe. Sen kokoiset palat mahtuvat hyvin työmuistiin ja soivat uudelleen vaivatta:
        </p>
        <ul class="article-steps-list">
          <li><strong>Lyhyt, laulettava linja:</strong> Tarttuvat melodiat kulkevat enimmäkseen pienin, helposti laulettavin askelin ja hypyin (sekunnein ja terssein). Korvasi seuraa linjaa yhtä luontevasti kuin puhuttua lausetta.</li>
          <li><strong>Yksi mieleen jäävä koukku:</strong> Liian sileä tuntuu ennalta arvattavalta, liian hyppivää on vaikea pitää mielessä. Melodia tarttuu parhaiten, kun rauhallinen asteittainen linja yhdistyy <em>yhteen</em> tunnusomaiseen hyppyyn tai rytmiseen käänteeseen.</li>
          <li><strong>Toisto pienellä käänteellä:</strong> Kun sama aihe palaa heti – hieman siirrettynä tai uuteen säveleen päättyen – se tuntuu tutulta ja pysyy silti kiinnostavana.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kuuntele ja vertaa: kumpi jää helpommin mieleen?</h4>
          <p>Molemmissa esimerkeissä on sama sävellaji ja tempo. Ensimmäinen rakentuu toistuvalle aiheelle, jossa on yksi selvä koukku ylöspäin; toinen harhailee suurin hypyin ilman toistoa:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Tarttuva luuppi (aihe + koukku)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Vertailuksi: ilman toistoa</button>
          </div>
        </div>

        <h3>2. Odotus: avoimen luupin veto</h3>
        <p>
          Aivosi eivät koskaan kuuntele musiikkia passiivisesti – ne ennustavat aina askelen eteenpäin. Ne odottavat seuraavaa iskua, seuraavaa sävelastetta ja ennen kaikkea harmonista purkausta takaisin kotisävelelle (<strong>toonikalle</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Keskeneräiset ajatukset pysyvät vireillä:</strong> Kun tuttu fraasi pysähtyy jännitteiselle asteelle – kuten dominantille tai johtosävelelle – korvasi huomaa puuttuvan laskeutumisen. Samoin kuin keskeneräisissä tehtävissä (<strong>Zeigarnik-ilmiö</strong>), aivot pitävät avoimia musiikillisia ajatuksia lähempänä pintaa kuin siististi loppuun vietyjä.</li>
          <li><strong>Tehty palaamaan alkuun:</strong> Monet popkertosäkeet ja neljän soinnun luupit eivät koskaan asetu lopulliselle, lepäävälle toonikalle. Sen sijaan viimeinen sointu ja kohotahdin sävelet nojaavat suoraan takaisin ensimmäiseen tahtiin – tarkoituksellinen päättymätön luuppi.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tunne veto: avoin vai levossa?</h4>
          <p>Kuuntele ensin avoin versio: se pysähtyy johtosäveleen <strong>H</strong> dominantin päällä, ja mielesi melkein täydentää puuttuvan <strong>C:n</strong> itsestään. Kuuntele sitten, miten sama fraasi päätyy rauhassa lepoon:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Avoin loppu (vetää eteenpäin)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Suljettu loppu (tulee lepoon)</button>
          </div>
        </div>

        <h3>3. Musiikillinen muisti: sisäinen kuuntelun kehä</h3>
        <p>
          Kuulet melodian päässäsi ilman kaiuttimia <strong>fonologisen kehän</strong> ansiosta, joka on osa työmuistia. Se on sama lyhyt muistilappu, jolla pidät puhelinnumeron mielessä toistamalla sitä hiljaa – tällä kertaa se vain tallentaa sävelkorkeutta, sointiväriä ja rytmiä.
        </p>
        <p>
          Kuuntelu ja liike kytkeytyvät siinä tiiviisti toisiinsa: jo hiljainen laulaminen mielessä aktivoi äänen, hengityksen ja sykkeen liikealueita. Kun melodia on hioutunut syvälle pitkäkestoiseen muistiin, se nousee pintaan etenkin silloin, kun huomiosi on kevyesti varattu – hampaita pestessä, kävelyllä, suihkussa tai nukahtaessa.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Arjen tavallisia laukaisijoita</h5>
            <p>Yksittäinen sana sanoituksesta, sopiva rytmi kuten askeleet tai vilkku, tuttu paikka tai hiljainen rutiini, kun mieli käy tyhjäkäynnillä.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Miksi tästä on apua sävelkorvalle</h5>
            <p>Juuri sama sisäinen kuuntelun kehä kannattelee <strong>audiaatiota</strong> eli sisäistä kuulemista: intervallien, sävelasteiden ja melodioiden kuulemista hiljaa mielessä. Jos saat korvamatoja, musiikillinen muistisi on jo täysin hereillä.</p>
          </div>
        </div>

        <h3>4. Korvamadosta harjoitukseksi – ja irti siitä</h3>
        <p>
          Älä taistele sitkeää melodiaa vastaan, vaan tee siitä nopea kuunteluharjoitus: mikä hyppy luo koukun? Jääkö fraasi leijumaan, vai asettuuko se rauhassa toonikalle? Usein jo siirtyminen uteliaaseen kuunteluun riittää avaamaan kehän.
        </p>
        <p>
          Kun melodia ei silti suostu lähtemään, neljä yksinkertaista keinoa auttaa yleensä:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kuuntele kappale oikeaan loppuun asti:</strong> Anna aivoillesi purkaus, jota ne yhä tavoittelevat. Kun kuulet kappaleen päättyvän selvästi, avoin odotus usein sulkeutuu.</li>
          <li><strong>Anna työmuistille muuta tekemistä:</strong> Nopea sanapeli, ääneen lukeminen tai pieni päässälasku käyttää samaa sisäistä kehää ja työntää melodian lempeästi syrjään.</li>
          <li><strong>Soita sen tilalle lyhyt, purkautuva melodia:</strong> Yksinkertainen melodia, jossa on selvä lopuke, voi korvata juuttuneen pätkän työmuistissa.</li>
          <li><strong>Älä yritä pakottaa sitä pois:</strong> Kun yrität kovasti <em>olla ajattelematta</em> melodiaa, tarkistat koko ajan, onko se vielä siellä – ja käynnistät kehän joka kerta uudelleen.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Siirry melodian tietosivulle →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikkeli: Musiikillinen magnetismi →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikkeli: Miksi virheeni palaavat yhä uudelleen? →</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Escuta &amp; memória</span>
        <h2>Um loop que o cérebro monta sozinho</h2>
        <p class="article-lead">
          Você ouve de passagem alguns compassos de uma música, e horas depois aquele trecho continua girando na cabeça. A psicologia da música chama isso de <strong>imagem musical involuntária</strong>; no dia a dia, é a famosa <strong>música chiclete</strong>. Uma melodia que gruda assim não é defeito do sistema, mas o resultado de <strong>repetição</strong>, <strong>expectativa</strong> e <strong>memória musical</strong> trabalhando juntas.
        </p>

        <h3>1. Repetição: por que o cérebro adora padrões</h3>
        <p>
          O que gruda quase nunca é a música inteira. Geralmente é um trecho compacto: o gancho do refrão ou um motivo curto de dois a quatro compassos. Pedaços desse tamanho cabem bem na memória de trabalho e se repetem sem esforço:
        </p>
        <ul class="article-steps-list">
          <li><strong>Contorno curto e cantável:</strong> melodias marcantes andam sobretudo em passos e saltos pequenos, fáceis de cantar (segundas e terças). O ouvido segue a linha com a naturalidade de uma frase falada.</li>
          <li><strong>Um gancho marcante:</strong> liso demais fica previsível; saltado demais é difícil de guardar. Uma melodia gruda melhor quando uma linha calma por graus conjuntos se junta a <em>um</em> salto ou toque rítmico diferente.</li>
          <li><strong>Repetição com uma pequena virada:</strong> quando o mesmo motivo volta logo, um pouco deslocado ou terminando em outra nota, ele parece familiar na hora e continua interessante.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ouça &amp; compare: o que gruda mais?</h4>
          <p>Os dois exemplos têm a mesma tonalidade e o mesmo andamento. O primeiro usa um motivo repetido com um gancho claro para cima; o segundo passeia por saltos amplos sem repetição:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Loop que gruda (motivo + gancho)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contraste: sem repetição</button>
          </div>
        </div>

        <h3>2. Expectativa: a atração de um loop aberto</h3>
        <p>
          O cérebro nunca ouve música de forma passiva: está sempre prevendo o próximo passo. Ele antecipa o próximo tempo, o próximo grau e, acima de tudo, o alívio harmônico de voltar para a nota de casa (a <strong>tônica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Pensamentos inacabados continuam ativos:</strong> quando uma frase conhecida para em um grau tenso, como a dominante ou a sensível, o ouvido percebe que falta a chegada. Como no <strong>efeito Zeigarnik</strong> das tarefas inacabadas, o cérebro mantém ideias musicais abertas mais perto da superfície do que as bem resolvidas.</li>
          <li><strong>Feito para dar a volta:</strong> muitos refrões pop e loops de 4 acordes nunca repousam em uma tônica final. O último acorde e a anacruse se inclinam direto para o compasso 1: um loop infinito de propósito.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Sinta a atração: aberto ou resolvido?</h4>
          <p>Ouça primeiro a versão aberta: ela para na sensível, <strong>Si</strong>, sobre a dominante, e a mente quase completa sozinha o <strong>Dó</strong> que falta. Depois ouça a mesma frase chegar em paz ao repouso:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Final aberto (puxa para a frente)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Final fechado (repousa)</button>
          </div>
        </div>

        <h3>3. Memória musical: o loop da escuta interna</h3>
        <p>
          Você consegue ouvir uma melodia na cabeça sem caixa de som graças à <strong>alça fonológica</strong> da memória de trabalho. É o mesmo bloquinho mental que guarda um número de telefone enquanto você o repete em silêncio; só que aqui ele guarda altura, timbre e ritmo.
        </p>
        <p>
          Nesse loop, escuta e movimento estão muito ligados: até cantar em silêncio, só na cabeça, ativa áreas motoras da voz, da respiração e do pulso. Quando uma melodia já está bem gravada na memória de longo prazo, ela costuma aparecer sempre que a atenção está só levemente ocupada: escovando os dentes, caminhando, no banho ou pegando no sono.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Gatilhos comuns do dia a dia</h5>
            <p>Uma palavra solta da letra, um ritmo parecido, como passos ou a seta do carro, um lugar conhecido ou simplesmente uma rotina tranquila, com a mente em ponto morto.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Por que isso ajuda no treino auditivo</h5>
            <p>É exatamente esse loop interno que move a <strong>audiação</strong>: ouvir por dentro, em silêncio, intervalos, graus da escala e melodias. Se músicas grudam na sua cabeça, sua memória musical já está bem acordada.</p>
          </div>
        </div>

        <h3>4. Transformar em treino e deixar ir</h3>
        <p>
          Em vez de brigar com uma melodia teimosa, trate-a como um pequeno exercício de escuta: qual salto cria o gancho? A frase termina suspensa ou repousa com calma na tônica? Muitas vezes, essa mudança para a escuta curiosa já basta para desfazer o loop.
        </p>
        <p>
          Se a música ainda se recusar a ir embora, quatro passos simples costumam ajudar:
        </p>
        <ul class="article-steps-list">
          <li><strong>Ouça até um final de verdade:</strong> dê ao cérebro a resolução que ele procura. Ouvir a música terminar com clareza muitas vezes fecha a expectativa aberta.</li>
          <li><strong>Dê outra tarefa à memória de trabalho:</strong> uma palavra cruzada rápida, ler em voz alta ou fazer contas de cabeça usam o mesmo loop interno e empurram a melodia de lado com suavidade.</li>
          <li><strong>Ouça uma melodia curta e resolvida:</strong> uma melodia simples com cadência final clara pode substituir o trecho preso na memória de trabalho.</li>
          <li><strong>Não force:</strong> quem tenta com todas as forças <em>não</em> pensar em uma melodia fica conferindo se ela ainda está lá, e o loop recomeça a cada vez.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Ir para a referência de Melodia →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artigo: Magnetismo musical →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artigo: Por que meus erros voltam? →</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">聴くことと記憶</span>
        <h2>脳がひとりでに作るループ</h2>
        <p class="article-lead">
          たまたま数小節聴いただけの曲が、何時間たっても頭の中で回っている。音楽心理学では<strong>不随意的音楽イメージ</strong>、ふだんの言葉では<strong>イヤーワーム（耳の虫）</strong>と呼びます。メロディがこんなふうに残るのは、故障ではありません。<strong>繰り返し</strong>、<strong>予想</strong>、<strong>音楽の記憶</strong>が、ぴったり協力した結果です。
        </p>

        <h3>1. 繰り返し：脳はパターンが大好き</h3>
        <p>
          頭から離れないのは、曲全体であることはほとんどありません。たいていは短い断片、サビのフックや2〜4小節の動機です。このくらいの大きさは作業記憶にすっぽり収まり、楽々と再生されます：
        </p>
        <ul class="article-steps-list">
          <li><strong>短くて歌いやすい形：</strong>覚えやすいメロディは、主に小さな、歌いやすい音程（2度と3度）で動きます。耳は、話し言葉のように自然に線を追います。</li>
          <li><strong>心に残るフックが1つ：</strong>なめらかすぎると先が読め、跳びすぎると覚えにくくなります。いちばん残るのは、落ち着いた順次進行に、特徴のある跳躍やリズムが<em>1つ</em>だけあるメロディです。</li>
          <li><strong>少しだけ変えた繰り返し：</strong>同じ動機がすぐに、少しずれたり、新しい音に着いたりして戻ってくると、なじみがあるのに飽きません。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>聴き比べる：耳に残りやすいのはどちら？</h4>
          <p>どちらも、調とテンポは同じです。1つ目は、繰り返す動機と、上へのはっきりしたフックがあります。2つ目は、繰り返しなしに大きな跳躍でさまよいます：</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ 耳に残るループ（動機＋フック）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ 対比：繰り返しなし</button>
          </div>
        </div>

        <h3>2. 予想：開いたループの引力</h3>
        <p>
          脳は、音楽をただ受け身で聴いてはいません。いつも一歩先を予想しています。次の拍、音階の次の音、そして何より、「家」の音（<strong>主音</strong>）への和声の解決を待っています。
        </p>
        <ul class="article-steps-list">
          <li><strong>終わっていない考えは残る：</strong>よく知っているフレーズが、ドミナントや導音のような緊張した音で止まると、耳は着地がないことに気づきます。終わっていない仕事の<strong>ツァイガルニク効果</strong>と似ていて、脳は、きれいに解決したアイデアより、開いたままのアイデアを近くに置いておきます。</li>
          <li><strong>戻るように作られている：</strong>多くのポップスのサビや4つのコードのループは、最後の主和音に落ち着きません。最後のコードと弱起の音が、そのまま1小節目へ傾きます。わざと作られた、終わらないループです。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>引力を感じる：開いている？ 落ち着いている？</h4>
          <p>まず開いたほうを聴きましょう。ドミナントの上の導音<strong>B</strong>で止まるので、足りない<strong>C</strong>を、頭がほとんど自分で補ってしまいます。次に、同じフレーズが穏やかに落ち着くところを聴きます：</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ 開いた終わり（先へ引っぱる）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ 閉じた終わり（落ち着く）</button>
          </div>
        </div>

        <h3>3. 音楽の記憶：頭の中の聴くループ</h3>
        <p>
          スピーカーなしでメロディが頭の中に聞こえるのは、作業記憶の<strong>音韻ループ</strong>のおかげです。電話番号を心の中で繰り返して覚えておくのと同じ、短いメモ帳です。ただし、ここに入るのは、音の高さ、音色、リズムです。
        </p>
        <p>
          このループの中では、聴くことと動くことが強く結びついています。声を出さずに頭の中で歌うだけでも、声、息、拍の運動の領域が働きます。長期記憶に深く刻まれたメロディは、注意が少しゆるんだときに浮かんできます。歯みがき、散歩、シャワー、眠りに落ちるときなどです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ふだんの生活のきっかけ</h5>
            <p>歌詞の中の言葉、足音やウインカーのような似たリズム、なじみのある場所、頭が休んでいる静かなとき。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>耳の練習に役立つわけ</h5>
            <p>まさにこの内側のループが、<strong>内的聴覚（オーディエーション）</strong>を支えています。音程や階名、メロディを、頭の中だけで聴く力です。曲が頭から離れないのは、音楽の記憶がもうしっかり目を覚ましている証拠です。</p>
          </div>
        </div>

        <h3>4. 離れない曲を練習に変える、そして手放す</h3>
        <p>
          しつこいメロディと戦う代わりに、短い聴音の練習にしてみましょう。フックを作っているのは、どの跳躍？ フレーズは宙ぶらりんで終わる？ それとも主音に落ち着く？ 好奇心をもって聴くだけで、ループがほどけることがよくあります。
        </p>
        <p>
          それでも離れないときは、たいてい4つの簡単な方法が役に立ちます：
        </p>
        <ul class="article-steps-list">
          <li><strong>本当の終わりまで聴く：</strong>脳がずっと求めていた解決を与えましょう。曲がきれいに終わるのを聴くと、開いた予想が閉じることがよくあります。</li>
          <li><strong>作業記憶に別の仕事を：</strong>短い言葉のパズル、音読、暗算などは、同じ内側のループを使うので、メロディをやさしく脇へ押しやります。</li>
          <li><strong>短くて、きちんと終わる曲を：</strong>はっきりした終止のある簡単なメロディが、残った断片を作業記憶の中で上書きしてくれます。</li>
          <li><strong>無理に追い払わない：</strong>メロディを<em>考えないように</em>がんばると、まだあるかどうかを何度も確かめることになり、そのたびにループが始まってしまいます。</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">メロディの図鑑へ →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">記事：音楽の引力 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">記事：同じ間違いが、なぜ戻ってくる？ →</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">듣기와 기억</span>
        <h2>뇌가 스스로 만드는 끝없는 반복</h2>
        <p class="article-lead">
          지나가다가 노래 몇 마디를 들었을 뿐인데, 몇 시간 뒤에도 바로 그 소절이 머릿속에서 돌아가요. 음악 심리학에서는 <strong>비자발적 음악 심상</strong>, 일상에서는 <strong>귀벌레(이어웜)</strong>라고 해요. ‘수능 금지곡’이라는 말도 있죠. 멜로디가 이렇게 끈질기게 남는 것은 고장이 아니라 <strong>반복</strong>, <strong>기대</strong>, <strong>음악 기억</strong>이 함께 일한 결과예요.
        </p>

        <h3>1. 반복: 뇌는 왜 무늬를 좋아할까요?</h3>
        <p>
          귀벌레는 거의 언제나 노래 전체가 아니라 짧은 조각이에요. 대개 후렴이나 두 마디에서 네 마디짜리 짧은 동기예요. 뇌는 바로 이런 조각을 한 번에 잡아서 자꾸 다시 틀 수 있어요:
        </p>
        <ul class="article-steps-list">
          <li><strong>짧고 부르기 쉬운 선:</strong> 전형적인 귀벌레는 주로 부르기 쉬운 작은 음정(2도와 3도)으로 움직여요. 귀는 말 한마디처럼 힘들이지 않고 선을 따라가요.</li>
          <li><strong>눈에 띄는 고리 딱 하나:</strong> 너무 매끄러우면 금방 지루하고, 너무 뛰면 외우기 어려워요. 차분한 선에 눈에 띄는 도약 <em>하나</em>나 작은 리듬의 엇갈림이 있을 때 멜로디가 특히 귀에 잘 남아요.</li>
          <li><strong>살짝 비튼 반복:</strong> 같은 동기가 바로 이어서 한 번 더, 조금 옮겨지거나 목표 음이 바뀌어 돌아오면 바로 익숙하면서도 여전히 재미있어요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>듣기 체크: 어느 쪽이 더 잘 남나요?</h4>
          <p>두 예는 조성도 빠르기도 같아요. 첫 번째는 위로 뛰는 뚜렷한 도약이 있는 동기를 되풀이하고, 두 번째는 되풀이 없이 크게 뛰어다녀요:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ 귀에 남는 루프 (동기 + 고리)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ 비교: 반복 없음</button>
          </div>
        </div>

        <h3>2. 기대: 열린 루프가 끌어당기는 힘</h3>
        <p>
          뇌는 음악을 그저 듣기만 하지 않아요. 늘 한 걸음 앞을 짐작해요. 다음 박, 음계의 다음 음, 그리고 무엇보다 으뜸음(<strong>으뜸화음</strong>)으로 돌아가는 화성의 해결을 기대해요.
        </p>
        <ul class="article-steps-list">
          <li><strong>끝나지 않은 것이 더 오래 남아요:</strong> 익숙한 프레이즈가 딸림화음이나 이끎음 같은 긴장된 곳에서 끊기면 귀는 쉴 곳을 찾지 못해요. 끝내지 못한 일에 관한 <strong>자이가르닉 효과</strong>처럼, 뇌는 열린 음악 생각을 깔끔하게 끝난 것보다 더 오래 깨워 둬요.</li>
          <li><strong>이음매 없이 되돌아가기:</strong> 많은 팝 후렴과 네 코드 루프는 끝에서 편안한 으뜸화음에 오래 머물지 않아요. 화성과 리듬이 바로 첫 마디로 다시 이끌어요. 끝이 처음을 준비하는, 잘 만든 무한 루프예요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>끌림을 느껴 보세요: 열려 있나요, 도착했나요?</h4>
          <p>먼저 열린 버전을 들어 보세요. 딸림화음 위의 이끎음 <strong>B</strong>에서 끊겨서, 빠진 <strong>C</strong>를 머리가 거의 저절로 채워요. 그다음 편안하게 끝나는 같은 프레이즈를 들어 보세요:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ 열린 끝 (계속 나아가요)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ 닫힌 끝 (도착해요)</button>
          </div>
        </div>

        <h3>3. 음악 기억: 마음속의 듣기 고리</h3>
        <p>
          스피커 없이도 머릿속으로 멜로디를 들을 수 있는 것은 작업 기억의 <strong>음운 고리</strong> 덕분이에요. 전화번호를 소리 없이 되풀이해서 외울 때 쓰는 바로 그 짧은 저장소예요. 다만 음높이, 음색, 리듬에 쓸 뿐이에요.
        </p>
        <p>
          이때 듣기와 움직임이 긴밀하게 함께 일해요. 마음속으로만 따라 불러도 목소리, 호흡, 박자를 맡은 운동 영역이 함께 깨어나요. 그리고 멜로디가 장기 기억에 자주 이어질수록 더 쉽게 튀어나와요. 주의가 꽉 차 있지 않을 때, 곧 이를 닦거나 산책하거나 샤워하거나 잠들기 직전에요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>일상에서 흔한 계기</h5>
            <p>가사 속 낱말 하나, 발걸음이나 깜빡이와 비슷한 리듬, 익숙한 장소, 아니면 그저 뇌가 쉬는 동안의 조용한 일상.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>음감 훈련에서 얻는 이점</h5>
            <p>바로 이 마음속 듣기 고리가 <strong>오디에이션</strong>을 가능하게 해요. 음정, 음도, 멜로디를 마음속으로 미리 듣는 힘이에요. 귀벌레가 자주 생긴다면 음악 기억이 벌써 아주 활발하다는 뜻이에요.</p>
          </div>
        </div>

        <h3>4. 귀벌레 활용하기, 그리고 떠나보내기</h3>
        <p>
          끈질긴 멜로디에 짜증 내는 대신 작은 듣기 연습으로 삼아 보세요. 눈에 띄는 고리는 어느 도약인가요? 선이 끝에서 올라가나요, 아니면 으뜸음으로 차분히 내려오나요? 이렇게 의식해서 듣기만 해도 루프가 끊길 때가 많아요.
        </p>
        <p>
          그래도 멜로디가 떠나지 않으면 간단한 네 가지 방법이 있어요:
        </p>
        <ul class="article-steps-list">
          <li><strong>진짜 끝까지 한 번 듣기:</strong> 빠진 해결을 뇌에 주세요. 노래가 깔끔하게 끝나면 열린 기대도 저절로 닫힐 때가 많아요.</li>
          <li><strong>마음속 고리에 다른 일 주기:</strong> 짧은 낱말 퍼즐, 소리 내어 읽기, 계산 문제 몇 개는 같은 작업 기억을 써서 멜로디를 밀어내요.</li>
          <li><strong>짧은 다른 동기 연주하기:</strong> 단순하고 뚜렷하게 끝나는 멜로디가 작업 기억에 걸린 자국을 덮어쓸 수 있어요.</li>
          <li><strong>억지로 밀어내지 않기:</strong> 노래를 생각하지 않으려고 애쓰면 아직 있는지 자꾸 확인하게 되고, 그때마다 루프가 다시 시작돼요.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">멜로디 자료로 가기 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">글: 귓속의 자석 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">글: 틀린 문제가 왜 다시 나올까요? →</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hallás és emlékezet</span>
        <h2>Egy végtelen hurok, amelyet maga az agyad épít</h2>
        <p class="article-lead">
          Elhaladtodban hallasz pár ütemet egy dalból – és órákkal később még mindig pontosan ez a sor jár a fejedben. A zenepszichológiában ennek <strong>akaratlan zenei képzelet</strong> a neve, a hétköznapokban egyszerűen <strong>fülbemászó dallam</strong>. Hogy egy dallam ilyen makacsul megragad, az nem a rendszer hibája, hanem az <strong>ismétlés</strong>, az <strong>elvárás</strong> és a <strong>zenei emlékezet</strong> összjátéka.
        </p>

        <h3>1. Ismétlés: miért szereti az agyad a mintákat</h3>
        <p>
          A fülbemászó dallam szinte sosem egy egész dal, hanem egy tömör részlet – többnyire egy refrén vagy egy rövid, két-négy ütemes motívum. Pontosan az ilyen építőelemeket tudja az agyad egyetlen mozdulattal megragadni és újra meg újra lejátszani:
        </p>
        <ul class="article-steps-list">
          <li><strong>Rövid, énekelhető dallamvonal:</strong> a jellegzetes fülbemászó dallamok túlnyomórészt kis, jól énekelhető lépésekben és ugrásokban mozognak (szekundokban és tercekben). A füled könnyedén követi a vonalat, mint egy kimondott mondatot.</li>
          <li><strong>Egyetlen jellegzetes horog:</strong> ami túl sima, hamar unalmas lesz, ami túl ugrálós, alig jegyezhető meg. Különösen fülbemászó egy dallam, ha egy nyugodt vonalra <em>egyetlen</em> feltűnő ugrást vagy kis ritmikai eltolást tesz.</li>
          <li><strong>Ismétlés kis csavarral:</strong> ha ugyanaz a motívum közvetlenül utána még egyszer visszatér – kissé eltolva vagy más célhanggal –, azonnal ismerős lesz, és közben izgalmas is marad.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Halláspróba: melyik ragad meg inkább?</h4>
          <p>A két példa hangneme és tempója ugyanaz. Az első egy visszatérő motívumra épül, világos felfelé ugrással; a második ismétlés nélkül vándorol tág ugrásokkal:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Fülbemászó hurok (motívum + horog)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontraszt: ismétlés nélkül</button>
          </div>
        </div>

        <h3>2. Elvárás: a nyitott hurok sodrása</h3>
        <p>
          Az agyad sosem csak passzívan hallgatja a zenét – folyton egy lépéssel előre találgat. Várja a következő ütést, a skála következő fokát, és mindenekelőtt a harmóniai oldást vissza az alaphangra (a <strong>tonikára</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Ami befejezetlen, jobban jelen marad:</strong> ha egy ismerős frázis feszült fokon szakad meg – például a dominánson vagy a vezetőhangon –, a fülnek hiányzik a nyugvópont. Az elintézetlen feladatokra jellemző <strong>Zeigarnik-hatáshoz</strong> hasonlóan az agy a nyitott zenei gondolatokat tovább tartja ébren, mint a szépen lezártakat.</li>
          <li><strong>Az észrevétlen visszaugrás:</strong> sok poprefrén és négyakkordos kör a végén egyáltalán nem érkezik tartósan nyugodt záró tonikára, hanem harmóniailag és ritmikailag közvetlenül visszavezet az első ütembe. A vége készíti elő az elejét – egy megépített végtelen hurok.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Érezd a sodrást: nyitva vagy megérkezve?</h4>
          <p>Hallgasd meg előbb a nyitott változatot: a domináns fölött, a <strong>H</strong> vezetőhangon szakad meg, így a hiányzó <strong>C</strong>-t a fejed szinte magától kiegészíti. Aztán hallgasd meg ugyanazt a frázist nyugodt befejezéssel:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Nyitott vég (továbbhajt)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lezárt befejezés (megérkezik)</button>
          </div>
        </div>

        <h3>3. Zenei emlékezet: a belső hallási hurok</h3>
        <p>
          Hogy hangszóró nélkül is hallasz egy dallamot a fejedben, az a munkamemória <strong>fonológiai hurkának</strong> köszönhető. Ez ugyanaz a rövid átmeneti tár, amellyel egy telefonszámot hangtalanul ismételgetve megjegyzel – csak éppen hangmagasságokhoz, hangszínekhez és ritmusokhoz.
        </p>
        <p>
          A hallás és a mozgás közben szorosan együttműködik: már a puszta belső énekléskor is aktiválódnak a hangért, a légzésért és az ütemért felelős mozgatóterületek. És minél többször kapcsolódott össze egy dallam a hosszú távú memóriában, annál könnyebben elindul, amint a figyelmed épp nincs teljesen lefoglalva – fogmosás, séta, zuhanyozás közben vagy közvetlenül elalvás előtt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Jellegzetes kiváltók a hétköznapokban</h5>
            <p>Egyetlen szó a dalszövegből, egy lépésekhez vagy indexkattogáshoz hasonló ritmus, egy ismerős hely vagy egyszerűen a nyugodt rutin, amikor az agy üresben jár.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Az előnyöd a hallásfejlesztésben</h5>
            <p>Pontosan ez a belső hallási hurok teszi lehetővé a <strong>belső hallást</strong> (audiációt) – a hangközök, fokok és dallamok előzetes elképzelését. Akinek fülébe másznak a dallamok, annak már nagyon éber a zenei emlékezete.</p>
          </div>
        </div>

        <h3>4. A fülbemászó dallam haszna – és hogyan szabadulj meg tőle</h3>
        <p>
          Ahelyett, hogy bosszankodnál egy makacs dallamon, használd egyenesen kis hallási gyakorlatnak: melyik hangköz adja a jellegzetes horgot? Emelkedik a vonal a végén, vagy nyugodtan visszaesik az alaphangra? Gyakran már ez a tudatos odafigyelés is elég, hogy megtörje a hurkot.
        </p>
        <p>
          Ha egy dallam mégsem akar továbbállni, négy egyszerű út segít:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hallgasd meg egyszer a valódi végéig:</strong> add meg az agyadnak a hiányzó oldást. Amint a dal rendesen véget ér, a nyitott elvárás gyakran magától lezárul.</li>
          <li><strong>Foglald le mással a belső hurkot:</strong> egy rövid szórejtvény, a hangos olvasás vagy néhány számtanfeladat ugyanazt a munkamemóriát használja, és kiszorítja a dallamot.</li>
          <li><strong>Játssz le egy rövid ellenmotívumot:</strong> egy egyszerű, világosan lezárt dallam felülírhatja a munkamemóriában beragadt nyomot.</li>
          <li><strong>Ne nyomd el görcsösen:</strong> aki kényszeríti magát, hogy ne gondoljon a dalra, folyton ellenőrzi, ott van-e még – és közben minden alkalommal újraindítja a hurkot.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Tovább a dallam segédletéhez →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Cikk: Mágnesesség a fülben →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Cikk: Miért térnek vissza a hibáim? →</button>
        </div>
      </div>
    `
  }))
});
