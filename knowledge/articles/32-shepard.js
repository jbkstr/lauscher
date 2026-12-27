// Lauscher • Wissen – articles/32-shepard
"use strict";

registerArticle({
  id: "art-shepard",
  icon: articleIcon("inst-electronic"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Die Tonleiter, die niemals endet",
    "en": "The scale that never ends"
  }),
  subtitle: text({
    "de": "Hör die Shepard-Tonleiter und entdecke, wie drei Stimmen eine endlose Treppe bilden.",
    "en": "Hear the Shepard scale and discover how three voices build an endless staircase."
  }),
  tag: text({
    "de": "Hörillusion",
    "en": "Auditory illusion"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Wie hoch kommt die Tonleiter?</h2>
        <p class="article-lead">Lauschebär hat eine Treppe aus Tönen gebaut. Schließ die Augen und geh mit der Hand bei jedem Schritt ein Stück mit. Wo ist deine Hand, wenn der letzte Ton verklingt?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Die Klangtreppe</span><span class="demo-action">Abspielen</span></button>
        <p>Wie viel höher klingt der letzte Ton als der erste? Versuch, den Abstand zu schätzen. Ein kleiner Schritt, eine Oktave oder sogar mehrere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Nur Anfang und Ende</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Wie weit bist du gekommen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du bist wieder am Ausgangspunkt. Nach zwölf Halbtonschritten hörst du wieder genau den Anfangsklang. In diesem Beispiel hast du die Runde dreimal gemacht. Wenn deine Hand jetzt weit oben ist, hat die Täuschung funktioniert.</p>
          </div>
        </details>

        <h3>Wer übernimmt die nächste Stufe?</h3>
        <p>Stell dir vor, drei Menschen singen dieselbe Melodie. Eine Stimme singt tief, die zweite eine Oktave höher und die dritte noch eine Oktave darüber. Alle steigen gemeinsam Halbton für Halbton auf.</p>
        <p>Jetzt wird die höchste Stimme immer leiser. Gleichzeitig kommt von unten eine leise Stimme immer deutlicher durch. So kannst du dem Aufstieg folgen, obwohl der Klang als Ganzes in derselben Höhenlage bleibt. Diese Hörtäuschung heißt <strong>Shepard-Tonleiter</strong>.</p>

        <div class="article-highlight-box">
          <h3>Hör dir die drei Schichten an</h3>
          <p>Lauschebär nimmt dafür reine Sinustöne. Jeder Balken steht für einen Klang der Runde. Seine Höhe zeigt, wie laut die jeweilige Schicht eingemischt wird. Hör zuerst oben hin.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Oben</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Die Töne steigen und verschwinden dabei fast unbemerkt. Ab wann hörst du sie nicht mehr?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Unten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Hier beginnt es mit Stille. Hörst du, wie sich die tiefen Töne nach vorn schieben?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Mitte</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Abspielen</span></button>
          <p>Diese Stimme ist auf halbem Weg am stärksten. Sie verbindet die beiden anderen.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Eine Runde zusammen</span><span class="demo-action">Abspielen</span></button>
          <p>Am Ende klingt die untere Stimme genau so hoch und so laut wie die mittlere am Anfang. Die mittlere hat den Platz der oberen übernommen. Damit kann die nächste Runde beginnen.</p>
        </div>

        <h3>Geht es auch bergab?</h3>
        <p>Dreh die Treppe um. An welchem Ende muss jetzt eine Stimme leiser werden, damit der Abstieg immer weitergehen kann?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Die Treppe abwärts</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Die Richtung prüfen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Diesmal verschwindet die tiefste Stimme. Oben kommt eine neue hinzu. Wenn du einen Wechsel hörst, folge beim nächsten Mal nur dem Abstand zwischen zwei aufeinanderfolgenden Klängen.</p>
          </div>
        </details>

        <h3>Beim nächsten Musikhören</h3>
        <p>Achte beim nächsten langen Anstieg vor einem Refrain auf den Bass. Steigt er mit der Melodie auf, bleibt er liegen oder setzt er zwischendurch tiefer wieder ein? Hör die Stelle zweimal und folge jedes Mal einer anderen Stimme.</p>
        <p>Im Frequenztraining kannst du mit einzelnen Sinustönen üben, tiefe, mittlere und hohe Lagen zu unterscheiden.</p>
      </div>`,
    en: `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>How high does the scale go?</h2>
        <p class="article-lead">Lauschebär has built a staircase out of sound. Close your eyes and move your hand a little with each step. Where is your hand when the last note fades?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>The sound staircase</span><span class="demo-action">Play</span></button>
        <p>How much higher does the last note sound than the first? Take a guess. A small step, an octave or even several octaves?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Just the first and last notes</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>How far did you get?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>You’re back where you started. After twelve semitones you hear exactly the same sound as at the start. You went around three times in this example. If your hand is way up in the air, the illusion worked.</p>
          </div>
        </details>

        <h3>Who takes the next step?</h3>
        <p>Imagine three people singing the same melody. One voice sings low, the second an octave higher and the third another octave above that. All three climb together, one semitone at a time.</p>
        <p>Now the highest voice gets quieter and quieter. At the same time a soft voice down below comes through more clearly. You can follow the climb even though the sound as a whole stays in the same range. This illusion is called the <strong>Shepard scale</strong>.</p>

        <div class="article-highlight-box">
          <h3>Listen to the three layers</h3>
          <p>Lauschebär uses pure sine tones for the voices. Each bar represents one sound in the cycle. Its height shows the level of that layer in the mix. Start at the top.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>High layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>The notes rise and fade almost imperceptibly. When do you lose track of them?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Low layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>This one starts in silence. Can you hear the low notes gradually coming to the fore?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Middle layer</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Play</span></button>
          <p>This voice is strongest halfway through. It ties the other two together.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>One cycle together</span><span class="demo-action">Play</span></button>
          <p>At the end, the low voice matches the pitch and level of the middle voice at the start. The middle voice has taken the place of the high one. Now the next cycle can begin.</p>
        </div>

        <h3>Can you go down too?</h3>
        <p>Turn the staircase around. Which end needs to fade away now for the descent to keep going?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Down the stairs</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check the direction</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>This time the lowest voice fades away. A new one comes in at the top. If you hear the changeover, try listening just to the distance between successive sounds next time.</p>
          </div>
        </details>

        <h3>Next time you listen to music</h3>
        <p>Listen to the bass the next time you hear a long climb into a chorus. Does it rise with the melody, stay on one note or start again lower down along the way? Play the passage twice and follow a different voice each time.</p>
        <p>In frequency training you can practice telling low, middle and high registers apart using individual sine tones.</p>
      </div>`
  }))
});
