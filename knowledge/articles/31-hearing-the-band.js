// Lauscher • Wissen – articles/31-hearing-the-band
"use strict";

registerArticle({
  id: "art-hearing-the-band",
  icon: articleIcon("cat-intervals"),
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum höre ich immer nur die Melodie?",
    "en": "Why do I only hear the melody?"
  }),
  subtitle: text({
    "de": "Finde Bass, Schlagzeug und Klavier im Klang der ganzen Band wieder.",
    "en": "Pick out the bass, drums and piano when the whole band plays."
  }),
  tag: text({
    "de": "Gezielt hinhören",
    "en": "Focused listening"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Hörversuch</span>
        <h2>Was summst du gleich nach?</h2>
        <p class="article-lead">Lass die Band einmal spielen. Wenn es still wird, summ oder klopf das Erste nach, das dir im Ohr geblieben ist.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Die ganze Band</span><span class="demo-action">Abspielen</span></button>
        <p>Waren es vier hohe Töne, die nach und nach tiefer werden? Dann bist du den Streichern gefolgt. Vielleicht haben dich auch die schnellen Klaviertöne oder das Wummern der großen Trommel gepackt.</p>

        <h3>Eine Stimme unter vielen</h3>
        <p>Stell dir vor, du sitzt mit Freunden an einem vollen Tisch. Alle reden durcheinander. Dann hörst du deinen Namen und plötzlich kannst du dem Gespräch am anderen Ende folgen.</p>
        <p>Auch beim Musikhören kannst du deine Aufmerksamkeit lenken. Töne mit ähnlicher Klangfarbe, die in derselben Höhe bleiben oder sich in kleinen Schritten bewegen, hörst du leicht als zusammenhängende Linie. Wenn du sie innerlich schon mitsingst, bleibst du oft bei ihr.</p>
        <p>Wie findest du nun den Bass? Gib deinem Ohr etwas, das es wiedererkennen kann. Lauschebär lässt die Band dafür kurz aussetzen.</p>

        <div class="article-highlight-box">
          <h3>Erst allein, dann zusammen</h3>
          <p>Wähle ein Instrument. Nach zwei Takten beginnt es von vorn und die anderen spielen mit. Bleib bei deiner Stimme. Mit Kopfhörern hörst du den Bass oft besser als über den Handylautsprecher.</p>
          <p><strong>Bass</strong> · Summ die vier tiefen Töne mit. Wohin springt der letzte Ton?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, dann Band</span><span class="demo-action">Abspielen</span></button>
          <p><strong>Schlagzeug</strong> · Klopf beim tiefen Wumm auf dein Knie und beim helleren Schlag in die Hände. Schaffst du den Wechsel auch mit der Band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Schlagzeug, dann Band</span><span class="demo-action">Abspielen</span></button>
          <p><strong>Klavier</strong> · Lass deine Finger mit den ersten vier Tönen über den Tisch wandern. Hörst du, wie die nächste Gruppe wieder tiefer anfängt?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klavier, dann Band</span><span class="demo-action">Abspielen</span></button>
        </div>

        <h3>Jetzt ohne Vorsprung</h3>
        <p>Hier spielt die Band genau wie am Anfang. Folge diesmal dem Bass bis zum Schluss. Gehen Bass und Streicher beim letzten Ton in dieselbe Richtung?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Die Band noch einmal</span><span class="demo-action">Abspielen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Die letzten beiden Töne vergleichen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Der Bass springt <strong>nach oben</strong>. Kurz darauf gehen die Streicher noch einen Schritt <strong>nach unten</strong>. Spiel den Ausschnitt zweimal und zeichne mit der Hand erst die eine Bewegung in die Luft, dann die andere.</p>
          </div>
        </details>

        <h3>Bei deinem Lieblingslied</h3>
        <p>Such dir einen Refrain aus, den du mitsingen kannst. Hör ihn einmal an und klopf nur den Rhythmus des Basses mit. Beim zweiten Mal singst du wieder mit. An welcher Stelle macht der Bass etwas Spannendes, während du einen langen Ton hältst?</p>
        <p>Auch die Richtung kann dir helfen, ein Instrument wiederzufinden. In <strong>Stereobild &amp; Panorama</strong> hörst du mit Kopfhörern, wo es zwischen links und rechts spielt.</p>
      </div>`,
    en: `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Listening experiment</span>
        <h2>What will you hum back?</h2>
        <p class="article-lead">Let the band play once. When it goes quiet, hum or tap the first thing that stuck in your ear.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>The whole band</span><span class="demo-action">Play</span></button>
        <p>Was it four high notes getting lower each time? You were following the strings. Maybe the quick piano notes or the thump of the kick drum caught your ear instead.</p>

        <h3>One voice among many</h3>
        <p>Imagine sitting at a crowded table with friends. Everyone is talking at once. Then you hear your name and suddenly you can follow the conversation at the far end.</p>
        <p>You can shift your attention in music too. When notes share a tone color and stay at the same pitch or move in small steps, it’s easy to hear them as a single line. Once you start singing along in your head, you tend to stick with it.</p>
        <p>So how do you find the bass? Give your ear something it can recognize. Lauschebär will ask the rest of the band to sit out for a moment.</p>

        <div class="article-highlight-box">
          <h3>First solo, then together</h3>
          <p>Choose an instrument. After two bars it starts over and the others join in. Stick with your part. Headphones can make the bass easier to hear than a phone speaker.</p>
          <p><strong>Bass</strong> · Hum along with the four low notes. Which way does the last note leap?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, then band</span><span class="demo-action">Play</span></button>
          <p><strong>Drums</strong> · Tap your knee on the low thump and clap on the brighter stroke. Can you keep alternating when the band joins in?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Drums, then band</span><span class="demo-action">Play</span></button>
          <p><strong>Piano</strong> · Walk your fingers across the table with the first four notes. Can you hear the next group start lower again?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, then band</span><span class="demo-action">Play</span></button>
        </div>

        <h3>Now without a head start</h3>
        <p>Here’s the same mix you heard at the start. Follow the bass all the way through. Do the bass and strings move in the same direction on their last note?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hear the band again</span><span class="demo-action">Play</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Compare the last two notes</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>The bass leaps <strong>up</strong>. A moment later the strings take another step <strong>down</strong>. Play the clip twice and trace each movement in the air with your hand, one at a time.</p>
          </div>
        </details>

        <h3>Try it with your favorite song</h3>
        <p>Pick a chorus you can sing along to. Listen once and tap just the rhythm of the bass. The second time, sing along. Where does the bass do something interesting while you hold a long note?</p>
        <p>Direction can help you pick out an instrument too. In <strong>Soundstage &amp; Panorama</strong>, use headphones to tell where it sits between left and right.</p>
      </div>`
  }))
});
