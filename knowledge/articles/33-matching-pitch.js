// Lauscher • Wissen – articles/33-matching-pitch
"use strict";

registerArticle({
  id: "art-matching-pitch",
  icon: articleIcon("type-mic"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum höre ich den Ton, treffe ihn aber beim Singen nicht?",
    "en": "Why can I hear the note but miss it when I sing?"
  }),
  subtitle: text({
    "de": "Einen Ton im Kopf behalten und nachsummen, ganz ohne Mikrofon",
    "en": "Hold a note in your mind and hum it back without a microphone"
  }),
  tag: text({
    "de": "Töne treffen",
    "en": "Matching pitch"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Hörst du den Ton noch, wenn es still ist?</h2>
        <p class="article-lead">Such dir einen Ton aus, den du bequem summen kannst. Lass ihn ausklingen. Spiel ihn in Gedanken noch einmal ab und summ ihn erst dann auf „mmm“. Für diesen Versuch brauchst du kein Mikrofon.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Tiefer Ton</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Mittlerer Ton</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Hoher Ton</button>
        </div>
        <p>Summ weiter und tipp noch einmal auf denselben Knopf. Liegt deine Stimme über dem Ton, darunter oder genau darauf? Wenn du unsicher bist, gleite beim Summen ein kleines Stück nach oben. Wird der Abstand größer, versuch es nach unten.</p>

        <div class="article-highlight-box">
          <h3>Ist der zweite Ton höher oder tiefer?</h3>
          <p>Hör erst nur zu und entscheide bei jedem Tonpaar, ob es aufwärts oder abwärts geht. Spiel dann jedes Paar noch einmal und summ jeweils nur den zweiten Ton nach.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpaar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpaar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Wohin führen die beiden Tonpaare?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Bei <strong>A</strong> geht es aufwärts, bei <strong>B</strong> abwärts. Beide landen auf demselben Ton. Summ den zweiten Ton von A weiter, während du B abspielst. Der erste Ton von B liegt über deiner Stimme. Hast du die Höhe gehalten, trifft der zweite genau deinen Summton.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Zielton zum Vergleich</button>
            </div>
          </details>
        </div>

        <h3>Warum klappt das Hören schon vor dem Singen?</h3>
        <p>Für „höher“ reicht es, zwei Töne zu <strong>vergleichen</strong>. Zum Nachsingen musst du dir die Tonhöhe auch in der Stille <strong>vorstellen</strong>. Und deine Stimme muss beim ersten „mmm“ gleich auf dieser Höhe <strong>einsetzen</strong>. Du kannst also sofort hören, dass du zu tief angefangen hast, und trotzdem einen Moment brauchen, bis du den Ton triffst.</p>
        <p>Probier es noch einmal. Summ diesmal schon mit, während dein Ton klingt. Hör kurz auf und setz in der Stille neu ein. Gelingt das, lass vor dem nächsten Einsatz einen Atemzug mehr Zeit.</p>

        <h3>Knapp daneben oder eine Oktave höher?</h3>
        <p>Beide Beispiele beginnen mit dem tiefen Ton von oben. Wie weit müsstest du deine Stimme jeweils nach oben bewegen?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Kleiner Abstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Eine Oktave</button>
        </div>
        <p>Im ersten Beispiel liegt der zweite Ton weniger als einen Halbton höher. Da reicht eine kleine Korrektur. Im zweiten hörst du zweimal ein <strong>D</strong>. Beim hohen D schwingt der Ton doppelt so schnell. Die beiden passen so gut zusammen, dass du beim Mitsingen leicht eine ganze Oktave höher landen kannst, ohne es gleich zu merken.</p>
        <p>Wenn dir das tiefe D zu tief ist, nimm das hohe D als Zielton. Jetzt kannst du in deiner Lage hören, ob du noch ein kleines Stück höher oder tiefer musst.</p>

        <h3>Dein Einsatz im Refrain</h3>
        <p>Spiel den Anfang eines vertrauten Refrains und halt gleich nach dem ersten Ton an. Spul ein paar Sekunden zurück. Summ den Ton leise vor, noch bevor die Stimme einsetzt. Wo landest du, wenn du es danach gleich mit dem ersten Wort versuchst?</p>
        <p>Wenn du eine Rückmeldung über das Mikrofon möchtest, probier <strong>Stufen treffen</strong> aus.</p>
      </div>`,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Can you still hear the note when it goes quiet?</h2>
        <p class="article-lead">Pick a note you can hum comfortably. Let it fade away. Play it again in your head, then hum it on “mmm.” You won’t need a microphone for this experiment.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Low note</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Middle note</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ High note</button>
        </div>
        <p>Keep humming and tap the same button again. Is your voice above the note, below it, or right on it? If you’re unsure, slide up a little as you hum. If the gap gets wider, try sliding down.</p>

        <div class="article-highlight-box">
          <h3>Is the second note higher or lower?</h3>
          <p>Listen to both pairs and decide which way each one goes. Just listen for now. Then play each pair again and hum back only the second note.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Note pair A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Note pair B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Where do the two pairs end up?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Pair <strong>A</strong> goes up and pair <strong>B</strong> goes down. Both land on the same note. Keep humming the second note of A while you play B. The first note will sound above your voice. If you’ve held the pitch, the second will match it.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Check the target note</button>
            </div>
          </details>
        </div>

        <h3>Why can you hear it before you can sing it?</h3>
        <p>To say “higher,” all you have to do is <strong>compare</strong> two notes. To sing one back, you also need to <strong>imagine</strong> the pitch in the silence. Then your voice has to <strong>start</strong> right on that pitch from the very first “mmm.” You can hear right away that you started too low and still need a moment to find the note.</p>
        <p>Try again. This time, hum along while your note is still playing. Stop humming for a moment and come back in during the silence. Once that feels easy, wait an extra breath before you start.</p>

        <h3>A little sharp or a whole octave up?</h3>
        <p>Both examples start on the low note from earlier. How far would you have to move your voice up in each one?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Small difference</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ One octave</button>
        </div>
        <p>In the first example, the second note is less than a semitone higher. A small adjustment will do. In the second, both notes are <strong>D</strong>. The higher D vibrates twice as fast. The two notes blend so well that you might sing along a whole octave higher without noticing at first.</p>
        <p>If the low D feels too low, pick the high D as your target. Now you can listen for small adjustments up or down in a range that feels comfortable.</p>

        <h3>Coming in on the chorus</h3>
        <p>Play the start of a familiar chorus and pause just after the first note. Go back a few seconds. Hum the note softly before the singer comes in. Where do you land when you try it again, this time singing the first word straight away?</p>
        <p>If you’d like feedback through your microphone, try <strong>Sing Degrees</strong>.</p>
      </div>`
  }))
});
