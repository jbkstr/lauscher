// Lauscher • Wissen – articles/34-kodaly-method
"use strict";

registerArticle({
  id: "art-kodaly-method",
  icon: articleIcon("cat-degrees"),
  badgeClass: "badge-lilac",
  title: text({
    "de": "Die Kodály-Methode",
    "en": "The Kodály Method",
    "fr": "La méthode Kodály",
    "es": "El método Kodály",
    "it": "Il metodo Kodály",
    "nl": "De Kodály-methode",
    "da": "Kodály-metoden",
    "no": "Kodály-metoden",
    "pl": "Metoda Kodálya",
    "tr": "Kodály Yöntemi",
    "uk": "Метод Кодая",
    "ur": "کوڈالی طریقہ",
    "ar": "منهج كوداي",
    "sv": "Kodálymetoden",
    "el": "Η μέθοδος Kodály",
    "fi": "Kodály-menetelmä",
    "pt": "O método Kodály",
    "ja": "コダーイ・メソッド",
    "cs": "Kodályova metoda",
    "ko": "코다이 교수법",
    "hu": "A Kodály-módszer"
  }),
  subtitle: text({
    "de": "Mit Stimme, Silben und Handzeichen zum inneren Hören",
    "en": "Building inner hearing with singing, syllables, and hand signs",
    "fr": "Développer l’oreille intérieure par la voix, les syllabes et les signes manuels",
    "es": "Construir la audición interior con canto, sílabas y signos manuales",
    "it": "Sviluppare l’orecchio interiore con voce, sillabe e segni manuali",
    "nl": "Innerlijk horen ontwikkelen met zang, lettergrepen en handgebaren",
    "da": "Opbyg indre hørelse med sang, stavelser og håndtegn",
    "no": "Bygg indre hørsel med sang, stavelser og håndtegn",
    "pl": "Śpiewem, sylabami i gestami dłoni do słyszenia wewnętrznego",
    "tr": "Şarkı söyleme, heceler ve el işaretleriyle içsel duyumu geliştirme",
    "uk": "Голосом, складами та ручними знаками до внутрішнього слуху",
    "ur": "گائیکی، سولفیج ہجّوں اور ہاتھ کے اشاروں سے اندرونی سماعت کی تعمیر",
    "ar": "بناء السمع الداخلي بالغناء والمقاطع الصوتية وإشارات اليد",
    "sv": "Bygg inre hörande med sång, stavelser och handtecken",
    "el": "Με τραγούδι, συλλαβές και χειρονομίες προς την εσωτερική ακοή",
    "fi": "Laululla, tavuilla ja käsimerkeillä kohti sisäistä kuulemista",
    "pt": "Desenvolvendo a audição interna com voz, sílabas e sinais manuais",
    "ja": "歌声・階名・ハンドサインで育てる「頭の中で聴く力」",
    "cs": "Zpěvem, slabikami a ručními znaky k vnitřnímu sluchu",
    "ko": "목소리, 계이름, 손기호로 기르는 내청 능력",
    "hu": "Énekkel, szótagokkal és kézjelekkel a belső hallásig"
  }),
  tag: text({
    "de": "Methode",
    "en": "Method",
    "fr": "Méthode",
    "es": "Método",
    "it": "Metodo",
    "nl": "Methode",
    "da": "Metode",
    "no": "Metode",
    "pl": "Metoda",
    "tr": "Yöntem",
    "uk": "Метод",
    "ur": "طریقۂ تعلیم",
    "ar": "منهج تعليمي",
    "sv": "Metod",
    "el": "Μέθοδος",
    "fi": "Menetelmä",
    "pt": "Método",
    "ja": "指導法",
    "cs": "Metoda",
    "ko": "교수법",
    "hu": "Módszer"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikpädagogik &amp; Gehörbildung</span>
        <h2>Musik gehört allen – mit der Stimme als erstem Instrument</h2>
        <p class="article-lead">
          <em>„Musik gehört allen“</em> – dieser Satz fasst die Lebensaufgabe des ungarischen Komponisten und Musikpädagogen <strong>Zoltán Kodály</strong> (1882–1967) zusammen. Seine Methode stellt kein Instrument und keine trockene Regel an den Anfang, sondern deine <strong>eigene Stimme</strong>. Erst singen und hören, dann benennen und lesen – so wächst das <strong>innere Hören</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Hörversuch: Vom Ruf So–Mi zur ganzen Tonleiter</h3>
          <p>
            Kodály beginnt nicht mit allen zwölf Halbtönen. Den Anfang macht das natürlichste Intervall überhaupt: die fallende kleine Terz <strong>So–Mi</strong> (in Lauscher heißt die 5. Stufe auch <strong>Sol</strong>) – wie beim Kinderruf <em>„Ku-ckuck!“</em>. Danach kommt <strong>La</strong> hinzu, dann <strong>Do</strong> und <strong>Re</strong>: fertig ist die halbtonfreie <strong>Pentatonik</strong>. Erst wenn diese fünf Töne sicher sitzen, folgen <strong>Fa</strong> und <strong>Ti</strong> mit ihrer Halbton-Spannung.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (kleine Terz)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonik (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Mit Fa &amp; Ti (Dur-Tonleiter)</button>
          </div>
          <p>
            Summ <strong>So–Mi</strong> zuerst leise nach. Hör dann, wie offen und entspannt die Pentatonik noch klingt – und wie <strong>Fa</strong> und <strong>Ti</strong> im vierten Beispiel plötzlich starken Zug Richtung Mi und Do hineinbringen.
          </p>
        </div>

        <h3>Vier Werkzeuge, die ineinandergreifen</h3>
        <p>
          Kodály hat die Bausteine seiner Methode nicht alle selbst erfunden. Er sammelte bewährte Ideen aus ganz Europa und verband sie gemeinsam mit ungarischen Lehrerinnen und Kollegen zu einem stimmigen Weg vom ersten Lied bis zum sicheren Vom-Blatt-Singen.
        </p>

        <h3>1. Relative Solmisation (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Die Idee reicht von <em>Guido von Arezzo</em> bis zur englischen <em>Tonic Sol-fa</em> (Sarah Glover und John Curwen): <strong>Do</strong> ist immer der Grundton der Dur-Tonart – egal ob ein Stück in C-Dur, F-Dur oder Es-Dur steht. Dein Ohr lernt die <strong>Rolle</strong> jedes Tons im Klangraum statt isolierter Tonnamen.
        </p>
        <div class="article-highlight-box">
          <h4>Hörvergleich: Andere Tonart, dieselben Silben</h4>
          <p>
            Beide Beispiele spielen exakt dasselbe Motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – einmal mit C als Do, einmal mit F als Do. Hör auf das Gefühl der Stufen, nicht auf die Buchstaben:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv in C-Dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv in F-Dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Übrigens bei Moll:</strong> In der ungarischen Kodály-Tradition beginnt paralleles Moll auf <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), sodass die Silben zwischen parallelem Dur und Moll gleich bleiben. In Lauscher nutzt Solfège auf Deutsch und Englisch standardmäßig <strong>Do-basiertes Moll</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> mit ♭3, ♭6, ♭7), auf Ungarisch, Japanisch und Koreanisch dagegen <strong>La-basiertes Moll</strong>. Beide Wege schulen dasselbe funktionale Gehör.
        </p>

        <h3>2. Curwen-Handzeichen</h3>
        <p>
          Von John Curwen im 19. Jahrhundert entwickelt und durch Kodály weltweit bekannt geworden: Jede Silbe bekommt eine eigene Handform in passender Höhe vor dem Körper. Du siehst und spürst, wohin ein Ton will – beim <strong>Fa</strong> zeigt der Daumen abwärts zu Mi, beim <strong>Ti</strong> deutet der Zeigefinger nach oben zum hohen Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Geschlossene Faust auf Bauchhöhe – ruhiger Anker</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flache Hand schräg aufwärts – leichter Aufschwung</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Waagerechte Hand – warm, klar und ausgeglichen</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Daumen weist abwärts – spürbarer Zug zu Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Handfläche zum Körper – offen und strahlend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Locker gewölbte Hand – weich und schwebend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Zeigefinger weist aufwärts – drängt zum hohen Do</span>
          </div>
        </div>

        <h3>3. Rhythmussilben (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Aufbauend auf dem französischen System von Aimé Paris und Émile Chevé bekommen Rhythmen keine Rechenbrüche, sondern sprechbare Silben. Jede Figur hat ihr eigenes Mundgefühl – auf Ungarisch wird die Viertelnote <em>tá</em> gesprochen, eine Halbe gedehnt (<em>ta-a</em>) und eine Pause als leises <em>Sch</em> oder stummes Öffnen der Hände gespürt.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Viertelnote (1 Schlag)</strong>
              <span>Ein ruhiger, gleichmäßiger Schritt genau auf dem Puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (Viertel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Zwei Achtel (2 Schläge pro Puls)</strong>
              <span>Zwei flotte, gleiche Schritte in der Zeit eines einzelnen Pulsschlags.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (Achtel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Vier Sechzehntel (4 Schläge pro Puls)</strong>
              <span>Vier schnelle, gleichmäßige Silben auf einem Grundschlag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (Sechzehntel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Alles kombiniert: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sprich die Silben über dem laufenden Grundpuls zweimal laut mit.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Muster abspielen</button>
          </div>
        </div>

        <h3>4. Erst erleben, dann lesen</h3>
        <p>
          Das pädagogische Kernprinzip der Kodály-Methode folgt drei klaren Schritten:
        </p>
        <ul class="article-steps-list">
          <li><strong>Vorbereiten:</strong> Du singst, klatschst und hörst ein neues Muster in einfachen Liedern, noch ganz ohne Fachbegriff.</li>
          <li><strong>Bewusstmachen:</strong> Erst wenn dein Ohr das Muster längst wiedererkennt, bekommt es seinen Namen, sein Handzeichen und sein Zeichen.</li>
          <li><strong>Üben &amp; Übertragen:</strong> Du entdeckst dasselbe Muster in neuen Melodien, liest es und singst es selbst – oft zuerst in verkürzter <strong>Stabnotation</strong> (Notenhälse für den Rhythmus, darunter nur die Anfangsbuchstaben <code>d r m s l</code>), bevor die fünf Notenlinien dazukommen.</li>
        </ul>

        <h3>Volkslieder und das Ziel: inneres Hören</h3>
        <p>
          Gemeinsam mit <strong>Béla Bartók</strong> sammelte Kodály Tausende Volkslieder. Seine Überzeugung: Einfache, über Generationen gewachsene Melodien bilden die musikalische „Muttersprache“, über die man natürlich in Chorgesang, Kunstmusik und Mehrstimmigkeit hineinwächst. Seine zweistimmigen Singübungen ohne Begleitinstrument trainieren dabei ganz nebenbei reines, genaues Hören im Zusammenspiel.
        </p>
        <p>
          All das dient einem Ziel: dem <strong>inneren Hören</strong>. Du schaust auf eine Melodie und hörst sie im Kopf – und wenn Musik erklingt, siehst du innerlich sofort ihre Stufen und Rhythmen vor dir.
        </p>

        <h3>So nutzt du die Kodály-Idee direkt in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Stufen treffen:</strong> Summ den gesuchten Ton zuerst leise auf seine Silbe nach, bevor du die Antwort antippst.</li>
          <li><strong>Rhythmus-Rad mit Kodály-Silben:</strong> Im Nachschlagewerk <strong>Rhythmus &amp; Takte</strong> kannst du beim <strong>Rhythmus-Rad</strong> direkt auf <strong>Kodály</strong> umschalten und alle neun Figuren mit <em>Ta</em>, <em>Ti-ti</em> &amp; Co. auf demselben Puls mitsprechen.</li>
          <li><strong>Melodien als Ganzes singen:</strong> Hör bei Melodie- und Rhythmus-Übungen zuerst auf die kleine Wendung als Ganzes – erst innerlich mitsingen oder klatschen, dann eingeben.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Zum Nachschlagewerk Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Zum Rhythmus-Rad (Kodály-Silben) →</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Music Pedagogy &amp; Ear Training</span>
        <h2>Music belongs to everyone — starting with your own voice</h2>
        <p class="article-lead">
          <em>“Music belongs to everyone”</em> — that conviction guided the Hungarian composer and educator <strong>Zoltán Kodály</strong> (1882–1967). Rather than starting with an instrument or dry theory rules, his approach begins with the instrument everyone already carries: <strong>the human voice</strong>. Sing and hear first, name and read second — that is how <strong>inner hearing</strong> grows.
        </p>

        <div class="article-highlight-box">
          <h3>Listening experiment: From the So–Mi call to a full scale</h3>
          <p>
            Kodály does not begin with all twelve semitones. The starting point is the most natural interval in childhood songs worldwide: the falling minor third <strong>So–Mi</strong> (called <strong>Sol–Mi</strong> in Lauscher’s exercises), like a playful <em>“cuckoo!”</em> call. Next comes <strong>La</strong>, then <strong>Do</strong> and <strong>Re</strong> — giving you the semitone-free <strong>pentatonic scale</strong>. Only once those five pitches feel effortless do <strong>Fa</strong> and <strong>Ti</strong> enter with their semitone pull.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (minor third)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonic (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ With Fa &amp; Ti (major scale)</button>
          </div>
          <p>
            Hum <strong>So–Mi</strong> back softly first. Then listen to how open and settled the pentatonic scale feels — and how <strong>Fa</strong> and <strong>Ti</strong> in the fourth example suddenly introduce tension pulling toward Mi and Do.
          </p>
        </div>

        <h3>Four tools that reinforce each other</h3>
        <p>
          Kodály did not invent every piece of his method from scratch. Together with Hungarian teachers and colleagues, he gathered proven ideas from across Europe and wove them into one coherent path from first songs to fluent sight-singing.
        </p>

        <h3>1. Movable-do solfège (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Tracing back to <em>Guido of Arezzo</em> and English <em>Tonic Sol-fa</em> (Sarah Glover and John Curwen), movable-do always places <strong>Do</strong> on the tonic of a major key — whether a song is in C major, F major, or E♭ major. Your ear learns each pitch’s <strong>role</strong> in the key instead of isolated letter names.
        </p>
        <div class="article-highlight-box">
          <h4>Listening comparison: Different key, same syllables</h4>
          <p>
            Both examples play the exact same motif <strong>Do–Mi–So–La–So–Mi–Do</strong> — first with C as Do, then with F as Do. Focus on the feeling of the scale degrees rather than the note letters:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motif in C major (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motif in F major (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>What about minor keys?</strong> In Hungarian Kodály teaching, the relative minor starts on <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), keeping the same syllables across relative major and minor keys. In Lauscher, English and German solfège default to <strong>Do-based minor</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> with ♭3, ♭6, ♭7), while Hungarian, Japanese, and Korean use <strong>La-based minor</strong>. Both train the same functional ear.
        </p>

        <h3>2. Curwen hand signs</h3>
        <p>
          Developed by John Curwen in the 19th century and popularized worldwide through Kodály teaching, hand signs pair every syllable with a distinct shape at a matching height in front of your body. You can literally see and feel melodic tension: <strong>Fa</strong> points its thumb downward toward Mi, while <strong>Ti</strong> points its index finger upward toward high Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Closed fist at waist height — calm anchor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flat hand angled upward — gentle lift</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Horizontal flat hand — warm and settled</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Thumb pointing down — clear pull toward Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palm facing inward — open and bright</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Softly arched hand — gentle and floating</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Index finger pointing up — leads to high Do</span>
          </div>
        </div>

        <h3>3. Rhythm syllables (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adapted from the French system of Aimé Paris and Émile Chevé, rhythm syllables let you speak rhythms out loud before doing any fraction math. Each duration has its own spoken feel — in Hungarian classrooms the quarter note is spoken <em>tá</em>, a half note is sustained (<em>ta-a</em>), and a rest is felt with a quiet <em>sh</em> or open hands.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Quarter note (1 beat)</strong>
              <span>One steady step landing right on the pulse.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (quarter)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Two eighth notes (2 per beat)</strong>
              <span>Two crisp, even syllables fitting inside a single beat.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (eighths)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Four sixteenth notes (4 per beat)</strong>
              <span>Four quick, even syllables across one pulse beat.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sixteenths)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Combined pattern: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Speak the syllables aloud twice over the steady pulse.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Play pattern</button>
          </div>
        </div>

        <h3>4. Experience first, notation second</h3>
        <p>
          At the heart of Kodály pedagogy sits a three-step sequence:
        </p>
        <ul class="article-steps-list">
          <li><strong>Prepare:</strong> You sing, clap, and hear a new musical element inside simple songs long before naming it.</li>
          <li><strong>Present:</strong> Once your ear already knows the sound, it receives its name, hand sign, and written symbol.</li>
          <li><strong>Practice:</strong> You recognize, read, and sing the pattern in fresh melodies — often starting with <strong>stick notation</strong> (rhythm stems with just the syllable initials <code>d r m s l</code> underneath) as a bridge to the full five-line staff.</li>
        </ul>

        <h3>Folk songs and the goal: inner hearing</h3>
        <p>
          Alongside <strong>Béla Bartók</strong>, Kodály collected thousands of folk songs. He believed that simple melodies shaped over generations form a musical “mother tongue” — the most natural foundation for choir singing, art music, and harmony. His unaccompanied two-part singing exercises also train clean, attentive intonation without leaning on a piano.
        </p>
        <p>
          Every step serves one goal: <strong>inner hearing</strong> (audiation). You look at a written phrase and hear it in your mind — and when you hear music, its scale degrees and rhythms immediately take shape.
        </p>

        <h3>How to use the Kodály approach in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Sing Degrees:</strong> Hum the note back softly on its syllable before tapping your answer.</li>
          <li><strong>Rhythm Wheel with Kodály syllables:</strong> Open <strong>Rhythm &amp; Meter</strong>, switch the <strong>Rhythm Wheel</strong> to <strong>Kodály</strong>, and speak <em>Ta</em>, <em>Ti-ti</em>, and all nine figures along with the steady beat.</li>
          <li><strong>Sing short phrases whole:</strong> In melody and rhythm exercises, take in the little phrase as a whole — sing or clap it internally before entering the notes.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Go to the Solfège reference →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Go to the Rhythm Wheel (Kodály syllables) →</button>
        </div>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pédagogie musicale &amp; Formation de l’oreille</span>
        <h2>La musique appartient à tout le monde — en commençant par ta propre voix</h2>
        <p class="article-lead">
          <em>« La musique appartient à tout le monde »</em> — cette conviction a guidé le compositeur et pédagogue hongrois <strong>Zoltán Kodály</strong> (1882–1967). Plutôt que de débuter par un instrument ou des règles théoriques arides, sa démarche part de l’instrument que chacun porte déjà en soi : <strong>la voix humaine</strong>. D’abord chanter et écouter, ensuite nommer et lire — c’est ainsi que grandit l’<strong>oreille intérieure</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Expérience d’écoute : De l’appel So–Mi à la gamme complète</h3>
          <p>
            Kodály ne commence pas avec les douze demi-tons. Le point de départ est l’intervalle le plus naturel des chants d’enfants à travers le monde : la tierce mineure descendante <strong>So–Mi</strong> (appelée <strong>Sol–Mi</strong> dans les exercices de Lauscher), comme un appel joueur de <em>« coucou ! »</em>. Vient ensuite <strong>La</strong>, puis <strong>Do</strong> et <strong>Re</strong> — ce qui donne la <strong>gamme pentatonique</strong>, sans aucun demi-ton. Ce n’est qu’une fois ces cinq hauteurs bien ancrées qu’entrent <strong>Fa</strong> et <strong>Ti</strong> (le 7e degré relatif, distinct du Si fixe) avec leur attraction de demi-ton.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (tierce mineure)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonique (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Avec Fa &amp; Ti (gamme majeure)</button>
          </div>
          <p>
            Fredonne d’abord <strong>So–Mi</strong> à voix basse. Écoute ensuite comme la gamme pentatonique sonne ouverte et apaisée — et comment <strong>Fa</strong> et <strong>Ti</strong>, dans le quatrième exemple, créent soudain une tension qui attire vers Mi et Do.
          </p>
        </div>

        <h3>Quatre outils qui se renforcent mutuellement</h3>
        <p>
          Kodály n’a pas inventé seul chaque élément de sa méthode. Avec des enseignants et collègues hongrois, il a rassemblé des idées éprouvées venues de toute l’Europe pour en faire un parcours cohérent, des premières chansons au déchiffrage chanté fluide.
        </p>

        <h3>1. Solmisation relative (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Héritée de <em>Gui d’Arezzo</em> et de la <em>Tonic Sol-fa</em> anglaise (Sarah Glover et John Curwen), la solmisation relative place toujours <strong>Do</strong> sur la tonique d’une tonalité majeure — qu’un morceau soit en Do majeur, Fa majeur ou Mi♭ majeur. Ton oreille apprend le <strong>rôle</strong> de chaque son dans la tonalité plutôt que des hauteurs fixes isolées.
        </p>
        <div class="article-highlight-box">
          <h4>Comparaison auditive : autre tonalité, mêmes syllabes</h4>
          <p>
            Les deux exemples jouent exactement le même motif <strong>Do–Mi–So–La–So–Mi–Do</strong> — d’abord avec Do comme Do relatif, puis avec Fa comme Do. Écoute le ressenti des degrés plutôt que les noms fixes des notes :
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motif en Do majeur (Do = Do)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motif en Fa majeur (Do = Fa)</button>
          </div>
        </div>
        <p>
          <strong>Et en mineur ?</strong> Dans la pédagogie Kodály hongroise, le relatif mineur commence sur <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), ce qui garde les mêmes syllabes entre majeur et relatif mineur. Dans Lauscher, Solfège en anglais et en allemand utilise par défaut le <strong>mineur basé sur Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> avec ♭3, ♭6, ♭7), tandis que le hongrois, le japonais et le coréen utilisent le <strong>mineur basé sur La</strong>. Les deux approches forment la même oreille fonctionnelle.
        </p>

        <h3>2. Les signes manuels de Curwen</h3>
        <p>
          Mis au point par John Curwen au XIXe siècle et popularisés dans le monde entier par l’enseignement Kodály, ces gestes associent chaque syllabe à une forme de main à la hauteur correspondante devant le corps. Tu vois et ressens littéralement la tension mélodique : sur <strong>Fa</strong>, le pouce pointe vers le bas en direction de Mi, tandis que sur <strong>Ti</strong>, l’index pointe vers le haut vers le Do aigu.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Poing fermé à hauteur de taille — ancrage calme</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Main plate inclinée vers le haut — léger élan</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Main plate à l’horizontale — chaleureuse et posée</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Pouce pointé vers le bas — nette attirance vers Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Paume tournée vers le corps — ouverte et lumineuse</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Main souplement arrondie — douce et flottante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Index pointé vers le haut — mène vers le Do aigu</span>
          </div>
        </div>

        <h3>3. Syllabes rythmiques (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adaptées du système français d’Aimé Paris et d’Émile Chevé, les syllabes rythmiques te permettent de dire les rythmes à voix haute avant tout calcul de fractions. Chaque durée a sa propre sensation orale — dans les classes hongroises, la noire se dit <em>tá</em>, la blanche se tient (<em>ta-a</em>) et le silence se marque par un discret <em>ch</em> ou en ouvrant les mains.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Noire (1 temps)</strong>
              <span>Un pas régulier qui tombe exactement sur la pulsation.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (noire)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Deux croches (2 par temps)</strong>
              <span>Deux syllabes vives et égales dans la durée d’un seul temps.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (croches)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Quatre doubles-croches (4 par temps)</strong>
              <span>Quatre syllabes rapides et régulières sur une pulsation.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (doubles-croches)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Motif combiné : Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Dis les syllabes à voix haute deux fois par-dessus la pulsation régulière.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Écouter le motif</button>
          </div>
        </div>

        <h3>4. D’abord vivre la musique, ensuite la lire</h3>
        <p>
          Au cœur de la pédagogie Kodály se trouve une progression en trois étapes :
        </p>
        <ul class="article-steps-list">
          <li><strong>Préparer :</strong> Tu chantes, frappes dans tes mains et écoutes un nouvel élément dans des chansons simples bien avant de le nommer.</li>
          <li><strong>Présenter :</strong> Dès que ton oreille connaît déjà le son, celui-ci reçoit son nom, son signe manuel et sa notation.</li>
          <li><strong>Pratiquer :</strong> Tu reconnais, lis et chantes le motif dans de nouvelles mélodies — souvent d’abord en <strong>notation rythmique simplifiée</strong> (des hampes pour le rythme, avec seulement les initiales des syllabes <code>d r m s l</code> dessous) comme passerelle vers la portée à cinq lignes.</li>
        </ul>

        <h3>Chants populaires et objectif : l’oreille intérieure</h3>
        <p>
          Avec <strong>Béla Bartók</strong>, Kodály a recueilli des milliers de chants populaires. Sa conviction : des mélodies simples façonnées au fil des générations forment une « langue maternelle » musicale — le socle le plus naturel pour le chant choral, la musique savante et la polyphonie. Ses exercices de chant à deux voix sans accompagnement entraînent en outre une justesse pure et attentive, sans appui du piano.
        </p>
        <p>
          Chaque étape sert un seul but : l’<strong>oreille intérieure</strong> (audiation). Tu regardes une phrase écrite et tu l’entends dans ta tête — et quand une musique résonne, ses degrés et ses rythmes prennent aussitôt forme.
        </p>

        <h3>Comment appliquer l’approche Kodály dans Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Chanter les degrés :</strong> Fredonne d’abord doucement la note sur sa syllabe avant d’appuyer sur ta réponse.</li>
          <li><strong>Roue rythmique avec syllabes Kodály :</strong> Ouvre <strong>Rythme &amp; Mesures</strong>, règle la <strong>roue rythmique</strong> sur <strong>Kodály</strong> et prononce <em>Ta</em>, <em>Ti-ti</em> et les neuf figures sur une pulsation régulière.</li>
          <li><strong>Chanter les courtes phrases d’un bloc :</strong> Dans les exercices de mélodie et de rythme, saisis d’abord la petite tournure dans son ensemble — chante-la ou frappe-la intérieurement avant de saisir les notes.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Ouvrir le guide Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ouvrir la roue rythmique (syllabes Kodály) →</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogía musical y educación auditiva</span>
        <h2>La música pertenece a todos — empezando por tu propia voz</h2>
        <p class="article-lead">
          <em>“La música pertenece a todos”</em> — esa convicción guió al compositor y pedagogo húngaro <strong>Zoltán Kodály</strong> (1882–1967). En lugar de empezar por un instrumento o por reglas teóricas áridas, su enfoque parte del instrumento que todo el mundo lleva ya consigo: <strong>la propia voz</strong>. Primero cantar y escuchar, después nombrar y leer: así crece la <strong>audición interior</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Experimento de escucha: de la llamada So–Mi a la escala completa</h3>
          <p>
            Kodály no empieza con los doce semitonos. El punto de partida es el intervalo más natural en las canciones infantiles de todo el mundo: la tercera menor descendente <strong>So–Mi</strong> (llamada <strong>Sol–Mi</strong> en los ejercicios de Lauscher), como el juego del <em>“¡cucú!”</em>. Después llega <strong>La</strong>, y luego <strong>Do</strong> y <strong>Re</strong>, formando la <strong>escala pentatónica</strong> sin semitonos. Solo cuando esos cinco sonidos resultan naturales entran <strong>Fa</strong> y <strong>Ti</strong> (el 7.º grado relativo, distinto del Si fijo) con la atracción de su semitono.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (tercera menor)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatónica (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Con Fa y Ti (escala mayor)</button>
          </div>
          <p>
            Tararea primero <strong>So–Mi</strong> en voz baja. Escucha luego lo abierta y estable que suena la escala pentatónica, y cómo <strong>Fa</strong> y <strong>Ti</strong> introducen de pronto en el cuarto ejemplo una tensión que tira hacia Mi y Do.
          </p>
        </div>

        <h3>Cuatro herramientas que se refuerzan entre sí</h3>
        <p>
          Kodály no inventó desde cero cada pieza de su método. Junto con docentes y colegas húngaros, reunió ideas probadas de toda Europa y las integró en un camino coherente, desde las primeras canciones hasta la lectura cantada fluida.
        </p>

        <h3>1. Solfeo relativo o do móvil (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Con raíces en <em>Guido de Arezzo</em> y en la <em>Tonic Sol-fa</em> inglesa (Sarah Glover y John Curwen), el do móvil sitúa siempre <strong>Do</strong> en la tónica de una tonalidad mayor, ya esté la pieza en Do mayor, Fa mayor o Mi♭ mayor. Tu oído aprende la <strong>función</strong> de cada sonido en la tonalidad en lugar de nombres fijos aislados.
        </p>
        <div class="article-highlight-box">
          <h4>Comparación auditiva: distinta tonalidad, mismas sílabas</h4>
          <p>
            Ambos ejemplos reproducen exactamente el mismo motivo <strong>Do–Mi–So–La–So–Mi–Do</strong>: primero con Do como Do y después con Fa como Do. Presta atención a la sensación de los grados y no a los nombres fijos de las notas:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motivo en Do mayor (Do = Do)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motivo en Fa mayor (Do = Fa)</button>
          </div>
        </div>
        <p>
          <strong>¿Y qué ocurre en modo menor?</strong> En la enseñanza Kodály húngara, el relativo menor empieza en <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), manteniendo las mismas sílabas entre el modo mayor y su relativo menor. En Lauscher, Solfeo en inglés y alemán emplea por defecto el <strong>menor basado en Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> con ♭3, ♭6, ♭7), mientras que el húngaro, el japonés y el coreano usan el <strong>menor basado en La</strong>. Ambos caminos entrenan el mismo oído funcional.
        </p>

        <h3>2. Los signos manuales de Curwen</h3>
        <p>
          Desarrollados por John Curwen en el siglo XIX y difundidos en todo el mundo gracias a la pedagogía Kodály, los signos manuales asocian cada sílaba con una forma de mano a la altura correspondiente frente al cuerpo. Así ves y sientes la tensión melódica: en <strong>Fa</strong> el pulgar apunta hacia abajo hacia Mi, mientras que en <strong>Ti</strong> el índice señala hacia arriba rumbo al Do agudo.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Puño cerrado a la altura de la cintura — ancla tranquila</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Mano plana inclinada hacia arriba — impulso suave</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Mano plana horizontal — cálida y estable</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Pulgar hacia abajo — clara atracción hacia Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palma hacia el cuerpo — abierta y luminosa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mano suavemente arqueada — dulce y flotante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Índice hacia arriba — conduce al Do agudo</span>
          </div>
        </div>

        <h3>3. Sílabas rítmicas (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adaptadas del sistema francés de Aimé Paris y Émile Chevé, las sílabas rítmicas te permiten pronunciar los ritmos antes de hacer cuentas con fracciones. Cada duración tiene su propio gesto oral: en las aulas húngaras, la negra se dice <em>tá</em>, la blanca se prolonga (<em>ta-a</em>) y el silencio se siente con un suave <em>sh</em> o abriendo las manos.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Negra (1 tiempo)</strong>
              <span>Un paso firme y regular justo sobre el pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (negra)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Dos corcheas (2 por tiempo)</strong>
              <span>Dos sílabas ágiles e iguales dentro de un solo pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (corcheas)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Cuatro semicorcheas (4 por tiempo)</strong>
              <span>Cuatro sílabas rápidas e iguales dentro de un mismo pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (semicorcheas)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Patrón combinado: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Pronuncia las sílabas en voz alta dos veces sobre el pulso constante.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Reproducir patrón</button>
          </div>
        </div>

        <h3>4. Primero experimentar, después leer</h3>
        <p>
          En el centro de la pedagogía Kodály hay una secuencia de tres pasos:
        </p>
        <ul class="article-steps-list">
          <li><strong>Preparar:</strong> Cantas, palmeas y escuchas un nuevo elemento musical dentro de canciones sencillas mucho antes de ponerle nombre.</li>
          <li><strong>Presentar:</strong> Cuando tu oído ya reconoce ese sonido, recibe su nombre, su signo manual y su símbolo escrito.</li>
          <li><strong>Practicar:</strong> Reconoces, lees y cantas el patrón en melodías nuevas — a menudo empezando con <strong>notación simplificada de plicas</strong> (las plicas del ritmo con solo las iniciales de las sílabas <code>d r m s l</code> debajo) como puente hacia el pentagrama completo.</li>
        </ul>

        <h3>Canciones populares y la meta: la audición interior</h3>
        <p>
          Junto con <strong>Béla Bartók</strong>, Kodály recopiló miles de canciones populares. Su convicción era que las melodías sencillas moldeadas durante generaciones forman una “lengua materna” musical: la base más natural para el canto coral, la música culta y la armonía. Sus ejercicios de canto a dos voces sin acompañamiento entrenan además una afinación limpia y atenta sin depender del piano.
        </p>
        <p>
          Cada paso persigue un mismo objetivo: la <strong>audición interior</strong> (audiación). Miras una frase escrita y la escuchas en tu mente; y cuando suena música, sus grados y ritmos cobran forma al instante.
        </p>

        <h3>Cómo usar el enfoque Kodály en Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfeo y Cantar grados:</strong> Tararea primero la nota en voz baja con su sílaba antes de pulsar tu respuesta.</li>
          <li><strong>Rueda rítmica con sílabas Kodály:</strong> Abre <strong>Ritmo y compases</strong>, cambia la <strong>rueda rítmica</strong> a <strong>Kodály</strong> y di <em>Ta</em>, <em>Ti-ti</em> y las nueve figuras siguiendo el pulso constante.</li>
          <li><strong>Cantar frases cortas completas:</strong> En los ejercicios de melodía y ritmo, abarca primero el pequeño giro como un todo: cántalo o palméalo mentalmente antes de introducir las notas.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Ir a la referencia de Solfeo →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ir a la rueda rítmica (sílabas Kodály) →</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogia musicale e formazione dell’orecchio</span>
        <h2>La musica appartiene a tutti — partendo dalla tua voce</h2>
        <p class="article-lead">
          <em>“La musica appartiene a tutti”</em> — questa convinzione guidò il compositore e pedagogo ungherese <strong>Zoltán Kodály</strong> (1882–1967). Invece di iniziare da uno strumento o da aride regole teoriche, il suo metodo parte dallo strumento che ognuno porta già con sé: <strong>la voce umana</strong>. Prima cantare e ascoltare, poi dare un nome e leggere — è così che cresce l’<strong>orecchio interiore</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Esperimento d’ascolto: dal richiamo So–Mi alla scala completa</h3>
          <p>
            Kodály non parte da tutti e dodici i semitoni. Il punto di partenza è l’intervallo più naturale nei canti infantili di tutto il mondo: la terza minore discendente <strong>So–Mi</strong> (chiamata <strong>Sol–Mi</strong> negli esercizi di Lauscher), come un gioioso richiamo del <em>“cucù!”</em>. Poi arriva <strong>La</strong>, quindi <strong>Do</strong> e <strong>Re</strong>: ecco pronta la <strong>scala pentatonica</strong>, priva di semitoni. Solo quando queste cinque altezze sono ben salde entrano <strong>Fa</strong> e <strong>Ti</strong> (il 7° grado relativo, distinto dal Si fisso) con la tensione del loro semitono.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (terza minore)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonica (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Con Fa e Ti (scala maggiore)</button>
          </div>
          <p>
            Canticchia prima <strong>So–Mi</strong> a bassa voce. Poi ascolta quanto suona aperta e distesa la scala pentatonica — e come <strong>Fa</strong> e <strong>Ti</strong>, nel quarto esempio, introducano all’improvviso una spinta verso Mi e Do.
          </p>
        </div>

        <h3>Quattro strumenti che si rafforzano a vicenda</h3>
        <p>
          Kodály non inventò da zero ogni elemento del suo metodo. Insieme a insegnanti e colleghi ungheresi, raccolse idee collaudate da tutta Europa e le unì in un percorso coerente, dai primi canti fino alla lettura cantata a prima vista.
        </p>

        <h3>1. Solmisazione relativa o do mobile (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Ricollegandosi a <em>Guido d’Arezzo</em> e alla <em>Tonic Sol-fa</em> inglese (Sarah Glover e John Curwen), il do mobile colloca sempre <strong>Do</strong> sulla tonica di una tonalità maggiore — che un brano sia in Do maggiore, Fa maggiore o Mi♭ maggiore. Il tuo orecchio impara il <strong>ruolo</strong> di ogni suono nella tonalità anziché nomi fissi isolati.
        </p>
        <div class="article-highlight-box">
          <h4>Confronto d’ascolto: tonalità diversa, stesse sillabe</h4>
          <p>
            Entrambi gli esempi eseguono esattamente lo stesso motivo <strong>Do–Mi–So–La–So–Mi–Do</strong> — prima con Do come Do, poi con Fa come Do. Concentrati sulla sensazione dei gradi anziché sui nomi fissi delle note:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motivo in Do maggiore (Do = Do)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motivo in Fa maggiore (Do = Fa)</button>
          </div>
        </div>
        <p>
          <strong>E per le tonalità minori?</strong> Nella didattica Kodály ungherese, la relativa minore inizia su <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), mantenendo le stesse sillabe tra maggiore e relativa minore. In Lauscher, Solfeggio in inglese e tedesco usa come predefinito il <strong>minore basato su Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> con ♭3, ♭6, ♭7), mentre ungherese, giapponese e coreano usano il <strong>minore basato su La</strong>. Entrambi allenano lo stesso orecchio funzionale.
        </p>

        <h3>2. I segni manuali di Curwen</h3>
        <p>
          Sviluppati da John Curwen nell’Ottocento e diffusi in tutto il mondo tramite il metodo Kodály, i segni manuali associano ogni sillaba a una forma precisa della mano all’altezza giusta davanti al corpo. Puoi letteralmente vedere e sentire la tensione melodica: nel <strong>Fa</strong> il pollice punta verso il basso verso Mi, mentre nel <strong>Ti</strong> l’indice punta verso l’alto verso il Do acuto.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Pugno chiuso all’altezza della vita — punto fermo calmo</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Mano piatta inclinata verso l’alto — lieve slancio</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Mano piatta orizzontale — calda ed equilibrata</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Pollice verso il basso — netta attrazione verso Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palmo rivolto verso il corpo — aperto e luminoso</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mano dolcemente arcuata — morbida e sospesa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Indice rivolto verso l’alto — spinge verso il Do acuto</span>
          </div>
        </div>

        <h3>3. Sillabe ritmiche (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adattate dal sistema francese di Aimé Paris ed Émile Chevé, le sillabe ritmiche ti permettono di pronunciare i ritmi ad alta voce prima di fare calcoli con le frazioni. Ogni durata ha la sua sensazione vocale — nelle classi ungheresi la semiminima si dice <em>tá</em>, la minima si prolunga (<em>ta-a</em>) e la pausa si avverte con un leggero <em>sh</em> o aprendo le mani.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Semiminima (1 movimento)</strong>
              <span>Un passo regolare che cade esattamente sulla pulsazione.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (semiminima)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Due crome (2 per movimento)</strong>
              <span>Due sillabe svelte e uguali nello spazio di un solo battito.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (crome)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Quattro semicrome (4 per movimento)</strong>
              <span>Quattro sillabe rapide e regolari dentro una sola pulsazione.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (semicrome)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Formula combinata: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Pronuncia le sillabe ad alta voce due volte sopra la pulsazione costante.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Ascolta formula</button>
          </div>
        </div>

        <h3>4. Prima vivere l’esperienza, poi leggere</h3>
        <p>
          Al centro della pedagogia Kodály c’è una sequenza in tre fasi:
        </p>
        <ul class="article-steps-list">
          <li><strong>Preparare:</strong> Canti, batti le mani e ascolti un nuovo elemento musicale dentro canti semplici molto prima di dargli un nome.</li>
          <li><strong>Presentare:</strong> Quando il tuo orecchio conosce già bene il suono, questo riceve il suo nome, il segno manuale e il simbolo scritto.</li>
          <li><strong>Praticare:</strong> Riconosci, leggi e canti lo schema in nuove melodie — spesso partendo dalla <strong>notazione ritmica semplificata</strong> (i gambi del ritmo con sotto le sole iniziali delle sillabe <code>d r m s l</code>) come ponte verso il pentagramma completo.</li>
        </ul>

        <h3>Canti popolari e l’obiettivo: l’orecchio interiore</h3>
        <p>
          Insieme a <strong>Béla Bartók</strong>, Kodály raccolse migliaia di canti popolari. Era convinto che le melodie semplici cresciute nel corso delle generazioni formino una “lingua madre” musicale — la base più naturale per il canto corale, la musica d’arte e la polifonia. I suoi esercizi di canto a due voci senza accompagnamento allenano inoltre un’intonazione pulita e attenta senza appoggiarsi al pianoforte.
        </p>
        <p>
          Ogni passo serve a un unico traguardo: l’<strong>orecchio interiore</strong> (audiation). Guardi una frase scritta e la senti nella tua mente — e quando ascolti musica, i suoi gradi e ritmi prendono subito forma.
        </p>

        <h3>Come usare l’approccio Kodály in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfeggio e Cantare i gradi:</strong> Canticchia prima la nota a bassa voce sulla sua sillaba prima di toccare la risposta.</li>
          <li><strong>Ruota ritmica con sillabe Kodály:</strong> Apri <strong>Ritmo e battute</strong>, imposta la <strong>ruota ritmica</strong> su <strong>Kodály</strong> e pronuncia <em>Ta</em>, <em>Ti-ti</em> e tutte e nove le figure sulla pulsazione costante.</li>
          <li><strong>Cantare brevi frasi per intero:</strong> Negli esercizi di melodia e ritmo, cogli prima il piccolo inciso nel suo insieme — cantalo o battilo interiormente prima di inserire le note.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Vai al riferimento Solfeggio →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Vai alla ruota ritmica (sillabe Kodály) →</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Muziekpedagogiek &amp; gehoortraining</span>
        <h2>Muziek is van iedereen — te beginnen met je eigen stem</h2>
        <p class="article-lead">
          <em>“Muziek is van iedereen”</em> — die overtuiging leidde de Hongaarse componist en muziekpedagoog <strong>Zoltán Kodály</strong> (1882–1967). In plaats van te beginnen met een instrument of droge theorieregels, start zijn aanpak bij het instrument dat iedereen al bij zich draagt: <strong>de menselijke stem</strong>. Eerst zingen en luisteren, daarna benoemen en lezen — zo groeit het <strong>innerlijk horen</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Luisterproef: van de So–Mi-roep naar de hele toonladder</h3>
          <p>
            Kodály begint niet met alle twaalf halve tonen. Het startpunt is het meest natuurlijke interval in kinderliedjes wereldwijd: de dalende kleine terts <strong>So–Mi</strong> (in de oefeningen van Lauscher ook <strong>Sol–Mi</strong> genoemd), zoals de speelse roep <em>“koekoek!”</em>. Daarna komt <strong>La</strong> erbij, gevolgd door <strong>Do</strong> en <strong>Re</strong> — zo ontstaat de halvetoonvrije <strong>pentatonische toonladder</strong>. Pas wanneer deze vijf tonen moeiteloos aanvoelen, komen <strong>Fa</strong> en <strong>Ti</strong> erbij met hun halvetoonspanning.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (kleine terts)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonisch (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Met Fa &amp; Ti (majeurladder)</button>
          </div>
          <p>
            Neurie eerst zachtjes <strong>So–Mi</strong> na. Luister daarna hoe open en ontspannen de pentatonische ladder nog klinkt — en hoe <strong>Fa</strong> en <strong>Ti</strong> in het vierde voorbeeld plotseling een sterke aantrekkingskracht richting Mi en Do oproepen.
          </p>
        </div>

        <h3>Vier hulpmiddelen die elkaar versterken</h3>
        <p>
          Kodály bedacht niet elk onderdeel van zijn methode helemaal zelf. Samen met Hongaarse docenten en collega’s verzamelde hij beproefde ideeën uit heel Europa en vlocht ze samen tot één heldere weg van het eerste liedje tot vloeiend van blad zingen.
        </p>

        <h3>1. Relatieve solmisatie (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Teruggaand op <em>Guido van Arezzo</em> en het Engelse <em>Tonic Sol-fa</em> (Sarah Glover en John Curwen) plaatst relatieve solmisatie altijd <strong>Do</strong> op de grondtoon van een majeurtoonsoort — of een stuk nu in C majeur, F majeur of Es majeur staat. Je oor leert de <strong>functie</strong> van elke toon in de toonsoort in plaats van losse nootnamen.
        </p>
        <div class="article-highlight-box">
          <h4>Luistervergelijking: andere toonsoort, dezelfde lettergrepen</h4>
          <p>
            Beide voorbeelden spelen precies hetzelfde motief <strong>Do–Mi–So–La–So–Mi–Do</strong> — eerst met C als Do, daarna met F als Do. Let op het gevoel van de toonladdertrappen in plaats van op de nootletters:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motief in C majeur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motief in F majeur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>En hoe zit het met mineur?</strong> In de Hongaarse Kodály-traditie begint parallel mineur op <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), zodat dezelfde lettergrepen gelden voor majeur en parallel mineur. In Lauscher gebruikt Solfège in het Engels en Duits standaard <strong>Do-gebaseerd mineur</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> met ♭3, ♭6, ♭7), terwijl Hongaars, Japans en Koreaans <strong>La-gebaseerd mineur</strong> gebruiken. Beide wegen trainen hetzelfde functionele gehoor.
        </p>

        <h3>2. Curwen-handgebaren</h3>
        <p>
          Ontwikkeld door John Curwen in de 19e eeuw en wereldwijd bekend geworden door het Kodály-onderwijs: bij elke lettergreep hoort een eigen handvorm op passende hoogte voor je lichaam. Zo zie en voel je de melodische spanning letterlijk: bij <strong>Fa</strong> wijst de duim omlaag naar Mi, terwijl bij <strong>Ti</strong> de wijsvinger omhoog wijst naar de hoge Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Gesloten vuist op heuphoogte — rustig ankerpunt</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Vlakke hand schuin omhoog — lichte opleving</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Horizontale vlakke hand — warm en in balans</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Duim wijst omlaag — duidelijke trek naar Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Handpalm naar het lichaam — open en stralend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Zacht gebogen hand — mild en zwevend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Wijsvinger wijst omhoog — dringt naar de hoge Do</span>
          </div>
        </div>

        <h3>3. Ritmelettergrepen (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Gebaseerd op het Franse systeem van Aimé Paris en Émile Chevé: met ritmelettergrepen spreek je ritmes hardop uit nog voordat je met breuken gaat rekenen. Elke nootwaarde heeft zijn eigen mondgevoel — in Hongaarse lessen spreek je een kwartnoot uit als <em>tá</em>, houd je een halve noot aan (<em>ta-a</em>) en voel je een rust met een zachte <em>sj</em> of het openen van de handen.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Kwartnoot (1 tel)</strong>
              <span>Eén rustige, gelijkmatige stap precies op de puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (kwart)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Twee achtsten (2 per tel)</strong>
              <span>Twee vlotte, gelijke lettergrepen binnen één enkele tel.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (achtsten)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Vier zestienden (4 per tel)</strong>
              <span>Vier snelle, gelijkmatige lettergrepen op één tel.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (zestienden)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Gecombineerd patroon: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Spreek de lettergrepen twee keer hardop mee op de doorlopende puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Patroon afspelen</button>
          </div>
        </div>

        <h3>4. Eerst ervaren, dan lezen</h3>
        <p>
          De kern van de Kodály-pedagogiek volgt een heldere volgorde in drie stappen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Voorbereiden:</strong> Je zingt, klapt en hoort een nieuw muzikaal element in eenvoudige liedjes lang voordat het een naam krijgt.</li>
          <li><strong>Bewustmaken:</strong> Zodra je oor de klank allang herkent, krijgt deze zijn naam, handgebaar en notatie.</li>
          <li><strong>Oefenen en toepassen:</strong> Je herkent, leest en zingt het patroon in nieuwe melodieën — vaak eerst in verkorte <strong>stoknotatie</strong> (ritmestokjes met daaronder alleen de beginletters <code>d r m s l</code>) als brug naar de volledige vijflijnige notenbalk.</li>
        </ul>

        <h3>Volksliederen en het doel: innerlijk horen</h3>
        <p>
          Samen met <strong>Béla Bartók</strong> verzamelde Kodály duizenden volksliederen. Zijn overtuiging: eenvoudige melodieën die generaties lang zijn gegroeid, vormen een muzikale “moedertaal” — de meest natuurlijke basis voor koorzang, kunstmuziek en meerstemmigheid. Zijn onbegeleide tweestemmige zangoefeningen trainen bovendien zuiver, aandachtig luisteren zonder steun van een piano.
        </p>
        <p>
          Alles dient één doel: het <strong>innerlijk horen</strong> (audiatie). Je kijkt naar een geschreven frase en hoort haar in je hoofd — en wanneer muziek klinkt, krijgen de trappen en ritmes meteen vorm.
        </p>

        <h3>Zo gebruik je de Kodály-aanpak in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Trappen zingen:</strong> Neurie de gezochte toon eerst zachtjes op zijn lettergreep na voordat je je antwoord aantikt.</li>
          <li><strong>Ritmewiel met Kodály-lettergrepen:</strong> Open <strong>Ritme &amp; maten</strong>, schakel het <strong>Ritmewiel</strong> om naar <strong>Kodály</strong> en spreek <em>Ta</em>, <em>Ti-ti</em> en alle negen figuren mee op dezelfde puls.</li>
          <li><strong>Korte frasen als geheel zingen:</strong> Luister bij melodie- en ritmeoefeningen eerst naar de kleine wending als één geheel — zing of klap hem innerlijk mee voordat je de noten invoert.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Naar het naslagwerk Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Naar het ritmewiel (Kodály-lettergrepen) →</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikpædagogik &amp; hørelære</span>
        <h2>Musik tilhører alle – med din egen stemme som første instrument</h2>
        <p class="article-lead">
          <em>»Musik tilhører alle«</em> – den sætning opsummerer den ungarske komponist og musikpædagog <strong>Zoltán Kodálys</strong> (1882–1967) livsværk. Hans tilgang begynder ikke med et instrument eller tørre teoriregler, men med det instrument, du altid har med dig: <strong>din egen stemme</strong>. Først synge og lytte, derefter navngive og læse – sådan vokser den <strong>indre hørelse</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Lytteforsøg: Fra kaldet So–Mi til hele skalaen</h3>
          <p>
            Kodály begynder ikke med alle tolv halvtoner. Udgangspunktet er det mest naturlige interval i børnesange verden over: den faldende lille terts <strong>So–Mi</strong> (i Lauschers øvelser kaldes 5. trin også <strong>Sol–Mi</strong>) – som når man råber <em>»Kuk-kuk!«</em>. Derefter kommer <strong>La</strong> til, så <strong>Do</strong> og <strong>Re</strong>: nu har du den halvtonefri <strong>pentatone skala</strong>. Først når de fem toner sidder sikkert, følger <strong>Fa</strong> og <strong>Ti</strong> med deres halvtonespænding.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (lille terts)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentaton (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Med Fa &amp; Ti (durskala)</button>
          </div>
          <p>
            Nyn <strong>So–Mi</strong> stille efter først. Lyt derefter til, hvor åben og rolig den pentatone skala stadig lyder – og hvordan <strong>Fa</strong> og <strong>Ti</strong> i det fjerde eksempel pludselig giver et tydeligt træk mod Mi og Do.
          </p>
        </div>

        <h3>Fire redskaber, der griber ind i hinanden</h3>
        <p>
          Kodály opfandt ikke alle dele af sin metode fra bunden. Sammen med ungarske lærere og kolleger samlede han gennemprøvede ideer fra hele Europa og flettede dem sammen til én sammenhængende vej fra de første sange til sikker bladlæsning.
        </p>

        <h3>1. Relativ solmisation (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Ideen går tilbage til <em>Guido af Arezzo</em> og engelske <em>Tonic Sol-fa</em> (Sarah Glover og John Curwen): <strong>Do</strong> er altid grundtonen i durtonearten – uanset om et stykke står i c-dur, f-dur eller es-dur. Dit øre lærer hvert trins <strong>rolle</strong> i klangrummet i stedet for isolerede bogstavnavne.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesammenligning: Ny toneart, samme stavelser</h4>
          <p>
            Begge eksempler spiller præcis det samme motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – først med C som Do, derefter med F som Do. Lyt efter fornemmelsen af skalatrinnene i stedet for nodebogstaverne:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv i c-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv i f-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Hvad med mol?</strong> I ungarsk Kodály-undervisning begynder parallelt mol på <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), så stavelserne forbliver de samme mellem parallel dur og mol. I Lauscher bruger solfège som standard <strong>Do-baseret mol</strong> på dansk, tysk og engelsk (<em>Do–Re–Me–Fa–Sol–Le–Te</em> med ♭3, ♭6, ♭7), mens ungarsk, japansk og koreansk bruger <strong>La-baseret mol</strong>. Begge veje træner det samme funktionelle gehør.
        </p>

        <h3>2. Curwens håndtegn</h3>
        <p>
          Udviklet af John Curwen i 1800-tallet og gjort verdenskendt gennem Kodály-undervisningen: Hver stavelse får sin egen håndform i en passende højde foran kroppen. Du ser og mærker direkte, hvor en tone vil hen – ved <strong>Fa</strong> peger tommelfingeren nedad mod Mi, mens pegefingeren ved <strong>Ti</strong> peger opad mod det høje Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Lukket knytnæve i taljehøjde – roligt anker</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flad hånd skråt opad – let løft</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vandret flad hånd – varm og afklaret</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Tommelfinger peger nedad – tydeligt træk mod Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Håndfladen ind mod kroppen – åben og lys</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Blødt hvælvet hånd – mild og svævende</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Pegefinger peger opad – fører mod høje Do</span>
          </div>
        </div>

        <h3>3. Rytmestavelser (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Bygget på det franske system af Aimé Paris og Émile Chevé giver rytmestavelser dig mulighed for at sige rytmer højt, før du regner brøker. Hver varighed får sin egen mundfornemmelse – i ungarsk undervisning siges fjerdedelsnoden <em>tá</em>, en halvnode trækkes ud (<em>ta-a</em>), og en pause mærkes som et stille <em>sh</em> eller åbne hænder.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Fjerdedelsnode (1 slag)</strong>
              <span>Et roligt, jævnt skridt præcis på pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (fjerdedel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — To ottendedelsnoder (2 pr. slag)</strong>
              <span>To friske, lige stavelser inden for ét enkelt pulsslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (ottendedele)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Fire sekstendedelsnoder (4 pr. slag)</strong>
              <span>Fire hurtige, jævne stavelser hen over ét grundslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sekstendedele)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Samlet mønster: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sig stavelserne højt to gange over den faste puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Afspil mønster</button>
          </div>
        </div>

        <h3>4. Oplev først, læs noder bagefter</h3>
        <p>
          Kernen i Kodály-pædagogikken følger en klar tretrinsrække:
        </p>
        <ul class="article-steps-list">
          <li><strong>Forbered:</strong> Du synger, klapper og hører et nyt mønster i enkle sange, længe før det får et fagudtryk.</li>
          <li><strong>Gør bevidst:</strong> Først når dit øre allerede kender klangen, får den sit navn, sit håndtegn og sit skrifttegn.</li>
          <li><strong>Øv og overfør:</strong> Du genkender, læser og synger mønstret i nye melodier – ofte først i forenklet <strong>stavnotation</strong> (nodehalse til rytmen med kun begyndelsesbogstaverne <code>d r m s l</code> nedenunder), før det fulde femlinjede nodesystem kommer til.</li>
        </ul>

        <h3>Folkesange og målet: indre hørelse</h3>
        <p>
          Sammen med <strong>Béla Bartók</strong> indsamlede Kodály tusindvis af folkesange. Han var overbevist om, at enkle melodier formet gennem generationer udgør et musikalsk »modersmål« – det mest naturlige grundlag for korsang, kunstmusik og flerstemmighed. Hans tostemmige sangøvelser uden akkompagnement træner samtidig ren, opmærksom intonation uden støtte fra et klaver.
        </p>
        <p>
          Alt sammen tjener ét mål: <strong>indre hørelse</strong>. Du ser på en melodi og hører den i hovedet – og når musik lyder, tager dens skalatrin og rytmer straks form for dit indre blik.
        </p>

        <h3>Sådan bruger du Kodály-ideen direkte i Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Syng trin:</strong> Nyn den søgte tone stille på dens stavelse, før du trykker på dit svar.</li>
          <li><strong>Rytmehjul med Kodály-stavelser:</strong> Åbn <strong>Rytme &amp; takter</strong>, skift <strong>Rytmehjulet</strong> til <strong>Kodály</strong>, og tal <em>Ta</em>, <em>Ti-ti</em> og alle ni figurer med på den samme faste puls.</li>
          <li><strong>Syng korte vendinger som helhed:</strong> Lyt i melodi- og rytmeøvelser først til hele den lille vending – syng eller klap den indvendigt, før du taster noderne ind.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Til opslagsværket Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Til Rytmehjulet (Kodály-stavelser) →</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikkpedagogikk &amp; hørelære</span>
        <h2>Musikken tilhører alle – med din egen stemme som første instrument</h2>
        <p class="article-lead">
          <em>«Musikken tilhører alle»</em> – den setningen oppsummerer livsverket til den ungarske komponisten og musikkpedagogen <strong>Zoltán Kodály</strong> (1882–1967). I stedet for å begynne med et instrument eller tørre teoriregler starter metoden hans med det instrumentet du alltid bærer med deg: <strong>din egen stemme</strong>. Først synge og lytte, deretter navngi og lese – slik vokser den <strong>indre hørselen</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Lytteforsøk: Fra ropet So–Mi til hele skalaen</h3>
          <p>
            Kodály begynner ikke med alle tolv halvtonene. Utgangspunktet er det mest naturlige intervallet i barnesanger verden over: den fallende lille tersen <strong>So–Mi</strong> (kalt <strong>Sol–Mi</strong> i Lauschers øvelser) – som et lekent <em>«ko-ko!»</em>. Deretter kommer <strong>La</strong> til, så <strong>Do</strong> og <strong>Re</strong> – og du har den halvtonefrie <strong>pentatone skalaen</strong>. Først når disse fem tonene sitter trygt, kommer <strong>Fa</strong> og <strong>Ti</strong> inn med sin halvtonespenning.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (liten ters)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentaton (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Med Fa &amp; Ti (durskala)</button>
          </div>
          <p>
            Nynn <strong>So–Mi</strong> stille tilbake først. Lytt deretter til hvor åpen og rolig den pentatone skalaen føles – og hvordan <strong>Fa</strong> og <strong>Ti</strong> i det fjerde eksemplet plutselig skaper en tydelig spenning som trekker mot Mi og Do.
          </p>
        </div>

        <h3>Fire verktøy som forsterker hverandre</h3>
        <p>
          Kodály oppfant ikke alle delene av metoden sin fra bunnen av. Sammen med ungarske lærere og kolleger samlet han velprøvde ideer fra hele Europa og vevde dem sammen til én helhetlig vei fra første sang til trygg bladlesing.
        </p>

        <h3>1. Relativ solmisasjon (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Ideen går tilbake til <em>Guido av Arezzo</em> og engelske <em>Tonic Sol-fa</em> (Sarah Glover og John Curwen): <strong>Do</strong> er alltid grunntonen i durtonearten – enten et stykke står i C-dur, F-dur eller Ess-dur. Øret ditt lærer hver tones <strong>rolle</strong> i tonearten i stedet for isolerte bokstavnavn.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesammenligning: Ny toneart, samme stavelser</h4>
          <p>
            Begge eksemplene spiller nøyaktig det samme motivet <strong>Do–Mi–So–La–So–Mi–Do</strong> – først med C som Do, deretter med F som Do. Lytt etter følelsen av skalatrinnene heller enn notebokstavene:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv i C-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv i F-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Hva med moll?</strong> I ungarsk Kodály-undervisning starter parallellmoll på <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), slik at stavelsene forblir de samme mellom parallell dur og moll. I Lauscher bruker solfège som standard <strong>Do-basert moll</strong> på norsk, tysk og engelsk (<em>Do–Re–Me–Fa–Sol–Le–Te</em> med ♭3, ♭6, ♭7), mens ungarsk, japansk og koreansk bruker <strong>La-basert moll</strong>. Begge veier trener det samme funksjonelle gehøret.
        </p>

        <h3>2. Curwens håndtegn</h3>
        <p>
          Utviklet av John Curwen på 1800-tallet og gjort verdenskjent gjennom Kodály-undervisningen: Hver stavelse får sin egen håndform i en passende høyde foran kroppen. Du kan bokstavelig talt se og kjenne melodisk spenning: Ved <strong>Fa</strong> peker tommelen nedover mot Mi, mens pekefingeren ved <strong>Ti</strong> peker oppover mot høye Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Lukket knyttneve i midjehøyde – rolig anker</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flat hånd skrått oppover – lett løft</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vannrett flat hånd – varm og avklart</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Tommelen peker nedover – tydelig drag mot Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Håndflaten vendt innover – åpen og lys</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mykt hvelvet hånd – mild og svevende</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Pekefingeren peker oppover – leder mot høye Do</span>
          </div>
        </div>

        <h3>3. Rytmestavelser (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Tilpasset fra det franske systemet til Aimé Paris og Émile Chevé lar rytmestavelser deg si rytmer høyt før du regner brøker. Hver noteverdi har sin egen talefølelse – i ungarsk undervisning sies fjerdedelsnoten <em>tá</em>, en halvnote holdes ut (<em>ta-a</em>), og en pause kjennes med et stille <em>sj</em> eller åpne hender.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Fjerdedelsnote (1 slag)</strong>
              <span>Ett rolig, jevnt skritt akkurat på pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (fjerdedel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — To åttendedelsnoter (2 per slag)</strong>
              <span>To kvikke, jevne stavelser innenfor ett enkelt pulsslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (åttendedeler)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Fire sekstendedelsnoter (4 per slag)</strong>
              <span>Fire raske, jevne stavelser over ett grunnslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sekstendedeler)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Samlet mønster: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Si stavelsene høyt to ganger over den faste pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Spill mønster</button>
          </div>
        </div>

        <h3>4. Oppleve først, notasjon etterpå</h3>
        <p>
          Kjernen i Kodály-pedagogikken følger en tydelig tretrinnsrekke:
        </p>
        <ul class="article-steps-list">
          <li><strong>Forberede:</strong> Du synger, klapper og hører et nytt musikalsk mønster i enkle sanger lenge før du setter navn på det.</li>
          <li><strong>Bevisstgjøre:</strong> Når øret ditt allerede kjenner klangen, får den sitt navn, sitt håndtegn og sitt skrevne symbol.</li>
          <li><strong>Øve og overføre:</strong> Du gjenkjenner, leser og synger mønsteret i nye melodier – ofte først med <strong>stavnotasjon</strong> (notehalser for rytmen med bare forbokstavene <code>d r m s l</code> under) som bro til det fulle femlinjers notesystemet.</li>
        </ul>

        <h3>Folkesanger og målet: indre hørsel</h3>
        <p>
          Sammen med <strong>Béla Bartók</strong> samlet Kodály inn tusenvis av folkesanger. Han mente at enkle melodier formet gjennom generasjoner danner et musikalsk «morsmål» – det mest naturlige grunnlaget for korsang, kunstmusikk og flerstemmighet. Hans tostemmige sangøvelser uten akkompagnement trener dessuten ren, oppmerksom intonasjon uten å lene seg på et piano.
        </p>
        <p>
          Hvert steg tjener ett mål: <strong>indre hørsel</strong>. Du ser på en skrevet frase og hører den inni deg – og når du hører musikk, tar skalatrinnene og rytmene straks form i tankene.
        </p>

        <h3>Slik bruker du Kodály-ideen i Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Syng trinn:</strong> Nynn den søkte tonen stille på stavelsen sin før du trykker på svaret.</li>
          <li><strong>Rytmehjul med Kodály-stavelser:</strong> Åpne <strong>Rytme &amp; takter</strong>, bytt <strong>Rytmehjulet</strong> til <strong>Kodály</strong>, og si <em>Ta</em>, <em>Ti-ti</em> og alle ni figurene i takt med den faste pulsen.</li>
          <li><strong>Syng korte fraser som helhet:</strong> I melodi- og rytmeøvelser lytter du til hele den lille vendingen samlet – syng eller klapp den inni deg før du legger inn notene.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Til oppslagsverket Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Til Rytmehjulet (Kodály-stavelser) →</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogika muzyczna i kształcenie słuchu</span>
        <h2>Muzyka należy do wszystkich — zacznij od własnego głosu</h2>
        <p class="article-lead">
          <em>„Muzyka należy do wszystkich”</em> — to przekonanie przyświecało węgierskiemu kompozytorowi i pedagogowi <strong>Zoltánowi Kodályowi</strong> (1882–1967). Jego metoda nie zaczyna od instrumentu ani od suchych reguł teorii, lecz od instrumentu, który każdy ma zawsze przy sobie: od <strong>ludzkiego głosu</strong>. Najpierw śpiewaj i słuchaj, dopiero potem nazywaj i czytaj — tak rozwija się <strong>słyszenie wewnętrzne</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Eksperyment słuchowy: od zawołania So–Mi do całej skali</h3>
          <p>
            Kodály nie zaczyna od wszystkich dwunastu półtonów. Punktem wyjścia jest najbardziej naturalny interwał w piosenkach dziecięcych na całym świecie: opadająca tercja mała <strong>So–Mi</strong> (w ćwiczeniach Lauschera nazywana też <strong>Sol–Mi</strong>) — jak w zawołaniu <em>„ku-ku!”</em>. Potem dochodzi <strong>La</strong>, następnie <strong>Do</strong> i <strong>Re</strong> — i powstaje bezpółtonowa <strong>skala pentatoniczna</strong>. Dopiero gdy tych pięć dźwięków brzmi swobodnie, dołączają <strong>Fa</strong> i <strong>Ti</strong> ze swoim półtonowym ciążeniem.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (tercja mała)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonika (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Z Fa i Ti (skala durowa)</button>
          </div>
          <p>
            Zanuć najpierw cicho <strong>So–Mi</strong>. Potem posłuchaj, jak otwarcie i spokojnie brzmi pentatonika — i jak w czwartym przykładzie <strong>Fa</strong> i <strong>Ti</strong> nagle wprowadzają wyraźne napięcie dążące do Mi i Do.
          </p>
        </div>

        <h3>Cztery narzędzia, które się wzmacniają</h3>
        <p>
          Kodály nie wymyślił każdego elementu swojej metody od zera. Wraz z węgierskimi nauczycielami i współpracownikami zebrał sprawdzone pomysły z całej Europy i połączył je w spójną drogę od pierwszych piosenek do biegłego czytania nut głosem.
        </p>

        <h3>1. Solmizacja relatywna (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Sięgając do <em>Guidona z Arezzo</em> i angielskiej metody <em>Tonic Sol-fa</em> (Sarah Glover i John Curwen), solmizacja relatywna zawsze umieszcza <strong>Do</strong> na prymie (tonice) tonacji durowej — niezależnie od tego, czy utwór jest w C-dur, F-dur czy Es-dur. Twoje ucho uczy się <strong>roli</strong> każdego dźwięku w tonacji zamiast oderwanych nazw literowych.
        </p>
        <div class="article-highlight-box">
          <h4>Porównanie słuchowe: inna tonacja, te same sylaby</h4>
          <p>
            Oba przykłady grają dokładnie ten sam motyw <strong>Do–Mi–So–La–So–Mi–Do</strong> — najpierw z C jako Do, potem z F jako Do. Skup się na odczuciu poszczególnych stopni skali, a nie na nazwach literowych dźwięków:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motyw w C-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motyw w F-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>A jak to działa w tonacjach molowych?</strong> W węgierskiej tradycji Kodálya równoległy moll zaczyna się od <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), dzięki czemu w paralelnych tonacjach dur i moll sylaby pozostają te same. W Lauscherze solfeż w języku polskim, angielskim i niemieckim domyślnie używa <strong>moll opartego na Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> z ♭3, ♭6, ♭7), natomiast węgierski, japoński i koreański korzystają z <strong>moll opartego na La</strong>. Oba sposoby kształcą ten sam słuch funkcyjny.
        </p>

        <h3>2. Gesty dłoni Curwena (fonogestyka)</h3>
        <p>
          Opracowane przez Johna Curwena w XIX wieku i spopularyzowane na świecie przez nauczanie Kodálya gesty dłoni łączą każdą sylabę z wyraźnym kształtem dłoni na odpowiedniej wysokości przed ciałem. Możesz dosłownie zobaczyć i poczuć napięcie melodyczne: przy <strong>Fa</strong> kciuk wskazuje w dół ku Mi, natomiast przy <strong>Ti</strong> palec wskazujący celuje w górę ku wysokiemu Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Zamknięta pięść na wysokości pasa — spokojna kotwica</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Płaska dłoń uniesiona ukośnie — łagodne wzniesienie</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Pozioma płaska dłoń — ciepło i równowaga</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Kciuk skierowany w dół — wyraźne ciążenie ku Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Dłoń zwrócona do ciała — otwartość i blask</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Miękko zaokrąglona dłoń — łagodność i zawieszenie</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Palec wskazujący w górę — prowadzi do wysokiego Do</span>
          </div>
        </div>

        <h3>3. Sylaby rytmiczne (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Zaadaptowane z francuskiego systemu Aimé Parisa i Émile’a Chevégo sylaby rytmiczne pozwalają głośno wymawiać rytmy, zanim pojawi się liczenie ułamków. Każda wartość ma własne wyczucie w mowie — na węgierskich lekcjach ćwierćnutę mówi się <em>tá</em>, półnutę się przeciąga (<em>ta-a</em>), a pauzę odczuwa cichym <em>sz</em> lub otwarciem dłoni.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Ćwierćnuta (1 miara)</strong>
              <span>Jeden równy, spokojny krok dokładnie na pulsie.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (ćwierćnuta)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Dwie ósemki (2 na miarę)</strong>
              <span>Dwie równe, sprężyste sylaby mieszczące się w jednej mierze.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (ósemki)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Cztery szesnastki (4 na miarę)</strong>
              <span>Cztery szybkie, równe sylaby w czasie jednego uderzenia pulsu.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (szesnastki)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Połączony wzór: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Wypowiedz sylaby głośno dwa razy na tle równego pulsu.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Odtwórz wzór</button>
          </div>
        </div>

        <h3>4. Najpierw doświadczenie, potem zapis</h3>
        <p>
          W sercu pedagogiki Kodálya leży trzyetapowa kolejność:
        </p>
        <ul class="article-steps-list">
          <li><strong>Przygotowanie:</strong> Śpiewasz, klaszczesz i słyszysz nowy element muzyczny w prostych piosenkach, zanim jeszcze go nazwiesz.</li>
          <li><strong>Uświadomienie:</strong> Gdy twoje ucho zna już brzmienie, dostaje ono swoją nazwę, gest dłoni i zapis graficzny.</li>
          <li><strong>Ćwiczenie i utrwalanie:</strong> Rozpoznajesz, czytasz i śpiewasz ten zwrot w nowych melodiach — często zaczynając od <strong>zapisu laskowego</strong> (same laski rytmiczne z pierwszymi literami sylab <code>d r m s l</code> pod spodem) jako pomostu do pełnej pięciolinii.</li>
        </ul>

        <h3>Pieśni ludowe i cel: słyszenie wewnętrzne</h3>
        <p>
          Wspólnie z <strong>Bélą Bartókiem</strong> Kodály zebrał tysiące pieśni ludowych. Wierzył, że proste melodie ukształtowane przez pokolenia tworzą muzyczny „język ojczysty” — najbardziej naturalny fundament dla śpiewu chóralnego, muzyki artystycznej i harmonii. Jego dwugłosowe ćwiczenia wokalne a cappella rozwijają też czystą, uważną intonację bez podpierania się fortepianem.
        </p>
        <p>
          Każdy krok służy jednemu celowi: <strong>słyszeniu wewnętrznemu</strong> (audiacji). Patrzysz na zapisaną frazę i słyszysz ją w myślach — a gdy słyszysz muzykę, jej stopnie i rytmy od razu nabierają kształtu.
        </p>

        <h3>Jak wykorzystać metodę Kodálya w Lauscherze</h3>
        <ul class="article-steps-list">
          <li><strong>Solfeż i Trafiaj stopnie:</strong> Zanuć najpierw cicho dźwięk na jego sylabie, zanim dotkniesz odpowiedzi.</li>
          <li><strong>Koło Rytmiczne z sylabami Kodálya:</strong> Otwórz dział <strong>Rytm i metrum</strong>, przełącz <strong>Koło Rytmiczne</strong> na tryb <strong>Kodály</strong> i wymawiaj <em>Ta</em>, <em>Ti-ti</em> oraz wszystkie dziewięć figur równo z pulsem.</li>
          <li><strong>Śpiewaj krótkie zwroty w całości:</strong> W ćwiczeniach melodycznych i rytmicznych obejmij krótką frazę jako całość — zaśpiewaj lub wyklaszcz ją w myślach, zanim wpiszesz nuty.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Przejdź do materiału referencyjnego Solfeż i stopnie →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Przejdź do Koła Rytmicznego (sylaby Kodálya) →</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Müzik Pedagojisi ve Kulak Eğitimi</span>
        <h2>Müzik herkesindir — kendi sesinle başlayarak</h2>
        <p class="article-lead">
          <em>“Müzik herkesindir”</em> — Macar besteci ve eğitimci <strong>Zoltán Kodály</strong>’ın (1882–1967) yaşam boyu benimsediği ilke buydu. Yaklaşımı bir çalgı ya da kuru teori kurallarıyla değil, herkesin yanında taşıdığı enstrümanla başlar: <strong>insan sesi</strong>. Önce söyle ve duy, sonra adlandır ve oku — <strong>içsel duyum</strong> böyle gelişir.
        </p>

        <div class="article-highlight-box">
          <h3>Dinleme deneyi: So–Mi seslenişinden tam diziye</h3>
          <p>
            Kodály on iki yarım tonun tamamıyla başlamaz. Başlangıç noktası, dünya genelindeki çocuk şarkılarının en doğal aralığıdır: inen küçük üçlü <strong>So–Mi</strong> (Lauscher alıştırmalarında <strong>Sol–Mi</strong> olarak da adlandırılır) — tıpkı neşeli bir <em>“guguk!”</em> seslenişi gibi. Ardından <strong>La</strong>, sonra <strong>Do</strong> ve <strong>Re</strong> gelir; böylece yarım tonsuz <strong>pentatonik dizi</strong> ortaya çıkar. Ancak bu beş ses zahmetsizce oturduktan sonra <strong>Fa</strong> ve <strong>Ti</strong> yarım ton çekimleriyle devreye girer.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (küçük üçlü)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonik (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Fa ve Ti ile (majör dizi)</button>
          </div>
          <p>
            Önce <strong>So–Mi</strong>’yi alçak sesle mırıldan. Sonra pentatonik dizinin ne kadar açık ve dingin tınladığını — dördüncü örnekte ise <strong>Fa</strong> ve <strong>Ti</strong>’nin Mi ile Do’ya doğru nasıl güçlü bir çekim getirdiğini dinle.
          </p>
        </div>

        <h3>Birbirini güçlendiren dört araç</h3>
        <p>
          Kodály yönteminin her parçasını sıfırdan icat etmedi. Macar öğretmenler ve meslektaşlarıyla birlikte Avrupa’nın dört bir yanından kendini kanıtlamış fikirleri derledi ve bunları ilk şarkılardan akıcı deşifre şarkı söylemeye uzanan tutarlı bir yolda birleştirdi.
        </p>

        <h3>1. Göreceli solfej (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Kökleri <em>Arezzolu Guido</em>’ya ve İngiliz <em>Tonic Sol-fa</em> sistemine (Sarah Glover ve John Curwen) uzanan göreceli solfej, <strong>Do</strong> hecesini her zaman majör tonalitenin toniğine yerleştirir — parça ister Do majör, ister Fa majör, ister Mi♭ majör olsun. Kulağın, tekil nota harfleri yerine her sesin tonalitedeki <strong>işlevini</strong> öğrenir.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme karşılaştırması: Farklı tonalite, aynı heceler</h4>
          <p>
            Her iki örnek de birebir aynı <strong>Do–Mi–So–La–So–Mi–Do</strong> motifini çalar — önce Do sesi olarak C ile, sonra Do sesi olarak F ile. Nota harflerinden çok dizi derecelerinin hissiyatına odaklan:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Do majörde motif (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Fa majörde motif (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Peki minör tonalitelerde nasıl işler?</strong> Macar Kodály geleneğinde ilgili minör <strong>La</strong> ile başlar (<em>La–Ti–Do–Re–Mi–Fa–So</em>); böylece ilgili majör ve minör arasında heceler aynı kalır. Lauscher’da İngilizce, Almanca ve Türkçe solfej varsayılan olarak <strong>Do tabanlı minör</strong> (♭3, ♭6, ♭7 ile <em>Do–Re–Me–Fa–Sol–Le–Te</em>) kullanırken; Macarca, Japonca ve Korece <strong>La tabanlı minör</strong> kullanır. Her iki yol da aynı işlevsel kulağı eğitir.
        </p>

        <h3>2. Curwen el işaretleri</h3>
        <p>
          19. yüzyılda John Curwen tarafından geliştirilen ve Kodály eğitimiyle dünyaya yayılan el işaretleri, her heceyi bedenin önünde uygun yükseklikteki belirgin bir el şekliyle eşleştirir. Ezgisel çekimi kelimenin tam anlamıyla görür ve hissedersin: <strong>Fa</strong>’da başparmak aşağıya, Mi’ye doğru uzanır; <strong>Ti</strong>’de ise işaret parmağı yukarıdaki Do’ya yönelir.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Bel hizasında kapalı yumruk — sakin dayanak</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Yukarı açılı düz el — hafif yükseliş</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Yatay düz el — sıcak ve dengeli</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Aşağı bakan başparmak — Mi’ye net çekim</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">İçe dönük avuç — açık ve parlak</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Yumuşakça kavisli el — nazik ve süzülen</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Yukarı bakan işaret parmağı — tiz Do’ya yöneltir</span>
          </div>
        </div>

        <h3>3. Ritim heceleri (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Aimé Paris ve Émile Chevé’nin Fransız sisteminden uyarlanan ritim heceleri, kesir hesabına girmeden önce ritimleri sesli söylemeni sağlar. Her nota değerinin kendine özgü bir telaffuz hissi vardır — Macar sınıflarında dörtlük nota <em>tá</em> diye söylenir, ikilik nota uzatılır (<em>ta-a</em>), sus ise hafif bir <em>ş</em> ya da elleri açma hareketiyle hissedilir.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Dörtlük nota (1 vuruş)</strong>
              <span>Tam nabız üzerinde atılan tek ve dengeli bir adım.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (dörtlük)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — İki sekizlik nota (vuruş başına 2)</strong>
              <span>Tek bir vuruşa sığan iki net ve eşit hece.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (sekizlik)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Dört onaltılık nota (vuruş başına 4)</strong>
              <span>Tek nabız vuruşuna yayılan dört hızlı ve eşit hece.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (onaltılık)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Birleşik kalıp: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sabit nabız üzerinde heceleri iki kez yüksek sesle söyle.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Kalıbı çal</button>
          </div>
        </div>

        <h3>4. Önce deneyim, sonra nota yazısı</h3>
        <p>
          Kodály pedagojisinin merkezinde üç adımlı bir sıra yer alır:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hazırlama:</strong> Yeni bir müzik ögesini adlandırmadan çok önce basit şarkıların içinde söyler, alkışlar ve duyarsın.</li>
          <li><strong>Sunma:</strong> Kulağın sesi zaten tanıdığında, o öge adını, el işaretini ve yazılı simgesini alır.</li>
          <li><strong>Pekiştirme:</strong> Kalıbı yeni ezgilerde tanır, okur ve söylersin — tam beş çizgili dizeğe geçmeden önce köprü olarak çoğu zaman <strong>çubuk notasyon</strong> (altında yalnızca hece baş harfleri <code>d r m s l</code> bulunan ritim sapları) ile başlarsın.</li>
        </ul>

        <h3>Halk şarkıları ve amaç: içsel duyum</h3>
        <p>
          <strong>Béla Bartók</strong> ile birlikte Kodály binlerce halk şarkısı derledi. Kuşaklar boyunca şekillenmiş yalın ezgilerin müzikal bir “ana dil” oluşturduğuna inanıyordu — koro şarkıcılığı, sanat müziği ve armoni için en doğal temel. Eşliksiz iki sesli şan alıştırmaları da piyanoya yaslanmadan temiz ve dikkatli entonasyonu geliştirir.
        </p>
        <p>
          Her adım tek bir amaca hizmet eder: <strong>içsel duyuma</strong>. Yazılı bir cümleye bakıp onu zihninde duyarsın — müzik duyduğunda da dereceleri ve ritimleri hemen zihninde şekillenir.
        </p>

        <h3>Lauscher’da Kodály yaklaşımını nasıl kullanırsın</h3>
        <ul class="article-steps-list">
          <li><strong>Solfej ve Dereceleri tuttur:</strong> Yanıtına dokunmadan önce notayı kendi hecesiyle alçak sesle mırıldan.</li>
          <li><strong>Kodály heceli Ritim Çarkı:</strong> <strong>Ritim ve Ölçüler</strong> rehberini aç, <strong>Ritim Çarkı</strong>’nı <strong>Kodály</strong> moduna geçir ve sabit vuruşla birlikte <em>Ta</em>, <em>Ti-ti</em> ve dokuz kalıbın tamamını seslendir.</li>
          <li><strong>Kısa cümleleri bütün olarak söyle:</strong> Ezgi ve ritim alıştırmalarında küçük cümleyi bir bütün olarak algıla — notaları girmeden önce içinden söyle veya alkışla.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Solfej başvuru rehberine git →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ritim Çarkı’na git (Kodály heceleri) →</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Музична педагогіка та розвиток слуху</span>
        <h2>Музика належить усім — почни з власного голосу</h2>
        <p class="article-lead">
          <em>«Музика належить усім»</em> — це переконання вело угорського композитора й педагога <strong>Золтана Кодая</strong> (1882–1967). Замість починати з інструмента чи сухих правил теорії, його підхід відштовхується від інструмента, який завжди з тобою: <strong>людського голосу</strong>. Спочатку співай і слухай, а вже потім називай і читай — так виростає <strong>внутрішній слух</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Слуховий експеримент: від поклику So–Mi до повної гами</h3>
          <p>
            Кодай не починає з усіх дванадцяти півтонів. Відправна точка — найприродніший інтервал у дитячих піснях по всьому світу: низхідна мала терція <strong>So–Mi</strong> (у вправах Lauscher також називається <strong>Sol–Mi</strong>), немов грайливий поклик <em>«ку-ку!»</em>. Далі приходить <strong>La</strong>, потім <strong>Do</strong> і <strong>Re</strong> — і ти отримуєш безпівтонову <strong>пентатоніку</strong>. Лише коли ці п’ять звуків звучать вільно, входять <strong>Fa</strong> і <strong>Ti</strong> зі своїм півтоновим тяжінням.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (мала терція)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Пентатоніка (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Із Fa і Ti (мажорна гама)</button>
          </div>
          <p>
            Спершу тихенько проспівай <strong>So–Mi</strong>. Потім послухай, наскільки відкрито та спокійно звучить пентатоніка — і як у четвертому прикладі <strong>Fa</strong> та <strong>Ti</strong> раптом створюють напругу, що тягне до Mi й Do.
          </p>
        </div>

        <h3>Чотири інструменти, які підсилюють один одного</h3>
        <p>
          Кодай не вигадував кожну деталь свого методу з нуля. Разом з угорськими вчителями й колегами він зібрав перевірені ідеї з усієї Європи та поєднав їх в один цілісний шлях від перших пісень до впевненого співу з аркуша.
        </p>

        <h3>1. Відносне сольфеджіо (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Беручи початок від <em>Гвідо д’Ареццо</em> й англійської системи <em>Tonic Sol-fa</em> (Сари Ґловер та Джона Кервена), відносне сольфеджіо завжди ставить <strong>Do</strong> на тоніку мажорної тональності — незалежно від того, звучить твір у До мажорі, Фа мажорі чи Мі♭ мажорі. Твій слух вивчає <strong>роль</strong> кожного звука в тональності замість окремих буквених назв.
        </p>
        <div class="article-highlight-box">
          <h4>Слухове порівняння: інша тональність, ті самі склади</h4>
          <p>
            Обидва приклади грають точно той самий мотив <strong>Do–Mi–So–La–So–Mi–Do</strong> — спершу з До як Do, а потім із Фа як Do. Зосередься на відчутті ступенів гами, а не на назвах нот:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Мотив у До мажор (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Мотив у Фа мажор (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>А що з мінором?</strong> В угорській традиції Кодая паралельний мінор починається з <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), зберігаючи однакові склади для паралельних мажору й мінору. У Lauscher для англійської, німецької та української мов сольфеджіо за замовчуванням використовує <strong>мінор на основі Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> з ♭3, ♭6, ♭7), тоді як угорська, японська та корейська послуговуються <strong>мінором на основі La</strong>. Обидва підходи тренують той самий функціональний слух.
        </p>

        <h3>2. Ручні знаки Кервена</h3>
        <p>
          Розроблені Джоном Кервеном у XIX столітті й популяризовані у світі через навчання за Кодаєм, ручні знаки поєднують кожен склад з окремою формою руки на відповідній висоті перед корпусом. Ти буквально бачиш і відчуваєш мелодичне тяжіння: у <strong>Fa</strong> великий палець показує вниз до Mi, а в <strong>Ti</strong> вказівний палець спрямований угору до високого Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Стиснутий кулак на рівні пояса — спокійна опора</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Рівна долоня під кутом угору — м’який підйом</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Горизонтальна плоска долоня — тепло й рівновага</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Великий палець вниз — виразне тяжіння до Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Долоня повернена до себе — відкрито і ясно</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">М’яко заокруглена кисть — ніжно й невагомо</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Вказівний палець угору — веде до високого Do</span>
          </div>
        </div>

        <h3>3. Ритмічні склади (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Адаптовані з французької системи Еме Парі та Еміля Шеве, ритмічні склади дозволяють промовляти ритми вголос ще до будь-якої арифметики з дробами. Кожна тривалість має власне відчуття у вимові — на угорських уроках чверть промовляють як <em>tá</em>, половинну тягнуть (<em>ta-a</em>), а паузу відчувають тихим <em>ш</em> або розведенням долонь.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Чвертна нота (1 доля)</strong>
              <span>Один рівний, упевнений крок точно на пульсі.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (чверть)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Дві восьмі (2 на долю)</strong>
              <span>Два чіткі, рівні склади, що вкладаються в одну долю.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (восьмі)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Чотири шістнадцяті (4 на долю)</strong>
              <span>Чотири швидкі, рівні склади на один удар пульсу.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (шістнадцяті)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Комбінований малюнок: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Промов склади вголос двічі поверх рівного пульсу.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Відтворити малюнок</button>
          </div>
        </div>

        <h3>4. Спочатку досвід, потім нотація</h3>
        <p>
          В основі педагогіки Кодая лежить трикрокова послідовність:
        </p>
        <ul class="article-steps-list">
          <li><strong>Підготовка:</strong> Ти співаєш, плескаєш і чуєш новий музичний елемент у простих піснях задовго до того, як назвати його.</li>
          <li><strong>Усвідомлення:</strong> Коли твій слух уже знає це звучання, воно отримує назву, ручний знак і письмовий символ.</li>
          <li><strong>Практика:</strong> Ти впізнаєш, читаєш і співаєш цей зворот у нових мелодіях — часто починаючи зі <strong>штильової нотації</strong> (ритмічні штилі з першими літерами складів <code>d r m s l</code> під ними) як містка до повного п’ятилінійного нотного стану.</li>
        </ul>

        <h3>Народні пісні та мета: внутрішній слух</h3>
        <p>
          Разом із <strong>Белою Бартоком</strong> Кодай зібрав тисячі народних пісень. Він вірив, що прості мелодії, відшліфовані поколіннями, утворюють музичну «рідну мову» — найприроднішу основу для хорового співу, академічної музики й багатоголосся. Його двоголосі вокальні вправи без супроводу також тренують чисту, уважну інтонацію без опори на фортепіано.
        </p>
        <p>
          Кожен крок служить одній меті: <strong>внутрішньому слуху</strong>. Ти дивишся на записану фразу й чуєш її подумки — а коли чуєш музику, її ступені та ритми одразу складаються в уяві.
        </p>

        <h3>Як застосувати підхід Кодая в Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Сольфеджіо та Влучай у ступені:</strong> Тихенько проспівай ноту її складом, перш ніж торкнутися відповіді.</li>
          <li><strong>Ритмічне колесо зі складами Кодая:</strong> Відкрий довідник <strong>Ритм і розмір</strong>, перемкни <strong>Ритмічне колесо</strong> на режим <strong>Kodály</strong> і промовляй <em>Ta</em>, <em>Ti-ti</em> та всі дев’ять фігур разом зі сталим пульсом.</li>
          <li><strong>Співай короткі фрази цілком:</strong> У мелодичних і ритмічних вправах охоплюй невелику фразу повністю — проспівай або проплескай її подумки перед введенням нот.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">До довідника Сольфеджіо →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">До Ритмічного колеса (склади Кодая) →</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">موسیقی کی تعلیم اور کان کی تربیت</span>
        <h2>موسیقی سب کی ہے — آغاز آپ کی اپنی آواز سے</h2>
        <p class="article-lead">
          <em>«موسیقی سب کی ہے»</em> — یہی یقین ہنگری کے موسیقار اور ماہرِ تعلیم <strong>زولتان کوڈالی (Zoltán Kodály)</strong> (1882–1967) کی زندگی بھر کی لگن کا خلاصہ ہے۔ ان کا طریقہ کسی ساز یا خشک نظری اصولوں سے نہیں بلکہ اس ساز سے شروع ہوتا ہے جو ہر انسان کے پاس پہلے سے موجود ہے: <strong>انسانی آواز</strong>۔ پہلے گائیں اور سنیں، پھر نام دیں اور پڑھیں — یوں <strong>اندرونی سماعت</strong> پروان چڑھتی ہے۔
        </p>

        <div class="article-highlight-box">
          <h3>سننے کا تجربہ: ⁦So–Mi⁩ کی پکار سے پورے اسکیل تک</h3>
          <p>
            کوڈالی تمام بارہ سیمی ٹونز سے آغاز نہیں کرتے۔ پہلا قدم دنیا بھر کے بچوں کے گیتوں کا سب سے فطری وقفہ ہے: نیچے اترتا ہوا مائنر تھرڈ <strong>⁦So–Mi⁩</strong> (Lauscher کی مشقوں میں اسے <strong>⁦Sol–Mi⁩</strong> کہا جاتا ہے) — بالکل <em>«کُو کُو!»</em> کی پکار کی طرح۔ اس کے بعد <strong>⁦La⁩</strong> آتا ہے، پھر <strong>⁦Do⁩</strong> اور <strong>⁦Re⁩</strong> — یوں سیمی ٹون کے بغیر <strong>پینٹاٹونک اسکیل</strong> تیار ہو جاتا ہے۔ جب یہ پانچوں سُر سہولت سے بیٹھ جائیں، تب سیمی ٹون کی کشش کے ساتھ <strong>⁦Fa⁩</strong> اور <strong>⁦Ti⁩</strong> شامل ہوتے ہیں۔
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ ⁦So–Mi⁩ (مائنر تھرڈ)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ ⁦So–La–So–Mi⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ پینٹاٹونک (⁦Do–Re–Mi–So–La⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ ⁦Fa⁩ اور ⁦Ti⁩ کے ساتھ (میجر اسکیل)</button>
          </div>
          <p>
            پہلے دھیمے سے <strong>⁦So–Mi⁩</strong> گنگنائیں۔ پھر سنیں کہ پینٹاٹونک اسکیل کتنا کھلا اور پُرسکون محسوس ہوتا ہے — اور چوتھی مثال میں <strong>⁦Fa⁩</strong> اور <strong>⁦Ti⁩</strong> کس طرح اچانک ⁦Mi⁩ اور ⁦Do⁩ کی طرف کھنچاؤ پیدا کرتے ہیں۔
          </p>
        </div>

        <h3>چار اوزار جو ایک دوسرے کو مضبوط کرتے ہیں</h3>
        <p>
          کوڈالی نے اپنے طریقے کا ہر حصہ خود ایجاد نہیں کیا۔ ہنگری کے اساتذہ اور ساتھیوں کے ساتھ مل کر انہوں نے پورے یورپ سے آزمودہ خیالات جمع کیے اور انہیں پہلے گیت سے لے کر روانی سے دیکھ کر گانے (سائٹ سنگنگ) تک ایک مربوط راستے میں پرو دیا۔
        </p>

        <h3>1. متحرک دو سولفیج (⁦Do–Re–Mi–Fa–So–La–Ti⁩)</h3>
        <p>
          <em>گائیڈو آف آریٹزو (Guido of Arezzo)</em> سے لے کر انگریزی <em>Tonic Sol-fa</em> (سارہ گلوور اور جان کَروِن) تک اس خیال کی جڑیں ملتی ہیں: میجر اسکیل میں <strong>⁦Do⁩</strong> ہمیشہ ٹانک یعنی بنیاد کا سُر رہتا ہے — چاہے دھن ⁦C⁩ میجر میں ہو، ⁦F⁩ میجر میں یا ⁦E♭⁩ میجر میں۔ آپ کا کان الگ الگ حروفِ سُر کے بجائے کلید میں ہر سُر کا <strong>کردار</strong> پہچاننا سیکھتا ہے۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا موازنہ: اسکیل بدلا، ہجّے وہی رہے</h4>
          <p>
            دونوں مثالیں بالکل ایک ہی مختصر دھن <strong>⁦Do–Mi–So–La–So–Mi–Do⁩</strong> بجاتی ہیں — پہلے ⁦C⁩ کو ⁦Do⁩ مان کر، پھر ⁦F⁩ کو ⁦Do⁩ مان کر۔ حروف کے بجائے اسکیل کے درجوں کے احساس پر دھیان دیں:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ ⁦C⁩ میجر میں دھن (⁦Do = C⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ ⁦F⁩ میجر میں دھن (⁦Do = F⁩)</button>
          </div>
        </div>
        <p>
          <strong>مائنر اسکیل کا کیا طریقہ ہے؟</strong> ہنگری کی کوڈالی روایت میں متوازی (ریلیٹیو) مائنر <strong>⁦La⁩</strong> سے شروع ہوتا ہے (<em>⁦La–Ti–Do–Re–Mi–Fa–So⁩</em>)، تاکہ متعلقہ میجر اور مائنر اسکیلز میں ہجّے ایک جیسے رہیں۔ Lauscher میں اردو، انگریزی اور جرمن سولفیج بنیادی طور پر <strong>⁦Do⁩ پر مبنی مائنر</strong> استعمال کرتے ہیں (<em>⁦Do–Re–Me–Fa–Sol–Le–Te⁩</em> مع ⁦♭3⁩، ⁦♭6⁩، ⁦♭7⁩)، جبکہ ہنگری، جاپانی اور کوریائی میں <strong>⁦La⁩ پر مبنی مائنر</strong> چلتا ہے۔ دونوں راستے ایک ہی فنکشنل سماعت کو تربیت دیتے ہیں۔
        </p>

        <h3>2. کَروِن کے ہاتھ کے اشارے</h3>
        <p>
          انیسویں صدی میں جان کَروِن نے انہیں وضع کیا اور کوڈالی کی تعلیم کے ذریعے یہ دنیا بھر میں مشہور ہوئے: ہر ہجّے کے لیے جسم کے سامنے مناسب اونچائی پر ہاتھ کی ایک خاص شکل مقرر ہے۔ آپ آواز کے کھنچاؤ کو عملاً دیکھ اور محسوس کر سکتے ہیں — <strong>⁦Fa⁩</strong> میں انگوٹھا نیچے ⁦Mi⁩ کی طرف اشارہ کرتا ہے، جبکہ <strong>⁦Ti⁩</strong> میں شہادت کی انگلی اوپر اونچے ⁦Do⁩ کی سمت اٹھتی ہے۔
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">کمر کی سطح پر بند مٹھی — پُرسکون سہارا</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">اوپر کی طرف ترچھا سیدھا ہاتھ — ہلکا سا ابھار</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">افقی سیدھا ہاتھ — گرمجوش اور متوازن</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">انگوٹھا نیچے کی طرف — ⁦Mi⁩ کی سمت واضح کھنچاؤ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">ہتھیلی جسم کی طرف — کھلا اور روشن</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">نرمی سے مڑا ہوا ہاتھ — ملائم اور تیرتا ہوا</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">شہادت کی انگلی اوپر کی طرف — اونچے ⁦Do⁩ کی طرف لے جاتی ہے</span>
          </div>
        </div>

        <h3>3. تال کے ہجّے (⁦Ta, Ti-ti, Tiri-tiri⁩)</h3>
        <p>
          ایمے پیرس اور ایمیل شیوے کے فرانسیسی نظام سے اخذ کردہ یہ تال ہجّے کسور کے حساب سے پہلے ہی ردھم کو بول کر محسوس کرنے دیتے ہیں۔ ہر دورانیے کا اپنا بولنے کا انداز ہے — ہنگری کے اسکولوں میں کوارٹر نوٹ کو <em>⁦tá⁩</em> بولا جاتا ہے، ہاف نوٹ کو کھینچا جاتا ہے (<em>⁦ta-a⁩</em>)، اور وقفے کو ہلکی سی <em>«ش»</em> یا کھلے ہاتھوں سے محسوس کیا جاتا ہے۔
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ta⁩ — کوارٹر نوٹ (1 بیٹ)</strong>
              <span>عین نبض پر پڑنے والا ایک مستحکم قدم۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ ⁦Ta⁩ (کوارٹر)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ti-ti⁩ — دو آٹھویں نوٹس (فی بیٹ 2)</strong>
              <span>ایک ہی بیٹ کے اندر دو تیز اور برابر ہجّے۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ ⁦Ti-ti⁩ (آٹھویں)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Tiri-tiri⁩ — چار سولہویں نوٹس (فی بیٹ 4)</strong>
              <span>ایک نبض کے اندر چار تیز اور برابر ہجّے۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ ⁦Tiri-tiri⁩ (سولہویں)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مجموعی نمونہ: ⁦Ta · Ti-ti · Tiri-tiri · Ta⁩</strong>
              <span>مستحکم نبض کے ساتھ یہ ہجّے دو بار بلند آواز سے بولیں۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ نمونہ چلائیں</button>
          </div>
        </div>

        <h3>4. پہلے تجربہ، پھر تحریر</h3>
        <p>
          کوڈالی کی تدریس کے مرکز میں تین واضح مراحل ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>تیاری:</strong> آپ سادہ گیتوں میں کسی نئے موسیقی کے عنصر کو نام جاننے سے بہت پہلے گاتے، تالی بجاتے اور سنتے ہیں۔</li>
          <li><strong>شعور و تعارف:</strong> جب آپ کا کان اس آواز کو بخوبی پہچاننے لگے، تب اسے اس کا نام، ہاتھ کا اشارہ اور تحریری علامت دی جاتی ہے۔</li>
          <li><strong>مشق اور منتقلی:</strong> آپ نئی دھنوں میں اسی نمونے کو پہچانتے، پڑھتے اور گاتے ہیں — اکثر پانچ لکیروں والے اسٹاف تک جانے سے پہلے <strong>اسٹِک نوٹیشن</strong> (تال کی ڈنڈیوں کے نیچے صرف ہجّوں کے ابتدائی حروف <code>d r m s l</code>) سے شروعات کرتے ہوئے۔</li>
        </ul>

        <h3>لوک گیت اور اصل مقصد: اندرونی سماعت</h3>
        <p>
          <strong>بیلا بارٹوک (Béla Bartók)</strong> کے ساتھ مل کر کوڈالی نے ہزاروں لوک گیت جمع کیے۔ ان کا ماننا تھا کہ نسلوں سے نکھری سادہ دھنیں موسیقی کی «مادری زبان» بناتی ہیں — جو کورس گائیکی، آرٹ میوزک اور ہارمونی کی سب سے فطری بنیاد ہے۔ ساز کے سہارے کے بغیر دو آوازوں والی گائیکی کی مشقیں بھی پیانو پر انحصار کیے بغیر صاف اور باریک سُر کی تربیت دیتی ہیں۔
        </p>
        <p>
          ہر قدم ایک ہی مقصد کے لیے ہے: <strong>اندرونی سماعت</strong>۔ آپ لکھی ہوئی دھن کو دیکھتے ہی ذہن میں سن لیں — اور جب موسیقی سنیں تو اس کے اسکیل درجے اور تال فوراً ذہن میں ابھر آئیں۔
        </p>

        <h3>Lauscher میں کوڈالی کا انداز براہِ راست کیسے اپنائیں</h3>
        <ul class="article-steps-list">
          <li><strong>سولفیج (سرگم) اور درجے گا کر پکڑیں:</strong> جواب پر ٹیپ کرنے سے پہلے مطلوبہ سُر کو اس کے ہجّے پر دھیمے سے گنگنا کر دیکھیں۔</li>
          <li><strong>کوڈالی ہجّوں کے ساتھ ردھم وہیل:</strong> <strong>ردھم اور تال</strong> کا حوالہ کھولیں، <strong>ردھم وہیل</strong> کو <strong>Kodály</strong> پر سوئچ کریں، اور مستقل بیٹ کے ساتھ <em>⁦Ta⁩</em>، <em>⁦Ti-ti⁩</em> اور تمام نو شکلیں بول کر دہرائیں۔</li>
          <li><strong>مختصر جملے اکٹھے گائیں:</strong> دھن اور تال کی مشقوں میں چھوٹے جملے کو ایک مکمل اکائی کے طور پر سنیں — سُر درج کرنے سے پہلے اسے دل ہی دل میں گائیں یا تالی بجائیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">سولفیج رہنما کی طرف →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">ردھم وہیل (کوڈالی ہجّے) کی طرف →</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">التربية الموسيقية وتدريب الأذن</span>
        <h2>الموسيقى ملك للجميع — والبداية من صوتك أنت</h2>
        <p class="article-lead">
          <em>«الموسيقى ملك للجميع»</em> — بهذه القناعة لخّص المؤلف والمربّي الموسيقي المجري <strong>زولتان كوداي (Zoltán Kodály)</strong> (1882–1967) رسالته في الحياة. لا يبدأ منهجه بآلة موسيقية ولا بقواعد جافة، بل بالآلة التي يحملها كل إنسان معه أينما ذهب: <strong>الصوت البشري</strong>. الغناء والاستماع أولاً، ثم التسمية والقراءة — هكذا ينمو <strong>السمع الداخلي</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>تجربة استماع: من نداء ⁦So–Mi⁩ إلى السلم الكامل</h3>
          <p>
            لا يبدأ كوداي بالأنصاف الاثني عشر كلها. نقطة الانطلاق هي أكثر مسافة موسيقية طبيعية في أغاني الأطفال حول العالم: الثالثة الصغيرة الهابطة <strong>⁦So–Mi⁩</strong> (وتُسمّى في تمارين Lauscher <strong>⁦Sol–Mi⁩</strong>)، مثل نداء <em>«كوكو!»</em> المرح. بعد ذلك تأتي <strong>⁦La⁩</strong>، ثم <strong>⁦Do⁩</strong> و<strong>⁦Re⁩</strong> — فتكتمل <strong>الخماسية (Pentatonic)</strong> الخالية من أنصاف الأبعاد. وفقط حين تستقر هذه النغمات الخمس بسلاسة تدخل <strong>⁦Fa⁩</strong> و<strong>⁦Ti⁩</strong> بجاذبيتهما ذات نصف البُعد.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ ⁦So–Mi⁩ (ثالثة صغيرة)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ ⁦So–La–So–Mi⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ خماسية (⁦Do–Re–Mi–So–La⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ مع ⁦Fa⁩ و⁦Ti⁩ (السلم الكبير)</button>
          </div>
          <p>
            دندن <strong>⁦So–Mi⁩</strong> بصوت خافت أولاً. ثم استمع إلى مدى اتساع السلم الخماسي واستقراره — وكيف تُدخل <strong>⁦Fa⁩</strong> و<strong>⁦Ti⁩</strong> في المثال الرابع توتراً واضحاً ينجذب نحو ⁦Mi⁩ و⁦Do⁩.
          </p>
        </div>

        <h3>أربع أدوات يتكامل بعضها مع بعض</h3>
        <p>
          لم يخترع كوداي كل ركن في منهجه من الصفر. فقد جمع مع معلمي المجر وزملائه أفكاراً مجرّبة من أنحاء أوروبا، ونسجها في مسار واحد متماسك يمتد من الأغنية الأولى إلى القراءة الغنائية الفورية بثقة.
        </p>

        <h3>1. الصولفيج المتحرّك (⁦Do–Re–Mi–Fa–Sol–La–Ti⁩)</h3>
        <p>
          تعود الفكرة من <em>غيدو الأريتسي (Guido of Arezzo)</em> إلى نظام <em>Tonic Sol-fa</em> الإنجليزي (سارة غلوفر وجون كيروين): يظل <strong>⁦Do⁩</strong> دائماً هو درجة القرار (التونيك) في السلم الكبير — سواء أكانت القطعة في ⁦C⁩ كبير أم ⁦F⁩ كبير أم ⁦E♭⁩ كبير. هكذا تتعلّم أذنك <strong>دور</strong> كل نغمة داخل المقام بدلاً من أسماء الحروف المعزولة.
        </p>
        <div class="article-highlight-box">
          <h4>مقارنة استماع: مقام مختلف، والمقاطع نفسها</h4>
          <p>
            يعزف المثالان اللحن الصغير نفسه تماماً <strong>⁦Do–Mi–So–La–So–Mi–Do⁩</strong> — مرةً بجعل ⁦C⁩ هو ⁦Do⁩، ومرةً بجعل ⁦F⁩ هو ⁦Do⁩. ركّز على إحساس الدرجات لا على أسماء الحروف:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ اللحن في ⁦C⁩ كبير (⁦Do = C⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ اللحن في ⁦F⁩ كبير (⁦Do = F⁩)</button>
          </div>
        </div>
        <p>
          <strong>ماذا عن السلم الصغير؟</strong> في تقليد كوداي المجري، يبدأ السلم الصغير الموازي على <strong>⁦La⁩</strong> (<em>⁦La–Ti–Do–Re–Mi–Fa–So⁩</em>)، فتبقى المقاطع متطابقة بين السلم الكبير والصغير الموازي له. أما في Lauscher، فيعتمد الصولفيج بالعربية والإنجليزية والألمانية افتراضياً على <strong>السلم الصغير المرتكز على ⁦Do⁩</strong> (<em>⁦Do–Re–Me–Fa–Sol–Le–Te⁩</em> مع ⁦♭3⁩ و⁦♭6⁩ و⁦♭7⁩)، بينما تستخدم المجرية واليابانية والكورية <strong>السلم الصغير المرتكز على ⁦La⁩</strong>. كلا الطريقين يدرّب السمع الوظيفي نفسه.
        </p>

        <h3>2. إشارات اليد لكيروين (Curwen)</h3>
        <p>
          طوّرها جون كيروين في القرن التاسع عشر واشتهرت عالمياً عبر تعليم كوداي: لكل مقطع شكل يد مميز على ارتفاع مناسب أمام الجسم. وهكذا ترى التوتر اللحني وتحسّ به جسدياً — عند <strong>⁦Fa⁩</strong> يشير الإبهام إلى الأسفل نحو ⁦Mi⁩، وعند <strong>⁦Ti⁩</strong> تشير السبابة إلى الأعلى نحو ⁦Do⁩ العليا.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">قبضة مغلقة عند مستوى الخصر — مرساة هادئة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">كف مفرودة مائلة للأعلى — ارتفاع لطيف</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">كف مفرودة أفقياً — دافئة ومتزنة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">الإبهام يشير للأسفل — انجذاب واضح نحو ⁦Mi⁩</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">راحة اليد نحو الجسم — مفتوحة ومشرقة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">يد مقوّسة باسترخاء — ناعمة ومعلّقة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">السبابة تشير للأعلى — تندفع نحو ⁦Do⁩ العليا</span>
          </div>
        </div>

        <h3>3. مقاطع الإيقاع (⁦Ta, Ti-ti, Tiri-tiri⁩)</h3>
        <p>
          استناداً إلى النظام الفرنسي لإيميه باريس وإيميل شيفّيه، تُعطى الإيقاعات مقاطع تُنطق باللسان قبل أي حسابات كسرية. لكل مدة زمنية إحساسها النطقي الخاص — في المدارس المجرية تُنطق النوار (الربع) <em>⁦tá⁩</em>، وتُمدّ البلانش (النصف) هكذا (<em>⁦ta-a⁩</em>)، وتُحسّ السكتة بـ<em>«ش»</em> خافتة أو بفتح اليدين في صمت.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ta⁩ — نغمة الربع (نبضة واحدة)</strong>
              <span>خطوة واحدة هادئة وثابتة تقع تماماً على النبض.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ ⁦Ta⁩ (ربع)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ti-ti⁩ — نغمتا ثُمن (ضربتان في النبضة)</strong>
              <span>مقطعان سريعان متساويان داخل نبضة واحدة.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ ⁦Ti-ti⁩ (أثمان)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Tiri-tiri⁩ — أربع نغمات سدس عشر (4 ضربات في النبضة)</strong>
              <span>أربعة مقاطع سريعة متساوية فوق نبضة أساسية واحدة.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ ⁦Tiri-tiri⁩ (أسداس عشر)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>النمط المدمج: ⁦Ta · Ti-ti · Tiri-tiri · Ta⁩</strong>
              <span>انطق المقاطع بصوت مسموع مرتين فوق النبض المستمر.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ تشغيل النمط</button>
          </div>
        </div>

        <h3>4. التجربة أولاً، ثم التدوين</h3>
        <p>
          يقوم جوهر منهج كوداي التربوي على ثلاث خطوات واضحة:
        </p>
        <ul class="article-steps-list">
          <li><strong>التحضير:</strong> تغنّي وتصفّق وتسمع العنصر الموسيقي الجديد داخل أغانٍ بسيطة قبل تسميته بوقت طويل.</li>
          <li><strong>التعريف:</strong> بعد أن تألف أذنك الصوت بالفعل، يأخذ اسمه وإشارة يده ورمزه المكتوب.</li>
          <li><strong>التدريب والتطبيق:</strong> تتعرّف إلى النمط نفسه في ألحان جديدة، وتقرأه وتغنّيه — غالباً بالبدء بـ<strong>التدوين العصوي (Stick Notation)</strong> (سيقان الإيقاع وتحتها الحروف الأولى للمقاطع فقط <code>d r m s l</code>) كجسرٍ نحو المدرج الخماسي الكامل.</li>
        </ul>

        <h3>الأغاني الشعبية والهدف الأسمى: السمع الداخلي</h3>
        <p>
          جمع كوداي برفقة <strong>بيلا بارتوك (Béla Bartók)</strong> آلاف الأغاني الشعبية. كان يؤمن بأن الألحان البسيطة المتوارثة عبر الأجيال تشكّل «لغةً أمّاً» موسيقية — الأساس الأكثر طبيعية للغناء الكورالي والموسيقى الفنية والهارمونية. كما أن تمارينه الثنائية الغناء من دون آلة مرافقة تدرّب الأذن على ضبط النغمة بدقة وصفاء دون الاتكاء على البيانو.
        </p>
        <p>
          كل ذلك يخدم هدفاً واحداً: <strong>السمع الداخلي</strong>. تنظر إلى جملة مكتوبة فتسمعها في ذهنك — وحين تسمع موسيقى، تتّضح أمامك فوراً درجاتها وإيقاعاتها.
        </p>

        <h3>كيف تستفيد من فكرة كوداي مباشرة في Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>الصولفيج وأصب الدرجات بصوتك:</strong> دندن النغمة المطلوبة أولاً بصوت خافت على مقطعها قبل أن تضغط على الإجابة.</li>
          <li><strong>عجلة الإيقاع بمقاطع كوداي:</strong> افتح مرجع <strong>الإيقاع والموازير</strong>، وحوّل <strong>عجلة الإيقاع</strong> إلى <strong>Kodály</strong>، وانطق <em>⁦Ta⁩</em> و<em>⁦Ti-ti⁩</em> وسائر الأشكال التسعة مع النبض الثابت.</li>
          <li><strong>غنِّ الجمل القصيرة كوحدة واحدة:</strong> في تمارين الألحان والإيقاع، التقط الجملة الصغيرة كاملةً — غنّها أو صفّقها داخلياً أولاً ثم أدخل النغمات.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">إلى مرجع الصولفيج →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">إلى عجلة الإيقاع (مقاطع كوداي) →</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikpedagogik &amp; gehörsträning</span>
        <h2>Musiken tillhör alla – med din egen röst som första instrument</h2>
        <p class="article-lead">
          <em>”Musiken tillhör alla”</em> – den övertygelsen ledde den ungerske tonsättaren och musikpedagogen <strong>Zoltán Kodály</strong> (1882–1967). I stället för att börja med ett instrument eller torra teoriregler tar hans metod avstamp i det instrument alla redan bär med sig: <strong>den mänskliga rösten</strong>. Sjunga och lyssna först, namnge och läsa sedan – så växer det <strong>inre hörandet</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Lyssningsexperiment: Från ropet So–Mi till hela skalan</h3>
          <p>
            Kodály börjar inte med alla tolv halvtonerna. Startpunkten är det mest naturliga intervallet i barnsånger världen över: den fallande lilla tersen <strong>So–Mi</strong> (kallad <strong>Sol–Mi</strong> i Lauschers övningar), som ett lekfullt <em>”kucku!”</em>. Därefter läggs <strong>La</strong> till, sedan <strong>Do</strong> och <strong>Re</strong> – vilket ger den halvtonsfria <strong>pentatoniska skalan</strong>. Först när de fem tonerna sitter säkert kommer <strong>Fa</strong> och <strong>Ti</strong> in med sin halvtonsspänning.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (liten ters)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonik (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Med Fa &amp; Ti (durskala)</button>
          </div>
          <p>
            Nynna tillbaka <strong>So–Mi</strong> tyst först. Lyssna sedan på hur öppen och vilsam den pentatoniska skalan känns – och hur <strong>Fa</strong> och <strong>Ti</strong> i det fjärde exemplet plötsligt skapar en tydlig dragningskraft mot Mi och Do.
          </p>
        </div>

        <h3>Fyra verktyg som förstärker varandra</h3>
        <p>
          Kodály uppfann inte varje del av sin metod från grunden. Tillsammans med ungerska lärare och kollegor samlade han beprövade idéer från hela Europa och vävde samman dem till en sammanhängande väg från de första sångerna till säker a vista-sång.
        </p>

        <h3>1. Relativ solmisation (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Med rötter hos <em>Guido av Arezzo</em> och engelsk <em>Tonic Sol-fa</em> (Sarah Glover och John Curwen) placerar relativ solmisation alltid <strong>Do</strong> på grundtonen i en durtonart – oavsett om ett stycke går i C-dur, F-dur eller Ess-dur. Ditt öra lär sig varje tons <strong>roll</strong> i tonarten i stället för isolerade bokstavsnamn.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningsjämförelse: Annan tonart, samma stavelser</h4>
          <p>
            Båda exemplen spelar exakt samma motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – först med C som Do, sedan med F som Do. Fokusera på känslan i skalstegen snarare än notbokstäverna:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv i C-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv i F-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Hur är det med moll?</strong> I ungersk Kodály-undervisning börjar parallellmoll på <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), så att stavelserna förblir desamma mellan parallell dur och moll. I Lauscher använder solfège som standard <strong>Do-baserad moll</strong> på svenska, tyska och engelska (<em>Do–Re–Me–Fa–Sol–Le–Te</em> med ♭3, ♭6, ♭7), medan ungerska, japanska och koreanska använder <strong>La-baserad moll</strong>. Båda vägarna tränar samma funktionella gehör.
        </p>

        <h3>2. Curwens handtecken</h3>
        <p>
          Utvecklade av John Curwen på 1800-talet och spridda över hela världen genom Kodály-pedagogiken kopplar handtecknen varje stavelse till en tydlig form på passande höjd framför kroppen. Du kan bokstavligen se och känna melodisk spänning: <strong>Fa</strong> pekar tummen nedåt mot Mi, medan <strong>Ti</strong> pekar pekfingret uppåt mot höga Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Sluten hand i midjehöjd – lugnt ankare</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Plan hand snett uppåt – lätt lyft</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vågrät plan hand – varm och stadgad</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Tummen pekar nedåt – tydligt drag mot Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Handflatan vänd inåt – öppen och ljus</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mjukt välvd hand – mild och svävande</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Pekfingret pekar uppåt – leder till höga Do</span>
          </div>
        </div>

        <h3>3. Rytmstavelser (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Anpassade efter det franska systemet av Aimé Paris och Émile Chevé låter rytmstavelser dig tala rytmer högt innan du räknar bråkdelar. Varje notvärde har sin egen känsla i munnen – i ungerska klassrum uttalas fjärdedelsnoten <em>tá</em>, en halvnot hålls ut (<em>ta-a</em>) och en paus känns med ett tyst <em>sj</em> eller öppna händer.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Fjärdedelsnot (1 slag)</strong>
              <span>Ett stadigt steg som landar rakt på pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (fjärdedel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Två åttondelsnoter (2 per slag)</strong>
              <span>Två rappa, jämna stavelser inom ett enda pulsslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (åttondelar)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Fyra sextondelsnoter (4 per slag)</strong>
              <span>Fyra snabba, jämna stavelser över ett grundslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sextondelar)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kombinerat mönster: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Säg stavelserna högt två gånger över den stadiga pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Spela mönster</button>
          </div>
        </div>

        <h3>4. Uppleva först, notskrift sedan</h3>
        <p>
          I hjärtat av Kodály-pedagogiken finns en tydlig trestegsordning:
        </p>
        <ul class="article-steps-list">
          <li><strong>Förbereda:</strong> Du sjunger, klappar och hör ett nytt musikaliskt mönster i enkla sånger långt innan du sätter namn på det.</li>
          <li><strong>Medvetandegöra:</strong> När ditt öra redan känner igen klangen får den sitt namn, sitt handtecken och sin skrivna symbol.</li>
          <li><strong>Öva och tillämpa:</strong> Du känner igen, läser och sjunger mönstret i nya melodier – ofta med början i <strong>stavnotation</strong> (notskaft för rytmen med bara stavelsernas begynnelsebokstäver <code>d r m s l</code> under) som bro till det fulla femlinjiga notsystemet.</li>
        </ul>

        <h3>Folksånger och målet: inre hörande</h3>
        <p>
          Tillsammans med <strong>Béla Bartók</strong> samlade Kodály in tusentals folksånger. Han var övertygad om att enkla melodier formade under generationer bildar ett musikaliskt ”modersmål” – den mest naturliga grunden för körsång, konstmusik och flerstämmighet. Hans a cappella-övningar för två stämmor tränar dessutom ren, lyhörd intonation utan att luta sig mot ett piano.
        </p>
        <p>
          Varje steg tjänar ett mål: <strong>inre hörande</strong>. Du tittar på en skriven fras och hör den i huvudet – och när du hör musik tar dess skalsteg och rytmer omedelbart form inom dig.
        </p>

        <h3>Så använder du Kodály-idén i Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Träffa skalsteg:</strong> Nynna tillbaka tonen tyst på sin stavelse innan du trycker på ditt svar.</li>
          <li><strong>Rytmhjul med Kodálystavelser:</strong> Öppna <strong>Rytm och takter</strong>, slå om <strong>Rytmhjulet</strong> till <strong>Kodály</strong> och säg <em>Ta</em>, <em>Ti-ti</em> och alla nio figurerna i takt med den stadiga pulsen.</li>
          <li><strong>Sjung korta fraser som helhet:</strong> Ta i melodi- och rytmövningar in den lilla frasen som en helhet – sjung eller klappa den inom dig innan du matar in tonerna.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Till uppslagsverket Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Till Rytmhjulet (Kodálystavelser) →</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Μουσική παιδαγωγική και εξάσκηση ακοής</span>
        <h2>Η μουσική ανήκει σε όλους — ξεκινώντας από τη δική σου φωνή</h2>
        <p class="article-lead">
          <em>«Η μουσική ανήκει σε όλους»</em> — αυτή η πεποίθηση καθοδήγησε τον Ούγγρο συνθέτη και παιδαγωγό <strong>Zoltán Kodály</strong> (1882–1967). Αντί να ξεκινά από ένα όργανο ή από στεγνούς κανόνες θεωρίας, η προσέγγισή του αρχίζει από το όργανο που κουβαλά καθένας μαζί του: <strong>την ανθρώπινη φωνή</strong>. Πρώτα τραγούδα και άκου, έπειτα ονόμασε και διάβασε — έτσι αναπτύσσεται η <strong>εσωτερική ακοή</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Πείραμα ακρόασης: Από το κάλεσμα So–Mi στην πλήρη κλίμακα</h3>
          <p>
            Ο Kodály δεν ξεκινά με και τα δώδεκα ημιτόνια. Η αφετηρία είναι το πιο φυσικό διάστημα στα παιδικά τραγούδια όλου του κόσμου: η κατιούσα μικρή τρίτη <strong>So–Mi</strong> (στις ασκήσεις του Lauscher λέγεται και <strong>Sol–Mi</strong>), σαν το παιχνιδιάρικο κάλεσμα <em>«κούκου!»</em>. Έπειτα έρχεται το <strong>La</strong>, μετά το <strong>Do</strong> και το <strong>Re</strong> — και έχεις την <strong>πεντατονική κλίμακα</strong> χωρίς ημιτόνια. Μόνο όταν αυτοί οι πέντε φθόγγοι βγαίνουν αβίαστα, μπαίνουν το <strong>Fa</strong> και το <strong>Ti</strong> με την ημιτονιακή τους έλξη.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (μικρή τρίτη)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Πεντατονική (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Με Fa και Ti (μείζονα κλίμακα)</button>
          </div>
          <p>
            Μουρμούρισε πρώτα απαλά το <strong>So–Mi</strong>. Έπειτα άκου πόσο ανοιχτή και ήρεμη ακούγεται η πεντατονική κλίμακα — και πώς στο τέταρτο παράδειγμα το <strong>Fa</strong> και το <strong>Ti</strong> φέρνουν ξαφνικά τάση που τραβά προς το Mi και το Do.
          </p>
        </div>

        <h3>Τέσσερα εργαλεία που ενισχύουν το ένα το άλλο</h3>
        <p>
          Ο Kodály δεν επινόησε κάθε κομμάτι της μεθόδου του από το μηδέν. Μαζί με Ούγγρους δασκάλους και συνεργάτες συγκέντρωσε δοκιμασμένες ιδέες από όλη την Ευρώπη και τις ένωσε σε μια ενιαία διαδρομή από τα πρώτα τραγούδια ως την άνετη ανάγνωση παρτιτούρας εκ πρώτης όψεως.
        </p>

        <h3>1. Σχετικό σολφέζ (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Με ρίζες στον <em>Guido d’Arezzo</em> και το αγγλικό σύστημα <em>Tonic Sol-fa</em> (Sarah Glover και John Curwen), το σχετικό σολφέζ τοποθετεί πάντα το <strong>Do</strong> στην τονική μιας μείζονας τονικότητας — αν το κομμάτι βρίσκεται σε Ντο μείζονα, Φα μείζονα ή Μι♭ μείζονα. Το αυτί σου μαθαίνει τον <strong>ρόλο</strong> κάθε φθόγγου στην τονικότητα αντί για μεμονωμένα ονόματα νοτών.
        </p>
        <div class="article-highlight-box">
          <h4>Σύγκριση ακρόασης: Άλλη τονικότητα, ίδιες συλλαβές</h4>
          <p>
            Και τα δύο παραδείγματα παίζουν ακριβώς το ίδιο μοτίβο <strong>Do–Mi–So–La–So–Mi–Do</strong> — πρώτα με το Ντο ως Do και έπειτα με το Φα ως Do. Εστίασε στην αίσθηση των βαθμίδων της κλίμακας και όχι στα ονόματα των νοτών:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Μοτίβο σε Ντο μείζονα (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Μοτίβο σε Φα μείζονα (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Τι γίνεται στις ελάσσονες τονικότητες;</strong> Στην ουγγρική παράδοση Kodály, η σχετική ελάσσονα ξεκινά από το <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), κρατώντας τις ίδιες συλλαβές ανάμεσα στη σχετική μείζονα και ελάσσονα. Στο Lauscher, το αγγλικό, το γερμανικό και το ελληνικό σολφέζ χρησιμοποιούν από προεπιλογή <strong>ελάσσονα με βάση το Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> με ♭3, ♭6, ♭7), ενώ τα ουγγρικά, τα ιαπωνικά και τα κορεατικά χρησιμοποιούν <strong>ελάσσονα με βάση το La</strong>. Και οι δύο δρόμοι εξασκούν την ίδια λειτουργική ακοή.
        </p>

        <h3>2. Χειρονομίες Curwen</h3>
        <p>
          Αναπτύχθηκαν από τον John Curwen τον 19ο αιώνα και έγιναν παγκοσμίως γνωστές μέσα από τη διδασκαλία Kodály: οι χειρονομίες συνδυάζουν κάθε συλλαβή με ένα ξεχωριστό σχήμα χεριού στο αντίστοιχο ύψος μπροστά από το σώμα. Μπορείς κυριολεκτικά να δεις και να νιώσεις τη μελωδική τάση: στο <strong>Fa</strong> ο αντίχειρας δείχνει προς τα κάτω προς το Mi, ενώ στο <strong>Ti</strong> ο δείκτης δείχνει προς τα πάνω προς το ψηλό Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Κλειστή γροθιά στο ύψος της μέσης — ήρεμη άγκυρα</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Επίπεδη παλάμη με κλίση προς τα πάνω — απαλή ανύψωση</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Οριζόντια επίπεδη παλάμη — ζεστή και ισορροπημένη</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Αντίχειρας προς τα κάτω — καθαρή έλξη προς το Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Παλάμη στραμμένη προς τα μέσα — ανοιχτή και φωτεινή</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Χαλαρά κυρτωμένο χέρι — απαλό και αιωρούμενο</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Δείκτης προς τα πάνω — οδηγεί στο ψηλό Do</span>
          </div>
        </div>

        <h3>3. Ρυθμικές συλλαβές (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Προσαρμοσμένες από το γαλλικό σύστημα των Aimé Paris και Émile Chevé, οι ρυθμικές συλλαβές σού επιτρέπουν να λες ρυθμούς δυνατά πριν από κάθε υπολογισμό με κλάσματα. Κάθε αξία έχει τη δική της αίσθηση στην ομιλία — στις ουγγρικές τάξεις το τέταρτο λέγεται <em>tá</em>, το μισό κρατιέται (<em>ta-a</em>) και η παύση αποδίδεται με ένα σιγανό <em>ς</em> ή άνοιγμα των χεριών.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Τέταρτο (1 χτύπος)</strong>
              <span>Ένα σταθερό βήμα ακριβώς πάνω στον παλμό.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (τέταρτο)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Δύο όγδοα (2 ανά χτύπο)</strong>
              <span>Δύο καθαρές, ισόχρονες συλλαβές μέσα σε έναν χτύπο.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (όγδοα)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Τέσσερα δέκατα έκτα (4 ανά χτύπο)</strong>
              <span>Τέσσερις γρήγορες, ισόχρονες συλλαβές σε έναν παλμό.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (δέκατα έκτα)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Συνδυασμένο μοτίβο: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Πες τις συλλαβές δυνατά δύο φορές πάνω στον σταθερό παλμό.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Αναπαραγωγή μοτίβου</button>
          </div>
        </div>

        <h3>4. Πρώτα βίωμα, έπειτα γραφή</h3>
        <p>
          Στην καρδιά της παιδαγωγικής Kodály βρίσκεται μια ακολουθία τριών βημάτων:
        </p>
        <ul class="article-steps-list">
          <li><strong>Προετοιμασία:</strong> Τραγουδάς, χτυπάς παλαμάκια και ακούς ένα νέο μουσικό στοιχείο μέσα σε απλά τραγούδια, πολύ πριν το ονομάσεις.</li>
          <li><strong>Συνειδητοποίηση:</strong> Μόλις το αυτί σου αναγνωρίζει ήδη τον ήχο, παίρνει το όνομα, τη χειρονομία και το γραπτό του σύμβολο.</li>
          <li><strong>Εξάσκηση:</strong> Αναγνωρίζεις, διαβάζεις και τραγουδάς το μοτίβο σε νέες μελωδίες — συχνά ξεκινώντας από <strong>ραβδοσημειογραφία</strong> (ουρές ρυθμού με μόνο τα αρχικά των συλλαβών <code>d r m s l</code> από κάτω) ως γέφυρα προς το πλήρες πεντάγραμμο.</li>
        </ul>

        <h3>Δημοτικά τραγούδια και ο στόχος: εσωτερική ακοή</h3>
        <p>
          Μαζί με τον <strong>Béla Bartók</strong>, ο Kodály συνέλεξε χιλιάδες δημοτικά τραγούδια. Πίστευε ότι οι απλές μελωδίες που διαμορφώθηκαν μέσα από γενιές αποτελούν μια μουσική «μητρική γλώσσα» — το πιο φυσικό θεμέλιο για χορωδιακό τραγούδι, έντεχνη μουσική και αρμονία. Οι δίφωνες φωνητικές ασκήσεις του χωρίς συνοδεία εξασκούν επίσης καθαρό, προσεκτικό τονισμό χωρίς στήριγμα σε πιάνο.
        </p>
        <p>
          Κάθε βήμα υπηρετεί έναν στόχο: την <strong>εσωτερική ακοή</strong>. Κοιτάζεις μια γραμμένη φράση και την ακούς στο μυαλό σου — και όταν ακούς μουσική, οι βαθμίδες και οι ρυθμοί της παίρνουν αμέσως μορφή.
        </p>

        <h3>Πώς να αξιοποιήσεις την προσέγγιση Kodály στο Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Σολφέζ και Τραγούδησε βαθμίδες:</strong> Μουρμούρισε απαλά τη νότα στη συλλαβή της πριν πατήσεις την απάντησή σου.</li>
          <li><strong>Τροχός ρυθμού με συλλαβές Kodály:</strong> Άνοιξε το τμήμα <strong>Ρυθμός και μέτρα</strong>, γύρισε τον <strong>Τροχό ρυθμού</strong> στο <strong>Kodály</strong> και πες <em>Ta</em>, <em>Ti-ti</em> και και τα εννέα σχήματα πάνω στον σταθερό χτύπο.</li>
          <li><strong>Τραγούδησε σύντομες φράσεις ολόκληρες:</strong> Στις ασκήσεις μελωδίας και ρυθμού, πιάσε τη μικρή φράση σαν σύνολο — τραγούδησε ή χτύπησέ τη εσωτερικά πριν περάσεις τις νότες.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Στο υλικό αναφοράς Σολφέζ →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Στον Τροχό ρυθμού (συλλαβές Kodály) →</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musiikkipedagogiikka &amp; säveltapailu</span>
        <h2>Musiikki kuuluu kaikille – alkaen omasta äänestä</h2>
        <p class="article-lead">
          <em>”Musiikki kuuluu kaikille”</em> – tämä ajatus ohjasi unkarilaisen säveltäjän ja musiikkipedagogin <strong>Zoltán Kodályn</strong> (1882–1967) elämäntyötä. Soittimen tai kuivien teoriasääntöjen sijaan hänen menetelmänsä alkaa soittimesta, joka jokaisella on jo mukanaan: <strong>ihmisäänestä</strong>. Ensin lauletaan ja kuunnellaan, sitten nimetään ja luetaan – näin <strong>sisäinen kuuleminen</strong> kasvaa.
        </p>

        <div class="article-highlight-box">
          <h3>Kuuntelukoe: So–Mi-huudosta koko asteikkoon</h3>
          <p>
            Kodály ei aloita kaikista kahdestatoista puolisävelaskeleesta. Lähtökohtana on maailman lastenlaulujen luonnollisin intervalli: laskeva pieni terssi <strong>So–Mi</strong> (Lauscherin harjoituksissa nimeltään <strong>Sol–Mi</strong>), kuin leikkisä <em>”kukkuu!”</em>-huuto. Seuraavaksi mukaan tulee <strong>La</strong>, sitten <strong>Do</strong> ja <strong>Re</strong> – ja näin syntyy puolisävelaskeleeton <strong>pentatoninen asteikko</strong>. Vasta kun nämä viisi säveltä sujuvat vaivattomasti, <strong>Fa</strong> ja <strong>Ti</strong> tuovat mukanaan puolisävelaskeleen jännitteen.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (pieni terssi)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatoniikka (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Fa &amp; Ti mukana (duuriasteikko)</button>
          </div>
          <p>
            Hyraile ensin <strong>So–Mi</strong> hiljaa perässä. Kuuntele sitten, kuinka avoimelta ja levolliselta pentatoninen asteikko tuntuu – ja miten <strong>Fa</strong> ja <strong>Ti</strong> neljännessä esimerkissä tuovat yhtäkkiä voimakkaan vedon kohti Mi:tä ja Do:ta.
          </p>
        </div>

        <h3>Neljä toisiaan vahvistavaa työkalua</h3>
        <p>
          Kodály ei keksinyt menetelmänsä jokaista osaa tyhjästä. Yhdessä unkarilaisten opettajien ja kollegojen kanssa hän kokosi hyväksi havaittuja ideoita eri puolilta Eurooppaa ja punoi niistä yhtenäisen polun ensimmäisistä lauluista sujuvaan prima vista -lauluun.
        </p>

        <h3>1. Liikkuvan do:n solmisaatio (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Juuret ulottuvat <em>Guido Arezzolaiseen</em> ja englantilaiseen <em>Tonic Sol-fa</em> -järjestelmään (Sarah Glover ja John Curwen): liikkuvassa solmisaatiossa <strong>Do</strong> on aina duurisävellajin perussävel – olipa kappale C-duurissa, F-duurissa tai Es-duurissa. Korvasi oppii jokaisen sävelen <strong>roolin</strong> sävellajissa yksittäisten sävelnimien sijaan.
        </p>
        <div class="article-highlight-box">
          <h4>Kuunteluvertailu: Eri sävellaji, samat tavut</h4>
          <p>
            Molemmat esimerkit soittavat täsmälleen saman aiheen <strong>Do–Mi–So–La–So–Mi–Do</strong> – ensin niin että Do on C, ja sitten niin että Do on F. Keskity sävelasteiden tuntuun nuottinimien sijaan:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Aihe C-duurissa (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Aihe F-duurissa (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Entä molli?</strong> Unkarilaisessa Kodály-opetuksessa rinnakkaismolli alkaa sävelestä <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), jolloin tavut pysyvät samoina rinnakkaisten duurin ja mollin välillä. Lauscherissa suomen-, saksan- ja englanninkielinen solmisaatio käyttää oletuksena <strong>Do-pohjaista mollia</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em>, joissa ♭3, ♭6, ♭7), kun taas unkari, japani ja korea käyttävät <strong>La-pohjaista mollia</strong>. Molemmat tavat harjoittavat samaa funktionaalista sävelkorvaa.
        </p>

        <h3>2. Curwenin käsimerkit</h3>
        <p>
          John Curwenin 1800-luvulla kehittämät ja Kodály-opetuksen maailmanlaajuisesti tunnetuksi tekemät käsimerkit yhdistävät jokaisen tavun omaan muotoonsa sopivalla korkeudella kehon edessä. Melodian jännitteen voi kirjaimellisesti nähdä ja tuntea: <strong>Fa</strong>-merkissä peukalo osoittaa alaspäin kohti Mi:tä, kun taas <strong>Ti</strong>-merkissä etusormi osoittaa ylöspäin kohti korkeaa Do:ta.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Suljettu nyrkki vyötärön korkeudella – rauhallinen ankkuri</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Suora käsi viistosti ylöspäin – kevyt nousu</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vaakasuora suora käsi – lämmin ja vakaa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Peukalo osoittaa alas – selkeä veto kohti Mi:tä</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Kämmen kehoon päin – avoin ja kirkas</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Pehmeästi kaareva käsi – lempeä ja leijuva</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Etusormi osoittaa ylös – johtaa korkeaan Do:hon</span>
          </div>
        </div>

        <h3>3. Rytmitavut (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Aimé Paris’n ja Émile Chevén ranskalaisesta järjestelmästä muokatut rytmitavut antavat puhua rytmejä ääneen ennen murtolukulaskuja. Jokaisella kestolla on oma puhetuntunsa – unkarilaisissa luokkahuoneissa neljäsosanuotti sanotaan <em>tá</em>, puolinuottia jatketaan (<em>ta-a</em>) ja tauko koetaan hiljaisella <em>sh</em>-äänteellä tai avaamalla kädet.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Neljäsosanuotti (1 isku)</strong>
              <span>Yksi tasainen askel suoraan sykkeelle.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (neljäsosa)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Kaksi kahdeksasosanuottia (2 iskulla)</strong>
              <span>Kaksi napakkaa, tasaista tavua yhden iskun sisällä.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (kahdeksasosat)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Neljä kuudestoistaosanuottia (4 iskulla)</strong>
              <span>Neljä nopeaa, tasaista tavua yhden perusiskun aikana.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (kuudestoistaosat)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Yhdistetty kuvio: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sano tavut ääneen kahdesti tasaisen sykkeen päälle.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Soita kuvio</button>
          </div>
        </div>

        <h3>4. Ensin kokemus, sitten nuottikirjoitus</h3>
        <p>
          Kodály-pedagogiikan ytimessä on kolmivaiheinen eteneminen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Valmistelu:</strong> Laulat, taputat ja kuuntelet uuden musiikillisen ilmiön yksinkertaisissa lauluissa kauan ennen sen nimeämistä.</li>
          <li><strong>Tiedostaminen:</strong> Kun korvasi jo tuntee soinnin, se saa nimensä, käsimerkkinsä ja kirjoitetun merkkinsä.</li>
          <li><strong>Harjoittelu:</strong> Tunnistat, luet ja laulat kuvion uusissa melodioissa – aluksi usein <strong>sauvanotaatiolla</strong> (rytmin nuotinvarret ja niiden alla vain tavujen alkukirjaimet <code>d r m s l</code>) siltana täyteen viisiviivaiseen nuottiviivastoon.</li>
        </ul>

        <h3>Kansanlaulut ja tavoite: sisäinen kuuleminen</h3>
        <p>
          Yhdessä <strong>Béla Bartókin</strong> kanssa Kodály keräsi tuhansia kansanlauluja. Hän uskoi, että sukupolvien muovaamat yksinkertaiset melodiat muodostavat musiikillisen ”äidinkielen” – luonnollisimman perustan kuorolaululle, taidemusiikille ja moniäänisyydelle. Hänen säestyksettömät kaksiääniset lauluharjoituksensa kehittävät myös puhdasta, tarkkaavaista intonaatiota ilman pianon tukea.
        </p>
        <p>
          Jokainen askel palvelee yhtä tavoitetta: <strong>sisäistä kuulemista</strong>. Katsot kirjoitettua fraasia ja kuulet sen mielessäsi – ja kun kuulet musiikkia, sen sävelasteet ja rytmit piirtyvät heti näkyviin.
        </p>

        <h3>Näin hyödynnät Kodály-menetelmää Lauscherissa</h3>
        <ul class="article-steps-list">
          <li><strong>Solmisaatio &amp; Laula sävelasteita:</strong> Hyraile sävel hiljaa omalla tavullaan ennen vastauksen napauttamista.</li>
          <li><strong>Rytmipyörä Kodály-tavuilla:</strong> Avaa <strong>Rytmi ja tahtilajit</strong>, vaihda <strong>Rytmipyörä</strong> kohtaan <strong>Kodály</strong> ja puhu <em>Ta</em>, <em>Ti-ti</em> sekä kaikki yhdeksän kuviota tasaisen sykkeen mukana.</li>
          <li><strong>Laula lyhyet fraasit kokonaisuutena:</strong> Hahmota melodia- ja rytmiharjoituksissa pieni fraasi kokonaisuutena – laula tai taputa se mielessäsi ennen sävelten syöttämistä.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Avaa hakuteos Solmisaatio →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Avaa Rytmipyörä (Kodály-tavut) →</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogia musical e percepção auditiva</span>
        <h2>A música pertence a todos — começando pela sua própria voz</h2>
        <p class="article-lead">
          <em>“A música pertence a todos”</em> — essa convicção guiou o compositor e educador húngaro <strong>Zoltán Kodály</strong> (1882–1967). Em vez de começar por um instrumento ou por regras teóricas secas, sua abordagem parte do instrumento que todo mundo já carrega consigo: <strong>a voz humana</strong>. Primeiro cantar e ouvir, depois nomear e ler — é assim que a <strong>audição interna</strong> cresce.
        </p>

        <div class="article-highlight-box">
          <h3>Experimento auditivo: do chamado So–Mi à escala completa</h3>
          <p>
            Kodály não começa pelos doze semitons. O ponto de partida é o intervalo mais natural das cantigas infantis no mundo inteiro: a terça menor descendente <strong>So–Mi</strong> (chamada de <strong>Sol–Mi</strong> nos exercícios do Lauscher), como um chamado brincalhão de <em>“cuco!”</em>. Em seguida vem <strong>La</strong>, depois <strong>Do</strong> e <strong>Re</strong> — formando a <strong>escala pentatônica</strong>, sem semitons. Só quando esses cinco sons já soam naturais entram <strong>Fa</strong> e <strong>Ti</strong> (o 7º grau relativo, para diferenciar do Si fixo) com a atração de seu semitom.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (terça menor)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatônica (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Com Fa e Ti (escala maior)</button>
          </div>
          <p>
            Cantarole <strong>So–Mi</strong> baixinho primeiro. Depois ouça como a escala pentatônica soa aberta e estável — e como <strong>Fa</strong> e <strong>Ti</strong>, no quarto exemplo, trazem de repente uma tensão que puxa em direção a Mi e Do.
          </p>
        </div>

        <h3>Quatro ferramentas que se reforçam entre si</h3>
        <p>
          Kodály não inventou cada peça de seu método do zero. Junto com professores e colegas húngaros, reuniu ideias já comprovadas de toda a Europa e as uniu em um caminho coerente, das primeiras canções ao solfejo fluente à primeira vista.
        </p>

        <h3>1. Solfejo relativo ou dó móvel (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Vindo desde <em>Guido d’Arezzo</em> até a <em>Tonic Sol-fa</em> inglesa (Sarah Glover e John Curwen), o dó móvel coloca sempre o <strong>Do</strong> na tônica de uma tonalidade maior — esteja a música em Dó maior, Fá maior ou Mi♭ maior. Seu ouvido aprende o <strong>papel</strong> de cada som na tonalidade em vez de alturas fixas isoladas.
        </p>
        <div class="article-highlight-box">
          <h4>Comparação auditiva: outra tonalidade, mesmas sílabas</h4>
          <p>
            Os dois exemplos tocam exatamente o mesmo motivo <strong>Do–Mi–So–La–So–Mi–Do</strong> — primeiro com Dó como Do, depois com Fá como Do. Preste atenção na sensação dos graus da escala, e não nos nomes fixos das notas:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motivo em Dó maior (Do = Dó)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motivo em Fá maior (Do = Fá)</button>
          </div>
        </div>
        <p>
          <strong>E nas tonalidades menores?</strong> No ensino Kodály húngaro, a relativa menor começa em <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), mantendo as mesmas sílabas entre o modo maior e o seu relativo menor. No Lauscher, o Solfejo em inglês e alemão usa por padrão o <strong>menor baseado em Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> com ♭3, ♭6, ♭7), enquanto húngaro, japonês e coreano usam o <strong>menor baseado em La</strong>. Os dois caminhos treinam o mesmo ouvido funcional.
        </p>

        <h3>2. Sinais manuais de Curwen</h3>
        <p>
          Desenvolvidos por John Curwen no século XIX e popularizados no mundo inteiro pelo ensino Kodály, os sinais manuais associam cada sílaba a um formato de mão na altura correspondente à frente do corpo. Você vê e sente a tensão melódica na prática: no <strong>Fa</strong>, o polegar aponta para baixo em direção a Mi, enquanto no <strong>Ti</strong> o indicador aponta para cima rumo ao Do agudo.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Punho fechado na altura da cintura — âncora tranquila</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Mão espalmada inclinada para cima — impulso suave</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Mão plana na horizontal — acolhedora e estável</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Polegar apontando para baixo — atração clara para Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palma voltada para o corpo — aberta e brilhante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mão levemente arqueada — macia e flutuante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Indicador apontando para cima — leva ao Do agudo</span>
          </div>
        </div>

        <h3>3. Sílabas rítmicas (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adaptadas do sistema francês de Aimé Paris e Émile Chevé, as sílabas rítmicas permitem falar os ritmos em voz alta antes de fazer qualquer conta com frações. Cada duração tem sua própria sensação na fala — nas escolas húngaras, a semínima é falada como <em>tá</em>, a mínima é sustentada (<em>ta-a</em>) e a pausa é sentida com um discreto <em>sh</em> ou abrindo as mãos.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Semínima (1 tempo)</strong>
              <span>Um passo firme e regular exatamente sobre o pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (semínima)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Duas colcheias (2 por tempo)</strong>
              <span>Duas sílabas ágeis e iguais dentro de um único tempo.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (colcheias)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Quatro semicolcheias (4 por tempo)</strong>
              <span>Quatro sílabas rápidas e uniformes em uma única pulsação.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (semicolcheias)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Padrão combinado: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Fale as sílabas em voz alta duas vezes sobre o pulso constante.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Tocar padrão</button>
          </div>
        </div>

        <h3>4. Primeiro experimentar, depois ler</h3>
        <p>
          No centro da pedagogia Kodály está uma sequência em três etapas:
        </p>
        <ul class="article-steps-list">
          <li><strong>Preparar:</strong> Você canta, bate palmas e ouve um novo elemento musical em canções simples muito antes de dar um nome a ele.</li>
          <li><strong>Apresentar:</strong> Quando o seu ouvido já reconhece bem o som, ele recebe seu nome, seu sinal manual e sua grafia.</li>
          <li><strong>Praticar:</strong> Você reconhece, lê e canta o padrão em novas melodias — muitas vezes começando com <strong>notação simplificada por hastes</strong> (as hastes do ritmo apenas com as iniciais das sílabas <code>d r m s l</code> embaixo) como ponte para o pentagrama completo.</li>
        </ul>

        <h3>Canções folclóricas e o objetivo: audição interna</h3>
        <p>
          Ao lado de <strong>Béla Bartók</strong>, Kodály coletou milhares de canções folclóricas. Ele acreditava que melodias simples moldadas ao longo de gerações formam uma “língua materna” musical — a base mais natural para o canto coral, a música de concerto e a harmonia. Seus exercícios vocais a duas vozes sem acompanhamento também treinam uma afinação limpa e atenta, sem depender do piano.
        </p>
        <p>
          Cada etapa serve a um único objetivo: a <strong>audição interna</strong> (audiação). Você olha para uma frase escrita e a ouve na mente — e, quando uma música soa, seus graus e ritmos ganham forma imediatamente.
        </p>

        <h3>Como usar a abordagem Kodály no Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfejo e Cantar graus:</strong> Cantarole a nota baixinho na sílaba dela antes de tocar na sua resposta.</li>
          <li><strong>Roda rítmica com sílabas Kodály:</strong> Abra <strong>Ritmo e compasso</strong>, mude a <strong>roda rítmica</strong> para <strong>Kodály</strong> e fale <em>Ta</em>, <em>Ti-ti</em> e todas as nove figuras junto com o pulso constante.</li>
          <li><strong>Cantar frases curtas inteiras:</strong> Nos exercícios de melodia e ritmo, perceba o pequeno trecho como um todo — cante ou bata o ritmo mentalmente antes de inserir as notas.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Ir para a referência de Solfejo →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ir para a roda rítmica (sílabas Kodály) →</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">音楽教育とソルフェージュ</span>
        <h2>音楽はすべての人のもの — 自分の声から始める耳づくり</h2>
        <p class="article-lead">
          <em>「音楽はすべての人のもの」</em>——この言葉は、ハンガリーの作曲家・音楽教育家<strong>ゾルターン・コダーイ（Zoltán Kodály）</strong>（1882–1967）の生涯の信念を表しています。彼の指導法は、楽器や難しい理論の規則からではなく、誰もがすでに持っている楽器、すなわち<strong>自分の声</strong>から始まります。まず歌って聴き、そのあとで名前をつけ、読む——こうして<strong>内なる聴覚（頭の中で音を鳴らす力）</strong>が育ちます。
        </p>

        <div class="article-highlight-box">
          <h3>聴く実験：ソ–ミの呼びかけから全音階へ</h3>
          <p>
            コダーイ法は、12の半音すべてから始めるわけではありません。出発点は、世界中の子どもの歌に現れる最も自然な音程、下行する短3度<strong>ソ–ミ</strong>（英語のコダーイ表記では So–Mi、Lauscherの練習では<strong>ソ–ミ</strong>）——まるで<em>「カッコー！」</em>と遊びで呼び合うような響きです。次に<strong>ラ</strong>が加わり、続いて<strong>ド</strong>と<strong>レ</strong>が入ると、半音のない<strong>ペンタトニック（五音音階）</strong>が完成します。この5つの音が無理なく体に染みこんでから、半音の引力をもつ<strong>ファ</strong>と<strong>ティ</strong>（日本ではシ）が登場します。
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ ソ–ミ（短3度）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ ソ–ラ–ソ–ミ</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ ペンタトニック（ド–レ–ミ–ソ–ラ）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ ファとティを加える（長音階）</button>
          </div>
          <p>
            まず<strong>ソ–ミ</strong>を小さな声でハミングしてみましょう。次に、ペンタトニックがどれほど開けて落ち着いた響きに聞こえるか、そして4つ目の例で<strong>ファ</strong>と<strong>ティ</strong>が加わると、ミとドへ向かう強い引力が一気に生まれるのを聴き取ってみましょう。
          </p>
        </div>

        <h3>響き合う4つの道具</h3>
        <p>
          コダーイは指導法の部品をすべてゼロから発明したわけではありません。ハンガリーの教師や仲間たちとともに、ヨーロッパ各地の実践で確かめられたアイデアを集め、最初のわらべうたから楽譜をすらすら歌う視唱までを一本の道にまとめました。
        </p>

        <h3>1. 移動ド唱法（ド–レ–ミ–ファ–ソ–ラ–ティ）</h3>
        <p>
          ルーツは<em>グイード・ダレッツォ</em>からイギリスの<em>トニック・ソルファ</em>（サラ・グローヴァーとジョン・カーウェン）にさかのぼります。移動ドでは、曲がハ長調でもヘ長調でも変ホ長調でも、長調の主音はいつでも<strong>ド</strong>です。ばらばらの絶対音名ではなく、調の中での音それぞれの<strong>役割</strong>を耳が覚えます。
        </p>
        <div class="article-highlight-box">
          <h4>聴き比べ：調が違っても、階名は同じ</h4>
          <p>
            2つの例はまったく同じ動機<strong>ド–ミ–ソ–ラ–ソ–ミ–ド</strong>を鳴らします——最初はCをドとして、次はFをドとして。音名（文字）ではなく、音度の感覚に注目して聴いてみましょう：
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ ハ長調の動機（ド = C）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ ヘ長調の動機（ド = F）</button>
          </div>
        </div>
        <p>
          <strong>短調はどうなるでしょう？</strong> ハンガリーのコダーイ教育では、平行調の短調は<strong>ラ</strong>から始まります（<em>ラ–ティ–ド–レ–ミ–ファ–ソ</em>。日本の学校では第7音をシと呼びます）。そのため、平行する長調と短調で同じ階名をそのまま使えます。Lauscherでは、英語とドイツ語の階名は標準で<strong>ド基準の短調</strong>（♭3・♭6・♭7を含む<em>Do–Re–Me–Fa–Sol–Le–Te</em>）を使いますが、日本語・韓国語・ハンガリー語では<strong>ラ基準の短調</strong>を採用しています。どちらの道も、同じ機能的な耳を育てます。
        </p>

        <h3>2. カーウェンのハンドサイン</h3>
        <p>
          19世紀にジョン・カーウェンが考案し、コダーイ教育によって世界中に広まったハンドサインは、それぞれの階名に固有の手の形と体の前の高さを結びつけます。音の向かう先を目と体で感じ取れるのが特徴です——<strong>ファ</strong>では親指が下のミを指し、<strong>ティ</strong>では人差し指が上の高いドを指します。
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ド</span>
            <span class="nns-legend-desc">お腹の高さで握りこぶし — 穏やかなよりどころ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">レ</span>
            <span class="nns-legend-desc">平らな手を斜め上へ — 軽い上昇感</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ミ</span>
            <span class="nns-legend-desc">水平な平手 — 温かく落ち着いた響き</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ファ</span>
            <span class="nns-legend-desc">親指を下に向ける — ミへ引かれる感覚</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ソ</span>
            <span class="nns-legend-desc">手のひらを体側へ — 開けて明るい響き</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ラ</span>
            <span class="nns-legend-desc">力を抜いて丸めた手 — やわらかく浮かぶ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ティ</span>
            <span class="nns-legend-desc">人差し指を上に向ける — 高いドへ導く（日本ではシ）</span>
          </div>
        </div>

        <h3>3. リズム言葉（Ta、Ti-ti、Tiri-tiri）</h3>
        <p>
          フランスのエメ・パリスとエミール・シュヴェの方法をもとにしたリズム言葉を使うと、分数の計算をする前にリズムを声に出して感じ取れます。音の長さごとに口の感覚があり、ハンガリーの音楽教室では4分音符を<em>tá</em>、2分音符を伸ばして<em>ta-a</em>と発音し、休符は小さな<em>「シッ」</em>や静かに手を開く動きで感じます（日本のタン・タタ・タカタカに相当します）。
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — 4分音符（1拍）</strong>
              <span>拍のちょうど真上に乗る、落ち着いた一歩。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta（4分音符）</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — 8分音符2つ（1拍に2つ）</strong>
              <span>1拍の中にきびきびと均等に入る2つの音節。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti（8分音符）</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — 16分音符4つ（1拍に4つ）</strong>
              <span>1つの拍を均等に4つに分ける軽快な音節。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri（16分音符）</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>組み合わせパターン：Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>一定の拍に合わせて、リズム言葉を2回声に出して唱えてみましょう。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ パターンを再生</button>
          </div>
        </div>

        <h3>4. 体験が先、記譜はあと</h3>
        <p>
          コダーイの指導法の中核には、次の3つの明確な段階があります：
        </p>
        <ul class="article-steps-list">
          <li><strong>準備（Prepare）：</strong>名前を知るずっと前に、やさしい歌の中で新しい音のしくみを歌い、手拍子し、聴き慣れます。</li>
          <li><strong>意識化（Present）：</strong>耳がその響きをすでに知っている段階で、名前、ハンドサイン、楽譜の記号と結びつけます。</li>
          <li><strong>練習と応用（Practice）：</strong>新しいメロディの中でその型を見分け、読み、歌います——五線譜に入る前の橋渡しとして、<strong>棒記譜法</strong>（リズムの符尾の下に階名の頭文字<code>d r m s l</code>だけを記す方法）がよく使われます。</li>
        </ul>

        <h3>民謡と究極の目的：内なる聴覚</h3>
        <p>
          コダーイは<strong>バルトーク・ベーラ（Béla Bartók）</strong>とともに何千もの民謡を収集しました。何世代にもわたって歌い継がれた素朴なメロディこそ音楽の「母語」であり、合唱、芸術音楽、和声へと自然に進む最良の土台だと考えたのです。伴奏なしの二部合唱の練習は、ピアノに頼らずに澄んだ音程を保つ力も育てます。
        </p>
        <p>
          すべての積み重ねが目指すのは、ただひとつ<strong>内なる聴覚</strong>です。楽譜を見れば頭の中に音楽が鳴り、音楽を聴けば音度やリズムがすぐに浮かび上がる力です。
        </p>

        <h3>Lauscherでコダーイの考え方を活かすには</h3>
        <ul class="article-steps-list">
          <li><strong>階名（ドレミ）と音階の音を歌う：</strong>答えをタップする前に、聴こえた音をまず小声で階名（ドレミ）にして歌い返してみましょう。</li>
          <li><strong>コダーイ音節のリズムの輪：</strong>リファレンスの<strong>リズムと拍子</strong>を開き、<strong>リズムの輪</strong>の表示を<strong>Kodály</strong>に切り替えて、一定の拍に合わせて<em>Ta</em>や<em>Ti-ti</em>など9つの形すべてを声に出してみましょう。</li>
          <li><strong>短いフレーズをひとまとまりで歌う：</strong>メロディやリズムの練習では、小さなまとまりを全体として捉え、入力する前に頭の中で歌ったり手拍子したりしてみましょう。</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">階名と音度のリファレンスへ →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">リズムの輪（コダーイ音節）へ →</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hudební pedagogika &amp; sluchová výchova</span>
        <h2>Hudba patří všem – počínaje tvým vlastním hlasem</h2>
        <p class="article-lead">
          <em>„Hudba patří všem“</em> – toto přesvědčení provázelo celoživotní dílo maďarského skladatele a hudebního pedagoga <strong>Zoltána Kodályho</strong> (1882–1967). Jeho metoda nezačíná nástrojem ani suchými pravidly teorie, ale nástrojem, který má každý už v sobě: <strong>lidským hlasem</strong>. Nejprve zpívat a poslouchat, potom pojmenovat a číst – tak roste <strong>vnitřní sluch</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Poslechový pokus: Od volání So–Mi k celé stupnici</h3>
          <p>
            Kodály nezačíná všemi dvanácti půltóny. Výchozím bodem je nejpřirozenější interval dětských písní po celém světě: klesající malá tercie <strong>So–Mi</strong> (ve cvičeních v Lauscheru nazývaná <strong>Sol–Mi</strong>), jako hravé <em>„ku-ku!“</em>. Pak přibude <strong>La</strong>, potom <strong>Do</strong> a <strong>Re</strong> – a vznikne bezpůltónová <strong>pentatonická stupnice</strong>. Teprve když těchto pět tónů zní zcela přirozeně, vstupují do hry <strong>Fa</strong> a <strong>Ti</strong> se svým půltónovým pnutím.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (malá tercie)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonika (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ S Fa &amp; Ti (durová stupnice)</button>
          </div>
          <p>
            Nejprve si tiše zazpívej nebo zabroukej <strong>So–Mi</strong>. Potom poslouchej, jak otevřeně a klidně pentatonická stupnice působí – a jak <strong>Fa</strong> a <strong>Ti</strong> ve čtvrté ukázce najednou vnášejí silný tah směrem k Mi a Do.
          </p>
        </div>

        <h3>Čtyři nástroje, které se navzájem posilují</h3>
        <p>
          Kodály nevymyslel každou část své metody z ničeho. Spolu s maďarskými učiteli a kolegy shromáždil osvědčené postupy z celé Evropy a spojil je v ucelenou cestu od prvních písniček k jistému zpěvu z listu.
        </p>

        <h3>1. Relativní solmizace (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Myšlenka sahá od <em>Guida z Arezza</em> k anglické metodě <em>Tonic Sol-fa</em> (Sarah Gloverová a John Curwen): v relativní solmizaci je <strong>Do</strong> vždy základním tónem durové tóniny – ať je skladba v C dur, F dur nebo Es dur. Ucho se tak učí vnímat <strong>roli</strong> každého tónu v tónině místo izolovaných písmenných názvů.
        </p>
        <div class="article-highlight-box">
          <h4>Poslechové srovnání: Jiná tónina, stejné slabiky</h4>
          <p>
            Obě ukázky hrají přesně tentýž motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – nejprve s C jako Do, potom s F jako Do. Zaměř se na charakter jednotlivých stupňů stupnice spíš než na názvy not:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv v tónině C dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv v tónině F dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>A jak je to s moll?</strong> V maďarské kodályovské výuce začíná paralelní moll na slabice <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), takže slabiky zůstávají mezi paralelní dur a moll stejné. V Lauscheru používá solmizace v češtině, němčině a angličtině jako výchozí <strong>moll vycházející z Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> s ♭3, ♭6, ♭7), zatímco maďarština, japonština a korejština používají <strong>moll vycházející z La</strong>. Obě cesty cvičí týž funkční sluch.
        </p>

        <h3>2. Curwenovy ruční znaky</h3>
        <p>
          Ruční znaky, které v 19. století vytvořil John Curwen a Kodályho výuka je proslavila po celém světě, přiřazují každé slabice vlastní tvar ruky v odpovídající výšce před tělem. Melodické napětí tak doslova vidíš a cítíš: u <strong>Fa</strong> směřuje palec dolů k Mi, zatímco u <strong>Ti</strong> míří ukazováček vzhůru k vysokému Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Zavřená pěst ve výšce pasu – klidná kotva</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Plochá ruka šikmo vzhůru – lehký vzlet</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vodorovná plochá ruka – vřelá a vyrovnaná</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Palec ukazuje dolů – zřetelný tah k Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Dlaň obrácená k tělu – otevřená a jasná</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Měkce klenutá ruka – jemná a vznášivá</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Ukazováček směřuje vzhůru – vede k vysokému Do</span>
          </div>
        </div>

        <h3>3. Rytmické slabiky (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Rytmické slabiky, převzaté z francouzského systému Aimého Parise a Émila Chevého, umožňují vyslovovat rytmy nahlas dřív, než začneš počítat zlomky. Každá délka má v ústech svůj vlastní pocit – v maďarských třídách se čtvrťová nota říká <em>tá</em>, půlová se protáhne (<em>ta-a</em>) a pomlka se prožije tichým <em>š</em> nebo rozevřením dlaní.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Čtvrťová nota (1 doba)</strong>
              <span>Jeden klidný, rovnoměrný krok přesně na puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (čtvrťová)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Dvě osminové noty (2 na dobu)</strong>
              <span>Dvě svižné, stejnoměrné slabiky v rámci jedné doby.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (osminové)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Čtyři šestnáctinové noty (4 na dobu)</strong>
              <span>Čtyři rychlé, rovnoměrné slabiky na jeden základní puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (šestnáctinové)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Spojený vzor: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Říkej slabiky nahlas dvakrát do stálého pulsu.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Přehrát vzor</button>
          </div>
        </div>

        <h3>4. Nejprve prožitek, potom notový zápis</h3>
        <p>
          Jádro Kodályho pedagogiky stojí na jasném tříkrokovém postupu:
        </p>
        <ul class="article-steps-list">
          <li><strong>Příprava:</strong> Nový hudební prvek zpíváš, tleskáš a slyšíš v jednoduchých písních dávno předtím, než ho pojmenuješ.</li>
          <li><strong>Uvědomění:</strong> Jakmile tvé ucho zvuk už bezpečně zná, dostane své jméno, ruční znak a psanou značku.</li>
          <li><strong>Procvičování:</strong> Vzor poznáváš, čteš a zpíváš v nových melodiích – často nejprve ve zkrácené <strong>tyčinkové notaci</strong> (nožičky not pro rytmus a pod nimi jen počáteční písmena slabik <code>d r m s l</code>) jako mostu k plné pětilinkové notové osnově.</li>
        </ul>

        <h3>Lidové písně a cíl: vnitřní sluch</h3>
        <p>
          Společně s <strong>Bélou Bartókem</strong> nasbíral Kodály tisíce lidových písní. Věřil, že prosté melodie formované po generace tvoří hudební „mateřštinu“ – nejpřirozenější základ pro sborový zpěv, umělou hudbu a vícehlas. Jeho dvojhlasá pěvecká cvičení bez doprovodu navíc cvičí čistou, soustředěnou intonaci bez opory o klavír.
        </p>
        <p>
          Každý krok slouží jedinému cíli: <strong>vnitřnímu sluchu</strong>. Podíváš se na zapsanou frázi a slyšíš ji v duchu – a když slyšíš hudbu, její stupně a rytmy před tebou okamžitě dostávají jasný tvar.
        </p>

        <h3>Jak využít Kodályho přístup v Lauscheru</h3>
        <ul class="article-steps-list">
          <li><strong>Solmizace a Zpívání stupňů:</strong> Hledaný tón si nejprve tiše zabroukej na jeho slabiku, než klepneš na odpověď.</li>
          <li><strong>Rytmické kolo s Kodályho slabikami:</strong> Otevři <strong>Rytmus a takty</strong>, přepni <strong>Rytmické kolo</strong> na <strong>Kodály</strong> a odříkávej <em>Ta</em>, <em>Ti-ti</em> i všech devět figur do stejného pulsu.</li>
          <li><strong>Zpívej krátké fráze vcelku:</strong> V melodických a rytmických cvičeních vnímej krátký obrat jako celek – nejprve si ho v duchu zazpívej nebo vytleskej, pak teprve zadávej noty.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Otevřít přehled Solmizace →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Přejít na Rytmické kolo (Kodályho slabiky) →</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">음악 교육과 시창·청음</span>
        <h2>음악은 모두의 것 — 내 목소리에서 시작해요</h2>
        <p class="article-lead">
          <em>“음악은 모두의 것이다.”</em> 헝가리의 작곡가이자 음악 교육자인 <strong>졸탄 코다이 (Zoltán Kodály)</strong>(1882~1967)의 평생 신념을 한 줄로 줄이면 이 말이에요. 코다이 교수법은 악기나 딱딱한 이론 규칙이 아니라, 누구나 이미 지니고 있는 악기인 <strong>사람의 목소리</strong>에서 출발해요. 먼저 노래하고 들은 뒤, 이름을 붙이고 읽어요. 이렇게 <strong>내청(머릿속으로 듣는 힘)</strong>이 자라나요.
        </p>

        <div class="article-highlight-box">
          <h3>듣기 실험: ‘소–미’ 부름에서 온음계까지</h3>
          <p>
            코다이는 열두 반음을 한꺼번에 시작하지 않아요. 출발점은 전 세계 어린이 노래에서 가장 자연스러운 음정, 내려가는 단3도 <strong>소–미</strong>(코다이 표기로는 So–Mi, Lauscher 연습에서는 <strong>솔–미</strong>라고도 해요)예요. 마치 장난스럽게 <em>“뻐꾹!”</em> 하고 부르는 소리 같아요. 그다음 <strong>라</strong>가 들어오고, 이어서 <strong>도</strong>와 <strong>레</strong>가 더해져 반음이 없는 <strong>5음 음계(펜타토닉)</strong>가 완성돼요. 이 다섯 음이 편하게 자리 잡은 뒤에야 반음의 이끌림을 지닌 <strong>파</strong>와 <strong>티</strong>(한국에서는 시)가 들어와요.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ 소–미 (단3도)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ 소–라–소–미</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ 5음 음계 (도–레–미–소–라)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ 파와 티 넣기 (장음계)</button>
          </div>
          <p>
            먼저 <strong>소–미</strong>를 작게 흥얼거려 보세요. 그다음 5음 음계가 얼마나 트이고 편안하게 들리는지, 그리고 네 번째 예에서 <strong>파</strong>와 <strong>티</strong>가 미와 도를 향해 끌어당기는 긴장을 어떻게 단숨에 만들어 내는지 들어 보세요.
          </p>
        </div>

        <h3>서로 맞물려 돌아가는 네 가지 도구</h3>
        <p>
          코다이는 교수법의 모든 조각을 혼자 처음부터 만들지 않았어요. 헝가리의 교사들과 동료들과 함께 유럽 곳곳에서 검증된 아이디어를 모아, 첫 노래부터 막힘없는 시창까지 이어지는 하나의 체계로 엮어 냈어요.
        </p>

        <h3>1. 이동도법 계이름 (도–레–미–파–소–라–티)</h3>
        <p>
          뿌리는 <em>귀도 다레초</em>와 영국의 <em>토닉 솔파</em>(세라 글로버, 존 커웬)까지 거슬러 올라가요. 이동도법에서는 곡이 다장조이든, 바장조이든, 내림마장조이든 상관없이 장조의 으뜸음은 언제나 <strong>도</strong>예요. 귀는 낱낱의 고정된 음이름이 아니라 조 안에서 각 음이 맡은 <strong>역할</strong>을 익혀요.
        </p>
        <div class="article-highlight-box">
          <h4>비교해서 듣기: 조는 달라도 계이름은 같아요</h4>
          <p>
            두 예는 똑같은 짧은 가락 <strong>도–미–소–라–소–미–도</strong>를 들려줘요. 한 번은 C를 도로, 다음엔 F를 도로 삼아 연주해요. 음이름 글자보다 음도가 주는 느낌에 귀를 기울여 보세요:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ 다장조 모티브 (도 = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ 바장조 모티브 (도 = F)</button>
          </div>
        </div>
        <p>
          <strong>단조는 어떻게 될까요?</strong> 헝가리 코다이 교육에서는 나란한단조가 <strong>라</strong>에서 시작해요(<em>라–티–도–레–미–파–소</em>, 한국 학교에서는 제7음을 ‘시’라고 불러요). 그래서 나란한 장조와 단조가 같은 계이름을 그대로 써요. Lauscher에서 영어와 독일어 계이름은 기본으로 <strong>도 기준 단조</strong>(♭3, ♭6, ♭7이 들어간 <em>Do–Re–Me–Fa–Sol–Le–Te</em>)를 쓰지만, 한국어·일본어·헝가리어에서는 <strong>라 기준 단조</strong>를 써요. 두 길 모두 같은 기능적 듣기 능력을 길러 줘요.
        </p>

        <h3>2. 커웬 손기호</h3>
        <p>
          19세기에 존 커웬이 고안하고 코다이 교육을 통해 세계에 널리 알려진 손기호는 각 계이름에 맞는 손 모양과 몸 앞의 높이를 짝지어 줘요. 음의 긴장과 방향을 눈과 몸으로 직접 느낄 수 있어요. <strong>파</strong>에서는 엄지가 아래쪽 미를 가리키고, <strong>티</strong>에서는 검지가 위쪽 높은 도를 가리켜요.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">도</span>
            <span class="nns-legend-desc">허리 높이에서 쥔 주먹 — 고요한 닻</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">레</span>
            <span class="nns-legend-desc">위쪽으로 비스듬히 편 손 — 가벼운 오름</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">미</span>
            <span class="nns-legend-desc">수평으로 편 손 — 따뜻하고 안정된 느낌</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">파</span>
            <span class="nns-legend-desc">엄지가 아래를 가리킴 — 미로 끌리는 힘</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">소</span>
            <span class="nns-legend-desc">손바닥이 몸 쪽을 향함 — 트이고 환함</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">라</span>
            <span class="nns-legend-desc">힘을 빼고 둥글게 구부린 손 — 부드럽고 떠 있는 듯함</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">티</span>
            <span class="nns-legend-desc">검지가 위를 가리킴 — 높은 도로 이끌림 (한국에서는 ‘시’)</span>
          </div>
        </div>

        <h3>3. 리듬 음절 (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          프랑스의 에메 파리스와 에밀 슈베의 체계를 바탕으로 한 리듬 음절 덕분에, 분수 계산을 하기 전에 리듬을 입으로 말하며 익힐 수 있어요. 길이마다 고유한 입의 감각이 있어서, 헝가리 교실에서는 4분음표를 <em>tá</em>라고 읽고, 2분음표는 길게 늘이며(<em>ta-a</em>), 쉼표는 조용한 <em>‘쉬’</em>나 손을 펴는 동작으로 느껴요(우리말 리듬 말 ‘타, 티티, 티카티카’와 같은 원리예요).
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — 4분음표 (1박)</strong>
              <span>박 위에 고르게 내딛는 차분한 한 걸음이에요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (4분음표)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — 8분음표 둘 (한 박에 2개)</strong>
              <span>한 박 안에 가볍고 고르게 들어가는 두 음절이에요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (8분음표)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — 16분음표 넷 (한 박에 4개)</strong>
              <span>한 박을 고르게 넷으로 나누는 재빠른 음절이에요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (16분음표)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>모음 패턴: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>일정한 박에 맞춰 음절을 두 번 소리 내어 말해 보세요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ 패턴 재생</button>
          </div>
        </div>

        <h3>4. 경험이 먼저, 악보는 나중</h3>
        <p>
          코다이 교육의 핵심은 뚜렷한 세 단계로 이어져요:
        </p>
        <ul class="article-steps-list">
          <li><strong>준비하기:</strong> 이름을 배우기 한참 전부터 쉬운 노래 속에서 새로운 음악 요소를 부르고, 손뼉 치고, 들어요.</li>
          <li><strong>인식하기:</strong> 귀가 이미 그 소리를 익숙하게 알아들을 때 비로소 이름, 손기호, 기호를 만나요.</li>
          <li><strong>익히고 옮기기:</strong> 새로운 멜로디에서 같은 패턴을 찾아내고, 읽고, 직접 불러요. 오선보로 가기 전 징검다리로 <strong>막대 기보법</strong>(리듬 기둥 아래에 계이름 첫 글자 <code>d r m s l</code>만 적는 방식)을 자주 써요.</li>
        </ul>

        <h3>민요와 최종 목표: 내청</h3>
        <p>
          코다이는 <strong>벨라 바르톡 (Béla Bartók)</strong>과 함께 수천 곡의 민요를 채집했어요. 세대를 거쳐 다듬어진 소박한 멜로디야말로 음악의 ‘모국어’이며, 합창과 예술 음악, 화성으로 자연스럽게 자라나는 가장 탄탄한 뿌리라고 믿었기 때문이에요. 반주 없이 부르는 2부 합창 연습도 피아노에 기대지 않고 맑고 정확한 음정을 세우는 힘을 길러 줘요.
        </p>
        <p>
          이 모든 과정은 단 하나의 목표, <strong>내청</strong>을 향해요. 악보를 보면 머릿속에서 소리가 울리고, 음악을 들으면 음도와 리듬이 곧장 눈앞에 그려지는 힘이에요.
        </p>

        <h3>Lauscher에서 코다이 방식을 바로 쓰는 방법</h3>
        <ul class="article-steps-list">
          <li><strong>계이름과 음도 맞혀 부르기:</strong> 답을 누르기 전에 들린 음을 먼저 낮은 목소리로 계이름에 맞춰 흥얼거려 보세요.</li>
          <li><strong>코다이 음절로 쓰는 리듬 바퀴:</strong> 참고 자료의 <strong>리듬과 박자</strong>를 열고 <strong>리듬 바퀴</strong>를 <strong>Kodály</strong>로 바꾼 뒤, 일정한 박에 맞춰 <em>Ta</em>, <em>Ti-ti</em> 등 아홉 가지 모양을 모두 말해 보세요.</li>
          <li><strong>짧은 악구를 통째로 부르기:</strong> 멜로디와 리듬 연습에서는 작은 가락 한 덩어리를 전체로 받아들이세요. 음을 입력하기 전에 먼저 속으로 부르거나 손뼉 쳐 보세요.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">계이름 참고 자료로 가기 →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">리듬 바퀴 (코다이 음절)로 가기 →</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Zenepedagógia és hallásfejlesztés</span>
        <h2>A zene mindenkié – a saját énekhangodtól indulva</h2>
        <p class="article-lead">
          <em>„A zene mindenkié”</em> – ez a hitvallás vezette <strong>Kodály Zoltán</strong> (1882–1967) magyar zeneszerzőt és zenepedagógust. Módszere nem hangszerrel és nem száraz elméleti szabályokkal kezd, hanem azzal a hangszerrel, amelyet mindenki magában hordoz: az <strong>emberi énekhanggal</strong>. Előbb énekelj és hallgass, csak azután nevezd meg és olvasd a hangokat – így fejlődik ki a <strong>belső hallás</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Halláskísérlet: A Szó–Mi hívástól a teljes hangsorig</h3>
          <p>
            Kodály nem mind a tizenkét félhanggal indít. A kiindulópont a világ gyermekdalaiban legtermészetesebb hangköz: a lefelé lépő kis terc, a <strong>Szó–Mi</strong> (a nemzetközi angolszász anyagokban gyakran <strong>Sol–Mi</strong>) – mint a játékos <em>„kakukk!”</em> kiáltás. Ezután csatlakozik a <strong>Lá</strong>, majd a <strong>Dó</strong> és a <strong>Ré</strong>: máris kész a félhang nélküli <strong>pentaton hangsor</strong>. Csak akkor lép be a <strong>Fá</strong> és a <strong>Ti</strong> a maga félhangos vonzásával, ha ez az öt hang már biztosan él a füledben.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ Szó–Mi (kis terc)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ Szó–Lá–Szó–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentaton (Dó–Ré–Mi–Szó–Lá)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Fá és Ti hanggal (dúr skála)</button>
          </div>
          <p>
            Először halkan dúdold vissza a <strong>Szó–Mi</strong> hangközt. Utána figyeld meg, milyen nyitottnak és nyugodtnak hat a pentaton sor – és hogyan hoz a negyedik példában a <strong>Fá</strong> és a <strong>Ti</strong> hirtelen erős feszültséget a mi és a dó felé.
          </p>
        </div>

        <h3>Négy eszköz, amelyek egymásra épülnek</h3>
        <p>
          Kodály nem a semmiből találta ki módszere minden elemét. Magyar zenetanárokkal és munkatársakkal közösen összegyűjtötte Európa bevált pedagógiai megoldásait, és egyetlen összefüggő úttá fűzte őket az első daloktól a biztos lapról éneklésig.
        </p>

        <h3>1. Relatív szolmizáció (Dó–Ré–Mi–Fá–Szó–Lá–Ti)</h3>
        <p>
          Az alapgondolat <em>Arezzói Guidótól</em> és az angol <em>Tonic Sol-fa</em> rendszertől (Sarah Glover és John Curwen) ered: a relatív szolmizációban a <strong>Dó</strong> mindig a dúr hangnem alaphangja – mindegy, hogy a dallam C-dúrban, F-dúrban vagy Esz-dúrban szól. A füled elszigetelt hangnevek helyett minden fok <strong>szerepét</strong> tanulja meg a hangnemben.
        </p>
        <div class="article-highlight-box">
          <h4>Hallás-összehasonlítás: Más hangnem, ugyanazok a szótagok</h4>
          <p>
            Mindkét példa pontosan ugyanazt a <strong>Dó–Mi–Szó–Lá–Szó–Mi–Dó</strong> motívumot játssza – először C-vel mint dóval, majd F-fel mint dóval. Figyelj a fokok karakterére, ne a betűnevekre:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motívum C-dúrban (Dó = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motívum F-dúrban (Dó = F)</button>
          </div>
        </div>
        <p>
          <strong>És mi a helyzet a mollal?</strong> A magyar Kodály-hagyományban – ahogy a hazai zeneiskolai oktatásban is – a párhuzamos moll a <strong>Lá</strong> hangról indul (<em>Lá–Ti–Dó–Ré–Mi–Fá–Szó</em>), így a szótagok ugyanazok maradnak a párhuzamos dúrban és mollban. Míg az angol és a német beállítás alapértelmezése a <strong>Do-alapú moll</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em>, ♭3, ♭6 és ♭7 fokokkal), addig a Lauscher magyar felülete – a japánnal és a koreaival együtt – ezt a hazai <strong>lá-alapú mollt</strong> használja. Mindkét út ugyanazt a funkcionális hallást fejleszti.
        </p>

        <h3>2. Curwen-féle kézjelek</h3>
        <p>
          John Curwen dolgozta ki a 19. században, majd a Kodály-oktatás tette világszerte ismertté: a kézjelek minden szolmizációs szótagot saját kézformához kötnek a test előtti, megfelelő magasságban. Szinte látod és érzed a dallam irányát: a <strong>Fá</strong> hüvelykujja lefelé mutat a mi felé, míg a <strong>Ti</strong> mutatóujja felfelé tör a felső dó irányába.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Dó</span>
            <span class="nns-legend-desc">Zárt ököl derékmagasságban – nyugodt támpont</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ré</span>
            <span class="nns-legend-desc">Lapos kéz rézsút felfelé – könnyed emelkedés</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vízszintes, lapos kéz – meleg és kiegyensúlyozott</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fá</span>
            <span class="nns-legend-desc">Lefelé mutató hüvelykujj – határozott vonzás a mi felé</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Szó</span>
            <span class="nns-legend-desc">Test felé forduló tenyér – nyitott és ragyogó</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Lá</span>
            <span class="nns-legend-desc">Lágyan domborított kéz – szelíd és lebegő</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Felfelé mutató mutatóujj – a felső dó felé vezet</span>
          </div>
        </div>

        <h3>3. Ritmusnevek (tá, ti-ti, tiri-tiri)</h3>
        <p>
          Aimé Paris és Émile Chevé francia rendszeréből átültetve a ritmusnevek lehetővé teszik, hogy a ritmusokat hangosan kimondd, mielőtt törtszámokkal számolnál. Minden hangértéknek saját szájérzete van: a magyar órákon a negyed <em>tá</em>, a fél hang nyújtva szól (<em>tá-á</em>), a szünetet pedig halk <em>szün</em> szótaggal vagy a kezek néma szétnyitásával érezzük meg.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Tá — Negyed (1 ütés)</strong>
              <span>Egy egyenletes, nyugodt lépés pontosan a lüktetésre.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Tá (negyed)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Két nyolcad (2 egy ütésre)</strong>
              <span>Két fürge, egyforma szótag egyetlen ütésen belül.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (nyolcadok)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Négy tizenhatod (4 egy ütésre)</strong>
              <span>Négy gyors, egyenletes szótag egyetlen alapütésre.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (tizenhatodok)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Összetett minta: Tá · Ti-ti · Tiri-tiri · Tá</strong>
              <span>Mondd ki hangosan kétszer a szótagokat a folyamatos lüktetés fölött.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Minta lejátszása</button>
          </div>
        </div>

        <h3>4. Előbb átélni, aztán kottázni</h3>
        <p>
          A Kodály-pedagógia szívében egy háromlépcsős folyamat áll:
        </p>
        <ul class="article-steps-list">
          <li><strong>Előkészítés:</strong> Egyszerű dalokon keresztül énekelsz, tapsolsz és hallasz egy új zenei elemet, jóval azelőtt, hogy nevet adnál neki.</li>
          <li><strong>Tudatosítás:</strong> Amikor a füled már biztosan felismeri a hangzást, megkapja a nevét, a kézjelét és az írott jelét.</li>
          <li><strong>Gyakorlás:</strong> Új dallamokban is felismered, olvasod és elénekled a fordulatot – az ötvonalas kottasor előtti hídként gyakran először <strong>ritmus- és betűkottával</strong> (kottaszárak, alattuk csak a szolmizációs kezdőbetűkkel: <code>d r m s l</code>).</li>
        </ul>

        <h3>Népdalok és a cél: a belső hallás</h3>
        <p>
          <strong>Bartók Bélával</strong> közösen Kodály több ezer népdalt gyűjtött össze. Meggyőződése volt, hogy a nemzedékeken át csiszolódott egyszerű dallamok alkotják a zenei „anyanyelvet” – a legtermészetesebb alapot a kórusénekléshez, a műzenéhez és a harmóniák világához. Kíséret nélküli kétszólamú énekgyakorlatai zongoratámasz nélkül is tiszta, figyelmes intonációra nevelnek.
        </p>
        <p>
          Minden lépés egyetlen célt szolgál: a <strong>belső hallást</strong>. Ránézel egy leírt frázisra, és a fejedben hallod – amikor pedig zenét hallgatsz, a fokai és ritmusai azonnal alakot öltenek benned.
        </p>

        <h3>Így használhatod a Kodály-módszert a Lauscherben</h3>
        <ul class="article-steps-list">
          <li><strong>Szolmizáció és Fokok eltalálása:</strong> Mielőtt rákoppintanál a válaszra, dúdold el halkan a hangot a saját szolmizációs szótagjával.</li>
          <li><strong>Ritmuskerék Kodály-szótagokkal:</strong> Nyisd meg a <strong>Ritmus és ütem</strong> segédanyagot, váltsd át a <strong>Ritmuskereket</strong> <strong>Kodály</strong> módra, és mondd végig a <em>tá</em>, <em>ti-ti</em> és a többi kilenc figura szótagját az egyenletes lüktetésre.</li>
          <li><strong>Énekelj rövid frázisokat egyben:</strong> A dallam- és ritmusfeladatokban egyben fogd át a kis zenei fordulatot – énekeld vagy tapsold el magadban, mielőtt beírod a hangjegyeket.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Tovább a Szolmizáció és fokok segédlethez →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Tovább a Ritmuskerékhez (Kodály-szótagok) →</button>
        </div>
      </div>
    `
  }))
});
