// Lauscher • Wissen – articles/34-kodaly-method
"use strict";

registerArticle({
  id: "art-kodaly-method",
  icon: articleIcon("cat-degrees"),
  badgeClass: "badge-lilac",
  title: text({
    de: "Die Kodály-Methode",
    en: "The Kodály Method"
  }),
  subtitle: text({
    de: "Mit Stimme, Silben und Handzeichen zum inneren Hören",
    en: "Building inner hearing with singing, syllables, and hand signs"
  }),
  tag: text({
    de: "Methode",
    en: "Method"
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
    `
  }))
});
