// Lauscher • Wissen – references/circle-of-fifths-theory
"use strict";

registerRenderers("circleOfFifthsTheory", {
  de: function() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Die Grundidee</span>
        <span class="k-ratio-chip">Quinte 3:2 • 12 Zentren</span>
      </div>
      <h4>Was ist der Quintenzirkel – und warum schließt er sich zum Kreis?</h4>
      <p>
        Nach der Oktave (<code>2:1</code>) ist die <strong>reine Quinte (3:2)</strong> das engste akustische Verwandtschaftsverhältnis der Musik. Geht man von <strong>C</strong> aus Schritt für Schritt eine Quinte nach oben (<code>C → G → D → A → E → H → Fis…</code>), wird jedes Mal genau ein Ton um einen Halbton erhöht, um den neuen Leitton herzustellen – es kommt im Uhrzeigersinn je ein <strong>Kreuz (♯)</strong> hinzu. Geht man rückwärts in Quinten nach unten (gleichbedeutend mit Quarten nach oben: <code>C → F → B → Es → As → Des → Ges</code>), wird bei jedem Schritt ein Ton erniedrigt – es entsteht je ein <strong>Be (♭)</strong>.
      </p>
      <p>
        Nach je 6 Schritten in beide Richtungen treffen sich Kreuz- und B-Seite bei <strong>6 Uhr (Fis / Ges)</strong>, weil 6♯ und 6♭ in unserer gleichstufigen Stimmung exakt dieselben Tasten treffen. Nach 12 Quinten bist du wieder bei C (<strong>Enharmonische Verwechslung</strong>). Statt 12 isolierte Tonleitern auswendig zu lernen, erhältst du einen einzigen musikalischen Kompass!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Rechts herum (+1 ♯) • Quintschritt aufwärts</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Der Klang öffnet und hellt sich auf. Merksatz Dur: <em>„Geh Du Alter Esel Hole Fisch“</em>. Reihenfolge der ♯: <code>fis – cis – gis – dis – ais – eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Links herum (+1 ♭) • Quartschritt aufwärts</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Die Farbe wird weicher und entspannter. Merksatz Dur: <em>„Frische Brötchen Essen Asse Des Gesangs“</em>. Reihenfolge der ♭: <code>b – es – as – des – ges – ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Bedienung &amp; Leselogik</span>
            <span class="k-ratio-chip">In 20 Sekunden lesen</span>
          </div>
          <h4>Wie liest und benutzt man den Quintenzirkel im Alltag?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Außenring = Dur, Innenring = Mollparallele:</strong> Jedes Tortenstück paart eine Dur-Tonart außen mit ihrer <strong>Mollparallele</strong> innen (<code>C / a</code>, <code>G / e</code>, <code>D / h</code>…). Beide teilen sich <em>exakt dieselben 7 Töne und Vorzeichen</em> – Moll ruht lediglich 3 Halbtöne tiefer (6. Stufe / <em>La</em>).</li>
          <li><strong>Der 1-Sekunden-Kreuz-Trick (♯):</strong> Nimm das <em>letzte Kreuz</em> in den Noten und gehe <strong>einen Halbton höher</strong> → schon hast du den Dur-Grundton (z. B. 2♯: <code>fis, cis</code> → eins über <code>cis</code> liegt <strong>D-Dur</strong>).</li>
          <li><strong>Der 1-Sekunden-Be-Trick (♭):</strong> Das <em>vorletzte Be</em> verrät direkt die Dur-Tonart! (z. B. 3♭: <code>b, es, as</code> → vorletztes ♭ = <strong>Es-Dur</strong>; nur <code>1♭ = F-Dur</code> merkt man sich einzeln).</li>
          <li><strong>Links, Mitte, Rechts wie eine Straßenkarte lesen:</strong> Dein gewählter Ausgangspunkt ist <code>I</code> (Tonika). Sein linker Nachbar ist immer die <strong>Subdominante (IV)</strong> und sein rechter Nachbar immer die <strong>Dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Was es dir konkret bringt</span>
            <span class="k-ratio-chip">Der Praxis-Aha-Effekt</span>
          </div>
          <h4>Warum sich das Verständnis des Quintenzirkels sofort auszahlt</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Alle 6 Song-Akkorde auf einen Blick</strong>
            Schau auf den markierten 3er-Nachbarblock oben im Rad: Deine Tonika plus linker und rechter Nachbar liefern sofort <strong>die sechs wichtigsten Akkorde der Tonart</strong> (außen <code>IV – I – V</code>, innen <code>ii – vi – iii</code>)! Unzählige Pop-, Rock-, Folk- und Filmstücke bewegen sich exakt in diesem Tortenblock.
          </div>
          <div class="physics-fact-item">
            <strong>2. Mühelos Transponieren &amp; Kapodaster nutzen</strong>
            Ist ein Song zu hoch zum Singen? Schiebe dein gesamtes 3er-Akkordpaket im Geist einfach ein oder zwei Felder weiter – die internen Beziehungen bleiben deckungsgleich (<code>C–G–Am–F</code> wird eins rechts zu <code>G–D–Em–C</code>, zwei links zu <code>B–F–Gm–Es</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Natürliche Tonartwechsel (Modulation)</strong>
            Direkte Nachbarn im Zirkel teilen <strong>6 von 7 Tönen</strong> – ideal für unauffällige, fließende Übergänge in den Refrain oder die Bridge. Ein Sprung ans gegenüberliegende Zirkel-Ende (6 Schritte / Tritonus-Pol) sorgt dagegen für maximalen Kontrast-Effekt.
          </div>
          <div class="physics-fact-item">
            <strong>4. Gehörbildung &amp; Harmonie-Antizipation</strong>
            In berühmten Jazz- &amp; Pop-Ketten wie <code>iii – vi – ii – V – I</code> (<strong>Quintfallsequenz</strong>) wandern die Grundtöne Feld für Feld <em>gegen den Uhrzeigersinn</em> zur Tonika (<code>E → A → D → G → C</code>)! Dein Ohr lernt so die geometrische Schwerkraft von Akkordfolgen.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Übungen &amp; Tricks</span>
            <span class="k-ratio-chip">Sofort ausprobieren</span>
          </div>
          <h4>4 effektive Praxis-Übungen mit dem Quintenzirkel</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Die „Nur C &amp; G“-Komfortzone sprengen:</strong> Übe ein neues Lick, eine Tonleiter oder Kadenz jeden Tag ein Zirkel-Feld weiter im Uhrzeigersinn (<code>C → G → D → A…</code>) oder durch die warmen Be-Tonarten (<code>F → B → Es → As</code>). Nach 12 Einheiten beherrschst du das gesamte Griffbrett oder alle Tasten.</li>
          <li><strong>Quintfall-Sog hören (<code>vi – ii – V7 – I</code>):</strong> Zähle gegen den Uhrzeigersinn zurück zur 12 Uhr: Jeder Akkord löst sich als Quinte abwärts in den nächsten auf – eines der stärksten Muster der Musikgeschichte.</li>
          <li><strong>Zwischendominante (V/V) verstehen:</strong> Willst du vor <code>G (V)</code> in C-Dur kurz strahlender nach rechts ziehen? Ein Abstecher ins rechte Nachbarfeld holt das <code>fis</code> herein und macht aus dem ruhigen <code>Dm (ii)</code> ein treibendes <code>D-Dur / D7</code> Richtung G!</li>
          <li><strong>Stimmungs-Kompass beim Songwriting:</strong> Schritte nach <strong>links (♭-Richtung)</strong> wirken weicher, ruhiger und erdender (Subdominante / IV), Schritte nach <strong>rechts (♯-Richtung)</strong> bringen Zug, Helligkeit und Vorwärtsdrang.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Quintfall hören (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Rechts-Schub hören (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  en: function renderCircleOfFifthsTheoryHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. The Big Idea</span>
        <span class="k-ratio-chip">3:2 • 12 Keys</span>
      </div>
      <h4>What Is the Circle of Fifths — and Why a Circle?</h4>
      <p>
        Right after the octave (<code>2:1</code>), the <strong>perfect fifth (3:2)</strong> is the strongest acoustic bond in music. If you keep climbing up by fifths starting from <strong>C</strong> (<code>C → G → D → A → E → B → F♯…</code>), each step raises just one scale note to create the next key’s new leading tone — adding <strong>one sharp (♯)</strong> clockwise. Going counter-clockwise in fifths down (which is the same as up in <strong>fourths</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) softens tension step by step and adds <strong>one flat (♭)</strong> each move.
      </p>
      <p>
        After 6 steps in each direction, the sharp and flat sides meet at <strong>6 o’clock (F♯ / G♭)</strong>, where in equal temperament 6 sharps and 6 flats sound on the exact same piano keys. After 12 fifths you are back at C (<strong>enharmonic equivalence</strong>). Instead of memorizing 12 isolated scales, you get one single musical compass!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Clockwise (+1 ♯) • Fifths Up</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>Energy brightens step by step. Order of sharps: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (mnemonic: <em>Father Charles Goes Down And Ends Battle</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Counter-Clockwise (+1 ♭) • Fourths Up</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>Color warms and relaxes. Order of flats reverses it: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (<em>Battle Ends And Down Goes Charles’ Father</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. How to Read It</span>
            <span class="k-ratio-chip">Clock Logic</span>
          </div>
          <h4>How to Read &amp; Use the Wheel in 20 Seconds</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Outer Ring = Major Keys, Inner Ring = Relative Minors:</strong> Every wedge pairs a major key with its <strong>relative minor</strong> directly underneath (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). Both share the <em>exact same 7 notes and key signature</em> — minor simply centers 3 semitones lower (scale degree 6 / <em>La</em>).</li>
          <li><strong>The 1-Second Sharp Key Trick:</strong> Look at the <em>last sharp</em> in a key signature and move up <strong>one semitone</strong> — that’s your Major tonic! (e.g., 2 sharps <code>F♯, C♯</code> → one semitone above <code>C♯</code> = <strong>D Major</strong>).</li>
          <li><strong>The 1-Second Flat Key Trick:</strong> The <em>second-to-last flat</em> in a key signature names the Major key directly! (e.g., 3 flats <code>B♭, E♭, A♭</code> → second-to-last is <strong>E♭ Major</strong>; only <code>1♭ = F Major</code> is memorized solo).</li>
          <li><strong>Read Left, Center &amp; Right Like a Traffic Map:</strong> Any wedge you pick sits at <code>I</code> (Home). Its left neighbor is always the <strong>Subdominant (IV)</strong> and its right neighbor is always the <strong>Dominant (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Why It’s a Superpower</span>
            <span class="k-ratio-chip">Real Musical Payoff</span>
          </div>
          <h4>What Actually Improves Once You Understand the Circle?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Instant Songwriting &amp; Jam Chord Map</strong>
            Look at the highlighted 3-wedge slice on the wheel above: your tonic plus its left and right neighbors give you <strong>all 6 main diatonic chords</strong> of the key (<code>IV – I – V</code> outside + <code>ii – vi – iii</code> inside)! Thousands of pop, rock, folk, and worship hits use nothing outside that compact pie slice.
          </div>
          <div class="physics-fact-item">
            <strong>2. Effortless Transposing &amp; Capo Math</strong>
            Too high to sing? Slide your 3-wedge chord block clockwise or counter-clockwise around the circle — relationships stay identical (<code>I–V–vi–IV</code> in C moves straight across as <code>G–D–Em–C</code>, or <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Natural Key Changes (Modulations)</strong>
            Adjacent wedges differ by <strong>only one single note</strong> (6 shared notes out of 7!), making verse-to-bridge modulations feel seamless. Jumping straight across the circle (6 steps / tritone pole) changes almost every pitch for maximum cinematic shock.
          </div>
          <div class="physics-fact-item">
            <strong>4. Faster Ear Training &amp; Reading</strong>
            Notice how the roots of famous Jazz/Pop circle progressions (<code>iii – vi – ii – V – I</code>) walk <em>counter-clockwise</em> one wedge at a time (<code>E → A → D → G → C</code>)! Your ear starts anticipating chord roots geometrically instead of guessing blindly.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Practice Moves</span>
            <span class="k-ratio-chip">Play &amp; Listen</span>
          </div>
          <h4>4 High-Impact Ways to Practice with the Circle</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Break the “Only C &amp; G” Habit:</strong> Take any new lick, scale, or chord turnaround and move clockwise one step per day (<code>C → G → D → A</code>) or counter-clockwise through the horn-friendly flat keys (<code>F → B♭ → E♭ → A♭</code>). Within 12 days you’ve touched the entire keyboard or fretboard.</li>
          <li><strong>Listen to Circle-of-Fifths Sequences (<code>vi–ii–V–I</code>):</strong> Count backward toward 12 o’clock: each chord acts like a miniature dominant pulling into the next wedge! Hit play below to hear this magnetic gravity in C Major.</li>
          <li><strong>Borrow One Neighbor Color (Secondary Dominants):</strong> Playing in C Major and want extra lift before <code>G (V)</code>? Step one notch clockwise to pick up <code>F♯</code>, turning minor <code>ii (Dm)</code> into a bright <strong>D7 (V/V)</strong> pointing straight at G!</li>
          <li><strong>Contrast Warm vs. Bright Pulls in Songs:</strong> Moving left around the wheel (<code>I → IV → ♭VII</code>) sounds grounded, soulful, and laid-back; climbing right (<code>I → V → V/V</code>) drives excitement and brightness forward.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Hear Circle Gravity (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Hear Clockwise Lift (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  nl: function renderCircleOfFifthsTheoryHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Het grote idee</span>
        <span class="k-ratio-chip">3:2 • 12 toonsoorten</span>
      </div>
      <h4>Wat is de kwintencirkel — en waarom is het een cirkel?</h4>
      <p>
        Direct na het octaaf (<code>2:1</code>) is de <strong>reine kwint (3:2)</strong> de sterkste akoestische verwantschap in de muziek. Als je vanaf <strong>C</strong> steeds een kwint omhoog klimt (<code>C → G → D → A → E → B → F♯…</code>), wordt bij elke stap precies één toon van de toonladder verhoogd om de nieuwe leidtoon van de volgende toonsoort te vormen — zo komt er met de klok mee telkens <strong>één kruis (♯)</strong> bij. Ga je tegen de klok in steeds een kwint omlaag (wat hetzelfde is als omhoog in <strong>kwarten</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>), dan wordt de spanning stap voor stap zachter en komt er bij elke stap <strong>één mol (♭)</strong> bij.
      </p>
      <p>
        Na 6 stappen in beide richtingen ontmoeten de kruis- en molzijde elkaar op <strong>6 uur (F♯ / G♭)</strong>, waar 6 kruisen en 6 mollen in de gelijkzwevende stemming op exact dezelfde pianotoetsen klinken. Na 12 kwinten ben je weer terug bij C (<strong>enharmonische gelijkheid</strong>). In plaats van 12 losse toonladders uit je hoofd te leren, krijg je één enkel muzikaal kompas!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Met de klok mee (+1 ♯) • Kwinten omhoog</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>De klank wordt stap voor stap helderder. Volgorde van de kruisen: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (ezelsbruggetje: <em>Flinke Chimpansees Geven Dikke Apen Eten</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Tegen de klok in (+1 ♭) • Kwarten omhoog</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>De klankkleur wordt warmer en ontspannen. De volgorde van de mollen is omgekeerd: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (<em>Beren Eten Altijd Drie Grote Citroenen</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Hoe lees je hem</span>
            <span class="k-ratio-chip">Kloklogica</span>
          </div>
          <h4>De kwintencirkel lezen &amp; gebruiken in 20 seconden</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Buitenring = majeurtoonsoorten, binnenring = parallelmineur:</strong> Elk taartpuntje koppelt een majeurtoonsoort aan zijn <strong>parallelle mineurtoonsoort</strong> direct eronder (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). Beide delen <em>exact dezelfde 7 noten en voortekens</em> — mineur ligt simpelweg 3 halve tonen lager (6e trap / <em>La</em>).</li>
          <li><strong>De 1-seconde-truc voor kruisen:</strong> Kijk naar het <em>laatste kruis</em> bij de voortekens en ga <strong>één halve toon omhoog</strong> — dat is je majeur-tonica! (bijv. 2 kruisen <code>F♯, C♯</code> → één halve toon boven <code>C♯</code> = <strong>D majeur</strong>).</li>
          <li><strong>De 1-seconde-truc voor mollen:</strong> De <em>op één na laatste mol</em> bij de voortekens noemt direct de majeurtoonsoort! (bijv. 3 mollen <code>B♭, E♭, A♭</code> → de op één na laatste is <strong>E♭ majeur</strong>; alleen <code>1♭ = F majeur</code> leer je los uit je hoofd).</li>
          <li><strong>Lees links, midden &amp; rechts als een wegenkaart:</strong> Elk vakje dat je kiest is <code>I</code> (tonica / thuis). De linkerbuur is altijd de <strong>subdominant (IV)</strong> en de rechterbuur is altijd de <strong>dominant (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Waarom het zo krachtig is</span>
            <span class="k-ratio-chip">Direct muzikaal resultaat</span>
          </div>
          <h4>Wat verbetert er echt zodra je de kwintencirkel begrijpt?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Directe akkoordenkaart voor songwriting &amp; jammen</strong>
            Kijk naar het gemarkeerde blok van 3 vakjes op de cirkel hierboven: je tonica plus de linker- en rechterbuur geven je <strong>alle 6 belangrijkste diatonische akkoorden</strong> van de toonsoort (<code>IV – I – V</code> buiten + <code>ii – vi – iii</code> binnen)! Duizenden pop-, rock-, folk- en gospelhits gebruiken niets buiten dat compacte taartpuntblok.
          </div>
          <div class="physics-fact-item">
            <strong>2. Moeiteloos transponeren &amp; capogebruik</strong>
            Te hoog om te zingen? Schuif je akkoordenblok van 3 vakjes met de klok mee of tegen de klok in over de cirkel — de verhoudingen blijven identiek (<code>I–V–vi–IV</code> in C verschuift direct naar <code>G–D–Em–C</code>, of <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Natuurlijke toonsoortwisselingen (modulaties)</strong>
            Aangrenzende vakjes verschillen slechts door <strong>één enkele noot</strong> (6 van de 7 noten zijn hetzelfde!), waardoor overgangen van couplet naar brug vloeiend klinken. Recht tegenover de cirkel springen (6 stappen / tritonus-pool) verandert bijna elke toonhoogte voor maximaal filmisch contrast.
          </div>
          <div class="physics-fact-item">
            <strong>4. Sneller gehoor trainen &amp; noten lezen</strong>
            Merk op hoe de grondtonen van beroemde jazz- en popprogressies (<code>iii – vi – ii – V – I</code>) vakje voor vakje <em>tegen de klok in</em> lopen (<code>E → A → D → G → C</code>)! Je gehoor gaat grondtonen als het ware geometrisch aanvoelen in plaats van blind te gokken.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Oefentips</span>
            <span class="k-ratio-chip">Spelen &amp; luisteren</span>
          </div>
          <h4>4 effectieve manieren om met de kwintencirkel te oefenen</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Doorbreek de “alleen C &amp; G”-gewoonte:</strong> Neem een nieuwe lick, toonladder of akkoordcadens en schuif elke dag één stap met de klok mee (<code>C → G → D → A</code>) of tegen de klok in langs de blazersvriendelijke moltoonsoorten (<code>F → B♭ → E♭ → A♭</code>). Binnen 12 dagen heb je het hele klavier of de hele hals verkend.</li>
          <li><strong>Luister naar kwintencirkel-sequenties (<code>vi–ii–V–I</code>):</strong> Tel achteruit terug richting 12 uur: elk akkoord werkt als een kleine dominant die naar het volgende vakje trekt! Druk hieronder op afspelen om deze magnetische aantrekkingskracht in C majeur te horen.</li>
          <li><strong>Leen één buurkleur (tussendominanten):</strong> Speel je in C majeur en wil je extra stuwing vóór <code>G (V)</code>? Doe één stap met de klok mee om de <code>F♯</code> op te pikken en verander de mineur <code>ii (Dm)</code> in een heldere <strong>D7 (V/V)</strong> die rechtstreeks naar G wijst!</li>
          <li><strong>Contrasteer warme en heldere richtingen in songs:</strong> Naar links bewegen op de cirkel (<code>I → IV → ♭VII</code>) klinkt aards, soulvol en ontspannen; naar rechts klimmen (<code>I → V → V/V</code>) stuwt spanning en helderheid vooruit.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Hoor de cirkelzwaartekracht (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Hoor de stuwing met de klok mee (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  da: function renderCircleOfFifthsTheoryHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Grundideen</span>
        <span class="k-ratio-chip">3:2 • 12 tonearter</span>
      </div>
      <h4>Hvad er kvintcirklen – og hvorfor er den en cirkel?</h4>
      <p>
        Lige efter oktaven (<code>2:1</code>) er den <strong>rene kvinten (3:2)</strong> det stærkeste akustiske slægtskabet i musikken. Klatrer du stadig én kvint opad fra <strong>C</strong> (<code>C → G → D → A → E → H → Fis…</code>), heves præcis én tone i skalaen på hvert trin for at danne den nye ledetone til næste toneart – sådan kommer det <strong>ét kryds (♯)</strong> til med klokken. Går du mod klokken i kvinter nedad (det samme som opad i <strong>kvarter</strong>: <code>C → F → B → Es → As → Des → Ges</code>), bliver klangen blødere trin for trin og det kommer <strong>ét b (♭)</strong> til på hvert trin.
      </p>
      <p>
        Efter 6 trin i begge retninger mødes kryds- og b-siden kl. <strong>6 (Fis / Ges)</strong>, der 6 kryds og 6 b-er i ligesvævende stemning klinger på præcis de samme klavertangenter. Efter 12 kvinter er du tilbage på C (<strong>enharmonisk lighed</strong>). I stedet for at terpe 12 løse skalaer får du ét eneste musikalsk kompas!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Med klokken (+1 ♯) • Kvinter opad</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Klangen bliver lysere trin for trin. Rækkefølge på krydserne: <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (huskeregel: <em>Ferske Citroner Giver Dejlig Aroma Efter Hinanden</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mod klokken (+1 ♭) • Kvarter opad</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Klangfarven bliver varmere og blødere. Rækkefølgen på b-ene er spejlvendt: <code>B – Es – As – Des – Ges – Ces</code> (<em>Kun En Abe Danser Gerne Cha-cha Frejdigt</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Sådan læser du den</span>
            <span class="k-ratio-chip">Klokkelogik</span>
          </div>
          <h4>Læse &amp; bruge kvintcirklen på 20 sekunder</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Ytre ring = durtonearter, indre ring = parallelmol:</strong> Hvert kagestykke kobler en durtoneart med sin <strong>parallelmol</strong> lige under (<code>C / Am</code>, <code>G / Em</code>, <code>D / Hm</code>…). Begge deler <em>præcis de samme 7 toner og fortegnene</em> – mol ligger kun 3 halvtoner lavere (6. trin / <em>La</em>).</li>
          <li><strong>1-sekunds-tricket for kryds:</strong> Se på det <em>sidste krydset</em> i fortegnene og gå <strong>én halvtone op</strong> – det er durtonika din! (f.eks. 2 kryds <code>Fis, Cis</code> → én halvtone over <code>Cis</code> = <strong>d-dur</strong>).</li>
          <li><strong>1-sekunds-tricket for b-er:</strong> Den <em>næst sidste b-en</em> i fortegnene giver dig durtonearten direkte! (f.eks. 3 b-er <code>B, Es, As</code> → næst sidste er <strong>es-dur</strong>; kun <code>1♭ = f-dur</code> lærer du udenad).</li>
          <li><strong>Læs venstre, midten &amp; højre som et vejkort:</strong> Hvert felt du vælger er <code>I</code> (tonika / hjemme). Venstre nabo er altid <strong>subdominanten (IV)</strong> og højre nabo er altid <strong>dominanten (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Hvorfor den er så nyttig</span>
            <span class="k-ratio-chip">Umiddelbart musikalsk udbytte</span>
          </div>
          <h4>Hvad bliver virkelig enklere når du forstår kvintcirklen?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Direkte akkordkart for sangskrivning &amp; jamming</strong>
            Se på blokken med 3 felt i cirklen over: tonika din plus venstre og højre nabo giver dig <strong>alle 6 vigtigste diatoniske akkorder</strong> i tonearten (<code>IV – I – V</code> yderst + <code>ii – vi – iii</code> inderst)! Tusindvis af pop-, rock-, vise- og gospelhits bruger ingenting udenfor denne kompakte blok.
          </div>
          <div class="physics-fact-item">
            <strong>2. Uanstrengt transponering &amp; capobrug</strong>
            For højt at synge? Skub akkordblokken på 3 felt med eller mod klokken langs cirklen – forholdene forbliver identiske (<code>I–V–vi–IV</code> i C flytter lige til <code>G–D–Em–C</code>, eller <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Naturlige toneartskifter (modulationer)</strong>
            To nabotonearter i kvintcirklen har seks af syv toner til fælles. Kun <strong>én tone</strong> ændrer sig. Prøv først at skifte fra c-dur til g-dur. Sammenlign så med et spring tværs over cirklen fra c-dur til fis-dur. Hvor hører du den største kontrast?
          </div>
          <div class="physics-fact-item">
            <strong>4. Hurtigere hørelære &amp; nodelæsning</strong>
            Læg mærke til, hvordan grundtonerne i berømte jazz- og popprogressioner (<code>iii – vi – ii – V – I</code>) vandrer felt for felt <em>mod uret</em> (<code>E → A → D → G → C</code>)! Øret begynder at føle grundtoner nærmest geometrisk i stedet for at gætte i blinde.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Øvningstips</span>
            <span class="k-ratio-chip">Spil &amp; lyt</span>
          </div>
          <h4>4 effektive måder at øve med kvintcirklen på</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Bryd »kun C &amp; G«-vanen:</strong> Tag en ny frase, skala eller akkordkadence og flyt ét trin med klokken hver dag (<code>C → G → D → A</code>) eller mod klokken gennem de blæserevenlige b-tonearter (<code>F → B → Es → As</code>). På 12 dage har du udforsket hele klaviaturet eller halsen.</li>
          <li><strong>Lyt til kvintcirkelsekvenser (<code>vi–ii–V–I</code>):</strong> Tæl bagud mod kl. 12: hver akkord virker som en lille dominant som trækker mod næste felt! Tryk på afspil under for at høre denne magnetiske tiltrækning i c-dur.</li>
          <li><strong>Lån én nabofarve (bidominanter):</strong> Spiller du i c-dur og vil have ekstra driv ind mod <code>G (V)</code>? Gå ét trin med klokken for at hente <code>Fis</code> og forvandle mol-<code>ii (Dm)</code> til en lys <strong>D7 (V/V)</strong> som peger lige mod G!</li>
          <li><strong>Kontraster varme og lyse retninger i lyder:</strong> At gå mod venstre i cirklen (<code>I → IV → ♭VII</code>) lyder jordnært, sjælfuldt og afslappet; at klatre mod højre (<code>I → V → V/V</code>) driver spænding og lyshed fremover.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Hør cirkelgravitationen (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Hør drivet med klokken (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  no: function renderCircleOfFifthsTheoryHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Den store ideen</span>
        <span class="k-ratio-chip">3:2 • 12 tonearter</span>
      </div>
      <h4>Hva er kvintsirkelen – og hvorfor er den en sirkel?</h4>
      <p>
        Rett etter oktaven (<code>2:1</code>) er den <strong>rene kvinten (3:2)</strong> det sterkeste akustiske slektskapet i musikken. Klatrer du stadig én kvint oppover fra <strong>C</strong> (<code>C → G → D → A → E → H → Fiss…</code>), heves nøyaktig én tone i skalaen på hvert steg for å danne den nye ledetonen til neste toneart – slik kommer det <strong>ett kryss (♯)</strong> til med klokken. Går du mot klokken i kvinter nedover (det samme som oppover i <strong>kvarter</strong>: <code>C → F → B → Ess → Ass → Dess → Gess</code>), blir klangen mykere steg for steg og det kommer <strong>én b (♭)</strong> til på hvert steg.
      </p>
      <p>
        Etter 6 steg i begge retninger møtes kryss- og b-siden kl. <strong>6 (Fiss / Gess)</strong>, der 6 kryss og 6 b-er i likesvevende stemming klinger på nøyaktig de samme pianotangentene. Etter 12 kvinter er du tilbake på C (<strong>enharmonisk likhet</strong>). I stedet for å pugge 12 løse skalaer får du ett eneste musikalsk kompass!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Med klokken (+1 ♯) • Kvinter oppover</h5>
          <p><code>C → G → D → A → E → H → Fiss</code><br>Klangen blir lysere steg for steg. Rekkefølge på kryssene: <code>Fiss – Ciss – Giss – Diss – Aiss – Eiss</code> (huskeregel: <em>Ferske Citroner Gir Deilig Aroma Etter Hverandre</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mot klokken (+1 ♭) • Kvarter oppover</h5>
          <p><code>C → F → B → Ess → Ass → Dess → Gess</code><br>Klangfargen blir varmere og mykere. Rekkefølgen på b-ene er speilvendt: <code>B – Ess – Ass – Dess – Gess – Cess</code> (<em>Bare En Ape Danser Gjerne Cha-cha Freidig</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Slik leser du den</span>
            <span class="k-ratio-chip">Klokkelogikk</span>
          </div>
          <h4>Lese &amp; bruke kvintsirkelen på 20 sekunder</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Ytre ring = durtonearter, indre ring = parallellmoll:</strong> Hvert kakestykke kobler en durtoneart med sin <strong>parallellmoll</strong> rett under (<code>C / Am</code>, <code>G / Em</code>, <code>D / Hm</code>…). Begge deler <em>nøyaktig de samme 7 tonene og fortegnene</em> – moll ligger bare 3 halvtoner lavere (6. trinn / <em>La</em>).</li>
          <li><strong>1-sekunds-trikset for kryss:</strong> Se på det <em>siste krysset</em> i fortegnene og gå <strong>én halvtone opp</strong> – det er durtonikaen din! (f.eks. 2 kryss <code>Fiss, Ciss</code> → én halvtone over <code>Ciss</code> = <strong>D-dur</strong>).</li>
          <li><strong>1-sekunds-trikset for b-er:</strong> Den <em>nest siste b-en</em> i fortegnene gir deg durtonearten direkte! (f.eks. 3 b-er <code>B, Ess, Ass</code> → nest siste er <strong>Ess-dur</strong>; bare <code>1♭ = F-dur</code> lærer du utenat).</li>
          <li><strong>Les venstre, midten &amp; høyre som et veikart:</strong> Hvert felt du velger er <code>I</code> (tonika / hjemme). Venstre nabo er alltid <strong>subdominanten (IV)</strong> og høyre nabo er alltid <strong>dominanten (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Hvorfor den er så nyttig</span>
            <span class="k-ratio-chip">Umiddelbart musikalsk utbytte</span>
          </div>
          <h4>Hva blir virkelig enklere når du forstår kvintsirkelen?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Direkte akkordkart for låtskriving &amp; jamming</strong>
            Se på blokken med 3 felt i sirkelen over: tonikaen din pluss venstre og høyre nabo gir deg <strong>alle 6 viktigste diatoniske akkorder</strong> i tonearten (<code>IV – I – V</code> ytterst + <code>ii – vi – iii</code> innerst)! Tusenvis av pop-, rock-, vise- og gospelhits bruker ingenting utenfor denne kompakte blokken.
          </div>
          <div class="physics-fact-item">
            <strong>2. Uanstrengt transponering &amp; kapobruk</strong>
            For høyt å synge? Skyv akkordblokken på 3 felt med eller mot klokken langs sirkelen – forholdene forblir identiske (<code>I–V–vi–IV</code> i C flytter rett til <code>G–D–Em–C</code>, eller <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Naturlige toneartskifter (modulasjoner)</strong>
            Nabofelt skiller seg bare med <strong>én enkelt tone</strong> (6 av 7 toner er like!), så overganger fra vers til bro låter silkemyke. Å hoppe rett over sirkelen (6 steg / tritonuspol) endrer nesten hver tone for maksimal filmatisk kontrast.
          </div>
          <div class="physics-fact-item">
            <strong>4. Raskere hørelære &amp; notelesing</strong>
            Legg merke til hvordan grunntonene i berømte jazz- og popprogresjoner (<code>iii – vi – ii – V – I</code>) vandrer felt for felt <em>mot klokken</em> (<code>E → A → D → G → C</code>)! Øret begynner å føle grunntoner nærmest geometrisk i stedet for å gjette i blinde.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Øvingstips</span>
            <span class="k-ratio-chip">Spill &amp; lytt</span>
          </div>
          <h4>4 effektive måter å øve med kvintsirkelen på</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Bryt «bare C &amp; G»-vanen:</strong> Ta en ny frase, skala eller akkordkadens og flytt ett steg med klokken hver dag (<code>C → G → D → A</code>) eller mot klokken gjennom de blåserevennlige b-toneartene (<code>F → B → Ess → Ass</code>). På 12 dager har du utforsket hele klaviaturet eller halsen.</li>
          <li><strong>Lytt til kvintsirkelsekvenser (<code>vi–ii–V–I</code>):</strong> Tell bakover mot kl. 12: hver akkord virker som en liten dominant som trekker mot neste felt! Trykk på spill av under for å høre denne magnetiske tiltrekningen i C-dur.</li>
          <li><strong>Lån én nabofarge (bidominanter):</strong> Spiller du i C-dur og vil ha ekstra driv inn mot <code>G (V)</code>? Gå ett steg med klokken for å hente <code>Fiss</code> og forvandle moll-<code>ii (Dm)</code> til en lys <strong>D7 (V/V)</strong> som peker rett mot G!</li>
          <li><strong>Kontraster varme og lyse retninger i låter:</strong> Å gå mot venstre i sirkelen (<code>I → IV → ♭VII</code>) låter jordnært, soulfullt og avslappet; å klatre mot høyre (<code>I → V → V/V</code>) driver spenning og lyshet fremover.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Hør sirkelgravitasjonen (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Hør drivet med klokken (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  fr: function renderCircleOfFifthsTheoryHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. L’idée clé</span>
        <span class="k-ratio-chip">3:2 • 12 Tonalités</span>
      </div>
      <h4>Qu’est-ce que le Cycle des quintes — et pourquoi un cercle ?</h4>
      <p>
        Juste après l’octave (<code>2:1</code>), la <strong>quinte juste (3:2)</strong> est le lien acoustique le plus puissant en musique. En montant de quinte en quinte depuis <strong>Do</strong> (<code>Do → Sol → Ré → La → Mi → Si → Fa♯…</code>), chaque pas élève une seule note pour former la sensible suivante — ajoutant <strong>un dièse (♯)</strong> dans le sens horaire. En descendant par quintes (soit en montant par <strong>quartes</strong> : <code>Do → Fa → Si♭ → Mi♭ → La♭ → Ré♭ → Sol♭</code>), la couleur s’adoucit à chaque pas et ajoute <strong>un bémol (♭)</strong> dans le sens antihoraire.
      </p>
      <p>
        Après 6 pas dans chaque sens, le côté des dièses et celui des bémols se rejoignent à <strong>6 heures (Fa♯ / Sol♭)</strong>, où, en tempérament égal, 6 dièses et 6 bémols tombent exactement sur les mêmes touches du piano. Après 12 quintes, tu reviens à Do (<strong>enharmonie</strong>). Au lieu de mémoriser 12 gammes isolées, tu tiens une seule boussole musicale !
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sens horaire (+1 ♯) • Quintes montantes</h5>
          <p><code>Do → Sol → Ré → La → Mi → Si → Fa♯</code><br>L’éclat monte pas à pas. Ordre des dièses : <code>Fa♯ – Do♯ – Sol♯ – Ré♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Ré – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sens antihoraire (+1 ♭) • Quartes montantes</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Ré♭ → Sol♭</code><br>La couleur se réchauffe et s’apaise. Ordre inversé des bémols : <code>Si♭ – Mi♭ – La♭ – Ré♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Ré – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Mode d’emploi</span>
            <span class="k-ratio-chip">Logique horaire</span>
          </div>
          <h4>Lire et utiliser la roue en 20 secondes</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Cercle extérieur = Majeur, Cercle intérieur = Relatif mineur :</strong> Chaque part associe une tonalité majeure à son <strong>relatif mineur</strong> juste en dessous (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Ré / Sim</code>…). Les deux partagent exactement les <em>7 mêmes notes et la même armure</em> — le mineur déplace simplement le centre 3 demi-tons plus bas (6e degré / <em>La</em>).</li>
          <li><strong>L’astuce instantanée pour les dièses :</strong> Regarde le <em>dernier dièse</em> à la clé et monte d’<strong>un demi-ton</strong> — c’est ta tonique majeure ! (ex. 2 dièses <code>Fa♯, Do♯</code> → un demi-ton au-dessus de <code>Do♯</code> = <strong>Ré majeur</strong>).</li>
          <li><strong>L’astuce instantanée pour les bémols :</strong> L’<em>avant-dernier bémol</em> à la clé nomme directement la tonalité majeure ! (ex. 3 bémols <code>Si♭, Mi♭, La♭</code> → l’avant-dernier est <strong>Mi♭ majeur</strong> ; seul <code>1♭ = Fa majeur</code> se retient tel quel).</li>
          <li><strong>Lire gauche, centre et droite comme une boussole :</strong> Toute case choisie vaut <code>I</code> (Tonique). Son voisin de gauche est toujours la <strong>Sous-dominante (IV)</strong> et son voisin de droite est toujours la <strong>Dominante (V)</strong> !</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Un super-pouvoir musical</span>
            <span class="k-ratio-chip">Applications concrètes</span>
          </div>
          <h4>Qu’est-ce qui change dès que tu maîtrises le cycle ?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Carte instantanée des accords d’une tonalité</strong>
            Observe les 3 parts mises en lumière ci-dessus : la tonique et ses deux voisins immédiats regroupent les <strong>6 accords diatoniques principaux</strong> de la tonalité (<code>IV – I – V</code> à l’extérieur + <code>ii – vi – iii</code> à l’intérieur) ! Des milliers de tubes pop, rock et folk tiennent dans cette seule part de tarte.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transposer sans calcul mental</strong>
            Trop aigu pour chanter ? Fais pivoter ce bloc de 3 parts autour de l’horloge : tous les rapports restent intacts (<code>I–V–vi–IV</code> en Do glisse d’un cran en <code>Sol–Ré–Mim–Do</code> ou à gauche en <code>Fa–Do–Rém–Si♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Modulations douces &amp; Surprises</strong>
            Deux cases voisines ne diffèrent que d’<strong>une seule note</strong> (6 notes communes sur 7 !), offrant des modulations coulées entre couplet et refrain. Traverser le cercle en face (6 pas / triton) renouvelle presque toutes les notes pour un effet dramatique maximum.
          </div>
          <div class="physics-fact-item">
            <strong>4. Oreille harmonique &amp; Lecture accélérées</strong>
            Remarque comment les fondamentales des célèbres marches jazz/pop (<code>iii – vi – ii – V – I</code>) avancent <em>dans le sens antihoraire</em> cran après cran sur la roue (<code>Mi → La → Ré → Sol → Do</code>) ! Ton oreille anticipe géométriquement la fondamentale suivante.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Exercices pratiques</span>
            <span class="k-ratio-chip">Jouer &amp; Écouter</span>
          </div>
          <h4>4 façons concrètes de s’entraîner avec le Cycle</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Sortir du duo « Do &amp; Sol » :</strong> Prends n’importe quelle phrase, gamme ou grille et décale-la d’un cran horaire par jour (<code>Do → Sol → Ré → La</code>) ou dans les tonalités de vents (<code>Fa → Si♭ → Mi♭ → La♭</code>). En 12 jours, tu couvres tout le manche ou tout le clavier.</li>
          <li><strong>Écouter les marches de quintes (<code>vi–ii–V–I</code>) :</strong> Compte en reculant vers midi : chaque accord agit comme une mini-dominante attirée par la part suivante ! Lance l’écoute ci-dessous pour ressentir cette gravité magnétique en Do majeur.</li>
          <li><strong>Emprunter une couleur voisine (Dominantes secondaires) :</strong> En Do majeur, tu veux plus d’élan avant <code>Sol (V)</code> ? Emprunte le <code>Fa♯</code> du voisin de droite pour transformer le mineur <code>ii (Rém)</code> en un lumineux <strong>Ré7 (V/V)</strong> pointé droit vers Sol !</li>
          <li><strong>Opposer appel chaleureux et envol lumineux :</strong> Tourner à gauche sur la roue (<code>I → IV → ♭VII</code>) donne une assise soul et posée ; grimper à droite (<code>I → V → V/V</code>) insuffle élan et luminosité.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Écouter la gravité du cycle (Lam–Rém–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Écouter l’élan horaire (Do–Ré (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
},
  es: function renderCircleOfFifthsTheoryHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. La idea clave</span>
        <span class="k-ratio-chip">3:2 • 12 tonalidades</span>
      </div>
      <h4>¿Qué es el círculo de quintas y por qué un círculo?</h4>
      <p>
        Justo después de la octava (<code>2:1</code>), la <strong>quinta justa (3:2)</strong> es el vínculo acústico más potente de la música. Al subir de quinta en quinta desde <strong>Do</strong> (<code>Do → Sol → Re → La → Mi → Si → Fa♯…</code>), cada paso eleva una sola nota para formar la siguiente sensible, añadiendo <strong>un sostenido (♯)</strong> en el sentido de las agujas del reloj. Al bajar por quintas (es decir, subiendo por <strong>cuartas</strong>: <code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>), el color se suaviza a cada paso y se añade <strong>un bemol (♭)</strong> en sentido contrario.
      </p>
      <p>
        Tras 6 pasos en cada dirección, el lado de los sostenidos y el de los bemoles se encuentran a <strong>las 6 en punto (Fa♯ / Sol♭)</strong>, donde, en el temperamento igual, 6 sostenidos y 6 bemoles caen exactamente en las mismas teclas del piano. Tras 12 quintas vuelves a Do (<strong>enarmonía</strong>). En lugar de memorizar 12 escalas aisladas, ¡tienes una sola brújula musical!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horario (+1 ♯) • quintas ascendentes</h5>
          <p><code>Do → Sol → Re → La → Mi → Si → Fa♯</code><br>El brillo sube paso a paso. Orden de los sostenidos: <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Re – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido antihorario (+1 ♭) • cuartas ascendentes</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code><br>El color se calienta y se calma. Orden inverso de los bemoles: <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Re – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Instrucciones de uso</span>
            <span class="k-ratio-chip">Lógica del reloj</span>
          </div>
          <h4>Leer y usar la rueda en 20 segundos</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Círculo exterior = mayor, círculo interior = relativo menor:</strong> Cada porción asocia una tonalidad mayor con su <strong>relativo menor</strong> justo debajo (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Re / Sim</code>…). Ambas comparten exactamente <em>las mismas 7 notas y la misma armadura</em>: el menor solo desplaza el centro 3 semitonos más abajo (6.º grado / <em>La</em>).</li>
          <li><strong>El truco instantáneo para los sostenidos:</strong> Mira el <em>último sostenido</em> de la armadura y sube <strong>un semitono</strong>: ¡esa es tu tónica mayor! (p. ej., 2 sostenidos <code>Fa♯, Do♯</code> → un semitono por encima de <code>Do♯</code> = <strong>Re mayor</strong>).</li>
          <li><strong>El truco instantáneo para los bemoles:</strong> ¡El <em>penúltimo bemol</em> de la armadura da directamente nombre a la tonalidad mayor! (p. ej., 3 bemoles <code>Si♭, Mi♭, La♭</code> → el penúltimo es <strong>Mi♭ mayor</strong>; solo <code>1♭ = Fa mayor</code> se recuerda tal cual).</li>
          <li><strong>Leer izquierda, centro y derecha como una brújula:</strong> Toda casilla elegida vale <code>I</code> (tónica). ¡Su vecina de la izquierda es siempre la <strong>subdominante (IV)</strong> y su vecina de la derecha es siempre la <strong>dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Un superpoder musical</span>
            <span class="k-ratio-chip">Aplicaciones concretas</span>
          </div>
          <h4>¿Qué cambia en cuanto dominas el círculo?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Mapa instantáneo de los acordes de una tonalidad</strong>
            Observa las 3 porciones iluminadas arriba: ¡la tónica y sus dos vecinas inmediatas reúnen los <strong>6 acordes diatónicos principales</strong> de la tonalidad (<code>IV – I – V</code> por fuera + <code>ii – vi – iii</code> por dentro)! Miles de éxitos de pop, rock y folk caben en esta sola porción de tarta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transportar sin cálculo mental</strong>
            ¿Demasiado agudo para cantar? Gira ese bloque de 3 porciones alrededor del reloj: todas las relaciones se mantienen intactas (<code>I–V–vi–IV</code> en Do pasa un paso a <code>Sol–Re–Mim–Do</code> o, a la izquierda, a <code>Fa–Do–Rem–Si♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Modulaciones suaves &amp; sorpresas</strong>
            Dos casillas vecinas solo difieren en <strong>una nota</strong> (¡6 notas comunes de 7!), lo que ofrece modulaciones fluidas entre estrofa y estribillo. Cruzar el círculo hasta el lado opuesto (6 pasos / tritono) renueva casi todas las notas para un efecto dramático máximo.
          </div>
          <div class="physics-fact-item">
            <strong>4. Oído armónico &amp; lectura más rápidos</strong>
            ¡Fíjate en cómo las fundamentales de las famosas progresiones de jazz/pop (<code>iii – vi – ii – V – I</code>) avanzan <em>en sentido antihorario</em> paso a paso por la rueda (<code>Mi → La → Re → Sol → Do</code>)! Tu oído anticipa geométricamente la siguiente fundamental.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Ejercicios prácticos</span>
            <span class="k-ratio-chip">Tocar &amp; escuchar</span>
          </div>
          <h4>4 formas concretas de practicar con el círculo</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Salir del dúo «Do &amp; Sol»:</strong> Toma cualquier frase, escala o progresión y desplázala un paso en sentido horario cada día (<code>Do → Sol → Re → La</code>) o por las tonalidades de viento (<code>Fa → Si♭ → Mi♭ → La♭</code>). En 12 días habrás recorrido todo el mástil o todo el teclado.</li>
          <li><strong>Escuchar las progresiones por quintas (<code>vi–ii–V–I</code>):</strong> Cuenta retrocediendo hacia las 12: ¡cada acorde actúa como una minidominante atraída por la porción siguiente! Pulsa el botón de abajo para sentir esa gravedad magnética en Do mayor.</li>
          <li><strong>Tomar prestado un color vecino (dominantes secundarias):</strong> En Do mayor, ¿quieres más impulso antes de <code>Sol (V)</code>? Toma prestado el <code>Fa♯</code> de la vecina de la derecha para convertir el menor <code>ii (Rem)</code> en un luminoso <strong>Re7 (V/V)</strong> que apunta directo a Sol.</li>
          <li><strong>Contraponer llamada cálida y vuelo luminoso:</strong> Girar a la izquierda en la rueda (<code>I → IV → ♭VII</code>) da una base soul y asentada; subir a la derecha (<code>I → V → V/V</code>) insufla impulso y luminosidad.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Escuchar la gravedad del círculo (Lam–Rem–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Escuchar el impulso horario (Do–Re (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
},
  it: function renderCircleOfFifthsTheoryHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. L’idea chiave</span>
        <span class="k-ratio-chip">3:2 • 12 tonalità</span>
      </div>
      <h4>Che cos’è il circolo delle quinte e perché è un cerchio?</h4>
      <p>
        Subito dopo l’ottava (<code>2:1</code>), la <strong>quinta giusta (3:2)</strong> è il legame acustico più potente della musica. Salendo di quinta in quinta da <strong>Do</strong> (<code>Do → Sol → Re → La → Mi → Si → Fa♯…</code>), ogni passo alza una sola nota per creare la sensibile successiva, aggiungendo <strong>un diesis (♯)</strong> in senso orario. Scendendo per quinte (cioè salendo per <strong>quarte</strong>: <code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>), il colore si ammorbidisce a ogni passo e si aggiunge <strong>un bemolle (♭)</strong> in senso antiorario.
      </p>
      <p>
        Dopo 6 passi in ciascuna direzione, il lato dei diesis e quello dei bemolli si incontrano a <strong>ore 6 (Fa♯ / Sol♭)</strong>, dove nel temperamento equabile 6 diesis e 6 bemolli cadono esattamente sugli stessi tasti del pianoforte. Dopo 12 quinte torni a Do (<strong>enarmonia</strong>). Invece di memorizzare 12 scale isolate, hai una sola bussola musicale!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Senso orario (+1 ♯) • quinte ascendenti</h5>
          <p><code>Do → Sol → Re → La → Mi → Si → Fa♯</code><br>La brillantezza sale passo dopo passo. Ordine dei diesis: <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Re – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Senso antiorario (+1 ♭) • quarte ascendenti</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code><br>Il colore si scalda e si distende. Ordine inverso dei bemolli: <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Re – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Istruzioni per l’uso</span>
            <span class="k-ratio-chip">Logica dell’orologio</span>
          </div>
          <h4>Leggere e usare la ruota in 20 secondi</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Anello esterno = maggiore, anello interno = relativa minore:</strong> Ogni spicchio abbina una tonalità maggiore alla sua <strong>relativa minore</strong> proprio sotto (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Re / Sim</code>…). Entrambe condividono esattamente <em>le stesse 7 note e la stessa armatura di chiave</em>: il minore sposta semplicemente il centro 3 semitoni più in basso (6° grado / <em>La</em>).</li>
          <li><strong>Il trucco lampo per i diesis:</strong> Guarda l’<em>ultimo diesis</em> in chiave e sali di <strong>un semitono</strong>: ecco la tua tonica maggiore! (ad es. 2 diesis <code>Fa♯, Do♯</code> → un semitono sopra <code>Do♯</code> = <strong>Re maggiore</strong>).</li>
          <li><strong>Il trucco lampo per i bemolli:</strong> Il <em>penultimo bemolle</em> in chiave dà direttamente il nome alla tonalità maggiore! (ad es. 3 bemolli <code>Si♭, Mi♭, La♭</code> → il penultimo è <strong>Mi♭ maggiore</strong>; solo <code>1♭ = Fa maggiore</code> si ricorda così com’è).</li>
          <li><strong>Leggere sinistra, centro e destra come una bussola:</strong> Ogni casella scelta vale <code>I</code> (tonica). La vicina di sinistra è sempre la <strong>sottodominante (IV)</strong> e la vicina di destra è sempre la <strong>dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Un superpotere musicale</span>
            <span class="k-ratio-chip">Applicazioni concrete</span>
          </div>
          <h4>Cosa cambia appena padroneggi il circolo?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Mappa istantanea degli accordi di una tonalità</strong>
            Osserva i 3 spicchi illuminati sopra: la tonica e le sue due vicine immediate riuniscono i <strong>6 accordi diatonici principali</strong> della tonalità (<code>IV – I – V</code> all’esterno + <code>ii – vi – iii</code> all’interno)! Migliaia di successi pop, rock e folk stanno tutti in questa sola fetta di torta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Trasportare senza calcoli mentali</strong>
            Troppo acuto per cantare? Ruota questo blocco di 3 spicchi lungo l’orologio: tutti i rapporti restano identici (<code>I–V–vi–IV</code> in Do diventa di un passo <code>Sol–Re–Mim–Do</code> oppure, a sinistra, <code>Fa–Do–Rem–Si♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Modulazioni morbide &amp; colpi di scena</strong>
            Due caselle vicine differiscono per <strong>una sola nota</strong> (6 note in comune su 7!), offrendo modulazioni fluide tra strofa e ritornello. Attraversare il circolo fino al lato opposto (6 passi / tritono) rinnova quasi tutte le note per il massimo effetto drammatico.
          </div>
          <div class="physics-fact-item">
            <strong>4. Orecchio armonico &amp; lettura più rapidi</strong>
            Nota come le fondamentali delle celebri progressioni jazz e pop (<code>iii – vi – ii – V – I</code>) avanzino <em>in senso antiorario</em> passo dopo passo sulla ruota (<code>Mi → La → Re → Sol → Do</code>)! Il tuo orecchio anticipa geometricamente la fondamentale successiva.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Esercizi pratici</span>
            <span class="k-ratio-chip">Suonare &amp; ascoltare</span>
          </div>
          <h4>4 modi concreti per esercitarti con il circolo</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Uscire dal duo «Do &amp; Sol»:</strong> Prendi qualsiasi frase, scala o progressione e spostala di un passo in senso orario ogni giorno (<code>Do → Sol → Re → La</code>) oppure lungo le tonalità dei fiati (<code>Fa → Si♭ → Mi♭ → La♭</code>). In 12 giorni avrai esplorato l’intero manico o tutta la tastiera.</li>
          <li><strong>Ascoltare le progressioni per quinte (<code>vi–ii–V–I</code>):</strong> Torna indietro passo passo verso ore 12: ogni accordo agisce come una mini-dominante attratta dallo spicchio successivo! Premi il pulsante qui sotto per sentire questa gravità magnetica in Do maggiore.</li>
          <li><strong>Prendere in prestito un colore vicino (dominanti secondarie):</strong> In Do maggiore vuoi più slancio prima di <code>Sol (V)</code>? Prendi in prestito il <code>Fa♯</code> dalla vicina di destra per trasformare il minore <code>ii (Rem)</code> in un luminoso <strong>Re7 (V/V)</strong> che punta dritto a Sol.</li>
          <li><strong>Mettere a confronto calore e slancio luminoso:</strong> Girare a sinistra sulla ruota (<code>I → IV → ♭VII</code>) dona una base soul e ben piantata; salire a destra (<code>I → V → V/V</code>) infonde slancio e luminosità.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Ascolta la gravità del circolo (Lam–Rem–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Ascolta lo slancio orario (Do–Re (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
},
  pl: function renderCircleOfFifthsTheoryHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Główna idea</span>
        <span class="k-ratio-chip">Kwinta 3:2 • 12 tonacji</span>
      </div>
      <h4>Czym jest Koło kwintowe — i dlaczego się domyka?</h4>
      <p>
        Zaraz po oktawie (<code>2:1</code>) <strong>kwinta czysta (3:2)</strong> jest najsilniejszą relacją akustyczną w muzyce. Jeśli wspinasz się kwintami od <strong>C</strong> (<code>C → G → D → A → E → H → Fis…</code>), w każdym kroku podwyższa się dokładnie jeden dźwięk na nowy dźwięk prowadzący — zgodnie z ruchem zegara przybywa po <strong>jednym krzyżyku (♯)</strong>. Ruch w drugą stronę (kwinty w dół lub <strong>kwarty w górę</strong>: <code>C → F → B → Es → As → Des → Ges</code>) ociepla brzmienie i dodaje po <strong>jednym bemolu (♭)</strong>.
      </p>
      <p>
        Po 6 krokach w każdą stronę strona krzyżyków i bemoli spotykają się na <strong>godzinie 6 (Fis / Ges)</strong>, gdzie w stroju równomiernie temperowanym 6 krzyżyków i 6 bemoli trafia w dokładnie te same klawisze. Po 12 kwintach wracasz do C (<strong>enharmonia</strong>). Zamiast uczyć się 12 osobnych gam na pamięć, dostajesz jedną przejrzystą mapę!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>W prawo (+1 ♯) • Kwintami w górę</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Brzmienie stopniowo się rozjaśnia. Kolejność krzyżyków: <code>Fis – Cis – Gis – Dis – Ais – Eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>W lewo (+1 ♭) • Kwartami w górę</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Barwa staje się cieplejsza i miększa. Kolejność bemoli idzie dokładnie wspak: <code>B – Es – As – Des – Ges – Ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Jak z niego korzystać</span>
            <span class="k-ratio-chip">Logika tarczy</span>
          </div>
          <h4>Jak odczytać Koło kwintowe w 20 sekund</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Pierścień zewnętrzny = Dur, Pierścień wewnętrzny = Moll równoległy:</strong> Każdy sektor łączy tonację durową z jej <strong>mollem równoległym</strong> dokładnie pod nią (<code>C / am</code>, <code>G / em</code>, <code>D / hm</code>…). Dzielą <em>dokładnie ten sam zestaw 7 dźwięków i znaków przykluczowych</em> — moll zaczyna się po prostu od VI stopnia (3 półtony niżej).</li>
          <li><strong>1-sekundowy trik dla krzyżyków:</strong> Spójrz na <em>ostatni krzyżyk</em> przy kluczu i podnieś go o <strong>półton w górę</strong> — otrzymasz tonikę durową! (np. 2 krzyżyki <code>Fis, Cis</code> → półton nad <code>Cis</code> = <strong>D-dur</strong>).</li>
          <li><strong>1-sekundowy trik dla bemoli:</strong> <em>Przedostatni bemol</em> przy kluczu wprost nazywa tonację durową! (np. 3 bemole <code>B, Es, As</code> → przedostatni = <strong>Es-dur</strong>; zapamiętać trzeba tylko jedno wyjątkowe <code>1♭ = F-dur</code>).</li>
          <li><strong>Czytaj Lewo – Środek – Prawo jak mapę drogową:</strong> Wybrany sektor to Twój dom <code>I</code>. Sąsiad po lewej to zawsze <strong>Subdominanta (IV)</strong>, a sąsiad po prawej — zawsze <strong>Dominanta (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Dlaczego to supermoc</span>
            <span class="k-ratio-chip">Korzyść w praktyce</span>
          </div>
          <h4>Co poprawia się od razu, gdy zrozumiesz Koło?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Gotowa mapa akordów na dżemy i piosenki</strong>
            Spójrz na podświetlony 3-sektorowy klin na tarczy: Twoja tonika plus lewy i prawy sąsiad dają <strong>sześć najważniejszych akordów diatonicznych</strong> tonacji (<code>IV – I – V</code> na zewnątrz + <code>ii – vi – iii</code> wewnątrz)! Tysiące hitów mieszczą się w tym jednym wycinku.
          </div>
          <div class="physics-fact-item">
            <strong>2. Błyskawiczna transpozycja i kapodaster</strong>
            Za wysoko do śpiewania? Obróć cały 3-częściowy klin o jedno pole w lewo lub w prawo — wszystkie relacje zostają bez zmian (<code>I–V–vi–IV</code> w C przenosi się od razu na <code>G–D–Em–C</code> albo <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Płynne i dramatyczne modulacje</strong>
            Sąsiednie sektory różnią się <strong>tylko jednym dźwiękiem</strong> (6 wspólnych z 7!), więc zmiana tonacji w mostku brzmi naturalnie. Przeskok na drugi koniec koła (6 kroków / biegun trytonu) wymienia niemal wszystkie dźwięki — efekt filmowego kontrastu.
          </div>
          <div class="physics-fact-item">
            <strong>4. Szybsze granie ze słuchu i czytanie</strong>
            Widzisz, jak prymy klasycznej sekwencji jazzowej i popowej (<code>iii – vi – ii – V – I</code>) kroczą po kole <em>przeciwnie do wskazówek zegara</em> sektor po sektorze (<code>E → A → D → G → C</code>)? Ucho zaczyna przewidywać ruch basu geometrycznie zamiast zgadywać.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Praktyka</span>
            <span class="k-ratio-chip">Graj i słuchaj</span>
          </div>
          <h4>4 konkretne sposoby ćwiczenia z Kołem</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Wyjdź poza „tylko C i G”:</strong> Weź dowolny nowy riff, skalę czy kadencję i przesuwaj ją każdego dnia o jeden sektor w prawo (<code>C → G → D → A</code>) albo w lewo przez dęte bemole (<code>F → B → Es → As</code>). W 12 dni opanujesz cały gryf lub klawiaturę.</li>
          <li><strong>Słuchaj sekwencji po kole (<code>vi–ii–V–I</code>):</strong> Odliczaj wstecz do godziny 12: każdy akord staje się małą dominantą ciągnącą do kolejnego sektora! Kliknij poniżej, by poczuć tę grawitację w C-dur.</li>
          <li><strong>Pożyczaj sąsiednią barwę (dominanty wtrącone):</strong> Grając w C-dur przed <code>G (V)</code>, zajrzyj krok w prawo po <code>Fis</code> i zmień molowe <code>ii (Dm)</code> w jasne <strong>D7 (V/V)</strong> prowadzące prosto w G!</li>
          <li><strong>Kontrast ciepłych i jasnych kroków:</strong> Skok w lewo (<code>I → IV → ♭VII</code>) daje ciepły, soulowy, rozluźniony klimat; krok w prawo (<code>I → V → V/V</code>) wnosi blask i napęd.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Opadanie kwintowe (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Wzlot w prawo (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  cs: function renderCircleOfFifthsTheoryHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Základní myšlenka</span> <span class="k-ratio-chip">Kvinta 3:2 • 12 center</span>
      </div>
      <h4>Co je kvintový kruh – a proč se uzavírá do kruhu?</h4>
      <p>
        Po oktávě (<code>2:1</code>) je <strong>čistá kvinta (3:2)</strong> nejužší akustické příbuzenství v hudbě. Když jdeš od <strong>C</strong> krok za krokem o kvintu nahoru (<code>C → G → D → A → E → H → Fis…</code>), pokaždé se právě jeden tón zvýší o půltón, aby vznikl nový citlivý tón – ve směru hodinových ručiček přibude vždy jeden <strong>křížek (♯)</strong>. Když jdeš zpátky po kvintách dolů (což je totéž jako po kvartách nahoru: <code>C → F → B → Es → As → Des → Ges</code>), při každém kroku se jeden tón sníží – přibude vždy jedno <strong>béčko (♭)</strong>.
      </p>
      <p>
        Po 6 krocích v obou směrech se strana křížků a strana béček potkají na <strong>6. hodině (Fis / Ges)</strong>, protože 6♯ a 6♭ v našem rovnoměrně temperovaném ladění připadají na přesně stejné klávesy. Po 12 kvintách jsi zase u C (<strong>enharmonická záměna</strong>). Místo 12 osamocených stupnic nazpaměť máš jediný hudební kompas!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Doprava (+1 ♯) • o kvintu nahoru</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Zvuk se otevírá a prosvětluje. Pomůcka pro dur: <em>„Gustav Dnes Asi Elegantně Hraje Fis“</em>. Pořadí ♯: <code>fis – cis – gis – dis – ais – eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Doleva (+1 ♭) • o kvartu nahoru</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Barva je měkčí a uvolněnější. Pomůcka pro dur: <em>„František Brouká Es, As, Des i Ges“</em>. Pořadí ♭: <code>b – es – as – des – ges – ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Ovládání a logika čtení</span> <span class="k-ratio-chip">Přečteno za 20 sekund</span>
          </div>
          <h4>Jak se kvintový kruh čte a používá v běžné praxi?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Vnější kruh = dur, vnitřní kruh = paralelní moll:</strong> Každý dílek spojuje durovou tóninu venku s její <strong>paralelní mollovou tóninou</strong> uvnitř (<code>C / a</code>, <code>G / e</code>, <code>D / h</code>…). Obě sdílejí <em>přesně stejných 7 tónů a stejné předznamenání</em> – moll jen spočívá o 3 půltóny níž (6. stupeň / <em>La</em>).</li>
          <li><strong>Jednosekundový trik s křížky (♯):</strong> Vezmi <em>poslední křížek</em> v notách a jdi <strong>o půltón výš</strong> → a máš základní tón durové tóniny (např. 2♯: <code>fis, cis</code> → o půltón nad <code>cis</code> leží <strong>D dur</strong>).</li>
          <li><strong>Jednosekundový trik s béčky (♭):</strong> <em>Předposlední béčko</em> přímo prozradí durovou tóninu! (např. 3♭: <code>b, es, as</code> → předposlední ♭ = <strong>Es dur</strong>; zvlášť si zapamatuj jen <code>1♭ = F dur</code>).</li>
          <li><strong>Vlevo, uprostřed, vpravo – čti ho jako mapu:</strong> Zvolený výchozí bod je <code>I</code> (tónika). Jeho levý soused je vždy <strong>subdominanta (IV)</strong> a pravý soused vždy <strong>dominanta (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Co ti to konkrétně přinese</span> <span class="k-ratio-chip">Aha okamžik v praxi</span>
          </div>
          <h4>Proč se vyplatí kvintovému kruhu rozumět</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Všech 6 akordů písně na jeden pohled</strong> Podívej se na vyznačený blok tří sousedů nahoře v kruhu: tónika s levým a pravým sousedem hned dají <strong>šest nejdůležitějších akordů tóniny</strong> (venku <code>IV – I – V</code>, uvnitř <code>ii – vi – iii</code>)! Nespočet popových, rockových, folkových a filmových skladeb se pohybuje přesně v tomto bloku.
          </div>
          <div class="physics-fact-item">
            <strong>2. Snadno transponovat a používat kapodastr</strong> Je píseň na zpívání moc vysoko? Posuň v duchu celý balíček tří sousedních akordů o jedno nebo dvě pole dál – vnitřní vztahy zůstanou stejné (<code>C–G–Am–F</code> se o jedno pole vpravo změní na <code>G–D–Em–C</code>, o dvě vlevo na <code>B–F–Gm–Es</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Přirozené změny tóniny (modulace)</strong> Přímí sousedé v kruhu sdílejí <strong>6 ze 7 tónů</strong> – ideální pro nenápadné, plynulé přechody do refrénu nebo bridge. Skok na protější stranu kruhu (6 kroků / tritónový pól) naopak přinese největší kontrast.
          </div>
          <div class="physics-fact-item">
            <strong>4. Trénink sluchu a předvídání harmonie</strong> Ve slavných jazzových a popových řetězech jako <code>iii – vi – ii – V – I</code> (<strong>kvintová sekvence</strong>) putují základní tóny pole po poli <em>proti směru hodinových ručiček</em> k tónice (<code>E → A → D → G → C</code>)! Ucho se tak učí geometrickou přitažlivost akordových postupů.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Cvičení a triky</span> <span class="k-ratio-chip">Hned vyzkoušet</span>
          </div>
          <h4>4 účinná praktická cvičení s kvintovým kruhem</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Vystup z komfortní zóny „jen C a G“:</strong> Cvič nový lick, stupnici nebo kadenci každý den o jedno pole dál ve směru hodinových ručiček (<code>C → G → D → A…</code>) nebo přes teplé béčkové tóniny (<code>F → B → Es → As</code>). Po 12 cvičeních zvládneš celý hmatník nebo všechny klávesy.</li>
          <li><strong>Slyšet tah kvintových spojů (<code>vi – ii – V7 – I</code>):</strong> Počítej proti směru hodinových ručiček zpátky k 12. hodině: každý akord se rozvede o kvintu dolů do dalšího – jeden z nejsilnějších vzorců hudebních dějin.</li>
          <li><strong>Porozumět dominantě dominanty (V/V):</strong> Chceš si v C dur před <code>G (V)</code> krátce odskočit k něčemu zářivějšímu? Výlet do pravého sousedního pole přinese <code>fis</code> a z klidného <code>Dm (ii)</code> udělá akord <code>D dur / D7</code>, který se žene ke G!</li>
          <li><strong>Kompas nálad při psaní písní:</strong> Kroky <strong>doleva (směr ♭)</strong> působí měkčeji, klidněji a uzemňují (subdominanta / IV), kroky <strong>doprava (směr ♯)</strong> přinášejí tah, jas a pohyb vpřed.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Poslechnout kvintový spoj (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Poslechnout posun doprava (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  tr: function renderCircleOfFifthsTheoryHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Ana fikir</span>
        <span class="k-ratio-chip">3:2 • 12 tonalite</span>
      </div>
      <h4>Beşliler Çemberi nedir ve neden bir dairedir?</h4>
      <p>
        Oktavdan (<code>2:1</code>) hemen sonra <strong>tam beşli (3:2)</strong> müzikteki en güçlü akustik bağdır. <strong>Do</strong>'dan başlayarak beşli beşli yukarı çık (<code>Do → Sol → Re → La → Mi → Si → Fa♯…</code>): her adım bir sonraki yeden sesi oluşturmak için tek bir notayı yükseltir ve saat yönünde <strong>bir diyez (♯)</strong> ekler. Beşli beşli aşağı in (yani <strong>dörtlü</strong> çık: <code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): her adımda renk yumuşar ve saat yönünün tersinde <strong>bir bemol (♭)</strong> eklenir.
      </p>
      <p>
        Her iki yönde 6 adımdan sonra diyez ve bemol tarafları <strong>saat 6 konumunda (Fa♯ / Sol♭)</strong> buluşur; eşit tampere sistemde 6 diyez ve 6 bemol piyanoda birebir aynı tuşlara düşer. 12 beşliden sonra yeniden Do'ya dönersin (<strong>anarmoni</strong>). 12 ayrı diziyi ezberlemek yerine tek bir müzikal pusulan olur!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Saat yönü (+1 ♯) • çıkıcı beşliler</h5>
          <p><code>Do → Sol → Re → La → Mi → Si → Fa♯</code><br>Parlaklık adım adım artar. Diyez sırası: <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Re – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Saat yönünün tersi (+1 ♭) • çıkıcı dörtlüler</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code><br>Renk ısınır ve yumuşar. Bemollerin ters sırası: <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Re – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Kullanım rehberi</span>
            <span class="k-ratio-chip">Saat mantığı</span>
          </div>
          <h4>Çarkı 20 saniyede okumak ve kullanmak</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Dış halka = majör, iç halka = ilgili minör:</strong> Her dilim bir majör tonu hemen altındaki <strong>ilgili minörüyle</strong> eşleştirir (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Re / Sim</code>…). İkisi birebir <em>aynı 7 notayı ve aynı donanımı</em> paylaşır: minör yalnızca merkezi 3 yarım ton aşağı (6. derece / <em>La</em>) taşır.</li>
          <li><strong>Diyezler için hızlı ipucu:</strong> Donanımdaki <em>son diyeze</em> bak ve <strong>bir yarım ton</strong> yukarı çık: işte majör toniğin! (ör. 2 diyez <code>Fa♯, Do♯</code> → <code>Do♯</code>'in bir yarım ton üstü = <strong>Re majör</strong>).</li>
          <li><strong>Bemoller için hızlı ipucu:</strong> Donanımdaki <em>sondan bir önceki bemol</em> doğrudan majör tonun adını verir! (ör. 3 bemol <code>Si♭, Mi♭, La♭</code> → sondan bir önceki <strong>Mi♭ majör</strong>; sadece <code>1♭ = Fa majör</code> doğrudan akılda tutulur).</li>
          <li><strong>Sol, orta ve sağı pusula gibi oku:</strong> Seçilen her dilim <code>I</code> (tonik) olur. Sol komşusu her zaman <strong>subdominant (IV)</strong>, sağ komşusu ise her zaman <strong>dominant (V)</strong>'tir!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Müzikal bir süper güç</span>
            <span class="k-ratio-chip">Somut uygulamalar</span>
          </div>
          <h4>Çembere hâkim olduğunda neler değişir?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Bir tonun anlık akor haritası</strong>
            Yukarıdaki 3 aydınlatılmış dilime bak: tonik ve iki yakın komşusu tonun <strong>6 ana diyatonik akorunu</strong> bir araya getirir (dışta <code>IV – I – V</code> + içte <code>ii – vi – iii</code>)! Binlerce pop, rock ve folk şarkısı yalnızca bu pasta diliminin içinde yaşar.
          </div>
          <div class="physics-fact-item">
            <strong>2. Zihinden hesap yapmadan transpoze etmek</strong>
            Söylemek için fazla mı tiz? Bu 3 dilimlik bloğu kadran boyunca çevir: tüm ilişkiler aynı kalır (Do'daki <code>I–V–vi–IV</code> bir adımda <code>Sol–Re–Mim–Do</code> veya sola dönünce <code>Fa–Do–Rem–Si♭</code> olur).
          </div>
          <div class="physics-fact-item">
            <strong>3. Yumuşak modülasyonlar &amp; sürpriz dönüşler</strong>
            İki komşu dilim yalnızca <strong>tek bir notada</strong> farklıdır (7 notanın 6'sı ortak!), bu da kıta ile nakarat arasında ipeksi geçişler sağlar. Çemberin tam karşı yakasına geçmek (6 adım / triton) ise en yüksek dramatik etki için neredeyse tüm notaları yeniler.
          </div>
          <div class="physics-fact-item">
            <strong>4. Daha hızlı armonik kulak &amp; okuma</strong>
            Ünlü caz ve pop yürüyüşlerinde (<code>iii – vi – ii – V – I</code>) kök seslerin çark üzerinde adım adım <em>saat yönünün tersinde</em> ilerlediğine dikkat et (<code>Mi → La → Re → Sol → Do</code>)! Kulağın bir sonraki kök sesi geometrik olarak önceden sezer.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Pratik alıştırmalar</span>
            <span class="k-ratio-chip">Çalmak &amp; dinlemek</span>
          </div>
          <h4>Çemberle çalışmanın 4 somut yolu</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>«Do &amp; Sol» ikilisinden kurtul:</strong> Herhangi bir cümleyi, diziyi veya yürüyüşü al ve her gün saat yönünde bir adım (<code>Do → Sol → Re → La</code>) ya da üflemeli tonları boyunca (<code>Fa → Si♭ → Mi♭ → La♭</code>) kaydır. 12 günde tüm klavyeyi veya gitar sapını keşfetmiş olursun.</li>
          <li><strong>Beşli yürüyüşlerini dinle (<code>vi–ii–V–I</code>):</strong> Saat 12'ye doğru adım adım geri gel: her akor bir sonraki dilime çekilen küçük bir dominant gibi davranır! Do majördeki bu manyetik çekimi duymak için aşağıdaki düğmeye bas.</li>
          <li><strong>Komşu bir renk ödünç al (ikincil dominantlar):</strong> Do majörde <code>Sol (V)</code> öncesinde daha fazla itiş mi istiyorsun? Sağ komşudan <code>Fa♯</code> ödünç alarak minör <code>ii (Rem)</code> akorunu doğrudan Sol'e bakan parlak bir <strong>Re7 (V/V)</strong> akoruna dönüştür.</li>
          <li><strong>Sıcaklık ile parlak ivmeyi karşılaştır:</strong> Çarkta sola dönmek (<code>I → IV → ♭VII</code>) ayakları yere basan soul bir temel verir; sağa tırmanmak (<code>I → V → V/V</code>) ise enerji ve parlaklık katar.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Çember çekimini dinle (Lam–Rem–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Saat yönü ivmesini dinle (Do–Re (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
},
  uk: function renderCircleOfFifthsTheoryHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Головна ідея</span>
        <span class="k-ratio-chip">Квінта 3:2 • 12 тональностей</span>
      </div>
      <h4>Що таке Кварто-квінтове коло — і чому воно замикається?</h4>
      <p>
        Одразу після октави (<code>2:1</code>) <strong>чиста квінта (3:2)</strong> — найміцніший акустичний зв’язок у музиці. Якщо підніматися квінтами від <strong>C</strong> (<code>C → G → D → A → E → B → F♯…</code>), на кожному кроці підвищується рівно одна нота для нового ввідного тону — за годинниковою стрілкою додається по <strong>одному дієзу (♯)</strong>. А рух проти стрілки (квінти вниз або <strong>кварти вгору</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) м’яко знімає яскравість і додає по <strong>одному бемолю (♭)</strong>.
      </p>
      <p>
        Через 6 кроків у кожен бік дієзна й бемольна сторони зустрічаються в точці <strong>6 годин (F♯ / G♭)</strong>, де в рівномірній темперації 6 дієзів і 6 бемолів звучать на абсолютно тих самих клавішах. Через 12 квінт ти знову в C (<strong>енгармонізм</strong>). Замість зубріння 12 розрізнених гам ти отримуєш єдиний музичний компас!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>За стрілкою (+1 ♯) • Квінти вгору</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>Звучання крок за кроком світлішає. Порядок дієзів: <code>Фа♯ – До♯ – Соль♯ – Ре♯ – Ля♯ – Мі♯</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Проти стрілки (+1 ♭) • Кварти вгору</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>Барва теплішає і пом’якшується. Порядок бемолів іде рівно навпаки: <code>Сі♭ – Мі♭ – Ля♭ – Ре♭ – Соль♭ – До♭</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Як користуватися</span>
            <span class="k-ratio-chip">Логіка циферблата</span>
          </div>
          <h4>Як читати Кварто-квінтове коло за 20 секунд</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Зовнішнє кільце = Мажор, Внутрішнє кільце = Паралельний мінор:</strong> Кожен сектор поєднує мажорну тональність із її <strong>паралельним мінором</strong> прямо під нею (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). Вони ділять <em>точно ті самі 7 нот і ключові знаки</em> — мінор просто спирається на VI ступінь (3 півтони нижче).</li>
          <li><strong>Трюк на 1 секунду для дієзів:</strong> Подивись на <em>останній дієз</em> при ключі й піднімися на <strong>півтон угору</strong> — це й буде мажорна тоніка! (напр., 2 дієзи <code>F♯, C♯</code> → півтон вище <code>C♯</code> = <strong>Ре мажор / D</strong>).</li>
          <li><strong>Трюк на 1 секунду для бемолів:</strong> <em>Передостанній бемоль</em> при ключі прямо називає мажорну тональність! (напр., 3 бемолі <code>B♭, E♭, A♭</code> → передостанній = <strong>Мі♭ мажор / Eb</strong>; лише <code>1♭ = Фа мажор / F</code> запам’ятовується окремо).</li>
          <li><strong>Читай Ліво – Центр – Право як дорожню карту:</strong> Обраний сектор — це дім <code>I</code>. Сусід ліворуч — завжди <strong>Субдомінанта (IV)</strong>, а сусід праворуч — завжди <strong>Домінанта (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Чому це суперсила</span>
            <span class="k-ratio-chip">Реальна користь у грі</span>
          </div>
          <h4>Що миттєво покращується, коли знаєш Коло?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Готова карта акордів для джемів і пісень</strong>
            Поглянь на підсвічений 3-секторний клин угорі: твоя тоніка плюс лівий і правий сусіди дають <strong>шість найважливіших діатонічних акордів</strong> тональності (<code>IV – I – V</code> зовні + <code>ii – vi – iii</code> всередині)! Тисячі поп-, рок- та фолк-хітів тримаються виключно в цьому секторі.
          </div>
          <div class="physics-fact-item">
            <strong>2. Миттєве транспонування й каподастр</strong>
            Зависоко співати? Просто посунь увесь блок із 3 секторів за чи проти стрілки кола — усі пропорції лишаться незмінними (<code>I–V–vi–IV</code> у C переїжджає в <code>G–D–Em–C</code> або <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Плавні й драматичні модуляції</strong>
            Сусідні сектори відрізняються <strong>усього однією нотою</strong> (6 спільних із 7!), тому зміна тональності в бріджі звучить природно. Стрибок через усе коло (6 кроків / тритоновий полюс) змінює майже всі звуки — ідеально для кіноконтрасту.
          </div>
          <div class="physics-fact-item">
            <strong>4. Швидше підбирання на слух і читання</strong>
            Зверни увагу: основні тони відомої джазової й поп-секвенції (<code>iii – vi – ii – V – I</code>) крокують по колу <em>проти годинникової стрілки</em> сектор за сектором (<code>E → A → D → G → C</code>)! Твоє вухо починає передбачати рух баса геометрично, а не навмання.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Практика</span>
            <span class="k-ratio-chip">Грай і слухай</span>
          </div>
          <h4>4 дієві способи тренуватися з Колом</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Вийди за межі «лише C і G»:</strong> Візьми будь-який новий риф, гаму або каданс і рухайся щодня на один сектор за стрілкою (<code>C → G → D → A</code>) або проти стрілки крізь духові бемолі (<code>F → B♭ → E♭ → A♭</code>). За 12 днів опануєш весь гриф або клавіатуру.</li>
          <li><strong>Слухай секвенції по колу (<code>vi–ii–V–I</code>):</strong> Рахуй назад до 12 години: кожен акорд стає маленькою домінантою, що тягне в наступний сектор! Натисни нижче, щоб відчути цю гравітацію в до мажорі.</li>
          <li><strong>Позичай сусідню барву (побічні домінанти):</strong> Граючи в C і бажаючи яскравішого підйому перед <code>G (V)</code>, загляни на крок за стрілкою по <code>F♯</code> і перетвори мінорний <code>ii (Dm)</code> на сяючий <strong>D7 (V/V)</strong> просто в G!</li>
          <li><strong>Контраст теплих і яскравих зсувів:</strong> Крок ліворуч (<code>I → IV → ♭VII</code>) дає теплий, соуловий, розслаблений ґрув; крок праворуч (<code>I → V → V/V</code>) заряджає драйвом і світлом.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Тяжіння колом (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Підйом за стрілкою (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  ur: function renderCircleOfFifthsTheoryHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. بنیادی خیال</span>
        <span class="k-ratio-chip">3:2 • 12 کلیدیں</span>
      </div>
      <h4>سرکل آف ففتھس کیا ہے — اور یہ گول دائرہ کیوں ہے؟</h4>
      <p>
        آکٹیو (<code>2:1</code>) کے بعد <strong>پرفیکٹ ففتھ (3:2)</strong> مضبوط ترین صوتی بندھن ہے۔ <strong>C</strong> سے ففتھس میں اوپر چڑھیں (<code>C → G → D → A → E → B → F♯…</code>) تو ہر قدم پر ایک نیا <strong>شارپ (♯)</strong> شامل ہوتا ہے۔ الٹی سمت ففتھس نیچے (یا فورتھس اوپر: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) چلیں تو ہر قدم پر ایک نیا <strong>فلیٹ (♭)</strong> آتا ہے۔
      </p>
      <p>
        دونوں سمتوں میں 6، 6 قدموں کے بعد شارپ اور فلیٹ کی طرفیں <strong>6 بجے (F♯ / G♭)</strong> پر ملتی ہیں، جہاں مساوی تقسیم میں 6 شارپس اور 6 فلیٹس عین ایک ہی کنجیوں پر بجتے ہیں۔ 12 ففتھس کے بعد آپ دوبارہ C پر ہوتے ہیں (<strong>این ہارمونک برابری</strong>)۔ یوں 12 الگ اسکیلز رٹنے کے بجائے ایک کمپاس مل جاتا ہے!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>گھڑی کی سمت (+1 ♯) • چڑھتے ففتھس</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>چمک قدم بہ قدم بڑھتی ہے۔ شارپس کی ترتیب: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>۔</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>گھڑی کے الٹ (+1 ♭) • چڑھتے فورتھس</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>رنگ گرم اور نرم ہوتا ہے۔ فلیٹس کی ترتیب بالکل الٹ ہے: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>۔</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. پڑھنے کا طریقہ</span>
            <span class="k-ratio-chip">گھڑی کی منطق</span>
          </div>
          <h4>20 سیکنڈ میں پہیہ پڑھنا اور استعمال کرنا</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>باہری حلقہ = میجر، اندرونی حلقہ = متوازی مائنر:</strong> ہر خانے میں میجر کے عین نیچے اس کا <strong>متوازی مائنر</strong> ہے (<code>C / Am</code>، <code>G / Em</code>…)۔ دونوں میں عین ایک جیسے 7 سُر ہوتے ہیں۔</li>
          <li><strong>شارپ کلید کا 1 سیکنڈ فارمولا:</strong> آخری شارپ سے <strong>ایک سیمی ٹون اوپر</strong> جائیں — وہی آپ کی میجر کلید ہے! (جیسے <code>F♯, C♯</code> ← اوپر = <strong>D میجر</strong>)۔</li>
          <li><strong>فلیٹ کلید کا 1 سیکنڈ فارمولا:</strong> کی سگنیچر میں <strong>آخری سے پہلا فلیٹ</strong> خود کلید کا نام ہے! (صرف <code>1♭ = F میجر</code> الگ یاد رکھیں)۔</li>
          <li><strong>بائیں، بیچ اور دائیں:</strong> پہیے پر کوئی بھی چنا ہوا خانہ <code>I</code> ہے، اس کے بائیں پڑوسی <strong>IV</strong> اور دائیں پڑوسی <strong>V</strong> ہوتا ہے!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. یہ سپر پاور کیوں ہے</span>
            <span class="k-ratio-chip">عملی فائدہ</span>
          </div>
          <h4>سرکل آف ففتھس سمجھنے سے کیا کچھ آسان ہوتا ہے؟</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. گیت نگاری اور جیم کا فوری کورڈ نقشہ</strong>
            نمایاں 3 خانوں کے ٹکڑے میں آپ کے ٹانک اور اس کے دائیں بائیں پڑوسی مل کر کسی بھی کلید کے <strong>تمام 6 مرکزی کورڈز</strong> (باہر <code>IV – I – V</code> + اندر <code>ii – vi – iii</code>) دے دیتے ہیں!
          </div>
          <div class="physics-fact-item">
            <strong>2. آسان ٹرانسپوزنگ</strong>
            آواز کے لیے بہت اونچا لگے؟ پورا 3-خانہ بلاک گھما دیں — رشتے وہی رہتے ہیں (<code>I–V–vi–IV</code> فوراً <code>G–D–Em–C</code> یا <code>F–C–Dm–B♭</code> بن جاتا ہے)۔
          </div>
          <div class="physics-fact-item">
            <strong>3. فطری کلید تبدیلیاں (ماڈیولیشن)</strong>
            ساتھ کے خانوں میں <strong>صرف ایک سُر</strong> بدلتا ہے (7 میں سے 6 مشترک!) اس لیے تبدیلی مکھن جیسی ہموار رہتی ہے۔
          </div>
          <div class="physics-fact-item">
            <strong>4. تیز سماعت</strong>
            مشہور جاز سلسلے (<code>iii – vi – ii – V – I</code>) کے بنیادی سُر دائرے کے گرد الٹی سمت ایک ایک قدم چلتے ہیں (<code>E → A → D → G → C</code>)!
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. عملی مشقیں</span>
            <span class="k-ratio-chip">بجائیں اور سنیں</span>
          </div>
          <h4>پہیے کے ساتھ مشق کرنے کے 4 بہترین طریقے</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>«صرف C اور G» کی عادت توڑیں:</strong> کوئی بھی نئی دھن روزانہ ایک قدم آگے (<code>C → G → D → A</code>) یا فلیٹ سمت (<code>F → B♭ → E♭</code>) منتقل کریں۔</li>
          <li><strong>دائرے کی کشش (<code>vi–ii–V–I</code>) سنیں:</strong> ہر کورڈ اگلے خانے کے لیے ڈومیننٹ بن کر گھر کھینچتا ہے۔</li>
          <li><strong>پڑوسی رنگ ادھار لیں (سیکنڈری ڈومیننٹ):</strong> C میجر میں G سے پہلے ایک قدم دائیں سے F♯ لیں تو Dm روشن <strong>D7 (V/V)</strong> بن جاتا ہے!</li>
          <li><strong>گرم بمقابلہ روشن رخ:</strong> بائیں جانب سفر (<code>I → IV → ♭VII</code>) سول فل اور پُرسکون، جبکہ دائیں چڑھاؤ (<code>I → V → V/V</code>) روشن اور جوش بھرا لگتا ہے۔</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ دائرے کی کشش سنیں (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ روشن چڑھاؤ سنیں (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  ar: function renderCircleOfFifthsTheoryHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. الفكرة الكبرى</span>
        <span class="k-ratio-chip">3:2 • 12 مقاماً</span>
      </div>
      <h4>ما هي دائرة الخامسات، ولماذا هي دائرة؟</h4>
      <p>
        مباشرة بعد الأوكتاف (<code>2:1</code>)، تُعد <strong>الخامسة التامة (3:2)</strong> أقوى رابط صوتي في الموسيقى. اصعد بخامسات متتالية بدءاً من <strong>C</strong> (<code>C → G → D → A → E → B → F♯…</code>): في كل خطوة ترتفع نغمة واحدة لصنع النغمة الحساسة الجديدة، فتُضاف <strong>علامة دييز (♯)</strong> واحدة مع عقارب الساعة. واهبط بخامسات (أي اصعد <strong>برابعات</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>): يزداد اللون دفئاً وتُضاف <strong>علامة بيمول (♭)</strong> واحدة عكس عقارب الساعة.
      </p>
      <p>
        بعد 6 خطوات في كل اتجاه يلتقي جانب الدييز وجانب البيمول عند <strong>الساعة 6 (F♯ / G♭)</strong>، حيث تقع في التعديل المتساوي 6 علامات دييز و6 علامات بيمول على مفاتيح البيانو نفسها تماماً. وبعد 12 خامسة تعود إلى C (<strong>الترادف الإنهارموني</strong>). وبدلاً من حفظ 12 سلماً منفصلاً، تمتلك بوصلة موسيقية واحدة!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>مع عقارب الساعة (+1 ♯) • خامسات صاعدة</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>يزداد الإشراق خطوة بعد خطوة. ترتيب الدييز: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>عكس عقارب الساعة (+1 ♭) • رابعات صاعدة</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>يزداد اللون دفئاً ونعومة. ترتيب البيمول معاكس تماماً: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. دليل الاستخدام</span>
            <span class="k-ratio-chip">منطق الساعة</span>
          </div>
          <h4>كيف تقرأ العجلة وتستخدمها في 20 ثانية</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>الحلقة الخارجية = الكبير، والحلقة الداخلية = الصغير النسبي:</strong> يقرن كل قطاع مقاماً كبيراً بـ<strong>صغيره النسبي</strong> أسفله مباشرة (<code>C / Am</code>، <code>G / Em</code>، <code>D / Bm</code>…). ويتقاسم الاثنان <em>النغمات السبع نفسها ودليل المقام نفسه</em>: ينقل الصغير المركز 3 أنصاف أبعاد للأسفل فقط (الدرجة 6 / <em>La</em>).</li>
          <li><strong>الحيلة السريعة لمقامات الدييز:</strong> انظر إلى <em>آخر دييز</em> في دليل المقام واصعد <strong>نصف بُعد واحد</strong>: ها قد وصلت إلى درجة القرار الكبيرة! (مثال: 2 دييز <code>F♯, C♯</code> ← نصف بُعد فوق <code>C♯</code> = <strong>D كبير</strong>).</li>
          <li><strong>الحيلة السريعة لمقامات البيمول:</strong> <em>البيمول قبل الأخير</em> في دليل المقام يمنحك اسم المقام الكبير مباشرة! (مثال: 3 بيمول <code>B♭, E♭, A♭</code> ← قبل الأخير هو <strong>E♭ كبير</strong>؛ ويُحفظ <code>1♭ = F كبير</code> بمفرده).</li>
          <li><strong>اقرأ اليسار والوسط واليمين كالبوصلة:</strong> أي قطاع تختاره يصبح <code>I</code> (درجة القرار). جاره الأيسر هو دائماً <strong>تحت المسيطرة (IV)</strong>، وجاره الأيمن هو دائماً <strong>المسيطرة (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. قوة موسيقية خارقة</span>
            <span class="k-ratio-chip">تطبيقات عملية</span>
          </div>
          <h4>ما الذي يتحسن فعلياً حين تتقن الدائرة؟</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. خريطة فورية لتآلفات المقام</strong>
            انظر إلى القطاعات الثلاثة المضاءة أعلاه: تجمع درجة القرار وجاراها المباشران <strong>التآلفات الدياتونية الستة الرئيسية</strong> للمقام (<code>IV – I – V</code> في الخارج + <code>ii – vi – iii</code> في الداخل)! وتعيش آلاف أغاني البوب والروك والفولك داخل هذه الشريحة وحدها.
          </div>
          <div class="physics-fact-item">
            <strong>2. النقل المقامي (Transpose) بلا حساب ذهني</strong>
            الطبقة حادة جداً للغناء؟ أدر هذه الكتلة ذات القطاعات الثلاثة حول القرص: تبقى العلاقات كلها مطابقة (<code>I–V–vi–IV</code> في C تصبح بخطوة واحدة <code>G–D–Em–C</code>، أو بالتحرك يساراً <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. انتقالات سلسة وتحولات مفاجئة</strong>
            يختلف القطاعان المتجاوران في <strong>نغمة واحدة فقط</strong> (6 نغمات مشتركة من أصل 7!)، مما يمنح انتقالات حريرية بين المقطع واللازمة. أما القفز إلى الجهة المقابلة تماماً (6 خطوات / الترايتون) فيجدد معظم النغمات لأقصى أثر درامي.
          </div>
          <div class="physics-fact-item">
            <strong>4. أذن هارمونية وقراءة أسرع</strong>
            لاحظ كيف تسير النغمات الأساسية في تتابعات الجاز والبوب الشهيرة (<code>iii – vi – ii – V – I</code>) خطوة بخطوة <em>عكس عقارب الساعة</em> حول العجلة (<code>E → A → D → G → C</code>)! فتبدأ أذنك بتوقع النغمة الأساسية التالية هندسياً بدلاً من التخمين.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. تمارين تطبيقية</span>
            <span class="k-ratio-chip">العزف والاستماع</span>
          </div>
          <h4>4 طرق عملية عالية الأثر للتدرب على الدائرة</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>تحرر من عادة «C وG فقط»:</strong> خذ أي جملة أو سلم أو تتابع وحرّكه يومياً خطوة واحدة مع عقارب الساعة (<code>C → G → D → A</code>) أو عكسها عبر مقامات النفخ (<code>F → B♭ → E♭ → A♭</code>). خلال 12 يوماً تكون قد أتقنت لوحة المفاتيح أو رقبة الجيتار كاملة.</li>
          <li><strong>استمع لتتابعات الخامسات (<code>vi–ii–V–I</code>):</strong> عُد تدريجياً نحو الساعة 12: يتصرف كل تآلف كمسيطرة صغيرة تجذبك إلى القطاع التالي! اضغط أدناه لسماع هذه الجاذبية المغناطيسية في C كبير.</li>
          <li><strong>استعر لوناً من الجار (المسيطرات الثانوية):</strong> هل تريد دفعاً أقوى قبل <code>G (V)</code> في C كبير؟ استعر <code>F♯</code> من الجار الأيمن لتحويل <code>ii (Dm)</code> الصغير إلى <strong>D7 (V/V)</strong> مشرق يشير مباشرة نحو G.</li>
          <li><strong>قارن بين الدفء والاندفاع المشرق:</strong> التحرك يساراً في الدائرة (<code>I → IV → ♭VII</code>) يمنح أساساً دافئاً وراسخاً؛ أما الصعود يميناً (<code>I → V → V/V</code>) فيضاعف الحماس والإشراق.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ استمع لجاذبية الدائرة (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ استمع للاندفاع مع عقارب الساعة (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  sv: function renderCircleOfFifthsTheoryHTML_SV() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Grundidén</span>
        <span class="k-ratio-chip">Kvint 3:2 • 12 centrum</span>
      </div>
      <h4>Vad är kvintcirkeln, och varför sluts den till en cirkel?</h4>
      <p>
        Efter oktaven (<code>2:1</code>) är den <strong>rena kvinten (3:2)</strong> det närmaste akustiska släktskapet i musiken. Går man från <strong>C</strong> steg för steg en kvint uppåt (<code>C → G → D → A → E → B → Fiss…</code>) höjs varje gång exakt en ton med en halvton för att bilda den nya ledtonen. Medurs tillkommer alltså ett <strong>kors (♯)</strong> i taget. Går man åt andra hållet i kvinter nedåt (samma sak som kvarter uppåt: <code>C → F → Bess → Ess → Ass → Dess → Gess</code>) sänks en ton för varje steg, och det tillkommer ett <strong>b (♭)</strong> i taget.
      </p>
      <p>
        Efter 6 steg åt vardera hållet möts kors- och b-sidan vid <strong>klockan 6 (Fiss / Gess)</strong>, eftersom 6♯ och 6♭ i vår liksvävande stämning träffar exakt samma tangenter. Efter 12 kvinter är du tillbaka på C (<strong>enharmonisk förväxling</strong>). I stället för att lära dig 12 isolerade skalor utantill får du en enda musikalisk kompass!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Åt höger (+1 ♯) • kvintsteg uppåt</h5>
          <p><code>C → G → D → A → E → B → Fiss</code><br>Klangen öppnar sig och ljusnar. Minnesramsa för dur: <em>”Gustav Drog Alltid Efter Busiga Fiskar”</em>. Ordningen för ♯: <code>fiss – ciss – giss – diss – aiss – eiss</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Åt vänster (+1 ♭) • kvartsteg uppåt</h5>
          <p><code>C → F → Bess → Ess → Ass → Dess → Gess</code><br>Färgen blir mjukare och mer avspänd. Minnesramsa för dur: <em>”Fru Bess Essenser Assisterar Dessertens Gester”</em>. Ordningen för ♭: <code>bess – ess – ass – dess – gess – cess</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Så används den &amp; så läser du den</span>
            <span class="k-ratio-chip">Lär dig läsa den på 20 sekunder</span>
          </div>
          <h4>Hur läser och använder man kvintcirkeln i vardagen?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Yttre ringen = dur, inre ringen = parallelltonarten i moll:</strong> Varje tårtbit parar ihop en durtonart ytterst med dess <strong>parallelltonart i moll</strong> innerst (<code>C / a</code>, <code>G / e</code>, <code>D / b</code>…). Båda delar <em>exakt samma 7 toner och förtecken</em>. Moll vilar bara 3 halvtoner lägre (6:e steget / <em>La</em>).</li>
          <li><strong>Kors-tricket på 1 sekund (♯):</strong> Ta det <em>sista korset</em> i noterna och gå <strong>en halvton upp</strong> → där har du durtonartens grundton (t.ex. 2♯: <code>fiss, ciss</code> → en halvton över <code>ciss</code> ligger <strong>D-dur</strong>).</li>
          <li><strong>♭-tricket på 1 sekund (♭):</strong> Det <em>näst sista b:t</em> avslöjar durtonarten direkt! (t.ex. 3♭: <code>bess, ess, ass</code> → näst sista ♭ = <strong>Ess-dur</strong>; bara <code>1♭ = F-dur</code> får man lära sig separat).</li>
          <li><strong>Läs vänster, mitten och höger som en vägkarta:</strong> Din valda utgångspunkt är <code>I</code> (tonika). Grannen till vänster är alltid <strong>subdominanten (IV)</strong>, och grannen till höger är alltid <strong>dominanten (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Vad du konkret har för nytta av den</span>
            <span class="k-ratio-chip">Aha-upplevelsen i praktiken</span>
          </div>
          <h4>Varför det lönar sig direkt att förstå kvintcirkeln</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Alla 6 låtackord i en blick</strong> Titta på det markerade blocket med 3 grannar högst upp i hjulet: din tonika plus grannen till vänster och till höger ger direkt <strong>tonartens sex viktigaste ackord</strong> (ytterst <code>IV – I – V</code>, innerst <code>ii – vi – iii</code>)! Oräkneliga pop-, rock-, folk- och filmlåtar rör sig just i det blocket.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transponera &amp; använd capo utan möda</strong> Är en låt för hög att sjunga? Skjut hela ackordpaketet ett eller två fält vidare i tanken. De inre förhållandena är desamma (<code>C–G–Am–F</code> blir ett steg åt höger <code>G–D–Em–C</code>, två åt vänster <code>B–F–Gm–Ess</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Naturliga tonartsbyten (modulation)</strong> Direkta grannar i cirkeln delar <strong>6 av 7 toner</strong>, idealiskt för diskreta, flytande övergångar till refrängen eller sticket. Ett språng till motsatta sidan av cirkeln (6 steg / tritonuspolen) ger däremot största möjliga kontrast.
          </div>
          <div class="physics-fact-item">
            <strong>4. Gehörsträning &amp; känsla för nästa ackord</strong> I kända jazz- och popkedjor som <code>iii – vi – ii – V – I</code> (<strong>kvintfallssekvens</strong>) vandrar grundtonerna ett fält i taget <em>moturs</em> mot tonikan (<code>E → A → D → G → C</code>)! Örat lär sig på så sätt ackordföljdernas geometriska tyngdkraft.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Övningar &amp; knep</span>
            <span class="k-ratio-chip">Testa direkt</span>
          </div>
          <h4>4 effektiva övningar med kvintcirkeln</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Spräng komfortzonen ”bara C &amp; G”:</strong> Öva ett nytt lick, en skala eller en kadens varje dag ett fält längre medurs (<code>C → G → D → A…</code>) eller genom de varma b-tonarterna (<code>F → Bess → Ess → Ass</code>). Efter 12 pass behärskar du hela greppbrädan eller alla tangenter.</li>
          <li><strong>Hör kvintfallets sug (<code>vi – ii – V7 – I</code>):</strong> Räkna moturs tillbaka till klockan 12. Varje ackord löser upp sig en kvint nedåt till nästa, ett av de starkaste mönstren i musikhistorien.</li>
          <li><strong>Förstå mellandominanten (V/V):</strong> Vill du dra lite ljusare åt höger före <code>G (V)</code> i C-dur? En avstickare till fältet till höger hämtar in <code>fiss</code> och gör det lugna <code>Dm (ii)</code> till ett drivande <code>D-dur / D7</code> på väg mot G!</li>
          <li><strong>Stämningskompass när du skriver låtar:</strong> Steg åt <strong>vänster (♭-hållet)</strong> känns mjukare, lugnare och mer jordade (subdominant / IV), steg åt <strong>höger (♯-hållet)</strong> ger drag, ljus och rörelse framåt.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Hör kvintfallet (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Hör skjutsen åt höger (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  el: function renderCircleOfFifthsTheoryHTML_EL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Η μεγάλη ιδέα</span>
        <span class="k-ratio-chip">3:2 • 12 τονικότητες</span>
      </div>
      <h4>Τι είναι ο κύκλος των πεμπτών και γιατί κύκλος;</h4>
      <p>
        Αμέσως μετά την οκτάβα (<code>2:1</code>) η <strong>καθαρή πέμπτη (3:2)</strong> είναι ο πιο δυνατός ακουστικός δεσμός στη μουσική. Αν από τη <strong>Ντο</strong> ανεβαίνεις συνέχεια πέμπτες (<code>Ντο → Σολ → Ρε → Λα → Μι → Σι → Φα♯…</code>), κάθε βήμα υψώνει μία μόνο νότα της κλίμακας, που γίνεται ο νέος προσαγωγέας. Έτσι δεξιόστροφα προστίθεται κάθε φορά <strong>μία δίεση (♯)</strong>. Αριστερόστροφα, με πέμπτες προς τα κάτω (ή <strong>τετάρτες</strong> προς τα πάνω: <code>Ντο → Φα → Σι♭ → Μι♭ → Λα♭ → Ρε♭ → Σολ♭</code>), η ένταση μαλακώνει βήμα βήμα και προστίθεται κάθε φορά <strong>μία ύφεση (♭)</strong>.
      </p>
      <p>
        Μετά από 6 βήματα σε κάθε κατεύθυνση, η πλευρά των διέσεων και των υφέσεων συναντιούνται στις <strong>6 η ώρα (Φα♯ / Σολ♭)</strong>. Στο συγκερασμένο κούρδισμα 6 διέσεις και 6 υφέσεις ηχούν στα ίδια ακριβώς πλήκτρα. Μετά από 12 πέμπτες είσαι πάλι στη Ντο (<strong>εναρμόνια ισοδυναμία</strong>). Αντί να μαθαίνεις απέξω 12 χωριστές κλίμακες, έχεις μία μόνο μουσική πυξίδα!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Δεξιόστροφα (+1 ♯) • Πέμπτες προς τα πάνω</h5>
          <p><code>Ντο → Σολ → Ρε → Λα → Μι → Σι → Φα♯</code><br>Η ενέργεια γίνεται πιο φωτεινή σε κάθε βήμα. Σειρά των διέσεων: <code>φα♯ – ντο♯ – σολ♯ – ρε♯ – λα♯ – μι♯</code> (στιχάκι: <em>Φα-Ντο-Σολ / Ρε-Λα-Μι-Σι</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Αριστερόστροφα (+1 ♭) • Τετάρτες προς τα πάνω</h5>
          <p><code>Ντο → Φα → Σι♭ → Μι♭ → Λα♭ → Ρε♭ → Σολ♭</code><br>Το χρώμα ζεσταίνει και χαλαρώνει. Η σειρά των υφέσεων είναι η ανάποδη: <code>σι♭ – μι♭ – λα♭ – ρε♭ – σολ♭ – ντο♭</code> (<em>Σι-Μι-Λα-Ρε / Σολ-Ντο-Φα</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Πώς τον διαβάζεις</span>
            <span class="k-ratio-chip">Η λογική του ρολογιού</span>
          </div>
          <h4>Πώς διαβάζεις και χρησιμοποιείς τον κύκλο σε 20 δευτερόλεπτα</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Έξω οι μείζονες, μέσα οι σχετικές ελάσσονες:</strong> Κάθε κομμάτι του κύκλου ενώνει μια μείζονα τονικότητα με τη <strong>σχετική ελάσσονα</strong> ακριβώς από κάτω (<code>Ντο / Λα</code>, <code>Σολ / Μι</code>, <code>Ρε / Σι</code>…). Έχουν τις <em>ίδιες ακριβώς 7 νότες και τον ίδιο οπλισμό</em>. Η ελάσσονα απλώς έχει το κέντρο της 3 ημιτόνια πιο χαμηλά (6η βαθμίδα / <em>La</em>).</li>
          <li><strong>Το κόλπο του 1 δευτερολέπτου για διέσεις:</strong> Κοίτα την <em>τελευταία δίεση</em> του οπλισμού και ανέβα <strong>ένα ημιτόνιο</strong>. Αυτή είναι η μείζονα τονική! (π.χ. 2 διέσεις <code>φα♯, ντο♯</code> → ένα ημιτόνιο πάνω από τη <code>ντο♯</code> = <strong>Ρε μείζονα</strong>).</li>
          <li><strong>Το κόλπο του 1 δευτερολέπτου για υφέσεις:</strong> Η <em>προτελευταία ύφεση</em> του οπλισμού λέει κατευθείαν το όνομα της μείζονας! (π.χ. 3 υφέσεις <code>σι♭, μι♭, λα♭</code> → η προτελευταία δίνει <strong>Μι♭ μείζονα</strong>. Μόνο η <code>1♭ = Φα μείζονα</code> μαθαίνεται ξεχωριστά).</li>
          <li><strong>Διάβασε αριστερά, κέντρο και δεξιά σαν χάρτη:</strong> Το κομμάτι που διαλέγεις είναι η <code>I</code> (το σπίτι). Ο αριστερός γείτονας είναι πάντα η <strong>υποδεσπόζουσα (IV)</strong> και ο δεξιός πάντα η <strong>δεσπόζουσα (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Γιατί είναι υπερδύναμη</span>
            <span class="k-ratio-chip">Όφελος στην πράξη</span>
          </div>
          <h4>Τι βελτιώνεται όταν καταλάβεις τον κύκλο;</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Άμεσος χάρτης συγχορδιών για τραγούδια και τζαμάρισμα</strong> Κοίτα τα τρία φωτισμένα κομμάτια στον κύκλο πιο πάνω: η τονική με τον αριστερό και τον δεξιό της γείτονα σου δίνουν <strong>και τις 6 βασικές διατονικές συγχορδίες</strong> της τονικότητας (<code>IV – I – V</code> έξω + <code>ii – vi – iii</code> μέσα)! Χιλιάδες επιτυχίες στην ποπ, στο ροκ και στη φολκ δεν βγαίνουν ποτέ από αυτό το μικρό κομμάτι.
          </div>
          <div class="physics-fact-item">
            <strong>2. Εύκολη μεταφορά και υπολογισμοί με καποτάστο</strong> Πολύ ψηλά για τη φωνή σου; Μετακίνησε τα τρία κομμάτια δεξιόστροφα ή αριστερόστροφα. Οι σχέσεις μένουν ίδιες (το <code>I–V–vi–IV</code> από Ντο γίνεται <code>G–D–Em–C</code> ή <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Φυσικές αλλαγές τονικότητας (μετατροπίες)</strong> Τα διπλανά κομμάτια διαφέρουν σε <strong>μία μόνο νότα</strong> (6 κοινές στις 7!), γι’ αυτό οι μετατροπίες από κουπλέ σε γέφυρα κυλούν ομαλά. Αν πηδήξεις ακριβώς απέναντι (6 βήματα / τρίτονο), αλλάζουν σχεδόν όλες οι νότες, με το μέγιστο κινηματογραφικό σοκ.
          </div>
          <div class="physics-fact-item">
            <strong>4. Πιο γρήγορη ακοή και ανάγνωση</strong> Πρόσεξε πώς οι θεμέλιοι στις γνωστές διαδοχές της τζαζ και της ποπ (<code>iii – vi – ii – V – I</code>) περπατούν <em>αριστερόστροφα</em> στον κύκλο, ένα κομμάτι κάθε φορά (<code>μι → λα → ρε → σολ → ντο</code>)! Το αυτί σου αρχίζει να προβλέπει τις θεμελίους γεωμετρικά και δεν μαντεύει στα τυφλά.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Ασκήσεις στην πράξη</span>
            <span class="k-ratio-chip">Παίξε και άκου</span>
          </div>
          <h4>4 αποτελεσματικοί τρόποι εξάσκησης με τον κύκλο</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Σπάσε τη συνήθεια «μόνο Ντο και Σολ»:</strong> Πάρε κάθε νέα φράση, κλίμακα ή διαδοχή και πήγαινε κάθε μέρα ένα βήμα δεξιόστροφα (<code>Ντο → Σολ → Ρε → Λα</code>) ή αριστερόστροφα, στις τονικότητες με υφέσεις που αγαπούν τα πνευστά (<code>Φα → Σι♭ → Μι♭ → Λα♭</code>). Σε 12 μέρες έχεις περάσει όλα τα πλήκτρα ή όλη την ταστιέρα.</li>
          <li><strong>Άκου διαδοχές πεμπτών (<code>vi–ii–V–I</code>):</strong> Μέτρα αντίστροφα προς τις 12 η ώρα: κάθε συγχορδία λειτουργεί σαν μικρή δεσπόζουσα που τραβά στο επόμενο κομμάτι! Πάτησε από κάτω και άκου αυτή τη μαγνητική βαρύτητα στη Ντο μείζονα.</li>
          <li><strong>Δανείσου ένα χρώμα από τον γείτονα (παρενθετικές δεσπόζουσες):</strong> Παίζεις σε Ντο μείζονα και θέλεις περισσότερη ώθηση πριν από την <code>G (V)</code>; Πήγαινε ένα βήμα δεξιόστροφα και πάρε τη <code>φα♯</code>. Η ελάσσονα <code>ii (Dm)</code> γίνεται μια φωτεινή <strong>D7 (V/V)</strong> που δείχνει κατευθείαν στην G!</li>
          <li><strong>Ένιωσε τη διαφορά ζεστού και φωτεινού:</strong> Προς τα αριστερά (<code>I → IV → ♭VII</code>) ο ήχος είναι γειωμένος, γεμάτος ψυχή και χαλαρός. Προς τα δεξιά (<code>I → V → V/V</code>) φέρνει έξαψη και φως.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Άκου τη βαρύτητα του κύκλου (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Άκου την ώθηση δεξιόστροφα (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  fi: function renderCircleOfFifthsTheoryHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Perusajatus</span>
        <span class="k-ratio-chip">3:2 • 12 sävellajia</span>
      </div>
      <h4>Mikä kvinttiympyrä on – ja miksi juuri ympyrä?</h4>
      <p>
        Heti oktaavin (<code>2:1</code>) jälkeen <strong>puhdas kvintti (3:2)</strong> on musiikin läheisin akustinen sukulaisuussuhde. Kun kuljet <strong>C</strong>:stä kvintti kerrallaan ylöspäin (<code>C → G → D → A → E → H → Fis…</code>), joka askeleella yksi sävel nousee puolisävelaskelen uudeksi johtosäveleksi – myötäpäivään tulee aina <strong>yksi ylennysmerkki (♯)</strong> lisää. Vastapäivään kuljetaan kvinttejä alas eli yhtä hyvin <strong>kvartteja</strong> ylös (<code>C → F → B → Es → As → Des → Ges</code>): jännite pehmenee askel askeleelta, ja joka askeleella tulee <strong>yksi alennusmerkki (♭)</strong> lisää.
      </p>
      <p>
        Kuuden askelen jälkeen kummassakin suunnassa ylennys- ja alennusmerkkien puolet kohtaavat <strong>kello kuuden kohdalla (Fis / Ges)</strong>, missä 6 ylennysmerkkiä ja 6 alennusmerkkiä soivat tasavireisessä virityksessä täsmälleen samoilla pianon koskettimilla. 12 kvintin jälkeen olet taas C:ssä (<strong>enharmoninen vastaavuus</strong>). 12 irrallisen asteikon sijaan saat yhden ainoan musiikillisen kompassin!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Myötäpäivään (+1 ♯) • kvinttejä ylös</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Sointi kirkastuu askel askeleelta. Duurisävellajien muistilause: <em>”Gorilla Dippasi Ananaksen Etikkaan Hirveän Fiksusti”</em>. Ylennysmerkkien järjestys: <code>Fis – Cis – Gis – Dis – Ais – Eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Vastapäivään (+1 ♭) • kvartteja ylös</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Väri lämpenee ja rentoutuu. Duurisävellajien muistilause: <em>”Flamingon Bussissa Eeva Antoi Delfiinille Grahamleipää”</em>. Alennusmerkkien järjestys: <code>B – Es – As – Des – Ges – Ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Miten sitä luetaan</span>
            <span class="k-ratio-chip">Kellotaulun logiikka</span>
          </div>
          <h4>Opi lukemaan ja käyttämään ympyrää 20 sekunnissa</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Ulkokehällä duurisävellajit, sisäkehällä rinnakkaismollit:</strong> Jokaisessa lohkossa on duurisävellaji ja suoraan sen alla <strong>rinnakkaismolli</strong> (<code>C / Am</code>, <code>G / Em</code>, <code>D / Hm</code>…). Niissä on <em>täsmälleen samat 7 säveltä ja sama etumerkintä</em> – mollin keskus on vain 3 puolisävelaskelta alempana (6. aste / <em>La</em>).</li>
          <li><strong>Sekunnin niksi ylennysmerkeille:</strong> Katso etumerkinnän <em>viimeistä ylennysmerkkiä</em> ja nouse <strong>puolisävelaskel</strong> – siinä on duurisävellajin toonika! (Esim. 2 ylennysmerkkiä <code>Fis, Cis</code> → puolisävelaskel <code>Cis</code>:n yläpuolella = <strong>D-duuri</strong>.)</li>
          <li><strong>Sekunnin niksi alennusmerkeille:</strong> Etumerkinnän <em>toiseksi viimeinen alennusmerkki</em> on suoraan duurisävellajin nimi! (Esim. 3 alennusmerkkiä <code>B, Es, As</code> → toiseksi viimeinen on <strong>Es-duuri</strong>; vain <code>1♭ = F-duuri</code> opetellaan erikseen.)</li>
          <li><strong>Lue vasen, keskus ja oikea kuin karttaa:</strong> Valitsemasi lohko on aina <code>I</code> (koti). Sen vasen naapuri on aina <strong>subdominantti (IV)</strong> ja oikea naapuri aina <strong>dominantti (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Miksi siitä on niin paljon hyötyä</span>
            <span class="k-ratio-chip">Käytännön hyöty musiikissa</span>
          </div>
          <h4>Mikä muuttuu helpommaksi, kun ymmärrät kvinttiympyrän?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Valmis sointukartta säveltämiseen ja jameihin</strong> Katso yllä olevan ympyrän korostettua kolmen lohkon palaa: toonika sekä sen vasen ja oikea naapuri antavat <strong>kaikki sävellajin 6 tärkeintä omaa sointua</strong> (ulkona <code>IV – I – V</code>, sisällä <code>ii – vi – iii</code>)! Tuhannet pop-, rock-, folk- ja gospelhitit eivät käytä mitään muuta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Vaivatonta transponointia ja capon käyttöä</strong> Liian korkea laulaa? Siirrä kolmen lohkon palaa ympyrällä myötä- tai vastapäivään – suhteet pysyvät samoina (C:n <code>I–V–vi–IV</code> siirtyy suoraan muotoon <code>G–D–Em–C</code> tai <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Luontevia sävellajin vaihtoja (modulaatioita)</strong> Vierekkäisissä lohkoissa eroaa <strong>vain yksi sävel</strong> (6 seitsemästä on yhteisiä!), joten modulaatio säkeistöstä väliosaan tuntuu saumattomalta. Hyppy suoraan ympyrän yli (6 askelta / tritonus) vaihtaa lähes kaikki sävelet ja yllättää kuin elokuvassa.
          </div>
          <div class="physics-fact-item">
            <strong>4. Nopeampaa kuulemista ja lukemista</strong> Huomaa, miten jazzin ja popin tuttujen kulkujen (<code>iii – vi – ii – V – I</code>) pohjasävelet kulkevat ympyrällä <em>vastapäivään</em> lohko kerrallaan (<code>E → A → D → G → C</code>)! Korvasi alkaa ennakoida sointujen pohjasäveliä kuin kartalta eikä arvaa sokkona.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Harjoituksia</span>
            <span class="k-ratio-chip">Soita ja kuuntele</span>
          </div>
          <h4>4 tehokasta tapaa harjoitella kvinttiympyrällä</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Murra ”vain C ja G” -tottumus:</strong> Ota mikä tahansa uusi kuvio, asteikko tai sointukulku ja siirry joka päivä askel myötäpäivään (<code>C → G → D → A</code>) tai vastapäivään puhaltajille mukavien alennusmerkkisävellajien läpi (<code>F → B → Es → As</code>). 12 päivässä olet käynyt läpi koko koskettimiston tai otelaudan.</li>
          <li><strong>Kuuntele kvinttikulkuja (<code>vi–ii–V–I</code>):</strong> Kulje taaksepäin kohti kello kahtatoista: jokainen sointu toimii pienenä dominanttina, joka vetää seuraavaan lohkoon! Soita alta, niin kuulet tämän vetovoiman C-duurissa.</li>
          <li><strong>Lainaa naapurin väri (välidominantit):</strong> Soitat C-duurissa ja haluat enemmän nostetta ennen <code>G:tä (V)</code>? Siirry askel myötäpäivään ja poimi <code>Fis</code>, niin mollimuotoinen <code>ii (Dm)</code> muuttuu kirkkaaksi soinnuksi <strong>D7 (V/V)</strong>, joka osoittaa suoraan G:hen!</li>
          <li><strong>Vertaa lämmintä ja kirkasta vetoa kappaleissa:</strong> Liike ympyrällä vasemmalle (<code>I → IV → ♭VII</code>) kuulostaa maanläheiseltä, sielukkaalta ja rennolta; nousu oikealle (<code>I → V → V/V</code>) lisää jännitystä ja kirkkautta.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Kuuntele ympyrän vetovoima (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Kuuntele nousu myötäpäivään (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  pt: function renderCircleOfFifthsTheoryHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. A grande ideia</span>
        <span class="k-ratio-chip">3:2 • 12 tonalidades</span>
      </div>
      <h4>O que é o círculo das quintas, e por que um círculo?</h4>
      <p>
        Logo depois da oitava (<code>2:1</code>), a <strong>quinta justa (3:2)</strong> é o laço acústico mais forte da música. Se você sobe sempre por quintas a partir de <strong>Dó</strong> (<code>Dó → Sol → Ré → Lá → Mi → Si → Fá♯…</code>), cada passo eleva só uma nota da escala, que vira a nova sensível, e acrescenta <strong>um sustenido (♯)</strong> no sentido horário. No sentido anti-horário, por quintas descendentes (o mesmo que subir por <strong>quartas</strong>: <code>Dó → Fá → Si♭ → Mi♭ → Lá♭ → Ré♭ → Sol♭</code>), a tensão cede passo a passo, e cada movimento acrescenta <strong>um bemol (♭)</strong>.
      </p>
      <p>
        Depois de 6 passos em cada direção, os lados dos sustenidos e dos bemóis se encontram na posição de <strong>6 horas (Fá♯ / Sol♭)</strong>, onde, no temperamento igual, 6 sustenidos e 6 bemóis soam exatamente nas mesmas teclas do piano. Depois de 12 quintas, você está de volta ao Dó (<strong>enarmonia</strong>). Em vez de decorar 12 escalas isoladas, você ganha uma única bússola musical!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horário (+1 ♯) • quintas ascendentes</h5>
          <p><code>Dó → Sol → Ré → Lá → Mi → Si → Fá♯</code><br>A energia clareia passo a passo. Ordem dos sustenidos: <code>Fá♯ – Dó♯ – Sol♯ – Ré♯ – Lá♯ – Mi♯</code> (frase: <em>Fada doce sorri, recebe laranja, milho…</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido anti-horário (+1 ♭) • quartas ascendentes</h5>
          <p><code>Dó → Fá → Si♭ → Mi♭ → Lá♭ → Ré♭ → Sol♭</code><br>A cor fica mais quente e relaxada. A ordem dos bemóis é a inversa: <code>Si♭ – Mi♭ – Lá♭ – Ré♭ – Sol♭ – Dó♭</code> (<em>Siri mistura laranja, recheio, sorvete, doce…</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Como ler</span>
            <span class="k-ratio-chip">Lógica do relógio</span>
          </div>
          <h4>Como ler &amp; usar o círculo em 20 segundos</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Anel externo = tonalidades maiores, anel interno = relativas menores:</strong> cada fatia junta uma tonalidade maior com a sua <strong>relativa menor</strong>, logo abaixo (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). As duas têm <em>exatamente as mesmas 7 notas e a mesma armadura</em>; a tônica menor só fica 3 semitons abaixo (6º grau / <em>La</em>).</li>
          <li><strong>O truque de 1 segundo para sustenidos:</strong> olhe o <em>último sustenido</em> da armadura e suba <strong>um semitom</strong>: essa é a tônica maior! (Por exemplo, 2 sustenidos <code>Fá♯, Dó♯</code> → um semitom acima de <code>Dó♯</code> = <strong>Ré maior</strong>).</li>
          <li><strong>O truque de 1 segundo para bemóis:</strong> o <em>penúltimo bemol</em> da armadura já é o nome da tonalidade maior! (Por exemplo, 3 bemóis <code>Si♭, Mi♭, Lá♭</code> → o penúltimo é <strong>Mi♭ maior</strong>; só <code>1♭ = Fá maior</code> se decora à parte).</li>
          <li><strong>Leia esquerda, centro &amp; direita como um mapa:</strong> a fatia escolhida é sempre <code>I</code> (casa). A vizinha da esquerda é sempre a <strong>subdominante (IV)</strong>, e a da direita, sempre a <strong>dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Por que é um superpoder</span>
            <span class="k-ratio-chip">Ganho musical de verdade</span>
          </div>
          <h4>O que melhora quando você entende o círculo?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Mapa instantâneo de acordes para compor &amp; tocar</strong> Veja as 3 fatias destacadas no círculo acima: a tônica com as vizinhas da esquerda e da direita dá <strong>os 6 acordes diatônicos principais</strong> da tonalidade (<code>IV – I – V</code> por fora + <code>ii – vi – iii</code> por dentro)! Milhares de sucessos de pop, rock, folk e louvor usam só essa fatia compacta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transpor &amp; calcular o capotraste sem esforço</strong> Agudo demais para cantar? Deslize o bloco de 3 fatias pelo círculo, em qualquer sentido. As relações continuam iguais (<code>I–V–vi–IV</code> em Dó vira direto <code>G–D–Em–C</code> ou <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Mudanças de tonalidade naturais (modulações)</strong> Fatias vizinhas diferem em <strong>uma única nota</strong> (6 das 7 são iguais!), e por isso modulações da estrofe à ponte soam sem emendas. Saltar direto para o lado oposto do círculo (6 passos / polo do trítono) muda quase todas as notas, com o máximo choque de cinema.
          </div>
          <div class="physics-fact-item">
            <strong>4. Treino auditivo &amp; leitura mais rápidos</strong> Repare como as fundamentais das famosas progressões de quintas do jazz e do pop (<code>iii – vi – ii – V – I</code>) andam <em>no sentido anti-horário</em>, fatia por fatia (<code>Mi → Lá → Ré → Sol → Dó</code>)! O ouvido passa a prever as fundamentais geometricamente, em vez de chutar.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Dicas de prática</span>
            <span class="k-ratio-chip">Tocar &amp; ouvir</span>
          </div>
          <h4>4 jeitos eficazes de praticar com o círculo</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Saia do hábito “só Dó &amp; Sol”:</strong> leve cada lick, escala ou progressão nova um passo por dia no sentido horário (<code>Dó → Sol → Ré → Lá</code>) ou anti-horário, pelas tonalidades com bemóis, boas para sopros (<code>Fá → Si♭ → Mi♭ → Lá♭</code>). Em 12 dias, você passou pelo teclado ou braço inteiro.</li>
          <li><strong>Ouça sequências de quintas (<code>vi–ii–V–I</code>):</strong> conte para trás até as 12 horas: cada acorde age como uma pequena dominante que puxa para a próxima fatia! Toque abaixo para ouvir essa gravidade magnética em Dó maior.</li>
          <li><strong>Pegue emprestada uma cor vizinha (dominantes secundárias):</strong> você toca em Dó maior e quer mais impulso antes do <code>G (V)</code>? Dê um passo no sentido horário e pegue o <code>Fá♯</code>: o <code>ii (Dm)</code> menor vira um <strong>D7 (V/V)</strong> luminoso, que aponta direto para o G!</li>
          <li><strong>Compare atrações quentes &amp; claras nas músicas:</strong> andar para a esquerda no círculo (<code>I → IV → ♭VII</code>) soa firme, cheio de soul e relaxado; subir para a direita (<code>I → V → V/V</code>) traz empolgação e brilho.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Ouvir a gravidade do círculo (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Ouvir o impulso horário (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  ja: function renderCircleOfFifthsTheoryHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 基本の考え方</span>
        <span class="k-ratio-chip">3:2 • 12の調</span>
      </div>
      <h4>五度圏とは？ なぜ円になる？</h4>
      <p>
        オクターブ（<code>2:1</code>）の次に強い音の結びつきが、<strong>完全5度（3:2）</strong>です。<strong>C</strong>から5度ずつ上がっていくと（<code>C → G → D → A → E → B → F♯…</code>）、1歩ごとに音階の音が1つだけ上がり、それが次の調の新しい導音になります。つまり、時計回りに<strong>♯が1つずつ</strong>増えます。反対に、5度ずつ下がると（<strong>4度</strong>ずつ上がるのと同じ：<code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>）、緊張が少しずつやわらぎ、1歩ごとに<strong>♭が1つずつ</strong>増えます。
      </p>
      <p>
        どちらの向きでも6歩進むと、♯側と♭側が<strong>6時の位置（F♯ / G♭）</strong>で出会います。平均律では、♯6つと♭6つは、まったく同じ鍵盤です。12回の5度で、Cに戻ります（<strong>異名同音</strong>）。12の音階をばらばらに覚える代わりに、1つの羅針盤が手に入ります！
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>時計回り（♯が1つ増える） • 5度上へ</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>1歩ごとに明るくなります。♯の付く順番：<code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>（覚え方：<em>ファ・ド・ソ・レ・ラ・ミ・シ</em>）。</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>反時計回り（♭が1つ増える） • 4度上へ</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>温かく、落ち着いた色になります。♭の付く順番はその逆：<code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>（<em>シ・ミ・ラ・レ・ソ・ド・ファ</em>）。</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. 読み方</span>
            <span class="k-ratio-chip">時計のように</span>
          </div>
          <h4>20秒でわかる、五度圏の読み方と使い方</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>外側の輪は長調、内側の輪は平行短調：</strong>どの区切りも、長調のすぐ内側に<strong>平行短調</strong>が並びます（<code>C / Am</code>、<code>G / Em</code>、<code>D / Bm</code>…）。2つは<em>まったく同じ7つの音と調号</em>を使い、短調は半音3つ分低いところ（第6音、<em>ラ</em>）が中心になるだけです。</li>
          <li><strong>♯の調を1秒で当てるコツ：</strong>調号の<em>最後の♯</em>を見て、<strong>半音1つ</strong>上がります。それが長調の主音です！（例：♯が2つ、<code>F♯、C♯</code>なら、<code>C♯</code>の半音上で<strong>ニ長調（D）</strong>）</li>
          <li><strong>♭の調を1秒で当てるコツ：</strong>調号の<em>最後から2番目の♭</em>が、そのまま長調の主音です！（例：♭が3つ、<code>B♭、E♭、A♭</code>なら、最後から2番目で<strong>変ホ長調（E♭）</strong>。<code>♭1つ＝ヘ長調（F）</code>だけは覚えましょう）</li>
          <li><strong>左、中央、右を地図のように読む：</strong>選んだ区切りが<code>I</code>（家）です。左隣はいつも<strong>サブドミナント（IV）</strong>、右隣はいつも<strong>ドミナント（V）</strong>です！</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. なぜ強力なのか</span>
            <span class="k-ratio-chip">音楽での実際の効果</span>
          </div>
          <h4>五度圏がわかると、何が上達する？</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. 作曲やセッションのコードの地図</strong> 上の図で光っている3つの区切りを見てください。主音とその左右の隣だけで、その調の<strong>主なコード6つ全部</strong>（外側に<code>IV – I – V</code>、内側に<code>ii – vi – iii</code>）がそろいます！ ポップス、ロック、フォークの何千ものヒット曲が、この一切れだけでできています。
          </div>
          <div class="physics-fact-item">
            <strong>2. 楽な移調とカポの計算</strong> 歌うには高すぎる？ 3つの区切りのまとまりを、円に沿って時計回りか反時計回りにずらしましょう。関係はそのままです（ハ長調の<code>I–V–vi–IV</code>は、<code>G–D–Em–C</code>や<code>F–C–Dm–B♭</code>になります）。
          </div>
          <div class="physics-fact-item">
            <strong>3. 自然な転調</strong> 隣どうしの調は、<strong>音が1つしか</strong>違いません（7つのうち6つが共通！）。だからCメロへの転調が、なめらかに聞こえます。円の反対側（6歩、トライトーンの位置）へ跳ぶと、ほとんどの音が変わり、映画のような衝撃が生まれます。
          </div>
          <div class="physics-fact-item">
            <strong>4. 聴き取りと読譜が速くなる</strong> ジャズやポップスの有名な進行（<code>iii – vi – ii – V – I</code>）では、根音が円の上を1つずつ<em>反時計回り</em>に進みます（<code>E → A → D → G → C</code>）！ 耳が当てずっぽうではなく、図形としてコードの根音を先読みするようになります。
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. 練習のしかた</span>
            <span class="k-ratio-chip">弾いて、聴く</span>
          </div>
          <h4>五度圏を使った、効果の高い4つの練習</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>「CとGだけ」の癖を破る：</strong>新しいフレーズ、音階、コード進行を、1日1歩ずつ時計回り（<code>C → G → D → A</code>）か、管楽器に向いた♭の調へ反時計回り（<code>F → B♭ → E♭ → A♭</code>）に動かしましょう。12日で、鍵盤や指板を一周できます。</li>
          <li><strong>五度の連なりを聴く（<code>vi–ii–V–I</code>）：</strong>12時へ向かって戻っていきます。どのコードも小さなドミナントのように、次の区切りへ引っぱられます！ 下のボタンで、その引力をハ長調で聴いてみましょう。</li>
          <li><strong>隣の色を1つ借りる（副属和音）：</strong>ハ長調で、<code>G（V）</code>の前にもっと勢いがほしいときは？ 時計回りに1歩進んで<code>F♯</code>を借りましょう。マイナーの<code>ii（Dm）</code>が、Gをまっすぐ指す明るい<strong>D7（V/V）</strong>に変わります！</li>
          <li><strong>曲の中で、温かい引力と明るい引力を比べる：</strong>円を左へ進む（<code>I → IV → ♭VII</code>）と、落ち着いてソウルフルに、右へ進む（<code>I → V → V/V</code>）と、わくわくと明るく響きます。</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ 五度圏の引力を聴く（Am–Dm–G7–C）</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ 時計回りの高まりを聴く（C–D (V/V)–G–C）</button>
        </div>
      </div>
    </details>
  `;
},
  ko: function renderCircleOfFifthsTheoryHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 기본 생각</span>
        <span class="k-ratio-chip">3:2 • 12개의 조</span>
      </div>
      <h4>5도권이란? 왜 원이 될까요?</h4>
      <p>
        옥타브(<code>2:1</code>) 다음으로 음을 가장 세게 묶어 주는 것이 <strong>완전5도 (3:2)</strong>예요. <strong>C</strong>에서 5도씩 올라가면(<code>C → G → D → A → E → B → F♯…</code>) 한 걸음마다 음계의 음 하나만 올라가고, 그 음이 새 조의 이끎음이 돼요. 곧 시계 방향으로 <strong>♯이 하나씩</strong> 늘어요. 반대로 5도씩 내려가면(<strong>4도</strong>씩 올라가는 것과 같아요: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) 긴장이 조금씩 풀리고, 한 걸음마다 <strong>♭이 하나씩</strong> 늘어요.
      </p>
      <p>
        어느 쪽으로든 여섯 걸음 가면 ♯ 쪽과 ♭ 쪽이 <strong>6시 자리 (F♯ / G♭)</strong>에서 만나요. 평균율에서는 ♯ 6개와 ♭ 6개가 똑같은 건반이에요. 5도를 열두 번 가면 C로 돌아와요(<strong>딴이름한소리</strong>). 음계 12개를 따로따로 외우는 대신 나침반 하나가 생겨요!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>시계 방향 (♯이 하나씩 늘어요) • 5도 위로</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>한 걸음마다 밝아져요. ♯이 붙는 순서: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (외우기: <em>파·도·솔·레·라·미·시</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>시계 반대 방향 (♭이 하나씩 늘어요) • 4도 위로</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>따뜻하고 차분한 색이 돼요. ♭이 붙는 순서는 그 반대: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (<em>시·미·라·레·솔·도·파</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. 읽는 방법</span>
            <span class="k-ratio-chip">시계처럼</span>
          </div>
          <h4>20초 만에 아는 5도권 읽기와 쓰기</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>바깥쪽 원은 장조, 안쪽 원은 나란한단조:</strong> 칸마다 장조 바로 안쪽에 <strong>나란한단조</strong>가 있어요(<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). 둘은 <em>똑같은 일곱 음과 조표</em>를 쓰고, 단조는 반음 세 개 아래(제6음, <em>라</em>)가 중심일 뿐이에요.</li>
          <li><strong>♯이 있는 조를 1초 만에 맞히는 요령:</strong> 조표의 <em>마지막 ♯</em>을 보고 <strong>반음 하나</strong> 올라가요. 그것이 장조의 으뜸음이에요! (예: ♯이 2개, <code>F♯, C♯</code>이면 <code>C♯</code>의 반음 위인 <strong>라장조 (D)</strong>)</li>
          <li><strong>♭이 있는 조를 1초 만에 맞히는 요령:</strong> 조표의 <em>끝에서 두 번째 ♭</em>이 바로 장조의 으뜸음이에요! (예: ♭이 3개, <code>B♭, E♭, A♭</code>이면 끝에서 두 번째인 <strong>내림마장조 (E♭)</strong>. <code>♭ 1개 = 바장조 (F)</code>만 외워 두세요)</li>
          <li><strong>왼쪽, 가운데, 오른쪽을 지도처럼 읽기:</strong> 고른 칸이 <code>I</code>(집)예요. 왼쪽 옆은 언제나 <strong>버금딸림 (IV)</strong>, 오른쪽 옆은 언제나 <strong>딸림 (V)</strong>이에요!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. 왜 힘이 될까요?</span>
            <span class="k-ratio-chip">음악에서의 실제 효과</span>
          </div>
          <h4>5도권을 알면 무엇이 좋아질까요?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. 작곡과 잼을 위한 코드 지도</strong> 위 그림에서 빛나는 세 칸을 보세요. 으뜸음과 바로 양옆만으로 그 조의 <strong>주요 코드 6개 모두</strong>(바깥쪽 <code>IV – I – V</code>, 안쪽 <code>ii – vi – iii</code>)가 모여요! 팝, 록, 포크의 수많은 히트곡이 이 한 조각만으로 만들어졌어요.
          </div>
          <div class="physics-fact-item">
            <strong>2. 쉬운 조옮김과 카포 계산</strong> 노래하기에 너무 높은가요? 세 칸 묶음을 원을 따라 시계 방향이나 반대 방향으로 옮기세요. 관계는 그대로예요(다장조의 <code>I–V–vi–IV</code>는 <code>G–D–Em–C</code>나 <code>F–C–Dm–B♭</code>이 돼요).
          </div>
          <div class="physics-fact-item">
            <strong>3. 자연스러운 조바꿈</strong> 바로 옆의 조끼리는 <strong>음이 하나만</strong> 달라요(일곱 음 가운데 여섯이 같아요!). 그래서 브리지로 가는 조바꿈이 매끄럽게 들려요. 원의 반대쪽(여섯 걸음, 트라이톤 거리)으로 뛰면 거의 모든 음이 바뀌어 영화처럼 강렬해요.
          </div>
          <div class="physics-fact-item">
            <strong>4. 듣기와 악보 읽기가 빨라져요</strong> 재즈와 팝의 유명한 진행(<code>iii – vi – ii – V – I</code>)에서는 근음이 원 위를 한 칸씩 <em>시계 반대 방향</em>으로 걸어요(<code>E → A → D → G → C</code>)! 귀가 짐작하지 않고 코드의 근음을 그림으로 미리 내다보게 돼요.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. 연습 방법</span>
            <span class="k-ratio-chip">연주하고 듣기</span>
          </div>
          <h4>5도권으로 하는 효과 좋은 연습 4가지</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>‘C와 G만’ 하는 버릇 깨기:</strong> 새 프레이즈, 음계, 화음 진행을 하루에 한 걸음씩 시계 방향(<code>C → G → D → A</code>)으로, 또는 관악기에 어울리는 ♭ 조를 따라 반대 방향(<code>F → B♭ → E♭ → A♭</code>)으로 옮겨 보세요. 12일이면 건반이나 지판을 한 바퀴 돌아요.</li>
          <li><strong>5도의 사슬 듣기 (<code>vi–ii–V–I</code>):</strong> 12시를 향해 돌아가요. 코드마다 작은 딸림화음처럼 다음 칸으로 끌려요! 아래 버튼으로 그 끌림을 다장조로 들어 보세요.</li>
          <li><strong>옆 칸의 색 하나 빌리기 (부속딸림화음):</strong> 다장조에서 <code>G (V)</code> 앞에 힘을 더 주고 싶다면? 시계 방향으로 한 걸음 가서 <code>F♯</code>을 빌리세요. 마이너 <code>ii (Dm)</code>가 G를 똑바로 가리키는 밝은 <strong>D7 (V/V)</strong>로 바뀌어요!</li>
          <li><strong>노래에서 따뜻한 끌림과 밝은 끌림 비교하기:</strong> 원을 왼쪽으로 가면(<code>I → IV → ♭VII</code>) 느긋하고 소울풀하게, 오른쪽으로 가면(<code>I → V → V/V</code>) 설레고 밝게 들려요.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ 5도권의 끌림 듣기 (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ 시계 방향의 고조 듣기 (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
},
  hu: function renderCircleOfFifthsTheoryHTML_HU() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Az alapötlet</span>
        <span class="k-ratio-chip">Kvint 3:2 • 12 központ</span>
      </div>
      <h4>Mi a kvintkör – és miért zárul körré?</h4>
      <p>
        Az oktáv (<code>2:1</code>) után a <strong>tiszta kvint (3:2)</strong> a zene legszorosabb akusztikai rokonsága. Ha <strong>C-ről</strong> indulva lépésenként egy-egy kvinttel feljebb mész (<code>C → G → D → A → E → H → Fisz…</code>), minden lépésnél pontosan egy hang emelkedik félhanggal, hogy létrejöjjön az új vezetőhang – az óramutató járásával megegyező irányban mindig egy <strong>kereszt (♯)</strong> jön hozzá. Ha visszafelé, kvintenként lefelé haladsz (ez ugyanaz, mint kvartonként felfelé: <code>C → F → B → Esz → Asz → Desz → Gesz</code>), minden lépésnél leszállítunk egy hangot – mindig egy új <strong>bé (♭)</strong> születik.
      </p>
      <p>
        Mindkét irányban 6 lépés után a keresztes és a bés oldal <strong>6 óránál (Fisz / Gesz)</strong> találkozik, mert a 6♯ és a 6♭ az egyenletesen temperált hangolásban pontosan ugyanazokra a billentyűkre esik. 12 kvint után újra C-nél vagy (<strong>enharmonikus azonosság</strong>). Ahelyett, hogy 12 különálló skálát magolnál be, egyetlen zenei iránytűt kapsz!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Jobbra (+1 ♯) • Kvintlépés felfelé</h5>
          <p><code>C → G → D → A → E → H → Fisz</code><br>A hangzás kinyílik és kivilágosodik. Emlékeztető a dúrokhoz: <em>„Gyere, Dalolj Az Erdőben Halkan Fütyülve!”</em>. A ♯-ek sorrendje: <code>fisz – cisz – gisz – disz – aisz – eisz</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Balra (+1 ♭) • Kvartlépés felfelé</h5>
          <p><code>C → F → B → Esz → Asz → Desz → Gesz</code><br>A szín lágyabb és oldottabb lesz. Emlékeztető a dúrokhoz: <em>„Fáradt Béka Este Alszik, Délben Guggol.”</em>. A ♭-k sorrendje: <code>b – esz – asz – desz – gesz – cesz</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Kezelés és olvasás</span>
            <span class="k-ratio-chip">20 másodperc alatt olvasható</span>
          </div>
          <h4>Hogyan olvasd és használd a kvintkört a mindennapokban?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Külső gyűrű = dúr, belső gyűrű = párhuzamos moll:</strong> minden cikkely egy kívül álló dúr hangnemet párosít a belül lévő <strong>párhuzamos mollal</strong> (<code>C / a</code>, <code>G / e</code>, <code>D / h</code>…). A kettőnek <em>pontosan ugyanaz a 7 hangja és ugyanaz az előjegyzése</em> – a moll csupán 3 félhanggal mélyebben nyugszik (a dúr 6. fokán, a <em>lá</em> hangon).</li>
          <li><strong>Az 1 másodperces keresztfogás (♯):</strong> vedd az <em>utolsó keresztet</em> a kottában, és menj <strong>egy félhanggal feljebb</strong> → már meg is van a dúr alaphang (pl. 2♯: <code>fisz, cisz</code> → a <code>cisz</code> fölött van a <strong>D-dúr</strong>).</li>
          <li><strong>Az 1 másodperces béfogás (♭):</strong> az <em>utolsó előtti bé</em> közvetlenül elárulja a dúr hangnemet! (pl. 3♭: <code>b, esz, asz</code> → az utolsó előtti ♭ = <strong>Esz-dúr</strong>; csak az <code>1♭ = F-dúr</code> az, amit külön kell megjegyezni).</li>
          <li><strong>Bal, közép, jobb – olvasd úgy, mint egy térképet:</strong> a választott kiindulópontod az <code>I</code> (tonika). Bal szomszédja mindig a <strong>szubdomináns (IV)</strong>, jobb szomszédja mindig a <strong>domináns (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Mit ad neked a gyakorlatban</span>
            <span class="k-ratio-chip">A gyakorlati aha-élmény</span>
          </div>
          <h4>Miért térül meg azonnal a kvintkör megértése</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. A dal mind a 6 akkordja egy pillantásra</strong>
            Nézd meg a kerék tetején kijelölt hármas szomszédságot: a tonikád a bal és a jobb szomszédjával együtt azonnal megadja <strong>a hangnem hat legfontosabb akkordját</strong> (kívül <code>IV – I – V</code>, belül <code>ii – vi – iii</code>)! Számtalan pop-, rock-, folk- és filmzene mozog pontosan ezen a cikkelyen belül.
          </div>
          <div class="physics-fact-item">
            <strong>2. Könnyed transzponálás és kápóhasználat</strong>
            Túl magas egy dal az énekléshez? Gondolatban told arrébb az egész hármas akkordcsomagot egy vagy két mezővel – a belső viszonyok ugyanazok maradnak (a <code>C–G–Am–F</code> egy mezővel jobbra <code>G–D–Em–C</code>, két mezővel balra <code>B–F–Gm–Esz</code> lesz).
          </div>
          <div class="physics-fact-item">
            <strong>3. Természetes hangnemváltás (moduláció)</strong>
            A kör közvetlen szomszédai <strong>7 hangból 6-ban</strong> megegyeznek – ideális az észrevétlen, folyékony átmenethez a refrénbe vagy a bridge-be. A kör átellenes végére ugorva (6 lépés / tritónuszpólus) viszont a lehető legnagyobb ellentétet kapod.
          </div>
          <div class="physics-fact-item">
            <strong>4. Hallásfejlesztés és a harmóniák előrehallása</strong>
            A híres jazz- és popláncokban, mint a <code>iii – vi – ii – V – I</code> (<strong>kvinteséses szekvencia</strong>), az alaphangok mezőről mezőre vándorolnak <em>az óramutató járásával ellentétesen</em> a tonika felé (<code>E → A → D → G → C</code>)! A füled így tanulja meg az akkordmenetek geometriai nehézkedését.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Gyakorlatok és fogások</span>
            <span class="k-ratio-chip">Próbáld ki azonnal</span>
          </div>
          <h4>4 hatékony gyakorlat a kvintkörrel</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Lépj ki a „csak C és G” kényelméből:</strong> egy új dallamfordulatot, skálát vagy kadenciát minden nap vigyél egy mezővel tovább az óramutató járása szerint (<code>C → G → D → A…</code>) vagy a meleg bés hangnemeken át (<code>F → B → Esz → Asz</code>). 12 alkalom után az egész fogólap vagy az összes billentyű a tiéd.</li>
          <li><strong>A kvintesés vonzásának hallása (<code>vi – ii – V7 – I</code>):</strong> számolj az óramutatóval ellentétesen vissza 12 óráig: minden akkord egy kvinttel lefelé oldódik a következőre – a zenetörténet egyik legerősebb mintája.</li>
          <li><strong>A mellékdomináns (V/V) megértése:</strong> szeretnél C-dúrban a <code>G (V)</code> előtt egy kicsit ragyogóbban jobbra húzni? Egy kitérő a jobb oldali szomszéd mezőre behozza a <code>fiszt</code>, és a nyugodt <code>Dm (ii)</code> akkordból hajtó <code>D-dúrt / D7-et</code> csinál G felé!</li>
          <li><strong>Hangulatiránytű dalszerzéshez:</strong> a <strong>balra (♭ felé)</strong> tett lépések lágyabbak, nyugodtabbak, földelőbbek (szubdomináns / IV), a <strong>jobbra (♯ felé)</strong> tett lépések húzást, világosságot és előrehajtó erőt hoznak.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Kvintesés meghallgatása (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Jobbra lendülés meghallgatása (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
});
