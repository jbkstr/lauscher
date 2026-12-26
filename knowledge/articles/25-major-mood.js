// Lauscher • Wissen – articles/25-major-mood
"use strict";

registerArticle({
  id: "art-major-mood",
  icon: articleIcon("cat-chords"),
  badgeClass: "badge-lilac",
  title: text({
    de: "Warum klingt Dur manchmal traurig?",
    en: "Why can a major key sound sad?"
  }),
  subtitle: text({
    de: "Vier Akkorde, drei Fassungen. Was machen Tempo und Melodie mit der Stimmung?",
    en: "Four chords, three versions. How do tempo and melody change the mood?"
  }),
  tag: text({
    de: "Dur & Gefühl",
    en: "Major keys & mood"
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
    `
  }))
});
