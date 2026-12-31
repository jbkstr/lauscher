// Lauscher • Wissen – references/keys
"use strict";

registerRenderers("keys", {
  de: function(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Fundament</span>
        <span class="k-ratio-chip">Tonalität &amp; Vorzeichen</span>
      </div>
      <h4>Tonleiter vs. Tonart: Was macht eine Tonart aus?</h4>
      <p>
        Eine <strong>Tonleiter</strong> ist die reine Sortierung von Tönen nach ihrer Tonhöhe (z. B. C–D–E–F–G–A–H–C). Eine <strong>Tonart</strong> beschreibt dagegen das gesamte <em>musikalische Beziehungsgeflecht</em> rund um ein Zentrum: Sie legt fest, welcher Ton unser Ruhepol (<strong>Grundton / Tonika</strong>) ist, ob das Geschlecht <strong>Dur</strong> (große Terz, hell-offen) oder <strong>Moll</strong> (kleine Terz, ernst-tief) trägt und welche Töne durch <strong>Vorzeichen</strong> dauerhaft erhöht (♯) oder erniedrigt (♭) werden.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Warum braucht es überhaupt Vorzeichen?</strong>
          Jede Dur-Tonleiter verlangt exakt dieselben Abstände: <code>G – G – H – G – G – G – H</code> (Halbtöne zwischen 3–4 und 7–8). Starten wir statt auf C auf <code>G</code>, sitzt der 7. Ton <code>F</code> einen Halbton zu tief – erst das Vorzeichen <code>Fis (♯)</code> stellt den echten Leitton her.
        </div>
        <div class="physics-fact-item">
          <strong>Generalvorzeichen vs. Versetzungszeichen</strong>
          <strong>Generalvorzeichen</strong> stehen direkt hinter dem Notenschlüssel und gelten fürs ganze Stück (bestimmen also die Tonart). Ein lokales <strong>Versetzungszeichen</strong> im Takt gilt nur für diesen Ton in derselben Oktave und nur bis zum nächsten Taktstrich.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Visualisieren &amp; Anhören:</strong> Entdecke das interaktive Quintenzirkel-Rad mit Akkorden &amp; Modulationen.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Zum Quintenzirkel →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Die Logik des Quintenzirkels</span>
        <span class="k-ratio-chip">3:2 → 12 Zentren</span>
      </div>
      <h4>Warum sich alle 12 Tonarten im Kreis anordnen</h4>
      <p>
        Nach der Oktave (2:1) ist die <strong>reine Quinte (3:2)</strong> das stärkste akustische Verwandtschaftsverhältnis. Stapelt man immer neue Quinten übereinander (<code>C → G → D → A → E → H → Fis</code>), wandert man im <strong>Uhrzeigersinn</strong> des Quintenzirkels – bei jedem Schritt kommt ein einziges <strong>Kreuz (♯)</strong> hinzu. Wandert man rückwärts in Quarten (<code>C → F → B → Es → As → Des → Ges</code>), entsteht bei jedem Schritt ein neues <strong>Be (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Rechts herum: Kreuz-Tonarten (♯)</h5>
          <p><strong>Merkspruch Dur:</strong> <em>„Geh Du Alter Esel Hole Fisch“</em> (G, D, A, E, H, Fis).<br><strong>Reihenfolge der ♯:</strong> <code>fis – cis – gis – dis – ais – eis</code> (immer eine Quinte höher; das neueste ♯ ist stets der 7. Ton / Leitton!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Links herum: Be-Tonarten (♭)</h5>
          <p><strong>Merkspruch Dur:</strong> <em>„Frische Brötchen Essen Asse Des Gesangs“</em> (F, B, Es, As, Des, Ges).<br><strong>Reihenfolge der ♭:</strong> <code>b – es – as – des – ges – ces</code>. Trick: Das <strong>vorletzte ♭</strong> verrät direkt den Dur-Grundton!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagoreisches Komma &amp; Enharmonik:</strong> 12 reine Naturquinten (3:2) sind minimal höher als 7 Oktaven (ca. 23,46 Cent – das <em>Pythagoreische Komma</em>). Erst unsere heutige <strong>gleichstufige Stimmung</strong> verteilt diesen Winz-Fehler auf alle 12 Quinten, sodass <code>Fis-Dur</code> (6♯) und <code>Ges-Dur</code> (6♭) exakt denselben Tasten- und Klangort treffen.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Der komplette Tonarten-Atlas</h2>
    </div>

    <div class="k-filter-row" aria-label="Tonarten nach Vorzeichen filtern">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alle 12 Zentren</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / a (0 Vz.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kreuz (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Be (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; Parallele ${k.minorName}</h4>
          <p><strong>Vorzeichen:</strong> ${k.accidentalList}</p>
          <p><strong>Leitereigene Akkorde:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadenz ${k.majorName.split(" ")[0]}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName.split(" ")[0]} (Moll)</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Die 3 Moll-Varianten</span>
        <span class="k-ratio-chip">Warum Moll 3 Skalen hat</span>
      </div>
      <h4>Natürlich, Harmonisch &amp; Melodisch Moll (am Beispiel a-Moll)</h4>
      <p>
        Während Dur immer exakt eine Gestalt hat, arbeitet europäische Musik im Moll gleich mit drei Varianten. Der Grund ist der fehlende Halbton-Leitton von der 7. zur 8. Stufe im natürlichen Moll (<code>G → A</code> ist ein Ganzton und zieht schwächer als <code>Gis → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Natürliches (Reines) Moll:</strong> Benutzt strikt die Vorzeichen der parallelen Dur-Tonart (<code>a-h-c-d-e-f-g-a</code>). Weich, archaisch, volksliedhaft.</li>
        <li><strong>Harmonisches Moll:</strong> Erhöht die 7. Stufe (<code>g → gis</code>), damit auf der V. Stufe eine echte <strong>Dur-Dominante (E7)</strong> entsteht. Zwischen <code>f</code> und <code>gis</code> entsteht ein typisch dramatischer Anderthalbtonschritt.</li>
        <li><strong>Melodisches Moll:</strong> Glättet diesen Sprung für geschmeidige Gesangs- und Basslinien, indem aufwärts auch die 6. Stufe erhöht wird (<code>f → fis, g → gis</code>); klassisch geht es abwärts meist natürlich zurück. Im Jazz bleibt die erhöhte Form fest stehen.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Natürlich a-Moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonisch a-Moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodisch a-Moll</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Verwandtschaften &amp; Modulation</span>
        <span class="k-ratio-chip">Tonarten wechseln</span>
      </div>
      <h4>Wie Tonarten zusammenhängen und ineinander übergehen</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Paralleltonart (3 Halbtöne tiefer)</strong>
          Teilt exakt denselben Vorrat an Tönen und Vorzeichen: <code>C-Dur ↔ a-Moll</code>, <code>G-Dur ↔ e-Moll</code>. Der Übergang gelingt oft völlig unmerklich durch simple Schwerpunkt-Verlagerung.
        </div>
        <div class="physics-fact-item">
          <strong>Varianttonart (gleicher Grundton)</strong>
          Bleibt auf demselben Zentrum, wechselt aber Dur und Moll: <code>C-Dur ↔ c-Moll</code> (Unterschied: 3 Vorzeichen!). Starke emotionale Farbänderung (Aufhellung wie die „picardische Terz“ oder Eintrübung).
        </div>
        <div class="physics-fact-item">
          <strong>Quintverwandtschaft (Nachbarn im Zirkel)</strong>
          Tonarten genau links oder rechts im Zirkel (<code>C-Dur ↔ G-Dur</code> oder <code>F-Dur</code>) unterscheiden sich in nur einem einzigen Ton. Über gemeinsame Akkorde (z. B. <code>Am</code>) gelingen fließende Umdeutungs-Modulationen.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantik &amp; Direktrückung</strong>
          Sprünge um eine Terz (z. B. <code>C-Dur → As-Dur</code> oder <code>E-Dur</code>) tauschen viele Vorzeichen gleichzeitig aus und erzeugen Kinomagie. Eine <em>Rückung</em> (+1 oder +2 Halbtöne am Songende) steigert schlagartig Energie.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Variant C ↔ c</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantik C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponierende Instrumente &amp; Klang</span>
        <span class="k-ratio-chip">Praxis im Ensemble</span>
      </div>
      <h4>Warum Bläser andere Tonarten lesen als das Klavier</h4>
      <p>
        Während Klavier, Geige oder Querflöte <strong>in C (klingend)</strong> notieren, lesen viele Blasinstrumente transponiert, damit dieselbe Grifffolge auf unterschiedlich großen Bauformen denselben geschriebenen Ton bleibt:
      </p>
      <ul class="k-physics-list">
        <li><strong>B-Instrumente (Trompete, Klarinette, Tenorsaxophon):</strong> Ein geschriebenes <code>C</code> klingt wie ein klingendes <code>B (Bb)</code> – bei Trompete und Klarinette eine große Sekunde tiefer, beim Tenorsaxophon zusätzlich eine Oktave (große None). Klingt das Orchester in <code>B-Dur (2♭)</code>, liest der Trompeter bequem in <code>C-Dur (0 Vz.)</code>!</li>
        <li><strong>Es-Instrumente (Altsaxophon, Baritonsaxophon):</strong> Ein geschriebenes <code>C</code> klingt wie <code>Es (Eb)</code> (beim Altsaxophon eine große Sexte tiefer, beim Baritonsaxophon zusätzlich eine Oktave). Für klingendes <code>Es-Dur (3♭)</code> liest das Altsaxophon entspanntes <code>C-Dur</code>.</li>
        <li><strong>F-Instrumente (Waldhorn, Englischhorn):</strong> Ein geschriebenes <code>C</code> klingt als <code>F</code>, also eine reine Quinte tiefer als notiert.</li>
      </ul>
      <p class="k-tip"><strong>Klangcharakter von Tonarten:</strong> Vor der modernen gleichstufigen Stimmung klang jede Tonart durch leicht ungleiche Terzen und Quinten merklich anders (<em>Des-Dur samtig-weich</em>, <em>D-Dur strahlend</em>). Heute sind alle 12 Tonarten rechnerisch exakt gleich – ihren speziellen Charakter prägen aber weiterhin <strong>Stimm- und Instrumentenlagen</strong> (leere Saiten, Resonanzen und gewohnte Voicings).</p>
    </article>
  `;
},
  en: function renderKeysReferenceHTML_EN(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_EN
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_EN.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_EN.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Core Concept</span>
        <span class="k-ratio-chip">Tonality &amp; Key Signatures</span>
      </div>
      <h4>Scale vs. Key: What Actually Makes a Key?</h4>
      <p>
        A <strong>scale</strong> is just notes lined up in pitch order (e.g., C–D–E–F–G–A–B–C). A <strong>key</strong> describes the whole <em>magnetic gravity system</em> centered around a home note: it defines your resting point (<strong>Tonic / Root</strong>), your quality (bright <strong>Major</strong> vs. deep <strong>Minor</strong>), and which pitches stay raised (♯) or lowered (♭) via the <strong>key signature</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Why Do Key Signatures Exist?</strong>
          Every Major scale demands the exact same step formula: <code>W – W – H – W – W – W – H</code> (half steps between 3–4 and 7–8). Shift from C up to <code>G</code> and degree 7 (<code>F</code>) sits too low — raising it to <code>F#</code> restores the true leading tone.
        </div>
        <div class="physics-fact-item">
          <strong>Key Signatures vs. Accidentals</strong>
          <strong>Key signatures</strong> sit right next to the clef and apply throughout the entire piece. A local <strong>accidental</strong> inside a bar applies only until the barline for temporary harmonic color.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explore Visually &amp; By Ear:</strong> Open the interactive Circle of Fifths wheel with live chords &amp; modulations.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Open Circle of Fifths →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logic of the Circle of Fifths</span>
        <span class="k-ratio-chip">3:2 → 12 Key Centers</span>
      </div>
      <h4>Why All 12 Keys Arrange Cleanly Into a Clock</h4>
      <p>
        Right after the octave (2:1), the <strong>Perfect 5th (3:2)</strong> is the tightest harmonic bond in music. Step clockwise up by fifths (<code>C → G → D → A → E → B → F#</code>) and each key adds one new <strong>sharp (♯)</strong>. Step counter-clockwise by fourths (<code>C → F → Bb → Eb → Ab → Db → Gb</code>) and each step adds one new <strong>flat (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Clockwise: Sharp Keys (♯)</h5>
          <p><strong>Sharp Key Order:</strong> <em>G, D, A, E, B, F#</em>.<br><strong>Sharp Order:</strong> <code>F# – C# – G# – D# – A# – E#</code> (“<em>Father Charles Goes Down And Ends Battle</em>” — the newest sharp is always the 7th degree / leading tone!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Counter-Clockwise: Flat Keys (♭)</h5>
          <p><strong>Flat Key Order:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>.<br><strong>Flat Order:</strong> <code>Bb – Eb – Ab – Db – Gb – Cb</code> (“<em>Battle Ends And Down Goes Charles’s Father</em>”). Shortcut: the <strong>second-to-last flat</strong> names the Major tonic!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagorean Comma &amp; Enharmonics:</strong> Stacking 12 pure 3:2 fifths overshoots 7 octaves by ~23.5 cents (the <em>Pythagorean Comma</em>). Modern <strong>12-tone equal temperament</strong> distributes that sliver evenly across all 12 fifths so <code>F# Major</code> (6♯) and <code>Gb Major</code> (6♭) meet seamlessly on the exact same piano keys.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Complete 12-Key Atlas</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter keys by signature">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">All 12 Keys</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 Sig.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Sharps (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Flats (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; Relative ${k.minorName}</h4>
          <p><strong>Key Signature:</strong> ${k.accidentalList}</p>
          <p><strong>Diatonic Triads:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} Cadence</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. The 3 Flavors of Minor</span>
        <span class="k-ratio-chip">Why Minor Has 3 Scales</span>
      </div>
      <h4>Natural, Harmonic &amp; Melodic Minor (Shown in A Minor)</h4>
      <p>
        While Major keeps one crisp shape, minor music taps into three complementary forms because natural minor lacks a tight half-step leading tone up to tonic (<code>G → A</code> is a whole step, pulling gently rather than snapping like <code>G# → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Natural Minor (Aeolian):</strong> Uses the exact key signature of its relative major (<code>A–B–C–D–E–F–G–A</code>). Folky, natural, earthy.</li>
        <li><strong>Harmonic Minor:</strong> Raises the 7th degree (<code>G → G#</code>) so the V chord turns into a driving <strong>Major Dominant (E7)</strong>. Leaves an exotic 3-semitone jump between <code>F</code> and <code>G#</code>.</li>
        <li><strong>Melodic Minor:</strong> Smooths out that leap for fluid vocals and bass lines by raising the 6th too while ascending (<code>F → F#, G → G#</code>); classical lines often revert to natural minor coming back down, whereas jazz plays the raised scale both ways.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Natural A Minor</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonic A Minor</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodic A Minor</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Key Relationships &amp; Modulation</span>
        <span class="k-ratio-chip">Changing Keys</span>
      </div>
      <h4>How Keys Relate &amp; Pivot Smoothly Together</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relative Minor / Major (3 Semitones Apart)</strong>
          Share the exact same notes and key signature: <code>C Major ↔ A Minor</code>, <code>G Major ↔ E Minor</code>. Shifting emphasis feels effortless and natural.
        </div>
        <div class="physics-fact-item">
          <strong>Parallel Major / Minor (Same Root)</strong>
          Keep the identical root note while flipping Major and Minor color: <code>C Major ↔ C Minor</code> (3 flats apart!). Delivers dramatic mood shifts like the bright “Picardy Third.”
        </div>
        <div class="physics-fact-item">
          <strong>Closely Related (Circle Neighbors)</strong>
          Neighbors one step clockwise or counter-clockwise (<code>C Major ↔ G</code> or <code>F</code>) differ by just one pitch. Pivot chords (like <code>Am</code>) bridge them invisibly.
        </div>
        <div class="physics-fact-item">
          <strong>Chromatic Mediants &amp; Truck-Driver Shift</strong>
          Moving a 3rd apart (<code>C → Ab</code> or <code>E</code>) swaps many accidentals at once for instant movie magic — while a direct half- or whole-step key lift late in a chorus surges energy.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Parallel C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediant Shift C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transposing Instruments &amp; Key Color</span>
        <span class="k-ratio-chip">Ensemble Practice</span>
      </div>
      <h4>Why Horns Read Different Key Signatures Than Piano</h4>
      <p>
        While piano, strings, and flute read <strong>concert pitch (in C)</strong>, many winds transpose so identical written fingerings stay consistent across big and small horn sizes:
      </p>
      <ul class="k-physics-list">
        <li><strong>Bb Instruments (Trumpet, Clarinet, Tenor Sax):</strong> A written <code>C</code> sounds as concert <code>Bb</code> (a Major 2nd lower on trumpet and clarinet; tenor sax sounds an extra octave lower, a Major 9th). When the band plays in <code>Bb Major (2♭)</code>, trumpet reads clean <code>C Major (0 sig.)</code>!</li>
        <li><strong>Eb Instruments (Alto Sax, Bari Sax):</strong> A written <code>C</code> sounds as concert <code>Eb</code> (a Major 6th below on alto sax; bari sax sounds an extra octave lower). When the ensemble grooves in <code>Eb Major (3♭)</code>, alto sax breezes along in <code>C Major</code>.</li>
        <li><strong>F Instruments (French Horn, English Horn):</strong> A written <code>C</code> sounds a Perfect 5th lower on concert <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>Key “Personality”:</strong> Before modern equal temperament, unequal interval tuning gave every key its own distinct flavor (warm <em>Db</em>, dazzling <em>D</em>). Today all 12 keys share exact math — yet real instruments still color each key uniquely through open strings, horn acoustics, and comfortable vocal ranges.</p>
    </article>
  `;
},
  nl: function renderKeysReferenceHTML_NL(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_NL
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_NL.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_NL.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Kernconcept</span>
        <span class="k-ratio-chip">Tonaliteit &amp; voortekens</span>
      </div>
      <h4>Toonladder vs. toonsoort: wat maakt een toonsoort precies?</h4>
      <p>
        Een <strong>toonladder</strong> is simpelweg een reeks tonen op volgorde van toonhoogte (bijv. C–D–E–F–G–A–B–C). Een <strong>toonsoort</strong> beschrijft het hele <em>magnetische zwaartekrachtsysteem</em> rondom een thuistoon: het bepaalt je rustpunt (<strong>tonica / grondtoon</strong>), het karakter (helder <strong>majeur</strong> vs. diep <strong>mineur</strong>) en welke toonhoogten via de <strong>voortekening</strong> vast verhoogd (♯) of verlaagd (♭) blijven.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Waarom bestaan voortekens?</strong>
          Elke majeurtoonladder vereist exact dezelfde stappenformule: <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code> (hele en halve tonen; halve toonafstanden tussen 3–4 en 7–8). Verschuif je van C omhoog naar <code>G</code>, dan ligt de 7e trap (<code>F</code>) te laag — door die te verhogen naar <code>Fis</code> herstel je de echte leidtoon.
        </div>
        <div class="physics-fact-item">
          <strong>Vaste voortekens vs. toevallige voortekens</strong>
          <strong>Vaste voortekens</strong> staan direct naast de sleutel en gelden voor het hele stuk. Een <strong>toevallig voorteken</strong> in een maat geldt alleen tot aan de maatstreep, voor tijdelijke harmonische kleur.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Visueel &amp; op het gehoor verkennen:</strong> Open de interactieve kwintencirkel met live akkoorden &amp; modulaties.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Kwintencirkel openen →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logica van de kwintencirkel</span>
        <span class="k-ratio-chip">3:2 → 12 toonsoorten</span>
      </div>
      <h4>Waarom alle 12 toonsoorten netjes op een wijzerplaat passen</h4>
      <p>
        Direct na het octaaf (2:1) is de <strong>reine kwint (3:2)</strong> de sterkste harmonische verwantschap in de muziek. Ga met de klok mee in kwinten omhoog (<code>C → G → D → A → E → B → Fis</code>) en elke toonsoort krijgt er één nieuw <strong>kruis (♯)</strong> bij. Ga tegen de klok in via kwarten (<code>C → F → Bes → Es → As → Des → Ges</code>) en elke stap voegt één nieuwe <strong>mol (♭)</strong> toe.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Met de klok mee: toonsoorten met kruisen (♯)</h5>
          <p><strong>Volgorde van toonsoorten met kruisen:</strong> <em>G, D, A, E, B, Fis</em>.<br><strong>Volgorde van de kruisen:</strong> <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (ezelsbruggetje: „<em>Frisse Citroenen Geven Dorstige Apen Energie</em>“ — het nieuwste kruis is altijd de 7e trap / leidtoon!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Tegen de klok in: toonsoorten met mollen (♭)</h5>
          <p><strong>Volgorde van toonsoorten met mollen:</strong> <em>F, Bes, Es, As, Des, Ges</em>.<br><strong>Volgorde van de mollen:</strong> <code>Bes – Es – As – Des – Ges – Ces</code> (ezelsbruggetje: „<em>Beren Eten Appels Door Grote Citroenen</em>“). Vuistregel: de <strong>op één na laatste mol</strong> noemt de majeurtonica!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Komma van Pythagoras &amp; enharmoniek:</strong> Als je 12 reine 3:2-kwinten stapelt, kom je ~23,5 cent hoger uit dan 7 octaven (het <em>komma van Pythagoras</em>). De moderne <strong>12-toons gelijkzwevende stemming</strong> verdeelt dat kleine verschil gelijkmatig over alle 12 kwinten, zodat <code>Fis-majeur</code> (6♯) en <code>Ges-majeur</code> (6♭) naadloos op exact dezelfde pianotoetsen samenkomen.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Volledige atlas van de 12 toonsoorten</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter toonsoorten op voortekens">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alle 12 toonsoorten</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 voort.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kruisen (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Mollen (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; parallelle ${k.minorName}</h4>
          <p><strong>Voortekens:</strong> ${k.accidentalList}</p>
          <p><strong>Diatonische drieklanken:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} cadens</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. De 3 vormen van mineur</span>
        <span class="k-ratio-chip">Waarom mineur 3 toonladders heeft</span>
      </div>
      <h4>Natuurlijk, harmonisch &amp; melodisch mineur (in A-mineur)</h4>
      <p>
        Waar majeur één vaste vorm heeft, gebruikt mineurmuziek drie aanvullende vormen omdat natuurlijk mineur geen strakke halve-toons leidtoon naar de tonica heeft (<code>G → A</code> is een hele toonafstand, die zacht trekt in plaats van krachtig op te lossen zoals <code>Gis → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Natuurlijk mineur (eolisch):</strong> Gebruikt exact de voortekens van de parallelle majeurtoonsoort (<code>A–B–C–D–E–F–G–A</code>). Folk-achtig, natuurlijk, aards.</li>
        <li><strong>Harmonisch mineur:</strong> Verhoogt de 7e trap (<code>G → Gis</code>) zodat het V-akkoord een stuwende <strong>majeurdominant (E7)</strong> wordt. Dit laat een exotische sprong van 3 halve tonen achter tussen <code>F</code> en <code>Gis</code>.</li>
        <li><strong>Melodisch mineur:</strong> Strijkt die sprong glad voor vloeiende zang- en baslijnen door stijgend ook de 6e trap te verhogen (<code>F → Fis, G → Gis</code>); in klassieke muziek keert de toonladder dalend vaak terug naar natuurlijk mineur, terwijl jazz de verhoogde vorm heen en terug speelt.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Natuurlijk A-mineur</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonisch A-mineur</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodisch A-mineur</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Toonsoortverwantschap &amp; modulatie</span>
        <span class="k-ratio-chip">Van toonsoort wisselen</span>
      </div>
      <h4>Hoe toonsoorten samenhangen &amp; soepel in elkaar overgaan</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Parallelle mineur / majeur (3 halve tonen verschil)</strong>
          Delen exact dezelfde noten en voortekens: <code>C-majeur ↔ A-mineur</code>, <code>G-majeur ↔ E-mineur</code>. Het verleggen van het zwaartepunt voelt moeiteloos en natuurlijk.
        </div>
        <div class="physics-fact-item">
          <strong>Gelijknamige majeur / mineur (zelfde grondtoon)</strong>
          Behouden exact dezelfde grondtoon terwijl ze tussen majeur- en mineurkleur wisselen: <code>C-majeur ↔ C-mineur</code> (3 mollen verschil!). Zorgt voor dramatische stemmingswisselingen, zoals de heldere „Picardische terts“.
        </div>
        <div class="physics-fact-item">
          <strong>Nauwe verwantschap (buren op de kwintencirkel)</strong>
          Buren die één stap met de klok mee of tegen de klok in liggen (<code>C-majeur ↔ G</code> of <code>F</code>) verschillen slechts één toon. Spilakkoorden (zoals <code>Am</code>) verbinden ze ongemerkt.
        </div>
        <div class="physics-fact-item">
          <strong>Chromatische medianten &amp; schuifmodulatie</strong>
          Een sprong van een terts (<code>C → As</code> of <code>E</code>) wisselt veel voortekens tegelijk voor directe filmmagie — terwijl een directe verhoging met een halve of hele toon laat in een refrein voor een flinke energiestoot zorgt.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Gelijknamig C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantsprong C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponerende instrumenten &amp; toonsoortkleur</span>
        <span class="k-ratio-chip">Ensemblepraktijk</span>
      </div>
      <h4>Waarom blaasinstrumenten andere voortekens lezen dan de piano</h4>
      <p>
        Terwijl piano, strijkers en dwarsfluit in <strong>klinkende toonhoogte (in C)</strong> lezen, transponeren veel blaasinstrumenten zodat dezelfde genoteerde grepen consistent blijven bij grote en kleine maten:
      </p>
      <ul class="k-physics-list">
        <li><strong>Bes-instrumenten (trompet, klarinet, tenorsax):</strong> Een genoteerde <code>C</code> klinkt als een klinkende <code>Bes</code> (een grote secunde lager bij trompet en klarinet; tenorsax klinkt nog een octaaf lager, een grote none). Als de band in <code>Bes-majeur (2♭)</code> speelt, leest de trompet gewoon <code>C-majeur (0 voort.)</code>!</li>
        <li><strong>Es-instrumenten (altsax, baritonsax):</strong> Een genoteerde <code>C</code> klinkt als een klinkende <code>Es</code> (een grote sext lager bij altsax; baritonsax klinkt nog een octaaf lager). Als het ensemble groovet in <code>Es-majeur (3♭)</code>, speelt de altsax moeiteloos mee in <code>C-majeur</code>.</li>
        <li><strong>F-instrumenten (hoorn, althobo):</strong> Een genoteerde <code>C</code> klinkt een reine kwint lager als een klinkende <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>Toonsoort-„karakter“:</strong> Vóór de moderne gelijkzwevende stemming gaf ongelijkzwevende stemming elke toonsoort een eigen klankkleur (warm <em>Des</em>, stralend <em>D</em>). Tegenwoordig delen alle 12 toonsoorten exact dezelfde wiskunde — maar echte instrumenten geven elke toonsoort nog steeds een unieke kleur door open snaren, blaasakoestiek en comfortabele zangregisters.</p>
    </article>
  `;
},
  da: function renderKeysReferenceHTML_DA(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_DA
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_DA.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_DA.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Kernebegreb</span>
        <span class="k-ratio-chip">Tonalitet &amp; fortegn</span>
      </div>
      <h4>Skala vs. toneart: hvad gør egentlig en toneart?</h4>
      <p>
        En <strong>skala</strong> er simpelthen en række toner ordnet efter tonehøjde (f.eks. C–D–E–F–G–A–H–C). En <strong>toneart</strong> beskriver hele det <em>magnetiske tyngdekraftsystemet</em> rundt en hjemtone: den bestemmer dit hvilepunkt (<strong>tonika / grundtone</strong>), karakteren (lys <strong>dur</strong> vs. dyb <strong>mol</strong>) og hvilke toner som holdes fast hævet (♯) eller sænket (♭) gennem de <strong>faste fortegnene</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Hvorfor findes fortegn?</strong>
          I alle durskalaer er afstanden mellem trinnene <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code>. Der er en halvtone mellem trin 3 og 4 og mellem trin 7 og 8. Spil på de hvide tangenter fra <code>G</code> til G. Hæv nu det syvende trin fra <code>F</code> til <code>Fis</code>. Kan du høre, hvordan den nye ledetone leder op til G?
        </div>
        <div class="physics-fact-item">
          <strong>Faste fortegn vs. tilfældige fortegn</strong>
          <strong>Faste fortegn</strong> står lige ved nøglen og gælder gennem hele stykket. Et <strong>tilfældig fortegn</strong> inde i en takt gælder kun frem til taktstregen, for midlertidig harmonisk farve.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Udforsk visuelt &amp; på gehør:</strong> Åbn den interaktive kvintcirkel med akkorder &amp; modulationer.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Åbn kvintcirklen →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Kvintcirklens logik</span>
        <span class="k-ratio-chip">3:2 → 12 tonearter</span>
      </div>
      <h4>Hvorfor alle 12 tonearter passer perfekt på en urskive</h4>
      <p>
        Lige efter oktaven (2:1) er den <strong>rene kvinten (3:2)</strong> det stærkeste harmoniske slægtskabet i musikken. Gå med klokken i kvinter opad (<code>C → G → D → A → E → H → Fis</code>) så får hver toneart ét nyt <strong>kryds (♯)</strong>. Gå mod klokken i kvarter (<code>C → F → B → Es → As → Des → Ges</code>) så lægger hvert trin til én ny <strong>b (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Med klokken: krysstonearter (♯)</h5>
          <p><strong>Rækkefølge på krysstonearter:</strong> <em>G, D, A, E, H, Fis</em>.<br><strong>Rækkefølge på krydserne:</strong> <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (huskeregel: »<em>Ferske Citroner Giver Dejlig Aroma Efter Hinanden</em>« – det nyeste kryds er altid 7. trin / ledetonen!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mod klokken: b-tonearter (♭)</h5>
          <p><strong>Rækkefølge på b-tonearter:</strong> <em>F, B, Es, As, Des, Ges</em>.<br><strong>Rækkefølge på b-ene:</strong> <code>B – Es – As – Des – Ges – Ces</code> (huskeregel: »<em>Kun En Abe Danser Gerne Cha-cha</em>«). Tommelfingerregel: den <strong>næst sidste b-en</strong> giver dig durtonika!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagoræisk komma &amp; enharmonik:</strong> Stabler du 12 rene 3:2-kvinter, havner du ~23,5 cent højere end 7 oktaver (det <em>pythagoræiske kommaet</em>). Moderne <strong>12-toners ligesvævende stemning</strong> fordeler denne lille forskel jævnt over alle 12 kvinter, så <code>fis-dur</code> (6♯) og <code>ges-dur</code> (6♭) mødes sømløst på præcis de samme klavertangenter.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Fuldstændig atlas over de 12 tonearter</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrer tonearter efter fortegn">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alle 12 tonearter</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 fort.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kryds (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">B-er (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; parallel ${k.minorName}</h4>
          <p><strong>Fortegn:</strong> ${k.accidentalList}</p>
          <p><strong>Diatoniske treklange:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName}-kadence</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. De 3 molformer</span>
        <span class="k-ratio-chip">Hvorfor mol har 3 skalaer</span>
      </div>
      <h4>Ren, harmonisk &amp; melodisk mol (i a-mol)</h4>
      <p>
        Mens dur har én fast form, bruger molmusik tre udfyldende former fordi ren mol mangler en tæt halvtones ledetone til tonika (<code>G → A</code> er en heltone, som trækker blødt i stedet for at løse sig stærkt op som <code>Gis → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Ren mol (æolisk):</strong> Bruger præcis fortegnene til parallel-dur (<code>A–H–C–D–E–F–G–A</code>). Folkelig, naturlig, jordnær.</li>
        <li><strong>Harmonisk mol:</strong> Hæver 7. trin (<code>G → Gis</code>) så V-akkorden bliver en drivende <strong>durdominant (E7)</strong>. Dette efterlater et eksotisk spring på 3 halvtoner mellem <code>F</code> og <code>Gis</code>.</li>
        <li><strong>Melodisk mol:</strong> Glatter ud det spring for sangbare linjer ved også at hæve 6. trin opadgående (<code>F → Fis, G → Gis</code>); i klassisk musik går skalaen ofte tilbage til ren mol nedadgående, mens jazz spiller den hævede form begge veje.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Ren a-mol</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonisk a-mol</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodisk a-mol</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Toneartsslægtskab &amp; modulation</span>
        <span class="k-ratio-chip">Skifte toneart</span>
      </div>
      <h4>Hvordan tonearter hænger sammen &amp; glider over i hinanden</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Parallelmol / -dur (3 halvtoner væk)</strong>
          Deler præcis samme toner og fortegn: <code>c-dur ↔ a-mol</code>, <code>g-dur ↔ e-mol</code>. At flytte tyngdepunktet føles uanstrengt og naturlig.
        </div>
        <div class="physics-fact-item">
          <strong>Varianttoneart (samme grundtone)</strong>
          Beholder præcis samme grundtone mens den skifter mellem dur- og molfarve: <code>c-dur ↔ c-mol</code> (3 b-er i forskel!). Skaber dramatiske stemningsskifter, som den lyse »pikardiske tertsen«.
        </div>
        <div class="physics-fact-item">
          <strong>Nært slægtskab (naboer i kvintcirklen)</strong>
          Naboer ét trin med eller mod klokken (<code>c-dur ↔ G</code> eller <code>F</code>) skiller sig kun med én tone. Fællesakkorder (som <code>Am</code>) binder dem umærkelig sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Kromatiske medianter &amp; direkte skift</strong>
          Et tertsspring (<code>C → As</code> eller <code>E</code>) skifter mange fortegn på én gang for umiddelbar filmmagi – mens et direkte løft på én halvtone eller heltone sent i et omkvæd giver et kraftig energiløft.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Variant C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantspring C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponerende instrumenter &amp; toneartsfarve</span>
        <span class="k-ratio-chip">Ensemblepraksis</span>
      </div>
      <h4>Hvorfor blæseinstrumenter læser andre fortegn end klaveret</h4>
      <p>
        Mens klaver, strygere og tværfløjte læser i <strong>klingende tonehøjde (i C)</strong>, transponerer mange blæseinstrumenter så de samme noterede grebene fungerer ens på store og små størrelser:
      </p>
      <ul class="k-physics-list">
        <li><strong>B-instrumenter (trompet, klarinet, tenorsaxofon):</strong> En noteret <code>C</code> klinger som klingende <code>B</code> (en stor sekund lavere på trompet og klarinet; tenorsaxofon klinger endnu én oktav lavere, en stor none). Når bandet spiller i <code>b-dur (2♭)</code>, læser trompeten kun <code>c-dur (0 fort.)</code>!</li>
        <li><strong>Es-instrumenter (altsaxofon, barytonsaxofon):</strong> En noteret <code>C</code> klinger som klingende <code>Es</code> (en stor sekst lavere på altsaxofon; barytonsaxofon klinger endnu én oktav lavere). Når ensemblet grooves i <code>es-dur (3♭)</code>, spiller altsaxofonen uanstrengt med i <code>c-dur</code>.</li>
        <li><strong>F-instrumenter (valthorn, engelsk horn):</strong> En noteret <code>C</code> klinger en ren kvint lavere som klingende <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>Tonearts-»karakter«:</strong> Før moderne ligesvævende stemning gav forskellige temperaturer hver toneart sin egen farve (varm <em>Des</em>, strålende <em>D</em>). I dag deler alle 12 tonearter samme matematik – men ægte instrumenter giver stadig hver toneart sin egen farve gennem løse strenge, blæseakustik og behagelige sangregistre.</p>
    </article>
  `;
},
  no: function renderKeysReferenceHTML_NO(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_NO
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_NO.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_NO.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Kjernebegrep</span>
        <span class="k-ratio-chip">Tonalitet &amp; fortegn</span>
      </div>
      <h4>Skala vs. toneart: hva gjør egentlig en toneart?</h4>
      <p>
        En <strong>skala</strong> er rett og slett en rekke toner ordnet etter tonehøyde (f.eks. C–D–E–F–G–A–H–C). En <strong>toneart</strong> beskriver hele det <em>magnetiske tyngdekraftsystemet</em> rundt en hjemtone: den bestemmer hvilepunktet ditt (<strong>tonika / grunntone</strong>), karakteren (lys <strong>dur</strong> vs. dyp <strong>moll</strong>) og hvilke toner som holdes fast hevet (♯) eller senket (♭) gjennom de <strong>faste fortegnene</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Hvorfor finnes fortegn?</strong>
          Hver durskala krever nøyaktig samme trinnformel: <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code> (halvtone mellom 3–4 og 7–8). Flytter du fra C opp til <code>G</code>, ligger 7. trinn (<code>F</code>) for lavt – ved å heve den til <code>Fiss</code> gjenoppretter du den ekte ledetonen.
        </div>
        <div class="physics-fact-item">
          <strong>Faste fortegn vs. tilfeldige fortegn</strong>
          <strong>Faste fortegn</strong> står rett ved nøkkelen og gjelder gjennom hele stykket. Et <strong>tilfeldig fortegn</strong> inni en takt gjelder bare fram til taktstreken, for midlertidig harmonisk farge.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Utforsk visuelt &amp; på gehør:</strong> Åpne den interaktive kvintsirkelen med akkorder &amp; modulasjoner.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Åpne kvintsirkelen →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Kvintsirkelens logikk</span>
        <span class="k-ratio-chip">3:2 → 12 tonearter</span>
      </div>
      <h4>Hvorfor alle 12 tonearter passer perfekt på en urskive</h4>
      <p>
        Rett etter oktaven (2:1) er den <strong>rene kvinten (3:2)</strong> det sterkeste harmoniske slektskapet i musikken. Gå med klokken i kvinter oppover (<code>C → G → D → A → E → H → Fiss</code>) så får hver toneart ett nytt <strong>kryss (♯)</strong>. Gå mot klokken i kvarter (<code>C → F → B → Ess → Ass → Dess → Gess</code>) så legger hvert steg til én ny <strong>b (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Med klokken: krysstonearter (♯)</h5>
          <p><strong>Rekkefølge på krysstonearter:</strong> <em>G, D, A, E, H, Fiss</em>.<br><strong>Rekkefølge på kryssene:</strong> <code>Fiss – Ciss – Giss – Diss – Aiss – Eiss</code> (huskeregel: «<em>Ferske Citroner Gir Deilig Aroma Etter Hverandre</em>» – det nyeste krysset er alltid 7. trinn / ledetonen!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mot klokken: b-tonearter (♭)</h5>
          <p><strong>Rekkefølge på b-tonearter:</strong> <em>F, B, Ess, Ass, Dess, Gess</em>.<br><strong>Rekkefølge på b-ene:</strong> <code>B – Ess – Ass – Dess – Gess – Cess</code> (huskeregel: «<em>Bare En Ape Danser Gjerne Cha-cha</em>»). Tommelfingerregel: den <strong>nest siste b-en</strong> gir deg durtonikaen!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pytagoreisk komma &amp; enharmonikk:</strong> Stabler du 12 rene 3:2-kvinter, havner du ~23,5 cent høyere enn 7 oktaver (det <em>pytagoreiske kommaet</em>). Moderne <strong>12-toners likesvevende stemming</strong> fordeler denne lille forskjellen jevnt over alle 12 kvinter, så <code>Fiss-dur</code> (6♯) og <code>Gess-dur</code> (6♭) møtes sømløst på nøyaktig de samme pianotangentene.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Fullstendig atlas over de 12 toneartene</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrer tonearter etter fortegn">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alle 12 tonearter</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 fort.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kryss (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">B-er (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; parallell ${k.minorName}</h4>
          <p><strong>Fortegn:</strong> ${k.accidentalList}</p>
          <p><strong>Diatoniske treklanger:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName}-kadens</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. De 3 mollformene</span>
        <span class="k-ratio-chip">Hvorfor moll har 3 skalaer</span>
      </div>
      <h4>Ren, harmonisk &amp; melodisk moll (i a-moll)</h4>
      <p>
        Mens dur har én fast form, bruker mollmusikk tre utfyllende former fordi ren moll mangler en tett halvtones ledetone til tonika (<code>G → A</code> er en heltone, som trekker mykt i stedet for å løse seg sterkt opp som <code>Giss → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Ren moll (eolisk):</strong> Bruker nøyaktig fortegnene til parallell-dur (<code>A–H–C–D–E–F–G–A</code>). Folkelig, naturlig, jordnær.</li>
        <li><strong>Harmonisk moll:</strong> Hever 7. trinn (<code>G → Giss</code>) så V-akkorden blir en drivende <strong>durdominant (E7)</strong>. Dette etterlater et eksotisk sprang på 3 halvtoner mellom <code>F</code> og <code>Giss</code>.</li>
        <li><strong>Melodisk moll:</strong> Glatter ut det spranget for sangbare linjer ved også å heve 6. trinn oppadgående (<code>F → Fiss, G → Giss</code>); i klassisk musikk går skalaen ofte tilbake til ren moll nedadgående, mens jazz spiller den hevede formen begge veier.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Ren a-moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonisk a-moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodisk a-moll</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Toneartsslektskap &amp; modulasjon</span>
        <span class="k-ratio-chip">Skifte toneart</span>
      </div>
      <h4>Hvordan tonearter henger sammen &amp; glir over i hverandre</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Parallellmoll / -dur (3 halvtoner unna)</strong>
          Deler nøyaktig samme toner og fortegn: <code>C-dur ↔ a-moll</code>, <code>G-dur ↔ e-moll</code>. Å flytte tyngdepunktet føles uanstrengt og naturlig.
        </div>
        <div class="physics-fact-item">
          <strong>Varianttoneart (samme grunntone)</strong>
          Beholder nøyaktig samme grunntone mens den skifter mellom dur- og mollfarge: <code>C-dur ↔ c-moll</code> (3 b-er i forskjell!). Skaper dramatiske stemningsskifter, som den lyse «pikardiske tersen».
        </div>
        <div class="physics-fact-item">
          <strong>Nært slektskap (naboer i kvintsirkelen)</strong>
          Naboer ett steg med eller mot klokken (<code>C-dur ↔ G</code> eller <code>F</code>) skiller seg bare med én tone. Fellesakkorder (som <code>Am</code>) binder dem umerkelig sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Kromatiske medianter &amp; direkte skift</strong>
          Et terssprang (<code>C → Ass</code> eller <code>E</code>) bytter mange fortegn på én gang for umiddelbar filmmagi – mens et direkte løft på én halvtone eller heltone sent i et refreng gir et kraftig energiløft.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Variant C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantsprang C → Ass → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponerende instrumenter &amp; toneartsfarge</span>
        <span class="k-ratio-chip">Ensemblepraksis</span>
      </div>
      <h4>Hvorfor blåseinstrumenter leser andre fortegn enn pianoet</h4>
      <p>
        Mens piano, strykere og tverrfløyte leser i <strong>klingende tonehøyde (i C)</strong>, transponerer mange blåseinstrumenter så de samme noterte grepene fungerer likt på store og små størrelser:
      </p>
      <ul class="k-physics-list">
        <li><strong>B-instrumenter (trompet, klarinett, tenorsaksofon):</strong> En notert <code>C</code> klinger som klingende <code>B</code> (en stor sekund lavere på trompet og klarinett; tenorsaksofon klinger enda én oktav lavere, en stor none). Når bandet spiller i <code>B-dur (2♭)</code>, leser trompeten bare <code>C-dur (0 fort.)</code>!</li>
        <li><strong>Ess-instrumenter (altsaksofon, barytonsaksofon):</strong> En notert <code>C</code> klinger som klingende <code>Ess</code> (en stor sekst lavere på altsaksofon; barytonsaksofon klinger enda én oktav lavere). Når ensemblet groover i <code>Ess-dur (3♭)</code>, spiller altsaksofonen uanstrengt med i <code>C-dur</code>.</li>
        <li><strong>F-instrumenter (valthorn, engelsk horn):</strong> En notert <code>C</code> klinger en ren kvint lavere som klingende <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>Tonearts-«karakter»:</strong> Før moderne likesvevende stemming ga ulike temperaturer hver toneart sin egen farge (varm <em>Dess</em>, strålende <em>D</em>). I dag deler alle 12 tonearter samme matematikk – men ekte instrumenter gir fortsatt hver toneart sin egen farge gjennom løse strenger, blåseakustikk og behagelige sangregistre.</p>
    </article>
  `;
},
  fr: function renderKeysReferenceHTML_FR(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_FR.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Notion de base</span>
        <span class="k-ratio-chip">Tonalité &amp; Armures</span>
      </div>
      <h4>Gamme vs Tonalité : qu’est-ce qui fait vraiment une tonalité ?</h4>
      <p>
        Une <strong>gamme</strong> n’est qu’une liste ordonnée de hauteurs (ex. Do–Ré–Mi–Fa–Sol–La–Si–Do). Une <strong>tonalité</strong> décrit tout le <em>système de gravité magnétique</em> autour d’un foyer : elle fixe le point de repos (<strong>Tonique / Fondamentale</strong>), la couleur (<strong>Majeur</strong> lumineux vs <strong>Mineur</strong> profond) et les altérations permanentes à la clé via l’<strong>armure</strong> (♯ ou ♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Pourquoi existe-t-il des armures ?</strong>
          Chaque gamme majeure exige exactement le même schéma d’écarts : <code>T – T – ½T – T – T – T – ½T</code> (demi-tons entre 3–4 et 7–8). En partant de <code>Sol</code> au lieu de Do, le 7e degré (<code>Fa</code>) est trop bas — il faut l’élever en <code>Fa♯</code> pour retrouver la sensible !
        </div>
        <div class="physics-fact-item">
          <strong>Armure à la clé vs Altération accidentelle</strong>
          L’<strong>armure</strong> placée juste à côté de la clé s’applique à tout le morceau. Une <strong>altération accidentelle</strong> au milieu d’une mesure ne vaut que jusqu’à la barre de mesure suivante pour une nuance passagère.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explorer à l’œil &amp; à l’oreille :</strong> Ouvre la roue interactive du Cycle des quintes avec accords et modulations en direct.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Ouvrir le Cycle des quintes →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logique du Cycle des quintes</span>
        <span class="k-ratio-chip">3:2 → 12 Tonalités</span>
      </div>
      <h4>Pourquoi les 12 tonalités forment une horloge parfaite</h4>
      <p>
        Juste après l’octave (2:1), la <strong>Quinte juste (3:2)</strong> est le lien harmonique le plus fort en musique. Avance dans le sens horaire par quintes ascendantes (<code>Do → Sol → Ré → La → Mi → Si → Fa♯</code>) : chaque pas ajoute un nouveau <strong>dièse (♯)</strong>. Recule dans le sens antihoraire par quartes ascendantes (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Ré♭ → Sol♭</code>) : chaque pas ajoute un nouveau <strong>bémol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sens horaire : tonalités à dièses (♯)</h5>
          <p><strong>Ordre des tonalités :</strong> <em>Sol, Ré, La, Mi, Si, Fa♯</em>.<br><strong>Ordre des dièses :</strong> <code>Fa♯ – Do♯ – Sol♯ – Ré♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Ré La Mi Si</em> — le dernier dièse est toujours la sensible, un demi-ton sous la tonique !).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sens antihoraire : tonalités à bémols (♭)</h5>
          <p><strong>Ordre des tonalités :</strong> <em>Fa, Si♭, Mi♭, La♭, Ré♭, Sol♭</em>.<br><strong>Ordre des bémols :</strong> <code>Si♭ – Mi♭ – La♭ – Ré♭ – Sol♭ – Do♭</code> (<em>Si Mi La Ré Sol Do Fa</em>). Astuce : l’<strong>avant-dernier bémol</strong> nomme la tonalité majeure !</p>
        </div>
      </div>
      <p class="k-tip"><strong>Comma pythagoricien &amp; Enharmonie :</strong> Empiler 12 quintes pures 3:2 dépasse 7 octaves d’environ 23,5 cents (le <em>comma pythagoricien</em>). Le <strong>tempérament égal moderne</strong> répartit ce micro-écart sur les 12 quintes si bien que <code>Fa♯ majeur</code> (6♯) et <code>Sol♭ majeur</code> (6♭) coïncident exactement sur les mêmes touches du piano.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlas complet des 12 tonalités</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrer les tonalités par armure">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Les 12 tonalités</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 alt.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Dièses (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bémols (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; Relatif ${k.minorName}</h4>
      <p><strong>Armure :</strong> ${k.accidentalList}</p>
      <p><strong>Accords diatoniques :</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadence ${k.majorName.split(" ")[0]} maj.</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Les 3 visages du Mineur</span>
        <span class="k-ratio-chip">Pourquoi 3 gammes mineures</span>
      </div>
      <h4>Mineur naturel, harmonique &amp; mélodique (en La mineur)</h4>
      <p>
        Là où le majeur garde une forme unique, la musique en mineur utilise trois variantes complémentaires parce que le mineur naturel manque de sensible à un demi-ton sous la tonique (<code>Sol → La</code> fait un ton entier, moins incisif que <code>Sol♯ → La</code>) :
      </p>
      <ul class="k-physics-list">
        <li><strong>Mineur naturel (Éolien) :</strong> Reprend exactement l’armure de son relatif majeur (<code>La–Si–Do–Ré–Mi–Fa–Sol–La</code>). Folk, authentique et fluide.</li>
        <li><strong>Mineur harmonique :</strong> Rehausse le 7e degré (<code>Sol → Sol♯</code>) afin que le degré V devienne une vraie <strong>Dominante majeure (Mi7)</strong>. Laisse un intervalle expressif de 3 demi-tons entre <code>Fa</code> et <code>Sol♯</code>.</li>
        <li><strong>Mineur mélodique :</strong> Adoucit ce saut pour les chanteurs en haussant aussi le 6e degré à la montée (<code>Fa → Fa♯, Sol → Sol♯</code>) ; le classique redescend souvent en mineur naturel, tandis que le jazz conserve la forme relevée dans les deux sens.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ La mineur naturel</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ La mineur harmonique</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ La mineur mélodique</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Liens entre tonalités &amp; Modulations</span>
        <span class="k-ratio-chip">Changer de tonalité</span>
      </div>
      <h4>Comment les tonalités dialoguent &amp; modulent en douceur</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Ton relatif mineur / majeur (3 demi-tons d’écart)</strong>
          Partagent exactement les mêmes notes et la même armure : <code>Do majeur ↔ La mineur</code>, <code>Sol majeur ↔ Mi mineur</code>. Basculer d’un centre à l’autre paraît naturel et évident.
        </div>
        <div class="physics-fact-item">
          <strong>Ton homonyme majeur / mineur (Même tonique)</strong>
          Gardent la même tonique tout en inversant majeur et mineur : <code>Do majeur ↔ Do mineur</code> (3 bémols d’écart !). Offre des bascules théâtrales comme la célèbre « tierce picarde ».
        </div>
        <div class="physics-fact-item">
          <strong>Tonalités voisines (voisines du cycle)</strong>
          Les voisines à un cran horaire ou antihoraire (<code>Do majeur ↔ Sol</code> ou <code>Fa</code>) ne diffèrent que d’une seule note. Des accords pivots (comme <code>Lam</code>) assurent des transitions imperceptibles.
        </div>
        <div class="physics-fact-item">
          <strong>Médiantes chromatiques &amp; Modulation d’un ton</strong>
          Glisser d’une tierce (<code>Do → La♭</code> ou <code>Mi</code>) change plusieurs altérations d’un coup pour un effet grand écran immédiat — tandis qu’une montée directe d’un demi-ton ou d’un ton au dernier refrain décuple l’énergie.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Homonymes Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Médiante Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instruments transpositeurs &amp; Couleur des tons</span>
        <span class="k-ratio-chip">Pratique d’ensemble</span>
      </div>
      <h4>Pourquoi les vents ne lisent pas la même armure que le piano</h4>
      <p>
        Alors que piano, cordes et flûte lisent en <strong>ut (son réel)</strong>, de nombreux vents transposent afin que des doigtés identiques restent valables d’un modèle à l’autre :
      </p>
      <ul class="k-physics-list">
        <li><strong>Instruments en Si♭ (Trompette, Clarinette, Saxophone ténor) :</strong> Un <code>Do</code> écrit sonne comme un <code>Si♭</code> réel (une seconde majeure plus bas pour la trompette et la clarinette, une octave de plus – une neuvième majeure – pour le sax ténor). Quand le groupe joue en <code>Si♭ majeur (2♭)</code>, la trompette lit tranquillement en <code>Do majeur (0 altération)</code> !</li>
        <li><strong>Instruments en Mi♭ (Saxophone alto, Sax baryton) :</strong> Un <code>Do</code> écrit sonne comme un <code>Mi♭</code> réel (une sixte majeure en dessous pour le sax alto, une octave de plus pour le sax baryton). Quand l’ensemble joue en <code>Mi♭ majeur (3♭)</code>, le sax alto lit en <code>Do majeur</code>.</li>
        <li><strong>Instruments en Fa (Cor d’harmonie, Cor anglais) :</strong> Un <code>Do</code> écrit sonne une quinte juste plus bas sur un <code>Fa</code> réel.</li>
      </ul>
      <p class="k-tip"><strong>« Caractère » des tonalités :</strong> Avant le tempérament égal, les inégalités d’accordage donnaient à chaque tonalité un parfum propre (<em>Ré♭</em> velouté, <em>Ré</em> éclatant). Aujourd’hui, les 12 tons partagent les mêmes rapports mathématiques — mais les vrais instruments continuent de colorer chaque tonalité par leurs cordes à vide, leur perce acoustique et la tessiture vocale.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
},
  es: function renderKeysReferenceHTML_ES(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_ES.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Concepto básico</span>
        <span class="k-ratio-chip">Tonalidad &amp; armaduras</span>
      </div>
      <h4>Escala vs. tonalidad: ¿qué hace realmente una tonalidad?</h4>
      <p>
        Una <strong>escala</strong> no es más que una lista ordenada de alturas (p. ej., Do–Re–Mi–Fa–Sol–La–Si–Do). Una <strong>tonalidad</strong> describe todo el <em>sistema de gravedad magnética</em> alrededor de un centro: fija el punto de reposo (<strong>tónica / fundamental</strong>), el color (<strong>mayor</strong> luminoso vs. <strong>menor</strong> profundo) y las alteraciones permanentes mediante la <strong>armadura</strong> (♯ o ♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>¿Por qué existen las armaduras?</strong>
          Toda escala mayor exige exactamente el mismo esquema de distancias: <code>T – T – ½T – T – T – T – ½T</code> (semitonos entre 3–4 y 7–8). Si se parte de <code>Sol</code> en lugar de Do, el 7.º grado (<code>Fa</code>) queda demasiado bajo: ¡hay que subirlo a <code>Fa♯</code> para recuperar la sensible!
        </div>
        <div class="physics-fact-item">
          <strong>Armadura vs. alteración accidental</strong>
          La <strong>armadura</strong>, colocada justo al lado de la clave, se aplica a toda la pieza. Una <strong>alteración accidental</strong> en medio de un compás solo vale hasta la siguiente barra de compás, para un matiz pasajero.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explorar con la vista &amp; el oído:</strong> Abre la rueda interactiva del círculo de quintas con acordes y modulaciones en directo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Abrir el círculo de quintas →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Lógica del círculo de quintas</span>
        <span class="k-ratio-chip">3:2 → 12 tonalidades</span>
      </div>
      <h4>Por qué las 12 tonalidades forman un reloj perfecto</h4>
      <p>
        Justo después de la octava (2:1), la <strong>quinta justa (3:2)</strong> es el vínculo armónico más fuerte de la música. Avanza en el sentido de las agujas del reloj por quintas ascendentes (<code>Do → Sol → Re → La → Mi → Si → Fa♯</code>): cada paso añade un nuevo <strong>sostenido (♯)</strong>. Retrocede en sentido contrario por cuartas ascendentes (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): cada paso añade un nuevo <strong>bemol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horario: tonalidades con sostenidos (♯)</h5>
          <p><strong>Orden de las tonalidades:</strong> <em>Sol, Re, La, Mi, Si, Fa♯</em>.<br><strong>Orden de los sostenidos:</strong> <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Re La Mi Si</em>: ¡el último sostenido es siempre la sensible, un semitono por debajo de la tónica!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido antihorario: tonalidades con bemoles (♭)</h5>
          <p><strong>Orden de las tonalidades:</strong> <em>Fa, Si♭, Mi♭, La♭, Re♭, Sol♭</em>.<br><strong>Orden de los bemoles:</strong> <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si Mi La Re Sol Do Fa</em>). Truco: ¡el <strong>penúltimo bemol</strong> da nombre a la tonalidad mayor!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Coma pitagórica &amp; enarmonía:</strong> Apilar 12 quintas puras 3:2 supera 7 octavas en unos 23,5 cents (la <em>coma pitagórica</em>). El <strong>temperamento igual moderno</strong> reparte esa microdiferencia entre las 12 quintas, de modo que <code>Fa♯ mayor</code> (6♯) y <code>Sol♭ mayor</code> (6♭) coinciden exactamente en las mismas teclas del piano.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlas completo de las 12 tonalidades</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrar las tonalidades por armadura">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Las 12 tonalidades</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 alt.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Sostenidos (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemoles (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; relativo ${k.minorName}</h4>
      <p><strong>Armadura:</strong> ${k.accidentalList}</p>
      <p><strong>Acordes diatónicos:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadencia ${k.majorName.split(" ")[0]} may.</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Las 3 caras del menor</span>
        <span class="k-ratio-chip">Por qué hay 3 escalas menores</span>
      </div>
      <h4>Menor natural, armónica &amp; melódica (en La menor)</h4>
      <p>
        Mientras el mayor mantiene una forma única, la música en menor usa tres variantes complementarias porque al menor natural le falta una sensible a un semitono de la tónica (<code>Sol → La</code> es un tono entero, menos incisivo que <code>Sol♯ → La</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Menor natural (eólica):</strong> Toma exactamente la armadura de su relativo mayor (<code>La–Si–Do–Re–Mi–Fa–Sol–La</code>). Folk, auténtica y fluida.</li>
        <li><strong>Menor armónica:</strong> Eleva el 7.º grado (<code>Sol → Sol♯</code>) para que el grado V se convierta en una verdadera <strong>dominante mayor (Mi7)</strong>. Deja un intervalo expresivo de 3 semitonos entre <code>Fa</code> y <code>Sol♯</code>.</li>
        <li><strong>Menor melódica:</strong> Suaviza ese salto para los cantantes elevando también el 6.º grado al subir (<code>Fa → Fa♯, Sol → Sol♯</code>); la música clásica suele bajar de nuevo en menor natural, mientras que el jazz mantiene la forma elevada en ambos sentidos.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ La menor natural</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ La menor armónica</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ La menor melódica</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Relaciones entre tonalidades &amp; modulaciones</span>
        <span class="k-ratio-chip">Cambiar de tonalidad</span>
      </div>
      <h4>Cómo dialogan las tonalidades &amp; modulan con suavidad</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relativo menor / mayor (3 semitonos de distancia)</strong>
          Comparten exactamente las mismas notas y la misma armadura: <code>Do mayor ↔ La menor</code>, <code>Sol mayor ↔ Mi menor</code>. Pasar de un centro al otro resulta natural y evidente.
        </div>
        <div class="physics-fact-item">
          <strong>Homónimo mayor / menor (misma tónica)</strong>
          Mantienen la misma tónica pero intercambian mayor y menor: <code>Do mayor ↔ Do menor</code> (¡3 bemoles de diferencia!). Ofrece giros teatrales como la famosa «tercera de picardía».
        </div>
        <div class="physics-fact-item">
          <strong>Tonalidades vecinas (vecinas en el círculo)</strong>
          Las vecinas a un paso en sentido horario o antihorario (<code>Do mayor ↔ Sol</code> o <code>Fa</code>) solo difieren en una nota. Los acordes pivote (como <code>Lam</code>) aseguran transiciones imperceptibles.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantes cromáticas &amp; modulación de un tono</strong>
          Deslizarse una tercera (<code>Do → La♭</code> o <code>Mi</code>) cambia varias alteraciones de golpe para un efecto de pantalla grande inmediato, mientras que una subida directa de un semitono o un tono en el último estribillo multiplica la energía.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Homónimos Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediante Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instrumentos transpositores &amp; color de las tonalidades</span>
        <span class="k-ratio-chip">Práctica de conjunto</span>
      </div>
      <h4>Por qué los vientos no leen la misma armadura que el piano</h4>
      <p>
        Mientras que el piano, las cuerdas y la flauta leen en <strong>Do (sonido real)</strong>, muchos instrumentos de viento transportan para que las mismas digitaciones sirvan de un modelo a otro:
      </p>
      <ul class="k-physics-list">
        <li><strong>Instrumentos en Si♭ (trompeta, clarinete, saxofón tenor):</strong> Un <code>Do</code> escrito suena como un <code>Si♭</code> real (una segunda mayor más grave en trompeta y clarinete; en el saxo tenor, una octava más: una novena mayor). Cuando el grupo toca en <code>Si♭ mayor (2♭)</code>, ¡la trompeta lee tranquilamente en <code>Do mayor (0 alteraciones)</code>!</li>
        <li><strong>Instrumentos en Mi♭ (saxofón alto, saxo barítono):</strong> Un <code>Do</code> escrito suena como un <code>Mi♭</code> real (una sexta mayor por debajo en el saxo alto; en el barítono, una octava más). Cuando el conjunto toca en <code>Mi♭ mayor (3♭)</code>, el saxo alto lee en <code>Do mayor</code>.</li>
        <li><strong>Instrumentos en Fa (trompa, corno inglés):</strong> Un <code>Do</code> escrito suena una quinta justa más grave, como un <code>Fa</code> real.</li>
      </ul>
      <p class="k-tip"><strong>«Carácter» de las tonalidades:</strong> Antes del temperamento igual, las desigualdades de afinación daban a cada tonalidad un aroma propio (<em>Re♭</em> aterciopelado, <em>Re</em> brillante). Hoy las 12 tonalidades comparten las mismas proporciones matemáticas, pero los instrumentos reales siguen coloreando cada tonalidad con sus cuerdas al aire, su tubo acústico y la tesitura vocal.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
},
  it: function renderKeysReferenceHTML_IT(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_IT.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Concetto base</span>
        <span class="k-ratio-chip">Tonalità &amp; armature di chiave</span>
      </div>
      <h4>Scala vs. tonalità: che cosa fa davvero una tonalità?</h4>
      <p>
        Una <strong>scala</strong> non è altro che una lista ordinata di altezze (ad es. Do–Re–Mi–Fa–Sol–La–Si–Do). Una <strong>tonalità</strong> descrive l’intero <em>sistema di gravità magnetica</em> attorno a un centro: stabilisce il punto di riposo (<strong>tonica / fondamentale</strong>), il colore (<strong>maggiore</strong> luminoso vs. <strong>minore</strong> profondo) e le alterazioni permanenti tramite l’<strong>armatura di chiave</strong> (♯ o ♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Perché esistono le armature di chiave?</strong>
          Ogni scala maggiore richiede esattamente lo stesso schema di distanze: <code>T – T – S – T – T – T – S</code> (semitoni tra 3–4 e 7–8). Se si parte da <code>Sol</code> invece che da Do, il 7° grado (<code>Fa</code>) risulta troppo basso: bisogna alzarlo a <code>Fa♯</code> per ritrovare la sensibile!
        </div>
        <div class="physics-fact-item">
          <strong>Armatura di chiave vs. alterazione transitoria</strong>
          L’<strong>armatura di chiave</strong>, posta subito accanto alla chiave, vale per tutto il brano. Un’<strong>alterazione transitoria</strong> (accidentale) nel mezzo di una battuta vale solo fino alla stanghetta successiva, per una sfumatura passeggera.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Esplora con gli occhi &amp; l’orecchio:</strong> Apri la ruota interattiva del circolo delle quinte con accordi e modulazioni dal vivo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Apri il circolo delle quinte →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logica del circolo delle quinte</span>
        <span class="k-ratio-chip">3:2 → 12 tonalità</span>
      </div>
      <h4>Perché le 12 tonalità formano un orologio perfetto</h4>
      <p>
        Subito dopo l’ottava (2:1), la <strong>quinta giusta (3:2)</strong> è il legame armonico più forte della musica. Procedi in senso orario per quinte ascendenti (<code>Do → Sol → Re → La → Mi → Si → Fa♯</code>): ogni passo aggiunge un nuovo <strong>diesis (♯)</strong>. Procedi in senso antiorario per quarte ascendenti (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): ogni passo aggiunge un nuovo <strong>bemolle (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Senso orario: tonalità con i diesis (♯)</h5>
          <p><strong>Ordine delle tonalità:</strong> <em>Sol, Re, La, Mi, Si, Fa♯</em>.<br><strong>Ordine dei diesis:</strong> <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Re La Mi Si</em>: l’ultimo diesis è sempre la sensibile, un semitono sotto la tonica!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Senso antiorario: tonalità con i bemolli (♭)</h5>
          <p><strong>Ordine delle tonalità:</strong> <em>Fa, Si♭, Mi♭, La♭, Re♭, Sol♭</em>.<br><strong>Ordine dei bemolli:</strong> <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si Mi La Re Sol Do Fa</em>). Trucco: il <strong>penultimo bemolle</strong> dà il nome alla tonalità maggiore!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Comma pitagorico &amp; enarmonia:</strong> Impilare 12 quinte pure 3:2 supera 7 ottave di circa 23,5 cent (il <em>comma pitagorico</em>). Il <strong>temperamento equabile moderno</strong> distribuisce questa microdifferenza sulle 12 quinte, così <code>Fa♯ maggiore</code> (6♯) e <code>Sol♭ maggiore</code> (6♭) cadono esattamente sugli stessi tasti del pianoforte.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlante completo delle 12 tonalità</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtra le tonalità per armatura di chiave">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Tutte le 12 tonalità</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 alt.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Diesis (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemolli (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; relativa ${k.minorName}</h4>
      <p><strong>Armatura di chiave:</strong> ${k.accidentalList}</p>
      <p><strong>Accordi diatonici:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadenza ${k.majorName.split(" ")[0]} magg.</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. I 3 volti del minore</span>
        <span class="k-ratio-chip">Perché esistono 3 scale minori</span>
      </div>
      <h4>Minore naturale, armonica &amp; melodica (in La minore)</h4>
      <p>
        Mentre il maggiore mantiene un’unica forma, la musica in minore usa tre varianti complementari perché al minore naturale manca una sensibile a un semitono dalla tonica (<code>Sol → La</code> è un tono intero, meno incisivo di <code>Sol♯ → La</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Minore naturale (eolia):</strong> Riprende esattamente l’armatura della sua relativa maggiore (<code>La–Si–Do–Re–Mi–Fa–Sol–La</code>). Folk, autentica e scorrevole.</li>
        <li><strong>Minore armonica:</strong> Alza il 7° grado (<code>Sol → Sol♯</code>) così che il V grado diventi una vera <strong>dominante maggiore (Mi7)</strong>. Crea un intervallo espressivo di 3 semitoni tra <code>Fa</code> e <code>Sol♯</code>.</li>
        <li><strong>Minore melodica:</strong> Addolcisce quel salto per chi canta alzando anche il 6° grado in salita (<code>Fa → Fa♯, Sol → Sol♯</code>); la musica classica di solito scende di nuovo in minore naturale, mentre il jazz mantiene la forma alterata in entrambi i sensi.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ La minore naturale</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ La minore armonica</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ La minore melodica</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Relazioni tra tonalità &amp; modulazioni</span>
        <span class="k-ratio-chip">Cambiare tonalità</span>
      </div>
      <h4>Come dialogano le tonalità &amp; come modulano con naturalezza</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relativa minore / maggiore (3 semitoni di distanza)</strong>
          Condividono esattamente le stesse note e la stessa armatura di chiave: <code>Do maggiore ↔ La minore</code>, <code>Sol maggiore ↔ Mi minore</code>. Passare da un centro all’altro suona naturale e immediato.
        </div>
        <div class="physics-fact-item">
          <strong>Omonima maggiore / minore (stessa tonica)</strong>
          Mantengono la stessa tonica ma scambiano maggiore e minore: <code>Do maggiore ↔ Do minore</code> (3 bemolli di differenza!). Regala svolte teatrali come la celebre «terza piccarda».
        </div>
        <div class="physics-fact-item">
          <strong>Tonalità vicine (adiacenti sul circolo)</strong>
          Le vicine a un passo in senso orario o antiorario (<code>Do maggiore ↔ Sol</code> o <code>Fa</code>) differiscono per una sola nota. Gli accordi perno (come <code>Lam</code>) assicurano passaggi impercettibili.
        </div>
        <div class="physics-fact-item">
          <strong>Medianti cromatiche &amp; modulazione di un tono</strong>
          Scivolare di una terza (<code>Do → La♭</code> o <code>Mi</code>) cambia più alterazioni di colpo per un effetto cinematografico immediato, mentre una salita diretta di un semitono o di un tono nell’ultimo ritornello moltiplica l’energia.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Omonime Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediante Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Strumenti traspositori &amp; colore delle tonalità</span>
        <span class="k-ratio-chip">Pratica d’insieme</span>
      </div>
      <h4>Perché i fiati non leggono la stessa armatura del pianoforte</h4>
      <p>
        Mentre pianoforte, archi e flauto leggono in <strong>Do (suono reale)</strong>, molti strumenti a fiato traspositori sono costruiti così per permettere le stesse diteggiature da un taglio all’altro:
      </p>
      <ul class="k-physics-list">
        <li><strong>Strumenti in Si♭ (tromba, clarinetto, sax tenore):</strong> Un <code>Do</code> scritto suona come un <code>Si♭</code> reale (una seconda maggiore più grave per tromba e clarinetto; nel sax tenore un’ottava in più: una nona maggiore). Quando il gruppo suona in <code>Si♭ maggiore (2♭)</code>, la tromba legge tranquillamente in <code>Do maggiore (0 alterazioni)</code>!</li>
        <li><strong>Strumenti in Mi♭ (sax contralto, sax baritono):</strong> Un <code>Do</code> scritto suona come un <code>Mi♭</code> reale (una sesta maggiore sotto nel sax contralto; nel baritono un’ottava in più). Quando l’ensemble suona in <code>Mi♭ maggiore (3♭)</code>, il sax contralto legge in <code>Do maggiore</code>.</li>
        <li><strong>Strumenti in Fa (corno francese, corno inglese):</strong> Un <code>Do</code> scritto suona una quinta giusta più grave, come un <code>Fa</code> reale.</li>
      </ul>
      <p class="k-tip"><strong>«Carattere» delle tonalità:</strong> Prima del temperamento equabile, le disuguaglianze d’accordatura davano a ogni tonalità un sapore proprio (<em>Re♭</em> vellutato, <em>Re</em> brillante). Oggi le 12 tonalità condividono le stesse proporzioni matematiche, ma gli strumenti reali continuano a colorare ogni tonalità con le corde a vuoto, la risonanza del canneggio e la tessitura vocale.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
},
  pl: function renderKeysReferenceHTML_PL(circleFilter = "all") {
  const list = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_PL
    : KEYS_CIRCLE_DATA_PL.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Główna idea</span>
        <span class="k-ratio-chip">Tonacja i znaki przykluczowe</span>
      </div>
      <h4>Gama vs. tonacja: co właściwie tworzy tonację?</h4>
      <p>
        <strong>Gama</strong> to po prostu dźwięki ułożone po kolei (np. C–D–E–F–G–A–H–C). <strong>Tonacja</strong> opisuje cały <em>układ sił przyciągania</em> wokół głównego tonu: wyznacza punkt spoczynku (<strong>Tonikę</strong>), tryb (jasny <strong>dur</strong> lub głęboki <strong>moll</strong>) oraz to, które dźwięki są stale podwyższone (♯) lub obniżone (♭) przez <strong>znaki przykluczowe</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Dlaczego potrzebujemy znaków przykluczowych?</strong>
          Każdy dur wymaga tego samego wzoru kroków: <code>C – C – P – C – C – C – P</code> (półtony między III–IV i VII–VIII). Przenieś skalę z C do <code>G</code>, a VII stopień (<code>F</code>) okaże się za niski — trzeba podnieść go do <code>Fis</code>, by zachować ostry dźwięk prowadzący.
        </div>
        <div class="physics-fact-item">
          <strong>Znaki przykluczowe vs. przygodne</strong>
          <strong>Znaki przykluczowe</strong> stoją tuż za kluczem i obowiązują przez cały utwór (we wszystkich oktawach). <strong>Znak przygodny</strong> (przed konkretną nutą w takcie) działa tylko do najbliższej kreski taktowej dla chwilowego koloru.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Odkrywaj oczami i uszami:</strong> Otwórz interaktywne Koło kwintowe z akordami i modulacjami na żywo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Otwórz Koło kwintowe →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logika koła kwintowego</span>
        <span class="k-ratio-chip">3:2 → 12 centrów</span>
      </div>
      <h4>Dlaczego wszystkie 12 tonacji układają się w zegarową tarczę</h4>
      <p>
        Tuż po oktawie (2:1) najbliższą relacją jest <strong>kwinta czysta (3:2)</strong>. Idź zgodnie z ruchem wskazówek zegara kwintami w górę (<code>C → G → D → A → E → H → Fis</code>) — każdy krok dodaje jeden <strong>krzyżyk (♯)</strong>. Idź przeciwnie do wskazówek kwartami w górę (<code>C → F → B → Es → As → Des → Ges</code>) — co krok dochodzi jeden <strong>bemol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>W prawo: tonacje krzyżykowe (♯)</h5>
          <p><strong>Durowe:</strong> <em>G, D, A, E, H, Fis</em>.<br><strong>Kolejność krzyżyków:</strong> <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (każdy nowy krzyżyk to dokładnie VII dźwięk prowadzący nowej tonacji!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>W lewo: tonacje bemolowe (♭)</h5>
          <p><strong>Durowe:</strong> <em>F, B, Es, As, Des, Ges</em>.<br><strong>Kolejność bemoli:</strong> <code>B – Es – As – Des – Ges – Ces</code> (lustrzanie wspak!). Trik: <strong>przedostatni bemol</strong> nazywa tonikę durową.</p>
        </div>
      </div>
      <p class="k-tip"><strong>Komat pitagorejski i enharmonia:</strong> 12 czystych kwint 3:2 przekracza 7 oktaw o ~23,5 centa (<em>komat pitagorejski</em>). Współczesny <strong>strój równomiernie temperowany</strong> rozdziela tę różnicę po równo między wszystkie 12 kwint, dzięki czemu <code>Fis-dur</code> (6♯) i <code>Ges-dur</code> (6♭) lądują dokładnie na tych samych klawiszach.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Pełny atlas 12 tonacji</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtruj tonacje według znaków">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Wszystkie 12 tonacji</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / a (0 znaków)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Krzyżyki (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemole (♭)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} i równoległa ${k.minorName}</h4>
          <p><strong>Znaki przykluczowe:</strong> ${k.accidentalList}</p>
          <p><strong>Trójdźwięki diatoniczne:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadencja ${k.majorName}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Trzy odmiany skali molowej</span>
        <span class="k-ratio-chip">Dlaczego moll ma 3 gamy</span>
      </div>
      <h4>Moll naturalny, harmoniczny i melodyczny (na przykładzie a-moll)</h4>
      <p>
        Trybowi durowemu wystarcza jedna postać, a molowy ma trzy odmiany, ponieważ w molu naturalnym brakuje ostrego półtonowego dźwięku prowadzącego do toniki (<code>g → a</code> to cały ton, nie półton <code>gis → a</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Moll naturalny (eolski):</strong> Dziedziczy znaki po równoległym dur (<code>A–H–C–D–E–F–G–A</code>). Spokojny, ludowy, przejrzysty.</li>
        <li><strong>Moll harmoniczny:</strong> Podwyższa VII stopień (<code>G → Gis</code>), aby akord V stał się mocną <strong>durową dominantą (E7)</strong>. Między <code>F</code> i <code>Gis</code> powstaje przy tym egzotyczny skok o 3 półtony.</li>
        <li><strong>Moll melodyczny:</strong> Wygładza ten skok dla śpiewnej kantyleny i linii basu, podnosząc w ruchu w górę również VI stopień (<code>F → Fis, G → Gis</code>); w klasyce przy zejściu w dół wraca do naturalnego, w jazzie brzmi tak samo w obie strony.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ a-moll naturalny</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ a-moll harmoniczny</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ a-moll melodyczny</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Pokrewieństwo tonacji i modulacje</span>
        <span class="k-ratio-chip">Zmiana centrum</span>
      </div>
      <h4>Jak tonacje łączą się i płynnie przechodzą jedna w drugą</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Tonacje równoległe (odstęp tercji małej)</strong>
          Dzielą dokładnie ten sam zestaw dźwięków i znaków: <code>C-dur ↔ a-moll</code>, <code>G-dur ↔ e-moll</code>. Zmiana punktu odniesienia brzmi gładko i naturalnie.
        </div>
        <div class="physics-fact-item">
          <strong>Tonacje jednoimienne (wspólna tonika)</strong>
          Trzymają ten sam dźwięk główny, zmieniając tryb dur na moll lub odwrotnie: <code>C-dur ↔ c-moll</code> (różnica 3 bemoli!). Dają wyraziste kontrasty (jak jasna tercja pikardyjska).
        </div>
        <div class="physics-fact-item">
          <strong>Bliskie pokrewieństwo (sąsiedzi na kole)</strong>
          Sąsiedzi o jeden krok w lewo lub w prawo (<code>C ↔ G</code> lub <code>F</code>) różnią się zaledwie jedną nutą. Wspólne akordy (np. <code>Am</code>) stają się niewyczuwalnym mostem modulacji.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantowy przeskok i podniesienie o półton/ton</strong>
          Skok o tercję (<code>C → As</code> lub <code>E</code>) od razu wnosi filmowy efekt — a bezpośrednie podniesienie o półton lub cały ton w finałowym refrenie dodaje potężnej energii.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Jednoimienne C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Zwrot mediantowy C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instrumenty transponujące i charakter</span>
        <span class="k-ratio-chip">Praktyka orkiestrowa</span>
      </div>
      <h4>Dlaczego dęte w partyturze mają inne znaki przykluczowe niż fortepian</h4>
      <p>
        Podczas gdy fortepian, smyczki i flet czytają w <strong>stroju rzeczywistym (w C)</strong>, wiele instrumentów dętych transponuje zapis, aby chwyty palcowe pozostawały takie same niezależnie od wielkości instrumentu:
      </p>
      <ul class="k-physics-list">
        <li><strong>Instrumenty w B (trąbka, klarnet, saksofon tenorowy):</strong> Zapisane <code>C</code> brzmi w rzeczywistości jak <code>B</code> (trąbka i klarnet sekundę wielką niżej, saksofon tenorowy dodatkowo o oktawę – nonę wielką niżej). Gdy zespół gra w <code>B-dur (2♭)</code>, trąbka czyta czyste <code>C-dur (0 znaków)</code>!</li>
        <li><strong>Instrumenty w Es (saksofon altowy, saksofon barytonowy):</strong> Zapisane <code>C</code> brzmi jak <code>Es</code> (saksofon altowy sekstę wielką niżej, barytonowy dodatkowo o oktawę). Gdy zespół gra w <code>Es-dur (3♭)</code>, saksofon altowy czyta spokojnie białe <code>C-dur</code>.</li>
        <li><strong>Instrumenty w F (waltornia, rożek angielski):</strong> Zapisane <code>C</code> brzmi o kwintę czystą niżej, jako <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>„Charakter” tonacji:</strong> Przed strojem równomiernie temperowanym nierówne odstępy nadawały każdej tonacji własny smak (łagodne <em>Des-dur</em>, świąteczne <em>D-dur</em>). Dziś matematyka wszystkich 12 jest identyczna — lecz prawdziwe instrumenty wciąż barwią każdą tonację pustymi strunami, rezonansem czary i rejestrem głosu.</p>
    </article>
  `;
},
  cs: function renderKeysReferenceHTML_CS(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_CS
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_CS.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_CS.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Základ</span> <span class="k-ratio-chip">Tonalita a předznamenání</span>
      </div>
      <h4>Stupnice vs. tónina: co tvoří tóninu?</h4>
      <p>
        <strong>Stupnice</strong> je prosté seřazení tónů podle výšky (např. C–D–E–F–G–A–H–C). <strong>Tónina</strong> naproti tomu popisuje celou <em>síť hudebních vztahů</em> kolem jednoho centra: určuje, který tón je náš bod klidu (<strong>základní tón / tónika</strong>), jestli je tónorod <strong>dur</strong> (velká tercie, světlý a otevřený), nebo <strong>moll</strong> (malá tercie, vážný a hluboký), a které tóny <strong>předznamenání</strong> trvale zvyšuje (♯) nebo snižuje (♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Proč vůbec potřebujeme předznamenání?</strong> Každá durová stupnice vyžaduje přesně stejné vzdálenosti: <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code> (půltóny mezi 3–4 a 7–8). Když místo od C začneme od <code>G</code>, leží 7. tón <code>F</code> o půltón příliš nízko – skutečný citlivý tón vytvoří teprve <code>Fis (♯)</code>.
        </div>
        <div class="physics-fact-item">
          <strong>Předznamenání vs. posuvka v taktu</strong> <strong>Předznamenání</strong> stojí hned za notovým klíčem a platí pro celou skladbu (určuje tedy tóninu). Jednotlivá <strong>posuvka</strong> uvnitř taktu platí jen pro daný tón v téže oktávě a jen do nejbližší taktové čáry.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Podívej se a poslechni si:</strong> Objev interaktivní kvintový kruh s akordy a modulacemi.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Na kvintový kruh →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logika kvintového kruhu</span> <span class="k-ratio-chip">3:2 → 12 center</span>
      </div>
      <h4>Proč se všech 12 tónin řadí do kruhu</h4>
      <p>
        Po oktávě (2:1) je <strong>čistá kvinta (3:2)</strong> nejsilnější akustické příbuzenství. Když vrstvíš další a další kvinty (<code>C → G → D → A → E → H → Fis</code>), jdeš po kvintovém kruhu <strong>ve směru hodinových ručiček</strong> – při každém kroku přibude jediný <strong>křížek (♯)</strong>. Když jdeš zpátky po kvartách (<code>C → F → B → Es → As → Des → Ges</code>), při každém kroku přibude nové <strong>béčko (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Doprava: křížkové tóniny (♯)</h5>
          <p><strong>Pomůcka pro dur:</strong> <em>„Gustav Dnes Asi Elegantně Hraje Fis“</em> (G, D, A, E, H, Fis).<br><strong>Pořadí ♯:</strong> <code>fis – cis – gis – dis – ais – eis</code> (vždy o kvintu výš; nejnovější ♯ je vždy 7. stupeň, tedy citlivý tón!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Doleva: béčkové tóniny (♭)</h5>
          <p><strong>Pomůcka pro dur:</strong> <em>„František Brouká Es, As, Des i Ges“</em> (F, B, Es, As, Des, Ges).<br><strong>Pořadí ♭:</strong> <code>b – es – as – des – ges – ces</code>. Trik: <strong>předposlední ♭</strong> přímo prozradí základní tón durové tóniny!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagorejské koma a enharmonika:</strong> 12 čistých přirozených kvint (3:2) je nepatrně výš než 7 oktáv (asi o 23,46 centu – <em>pythagorejské koma</em>). Teprve naše dnešní <strong>rovnoměrně temperované ladění</strong> rozdělí tuto drobnou chybu na všech 12 kvint, takže <code>Fis dur</code> (6♯) a <code>Ges dur</code> (6♭) připadají na přesně stejné klávesy a znějí stejně.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Kompletní atlas tónin</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrovat tóniny podle předznamenání">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Všech 12 center</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / a (bez posuvek)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Křížky (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Béčka (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} a paralelní ${k.minorName}</h4>
          <p><strong>Předznamenání:</strong> ${k.accidentalList}</p>
          <p><strong>Akordy tóniny:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadence ${k.majorName.split(" (")[0]}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ Kadence ${k.minorName.split(" (")[0]}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Tři podoby moll</span> <span class="k-ratio-chip">Proč má moll 3 stupnice</span>
      </div>
      <h4>Přirozená, harmonická a melodická moll (na příkladu a moll)</h4>
      <p>
        Zatímco dur má vždy jedinou podobu, evropská hudba pracuje v moll hned se třemi. Důvodem je, že v přirozené moll chybí půltónový citlivý tón mezi 7. a 8. stupněm (<code>G → A</code> je celý tón a táhne slaběji než <code>Gis → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Přirozená moll (aiolská):</strong> Drží se přesně předznamenání paralelní durové tóniny (<code>a-h-c-d-e-f-g-a</code>). Měkká, starobylá, jako z lidové písně.</li>
        <li><strong>Harmonická moll:</strong> Zvyšuje 7. stupeň (<code>g → gis</code>), aby na V. stupni vznikla skutečná <strong>durová dominanta (E7)</strong>. Mezi <code>f</code> a <code>gis</code> vznikne typicky dramatický krok o jeden a půl tónu.</li>
        <li><strong>Melodická moll:</strong> Vyhlazuje tento skok pro pružné pěvecké a basové linky tím, že směrem nahoru zvyšuje i 6. stupeň (<code>f → fis, g → gis</code>); dolů se v klasice většinou vrací přirozená podoba. V jazzu zůstává zvýšená podoba v obou směrech.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Přirozená a moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonická a moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodická a moll</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Příbuznosti a modulace</span> <span class="k-ratio-chip">Změna tóniny</span>
      </div>
      <h4>Jak spolu tóniny souvisejí a jak do sebe přecházejí</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Paralelní tónina (o 3 půltóny níž)</strong> Sdílí přesně stejnou zásobu tónů i předznamenání: <code>C dur ↔ a moll</code>, <code>G dur ↔ e moll</code>. Přechod se často podaří úplně nepozorovaně, stačí přesunout těžiště.
        </div>
        <div class="physics-fact-item">
          <strong>Stejnojmenná tónina (stejný základní tón)</strong> Zůstává ve stejném centru, ale střídá dur a moll: <code>C dur ↔ c moll</code> (rozdíl: 3 posuvky!). Silná změna citové barvy (prosvětlení jako u „pikardské tercie“, nebo zakalení).
        </div>
        <div class="physics-fact-item">
          <strong>Kvintová příbuznost (sousedé v kruhu)</strong> Tóniny hned vlevo nebo vpravo v kruhu (<code>C dur ↔ G dur</code> nebo <code>F dur</code>) se liší jediným tónem. Přes společné akordy (např. <code>Am</code>) se daří plynulé modulace změnou jejich významu.
        </div>
        <div class="physics-fact-item">
          <strong>Terciová příbuznost a přímý posun</strong> Skoky o tercii (např. <code>C dur → As dur</code> nebo <code>E dur</code>) vymění mnoho posuvek najednou a vytvoří filmové kouzlo. Přímý <em>posun</em> o půltón nebo celý tón na konci písně skokem zvýší energii.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Stejnojmenné C ↔ c</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Terciově C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponující nástroje a zvuk</span> <span class="k-ratio-chip">Praxe v souboru</span>
      </div>
      <h4>Proč dechy čtou jiné tóniny než klavír</h4>
      <p>
        Zatímco klavír, housle nebo příčná flétna se zapisují <strong>in C (jak znějí)</strong>, mnoho dechových nástrojů čte transponovaně, aby tentýž hmat zůstal na různě velkých nástrojích tímtéž zapsaným tónem:
      </p>
      <ul class="k-physics-list">
        <li><strong>Nástroje in B (trubka, klarinet, tenorsaxofon):</strong> Zapsané <code>C</code> zní jako <code>B (Bb)</code> – u trubky a klarinetu o velkou sekundu níž, u tenorsaxofonu navíc o oktávu níž (velká nona). Když orchestr zní v <code>B dur (2♭)</code>, čte trumpetista pohodlně v <code>C dur (bez posuvek)</code>!</li>
        <li><strong>Nástroje in Es (altsaxofon, barytonsaxofon):</strong> Zapsané <code>C</code> zní jako <code>Es (Eb)</code> (u altsaxofonu o velkou sextu níž, u barytonsaxofonu navíc o oktávu níž). Pro znějící <code>Es dur (3♭)</code> čte altsaxofon pohodlné <code>C dur</code>.</li>
        <li><strong>Nástroje in F (lesní roh, anglický roh):</strong> Zapsané <code>C</code> zní jako <code>F</code>, tedy o čistou kvintu níž, než je zapsáno.</li>
      </ul>
      <p class="k-tip"><strong>Charakter tónin:</strong> Před moderním rovnoměrně temperovaným laděním zněla každá tónina díky lehce nestejným terciím a kvintám znatelně jinak (<em>Des dur sametově měkce</em>, <em>D dur zářivě</em>). Dnes je všech 12 tónin početně úplně stejných – jejich zvláštní charakter ale dál utvářejí <strong>polohy hlasů a nástrojů</strong> (prázdné struny, rezonance a zažité voicingy).</p>
    </article>
  `;
},
  tr: function renderKeysReferenceHTML_TR(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_TR.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Temel kavram</span>
        <span class="k-ratio-chip">Tonaliteler &amp; donanımlar</span>
      </div>
      <h4>Dizi vs. tonalite: Bir tonalite gerçekte ne yapar?</h4>
      <p>
        Bir <strong>dizi (gam)</strong> yalnızca sıralı bir nota listesidir (ör. Do–Re–Mi–Fa–Sol–La–Si–Do). Bir <strong>tonalite (ton)</strong> ise bir merkez etrafındaki tüm <em>manyetik çekim sistemini</em> tanımlar: dinginlik noktasını (<strong>tonik / kök ses</strong>), rengi (parlak <strong>majör</strong> vs. derin <strong>minör</strong>) ve <strong>donanım</strong> (♯ veya ♭) aracılığıyla kalıcı değiştiricileri belirler.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Donanımlar neden vardır?</strong>
          Her majör dizi birebir aynı aralık kalıbını gerektirir: <code>T – T – Y – T – T – T – Y</code> (yarım tonlar 3–4 ve 7–8 arasında). Do yerine <code>Sol</code>'den başlarsan 7. derece (<code>Fa</code>) fazla pes kalır: yeden sesi geri kazanmak için onu <code>Fa♯</code>'e yükseltmek gerekir!
        </div>
        <div class="physics-fact-item">
          <strong>Donanım vs. geçici değiştirici</strong>
          Anahtarın hemen yanına konan <strong>donanım</strong> tüm parça boyunca geçerlidir. Ölçü ortasındaki bir <strong>geçici değiştirici</strong> ise yalnızca o ölçü çizgisine kadar geçici bir renk katar.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Gözünle &amp; kulağınla keşfet:</strong> Canlı akorlar ve modülasyonlarla etkileşimli Beşliler Çemberi çarkını aç.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Beşliler Çemberini aç →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Beşliler Çemberinin mantığı</span>
        <span class="k-ratio-chip">3:2 → 12 tonalite</span>
      </div>
      <h4>12 tonalite neden kusursuz bir saat kadranı oluşturur?</h4>
      <p>
        Oktavdan (2:1) hemen sonra <strong>tam beşli (3:2)</strong> müzikteki en güçlü armonik bağdır. Saat yönünde çıkıcı beşlilerle ilerle (<code>Do → Sol → Re → La → Mi → Si → Fa♯</code>): her adım yeni bir <strong>diyez (♯)</strong> ekler. Saat yönünün tersinde çıkıcı dörtlülerle ilerle (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): her adım yeni bir <strong>bemol (♭)</strong> ekler.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Saat yönü: Diyezli tonaliteler (♯)</h5>
          <p><strong>Ton sırası:</strong> <em>Sol, Re, La, Mi, Si, Fa♯</em>.<br><strong>Diyez sırası:</strong> <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Re La Mi Si</em>: son diyez her zaman toniğin bir yarım ton altındaki yeden sestir!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Saat yönünün tersi: Bemollü tonaliteler (♭)</h5>
          <p><strong>Ton sırası:</strong> <em>Fa, Si♭, Mi♭, La♭, Re♭, Sol♭</em>.<br><strong>Bemol sırası:</strong> <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si Mi La Re Sol Do Fa</em>). İpucu: <strong>sondan bir önceki bemol</strong> majör tonun adını verir!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pisagor koması &amp; anarmoni:</strong> 12 saf 3:2 beşliyi üst üste koymak 7 oktavı yaklaşık 23,5 sent aşar (<em>Pisagor koması</em>). Modern <strong>eşit tampere sistem</strong> bu minik farkı 12 beşliye dağıtır; böylece <code>Fa♯ majör</code> (6♯) ve <code>Sol♭ majör</code> (6♭) piyanoda birebir aynı tuşlara düşer.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. 12 tonalitenin tam atlası</h2>
    </div>

    <div class="k-filter-row" aria-label="Tonaliteleri donanıma göre filtrele">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">12 tonalitenin tümü</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 değ.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Diyezler (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemoller (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; ilgili ${k.minorName}</h4>
      <p><strong>Donanım:</strong> ${k.accidentalList}</p>
      <p><strong>Diyatonik akorlar:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName.split(" ")[0]} majör kadansı</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Minörün 3 yüzü</span>
        <span class="k-ratio-chip">Neden 3 minör dizi var?</span>
      </div>
      <h4>Doğal, armonik &amp; melodik minör (La minörde)</h4>
      <p>
        Majör tek bir biçimde kalırken, minör müzik üç tamamlayıcı varyant kullanır; çünkü doğal minörde toniğin bir yarım ton altında bir yeden ses yoktur (<code>Sol → La</code> bir tam tondur, <code>Sol♯ → La</code> kadar keskin değildir):
      </p>
      <ul class="k-physics-list">
        <li><strong>Doğal minör (eolyen):</strong> İlgili majörünün donanımını birebir alır (<code>La–Si–Do–Re–Mi–Fa–Sol–La</code>). Folk, yalın ve akıcı.</li>
        <li><strong>Armonik minör:</strong> V. derece gerçek bir <strong>majör dominant (Mi7)</strong> olsun diye 7. dereceyi yükseltir (<code>Sol → Sol♯</code>). <code>Fa</code> ile <code>Sol♯</code> arasında ifadeli 3 yarım tonluk bir aralık doğurur.</li>
        <li><strong>Melodik minör:</strong> Şarkıcılar için o atlayışı yumuşatmak adına çıkışta 6. dereceyi de yükseltir (<code>Fa → Fa♯, Sol → Sol♯</code>); klasik müzik inişte genellikle doğal minöre dönerken caz her iki yönde de yükseltilmiş biçimi korur.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Doğal La minör</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Armonik La minör</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodik La minör</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Tonalite ilişkileri &amp; modülasyonlar</span>
        <span class="k-ratio-chip">Ton değiştirmek</span>
      </div>
      <h4>Tonaliteler nasıl iletişim kurar &amp; nasıl doğalca modüle olur?</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>İlgili minör / majör (3 yarım ton aralık)</strong>
          Birebir aynı notaları ve donanımı paylaşırlar: <code>Do majör ↔ La minör</code>, <code>Sol majör ↔ Mi minör</code>. Bir merkezden diğerine geçmek doğal ve pürüzsüz duyulur.
        </div>
        <div class="physics-fact-item">
          <strong>Paralel / adaş majör / minör (aynı tonik)</strong>
          Aynı toniği korur ama majör ve minörü değiştirirler: <code>Do majör ↔ Do minör</code> (3 bemol fark!). Ünlü «Pikardi üçlüsü» gibi teatral dönüşler sunar.
        </div>
        <div class="physics-fact-item">
          <strong>Yakın tonaliteler (çemberde komşu)</strong>
          Saat yönünde veya tersinde bir adım uzaktaki komşular (<code>Do majör ↔ Sol</code> veya <code>Fa</code>) yalnızca tek bir notada farklılaşır. Ortak (pivot) akorlar (<code>Lam</code> gibi) fark edilmeyen geçişler sağlar.
        </div>
        <div class="physics-fact-item">
          <strong>Kromatik mediyantlar &amp; tam ton modülasyonu</strong>
          Bir üçlü kaymak (<code>Do → La♭</code> veya <code>Mi</code>) birden fazla değiştiriciyi anında değiştirerek sinematik bir etki yaratır; son nakaratta yarım veya tam ton yukarı çıkmak ise enerjiyi katlar.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Adaş Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediyant Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transpoze çalgılar &amp; tonalite rengi</span>
        <span class="k-ratio-chip">Topluluk pratiği</span>
      </div>
      <h4>Üflemeliler neden piyanoyla aynı donanımı okumaz?</h4>
      <p>
        Piyano, yaylılar ve flüt <strong>Do (gerçek ses)</strong> okurken, pek çok transpoze üflemeli çalgı boyutlar arası aynı parmak düzenini korumak için şöyle tasarlanmıştır:
      </p>
      <ul class="k-physics-list">
        <li><strong>Si♭ çalgıları (trompet, klarnet, tenor saksafon):</strong> Yazılı bir <code>Do</code> gerçekte <code>Si♭</code> (trompet ve klarnette bir büyük ikili, tenor saksafonda bir oktav daha, yani büyük dokuzlu pes) tınlar. Grup <code>Si♭ majör (2♭)</code> çalarken trompet rahatça <code>Do majör (0 değiştirici)</code> okur!</li>
        <li><strong>Mi♭ çalgıları (alto saksafon, bariton saksafon):</strong> Yazılı bir <code>Do</code> gerçekte <code>Mi♭</code> (alto saksafonda bir büyük altılı, bariton saksafonda bir oktav daha pes) tınlar. Topluluk <code>Mi♭ majör (3♭)</code> çalarken alto saksafon <code>Do majör</code> okur.</li>
        <li><strong>Fa çalgıları (korno, korangle):</strong> Yazılı bir <code>Do</code> bir tam beşli pes, yani gerçek <code>Fa</code> tınlar.</li>
      </ul>
      <p class="k-tip"><strong>Tonalite «karakteri»:</strong> Eşit tampere sistemden önce akort eşitsizlikleri her tona ayrı bir tat veriyordu (kadifemsi <em>Re♭</em>, parlak <em>Re</em>). Bugün 12 ton aynı matematiksel oranları paylaşsa da gerçek çalgılar boş telleri, boru rezonansları ve ses aralıklarıyla her tonu hâlâ farklı renklendirir.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
},
  uk: function renderKeysReferenceHTML_UK(circleFilter = "all") {
  const list = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_UK
    : KEYS_CIRCLE_DATA_UK.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Головна ідея</span>
        <span class="k-ratio-chip">Тональність і знаки при ключі</span>
      </div>
      <h4>Гама vs. тональність: що насправді творить тональність?</h4>
      <p>
        <strong>Гама</strong> — це просто звуки по порядку висоти (напр. C–D–E–F–G–A–B–C). <strong>Тональність</strong> описує всю <em>систему магнітного тяжіння</em> довкола головного тону: вона визначає центр спокою (<strong>Тоніку</strong>), нахил (ясний <strong>мажор</strong> або глибокий <strong>мінор</strong>) і те, які звуки постійно підвищені (♯) чи понижені (♭) за допомогою <strong>ключових знаків</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Навіщо потрібні ключові знаки?</strong>
          Кожен мажор вимагає однакової формули кроків: <code>Т – Т – П – Т – Т – Т – П</code> (півтони між III–IV і VII–VIII). Перенеси гаму з До в <code>Соль (G)</code> — і VII ступінь (<code>F</code>) опиниться занизько, тож його підіймають до <code>F#</code> заради правильного ввідного тону.
        </div>
        <div class="physics-fact-item">
          <strong>Ключові знаки проти випадкових</strong>
          <strong>Ключові знаки</strong> стоять одразу біля ключа й діють на весь твір (у всіх октавах). <strong>Випадковий знак</strong> (біля окремої ноти в такті) діє лише до найближчої тактової риски для тимчасової барви.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Досліджуй візуально й на слух:</strong> Відкрий інтерактивне Кварто-квінтове коло з живими акордами та модуляціями.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Відкрити Кварто-квінтове коло →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Логіка кварто-квінтового кола</span>
        <span class="k-ratio-chip">3:2 → 12 центрів</span>
      </div>
      <h4>Чому всі 12 тональностей складаються в чіткий циферблат</h4>
      <p>
        Одразу після октави (2:1) найтіснішою спорідненістю є <strong>чиста квінта (3:2)</strong>. Рухайся за годинниковою стрілкою вгору по квінтах (<code>C → G → D → A → E → B → F#</code>) — кожен крок додає один <strong>дієз (♯)</strong>. Рухайся проти стрілки вгору по квартах (<code>C → F → Bb → Eb → Ab → Db → Gb</code>) — щокроку додається <strong>бемоль (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>За стрілкою: дієзні тональності (♯)</h5>
          <p><strong>Мажорні:</strong> <em>G, D, A, E, B, F#</em>.<br><strong>Порядок дієзів:</strong> <code>Фа♯ – До♯ – Соль♯ – Ре♯ – Ля♯ – Мі♯</code> (кожен новий дієз — це завжди VII ввідний ступінь нової тональності!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Проти стрілки: бемольні тональності (♭)</h5>
          <p><strong>Мажорні:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>.<br><strong>Порядок бемолів:</strong> <code>Сі♭ – Мі♭ – Ля♭ – Ре♭ – Соль♭ – До♭</code> (дзеркально назад!). Лайфхак: <strong>передостанній бемоль</strong> називає мажорну тоніку.</p>
        </div>
      </div>
      <p class="k-tip"><strong>Піфагорова кома та енгармонізм:</strong> 12 чистих квінт 3:2 перевищують 7 октав на ~23,5 цента (<em>піфагорова кома</em>). Сучасна <strong>рівномірна темперація</strong> рівно ділить цю різницю між усіма 12 квінтами, тож <code>Фа♯ мажор</code> (6♯) та <code>Соль♭ мажор</code> (6♭) сходяться на абсолютно тих самих клавішах.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Повний атлас 12 тональностей</h2>
    </div>

    <div class="k-filter-row" aria-label="Фільтрувати тональності за знаками">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Усі 12 тональностей</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 знаків)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Дієзи (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Бемолі (♭)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} і паралельний ${k.minorName}</h4>
          <p><strong>Знаки при ключі:</strong> ${k.accidentalList}</p>
          <p><strong>Діатонічні тризвуки:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Каданс ${k.majorName}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Три види мінору</span>
        <span class="k-ratio-chip">Чому в мінору 3 гами</span>
      </div>
      <h4>Натуральний, гармонічний і мелодичний мінор (на прикладі ля мінору)</h4>
      <p>
        Мажор обходиться однією формою, а мінор використовує аж три, бо в натуральному мінорі немає гострого півтонового ввідного тону до тоніки (<code>G → A</code> — цілий тон, тяжіє м’яко, а не як півтон <code>G# → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Натуральний мінор (еолійський):</strong> Бере рівно ті самі знаки, що й паралельний мажор (<code>A–B–C–D–E–F–G–A</code>). Природний, народний, прозорий.</li>
        <li><strong>Гармонічний мінор:</strong> Підвищує VII ступінь (<code>G → G#</code>), щоб акорд V став виразною <strong>мажорною домінантою (E7)</strong>. Водночас між <code>F</code> і <code>G#</code> виникає екзотичний стрибок у 3 півтони.</li>
        <li><strong>Мелодичний мінор:</strong> Згладжує цей стрибок для плавного співу й басових ліній, підвищуючи в русі вгору також і VI ступінь (<code>F → F#, G → G#</code>); у класиці при спуску повертається до натурального, а в джазі звучить незмінно вгору й униз.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Натуральний ля мінор</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Гармонічний ля мінор</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Мелодичний ля мінор</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Спорідненість тональностей і модуляції</span>
        <span class="k-ratio-chip">Зміна центру</span>
      </div>
      <h4>Як тональності поєднуються й плавно переходять одна в одну</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Паралельні тональності (різниця в малу терцію)</strong>
          Мають абсолютно спільний набір звуків і знаків: <code>До мажор ↔ Ля мінор</code>, <code>Соль мажор ↔ Мі мінор</code>. Зміна опори звучить природно й непомітно.
        </div>
        <div class="physics-fact-item">
          <strong>Однойменні тональності (спільна тоніка)</strong>
          Тримають той самий основний тон, змінюючи мажор на мінор чи навпаки: <code>До мажор ↔ До мінор</code> (різниця в 3 бемолі!). Дають потужні контрасти на кшталт світлої «пікардійської терції».
        </div>
        <div class="physics-fact-item">
          <strong>Близьке споріднення (сусіди по колу)</strong>
          Сусіди на один крок ліворуч чи праворуч (<code>C ↔ G</code> або <code>F</code>) різняться всього одним звуком. Спільні акорди (як <code>Am</code>) стають плавним містком модуляції.
        </div>
        <div class="physics-fact-item">
          <strong>Медіанти та зсув на півтон/тон</strong>
          Стрибок на терцію (<code>C → Ab</code> або <code>E</code>) миттєво оновлює фарби для кінематографічного ефекту — а прямий підйом на півтон чи тон у фінальному приспіві додає вибуху енергії.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Однойменні C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Медіантний зсув C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Транспонуючі інструменти й характер</span>
        <span class="k-ratio-chip">Практика в оркестрі</span>
      </div>
      <h4>Чому в духових у партитурі інші ключові знаки, ніж у фортепіано</h4>
      <p>
        Поки фортепіано, струнні та флейта читають ноти в <strong>незмінному строї (у C)</strong>, багато духових інструментів транспонуються, щоб аплікатура пальців лишалася однаковою на великих і малих різновидах інструмента:
      </p>
      <ul class="k-physics-list">
        <li><strong>Інструменти в Bb (труба, кларнет, тенор-саксофон):</strong> Написана <code>C</code> реально звучить як <code>Bb</code> (у труби й кларнета на велику секунду нижче, у тенор-саксофона ще на октаву нижче – на велику нону). Коли гурт грає в <code>Bb мажорі (2♭)</code>, труба читає чистий <code>До мажор (0 знаків)</code>!</li>
        <li><strong>Інструменти в Eb (альт-саксофон, баритон-саксофон):</strong> Написана <code>C</code> звучить як <code>Eb</code> (в альт-саксофона на велику сексту нижче, у баритон-саксофона ще на октаву нижче). Коли ансамбль у <code>Eb мажорі (3♭)</code>, альт-сакс вільно грає по білих нотах <code>C</code>.</li>
        <li><strong>Інструменти в F (валторна, англійський ріжок):</strong> Написана <code>C</code> звучить на чисту квінту нижче, як <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>«Характер» тональності:</strong> До появи рівномірної темперації нерівні інтервали дарували кожній тональності унікальний присмак (м’який <em>Ре♭</em>, святковий <em>Ре</em>). Сьогодні математика в усіх 12 однакова — та живі інструменти все одно забарвлюють кожну тональність відкритими струнами, акустикою розтрубів і вокальною теситурою.</p>
    </article>
  `;
},
  ur: function renderKeysReferenceHTML_UR(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_UR
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_UR.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_UR.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. بنیادی تصور</span>
        <span class="k-ratio-chip">ٹونالٹی اور کی سگنیچرز</span>
      </div>
      <h4>اسکیل بمقابلہ کلید (Key): کلید کیا چیز بناتی ہے؟</h4>
      <p>
        <strong>اسکیل</strong> محض سُروں کی ترتیب وار قطار ہے (جیسے C–D–E–F–G–A–B–C)۔ جبکہ <strong>کلید (Key)</strong> پورے <em>مقناطیسی کشش کے نظام</em> کو بیان کرتی ہے جو ایک گھر سُر (<strong>ٹانک</strong>) کے گرد گھومتا ہے، مزاج (روشن <strong>میجر</strong> یا گہرا <strong>مائنر</strong>) طے کرتا اور <strong>کی سگنیچر</strong> کے ذریعے شارپ/فلیٹ مقرر کرتا ہے۔
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>کی سگنیچر کیوں موجود ہیں؟</strong>
          ہر میجر اسکیل کا فارمولا ایک ہی ہے: <code>W – W – H – W – W – W – H</code>۔ اگر C کے بجائے <code>G</code> سے شروع کریں تو ساتواں سُر <code>F</code> نیچا پڑ جاتا ہے — اسے <code>F#</code> کرنے سے درست لیڈنگ ٹون بحال ہو جاتا ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>کی سگنیچر بمقابلہ عارضی علامت (Accidental)</strong>
          <strong>کی سگنیچر</strong> کلیف کے عین ساتھ لگ کر پورے ٹکڑے پر لاگو رہتی ہے، جبکہ بار کے اندر لگنے والی علامت صرف اس بار لائن تک رہتی ہے۔
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>بصری اور سماعتی طور پر دیکھیں:</strong> لائیو کورڈز اور ماڈیولیشن کے ساتھ انٹرایکٹو سرکل آف ففتھس کھولیں۔</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">سرکل آف ففتھس کھولیں ←</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. سرکل آف ففتھس کی منطق</span>
        <span class="k-ratio-chip">3:2 ← 12 مراکز</span>
      </div>
      <h4>بارہ کلیدیں گھڑی کی طرح صفائی سے کیوں جڑتی ہیں</h4>
      <p>
        آکٹیو کے بعد <strong>پرفیکٹ ففتھ (3:2)</strong> مضبوط ترین رشتہ ہے۔ گھڑی کی سمت چلیں (<code>C → G → D → A → E → B → F#</code>) تو ہر قدم پر ایک نیا <strong>شارپ (♯)</strong> شامل ہوتا ہے؛ الٹی سمت فورتھس میں چلیں (<code>C → F → Bb → Eb → Ab → Db → Gb</code>) تو ہر قدم پر ایک نیا <strong>فلیٹ (♭)</strong> جڑتا ہے۔
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>گھڑی کی سمت: شارپ کلیدیں (♯)</h5>
          <p><strong>ترتیب:</strong> <em>G, D, A, E, B, F#</em>۔<br><strong>شارپس کی ترتیب:</strong> <code>F# – C# – G# – D# – A# – E#</code> — آخری شارپ ہمیشہ ساتواں درجہ (لیڈنگ ٹون) ہوتا ہے!</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>الٹی سمت: فلیٹ کلیدیں (♭)</h5>
          <p><strong>ترتیب:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>۔<br><strong>فلیٹس کی ترتیب:</strong> <code>Bb – Eb – Ab – Db – Gb – Cb</code>۔ آسان گر: <strong>آخری سے پہلا فلیٹ</strong> میجر کلید کا نام ہوتا ہے!</p>
        </div>
      </div>
      <p class="k-tip"><strong>این ہارمونک ملاپ:</strong> جدید مساوی تقسیم میں <code>F# میجر</code> (6♯) اور <code>Gb میجر</code> (6♭) پیانو کی عین ایک ہی کنجیوں پر مل جاتے ہیں۔</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. تمام 12 کلیدوں کا مکمل نقشہ</h2>
    </div>

    <div class="k-filter-row" aria-label="علامتوں کے مطابق کلیدیں فلٹر کریں">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">تمام 12 کلیدیں</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 علامت)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">شارپس (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">فلیٹس (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} اور متوازی ${k.minorName}</h4>
          <p><strong>کی سگنیچر:</strong> ${k.accidentalList}</p>
          <p><strong>ڈایاٹونک ٹرائڈز:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} کیڈنس</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. مائنر کی 3 اقسام</span>
        <span class="k-ratio-chip">مائنر 3 اسکیلز کیوں رکھتا ہے</span>
      </div>
      <h4>نیچرل، ہارمونک اور میلوڈک مائنر (A مائنر میں مثال)</h4>
      <p>
        میجر ایک ہی شکل رکھتا ہے، مگر نیچرل مائنر میں ساتواں سُر ٹانک سے پورے قدم نیچے ہوتا ہے (<code>G → A</code>)، اس لیے تیز لیڈنگ ٹون بنانے کے لیے مائنر تین شکلیں اختیار کرتا ہے:
      </p>
      <ul class="k-physics-list">
        <li><strong>نیچرل مائنر (ایولین):</strong> متوازی میجر والی ہی علامتیں (<code>A–B–C–D–E–F–G–A</code>)۔ لوک اور فطری مزاج۔</li>
        <li><strong>ہارمونک مائنر:</strong> ساتویں درجے کو اٹھا کر (<code>G → G#</code>) مضبوط <strong>میجر ڈومیننٹ (E7)</strong> بناتا ہے، جس سے <code>F</code> اور <code>G#</code> کے بیچ 3 سیمی ٹون کی مشرقی چھلانگ آتی ہے۔</li>
        <li><strong>میلوڈک مائنر:</strong> چڑھتے وقت چھٹا سُر بھی اٹھا دیتا ہے (<code>F → F#, G → G#</code>) تاکہ دھن اور گائیکی بالکل رواں رہے۔</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ نیچرل A مائنر</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ ہارمونک A مائنر</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ میلوڈک A مائنر</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. کلیدوں کے رشتے اور ماڈیولیشن</span>
        <span class="k-ratio-chip">کلید بدلنا</span>
      </div>
      <h4>کلیدیں آپس میں کیسے جڑتی اور روانی سے بدلتی ہیں</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>نسبتی میجر/مائنر (3 سیمی ٹون کا فرق)</strong>
          عین ایک جیسے سُر اور علامتیں: <code>C میجر ↔ A مائنر</code>، <code>G میجر ↔ E مائنر</code>۔
        </div>
        <div class="physics-fact-item">
          <strong>متوازی میجر/مائنر (ایک ہی جڑ)</strong>
          ایک ہی بنیادی سُر پر میجر اور مائنر پلٹنا: <code>C میجر ↔ C مائنر</code> (3 فلیٹس کا فرق!)۔
        </div>
        <div class="physics-fact-item">
          <strong>قریبی پڑوسی (دائرے کے پڑوسی)</strong>
          ایک قدم دائیں یا بائیں پڑوسی (<code>C ↔ G</code> یا <code>F</code>) صرف ایک سُر کا فرق رکھتے ہیں — محور کورڈز (جیسے <code>Am</code>) ان میں مکھن کی طرح پل بناتے ہیں۔
        </div>
        <div class="physics-fact-item">
          <strong>کرومیٹک میڈینٹس اور سیمی ٹون لفٹ</strong>
          تھرڈ کے فاصلے (<code>C → Ab</code>) سے فلمی جادو ملتا ہے اور کورس کے آخر میں آدھا قدم اوپر جانا توانائی بڑھا دیتا ہے۔
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ متوازی C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ میڈینٹ تبدیلی C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. ٹرانسپوزنگ ساز اور کلید کا رنگ</span>
        <span class="k-ratio-chip">بینڈ مشق</span>
      </div>
      <h4>ونڈ ساز پیانو سے مختلف کی سگنیچر کیوں پڑھتے ہیں</h4>
      <p>
        پیانو اور بانسری <strong>کنسرٹ پِچ (C میں)</strong> پڑھتے ہیں، جبکہ بہت سے پھونک ساز ٹرانسپوز کرتے ہیں تاکہ مختلف سائز کے سازوں پر انگلیوں کی ترتیب ایک سی رہے:
      </p>
      <ul class="k-physics-list">
        <li><strong>Bb ساز (ٹرمپٹ، کلارنیٹ، ٹینر سیکس):</strong> لکھا ہوا <code>C</code> دراصل <code>Bb</code> بجتا ہے (ٹرمپٹ اور کلارنیٹ پر ایک پورا قدم نیچے، ٹینر سیکس پر اس سے بھی ایک آکٹیو نیچے)۔</li>
        <li><strong>Eb ساز (آلٹو اور بیریٹون سیکس):</strong> لکھا ہوا <code>C</code> کنسرٹ <code>Eb</code> بجتا ہے (آلٹو پر میجر سکستھ نیچے، بیریٹون پر اس سے بھی ایک آکٹیو نیچے)۔</li>
        <li><strong>F ساز (فرنچ ہارن):</strong> لکھا ہوا <code>C</code> پرفیکٹ ففتھ نیچے <code>F</code> بجتا ہے۔</li>
      </ul>
      <p class="k-tip"><strong>کلید کا «کردار»:</strong> جدید مساوی تقسیم میں تمام 12 کلیدوں کا ریاضی یکساں ہے، مگر کھلے تاروں اور انسانی گلے کی رینج کے باعث ہر کلید اب بھی اپنا خاص رنگ رکھتی ہے۔</p>
    </article>
  `;
},
  ar: function renderKeysReferenceHTML_AR(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_AR.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. المفهوم الأساسي</span>
        <span class="k-ratio-chip">المقامات ودليل المقام</span>
      </div>
      <h4>السلم مقابل المقام (Key): ماذا يفعل المقام فعلياً؟</h4>
      <p>
        <strong>السلم (Scale)</strong> هو مجرد قائمة مرتبة من النغمات (مثل C–D–E–F–G–A–B–C). أما <strong>المقام / الدرجة النغمية (Key)</strong> فيصف <em>نظام الجاذبية المغناطيسية</em> بأكمله حول مركز واحد: يحدد نقطة الاستقرار (<strong>درجة القرار / التونيك</strong>)، واللون (<strong>الكبير</strong> المشرق مقابل <strong>الصغير</strong> العميق)، وعلامات التحويل الثابتة (♯ أو ♭) عبر <strong>دليل المقام</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>لماذا يوجد دليل المقام؟</strong>
          يتطلب كل سلم كبير نمط المسافات نفسه تماماً: <code>W – W – H – W – W – W – H</code> (أنصاف الأبعاد بين 3–4 و7–8). إذا بدأت من <code>G</code> بدلاً من C، ستكون الدرجة السابعة (<code>F</code>) أخفض مما ينبغي: لذا يجب رفعها إلى <code>F♯</code> لاستعادة النغمة الحساسة!
        </div>
        <div class="physics-fact-item">
          <strong>دليل المقام مقابل علامات التحويل العارضة</strong>
          يوضع <strong>دليل المقام</strong> بجانب المفتاح مباشرة ويسري على القطعة كلها. أما <strong>علامة التحويل العارضة</strong> وسط المازورة فتمنح لوناً مؤقتاً ينتهي عند خط المازورة.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>استكشف بالعين والأذن:</strong> افتح عجلة دائرة الخامسات التفاعلية مع التآلفات الحية والانتقالات المقامية.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">افتح دائرة الخامسات →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. منطق دائرة الخامسات</span>
        <span class="k-ratio-chip">3:2 ← 12 مقاماً</span>
      </div>
      <h4>لماذا تشكّل المقامات الاثنا عشر قرص ساعة مثالياً؟</h4>
      <p>
        مباشرة بعد الأوكتاف (2:1)، تُعد <strong>الخامسة التامة (3:2)</strong> أقوى رابط هارموني في الموسيقى. تحرك مع عقارب الساعة بخامسات صاعدة (<code>C → G → D → A → E → B → F♯</code>): تضيف كل خطوة علامة <strong>دييز (♯)</strong> جديدة. وتحرك عكس عقارب الساعة برابعات صاعدة (<code>C → F → Bb → Eb → Ab → Db → Gb</code>): تضيف كل خطوة علامة <strong>بيمول (♭)</strong> جديدة.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>مع عقارب الساعة: مقامات الدييز (♯)</h5>
          <p><strong>ترتيب المقامات:</strong> <em>G, D, A, E, B, F♯</em>.<br><strong>ترتيب الدييز:</strong> <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (آخر دييز هو دائماً النغمة الحساسة أسفل درجة القرار بنصف بُعد!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>عكس عقارب الساعة: مقامات البيمول (♭)</h5>
          <p><strong>ترتيب المقامات:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>.<br><strong>ترتيب البيمول:</strong> <code>Bb – Eb – Ab – Db – Gb – Cb</code>. حيلة سريعة: <strong>البيمول قبل الأخير</strong> يمنحك اسم المقام الكبير!</p>
        </div>
      </div>
      <p class="k-tip"><strong>فاصلة فيثاغورس والترادف الإنهارموني:</strong> تكديس 12 خامسة صافية (3:2) يتجاوز 7 أوكتافات بنحو 23.5 سنتاً (<em>فاصلة فيثاغورس</em>). يوزّع <strong>التعديل المتساوي</strong> الحديث هذا الفارق الضئيل على الخامسات الـ 12، بحيث يلتقي <code>F♯ كبير</code> (6♯) و<code>Gb كبير</code> (6♭) على مفاتيح البيانو نفسها تماماً.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. الأطلس الكامل للمقامات الـ 12</h2>
    </div>

    <div class="k-filter-row" aria-label="تصفية المقامات حسب دليل المقام">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">جميع المقامات الـ 12</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 علامات)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">الدييز (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">البيمول (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} والنسبي ${k.minorName}</h4>
      <p><strong>دليل المقام:</strong> ${k.accidentalList}</p>
      <p><strong>التآلفات الدياتونية:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ قفلة ${k.majorName}</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. الأوجه الثلاثة للسلم الصغير</span>
        <span class="k-ratio-chip">لماذا توجد 3 سلالم صغيرة؟</span>
      </div>
      <h4>الصغير الطبيعي والهارموني واللحني (في A صغير)</h4>
      <p>
        بينما يحتفظ الكبير بصورة واحدة ثابتة، تستخدم الموسيقى في الصغير ثلاث صيغ متكاملة؛ لأن الصغير الطبيعي يفتقر إلى نغمة حساسة أسفل القرار بنصف بُعد (<code>G → A</code> بُعد كامل، ليس بحدة <code>G♯ → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>الصغير الطبيعي (الإيولي):</strong> يأخذ دليل مقام الكبير النسبي كما هو (<code>A–B–C–D–E–F–G–A</code>). شعبي، طبيعي، وسلس.</li>
        <li><strong>الصغير الهارموني:</strong> يرفع الدرجة السابعة (<code>G → G♯</code>) ليصبح تآلف الدرجة الخامسة <strong>مسيطرة كبيرة حقيقية (E7)</strong>، ويولّد قفزة تعبيرية من 3 أنصاف أبعاد بين <code>F</code> و<code>G♯</code>.</li>
        <li><strong>الصغير اللحني:</strong> لتليين تلك القفزة للمغنين، يرفع الدرجة السادسة أيضاً صعوداً (<code>F → F♯, G → G♯</code>)؛ وفي الكلاسيك غالباً ما يعود للصغير الطبيعي هبوطاً بينما يحتفظ الجاز بالصيغة المرفوعة في الاتجاهين.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ A صغير طبيعي</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ A صغير هارموني</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ A صغير لحني</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. علاقات المقامات والانتقالات (Modulations)</span>
        <span class="k-ratio-chip">تغيير المقام</span>
      </div>
      <h4>كيف تتواصل المقامات وتنتقل بسلاسة؟</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>الصغير / الكبير النسبي (بفارق 3 أنصاف أبعاد)</strong>
          يتقاسمان النغمات ودليل المقام نفسه: <code>C كبير ↔ A صغير</code>، <code>G كبير ↔ E صغير</code>. والانتقال من مركز إلى آخر يبدو طبيعياً وسلساً.
        </div>
        <div class="physics-fact-item">
          <strong>الكبير / الصغير الموازي (درجة القرار نفسها)</strong>
          يحتفظان بدرجة القرار نفسها مع تبديل الكبير والصغير: <code>C كبير ↔ C صغير</code> (بفارق 3 بيمولات!). يمنح تحولات درامية مثل «ثالثة بيكاردي» الشهيرة.
        </div>
        <div class="physics-fact-item">
          <strong>المقامات المتقاربة (الجيران في الدائرة)</strong>
          تختلف المقامات المجاورة بخطوة واحدة (<code>C كبير ↔ G</code> أو <code>F</code>) في نغمة واحدة فقط. وتتيح التآلفات المشتركة (المحورية مثل <code>Am</code>) انتقالات خفية سلسة.
        </div>
        <div class="physics-fact-item">
          <strong>الوسائط الكروماتية والانتقال ببُعد كامل</strong>
          الانتقال بمسافة ثالثة (<code>C → Ab</code> أو <code>E</code>) يبدّل عدة علامات تحويل دفعة واحدة لأثر سينمائي ساحر؛ أما الصعود بنصف بُعد أو بُعد كامل في اللازمة الأخيرة فيضاعف الطاقة.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ الموازي C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ وسيط كروماتي C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. الآلات الناقلة للطبقة ولون المقام</span>
        <span class="k-ratio-chip">ممارسة الفرق</span>
      </div>
      <h4>لماذا لا تقرأ آلات النفخ دليل المقام نفسه الذي يقرؤه البيانو؟</h4>
      <p>
        بينما يقرأ البيانو والوتريات والفلوت <strong>بدرجة C (الصوت الفعلي)</strong>، صُممت كثير من آلات النفخ الناقلة للطبقة للحفاظ على مواضع الأصابع نفسها عبر الأحجام المختلفة:
      </p>
      <ul class="k-physics-list">
        <li><strong>آلات Bb (الترومبيت، الكلارينيت، التينور ساكسفون):</strong> نغمة <code>C</code> المكتوبة تُسمع فعلياً <code>Bb</code> (أخفض بثانية كبيرة في الترومبيت والكلارينيت، وفي التينور ساكسفون أخفض بأوكتاف إضافي). عندما تعزف الفرقة في <code>Bb كبير (2♭)</code>، يقرأ الترومبيت بسهولة في <code>C كبير (0 علامات)</code>!</li>
        <li><strong>آلات Eb (الألتو ساكسفون، الباريتون ساكسفون):</strong> نغمة <code>C</code> المكتوبة تُسمع فعلياً <code>Eb</code> (أخفض بسادسة كبيرة في الألتو ساكسفون، وفي الباريتون ساكسفون أخفض بأوكتاف إضافي). وعندما تعزف الفرقة في <code>Eb كبير (3♭)</code>، يقرأ الألتو ساكسفون في <code>C كبير</code>.</li>
        <li><strong>آلات F (الهورن الفرنسي، الكورنو الإنجليزي):</strong> نغمة <code>C</code> المكتوبة تُسمع أخفض بخامسة تامة، أي <code>F</code> الفعلية.</li>
      </ul>
      <p class="k-tip"><strong>«شخصية» المقام:</strong> قبل التعديل المتساوي، كانت فروق الضبط تمنح كل مقام مذاقاً مستقلاً (دفء <em>Db</em>، بريق <em>D</em>). واليوم تتقاسم المقامات الـ 12 النسب الرياضية نفسها، لكن الآلات الحقيقية لا تزال تلوّن كل مقام بطريقتها عبر الأوتار المطلقة ورنين الأنابيب والمدى الصوتي.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
},
  sv: function renderKeysReferenceHTML_SV(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_SV
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_SV.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_SV.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Grunden</span>
        <span class="k-ratio-chip">Tonalitet &amp; förtecken</span>
      </div>
      <h4>Skala eller tonart: vad är det som gör en tonart?</h4>
      <p>
        En <strong>skala</strong> är bara toner sorterade efter tonhöjd (t.ex. C–D–E–F–G–A–B–C). En <strong>tonart</strong> beskriver däremot hela det <em>musikaliska nätverket</em> runt ett centrum: vilken ton som är vår vilopunkt (<strong>grundton / tonika</strong>), om tonkönet är <strong>dur</strong> (stor ters, ljust och öppet) eller <strong>moll</strong> (liten ters, allvarligt och djupt) och vilka toner som med <strong>förtecken</strong> alltid höjs (♯) eller sänks (♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Varför behövs förtecken över huvud taget?</strong> Varje durskala kräver exakt samma avstånd: <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code> (halvtoner mellan 3–4 och 7–8). Börjar vi på <code>G</code> i stället för C sitter den 7:e tonen <code>F</code> en halvton för lågt. Först förtecknet <code>Fiss (♯)</code> skapar den riktiga ledtonen.
        </div>
        <div class="physics-fact-item">
          <strong>Fasta och tillfälliga förtecken</strong> <strong>Fasta förtecken</strong> står direkt efter klaven och gäller hela stycket (de bestämmer alltså tonarten). Ett <strong>tillfälligt förtecken</strong> inne i takten gäller bara den tonen i samma oktav och bara till nästa taktstreck.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Se &amp; hör:</strong> Upptäck det interaktiva kvintcirkelhjulet med ackord &amp; modulationer.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Till kvintcirkeln →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logiken i kvintcirkeln</span>
        <span class="k-ratio-chip">3:2 → 12 centrum</span>
      </div>
      <h4>Varför alla 12 tonarter ordnar sig i en cirkel</h4>
      <p>
        Efter oktaven (2:1) är den <strong>rena kvinten (3:2)</strong> det starkaste akustiska släktskapet. Staplar man nya kvinter ovanpå varandra (<code>C → G → D → A → E → B → Fiss</code>) vandrar man <strong>medurs</strong> i kvintcirkeln, och för varje steg tillkommer ett enda <strong>kors (♯)</strong>. Går man åt andra hållet i kvarter (<code>C → F → Bess → Ess → Ass → Dess → Gess</code>) tillkommer ett nytt <strong>b (♭)</strong> för varje steg.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Åt höger: korstonarter (♯)</h5>
          <p><strong>Minnesramsa för dur:</strong> <em>”Gustav Drog Alltid Efter Busiga Fiskar”</em> (G, D, A, E, B, Fiss).<br><strong>Ordningen för ♯:</strong> <code>fiss – ciss – giss – diss – aiss – eiss</code> (alltid en kvint högre; det senaste ♯ är alltid den 7:e tonen / ledtonen!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Åt vänster: b-tonarter (♭)</h5>
          <p><strong>Minnesramsa för dur:</strong> <em>”Fru Bess Essenser Assisterar Dessertens Gester”</em> (F, Bess, Ess, Ass, Dess, Gess).<br><strong>Ordningen för ♭:</strong> <code>bess – ess – ass – dess – gess – cess</code>. Knep: det <strong>näst sista ♭</strong> avslöjar durtonartens grundton direkt!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagoreiskt komma &amp; enharmonik:</strong> 12 rena naturkvinter (3:2) är en aning högre än 7 oktaver (cirka 23,46 cent, det <em>pythagoreiska kommat</em>). Först dagens <strong>liksvävande stämning</strong> fördelar det lilla felet på alla 12 kvinter, så att <code>Fiss-dur</code> (6♯) och <code>Gess-dur</code> (6♭) hamnar på exakt samma tangenter och låter likadant.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Den kompletta tonartsatlasen</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrera tonarter efter förtecken">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alla 12 centrum</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / a (0 förtecken)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kors (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">b (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; parallelltonarten ${k.minorName}</h4>
          <p><strong>Förtecken:</strong> ${k.accidentalList}</p>
          <p><strong>Tonartens egna ackord:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadens ${k.majorName.split(" ")[0]}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName.split(" ")[0]} (moll)</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. De 3 mollvarianterna</span>
        <span class="k-ratio-chip">Varför moll har 3 skalor</span>
      </div>
      <h4>Naturlig, harmonisk &amp; melodisk moll (med a-moll som exempel)</h4>
      <p>
        Dur har alltid exakt en form, men i moll arbetar den europeiska musiken med tre varianter. Orsaken är att ledtonen, halvtonen från 7:e till 8:e steget, saknas i naturlig moll (<code>G → A</code> är en helton och drar svagare än <code>Giss → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Naturlig (ren) moll:</strong> Använder strikt parallelltonartens förtecken i dur (<code>a-b-c-d-e-f-g-a</code>). Mjuk, ålderdomlig, folkviselik.</li>
        <li><strong>Harmonisk moll:</strong> Höjer 7:e steget (<code>g → giss</code>) så att det blir en riktig <strong>durdominant (E7)</strong> på V:e steget. Mellan <code>f</code> och <code>giss</code> uppstår ett typiskt dramatiskt steg på en och en halv ton.</li>
        <li><strong>Melodisk moll:</strong> Slätar ut det språnget för smidiga sång- och baslinjer genom att uppåt höja även 6:e steget (<code>f → fiss, g → giss</code>). Klassiskt går den oftast naturligt ner igen. I jazz behålls den höjda formen åt båda håll.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Naturlig a-moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmonisk a-moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodisk a-moll</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Släktskap &amp; modulation</span>
        <span class="k-ratio-chip">Byta tonart</span>
      </div>
      <h4>Hur tonarter hänger ihop och går över i varandra</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Parallelltonart (3 halvtoner lägre)</strong> Delar exakt samma förråd av toner och förtecken: <code>C-dur ↔ a-moll</code>, <code>G-dur ↔ e-moll</code>. Övergången går ofta helt obemärkt, bara genom att tyngdpunkten flyttas.
        </div>
        <div class="physics-fact-item">
          <strong>Varianttonart (samma grundton)</strong> Stannar på samma centrum men växlar mellan dur och moll: <code>C-dur ↔ c-moll</code> (skillnad: 3 förtecken!). En stark förändring av känslan (det ljusnar som med ”pikardisk ters”, eller mörknar).
        </div>
        <div class="physics-fact-item">
          <strong>Kvintsläktskap (grannar i cirkeln)</strong> Tonarter direkt till vänster eller höger i cirkeln (<code>C-dur ↔ G-dur</code> eller <code>F-dur</code>) skiljer sig åt i en enda ton. Via gemensamma ackord (t.ex. <code>Am</code>) lyckas flytande modulationer där ackordet får ny funktion.
        </div>
        <div class="physics-fact-item">
          <strong>Medianter &amp; direkt tonartshöjning</strong> Språng på en ters (t.ex. <code>C-dur → Ass-dur</code> eller <code>E-dur</code>) byter ut många förtecken på en gång och skapar filmmagi. En <em>direkt höjning</em> (+1 eller +2 halvtoner i slutet av låten) ger en plötslig energikick.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Variant C ↔ c</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Medianter C → Ass → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponerande instrument &amp; klang</span>
        <span class="k-ratio-chip">Praktik i ensemblen</span>
      </div>
      <h4>Varför blåsare läser andra tonarter än pianot</h4>
      <p>
        Piano, fiol och tvärflöjt noteras <strong>i C (klingande)</strong>, men många blåsinstrument läser transponerat, så att samma grepp på olika stora instrument alltid motsvarar samma skrivna ton:
      </p>
      <ul class="k-physics-list">
        <li><strong>B♭-instrument (trumpet, klarinett, tenorsaxofon):</strong> Ett skrivet <code>C</code> låter som ett klingande <code>Bess (Bb)</code>, på trumpet och klarinett en stor sekund lägre, på tenorsaxofon dessutom en oktav lägre (stor nona). När orkestern klingar i <code>Bess-dur (2♭)</code> läser trumpetaren bekvämt i <code>C-dur (0 förtecken)</code>!</li>
        <li><strong>E♭-instrument (altsaxofon, barytonsaxofon):</strong> Ett skrivet <code>C</code> låter som <code>Ess (Eb)</code> (på altsaxofon en stor sext lägre, på barytonsaxofon dessutom en oktav). För klingande <code>Ess-dur (3♭)</code> läser altsaxofonen avslappnat <code>C-dur</code>.</li>
        <li><strong>F-instrument (valthorn, engelskt horn):</strong> Ett skrivet <code>C</code> låter som <code>F</code>, alltså en ren kvint lägre än noterat.</li>
      </ul>
      <p class="k-tip"><strong>Tonarternas klangkaraktär:</strong> Före den moderna liksvävande stämningen lät varje tonart märkbart olika genom lätt ojämna terser och kvinter (<em>Dess-dur sammetsmjuk</em>, <em>D-dur strålande</em>). I dag är alla 12 tonarter matematiskt exakt lika, men deras särskilda karaktär präglas fortfarande av <strong>röstens och instrumentens lägen</strong> (lösa strängar, resonanser och invanda voicings).</p>
    </article>
  `;
},
  el: function renderKeysReferenceHTML_EL(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_EL
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_EL.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_EL.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Βασική ιδέα</span>
        <span class="k-ratio-chip">Τονικότητα και οπλισμός</span>
      </div>
      <h4>Κλίμακα και τονικότητα: τι κάνει μια τονικότητα;</h4>
      <p>
        Μια <strong>κλίμακα</strong> είναι απλώς νότες στη σειρά ανάλογα με το ύψος (π.χ. ντο–ρε–μι–φα–σολ–λα–σι–ντο). Μια <strong>τονικότητα</strong> περιγράφει όλο το <em>μαγνητικό πεδίο</em> γύρω από μια νότα-σπίτι: ορίζει το σημείο ηρεμίας (<strong>τονική / θεμέλιος</strong>), το είδος (φωτεινή <strong>μείζονα</strong> ή βαθιά <strong>ελάσσονα</strong>) και ποιες νότες μένουν υψωμένες (♯) ή χαμηλωμένες (♭) με τον <strong>οπλισμό</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Γιατί υπάρχει ο οπλισμός;</strong> Κάθε μείζονα κλίμακα χρειάζεται την ίδια ακριβώς σειρά βημάτων: <code>Τ – Τ – Η – Τ – Τ – Τ – Η</code> (ημιτόνια ανάμεσα σε 3–4 και 7–8). Αν ξεκινήσεις από <code>σολ</code> αντί για ντο, η 7η βαθμίδα (<code>φα</code>) είναι πολύ χαμηλά. Όταν γίνει <code>φα♯</code>, αποκτά ξανά τον αληθινό προσαγωγέα.
        </div>
        <div class="physics-fact-item">
          <strong>Οπλισμός και τυχαίες αλλοιώσεις</strong> Ο <strong>οπλισμός</strong> γράφεται δίπλα στο κλειδί και ισχύει σε όλο το κομμάτι. Μια <strong>τυχαία αλλοίωση</strong> μέσα στο μέτρο ισχύει μόνο ως τη διαστολή και δίνει προσωρινό χρώμα.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Με τα μάτια και με τα αυτιά:</strong> Άνοιξε τον διαδραστικό κύκλο των πεμπτών με ζωντανές συγχορδίες και μετατροπίες.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Άνοιγμα κύκλου των πεμπτών →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Η λογική του κύκλου των πεμπτών</span>
        <span class="k-ratio-chip">3:2 → 12 τονικά κέντρα</span>
      </div>
      <h4>Γιατί και οι 12 τονικότητες μπαίνουν σε ένα ρολόι</h4>
      <p>
        Αμέσως μετά την οκτάβα (2:1) η <strong>καθαρή πέμπτη (3:2)</strong> είναι ο πιο στενός αρμονικός δεσμός στη μουσική. Αν προχωράς δεξιόστροφα με πέμπτες (<code>Ντο → Σολ → Ρε → Λα → Μι → Σι → Φα♯</code>), κάθε τονικότητα προσθέτει μία <strong>δίεση (♯)</strong>. Αν προχωράς αριστερόστροφα με τετάρτες (<code>Ντο → Φα → Σι♭ → Μι♭ → Λα♭ → Ρε♭ → Σολ♭</code>), κάθε βήμα προσθέτει μία <strong>ύφεση (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Δεξιόστροφα: τονικότητες με διέσεις (♯)</h5>
          <p><strong>Σειρά τονικοτήτων:</strong> <em>Σολ, Ρε, Λα, Μι, Σι, Φα♯</em>.<br><strong>Σειρά διέσεων:</strong> <code>φα♯ – ντο♯ – σολ♯ – ρε♯ – λα♯ – μι♯</code> (στιχάκι: «<em>Φα-Ντο-Σολ / Ρε-Λα-Μι-Σι</em>». Η νεότερη δίεση είναι πάντα η 7η βαθμίδα, ο προσαγωγέας!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Αριστερόστροφα: τονικότητες με υφέσεις (♭)</h5>
          <p><strong>Σειρά τονικοτήτων:</strong> <em>Φα, Σι♭, Μι♭, Λα♭, Ρε♭, Σολ♭</em>.<br><strong>Σειρά υφέσεων:</strong> <code>σι♭ – μι♭ – λα♭ – ρε♭ – σολ♭ – ντο♭</code> («<em>Σι-Μι-Λα-Ρε / Σολ-Ντο-Φα</em>»). Κόλπο: η <strong>προτελευταία ύφεση</strong> δίνει το όνομα της μείζονας τονικής!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Πυθαγόρειο κόμμα και εναρμόνιες:</strong> Αν στοιβάξεις 12 φυσικές πέμπτες 3:2, ξεπερνάς τις 7 οκτάβες κατά ~23,5 σεντς (το <em>πυθαγόρειο κόμμα</em>). Το σημερινό <strong>συγκερασμένο κούρδισμα με 12 ημιτόνια</strong> μοιράζει αυτή τη διαφορά ίσα και στις 12 πέμπτες. Έτσι η <code>Φα♯ μείζονα</code> (6♯) και η <code>Σολ♭ μείζονα</code> (6♭) συναντιούνται στα ίδια ακριβώς πλήκτρα.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Πλήρης άτλας των 12 τονικοτήτων</h2>
    </div>

    <div class="k-filter-row" aria-label="Φίλτρο τονικοτήτων με βάση τον οπλισμό">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Και οι 12 τονικότητες</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Ντο / Λα (χωρίς ♯/♭)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Διέσεις (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Υφέσεις (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} και σχετική ${k.minorName}</h4>
          <p><strong>Οπλισμός:</strong> ${k.accidentalList}</p>
          <p><strong>Διατονικές τρίφωνες:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName}, πτώση</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Τα 3 πρόσωπα της ελάσσονας</span>
        <span class="k-ratio-chip">Γιατί η ελάσσονα έχει 3 κλίμακες</span>
      </div>
      <h4>Φυσική, αρμονική και μελωδική ελάσσονα (εδώ σε Λα ελάσσονα)</h4>
      <p>
        Η μείζονα κρατά ένα ξεκάθαρο σχήμα. Η ελάσσονα χρησιμοποιεί τρεις μορφές που συμπληρώνονται, γιατί στη φυσική ελάσσονα λείπει το στενό ημιτόνιο προς την τονική (το <code>σολ → λα</code> είναι ολόκληρος τόνος και τραβά ήπια, όχι κοφτερά όπως το <code>σολ♯ → λα</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Φυσική ελάσσονα (αιολικός):</strong> Έχει ακριβώς τον οπλισμό της σχετικής μείζονας (<code>λα–σι–ντο–ρε–μι–φα–σολ–λα</code>). Λαϊκή, φυσική, γήινη.</li>
        <li><strong>Αρμονική ελάσσονα:</strong> Υψώνει την 7η βαθμίδα (<code>σολ → σολ♯</code>), ώστε η συγχορδία V να γίνει ορμητική <strong>μείζονα δεσπόζουσα (E7)</strong>. Αφήνει ένα εξωτικό πήδημα 3 ημιτονίων ανάμεσα σε <code>φα</code> και <code>σολ♯</code>.</li>
        <li><strong>Μελωδική ελάσσονα:</strong> Εξομαλύνει αυτό το πήδημα για ρευστές γραμμές στη φωνή και στο μπάσο, υψώνοντας στην άνοδο και την 6η (<code>φα → φα♯, σολ → σολ♯</code>). Στην κλασική μουσική η κάθοδος γυρίζει συχνά στη φυσική ελάσσονα, ενώ η τζαζ παίζει την υψωμένη κλίμακα και προς τις δύο κατευθύνσεις.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Φυσική Λα ελάσσονα</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Αρμονική Λα ελάσσονα</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Μελωδική Λα ελάσσονα</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Συγγένεια τονικοτήτων και μετατροπία</span>
        <span class="k-ratio-chip">Αλλαγή τονικότητας</span>
      </div>
      <h4>Πώς συγγενεύουν οι τονικότητες και πώς περνάς ομαλά από τη μία στην άλλη</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Σχετική ελάσσονα / μείζονα (3 ημιτόνια απόσταση)</strong> Έχουν ακριβώς τις ίδιες νότες και τον ίδιο οπλισμό: <code>Ντο μείζονα ↔ Λα ελάσσονα</code>, <code>Σολ μείζονα ↔ Μι ελάσσονα</code>. Η αλλαγή του κέντρου μοιάζει αβίαστη και φυσική.
        </div>
        <div class="physics-fact-item">
          <strong>Ομώνυμη μείζονα / ελάσσονα (ίδια θεμέλιος)</strong> Κρατούν την ίδια νότα-σπίτι και αλλάζουν το χρώμα από μείζονα σε ελάσσονα: <code>Ντο μείζονα ↔ Ντο ελάσσονα</code> (διαφορά 3 υφέσεις!). Δίνουν δραματικές αλλαγές διάθεσης, όπως η φωτεινή «τρίτη της Πικαρδίας».
        </div>
        <div class="physics-fact-item">
          <strong>Συγγενικές τονικότητες (γείτονες στον κύκλο)</strong> Οι γείτονες ένα βήμα δεξιόστροφα ή αριστερόστροφα (<code>Ντο μείζονα ↔ Σολ</code> ή <code>Φα</code>) διαφέρουν σε μία μόνο νότα. Κοινές συγχορδίες (όπως η <code>Am</code>) τις γεφυρώνουν αόρατα.
        </div>
        <div class="physics-fact-item">
          <strong>Χρωματικές μέσες και απότομο ανέβασμα</strong> Ένα βήμα τρίτης (<code>Ντο → Λα♭</code> ή <code>Μι</code>) αλλάζει πολλές αλλοιώσεις μαζί και φέρνει αμέσως κινηματογραφική μαγεία. Ένα απευθείας ανέβασμα κατά ημιτόνιο ή τόνο στα τελευταία ρεφρέν δίνει έκρηξη ενέργειας.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Ομώνυμες C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Βήμα τρίτης C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Μεταφερόμενα όργανα και χρώμα της τονικότητας</span>
        <span class="k-ratio-chip">Στο σύνολο</span>
      </div>
      <h4>Γιατί τα πνευστά διαβάζουν άλλον οπλισμό από το πιάνο</h4>
      <p>
        Το πιάνο, τα έγχορδα και το φλάουτο διαβάζουν τον <strong>πραγματικό ήχο (σε Ντο)</strong>. Πολλά πνευστά μεταφέρουν, ώστε η ίδια γραμμένη νότα να έχει την ίδια δακτυλοθεσία σε μικρά και μεγάλα όργανα:
      </p>
      <ul class="k-physics-list">
        <li><strong>Όργανα σε Σι♭ (τρομπέτα, κλαρινέτο, τενόρο σαξόφωνο):</strong> Μια γραμμένη <code>ντο</code> ηχεί ως <code>σι♭</code> (μια μεγάλη δευτέρα πιο χαμηλά στην τρομπέτα και στο κλαρινέτο. Το τενόρο ηχεί μία οκτάβα ακόμη πιο χαμηλά, δηλαδή μια μεγάλη ενάτη). Όταν η μπάντα παίζει σε <code>Σι♭ μείζονα (2♭)</code>, η τρομπέτα διαβάζει καθαρή <code>Ντο μείζονα (χωρίς οπλισμό)</code>!</li>
        <li><strong>Όργανα σε Μι♭ (άλτο και βαρύτονο σαξόφωνο):</strong> Μια γραμμένη <code>ντο</code> ηχεί ως <code>μι♭</code> (μια μεγάλη έκτη πιο χαμηλά στο άλτο, το βαρύτονο ηχεί μία οκτάβα ακόμη πιο χαμηλά). Όταν το σύνολο παίζει σε <code>Μι♭ μείζονα (3♭)</code>, το άλτο κινείται άνετα σε <code>Ντο μείζονα</code>.</li>
        <li><strong>Όργανα σε Φα (γαλλικό κόρνο, αγγλικό κόρνο):</strong> Μια γραμμένη <code>ντο</code> ηχεί μια καθαρή πέμπτη πιο χαμηλά, ως <code>φα</code>.</li>
      </ul>
      <p class="k-tip"><strong>«Προσωπικότητα» των τονικοτήτων:</strong> Πριν από το συγκερασμένο κούρδισμα τα άνισα διαστήματα έδιναν σε κάθε τονικότητα τη δική της γεύση (ζεστή <em>Ρε♭</em>, λαμπερή <em>Ρε</em>). Σήμερα και οι 12 έχουν τα ίδια μαθηματικά. Τα πραγματικά όργανα όμως τις χρωματίζουν ακόμη διαφορετικά, με τις ανοιχτές χορδές, την ακουστική των πνευστών και την άνετη έκταση της φωνής.</p>
    </article>
  `;
},
  fi: function renderKeysReferenceHTML_FI(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_FI
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_FI.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_FI.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Perusajatus</span>
        <span class="k-ratio-chip">Sävellaji ja etumerkintä</span>
      </div>
      <h4>Asteikko ja sävellaji: mikä tekee sävellajin?</h4>
      <p>
        <strong>Asteikko</strong> on vain säveliä korkeusjärjestyksessä (esim. C–D–E–F–G–A–H–C). <strong>Sävellaji</strong> kuvaa koko <em>vetovoimien järjestelmää</em> kotisävelen ympärillä: se määrää lepokohdan (<strong>toonika / perussävel</strong>), laadun (kirkas <strong>duuri</strong> tai tumma <strong>molli</strong>) ja sen, mitkä sävelet pysyvät <strong>etumerkinnän</strong> ansiosta ylennettyinä (♯) tai alennettuina (♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Miksi etumerkintöjä on?</strong> Jokainen duuriasteikko tarvitsee täsmälleen saman askelkaavan: <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code> (puolisävelaskeleet asteiden 3–4 ja 7–8 välissä). Kun siirryt C:stä <code>G</code>:hen, 7. aste (<code>F</code>) on liian matala – ylennys <code>Fis</code>:ksi palauttaa todellisen johtosävelen.
        </div>
        <div class="physics-fact-item">
          <strong>Etumerkintä ja tilapäiset etumerkit</strong> <strong>Etumerkintä</strong> on heti avaimen vieressä ja on voimassa koko kappaleen. Tahdin sisällä oleva <strong>tilapäinen etumerkki</strong> on voimassa vain tahtiviivaan asti ja tuo hetkellistä väriä.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Tutki silmin ja korvin:</strong> Avaa vuorovaikutteinen kvinttiympyrä, jossa ovat mukana soinnut ja modulaatiot.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Avaa kvinttiympyrä →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Kvinttiympyrän logiikka</span>
        <span class="k-ratio-chip">3:2 → 12 sävellajia</span>
      </div>
      <h4>Miksi kaikki 12 sävellajia asettuvat siististi kellotauluksi</h4>
      <p>
        Heti oktaavin (2:1) jälkeen <strong>puhdas kvintti (3:2)</strong> on musiikin läheisin harmoninen side. Kun kuljet myötäpäivään kvinttejä ylöspäin (<code>C → G → D → A → E → H → Fis</code>), jokaisessa sävellajissa on yksi uusi <strong>ylennysmerkki (♯)</strong>. Kun kuljet vastapäivään kvarttiaskelin (<code>C → F → B → Es → As → Des → Ges</code>), jokainen askel tuo yhden uuden <strong>alennusmerkin (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Myötäpäivään: ylennysmerkkisävellajit (♯)</h5>
          <p><strong>Duurisävellajien muistilause:</strong> <em>”Gorilla Dippasi Ananaksen Etikkaan Hirveän Fiksusti”</em> (G, D, A, E, H, Fis).<br><strong>Ylennysmerkkien järjestys:</strong> <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (aina kvinttiä korkeammalta; uusin ylennysmerkki on aina 7. aste eli johtosävel!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Vastapäivään: alennusmerkkisävellajit (♭)</h5>
          <p><strong>Duurisävellajien muistilause:</strong> <em>”Flamingon Bussissa Eeva Antoi Delfiinille Grahamleipää”</em> (F, B, Es, As, Des, Ges).<br><strong>Alennusmerkkien järjestys:</strong> <code>B – Es – As – Des – Ges – Ces</code>. Niksi: <strong>toiseksi viimeinen alennusmerkki</strong> on suoraan duurin toonika!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagoralainen komma ja enharmonia:</strong> 12 puhdasta kvinttiä (3:2) ylittää 7 oktaavia noin 23,5 sentillä (<em>pythagoralainen komma</em>). Nykyinen <strong>tasavireinen viritys</strong> jakaa pienen eron tasan kaikille 12 kvintille, joten <code>Fis-duuri</code> (6♯) ja <code>Ges-duuri</code> (6♭) kohtaavat täsmälleen samoilla pianon koskettimilla.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Kaikki 12 sävellajia</h2>
    </div>

    <div class="k-filter-row" aria-label="Suodata sävellajit etumerkinnän mukaan">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Kaikki 12 sävellajia</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (ei etumerkkejä)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Ylennysmerkit (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Alennusmerkit (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} ja rinnakkainen ${k.minorName}</h4>
          <p><strong>Etumerkintä:</strong> ${k.accidentalList}</p>
          <p><strong>Sävellajin omat kolmisoinnut:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadenssi: ${k.majorName}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Mollin 3 muotoa</span>
        <span class="k-ratio-chip">Miksi mollilla on 3 asteikkoa</span>
      </div>
      <h4>Luonnollinen, harmoninen ja melodinen molli (esimerkkinä a-molli)</h4>
      <p>
        Duurilla on aina sama muoto, mutta mollissa käytetään kolmea toisiaan täydentävää muotoa. Luonnollisesta mollista puuttuu toonikaan johtava puolisävelaskel (<code>G → A</code> on kokosävelaskel ja vetää lempeämmin kuin <code>Gis → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Luonnollinen molli (aiolinen):</strong> Käyttää täsmälleen rinnakkaisduurinsa etumerkintää (<code>A–H–C–D–E–F–G–A</code>). Kansanomainen, luonnollinen, maanläheinen.</li>
        <li><strong>Harmoninen molli:</strong> Korottaa 7. astetta (<code>G → Gis</code>), jolloin V asteen soinnusta tulee eteenpäin ajava <strong>duurimuotoinen dominantti (E7)</strong>. <code>F</code>:n ja <code>Gis</code>:n väliin jää eksoottinen 3 puolisävelaskelen hyppy.</li>
        <li><strong>Melodinen molli:</strong> Tasoittaa hypyn sulavia laulu- ja bassolinjoja varten: nousussa korotetaan myös 6. aste (<code>F → Fis, G → Gis</code>). Klassisessa musiikissa linja palaa alas usein luonnollisena mollina, jazzissa korotettua muotoa soitetaan molempiin suuntiin.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Luonnollinen a-molli</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Harmoninen a-molli</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodinen a-molli</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Sävellajien suhteet ja modulaatio</span>
        <span class="k-ratio-chip">Sävellajin vaihto</span>
      </div>
      <h4>Miten sävellajit liittyvät toisiinsa ja vaihtuvat sulavasti</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Rinnakkaissävellaji (3 puolisävelaskelta alempana)</strong> Samat sävelet ja sama etumerkintä: <code>C-duuri ↔ a-molli</code>, <code>G-duuri ↔ e-molli</code>. Painopisteen siirto tuntuu vaivattomalta ja luonnolliselta.
        </div>
        <div class="physics-fact-item">
          <strong>Muunnossävellaji (sama perussävel)</strong> Perussävel pysyy, mutta duuri ja molli vaihtavat väriä: <code>C-duuri ↔ c-molli</code> (ero on 3 alennusmerkkiä!). Muuttaa tunnelman dramaattisesti, kuten kirkas ”pikardinen terssi”.
        </div>
        <div class="physics-fact-item">
          <strong>Lähisukuiset sävellajit (ympyrän naapurit)</strong> Naapurit yhden askelen päässä myötä- tai vastapäivään (<code>C-duuri ↔ G-duuri</code> tai <code>F-duuri</code>) eroavat vain yhdestä sävelestä. Yhteiset soinnut (kuten <code>Am</code>) yhdistävät ne huomaamatta.
        </div>
        <div class="physics-fact-item">
          <strong>Kromaattiset mediantit ja puolisävelaskelen nosto</strong> Siirto terssin päähän (<code>C → As</code> tai <code>E</code>) vaihtaa monta etumerkkiä kerralla ja kuulostaa heti elokuvalta – ja koko- tai puolisävelaskelen nosto kappaleen lopussa antaa kertosäkeelle uutta energiaa.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Muunnossävellaji C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Medianttisiirto C → As → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transponoivat soittimet ja sävellajin väri</span>
        <span class="k-ratio-chip">Yhteissoiton käytäntö</span>
      </div>
      <h4>Miksi puhaltajat lukevat eri etumerkintää kuin pianisti</h4>
      <p>
        Piano, jouset ja huilu lukevat <strong>soivassa sävelkorkeudessa (in C)</strong>, mutta monet puhaltimet transponoivat, jotta samat kirjoitetut sormitukset pätevät saman soitinperheen suurissa ja pienissä soittimissa:
      </p>
      <ul class="k-physics-list">
        <li><strong>B-vireiset soittimet (trumpetti, klarinetti, tenorisaksofoni):</strong> Kirjoitettu <code>C</code> soi sävelenä <code>B</code> (trumpetilla ja klarinetilla suuren sekunnin matalampana; tenorisaksofoni soi vielä oktaavin alempana, suuren noonin). Kun bändi soittaa <code>B-duurissa (2♭)</code>, trumpetisti lukee mukavasti <code>C-duuria (ei etumerkkejä)</code>!</li>
        <li><strong>Es-vireiset soittimet (alttosaksofoni, baritonisaksofoni):</strong> Kirjoitettu <code>C</code> soi sävelenä <code>Es</code> (alttosaksofonilla suuren sekstin matalampana; baritonisaksofoni soi vielä oktaavin alempana). Kun yhtye svengaa <code>Es-duurissa (3♭)</code>, alttosaksofoni soittaa rennosti <code>C-duurissa</code>.</li>
        <li><strong>F-vireiset soittimet (käyrätorvi, englannintorvi):</strong> Kirjoitettu <code>C</code> soi puhtaan kvintin matalampana sävelenä <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>Sävellajien ”persoonallisuus”:</strong> Ennen nykyistä tasavireistä viritystä epätasaiset intervallit antoivat jokaiselle sävellajille oman maun (lämmin <em>Des-duuri</em>, säihkyvä <em>D-duuri</em>). Nykyään kaikki 12 sävellajia ovat laskennallisesti samanlaisia – ja silti oikeat soittimet värittävät jokaisen omalla tavallaan vapaiden kielten, puhaltimien akustiikan ja mukavien lauluäänialojen vuoksi.</p>
    </article>
  `;
},
  pt: function renderKeysReferenceHTML_PT(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_PT
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_PT.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_PT.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Conceito central</span>
        <span class="k-ratio-chip">Tonalidade &amp; armadura de clave</span>
      </div>
      <h4>Escala e tonalidade: o que faz uma tonalidade?</h4>
      <p>
        Uma <strong>escala</strong> são só notas em ordem de altura (por exemplo, Dó–Ré–Mi–Fá–Sol–Lá–Si–Dó). Uma <strong>tonalidade</strong> descreve todo o <em>sistema de gravidade</em> em torno de uma nota de casa: ela define seu ponto de repouso (<strong>tônica</strong>), seu caráter (<strong>maior</strong>, claro, ou <strong>menor</strong>, profundo) e quais notas ficam elevadas (♯) ou abaixadas (♭) pela <strong>armadura de clave</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Por que existem armaduras de clave?</strong> Toda escala maior segue exatamente a mesma fórmula: <code>T – T – st – T – T – T – st</code> (semitons entre 3–4 e 7–8). Se você passa de Dó para <code>Sol</code>, o 7º grau (<code>Fá</code>) fica baixo demais. Elevado a <code>Fá♯</code>, ele volta a ser a verdadeira sensível.
        </div>
        <div class="physics-fact-item">
          <strong>Armadura e acidentes ocorrentes</strong> A <strong>armadura</strong> fica logo depois da clave e vale para a peça inteira. Um <strong>acidente ocorrente</strong>, dentro do compasso, vale só até a barra, para uma cor harmônica passageira.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explore com os olhos &amp; os ouvidos:</strong> abra o círculo das quintas interativo, com acordes &amp; modulações ao vivo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Abrir o círculo das quintas →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. A lógica do círculo das quintas</span>
        <span class="k-ratio-chip">3:2 → 12 centros tonais</span>
      </div>
      <h4>Por que as 12 tonalidades cabem direitinho em um relógio</h4>
      <p>
        Logo depois da oitava (2:1), a <strong>quinta justa (3:2)</strong> é o laço harmônico mais estreito da música. No sentido horário, por quintas ascendentes (<code>Dó → Sol → Ré → Lá → Mi → Si → Fá♯</code>), cada tonalidade ganha um novo <strong>sustenido (♯)</strong>. No anti-horário, por quartas (<code>Dó → Fá → Si♭ → Mi♭ → Lá♭ → Ré♭ → Sol♭</code>), cada passo acrescenta um novo <strong>bemol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horário: tonalidades com ♯</h5>
          <p><strong>Ordem das tonalidades:</strong> <em>Sol, Ré, Lá, Mi, Si, Fá♯</em>.<br><strong>Ordem dos sustenidos:</strong> <code>Fá♯ – Dó♯ – Sol♯ – Ré♯ – Lá♯ – Mi♯</code> (“<em>Fada doce sorri, recebe laranja, milho…</em>”: o sustenido mais novo é sempre o 7º grau, a sensível!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido anti-horário: tonalidades com ♭</h5>
          <p><strong>Ordem das tonalidades:</strong> <em>Fá, Si♭, Mi♭, Lá♭, Ré♭, Sol♭</em>.<br><strong>Ordem dos bemóis:</strong> <code>Si♭ – Mi♭ – Lá♭ – Ré♭ – Sol♭ – Dó♭</code> (“<em>Siri mistura laranja, recheio, sorvete, doce…</em>”). Atalho: o <strong>penúltimo bemol</strong> é o nome da tônica maior!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Coma pitagórica &amp; enarmonia:</strong> empilhar 12 quintas puras de 3:2 passa de 7 oitavas em ~23,5 cents (a <em>coma pitagórica</em>). O <strong>temperamento igual de 12 notas</strong> distribui essa sobra por igual entre as 12 quintas, para que <code>Fá♯ maior</code> (6♯) e <code>Sol♭ maior</code> (6♭) se encontrem exatamente nas mesmas teclas do piano.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlas completo das 12 tonalidades</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrar por armadura">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Todas as 12</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (sem acidentes)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Sustenidos (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemóis (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; relativa ${k.minorName}</h4>
          <p><strong>Armadura:</strong> ${k.accidentalList}</p>
          <p><strong>Tríades diatônicas:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadência em ${k.majorName}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. As 3 formas do menor</span>
        <span class="k-ratio-chip">Por que o menor tem 3 escalas</span>
      </div>
      <h4>Menor natural, harmônica &amp; melódica (exemplo em Lá menor)</h4>
      <p>
        O maior tem uma única forma clara, mas a música em menor usa três formas complementares, porque a menor natural não tem uma sensível a um semitom da tônica (<code>Sol → Lá</code> é um tom inteiro e puxa com suavidade, sem o encaixe de <code>Sol♯ → Lá</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Menor natural (eólio):</strong> usa exatamente a armadura da relativa maior (<code>Lá–Si–Dó–Ré–Mi–Fá–Sol–Lá</code>). Folk, natural, terrosa.</li>
        <li><strong>Menor harmônica:</strong> eleva o 7º grau (<code>Sol → Sol♯</code>), e o acorde V vira uma <strong>dominante maior (E7)</strong> cheia de impulso. Deixa um salto exótico de 3 semitons entre <code>Fá</code> e <code>Sol♯</code>.</li>
        <li><strong>Menor melódica:</strong> suaviza esse salto para linhas fluidas de voz e baixo, elevando também o 6º grau na subida (<code>Fá → Fá♯, Sol → Sol♯</code>). Na descida, a música clássica costuma voltar à menor natural; o jazz toca a escala elevada nos dois sentidos.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Lá menor natural</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Lá menor harmônica</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Lá menor melódica</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Relações entre tonalidades &amp; modulação</span>
        <span class="k-ratio-chip">Mudar de tonalidade</span>
      </div>
      <h4>Como as tonalidades se relacionam &amp; passam suavemente de uma a outra</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relativas menor / maior (a 3 semitons de distância)</strong> Têm exatamente as mesmas notas e a mesma armadura: <code>Dó maior ↔ Lá menor</code>, <code>Sol maior ↔ Mi menor</code>. Mudar o centro soa natural e sem esforço.
        </div>
        <div class="physics-fact-item">
          <strong>Homônimas maior / menor (mesma tônica)</strong> Mantêm a mesma tônica e trocam a cor entre maior e menor: <code>Dó maior ↔ Dó menor</code> (3 bemóis de diferença!). Trazem mudanças de clima dramáticas, como a clara “terça de Picardia”.
        </div>
        <div class="physics-fact-item">
          <strong>Tonalidades vizinhas (no círculo)</strong> Vizinhas a um passo no sentido horário ou anti-horário (<code>Dó maior ↔ Sol</code> ou <code>Fá</code>) diferem em uma única nota. Acordes comuns, ou acordes pivô (como <code>Am</code>), fazem a ligação sem que se perceba.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantes cromáticas &amp; modulação direta</strong> Um passo de terça (<code>Dó → Lá♭</code> ou <code>Mi</code>) troca muitos acidentes de uma vez e cria na hora uma magia de cinema. Já subir direto um semitom ou um tom no fim de um refrão dá um impulso de energia.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Homônimas C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantes C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instrumentos transpositores &amp; cor das tonalidades</span>
        <span class="k-ratio-chip">Prática de conjunto</span>
      </div>
      <h4>Por que os sopros leem outra armadura que o piano</h4>
      <p>
        Piano, cordas e flauta leem o <strong>som real (em Dó)</strong>. Muitos sopros transpõem, para que a mesma nota escrita tenha o mesmo dedilhado nos tamanhos grandes e pequenos do instrumento:
      </p>
      <ul class="k-physics-list">
        <li><strong>Instrumentos em Si♭ (trompete, clarinete, sax tenor):</strong> um <code>Dó</code> escrito soa como <code>Si♭</code> real (uma 2ª maior abaixo no trompete e no clarinete; o sax tenor soa mais uma oitava abaixo, uma 9ª maior). Quando a banda toca em <code>Si♭ maior (2♭)</code>, o trompete lê tranquilo em <code>Dó maior (sem acidentes)</code>!</li>
        <li><strong>Instrumentos em Mi♭ (sax alto, sax barítono):</strong> um <code>Dó</code> escrito soa como <code>Mi♭</code> real (uma 6ª maior abaixo no sax alto; o barítono soa mais uma oitava abaixo). Quando o conjunto toca em <code>Mi♭ maior (3♭)</code>, o sax alto passeia em <code>Dó maior</code>.</li>
        <li><strong>Instrumentos em Fá (trompa, corne inglês):</strong> um <code>Dó</code> escrito soa uma 5ª justa abaixo, como <code>Fá</code> real.</li>
      </ul>
      <p class="k-tip"><strong>“Personalidade” das tonalidades:</strong> antes do temperamento igual moderno, a afinação desigual dava a cada tonalidade um sabor próprio (<em>Ré♭</em> quente, <em>Ré</em> brilhante). Hoje, as 12 seguem a mesma matemática. Mesmo assim, instrumentos de verdade ainda colorem cada uma de um jeito, por causa das cordas soltas, da acústica dos sopros e das regiões confortáveis da voz.</p>
    </article>
  `;
},
  ja: function renderKeysReferenceHTML_JA(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_JA
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_JA.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_JA.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 基本の考え方</span>
        <span class="k-ratio-chip">調性と調号</span>
      </div>
      <h4>音階と調：調とはいったい何？</h4>
      <p>
        <strong>音階</strong>は、音を高さの順に並べたものです（例：C–D–E–F–G–A–B–C）。<strong>調</strong>は、中心になる音のまわりにできる<em>引力の仕組み</em>全体を表します。落ち着く場所（<strong>主音</strong>）、種類（明るい<strong>長調</strong>か、深みのある<strong>短調</strong>か）、そして<strong>調号</strong>によってどの音に♯や♭が付くかを決めます。
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>調号はなぜあるの？</strong> 長音階は、いつもまったく同じ並びです：<code>全 – 全 – 半 – 全 – 全 – 全 – 半</code>（3と4の間、7と8の間が半音）。Cから<code>G</code>に移ると、第7音（<code>F</code>）が低すぎます。<code>F♯</code>に上げると、本来の導音に戻ります。
        </div>
        <div class="physics-fact-item">
          <strong>調号と臨時記号</strong>
          <strong>調号</strong>は音部記号のすぐ右に書かれ、曲全体に効きます。小節の中の<strong>臨時記号</strong>は、次の小節線までだけ効き、一時的に響きの色を変えます。
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>見て、聴いて確かめる：</strong>コードと転調をその場で聴ける、動く五度圏を開きましょう。</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">五度圏を開く →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 五度圏の仕組み</span>
        <span class="k-ratio-chip">3:2 → 12の調</span>
      </div>
      <h4>12の調が、時計のようにきれいに並ぶわけ</h4>
      <p>
        オクターブ（2:1）の次に強い音の結びつきが、<strong>完全5度（3:2）</strong>です。5度ずつ時計回りに進むと（<code>C → G → D → A → E → B → F♯</code>）、調ごとに新しい<strong>♯</strong>が1つ増えます。4度ずつ反時計回りに進むと（<code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>）、1歩ごとに新しい<strong>♭</strong>が1つ増えます。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>時計回り：♯の調</h5>
          <p><strong>♯の調の順番：</strong><em>G、D、A、E、B、F♯</em>。<br><strong>♯の付く順番：</strong><code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>（「<em>ファ・ド・ソ・レ・ラ・ミ・シ</em>」と覚えます。いちばん新しい♯は、いつも第7音、つまり導音です！）</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>反時計回り：♭の調</h5>
          <p><strong>♭の調の順番：</strong><em>F、B♭、E♭、A♭、D♭、G♭</em>。<br><strong>♭の付く順番：</strong><code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>（「<em>シ・ミ・ラ・レ・ソ・ド・ファ</em>」と覚えます）。コツ：<strong>最後から2番目の♭</strong>が、長調の主音です！</p>
        </div>
      </div>
      <p class="k-tip"><strong>ピタゴラスコンマと異名同音：</strong>純正な3:2の5度を12回重ねると、7オクターブを約23.5セント超えてしまいます（<em>ピタゴラスコンマ</em>）。今の<strong>12平均律</strong>は、このわずかなずれを12個の5度に均等に分けています。そのため<code>嬰ヘ長調</code>（♯6つ）と<code>変ト長調</code>（♭6つ）は、まったく同じ鍵盤でぴったり重なります。</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. 12の調の図鑑</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter keys by signature">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">12の調すべて</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am（調号なし）</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">♯の調</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">♭の調</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName}と平行短調${k.minorName}</h4>
          <p><strong>調号：</strong>${k.accidentalList}</p>
          <p><strong>音階の上の三和音：</strong><code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName}のカデンツ</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 短音階の3つの種類</span>
        <span class="k-ratio-chip">短音階が3つあるわけ</span>
      </div>
      <h4>自然・和声・旋律短音階（イ短調の例）</h4>
      <p>
        長音階の形は1つですが、短調の音楽は、互いに補い合う3つの形を使います。自然短音階には、主音へ半音で進む導音がないからです（<code>G → A</code>は全音で、<code>G♯ → A</code>ほど強く引っぱりません）。
      </p>
      <ul class="k-physics-list">
        <li><strong>自然短音階（エオリア）：</strong>平行長調とまったく同じ調号を使います（<code>A–B–C–D–E–F–G–A</code>）。素朴で、自然で、落ち着いた響きです。</li>
        <li><strong>和声短音階：</strong>第7音を上げます（<code>G → G♯</code>）。すると、Vのコードが推進力のある<strong>メジャーのドミナント（E7）</strong>になります。<code>F</code>と<code>G♯</code>の間には、異国風の、半音3つ分の跳躍（増2度）が残ります。</li>
        <li><strong>旋律短音階：</strong>歌やベースがなめらかに進めるように、上行では第6音も上げて、その跳躍をなくします（<code>F → F♯、G → G♯</code>）。クラシックでは、下行で自然短音階に戻ることが多く、ジャズでは、上行でも下行でも上げた形を使います。</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ イ短調の自然短音階</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ イ短調の和声短音階</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ イ短調の旋律短音階</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. 調どうしの関係と転調</span>
        <span class="k-ratio-chip">調を変える</span>
      </div>
      <h4>調はどう関係し、どうなめらかにつながる？</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>平行調（半音3つ分の差）</strong> まったく同じ音と調号を使います：<code>ハ長調 ↔ イ短調</code>、<code>ト長調 ↔ ホ短調</code>。中心が移るだけなので、とても自然です。
        </div>
        <div class="physics-fact-item">
          <strong>同主調（主音が同じ）</strong> 主音はそのままで、長調と短調の色だけが入れ替わります：<code>ハ長調 ↔ ハ短調</code>（♭3つ分の差！）。明るい「ピカルディの3度」のように、気分を劇的に変えます。
        </div>
        <div class="physics-fact-item">
          <strong>近親調（五度圏の隣）</strong> 時計回りか反時計回りに1つ隣の調（<code>ハ長調 ↔ ト長調</code>や<code>ヘ長調</code>）は、音が1つしか違いません。両方の調に共通の和音（<code>Am</code>など）が、気づかないうちに橋渡しをします。
        </div>
        <div class="physics-fact-item">
          <strong>3度関係の転調と、終盤の半音上げ</strong> 3度離れた調への移動（<code>C → A♭</code>や<code>E</code>）は、たくさんの調号が一度に変わり、映画のような魔法が生まれます。J-POPでもおなじみの、最後のサビで半音か全音上げる転調は、一気に勢いを加えます。
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ 同主調 C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ 3度関係 C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. 移調楽器と調の色</span>
        <span class="k-ratio-chip">合奏の実際</span>
      </div>
      <h4>管楽器の調号が、ピアノと違うわけ</h4>
      <p>
        ピアノ、弦楽器、フルートの楽譜は<strong>実音（C）</strong>で書かれます。一方、多くの管楽器は移調して書かれます。大きさの違う楽器でも、同じ指づかいで吹けるようにするためです。
      </p>
      <ul class="k-physics-list">
        <li><strong>B♭管（トランペット、クラリネット、テナーサックス）：</strong>楽譜の<code>C</code>が、実音の<code>B♭</code>で鳴ります（トランペットとクラリネットでは長2度下。テナーサックスはさらに1オクターブ低く、長9度下）。合奏が<code>変ロ長調（♭2つ）</code>のとき、トランペットの楽譜は、すっきりした<code>ハ長調（調号なし）</code>です！</li>
        <li><strong>E♭管（アルトサックス、バリトンサックス）：</strong>楽譜の<code>C</code>が、実音の<code>E♭</code>で鳴ります（アルトサックスでは長6度下。バリトンサックスはさらに1オクターブ下）。合奏が<code>変ホ長調（♭3つ）</code>のとき、アルトサックスは楽々と<code>ハ長調</code>で吹いています。</li>
        <li><strong>F管（ホルン、イングリッシュ・ホルン）：</strong>楽譜の<code>C</code>が、完全5度下の実音<code>F</code>で鳴ります。</li>
      </ul>
      <p class="k-tip"><strong>調の「性格」：</strong>平均律が広まる前は、音程の広さがそろっていなかったので、調ごとに独特の味わいがありました（温かい<em>変ニ長調</em>、輝かしい<em>ニ長調</em>）。今の12の調は、計算の上では同じです。それでも本物の楽器では、開放弦、管の響き、歌いやすい音域によって、調ごとに色が違います。</p>
    </article>
  `;
},
  ko: function renderKeysReferenceHTML_KO(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_KO
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_KO.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_KO.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 기본 생각</span>
        <span class="k-ratio-chip">조성과 조표</span>
      </div>
      <h4>음계와 조: 조란 정확히 무엇일까요?</h4>
      <p>
        <strong>음계</strong>는 음을 높이 순서로 늘어놓은 것이에요(예: C–D–E–F–G–A–B–C). <strong>조</strong>는 중심음 둘레에 생기는 <em>끌어당김의 짜임새</em> 전체를 말해요. 돌아가 쉬는 자리(<strong>으뜸음</strong>), 종류(밝은 <strong>장조</strong>인지 깊이 있는 <strong>단조</strong>인지), 그리고 <strong>조표</strong>로 어느 음에 ♯이나 ♭이 붙는지를 정해요.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>조표는 왜 있을까요?</strong> 장음계는 언제나 똑같은 순서예요: <code>온 – 온 – 반 – 온 – 온 – 온 – 반</code>(3과 4 사이, 7과 8 사이가 반음). C에서 <code>G</code>로 옮기면 제7음(<code>F</code>)이 너무 낮아요. <code>F♯</code>으로 올려야 다시 진짜 이끎음이 돼요.
        </div>
        <div class="physics-fact-item">
          <strong>조표와 임시표</strong>
          <strong>조표</strong>는 음자리표 바로 오른쪽에 있고 곡 전체에 적용돼요. 마디 안의 <strong>임시표</strong>는 다음 마디줄까지만 적용되고 잠깐 색을 바꿔 줘요.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>보고 들으며 확인하기:</strong> 코드와 조바꿈을 바로 들을 수 있는 움직이는 5도권을 열어 보세요.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">5도권 열기 →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 5도권의 원리</span>
        <span class="k-ratio-chip">3:2 → 12개의 조</span>
      </div>
      <h4>12개의 조가 시계처럼 가지런히 놓이는 까닭</h4>
      <p>
        옥타브(2:1) 다음으로 음을 가장 세게 묶어 주는 것이 <strong>완전5도 (3:2)</strong>예요. 시계 방향으로 5도씩 가면(<code>C → G → D → A → E → B → F♯</code>) 조마다 새 <strong>♯</strong>이 하나씩 붙어요. 시계 반대 방향으로 4도씩 가면(<code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) 한 걸음마다 새 <strong>♭</strong>이 하나씩 붙어요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>시계 방향: ♯이 있는 조</h5>
          <p><strong>♯이 있는 조의 순서:</strong> <em>G, D, A, E, B, F♯</em>.<br><strong>♯이 붙는 순서:</strong> <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (‘<em>파·도·솔·레·라·미·시</em>’로 외워요. 가장 새로 붙은 ♯은 언제나 제7음, 곧 이끎음이에요!)</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>시계 반대 방향: ♭이 있는 조</h5>
          <p><strong>♭이 있는 조의 순서:</strong> <em>F, B♭, E♭, A♭, D♭, G♭</em>.<br><strong>♭이 붙는 순서:</strong> <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (‘<em>시·미·라·레·솔·도·파</em>’로 외워요). 요령: <strong>끝에서 두 번째 ♭</strong>이 장조의 으뜸음이에요!</p>
        </div>
      </div>
      <p class="k-tip"><strong>피타고라스 콤마와 딴이름한소리:</strong> 순정한 3:2 5도를 열두 번 쌓으면 일곱 옥타브를 약 23.5센트 넘어요(<em>피타고라스 콤마</em>). 오늘날의 <strong>12평균율</strong>은 이 작은 차이를 열두 개의 5도에 똑같이 나눠요. 그래서 <code>올림바장조</code>(♯ 6개)와 <code>내림사장조</code>(♭ 6개)가 똑같은 건반에서 꼭 겹쳐요.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. 12개 조의 도감</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter keys by signature">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">12개 조 모두</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (조표 없음)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">♯이 있는 조</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">♭이 있는 조</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName}와 나란한단조 ${k.minorName}</h4>
          <p><strong>조표:</strong> ${k.accidentalList}</p>
          <p><strong>음계 위의 3화음:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} 화음 진행</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 단음계의 세 가지 종류</span>
        <span class="k-ratio-chip">단음계가 셋인 까닭</span>
      </div>
      <h4>자연·화성·가락단음계 (가단조의 예)</h4>
      <p>
        장음계의 모양은 하나지만, 단조의 음악은 서로를 채워 주는 세 가지 모양을 써요. 자연단음계에는 으뜸음으로 반음 올라가는 이끎음이 없기 때문이에요(<code>G → A</code>는 온음이라서 <code>G♯ → A</code>보다 약하게 끌려요).
      </p>
      <ul class="k-physics-list">
        <li><strong>자연단음계 (에올리안):</strong> 나란한장조와 똑같은 조표를 써요(<code>A–B–C–D–E–F–G–A</code>). 소박하고 자연스럽고 차분하게 들려요.</li>
        <li><strong>화성단음계:</strong> 제7음을 올려요(<code>G → G♯</code>). 그러면 V가 나아가는 힘이 있는 <strong>장화음 딸림화음 (E7)</strong>이 돼요. <code>F</code>와 <code>G♯</code> 사이에는 이국적인 반음 3개짜리 도약(증2도)이 남아요.</li>
        <li><strong>가락단음계:</strong> 노래나 베이스가 매끄럽게 움직이도록 올라갈 때 제6음도 올려서 그 도약을 없애요(<code>F → F♯, G → G♯</code>). 클래식에서는 내려올 때 자연단음계로 돌아올 때가 많고, 재즈에서는 위아래 모두 올린 모양을 써요.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ 가단조의 자연단음계</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ 가단조의 화성단음계</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ 가단조의 가락단음계</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. 조끼리의 관계와 조바꿈</span>
        <span class="k-ratio-chip">조 옮겨 가기</span>
      </div>
      <h4>조는 어떻게 관계를 맺고, 어떻게 매끄럽게 이어질까요?</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>나란한조 (반음 3개 차이)</strong> 똑같은 음과 조표를 써요: <code>다장조 ↔ 가단조</code>, <code>사장조 ↔ 마단조</code>. 중심만 옮겨 가서 아주 자연스러워요.
        </div>
        <div class="physics-fact-item">
          <strong>같은으뜸음조 (으뜸음이 같음)</strong> 으뜸음은 그대로이고 장조와 단조의 색만 바뀌어요: <code>다장조 ↔ 다단조</code>(♭ 3개 차이!). 밝은 ‘피카르디 3도’처럼 분위기를 극적으로 바꿔요.
        </div>
        <div class="physics-fact-item">
          <strong>가까운조 (5도권의 옆)</strong> 시계 방향이나 반대 방향으로 한 칸 옆의 조(<code>다장조 ↔ 사장조</code>나 <code>바장조</code>)는 음이 하나만 달라요. 두 조에 모두 있는 화음(예: <code>Am</code>)이 눈치채지 못하게 다리를 놓아 줘요.
        </div>
        <div class="physics-fact-item">
          <strong>3도 관계 조바꿈과 끝부분의 반음 올리기</strong> 3도 떨어진 조로 옮기면(<code>C → A♭</code>이나 <code>E</code>) 조표가 한꺼번에 많이 바뀌어 영화 같은 마법이 생겨요. 한국 발라드와 K-pop에서도 익숙한, 마지막 후렴을 반음이나 온음 올리는 조바꿈은 단번에 힘을 더해요.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ 같은으뜸음조 C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ 3도 관계 C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. 이조악기와 조의 색깔</span>
        <span class="k-ratio-chip">합주에서는</span>
      </div>
      <h4>관악기의 조표가 피아노와 다른 까닭</h4>
      <p>
        피아노, 현악기, 플루트의 악보는 <strong>실음 (C)</strong>으로 적어요. 하지만 많은 관악기는 조를 옮겨 적어요. 크기가 다른 악기도 똑같은 운지로 불 수 있게 하려는 거예요.
      </p>
      <ul class="k-physics-list">
        <li><strong>B♭조 악기 (트럼펫, 클라리넷, 테너 색소폰):</strong> 악보의 <code>C</code>가 실음 <code>B♭</code>으로 울려요(트럼펫과 클라리넷은 장2도 아래, 테너 색소폰은 한 옥타브 더 낮은 장9도 아래). 합주가 <code>내림나장조 (♭ 2개)</code>일 때 트럼펫의 악보는 깔끔한 <code>다장조 (조표 없음)</code>예요!</li>
        <li><strong>E♭조 악기 (알토 색소폰, 바리톤 색소폰):</strong> 악보의 <code>C</code>가 실음 <code>E♭</code>으로 울려요(알토 색소폰은 장6도 아래, 바리톤 색소폰은 한 옥타브 더 아래). 합주가 <code>내림마장조 (♭ 3개)</code>일 때 알토 색소폰은 편하게 <code>다장조</code>로 불어요.</li>
        <li><strong>F조 악기 (호른, 잉글리시 호른):</strong> 악보의 <code>C</code>가 완전5도 아래의 실음 <code>F</code>로 울려요.</li>
      </ul>
      <p class="k-tip"><strong>조의 ‘성격’:</strong> 평균율이 널리 쓰이기 전에는 음정의 크기가 고르지 않아서 조마다 독특한 맛이 있었어요(따뜻한 <em>내림라장조</em>, 눈부신 <em>라장조</em>). 오늘날 12개의 조는 계산으로는 똑같아요. 그래도 진짜 악기에서는 개방현, 관의 울림, 노래하기 편한 음역 때문에 조마다 색이 달라요.</p>
    </article>
  `;
},
  hu: function renderKeysReferenceHTML_HU(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_HU
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_HU.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_HU.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Alapok</span>
        <span class="k-ratio-chip">Tonalitás és előjegyzés</span>
      </div>
      <h4>Skála és hangnem: mitől hangnem a hangnem?</h4>
      <p>
        A <strong>skála</strong> a hangok puszta sorrendje magasság szerint (pl. C–D–E–F–G–A–H–C). A <strong>hangnem</strong> ezzel szemben az egész <em>zenei viszonyrendszert</em> írja le egy központ körül: megmondja, melyik hang a nyugvópontunk (<strong>alaphang / tonika</strong>), hogy a jellege <strong>dúr</strong> (nagy terc, világos és nyitott) vagy <strong>moll</strong> (kis terc, komoly és mély), és mely hangokat emeli fel (♯) vagy szállítja le (♭) tartósan az <strong>előjegyzés</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Miért van egyáltalán szükség előjegyzésre?</strong>
          Minden dúr skála pontosan ugyanazokat a távolságokat kéri: <code>E – E – F – E – E – E – F</code> (E = egészhang, F = félhang; félhangok a 3–4. és a 7–8. fok között). Ha C helyett <code>G</code>-ről indulunk, a 7. hang, az <code>F</code> egy félhanggal túl mélyen van – a valódi vezetőhangot csak a <code>Fisz (♯)</code> teremti meg.
        </div>
        <div class="physics-fact-item">
          <strong>Előjegyzés és ütemen belüli módosítójel</strong>
          Az <strong>előjegyzés</strong> közvetlenül a kulcs után áll, és az egész darabra érvényes (vagyis a hangnemet határozza meg). Az ütemben álló <strong>alkalmi módosítójel</strong> csak arra a hangra, ugyanabban az oktávban és csak a következő ütemvonalig érvényes.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Nézd és hallgasd:</strong> fedezd fel az interaktív kvintkört akkordokkal és modulációkkal.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Kvintkör →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. A kvintkör logikája</span>
        <span class="k-ratio-chip">3:2 → 12 központ</span>
      </div>
      <h4>Miért rendeződik körbe mind a 12 hangnem</h4>
      <p>
        Az oktáv (2:1) után a <strong>tiszta kvint (3:2)</strong> a legerősebb akusztikai rokonság. Ha egyre újabb kvinteket raksz egymásra (<code>C → G → D → A → E → H → Fisz</code>), a kvintkörön <strong>az óramutató járása szerint</strong> haladsz – minden lépésnél egyetlen <strong>kereszt (♯)</strong> jön hozzá. Ha kvartonként haladsz a másik irányba (<code>C → F → B → Esz → Asz → Desz → Gesz</code>), minden lépésnél új <strong>bé (♭)</strong> születik.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Jobbra: keresztes hangnemek (♯)</h5>
          <p><strong>Emlékeztető a dúrokhoz:</strong> <em>„Gyere, Dalolj Az Erdőben Halkan Fütyülve!”</em> (G, D, A, E, H, Fisz).<br><strong>A ♯-ek sorrendje:</strong> <code>fisz – cisz – gisz – disz – aisz – eisz</code> (mindig egy kvinttel feljebb; a legújabb ♯ mindig a 7. hang, a vezetőhang!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Balra: bés hangnemek (♭)</h5>
          <p><strong>Emlékeztető a dúrokhoz:</strong> <em>„Fáradt Béka Este Alszik, Délben Guggol.”</em> (F, B, Esz, Asz, Desz, Gesz).<br><strong>A ♭-k sorrendje:</strong> <code>b – esz – asz – desz – gesz – cesz</code>. Fogás: az <strong>utolsó előtti ♭</strong> közvetlenül elárulja a dúr alaphangot!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Püthagoraszi komma és enharmónia:</strong> 12 tiszta természetes kvint (3:2) parányival magasabb, mint 7 oktáv (kb. 23,46 cent – ez a <em>püthagoraszi komma</em>). Csak a mai <strong>egyenletesen temperált hangolás</strong> osztja el ezt a parányi hibát mind a 12 kvintre, így a <code>Fisz-dúr</code> (6♯) és a <code>Gesz-dúr</code> (6♭) pontosan ugyanarra a billentyűre és hangzásra esik.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. A hangnemek teljes atlasza</h2>
    </div>

    <div class="k-filter-row" aria-label="Hangnemek szűrése előjegyzés szerint">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Mind a 12 központ</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / a (nincs előj.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kereszt (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bé (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} és párhuzamosa: ${k.minorName}</h4>
          <p><strong>Előjegyzés:</strong> ${k.accidentalList}</p>
          <p><strong>A hangnem saját akkordjai:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Kadencia: ${k.majorName.split(" ")[0]}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName.split(" ")[0]}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. A moll 3 változata</span>
        <span class="k-ratio-chip">Miért van a mollnak 3 skálája</span>
      </div>
      <h4>Természetes, összhangzatos és dallamos moll (az a-moll példáján)</h4>
      <p>
        Míg a dúrnak mindig pontosan egy alakja van, az európai zene mollban mindjárt három változattal dolgozik. Az ok: a természetes mollban hiányzik a 7. és a 8. fok közötti félhangos vezetőhang (a <code>G → A</code> egészhang, és gyengébben húz, mint a <code>Gisz → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Természetes moll:</strong> szigorúan a párhuzamos dúr előjegyzését használja (<code>a-h-c-d-e-f-g-a</code>, szolmizálva <em>lá-ti-dó-ré-mi-fá-szó-lá</em>). Lágy, archaikus, népdalszerű.</li>
        <li><strong>Összhangzatos moll:</strong> felemeli a 7. fokot (<code>g → gisz</code>, <em>szó → szi</em>), hogy az V. fokon valódi <strong>dúr domináns (E7)</strong> szülessen. Az <code>f</code> és a <code>gisz</code> között jellegzetesen drámai másfél hangos lépés keletkezik.</li>
        <li><strong>Dallamos moll:</strong> hajlékony ének- és basszusvonalakhoz elsimítja ezt az ugrást: felfelé a 6. fokot is felemeli (<code>f → fisz, g → gisz</code>, <em>fá → fi, szó → szi</em>); a klasszikus zenében lefelé többnyire természetesen tér vissza. A jazzben a felemelt alak végig megmarad.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Természetes a-moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Összhangzatos a-moll</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Dallamos a-moll</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Rokonságok és moduláció</span>
        <span class="k-ratio-chip">Hangnemváltás</span>
      </div>
      <h4>Hogyan függenek össze a hangnemek, és hogyan mennek át egymásba</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Párhuzamos hangnem (3 félhanggal mélyebben)</strong>
          Pontosan ugyanaz a hangkészlete és az előjegyzése: <code>C-dúr ↔ a-moll</code>, <code>G-dúr ↔ e-moll</code>. Az átmenet gyakran teljesen észrevétlen, elég hozzá a súlypont áthelyezése.
        </div>
        <div class="physics-fact-item">
          <strong>Azonos alaphangú hangnem (maggiore–minore)</strong>
          Ugyanazon a központon marad, de dúr és moll között vált: <code>C-dúr ↔ c-moll</code> (különbség: 3 előjegyzés!). Erős érzelmi színváltás (kivilágosodás, mint a „pikárdiai terc”, vagy elsötétülés).
        </div>
        <div class="physics-fact-item">
          <strong>Kvintrokonság (szomszédok a körön)</strong>
          A kör pontosan bal vagy jobb oldali szomszédai (<code>C-dúr ↔ G-dúr</code> vagy <code>F-dúr</code>) egyetlen hangban különböznek. Közös akkordokon át (pl. <code>Am</code>) folyékony, átértelmező modulációk sikerülnek.
        </div>
        <div class="physics-fact-item">
          <strong>Tercrokonság és közvetlen rükkung</strong>
          A terclépések (pl. <code>C-dúr → Asz-dúr</code> vagy <code>E-dúr</code>) egyszerre sok előjegyzést cserélnek ki, és mozibűvöletet teremtenek. A <em>rükkung</em>, vagyis az egész hangnem eltolása (+1 vagy +2 félhang a dal végén), egy csapásra növeli az energiát.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Maggiore–minore: C ↔ c</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Tercrokonság: C → Asz → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transzponáló hangszerek és hangzás</span>
        <span class="k-ratio-chip">Gyakorlat az együttesben</span>
      </div>
      <h4>Miért olvasnak a fúvósok más hangnemet, mint a zongora</h4>
      <p>
        Míg a zongorát, a hegedűt vagy a fuvolát <strong>C-ben (hangzó magasságban)</strong> írják, sok fúvós hangszer transzponáltan olvas, hogy ugyanaz a fogás a különböző méretű hangszereken is ugyanaz az írott hang maradjon:
      </p>
      <ul class="k-physics-list">
        <li><strong>B hangszerek (trombita, klarinét, tenorszaxofon):</strong> az írott <code>C</code> hangzó <code>B (Bb)</code> – trombitán és klarinéton egy nagy szekunddal mélyebben, tenorszaxofonon még egy oktávval (nagy nóna). Ha a zenekar <code>B-dúrban (2♭)</code> szól, a trombitás kényelmesen <code>C-dúrt (előjegyzés nélkül)</code> olvas!</li>
        <li><strong>Esz hangszerek (altszaxofon, baritonszaxofon):</strong> az írott <code>C</code> hangzó <code>Esz (Eb)</code> (altszaxofonon egy nagy szexttel, baritonszaxofonon még egy oktávval mélyebben). A hangzó <code>Esz-dúrhoz (3♭)</code> az altszaxofon könnyed <code>C-dúrt</code> olvas.</li>
        <li><strong>F hangszerek (kürt, angolkürt):</strong> az írott <code>C</code> hangzó <code>F</code>, vagyis egy tiszta kvinttel mélyebb az írottnál.</li>
      </ul>
      <p class="k-tip"><strong>A hangnemek karaktere:</strong> a modern, egyenletesen temperált hangolás előtt minden hangnem érezhetően másként szólt az enyhén eltérő tercek és kvintek miatt (<em>a Desz-dúr bársonyosan lágy</em>, <em>a D-dúr ragyogó</em>). Ma számszerűen mind a 12 hangnem pontosan egyforma – sajátos karakterüket azonban továbbra is az <strong>énekhang és a hangszerek fekvései</strong> formálják (üres húrok, rezonanciák és megszokott felrakások).</p>
    </article>
  `;
}
});
