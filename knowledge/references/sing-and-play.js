// Lauscher • Wissen – references/sing-and-play
"use strict";

registerRenderers("singAndPlay", {
  de: function() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Das Prinzip hinter der Koordination</span>
        <span class="k-ratio-chip">Autopilot &amp; Fokus</span>
      </div>
      <h4>Warum gleichzeitiges Singen &amp; Spielen anfangs stolpert</h4>
      <p>
        Sobald du spielst und singst, teilen sich zwei völlig verschiedene Systeme denselben Takt: deine <strong>Hände</strong> (Feinmotorik, Griffwechsel, Anschlag) und deine <strong>Stimme</strong> (Atmung, Tonhöhe, Text). Unser Arbeitsgedächtnis kann aber keine zwei <em>neuen</em> Abläufe gleichzeitig bewusst steuern.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Mindestens ein System auf Autopilot</strong>
          Immer wenn sich beide Stimmen „beißen“, denkt das Gehirn noch aktiv über beide nach. Lösung: Erst die Begleitung (oder erst den Gesang) so weit verinnerlichen, bis sie automatisch läuft wie Treppensteigen.
        </div>
        <div class="physics-fact-item">
          <strong>Rhythmus vor Tonhöhe trennen</strong>
          Die meisten Aussetzer sind rhythmischer Natur, keine falschen Töne! Sobald eine Silbe zwischen zwei Anschlägen liegt, stockt die Hand – außer das Timing wurde getrennt verknüpft.
        </div>
        <div class="physics-fact-item">
          <strong>Erst summen auf „La“ oder „Du“</strong>
          Liedtext bindet enorm viel Sprach-Rechenleistung. Wenn du eine Passage erst auf eine einzelne Silbe summst, bleibt volle Aufmerksamkeit für Intonation und Groove übrig.
        </div>
        <div class="physics-fact-item">
          <strong>Gemeinsamer Puls im Körper</strong>
          Ein sanft wippender Fuß oder ein inneres Metronom dient als gemeinsamer Dirigent – nicht die Stimme orientiert sich an der Hand oder umgekehrt, sondern <em>beide</em> am Puls.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Effektiv üben in 5 Schritten</span>
        <span class="k-ratio-chip">Praxis-Methode</span>
      </div>
      <h4>Die bewährte 5-Schritte-Methode für jeden Song</h4>
      <p>
        Statt einen ganzen Song immer wieder von vorn zu probieren und jedes Mal an derselben Stelle zu stolpern, zerlege das Zusammenspiel kurz in fünf klare Stufen:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Der Gesprächs-Test (Hand automatisieren):</strong> Spiele nur das Begleitmuster 1–2 Minuten am Stück, bis du dabei locker bis 20 zählen oder ein kurzes Gespräch führen kannst. Hakt die Hand beim Sprechen, braucht zuerst das Instrument allein noch 5 Minuten Ruhe.
        </li>
        <li>
          <strong>2. Rhythmus sprechen statt singen:</strong> Spiele deine Akkorde durch und <strong>sprich den Text im exakten Rhythmus</strong> auf einer bequemen Sprechtonhöhe dazu. Ohne Melodie-Ballast spürst du sofort, welche Silben auf und zwischen den Schlägen sitzen.
        </li>
        <li>
          <strong>3. Ankerpunkte markieren („Silbe trifft Schlag“):</strong> Schreibe oder denke dir klare Kopplungspunkte: <em>„Auf ‚Nacht‘ greife ich den Bass-Ton“</em> oder <em>„Die Silbe ‚frei‘ kommt genau auf dem Upstroke zwischen 2 und 3“</em>. Gehirne lernen über präzise Treffpunkte!
        </li>
        <li>
          <strong>4. Begleitung radikal vereinfachen &amp; 1-Takt-Loops bauen:</strong> Spiele zuerst nur <strong>einen einzigen Akkord auf Zählzeit 1</strong> und singe die Phrase komplett darüber. Erst wenn das mühelos gelingt, kommt Zählzeit 3 dazu, später das volle Anschlag-/Zupfmuster – stets nur über 1–2 Takte im Loop!
        </li>
        <li>
          <strong>5. Zeitlupe (60 %) &amp; „Ghost-Singing“:</strong> Spiele nur noch mit 60 % des Tempos. Bei kniffligen Gesangseinsätzen denke die Melodie einen Durchlauf lang nur stumm im Kopf mit, summe sie im nächsten leise und singe dann frei darüber.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Konkrete Übungen für den Alltag</span>
        <span class="k-ratio-chip">Direkt nachmachen</span>
      </div>
      <h4>6 gezielte Koordinations- &amp; Unabhängigkeits-Übungen</h4>
      <p>
        Schon 5 bis 8 Minuten mit ein oder zwei dieser Übungen vor deinem eigentlichen Song wirken spürbar schneller als stumpfes Wiederholen:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Übung 1 – Der Reden- &amp; Zähl-Check:</strong> Spiele eine einfache Akkordfolge (<code>I – V – vi – IV</code>) im gleichmäßigen Schlag- oder Klaviermuster und lies dabei laut ein paar Zeilen oder zähle rückwärts von 20 bis 1. Ziel: Der Groove darf keinen Millimeter wackeln.
        </li>
        <li>
          <strong>Übung 2 – Eins-Akkord-Anker:</strong> Schlag jeden Akkord genau ein einziges Mal auf Zählzeit 1 an (als ganze Note) und singe deine Strophe frei auf die liegende Resonanz. Das gibt dir Raum für Ausdruck, Atmung und exakte Akkordwechsel ohne Zeitdruck.
        </li>
        <li>
          <strong>Übung 3 – Stehender Grundton (Drone-Training):</strong> Halte auf deinem Instrument nur den offenen Grundton/die Quinte (<code>C3 + G3</code>) fest und singe eine kleine Melodie oder Intervalle darüber. Perfekt, um Stimmsicherheit ohne Griffwechsel-Ablenkung zu eichen.
        </li>
        <li>
          <strong>Übung 4 – Die Vorzieher- &amp; Offbeat-Übung („4-und“-Falle):</strong> Im Pop und Soul setzt die Stimme oft einen halben Schlag <em>vor</em> der 1 ein (auf <code>4-und</code>), während Gitarre oder Klavier exakt auf der 1 wechseln. Klopfe gerade Viertel und sprich oder singe gezielt nur Phrasen, die auf „und“ starten.
        </li>
        <li>
          <strong>Übung 5 – Wandernder Bass vs. gehaltener Sington:</strong> Spiele im Bass eine ruhige Folge (z. B. <code>C – F – G – C</code>), während deine Stimme die ganze Zeit denselben Ankerton (<code>G</code>) stabil hält – über F reibt er kurz als None, genau diese Spannung gilt es zu halten – oder umgekehrt einen einzigen Akkord halten und dazu Tonleitertöne hoch und runter singen.
        </li>
        <li>
          <strong>Übung 6 – Die 20-Sekunden-Handyaufnahme:</strong> Nimm genau einen kurzen Loop mit dem Smartphone auf. Beim Zurückhören entlarvst du sofort Stellen, an denen ein Schlag heimlich verschluckt wird oder ein Einsatz verrutscht.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Übung 1: Akkordfolge zum Mitsprechen</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Übung 3: Drone + Melodie</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Übung 4: Puls vs. Vorzieher</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Übung 5: Bass wandert, Ton bleibt</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrument-Tipps &amp; Stolperfallen</span>
        <span class="k-ratio-chip">Gitarre, Klavier &amp; Stimme</span>
      </div>
      <h4>Worauf es je nach Instrument besonders ankommt</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitarre: Das Pendel-Gesetz</strong>
          Deine Schlaghand ist ein mechanisches Pendel (<em>Ab – Auf – Ab – Auf</em>): Auch bei Gesangspausen oder Synkopen schwingt der Unterarm gleichmäßig im Raster durch – du lässt Saiten nur gezielt aus, statt anzuhalten.
        </div>
        <div class="physics-fact-item">
          <strong>Klavier: Schichtenweise aufbauen</strong>
          Beginne nur mit <em>linker Hand (Grundton auf 1) + Singen</em>. Nimm dann ruhige Dreiklänge der Rechten auf 1 und 3 hinzu. Komplexe Achtel-Grooves oder Gegenmelodien kommen ganz zum Schluss.
        </div>
        <div class="physics-fact-item">
          <strong>Die richtige Tonart wählen</strong>
          Musst du um hohe Töne kämpfen, bricht sofort die Handkoordination weg. Scheue dich nie vor einem <strong>Kapodaster</strong> oder Transponieren um ±2 Halbtöne, damit deine Stimme entspannt trägt.
        </div>
        <div class="physics-fact-item">
          <strong>Atempausen fest einkomponieren</strong>
          Oft stolpert man nicht am Takt <em>in</em> einer Zeile, sondern vor dem Einsatz der nächsten. Plane eine bewusste Viertel-Atmungs-Pause vor dem Refrain ein, während das Instrument sicher weiterträgt.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-Tipp für zwischendurch:</strong> Kombiniere in Lauscher den Bereich <strong>Solfège</strong> oder <strong>Melodien</strong> bewusst damit, den gesuchten Zielton zuerst laut zu singen, bevor du tippst – so verknüpfen Ohr, Stimme und Griff direkt im Alltag.</p>
    </article>
  `;
},
  en: function renderSingAndPlayReferenceHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Why Coordination Trips Us Up</span>
        <span class="k-ratio-chip">Autopilot &amp; Focus</span>
      </div>
      <h4>Why Singing While Playing Feels So Hard at First</h4>
      <p>
        The second you play and sing simultaneously, two completely separate systems share the exact same beat: your <strong>hands</strong> (motor memory, chord shapes, strumming) and your <strong>voice</strong> (breath, pitch, lyrics). Working memory simply cannot micromanage two <em>brand-new</em> patterns at once.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Put At Least One Hand on Autopilot</strong>
          Whenever voice and hands collide, your brain is still actively steering both. Solution: drill the accompaniment (or vocal line) until it runs automatically like climbing stairs.
        </div>
        <div class="physics-fact-item">
          <strong>Lock Rhythm Before Pitch</strong>
          Most freeze-ups are rhythmic, not wrong notes! When a syllable lands between strums or keystrokes, hands stall — unless both rhythms were mapped out cleanly first.
        </div>
        <div class="physics-fact-item">
          <strong>Hum on “La” or “Doo” First</strong>
          Memorizing lyrics burns enormous brain bandwidth. Humming the tune on one neutral syllable first frees focus for true pitch and groove.
        </div>
        <div class="physics-fact-item">
          <strong>One Shared Internal Pulse</strong>
          Let a gentle foot tap or metronome be the boss — your voice doesn’t chase your hand and your hand doesn’t wait on your voice; <em>both</em> lock to the beat.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Practice Effectively in 5 Steps</span>
        <span class="k-ratio-chip">Step-by-Step Method</span>
      </div>
      <h4>The Proven 5-Step Routine for Any Song</h4>
      <p>
        Instead of restarting from bar 1 and stumbling at the same bridge every run, split coordination briefly into five focused steps:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. The Conversation Test (Automate Hands):</strong> Loop just your groove or chord pattern for 1–2 minutes until you can count out loud to 20 or hold small talk smoothly over it. If your hands falter while talking, give the instrument 5 more solo minutes first.
        </li>
        <li>
          <strong>2. Speak the Lyrics in Rhythm:</strong> Strum or comp your chords while <strong>speaking the lyrics strictly in time</strong> on one comfortable pitch. Removing vocal melody lets you feel immediately which syllables hit on beats vs. between strokes.
        </li>
        <li>
          <strong>3. Map Physical Anchor Points:</strong> Mark exact meeting spots: <em>“Bass thumb hits on the word ‘night’”</em> or <em>“‘free’ lands on the upstroke right between 2 and 3.”</em> Brains coordinate seamlessly around concrete anchors!
        </li>
        <li>
          <strong>4. Strip Chords Down &amp; Loop 1–2 Bars:</strong> Start with literally <strong>one chord strum on Beat 1</strong> and sing freely on top. Once solid, add Beat 3, then bring back the full strum or arpeggio — always in tight 1–2 bar loops!
        </li>
        <li>
          <strong>5. Slow Motion (60%) &amp; “Ghost Singing”:</strong> Cut tempo nearly in half. On tricky pickups, mouth or think the melody silently across one pass while playing, hum softly next pass, then sing full voice.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Daily Independence Drills</span>
        <span class="k-ratio-chip">Try Right Now</span>
      </div>
      <h4>6 Targeted Coordination &amp; Independence Exercises</h4>
      <p>
        Just 5–8 minutes with one or two of these drills before diving into your repertoire unlocks independence dramatically faster than brute-force repetition:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Drill 1 – Talk &amp; Count Check:</strong> Play a smooth four-chord progression (<code>I – V – vi – IV</code>) with a steady strum or piano groove while reading a paragraph aloud or counting backward from 20 to 1. Rule: your groove cannot wobble a millimeter.
        </li>
        <li>
          <strong>Drill 2 – Beat-1 Diamond Anchor:</strong> Play each chord once on Beat 1 (held whole note) and sing the entire verse across the open ring. Builds phrasing, vocal breath control, and smooth chord shifts free of rush.
        </li>
        <li>
          <strong>Drill 3 – Pedal Drone Tuning:</strong> Sustain an open root + 5th drone (<code>C3 + G3</code>) on your instrument while singing melodies or intervals above it. Trains pitch independence with zero left-hand distraction.
        </li>
        <li>
          <strong>Drill 4 – Anticipations &amp; the “4-and” Trap:</strong> Pop and soul vocals frequently enter a half beat <em>early</em> (on <code>4-and</code>) while guitar or piano changes cleanly on Beat 1. Tap steady quarter beats while singing phrases starting squarely on “and.”
        </li>
        <li>
          <strong>Drill 5 – Moving Bass vs. Held Vocal Note:</strong> Walk a simple bass progression (e.g., <code>C – F – G – C</code>) while your voice holds one steady tone (<code>G</code>, briefly a 9th over F) — or flip it: hold one static chord while singing scales smoothly up and down.
        </li>
        <li>
          <strong>Drill 6 – The 20-Second Phone Check:</strong> Record one short loop on your phone and play it straight back. Listening outside the hot seat reveals hidden dropped beats or rushing immediately.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Drill 1: Groove to Speak Over</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Drill 3: Drone + Melody</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Drill 4: Pulse vs. Anticipation</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Drill 5: Moving Bass, Held Note</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrument Tips &amp; Common Traps</span>
        <span class="k-ratio-chip">Guitar, Piano &amp; Voice</span>
      </div>
      <h4>Instrument-Specific Advice to Save Weeks of Frustration</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitar: Keep the Pendulum Swinging</strong>
          Your strumming forearm is an unbroken metronome pendulum (<em>Down – Up – Down – Up</em>). Even across rests or syncopated vocal pickups, never stop the arm — simply float past the strings on air strums.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: Layer One Rhythm at a Time</strong>
          Start purely with <em>left-hand roots on Beat 1 + singing</em>. Add calm right-hand triads on 1 and 3 next. Busy eighth-note comping or counterlines join only at the very end.
        </div>
        <div class="physics-fact-item">
          <strong>Transpose for Effortless Range</strong>
          Straining on awkward high vocal notes wrecks hand coordination instantly. Never hesitate to slap on a <strong>capo</strong> or transpose ±2 semitones so your voice carries effortlessly.
        </div>
        <div class="physics-fact-item">
          <strong>Schedule Your Breaths Like Notes</strong>
          Stumbles often strike right between lines rather than mid-bar! Reserve one intentional quarter-beat inhale before launching the chorus while your instrument coasts steadily underneath.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher Bonus Tip:</strong> Inside Lauscher’s <strong>Solfège</strong> and <strong>Melodies</strong> drills, try singing the target note out loud <em>before</em> tapping the key — wiring your ear, voice, and hands into one connected reflex.</p>
    </article>
  `;
},
  nl: function renderSingAndPlayReferenceHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Waarom coördinatie je laat struikelen</span>
        <span class="k-ratio-chip">Autopiloot &amp; focus</span>
      </div>
      <h4>Waarom zingen en spelen tegelijk in het begin zo lastig voelt</h4>
      <p>
        Op het moment dat je tegelijkertijd speelt en zingt, delen twee totaal verschillende systemen precies dezelfde puls: je <strong>handen</strong> (motorgeheugen, akkoordgrepen, aanslag) en je <strong>stem</strong> (adem, toonhoogte, tekst). Je werkgeheugen kan simpelweg geen twee <em>gloednieuwe</em> patronen tegelijk aansturen.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Zet minstens één hand op de autopiloot</strong>
          Telkens wanneer stem en handen botsen, stuurt je brein beide nog actief aan. Oplossing: oefen de begeleiding (of de zanglijn) totdat deze vanzelf loopt, net als traplopen.
        </div>
        <div class="physics-fact-item">
          <strong>Zet eerst het ritme vast, daarna de toonhoogte</strong>
          De meeste haperingen zijn ritmisch, geen valse noten! Zodra een lettergreep tussen twee aanslagen of toetsaanslagen valt, stokken je handen — tenzij beide ritmes eerst zuiver op elkaar zijn afgestemd.
        </div>
        <div class="physics-fact-item">
          <strong>Neurie eerst op “La” of “Doe”</strong>
          Liedteksten onthouden kost enorm veel hersencapaciteit. Door de melodie eerst op één neutrale lettergreep te neuriën, houd je aandacht over voor zuivere toonhoogte en groove.
        </div>
        <div class="physics-fact-item">
          <strong>Eén gedeelde interne puls</strong>
          Laat een rustig tikkende voet of een metronoom de baas zijn — je stem rent niet achter je hand aan en je hand wacht niet op je stem; <em>allebei</em> haken aan op de tel.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Effectief oefenen in 5 stappen</span>
        <span class="k-ratio-chip">Stappenplan</span>
      </div>
      <h4>De bewezen 5-stappenmethode voor elk nummer</h4>
      <p>
        In plaats van steeds bij maat 1 opnieuw te beginnen en elke keer over dezelfde overgang te struikelen, splits je de coördinatie kort op in vijf gerichte stappen:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. De praattest (handen automatiseren):</strong> Speel alleen je groove of akkoordpatroon 1–2 minuten in een loop, tot je er hardop tot 20 bij kunt tellen of ontspannen een kort praatje kunt houden. Hapert je hand tijdens het praten, geef je instrument dan eerst nog 5 minuten solo.
        </li>
        <li>
          <strong>2. Spreek de tekst in het ritme:</strong> Sla je akkoorden aan terwijl je <strong>de tekst strak in de maat spreekt</strong> op één comfortabele spreektoon. Door de zangmelodie weg te laten, voel je meteen welke lettergrepen op de tel vallen en welke ertussen.
        </li>
        <li>
          <strong>3. Markeer fysieke ankerpunten:</strong> Bepaal exacte ontmoetingspunten: <em>“De basduim raakt op het woord ‘nacht’”</em> of <em>“‘vrij’ valt precies op de opgaande aanslag tussen 2 en 3.”</em> Je brein coördineert moeiteloos rond concrete ankers!
        </li>
        <li>
          <strong>4. Kleed akkoorden uit &amp; loop 1–2 maten:</strong> Begin letterlijk met <strong>één akkoordaanslag op tel 1</strong> en zing daar vrij overheen. Zodra dat stevig staat, voeg je tel 3 toe en breng je daarna het volledige aanslag- of tokkelpatroon terug — altijd in strakke loops van 1–2 maten!
        </li>
        <li>
          <strong>5. Slow motion (60%) &amp; “ghost singing”:</strong> Halveer het tempo bijna. Bij lastige inzetten vorm je de melodie één ronde geluidloos met je mond of denk je haar mee tijdens het spelen, neurie je de volgende ronde zachtjes mee en zing je daarna voluit.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Dagelijkse onafhankelijkheidsoefeningen</span>
        <span class="k-ratio-chip">Direct proberen</span>
      </div>
      <h4>6 gerichte coördinatie- &amp; onafhankelijkheidsoefeningen</h4>
      <p>
        Slechts 5–8 minuten met een of twee van deze oefeningen voordat je aan je repertoire begint, levert razendsnel onafhankelijkheid op — veel sneller dan eindeloos herhalen:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Oefening 1 – Praat- &amp; telcheck:</strong> Speel een soepele vierakkoordenprogressie (<code>I – V – vi – IV</code>) met een gelijkmatig slag- of pianopatroon terwijl je hardop een alinea voorleest of terugtelt van 20 naar 1. Regel: je groove mag geen millimeter wiebelen.
        </li>
        <li>
          <strong>Oefening 2 – Tel-1-anker:</strong> Speel elk akkoord één keer op tel 1 (als aangehouden hele noot) en zing het hele couplet over de open klank heen. Zo train je frasering, ademcontrole en vloeiende akkoordwisselingen zonder haast.
        </li>
        <li>
          <strong>Oefening 3 – Pedaaldrone-intonatie:</strong> Houd een open grondtoon + kwint als drone aan (<code>C3 + G3</code>) op je instrument terwijl je daarboven melodieën of intervallen zingt. Traint zuiverheid zonder afleiding van akkoordwisselingen.
        </li>
        <li>
          <strong>Oefening 4 – Anticiperen &amp; de “4-en”-valkuil:</strong> Pop- en soulzang valt vaak een halve tel <em>vroeger</em> in (op <code>4-en</code>) terwijl gitaar of piano strak op tel 1 wisselt. Tik gelijkmatige kwarten mee en zing frasen die precies op “en” beginnen.
        </li>
        <li>
          <strong>Oefening 5 – Bewegende bas vs. aangehouden zangtoon:</strong> Loop een eenvoudige baslijn (bijv. <code>C – F – G – C</code>) terwijl je stem één stabiele toon aanhoudt (<code>G</code>, kort een noon over F) — of draai het om: houd één vast akkoord aan en zing soepel toonladders op en neer.
        </li>
        <li>
          <strong>Oefening 6 – De 20-seconden-telefooncheck:</strong> Neem één korte loop op met je telefoon en luister die meteen terug. Luisteren zonder zelf te spelen legt weggevallen tellen of gehaast spel direct bloot.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Oefening 1: Groove om over te praten</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Oefening 3: Drone + melodie</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Oefening 4: Puls vs. anticipatie</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Oefening 5: Bewegende bas, vaste toon</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrumenttips &amp; veelgemaakte fouten</span>
        <span class="k-ratio-chip">Gitaar, piano &amp; stem</span>
      </div>
      <h4>Instrumentspecifieke tips die je weken frustratie besparen</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitaar: houd de slinger in beweging</strong>
          Je slaghand werkt als een ononderbroken metronoomslinger (<em>Neer – Op – Neer – Op</em>). Stop je onderarm nooit, zelfs niet bij rusten of gesyncopeerde zangopmaten — sla de snaren gewoon in de lucht over.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: bouw één ritme tegelijk op</strong>
          Begin puur met <em>grondtonen in de linkerhand op tel 1 + zingen</em>. Voeg daarna rustige drieklanken in de rechterhand toe op 1 en 3. Drukke achtsten-begeleidingen of tegenmelodieën komen pas helemaal aan het eind.
        </div>
        <div class="physics-fact-item">
          <strong>Transponeer voor een moeiteloos bereik</strong>
          Forceren op ongemakkelijke hoge zangnoten verstoort de handcoördinatie onmiddellijk. Aarzel nooit om een <strong>capo</strong> te plaatsen of ±2 halve tonen te transponeren, zodat je stem ontspannen draagt.
        </div>
        <div class="physics-fact-item">
          <strong>Plan je ademhaling als noten in</strong>
          Struikelen gebeurt vaak precies tussen zinnen in plaats van midden in een maat! Reserveer bewust één kwarttel om adem te halen vóór het refrein inzet, terwijl je instrument rustig doorgaat.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-bonustip:</strong> Probeer in de modules <strong>Solfège</strong> en <strong>Melodieën</strong> van Lauscher de doeltoon hardop te zingen <em>voordat</em> je op de toets tikt — zo koppel je gehoor, stem en handen tot één directe reflex.</p>
    </article>
  `;
},
  da: function renderSingAndPlayReferenceHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Hvorfor koordinering får dig til at snuble</span>
        <span class="k-ratio-chip">Autopilot &amp; fokus</span>
      </div>
      <h4>Hvorfor det føles så svært at synge og spille samtidig i starten</h4>
      <p>
        Når du spiller og synger samtidig, skal du holde en fælles puls. Dine <strong>hænder</strong> skal finde akkordgrebene og spille rytmen. Din <strong>stemme</strong> skal ramme tonerne og forme ordene. Det kan være svært at lære to <em>helt nye</em> mønstre på én gang. Øv dem først hver for sig.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sæt mindst én hånd på autopilot</strong>
          Øv akkompagnementet for sig, til du kan spille det uden at tænke over hver bevægelse. Så kan du bedre lytte til din sangstemme, mens du spiller.
        </div>
        <div class="physics-fact-item">
          <strong>Lås rytmen først, derefter tonehøjden</strong>
          Sig teksten i rytme, mens du spiller. Læg mærke til, hvor en stavelse falder mellem to slag. Kan du holde pulsen i hænderne, mens du siger den?
        </div>
        <div class="physics-fact-item">
          <strong>Syng først på »la« eller »du«</strong>
          Syng hele melodien på én stavelse. Så kan du koncentrere dig om tonehøjde og rytme. Syng derefter den samme frase med tekst.
        </div>
        <div class="physics-fact-item">
          <strong>Én fælles indre puls</strong>
          Markér pulsen med foden, eller brug en metronom. Lad <em>både</em> stemmen og hænderne følge den samme puls.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Effektiv øvning i 5 trin</span>
        <span class="k-ratio-chip">Fremgangsmåde</span>
      </div>
      <h4>En metode i fem trin til alle sange</h4>
      <p>
        Hvis du går i stå det samme sted hver gang, så begynd lige før den svære overgang. Prøv disse fem trin.
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Spil og tæl højt.</strong> Gentag det samme akkordmønster i et minut eller to. Kan du tælle til 20, mens du spiller? Hvis pulsen bliver ujævn, så øv akkompagnementet alene lidt endnu.
        </li>
        <li>
          <strong>2. Sig teksten i rytme.</strong> Spil akkorderne, mens du <strong>siger teksten uden melodi</strong>. Hvilke stavelser falder på slagene, og hvilke falder imellem?
        </li>
        <li>
          <strong>3. Find de steder, hvor stemme og hænder mødes.</strong> Sig højt, hvad du gør. Det kan f.eks. være <em>»Jeg spiller bastonen på ordet ‘nat’«</em> eller <em>»Jeg synger ‘fri’ på ‘og’ mellem 2 og 3«</em>.
        </li>
        <li>
          <strong>4. Gør akkompagnementet enklere, og gentag en eller to takter.</strong> Spil kun <strong>én akkord på første slag</strong>, mens du synger. Spil også på tredje slag, når det går sikkert. Prøv til sidst med hele rytmen. Bliv ved de samme takter, til du kan synge og spille på én gang.
        </li>
        <li>
          <strong>5. Sæt tempoet ned.</strong> Prøv med 60 % af det normale tempo. Spil først, mens du former ordene lydløst med munden. Nyn melodien næste gang. Syng så med tekst.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Daglige uafhængighedsøvelser</span>
        <span class="k-ratio-chip">Prøv nu</span>
      </div>
      <h4>6 målrettede koordinerings- &amp; uafhængighedsøvelser</h4>
      <p>
        Kun 5–8 minutter med én eller to af disse øvelser før du starter på repertoiret, bygger hurtigt uafhængighed – langt hurtigere end endeløs gentagelse:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Øvelse 1 – Hold pulsen, mens du taler.</strong> Spil en akkordfølge (<code>I – V – vi – IV</code>) med et jævnt rytmemønster på guitar eller klaver. Tæl samtidig baglæns fra 20 til 1. Hør efter, om tempoet ændrer sig.
        </li>
        <li>
          <strong>Øvelse 2 – Spil på første slag.</strong> Vælg en sang i 4/4 med én akkord i hver takt. Spil akkorden på første slag, og lad den klinge hele takten. Syng verset, og lyt efter, hvordan melodien bevæger sig over de lange akkorder.
        </li>
        <li>
          <strong>Øvelse 3 – Syng over en bordun.</strong> Hold grundtonen og kvinten (<code>C3 + G3</code>), mens du synger en melodi. Lyt til hver tone i forhold til de to faste toner.
        </li>
        <li>
          <strong>Øvelse 4 – Begynd mellem slagene.</strong> Lad stemmen begynde et halvt slag <em>før</em> akkordskiftet. Tæl »1 og 2 og 3 og 4 og«. Syng på <code>4-og</code>, og skift først akkord på næste 1-slag.
        </li>
        <li>
          <strong>Øvelse 5 – Hold tonen, mens bassen bevæger sig.</strong> Gentag en enkel baslinje (<code>C – F – G – C</code>), mens du synger et langt <code>G</code>. Hør, hvordan samklangen ændrer sig. Prøv så det omvendte. Hold en akkord, og syng en skala op og ned.
        </li>
        <li>
          <strong>Øvelse 6 – Optag 20 sekunder.</strong> Optag en kort passage på mobilen. Lyt til optagelsen, og klap pulsen. Er der steder, hvor du springer et slag over eller sætter tempoet op?
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Øvelse 1: Groove at snakke over</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Øvelse 3: Bordun + melodi</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Øvelse 4: Puls vs. foregribelse</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Øvelse 5: Bevægelig bas, fast tone</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrumenttips &amp; almindelige fejl</span>
        <span class="k-ratio-chip">Guitar, klaver &amp; stemme</span>
      </div>
      <h4>Sådan øver du med guitar, klaver og stemme</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitar – hold hånden i bevægelse</strong>
          Lad hånden følge pulsen (<em>ned – op – ned – op</em>). Når guitaren har pause, kan du fortsætte bevægelsen uden at ramme strengene.
        </div>
        <div class="physics-fact-item">
          <strong>Klaver: byg én rytme ad gangen</strong>
          Syng, mens du spiller <em>grundtonen i venstre hånd på første slag</em>. Tilføj derefter treklange i højre hånd på slag 1 og 3. Vent med ottendedelsrytmer og modmelodier, til du kan holde pulsen.
        </div>
        <div class="physics-fact-item">
          <strong>Vælg en toneart, der passer til din stemme</strong>
          Prøv sangens højeste og dybeste toner. Kan du synge begge dele uden at spænde? Prøv ellers at flytte sangen en eller to halvtoner op eller ned. På guitar kan du bruge en <strong>capo</strong> til at hæve tonearten med de samme greb.
        </div>
        <div class="physics-fact-item">
          <strong>Planlæg, hvor du vil trække vejret</strong>
          Markér en vejrtrækningspause i teksten, f.eks. lige før omkvædet. Øv overgangen langsomt, og lad hænderne holde pulsen, mens du trækker vejret.
        </div>
      </div>
      <p class="k-tip"><strong>Prøv i Lauscher:</strong> I <strong>Solfège</strong> og <strong>Melodier</strong> kan du synge den tone, du forventer at høre, <em>før</em> du trykker på tangenten. Sammenlign det, du sang, med det, du hører.</p>
    </article>
  `;
},
  no: function renderSingAndPlayReferenceHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Hvorfor koordinering får deg til å snuble</span>
        <span class="k-ratio-chip">Autopilot &amp; fokus</span>
      </div>
      <h4>Hvorfor det kjennes så vrient å synge og spille samtidig i starten</h4>
      <p>
        I det øyeblikket du spiller og synger samtidig, deler to helt ulike systemer nøyaktig den samme pulsen: <strong>hendene</strong> dine (muskelminne, akkordgrep, anslag) og <strong>stemmen</strong> din (pust, tonehøyde, tekst). Arbeidsminnet kan rett og slett ikke styre to <em>helt nye</em> mønstre samtidig.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sett minst én hånd på autopilot</strong>
          Hver gang stemme og hender kolliderer, styrer hjernen begge aktivt ennå. Løsning: øv akkompagnementet (eller sanglinjen) til det går av seg selv, som å gå i en trapp.
        </div>
        <div class="physics-fact-item">
          <strong>Lås rytmen først, deretter tonehøyden</strong>
          De fleste stopp er rytmiske, ikke sure toner! Så snart en stavelse faller mellom to slag eller tangentanslag, stanser hendene – med mindre begge rytmene først er samkjørt.
        </div>
        <div class="physics-fact-item">
          <strong>Nynn først på «La» eller «Du»</strong>
          Å huske sangtekst tar enorm hjernekapasitet. Ved å nynne melodien på én nøytral stavelse først frigjør du oppmerksomhet til ren tonehøyde og groove.
        </div>
        <div class="physics-fact-item">
          <strong>Én felles indre puls</strong>
          La en rolig tikkende fot eller en metronom være sjefen – stemmen jager ikke hånden, og hånden venter ikke på stemmen; <em>begge</em> hekter seg på slaget.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Effektiv øving i 5 steg</span>
        <span class="k-ratio-chip">Fremgangsmåte</span>
      </div>
      <h4>Den utprøvde 5-stegsmetoden for enhver låt</h4>
      <p>
        I stedet for alltid å starte fra takt 1 og snuble over den samme overgangen hver gang, deler du koordineringen kort opp i fem målrettede steg:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Pratetesten (automatiser hendene):</strong> Spill bare grooven eller akkordmønsteret i loop i 1–2 minutter, til du kan telle høyt til 20 eller småprate rolig samtidig. Hakker hånden mens du snakker, gi instrumentet 5 minutter alene først.
        </li>
        <li>
          <strong>2. Snakk teksten i rytmen:</strong> Slå an akkordene mens du <strong>sier teksten stramt i takt</strong> på én behagelig taletone. Når sangmelodien er borte, kjenner du straks hvilke stavelser som faller på slaget og hvilke som ligger imellom.
        </li>
        <li>
          <strong>3. Marker fysiske ankerpunkter:</strong> Finn nøyaktige møtepunkter: <em>«Basstommelen treffer på ordet ‘natt’»</em> eller <em>«‘fri’ faller akkurat på oppslaget mellom 2 og 3.»</em> Hjernen koordinerer uanstrengt rundt konkrete anker!
        </li>
        <li>
          <strong>4. Ribb ned akkordene &amp; loop 1–2 takter:</strong> Begynn bokstavelig talt med <strong>ett akkordslag på slag 1</strong> og syng fritt over. Når det sitter støtt, legg til slag 3 og hent så tilbake hele slag- eller klimpremønsteret – alltid i stramme looper på 1–2 takter!
        </li>
        <li>
          <strong>5. Sakte film (60 %) &amp; «spøkelsessang»:</strong> Halver nesten tempoet. Ved vriene innsatser former du melodien lydløst med munnen én runde mens du spiller, nynner den lavt i neste runde og synger deretter ut for fullt.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Daglige uavhengighetsøvelser</span>
        <span class="k-ratio-chip">Prøv nå</span>
      </div>
      <h4>6 målrettede koordinerings- &amp; uavhengighetsøvelser</h4>
      <p>
        Bare 5–8 minutter med én eller to av disse øvelsene før du starter på repertoaret, bygger raskt uavhengighet – langt raskere enn endeløs gjentakelse:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Øvelse 1 – Prate- &amp; tellesjekk:</strong> Spill en myk fireakkordsprogresjon (<code>I – V – vi – IV</code>) med jevnt gitar- eller pianomønster mens du leser høyt et avsnitt eller teller baklengs fra 20 til 1. Regel: grooven får ikke vingle en millimeter.
        </li>
        <li>
          <strong>Øvelse 2 – Slag-1-anker:</strong> Spill hver akkord én gang på slag 1 (som holdt helnote) og syng hele verset over den åpne klangen. Slik trener du frasering, pustekontroll og myke akkordskifter uten hastverk.
        </li>
        <li>
          <strong>Øvelse 3 – Bordun-intonasjon:</strong> Hold en åpen grunntone + kvint som bordun (<code>C3 + G3</code>) på instrumentet mens du synger melodier eller intervaller over. Trener renhet uten forstyrrelse fra akkordskifter.
        </li>
        <li>
          <strong>Øvelse 4 – Foregripelse &amp; «4-og»-fellen:</strong> Pop- og soulvokal kommer ofte inn et halvt slag <em>tidligere</em> (på <code>4-og</code>) mens gitar eller piano skifter stramt på slag 1. Klapp jevne fjerdedeler og syng fraser som starter nøyaktig på «og».
        </li>
        <li>
          <strong>Øvelse 5 – Bevegelig bass vs. holdt sangtone:</strong> Loop en enkel basslinje (f.eks. <code>C – F – G – C</code>) mens stemmen holder én stødig tone (<code>G</code>, kort en none over F) – eller snu det: hold én fast akkord og syng skalaer mykt opp og ned.
        </li>
        <li>
          <strong>Øvelse 6 – 20-sekunders mobilsjekk:</strong> Ta opp én kort loop på mobilen og lytt rett tilbake. Å lytte uten å spille selv avslører straks tapte slag eller jagende tempo.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Øvelse 1: Groove å prate over</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Øvelse 3: Bordun + melodi</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Øvelse 4: Puls vs. foregripelse</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Øvelse 5: Bevegelig bass, fast tone</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrumenttips &amp; vanlige feil</span>
        <span class="k-ratio-chip">Gitar, piano &amp; stemme</span>
      </div>
      <h4>Instrumentspesifikke tips som sparer deg for uker med frustrasjon</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitar: hold pendelen i gang</strong>
          Slaghånden fungerer som en uavbrutt metronompendel (<em>Ned – Opp – Ned – Opp</em>). Stopp aldri underarmen, heller ikke ved pauser eller synkoperte sangopptakter – bare hopp over strengene i luften.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: bygg én rytme av gangen</strong>
          Start rent med <em>grunntoner i venstre hånd på slag 1 + sang</em>. Legg så til rolige treklanger i høyre hånd på 1 og 3. Travle åttendedelskomp eller motmelodier kommer helt til slutt.
        </div>
        <div class="physics-fact-item">
          <strong>Transponer til et behagelig leie</strong>
          Å presse seg opp til ubehagelig høye sangtoner ødelegger håndkoordineringen umiddelbart. Ikke nøl med å sette på en <strong>kapo</strong> eller transponere ±2 halvtoner så stemmen bærer avspent.
        </div>
        <div class="physics-fact-item">
          <strong>Planlegg pusten som noter</strong>
          Man snubler ofte akkurat mellom setninger i stedet for midt i en takt! Sett bevisst av ett fjerdedelsslag til å puste før refrenget begynner, mens instrumentet går rolig videre.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-bonustips:</strong> Prøv i øvelsene <strong>Solfège</strong> og <strong>Melodier</strong> i Lauscher å synge måltonen høyt <em>før</em> du trykker på tangenten – slik kobler du øre, stemme og hender til én direkte refleks.</p>
    </article>
  `;
},
  fr: function renderSingAndPlayReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Pourquoi la coordination coince au début</span>
        <span class="k-ratio-chip">Pilote automatique &amp; Focus</span>
      </div>
      <h4>Pourquoi chanter en s’accompagnant semble si difficile au départ</h4>
      <p>
        À la seconde où tu joues et chantes ensemble, deux systèmes totalement indépendants se partagent exactement le même tempo : tes <strong>mains</strong> (mémoire motrice, positions d’accords, battement) et ta <strong>voix</strong> (souffle, justesse, paroles). La mémoire de travail ne peut tout simplement pas piloter à la loupe deux nouveautés à la fois.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Mets au moins une partie en pilote automatique</strong>
          Dès que voix et mains s’entrechoquent, ton cerveau dirige encore activement les deux. Solution : répète l’accompagnement (ou la ligne vocale) jusqu’à ce qu’il coule tout seul comme monter un escalier.
        </div>
        <div class="physics-fact-item">
          <strong>Verrouille le rythme avant les notes</strong>
          La plupart des blocages sont rythmiques, pas mélodiques ! Quand une syllabe tombe entre deux frappes, les mains figent — tant que les deux rythmes n’ont pas été alignés clairement.
        </div>
        <div class="physics-fact-item">
          <strong>Fredonne d’abord sur « La » ou « Dou »</strong>
          Mémoriser un texte consomme une énergie mentale énorme. Fredonner l’air sur une seule syllabe neutre libère aussitôt de l’attention pour la justesse et le groove.
        </div>
        <div class="physics-fact-item">
          <strong>Une seule pulsation interne partagée</strong>
          Laisse un léger battement de pied ou un métronome commander — ta voix ne court pas après tes mains et tes mains n’attendent pas la voix ; <em>les deux</em> répondent au même temps.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Travailler efficacement en 5 étapes</span>
        <span class="k-ratio-chip">Méthode pas à pas</span>
      </div>
      <h4>La routine éprouvée en 5 étapes pour n’importe quel morceau</h4>
      <p>
        Au lieu de tout reprendre de la mesure 1 et de trébucher toujours au même passage, décompose brièvement la coordination en cinq étapes ciblées :
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Le test de la conversation (Automatiser les mains) :</strong> Tourne en boucle ton accompagnement 1–2 minutes jusqu’à pouvoir compter à voix haute jusqu’à 20 ou discuter calmement par-dessus. Si tes mains accrochent quand tu parles, offre 5 minutes d’instrument seul en plus.
        </li>
        <li>
          <strong>2. Parler le texte en rythme :</strong> Joue tes accords tout en <strong>scandant les paroles strictement en mesure</strong> sur une hauteur parlée confortable. Enlever la mélodie révèle aussitôt quelles syllabes tombent sur les temps vs entre les coups.
        </li>
        <li>
          <strong>3. Repérer les points de rencontre physiques :</strong> Note les repères exacts : <em>« Le pouce joue la basse sur le mot “nuit” »</em> ou <em>« “libre” tombe sur le retour entre 2 et 3 »</em>. Le cerveau se synchronise sans effort sur des repères concrets !
        </li>
        <li>
          <strong>4. Alléger les accords &amp; Boucler 1–2 mesures :</strong> Commence par littéralement <strong>un seul accord plaqué sur le Temps 1</strong> en chantant librement par-dessus. Une fois solide, ajoute le Temps 3, puis réintroduis la rythmique complète — toujours en petites boucles de 1–2 mesures !
        </li>
        <li>
          <strong>5. Ralenti (60 %) &amp; « Chant fantôme » :</strong> Divise presque le tempo par deux. Sur les départs pièges, articule silencieusement ou pense la mélodie durant un tour d’accompagnement, fredonne au tour suivant, puis chante franchement.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Exercices quotidiens d’indépendance</span>
        <span class="k-ratio-chip">À essayer maintenant</span>
      </div>
      <h4>6 exercices ciblés de coordination &amp; d’indépendance</h4>
      <p>
        Cinq à huit minutes avec un ou deux de ces exercices avant ton répertoire débloquent l’indépendance bien plus vite que de répéter en force :
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Exercice 1 – Test Parler &amp; Compter :</strong> Joue une suite fluide à quatre accords (<code>I – V – vi – IV</code>) sur un groove régulier tout en lisant un court texte à voix haute ou en comptant à rebours de 20 à 1. Règle : le groove ne doit pas bouger d’un millimètre.
        </li>
        <li>
          <strong>Exercice 2 – Accords ronds sur le Temps 1 :</strong> Joue chaque accord une seule fois sur le Temps 1 (tenu en ronde) et chante tout le couplet dans cette résonance ouverte. Développe phrasé, gestion du souffle et changements d’accords sans précipitation.
        </li>
        <li>
          <strong>Exercice 3 – Bourdon fixe à la quinte :</strong> Tiens un bourdon simple fondamentale + quinte (<code>Do3 + Sol3</code>) à l’instrument tout en chantant mélodies ou intervalles au-dessus. Travaille l’oreille sans charger la main gauche.
        </li>
        <li>
          <strong>Exercice 4 – Anticipations &amp; Piège du « 4-et » :</strong> En pop et soul, le chant démarre souvent un demi-temps en <em>avance</em> (sur le <code>4-et</code>) tandis que guitare ou piano change proprement sur le Temps 1. Marque des noires égales pendant que la voix démarre pile sur « et ».
        </li>
        <li>
          <strong>Exercice 5 – Basse mobile vs Note chantée tenue :</strong> Fais marcher une ligne de basse simple (ex. <code>Do – Fa – Sol – Do</code>) pendant que la voix tient une note stable (<code>Sol</code>, brièvement une neuvième sur Fa) — ou inversement : tiens un accord fixe tout en chantant la gamme.
        </li>
        <li>
          <strong>Exercice 6 – Le contrôle téléphone de 20 secondes :</strong> Enregistre une courte boucle au smartphone et réécoute tout de suite. Écouter de l’extérieur révèle immédiatement les temps manqués ou les accélérations.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ex. 1 : Groove pour parler par-dessus</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Ex. 3 : Bourdon + Mélodie</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Ex. 4 : Temps vs Anticipation</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Ex. 5 : Basse mobile, note tenue</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Astuces d’instrument &amp; Pièges courants</span>
        <span class="k-ratio-chip">Guitare, Piano &amp; Voix</span>
      </div>
      <h4>Conseils ciblés pour gagner des semaines d’effort</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitare : garde le pendule en mouvement</strong>
          Ton avant-bras droit est un métronome ininterrompu (<em>Bas – Haut – Bas – Haut</em>). Même pendant les silences ou syncopes vocales, n’arrête jamais le bras — effleure simplement au-dessus des cordes à vide.
        </div>
        <div class="physics-fact-item">
          <strong>Piano : superpose un rythme à la fois</strong>
          Commence uniquement avec <em>fondamentales main gauche sur le Temps 1 + chant</em>. Ajoute ensuite des accords calmes à droite sur 1 et 3. Les arpèges serrés ou contre-chants n’arrivent qu’à la toute fin.
        </div>
        <div class="physics-fact-item">
          <strong>Transpose dans ta tessiture de confort</strong>
          Forcer sur des aigus inconfortables détruit aussitôt la coordination des mains. N’hésite jamais à poser un <strong>capodastre</strong> ou transposer de ±2 demi-tons pour que la voix coule avec aisance.
        </div>
        <div class="physics-fact-item">
          <strong>Programme tes respirations comme des notes</strong>
          Les accrocs surviennent souvent entre deux phrases plutôt qu’en milieu de mesure ! Réserve consciemment une respiration sur un quart de temps avant le refrain pendant que l’instrument déroule tranquillement.
        </div>
      </div>
      <p class="k-tip"><strong>Astuce bonus Lauscher :</strong> Dans les modules <strong>Solfège</strong> et <strong>Mélodies</strong> de Lauscher, essaie de chanter à voix haute la note cherchée <em>avant</em> d’appuyer sur la touche — tu relies ainsi oreille, voix et doigts en un seul réflexe.</p>
    </article>
  `;
},
  es: function renderSingAndPlayReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Por qué la coordinación se atasca al principio</span>
        <span class="k-ratio-chip">Piloto automático &amp; foco</span>
      </div>
      <h4>Por qué cantar acompañándose parece tan difícil al principio</h4>
      <p>
        En el momento en que tocas y cantas a la vez, dos sistemas totalmente independientes comparten exactamente el mismo tempo: tus <strong>manos</strong> (memoria motora, posiciones de acordes, rasgueo) y tu <strong>voz</strong> (respiración, afinación, letra). La memoria de trabajo simplemente no puede controlar con lupa dos novedades a la vez.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Pon al menos una parte en piloto automático</strong>
          Mientras voz y manos choquen, tu cerebro sigue dirigiendo activamente ambas. Solución: repite el acompañamiento (o la línea vocal) hasta que fluya solo, como subir una escalera.
        </div>
        <div class="physics-fact-item">
          <strong>Asegura el ritmo antes que las notas</strong>
          ¡La mayoría de los bloqueos son rítmicos, no melódicos! Cuando una sílaba cae entre dos golpes, las manos se congelan, mientras ambos ritmos no se hayan alineado con claridad.
        </div>
        <div class="physics-fact-item">
          <strong>Tararea primero con «La» o «Du»</strong>
          Memorizar una letra consume una energía mental enorme. Tararear la melodía con una sola sílaba neutra libera al instante atención para la afinación y el groove.
        </div>
        <div class="physics-fact-item">
          <strong>Un solo pulso interno compartido</strong>
          Deja que un ligero golpe de pie o un metrónomo mande: tu voz no corre detrás de tus manos y tus manos no esperan a la voz; <em>ambas</em> responden al mismo tiempo.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Practicar con eficacia en 5 pasos</span>
        <span class="k-ratio-chip">Método paso a paso</span>
      </div>
      <h4>La rutina probada en 5 pasos para cualquier canción</h4>
      <p>
        En lugar de empezar siempre desde el compás 1 y tropezar en el mismo pasaje, descompón brevemente la coordinación en cinco pasos concretos:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. La prueba de la conversación (automatizar las manos):</strong> Repite en bucle tu acompañamiento 1–2 minutos hasta poder contar en voz alta hasta 20 o charlar tranquilamente por encima. Si tus manos se traban al hablar, regálate 5 minutos más de instrumento solo.
        </li>
        <li>
          <strong>2. Decir la letra a ritmo:</strong> Toca tus acordes mientras <strong>recitas la letra estrictamente a compás</strong> en una altura hablada cómoda. Quitar la melodía revela al instante qué sílabas caen en los tiempos y cuáles entre los golpes.
        </li>
        <li>
          <strong>3. Localizar los puntos de encuentro físicos:</strong> Anota referencias exactas: <em>«El pulgar toca el bajo en la palabra “noche”»</em> o <em>«“libre” cae en el rasgueo hacia arriba entre 2 y 3»</em>. ¡El cerebro se sincroniza sin esfuerzo con referencias concretas!
        </li>
        <li>
          <strong>4. Aligerar los acordes &amp; repetir 1–2 compases en bucle:</strong> Empieza literalmente con <strong>un solo acorde plaqué en el tiempo 1</strong> mientras cantas libremente por encima. Cuando sea sólido, añade el tiempo 3 y luego vuelve a introducir el ritmo completo, ¡siempre en pequeños bucles de 1–2 compases!
        </li>
        <li>
          <strong>5. Cámara lenta (60 %) &amp; «canto fantasma»:</strong> Reduce el tempo casi a la mitad. En las entradas difíciles, articula en silencio o piensa la melodía durante una vuelta de acompañamiento, tararéala en la siguiente y luego cántala con decisión.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Ejercicios diarios de independencia</span>
        <span class="k-ratio-chip">Para probar ahora</span>
      </div>
      <h4>6 ejercicios concretos de coordinación &amp; independencia</h4>
      <p>
        De cinco a ocho minutos con uno o dos de estos ejercicios antes de tu repertorio desbloquean la independencia mucho más rápido que repetir a la fuerza:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Ejercicio 1 – Prueba de hablar &amp; contar:</strong> Toca una progresión fluida de cuatro acordes (<code>I – V – vi – IV</code>) con un groove regular mientras lees en voz alta un texto breve o cuentas hacia atrás de 20 a 1. Regla: el groove no debe moverse ni un milímetro.
        </li>
        <li>
          <strong>Ejercicio 2 – Acordes redondos en el tiempo 1:</strong> Toca cada acorde una sola vez en el tiempo 1 (tenido como redonda) y canta toda la estrofa en esa resonancia abierta. Desarrolla el fraseo, la gestión de la respiración y los cambios de acorde sin prisas.
        </li>
        <li>
          <strong>Ejercicio 3 – Bordón fijo de quinta:</strong> Mantén en el instrumento un bordón sencillo de fundamental + quinta (<code>Do3 + Sol3</code>) mientras cantas melodías o intervalos por encima. Trabaja el oído sin cargar la mano izquierda.
        </li>
        <li>
          <strong>Ejercicio 4 – Anticipaciones &amp; la trampa del «4-y»:</strong> En el pop y el soul, el canto suele empezar medio tiempo <em>antes</em> (en el <code>4-y</code>) mientras la guitarra o el piano cambian limpiamente en el tiempo 1. Marca negras regulares mientras la voz entra justo en la «y».
        </li>
        <li>
          <strong>Ejercicio 5 – Bajo en movimiento vs. nota cantada tenida:</strong> Haz caminar una línea de bajo sencilla (p. ej., <code>Do – Fa – Sol – Do</code>) mientras la voz mantiene una nota estable (<code>Sol</code>, que sobre Fa suena un momento como novena), o al revés: mantén un acorde fijo mientras cantas la escala.
        </li>
        <li>
          <strong>Ejercicio 6 – El control de 20 segundos con el móvil:</strong> Graba un bucle corto con el móvil y escúchalo enseguida. Escuchar desde fuera revela al instante los tiempos perdidos o las aceleraciones.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ej. 1: groove para hablar por encima</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Ej. 3: bordón + melodía</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Ej. 4: tiempo vs. anticipación</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Ej. 5: bajo en movimiento, nota tenida</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Trucos por instrumento &amp; errores frecuentes</span>
        <span class="k-ratio-chip">Guitarra, piano &amp; voz</span>
      </div>
      <h4>Consejos concretos para ahorrarte semanas de esfuerzo</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitarra: mantén el péndulo en movimiento</strong>
          Tu antebrazo derecho es un metrónomo ininterrumpido (<em>abajo – arriba – abajo – arriba</em>). Incluso durante los silencios o las síncopas vocales, no detengas nunca el brazo: pasa simplemente por encima de las cuerdas sin tocarlas.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: superpón un ritmo cada vez</strong>
          Empieza solo con <em>fundamentales en la mano izquierda en el tiempo 1 + canto</em>. Después añade acordes tranquilos con la derecha en 1 y 3. Los arpegios cerrados o los contracantos llegan solo al final.
        </div>
        <div class="physics-fact-item">
          <strong>Transporta a tu tesitura cómoda</strong>
          Forzar agudos incómodos destruye al instante la coordinación de las manos. No dudes nunca en poner una <strong>cejilla</strong> o transportar ±2 semitonos para que la voz fluya con soltura.
        </div>
        <div class="physics-fact-item">
          <strong>Programa tus respiraciones como si fueran notas</strong>
          ¡Los tropiezos suelen ocurrir entre dos frases y no en medio del compás! Reserva conscientemente una respiración de un cuarto de tiempo antes del estribillo mientras el instrumento sigue tranquilamente.
        </div>
      </div>
      <p class="k-tip"><strong>Truco extra de Lauscher:</strong> En los módulos <strong>Solfeo</strong> y <strong>Melodías</strong> de Lauscher, intenta cantar en voz alta la nota buscada <em>antes</em> de pulsar la tecla: así unes oído, voz y dedos en un solo reflejo.</p>
    </article>
  `;
},
  it: function renderSingAndPlayReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Perché all’inizio la coordinazione si inceppa</span>
        <span class="k-ratio-chip">Pilota automatico &amp; focus</span>
      </div>
      <h4>Perché cantare accompagnandosi sembra così difficile all’inizio</h4>
      <p>
        Nel momento in cui suoni e canti insieme, due sistemi del tutto indipendenti condividono esattamente lo stesso tempo: le tue <strong>mani</strong> (memoria motoria, posizioni degli accordi, strumming) e la tua <strong>voce</strong> (respiro, intonazione, testo). La memoria di lavoro semplicemente non riesce a controllare con la lente d’ingrandimento due novità nello stesso istante.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Metti almeno una parte con il pilota automatico</strong>
          Finché voce e mani si intralciano, il tuo cervello sta ancora dirigendo attivamente entrambe. Soluzione: ripeti l’accompagnamento (o la linea vocale) finché scorre da solo, come salire le scale.
        </div>
        <div class="physics-fact-item">
          <strong>Metti al sicuro il ritmo prima delle note</strong>
          La maggior parte dei blocchi è ritmica, non melodico! Quando una sillaba cade tra due battiti, le mani si congelano finché i due ritmi non vengono allineati con chiarezza.
        </div>
        <div class="physics-fact-item">
          <strong>Canticchia prima con «La» o «Du»</strong>
          Ricordare un testo assorbe un’energia mentale enorme. Canticchiare la melodia su una sola sillaba neutra libera subito attenzione per l’intonazione e il groove.
        </div>
        <div class="physics-fact-item">
          <strong>Una sola pulsazione interna condivisa</strong>
          Lascia che comandi un leggero battito di piede o un metronomo: la voce non rincorre le mani e le mani non aspettano la voce; <em>entrambe</em> rispondono allo stesso battito.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Esercitarsi con metodo in 5 passi</span>
        <span class="k-ratio-chip">Metodo passo passo</span>
      </div>
      <h4>La routine collaudata in 5 passi per qualsiasi canzone</h4>
      <p>
        Invece di ripartire sempre dalla battuta 1 e inciampare nello stesso punto, scomponi brevemente la coordinazione in cinque passaggi concreti:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. La prova della conversazione (automatizzare le mani):</strong> Ripeti in loop l’accompagnamento per 1–2 minuti finché riesci a contare a voce alta fino a 20 o a chiacchierare tranquillamente sopra. Se le mani si bloccano mentre parli, regalati altri 5 minuti di solo strumento.
        </li>
        <li>
          <strong>2. Recitare il testo a ritmo:</strong> Suona i tuoi accordi mentre <strong>reciti il testo rigorosamente a tempo</strong> su una normale altezza parlata. Togliere la melodia rivela subito quali sillabe cadono sui battiti e quali tra un colpo e l’altro.
        </li>
        <li>
          <strong>3. Individuare i punti d’incontro fisici:</strong> Segna riferimenti precisi: <em>«Il pollice suona il basso sulla parola “notte”»</em> oppure <em>«“libero” cade sulla pennata in su tra 2 e 3»</em>. Il cervello si sincronizza senza fatica su appigli concreti!
        </li>
        <li>
          <strong>4. Alleggerire gli accordi &amp; mandare in loop 1–2 battute:</strong> Inizia letteralmente con <strong>un solo accordo tenuto sul battere del 1</strong> mentre canti liberamente sopra. Quando è solido, aggiungi il battito 3 e poi reinserisci il ritmo completo, sempre su piccoli loop di 1–2 battute!
        </li>
        <li>
          <strong>5. Rallentatore (60%) &amp; «canto fantasma»:</strong> Riduci il tempo quasi a metà. Sugli attacchi difficili, articola in silenzio o pensa la melodia per un giro di accompagnamento, canticchiala al giro seguente e poi cantala con decisione.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Esercizi quotidiani di indipendenza</span>
        <span class="k-ratio-chip">Da provare subito</span>
      </div>
      <h4>6 esercizi concreti di coordinazione &amp; indipendenza</h4>
      <p>
        Cinque o otto minuti con uno o due di questi esercizi prima del tuo repertorio sbloccano l’indipendenza molto più in fretta del ripetere a forza:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Esercizio 1 – Prova del parlare &amp; contare:</strong> Suona una progressione scorrevole di quattro accordi (<code>I – V – vi – IV</code>) con un groove regolare mentre leggi a voce alta un breve testo o conti alla rovescia da 20 a 1. Regola: il groove non deve spostarsi di un millimetro.
        </li>
        <li>
          <strong>Esercizio 2 – Accordi in semibrevi sul battere del 1:</strong> Suona ogni accordo una sola volta sul battito 1 (tenuto come semibreve) e canta l’intera strofa su quella risonanza aperta. Sviluppa il fraseggio, la gestione del fiato e i cambi d’accordo senza fretta.
        </li>
        <li>
          <strong>Esercizio 3 – Bordone fisso di quinta:</strong> Mantieni sullo strumento un semplice bordone di fondamentale + quinta (<code>Do3 + Sol3</code>) mentre canti melodie o intervalli sopra. Allena l’orecchio senza affaticare la mano sinistra.
        </li>
        <li>
          <strong>Esercizio 4 – Anticipi &amp; la trappola del «4-e»:</strong> Nel pop e nel soul, la voce inizia spesso mezzo battito <em>prima</em> (sul levare del <code>4-e</code>) mentre chitarra o pianoforte cambiano puliti sul battere del 1. Batti semiminime regolari mentre la voce entra esattamente sulla «e».
        </li>
        <li>
          <strong>Esercizio 5 – Basso in movimento vs. nota cantata tenuta:</strong> Fai camminare una semplice linea di basso (ad es. <code>Do – Fa – Sol – Do</code>) mentre la voce tiene ferma una nota (<code>Sol</code>, che su Fa diventa per un attimo una nona), oppure viceversa: tieni un accordo fisso mentre canti la scala.
        </li>
        <li>
          <strong>Esercizio 6 – Il controllo di 20 secondi con lo smartphone:</strong> Registra un breve loop con il telefono e riascoltalo subito. Ascoltarti dall’esterno rivela all’istante i battiti persi o le accelerazioni.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Es. 1: groove su cui parlare sopra</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Es. 3: bordone + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Es. 4: battere vs. anticipo</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Es. 5: basso in movimento, nota tenuta</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Trucchi per strumento &amp; errori frequenti</span>
        <span class="k-ratio-chip">Chitarra, pianoforte &amp; voce</span>
      </div>
      <h4>Consigli pratici per risparmiarti settimane di fatica</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Chitarra: tieni il pendolo in movimento</strong>
          Il tuo avambraccio destro è un metronomo ininterrotto (<em>giù – su – giù – su</em>). Anche durante le pause o le sincopi vocali, non fermare mai il braccio: passa semplicemente sopra le corde senza toccarle.
        </div>
        <div class="physics-fact-item">
          <strong>Pianoforte: aggiungi un ritmo alla volta</strong>
          Inizia solo con <em>fondamentali alla mano sinistra sul battito 1 + canto</em>. Poi aggiungi accordi tranquilli alla mano destra su 1 e 3. Arpeggi fitti o controcanti arrivano solo alla fine.
        </div>
        <div class="physics-fact-item">
          <strong>Trasporta nella tua tessitura comoda</strong>
          Sforzare acuti scomodi distrugge all’istante la coordinazione delle mani. Non esitare mai a usare un <strong>capotasto</strong> o a trasportare di ±2 semitoni perché la voce scorra con naturalezza.
        </div>
        <div class="physics-fact-item">
          <strong>Programma i respiri come se fossero note</strong>
          Gli inciampi accadono quasi sempre tra due frasi e non a metà battuta! Riserva consapevolmente un respiro di un quarto prima del ritornello mentre lo strumento prosegue tranquillo.
        </div>
      </div>
      <p class="k-tip"><strong>Trucco extra di Lauscher:</strong> Nei moduli <strong>Solfeggio</strong> e <strong>Melodie</strong> di Lauscher, prova a cantare a voce alta la nota cercata <em>prima</em> di premere il tasto: così unisci orecchio, voce e dita in un unico riflesso.</p>
    </article>
  `;
},
  pl: function renderSingAndPlayReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Dlaczego rozjeżdża się koordynacja</span>
        <span class="k-ratio-chip">Autopilot i skupienie</span>
      </div>
      <h4>Dlaczego granie i śpiewanie naraz bywa na początku tak trudne</h4>
      <p>
        Kiedy grasz i śpiewasz jednocześnie, dwa zupełnie różne układy dzielą ten sam czas: <strong>ręce</strong> (pamięć ruchowa, chwyty akordów, bicie) oraz <strong>głos</strong> (oddech, intonacja, tekst). Pamięć robocza mózgu nie potrafi świadomie kontrolować dwóch <em>nowych</em> czynności jednocześnie.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Przełącz przynajmniej ręce na autopilota</strong>
          Jeśli głos i dłonie sobie przeszkadzają, mózg wciąż pilnuje obu naraz. Rozwiązanie: doprowadź akompaniament (lub linię wokalną) do nawyku równie swobodnego jak chodzenie po schodach.
        </div>
        <div class="physics-fact-item">
          <strong>Opanuj rytm przed dźwiękami</strong>
          Większość zacięć wynika z rytmu, nie ze złych dźwięków! Gdy sylaba tekstu wypada pomiędzy uderzeniami ręki, dłoń zatrzymuje się odruchowo — dopóki oba rytmy nie zazębią się w czasie.
        </div>
        <div class="physics-fact-item">
          <strong>Nuć na „La” albo „Du” na start</strong>
          Przypominanie sobie słów pożera mnóstwo uwagi. Prześpiewanie melodii na jednej neutralnej sylabie uwalnia głowę dla stroju i groovu.
        </div>
        <div class="physics-fact-item">
          <strong>Jeden wspólny wewnętrzny metronom</strong>
          Niech równe przytupywanie stopą wyznacza prawo — ani głos nie goni rąk, ani ręce nie czekają na głos: <em>oboje</em> podążają za wspólnym pulsem.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Skuteczny plan 5 kroków</span>
        <span class="k-ratio-chip">Metoda krok po kroku</span>
      </div>
      <h4>Sprawdzony schemat 5 kroków do każdego utworu</h4>
      <p>
        Zamiast zaczynać wciąż od początku i potykać się zawsze na tej samej zwrotce, rozbij koordynację na pięć konkretnych etapów:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Test rozmowy (zautomatyzuj ręce):</strong> Zapętl akordy lub bicie na 1–2 minuty i spróbuj jednocześnie liczyć głośno do 20 albo rozmawiać. Jeśli dłonie się plączą — poświęć im jeszcze 5 minut solo.
        </li>
        <li>
          <strong>2. Mów tekst ściśle w rytmie:</strong> Graj akompaniament i <strong>wyraźnie wymawiaj słowa w rytmie</strong> piosenki bez melodii (na jednym wygodnym dźwięku). Bez melodii błyskawicznie poczujesz, które sylaby padają na miarę, a które między uderzeniami.
        </li>
        <li>
          <strong>3. Zaznacz fizyczne punkty styku:</strong> Wyznacz konkretne kotwice: <em>„Bas lewej ręki wchodzi równo na słowo noc”</em> albo <em>„słowo wiatr trafia na ruch kostką w górę między 2 a 3”</em>. Mózg momentalnie porządkuje się wokół takich punktów!
        </li>
        <li>
          <strong>4. Uprość akompaniament i zapętl 1–2 takty:</strong> Najpierw zagraj dokładnie <strong>jedno uderzenie na „raz”</strong> w takcie i śpiewaj swobodnie powyżej. Następnie dodaj trzecią miarę, a na końcu pełne bicie lub arpeggio — zawsze w krótkich pętlach 1–2 taktów!
        </li>
        <li>
          <strong>5. Zwolnienie (60%) i „śpiew w myślach”:</strong> Zmniejsz tempo niemal o połowę. Na trudnych wejściach przedtaktowych zaśpiewaj melodię bezgłośnie w głowie przy akompaniamencie, potem zanuć po cichu, a dopiero potem zaśpiewaj pełnym głosem.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Codzienne ćwiczenia na niezależność</span>
        <span class="k-ratio-chip">Wypróbuj od razu</span>
      </div>
      <h4>6 celowanych ćwiczeń na zgranie głosu i rąk</h4>
      <p>
        Wystarczy 5–8 minut jednego z tych ćwiczeń przed nauką piosenek, by zdobyć swobodę wielokrotnie szybciej niż przez mechaniczne powtarzanie:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Ćwiczenie 1 — Test rozmowy i liczenia:</strong> Graj równą progresję czterech akordów (<code>I – V – vi – IV</code>) biciem gitarowym lub na pianinie, równocześnie czytając na głos akapit lub licząc wstecz od 20 do 1. Zasada: groove nie może drgnąć ani na milimetr.
        </li>
        <li>
          <strong>Ćwiczenie 2 — Kotwica na pierwszą miarę:</strong> Uderzaj każdy akord tylko raz na „raz” (wybrzmiewając przez cały takt) i śpiewaj zwrotkę nad otwartym brzmieniem. Ćwiczy frazowanie, oddech i płynną zmianę akordów bez pośpiechu.
        </li>
        <li>
          <strong>Ćwiczenie 3 — Intonacja nad burdonem:</strong> Trzymaj na instrumencie pustą kwintę bazową (<code>C + G</code>) i śpiewaj ponad nią melodie lub interwały. Skutecznie oddziela kontrolę ucha i głosu od ruchów lewej dłoni.
        </li>
        <li>
          <strong>Ćwiczenie 4 — Synkopy i pułapka „4-i”:</strong> W śpiewie pop i soul fraza często wchodzi o pół miary <em>wcześniej</em> (na <code>4-i</code>), podczas gdy gitara lub piano zmienia akord dokładnie na 1. Wystukuj równe ćwierćnuty, zaczynając wokal na „i”.
        </li>
        <li>
          <strong>Ćwiczenie 5 — Ruchomy bas kontra stała nuta:</strong> Graj prostą linię basu (np. <code>C – F – G – C</code>), podczas gdy głos trzyma jedną nutę (<code>G</code>, nad F chwilowo jako nona) — albo odwrotnie: trzymaj jeden statyczny akord i śpiewaj gamy w górę oraz w dół.
        </li>
        <li>
          <strong>Ćwiczenie 6 — 20-sekundowe nagranie telefonem:</strong> Nagraj krótki fragment na dyktafon i od razu odsłuchaj. Świeże ucho natychmiast wychwyci niezauważalne podczas grania przyspieszenia czy urwane miary.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ćwiczenie 1: Groove do mówienia</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Ćwiczenie 3: Burdon + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Ćwiczenie 4: Puls kontra przedtakt</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Ćwiczenie 5: Ruchomy bas, stały ton</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Triki instrumentalne i najczęstsze pułapki</span>
        <span class="k-ratio-chip">Gitara, fortepian i głos</span>
      </div>
      <h4>Wskazówki oszczędzające tygodnie prób</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitara: nie zatrzymuj wahadła prawej ręki</strong>
          Prawa ręka to nieprzerwany metronom (<em>W dół – W górę – W dół – W górę</em>). Nawet na pauzach i synkopach wokalnych nie zatrzymuj jej — po prostu machnij nad strunami w powietrzu.
        </div>
        <div class="physics-fact-item">
          <strong>Fortepian: układaj rytmy warstwami</strong>
          Zacznij wyłącznie od <em>basu w lewej ręce na „raz” + śpiew</em>. Potem dodaj spokojne trójdźwięki w prawej na 1 i 3. Gęstsze ósemki i ozdobniki dokładaj na sam koniec.
        </div>
        <div class="physics-fact-item">
          <strong>Śmiało transponuj pod swój głos</strong>
          Walka z niewygodną górą natychmiast rozbija koordynację rąk. Bez wahania załóż <strong>kapodaster</strong> albo zmień tonację o ±2 półtony, by głos płynął swobodnie.
        </div>
        <div class="physics-fact-item">
          <strong>Planuj oddechy jak nuty w takcie</strong>
          Potknięcia zdarzają się najczęściej nie w środku frazy, lecz między zwrotką a refrenem! Zarezerwuj jedną pauzę ćwierćnutową na spokojny wdech przed refrenem, gdy instrument równo gra dalej.
        </div>
      </div>
      <p class="k-tip"><strong>Bonus od Lauscher:</strong> W modułach <strong>Solfeż</strong> i <strong>Melodie</strong> spróbuj najpierw cicho zaśpiewać szukaną nutę na głos <em>zanim</em> naciśniesz klawisz — połączysz słuch, krtań i palce w jeden odruch.</p>
    </article>
  `;
},
  cs: function renderSingAndPlayReferenceHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Princip koordinace</span> <span class="k-ratio-chip">Autopilot a pozornost</span>
      </div>
      <h4>Proč současný zpěv a hra zpočátku klopýtají</h4>
      <p>
        Jakmile hraješ a zpíváš, dělí se o tentýž takt dva úplně různé systémy: <strong>ruce</strong> (jemná motorika, změny hmatů, úhoz) a <strong>hlas</strong> (dech, výška tónu, text). Naše pracovní paměť ale neumí vědomě řídit dva <em>nové</em> postupy současně.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Aspoň jeden systém na autopilota</strong> Vždy, když se oba party „perou“, mozek ještě aktivně přemýšlí o obou. Řešení: nejdřív si doprovod (nebo nejdřív zpěv) osvoj natolik, že poběží sám jako chůze po schodech.
        </div>
        <div class="physics-fact-item">
          <strong>Oddělit rytmus od výšky tónu</strong> Většina výpadků je rytmická, nejde o falešné tóny! Jakmile slabika leží mezi dvěma údery, ruka se zasekne – ledaže si timing propojíš zvlášť.
        </div>
        <div class="physics-fact-item">
          <strong>Nejdřív broukat na „la“ nebo „du“</strong> Text písně zabere mozku obrovskou část řečové kapacity. Když si úsek nejdřív zabroukáš na jedinou slabiku, zůstane plná pozornost pro intonaci a groove.
        </div>
        <div class="physics-fact-item">
          <strong>Společný puls v těle</strong> Jemně se pohupující noha nebo vnitřní metronom slouží jako společný dirigent – hlas se neřídí rukou ani ruka hlasem, <em>oba</em> se řídí pulsem.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Účinné cvičení v 5 krocích</span> <span class="k-ratio-chip">Metoda pro praxi</span>
      </div>
      <h4>Osvědčená metoda 5 kroků pro každou píseň</h4>
      <p>
        Místo opakování celé písně od začátku a klopýtání pokaždé na stejném místě rozlož souhru krátce do pěti jasných stupňů:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Zkouška rozhovorem (zautomatizovat ruku):</strong> Hraj jen doprovodný vzorec 1–2 minuty v kuse, až přitom dokážeš v klidu počítat do 20 nebo vést krátký rozhovor. Když se ruka při mluvení zadrhne, potřebuje nástroj sám ještě 5 minut klidu.
        </li>
        <li>
          <strong>2. Rytmus mluvit místo zpívat:</strong> Hraj své akordy a <strong>mluv k tomu text v přesném rytmu</strong> v pohodlné výšce řeči. Bez zátěže melodie hned ucítíš, které slabiky leží na dobách a které mezi nimi.
        </li>
        <li>
          <strong>3. Vyznačit opěrné body („slabika potká dobu“):</strong> Napiš si nebo si v duchu urči jasné styčné body: <em>„Na ‚noc‘ hmátnu basový tón“</em> nebo <em>„Slabika ‚den‘ přijde přesně na úder nahoru mezi 2 a 3“</em>. Mozek se učí podle přesných míst setkání!
        </li>
        <li>
          <strong>4. Radikálně zjednodušit doprovod a stavět jednotaktové smyčky:</strong> Hraj nejdřív jen <strong>jediný akord na 1. dobu</strong> a celou frázi nad ním zazpívej. Teprve když to jde bez námahy, přidej 3. dobu a později celý vzorec úderů nebo vybrnkávání – vždy jen ve smyčce 1–2 taktů!
        </li>
        <li>
          <strong>5. Zpomaleně (60 %) a „ghost singing“:</strong> Zpomal tempo. U obtížných pěveckých nástupů si jeden průchod melodii jen tiše představuj, v dalším ji tiše broukej a potom nad doprovodem volně zpívej.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Konkrétní cvičení pro každý den</span> <span class="k-ratio-chip">Hned k vyzkoušení</span>
      </div>
      <h4>6 cílených cvičení na koordinaci a nezávislost</h4>
      <p>
        Už 5 až 8 minut s jedním nebo dvěma z těchto cvičení před vlastní písní účinkuje citelně rychleji než tupé opakování:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Cvičení 1 – Zkouška mluvením a počítáním:</strong> Hraj jednoduchý akordový postup (<code>I – V – vi – IV</code>) v rovnoměrném vzorci úderů nebo na klavír a čti přitom nahlas pár řádků nebo počítej pozpátku od 20 do 1. Cíl: groove se nesmí ani o milimetr zachvět.
        </li>
        <li>
          <strong>Cvičení 2 – Opora jednoho akordu:</strong> Zahraj každý akord přesně jednou na 1. dobu (jako celou notu) a zpívej svou sloku volně nad doznívajícím zvukem. Dá ti to prostor pro výraz, dech a přesné změny akordů bez časového tlaku.
        </li>
        <li>
          <strong>Cvičení 3 – Držený základní tón (trénink s bordunem):</strong> Drž na nástroji jen otevřený základní tón s kvintou (<code>C3 + G3</code>) a zpívej nad ním malou melodii nebo intervaly. Dokonalé pro jistotu hlasu bez rozptylování změnami hmatů.
        </li>
        <li>
          <strong>Cvičení 4 – Předražené nástupy a offbeat (past „4 a“):</strong> V popu a soulu nastupuje hlas často o půl doby <em>před</em> jedničkou (na <code>4 a</code>), zatímco kytara nebo klavír mění akord přesně na 1. Vyťukávej rovné čtvrťové doby a cíleně mluv nebo zpívej jen fráze, které začínají na „a“.
        </li>
        <li>
          <strong>Cvičení 5 – Putující bas vs. držený zpívaný tón:</strong> Hraj v base klidný sled (např. <code>C – F – G – C</code>), zatímco hlas po celou dobu pevně drží tentýž opěrný tón (<code>G</code>) – nad F se krátce tře jako nona a právě toto napětí je potřeba vydržet – nebo naopak drž jediný akord a zpívej k němu tóny stupnice nahoru a dolů.
        </li>
        <li>
          <strong>Cvičení 6 – 20sekundová nahrávka telefonem:</strong> Nahraj si telefonem přesně jednu krátkou smyčku. Při poslechu hned odhalíš místa, kde se potají ztratí doba nebo se posune nástup.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Cvičení 1: akordy k mluvení</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Cvičení 3: bordun + melodie</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Cvičení 4: puls vs. předražení</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Cvičení 5: bas putuje, tón zůstává</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Tipy a nástrahy podle nástroje</span> <span class="k-ratio-chip">Kytara, klavír a hlas</span>
      </div>
      <h4>Na čem u jednotlivých nástrojů nejvíc záleží</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Kytara: zákon kyvadla</strong> Tvoje hrající ruka je mechanické kyvadlo (<em>dolů – nahoru – dolů – nahoru</em>): i v pauzách zpěvu nebo při synkopách se předloktí rovnoměrně kýve v mřížce dál – struny jen cíleně vynecháš, ale pohyb nezastavíš.
        </div>
        <div class="physics-fact-item">
          <strong>Klavír: stavět po vrstvách</strong> Začni jen <em>levou rukou (základní tón na 1) + zpěvem</em>. Potom přidej klidné kvintakordy pravé ruky na 1 a 3. Složité osminové groovy nebo protimelodie přijdou až úplně nakonec.
        </div>
        <div class="physics-fact-item">
          <strong>Zvolit správnou tóninu</strong> Když musíš bojovat o vysoké tóny, koordinace rukou se hned rozpadne. Nikdy se neboj <strong>kapodastru</strong> nebo transpozice o ±2 půltóny, aby hlas zněl uvolněně.
        </div>
        <div class="physics-fact-item">
          <strong>Pevně zakomponovat nádechy</strong> Často se neklopýtá v taktu <em>uvnitř</em> řádku, ale před nástupem dalšího. Naplánuj si před refrénem vědomou čtvrťovou pomlku na nádech, zatímco nástroj jistě pokračuje.
        </div>
      </div>
      <p class="k-tip"><strong>Tip Lauscheru na mezičas:</strong> V částech <strong>Solmizace</strong> nebo <strong>Melodie</strong> si hledaný tón vždy nejdřív nahlas zazpívej a teprve potom klepni – ucho, hlas a hmat se tak propojí přímo při každodenním cvičení.</p>
    </article>
  `;
},
  tr: function renderSingAndPlayReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Koordinasyon başta neden takılır?</span>
        <span class="k-ratio-chip">Otopilot &amp; odak</span>
      </div>
      <h4>Çalarken söylemek başlangıçta neden bu kadar zor gelir?</h4>
      <p>
        Aynı anda hem çalıp hem söylediğinde tamamen bağımsız iki sistem aynı zamanı paylaşır: <strong>ellerin</strong> (kas hafızası, akor basışları, ritim vuruşu) ve <strong>sesin</strong> (nefes, entonasyon, şarkı sözleri). Çalışma belleği aynı saniyede iki yeni şeyi birden büyüteç altında yönetemez.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>En az bir tarafı otopilota al</strong>
          Ses ve eller birbirine dolandığı sürece beynin hâlâ ikisini de aktif olarak yönetiyordur. Çözüm: eşliği (veya vokal çizgisini) merdiven çıkmak gibi kendiliğinden akana kadar tekrarla.
        </div>
        <div class="physics-fact-item">
          <strong>Notalardan önce ritmi güvenceye al</strong>
          Takılmaların çoğu melodik değil, ritmiktir! Bir hece iki vuruş arasına düştüğünde, iki ritim netçe hizalanana kadar eller donup kalır.
        </div>
        <div class="physics-fact-item">
          <strong>Önce «La» veya «Du» ile mırıldan</strong>
          Sözleri hatırlamak devasa bir zihinsel enerji harcar. Melodiyi tek bir nötr heceyle mırıldanmak entonasyon ve groove için anında yer açar.
        </div>
        <div class="physics-fact-item">
          <strong>Tek bir ortak iç nabız</strong>
          Hafif bir ayak vuruşu veya metronom komuta etsin: ses elleri kovalamaz, eller de sesi beklemez; <em>ikisi birden</em> aynı vuruşa yanıt verir.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 5 adımda yöntemli çalışma</span>
        <span class="k-ratio-chip">Adım adım yöntem</span>
      </div>
      <h4>Herhangi bir şarkı için kanıtlanmış 5 adımlık rutin</h4>
      <p>
        Sürekli 1. ölçüden başlayıp aynı yerde tökezlemek yerine, koordinasyonu kısaca beş somut adıma ayır:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Sohbet testi (elleri otomatikleştirmek):</strong> 20'ye kadar yüksek sesle sayarken ya da rahatça sohbet ederken çalabilene kadar eşliği 1–2 dakika döngüye al. Konuşurken eller duruyorsa kendine yalnızca çalgıyla 5 dakika daha ver.
        </li>
        <li>
          <strong>2. Sözleri ritimde okumak:</strong> Akorlarını çalarken <strong>sözleri normal konuşma sesinde kesinlikle tempoda oku</strong>. Melodiyi çıkarmak hangi hecelerin vuruşlara, hangilerinin vuruş aralarına düştüğünü anında gösterir.
        </li>
        <li>
          <strong>3. Fiziksel buluşma noktalarını işaretlemek:</strong> Net dayanaklar belirle: <em>«Başparmak “gece” kelimesinde bası vuruyor»</em> veya <em>«“özgür” kelimesi 2 ile 3 arasındaki yukarı vuruşa düşüyor»</em>. Beyin somut çapalara zahmetsizce kenetlenir!
        </li>
        <li>
          <strong>4. Akorları sadeleştir &amp; 1–2 ölçüyü döngüye al:</strong> Üzerinde özgürce söylerken kelimenin tam anlamıyla <strong>yalnızca 1. vuruşta tutulan tek bir akorla</strong> başla. Oturduğunda 3. vuruşu ekle, sonra tam ritmi geri getir — her zaman 1–2 ölçülük küçük döngülerle!
        </li>
        <li>
          <strong>5. Ağır çekim (%60) &amp; «hayalet şan»:</strong> Tempoyu neredeyse yarıya düşür. Zor girişlerde bir eşlik turu boyunca melodiyi sessizce dudaklarınla söyle ya da içinden duy, sonraki turda mırıldan, ardından güvenle söyle.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Günlük bağımsızlık egzersizleri</span>
        <span class="k-ratio-chip">Hemen dene</span>
      </div>
      <h4>6 somut koordinasyon &amp; bağımsızlık alıştırması</h4>
      <p>
        Repertuvarından önce bunlardan bir ya da ikisiyle yapılan beş-sekiz dakika, zorla tekrar yapmaktan çok daha hızlı bağımsızlık kazandırır:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Alıştırma 1 – Konuşma &amp; sayma testi:</strong> Kısa bir metni yüksek sesle okurken veya 20'den 1'e geri sayarken düzenli bir groove ile akıcı dört akorlu bir yürüyüş (<code>I – V – vi – IV</code>) çal. Kural: groove milim şaşmamalı.
        </li>
        <li>
          <strong>Alıştırma 2 – 1. vuruşta birlik akorlar:</strong> Her akoru 1. vuruşta yalnızca bir kez (birlik nota gibi tutarak) çal ve o açık tını üzerinde tüm kıtayı söyle. Cümlelemeyi, nefes yönetimini ve telaşsız akor geçişlerini geliştirir.
        </li>
        <li>
          <strong>Alıştırma 3 – Sabit beşli demi:</strong> Çalgında basit bir kök + beşli demi (<code>Do3 + Sol3</code>) tutarken üzerinde melodiler veya aralıklar söyle. Sol eli yormadan kulağı eğitir.
        </li>
        <li>
          <strong>Alıştırma 4 – Erken girişler &amp; «4-ve» tuzağı:</strong> Pop ve soul'da vokal çoğu zaman yarım vuruş <em>erken</em> (<code>4-ve</code> ara vuruşunda) girerken gitar veya piyano temizce 1. vuruşta değişir. Vokal tam «ve»de girerken düzenli dörtlükler vur.
        </li>
        <li>
          <strong>Alıştırma 5 – Hareketli bas vs. sabit tutulan vokal notası:</strong> Sesin ortak bir notayı (<code>Sol</code>) sabit tutarken basit bir bas çizgisi yürüt (ör. <code>Do – Fa – Sol – Do</code>), ya da tam tersi: sabit bir akor tutarken dizi söyle.
        </li>
        <li>
          <strong>Alıştırma 6 – Telefonla 20 saniyelik kontrol:</strong> Telefonla kısa bir döngü kaydet ve hemen dinle. Kendini dışarıdan duymak kaçırılan vuruşları ya da hızlanmaları anında ortaya çıkarır.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Al. 1: Üzerinde konuşmalık groove</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Al. 3: Dem sesi + melodi</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Al. 4: Güçlü zaman vs. erken giriş</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Al. 5: Hareketli bas, sabit nota</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Çalgıya özel ipuçları &amp; sık hatalar</span>
        <span class="k-ratio-chip">Gitar, piyano &amp; vokal</span>
      </div>
      <h4>Sana haftalar kazandıracak pratik öneriler</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitar: sarkacı hiç durdurma</strong>
          Sağ ön kolun kesintisiz bir metronomdur (<em>aşağı – yukarı – aşağı – yukarı</em>). Vokal suslarında veya senkoplarda bile kolunu asla durdurma: tellere dokunmadan üzerinden boş geç.
        </div>
        <div class="physics-fact-item">
          <strong>Piyano: ritimleri tek tek ekle</strong>
          Yalnızca <em>1. vuruşta sol elde kök sesler + şan</em> ile başla. Sonra 1 ve 3'te sağ ele sakin akorlar ekle. Yoğun arpejler veya karşı ezgiler en sona kalır.
        </div>
        <div class="physics-fact-item">
          <strong>Rahat ses aralığına transpoze et</strong>
          Zorlayıcı tizlerde sıkışmak el koordinasyonunu anında bozar. Sesinin doğalca akması için bir <strong>kapo</strong> kullanmaktan veya ±2 yarım ton transpoze etmekten asla çekinme.
        </div>
        <div class="physics-fact-item">
          <strong>Nefesleri nota gibi planla</strong>
          Tökezlemeler neredeyse her zaman ölçü ortasında değil, iki cümle arasında olur! Çalgı sakince akarken nakarattan önce bilinçli olarak bir dörtlük nefes payı ayır.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher'dan ekstra ipucu:</strong> Lauscher'ın <strong>Solfej</strong> ve <strong>Melodiler</strong> modüllerinde aranan notayı tuşa basmadan <em>önce</em> yüksek sesle söylemeyi dene: böylece kulak, ses ve parmakları tek bir reflekste birleştirirsin.</p>
    </article>
  `;
},
  uk: function renderSingAndPlayReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Чому збивається координація</span>
        <span class="k-ratio-chip">Автопілот і фокус</span>
      </div>
      <h4>Чому грати й співати одночасно спершу так непросто</h4>
      <p>
        Щойно ти граєш і співаєш водночас, дві абсолютно різні системи ділять той самий час: <strong>руки</strong> (моторна пам’ять, аплікатури, бій) і <strong>голос</strong> (дихання, інтонація, текст). Оперативна пам’ять просто не може в ручному режимі керувати двома <em>новими</em> завданнями одночасно.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Постав бодай руки на автопілот</strong>
          Коли голос і руки заважають одне одному, мозок усе ще контролює обидва процеси вручну. Рішення: доведи акомпанемент (або вокал) до автоматизму, як підйом сходами.
        </div>
        <div class="physics-fact-item">
          <strong>Закріпи ритм раніше за ноти</strong>
          Більшість затисків стаються через ритм, а не через фальшиві ноти! Коли склад тексту падає між ударами чи натисканням клавіш, рука зупиняється — доки обидва ритми не зв’язані чітко.
        </div>
        <div class="physics-fact-item">
          <strong>Мугикай на «Ла» або «Ду» спершу</strong>
          Згадування слів забирає величезну частку уваги. Наспівавши мелодію на один нейтральний склад, ти звільняєш мозок для точного строю й ґруву.
        </div>
        <div class="physics-fact-item">
          <strong>Один спільний внутрішній метроном</strong>
          Дозволь легкому притупуванню ногою бути головним — голос не наздоганяє руку, а рука не чекає на голос: <em>обидва</em> прив’язані до спільного пульсу.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Ефективний план у 5 кроків</span>
        <span class="k-ratio-chip">Покроковий метод</span>
      </div>
      <h4>Перевірена рутина з 5 кроків для будь-якої пісні</h4>
      <p>
        Замість того щоб щоразу починати спочатку й збиватися на тому самому куплеті, розділи координацію на п’ять прицільних етапів:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Розмовний тест (автоматизуй руки):</strong> Зацикли акорди чи ритмічний бій на 1–2 хвилини й спробуй одночасно рахувати вголос до 20 або вільно підтримувати розмову. Якщо руки спотикаються — приділи інструменту ще 5 хвилин соло.
        </li>
        <li>
          <strong>2. Промовляй текст суворо в ритм:</strong> Грай акомпанемент і <strong>чітко проговорюй слова в ритмі</strong> пісні без мелодії (на одній зручній ноті). Без мелодії ти миттєво відчуєш, які склади падають у долю, а які між ударами.
        </li>
        <li>
          <strong>3. Розстав фізичні якорі:</strong> Познач точні точки зустрічі: <em>«Бас у лівій руці вдаряє рівно на слово “ніч”»</em> або <em>«“вітер” заходить на рух медіатором угору між 2 і 3»</em>. Мозок блискавично координується довкола конкретних точок!
        </li>
        <li>
          <strong>4. Спрости акомпанемент і зацикли 1–2 такти:</strong> Спершу бери рівно <strong>один удар на раз</strong> і спокійно співай поверх. Потім додай третю долю, і лише згодом повертай повний бій чи перебір — завжди у коротких петлях по 1–2 такти!
        </li>
        <li>
          <strong>5. Сповільнення (60%) і «уявний спів»:</strong> Зменш темп майже вдвічі. На хитрих вступах із затакту проспівай мелодію подумки беззвучно під акомпанемент, потім тихо промугикай, і вже тоді співай повним голосом.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Щоденні вправи на незалежність</span>
        <span class="k-ratio-chip">Спробуй просто зараз</span>
      </div>
      <h4>6 прицільних вправ на координацію голосу й рук</h4>
      <p>
        Усього 5–8 хвилин на одну-дві з цих вправ перед розбором пісень дають свободу в рази швидше за механічне повторення:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Вправа 1 — Перевірка розмовою й рахунком:</strong> Грай рівну послідовність із чотирьох акордів (<code>I – V – vi – IV</code>) ритмічним боєм або на піано й водночас читай абзац уголос чи рахуй назад від 20 до 1. Правило: ґрув не має здригнутися ні на міліметр.
        </li>
        <li>
          <strong>Вправа 2 — Якір на сильну долю:</strong> Бери кожен акорд один раз на першу долю такту (тягнучи цілу ноту) й співай увесь куплет над відкритим дзвоном. Тренує фразування, дихання й чисту зміну акордів без метушні.
        </li>
        <li>
          <strong>Вправа 3 — Інтонування над педальним бурдоном:</strong> Тримай на інструменті відкриту квінту-основу (<code>C3 + G3</code>) й співай над нею мелодії або інтервали. Ідеально відокремлює слух і голос від зайвої метушні лівої руки.
        </li>
        <li>
          <strong>Вправа 4 — Синкопи й пастка «4-і»:</strong> У поп- і соул-вокалі фраза часто починається на півдолі <em>раніше</em> (на <code>4-і</code>), поки гітара чи піано переходить на акорд чітко на 1-шу долю. Відстукуй рівні чверті, запускаючи вокал на «і».
        </li>
        <li>
          <strong>Вправа 5 — Рухомий бас проти тягнучої ноти:</strong> Веди просту басову лінію (напр. <code>C – F – G – C</code>), поки голос тримає одну ноту (<code>G</code>, над F вона на мить стає ноною) — або навпаки: тримай один статичний акорд і плавно проспівуй гами вгору й униз.
        </li>
        <li>
          <strong>Вправа 6 — 20-секундний запис на телефон:</strong> Запиши один короткий уривок на диктофон і одразу прослухай. Погляд збоку миттєво покаже непомітні випадіння долей чи прискорення.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Вправа 1: Ґрув для розмови</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Вправа 3: Бурдон + мелодія</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Вправа 4: Пульс проти затакту</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Вправа 5: Рухомий бас, нерухомий тон</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Поради для інструментів і типові пастки</span>
        <span class="k-ratio-chip">Гітара, фортепіано й голос</span>
      </div>
      <h4>Секрети, що заощаджують тижні зайвих спроб</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Гітара: не зупиняй маятник правої руки</strong>
          Твоя права рука — неперервний метроном (<em>Вниз – Угору – Вниз – Угору</em>). Навіть на паузах і синкопованому вокалі не гальмуй рух — просто проводь рукою над струнами в повітрі.
        </div>
        <div class="physics-fact-item">
          <strong>Фортепіано: додавай ритми по шарах</strong>
          Почни виключно з <em>баса лівою рукою на раз + спів</em>. Потім додай спокійні тризвуки правою на 1 і 3. Рухливі восьмі чи підголоски включаються лише наприкінці.
        </div>
        <div class="physics-fact-item">
          <strong>Сміливо транспонуй під голос</strong>
          Напруження на незручних верхніх нотах миттєво руйнує координацію рук. Не вагайся поставити <strong>каподастр</strong> або змістити тональність на ±2 півтони, щоб голос лився легко.
        </div>
        <div class="physics-fact-item">
          <strong>Плануй вдихи як ноти в такті</strong>
          Збої найчастіше трапляються не посеред фрази, а на переході між рядками! Забронюй одну чвертну паузу для спокійного вдиху перед приспівом, доки інструмент рівно веде вперед.
        </div>
      </div>
      <p class="k-tip"><strong>Бонус-порада від Lauscher:</strong> У модулях <strong>Сольфеджіо</strong> та <strong>Мелодії</strong> спробуй спершу тихо проспівати цільову ноту вголос <em>перед тим</em>, як натиснути клавішу — це з’єднує слух, голос і пальці в єдиний рефлекс.</p>
    </article>
  `;
},
  ur: function renderSingAndPlayReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. ہم آہنگی کیوں الجھتی ہے</span>
        <span class="k-ratio-chip">آٹو پائلٹ اور توجہ</span>
      </div>
      <h4>بیک وقت گانا اور بجانا شروع میں اتنا مشکل کیوں لگتا ہے</h4>
      <p>
        جس لمحے آپ ساتھ گاتے اور بجاتے ہیں، دو بالکل الگ نظام ایک ہی وقت میں کام مانگتے ہیں: آپ کے <strong>ہاتھ</strong> (کورڈز، اسٹرمنگ، پٹّیاں) اور آپ کی <strong>آواز</strong> (سانس، سُر، بول)۔ انسانی دماغ ایک وقت میں دو <em>نئے</em> پیٹرنز کو باریکی سے نہیں سنبھال سکتا۔
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>کم از کم ایک ہاتھ کو آٹو پائلٹ پر ڈالیں</strong>
          جب بھی آواز اور ہاتھ ٹکرائیں، دماغ دونوں کو کنٹرول کر رہا ہوتا ہے۔ ساز کی مشق اتنی پکی کریں کہ وہ سیڑھیاں چڑھنے کی طرح خودکار چلے۔
        </div>
        <div class="physics-fact-item">
          <strong>پہلے تال مضبوط کریں، سُر بعد میں</strong>
          زیادہ تر رکاوٹیں تال کی وجہ سے ہوتی ہیں! جب کوئی لفظ اسٹرومز کے بیچ گرتا ہے تو ہاتھ رک جاتے ہیں جب تک دونوں کی تال صاف نہ ہو۔
        </div>
        <div class="physics-fact-item">
          <strong>پہلے «لا» یا «ڈو» پر گنگنائیں</strong>
          شاعری یاد کرنا بہت زیادہ توجہ کھا جاتا ہے۔ پہلے ایک سادہ ہجّے پر دھن گنگنانے سے پِچ اور گروو آسانی سے بیٹھ جاتے ہیں۔
        </div>
        <div class="physics-fact-item">
          <strong>ایک مشترکہ اندرونی نبض</strong>
          ہلکے پاؤں کی تھاپ یا میٹرونوم کو باس مانیں — نہ آواز ہاتھ کا پیچھا کرے نہ ہاتھ آواز کا انتظار؛ <em>دونوں</em> ایک ہی نبض سے جڑیں۔
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 5 قدموں میں مؤثر مشق</span>
        <span class="k-ratio-chip">قدم بہ قدم طریقہ</span>
      </div>
      <h4>کسی بھی گانے کے لیے آزمودہ 5 قدمی معمول</h4>
      <p>
        ہر بار شروع سے بجا کر اسی مشکل مقام پر اٹکنے کے بجائے مشق کو ان پانچ مختصر مرحلوں میں بانٹیں:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. گفتگو کا امتحان (ہاتھ خودکار بنائیں):</strong> 1–2 منٹ صرف کورڈ پیٹرن بجائیں جب تک آپ اوپر باآسانی 20 تک گن سکیں یا بات کر سکیں۔</li>
        <li><strong>2. بول تال میں بولیں:</strong> کورڈز بجاتے ہوئے دھن کے بجائے صرف بول <strong>عین تال میں</strong> ایک سُر پر پڑھیں تاکہ پتا چلے کون سا لفظ کس بیٹ پر آتا ہے۔</li>
        <li><strong>3. ملاپ کے نشانی نقاط لگائیں:</strong> خاص جگہیں طے کریں مثلاً <em>«اس لفظ پر انگوٹھے کی باس ضرب آتی ہے»</em> — دماغ ٹھوس نشانوں پر فوراً توازن پکڑ لیتا ہے!</li>
        <li><strong>4. کورڈ سادہ کر کے 1–2 بار لوپ کریں:</strong> پہلے صرف <strong>بیٹ 1 پر ایک بار کورڈ</strong> بجائیں اور اوپر کھل کر گائیں، پھر آہستہ آہستہ پورا پیٹرن لوٹائیں۔</li>
        <li><strong>5. سلو موشن (60%) اور «خاموش گائیکی»:</strong> رفتار تقریباً آدھی کر دیں اور مشکل آغاز پر پہلے دل میں دھن دہراتے ہوئے بجائیں۔</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. روزمرہ خود مختاری کی مشقیں</span>
        <span class="k-ratio-chip">ابھی آزمائیں</span>
      </div>
      <h4>ہم آہنگی اور خود مختاری کی 6 خاص مشقیں</h4>
      <ul class="k-physics-list">
        <li><strong>مشق 1 – گنگناتے ہوئے بات اور گنتی:</strong> ہموار <code>I – V – vi – IV</code> بجاتے ہوئے 20 سے 1 الٹی گنتی کریں اور گروو بالکل نہ ڈگمگائے۔</li>
        <li><strong>مشق 2 – بیٹ 1 ڈائمنڈ لنگر:</strong> ہر بار کی صرف پہلی بیٹ پر کورڈ چھیڑ کر گونجنے دیں اور اوپر پورا شعر گائیں۔</li>
        <li><strong>مشق 3 – پیڈل ڈرون ٹیوننگ:</strong> ساز پر کھلا جڑ + ففتھ (<code>C3 + G3</code>) چلائیں اور اوپر راگ/انٹرولز گائیں۔</li>
        <li><strong>مشق 4 – 4-اور (Offbeat) پیش قدمی:</strong> گائیکی اکثر آدھی بیٹ <em>پہلے</em> (<code>4-اور</code> پر) داخل ہوتی ہے جبکہ ہاتھ بیٹ 1 پر بدلتے ہیں۔</li>
        <li><strong>مشق 5 – چلتا باس بمقابلہ ٹھہرا سُر:</strong> باس <code>C – F – G – C</code> چلائیں جبکہ آواز ایک ہی سُر <code>G</code> تھامے رکھے۔</li>
        <li><strong>مشق 6 – 20 سیکنڈ فون ریکارڈنگ:</strong> چھوٹا لوپ ریکارڈ کر کے فورا سنیں — باہر سے سننے پر چھپی لغزش فوراً پکڑی جاتی ہے۔</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ مشق 1: بات چیت کے لیے گروو</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ مشق 3: ڈرون + دھن</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ مشق 4: نبض بمقابلہ پیش قدمی</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ مشق 5: چلتا باس، ٹھہرا سُر</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. سازوں کے مشورے اور عام غلطیاں</span>
        <span class="k-ratio-chip">گٹار، پیانو اور آواز</span>
      </div>
      <h4>وقت بچانے والے عملی اصول</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>گٹار: ہاتھ کا پینڈولم چلتا رکھیں</strong>
          اسٹرمنگ بازو ایک نہ رکنے والا میٹرونوم ہے (<em>نیچے – اوپر</em>)۔ وقفے میں بھی بازو نہ روکیں، صرف ہوا میں تاروں کے اوپر سے گزاریں۔
        </div>
        <div class="physics-fact-item">
          <strong>پیانو: ایک وقت میں ایک تہہ</strong>
          پہلے صرف <em>بائیں ہاتھ کی جڑ بیٹ 1 پر + گانا</em>، پھر دائیں ہاتھ کے سادہ کورڈز، اور سب سے آخر میں باریک سجاوٹ شامل کریں۔
        </div>
        <div class="physics-fact-item">
          <strong>آرام دہ رینج کے لیے ٹرانسپوز کریں</strong>
          اونچے سُروں پر گلا کھنچنے سے ہاتھوں کا توازن فوراً ٹوٹتا ہے۔ بے جھجک <strong>کیپو</strong> لگائیں یا ±2 سیمی ٹون کلید بدلیں۔
        </div>
        <div class="physics-fact-item">
          <strong>سانس کو نوٹس کی طرح شیڈول کریں</strong>
          اکثر مصرعوں کے بیچ رکاوٹ آتی ہے! کورس شروع کرنے سے عین پہلے ایک مختصر سانس کی جگہ مقرر رکھیں۔
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher بونس مشورہ:</strong> <strong>سولفیج</strong> اور <strong>دھنوں</strong> میں کنجی دبانے سے پہلے مطلوبہ سُر بلند آواز میں گا کر دیکھیں — یوں کان، آواز اور ہاتھ ایک جڑواں ردِعمل بن جاتے ہیں۔</p>
    </article>
  `;
},
  ar: function renderSingAndPlayReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. لماذا يتعثر التنسيق في البداية؟</span>
        <span class="k-ratio-chip">الطيار الآلي والتركيز</span>
      </div>
      <h4>لماذا يبدو الغناء أثناء العزف صعباً للغاية في البداية؟</h4>
      <p>
        لحظة تعزف وتغني في آنٍ واحد، يتقاسم نظامان مستقلان تماماً النبض نفسه: <strong>يداك</strong> (الذاكرة العضلية، مواضع التآلفات، الإيقاع) و<strong>صوتك</strong> (التنفس، الضبط الصوتي، الكلمات). ولا تستطيع الذاكرة العاملة إدارة مهمتين جديدتين بالكامل تحت المجهر في الثانية نفسها.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>ضع طرفاً واحداً على الأقل في وضع الطيار الآلي</strong>
          ما دام الصوت واليدان يتصادمان، فهذا يعني أن دماغك لا يزال يقود كليهما بوعي كامل. الحل: كرّر المرافقة (أو الخط الغنائي) حتى تنساب تلقائياً مثل صعود السلالم.
        </div>
        <div class="physics-fact-item">
          <strong>ثبّت الإيقاع قبل النغمات</strong>
          معظم التعثرات إيقاعية وليست لحنية! عندما يقع مقطع لفظي بين ضربتين، تتجمد اليدان إلى أن يتطابق الإيقاعان بوضوح.
        </div>
        <div class="physics-fact-item">
          <strong>دندن أولاً على «لا» أو «دو»</strong>
          تذكّر الكلمات يستهلك قدراً هائلاً من الطاقة الذهنية. دندنة اللحن بمقطع محايد واحد يفتح فوراً مساحة للضبط الصوتي والإيقاع.
        </div>
        <div class="physics-fact-item">
          <strong>نبض داخلي واحد مشترك</strong>
          دع نقرة قدم خفيفة أو المترونوم يتولى القيادة: لا الصوت يلاحق اليدين ولا اليدان تنتظران الصوت؛ بل <em>كلاهما</em> يستجيب للنبض نفسه.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. تدريب منهجي في 5 خطوات</span>
        <span class="k-ratio-chip">منهج خطوة بخطوة</span>
      </div>
      <h4>الروتين المثبت من 5 خطوات لأي أغنية</h4>
      <p>
        بدلاً من البدء دوماً من المازورة الأولى والتعثر عند الموضع نفسه، قسّم التنسيق بإيجاز إلى خمس خطوات عملية:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. اختبار المحادثة (أتمتة اليدين):</strong> كرّر المرافقة في حلقة لمدة 1–2 دقيقة حتى تتمكن من العد بصوت عالٍ حتى 20 أو التحدث بأريحية أثناء العزف. إن توقفت يداك عند الكلام، امنح الآلة 5 دقائق منفردة إضافية.
        </li>
        <li>
          <strong>2. إلقاء الكلمات على الإيقاع:</strong> أثناء عزف تآلفاتك، <strong>اقرأ الكلمات بصوت كلام عادي وبدقة إيقاعية تامة</strong>. إزالة اللحن تكشف فوراً أي المقاطع تقع على النبضات وأيها تقع بينها.
        </li>
        <li>
          <strong>3. تحديد نقاط الالتقاء الجسدية:</strong> ضع علامات واضحة: <em>«الإبهام يضرب الباص مع كلمة “ليل”»</em> أو <em>«كلمة “حر” تقع على الضربة الصاعدة بين 2 و3»</em>. يرتبط الدماغ بسهولة بنقاط الارتكاز الملموسة!
        </li>
        <li>
          <strong>4. بسّط التآلفات وكرّر مازورة أو مازورتين:</strong> ابدأ حرفياً بـ<strong>تآلف واحد ممتد على النبضة 1 فقط</strong> وغنِّ فوقه بحرية. وعندما يستقر، أضف النبضة 3 ثم استعد الإيقاع الكامل — دائماً في حلقات صغيرة من مازورة إلى مازورتين!
        </li>
        <li>
          <strong>5. الحركة البطيئة (60%) و«الغناء الشبح»:</strong> اخفض السرعة إلى النصف تقريباً. في المداخل الصعبة، حرّك شفتيك باللحن صمتاً أو اسمعه داخلياً خلال دورة، ثم دندنه في الدورة التالية، ثم غنّه بثقة.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. تمارين الاستقلالية اليومية</span>
        <span class="k-ratio-chip">جرّب الآن</span>
      </div>
      <h4>6 تمارين عملية للتنسيق والاستقلالية</h4>
      <p>
        خمس إلى ثماني دقائق مع تمرين أو اثنين من هذه التمارين قبل أغنياتك تمنحك استقلالية أسرع بكثير من التكرار العشوائي:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>التمرين 1 – اختبار الكلام والعد:</strong> اعزف تتابعاً سلساً من أربعة تآلفات (<code>I – V – vi – IV</code>) بإيقاع منتظم بينما تقرأ نصاً قصيراً بصوت عالٍ أو تعد تنازلياً من 20 إلى 1. القاعدة: لا يجوز للإيقاع أن يختل ملليمتراً واحداً.
        </li>
        <li>
          <strong>التمرين 2 – تآلفات النبضة الأولى:</strong> اعزف كل تآلف مرة واحدة فقط على النبضة 1 (كنغمة مستديرة ممتدة) وغنِّ المقطع كاملاً فوق هذا الرنين المفتوح. يطوّر التعبير وإدارة التنفس وانتقال التآلفات بهدوء.
        </li>
        <li>
          <strong>التمرين 3 – نغمة قرار بخامسة ثابتة (Drone):</strong> أبقِ على قرار + خامسة بسيطة (<code>C3 + G3</code>) على آلتك وغنِّ فوقها ألحاناً أو مسافات. يدرب الأذن دون إرهاق اليد اليسرى.
        </li>
        <li>
          <strong>التمرين 4 – المداخل المبكرة وفخ «4-و»:</strong> في البوب والسول يدخل الغناء غالباً <em>مبكراً</em> بنصف نبضة (على <code>4-و</code>) بينما يتغير الجيتار أو البيانو على النبضة 1 تماماً. انقر نبضات ربع منتظمة بينما تبدأ الجملة الغنائية على «و».
        </li>
        <li>
          <strong>التمرين 5 – باص متحرك مقابل نغمة غنائية ثابتة:</strong> عزّز خط باص بسيطاً متحركاً (مثل <code>C – F – G – C</code>) بينما يثبت صوتك على نغمة واحدة (<code>G</code>، تصير فوق F تاسعة للحظة) — أو اعكس الأمر: ثبّت تآلفاً واحداً وغنِّ سلماً صعوداً وهبوطاً.
        </li>
        <li>
          <strong>التمرين 6 – فحص الـ 20 ثانية بالهاتف:</strong> سجّل حلقة قصيرة بهاتفك واستمع إليها فوراً. سماع نفسك من الخارج يكشف النبضات الضائعة أو التسارع في اللحظة نفسها.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ تمرين 1: إيقاع للتحدث فوقه</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ تمرين 3: قرار ثابت + لحن</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ تمرين 4: النبض مقابل الدخول المبكر</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ تمرين 5: باص متحرك، نغمة ثابتة</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. نصائح خاصة بالآلات والأخطاء الشائعة</span>
        <span class="k-ratio-chip">الجيتار، البيانو والصوت</span>
      </div>
      <h4>نصائح عملية توفر عليك أسابيع من المحاولات</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>الجيتار: لا توقف البندول أبداً</strong>
          ساعدك الأيمن مترونوم لا يتوقف (<em>أسفل – أعلى – أسفل – أعلى</em>). حتى في السكتات أو السنكوب الغنائي، لا توقف ذراعك أبداً: مرّرها في الهواء فوق الأوتار دون لمسها.
        </div>
        <div class="physics-fact-item">
          <strong>البيانو: أضف الإيقاعات طبقة تلو الأخرى</strong>
          ابدأ فقط بـ<em>نغمات أساس باليد اليسرى على النبضة 1 + الغناء</em>. ثم أضف تآلفات هادئة باليد اليمنى على 1 و3. واترك الأربيجات الكثيفة والألحان المضادة للخطوة الأخيرة.
        </div>
        <div class="physics-fact-item">
          <strong>انقل الطبقة إلى مدى صوتي مريح</strong>
          الإجهاد في النغمات الحادة يدمّر تنسيق اليدين فوراً. لا تتردد أبداً في استخدام <strong>الكابو (Capo)</strong> أو النقل بمقدار ±2 نصف بُعد لينساب صوتك بأريحية.
        </div>
        <div class="physics-fact-item">
          <strong>خطط للتنفس كأنه نغمة موسيقية</strong>
          تحدث التعثرات غالباً بين الجمل وليس وسط المازورة! احجز بوعي ربع نبضة للشهيق قبل اللازمة بينما تواصل الآلة انسيابها بهدوء.
        </div>
      </div>
      <p class="k-tip"><strong>نصيحة إضافية من Lauscher:</strong> في وحدتي <strong>الصولفيج</strong> و<strong>الألحان</strong> داخل Lauscher، جرّب غناء النغمة المطلوبة بصوت عالٍ <em>قبل</em> الضغط على المفتاح: هكذا تربط الأذن والصوت والأصابع في رد فعل واحد.</p>
    </article>
  `;
},
  sv: function renderSingAndPlayReferenceHTML_SV() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Principen bakom koordinationen</span>
        <span class="k-ratio-chip">Autopilot &amp; fokus</span>
      </div>
      <h4>Varför man snubblar i början när man sjunger &amp; spelar samtidigt</h4>
      <p>
        När du spelar och sjunger delar två helt olika system på samma takt: dina <strong>händer</strong> (finmotorik, greppbyten, anslag) och din <strong>röst</strong> (andning, tonhöjd, text). Men arbetsminnet kan inte styra två <em>nya</em> förlopp medvetet på samma gång.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Minst ett system på autopilot</strong> Så länge de två krockar tänker hjärnan fortfarande aktivt på båda. Lösningen: öva först in kompet (eller först sången) tills det går av sig självt, som att gå i trappor.
        </div>
        <div class="physics-fact-item">
          <strong>Skilj på rytm och tonhöjd</strong> De flesta missar är rytmiska, inte fel toner! Så fort en stavelse ligger mellan två anslag stannar handen upp, om inte timingen har övats in för sig.
        </div>
        <div class="physics-fact-item">
          <strong>Nynna först på ”la” eller ”du”</strong> Texten tar enormt mycket av hjärnans språkkapacitet. Nynnar du först en passage på en enda stavelse har du all uppmärksamhet kvar till intonation och groove.
        </div>
        <div class="physics-fact-item">
          <strong>Gemensam puls i kroppen</strong> En fot som gungar mjukt eller en inre metronom är den gemensamma dirigenten. Rösten rättar sig inte efter handen eller tvärtom, utan <em>båda</em> rättar sig efter pulsen.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Öva effektivt i 5 steg</span>
        <span class="k-ratio-chip">Övningsmetod</span>
      </div>
      <h4>Den beprövade 5-stegsmetoden för varje låt</h4>
      <p>
        I stället för att börja om hela låten gång på gång och snubbla på samma ställe varje gång kan du dela upp samspelet i fem tydliga steg:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Samtalstestet (gör handen automatisk):</strong> Spela bara kompmönstret i 1–2 minuter i sträck, tills du avslappnat kan räkna till 20 eller föra ett kort samtal samtidigt. Hakar handen upp sig när du pratar behöver instrumentet först 5 minuter till för sig självt.
        </li>
        <li>
          <strong>2. Säg rytmen i stället för att sjunga:</strong> Spela igenom ackorden och <strong>säg texten i exakt rytm</strong> i ett bekvämt talläge. Utan melodin att tänka på känner du direkt vilka stavelser som ligger på slagen och vilka som ligger mellan dem.
        </li>
        <li>
          <strong>3. Markera ankarpunkter (”stavelse möter slag”):</strong> Skriv eller tänk ut tydliga kopplingspunkter: <em>”På ’natt’ tar jag bastonen”</em> eller <em>”Stavelsen ’fri’ kommer precis på uppslaget mellan 2 och 3”</em>. Hjärnan lär sig genom exakta mötesplatser!
        </li>
        <li>
          <strong>4. Förenkla kompet radikalt &amp; bygg slingor på 1 takt:</strong> Spela först bara <strong>ett enda ackord på slag 1</strong> och sjung hela frasen över det. Först när det går lätt tillkommer slag 3, och senare hela anslags- eller plockmönstret. Öva alltid bara 1–2 takter i en slinga!
        </li>
        <li>
          <strong>5. Slow motion (60 %) &amp; ”ghost singing”:</strong> Sänk tempot rejält. Vid knepiga sånginsatser tänker du först bara melodin tyst i huvudet ett varv, nynnar den svagt nästa varv och sjunger sedan fritt över kompet.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Konkreta övningar för vardagen</span>
        <span class="k-ratio-chip">Gör direkt</span>
      </div>
      <h4>6 riktade övningar för koordination &amp; oberoende</h4>
      <p>
        Redan 5 till 8 minuter med en eller två av de här övningarna före själva låten ger märkbart snabbare resultat än att bara upprepa:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Övning 1 – prat- &amp; räknetestet:</strong> Spela en enkel ackordföljd (<code>I – V – vi – IV</code>) i ett jämnt anslags- eller pianomönster och läs samtidigt några rader högt eller räkna baklänges från 20 till 1. Mål: groovet får inte rubbas en millimeter.
        </li>
        <li>
          <strong>Övning 2 – ett ankare per ackord:</strong> Slå an varje ackord exakt en gång på slag 1 (som helnot) och sjung versen fritt över den liggande klangen. Det ger utrymme för uttryck, andning och exakta ackordbyten utan tidspress.
        </li>
        <li>
          <strong>Övning 3 – liggande grundton (bordunträning):</strong> Håll bara den öppna grundtonen och kvinten (<code>C3 + G3</code>) på ditt instrument och sjung en liten melodi eller intervall över. Perfekt för att få rösten säker utan att greppbyten stör.
        </li>
        <li>
          <strong>Övning 4 – övningen med förtida insatser &amp; offbeat (”4-och”-fällan):</strong> I pop och soul kommer rösten ofta in ett halvt slag <em>före</em> ettan (på <code>4-och</code>), medan gitarren eller pianot byter precis på 1. Knacka raka fjärdedelar och säg eller sjung bara fraser som börjar på ”och”.
        </li>
        <li>
          <strong>Övning 5 – vandrande bas mot liggande sångton:</strong> Spela en lugn följd i basen (t.ex. <code>C – F – G – C</code>) medan rösten hela tiden håller samma ankarton (<code>G</code>) stadigt. Över F skaver den kort som nona, och det är just den spänningen du ska hålla ut. Eller gör tvärtom: håll ett enda ackord och sjung skaltoner upp och ner.
        </li>
        <li>
          <strong>Övning 6 – 20 sekunder med mobilen:</strong> Spela in en enda kort slinga med mobilen. När du lyssnar avslöjar du direkt ställen där ett slag försvinner i smyg eller en insats hamnar snett.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Övning 1: ackordföljd att prata till</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Övning 3: bordun + melodi</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Övning 4: puls mot förtida insats</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Övning 5: basen vandrar, tonen ligger</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Instrumenttips &amp; fallgropar</span>
        <span class="k-ratio-chip">Gitarr, piano &amp; röst</span>
      </div>
      <h4>Vad som är särskilt viktigt för varje instrument</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitarr: pendellagen</strong> Din anslagshand är en mekanisk pendel (<em>ner – upp – ner – upp</em>). Även i sångpauser och synkoper svänger underarmen jämnt vidare. Du hoppar bara över strängar med avsikt i stället för att stanna.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: bygg upp lager för lager</strong> Börja med bara <em>vänsterhanden (grundton på 1) + sång</em>. Lägg sedan till lugna treklanger i högerhanden på 1 och 3. Komplexa åttondelsgroove och motmelodier kommer allra sist.
        </div>
        <div class="physics-fact-item">
          <strong>Välj rätt tonart</strong> Måste du kämpa om höga toner bryter handens koordination ihop direkt. Tveka aldrig att använda ett <strong>capo</strong> eller transponera ±2 halvtoner, så att rösten bär avslappnat.
        </div>
        <div class="physics-fact-item">
          <strong>Planera in andningspauser</strong> Ofta snubblar man inte <em>inne i</em> en rad, utan före insatsen på nästa. Planera en medveten andningspaus på en fjärdedel före refrängen, medan instrumentet tryggt bär vidare.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-tips för mellanstunderna:</strong> Använd övningen <strong>Solfège</strong> eller <strong>Melodifraser</strong> i Lauscher till att först sjunga måltonen högt innan du trycker. Då kopplas öra, röst och grepp ihop direkt i vardagen.</p>
    </article>
  `;
},
  el: function renderSingAndPlayReferenceHTML_EL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Γιατί μας μπερδεύει ο συντονισμός</span>
        <span class="k-ratio-chip">Αυτόματος πιλότος και προσοχή</span>
      </div>
      <h4>Γιατί στην αρχή είναι τόσο δύσκολο να παίζεις και να τραγουδάς</h4>
      <p>
        Μόλις παίξεις και τραγουδήσεις μαζί, δύο εντελώς ξεχωριστά συστήματα μοιράζονται τον ίδιο χτύπο: τα <strong>χέρια</strong> (μνήμη της κίνησης, σχήματα συγχορδιών, ρυθμός) και η <strong>φωνή</strong> (ανάσα, ύψος, λόγια). Η προσοχή σου δεν μπορεί να ελέγχει ταυτόχρονα δύο <em>ολοκαίνουρια</em> μοτίβα.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Βάλε το ένα από τα δύο στον αυτόματο πιλότο</strong> Όταν φωνή και χέρια συγκρούονται, ο εγκέφαλός σου οδηγεί ακόμη συνειδητά και τα δύο. Λύση: εξάσκησε τη συνοδεία (ή τη φωνή) μέχρι να βγαίνει μόνη της, όπως ανεβαίνεις σκάλες.
        </div>
        <div class="physics-fact-item">
          <strong>Πρώτα ο ρυθμός, μετά το ύψος</strong> Τα περισσότερα κολλήματα είναι ρυθμικά, όχι λάθος νότες! Όταν μια συλλαβή πέφτει ανάμεσα σε δύο πενιές ή χτυπήματα, τα χέρια σταματούν, εκτός αν έχουν ξεκαθαρίσει πρώτα και οι δύο ρυθμοί.
        </div>
        <div class="physics-fact-item">
          <strong>Πρώτα με «λα» ή «ντου»</strong> Το να θυμάσαι στίχους ζητά πολλή προσοχή. Τραγούδησε τη μελωδία πρώτα με μία ουδέτερη συλλαβή και μένει χώρος για ύψος και γκρουβ.
        </div>
        <div class="physics-fact-item">
          <strong>Ένας κοινός εσωτερικός παλμός</strong> Άσε το πόδι σου ή τον μετρονόμο να κάνει κουμάντο. Η φωνή δεν κυνηγά το χέρι και το χέρι δεν περιμένει τη φωνή. <em>Και τα δύο</em> κλειδώνουν στον χτύπο.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Αποτελεσματική εξάσκηση σε 5 βήματα</span>
        <span class="k-ratio-chip">Μέθοδος βήμα βήμα</span>
      </div>
      <h4>Η δοκιμασμένη σειρά 5 βημάτων για κάθε τραγούδι</h4>
      <p>
        Μην ξεκινάς κάθε φορά από το μέτρο 1 για να κολλήσεις στην ίδια γέφυρα. Μοίρασε για λίγο τον συντονισμό σε πέντε βήματα:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Το τεστ της κουβέντας (αυτοματοποίησε τα χέρια):</strong> Παίξε για 1–2 λεπτά μόνο το γκρουβ ή τις συγχορδίες, μέχρι να μπορείς ταυτόχρονα να μετράς δυνατά ως το 20 ή να κουβεντιάζεις. Αν τα χέρια σκοντάφτουν όταν μιλάς, δώσε πρώτα στο όργανο άλλα 5 λεπτά μόνο του.
        </li>
        <li>
          <strong>2. Πες τα λόγια στον ρυθμό:</strong> Παίξε τις συγχορδίες και <strong>πες τους στίχους αυστηρά στον ρυθμό</strong>, σε ένα άνετο ύψος. Χωρίς μελωδία νιώθεις αμέσως ποιες συλλαβές πέφτουν πάνω στον χτύπο και ποιες ανάμεσα.
        </li>
        <li>
          <strong>3. Σημείωσε σημεία συνάντησης:</strong> Σημείωσε πού συναντιούνται χέρι και φωνή: <em>«Ο αντίχειρας χτυπά το μπάσο στη λέξη “νύχτα”»</em> ή <em>«Το “φως” πέφτει στην πενιά πάνω, ανάμεσα στο 2 και στο 3.»</em> Ο εγκέφαλος συντονίζεται εύκολα γύρω από συγκεκριμένες άγκυρες!
        </li>
        <li>
          <strong>4. Απλοποίησε τις συγχορδίες και κάνε λούπα 1–2 μέτρα:</strong> Ξεκίνα με <strong>μία μόνο συγχορδία στο 1</strong> και τραγούδα ελεύθερα από πάνω. Όταν στέκει, πρόσθεσε το 3 και μετά όλο το μοτίβο ή τον αρπισμό, πάντα σε μικρές λούπες 1–2 μέτρων!
        </li>
        <li>
          <strong>5. Αργή κίνηση (60 %) και «βουβό τραγούδι»:</strong> Κατέβασε το τέμπο σχεδόν στο μισό. Στις δύσκολες άρσεις παίξε μία φορά και σκέψου ή σχημάτισε με τα χείλη τη μελωδία χωρίς φωνή, την επόμενη μουρμούρισέ τη σιγά και μετά τραγούδησε κανονικά.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Καθημερινές ασκήσεις ανεξαρτησίας</span>
        <span class="k-ratio-chip">Δοκίμασε τώρα</span>
      </div>
      <h4>6 στοχευμένες ασκήσεις συντονισμού και ανεξαρτησίας</h4>
      <p>
        Μόλις 5–8 λεπτά με μία ή δύο από αυτές πριν από το ρεπερτόριό σου φέρνουν ανεξαρτησία πολύ πιο γρήγορα από την ατελείωτη επανάληψη:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Άσκηση 1: Μίλα και μέτρα:</strong> Παίξε μια ομαλή διαδοχή τεσσάρων συγχορδιών (<code>I – V – vi – IV</code>) με σταθερό ρυθμό και διάβασε ταυτόχρονα δυνατά μια παράγραφο ή μέτρα ανάποδα από το 20 ως το 1. Κανόνας: το γκρουβ δεν κουνιέται ούτε χιλιοστό.
        </li>
        <li>
          <strong>Άσκηση 2: Μία συγχορδία στο 1:</strong> Παίξε κάθε συγχορδία μία φορά στο 1 (ολόκληρο που ηχεί) και τραγούδησε από πάνω όλο το κουπλέ. Γυμνάζει φράσεις, ανάσα και ήρεμες αλλαγές συγχορδιών.
        </li>
        <li>
          <strong>Άσκηση 3: Τραγούδι πάνω σε ισοκράτη:</strong> Κράτα στο όργανό σου μια ανοιχτή θεμέλιο με πέμπτη (<code>Ντο3 + Σολ3</code>) και τραγούδησε από πάνω μελωδίες ή διαστήματα. Γυμνάζει την ανεξαρτησία της φωνής χωρίς να σε απασχολεί το αριστερό χέρι.
        </li>
        <li>
          <strong>Άσκηση 4: Πρόωρες είσοδοι και η παγίδα του «4-και»:</strong> Στην ποπ και στη soul η φωνή μπαίνει συχνά μισό χτύπο <em>νωρίτερα</em> (στο <code>4-και</code>), ενώ η κιθάρα ή το πιάνο αλλάζει κανονικά στο 1. Χτύπα σταθερά τέταρτα και τραγούδησε φράσεις που αρχίζουν ακριβώς στο «και».
        </li>
        <li>
          <strong>Άσκηση 5: Μπάσο που κινείται, νότα που μένει:</strong> Παίξε μια απλή γραμμή μπάσου (π.χ. <code>ντο – φα – σολ – ντο</code>), ενώ η φωνή κρατά μία σταθερή νότα (<code>σολ</code>, για λίγο ενάτη πάνω από τη φα). Ή το αντίστροφο: κράτα μία συγχορδία και τραγούδησε κλίμακες πάνω κάτω.
        </li>
        <li>
          <strong>Άσκηση 6: Έλεγχος 20 δευτερολέπτων με το κινητό:</strong> Ηχογράφησε μια μικρή λούπα και άκουσέ την αμέσως. Όταν ακούς από έξω, καταλαβαίνεις αμέσως πού χάνεις χτύπους ή πού βιάζεσαι.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Άσκηση 1: γκρουβ για να μιλάς από πάνω</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Άσκηση 3: ισοκράτης + μελωδία</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Άσκηση 4: παλμός και πρόωρη είσοδος</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Άσκηση 5: μπάσο που κινείται, νότα που μένει</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Συμβουλές ανά όργανο και συχνές παγίδες</span>
        <span class="k-ratio-chip">Κιθάρα, πιάνο και φωνή</span>
      </div>
      <h4>Συμβουλές για το όργανό σου, που γλιτώνουν εβδομάδες εκνευρισμού</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Κιθάρα: κράτα το εκκρεμές σε κίνηση</strong> Το χέρι που χτυπά είναι ένα εκκρεμές που δεν σταματά (<em>κάτω – πάνω – κάτω – πάνω</em>). Ακόμη και στις παύσεις ή όταν η φωνή έχει συγκοπές, μη σταματάς το χέρι. Απλώς πέρνα πάνω από τις χορδές χωρίς να τις αγγίζεις.
        </div>
        <div class="physics-fact-item">
          <strong>Πιάνο: ένα στρώμα ρυθμού τη φορά</strong> Ξεκίνα μόνο με <em>θεμελίους στο αριστερό χέρι στο 1 + φωνή</em>. Μετά πρόσθεσε ήρεμες τρίφωνες στο δεξί, στο 1 και στο 3. Τα πυκνά όγδοα και οι δεύτερες γραμμές έρχονται στο τέλος.
        </div>
        <div class="physics-fact-item">
          <strong>Βάλε το κομμάτι σε άνετη τονικότητα</strong> Όταν η φωνή ζορίζεται ψηλά, χαλά αμέσως και ο συντονισμός των χεριών. Μη διστάζεις να βάλεις <strong>καποτάστο</strong> ή να μεταφέρεις ±2 ημιτόνια, ώστε η φωνή σου να βγαίνει αβίαστα.
        </div>
        <div class="physics-fact-item">
          <strong>Υπολόγισε την ανάσα σαν νότα</strong> Συχνά σκοντάφτεις ανάμεσα στους στίχους και όχι μέσα στο μέτρο! Κράτησε πριν από το ρεφρέν ένα τέταρτο για συνειδητή εισπνοή, ενώ το όργανο συνεχίζει ήρεμα από κάτω.
        </div>
      </div>
      <p class="k-tip"><strong>Συμβουλή για τον Lauscher:</strong> Στις ασκήσεις <strong>Σολφέζ</strong> και <strong>Μελωδίες</strong> τραγούδησε τη νότα-στόχο δυνατά <em>πριν</em> πατήσεις το πλήκτρο. Έτσι αυτί, φωνή και χέρια γίνονται ένα αντανακλαστικό.</p>
    </article>
  `;
},
  fi: function renderSingAndPlayReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Miksi koordinaatio takkuaa</span>
        <span class="k-ratio-chip">Automaatio ja huomio</span>
      </div>
      <h4>Miksi laulaminen soittaessa tuntuu aluksi niin vaikealta</h4>
      <p>
        Heti kun soitat ja laulat yhtä aikaa, kaksi erillistä järjestelmää jakaa saman sykkeen: <strong>kätesi</strong> (liikemuisti, soinnut, komppaus) ja <strong>äänesi</strong> (hengitys, sävelkorkeus, sanat). Työmuisti ei pysty ohjaamaan tarkasti kahta <em>aivan uutta</em> kuviota yhtä aikaa.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Ainakin toisen täytyy kulkea itsestään</strong> Kun ääni ja kädet törmäävät, aivosi ohjaavat vielä molempia tietoisesti. Ratkaisu: harjoittele säestystä (tai laulumelodiaa), kunnes se kulkee itsestään kuin portaiden nousu.
        </div>
        <div class="physics-fact-item">
          <strong>Rytmi ennen sävelkorkeutta</strong> Useimmat jumit johtuvat rytmistä, eivät vääristä sävelistä! Kun tavu osuu lyöntien väliin, kädet pysähtyvät – ellei molempia rytmejä ole selvitetty ensin.
        </div>
        <div class="physics-fact-item">
          <strong>Hyräile ensin ”la” tai ”duu”</strong> Sanojen muistaminen vie valtavasti kapasiteettia. Kun hyräilet melodian ensin yhdellä neutraalilla tavulla, huomio vapautuu sävelkorkeuteen ja grooveen.
        </div>
        <div class="physics-fact-item">
          <strong>Yksi yhteinen sisäinen syke</strong> Anna jalan kevyen naputuksen tai metronomin olla pomo – ääni ei juokse käden perässä eikä käsi odota ääntä; <em>molemmat</em> lukittuvat sykkeeseen.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Näin harjoittelet tehokkaasti: 5 askelta</span>
        <span class="k-ratio-chip">Askel askeleelta</span>
      </div>
      <h4>Toimiva viiden askelen harjoitus mihin tahansa kappaleeseen</h4>
      <p>
        Älä aloita aina ensimmäisestä tahdista ja kompastu joka kerta samaan kohtaan, vaan jaa koordinaatio hetkeksi viiteen tarkkaan askeleeseen:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Juttelutesti (kädet kulkemaan itsestään):</strong> Kierrätä pelkkää groovea tai sointukuviota 1–2 minuuttia, kunnes pystyt samalla laskemaan ääneen kahteenkymmeneen tai juttelemaan sujuvasti. Jos kädet takeltelevat puhuessa, harjoittele soitinta ensin 5 minuuttia yksin.
        </li>
        <li>
          <strong>2. Puhu sanat rytmissä:</strong> Soita soinnut ja <strong>puhu sanat tarkasti tahdissa</strong> yhdellä mukavalla korkeudella. Ilman melodiaa tunnet heti, mitkä tavut osuvat iskuille ja mitkä lyöntien väliin.
        </li>
        <li>
          <strong>3. Merkitse kiintopisteet:</strong> Merkitse tarkat kohtaamispaikat: <em>”Peukalon bassosävel osuu sanaan ’yö’”</em> tai <em>”sana ’vapaa’ osuu ylöslyöntiin kakkosen ja kolmosen väliin”</em>. Selvien ankkurien ympärillä aivot koordinoivat saumattomasti!
        </li>
        <li>
          <strong>4. Riisu soinnut ja kierrätä 1–2 tahtia:</strong> Aloita <strong>yhdellä sointulyönnillä ykkösellä</strong> ja laula vapaasti sen päällä. Kun se on varmaa, lisää kolmonen ja palauta sitten koko komppi tai murtosointu – aina tiukoissa 1–2 tahdin silmukoissa!
        </li>
        <li>
          <strong>5. Hidastus (60 %) ja ”haamulaulu”:</strong> Puolita tempo lähes kokonaan. Hankalissa kohotahdeissa muodosta melodia ensin äänettömästi huulilla tai mielessäsi samalla kun soitat, hyräile seuraavalla kierroksella hiljaa ja laula sitten täydellä äänellä.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Itsenäisyysharjoituksia joka päivälle</span>
        <span class="k-ratio-chip">Kokeile heti</span>
      </div>
      <h4>6 kohdennettua harjoitusta koordinaatioon ja itsenäisyyteen</h4>
      <p>
        Vain 5–8 minuuttia yhtä tai kahta näistä ennen omia kappaleita vahvistaa itsenäisyyttä paljon nopeammin kuin sinnikäs toistaminen:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Harjoitus 1 – Puhu ja laske:</strong> Soita tasaista neljän soinnun kulkua (<code>I – V – vi – IV</code>) rauhallisella kompilla ja lue samalla kappale tekstiä ääneen tai laske takaperin 20:stä 1:een. Sääntö: groove ei saa horjua milliäkään.
        </li>
        <li>
          <strong>Harjoitus 2 – Ykkösen ankkuri:</strong> Soita jokainen sointu kerran ykkösellä (pitkänä kokonuottina) ja laula koko säkeistö sen päällä. Kehittää fraseerausta, hengityksen hallintaa ja kiireettömiä soinnunvaihtoja.
        </li>
        <li>
          <strong>Harjoitus 3 – Viritys bordunaan:</strong> Pidä soittimellasi avointa perussävelen ja kvintin bordunaa (<code>C3 + G3</code>) ja laula sen päällä melodioita tai intervalleja. Kehittää äänen itsenäisyyttä ilman, että vasen käsi häiritsee.
        </li>
        <li>
          <strong>Harjoitus 4 – Ennakot ja ”4 ja” -ansa:</strong> Popissa ja soulissa laulu alkaa usein puoli iskua <em>etuajassa</em> (kohdassa <code>4 ja</code>), kun kitara tai piano vaihtaa vasta ykkösellä. Taputa tasaisia neljäsosia ja laula fraaseja, jotka alkavat täsmälleen ”ja”-kohdasta.
        </li>
        <li>
          <strong>Harjoitus 5 – Liikkuva basso ja pitkä laulusävel:</strong> Soita yksinkertaista bassokulkua (esim. <code>C – F – G – C</code>) ja pidä laulaen yhtä säveltä (<code>G</code>, joka on F:n päällä hetken nooni) – tai toisin päin: pidä yhtä sointua ja laula asteikkoja rauhassa ylös ja alas.
        </li>
        <li>
          <strong>Harjoitus 6 – 20 sekunnin puhelintesti:</strong> Äänitä puhelimella yksi lyhyt silmukka ja kuuntele se heti. Ulkopuolelta kuulet heti piilossa olleet pudonneet iskut ja kiirehtimisen.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Harjoitus 1: groove puheen alle</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Harjoitus 3: borduna + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Harjoitus 4: syke ja ennakko</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Harjoitus 5: liikkuva basso, pitkä sävel</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Soitinkohtaisia vinkkejä ja tavallisia ansoja</span>
        <span class="k-ratio-chip">Kitara, piano ja laulu</span>
      </div>
      <h4>Vinkkejä, jotka säästävät viikkojen turhautumiselta</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Kitara: pidä heiluri liikkeessä</strong> Lyöntikäsi on katkeamaton metronomin heiluri (<em>alas – ylös – alas – ylös</em>). Älä pysäytä kättä edes tauoissa tai laulun synkopoiduissa kohotahdeissa – anna sen kulkea kielten ohi ilmassa.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: yksi rytmikerros kerrallaan</strong> Aloita pelkästään <em>vasemman käden pohjasävelillä ykkösellä + laululla</em>. Lisää sitten oikean käden rauhalliset kolmisoinnut iskuille 1 ja 3. Vilkas kahdeksasosakomppi tai vastaäänet tulevat vasta aivan lopuksi.
        </div>
        <div class="physics-fact-item">
          <strong>Transponoi mukavaan äänialaan</strong> Ponnistelu liian korkeilla sävelillä sekoittaa heti myös käsien koordinaation. Käytä rohkeasti <strong>capoa</strong> tai transponoi ±2 puolisävelaskelta, niin ääni kantaa vaivatta.
        </div>
        <div class="physics-fact-item">
          <strong>Suunnittele hengitykset kuin nuotit</strong> Kompastukset osuvat usein juuri säkeiden väliin eikä keskelle tahtia! Varaa ennen kertosäkeen alkua yksi tarkoituksellinen neljäsosan hengitys samalla, kun soitin jatkaa tasaisesti alla.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscherin lisävinkki:</strong> Kokeile harjoituksissa <strong>Solmisaatio</strong> ja <strong>Melodiat</strong> laulaa haettu sävel ääneen <em>ennen</em> kuin napautat kosketinta – näin korva, ääni ja kädet kytkeytyvät yhdeksi refleksiksi.</p>
    </article>
  `;
},
  pt: function renderSingAndPlayReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Por que a coordenação atrapalha</span>
        <span class="k-ratio-chip">Piloto automático &amp; foco</span>
      </div>
      <h4>Por que cantar e tocar ao mesmo tempo parece tão difícil no começo</h4>
      <p>
        Assim que você toca e canta ao mesmo tempo, dois sistemas bem diferentes dividem o mesmo pulso: as <strong>mãos</strong> (memória motora, formas de acordes, batida) e a <strong>voz</strong> (respiração, altura, letra). A memória de trabalho simplesmente não consegue comandar dois padrões <em>totalmente novos</em> de uma vez.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Ponha pelo menos uma mão no piloto automático</strong> Se a voz e as mãos se atrapalham, o cérebro ainda está dirigindo as duas. A solução: treine o acompanhamento (ou a linha vocal) até ele andar sozinho, como quem sobe uma escada.
        </div>
        <div class="physics-fact-item">
          <strong>Primeiro o ritmo, depois a altura</strong> A maioria dos tropeços é rítmica, e não nota errada! Quando uma sílaba cai entre duas batidas ou teclas, as mãos travam, a não ser que os dois ritmos já estejam bem claros.
        </div>
        <div class="physics-fact-item">
          <strong>Primeiro cante em “lá” ou “du”</strong> Lembrar a letra consome muita atenção. Cantarolar a melodia em uma única sílaba neutra deixa a cabeça livre para a altura certa e o groove.
        </div>
        <div class="physics-fact-item">
          <strong>Um só pulso interno</strong> Deixe o pé ou o metrônomo mandar. A voz não corre atrás da mão, e a mão não espera a voz: <em>as duas</em> seguem o pulso.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Praticar bem em 5 passos</span>
        <span class="k-ratio-chip">Método passo a passo</span>
      </div>
      <h4>A rotina de 5 passos que funciona em qualquer música</h4>
      <p>
        Em vez de recomeçar do compasso 1 e tropeçar toda vez na mesma ponte, divida a coordenação por alguns minutos em cinco passos focados:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. O teste da conversa (automatizar as mãos):</strong> repita só o groove ou o padrão de acordes por 1 a 2 minutos, até conseguir contar em voz alta até 20 ou conversar por cima sem problema. Se as mãos vacilam enquanto você fala, dê ao instrumento mais 5 minutos sozinho.
        </li>
        <li>
          <strong>2. Fale a letra no ritmo:</strong> toque os acordes e <strong>fale a letra rigorosamente no tempo</strong>, em um tom confortável. Sem a melodia, você percebe na hora quais sílabas caem no tempo e quais caem entre as batidas.
        </li>
        <li>
          <strong>3. Marque pontos de encontro:</strong> anote exatamente onde mão e voz se encontram: <em>“O polegar no baixo cai na palavra ‘noite’”</em> ou <em>“‘sol’ cai na batida para cima, bem entre 2 e 3”</em>. O cérebro coordena com facilidade em torno de âncoras concretas!
        </li>
        <li>
          <strong>4. Simplifique os acordes &amp; repita 1–2 compassos:</strong> comece com literalmente <strong>um acorde no tempo 1</strong> e cante livremente por cima. Quando estiver firme, acrescente o tempo 3 e depois volte à batida ou ao dedilhado completo, sempre em trechos curtos de 1 a 2 compassos!
        </li>
        <li>
          <strong>5. Câmera lenta (60%) &amp; “canto fantasma”:</strong> reduza o andamento quase à metade. Em entradas difíceis, primeiro só mexa os lábios ou pense a melodia enquanto toca; depois murmure baixinho; e então cante com voz plena.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Exercícios diários de independência</span>
        <span class="k-ratio-chip">Experimente agora</span>
      </div>
      <h4>6 exercícios certeiros de coordenação &amp; independência</h4>
      <p>
        Bastam 5 a 8 minutos com um ou dois destes exercícios antes do repertório para ganhar independência muito mais rápido do que com repetição à força:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Exercício 1 – Falar &amp; contar:</strong> toque uma progressão tranquila de quatro acordes (<code>I – V – vi – IV</code>) com batida ou groove de piano constante, enquanto lê um parágrafo em voz alta ou conta de 20 até 1. Regra: o groove não pode balançar nem um milímetro.
        </li>
        <li>
          <strong>Exercício 2 – Âncora no tempo 1:</strong> toque cada acorde uma única vez no tempo 1 (semibreve sustentada) e cante a estrofe inteira enquanto ele soa. Treina o fraseado, o controle da respiração e trocas de acorde suaves, sem pressa.
        </li>
        <li>
          <strong>Exercício 3 – Afinar com o bordão:</strong> sustente uma quinta vazia (<code>C3 + G3</code>) no instrumento e cante melodias ou intervalos por cima. Treina a independência da afinação, sem distrair a mão esquerda.
        </li>
        <li>
          <strong>Exercício 4 – Antecipações &amp; a armadilha do “4 e”:</strong> no pop e no soul, a voz entra muitas vezes meio tempo <em>antes</em> (no <code>4 e</code>), enquanto o violão ou o piano troca o acorde só no tempo 1. Marque semínimas constantes e cante frases que começam bem no “e”.
        </li>
        <li>
          <strong>Exercício 5 – Baixo em movimento, voz parada:</strong> toque uma linha de baixo simples (por exemplo, <code>Dó – Fá – Sol – Dó</code>) enquanto a voz sustenta uma única nota (<code>Sol</code>, que sobre Fá vira por um momento a 9ª). Ou inverta: segure um acorde e cante escalas para cima e para baixo.
        </li>
        <li>
          <strong>Exercício 6 – O teste de 20 segundos no celular:</strong> grave um trecho curto e ouça logo em seguida. De fora, você percebe na hora tempos perdidos ou pressa que não notou ao tocar.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Exercício 1: Groove para falar por cima</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Exercício 3: Bordão + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Exercício 4: Pulso e antecipação</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Exercício 5: Baixo em movimento, nota sustentada</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Dicas por instrumento &amp; armadilhas comuns</span>
        <span class="k-ratio-chip">Violão, piano &amp; voz</span>
      </div>
      <h4>Conselhos que poupam semanas de frustração</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Violão: mantenha o pêndulo em movimento</strong> O antebraço que bate as cordas é um pêndulo de metrônomo que nunca para (<em>baixo – cima – baixo – cima</em>). Mesmo nas pausas ou em entradas sincopadas da voz, não pare o braço: só passe no ar, sem tocar as cordas.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: um ritmo de cada vez</strong> Comece só com <em>fundamentais da mão esquerda no tempo 1 + canto</em>. Depois acrescente tríades calmas na mão direita, no 1 e no 3. Acompanhamento em colcheias ou contracantos entram só no final.
        </div>
        <div class="physics-fact-item">
          <strong>Transponha para uma região confortável</strong> Forçar notas agudas desconfortáveis destrói na hora a coordenação das mãos. Não hesite em usar um <strong>capotraste</strong> ou transpor ±2 semitons, para a voz soar sem esforço.
        </div>
        <div class="physics-fact-item">
          <strong>Planeje a respiração como se fosse nota</strong> Muitos tropeços acontecem entre duas frases, e não no meio do compasso! Reserve de propósito um tempo de semínima para respirar antes do refrão, enquanto o instrumento segue firme por baixo.
        </div>
      </div>
      <p class="k-tip"><strong>Dica extra do Lauscher:</strong> nos exercícios <strong>Solfejo</strong> e <strong>Melodias</strong>, tente cantar a nota em voz alta <em>antes</em> de tocar na tecla. Assim ouvido, voz e mãos viram um único reflexo.</p>
    </article>
  `;
},
  ja: function renderSingAndPlayReferenceHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. なぜうまくそろわないのか</span>
        <span class="k-ratio-chip">自動化と集中</span>
      </div>
      <h4>弾きながら歌うのが、はじめは難しいわけ</h4>
      <p>
        弾きながら歌うと、2つのまったく別の仕組みが、同じ拍を分け合います。<strong>手</strong>（動きの記憶、コードの形、ストローク）と、<strong>声</strong>（息、音の高さ、歌詞）です。作業記憶は、2つの<em>新しい</em>動きを同時に細かく管理できません。
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>少なくとも片方の手は自動で</strong> 声と手がぶつかるのは、脳がまだ両方を意識して動かしているからです。伴奏（または歌）を、階段を上るように自然にできるまで練習しましょう。
        </div>
        <div class="physics-fact-item">
          <strong>音の高さより先にリズムを</strong> つまずきの多くは、音の間違いではなくリズムです！ 歌詞の音がストロークや打鍵の間に来ると、手が止まってしまいます。先に両方のリズムを整理しておきましょう。
        </div>
        <div class="physics-fact-item">
          <strong>まずは「ラ」や「ルー」で</strong> 歌詞を覚えると、脳の力をたくさん使います。はじめはメロディを1つの音（ことば）で歌うと、音の高さとグルーヴに集中できます。
        </div>
        <div class="physics-fact-item">
          <strong>共通の拍を1つ</strong> 足で軽く刻む拍か、メトロノームを基準にしましょう。声が手を追うのでも、手が声を待つのでもなく、<em>両方</em>が拍に合わせます。
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 5つのステップで効果的に練習する</span>
        <span class="k-ratio-chip">1歩ずつ進む方法</span>
      </div>
      <h4>どんな曲にも使える、確かな5つのステップ</h4>
      <p>
        毎回1小節目からやり直して、同じところでつまずく代わりに、5つのステップに分けて練習しましょう。
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. 会話テスト（手を自動に）：</strong>伴奏の形だけを1〜2分繰り返し、声に出して20まで数えたり、おしゃべりしたりできるようにします。話すと手が乱れるなら、楽器だけであと5分練習しましょう。
        </li>
        <li>
          <strong>2. 歌詞をリズムで話す：</strong>コードを弾きながら、<strong>歌詞をリズムどおりに</strong>、楽な高さで話します。メロディがないので、どの音が拍に乗り、どの音が拍の間に来るかがすぐにわかります。
        </li>
        <li>
          <strong>3. 目印を決める：</strong>合わせる場所を具体的に決めます。<em>「『夜』のところで親指の低音」</em>、<em>「『空』は2と3の間のアップストローク」</em>のように。脳は、具体的な目印があると、ずっと楽に動きを合わせられます！
        </li>
        <li>
          <strong>4. 伴奏を減らし、1〜2小節を繰り返す：</strong>はじめは<strong>1拍目にコードを1回だけ</strong>弾いて、その上で自由に歌います。安定したら3拍目を加え、最後にストロークやアルペジオを全部戻します。いつも1〜2小節の短い繰り返しで！
        </li>
        <li>
          <strong>5. スローモーション（60%）と「無音で歌う」：</strong>テンポを半分近くまで落とします。難しい入りでは、まず弾きながら頭の中で歌い、次に小さくハミング、最後に普通の声で歌います。
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. 手と声を独立させる毎日の練習</span>
        <span class="k-ratio-chip">今すぐ試せる</span>
      </div>
      <h4>手と声を独立させる、6つの練習</h4>
      <p>
        レパートリーの前に、1つか2つを5〜8分やるだけで、ただ繰り返すよりずっと早く身につきます。
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>練習1 – 話す、数える：</strong>なめらかな4つのコード（<code>I – V – vi – IV</code>）を安定して弾きながら、文章を声に出して読むか、20から1まで逆に数えます。グルーヴは、少しも揺らさないこと。
        </li>
        <li>
          <strong>練習2 – 1拍目だけ弾く：</strong>どのコードも1拍目に1回だけ弾いて（全音符）、その響きの上で1番を通して歌います。フレーズ、息づかい、落ち着いたコードチェンジの練習になります。
        </li>
        <li>
          <strong>練習3 – 持続音の上で歌う：</strong>根音と5度（<code>C3 + G3</code>）を楽器で伸ばし、その上でメロディや音程を歌います。手の動きに気を取られずに、音の高さの独立を鍛えます。
        </li>
        <li>
          <strong>練習4 – 先取りと「4と」の落とし穴：</strong>ポップスやソウルの歌は、半拍<em>早く</em>（<code>「4と」</code>で）入ることがよくあります。ギターやピアノのコードは1拍目で変わります。4分音符を刻みながら、ちょうど「と」で始まるフレーズを歌いましょう。
        </li>
        <li>
          <strong>練習5 – 動く低音と、伸ばす声：</strong>簡単なベースの動き（例：<code>C – F – G – C</code>）を弾きながら、声は1つの音（<code>G</code>。Fの上では一瞬9度になります）を伸ばします。逆に、コードを伸ばしながら音階を上下に歌うのもよい練習です。
        </li>
        <li>
          <strong>練習6 – 20秒の録音チェック：</strong>短い繰り返しをスマートフォンで録音し、すぐに聴きます。外から聴くと、抜けた拍や走ったところがすぐに見つかります。
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 練習1：話すためのグルーヴ</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ 練習3：持続音＋メロディ</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ 練習4：拍と先取り</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ 練習5：動く低音、伸ばす音</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 楽器のコツと、よくある落とし穴</span>
        <span class="k-ratio-chip">ギター、ピアノ、声</span>
      </div>
      <h4>何週間もの苦労を減らす、楽器ごとのコツ</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>ギター：振り子を止めない</strong> ストロークの腕は、止まらないメトロノームの振り子です（<em>ダウン – アップ – ダウン – アップ</em>）。休符でも、歌がずれて入るところでも、腕は動かし続け、弦に触れずに空振りします。
        </div>
        <div class="physics-fact-item">
          <strong>ピアノ：リズムを1つずつ重ねる</strong> はじめは<em>左手の根音を1拍目に＋歌</em>だけ。次に、右手の落ち着いた三和音を1拍目と3拍目に加えます。細かい8分音符や対旋律は、いちばん最後です。
        </div>
        <div class="physics-fact-item">
          <strong>楽に歌える高さに移調する</strong> 高すぎる音で力むと、手の動きもすぐに乱れます。遠慮なく<strong>カポ</strong>を使うか、±2半音ほど移調して、声が楽に出る高さにしましょう。
        </div>
        <div class="physics-fact-item">
          <strong>息つぎも音符のように決めておく</strong> つまずきは、小節の途中よりも、行と行の間でよく起こります！ サビの前に、4分音符1つ分の息つぎをわざと入れましょう。楽器はその間も落ち着いて弾き続けます。
        </div>
      </div>
      <p class="k-tip"><strong>Lauscherのコツ：</strong><strong>階名</strong>や<strong>メロディ</strong>の練習で、鍵盤をタップする<em>前に</em>、問題の音を声に出して歌ってみましょう。耳、声、手が1つにつながります。</p>
    </article>
  `;
},
  ko: function renderSingAndPlayReferenceHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. 왜 잘 안 맞을까요?</span>
        <span class="k-ratio-chip">자동화와 집중</span>
      </div>
      <h4>연주하면서 노래하기가 처음에 어려운 까닭</h4>
      <p>
        연주하면서 노래하면 전혀 다른 두 체계가 같은 박을 나눠 써요. <strong>손</strong>(동작의 기억, 코드 폼, 스트로크)과 <strong>목소리</strong>(호흡, 음높이, 가사)예요. 작업 기억은 <em>새로운</em> 동작 두 가지를 한꺼번에 세세히 다룰 수 없어요.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>적어도 한쪽은 저절로</strong> 목소리와 손이 부딪치는 것은 뇌가 아직 둘 다 신경 써서 움직이기 때문이에요. 반주(또는 노래)를 계단 오르듯 저절로 할 수 있을 때까지 연습하세요.
        </div>
        <div class="physics-fact-item">
          <strong>음높이보다 리듬 먼저</strong> 막히는 까닭은 대개 틀린 음이 아니라 리듬이에요! 가사의 음절이 스트로크나 타건 사이에 오면 손이 멈춰요. 두 리듬을 먼저 정리해 두세요.
        </div>
        <div class="physics-fact-item">
          <strong>처음에는 ‘라’나 ‘루’로</strong> 가사를 외우는 데는 뇌의 힘이 많이 들어요. 처음에는 멜로디를 한 음절로 노래하면 음높이와 그루브에 집중할 수 있어요.
        </div>
        <div class="physics-fact-item">
          <strong>함께 쓰는 박 하나</strong> 발로 가볍게 치는 박이나 메트로놈을 기준으로 삼으세요. 목소리가 손을 따라가거나 손이 목소리를 기다리는 것이 아니라, <em>둘 다</em> 박에 맞춰요.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 다섯 단계로 효과 있게 연습하기</span>
        <span class="k-ratio-chip">한 걸음씩 가는 방법</span>
      </div>
      <h4>어떤 노래에나 쓸 수 있는 확실한 다섯 단계</h4>
      <p>
        매번 첫 마디부터 다시 시작해 똑같은 곳에서 막히는 대신, 다섯 단계로 나눠 연습하세요.
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. 대화 테스트 (손을 저절로):</strong> 반주 패턴만 1~2분 되풀이하면서 소리 내어 20까지 세거나 이야기할 수 있게 해요. 말할 때 손이 흐트러지면 악기만 5분 더 연습하세요.
        </li>
        <li>
          <strong>2. 가사를 리듬대로 말하기:</strong> 코드를 연주하면서 <strong>가사를 리듬에 꼭 맞춰</strong> 편한 높이로 말해요. 멜로디가 없어서 어느 음절이 박에 오고 어느 음절이 박 사이에 오는지 바로 알 수 있어요.
        </li>
        <li>
          <strong>3. 표지 정하기:</strong> 맞출 자리를 구체적으로 정해요. <em>‘“밤”에서 엄지로 베이스’</em>, <em>‘“하늘”은 2와 3 사이의 업 스트로크’</em>처럼요. 뇌는 구체적인 표지가 있으면 동작을 훨씬 쉽게 맞춰요!
        </li>
        <li>
          <strong>4. 반주를 줄이고 1~2마디 되풀이하기:</strong> 처음에는 <strong>첫 박에 코드를 한 번만</strong> 치고 그 위에서 자유롭게 노래해요. 안정되면 3박을 더하고, 마지막에 스트로크나 아르페지오를 모두 되돌려요. 언제나 1~2마디씩 짧게 되풀이하세요!
        </li>
        <li>
          <strong>5. 느린 동작 (60%)과 ‘소리 없이 노래하기’:</strong> 템포를 절반 가까이 낮춰요. 어려운 시작 부분에서는 먼저 연주하면서 머릿속으로 노래하고, 그다음 작게 허밍하고, 마지막에 보통 목소리로 불러요.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. 손과 목소리를 따로 움직이는 매일 연습</span>
        <span class="k-ratio-chip">바로 해 볼 수 있어요</span>
      </div>
      <h4>손과 목소리의 독립을 위한 연습 6가지</h4>
      <p>
        레퍼토리를 시작하기 전에 한두 가지를 5~8분만 해도, 그냥 되풀이하는 것보다 훨씬 빨리 몸에 익어요.
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>연습 1 – 말하기, 세기:</strong> 매끄러운 네 코드(<code>I – V – vi – IV</code>)를 안정되게 연주하면서 글을 소리 내어 읽거나 20부터 1까지 거꾸로 세요. 그루브는 조금도 흔들리지 않게 하세요.
        </li>
        <li>
          <strong>연습 2 – 첫 박만 치기:</strong> 코드마다 첫 박에 한 번만 치고(온음표) 그 울림 위에서 1절을 끝까지 불러요. 프레이징, 숨, 차분한 코드 바꾸기에 좋은 연습이에요.
        </li>
        <li>
          <strong>연습 3 – 지속음 위에서 노래하기:</strong> 근음과 5도(<code>C3 + G3</code>)를 악기로 길게 울리고 그 위에서 멜로디나 음정을 노래해요. 손동작에 신경 쓰지 않고 음높이의 독립을 길러요.
        </li>
        <li>
          <strong>연습 4 – 먼저 들어가기와 ‘4&’의 함정:</strong> 팝과 소울의 노래는 반 박 <em>일찍</em>(<code>‘4&’</code>에서) 들어올 때가 많아요. 기타나 피아노의 코드는 첫 박에서 바뀌어요. 4분음표를 치면서 꼭 ‘&’에서 시작하는 프레이즈를 노래하세요.
        </li>
        <li>
          <strong>연습 5 – 움직이는 베이스, 머무는 목소리:</strong> 간단한 베이스 움직임(예: <code>C – F – G – C</code>)을 연주하면서 목소리는 한 음(<code>G</code>, F 위에서는 잠깐 9도가 돼요)을 길게 끌어요. 거꾸로 코드를 길게 울리며 음계를 오르내리는 것도 좋은 연습이에요.
        </li>
        <li>
          <strong>연습 6 – 20초 녹음 확인:</strong> 짧은 반복을 휴대폰으로 녹음해서 바로 들어 보세요. 밖에서 들으면 빠진 박이나 빨라진 곳을 금방 찾아요.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 연습 1: 말하기를 위한 그루브</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ 연습 3: 지속음 + 멜로디</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ 연습 4: 박과 먼저 들어가기</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ 연습 5: 움직이는 베이스, 머무는 음</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 악기별 요령과 흔한 함정</span>
        <span class="k-ratio-chip">기타, 피아노, 목소리</span>
      </div>
      <h4>몇 주의 고생을 덜어 주는 악기별 요령</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>기타: 추를 멈추지 않기</strong> 스트로크하는 팔은 멈추지 않는 메트로놈의 추예요(<em>다운 – 업 – 다운 – 업</em>). 쉼표에서도, 노래가 어긋나게 들어오는 곳에서도 팔을 계속 움직이고 줄에 닿지 않게 헛쳐요.
        </div>
        <div class="physics-fact-item">
          <strong>피아노: 리듬을 하나씩 쌓기</strong> 처음에는 <em>첫 박에 왼손 근음 + 노래</em>만 해요. 그다음 오른손의 차분한 3화음을 1박과 3박에 더해요. 잘게 나눈 8분음표나 대선율은 맨 마지막이에요.
        </div>
        <div class="physics-fact-item">
          <strong>편하게 부를 수 있는 높이로 조옮김하기</strong> 너무 높은 음에서 힘이 들어가면 손도 금방 흐트러져요. 망설이지 말고 <strong>카포</strong>를 쓰거나 반음 ±2개쯤 옮겨서 목소리가 편한 높이로 맞추세요.
        </div>
        <div class="physics-fact-item">
          <strong>숨 쉬는 자리도 음표처럼 정해 두기</strong> 막히는 일은 마디 가운데보다 줄과 줄 사이에서 더 자주 생겨요! 후렴 앞에 4분음표 하나만큼 숨 쉴 틈을 일부러 넣으세요. 그동안 악기는 차분히 이어 가요.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher 요령:</strong> <strong>계이름</strong>이나 <strong>멜로디</strong> 연습에서 건반을 누르기 <em>전에</em> 문제 음을 소리 내어 불러 보세요. 귀, 목소리, 손이 하나로 이어져요.</p>
    </article>
  `;
},
  hu: function renderSingAndPlayReferenceHTML_HU() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Az összehangolás elve</span>
        <span class="k-ratio-chip">Robotpilóta és fókusz</span>
      </div>
      <h4>Miért botladozik eleinte az egyidejű éneklés és játék</h4>
      <p>
        Ha egyszerre játszol és énekelsz, két teljesen különböző rendszer osztozik ugyanazon az ütemen: a <strong>kezed</strong> (finommozgás, fogásváltás, pengetés vagy billentés) és a <strong>hangod</strong> (légzés, hangmagasság, szöveg). A munkamemóriánk azonban nem tud egyszerre két <em>új</em> folyamatot tudatosan irányítani.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Legalább az egyik rendszer robotpilótán</strong>
          Ha a két szólam „összeakad”, az agyad még mindkettőn tudatosan gondolkodik. A megoldás: előbb a kíséretet (vagy előbb az éneket) sajátítsd el annyira, hogy magától menjen, mint a lépcsőzés.
        </div>
        <div class="physics-fact-item">
          <strong>Előbb a ritmus, aztán a hangmagasság</strong>
          A legtöbb elakadás ritmikai, nem hamis hang! Amint egy szótag két pengetés közé esik, a kéz megtorpan – hacsak az időzítést előbb külön össze nem kapcsoltad.
        </div>
        <div class="physics-fact-item">
          <strong>Előbb dúdolj egy „la” vagy „du” szótagra</strong>
          A dalszöveg rengeteg nyelvi figyelmet köt le. Ha egy részt előbb egyetlen szótagra énekelsz, teljes figyelmed marad az intonációra és a groove-ra.
        </div>
        <div class="physics-fact-item">
          <strong>Közös lüktetés a testben</strong>
          Egy szelíden járó láb vagy egy belső metronóm a közös karmester – nem a hang igazodik a kézhez vagy fordítva, hanem <em>mindkettő</em> a lüktetéshez.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Hatékony gyakorlás 5 lépésben</span>
        <span class="k-ratio-chip">Gyakorlati módszer</span>
      </div>
      <h4>A bevált ötlépéses módszer minden dalhoz</h4>
      <p>
        Ahelyett, hogy az egész dalt újra meg újra elölről próbálnád, és mindig ugyanott botlanál meg, bontsd az összjátékot röviden öt világos fokozatra:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. A beszélgetéspróba (a kéz automatizálása):</strong> 1–2 percig csak a kíséretmintát játszd, amíg közben lazán el nem tudsz számolni 20-ig, vagy rövid beszélgetést folytatni. Ha beszéd közben a kéz megakad, a hangszernek előbb még 5 nyugodt perc kell egyedül.
        </li>
        <li>
          <strong>2. Ritmus beszéddel, ének helyett:</strong> játszd végig az akkordjaidat, és <strong>mondd rá a szöveget pontos ritmusban</strong>, kényelmes beszédhangon. A dallam terhe nélkül azonnal érzed, mely szótagok esnek az ütésekre és közéjük.
        </li>
        <li>
          <strong>3. Kapcsolódási pontok jelölése („szótag találkozik ütéssel”):</strong> írj fel vagy gondolj magadban világos kapcsolódásokat: <em>„Az »éj« szónál fogom a basszushangot”</em> vagy <em>„A »szép« szótag pontosan a 2 és a 3 közötti felfelé pengetésre jön”</em>. Az agy pontos találkozási pontokon tanul!
        </li>
        <li>
          <strong>4. A kíséret erős leegyszerűsítése és 1 ütemes ismétlések:</strong> előbb csak <strong>egyetlen akkordot játssz az 1. ütésre</strong>, és énekeld fölötte végig a frázist. Csak ha ez könnyedén megy, jöjjön hozzá a 3. ütés, később a teljes pengetés- vagy kíséretminta – mindig csak 1–2 ütem ismétlésével!
        </li>
        <li>
          <strong>5. Lassítás (60%) és „néma éneklés”:</strong> csökkentsd jócskán a tempót. A nehéz belépéseknél egy menetben csak fejben, némán gondold végig a dallamot, a következőben dúdold halkan, aztán énekeld szabadon.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Konkrét gyakorlatok a mindennapokra</span>
        <span class="k-ratio-chip">Csináld velünk</span>
      </div>
      <h4>6 célzott összehangoló és függetlenítő gyakorlat</h4>
      <p>
        Már 5–8 perc egy-két ilyen gyakorlattal a dalod előtt érezhetően gyorsabban hat, mint a puszta ismételgetés:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>1. gyakorlat – Beszéd- és számolópróba:</strong> játssz egy egyszerű akkordmenetet (<code>I – V – vi – IV</code>) egyenletes pengetéssel vagy zongoramintával, és közben olvass fel hangosan néhány sort, vagy számolj vissza 20-tól 1-ig. A cél: a groove egy hajszálnyit se inogjon.
        </li>
        <li>
          <strong>2. gyakorlat – Egyetlen akkord horgonynak:</strong> minden akkordot pontosan egyszer szólaltass meg az 1. ütésen (egészkottaként), és a tovább zengő hangzásra énekeld szabadon a versszakot. Ez teret ad a kifejezésnek, a légzésnek és a pontos akkordváltásnak, időnyomás nélkül.
        </li>
        <li>
          <strong>3. gyakorlat – Kitartott alaphang (bordun):</strong> a hangszereden csak az üres alaphangot és a kvintet (<code>C3 + G3</code>) tartsd, és énekelj fölötte egy kis dallamot vagy hangközöket. Tökéletes a hangbiztonsághoz, fogásváltás nélkül.
        </li>
        <li>
          <strong>4. gyakorlat – Előrehozott belépés és offbeat („4 és”-csapda):</strong> a popban és a soulban az ének gyakran fél ütéssel az 1 <em>előtt</em> (a <code>4 és</code>-re) lép be, miközben a gitár vagy a zongora pontosan az 1-en vált. Kopogj egyenes negyedeket, és célzottan csak „és”-re induló frázisokat mondj vagy énekelj.
        </li>
        <li>
          <strong>5. gyakorlat – Vándorló basszus és kitartott énekhang:</strong> játssz a basszusban nyugodt menetet (pl. <code>C – F – G – C</code>), miközben a hangod végig ugyanazt a támaszhangot (<code>G</code>) tartja – az F fölött rövid időre nónaként súrlódik, éppen ezt a feszültséget kell kibírni –, vagy fordítva: tarts egyetlen akkordot, és énekelj hozzá skálahangokat fel és le.
        </li>
        <li>
          <strong>6. gyakorlat – 20 másodperces telefonfelvétel:</strong> vegyél fel a telefonoddal pontosan egy rövid ismétlést. Visszahallgatva azonnal leleplezed, hol tűnik el titokban egy ütés, vagy hol csúszik el egy belépés.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1. gyakorlat: akkordmenet beszédhez</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ 3. gyakorlat: bordun + dallam</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ 4. gyakorlat: lüktetés és előrehozás</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ 5. gyakorlat: a basszus vándorol, a hang marad</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Hangszeres tippek és buktatók</span>
        <span class="k-ratio-chip">Gitár, zongora és ének</span>
      </div>
      <h4>Mire figyelj különösen a hangszereden</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitár: az inga törvénye</strong>
          A pengető kezed mechanikus inga (<em>le – fel – le – fel</em>): énekszünetnél vagy szinkópánál is egyenletesen leng tovább az alkarod a rácsban – csak célzottan kihagysz húrokat, de nem állsz meg.
        </div>
        <div class="physics-fact-item">
          <strong>Zongora: rétegenként építkezz</strong>
          Kezdd csak a <em>bal kézzel (alaphang az 1-en) + énekkel</em>. Aztán vedd hozzá a jobb kéz nyugodt hármashangzatait az 1-en és a 3-on. Az összetett nyolcad-groove-ok vagy ellendallamok a legvégén jönnek.
        </div>
        <div class="physics-fact-item">
          <strong>Válaszd ki a megfelelő hangnemet</strong>
          Ha küzdened kell a magas hangokért, a kezek összehangolása azonnal szétesik. Ne félj a <strong>kápótól</strong> vagy a ±2 félhangos transzponálástól, hogy a hangod ellazultan szóljon.
        </div>
        <div class="physics-fact-item">
          <strong>Tervezd be a levegővételt</strong>
          Gyakran nem egy sor <em>közben</em> botlunk meg, hanem a következő belépése előtt. Tervezz be tudatosan egy negyednyi levegővételi szünetet a refrén elé, miközben a hangszer biztosan visz tovább.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-tipp útközbenre:</strong> a <strong>Szolmizáció</strong> vagy a <strong>Dallamok</strong> gyakorlatainál előbb énekeld el hangosan a keresett célhangot, és csak aztán koppints – így a hallás, a hang és a fogás közvetlenül összekapcsolódik.</p>
    </article>
  `;
}
});
