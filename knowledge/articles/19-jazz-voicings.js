// Lauscher • Wissen – Jazz-Voicings
"use strict";

registerArticle({
  id: "art-jazz-voicings",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 19h18M3 12h18M3 5h18"/><circle cx="7" cy="19" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="17" cy="5" r="2" fill="currentColor"/></svg>',
  badgeClass: "badge-peach",
  title: text({de: "Jazz-Voicings hören", en: "Hearing jazz voicings"}),
  subtitle: text({de: "Wie Terz und Septime den Klang prägen und wann die Quinte entscheidet", en: "How the third and seventh shape the sound and when the fifth matters"}),
  tag: text({de: "Jazzharmonik", en: "Jazz harmony"}),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <h2>Ein Akkord, zwei Lagen</h2>
        <p class="article-lead">Ein Voicing ist die Verteilung der Akkordtöne auf die Stimmen. Höre zweimal C7. Der Grundton C bleibt im Bass. Welcher Ton wandert nach oben?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 eng</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 weit</button>
          <p>Die Terz E springt eine Oktave nach oben. Jetzt liegt die kleine Septime unter der Terz. Sie heißt in deutscher Schreibweise B, international B♭.</p>
        </div>
        <h3>Was du weglassen kannst</h3>
        <p>Beide Beispiele kommen ohne die Quinte G aus. Über dem C hörst du schon an der großen Terz und der kleinen Septime, dass es C7 ist. Hebst du die Septime um einen Halbton an, entsteht Cmaj7. Mit der großen None D wird daraus Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 ohne Quinte</button>
        <h3>Wann ein Halbton entscheidet</h3>
        <p>Bei den nächsten beiden Klängen bleiben Grundton, kleine Terz und kleine Septime gleich. Verfolge die Quinte G zwischen den anderen Tönen. Im zweiten Beispiel sinkt sie um einen Halbton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Erst die verminderte Quinte macht den halbverminderten Akkord hörbar.</p>
        </div>
        <p>Übe maj9, 7♭9 und 7♯9 auch unter „Akkorde (Gleichzeitig)“ auf Stufe 4.</p>
      </div>`,
    en: `
      <div class="article-body">
        <h2>One chord, two voicings</h2>
        <p class="article-lead">A voicing is the way chord tones are distributed among the voices. Listen to C7 twice. The root C stays in the bass. Which note moves up?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Close C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Open C7</button>
          <p>The third, E, jumps up an octave. The minor seventh now lies below the third. This note is called B♭ in international notation and B in German notation.</p>
        </div>
        <h3>What you can leave out</h3>
        <p>Both examples omit the fifth, G. Above C, the major third and minor seventh already identify C7. Raise the seventh by a semitone to get Cmaj7. Add D, the major ninth, to make Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 without the fifth</button>
        <h3>When one semitone matters</h3>
        <p>The next two chords share the same root, minor third and minor seventh. Listen for the fifth, G, among the other notes. In the second example it drops a semitone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>That diminished fifth is what makes the half-diminished chord stand out.</p>
        </div>
        <p>For more practice with maj9, 7♭9 and 7♯9, try level 4 of “Chords (Simultaneous)”.</p>
      </div>`
  }))
});
