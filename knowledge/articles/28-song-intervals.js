// Lauscher • Wissen – articles/28-song-intervals
"use strict";

registerArticle({
  id: "art-song-intervals",
  icon: articleIcon("cat-intervals"),
  badgeClass: "badge-sage",
  title: text({
    de: "Warum erkenne ich Intervalle in Songs nicht wieder?",
    en: "Why can’t I recognize intervals in songs?"
  }),
  subtitle: text({
    de: "Finde eine große Terz in einer Melodie und sing den fehlenden Ton.",
    en: "Find a major third in a melody and sing the missing note."
  }),
  tag: text({
    de: "Intervalle im Song",
    en: "Intervals in songs"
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
        <p>Ein Liedanfang kann dir helfen, eine Terz zu benennen. Aber vielleicht erkennst du den Sprung nur, wenn der Rhythmus und die nächsten Töne auch zum Lied passen. Sing deshalb nur die ersten beiden Töne deiner Eselsbrücke. Halt nach dem zweiten an. Sing das Paar erst schnell, dann langsam und schließlich von einem anderen Ausgangston aus.</p>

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
        <p>The start of a familiar song can help you name a third. But you might only recognize the leap when the rhythm and the notes that follow also match the song. Try singing just the first two notes. Stop after the second one. Sing the pair quickly, then slowly, then from a different starting note.</p>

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
    `
  }))
});
