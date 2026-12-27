// Lauscher • Wissen – articles/27-missing-fundamental
"use strict";

registerArticle({
  id: "art-missing-fundamental",
  icon: articleIcon("inst-electronic"),
  badgeClass: "badge-sage",
  title: text({
    de: "Der Ton, der gar nicht da ist",
    en: "The note that isn’t there"
  }),
  subtitle: text({
    de: "Was hörst du, wenn Lauschebär den tiefsten Ton wegnimmt?",
    en: "What do you hear when Lauschebär takes away the lowest note?"
  }),
  tag: text({
    de: "Psychoakustik",
    en: "Psychoacoustics"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Kannst du denselben Ton weitersummen?</h2>
        <p class="article-lead">Lauschebär hat fünf Sinustöne zu einem Klang gemischt. Beim zweiten Mal lässt er den tiefsten weg. Hör zuerst mit mäßiger Lautstärke. Wenn du magst, nimm Kopfhörer.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Erst hören, dann summen</h3>
          <p>Hör dir Klang 1 an und summ den Ton nach, der dir im Ohr bleibt. Spiel nun Klang 2. Musst du mit der Stimme höher gehen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Vielleicht hörst du beim zweiten Mal einen dünneren, helleren Klang und kannst trotzdem auf derselben Tonhöhe weitersummen. Dann hat sich für dich vor allem die <strong>Klangfarbe</strong> verändert. Wenn du einzelne hohe Töne heraushörst, probier den Vergleich gleich noch einmal mit dem tiefen Ton als Orientierung.</p>

        <h3>Welcher Ton fehlt?</h3>
        <p>In Klang 1 schwingt der tiefste Ton 220-mal pro Sekunde. Das ist der <strong>Grundton</strong>, ein A mit 220 Hz. Darüber liegen vier <strong>Obertöne</strong> mit 440, 660, 880 und 1100 Hz. In Klang 2 spielt Lauschebär nur diese vier.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Klang 2 zerlegen</h3>
          <p>Hör dir zuerst den fehlenden Ton an. Hör dann, wie hoch die vier Obertöne einzeln klingen. Erkennst du das tiefe A wieder, wenn alle vier zusammen spielen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz allein</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Obertöne einzeln</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Obertöne zusammen</button>
          </div>
        </div>

        <h3>Woher kommt das tiefe A?</h3>
        <p>Stell dir vier Räder mit je einem roten Punkt am Rand vor. Alle Punkte starten oben. Bis sich das erste Rad zweimal gedreht hat, drehen sich die anderen genau drei-, vier- und fünfmal. Jetzt stehen alle Punkte wieder oben.</p>
        <p>Die vier Obertöne schwingen genau zwei-, drei-, vier- und fünfmal so schnell wie der fehlende Grundton. Ihr gemeinsames Muster wiederholt sich <strong>220-mal pro Sekunde</strong>. Dein Gehör kann darin die Tonhöhe von 220 Hz erkennen, obwohl die App keinen Sinuston mit dieser Frequenz spielt. Das ist das Phänomen des <strong>fehlenden Grundtons</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Bleibt das A diesmal so tief?</h3>
          <p>Vergleiche Klang 2 mit Klang 3. Auch hier ist der tiefste gespielte Ton 440 Hz. Unter den Balken stehen die Frequenzen in Hertz. Eine gestrichelte Linie zeigt, wo ein Ton fehlt.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Vier Obertöne
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Nur 440 und 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Ohne 660 und 1100 Hz bleiben nur zwei Räder übrig. Wenn das eine Rad sich einmal gedreht hat, hat das andere schon zwei Runden geschafft. Beide Punkte stehen also schon nach der halben Zeit wieder oben. Das Muster wiederholt sich jetzt 440-mal pro Sekunde. Wenn du vorher das tiefe A gehört hast, kannst du hier einen Sprung um <strong>eine Oktave nach oben</strong> hören.</p>
        <h3>Der Bass aus dem Handy</h3>
        <p>Vielleicht kennst du das von einem kleinen Lautsprecher. Er gibt die tiefsten Töne einer Basslinie kaum wieder, und trotzdem kannst du sie mitsummen. Oft reichen die Obertöne, um zu hören, wohin sich der Bass bewegt.</p>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Can you keep humming the same note?</h2>
        <p class="article-lead">Lauschebär has mixed five pure tones into one sound. The second time around, he leaves out the lowest one. Listen at a moderate volume. Try headphones if you like.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Listen first, then hum</h3>
          <p>Play sound 1 and hum the note that sticks in your ear. Now play sound 2. Do you need to hum a higher note?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Sound 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sound 2</button>
          </div>
        </div>

        <p>The second sound may seem thinner or brighter, yet you can keep humming at the same pitch. In that case, the main change you hear is in the <strong>timbre</strong>. If you hear separate high notes, try the comparison again after listening to the low note on its own.</p>

        <h3>Which note is missing?</h3>
        <p>The lowest tone in sound 1 vibrates 220 times a second. That’s the <strong>fundamental</strong>, an A at 220 Hz. Above it are four <strong>overtones</strong> at 440, 660, 880 and 1100 Hz. In sound 2, Lauschebär plays just those four.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Take sound 2 apart</h3>
          <p>Listen to the missing note first. Then notice how high the four overtones sound on their own. Can you pick out the low A again when all four play together?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alone</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtones one by one</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtones together</button>
          </div>
        </div>

        <h3>Where does the low A come from?</h3>
        <p>Picture four wheels, each with a red dot on its rim. All the dots start at the top. By the time the first wheel has turned twice, the others have turned exactly three, four and five times. Now all the dots are back at the top.</p>
        <p>The four overtones vibrate two, three, four and five times as fast as the missing fundamental. Their combined pattern repeats <strong>220 times a second</strong>. Your ear can pick up a pitch of 220 Hz even though the app plays no sine wave at that frequency. This is called the <strong>missing fundamental</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Will the A stay low this time?</h3>
          <p>Compare sound 2 with sound 3. The lowest tone played is still 440 Hz. The numbers below the bars are frequencies in hertz. Dashed lines mark missing tones.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sound 2 · Four overtones
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Sound 3 · Only 440 and 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Take away 660 and 1100 Hz and you have just two wheels left. By the time one has turned once, the other has turned twice. Both dots are back at the top in half the time. The pattern now repeats 440 times a second. If you heard the low A before, you may hear the pitch jump <strong>up an octave</strong>.</p>
        <h3>Bass from a phone speaker</h3>
        <p>You may have noticed this on a small speaker. It barely reproduces the lowest notes of a bass line, yet you can still hum along. The overtones often tell you where the bass is going.</p>
      </div>
    `
  }))
});
