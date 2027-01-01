// Lauscher • Wissen (da) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_DA() {
  return `
    <!-- 1. Hva er arrangering? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hvad er arrangering?</span>
        <span class="k-ratio-chip">Skitse → Fuld partitur</span>
      </div>
      <h4>Kunsten at gøre en musikalsk idé til et levende klangbillede</h4>
      <p>
        Hvis <strong>kompositionen</strong> er byggetegningen til en sang (hovedmelodi, grundlæggende akkorder og tekst), er <strong>arrangering</strong> hele arkitekturen, lyssætningen, farvepaletten og regien: <em>Hvem spiller hvad, når, i hvilken oktav, med hvilken rytme, dynamik og klangfarve?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentering &amp; klangfarve</strong>
          Vælge hvilke instrumenter eller stemmer som bærer hovedmelodien, baslinjen, harmoniske tæpper og rytmisk puls – og hvordan deres klangfarver smelter sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spændingsbue</strong>
          Forme den følelsesmæssige rejse, fra intim intro gennem vers og før-omkvæd til højdepunkt, bro og outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; akkordlegging (voicing)</strong>
          Fordele toner mellem dyb bas, varm mellemtone og klar diskant, så hvert instrument får pusterum uden at det bliver mudret.
        </div>
        <div class="physics-fact-item">
          <strong>Tekstur, dialog &amp; rum</strong>
          Afgøre når alle spiller sammen (<em>tutti</em>), når ét instrument svarer i sangpauserne og når selve stilheden giver gåsehud.
        </div>
      </div>
    </article>

    <!-- 2. Formål & praktisk bruk -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Formål &amp; praksis</span>
        <span class="k-ratio-chip">Hvorfor vi arrangerer</span>
      </div>
      <h4>Hvad bruger du arrangering til – og hvorfor gør det så stor forskel?</h4>
      <p>
        Præcis den samme sang med de samme fire akkorder kan lyde som en <strong>intim klaverballade</strong>, en <strong>drivende funkgroove</strong>, et <strong>firestemt a cappella-korværk</strong> eller <strong>episk orkestral filmmusik</strong>. Arrangementet afgør genre, følelsesmæssigt tyngde og gennemsigtighed:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styre lytterens opmærksomhed:</strong> Menneskeøret kan bevidst følge højst <strong>2 til 3 musikalske elementer samtidig</strong>. Et godt arrangement skaber rum i mellemtonen for vokal eller solomelodi i stedet for at begrave dem under konkurrerende stemmer.
        </li>
        <li>
          <strong>2. Oversette følelse &amp; stil:</strong> Liggende strygerakkorder skaber varme og vidde, stramme blæserstød giver energi, og én enkelt fingerspillet guitar giver nærhed og sårbarhed.
        </li>
        <li>
          <strong>3. Undgå lyttetræthed (lagdelingsprincippet):</strong> Hvis alle instrumenter spiller uafbrudt fra takt 1, falder øret af efter 30 sekunder. Ved at lægge til og tag bort lag del for del forbliver hvert omkvæd og vers friskt.
        </li>
        <li>
          <strong>4. Tilpasse musikken til ægte ensembler:</strong> Enten du skriver for skoleband, strygekvartet, SATB-kor, storband eller soloklaver: arrangering skræddersyr stykket til tilgængelige instrumenter, toneomfang og udøvere.
        </li>
        <li>
          <strong>5. Lyt efter overgange:</strong> Optakter, trommefills, basgange, crescendoer og korte ophold (<em>breaks</em>) kan binde to dele af musikken sammen. Hvad varsler det næste afsnit?
        </li>
      </ul>
    </article>

    <!-- 3. De 4 musikalske lagene -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4-lagsmodellen</span>
        <span class="k-ratio-chip">Musikalske roller</span>
      </div>
      <h4>De 4 kerneopgaver i næsten ethvert arrangement</h4>
      <p>
        Enten det er popproduktioner, jazzensembler eller orkesterpartiturer: klare arrangementer fordeler instrumenterne i <strong>fire tydelige funktionelle roller</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hovedmelodi / fokus (forgrund):</strong> Sangstemmen eller soloinstrumentet som bærer hovedmelodien og fortællingen. Alt andet støtter denne linje.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elbas, kontrabas, tuba, venstre hånd på klaver) og trommer/percussion låser sig sammen for at forankre grundtonen og pulsen.</li>
        <li><strong>3. Harmonisk fyld &amp; komp (mellemgrund):</strong> Strygere, korakkorder, orgel-/synthpads eller rytmiske guitar-/klaverakkorder giver harmonisk farve og varme.</li>
        <li><strong>4. Modmelodi, fills &amp; accenter:</strong> Korte melodiske svar, modstemmer eller lyse accenter placeret præcis i pustepauserne til hovedmelodien.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Enkel skitse (kun melodi &amp; grundtone)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Fuldt 4-lagsarrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, voicinger & frekvensskille -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; voicings</span>
        <span class="k-ratio-chip">Klarhed vs. grums</span>
      </div>
      <h4>Hvorfor nogle arrangementer lyder glasklare – og andre mudret</h4>
      <p>
        Den almindeligste fejl i arrangering er at la klaver, guitar og strygere spille fulde akkorder i præcis samme mellemoktav (<code>C3–C4</code>), så de maskerer hinanden og fortrænger vokalen.
      </p>
      <ul class="k-physics-list">
        <li><strong>Overtoneregelen (vidt i bassen, tæt i diskanten):</strong> Under <code>C3</code> falder tætte toner ind i samme kritiske bånd i øret. Tætte tertser eller sekunder i bassen lyder mudret og urolig (<em>Low-Interval Limit</em>). Forankre dybet med <strong>grundtoner, oktaver og kvinter</strong>, og læg tertser, septimer og farvetoner (<code>9, 11, 13</code>) i mellemtonen og diskanten!</li>
        <li><strong>Tæt beliggenhed vs. åbent / Drop-2-beliggenhed:</strong> Ved at flytte den næst øverste tonen i en tæt firklang én oktav ned (<em>Drop-2</em>) får du umiddelbart en rik, bred, filmisk klang for strygere, blæsere eller kor.</li>
        <li><strong>Rytmisk udfyldning:</strong> Hvis to instrumenter deler register, giv dem kontrasterende rytmer – for eksempel liggende helnoder på strygere kombineret med stramme sekstendedelsslag på akustisk guitar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Grumsete: tætte tertser pakket sammen i bassen</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Klart: åben studiovoicing (vid bas, farverig top)</button>
      </div>
    </article>

    <!-- 5. Spenning over tid: spørsmål & svar, kontrapunkt & drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamik &amp; dialog</span>
        <span class="k-ratio-chip">Spørgsmål &amp; svar • Drop</span>
      </div>
      <h4>Sådan holder du et 4-minutters stykke spændende fra start til slut</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Spørgsmål &amp; svar (Call &amp; Response):</strong> Når sangstemmen afslutter en frase og har to slag pause, svarer et blæserløb, guitarmotiv eller klaverfill præcis i det åbne rum – sådan bliver akkompagnement en samtale.
        </li>
        <li>
          <strong>Modbevægelse &amp; modmelodi:</strong> En stærk modmelodi går i <em>modsat retning</em> af hovedmelodien (stiger når vokalen synker) eller bevæger sig mens hovedmelodien holder en lang tone.
        </li>
        <li>
          <strong>Kraft gennem udeladelse (»Drop«):</strong> Ofte opstår den stærkeste følelsesmæssige effekten ikke ved at lægge på fem ekstra spor, men ved at <strong>pludselig tag bort næsten alt</strong> (for eksempel én takt med kun vokal og bas eller stortromme), før hele ensemblet slår ind igen.
        </li>
        <li>
          <strong>Oktavåbning i omkvædet:</strong> At doble melodien én oktav højere mens bassen synker én oktav lavere, trækker klangbilledet åbent både opad og nedad.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Spørgsmål &amp; svar (melodi spørg, komp svarer)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt i modbevægelse (stemmer går fra hinanden)</button>
      </div>
    </article>

    <!-- 6. Reharmonisering & 5-punkts sjekkliste -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; tjekliste</span>
        <span class="k-ratio-chip">Nyt lys på samme toner</span>
      </div>
      <h4>Skift stemningen uden at forandre én eneste tone i melodien</h4>
      <p>
        En af de mest udtryksfulde teknikerne i arrangering er <strong>reharmonisering</strong>: melodien forbliver 100 % uændret mens du skifter ud akkorderne under – for eksempel en enkel <code>c-dur (I)</code> med en varm <code>Fmaj7 (IVmaj7)</code>, en bittersød <code>Fm6 (iv6)</code> eller en rik <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) over enkle treklange (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Præcis samme melodi filmisk reharmoniseret</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5-spørgsmåls tjekliste for dine egne arrangementer:</strong></div>
        <div>1. <strong>Hvem står i rampelyset præcis nu?</strong> Kun ét element bør kræve hovedrollen om gangen.</div>
        <div>2. <strong>Hvor er der plads?</strong> Læg fills og modstemmer i hovedmelodiens pauser.</div>
        <div>3. <strong>Er bassen overskuelig?</strong> Undgå tætte tertser under <code>C3</code> – forankre bassen med grundtoner, kvinter og oktaver.</div>
        <div>4. <strong>Hører du straks forskellen mellem vers og omkvæd?</strong> Varier registerbredde, rytmisk tæthed og antal instrumenter.</div>
        <div>5. <strong>Mute-testen:</strong> Slå fra ét spor et øjeblik. Hvis sangen ikke savner det, giv stemmen en tydelig egen rolle – eller våg at droppe den!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Til ensembler &amp; orkestre →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Til kadencer &amp; harmoni →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Til akustik &amp; overtoner →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_DA() {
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
}
function renderInstrumentModuleHTML_DA(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_DA[refKey];
  if (!mod) return "";

  const introCard = mod.intro ? `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${mod.intro.tagClass}">${mod.intro.tag}</span>
        <span class="k-ratio-chip">${mod.intro.chip}</span>
      </div>
      <h4>${mod.intro.heading}</h4>
      <p>${mod.intro.body}</p>
    </article>
  ` : "";

  const itemCards = (mod.items || []).map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split(" &")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">Omfang: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Rolle:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.demos?.length ? `
        <div class="k-btn-row">
          ${item.demos.map(d => `
            <button class="btn-tool" data-play-inst="true" data-style="${d.style}" data-notes="${d.notes}" data-dur="${d.dur}" data-step="${d.step}">▶ ${d.label}</button>
          `).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");

  const extraCard = mod.extraBox ? `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Teknik &amp; lyttetips</span>
        <span class="k-ratio-chip">Fordybning</span>
      </div>
      <h4>${mod.extraBox.heading}</h4>
      <div class="physics-fact-grid">
        ${mod.extraBox.facts.map(f => `
          <div class="physics-fact-item">
            <strong>${f.title}</strong>
            ${f.text}
          </div>
        `).join("")}
      </div>
    </article>
  ` : "";

  return introCard + itemCards + extraCard;
}
function getIntervalNamingGuideHTML_DA() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Aktivt: P / G / k" : "Aktivt: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Navngivning &amp; symboler</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Sådan fungerer intervallsymbolerne (bogstav + tal)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Hver intervalforkortelse samler to oplysninger i to tegn: <strong>tallet</strong> tæller skalatrin, mens <strong>begyndelsesbogstavet</strong> angiver den nøjagtige størrelse i halvtoner.</p>
        <ul class="k-physics-list">
          <li><strong>1. Tallet (<code>1</code>–<code>9</code>) tæller skalatrin:</strong> Fra <code>1</code> = prim (samme tone), <code>2</code> = sekund, <code>3</code> = terts, <code>4</code> = kvart, <code>5</code> = kvint, <code>6</code> = sekst, <code>7</code> = septim, <code>8</code> = oktav til <code>9</code> = none.</li>
          <li><strong>2. Rene intervaller (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> og <code>P8</code> findes kun i én ren form – åbn, stabile frekvensforhold uden opdeling i stor og lille.</li>
          <li><strong>3. Store &amp; små par (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Disse fem størrelser findes i to varianter som skiller sig med <strong>1 halvtone</strong>:<br>
            – <strong>Internationalt (<code>P / M / m</code>):</strong> stor bogstav <strong><code>M</code></strong> (<em>Major</em> = stor) angiver det videre, lysere intervallet; lille bogstav <strong><code>m</code></strong> (<em>minor</em> = lille) ligger 1 halvtone tættere (f.eks. <code>M3</code> vs. <code>m3</code>). Store og små bogstaver er afgørende her!<br>
            – <strong>Tysk (<code>P / G / k</code>):</strong> stor bogstav <strong><code>G</code></strong> (<em>Groß</em> = stor) vs. lille bogstav <strong><code>k</code></strong> (<em>klein</em>, f.eks. <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Deler oktaven præcis på midten ved <strong>6 halvtoner</strong>, midt mellem <code>P4</code> og <code>P5</code> (forstørret kvart / formindsket kvint).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktive symboler:</strong> Sekunder: <code>${sym("m2")}</code> (1 HT) vs. <code>${sym("M2")}</code> (2 HT) · Tertser: <code>${sym("m3")}</code> (3 HT) vs. <code>${sym("M3")}</code> (4 HT)</div>
          <div><strong>Tilpas:</strong> Skift når som helst mellem <strong>Tysk (P / G / k)</strong> og <strong>Internationalt (P / M / m)</strong> under <strong>Indstillinger → Musikalsk skrivemåde → Intervalnavn</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_DA(circleFilter = "all") {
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
}
function renderModesReferenceHTML_DA(familyFilter = "all") {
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
}
function renderNotationReferenceHTML_DA() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 5-linjers nodesystem</span>
        <span class="k-ratio-chip">Linjer &amp; mellemrum</span>
      </div>
      <h4>Sådan læser du tonehøjde og rytme</h4>
      <p>
        Læs noderne <strong>fra venstre mod højre</strong>. Jo højere en node står i nodesystemet, desto lysere er tonen. Nodens form fortæller dig, hvor længe tonen varer i forhold til de andre toner.
      </p>
      <ul class="k-physics-list">
        <li><strong>Tæl altid nedenfra og op:</strong> Hvert nodesystem har <strong>5 linjer</strong> (linje 1 nederst til linje 5 øverst) med <strong>4 mellemrum</strong> imellem.</li>
        <li><strong>Hver anden linje – mellemrum – linje:</strong> Fra hver linje til nærmeste mellemrum går du præcis <strong>én stamtone</strong> op eller ned (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Hvorfor nøgler findes:</strong> Alene har ikke fem linjer tonenavne endnu – <strong>nøglen</strong> låser ét tydelig ankerpunkt til en bestemt linje, så alle omliggende toner falder på plads med det samme.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Tonenavne &amp; oktaver</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Hvilken C? Oktavnumre, enstreget C &amp; c'</h4>
      <p>
        De syv stamtoner <code>C D E F G A H</code> gentager sig over hele klaviaturet. En enkelt bogstav fortæller altså kun <em>hvilken</em> tangent i mønsteret som menes – ikke <em>hvor</em> den ligger. Med oktavtallet peger du ud præcis én tangent: <code>C4</code> er ikke kun en C, det er enstreget C (c').
      </p>
      <ul class="k-physics-list">
        <li><strong>Hver oktav starter på C:</strong> Hvert oktavnummer går fra <code>C</code> til og med <code>H</code> (internationalt <code>B</code>) og hopper først op ved næste C. Derfor ligger <code>H3</code> lige <em>under</em> <code>C4</code>, ikke over.</li>
        <li><strong>Videnskabelig tonenotation:</strong> Enstreget C er <code>C4</code> og kammertonen A er <code>A4</code> = 440 Hz. Én oktav højere er <code>C5</code>, én oktav lavere <code>C3</code>. Klaveret går fra <code>A0</code> til <code>C8</code>.</li>
        <li><strong>Helmholtz-notation (dansk/tysk og ældre fagbøger):</strong> Store bogstaver mod små bogstaver med strøgtegn. <code>C</code> (stor oktav) = C2, <code>c</code> (lille oktav) = C3, <code>c'</code> (enstreget oktav) = C4, <code>c''</code> (tostreget) = C5, <code>c'''</code> (trestreget) = C6. Under stor oktav kommer <code>C₁</code> (kontra, = C1) og <code>C₂</code> (subkontra, = C0).</li>
        <li><strong>Hvorfor store og små bogstaver?</strong> Navnene stammer fra gammel tysk orgeltabulatur: dybe toner blev skrevet med store bogstaver, lysere med små, og hver nye oktav fik et strøg over bogstaven – deraf »enstreget«, »tostreget« osv. Huskeregel for små bogstaver: antal strøg + 3 = oktavnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>F-nøgle: C2, C3, C4</h5>
          <p>Tre C’er med én oktavs afstand: <code>C2</code> på 2. hjælpelinje under, <code>C3</code> i 2. mellemrum og <code>C4</code> på 1. hjælpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-nøgle: C4, C5, C6</h5>
          <p>G-nøglen fortsætter videre: <code>C4</code> på 1. hjælpelinje under, <code>C5</code> i 3. mellemrum og <code>C6</code> på 2. hjælpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle oktaver på klaveret samlet:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (subkontra, <code>C₂ – H₂</code>): kun de tre dybeste klavertangenter, fra <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oktav 1</strong> (kontra, <code>C₁ – H₁</code>): de dybeste bastoner, f.eks. dybe <code>E1</code> på kontrabas og elbas (41 Hz).</li>
        <li><strong>Oktav 2</strong> (stor, <code>C – H</code>): f.eks. C-strengen på cello og dybe <code>E2</code> på guitar.</li>
        <li><strong>Oktav 3</strong> (lille, <code>c – h</code>): kerneområdet for mandsstemmer; laveste tone på violin er <code>G3</code>.</li>
        <li><strong>Oktav 4</strong> (enstreget, <code>c' – h'</code>): enstreget C og kammertonen <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (tostreget, <code>c'' – h''</code>): lyse kvindestemmer, tværfløjte og violin.</li>
        <li><strong>Oktav 6</strong> (trestreget, <code>c''' – h'''</code>): piccolo og højeste soprantoner – Nattens dronning synger op til <code>F6</code>.</li>
        <li><strong>Oktav 7</strong> (firstreget, <code>c'''' – h''''</code>), efterfulgt af kun <code>C8</code>, den lyseste klavertangent.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>I denne app:</strong> Etiketterne under noderne følger dit valg for »Tonenavne« i indstillingerne: »Dansk« viser <code>c'</code>, <code>fis''</code>, <code>H</code>; »Internationalt« viser <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Mærk ved keyboards &amp; DAW-er:</strong> Nogle programmer og instrumenter (f.eks. Ableton Live eller Yamaha-keyboards) kalder enstreget C for <code>C3</code> i stedet for <code>C4</code>. MIDI-nummeret er altid entydig: enstreget C er altid node 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. De 3 hovednøgler (plus specialnøgler)</span>
        <span class="k-ratio-chip">Diskant • Bas • Alt</span>
      </div>
      <h4>Tre vinduer mod det samme klaviatur</h4>
      <p>
        Den glødende orange linje markerer <strong>ankertonen</strong> til hver nøgle. Fest det ene holdepunkt i hukommelsen, så læser du hurtigt alle andre linjer og mellemrum.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-nøgle (G-nøgle)</h5>
          <p>Midtspiralen slynger sig rundt <strong>2. linje nedenfra = g' (G4)</strong>. Standard for sang (sopran/alt), violin, fløjte, trompet, guitar og højre hånd på klaver.</p>
          <p><strong>Huskeregler (nedenfra → op):</strong> Linjer <em>E4 – G4 – H4 – D5 – F5</em> (»En Glad Hund Danser Foxtrot«); mellemrum danner <em>F4 – A4 – C5 – E5</em> (»FACE«).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hør ankertone G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>F-nøgle (F-nøgle)</h5>
          <p>De to prikker rammer ind <strong>4. linje nedenfra = f (F3)</strong>. Uundværlig for venstre hånd på klaver, cello, kontrabas, elbas, trombone, fagot og dybe stemmer.</p>
          <p><strong>Huskeregler (nedenfra → op):</strong> Linjer <em>G2 – H2 – D3 – F3 – A3</em> (»Glade Hunde Danser For Alle«); mellemrum <em>A2 – C3 – E3 – G3</em> (»Alle Cellister Elsker Grød«).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hør ankertone F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altnøgle (C-nøgle)</h5>
          <p>Midtspidsen peger lige på <strong>3. linje (midt i systemet) = enstreget C (c' / C4)</strong>. Hverdagsnøglen for bratsch og klassiske vokal- eller ensemblepartiturer.</p>
          <p><strong>Symmetritrick:</strong> Med <code>C4</code> midt på giver trin opad <em>E4</em> (linje 4) &amp; <em>G4</em> (linje 5), og trin nedad <em>A3</em> (linje 2) &amp; <em>F3</em> (linje 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hør ankertone C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Den samme enstreget C (C4) binder alle tre nøgler sammen:</strong> I <strong>G-nøgle</strong> hviler C4 på 1. hjælpelinje <em>under</em>; i <strong>altnøgle</strong> sidder den midt på <em>(linje 3)</em>; og i <strong>F-nøgle</strong> svæver den på 1. hjælpelinje <em>over</em>!</div>
        <div><strong>Specialnøgler (blik fremover):</strong> <strong>Tenornøglen</strong> flytter den samme C-nøgle op til 4. linje for høje cello-, fagot- og trombonepartier, mens oktavnøgler (G-nøgle med et lille 8-tal under eller over) transponerer guitar eller piccolo én oktav uden virvar af hjælpelinjer.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Læse op til 3 hjælpelinjer</span>
        <span class="k-ratio-chip">±3 hjælpelinjer</span>
      </div>
      <h4>Læse over og under systemet uden at tælle langsomt</h4>
      <p>
        Når toner stiger over linje 5 eller dykker under linje 1, forlænger korte vandrette streger – kaldt <strong>hjælpelinjer</strong> – nodesystemet kun for disse toner. Denne øvelse dækker op til <strong>3 hjælpelinjer i begge retninger</strong> – kerneområdet du møder i ægte orkester-, band- og klavernoder.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>G-nøgle: ±3 hjælpelinjer</h5>
          <p>Til venstre: 3., 2. &amp; 1. hjælpelinje under (<code>F3 – A3 – C4</code>); i midten: 3. linje <code>H4</code>; til højre: 1., 2. &amp; 3. hjælpelinje over (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>F-nøgle: dybde &amp; høje passager</h5>
          <p>Under systemet: 3 hjælpelinjer når via <code>E2 – C2</code> helt ned til dybe <code>A1</code>; over systemet: op forbi enstreget C (<code>C4</code>) til <code>E4</code> og <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Lær dig 2 anker-»bøjer« udenfor systemet:</strong> I stedet for at tælle hver streg fra nul hver gang, lær 1. &amp; 2. hjælpelinje udenad (f.eks. <code>C4</code> &amp; <code>A3</code> under G-nøglen; <code>A5</code> &amp; <code>C6</code> over) og læs nabotonerne direkte derfra.</li>
        <li><strong>Se efter spring fra linje til linje og mellemrum til mellemrum:</strong> At hoppe lige fra én hjælpelinje til næste spænder altid over en <strong>terts</strong> (præcis som når man stabler treklange!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Fortegn &amp; notationssystemer</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Sorte tangenter, enharmonik &amp; nordisk vs. international skrivemåde</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B4 (B♭4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kryds (<code>♯</code>):</strong> Hæver tonen med <strong>1 halvtone</strong> (én tangent mod højre). <code>F</code> bliver <code>F♯</code> (Fis).</li>
            <li><strong>B-fortegn (<code>♭</code>):</strong> Sænker tonen med <strong>1 halvtone</strong> (én tangent mod venstre). <code>G</code> bliver <code>G♭</code> (Ges).</li>
            <li><strong>Enharmonisk forveksling:</strong> På klaveret klinger <code>F♯</code> og <code>G♭</code> på præcis samme tangent – skrivemåden på papiret viser hvilken retning harmonien løser sig op i.</li>
            <li><strong>H eller B?</strong> I traditionel dansk notation hedder stamtonen <strong>H</strong>. Sænker du den en halvtone, får du <strong>B</strong>. Internationalt skrives de to toner <code>B</code> og <code>B♭</code>. Du kan skifte mellem systemerne under <em>Indstillinger</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Faste fortegn &amp; bladlæsning</span>
        <span class="k-ratio-chip">Faste ♯/♭ + ♮</span>
      </div>
      <h4>Når fortegn styrer hele nodesystemet</h4>
      <p>
        I stedet for at trykke <code>♯</code> eller <code>♭</code> foran hver node står faste fortegn lige <strong>ved nøglen</strong> og ændrer automatisk disse toner i <strong>hver oktav</strong>, helt til et opløsningstegn (<code>♮</code>) ophæver det.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Krysstonearter (rækkefølge: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>I <strong>d-dur (2♯)</strong> klinger hver noteret <code>F</code> som <code>Fis</code> og hver <code>C</code> som <code>Cis</code> – kun opløsningstegnet <code>♮</code> foran den tredje node henter tilbage den hvide tangent <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>B-tonearter (rækkefølge: B – Es – As – Des – Ges – Ces)</h5>
          <p>I <strong>es-dur (E♭, 3♭)</strong> styrer <code>B</code>, <code>Es</code> og <code>As</code> nodesystemet fra starten og sænker hver tilhørende linje eller mellemrum til et opløsningstegn (<code>♮</code>) ophæver det.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hvordan lyd &amp; toner opstår</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Fra vibrerende luft til en sinusbølge</h4>
      <p>
        Slå an en guitarstreng eller begynd at nynne, og noget vibrerer lynhurtigt frem og tilbage. Disse små svingningerne dytter på luftpartiklerne rundt sig – og sender en trykbølge gennem rummet i omtrent <strong>343 meter i sekundet</strong>. Så snart bølgen når dit øre, vibrerer trommehinden i præcis samme takt, og hjernen gør det til musik.
      </p>
      <p>
        Tænk dig en huske som svinger jævnt og blødt frem og tilbage: hvis du tegner den rolige bevægelse op og ned over tid, får du en <strong>sinusbølge</strong> (<em>sinuskurve</em>). Den er den reneste byggesten i naturen – kun <strong>én enkelt frekvens</strong> uden noget ekstra. Ægte instrumenter vibrerer derimod langt mere sammensat fordi de blander mange ekstra bølger samtidig.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Ren sinusbølge (1 frekvens)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Blød S-form uden skarpe kanter – lyder klart og neutralt, som en stemmegaffel eller blød fløjten.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Ægte tone (grundtone + overtoner)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Flere sinusbølger stables oven på hinanden. Toppene og dalene giver hvert instrument sin egen karakteristiske klang.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Hastighed</strong>
          <span><code>65 Hz</code> (dyb <code>C2</code>) svinger 65 gange i sekundet – en fysisk luftbølge på <strong>5,24 meter</strong>! <code>440 Hz</code> (<code>A4</code>) krymper til kun <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = Dobbelt hastighed</strong>
          <span>Øret følger forhold, ikke løse Hz-tal: springet fra <code>220 → 440 Hz</code> (+220 Hz) og <code>440 → 880 Hz</code> (+440 Hz) lyder præcis lige stort – begge er 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Lydstyrke</strong>
          <span>Hvor kraftig bølgen skubber frem og tilbage (decibel, dB) bestemmer lydstyrken uden at skifte tonehøjden.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Bølgeform = Klangfarve</strong>
          <span>Blød bølge = rund og fløjteagtig. Kantede bølge = skarp og lys som en trompet eller forvrænget guitar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Lyt med – oktavspring &amp; bølgeformer på C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Ren sinusbølge</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trekant (blødere)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Savtak (skarp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspektret</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klang-fingeraftryk: hvad skjuler sig egentlig i én tone?</h4>
      <p>
        Når et klaver og en guitar spiller præcis samme <code>C4</code>, hører du forskellen på brøkdelen af et sekund – selv om grundtonen er identisk! Hemmeligheden er <strong>frekvensspektret</strong>: hver ægte tone består af en hel buket sinusbølger som klinger samtidig.
      </p>
      <p>
        Se på et spektrum (som en EQ-graf i din musikapp) som et røntgenbillede af lyd: helt til venstre står grundtonen (<code>1×</code>), og til højre strækker de hurtigere overtoner sig udover (<code>2×</code> til <code>10×</code>). Vælg en klang under for at se og høre opskriften:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinustone:</strong> Kun én enkelt søjle ved 1× – nul overtoner. Lyder krystalrent, næsten sterilt, uden højere frekvenser som farver klangen.">▶ Sinusbølge (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Klaver (sample):</strong> Stærk grundtone støttet af runde nedre overtoner som fader blødt ud opad – det giver klaveret sin fyldige, varme klang.">▶ Klaverlyd (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitar (sample):</strong> Klimprede strenge sender mærkbart mere energi ind i de midterste og øvre søjlerne – der kommer den lyse kant og plekteranslaget fra.">▶ Guitarsample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strygere (sample):</strong> Buen holder selv høje overtoner (6×–10×) i stadig bevægelse – noget som giver en silkeblød glans som bærer let gennem en mix.">▶ Strygersample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Ren sinustone:</strong> Kun én enkelt søjle ved 1× – nul overtoner. Lyder krystalrent, næsten sterilt, uden højere frekvenser som farver klangen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; bas (20 – 250 Hz)</strong>
          <span>Stortrommer, baslinjer, det dybe fundament. Lange bølger du ofte kender i brystet før du bevidst analyserer dem.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mellemtone &amp; varme (250 Hz – 2 kHz)</strong>
          <span>Vokal, klaverklang, guitarakkorder. Dette område giver fylde – presser du for meget, lyder det hurtigt boksagtig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Præsens &amp; skarphed (2 – 6 kHz)</strong>
          <span>Konsonanter (»T«, »K«), plekterklik, snerten i en lilletromme. Menneskeøret er ekstra følsomt her.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 kHz)</strong>
          <span>Bækkensus, åndedræt i vokal, fin gnist helt op til den øvre grænse for menneskelig hørelse.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktiv bølgelaboratorium</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pause bølge</button>
      </div>
      <h4>Se direkte hvordan to bølger smelter sammen</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Stiplede linjer markerer <strong>1 hel svingning af grundtonen (grøn)</strong>. Under står <strong>2. tone (orange)</strong> – og spor 3 nederst tegner i realtid den <strong>sammensatte bølgen</strong>, præcis sådan den rammer din trommehinde.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_DA["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Stor terts (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Lille terts (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Stor sekst (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Lille sekund (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Naturens indbyggede skala</span>
        <span class="k-ratio-chip">1× til 12× grundtone</span>
      </div>
      <h4>Stående bølger &amp; den harmoniske overtonerække (1.–12.)</h4>
      <p>
        Hold en guitarstreng fast i begge ender og slå den an: enderne må stå stille, så strengen svinger både som én stor bue OG deler sig samtidig i halvdele (2× så hurtigt), tredeler (3×), fjerdedele (4×)… Det betyder at én enkelt tone i smug indeholder en hel stige af overtoner!
      </p>
      <p>
        Tryk på brikkerne under! Læg mærke til de lilla markerede toner <strong>7</strong> og <strong>11</strong> (den klassiske »alpehorn-fa«): de ligger lige <em>mellem</em> klavertangenterne – rå, naturlige overtoner.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_DA.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Deltone #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Hvorfor dur lyder så stabilt:</strong> Overtonerne <strong>4 : 5 : 6</strong> danner nederst helt af sig selv en klar durakkord. En ren molakkord gemmer sig først meget højere ope ved <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_DA.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hele rækken (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durkerne (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Molkerne (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustisk svævning</span>
        <span class="k-ratio-chip">Forskel i Hz = pulser/s</span>
      </div>
      <h4>Vuggende bølger: stemme strenge på gehør</h4>
      <p>
        Spil to strenge som er næsten ens stemt, så falder bølgetoppene sammen et øjeblik (dobbelt udsving, altså kraftigere) før de modvirker hinanden (svagere). Den langsomme »wah-wah-wah«-pulseringen kaldes <strong>svævning</strong>. Antal pulser i sekundet er ens den nøjagtige <strong>Hz-forskellen</strong> mellem tonerne – så snart de stemmer rent, forsvinder svævningen!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Klippefast)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulser/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Hurtig blafren)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Rå gnidning)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stemning &amp; klaverkompromiset</span>
        <span class="k-ratio-chip">+23,5 cent forskel</span>
      </div>
      <h4>Hvorfor ikke ét eneste klaver på jorden er »helt rent«</h4>
      <p>
        Et mærkelig lune i matematikken: stabler du 12 matematisk rene kvinter (3:2) efter hinanden, skyter du forbi 7 rene oktaver med omtrent <strong>23,5 cent</strong>! Stemmer du et klaver strengt rent for c-dur, lyder fjerne tonearter som fis-dur smertefuldt surt.
      </p>
      <p>
        Den smarte løsning bag moderne musik er <strong>ligesvævende temperatur</strong>: oktaven deles i 12 helt lige små trin. Nu fungerer hver sang i alle tonearter – selv om den store terts (C–E) på klaveret ligger <strong>14 cent højere</strong> end i ren naturstemning. Sammenlign teoretisk ren stemning med ægte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren naturstemning (5:4)</h5>
          <p>Ingen svævning – smelter blødt sammen, men fungerer ikke rent i alle tonearter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren terts (5:4 · Stabil)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Klaver / ligesvævende (+14 ct)</h5>
          <p>Ægte studiopianosamples: let skimmer – rent spilbar i alle 12 tonearter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Klaverterts (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Klaver c-dur (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_DA(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_DA
    : RHYTHM_INSTRUMENTS_DATA_DA.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Hvordan percussion deler én groove (frekvensfordeling):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Hvert instrument tager sit eget klangområde så groovet forbliver stram: <strong>Kick</strong> i dybbasen, <strong>Lilletromme</strong> kraftfuldt i mellemtonen, <strong>Hi-hat &amp; shaker</strong> glitrende i diskanten.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Bandgroove (Kick + Skarp + Hat + Shaker)</button>
      </div>
    </div>
  ` : "";

  return ensembleCard + list.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split(" (")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>Rolle:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_DA() {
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
}
function renderSingAndPlayReferenceHTML_DA() {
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
}
function renderVocalsReferenceHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Menneskestemmen</span>
        <span class="k-ratio-chip">Det første instrument</span>
      </div>
      <h4>Sådan opstår lyden i din stemme</h4>
      <p>Syng en lang tone på »o«, og skift så til »i« uden at ændre tonehøjden. Hør, hvordan klangen ændrer sig. Luftstrømmen, stemmelæberne og formen på dit svælg og din mund arbejder sammen, når du synger.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Åndedræt og støtte</strong>
          Når du trækker vejret ind, sænker <em>mellemgulvet</em> sig, og brystkassen udvider sig. Når du synger, hjælper musklerne i maven og mellem ribbenene dig med at regulere trykket under stemmelæberne. Det kaldes det <em>subglottiske tryk</em>.
        </div>
        <div class="physics-fact-item">
          <strong>2. Svingningskilden (strubehoved &amp; stemmebånd)</strong>
          I strubehovedet sidder to elastiske <em>stemmelæber</em>, også kaldet stemmebånd. Når du synger, svinger de i samspil med luftstrømmen. Bl.a. vævets elasticitet og ændringer i lufttrykket, herunder <em>Bernoulli-effekten</em>, spiller en rolle. Jo hurtigere stemmelæberne svinger, jo højere bliver tonen.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatoren (ansatsrør &amp; formanter)</strong>
          Svælget og munden fungerer som et filter, der fremhæver bestemte frekvensområder. De kaldes <em>formanter</em>. Når du skifter fra »o« til »i«, flytter du tungen og ændrer læbernes form. Det ændrer formanterne, selv om du holder den samme tone.
        </div>
        <div class="physics-fact-item">
          <strong>4. Sangerformanten (~3 000 Hz)</strong>
          I mange klassisk skolede sangstemmer er klangen særlig kraftig omkring 3 kHz. Det kan gøre det lettere at høre stemmen gennem orkestret, selv uden mikrofon.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hør korakkord på vokaler</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registre &amp; teknikker</span>
        <span class="k-ratio-chip">Stemmefarver</span>
      </div>
      <h4>Stemmeregistre og sangteknikker</h4>
      <p>Når stemmelæberne ændrer den måde, de svinger på, ændrer klangen sig også. Lyt efter forskellen mellem en fyldig talestemme og en let, luftig sangtone.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bryststemme (modalt register, M1)</strong>
          Bryststemmen har ofte en fyldig klang, som du kan genkende fra din talestemme. Lyt efter den i det dybe og det mellemste register.
        </div>
        <div class="physics-fact-item">
          <strong>Hovedstemme &amp; falset (M2)</strong>
          Her svinger stemmelæberne med mindre masse. Lyt efter en lettere klang. En luftig <em>falset</em> kan lyde anderledes end en mere samlet hovedstemme.
        </div>
        <div class="physics-fact-item">
          <strong>Blandingsstemme (Mix / Voix mixte)</strong>
          Når du synger med blandingsstemme, kan overgangen mellem registrene lyde mere jævn. Lyt efter, om klangen skifter brat eller gradvist omkring registerovergangen, også kaldet <em>passaggio</em>.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Belting er en kraftig, talelignende klang på høje toner. Lyt efter den i pop, musicals og gospel. Læg mærke til, hvor tydeligt ordene træder frem.
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Ved vibrato svinger tonehøjden regelmæssigt omkring en tone, ofte fem til syv gange i sekundet. Lyt efter forskellen mellem en helt lige tone og en tone med vibrato.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; overtonesang</strong>
          Jazz-<em>scat</em> efterligner blæsersoloer med rytmiske stavelser (»shoo-be-doo«). I <em>overtonesang (strupesang)</em> forstærker en præcis tungeposition én enkelt overtone over en grundtone, så to toner klinger samtidig!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Korsats (SATB)</span>
        <span class="k-ratio-chip">Stemmegrupper &amp; stemmeomfang</span>
      </div>
      <h4>I koret: SATB-stemmegrupper &amp; stemmeomfang</h4>
      <p>Blandede kor verden over følger <strong>SATB</strong>-inddelingen – opkaldt ovenfra og ned efter de fire hovedstemmer. Store symfoniske kor deler ofte hver stemme videre i Divisi I (højere) og II (lavere), som giver otte stemmer: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Almindelig omfang C4–C6</strong>
          Den lyseste kvinde- eller barnestemmen. Bærer oftest hovedmelodien, de øverste harmonier og giver akkorderne krystalklar glans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Almindelig omfang F3–E5</strong>
          Den dybere kvindestemme (eller kontratenorstemme). Skaber varme mellemstemmer (tertser, septimer, rige forudholder) tæt under melodien.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Almindelig omfang C3–A4</strong>
          Den lyse mandsstemme (ofte noteret i G-nøgle, klingende én oktav lavere!). Binder over- og understemmer sammen med lyriske modmelodier eller strålende høje toner.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Almindelig omfang E2–E4</strong>
          Den dybeste mandsstemme og det akustiske fundament i koret. Basserne lægger den harmoniske grundtone – når basserne sidder rent, falder resten af akkorden på plads af sig selv.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton &amp; kontratenor</strong>
          Tre vigtige mellemstemmer: <em>mezzo</em> (A3–A5, rik bro mellem sopran og alt), <em>baryton</em> (G2–G4, den almindeligste mandsstemme) og <em>kontratenor</em> (mandlig altleje med skoleret falset-/hovedresonans).
        </div>
        <div class="physics-fact-item">
          <strong>Andre ensembleformer</strong>
          <em>Dame- og børnekor (SSAA)</em> og <em>mandskor (TTBB / barbershop)</em> stabler stemmer i tætte harmonier fulde af overtoneklang. Moderne <em>a cappella-grupper</em> lægger til vokalpercussion (beatboxing) i stedet for trommesæt.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Omfang sopran</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Omfang alt</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Omfang tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament bas</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; lytning</span>
        <span class="k-ratio-chip">Ren stemning</span>
      </div>
      <h4>Hvorfor et a cappella-kor kan lyde renere end et klaver</h4>
      <p>Klaverer er stemt i <strong>12-toners ligesvævende stemning</strong>: de store tertser ligger omtrent 14 cent for højt (næsten en syvendedels halvtone) for at alle tolv tonearter skal fungere. Sangere er ikke låst til faste bånd eller hammere.</p>
      <p>Uden akkompagnement tilpasser gode korstemmer sig intuitivt til rene <strong>naturstemte frekvensforhold</strong> (2:1 ren oktav, 3:2 ren kvint, 5:4 stor terts). Så snart en stor terts klikker på plads uden svævning, forstærker fælles overtoner hinanden – og hele akkorden blomstrer pludselig fyldigere og klarere op (»barbershop ring«).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Byg op stemme for stemme (bas → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Fuldt SATB-korakkord</button>
        <button class="btn-tool" data-open-warmup="true">▶ Åbn 5-min. stemmeopvarmning</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_DA = [{"key":"P1","symbol":"P1","name":"Ren prim","semitones":0,"ratio":"1 : 1","ratioExplain":"Ved 1 : 1 svinger de to toner lige hurtigt. Når den ene har gennemført én svingning, har den anden også gennemført én.","category":"pure","mood":"Fuld sammensmeltning, hvilepunkt, identitet","physics":"Begge toner har samme frekvens, f.eks. 261,6 Hz. Lyt til, hvordan to forskellige instrumenter kan spille samme tone, selv om du stadig kan kende dem på klangen.","songsAsc":"»One Note Samba« (verset), »Thank You for the Music« (de to første stavelser)","songsDesc":"Gentagelser af samme tone, f.eks. i introen til »Poker Face«"},{"key":"m2","symbol":"m2","name":"Lille sekund","semitones":1,"ratio":"16 : 15","ratioExplain":"Ved 16 : 15 svinger den høje tone 16 gange, mens den dybe svinger 15 gange. Forskellen i tonehøjde er lille.","category":"tension","mood":"Spændt, smygende, mystisk, påtrængende (ledetone!)","physics":"Spil tonerne samtidig, og lyt efter en ru klang. Syng dem så efter hinanden. Det lille trin er det samme som fra ledetonen op til grundtonen i dur.","songsAsc":"Temaet fra »Dødens gab«, »Den lyserøde panter«","songsDesc":"»Til Elise« (Beethoven – de to første toner E → Dis), »Joy to the World« (første trin nedad)"},{"key":"M2","symbol":"M2","name":"Stor sekund","semitones":2,"ratio":"9 : 8","ratioExplain":"Ved 9 : 8 svinger den høje tone 9 gange, mens den dybe svinger 8 gange. Det er et eksempel på et heltonetrin.","category":"major","mood":"Rolige skridt, fortællende, åbent, begyndelse på en melodi","physics":"Syng de første tre trin i en durskala. Fra Do til Re og fra Re til Mi synger du en stor sekund. Sammenlign med det mindre trin fra Mi til Fa.","songsAsc":"»Happy Birthday« (første trin op), »Glade jul«, »Mester Jakob«","songsDesc":"»Yesterday« (The Beatles – »Yes-ter-day«), »Mary Had a Little Lamb«"},{"key":"m3","symbol":"m3","name":"Lille terts","semitones":3,"ratio":"6 : 5","ratioExplain":"Ved 6 : 5 svinger den høje tone 6 gange, mens den dybe svinger 5 gange. Tonerne danner en lille terts.","category":"minor","mood":"Eftertænksom, varm, melankolsk, jordnær og intim","physics":"Syng fra grundtonen til tertsen i en moltreklang. Prøv at hæve den øverste tone en halvtone. Nu hører du den store terts fra en durtreklang.","songsAsc":"»Seven Nation Army« (The White Stripes – første spring i riffet), »Greensleeves«, »Smoke on the Water« (første trin)","songsDesc":"»Hey Jude« (første spring), gøgens kald, »This Old Man«"},{"key":"M3","symbol":"M3","name":"Stor terts","semitones":4,"ratio":"5 : 4","ratioExplain":"Ved 5 : 4 svinger den høje tone 5 gange, mens den dybe svinger 4 gange. Det enkle forhold kan få tonerne til at smelte sammen.","category":"major","mood":"Lys, venlig, varm, tryg (hjertet i enhver durtreklang)","physics":"I overtonerækken er der en stor terts mellem 4. og 5. deltone. Du kan genkende intervallet ved at synge fra grundtonen op til tertsen i en durtreklang.","songsAsc":"»When the Saints Go Marching In«, »Morning Has Broken« (Cat Stevens), »Kumbaya«","songsDesc":"»Summertime« (Gershwin), »Swing Low, Sweet Chariot«, åbningen af Beethovens 5. symfoni"},{"key":"P4","symbol":"P4","name":"Ren kvart","semitones":5,"ratio":"4 : 3","ratioExplain":"Ved 4 : 3 svinger den høje tone 4 gange, mens den dybe svinger 3 gange. Så gentager det fælles svingningsmønster sig.","category":"pure","mood":"Kaldende, højtidelig, fanfareagtig, vidåben","physics":"En ren kvart og en ren kvint udgør tilsammen en oktav. Prøv at synge en kvart op fra Sol til det høje Do. Over en bastone kan kvarten skabe spænding, der opløses, når den går ned til tertsen.","songsAsc":"»Brudekoret« (Wagner), »Harry Potter« (første spring i Hedwigs tema), »Amazing Grace«","songsDesc":"»Eine kleine Nachtmusik« (Mozart), »O Come, All Ye Faithful«"},{"key":"TT","symbol":"TT","name":"Tritonus (forst. kvart / form. kvint)","semitones":6,"ratio":"ca. 45 : 32","ratioExplain":"45 : 32 er et eksempel på et frekvensforhold for en forstørret kvart. I ligesvævende stemning er forholdet lidt anderledes.","category":"tension","mood":"Svævende, mystisk, elektriserende, uopløst","physics":"En tritonus spænder over seks halvtoner og deler den ligesvævende oktav i to lige store dele. Lyt efter spændingen mellem H og F i G7, og hør den opløses, når H går til C og F til E.","songsAsc":"»The Simpsons«-temaet (»The Simp-sons«), »Maria« (West Side Story)","songsDesc":"»Black Sabbath« (åbningsriff), »YYZ« (Rush)"},{"key":"P5","symbol":"P5","name":"Ren kvint","semitones":7,"ratio":"3 : 2","ratioExplain":"Ved 3 : 2 svinger den høje tone 3 gange, mens den dybe svinger 2 gange. Den høje tones frekvens er altså halvanden gang så stor.","category":"pure","mood":"Åben, kraftfuld og klar som en powerakkord","physics":"Mange af de to toners overtoner falder sammen. Lyt efter den åbne klang i en powerakkord. Uden en terts kan du ikke afgøre ud fra akkorden alene, om den er dur eller mol.","songsAsc":"»Star Wars« (hovedtemaet), »Blinke, blinke, stjernelille«, »Also sprach Zarathustra«","songsDesc":"»The Flintstones«-temaet, »Game of Thrones« (hovedtema – første spring nedad)"},{"key":"m6","symbol":"m6","name":"Lille sekst","semitones":8,"ratio":"8 : 5","ratioExplain":"Ved 8 : 5 svinger den høje tone 8 gange, mens den dybe svinger 5 gange. Springet er en halvtone større end en ren kvint.","category":"minor","mood":"Længselsfuld, dramatisk, bittersød, filmisk-romantisk","physics":"Syng en stor terts op fra C til E. Syng så fra E videre op til det høje C. Det sidste spring er en lille sekst, som er omvendingen af en stor terts.","songsAsc":"»The Entertainer« (Scott Joplin – efter optakten), »In My Life« (The Beatles – guitarintro)","songsDesc":"Temaet fra »Love Story« (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Stor sekst","semitones":9,"ratio":"5 : 3","ratioExplain":"Ved 5 : 3 svinger den høje tone 5 gange, mens den dybe svinger 3 gange. Det enkle forhold giver ofte en blød samklang.","category":"major","mood":"Opløftende, varmhjertet, pastoral, indbydende","physics":"Syng fra Do op til La og derfra videre til det høje Do. Det første spring er en stor sekst. Det sidste er en lille terts, som er omvendingen af en stor sekst.","songsAsc":"»My Bonnie Lies Over the Ocean«, »Bjældeklang« (»Dashing Through the Snow«), NBC-klokkerne","songsDesc":"»The Music of the Night« (Phantom of the Opera), »Man in the Mirror« (Michael Jackson – »I’m gonna make a change«)"},{"key":"m7","symbol":"m7","name":"Lille septim","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 og 7 : 4 er to forskellige størrelser af en lille septim. Ved 7 : 4 er den øverste tone lidt lavere end ved 16 : 9.","category":"tension","mood":"Bluespræget og afslappet med en let spænding","physics":"Mellem 4. og 7. deltone i overtonerækken hører du forholdet 7 : 4. På klaveret kan du finde en lille septim ved at gå en oktav op og derefter en heltone ned.","songsAsc":"»The Winner Takes It All« (ABBA), »Somewhere« (West Side Story), det oprindelige tema fra »Star Trek«","songsDesc":"»Watermelon Man« (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Stor septim","semitones":11,"ratio":"15 : 8","ratioExplain":"Ved 15 : 8 svinger den høje tone 15 gange, mens den dybe svinger 8 gange. Ved en oktav ville det være 16 mod 8.","category":"tension","mood":"Drømmende og fyldig (i en maj7-akkord) eller bidende og spændt (isoleret)","physics":"Syng en oktav op, og gå en halvtone ned. Den tone, du lander på, ligger en stor septim over udgangstonen. Lyt til den samme spænding mellem C og H i Cmaj7.","songsAsc":"»Take On Me« (a-ha – starten på omkvædet), »Don’t Know Why« (Norah Jones), »Superman« (bro)","songsDesc":"»I Love You« (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Ren oktav","semitones":12,"ratio":"2 : 1","ratioExplain":"Ved 2 : 1 svinger den høje tone dobbelt så hurtigt som den dybe. Hver gang den dybe tone har svinget én gang, har den høje svinget to gange.","category":"pure","mood":"Klarhed og ro, samme tone i et andet leje","physics":"De to toner har samme navn. Når to personer med forskelligt stemmeleje synger den samme melodi sammen, kan der være en oktav mellem deres stemmer.","songsAsc":"»Somewhere Over the Rainbow« (Troldmanden fra Oz), »Singin’ in the Rain«","songsDesc":"»Willow Weep for Me«"},{"key":"m9","symbol":"m9","name":"Lille none","semitones":13,"ratio":"32 : 15","ratioExplain":"Ved 32 : 15 er den høje tones frekvens lidt mere end dobbelt så stor som den dybes. Intervallet er lige over en oktav.","category":"tension","mood":"Eksotisk, dramatisk, højspændt (flamenco & altererede jazzvoicings)","physics":"Syng en oktav op og derefter en halvtone videre. Lyt efter den samme spænding som i en lille sekund, nu med større afstand mellem tonerne.","songsAsc":"Dramatiske accenter i filmmusik","songsDesc":"Dramatiske filmmusik-accenter"},{"key":"M9","symbol":"M9","name":"Stor none","semitones":14,"ratio":"9 : 4","ratioExplain":"Ved 9 : 4 svinger den høje tone 9 gange, mens den dybe svinger 4 gange. Det svarer til to rene kvinter oven på hinanden.","category":"major","mood":"Luftig, moderne, svævende og fyldig (pop- & neo-soul-farve)","physics":"Syng en oktav op og derefter en heltone videre. En stor none giver en åben klang, som du kan høre i add9- og maj9-akkorder.","songsAsc":"»Every Breath You Take« (The Police), hvor guitarens brudte akkord når op til nonen","songsDesc":"Moderne pop- og R&B-klavervoicings"}];
const CADENCE_ENCYCLOPEDIA_DA = [{"id":"authentic","category":"classic","name":"Den klassiske helslutning","formula":"I – IV – V – I","tag":"Grundlæggende kadence","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Lyt først efter **I (tonika)**. Prøv at holde grundtonen i tankerne, mens **IV (subdominant)** og **V (dominant)** klinger. Syng den igen, når **I** vender tilbage. Kan du høre, hvordan spændingen fra V opløses?","songs":["»Twist and Shout« – The Beatles (I – IV – V)","»La Bamba« – Ritchie Valens","»Three Little Birds« – Bob Marley","Mange børnesange og folkeviser"]},{"id":"plagal-amen","category":"classic","name":"Plagal kadence (amen)","formula":"I – IV – I","tag":"Varm og højtidelig","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Lyt til **IV → I**. I c-dur går F-durakkorden tilbage til C-durakkorden. Tonen C er fælles for begge akkorder. Prøv at nynne den hele vejen, og læg mærke til, hvordan de andre toner skifter omkring den.","songs":["»Hey Jude« – The Beatles (lang »Na-na-na«-outro med ♭VII–IV–I)","»Let It Be« – The Beatles (mellemspil F–C)","Afslutninger i gospel og kirkemusik (»Amen«)"]},{"id":"half-cadence","category":"classic","name":"Halvslutning","formula":"I – IV – ii – V","tag":"Et åbent spørgsmål","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Hør, hvordan frasen standser på **dominanten (V)**. Syng den grundtone, du forventer at høre bagefter. En halvslutning lader spændingen stå åben. Sammenlign med helslutningen, hvor **V** går videre til **I**.","songs":["Klassiske sonatehovedsatser (Mozart, Haydn)","Overgangen fra vers til omkvæd i mange popsange","»Ode til glæden« – Ludwig van Beethoven (slutningen af første linje)"]},{"id":"pachelbel","category":"classic","name":"Pachelbel-sekvensen","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Fra barok til pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Følg de første seks grundtoner. I c-dur er det **C → G → A → E → F → C**. Syng skiftevis en kvart ned og en sekund op. Kan du høre, hvor mønsteret brydes, inden **IV → V** fører videre til næste omgang?","songs":["»Kanon i D« – Johan Pachelbel","»Basket Case« – Green Day","»Memories« – Maroon 5","»Go West« – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Pop med fire akkorder","formula":"I – V – vi – IV","tag":"En popklassiker","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Syng med på grundtonerne i **I – V – vi – IV**. Efter **V** kunne du forvente at høre **I**. I stedet kommer **vi**, en molakkord. Lyt til den ændring i klangen, inden **IV** fører dig tilbage til begyndelsen.","songs":["»Let It Be« – The Beatles (vers)","»Someone Like You« – Adele (omkvæd)","»With or Without You« – U2","»No Woman, No Cry« – Bob Marley","»Don’t Stop Believin’« – Journey"]},{"id":"doowop","category":"pop","name":"1950’ernes akkordfølge","formula":"I – vi – IV – V","tag":"Soul og doowop","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Læg mærke til den bløde overgang fra **I** til **vi**. I c-dur har C-durakkorden og a-molakkorden både C og E til fælles. Prøv at holde E, mens bassen skifter. De næste to akkorder, **IV** og **V**, fører musikken tilbage mod **I**.","songs":["»Stand By Me« – Ben E. King","»Every Breath You Take« – The Police","»Unchained Melody« – The Righteous Brothers","»Happiness Is a Warm Gun« – The Beatles (outro)"]},{"id":"sad-pop","category":"pop","name":"Pop med mol som udgangspunkt","formula":"vi – IV – I – V","tag":"Melankoli og kraft","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Sammenlign **vi – IV – I – V** med **I – V – vi – IV**. Akkorderne kommer i samme rækkefølge, når du gentager dem. Forskellen er, at du nu begynder på **vi**. Hvilken akkord oplever du som den, musikken vender hjem til?","songs":["»Zombie« – The Cranberries (Em – C – G – D)","»Save Tonight« – Eagle-Eye Cherry","»Numb« – Linkin Park","»Despacito« – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Molsubdominanten","formula":"I – IV – iv – I","tag":"En bittersød klang","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Lyt efter den tone, der ændrer **IV** til **iv**. I c-dur falder F-durakkordens terts fra **A** til **As**, så du får en f-molakkord. Når tonika vender tilbage, går As videre ned til G. Syng de tre toner i én bevægelse.","songs":["»In My Life« – The Beatles","»Don’t Look Back in Anger« – Oasis (pre-chorus F → Fm → C)","»Wake Me Up When September Ends« – Green Day","Disneyballader og musik til rulletekster"]},{"id":"creep-chromatic","category":"pop","name":"En kromatisk bevægelse (»Creep«)","formula":"I – III7 – IV – iv","tag":"Spænding i en mellemstemme","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Følg én tone gennem de fire akkorder. I c-dur stiger **G** til **Gis** i **III7** og videre til **A** i **IV**. Når akkorden skifter til **iv**, falder A til **As**. Lyt efter de små halvtonetrin midt i de store akkordskift.","songs":["»Creep« – Radiohead","»The Air That I Breathe« – The Hollies","»Get Free« – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"»Royal Road« (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-pop og anime","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Efter **IV → V** forventer du måske tonika. Lyt til, hvordan musikken i stedet går til **iii** og derfra til **vi**. Syng grundtonerne, og læg mærke til skiftet fra to durakkorder til to molakkorder.","songs":["»Kimi wa Rock o Kikanai« – Aimyon (J-pop, omkvæd)","»Never Gonna Give You Up« – Rick Astley (omkvæd)","Mange titelmelodier fra anime & Nintendo-lydspor (f.eks. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Opløsning af et kvartforudhold (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Spænding og opløsning","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"I c-dur er G dominant. I **Vsus4** (Gsus4) hører du **C** i stedet for akkordens terts **H**. Lyt efter halvtonetrinnet **C → H**, når forudholdet opløses. Derefter går **V** tilbage til tonika **I**.","songs":["»Crazy Little Thing Called Love« – Queen","»Pinball Wizard« – The Who"]},{"id":"deceptive","category":"epic","name":"Skuffende slutning","formula":"I – IV – V – vi","tag":"En uventet drejning","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Lyt først til **I – IV – V**, og forestil dig, at musikken vender tilbage til **I**. I stedet hører du **vi**. I c-dur kan ledetonen H stadig gå op til C, men nu er C tertsen i a-molakkorden. Hør især efter, hvor bassen lander.","songs":["»Hallelujah« – Leonard Cohen (præcis på »the minor fall, the major lift…«)","»Livin’ on a Prayer« – Bon Jovi","Talrige højdepunkter i filmmusik (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"»Mario-kadencen«","formula":"I – ♭VI – ♭VII – I","tag":"Sejrsfanfare","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"I c-dur låner vi to akkorder fra c-mol. Det er **♭VI** og **♭VII**, durakkorder med As og B som grundtoner. Syng **As → B → C**, og lyt til, hvordan de to heltonetrin fører op til **I**.","songs":["»Super Mario Bros.« – Level Clear-fanfare (Nintendo)","»With a Little Help from My Friends« – The Beatles / Joe Cocker (afslutning)","»P.S. I Love You« – The Beatles & klassiske rocke-outroer"]},{"id":"mixolydian-rock","category":"epic","name":"Mixolydisk rockkadence","formula":"I – ♭VII – IV – I","tag":"Rock og groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"I c-dur ville du normalt høre H som ledetone. Her er grundtonen i **♭VII** i stedet **B**, en heltone under C. Lyt efter den mixolydiske farve, og følg bevægelsen fra **♭VII** via **IV** tilbage til **I**.","songs":["»Sweet Child o’ Mine« – Guns N’ Roses","»Sympathy for the Devil« – The Rolling Stones","»Hey Jude« – The Beatles (omkvæd-outro)","»Royals« – Lorde"]},{"id":"andalusian","category":"epic","name":"Den andalusiske kadence","formula":"vi – V – IV – III7","tag":"Flamenco og dramatik","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Følg bassen nedad i a-mol. Den går trinvis fra **A** via **G** og **F** til **E**. I den sidste akkord, **E7**, hører du Gis. Prøv at synge Gis op til A, når rækken begynder forfra.","songs":["»Hit the Road Jack« – Ray Charles","»Smooth Criminal« – Michael Jackson","»Sultans of Swing« – Dire Straits (vers)"]},{"id":"jazz251","category":"jazz","name":"Jazzkadencen (ii–V–I)","formula":"ii – V7 – I – I","tag":"Jazz og groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"I c-dur spiller du **Dm – G7 – C**. Lyt efter F, der er terts i Dm og septim i G7. Hold F gennem de første to akkorder, og syng så en halvtone ned til E, når du hører **I**.","songs":["»Sunday Morning« – Maroon 5 (næsten hele sangen består kun af ii – V7 – I!)","»Autumn Leaves« – jazzstandard","»Fly Me to the Moon« – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swingvendingen (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing og jazzstandarder","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Lyt efter den store septim i **Imaj7**. I c-dur er det H. Følg så grundtonerne fra **vi** via **ii** og **V7** til **Imaj7**. Hvert spring svarer til en kvint ned eller en kvart op.","songs":["»I Got Rhythm« – George Gershwin (Rhythm Changes)","»Blue Moon« – Richard Rodgers","»Heart and Soul« – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Tritonussubstitution","formula":"ii – ♭II7 – I – I","tag":"En kromatisk baslinje","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"I c-dur kan **Des7** træde i stedet for **G7**. Begge akkorder indeholder en tritonus, der på klaveret spilles på de samme to tangenter, H og F. I Des7 skrives H som Ces. Lyt til, hvordan bassen nu går i halvtonetrin fra D via Des til C.","songs":["»The Girl from Ipanema« – Antônio Carlos Jobim","Typiske slutvendinger i lo-fi hip-hop, neo-soul og gospel"]},{"id":"blues12","category":"jazz","name":"Blueskadencen","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues og rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"Lyt efter den lille septim i **I7**, **IV7** og **V7**. I blues kan selv tonika have en lille septim. Prøv at finde den i den første akkord, og lyt efter den igen, når den samme akkord vender tilbage.","songs":["»Johnny B. Goode« – Chuck Berry","»Hound Dog« – Elvis Presley","»Sweet Home Chicago« – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_DA = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_DA = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – 3 – 5","name":"Durtreklang (C / Cmaj)","notesC":"C · E · G","structure":"stor terts (4 HT) + lille terts (3 HT)","character":"Lys og stabil. Lyt til den store terts fra C til E og derefter den lille terts fra E til G. Syng først grundtonen og derefter tertsen.","usage":"Du hører ofte durtreklangen som tonika i dur, f.eks. i en afslutning, en folkesang eller et popomkvæd.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – ♭3 – 5","name":"Moltreklang (Cm / Cmin)","notesC":"C · Es · G","structure":"lille terts (3 HT) + stor terts (4 HT)","character":"Varm og eftertænksom. Sammenlign med C-durakkorden. Grundtonen og kvinten er de samme, mens tertsen er sænket en halvtone fra E til Es.","usage":"Moltreklangen kan være tonika i mol eller stå på 6. trin i dur, som i mange popballader.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – ♭3 – ♭5","name":"Formindsket treklang (C° / Cdim)","notesC":"C · Es · Ges","structure":"lille terts (3 HT) + lille terts (3 HT)","character":"To små tertser giver en formindsket kvint fra C til Ges. Lyt efter spændingen mellem ydertonerne. De ligger en tritonus fra hinanden.","usage":"Du finder den på 7. trin i dur og på 2. trin i ren mol. Den fungerer også som gennemgangsakkord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – 3 – ♯5","name":"Forstørret treklang (C+ / Caug)","notesC":"C · E · Gis","structure":"stor terts (4 HT) + stor terts (4 HT)","character":"To store tertser deler sammen med springet op til det næste C oktaven i tre lige store dele. Lyt til den svævende klang, når G hæves til Gis.","usage":"Hør efter en kromatisk bevægelse i en af stemmerne, f.eks. fra G via Gis og A til B i C → C+ → C6 → C7.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Forudhold • Niveau 2","formula":"1 – 4 – 5","name":"Kvartforudhold (Csus4 / Csus)","notesC":"C · F · G","structure":"ren kvart (5 HT) + stor sekund (2 HT)","character":"I stedet for tertsen hører du kvarten F. Akkorden lyder åben, fordi tertsen endnu ikke fortæller dig, om du er i dur eller mol.","usage":"Syng F ned til E, når Csus4 går til C. Du møder ofte denne opløsning i rock, pop og kirkemusik.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Forudhold • Niveau 3","formula":"1 – 2 – 5","name":"Sekundforudhold (Csus2)","notesC":"C · D · G","structure":"stor sekund (2 HT) + ren kvart (5 HT)","character":"Her erstatter D akkordens terts. Sammenlign med Csus4, og lyt efter, om mellemtonen ligger tættest på grundtonen eller kvinten.","usage":"Den åbne klang bruges ofte i akustisk pop, indie og ambient, f.eks. når en guitarist spiller tonerne én ad gangen.","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Akkordtype • Toklang","formula":"1 – 5 (– 8)","name":"Powerakkord (C5)","notesC":"C · G (· C)","structure":"ren kvint (7 HT), bevidst uden terts","character":"Lyt til den rene kvint. Du hører ingen terts og kan derfor ikke afgøre ud fra akkorden alene, om den er dur eller mol.","usage":"En grundklang i rock, punk og metal. På guitar kan du flytte det samme greb op og ned ad gribebrættet.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Akkordtype • Firklang","formula":"1 – 3 – 5 – 6","name":"Dur med stor sekst (C6)","notesC":"C · E · G · A","structure":"durtreklang + stor sekst (9 HT)","character":"Begynd med durtreklangen, og læg mærke til, hvordan den tilføjede tone A ligger kun en heltone over kvinten G.","usage":"Den varme klang bruges i swing og som slutakkord i pop, f.eks. i »She Loves You«.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Akkordtype • Firklang","formula":"1 – ♭3 – 5 – 6","name":"Mol med stor sekst (Cm6)","notesC":"C · Es · G · A","structure":"moltreklang + stor sekst (9 HT)","character":"Den lille terts Es giver molklang. Samtidig skaber den store sekst A en tritonus med Es. Lyt til spændingen mellem de to toner.","usage":"Bruges som molsubdominant med tilføjet sekst og som tonika i jazz og bossa nova.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Akkordtype • Firklang","formula":"1 – 3 – 5 – 9","name":"Dur med tilføjet none (Cadd9)","notesC":"C · E · G · D","structure":"durtreklang + stor none (14 HT), uden septim","character":"Lyt efter både D og E. I modsætning til Csus2 beholder Cadd9 sin durterts. Nonen D giver akkorden en åben klang.","usage":"Du møder akkorden i mange popsange og i guitarakkompagnement, hvor løse strenge kan klinge med.","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantseptimakkord (C7)","notesC":"C · E · G · B","structure":"durtreklang + lille septim (10 HT)","character":"Lyt efter det spændte interval mellem E og B. Når C7 går til F, kan du synge E en halvtone op til F eller B en halvtone ned til A.","usage":"Du hører ofte akkorden på 5. trin som dominant, der fører til tonika. I blues kan den også stå på 1. og 4. trin.","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 2","formula":"1 – 3 – 5 – 7","name":"Dur med stor septim (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"durtreklang + stor septim (11 HT)","character":"Den store septim H ligger kun en halvtone under det næste C. Lyt efter den fine spænding mellem H og C, og sammenlign med B i C7.","usage":"Bruges bl.a. som tonika og subdominant i jazzballader, bossa nova og neo-soul.","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 2","formula":"1 – ♭3 – 5 – ♭7","name":"Molseptimakkord (Cm7 / Cmin7)","notesC":"C · Es · G · B","structure":"moltreklang + lille septim (10 HT)","character":"En moltreklang med tilføjet lille septim. Syng de tre øverste toner Es, G og B. Kan du høre durtreklangen over bassen?","usage":"Du møder klangen i funk, soul og R&amp;B og ofte som første akkord i en ii–V–I-vending i dur.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Halvformindsket septimakkord (Cm7♭5 / Cø7)","notesC":"C · Es · Ges · B","structure":"formindsket treklang + lille septim (10 HT)","character":"Sammenlign med Cm7. Kun kvinten ændrer sig, fra G til Ges. Lyt til den formindskede kvint over C og den lille septim B.","usage":"En typisk akkord på 2. trin i mol, f.eks. i jazzkadencen iiø7 – V7 – i.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Formindsket septimakkord (C°7 / Cdim7)","notesC":"C · Es · Ges · H♭♭ (klinger som A)","structure":"3 små tertser oven på hinanden (3 + 3 + 3 HT)","character":"Tre små tertser oven på hinanden giver to tritonusintervaller. Også fra den øverste tone op til næste C er der tre halvtoner.","usage":"Hør efter den spændte klang i klassisk musik, i filmmusik og i kromatiske overgange mellem to akkorder.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 3","formula":"1 – ♭3 – 5 – 7","name":"Mol med stor septim (Cm(maj7))","notesC":"C · Es · G · H","structure":"moltreklang + stor septim (11 HT)","character":"Den lille terts Es og den store septim H giver en spændingsfyldt klang. Lyt efter den forstørrede treklang Es, G og H over bassen.","usage":"En karakteristisk klang i melodisk mol, jazz og filmmusik, især i film noir.","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; udvidelse • Niveau 4","formula":"1 – 3 – 5 – 7 – 9","name":"Dur med stor septim og none (Cmaj9)","notesC":"C · E · G · H · D","structure":"durtreklang med stor septim + stor none (14 HT)","character":"Begynd med Cmaj7, og lyt efter den ekstra tone D. De fire øverste toner E, G, H og D danner tilsammen en Em7-akkord.","usage":"Bruges i neo-soul, jazz, fusion og R&amp;B, ofte som en fyldig slutakkord.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; udvidelse • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominantseptimakkord med lille none (C7♭9)","notesC":"C · E · G · B · Des","structure":"dominantseptimakkord + lille none (13 HT)","character":"Lyt efter Des lige over oktaven. De fire øverste toner danner en formindsket septimakkord, som forstærker spændingen over C.","usage":"Hør efter, hvordan Des går ned til C, når C7♭9 opløses til Fm. Du møder denne vending i jazz og flamenco.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; udvidelse • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominantseptimakkord med forstørret none (C7♯9)","notesC":"C · E · G · B · Dis","structure":"dominantseptimakkord + forstørret none (15 HT)","character":"Den forstørrede none Dis klinger på klaveret som Es. Sammen med durtertsen E giver den indtryk af dur og mol på samme tid.","usage":"Akkorden kaldes også Hendrix-akkorden. Du kan høre den i »Purple Haze« og i mange eksempler på bluesrock, funk og jazz.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_DA = {"sec1Tag":"1. Grundprincip","sec1Chip":"Tertsstabling","sec1Title":"Hvad er en akkord – og hvordan bygger man den?","sec1Lead":"En <strong>akkord</strong> består af mindst <strong>tre forskellige toner</strong>, der klinger samtidig eller lige efter hinanden (<em>arpeggio</em>). Den klassiske opskrift er at stable <strong>tertser</strong>: Tag en tone fra skalaen, spring den næste over, og læg den efterfølgende til.","sec1Captions":{"maj":"<strong>Stor terts nederst, lille terts øverst.</strong> De yderste toner danner en ren kvint på 7 halvtoner (ht): lyst, klart og stabilt.","min":"<strong>Lille terts nederst, stor terts øverst.</strong> Kun den midterste tone ligger en halvtone lavere end i dur. Kvinten er stadig ren, men klangen bliver varm og eftertænksom.","dim":"<strong>To små tertser.</strong> Der er kun 6 halvtoner mellem de yderste toner, en tritonus: tæt, spændt og uroligt.","aug":"<strong>To store tertser.</strong> Kvinten vokser til 8 halvtoner. De to afstande er lige store, så klangen svæver uden fast grund."},"sec1After":"Endnu en terts ovenpå gør treklangen til en <strong>septimakkord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Tone for tone","sec1BtnCompare":"▶ Sammenlign dur og mol","lexTag":"2. Akkordleksikon","lexChip":"19 akkordtyper","lexTitle":"Alle vigtige akkordtyper på ét sted","lexIntro":"Tryk på et symbol. Du hører akkorden og ser, hvilke toner den skal have over <code>C</code>.","filterTriad":"Treklange","filterSus":"Sus & farve","filterSeventh":"Septimakkorder","filterExtended":"Jazz & udvidelser","lblStructure":"Opbygning:","lblCharacter":"Klangkarakter:","lblUsage":"Brug og eksempler:","btnBlock":"▶ Samklang","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Omvendinger & slash-akkorder","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"Hvorfor den dybeste tone forandrer en akkords karakter","sec3Lead":"En akkord beholder sit navn, også når tonerne bytter plads. Hvor stabil den virker, afgøres af den <strong>dybeste tone</strong>.","sec3Captions":["<strong>Grundtonen i bassen.</strong> Så stabilt som det kan blive, ideelt til begyndelse og slutning.","<strong>Tertsen i bassen</strong> (generalbas <code>6</code>). Grundtonen er rykket op. Akkorden er lettere og mere flydende og binder naboakkorder blødt sammen.","<strong>Kvinten i bassen</strong> (generalbas <code>6/4</code>). Svævende og afventende. Før dominanten lægger den ofte op til slutkadencen.","<strong>Septimen i bassen</strong>, kun muligt i septimakkorder (generalbas <code>2</code>). Den trækker et trin ned til tertsen i målakkorden: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Omvendinger gør bassen til en linje","sec3Slash":"<strong>Sådan læser du akkorder med skråstreg:</strong> Til venstre for stregen står akkorden, til højre den dybeste tone. <code>C/E</code> er en omvending. I <code>F/G</code> hører bastonen ikke til akkorden, og det giver den svævende popklang <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Basgang nedad (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatoniske trinakkorder","sec4Chip":"Skala → Akkorder","sec4Title":"Hvilke akkorder hører til en toneart?","sec4Lead":"Stabler du to tertser på hvert trin i en skala <em>kun med skalaens egne toner</em>, opstår der et fast mønster. Det er <strong>ens i alle durtonearter</strong> og ligeledes i alle rene moltonearter. Store romertal betyder dur, små betyder mol, og ° betyder formindsket.","sec4KeyMajor":"c-dur","sec4KeyMinor":"a-mol (ren)","sec4Quality":{"major":"durtreklang,","minor":"moltreklang,","dim":"formindsket treklang,"},"sec4Seventh":"med septim","sec4MajorNote":"To steder i skalaen er der kun en halvtone: E–F og H–C. Derfor er den nederste terts nogle gange stor og andre gange lille.","sec4MinorNote":"De samme tangenter som i c-dur, men med start på trin vi. I mol bruger man ofte E-dur eller E7 i stedet for v: Tonen Gis er ledetone og fører tilbage til grundtonen.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Mol","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Mol","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Mol","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Form.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Mol","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Form.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Mol","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (ofte E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Alle 7 trin i c-dur (I → vii° → I)","sec4BtnMinScale":"▶ Alle 7 trin i a-mol (i → VII → i)","sec5Tag":"5. Udvidelser, voicings & stemmeføring","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"Fra grundgreb til rigt klangbillede","sec5ExtTitle":"9, 11 og 13: tæl videre efter oktaven","sec5ExtText":"Tæller du videre efter oktaven (<code>8</code>), møder du 2, 4 og 6 igen som <strong>none</strong>, <strong>undecim</strong> og <strong>tredecim</strong>. Deroppe gnider de næsten ikke mod grundtonen, men farver klangen.","sec5ExtLow":"nederst","sec5ExtHigh":"øverst","sec5MixTitle":"sus2, add9, 9 eller maj9?","sec5MixText":"<code>sus2</code> erstatter tertsen, <code>add9</code> beholder den. Er der en septim, afgør størrelsen: <code>C9</code> har den lille, <code>Cmaj9</code> den store. Tryk på et symbol for at høre det.","sec5Guide":"<strong>Guide tones:</strong> Terts og septim bestemmer næsten hele septimakkordens karakter. I fyldige voicings kan den rene kvint udelades, for den klinger allerede med i grundtonens overtoner.","sec5VoiceTitle":"Stemmeføring: små skridt i stedet for spring","sec5VoiceAria":"Stemmeføring","sec5VoiceJumpy":"Kun grundstillinger","sec5VoiceSmooth":"Små skridt","sec5JumpyCaption":"Hele hånden springer: Tilsammen bevæger de tre stemmer sig {n} halvtoner.","sec5SmoothCaption":"De samme akkorder: <strong>Fælles toner bliver liggende</strong> (brede linjer), og de andre går til den nærmeste tone. Tilsammen er det kun {n} halvtoner, og akkordfølgen klinger rolig og sangbar.","sec6Tag":"6. Akkordsymboler","sec6Chip":"Læs symbolerne","sec6Title":"Sådan tyder du akkordsymboler trygt overalt","sec6Intro":"Den samme akkord skrives ofte på flere måder. Her er de mest almindelige:","sec6Rows":[{"code":"C","meaning":"Durtreklang (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Moltreklang (1–♭3–5)"},{"code":"C7","meaning":"Dominantseptimakkord (dur + lille 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Stor septimakkord (dur + stor 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Molseptimakkord (mol + lille 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Formindsket treklang / helformindsket 7"},{"code":"Cø7 · Cm7♭5","meaning":"Halvformindsket septimakkord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Forstørret treklang (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Forudhold: terts erstattet af 4 eller 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Tilføjet none uden septim · tilføjet sekst · E i bassen"}],"sec6Note":"<strong>Stort eller lille m?</strong> <code>CM7</code> betyder <em>major 7</em>, <code>Cm7</code> betyder <em>minor 7</em>. I traditionel dansk notation skrives det internationale <code>B</code> som <code>H</code> og <code>B♭</code> som <code>B</code>. Vælg din notation i indstillingerne.","sec7Tag":"7. Træn dit gehør","sec7Chip":"Metode i fire trin","sec7Title":"Sådan genkender du akkorder sikkert i hørelære","sec7Steps":["<strong>1. Grundfarve:</strong> Klinger akkorden lys (dur), varm (mol), åben (sus2/sus4) eller spændt (formindsket/forstørret)?","<strong>2. Kvint:</strong> Er den solid (ren), snæver (♭5: formindsket, halvformindsket) eller strakt (♯5: forstørret)?","<strong>3. Septim:</strong> Hører du et fint skær (<code>maj7</code>), et træk fremad (<code>7</code>) eller en blød, rund klang (<code>m7</code>)?","<strong>4. Omvending:</strong> Nyn den dybeste tone. Føles den som fast grund (<code>1</code>), en let terts (<code>3</code>) eller en svævende kvint (<code>5</code>)?"],"sec7JumpIntervals":"Til intervaller →","sec7JumpCadences":"Til kadencer & harmonier →","sec7JumpCircle":"Til kvintcirklen →","sec7JumpArranging":"Til arrangering →"};
const PRODUCTION_REFERENCE_COPY_DA = {"sec1Tag":"1. Frekvenskart","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Frekvensspektret: hvor hvert instrument hører hjemme","sec1Lead":"Menneskeøret spænder omtrent fra <strong>20 Hz til 20 kHz</strong> – og vi opfatter tonehøjde og frekvenser <strong>logaritmisk i oktaver</strong>: hver dobling (f.eks. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) lyder som et lige stort trin opad. Derfor bruger EQ-trænere <strong>rosa støj</strong>: den har ens energi per oktav. Tryk på et bånd for at høre EQ-forhøjelsen i rosa støj eller ren referencetone:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tone","bands":[{"hz":63,"title":"63 Hz • Subbas","range":"20 – 80 Hz","desc":"Føles mere end den høres: dyb stortrummetyngde, 808-sub og biografdur. For meget spiser hurtigt op headroom og buldrer i små højttalere."},{"hz":125,"title":"125 Hz • Bas & tryk","range":"80 – 180 Hz","desc":"Varme og fysisk tryk i basguitar, stortrommekrop og dybe mandsstemmer. Afgørende for om bunden føles stram eller oppustet."},{"hz":250,"title":"250 Hz • Fylde / grums","range":"180 – 350 Hz","desc":"Fylde for guitarer, klaver og vokal – men også den klassiske <strong>grumssonen</strong> når for mange spor hober sig op. Let dæmpning rydder mixet umiddelbart."},{"hz":500,"title":"500 Hz • Tre & dåselyd","range":"350 – 750 Hz","desc":"Træagtig varme i akustiske instrumenter; overdrives den, lyder mixet hurtigt hul, boksagtig eller papagtig."},{"hz":1000,"title":"1 kHz • Kerne & nasalitet","range":"750 Hz – 1,5 kHz","desc":"Centralt anker for næsten enhver melodi – bærer selv gennem små mobilhøjttalere. For meget bliver nasalt eller dyttende."},{"hz":2000,"title":"2 kHz • Præsens & anslag","range":"1,5 – 3 kHz","desc":"Vokalklarhed, plekteranslag, lilletrommesmæld og fokus. Menneskeøret er ekstra følsomt i dette område."},{"hz":4000,"title":"4 kHz • Bid & nærhed","range":"3 – 5,5 kHz","desc":"Konsonanter, guitarkant og direkte nærhed. Brug med varsomhed – for meget giver hurtigt øretræthed."},{"hz":8000,"title":"8 kHz • Brillans & glans","range":"6 – 10 kHz","desc":"Sprød s-lyde (sibilanter rundt 6–7 kHz), bækkenglans og frisk studioglans på akustisk guitar og vokal."},{"hz":12000,"title":"12 kHz • Luft","range":"10 – 16 kHz","desc":"Åben, silkeblød »luft« over hele mixet – som at åbne et vindue på klem uden at det bliver skarpt."}],"sec2Tag":"2. Forstå EQ","sec2Chip":"Filtre • Q-faktor • Dæmpning vs. forhøjelse","sec2Title":"De 4 filterformene og »ryd før du farver«","sec2Lead":"En <strong>equalizer</strong> er i bund og grund en præcis lydstyrkekontrol for bestemte frekvensområder. Når du kender de fire grundformer, hører du hvert greb umiddelbart:","sec2Items":["<strong>Low-Cut (højpasfilter):</strong> Fjerner alt under en grænsefrekvens. Det vigtigste redskab i mixning – tager bort rumlen og bundgrums fra vokal, guitarer, strygere og bækkener.","<strong>High-Cut (lavpasfilter):</strong> Dæmper alt over en grænsefrekvens. Tæmmer skarpe spor eller lægger baggrundspads blødt længere bag.","<strong>Klokkefilter (Bell) &amp; Q-faktor:</strong> Hæver eller dæmper rundt én valgt frekvens. <strong>Q-faktoren</strong> styrer bredden: <em>lav Q</em> (f.eks. <code>0,7</code>) former bredt og musikalsk; <em>høj Q</em> (f.eks. <code>4–6</code>) arbejder smalt og kirurgisk på bestemte resonanser.","<strong>Low- &amp; High-Shelf:</strong> Løfter eller sænker hele bas- eller diskantenden jævnt som et plateau (f.eks. +2 dB »luft«-shelf over 10 kHz).","<strong>Dæmp før du hæver &amp; maskering:</strong> Når to instrumenter slås om samme bånd (f.eks. stortromme og bas rundt 80–120 Hz), lyder det næsten altid renere at <em>dæmpe</em> biinstrumentet forsigtig end at hæve hovedsporet i det uendelige."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Bred Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Smal Q (4,6)","sec2BtnCutMid":"▶ A/B: Mellemtonedæmp (−11 dB ved 500 Hz)","sec3Tag":"3. Stereobillede & panorering","sec3Chip":"Venstre • Midten • Højre","sec3Title":"Skabe bredde uden at miste stabilitet","sec3Lead":"Med <strong>panorering</strong> placerer vi instrumenter hvor som helst fra helt til venstre (<code>V 100 %</code>) via midten (<code>M 0 %</code>) til helt til højre (<code>H 100 %</code>). Lyt med hovedtelefoner eller stereohøjttalere for at høre spredningen:","sec3LeftTitle":"Hvad der hører hjemme i midten","sec3LeftText":"<strong>Stortromme, bas, lilletromme og hovedvokal</strong> danner den stabile rygrad i midten. Lave frekvenser bærer meget energi – panoreret hårdt til én side føles de ubalancerede og mister tryk i mono.","sec3RightTitle":"Hvad der kan spredes til venstre &amp; højre","sec3RightText":"<strong>Rytmeguitarer, klaver/tangenter, kor, percussion og modmelodier</strong> åbner rum rundt hovedstemmen. Spejlvendte partnere (f.eks. guitar til venstre, klaver til højre) holder stereobalancen jævn.","sec3Note":"<strong>Tjek monokompatibilitet:</strong> Klub-PA-er, Bluetooth-højttalere og mobiler lægger ofte venstre og højre sammen til <em>mono</em>. Hvis en ultrabred effekt pludselig lyder hul eller tynd i mono, udligner fasekomponenterne hinanden.","sec3BtnMono":"▶ 1. Smal monomix (alt i midten)","sec3BtnStereo":"▶ 2. Bred stereomix (Guitar V · Klaver H)","sec3BtnPanSweep":"▶ 3. Panoreringsbevægelse (Venstre → Midten → Højre)","sec4Tag":"4. Dybde forfra og bagud","sec4Chip":"Klang • Delay • Direkte lyd","sec4Title":"Den tredje dimension: helt nær foran vs. svævende bag","sec4Lead":"En levende mix har tre akser: <strong>højde</strong> (frekvenser), <strong>bredde</strong> (panorering) og <strong>dybde</strong> (foran ↔ bag). Hjernen vurderer afstand ud fra tre enkle signaler:","sec4Steps":["<strong>1. Tørt vs. vådt (rumklang):</strong> Jo mere direkte, tør lyd som kommer frem, desto nærmere opleves udøveren. Meget <em>rumklang</em> skubber straks lyden længere bag i rummet.","<strong>2. Klarhed (diskanttab):</strong> Luft dæmper høje frekvenser over afstand. En lys lyd føles nær; en forsigtig mørkere lyd (high-cut) føles længere væk.","<strong>3. Pre-delay &amp; delay i stedet for endeløs klang:</strong> En kort <em>pre-delay</em> (20–50 ms før klanghalen) holder vokalen fremme samtidig som den får rum. Rytmisk <em>delay</em> skaber ofte renere dybde end store klangtæpper."],"sec4BtnDry":"▶ Nær & direkte (tør, langt fremme)","sec4BtnWet":"▶ Fjern & blød (lavere, fyldig rumklang)","sec5Tag":"5. Dynamik, kompression & headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Styre niveauer uden at kvæle musikken","sec5Lead":"<strong>Dynamik</strong> er afstanden mellem svage og stærke partier. En <strong>kompressor</strong> fungerer som en lynhurtig automatisk fader som blødt tæmmer høje topper så svage detaljer forbliver hørbare:","sec5Facts":[{"title":"Threshold (tærskel)","text":"Det niveau, hvor kompressoren begynder at arbejde (f.eks. −18 dBFS). Svagere signaler passerer uændret."},{"title":"Ratio (forhold)","text":"Hvor kraftig topper over terskelen dæmpes: <code>2:1</code> er blødt, <code>4:1</code> tydelig, og <code>10:1+</code> opfører sig som en limiter."},{"title":"Attack","text":"Hvor hurtigt den griber ind: <em>hurtig</em> (1–5 ms) glatter ud skarpe transienter; <em>langsom</em> (20–40 ms) slipper det første anslag gennem."},{"title":"Release","text":"Hvor hurtigt niveauet vender tilbage til normalt – mest musikalsk når den trækker vejret i takt med sangens groove."}],"sec5Headroom":"<strong>Headroom &amp; digital klipning (<code>0 dBFS</code>):</strong> I digital lyd er <code>0 dBFS</code> en absolut grænse – alt over forvrænger skarpt (klipning). Lad det være omtrent <code>6 dB</code> headroom under mixning; først en ren <strong>limiter</strong> til slut løfter slutlydstyrken trygt.","sec6Tag":"6. Lytning & hørelse","sec6Chip":"Fletcher-Munson & pauser","sec6Title":"Hvorfor rolig lytning beskytter både ørerne og dine mix","sec6Steps":["<strong>Lydstyrkefælden (Fletcher-Munson-kurven):</strong> Ved højere lydstyrke opfatter menneskeøret automatisk mere bas og diskant. Derfor lurer »1 dB højere« os næsten altid til at tro at det lyder bedre – udlign altid lydstyrken i A/B-sammenligninger!","<strong>Tjek ved lav lydstyrke:</strong> Skru mixet ned til rolig samtaleniveau. Hvis vokal, lilletromme og hovedmelodi stadig træder klart frem, fungerer balancen.","<strong>Ørepleje &amp; friske ører:</strong> Efter 30–45 minutter med koncentreret lytning venner ørerne sig til skarp diskant eller tung bas. Kun 5 minutter med ægte stilhed nulstiller hørelsen – og beskytter den for livet."],"sec6JumpArticle":"Artikel: Kerne, bid & luft →","sec6JumpPhysics":"Til fysik & klang →","sec6JumpArranging":"Til arrangering →"};
const MELODY_REFERENCE_COPY_DA = {"sec1Tag":"1. Trin, spring & kontur","sec1Chip":"Hvorfor melodier fester sig","sec1Title":"Hvad der gør en melodi uforglemmelig","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. Motiv, variation & sekvens","sec2Chip":"3 toner bliver til en sang","sec2Title":"Gentagelse med en drej: hemmeligheden bag ørehængere","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. Frasering & spørgsmål–svar","sec3Chip":"Forsætning • Eftersætning • Åndedræt","sec3Title":"Musikalsk tegnsætning: hvorfor pauser er lige vigtige som toner","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. Akkordtoner vs. spændingstoner","sec4Chip":"Melodi møder harmoni","sec4Title":"Hvordan meloditoner gnider mod og løser sig op i akkorderne","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. Sangformer & dramatisk bue","sec5Chip":"Intro • Vers • Omkvæd • Bro","sec5Title":"Sådan er en sang bygget op","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"Intro","role":"Åbning & stemning","desc":"Sætter tempo, toneart og lydverden – præsenterer ofte hovedriffet eller akkordrunden før vokalen kommer ind."},{"name":"Vers","role":"Historie & opbygning","desc":"Fortæller historien og ligger almindeligvis i et roligere, lavere stemmeleje så der er plads til at stige senere."},{"name":"Pre-chorus (før-omkvæd)","role":"Spændingsstigning","desc":"Et kort 2–4 takters løft som strammer til harmoni og melodi for at bygge forventning mod omkvædet."},{"name":"Omkvæd","role":"Højdepunkt & hook","desc":"Det følelsesmæssige hjerte i sangen: den mest fængende melodien, ofte højere beliggenhed, tydelig rytme og fyldigere arrangement."},{"name":"Bro (bridge)","role":"Kontrast & vendepunkt","desc":"Skifter bevidst ud efter andet omkvæd (nye akkorder, ny kontur) så det sidste omkvæd rammer stærkt igen."},{"name":"Outro","role":"Afrunding & slut","desc":"Roer energien ned, gentager hooket eller lander på en mindeværdig slutakkord."}],"sec5FormLink":"Formlære","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. Hørelærekompas for melodier","sec6Chip":"Metode i fire trin","sec6Title":"Sådan husker og noterer du melodier trygt","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"Til solfège & skalatrin →","sec6JumpIntervals":"Til intervaller →","sec6JumpRhythm":"Til rytme & taktart →","sec6JumpArranging":"Til arrangering →"};
const COUNTERPOINT_REFERENCE_COPY_DA = {"sec1Tag":"1. Hvad er kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"Når to melodier fører en ligeværdig samtale","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. De 4 stemmebevægelser","sec2Chip":"Stemmeføringens ABC","sec2Title":"Hvordan to stemmer kan bevæge sig i forhold til hinanden","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. Konsonans & parallelkvinter","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"Hvorfor parallelkvinter og -oktaver undgås i kontrapunkt","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. De 5 arter hos Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Trin for trin mod frit kontrapunkt","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"1. art","role":"1 : 1 • Node mod node","desc":"Én konsonerende tone mod hver cantus-firmus-tone. Skærper følelsen for modbevægelse og rene intervalvalg."},{"name":"2. art","role":"2 : 1 • To mod én","desc":"To halvnoder per cantus-tone. Introducerer flydende rytme og bløde gennemgangsdissonanser på ubetonede slag."},{"name":"3. art","role":"4 : 1 • Fire mod én","desc":"Fire fjerdedelsnoder per cantus-tone. Bygger livlige melodibuer med gennemgangs- og vekseltoner."},{"name":"4. art","role":"Synkoper & forslag (suspensioner)","desc":"En konsonerende tone bindes over taktstregen, gnider kort som dissonans (f.eks. 7–6 eller 4–3) og smelter blødt ét trin ned."},{"name":"5. art","role":"Blomstrende kontrapunkt","desc":"Blander alle fire arterne frit til en udtryksfuld, smidig modstemme – ægte, levende musik!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. Imitation, kanon & fuge","sec5Chip":"Én idé, mange stemmer","sec5Title":"Når stemmer gentager og spejler hinanden","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. Kontrapunkt i dag & lyttekompas","sec6Chip":"Fra Bach til pop & film","sec6Title":"Hvor du hører kontrapunkt hver dag – og hvordan du følger det","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"Til melodi & sangform →","sec6JumpIntervals":"Til intervaller →","sec6JumpChords":"Til akkorder →","sec6JumpArranging":"Til arrangering →"};
const INTONATION_REFERENCE_COPY_DA = {"sec1Tag":"1. Hvad er intonation?","sec1Chip":"Cent & finstemning","sec1Title":"Hvordan passer din tone til de andre toner?","sec1Lead":"<strong>Intonation</strong> handler om, hvor præcist du rammer tonen i forhold til det, du hører omkring dig. Syng f.eks. den samme tone som en anden i koret. Små forskelle i tonehøjde måles i <strong>cent</strong>. En ligesvævende halvtone er 100 cent, og en oktav er 1.200 cent.","sec1LeftTitle":"For lav (− cent)","sec1LeftText":"Lyt først til referencetonen og derefter til den anden tone. Skal du lidt op for at ramme referencetonen igen? Så var den anden tone for lav.","sec1RightTitle":"For høj (+ cent)","sec1RightText":"Skal du lidt ned for at ramme referencetonen igen? Så var den anden tone for høj. Prøv at nynne begge toner efter hinanden.","sec1BtnFlat":"▶ For lav (−25 ct)","sec1BtnClean":"▶ Rent (0 ct)","sec1BtnSharp":"▶ For høj (+25 ct)","sec2Tag":"2. Lyt efter svævninger","sec2Chip":"Øret som stemmeapparat","sec2Title":"Hvorfor pulserer lyden?","sec2Lead":"Når to toner med næsten samme frekvens klinger samtidig, bliver lyden skiftevis kraftigere og svagere. Det kaldes <strong>svævning</strong>. Ved 440 og 442 Hz hører du to svævninger i sekundet. Det samme gælder ved 440 og 438 Hz. Hastigheden alene fortæller altså ikke, hvilken tone der er højest. Hæv den ene tone en smule. Bliver svævningerne langsommere, nærmer tonerne sig hinanden.","sec2Facts":[{"name":"±30–35 ct (tydelig)","desc":"Hurtig, urolig blafren – let at opdage og ideel at starte med."},{"name":"±15–20 ct (moderat)","desc":"Tydelig pulsering, som en blød tremolo over klangen."},{"name":"±5–10 ct (fin)","desc":"Lyt efter små, langsomme ændringer i lydstyrken. Ved samme afvigelse i cent går svævningerne langsommere i et dybt register end i et højt."},{"name":"0 ct (på plads)","desc":"Når begge toner har samme frekvens, forsvinder svævningerne."}],"sec2BtnFast":"▶ Hurtig blafren (+30 ct)","sec2BtnSlow":"▶ Langsom svævning (+10 ct)","sec2BtnLocked":"▶ På plads (0 ct)","sec3Tag":"3. Ren og ligesvævende stemning","sec3Chip":"Hvad betyder forholdet 5 : 4?","sec3Title":"Sammenlign den store terts i de to stemninger","sec3Lead":"I <strong>ligesvævende stemning</strong> er oktaven delt i tolv lige store halvtoner. Sådan stemmer man normalt et klaver. I <strong>ren stemning</strong> danner tonernes frekvenser enkle talforhold. Lyt til den store terts i en durakkord. Hvordan ændrer klangen sig, når tertsen sænkes en smule?","sec3Ratios":[{"name":"Oktav (2 : 1)","offset":"0 ct","desc":"Oktaven er 1.200 cent i begge systemer. Den øverste tone har dobbelt så høj frekvens som den nederste."},{"name":"Ren kvint (3 : 2)","offset":"+2 ct","desc":"Den rene kvint er knap 2 cent større end den ligesvævende kvint."},{"name":"Stor terts (5 : 4)","offset":"−14 ct","desc":"Hold grundtonen fast, og sænk den ligesvævende store terts med ca. 14 cent. Lyt efter, hvordan svævningerne mellem overtonerne aftager."},{"name":"Lille terts (6 : 5)","offset":"+16 ct","desc":"Hold grundtonen fast, og hæv den ligesvævende lille terts med ca. 16 cent. Sammenlign med den store terts, som du justerede i modsat retning."}],"sec3Note":"<strong>I intonationsøvelsen</strong> er udgangspunktet <em>ren stemning</em> i forhold til bordunen eller akkorden. Lyt til klangen, før du justerer din tone.","sec3BtnThirdEt":"▶ Ligesvævende stor terts (+14 ct)","sec3BtnThirdJust":"▶ Ren stor terts (5 : 4)","sec3BtnChordCompare":"▶ Durakkord: ligesvævende → ren","sec4Tag":"4. Kontekstafhængig intonation","sec4Chip":"Harmoni & melodi","sec4Title":"Hvilken rolle spiller tonen i musikken?","sec4Lead":"Du kan lytte i to retninger. Lyt <strong>lodret</strong> til de toner, der klinger samtidig, og <strong>vandret</strong> til de toner, der følger efter hinanden i melodien.","sec4Items":["<strong>Tertsen i en akkord:</strong> Hold grundtonen, og prøv at stemme tertsen rent. Tag udgangspunkt i den ligesvævende terts. Sænk den store terts ca. 14 cent i dur, og hæv den lille terts ca. 16 cent i mol.","<strong>Ledetonen i en melodi:</strong> Syng H og derefter C i c-dur. Mærk, hvordan ledetonen H leder videre op til grundtonen C.","<strong>Grundtone og kvint:</strong> Lyt først til grundtonen og kvinten sammen. Tilføj så tertsen, og lyt til hele treklangen.","<strong>Lydstyrke og tonehøjde:</strong> Syng en lang tone mod en bordun. Syng gradvist kraftigere og så svagere igen. Kan du holde tonehøjden stabil?"],"sec4BtnChordSharp":"▶ Durakkord: terts for høj (+18 ct over ren)","sec4BtnChordJust":"▶ Durakkord: rent stemt","sec4BtnMinorJust":"▶ Molakkord: rent stemt","sec5Tag":"5. Almindelige fælder i praksis","sec5Chip":"Stemme, strygere, blæsere","sec5Title":"Hvad skal du lytte efter, når du synger eller spiller?","sec5Lead":"Prøv at holde en tone, og læg mærke til, hvad der får tonehøjden til at ændre sig.","sec5Tips":[{"name":"Stemme &amp; kor","desc":"Lyt til slutningen af en nedadgående frase. Synker den sidste tone, mens du holder den? Syng frasen igen med en fast referencetone."},{"name":"Strygere (violin, cello …)","desc":"Sammenlign med en løs streng. Forestil dig den næste tone, før du skifter position, og lyt efter, om du rammer den."},{"name":"Blæsere (træblæsere &amp; messing)","desc":"Både ansatsen, luftstrømmen og temperaturen kan påvirke stemningen. Spil en langsom skala over en bordun, og lyt til hver tone i forhold til grundtonen."},{"name":"Guitar &amp; bånd","desc":"Trykker du for hårdt eller trækker strengen til siden, kan tonen blive for høj. Sæt fingeren lige bag båndet, og tryk kun så hårdt, at tonen klinger rent."}],"sec6Tag":"6. Sådan øver du intonation","sec6Chip":"Træningsstrategi","sec6Title":"Fire trin til sikrere intonation","sec6Lead":"Øv dig et par minutter ad gangen med en fast referencetone.","sec6Steps":["<strong>1. Lyt først.</strong> Lad bordunen eller akkorden klinge et øjeblik. Forestil dig den tone, du vil synge.","<strong>2. Nyn med.</strong> Nyn først referencetonen og derefter den tone, du skal ramme. Skal du op eller ned for at komme tilbage?","<strong>3. Brug hovedtelefoner ved moderat lydstyrke.</strong> Lyt efter små udsving i lydstyrken. De kan være svære at høre gennem mobilens højttaler.","<strong>4. Skift mellem at synge og lytte.</strong> Syng en langsom skala med <em>Bordun &amp; referencetone</em>. Prøv derefter <em>Intonationstræneren</em>. Begynd på niveau 1, og gå videre, når du er klar."],"sec6JumpIntervals":"Til intervaller →","sec6JumpVocals":"Til sang & stemme →","sec6JumpPhysics":"Til fysik & klang →","sec6JumpTemperament":"Artikel: Stemning & komma →"};
const TABLATURE_REFERENCE_COPY_DA = {"sec1Tag":"1. Seks linjer, seks strenge","sec1Chip":"Tynd streng øverst","sec1Title":"Et billede af gribebrættet","sec1Lead":"<strong>Tabulatur</strong>, eller <strong>tab</strong> for kort, viser hvor du skal sætte fingrene på guitaren. Hver linje står for én streng: den tynde, lyse <strong>e-strengen</strong> øverst, den tykke, dybe <strong>E-strengen</strong> nederst.","sec1Memory":"<strong>Se det for dig:</strong> Læg guitaren flat i fanget med strengene op mod taget. Sæt fra der du sidder, er den lyse e-streng nu længst væk – altså øverst, præcis som i tabulaturen.","sec1FigTitle":"C-durakkord: tone for tone, derefter sammen","sec1FigText":"Fra venstre: A-strengen på 3. bånd, D-strengen på 2. bånd, løs G-streng, {h}-strengen på 1. bånd, løs lys e-streng. Helt til højre klinger alle fem samtidig.","sec1BtnSeq":"Én efter én","sec1BtnAll":"Sammen","sec1Points":["Bogstaverne til venstre er strengenavnene. Mange tabulaturer udelader dem.","»TAB« i starten fortæller kun at dette er tabulatur, ikke et almindelig nodesystem."],"sec2Tag":"2. Læse tallene","sec2Chip":"Bånd, ikke fingre","sec2Title":"Hvert tal er et bånd","sec2Lead":"Tallet viser, hvilket <strong>bånd</strong> du skal spille på. Tæl fra sadlen ved guitarens hoved. Et nul betyder, at du skal spille på den løse streng.","sec2Points":["<strong>3</strong> betyder: tryk ned på 3. bånd. Det siger ikke hvilken finger du skal bruge.","<strong>0</strong> betyder løs streng: slå an strengen uden at trykke den ned.","<strong>x</strong> betyder dæmpet: du kun berører strengen, så den giver et klik.","<strong>Ved siden af hinanden</strong> betyder efter hinanden, fra venstre mod højre. <strong>Over hinanden</strong> betyder samtidig.","Hvis en linje ikke har noget tal, spiller du ikke den streng."],"sec2FigTitle":"Et kort riff at læse med på","sec2FigText":"Det begynder sådan: løs A-streng to gange, A-strengen på 3. bånd, løs D-streng. Til slut klinger to strenge samtidig. Markøren viser hvor du er.","sec2Btn":"Spil riffet","sec3Tag":"3. Tab, akkorddiagram eller noder?","sec3Chip":"Tre måder at skrive det på","sec3Title":"Den samme a-molakkord, tre gange","sec3Lead":"Her viser tabulaturen og noderne akkorden tone for tone. Akkorddiagrammet viser alt på én gang.","sec3Btn":"Lyt","sec3TabTitle":"Tab","sec3TabText":"<strong>Viser</strong> streng, bånd og rækkefølge. <strong>Mangler:</strong> tonenavnene og ofte rytmen.","sec3GripTitle":"Akkorddiagram","sec3GripLabel":"Akkorddiagram for a-mol, fra dybe E-streng: ikke spil, løs, 2. bånd, 2. bånd, 1. bånd, løs","sec3GripText":"<strong>Viser</strong> hele grebet. Strengene går lodret med den dybe E-streng til venstre, og x betyder ikke spil. <strong>Mangler:</strong> rækkefølge og rytme.","sec3NotesTitle":"Noder","sec3NotesText":"<strong>Viser</strong> tonehøjde og længde, for ethvert instrument. <strong>Mangler:</strong> hvilken streng tonen skal spilles på.","sec3Tool":"Gribebrættet kan også vise enhver akkord som tabulatur. Tryk kun på »Som tab« der.","sec4Tag":"4. Rytme i tabulatur","sec4Chip":"Nogle gange med, nogle gange ikke","sec4Title":"Samme tal, forskellig rytme","sec4Lead":"Tallene fortæller hvad du skal spille, men ikke hvor længe det varer. Du møder tre løsninger:","sec4Points":["<strong>Uden rytme:</strong> Mange tabulaturer på nettet ser sådan ud. Afstanden mellem tallene er i bedste fald et hint.","<strong>Nodehalse på tabulaturen:</strong> Streger og bjælker sidder lige på tallene eller under linjerne.","<strong>Noder over:</strong> Nodesystemet viser rytmen, tabulaturen viser hvor du skal spille."],"sec4LegendTitle":"Sådan skriver Lauscher det","sec4LegendText":"Fra venstre: <strong>fjerdedelsnode</strong> med hals, to <strong>ottendedelsnoder</strong> med bjælke, <strong>halvnode</strong> med ring og hals, <strong>helnode</strong> med ring uden hals. Der er ingen fast regel, og andre bøger skriver det anderledes.","sec4ATitle":"Rytme A","sec4AText":"To fjerdedelsnoder, to ottendedelsnoder, én fjerdedelsnode.","sec4ABtn":"Spil rytme A","sec4BTitle":"Rytme B","sec4BText":"Fire ottendedelsnoder, derefter en halvnode.","sec4BBtn":"Spil rytme B","sec4Tip":"<strong>Tip:</strong> Lyt først, spil bagefter. Når klangen først sidder i øret, behøver tabulaturen kun at vise hvor du finder den.","sec4Article":"Artikel: Passer tabulaturen? →","sec5Tag":"5. Spillesymboler","sec5Chip":"På tryk og på net","sec5Title":"Hvordan en tone spilles","sec5Lead":"Symboler ved tallene viser spilleteknikken. Billedet viser det trykte tegn, og ved siden af navnet ser du hvordan onlinetabulaturer skriver det.","sec5Hammer":"Slå kun an den første tone. For den anden hamrer du en finger ned på strengen.","sec5Pull":"Slå kun an den første tone. Træk så fingeren af, så klinger den lavere tone.","sec5Slide":"Fingeren glider langs strengen til næste tal, opad eller nedad.","sec5Bend":"Skub strengen sidelæns til tonehøjden stiger. ½ betyder én halvtone højere.","sec5Vibrato":"Gribefingeren bevæger strengen let, så tonen vibrerer.","sec5Palm":"Kanten af anslagshånden hviler let på strengene ved stolen. Lyden bliver kort og dæmpet.","sec5MuteName":"Dæmpet tone","sec5Mute":"Gribehånden berører kun strengen. Du hører et klik, ikke en klar tone.","sec5Note":"Onlinetabulaturer er ikke altid konsekvente. Ofte står der en tegnforklaring helt i starten eller slutningen.","sec6Tag":"6. Stemning og capo","sec6Chip":"Almindeligvis øverst","sec6Title":"Stem først, spil bagefter","sec6Lead":"Hvis ingenting er angivet, bruger tabulaturen <strong>standardstemning</strong>, fra dyb til lys: E A D G {h} e. Anden stemning eller capo står almindeligvis øverst i tabulaturen.","sec6FigTitle":"Drop D","sec6FigText":"Den dybe E-streng stemmes én heltone ned til D. Da kan du spille kraftfulde akkorder på de tre dybeste strenge med én finger.","sec6Points":["<strong>Med capo</strong> tæller tallene fra capoen: 0 er strengen fra capoen, 2 er andet bånd efter den.","Med capo på 2. bånd klinger alt to halvtoner højere. Tallene forbliver de samme."],"sec7Tag":"7. Bas og andre instrumenter","sec7Chip":"Linjer = strenge","sec7Title":"Fire strenge, fire linjer","sec7Lead":"Mange klimpreinstrumenter bruger tabulatur, almindeligvis med én linje per streng. En <strong>bas</strong>-tab har fire: den lyse G-streng øverst, den dybe E-streng nederst.","sec7FigTitle":"Baslinje i c-dur","sec7FigText":"På mobilen gør hovedtelefoner de dybe toner lettere at høre.","sec7Btn":"Spil baslinjen","sec7Points":["<strong>Ukulele:</strong> også fire linjer, nedenfra G C E A. G-strengen er almindeligvis stemt lyst, så den nederste linje er ikke den dybeste streng.","<strong>Én oktav lavere:</strong> Guitar og bas klinger én oktav lavere end noderne deres skrives. For tabulatur spiller det ingen rolle, fordi den viser hvor du skal spille."],"linkTitle":"Tabulatur for guitar og bas","linkText":"Ved siden af noder findes tabulatur: linjer står for strenge, tal for bånd.","linkBtn":"Teori: Tabulatur →"};
const SOLFEGE_STEPS_DA = [{"syllable":"Do","degree":"1. trin (grundtone)","semitones":0,"resolvePath":[0],"resolveDesc":"Bliv på grundtonen og gentag Do","color":"sage","character":"Rolig og stabil","desc":"Syng Do med, og hold tonen, når lyden stopper. Prøv at huske den, mens du lytter til de andre trin. Do er den tone, som melodien kan finde hjem til."},{"syllable":"Re","degree":"2. trin","semitones":2,"resolvePath":[2,0],"resolveDesc":"Gå et trin ned til grundtonen. Re → Do","color":"peach","character":"Åben og spørgende","desc":"Re ligger en heltone over Do. Syng Re, hold en lille pause, og syng så Do. Kan du høre, hvordan den åbne slutning på Re falder til ro på Do?"},{"syllable":"Mi","degree":"3. trin (stor terts)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Gå to trin ned. Mi → Re → Do","color":"sage","character":"Lys, varm og stabil","desc":"Fra Do til Mi er der en stor terts. Syng med på vej ned fra Mi, og læg mærke til, at de to trin er lige store. Både Mi → Re og Re → Do er heltonetrin."},{"syllable":"Fa","degree":"4. trin","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Gå ned via tertsen. Fa → Mi → Re → Do","color":"peach","character":"Spændt med en tendens til at falde","desc":"Lyt især til det første trin. Fra Fa til Mi er der kun en halvtone. Syng resten af vejen ned til Do, og mærk, at de næste to trin er større."},{"syllable":"Sol","degree":"5. trin (ren kvint)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Gå op til det høje Do. Sol → La → Ti → Do","color":"sage","character":"Åben og fast","desc":"Sol ligger en ren kvint over Do. Syng langsomt fra Sol op til det høje Do. Hvor er det mindste trin? Det kommer til sidst, mellem Ti og Do."},{"syllable":"La","degree":"6. trin (stor sekst)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Gå op via ledetonen. La → Ti → Do","color":"lilac","character":"Blød og længselsfuld","desc":"La er grundtonen i den parallelle moltoneart. Her er vi stadig i dur. Lyt til heltonetrinnet fra La til Ti og derefter halvtonetrinnet fra Ti til Do."},{"syllable":"Ti","degree":"7. trin (ledetone)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Gå en halvtone op. Ti → Do","color":"peach","character":"Spændt med en tydelig retning opad","desc":"Ti ligger en halvtone under det høje Do. Hold Ti et øjeblik, og forestil dig Do, før du synger det. Kan du mærke, hvorfor Ti kaldes ledetonen?"}];
const SOLFEGE_STEPS_MINOR_DA = [{"syllable":"Do","degree":"1. trin (grundtone)","semitones":0,"resolvePath":[0],"resolveDesc":"Bliv på grundtonen og gentag Do","color":"sage","character":"Rolig med en mørkere klang","desc":"Også i mol kalder vi grundtonen Do. Syng Do – Me – Sol og derefter Do – Mi – Sol med samme grundtone. Lyt til, hvordan tertsen ændrer klangen."},{"syllable":"Re","degree":"2. trin","semitones":2,"resolvePath":[2,0],"resolveDesc":"Gå et trin ned til grundtonen. Re → Do","color":"peach","character":"Søgende, som et lille suk","desc":"Re ligger en heltone over Do, ligesom i dur. Prøv også at synge Re op til Me. I den retning er der kun en halvtone til næste trin."},{"syllable":"Me","degree":"♭3. trin (lille terts)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Gå to trin ned. Me → Re → Do","color":"lilac","character":"Mørk og varm","desc":"Fra Do til Me er der en lille terts. Me ligger en halvtone lavere end Mi i dur. Lyt til det lille trin fra Me ned til Re og det større trin fra Re ned til Do."},{"syllable":"Fa","degree":"4. trin","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Gå ned via tertsen. Fa → Me → Re → Do","color":"peach","character":"Tung og vemodig","desc":"I mol er der en heltone fra Fa ned til Me. Syng videre ned til Do. Kan du høre, at halvtonetrinnet nu ligger mellem Me og Re?"},{"syllable":"Sol","degree":"5. trin (ren kvint)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Gå op til det høje Do. Sol → Le → Te → Do","color":"sage","character":"Åben og fast","desc":"Kvinten fra Do til Sol er den samme i dur og mol. Lyt til de tre trin fra Sol op til det høje Do. I ren mol kommer halvtonetrinnet først, fra Sol til Le."},{"syllable":"Le","degree":"♭6. trin (lille sekst)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Gå to trin op. Le → Te → Do","color":"lilac","character":"Længselsfuld og spændt","desc":"Le ligger kun en halvtone over Sol. Prøv først at synge Le ned til Sol. Følg så eksemplet opad fra Le via Te til Do. Her synger du to hele toner i træk."},{"syllable":"Te","degree":"♭7. trin (lille septim)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Gå en heltone op. Te → Do","color":"peach","character":"Blød og åben","desc":"I ren mol ligger Te en heltone under det høje Do. Syng Te → Do og derefter Ti → Do. I harmonisk mol hæves Te til Ti, så du får en ledetone en halvtone under Do."}];
const KNOWLEDGE_ARTICLES_DA = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor træne gehøret?","subtitle":"Hvad trænede ører giver dig, hvem det passer for, og hvordan du kommer i gang","tag":"Grundlag og motivation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hvorfor hørelære?</span>
        <h2>Fra at høre en melodi til selv at spille den</h2>
        <p class="article-lead">
          Du kan nynne en melodi, men må lede efter tonerne på dit instrument. Kender du det? Med <strong>hørelære</strong> øver du dig i at genkende det, du hører. Du kan f.eks. lytte efter, hvor melodien tager et spring, og hvor rytmen gentager sig.
        </p>

        <h3>Hvad giver hørelære dig helt konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Spil melodier og sange efter gehør.</strong> Lyt efter et spring, du kender (<em>»Det er en ren kvint op!«</em>), eller en velkendt akkordfølge (<em>»Det er I–V–vi–IV!«</em>).</li>
          <li><strong>Improvisér og skriv musik.</strong> Når du kan høre, hvordan en ledetone søger mod grundtonen, kan du selv vælge, hvornår du vil lade den falde til ro. Prøv det i en melodi på dit instrument eller i dit musikprogram.</li>
          <li><strong>Syng rent og spil sammen.</strong> Lyt efter, hvordan din tone passer til de andre stemmer. Hold samtidig øje med, om du følger gruppens puls.</li>
          <li><strong>Hør musikken for dig, når du læser noder.</strong> Se på de første takter, og prøv at nynne melodien, før du spiller den. Brug også akkordsymbolerne til at forestille dig, hvor harmonien bevæger sig hen.</li>
        </ul>

        <h3>Hvem passer denne træning for?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Begyndere og nysgerrige (fra ca. 8 år)</h5>
            <p>Du behøver hverken årevis med spilletimer eller at kunne læse noder flydende. Du lærer legende let ved at lytte og sammenligne – og bygger ægte musikalsk forståelse fra første dag.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister og sangere</h5>
            <p>Spiller du guitar, klaver eller et blæseinstrument, eller synger du i kor? Når du genkender akkorderne på gehøret, kan du lettere følge med i musikken uden at kigge på noderne hele tiden.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Sangskrivere, beatmakere og producenter</h5>
            <p>I DAW-en hjælper et trent øre dig med at genkende kadencer, baslinjer, grooves og frekvensroller for stortromme, lilletromme og percussion.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Viderekomne og eksamensforberedelse</h5>
            <p>Med akkordtrin helt op til tritonussubstitution, alle kromatiske intervaller, skæve taktarter, præcise EQ-bånd med rosa støj og toneartskifter i solfège får du også krævende udfordringer.</p>
          </div>
        </div>

        <h3>Den største myten: Behøver man »absolut gehør«?</h3>
        <p>
          <strong>Nej!</strong> Absolut gehør (at navngiv en enkelt tone helt uden reference) er det meget få som har – og i musikalsk hverdag behøver man det knapt. Næsten all musik lever af <strong>relativt (funktionelt) gehør</strong>: Hvordan opfører toner og akkorder sig <em>i forhold til hinanden</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Umiddelbart bevis: Dit øre genkender sammenhænge automatisk</h4>
          <p>Enten det er i c-dur eller f-dur: Så snart du hører en musikalsk sammenhæng, kender øret spændingen i dominanten (<strong>V</strong>) og lettelsen ved at komme hjem til tonika (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Hør helslutning (I – IV – V7 – I)</button>
        </div>

        <h3>Sådan bliver du mærkbart bedre (10-minuttersreglen)</h3>
        <ul class="article-steps-list">
          <li><strong>Hellere ofte og kort end sjældent og længe:</strong> 5 til 10 fokuserede minutter fire dage i ugen slår altid én to timers maratonøvelse på søndag.</li>
          <li><strong>Vær aktivt med:</strong> Nyn tonen du leder efter stille for dig selv, tramp pulsen med foden, og sammenlign <strong>Dit valg</strong> med <strong>Facit</strong> efter en fejl.</li>
          <li><strong>Vær nysgerrig, når du rammer forkert.</strong> Lyt først til dit svar og så til den rigtige tone. Hvor er det, klangen ændrer sig?</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Hvordan taler man om musik?","subtitle":"Del følelser, billeder og indtryk på en enkel måde – helt uden fagsprog","tag":"Lytning og samtale","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Oplevelse og sprog</span>
        <h2>Sæt ord på musik uden noder og fagudtryk</h2>
        <p class="article-lead">
          En sang kan røre dig, gøre dig urolig eller få dig til at se noget for dig. Alligevel er det svært at svare, når nogen spørger <em>»Hvad syntes du om den?«</em> Måske får du kun sagt <em>»Den var fin«</em> eller <em>»Den var ikke lige mig«</em>. Hvordan kan du fortælle mere om det, du hørte?
        </p>

        <p>
          Mange tier om musik fordi de tror man må kunne noder, fagudtryk eller navn på instrumenter for at kunne deltage i samtalen. Det stemmer ikke. I hverdagen – når man lytter sammen, efter en koncert, i undervisning eller på øvning – handler det sjældent om det tekniske <strong>hvorfor</strong>. Det afgørende er <strong>hvad</strong>: Hvad kender du? Hvad lægger du mærke til? Hvordan forandrer klangen sig for dig gennem stykket?
        </p>

        <div class="k-song-ref">
          <strong>Vigtig point:</strong> Selv proffer, filmkomponister, orkestre og kordirigenter snakker i arbejdsdagen først og fremmest gennem <em>følelser, billeder og kropslige oplevelser</em>. En sætning som <em>»I starten føles det som tæt tåge, og midtvejs åbner himlen sig pludselig«</em> siger ofte meget mere musikalsk end tørre fagudtryk.
        </div>

        <h3>1. Den vigtigste grundregel: Fra dom til oplevelse</h3>
        <p>
          En dom som <em>»Det er kedelig«</em>, <em>»Det er rart«</em> eller <em>»Det er rigtig godt«</em> lukker samtalen fordi ingen ved hvad der faktisk skete i dit øre. En <strong>oplevelse</strong> derimod inviterer andre til at lytte med. Denne enkle øvelse i tre trin hjælper dig:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hvor i stykket?</strong> Forankre indtrykket i tid: <em>»Helt i starten«</em>, <em>»Idet det vokser i styrke«</em>, <em>»Lige før slutningen«</em> eller <em>»Ved det pludselige brud«</em>.</li>
          <li><strong>Hvad sker der for mig?</strong> Hold dig bevidst til jeg-perspektivet: <em>»På mig virker det…«</em>, <em>»Der kender jeg…«</em>, <em>»For mine ører bliver det da…«</em>.</li>
          <li><strong>Hvad minder følelsen om?</strong> Brug helt almindelige ord fra rum, temperatur, bevægelse eller stemning: <em>»trangt«</em>, <em>»varmt«</em>, <em>»jagende«</em>, <em>»som at trække vejret ud«</em>.</li>
        </ul>

        <h3>2. Seks enkle lytteområder for hverdagen</h3>
        <p>
          Du behøver ikke et stort specialvokabular. Næsten alt musik vækker i os kan beskrives gennem seks hverdagslige sanseområder som alle forstår med det samme:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Stemning og følelsestone</h5>
            <p>Gå ét trin videre fra »trist« og »glad«: Høres det mere <em>trøstende, vemodig, længselsfuld, stolt, legende, rastløst, sårbart, højtidelig, ironisk, trygt, forsonende</em> eller <em>bittersød</em> ud? Ekstra rammende bliver det når du beskriver blandinger: <em>»Let på overfladen, men med en alvorlig undertone.«</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Rum, nærhed og tæthed</h5>
            <p>Hvor fuldt og nært føles øjeblikket? Nyttige kontraster er <em>trangt, tæt, kompakt, overfyldt, tungt</em> mod <em>vidt, luftig, gennemsigtig, overskuelig, skørt</em> – og <em>helt nært (som om nogle hvisker i øret)</em> mod <em>langt borte / som i en stor sal</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Farve, varme og overflade</h5>
            <p>Tænk dig at du kunne tag på eller se klangen: Er den <em>varm, gylden, fløjlsblød, mat, jordnær, røgfyldt, blød</em> – eller mere <em>kølig, sølvagtig, glasklar, lys, skarp, kantede, kornet, ru, metallisk</em>? Tyngde hjælper også: <em>tung som bly</em> mod <em>fjerlet</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Bevægelse og kropslig driv</h5>
            <p>Hvad gør din krop (eller hvad får den lyst til at gøre)? Ord fulde af liv: <em>fremoverdrivende, spændstig, slæbende, marcherende, snublende, svajende, kredsende, forpustet, tilbagelænet, nølende</em>. Spørg dig selv: <em>Trækker musikken mig med – eller holder den mig igen?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Spænding, åndedræt og forløb</h5>
            <p>Lyt til, hvordan spændingen ændrer sig undervejs. Måske hører du <em>en tøvende begyndelse, et vendepunkt, et pludseligt stop eller en rolig afslutning</em>. Prøv at beskrive det med dine egne ord. Du kan f.eks. sige <em>»Her holder jeg vejret«</em> eller <em>»Her kan jeg endelig slappe af«</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Sammenspil mellem stemmerne</h5>
            <p>Også uden at nævne instrumenter kan du skildre samspillet: <em>»Én stemme træder frem og fortæller, mens resten lægger et blødt tæppe under«</em>, <em>»som en lek med spørgsmål og svar«</em>, <em>»alle trækker i samme retning«</em> eller <em>»pludselig snakker alle i munden på hinanden«</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttetjek: Mærk den samme klangforskel helt uden fagord</h4>
          <p>Ikke tænk på »rigtige toner« i disse tre korte par – læg kun mærke til hvilket <strong>hverdagsord</strong> som spontant dukker op i kroppen:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Trangt og tæt</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Vidt og luftig</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Varmt og blødt</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Lyst og spidst</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Drivende fremover</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Svævende og rolig</button>
          </div>
        </div>

        <h3>3. Hvad hjælper samtalen, og hvad bremser den?</h3>
        <p>
          Enkelte velmente udtryk gør desværre samtalen trang med det samme eller skaber misforståelser – særlig når folk med forskellig baggrund snakker sammen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidt hjælpsomt og uklart</h5>
            <p><strong>Tomme mærkelapper:</strong> »Bra / dårlig / billig / professionelt / umusikalsk.« De fælder kun en dom, og lader den anden lure på hvad der egentlig rørte eller forstyret dig.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Tydelig og inviterende</h5>
            <p><strong>Beskriv virkningen:</strong> »Den rolige start trækker mig lige ind – i midtpartiet bliver stemningen derimod lidt for jagende og skarp for mig.«</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Gætte fagord</h5>
            <p>Ord som »falskt«, »atonalt«, »overstyrt«, »for meget dynamik« eller »surt« når man egentlig mener »det gnider«, »det bliver for spidst« eller »jeg savner varme« – fagfolk lægger ofte noget helt andet i de tekniske begreber.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ærlig billedesprog</h5>
            <p>Vær heller direkte: »Jeg kan ikke fagordet, men præcis der føles det som om to kanter gnider mod hinanden før det bløder op igen.«</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Persondommer og båser</h5>
            <p>»Han har ingen indlevelse« eller »Typisk elevatormusik / ren kommercialisme.« At sætte mærkelapper på folk eller genrer gør samtalen defensiv med det samme.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Peg på øjeblik og kontrast</h5>
            <p>»For mig flyder hele dette parti så jævnt af sted at jeg savner en lille krog eller kant at holde mig fast i.«</p>
          </div>
        </div>

        <h3>4. Oversætteren: Fra »ligesom…« til klare sætninger</h3>
        <p>
          Prøv at beskrive det sted i musikken, hvor du fik en bestemt fornemmelse. Her er seks eksempler på, hvordan du kan gøre.
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Høres ligesom rart / surt ud.«</strong>
              <span>Bedre: »På det sted er det noget som gnider lidt for mig – urolig, næsten som at miste balancen et øjeblik.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Virkelig kedeligt.«</strong>
              <span>Bedre: »Det bliver meget længe i samme stemning; jeg går og venter på et lille brud eller skifte.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Kun helt sygt fint!«</strong>
              <span>Bedre: »I overgangen åbner lyden sig. Det føles, som om jeg pludselig kan trække vejret helt ned i maven.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Det går ligesom for fort.«</strong>
              <span>Bedre: »For mig hober ting sig lidt op der – det føles stresset selv om tempoet egentlig er det samme.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »For højt / trættende!«</strong>
              <span>Bedre: »I det stærke parti pakker alt sig meget tæt sammen og bliver hårdt og stikkende i ørerne mine.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Kun trist musik.«</strong>
              <span>Bedre: »Det virker ikke fortvivlet, men heller stille, tilbageskuende og lidt trøstende, som en sen aften.«</span>
            </div>
          </div>
        </div>

        <h3>5. Tip til forskellige situationer</h3>
        <ul class="article-steps-list">
          <li><strong>Efter en koncert eller når du lytter med venner:</strong> Skift <em>»Kunne du lide det?«</em> med spørgsmål som <em>»Hvilket øjeblik husker du bedst?«</em>, <em>»Hvilken tid på døgnet eller filmscene passer til dette?«</em> eller <em>»Hvor fanget musikken dig – og hvor mistet du tråden?«</em></li>
          <li><strong>I kor, band eller spilletimer:</strong> Spejl det som allerede fungerer før du ønsker dig en ændring (<em>»Versene lyder allerede nydelig vart og tilbagetrukket – i sidste del ønsker jeg mig endnu mere glød og løft«</em>). Og når du selv lærer eller synger: Våg at sige <em>»Der føles det trangt/tungt/jagende for mig«</em> – præcis sådanne ærlige indtryk kan lærere omsætte direkte til god hjælp!</li>
          <li><strong>Når to mennesker hører helt forskellige ting:</strong> Det som lyder <em>trøstende</em> for dig, kan opleves som <em>vemodig</em> eller kølig for en anden. I musik findes det ikke noget rigtigt eller galt ved følelser – egne minder, kultur og dagsform lytter altid med. Det er lige forskellene som gør samtalen spændende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Huskeseddel til næste musiksamtale (4 enkle spørgsmål)</h4>
          <p>Når ordene stopper op, plukker du kun ud <strong>ét</strong> af disse fire spørgsmål:</p>
          <ul class="article-steps-list">
            <li><strong>Farve og følelse:</strong> Er det mest varmt, blødt og mørkt – eller lyst, kølig og spidst?</li>
            <li><strong>Rum:</strong> Virker det trangt og nært – eller vidt, åbent og luftig?</li>
            <li><strong>Bevægelse:</strong> Driver det fremover, vugger det, hakker det – eller står det stille?</li>
            <li><strong>Forløb:</strong> Hvilket øjeblik ændrer pludselig følelsen i stykket?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Formlære","subtitle":"Hør hvordan dele sættes sammen i todelt og tredelt sangform, rondo, variationer og sonateform","tag":"Musikalsk form","extraCopy":{"sentence":["Sætningen tager fart","Med de samme tre toner kan også en sætning begynde. Her menes en melodiform, ikke en sats i en sonate. Ideen gentages med det samme, ofte på en anden tonehøjde. Derefter bliver byggesten kortere og driver mod slutningen. Perioden spørg og svarer, mens sætningen styrer lige mod et mål.","▶ Hør sætningen"],"strophic":["Strofisk sang","Hvert vers har ny tekst, men musikken forbliver den samme. Dermed kan du synge med allerede efter første vers. Mange folkesange fungerer sådan, og Schubert tonesatte også »Heidenröslein« som en strofisk sang."],"through":["Gennemkomponeret","Her får hvert afsnit sin egen musik. Sådan kan en sang følge sin historie trin for trin, som i Schuberts »Erlkönig«. Der holder det bankende klaver alt sammen. Lyt ved overgangene: Dukker noget kendt op igen noget sted?"],"bar":["Barform AAB","To lige store dele, kaldt stoller, leder frem til en ny tredje del, afsangen. Allerede middelalderens minnesangere byggede deres strofer sådan, og senere mange koraler, for eksempel »Wached auf, ruft uns die Stimme«. I modsætning til AABA slutter stykket med B her."],"blues":["Tolvtakters blues","Mange bluesvers følger også AAB, her som tre linjer på fire takter hver. Den første linje gentages, og den tredje svarer. Under veksler akkorderne mellem første, fjerde og femte trin: I, IV og V. Lyt til starten af hver linje. Den anden begynder på IV, den tredje på V."],"aaba":["Sangform AABA","Mange jazzstandarder følger denne plan, også »Yesterday« af The Beatles. Tema A kommer to gange lige efter hinanden til det sidder i øret. Så bringer B, broen, noget nyt og lader slutningen stå åben. Nyn videre før A vender tilbage. Ofte varer hver del otte takter, her kun to."],"verseChorus":"Pop- og rocksange veksler som regel mellem vers og omkvæd. Verset har ny tekst hver gang, mens omkvædet vender tilbage med de samme ordene. Læs her hvordan intro, pre-chorus og bridge hører sammen:","sonataKey":"Her hører du en hel sats i miniature. 1 står for hovedtemaet, 2 for sidetemaet og pilen for overgangen. 1′ er hovedtemaet i forandret skikkelse.","sonataCompare":"Den lange tone i hovedtemaet er C, grundtonen. Afspil ekspositionen og reprisen lige efter hinanden, og nyn den i slutningen af hver del. I ekspositionen slutter sidetemaet på en anden tone, G. I reprisen møder du din C igen, én oktav dybere."},"render":() => renderMusicalFormArticle({
      heading: "Når kommer begyndelsen tilbage?",
      lead: "Musikalsk form er måden delene i et stykke hænger sammen på. Nyn begyndelsen og lyt derefter efter gentagelse, variation og kontrast. Hvad kommer tilbage præcis sådan du husker det? Hvad ændrer sig? Hvad lyder helt nyt?",
      periodTitle: "Fra motiv til periode",
      period: "Et motiv er en kort, genkendelig idé. Flere motiver kan danne en frase du kan synge i ét åndedrag. Lyt til de samme tre toner i starten af hver halvdel i denne periode. Forsætningen lader et spørgsmål stå åbent. Eftersætningen svarer med en stærkere kadence.",
      periodPlay: "▶ Lyt til spørgsmål og svar",
      letters: "For større dele bruger vi bogstaver. Første del er A. Kommer den uændret tilbage, skriver du A igen. En ændret tilbagekomst er A′ og en ny del er B. Hver del i disse miniaturer varer i to takter.",
      binary: ["Todelt form", "A stiger i to spring og vender tilbage til starttonen. B begynder højt og synker i tre længere toner. Her slutter musikken med B."],
      ternary: ["Tredelt form", "Begyndelsen er den samme. Nyn de første toner af A i slutningen af B. Denne gang vender hele åbningsdelen tilbage og rammer ind midtdelen."],
      rondo: ["Rondo", "A kommer stadig tilbage som omkvæd. Forskellige episoder veksler med den. Genkender du C på de tre hurtige gentagelser af en dyb tone?"],
      variations: ["Tema med variationer", "Temaet A forbliver hørbart i hver variation. I A′ ændres kun rytmen. I A″ fylder ekstra toner ud springene. Læg mærke til første og sidste tone."],
      sonataTitle: "Sonatesatsform",
      sonata: "En sonate kan bestå af flere satser. Sonatesatsformen beskriver opbygningen af én enkelt sats. Lyt til hvilken toneart et kendt tema vender tilbage i.",
      stages: [
        ["Eksposition", "Hovedtemaet begynder for eksempel i c-dur. En overgang leder til sidetemaet, her i g-dur."],
        ["Gennemføring", "Et kort motiv vandrer gennem forskellige tonearter. Nogle gange kender du det igen kun på rytmen."],
        ["Reprise", "Hovedtemaet vender tilbage. Nu står også sidetemaet i hovedtonearten c-dur. En coda kan afrunde satsen."]
      ],
      tipTitle: "Tegn kart over et stykke på gehør",
      tip: "Skriv en række bogstaver for en yndlingssang. Marker grensene ved pauser eller tydelige kadencer på første lytning. Lyt én gang til for at tjekke om hver grænse bringer ny musik. Hvis teksten ændrer sig i næste vers mens melodien er ens, beholder du samme bogstav.",
      more: "Melodi & sangform"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Musikhistorie og epoker","subtitle":"Syv stop fra middelalderen til i dag med lytteeksempler og værktip","tag":"Lytning og læring","render":() => renderMusicHistoryArticle({
      heading: "Hvor mange stemmer hører du?",
      lead: "Afspil de to første eksempler lige efter hinanden. Melodien forbliver den samme. Hvad ændrer sig når en andre stemme kommer ind?",
      examples: "Årstallene giver en grov fingerpeg for vestlig kunstmusik. Stiler overlapper hinanden. Knapperne spiller korte eksempler skrevet specielt for denne artikel. Værkerne som nævnes er forslag til videre lytning.",
      since: "Siden 1945",
      listen: "Lyt for eksempel til",
      medieval: ["Middelalderen", "Hildegard von Bingen skrev sange til gudstjenesten i sit kloster. Selv når mange synger den samme melodi sammen, hører du én enkelt melodilinje. Det kaldes monofoni. I middelalderen voksede også musik med flere selvstændige stemmer frem.", "Én melodi"],
      renaissance: ["Renessansen", "Trykte noder hjalp musikstykker med at spred sig vidt og bredt. I motettene til Josquin des Prez tager stemmerne op musikalske ideer fra hinanden. Lyt til hvordan den dybere stemme efterligner starten til den lysere. Det kaldes imitation.", "To stemmer"],
      baroque: ["Barokken", "I Venedig åbnede de første offentlige operahuse. I barokmusikken kan du ofte høre en baslinje med akkorder på f.eks. cembalo eller lut. Det kaldes basso continuo. Lyt til det korte motiv over bassen. Det gentages et trin længere nede hver gang. Det kaldes en sekvens.", "Sekvens"],
      classical: ["Wienerklassicismen", "Haydn, Mozart og Beethoven prægede koncertlivet i Wien. Lyt til de brudte akkorder i akkompagnementet. Melodien begynder på samme måde to gange. Hvilken slutning lyder som et spørgsmål, og hvilken lyder som et svar?", "Spørgsmål og svar"],
      romantic: ["Romantikken", "I saloner og koncertsaler fik pianister melodierne til at synge. Clara Schuman og Frédéric Chopin optrådte begge som pianister. Følg overstemmen mens den synker i halvtoner før den stiger igen til slut.", "Kromatisk linje"],
      modern: ["Tidlig modernisme", "Komponister i Paris eksperimenterede med klangfarve og rytme. Stravinskijs ballet Forårsofferet er fuld af uventede accenter. Tæl otte jævne slag her. Accenterne deler dem i to grupper på tre og én gruppe på to.", "Accenter 3 + 3 + 2"],
      contemporary: ["Efterkrigstiden til i dag", "Elektronisk musik, minimalisme og mange andre retninger lever side om side. Steve Reich arbejder med gentagne mønstre. Caroline Shaw kombinerer sang, tale og hvisking i Partita for 8 Voices. I dette eksempel får mønsteret én ny tone for hver gentagelse.", "Voksende mønster"],
      tipTitle: "Ét spor er sjældent nok",
      tip: "Sammenlign barokeksemplet med det minimalistiske eksempel. Begge bruger gentagelse. Flytter motivet sig til en anden tonehøjde, eller bliver det længere? Beskriv det du hører før du prøver at placere musikken i en epoke.",
      world: "Verdens musiksystemer"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musikalske genrer og former","subtitle":"Fra sonate til rekviem. Hvem spiller musikken, og til hvilken anledning?","tag":"Lytning og læring","render":() => renderMusicalGenresArticle({
      heading: "Hvad kan instrumenterne fortelle dig?",
      lead: "Du hører en violin og et klaver. Er det nok til at afgøre, om stykket er en sonate? Instrumenterne giver dig et første fingerpeg. Lyt også til formen og en eventuel tekst, og overvej, hvilken anledning musikken er skrevet til.",
      exampleTitle: "Ét værk, tre spørgsmål",
      example: "Hvad er Beethovens femte? En symfoni – det er genren. Hvordan er første sats bygget op? Den følger sonatesatsformen. Hvilken epoke tilhører den? Wienerklassicismen.",
      demos: "Knapperne spiller korte eksempler skrevet for denne artikel. Anbefalingerne er hele værk du kan udforske på egen hånd.",
      listen: "Lyt gerne til",
      instruments: "Hvem spiller melodien?",
      sonata: ["Sonate", "En sonate har ofte flere satser. Den kan være skrevet for ét instrument alene eller for to instrumenter. Her svarer klaveret violinen, og de afslutter sammen.", "Violin og klaver"],
      quartet: ["Strygekvartet", "Navnet beskriver både gruppen og et værk skrevet for den. To violiner, en bratsch og en cello spiller hver sin selvstændige stemme. Tæl indsatserne fra det dybeste til det lyseste instrument.", "Fire indsatser"],
      symphony: ["Symfoni", "En symfoni er et orkesterværk, som regel i flere satser. Enkelte instrumenter kan tre frem et øjeblik. Hør hvordan messingblæserne overtager melodien fra strygerne.", "Orkester"],
      concerto: ["Solokoncert", "Et soloinstrument er orkesterets samtalepartner. Begyndelsen er den samme som i symfonieksemplet. Denne gang svarer et klaver med et hurtigt løb før hele orkesteret vender tilbage. Tutti betyder alle sammen.", "Solo og tutti"],
      movement: "Hvordan bevæger musikken sig?",
      march: ["March", "Et jævnt trin driver en march fremover, ofte i 2/4- eller 4/4-takt. Tæl én, to gennem eksemplet. Den dybe bastone falder på én.", "Todelt taktart"],
      waltz: ["Vals", "En vals er en dans i tredelt taktart. Melodien bruger her de samme toner som marchen. Hvor mange lette akkorder følger nu efter hver bastone?", "Tredelt taktart"],
      suite: ["Suite", "En suite samler flere fritstående stykker. En baroksuite indeholder ofte danser som allemande, courante, sarabande og gigue. En suite kan også bestå af musik fra en ballet."],
      voices: "Hvilken historie fortæller stemmen?",
      lied: ["Kunstsang (Lied)", "En kunstsang, på tysk kaldt Lied, sætter ofte musik til et digt for sangstemme og klaver. Klaveret kan male stemningen eller kommentere teksten. Her gentager klaveret den ordløse sanglinje.", "Stemme og klaver"],
      opera: ["Opera", "Sangere spiller roller i et drama på scenen. Recitativet følger ofte talerytmen. I en arie kan en rollefigur dvæle længere ved en følelse."],
      oratorio: ["Oratorium", "Solister, kor og orkester fortæller ofte en bibelsk historie, som regel uden scenografi. Oratorier indeholder også arier og recitativer. På én enkelt arie hører man sjældent om det er en opera eller et oratorium."],
      texts: "Hvilken tekst sættes det musik til?",
      cantata: ["Kantate", "En kantate samler ofte flere satser for sangstemmer og instrumenter. Den kan være kirkelig eller verdslig. Bach skrev mange kirkekantater til bestemte søndage og helligdage."],
      mass: ["Messe", "En messe sætter musik til liturgiske tekster som Kyrie, Gloria, Credo, Sanctus og Agnus Dei. Hør hvordan fire korstemmer bevæger sig sammen i samme rytme fra akkord til akkord.", "Fire korstemmer"],
      requiem: ["Rekviem", "Et rekviem var oprindelig en dødsmesse. Navnet kommer fra åbningsordene »Requiem aeternam«, som betyder evig hvile. Senere komponister har også skrevet mindeværk med frit valgte tekster."],
      tipTitle: "Lyt én gang til",
      tip: "Sammenlign symfonien og solokoncerten. Hvem svarer på den samme åbning? I et helt værk kan du lytte efter om det instrument stadig tager ledelsen. En kort solo alene er ikke nok til at genkende en solokoncert.",
      more: "Orkestre og ensembler"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"4-akkord-fænomenet","subtitle":"Hvorfor hundredvis af verdenshits klarer sig med de samme fire trin","tag":"Kadencer og pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadencer i popmusik</span>
        <h2>Hvorfor holder 4 akkorder til 1 000 verdenshits?</h2>
        <p class="article-lead">
          Fra The Beatles (<em>Let It Be</em>) via Adele (<em>Someone Like You</em>) til Green Day og Taylor Swift: Igen og igen møder vi præcis den samme formel: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hør formelen med det samme (i c-dur: C – G – Am – F):</h4>
          <p>Læg mærke til hvordan stemningen skifter fra takt til takt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Afspil popkadence (I – V – vi – IV)</button>
        </div>

        <h3>Psykologien bag de 4 takter</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – Tonika (I):</strong> Alt begynder stabilt, klart og velkendt. Vi ved umiddelbart hvor vi hører hjemme.
          </li>
          <li>
            <strong>Takt 2 – Dominant (V):</strong> Det opstår vidde og et første fremoverdriv.
          </li>
          <li>
            <strong>Takt 3 – Molparallel (vi):</strong> Her sker magien! I stedet for at gå tilbage til tonika svinger musikken af i en <em>skuffende slutning</em>. Pludselig blander en varm, lidt vemodig følelse sig ind i sangen.
          </li>
          <li>
            <strong>Takt 4 – Subdominant (IV):</strong> Lyt til overgangen fra fjerde takt tilbage til første takt. Subdominanten holder slutningen åben, så du får lyst til at høre forløbet igen.
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tricket med startpunktet</h4>
          <p>
            Mange producenter bruger præcis de samme fire akkorder, men starter kun runden på den tredje akkord (altså på molparallelen: <strong>vi – IV – I – V</strong>), som Toto gør i omkvædet på <em>Africa</em>. Straks lyder den samme gentagelse mere dramatisk og alvorlig (som i <em>Numb</em> af Linkin Park eller <em>Save Tonight</em> af Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Sammenlign molvariant (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Ledetonen og spændingen i en tritonus","subtitle":"Lyt efter to halvtonetrin, når dominanten går til tonika","tag":"Spænding og opløsning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdekraft</span>
        <h2>Hvorfor trækker musik os mod sig som en magnet?</h2>
        <p class="article-lead">
          Forestil dig, at en melodi standser lige før den sidste tone. Hvilken tone får du lyst til at synge? I dur og mol kan du ofte høre, hvor en tone er på vej hen. Her prøver vi det først med en enkelt tone og dernæst med to stemmer i en akkord.
        </p>

        <h3>1. Ledetonen (7 → 1)</h3>
        <p>
          Fra 7. trin i durskalaen til grundtonen i næste oktav er der kun en halvtone. I c-dur går du fra <strong>H</strong> til <strong>C</strong>. Syng skalaen fra C op til H, og hold en pause. Kan du høre den sidste tone for dig?
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala til H (uopløst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hør opløsning H → C</button>
        </div>

        <h3>2. Sådan opløses en tritonus (V7 → I)</h3>
        <p>
          Tilføj tonen <strong>F</strong> til dominantakkorden i c-dur. Nu hører du <strong>G7</strong>. Mellem H og F er der seks halvtoner, en <strong>tritonus</strong>. Følg én stemme ad gangen, når G7 går til C.
        </p>
        <ul class="article-steps-list">
          <li>Syng <strong>H</strong> en halvtone op til <strong>C</strong>.</li>
          <li>Syng derefter <strong>F</strong> en halvtone ned til <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hør begge toner isoleret idet de falder indover:</h4>
          <p>Først klinger F og H sammen (skarp spænding), derefter falder de indover mod E og C (ren forløsning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Hør tritonuskollaps (F+H → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Gåsehudstricket: Molsubdominant (iv → I)","subtitle":"Fra The Beatles til Radiohead og Disney: Når dur bliver kortvarig vemodig","tag":"Sangskriverhemmelighed","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoniske farver</span>
        <h2>Pophistoriens vakreste akkordskifte?</h2>
        <p class="article-lead">
          Spil først tonika i dur (<strong>I</strong>) og derefter subdominanten (<strong>IV</strong>). Læg mærke til, hvad der sker, når du nu spiller subdominanten i mol. Kan du finde den ene tone, der er blevet sænket?
        </p>

        <h3>Hvad sker i IV → iv → I?</h3>
        <p>
          I c-dur er subdominanten en <strong>f-dur-treklang (F – A – C)</strong>. Hvis vi nu sænker den midterste tone <strong>A</strong> med én halvtone ned til <strong>As</strong>, bliver den til <strong>f-mol (iv)</strong>. Denne tone <strong>As</strong> er »lånt« fra c-mol og glider derefter silkeblødt videre ned til <strong>G</strong> i c-dur-akkorden (<strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hør den direkte sammenligning:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Almindelig: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Med moltrick: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Sange, hvor du kan høre molsubdominanten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – »In My Life«</strong></li>
          <li><strong>Radiohead – »Creep«</strong> (hele verset og omkvædet: G – H – C – Cm)</li>
          <li><strong>Oasis – »Don’t Look Back in Anger«</strong> (i før-omkvædet)</li>
          <li><strong>Green Day – »Wake Me Up When September Ends«</strong></li>
          <li>Utallige klassiske finaler fra <strong>Disney og Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonans og dissonans: Når lydbølger danser","subtitle":"Fra frekvensforhold og kritisk båndbredde til kontekstens magi","tag":"Fysik og akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysik og psykoakustik</span>
        <h2>Dissonans betyder ikke »fejl« – men spænding!</h2>
        <p class="article-lead">
          Ofte tænker man at <strong>konsonans</strong> betyder »pænt« og <strong>dissonans</strong> betyder »fejl«. I virkeligheden er de to poler som i det hele taget gør musik fortællende: Konsonans er <em>at lande og hvile</em>, mens dissonans er <em>opbrud, nerve og drivkraft</em> videre mod næste klang.
        </p>

        <div class="article-highlight-box">
          <h4>Kort lyttetest: Spænding behøver forløsning</h4>
          <p>Hør først en akkordfølge som kun bliver værende i ren ro – og lige ved siden af en forudholdsfriktion som løses op hjem:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Kun konsonans (statisk)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Med friktion → opløsning</button>
          </div>
        </div>

        <h3>1. Fire grader af samklang og spænding</h3>
        <p>
          Allerede Pythagoras opdaget på den delte streng: Jo mindre heltallene i et frekvensforhold er, desto stærkere smelter to toner sammen til én enhed. Musikteorien skiller her mellem fire fine nuancer:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Fuldkommen konsonans (maksimal sammensmeltning)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), ren kvint (3:2) og ren kvart (4:3): Så glat og stabilt at man knapt hører to adskilte stemmer – ideelt for powerakkorder, åbne bordunklange eller slutakkorder.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Ufuldkommen konsonans (varm og farverig)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Stor og lille terts samt sekster: Præcis nok selvstændighed til at gøre dur- og molfarver levende. Morsomt faktum: Tidlig i middelalderen blev tertser regnet som dissonans – først i renæssancen blev de selve kernen i harmonikken!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Stor terts (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Lille terts (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Stor sekst (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mild dissonans (blødt driv og flyt)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Stor sekund og lille septim skaber en behagelig, bevægelig friktion – uundværlig i jazzseptimakkorder, blues og moderne ballader.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Stor sekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Lille septim (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Skarp dissonans (høj energi og ruhed)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Lille sekund, stor septim og tritonus støder sammen med hurtige svævninger – som hajen i Dødens gab eller ledetonen lige før forløsningen.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Stor septim (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Lille sekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Hvad sker biologisk i det indre øret?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritisk båndbredde (sneglehuset):</strong> Langs basilarmembranen i det indre øret ligger sansecellerne for forskellige frekvenser side om side. Ligger to toner for tæt sammen (under ca. 15–20 % frekvensafstand), bliver præcis de samme hårceller overbelastet samtidig – vi oplever en ru dirren (»ruhed«).</li>
          <li><strong>Intervaller i bassen</strong> Prøv at spille en stor terts dybt på klaveret. Mellem <code>C2</code> (65 Hz) og <code>E2</code> (82 Hz) er der kun ca. 17 Hz. Tonerne kan være svære at skelne. Spil nu samme interval to oktaver højere (<code>C4 + E4</code>). Her er forskellen ca. 68 Hz. Hvilken klang oplever du som den klareste?</li>
          <li><strong>Når overtonerne ligger tæt</strong> Spil en stor septim, f.eks. <code>C4 + H4</code>. Første overtone over C4 er <code>C5</code>. Den ligger kun en halvtone over <code>H4</code>. Det kan være med til at give intervallet en ru klang.</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trangt og ru (dybt register)</h5>
            <p>To toner presser sig ind i det samme kritiske båndet i det indre øret:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Stor terts i bassen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Lille sekund i bassen (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klart og opløst (mellemleje / vidt)</h5>
            <p>Det samme interval skiller sig rent ud i højere eller videre beliggenhed:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Stor terts i mellemlejet (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Vidt spændt (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. Kontekstens magi: Hvordan en akkord forvandler friktion til glans</h3>
        <p>
          Din musikalske erfaring og de toner, du lige har hørt, præger også din oplevelse. Lyt først til to toner alene og derefter til det samme interval i en akkord. Ændrer klangen sig for dig?
        </p>

        <div class="article-highlight-box">
          <h4>Eksperiment: Den store septim C + H (15 : 8)</h4>
          <p>Spillet alene skærer <strong>C4 + H4</strong> spidst i øret. Lægger man derimod E4 og G4 imellem (<strong>Cmaj7</strong>), hører hjernen en varm, helhedsorienteret akkord – skarpheden forvandles til gylden jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoleret: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I kontekst: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"De bedste huskeregler for intervaller","subtitle":"Fra Dødens gab til Star Wars og The Simpsons","tag":"Praksisguide","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler</span>
        <h2>Genkend intervaller straks på kendte sangindledninger</h2>
        <p class="article-lead">
          Tænk på begyndelsen af en melodi, du kender. Syng kun det første spring. Prøv så at synge det fra en anden begyndelsestone. Her er nogle melodier, der kan hjælpe dig med at huske intervaller opad.
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Lille sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Dødens gab-temaet / Den rosa panteren</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Fader Jakob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Lille terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (P4)</strong>
              <span>Harry Potter / Brudekoret</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>The Simpsons (»The Simp-sons«) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (P5)</strong>
              <span>Star Wars / Blinke, blinke, stjernelille</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekst (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Lyt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Lyt</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relativt vs. absolut gehør","subtitle":"Hvorfor funktionel høring er meget mere musikalsk end ren tonegæt","tag":"Metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Baggrund og didaktik</span>
        <h2>Hvorfor sammenhænge betyder mere end rene frekvenser</h2>
        <p class="article-lead">
          Mange tror at et »godt gehør« betyder at man kan høre klirringen fra en kaffekop og straks råbe: »Det var en fis!« (såkalt <em>absolut gehør</em>). I virkeligheden fungerer musik helt anderledes.
        </p>

        <h3>Én tone alene har ingen følelse</h3>
        <p>
          Den samme tone <strong>E</strong> klinger varmt, strålende og afslappet i <strong>c-dur</strong> (fordi den der er den store terts, <em>Mi</em>). Spiller du derimod præcis den samme tone <strong>E</strong> i <strong>f-dur</strong>, bliver den pludselig fuld af spænding og dragning opad (fordi den der er ledetonen, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-eksperimentet: Præcis samme E4 i to roller</h4>
          <p>Hør præcis den samme måltone <strong>E4</strong> to gange – først efter en C-durakkord (ro og hvile) og derefter efter en F-durakkord (spænding):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 i c-dur (afslappet Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 i f-dur (spændt Ti)</button>
          </div>
        </div>

        <p>
          Lige derfor træner Lauscher op det <strong>funktionelle (relative) gehøret</strong>: Når dit øre lærer hvilken <em>rolle</em> en tone eller akkord spiller i helheden, kan du tage med dig denne færdighed lige over i alle 12 tonearter!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Verdens musiksystemer: 12 toner, mikrotonalitet og kultur","subtitle":"Hvorfor det vestlige klaver kun er én af mange klangverdener","tag":"Verdensmusik og akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stemning og mikrotonalitet</span>
        <h2>Tolv lige store halvtoner er én måde at dele oktaven på</h2>
        <p class="article-lead">
          Hvis du er vokset op med klaver, guitar eller vestlig popmusik, kan det virke indlysende at dele oktaven i tolv lige store halvtoner. Andre musiktraditioner giver dig helt andre lytteoplevelser. Læg f.eks. mærke til små forskelle i tonehøjde, glidende overgange mellem toner og svævninger mellem instrumenter.
        </p>

        <h3>1. Det vestlige kompromis: Hvorfor vi »stemte klaveret lille skævt«</h3>
        <p>
          I fysikken svinger de reneste intervaller i enkle heltalsforhold (<em>ren stemning</em>): En ren kvint svinger i præcis <code>3:2</code> (ca. 701,96 cent), og en ren stor terts i <code>5:4</code> (386,31 cent). Stabler man derimod tolv rene kvinter oven på hinanden, lander man ikke præcis syv oktaver højere – det bliver et lille overskud på omtrent <strong>23,5 cent</strong> (det <em>pythagoræiske komma</em>). På et fast tangentinstrument betyder det at dersom du stemmer én toneart krystalklart rent, vil fjerne tonearter klinge smertefuldt surt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Det vestlige valg (1800-tallet → i dag)</h5>
            <p>I forskellige <em>veltempererede</em> stemninger kan samme interval klinge lidt forskelligt fra toneart til toneart. I <strong>ligesvævende stemning (12-TET)</strong> er alle tolv halvtoner præcis <code>100 cent</code>. Sammenlignet med rene intervaller er den store terts ca. <strong>14 cent højere</strong> og kvinten ca. <strong>2 cent lavere</strong>. Til gengæld kan du flytte en melodi op eller ned uden at ændre afstandene mellem tonerne. Prøv at spille den i to tonearter, og lyt til den <em>samme</em> vending begge gange.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Vejen mange andre musiktraditioner valgte</h5>
            <p>Traditioner som bygger på mesterlig melodisk fortællekunst (<em>horisontal</em> arkitektur) over en liggende grundtone (<em>bordun / drone</em>), behøver aldrig at modulere akkorder gennem kvintcirklen. Ved at give slip på lige store halvtoner beholder de klokkerene overtoner, udtryksfulde mikro-nuancer mellem tangenterne og rige klangverdener (<em>Maqamat</em>, <em>Ragaer</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttelaboratorium: Ren naturtreklang mod vestlig 12-TET-stemning</h4>
          <p>Hør først den fysisk rene durtreklangen (<code>4:5:6</code> – kvint <code>3:2</code>, stor terts <code>5:4</code>) – og lige efterpå den samme C-durakkord i ligesvævende stemning (12-TET). Læg mærke til den svage flimring i 12-TET-tertsen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren naturtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Ligesvævende 12-TET</button>
          </div>
        </div>

        <h3>2. Hvad betyder egentlig »mikrotonalitet«? (Cent og komma)</h3>
        <p>
          For at måle tonehøjder udenfor det vestlige klaviatur deler akustikere hver oktav i præcis <strong>1 200 cent</strong>. Hver almindelig halvtone på klaveret svarer til præcis <code>100 cent</code> – men mellem disse mærker skjuler det sig et helt univers:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Hvad menneskeøret klarer at skille</strong>
            I mellemlejet opdager trænede ører toneforskeler helt ned mod <strong>3 til 6 cent</strong> – særlig mod en liggende tone gennem svag svævning eller farveskift.
          </div>
          <div class="physics-fact-item">
            <strong>Kvarttone og neutrale trin</strong>
            En ægte <strong>kvarttone</strong> måler <code>50 cent</code>, mens en neutral <strong>trekvarttone</strong> ligger på <code>150 cent</code> – sidstnævnte ligger præcis midt mellem halvtone og heltone og klinger helt særegent.
          </div>
          <div class="physics-fact-item">
            <strong>Kommaet (ca. 22–24 cent)</strong>
            I tyrkisk Makam-teori deles en heltone ind i <strong>9 holdrianske kommaer</strong> (ca. 22,6 cent hver) – det giver et finmasket gitter på <strong>53 trin per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tone som bevægelse, ikke punkt</strong>
            I mange kulturer er ikke en tone et statisk punkt på en tangent, men en levende bevægelse af glidninger, vibrato og dragning rundt et tonecentrum.
          </div>
        </div>

        <h3>3. Arabiske, persiske og tyrkiske traditioner: Maqam, Makam og Dastgāh</h3>
        <p>
          Fra Marokko via Kairo, Bagdad og Teheran til Istanbul ligger hjertet af den klassiske kunstmusik ikke i akkordfølger, men i fint afstemte melodiske veje: <strong>Maqamat</strong> (arabisk), <strong>Makamlar</strong> (tyrkisk) og <strong>Dastgāh-hā</strong> (persisk, med kvarttonetegnene <em>Koron</em> og <em>Sori</em>). I stedet for at se en syvtoners skala som rent råmateriale tænker man i små 3- til 5-toners byggesten kaldt <strong>Jins</strong> (flertal <em>Ajnas</em>). En Maqam bestemmer både intonationsnuancer, foretrukket melodisk forløb (<em>Sayr</em> – hvor frasen starter, hviler og løser sig op) og emotionel stemning.
        </p>
        <p>
          Lyt efter de <strong>neutrale intervaller</strong>. En <em>neutral terts</em> på ca. <strong>350 cent</strong> ligger midt mellem en lille og en stor terts i ligesvævende stemning. Den præcise tonehøjde afhænger af den musikalske sammenhæng. På et almindeligt klaver har du ingen tangent til denne tone. På en båndløs lut som <em>oud</em> eller en fløjte som <em>ney</em> kan musikeren forme intervallet undervejs.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonelaboratorium: Tre tertser side om side (Maqam Rast og Bayati)</h4>
          <p>Sammenlign samme grundtone med vestlig stor terts (<code>400 ct</code>), arabisk neutral terts (<code>350 ct</code>) og vestlig lille terts (<code>300 ct</code>) – og hør derefter <strong>Maqam Rast</strong> (med neutralt 3. og 7. trin) samt den karakteristiske kvarttonevending i <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Stor vs. neutral vs. lille terts</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 og 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-vending)</button>
          </div>
        </div>

        <h3>4. Syd-Asia (Pakistan og India): Raga, 22 shrutier, tanpura og tala</h3>
        <p>
          I nordindisk og pakistansk klassisk tradition – fra <em>Khyal</em>-sang og åndelig <em>Qawwali</em> til sitar, sarangi og bansuri – hviler hele det musikalske lærred over én sammenhængende, overtonerig klangflade: den glitrende bordun fra <strong>tanpuraen</strong> (almindeligvis grundtone <code>Sa</code> og kvint <code>Pa</code>). Fordi harmonikken ikke stadig skifter grundtone, er nødvendigt ingen tempererede kompromisser.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutier (mikrotonale ankerpunkt):</strong> Selv om en <em>Raga</em> som regel bruger 5, 6 eller 7 hovedtrin (<em>Svara</em>), hentes intonationen fra <strong>22 fine mikrotonale positioner (shrutier)</strong> i oktaven. Den dybt sænkede <code>Ati-Komal Re</code> i Raga Bhairav ligger rundt 90 cent over grundtonen <code>Sa</code> – lidt nærmere end klaverets lille sekund (100 cent) – og skaber lige den højtidelige stemning ved solopgang.</li>
          <li><strong>Rummet mellem tonerne (Meend, Andolan og Gamak):</strong> På sitar eller i sang opleves en lige, ubevægelig tone ofte som nøgen. Den virkelige kunst ligger i <em>Meend</em> (sømløse glidninger mellem toner), <em>Andolan</em> (langsom, meditativ svingning rundt en mikrotone) og <em>Gamak</em> (kraftfulde forsiringsbuer). Musikken lever lige meget i de buede broer mellem tonerne som i selve måltonerne.</li>
          <li><strong>Raga og tid på døgnet:</strong> En Raga er en hel musikalsk personlighed med regler for opgang (<em>Aroha</em>) og nedgang (<em>Avaroha</em>), en hovedtone (<em>Vadi</em>) og til og med sin egen tid på døgnet (morgen-ragaer som <em>Bhairav</em> mod midnats-ragaer som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyklisk tid):</strong> I stedet for at marchere lige fremover gennem taktstreger kredser rytmen på <em>tabla</em> i lukkede cyklusser – for eksempel 16 slag (<em>Teental</em>), 10 slag (<em>Jhaptal</em>) eller 7 slag (<em>Rupak</em>) – som altid vender hjem til eneren, den magnetiske <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytteeksempel: Raga Bhairav over klingende tanpura-bordun (Sa–Pa)</h4>
          <p>Lyt bevidst efter det ekstra dybt ansatte andretrinet (<code>Ati-Komal Re</code>) og spændingen i det sænkede sjette trin (<code>Komal Dha</code>) når linjen falder tilbage til <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-shruti-intonation)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java og Bali): Gamelan, Sléndro, Pélog og havbølger</h3>
        <p>
          Få traditioner udfordrer vestlige vaneforestillinger mere end bronzeorkestrene i <strong>Gamelan</strong> fra Java og Bali. Her findes ingen fælles kammertone som <code>A = 440 Hz</code>: <strong>Hvert betydelige gamelanensemble har sin helt egne, nøje bevogtede grundtone og stemning!</strong> To forskellige ensembler kan derfor som regel ikke spille sammen – omtrent sådan hvert orkester verner om sin egen klangidentitet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: Fem næsten lige store trin</h5>
            <p>Deler ikke oktaven i 12 skiver, men groft i <strong>5 brede trin</strong> på rundt <code>240 cent</code> hver. Det fascinerende er at en ideel Sléndro-skala hverken indeholder en almindelig vestlig stor terts, ren kvint eller kvart – øret lærer ganske enkelt at give slip på vestlige akkordforventninger.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog og Ombak (Den glitrende »bølgen«)</h5>
            <p><strong>Pélog</strong> spænder over 7 asymmetriske toner (både trange halvtonetrin og brede spring), som man vælger femtonersmodi fra. På Bali stemmes metallofonerne i par: én <em>Pengumbang</em> (lidt dybere) og tvillingen <em>Pengisep</em> (ca. <strong>5–8 Hz højere</strong>). Når de slås an samtidig, opstår <strong>Ombak</strong> (»havbølge«) – en villet akustisk pulsering der den lette svævning er selve sjælen i ensembleklangen.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-skala (~240 ct jævnt)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesisk Ombak-svævning (~7 Hz)</button>
        </div>

        <h3>6. Afrika syd for Sahara og Øst-Asia: Polyrytmik, blue notes og stilhedens kunst</h3>
        <ul class="article-steps-list">
          <li><strong>Afrika syd for Sahara – sammenvævede cyklusser og tidslinjemønstre:</strong> Der europæiske symfonier bygger vertikale akkordharmonier, væver traditionelle vest- og centralafrikanske ensembler imponerende arkitektoniske rytmenet. Flere musikere spiller forskellige grundpulser samtidig (<strong>3 mod 4</strong> eller <strong>3 mod 2</strong> – ægte <em>polyrytmik</em>), holdt sammen af et asymmetrisk jernklokkemønster kaldt en <strong>Bell Timeline</strong> (for eksempel den klassiske 12/8-figuren <code>x . x . x x . x . x . x</code>). Ingen enkeltstemme dominerer; fælles sammenspil (interlocking) og kald-og-svar (<em>Call &amp; Response</em>) skaber helheden.</li>
          <li><strong>Hvordan Vest-Afrika formet blues, jazz og pop (blue notes!):</strong> Da slavebundne afrikanske musikere mødte vestlige guitarer, klaverer og messingblæsere i Nord-Amerika, passet ikke deres fleksible, let sænkede tertser, kvinter og septimer ind på faste bånd og klavertangenter. Dette mødet fødte de mikrotonale <strong>blue notes</strong> – selve det følelsesmæssige hjerteslag i blues, gospel, jazz, soul og rock frem til i dag.</li>
          <li><strong>Øst-Asia – klangfarve, fingertryk og »Ma«:</strong> Klassisk kinesisk musik (<em>Guqin</em>-citer med over 100 anslags- og glidetekniker) og japansk musik (bambusfløjten <em>Shakuhachi</em>) tager ofte udgangspunkt i fem toner (pentatonik), men lægger enorme nuancer i tonebøjning, åndedrætslyde og estetikken rundt <strong>Ma (間)</strong> – den spændingsfyldte stilhed <em>mellem</em> tonerne som bærer lige stor vægt som selve klangen.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-mod-3 polyrytmik</button>
        </div>

        <h3>7. Fire akser på tværs af kulturer – og hvad det giver dine ører</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonemateriale og stemning</strong>
              <span>Vestlig: 12 faste 100-cent-trin (12-TET). Globalt: 5-toners Sléndro (~240 ct), 22 shrutier, 53-komma-Makam eller glidende tonesentre.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikal mod horisontal arkitektur</strong>
              <span>Vestlig harmonik fortæller gennem lagdelte akkordfølger. Maqam og Raga væver intrikate mikrotonale linjer over en fast grundtone.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Ren harmonisk sammensmeltning mod balinesisk <em>Ombak</em>-svævning, sitarens surrende stol (<em>Jawari</em>) eller luftig bambusklang.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Oplevelse af musikalsk tid</strong>
              <span>Lineære 3/4- og 4/4-takter mod cirkulære <em>Tala</em>-cyklusser, asymmetriske 12/8-tidslinjer eller rumlig, eftertænksom stilhed (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Hvad tager dit øre med sig fra dette?</strong> Hver musiktradition skærper sin egen superkraft: Vestlig harmonik træner akkordfunktioner og modulation; Maqam og Raga skærper din <strong>mikrotonale radar</strong> og intonation i sang og strygeinstrumenter; gamelan og afrikansk polyrytmik løser op stiv takttælling og forankrer pulsen i hele kroppen. Når du træner intervaller i Lauscher, lytter du altid efter <em>sammenhænge i stedet for rene mærkelapper</em> – og den nysgerrighed åbner døren til alle verdens klangkulturer.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Huskeregler og musikalske trick","subtitle":"Klassiske huskeregler for kvintcirklen, nodelæsning, løse strenge, intervaller og rytme","tag":"Huskeregler og praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler &amp; praksis</span>
        <h2>Musikalske huskeregler som sidder livet ud</h2>
        <p class="article-lead">
          En remse kan gøre det lettere at huske en rækkefølge. Prøv først at sige den højt. Brug så <strong>det første bogstav i hvert ord</strong> til at finde tonerne. Spil dem, og prøv igen uden remsen.
        </p>

        <h3>1. Kvintcirklen &amp; rækkefølgen på kryds og b’er</h3>
        <p>
          De faste krydser (<strong>♯</strong>) og b’er (<strong>♭</strong>) står altid i samme rækkefølge. Læs den ene række bagfra, så får du den anden.
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Rækkefølgen på kryds (♯): F – C – G – D – A – E – H</h5>
            <p>
              <strong>»<u>F</u>em <u>C</u>yklister <u>G</u>emmer <u>D</u>eres <u>A</u>ppelsiner <u>E</u>fter <u>H</u>åndbold«</strong><br>
              <em>En anden remse</em> »<strong>F</strong>ire <strong>C</strong>ellister <strong>G</strong>av <strong>D</strong>en <strong>A</strong>lt <strong>E</strong>fter <strong>H</strong>østen«.<br>
              Durtonearter med klokken fra C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>H</strong> (5♯), <strong>Fis</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Rækkefølgen på b’er (♭): H/B – E – A – D – G – C – F</h5>
            <p>
              <strong>»<u>B</u>jørnen <u>E</u>lsker <u>A</u>t <u>D</u>anse <u>G</u>ennem <u>C</u>irklens <u>F</u>elter«</strong><br>
              <em>Husk</em> Første b sænker <strong><u>H</u></strong> til <strong><u>B</u></strong>. De næste sænker <strong><u>E</u></strong> til es og <strong><u>A</u></strong> til as.<br>
              Durtonearter mod klokken: <strong>F</strong> (1♭), <strong>B</strong> (2♭), <strong>Es</strong> (3♭), <strong>As</strong> (4♭), <strong>Des</strong> (5♭), <strong>Ges</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>To lynhurtige genveje for at læse fortegn</h4>
          <ul class="article-steps-list">
            <li><strong>Krydser</strong> Find det <em>sidste kryds</em>. Tonen med dette kryds er <strong>ledetonen i dur</strong>. Gå <strong>en halvtone op</strong> for at finde grundtonen. Fra <em>cis</em> kommer du til d i <strong>d-dur</strong>.</li>
            <li><strong>B’er</strong> Find det <em>næstsidste b</em>. Med tre b’er er tonerne b, <strong>es</strong> og as. Durtonearten er altså <strong>es-dur</strong>. Er der kun ét b, er durtonearten <strong>f-dur</strong>.</li>
            <li><strong>Parallelmol:</strong> Gå <strong>3 halvtoner (en lille terts) ned</strong> fra durgrundtonen (c-dur → a-mol, g-dur → e-mol).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Åbn den interaktive kvintcirkel</button>
        </div>

        <h3>2. Nodelinjer &amp; mellemrum (diskant-, bas- og altnøgle)</h3>
        <p>
          Læs altid huskereglerne for nodelinjerne <strong>nedenfra og op</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>G-nøgle • 4 mellemrum: F – A – C – E</strong>
              <span>Læs det engelske ord <strong>»FACE«</strong> i mellemrummene (»Face in the space!«).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>G-nøgle • 5 linjer: E – G – H – D – F</strong>
              <span><em>»<strong>E</strong>n <strong>G</strong>lad <strong>H</strong>und <strong>D</strong>anser <strong>F</strong>oxtrot«</em> (med internationalt B kan du bruge <em>»<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine«</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-nøgle • 5 linjer: G – H – D – F – A</strong>
              <span><em>»<strong>G</strong>lade <strong>H</strong>unde <strong>D</strong>anser <strong>F</strong>or <strong>A</strong>lle«</em> eller <em>»<strong>G</strong>amle <strong>H</strong>este <strong>D</strong>rømmer <strong>F</strong>ør <strong>A</strong>ften«</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-nøgle • 4 mellemrum: A – C – E – G</strong>
              <span><em>»<strong>A</strong>lle <strong>C</strong>ellister <strong>E</strong>lsker <strong>G</strong>rød«</em> (eller engelsk: <em>»<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass«</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 nøglemærker (G-, F- &amp; C-nøgle)</strong>
              <span>• <strong>Diskant = G-nøgle:</strong> Spiralen slynger sig omkring den 2. linje (<strong>g' / G4</strong>).<br>• <strong>Bas = F-nøgle:</strong> De to prikker rammer ind 4. linje (<strong>f / F3</strong>).<br>• <strong>Alt = C-nøgle:</strong> Midtspidsen peger lige på 3. linje = <strong>enstreget C (c' / C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Løse strenge på guitar, bas, strygere &amp; ukulele</h3>
        <p>
          Læs fra den <strong>dybeste streng til den lyseste</strong>. På en ukulele med højt G følger du strengenes placering, selv om G ligger over C.
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitar (6 strenge: E – A – D – G – H – E):</strong> <em>»<strong>E</strong>n <strong>A</strong>nd <strong>D</strong>anser <strong>G</strong>lad <strong>H</strong>enover <strong>E</strong>ngen«</em>.</li>
          <li><strong>Elbas &amp; kontrabas (4 strenge: E – A – D – G):</strong> <em>»<strong>E</strong>n <strong>A</strong>nd <strong>D</strong>anser <strong>G</strong>lad«</em>.</li>
          <li><strong>Violin (4 strenge: G – D – A – E):</strong> <em>»<strong>G</strong>iraffen <strong>D</strong>anser <strong>A</strong>ltid <strong>E</strong>legant«</em>.</li>
          <li><strong>Bratsch &amp; cello (4 strenge: C – G – D – A):</strong> <em>»<strong>C</strong>arl <strong>G</strong>ik <strong>D</strong>er <strong>A</strong>lene«</em> – stigende rene kvinter fra C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>»<strong>G</strong>ode <strong>C</strong>elloer <strong>E</strong>lsker <strong>A</strong>kkorder«</em> – tjekkes traditionelt på gehør med melodien <em>»My Dog Has Fleas«</em>!</li>
        </ul>

        <h3>4. Sangankre for intervaller (med lyd)</h3>
        <p>
          Forbind hvert intervalspring til begyndelsen af en melodi, du allerede kan udenad:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Lille sekund (1 HT) &amp; stor sekund (2 HT)</strong>
              <span>• <strong>Lille sekund:</strong> <em>Dødens gab (tema)</em> opad / <em>Til Elise</em> nedad.<br>• <strong>Stor sekund:</strong> <em>Happy Birthday</em> (tone 2→3) eller <em>Fader Jakob</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ l2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Lille terts (3 HT) &amp; stor terts (4 HT)</strong>
              <span>• <strong>Lille terts:</strong> <em>Greensleeves</em> opad / <em>Hey Jude</em> nedad.<br>• <strong>Stor terts:</strong> <em>Oh When the Saints</em> opad / <em>Summertime</em> nedad.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ st3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (5 HT) &amp; tritonus (6 HT)</strong>
              <span>• <strong>Ren kvart:</strong> <em>Brudekoret (Wagner)</em> eller <em>Amazing Grace</em>.<br>• <strong>Tritonus (forst. 4 / form. 5):</strong> <em>The Simpsons (»The Simp-sons«)</em> eller <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (7 HT), stor sekst (9 HT) &amp; oktav (12 HT)</strong>
              <span>• <strong>Ren kvint:</strong> <em>Star Wars (hovedtema)</em> eller <em>Twinkle, Twinkle, Little Star</em> (fra det første »twinkle« til det andet).<br>• <strong>Stor sekst:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ r5</button>
          </div>
        </div>

        <h3>5. Kirketonearter, treklange &amp; rytmeord</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 kirketonearter i rækkefølge (hvide tangenter C til H)</h5>
            <p>
              <strong><u>J</u>onisk – <u>D</u>orisk – <u>F</u>rygisk – <u>L</u>ydisk – <u>M</u>ixolydisk – <u>Æ</u>olisk – <u>L</u>okrisk</strong><br>
              Huskeregel <em>»<strong>J</strong>eg <strong>D</strong>rikker <strong>F</strong>risk <strong>L</strong>imonade <strong>M</strong>ed <strong>Æ</strong>gte <strong>L</strong>ime«</em>.<br>
              <strong>Genveje for karaktertoner på gehør:</strong><br>
              • Dur + lys <strong>♯4</strong> = <strong>Lydisk</strong><br>
              • Dur + bluespræget <strong>♭7</strong> = <strong>Mixolydisk</strong><br>
              • Mol + lys <strong>♮6</strong> = <strong>Dorisk</strong><br>
              • Mol + eksotisk <strong>♭2</strong> = <strong>Frygisk</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rytmeord &amp; treklangsformler</h5>
            <p>
              <strong>Sig underdelingerne højt:</strong><br>
              • Fjerdedel (♩): <em>»Brød«</em> / <em>»Gå«</em><br>
              • To ottendedele (♪♪): <em>»Æb-le«</em> / <em>»Lø-be«</em><br>
              • Ottendedelstriol (3 på slaget): <em>»A-na-nas«</em> / <em>»Cy-kel-sti«</em><br>
              • Fire sekstendedele (4 på slaget): <em>»Cho-ko-la-de«</em> / <em>»A-vo-ca-do«</em><br>
              <strong>Treklangens halvtoneopskrift:</strong><br>
              • <strong>Dur = 4 + 3</strong> • <strong>Mol = 3 + 4</strong><br>
              • <strong>Formindsket = 3 + 3</strong> • <strong>Forstørret = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Nashville-talsystemet","subtitle":"Hvordan trintal i stedet for akkordnavn lader et helt band transponere på sekunder","tag":"Studio og praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraksis &amp; harmonilære</span>
        <h2>Nashville-talsystemet (Nashville Number System)</h2>
        <p class="article-lead">
          Forestil dig en indspilning: Fem musikere hører en ny sang for første gang, noterer sig et ark med tal som <strong>1 – 5 – 6- – 4</strong> på tre minutter – og når vokalisten spontant råber <em>»Lad os prøve den en heltone dybere!«</em>, ændrer ingen så meget som ét eneste ciffer. Præcis til det blev <strong>Nashville Number System</strong> opfundet.
        </p>

        <h3>1. Hvordan opstod systemet?</h3>
        <p>
          Rødderne til systemet ligger i <strong>Nashville i slutningen af 1950-tallet</strong> rundt den legendariske <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (sent på 1950-tallet):</strong> Som korister for Elvis Presley og utallige countrystjerner stod The Jordanaires daglig overfor skiftende vokalister og stadig nye tonearter. For at tilpasse firestemmige vokalarrangementer lynhurtigt begyndte Neal Matthews at notere harmonierne som enkle tal i skalaen i stedet for faste bogstaver.
          </li>
          <li>
            <strong>Charlie McCoy &amp; studiehåndværket (1960-tallet):</strong> Mundharmonikavirtuosen og multiinstrumentalisten <strong>Charlie McCoy</strong> tog op princippet tidlig på 1960-tallet og videreudviklede det for komplette rytmesektioner (guitar, bas, klaver, pedal steel, trommer). I de stramme 3-timersøvelser til studioeliten (kendt som <em>Nashville A-Team</em>) måtte ofte tre til fire sange spilles ind per øvepas – helt uden færdige partiturer.
          </li>
          <li>
            <strong>Fra Nashville til resten af verden:</strong> Det samme ark med tal kan bruges i alle tonearter. Derfor har systemet også bredt sig til pop, rock, gospel og mange andre genrer.
          </li>
        </ul>

        <h3>2. Hvordan fungerer det?</h3>
        <p>
          Grundidéen er forbløffende enkel: I stedet for absolute akkordnavn (som <em>G, C, D, Em</em>) skriver du <strong>trinnet i durskalaen</strong> som arabisk tal fra <strong>1 til 7</strong>. Helt øverst på arket står ønsket toneart kun én gang (f.eks. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De tre durtrin (tonika, subdominant, dominant)</strong>
              <span>Har ingen tilføjelsestegn i grundformen: I c-dur er det <strong>C (1)</strong>, <strong>F (4)</strong> og <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De tre moltrin</strong>
              <span>Et lille minus (<strong>-</strong>) eller <strong>m</strong> markerer mol: I c-dur altså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> og <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Det formindskede trin (eller 5/7)</strong>
              <span>I dur er treklangen på 7. trin formindsket. I c-dur hedder den <strong>H° (internationalt B°)</strong>. I pop og country møder du også <strong>5/7</strong>. Det er en G-durakkord med H i bassen, altså G/H.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Forskel fra romertal (I – V – vi – IV)</h4>
          <p>
            Musikalsk betyder <strong>I – V – vi – IV</strong> og <strong>1 – 5 – 6- – 4</strong> præcis det samme. Romertal kommer fra klassisk harmonilære – i et hektisk studio er arabiske tal derimod meget hurtigere at skrive for hånd og umulige at tage fejl af på to meters afstand fra nodestativet (ingen forveksler <code>4</code> og <code>6-</code>, mens håndskrevet <code>iv</code> og <code>vi</code> ser farlig lige ud i dæmpet lys!).
          </p>
        </div>

        <h3>3. De vigtigste tegn (studio-hurtigskrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (eller m) = molakkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Skråstrek = akkord over en anden bastone</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Understreget = 2 akkorder i én takt (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = slå an én gang &amp; lade klinge ud</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cirkel = formindsket treklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = fremskudt indsats (synkope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 tal = 1 hel takt:</strong> Står der <code>1  4  5  1</code>, får hver akkord én hel takt (almindeligvis 4 slag).
          </li>
          <li>
            <strong>Understregning = Split Bar (delt takt):</strong> Står to tal understreget sammen (<u>4 &nbsp; 5</u>), deler de én takt (2 slag hver).
          </li>
          <li>
            <strong>Sange i mol</strong> Mange musikere i Nashville tager udgangspunkt i den <em>parallelle durtoneart</em>. En sang i a-mol kan derfor være noteret med c-dur som udgangspunkt og akkordfølgen <strong>6- – 4 – 1 – 5</strong>. Tallet 6- står her for Am.
          </li>
        </ul>

        <h3>4. Typiske studiofarver &amp; slash-akkorder</h3>
        <p>
          Udover de 7 grundtrinnene møder du disse seks studioklassiker i næsten hvert eneste moderne country-, pop- eller gospelark (vist i <strong>c-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Første omvending med terts i bassen</strong>
              <span>Binder sammen <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en nydelig, flydende baslinje (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel- &amp; pop-forudholdet (9sus4-klang)</strong>
              <span>Klinger varmt, svævende og ædelt før slutakkorden – kendemærket på tusindvis af 80- og 90-talsballader.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Gennemgangsbas (h)</strong>
              <span>Erstatter meget ofte den formindskede 7° i studio og leder blødt nedad gennem den faldende bas <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 i c-dur – B (internationalt B♭) i rock og country</strong>
              <span>Lånt fra mixolydisk (f.eks. <strong>1 – ♭7 – 4 – 1</strong> som i Sweet Home Alabama eller utallige rockehymner).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Molsubdominanten</strong>
              <span>Et kort skifte fra <strong>4 → 4- → 1</strong> (F → Fm → C) tryller umiddelbart frem vemodig kinofølelse i omkvædet.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (d-dur i stedet for Dm) — Bidominant til 5</strong>
              <span>Noteres <strong>2</strong> uden minus som durakkord, trækker den med stærk fremdrift lige ind i <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Slå op direkte i det interaktive diagram</h4>
          <p>
            I <strong>Nashville Number System-værktøjet</strong> kan du trykke på hver af de 12 tonearter og høre alle trin direkte – og i den fritstående <strong>Capoberegneren</strong> regner du enkelt om klingende toneart, bånd og grebsformer:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Åbn Nashville-diagramværktøj</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Åbn Capoberegner</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor dukker fejlerne mine op igen?","subtitle":"Hvordan Lauscher repeterer forvekslinger målrettet – og hvorfor fordelt øvning virker så godt","tag":"Læring & metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Systematisk læring</span>
        <h2>Dine fejl er din personlige øvningsplan</h2>
        <p class="article-lead">
          Forvekslede du en lille og en stor sekst? Så kan den lille sekst dukke op igen efter nogle få opgaver. Lauscher husker, hvilke intervaller du forveksler, og lader dig prøve igen. Når du får lidt afstand til dit første svar, kan du lytte til intervallet med friske ører.
        </p>

        <h3>Hvad der sker i baggrunden</h3>
        <ul class="article-steps-list">
          <li><strong>Først en kort pause:</strong> Et forvekslet element kommer aldrig umiddelbart tilbage, men tidligst 2–3 opgaver senere. Sådan må du faktisk kende det igen i stedet for kun at huske det forrige svar.</li>
          <li><strong>Derefter med stigende afstand:</strong> Efter første træf venter det 5–8 opgaver, derefter 8–11. Hvert mellemrum bliver lidt større – præcis sådan flyttes viden over i langtidshukommelsen.</li>
          <li><strong>Helt til det virkelig sidder:</strong> Først efter 2 træf på første forsøg regnes det som lært. Har du forvekslet det flere gange, kræves det 3.</li>
          <li><strong>Også den anden siden:</strong> Svaret du valgte ved en fejl, kommer også op én gang. En forveksling har altid to sider – du øver på begge.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Sådan kan det se ud i en øvningsrunde:</strong></div>
          <div>Opgave 4: Du tager den lille sekst for at være en stor. ✗</div>
          <div>Opgave 7: Den lille sekst kommer tilbage – rigtigt denne gang. ✓</div>
          <div>Opgave 8: Til sammenligning klinger den store sekst én gang.</div>
          <div>Opgave 14: Nok en gang den lille sekst – rigtigt igen. ✓ Lært!</div>
        </div>

        <h3>Over flere dage: dine sværvægter</h3>
        <p>
          Appen husker kun den aktuelle øverunde, så længe den er åben. Derfor gemmer Lauscher også en <strong>vægt</strong> for hver opgave. Svarer du forkert, stiger vægten. Svarer du rigtigt i første forsøg, falder den. På den måde kan du få en svær opgave op til fire gange så ofte som en let, selv når opgaverne vælges tilfældigt.
        </p>
        <p>
          Og fordi fremgang er ægte, falmer vægterne af sig selv: Efter fire dage tæller en gammel fejl kun halvparten så meget. Det du har lært i mellemtiden, glider altså automatisk tilbage til det normale midtfelt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Hvor det virker</h5>
            <p>I alle øvelser med faste svar: intervaller, akkorder, kadencetrin, kirketonearter, solfège, nodelæsning, taktarter og frekvensbånd.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hvor det bevidst ikke virker</h5>
            <p>I prøver forbliver alt retfærdig tilfældig, og i »Lyt kun« bliver ingenting vurderet. Vægterne ligger kun lokalt på din enhed og følger med når du tager sikkerhedskopi af din profil.</p>
          </div>
        </div>

        <h3>Hvorfor dette fungerer så godt</h3>
        <ul class="article-steps-list">
          <li><strong>Fordelt repetition:</strong> Allerede Herman Ebbinghaus beskrev glemselskurven på 1800-tallet. Siden da har hukommelsesforskning bekræftet det igen og igen: Det vi repeterer med stigende pauser, husker vi meget længere end det vi terper i ét stræk.</li>
          <li><strong>Hente frem i stedet for kun at lytte:</strong> Hver repetition er en lille test. Aktiv genkaldelse styrker hukommelsessporet mere end kun at høre noget igen.</li>
          <li><strong>Lyt bagefter videre ved siden af:</strong> De to dele virker nok bedst sammen. Slå »Lyt kun« til efter øvningen, og lad de samme klange køre et par minutter mere, mens du laver noget andet.</li>
          <li><strong>Kontrast skærper øret:</strong> At høre lignende klange lige op mod hinanden lærer dit øre præcis den forskel som betyder noget.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyttetjek: en typisk forveksling</h4>
          <p>Lille og stor sekst ligger kun én halvtone fra hinanden. Hør begge lige efter hinanden og læg mærke til farven: blød og vemodig – eller åben og strålende?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Lille sekst</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Stor sekst</button>
          </div>
        </div>

        <h3>Sådan får du mest mulig ud af det</h3>
        <ul class="article-steps-list">
          <li><strong>Ikke klik dig forbi fejl:</strong> Brug A/B-sammenligningsknapperne efter et galt svar, og lyt bevidst til begge klange.</li>
          <li><strong>Hellere kort og ofte:</strong> Flere korte øvepas spredt udover ugen passer perfekt til de stigende mellemrum.</li>
          <li><strong>Lyt i stedet for at gætte:</strong> En ærlig fejl hjælper mere end et lykketræf – den viser præcis hvor dit øre stadig behøver næring.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Hvorfor lyder dorisk som Santana?","subtitle":"Én enkelt tone gør forskellen: sådan genkender du kirketonearter på deres karaktertone","tag":"Kirketonearter & klangfarve","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Høre kirketonearter</span>
        <h2>Syv farver fra de samme syv toner</h2>
        <p class="article-lead">
          Spil på de hvide tangenter fra C til C og derefter fra D til D. Lad hver skala falde til ro på sin grundtone. Tonerne er de samme, men halvtonetrinnene ligger nu andre steder i forhold til grundtonen. I den anden skala kan du genkende den doriske klang fra Santanas <em>»Oye Como Va«</em>.
        </p>

        <h3>Tricket: Sammenlign altid med dur eller mol</h3>
        <p>
          Begynd med to spørgsmål. <strong>Har grundakkorden en stor eller en lille terts?</strong> Sammenlign derefter med dur eller ren mol. <strong>Hvilke trin lyder anderledes?</strong> En tone, der er særlig tydelig for en kirketoneart, kaldes en <strong>karaktertone</strong>. I dorisk er det den store sekst.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den forstørrede kvart løfter dur fra bakken: svævende, undrende, filmisk. Typisk for John Williams’ filmmusik, kendingsmelodien til <em>The Simpsons</em> og Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisk = dur med ♭7</h5>
            <p>Den lave septim gør dur jordnær, afslappet og rocket – uden den insisterende ledetone. Hør den i <em>»Sweet Home Alabama«</em>, <em>»Norwegian Wood«</em> og utallige rock- og folkriff.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisk = mol med ♮6</h5>
            <p>Den store sekst lyser op mol: kul, groovy, lidt håbefuld. <em>»Oye Como Va«</em>, Miles Davis’ <em>»So What«</em> og <em>»Scarborough Fair«</em> lever på den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisk = mol med ♭2</h5>
            <p>Den lave sekund lige over grundtonen høres mørk, spansk og truende ud – flamenco og metalriff elsker den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Naboerne med kun én forskel</h3>
        <p>De fleste forvekslinger sker mellem to kirketonearter som kun skiller sig i én enkelt tone. Hør parrene lige efter hinanden, hver gang med grundtone C:</p>
        <p><strong>Jonisk ↔ Lydisk:</strong> kun kvarten (F eller Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisk</button>
        </div>
        <p><strong>Jonisk ↔ Mixolydisk:</strong> kun septimen (H eller B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolydisk</button>
        </div>
        <p><strong>Æolisk ↔ Dorisk:</strong> kun seksten (As eller A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-æolisk</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisk</button>
        </div>
        <p><strong>Æolisk ↔ Frygisk:</strong> kun sekunden (D eller Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-æolisk</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisk</button>
        </div>

        <h3>Fra lyst til mørkt</h3>
        <p>
          Sorterer man de syv kirketonearter efter hvor mange toner som er sænket sammenlignet med lydisk, får man en stige fra den lyseste til den mørkeste klang: <strong>Lydisk → Jonisk → Mixolydisk → Dorisk → Æolisk → Frygisk → Lokrisk</strong>. Hvert trin mod højre sænker præcis én tone. Lokrisk står helt nederst: Med sin formindskede kvint har den ingen stabil grundakkord og dukker næsten kun op i metal og jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Gå til opslagsværket for kirketonearter →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tip for træning med kirketonearter</h4>
          <ul class="article-steps-list">
            <li><strong>Afgør dur eller mol først:</strong> Tertsen over grundtonen halverer udvalget umiddelbart.</li>
            <li><strong>Aktivér grundtone-drone:</strong> Over en liggende grundtone hører du hver mindste gnidning fra karaktertonen meget tydeligere.</li>
            <li><strong>Nyn grundtonen:</strong> Lyt efter den tone, der giver kirketonearten sit særlige præg. Prøv f.eks. at sammenligne den sjette tone i dorisk og naturlig mol med samme grundtone.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Fylde, kant og luft","subtitle":"Hvordan lydteknikere snakker om frekvenser – og hvad båndene i produktionsøvelserne betyder","tag":"Produktion & mixning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Høre frekvenser</span>
        <h2>Et kart fra 20 Hz til 20 kHz</h2>
        <p class="article-lead">
          I studio siger næsten ingen: »Tilføj 3 dB ved 2,5 kHz, er du venlig.« I stedet hører du: »Guitaren behøver mere bid«, »Mixet er mudret« eller »Giv vokalen lidt luft«. Bag disse billeder ligger ganske præcise frekvensområder. Når du først kender dem, bliver mixetips straks forståelige – og du placerer båndene hurtigere i produktionsøvelserne.
        </p>

        <p>
          Ørerne vores hører groft sæt fra 20 Hz til 20 kHz, og den øvre grænse synker med alderen. Fordi vi opfatter tonehøjde i forhold og ikke lineært, er hver dobling af frekvensen én oktav: 63 → 125 → 250 → 500 Hz er lige store trin for øret, selv om tallene gør stadig større hop.
        </p>

        <div class="article-highlight-box">
          <h4>Lyt dig gennem frekvensspektret</h4>
          <p>En sinustone stiger i store spring fra 63 Hz til 12 kHz. For de yderste bas- og diskantkanterne behøver du gode hovedtelefoner – mobilhøjttalere gengiver dem knapt. Start gerne lavt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinusglidning 63 Hz → 12 kHz</button>
        </div>

        <h3>Båndene og kælenavnene deres</h3>
        <p>Hver knap afspiller først neutral rosa støj og derefter den samme støj med et fremhævet frekvensbånd. Lyt efter forskellen, og beskriv den med dine egne ord.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bas: fundament &amp; tryk</h5>
            <p>Her bor stortrommen, bassen og grundtonerne til dybe instrumenter. Subbas føles mere i kroppen end den høres. For meget: buldrende, rumlende. For lidt: tyndt og slapt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lav mellemtone: varme eller grums</h5>
            <p>Næsten alle instrumenter har energi her, så området hober sig hurtigt op. Lidt lyder varmt og fyldig, for meget lyder mudret eller boksagtig. Her dæmpes det oftest i et mix.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellemtone: krop &amp; kerne</h5>
            <p>Hjertet i guitar, klaver og stemme. For meget lyder nasalt, blikkagtig eller som en telefon; for lidt lyder hult. Dette afgør om et instrument forbliver genkendelig.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Præsens: bid &amp; tydelighed</h5>
            <p>Her er ørerne vores aller mest følsomme. En lille forhøjelse løfter vokal og guitar frem og gør konsonanter klare. For meget bliver fort skarpt, aggressivt og trættende.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskant: glans &amp; luft</h5>
            <p>Rundt 6–8 kHz ligger s-lyde og bækkener (for meget: skarpt og hvislende), og over det ligger glansen og »luften« som gør at en mix lyder åben og rik.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Hvorfor ord i stedet for tal?</h3>
        <p>
          Tal er præcise, ord beskriver hvad du hører. Og hvert frekvenstal er egentlig et område: en bred EQ (som på niveau 1 i EQ-øvelsen) virker over næsten én oktav, mens en kirurgisk EQ (niveau 3) kun rammer en smal stribe. Et ord som »bid« peger altså på et område, ikke ét eksakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Eksperttip – »boost &amp; sweep«:</strong> Hæv et smalt frekvensbånd, og flyt det langsomt gennem frekvensspektret. Hvor hører du den uønskede klang tydeligst? Prøv så at dæmpe netop det område. I EQ-øvelsen træner du denne måde at lytte på.
        </div>

        <h3>Tag vare på ørerne</h3>
        <p>
          Frekvenstræning fungerer bedst ved lav lydstyrke. Når det er højt, træder bas og diskant tydeligere frem, og ørerne bliver fort trætte. Sæt lydstyrken så du stadig kan føre en almindelig samtale ved siden af, og tag en kort pause efter 20–30 minutter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Til opslagsværket Produktion →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor er klaveret stemt lidt falskt med vilje?","subtitle":"Ren og ligesvævende stemning, det pythagoræiske komma og hvad »Sweetened« betyder i tuneren","tag":"Stemning & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemning &amp; akustik</span>
        <h2>Et kompromis du hører hver eneste dag</h2>
        <p class="article-lead">
          Strengt taget er et nystemt klaver ganske lidt ustemt i næsten alle intervaller – og det helt med vilje. Kun sådan går det an at spille i alle 24 dur- og moltonearter på det samme klaviatur. Bag dette ligger et regneproblem som har optaget musikere i over 2 000 år.
        </p>

        <h3>Rene intervaller: enkle talforhold</h3>
        <p>
          I rent stemte intervaller står tonernes frekvenser i enkle forhold til hinanden. For oktaven er forholdet <strong>2 : 1</strong>, for kvinten <strong>3 : 2</strong> og for den store terts <strong>5 : 4</strong>. Nogle af de to toners overtoner falder sammen. Lyt efter, om du kan høre færre svævninger.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Til artiklen »Konsonans &amp; dissonans« →</button>
        </div>

        <h3>Problemet: Tolv kvinter går ikke op</h3>
        <p>
          Stabler man tolv rene kvinter oven på hinanden (C – G – D – A – E – …), havner man tilbage på C, syv oktaver højere. Egentlig. I virkeligheden er kvinttårnet et lille stykke for højt: (3/2)¹² bliver omtrent 129,75, mens syv oktaver er præcis 2⁷ = 128. Denne forskel på rundt 23,5 cent – næsten en kvart halvtone – kaldes <strong>pythagoræisk komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: kommaet</h4>
          <p>Først den almindelige C-en, derefter begge samtidig: C-en i slutningen af tolv rene kvinter (hentet tilbage til udgangsoktaven) sammen med originalen. Svævningen er glippen som må forsvinde et sted i systemet.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original-C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvint-C + original-C</button>
          </div>
        </div>

        <h3>Løsningen: alle halvtoner lige store</h3>
        <p><strong>Ligesvævende stemning</strong> fordeler kommaet retfærdig på alle tolv kvinter. Hver halvtone er præcis lige stor (100 cent). Konsekvenserne:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinter:</strong> kun knap 2 cent for små – praktisk talt rene. Du hører højst en langsom svævning.</li>
          <li><strong>Store tertser:</strong> rundt 14 cent for store. Den som lytter nøje, mærker en hurtig dirren i klangen.</li>
          <li><strong>Til gengæld:</strong> Hver toneart klinger lige bra, og modulering eller transponering er grænseløst mulig.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Lyttetjek: ren mod ligesvævende</h4>
          <p>Læg mærke til den hurtige flagring i den ligesvævende terts – i den rene terts står klangen stille. På kvinterne er forskellen meget mindre.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Ren stor terts (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Ligesvævende stor terts</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Ren kvint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Ligesvævende kvint</button>
          </div>
        </div>

        <h3>Et blik ind i historien</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoræisk (middelalder)</h5>
            <p>Rene kvinter, men meget skarpe tertser – passende til musik som først og fremmest byggede på kvinter og oktaver.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Middeltone (renæssance &amp; tidlig barok)</h5>
            <p>Rene store tertser, men en ubrugelig »ulvekvint«. Fjerne tonearter lød surt og blev undgået.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Veltempereret &amp; ligesvævende</h5>
            <p>Bachs <em>Veltempererede klaver</em> (1722) viste at man kan spille i alle 24 tonearter – stadig med små farveforskeler. Helt ligesvævende stemning slog igennem på 1800-tallet og er standard i dag.</p>
          </div>
        </div>

        <h3>Hvad tuneren har med dette at gøre</h3>
        <ul class="article-steps-list">
          <li><strong>Ligesvævende:</strong> standardindstillingen. Hver streng stemmes til sin ligesvævende tonehøjde.</li>
          <li><strong>Sweetened (guitar, under »Intonation«):</strong> Båndene er sat efter ligesvævende stemning, men når du griber, trækker strengespænding og fingertryk mange toner lidt op. Sweetened-stemningen stemmer derfor de fleste strenge 0,5 til godt 2 cent dybere, mens H-strengen forbliver referencen. Åbn akkorder i første position klinger dermed rundere.</li>
          <li><strong>Railsback-kurven (klaver, under »Spredning«)</strong> Klaverstrenge er stive, så deres overtoner ligger lidt højere end forventet. Derfor stemmer klaverstemmeren ofte de dybe toner lidt dybere og de høje lidt højere. Lyt til, hvordan det påvirker oktaverne.</li>
          <li><strong>Kammertone:</strong> 440 Hz for A er international standard. Mange orkestre stemmer lidt højere til 442 eller 443 Hz, barokensembler ofte dybere til 415 Hz. I tuneren stiller du ind værdien med A-kontrollen.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Åbn tuner →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"At høre jazzvoicings","subtitle":"Hvordan terts og septim præger klangen og når kvinten afgør","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>Én akkord, to beliggenheder</h2>
        <p class="article-lead">En voicing er fordelingen af akkordtonerne på stemmerne. Hør på C7 to gange. Grundtonen C bliver værende i bassen. Hvilken tone vandrer opad?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tæt</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 åben</button>
          <p>Tertsen E hopper én oktav op. Nu ligger den lille septim under tertsen. Den hedder B i dansk og tysk skrivemåde, internationalt B♭.</p>
        </div>
        <h3>Hvad du kan udelade</h3>
        <p>Begge eksempler klarer sig uden kvinten G. Over C hører du allerede på den store terts og den lille septim at det er C7. Hæver du septimen med én halvtone, opstår Cmaj7. Med den store nonen D bliver det Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 uden kvint</button>
        <h3>Når én halvtone afgør</h3>
        <p>I de to næste klange forbliver grundtone, lille terts og lille septim lige. Følg kvinten G mellem de andre toner. I det andet eksemplet synker den med én halvtone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Først den formindskede kvint gør den halvformindskede akkord hørbar.</p>
        </div>
        <p>Øv også på maj9, 7♭9 og 7♯9 under »Akkorder (samklang)« på niveau 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"At høre jazzprogressioner","subtitle":"Fra ii–V–I til turnaround og tritonussubstitution","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>To veje til c-dur</h2>
        <p class="article-lead">Lyt til bassen. Begynder den på D eller F? Begge progressioner fører via G7 tilbage til tonika Cmaj7. Her hører du progressionerne direkte. I øvelsen klinger tonika først som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på det andet trin. Forbindelsen ii7–V7–Imaj7 kaldes kort ii–V–I. F-en fra Dm7 bliver liggende i G7 og synker så én halvtone til E. I det andet eksemplet starter bassen på det fjerde trin.</p>
        </div>
        <h3>I mol</h3>
        <p>Over D hører du nu F, As og C. Den formindskede kvint As gør Dm7 om til en halvformindsket akkord (iiø7). Sammenlign den med Fm7 (iv7). G7 løser sig her op i en enkel c-mol-treklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tilbage til starten</h3>
        <p>Hør progressionen to gange efter hinanden. Den åbne slutning på G7 trækker tilbage til Cmaj7. I det andet eksemplet stiger tertsen i Am7 fra C til Cis. Sådan bliver vi7 til bidominanten A7 (VI7), som presser mod Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Erstat G7 med Des7 (♭II7). Grundtonerne G og Des ligger én tritonus fra hinanden. Begge guide tones H og F fra G7 bliver værende i klangen. I Des7 kaldes H nu Ces. Terts og septim skifter roller. Bassen går i to halvtonetrin fra D via Des til C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfrasering og swing","subtitle":"Akkordtoner, tilnærmelsestoner, synkoper og lige og swingende ottendedele","tag":"Jazz & melodi","render":() => `
      <div class="article-body">
        <h2>Akkordtoner og måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrer sjældent planløst gennem skalaen. Den styrer mod hørbare ankerpunkter i akkorden – især terts og septim. Når et motiv over Cmaj7 lander på den store septim H, hører du umiddelbart den typiske jazzklang.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv over Cmaj7 (måltone H)</button>
          <p>Start med at lytte til den første tone og tjek hvilken akkordtone frasen hviler på.</p>
        </div>
        <h3>Kromatiske tilnærmelsestoner og synkoper</h3>
        <p>Du kan nærme dig en tone i melodien fra en halvtone over eller under. Prøv at spille Fis før G eller Es før E. Lyt også til rytmen. I jazz begynder en betonet tone ofte på »og« mellem to slag og holdes hen over det næste slag. Sådan en synkope giver melodien fremdrift.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope og kromatisk tilnærmelse</button>
        <h3>Frasering over ii–V–I</h3>
        <p>I forbindelsen Dm7 – G7 – Cmaj7 skifter guide tones i halvtonetrin: F-en (septimen i G7) falder direkte ned på E-en (tertsen i Cmaj7). Hvis du følger akkorderne først under diktat, giver mange måltoner sig næsten af sig selv.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Lige frase over ii–V–I</button>
        <h3>Lige ottendedele vs. swing – samme notation, andet spil</h3>
        <p>I jazz bliver swing-ottendedele næsten altid noteret som almindelige, lige ottendedele. Først når man spiller, opstår den typiske lang–kort-følelsen indenfor samme slag. Pauser, bindebuer, taktstreger og akkompagnementet beholder samtidig sin faste metriske plads.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samme frase: lige</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samme frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-melodi alene</button>
          <p><strong>Vigtig for praksis:</strong> 2:1-forholdet som bruges her (som en triol af fjerdedel og ottendedel) er en forenklet øvningsvariant for hørelære. I ægte jazzmusik er swing aldrig et stift gitter – afhængig af tempo, stil og udtryk bliver den lettere, mere afslappet eller skarpere. I diktat noterer du uanset de samme skrevne ottendedele.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonik: Er Fis det samme som Ges?","subtitle":"Én tangent, to navn: hvorfor skrivemåden afslører hvor en tone vil","tag":"Harmoni & notation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoni &amp; notation</span>
        <h2>Én tangent, to navn</h2>
        <p class="article-lead">
          Mellem F og G er der én sort tangent. Tonen kan hedde Fis eller Ges. På et ligesvævende klaver er de to toner <strong>enharmonisk ens</strong>. Når du skriver den samme klang med et andet tonenavn, kaldes det en <strong>enharmonisk omtydning</strong>.
        </p>

        <h3>Disse toner deler samme tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Sorte tangenter:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Det dansk-tyske B hedder internationalt B♭.</li>
          <li><strong>Hvide tangenter</strong> Eis = F, Fes = E, His = C, Ces = H. Et fortegn kan altså også føre til en hvid tangent.</li>
          <li><strong>Dobbelte fortegn:</strong> Fisis (F med dobbeltkryds) = G, Hesses (H med dobbelt-b) = A.</li>
        </ul>

        <h3>Hvorfor ét navn ikke er nok</h3>
        <p>
          Dur- og molskalaer bruger hvert stamtonenavne præcis én gang. d-dur hedder derfor D – E – <strong>Fis</strong> – G – A – H – Cis. Med Ges ville det stået to forskellige G’er i skalaen og ingen F i det hele taget. I des-dur er det omvendt: Des – Es – F – <strong>Ges</strong> – As – B – C. Her ville Fis ødelagt mønsteret.
        </p>
        <p>
          Det samme gælder for akkorder. Treklange bygges af tertser, altså af hver anden stamtone. c-mol skrives C – Es – G. C – Dis – G klinger ens på klaveret, men ser ikke længere ud som en treklang.
        </p>

        <h3>Skrivemåden viser retningen</h3>
        <p>
          Et kryds peger ofte opad, en b ofte nedad: Gis stræber mod A, As mod G. Lyt først til tangenten alene, og derefter i to forskellige sammenhænge.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: Gis eller As?</h4>
          <p>Den midterste akkord indeholder den samme tangent begge gange. I a-mol er den terts i E7 og trækker som ledetone opad mod A. I c-dur er den terts i f-mol og synker nedad mod G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Kun tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Tæl først tonenavnene. Fra F til As er der tre navne, F, G og A. Derfor er F–As en <strong>lille terts</strong>. Fra F til Gis er der kun to navne, F og G. Derfor er F–Gis en <strong>forstørret sekund</strong>. Begge intervaller spænder over tre halvtoner og lyder ens i ligesvævende stemning.
        </p>

        <h3>Én tritonus, to mål</h3>
        <p>
          Særlig spændende bliver det med tritonus. Tangenterne H og F indgår i G7, og – skrevet som Ces og F – også i D♭7. Begge akkorder deler altså sin mest spændingsfyldte kerne, og alligevel løser de sig op til helt forskellige tonearter.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: samme spænding, to opløsninger</h4>
          <p>H – F er en formindsket kvint og trækker sig sammen til C – E. Ces – F er en forstørret kvart og åbner sig ud til B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Kun tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Komponister udnytter sådan dobbelttydighed til at glide overraskende ind i fjerne tonearter. Dette kaldes <strong>enharmonisk modulation</strong>. I jazz erstatter man ofte G7 direkte med D♭7, såkalt <strong>tritonussubstitution</strong>.
        </p>

        <h3>Også tonearter har dobbeltgængere</h3>
        <p>
          fis-dur (6 ♯) og ges-dur (6 ♭) ligger på de samme tangenter og mødes nederst i kvintcirklen. For andre par vinder som regel skrivemåden med færrest fortegn: des-dur (5 ♭) i stedet for cis-dur (7 ♯), h-dur (5 ♯) i stedet for ces-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Til kvintcirklen →</button>
        </div>

        <h3>Klinger det virkelig altid ens?</h3>
        <p>
          På et ligesvævende klaver er Gis og As den samme tangent. Prøv nu at tænke i rene tertser. Går du to rene store tertser op fra C, får du Gis. Går du en ren stor terts ned fra det høje C, får du As. I denne stemning ligger As ca. 41 cent højere end Gis, næsten en halv halvtone.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: ren Gis mod ren As</h4>
          <p>Sammenlign først enkelttonerne. Sammen gnider de tydelig mod hinanden.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Ren Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Ren As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Begge sammen</button>
          </div>
        </div>
        <p>
          Nogle orgler og cembali fra renæssancen og barokken havde derfor delte sorte tangenter. Sangere og strygere tilpasser stadig tonehøjden efter sammenhængen den dag i dag. I melodier rykker en ledetone som Gis ofte endnu nærmere sit mål og bliver højere end As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Til artiklen om stemning →</button>
        </div>

        <h3>Sådan finder du rigtigt skrivemåde</h3>
        <ul class="article-steps-list">
          <li><strong>Tjek tonearten:</strong> Hører tonen hjemme i skalaen, gælder skalaens fortegn.</li>
          <li><strong>Tjek akkorden:</strong> Skriv treklange og firklange så de bygges op af tertser.</li>
          <li><strong>Tjek retningen:</strong> Kromatiske gennemgangstoner skrives almindeligvis med ♯ opad (F – Fis – G) og med ♭ nedad (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Se fortegn i nodesystemet →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Passer tabulaturen?","subtitle":"Fem trin for at tjekke med ørerne om tallene er rigtige","tag":"Praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Passer tabulaturen?</h2>
        <p class="article-lead">Mange tabulaturer på nettet er skrevet af folk, der har lyttet sig frem til tonerne. Nogle rammer præcist, andre indeholder fejl. Her får du fem trin til selv at tjekke en tabulatur.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vores eksempel</h4>
          <p>Sådan står riffet i tabulaturen. Når det spilles, klinger det anderledes på ét sted. Finder du det før du læser videre?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som skrevet</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spillet</span></button>
          </div>
        </div>

        <h3>1. Afklar stemning og capo</h3>
        <p>Se først på starten af tabulaturen. Der står almindeligvis stemningen og hvilket bånd capoen sidder på. Klinger <strong>alt lige langt</strong> for lyst eller for mørkt hos dig, er tallene trolig rigtige og kun capo eller stemning mangler.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme greb, med og uden capo</h4>
          <p>Med capo i 2. bånd klinger hele riffet én heltone lysere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Uden capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo i 2. bånd</span></button>
          </div>
        </div>

        <h3>2. Sammenlign starttonen</h3>
        <p>Spil kun den første tone og syng den. Lyt så til starten af indspillingen. Er det samme tone? Først når starten stemmer, lønner det sig at tjekke resten.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Starttone</span></button>
        </div>

        <h3>3. Lyt med på forløbet</h3>
        <p>Nyn melodien og følg tabulaturen med fingeren. Flytter fingeren sig til en lysere streng eller et højere bånd, går melodien som regel opad. Pas på ved strengeskifte: 5. bånd på A-strengen klinger præcis ens som den løse D-streng.</p>

        <h3>4. Klap rytmen</h3>
        <p>I mange internet-tabs mangler rytmen. Klap den med til indspillingen og sig tallene højt samtidig. Sådan mærker du hvilke toner som er korte.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme tal, anden rytme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vores riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Anden rytme</span></button>
          </div>
        </div>

        <h3>5. Tjek mistenkelige steder enkeltvis</h3>
        <p>Klinger noget surt, spil kun denne tone og den lige før. Prøv derefter ét bånd højere og ét bånd lavere. Ofte drejer det sig ofte kun om ét bånd fejl eller nabostrengen.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Løsningen</h4>
          <p>Den tredje tone var forkert. I tabulaturen står der 2. bånd på A-strengen, men du hørte en tone spillet på 3. bånd.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som skrevet</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spillet</span></button>
          </div>
        </div>

        <h3>Dit greb kan også være anderledes</h3>
        <p>Du kan ofte spille den samme tone flere steder på gribebrættet. Hvis en guitarist i en video bruger et andet greb end det, der står i tabulaturen, kan begge dele være rigtige. Lyt efter, om tonehøjden passer.</p>

        <div class="article-highlight-box">
          <h4>Tabs er ældre end du tror</h4>
          <p>Lutspillere brugte tabulatur for mere end 500 år siden. I 1507 udkom Francesco Spinacinos lutbøger i Venedig. I italiensk tabulatur stod den lyseste streng dengang som regel <strong>nederst</strong>. I Frankrig brugte man <strong>bogstaver</strong> i stedet for tal. Et a betød en løs streng, et b første bånd. I 1536 skrev spanieren Luis de Milán med tal og satte den lyseste streng øverst, som vi gør i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Viden: Tabulatur →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Klaver: fra akkordark til sang","subtitle":"Hvorfor bas i venstre hånd og treklange i højre endnu ikke lyder som sangen","tag":"Klaverspil","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Fra akkordark til sang</h2>
        <p class="article-lead">Du kender akkorderne og spiller bas med venstre hånd og treklange med højre. Hvorfor lyder det stadig anderledes end på indspilningen? Et akkordskema fortæller kun en del af det, musikerne spiller.</p>
        <p>Det som mangler, er hvor bassen er på vej, hvordan tonerne fordeles, rytmen, fyldet og opbygningen. Her kommer de én efter én, lag for lag, hele tiden over de samme fire akkorder.</p>
        <div class="article-highlight-box comping-example">
          <h4>Begge gange står det C, G, Am, F på arket</h4>
          <p>Lyt først til begge versioner. I figuren svarer hver række til én tangent. De høje toner står øverst. Felterne viser, hvornår tonerne klinger. Tryk på en akkord for at høre takten alene.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på arket</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i en sang</span></button>
          </div>
        </div>
        <h3>1. Lyt først: hvem spiller hvad?</h3>
        <p>På indspilningen hører du som regel et helt band. Du har to hænder. Lyt efter det, der kendetegner akkompagnementet, og vælg, hvilke stemmer du selv vil spille.</p>
        <ul class="article-steps-list">
          <li><strong>Bas og stortromme</strong> bliver venstre hånd.</li>
          <li><strong>Lilletromme eller klap</strong> bliver accenter i højre hånd, almindeligvis på 2 og 4.</li>
          <li><strong>Hi-hat eller guitar</strong> bliver bløde toner imellem, ofte spillet med tommelen.</li>
          <li><strong>Strygere og pads</strong> bliver liggende toner og pedal.</li>
          <li><strong>Riffet alle genkender</strong> ligger øverst i højre hånd.</li>
          <li><strong>Vokalen</strong> er ikke din at spille. Du giver den plads.</li>
        </ul>
        <p>Lyt til omkvædet tre gange: én gang kun for bassen, én gang kun for trommerne, og én gang for det du ville nynnet med på. Vælg derfra <strong>én baslinje, én rytme og ét genkendelig kendetegn</strong>. Du behøver sjældent mere.</p>
        <h3>2. Venstre hånd: bassen er på vej et sted</h3>
        <p>Sætter du kun grundtonen på slag 1, får du fire adskilte akkorder. I en sang spiller bassen en linje som binder dem sammen. Det findes tre måder at gøre det på:</p>
        <ul class="article-steps-list">
          <li><strong>Lån rytmen til stortrommen.</strong> En meget almindelig rytme er 1, »og« efter 2, og 3.</li>
          <li><strong>Gå i stedet for at hoppe.</strong> Læg en H i bassen under G-akkorden, så går linjen C, H, A. På et akkordark skrives det G/H (eller G/B).</li>
          <li><strong>Spil en overgangstone lige før skiftet.</strong> Her leder en G fra A til F, og senere fra F tilbage til C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fra grundtoner til en linje</h4>
          <p>Højre hånd gør det samme. Kun venstre hånd ændrer sig.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Kun grundtoner</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Baslinje</span></button>
          </div>
        </div>
        <h3>3. Højre hånd: klang, ikke kun treklange</h3>
        <p>I popsange hører du rene treklange sjældnere end arket giver indtryk af. Tre ting gør forskellen:</p>
        <ul class="article-steps-list">
          <li><strong>Én tone bliver liggende.</strong> Her passer G til alle fire akkorder. Den gør Am til Am7, og uden tertsen A lyder F åbent og vidt (Fsus2).</li>
          <li><strong>Doblede toner udelades.</strong> Hvis H allerede ligger i bassen, behøver du den ikke én gang til i højre hånd.</li>
          <li><strong>Toptonen betyder mest.</strong> Folk hører den som en lille melodi, her C, D, C, C. Hvis den kolliderer med vokalen, find et andet beliggenhed.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Treklange eller åben klang?</h4>
          <p>Baslinjen er den samme. I højre hånd flytter kun tonerne som må flytte sig.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Treklange</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Åben klang</span></button>
          </div>
        </div>
        <h3>4. Begge hænder spiller én groove</h3>
        <p>Dette er ofte den vanskeligste delen. Mange øver højre og venstre hver for sig og sætter dem sammen bagefter. Met groovet opstår først <strong>mellem</strong> hænderne. Del derfor højre hånd: toptonerne falder på slagene, og tommelen spiller blødt imellem. Sammen med bassen giver det jævne ottendedele, som en hi-hat.</p>
        <p>Klap det på et bord først og si: »begge, tommel, top, begge, begge, tommel, top, tommel.« Gå først til tangenterne når det glider af sig selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Holdt eller i groovet?</h4>
          <p>De samme toner, kun fordelt anderledes udover takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Holdte akkorder</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Akkorden kommer tidligere end du tror</h3>
        <p>I mange popsange skifter ikke akkorden på slag 1, men allerede på »og« efter 4. Bassen lander stadig på 1. Denne lille forskydning driver musikken fremover, og uden den kan en sang virke stiv. I figuren viser en stiplet ramme en tone som stadig klinger fra takten før.</p>
        <div class="article-highlight-box comping-example">
          <h4>På slag 1 eller tidlig?</h4>
          <p>Lyt til øjeblikket mellem to takter. Øv det tidlige skift kun ét sted i starten, for eksempel før F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Skifte på slag 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Tidlig skifte</span></button>
          </div>
        </div>
        <h3>6. Spil ind i pauserne</h3>
        <p>Når ingen synger, kan klaveret svare. Tre til fem toner er nok, og den sidste leder ind i næste akkord. I c-dur passer <strong>C, D, E, G og A</strong> over alle fire akkorder. Hvis sangen har et kendt riff, brug det i stedet for et eget fill. Det fortæller folk hvilken sang det er hurtigere end nogle pen akkord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Den fjerde takt svarer</h4>
          <p>Figuren viser takten med filen.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Uden fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Med fill</span></button>
          </div>
        </div>
        <h3>7. Vers og omkvæd er ikke lige</h3>
        <p>Ofte går de samme få akkorderne gennem hele sangen. Alligevel bygger den sig op ved hjælp af fire knapper: hvor mange toner, hvor højt, hvor stærkt og hvor aktiv bassen er.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffet, eller kun toptonerne.</li>
          <li><strong>Vers:</strong> lange bastoner, få toner på toppen, god plads til teksten.</li>
          <li><strong>Før omkvædet:</strong> groovet kommer ind og bliver stærkere. Eller du lægger ind ét slag stilhed.</li>
          <li><strong>Omkvæd:</strong> oktaver i venstre hånd (enkelte bastoner hvis hånden er lille), fulde akkorder i højre, accenter på 2 og 4.</li>
          <li><strong>Sidste vers eller bro:</strong> næsten ingenting én gang til. Det får det sidste omkvæd til at løfte skikkelig.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fire takter vers, fire takter omkvæd</h4>
          <p>Begge delene bruger de samme akkorder og det samme tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Vers, så omkvæd</span></button>
          </div>
        </div>
        <h3>8. Hvilken type sang spiller du?</h3>
        <p>Ikke alle sange har den samme rytme. Behold baslinjen og akkordernes beliggenhed, og variér rytmen. Sangtitlerne giver dig et eksempel på hver spillemåde. Lyttemønstrene er lavet til denne øvelse.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brudte sekstendedele</h4>
          <p>Du hører en jævn rislen, som i »Someone Like You« af Adele. Højre hånd veksler bund, top, midt, top over en lang bastone. Kun den første tone i hver gruppe på fire betones.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brudte sekstendedele</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, to</h4>
          <p>Du hører et kredsende mønster som trækker mod pulsen, som i »Clocks« af Coldplay. Del otte ottendedele i 3 + 3 + 2 og beton toptonen hver gang. Foden fortsætter at trampe jævne fjerdedele.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, to</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade i seks-ottendedels takt</h4>
          <p>Du kan tælle »1 2 3 4 5 6« og vugge på 1 og 4, som i »Hallelujah« af Leonard Cohen. Bassen kommer på 1 og 4, og højre hånd løber op gennem akkorden og ned igen.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade i 6/8</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Guitarsang</h4>
          <p>Originalen bæres mest af guitar. Overfør slagmønsteret i stedet for at holde treklange. Et meget almindelig mønster er »ned, ned op, op ned op«: højre hånd på 1, 2, »og« efter 2, »og« efter 3, 4 og »og« efter 4. På 3 er det intet slag, så venstre hånd fylder ud.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Guitarsang</span></button>
          </div>
        </div>
        <h3>Sådan griber du an en ny sang</h3>
        <ol class="article-steps-list">
          <li><strong>Lyt:</strong> omkvædet tre gange, som over. Marker på arket hvor bassen spiller, og om akkorden skifter på slag 1 eller tidligere.</li>
          <li><strong>Bas:</strong> spil kun baslinjen og nyn melodien.</li>
          <li><strong>Akkordlegging:</strong> find tonen som kan blive liggende, og skriv ned toptonerne.</li>
          <li><strong>Groove:</strong> øv den i loop over kun to akkorder, langsomt, til du kan snakke mens du spiller.</li>
          <li><strong>Sang:</strong> spil hele sangen igennem. Tynd så ud verset, og læg på riff og fills til slut.</li>
        </ol>
        <h3>Når du står fast</h3>
        <ul class="article-steps-list">
          <li><strong>Det bliver for meget på én gang:</strong> tag bort lag i denne rækkefølge: fills, tidlige skifter, tommel. Bassen bliver stående.</li>
          <li><strong>Groovet snubler i skiftet:</strong> øv kun overgangen – sidste slag i én takt og første slag i den næste.</li>
          <li><strong>Det lyder stift:</strong> tjek balancen i lydstyrke. Bassen og toptonerne bærer klangen, mens tommelen knapt skal høres.</li>
          <li><strong>Det lyder mudret:</strong> løft pedalen på hver nye bastone og tryk den ned lige efterpå. Og lavt i venstre hånd spiller du enkeltoner, kvinter eller oktaver i stedet for tætte treklange.</li>
          <li><strong>Alt falder fra hinanden når du synger:</strong> gå ét lag tilbage til begge fungerer sammen.</li>
          <li><strong>Ingen synger:</strong> spil melodien øverst i højre hånd, med én eller to akkordtoner under på slagene. Venstre hånd tager tonerne imellem.</li>
          <li><strong>Det lyder stadig forkert:</strong> stol mere på øret end på arket. Akkordark fra nettet udelader ofte bastoner og hurtige skifter.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Værktøjer: Klaviaturopslag →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Viden: Synge &amp; spille →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: 4-akkordfænomenet →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Hvorfor får vi en ørehænger?","subtitle":"Hvordan gentagelse, forventning og musikalsk hukommelse får en melodi til at gå i ring i hovedet","tag":"Lytning og hukommelse","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytning og hukommelse</span>
        <h2>En evig løkke som din hjerne bygger selv</h2>
        <p class="article-lead">
          Du hører et par takter af en sang i forbifarten. Flere timer senere kører den samme lille stump stadig rundt i hovedet. Musikpsykologer kalder det en <strong>ufrivillig musikalsk forestilling</strong>. Til daglig taler vi om en <strong>ørehænger</strong>. Lyt efter, hvordan <strong>gentagelse</strong>, <strong>forventning</strong> og <strong>musikalsk hukommelse</strong> spiller sammen.
        </p>

        <h3>1. Gentagelse: hvorfor hjernen elsker mønstre</h3>
        <p>
          En ørehænger er næsten aldrig en hel sang, men et kompakt uddrag – som regel et omkvæd eller et kort motiv på to til fire takter. Sådanne små byggeklodser får let plads i arbejdshukommelsen og kan afspilles om og om igen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sangbar kontur:</strong> typiske ørehængere bevæger sig mest i små, lette trin og spring (sekunder og tertser). Øret følger linjen lige uanstrengt som en talt sætning.</li>
          <li><strong>Én tydelig krog:</strong> bliver det for glat, mister vi interessen; bliver det for hoppende, er det svært at huske. En melodi sætter sig bedst når en rolig trinvis linje har <em>ét</em> tydelig spring eller en lille rytmisk forskydning.</li>
          <li><strong>Gentagelse med en lille drej:</strong> når det samme motiv kommer tilbage med det samme – lidt forskudt eller med en ny sluttone –, føles det både kendt og spændende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyt og sammenlign: hvad fester sig lettest?</h4>
          <p>Begge eksempler bruger samme toneart og samme tempo. Det første bygger på et gentog motiv med ét tydelig spring opad; det andet vandrer gennem store spring uden gentagelse:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Fengende løkke (motiv + krog)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: uden gentagelse</button>
          </div>
        </div>

        <h3>2. Forventning: dragsuget i en åben løkke</h3>
        <p>
          Hjernen lytter aldrig kun passivt til musik – den gætter hele tiden ét trin fremover. Den venter på næste pulsslag, næste skalatrin og ikke mindst den harmoniske opløsning tilbage til grundtonen (<strong>tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>En uafsluttet frase kan blive hængende:</strong> Syng en kendt melodi, og stop på ledetonen lige før grundtonen. Kan du høre den sidste tone for dit indre øre? Det minder om <strong>Zeigarnik-effekten</strong>, hvor uafsluttede opgaver bliver ved med at optage os.</li>
          <li><strong>Bygget for at rulle videre:</strong> mange popomkvæd og 4-akkordsløkker lander aldrig helt til ro på en slut-tonika, men leder harmonisk og rytmisk lige tilbage til første takt. Slutningen forbereder starten – en færdig evighedsløkke.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Mærk draget: åben eller færdig?</h4>
          <p>Lyt først til den åbne version: den stopper på ledetonen <strong>H</strong> over dominanten, så dit hoved næsten lægger til den manglende <strong>C</strong>-en selv. Lyt derefter til den samme frase med en rolig afslutning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Åben slut (trækker videre)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lukket slut (kommer til ro)</button>
          </div>
        </div>

        <h3>3. Musikalsk hukommelse: den indre lytteløkke</h3>
        <p>
          Når du gentager et telefonnummer for dig selv, bruger du en del af arbejdshukommelsen, der kaldes den <strong>fonologiske løkke</strong>. Prøv noget lignende med en kort melodi. Kan du høre rytmen og tonerne for dit indre øre, når musikken er holdt op?
        </p>
        <p>
          Her samarbejder lytning og bevægelse tæt: selv stille nynnen i tankerne vækker motoriske områder for stemme, åndedræt og puls. Når en melodi først ligger godt gemt i langtidshukommelsen, dukker den let op når opmærksomheden går på tomgang – mens du børster tænder, går tur, bader eller skal sove.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Almindelige udløsere i hverdagen</h5>
            <p>Et enkelt ord fra sangteksten, en lignende rytme som fodtrin eller blinklys, et kendt sted eller simpelthen rolige rutiner uden meget tankearbejde.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Din fordel i hørelæren</h5>
            <p>Lige denne indre lytteløkke gør <strong>audiation</strong> mulig – at høre intervaller, trin og melodier inde i dig. Får du ørehængere, har du allerede et meget vågent musikalsk hukommelse.</p>
          </div>
        </div>

        <h3>4. Brug ørehængeren – og blive kvit den igen</h3>
        <p>
          I stedet for at irritere dig over en stædig melodi kan du gøre den til en lille lytteøvelse: hvilket spring danner krogen? Ender frasen åbent, eller falder den rolig ned til tonika? Ofte er det nok at lytte nysgerrig for at løse op løkken.
        </p>
        <p>
          Hvis melodien alligevel ikke vil slippe taget, hjælper gerne fire enkle greb:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hør sangen helt til en ægte slut:</strong> giv hjernen opløsningen den venter på. Når sangen afsluttes ordentlig, falder ofte den åben forventningen til ro.</li>
          <li><strong>Giv arbejdshukommelsen en anden opgave:</strong> Læs højt, løs en ordgåde, eller prøv lidt hovedregning. Det kan hjælpe dig med at flytte opmærksomheden væk fra melodien.</li>
          <li><strong>Spil en kort, afrundet melodi:</strong> et enkelt motiv med en tydelig slutkadence kan overskrive det fastlåste klip.</li>
          <li><strong>Ikke tving den bort:</strong> prøver du hårdt at <em>ikke</em> tænke på sangen, tjekker du hele tiden om den stadig er der – og starter løkken igen.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Til melodiguiden →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetisme i øret →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Hvorfor dukker fejlerne mine op igen? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Hvorfor kan dur høres trist ud?","subtitle":"Fire akkorder, tre versioner. Hvad gør tempo og melodi med stemningen?","tag":"Dur og følelser","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytteforsøg</span>
        <h2>Gensyn eller afsked?</h2>
        <p class="article-lead">To personer vinker til hinanden på perronen. Kommer toget ind eller kører det af gårde? Lyt til begge versioner. Hvilken synes du passer til hver scene?</p>

        <div class="article-highlight-box">
          <h3>Hvad ændrer sig anden gang?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Hurtigt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsomt</button>
          </div>
        </div>

        <p>I begge versioner hører du <strong>c-dur, f-dur, g-dur og c-dur igen</strong>. Selv de højeste toner stiger helt ens. Men i B tager det to og en halv gang så lang tid før næste akkord kommer. Syng med på den højeste tone i hver akkord. Mærker du ved den tredje akkord hvor længe du venter på den sidste tone?</p>

        <h3>Hvad fortæller ordet »dur« dig?</h3>
        <p>Spiller du C, E og G samtidig, hører du en C-durtreklang. E ligger en stor terts over C. Det er sådan du genkender dur her. Om musikken virker glad, rolig eller vemodig, afhænger også af <strong>hvordan tonerne bevæger sig</strong>.</p>

        <div class="article-highlight-box">
          <h3>Følg den højeste tone</h3>
          <p>Sammenlign B og C. Begge går lige langsomt. Nyn først den ene linje, så den anden.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Opad</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedad</button>
          </div>
        </div>

        <p>I B stiger overstemmen trinvist op til grundtonen <strong>(G – A – H – C)</strong>. I C falder den <strong>(C – A – G – E)</strong>. De andre stemmer er uændrede. Lyder den faldende linje som et suk? Eller hører du en lettelse?</p>
        <p>Prøv med din egen stemme. Sig »Vi ses« to gange, først hurtigt med stigende tonefald, så langsomt med faldende tonefald. Anden gang hører du måske lidt af vemodet ved at tage farvel. Sådanne kendte tonefald kan vi også høre i en melodi.</p>
        <h3>Tilbage på perronen</h3>
        <p>Spil C igen og forestil dig at den du venter på, endelig går af toget. Lyt så til samme version mens du ser for dig at toget kører af gårde. Ændrer indtrykket sig? Historien du ser for dig, påvirker også hvad du føler.</p>
        <p><strong>Næste gang du hører en sang,</strong> kan du først beskrive stemningen. Lyt så til tempoet og syng med på melodien. Først bagefter tjekker du om slutakkorden er dur eller mol. Sådan kan du skille de to ting fra hinanden, selv når en afsked går i dur.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Tonen som ikke er der","subtitle":"Hvad hører du, hvornår Lauschebär tager bort den dybeste tone?","tag":"Psykoakustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Kan du blive ved med at nynne den samme tone?</h2>
        <p class="article-lead">Lauschebär har blandet fem rene toner til én klang. Anden gang tager han bort den dybeste. Lyt med moderat lydstyrke. Brug gerne hovedtelefoner.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lyt først, så nyn</h3>
          <p>Lyt til klang 1 og nyn tonen som sidder igen i øret. Spil så klang 2. Må du gå op i tonehøjde?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Hvis du kan blive ved med at nynne den samme tone, selv om den anden klang virker tyndere eller lysere, er det især <strong>klangfarven</strong>, der ændrer sig. Hører du flere høje toner på én gang, så lyt til den dybe tone alene, og prøv igen.</p>

        <h3>Hvilken tone mangler?</h3>
        <p>Den dybeste tone i klang 1 svinger 220 gange i sekundet. Det er <strong>grundtonen</strong>, en A på 220 Hz. Over den ligger fire <strong>overtoner</strong> på 440, 660, 880 og 1100 Hz. I klang 2 spiller Lauschebär kun disse fire.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Pluk klang 2 fra hinanden</h3>
          <p>Lyt først til tonen som mangler. Læg mærke til hvor høje de fire overtoner er hver for sig. Hører du den dybe A-en igen når alle fire klinger sammen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alene</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtoner én ad gangen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtoner sammen</button>
          </div>
        </div>

        <h3>Hvor kommer den dybe A-en fra?</h3>
        <p>Forestil dig fire hjul med en rød prik på kanten af hvert hjul. Alle prikker starter øverst. Mens det første hjul går to runder, går de andre præcis tre, fire og fem runder. Nu er alle prikker øverst igen.</p>
        <p>De fire overtoner svinger to, tre, fire og fem gange så hurtigt som grundtonen som mangler. Mønsteret de danner sammen, gentager sig <strong>220 gange i sekundet</strong>. Du kan høre en tonehøjde på 220 Hz selv om appen ikke spiller nogle sinustone med den frekvens. Dette fænomen kaldes <strong>den manglende grundtone</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Er A-en lige dyb nu?</h3>
          <p>Sammenlign klang 2 og 3. Den dybeste tone som spilles, er stadig 440 Hz. Tallene under stregerne viser frekvenserne i hertz. En stiplet streg viser at en tone mangler.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Fire overtoner
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Kun 440 og 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Tager du bort 660 og 1100 Hz, står du igen med to hjul. Når det ene er gået én runde, har det andet gået to. Prikkene er tilbage på toppen på halve tiden. Nu gentager mønsteret sig 440 gange i sekundet. Hvis du hørte den dybe A-en i sted, hører du måske et spring <strong>en oktav op</strong>.</p>
        <h3>Bassen fra mobilhøjttaleren</h3>
        <p>Måske du har lagt mærke til det med en lille højttaler. Den gengiver knapt de dybeste toner i en baslinje, men du kan alligevel nynne med. Ofte er overtonerne nok til at du kan følge bassen.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor genkender jeg ikke intervaller i sange?","subtitle":"Find en stor terts i en melodi og syng tonen som mangler.","tag":"Intervaller i sange","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvor er springet?</h2>
        <p class="article-lead">To toner, et øjeblik til at tænke, og du ved svaret. I en sang er melodien allerede tre toner videre mens du endnu tænker. Prøv nogle måder at finde igen stedet på.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så midt i melodien</h3>
          <p>Lyt til de to fløjtetoner og nyn dem bagefter. Fra C op til E er der fire halvtoner, en <strong>stor terts</strong>. Spil nu melodien med klaver. Løft en finger når du hører fløjten gøre det samme spring.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Kun C og E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fløjte med klaver</button>
          </div>
        </div>

        <h3>Hvorfor er det vanskeligere?</h3>
        <p>I øvelsen ved du allerede hvilke to toner du skal sammenligne. I en sang må du først <strong>følge én stemme</strong> og <strong>vælge to toner som kommer lige efter hinanden</strong> i den stemme. Hvis du går fra en dyb klavertone til fløjten, hører du et helt andet interval.</p>
        <p>Rytmen spiller også ind. I starten havde du tid til at nynne C-en. I melodien kommer E-en kun et kvart sekund efter C-en. Den lange E-en er meget lettere at lægge mærke til. Begynd der.</p>

        <div class="article-highlight-box">
          <h3>Gå én tone tilbage fra den lange tone</h3>
          <p>Lyt til fløjten uden klaver. Syng med på den lange E-en i midten. Lyt igen og tag med den korte tone lige før.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fløjte alene</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Fløjten spiller E – D – <strong>C – E</strong> – F – D – C. Den tredje og fjerde tonen danner den store terts du leder efter.</p>
        </div>

        <h3>Hører du allerede næste tone?</h3>
        <p>Nu stopper fløjten efter C-en. Forestil dig hvordan næste tone klinger, og syng den på »la«. Spil så hele frasen og syng med fløjten mens klaveret spiller til.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Til og med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Tjek med klaver</button>
        </div>

        <h3>Hvordan kan en kendt sang hjælpe?</h3>
        <p>En kendt sang kan hjælpe dig med at huske en terts. Men genkender du også springet uden rytmen og de næste toner? Syng kun springets to toner. Syng dem hurtigt, så langsomt og til sidst fra en anden udgangstone.</p>

        <div class="article-highlight-box">
          <h3>Lyttetest med ny udgangstone</h3>
          <p>Begge melodier begynder med G og F. Lyt til springet fra <strong>andre til tredje tone</strong>. I hvilken melodi går fløjten en stor terts op fra F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodi A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodi B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Svar på lyttetesten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodi B.</strong> Fra F til A er der fire halvtoner, præcis som fra C til E. I melodi A går fløjten fra F til As, kun tre halvtoner op. Det er en lille terts. Syng med på F-en i begge eksempler og læg mærke til hvor langt op du må bagefter.</p>
            </div>
          </details>
        </div>

        <h3>Næste gang du hører en sang</h3>
        <p>Find en lang tone i omkvædet. Spol nogle sekunder tilbage. Syng kun tonen lige før og så den lange tone. Gentag de to toner på »la« uden teksten. Nu har du lavet din egen intervaløvelse af sangen.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Hvor er eneren?","subtitle":"Kom ind midt i groovet og find starten på takten.","tag":"Puls og takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Foden følger pulsen. Hvornår siger du »én«?</h2>
        <p class="article-lead">Du tænder for radioen midt i en sang. Efter få sekunder følger din fod allerede musikkens puls. Prøv at sige »én« på første slag i takten. Hvordan ved du, hvor en ny takt begynder?</p>
        <div class="article-highlight-box">
          <h3>Start midt i takten</h3>
          <p>Følg de lyse, jævne slag på hi-hatten med foden. Klap på det slag, du tror er det første i takten. Du skal klappe på hvert fjerde slag med foden.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Afspil</span></button>
          <p>Begynder klippet på første, andet, tredje eller fjerde slag? Lyt gerne igen, før du tjekker dit svar.</p>
        </div>

        <h3>Hvad instrumenterne fortæller dig</h3>
        <p>Lad <strong>hi-hatten</strong> vise dig pulsen. Der er lige lang tid mellem slagene. I <strong>4/4-takt</strong> tæller du fire slag i hver takt. Vi kalder det første slag for ét-slaget.</p>
        <p>Lyden af <strong>lilletrommen</strong> minder om et kraftigt håndklap. I dette groove spiller den på to og fire. Sig skiftevis »to« og »fire«, hver gang du hører den. Prøv at bytte om på tallene. Begge måder passer til lilletrommen, så du har brug for et holdepunkt mere.</p>
        <p>Lyt nu til den dybe <strong>stortromme</strong>. Den veksler mellem et enkelt slag og to hurtige slag efter hinanden. Hvornår spiller klaveret samtidig med stortrommen?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek groove A og tæl med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Klippet begynder på <strong>andet slag</strong>. Tæl »to – tre og – fire – <strong>én</strong>«. Det andet slag i dobbeltslaget falder på »og« efter tre. Hold pulsen med foden. Først fjerde gang foden rammer gulvet, hører du klaveret sammen med det enkelte slag på stortrommen.</p>
            <p>Nu markerer et lyst slag på en træblok første slag i hver takt. Følg med i tallene, mens du lytter.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Tæl med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspil</span></button>
          </div>
        </details>

        <h3>Er første slag altid det kraftigste?</h3>
        <p>Nej. Ét-slaget har en fast plads i takten, selv når ingen spiller på det. Tæl »én, to, tre, fire« højt. Næste gang siger du kun »én« inde i hovedet og tæller højt igen fra »to«. Hold pulsen med foden hele tiden.</p>

        <div class="article-highlight-box">
          <h3>Prøv uden stortromme på første slag</h3>
          <p>Det næste klip begynder et andet sted i takten. Nu spiller stortrommen kun dobbeltslaget. Klap igen på første slag i hver takt. Hvilket slag begynder klippet på?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Afspil</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek groove B og tæl med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dobbeltslaget afslører <strong>tredje slag</strong>. Tæl »tre og – fire – <strong>én</strong>«. Allerede tredje gang foden rammer gulvet, hører du klaveret. Her begynder den nye takt, selv om stortrommen holder pause.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Tæl med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspil</span></button>
          </div>
        </details>

        <h3>Hvad med næste sang?</h3>
        <p>Følg pulsen med foden, før du begynder at tælle. Lyt efter, hvornår et basmønster gentages, eller en akkord skifter. Prøv at tælle fra én dér. Passer det også næste gang? En jævn puls alene kan passe til flere inddelinger. Lyt efter, hvornår endnu en stemme kommer ind.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Hvordan finder du tonearten på gehør?","subtitle":"Nyn grundtonen og hør forskel på dur og mol","tag":"Find tonearten","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvordan ville du afsluttet melodien?</h2>
        <p class="article-lead">Fløjten og klaveret stopper lige før slutningen. Nyn den tone du synes stykket kan slutte på. Snart kan du sætte navn på den.</p>

        <div class="article-highlight-box">
          <h3>Sammenlign din tone</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi uden slut</button>
          </div>
          <p>Fortsæt med at nynne og spil én tone ad gangen. Hvilken stemmer med din? En oktav højere eller lavere tæller også.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvilken tone giver ro?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fløjten stopper på E. Nynnet du videre på E? Prøv at gå en heltone ned til <strong>D</strong>. Hør hvordan spændingen i klaverstemmen løser sig op. D er <strong>grundtonen</strong> i denne toneart.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Tjek med slutningen</button>
            </div>
          </details>
        </div>

        <h3>Dur eller mol?</h3>
        <p>Nyn den samme grundtone til begge afslutninger. Fløjten lander på D begge gange. Lyt efter den højeste klavertone i den sidste akkord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ d-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-mol</button>
        </div>
        <p>Du hører Fis helt i starten. I afslutningen i <strong>d-dur</strong> kommer den tilbage. I den anden afslutningen går kun Fis en halvtone ned til F. Den store terts over D bliver en lille terts. Slutakkorden skifter farve mens du nynner den samme tone.</p>

        <div class="article-highlight-box">
          <h3>Prøv igen uden hint</h3>
          <p>Fløjten begynder på E. Hvor får du lyst til at slutte? Nyn din sluttone, og find den på et instrument. Lyt så til den første klaverakkord igen. Lyder den som dur eller mol?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Anden melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Vis tonearten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fra Gis, den sidste tone i fløjten, går du en halvtone op til <strong>A</strong>. Klaveret vender tilbage til den første akkord. A, C og E giver <strong>a-mol</strong>. For at få a-dur må du hæve C til Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nyn med på A</button>
            </div>
          </details>
        </div>

        <h3>Prøv med en sang</h3>
        <p>Sæt sangen på pause lige før slutningen af en linje i omkvædet. Nyn tonen du ville afsluttet linjen på. Find den på klaveret, tangent for tangent. Du behøver ikke absolut gehør. Spil en durtreklang og en moltreklang med denne grundtone. Sammenlign dem med stedet der omkvædet falder til ro.</p>
        <p>Prøv et andet sted i sangen. En melodi kan også slutte på tertsen eller kvinten. Selv om du kender alle toner, kan du stadig være i tvivl. c-dur og naturlig a-mol har de samme syv toner. Hvilken tone vil du stadig tilbage til, C eller A?</p>
        <p>Passer begge? Nogle akkordfølger som går i løkke, giver ikke noget klart svar. Og hvis du finder ro på en anden tone i verset end i omkvædet, kan tonearten ha skiftet.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor hører jeg altid kun melodien?","subtitle":"Find igen bas, trommer og klaver når hele bandet spiller.","tag":"Målrettet lytning","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvad nynner du bagefter?</h2>
        <p class="article-lead">Hør på bandet én gang. Når det bliver stille, nynner eller banker du det første du husker.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hele bandet</span><span class="demo-action">Afspil</span></button>
        <p>Var det fire lyse toner som blev stadig dybere? Da fulgte du strygerne. Måske du heller lagde mærke til de hurtige klavertoner eller dunkene fra stortrommen.</p>

        <h3>Én stemme blandt mange</h3>
        <p>Tænk dig at du sidder sammen med venner rundt et fuldt bord. Alle snakker i munden på hinanden. Så hører du dit navn og kan pludselig følge samtalen i den anden enden af bordet.</p>
        <p>Du kan styre opmærksomheden når du lytter til musik også. Toner med ens klangfarve som holder samme tonehøjde eller bevæger sig i små trin, hører du let som én sammenhængende linje. Når du synger med inde i dig, fortsætter du gerne at følge den.</p>
        <p>Hvordan finder du bassen? Giv øret noget at genkende. Lauschebär ber resten af bandet tag en lille pause.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så sammen</h3>
          <p>Vælg ét instrument. Efter to takter begynder det forfra, og resten af bandet spiller med. Bliv ved med at følge det samme instrument. Bassen er ofte nemmere at høre i hovedtelefoner end gennem telefonens højttaler.</p>
          <p><strong>Bas</strong> · Nyn med på de fire dybe toner. Hvilken vej hopper den sidste tone?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, så band</span><span class="demo-action">Afspil</span></button>
          <p><strong>Trommer</strong> · Slå på knæet, når du hører det dybe slag, og klap i hænderne, når du hører det lyse. Kan du blive ved, når resten af bandet kommer med?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trommer, så band</span><span class="demo-action">Afspil</span></button>
          <p><strong>Klaver</strong> · Lad fingrene gå over bordet i takt med de fire første toner. Hører du at næste gruppe starter dybere igen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klaver, så band</span><span class="demo-action">Afspil</span></button>
        </div>

        <h3>Nu uden forspring</h3>
        <p>Her er samme mix som i starten. Følg bassen helt til slut. Går bassen og strygerne i samme retning på den sidste tone?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hør bandet igen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sammenlign de to sidste toner</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bassen hopper <strong>op</strong>. Lige efter går strygerne endnu et trin <strong>ned</strong>. Afspil uddraget to gange og tegn først den ene bevægelse i luften med hånden, så den anden.</p>
          </div>
        </details>

        <h3>Prøv med din yndlingssang</h3>
        <p>Vælg et omkvæd du kan synge med på. Lyt én gang og bank kun rytmen til bassen. Syng med den anden gang. Hvad gør bassen mens du holder en lang tone?</p>
        <p>Retningen på lyden kan også hjælpe dig at finde igen et instrument. I <strong>Stereobillede &amp; panorama</strong> hører du med hovedtelefoner hvor det ligger mellem venstre og højre.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Skalaen som aldrig tager slut","subtitle":"Hør Shepard-skalaen og opdag hvordan tre stemmer danner en endeløs trappe.","tag":"Lydillusion","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvor højt går skalaen?</h2>
        <p class="article-lead">Lauschebär har bygd en trappe af toner. Luk øjnene og flyt hånden lidt for hvert trin. Hvor er hånden når den sidste tone dør ud?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Lydtrappen</span><span class="demo-action">Afspil</span></button>
        <p>Hvor meget højere høres den sidste tone ud end den første? Prøv at anslå afstanden. Et lille trin, en oktav eller måske flere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Kun starten og slutningen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hvor langt kom du?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du er tilbage der du startet. Efter tolv halvtoner hører du præcis samme klang som i starten. I dette eksempel gik du tre runder. Hvis hånden di nu er højt i været, har illusionen virket.</p>
          </div>
        </details>

        <h3>Hvem tager over?</h3>
        <p>Forestil dig tre personer som synger samme melodi. Den første synger dybt, den anden en oktav højere og den tredje endnu en oktav over. Alle tre går opad sammen, en halvtone om gangen.</p>
        <p>Den højeste stemme bliver stadig svagere. Samtidig hører du en svag stemme nedenfra stadig tydeligere. Sådan kan du følge stigningen selv om klangen som helhed holder sig i samme register. Denne illusion kaldes <strong>Shepard-skalaen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lyt til de tre lagene</h3>
          <p>Lauschebär bruger rene sinustoner. Hver søjle svarer til én lyd i øvelsen. Jo højere søjlen er, jo kraftigere er lyden i mixet. Begynd øverst.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Øverst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspil</span></button>
          <p>Tonerne stiger og forsvinder næsten uden at du mærker det. Når slutter du at høre dem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Nederst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspil</span></button>
          <p>Her begynder det i stilhed. Hører du hvordan de dybe toner gradvis træder frem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Midten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspil</span></button>
          <p>Denne stemme er stærkest halvvejs. Den binder sammen de to andre.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Én runde sammen</span><span class="demo-action">Afspil</span></button>
          <p>Til sidst har den nederste stemme samme tonehøjde og styrke som den midterste havde i starten. Den midterste har taget pladsen til den øverste. Nu kan næste runde begynde.</p>
        </div>

        <h3>Går det an at gå ned også?</h3>
        <p>Gå nu ned ad trappen. I hvilken ende skal en stemme gradvist blive svagere, for at du kan blive ved med at høre bevægelsen nedad?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Ned trappen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek retningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Denne gang forsvinder den nederste stemme. En ny kommer ind øverst. Hvis du hører skiftet, kan du prøve at lytte kun til afstanden mellem to påfølgende klange næste gang.</p>
          </div>
        </details>

        <h3>Næste gang du hører på musik</h3>
        <p>Lyt til bassen næste gang du hører en lang stigning før et omkvæd. Går den op med melodien, holder den samme tone, eller begynder den igen længere nede undervejs? Hør partiet to gange og følg en ny stemme anden gang.</p>
        <p>I frekvenstræningen kan du øve med enkeltstående sinustoner på at skille mellem dybe, mellemlyse og lyse toner.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor hører jeg tonen, men bommer når jeg synger?","subtitle":"Hold på en tone i hovedet og nyn den bagefter uden mikrofon","tag":"Træf tonen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hører du stadig tonen når det bliver stille?</h2>
        <p class="article-lead">Vælg en tone som er behagelig at nynne. Lad den klinge ud. Spil den en gang til i hovedet før du nynner den på »mmm«. Du behøver ingen mikrofon til dette forsøg.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lav tone</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Midterste tone</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Høj tone</button>
        </div>
        <p>Bliv ved med at nynne, og tryk på den samme knap igen. Ligger din stemme over eller under tonen, eller rammer du den præcist? Er du i tvivl, så lad stemmen glide lidt opad. Bliver afstanden større, så prøv nedad i stedet.</p>

        <div class="article-highlight-box">
          <h3>Er den anden tone højere eller lavere?</h3>
          <p>Lyt til begge tonepar og afgør om det går op eller ned i hvert par. Kun lyt i første omgang. Spil så hvert par igen og nyn kun den anden tone.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvor ender de to tonepar?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det opad, og i par <strong>B</strong> går det nedad. Begge ender på samme tone. Fortsæt med at nynne den anden tone i A mens du spiller af B. Den første tone i B ligger over din stemme. Har du holdt tonehøjden, rammer den anden tone din stemme præcis.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Sammenlign med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Hvorfor får du til at høre tonen før du klarer at synge den?</h3>
        <p>For at afgøre, hvilken tone der er højest, skal du kunne <strong>sammenligne</strong> to toner. Når du synger efter, skal du også kunne <strong>forestille dig</strong> tonen i stilheden og <strong>sætte ind</strong> i den rigtige tonehøjde. Måske hører du straks, at du begynder for dybt, selv om det tager lidt tid at finde tonen med stemmen.</p>
        <p>Prøv igen. Denne gang nynner du med mens tonen stadig klinger. Tag en kort pause og sæt ind igen når det er stille. Når det går let, kan du vente et ekstra åndedrag før du begynder.</p>

        <h3>Lidt for højt eller en hel oktav op?</h3>
        <p>Begge eksempler begynder med den lave tone fra i sted. Hvor langt op må du med stemmen i hvert eksempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Lille afstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det første eksempel ligger den anden tone mindre end en halvtone højere. Det holder med en lille justering. I det andet hører du tonen <strong>D</strong> to gange. Den høje D-en svinger dobbelt så fort. Tonerne klinger så godt sammen at du kan synge med en hel oktav højere uden at mærke det med det samme.</p>
        <p>Er den lave D-en for lav for dig, kan du bruge den høje D-en som måltone. Nu kan du lytte efter om du må lidt op eller ned, i et beliggenhed som er behagelig for stemmen.</p>

        <h3>Når du kommer ind i omkvædet</h3>
        <p>Spil starten af et omkvæd du kender godt, og sæt på pause lige efter første tone. Spol nogle sekunder tilbage. Nyn tonen svagt før sangstemmen kommer ind. Hvor havner du hvis du prøver igen og synger det første ordet med det samme?</p>
        <p>Vil du ha tilbagemelding via mikrofonen, kan du prøve »<strong>Syng trin</strong>«.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Kodály-metoden","subtitle":"Opbyg indre hørelse med sang, stavelser og håndtegn","tag":"Metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikpædagogik &amp; hørelære</span>
        <h2>Musik tilhører alle – med din egen stemme som første instrument</h2>
        <p class="article-lead">
          <em>»Musik tilhører alle«</em> – den sætning opsummerer den ungarske komponist og musikpædagog <strong>Zoltán Kodálys</strong> (1882–1967) livsværk. Hans tilgang begynder ikke med et instrument eller tørre teoriregler, men med det instrument, du altid har med dig: <strong>din egen stemme</strong>. Først synge og lytte, derefter navngive og læse – sådan vokser den <strong>indre hørelse</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Lytteforsøg: Fra kaldet So–Mi til hele skalaen</h3>
          <p>
            Kodály begynder ikke med alle tolv halvtoner. Udgangspunktet er det mest naturlige interval i børnesange verden over: den faldende lille terts <strong>So–Mi</strong> (i Lauschers øvelser kaldes 5. trin også <strong>Sol–Mi</strong>) – som når man råber <em>»Kuk-kuk!«</em>. Derefter kommer <strong>La</strong> til, så <strong>Do</strong> og <strong>Re</strong>: nu har du den halvtonefri <strong>pentatone skala</strong>. Først når de fem toner sidder sikkert, følger <strong>Fa</strong> og <strong>Ti</strong> med deres halvtonespænding.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (lille terts)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentaton (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Med Fa &amp; Ti (durskala)</button>
          </div>
          <p>
            Nyn <strong>So–Mi</strong> stille efter først. Lyt derefter til, hvor åben og rolig den pentatone skala stadig lyder – og hvordan <strong>Fa</strong> og <strong>Ti</strong> i det fjerde eksempel pludselig giver et tydeligt træk mod Mi og Do.
          </p>
        </div>

        <h3>Fire redskaber, der griber ind i hinanden</h3>
        <p>
          Kodály opfandt ikke alle dele af sin metode fra bunden. Sammen med ungarske lærere og kolleger samlede han gennemprøvede ideer fra hele Europa og flettede dem sammen til én sammenhængende vej fra de første sange til sikker bladlæsning.
        </p>

        <h3>1. Relativ solmisation (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Ideen går tilbage til <em>Guido af Arezzo</em> og engelske <em>Tonic Sol-fa</em> (Sarah Glover og John Curwen): <strong>Do</strong> er altid grundtonen i durtonearten – uanset om et stykke står i c-dur, f-dur eller es-dur. Dit øre lærer hvert trins <strong>rolle</strong> i klangrummet i stedet for isolerede bogstavnavne.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesammenligning: Ny toneart, samme stavelser</h4>
          <p>
            Begge eksempler spiller præcis det samme motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – først med C som Do, derefter med F som Do. Lyt efter fornemmelsen af skalatrinnene i stedet for nodebogstaverne:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv i c-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv i f-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Hvad med mol?</strong> I ungarsk Kodály-undervisning begynder parallelt mol på <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), så stavelserne forbliver de samme mellem parallel dur og mol. I Lauscher bruger solfège som standard <strong>Do-baseret mol</strong> på dansk, tysk og engelsk (<em>Do–Re–Me–Fa–Sol–Le–Te</em> med ♭3, ♭6, ♭7), mens ungarsk, japansk og koreansk bruger <strong>La-baseret mol</strong>. Begge veje træner det samme funktionelle gehør.
        </p>

        <h3>2. Curwens håndtegn</h3>
        <p>
          Udviklet af John Curwen i 1800-tallet og gjort verdenskendt gennem Kodály-undervisningen: Hver stavelse får sin egen håndform i en passende højde foran kroppen. Du ser og mærker direkte, hvor en tone vil hen – ved <strong>Fa</strong> peger tommelfingeren nedad mod Mi, mens pegefingeren ved <strong>Ti</strong> peger opad mod det høje Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Lukket knytnæve i taljehøjde – roligt anker</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flad hånd skråt opad – let løft</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vandret flad hånd – varm og afklaret</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Tommelfinger peger nedad – tydeligt træk mod Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Håndfladen ind mod kroppen – åben og lys</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Blødt hvælvet hånd – mild og svævende</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Pegefinger peger opad – fører mod høje Do</span>
          </div>
        </div>

        <h3>3. Rytmestavelser (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Bygget på det franske system af Aimé Paris og Émile Chevé giver rytmestavelser dig mulighed for at sige rytmer højt, før du regner brøker. Hver varighed får sin egen mundfornemmelse – i ungarsk undervisning siges fjerdedelsnoden <em>tá</em>, en halvnode trækkes ud (<em>ta-a</em>), og en pause mærkes som et stille <em>sh</em> eller åbne hænder.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Fjerdedelsnode (1 slag)</strong>
              <span>Et roligt, jævnt skridt præcis på pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (fjerdedel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — To ottendedelsnoder (2 pr. slag)</strong>
              <span>To friske, lige stavelser inden for ét enkelt pulsslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (ottendedele)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Fire sekstendedelsnoder (4 pr. slag)</strong>
              <span>Fire hurtige, jævne stavelser hen over ét grundslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sekstendedele)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Samlet mønster: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sig stavelserne højt to gange over den faste puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Afspil mønster</button>
          </div>
        </div>

        <h3>4. Oplev først, læs noder bagefter</h3>
        <p>
          Kernen i Kodály-pædagogikken følger en klar tretrinsrække:
        </p>
        <ul class="article-steps-list">
          <li><strong>Forbered:</strong> Du synger, klapper og hører et nyt mønster i enkle sange, længe før det får et fagudtryk.</li>
          <li><strong>Gør bevidst:</strong> Først når dit øre allerede kender klangen, får den sit navn, sit håndtegn og sit skrifttegn.</li>
          <li><strong>Øv og overfør:</strong> Du genkender, læser og synger mønstret i nye melodier – ofte først i forenklet <strong>stavnotation</strong> (nodehalse til rytmen med kun begyndelsesbogstaverne <code>d r m s l</code> nedenunder), før det fulde femlinjede nodesystem kommer til.</li>
        </ul>

        <h3>Folkesange og målet: indre hørelse</h3>
        <p>
          Sammen med <strong>Béla Bartók</strong> indsamlede Kodály tusindvis af folkesange. Han var overbevist om, at enkle melodier formet gennem generationer udgør et musikalsk »modersmål« – det mest naturlige grundlag for korsang, kunstmusik og flerstemmighed. Hans tostemmige sangøvelser uden akkompagnement træner samtidig ren, opmærksom intonation uden støtte fra et klaver.
        </p>
        <p>
          Alt sammen tjener ét mål: <strong>indre hørelse</strong>. Du ser på en melodi og hører den i hovedet – og når musik lyder, tager dens skalatrin og rytmer straks form for dit indre blik.
        </p>

        <h3>Sådan bruger du Kodály-ideen direkte i Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Syng trin:</strong> Nyn den søgte tone stille på dens stavelse, før du trykker på dit svar.</li>
          <li><strong>Rytmehjul med Kodály-stavelser:</strong> Åbn <strong>Rytme &amp; takter</strong>, skift <strong>Rytmehjulet</strong> til <strong>Kodály</strong>, og tal <em>Ta</em>, <em>Ti-ti</em> og alle ni figurer med på den samme faste puls.</li>
          <li><strong>Syng korte vendinger som helhed:</strong> Lyt i melodi- og rytmeøvelser først til hele den lille vending – syng eller klap den indvendigt, før du taster noderne ind.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Til opslagsværket Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Til Rytmehjulet (Kodály-stavelser) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_DA = {"2,1":"<strong>Oktav (2 : 1):</strong> På samme tid som den grønne grundtone svinger to gange, svinger den <strong>orange tone fire gange</strong>. I spor 3 gentager den sammensatte form sig identisk ved hvert stiplede mærke – derfor smelter oktaver næsten sammen til én tone.","3,2":"<strong>Ren kvint (3 : 2):</strong> Mens grundtonen fuldfører 2 lange grønne bølger, tegner den øverste tone præcis <strong>3 orange bølger</strong>. De låser sig rent sammen igen hver anden cyklus – stabilt, åbent og fuldt af kraft.","4,3":"<strong>Ren kvart (4 : 3):</strong> 3 grønne cyklusser falder pænt sammen med 4 orange cyklusser, før hele mønsteret starter i takt igen.","5,4":"<strong>Stor terts (5 : 4):</strong> 4 grønne cyklusser møder 5 orange cyklusser. Spor 3 tegner en blød, rullende bølge – den varme klang bag durakkorder.","6,5":"<strong>Lille terts (6 : 5):</strong> 5 grønne cyklusser mod 6 orange cyklusser – lidt tættere overlapping end stor terts, som giver molharmoni sin inderlige farve.","5,3":"<strong>Stor sekst (5 : 3):</strong> Forholdet 1,67 : 1 – omvendingen af lille terts. Vid, syngende og pænt forankret.","45,32":"<strong>Tritonus (45 : 32):</strong> De orange bølgetoppe falder sjældent sammen med de grønne. Læg mærke til, hvor uregelmæssig kurven i spor 3 ser ud.","16,15":"<strong>Lille sekund (16 : 15):</strong> De to toner har næsten samme frekvens. Læg mærke til, hvordan udsvingene i spor 3 skiftevis vokser og aftager. Det er det, du hører som svævninger."};
const PHYSICS_OVERTONES_DA = [{"num":1,"note":"C2","ratio":"1× · Grundtone","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Oktav","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Ren kvint","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2. oktav","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Stor terts","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Ren kvint","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7× · Naturseptim","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3. oktav","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Stor sekund","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Stor terts","freq":654.1,"special":false},{"num":11,"note":"~F5/Fis*","ratio":"11× · Alpehorn-fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Ren kvint","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_DA = {"cadence":{"tagClass":"tag-sage","tag":"Sådan fungerer det • Kadencer","title":"Sådan fungerer kadencetræningen","lead":"I stedet for at gætte isolerede akkorder hører du en hel firetakters progression i sammenhæng – i både <strong>dur</strong> og <strong>mol</strong> – og genkender den manglende harmoniske funktionen ved spørgsmålstegnet. Du øver også slutningstyper, modulationer, jazzprogressioner og diktat.","sections":"\n      <h3>Finde den manglende akkord (dur og mol)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • Sidste akkord mangler</h5>\n          <p>Takt 1–3 er synlige og etablerer durtonearten. Du hører alle fire takter og bestemmer den manglende akkord for <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • Tilfældig takt (1–4)</h5>\n          <p>Spørgsmålstegnet flytter sig tilfældig til takt 1, 2, 3 eller 4. Selv når takt 1 er skjult, bliver det altid stående en synlig tonika (<strong>I</strong>) som støtte.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Mol • Sidste akkord mangler</h5>\n          <p>De samme lytteopgaver i ægte moltonearter (f.eks. <code>i–iv–V</code>): Hør tre takter med kontekst og vælg den manglende molfunktion i <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Mol • Tilfældig takt (1–4)</h5>\n          <p>Spørgsmålstegnet står et sted i takt 1–4; for tryg orientering bliver det altid mindst én synlig moltonika (<strong>i</strong>) stående i nodesystemet.</p>\n        </div>\n      </div>\n\n      <h3>Sværhedsgrader (dur og mol)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Grundlæggende (I–V / i–V):</strong> De fire grundpilarer: i dur <code>I, IV, V, vi</code>, i mol <code>i, iv, V, VI</code>.</li>\n        <li><strong>Niveau 2 – Diatonisk (ii–vi / ii°–VII):</strong> Flere af toneartens akkorder (i dur inklusive <code>ii</code> og <code>iii</code>; i mol inklusive <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Niveau 3 – Udvidet (V/V og N6)</strong> Ud over <code>V7</code> og bidominanten <code>V/V</code> kan du i mol høre den neapolitanske sekstakkord <code>N6</code>.</li>\n        <li><strong>Niveau 4 – Jazz og tritonus (♭II7 / iiø7):</strong> Fuldt omfang helt op til tritonussubstitution <code>♭II7</code> samt mol-<code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Niveau 5 – Omvendinger (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestem akkord <em>og</em> stilling: sekstakkorder (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsekstakkorder (<code>ii⁶₅</code>, <code>V⁶₅</code>) og kvartsekstforudholdet <code>I⁶₄</code> før dominanten – i firstemmig sats med ført bastemme (mol: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Genkende slutningstyper</h3>\n      <p>Her er takt 3 og 4 skjult. Du bestemmer <strong>hvordan frasen slutter</strong>. <strong>Helslutning</strong> (<code>V → I</code>, fremme i mål), <strong>halvslutning</strong> (<code>… → V</code>, åben), <strong>skuffende slutning</strong> (<code>V → vi</code> eller <code>V → VI</code>, overraskende) og <strong>plagal slutning</strong> (<code>IV → I</code> eller <code>iv → i</code>, som et »amen«). Niveau 1 starter med hel- og halvslutning, mens niveau 4 blander alle fire med omvendinger og kvartsekstforudhold. I mol klinger altid durdominanten med ledetone.</p>\n\n      <h3>Genkende modulation</h3>\n      <p>Fire akkorder befæster udgangstonearten. Fire til fører til en ny toneart. Fra c-dur fører dominanten til g-dur, subdominanten til f-dur og parallelen til a-mol. Fra a-mol er målene e-mol, d-mol og c-dur. De to sidste akkorder bekræfter den nye tonika.</p>\n\n      <h3>Flere øvelser</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kadence og akkorder:</strong> Efter tonika hører du slutningen. Bestem først kadencetypen, derefter akkorderne.</li>\n        <li><strong>Hvilken akkord passer?</strong> Lyt til en kort melodi, og vælg en akkord til hver takt. »Afspil« tager dine akkorder med. Ofte passer flere, og når du har tjekket, kan du høre et andet akkompagnement.</li>\n        <li><strong>Jazzprogressioner:</strong> Hør tonika og derefter akkordfølgen. Fyld ind de manglende akkorder, fra <code>ii–V–I</code> til tritonussubstitution.</li>\n        <li><strong>Akkordfølge-diktat:</strong> Noder firstemmige akkordfølger. I starten holder det med symbolerne, senere kommer stilling, bas og overstemme i tillæg.</li>\n      </ul>\n\n      <h3>Trin eller funktioner?</h3>\n      <p>Over niveaulisten (eller i indstillingerne under »Akkordbetegnelse«) veksler du mellem romertalstrin (<code>I – IV – V</code>) og funktionssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i mol <code>t – s – D</code>). Et sænket tal angiver bastonen (<code>T₃</code> = terts i bassen). Dine fremskridt forbliver uændret.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Styring, Kun lyt og prøve</h4>\n        <p>Øverst i opgavefeltet vælger du <strong>Toneart</strong> og <strong>Tempo (BPM)</strong>. Nedenfor giver <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> og <strong>Akkord igen</strong> dig tryg støtte; til venstre slår <strong>Løkke-knappen</strong> på gentagelse, og til højre starter <strong>Lyt kun</strong> automatisk gennemspilning. Efter en fejl kan du med <strong>Dit valg</strong> og <strong>Facit</strong> høre begge akkorder sammenlignet, og <strong>Hør bastone</strong> spiller kun bassen. I <strong>kategoriprøven</strong> har du ét forsøg per spørgsmål.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Vejledning • Intervaller","title":"Sådan fungerer intervaltræningen","lead":"Her træner du afstanden mellem to toner. Lyt til dem efter hinanden opad eller nedad, samtidig eller over en bordun. De melodiske øvelser begynder på C, og med lidt øvelse skifter udgangstonen. I øvelsen med bordun skifter den fra opgave til opgave. Du kan øve hele akkorder og omvendinger under <strong>Akkorder</strong>.","sections":"\n      <h3>Høre intervaller</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodiske intervaller (opad)</h5>\n          <p>To toner klinger efter hinanden opad: Takt 1 viser udgangstonen (beliggenhed <code>F3–E4</code>), takt 2 spørg efter springet op til den højere måltone.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodiske intervaller (nedad)</h5>\n          <p>To toner klinger efter hinanden nedad: Takt 1 starter på en højere udgangstone (beliggenhed <code>Fis4–F5</code>), takt 2 spørg efter afstanden nedad – en klassisk lytteudfordring! Der måles fra den øverste tone. Dur og mol handler her om intervallernes størrelse, ikke om tonearten: En stor terts under C ligger As.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmoniske intervaller</h5>\n          <p>Begge toner klinger samtidig som en toklang. Du lytter efter sammensmeltning eller friktion – efter rigtigt svar vises begge toner øverst (f.eks. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervaller over bordun (strygere ➔ klaver)</h5>\n          <p>En varm <strong>strygerklang</strong> lægger ud grundtonen som et klangtæppe. Efter en kort forsinkelse spiller <strong>klaveret</strong> den søgte tone over – med de to skyder <strong>Bordun</strong> (standard 50 %) og <strong>Interval</strong> justerer du lydstyrkeforholdet når som helst.</p>\n        </div>\n      </div>\n\n      <h3>Flere øvelser</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonation:</strong> Over en holdt tone klinger en anden. Er den for lav, ren eller for høj?</li>\n        <li><strong>Læs intervaller:</strong> To noder står i nodesystemet. Vælg det rigtige interval.</li>\n        <li><strong>Syng intervaller:</strong> Udgangstonen klinger, og du synger det viste interval. Lauscher lytter via mikrofonen.</li>\n        <li><strong>Spille intervaller:</strong> Spil det viste interval på dit keyboard eller på skærmklaviaturet.</li>\n      </ul>\n\n      <h3>Niveauopbygning: dur, mol, omfang, kromatisk og eget valg</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Begynder (Niveau 1 i dur / mol 1):</strong> Fire tydelige treklangsankre (opad, nedad, samtidig eller over flade): prim (<code>P1</code>), stor terts (<code>M3</code> i dur) eller lille terts (<code>m3</code> i mol), ren kvint (<code>P5</code>) og oktav (<code>P8</code>).</li>\n        <li><strong>Nedre halvdel 1–4 (Niveau 2 i dur / mol 2):</strong> Det nedre tetrakord med 4 intervaller: prim (<code>P1</code>), stor sekund (<code>M2</code>), stor eller lille terts (<code>M3</code> / <code>m3</code>) og ren kvart (<code>P4</code>).</li>\n        <li><strong>Øvre halvdel 5–8 (Niveau 3 i dur / mol 3):</strong> Det øvre tetrakord med 4 intervaller: ren kvint (<code>P5</code>), stor eller lille sekst (<code>M6</code> / <code>m6</code>), stor eller lille septim (<code>M7</code> / <code>m7</code>) og oktav (<code>P8</code>).</li>\n        <li><strong>Alle intervaller 1–8 (Niveau 4 i dur / mol 4):</strong> Alle de 8 diatoniske intervaller fra udgangstonen til oktaven i dur eller naturlig mol.</li>\n        <li><strong>Efter omfang:</strong> Fast udvalg uden prim, som i mange prøver: først op til kvinten, så op til oktaven, til slut med tritonus.</li>\n        <li><strong>Niveau 5 – Kromatisk:</strong> Alle 15 intervaller fra prim op til stor none (<code>M9</code>) inklusive samtlige små/store intervaller og tritonus (<code>TT</code>).</li>\n        <li><strong>Fri toneart og kirketonearter (Egen intervaltræning):</strong> Vælg en fast <strong>grundtone</strong> (<code>C</code> til <code>H</code>) eller <strong>Tilfældig</strong>, en <strong>skala eller kirketoneart</strong> (<em>dur/jonisk</em>, <em>naturlig/harmonisk/melodisk mol</em>, <em>dorisk</em>, <em>frygisk</em>, <em>lydisk</em>, <em>mixolydisk</em>, <em>lokrisk</em>, <em>kromatisk</em>), <strong>omfang</strong> (<em>Begynder</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) eller sæt sammen 2 til 8 intervaller selv – fra prim op til stor desim (<code>M10</code>). Grundtone, skala og omfang kan også byttes direkte i øvelsen via mærket øverst til højre.</li>\n      </ul>\n\n      <h3>Sådan fungerer intervalforkortelserne</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bogstav = kvalitet (ren, stor, lille), tal = tonetrin (<code>1</code>–<code>9</code>):</strong> Tallet tæller stamtonerne fra start- til måltone (f.eks. <code>1</code> = prim, <code>2</code> = sekund, <code>3</code> = terts, … til <code>9</code> = none). Bogstaven angiver den nøjagtige størrelse i halvtoner.</li>\n        <li><strong><code>P</code> = Ren (eng. Perfect):</strong> Gælder prim (<code>P1</code>), kvart (<code>P4</code>), kvint (<code>P5</code>) og oktav (<code>P8</code>). Disse afstande findes ikke som »stor« eller »lille« – de smelter akustisk sammen med åben og stabil klarhed.</li>\n        <li><strong><code>M</code> og <code>m</code> (International) eller <code>G</code> og <code>k</code> (Tysk):</strong> Bruges ved sekund (<code>2</code>), terts (<code>3</code>), sekst (<code>6</code>), septim (<code>7</code>) og none (<code>9</code>):<br>\n          – <strong>Stor bogstav <code>M</code></strong> (<em>Major</em>, tysk <strong><code>G</code></strong> = <em>Groß</em>) markerer den større, lysere varianten (f.eks. <code>M3</code> / <code>G3</code> = stor terts, 4 halvtoner).<br>\n          – <strong>Lille bogstav <code>m</code></strong> (<em>minor</em>, tysk <strong><code>k</code></strong> = <em>klein</em>) ligger præcis <strong>1 halvtone trangere</strong> og klinger blødere eller mere spændt (f.eks. <code>m3</code> / <code>k3</code> = lille terts, 3 halvtoner). Vær specielt opmærksom på lille <code>m</code> mod stor <code>M</code> i international skrivemåde!</li>\n        <li><strong><code>TT</code> = Tritonus:</strong> Det karakteristiske 6-halvtonespring præcis mellem kvart (<code>P4</code>) og kvint (<code>P5</code>).</li>\n      </ul>\n      <p><em>Bytte skrivemåde:</em> I <strong>App-indstillinger → Musikalsk skrivemåde → Intervalnavn</strong> kan du når som helst vælge mellem <strong>International (P / M / m)</strong> og <strong>Tysk (P / G / k)</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Synge med, sammenligne og prøve</h4>\n        <p>Knappen <strong>Syng med</strong> øverst (med valgfri nynnepause) hjælper din stemme at kende afstanden. Nedenfor spiller <strong>Udgangstone</strong> altid starttonen igen; efter en fejl spiller <strong>Dit valg</strong> og <strong>Facit</strong> begge intervaller fra præcis den samme udgangstone og i samme retning. Med <strong>Løkke</strong> gentager du opgaven i det uendelige (<strong>Auto-næste</strong> i indstillingerne går lige til næste ved træf), med <strong>Lyt kun</strong> går gennemgangen passivt med facit – og <strong>kategoriprøven</strong> findes for dur, mol, begge blandet, kromatisk, efter omfang og for din egen toneart.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Vejledning • Akkorder","title":"Sådan fungerer akkordtræningen","lead":"Lyt til akkordens toner først én ad gangen, opad eller nedad, og derefter samtidig. Kan du høre, hvilken akkordtone der ligger i bassen?","sections":"\n      <h3>Øvelserne</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkord-arpeggio (opad ↗)</h5>\n          <p>Akkordtonerne klinger efter hinanden nedenfra og op. Sådan hører du tertser, kvinter og septimer krystalklart – efter rigtigt svar samler appen akkorden til en kort fuld samklang.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akkord-arpeggio (nedad ↘)</h5>\n          <p>Akkorden ruller nedad fra top til bund. Ideelt for at genkende akkordstrukturer også mod almindelig læseretning – efter løsningen klinger hele akkorden samtidig.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkorder (samklang)</h5>\n          <p>Tre til fem toner klinger samtidig som én farve. Du lytter efter helhedspræget – efter rigtigt svar folder et arpeggio ud alle enkelttoner tydelig (f.eks. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordomvendinger</h5>\n          <p>Lyt til den dybeste tone. Er det grundtonen, er akkorden i grundstilling (<code>Bas: 1</code>). Med tertsen i bassen hører du 1. omvending (<code>Bas: 3</code>), med kvinten 2. omvending (<code>Bas: 5</code>) og med septimen 3. omvending (<code>Bas: 7</code>). Bassen bliver i mellemregistret. Lyt til dens forhold til de andre toner.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkordtype + stilling</h5>\n          <p>Bestem begge dele samtidig: Tryk på akkordtypen og stillingen i valgfri rækkefølge – svaret vurderes så snart begge er valgt. Umulige kombinationer som treklang + 3. omvending er spærret; efter en fejl forbliver den rigtige del valgt.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazz-voicings</h5>\n          <p>Hør terts, septim og tilføjede toner i vekslende beliggenheder og bestem akkordtypen.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Spil akkorder</h5>\n          <p>Spil den viste akkord på dit keyboard eller på skærmklaviaturet, senere også med omvendinger og septimakkorder.</p>\n        </div>\n      </div>\n\n      <h3>Sværhedsgrader: Akkordtyper</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Indgang – dur eller mol:</strong> Kun disse to klangfarver, lys eller blød. Ideelt før formindsket og forstørret kommer til.</li>\n        <li><strong>Niveau 1 – Enkle treklange:</strong> De fire grundfarver dur (<code>maj</code>), mol (<code>m</code>), formindsket (<code>dim</code>) og forstørret (<code>aug</code>).</li>\n        <li><strong>Niveau 2 – Septim og sus:</strong> I tillæg kvartforudhold (<code>sus4</code>), dominantseptimakkord (<code>7</code>), stor septimakkord (<code>maj7</code>) og molseptimakkord (<code>m7</code>).</li>\n        <li><strong>Niveau 3 – Udvidede firklange:</strong> Med <code>sus2</code>, halvformindsket (<code>m7♭5</code>), helformindsket (<code>°7</code>) og mol-major-7 (<code>m(maj7)</code>).</li>\n        <li><strong>Niveau 4 – Jazz og tilføjede toner:</strong> Alle 15 akkordtyperne helt op til farverige jazzspændinger som <code>maj9</code>, <code>7♭9</code> og <code>7♯9</code>.</li>\n        <li><strong>Niveau 5 – Eksamensnær firstemmig:</strong> Dur, mol, forstørret, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> samt dur og mol med stor sekst (<code>6</code>, <code>m6</code>, sixte ajoutée) – i grundstilling, firstemmig i tæt beliggenhed mellem g og c³.</li>\n      </ul>\n\n      <h3>Sværhedsgrader: Akkordomvendinger</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Durtreklang (3):</strong> Grundstilling (<code>Bas: 1</code>), sekstakkord / 1. omvending (<code>Bas: 3</code>) og kvartsekstakkord / 2. omvending (<code>Bas: 5</code>).</li>\n        <li><strong>Niveau 2 – Dur og mol (3):</strong> Alle tre stillinger med både lyse dur- og bløde moltreklange.</li>\n        <li><strong>Niveau 3 – Septimakkorder (4):</strong> Firstemmige septimakkorder (<code>7</code>, <code>maj7</code>, <code>m7</code>) inklusive 3. omvending med septimen i bassen (<code>Bas: 7</code>).</li>\n        <li><strong>Niveau 4 – Dur, mol og formindsket (3):</strong> Nu også den formindskede treklang. Forstørret er udelad med hensigt: omvendingerne dens klinger som andre forstørrede treklange i grundstilling.</li>\n        <li><strong>Niveau 5 – Firstemmig, tæt beliggenhed:</strong> Bas plus tre overstemmer indenfor én oktav; bastonen dobles.</li>\n        <li><strong>Niveau 6 – Firstemmig, spredt beliggenhed:</strong> Overstemmerne er spredt over mere end én oktav – som i korsats.</li>\n      </ul>\n\n      <h3>Sværhedsgrader: Akkordtype + stilling</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Treklange:</strong> Dur, mol og formindsket i grundstilling, 1. eller 2. omvending.</li>\n        <li><strong>Niveau 2 – Treklange firstemmig:</strong> De samme akkorder i tæt og spredt beliggenhed.</li>\n        <li><strong>Niveau 3 – Septimakkorder:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> og <code>ø7</code> inklusive 3. omvending.</li>\n        <li><strong>Niveau 4 – Tre- og firklange:</strong> Alle syv akkordtyper blandet, i tæt og spredt beliggenhed.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tip til din øverunde</h4>\n        <p>Knappen <strong>Grundtone</strong> spiller når som helst grundtonen til den aktuelle opgave; efter et fejlforsøg hører du med <strong>Dit valg</strong> og <strong>Facit</strong> begge akkorder på samme grundtone, og ved omvendinger isolerer <strong>Hør bastone</strong> i tillæg den dybeste stemme. Brug også <strong>Løkke</strong>, <strong>Lyt kun</strong> og <strong>kategoriprøven</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Vejledning • Melodier","title":"Sådan fungerer meloditræningen","lead":"Her kobler du solfège-dit øre med ægte taktfølelse lige i nodesystemet: Efter en kort kadence og én takt indtælling hører du en frase og løser den tone for tone. I tillæg kommer øvelser i at sammenligne fraser, lytte ud enkeltstemmer og synge.","sections":"\n      <h3>Løse melodier efter øret</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadence, indtælling og ægte nodesystem:</strong> En referencekadence (i dur <code>I – vi – IV – V</code>, i mol <code>i – VI – iv – V</code>) stiller øret ind på tonearten. Efter 1 takt indtælling klinger en kort frase, synlig som nodebillede i nodesystemet med 5 linjer.</li>\n        <li><strong>2. Valgbare melodistiler:</strong> På valgskærmen vælger du mellem <strong>Rytmisk melodi</strong> (nodeværdierne står allerede i systemet, fokus på tonehøjde), <strong>Kombidiktat</strong> (løs både tonehøjde på klaviaturet <em>og</em> nodeværdi <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> nedenfor i valgfri rækkefølge) og <strong>Jævn (basis)</strong> (rolige halvnoder til at begynde med).</li>\n        <li><strong>3. Løs trin for trin i nodebilledet:</strong> Så snart en tone er løst, dukker <strong>solfège-stavelsen</strong> (eller trinnummeret <code>1–7</code>) op lige under noden, og fokus flytter sig videre til næste spørgsmålstegn.</li>\n        <li><strong>4. Gentag og tryk på enkelttoner:</strong> Med <strong>▶ Afspil</strong> hører du hele frasen igen uden at miste fremgang. <strong>Tone igen</strong> (eller at trykke på en allerede løst/aktiv node i systemet) spiller kun denne tone med en kort forhåndspuls.</li>\n      </ul>\n\n      <h3>Niveauer, tonearter og styring</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Do–Fa:</strong> Korte fraser fra det nedre tetrakord (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Niveau 2 – Sol–Do:</strong> Korte fraser fra det øvre område op til oktaven (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Niveau 3 – Hel toneart:</strong> Alle syv solfège-trin (<code>Do</code> til <code>Do</code>).</li>\n        <li><strong>Niveau 4 – Harmonisk mol:</strong> Molskalaen med forhøjet 7. trin som ledetone (<code>Ti</code>).</li>\n        <li><strong>Niveau 5 og 6 – Lange fraser:</strong> Flere toner og treklangsspring, først i dur, så i harmonisk mol.</li>\n        <li><strong>Toneart og omfang:</strong> Over niveaulisten vælger du <strong>c-dur / c-mol</strong> eller <strong>Tilfældige tonearter</strong>, og <strong>1 oktav</strong> eller <strong>Flere oktaver</strong>. Fremgangen tælles separat for hver kombination. »Også øvet« nævner ved hvert niveau de andre kombinationer du allerede kan.</li>\n        <li><strong>Hjælpere:</strong> Øverst styrer du <strong>Toneart</strong>, <strong>Puls: Til/Fra</strong> og <strong>Tempo (BPM)</strong>; nederst ligger <strong>Tonika (Do)</strong>, <strong>Auto-næste</strong> (til venstre), <strong>Lyt kun</strong> og <strong>kategoriprøven</strong>.</li>\n      </ul>\n\n      <h3>Sammenligne og beskrive melodier</h3>\n      <p><strong>Fejllytning:</strong> Sammenlign A med B. På niveau 3 danner to og to slag én takt. På niveau 5 hører du kun én version. Tæl noderne fra venstre og find den fejle tone.</p>\n      <p><strong>Musikalske kendetegn:</strong> Bliver frasen stærkere eller svagere? Læg mærke til mellemrum ved artikulation og afstanden mellem toneanslagene ved tempo. Tertsen over slut-tonen hjælper dig at skille dur og mol.</p>\n\n      <h3>Flerstemmig, jazz og sang</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkend stemmer:</strong> Flere stemmer klinger sammen. Vælg nodebilledet for den angivne stemme.</li>\n        <li><strong>To lyttespørgsmål:</strong> Lyt til en frase, og besvar begge spørgsmål, før du tjekker dine svar.</li>\n        <li><strong>Jazzfraser:</strong> Korte jazzmotiver, fra genkendelse og udfyldning til swingdiktat.</li>\n        <li><strong>Synge efter én stemme:</strong> Hør flere stemmer og syng den søgte alene bagefter. Kun tonefølgen tæller.</li>\n        <li><strong>Syng melodier:</strong> Lauscher spiller en kort melodi, og du synger den efter. Via mikrofonen får du tilbagemelding på hver tone.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Vejledning • Solfège","title":"Sådan fungerer solfège-træningen","lead":"Solfège træner det relative gehør i dur og mol: Du lærer at genkende hvert skalatrin (Do–Ti eller Do–Re–Me–Fa–Sol–Le–Te eller trintal) på sin typiske spænding og opløsningstrang indenfor en toneart.","sections":"\n      <h3>Forløbet i hver enkelt opgave</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kontekstkadence:</strong> Til at begynde med klinger en referencekadence i valgt tempo – i dur <code>I – vi – IV – V</code>, i mol <code>i – VI – iv – V</code> – så dit øre stiller sig trygt ind på tonearten.</li>\n        <li><strong>2. Søgt enkelttone:</strong> Efter en tydelig pause hører du præcis ét trin fra det aktive toneområde.</li>\n        <li><strong>3. Svar på klaviaturet:</strong> Kun de aktive toner i den aktuelle øvelse har markering (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mol: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller valgfrit <em>trintal</em>), rammet ind af én kanttangent på hver side; inaktive tangenter er nedtonet.</li>\n        <li><strong>4. Tilbagemelding og opløsning:</strong> En fejl tangent markeres stille som fejl, så din indre forestilling om tonen holder sig stabil. Ved den rigtige tangent lyser den op og spiller automatisk opløsningen tilbage til tonika (<code>Do–Fa</code> nedad, <code>Sol–Ti/Te</code> opad).</li>\n      </ul>\n\n      <h3>Syng trin</h3>\n      <p>Her synger du selv: Efter kadencen vises et skalatrin, og du rammer det med stemmen. Lauscher lytter via mikrofonen.</p>\n\n      <h3>Dur, mol og egen toneart (niveauopbygning)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 og 2 – Skalahalvdele (4 toner hver):</strong> Blød start med kun 4 aktive tangenter: først den nedre halvdel <code>Do–Fa</code>, så den øvre halvdel <code>Sol–Do</code> i fast grundtoneart (<code>c-dur</code> eller <code>c-mol</code>).</li>\n        <li><strong>Niveau 3 og 4 – Hel skala (1 oktav):</strong> Alle 7 trin i <code>c-dur</code> / <code>c-mol</code> (niveau 3) eller i en tilfældig valgt anden toneart for hele øvepasset (niveau 4).</li>\n        <li><strong>Niveau 5 og 6 – Flere oktaver:</strong> Måltonen hopper også til dybere eller højere oktaver – fast i <code>c-dur</code> / <code>c-mol</code> (niveau 5) eller i en fast tilfældig toneart (niveau 6).</li>\n        <li><strong>Niveau 7 og 8 – Toneartsskifte:</strong> Efter hvert rigtigt svar skifter tonearten igen – først indenfor én oktav (niveau 7), så over flere oktaver (niveau 8).</li>\n        <li><strong>Komplet i dur og mol:</strong> Alle niveauer står spejlvendt klare for både dur og naturlig mol.</li>\n        <li><strong>Egen toneart (dur og mol):</strong> Vælg tonekøn (dur/mol), valgfri toneart (alle 12 eller tilfældig), toneområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Hel toneart</code>) og oktavleje frit – før start eller når som helst direkte via det klikbare mærke øverst til højre i øvelsen.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hjælpemidler, synge med, skrivemåde og prøve</h4>\n        <p>Øverst inviterer <strong>Syng med</strong> (valgfrit med nynnepause) til at synge efter tilbage til Do; lige ved siden af justerer du <strong>Tempo (BPM)</strong>. Over klaviaturet ligger <strong>toneartsknappen</strong> (spiller dur- eller mol-tonikaakkorden), <strong>Tonika (Do)</strong> og <strong>Tone igen</strong> klare. Nedenfor gentager <strong>Løkke-knappen</strong> måltonen hvert 3. sekund, og <strong>Lyt kun</strong> løser automatisk med opløsning. Mellem <strong>stavelser</strong> og <strong>trintal</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) samt <strong>Auto-næste</strong> veksler du i <strong>App-indstillinger</strong> – og <strong>kategoriprøven</strong> tester dur, mol, halvdele, dur og mol vekselvis samt din egen toneart.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Vejledning • Rytme","title":"Sådan fungerer rytmetræningen","lead":"Træn puls og taktfølelse, rytmediktat, klap efter gehør og fra noder samt groove-timing – overskuelig noteret på et énlinjet nodesystem og styrbart med tempo (BPM).","sections":"\n      <h3>Øvelserne i oversigt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkende taktart og metrum:</strong> Hør to takter percussion (med betonet <code>1</code>) og skeln mellem <code>4/4</code> og <code>3/4</code> (niveau 1), <code>2/4</code> og <code>6/8</code> (niveau 2) samt odde taktarter <code>5/4</code> og <code>7/8</code> (niveau 3). Nedenfor giver <strong>Fjerdedelspuls</strong> altid grundmetrumet.</li>\n        <li><strong>Rytmediktat:</strong> Efter 1 takt indtælling klinger en rytme på clave. Op til niveau 4 løser du et mønster slag for slag, fra fjerdedele, ottendedele og pauser via offbeats og trioler til sekstendedele og synkoper. Fra niveau 5 hører du flere takter og vælger det rigtige nodebillede for hver af dem. Her hjælper <strong>Metronom (1–4)</strong>, <strong>Slag igen</strong> eller <strong>Takt igen</strong> og <strong>Auto-næste</strong> dig.</li>\n        <li><strong>Puls og ekko:</strong> Klap med i pulsen til alle felter er fulde. Senere bestemmer du også taktarten eller klapper to takter efter.</li>\n        <li><strong>Klap efter gehør:</strong> Du hører indtælling og mønster og klapper rytmen efter på <strong>Tryk-Pad</strong> (eller <code>mellemrumstasten</code>). <strong>Klik: Til/Fra</strong> og <strong>Afspil</strong> hjælper dig; på niveau 4 (<em>Blindflyvning</em>) stilner klikket under din runde.</li>\n        <li><strong>Klap fra noder:</strong> Her falder afspilningen bort. Du læser rytmen direkte fra nodesystemet og klapper den til metronomen efter 1 takt indtælling (niveau 4: <em>Uden metronom</em>).</li>\n        <li><strong>Tidslinje:</strong> Efter klapen ser du for hvert slag om det var <code>præcis</code>, <code>nær</code>, <code>bommet</code> eller <code>for meget</code>.</li>\n        <li><strong>Groove, accenter og mikrotiming:</strong> Niveau 1 skiller mellem <em>groovestiler</em> (march, backbeat, synkope, swing, 3 mod 2), niveau 2 finder koklokke-<em>offbeat-accenten</em> (<code>1</code>–<code>4+</code>), niveau 3 træner <em>mikrotiming (±55 ms)</em> og niveau 4 <em>professionel-timing (±28 ms)</em> (for tidlig, præcis »in the pocket« eller laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tip til øvning og kategoriprøve</h4>\n        <p>Start med <strong>Tryk-Pad</strong> med <strong>Klik</strong> slået på rundt 80–95 BPM og slå på <strong>Auto-næste</strong> nederst til venstre ved behov. Når den indre puls din sidder, test dig i <strong>Blindflyvning</strong>, i <strong>Klap fra noder uden metronom</strong>, i <strong>Lyt kun</strong> eller i <strong>kategoriprøven</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Vejledning • Produktion og mixning","title":"Sådan fungerer produktions- og mixetræningen","lead":"Træn studioøret fra grunden af og helt ind i bandmixet: rene sinustoner og rosa støj-EQ samt stereobillede, EQ-boost/cut, lydstyrkebalance, klangdybde og kompression på ægte flerspors-grooves.","sections":"\n      <h3>Øvelserne</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkende frekvenser (sinustone):</strong> Hør en niveautilpasset sinustone mellem subbas (<code>63 Hz</code>) og luftig diskant (<code>12 kHz</code>) over <strong>5 bånd</strong>, <strong>8 oktavbånd</strong> eller <strong>12 bånd</strong> og placer den rigtige. Med <strong>»Ref: 1 kHz«</strong> kalibrerer du øret igen når som helst.</li>\n        <li><strong>EQ i rosa støj</strong> I <strong>fri træning</strong> hører du rosa støj med et fremhævet frekvensbånd. På niveau 1 er båndet bredt (<code>+10 dB / Q 1,6</code>), på niveau 2 er det en oktav bredt (<code>+8,5 dB / Q 2,6</code>), og på niveau 3 er det smalt (<code>+7 dB / Q 4,2</code>). Vælg <strong>Neutral</strong> eller <strong>»Hør neutral«</strong> for at sammenligne med den ubehandlede støj. I <strong>Lyt kun</strong> hører du først kortvarigt <em>neutral støj</em> og derefter <em>støjen med EQ</em>. Efter en kort pause viser appen frekvensbåndet.</li>\n        <li><strong>Stereobillede &amp; panorama:</strong> Hør korte flerspors bandarrangementer (f.eks. <em>Soul-Funk, Akustisk Pop, Jazz-Bossa, Chamber-Pop</em>) og find hvor målinstrumentet står fra venstre til højre: <strong>Niveau 1</strong> spørg om <strong>5 soner</strong> (<code>L 100 %</code> til <code>R 100 %</code>), <strong>Niveau 2</strong> finjusterer til <strong>7 nuancer</strong>, <strong>Niveau 3</strong> bruger en <strong>trinløs skyder</strong> (<code>±15 %</code> tolerance) og <strong>Niveau 4</strong> lader dig placere <strong>3 instrumenter samtidig</strong> på scenen. <strong>Kontinuerlig løkke (loop)</strong> er aktiv automatisk; med <strong>»L / R-test«</strong> tjekker du hovedtelefonsiderne, og efter løsningen viser <strong>halvcirkelscenen</strong> samt <strong>»Fuldt mix« / »Solo«</strong> hele mixet.</li>\n        <li><strong>EQ i bandmix (Boost &amp; Cut):</strong> Hør parametriske EQ-indgreb lige på hele bandmixet eller på et enkeltspor – fra <strong>5 hovedbånd (+Boost)</strong> via <strong>Boost &amp; Cut</strong> og <strong>7 bånd</strong> til <strong>Enkeltspor i mix</strong> (med direkte A/B-skifter mod <strong>Neutral</strong> og solo-sammenligning efter løsningen).</li>\n        <li><strong>Lydstyrkebalance:</strong> Vurder niveauafvigelse for et instrument i <strong>5 eller 7 dB-soner</strong>, eller træk på <strong>niveau 3 og 4</strong> ét eller to instrumenter med <strong>live-fadere</strong> præcis ind i den afbalancerede referencemix (<code>±1,5 dB</code> tolerance).</li>\n        <li><strong>Klangdybde &amp; rum:</strong> Hør den tredje dimension i mixet – hvor nær eller dybt et instrument står i rummet (<strong>3 eller 4 dybdelag</strong>), skeln mellem <strong>rumstørrelser</strong> (<em>Tør · Lidt rum · Plate · Stor sal</em>) og placer på <strong>niveau 4</strong> <strong>3 instrumenter</strong> fra foran til bag i rummet.</li>\n        <li><strong>Kompression &amp; dynamik:</strong> Træn dynamiklytning uden lydstyrketrick (med automatisk niveauudjævnning): genkend den komprimerede mix i <strong>A/B-sammenligning</strong>, skeln mellem <strong>kompressionsgrad</strong>, <strong>attack-tid</strong> (<em>Hurtig / blød</em> vs. <em>Langsom / snert</em>) og <strong>dynamisk karakter</strong> (<em>Punchy · Blød · Pumpende</em>) – efter løsningen med overføringskurve og live gain-reduction-måler.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hovedtelefoner, høreværn &amp; prøve</h4>\n        <p>Brug gerne <strong>hovedtelefoner</strong> eller to korrekt placerede højttalere til <strong>Stereobillede &amp; panorama</strong>. I øvelserne med band kan du også høre forskellene på mobilen. Efter et forkert svar kan du vælge <strong>Hvorfor? (med løsning)</strong> og sammenligne med <strong>Neutral</strong>. I stereobilledet kan et lille <strong>fokusløft</strong> gøre det lettere at følge det instrument, du skal lytte efter. Prøv <strong>Kategoriprøven</strong>, når du er klar. På <strong>niveau 5</strong> træner du EQ og balance, og på <strong>niveau 6</strong> træner du rum og dynamik.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Vejledning • Skalaer og kirketonearter","title":"Sådan fungerer træningen for skalaer og kirketonearter","lead":"I stedet for tørre intervaltabeller hører du hver kirketoneart i sin ægte klangfarve – over samme grundtone eller transponeret, valgfrit med indkoblingsbar grundtone-strygerklang.","sections":"\n      <h3>Øvelserne i oversigt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkend kirketoneart / skala:</strong> Efter den neutrale <strong>ankerkvinten</strong> (grundtone + kvint uden terts) klinger den 8-toners skalaen opad: Niveau 1 prøver de 4 grundformer (<code>Jonisk, Æolisk, Dorisk, Mixolydisk</code>), niveau 2 alle de 7 kirketonearter i <code>C</code> og niveau 3 alle 7 med vekslende grundtone.</li>\n        <li><strong>Karaktertone og klangfarve:</strong> Efter ankerkvinten fokuserer en kort vending på karaktertonen (<code>♯4</code> lydisk, <code>♭7</code> mixolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledetonen <code>♮7</code> i <strong>harmonisk mol</strong>) – delt ind i niveau 1 (dur-kirketonearter), niveau 2 (mol-kirketonearter) og niveau 3 (alle 7 + harmonisk mol på frie grundtoner).</li>\n        <li><strong>Modale kadencer og akkordpendler:</strong> Pendelakkorder (f.eks. <code>i – IV</code> dorisk, <code>I – ♭VII</code> mixolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk) først over 4 standard akkordpendler i <code>C</code> (niveau 1) og derefter som alle 6 modale akkordpendler transponeret (niveau 2). En akkordpendel er her en kort akkordfølge, der gør kirketoneartens farve hørbar.</li>\n        <li><strong>Spil skalaer og kirketonearter:</strong> Spil den viste skala trin for trin opad, på dit keyboard eller på skærmklaviaturet. Efter dur og mol kommer kirketonearterne, derefter harmonisk og melodisk mol og pentatonik.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Bordun, ankerkvint og sammenligning</h4>\n        <p>Sammenlign kirketonearter i starten fra <strong>samme grundtone</strong> (f.eks. <strong>C-jonisk</strong> mod <strong>C-mixolydisk</strong>). Med knappen <strong>»Bordun: Til/Fra«</strong> lægger du en gennemgående strygerklang under hver opgave; et tryk på <strong>»Ankerkvint«</strong> (eller det venstre kort) henter frem den neutrale kvintramme, og efter en fejl hører du med <strong>Dit valg</strong> og <strong>Facit</strong> begge kirketonearter over den samme grundtone. Også <strong>Løkke</strong>, <strong>Lyt kun</strong> og <strong>kategoriprøven</strong> står klare.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Vejledning • Sang","title":"Sådan fungerer sang- og stemmetræningen","lead":"Ideelt til korøvelse, sangundervisning eller før du øver: Vælg først ét af 5 stemmeomfang (SATB) og start ét af 7 strukturerede programmer – fra intensive åndedrætsøvelser og trinløse sirener til skalaer, arpeggioer og korklang.","sections":"\n      <h3>De 7 programmene &amp; 4 faserne</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Vælg mellem syv programmer.</strong> Vil du arbejde med tonehøjde, kan du vælge <strong>Arpeggio &amp; registertræning</strong> eller <strong>Skalaer (dur &amp; mol)</strong>. Prøv <strong>Åndedræt og støtte</strong> for at øve en jævn luftstrøm eller <strong>Sirener &amp; registerskift</strong> for at glide mellem registrene. Du kan også vælge <strong>Kompakt opvarmning (ca. 3 min)</strong>, <strong>5 minutters komplet opvarmning</strong> eller <strong>Koråndedræt &amp; intonation</strong>.</li>\n        <li><strong>Fase 1 – Åndedræt og krop:</strong> Følg kuglen, mens du puster jævnt ud på <code>ffff / ssss</code>. Sig så <code>P – T – K</code> i en rolig rytme uden at spænde i halsen.</li>\n        <li><strong>Fase 2 – Resonans &amp; sirener:</strong> Blød nynnen / læbevibration (<code>Mmm / Brrr</code>), og nedadgående kvintsuk (<code>5–4–3–2–1</code>) binder bryst- og hovedklang skånsomt sammen.</li>\n        <li><strong>Fase 3 &amp; 4 – Skalaer, arpeggioer &amp; korklang:</strong> Hele oktavskalaer i <strong>dur samt naturlig, harmonisk &amp; melodisk mol</strong> og treklangs-/oktavarpeggioer modulerer i halvtonetrin tilpasset <strong>Kor-midt, Sopran, Alt, Tenor eller Bas</strong>, efterfulgt af vokalvandring (<code>O → At → A → E → I</code>) og en lagvis SATB-slutakkord.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Live-styring &amp; klaviatur</h4>\n        <p>Via knapperne øverst skifter du når som helst mellem <strong>Toneomfang (SATB)</strong>, <strong>Lyd</strong> (Klaver, Klaver + stemme eller Stemme) og <strong>Tempo</strong>; via <strong>faseknapperne</strong> hopper du direkte til enkelte afsnit. Nederst kan du tilpasse hver øvelse direkte med <strong>»−1 / +1 halvtone«</strong> og <strong>»En gang til«</strong> – eller du kan spille enkelte referencetoner direkte på <strong>live-klaviaturet</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Vejledning • Notation & nodelæsning","title":"Sådan fungerer nodelæsning-træningen","lead":"Læs noder, intervaller og akkorder i forskellige nøgler, byg dem selv og skriv ned det du hører efter gehør.","sections":"\n      <h3>Læse noder</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enkeltoner:</strong> I <strong>G-</strong>, <strong>F-</strong>, <strong>alt-</strong>, <strong>tenornøgle</strong> og i <strong>Alle nøgler blandet</strong> (skifter hver 3. node med et lille nøglesignal) samt i det tolinjede <strong>dobbeltnodesystemet</strong> (G- &amp; F-nøgle sammen) lyser den aktuelle målnode til venstre. Du trykker den ind på klaviaturet nedenfor – ved træf flytter rækken sig smidig videre.</li>\n        <li><strong>Læse akkorder:</strong> Stablede treklange &amp; septimakkorder vises direkte i nodesystemet. I stedet for enkelttangenter vælger du nedenfor blandt <strong>akkordsymbolbrikker</strong> (f.eks. <code>E, Em, E7, Esus4</code>): niveau 1 i G-nøgle, niveau 2 i F-nøgle, niveau 3 med omvendinger i begge nøgler og niveau 4 med alle typer &amp; septimakkorder.</li>\n        <li><strong>Læs intervaller:</strong> Melodisk står noderne ved siden af hinanden, harmonisk oven på hinanden. Tæl med begge noder. Fra niveau 3 tæller også kvaliteten. Med tilfældig toneart skifter tonearten efter otte nodepar.</li>\n        <li><strong>Bladspil med fortegn:</strong> Læs hele fraser med faste fortegn i starten af systemet.</li>\n        <li><strong>Syng fra bladet:</strong> Du hører starttonen og synger noderne i dit eget tempo. Mikrofonen tjekker tonehøjderne.</li>\n        <li><strong>Fejl &amp; Spring over:</strong> Fejl tangenter eller brikker markeres som fejl og stopper rækken, så du rolig kan tjekke placering, nøgle eller omvending. Med <strong>Spring over</strong> ser du løsningen og går videre.</li>\n      </ul>\n\n      <h3>Bygge selv</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Byg intervaller:</strong> Tryk ind den anden node i systemet, vælg dens fortegn og tjek den.</li>\n        <li><strong>Byg akkorder:</strong> Sæt ind de manglende toner i tæt beliggenhed over bassen. For at skifte vælger du en tone nedenfor.</li>\n        <li><strong>Byg skalaer:</strong> De otte noder står der allerede. Sæt de krydser og b’er, der mangler, og hør din skala, før du tjekker den.</li>\n      </ul>\n\n      <h3>Diktat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodihuller:</strong> Hør hele melodien, vælg en hul og tryk tonehøjden ind i systemet. Rytmen er git.</li>\n        <li><strong>Notere rytme:</strong> Skriv hver takt frit på rytmelinjen, med nodeværdier, pauser, punkteringer, buebindinger og trioler.</li>\n        <li><strong>Melodidiktat (frit):</strong> Vælg nodeværdi og tryk tonehøjden ind i nodesystemet. Her skriver du både rytme og toner selv.</li>\n        <li><strong>Tostemmigt diktat:</strong> To stemmer klinger sammen. I starten noterer du én af dem, senere begge.</li>\n      </ul>\n\n      <h3>Musiklære og tabulatur</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bestemme toneart:</strong> Læs tonearten ud fra fortegnene. Samme fortegn kan stå for dur eller mol.</li>\n        <li><strong>Genkende skala:</strong> Halvtonetrinene afslører typen.</li>\n        <li><strong>Læse taktart:</strong> Hver klamme markerer ét slag. Sådan genkender du for eksempel to halvnodeslag i 2/2-takt (alla breve) og fire fjerdedelsslag i 4/4-takt.</li>\n        <li><strong>Symboler &amp; spilleanvisninger:</strong> Dynamik, tempo, artikulation, udsmykninger og forløbstegn som <strong>Segno</strong> og <strong>Coda</strong>. Som opslagsværk finder du <strong>Foredragstegn og symboler</strong> med lydeksempler i videnshubben.</li>\n        <li><strong>Tabulatur:</strong> Læs tal og akkorder for guitar og bas, placer greb og skriv ned fraser efter gehør. Dette har egne vejledninger.</li>\n      </ul>\n\n      <h3>Sværhedsgrader &amp; faste fortegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enkeltoner:</strong> Niveau 1 (5 linjer &amp; 4 mellemrum), niveau 2 (<code>±2 hjælpelinjer</code>), niveau 3 (<code>±3 hjælpelinjer</code>) og niveau 4 med tilfældige fortegn (<code>♯</code>/<code>♭</code> ) eller <strong>opløsningstegn (<code>♮</code>)</strong> ved aktiv toneart – i dansk (<code>H / B / Fis</code>) eller international skrivemåde (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Faste fortegn (1–6 ♯/♭):</strong> Vælg enkelte tonearter eller roterende udvalg (Let, Middel, Alle 12) øverst på udvalgssiden eller direkte via knappen <strong>Toneart</strong> i opgavehovedet. Fortegnene står i starten af systemet, præcis som i et ægte nodehefte.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Lydstyring, Kun lyt &amp; prøve</h4>\n        <p>Med <strong>Nodelyd: Til/Fra</strong> kan du slå lyden fra, når du øver dig i at læse noder. Tryk på <strong>▶ Hør tone</strong> eller <strong>▶ Hør akkord</strong>, hvis du vil høre opgaven. I <strong>kategoriprøven</strong> får du i stedet en <strong>▶ Ankertone</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>), så du selv kan finde svaret. Med <strong>Lyt kun</strong> afspilles noderne automatisk i det valgte <strong>tempo</strong> fra <em>Meget langsomt</em> til <em>Meget hurtigt</em>.</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Læs tabulatur«","lead":"En tab viser dig hvor du skal tage greb. Her lærer du at navngiv streng og tone.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Se på det første tal:</strong> Spørgsmålet gælder altid det første, kraftige tallet. De svage tal bag kommer bagefter.</li>\n        <li><strong>2. Svare:</strong> På niveau 1 trykker du på strengen, fra niveau 2 på tonen i klaviaturet. Oktaven spiller ingen rolle.</li>\n        <li><strong>3. Lytte:</strong> Efter rigtigt svar klinger tonen, og rækken flytter videre. Med <strong>Hør tone</strong> hører du den allerede på forhånd.</li>\n        <li><strong>4. Fejl:</strong> Scenen viser dig hvordan du tæller frem til løsningen. Det samme steder kommerbage senere.</li>\n      </ul>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 1, linje og streng:</strong> Øverst ligger den lyse e-streng, nederst den dybe E-streng. Streng 1 er den lyseste.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 1, linje og streng:</strong> Øverst ligger den lyse G-streng, nederst den dybe E-streng. Streng 1 er den lyseste.</li>\n        <li><strong>Niveau 2, toner op til 3. bånd:</strong> Tæl opad fra den løse streng, hvert bånd er én halvtone.</li>\n        <li><strong>Niveau 3, første position med ♯ og ♭:</strong> Nu kommer alle toner op til 4. bånd med.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den næste lysere løse strengen, på G-strengen allerede det 4. båndet. I 12. bånd starter navnet på strengen igen.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den næste lysere løse strengen. I 12. bånd starter navnet på strengen igen.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Øve uden lyd</h4>\n        <p>Med <strong>Nodelyd: Til/Fra</strong> kan du vælge, om du vil høre tonen, når du har svaret. Med <strong>Lyt kun</strong> hører du tonerne én ad gangen og får vist løsningen.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Tab efter gehør«","lead":"Lyt til en kort frase, og vælg den tabulatur, der passer til det, du hører. På samme måde kan du finde fejl i tabs på nettet.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lyt:</strong> Tryk på <strong>Afspil</strong>. Alle tre tabulaturer begynder med samme tone. Med <strong>Starttone</strong> hører du kun den første tone. Med <strong>Frase</strong> hører du hele frasen igen.</li>\n        <li><strong>2. Sammenlign:</strong> Find de steder, hvor tabulaturerne er forskellige. Lyt ekstra godt efter netop dér.</li>\n        <li><strong>3. Svar:</strong> Tryk på den tabulatur, der passer. Nu hører du frasen igen, mens markeringen følger tonerne. Tryk igen for at gå videre.</li>\n        <li><strong>4. Fejl:</strong> Tallet som afviger bliver rammet ind. Med <strong>Dit valg</strong> og <strong>Facit</strong> hører du begge i sammenligning. Den samme frase kommer tilbage senere.</li>\n      </ul>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, op eller ned:</strong> Tre eller fire toner. Det afgørende er hvor melodien stiger og hvor den falder.</li>\n        <li><strong>Niveau 2, på båndet præcis:</strong> Fem toner. Ét tal ligger ét til to bånd fejl, eller to toner er byttet om.</li>\n        <li><strong>Niveau 3, riff med rytme:</strong> Én takt efter fire stille indtællingsslag. Haler og bjælker viser hvilke toner som er korte.</li>\n        <li><strong>Niveau 4, finde fejlen:</strong> Nu er der kun én tab, og ét tal i den er fejl. Find tonen som lyder anderledes. Den første stemmer altid. Efter en fejl sammenligner du <strong>Som skrevet</strong> med <strong>Spillet</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>For hurtigt?</h4>\n        <p>Still ned tempoet. At nynne med hjælper: Den som synger en tone, mærker lettere om den næste ligger lysere eller dybere.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Høre dybe toner godt</h4>\n        <p>Brug helst hovedtelefoner. Fra mobilhøjttaleren kommer dybe bastoner kun svagt frem.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Spilletegn«","lead":"Tal fortæller hvor du tager greb. Tegn fortæller hvordan tonen spilles. Her lærer du begge former: trykte noder og sådan de ser ud i internet-tabs.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Læse:</strong> Nogle gange ser du et tegn og leder efter betydningen, anden gange er det omvendt. <strong>Hint</strong> giver dig et tip.</li>\n        <li><strong>2. Svare:</strong> Bagefter står navnet på tegnet på scenen, og du hører hvordan det lyder. På forhånd ville begge dele afsløret løsningen.</li>\n        <li><strong>3. Fejl:</strong> Du får vide hvilket tegn dit valg hører til, og kan prøve én gang til. Begge kommer tilbage senere.</li>\n      </ul>\n\n      <h3>Niveau 1: Grundtegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Åben streng</strong> <code>0</code>: Du spiller strengen uden at trykke den ned.</li>\n        <li><strong>Dæmpet tone</strong> <code>x</code>: Gribehånden kun berører strengen. Det klikker, uden klar tone.</li>\n        <li><strong>Tal oven på hinanden:</strong> Alle toner slås an samtidig.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår kun an den første tone. For den anden slår en gribefinger ned på strengen.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Du trækker fingeren af, og den dybere tone klinger.</li>\n        <li><strong>Slide</strong> <code>5/7</code> og <code>7&#92;5</code>: Fingeren glider langs strengen til næste tal, op eller ned.</li>\n        <li><strong>Bending</strong> <code>7b8</code>: Du trækker strengen til siden til tonen stiger.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Gribefingeren bevæger strengen let, så tonen dirrer.</li>\n      </ul>\n\n      <h3>Niveau 2: Flere tegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Halvtone-bend</strong> <code>7b8</code>: Pilen bærer ½. Du bender én halvtone op, så langt som ét bånd.</li>\n        <li><strong>Heltone-bend</strong> <code>7b9</code>: Pilen bærer »fuld«. Du bender én heltone op, så langt som to bånd.</li>\n        <li><strong>Bend med release</strong> <code>7b9r7</code>: Du bender op og slipper strengen tilbage igen.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Håndryggen ligger let på strengene ved stolen. Det lyder kort og dæmpet. Den stiplede linje viser hvor længe.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Tonerne klinger videre og overlapper hinanden.</li>\n        <li><strong>Flageolet</strong> <code>&lt;12&gt;</code>: Du berører strengen lige over båndstaven uden at trykke den ned. Tonen klinger lyst som en klokke.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: En finger på anslagshånden slår ned på båndet.</li>\n        <li><strong>Trille</strong> <code>5tr7</code>: Du veksler hurtigt mellem to toner.</li>\n        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedad, mod gulvet. På tryk er tegnet kantede og åbent nederst.</li>\n        <li><strong>Opslag</strong> <code>u</code>: Du slår an opad. På tryk ser tegnet ud som en V.</li>\n        <li><strong>Tal i parentes</strong> <code>(5)</code>: Tonen klinger kun videre, eller du spiller den svagt. Hvad der menes, står i tegnforklaringen.</li>\n      </ul>\n\n      <h3>Niveau 3: Efter gehør</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lyt:</strong> Alle svar begynder på samme bånd. Lyt nøje og vælg tegnet som passer.</li>\n        <li><strong>Opad:</strong> Ved hammer-on hopper den anden tone op uden nyt anslag, ved slide glider den bånd for bånd, og ved bend stiger den trinløst.</li>\n        <li><strong>Nedad:</strong> Hører du et nyt anslag? Så er begge toner slået an. Ved pull-off hopper tonen lige ned. Ved slide hører du kort tonen på båndet imellem.</li>\n        <li><strong>Én tone:</strong> Bliver den stående, dirrer den, eller stiger den med ét eller to bånd?</li>\n        <li><strong>Sammenligne:</strong> Efter en fejl spiller du af begge lydene med <strong>Dit valg</strong> og <strong>Facit</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ingen fast norm</h4>\n        <p>Tabs er ikke ensartede. Det samme tegn kan se anderledes ud eller betyde noget andet. Ofte står der en tegnforklaring i starten eller slutningen, og den gælder.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Akkorder i tab«","lead":"En akkord står i tabulaturen som et talbillede. Her lærer du at genkende dette billede med ét blik i stedet for at læse hvert tal for sig.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Se på:</strong> Tal oven på hinanden slår du an samtidig, tal ved siden af hinanden efter tur. På en linje uden tal klinger ikke strengen med.</li>\n        <li><strong>2. Lytte, hvis du vil:</strong> <strong>Hør akkord</strong> spiller grebet. Sådan hører du også om den klinger som dur eller mol.</li>\n        <li><strong>3. Svare:</strong> Tryk på navnet som passer. Bagefter angiver scenen tonerne i grebet.</li>\n        <li><strong>4. Fejl:</strong> Scenen fortæller dig hvordan du ville kendt igen akkorden du valgte. Med <strong>Dit valg</strong> og <strong>Facit</strong> sammenligner du klangen af begge.</li>\n      </ul>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, åbne greb:</strong> Otte greb med løse strenge, først sammen, så tone for tone.</li>\n        <li><strong>Niveau 2, septimakkorder:</strong> Otte åbne greb med septim. Den bringer spænding ind i klangen.</li>\n        <li><strong>Niveau 3, brudt:</strong> Greb fra niveau 1 og 2 som plukkemønstre. Sæt tallene sammen igen til ét greb i hovedet.</li>\n        <li><strong>Niveau 4, barré og powerchords:</strong> Her kan du flytte formen, og navnet følger med. En powerchord har kun grundtone og kvint, derfor er den hverken dur eller mol.</li>\n      </ul>\n\n      <h3>Dette kan du se efter</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Det nederste tal:</strong> I alle greb i denne øvelse er den dybeste tone grundtone.</li>\n        <li><strong>Samme tal, andre strenge:</strong> e-dur og a-mol har næsten samme talbillede. For a-mol ligger det én linje højere.</li>\n        <li><strong>Dur eller mol:</strong> Forskellen er ét eneste tal, ét bånd fra hinanden.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Én akkord, mange greb</h4>\n        <p>Enhver akkord kan tages flere steder. I niveau 1 til 3 ser du altid det samme greb, i niveau 4 nogle akkorder på to steder. Flere finder du i gribebrættet under »Værktøjer«.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Placer greb«","lead":"Her sætter du ind selv: Du læser en tone eller akkord og trykker på streng og bånd på gribebrættet.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Læse:</strong> Scenen angiver en tone eller akkord. Gribebrættet ligger som i tabulaturen, med den lyse streng øverst.</li>\n        <li><strong>2. Sætte ind:</strong> Tryk på streng og bånd. Hver tone klinger. Ved akkorder gør endnu et tryk tonen om til en <strong>X</strong>: denne streng spiller du ikke. Det tredje tryk tømmer feltet igen. Et andet bånd på samme streng flytter fingeren.</li>\n        <li><strong>3. Vurdere:</strong> Toner tæller med det samme. Ved akkorder trykker du på <strong>Tjek</strong> så snart dit greb er klart.</li>\n        <li><strong>4. Fejl:</strong> Kun det som ikke passer bliver markeret. Med <strong>Facit</strong> hører du hvordan akkorden skal lyde. Med <strong>Næste</strong> får du se løsningen.</li>\n      </ul>\n\n      <h3>De fem niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, én tone:</strong> Stamtoner op til 4. bånd. Ét rigtigt sted er nok, ringene viser derefter de øvrige.</li>\n        <li><strong>Niveau 2, alle steder:</strong> Alle tolv toner i udsnit op til 12. bånd. Her leder du op hvert sted der tonen ligger.</li>\n        <li><strong>Niveau 3, åbne greb:</strong> Otte akkorder med løse strenge.</li>\n        <li><strong>Niveau 4, septimakkorder:</strong> Otte åbne greb med septim.</li>\n        <li><strong>Niveau 5, barré og powerchords:</strong> Flytbare former op til 9. bånd, uden løse strenge.</li>\n      </ul>\n      <p>Niveau 1 og 2 findes også for bas, akkordniveauerne kun for guitar.</p>\n\n      <h3>Når et greb godkendes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kun akkordtoner:</strong> Ingen tone hører hjemme et andet sted, og ingen mangler. I septimakkorder kan kvinten udelades, som i almindelig C7.</li>\n        <li><strong>Grundtone nederst:</strong> Den dybeste tone er grundtonen.</li>\n        <li><strong>Spilbart:</strong> Fire fingre er nok. Det behøver ikke at være det mest kendte grebet, og tre strenge holder ofte.</li>\n        <li><strong>Stumme strenge:</strong> En streng med X og en urørt streng tæller ens, ingen af dem klinger. X-en hjælper dig at tænke gennem grebet, men er ikke påbudt. En åben streng som klinger med, har 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tastaturet</h4>\n        <p>Piletasterne flytter dig over gribebrættet, Enter eller mellemrumstasten trykker på feltet, Delete tømmer strengen. Når hurtigtaster er slået på, sætter et ciffer direkte ind båndet på den aktuelle streng.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Tab-diktat«","lead":"Lyt til en kort frase, og skriv den som tabulatur, én tone ad gangen. På den måde øver du dig i selv at finde tonerne til en sang på gehøret.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lyt:</strong> Frasen bliver spillet med det samme. Tryk på <strong>Hør frasen</strong> for at høre den igen. Markeringen i tabulaturen viser, hvilken tone du hører.</li>\n        <li><strong>2. Skrive:</strong> Tryk på streng og bånd på gribebrættet. Tonen klinger, tallet står på det markerede sted i tabulaturen, og næste plads står for tur.</li>\n        <li><strong>3. Sammenligne:</strong> <strong>Min tab</strong> spiller det du har skrevet så langt. Tryk på en plads i tabulaturen for at høre den og skift den. Slettetasten tager bort en tone igen.</li>\n        <li><strong>4. Tjekke:</strong> Du får point først med <strong>Tjek</strong>. Det som stemmer, får en flueben og bliver stående. For den første gale tone får du vide om den er for høj eller for dyb.</li>\n      </ul>\n      <p>Med <strong>Næste</strong> løser du opgaven og ser hele tabulaturen.</p>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, kort frase:</strong> Tre eller fire toner. Den første står der allerede.</li>\n        <li><strong>Niveau 2, fem toner:</strong> Små melodier. Den første tone står der allerede.</li>\n        <li><strong>Niveau 3, riff:</strong> Én takt. Rytmen står under linjerne, du finder tonerne. Fire stille fjerdedele tæller op.</li>\n        <li><strong>Niveau 4, uden starttone:</strong> Melodier og riff hvor du også finder den første tone selv.</li>\n      </ul>\n\n      <h3>Når en tone godkendes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Klangen afgør:</strong> Mange toner ligger på flere strenge. Hvert sted som klinger præcis lige højt, er rigtigt.</li>\n        <li><strong>Udsnittet hjælper:</strong> Alle toner i frasen ligger i de fem bånd du ser.</li>\n        <li><strong>Første forsøg tæller:</strong> Bagefter kan du tage dig tid til at forbedre det.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>For bas</h4>\n        <p>Brug helst hovedtelefoner. Fra mobilhøjttaleren kommer dybe bastoner kun svagt frem.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tastaturet</h4>\n        <p>Piletasterne flytter dig over gribebrættet, Enter eller mellemrumstasten skriver tonen, Delete sletter den. Når hurtigtaster er slået på, skriver et ciffer direkte ind båndet på den aktuelle streng.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_DA = [{"category":"drumset","tag":"Trommesæt • Dybbasanker","tagClass":"tag-peach","name":"Stortromme / kick","role":"Tyngde & brysttryk (dybbas ~50–120 Hz)","earTip":"Dybt, tørt dunk i brystet på de tunge slag – låser sig sammen med bassen og danner bunden.","desc":"Den største tromme i sættet, spillet med fodpedal. Forankrer tunge slag (almindeligvis 1 og 3, eller jævn four-on-the-floor-puls i dansemusik) og låser sig tæt til basguitaren.","rhythmKey":"inst-kick","btnLabel":"Hør kick-puls"},{"category":"drumset","tag":"Trommesæt • Backbeat-snert","tagClass":"tag-peach","name":"Lilletromme","role":"Sprød accent på slag 2 & 4","earTip":"Kort, piskende seidingssmæld midt i mixet – giver næsten hver eneste pop- og rockebeat sin rygrad.","desc":"En stram metalseiding spændt over underskinnet summer mod skindet ved anslag og skaber det skarpe pop-/rocksmæld, subtile ghost notes og tætte hvirvler.","rhythmKey":"inst-snare","btnLabel":"Hør lilletromme & hvirvel"},{"category":"drumset","tag":"Trommesæt • Underdelinger","tagClass":"tag-peach","name":"Hi-hat & bækkener (ride / crash)","role":"Fin tidtagning & delskifter","earTip":"Sølvagtig, lys glans helt øverst i spektret – stram og sprød når den er lukket, bred og brusende når den er åben.","desc":"To fodstyrede bækkener (hi-hat) tikker flydende ottendedels- eller sekstendedelsunderdelinger. En stor ridebækken bærer glitrende jazzswing, mens crashbækkener tænder omkvædsstarter.","rhythmKey":"inst-hat","btnLabel":"Hør hi-hat-underdeling"},{"category":"drumset","tag":"Trommesæt • Melodiske fills","tagClass":"tag-peach","name":"Tammer (hæng- & gulvtam)","role":"Overgange, fills og trommehvirvler","earTip":"Runde, hule trommeslag uden seidingssus, som ruller nedad i tonetrin fra lyst til dybt.","desc":"Afstemte trommer uden seiding under. Stemt fra lyst til dybt ruller de nedad i tonehøjde for at binde vers sammen med omkvæd.","rhythmKey":"inst-toms","btnLabel":"Hør tam-fill"},{"category":"world","tag":"Håndpercussion • Allrounder","tagClass":"tag-lilac","name":"Cajón (kassetromme)","role":"Bærbart akustisk minisæt","earTip":"Lyt efter forskellen mellem det dybe, varme slag midt på spillefladen og det korte, skarpe slag tæt på overkanten.","desc":"En trækassetromme fra Peru som du sidder på: slag nær midten giver dybt stortrommedunk, mens slag langs overkanten tænder indvendige seiding.","rhythmKey":"inst-cajon","btnLabel":"Hør cajón-groove"},{"category":"world","tag":"Håndpercussion • Latin & pop","tagClass":"tag-lilac","name":"Congas & bongos","role":"Rullende grooves & sprød detaljer","earTip":"Varme, tydelig stemte håndspilte par – rullende og organiske fremfor metalliske.","desc":"Høje, parvise afrocubanske håndtrommer. Congas bærer syngende, rullende tumbao-grooves mens mindre bongos gnistrer over med skarpe høje accenter.","rhythmKey":"inst-conga","btnLabel":"Hør conga-tumbao"},{"category":"world","tag":"Hånd & orkester","tagClass":"tag-lilac","name":"Djembe, darbuka & pauker","role":"Dynamik fra hvisking til torden","earTip":"Piskende høje slaps side om side med rik dyb bas; på pauker hører du til og med en klar, bestemt tonehøjde.","desc":"Begertrommer som den vestafrikanske djembe kombinerer dybe bastoner med skarpe slaps. I symfoniorkestre tilfører pedalstemte pauker umiskendelig tonehøjde til tordnende rytmer.","rhythmKey":"inst-djembe-timpani","btnLabel":"Hør djembe & pauker"},{"category":"world","tag":"Stavspil • Melodisk","tagClass":"tag-lilac","name":"Marimba, xylofon, vibrafon & klokkespil","role":"Rytme med fuld melodi & akkorder","earTip":"Marimba lyder varmt, træagtig og kort; vibrafon glitrer blødt og metallisk med svævende motortremolo.","desc":"Stavene ligger som tangenterne på et klaver. På en <strong>marimba</strong> og en <strong>xylofon</strong> er de af træ. På en <strong>vibrafon</strong> og et <strong>klokkespil</strong> er de af metal. Lyt efter forskellen i anslag og udklang.","demos":[{"label":"Marimba (arpeggio på træstave)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (jazzglans)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Tidsholder • Tre","tagClass":"tag-sage","name":"Claves & woodblock","role":"Laserskarpt timingkompas","earTip":"Ultratørt, højt træklik uden hale som skærer lige gennem selv den kraftigste blæserrække.","desc":"To klangfulde pinde af hårdt træ som slås mod hinanden. Selv om de får plads i én hånd, skærer det lyse klik gennem et helt storband – og danner 3–2 Son Clave-rygraden i salsa og latin-groove.","rhythmKey":"inst-clave","btnLabel":"Hør 3–2 Son Clave"},{"category":"small","tag":"Småpercussion • Bevægelse","tagClass":"tag-sage","name":"Shaker, maracas & tamburin","role":"Fremdrift & luftig tekstur","earTip":"Jævn, finkornet raslen i de øvre frekvenser som holder pulsen uanstrengt glidende fremover.","desc":"En shaker kan spille jævne sekstendedele mellem slagene på stortrommen og lilletrommen. Lyt efter, hvordan de små slag holder rytmen i gang, selv i langsomme sange.","rhythmKey":"inst-shaker","btnLabel":"Hør shaker-lag"},{"category":"small","tag":"Småpercussion • Metal","tagClass":"tag-sage","name":"Koklokke, agogô & triangel","role":"Gennemtrængende efterslag & lyse accenter","earTip":"Et lyst, lidt dæmpet slag med en metallisk klang, der er let at høre i mixet.","desc":"Lyt til agogôens to klokker. Den ene har en højere tone end den anden. Kan du høre, hvordan de skiftes til at spille?","rhythmKey":"inst-cowbell","btnLabel":"Hør koklokke-riff"},{"category":"small","tag":"Ikke overse disse!","tagClass":"tag-sage","name":"Basguitar, kontrabas & rytmeguitar","role":"Broen mellem rytme & harmoni","earTip":"Dybe bastoner låser sig lige på stortrommen, mens sprød guitarakkorder på slag 2 & 4 virker som en ekstra lilletromme.","desc":"Groove er ikke kun for trommeslagere! Stortromme og bas låser sig sammen som kompgruppens motor, mens sprød, dæmpede anslag på guitar eller clavinet fungerer præcis som stemt percussion.","ensembleKey":"ens-rhythm-section","btnLabel":"Hør kompgruppen sammen"}];
const INSTRUMENT_MODULES_DATA_DA = {"strings":{"title":"Strygeinstrumenter","subtitle":"Buens akustik, orkesterfamilien, toneomfang & spilleteknikker","intro":{"tag":"Fysik & bygning","tagClass":"tag-peach","chip":"Helmholtz-svingning","heading":"Hvordan opstår strygeklangen?","body":"En bue af hestehår smøres ind med <em>kolofonium</em> (træharpiks). Dermed opstår der en ganske lille heft-og-slip-cyklus når man stryger: Buen trækker strengen kort med sig, den glipper tilbage, og gribes igen – hundredvis af gange i sekundet. Den af træ <em>stolen</em> overfører denne svingning til granlokket på den hule resonanskasse, mens lydpind og basbjælke på indsiden sørger for den karakteristiske klang. Siden violin, bratsch, cello og kontrabas ikke har bånd, kan de intonere helt trinløst og rent."},"items":[{"name":"Violin","tag":"Strygernes sopran","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvinter: g – d¹ – a¹ – e²","role":"Hovedmelodi, brillans & virtuositet","earTip":"Strålende, syngende og smidig i det lyseste strygeregister; hurtige løb reagerer fjerlet.","desc":"Det lyseste og mest bevægelige medlemmet af familien. I symfoniorkesteret deles den ind i 1. violin (ofte melodibærende i højt beliggenhed) og 2. violin (andrestemme, harmonisk midte). Takket være lav egenvægt reagerer hurtige løb lynhurtigt.","demos":[{"label":"Violin strøget (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violin plukket (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Bratsch (viola)","tag":"Strygernes alt","tagClass":"tag-sage","range":"c – e³","tuning":"Kvinter: c – g – d¹ – a¹","role":"Harmonisk hjerte & mørk modmelodi","earTip":"Blødere, mere fløjelsagtig og let tilsløret melankolsk end violinen – det varme bindeled i midten.","desc":"Stemt en kvint dybere end violinen og traditionelt noteret i <em>altnøgle</em>. Kroppen er egentlig lidt mindre end det som ville været akustisk ideelt for de dybe toner – og lige det skaber den let tilslørede, fløjlsbløde, melankolsk-varme bratschklangen.","demos":[{"label":"Bratsch (fløjlsblødt legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello (cello)","tag":"Tenor & baryton","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvinter: C – G – d – a","role":"Varmt fundament & sangbare solokantilener","earTip":"Kommer forbløffende nær den menneskelige sangstemme – dybt klangfuld og kraftfuld nede, varm og lidenskabelig ope.","desc":"Klinger præcis én oktav dybere end bratschen og ligger meget nær det menneskelige stemmeomfang. I bassen leverer den klangfuld fylde, mens den på den øverste A-streng synger lidenskabelige solomelodier med næsten tenor- og barytonpræg.","demos":[{"label":"Celloens sangbare melodi (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabas","tag":"Dybfundament","tagClass":"tag-peach","range":"E₁ (ev. C₁) – g¹ (klingende)","tuning":"Kvarter: E₁ – A₁ – D – G","role":"Orkesterbasis & jazz walking-bas","earTip":"Dyb, jordnær rumlen med buen eller rund, træagtig puls i plukket jazz walking-bas.","desc":"På grund af de store afstande for venstre hånd stemmes den som regel <em>i kvarter</em> i stedet for kvinter, og klinger <strong>én oktav dybere</strong> end noteret. Mens den i orkesteret oftest bærer dybe grundtoner med buen, dominerer plukket pizzicato (walking bas) i jazz og akustisk pop.","demos":[{"label":"Kontrabas arco (orkester)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazz walking-bas (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardangerfele & el-violin","tag":"Historisk, folkemusik & elektrisk","tagClass":"tag-sage","range":"A₁ – a⁴ (afhængig af bygning)","tuning":"Gambe: 6–7 strenge med bånd • El-violin: som violin","role":"Tidligmusik, nordisk folkemusiktradition & rock/pop på scenen","earTip":"Gamber klinger sølvagtig, intimt og sart; resonansstrengene på hardangerfelen skaber skimrende efterklangsskyer; el-violiner tåler effekter som en el-guitar.","desc":"Før den moderne violinfamilie dominerede <em>gamber</em> med 6–7 tarmstrenge og bånd renæssance- og barokmusikken. I Norge beriger <em>hardangerfelen</em> klangen gennem medklingende resonansstrenge. Moderne <em>el-violiner</em> og <em>el-celloer</em> klarer sig uden resonanskasse og bruger mikrofon/pickup plus rumklang, delay eller forvrængning.","demos":[{"label":"Høre æteriske flageoletter","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Vigtige spilleteknikker hos strygerne i lytte-sammenligning","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> betyder normalt strøget med buen (lang, bærende tone). <em>Pizzicato</em> betyder plukket med fingeren (kort, perkussiv, rund)."},{"title":"Spiccato & martelé","text":"<em>Spiccato</em> lader buen hoppe let fra strengen for lette, perlende hurtige figurer; <em>martelé</em> giver et skarpt accentueret »hammerslag« med buen."},{"title":"Tremolo & sul ponticello","text":"Lynhurtig frem-og-tilbage-strygning skaber dirrende spænding (filmmusik). At stryge lige ved stolen (<em>sul ponticello</em>) lyder glasagtig og spøgelsesagtig overtonerigt."},{"title":"Flageolet & con sordino","text":"Let berøring med fingeren på svingningsknuder (halvering/tredeling) isolerer rene, æteriske overtoner. En dæmper (<em>sordin</em>) på stolen gør klangen silkeblød og dæmpet."}],"demos":[{"label":"Arco (strøget)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (hoppende)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (spænding)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (dæmpet)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Træblæsere","subtitle":"Luftblad, enkelt- & dobbelt rørblad, klangfarver & saxofon","intro":{"tag":"Luftsøjlens akustik","tagClass":"tag-sage","chip":"3 anblæsningsprincipper","heading":"Hvorfor hører saxofonen til træblæserne, når den er lavet af metal?","body":"Hvorfor er en saxofon af messing en træblæser? Læg mærke til, <strong>hvordan lyden opstår</strong>. I en fløjte rammer luftstrømmen en kant. I en klarinet eller saxofon svinger et enkelt rørblad, mens oboen og fagotten har et dobbelt rørblad. I alle tilfælde sættes luften i røret i svingninger."},"items":[{"name":"Tværfløjte & piccolo","tag":"Luftblad (uden rørblad)","tagClass":"tag-peach","range":"c¹ – d⁴ (piccolo d² – c⁵)","tuning":"Klingende i C (piccolo +1 oktav)","role":"Sølvagtige overstemmer, triller & fuglekvitter","earTip":"Lyt efter den lyse, klare tone og den svage susen fra luften, der rammer kanten af mundhullet.","desc":"I det dybe register har tværfløjten en blød og mørk klang. I tredje oktav bliver klangen lys og gennemtrængende. Piccolofløjten klinger en oktav højere end tværfløjten, når de spiller efter de samme noder.","demos":[{"label":"Tværfløjte (lyrisk legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blokfløjte & panfløjte","tag":"Spaltefløjter & rørfløjter","tagClass":"tag-sage","range":"f – d⁴ (bas- til sopranblokfløjte, klingende)","tuning":"Som regel C (sopran/tenor) eller F (alt/bas)","role":"Barok kammermusik, folkemusik & tidlig indføring","earTip":"Direkte, rent træagtig og retlinjet uden vibrato – klarere end tværfløjten med et let anblæsning.","desc":"Hos <em>blokfløjten</em> leder en fast træblok i mundstykket luften direkte mod skærekanten (labiet). En komplet blokfløjtefamilie strækker sig fra ganske lille sopranino til mandshøj subbasfløjte. Hos <em>panfløjten</em> har hver tonehøjde sit eget rør med forskellig længde.","demos":[{"label":"Blokfløjte (klar treklang)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Obo & engelsk horn","tag":"Dobbelt rørblad (konisk)","tagClass":"tag-lilac","range":"b – a³ (engelsk horn i F: klingende e – c³)","tuning":"Obo i C • Kammertone a¹","role":"Stemmetone-giver & udtryksfulde solokantilener","earTip":"Straks genkendelig på sin fokuserede, let nasale og sjælfuldt indtrængende kerne som skærer tyndt gennem hele orkesteret.","desc":"To bittesmå, sammenbundne rørblade vibrerer mod hinanden i et smalt, konisk trærør. Det giver en ekstremt overtonerig, let nasal og indtrængende klangfarve. Fordi tonen er så gennemtrængende og stemningen knapt lader sig justere spontant, stemmer hele symfoniorkesteret efter <strong>oboens a¹</strong>. Det engelske horn er den større altsøster med pæreformet klangstykke for vemodige soli.","demos":[{"label":"Obo (dobbelt rørblad-legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinet & basklarinet","tag":"Enkelt rørblad (cylindrisk)","tagClass":"tag-sage","range":"d – b³ (klingende; basklarinet ned til B₁)","tuning":"Som regel i B eller A (transponerende)","role":"Fra fløjlsblød dybde til brillant jazz & klezmer","earTip":"I dybden fløjlsblød, hul og træagtig (næsten kun ulige deltoner), i højden klar, rund og smidig.","desc":"Ét enkelt rørblad svinger mod et fast mundstykke på et cylindrisk rør. Akustisk særpræg: Den opfører sig som et rør som er lukket i én ende! Derfor klinger næsten kun ulige deltoner i det mørke, varme <em>chalumeau-registeret</em>, og ved overblæsning hopper den ikke til oktaven, men lige op en <strong>duodecim</strong> (oktav + kvint).","demos":[{"label":"Klarinet (chalumeau → lyst)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot & kontrafagot","tag":"Dobbelt rørblad (bas)","tagClass":"tag-peach","range":"B₁ – e² (kontrafagot fra B₂)","tuning":"Klingende i C (røret er bøjet i en U-form)","role":"Tør staccato-bas & syngende tenor","earTip":"Kort anblæst: tør, sprød og skøjeragtig; bundet: varm og træagtig som en melankolsk baryton.","desc":"Fagottens lange, koniske rør er bøjet som et U. Lyt til forskellen mellem korte, tørre staccatotoner i dybden og en varm, syngende melodi i mellemregistret. Kontrafagotten klinger en oktav dybere end noteret.","demos":[{"label":"Fagot staccato (tør)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saxofonfamilien (sopran, alt, tenor, baryton)","tag":"Saxofonen som bindeled","tagClass":"tag-lilac","range":"Afhængig af type ca. Des til ess³ (klingende)","tuning":"Som regel Es (alt/baryton) eller B (sopran/tenor)","role":"Jazz, storband, funk, soul & pop-solo","earTip":"Varmere og mere kernefuld end klarinetten, rundere end oboen – med et umiskendelig, sangbart bid.","desc":"Opfundet rundt 1840 af Adolphe Sax som en akustisk hybrid: Den forener klarinettens enkle rørblad med en vid, konisk messingkrop. Dermed overblæser den normalt i oktaven, kombinerer blæserkraft med træblæser-smidighed og lader sig bøje ekstremt fra hviskende subtone til skrigende growl.","demos":[{"label":"Alt-/tenorsaxofon (bluesfrase)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Klangfarve-sammenligning & transponerende blæseinstrumenter","facts":[{"title":"Samme tone a¹, fire forskellige verdener","text":"Hør nedenfor lige efter hinanden den samme tone <strong>a¹ (440 Hz)</strong>: <em>Fløjten</em> forbliver luftig og ren, <em>oboen</em> fokuseret og nasal, <em>klarinetten</em> rund og hul, og <em>saxofonen</em> varm og kernefuld."},{"title":"Hvorfor står det B-, Es- eller F-instrumenter i noderne?","text":"For at musikere skal beholde præcis de samme greb mellem forskellige størrelser (f. eks. alt- og barytonsaxofon)! Står der en skrevet <em>C</em> på et B-instrument, klinger en reel <em>B</em> (én heltone dybere)."},{"title":"Klangblanding i orkesteret","text":"Siden hvert træblæseinstrument har sin egen særegne overtonefarve (i modsætning til den ensartede strygefamilie), blandes de ger: Fløjte + obo giver sølvglans med kerne; klarinet + horn smelter sammen til varm fløjel."}],"demos":[{"label":"Fløjte på a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Obo på a¹ (stemmetone)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinet på a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofon på a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Messingblæseinstrumenter","subtitle":"Naturtonerække, ventiler, træk & dæmpere i lytte-sammenligning","intro":{"tag":"Læbevibrationer","tagClass":"tag-lilac","chip":"Naturtoner + mekanik","heading":"Læberne sætter luften i svingninger","body":"På trompet, horn, trombone eller tuba svinger de sammenpressede læber til musikeren direkte i kedel- eller traktmundstykket som en vibrerende membran. Uden ventiler kan et messingblæseinstrument kun spille den aktuelle <strong>naturtonerækken</strong> til sin rørlængde (som en gammel signaltrompet). <strong>Ventiler</strong> (dreje- eller stempelventiler) eller et <strong>træk</strong> kobler ind ekstra rørsløjfer på brøkdelen af et sekund og gør dermed alle 12 halvtoner spilbare."},"items":[{"name":"Trompet & flygelhorn","tag":"Lys messing (cylindrisk vs. konisk)","tagClass":"tag-peach","range":"e – c³ (klingende)","tuning":"Som regel i B eller C","role":"Fanfarer, storband-lead & glansfulde melodier","earTip":"Trompeten stråler lyst, skarpt og signalagtig; flygelhornet klinger på de samme toner mærkbart blødere, mørkere og mere fløjelsagtig.","desc":"Trompeten har et trangt, cylindrisk rør på næsten 2/3 af længden: Det gør klangen skarp, strålende og gennemtrængende når det spilles stærkt. Det beslægtede <em>flygelhornet</em> (vidt konisk) har med samme toneomfang en tydelig blødere, mørkere jazzballade-klang.","demos":[{"label":"Trompetfanfare (strålende)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flygelhorn (blødt & mørkt)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Valdhorn (horn i F / dobbelthorn)","tag":"Trangt konisk + hånd i klangstykket","tagClass":"tag-sage","range":"H₁ – f² (klingende)","tuning":"F / B dobbelthorn","role":"Episke filmmusikmelodier & varm klangbro","earTip":"Vid, edel og rund med blød indsvingning – virker som en gylden glans mellem træ- og messingblæsere.","desc":"Hornets lange rør er viklet i en spiral. Lyt til den runde klang, som ofte binder træblæsere og messingblæsere sammen. Når hornisten lukker klangstykket med højre hånd, kan tonen <em>stoppes</em>. Så får den en mere metallisk klang.","demos":[{"label":"Hornkald (kvint & terts)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (tenor- & bastrombone)","tag":"Trinløst træk (7 positioner)","tagClass":"tag-lilac","range":"E – f² (med kvartventil ned til C, bastrombone ned til H₁)","tuning":"Ikke-transponerende klingende notation (B-grundtone)","role":"Fyldige akkordtæpper, bløde glissandoer & jazztryk","earTip":"Kraftig, klar lav-mellemtone-messing – og umiskendelig så snart et sømløst trækglissando glider fra tone til tone.","desc":"I stedet for ventiler forlænger en glat U-bøjle det cylindriske røret over 7 halvtonepositioner. Udøveren kan finjustere intonationen rent på gehør og spille umiskendelige trinløse <strong>glissandoer</strong>.","demos":[{"label":"Trombone (lav-mellemtone-messing)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Tromboneglissando (træk)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & euphonium","tag":"Bred konisk bas","tagClass":"tag-peach","range":"D₁ – f¹ (kontrabastuba ned til B₂)","tuning":"Bygget i F, Es, C eller B","role":"Majestætisk subtyngde & fløjlsbløde dybharmonier","earTip":"Fyldig, rund og fløjelsdyb uden skarp summen – bærer hele messinggruppen som en blød pude.","desc":"Omtrent 3,7 m (F-tuba) til 5,5 m (B-tuba) med vidt, blødt konisk messingrør giver et overraskende varmt, rundt og blødt fundament uden skarp metallisk skraben. I harmoniorkester danner tuba og det sangbare <em>euphoniet</em> den fløjlsbløde bund.","demos":[{"label":"Tubafundament (oktav + kvint)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Forvandle messing med dæmpere i lyttesammenligning","facts":[{"title":"Spidsdæmper (Straight Mute)","text":"Kegleformet dæmper af aluminium eller fiber: kutter bas og gør trompet/trombone lys, metallisk og knivskarp (jazz & filmmusik)."},{"title":"Harmon-dæmper (Wah-Wah)","text":"Gjort ikonisk af Miles Davis: lukker klangstykket helt med kun en lille åbning i midten – intim, summende, og en hånd over åbningen skaber den klassiske »wah-wah«-effekten. Miles Davis selv tog det lille rør i midten ud."},{"title":"Kop-dæmper (Cup Mute) & plunger","text":"En kop-dæmper runder af skarpheden til røgfyldt blødhed; storbandmusikere får bogstaveligt talt hornene til at »snakke« ved at åbne og lukke en gummi-<em>plunger</em> over klokkestykket."}],"demos":[{"label":"Åben trompet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Spidsdæmper (spids klang)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon- / Wah-Wah-dæmper","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Tangentinstrumenter","subtitle":"Hammere, plektre, orgelpiper, elektromekanik & belg","intro":{"tag":"Polyfone kraftværk","tagClass":"tag-peach","chip":"Fælles tangentgrænseflade","heading":"Ét klaviatur – helt forskellige klangverdener","body":"Klaver, cembalo, pibeorgel, Fender Rhodes og harmonika deler alle det samme intuitive 12-tangentlayoutet per oktav (7 hvide, 5 sorte), så én udøver kan dække bas, fulde akkorder og melodi samtidig. Men det som sker inde i instrumentet når du trykker ned en tangent, er fysisk som nat og dag."},"items":[{"name":"Akustisk klaver & koncertflygel","tag":"Anslåede strenge (hammermekanik)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 tangenter • 27,5 – 4 186 Hz)","tuning":"Ligesvævende med strækstemning (~230 strenge)","role":"Alsidig hovedinstrument i klassisk, jazz, pop & sangskrivning","earTip":"Klart, dynamisk hammeranslag efterfulgt af lang, naturlig udklang – enormt udtryksfuldt fra hviskende svagt til tordnende stærkt.","desc":"Filtbeklædte hammere <strong>slår an</strong> stramt spændte stålstrenge (op til 3 samstemte strenge per tone!) og hopper straks tilbage så strengene får klinge frit. Når du trykker ned højre <em>sustainpedal</em>, løftes alle dæmpere samtidig, så uanslåede strenge klinger med i sympatisk resonans.","demos":[{"label":"Koncertflygel (pedalarpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo","tag":"Knipsede strenge (plektre / fjerpenne)","tagClass":"tag-sage","range":"F₁ – f³","tuning":"Ofte historiske stemninger (Werckmeister / Vallotti)","role":"Barok basso continuo & sprødt sølvagtig anslag","earTip":"Lyt efter det lyse, korte anslag. På et cembalo knipses strengen, og anslagets styrke gør kun en lille forskel for lydstyrken.","desc":"I stedet for hammere <strong>knipser</strong> et lille plekter (traditionelt ravnefjer, nu Delrin) på strengen når tangenten trykkes ned. Fingerkraften ændrer knapt lydstyrken – kontraster skabes ved at trække registre (4', 8', koblinger) og gøre akkorderne tyndere eller tættere. Rigt på lyse overtoner.","demos":[{"label":"Cembalo (sølvagtig knips)","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Pibeorgel & harmonium","tag":"Aerofon (vindlade & registre)","tagClass":"tag-lilac","range":"Pedal ned til 32' (C₂ ≈ 16,4 Hz), registre op til 1'","tuning":"Labial- og orgelpiber efter fodtal","role":"Monumental polyfoni med endeløs klang","earTip":"Tonen svækkes aldrig efter anslaget – den fylder rummet med jævn fuld styrke helt til du løfter tangenten.","desc":"Når organisten trykker på en tangent eller pedal, strømmer der luft ind i en eller flere piber. I <em>labialpiber</em> rammer luften en kant som i en blokfløjte. I <em>tungepiber</em> sætter den en metaltunge i svingninger. Lyt til en lang orgeltone. Den holder styrken, indtil tangenten slippes. I <strong>harmoniet</strong> skabes lyden af frit svingende metaltunger.","demos":[{"label":"Pibeorgel (fuld registrering)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & stagepiano","tag":"Elklaver med metalstave","tagClass":"tag-peach","range":"73 til 88 tangenter (E₁ – e⁴)","tuning":"Metalstave og magnetiske pickupper","role":"Jazz, neo-soul, popballader & lo-fi","earTip":"Klokkeagtig, varmt anslag (som et sart metalklokkespil) over en blød grundtone, ofte badet i blød tremolo.","desc":"I et <strong>Fender Rhodes</strong> slår små hamre på metalstave. Magnetiske pickupper opfanger svingningerne. Lyt til forskellen mellem et let og et kraftigt anslag. Den bløde, klokkeagtige tone får en tydeligere kant, når du spiller kraftigere.","demos":[{"label":"Fender Rhodes (neo-soul-voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & clavinet","tag":"Tonehjul, registre & funk-ikoner","tagClass":"tag-sage","range":"2 manualer + baspedaler (C – c⁴)","tuning":"9 registre + roterende Leslie-kabinet","role":"Gospel, soul, jazztrio, funk & klassisk rock","earTip":"Sprødt perkussivt tangentklik ved anslag, cremet orgelklang og hvirvlende Leslie-glød.","desc":"<strong>Hammond B3</strong> blander sinusbølger som skabes elektromagnetisk af roterende tonehjul via 9 <em>registre</em> (i orgelfodtal!) og sender dem gennem en roterende <em>Leslie-højttaler</em>. Det elektromekaniske <strong>clavinetet</strong> slår an ægte strenge med gummipuder – Stevie Wonders umiskendelige funkvåben.","demos":[{"label":"Hammond-registre (jazzvoicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Harmonika & bandoneon","tag":"Fritunger + belg","tagClass":"tag-lilac","range":"f – a³ (diskantklaviatur; basserne klinger lavere)","tuning":"Fritungerækker (ofte let ustemt for musette-glød)","role":"Tango, chanson, verdensmusik, folkemusik & samtidsmusik","earTip":"Lyt til den varme klang. Når to rækker af tunger er stemt en anelse forskelligt, hører du en let pulseren i tonen.","desc":"Når du trækker eller skubber <em>bælgen</em>, strømmer der luft forbi små metaltunger. Prøv at lytte til en lang tone. Den kan vokse i styrke, mens den klinger. <em>Bandoneonet</em> har en særlig plads i argentinsk tango.","demos":[{"label":"Harmonika (musettemelodi)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Én tangent, fire fysiske verdener i direkte sammenligning","facts":[{"title":"Kurven gør hele forskellen","text":"Hør præcis den samme C-durakkord på alle fire instrumenter under: <em>klaver</em> slår an og klinger langsomt ud, <em>cembalo</em> knipser lyst og kort, <em>orgel</em> holder uendelig, og <em>Rhodes</em> klinger klokkeagtig blødt."},{"title":"Dynamik med fingre vs. luft","text":"På klaver og Rhodes styrer anslagshastigheden lydstyrken direkte. På cembalo og pibeorgel ændrer registræne fylden, mens belgtrykket former hver frase på harmonika."}],"demos":[{"label":"Klaver (c-dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (c-dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgel (c-dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (c-dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Klimpreinstrumenter & guitarer","subtitle":"Nylon, stål, pickupper, elbas, harpe & verdens klimpreinstrumenter","intro":{"tag":"Klimpreimpuls","tagClass":"tag-sage","chip":"Klart anslag & naturlig udklang","heading":"Hvor du slår an, former klangen","body":"At slå an en streng med finger, negl eller plekter skaber en markant transient (anslag), efterfulgt af høje overtoner som dør ud hurtigere end grundtonen. Slå an tæt ved <strong>stolen</strong> (<em>sul ponticello</em>) for lys metallisk snert; slå an blødt over <strong>gribebrættet</strong> (<em>sul tasto</em>) for rund, harpelignende varme."},"items":[{"name":"Klassisk guitar (nylon) & stålstrengsguitar","tag":"Akustiske resonanskasser","tagClass":"tag-peach","range":"E – h² (klingende • noteret +1 oktav)","tuning":"Standard: E – A – d – g – h – e¹","role":"Akkordkomp, fingerspil, flamenco & sangskrivning","earTip":"Nylon lyder blødt, rundt og træagtig; stålstrenge gnistrer mærkbart lysere, længere og mere metallisk.","desc":"Nylonstrengede <em>klassiske guitarer</em> charmerer med rund varme, tydelig skille mellem stemmer og blødt anslag. <em>Stålstrengsguitarer</em> har højere strengespænding og skærer rent gennem tætte mixer med gnistrende akkordslag.","demos":[{"label":"Klassisk guitar (nylon, varm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Stålstrengsguitar (lys)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elguitar & signalkede","tag":"Magnetiske pickupper + forstærker","tagClass":"tag-lilac","range":"E – e³ (klingende • noteret +1 oktav; plus bend & flageoletter)","tuning":"E – A – D – G – H – E (plus drop-stemninger)","role":"Funkriff, klare clean-klange, crunch & syngende soloer","earTip":"Rent lyder den krystalklart og direkte; med overdrive eller forvrængning forvandler tætte overtoner tonerne til syngende rockriff.","desc":"En massiv elguitar giver næsten ingen akustisk rumlyd alene: trådspoler (<em>pickupper</em>) oversætter vibrerende stålstrenge til elektrisk strøm. <strong>Single coils</strong> (Strat/Tele) lyder spændstig og glasklart; tospolede <strong>humbuckere</strong> (Læs Paul) fjerner brum og pumper tyk, cremet mellemtone – brakt til live af forstærkere, overdrive og effekter.","demos":[{"label":"Elguitar clean (kvartvoicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elguitar overdrive (rockriff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Elbas (4-, 5-strengs & båndløs)","tag":"Bro mellem stortromme & harmoni","tagClass":"tag-sage","range":"E₁ (eller H₂ på 5-strengs) – g¹ (klingende • noteret +1 oktav)","tuning":"E₁ – A₁ – D – G","role":"Groove-anker med trommer, harmonisk bund på tværs af genrer","earTip":"Fast, defineret lavt anslag én oktav under guitaren – smelter rytme og akkordgrundtoner sammen til ét anker.","desc":"Ligger én oktav under guitaren og stemmes som kontrabas – men med bånd for præcis intonation. Spillet med fingrene gløder den rundt og fyldig; med plekter bidder den rent gennem rockemixer; <strong>slap &amp; pop</strong> (tommelslag + nap) tænder funk; og <em>båndløs bas</em> glider med flydende vokalvibrato.","demos":[{"label":"Elbasgroove (oktav & kvint)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Koncertharpe (dobbeltpedalharpe)","tag":"47 strenge & 7 dobbeltpedaler","tagClass":"tag-peach","range":"Ces₁ – ges⁴ (over 6,5 oktaver)","tuning":"Diatonisk (rød = C, blå/sort = F)","role":"Glitrende glissandoer, arpeggioer & orkestral glød","earTip":"Vægtløs, klokkeagtig rislende klang med lang udklang – umiskendelig i fejende harpeglissandoer.","desc":"Hver af koncertharpens 47 strenge svarer til ét diatonisk skalatrin. Syv fodpedaler med tre hak hver (♭, ♮, ♯) stemmer umiddelbart om hver oktav af et tonenavne mekanisk – så et glitrende glissando over alle strenge kan klinge i én enkelt akkord.","demos":[{"label":"Harpeglissando (pentatonisk)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolin & banjo","tag":"Kompakte folk- og akustiske farver","tagClass":"tag-sage","range":"d – a³ (banjo fra d, mandolin fra g, ukulele fra c¹)","tuning":"Ukulele: g¹–c¹–e¹–a¹ • Mandolin: samme som violin","role":"Solrig akkompagnement, bluegras, folk & indiepop","earTip":"Ukulelen er let, lys og luftig; mandolinen glitrer med dobbeltstreng-tremolo; banjoen smælder klart fra sit trommeskind.","desc":"Den hawaiianske <strong>ukulelen</strong> bruger 4 bløde nylonstrenge i re-entrant stemning (øverste streng er stemt lyst!). <strong>Mandolinen</strong> har fire par stålstrenge stemt som en violin. På en <strong>banjo</strong> driver stolen et stramt trommeskin – noget som giver den ultradirekte, spændstige snerten.","demos":[{"label":"Ukulele (solrigt klimprekomp)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (sprød twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Verdens klimpreinstrumenter: oud, sitar & koto","tag":"Globale strengetraditioner","tagClass":"tag-lilac","range":"Ca. D – g² (afhængig af tradition)","tuning":"Oud: båndløs (maqam) • Sitar: resonansstrenge","role":"Arabisk maqam-musik, indiske ragaer & klassisk japansk musik","earTip":"Oud lyder varmt, rundt og træagtig uden bånd; sitar summer med glitrende overtoner over resonansstrenge.","desc":"Den båndløse arabiske <strong>ouden</strong> er den historiske forfader til den europæiske lut – det glatte gribebræt åbner for kvarttoner og neutrale tertser. Den indiske <strong>sitaren</strong> har op til 13 resonansstrenge som væver en glitrende overtoneglorie, mens Japans <strong>koto</strong> knipser 13 lange silke- eller nylonstrenge over flytbare stoler.","demos":[{"label":"Oud (varm maqam-frase)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Hør anslagssted direkte: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (over gribebrættet)","text":"At slå an nær midten af strengen fremhæver grundtonen og varme lave overtoner – rundt, klokkeagtig og blødt."},{"title":"Sul ponticello (tæt ved stolen)","text":"At slå an lige ved stolen vækker høje overtoner – præcis samme tone bliver lys, metallisk, slank og skarp."}],"demos":[{"label":"Sul tasto (blødt over gribebrættet)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (lyst ved stolen)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektroniske & studioinstrumenter","subtitle":"Synthesizer-byggeklodser, FM, samplere, effekter & DAW","intro":{"tag":"Lyddesign & produktion","tagClass":"tag-sage","chip":"Elektrofonisk & digitalt","heading":"Fra fysisk resonans til at forme lydbølger direkte","body":"Akustiske instrumenter arver deres klangfarve fra træ, messing eller skind. Elektroniske instrumenter starter med rå elektriske spændinger eller digitale bølgeformer – så du kan forme præcis hvor mange overtoner som findes, hvor hurtigt en tone rammer og hvordan den udvikler sig over tid."},"items":[{"name":"Subtraktive synthesizere (analog & virtuel analog)","tag":"Oscillator + filter + envelope","tagClass":"tag-sage","range":"Hele det hørbare område (20 Hz subbas til ultradiskant)","tuning":"Volt/oktav eller MIDI (inklusive mikrotonalt)","role":"Massive basser, savtand-leads, fyldige analoge pads","earTip":"Rik, overtonetæt kerne som stryger jævnt fra mørkt og dæmpet til strålende lyst når resonansfilteret åbnes og lukkes.","desc":"<strong>1. Oscillator (VCO)</strong> frembringer bølger med mange overtoner som <em>savtak</em> (alle deltoner – fed &amp; strygerlignende), <em>firkant/puls</em> (firkant: kun ulige deltoner, smallere puls lægger til lige – hul til nasal), eller <em>trekant/sinus</em> (ren/sub). <strong>2. Filter (VCF)</strong> former lysheden med <em>cutoff</em> og <em>resonans</em>-stryg! <strong>3. Envelope (ADSR)</strong> styrer Attack, Decay, Sustain og Release.","demos":[{"label":"Solostemme med savtaksbølge (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filterbevægelse (cutoff + resonans)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Varm analog pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, wavetable- & granulærsyntese","tag":"Digitale klangverdener","tagClass":"tag-lilac","range":"Rene toner til skiftende filmiske teksturer","tuning":"Sample-præcis / mikrostembar","role":"Klokkelyde og elklaverer fra 1980’erne, moderne bas og klangflader","earTip":"Glasagtige, klokkelignende eller metallisk glitrende overtoner som forvandler sig hurtigt i selve anslaget.","desc":"Ved <strong>FM-syntese</strong>, som du måske kender fra Yamaha DX7, ændrer én svingning frekvensen af en anden. Lyt efter metalliske klokker, sprøde elklaverer og markante baslyde. <strong>Wavetable-synthesizere</strong> skifter gradvist mellem forskellige bølgeformer, mens <strong>granulærsyntese</strong> deler en optagelse op i små lydkorn og sætter dem sammen på nye måder.","demos":[{"label":"FM-klokker / DX7-karakter","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Svævende pad-voicing","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplere, Mellotron & trommemaskiner (808 / 909 / MPC)","tag":"Sampling & stegsekvensering","tagClass":"tag-peach","range":"Fuldt toneomfang via resampling","tuning":"Kromatisk spilbar via tangenter & pads","role":"Hip-hop, house, techno, popbeats & orkestermockups","earTip":"Du genkender en 808-subbaslinje på den runde, dybe sinustyngden med et kort stortrommetryk helt i starten.","desc":"En <strong>sampler</strong> fanger enhver lyd fra virkeligheden – kor, vinylbreaks, fodtrin – og lægger den udover et klaviatur (foregrebet af den båndbaserede <em>Mellotronen</em>!). Klassiske trommemaskiner som Roland <em>TR-808</em> gav os ikoniske syntetiske lilletrommer, klap og koklokker – og at forlænge den dybe sinustromme bliver lige til moderne hip-hop- og trap-subbasmelodier!","demos":[{"label":"Hør 808-subbaslinje","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effekter & klangformning (klang, delay, chorus, drive)","tag":"Rum, bevægelse & mætning","tagClass":"tag-lilac","range":"Efter ethvert signal – akustisk eller elektronisk","tuning":"Tørt / vådt blandingsforhold","role":"Rumdybde, rytmiske ekkoer & klangfarve","earTip":"Rumklang pakker tonen ind i en blød rumklangshale; delay gentager den tydelig som et rytmisk ekko.","desc":"<strong>Rumklang (reverb)</strong> giver dig en fornemmelse af rummets størrelse. Med <strong>delay</strong> hører du tydelige gentagelser. <strong>Chorus og phaser</strong> giver bevægelse i klangen ved at ændre små tids- eller faseforskelle. <strong>Mætning og overdrive</strong> tilfører overtoner.","demos":[{"label":"Tørt signal","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Rumklang (rum)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (ekko)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuelle instrumenter & studiomix","tag":"Det moderne lydstudie","tagClass":"tag-sage","range":"Databaseret musikmiljø","tuning":"Tonehøjde & automatisering i realtid","role":"Komponering, arrangering, mixning & mastering","earTip":"Gode mixer føles rene og åben fordi EQ, kompression og panorering giver hver lyd sin egen tydelige plads.","desc":"En moderne <em>Digital Audio Workstation (DAW)</em> samler båndmaskiner, effektrack og hele virtuelle orkestre på én skærm. Via <strong>MIDI</strong> styrer du softwaresynths eller enorme samplebiblioteker, former frekvensrum med <strong>equalizere (EQ)</strong>, tæmmer topper med <strong>kompressorer</strong> og holder lyder levende med <strong>automatisering</strong>.","demos":[{"label":"Hør varm synth-lagdeling","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"De 4 kernebyggeklosser i enhver synthesizer","facts":[{"title":"1. Oscillator (OSC)","text":"Oscillatoren skaber en bølgeform, f.eks. en sinus-, trekant-, savtaks- eller firkantbølge. Frekvensen bestemmer tonehøjden, og bølgeformen præger klangen."},{"title":"2. Filter (VCF)","text":"Former lysheden som en mejsel: et lavpasfilter kutter diskant, mens <em>resonans</em> fremhæver grænsefrekvensen."},{"title":"3. Envelope (ADSR)","text":"En kurve med fire faser styrer f.eks. lydstyrken. <em>Attack</em> er tiden, indtil lyden når sit højeste niveau. <em>Decay</em> er tiden, indtil den falder til det niveau, den holder, mens du holder tangenten nede (<em>Sustain</em>). Når du slipper tangenten, bestemmer <em>Release</em>, hvor hurtigt lyden dør ud."},{"title":"4. LFO (modulation)","text":"En langsom, uhørbar oscillator (0,1–10 Hz) som rytmisk bevæger tonehøjde (vibrato), lydstyrke (tremolo) eller filterets grænsefrekvens."}]}},"ensembles":{"title":"Orkestre, band & ensembler","subtitle":"Hvorfor dusinvis af instrumenter sammen forbliver klare i stedet for grød","intro":{"tag":"Arrangement & frekvensrum","tagClass":"tag-peach","chip":"Klanglig arbejdsdeling","heading":"Hemmeligheden bag god instrumentering: frekvens + rolle","body":"Når 80 symfonikere eller 5 rockemusikere spiller samtidig, skal hvert instrument have sit eget <strong>frekvensfelt</strong> (bas, mellemtone, diskant) og en tydelig <strong>rytmisk eller harmonisk opgave</strong>. Hvert klassisk ensemble har vokset frem for at løse præcis det puslespil."},"items":[{"name":"Symfoniorkesteret (~70–100 musikere)","tag":"4 klassiske familier","tagClass":"tag-peach","range":"Kontrabas-sub til piccolofløjteglans (~29 Hz – > 4 kHz)","tuning":"Kammertone a¹ = 440–443 Hz","role":"Enormt dynamisk spænd & orkestral farvepalet","earTip":"Et bredt, bærende strygertæppe som fundament, kronet med klare træblæserklange og strålende messinghøjdepunkter.","desc":"Hvorfor sidder over 50 strygere overfor kun 2–4 træblæsere eller messingblæsere? Fordi én trompet skærer lige gennem ti violiner! Store strygergrupper væver den varme, bærende <em>klangvævet</em>, solistiske træblæsere tegner smidige melodier, messingen rejser mægtige højdepunkter, og pauker &amp; slagtøj driver dramaet.","demos":[{"label":"Strygertæppe + messingfanfare","ensembleKey":"ens-orchestra"}]},{"name":"Kammermusik (strygekvartet & blæsekvintet)","tag":"Solistisk gennemsigtighed","tagClass":"tag-sage","range":"4–5 ligeværdige stemmer i samtale","tuning":"Ren, levende ensembleintonation","role":"Intimt sammenspil som i firestemt SATB-sang","earTip":"Hver enkelt stemme forbliver krystalklar at følge – som en nær samtale mellem fire ligeværdige partnere.","desc":"En klassisk <strong>strygekvartet</strong> (2 violiner, bratsch, cello) spejler et firestemt kor: ensartet klangfarve, knivskarp klarhed og smidig kontrapunkt. <strong>Blæsekvintetten</strong> (fløjte, obo, klarinet, fagot + valthorn!) gør det stik modsatte – fem kontrasterende stemmer bundet blødt sammen af det varme horn.","demos":[{"label":"Strygekvartet (4 stemmer bygger op)","ensembleKey":"ens-quartet"}]},{"name":"Storband & jazzcombo","tag":"Kompgruppe vs. blæserrække","tagClass":"tag-lilac","range":"Tæt jazzarrangering (blokvoicings)","tuning":"Swingfrasering & kald-og-svar","role":"Drivende walking bas & trommer under stablede blæsere","earTip":"En jævn swingpuls fra ridebækken og walking bas under stramme, synkoperede blæserstød.","desc":"Storband deler sig rent i to: <strong>kompgruppen</strong> (trommer, kontrabas/elbas, klaver, guitar) leverer uafbrudt groove, swing og akkorder, mens <strong>blæserrækken</strong> (5 saxofoner, 4 tromboner, 4 trompeter) kaster skarpe jazzvoicings (som <em>Drop-2-akkorder</em>) frem og tilbage i medrivende kald-og-svar.","demos":[{"label":"Storband (walking bas + blæserrække)","ensembleKey":"ens-bigband"}]},{"name":"Moderne pop-, rock- & funkband","tag":"Tydelige frekvensfelt","tagClass":"tag-peach","range":"Subbasgulv til vokalpræsens og luft","tuning":"Tæt sammenspil mellem stortromme & bas","role":"Stram groove, fængende hooks & tydelig vokal i fokus","earTip":"Stortromme og elbas svejser gulvet sammen, lilletrommen markerer 2 & 4, og tangenter/guitarer fylder mellemtonen med plads til vokalen.","desc":"<strong>Stortromme + basguitar (eller 808)</strong> låser sig sammen i dybbasen (40–250 Hz). <strong>Lilletromme &amp; hi-hat</strong> rammer ind rytmen. <strong>Guitarer, tangenter eller synths</strong> fylder den varme mellemtone (300 Hz – 3 kHz), men trækker sig høflig lidt tilbage i versene for at give pusterum til <strong>hovedvokalen</strong> (1–4 kHz).","demos":[{"label":"Bandgroove (trommer + bas + klaver)","ensembleKey":"ens-rockband"}]},{"name":"Kor & vokalensemble (SATB)","tag":"Stemmer som instrument","tagClass":"tag-lilac","range":"Bas E til sopran c³ (SATB)","tuning":"Fleksibel ren intonation uden faste tangenter","role":"Sømløs akkordblanding, tekst & menneskelig varme","earTip":"Sømløs blanding af sopran, alt, tenor og bas – ofte renere og mere strålende a cappella end noget tangentinstrument.","desc":"Et blandet kor deler sig som en strygekvartet i fire stemmegrupper (<strong>sopran, alt, tenor, bas</strong>). Fordi menneskestemmer kan justere tonehøjden trinløst, låser rene tertser og kvinter sig svævningsfrit – en glød du hører ekstra tydelig i barbershop og a cappella.","demos":[{"label":"SATB-kor (bas → sopran)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Gyldne regler for gennemsigtig sammenspil","facts":[{"title":"Giv alle sit eget frekvensgulv","text":"Hvis bas, venstre hånd på klaver og trombone alle spiller tætte akkorder under 150 Hz samtidig, bliver det grød med det samme. Gode arrangementer fordeler bas, mellemtone og diskant rent."},{"title":"Spørgsmål og svar (Call & Response)","text":"I stedet for at alle spiller uafbrudt, skifter grupperne på: mens vokalen bærer melodien, hviler blæserne – og hopper ind i pauserne."},{"title":"Scene- & stereodybde","text":"I en koncertsal sidder de svagere stryger foran mens kraftig messing og slagtøj sidder bagest; i studio spreder panorering instrumenterne til venstre, midten og højre."}]}}};
const MODES_ENCYCLOPEDIA_DA = [{"id":"lydian","name":"Lydisk","family":"major","familyLabel":"Durfamilien","brightness":"1 / 7 • Strålende & svævende","badgeClass":"badge-peach","rootLabel":"C","stammton":"4. kirketoneart (de hvide tangenter fra F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Forstørret kvart (♯4, f.eks. Fis over C)","vamp":"I – II (C – D)","desc":"Sammenlign med dur, og lyt efter den forstørrede kvart. Syng fra C op til Fis og videre til G. Halvtonetrinnet mellem Fis og G giver lydisk sin svævende klang.","usage":"<strong>Musikalsk brug:</strong> Bruges ofte i science fiction &amp; filmmusik (John Williams <em>E.T.</em>, <em>The Simpsons</em>-temaet, Danny Elfman), udtryksfuld guitarsolo (Joe Satriani, Steve Vai) og svævende maj7(♯11)-akkorder i jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jonisk (dur)","family":"major","familyLabel":"Durfamilien","brightness":"2 / 7 • Afbalanceret & klar","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. kirketoneart – vores almindelige durskala (c-dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Ren kvart (4) + skarp ledetone (7 → 1)","vamp":"I – IV – V – I","desc":"Den joniske skala er den velkendte durskala. Syng den opad, og læg mærke til de to halvtonetrin fra E til F og fra H til C.","usage":"<strong>Musikalsk brug:</strong> Grundpilaren i vestlig funktionsharmonik, klassiske symfonier, opløftende popomkvæd og folkemelodier der klarhed og glæde står i centrum.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydisk","family":"major","familyLabel":"Durfamilien","brightness":"3 / 7 • Jordnær & drivende","badgeClass":"badge-peach","rootLabel":"C","stammton":"5. kirketoneart (de hvide tangenter fra G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Lille septim (♭7, f.eks. B over C)","vamp":"I – ♭VII (C – B)","desc":"Sammenlign med dur. I stedet for ledetonen H hører du B. Syng B op til C, og mærk, at det sidste trin nu er en heltone.","usage":"<strong>Musikalsk brug:</strong> Almindelig i klassisk rock, funk, keltisk folkemusik og reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), og førstevalget i jazz over dominantseptimakkorder (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorisk","family":"minor","familyLabel":"Molfamilien","brightness":"4 / 7 • Fløjlsblød & groovy","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2. kirketoneart (de hvide tangenter fra D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Hævet stor sekst i mol (♮6, f.eks. A over C)","vamp":"i – IV (Cm – F)","desc":"Sammenlign med ren mol. I c-dorisk hører du A i stedet for As. Lyt efter den store sekst over C, og syng G – A – B for at høre de to heltonetrin.","usage":"<strong>Musikalsk brug:</strong> Udbredt i funk, soul, modal jazz og progrock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) samt keltiske folkemelodier.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Æolisk (ren mol)","family":"minor","familyLabel":"Molfamilien","brightness":"5 / 7 • Alvorlig & melankolsk","badgeClass":"badge-sage","rootLabel":"C","stammton":"6. kirketoneart (de hvide tangenter fra A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Lille sekst (♭6, f.eks. As) + lille septim (♭7)","vamp":"i – ♭VI – ♭VII (Cm – As – B)","desc":"I ren mol hører du både lille terts, lille sekst og lille septim. Syng G – As – B – C. Lyt efter halvtonetrinnet fra G til As og de to efterfølgende heltonetrin.","usage":"<strong>Musikalsk brug:</strong> Overalt i rockballader, pophymner i mol (Adele, <em>All Along the Watchtower</em>), R&amp;B og episke filmtrailere. I modsætning til dorisk lys ♮6 sukker ♭6 blødt ned i kvinten.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygisk","family":"minor","familyLabel":"Molfamilien","brightness":"6 / 7 • Mørk & eksotisk","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3. kirketoneart (de hvide tangenter fra E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Lille sekund lige over grundtonen (♭2, f.eks. Des → C)","vamp":"i – ♭II (Cm – Des)","desc":"Det første trin fra C til Des er kun en halvtone. Syng Des ned til C, og sammenlign med bevægelsen fra D til C i ren mol.","usage":"<strong>Musikalsk brug:</strong> Sjælen i spansk flamenco (ofte med stor terts som <em>frygisk dominant</em>), heavy metal &amp; djent (Metallica), mørke trapbeats og spændingsmusik i thrillere.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrisk","family":"minor","familyLabel":"Molfamilien","brightness":"7 / 7 • Formindsket & ustabil","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7. kirketoneart (de hvide tangenter fra H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Formindsket kvint (♭5, f.eks. Ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Des)","desc":"Ligesom i frygisk er der kun en halvtone fra C til Des. Lyt så efter den formindskede kvint Ges. Grundtreklangen C – Es – Ges har en tydelig spænding.","usage":"<strong>Musikalsk brug:</strong> Sjældent som hel hovedtoneart (f.eks. følelsen i Björks <em>Army of Me</em>, progmetal), men uundværlig i jazz over halvformindskede akkorder (iiø7 i mol-ii–V–i-vendinger) og spændingsmusik.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonisk mol (bonusvariant)","family":"variant","familyLabel":"Molvariant","brightness":"Dramatisk • Klassisk, nyklassisk & Mellemøsten","badgeClass":"badge-peach","rootLabel":"C","stammton":"Ren mol med hævet 7. trin som ledetone (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Ledetone (7) og forstørret sekund (♭6 → 7, 3 halvtoner!)","vamp":"i – V7 (Cm – G7)","desc":"I harmonisk mol er 7. trin hævet. I c-mol får du H i stedet for B. Syng As – H – C. Det store spring fra As til H er en forstørret sekund, og H er ledetonen til C.","usage":"<strong>Musikalsk brug:</strong> Giver moltonearter en dominantseptimakkord på 5. trin (Bach, Mozart, flamenco, nyklassisk guitar som Yngwie Malmsteen). Dens 5. kirketoneart giver <em>frygisk dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodisk mol (jazzmol)","family":"variant","familyLabel":"Molvariant","brightness":"Elegant • Film noir, moderne jazz & fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Præcis som dur, kun med lille terts (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 kombineret med hævet ♮6 og ledetone 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"I opadgående melodisk mol er både 6. og 7. trin hævet i forhold til ren mol. I klassisk musik bruges ofte ren mol på vej ned. I jazz bruges den opadgående form i begge retninger.","usage":"<strong>Musikalsk brug:</strong> Den gådefulde klang i film noir (mMaj7) og moderskalaen til jazzfavoritter som lydisk dominant (4. kirketoneart) og altereret skala (7. kirketoneart).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_DA = [{"id":"key-0","group":"neutral","sigBadge":"0 fortegn","majorName":"c-dur","minorName":"a-mol","rootMidi":60,"minorMidi":57,"accidentalList":"Ingen kryds eller b-er (kun hvide tangenter)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Klassisk startpunkt på klaver, blokfløjte & stemmeopvarmning"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"g-dur","minorName":"e-mol","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fis (ledetone til G)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fis°","instrumentTip":"Elsket af strygere (løse G/D/A/E-strenge) & akustisk guitar"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"d-dur","minorName":"h-mol","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fis, Cis","chords":"I D · ii Em · iii Fism · IV G · V A · vi Hm · vii° Cis°","instrumentTip":"Brillant, festlig orkestertoneart (baroktrompeter, violin, cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"a-dur","minorName":"fis-mol","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fis, Cis, Gis","chords":"I A · ii Hm · iii Cism · IV D · V E · vi Fism · vii° Gis°","instrumentTip":"Åben, glødende og uanstrengt på guitar og strygere"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"e-dur","minorName":"cis-mol","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fis, Cis, Gis, Dis","chords":"I E · ii Fism · iii Gism · IV A · V H · vi Cism · vii° Dis°","instrumentTip":"Typisk elguitar-, blues- og klassisk rock-toneart (dyb løs E-streng)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"h-dur (= ces-dur)","minorName":"gis-mol (= as-mol)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fis, Cis, Gis, Dis, Ais (enharmonisk ces-dur med 7♭)","chords":"I H · ii Cism · iii Dism · IV E · V Fis · vi Gism · vii° Ais°","instrumentTip":"Overraskende ergonomisk under pianofingrene fordi alle 5 sorte tangenter ligger naturlig til rette"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"fis-dur / ges-dur","minorName":"dis-mol / es-mol","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fis, Cis, Gis, Dis, Ais, Eis) eller 6♭ (B, Es, As, Des, Ges, Ces)","chords":"I Fis/Ges · ii Gism/Asm · iii Aism/Bm · IV H/Ces · V Cis/Des · vi Dism/Esm · vii° Eis°/F°","instrumentTip":"Ligger lige overfor c-dur i cirklen (tritonuspol!). Enharmonisk vejkryds"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"des-dur (= cis-dur)","minorName":"b-mol (= ais-mol)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: B, Es, As, Des, Ges (enharmonisk cis-dur med 7♯)","chords":"I Des · ii Esm · iii Fm · IV Ges · V As · vi Bm · vii° C°","instrumentTip":"Elsket romantisk klaver-, soul- og jazzballadetoneart (fløjlsblød under sorte tangenter)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"as-dur","minorName":"f-mol","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: B, Es, As, Des","chords":"I As · ii Bm · iii Cm · IV Des · V Es · vi Fm · vii° G°","instrumentTip":"Stor favorit i jazzstandarder, harmoniorkester & R&B-/popballader"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"es-dur","minorName":"c-mol","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: B, Es, As","chords":"I Es · ii Fm · iii Gm · IV As · V B · vi Cm · vii° D°","instrumentTip":"Heroisk symfonitoneart (Beethovens Eroica); ideel for altsaxofon & messing"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"b-dur","minorName":"g-mol","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: B, Es","chords":"I B · ii Cm · iii Dm · IV Es · V F · vi Gm · vii° A°","instrumentTip":"Hverdagstoneart i jazz, storband, brassband & B-trompeter/-klarinetter"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"f-dur","minorName":"d-mol","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: B (H sænket til B)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Varm, pastoral klang; behagelig beliggenhed for horn, fløjter & kor"}];
const CIRCLE_OF_FIFTHS_DA_DATA = {"C":{"sig":"0 fortegn","major":"c-dur","minor":"a-mol","enharmonic":"","acc":"Ingen kryds eller b-er (kun hvide tangenter på klaveret)","trick":"Nulpunktet kl. 12 i kvintcirklen: alle stamtoner som reference.","vibe":"Åben og neutral: ideel at starte med, for kor og bladlæsning."},"G":{"sig":"1 kryds (♯)","major":"g-dur","minor":"e-mol","enharmonic":"","acc":"1♯: Fis (ledetone til G)","trick":"Sidste kryds (Fis) + 1 halvtone op = g-dur.","vibe":"Åben og klangrig på akustisk guitar, strygere og i folk/pop."},"D":{"sig":"2 kryds (♯)","major":"d-dur","minor":"h-mol","enharmonic":"","acc":"2♯: Fis, Cis","trick":"Sidste kryds = Cis → 1 halvtone op = d-dur.","vibe":"Strålende toneart for strygere, rock og orkester."},"A":{"sig":"3 kryds (♯)","major":"a-dur","minor":"fis-mol","enharmonic":"","acc":"3♯: Fis, Cis, Gis","trick":"Sidste kryds = Gis → 1 halvtone op = a-dur.","vibe":"Varm og lys på guitar, violin og for sang."},"E":{"sig":"4 kryds (♯)","major":"e-dur","minor":"cis-mol","enharmonic":"","acc":"4♯: Fis, Cis, Gis, Dis","trick":"Sidste kryds = Dis → 1 halvtone op = e-dur.","vibe":"Elguitarens, bluesens og den klassiske rockens hjemmebane."},"B":{"sig":"5 kryds (♯) / 7♭","major":"h-dur","minor":"gis-mol","enharmonic":"Enharmonisk: ces-dur (7♭) / as-mol","acc":"5♯: Fis, Cis, Gis, Dis, Ais","trick":"Sidste kryds = Ais → 1 halvtone op = h-dur.","vibe":"Ligger overraskende godt under fingrene på klaver (bruger alle 5 sorte tangenter)."},"F#":{"sig":"6 kryds / 6 b-er","major":"fis-dur","minor":"dis- / es-mol","enharmonic":"Enharmonisk bro kl. 6: fis-dur (6♯) klinger præcis ens som ges-dur (6♭: Ges–As–B–Ces–Des–Es–F).","acc":"6♯: Fis, Cis, Gis, Dis, Ais, Eis  (eller 6♭: B, Es, As, Des, Ges, Ces)","trick":"Lige overfor c-dur (tritonuspol!): herfra er b-er ofte lettere at læse.","vibe":"Rik, glitrende klangfarve, elsket i gospel, R&B og impressionisme."},"Db":{"sig":"5 b-er (♭) / 7♯","major":"des-dur","minor":"b-mol","enharmonic":"Enharmonisk: cis-dur (7♯) / ais-mol","acc":"5♭: B, Es, As, Des, Ges","trick":"Den næst sidste b-en er Des → des-dur!","vibe":"Fløjlsblød og romantisk, elsket af jazzpianister og i ballader."},"Ab":{"sig":"4 b-er (♭)","major":"as-dur","minor":"f-mol","enharmonic":"","acc":"4♭: B, Es, As, Des","trick":"Næstsidste b = As → as-dur.","vibe":"Blød og bred: en ægte klassiker for jazzstandarder, soul og blæsere."},"Eb":{"sig":"3 b-er (♭)","major":"es-dur","minor":"c-mol","enharmonic":"","acc":"3♭: B, Es, As","trick":"Næstsidste b = Es → es-dur.","vibe":"Edel og kraftfuld for messingblæsere, altsaxofon og symfoniorkester."},"Bb":{"sig":"2 b-er (♭)","major":"b-dur","minor":"g-mol","enharmonic":"","acc":"2♭: B, Es","trick":"Næstsidste b = B → b-dur.","vibe":"Hovedtonearten i storband, trompet, klarinet og moderne jazz."},"F":{"sig":"1 b (♭)","major":"f-dur","minor":"d-mol","enharmonic":"","acc":"1♭: B (H sænkes til B)","trick":"Husk, at ét fast b kan betyde f-dur eller d-mol. Lyt efter grundtonen for at afgøre, hvilken toneart du hører.","vibe":"Varm og pastoral, elsket af kor, horn og viseballader."}};
const CIRCLE_ROLES_DA = {"major":{"I":"Tonika","ii":"Supertonika","iii":"Mediant","IV":"Subdom.","V":"Dominant","V7":"Dom. 7","vi":"Parallelmol","vii°":"Form. ledetone"},"minor":{"i":"Moltonika","ii°":"Formindsket","III":"Parallel-dur","iv":"Molsubdom.","v":"Nat. dom.","V7":"Harm. dom. 7","VI":"Submediant","VII":"Subtonika"}};
registerKnowledgeBundle("da",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_DA,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_DA,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_DA,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_DA,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_DA,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_DA,"melodyReferenceCopy":MELODY_REFERENCE_COPY_DA,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_DA,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_DA,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_DA,"solfegeSteps":SOLFEGE_STEPS_DA,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_DA,"knowledgeArticles":KNOWLEDGE_ARTICLES_DA,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_DA,"physicsOvertones":PHYSICS_OVERTONES_DA,"categoryHelpGuides":CATEGORY_HELP_GUIDES_DA,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_DA,"instrumentModules":INSTRUMENT_MODULES_DATA_DA,"modesEncyclopedia":MODES_ENCYCLOPEDIA_DA,"keysCircleData":KEYS_CIRCLE_DATA_DA},"renderers":{"arranging":renderArrangingReferenceHTML_DA,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_DA,"instrumentModule":renderInstrumentModuleHTML_DA,"intervalNamingGuide":getIntervalNamingGuideHTML_DA,"keys":renderKeysReferenceHTML_DA,"modes":renderModesReferenceHTML_DA,"notation":renderNotationReferenceHTML_DA,"physics":renderPhysicsReferenceHTML_DA,"rhythmInstruments":renderRhythmInstrumentsHTML_DA,"rhythm":renderRhythmReferenceHTML_DA,"singAndPlay":renderSingAndPlayReferenceHTML_DA,"vocals":renderVocalsReferenceHTML_DA},"circleData":CIRCLE_OF_FIFTHS_DA_DATA,"circleRoles":CIRCLE_ROLES_DA});
