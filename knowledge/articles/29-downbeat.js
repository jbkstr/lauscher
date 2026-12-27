// Lauscher • Wissen – articles/29-downbeat
"use strict";

registerArticle({
  id: "art-downbeat",
  icon: articleIcon("cat-rhythm"),
  badgeClass: "badge-sage",
  title: text({
    de: "Wo ist die Eins?",
    en: "Where’s beat one?"
  }),
  subtitle: text({
    de: "Steig mitten im Groove ein und finde den Taktanfang.",
    en: "Jump into a groove mid-bar and find the downbeat."
  }),
  tag: text({
    de: "Puls & Takt",
    en: "Pulse & meter"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Dein Fuß wippt schon. Aber wann sagst du „eins“?</h2>
        <p class="article-lead">Du machst das Radio an. Die Band spielt längst, und nach wenigen Sekunden wippst du mit. Versuch jetzt, im richtigen Moment „eins“ zu sagen. Was verrät dir, wo ein neuer Takt beginnt?</p>
        <div class="article-highlight-box">
          <h3>Steig mitten im Takt ein</h3>
          <p>Wipp zu den gleichmäßigen, hellen Schlägen der Hi-Hat. Lass den Fuß weiterlaufen und klopf mit der Hand nur auf die vermutete Eins. Auf vier Schläge mit dem Fuß kommt ein Klopfen mit der Hand.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Abspielen</span></button>
          <p>Beginnt der Ausschnitt auf der Eins, Zwei, Drei oder Vier? Hör ruhig noch einmal hin, bevor du nachsiehst.</p>
        </div>

        <h3>Was dir die einzelnen Instrumente verraten</h3>
        <p>Die <strong>Hi-Hat</strong> gibt dir hier den Puls. Die Schläge kommen in gleichen Abständen. Im <strong>4/4-Takt</strong> fasst du jeweils vier dieser Schläge zu einer Gruppe zusammen. Der erste Schlag jeder Gruppe ist die Eins.</p>
        <p>Die <strong>Snare</strong> klingt wie ein kräftiges Klatschen. In diesem Groove sitzt sie auf Zwei und Vier. Sag zu jedem Klatschen abwechselnd „zwei“ und „vier“. Wenn du beides vertauschst, passt es immer noch zur Snare.</p>
        <p>Jetzt hör auf die tiefe <strong>Bassdrum</strong>. Einmal spielt sie einen einzelnen Schlag, das andere Mal zwei dicht hintereinander. Welcher davon fällt mit dem Klavier zusammen?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove A auflösen und mitzählen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du steigst auf der <strong>Zwei</strong> ein. Zähl „zwei – drei und – vier – <strong>eins</strong>“. Beim „und“ hörst du den zweiten tiefen Schlag. Dein Fuß bleibt im selben Tempo. Erst beim vierten Fußschlag hörst du das Klavier zusammen mit der einzelnen Bassdrum.</p>
            <p>Jetzt markiert ein heller Holzschlag jede Eins. Die Zahlen zeigen dir, wo du im Takt bist.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A mitzählen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Abspielen</span></button>
          </div>
        </details>

        <h3>Muss die Eins der lauteste Schlag sein?</h3>
        <p>Nein. Die Eins ist eine Stelle im Takt. Eine Band kann dort leise spielen oder sogar eine Pause lassen. Zähl einmal laut „eins, zwei, drei, vier“. Beim nächsten Durchgang denkst du die Eins nur und sprichst erst bei „zwei“ wieder mit. Dein Fuß hält den Platz für die fehlende Eins frei.</p>

        <div class="article-highlight-box">
          <h3>Noch ein Versuch ohne Bassdrum auf der Eins</h3>
          <p>Der zweite Ausschnitt beginnt an einer anderen Stelle. Die Bassdrum spielt nur noch den Doppelschlag. Klopf wieder auf die Eins. Auf welcher Zählzeit steigt die Aufnahme ein?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Abspielen</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove B auflösen und mitzählen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Der Doppelschlag verrät die <strong>Drei</strong>. Zähl „drei und – vier – <strong>eins</strong>“. Das Klavier setzt schon beim dritten Fußschlag ein. Dort beginnt der neue Takt, obwohl die Bassdrum schweigt.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B mitzählen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Abspielen</span></button>
          </div>
        </details>

        <h3>Und bei deinem nächsten Song?</h3>
        <p>Wipp erst mit, ohne zu zählen. Hör dann, wo ein Bassmuster von vorn beginnt oder ein Akkord wechselt. Probier dort deine Eins und zähl ein paar Takte weiter. Passt der nächste Durchgang? Wenn nur ein gleichmäßiger Puls zu hören ist, können mehrere Zählweisen passen. Warte, bis eine weitere Stimme dazukommt.</p>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>Your foot is tapping. When do you say “one”?</h2>
        <p class="article-lead">You turn on the radio. The band is already playing, and within seconds you’re tapping along. Now try saying “one” at just the right moment. What tells you when a new bar begins?</p>
        <div class="article-highlight-box">
          <h3>Jump in mid-bar</h3>
          <p>Tap your foot to the bright, steady hits of the hi-hat. Keep your foot going and tap your hand only where you think beat one falls. Your hand should tap once for every four foot taps.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Play</span></button>
          <p>Does the clip start on beat one, two, three or four? Listen again if you like before checking your answer.</p>
        </div>

        <h3>What each instrument tells you</h3>
        <p>The <strong>hi-hat</strong> gives you the pulse here. The hits are evenly spaced. In <strong>4/4 time</strong> you group those beats into fours. The first beat of each group is the downbeat, or beat one.</p>
        <p>The <strong>snare</strong> sounds like a sharp handclap. In this groove it lands on beats two and four. Say “two” and “four” in turn with each clap. Swap them around and they still fit the snare.</p>
        <p>Now listen to the low <strong>kick drum</strong>. It alternates between a single hit and two hits close together. Which one lines up with the piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check groove A and count along</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>You come in on <strong>beat two</strong>. Count “two – three and – four – <strong>one</strong>.” The second low hit lands on “and.” Keep your foot steady. It’s only on your fourth foot tap that you hear the piano join the single kick.</p>
            <p>A bright wooden click now marks each downbeat. The numbers show where you are in the bar.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Count groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Play</span></button>
          </div>
        </details>

        <h3>Does beat one have to be the loudest?</h3>
        <p>No. Beat one is a position in the bar. A band can play softly there or even leave a rest. Count “one, two, three, four” out loud. Next time, think “one” silently and come back in on “two.” Your foot keeps the place of the missing beat.</p>

        <div class="article-highlight-box">
          <h3>Try it without a kick on beat one</h3>
          <p>The second clip starts in a different place. The kick drum now plays only the double hit. Tap your hand on beat one again. Which beat does the clip start on?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Play</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Check groove B and count along</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>The double hit gives away <strong>beat three</strong>. Count “three and – four – <strong>one</strong>.” The piano comes in on your third foot tap. That’s the start of the new bar, even though the kick is silent.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Count groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Play</span></button>
          </div>
        </details>

        <h3>Try it with your next song</h3>
        <p>Tap along without counting at first. Listen for a bass pattern starting over or a chord change. Try counting from one there and keep going for a few bars. Does it still fit the next time around? If all you hear is a steady pulse, several ways of counting may fit. Wait for another part to come in.</p>
      </div>
    `
  }))
});
