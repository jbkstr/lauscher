// Lauscher • Wissen – references/modes
"use strict";

registerRenderers("modes", {
  de: function(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA
    : MODES_ENCYCLOPEDIA.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Grundprinzip</span>
        <span class="k-ratio-chip">Relativ vs. Parallel</span>
      </div>
      <h4>Was genau sind Modi (Kirchentonarten)?</h4>
      <p>
        Ein <strong>Modus</strong> entsteht, wenn wir denselben Tonvorrat verwenden, aber einen anderen Ton zum ruhenden <strong>Grundton (Tonzentrum)</strong> erklären. Auf den weißen Klaviertasten (C-Dur-Vorrat) ergibt sich so je nach Startton eine komplett andere Folge von Ganz- und Halbtonschritten: Ab <code>D</code> entsteht <em>Dorisch</em>, ab <code>E</code> <em>Phrygisch</em>, ab <code>F</code> <em>Lydisch</em>, ab <code>G</code> <em>Mixolydisch</em>, ab <code>A</code> <em>Äolisch</em> und ab <code>H</code> <em>Lokrisch</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relativ (gleiche Tasten)</h5>
          <p>Gut für Theorie &amp; Griffbilder: „D-Dorisch benutzt exakt dieselben Töne wie C-Dur.“ Fürs Gehör aber tückisch, weil oft noch C im Ohr nachklingt.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallel (gleicher Grundton!)</h5>
          <p><strong>Der Schlüssel fürs Gehör:</strong> Spiele alle 7 Modi von <code>C</code> aus! Dann zeigt ein einziger Charakterton sofort den Stimmungswechsel (z. B. <code>C → fis</code> = Lydisch, <code>C → b</code> = Mixolydisch).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Das Klang-Spektrum</span>
        <span class="k-ratio-chip">Hell → Dunkel</span>
      </div>
      <h4>Helligkeits-Reihenfolge (im Quintenzirkel)</h4>
      <p>
        Ordnet man die 7 Kirchentonarten nicht nach Stufen (1–7), sondern nach ihrer <strong>Helligkeit</strong>, ändert sich von Modus zu Modus jeweils exakt <strong>ein einziger Ton um einen Halbton nach unten</strong> – genau entlang des Quintenzirkels:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydisch (♯4)</span>
        <span class="mode-spec-chip">2. Ionisch</span>
        <span class="mode-spec-chip">3. Mixolydisch (♭7)</span>
        <span class="mode-spec-chip">4. Dorisch (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Äolisch (+♭6)</span>
        <span class="mode-spec-chip">6. Phrygisch (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrisch (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Modi filtern">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alle (${MODES_ENCYCLOPEDIA.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Dur-Familie (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Moll-Familie (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Moll-Varianten (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (Beispiel über ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Charakterton:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Schrittfolge:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Tonleiter (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkordpendel: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Kompositions-Praxis</span>
        <span class="k-ratio-chip">So bleiben Modi stabil</span>
      </div>
      <h4>Wie man modal komponiert, ohne ins normale Dur zu kippen</h4>
      <ul class="k-physics-list">
        <li><strong>Tritonus-Falle meiden:</strong> Im klassischen C-Dur bilden <code>F</code> und <code>H</code> zusammen den Tritonus des G7-Akkords, der hart nach C zieht. Vermeide in Dorisch (D) oder Mixolydisch (G) lange V7→I-Wendungen des Stamm-Dur-Akkords, sonst verliert dein Modus sein eigenes Zuhause.</li>
        <li><strong>Modale Akkordpendel nutzen:</strong> Statt komplexer 4-Akkord-Funktionsketten pendeln modale Stücke meist zwischen dem Grundakkord und genau dem Nachbarakkord, der den <strong>Charakterton</strong> trägt (z. B. <code>Cm – F</code> in C-Dorisch enthält das helle <code>A</code>).</li>
        <li><strong>Orgelpunkt (Drone):</strong> Ein liegender Grundton + Quinte im Bass verankert den Modus sofort – das Ohr hört jede Skalenstufe automatisch als Spannung relativ zu diesem Zentrum.</li>
      </ul>
    </article>
  `;
},
  en: function renderModesReferenceHTML_EN(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_EN
    : MODES_ENCYCLOPEDIA_EN.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Core Principle</span>
        <span class="k-ratio-chip">Relative vs. Parallel</span>
      </div>
      <h4>What Exactly Are Modes?</h4>
      <p>
        A <strong>mode</strong> happens when you use the exact same collection of pitches, yet elevate a different note as your resting <strong>home center (tonic)</strong>. Stick strictly to the white piano keys (C Major notes) and each starting note creates a distinct pattern of whole and half steps: start on <code>D</code> for <em>Dorian</em>, <code>E</code> for <em>Phrygian</em>, <code>F</code> for <em>Lydian</em>, <code>G</code> for <em>Mixolydian</em>, <code>A</code> for <em>Aeolian</em>, or <code>B</code> for <em>Locrian</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relative (Same Keys)</h5>
          <p>Handy for keyboard geography: “D Dorian uses the exact same keys as C Major.” Tricky for your ear at first, though, because C still tries to sound like home.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallel (Same Root!)</h5>
          <p><strong>The Ear-Training Key:</strong> Play all 7 modes starting on <code>C</code>! Now one signature note reveals the mood immediately (e.g., <code>C → F#</code> = Lydian, <code>C → Bb</code> = Mixolydian).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">The Modal Brightness Spectrum</span>
        <span class="k-ratio-chip">Bright → Dark</span>
      </div>
      <h4>Sorted by Brightness (Along the Circle of Fifths)</h4>
      <p>
        Arrange the 7 church modes from brightest to darkest rather than steps 1–7, and each step swaps literally <strong>one single pitch down a semitone</strong> — matching the Circle of Fifths:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydian (♯4)</span>
        <span class="mode-spec-chip">2. Ionian</span>
        <span class="mode-spec-chip">3. Mixolydian (♭7)</span>
        <span class="mode-spec-chip">4. Dorian (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Aeolian (+♭6)</span>
        <span class="mode-spec-chip">6. Phrygian (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrian (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filter modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">All (${MODES_ENCYCLOPEDIA_EN.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Major Family (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Minor Family (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Minor Variants (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (Example on ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Color Note:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Step Formula:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Scale (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Chord loop: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Songwriting &amp; Modal Harmony</span>
        <span class="k-ratio-chip">Holding the Modal Center</span>
      </div>
      <h4>How to Write Modally Without Slipping Back Into Major</h4>
      <ul class="k-physics-list">
        <li><strong>Dodge the Parent-Key Tritone:</strong> Inside C Major’s notes, <code>F</code> and <code>B</code> form G7’s tritone that yanks ears straight back to C. Writing in D Dorian or G Mixolydian? Avoid dwelling on G7 → C so your chosen mode keeps center stage.</li>
        <li><strong>Lean on Two-Chord Modal Loops:</strong> Rather than long four-chord chains, modal grooves shuttle gently between the tonic chord and whichever neighbor showcases the <strong>color note</strong> (e.g., <code>Cm – F</code> in C Dorian spotlights bright <code>A</code>).</li>
        <li><strong>Anchor With a Pedal Drone:</strong> Holding an open root + 5th drone in the bass pins your modal home down immediately — making every melodic color pop cleanly above it.</li>
      </ul>
    </article>
  `;
},
  nl: function renderModesReferenceHTML_NL(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_NL
    : MODES_ENCYCLOPEDIA_NL.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Kernprincipe</span>
        <span class="k-ratio-chip">Relatief vs. parallel</span>
      </div>
      <h4>Wat zijn modi precies?</h4>
      <p>
        Een <strong>modus</strong> ontstaat wanneer je precies dezelfde verzameling tonen gebruikt, maar een andere noot als rustpunt en <strong>thuisbasis (tonica)</strong> kiest. Blijf je strikt op de witte pianotoetsen (de tonen van C majeur), dan levert elke begintoon een eigen patroon van hele en halve toonafstanden op: begin op <code>D</code> voor <em>dorisch</em>, <code>E</code> voor <em>frygisch</em>, <code>F</code> voor <em>lydisch</em>, <code>G</code> voor <em>mixolydisch</em>, <code>A</code> voor <em>eolisch</em> of <code>B</code> voor <em>lokrisch</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relatief (dezelfde toetsen)</h5>
          <p>Handig voor het klavieroverzicht: “D dorisch gebruikt precies dezelfde toetsen als C majeur.” Voor je gehoor in het begin wel lastig, omdat C steeds als thuishaven probeert te klinken.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallel (dezelfde grondtoon!)</h5>
          <p><strong>De sleutel voor gehoortraining:</strong> Speel alle 7 modi vanaf <code>C</code>! Nu verraadt één kenmerkende toon meteen de sfeer (bijv. <code>C → Fis</code> = lydisch, <code>C → Bes</code> = mixolydisch).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Het modale helderheidsspectrum</span>
        <span class="k-ratio-chip">Helder → Donker</span>
      </div>
      <h4>Gesorteerd op helderheid (langs de kwintencirkel)</h4>
      <p>
        Orden de 7 kerktoonladders van helderst naar donkerst in plaats van trap 1–7, dan zakt er bij elke stap letterlijk <strong>één enkele toon een halve toon omlaag</strong> — precies volgens de kwintencirkel:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydisch (♯4)</span>
        <span class="mode-spec-chip">2. Ionisch</span>
        <span class="mode-spec-chip">3. Mixolydisch (♭7)</span>
        <span class="mode-spec-chip">4. Dorisch (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolisch (+♭6)</span>
        <span class="mode-spec-chip">6. Frygisch (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrisch (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Modi filteren">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alle (${MODES_ENCYCLOPEDIA_NL.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Majeurfamilie (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Mineurfamilie (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Mineurvarianten (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (voorbeeld op ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Karaktertoon:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Stappenformule:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Toonladder (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkoordlus: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Songwriting &amp; modale harmonie</span>
        <span class="k-ratio-chip">Het modale centrum vasthouden</span>
      </div>
      <h4>Modaal componeren zonder terug te glijden naar majeur</h4>
      <ul class="k-physics-list">
        <li><strong>Ontwijk de tritonus van de hoofdtoonsoort:</strong> Binnen de tonen van C majeur vormen <code>F</code> en <code>B</code> de tritonus van G7, die het gehoor meteen terugtrekt naar C. Schrijf je in D dorisch of G mixolydisch? Vermijd dan om te blijven hangen op G7 → C, zodat je gekozen modus centraal blijft staan.</li>
        <li><strong>Steun op modale lussen met twee akkoorden:</strong> In plaats van lange reeksen van vier akkoorden pendelen modale grooves rustig tussen het tonica-akkoord en het buurakkoord dat de <strong>karaktertoon</strong> benadrukt (bijv. <code>Cm – F</code> in C dorisch zet de heldere <code>A</code> in de schijnwerpers).</li>
        <li><strong>Veranker met een pedaaltoon (drone):</strong> Een aangehouden open grondtoon + kwint in de bas legt je modale thuisbasis meteen vast — waardoor elke melodische kleur daarboven helder uitkomt.</li>
      </ul>
    </article>
  `;
},
  da: function renderModesReferenceHTML_DA(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_DA
    : MODES_ENCYCLOPEDIA_DA.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Kerneprincip</span>
        <span class="k-ratio-chip">To måder at lytte på</span>
      </div>
      <h4>Hvad er en kirketoneart?</h4>
      <p>
        Spil på klaverets hvide tangenter. Lad først C være den tone, melodien falder til ro på. Prøv derefter at lade D være <strong>grundtonen</strong>. Du bruger stadig de samme syv toner, men hel- og halvtonetrinnene ligger nu anderledes i forhold til grundtonen. Sådan kan du høre forskel på jonisk og dorisk.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Samme toner, ny grundtone</h5>
          <p>Spil d-dorisk på de hvide tangenter. Hold et dybt D som bordun, mens du spiller. Slut melodien på D. Prøv så det samme med C som grundtone.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Samme grundtone, nye toner</h5>
          <p>Spil alle syv kirketonearter fra <code>C</code>. Sammenlign først med c-dur. I lydisk hører du <code>Fis</code> i stedet for F. I mixolydisk hører du <code>B</code> i stedet for H.</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Fra lydisk til lokrisk</span>
        <span class="k-ratio-chip">Lys → Mørk</span>
      </div>
      <h4>Sorteret efter lyshed (langs kvintcirklen)</h4>
      <p>
        Spil de syv kirketonearter med samme grundtone i rækkefølgen nedenfor. Hver gang du går videre til den næste, sænker du <strong>én tone en halvtone</strong>. Lyt efter, hvordan klangen gradvist bliver mørkere.
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydisk (♯4)</span>
        <span class="mode-spec-chip">2. Jonisk</span>
        <span class="mode-spec-chip">3. Mixolydisk (♭7)</span>
        <span class="mode-spec-chip">4. Dorisk (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Æolisk (+♭6)</span>
        <span class="mode-spec-chip">6. Frygisk (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrisk (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrer kirketonearter">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alle (${MODES_ENCYCLOPEDIA_DA.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Durfamilien (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Molfamilien (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Molvarianter (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (eksempel på ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Karaktertone:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Trinformel:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Skala (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkordfølge: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Sangskrivning &amp; modal harmoni</span>
        <span class="k-ratio-chip">Holde fast i det modale centrum</span>
      </div>
      <h4>Komponere modalt uden at glid tilbage til dur</h4>
      <ul class="k-physics-list">
        <li><strong>Undgå hovedtoneartens tritonus:</strong> Indenfor tonerne i c-dur danner <code>F</code> og <code>H</code> tritonusen i G7, som straks trækker øret tilbage til C. Skriver du i D-dorisk eller G-mixolydisk? Undgå at hvile på G7 → C, så forbliver den valgte kirketoneart i centrum.</li>
        <li><strong>Støt dig på modale to-akkordfølger:</strong> I stedet for lange firerrækker pendler modale grooves rolig mellem tonikaakkorden og naboakkorden som fremhæver <strong>karaktertonen</strong> (f.eks. løfter <code>Cm – F</code> i C-dorisk frem den lyse <code>A</code>-en).</li>
        <li><strong>Forankre med en borduntone (orgelpunkt):</strong> En liggende åben grundtone + kvint i bassen låser straks det modale hjem – så hver melodisk farve over træder krystalklart frem.</li>
      </ul>
    </article>
  `;
},
  no: function renderModesReferenceHTML_NO(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_NO
    : MODES_ENCYCLOPEDIA_NO.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Kjerneprinsipp</span>
        <span class="k-ratio-chip">Relativ vs. parallell</span>
      </div>
      <h4>Hva er egentlig modi (kirketonearter)?</h4>
      <p>
        En <strong>modus</strong> oppstår når du bruker nøyaktig det samme toneforrådet, men velger en annen tone som hvilepunkt og <strong>hjem (tonika)</strong>. Holder du deg utelukkende til de hvite pianotangentene (tonene i C-dur), gir hver starttone sitt eget mønster av hel- og halvtoner: start på <code>D</code> for <em>dorisk</em>, <code>E</code> for <em>frygisk</em>, <code>F</code> for <em>lydisk</em>, <code>G</code> for <em>miksolydisk</em>, <code>A</code> for <em>eolisk</em> eller <code>H</code> for <em>lokrisk</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relativ (samme tangenter)</h5>
          <p>Nyttig for oversikt på klaviaturet: «D-dorisk bruker nøyaktig de samme tangentene som C-dur.» For øret kan det være vrient i starten, fordi C hele tiden prøver å høres ut som hjemme.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallell (samme grunntone!)</h5>
          <p><strong>Nøkkelen til hørelære:</strong> Spill alle 7 modi fra <code>C</code>! Da avslører én karaktertone stemningen med én gang (f.eks. <code>C → Fiss</code> = lydisk, <code>C → B</code> = miksolydisk).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Det modale lyshetsspekteret</span>
        <span class="k-ratio-chip">Lys → Mørk</span>
      </div>
      <h4>Sortert etter lyshet (langs kvintsirkelen)</h4>
      <p>
        Ordner du de 7 kirketoneartene fra lysest til mørkest i stedet for trinn 1–7, synker bokstavelig talt <strong>én enkelt tone én halvtone ned</strong> på hvert steg – nøyaktig langs kvintsirkelen:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydisk (♯4)</span>
        <span class="mode-spec-chip">2. Jonisk</span>
        <span class="mode-spec-chip">3. Miksolydisk (♭7)</span>
        <span class="mode-spec-chip">4. Dorisk (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolisk (+♭6)</span>
        <span class="mode-spec-chip">6. Frygisk (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrisk (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrer modi">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alle (${MODES_ENCYCLOPEDIA_NO.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Durfamilien (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Mollfamilien (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Mollvarianter (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (eksempel på ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Karaktertone:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Trinnformel:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Skala (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkordrekke: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Låtskriving &amp; modal harmoni</span>
        <span class="k-ratio-chip">Holde fast i det modale sentrum</span>
      </div>
      <h4>Komponere modalt uten å gli tilbake til dur</h4>
      <ul class="k-physics-list">
        <li><strong>Unngå hovedtoneartens tritonus:</strong> Innenfor tonene i C-dur danner <code>F</code> og <code>H</code> tritonusen i G7, som straks trekker øret tilbake til C. Skriver du i D-dorisk eller G-miksolydisk? Unngå å hvile på G7 → C, så forblir den valgte modusen i sentrum.</li>
        <li><strong>Støtt deg på modale to-akkordsrekker:</strong> I stedet for lange firerrekker pendler modale groover rolig mellom tonikaakkorden og naboakkorden som fremhever <strong>karaktertonen</strong> (f.eks. løfter <code>Cm – F</code> i C-dorisk fram den lyse <code>A</code>-en).</li>
        <li><strong>Forankre med en borduntone (orgelpunkt):</strong> En liggende åpen grunntone + kvint i bassen låser straks det modale hjemmet – så hver melodisk farge over trer krystallklart fram.</li>
      </ul>
    </article>
  `;
},
  fr: function renderModesReferenceHTML_FR(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_FR.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Principe fondamental</span>
        <span class="k-ratio-chip">Relatif vs Parallèle</span>
      </div>
      <h4>Qu’est-ce qu’un mode, exactement ?</h4>
      <p>
        Un <strong>mode</strong> naît lorsqu’on utilise exactement les mêmes notes mais que l’on élit une autre note comme <strong>centre de repos (tonique)</strong>. Reste sur les seules touches blanches du piano (notes de Do majeur) et chaque point de départ dessine un nouvel enchaînement de tons et demi-tons : pars de <code>Ré</code> pour le <em>Dorien</em>, <code>Mi</code> pour le <em>Phrygien</em>, <code>Fa</code> pour le <em>Lydien</em>, <code>Sol</code> pour le <em>Mixolydien</em>, <code>La</code> pour l’<em>Éolien</em> ou <code>Si</code> pour le <em>Locrien</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Approche relative (Mêmes touches)</h5>
          <p>Pratique sur le clavier : « Ré Dorien utilise les mêmes touches que Do majeur. » Plus trompeur pour l’oreille au début, car Do continue d’attirer vers lui.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Approche parallèle (Même fondamentale !)</h5>
          <p><strong>La clé de l’écoute :</strong> joue les 7 modes en partant de <code>Do</code> ! Une seule note signature révèle alors aussitôt la couleur (ex. <code>Do → Fa♯</code> = Lydien, <code>Do → Si♭</code> = Mixolydien).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Le spectre de luminosité modale</span>
        <span class="k-ratio-chip">Clair → Sombre</span>
      </div>
      <h4>Classés du plus lumineux au plus sombre (selon le cycle des quintes)</h4>
      <p>
        Aligne les 7 modes ecclésiastiques du plus radieux au plus ténébreux plutôt que par degrés 1–7 : à chaque étape, une <strong>seule note descend d’un demi-ton</strong> — exactement dans l’ordre du cycle des quintes :
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydien (♯4)</span>
        <span class="mode-spec-chip">2. Ionien</span>
        <span class="mode-spec-chip">3. Mixolydien (♭7)</span>
        <span class="mode-spec-chip">4. Dorien (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Éolien (+♭6)</span>
        <span class="mode-spec-chip">6. Phrygien (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrien (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrer les modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Tous (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Famille majeure (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Famille mineure (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Variantes mineures (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (Exemple sur ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Note de couleur :</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Structure :</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Gamme (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Boucle : ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composition &amp; Harmonie modale</span>
        <span class="k-ratio-chip">Tenir le centre modal</span>
      </div>
      <h4>Écrire modal sans retomber malgré soi en Majeur</h4>
      <ul class="k-physics-list">
        <li><strong>Évite le triton de la gamme mère :</strong> Dans les notes de Do majeur, <code>Fa</code> et <code>Si</code> forment le triton de Sol7 qui tire l’oreille tout droit vers Do. Tu composes en Ré Dorien ou Sol Mixolydien ? Évite d’appuyer sur Sol7 → Do pour protéger le foyer du mode.</li>
        <li><strong>Appuie-toi sur des boucles à deux accords :</strong> Au lieu de longues cadences fonctionnelles, fais respirer ton morceau entre la tonique et l’accord voisin contenant la <strong>note caractéristique</strong> (ex. <code>Dom – Fa</code> en Do Dorien met en relief le <code>La</code> lumineux).</li>
        <li><strong>Ancre avec un bourdon (pédale) :</strong> Tenir une quinte vide à vide à la basse fixe immédiatement le centre modal — chaque intervalle caractéristique rayonne aussitôt au-dessus.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
},
  es: function renderModesReferenceHTML_ES(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_ES.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Principio fundamental</span>
        <span class="k-ratio-chip">Relativo vs. paralelo</span>
      </div>
      <h4>¿Qué es exactamente un modo?</h4>
      <p>
        Un <strong>modo</strong> nace cuando se usan exactamente las mismas notas pero se elige otra nota como <strong>centro de reposo (tónica)</strong>. Quédate solo en las teclas blancas del piano (notas de Do mayor) y cada punto de partida dibuja una nueva secuencia de tonos y semitonos: empieza en <code>Re</code> para el <em>dórico</em>, <code>Mi</code> para el <em>frigio</em>, <code>Fa</code> para el <em>lidio</em>, <code>Sol</code> para el <em>mixolidio</em>, <code>La</code> para el <em>eólico</em> o <code>Si</code> para el <em>locrio</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Enfoque relativo (mismas teclas)</h5>
          <p>Práctico en el teclado: «Re dórico usa las mismas teclas que Do mayor». Al principio engaña más al oído, porque Do sigue atrayéndolo.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Enfoque paralelo (¡misma fundamental!)</h5>
          <p><strong>La clave de la escucha:</strong> ¡toca los 7 modos partiendo de <code>Do</code>! Una sola nota distintiva revela entonces el color al instante (p. ej., <code>Do → Fa♯</code> = lidio, <code>Do → Si♭</code> = mixolidio).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">El espectro de luminosidad modal</span>
        <span class="k-ratio-chip">Claro → oscuro</span>
      </div>
      <h4>Ordenados del más luminoso al más oscuro (según el círculo de quintas)</h4>
      <p>
        Ordena los 7 modos eclesiásticos del más radiante al más tenebroso en lugar de por grados 1–7: en cada paso, <strong>una sola nota baja un semitono</strong>, exactamente en el orden del círculo de quintas:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidio (♯4)</span>
        <span class="mode-spec-chip">2. Jónico</span>
        <span class="mode-spec-chip">3. Mixolidio (♭7)</span>
        <span class="mode-spec-chip">4. Dórico (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eólico (+♭6)</span>
        <span class="mode-spec-chip">6. Frigio (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrio (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrar los modos">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Todos (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Familia mayor (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Familia menor (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Variantes menores (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (ejemplo sobre ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Nota de color:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Estructura:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Escala (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Bucle: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composición &amp; armonía modal</span>
        <span class="k-ratio-chip">Mantener el centro modal</span>
      </div>
      <h4>Escribir modal sin recaer sin querer en mayor</h4>
      <ul class="k-physics-list">
        <li><strong>Evita el tritono de la escala madre:</strong> En las notas de Do mayor, <code>Fa</code> y <code>Si</code> forman el tritono de Sol7, que arrastra el oído directamente hacia Do. ¿Compones en Re dórico o Sol mixolidio? Evita insistir en Sol7 → Do para proteger el hogar del modo.</li>
        <li><strong>Apóyate en bucles de dos acordes:</strong> En lugar de largas cadencias funcionales, haz respirar tu pieza entre la tónica y el acorde vecino que contiene la <strong>nota característica</strong> (p. ej., <code>Dom – Fa</code> en Do dórico realza el <code>La</code> luminoso).</li>
        <li><strong>Ancla con un bordón (pedal):</strong> Mantener una quinta vacía en el bajo fija al instante el centro modal: cada intervalo característico brilla enseguida por encima.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
},
  it: function renderModesReferenceHTML_IT(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_IT.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Principio fondamentale</span>
        <span class="k-ratio-chip">Relativo vs. parallelo</span>
      </div>
      <h4>Che cos’è esattamente un modo?</h4>
      <p>
        Un <strong>modo</strong> nasce quando si usano esattamente le stesse note ma si sceglie un’altra nota come <strong>centro di riposo (tonica)</strong>. Resta solo sui tasti bianchi del pianoforte (le note di Do maggiore) e ogni punto di partenza disegna una nuova sequenza di toni e semitoni: parti da <code>Re</code> per il <em>dorico</em>, <code>Mi</code> per il <em>frigio</em>, <code>Fa</code> per il <em>lidio</em>, <code>Sol</code> per il <em>misolidio</em>, <code>La</code> per l’<em>eolio</em> o <code>Si</code> per il <em>locrio</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Approccio relativo (stessi tasti)</h5>
          <p>Pratico sulla tastiera: «Re dorico usa gli stessi tasti di Do maggiore». All’inizio inganna di più l’orecchio, perché Do continua ad attirarlo.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Approccio parallelo (stessa fondamentale!)</h5>
          <p><strong>La chiave dell’ascolto:</strong> suona tutti i 7 modi partendo da <code>Do</code>! Una sola nota distintiva rivela subito il colore del modo (ad es. <code>Do → Fa♯</code> = lidio, <code>Do → Si♭</code> = misolidio).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Lo spettro di luminosità modale</span>
        <span class="k-ratio-chip">Chiaro → scuro</span>
      </div>
      <h4>Ordinati dal più luminoso al più scuro (secondo il circolo delle quinte)</h4>
      <p>
        Ordina i 7 modi ecclesiastici dal più radioso al più cupo anziché per gradi 1–7: a ogni passo, <strong>una sola nota scende di un semitono</strong>, esattamente nell’ordine del circolo delle quinte:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidio (♯4)</span>
        <span class="mode-spec-chip">2. Ionico</span>
        <span class="mode-spec-chip">3. Misolidio (♭7)</span>
        <span class="mode-spec-chip">4. Dorico (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolio (+♭6)</span>
        <span class="mode-spec-chip">6. Frigio (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrio (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtra i modi">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Tutti (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Famiglia maggiore (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Famiglia minore (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Varianti minori (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (esempio su ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Nota caratteristica:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Struttura:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Scala (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Loop: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composizione &amp; armonia modale</span>
        <span class="k-ratio-chip">Mantenere il centro modale</span>
      </div>
      <h4>Scrivere in modo modale senza ricadere involontariamente nel maggiore</h4>
      <ul class="k-physics-list">
        <li><strong>Evita il tritono della scala madre:</strong> Nelle note di Do maggiore, <code>Fa</code> e <code>Si</code> formano il tritono di Sol7, che trascina subito l’orecchio verso Do. Stai componendo in Re dorico o Sol misolidio? Evita di insistere su Sol7 → Do per proteggere il centro del modo.</li>
        <li><strong>Appoggiati su loop di due accordi:</strong> Al posto di lunghe cadenze funzionali, fai respirare il brano tra la tonica e l’accordo vicino che contiene la <strong>nota caratteristica</strong> (ad es. <code>Dom – Fa</code> in Do dorico fa brillare il <code>La</code> luminoso).</li>
        <li><strong>Ancora il brano con un bordone (pedale):</strong> Tenere una quinta vuota al basso fissa all’istante il centro modale: ogni intervallo caratteristico risalta subito al di sopra.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
},
  pl: function renderModesReferenceHTML_PL(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_PL
    : MODES_ENCYCLOPEDIA_PL.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Główna zasada</span>
        <span class="k-ratio-chip">Relatywnie vs. równolegle</span>
      </div>
      <h4>Czym są tryby (skale kościelne / modalne)?</h4>
      <p>
        <strong>Modus (tryb)</strong> powstaje wtedy, gdy bierzesz dokładnie ten sam zestaw dźwięków, lecz przenosisz środek ciężkości (<strong>tonikę</strong>) na inną nutę. Na samych białych klawiszach (materiale C-dur) każdy inny punkt startu daje inny układ całych tonów i półtonów: zacznij od <code>D</code> — dostaniesz <em>dorycką</em>, od <code>E</code> — <em>frygijską</em>, od <code>F</code> — <em>lidyjską</em>, od <code>G</code> — <em>miksolidyjską</em>, od <code>A</code> — <em>eolską</em>, od <code>H</code> — <em>lokrycką</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Podejście relatywne (Te same klawisze)</h5>
          <p>Wygodne na klawiaturze: „D-dorycka używa tych samych białych klawiszy co C-dur”. Dla ucha bywa jednak zwodnicze, bo pamięć nadal ściąga do C jako domu.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Podejście równoległe (Wspólna tonika!)</h5>
          <p><strong>Klucz do kształcenia słuchu:</strong> zagraj wszystkie 7 skal od dźwięku <code>C</code>! Wtedy jedna nuta charakterystyczna natychmiast zdradza nastrój (np. <code>C → Fis</code> = lidyjska, <code>C → B</code> = miksolidyjska).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Spektrum jasności skal</span>
        <span class="k-ratio-chip">Jasna → ciemna</span>
      </div>
      <h4>Uporządkowane według jasności (wzdłuż koła kwintowego)</h4>
      <p>
        Ułóż 7 trybów od najbardziej świetlistego do najciemniejszego zamiast kolejności stopni 1–7 — każdy kolejny krok obniża dokładnie <strong>jeden dźwięk o półton</strong>, krok po kroku jak koło kwintowe:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidyjski (♯4)</span>
        <span class="mode-spec-chip">2. Joński</span>
        <span class="mode-spec-chip">3. Miksolidyjski (♭7)</span>
        <span class="mode-spec-chip">4. Dorycki (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolski (+♭6)</span>
        <span class="mode-spec-chip">6. Frygijski (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrycki (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtruj tryby">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Wszystkie (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Durowe (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Molowe (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Odmiany moll (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "variant" ? "tag-sage" : "tag-lilac"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (przykład od ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Dźwięk charakterystyczny:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Budowa kroków (C/P):</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Skala (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Zwrot akordowy: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
},
  cs: function renderModesReferenceHTML_CS(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_CS
    : MODES_ENCYCLOPEDIA_CS.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Základní princip</span> <span class="k-ratio-chip">Stejné tóny vs. stejný základ</span>
      </div>
      <h4>Co přesně jsou mody (církevní stupnice)?</h4>
      <p>
        <strong>Modus</strong> vznikne, když použijeme stejnou zásobu tónů, ale za klidný <strong>základní tón (tonální centrum)</strong> prohlásíme jiný tón. Na bílých klávesách klavíru (tóny C dur) tak podle výchozího tónu vznikne úplně jiný sled celých tónů a půltónů: od <code>D</code> vznikne <em>dórský</em>, od <code>E</code> <em>frygický</em>, od <code>F</code> <em>lydický</em>, od <code>G</code> <em>mixolydický</em>, od <code>A</code> <em>aiolský</em> a od <code>H</code> <em>lokrický</em> modus.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Se stejnými tóny (stejné klávesy)</h5>
          <p>Dobré pro teorii a hmaty: „D dórská používá přesně stejné tóny jako C dur.“ Pro sluch je to ale záludné, protože v uchu často ještě doznívá C.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Se stejným základním tónem!</h5>
          <p><strong>Klíč pro sluch:</strong> Zahraj všech 7 modů od <code>C</code>! Změnu nálady pak hned ukáže jediný charakteristický tón (např. <code>C → fis</code> = lydický, <code>C → b</code> = mixolydický).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Zvukové spektrum</span> <span class="k-ratio-chip">Světlé → temné</span>
      </div>
      <h4>Pořadí podle jasu (v kvintovém kruhu)</h4>
      <p>
        Když 7 církevních modů neseřadíš podle stupňů (1–7), ale podle <strong>jasu</strong>, změní se od modu k modu vždy <strong>jediný tón o půltón dolů</strong> – přesně podél kvintového kruhu:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydický (♯4)</span> <span class="mode-spec-chip">2. Jónský</span> <span class="mode-spec-chip">3. Mixolydický (♭7)</span> <span class="mode-spec-chip">4. Dórský (♭3, ♭7)</span> <span class="mode-spec-chip">5. Aiolský (+♭6)</span> <span class="mode-spec-chip">6. Frygický (+♭2)</span> <span class="mode-spec-chip is-dark">7. Lokrický (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrovat mody">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Všechny (${MODES_ENCYCLOPEDIA_CS.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Durová rodina (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Mollová rodina (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Mollové varianty (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (příklad od ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Charakteristický tón:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Sled kroků:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Stupnice (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Střídání akordů: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Skladatelská praxe</span> <span class="k-ratio-chip">Jak mody udržet stabilní</span>
      </div>
      <h4>Jak skládat modálně a nesklouznout do běžného dur</h4>
      <ul class="k-physics-list">
        <li><strong>Vyhni se tritónové pasti:</strong> V klasickém C dur tvoří <code>F</code> a <code>H</code> dohromady tritón akordu G7, který silně táhne k C. V dórském modu (D) nebo mixolydickém (G) se vyhni dlouhým obratům V7→I základní durové tóniny, jinak tvůj modus ztratí vlastní domov.</li>
        <li><strong>Používej modální střídání akordů:</strong> Místo složitých funkčních řetězů o 4 akordech se modální skladby většinou pohupují mezi základním akordem a právě tím sousedním akordem, který nese <strong>charakteristický tón</strong> (např. <code>Cm – F</code> v C dórském modu obsahuje světlé <code>A</code>).</li>
        <li><strong>Prodleva (bordun):</strong> Držený základní tón + kvinta v base modus hned ukotví – ucho automaticky slyší každý stupeň stupnice jako napětí vůči tomuto centru.</li>
      </ul>
    </article>
  `;
},
  tr: function renderModesReferenceHTML_TR(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_TR.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Temel ilke</span>
        <span class="k-ratio-chip">İlgili vs. paralel</span>
      </div>
      <h4>Mod tam olarak nedir?</h4>
      <p>
        Bir <strong>mod</strong>, birebir aynı notaları kullanıp başka bir notayı <strong>dinginlik merkezi (tonik)</strong> seçtiğinde doğar. Sadece piyanonun beyaz tuşlarında kal (Do majör notaları); her başlangıç noktası yeni bir tam-yarım ton dizilimi çizer: <code>Re</code>'den başla <em>doryen</em>, <code>Mi</code>'den <em>frigyen</em>, <code>Fa</code>'dan <em>lidyen</em>, <code>Sol</code>'dan <em>miksolidyen</em>, <code>La</code>'dan <em>eolyen</em> veya <code>Si</code>'den <em>lokriyen</em> elde edersin.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. İlgili yaklaşım (aynı tuşlar)</h5>
          <p>Klavyede pratiktir: «Re doryen, Do majörle aynı tuşları kullanır.» Başlangıçta kulağı biraz yanıltabilir çünkü Do hâlâ çekim uygular.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Paralel yaklaşım (aynı kök ses!)</h5>
          <p><strong>Dinlemenin anahtarı:</strong> 7 modun tamamını <code>Do</code>'dan başlayarak çal! Tek bir ayırt edici nota modun rengini anında ele verir (ör. <code>Do → Fa♯</code> = lidyen, <code>Do → Si♭</code> = miksolidyen).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Modal parlaklık spektrumu</span>
        <span class="k-ratio-chip">Açık → koyu</span>
      </div>
      <h4>En parlaktan en koyuya sıralama (beşliler çemberine göre)</h4>
      <p>
        7 kilise modunu 1–7 derecelerine göre değil en ışıltılıdan en karanlığa doğru sırala: her adımda <strong>yalnızca tek bir nota bir yarım ton iner</strong>, tam olarak beşliler çemberi sırasıyla:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidyen (♯4)</span>
        <span class="mode-spec-chip">2. İyonik</span>
        <span class="mode-spec-chip">3. Miksolidyen (♭7)</span>
        <span class="mode-spec-chip">4. Doryen (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolyen (+♭6)</span>
        <span class="mode-spec-chip">6. Frigyen (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokriyen (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Modları filtrele">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Tümü (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Majör ailesi (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Minör ailesi (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Minör varyantları (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (${m.rootLabel} örneği)</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Karakteristik nota:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Yapı:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Dizi (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Döngü: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Bestecilik &amp; modal armoni</span>
        <span class="k-ratio-chip">Modal merkezi korumak</span>
      </div>
      <h4>İstemeden majöre kaymadan modal yazmak</h4>
      <ul class="k-physics-list">
        <li><strong>Ana dizinin tritonundan kaçın:</strong> Do majör notalarında <code>Fa</code> ve <code>Si</code>, kulağı hemen Do'ya çeken Sol7 tritonunu kurar. Re doryen veya Sol miksolidyen mi besteliyorsun? Modun merkezini korumak için Sol7 → Do üzerinde ısrar etmekten kaçın.</li>
        <li><strong>İki akorlu döngülere yaslan:</strong> Uzun işlevsel kadanslar yerine parçayı tonik ile <strong>karakteristik notayı</strong> içeren komşu akor arasında nefes aldır (ör. Do doryende <code>Dom – Fa</code>, parlak <code>La</code>'yı parlatır).</li>
        <li><strong>Parçayı bir dem sesiyle (pedal) sabitle:</strong> Basta boş bir beşli tutmak modal merkezi anında kilitler: her karakteristik aralık bunun üzerinde hemen öne çıkar.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
},
  uk: function renderModesReferenceHTML_UK(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_UK
    : MODES_ENCYCLOPEDIA_UK.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Головний принцип</span>
        <span class="k-ratio-chip">Відносний vs. паралельний</span>
      </div>
      <h4>Що таке лади (церковні модуси)?</h4>
      <p>
        <strong>Лад</strong> виникає, коли ти береш точно той самий набір нот, але призначаєш центром тяжіння (<strong>тонікою</strong>) інший звук. На самих лише білих клавішах (нотах до мажору) кожна нова стартова клавіша дає інший візерунок тонів і півтонів: почни від <code>D</code> — вийде <em>дорійський</em>, від <code>E</code> — <em>фригійський</em>, від <code>F</code> — <em>лідійський</em>, від <code>G</code> — <em>міксолідійський</em>, від <code>A</code> — <em>еолійський</em>, від <code>B</code> — <em>локрійський</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Відносний погляд (Ті самі клавіші)</h5>
          <p>Зручно для орієнтації на клавіатурі: «Ре дорійський має ті самі білі клавіші, що й До мажор». Проте на слух спершу підступно, бо вухо ще тягне до До як до дому.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Паралельний погляд (Спільна тоніка!)</h5>
          <p><strong>Ключ для розвитку слуху:</strong> грай усі 7 ладів від ноти <code>C</code>! Тоді єдина характерна нота миттєво видає настрій (напр. <code>C → F#</code> = лідійський, <code>C → Bb</code> = міксолідійський).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Спектр яскравості ладів</span>
        <span class="k-ratio-chip">Світлий → темний</span>
      </div>
      <h4>Упорядковано за світлом (удовж кварто-квінтового кола)</h4>
      <p>
        Розташуй 7 ладів від найсяйнішого до найтемнішого замість порядку ступенів 1–7 — і кожен крок опускатиме рівно <strong>одну ноту на півтон</strong>, точно повторюючи рух кварто-квінтовим колом:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Лідійський (♯4)</span>
        <span class="mode-spec-chip">2. Іонійський</span>
        <span class="mode-spec-chip">3. Міксолідійський (♭7)</span>
        <span class="mode-spec-chip">4. Дорійський (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Еолійський (+♭6)</span>
        <span class="mode-spec-chip">6. Фригійський (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Локрійський (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Фільтрувати лади">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Усі (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Мажорні (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Мінорні (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Варіанти мінору (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "variant" ? "tag-sage" : "tag-lilac"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (приклад від ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Барвиста нота:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Будова тонів (Т/П):</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Гама (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Зворот: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
},
  ur: function renderModesReferenceHTML_UR(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_UR
    : MODES_ENCYCLOPEDIA_UR.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">بنیادی اصول</span>
        <span class="k-ratio-chip">نسبتی بمقابلہ متوازی</span>
      </div>
      <h4>موڈز (Modes) دراصل کیا ہوتے ہیں؟</h4>
      <p>
        <strong>موڈ</strong> تب بنتا ہے جب آپ عین وہی سات سُر رکھیں مگر کسی دوسرے سُر کو اپنا گھر یعنی <strong>ٹانک (سا)</strong> مان لیں۔ صرف سفید کنجیاں (C میجر) رکھیں اور ہر نیا نقطہ آغاز الگ مزاج بناتا ہے: <code>D</code> سے <em>ڈورین</em>، <code>E</code> سے <em>فریجین</em>، <code>F</code> سے <em>لِڈین</em>، <code>G</code> سے <em>مکسولیڈین</em>، <code>A</code> سے <em>ایولین</em> اور <code>B</code> سے <em>لوکرین</em>۔
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. نسبتی (Relative — ایک ہی کنجیاں)</h5>
          <p>کی بورڈ پر مقام جاننے کے لیے آسان: «D ڈورین عین C میجر کی سفید کنجیاں استعمال کرتا ہے۔» مگر شروع میں کان C کو ہی گھر سمجھتا رہتا ہے۔</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. متوازی (Parallel — ایک ہی جڑ!)</h5>
          <p><strong>کان کی تربیت کی کنجی:</strong> ساتوں موڈز کو <code>C</code> ہی سے شروع کر کے سنیں! فوراً ایک خاص امتیازی سُر پورا مزاج کھول دیتا ہے (مثلاً <code>C → F#</code> = لِڈین، <code>C → Bb</code> = مکسولیڈین)۔</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">موڈل چمک کا اسپیکٹرم</span>
        <span class="k-ratio-chip">روشن تا گہرا</span>
      </div>
      <h4>چمک کے مطابق ترتیب (سرکل آف ففتھس کے ساتھ)</h4>
      <p>
        1 سے 7 کے بجائے ساتوں موڈز کو روشن ترین سے گہرے ترین تک ترتیب دیں تو ہر قدم پر عین <strong>ایک سُر آدھا قدم نیچے</strong> اترتا ہے:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. لِڈین (⁦♯4⁩)</span>
        <span class="mode-spec-chip">2. آئیونین</span>
        <span class="mode-spec-chip">3. مکسولیڈین (⁦♭7⁩)</span>
        <span class="mode-spec-chip">4. ڈورین (⁦♭3, ♭7⁩)</span>
        <span class="mode-spec-chip">5. ایولین (+⁦♭6⁩)</span>
        <span class="mode-spec-chip">6. فریجین (+⁦♭2⁩)</span>
        <span class="mode-spec-chip is-dark">7. لوکرین (+⁦♭5⁩)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="موڈز فلٹر کریں">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">تمام (${MODES_ENCYCLOPEDIA_UR.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">میجر خاندان (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">مائنر خاندان (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">مائنر اقسام (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (${m.rootLabel} پر مثال)</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>امتیازی سُر:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>قدموں کا فارمولا:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ اسکیل (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ کورڈ لوپ: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">گیت نگاری اور موڈل ہارمونی</span>
        <span class="k-ratio-chip">مرکز قائم رکھنا</span>
      </div>
      <h4>موڈل موسیقی لکھتے ہوئے واپس میجر میں پھسلنے سے کیسے بچیں</h4>
      <ul class="k-physics-list">
        <li><strong>اصل کلید کے ٹرائی ٹون سے بچیں:</strong> سفید کنجیوں میں <code>F</code> اور <code>B</code> مل کر G7 کا ٹرائی ٹون بناتے ہیں جو کان کو واپس C کی طرف کھینچتا ہے۔ D ڈورین میں G7 → C بجانے سے گریز کریں۔</li>
        <li><strong>دو کورڈز کے موڈل لوپس استعمال کریں:</strong> طویل کورڈ سلسلوں کے بجائے ٹانک اور اس پڑوسی کورڈ پر جھولیں جو <strong>امتیازی سُر</strong> چمکائے (مثلاً C ڈورین میں <code>Cm – F</code> روشن <code>A</code> ابھارتا ہے)۔</li>
        <li><strong>باس ڈرون (تانپورہ انداز) قائم کریں:</strong> جڑ + ففتھ کا مستقل ڈرون بجانے سے موڈ کا گھر مضبوط رہتا ہے اور ہر امتیازی سُر چمک اٹھتا ہے۔</li>
      </ul>
    </article>
  `;
},
  ar: function renderModesReferenceHTML_AR(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_AR.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">المبدأ الأساسي</span>
        <span class="k-ratio-chip">النسبي مقابل الموازي</span>
      </div>
      <h4>ما هو النمط (Mode) بالضبط؟</h4>
      <p>
        ينشأ <strong>النمط (Mode)</strong> عندما تستخدم مجموعة النغمات نفسها تماماً، ولكنك تختار نغمة مختلفة لتكون <strong>مركز الاستقرار (درجة القرار / التونيك)</strong>. ابقَ على المفاتيح البيضاء للبيانو فقط (نغمات C كبير)؛ كل نقطة بداية ترسم تسلسلاً جديداً من الأبعاد الكاملة والأنصاف: ابدأ من <code>D</code> فتحصل على <em>الدوري</em>، ومن <code>E</code> على <em>الفريجي</em>، ومن <code>F</code> على <em>الليدي</em>، ومن <code>G</code> على <em>الميكسوليدي</em>، ومن <code>A</code> على <em>الإيولي</em>، ومن <code>B</code> على <em>اللوكري</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. المقاربة النسبية (المفاتيح نفسها)</h5>
          <p>عملية لمعرفة جغرافية لوحة المفاتيح: «D دوري يستخدم مفاتيح C كبير نفسها». لكنها قد تربك الأذن في البداية لأن C لا تزال تمارس جاذبيتها.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. المقاربة الموازية (النغمة الأساسية نفسها!)</h5>
          <p><strong>مفتاح تدريب الأذن:</strong> اعزف الأنماط السبعة كلها بدءاً من <code>C</code>! عندها تكشف نغمة مميِّزة واحدة لون النمط فوراً (مثل <code>C → F♯</code> = ليدي، <code>C → Bb</code> = ميكسوليدي).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">طيف الإشراق النمطي</span>
        <span class="k-ratio-chip">مشرق ← داكن</span>
      </div>
      <h4>الترتيب من الأكثر إشراقاً إلى الأكثر قتامة (وفق دائرة الخامسات)</h4>
      <p>
        رتّب الأنماط السبعة من الأكثر إشراقاً إلى الأكثر قتامة بدلاً من الدرجات 1–7: في كل خطوة <strong>تنخفض نغمة واحدة فقط بمقدار نصف بُعد</strong>، تماماً وفق ترتيب دائرة الخامسات:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. ليدي (⁦♯4⁩)</span>
        <span class="mode-spec-chip">2. أيوني</span>
        <span class="mode-spec-chip">3. ميكسوليدي (⁦♭7⁩)</span>
        <span class="mode-spec-chip">4. دوري (⁦♭3, ♭7⁩)</span>
        <span class="mode-spec-chip">5. إيولي (+⁦♭6⁩)</span>
        <span class="mode-spec-chip">6. فريجي (+⁦♭2⁩)</span>
        <span class="mode-spec-chip is-dark">7. لوكري (+⁦♭5⁩)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="تصفية الأنماط">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">الكل (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">عائلة الكبير (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">عائلة الصغير (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">تنويعات الصغير (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (مثال على ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>النغمة المميِّزة:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>البنية:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ السلم (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ حلقة تآلفات: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">التأليف والهارموني النمطي</span>
        <span class="k-ratio-chip">الحفاظ على مركز النمط</span>
      </div>
      <h4>كيف تؤلف نمطياً دون الانزلاق إلى السلم الكبير؟</h4>
      <ul class="k-physics-list">
        <li><strong>تجنّب ترايتون السلم الأم:</strong> ضمن نغمات C كبير، يشكّل <code>F</code> و<code>B</code> ترايتون G7 الذي يجذب الأذن فوراً نحو C. هل تؤلف على D دوري أو G ميكسوليدي؟ تجنّب الإلحاح على G7 → C كي يحافظ نمطك على مركزه.</li>
        <li><strong>اعتمد على حلقات من تآلفين:</strong> بدلاً من القفلات الوظيفية الطويلة، دع القطعة تتنفس بين تآلف القرار والتآلف المجاور الذي يضم <strong>النغمة المميِّزة</strong> (مثل <code>Cm – F</code> في C دوري لإبراز <code>A</code> المشرقة).</li>
        <li><strong>ثبّت القطعة بنغمة قرار مستمرة (Pedal):</strong> إبقاء خامسة مفتوحة في الباص يرسّخ المركز النمطي فوراً، فتبرز كل مسافة مميِّزة فوقها بوضوح تام.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
},
  sv: function renderModesReferenceHTML_SV(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_SV
    : MODES_ENCYCLOPEDIA_SV.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Grundprincip</span>
        <span class="k-ratio-chip">Relativt eller parallellt</span>
      </div>
      <h4>Vad är egentligen modus (kyrkotonarter)?</h4>
      <p>
        Ett <strong>modus</strong> uppstår när vi använder samma tonförråd men gör en annan ton till vilande <strong>grundton (toncentrum)</strong>. På pianots vita tangenter (tonerna i C-dur) får man beroende på startton en helt annan följd av hel- och halvtonssteg: från <code>D</code> blir det <em>dorisk</em>, från <code>E</code> <em>frygisk</em>, från <code>F</code> <em>lydisk</em>, från <code>G</code> <em>mixolydisk</em>, från <code>A</code> <em>eolisk</em> och från <code>B</code> <em>lokrisk</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relativt (samma tangenter)</h5>
          <p>Bra för teori &amp; greppbilder: ”D-dorisk använder exakt samma toner som C-dur.” Men lömskt för gehöret, eftersom C ofta klingar kvar i örat.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallellt (samma grundton!)</h5>
          <p><strong>Nyckeln för gehöret:</strong> Spela alla 7 modus från <code>C</code>! Då visar en enda karaktärston direkt hur stämningen byts (t.ex. <code>C → fiss</code> = lydisk, <code>C → bess</code> = mixolydisk).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Klangspektrumet</span>
        <span class="k-ratio-chip">Ljust → mörkt</span>
      </div>
      <h4>Ordning efter ljusstyrka (i kvintcirkeln)</h4>
      <p>
        Ordnar man de 7 kyrkotonarterna efter <strong>ljusstyrka</strong> i stället för efter steg (1–7), ändras från modus till modus exakt <strong>en enda ton en halvton nedåt</strong>, precis längs kvintcirkeln:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydisk (♯4)</span>
        <span class="mode-spec-chip">2. Jonisk</span>
        <span class="mode-spec-chip">3. Mixolydisk (♭7)</span>
        <span class="mode-spec-chip">4. Dorisk (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolisk (+♭6)</span>
        <span class="mode-spec-chip">6. Frygisk (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrisk (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrera modus">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alla (${MODES_ENCYCLOPEDIA_SV.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Durfamiljen (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Mollfamiljen (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Mollvarianter (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (exempel från ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Karaktärston:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Stegföljd:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Skala (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Ackordslinga: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Komponera i praktiken</span>
        <span class="k-ratio-chip">Så håller sig modus stabila</span>
      </div>
      <h4>Komponera modalt utan att tippa över i vanlig dur</h4>
      <ul class="k-physics-list">
        <li><strong>Undvik tritonusfällan:</strong> I klassisk C-dur bildar <code>F</code> och <code>B</code> tillsammans tritonus i G7-ackordet, som drar hårt mot C. Undvik i dorisk (D) och mixolydisk (G) långa V7→I-vändningar från den ursprungliga durtonarten, annars tappar ditt modus sitt eget hem.</li>
        <li><strong>Använd modala ackordslingor:</strong> I stället för komplexa funktionskedjor med 4 ackord pendlar modala stycken oftast mellan grundackordet och just det grannackord som bär <strong>karaktärstonen</strong> (t.ex. innehåller <code>Cm – F</code> i C-dorisk det ljusa <code>A</code>).</li>
        <li><strong>Orgelpunkt (bordun):</strong> En liggande grundton + kvint i basen förankrar moduset direkt. Örat hör varje skalsteg som en spänning i förhållande till det centrumet.</li>
      </ul>
    </article>
  `;
},
  el: function renderModesReferenceHTML_EL(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_EL
    : MODES_ENCYCLOPEDIA_EL.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Βασική αρχή</span>
        <span class="k-ratio-chip">Σχετικοί και ομώνυμοι</span>
      </div>
      <h4>Τι ακριβώς είναι οι τρόποι;</h4>
      <p>
        Ένας <strong>τρόπος</strong> γεννιέται όταν χρησιμοποιείς ακριβώς τις ίδιες νότες, αλλά κάνεις άλλη νότα <strong>κέντρο και σπίτι (τονική)</strong>. Μείνε μόνο στα άσπρα πλήκτρα του πιάνου (οι νότες της Ντο μείζονας) και κάθε αρχική νότα δίνει άλλη σειρά από τόνους και ημιτόνια: από <code>ρε</code> έχεις <em>δώριο</em>, από <code>μι</code> <em>φρύγιο</em>, από <code>φα</code> <em>λύδιο</em>, από <code>σολ</code> <em>μιξολύδιο</em>, από <code>λα</code> <em>αιολικό</em> και από <code>σι</code> <em>λόκριο</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Σχετικοί (ίδια πλήκτρα)</h5>
          <p>Πρακτικό για τη γεωγραφία των πλήκτρων: «ο Ρε δώριος έχει ακριβώς τα ίδια πλήκτρα με τη Ντο μείζονα». Στην αρχή όμως μπερδεύει το αυτί, γιατί η ντο θέλει ακόμη να ακούγεται σαν σπίτι.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Ομώνυμοι (ίδια θεμέλιος!)</h5>
          <p><strong>Το κλειδί για το αυτί:</strong> Παίξε και τους 7 τρόπους από <code>ντο</code>! Τώρα μία χαρακτηριστική νότα δείχνει αμέσως τη διάθεση (π.χ. <code>ντο → φα♯</code> = λύδιος, <code>ντο → σι♭</code> = μιξολύδιος).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Το φάσμα φωτεινότητας των τρόπων</span>
        <span class="k-ratio-chip">Φωτεινό → σκοτεινό</span>
      </div>
      <h4>Στη σειρά με βάση τη φωτεινότητα (όπως στον κύκλο των πεμπτών)</h4>
      <p>
        Βάλε τους 7 τρόπους από τον πιο φωτεινό στον πιο σκοτεινό και όχι με τις βαθμίδες 1–7. Τότε κάθε βήμα κατεβάζει <strong>μία μόνο νότα κατά ένα ημιτόνιο</strong>, ακριβώς όπως στον κύκλο των πεμπτών:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Λύδιος (♯4)</span>
        <span class="mode-spec-chip">2. Ιωνικός</span>
        <span class="mode-spec-chip">3. Μιξολύδιος (♭7)</span>
        <span class="mode-spec-chip">4. Δώριος (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Αιολικός (+♭6)</span>
        <span class="mode-spec-chip">6. Φρύγιος (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Λόκριος (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Φίλτρο τρόπων">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Όλοι (${MODES_ENCYCLOPEDIA_EL.length})</button>
      <button class="k-filter-pill ${familyFilter === "μείζονα" ? "active" : ""}" aria-pressed="${familyFilter === "μείζονα"}" data-mfilter="major">Οικογένεια μείζονας (3)</button>
      <button class="k-filter-pill ${familyFilter === "ελάσσονα" ? "active" : ""}" aria-pressed="${familyFilter === "ελάσσονα"}" data-mfilter="minor">Οικογένεια ελάσσονας (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Παραλλαγές ελάσσονας (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "μείζονα" ? "tag-peach" : m.family === "ελάσσονα" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (παράδειγμα από ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Νότα-χρώμα:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Σειρά βημάτων:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Κλίμακα (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Λούπα συγχορδιών: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Τραγουδοποιία και τροπική αρμονία</span>
        <span class="k-ratio-chip">Κράτα το κέντρο του τρόπου</span>
      </div>
      <h4>Πώς γράφεις σε τρόπο χωρίς να γλιστράς πίσω στη μείζονα</h4>
      <ul class="k-physics-list">
        <li><strong>Απόφυγε το τρίτονο της αρχικής τονικότητας:</strong> Στις νότες της Ντο μείζονας, η <code>φα</code> και η <code>σι</code> σχηματίζουν το τρίτονο της G7, που τραβά το αυτί κατευθείαν στη ντο. Γράφεις σε Ρε δώριο ή Σολ μιξολύδιο; Μη μένεις πολύ στο G7 → C, για να κρατήσει το κέντρο ο τρόπος που διάλεξες.</li>
        <li><strong>Χτίσε πάνω σε λούπες δύο συγχορδιών:</strong> Αντί για μεγάλες αλυσίδες συγχορδιών, τα τροπικά γκρουβ πηγαινοέρχονται ήρεμα ανάμεσα στην τονική και σε εκείνη τη γειτονική συγχορδία που δείχνει τη <strong>νότα-χρώμα</strong> (π.χ. το <code>Cm – F</code> στον Ντο δώριο φωτίζει τη <code>λα</code>).</li>
        <li><strong>Στερέωσε με ισοκράτη:</strong> Ένας ανοιχτός ισοκράτης θεμέλιου και πέμπτης στο μπάσο ορίζει αμέσως το σπίτι του τρόπου. Κάθε χρώμα της μελωδίας ξεχωρίζει καθαρά από πάνω.</li>
      </ul>
    </article>
  `;
},
  fi: function renderModesReferenceHTML_FI(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_FI
    : MODES_ENCYCLOPEDIA_FI.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Perusperiaate</span>
        <span class="k-ratio-chip">Samat sävelet vai sama perussävel</span>
      </div>
      <h4>Mitä moodit oikeastaan ovat?</h4>
      <p>
        <strong>Moodi</strong> syntyy, kun käytät täsmälleen samaa sävelvalikoimaa mutta nostat eri sävelen <strong>kotikeskukseksi (toonikaksi)</strong>. Pysy pianon valkoisilla koskettimilla (C-duurin sävelet), niin jokaisesta aloitussävelestä syntyy oma koko- ja puolisävelaskelten kuvionsa: <code>D</code>:stä <em>doorinen</em>, <code>E</code>:stä <em>fryyginen</em>, <code>F</code>:stä <em>lyydinen</em>, <code>G</code>:stä <em>miksolyydinen</em>, <code>A</code>:sta <em>aiolinen</em> ja <code>H</code>:sta <em>lokrinen</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Samat koskettimet</h5>
          <p>Kätevä koskettimiston hahmottamiseen: ”D-doorisessa on täsmälleen samat koskettimet kuin C-duurissa.” Korvalle aluksi hankala, koska C yrittää yhä kuulostaa kodilta.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Sama perussävel!</h5>
          <p><strong>Avain sävelkorvan harjoittamiseen:</strong> Soita kaikki 7 moodia <code>C</code>:stä alkaen! Nyt yksi tunnussävel paljastaa tunnelman heti (esim. <code>C → Fis</code> = lyydinen, <code>C → B</code> = miksolyydinen).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Moodien kirkkausjärjestys</span>
        <span class="k-ratio-chip">Kirkas → tumma</span>
      </div>
      <h4>Kirkkauden mukaan järjestettynä (kvinttiympyrää pitkin)</h4>
      <p>
        Järjestä 7 kirkkosävellajia kirkkaimmasta tummimpaan asteiden 1–7 sijaan, niin jokaisella askeleella <strong>vain yksi sävel laskee puolisävelaskelen</strong> – aivan kuten kvinttiympyrällä:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lyydinen (♯4)</span>
        <span class="mode-spec-chip">2. Jooninen</span>
        <span class="mode-spec-chip">3. Miksolyydinen (♭7)</span>
        <span class="mode-spec-chip">4. Doorinen (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Aiolinen (+♭6)</span>
        <span class="mode-spec-chip">6. Fryyginen (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokrinen (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Suodata moodeja">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Kaikki (${MODES_ENCYCLOPEDIA_FI.length})</button>
      <button class="k-filter-pill ${familyFilter === "duuri" ? "active" : ""}" aria-pressed="${familyFilter === "duuri"}" data-mfilter="major">Duuriperhe (3)</button>
      <button class="k-filter-pill ${familyFilter === "molli" ? "active" : ""}" aria-pressed="${familyFilter === "molli"}" data-mfilter="minor">Molliperhe (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Mollin muunnelmat (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "duuri" ? "tag-peach" : m.family === "molli" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (esimerkki, perussävel ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Tunnussävel:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Askelkaava:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Asteikko (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Sointuluuppi: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Säveltäminen ja modaalinen harmonia</span>
        <span class="k-ratio-chip">Moodin keskuksen säilyttäminen</span>
      </div>
      <h4>Miten kirjoitat modaalisesti luiskahtamatta takaisin duuriin</h4>
      <ul class="k-physics-list">
        <li><strong>Väistä C-duurin tritonusta:</strong> C-duurin sävelissä <code>F</code> ja <code>H</code> muodostavat G7:n tritonuksen, joka vetää korvan suoraan takaisin C:hen. Kirjoitatko D-doorisessa tai G-miksolyydisessä? Älä viivy kulussa G7 → C, niin valitsemasi moodi pysyy keskipisteenä.</li>
        <li><strong>Nojaa kahden soinnun modaalisiin luuppeihin:</strong> Pitkien neljän soinnun ketjujen sijaan modaaliset groovet keinuvat toonikasoinnun ja sen naapurin välillä, joka tuo <strong>tunnussävelen</strong> esiin (esim. C-doorisessa <code>Cm – F</code> korostaa kirkasta <code>A</code>:ta).</li>
        <li><strong>Ankkuroi bordunalla:</strong> Basson pitkä perussävel ja kvintti naulaavat moodin kodin heti paikalleen – ja jokainen melodinen väri erottuu sen yläpuolella selvästi.</li>
      </ul>
    </article>
  `;
},
  pt: function renderModesReferenceHTML_PT(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_PT
    : MODES_ENCYCLOPEDIA_PT.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Princípio central</span>
        <span class="k-ratio-chip">Mesmas notas ou mesma tônica</span>
      </div>
      <h4>O que são exatamente os modos?</h4>
      <p>
        Um <strong>modo</strong> surge quando você usa exatamente a mesma coleção de notas, mas elege outra nota como <strong>centro de repouso (tônica)</strong>. Fique só nas teclas brancas do piano (notas de Dó maior), e cada nota inicial cria um padrão próprio de tons e semitons: comece no <code>Ré</code> para o <em>dórico</em>, no <code>Mi</code> para o <em>frígio</em>, no <code>Fá</code> para o <em>lídio</em>, no <code>Sol</code> para o <em>mixolídio</em>, no <code>Lá</code> para o <em>eólio</em> ou no <code>Si</code> para o <em>lócrio</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Mesmas teclas (modos relativos)</h5>
          <p>Prático para a geografia do teclado: “Ré dórico usa exatamente as mesmas teclas que Dó maior.” Para o ouvido, porém, é difícil no começo, porque o Dó continua querendo soar como casa.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Mesma tônica (modos paralelos)!</h5>
          <p><strong>A chave do treino auditivo:</strong> toque os 7 modos começando no <code>Dó</code>! Agora, uma única nota característica revela logo o clima (por exemplo, <code>Dó → Fá♯</code> = lídio, <code>Dó → Si♭</code> = mixolídio).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">O espectro de brilho dos modos</span>
        <span class="k-ratio-chip">Claro → escuro</span>
      </div>
      <h4>Em ordem de brilho (como no círculo das quintas)</h4>
      <p>
        Ordene os 7 modos gregos do mais claro ao mais escuro, em vez de grau 1–7, e cada passo baixa literalmente <strong>uma única nota em um semitom</strong>, como no círculo das quintas:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lídio (♯4)</span>
        <span class="mode-spec-chip">2. Jônio</span>
        <span class="mode-spec-chip">3. Mixolídio (♭7)</span>
        <span class="mode-spec-chip">4. Dórico (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eólio (+♭6)</span>
        <span class="mode-spec-chip">6. Frígio (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lócrio (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrar modos">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Todos (${MODES_ENCYCLOPEDIA_PT.length})</button>
      <button class="k-filter-pill ${familyFilter === "maior" ? "active" : ""}" aria-pressed="${familyFilter === "maior"}" data-mfilter="major">Família maior (3)</button>
      <button class="k-filter-pill ${familyFilter === "menor" ? "active" : ""}" aria-pressed="${familyFilter === "menor"}" data-mfilter="minor">Família menor (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Variantes do menor (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "maior" ? "tag-peach" : m.family === "menor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (exemplo em ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Nota característica:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Fórmula de tons e semitons:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Escala (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Loop de acordes: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composição &amp; harmonia modal</span>
        <span class="k-ratio-chip">Segurar o centro modal</span>
      </div>
      <h4>Como compor no modo sem escorregar de volta para o maior</h4>
      <ul class="k-physics-list">
        <li><strong>Contorne o trítono da tonalidade de origem:</strong> dentro das notas de Dó maior, <code>Fá</code> e <code>Si</code> formam o trítono do G7, que puxa o ouvido direto para o Dó. Compondo em Ré dórico ou Sol mixolídio? Não insista em G7 → C, e o seu modo continua no centro do palco.</li>
        <li><strong>Aposte em loops modais de dois acordes:</strong> em vez de longas sequências de quatro acordes, grooves modais balançam de leve entre o acorde da tônica e o vizinho que mostra a <strong>nota característica</strong> (por exemplo, <code>Cm – F</code> em Dó dórico destaca o <code>Lá</code> luminoso).</li>
        <li><strong>Ancore com um bordão:</strong> tônica + 5ª vazia sustentadas no baixo fixam na hora a casa modal, e cada cor melódica brilha com clareza por cima.</li>
      </ul>
    </article>
  `;
},
  ja: function renderModesReferenceHTML_JA(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_JA
    : MODES_ENCYCLOPEDIA_JA.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">基本の考え方</span>
        <span class="k-ratio-chip">同じ鍵盤か、同じ主音か</span>
      </div>
      <h4>モードとは、いったい何？</h4>
      <p>
        <strong>モード（旋法）</strong>は、まったく同じ音の集まりを使いながら、別の音を<strong>落ち着く中心（主音）</strong>にしたときに生まれます。ピアノの白鍵（ハ長調の音）だけを弾くと、始める音ごとに、全音と半音の並びが変わります。<code>D</code>から始めれば<em>ドリア</em>、<code>E</code>なら<em>フリジア</em>、<code>F</code>なら<em>リディア</em>、<code>G</code>なら<em>ミクソリディア</em>、<code>A</code>なら<em>エオリア</em>、<code>B</code>なら<em>ロクリア</em>です。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. 平行の関係（同じ鍵盤）</h5>
          <p>鍵盤の場所を覚えるのに便利です。「Dドリアは、ハ長調とまったく同じ鍵盤」。ただ、はじめのうちは耳には難しいかもしれません。Cがまだ家のように聞こえるからです。</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. 同主の関係（主音が同じ！）</h5>
          <p><strong>耳の練習の決め手：</strong>7つのモードを、すべて<code>C</code>から弾いてみましょう！ すると、たった1つの特性音で、雰囲気がすぐにわかります（例：<code>C → F♯</code>＝リディア、<code>C → B♭</code>＝ミクソリディア）。</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">モードの明るさの順番</span>
        <span class="k-ratio-chip">明るい → 暗い</span>
      </div>
      <h4>明るさの順に並べる（五度圏に沿って）</h4>
      <p>
        7つの教会旋法を、1〜7の順ではなく、明るいほうから暗いほうへ並べると、1歩ごとに<strong>音が1つだけ半音下がります</strong>。五度圏とぴったり同じ順番です。
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. リディア（♯4）</span>
        <span class="mode-spec-chip">2. イオニア</span>
        <span class="mode-spec-chip">3. ミクソリディア（♭7）</span>
        <span class="mode-spec-chip">4. ドリア（♭3、♭7）</span>
        <span class="mode-spec-chip">5. エオリア（＋♭6）</span>
        <span class="mode-spec-chip">6. フリジア（＋♭2）</span>
        <span class="mode-spec-chip is-dark">7. ロクリア（＋♭5）</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filter modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">すべて（${MODES_ENCYCLOPEDIA_JA.length}）</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">長調系（3）</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">短調系（4）</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">短音階の変化形（2）</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name}（${m.rootLabel}の例）</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>特性音：</strong>${m.charNote}</p>
          <p class="k-step-row"><strong>音階の並び：</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ 音階（${m.rootLabel}）</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ コードループ：${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">作曲とモードの和声</span>
        <span class="k-ratio-chip">モードの中心を保つ</span>
      </div>
      <h4>長調に戻らずに、モードで曲を書くには</h4>
      <ul class="k-physics-list">
        <li><strong>元の調のトライトーンを避ける：</strong>ハ長調の音の中では、<code>F</code>と<code>B</code>がG7のトライトーンを作り、耳をまっすぐCへ引き戻します。DドリアやGミクソリディアで書くときは、G7 → Cを避けると、選んだモードが主役のままです。</li>
        <li><strong>2つのコードのループを使う：</strong>長い4つのコードの連なりではなく、主和音と、<strong>特性音</strong>を見せる隣のコードを、ゆったり往復します（例：Cドリアの<code>Cm – F</code>は、明るい<code>A</code>を際立たせます）。</li>
        <li><strong>持続音で支える：</strong>低音で根音と5度を伸ばすと、モードの中心がすぐに定まり、その上で旋律の色がくっきり浮かび上がります。</li>
      </ul>
    </article>
  `;
},
  ko: function renderModesReferenceHTML_KO(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_KO
    : MODES_ENCYCLOPEDIA_KO.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">기본 원리</span>
        <span class="k-ratio-chip">같은 음으로 / 같은 으뜸음으로</span>
      </div>
      <h4>선법(교회선법)이란 정확히 무엇일까요?</h4>
      <p>
        <strong>선법</strong>은 똑같은 음들을 쓰면서 다른 음을 편안한 <strong>으뜸음(중심음)</strong>으로 삼을 때 생겨요. 피아노의 흰건반(다장조의 음)에서도 어느 음에서 시작하느냐에 따라 온음과 반음의 순서가 완전히 달라져요. <code>D</code>에서 시작하면 <em>도리안</em>, <code>E</code>는 <em>프리지안</em>, <code>F</code>는 <em>리디안</em>, <code>G</code>는 <em>믹솔리디안</em>, <code>A</code>는 <em>에올리안</em>, <code>B</code>는 <em>로크리안</em>이에요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. 같은 음으로 (같은 건반)</h5>
          <p>이론과 운지에 좋아요: ‘D 도리안은 다장조와 똑같은 음을 써요.’ 하지만 귀에는 함정이에요. C가 아직 귀에 남아 있을 때가 많거든요.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. 같은 으뜸음으로!</h5>
          <p><strong>귀를 위한 열쇠:</strong> 선법 7개를 모두 <code>C</code>에서 연주해 보세요! 그러면 특징음 하나가 분위기의 변화를 바로 보여 줘요(예: <code>C → F♯</code> = 리디안, <code>C → B♭</code> = 믹솔리디안).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">소리의 스펙트럼</span>
        <span class="k-ratio-chip">밝음 → 어두움</span>
      </div>
      <h4>밝기 순서 (5도권을 따라)</h4>
      <p>
        교회선법 7개를 번호(1–7)가 아니라 <strong>밝기</strong> 순서로 늘어놓으면, 선법마다 꼭 <strong>한 음만 반음씩 내려가요</strong>. 바로 5도권을 따라가는 순서예요.
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. 리디안 (♯4)</span>
        <span class="mode-spec-chip">2. 아이오니안</span>
        <span class="mode-spec-chip">3. 믹솔리디안 (♭7)</span>
        <span class="mode-spec-chip">4. 도리안 (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. 에올리안 (+♭6)</span>
        <span class="mode-spec-chip">6. 프리지안 (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. 로크리안 (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filter modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">전체 (${MODES_ENCYCLOPEDIA_KO.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">장조 계열 (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">단조 계열 (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">단음계의 변형 (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (${m.rootLabel} 위의 예)</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>특징음:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>음의 간격:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ 음계 (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ 코드 루프: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">작곡에 쓰기</span>
        <span class="k-ratio-chip">선법을 지키는 방법</span>
      </div>
      <h4>보통의 장조로 넘어가지 않고 선법으로 작곡하기</h4>
      <ul class="k-physics-list">
        <li><strong>트라이톤 함정 피하기:</strong> 보통의 다장조에서는 <code>F</code>와 <code>B</code>가 G7 코드의 트라이톤을 이루고 C로 세게 끌어요. D 도리안이나 G 믹솔리디안에서 본래 장조의 긴 V7→I 움직임을 피하세요. 그러지 않으면 선법이 자기 집을 잃어요.</li>
        <li><strong>선법 코드 루프 쓰기:</strong> 선법 곡은 복잡한 네 화음의 기능 진행 대신, 으뜸화음과 <strong>특징음</strong>을 지닌 이웃 화음 사이를 오갈 때가 많아요(예: C 도리안의 <code>Cm – F</code>에는 밝은 <code>A</code>가 들어 있어요).</li>
        <li><strong>오르간 포인트 (드론):</strong> 베이스에 길게 머무는 으뜸음 + 5도가 선법을 바로 단단히 잡아 줘요. 그러면 귀가 음계의 모든 음을 저절로 그 중심에 대한 긴장으로 들어요.</li>
      </ul>
    </article>
  `;
},
  hu: function renderModesReferenceHTML_HU(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_HU
    : MODES_ENCYCLOPEDIA_HU.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Alapelv</span>
        <span class="k-ratio-chip">Relatív és párhuzamos</span>
      </div>
      <h4>Mik pontosan a móduszok (modális hangsorok)?</h4>
      <p>
        <strong>Módusz</strong> akkor születik, ha ugyanazt a hangkészletet használjuk, de egy másik hangot teszünk meg nyugvó <strong>alaphangnak (tonális központnak)</strong>. A zongora fehér billentyűin (a C-dúr hangkészletén) így a kezdőhangtól függően az egész- és félhanglépések egészen más sora adódik: <code>D-től</code> <em>dór</em>, <code>E-től</code> <em>fríg</em>, <code>F-től</code> <em>líd</em>, <code>G-től</code> <em>mixolíd</em>, <code>A-tól</code> <em>eol</em>, <code>H-tól</code> <em>lokriszi</em>. Szolmizálva: a dór <em>ré-</em>, a fríg <em>mi-</em>, a líd <em>fá-</em>, a mixolíd <em>szó-</em> végű hangsor – így ismered a magyar népdalokból is.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relatív (azonos billentyűk)</h5>
          <p>Elmélethez és fogásképekhez jó: „a D-dór pontosan ugyanazokat a hangokat használja, mint a C-dúr.” A fülnek viszont csalóka, mert gyakran még a C cseng tovább benne.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Azonos alaphangról</h5>
          <p><strong>A hallás kulcsa:</strong> játszd el mind a 7 móduszt <code>C-ről</code>! Ekkor egyetlen karakterhang azonnal megmutatja a hangulatváltást (pl. <code>C → fisz</code> = líd, <code>C → b</code> = mixolíd).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">A hangzásspektrum</span>
        <span class="k-ratio-chip">Világos → sötét</span>
      </div>
      <h4>Világossági sorrend (a kvintkörön)</h4>
      <p>
        Ha a 7 móduszt nem fokok (1–7), hanem <strong>világosságuk</strong> szerint rendezed, móduszról móduszra pontosan <strong>egyetlen hang lép egy félhanggal lejjebb</strong> – pontosan a kvintkör mentén:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Líd (♯4)</span>
        <span class="mode-spec-chip">2. Ión</span>
        <span class="mode-spec-chip">3. Mixolíd (♭7)</span>
        <span class="mode-spec-chip">4. Dór (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eol (+♭6)</span>
        <span class="mode-spec-chip">6. Fríg (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokriszi (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Móduszok szűrése">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Mind (${MODES_ENCYCLOPEDIA_HU.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Dúr jellegű (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Moll jellegű (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Mollváltozatok (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (példa ${m.rootLabel} alaphangról)</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Karakterhang:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Lépések:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Skála (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkordinga: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Zeneszerzői gyakorlat</span>
        <span class="k-ratio-chip">Így marad szilárd a módusz</span>
      </div>
      <h4>Hogyan írj modálisan anélkül, hogy átbillennél a szokásos dúrba</h4>
      <ul class="k-physics-list">
        <li><strong>Kerüld a tritónuszcsapdát:</strong> a klasszikus C-dúrban az <code>F</code> és a <code>H</code> együtt a G7 akkord tritónuszát adja, amely keményen C felé húz. Dórban (D) vagy mixolídban (G) kerüld a törzsdúr hosszú V7→I fordulatait, különben a móduszod elveszíti a saját otthonát.</li>
        <li><strong>Használj modális akkordingát:</strong> összetett, négyakkordos funkciós láncok helyett a modális darabok többnyire az alapakkord és pontosan az a szomszédos akkord között ingáznak, amely a <strong>karakterhangot</strong> hordozza (pl. a <code>Cm – F</code> C-dórban a világos <code>A</code> hangot tartalmazza).</li>
        <li><strong>Orgonapont (bordun):</strong> egy kitartott alaphang + kvint a basszusban azonnal lehorgonyozza a móduszt – a fül minden skálafokot önkéntelenül ehhez a központhoz mért feszültségként hall.</li>
      </ul>
    </article>
  `;
}
});
