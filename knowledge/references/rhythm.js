// Lauscher • Wissen – references/rhythm
"use strict";

registerRenderers("rhythm", {
  de: function() {
  return `
    <!-- 1. Puls & Taktarten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls &amp; Taktarten</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Was ein Musikstück innerlich zusammenhält</h4>
      <p>
        Fast jede Musik besitzt einen gleichmäßigen Herzschlag, den <strong>Puls (Beat)</strong>. Wie schnell dieser Puls schlägt, gibt das <strong>Tempo in BPM</strong> (<em>Beats per Minute</em>, Schläge pro Minute) an. Eine <strong>Taktart</strong> fasst diese Schläge in wiederkehrende Gruppen zusammen – meistens hörbar an der betonten <strong>Eins</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-Takt (Der Standard)</strong>
          <span>Vier Viertel pro Takt (<strong>1</strong>–2–3–4). Das Zuhause fast aller Pop-, Rock-, Hip-Hop- und Funk-Songs.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-Takt (Walzertakt)</strong>
          <span>Drei Viertel pro Takt (<strong>1</strong>–2–3). Schwungvoll-kreisend (<em>An der schönen blauen Donau</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-Takt (Wiegetakt)</strong>
          <span>Sechs Achtel in zwei schnellen Dreiergruppen (<strong>1</strong>-2-3-<strong>4</strong>-5-6): Ideal für epische Balladen (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-Takt (Ungerades Metrum)</strong>
          <span>Kombination aus 3 + 2 (oder 2 + 3), berühmt aus dem Jazzklassiker <em>Take Five</em> oder dem <em>Mission-Impossible</em>-Thema.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4-Takt</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4-Walzer</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8-Wiegetakt</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4-Takt (3+2)</button>
      </div>
    </article>

    <!-- 2. Notenwerte & Unterteilungen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Notenwerte &amp; Subdivisions</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Wie ein einzelner Herzschlag unterteilt wird</h4>
      <p>
        Während die tiefe Basstrommel exakt denselben Grundpuls hält, lassen sich Schläge dazwischen immer feiner aufteilen (<strong>Subdivision</strong>). Eine <strong>Punktierung</strong> (Punkt hinter der Note) verlängert außerdem ihren Wert um exakt die Hälfte – so entstehen typische „Lang-kurz“-Motive.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ganze &amp; Halbe Noten:</strong> Klingende Flächen, die 4 bzw. 2 Schläge lang aushalten.</li>
        <li><strong>Viertelnoten:</strong> Genau 1 Ton pro Grundschlag (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Achtelnoten:</strong> 2 gleichmäßige Töne pro Schlag (<em>1-und – 2-und</em>).</li>
        <li><strong>Triolen:</strong> 3 gleichmäßige Töne in derselben Zeit (<em>1-er-lei – 2-er-lei</em>).</li>
        <li><strong>Sechzehntelnoten:</strong> 4 schnelle Töne pro Schlag (<em>1-e-und-e</em>) – der Motor für Funk und Rap-Hi-Hats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Viertel (1x)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Achtel (2x)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolen (3x)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sechzehntel (4x)</button>
      </div>
    </article>

    <!-- 3. Das Rhythmus-Rad (interaktiv) -->
    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Das Rhythmus-Rad</span>
        <span class="k-ratio-chip">9 Figuren · 1 Schlag</span>
      </div>
      <h4>Alle Unterteilungen auf demselben Puls erleben</h4>
      <p>
        In der Mitte läuft der konstante Viertelpuls. Tippe außen eine Figur an, um sie nahtlos über demselben Puls zu hören – oder starte die <strong>Auto-Tour</strong> im Uhrzeigersinn.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <!-- 4. Backbeat, Synkope & Swing -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove &amp; Timing</span>
        <span class="k-ratio-chip">Onbeat vs. Offbeat</span>
      </div>
      <h4>Warum derselbe 4/4-Takt völlig anders grooven kann</h4>
      <p>
        Ob ein Stück steif marschiert oder sofort zum Kopfnicken einlädt, hängt davon ab, wo die Akzente sitzen:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marsch vs. Backbeat (2 &amp; 4)</h5>
          <p>Betont die Snare <strong>1 &amp; 3</strong>, entsteht ein schwerer Marsch. Sobald die Snare auf <strong>2 &amp; 4</strong> wandert (<em>Backbeat</em>), entsteht moderner Pop, Rock &amp; Soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marsch (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkope &amp; Swing / Shuffle</h5>
          <p>Eine <strong>Synkope</strong> verlagert Akzente auf das unbetonte „und“ (Offbeat). Beim <strong>Swing</strong> werden Achtel ungleichmäßig federnd gespielt (ca. 2:1 statt 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Synkopen-Groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swing-Feeling</button>
        </div>
      </div>
    </article>

    <!-- 5. Polyrhythmik & Song-Anker -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrhythmik &amp; Song-Anker</span>
        <span class="k-ratio-chip">3 gegen 2</span>
      </div>
      <h4>Zwei Zeitebenen gleichzeitig + bekannte Song-Beispiele</h4>
      <p>
        Bei der <strong>Polyrhythmik</strong> überlagern sich zwei gegensätzliche Puls-Raster gleichzeitig – am häufigsten <strong>3 gegen 2</strong> (der Holzblock zählt bis 3, während die Bassdrum im selben Taktraum 2 gleichmäßige Schläge setzt). Erinnerst du dich an Klang-Physik? Exakt dasselbe Verhältnis <code>3:2</code> klingt als Tonabstand wie eine reine Quinte!
      </p>
      <div class="k-meta-box">
        <strong>Taktarten mit bekannten Songs im Kopf behalten:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-Takt:</strong> „We Will Rock You“ (Queen) • „Billie Jean“ (Michael Jackson)</li>
          <li><strong>3/4-Takt:</strong> „Piano Man“ (Billy Joel) • klassischer Wiener Walzer</li>
          <li><strong>6/8-Takt:</strong> „Nothing Else Matters“ (Metallica) • „We Are the Champions“ (Queen)</li>
          <li><strong>5/4-Takt:</strong> „Take Five“ (Dave Brubeck) • „Mission Impossible“</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Polyrhythmus „3 gegen 2“ anhören</button>
      </div>
    </article>
  `;
},
  en: function renderRhythmReferenceHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Beat &amp; Time Signatures</span>
        <span class="k-ratio-chip">Meter</span>
      </div>
      <h4>What Holds Every Piece Together in Time</h4>
      <p>
        Almost all music breathes with a steady heartbeat called the <strong>pulse (or beat)</strong>. How fast that pulse moves is measured in <strong>BPM</strong> (<em>Beats per Minute</em>). A <strong>time signature</strong> groups those beats into repeating bars — most clearly felt on the accented <strong>downbeat (Beat 1)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 Time (Common Time)</strong>
          <span>Four quarter-note beats per bar (<strong>1</strong>–2–3–4). The backbone of almost all pop, rock, hip-hop, and funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 Time (Waltz Meter)</strong>
          <span>Three quarter-note beats per bar (<strong>1</strong>–2–3). Swirling and circular (<em>Blue Danube</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 Time (Compound Duple)</strong>
          <span>Six eighth notes grouped in two rolling triplets (<strong>1</strong>-2-3-<strong>4</strong>-5-6): signature feel for sweeping ballads (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 Time (Odd Meter)</strong>
          <span>Unsymmetrical 3 + 2 (or 2 + 3) grouping, famous from Dave Brubeck’s jazz classic <em>Take Five</em> and the <em>Mission: Impossible</em> theme.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Common</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Waltz</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Rolling</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Odd (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Note Values &amp; Subdivisions</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>How a Single Heartbeat Gets Divided</h4>
      <p>
        While the kick drum anchors the steady main pulse, players slice each beat into smaller ripples (<strong>subdivision</strong>). Adding a <strong>dot</strong> right after a note extends its length by half again — creating signature “long-short” skips.
      </p>
      <ul class="k-physics-list">
        <li><strong>Whole &amp; Half Notes:</strong> Broad sustains spanning 4 beats or 2 beats respectively.</li>
        <li><strong>Quarter Notes:</strong> Right on every main pulse (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Eighth Notes:</strong> Two equal hits per beat (<em>1-and – 2-and</em>).</li>
        <li><strong>Triplets:</strong> Three equal notes squeezed evenly into one beat (<em>1-trip-let – 2-trip-let</em>).</li>
        <li><strong>Sixteenth Notes:</strong> Four crisp hits per beat (<em>1-e-and-a</em>) — the engine behind funk grooves and trap hi-hats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Quarters (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Eighths (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triplets (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sixteenths (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. The Rhythm Wheel</span>
        <span class="k-ratio-chip">9 Patterns · 1 Beat</span>
      </div>
      <h4>Hear Every Subdivision Over the Same Steady Pulse</h4>
      <p>
        The steady quarter-note pulse sits in the center. Tap any outer pattern to switch seamlessly on the next beat – or turn on <strong>Auto-Tour</strong> clockwise.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, Backbeat &amp; Swing</span>
        <span class="k-ratio-chip">Onbeat vs. Offbeat</span>
      </div>
      <h4>Why the Same 4/4 Bar Can Groove Night and Day</h4>
      <p>
        Whether a rhythm marches stiffly or makes your head nod immediately comes down to where the accents fall:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>March vs. Backbeat (2 &amp; 4)</h5>
          <p>Accenting beats <strong>1 &amp; 3</strong> sounds like a brass march. Flip that snare snap onto <strong>2 &amp; 4</strong> (the <em>backbeat</em>) and modern pop, rock, and soul are born!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ March (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Syncopation &amp; Swing / Shuffle</h5>
          <p><strong>Syncopation</strong> shifts emphasis onto weak upbeats (“and”). In <strong>swing</strong>, eighth notes roll unevenly (roughly 2:1 triplet bounce instead of straight 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Syncopated Groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swing Feel</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrhythm &amp; Song Anchors</span>
        <span class="k-ratio-chip">3 against 2</span>
      </div>
      <h4>Two Clocks at Once + Iconic Song Cues</h4>
      <p>
        <strong>Polyrhythm</strong> layers two contrasting pulse grids simultaneously — most famously <strong>3 against 2</strong> (the woodblock divides the bar into 3 while the bass drum hits 2 even strokes across the very same span). Remember Physics &amp; Sound? That exact <code>3:2</code> ratio in pitch is a Perfect 5th!
      </p>
      <div class="k-meta-box">
        <strong>Lock Meters to Unforgettable Songs:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 Time:</strong> “We Will Rock You” (Queen) • “Billie Jean” (Michael Jackson)</li>
          <li><strong>3/4 Time:</strong> “Piano Man” (Billy Joel) • Classic Viennese Waltz</li>
          <li><strong>6/8 Time:</strong> “Nothing Else Matters” (Metallica) • “We Are the Champions” (Queen)</li>
          <li><strong>5/4 Time:</strong> “Take Five” (Dave Brubeck) • “Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Hear “3 Against 2” Polyrhythm</button>
      </div>
    </article>
  `;
},
  nl: function renderRhythmReferenceHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls &amp; maatsoorten</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Wat elk muziekstuk in de maat samenhoudt</h4>
      <p>
        Bijna alle muziek ademt op een gelijkmatige hartslag: de <strong>puls (of tel)</strong>. Hoe snel die puls gaat, wordt gemeten in <strong>BPM</strong> (<em>Beats per Minute</em>, slagen per minuut). Een <strong>maatsoort</strong> groepeert die tellen in terugkerende maten — het duidelijkst voelbaar op de geaccentueerde <strong>eerste tel</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-maat (Standaardmaat)</strong>
          <span>Vier kwartnoten per maat (<strong>1</strong>–2–3–4). De ruggengraat van bijna alle pop, rock, hiphop en funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-maat (Walsmaat)</strong>
          <span>Drie kwartnoten per maat (<strong>1</strong>–2–3). Zwierig en ronddraaiend (<em>Blue Danube</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-maat (Samengestelde tweedelige maat)</strong>
          <span>Zes achtste noten gegroepeerd in twee rollende drietallen (<strong>1</strong>-2-3-<strong>4</strong>-5-6): het kenmerkende gevoel van meeslepende ballads (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-maat (Onregelmatige maat)</strong>
          <span>Asymmetrische groepering van 3 + 2 (of 2 + 3), beroemd van Dave Brubecks jazzklassieker <em>Take Five</em> en het thema van <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Standaard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Wals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Rollend</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Onregelmatig (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Nootwaarden &amp; onderverdelingen</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Hoe een enkele hartslag wordt opgedeeld</h4>
      <p>
        Terwijl de kickdrum de vaste hoofdpuls verankert, delen muzikanten elke tel op in kleinere stapjes (<strong>onderverdeling</strong>). Een <strong>punt</strong> direct achter een noot verlengt de duur ervan met de helft — zo ontstaan de typische ‘lang-kort’-sprongetjes.
      </p>
      <ul class="k-physics-list">
        <li><strong>Hele &amp; halve noten:</strong> Lange tonen die respectievelijk 4 tellen of 2 tellen aanhouden.</li>
        <li><strong>Kwartnoten:</strong> Precies op elke hoofdpuls (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Achtste noten:</strong> Twee gelijke slagen per tel (<em>1-en – 2-en</em>).</li>
        <li><strong>Triolen:</strong> Drie gelijke noten evenredig verdeeld over één tel (<em>1-tri-ool – 2-tri-ool</em>).</li>
        <li><strong>Zestiende noten:</strong> Vier strakke slagen per tel (<em>1-e-en-a</em>) — de motor achter funkgrooves en trap-hihats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Kwarten (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Achtsten (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolen (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Zestienden (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Het ritmewiel</span>
        <span class="k-ratio-chip">9 patronen · 1 tel</span>
      </div>
      <h4>Hoor elke onderverdeling over dezelfde vaste puls</h4>
      <p>
        In het midden loopt de vaste kwartnootpuls. Tik op een willekeurig patroon aan de buitenkant om bij de volgende tel naadloos te wisselen – of zet de <strong>Auto-Tour</strong> met de klok mee aan.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Onbeat vs. offbeat</span>
      </div>
      <h4>Waarom dezelfde 4/4-maat totaal anders kan grooven</h4>
      <p>
        Of een ritme stijf marcheert of je meteen laat meeknikken, hangt af van waar de accenten vallen:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Mars vs. backbeat (2 &amp; 4)</h5>
          <p>Accentueer je tellen <strong>1 &amp; 3</strong>, dan klinkt het als een marskapel. Verplaats die snaredrumklap naar <strong>2 &amp; 4</strong> (de <em>backbeat</em>) en moderne pop, rock en soul zijn geboren!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Mars (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Syncope &amp; swing / shuffle</h5>
          <p>Een <strong>syncope</strong> verschuift de nadruk naar de onbetoonde ‘en’-tellen. Bij <strong>swing</strong> rollen achtste noten ongelijkmatig (ongeveer een verende 2:1-trioolverhouding in plaats van recht 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Gesyncopeerde groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swinggevoel</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyritmiek &amp; bekende nummers</span>
        <span class="k-ratio-chip">3 tegen 2</span>
      </div>
      <h4>Twee klokken tegelijk + herkenbare voorbeelden</h4>
      <p>
        <strong>Polyritmiek</strong> legt twee contrasterende pulspatronen tegelijk over elkaar — het bekendst is <strong>3 tegen 2</strong> (het woodblock verdeelt de maat in 3 terwijl de bassdrum precies 2 gelijke slagen over dezelfde tijdspanne geeft). Weet je nog bij Fysica &amp; geluid? Diezelfde verhouding <code>3:2</code> klinkt bij toonhoogte als een reine kwint!
      </p>
      <div class="k-meta-box">
        <strong>Onthoud maatsoorten met onvergetelijke nummers:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-maat:</strong> “We Will Rock You” (Queen) • “Billie Jean” (Michael Jackson)</li>
          <li><strong>3/4-maat:</strong> “Piano Man” (Billy Joel) • Klassieke Weense wals</li>
          <li><strong>6/8-maat:</strong> “Nothing Else Matters” (Metallica) • “We Are the Champions” (Queen)</li>
          <li><strong>5/4-maat:</strong> “Take Five” (Dave Brubeck) • “Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Hoor “3 tegen 2”-polyritmiek</button>
      </div>
    </article>
  `;
},
  da: function renderRhythmReferenceHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls &amp; taktarter</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Hvad der holder ethvert musikstykke sammen i takt</h4>
      <p>
        Næsten all musik trækker vejret på en jævn hjerterytme: <strong>pulsen (eller slaget)</strong>. Hvor hurtigt pulsen går, måles i <strong>BPM</strong> (<em>Beats per Minute</em>, slag per minut). En <strong>taktart</strong> samler slagene i faste, gentagne takter – tydeligst mærkbart på det betonede <strong>første slaget</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-takt (Standardtakt)</strong>
          <span>Fire fjerdedele per takt (<strong>1</strong>–2–3–4). Rygraden i næsten all pop, rock, hiphop og funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-takt (Valsetakt)</strong>
          <span>Tre fjerdedele per takt (<strong>1</strong>–2–3). Svingende og cirkulerende (<em>An der schönen blauen Donau</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-takt (Sammensat todelt takt)</strong>
          <span>Seks ottendedele delt i to rullende treergrupper (<strong>1</strong>-2-3-<strong>4</strong>-5-6): det typiske vuggende draget i store ballader (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-takt (Skæv taktart)</strong>
          <span>Asymmetrisk gruppering på 3 + 2 (eller 2 + 3), berømt fra Dave Brubecks jazzklassiker <em>Take Five</em> og temaet fra <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Standard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Vuggende</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Skæv (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Nodeværdier &amp; underdelinger</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Hvordan ét enkelt pulsslag deles op</h4>
      <p>
        Mens stortrommen holder hovedpulsen stabilt, deler musikere hvert slag ind i mindre trin (<strong>underdeling</strong>). En <strong>prik</strong> lige bag en node forlænger værdien med halvparten – sådan opstår de typiske »lang–kort«-springene.
      </p>
      <ul class="k-physics-list">
        <li><strong>Hel- &amp; halvnoder:</strong> Lange toner som varer henholdsvis 4 slag eller 2 slag.</li>
        <li><strong>Fjerdedelsnoder:</strong> Præcis på hvert hovedslag (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Ottendedelsnoder:</strong> To lige toner pr. slag (<em>1-og – 2-og</em>).</li>
        <li><strong>Trioler:</strong> Tre lige noder jævnt fordelt over ét slag (<em>1-tri-ol – 2-tri-ol</em>).</li>
        <li><strong>Sekstendedelsnoder:</strong> Fire tætte toner pr. slag (<em>1-e-og-a</em>) – motoren i funkgrooves og trap-hihats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Fjerdedele (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Ottendedele (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Trioler (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sekstendedele (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Rytmehjulet</span>
        <span class="k-ratio-chip">9 mønstre · 1 slag</span>
      </div>
      <h4>Hør hver underdeling over den samme stabile puls</h4>
      <p>
        I midten går den faste fjerdedelspuls. Tryk på et hvilket som helst mønster yderst for at bytte sømløst på næste slag – eller slå på <strong>Auto-tur</strong> med klokken.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">På slaget vs. efterslag</span>
      </div>
      <h4>Hvorfor den samme 4/4-takten kan groove helt forskelligt</h4>
      <p>
        Om en rytme marcherer stift eller får dig til at nikke med det samme, afhænger af hvor betoningerne falder:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>March vs. backbeat (2 &amp; 4)</h5>
          <p>Betoner du slag <strong>1 &amp; 3</strong>, lyder det som et marchorkester. Flyt lilletrommeslaget til <strong>2 &amp; 4</strong> (<em>backbeat</em>), og moderne pop, rock og soul er født!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ March (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkope &amp; swing / shuffle</h5>
          <p>En <strong>synkope</strong> kan opstå, når du betoner et svagt slag eller binder en tone hen over et stærkere slag. I <strong>swing</strong> er den første af to ottendedele typisk længere end den anden. Forholdet varierer med tempo og spillestil.</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Synkoperet groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swingfølelse</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrytmik &amp; kendte lyder</span>
        <span class="k-ratio-chip">3 mod 2</span>
      </div>
      <h4>To klokker samtidig + genkendelige eksempler</h4>
      <p>
        <strong>Polyrytmik</strong> lægger to kontrasterende pulsmønstre oven på hinanden samtidig – mest kendt er <strong>3 mod 2</strong> (woodblock deler takten i 3 mens stortrommen giver præcis 2 lige slag over samme tidsspænd). Husker du fra Fysik &amp; klang? Det samme forhold <code>3:2</code> klinger som en ren kvint i tonehøjde!
      </p>
      <div class="k-meta-box">
        <strong>Husk taktarter med uforglemmelige lyder:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-takt:</strong> »We Will Rock You« (Queen) • »Billie Jean« (Michael Jackson)</li>
          <li><strong>3/4-takt:</strong> »Piano Man« (Billy Joel) • Klassisk wienervals</li>
          <li><strong>6/8-takt:</strong> »Nothing Else Matters« (Metallica) • »We Are the Champions« (Queen)</li>
          <li><strong>5/4-takt:</strong> »Take Five« (Dave Brubeck) • »Mission: Impossible«</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Hør »3 mod 2«-polyrytmik</button>
      </div>
    </article>
  `;
},
  no: function renderRhythmReferenceHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls &amp; taktarter</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Hva som holder ethvert musikkstykke sammen i takt</h4>
      <p>
        Nesten all musikk puster på en jevn hjerterytme: <strong>pulsen (eller slaget)</strong>. Hvor raskt pulsen går, måles i <strong>BPM</strong> (<em>Beats per Minute</em>, slag per minutt). En <strong>taktart</strong> samler slagene i faste, gjentatte takter – tydeligst merkbart på det betonte <strong>første slaget</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-takt (Standardtakt)</strong>
          <span>Fire fjerdedeler per takt (<strong>1</strong>–2–3–4). Ryggraden i nesten all pop, rock, hiphop og funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-takt (Valsetakt)</strong>
          <span>Tre fjerdedeler per takt (<strong>1</strong>–2–3). Svingende og sirkulerende (<em>An der schönen blauen Donau</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-takt (Sammensatt todelt takt)</strong>
          <span>Seks åttendedeler delt i to rullende treergrupper (<strong>1</strong>-2-3-<strong>4</strong>-5-6): det typiske vuggende draget i store ballader (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-takt (Skjev taktart)</strong>
          <span>Asymmetrisk gruppering på 3 + 2 (eller 2 + 3), berømt fra Dave Brubecks jazzklassiker <em>Take Five</em> og temaet fra <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Standard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Vuggende</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Skjev (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Noteverdier &amp; underdelinger</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Hvordan ett enkelt pulsslag deles opp</h4>
      <p>
        Mens basstrommen holder hovedpulsen stødig, deler musikere hvert slag inn i mindre steg (<strong>underdeling</strong>). En <strong>prikk</strong> rett bak en note forlenger verdien med halvparten – slik oppstår de typiske «lang–kort»-sprangene.
      </p>
      <ul class="k-physics-list">
        <li><strong>Hel- &amp; halvnoter:</strong> Lange toner som varer henholdsvis 4 slag eller 2 slag.</li>
        <li><strong>Fjerdedelsnoter:</strong> Nøyaktig på hvert hovedslag (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Åttendedelsnoter:</strong> To like toner per slag (<em>1-og – 2-og</em>).</li>
        <li><strong>Trioler:</strong> Tre like noter jevnt fordelt over ett slag (<em>1-tri-ol – 2-tri-ol</em>).</li>
        <li><strong>Sekstendedelsnoter:</strong> Fire tette toner per slag (<em>1-e-og-a</em>) – motoren i funkgroover og trap-hihats.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Fjerdedeler (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Åttendedeler (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Trioler (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sekstendedeler (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Rytmehjulet</span>
        <span class="k-ratio-chip">9 mønstre · 1 slag</span>
      </div>
      <h4>Hør hver underdeling over den samme stødige pulsen</h4>
      <p>
        I midten går den faste fjerdedelspulsen. Trykk på et hvilket som helst mønster ytterst for å bytte sømløst på neste slag – eller slå på <strong>Auto-tur</strong> med klokken.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">På slaget vs. etterslag</span>
      </div>
      <h4>Hvorfor den samme 4/4-takten kan groove helt ulikt</h4>
      <p>
        Om en rytme marsjerer stivt eller får deg til å nikke med én gang, avhenger av hvor betoningene faller:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marsj vs. backbeat (2 &amp; 4)</h5>
          <p>Betoner du slag <strong>1 &amp; 3</strong>, låter det som et marsjkorps. Flytt skarptrommeslaget til <strong>2 &amp; 4</strong> (<em>backbeat</em>), og moderne pop, rock og soul er født!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marsj (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkope &amp; swing / shuffle</h5>
          <p>En <strong>synkope</strong> flytter trykket til de ubetonte «og»-slagene. I <strong>swing</strong> ruller åttendedelene ujevnt (omtrent i et spenstig 2:1-triolforhold i stedet for rett 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Synkopert groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swingfølelse</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrytmikk &amp; kjente låter</span>
        <span class="k-ratio-chip">3 mot 2</span>
      </div>
      <h4>To klokker samtidig + gjenkjennelige eksempler</h4>
      <p>
        <strong>Polyrytmikk</strong> legger to kontrasterende pulsmønstre oppå hverandre samtidig – mest kjent er <strong>3 mot 2</strong> (woodblock deler takten i 3 mens basstrommen gir nøyaktig 2 like slag over samme tidsspenn). Husker du fra Fysikk &amp; klang? Det samme forholdet <code>3:2</code> klinger som en ren kvint i tonehøyde!
      </p>
      <div class="k-meta-box">
        <strong>Husk taktarter med uforglemmelige låter:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-takt:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4-takt:</strong> «Piano Man» (Billy Joel) • Klassisk wienervals</li>
          <li><strong>6/8-takt:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4-takt:</strong> «Take Five» (Dave Brubeck) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Hør «3 mot 2»-polyrytmikk</button>
      </div>
    </article>
  `;
},
  fr: function renderRhythmReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulsation &amp; Mesures</span>
        <span class="k-ratio-chip">Chiffrage de mesure</span>
      </div>
      <h4>Ce qui structure chaque morceau dans le temps</h4>
      <p>
        Presque toute musique respire grâce à un battement régulier appelé la <strong>pulsation (ou temps)</strong>. Sa vitesse se mesure en <strong>BPM</strong> (<em>Battements par Minute</em>). La <strong>mesure</strong> regroupe ces temps en cycles réguliers — particulièrement sensibles sur le <strong>premier temps (temps fort)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Mesure à 4/4 (Quatre temps)</strong>
          <span>Quatre noires par mesure (<strong>1</strong>–2–3–4). Le pilier de presque toute la pop, du rock, du hip-hop et du funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mesure à 3/4 (Valse)</strong>
          <span>Trois noires par mesure (<strong>1</strong>–2–3). Balancement tournoyant (<em>Le Beau Danube bleu</em>, <em>La Valse à mille temps</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mesure à 6/8 (Binaire composé)</strong>
          <span>Six croches groupées en deux grands temps ternaires (<strong>1</strong>-2-3-<strong>4</strong>-5-6) : l’élan roulant des ballades (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mesure à 5/4 (Mesure asymétrique)</strong>
          <span>Regroupement asymétrique 3 + 2 (ou 2 + 3), célèbre grâce à <em>Take Five</em> de Dave Brubeck ou au thème de <em>Mission : Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Standard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Valse</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Ternaire</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Asymétrique (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Valeurs &amp; Subdivisions</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Comment se divise chaque battement</h4>
      <p>
        Pendant que la grosse caisse ancre la pulsation principale, les musiciens découpent chaque temps en éclats plus fins (<strong>subdivisions</strong>). Ajouter un <strong>point</strong> après une note prolonge sa durée de la moitié — créant ce saut caractéristique « long-court ».
      </p>
      <ul class="k-physics-list">
        <li><strong>Rondes &amp; Blanches :</strong> Tenues larges couvrant respectivement 4 temps ou 2 temps.</li>
        <li><strong>Noires :</strong> Un coup exactement sur chaque temps principal (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Croches :</strong> Deux frappes égales par temps (<em>1-et – 2-et</em>).</li>
        <li><strong>Triolets :</strong> Trois notes régulières logées dans un seul temps (<em>1-tri-o-let</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Doubles croches :</strong> Quatre frappes nerveuses par temps (<em>1-e-et-a</em>) — le moteur des grooves funk et des charleys trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Noires (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Croches (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolets (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Doubles croches (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. La Roue des Rythmes</span>
        <span class="k-ratio-chip">9 figures · 1 temps</span>
      </div>
      <h4>Entendre chaque subdivision sur la même pulsation</h4>
      <p>
        La noire au centre bat une pulsation constante. Touche une figure autour pour basculer sans coupure sur le temps suivant – ou active le <strong>Tour auto</strong> dans le sens horaire.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, Backbeat &amp; Swing</span>
        <span class="k-ratio-chip">Temps vs Contretemps</span>
      </div>
      <h4>Pourquoi une même mesure à 4/4 change totalement d’âme</h4>
      <p>
        Qu’un rythme marche au pas ou fasse irrésistiblement hocher la tête tient tout entier à l’endroit où tombent les accents :
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marche vs Backbeat (2 &amp; 4)</h5>
          <p>Accentuer les temps <strong>1 &amp; 3</strong> sonne comme une fanfare. Bascule le claquement de caisse claire sur <strong>2 &amp; 4</strong> (le <em>backbeat</em>) et la pop, le rock et la soul naissent aussitôt !</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marche (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Syncope &amp; Swing / Shuffle</h5>
          <p>La <strong>syncope</strong> déplace l’accent sur les contretemps faibles (« et »). Dans le <strong>swing</strong>, les croches rebondissent de manière inégale (environ 2:1 en triolet au lieu d’un 1:1 binaire droit).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove syncopé</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Ressenti Swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrythmie &amp; Repères célèbres</span>
        <span class="k-ratio-chip">3 pour 2</span>
      </div>
      <h4>Deux horloges simultanées + Morceaux repères inoubliables</h4>
      <p>
        La <strong>polyrythmie</strong> superpose deux grilles de pulsation contrastées en même temps — la plus célèbre étant le <strong>3 pour 2</strong> (le woodblock divise la mesure en 3 pendant que la grosse caisse frappe 2 temps réguliers dans le même intervalle). Souviens-toi de Physique &amp; Son : en hauteur, ce même rapport <code>3:2</code> donne la Quinte juste !
      </p>
      <div class="k-meta-box">
        <strong>Associer les mesures à des tubes inoubliables :</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 :</strong> « We Will Rock You » (Queen) • « Billie Jean » (Michael Jackson)</li>
          <li><strong>3/4 :</strong> « Piano Man » (Billy Joel) • Valse viennoise classique</li>
          <li><strong>6/8 :</strong> « Nothing Else Matters » (Metallica) • « We Are the Champions » (Queen)</li>
          <li><strong>5/4 :</strong> « Take Five » (Dave Brubeck) • « Mission : Impossible »</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Écouter la polyrythmie « 3 pour 2 »</button>
      </div>
    </article>
  `;
},
  es: function renderRhythmReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulso &amp; compases</span>
        <span class="k-ratio-chip">Cifrado de compás</span>
      </div>
      <h4>Lo que estructura cada pieza en el tiempo</h4>
      <p>
        Casi toda la música respira gracias a un latido regular llamado <strong>pulso (o tiempo)</strong>. Su velocidad se mide en <strong>BPM</strong> (<em>pulsaciones por minuto</em>). El <strong>compás</strong> agrupa esos tiempos en ciclos regulares, especialmente perceptibles en el <strong>primer tiempo (tiempo fuerte)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Compás de 4/4 (cuatro tiempos)</strong>
          <span>Cuatro negras por compás (<strong>1</strong>–2–3–4). El pilar de casi todo el pop, el rock, el hip-hop y el funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compás de 3/4 (vals)</strong>
          <span>Tres negras por compás (<strong>1</strong>–2–3). Un balanceo giratorio (<em>El Danubio azul</em>, <em>Cumpleaños feliz</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compás de 6/8 (binario compuesto)</strong>
          <span>Seis corcheas agrupadas en dos grandes tiempos ternarios (<strong>1</strong>-2-3-<strong>4</strong>-5-6): el impulso ondulante de las baladas (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compás de 5/4 (compás asimétrico)</strong>
          <span>Agrupación asimétrica 3 + 2 (o 2 + 3), famosa gracias a <em>Take Five</em> de Dave Brubeck o al tema de <em>Misión: Imposible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 estándar</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 ternario</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 asimétrico (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Figuras &amp; subdivisiones</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Cómo se divide cada pulsación</h4>
      <p>
        Mientras el bombo ancla el pulso principal, los músicos dividen cada tiempo en fragmentos más finos (<strong>subdivisiones</strong>). Añadir un <strong>puntillo</strong> tras una nota prolonga su duración la mitad, creando ese salto característico «larga-corta».
      </p>
      <ul class="k-physics-list">
        <li><strong>Redondas &amp; blancas:</strong> Notas largas que cubren 4 tiempos o 2 tiempos, respectivamente.</li>
        <li><strong>Negras:</strong> Un golpe exactamente en cada tiempo principal (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Corcheas:</strong> Dos golpes iguales por tiempo (<em>1-y – 2-y</em>).</li>
        <li><strong>Tresillos:</strong> Tres notas regulares dentro de un solo tiempo (<em>1-tre-si-llo</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Semicorcheas:</strong> Cuatro golpes nerviosos por tiempo (<em>1-i-y-a</em>): el motor de los grooves de funk y de los charles del trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Negras (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Corcheas (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Tresillos (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Semicorcheas (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. La Rueda Rítmica</span>
        <span class="k-ratio-chip">9 figuras · 1 pulso</span>
      </div>
      <h4>Escuchar cada subdivisión sobre el mismo pulso</h4>
      <p>
        La negra del centro mantiene un pulso constante. Toca cualquier figura exterior para cambiar sin cortes en el siguiente pulso – o activa el <strong>Recorrido auto</strong> en sentido horario.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Tiempo vs. contratiempo</span>
      </div>
      <h4>Por qué un mismo compás de 4/4 cambia totalmente de alma</h4>
      <p>
        Que un ritmo marche al paso o haga mover la cabeza sin remedio depende por completo de dónde caen los acentos:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marcha vs. backbeat (2 &amp; 4)</h5>
          <p>Acentuar los tiempos <strong>1 &amp; 3</strong> suena a banda de música. Pasa el golpe de caja a <strong>2 &amp; 4</strong> (el <em>backbeat</em>) ¡y al instante nacen el pop, el rock y el soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marcha (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Síncopa &amp; swing / shuffle</h5>
          <p>La <strong>síncopa</strong> desplaza el acento a los contratiempos débiles («y»). En el <strong>swing</strong>, las corcheas rebotan de forma desigual (aproximadamente 2:1 en tresillo en lugar de un 1:1 binario recto).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove sincopado</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Sensación de swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polirritmia &amp; referencias famosas</span>
        <span class="k-ratio-chip">3 contra 2</span>
      </div>
      <h4>Dos relojes simultáneos + canciones de referencia inolvidables</h4>
      <p>
        La <strong>polirritmia</strong> superpone a la vez dos rejillas de pulso contrastadas; la más famosa es el <strong>3 contra 2</strong> (el woodblock divide el compás en 3 mientras el bombo da 2 golpes regulares en el mismo intervalo). Recuerda Física &amp; sonido: en altura, esa misma proporción <code>3:2</code> da la quinta justa.
      </p>
      <div class="k-meta-box">
        <strong>Asociar los compases a éxitos inolvidables:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4:</strong> «Piano Man» (Billy Joel) • vals vienés clásico</li>
          <li><strong>6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4:</strong> «Take Five» (Dave Brubeck) • «Misión: Imposible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Escuchar la polirritmia «3 contra 2»</button>
      </div>
    </article>
  `;
},
  it: function renderRhythmReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulsazione &amp; metri</span>
        <span class="k-ratio-chip">Indicazione di tempo</span>
      </div>
      <h4>Ciò che struttura ogni brano nel tempo</h4>
      <p>
        Quasi tutta la musica respira grazie a un battito regolare chiamato <strong>pulsazione (o battito)</strong>. La sua velocità si misura in <strong>BPM</strong> (<em>battiti al minuto</em>). La <strong>battuta</strong> raggruppa queste pulsazioni in cicli regolari, particolarmente percepibili sul <strong>primo movimento (tempo forte / battere)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Tempo di 4/4 (quattro quarti)</strong>
          <span>Quattro semiminime per battuta (<strong>1</strong>–2–3–4). Il pilastro di quasi tutto il pop, il rock, l’hip-hop e il funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tempo di 3/4 (valzer)</strong>
          <span>Tre semiminime per battuta (<strong>1</strong>–2–3). Un dondolio circolare (<em>Il bel Danubio blu</em>, <em>Tanti auguri a te</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tempo di 6/8 (binario composto)</strong>
          <span>Sei crome raggruppate in due grandi movimenti ternari (<strong>1</strong>-2-3-<strong>4</strong>-5-6): la spinta ondeggiante delle ballate (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tempo di 5/4 (tempo irregolare)</strong>
          <span>Raggruppamento asimmetrico 3 + 2 (o 2 + 3), reso celebre da <em>Take Five</em> di Dave Brubeck o dal tema di <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 standard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 valzer</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 ternario</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 asimmetrico (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Figure &amp; suddivisioni</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Come si divide ogni pulsazione</h4>
      <p>
        Mentre la grancassa ancora la pulsazione principale, i musicisti dividono ogni movimento in frazioni più sottili (<strong>suddivisioni</strong>). Aggiungere un <strong>punto di valore</strong> dopo una nota ne prolunga la durata della metà, creando quel tipico slancio «lunga-breve».
      </p>
      <ul class="k-physics-list">
        <li><strong>Semibrevi &amp; minime:</strong> Note lunghe che coprono rispettivamente 4 movimenti o 2 movimenti.</li>
        <li><strong>Semiminime:</strong> Un colpo esattamente su ogni movimento principale (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Crome:</strong> Due colpi uguali per movimento (<em>1-e – 2-e</em>).</li>
        <li><strong>Terzine:</strong> Tre note regolari dentro un solo movimento (<em>ter-zi-na</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Semicrome:</strong> Quattro colpi serrati per movimento (<em>1-ta-te-ta</em>): il motore dei groove funk e degli hi-hat trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Semiminime (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Crome (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Terzine (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Semicrome (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. La Ruota del Ritmo</span>
        <span class="k-ratio-chip">9 figure · 1 battito</span>
      </div>
      <h4>Ascoltare ogni suddivisione sullo stesso impulso</h4>
      <p>
        La semiminima al centro mantiene una pulsazione costante. Tocca una figura esterna per passare senza interruzioni sul battito successivo – oppure avvia il <strong>Tour automatico</strong> in senso orario.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Battere vs. levare</span>
      </div>
      <h4>Perché lo stesso tempo di 4/4 cambia completamente anima</h4>
      <p>
        Che un ritmo faccia marciare a passo di parata o muovere la testa senza accorgersene dipende interamente da dove cadono gli accenti:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marcia vs. backbeat (2 &amp; 4)</h5>
          <p>Accentuare i movimenti <strong>1 &amp; 3</strong> suona come una banda di paese. Sposta il colpo di rullante su <strong>2 &amp; 4</strong> (il <em>backbeat</em>) e all’istante nascono il pop, il rock e il soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marcia (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sincope &amp; swing / shuffle</h5>
          <p>La <strong>sincope</strong> sposta l’accento sui tempi deboli in levare («e»). Nello <strong>swing</strong>, le crome rimbalzano in modo disuguale (circa 2:1 in terzina invece di un 1:1 binario dritto).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove sincopato</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Feeling swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Poliritmia &amp; brani di riferimento</span>
        <span class="k-ratio-chip">3 contro 2</span>
      </div>
      <h4>Due orologi simultanei + brani di riferimento indimenticabili</h4>
      <p>
        La <strong>poliritmia</strong> sovrappone allo stesso tempo due griglie ritmiche contrastanti; la più celebre è il <strong>3 contro 2</strong> (il woodblock divide la battuta in 3 mentre la grancassa scandisce 2 colpi regolari nello stesso intervallo). Ricorda Fisica &amp; suono: in altezza, questo stesso rapporto <code>3:2</code> genera la quinta giusta.
      </p>
      <div class="k-meta-box">
        <strong>Associare i metri a brani indimenticabili:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4:</strong> «Piano Man» (Billy Joel) • valzer viennese classico</li>
          <li><strong>6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4:</strong> «Take Five» (Dave Brubeck) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Ascolta la poliritmia «3 contro 2»</button>
      </div>
    </article>
  `;
},
  pl: function renderRhythmReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls i metrum</span>
        <span class="k-ratio-chip">Takt</span>
      </div>
      <h4>Co spaja każdy utwór w czasie</h4>
      <p>
        Prawie cała muzyka oddycha równym biciem serca zwanym <strong>pulsem (miarą)</strong>. Jego prędkość mierzymy w <strong>BPM</strong> (<em>uderzeń na minutę</em>). <strong>Metrum</strong> porządkuje miary w powtarzające się takty — najwyraźniej czuć pierwszą, akcentowaną <strong>miarę („raz”)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 (Cztery ćwierćnuty)</strong>
          <span>Cztery miary ćwierćnutowe w takcie (<strong>1</strong>–2–3–4). Kręgosłup niemal całego popu, rocka, hip-hopu i funku.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 (Walc)</strong>
          <span>Trzy miary ćwierćnutowe w takcie (<strong>1</strong>–2–3). Wirujący ruch walca (<em>Nad pięknym modrym Dunajem</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 (Złożone dwudzielne)</strong>
          <span>Sześć ósemek zgrupowanych w dwa kołyszące impulsy triolowe (<strong>1</strong>-2-3-<strong>4</strong>-5-6): typowe dla wielkich ballad (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 (Nieregularne / asymetryczne)</strong>
          <span>Podział 3 + 2 (lub 2 + 3), słynne dzięki jazzowemu klasykowi Dave’a Brubecka <em>Take Five</em> oraz motywowi <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Klasyczne</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Walc</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Kołyszące</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Asymetryczne (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Wartości rytmiczne i podziały</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Jak dzielimy jedno uderzenie pulsu</h4>
      <p>
        Gdy stopa utrzymuje równy puls, muzycy dzielą każdą miarę na drobniejsze cząstki (<strong>podziały / subdiwizje</strong>). <strong>Kropka</strong> przy nucie przedłuża ją dokładnie o połowę jej wartości — tworząc sprężyste skoki „długa–krótka”.
      </p>
      <ul class="k-physics-list">
        <li><strong>Cała nuta i półnuta:</strong> Długie brzmienie przez 4 lub 2 miary taktu.</li>
        <li><strong>Ćwierćnuty:</strong> Dokładnie w każde uderzenie pulsu (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Ósemki:</strong> Dwa równe uderzenia na miarę (<em>raz-i – dwa-i</em>).</li>
        <li><strong>Triole:</strong> Trzy równe dźwięki w czasie jednej miary (<em>raz-ta-ta – dwa-ta-ta</em>).</li>
        <li><strong>Szesnastki:</strong> Cztery ostre uderzenia na miarę (<em>1-e-i-a</em>) — napęd funkowego groovu i hi-hatów trapowych.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Ćwierćnuty (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Ósemki (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triole (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Szesnastki (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Koło Rytmiczne</span>
        <span class="k-ratio-chip">9 figur · 1 miara</span>
      </div>
      <h4>Usłysz wszystkie podziały na tym samym pulsie</h4>
      <p>
        Ćwierćnuta w środku trzyma stały puls. Dotknij dowolnej figury na zewnątrz, aby płynnie przejść w kolejnym uderzeniu – lub włącz <strong>Auto-przegląd</strong> zgodnie z ruchem wskazówek zegara.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat i swing</span>
        <span class="k-ratio-chip">Onbeat vs. offbeat</span>
      </div>
      <h4>Dlaczego ten sam takt 4/4 może bujać zupełnie inaczej</h4>
      <p>
        To, czy rytm maszeruje sztywno czy kołysze ciałem, zależy niemal wyłącznie od tego, na które miejsca w takcie padają akcenty:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marsz kontra Backbeat (2 i 4)</h5>
          <p>Akcent na <strong>1 i 3</strong> brzmi jak orkiestra marszowa. Przełóż trzask werbla na <strong>2 i 4</strong> (<em>backbeat</em>) — i rodzi się pop, rock oraz soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marsz (1 i 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 i 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkopa i Swing / Shuffle</h5>
          <p><strong>Synkopa</strong> przenosi ciężar na słabe „i” między miarami. W <strong>swingu</strong> ósemki kołyszą się nierówno (ok. 2:1 o triolowym odbiciu zamiast sztywnego 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove synkopowany</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Odczucie swingu</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polirytmia i piosenki-klucze</span>
        <span class="k-ratio-chip">3 przeciw 2</span>
      </div>
      <h4>Dwa zegary naraz + niezapomniane utwory</h4>
      <p>
        <strong>Polirytmia</strong> nakłada na siebie dwie różne siatki podziału w tym samym czasie — najsłynniejsza para to <strong>3 przeciw 2</strong> (woodblock dzieli takt na 3, gdy stopa bije 2 równe kroki w tym samym oknie). Pamiętasz Fizykę i dźwięk? To dokładnie proporcja <code>3:2</code> kwinty czystej!
      </p>
      <div class="k-meta-box">
        <strong>Skojarz metra ze znanymi nagraniami:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Metrum 4/4:</strong> „We Will Rock You” (Queen) • „Billie Jean” (Michael Jackson)</li>
          <li><strong>Metrum 3/4:</strong> „Piano Man” (Billy Joel) • klasyczny walc wiedeński</li>
          <li><strong>Metrum 6/8:</strong> „Nothing Else Matters” (Metallica) • „We Are the Champions” (Queen)</li>
          <li><strong>Metrum 5/4:</strong> „Take Five” (Dave Brubeck) • „Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Posłuchaj polirytmii „3 na 2”</button>
      </div>
    </article>
  `;
},
  cs: function renderRhythmReferenceHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls a druhy taktu</span> <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Co drží skladbu uvnitř pohromadě</h4>
      <p>
        Skoro každá hudba má rovnoměrný tep, <strong>puls (beat)</strong>. Jak rychle bije, udává <strong>tempo v BPM</strong> (<em>beats per minute</em>, počet dob za minutu). <strong>Druh taktu</strong> spojuje tyto doby do opakujících se skupin – většinou je poznáš podle přízvučné <strong>jedničky</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 takt (standard)</strong> <span>Čtyři čtvrťové doby v taktu (<strong>1</strong>–2–3–4). Domov skoro všech popových, rockových, hip-hopových a funkových písní.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 takt (valčíkový)</strong> <span>Tři čtvrťové doby v taktu (<strong>1</strong>–2–3). Rozmáchle krouživý (<em>Na krásném modrém Dunaji</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 takt (houpavý)</strong> <span>Šest osmin ve dvou rychlých skupinách po třech (<strong>1</strong>-2-3-<strong>4</strong>-5-6): ideální pro epické balady (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 takt (liché metrum)</strong> <span>Kombinace 3 + 2 (nebo 2 + 3), známá z jazzové klasiky <em>Take Five</em> nebo z tématu <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 takt</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 valčík</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 houpavý takt</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 takt (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Délky not a dělení dob</span> <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Jak se dělí jediný tep</h4>
      <p>
        Zatímco hluboký basový buben drží stále tentýž základní puls, dají se doby mezi údery dělit čím dál jemněji (<strong>subdivision</strong>). <strong>Tečka</strong> za notou navíc prodlouží její hodnotu přesně o polovinu – tak vznikají typické motivy „dlouhá–krátká“.
      </p>
      <ul class="k-physics-list">
        <li><strong>Celé a půlové noty:</strong> Znějící plochy, které vydrží 4, respektive 2 doby.</li>
        <li><strong>Čtvrťové noty:</strong> Přesně 1 tón na každou dobu (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Osminové noty:</strong> 2 rovnoměrné údery na jednu dobu (<em>1 a – 2 a</em>).</li>
        <li><strong>Trioly:</strong> 3 rovnoměrné údery za stejný čas (<em>tri-o-la – tri-o-la</em>).</li>
        <li><strong>Šestnáctinové noty:</strong> 4 rychlé údery na jednu dobu (<em>1 e &amp; a</em>) – motor funku a rapových hi-hatů.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Čtvrťové (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Osminové (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Trioly (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Šestnáctinové (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Rytmické kolo</span> <span class="k-ratio-chip">9 figur · 1 doba</span>
      </div>
      <h4>Zažij všechna dělení na stejném pulsu</h4>
      <p>
        Uprostřed běží stálý čtvrťový puls. Klepni venku na figuru a uslyšíš ji plynule nad týmž pulsem – nebo spusť <strong>automatickou prohlídku</strong> ve směru hodinových ručiček.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove a timing</span> <span class="k-ratio-chip">Onbeat vs. offbeat</span>
      </div>
      <h4>Proč může tentýž 4/4 takt mít úplně jiný groove</h4>
      <p>
        Jestli skladba strnule pochoduje, nebo hned zve k pokyvování hlavou, záleží na tom, kde leží akcenty:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Pochod vs. backbeat (2 a 4)</h5>
          <p>Když malý buben zdůrazní <strong>1 a 3</strong>, vznikne těžký pochod. Jakmile se přesune na <strong>2 a 4</strong> (<em>backbeat</em>), je z toho moderní pop, rock a soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Pochod (1 a 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 a 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkopa a swing / shuffle</h5>
          <p><strong>Synkopa</strong> přesouvá akcenty na nepřízvučné „a“ (offbeat). Ve <strong>swingu</strong> se osminy hrají nerovnoměrně, pružně (asi 2:1 místo 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove se synkopami</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swingový pocit</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrytmika a písňové opory</span> <span class="k-ratio-chip">3 proti 2</span>
      </div>
      <h4>Dvě časové vrstvy současně + známé písně jako příklady</h4>
      <p>
        V <strong>polyrytmice</strong> se současně překrývají dvě protikladné mřížky pulsu – nejčastěji <strong>3 proti 2</strong> (dřevěný blok počítá do 3, zatímco basový buben ve stejném taktu zahraje 2 rovnoměrné údery). Vzpomínáš si na fyziku zvuku? Přesně tentýž poměr <code>3:2</code> zní jako vzdálenost tónů jako čistá kvinta!
      </p>
      <div class="k-meta-box">
        <strong>Jak si zapamatovat druhy taktu podle známých písní:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 takt:</strong> „We Will Rock You“ (Queen) • „Billie Jean“ (Michael Jackson)</li>
          <li><strong>3/4 takt:</strong> „Piano Man“ (Billy Joel) • klasický vídeňský valčík</li>
          <li><strong>6/8 takt:</strong> „Nothing Else Matters“ (Metallica) • „We Are the Champions“ (Queen)</li>
          <li><strong>5/4 takt:</strong> „Take Five“ (Dave Brubeck) • „Mission: Impossible“</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Poslechnout polyrytmus „3 proti 2“</button>
      </div>
    </article>
  `;
},
  tr: function renderRhythmReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Nabız &amp; ölçüler</span>
        <span class="k-ratio-chip">Ölçü birimi</span>
      </div>
      <h4>Her parçayı zamanda yapılandıran şey</h4>
      <p>
        Neredeyse tüm müzik, <strong>nabız (veya vuruş)</strong> adı verilen düzenli bir atım sayesinde nefes alır. Hızı <strong>BPM</strong> (<em>dakikadaki vuruş sayısı</em>) ile ölçülür. <strong>Ölçü</strong>, bu vuruşları düzenli döngüler halinde gruplar ve özellikle <strong>birinci vuruşta (güçlü zaman)</strong> belirgin biçimde hissedilir.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 ölçü (dört dörtlük)</strong>
          <span>Her ölçüde dört dörtlük nota (<strong>1</strong>–2–3–4). Pop, rock, hip-hop ve funk müziğin neredeyse tamamının omurgası.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 ölçü (vals)</strong>
          <span>Her ölçüde üç dörtlük nota (<strong>1</strong>–2–3). Dairesel bir salınım (<em>Mavi Tuna</em>, <em>İyi ki Doğdun</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 ölçü (bileşik ikili)</strong>
          <span>İki büyük üçlü vuruş halinde gruplanmış altı sekizlik (<strong>1</strong>-2-3-<strong>4</strong>-5-6): baladların o dalgalı akışı (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 ölçü (aksak ölçü)</strong>
          <span>Dave Brubeck'in <em>Take Five</em>'ı veya <em>Mission: Impossible</em> temasıyla ünlenen asimetrik 3 + 2 (veya 2 + 3) gruplaması.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 standart</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 bileşik</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 aksak (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Nota değerleri &amp; alt bölümler</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Her vuruş nasıl bölünür?</h4>
      <p>
        Bas davul ana nabzı sabitlerken müzisyenler her vuruşu daha ince parçalara (<strong>alt bölümlere</strong>) böler. Bir notanın yanına <strong>uzatma noktası</strong> koymak süresini yarısı kadar uzatır ve o tipik «uzun-kısa» ivmesini doğurur.
      </p>
      <ul class="k-physics-list">
        <li><strong>Birlik &amp; ikilik notalar:</strong> Sırasıyla 4 vuruş veya 2 vuruş süren uzun notalar.</li>
        <li><strong>Dörtlük notalar:</strong> Tam olarak her ana vuruşta bir darbe (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Sekizlik notalar:</strong> Vuruş başına iki eşit darbe (<em>1-ve – 2-ve</em>).</li>
        <li><strong>Üçlemeler (triole):</strong> Tek bir vuruş içine sığan üç düzenli nota (<em>An-ka-ra</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Onaltılık notalar:</strong> Vuruş başına dört sıkı darbe (<em>Ge-li-bo-lu</em>): funk groove'larının ve trap hi-hat'lerinin motoru.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Dörtlük (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Sekizlik (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Üçleme (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Onaltılık (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Ritim Çarkı</span>
        <span class="k-ratio-chip">9 kalıp · 1 vuruş</span>
      </div>
      <h4>Tüm alt bölümleri aynı sabit nabız üzerinde duy</h4>
      <p>
        Ortadaki dörtlük nota sabit nabzı tutar. Bir sonraki vuruşta kesintisiz geçmek için dıştaki herhangi bir kalıba dokun – ya da saat yönünde <strong>Oto Tur</strong>u aç.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Güçlü vs. zayıf zaman</span>
      </div>
      <h4>Aynı 4/4 ölçü neden bambaşka bir ruha bürünür?</h4>
      <p>
        Bir ritmin yürüyüş marşı gibi mi yoksa farkında olmadan başını sallatacak gibi mi hissettireceği tamamen vurguların nereye düştüğüne bağlıdır:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marş vs. backbeat (2 &amp; 4)</h5>
          <p><strong>1 &amp; 3</strong>. vuruşları vurgulamak bando yürüyüşü gibi duyulur. Trampeti <strong>2 &amp; 4</strong>. vuruşlara (<em>backbeat</em>) kaydır — anında pop, rock ve soul doğar!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marş (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Senkop &amp; swing / shuffle</h5>
          <p><strong>Senkop</strong>, vurguyu zayıf ara vuruşlara («ve») kaydırır. <strong>Swing</strong>'de ise sekizlikler düz 1:1 yerine üçleme hissiyle eşitsiz (yaklaşık 2:1) sıçrar.</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Senkoplu groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swing hissi</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Poliritim &amp; referans şarkılar</span>
        <span class="k-ratio-chip">3'e karşı 2</span>
      </div>
      <h4>Aynı anda çalışan iki saat + unutulmaz referans parçalar</h4>
      <p>
        <strong>Poliritim</strong>, iki zıt ritmik ızgarayı aynı anda üst üste bindirir; en ünlüsü <strong>3'e karşı 2</strong>'dir (woodblock ölçüyü 3'e bölerken bas davul aynı sürede 2 düzenli vuruş yapar). Fizik &amp; Ses bölümünü hatırla: perdede bu aynı <code>3:2</code> oranı tam beşliyi üretir.
      </p>
      <div class="k-meta-box">
        <strong>Ölçüleri unutulmaz parçalarla eşleştir:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4:</strong> «Piano Man» (Billy Joel) • klasik Viyana valsi</li>
          <li><strong>6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4:</strong> «Take Five» (Dave Brubeck) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ «3'e karşı 2» poliritmini dinle</button>
      </div>
    </article>
  `;
},
  uk: function renderRhythmReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Пульс і музичні розміри</span>
        <span class="k-ratio-chip">Метр</span>
      </div>
      <h4>Що тримає кожен твір у часі</h4>
      <p>
        Майже вся музика дихає рівномірним серцебиттям — це <strong>пульс (доля)</strong>. Швидкість пульсу вимірюють у <strong>BPM</strong> (<em>ударів за хвилину</em>). <strong>Музичний розмір</strong> групує долі у повторювані такти, де найсильнішою опорою стає перша — <strong>сильна доля (раз)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 (Чотири чверті)</strong>
          <span>Чотири чвертні долі в такті (<strong>1</strong>–2–3–4). Хребет майже всього попу, року, хіп-хопу й фанку.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 (Вальсовий розмір)</strong>
          <span>Три чвертні долі в такті (<strong>1</strong>–2–3). Плавне кружляння (<em>Блакитний Дунай</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 (Складений дводольний)</strong>
          <span>Шість восьмих, зібраних у два котисті триольні хвилі (<strong>1</strong>-2-3-<strong>4</strong>-5-6): фірмовий розмір епічних балад (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 (Непарний / мішаний метр)</strong>
          <span>Асиметричне групування 3 + 2 (або 2 + 3), знамените завдяки джазовому шедевру Дейва Брубека <em>Take Five</em> та темі <em>Місія нездійсненна</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Класичний</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Вальс</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Розлогий</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Непарний (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Тривалості та поділи долі</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Як ділиться одне серцебиття</h4>
      <p>
        Поки бас-бочка тримає основний пульс, музиканти дроблять кожну долю на дрібніші хвилі (<strong>субдівізія</strong>). <strong>Крапка</strong> біля ноти подовжує її рівно на половину — створюючи характерні пружні «довго-короткі» стрибки.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ціла та половинна ноти:</strong> Довге тягнення на 4 або 2 долі відповідно.</li>
        <li><strong>Чвертні ноти:</strong> Точно в кожен удар пульсу (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Восьмі ноти:</strong> Два рівні удари на долю (<em>раз-і – два-і</em>).</li>
        <li><strong>Тріолі:</strong> Три однакові ноти, рівномірно вміщені в одну долю (<em>раз-та-та – два-та-та</em>).</li>
        <li><strong>Шістнадцяті ноти:</strong> Чотири гострі удари на долю (<em>1-е-і-а</em>) — двигун фанкового ґруву й хай-хетів у трепі.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Чверті (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Восьмі (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Тріолі (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Шістнадцяті (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Ритмічне колесо</span>
        <span class="k-ratio-chip">9 фігур · 1 доля</span>
      </div>
      <h4>Почуй усі поділи на одному сталому пульсі</h4>
      <p>
        Чвертна нота в центрі тримає незмінний пульс. Торкнися будь-якої фігури по колу, щоб плавно перейти на наступній долі — або ввімкни <strong>Авто-тур</strong> за годинниковою стрілкою.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Ґрув, бекбіт і свінг</span>
        <span class="k-ratio-chip">Онбіт vs. офбіт</span>
      </div>
      <h4>Чому той самий такт 4/4 може качати зовсім по-різному</h4>
      <p>
        Чи буде ритм сухо крокувати, чи змусить хитати головою в такт — усе залежить від того, на які долі падають акценти:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Марш проти бекбіту (2 і 4)</h5>
          <p>Акцент на <strong>1 і 3</strong> звучить як духовий марш. Перекинь клацання малого барабана на <strong>2 і 4</strong> (<em>бекбіт</em>) — і народжуються поп, рок і соул!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Марш (1 і 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Бекбіт (2 і 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Синкопа та свінг / шафл</h5>
          <p><strong>Синкопа</strong> переносить акцент на слабке «і» між долями. У <strong>свінгу</strong> восьмі колишуться нерівномірно (приблизно 2:1 із тріольним відскоком замість рівних 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Синкопований ґрув</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Відчуття свінгу</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Поліритмія й пісенні орієнтири</span>
        <span class="k-ratio-chip">3 проти 2</span>
      </div>
      <h4>Два годинники одночасно + впізнавані хіти</h4>
      <p>
        <strong>Поліритмія</strong> накладає дві різні метричні сітки одночасно — найвідоміша пара <strong>3 проти 2</strong> (дерев’яна коробочка ділить такт на 3, поки бочка робить 2 рівні удари за той самий час). Пам’ятаєш Фізику й звук? Це саме відношення <code>3:2</code> у висоті звуків — чиста квінта!
      </p>
      <div class="k-meta-box">
        <strong>Прив’яжи розміри до відомих пісень:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Розмір 4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Майкл Джексон)</li>
          <li><strong>Розмір 3/4:</strong> «Piano Man» (Біллі Джоел) • класичний Віденський вальс</li>
          <li><strong>Розмір 6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>Розмір 5/4:</strong> «Take Five» (Дейв Брубек) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Послухати поліритмію «3 проти 2»</button>
      </div>
    </article>
  `;
},
  ur: function renderRhythmReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. نبض (Beat) اور ٹائم سگنیچرز</span>
        <span class="k-ratio-chip">تال / میٹر</span>
      </div>
      <h4>وہ کیا شے ہے جو پوری موسیقی کو وقت میں جوڑے رکھتی ہے</h4>
      <p>
        تقریباً ہر موسیقی ایک مستقل دل کی دھڑکن یعنی <strong>نبض (Pulse / Beat)</strong> کے ساتھ سانس لیتی ہے۔ یہ نبض کتنی تیز چلتی ہے اسے <strong>BPM</strong> (<em>Beats per Minute</em>) میں ناپا جاتا ہے۔ <strong>ٹائم سگنیچر</strong> ان دھڑکنوں کو بار بار دہرائے جانے والے بارز میں بانٹتا ہے — جو خاص طور پر زوردار <strong>پہلی بیٹ (Downbeat)</strong> پر محسوس ہوتا ہے۔
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 تال (عام تال)</strong>
          <span>ہر بار میں چار کوارٹر بیٹس (<strong>1</strong>–2–3–4)۔ تقریباً ہر پاپ، راک، ہپ ہاپ اور فنک کی ریڑھ کی ہڈی (قہروہ / تال کی بنیادی گنتی سے ملتا جلتا)۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 تال (والٹز میٹر)</strong>
          <span>ہر بار میں تین کوارٹر بیٹس (<strong>1</strong>–2–3)۔ گول گھومتا ہوا جھول (<em>Blue Danube</em>، <em>Piano Man</em>)۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 تال (کمپاؤنڈ ڈوپل)</strong>
          <span>چھ آٹھویں نوٹس دو گھومتے ٹرپلیٹس میں (<strong>1</strong>-2-3-<strong>4</strong>-5-6): گہرے جذباتی گانوں کا خاص جھول (<em>Nothing Else Matters</em>)۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 تال (طاق تال)</strong>
          <span>غیر متوازی 3 + 2 (یا 2 + 3) تقسیم، جو ڈیو بروبیک کے جاز کلاسک <em>Take Five</em> اور <em>Mission: Impossible</em> تھیم سے مشہور ہے (پاکستانی/کلاسیکی جھپتال 10 ماترا سے مشابہ لچک)۔</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 عام</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 والٹز</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 جھولتا</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 طاق (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. نوٹ ویلیوز اور ذیلی تقسیم</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>ایک دل کی دھڑکن مزید حصوں میں کیسے بٹتی ہے</h4>
      <p>
        جب کِک ڈرم مرکزی نبض تھامے رکھتا ہے تو سازندے ہر بیٹ کو مزید چھوٹی لہروں (<strong>Subdivision</strong>) میں کاٹتے ہیں۔ کسی نوٹ کے ساتھ <strong>نقطہ (Dot)</strong> لگانے سے اس کی لمبائی آدھی مزید بڑھ جاتی ہے — جس سے مخصوص «لمبا-مختصر» جھول پیدا ہوتا ہے۔
      </p>
      <ul class="k-physics-list">
        <li><strong>ہول اور ہاف نوٹس:</strong> بالترتیب 4 بیٹس یا 2 بیٹس تک پھیلی کشادہ آوازیں۔</li>
        <li><strong>کوارٹر نوٹس:</strong> عین ہر مرکزی نبض پر (<em>1 – 2 – 3 – 4</em>)۔</li>
        <li><strong>آٹھویں نوٹس (Eighths):</strong> ہر بیٹ میں دو برابر ضربیں (<em>1-اور – 2-اور</em>)۔</li>
        <li><strong>ٹرپلیٹس (Triplets):</strong> ایک بیٹ میں تین برابر نوٹس (<em>1-ٹِرپ-لٹ</em>)۔</li>
        <li><strong>سولہویں نوٹس (Sixteenths):</strong> ہر بیٹ میں چار تیز ضربیں (<em>1-e-اور-a</em>) — فنک گرووز اور جدید ہائی ہیٹس کا انجن۔</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ کوارٹرز (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ آٹھویں (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ ٹرپلیٹس (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ سولہویں (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. ردھم وہیل</span>
        <span class="k-ratio-chip">9 شکلیں · 1 بیٹ</span>
      </div>
      <h4>ایک ہی مستحکم نبض پر تمام ذیلی تقسیم سنیں</h4>
      <p>
        درمیان میں کوارٹر نوٹ مسلسل نبض برقرار رکھتا ہے۔ اگلی بیٹ پر بغیر رکے بدلنے کے لیے باہر کسی بھی شکل پر ٹیپ کریں — یا گھڑی کی سمت <strong>آٹو ٹور</strong> شروع کریں۔
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. گروو، بیک بیٹ اور سوئنگ</span>
        <span class="k-ratio-chip">آن بیٹ بمقابلہ آف بیٹ</span>
      </div>
      <h4>ایک ہی 4/4 بار کا مزاج دن رات کیسے بدل سکتا ہے</h4>
      <p>
        کوئی ردھم فوجی مارچ کی طرح اکڑا ہوا چلے گا یا آپ کا سر جھلائے گا، اس کا انحصار اس پر ہے کہ زور (اکسنٹ) کہاں پڑتا ہے:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>مارچ بمقابلہ بیک بیٹ (2 اور 4)</h5>
          <p><strong>1 اور 3</strong> پر زور بینڈ مارچ جیسا لگتا ہے۔ اسنیئر کی کڑک کو <strong>2 اور 4</strong> (<em>بیک بیٹ</em>) پر لائیں تو جدید پاپ، راک اور سول جنم لیتا ہے!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ مارچ (1 اور 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ بیک بیٹ (2 اور 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>سنکوپیشن اور سوئنگ / شفل</h5>
          <p><strong>سنکوپیشن</strong> زور کو کمزور اپ بیٹس («اور») پر لے آتا ہے۔ <strong>سوئنگ</strong> میں آٹھویں نوٹس سیدھے 1:1 کے بجائے 2:1 کی جھولتی چال میں چلتے ہیں۔</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ سنکوپیٹڈ گروو</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ سوئنگ انداز</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. پولی ردھم اور مشہور گانے</span>
        <span class="k-ratio-chip">3 بمقابلہ 2</span>
      </div>
      <h4>بیک وقت دو گھڑیاں + یادگار گانوں کے حوالے</h4>
      <p>
        <strong>پولی ردھم</strong> دو متضاد تال گرِڈز کو ایک ساتھ چلاتا ہے — سب سے مشہور <strong>3 بمقابلہ 2</strong> ہے (ووڈ بلاک بار کو 3 حصوں میں بانٹتا ہے جبکہ باس ڈرم عین اتنے ہی وقت میں 2 برابر ضربیں لگاتا ہے)۔ فزکس میں یہی <code>3:2</code> نسبت پرفیکٹ ففتھ بناتی ہے!
      </p>
      <div class="k-meta-box">
        <strong>ناقابلِ فراموش گانوں سے تال یاد رکھیں:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 تال:</strong> «We Will Rock You» (کوئین) • «Billie Jean» (مائیکل جیکسن)</li>
          <li><strong>3/4 تال:</strong> «Piano Man» (بلی جوئیل) • کلاسک ویانا والٹز</li>
          <li><strong>6/8 تال:</strong> «Nothing Else Matters» (میٹالیکا) • «We Are the Champions»</li>
          <li><strong>5/4 تال:</strong> «Take Five» (ڈیو بروبیک) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ «3 بمقابلہ 2» پولی ردھم سنیں</button>
      </div>
    </article>
  `;
},
  ar: function renderRhythmReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. النبض والأوزان الإيقاعية</span>
        <span class="k-ratio-chip">الوزن الإيقاعي</span>
      </div>
      <h4>ما الذي يُمسك كل قطعة موسيقية في الزمن؟</h4>
      <p>
        تتنفس كل الموسيقى تقريباً بنبض قلب ثابت يُسمّى <strong>النبض (Pulse / Beat)</strong>. وتُقاس سرعة ذلك النبض بوحدة <strong>BPM</strong> (<em>نبضة في الدقيقة</em>). ويجمع <strong>الوزن الإيقاعي</strong> تلك النبضات في موازير متكررة — تُحسّ بأوضح صورة عند <strong>النبضة القوية الأولى (النبضة 1)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>وزن 4/4 (الوزن الشائع)</strong>
          <span>أربع نبضات نوار (ربع) في كل مازورة (<strong>1</strong>–2–3–4). العمود الفقري لمعظم موسيقى البوب والروك والهيب هوب والفانك.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وزن 3/4 (وزن الفالس)</strong>
          <span>ثلاث نبضات نوار في كل مازورة (<strong>1</strong>–2–3). دوّار ومتمايل (<em>الدانوب الأزرق</em>، <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وزن 6/8 (المركّب الثنائي)</strong>
          <span>ستة أثمان مجمّعة في ثلاثيتين متدحرجتين (<strong>1</strong>-2-3-<strong>4</strong>-5-6): الإحساس المميز للبالاد الجارفة (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وزن 5/4 (الوزن الفردي)</strong>
          <span>تجميع غير متماثل 3 + 2 (أو 2 + 3)، شهير من معزوفة الجاز الكلاسيكية <em>Take Five</em> لديف بروبيك ولحن <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 شائع</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 فالس</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 متدحرج</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 فردي (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. قيم النغمات والتقسيمات</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>كيف تنقسم نبضة واحدة؟</h4>
      <p>
        بينما يثبّت طبل الكيك النبض الرئيسي المستقر، يقطّع العازفون كل نبضة إلى تموجات أصغر (<strong>التقسيم / Subdivision</strong>). وإضافة <strong>نقطة</strong> مباشرةً بعد النغمة تطيل مدتها بمقدار نصفها مجدداً — فتصنع قفزات «طويل–قصير» مميزة.
      </p>
      <ul class="k-physics-list">
        <li><strong>المستديرة والبيضاء (الكاملة والنصف):</strong> امتدادات رحبة تستغرق 4 نبضات أو نبضتين على التوالي.</li>
        <li><strong>النوار (الأرباع):</strong> مباشرةً على كل نبضة رئيسية (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>الأثمان:</strong> ضربتان متساويتان في كل نبضة (<em>1-و – 2-و</em>).</li>
        <li><strong>الثلاثيات (Triplets):</strong> ثلاث نغمات متساوية مضغوطة بانتظام داخل نبضة واحدة (<em>1-تري-بليت – 2-تري-بليت</em>).</li>
        <li><strong>أسداس العشر:</strong> أربع ضربات حادة في كل نبضة (<em>تا-كا-دي-مي</em>) — المحرك وراء إيقاعات الفانك والهاي-هات في التراب.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ أرباع (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ أثمان (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ ثلاثيات (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ أسداس عشر (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. عجلة الإيقاع</span>
        <span class="k-ratio-chip">9 أشكال · نبضة واحدة</span>
      </div>
      <h4>اسمع كل التقسيمات فوق النبض الثابت نفسه</h4>
      <p>
        تحافظ نغمة الربع في الوسط على نبض ثابت. المس أي شكل في الخارج للانتقال بسلاسة في النبضة التالية — أو شغّل <strong>الجولة التلقائية</strong> باتجاه عقارب الساعة.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. الغروف، الباكبيت والسوينغ</span>
        <span class="k-ratio-chip">على النبضة ضد خارجها</span>
      </div>
      <h4>لماذا يختلف إحساس مازورة 4/4 نفسها كالليل والنهار؟</h4>
      <p>
        ما إذا كان الإيقاع يسير كمارش صارم أم يجعل رأسك يتمايل فوراً يتوقف على موضع النبرات القوية:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>المارش مقابل الباكبيت (2 و 4)</h5>
          <p>إبراز النبضتين <strong>1 و 3</strong> يبدو كمارش نحاسي. اقلب ضربة السنير إلى <strong>2 و 4</strong> (<em>الباكبيت</em>) فيولد البوب والروك والسول الحديث!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ مارش (1 و 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ باكبيت (2 و 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>السنكوب والسوينغ / الشافل</h5>
          <p>ينقل <strong>السنكوب</strong> النبرة إلى الأجزاء الضعيفة بين النبضات («و»). وفي <strong>السوينغ</strong>، تتدحرج الأثمان بشكل غير متساوٍ (بنسبة تقارب 2:1 ثلاثية بدلاً من 1:1 المستقيمة).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ غروف بسنكوب</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ إحساس السوينغ</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. تعدد الإيقاعات وأغانٍ مرجعية</span>
        <span class="k-ratio-chip">3 ضد 2</span>
      </div>
      <h4>ساعتان في آنٍ واحد + أغانٍ أيقونية</h4>
      <p>
        <strong>تعدد الإيقاعات (Polyrhythm)</strong> يضع شبكتين نبضيتين متقابلتين فوق بعضهما في الوقت نفسه — وأشهرها <strong>3 ضد 2</strong> (يقسّم الخشب الإيقاعي المازورة إلى 3 بينما يضرب طبل الباس ضربتين متساويتين عبر المدة نفسها بالضبط). هل تذكر الفيزياء والصوت؟ تلك النسبة <code>3:2</code> نفسها في الطبقة الصوتية هي الخامسة التامة!
      </p>
      <div class="k-meta-box">
        <strong>اربِط الأوزان بأغانٍ لا تُنسى:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>وزن 4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (مايكل جاكسون)</li>
          <li><strong>وزن 3/4:</strong> «Piano Man» (بيلي جويل) • فالس فيينا الكلاسيكي</li>
          <li><strong>وزن 6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>وزن 5/4:</strong> «Take Five» (ديف بروبيك) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ استمع لتعدد إيقاعات «3 ضد 2»</button>
      </div>
    </article>
  `;
},
  sv: function renderRhythmReferenceHTML_SV() {
  return `
    <!-- 1. Puls & Taktarten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls &amp; taktarter</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Det som håller ihop ett musikstycke inifrån</h4>
      <p>
        Nästan all musik har ett jämnt hjärtslag, <strong>pulsen (beat)</strong>. Hur snabbt pulsen slår anges av <strong>tempot i BPM</strong> (<em>beats per minute</em>, slag per minut). En <strong>taktart</strong> samlar slagen i återkommande grupper, oftast hörbart på den betonade <strong>ettan</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-takt (standarden)</strong>
          <span>Fyra fjärdedelar per takt (<strong>1</strong>–2–3–4). Hemmet för nästan all pop, rock, hiphop och funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-takt (valstakt)</strong>
          <span>Tre fjärdedelar per takt (<strong>1</strong>–2–3). Svängande och cirklande (<em>An der schönen blauen Donau</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-takt (gungande takt)</strong>
          <span>Sex åttondelar i två snabba tregrupper (<strong>1</strong>-2-3-<strong>4</strong>-5-6). Idealisk för episka ballader (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-takt (udda metrum)</strong>
          <span>En kombination av 3 + 2 (eller 2 + 3), känd från jazzklassikern <em>Take Five</em> och temat ur <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4-takt</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4-vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ Gungande 6/8-takt</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4-takt (3+2)</button>
      </div>
    </article>

    <!-- 2. Notenwerte & Unterteilungen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Notvärden &amp; underdelningar</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Hur ett enda hjärtslag delas upp</h4>
      <p>
        Medan den djupa bastrumman håller exakt samma grundpuls kan slagen däremellan delas upp allt finare (<strong>underdelning</strong>). En <strong>punktering</strong> (en punkt efter noten) förlänger dessutom dess värde med exakt hälften. Så uppstår typiska ”lång-kort”-motiv.
      </p>
      <ul class="k-physics-list">
        <li><strong>Helnoter &amp; halvnoter:</strong> Klingande ytor som hålls i 4 respektive 2 slag.</li>
        <li><strong>Fjärdedelar:</strong> Exakt 1 ton per grundslag (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Åttondelar:</strong> 2 jämna toner per slag (<em>1-och – 2-och</em>).</li>
        <li><strong>Trioler:</strong> 3 jämna toner på samma tid (<em>1-tri-ol – 2-tri-ol</em>).</li>
        <li><strong>Sextondelar:</strong> 4 snabba toner per slag (<em>1-e-och-a</em>), motorn i funk och i hiphopens hi-hat.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Fjärdedelar (1x)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Åttondelar (2x)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Trioler (3x)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Sextondelar (4x)</button>
      </div>
    </article>

    <!-- 3. Das Rhythmus-Rad (interaktiv) -->
    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Rytmhjulet</span>
        <span class="k-ratio-chip">9 figurer · 1 slag</span>
      </div>
      <h4>Upplev alla underdelningar över samma puls</h4>
      <p>
        I mitten går den konstanta fjärdedelspulsen. Tryck på en figur i ytterringen för att höra den över samma puls utan avbrott, eller starta <strong>autoturen</strong> medurs.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <!-- 4. Backbeat, Synkope & Swing -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove &amp; timing</span>
        <span class="k-ratio-chip">På slaget eller offbeat</span>
      </div>
      <h4>Varför samma 4/4-takt kan svänga helt olika</h4>
      <p>
        Om ett stycke marscherar stelt eller genast får dig att nicka med huvudet beror på var accenterna sitter:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marsch eller backbeat (2 &amp; 4)</h5>
          <p>Betonar virveltrumman <strong>1 &amp; 3</strong> blir det en tung marsch. Så fort virveln flyttar till <strong>2 &amp; 4</strong> (<em>backbeat</em>) blir det modern pop, rock &amp; soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marsch (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkop &amp; swing / shuffle</h5>
          <p>En <strong>synkop</strong> flyttar accenter till det obetonade ”och” (offbeat). I <strong>swing</strong> spelas åttondelarna ojämnt och fjädrande (cirka 2:1 i stället för 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Synkoperat groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swingkänsla</button>
        </div>
      </div>
    </article>

    <!-- 5. Polyrhythmik & Song-Anker -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrytmik &amp; låtar att minnas</span>
        <span class="k-ratio-chip">3 mot 2</span>
      </div>
      <h4>Två tidslager samtidigt + kända låtexempel</h4>
      <p>
        I <strong>polyrytmik</strong> ligger två motsatta pulsraster ovanpå varandra samtidigt, oftast <strong>3 mot 2</strong> (träblocket räknar till 3 medan bastrumman lägger 2 jämna slag på samma tid). Minns du klangens fysik? Exakt samma förhållande <code>3:2</code> låter som tonavstånd som en ren kvint!
      </p>
      <div class="k-meta-box">
        <strong>Kom ihåg taktarter med kända låtar:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-takt:</strong> ”We Will Rock You” (Queen) • ”Billie Jean” (Michael Jackson)</li>
          <li><strong>3/4-takt:</strong> ”Piano Man” (Billy Joel) • klassisk wienervals</li>
          <li><strong>6/8-takt:</strong> ”Nothing Else Matters” (Metallica) • ”We Are the Champions” (Queen)</li>
          <li><strong>5/4-takt:</strong> ”Take Five” (Dave Brubeck) • ”Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Lyssna på polyrytmen ”3 mot 2”</button>
      </div>
    </article>
  `;
},
  el: function renderRhythmReferenceHTML_EL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Χτύπος και μέτρο</span>
        <span class="k-ratio-chip">Μέτρο</span>
      </div>
      <h4>Τι κρατά κάθε κομμάτι ενωμένο στον χρόνο</h4>
      <p>
        Σχεδόν όλη η μουσική ανασαίνει με έναν σταθερό χτύπο καρδιάς, τον <strong>παλμό</strong>. Πόσο γρήγορα κινείται το μετράμε σε <strong>BPM</strong> (<em>beats per minute</em>, χτύποι το λεπτό). Το <strong>μέτρο</strong> βάζει αυτούς τους χτύπους σε ομάδες που επαναλαμβάνονται. Πιο καθαρά το νιώθεις στον τονισμένο <strong>πρώτο χτύπο (το 1)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Μέτρο 4/4</strong>
          <span>Τέσσερα τέταρτα σε κάθε μέτρο (<strong>1</strong>–2–3–4). Η ραχοκοκαλιά σχεδόν όλης της ποπ, του ροκ, του χιπ χοπ και της funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Μέτρο 3/4 (βαλς)</strong>
          <span>Τρία τέταρτα σε κάθε μέτρο (<strong>1</strong>–2–3). Γυρίζει κυκλικά (<em>Γαλάζιος Δούναβης</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Μέτρο 6/8 (σύνθετο διμερές)</strong>
          <span>Έξι όγδοα σε δύο κυλιστές ομάδες των τριών (<strong>1</strong>-2-3-<strong>4</strong>-5-6): η αίσθηση των μεγάλων μπαλάντων (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Μέτρο 5/4 (ασύμμετρο)</strong>
          <span>Ασύμμετρη ομάδα 3 + 2 (ή 2 + 3), γνωστή από το κλασικό της τζαζ <em>Take Five</em> του Dave Brubeck και το θέμα του <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 βαλς</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 κυλιστό</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 ασύμμετρο (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Αξίες νοτών και υποδιαιρέσεις</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Πώς μοιράζεται ένας χτύπος</h4>
      <p>
        Ενώ το kick κρατά τον σταθερό κύριο παλμό, οι μουσικοί κόβουν κάθε χτύπο σε μικρότερα κομμάτια (<strong>υποδιαίρεση</strong>). Μια <strong>στιγμή</strong> μετά τη νότα τη μακραίνει κατά το μισό της αξίας της και δίνει το χαρακτηριστικό «μακρύ-κοντό».
      </p>
      <ul class="k-physics-list">
        <li><strong>Ολόκληρα και μισά:</strong> Μακριές νότες που κρατούν 4 ή 2 χτύπους.</li>
        <li><strong>Τέταρτα:</strong> Ακριβώς σε κάθε κύριο παλμό (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Όγδοα:</strong> Δύο ίσα χτυπήματα σε κάθε χτύπο (<em>1-και – 2-και</em>).</li>
        <li><strong>Τρίηχα:</strong> Τρεις ίσες νότες μέσα σε έναν χτύπο (<em>τρί-η-χο – τρί-η-χο</em>).</li>
        <li><strong>Δέκατα έκτα:</strong> Τέσσερα κοφτά χτυπήματα σε κάθε χτύπο (<em>1-ε-και-α</em>), ο κινητήρας πίσω από τα γκρουβ της funk και τα hi-hat της trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Τέταρτα (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Όγδοα (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Τρίηχα (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Δέκατα έκτα (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Ο τροχός του ρυθμού</span>
        <span class="k-ratio-chip">9 μοτίβα · 1 χτύπος</span>
      </div>
      <h4>Άκου κάθε υποδιαίρεση πάνω στον ίδιο σταθερό παλμό</h4>
      <p>
        Στη μέση βρίσκεται ο σταθερός παλμός των τετάρτων. Πάτησε ένα μοτίβο γύρω γύρω και αλλάζει ομαλά στον επόμενο χτύπο ή άνοιξε την <strong>Αυτόματη περιήγηση</strong> δεξιόστροφα.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Γκρουβ, backbeat και swing</span>
        <span class="k-ratio-chip">Στον χτύπο και off-beat</span>
      </div>
      <h4>Γιατί το ίδιο 4/4 μπορεί να έχει εντελώς άλλο γκρουβ</h4>
      <p>
        Αν ένας ρυθμός βαδίζει άκαμπτα ή σε κάνει αμέσως να κουνάς το κεφάλι, εξαρτάται από το πού πέφτουν οι τονισμοί:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Εμβατήριο και backbeat (2 και 4)</h5>
          <p>Όταν τονίζεις τους χτύπους <strong>1 και 3</strong>, ακούγεται σαν εμβατήριο φιλαρμονικής. Βάλε το snare στο <strong>2 και στο 4</strong> (το <em>backbeat</em>) και γεννιούνται η ποπ, το ροκ και η soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Εμβατήριο (1 και 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 και 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Συγκοπή και swing / shuffle</h5>
          <p>Η <strong>συγκοπή</strong> μεταφέρει τον τονισμό στα αδύναμα σημεία (στο «και»). Στο <strong>swing</strong> τα όγδοα κυλούν άνισα (περίπου 2:1 σαν τρίηχο και όχι ίσια 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Γκρουβ με συγκοπές</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Αίσθηση swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Πολυρυθμία και τραγούδια-άγκυρες</span>
        <span class="k-ratio-chip">3 εναντίον 2</span>
      </div>
      <h4>Δύο ρολόγια μαζί και γνωστά τραγούδια</h4>
      <p>
        Η <strong>πολυρυθμία</strong> βάζει δύο διαφορετικούς παλμούς τον έναν πάνω στον άλλο, με πιο γνωστό το <strong>3 εναντίον 2</strong> (το woodblock χωρίζει το μέτρο σε 3, ενώ το μπάσο τύμπανο χτυπά 2 ίσους χτύπους στον ίδιο χρόνο). Θυμάσαι τη φυσική και τον ήχο; Η ίδια αναλογία <code>3:2</code> στο τονικό ύψος είναι μια καθαρή πέμπτη!
      </p>
      <div class="k-meta-box">
        <strong>Δέσε τα μέτρα με αξέχαστα τραγούδια:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Μέτρο 4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>Μέτρο 3/4:</strong> «Piano Man» (Billy Joel) • Κλασικό βιεννέζικο βαλς</li>
          <li><strong>Μέτρο 6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>Μέτρο 5/4:</strong> «Take Five» (Dave Brubeck) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Άκου την πολυρυθμία «3 εναντίον 2»</button>
      </div>
    </article>
  `;
},
  fi: function renderRhythmReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Syke ja tahtilajit</span>
        <span class="k-ratio-chip">Metri</span>
      </div>
      <h4>Mikä pitää kappaleen ajassa koossa</h4>
      <p>
        Lähes kaikki musiikki hengittää tasaisen sydämenlyönnin tahdissa: se on <strong>perussyke</strong>. Sykkeen nopeus ilmoitetaan yksikössä <strong>BPM</strong> (<em>beats per minute</em>, iskua minuutissa). <strong>Tahtilaji</strong> ryhmittelee iskut toistuviksi tahdeiksi – selvimmin sen tuntee painotetusta <strong>ykkösestä (isku 1)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-tahtilaji</strong>
          <span>Neljä neljäsosaiskua tahdissa (<strong>1</strong>–2–3–4). Lähes kaiken popin, rockin, hiphopin ja funkin selkäranka.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-tahtilaji (valssi)</strong>
          <span>Kolme neljäsosaiskua tahdissa (<strong>1</strong>–2–3). Pyörivä ja kiertävä (<em>Tonava kaunoinen</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-tahtilaji (kaksi kolmijakoista iskua)</strong>
          <span>Kuusi kahdeksasosaa kahtena keinuvana kolmen ryhmänä (<strong>1</strong>-2-3-<strong>4</strong>-5-6): suurten balladien tunnusomainen fiilis (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-tahtilaji (epäsymmetrinen)</strong>
          <span>Epäsymmetrinen ryhmitys 3 + 2 (tai 2 + 3), tuttu Dave Brubeckin jazzklassikosta <em>Take Five</em> ja elokuvasarjan <em>Mission: Impossible</em> tunnusmusiikista.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 perusmuoto</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 valssi</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 keinuva</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 epäsymmetrinen (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Aika-arvot ja iskun jakaminen</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Miten yksi sydämenlyönti jaetaan</h4>
      <p>
        Basari ankkuroi tasaisen perussykkeen, ja soittajat jakavat jokaisen iskun pienempiin osiin (<strong>alajako</strong>). Nuotin perässä oleva <strong>piste</strong> pidentää nuottia puolella sen omasta kestosta – siitä syntyvät tunnusomaiset pitkä–lyhyt-hypyt.
      </p>
      <ul class="k-physics-list">
        <li><strong>Koko- ja puolinuotit:</strong> Leveitä, pitkiä säveliä, 4 ja 2 iskun mittaisia.</li>
        <li><strong>Neljäsosanuotit:</strong> Täsmälleen jokaisella perussykkeen iskulla (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Kahdeksasosanuotit:</strong> 2 tasaista ääntä iskua kohti (<em>1-ja – 2-ja</em>).</li>
        <li><strong>Triolit:</strong> 3 yhtä pitkää säveltä tasaisesti yhdellä iskulla (<em>tri-o-li – tri-o-li</em>).</li>
        <li><strong>Kuudestoistaosanuotit:</strong> 4 nopeaa ääntä iskua kohti (<em>1-e-ja-a</em>) – funkgrooven ja trapin hi-hatin moottori.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Neljäsosat (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Kahdeksasosat (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolit (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Kuudestoistaosat (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Rytmipyörä</span>
        <span class="k-ratio-chip">9 kuviota · 1 isku</span>
      </div>
      <h4>Kuuntele jokainen jako saman tasaisen sykkeen päällä</h4>
      <p>
        Keskellä kulkee tasainen neljäsosasyke. Napauta mitä tahansa ulkokehän kuviota, niin se vaihtuu saumattomasti seuraavalla iskulla – tai kytke päälle <strong>automaattinen kierros</strong> myötäpäivään.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat ja swing</span>
        <span class="k-ratio-chip">Iskulla vai iskujen välissä</span>
      </div>
      <h4>Miksi sama 4/4-tahti voi kuulostaa aivan erilaiselta</h4>
      <p>
        Marssiiko rytmi jäykästi vai alkaako pää heti nyökkiä mukana? Sen ratkaisee, mihin painot osuvat:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marssi ja backbeat (2 ja 4)</h5>
          <p>Paino iskuilla <strong>1 ja 3</strong> kuulostaa puhallinmarssilta. Kun virveli siirtyy iskuille <strong>2 ja 4</strong> (<em>backbeat</em>), syntyy moderni pop, rock ja soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marssi (1 ja 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 ja 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkooppi ja swing / shuffle</h5>
          <p><strong>Synkooppi</strong> siirtää painon iskujen väliin (”ja”-kohtaan). <strong>Swingissä</strong> kahdeksasosat keinuvat epätasaisesti (noin 2:1 kuin triolissa eikä suoraan 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Synkopoitu groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swingfiilis</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrytmi ja muistilaulut</span>
        <span class="k-ratio-chip">3 vastaan 2</span>
      </div>
      <h4>Kaksi kelloa yhtä aikaa ja tuttuja kappaleita</h4>
      <p>
        <strong>Polyrytmissä</strong> kaksi erilaista sykettä kulkee päällekkäin – tunnetuin on <strong>3 vastaan 2</strong> (puublokki jakaa tahdin kolmeen, kun basari lyö samassa ajassa 2 tasaista lyöntiä). Muistatko akustiikan osion? Täsmälleen sama suhde <code>3:2</code> on sävelkorkeutena puhdas kvintti!
      </p>
      <div class="k-meta-box">
        <strong>Yhdistä tahtilajit unohtumattomiin kappaleisiin:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4-tahtilaji:</strong> ”We Will Rock You” (Queen) • ”Billie Jean” (Michael Jackson)</li>
          <li><strong>3/4-tahtilaji:</strong> ”Piano Man” (Billy Joel) • Klassinen wieniläisvalssi</li>
          <li><strong>6/8-tahtilaji:</strong> ”Nothing Else Matters” (Metallica) • ”We Are the Champions” (Queen)</li>
          <li><strong>5/4-tahtilaji:</strong> ”Take Five” (Dave Brubeck) • ”Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Kuuntele polyrytmi ”3 vastaan 2”</button>
      </div>
    </article>
  `;
},
  pt: function renderRhythmReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulso &amp; fórmula de compasso</span>
        <span class="k-ratio-chip">Métrica</span>
      </div>
      <h4>O que mantém qualquer peça unida no tempo</h4>
      <p>
        Quase toda música respira com uma batida regular chamada <strong>pulso</strong>. A velocidade do pulso (o andamento) é medida em <strong>BPM</strong> (<em>batidas por minuto</em>). A <strong>fórmula de compasso</strong> reúne esses tempos em compassos que se repetem, e você sente isso melhor no <strong>tempo forte (tempo 1)</strong>, o mais acentuado.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Compasso 4/4 (quaternário simples)</strong>
          <span>Quatro tempos de semínima por compasso (<strong>1</strong>–2–3–4). A base de quase todo pop, rock, hip-hop e funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compasso 3/4 (ternário, valsa)</strong>
          <span>Três tempos de semínima por compasso (<strong>1</strong>–2–3). Rodopia em círculos (<em>Danúbio Azul</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compasso 6/8 (binário composto)</strong>
          <span>Seis colcheias em dois grupos de três que rolam (<strong>1</strong>-2-3-<strong>4</strong>-5-6): a sensação típica de baladas amplas (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compasso 5/4 (assimétrico)</strong>
          <span>Agrupamento desigual de 3 + 2 (ou 2 + 3), famoso pelo clássico de jazz <em>Take Five</em>, de Dave Brubeck, e pelo tema de <em>Missão: Impossível</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 quaternário</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 valsa</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 rolando</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 assimétrico (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Figuras &amp; subdivisões</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Como um único tempo se divide</h4>
      <p>
        Enquanto o bumbo ancora o pulso constante, os músicos dividem cada tempo em ondas menores (<strong>subdivisão</strong>). Um <strong>ponto</strong> logo depois da nota aumenta sua duração em metade e cria os saltos típicos de “longa-curta”.
      </p>
      <ul class="k-physics-list">
        <li><strong>Semibreves &amp; mínimas:</strong> sons longos de 4 ou 2 tempos.</li>
        <li><strong>Semínimas:</strong> exatamente em cada pulso (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Colcheias:</strong> duas notas iguais por tempo (<em>1 e – 2 e</em>).</li>
        <li><strong>Tercinas:</strong> três notas iguais encaixadas em um tempo (<em>ter-ci-na – ter-ci-na</em>).</li>
        <li><strong>Semicolcheias:</strong> quatro notas nítidas por tempo (<em>1-e-e-a</em>), o motor dos grooves de funk e dos chimbais de trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Semínimas (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Colcheias (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Tercinas (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Semicolcheias (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. A roda do ritmo</span>
        <span class="k-ratio-chip">9 padrões · 1 tempo</span>
      </div>
      <h4>Ouça cada subdivisão sobre o mesmo pulso constante</h4>
      <p>
        No centro está o pulso constante de semínimas. Toque em um padrão externo, e a troca acontece sem emendas no próximo tempo. Ou ligue o <strong>Tour automático</strong>, no sentido horário.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Tempo ou contratempo</span>
      </div>
      <h4>Por que o mesmo 4/4 pode soar tão diferente</h4>
      <p>
        Se um ritmo marcha duro ou faz a cabeça balançar na hora, depende de onde caem os acentos:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marcha ou backbeat (2 &amp; 4)</h5>
          <p>Acentos nos tempos <strong>1 &amp; 3</strong> soam como marcha de banda. Passe o estalo da caixa para <strong>2 &amp; 4</strong> (o <em>backbeat</em>), e nascem o pop, o rock e o soul modernos!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marcha (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Síncope &amp; swing / shuffle</h5>
          <p>A <strong>síncope</strong> desloca o acento para partes fracas (o “e”). No <strong>swing</strong>, as colcheias rolam desiguais (cerca de 2:1, com sensação de tercina, em vez do 1:1 reto).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove sincopado</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Sensação de swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polirritmia &amp; músicas-âncora</span>
        <span class="k-ratio-chip">3 contra 2</span>
      </div>
      <h4>Dois relógios ao mesmo tempo + músicas famosas para lembrar</h4>
      <p>
        A <strong>polirritmia</strong> sobrepõe duas grades de pulso diferentes ao mesmo tempo. A mais famosa é <strong>3 contra 2</strong>: o bloco de madeira divide o compasso em 3, enquanto o bumbo marca 2 golpes iguais no mesmo espaço. Lembra de Física &amp; som? Essa mesma proporção <code>3:2</code>, em alturas, é uma 5ª justa!
      </p>
      <div class="k-meta-box">
        <strong>Ligue compassos a músicas inesquecíveis:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Compasso 4/4:</strong> “We Will Rock You” (Queen) • “Billie Jean” (Michael Jackson)</li>
          <li><strong>Compasso 3/4:</strong> “Piano Man” (Billy Joel) • valsa vienense clássica</li>
          <li><strong>Compasso 6/8:</strong> “Nothing Else Matters” (Metallica) • “We Are the Champions” (Queen)</li>
          <li><strong>Compasso 5/4:</strong> “Take Five” (Dave Brubeck) • “Missão: Impossível”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Ouvir a polirritmia “3 contra 2”</button>
      </div>
    </article>
  `;
},
  ja: function renderRhythmReferenceHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 拍と拍子</span>
        <span class="k-ratio-chip">拍子</span>
      </div>
      <h4>どんな曲も時間でまとめているもの</h4>
      <p>
        ほとんどすべての音楽は、<strong>拍（ビート）</strong>という一定の鼓動とともに息づいています。拍の速さは<strong>BPM</strong>（<em>beats per minute</em>＝1分間の拍の数）で表します。<strong>拍子</strong>は、拍を繰り返す小節にまとめます。いちばんはっきり感じられるのは、アクセントのある<strong>1拍目（強拍）</strong>です。
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4拍子</strong>
          <span>1小節に4分音符4拍（<strong>1</strong>–2–3–4）。ポップス、ロック、ヒップホップ、ファンクのほとんどを支えています。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4拍子（ワルツ）</strong>
          <span>1小節に4分音符3拍（<strong>1</strong>–2–3）。くるくる回る感じです（<em>「美しく青きドナウ」</em>、<em>「ピアノ・マン」</em>）。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8拍子（複合2拍子）</strong>
          <span>8分音符6つを、3つずつ2つの波にまとめます（<strong>1</strong>-2-3-<strong>4</strong>-5-6）。大きく揺れるバラードでおなじみです（<em>「ナッシング・エルス・マターズ」</em>）。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4拍子（変拍子）</strong>
          <span>3＋2（または2＋3）の不均等なまとまり。デイヴ・ブルーベックのジャズの名曲<em>「テイク・ファイヴ」</em>や、<em>「スパイ大作戦」（ミッション：インポッシブル）</em>のテーマで有名です。</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4拍子</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 ワルツ</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 揺れる拍子</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 変拍子（3+2）</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 音符の長さと拍の分割</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>1つの鼓動は、どう分けられる？</h4>
      <p>
        バスドラムが一定の拍を支える間に、奏者は拍をさらに細かく分けます（<strong>分割</strong>）。音符のすぐ右に<strong>付点</strong>を付けると、長さが半分だけ延び、「長い–短い」と弾むリズムになります。
      </p>
      <ul class="k-physics-list">
        <li><strong>全音符と2分音符：</strong>4拍または2拍続く、長く伸びる音。</li>
        <li><strong>4分音符：</strong>1拍ごとに1つ（<em>1 – 2 – 3 – 4</em>、ター）。</li>
        <li><strong>8分音符：</strong>1拍に均等に2つ（<em>1と – 2と</em>、タタ）。</li>
        <li><strong>3連符：</strong>1拍に均等に3つ（<em>タタタ – タタタ</em>）。</li>
        <li><strong>16分音符：</strong>1拍に4つ（<em>タカタカ</em>）。ファンクのグルーヴやトラップのハイハットの原動力です。</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ 4分音符（1×）</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ 8分音符（2×）</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ 3連符（3×）</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ 16分音符（4×）</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. リズムの輪</span>
        <span class="k-ratio-chip">9つの形 · 1拍</span>
      </div>
      <h4>同じ拍の上で、すべての分割を聴く</h4>
      <p>
        真ん中で4分音符の拍が続きます。外側の形をタップすると、次の拍からなめらかに切り替わります。<strong>自動めぐり</strong>をオンにすると、時計回りに順番に進みます。
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. グルーヴ、バックビート、スウィング</span>
        <span class="k-ratio-chip">表拍と裏拍</span>
      </div>
      <h4>同じ4/4拍子でも、ノリがまったく違うわけ</h4>
      <p>
        リズムがきっちり行進するか、思わず体が揺れるかは、アクセントの場所で決まります。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>行進とバックビート（2と4）</h5>
          <p><strong>1拍目と3拍目</strong>を強くすると、行進曲のようになります。スネアを<strong>2拍目と4拍目</strong>に移せば（<em>バックビート</em>）、ポップス、ロック、ソウルの始まりです！</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ 行進（1と3）</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ バックビート（2と4）</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>シンコペーションとスウィング／シャッフル</h5>
          <p><strong>シンコペーション</strong>は、強調を弱い裏拍（「と」）へずらします。<strong>スウィング</strong>では、8分音符が不均等に転がります（1:1ではなく、3連符のようなおよそ2:1）。</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ シンコペーションのグルーヴ</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ スウィングのノリ</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. ポリリズムと、曲を手がかりに</span>
        <span class="k-ratio-chip">3対2</span>
      </div>
      <h4>同時に動く2つの時計と、おなじみの曲</h4>
      <p>
        <strong>ポリリズム</strong>は、2つの違う拍の刻みを同時に重ねます。いちばん有名なのが<strong>3対2</strong>です（ウッドブロックが小節を3つに、バスドラムが同じ長さを均等に2つに分けます）。「物理と音」を思い出してください。音の高さでは、まったく同じ<code>3:2</code>の比率が完全5度です！
      </p>
      <div class="k-meta-box">
        <strong>忘れられない曲で拍子を覚える：</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4拍子：</strong>「ウィ・ウィル・ロック・ユー」（クイーン）•「ビリー・ジーン」（マイケル・ジャクソン）</li>
          <li><strong>3/4拍子：</strong>「ピアノ・マン」（ビリー・ジョエル）•ウィンナ・ワルツ</li>
          <li><strong>6/8拍子：</strong>「ナッシング・エルス・マターズ」（メタリカ）•「伝説のチャンピオン」（クイーン）</li>
          <li><strong>5/4拍子：</strong>「テイク・ファイヴ」（デイヴ・ブルーベック）•「スパイ大作戦」のテーマ</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ 「3対2」のポリリズムを聴く</button>
      </div>
    </article>
  `;
},
  ko: function renderRhythmReferenceHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 박과 박자</span>
        <span class="k-ratio-chip">박자</span>
      </div>
      <h4>모든 곡을 시간 속에서 묶어 주는 것</h4>
      <p>
        거의 모든 음악은 <strong>박 (비트)</strong>이라는 고른 맥박과 함께 숨 쉬어요. 박의 빠르기는 <strong>BPM</strong>(<em>beats per minute</em>, 1분 동안의 박의 수)으로 나타내요. <strong>박자</strong>는 박을 되풀이되는 마디로 묶어요. 가장 뚜렷이 느껴지는 것은 강세가 있는 <strong>첫 박 (센박)</strong>이에요.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4박자</strong>
          <span>한 마디에 4분음표 네 박(<strong>1</strong>–2–3–4)이에요. 팝, 록, 힙합, 펑크의 대부분을 받쳐요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4박자 (왈츠)</strong>
          <span>한 마디에 4분음표 세 박(<strong>1</strong>–2–3)이에요. 빙글빙글 도는 느낌이에요(<em>“아름답고 푸른 도나우”</em>, <em>“Piano Man”</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8박자 (겹박자)</strong>
          <span>8분음표 여섯 개를 세 개씩 두 물결로 묶어요(<strong>1</strong>-2-3-<strong>4</strong>-5-6). 크게 흔들리는 발라드에 자주 나와요(<em>“Nothing Else Matters”</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4박자 (홀수 박자)</strong>
          <span>3 + 2(또는 2 + 3)의 고르지 않은 묶음이에요. 데이브 브루벡의 재즈 명곡 <em>“Take Five”</em>와 <em>“미션 임파서블”</em> 주제곡으로 유명해요.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4박자</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 왈츠</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 흔들리는 박자</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 홀수 박자 (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 음길이와 박 나누기</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>맥박 하나를 어떻게 나눌까요?</h4>
      <p>
        베이스드럼이 고른 박을 받치는 동안 연주자는 박을 더 잘게 나눠요(<strong>분할</strong>). 음표 바로 오른쪽에 <strong>점</strong>을 찍으면 길이가 절반만큼 늘어나서 ‘긴–짧은’ 하고 튀는 리듬이 돼요.
      </p>
      <ul class="k-physics-list">
        <li><strong>온음표와 2분음표:</strong> 네 박이나 두 박 동안 이어지는 긴 음.</li>
        <li><strong>4분음표:</strong> 한 박에 하나씩 (<em>1 – 2 – 3 – 4</em>, 타).</li>
        <li><strong>8분음표:</strong> 한 박에 고르게 둘 (<em>1& – 2&</em>, 티티).</li>
        <li><strong>셋잇단음표:</strong> 한 박에 고르게 셋 (<em>트리올라 – 트리올라</em>).</li>
        <li><strong>16분음표:</strong> 한 박에 넷 (<em>티리티리</em>). 펑크 그루브와 트랩 하이햇의 원동력이에요.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ 4분음표 (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ 8분음표 (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ 셋잇단음표 (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ 16분음표 (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 리듬 바퀴</span>
        <span class="k-ratio-chip">9가지 모양 · 한 박</span>
      </div>
      <h4>같은 박 위에서 모든 분할 듣기</h4>
      <p>
        가운데에서 4분음표 박이 이어져요. 바깥쪽 모양을 누르면 다음 박부터 매끄럽게 바뀌어요. <strong>자동으로 돌기</strong>를 켜면 시계 방향으로 차례차례 넘어가요.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. 그루브, 백비트, 스윙</span>
        <span class="k-ratio-chip">정박과 엇박</span>
      </div>
      <h4>같은 4/4박자인데도 느낌이 전혀 다른 까닭</h4>
      <p>
        리듬이 똑바로 행진할지 저절로 몸이 흔들릴지는 강세의 자리로 정해져요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>행진곡과 백비트 (2와 4)</h5>
          <p><strong>1박과 3박</strong>을 세게 하면 행진곡 같아요. 스네어를 <strong>2박과 4박</strong>으로 옮기면(<em>백비트</em>) 팝, 록, 소울이 시작돼요!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ 행진곡 (1과 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ 백비트 (2와 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>당김음과 스윙 / 셔플</h5>
          <p><strong>당김음</strong>은 강세를 여린 엇박(‘&’)으로 옮겨요. <strong>스윙</strong>에서는 8분음표가 고르지 않게 굴러가요(1:1이 아니라 셋잇단음표처럼 대략 2:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ 당김음 그루브</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ 스윙 느낌</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. 폴리리듬, 그리고 노래로 외우기</span>
        <span class="k-ratio-chip">3 대 2</span>
      </div>
      <h4>동시에 가는 시계 두 개와 익숙한 노래</h4>
      <p>
        <strong>폴리리듬</strong>은 서로 다른 박의 나눔 두 가지를 동시에 겹쳐요. 가장 유명한 것이 <strong>3 대 2</strong>예요(우드블록은 마디를 셋으로, 베이스드럼은 같은 길이를 고르게 둘로 나눠요). ‘물리와 소리’를 떠올려 보세요. 음높이에서는 똑같은 <code>3:2</code> 비율이 완전5도예요!
      </p>
      <div class="k-meta-box">
        <strong>잊을 수 없는 노래로 박자 외우기:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4박자:</strong> “We Will Rock You” (퀸) • “Billie Jean” (마이클 잭슨)</li>
          <li><strong>3/4박자:</strong> “Piano Man” (빌리 조엘) • 빈 왈츠</li>
          <li><strong>6/8박자:</strong> “Nothing Else Matters” (메탈리카) • “We Are the Champions” (퀸)</li>
          <li><strong>5/4박자:</strong> “Take Five” (데이브 브루벡) • “미션 임파서블” 주제곡</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ ‘3 대 2’ 폴리리듬 듣기</button>
      </div>
    </article>
  `;
},
  hu: function renderRhythmReferenceHTML_HU() {
  return `
    <!-- 1. Puls & Taktarten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Lüktetés és ütemfajták</span>
        <span class="k-ratio-chip">Metrum</span>
      </div>
      <h4>Mi tartja össze belülről a zenét</h4>
      <p>
        Szinte minden zenének van egyenletes szívverése, a <strong>lüktetés (beat)</strong>. Hogy milyen gyorsan ver, azt a <strong>BPM-ben megadott tempó</strong> (<em>beats per minute</em>, ütés percenként) mondja meg. Az <strong>ütemfajta</strong> visszatérő csoportokba foglalja ezeket az ütéseket – többnyire a hangsúlyos <strong>egyről</strong> ismered fel.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4-es ütem (az alapeset)</strong>
          <span>Ütemenként négy negyed (<strong>1</strong>–2–3–4). Szinte minden pop-, rock-, hiphop- és funkszám otthona.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4-es ütem (keringő)</strong>
          <span>Ütemenként három negyed (<strong>1</strong>–2–3). Lendületes, körbeforgó (<em>Kék Duna keringő</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8-os ütem (ringó)</strong>
          <span>Hat nyolcad két gyors hármas csoportban (<strong>1</strong>-2-3-<strong>4</strong>-5-6): ideális epikus balladákhoz (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4-es ütem (páratlan metrum)</strong>
          <span>3 + 2 (vagy 2 + 3) összetétele, a <em>Take Five</em> című jazzklasszikusból vagy a <em>Mission: Impossible</em> témájából ismerős. A váltakozó és páratlan ütemek a magyar népzenében és Bartóknál is otthonosak.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4-es ütem</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4-es keringő</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8-os ringó ütem</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4-es ütem (3+2)</button>
      </div>
    </article>

    <!-- 2. Notenwerte & Unterteilungen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Hangértékek és felosztások</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Hogyan osztható fel egyetlen szívdobbanás</h4>
      <p>
        Miközben a mély nagydob pontosan ugyanazt az alaplüktetést tartja, a közte lévő idő egyre finomabban osztható (<strong>felosztás, subdivision</strong>). A <strong>pontozás</strong> (pont a hangjegy után) pontosan a felével hosszabbítja meg a hang értékét – így születnek a jellegzetes „hosszú–rövid” (<em>tim-ri</em>) motívumok.
      </p>
      <ul class="k-physics-list">
        <li><strong>Egész- és félkották:</strong> zengő felületek, 4, illetve 2 ütésig tartanak (<em>tá-á</em> = félkotta).</li>
        <li><strong>Negyedek:</strong> ütésenként pontosan 1 hang (<em>1 – 2 – 3 – 4</em>, <em>tá</em>).</li>
        <li><strong>Nyolcadok:</strong> ütésenként 2 egyenletes hang (<em>1 és – 2 és</em>, <em>ti-ti</em>).</li>
        <li><strong>Triolák:</strong> 3 egyenletes hang ugyanannyi idő alatt (<em>tri-o-la</em>).</li>
        <li><strong>Tizenhatodok:</strong> ütésenként 4 gyors hang (<em>tiri-tiri</em>) – a funk és a rap-lábcinek motorja.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Negyedek (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Nyolcadok (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolák (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tizenhatodok (4×)</button>
      </div>
    </article>

    <!-- 3. Das Rhythmus-Rad (interaktiv) -->
    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. A ritmuskerék</span>
        <span class="k-ratio-chip">9 figura · 1 ütés</span>
      </div>
      <h4>Minden felosztás ugyanazon a lüktetésen</h4>
      <p>
        Középen az állandó negyedlüktetés fut. Koppints kívül egy figurára, hogy zökkenőmentesen ugyanarra a lüktetésre halld – vagy indítsd el az <strong>automatikus körutat</strong> az óramutató járása szerint.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <!-- 4. Backbeat, Synkope & Swing -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove és időzítés</span>
        <span class="k-ratio-chip">Onbeat és offbeat</span>
      </div>
      <h4>Miért groove-olhat ugyanaz a 4/4 egészen másként</h4>
      <p>
        Hogy egy darab mereven menetel-e, vagy azonnal bólogatásra csábít, az a hangsúlyok helyétől függ:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Induló és backbeat (2 és 4)</h5>
          <p>Ha a pergő az <strong>1-et és a 3-at</strong> hangsúlyozza, súlyos induló születik. Amint a pergő a <strong>2-re és a 4-re</strong> vándorol (<em>backbeat</em>), modern pop, rock és soul lesz belőle!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Induló (1 és 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 és 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Szinkópa és swing / shuffle</h5>
          <p>A <strong>szinkópa</strong> (<em>ti-tá-ti</em>) a hangsúlytalan „és”-re (offbeat) tolja a hangsúlyt. <strong>Swingnél</strong> a nyolcadokat egyenlőtlenül, rugalmasan játsszuk (1:1 helyett kb. 2:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Szinkópált groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swingérzet</button>
        </div>
      </div>
    </article>

    <!-- 5. Polyrhythmik & Song-Anker -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Poliritmus és dalok mint támpontok</span>
        <span class="k-ratio-chip">3 a 2 ellen</span>
      </div>
      <h4>Két idősík egyszerre + ismert dalpéldák</h4>
      <p>
        A <strong>poliritmusnál</strong> két ellentétes lüktetésrács rakódik egyszerre egymásra – leggyakrabban <strong>3 a 2 ellen</strong> (a fatömb 3-ig számol, miközben a nagydob ugyanannyi idő alatt 2 egyenletes ütést tesz). Emlékszel a hang fizikájára? Pontosan ugyanez a <code>3:2</code> arány hangközként tiszta kvintként szól!
      </p>
      <div class="k-meta-box">
        <strong>Jegyezd meg az ütemfajtákat ismert dalokkal:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> „We Will Rock You” (Queen) • „Billie Jean” (Michael Jackson)</li>
          <li><strong>3/4:</strong> „Piano Man” (Billy Joel) • klasszikus bécsi keringő</li>
          <li><strong>6/8:</strong> „Nothing Else Matters” (Metallica) • „We Are the Champions” (Queen)</li>
          <li><strong>5/4:</strong> „Take Five” (Dave Brubeck) • „Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ „3 a 2 ellen” poliritmus meghallgatása</button>
      </div>
    </article>
  `;
}
});
