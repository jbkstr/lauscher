// Lauscher • Wissen – Jazzverbindungen
"use strict";

registerArticle({
  id: "art-jazz-progressions",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4"/></svg>',
  badgeClass: "badge-sage",
  title: text({de: "Jazzverbindungen hören", en: "Hearing jazz progressions"}),
  subtitle: text({de: "Vom ii–V–I zum Turnaround und zur Tritonussubstitution", en: "From ii–V–I to turnarounds and tritone substitution"}),
  tag: text({de: "Jazzharmonik", en: "Jazz harmony"}),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <h2>Zwei Wege nach C-Dur</h2>
        <p class="article-lead">Hör auf den Bass. Beginnt er auf D oder F? Beide Folgen führen über G7 zurück zur Tonika Cmaj7. Hier hörst du die Folgen direkt. In der Übung erklingt zuerst die Tonika als Orientierung.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 steht auf der zweiten Stufe. Die Verbindung ii7–V7–Imaj7 heißt kurz ii–V–I. Das F aus Dm7 bleibt in G7 liegen und sinkt dann einen Halbton zum E. Im zweiten Beispiel startet der Bass auf der vierten Stufe.</p>
        </div>
        <h3>In Moll</h3>
        <p>Über D hörst du jetzt F, As und C. Die verminderte Quinte As macht aus Dm7 einen halbverminderten Akkord (iiø7). Vergleiche ihn mit Fm7 (iv7). G7 löst sich hier in einen einfachen c-Moll-Dreiklang auf.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Ein Turnaround führt zurück zum Anfang</h3>
        <p>Höre die Folge zweimal hintereinander. Das offene Ende auf G7 zieht wieder zu Cmaj7. Im zweiten Beispiel steigt die Terz von Am7 von C auf Cis. So wird aus vi7 die Zwischendominante A7 (VI7), die zu Dm7 drängt.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Ersetze G7 durch Des7 (♭II7). Die Grundtöne G und Des liegen einen Tritonus auseinander. Die beiden Leittöne H und F aus G7 bleiben im Klang erhalten. In Des7 heißt das H nun Ces. Terz und Septime tauschen ihre Rollen. Der Bass geht in zwei Halbtonschritten von D über Des nach C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`,
    en: `
      <div class="article-body">
        <h2>Two paths to C major</h2>
        <p class="article-lead">Follow the bass. Does it start on D or F? Both progressions lead through G7 back to the tonic Cmaj7. These examples start right away. In the exercise you hear the tonic first for orientation.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 is built on the second degree. We call ii7–V7–Imaj7 a ii–V–I for short. The F in Dm7 stays in G7 and then drops a semitone to E. In the second example the bass starts on the fourth degree.</p>
        </div>
        <h3>In minor</h3>
        <p>Above D you now hear F, A♭ and C. The diminished fifth A♭ turns Dm7 into a half-diminished chord (iiø7). Compare it with Fm7 (iv7). Here G7 resolves to a plain C minor triad.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>A turnaround leads back to the start</h3>
        <p>Play the progression twice in a row. The open ending on G7 pulls back to Cmaj7. In the second example the third of Am7 rises from C to C♯. This turns vi7 into the secondary dominant A7 (VI7), leading to Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritone substitution</h3>
        <p>Replace G7 with D♭7 (♭II7). Their roots G and D♭ are a tritone apart. Both guide tones of G7, B and F, still sound. In D♭7 we spell B as C♭. The third and seventh swap roles. The bass moves down two semitones from D through D♭ to C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`
  }))
});
