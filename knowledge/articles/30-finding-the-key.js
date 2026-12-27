// Lauscher • Wissen – articles/30-finding-the-key
"use strict";

registerArticle({
  id: "art-finding-key",
  icon: articleIcon("cat-degrees"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Wie hört man die Tonart heraus?",
    "en": "How do you find the key by ear?"
  }),
  subtitle: text({
    "de": "Den Grundton summen und Dur von Moll unterscheiden",
    "en": "Hum the home note and tell major from minor"
  }),
  tag: text({
    "de": "Tonart hören",
    "en": "Finding the key"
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
      </div>`
  }))
});
