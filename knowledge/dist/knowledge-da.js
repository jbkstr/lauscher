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
          Vælge hvilke instrumenter eller stemmer som bærer hovedmelodien, baslinjen, harmoniske tæpper og rytmisk puls – og hvordan klangfarverne deres smelter sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spændingsbue</strong>
          Forme den følelsesmæssige rejsen, fra intim intro gennem vers og før-omkvæd til højdepunkt, bro og outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; akkordlegging (voicing)</strong>
          Fordele toner mellem dyb bas, varm mellemtone og klar diskant, så hvert instrument får pusterum uden at det bliver grumsete.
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
        Præcis den samme sangen med de samme fire akkorder kan lyde som en <strong>intim pianoballade</strong>, en <strong>drivende funkgroove</strong>, et <strong>firestemt a cappella-korværk</strong> eller <strong>episk orkestral filmmusik</strong>. Arrangementet afgør genre, følelsesmæssigt tyngde og gennemsigtighed:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styre lytterens opmærksomhed:</strong> Menneskeøret kan bevidst følge højst <strong>2 til 3 musikalske elementer samtidig</strong>. Et godt arrangement skaber rum i mellemtonen for vokal eller solomelodi i stedet for at begrave dem under konkurrerende stemmer.
        </li>
        <li>
          <strong>2. Oversette følelse &amp; stil:</strong> Liggende strygerakkorder skaber varme og vidde, stramme blæserstøt giver energi, og én enkelt fingerspillet guitar giver nærhed og sårbarhed.
        </li>
        <li>
          <strong>3. Undgå lyttetræthed (lagdelingsprincippet):</strong> Hvis alle instrumenter spiller uafbrudt fra takt 1, falder øret af efter 30 sekunder. Ved at lægge til og tag bort lag del for del forbliver hvert omkvæd og vers friskt.
        </li>
        <li>
          <strong>4. Tilpasse musikken til ægte ensembler:</strong> Enten du skriver for skoleband, strygekvartet, SATB-kor, storband eller solopiano: arrangering skræddersyr stykket til tilgængelige instrumenter, toneomfang og udøvere.
        </li>
        <li>
          <strong>5. Bygge overganger &amp; »musikalsk lim«:</strong> Optakter, trommefills, vandrende baslinjer, crescendoer og brat stilheder (<em>breaks</em>) binder delene sammen så hver overgang føles selvfølgelig.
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
        Enten det er popproduktioner, jazzensembler eller orkesterpartiturer: klare arrangementer fordeler instrumenterne i <strong>fire tydelige funktionele roller</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hovedmelodi / fokus (forgrund):</strong> Sangstemmen eller soloinstrumentet som bærer hovedmelodien og fortællingen. Alt andet støtter denne linje.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elbas, kontrabas, tuba, venstre hånd på piano) og trommer/percussion låser sig sammen for at forankre grundtonen og pulsen.</li>
        <li><strong>3. Harmonisk fyld &amp; komp (mellemgrund):</strong> Strygere, korakkorder, orgel-/synthpads eller rytmiske guitar-/pianoakkorder giver harmonisk farve og varme.</li>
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
      <h4>Hvorfor nogle arrangementer lyder glasklare – og andre grumsete</h4>
      <p>
        Den almindeligste fejlen i arrangering er at la piano, guitar og strygere spille fulde akkorder i præcis samme mellemoktav (<code>C3–C4</code>), så de maskerer hinanden og fortrænger vokalen.
      </p>
      <ul class="k-physics-list">
        <li><strong>Overtoneregelen (vidt i bassen, tæt i diskanten):</strong> Under <code>C3</code> falder tætte toner ind i samme kritiske bånd i øret. Tætte tertser eller sekunder i bassen lyder grumsete og urolig (<em>Low-Interval Limit</em>). Forankre dybet med <strong>grundtoner, oktaver og kvinter</strong>, og læg tertser, septimer og farvetoner (<code>9, 11, 13</code>) i mellemtonen og diskanten!</li>
        <li><strong>Tæt beliggenhed vs. åbent / Drop-2-beliggenhed:</strong> Ved at flytte den næst øverste tonen i en tæt firklang én oktav ned (<em>Drop-2</em>) får du umiddelbart en rik, bred, filmisk klang for strygere, blæsere eller kor.</li>
        <li><strong>Rytmisk udfylding:</strong> Hvis to instrumenter deler register, giv dem kontrasterende rytmer – for eksempel liggende helnoder på strygere kombineret med stramme sekstendedelsslag på akustisk guitar.</li>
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
          <strong>Spørgsmål &amp; svar (Call &amp; Response):</strong> Når sangstemmen afslutter en frase og har to slag pause, svarer et blæserløb, guitarmotiv eller klaverfill præcis i det åbn rummet – sådan bliver akkompagnement en samtale.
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
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; tjekkliste</span>
        <span class="k-ratio-chip">Nyt lys på samme toner</span>
      </div>
      <h4>Skift stemningen uden at forandre én eneste tone i melodien</h4>
      <p>
        En af de mest udtryksfulde teknikerne i arrangering er <strong>reharmonisering</strong>: melodien forbliver 100 % uændret mens du skifter ud akkorderne under – for eksempel en enkel <code>c-dur (I)</code> med en varm <code>Fmaj7 (Ivmaj7)</code>, en bittersød <code>Fm6 (iv6)</code> eller en rik <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) over enkle treklange (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Præcis samme melodi filmisk reharmoniseret</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5-spørgsmåls tjekkliste for dine egne arrangementer:</strong></div>
        <div>1. <strong>Hvem står i rampelyset præcis nu?</strong> Kun ét element bør kræve hovedrollen om gangen.</div>
        <div>2. <strong>Hvor er pusterommerne?</strong> Placer fills og modstemmer i pauserne til hovedmelodien.</div>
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
        <span class="k-card-tag tag-sage">1. Den store ideen</span>
        <span class="k-ratio-chip">3:2 • 12 tonearter</span>
      </div>
      <h4>Hvad er kvintcirklen – og hvorfor er den en cirkel?</h4>
      <p>
        Lige efter oktaven (<code>2:1</code>) er den <strong>rene kvinten (3:2)</strong> det stærkeste akustiske slægtskabet i musikken. Klatrer du stadig én kvint opad fra <strong>C</strong> (<code>C → G → D → A → E → H → Fis…</code>), heves præcis én tone i skalaen på hvert trin for at danne den nye ledetone til næste toneart – sådan kommer det <strong>ét kryds (♯)</strong> til med klokken. Går du mod klokken i kvinter nedad (det samme som opad i <strong>kvarter</strong>: <code>C → F → B → Es → As → Des → Ges</code>), bliver klangen blødere trin for trin og det kommer <strong>én b (♭)</strong> til på hvert trin.
      </p>
      <p>
        Efter 6 trin i begge retninger mødes kryds- og b-siden kl. <strong>6 (Fis / Ges)</strong>, der 6 kryds og 6 b-er i ligesvævende stemning klinger på præcis de samme pianotangentene. Efter 12 kvinter er du tilbage på C (<strong>enharmonisk lighed</strong>). I stedet for at terpe 12 løse skalaer får du ét eneste musikalsk kompas!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Med klokken (+1 ♯) • Kvinter opad</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Klangen bliver lysere trin for trin. Rækkefølge på kryssene: <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (huskeregel: <em>Ferske Citroner Giver Dejlig Aroma Efter Hinanden</em>).</p>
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
            Se på blokken med 3 felt i cirklen over: tonika din plus venstre og højre nabo giver dig <strong>alle 6 vigtigste diatoniske akkorder</strong> i tonearten (<code>IV – I – V</code> yderst + <code>ii – vi – iii</code> inderst)! Tusindvis af pop-, rock-, vise- og gospelhits bruger ingenting udenfor denne kompakte blokken.
          </div>
          <div class="physics-fact-item">
            <strong>2. Uanstrengt transponering &amp; capobrug</strong>
            For højt at synge? Skub akkordblokken på 3 felt med eller mod klokken langs cirklen – forholdene forbliver identiske (<code>I–V–vi–IV</code> i C flytter lige til <code>G–D–Em–C</code>, eller <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Naturlige toneartskifter (modulationer)</strong>
            Nabofelt skiller sig kun med <strong>én enkelt tone</strong> (6 af 7 toner er lige!), så overganger fra vers til bro lyder silkebløde. At hoppe lige over cirklen (6 trin / tritonuspol) ændrer næsten hver tone for maksimal filmisk kontrast.
          </div>
          <div class="physics-fact-item">
            <strong>4. Hurtigere hørelære &amp; nodelæsning</strong>
            Læg mærke til hvordan berømte jazz- og popprogressioner (<code>iii – vi – ii – V – I</code>) vandrer felt for felt <em>mod klokken</em> gennem yder- og inderringen! Øret begynder at føle grundtoner nærmest geometrisk i stedet for at gætte i blinde.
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
          <li><strong>Bryd »kun C &amp; G«-vanen:</strong> Tag en ny frase, skala eller akkordkadence og flyt ét trin med klokken hver dag (<code>C → G → D → A</code>) eller mod klokken gennem de blæserevenlige b-tonearterne (<code>F → B → Es → As</code>). På 12 dage har du udforsket hele klaviaturet eller halsen.</li>
          <li><strong>Lyt til kvintcirkelsekvenser (<code>vi–ii–V–I</code>):</strong> Tæl bagud mod kl. 12: hver akkord virker som en lille dominant som trækker mod næste felt! Tryk på afspil under for at høre denne magnetiske tiltrækningen i c-dur.</li>
          <li><strong>Lån én nabofarve (bidominanter):</strong> Spiller du i c-dur og vil ha ekstra driv ind mod <code>G (V)</code>? Gå ét trin med klokken for at hente <code>Fis</code> og forvandle mol-<code>ii (Dm)</code> til en lys <strong>D7 (V/V)</strong> som peger lige mod G!</li>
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
        <span clas="k-card-tag ${mod.intro.tagClass}">${mod.intro.tag}</span>
        <span class="k-ratio-chip">${mod.intro.chip}</span>
      </div>
      <h4>${mod.intro.heading}</h4>
      <p>${mod.intro.body}</p>
    </article>
  ` : "";

  const itemCards = (mod.items || []).map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span clas="k-card-tag ${item.tagClass}">${item.tag}</span>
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
            <button clas="btn-tool" data-play-inst="true" data-style="${d.style}" data-nodes="${d.notes}" data-dur="${d.dur}" data-step="${d.step}">▶ ${d.label}</button>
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
          <li><strong>3. Store &amp; små par (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Disse fem størrelserne findes i to varianter som skiller sig med <strong>1 halvtone</strong>:<br>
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
        En <strong>skala</strong> er simpelthen en række toner ordnet efter tonehøjde (f.eks. C–D–E–F–G–A–H–C). En <strong>toneart</strong> beskriver hele det <em>magnetiske tyngdekraftsystemet</em> rundt en hjemtone: den bestemmer hvilepunktet dit (<strong>tonika / grundtone</strong>), karakteren (lys <strong>dur</strong> vs. dyb <strong>mol</strong>) og hvilke toner som holdes fast hævet (♯) eller sænket (♭) gennem de <strong>faste fortegnene</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Hvorfor findes fortegn?</strong>
          Hver durskala kræver præcis samme trinformel: <code>1 – 1 – ½ – 1 – 1 – 1 – ½</code> (halvtone mellem 3–4 og 7–8). Flytter du fra C op til <code>G</code>, ligger 7. trin (<code>F</code>) for lavt – ved at hæve den til <code>Fis</code> gendanter du den ægte ledetone.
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
          <p><strong>Rækkefølge på krysstonearter:</strong> <em>G, D, A, E, H, Fis</em>.<br><strong>Rækkefølge på kryssene:</strong> <code>Fis – Cis – Gis – Dis – Ais – Eis</code> (huskeregel: »<em>Ferske Citroner Giver Dejlig Aroma Efter Hinanden</em>« – det nyeste krydset er altid 7. trin / ledetonen!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Mod klokken: b-tonearter (♭)</h5>
          <p><strong>Rækkefølge på b-tonearter:</strong> <em>F, B, Es, As, Des, Ges</em>.<br><strong>Rækkefølge på b-ene:</strong> <code>B – Es – As – Des – Ges – Ces</code> (huskeregel: »<em>Kun En Abe Danser Gerne Cha-cha</em>«). Tommelfingerregel: den <strong>næst sidste b-en</strong> giver dig durtonika!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pythagoræisk komma &amp; enharmonik:</strong> Stabler du 12 rene 3:2-kvinter, havner du ~23,5 cent højere end 7 oktaver (det <em>pythagoræiske kommaet</em>). Moderne <strong>12-toners ligesvævende stemning</strong> fordeler denne lille forskellen jævnt over alle 12 trin, så <code>fis-dur</code> (6♯) og <code>ges-dur</code> (6♭) mødes sømløst på præcis de samme pianotangentene.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Fuldstændig atlas over de 12 tonearter</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrer tonearter efter fortegn">
      <button clas="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Alle 12 tonearter</button>
      <button clas="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 fort.)</button>
      <button clas="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Kryds (♯)</button>
      <button clas="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">B-er (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span clas="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; parallel ${k.minorName}</h4>
          <p><strong>Fortegn:</strong> ${k.accidentalList}</p>
          <p><strong>Diatoniske treklange:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button clas="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName}-kadence</button>
            <button clas="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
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
      <h4>Hvorfor blæseinstrumenter læser andre fortegn end pianoet</h4>
      <p>
        Mens piano, strygere og tværfløjte læser i <strong>klingende tonehøjde (i C)</strong>, transponerer mange blæseinstrumenter så de samme noterede grebene fungerer ens på store og små størrelser:
      </p>
      <ul class="k-physics-list">
        <li><strong>B-instrumenter (trompet, klarinet, tenorsaxofon):</strong> En noteret <code>C</code> klinger som klingende <code>B</code> (en stor sekund lavere på trompet og klarinet; tenorsaxofon klinger enda én oktav lavere, en stor none). Når bandet spiller i <code>b-dur (2♭)</code>, læser trompeten kun <code>c-dur (0 fort.)</code>!</li>
        <li><strong>Es-instrumenter (altsaxofon, barytonsaxofon):</strong> En noteret <code>C</code> klinger som klingende <code>Es</code> (en stor sekst lavere på altsaxofon; barytonsaxofon klinger enda én oktav lavere). Når ensemblet grooves i <code>es-dur (3♭)</code>, spiller altsaxofonen uanstrengt med i <code>c-dur</code>.</li>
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
        <span class="k-ratio-chip">Relativ vs. parallel</span>
      </div>
      <h4>Hvad er egentlig kirketonearter (kirketonearter)?</h4>
      <p>
        En <strong>kirketoneart</strong> opstår når du bruger præcis det samme toneforråd, men vælger en anden tone som hvilepunkt og <strong>hjem (tonika)</strong>. Holder du dig udelukkende til de hvide pianotangentene (tonerne i c-dur), giver hver starttone sit eget mønster af hel- og halvtoner: start på <code>D</code> for <em>dorisk</em>, <code>E</code> for <em>frygisk</em>, <code>F</code> for <em>lydisk</em>, <code>G</code> for <em>mixolydisk</em>, <code>A</code> for <em>æolisk</em> eller <code>H</code> for <em>lokrisk</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Relativ (samme tangenter)</h5>
          <p>Nyttig for oversigt på klaviaturet: »D-dorisk bruger præcis de samme tangenter som c-dur.« For øret kan det være svært i starten, fordi C hele tiden prøver at høres ud som hjemme.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Parallel (samme grundtone!)</h5>
          <p><strong>Nøglen til hørelære:</strong> Spil alle 7 kirketonearter fra <code>C</code>! Da afslører én karaktertone stemningen med det samme (f.eks. <code>C → Fis</code> = lydisk, <code>C → B</code> = mixolydisk).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Det modale lyshedsspektret</span>
        <span class="k-ratio-chip">Lys → Mørk</span>
      </div>
      <h4>Sorteret efter lyshed (langs kvintcirklen)</h4>
      <p>
        Ordner du de 7 kirketonearter fra lysest til mørkest i stedet for trin 1–7, synker bogstaveligt talt <strong>én enkelt tone én halvtone ned</strong> på hvert trin – præcis langs kvintcirklen:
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
      <button clas="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Alle (${MODES_ENCYCLOPEDIA_DA.length})</button>
      <button clas="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Durfamilien (3)</button>
      <button clas="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Molfamilien (4)</button>
      <button clas="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Molvarianter (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span clas="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (eksempel på ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Karaktertone:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Trinformel:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button clas="btn-tool" data-play-mode-scale="${m.id}">▶ Skala (${m.rootLabel})</button>
            <button clas="btn-tool" data-play-mode-vamp="${m.id}">▶ Akkordfølge: ${m.vamp}</button>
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
        <li><strong>Undgå hovedtoneartens tritonus:</strong> Indenfor tonerne i c-dur danner <code>F</code> og <code>H</code> tritonusen i G7, som straks trækker øret tilbage til C. Skriver du i D-dorisk eller G-mixolydisk? Undgå at hvile på G7 → C, så forbliver den valgte kirketonearten i centrum.</li>
        <li><strong>Støt dig på modale to-akkordfølger:</strong> I stedet for lange firerrækker pendler modale grooves rolig mellem tonikaakkorden og naboakkorden som fremhæver <strong>karaktertonen</strong> (f.eks. løfter <code>Cm – F</code> i C-dorisk frem den lyse <code>A</code>-en).</li>
        <li><strong>Forankre med en borduntone (orgelpunkt):</strong> En liggende åben grundtone + kvint i bassen låser straks det modale hjemmet – så hver melodisk farve over træder krystalklart frem.</li>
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
      <h4>Hvordan tonehøjde &amp; tid festes på papiret</h4>
      <p>
        Standardnotation fungerer som en musikalsk graf: den <strong>lodrette aksen</strong> viser tonehøjden (højere på siden = højere frekvens, lavere = dybere tone), mens den <strong>vandrette aksen</strong> går gennem tiden fra venstre mod højre.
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
        <li><strong>Videnskabelig tonenotation:</strong> Enstreget C er <code>C4</code> og kammertonen A er <code>A4</code> = 440 Hz. Én oktav højere er <code>C5</code>, én oktav lavere <code>C3</code>. Pianoet går fra <code>A0</code> til <code>C8</code>.</li>
        <li><strong>Helmholtz-notation (dansk/tysk og ældre fagbøger):</strong> Store bogstaver mod små bogstaver med strøgtegn. <code>C</code> (stor oktav) = C2, <code>c</code> (lille oktav) = C3, <code>c'</code> (enstreget oktav) = C4, <code>c''</code> (tostreget) = C5, <code>c'''</code> (trestreget) = C6. Under stor oktav kommer <code>C₁</code> (kontra, = C1) og <code>C₂</code> (subkontra, = C0).</li>
        <li><strong>Hvorfor store og små bogstaver?</strong> Navnene stammer fra gammel tysk orgeltabulatur: dybe toner blev skrevet med store bogstaver, lysere med små, og hver nye oktav fik et strøg over bogstaven – deraf »enstreget«, »tostreget« osv. Huskeregel for små bogstaver: antal strøg + 3 = oktavnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>F-nøgle: C2, C3, C4</h5>
          <p>Tre C-er med én oktavs afstand: <code>C2</code> på 2. hjælpelinje under, <code>C3</code> i 2. mellemrum og <code>C4</code> på 1. hjælpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-nøgle: C4, C5, C6</h5>
          <p>G-nøglen fortsetter videre: <code>C4</code> på 1. hjælpelinje under, <code>C5</code> i 3. mellemrum og <code>C6</code> på 2. hjælpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle oktaverne på pianoet samlet:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (subkontra, <code>C₂ – H₂</code>): kun de tre dybeste pianotangentene, fra <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oktav 1</strong> (kontra, <code>C₁ – H₁</code>): de dybeste bastoner, f.eks. dybe <code>E1</code> på kontrabas og elbas (41 Hz).</li>
        <li><strong>Oktav 2</strong> (stor, <code>C – H</code>): f.eks. C-strengen på cello og dybe <code>E2</code> på guitar.</li>
        <li><strong>Oktav 3</strong> (lille, <code>c – h</code>): kerneområdet for mandsstemmer; laveste tone på violin er <code>G3</code>.</li>
        <li><strong>Oktav 4</strong> (enstreget, <code>c' – h'</code>): enstreget C og kammertonen <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (tostreget, <code>c'' – h''</code>): lyse kvindestemmer, tværfløjte og violin.</li>
        <li><strong>Oktav 6</strong> (trestreget, <code>c''' – h'''</code>): piccolo og højeste soprantoner – Nattens dronning synger op til <code>F6</code>.</li>
        <li><strong>Oktav 7</strong> (firstreget, <code>c'''' – h''''</code>), efterfulgt af kun <code>C8</code>, den lyseste pianotangenten.</li>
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
        Den glødende orange linje markerer <strong>ankertonen</strong> til hver nøgle. Fest det ene holdepunktet i hukommelsen, så læser du hurtigt alle andre linjer og mellemrum.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-nøgle (G-nøgle)</h5>
          <p>Midtspiralen slynger sig rundt <strong>2. linje nedenfra = g' (G4)</strong>. Standard for sang (sopran/alt), violin, fløjte, trompet, guitar og højre hånd på piano.</p>
          <p><strong>Huskeregler (nedenfra → op):</strong> Linjer <em>E4 – G4 – H4 – D5 – F5</em> (»En God Hund Drikker Friskt«); mellemrum danner <em>F4 – A4 – C5 – E5</em> (»FACE«).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hør ankertone G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>F-nøgle (F-nøgle)</h5>
          <p>De to prikker rammer ind <strong>4. linje nedenfra = f (F3)</strong>. Uundværlig for venstre hånd på piano, cello, kontrabas, elbas, trombone, fagot og dybe stemmer.</p>
          <p><strong>Huskeregler (nedenfra → op):</strong> Linjer <em>G2 – H2 – D3 – F3 – A3</em> (»Gode Hunde Danser For Alle«); mellemrum <em>A2 – C3 – E3 – G3</em> (»Alle Cellister Elsker Grød«).</p>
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
        <div><strong>Den samme enstreget C (C4) binder alle tre nøglerne sammen:</strong> I <strong>G-nøgle</strong> hviler C4 på 1. hjælpelinje <em>under</em>; i <strong>altnøgle</strong> sidder den midt på <em>(linje 3)</em>; og i <strong>F-nøgle</strong> svæver den på 1. hjælpelinje <em>over</em>!</div>
        <div><strong>Specialnøgler (blik fremover):</strong> <strong>Tenornøglen</strong> flytter den samme C-nøglen op til 4. linje for høje cello-, fagot- og trombonepartier, mens oktavnøgler (G-nøgle med et lille 8-tal under eller over) transponerer guitar eller piccolo én oktav uden virvar af hjælpelinjer.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Læse op til 3 hjælpelinjer</span>
        <span class="k-ratio-chip">±3 hjælpelinjer</span>
      </div>
      <h4>Læse over og under systemet uden at tælle langsomt</h4>
      <p>
        Når toner stiger over linje 5 eller dykker under linje 1, forlænger korte vandrette streger – kaldt <strong>hjælpelinjer</strong> – nodesystemet kun for disse toner. Denne træneren dekker op til <strong>3 hjælpelinjer i begge retninger</strong> – kerneområdet du møder i ægte orkester-, band- og pianonoter.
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
            <li><strong>Enharmonisk forveksling:</strong> På pianoet klinger <code>F♯</code> og <code>G♭</code> på præcis samme tangent – skrivemåden på papiret viser hvilken retning harmonien løser sig op i.</li>
            <li><strong>Nordisk/tysk vs. internationalt:</strong> I dansk og tysk tradition hedder stamtonen <strong>H</strong>, mens sænket H hedder <strong>B</strong> (internationalt kaldes disse <code>B</code> og <code>B♭</code>)! Du kan bytte mellem begge systemer når som helst under <em>Indstillinger</em>.</li>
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
        I stedet for at trykke <code>♯</code> eller <code>♭</code> foran hver takt står faste fortegn lige <strong>ved nøglen</strong> og ændrer automatisk disse toner i <strong>hver oktav</strong>, helt til et opløsningstegn (<code>♮</code>) ophæver det.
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
        Tænk dig en huske som svinger jævnt og blødt frem og tilbage: hvis du tegner den rolige op-og-ned-bevægelsen over tid, får du en <strong>sinusbølge</strong> (<em>sinuskurve</em>). Den er den reneste byggeklodsen i naturen – kun <strong>én enkelt frekvens</strong> uden noget ekstra. Ægte instrumenter vibrerer derimod langt mere sammensat fordi de blander mange ekstra bølger samtidig.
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
          <span>Hvor kraftig bølgen skubber frem og tilbage (decibel, db) bestemmer lydstyrken uden at skifte tonehøjden.</span>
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
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sagtan (skarp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspekteret</span>
        <span class="k-ratio-chip">20 Hz – 20 khz</span>
      </div>
      <h4>Klang-fingeraftryk: hvad skjuler sig egentlig i én tone?</h4>
      <p>
        Når et piano og en guitar spiller præcis samme <code>C4</code>, hører du forskellen på brøkdelen af et sekund – selv om grundtonen er identisk! Hemmeligheden er <strong>frekvensspekteret</strong>: hver ægte tone består af en hel buket sinusbølger som klinger samtidig.
      </p>
      <p>
        Se på et spekter (som en EQ-graf i musikappen din) som et røntgenbillede af lyd: helt til venstre står grundtonen (<code>1×</code>), og til højre strækker de hurtigere overtoner sig udover (<code>2×</code> til <code>10×</code>). Vælg en klang under for at se og høre opskriften:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button clas="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinustone:</strong> Kun én enkelt søjle ved 1× – nul overtoner. Lyder krystalrent, næsten sterilt, uden højere frekvenser som farver klangen.">▶ Sinusbølge (C4)</button>
          <button clas="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-nodes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Stærk grundtone støttet af runde nedre overtoner som fader blødt ud opad – det giver pianoet sin fyldige, varme klang.">▶ Pianosample (C4)</button>
          <button clas="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-nodes="C4" data-dur="1.5" data-spec-desc="<strong>Guitar (sample):</strong> Klimprede strenge sender mærkbart mere energi ind i de midterste og øvre søjlerne – der kommer den lyse kanten og plekteranslaget fra.">▶ Guitarsample (C4)</button>
          <button clas="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-nodes="C4" data-dur="1.6" data-spec-desc="<strong>Strygere (sample):</strong> Buen holder selv høje overtoner (6×–10×) i stadig bevægelse – noget som giver en silkeblød glans som bærer let gennem en mix.">▶ Strygersample (C4)</button>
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
          <strong>Mellemtone &amp; varme (250 Hz – 2 khz)</strong>
          <span>Vokal, pianoklang, guitarakkorder. Dette område giver fylde – presser du for meget, lyder det hurtigt boksagtig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Præsens &amp; skarphed (2 – 6 khz)</strong>
          <span>Konsonanter (»T«, »K«), plekterklik, snerten i en lilletromme. Menneskeøret er ekstra følsomt her.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 khz)</strong>
          <span>Bækkensus, pust i vokal, fin gnist helt op til den øvre grænse for menneskelig hørelse.</span>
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
        Stiplede linjer markerer <strong>1 hel svingning af grundtonen (grøn)</strong>. Under står <strong>2. tone (orange)</strong> – og spor 3 nederst tegner i realtid den <strong>sammensatte bølgen</strong>, præcis sådan den rammer trommehinden din.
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
        <span class="k-card-tag tag-peach">4. Naturens indebygde skala</span>
        <span class="k-ratio-chip">1× til 12× grundtone</span>
      </div>
      <h4>Stående bølger &amp; den harmoniske overtonerækken (1.–12.)</h4>
      <p>
        Hold en guitarstreng fast i begge ender og slå den an: enderne må stå stille, så strengen svinger både som én stor bue OG deler sig samtidig i halvdeler (2× så hurtigt), tredeler (3×), fjerdedele (4×)… Det betyder at én enkelt tone i smug indeholder en hel stige af overtoner!
      </p>
      <p>
        Tryk på brikkerne under! Læg mærke til de lilla markerede tonerne <strong>7</strong> og <strong>11</strong> (den klassiske »alpehorn-fa«): de ligger lige <em>mellem</em> pianotangentene – rå, naturlige overtoner.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_DA.map(ot => `
          <button clas="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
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
        <button clas="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_DA.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hele rækken (1–12)</button>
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
        Spil to strenge som er næsten ens stemt, så falder bølgetoppene sammen et øjeblik (dobbelt så stærkt) før de modvirker hinanden (svagere). Den langsomme »wah-wah-wah«-pulseringen kaldes <strong>svævning</strong>. Antal pulser i sekundet er ens den nøjagtige <strong>Hz-forskellen</strong> mellem tonerne – så snart de stemmer rent, forsvinder svævningen!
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
      <h4>Hvorfor ikke ét eneste piano på jorden er »helt rent«</h4>
      <p>
        Et mærkelig lune i matematikken: stabler du 12 matematisk rene kvinter (3:2) efter hinanden, skyter du forbi 7 rene oktaver med omtrent <strong>23,5 cent</strong>! Stemmer du et piano strengt rent for c-dur, lyder fjerne tonearter som fis-dur smertefuldt surt.
      </p>
      <p>
        Den smarte løsningen bag moderne musik er <strong>ligesvævende temperatur</strong>: oktaven deles i 12 helt lige små trin. Nu fungerer hver sang i alle tonearter – selv om den store terts (C–E) på pianoet ligger <strong>14 cent højere</strong> end i ren naturstemning. Sammenlign teoretisk ren stemning med ægte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren naturstemning (5:4)</h5>
          <p>Ingen svævning – smelter blødt sammen, men fungerer ikke rent i alle tonearter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren terts (5:4 · Stabil)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / ligesvævende (+14 ct)</h5>
          <p>Ægte studiopianosamples: let skimmer – rent spilbar i alle 12 tonearter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoters (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano c-dur (sample)</button>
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
        Hvert instrument tager sit eget klangområde så grooven forbliver stram: <strong>Kick</strong> i dybbasen, <strong>Lilletromme</strong> kraftfuldt i mellemtonen, <strong>Hi-hat &amp; shaker</strong> glitrende i diskanten.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Bandgroove (Kick + Skarp + Hat + Shaker)</button>
      </div>
    </div>
  ` : "";

  return ensembleCard + list.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span clas="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split(" (")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>Rolle:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button clas="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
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
      <h4>Hvad som holder ethvert musikstykke sammen i takt</h4>
      <p>
        Næsten all musik trækker vejret på en jævn hjerterytme: <strong>pulsen (eller slaget)</strong>. Hvor hurtigt pulsen går, måles i <strong>BPM</strong> (<em>Beats per Minute</em>, slag per minut). En <strong>taktart</strong> samler slagene i faste, gentoge takter – tydeligst mærkbart på det betonede <strong>første slaget</strong>.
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
        <li><strong>Ottendedelsnoder:</strong> To lige slag per puls (<em>1-og – 2-og</em>).</li>
        <li><strong>Trioler:</strong> Tre lige noder jævnt fordelt over ét slag (<em>1-tri-ol – 2-tri-ol</em>).</li>
        <li><strong>Sekstendedelsnoder:</strong> Fire tætte slag per puls (<em>1-e-og-a</em>) – motoren i funkgrooves og trap-hihats.</li>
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
        I midten går den faste fjerdedelspulsen. Tryk på et hvilket som helst mønster yderst for at bytte sømløst på næste slag – eller slå på <strong>Auto-tur</strong> med klokken.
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
          <p>En <strong>synkope</strong> flytter trykket til de ubetonede »og«-slagene. I <strong>swing</strong> ruller ottendedelerne ujævnt (omtrent i et spændstig 2:1-triolforhold i stedet for lige 1:1).</p>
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
        I det øjeblikket du spiller og synger samtidig, deler to helt forskellige systemer præcis den samme puls: <strong>hænderne</strong> dine (muskelhukommelse, akkordgrep, anslag) og <strong>stemmen</strong> din (pust, tonehøjde, tekst). Arbejdsminnet kan simpelthen ikke styre to <em>helt nye</em> mønstre samtidig.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sæt minst én hånd på autopilot</strong>
          Hver gang stemme og hænder kolliderer, styrer hjernen begge aktivt endnu. Løsning: øv akkompagnementet (eller sanglinjen) til det går af sig selv, som at gå i en trappe.
        </div>
        <div class="physics-fact-item">
          <strong>Lås rytmen først, derefter tonehøjden</strong>
          De fleste stop er rytmiske, ikke sure toner! Så snart en stavelse falder mellem to slag eller tangentanslag, stanser hænderne – med mindre begge rytmer først er samkørt.
        </div>
        <div class="physics-fact-item">
          <strong>Nyn først på »La« eller »Du«</strong>
          At huske sangtekst tager enorm hjernekapacitet. Ved at nynne melodien på én neutral stavelse først frigør du opmærksomhed til ren tonehøjde og groove.
        </div>
        <div class="physics-fact-item">
          <strong>Én fælles indre puls</strong>
          La en rolig tikkende fod eller en metronom være chefen – stemmen jager ikke hånden, og hånden venter ikke på stemmen; <em>begge</em> hægter sig på slaget.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Effektiv øvning i 5 trin</span>
        <span class="k-ratio-chip">Fremgangsmåte</span>
      </div>
      <h4>Den afprøvede 5-stegsmetoden for enhver sang</h4>
      <p>
        I stedet for altid at starte fra takt 1 og snuble over den samme overgang hver gang, deler du koordineringen kort op i fem målrettede trin:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Snakketesten (automatiser hænderne):</strong> Spil kun grooven eller akkordmønsteret i loop i 1–2 minutter, til du kan tælle højt til 20 eller småsnakke rolig samtidig. Hakker hånden mens du snakker, giv instrumentet 5 minutter alene først.
        </li>
        <li>
          <strong>2. Snak teksten i rytmen:</strong> Slå an akkorderne mens du <strong>sier teksten stramt i takt</strong> på én behagelig taletone. Når sangmelodien er borte, kender du straks hvilke stavelser som falder på slaget og hvilke som ligger imellem.
        </li>
        <li>
          <strong>3. Marker fysiske ankerpunkter:</strong> Find nøjagtige mødepunkter: <em>»Bastommelfingeren rammer på ordet ‘nat’«</em> eller <em>»‘fri’ falder præcis på opslaget mellem 2 og 3.«</em> Hjernen koordinerer uanstrengt rundt konkrete anker!
        </li>
        <li>
          <strong>4. Ribb ned akkorderne &amp; loop 1–2 takter:</strong> Begynd bogstaveligt talt med <strong>ét akkordslag på slag 1</strong> og syng frit over. Når det sidder støt, tilføj slag 3 og hent så tilbage hele slag- eller klimpremønsteret – altid i stramme looper på 1–2 takter!
        </li>
        <li>
          <strong>5. Langsomt film (60 %) &amp; »spøgelsessang«:</strong> Halver næsten tempoet. Ved drejningerne indsatser former du melodien lydløst med munden én runde mens du spiller, nynner den lavt i næste runde og synger derefter ud for fuldt.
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
          <strong>Øvelse 1 – Snakke- &amp; tælletjek:</strong> Spil en blød fireakkordsprogression (<code>I – V – vi – IV</code>) med jævnt guitar- eller pianomønster mens du læser højt et afsnit eller tæller baglæns fra 20 til 1. Regel: grooven får ikke vakle en millimeter.
        </li>
        <li>
          <strong>Øvelse 2 – Slag-1-anker:</strong> Spil hver akkord én gang på slag 1 (som holdt helnode) og syng hele verset over den åbn klangen. Sådan træner du frasering, åndedrætskontrol og bløde akkordskifter uden hastværk.
        </li>
        <li>
          <strong>Øvelse 3 – Bordun-intonation:</strong> Hold en åben grundtone + kvint som bordun (<code>C3 + G3</code>) på instrumentet mens du synger melodier eller intervaller over. Træner renhed uden forstyrelse fra akkordskifter.
        </li>
        <li>
          <strong>Øvelse 4 – Foregribelse &amp; »4-og«-fælden:</strong> Pop- og soulvokal kommer ofte ind et halvt slag <em>tidligere</em> (på <code>4-og</code>) mens guitar eller piano skifter stramt på slag 1. Klap jævne fjerdedele og syng fraser som starter præcis på »og«.
        </li>
        <li>
          <strong>Øvelse 5 – Bevægelig bas vs. holdt sangtone:</strong> Loop en enkel baslinje (f.eks. <code>C – F – G – C</code>) mens stemmen holder én stabilt tone (<code>G</code>, kort en none over F) – eller snu det: hold én fast akkord og syng skalaer blødt op og ned.
        </li>
        <li>
          <strong>Øvelse 6 – 20-sekunders mobiltjek:</strong> Tag op én kort loop på mobilen og lyt lige tilbage. At lytte uden at spille selv afslører straks tabte slag eller jagende tempo.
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
        <span class="k-ratio-chip">Guitar, piano &amp; stemme</span>
      </div>
      <h4>Instrumentspecifikke tip som sparer dig for uger med frustration</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitar: hold pendelen i gang</strong>
          Slaghånden fungerer som en uafbrudt metronompendel (<em>Ned – Op – Ned – Op</em>). Stop aldrig underarmen, heller ikke ved pauser eller synkoperede sangoptakter – kun spring over strengene i luften.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: byg én rytme ad gangen</strong>
          Start rent med <em>grundtoner i venstre hånd på slag 1 + sang</em>. Læg så til rolige treklange i højre hånd på 1 og 3. Travle ottendedelskomp eller modmelodier kommer helt til slut.
        </div>
        <div class="physics-fact-item">
          <strong>Transponér til et behagelig beliggenhed</strong>
          At presse sig op til ubehagelig høje sangtoner ødelægger håndkoordineringen umiddelbart. Ikke nøl med at sette på en <strong>capo</strong> eller transponere ±2 halvtoner så stemmen bærer afslappet.
        </div>
        <div class="physics-fact-item">
          <strong>Planlæg pusten som noder</strong>
          Man snubler ofte præcis mellem sætninger i stedet for midt i en takt! Sæt bevidst af ét fjerdedelsslag til at trække vejret før omkvædet begynder, mens instrumentet går rolig videre.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-bonustips:</strong> Prøv i øvelserne <strong>Solfège</strong> og <strong>Melodier</strong> i Lauscher at synge måltonen højt <em>før</em> du trykker på tangenten – sådan kobler du øre, stemme og hænder til én direkte refleks.</p>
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
      <h4>Hvordan menneskestemmen lager lyd</h4>
      <p>Din stemme samler tre mekanisk-akustiske systemer i ét levende instrument. I modsætning til en guitar eller fløjte ændrer »resonanskassen« form på millisekunder – og former samtidig tonehøjde, lydstyrke, overtonerikdom samt vokaler og konsonanter.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Kraftkilden (pust &amp; pustestøtte)</strong>
          Når du trækker vejret ind, sænker <em>mellemgulvet</em> sig blødt for at give plads til lungerne. Under sang styrer mage- og ribbensmusklerne et jævnt <em>subglottisk lufttryk</em> (»pustestøtte«) i stedet for at klemme igen halsen.
        </div>
        <div class="physics-fact-item">
          <strong>2. Svingningskilden (strubehoved &amp; stemmebånd)</strong>
          Inde i strubehovedet spændes to elastiske <em>stemmebånd</em>. Luftstrømmen trækker dem blødt sammen og åbner dem i pulser (100–1 000 gange i sekundet via <em>Bernoulli-effekten</em>), noget som skaber en rå, overtonerik grundklang.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatoren (ansatsrør &amp; formanter)</strong>
          Svælg, mund- og næsehule filtrerer denne grundklangen. Ved at flytte tunge, kæbe, læber og blød gane forskyves akustiske resonanstopper kaldt <em>formanter</em> – sådan bliver en varm »O« til en lys »I«.
        </div>
        <div class="physics-fact-item">
          <strong>4. Sangerformanten (~3 000 Hz)</strong>
          Ved at udvide nedre del af svælget samler skolerede klassiske sangere ekstra akustisk energi rundt 2,8–3,2 khz – præcis der et orkesters spekter falder – så én uforstærket operastemme bærer uanstrengt over 80 instrumenter!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hør korakkord på vokaler</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registre &amp; tekniker</span>
        <span class="k-ratio-chip">Stemmefarver</span>
      </div>
      <h4>Stemmeregistre &amp; sangtekniker</h4>
      <p>Afhængig af hvilke muskler i strubehovedet som jobber, og om hele stemmebåndsmassen svinger eller kun de tynde yderkanter, forvandler stemmen sig fuldstændig:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bryststemme (modalt register, M1)</strong>
          Hele muskelmassen i stemmebåndene svinger med. Det giver en varm, kraftfull, overtonerik klang – vores naturlige taleregister og den stabile basen i dybt og midterste beliggenhed.
        </div>
        <div class="physics-fact-item">
          <strong>Hovedstemme &amp; falset (M2)</strong>
          Stemmebåndene strækkes og bliver tyndere, så mest de fine yderkanter svinger. Det giver en lettere, fløjteagtig, svævende klang (en sammenhængende lyrisk hovedstemme eller en tydelig luftig <em>falset</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Blandingsstemme (Mix / Voix mixte)</strong>
          Bygger en smidig bro over den vokale <em>passaggio</em> (registerovergangen). Afbalanceret muskelbrug holder klangfarven sammenhængende fra bund til top uden brat knek.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Tager med sig bryststemmens kraftfulde fylde op i højden med energisk pustestøtte og klar vokalforming – en direkte, stærk klang, almindeligvis op til rundt D5–F5 (kvinder) eller A4–C5 (men).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          En afslappet, naturlig periodisk svingning i tonehøjde og lydstyrke rundt 5–7 Hz. Giver varme til lange toner og hjælper en solostemme at skille sig klart ud i et ensemble.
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
      <p>Blandede kor verden over følger <strong>SATB</strong>-inddelingen – opkaldt ovenfra og ned efter de fire hovedstemmene. Store symfoniske kor deler ofte hver stemme videre i Divisi I (højere) og II (lavere), som giver otte stemmer: <em>SSAATTBB</em>.</p>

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
      <h4>Hvorfor et a cappella-kor kan lyde renere end et piano</h4>
      <p>Pianoer er stemt i <strong>12-toners ligesvævende stemning</strong>: de store tertser ligger omtrent 14 cent for højt (næsten en syvendedels halvtone) for at alle tolv tonearter skal fungere. Sangere er ikke låst til faste bånd eller hammere.</p>
      <p>Uden akkompagnement tilpasser gode korstemmer sig intuitivt til rene <strong>naturstemte frekvensforhold</strong> (2:1 ren oktav, 3:2 ren kvint, 5:4 stor terts). Så snart en stor terts klikker på plads uden svævning, forstærker fælles overtoner hinanden – og hele akkorden blomstrer pludselig fyldigere og klarere op (»barbershop ring«).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Byg op stemme for stemme (bas → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Fuldt SATB-korakkord</button>
        <button class="btn-tool" data-open-warmup="true">▶ Åbn 5-min. stemmeopvarmning</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_DA = [{"key":"P1","symbol":"P1","name":"Ren prim","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 betyder at begge toner svinger i præcis samme hastighed. Mens tone 1 fuldfører én svingning, fuldfører tone 2 én svingning – det er præcis samme tonehøjde.","category":"pure","mood":"Fuld sammensmeltning, hvilepunkt, identitet","physics":"Begge toner har præcis samme frekvens (f.eks. 261,6 Hz og 261,6 Hz). Lydbølgerne deres overlapper fuldstændig.","songsAsc":"»One Node Samba« (versmelodien på én tone), starten på »Thank You for the Music« (ABBA – de to første stavelsene)","songsDesc":"Enhver gentog tone i rytmiske hooks (f.eks. introen til Lady Gagas »Poker Face«)"},{"key":"m2","symbol":"m2","name":"Lille sekund","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 betyder at den øverste tone svinger kun så vidt hurtigere end den nedre. Bølgetoppene mødes kun én gang per 16 svingninger (eller 15 af den nedre) – det skaber skarp akustisk svævning imellem.","category":"tension","mood":"Spændt, smygende, mystisk, påtrængende (ledetone!)","physics":"Bølgerne behøver 16 svingninger for at mødes igen. Fordi begge toner ligger så tæt på det indre ørets basilarmembran, giver de tydelig hørbar ruhed.","songsAsc":"»Dødens gab«-temaet (du-dum…), »Den rosa panteren« (kromatisk åbningstrin), »Til Elise« (motivet E–Dis–E)","songsDesc":"»Til Elise« (Beethoven – de to første toner E → Dis), »Joy to the World« (første trin nedad)"},{"key":"M2","symbol":"M2","name":"Stor sekund","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 betyder at 8 svingninger af den nedre tone møder 9 svingninger af den øvre. Tæt nok til at hænge sammen, men åbent nok til at høres som et klart melodisk trin.","category":"major","mood":"Naturlig gangsteg, fortællende, åbent, begyndelse på en melodi","physics":"Forholdet 9:8 opstår naturlig ved at stable to rene kvinter og lægge ned én oktav. Det lyder som et rolig trin bort fra hjemmet.","songsAsc":"»Happy Birthday« (»Hap-py BIRTH-day«), »Glade jul«, »Lisa gik til skolen« og »Fader Jakob« (de to første toner C → D)","songsDesc":"»Yesterday« (The Beatles – »Yes-ter-day«), »Mary Had a Little Lamb«"},{"key":"m3","symbol":"m3","name":"Lille terts","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 betyder at mens den nedre tone svinger 5 gange, svinger den øvre 6 gange. Et kompakt, stabilt forhold som lyder varmt, blødt og dybt udtryksfuldt.","category":"minor","mood":"Eftertænksom, varm, melankolsk, jordnær og intim","physics":"Ved 6:5 er forholdet stadig meget blødt (konsonant), men ligger lavere end stor terts – den følelsesmæssige kerne i enhver molakkord.","songsAsc":"»Seven Nation Army« (The White Stripes – første spring i riffet), »Greensleeves«, »Smoke on the Water« (første trin)","songsDesc":"»Hey Jude« (The Beatles – »Hey Jude«), klassisk gøgens kald i skoven, »This Old Man«"},{"key":"M3","symbol":"M3","name":"Stor terts","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 betyder at 5 svingninger af den øverste tone passer rent ind i 4 svingninger af grundtonen. Fordi 5 og 4 er små heltal, smelter tonerne sammen til en lys, strålende durklang.","category":"major","mood":"Lys, venlig, varm, tryg (hjertet i enhver durtreklang)","physics":"Forholdet 5:4 dukker naturlig op helt nederst i overtonerækken (5. deltone) i hver eneste sunget eller anslået tone.","songsAsc":"»When the Saints Go Marching In«, »Morning Has Broken« (Cat Stevens), »Kumbaya«","songsDesc":"»Summertime« (Gershwin), »Swing Low, Sweet Chariot«, åbningen af Beethovens 5. symfoni"},{"key":"P4","symbol":"P4","name":"Ren kvart","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 betyder at mens den nedre tone svinger 3 gange, svinger den øvre 4 gange. På hver 3. bølgetop låser begge toner sig lige sammen igen!","category":"pure","mood":"Kaldende, højtidelig, fanfareagtig, vidåben","physics":"Som omvending af ren kvint indenfor oktaven har kvarten et rent 4:3-forhold. Alene lyder den klippefast, men over en bas vil den ofte falle ét trin ned til tertsen.","songsAsc":"»Brudekoret« (Wagner), »Harry Potter« (første spring i Hedwigs tema), »Amazing Grace«","songsDesc":"»Eine kleine Nachtmusik« (Mozart – første interval), »At kom nu med lovsang«"},{"key":"TT","symbol":"TT","name":"Tritonus (forst. kvart / form. kvint)","semitones":6,"ratio":"ca. 45 : 32","ratioExplain":"45 : 32 betyder at de to bølger kæmper med at finde fælles fodfæste – de mødes først efter 32 og 45 svingninger. Øret oplever denne modstrømmen som knitrende spænding!","category":"tension","mood":"Svævende, mystisk, elektriserende, uopløst","physics":"Deler oktaven præcis på midten (6 halvtoner). Fordi bølgerne mangler et enkelt fælles multiplum, skaber den umiskendelig harmonisk friktion – motoren i dominantseptimakkorder (V7).","songsAsc":"»The Simpsons«-temaet (»The Simp-sons«), »Maria« (West Side Story)","songsDesc":"»Black Sabbath« (åbningsriff), »YYZ« (Rush)"},{"key":"P5","symbol":"P5","name":"Ren kvint","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 betyder at den øverste tone svinger præcis halvanden gang (1,5×) hurtigere end grundtonen. To lange nedre bølger rommer tre øvre bølger uden svævning – ren stabilitet!","category":"pure","mood":"Heroisk, kraftfull, forankret, krystalklar (rygraden i powerakkorder)","physics":"Næst efter oktaven er 3:2 det enkleste frekvensforholdet i musikken. Den ekstreme klarheden er grunden til at selv kraftig forvrængede elguitarer i kvinter (powerakkorder) lyder stramt.","songsAsc":"»Star Wars« (hovedtema), »Blinke, blinke stjernelill«, »Also sprach Zarathustra« (2001)","songsDesc":"»The Flintstones«-temaet, »Game of Thrones« (hovedtema – første spring nedad)"},{"key":"m6","symbol":"m6","name":"Lille sekst","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 betyder at 5 svingninger af grundtonen møder 8 svingninger af den øverste tone. Formen føles vid, fejende og farvet af blød længsel.","category":"minor","mood":"Længselsfuld, dramatisk, bittersød, filmisk-romantisk","physics":"Omvendingen af stor terts (8:5). Forener vid melodisk spændvidde med blød molfarve.","songsAsc":"»The Entertainer« (Scott Joplin – efter optakten), »In My Life« (The Beatles – guitarintro), »We Are Young« (Fun.)","songsDesc":"Temaet fra »Love Story« (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Stor sekst","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 betyder at mens grundtonen svinger 3 gange, svinger den øverste tone 5 gange. Små heltal giver dette vide spring en specielt varm, sangbar glød.","category":"major","mood":"Opløftende, varmhjertet, pastoral, indbydende","physics":"Nært beslægtet med lille terts (dens omvending) – forholdet 5:3 føles blødt, lyrisk og naturlig at synge.","songsAsc":"»My Bonnie Lies Over the Ocean«, »Bjældeklang« (»Dashing Through the Snow«), NBC-klokkerne","songsDesc":"»The Music of the Night« (Phantom of the Opera), »Man in the Mirror« (Michael Jackson – »I’m gonna make a change«)"},{"key":"m7","symbol":"m7","name":"Lille septim","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (eller 7 : 4 i naturovertonerækken) stopper lige under oktavens 2:1-tempo. Det lille underskuddet giver blues, soul og funk sit afslappede tyngdekraftsdrag.","category":"tension","mood":"Bluespræget, tilbagelænet, soulfull, med blødt drag nedad","physics":"Dukker naturlig op som 7. overtone (7:4). I stedet for at lyde skarpt bløder den op harmonisk stivhed og driver dominantseptim-grooves.","songsAsc":"»The Winner Takes It All« (ABBA), »Somewhere« (West Side Story – »There’s a place for us«), det originale »Star Trek«-temaet","songsDesc":"»Watermelon Man« (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Stor septim","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 er kun én lille halvtone væk 16 : 8 (2:1-oktaven!). Fordi tonerne næsten – men ikke helt – låser sig i oktaven, glitrer de af sprød spænding.","category":"tension","mood":"Drømmende og fyldig (i en maj7-akkord) eller bidende og spændt (isoleret)","physics":"Kun én halvtone under oktaven (15:8). Helt alene gnider den skarpt mod grundtonen, men pakket ind i en durtreklang (Cmaj7) bliver den uanstrengt jazzvarme.","songsAsc":"»Take On Me« (a-ha – starten på omkvædet), »Don’t Know Why« (Norah Jones), »Superman« (bro)","songsDesc":"»I Love You« (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Ren oktav","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 betyder at den øverste tone svinger præcis dobbelt så hurtigt som den nedre (halv bølgelængde). Hver lange bølge rammer ind to korte bølger rent – de smelter næsten til én tone!","category":"pure","mood":"Rumfornemmelse, klarhed, fullendelse – samme tone på et højere plan","physics":"Eksakt frekvensdobling (2:1). Når blandede stemmer eller voksne og barn synger »samme« melodi sammen, synger de naturlig én oktav fra hinanden.","songsAsc":"»Somewhere Over the Rainbow« (Troldmanden fra Oz), »Singin’ in the Rain«","songsDesc":"»Willow Weep for Me«"},{"key":"m9","symbol":"m9","name":"Lille none","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 betyder at den øverste tone svinger lidt over dobbelt så hurtigt som grundtonen (oktav + lille sekund). Det skæve forhold giver intenst, brændende harmonisk bid.","category":"tension","mood":"Eksotisk, dramatisk, højspændt (flamenco & altererede jazzvoicings)","physics":"En oktav plus én halvtone. Større afstand dæmper den tætteste gnidning lidt sammenlignet med lille sekund, men bevarer den mørke brodden.","songsAsc":"Altererede jazzdominantvoicings (V7♭9) og spanske flamencoguitarløb","songsDesc":"Dramatiske filmmusik-accenter"},{"key":"M9","symbol":"M9","name":"Stor none","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 betyder at mens den dybe grundtone svinger 4 gange, fuldfører den øverste tone 9 svingninger (mere end dobbelt hastighed). Den vide afstanden giver en luftig, lysende, moderne farve.","category":"major","mood":"Luftig, moderne, svævende og fyldig (pop- & neo-soul-farve)","physics":"En oktav plus en stor sekund (eller to stablede kvinter: C → G → D). Giver glitrende bredde til add9- og maj9-akkorder.","songsAsc":"»Every Breath You Take« (The Police – det kendte guitararpeggioet strækker sig lige op til nonen!)","songsDesc":"Moderne pop- og R&B-klavervoicings"}];
const CADENCE_ENCYCLOPEDIA_DA = [{"id":"authentic","category":"classic","name":"Den klassiske helslutningen","formula":"I – IV – V – I","tag":"Grundlag & anker","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Den fortæller en hel lille historie på fire takter: **I (tonika)** præsenterer hjemmet. **IV (subdominant)** åbner døren og lægger ud på tur. **V (dominant)** skaber maksimal spænding med ledetonen, og **I** løser spændingen tilfredsstillende op.","songs":["»Twist and Shout« – The Beatles (I – IV – V)","»La Bamba« – Ritchie Valens","»Three Little Birds« – Bob Marley","Næsten hver eneste klassiske barne- og folkesang"]},{"id":"plagal-amen","category":"classic","name":"Plagal kadencen (»Amen-slut«)","formula":"I – IV – I","tag":"Varm & højtidelig","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"I modsætning til den spændingsfyldte dominant (**V**) mangler **IV** den skarpe ledetone til tonika. Derfor virker overgangen **IV → I** ikke dramatisk tilspidset, men blød, trøstende og nærmest højtidelig – klassisk kendt som »Amen« til sidst af koraler og salmer.","songs":["»Hey Jude« – The Beatles (lang »Na-na-na«-outro med ♭VII–IV–I)","»Let It Be« – The Beatles (mellemspil F–C)","Traditionelle gospel- og kirkeslutter (»Amen«)"]},{"id":"half-cadence","category":"classic","name":"Halvslutningen (åbent spørgsmål)","formula":"I – IV – ii – V","tag":"Spændingsbue","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"En frase som stanser midt på **dominanten (V)**, virker som et kolon i en sætning: »… og straks sker det!« I verset eller pre-chorus sørger halvslutningen for at overgangen ind i omkvædet på **I** smælder som en befrielse.","songs":["Klassiske sonatehovedsatser (Mozart, Haydn)","Næsten hvert eneste pop-pre-chorus lige før det store omkvæd-droppet","»Yesterday« – The Beatles (fraseafslutning som stanser på dominanten)"]},{"id":"pachelbel","category":"classic","name":"Pachelbel-sekvensen","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Barok til pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"En genial baslinje fra tiden rundt år 1700: Bassen falder vekselvis en kvart og stiger en sekund (**C → G → A → E → F → C**), før **F → G** fører tilbage til tonika. Hvert trin griber sømløst ind i det næste, så hele den ottetakters lange keden klinger både beroligende og endeløst drivende på samme tid.","songs":["»Kanon i D« – Johan Pachelbel","»Basket Case« – Green Day","»Memories« – Maroon 5","»Go West« – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"»4-akkords«-pophymnen","formula":"I – V – vi – IV","tag":"Popklassiker","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Trolig den mest succesrige akkordfølgen de sidste 50 årene! Tricket: Midt i ligger en **skuffende slutning (V → vi)** som skaber hjertesorg og følelser. Og fordi den slutter på den åbn **IV** i stedet for på **I**, falder den aldrig helt til ro – man får lyst til at høre omkvædet i det uendelige.","songs":["»Let It Be« – The Beatles (vers)","»Someone Lige You« – Adele (omkvæd)","»With or Without You« – U2","»No Woman, No Cry« – Bob Marley","»Don’t Stop Believin’« – Journey"]},{"id":"doowop","category":"pop","name":"50-talls- / soul-progressionen","formula":"I – vi – IV – V","tag":"Soul & retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Fra den strålende tonika (**I**) glider man blødt over i den beslægtede molparallelen (**vi**) – begge dele to af tre toner! Derefter bygger **IV** og **V** op et uimodståelig sug tilbage til starten.","songs":["»Stand By Me« – Ben E. King","»Every Breath You Take« – The Police","»Unchained Melody« – The Righteous Brothers","»Happiness Is a Warm Gun« – The Beatles (outro)"]},{"id":"sad-pop","category":"pop","name":"Den emotionele mol-start-følgen","formula":"vi – IV – I – V","tag":"Melankoli & kraft","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Spændende: Det er præcis de samme fire akkorder som i »I – V – vi – IV« – men løkken starter på **molparallelen (vi)**. Dermed skifter grundstemningen umiddelbart fra strålende optimisme til eftertænksom længsel, selv om det bygger sig op voldsom energi igen over **I** og **V**.","songs":["»Zombie« – The Cranberries (Em – C – G – D)","»Save Tonight« – Eagle-Eye Cherry","»Numb« – Linkin Park","»Despacito« – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Den nostalgiske molsubdominanten","formula":"I – IV – iv – I","tag":"Bittersød & Hollywood","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Et af harmonilærens mest rørende trick: Først går det optimistisk til **IV (f-dur)**, men så farves lige denne akkord overraskende om til **iv (f-mol)** – det kaldes *modal interchange* (lån fra c-mol). Da synker tonen **A** en halvtone ned til **As** og trækker ømt tilbage til **G** i tonika.","songs":["»In My Life« – The Beatles","»Don’t Look Back in Anger« – Oasis (pre-chorus F → Fm → C)","»Wake Me Up When September Ends« – Green Day","Klassiske Disney-ballader & gamle rulletekst-afslutninger på film"]},{"id":"creep-chromatic","category":"pop","name":"Den kromatiske stigningen (»Creep«)","formula":"I – III7 – IV – iv","tag":"Hjertesorg-klassiker","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Lyt til den skjulte indre stemme: I c-dur (**I**) ligger **G**, den uventede durakkord **E7 (III7)** løfter den til **Gis**, **f-dur (IV)** stiger videre til **A**, og **f-mol (iv)** lader den synke vemodig ned til **As**. En diskret melodilinje (**G → Gis → A → As**) holder hele sangen følelsesmæssigt sammen.","songs":["»Creep« – Radiohead","»The Air That I Breathe« – The Hollies","»Get Free« – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"»Royal Road« (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-Pop & anime-hymne","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"I Japan regnes den som kongevejen blandt akkordfølger: Den starter lige til med energi fra **IV**, stormer videre over **V**, men lander ikke på trygge **I** – i stedet glider den svævende gennem **iii** og **vi**. Dette hindrer endelig hvile og skaber den typisk euforisk-længselsfuld følelsen i moderne lydspor.","songs":["»Stay With Me« – Miki Matsubara (City Pop)","»Never Gonna Give You Up« – Rick Astley (omkvæd)","Udallige anime-åbninger & Nintendo-lydspor (f.eks. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Forudholdsopløsningen (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegant spænding","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"I **Vsus4** holdes den store terts i dominantakkorden (**H** i g-dur) kort tilbage og erstattes af kvarten (**C**). Sådan opstår en svævende, metallisk spænding som på næste slag udløses befriende gennem det bittelille steget **C → H** ind i den ægte dominant **V**, og videre til **I**.","songs":["»Crazy Little Thing Called Love« – Queen","»Pinball Wizard« – The Who","»The Scientist« / pianohymner af Coldplay"]},{"id":"deceptive","category":"epic","name":"Den skuffende slutningen","formula":"I – IV – V – vi","tag":"Emotionel drej","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Efter **I – IV – V** er vores hjerne 100 % programmeret til at høre den forløsende durakkord (**I**). Ledetonen løser sig ganske vist op til grundtonen C – men under lægger bassen en **A** i stedet for en **C** (a-mol i stedet for c-dur). Resultatet: Et overraskende, eftertænksomt gåsehud-øjeblik.","songs":["»Hallelujah« – Leonard Cohen (præcis på »the minor fall, the major lift…«)","»Livin’ on a Prayer« – Bon Jovi","Talrige højdepunkter i filmmusik (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"»Mario-kadencen« (sejrsfanfare)","formula":"I – ♭VI – ♭VII – I","tag":"Videospil & fanfare","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Her dukker det med **♭VI (as-dur)** og **♭VII (b-dur)** pludselig op to kraftfulde durakkorder fra molverdenen. Når bassen marcherer heroisk opad i heltonetrin (**As → B → C**), opstår øjeblikkelig den triumferende følelsen af sejr, eventyr og »bret fuldført«!","songs":["»Super Mario Bros.« – Level Clear-fanfare (Nintendo)","»With a Little Help from My Friends« – The Beatles / Joe Cocker (afslutning)","»P.S. I Love You« – The Beatles & klassiske rocke-outroer"]},{"id":"mixolydian-rock","category":"epic","name":"Stadionrock-kadencen (mixolydisk)","formula":"I – ♭VII – IV – I","tag":"Rock & groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Ingen spids ledetone, ingen stiv skolebog-afslutning: Med **♭VII (b-dur – med B i stedet for ledetonen H)** får c-dur en jordnær, oprørsk rockekarakter (mixolydisk skala). Fra **I** falder man afslappet én heltone ned til **♭VII** og ruller tungt hjemover via **IV**.","songs":["»Sweet Child o’ Mine« – Guns N’ Roses","»Sympathy for the Devil« – The Rolling Stones","»Hey Jude« – The Beatles (omkvæd-outro)","»Royals« – Lorde"]},{"id":"andalusian","category":"epic","name":"Den andalusiske kadenc","formula":"vi – V – IV – III7","tag":"Flamenco & drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"I århundreder selve symbolet på lidenskab og drama: Bassen glider ubønhørligt trinvis nedad (**A → G → F → E**), helt til den fyrige durakkord **E7 (III7)** rykker blikket skarpt opad og tænder kredsløbet igen.","songs":["»Hit the Road Jack« – Ray Charles","»Smooth Criminal« – Michael Jackson","»Sultans of Swing« – Dire Straits (slutningen af verset)","»Stairway to Heaven« – Led Zeppelin (rockefinale)"]},{"id":"jazz251","category":"jazz","name":"Jazz-turnaround (ii–V–I)","formula":"ii – V7 – I – I","tag":"Jazz & groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"I jazz og soul erstatter den bløde subdominantparallelen (**ii**, i c-dur: Dm) ofte den almindelige IV. Fra **ii** til **V7** til **I** falder bassen en ren kvint nedad ved hvert akkordskifte (D → G → C) – den mest naturlige tyngdekraftbevægelsen i vestlig musik.","songs":["»Sunday Morning« – Maroon 5 (næsten hele sangen består kun af ii – V7 – I!)","»Autumn Leaves« – jazzstandard","»Fly Me to the Moon« – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swing-standarden (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & standarder","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Den voksne jazzsøsteren til 50-talsprogressionen: Den store septim i **Imaj7 (Cmaj7)** forædler hjemmet med en skimrende glans, før **vi → ii → V7** svinger silkeblødt gennem takten langs kvintcirklen.","songs":["»I Got Rhythm« – George Gershwin (Rhythm Changes)","»Blue Moon« – Richard Rodgers","»Heart and Soul« – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Tritonussubstitutionen","formula":"ii – ♭II7 – I – I","tag":"Jazzens hemmelige våben","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Hvorfor kan man i c-dur spille **D♭7 (♭II7)** i stedet for **G7 (V7)**? Fordi begge akkorder bærer præcis den samme **tritonusen (F og H / Ces)** i kernen! Samtidig glider bassen nu silkeblødt nedad i halvtonetrin: **D → Des → C**.","songs":["»The Girl from Ipanema« – Antônio Carlos Jobim","Typiske slutvendinger i lo-fi hip-hop, neo-soul og gospel"]},{"id":"blues12","category":"jazz","name":"Blueskadencen (dominantblues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"I klassisk harmonilære bærer fremfor alt V dominantseptimen (**V7**). Bluesen kaster denne regelen over bord og giver alle de tre hovedakkorder (**I7, IV7, V7**) denne rå, jordnære friktionen mellem stor terts og lille septim – lige det som skaber den uforlignelige bluesfølelsen.","songs":["»Johnny B. Goode« – Chuck Berry","»Hound Dog« – Elvis Presley","»Sweet Home Chicago« – Robert Johnson / The Blues Brothers"]}];
const CHORDS_ENCYCLOPEDIA_DA = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – 3 – 5","name":"Dur-treklang (C / Cmaj)","notesC":"C · E · G","structure":"stor terts (4 HT) + lille terts (3 HT)","character":"Lys, stabil, åben og hvilende. Den akustisk mest afbalancerede treklangen, fordi tonerne kommer lige fra de første overtoner (4:5:6) til en grundtone.","usage":"Hjemmehavn og slutakkord i næsten alle durstykker (tonika I), strålende omkvæd, hymner og folkesanger.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – ♭3 – 5","name":"Mol-treklang (Cm / Cmin)","notesC":"C · Es · G","structure":"lille terts (3 HT) + stor terts (4 HT)","character":"Varm, eftertænksom, mildt melankolsk eller alvorlig. Kun én halvtone lavere på tertsen snur hele grundstemningen.","usage":"Tonika i molstykker (i) samt det følelsesfulde paralleltrinet (vi) i utallige popballader.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – ♭3 – ♭5","name":"Formindsket treklang (C° / Cdim)","notesC":"C · Es · Ges","structure":"lille terts (3 HT) + lille terts (3 HT)","character":"Trang, spændt, urolig og mystisk. Mellem grundtone og ♭5 opstår den spændingsfyldte tritonusen (6 HT), som råber efter opløsning.","usage":"Ledetone-akkord på 7. trin i dur (vii°) og 2. trin i mol (ii°), samt som dramatisk gennemgangsakkord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Treklang • Niveau 1","formula":"1 – 3 – ♯5","name":"Forstørret treklang (C+ / Caug)","notesC":"C · E · Gis","structure":"stor terts (4 HT) + stor terts (4 HT)","character":"Svævende, drømmende, surrealistisk og let uhyggelig. Siden begge afstander er lige store (symmetrisk tredeling af oktaven), mister øret et øjeblik fodfæstet.","usage":"Kromatiske opadgående overganger (f.eks. C → C+ → C6 → C7), Beatles-ballader (»Oh! Darling«), filmmusik og drømmesekvenser.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Forudhold • Niveau 2","formula":"1 – 4 – 5","name":"Kvartforudhold (Csus4 / Csus)","notesC":"C · F · G","structure":"ren kvart (5 HT) + stor sekund (2 HT)","character":"Åben, forventningsfull og svævende – hverken dur eller mol, fordi tertsen mangler og erstattes af (holdes tilbage på) kvarten.","usage":"Presser klassisk tilbage mod durtertsen (Csus4 → C). Berømt i rockeriff (The Who »Pinball Wizard«), lovsang, folk og højtidelige afslutninger.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Forudhold • Niveau 3","formula":"1 – 2 – 5","name":"Sekundforudhold (Csus2)","notesC":"C · D · G","structure":"stor sekund (2 HT) + ren kvart (5 HT)","character":"Luftig, vid, klar og moderne – enda åbnere og mindre insisterende end sus4. Giver rigeligt med plads til vokal og melodier.","usage":"Akustisk pop, indie, ambient, guitararpeggioer (The Police, Coldplay, Tom Petty »Free Fallin’«).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Praksisfarve • Toklang","formula":"1 – 5 (– 8)","name":"Powerakkord (C5)","notesC":"C · G (· C)","structure":"ren kvint (7 HT), bevidst uden terts","character":"Kraftfuld, rå, direkte og uden tonekøn (hverken dur eller mol). Fordi ingen terts klinger med, smelter overtonerne sammen uden at blive grødet selv med kraftig guitarforvrængning.","usage":"Rygraden i rock, punk og metal – kan flyttes over hele gribebrættet med ét enkelt grepmønster.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Praksisfarve • Firklang","formula":"1 – 3 – 5 – 6","name":"Dur med stor sekst (C6, Sixte ajoutée)","notesC":"C · E · G · A","structure":"dur-treklang + stor sekst (9 HT)","character":"Solrig, charmerende, nostalgisk og behagelig – som et varmt vintagesmil uden friktionen fra en septim. (Indeholder de samme toner som Am7!)","usage":"Swing, Beatles-afslutninger (»She Loves You«), hawaiiguitar, chanson og som et blødt alternativ til maj7 på tonika.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Praksisfarve • Firklang","formula":"1 – ♭3 – 5 – 6","name":"Mol med stor sekst (Cm6)","notesC":"C · Es · G · A","structure":"mol-treklang + stor sekst (9 HT)","character":"Bittersød, elegant og let mystisk: Den store sekst lyser op molklangen, og mellem lille terts og sekst ligger det en tritonus. (Indeholder de samme toner som Aø7!)","usage":"Som molsubdominant med tilføjet sekst før dominanten, som moltonika i jazz og bossa nova samt i film- og krimmusik.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Praksisfarve • Firklang","formula":"1 – 3 – 5 – 9","name":"Add9-akkord (Cadd9)","notesC":"C · E · G · D","structure":"dur-treklang + stor none (14 HT), uden septim","character":"Skinnende, frisk, emotionel og moderne. Til forskel fra sus2 bevares den varme durtertsen; til forskel fra maj9 mangler den jazzet septimen.","usage":"En af de mest populære pop- og singer-songwriter-akkorderne nogensinde (Oasis »Wonderwall«, Green Day, akustiske ballader).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantseptimakkord (C7)","notesC":"C · E · G · B","structure":"dur-treklang + lille septim (10 HT)","character":"Kraftfull, bluesete og fremoverdrivende. Mellem den store terts (E) og den lille septim (B) ligger en tritonus som trækker som en magnet mod tonika (F).","usage":"Motoren i vestlig harmonik på V. trin (V7 → I) – og i blues til og med som jordnær grundfarve på alle tre trin (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 2","formula":"1 – 3 – 5 – 7","name":"Stor septimakkord (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"dur-treklang + stor septim (11 HT)","character":"Silkeagtig, drømmende, edel, varm og svævende. Den bløde friktion mellem stor septim og oktav giver durklangen dybde og elegance med det samme.","usage":"Bossa nova, neo-soul, lo-fi-beats, jazzballader og som raffineret tonika- eller subdominantakkord (Imaj7, Ivmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 2","formula":"1 – ♭3 – 5 – ♭7","name":"Mol-septimakkord (Cm7 / Cmin7)","notesC":"C · Es · G · B","structure":"mol-treklang + lille septim (10 HT)","character":"Fløjlsblød, afslappet, kul og rund. Den lille septim tager bort tyngden i ren mol og gør den blød og smidig.","usage":"Allestedsnærværende i funk, R&amp;B, soul, lo-fi og som klassisk åbning i jazzkadencen ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Halvformindsket septimakkord (Cm7♭5 / Cø7)","notesC":"C · Es · Ges · B","structure":"formindsket treklang + lille septim (10 HT)","character":"Bittersød, længselsfuld, eftertænksom og mørkt elegant. Mindre spids end helformindsket, men fuld af varm, høstlig spænding.","usage":"Det centrale II. trinnet i enhver molkadence (iiø7 – V7 – i) – berømt fra »Autumn Leaves«, chanson og filmballader.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Helformindsket septimakkord (C°7 / Cdim7)","notesC":"C · Es · Ges · Hesses (A)","structure":"3 små tertser oven på hinanden (3 + 3 + 3 HT)","character":"Højdramatisk, tilspidset, teatralsk – indeholder hele to tritonuser flettet i hinanden. Fuldstændig symmetrisk: Hver af de 4 toner kan være grundtone!","usage":"Spændingsbygger i klassisk musik & stumfilm, kromatisk overgangsakkord (f.eks. C → C♯°7 → Dm7) og fleksibel modulationsjoker.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Niveau 3","formula":"1 – ♭3 – 5 – 7","name":"Mol-major-7 (Cm(maj7))","notesC":"C · Es · G · H","structure":"mol-treklang + stor septim (11 HT)","character":"Mystisk, filmisk, spændingsladet og lidt dunkelt. I de tre øverste toner (Es–G–H) skjuler det sig en forstørret treklang!","usage":"Den berømte »James Bond«- og film noir-slutakkorden, samt karakteristisk klang i kromatiske mollinjer (»Stairway to Heaven«, »My Funny Valentine«).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; udvidelse • Niveau 4","formula":"1 – 3 – 5 – 7 – 9","name":"Major-9-akkord (Cmaj9)","notesC":"C · E · G · H · D","structure":"stor septimakkord + stor none (14 HT)","character":"Frodige overtoner, skimrende, svævende og luksuriøs. På toppen klinger en komplet g-dur-treklang (G–H–D) over det varme C-fundamentet.","usage":"Neo-soul, fusion, smooth jazz, R&amp;B og som vidt strålende slutakkord i moderne arrangementer.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; udvidelse • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant-7♭9 (C7♭9)","notesC":"C · E · G · B · Des","structure":"dominantseptimakkord + lille none (13 HT)","character":"Fyrig, dramatisk, krydret og ekstremt sulten på opløsning. Over grundtonen C står en komplet helformindsket septimakkord (E–G–B–Des)!","usage":"Den klassiske jazz- og flamencodominanten før en molakkord (V7♭9 → i) – trækker uimodståelig mod målet.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; udvidelse • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant-7♯9 • »Hendrix-akkorden« (C7♯9)","notesC":"C · E · G · B · Dis","structure":"dominantseptimakkord + forstørret none (15 HT)","character":"Rå, funky, bidende og elektriserende! Klinger som dur og mol samtidig, fordi den store terts (E) nede møder ♯9 (som klinger som moltertsen Es) ope.","usage":"Gjort udødelig af Jimi Hendrix (»Purple Haze«), funk, bluesrock, soul og moderne jazzdominanter.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_DA = {"sec1Tag":"1. Grundprincip","sec1Chip":"Tertsstabling","sec1Title":"Hvad er en akkord – og hvordan bygger man den?","sec1Lead":"En <strong>akkord</strong> opstår så snart minst <strong>tre forskellige toner</strong> klinger samtidig (eller lige efter hinanden som et brudt <em>arpeggio</em>) og danner en fælles harmonisk enhed. Det klassiske byggeprincippet kaldes <strong>tertsstabling</strong>: Man starter på en tone i skalaen, hopper over den næste, tager den efter der – og stabler sådan grundtone (<code>1</code>), terts (<code>3</code>), kvint (<code>5</code>) og ved firklange septimen (<code>7</code>).","sec1MajorTitle":"Dur-treklang (4 + 3 halvtoner)","sec1MajorText":"Nederst ligger en <strong>stor terts</strong> (4 HT, f.eks. <code>C → E</code>), og øverst en <strong>lille terts</strong> (3 HT, <code>E → G</code>). Sammen spænder de op en ren kvint (7 HT) – lys, klar og stabil.","sec1MinorTitle":"Mol-treklang (3 + 4 halvtoner)","sec1MinorText":"Nederst ligger den <strong>lille tertsen</strong> (3 HT, <code>C → Es</code>), øverst den <strong>store tertsen</strong> (4 HT, <code>Es → G</code>). Samme rene kvint yderst, men én halvtone lavere i midten farver klangen varm og eftertænksom.","sec1BtnBuildMaj":"▶ Stable dur (C – E – G)","sec1BtnBuildMin":"▶ Stable mol (C – Es – G)","sec1BtnCompare":"▶ Direkte sammenligning: Dur ↔ Mol","lexTag":"2. Akkordleksikon","lexChip":"18 typer at lytte til","lexTitle":"Alle vigtige akkordtyper på ét sted","lexIntro":"Filtrer efter akkordfamilie og hør hver akkord over grundtonen <code>C</code> som <strong>samklang</strong> eller brudt som <strong>arpeggio</strong> – præcis tilpasset de fire niveauer i akkordtræningen plus de vigtigste songbook-farverne.","filterAria":"Filtrer akkordtyper","filterAll":"Alle","filterTriad":"Treklange","filterSus":"Sus & farve","filterSeventh":"Septimakkorder","filterExtended":"Jazz & udvidelser","lblNotesC":"Toner over C:","lblStructure":"Opbygning:","lblCharacter":"Klangkarakter:","lblUsage":"Brug & lytteanker:","btnBlock":"▶ Samklang","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Omvendinger & slash-akkorder","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"Hvorfor den dybeste tone forandrer en akkords karakter","sec3Lead":"Så længe en akkord indeholder de samme toner (f.eks. <code>C, E, G</code>), forbliver den en c-dur-akkord – men afhængig af <strong>hvilken tone som ligger helt nederst i bassen</strong>, ændrer stabiliteten og bevægelsesretningen sig dramatisk:","sec3Steps":["<strong>Grundstilling (<code>Bas: 1</code>, f.eks. <code>C</code>):</strong> Grundtonen ligger nederst (<code>C–E–G</code>). Maksimalt stabil, jordnær og ideel til start og slut.","<strong>1. omvending • Sekstakkord (<code>Bas: 3</code>, f.eks. <code>C/E</code>, generalbas <code>6</code>):</strong> Tertsen ligger i bassen (<code>E–G–C</code>). Klinger lettere, mere flytende og binder naboakkorder smidig sammen.","<strong>2. omvending • Kvartsekstakkord (<code>Bas: 5</code>, f.eks. <code>C/G</code>, generalbas <code>6/4</code>):</strong> Kvinten ligger i bassen (<code>G–C–E</code>). Svævende og spændt – virker før dominanten ofte som et tilløb til slutkadencen.","<strong>3. omvending ved firklange (<code>Bas: 7</code>, f.eks. <code>G7/F</code>, generalbas <code>2</code>):</strong> Septimen ligger helt nederst! Den presser nærmest tvingende ét trin nedad ind i tertsen på målakkorden (<code>G7/F → C/E</code>).","<strong>Sådan læser du slash-akkorder (<code>Akkord/Bas</code>):</strong> Til venstre for skråstregen står akkorden, til højre den dybeste bastone. <code>C/E</code> er en omvending; <code>F/G</code> lægger til og med en akkordfremmed bas under (giver den berømte svævende popklangen <code>G9sus4</code>)."],"sec3BtnRoot":"▶ Grundstilling (C)","sec3BtnInv1":"▶ 1. omvending (C/E)","sec3BtnInv2":"▶ 2. omvending (C/G)","sec3BtnInv3":"▶ 3. omvending (G7/F → C/E)","sec3BtnWalkdown":"▶ Basgang nedad (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatoniske trinakkorder","sec4Chip":"Skala → Akkorder","sec4Title":"Hvilke akkorder som automatisk bor i en toneart","sec4Lead":"Stabler man to tertser på hvert af de 7 trin i en skala <em>kun med skalaens egne toner</em>, opstår et fast mønster af dur-, mol- og formindskede akkorder – <strong>identisk i enhver dur- eller moltoneart!</strong> Tryk på et trin for at høre det med det samme:","sec4MajorLabel":"c-dur (alle hvide tangenter) – stor bogstav = dur, lille bogstav = mol:","sec4MinorLabel":"a-mol (naturlig) – de samme tangenter, men tænkt fra trin vi:","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Mol","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Mol","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Mol","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Form.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Mol","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Form.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Mol","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (ofte E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Alle 7 trin i c-dur (I → vii° → I)","sec4BtnMinScale":"▶ Alle 7 trin i a-mol (i → VII → i)","sec5Tag":"5. Udvidelser, voicings & stemmeføring","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"Fra grundgrep til rigt klangbillede","sec5Items":["<strong>Hvad betyder 9, 11 og 13?</strong> Tæller man videre forbi oktaven (<code>8</code>), havner <code>2</code> som <strong>none (9)</strong>, <code>4</code> som <strong>undecim (11)</strong> og <code>6</code> som <strong>tredecim (13)</strong> én oktav højere – der gnider de knapt mod grundtonen længere, men glitrer som klangfarve oven på.","<strong>Den almindeligste forvekslingen – <code>sus2</code> vs. <code>add9</code> vs. <code>maj9</code> vs. <code>9</code>:</strong> <code>Csus2</code> erstatter tertsen (<code>1–2–5</code>). <code>Cadd9</code> beholder tertsen, men har <em>ingen</em> septim (<code>1–3–5–9</code>). <code>Cmaj9</code> indeholder den <em>store</em> septimen (<code>1–3–5–7–9</code>), mens almindelig <code>C9</code> har med den <em>lille</em> dominantseptimen (<code>1–3–5–♭7–9</code>)!","<strong>Guide tones (terts &amp; septim):</strong> Terts (<code>3</code>) og septim (<code>7</code>) definerer hele karakteren til en firklang. Den rene kvinten (<code>5</code>) findes allerede i overtonespekteret til grundtonen og kan trygt udelades i fyldige jazz- eller bandvoicings.","<strong>Stemmeføring (Voice Leading):</strong> I stedet for at la hele hånden hoppe langt over tangenterne eller gribebrættet ved hvert akkordskifte, lader man <strong>fælles toner ligge</strong> og flytter de øvrige stemmer kun 1–2 halvtoner. Straks klinger selv en enkel popfølge rolig, professionell og sangbar."],"sec5BtnCompare9":"▶ Sammenligning: Csus2 → Cadd9 → Cmaj9","sec5BtnJumpy":"▶ Hoppende grundstillinger (C – Am – F – G – C)","sec5BtnSmooth":"▶ Blød stemmeføring (samme akkorder, mindste vej)","sec6Tag":"6. Lead-sheet-huskeseddel","sec6Chip":"Læse symboler","sec6Title":"Sådan tyder du akkordsymboler trygt overalt","sec6Intro":"I sangbøger, Real Books og popnoder findes det ofte flere kortformer for den samme akkord. Denne oversikten oversetter de vigtigste tegn på et blink:","sec6Rows":[{"code":"C","meaning":"Dur-treklang (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Mol-treklang (1–♭3–5)"},{"code":"C7","meaning":"Dominantseptimakkord (dur + lille 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Stor septimakkord (dur + stor 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Mol-septimakkord (mol + lille 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Formindsket treklang / helformindsket 7"},{"code":"Cø7 · Cm7♭5","meaning":"Halvformindsket septimakkord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Forstørret treklang (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Forudhold: terts erstattet af 4 eller 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Tilføjet 9 (uden 7) · sekstakkord · slash-bas E"}],"sec6Note":"<strong>Pas på store/små bogstaver &amp; dansk H/B:</strong> Internationalt står <code>CM7</code> (stor M) for <em>Major 7</em>, og <code>Cm7</code> (lille m) for <em>Minor 7</em>. I Danmark og Tyskland kaldes internationalt <code>B</code> som regel <code>H</code>, og <code>B♭</code> kaldes <code>B</code> – i appens indstillinger kan du frit vælge hvilken skrivemåde du foretræker.","sec7Tag":"7. Hørelære-kompas","sec7Chip":"4-stegsmetode","sec7Title":"Sådan kender du igen akkorder sikkert i hørelære","sec7Steps":["<strong>1. Mærk på grundfarven:</strong> Klinger kernen lys (dur), varm-blød (mol), svævende-åben (sus2/sus4) eller spændt-symmetrisk (dim/aug)?","<strong>2. Tjek kvinten:</strong> Er rammeværket stabilt (ren 5), klemt sammen (♭5 → formindsket / halvformindsket) eller strukket ud og drømmende (♯5 → forstørret)?","<strong>3. Lyt efter septimen:</strong> Svæver det en edel glans øverst (<code>maj7</code>), presser det stærkt fremover (<code>7</code>), eller klinger det blødt og rundt (<code>m7</code>)?","<strong>4. Ved omvendinger, syng med på den dybeste tone:</strong> Nyn først den dybeste tone i bassen og mærk efter om den føles som det stabile fundament (<code>1</code>), den lette terts (<code>3</code>) eller den svævende kvinten (<code>5</code>)."],"sec7JumpIntervals":"Til intervaller →","sec7JumpCadences":"Til kadencer & harmonier →","sec7JumpCircle":"Til kvintcirklen →","sec7JumpArranging":"Til arrangering →"};
const PRODUCTION_REFERENCE_COPY_DA = {"sec1Tag":"1. Frekvenskart","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Frekvensspekteret: hvor hvert instrument hører hjemme","sec1Lead":"Menneskeøret spænder omtrent fra <strong>20 Hz til 20 khz</strong> – og vi opfatter tonehøjde og frekvenser <strong>logaritmisk i oktaver</strong>: hver dobling (f.eks. <code>125 Hz → 250 Hz → 500 Hz → 1 khz</code>) lyder som et lige stort trin opad. Derfor bruger EQ-trænere <strong>rosa støj</strong>: den har ens energi per oktav. Tryk på et bånd for at høre EQ-forhøjelsen i rosa støj eller ren referencetone:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tone","bands":[{"hz":63,"title":"63 Hz • Subbas","range":"20 – 80 Hz","desc":"Føles mere end den høres: dyb stortrummetyngde, 808-sub og biografdur. For meget spiser hurtigt op headroom og buldrer i små højttalere."},{"hz":125,"title":"125 Hz • Bas & tryk","range":"80 – 180 Hz","desc":"Varme og fysisk tryk i basguitar, stortrommekrop og dybe mandsstemmer. Afgørende for om bunden føles stram eller oppustet."},{"hz":250,"title":"250 Hz • Fylde / grums","range":"180 – 350 Hz","desc":"Fylde for guitarer, piano og vokal – men også den klassiske <strong>grumssonen</strong> når for mange spor hober sig op. Let dæmpning rydder mixet umiddelbart."},{"hz":500,"title":"500 Hz • Tre & dåselyd","range":"350 – 750 Hz","desc":"Træagtig varme i akustiske instrumenter; overdrives den, lyder mixet hurtigt hul, boksagtig eller papagtig."},{"hz":1000,"title":"1 khz • Kerne & nasalitet","range":"750 Hz – 1,5 khz","desc":"Centralt anker for næsten enhver melodi – bærer selv gennem små mobilhøjttalere. For meget bliver nasalt eller dyttende."},{"hz":2000,"title":"2 khz • Præsens & anslag","range":"1,5 – 3 khz","desc":"Vokalklarhed, plekteranslag, lilletrommesmæld og fokus. Menneskeøret er ekstra følsomt i dette område."},{"hz":4000,"title":"4 khz • Bid & nærhed","range":"3 – 5,5 khz","desc":"Konsonanter, guitarkant og direkte nærhed. Brug med varsomhed – for meget giver hurtigt øretræthed."},{"hz":8000,"title":"8 khz • Brillans & glans","range":"6 – 10 kHz","desc":"Sprød S-lyder (sibilanter rundt 6–7 khz), bækkenglans og frisk studioglans på akustisk guitar og vokal."},{"hz":12000,"title":"12 khz • Luft","range":"10 – 16 kHz","desc":"Åben, silkeblød »luft« over hele mixet – som at åbne et vindue på gløt uden at det bliver skarpt."}],"sec2Tag":"2. Forstå EQ","sec2Chip":"Filtre • Q-faktor • Dæmpning vs. forhøjelse","sec2Title":"De 4 filterformene og »ryd før du farver«","sec2Lead":"En <strong>equalizer</strong> er i bund og grund en præcis lydstyrkekontrol for bestemte frekvensområder. Når du kender de fire grundformer, hører du hvert greb umiddelbart:","sec2Items":["<strong>Low-Cut (højpasfilter):</strong> Fjerner alt under en grænsefrekvens. Det vigtigste ryddeværktøjet i mixning – tager bort rumlen og bundgrums fra vokal, guitarer, strygere og bækkener.","<strong>High-Cut (lavpasfilter):</strong> Dæmper alt over en grænsefrekvens. Tæmmer skarpe spor eller lægger baggrundspads blødt længere bag.","<strong>Klokkefilter (Bell) &amp; Q-faktor:</strong> Hæver eller dæmper rundt én valgt frekvens. <strong>Q-faktoren</strong> styrer bredden: <em>lav Q</em> (f.eks. <code>0,7</code>) former bredt og musikalsk; <em>høj Q</em> (f.eks. <code>4–6</code>) jobber smalt og kirurgisk på bestemte resonanser.","<strong>Low- &amp; High-Shelf:</strong> Løfter eller sænker hele bas- eller diskantenden jævnt som et plateau (f.eks. +2 db »luft«-shelf over 10 khz).","<strong>Dæmp før du hæver &amp; maskering:</strong> Når to instrumenter slås om samme bånd (f.eks. stortromme og bas rundt 80–120 Hz), lyder det næsten altid renere at <em>dæmpe</em> biinstrumentet forsigtig end at hæve hovedsporet i det uendelige."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 khz)","sec2BtnWideQ":"▶ A/B: Bred Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Smal Q (4,6)","sec2BtnCutMid":"▶ A/B: Mellemtonedæmp (−11 db ved 500 Hz)","sec3Tag":"3. Stereobillede & panorering","sec3Chip":"Venstre • Midten • Højre","sec3Title":"Skabe bredde uden at miste stabilitet","sec3Lead":"Med <strong>panorering</strong> placerer vi instrumenter hvor som helst fra helt til venstre (<code>V 100 %</code>) via midten (<code>M 0 %</code>) til helt til højre (<code>H 100 %</code>). Lyt med hovedtelefoner eller stereohøjttalere for at høre spredningen:","sec3LeftTitle":"Hvad som hører hjemme i midten","sec3LeftText":"<strong>Stortromme, bas, lilletromme og hovedvokal</strong> danner den stabile rygrad i midten. Lave frekvenser bærer meget energi – panoreret hårdt til én side føles de ubalancerede og mister tryk i mono.","sec3RightTitle":"Hvad som kan spredes til venstre &amp; højre","sec3RightText":"<strong>Rytmeguitarer, piano/tangenter, kor, percussion og modmelodier</strong> åbner rum rundt hovedstemmen. Spejlvendte partnere (f.eks. guitar til venstre, piano til højre) holder stereobalancen jævn.","sec3Note":"<strong>Tjek monokompatibilitet:</strong> Klub-PA-er, Bluetooth-højttalere og mobiler lægger ofte venstre og højre sammen til <em>mono</em>. Hvis en ultrabred effekt pludselig lyder hul eller tynd i mono, udligner fasekomponenterne hinanden.","sec3BtnMono":"▶ 1. Smal monomix (alt i midten)","sec3BtnStereo":"▶ 2. Bred stereomix (Guitar V · Piano H)","sec3BtnPanSweep":"▶ 3. Panoreringsbevægelse (Venstre → Midten → Højre)","sec4Tag":"4. Dybde forfra og bagud","sec4Chip":"Klang • Delay • Direkte lyd","sec4Title":"Den tredje dimension: helt nær foran vs. svævende bag","sec4Lead":"En levende mix har tre akser: <strong>højde</strong> (frekvenser), <strong>bredde</strong> (panorering) og <strong>dybde</strong> (foran ↔ bag). Hjernen vurderer afstand ud fra tre enkle signaler:","sec4Steps":["<strong>1. Tørt vs. vådt (rumklang):</strong> Jo mere direkte, tør lyd som kommer frem, desto nærmere opleves udøveren. Meget <em>rumklang</em> skubber straks lyden længere bag i rummet.","<strong>2. Klarhed (diskanttab):</strong> Luft dæmper høje frekvenser over afstand. En lys lyd føles nær; en forsigtig mørkere lyd (high-cut) føles længere væk.","<strong>3. Pre-delay &amp; delay i stedet for endeløs klang:</strong> En kort <em>pre-delay</em> (20–50 ms før klanghalen) holder vokalen fremme samtidig som den får rum. Rytmisk <em>delay</em> skaber ofte renere dybde end store klangtæpper."],"sec4BtnDry":"▶ Nær & direkte (tør, langt fremme)","sec4BtnWet":"▶ Fjern & blød (lavere, fyldig rumklang)","sec5Tag":"5. Dynamik, kompression & headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Styre niveauer uden at kvæle musikken","sec5Lead":"<strong>Dynamik</strong> er afstanden mellem svage og stærke partier. En <strong>kompressor</strong> fungerer som en lynhurtig automatisk fader som blødt tæmmer høje topper så svage detaljer forbliver hørbare:","sec5Facts":[{"title":"Threshold (tærskel)","text":"Niveauet (f.eks. −18 dbfs) der kompressoren begynder at jobbe. Alt som er svagere passerer urørt."},{"title":"Ratio (forhold)","text":"Hvor kraftig topper over terskelen dæmpes: <code>2:1</code> er blødt, <code>4:1</code> tydelig, og <code>10:1+</code> opfører sig som en limiter."},{"title":"Attack","text":"Hvor hurtigt den griber ind: <em>hurtig</em> (1–5 ms) glatter ud skarpe transienter; <em>langsom</em> (20–40 ms) slipper det første anslag gennem."},{"title":"Release","text":"Hvor hurtigt niveauet vender tilbage til normalt – mest musikalsk når den trækker vejret i takt med sangens groove."}],"sec5Headroom":"<strong>Headroom &amp; digital klipping (<code>0 dbfs</code>):</strong> I digital lyd er <code>0 dbfs</code> et absolut tak – alt over forvrænger skarpt (klipping). Lad det være omtrent <code>−6 dbfs</code> headroom under mixning; først en ren <strong>limiter</strong> til slut løfter slutlydstyrken trygt.","sec6Tag":"6. Lytning & hørelse","sec6Chip":"Fletcher-Munson & pauser","sec6Title":"Hvorfor rolig lytning beskytter både ørerne og mixerne dine","sec6Steps":["<strong>Lydstyrkefælden (Fletcher-Munson-kurven):</strong> Ved højere lydstyrke opfatter menneskeøret automatisk mere bas og diskant. Derfor lurer »1 db højere« os næsten altid til at tro at det lyder bedre – udlign altid lydstyrken i A/B-sammenligninger!","<strong>Tjek på lavt lydstyrke:</strong> Skru mixet ned til rolig samtaleniveau. Hvis vokal, lilletromme og hovedmelodi stadig træder klart frem, fungerer balancen.","<strong>Ørepleje &amp; friske ører:</strong> Efter 30–45 minutter med koncentreret lytning venner ørerne sig til skarp diskant eller tung bas. Kun 5 minutter med ægte stilhed nulstiller hørelsen – og beskytter den for livet."],"sec6JumpArticle":"Artikel: Kerne, bid & luft →","sec6JumpPhysics":"Til fysik & klang →","sec6JumpArranging":"Til arrangering →"};
const MELODY_REFERENCE_COPY_DA = {"sec1Tag":"1. Trin, spring & kontur","sec1Chip":"Hvorfor melodier fester sig","sec1Title":"Hvad som gør en melodi uforglemmelig","sec1Lead":"De største melodier i musikhistorien lyder uanstrengt at synge – og det er ingen tilfældighed. De balancerer <strong>bløde trinvise bevægelser</strong> (sekunder) med nogle få velplacerede <strong>spring</strong> som følelsesmæssige udråbstegn:","sec1LeftTitle":"Trin bærer flowet","sec1LeftText":"Når en melodi mest bevæger sig i trin (f.eks. <code>Do – Re – Mi – Fa – Sol</code>), følger øret den lige let som naturlig tale. Trin skaber varme og sangbarhed.","sec1RightTitle":"Spring skaber højdepunkter","sec1RightText":"Et stort spring opad (kvart, kvint, sekst eller oktav) åbner pludselig himmelen og giver gåsehud – særlig virkningsfuldt når melodien derefter <strong>balancerer tilbage trinvis i modsat retning</strong>.","sec1Contours":"<strong>De 4 klassiske melodikonturer:</strong> <em>Bue</em> (stiger til en top og falder rolig ned – den tidløse klassikeren), <em>Bølge</em> (bølger blødt op og ned), <em>Stigende</em> (bygger energi ind mod et omkvæd) og <em>Synkende</em> (sukkende, forløsende).","sec1BtnStepwise":"▶ Sangbar buemelodi (trin + afbalanceret spring)","sec1BtnJumpy":"▶ Kontrast: Kun store spring (urolig og svært at huske)","sec2Tag":"2. Motiv, variation & sekvens","sec2Chip":"3 toner bliver til en sang","sec2Title":"Gentagelse med en drej: hemmeligheden bag ørehængere","sec2Lead":"Et <strong>motiv</strong> er det mindste genkendelige musikalske frøet – ofte kun 3 til 5 toner med en fengende rytme (tænk på Beethovens berømte <em>da-da-da-daaa</em>). Gode melodier kaster ikke nye ideer mod dig hver anden takt; de <strong>udvikler ét stærkt motiv</strong>:","sec2Items":["<strong>Eksakt gentagelse:</strong> Øret elsker genkendelse. At høre et motiv to gange låser det straks i hukommelsen.","<strong>Sekvens (trinvis forskydning):</strong> Det samme motiv klatrer eller synker trin for trin (f.eks. <code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>), og skaber fremdrift med umiddelbar genkendelighed.","<strong>Rytmisk variation:</strong> Præcis de samme toner med ny rytme (synkope, punktering eller pause) føles friskt samtidig som sammenhængen består.","<strong>Højdepunkt:</strong> På tredje runde skifter melodien ud af mønsteret og rammer sit højeste eller mest udtryksfulde punkt."],"sec2BtnSeq":"▶ Melodisk sekvens (samme motiv klatrer trin for trin)","sec2BtnVar":"▶ Motiv + rytmisk variation (samme toner, ny groove)","sec3Tag":"3. Frasering & spørgsmål–svar","sec3Chip":"Forsetning • Eftersætning • Pust","sec3Title":"Musikalsk tegnsætning: hvorfor pauser er lige vigtige som toner","sec3Lead":"En melodi uden pauser lyder som en sætning uden punktum eller komma. De fleste melodier samler sig i 2- eller 4-takters <strong>fraser</strong> som snakker sammen som <strong>spørgsmål (forsetning)</strong> og <strong>svar (eftersætning)</strong>:","sec3Steps":["<strong>1. Det musikalske spørgsmålet (halvslutning):</strong> Slutter på en uopløst dominanttone (<code>V</code> – ofte <code>Re</code> eller <code>Ti</code>). Øret kender straks: »Her kommer det mere!«","<strong>2. Pusterummet (pause):</strong> Et lille rum af stilhed lader spørgsmålet synke ind, giver sangeren luft og åbner for et kort band-fill.","<strong>3. Det musikalske svar (helslutning):</strong> Gentager starten på spørgsmålet, og svinger så fredelig hjem til tonika (<code>I</code> / <code>Do</code>) – fuldstændig ankomst."],"sec3BtnQuestion":"▶ Åbent spørgsmål (bliver hængende på V)","sec3BtnAnswer":"▶ Lukket svar (lander rolig på I)","sec3BtnPeriod":"▶ Komplet spørgsmål–svar-periode","sec4Tag":"4. Akkordtoner vs. spændingstoner","sec4Chip":"Melodi møder harmoni","sec4Title":"Hvordan meloditoner gnider mod og løser sig op i akkorderne","sec4Lead":"Over en akkord spiller de 7 skalatrinene meget forskellige roller – at høre den forskellen låser op den følelsesmæssige kerne i enhver melodi:","sec4Items":["<strong>Akkordtoner (<code>1, 3, 5</code> – stabile anker):</strong> Toner som tilhører den nuværende akkord. At lande på dem (særlig på tunge slag) lyder trygt, klart og forankret.","<strong>Gennemgangs- &amp; vekseltoner:</strong> Falder almindeligvis på lette slag og binder to akkordtoner blødt sammen (f.eks. <code>C – D – E</code> over c-dur: <code>D</code> glider blødt fra <code>C</code> til <code>E</code>).","<strong>Appoggiatura / forslagstone (gåsehudstricket):</strong> En akkordfremmed tone lander dristigt på et <em>tungt</em> slag (f.eks. <code>A</code> over c-dur) og løses op ét trin ned til akkordtonen (<code>G</code>). Den korte gnidning skaber umiskendelig længsel!"],"sec4BtnChordTones":"▶ Kun akkordtoner (stabilt, enkelt)","sec4BtnPassing":"▶ Med gennemgangstoner og forslagstone (udtryksfuldt og levende)","sec5Tag":"5. Sangformer & dramatisk bue","sec5Chip":"Intro • Vers • Omkvæd • Bro","sec5Title":"Arkitekturen bag komplette lyder","sec5Lead":"En hel sang sætter sammen kontrasterende melodideler til en rejse. Disse seks byggeklossene dukker op i næsten hver pop-, rock- og vise:","sec5Parts":[{"name":"Intro","role":"Åbning & stemning","desc":"Sætter tempo, toneart og lydverden – præsenterer ofte hovedriffet eller akkordrunden før vokalen kommer ind."},{"name":"Vers","role":"Historie & opbygning","desc":"Fortæller historien og ligger almindeligvis i et roligere, lavere stemmeleje så det findes rum til at stige senere."},{"name":"Pre-chorus (før-omkvæd)","role":"Spændingsstigning","desc":"Et kort 2–4 takters løft som strammer til harmoni og melodi for at bygge forventning mod omkvædet."},{"name":"Omkvæd","role":"Højdepunkt & hook","desc":"Det følelsesmæssige hjertet i sangen: den mest fengende melodien, ofte højere beliggenhed, tydelig rytme og fyldigere arrangement."},{"name":"Bro (bridge)","role":"Kontrast & vendepunkt","desc":"Skifter bevidst ud efter andre omkvæd (nye akkorder, ny kontur) så det sidste omkvæd rammer stærkt igen."},{"name":"Outro","role":"Afrunding & slut","desc":"Roer energien ned, gentager hooket eller lander på en mindeværdig slutakkord."}],"sec5FormLink":"Formlære","sec5Note":"<strong>To tidløse formmaler:</strong> Moderne lyder bruger som regel <strong>vers–omkvæd-form</strong> (f.eks. <code>Intro – V1 – R – V2 – R – Bro – R – Outro</code>). Jazzstandarder, musicals og mange Beatles-klassikere (som »Yesterday«) bruger <strong>AABA-form</strong>: hovedtemaet to gange (<code>A</code>), en kontrasterende midtdel (<code>B</code> / bro) og tilbage til <code>A</code>.","sec6Tag":"6. Hørelærekompas for melodier","sec6Chip":"4-stegsmetode","sec6Title":"Sådan husker og noterer du melodier trygt","sec6Steps":["<strong>1. Mærk konturen først, ikke enkeltoner:</strong> Tegn silhuetten i hovedet – hvor stiger, synker eller hopper linjen?","<strong>2. Forankre første og sidste tone i tonearten:</strong> Lige efter referencekadencen, hør hvilket solfège-trin (<code>Do, Mi, Sol …</code>) frasen starter på og hvor den lander.","<strong>3. Skeln rytme fra tonehøjde:</strong> Klap eller si det rytmiske mønster først (ottendedele, fjerdedele, punkteringer), og sæt derefter ind tonehøjderne.","<strong>4. Syng den stille tilbage med det samme:</strong> Så snart du kan nynne en frase inde i dig efter én afspilning, ligger den i arbejdshukommelsen og du kan granske hver tone i ro og mak."],"sec6JumpSolfege":"Til solfège & skalatrin →","sec6JumpIntervals":"Til intervaller →","sec6JumpRhythm":"Til rytme & taktart →","sec6JumpArranging":"Til arrangering →"};
const COUNTERPOINT_REFERENCE_COPY_DA = {"sec1Tag":"1. Hvad er kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"Når to melodier fører en ligeværdig samtale","sec1Lead":"Begrebet <strong>kontrapunkt</strong> kommer fra latin <em>punctus contra punctum</em> – ordret »punkt mod punkt« (punkt = node). I stedet for én melodi med stillestående akkordakkompagnement væver kontrapunktet <strong>to eller flere selvstendige melodilinjer</strong> ind i hinanden så hver stemme forbliver sangbar alene, samtidig som alle sammen danner sammenhængende harmonier:","sec1LeftTitle":"Homofoni (vertikal)","sec1LeftText":"Én tydelig hovedmelodi leder an, mens de øvrige stemmer følger efter som et samlet akkordtæppe under. Ideelt for lyder der teksten står i centrum.","sec1RightTitle":"Polyfoni / kontrapunkt (horisontal)","sec1RightText":"Flere ligeværdige linjer bevæger sig med sin egen kontur og sin egen rytme. Øret kan følge hver stemme enkeltvis eller nyde samspillet mellem dem.","sec1BtnHomo":"▶ Homofoni (melodi + blokakkorder)","sec1BtnPoly":"▶ Kontrapunkt (to selvstendige stemmer)","sec2Tag":"2. De 4 stemmebevægelser","sec2Chip":"Stemmeføringens ABC","sec2Title":"Hvordan to stemmer kan bevæge sig i forhold til hinanden","sec2Lead":"Hver gang to stemmer bevæger sig fra én tone til den næste, findes det præcis <strong>fire mulige bevægelsestyper</strong> – og de afgør om stemmerne smelter sammen eller skinner hver for sig:","sec2Motions":[{"name":"Modbevægelse (Motus contrarius)","desc":"Én stemme stiger mens den anden synker. Guldstandarden i kontrapunkt: skaber maksimal selvstændighed og åben rumfornemmelse."},{"name":"Sidebevægelse (Motus obliquus)","desc":"Én stemme ligger stille mens den anden bevæger sig. Giver rolig forankring, tydelig fokus og grundlag for udtryksfulde forslag og forsinkede opløsninger."},{"name":"Parallelbevægelse (Motus parallelus)","desc":"Begge stemmer går i samme retning med samme interval. Varmt og fyldig i tertser og sekster – men kvinter og oktaver smelter for tæt sammen."},{"name":"Lige bevægelse (Motus rectus)","desc":"Begge stemmer går i samme retning med forskellige intervaller (f.eks. terts → sekst). Brugt med måte holder det fremdriften i balance."}],"sec2BtnContrary":"▶ Modbevægelse (åbner og lukker sig)","sec2BtnOblique":"▶ Sidebevægelse (én stemme holder tonen)","sec2BtnParallel":"▶ Parallelbevægelse (varme tertser)","sec2BtnSimilar":"▶ Lige bevægelse (samme retning, nyt interval)","sec3Tag":"3. Konsonans & parallelkvinter","sec3Chip":"Akustik, ikke bureaukrati","sec3Title":"Hvorfor parallelkvinter og -oktaver undgås i kontrapunkt","sec3Lead":"De berømte kontrapunktregler er ikke vilkårlig pirk – de er anvendt akustik med ét enkelt mål: <strong>at holde hver stemme tydelig hørbar og selvstændig</strong>:","sec3Items":["<strong>Fullkomne konsonanser (<code>1, 5, 8</code>):</strong> Prim, kvint og oktav har så enkle frekvensforhold at overtonerne deres overlapper næsten fuldstændig. Når to stemmer flytter sig i parallelkvinter eller -oktaver, smelter øret dem et øjeblik sammen til én stemme – flerstemmigheden kollapser!","<strong>Ufuldkomne konsonanser (<code>3, 6</code>):</strong> Tertser og sekster er rygraden i kontrapunkt: de lyder varmt og rigt samtidig som begge stemmer forbliver tydelig adskilt.","<strong>Dissonanser (<code>2, 4, 7, tritonus</code>):</strong> Gnidning giver liv og fremdrift. I streng stil hopper ikke dissonanser uforberedt ind – de kommer blødt ind som gennemgangstoner eller overbundne forslag (synkoper) og løses op trinvis. Kvarten regnes kun som dissonans over dybeste stemme – akustisk er 4:3 en konsonans.","<strong>Rytmisk veksling &amp; adskilte højdepunkter:</strong> Når overstemmen hviler på en lang tone, blomstrer understemmen – og hver linje når sit eget højdepunkt på forskelligt tidspunkt."],"sec3BtnParFifths":"▶ Parallelkvinter (stemmerne smelter til en hul blok)","sec3BtnContraryThirds":"▶ Modbevægelse med tertser og sekster (klart og levende)","sec4Tag":"4. De 5 arter hos Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Trin for trin mod frit kontrapunkt","sec4Lead":"Komponisten Johan Joseph Fux skabte et træningssystem som både Mozart, Haydn og Beethoven studerede. Over en rolig git melodi – <strong>cantus firmus</strong> – øver du fem stigende niveauer (<em>arter</em>):","sec4Species":[{"name":"1. art","role":"1 : 1 • Node mod node","desc":"Én konsonerende tone mod hver cantus-firmus-tone. Skærper følelsen for modbevægelse og rene intervalvalg."},{"name":"2. art","role":"2 : 1 • To mod én","desc":"To halvnoder per cantus-tone. Introducerer flytende rytme og bløde gennemgangsdissonanser på ubetonede slag."},{"name":"3. art","role":"4 : 1 • Fire mod én","desc":"Fire fjerdedelsnoder per cantus-tone. Bygger livlige melodibuer med gennemgangs- og vekseltoner."},{"name":"4. art","role":"Synkoper & forslag (suspensioner)","desc":"En konsonerende tone bindes over taktstregen, gnider kort som dissonans (f.eks. 7–6 eller 4–3) og smelter blødt ét trin ned."},{"name":"5. art","role":"Blomstrende kontrapunkt","desc":"Blander alle fire arterne frit til en udtryksfuld, smidig modstemme – ægte, levende musik!"}],"sec4Note":"<strong>Lyttetips for 4. art:</strong> I det tredje eksempelet, lyt efter den korte gnidning præcis på hver ny bastone – det er den klassiske <strong>forudholdseffekten</strong> som giver gåsehud fra Palestrina og Bach til moderne filmmusik.","sec4BtnSp1":"▶ 1. art (node mod node)","sec4BtnSp2":"▶ 2. art (2 : 1 med gennemgangstoner)","sec4BtnSp4":"▶ 4. art (7–6-forudholdskede)","sec5Tag":"5. Imitation, kanon & fuge","sec5Chip":"Én idé, mange stemmer","sec5Title":"Når stemmer gentager og spejler hinanden","sec5Lead":"Kontrapunkt bliver virkelig magisk når stemmerne ikke kun passer sammen, men <strong>sender det samme musikalske temaet videre</strong> fra linje til linje:","sec5Items":["<strong>Imitation:</strong> Stemme 2 tager op det samme motiv lige efter stemme 1 – ofte på samme tonehøjde, én oktav lavere eller én kvint højere.","<strong>Kanon:</strong> Den strengeste form for imitation. Hver stemme spiller eller synger præcis samme melodi fra start til slut, forskudt i tid (som »Fader Jakob«; i Pachelbels kanon danner tre violiner kanonen over en gentog bas).","<strong>Fuge:</strong> Kronjuvelen (perfektioneret af Johan Sebastian Bach). Én stemme præsenterer temaet (<em>Dux</em>) alene, den næste svarer en kvint væk (<em>Comes</em>) mens stemme 1 spinner et kontrasterende <em>modtema</em>.","<strong>Spejling &amp; forvandlinger:</strong> Komponister snur et tema op ned (<em>omvending</em> – hvert trin op bliver et trin ned), strækker det ud i langsomt film (<em>augmentation</em>) eller spiller det baglæns (<em>kreps</em>)."],"sec5BtnCanon":"▶ Tostemmig kanon (forskudt imitation)","sec5BtnInversion":"▶ Tema og omvending (spejlkontrapunkt)","sec6Tag":"6. Kontrapunkt i dag & lyttekompas","sec6Chip":"Fra Bach til pop & film","sec6Title":"Hvor du hører kontrapunkt hver dag – og hvordan du følger det","sec6Lead":"Kontrapunkt er ikke kun for barokorgel eller renæssancekor: en jazz-<strong>walking bas</strong>, Paul Mccartneys melodiske baslinjer i The Beatles, to svar-guitarer i rock, modmelodier i popomkvæd og episke filmtemaer bygger på præcis de samme principer.","sec6Steps":["<strong>1. Følg én stemme ad gangen:</strong> Lyt til et parti to gange – nyn først overstemmen stille med, og lige så hele opmærksomheden mod den dybeste baslinjen.","<strong>2. Mærk åbningen og lukningen:</strong> Når overstemmen stiger mens bassen synker, hører du straks det åbn rummet i modbevægelsen.","<strong>3. Læg mærke til forudholder som sød gnidning:</strong> Lyt efter korte sammenstøt på tunge slag som løser sig blødt op ét trin ned.","<strong>4. Brug det i egne arrangementer:</strong> Hold én stemme rolig når hovedmelodien er aktiv – og la modstemmen svare i pustepauserne."],"sec6JumpMelody":"Til melodi & sangform →","sec6JumpIntervals":"Til intervaller →","sec6JumpChords":"Til akkorder →","sec6JumpArranging":"Til arrangering →"};
const INTONATION_REFERENCE_COPY_DA = {"sec1Tag":"1. Hvad er intonation?","sec1Chip":"Cent & finstemning","sec1Title":"Mere end »rigtigt eller galt« – kunsten at ramme tonen rent","sec1Lead":"<strong>Intonation</strong> betyder at lande rent på en tone i musikalsk sammenhæng – i forhold til en grundtone, en akkord eller et ensemble, ikke kun alene. Musikere måler små tonehøjdeafvigelse i <strong>cent</strong>: 100 cent tilsvarer én halvtone, og 1 200 cent tilsvarer én oktav.","sec1LeftTitle":"For lav (flat, − cent)","sec1LeftText":"Lyder mat, tungt eller »sigende«. I kor, strygere og blæsere sker dette oftest når pustestøtten falder eller i nedadgående linjer.","sec1RightTitle":"For høj (skarp, + cent)","sec1RightText":"Lyder klemt, anstrengt eller spidst. Skyldes ofte for meget spænding, lufttryk eller fingertryk – særlig i høje beliggenheder og stærke partier.","sec1BtnFlat":"▶ For lav (−25 ct)","sec1BtnClean":"▶ Rent (0 ct)","sec1BtnSharp":"▶ For høj (+25 ct)","sec2Tag":"2. Høre akustisk svævning","sec2Chip":"Indebygd kompas","sec2Title":"Hvorfor øret oplever sure toner som en »vuggen«","sec2Lead":"Når to toner er lidt ude af stemning, forstærker og udligner lydbølgerne hinanden vekselvis og skaber en rytmisk pulsering kaldt <strong>svævning</strong>. Jo længere væk de er, desto hurtigere blafrer det. Når tonen glider på plads, roer bølgerne sig og forsvinder i en jævn glød. Hvor hurtigt afhænger også af tonehøjden: ved A4 (440 Hz) giver 30 cent omtrent 8 svævninger i sekundet og 10 cent omtrent 2,5 – én oktav lavere kun halvparten så mange.","sec2Facts":[{"name":"±30–35 ct (tydelig)","desc":"Hurtig, urolig blafren – let at opdage og ideel at starte med."},{"name":"±15–20 ct (moderat)","desc":"Tydelig pulsering, som en blød tremolo over klangen."},{"name":"±5–10 ct (fin)","desc":"Langsom, rolig svulmen – præcisionszonen for kor, orkestre og studioarbeid."},{"name":"0 ct (på plads)","desc":"Rolig glød og åben resonans – tonen »klikker på plads«."}],"sec2BtnFast":"▶ Hurtig blafren (+30 ct)","sec2BtnSlow":"▶ Langsom svævning (+10 ct)","sec2BtnLocked":"▶ På plads (0 ct)","sec3Tag":"3. Ren vs. ligesvævende stemning","sec3Chip":"Hvorfor 5 : 4 låser sig på plads","sec3Title":"I en akkord lyder »rent« anderledes end på et piano","sec3Lead":"Et piano bruger <strong>ligesvævende stemning</strong> (hver halvtone er præcis 100 cent) så alle 24 tonearter fungerer lige godt. Stemmer, strygere og blæsere kan justere hver tone undervejs og stemme akkorder i <strong>ren stemning</strong> så overtonerne falder sammen uden svævning:","sec3Ratios":[{"name":"Oktav (2 : 1)","offset":"0 ct","desc":"Identisk i begge systemer – helt stille, åben og friktionsfri."},{"name":"Ren kvint (3 : 2)","offset":"+2 ct","desc":"Kun bittesmå 2 cent videre end på piano – den stabile rygrad i ethvert ensemble."},{"name":"Stor terts (5 : 4)","offset":"−14 ct","desc":"Mærkbart lavere end på piano! I en durakkord giver denne lille afspændingen den varme, glødende roen."},{"name":"Lille terts (6 : 5)","offset":"+16 ct","desc":"Mærkbart højere end på piano – giver molakkorder klar ro i stedet for grumsete spænding."}],"sec3Note":"<strong>Fint at vide for træningen:</strong> I intonationstræneren regnes <em>ren stemning</em> mod bordunen eller akkorden som »rent« – præcis sådan kor, strygekvartetter og blæserrækker stemmer i virkeligheden.","sec3BtnThirdEt":"▶ Ligesvævende stor terts (+14 ct)","sec3BtnThirdJust":"▶ Ren stor terts (5 : 4)","sec3BtnChordCompare":"▶ Durakkord: ligesvævende → ren","sec4Tag":"4. Kontekstafhængig intonation","sec4Chip":"Harmoni & melodi","sec4Title":"Samme tone behøver forskellig finjustering efter rollen sin","sec4Lead":"God intonation er aldrig stiv – musikere balancerer hele tiden <strong>vertikal</strong> (akkordisk) og <strong>horisontal</strong> (melodisk) lytning:","sec4Items":["<strong>Akkordterser (vertikalt):</strong> Slap af lidt på store tertser (−14 ct) i liggende durakkorder og løft små tertser varsomt (+16 ct) i molakkorder til svævningen forsvinder.","<strong>Ledetoner (horisontalt):</strong> I melodilinjer læner ledetonen (f.eks. H på vej til C) sig ofte ganske lidt opad mod måltonen for udtryksfuldt drag.","<strong>Grundtone &amp; kvint som anker:</strong> Bas og kvint bygger det harmoniske gulvet. Når de sidder klippefast, falder tertser og sekster næsten automatisk på plads.","<strong>Lydstyrke &amp; beliggenhed:</strong> Crescendoer og høje toner dytter let stemmer og instrumenter for højt – hold kroppen afslappet og lyt nedad mod bassen."],"sec4BtnChordSharp":"▶ Durakkord: terts for høj (+18 ct over ren)","sec4BtnChordJust":"▶ Durakkord: rent stemt","sec4BtnMinorJust":"▶ Molakkord: rent stemt","sec5Tag":"5. Almindelige fælder i praksis","sec5Chip":"Stemme, strygere, blæsere","sec5Title":"Hvad forskellige instrumenter passer ekstra på","sec5Lead":"Hvert instrument har sine egne intonationsegenheder – kender du dem, korrigerer du på gehør på brøkdelen af et sekund:","sec5Tips":[{"name":"Stemme &amp; kor","desc":"Nedadgående fraser og lange holdte toner har en tendens til at synke; omvendt bør store slutters holdes afslappet i stedet for at presses op."},{"name":"Strygere (violin, cello …)","desc":"Brug løse strenge som rene kvintreferencer og hør måltonen inde i dig før du skifter position."},{"name":"Blæsere (træblæsere &amp; messing)","desc":"Ansats, luftstrøm og rumtemperatur flytter bestemte toner – at øve skalaer over en bordun bygger automatisk reflekskorrektion."},{"name":"Guitar &amp; bånd","desc":"At trykke for hårdt eller træk strengen sidelæns bøjer tonen for højt; sæt fingeren lige bag båndstaven med let tryk."}],"sec6Tag":"6. Øvningskompas for fine ører","sec6Chip":"Træningsstrategi","sec6Title":"4 trin til tryg intonation","sec6Lead":"Fin intonation er ikke en medfødt gave – det er optrænet kendskab. Kun nogle få minutter daglig mod en stabilt reference skærper hørelsen mærkbart:","sec6Steps":["<strong>1. La grundmuren lægge sig først:</strong> Tag ind bordunen eller akkorden et øjeblik før du vurderer – lyt efter rolig »klik på plads« fremfor en isoleret tone.","<strong>2. Nyn lavt med:</strong> Når du er usikker, nyn referencen og så måltonen – din stemme kender ofte straks om den vil op eller ned.","<strong>3. Brug hovedtelefoner på moderat lydstyrke:</strong> Særlig ved ±5–15 cent er fin svævning langt tydeligere i hovedtelefoner end gennem små mobilhøjttalere.","<strong>4. Kombiner bordun og træner:</strong> Spil eller syng langsomme skalaer over værktøjet <em>Bordun &amp; referencetone</em>, og skarp så vurderingen fra niveau 1 til 5 i <em>Intonationstræneren</em>."],"sec6JumpIntervals":"Til intervaller →","sec6JumpVocals":"Til sang & stemme →","sec6JumpPhysics":"Til fysik & klang →","sec6JumpTemperament":"Artikel: Stemning & komma →"};
const TABLATURE_REFERENCE_COPY_DA = {"sec1Tag":"1. Seks linjer, seks strenge","sec1Chip":"Tynd streng øverst","sec1Title":"Et billede af gribebrættet","sec1Lead":"<strong>Tabulatur</strong>, eller <strong>tab</strong> for kort, viser hvor du skal sette fingrene på guitaren. Hver linje står for én streng: den tynde, lyse <strong>e-strengen</strong> øverst, den tykke, dybe <strong>E-strengen</strong> nederst.","sec1Memory":"<strong>Se det for dig:</strong> Læg guitaren flat i fanget med strengene op mod taget. Sæt fra der du sidder, er den lyse e-strengen nu længst væk – altså øverst, præcis som i tabulaturen.","sec1FigTitle":"C-durakkord: tone for tone, derefter sammen","sec1FigText":"Fra venstre: A-strengen på 3. bånd, D-strengen på 2. bånd, løs G-streng, {h}-strengen på 1. bånd, løs lys e-streng. Helt til højre klinger alle fem samtidig.","sec1BtnSeq":"Én efter én","sec1BtnAll":"Sammen","sec1Points":["Bogstaverne til venstre er strengenavnene. Mange tabulaturer udelader dem.","»TAB« i starten fortæller kun at dette er tabulatur, ikke et almindelig nodesystem."],"sec2Tag":"2. Læse tallene","sec2Chip":"Bånd, ikke fingre","sec2Title":"Hvert tal er et bånd","sec2Lead":"Tallet fortæller hvilket <strong>bånd</strong> du skal trykke ned strengen på. Båndene er felterne mellem metallstavene på halsen, og du tæller dem fra guitarhovedet.","sec2Points":["<strong>3</strong> betyder: tryk ned på 3. bånd. Det sier ikke hvilken finger du skal bruge.","<strong>0</strong> betyder løs streng: slå an strengen uden at trykke den ned.","<strong>x</strong> betyder dæmpet: du kun berører strengen, så den giver et klik.","<strong>Ved siden af hinanden</strong> betyder efter hinanden, fra venstre mod højre. <strong>Over hinanden</strong> betyder samtidig.","Hvis en linje ikke har noget tal, spiller du ikke den streng."],"sec2FigTitle":"Et kort riff at læse med på","sec2FigText":"Det begynder sådan: løs A-streng to gange, A-strengen på 3. bånd, løs D-streng. Til slut klinger to strenge samtidig. Markøren viser hvor du er.","sec2Btn":"Spil riffet","sec3Tag":"3. Tab, akkorddiagram eller noder?","sec3Chip":"Tre måder at skrive det på","sec3Title":"Den samme a-molakkorden, tre gange","sec3Lead":"Her viser tabulaturen og noderne akkorden tone for tone. Akkorddiagrammet viser alt på én gang.","sec3Btn":"Lyt","sec3TabTitle":"Tab","sec3TabText":"<strong>Viser</strong> streng, bånd og rækkefølge. <strong>Mangler:</strong> tonenavnene og ofte rytmen.","sec3GripTitle":"Akkorddiagram","sec3GripLabel":"Akkorddiagram for a-mol, fra dybe E-streng: ikke spil, løs, 2. bånd, 2. bånd, 1. bånd, løs","sec3GripText":"<strong>Viser</strong> hele grebet. Strengene går lodret med den dybe E-strengen til venstre, og x betyder ikke spil. <strong>Mangler:</strong> rækkefølge og rytme.","sec3NotesTitle":"Noder","sec3NotesText":"<strong>Viser</strong> tonehøjde og længde, for ethvert instrument. <strong>Mangler:</strong> hvilken streng tonen skal spilles på.","sec3Tool":"Gribebrættet kan også vise enhver akkord som tabulatur. Tryk kun på »Som tab« der.","sec4Tag":"4. Rytme i tabulatur","sec4Chip":"Nogle gange med, nogle gange ikke","sec4Title":"Samme tal, forskellig rytme","sec4Lead":"Tallene fortæller hvad du skal spille, men ikke hvor længe det varer. Du møder tre løsninger:","sec4Points":["<strong>Uden rytme:</strong> Mange tabulaturer på nettet ser sådan ud. Afstanden mellem tallene er i bedste fall et hint.","<strong>Nodehalser på taben:</strong> Streger og bjælker sidder lige på tallene eller under linjerne.","<strong>Noder over:</strong> Nodesystemet viser rytmen, tabulaturen viser hvor du skal spille."],"sec4LegendTitle":"Sådan skriver Lauscher det","sec4LegendText":"Fra venstre: <strong>fjerdedelsnode</strong> med hals, to <strong>ottendedelsnoder</strong> med bjælke, <strong>halvnode</strong> med ring og hals, <strong>helnode</strong> med ring uden hals. Det findes ingen fast regel, og andre bøger skriver det anderledes.","sec4ATitle":"Rytme A","sec4AText":"To fjerdedelsnoder, to ottendedelsnoder, én fjerdedelsnode.","sec4ABtn":"Spil rytme A","sec4BTitle":"Rytme B","sec4BText":"Fire ottendedelsnoder, derefter en halvnode.","sec4BBtn":"Spil rytme B","sec4Tip":"<strong>Tip:</strong> Lyt først, spil bagefter. Når klangen først sidder i øret, behøver taben kun at vise hvor du finder den.","sec4Article":"Artikel: Stemmer denne taben? →","sec5Tag":"5. Spillesymboler","sec5Chip":"På tryk og på net","sec5Title":"Hvordan en tone spilles","sec5Lead":"Symboler ved tallene viser spilletekniken. Billedet viser det trykte tegn, og ved siden af navnet ser du hvordan onlinetabulaturer skriver det.","sec5Hammer":"Slå kun an den første tone. For den anden hamrer du en finger ned på strengen.","sec5Pull":"Slå kun an den første tone. Træk så fingeren af, så klinger den lavere tone.","sec5Slide":"Fingeren glider langs strengen til næste bånd, opad eller nedad.","sec5Bend":"Skub strengen sidelæns til tonehøjden stiger. ½ betyder én halvtone højere.","sec5Vibrato":"Gribefingeren bevæger strengen let, så tonen vibrerer.","sec5Palm":"Kanten af anslagshånden hviler let på strengene ved stolen. Lyden bliver kort og dæmpet.","sec5MuteName":"Dæmpet tone","sec5Mute":"Gribehånden berører kun strengen. Du hører et klik, ikke en klar tone.","sec5Note":"Onlinetabulaturer er ikke altid konsekvente. Ofte står det en tegnforklaring helt i starten eller slutningen.","sec6Tag":"6. Stemning og capo","sec6Chip":"Almindeligvis øverst","sec6Title":"Stem først, spil bagefter","sec6Lead":"Hvis ingenting er angivet, bruger taben <strong>standardstemning</strong>, fra dyb til lys: E A D G {h} e. Anden stemning eller capo står almindeligvis øverst i taben.","sec6FigTitle":"Drop D","sec6FigText":"Den dybe E-strengen stemmes én heltone ned til D. Da kan du spille kraftfulde akkorder på de tre dybeste strenge med én finger.","sec6Points":["<strong>Med capo</strong> tæller tallene fra capoen: 0 er strengen fra capoen, 2 er andre bånd efter den.","Med capo på 2. bånd klinger alt to halvtoner højere. Tallene forbliver de samme."],"sec7Tag":"7. Bas og andre instrumenter","sec7Chip":"Linjer = strenge","sec7Title":"Fire strenge, fire linjer","sec7Lead":"Mange klimpreinstrumenter bruger tabulatur, almindeligvis med én linje per streng. En <strong>bas</strong>-tab har fire: den lyse G-strengen øverst, den dybe E-strengen nederst.","sec7FigTitle":"Baslinje i c-dur","sec7FigText":"På mobilen gør hovedtelefoner de dybe toner lettere at høre.","sec7Btn":"Spil baslinjen","sec7Points":["<strong>Ukulele:</strong> også fire linjer, nedenfra G C E A. G-strengen er almindeligvis stemt lyst, så den nederste linje er ikke den dybeste streng.","<strong>Én oktav lavere:</strong> Guitar og bas klinger én oktav lavere end noderne deres skrives. For tabulatur spiller det ingen rolle, fordi den viser hvor du skal spille."],"linkTitle":"Tabulatur for guitar og bas","linkText":"Ved siden af noder findes tabulatur: linjer står for strenge, tal for bånd.","linkBtn":"Teori: Tabulatur →"};
const SOLFEGE_STEPS_DA = [{"syllable":"Do","degree":"1. trin (tonikagrundtone)","semitones":0,"resolvePath":[0],"resolveDesc":"Hviler allerede hjemme på tonika (Do gentages for at bekræfte stabilitet)","color":"sage","character":"Klippefast, fredelig, hjemkomst","desc":"Alle andre skalatrin låner spændingen sin udelukkende fra forholdet til Do. Når en melodi lander på Do, trækker vejret øret ud."},{"syllable":"Re","degree":"2. trin (supertonika)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Løser sig nedad til tonika: Re → Do","color":"peach","character":"Svævende, spørgende, i bevægelse","desc":"Re ligger behagelig mellem Do og Mi. At stoppe en frase på Re lyder åbent og spørgende – den læner sig naturlig ét trin ned i Do."},{"syllable":"Mi","degree":"3. trin (stor terts)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Glider blødt ned skalaen: Mi → Re → Do","color":"sage","character":"Varm, lysende, trøstende, stabil","desc":"Mi definerer durkarakteren i tonearten. På vej hjem glider den fredelig gennem Re ned til tonika Do."},{"syllable":"Fa","degree":"4. trin (subdominant)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Løser sig nedad til tonika: Fa → Mi → Re → Do","color":"peach","character":"Vægtig, alvorlig, trukket nedad","desc":"Fa ligger kun én halvtone over Mi! Det tætte steget skaber stærk tyngdekraft nedad: Fa falder først ind i Mi og går hjem gennem Re til Do."},{"syllable":"Sol","degree":"5. trin (dominant)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Stiger opad til øvre tonika: Sol → La → Ti → Do","color":"sage","character":"Strålende, åben, stærk, andre anker","desc":"Fra Sol og opad klatrer øvre halvdel af oktaven mod høje Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6. trin (molparallelens grundtone)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Stiger opad til øvre tonika: La → Ti → Do","color":"lilac","character":"Lyrisk, øm, et strejf af bittersød","desc":"La er også grundtonen i parallelmol. I funktionel durlytning stiger La gennem ledetonen Ti ind i lyse øvre Do."},{"syllable":"Ti","degree":"7. trin (ledetone)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Direkte ledetoneopløsning op: Ti → Do","color":"peach","character":"Magnetisk, påtrængende, længselsfuld opad","desc":"Ti læner sig kun én halvtone under øvre Do. Ingen anden tone i skalaen længes så intenst efter opløsning som Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_DA = [{"syllable":"Do","degree":"1. trin (tonikagrundtone)","semitones":0,"resolvePath":[0],"resolveDesc":"Hviler allerede på moltonika (Do gentages for at bekræfte roen)","color":"sage","character":"Alvorlig hjemme, mørkt hvilepunkt","desc":"I mol er Do stadig grundtonen alt falder tilbage til. Moltreklangen Do – Me – Sol farver dette hjemmet mørkere og mere alvorlig end i dur."},{"syllable":"Re","degree":"2. trin (supertonika)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Løser sig nedad til tonika: Re → Do","color":"peach","character":"Urolig, søgende, som et suk","desc":"Re ligger én heltone over Do. Med den lavere Me lige over sig føles Re trangere og mere urolig i mol – den synker tilbage i Do."},{"syllable":"Me","degree":"♭3. trin (lille terts)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Går trinvis ned skalaen: Me → Re → Do","color":"lilac","character":"Melankolsk, mørk og varm, eftertænksom","desc":"Me er den lille terts som gør tonearten til mol – præcis én halvtone under Mi i dur. Denne ene tone farver hele klangen vemodig eller eftertænksom."},{"syllable":"Fa","degree":"4. trin (subdominant)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Løser sig nedad til tonika: Fa → Me → Re → Do","color":"peach","character":"Tung, klagende, trukket nedad","desc":"I mol ligger Fa én heltone over Me. Den bærer molsubdominanten (iv) og synker gennem Me og Re tilbage til Do."},{"syllable":"Sol","degree":"5. trin (dominant)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Stiger opad til øvre tonika: Sol → Le → Te → Do","color":"sage","character":"Stabil, åben, andre anker","desc":"Kvinten er den samme i dur og mol. Fra Sol klatrer linjen gennem øvre halvdel af molskalaen til høje Do."},{"syllable":"Le","degree":"♭6. trin (lille sekst)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Stiger opad til øvre tonika: Le → Te → Do","color":"lilac","character":"Længselsfuld, smertefull, dramatisk","desc":"Le ligger kun én halvtone over Sol, så den trækker stærkt tilbage ned (Le → Sol) – typisk for klagende molmelodier. Her hører du vejen op gennem Te til høje Do."},{"syllable":"Te","degree":"♭7. trin (lille septim)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Løser sig opad til øvre tonika: Te → Do","color":"peach","character":"Blød, modal, uden ledetonepres","desc":"Te ligger én heltone under øvre Do, så den presser langt mindre end Ti i dur. For en stærk afslutning hæver harmonisk mol dette trin tilbage til Ti – du hører det i dur-V-akkorden i kadencen."}];
const KNOWLEDGE_ARTICLES_DA = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor træne gehøret?","subtitle":"Hvad trænede ører giver dig, hvem det passer for, og hvordan du kommer i gang","tag":"Grundlag og motivation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hvorfor hørelære?</span>
        <h2>Broen mellem dit hoved og musikken</h2>
        <p class="article-lead">
          Måske kender du dig igen: Du har en melodi i hovedet eller hører en yndlingssang – men på instrumentet må du lete længe før du rammer de rigtige toner. <strong>Hørelære</strong> træner op præcis denne forbindelsen: Det øret opfatter, forstår du umiddelbart som mønstre, spænding og rytme.
        </p>

        <h3>Hvad giver hørelære dig helt konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Plukke melodier og lyder hurtigere på gehør:</strong> I stedet for at gætte én og én tone genkender du straks spring (<em>»Det er en ren kvint op!«</em>) og typiske akkordfølger (<em>»Det er I–V–vi–IV!«</em>).</li>
          <li><strong>Spille friere, improvisere og komponere:</strong> Når du ved hvordan en subdominant, en ledetone eller en synkope føles, finder du træfsikkert næste rigtige klang når du jammer, skriver lyder eller jobber i DAW-en.</li>
          <li><strong>Synge renere og spille tryggere sammen med andre:</strong> Dit øre mærker tidligere om en tone faktisk stemmer, hvordan to stemmer klinger sammen, og hvor den fælles pulsen ligger i et band.</li>
          <li><strong>Høre noder og akkordskemaer inde i dig:</strong> Et nodeark eller et akkordskema er ikke længere taus tekst – du hører i hovedet hvad som kommer før du slår an en eneste tone.</li>
        </ul>

        <h3>Hvem passer denne træningen for?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Begyndere og nysgerrige (fra ca. 8 år)</h5>
            <p>Du behøver hverken årevis med spilletimer eller at kunne læse noder flytende. Du lærer legende let gennem at lytte og sammenligne – og bygger ægte musikalsk forståelse fra første dag.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister og sangere</h5>
            <p>Ideelt hvis du spiller guitar, piano, blæseinstrumenter eller synger, vil blive mindre afhængig af noder og kende harmoniske sammenhænge tydeligere i band eller kor.</p>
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
          <li><strong>Nysgerrighed fremfor pres:</strong> Hver fejl lærer hjernen din lige meget som et træf – det er lige gennem direkte sammenligning øret lærer fine nuancer.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Hvordan snakker man om musik?","subtitle":"Del følelser, billeder og indtryk på en enkel måte – helt uden fagsprog","tag":"Lytning og samtale","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Oplevelse og sprog</span>
        <h2>Snak om musik uden at behøve noder eller fagord</h2>
        <p class="article-lead">
          En sang rører dig dybt, gør dig urolig eller maler et tydeligt billede i dit hoved – men straks nogle spørg: <em>»Vel, hvad syntes du?«</em>, bliver svaret ofte et hjælpeløst <em>»Ganske fint«</em> eller <em>»Ikke helt min klare«</em>. Hvorfor er det så svært at sette ord på det vi hører – og hvordan bliver det helt naturlig?
        </p>

        <p>
          Mange tier om musik fordi de tror man må kunne noder, fagudtryk eller navn på instrumenter for at få lov til at delta i samtalen. Det stemmer ikke. I hverdagen – når man lytter sammen, efter en koncert, i undervisning eller på øvning – handler det sjældent om det tekniske <strong>hvorfor</strong>. Det afgørende er <strong>hvad</strong>: Hvad kender du? Hvad lægger du mærke til? Hvordan forandrer klangen sig for dig gennem stykket?
        </p>

        <div class="k-song-ref">
          <strong>Vigtig point:</strong> Selv proffer, filmkomponister, orkestre og kordirigenter snakker i arbejdsdagen først og fremst gennem <em>følelser, billeder og kropslige oplevelser</em>. En sætning som <em>»I starten føles det som tæt tåge, og midtvejs åbner himmelen sig pludselig«</em> sier ofte meget mere musikalsk end tørre fagudtryk.
        </div>

        <h3>1. Den vigtigste grundreglen: Fra dom til oplevelse</h3>
        <p>
          En dom som <em>»Det er kedelig«</em>, <em>»Det er rart«</em> eller <em>»Det er rigtig godt«</em> lukker samtalen fordi ingen ved hvad som faktisk skete i dit øre. En <strong>oplevelse</strong> derimod inviterer andre til at lytte med. Denne enkle tretrinsbroen hjælper dig:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hvor i stykket?</strong> Forankre indtryket i tid: <em>»Helt i starten«</em>, <em>»Idet det vokser i styrke«</em>, <em>»Lige før slutningen«</em> eller <em>»Ved det pludselige bruddet«</em>.</li>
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
            <p>Tænk dig at du kunne tag på eller se klangen: Er den <em>varm, gyllen, fløjlsblød, mat, jordnær, røgfyldt, blød</em> – eller mere <em>kølig, sølvagtig, glasklar, lys, skarp, kantede, kornet, ru, metallisk</em>? Tyngde hjælper også: <em>tung som bly</em> mod <em>fjerlet</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Bevægelse og kropslig driv</h5>
            <p>Hvad gør kroppen din (eller hvad får den lyst til at gøre)? Ord fulde af liv: <em>fremoverdrivende, spændstig, slæbende, marcherende, snublende, svajende, kredsende, forpustet, tilbagelænet, nølende</em>. Spørg dig selv: <em>Trækker musikken mig med – eller holder den mig igen?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Spænding, pust og forløb</h5>
            <p>Hvert stykke fortæller en lille rejse: <em>tag fart, vente, vippepunkt, befrielse, brat stans, tilbagetrekning, et åbent spørgsmål, at lande, efterklang</em>. Sætninger som <em>»Der holder jeg pusten inde i mig«</em> eller <em>»Der slipper endelig presset«</em> rammer blink.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Sammenspil mellem stemmerne</h5>
            <p>Også uden at nævne instrumenter kan du skildre samspillet: <em>»Én stemme træder frem og fortæller, mens resten lægger et blødt tæppe under«</em>, <em>»som en lek med spørgsmål og svar«</em>, <em>»alle trækker i samme retning«</em> eller <em>»pludselig snakker alle i munden på hinanden«</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttetjek: Mærk den samme klangforskelen helt uden fagord</h4>
          <p>Ikke tænk på »rigtige toner« i disse tre korte parrene – læg kun mærke til hvilket <strong>hverdagsord</strong> som spontant dukker op i kroppen:</p>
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

        <h3>3. Hvad som hjælper samtalen – og hvad som bremser den</h3>
        <p>
          Enkelte velmente udtryk gør desværre samtalen trang med det samme eller skaber misforståelser – særlig når folk med forskellig baggrund snakker sammen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidt hjælpsomt og uklart</h5>
            <p><strong>Tomme mærkelapper:</strong> »Bra / dårlig / billig / professionelt / umusikalsk.« De fælder kun en dom, og lader den anden lure på hvad som egentlig rørte eller forstyret dig.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Tydelig og inviterende</h5>
            <p><strong>Beskriv virkningen:</strong> »Den rolige starten trækker mig lige ind – i midtpartiet bliver stemningen derimod lidt for jagende og skarp for mig.«</p>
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
            <p>»Han har ingen indlevelse« eller »Typisk elevatormusik / ren kommers.« At sette mærkelapper på folk eller genrer gør samtalen defensiv med det samme.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Peg på øjeblik og kontrast</h5>
            <p>»For mig flyder hele dette parti så jævnt af sted at jeg savner en lille krog eller kant at holde mig fast i.«</p>
          </div>
        </div>

        <h3>4. Oversetteren: Fra »ligesom…« til klare sætninger</h3>
        <p>
          Ofte skal det kun et lille skub til for at gøre en vag magefølelse om til en rammende sætning. Disse seks hverdags­eksemplerne viser hvor enkelt det er:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Høres ligesom rart / surt ud.«</strong>
              <span>Bedre: »På det stedet er det noget som gnider lidt for mig – urolig, næsten som at miste balancen et øjeblik.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Skikkelig kedelig.«</strong>
              <span>Bedre: »Det bliver meget længe i samme stemning; jeg går og venter på et lille brud eller skifte.«</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: »Kun helt sygt fint!«</strong>
              <span>Bedre: »I den overgang åbner rummet sig skikkelig op – pludselig kan jeg træke pusten dybt.«</span>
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
          <li><strong>I kor, band eller spilletimer:</strong> Spejl det som allerede fungerer før du ønsker dig en ændring (<em>»Versene lyder allerede nydelig vart og tilbagetrukket – i sidste del ønsker jeg mig enda mere glød og løft«</em>). Og når du selv lærer eller synger: Våg at si <em>»Der føles det trangt/tungt/jagende for mig«</em> – præcis sådanne ærlige indtryk kan lærere omsætte direkte til god hjælp!</li>
          <li><strong>Når to mennesker hører helt forskelige ting:</strong> Det som lyder <em>trøstende</em> for dig, kan opleves som <em>vemodig</em> eller kølig for en anden. I musik findes det ikke noget rigtigt eller galt ved følelser – egne minder, kultur og dagsform lytter altid med. Det er lige forskellene som gør samtalen spændende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Huskeseddel til næste musiksamtale (4 enkle spørgsmål)</h4>
          <p>Når ordene stopper op, plukker du kun ud <strong>ét</strong> af disse fire spørgsmåler:</p>
          <ul class="article-steps-list">
            <li><strong>Farve og følelse:</strong> Er det mest varmt, blødt og mørkt – eller lyst, kølig og spidst?</li>
            <li><strong>Rum:</strong> Virker det trangt og nært – eller vidt, åbent og luftig?</li>
            <li><strong>Bevægelse:</strong> Driver det fremover, vugger det, hakker det – eller står det stille?</li>
            <li><strong>Forløb:</strong> Hvilket øjeblik ændrer pludselig følelsen i stykket?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Formlære","subtitle":"Hør hvordan deler sættes sammen i todelt og tredelt sangform, rondo, variationer og sonateform","tag":"Musikalsk form","extraCopy":{"sentence":["Sætningen tager fart","Med de samme tre toner kan også en sætning begynde. Her menes en melodiform, ikke en sats i en sonate. Ideen gentages med det samme, ofte på en anden tonehøjde. Derefter bliver byggesteinerne kortere og driver mod slutningen. Perioden spørg og svarer, mens sætningen styrer lige mod et mål.","▶ Hør sætningen"],"strophic":["Strofisk sang","Hvert vers har ny tekst, men musikken forbliver den samme. Dermed kan du synge med allerede efter første vers. Mange folkesanger fungerer sådan, og Schubert tonesatte også »Heidenröslein« som en strofisk sang."],"through":["Gennemkomponeret","Her får hvert afsnit sin egen musik. Sådan kan en sang følge historien sin trin for trin, som i Schuberts »Erlkönig«. Der holder det bankende pianoet alt sammen. Lyt ved overgangene: Dukker noget kendt op igen noget sted?"],"bar":["Barform AAB","To lige deler, kaldt stoller, leder frem til en ny tredje del, afsangen. Allerede middelalderens minnesangere byggede stroferne sine sådan, og senere mange koraler, for eksempel »Wached auf, ruft uns die Stimme«. I modsætning til AABA slutter stykket med B her."],"blues":["Tolvtakters blues","Mange bluesvers følger også AAB, her som tre linjer på fire takter hver. Den første linje gentages, og den tredje svarer. Under veksler akkorderne mellem første, fjerde og femte trin: I, IV og V. Lyt til starten af hver linje. Den anden begynder på IV, den tredje på V."],"aaba":["Sangform AABA","Mange jazzstandarder følger denne planen, også »Yesterday« af The Beatles. Tema A kommer to gange lige efter hinanden til det sidder i øret. Så bringer B, broen, noget nyt og lader slutningen stå åben. Nyn videre før A vender tilbage. Ofte varer hver del otte takter, her kun to."],"verseChorus":"Pop- og rocksange veksler som regel mellem vers og omkvæd. Verset har ny tekst hver gang, mens omkvædet vender tilbage med de samme ordene. Læs her hvordan intro, pre-chorus og bridge hører sammen:","sonataKey":"Her hører du en hel sats i miniature. 1 står for hovedtemaet, 2 for sidetemaet og pilen for overgangen. 1′ er hovedtemaet i forandret skikkelse.","sonataCompare":"Den lange tone i hovedtemaet er C, grundtonen. Afspil ekspositionen og reprisen lige efter hinanden, og nyn den til sidst af hver del. I ekspositionen slutter sidetemaet på en anden tone, G. I reprisen møder du din C igen, én oktav dybere."},"render":() => renderMusicalFormArticle({
      heading: "Når kommer begyndelsen tilbage?",
      lead: "Musikalsk form er måden delene i et stykke hænger sammen på. Nyn begyndelsen og lyt derefter efter gentagelse, variation og kontrast. Hvad kommer tilbage præcis sådan du husker det? Hvad ændrer sig? Hvad lyder helt nyt?",
      periodTitle: "Fra motiv til periode",
      period: "Et motiv er en kort, genkendelig idé. Flere motiver kan danne en frase du kan synge på ét pust. Lyt til de samme tre toner i starten af hver halvdel i denne perioden. Forsætningen lader et spørgsmål stå åbent. Eftersætningen svarer med en stærkere kadence.",
      periodPlay: "▶ Lyt til spørgsmål og svar",
      letters: "For større deler bruger vi bogstaver. Første del er A. Kommer den uændret tilbage, skriver du A igen. En ændret tilbagekomst er A′ og en ny del er B. Hver del i disse miniaturer varer i to takter.",
      binary: ["Todelt form", "A stiger i to spring og vender tilbage til starttonen. B begynder højt og synker i tre længere toner. Her slutter musikken med B."],
      ternary: ["Tredelt form", "Begyndelsen er den samme. Nyn de første toner af A til sidst af B. Denne gang vender hele åbningsdelen tilbage og rammer ind midtdelen."],
      rondo: ["Rondo", "A kommer stadig tilbage som omkvæd. Forskellige episoder veksler med den. Kender du igen C på de tre hurtige gentagelser af en dyb tone?"],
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
      medieval: ["Middelalderen", "Hildegard von Bingen skrev sanger til gudstjenesten i klosteret sit. Selv når mange synger den samme melodi sammen, hører du én enkelt melodilinje. Det kaldes monofoni. I middelalderen voksede også musik med flere selvstendige stemmer frem.", "Én melodi"],
      renaissance: ["Renessansen", "Trykte noder hjalp musikstykker med at spred sig vidt og bredt. I motettene til Josquin des Prez tager stemmerne op musikalske ideer fra hinanden. Lyt til hvordan den dybere stemme efterligner starten til den lysere. Det kaldes imitation.", "To stemmer"],
      baroque: ["Barokken", "De første offentlige operahusene åbnet i Venezia. Fra Vivaldi til Bach brugte komponister ofte basso continuo. Instrumenter som cembalo eller lut spillede akkorder over en baslinje. Her flytter et kort motiv sig trinvis nedad over bassen. Det kaldes en sekvens.", "Sekvens"],
      classical: ["Wienerklassicismen", "Haydn, Mozart og Beethoven formet koncertlivet i Wien. Lyt til de brudte akkorder i akkompagnementet. Melodien over starter to gange på samme måte. Hvilken afslutning lyder som et spørgsmål, og hvilken som et svar?", "Spørgsmål og svar"],
      romantic: ["Romantikken", "I saloner og koncertsaler fik pianister melodierne til at synge. Clara Schuman og Frédéric Chopin optrådte begge som pianister. Følg overstemmen mens den synker i halvtoner før den stiger igen til slut.", "Kromatisk linje"],
      modern: ["Tidlig modernisme", "Komponister i Paris eksperimenterede med klangfarve og rytme. Stravinskijs ballet Forårsofferet er fuld af uventede accenter. Tæl otte jævne slag her. Accentene deler dem i to grupper på tre og én gruppe på to.", "Accenter 3 + 3 + 2"],
      contemporary: ["Efterkrigstiden til i dag", "Elektronisk musik, minimalisme og mange andre retninger lever side om side. Steve Reich jobber med gentoge mønstre. Caroline Shaw kombinerer sang, tale og hvisking i Partita for 8 Voices. I dette eksempelet får mønsteret én ny tone for hver gentagelse.", "Voksende mønster"],
      tipTitle: "Ét spor er sjældent nok",
      tip: "Sammenlign barokeksemplet med det minimalistiske eksempelet. Begge bruger gentagelse. Flytter motivet sig til en anden tonehøjde, eller bliver det længere? Beskriv det du hører før du prøver at placere musikken i en epoke.",
      world: "Verdens musiksystemer"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musikalske genrer og former","subtitle":"Fra sonate til rekviem. Hvem spiller musikken, og til hvilken anledning?","tag":"Lytning og læring","render":() => renderMusicalGenresArticle({
      heading: "Hvad kan instrumenterne fortelle dig?",
      lead: "En violin og et piano spiller sammen. Gør det stykke automatisk til en sonate? Besætningen giver dig et første spor. Også anledningen, teksten og opbygningen hjælper dig med at kende igen genren eller værktypen.",
      exampleTitle: "Ét værk, tre spørgsmål",
      example: "Hvad er Beethovens femte? En symfoni – det er genren. Hvordan er første sats bygget op? Den følger sonatesatsformen. Hvilken epoke tilhører den? Wienerklassicismen.",
      demos: "Knapperne spiller korte eksempler skrevet for denne artikel. Anbefalingerne er hele værk du kan udforske på egen hånd.",
      listen: "Lyt gerne til",
      instruments: "Hvem spiller melodien?",
      sonata: ["Sonate", "En sonate har ofte flere satser. Den kan være skrevet for ét instrument alene eller for to instrumenter. Her svarer pianoet violinen, og de afslutter sammen.", "Violin og piano"],
      quartet: ["Strygekvartet", "Navnet beskriver både gruppen og et værk skrevet for den. To violiner, en bratsch og en cello spiller hver sin selvstendige stemme. Tæl indsatserne fra det dybeste til det lyseste instrument.", "Fire indsatser"],
      symphony: ["Symfoni", "En symfoni er et orkesterværk, som regel i flere satser. Enkelte instrumenter kan tre frem et øjeblik. Hør hvordan messingblæserne overtager melodien fra strygerne.", "Orkester"],
      concerto: ["Solokoncert", "Et soloinstrument er orkesterets samtalepartner. Begyndelsen er den samme som i symfonieksempelet. Denne gang svarer et piano med et hurtigt løb før hele orkesteret vender tilbage. Tutti betyder alle sammen.", "Solo og tutti"],
      movement: "Hvordan bevæger musikken sig?",
      march: ["March", "Et jævnt trin driver en march fremover, ofte i 2/4- eller 4/4-takt. Tæl én, to gennem eksempelet. Den dybe bastone falder på én.", "Todelt taktart"],
      waltz: ["Vals", "En vals er en dans i tredelt taktart. Melodien bruger her de samme toner som marchen. Hvor mange lette akkorder følger nu efter hver bastone?", "Tredelt taktart"],
      suite: ["Suite", "En suite samler flere fritstående stykker. En baroksuite indeholder ofte danser som allemande, courante, sarabande og gigue. En suite kan også bestå af musik fra en ballet."],
      voices: "Hvilken historie fortæller stemmen?",
      lied: ["Kunstsang (Lied)", "En kunstsang, på tysk kaldt Lied, sætter ofte musik til et digt for sangstemme og piano. Pianoet kan male stemningen eller kommentere teksten. Her gentager pianoet den ordløse sanglinjen.", "Stemme og piano"],
      opera: ["Opera", "Sangere spiller roller i et drama på scenen. Recitativet følger ofte talerytmen. I en arie kan en rollefigur dvæle længere ved en følelse."],
      oratorio: ["Oratorium", "Solister, kor og orkester fortæller ofte en bibelsk historie, som regel uden scenografi. Oratorier indeholder også arier og recitativer. På én enkelt arie hører man sjældent om det er en opera eller et oratorium."],
      texts: "Hvilken tekst sættes det musik til?",
      cantata: ["Kantate", "En kantate samler ofte flere satser for sangstemmer og instrumenter. Den kan være kirkelig eller verdslig. Bach skrev mange kirkekantater til bestemte søndage og helligdage."],
      mass: ["Messe", "En messe sætter musik til liturgiske tekster som Kyrie, Gloria, Credo, Sanctus og Agnus Dei. Hør hvordan fire korstemmer bevæger sig sammen i samme rytme fra akkord til akkord.", "Fire korstemmer"],
      requiem: ["Rekviem", "Et rekviem var oprindelig en dødsmesse. Navnet kommer fra åbningsordene »Requiem aeternam«, som betyder evig hvile. Senere komponister har også skrevet mindeværk med frit valgte tekster."],
      tipTitle: "Lyt én gang til",
      tip: "Sammenlign symfonien og solokoncerten. Hvem svarer på den samme åbningen? I et helt værk kan du lytte efter om det instrument stadig tager ledelsen. En kort solo alene er ikke nok til at kende igen en solokoncert.",
      more: "Orkestre og ensembler"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"4-akkord-fænomenet","subtitle":"Hvorfor hundredvis af verdenshits klarer sig med de samme fire trin","tag":"Kadencer og pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadencer i popmusik</span>
        <h2>Hvorfor holder 4 akkorder til 1 000 verdenshits?</h2>
        <p class="article-lead">
          Fra The Beatles (<em>Let It Be</em>) via Toto (<em>Africa</em>) og Adele (<em>Someone Lige You</em>) til Green Day og Taylor Swift: Igen og igen møder vi præcis den samme formelen: <strong>I – V – vi – IV</strong>.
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
            <strong>Takt 4 – Subdominant (IV):</strong> Den fjerde takt løser ikke spørgsmålet helt, men virker som et åbent indånding – perfekt for at hoppe sømløst lige tilbage til takt 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tricket med startpunktet</h4>
          <p>
            Mange producenter bruger præcis de samme fire akkorder, men starter kun runden på den 3. akkorden (altså på molparallelen: <strong>vi – IV – I – V</strong>). Straks lyder den samme loopen mere dramatisk og alvorlig (som i <em>Numb</em> af Linkin Park eller <em>Save Tonight</em> af Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Sammenlign molvariant (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetisme i øret: Ledetone og tritonus","subtitle":"Hvordan to halvtoner får vores hjerne til at længes efter opløsning","tag":"Spænding og opløsning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdekraft</span>
        <h2>Hvorfor trækker musik os mod sig som en magnet?</h2>
        <p class="article-lead">
          Når vi lytter til tonal musik, opfatter vi ikke toner isoleret, men kender kræfter mellem dem – næsten som tyngdekraft eller magnetisme. To fænomener står for det meste af denne kraften.
        </p>

        <h3>1. Ledetonen (7 → 1)</h3>
        <p>
          I en durskala ligger det kun ét eneste halvtonetrin mellem den 7. tonen (i c-dur er det <strong>H</strong>) og den øvre grundtone (<strong>C</strong>). Spiller du en skala fra C op til H og stopper brat, protesterer øret nærmest af sig selv:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala til H (uopløst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hør opløsning H → C</button>
        </div>

        <h3>2. Tritonuskollapsen (V7 → I)</h3>
        <p>
          Enda stærkere bliver dragningen når vi lægger til den lille septim (<strong>F</strong>) på dominanten (g-dur). Nu mødes to tangenter i akkorden <strong>G7</strong> som gnider mod hinanden i afstanden til en <strong>tritonus</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. trin) vil en halvtone op til <strong>C</strong>.</li>
          <li><strong>F</strong> (4. trin) vil en halvtone ned til <strong>E</strong>.</li>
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
          Se for dig en varm sommerdag (durtonika <strong>I</strong>), en lys sky driver forbi (subdominant <strong>IV</strong>) – og pludselig farves himmelen gyllen og vemodig et lille øjeblik før solen skifter gennem igen.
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

        <h3>Kendte lyder med præcis denne effekten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – »In My Life«</strong></li>
          <li><strong>Radiohead – »Creep«</strong> (hele verset og omkvædet: G – H – C – Cm)</li>
          <li><strong>Oasis – »Don’t Look Back in Anger«</strong> (lige før slutningen af før-omkvædet)</li>
          <li><strong>Green Day – »Wake Me Up When September Ends«</strong></li>
          <li>Udallige klassiske finaler fra <strong>Disney og Pixar</strong></li>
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

        <h3>1. Ikke svart-hvit: Spekteret i 4 trin</h3>
        <p>
          Allerede Pythagoras opdaget på den delte streng: Jo mindre heltallene i et frekvensforhold er, desto stærkere smelter to toner sammen til én enhed. Musikteorien skiller her mellem fire fine nuancer:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfekt konsonans (maksimal sammensmeltning)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), ren kvint (3:2) og ren kvart (4:3): Så glat og stabilt at man knapt hører to adskilte stemmer – ideelt for powerakkorder, åbn bordunklange eller slutakkorder.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Ufuldkommen konsonans (varm og farverig)</span>
              <span>5:4 · 6:5 · 5:3</span>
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
          <li><strong>Kritisk båndbredde (sneglehuset):</strong> Langs basilarmembranen i det indre øret ligger sansecellerne for forskellige frekvenser side om side. Ligger to toner for tæt sammen (under ca. 15–20 % frekvensafstand), bliver præcis de samme hårcellerne overbelastet samtidig – vi oplever en ru dirren (»ruhed«).</li>
          <li><strong>Baseffekten (Lower Interval Limit):</strong> I den dybe bas kommer hertz-afstanderne ekstremt tæt! Mellem <code>C2</code> (65 Hz) og <code>E2</code> (82 Hz) er det kun 17 Hz – den ellers »venlige« store tertsen havner der i det samme kritiske båndet og begynder at grøde sig til. I mellemlejet (<code>C4 + E4</code>, over 67 Hz afstand) klinger det samme interval strålende klart.</li>
          <li><strong>Skurrende overtoner (Helmholtz-effekten):</strong> Hver naturlig tone har svage overtoner med sig. Ved <code>C4 + H4</code> (stor septim) er 1. overtone af C4 nemlig <code>C5</code> – og den gnider kun én eneste halvtone over <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trangt og ru (dybt register)</h5>
            <p>To toner presser sig ind i det samme kritiske båndet i det indre øret:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Stor terts i bassen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Lille sekund i bassen (C2+D♭2)</button>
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
          Om en tone virker skarp eller fortryllende afgøres ikke kun af fysik, men også af det musikalske hukommelsen dit og støttetone­ne rundt. Spil to toner isoleret – og hør derefter præcis det samme interval indsat i en fuld akkord:
        </p>

        <div class="article-highlight-box">
          <h4>Eksperiment: Den store septim C + H (15 : 8)</h4>
          <p>Spillet alene skærer <strong>C4 + H4</strong> spidst i øret. Lægger man derimod E4 og G4 imellem (<strong>Cmaj7</strong>), hører hjernen en varm, helhedsorienteret akkord – skarpheden forvandles til gyllen jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoleret: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I kontekst: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"De bedste sang-huskereglerne for intervaller","subtitle":"Fra gøgen og Dødens gab til Star Wars og The Simpsons","tag":"Praksisguide","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler</span>
        <h2>Mærk igen intervaller straks på kendte sangåpninger</h2>
        <p class="article-lead">
          Den raskeste mentale genvejen for at genkende ethvert tonespring er at forbind det til de to første toner i en uforglemmelig melodi. Her er snydesedlen din for opadgående intervaller:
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
              <span>Star Wars / Blinke, blinke stjernelill</span>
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
          Lige derfor træner Lauscher op det <strong>funktionele (relative) gehøret</strong>: Når dit øre lærer hvilken <em>rolle</em> en tone eller akkord spiller i helheden, kan du tage med dig denne færdigheden lige over i alle 12 tonearter!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Verdens musiksystemer: 12 toner, mikrotonalitet og kultur","subtitle":"Hvorfor det vestlige pianoet kun er én af mange klangverdener","tag":"Verdensmusik og akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stemning og mikrotonalitet</span>
        <h2>12-tonerutenettet er en opfindelse – ikke en naturlov</h2>
        <p class="article-lead">
          Vokser man op med piano, guitar eller vestlig popmusik, føles 12 faste halvtoner per oktav let som den naturlige grundordningen for all musik. Et blik udover i verden viser derimod det modsatte: Andre kulturer finfordeler oktaven i 22 eller 53 trin, bøjer toner lige gennem sprækkerne mellem pianotangentene, stemmer hele orkestre med bevidst svævning – eller fortæller timeslange dramaer helt uden vestlige akkordfølger.
        </p>

        <h3>1. Det vestlige kompromiset: Hvorfor vi »stemte pianoet lille skævt«</h3>
        <p>
          I fysiken svinger de reneste intervaller i enkle heltalsforhold (<em>ren stemning</em>): En ren kvint svinger i præcis <code>3:2</code> (ca. 701,96 cent), og en ren stor terts i <code>5:4</code> (386,31 cent). Stabler man derimod tolv rene kvinter oven på hinanden, lander man ikke præcis syv oktaver højere – det bliver et lille overskud på omtrent <strong>23,5 cent</strong> (det <em>pythagoræiske komma</em>). På et fast tangentinstrument betyder det at dersom du stemmer én toneart krystalklart rent, vil fjerne tonearter klinge smertefuldt surt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Det vestlige valget (1800-tallet → i dag)</h5>
            <p>Efter århundreder med forskellige <em>veltempererede</em> stemninger (som hos Bach, der hver toneart beholdt sit eget særpræg) vant <strong>12-toners ligesvævende stemning (12-TET)</strong> frem: Alle 12 halvtoner er matematisk låst til præcis <code>100 cent</code>. Øret betaler en subtil akustisk pris for dette – hver stor terts er rundt <strong>+14 cent</strong> for høj og hver kvint <strong>−2 cent</strong> for trang – men belønningen er fri modulation mellem alle 12 tonearter og mægtig flerstemmig harmonik (<em>vertikal</em> arkitektur).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Vejen mange andre musiktraditioner valgte</h5>
            <p>Traditioner som bygger på mesterlig melodisk fortellerkunst (<em>horisontal</em> arkitektur) over en liggende grundtone (<em>bordun / drone</em>), behøver aldrig at modulere akkorder gennem kvintcirklen. Ved at give slip på lige store halvtoner beholder de klokkerene overtoner, udtryksfulde mikro-nuancer mellem tangenterne og rige klangverdener (<em>Maqamat</em>, <em>Ragaer</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttelaboratorium: Ren naturtreklang mod vestlig 12-TET-piano</h4>
          <p>Hør først den fysisk rene durtreklangen (<code>4:5:6</code> – kvint <code>3:2</code>, stor terts <code>5:4</code>) – og lige efterpå den samme C-durakkorden i ligesvævende stemning (12-TET). Læg mærke til den svage flimringen i 12-TET-tertsen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren naturtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Ligesvævende 12-TET (piano)</button>
          </div>
        </div>

        <h3>2. Hvad betyder egentlig »mikrotonalitet«? (Cent og komma)</h3>
        <p>
          For at måle tonehøjder udenfor det vestlige klaviatur deler akustikere hver oktav i præcis <strong>1 200 cent</strong>. Hver almindelig halvtone på pianoet tilsvarer præcis <code>100 cent</code> – men mellem disse mærker skjuler det sig et helt univers:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Hvad menneskeøret klarer at skille</strong>
            I mellemlejet opdager trænede ører toneforskeler helt ned mod <strong>3 til 6 cent</strong> – særlig mod en liggende tone gennem svag svævning eller farveskift.
          </div>
          <div class="physics-fact-item">
            <strong>Kvarttone og neutrale trin</strong>
            En ægte <strong>kvarttone</strong> måler <code>50 cent</code>, mens en neutral <strong>trekvarttone</strong> ligger på <code>150 cent</code> – sidstnævnte klinger hverken dur-lyst eller mol-tungt, men helt særegent.
          </div>
          <div class="physics-fact-item">
            <strong>Kommaet (ca. 22–24 cent)</strong>
            I tyrkisk Makam-teori deles en heltone ind i <strong>9 holdrianske kommaer</strong> (ca. 22,6 cent hver) – det giver et finmasket rutenet på <strong>53 trin per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tone som bevægelse, ikke punkt</strong>
            I mange kulturer er ikke en tone et statisk punkt på en tangent, men en levende bevægelse af glidninger, vibrato og dragning rundt et tonecentrum.
          </div>
        </div>

        <h3>3. Arabiske, persiske og tyrkiske traditioner: Maqam, Makam og Dastgāh</h3>
        <p>
          Fra Marokko via Kairo, Bagdad og Teheran til Istanbul ligger hjertet af den klassiske kunstmusiken ikke i akkordfølger, men i fint afstemte melodiske veje: <strong>Maqamat</strong> (arabisk), <strong>Makamlar</strong> (tyrkisk) og <strong>Dastgāh-hā</strong> (persisk, med kvarttonetegnene <em>Koron</em> og <em>Sori</em>). I stedet for at se en syvtoners skala som rent råmateriale tænker man i små 3- til 5-toners byggesteiner kaldt <strong>Jins</strong> (flertal <em>Ajnas</em>). En Maqam bestemmer både intonationsnuancer, foretrukket melodisk forløb (<em>Sayr</em> – hvor frasen starter, hviler og løser sig op) og emotionel stemning.
        </p>
        <p>
          Det mest kendte kendetegnet er de <strong>neutrale intervallene</strong> – særlig den <em>neutrale tertsen</em> rundt <strong>350 cent</strong> (midt mellem en lille terts på 300 cent og en stor terts på 400 cent!). På et vestlig piano findes simpelthen ikke denne tone; på båndløse strengeinstrumenter som <em>Oud</em> eller langfløjten <em>Ney</em> stråler den derimod med en varm, lysende dybde som bærer århundreder af repertoire.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonelaboratorium: Tre tertser side om side (Maqam Rast og Bayati)</h4>
          <p>Sammenlign samme grundtone med vestlig stor terts (<code>400 ct</code>), arabisk neutral terts (<code>350 ct</code>) og vestlig lille terts (<code>300 ct</code>) – og hør derefter <strong>Maqam Rast</strong> (med neutralt 3. og 7. trin) samt den karakteristiske kvarttonevendingen i <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Stor vs. neutral vs. lille terts</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 og 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-vending)</button>
          </div>
        </div>

        <h3>4. Syd-Asia (Pakistan og India): Raga, 22 shrutier, tanpura og tala</h3>
        <p>
          I nordindisk og pakistansk klassisk tradition – fra <em>Khyal</em>-sang og åndelig <em>Qawwali</em> til sitar, sarangi og bansuri – hviler hele det musikalske lærredet over én sammenhængende, overtonerik klangflade: den glitrende bordun fra <strong>tanpuraen</strong> (almindeligvis grundtone <code>Sa</code> og kvint <code>Pa</code>). Fordi harmonikken ikke stadig skifter grundtone, er nødvendigt ingen tempererede kompromisser.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutier (mikrotonale ankerpunkt):</strong> Selv om en <em>Raga</em> som regel bruger 5, 6 eller 7 hovedtrin (<em>Svara</em>), hentes intonationen fra <strong>22 fine mikrotonale positioner (shrutier)</strong> i oktaven. Den dybt sænkede <code>Ati-Komal Re</code> i Raga Bhairav ligger rundt 90 cent over grundtonen <code>Sa</code> – lidt nærmere end pianoets lille sekund (100 cent) – og skaber lige den højtidelige morgengry-tyngden.</li>
          <li><strong>Rummet mellem tonerne (Meend, Andolan og Gamak):</strong> På sitar eller i sang opleves en lige, ubevægelig tone ofte som nøgen. Den virkelige kunsten ligger i <em>Meend</em> (sømløse glidninger mellem toner), <em>Andolan</em> (langsom, meditativ svingning rundt en mikrotone) og <em>Gamak</em> (kraftfulde forsiringsbuer). Musikken lever lige meget i de buede broer mellem tonerne som i selve måltonerne.</li>
          <li><strong>Raga og tid på døgnet:</strong> En Raga er en hel musikalsk personlighed med regler for opgang (<em>Aroha</em>) og nedgang (<em>Avaroha</em>), en hovedhviletone (<em>Vadi</em>) og til og med sin egen tid på døgnet (morgen-ragaer som <em>Bhairav</em> mod midnats-ragaer som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyklisk tid):</strong> I stedet for at marchere lige fremover gennem taktstreger kredser rytmen på <em>tabla</em> i lukkede cyklusser – for eksempel 16 slag (<em>Teental</em>), 10 slag (<em>Jhaptal</em>) eller 7 slag (<em>Rupak</em>) – som altid vender hjem til eneren, den magnetiske <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytteeksempel: Raga Bhairav over klingende tanpura-bordun (Sa–Pa)</h4>
          <p>Lyt bevidst efter det ekstra dybt ansatte andretrinet (<code>Ati-Komal Re</code>) og spændingen i det sænkede sjettetrinet (<code>Komal Dha</code>) når linjen falder tilbage til <code>Sa</code>:</p>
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
          <li><strong>Hvordan Vest-Afrika formet blues, jazz og pop (blue notes!):</strong> Da slavebundne afrikanske musikere mødte vestlige guitarer, pianoer og messingblæsere i Nord-Amerika, passet ikke deres fleksible, let sænkede tertser, kvinter og septimer ind på faste bånd og pianotangenter. Dette mødet fødte de mikrotonale <strong>blue notes</strong> – selve det emotionele hjerteslag i blues, gospel, jazz, soul og rock frem til i dag.</li>
          <li><strong>Øst-Asia – klangfarve, fingertryk og »Ma«:</strong> Klassisk kinesisk musik (<em>Guqin</em>-citer med over 100 anslags- og glidetekniker) og japansk musik (bambusfløjten <em>Shakuhachi</em>) tager ofte udgangspunkt i fem toner (pentatonik), men lægger enorme nuancer i tonebøjning, pustelyder og estetikken rundt <strong>Ma (間)</strong> – den spændingsfyldte stilheden <em>mellem</em> tonerne som bærer lige stor vægt som selve klangen.</li>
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
          <strong>Hvad tager dit øre med sig fra dette?</strong> Hver musiktradition skærper sin egen superkraft: Vestlig harmonik træner akkordfunktioner og modulation; Maqam og Raga skærper din <strong>mikrotonale radar</strong> og intonation i sang og strygeinstrumenter; gamelan og afrikansk polyrytmik løser op stiv takttælling og forankrer pulsen i hele kroppen. Når du træner intervaller i Lauscher, lytter du altid efter <em>sammenhænge i stedet for rene mærkelapper</em> – og den nysgerrigheden åbner døren til alle verdens klangkulturer.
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
          Forbind hvert intervallspring til de to første toner i en melodi du allerede kan udenad:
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
              <span>• <strong>Ren kvint:</strong> <em>Star Wars (hovedtema)</em> eller <em>Twinkle, Twinkle, Little Star</em>.<br>• <strong>Stor sekst:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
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
          Se for dig en indspilning: Fem musikere hører en ny sang for aller første gang, noterer sig et ark med tal som <strong>1 – 5 – 6- – 4</strong> på tre minutter – og når vokalisten spontant råber <em>»Lad os prøve den en heltone dybere!«</em>, ændrer ingen så meget som ét eneste ciffer. Præcis til det blev <strong>Nashville Number System</strong> opfundet.
        </p>

        <h3>1. Hvordan opstod systemet?</h3>
        <p>
          Rødderne til systemet ligger i <strong>Nashville til sidst af 1950-tallet</strong> rundt den legendariske <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (sent på 1950-tallet):</strong> Som korister for Elvis Presley og utallige countrystjerner stod The Jordanaires daglig overfor skiftende vokalister og stadig nye tonearter. For at tilpasse firestemmige vokalarrangementer lynhurtigt begyndte Neal Matthews at notere harmonierne som enkle tal i skalaen i stedet for faste bogstaver.
          </li>
          <li>
            <strong>Charlie Mccoy &amp; studiehåndværket (1960-tallet):</strong> Mundharmonikavirtuosen og multiinstrumentalisten <strong>Charlie Mccoy</strong> tog op princippet tidlig på 1960-tallet og videreudviklede det for komplette rytmesektioner (guitar, bas, piano, pedal steel, trommer). I de stramme 3-timersøvelserne til studioeliten (kendt som <em>Nashville A-Team</em>) måtte ofte tre til fire lyder spilles ind per øvepas – helt uden færdige partiturer.
          </li>
          <li>
            <strong>Fra hemmelig kode til verdensstandard:</strong> Fordi ét enkelt talark fungerer umiddelbart i hvilken som helst toneart, erobret systemet langt mere end kun countrystudier – i dag bruges det af pop-, rock-, gospel-, lovsang- og liveband over hele verden.
          </li>
        </ul>

        <h3>2. Hvordan fungerer det?</h3>
        <p>
          Grundidéen er forbløffende enkel: I stedet for absolute akkordnavn (som <em>G, C, D, Em</em>) skriver du <strong>trinnet i durskalaen</strong> som arabisk tal fra <strong>1 til 7</strong>. Helt øverst på arket står ønsket toneart kun én gang (f.eks. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De tre durtrinnene (tonika, subdominant, dominant)</strong>
              <span>Har ingen tilføjelsestegn i grundformen: I c-dur er det <strong>C (1)</strong>, <strong>F (4)</strong> og <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De tre moltrinnene</strong>
              <span>Et lille minus (<strong>-</strong>) eller <strong>m</strong> markerer mol: I c-dur altså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> og <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Det formindskede trin (eller 5/7)</strong>
              <span>Det 7. trinnet er af natur formindsket (i c-dur: <strong>H° / B°</strong>). I pop og country dukker i stedet omvendingen <strong>5/7</strong> (G over bastone H) ekstremt ofte op!</span>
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
            <span class="nns-legend-desc">Diamant = slå an én gang &amp; la klinge ud</span>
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
            <strong>1 tal = 1 hel takt:</strong> Står det <code>1  4  5  1</code>, får hver akkord én hel takt (almindeligvis 4 slag).
          </li>
          <li>
            <strong>Understregning = Split Bar (delt takt):</strong> Står to tal understreget sammen (<u>4 &nbsp; 5</u>), deler de én takt (2 slag hver).
          </li>
          <li>
            <strong>Mol-lyder i studio:</strong> Mange Nashville-musikere tænker også i mol-lyder ud fra den <em>parallele durskalaen</em>. En sang i a-mol står da ofte under »Key: C« som <strong>6- – 4 – 1 – 5</strong> – sådan forbliver alle kendte talmønstre umiddelbart tilgængelige.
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
              <span>Binder sammen <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en nydelig, flytende baslinje (C → E → F).</span>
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
              <span>Erstatter meget ofte den formindskede 7° i studio og leder blødt nedad gennem den fallende bas <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Rock- &amp; sydstatscountry-farve</strong>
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
          <h4>Slå op direkte i det interaktive diagrammet</h4>
          <p>
            I <strong>Nashville Number System-værktøjet</strong> kan du trykke på hver af de 12 tonearter og høre alle trinnene direkte – og i den fritstående <strong>Capoberegneren</strong> regner du enkelt om klingende toneart, bånd og grebsformer:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Åbn Nashville-diagramværktøj</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Åbn Capoberegner</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor dukker fejlerne mine op igen?","subtitle":"Hvordan Lauscher repeterer forvekslinger målrettet – og hvorfor fordelt øvning virker så godt","tag":"Læring & metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Systematisk læring</span>
        <h2>Fejlerne dine er din personlige øvningsplan</h2>
        <p class="article-lead">
          Måske du allerede har lagt mærke til det: Tog du lige en lille sekst for at være en stor, dukker præcis den lille sekst op igen nogle opgaver senere. Det er ingen tilfældighed. Lauscher husker hvad du forveksler, og henter det tilbage helt til det sidder – uden point, uden tællere, helt ubemærket i baggrunden.
        </p>

        <h3>Hvad som sker i baggrunden</h3>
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
          Hukommelsen for den insisterende øvningsrunden varer kun så længe appen er åben. For at vanskelige elementer ikke kun skal forsvinde efter en omstart, lægger Lauscher i tillæg ind små <strong>sværvægter</strong>: Hver fejl øger vægten til et element, hvert træf på første forsøg sænker den. Ved helt almindelig tilfældig udvalg bliver vanskelige kandidater dermed trukket op til fire gange så ofte.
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
          <li><strong>Fordelt repetition:</strong> Allerede Herman Ebbinghaus beskrev glemselskurven på 1800-tallet. Siden den gang har hukommelsesforskning bekræftet det igen og igen: Det vi repeterer med stigende pauser, husker vi meget længere end det vi terper i ét stræk.</li>
          <li><strong>Hente frem i stedet for kun at lytte:</strong> Hver repetition er en lille test. Aktiv genkaldelse styrker hukommelsessporet mere end kun at høre noget igen.</li>
          <li><strong>Kontrast skærper øret:</strong> At høre lignende klange lige op mod hinanden lærer dit øre præcis den forskellen som betyder noget.</li>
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
          <li><strong>Ikke klik dig forbi fejl:</strong> Brug A/B-sammenligningsknapperne efter et galt svar, og lyt bevidst til begge klangene.</li>
          <li><strong>Hellere kort og ofte:</strong> Flere korte øvepas spredt udover ugen passer perfekt til de stigende mellemrummene.</li>
          <li><strong>Lyt i stedet for at gætte:</strong> En ærlig fejl hjælper mere end et lykketræf – den viser præcis hvor dit øre stadig behøver næring.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Hvorfor høres dorisk ud som Santana?","subtitle":"Én enkelt tone gør forskellen: sådan genkender du kirketonearter på karaktertonen sin","tag":"Kirketonearter & klangfarve","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Høre kirketonearter</span>
        <h2>Syv farver fra de samme syv toner</h2>
        <p class="article-lead">
          Spil kun de hvide tangenter på pianoet – én gang fra C til C, én gang fra D til D. Det er præcis de samme toner, og alligevel høres den ene ud som en børnesang og den anden som Santanas <em>»Oye Como Va«</em>. Grunden: Når grundtonen flytter sig, flytter »hjemme« sig med den, og dermed havner halvtone-trinnene på andre steder. Præcis det giver hver kirketoneart sin farve.
        </p>

        <h3>Tricket: Sammenlign altid med dur eller mol</h3>
        <p>
          Ingen hører syv skalaer udenad. Trænede ører stiller i stedet to spørgsmål: <strong>Høres grundakkorden ud som dur eller mol?</strong> Og derefter: <strong>Hvilken ene tone skiller sig fra almindelig dur eller mol?</strong> Denne tone hedder <strong>karaktertone</strong> – den er hele personligheden til kirketonearten.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den forstørrede kvarten løfter dur fra bakken: svævende, undrende, filmisk. Typisk for John Williams’ filmmusik, kendingsmelodien til <em>The Simpsons</em> og Joe Satriani.</p>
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
            <p>Den lave sekunden lige over grundtonen høres mørk, spansk og truende ud – flamenco og metalriff elsker den.</p>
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
            <li><strong>Nyn grundtonen med:</strong> Læg mærke til hvilken tone som føles »fremmed, men vakker«. Det er næsten altid karaktertonen.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Fylde, kant og luft","subtitle":"Hvordan lydteknikere snakker om frekvenser – og hvad båndene i produktionsøvelserne betyder","tag":"Produktion & mixning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Høre frekvenser</span>
        <h2>Et kart fra 20 Hz til 20 khz</h2>
        <p class="article-lead">
          I studio sier næsten ingen: »Tilføj 3 db ved 2,5 khz, er du venlig.« I stedet hører du: »Guitaren behøver mere bid«, »Mixet er grumsete« eller »Giv vokalen lidt luft«. Bag disse billeder ligger ganske præcise frekvensområder. Når du først kender dem, bliver mixetips straks forståelige – og du placerer båndene hurtigere i produktionsøvelserne.
        </p>

        <p>
          Ørerne vores hører groft sæt fra 20 Hz til 20 khz, og den øvre grænse synker med alderen. Fordi vi opfatter tonehøjde i forhold og ikke lineært, er hver dobling af frekvensen én oktav: 63 → 125 → 250 → 500 Hz er lige store trin for øret, selv om tallene gør stadig større hop.
        </p>

        <div class="article-highlight-box">
          <h4>Lyttetjek: én tur lige gennem spekteret</h4>
          <p>En sinustone stiger i oktaver fra 63 Hz til 12 khz. For de yderste bas- og diskantkanterne behøver du gode hovedtelefoner – mobilhøjttalere gengiver dem knapt. Start gerne lavt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinusglidning 63 Hz → 12 khz</button>
        </div>

        <h3>Båndene og kælenavnene deres</h3>
        <p>Hver knap spiller rosa støj, først neutral og derefter med en tydelig forhøjelse i det båndet – præcis som i EQ-øvelsen. Læg mærke til hvad som ændrer sig og lag dit eget ord for det.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bas: fundament &amp; tryk</h5>
            <p>Her bor stortrommen, bassen og grundtonerne til dybe instrumenter. Subbas føles mere i kroppen end den høres. For meget: buldrende, rumlende. For lidt: tyndt og slapt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lav mellemtone: varme eller grums</h5>
            <p>Næsten alle instrumenter har energi her, så området hober sig hurtigt op. Lidt lyder varmt og fyldig, for meget lyder grumsete eller boksagtig. Her dæmpes det oftest i en mix.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellemtone: krop &amp; kerne</h5>
            <p>Hjertet i guitar, piano og stemme. For meget lyder nasalt, blikkagtig eller som en telefon; for lidt lyder hult. Dette afgør om et instrument forbliver genkendelig.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Præsens: bid &amp; tydelighed</h5>
            <p>Her er ørerne vores aller mest følsomme. En lille forhøjelse løfter vokal og guitar frem og gør konsonanter klare. For meget bliver fort skarpt, aggressivt og trættende.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskant: glans &amp; luft</h5>
            <p>Rundt 6–8 khz ligger S-lyder og bækkener (for meget: skarpt og hvislende), og over det ligger glansen og »luften« som gør at en mix lyder åben og rik.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Hvorfor ord i stedet for tal?</h3>
        <p>
          Tal er præcise, ord beskriver hvad du hører. Og hvert frekvenstal er egentlig et område: en bred EQ (som på niveau 1 i EQ-øvelsen) virker over næsten én oktav, mens en kirurgisk EQ (niveau 3) kun rammer en smal stribe. Et ord som »bid« peger altså på et område, ikke ét eksakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Eksperttip »boost &amp; sweep«:</strong> Lydteknikere hæver et smalt bånd kraftig og stryger det langsomt gennem spekteret til problemet stikker sig ud. Præcis der dæmper de det. EQ-øvelsen træner denne måden at lytte på.
        </div>

        <h3>Tag vare på ørerne</h3>
        <p>
          Frekvenstræning fungerer bedst på lavt lydstyrke. Når det er højt, virker bas og diskant stærkere end de er, og ørerne bliver fort trætte. Sæt lydstyrken så du stadig kan føre en almindelig samtale ved siden af, og tag en kort pause efter 20–30 minutter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Til opslagsværket Produktion →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor er pianoet stemt lidt falskt med vilje?","subtitle":"Ren og ligesvævende stemning, det pythagoræiske kommaet og hvad »Sweetened« betyder i tuneren","tag":"Stemning & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemning &amp; akustik</span>
        <h2>Et kompromis du hører hver eneste dag</h2>
        <p class="article-lead">
          Strengt taget er et nystemt piano ganske lidt ustemt i næsten alle intervaller – og det helt med vilje. Kun sådan går det an at spille i alle 24 dur- og moltonearter på det samme klaviatur. Bag dette ligger et regneproblem som har optat musikere i over 2 000 år.
        </p>

        <h3>Rene intervaller: enkle talforhold</h3>
        <p>
          Når to toner klinger ekstra rolig sammen, står frekvenserne deres i et enkelt forhold: oktav <strong>2 : 1</strong>, kvint <strong>3 : 2</strong>, stor terts <strong>5 : 4</strong>. Overtonerne deres passer da præcis oven på hinanden, og ingenting svæver.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Til artiklen »Konsonans &amp; dissonans« →</button>
        </div>

        <h3>Problemet: Tolv kvinter går ikke op</h3>
        <p>
          Stabler man tolv rene kvinter oven på hinanden (C – G – D – A – E – …), havner man tilbage på C, syv oktaver højere. Egentlig. I virkeligheden er kvinttårnet et lille stykke for højt: (3/2)¹² bliver omtrent 129,75, mens syv oktaver er præcis 2⁷ = 128. Denne glippen på rundt 23,5 cent – næsten en kvart halvtone – kaldes <strong>pythagoræisk komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: kommaet</h4>
          <p>Først den almindelige C-en, derefter begge samtidig: C-en til sidst af tolv rene kvinter (hentet tilbage til udgangsoktaven) sammen med originalen. Svævningen er glippen som må forsvinde et sted i systemet.</p>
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
          <p>Læg mærke til den hurtige flagringen i den ligesvævende terts – i den rene terts står klangen stille. På kvintene er forskellen meget mindre.</p>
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
            <p>Rene kvinter, men meget skarpe tertser – passende til musik som først og fremst byggede på kvinter og oktaver.</p>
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
          <li><strong>Railsback (piano, under »Spredning«):</strong> Pianostrenger er stive, og overtonerne deres ligger lidt for højt. Pianostemmere spreder derfor oktaverne: bassen dybere, diskanten højere – helt op mod 30 cent i yderkanterne. Kurven er opkaldt efter fysikeren O. L. Railsback.</li>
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
        <p>I de to næste klangene forbliver grundtone, lille terts og lille septim lige. Følg kvinten G mellem de andre toner. I det andet eksempelet synker den med én halvtone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Først den formindskede kvinten gør den halvformindskede akkord hørbar.</p>
        </div>
        <p>Øv også på maj9, 7♭9 og 7♯9 under »Akkorder (samklang)« på niveau 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"At høre jazzprogressioner","subtitle":"Fra ii–V–I til turnaround og tritonussubstitution","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>To veje til c-dur</h2>
        <p class="article-lead">Lyt til bassen. Begynder den på D eller F? Begge progressioner fører via G7 tilbage til tonika Cmaj7. Her hører du progressionerne direkte. I øvelsen klinger tonika først som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på det andet trin. Forbindelsen ii7–V7–Imaj7 kaldes kort ii–V–I. F-en fra Dm7 bliver liggende i G7 og synker så én halvtone til E. I det andet eksempelet starter bassen på det fjerde trin.</p>
        </div>
        <h3>I mol</h3>
        <p>Over D hører du nu F, As og C. Den formindskede kvinten As gør Dm7 om til en halvformindsket akkord (iiø7). Sammenlign den med Fm7 (iv7). G7 løser sig her op i en enkel c-mol-treklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tilbage til starten</h3>
        <p>Hør progressionen to gange efter hinanden. Den åbn slutningen på G7 trækker tilbage til Cmaj7. I det andet eksempelet stiger tertsen i Am7 fra C til Cis. Sådan bliver vi7 til bidominanten A7 (VI7), som presser mod Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Erstat G7 med D♭7 (♭II7). Grundtonerne G og Des ligger én tritonus fra hinanden. Begge guide tones H og F fra G7 bliver værende i klangen. I D♭7 kaldes H nu Ces. Terts og septim skifter roller. Bassen går i to halvtonetrin fra D via Des til C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfrasering og swing","subtitle":"Akkordtoner, tilnærmelsestoner, synkoper og rette vs. swing-ottendedele","tag":"Jazz & melodi","render":() => `
      <div class="article-body">
        <h2>Akkordtoner og måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrer sjældent planløst gennem skalaen. Den styrer mod hørbare ankerpunkter i akkorden – fremfor alt terts og septim. Når et motiv over Cmaj7 lander på den store septim H, hører du umiddelbart den typiske jazzfarven.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv over Cmaj7 (måltone H)</button>
          <p>Start med at lytte til den første tone og tjek hvilken akkordtone frasen hviler på.</p>
        </div>
        <h3>Kromatiske tilnærmelsestoner og synkoper</h3>
        <p>For at nu en måltone på en mere spændende måte skubber man ofte ind en skalafremmed tone én halvtone under eller over lige før den – for eksempel Fis før G eller Es før E. Samtidig kan lide jazzfraser at lægge accenter på lette taktdeler (»og«-tellinger) og binde dem over til næste slag. Sådanne synkoper giver linjen fremdrift.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope og kromatisk tilnærmelse</button>
        <h3>Frasering over ii–V–I</h3>
        <p>I forbindelsen Dm7 – G7 – Cmaj7 skifter guide tones i halvtonetrin: F-en (septimen i G7) falder direkte ned på E-en (tertsen i Cmaj7). Hvis du følger akkorderne først under diktat, giver mange måltoner sig næsten af sig selv.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Lige frase over ii–V–I</button>
        <h3>Rette ottendedele vs. swing – samme notation, andet spil</h3>
        <p>I jazz bliver swing-ottendedele næsten altid noteret som almindelige, rette ottendedele. Først når man spiller, opstår den typiske lang–kort-følelsen indenfor samme slag. Pauser, bindebuer, taktstreger og akkompagnementet beholder samtidig sin faste metriske plads.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samme frase: lige</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samme frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-melodi alene</button>
          <p><strong>Vigtig for praksis:</strong> 2:1-forholdet som bruges her (som en triol af fjerdedel og ottendedel) er en forenklet øvningsvariant for hørelære. I ægte jazzmusik er swing aldrig et stift rutenet – afhængig af tempo, stil og udtryk bliver den lettere, mere afslappet eller skarpere. I diktat noterer du uanset de samme skrevne ottendedeler.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonik: Er Fis det samme som Ges?","subtitle":"Én tangent, to navn: hvorfor skrivemåden afslører hvor en tone vil","tag":"Harmoni & notation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoni &amp; notation</span>
        <h2>Én tangent, to navn</h2>
        <p class="article-lead">
          Mellem F og G på pianoet ligger det én enkelt svart tangent. Nogle gange hedder den Fis, andre gange Ges. Toner som klinger ens, men skrives forskelig, kaldes <strong>enharmonisk lige</strong>. At bytte ud det ene navnet med det andet kaldes <strong>enharmonisk forveksling</strong>.
        </p>

        <h3>Disse toner deler samme tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Sorte tangenter:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Det dansk-tyske B hedder internationalt B♭.</li>
          <li><strong>Hvide tangenter:</strong> Eis = F, Fes = E, His = C, Ces = H. Også hvide tangenter kan altså ha fortegn.</li>
          <li><strong>Dobbelte fortegn:</strong> Fisis (F med dobbeltkryds) = G, Hesses (H med dobbelt-b) = A.</li>
        </ul>

        <h3>Hvorfor ét navn ikke er nok</h3>
        <p>
          Dur- og molskalaer bruger hvert stamtonenavne præcis én gang. d-dur hedder derfor D – E – <strong>Fis</strong> – G – A – H – Cis. Med Ges ville det stået to forskellige G-er i skalaen og ingen F i det hele taget. I des-dur er det omvendt: Des – Es – F – <strong>Ges</strong> – As – B – C. Her ville Fis ødelagt mønsteret.
        </p>
        <p>
          Det samme gælder for akkorder. Treklange bygges af tertser, altså af hver anden stamtone. c-mol skrives C – Es – G. C – Dis – G klinger ens på pianoet, men ser ikke længere ud som en treklang.
        </p>

        <h3>Skrivemåden viser retningen</h3>
        <p>
          Et kryds peger ofte opad, en b ofte nedad: Gis stræber mod A, As mod G. Lyt først til tangenten alene, og derefter i to forskellige sammenhænge.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: Gis eller As?</h4>
          <p>Den midterste akkord indeholder den samme tangent begge gangene. I a-mol er den terts i E7 og trækker som ledetone opad mod A. I c-dur er den terts i f-mol og synker nedad mod G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Kun tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Også intervaller skifter navn på denne måden. F – As er en <strong>lille terts</strong>, F – Gis en <strong>forstørret sekund</strong>. Begge spænder over tre halvtoner. Øret afgør ud fra sammenhængen, og notationen holder fast på denne afgørelsen.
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
          Komponister udnyder sådan dobbelttydighed til at glide overraskende ind i fjerne tonearter. Dette kaldes <strong>enharmonisk modulation</strong>. I jazz erstatter man ofte G7 direkte med D♭7, såkalt <strong>tritonussubstitution</strong>.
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
          På piano og keyboard gør det det, for ligesvævende temperatur gør alle halvtoner lige store. I ren stemning derimod: Går man op to rene store tertser fra C, havner man på en Gis. As ligger én ren stor terts under den øvre C-en og er rundt 41 cent højere, altså næsten en halv halvtone.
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
          Nogle orgler og cembali fra renæssancen og barokken havde derfor delte sorte tangenter. Sangere og strygere tilpasser stadig tonehøjden efter sammenhængen den dag i dag. I melodier rykker en ledetone som Gis ofte enda nærmere målet sit og bliver højere end As.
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
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Stemmer denne taben?","subtitle":"Fem trin for at tjekke med ørerne om tallene er rigtige","tag":"Praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Stemmer denne taben?</h2>
        <p class="article-lead">Tabs på internet er ofte skrevet ned af fans efter øret. Nogle er meget nøjagtige, mens andre har fejl tal. Med fem trin finder du ud om du kan stole på en tab.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vores eksempel</h4>
          <p>Sådan står riffet i taben. Når det spilles, klinger det anderledes på ét sted. Finder du det før du læser videre?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i taben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spillet</span></button>
          </div>
        </div>

        <h3>1. Afklar stemning og capo</h3>
        <p>Se først på starten af taben. Der står almindeligvis stemningen og hvilket bånd capoen sidder på. Klinger <strong>alt lige langt</strong> for lyst eller for mørkt hos dig, er tallene trolig rigtige og kun capo eller stemning mangler.</p>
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
        <p>Nyn melodien og følg taben med fingeren. Flytter fingeren sig til en lysere streng eller et højere bånd, går melodien som regel opad. Pas på ved strengeskifte: 5. bånd på A-strengen klinger præcis ens som den åbn D-strengen.</p>

        <h3>4. Klap rytmen</h3>
        <p>I mange internet-tabs mangler rytmen. Klap den med til indspillingen og si tallene højt samtidig. Sådan mærker du hvilke toner som er korte.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme tal, anden rytme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vores riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Anden rytme</span></button>
          </div>
        </div>

        <h3>5. Tjek mistenkelige steder enkeltvis</h3>
        <p>Klinger noget surt, spil kun denne tone og den lige før. Prøv derefter ét bånd højere og ét bånd lavere. Ofte er det kun snak om ét bånd fejl eller nabostrengen.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Løsningen</h4>
          <p>Den tredje tone var fejl: I taben stod 2. bånd på A-strengen, men det er 3. bånd som spilles.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i taben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spillet</span></button>
          </div>
        </div>

        <h3>Grebet dit kan også være anderledes</h3>
        <p>Den samme tone findes ofte flere steder. Tager nogle et andet greb i en video end det som står i taben, kan begge alligevel ha lige. Det afgørende er hvad du hører.</p>

        <div class="article-highlight-box">
          <h4>Tabs er ældre end du tror</h4>
          <p>Allerede for over 500 år siden skrev lutspillere i tabulatur. I 1507 kom de første trykte lutbøger ud i Venezia, laget af Francesco Spinacino. I Italia stod den lyseste streng den gang almindeligvis <strong>nederst</strong>. I Frankrig brugte man <strong>bogstaver</strong> i stedet for tal: a for den løse streng, b for 1. bånd. Spanieren Luis de Milán skrev tal i 1536 og satte den lyseste streng øverst, sådan vi gør i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Viden: Tabulatur →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: fra akkordark til sang","subtitle":"Hvorfor bas i venstre hånd og treklange i højre endnu ikke lyder som sangen","tag":"Pianopraksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Fra akkordark til sang</h2>
        <p class="article-lead">Du kan akkorderne. Du spiller bas i venstre hånd og treklang i højre, og alligevel lyder det ikke helt som sangen. Grebene dine er ikke problemet. Akkordarket udelader det meste af det du hører på indspillingen.</p>
        <p>Det som mangler, er hvor bassen er på vej, hvordan tonerne fordeles, rytmen, fyldet og opbygningen. Her kommer de én efter én, lag for lag, hele tiden over de samme fire akkorder.</p>
        <div class="article-highlight-box comping-example">
          <h4>Begge gange står det C, G, Am, F på arket</h4>
          <p>Lyt til begge versioner først. I figuren er hver rad én tangent, fra lyst til dybt, og boksene viser når den klinger. Tryk på en akkord for at høre kun den takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på arket</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i en sang</span></button>
          </div>
        </div>
        <h3>1. Lyt først: hvem spiller hvad?</h3>
        <p>På indspillingen er det som regel et helt band. Du har to hænder. Ikke prøv at kopiere alt. Overset det vigtigste.</p>
        <ul class="article-steps-list">
          <li><strong>Bas og stortromme</strong> bliver venstre hånd.</li>
          <li><strong>Lilletromme eller klap</strong> bliver accenter i højre hånd, almindeligvis på 2 og 4.</li>
          <li><strong>Hi-hat eller guitar</strong> bliver bløde toner imellem, ofte spillet med tommelen.</li>
          <li><strong>Strygere og pads</strong> bliver liggende toner og pedal.</li>
          <li><strong>Riffet alle kender igen</strong> ligger øverst i højre hånd.</li>
          <li><strong>Vokalen</strong> er ikke din at spille. Du giver den plads.</li>
        </ul>
        <p>Lyt til omkvædet tre gange: én gang kun for bassen, én gang kun for trommene, og én gang for det du ville nynnet med på. Vælg derfra <strong>én baslinje, én rytme og ét genkendelig kendetegn</strong>. Du behøver sjældent mere.</p>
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
          <li><strong>Én tone bliver liggende.</strong> Her passer G til alle fire akkorderne. Den gør Am til Am7, og uden tertsen A lyder F åbent og vidt (Fsus2).</li>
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
        <p>Dette er ofte den vanskeligste delen. Mange øver højre og venstre hver for sig og sætter dem sammen bagefter. Men grooven opstår først <strong>mellem</strong> hænderne. Del derfor højre hånd: toptonerne falder på slagene, og tommelen spiller blødt imellem. Sammen med bassen giver det jævne ottendedele, som en hi-hat.</p>
        <p>Klap det på et bord først og si: »begge, tommel, top, begge, begge, tommel, top, tommel.« Gå først til tangenterne når det glider af sig selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Holdt eller i grooven?</h4>
          <p>De samme toner, kun fordelt anderledes udover takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Holdte akkorder</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Akkorden kommer tidligere end du tror</h3>
        <p>I mange popsange skifter ikke akkorden på slag 1, men allerede på »og« efter 4. Bassen lander stadig på 1. Denne lille forskydningen driver musikken fremover, og uden den kan en sang virke stiv. I figuren viser en stiplet ramme en tone som stadig klinger fra takten før.</p>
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
        <p>Når ingen synger, kan pianoet svare. Tre til fem toner er nok, og den sidste leder ind i næste akkord. I c-dur passer <strong>C, D, E, G og A</strong> over alle fire akkorderne. Hvis sangen har et kendt riff, brug det i stedet for et eget fill. Det fortæller folk hvilken sang det er hurtigere end nogle pen akkord.</p>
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
          <li><strong>Før omkvædet:</strong> grooven kommer ind og bliver stærkere. Eller du lægger ind ét slag stilhed.</li>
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
        <p>Ikke alle lyder vugger i ottendedele. Behold baslinjen og akkordlægningen, og skift kun rytme. Sangene som nævnes her står for en spillemåde. Eksemplerne er små mønstre vi har laget selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brudte sekstendedele</h4>
          <p>Du hører en jævn rislen, som i »Someone Lige You« af Adele. Højre hånd veksler bund, top, midt, top over en lang bastone. Kun den første tone i hver gruppe på fire betones.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brudte sekstendedele</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, to</h4>
          <p>Du hører et kredsende mønster som trækker mod pulsen, som i »Clocks« af Coldplay. Del otte ottendedele i 3 + 3 + 2 og beton toptonen hver gang. Foden fortsetter at trampe jævne fjerdedele.</p>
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
          <li><strong>Det bliver for meget på én gang:</strong> tag bort lag i denne rækkefølgen: fills, tidlige skifter, tommel. Bassen bliver stående.</li>
          <li><strong>Grooven snubler i skiftet:</strong> øv kun overgangen – sidste slag i én takt og første slag i den næste.</li>
          <li><strong>Det lyder stift:</strong> tjek balancen i lydstyrke. Bassen og toptonerne bærer klangen, mens tommelen knapt skal høres.</li>
          <li><strong>Det lyder grumsete:</strong> løft pedalen på hver nye bastone og tryk den ned lige efterpå. Og lavt i venstre hånd spiller du enkeltoner, kvinter eller oktaver i stedet for tætte treklange.</li>
          <li><strong>Alt falder fra hinanden når du synger:</strong> gå ét lag tilbage til begge fungerer sammen.</li>
          <li><strong>Ingen synger:</strong> spil melodien øverst i højre hånd, med én eller to akkordtoner under på slagene. Venstre hånd tager tonerne imellem.</li>
          <li><strong>Det lyder stadig fejl:</strong> stol mere på øret end på arket. Akkordark fra nettet udelader ofte bastoner og hurtige skifter.</li>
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
        <h2>En evig løkke som hjernen din bygger selv</h2>
        <p class="article-lead">
          Du hører nogle få takter af en sang i forbifarten – og timer senere går præcis den linje stadig i ring i dit hoved. Inden musikpsykologi kaldes dette <strong>ufrivillig musikalsk forestilling</strong>, og i hverdagen simpelthen en <strong>ørehænger</strong>. At en melodi fester sig så godt, er ingen fejl i systemet, men samspillet mellem <strong>gentagelse</strong>, <strong>forventning</strong> og <strong>musikalsk hukommelse</strong>.
        </p>

        <h3>1. Gentagelse: hvorfor hjernen elsker mønstre</h3>
        <p>
          En ørehænger er næsten aldrig en hel sang, men et kompakt uddrag – som regel et omkvæd eller et kort motiv på to til fire takter. Sådanne små byggeklodser får let plads i arbejdshukommelsen og kan spilles af om og om igen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sangbar kontur:</strong> typiske ørehængere bevæger sig mest i små, lette trin (sekunder og tertser). Øret følger linjen lige uanstrengt som en talt sætning.</li>
          <li><strong>Én tydelig krog:</strong> bliver det for glat, mister vi interessen; bliver det for hoppende, er det svært at huske. En melodi sætter sig bedst når en rolig trinvis linje har <em>ét</em> tydelig spring eller en lille rytmisk forskydning.</li>
          <li><strong>Gentagelse med en lille drej:</strong> når det samme motiv kommer tilbage med en gang – lidt forskudt eller med en ny sluttone –, føles det både kendt og spændende.</li>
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
          Hjernen lytter aldrig kun passivt til musik – den gætter hele tiden ét trin fremover. Den venter på næste pulsslag, næste skalatrin og ikke minst den harmoniske opløsningen tilbage til grundtonen (<strong>tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Det ufuldstændige bliver hængende igen:</strong> stanser en kendt frase på et spændt trin – som dominant eller ledetone –, savner øret hvilepunktet. I slægt med <strong>Zeigarnik-effekten</strong> for ufærdige opgaver holder hjernen åbn musikalske tanker mere vågne end de som er overskuelig afsluttet.</li>
          <li><strong>Bygget for at rulle videre:</strong> mange popomkvæd og 4-akkordsløkker lander aldrig helt til ro på en slut-tonika, men leder harmonisk og rytmisk lige tilbage til første takt. Slutningen forbereder starten – en færdig evighedsløkke.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Mærk draget: åben eller færdig?</h4>
          <p>Lyt først til den åbn versionen: den stopper på ledetonen <strong>H</strong> over dominanten, så dit hoved næsten lægger til den manglende <strong>C</strong>-en selv. Lyt derefter til den samme frase med en rolig afslutning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Åben slut (trækker videre)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lukket slut (kommer til ro)</button>
          </div>
        </div>

        <h3>3. Musikalsk hukommelse: den indre lytteløkke</h3>
        <p>
          Grunden til at du kan høre en melodi i hovedet uden højttalere, er den <strong>fonologiske løkken</strong> i arbejdshukommelsen. Det er den samme korte huskelappen du bruger for at huske et telefonnummer ved at gentage det inde i dig – kun for tonehøjder, klangfarver og rytmer.
        </p>
        <p>
          Her samarbejder lytning og bevægelse tæt: selv stille nynnen i tankene vækker motoriske områder for stemme, pust og puls. Når en melodi først ligger godt gemt i langtidshukommelsen, dukker den let op når opmærksomheden går på tomgang – mens du børster tænder, går tur, bader eller skal sove.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Almindelige udløsere i hverdagen</h5>
            <p>Et enkelt ord fra sangteksten, en lignende rytme som fodtrin eller blinklys, et kendt sted eller simpelthen rolige rutiner uden meget tankearbeid.</p>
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
          <li><strong>Giv arbejdshukommelsen en anden opgave:</strong> en kort ordgåde, højtlæsning eller lidt hovedregning bruger den samme indre løkken og dytter melodien til side.</li>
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
          <h3>Hvad ændrer sig andre gang?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Hurtigt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsomt</button>
          </div>
        </div>

        <p>I begge versioner hører du <strong>c-dur, f-dur, g-dur og c-dur igen</strong>. Selv de højeste toner stiger helt ens. Men i B tager det to og en halv gang så lang tid før næste akkord kommer. Syng med på den højeste tone i hver akkord. Mærker du ved den tredje akkord hvor længe du venter på den sidste tone?</p>

        <h3>Hvad fortæller ordet »dur« dig?</h3>
        <p>Spiller du C, E og G samtidig, hører du en C-durtreklang. E ligger en stor terts over C. Det er sådan du kender igen dur her. Om musikken virker glad, rolig eller vemodig, afhænger også af <strong>hvordan tonerne bevæger sig</strong>.</p>

        <div class="article-highlight-box">
          <h3>Følg den højeste tone</h3>
          <p>Sammenlign B og C. Begge går lige langsomt. Nyn først den ene linje, så den andre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Opad</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedad</button>
          </div>
        </div>

        <p>I B stiger overstemmen trin for trin op til grundtonen <strong>(G – A – H – C)</strong>. I C synker den <strong>(C – A – G – E)</strong>. Alle de andre stemmer er uændret. Den fallende linje kan høres ud som et suk. Måske hører du også lettelse.</p>
        <p>Prøv med din egen stemme. Si »Vi ses« to gange, først hurtigt med stigende tonefall, så langsomt med fallende tonefall. Andre gang hører du måske lidt af vemodet ved at tage farvel. Sådanne kendte tonefall kan vi også høre i en melodi.</p>
        <h3>Tilbage på perronen</h3>
        <p>Spil C igen og se for dig at den du venter på, endelig går af toget. Lyt så til samme version mens du ser for dig at toget kører af gårde. Ændrer indtryket sig? Historien du ser for dig, påvirker også hvad du føler.</p>
        <p><strong>Næste gang du hører en sang,</strong> kan du først beskrive stemningen. Lyt så til tempoet og syng med på melodien. Først bagefter tjekker du om slutakkorden er dur eller mol. Sådan kan du skille de to tingene fra hinanden, selv når en afsked går i dur.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Tonen som ikke er der","subtitle":"Hvad hører du når Lauschebär tager bort den dybeste tone?","tag":"Psykoakustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Kan du fortsette at nynne på samme tone?</h2>
        <p class="article-lead">Lauschebär har blandet fem rene toner til én klang. Andre gang tager han bort den dybeste. Lyt med moderat lydstyrke. Brug gerne hovedtelefoner.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lyt først, så nyn</h3>
          <p>Lyt til klang 1 og nyn tonen som sidder igen i øret. Spil så klang 2. Må du gå op i tonehøjde?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Måske den anden klang virker tyndere eller lysere, men du kan fortsette at nynne i samme tonehøjde. Da er det først og fremst <strong>klangfarven</strong> som ændrer sig for dig. Hører du flere høje toner hver for sig, kan du lytte til den dybe tone alene og prøve igen.</p>

        <h3>Hvilken tone mangler?</h3>
        <p>Den dybeste tone i klang 1 svinger 220 gange i sekundet. Det er <strong>grundtonen</strong>, en A på 220 Hz. Over den ligger fire <strong>overtoner</strong> på 440, 660, 880 og 1100 Hz. I klang 2 spiller Lauschebär kun disse fire.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Pluk klang 2 fra hinanden</h3>
          <p>Lyt først til tonen som mangler. Læg mærke til hvor høje de fire overtoner er hver for sig. Hører du den dybe A-en igen når alle fire klinger sammen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alene</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtoner én om gangen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtoner sammen</button>
          </div>
        </div>

        <h3>Hvor kommer den dybe A-en fra?</h3>
        <p>Se for dig fire hjul med en rød prik på kanten af hvert hjul. Alle prikkene starter øverst. Mens det første hjulet går to runder, går de andre præcis tre, fire og fem runder. Nu er alle prikkene øverst igen.</p>
        <p>De fire overtoner svinger to, tre, fire og fem gange så hurtigt som grundtonen som mangler. Mønsteret de danner sammen, gentager sig <strong>220 gange i sekundet</strong>. Du kan høre en tonehøjde på 220 Hz selv om appen ikke spiller nogle sinustone med den frekvens. Dette fænomenet kaldes <strong>den manglende grundtone</strong>.</p>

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

        <p>Tager du bort 660 og 1100 Hz, står du igen med to hjul. Når det ene har gået én runde, har det andet gået to. Prikkene er tilbage på toppen på halve tiden. Nu gentager mønsteret sig 440 gange i sekundet. Hvis du hørte den dybe A-en i sted, hører du måske et spring <strong>en oktav op</strong>.</p>
        <h3>Bassen fra mobilhøjttaleren</h3>
        <p>Måske du har lagt mærke til det med en lille højttaler. Den gengiver knapt de dybeste toner i en baslinje, men du kan alligevel nynne med. Ofte er overtonerne nok til at du kan følge bassen.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor kender jeg ikke igen intervaller i sanger?","subtitle":"Find en stor terts i en melodi og syng tonen som mangler.","tag":"Intervaller i sanger","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvor er springet?</h2>
        <p class="article-lead">To toner, et øjeblik til at tænke, og du ved svaret. I en sang er melodien allerede tre toner videre mens du endnu tænker. Prøv nogle måder at finde igen stedet på.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så midt i melodien</h3>
          <p>Lyt til de to fløjtetoner og nyn dem bagefter. Fra C op til E er det fire halvtoner, en <strong>stor terts</strong>. Spil nu melodien med piano. Løft en finger når du hører fløjten gøre det samme spring.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Kun C og E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fløjte med piano</button>
          </div>
        </div>

        <h3>Hvorfor er det vanskeligere?</h3>
        <p>I øvelsen ved du allerede hvilke to toner du skal sammenligne. I en sang må du først <strong>følge én stemme</strong> og <strong>vælge to toner som kommer lige efter hinanden</strong> i den stemme. Hvis du går fra en dyb pianotone til fløjten, hører du et helt andet interval.</p>
        <p>Rytmen spiller også ind. I starten havde du tid til at nynne C-en. I melodien kommer E-en kun et kvart sekund efter C-en. Den lange E-en er meget lettere at lægge mærke til. Begynd der.</p>

        <div class="article-highlight-box">
          <h3>Gå én tone tilbage fra den lange tone</h3>
          <p>Lyt til fløjten uden piano. Syng med på den lange E-en i midten. Lyt igen og tag med den korte tone lige før.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fløjte alene</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Fløjten spiller E – D – <strong>C – E</strong> – F – D – C. Den tredje og fjerde tonen danner den store terts du leder efter.</p>
        </div>

        <h3>Hører du allerede næste tone?</h3>
        <p>Nu stopper fløjten efter C-en. Se for dig hvordan næste tone klinger, og syng den på »la«. Spil så hele frasen og syng med fløjten mens pianoet spiller til.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Til og med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Tjek med piano</button>
        </div>

        <h3>Hvordan kan en kendt sang hjælpe?</h3>
        <p>Starten på en kendt sang kan hjælpe dig at sette navn på en terts. Men måske kender du kun igen springet når rytmen og de næste toner også stemmer med sangen. Syng kun de to første toner. Stop efter den andre. Syng dem hurtigt, så langsomt og til slut fra en anden udgangstone.</p>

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
              <p><strong>Melodi B.</strong> Fra F til A er det fire halvtoner, præcis som fra C til E. I melodi A går fløjten fra F til As, kun tre halvtoner op. Det er en lille terts. Syng med på F-en i begge eksempler og læg mærke til hvor langt op du må bagefter.</p>
            </div>
          </details>
        </div>

        <h3>Næste gang du hører en sang</h3>
        <p>Find en lang tone i omkvædet. Spol nogle sekunder tilbage. Syng kun tonen lige før og så den lange tone. Gentag de to toner på »la« uden teksten. Nu har du laget din egen intervaløvelse af sangen.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Hvor er eneren?","subtitle":"Kom ind midt i grooven og find starten på takten.","tag":"Puls og takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Foden går allerede i takt. Når sier du »én«?</h2>
        <p class="article-lead">Du slår på radioen. Bandet er i fuld gang, og efter nogle sekunder tramper du takten. Prøv at si »én« på rigtigt tidspunkt. Hvad fortæller dig at en ny takt begynder?</p>
        <div class="article-highlight-box">
          <h3>Start midt i takten</h3>
          <p>Følg de lyse, jævne slagene på hi-haten med foden. Hold foden i gang og klap med hånden kun der du tror eneren er. For hvert fjerde slag med foden slår du én gang med hånden.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Afspil</span></button>
          <p>Begynder klippet på første, andre, tredje eller fjerde slag? Lyt gerne en gang til før du tjekker.</p>
        </div>

        <h3>Hvad instrumenterne fortæller dig</h3>
        <p>Her giver <strong>hi-haten</strong> dig pulsen. Det er lige lang tid mellem slagene. I <strong>4/4-takt</strong> samler du fire og fire slag. Første slag i hver gruppe er eneren.</p>
        <p>Lyden af <strong>lilletrommen</strong> ligner et kraftig håndklap. I denne grooven kommer den på to og fire. Si »to« og »fire« hver anden gang du hører klappet. Skifter du om på dem, passer det stadig med lilletrommen.</p>
        <p>Lyt nu til den dybe <strong>stortrommen</strong>. Den veksler mellem et enkelt slag og to slag tæt efter hinanden. Hvad falder sammen med pianoet?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek groove A og tæl med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du kommer ind på <strong>andre slag</strong>. Tæl »to – tre og – fire – <strong>én</strong>«. Det andet dybe slag kommer på »og«. Hold samme tempo med foden. Først på det fjerde slag med foden hører du pianoet sammen med enkeltslaget på stortrommen.</p>
            <p>Nu markerer et lyst slag på en træblok hver ener. Tallene viser hvor du er i takten.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Tæl med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspil</span></button>
          </div>
        </details>

        <h3>Må eneren være det stærkeste slag?</h3>
        <p>Nej. Eneren er en plads i takten. Bandet kan spille svagt der eller til og med tag en pause. Tæl »én, to, tre, fire« højt. Næste gang tænker du »én« inde i dig og begynder at tælle højt igen på »to«. Foden holder af pladsen til eneren.</p>

        <div class="article-highlight-box">
          <h3>Prøv uden stortromme på eneren</h3>
          <p>Det andet klip begynder et andet sted. Stortrommen spiller kun dobbeltslaget. Slå igen med hånden på eneren. Hvilket slag starter klippet på?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Afspil</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek groove B og tæl med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dobbeltslaget afslører <strong>tredje slag</strong>. Tæl »tre og – fire – <strong>én</strong>«. Pianoet kommer ind allerede på det tredje slag med foden. Der begynder den nye takt selv om stortrommen er stille.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Tæl med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspil</span></button>
          </div>
        </details>

        <h3>Hvad med næste sang?</h3>
        <p>Følg pulsen med foden uden at tælle først. Lyt efter når et basmønster begynder igen eller en akkord skifter. Prøv at lægge eneren der og tæl videre i nogle takter. Passer det næste gang også? Hvis du kun hører en jævn puls, kan flere måder at tælle på passe. Vent til en ny stemme kommer ind.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Hvordan finder du tonearten på gehør?","subtitle":"Nyn grundtonen og hør forskel på dur og mol","tag":"Find tonearten","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvordan ville du afsluttet melodien?</h2>
        <p class="article-lead">Fløjten og pianoet stopper lige før slutningen. Nyn den tone du synes stykket kan slutte på. Snart kan du sette navn på den.</p>

        <div class="article-highlight-box">
          <h3>Sammenlign tonen din</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi uden slut</button>
          </div>
          <p>Fortsæt at nynne og spil én tone om gangen. Hvilken stemmer med din? En oktav højere eller lavere tæller også.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvilken tone giver ro?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fløjten stopper på E. Nynnet du videre på E? Prøv at gå en heltone ned til <strong>D</strong>. Hør hvordan spændingen i pianostemmen løser sig op. D er <strong>grundtonen</strong> i denne toneart.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Tjek med slutningen</button>
            </div>
          </details>
        </div>

        <h3>Dur eller mol?</h3>
        <p>Nyn den samme grundtone til begge afslutninger. Fløjten lander på D begge gangene. Lyt efter den højeste pianotone i den sidste akkord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ d-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-mol</button>
        </div>
        <p>Du hører Fis helt i starten. I afslutningen i <strong>d-dur</strong> kommer den tilbage. I den anden afslutningen går kun Fis en halvtone ned til F. Den store terts over D bliver en lille terts. Slutakkorden skifter farve mens du nynner den samme tone.</p>

        <div class="article-highlight-box">
          <h3>Prøv igen uden hint</h3>
          <p>Fløjten begynder på E. Hvor vil du lande? Nyn sluttonen din og find den på et instrument. Lyt til den første pianoakkord igen. Høres den ud som dur eller mol?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Andre melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Vis tonearten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fra Gis, den sidste tone i fløjten, går du en halvtone op til <strong>A</strong>. Pianoet vender tilbage til den første akkord. A, C og E giver <strong>a-mol</strong>. For at få a-dur må du hæve C til Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nyn med på A</button>
            </div>
          </details>
        </div>

        <h3>Prøv med en sang</h3>
        <p>Sæt sangen på pause lige før slutningen af en linje i omkvædet. Nyn tonen du ville afsluttet linjen på. Find den på pianoet, tangent for tangent. Du behøver ikke absolut gehør. Spil en durtreklang og en moltreklang med denne grundtone. Sammenlign dem med stedet der omkvædet falder til ro.</p>
        <p>Prøv et andet sted i sangen. En melodi kan også slutte på tertsen eller kvinten. Selv om du kender alle toner, kan du stadig være i tvivl. c-dur og naturlig a-mol har de samme syv toner. Hvilken tone vil du stadig tilbage til, C eller A?</p>
        <p>Passer begge? Nogle akkordfølger som går i løkke, giver ikke noget klart svar. Og hvis du finder ro på en anden tone i verset end i omkvædet, kan tonearten ha skiftet.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor hører jeg altid kun melodien?","subtitle":"Find igen bas, trommer og piano når hele bandet spiller.","tag":"Målrettet lytning","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hvad nynner du bagefter?</h2>
        <p class="article-lead">Hør på bandet én gang. Når det bliver stille, nynner eller banker du det første du husker.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hele bandet</span><span class="demo-action">Afspil</span></button>
        <p>Var det fire lyse toner som blev stadig dybere? Da fulgte du strygerne. Måske du heller la mærke til de hurtige pianotoner eller dunkene fra stortrommen.</p>

        <h3>Én stemme blandt mange</h3>
        <p>Tænk dig at du sidder sammen med venner rundt et fuldt bord. Alle snakker i munden på hinanden. Så hører du dit navn og kan pludselig følge samtalen i den anden enden af bordet.</p>
        <p>Du kan styre opmærksomheden når du lytter til musik også. Toner med ens klangfarve som holder samme tonehøjde eller bevæger sig i små trin, hører du let som én sammenhængende linje. Når du synger med inde i dig, fortsetter du gerne at følge den.</p>
        <p>Hvordan finder du bassen? Giv øret noget at kende igen. Lauschebär ber resten af bandet tag en lille pause.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så sammen</h3>
          <p>Vælg et instrument. Efter to takter begynder det igen, og de andre spiller med. Fortsæt at følge dit instrument. Du hører ofte bassen bedre med hovedtelefoner end gennem mobilhøjttaleren.</p>
          <p><strong>Bas</strong> · Nyn med på de fire dybe toner. Hvilken vej hopper den sidste tone?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, så band</span><span class="demo-action">Afspil</span></button>
          <p><strong>Trommer</strong> · Klap på knæet ved det dybe dunket og i hænderne ved det lysere slag. Klarer du at veksle også når bandet bliver med?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trommer, så band</span><span class="demo-action">Afspil</span></button>
          <p><strong>Piano</strong> · La fingrene gå over bordet i takt med de fire første toner. Hører du at næste gruppe starter dybere igen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, så band</span><span class="demo-action">Afspil</span></button>
        </div>

        <h3>Nu uden forspring</h3>
        <p>Her er samme mix som i starten. Følg bassen helt til slut. Går bassen og strygerne i samme retning på den sidste tone?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hør bandet igen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sammenlign de to sidste toner</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bassen hopper <strong>op</strong>. Lige efter går strygerne enda et trin <strong>ned</strong>. Afspil uddraget to gange og tegn først den ene bevægelse i luften med hånden, så den andre.</p>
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
            <p>Du er tilbage der du startet. Efter tolv halvtoner hører du præcis samme klang som i starten. I dette eksemplet gik du tre runder. Hvis hånden di nu er højt i været, har illusionen virket.</p>
          </div>
        </details>

        <h3>Hvem tager over?</h3>
        <p>Se for dig tre personer som synger samme melodi. Den første synger dybt, den anden en oktav højere og den tredje enda en oktav over. Alle tre går opad sammen, en halvtone om gangen.</p>
        <p>Den højeste stemme bliver stadig svagere. Samtidig hører du en svag stemme nedenfra stadig tydeligere. Sådan kan du følge stigningen selv om klangen som helhed holder sig i samme register. Denne illusionen kaldes <strong>Shepard-skalaen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lyt til de tre lagene</h3>
          <p>Lauschebär bruger rene sinustoner. Hver søjle står for én klang i runden. Højden viser hvor stærkt dette laget er i mixet. Begynd øverst.</p>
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
        <p>Gå den anden vejen i trappen. I hvilken ende må en stemme nu blive svagere for at vi skal kunne fortsette nedad?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Ned trappen</span><span class="demo-action">Afspil</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tjek retningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Denne gang forsvinder den nederste stemme. En ny kommer ind øverst. Hvis du hører skiftet, kan du prøve at lytte kun til afstanden mellem to påfølgende klange næste gang.</p>
          </div>
        </details>

        <h3>Næste gang du hører på musik</h3>
        <p>Lyt til bassen næste gang du hører en lang stigning før et omkvæd. Går den op med melodien, holder den samme tone, eller begynder den igen længere nede undervejs? Hør partiet to gange og følg en ny stemme andre gang.</p>
        <p>I frekvenstræningen kan du øve med enkeltstående sinustoner på at skille mellem dybe, mellemlyse og lyse toner.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor hører jeg tonen, men bommer når jeg synger?","subtitle":"Hold på en tone i hovedet og nyn den bagefter uden mikrofon","tag":"Træf tonen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøg</span>
        <h2>Hører du stadig tonen når det bliver stille?</h2>
        <p class="article-lead">Vælg en tone som er behagelig at nynne. Lad den klinge ud. Spil den en gang til i hovedet før du nynner den på »mmm«. Du behøver ingen mikrofon til dette forsøget.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lav tone</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Midterste tone</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Høj tone</button>
        </div>
        <p>Fortsæt at nynne og tryk på den samme knap en gang til. Ligger din stemme over tonen, under den eller præcis på den? Hvis du er usikker, kan du la stemmen glid lidt opad. Bliver afstanden større, prøver du nedad.</p>

        <div class="article-highlight-box">
          <h3>Er den anden tone højere eller lavere?</h3>
          <p>Lyt til begge toneparrene og afgør om det går op eller ned i hvert par. Kun lyt i første omgang. Spil så hvert par igen og nyn kun den anden tone.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvor ender de to toneparrene?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det opad, og i par <strong>B</strong> går det nedad. Begge ender på samme tone. Fortsæt at nynne den anden tone i A mens du spiller af B. Den første tone i B ligger over din stemme. Har du holdt tonehøjden, rammer den anden tone din stemme præcis.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Sammenlign med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Hvorfor får du til at høre tonen før du klarer at synge den?</h3>
        <p>For at si »højere« behøver du kun at <strong>sammenligne</strong> to toner. For at synge en tone du har hørt, må du også kunne <strong>forestille dig</strong> tonehøjden når det er stille. Så må stemmen <strong>sette ind</strong> i præcis den højden fra første »mmm«. Du kan høre med en gang at du startet for lavt, og alligevel behøve lidt tid til at finde tonen.</p>
        <p>Prøv igen. Denne gang nynner du med mens tonen stadig klinger. Tag en kort pause og sæt ind igen når det er stille. Når det går let, kan du vente et ekstra åndedrag før du begynder.</p>

        <h3>Lidt for højt eller en hel oktav op?</h3>
        <p>Begge eksempler begynder med den lave tone fra i sted. Hvor langt op må du med stemmen i hvert eksempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Lille afstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det første eksempelet ligger den anden tone mindre end en halvtone højere. Det holder med en lille justering. I det andet hører du tonen <strong>D</strong> to gange. Den høje D-en svinger dobbelt så fort. Tonerne klinger så godt sammen at du kan synge med en hel oktav højere uden at mærke det med en gang.</p>
        <p>Er den lave D-en for lav for dig, kan du bruge den høje D-en som måltone. Nu kan du lytte efter om du må lidt op eller ned, i et beliggenhed som er behagelig for stemmen.</p>

        <h3>Når du kommer ind i omkvædet</h3>
        <p>Spil starten af et omkvæd du kender godt, og sæt på pause lige efter første tone. Spol nogle sekunder tilbage. Nyn tonen svagt før sangstemmen kommer ind. Hvor havner du hvis du prøver igen og synger det første ordet med en gang?</p>
        <p>Vil du ha tilbagemelding via mikrofonen, kan du prøve »<strong>Syng trin</strong>«.</p>
      </div>`}];
const PHYSICS_WAVE_EXPLANATIONS_DA = {"2,1":"<strong>Oktav (2 : 1):</strong> To lange grønne grundtonebølger rommer præcis <strong>4 halv-længde orange bølger</strong>. I spor 3 gentager den sammensatte form sig identisk ved hvert stiplede mærke – derfor smelter oktaver næsten sammen til én tone.","3,2":"<strong>Ren kvint (3 : 2):</strong> Mens grundtonen fuldfører 2 lange grønne bølger, tegner den øverste tone præcis <strong>3 orange bølger</strong>. De låser sig rent sammen igen hver anden cyklus – stabilt, åbent og fuldt af kraft.","4,3":"<strong>Ren kvart (4 : 3):</strong> 3 grønne cyklusser falder pænt sammen med 4 orange cyklusser, før hele mønsteret starter i takt igen.","5,4":"<strong>Stor terts (5 : 4):</strong> 4 grønne cyklusser møder 5 orange cyklusser. Spor 3 tegner en blød, rullende bølge – den varme klang bag durakkorder.","6,5":"<strong>Lille terts (6 : 5):</strong> 5 grønne cyklusser mod 6 orange cyklusser – lidt tættere overlapping end stor terts, som giver molharmoni sin inderlige farve.","5,3":"<strong>Stor sekst (5 : 3):</strong> Forholdet 1,67 : 1 – omvendingen af lille terts. Vid, syngende og pænt forankret.","45,32":"<strong>Tritonus (45 : 32):</strong> De orange bølgetoppene nægter at falle sammen med det grønne rutenettet – se hvordan spor 3 bliver takkede og urolig af spænding!","16,15":"<strong>Lille sekund (16 : 15):</strong> Begge bølger bevæger sig i næsten samme hastighed og driver langsomt ind og ud af takt – noget som skaber de pulserende tyk-og-tynd-svellingerne i spor 3 (svævning)."};
const PHYSICS_OVERTONES_DA = [{"num":1,"note":"C2","ratio":"1× · Grundtone","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Oktav","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Ren kvint","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2. oktav","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Stor terts","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Ren kvint","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7× · Naturseptim","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3. oktav","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Stor sekund","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Stor terts","freq":654.1,"special":false},{"num":11,"note":"~F5/Fis*","ratio":"11× · Alpehorn-fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Ren kvint","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_DA = {"cadence":{"tagClass":"tag-sage","tag":"Sådan fungerer det • Kadencer","title":"Sådan fungerer kadencetræningen","lead":"I stedet for at gætte isolerede akkorder hører du en hel firetakters progression i sammenhæng – i både <strong>dur</strong> og <strong>mol</strong> – og kender igen den manglende harmoniske funktionen ved spørgsmålstegnet. Du øver også slutningstyper, modulationer, jazzprogressioner og diktat.","sections":"\n      <h3>Finde den manglende akkord (dur og mol)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • Sidste akkord mangler</h5>\n          <p>Takt 1–3 er synlige og etablerer durtonearten. Du hører alle fire takterne og bestemmer den manglende akkord for <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • Tilfældig takt (1–4)</h5>\n          <p>Spørgsmålstegnet flytter sig tilfældig til takt 1, 2, 3 eller 4. Selv når takt 1 er skjult, bliver det altid stående en synlig tonika (<strong>I</strong>) som støtte.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Mol • Sidste akkord mangler</h5>\n          <p>De samme lytteopgaver i ægte moltonearter (f.eks. <code>i–iv–V</code>): Hør tre takter med kontekst og vælg den manglende molfunktionen i <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Mol • Tilfældig takt (1–4)</h5>\n          <p>Spørgsmålstegnet står et sted i takt 1–4; for tryg orientering bliver det altid minst én synlig moltonika (<strong>i</strong>) stående i nodesystemet.</p>\n        </div>\n      </div>\n\n      <h3>Sværhedsgrader (dur og mol)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Grundlæggende (I–V / i–V):</strong> De fire grundpilarer: i dur <code>I, IV, V, vi</code>, i mol <code>i, iv, V, VI</code>.</li>\n        <li><strong>Niveau 2 – Diatonisk (ii–vi / ii°–VII):</strong> Alle skalaegne trin (i dur inklusive <code>ii</code> og <code>iii</code>; i mol inklusive <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Niveau 3 – Udvidet (V/V / N6):</strong> I tiltilføj <code>V7</code> og bidominanten <code>V/V</code> dukker neapolitaneren <code>N6</code> op i mol.</li>\n        <li><strong>Niveau 4 – Jazz og tritonus (♭II7 / iiø7):</strong> Fuldt omfang helt op til tritonussubstitution <code>♭II7</code> samt mol-<code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Niveau 5 – Omvendinger (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestem akkord <em>og</em> stilling: sekstakkorder (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsekstakkorder (<code>ii⁶₅</code>, <code>V⁶₅</code>) og kvartsekstforudholdet <code>I⁶₄</code> før dominanten – i firstemmig sats med ført bastemme (mol: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Genkende slutningstyper</h3>\n      <p>Her er takt 3 og 4 skjult. Du bestemmer <strong>hvordan frasen slutter</strong>. <strong>Helslutning</strong> (<code>V → I</code>, fremme i mål), <strong>halvslutning</strong> (<code>… → V</code>, åben), <strong>skuffende slutning</strong> (<code>V → vi</code> eller <code>V → VI</code>, overraskende) og <strong>plagal slutning</strong> (<code>IV → I</code> eller <code>iv → i</code>, som et »amen«). Niveau 1 starter med hel- og halvslutning, mens niveau 4 blander alle fire med omvendinger og kvartsekstforudhold. I mol klinger altid durdominanten med ledetone.</p>\n\n      <h3>Genkende modulation</h3>\n      <p>Fire akkorder befæster udgangstonearten. Fire til fører til en ny toneart. Fra c-dur fører dominanten til g-dur, subdominanten til f-dur og parallelen til a-mol. Fra a-mol er målene e-mol, d-mol og c-dur. De to sidste akkorder bekræfter den nye tonika.</p>\n\n      <h3>Flere øvelser</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kadence og akkorder:</strong> Efter tonika hører du slutningen. Bestem først kadencetypen, derefter akkorderne.</li>\n        <li><strong>Jazzprogressioner:</strong> Hør tonika og derefter akkordfølgen. Fyld ind de manglende akkorder, fra <code>ii–V–I</code> til tritonussubstitution.</li>\n        <li><strong>Akkordfølge-diktat:</strong> Noder firstemmige akkordfølger. I starten holder det med symbolerne, senere kommer stilling, bas og overstemme i tillæg.</li>\n      </ul>\n\n      <h3>Trin eller funktioner?</h3>\n      <p>Over niveaulisten (eller i indstillingerne under »Akkordbetegnelse«) veksler du mellem romertalstrin (<code>I – IV – V</code>) og funktionssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i mol <code>t – s – D</code>). Et sænket tal angiver bastonen (<code>T₃</code> = terts i bassen). Dine fremskridt forbliver uændret.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Styring, Kun lyt og prøve</h4>\n        <p>Øverst i opgavefeltet vælger du <strong>Toneart</strong> og <strong>Tempo (BPM)</strong>. Nedenfor giver <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> og <strong>Akkord igen</strong> dig tryg støtte; til venstre slår <strong>Løkke-knappen</strong> på gentagelse, og til højre starter <strong>Lyt kun</strong> automatisk gennemspilling. Efter en fejl kan du med <strong>Dit valg</strong> og <strong>Facit</strong> høre begge akkorderne sammenlignet, og <strong>Hør bastone</strong> spiller kun bassen. I <strong>kategoriprøven</strong> har du ét forsøg per spørgsmål.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Vejledning • Intervaller","title":"Sådan fungerer intervaltræningen","lead":"Her skærper du øret for enkelte toneafstande mellem to toner – opad, nedad, samtidig og over en holdt strygerklang. Ved melodiske intervaller og strygerfladen skifter udgangstonen i hver opgave indenfor et godt hørbart mellemregister. (For hele akkorder og omvendinger findes den egne modulen <strong>Akkorder</strong>!)","sections":"\n      <h3>Høre intervaller</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodiske intervaller (opad)</h5>\n          <p>To toner klinger efter hinanden opad: Takt 1 viser den tilfældige udgangstone (beliggenhed <code>F3–E4</code>), takt 2 spørg efter springet op til den højere måltone.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodiske intervaller (nedad)</h5>\n          <p>To toner klinger efter hinanden nedad: Takt 1 starter på en tilfældig højere udgangstone (beliggenhed <code>Fis4–F5</code>), takt 2 spørg efter afstanden nedad – en klassisk lytteudfordring!</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmoniske intervaller</h5>\n          <p>Begge toner klinger samtidig som en toklang. Du lytter efter sammensmeltning eller friktion – efter rigtigt svar vises begge toner øverst (f.eks. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervaller over grundtonetæppe (strygere ➔ piano)</h5>\n          <p>En varm <strong>strygerklang</strong> lægger ud grundtonen som et klangtæppe. Efter en kort forsinkelse spiller <strong>pianoet</strong> den søgte tone over – med de to skyder <strong>Grundtonetæppe</strong> (standard 50 %) og <strong>Interval</strong> justerer du lydstyrkeforholdet når som helst.</p>\n        </div>\n      </div>\n\n      <h3>Flere øvelser</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonation:</strong> Over en holdt tone klinger en anden. Er den for lav, ren eller for høj?</li>\n        <li><strong>Læs intervaller:</strong> To noder står i nodesystemet. Vælg det rigtige interval.</li>\n        <li><strong>Syng intervaller:</strong> Udgangstonen klinger, og du synger det viste interval. Lauscher lytter via mikrofonen.</li>\n        <li><strong>Spille intervaller:</strong> Spil det viste interval på dit keyboard eller på skærmklaviaturet.</li>\n      </ul>\n\n      <h3>Niveauopbygning: dur, mol, omfang, kromatisk og eget valg</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Begynder (Niveau 1 i dur / mol 1):</strong> Fire tydelige treklangsankre (opad, nedad, samtidig eller over flade): prim (<code>P1</code>), stor terts (<code>M3</code> i dur) eller lille terts (<code>m3</code> i mol), ren kvint (<code>P5</code>) og oktav (<code>P8</code>).</li>\n        <li><strong>Nedre halvdel 1–4 (Niveau 2 i dur / mol 2):</strong> Det nedre tetrakord med 4 intervaller: prim (<code>P1</code>), stor sekund (<code>M2</code>), stor eller lille terts (<code>M3</code> / <code>m3</code>) og ren kvart (<code>P4</code>).</li>\n        <li><strong>Øvre halvdel 5–8 (Niveau 3 i dur / mol 3):</strong> Det øvre tetrakord med 4 intervaller: ren kvint (<code>P5</code>), stor eller lille sekst (<code>M6</code> / <code>m6</code>), stor eller lille septim (<code>M7</code> / <code>m7</code>) og oktav (<code>P8</code>).</li>\n        <li><strong>Hel skala (Niveau 4 durskala / mol 4 molskala):</strong> Alle de 8 diatoniske intervaller fra udgangstonen til oktaven i dur eller naturlig mol.</li>\n        <li><strong>Efter omfang:</strong> Fast udvalg uden prim, som i mange prøver: først op til kvinten, så op til oktaven, til slut med tritonus.</li>\n        <li><strong>Niveau 5 – Kromatisk:</strong> Alle 15 intervallene fra prim op til stor none (<code>M9</code>) inklusive samtlige små/store intervaller og tritonus (<code>TT</code>).</li>\n        <li><strong>Fri toneart og kirketonearter (Egen intervaltræning):</strong> Vælg en fast <strong>grundtone</strong> (<code>C</code> til <code>H</code>) eller <strong>Tilfældig</strong>, en <strong>skala eller kirketoneart</strong> (<em>dur/jonisk</em>, <em>naturlig/harmonisk/melodisk mol</em>, <em>dorisk</em>, <em>frygisk</em>, <em>lydisk</em>, <em>mixolydisk</em>, <em>lokrisk</em>, <em>kromatisk</em>), <strong>omfang</strong> (<em>Begynder</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) eller sæt sammen 2 til 8 intervaller selv – fra prim op til stor desim (<code>M10</code>). Grundtone, skala og omfang kan også byttes direkte i øvelsen via mærket øverst til højre.</li>\n      </ul>\n\n      <h3>Sådan fungerer intervalforkortelserne</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bogstav = klangkarakter (kvalitet), tal = tonetrin (<code>1</code>–<code>9</code>):</strong> Tallet tæller stamtonerne fra start- til måltone (f.eks. <code>1</code> = prim, <code>2</code> = sekund, <code>3</code> = terts, … til <code>9</code> = none). Bogstaven angiver den nøjagtige størrelse i halvtoner.</li>\n        <li><strong><code>P</code> = Ren (eng. Perfect):</strong> Gælder prim (<code>P1</code>), kvart (<code>P4</code>), kvint (<code>P5</code>) og oktav (<code>P8</code>). Disse afstander findes ikke som »stor« eller »lille« – de smelter akustisk sammen med åben og stabil klarhed.</li>\n        <li><strong><code>M</code> og <code>m</code> (International) eller <code>G</code> og <code>k</code> (Tysk):</strong> Bruges ved sekund (<code>2</code>), terts (<code>3</code>), sekst (<code>6</code>), septim (<code>7</code>) og none (<code>9</code>):<br>\n          – <strong>Stor bogstav <code>M</code></strong> (<em>Major</em>, tysk <strong><code>G</code></strong> = <em>Groß</em>) markerer den større, lysere varianten (f.eks. <code>M3</code> / <code>G3</code> = stor terts, 4 halvtoner).<br>\n          – <strong>Lille bogstav <code>m</code></strong> (<em>minor</em>, tysk <strong><code>k</code></strong> = <em>klein</em>) ligger præcis <strong>1 halvtone trangere</strong> og klinger blødere eller mere spændt (f.eks. <code>m3</code> / <code>k3</code> = lille terts, 3 halvtoner). Vær specielt opmærksom på lille <code>m</code> mod stor <code>M</code> i international skrivemåde!</li>\n        <li><strong><code>TT</code> = Tritonus:</strong> Det karakteristiske 6-halvtonespringet præcis mellem kvart (<code>P4</code>) og kvint (<code>P5</code>).</li>\n      </ul>\n      <p><em>Bytte skrivemåde:</em> I <strong>App-indstillinger → Musikalsk skrivemåde → Intervalnavn</strong> kan du når som helst vælge mellem <strong>International (P / M / m)</strong> og <strong>Tysk (P / G / k)</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Synge med, sammenligne og prøve</h4>\n        <p>Knappen <strong>Syng med</strong> øverst (med valgfri nynnepause) hjælper din stemme at kende afstanden. Nedenfor spiller <strong>Udgangstone</strong> altid starttonen igen; efter en fejl spiller <strong>Dit valg</strong> og <strong>Facit</strong> begge intervaller fra præcis den samme udgangstone og i samme retning. Med <strong>Løkke</strong> gentager du opgaven i det uendelige (<strong>Auto-næste</strong> i indstillingerne går lige til næste ved træf), med <strong>Lyt kun</strong> går gennemgangen passivt med facit – og <strong>kategoriprøven</strong> findes for dur, mol, begge blandet, kromatisk, efter omfang og for din egen toneart.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Vejledning • Akkorder","title":"Sådan fungerer akkordtræningen","lead":"Tren akkordfarver både brudt som arpeggio (opad og nedad) og som fuld samklang – og lær målrettet at høre hvilken akkordtone som ligger nederst i bassen.","sections":"\n      <h3>Øvelserne</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkord-arpeggio (opad ↗)</h5>\n          <p>Akkordtonerne klinger efter hinanden nedenfra og op. Sådan hører du tertser, kvinter og septimer krystalklart – efter rigtigt svar samler appen akkorden til en kort fuld samklang.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akkord-arpeggio (nedad ↘)</h5>\n          <p>Akkorden ruller nedad fra top til bund. Ideelt for at kende igen akkordstrukturer også mod almindelig læseretning – efter løsningen klinger hele akkorden samtidig.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkorder (samklang)</h5>\n          <p>Tre til fem toner klinger samtidig som én farve. Du lytter efter helhedspræget – efter rigtigt svar folder et arpeggio ud alle enkelttonerne tydelig (f.eks. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordomvendinger</h5>\n          <p>Mærk igen hvilken akkordtone som ligger nederst i bassen: <code>Bas: 1</code> (grundstilling), <code>Bas: 3</code> (1. omvending), <code>Bas: 5</code> (2. omvending) eller <code>Bas: 7</code> (3. omvending). Bastonen holder sig altid i et mellemregister så du afgør ud fra klangfarve i stedet for absolut tonehøjde.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkordtype + stilling</h5>\n          <p>Bestem begge dele samtidig: Tryk på akkordtypen og stillingen i valgfri rækkefølge – svaret vurderes så snart begge er valgt. Umulige kombinationer som treklang + 3. omvending er spærret; efter en fejl forbliver den rigtige delen valgt.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazz-voicings</h5>\n          <p>Hør terts, septim og tilføjede toner i vekslende beliggenheder og bestem akkordtypen.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Spil akkorder</h5>\n          <p>Spil den viste akkord på dit keyboard eller på skærmklaviaturet, senere også med omvendinger og septimakkorder.</p>\n        </div>\n      </div>\n\n      <h3>Sværhedsgrader: Akkordtyper</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Indgang – dur eller mol:</strong> Kun disse to klangfarver, lys eller blød. Ideelt før formindsket og forstørret kommer til.</li>\n        <li><strong>Niveau 1 – Enkle treklange:</strong> De fire grundfarver dur (<code>maj</code>), mol (<code>m</code>), formindsket (<code>dim</code>) og forstørret (<code>aug</code>).</li>\n        <li><strong>Niveau 2 – Septim og sus:</strong> I tillæg kvartforudhold (<code>sus4</code>), dominantseptimakkord (<code>7</code>), stor septimakkord (<code>maj7</code>) og molseptimakkord (<code>m7</code>).</li>\n        <li><strong>Niveau 3 – Udvidede firklange:</strong> Med <code>sus2</code>, halvformindsket (<code>m7♭5</code>), helformindsket (<code>°7</code>) og mol-major-7 (<code>m(maj7)</code>).</li>\n        <li><strong>Niveau 4 – Jazz og tilføjede toner:</strong> Alle 15 akkordtyperne helt op til farverige jazzspændinger som <code>maj9</code>, <code>7♭9</code> og <code>7♯9</code>.</li>\n        <li><strong>Niveau 5 – Eksamensnær firstemmig:</strong> Dur, mol, forstørret, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> samt dur og mol med stor sekst (<code>6</code>, <code>m6</code>, sixte ajoutée) – i grundstilling, firstemmig i tæt beliggenhed mellem g og c³.</li>\n      </ul>\n\n      <h3>Sværhedsgrader: Akkordomvendinger</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Durtreklang (3):</strong> Grundstilling (<code>Bas: 1</code>), sekstakkord / 1. omvending (<code>Bas: 3</code>) og kvartsekstakkord / 2. omvending (<code>Bas: 5</code>).</li>\n        <li><strong>Niveau 2 – Dur og mol (3):</strong> Alle tre stillingerne med både lyse dur- og bløde moltreklanger.</li>\n        <li><strong>Niveau 3 – Septimakkorder (4):</strong> Firstemmige septimakkorder (<code>7</code>, <code>maj7</code>, <code>m7</code>) inklusive 3. omvending med septimen i bassen (<code>Bas: 7</code>).</li>\n        <li><strong>Niveau 4 – Dur, mol og formindsket (3):</strong> Nu også den formindskede treklang. Forstørret er udelad med hensigt: omvendingerne dens klinger som andre forstørrede treklange i grundstilling.</li>\n        <li><strong>Niveau 5 – Firstemmig, tæt beliggenhed:</strong> Bas plus tre overstemmer indenfor én oktav; bastonen dobles.</li>\n        <li><strong>Niveau 6 – Firstemmig, spredt beliggenhed:</strong> Overstemmene er spredt over mere end én oktav – som i korsats.</li>\n      </ul>\n\n      <h3>Sværhedsgrader: Akkordtype + stilling</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Treklange:</strong> Dur, mol og formindsket i grundstilling, 1. eller 2. omvending.</li>\n        <li><strong>Niveau 2 – Treklange firstemmig:</strong> De samme akkorder i tæt og spredt beliggenhed.</li>\n        <li><strong>Niveau 3 – Septimakkorder:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> og <code>ø7</code> inklusive 3. omvending.</li>\n        <li><strong>Niveau 4 – Tre- og firklange:</strong> Alle syv akkordtyperne blandet, i tæt og spredt beliggenhed.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tip til øvningsdin runde</h4>\n        <p>Knappen <strong>Grundtone</strong> spiller når som helst grundtonen til den aktuelle opgave; efter et fejlforsøg hører du med <strong>Dit valg</strong> og <strong>Facit</strong> begge akkorder på samme grundtone, og ved omvendinger isolerer <strong>Hør bastone</strong> i tillæg den dybeste stemme. Brug også <strong>Løkke</strong>, <strong>Lyt kun</strong> og <strong>kategoriprøven</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Vejledning • Melodier","title":"Sådan fungerer meloditræningen","lead":"Her kobler du solfège-dit øre med ægte taktfølelse lige i nodesystemet: Efter en kort kadence og én takt optælling hører du en frase og løser den tone for tone. I tillæg kommer øvelser i at sammenligne fraser, lytte ud enkeltstemmer og synge.","sections":"\n      <h3>Løse melodier efter øret</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadence, optælling og ægte nodesystem:</strong> En referencekadence (<code>I – vi – IV – V</code>) stiller øret ind på tonearten. Efter 1 takt optælling klinger en kort frase, synlig som nodebillede i det 5-linjers nodesystemet.</li>\n        <li><strong>2. Valgbare melodistiler:</strong> På valgskærmen vælger du mellem <strong>Rytmisk melodi</strong> (nodeværdierne står allerede i systemet, fokus på tonehøjde), <strong>Kombidiktat</strong> (løs både tonehøjde på klaviaturet <em>og</em> nodeværdi <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> nedenfor i valgfri rækkefølge) og <strong>Jævn (basis)</strong> (rolige halvnoder til at begynde med).</li>\n        <li><strong>3. Løs trin for trin i nodebilledet:</strong> Så snart en tone er løst, dukker <strong>solfège-stavelsen</strong> (eller trintalet <code>1–7</code>) op lige under noden, og fokus flytter sig videre til næste spørgsmålstegn.</li>\n        <li><strong>4. Gentag og tryk på enkelttoner:</strong> Med <strong>▶ Afspil</strong> hører du hele frasen igen uden at miste fremgang. <strong>Tone igen</strong> (eller at trykke på en allerede løst/aktiv node i systemet) spiller kun denne tone med en kort forhåndspuls.</li>\n      </ul>\n\n      <h3>Niveauer, tonearter og styring</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Do–Fa:</strong> Korte fraser fra det nedre tetrakord (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Niveau 2 – Sol–Do:</strong> Korte fraser fra det øvre område op til oktaven (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Niveau 3 – Hel toneart:</strong> Alle syv solfège-trinnene (<code>Do</code> til <code>Do</code>).</li>\n        <li><strong>Niveau 4 – Harmonisk mol:</strong> Molskalaen med forhøjet ledetone (<code>Ti</code>).</li>\n        <li><strong>Niveau 5 og 6 – Lange fraser:</strong> Flere toner og treklangsspring, først i dur, så i harmonisk mol.</li>\n        <li><strong>Toneart og omfang:</strong> Over niveaulisten vælger du <strong>c-dur / c-mol</strong> eller <strong>Tilfældige tonearter</strong>, og <strong>1 oktav</strong> eller <strong>Flere oktaver</strong>. Fremgangen tælles separat for hver kombination. »Også øvet« nævner ved hvert niveau de andre kombinationer du allerede kan.</li>\n        <li><strong>Hjælpere:</strong> Øverst styrer du <strong>Toneart</strong>, <strong>Puls: På/Af</strong> og <strong>Tempo (BPM)</strong>; nederst ligger <strong>Tonika (Do)</strong>, <strong>Auto-næste</strong> (til venstre), <strong>Lyt kun</strong> og <strong>kategoriprøven</strong>.</li>\n      </ul>\n\n      <h3>Sammenligne og beskrive melodier</h3>\n      <p><strong>Fejllytning:</strong> Sammenlign A med B. På niveau 3 danner to og to slag én takt. På niveau 5 hører du kun én version. Tæl noderne fra venstre og find den fejle tone.</p>\n      <p><strong>Musikalske kendetegn:</strong> Bliver frasen stærkere eller svagere? Læg mærke til mellemrum ved artikulation og afstanden mellem toneanslagene ved tempo. Tertsen over slut-tonen hjælper dig at skille dur og mol.</p>\n\n      <h3>Flerstemmig, jazz og sang</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Høre ud stemmer:</strong> Flere stemmer klinger sammen. Vælg nodebilledet for den angivette stemme.</li>\n        <li><strong>To lyttespørgsmål:</strong> Hør en frase og svar på begge spørgsmåler før du tjekker.</li>\n        <li><strong>Jazzfraser:</strong> Korte jazzmotiver, fra genkending og udfylding til swingdiktat.</li>\n        <li><strong>Synge efter én stemme:</strong> Hør flere stemmer og syng den søgte alene bagefter. Kun tonefølgen tæller.</li>\n        <li><strong>Syng melodier:</strong> Lauscher spiller en kort melodi, og du synger den efter. Via mikrofonen får du tilbagemelding på hver tone.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Vejledning • Solfège","title":"Sådan fungerer solfège-træningen","lead":"Solfège træner det relative gehøret i dur og mol: Du lærer at genkende hvert skalatrin (Do–Ti eller Do–Re–Me–Fa–Sol–Le–Te eller trintal) på sin typiske spænding og opløsningstrang indenfor en toneart.","sections":"\n      <h3>Forløbet i hver enkelt opgave</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kontekstkadence:</strong> Til at begynde med klinger en referencekadence i valgt tempo – i dur <code>I – vi – IV – V</code>, i mol <code>i – VI – iv – V</code> – så dit øre stiller sig trygt ind på tonearten.</li>\n        <li><strong>2. Søgt enkelttone:</strong> Efter en tydelig pause hører du præcis ét trin fra det aktive toneområdet.</li>\n        <li><strong>3. Svar på klaviaturet:</strong> Kun de aktive toner i den aktuelle øvelse har markering (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mol: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller valgfrit <em>trintal</em>), rammet ind af én kanttangent på hver side; inaktive tangenter er nedtonet.</li>\n        <li><strong>4. Tilbagemelding og opløsning:</strong> En fejl tangent markeres stille som fejl, så toneforestillingen din holder sig stabil. Ved den rigtige tangent lyser den op og spiller automatisk opløsningen tilbage til tonika (<code>Do–Fa</code> nedad, <code>Sol–Ti/Te</code> opad).</li>\n      </ul>\n\n      <h3>Syng trin</h3>\n      <p>Her synger du selv: Efter kadencen vises et skalatrin, og du rammer det med stemmen. Lauscher lytter via mikrofonen.</p>\n\n      <h3>Dur, mol og egen toneart (niveauopbygning)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 og 2 – Skalahalvdeler (4 toner hver):</strong> Blød start med kun 4 aktive tangenter: først den nedre halvdelen <code>Do–Fa</code>, så den øvre halvdelen <code>Sol–Do</code> i fast grundtoneart (<code>c-dur</code> eller <code>c-mol</code>).</li>\n        <li><strong>Niveau 3 og 4 – Hel skala (1 oktav):</strong> Alle 7 trinnene i <code>c-dur</code> / <code>c-mol</code> (niveau 3) eller i en tilfældig valgt anden toneart for hele øvepasset (niveau 4).</li>\n        <li><strong>Niveau 5 og 6 – Flere oktaver:</strong> Måltonen hopper også til dybere eller højere oktaver – fast i <code>c-dur</code> / <code>c-mol</code> (niveau 5) eller i en fast tilfældig toneart (niveau 6).</li>\n        <li><strong>Niveau 7 og 8 – Toneartsskifte:</strong> Efter hvert rigtigt svar skifter tonearten igen – først indenfor én oktav (niveau 7), så over flere oktaver (niveau 8).</li>\n        <li><strong>Komplet i dur og mol:</strong> Alle niveauer står spejlvendt klare for både dur og naturlig mol.</li>\n        <li><strong>Egen toneart (dur og mol):</strong> Vælg tonekøn (dur/mol), valgfri toneart (alle 12 eller tilfældig), toneområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Hel toneart</code>) og oktavleje frit – før start eller når som helst direkte via det klikbare mærket øverst til højre i øvelsen.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hjælpemidler, synge med, skrivemåde og prøve</h4>\n        <p>Øverst inviterer <strong>Syng med</strong> (valgfrit med nynnepause) til at synge efter tilbage til Do; lige ved siden af justerer du <strong>Tempo (BPM)</strong>. Over klaviaturet ligger <strong>toneartsknappen</strong> (spiller dur- eller mol-tonikaakkorden), <strong>Tonika (Do)</strong> og <strong>Tone igen</strong> klare. Nedenfor gentager <strong>Løkke-knappen</strong> måltonen hvert 3. sekund, og <strong>Lyt kun</strong> løser automatisk med opløsning. Mellem <strong>stavelser</strong> og <strong>trintal</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) samt <strong>Auto-næste</strong> veksler du i <strong>App-indstillinger</strong> – og <strong>kategoriprøven</strong> tester dur, mol, halvdeler, dur og mol vekselvis samt din egen toneart.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Vejledning • Rytme","title":"Sådan fungerer rytmetræningen","lead":"Tren puls og taktfølelse, rytmediktat, klap efter gehør og fra noder samt groove-timing – overskuelig noteret på et énlinjet nodesystem og styrbart med tempo (BPM).","sections":"\n      <h3>Øvelserne i oversigt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkende taktart og metrum:</strong> Hør to takter percussion (med betonet <code>1</code>) og skeln mellem <code>4/4</code> og <code>3/4</code> (niveau 1), <code>2/4</code> og <code>6/8</code> (niveau 2) samt odde taktarter <code>5/4</code> og <code>7/8</code> (niveau 3). Nedenfor giver <strong>Fjerdedelspuls</strong> altid grundmetrumet.</li>\n        <li><strong>Rytmediktat:</strong> Efter 1 takt optælling klinger en rytme på clave. Op til niveau 4 løser du et mønster slag for slag, fra fjerdedele, ottendedele og pauser via offbeats og trioler til sekstendedele og synkoper. Fra niveau 5 hører du flere takter og vælger den rigtige nodebillede for hver af dem. Her hjælper <strong>Metronom (1–4)</strong>, <strong>Slag igen</strong> eller <strong>Takt igen</strong> og <strong>Auto-næste</strong> dig.</li>\n        <li><strong>Puls og ekko:</strong> Klap med i pulsen til alle felterne er fulde. Senere bestemmer du også taktarten eller klapper to takter efter.</li>\n        <li><strong>Klap efter gehør:</strong> Du hører optælling og mønster og klapper rytmen efter på <strong>Tryk-Pad</strong> (eller <code>mellemrumstasten</code>). <strong>Klik: På/Af</strong> og <strong>Afspil</strong> hjælper dig; på niveau 4 (<em>Blindflyvning</em>) stilner klikket under din runde.</li>\n        <li><strong>Klap fra noder:</strong> Her falder afspilningen bort. Du læser rytmen direkte fra nodesystemet og klapper den til metronomen efter 1 takt optælling (niveau 4: <em>Uden metronom</em>).</li>\n        <li><strong>Tidslinje:</strong> Efter klapen ser du for hvert slag om det var <code>præcis</code>, <code>nær</code>, <code>bommet</code> eller <code>for meget</code>.</li>\n        <li><strong>Groove, accenter og mikrotiming:</strong> Niveau 1 skiller mellem <em>groovestiler</em> (march, backbeat, synkope, swing, 3 mod 2), niveau 2 finder koklokke-<em>offbeat-accenten</em> (<code>1</code>–<code>4+</code>), niveau 3 træner <em>mikrotiming (±55 ms)</em> og niveau 4 <em>professionel-timing (±28 ms)</em> (for tidlig, præcis »in the pocket« eller laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tip til øvning og kategoriprøve</h4>\n        <p>Start med <strong>Tryk-Pad</strong> med <strong>Klik</strong> slået på rundt 80–95 BPM og slå på <strong>Auto-næste</strong> nederst til venstre ved behov. Når den indre puls din sidder, test dig i <strong>Blindflyvning</strong>, i <strong>Klap fra noder uden metronom</strong>, i <strong>Lyt kun</strong> eller i <strong>kategoriprøven</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Vejledning • Produktion og mixning","title":"Sådan fungerer produktions- og mixetræningen","lead":"Tren studioøret fra grunden af og helt ind i bandmixet: rene sinustoner og rosa støj-EQ samt stereobillede, EQ-boost/cut, lydstyrkebalance, klangdybde og kompression på ægte flerspors-grooves.","sections":"\n      <h3>Øvelserne</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkende frekvenser (sinustone):</strong> Hør en niveautilpasset sinustone mellem subbas (<code>63 Hz</code>) og luftig diskant (<code>12 khz</code>) over <strong>5 bånd</strong>, <strong>8 oktavbånd</strong> eller <strong>12 bånd</strong> og placer den rigtige. Med <strong>»Ref: 1 khz«</strong> kalibrerer du øret igen når som helst.</li>\n        <li><strong>EQ-boost i rosa støj:</strong> I <strong>fri træning</strong> starter den rosa støjen straks kontinuerlig med den aktiverede mål-EQ-en (Niveau 1: Bred EQ <code>+10 db / Q 1,6</code>, Niveau 2: Oktav-EQ <code>+8,5 db / Q 2,6</code>, Niveau 3: Kirurgisk <code>+7 db / Q 4,2</code>). Via det øverste kort <strong>Neutral</strong> eller knappen <strong>»Hør neutral«</strong> skifter du når som helst blødt til ubehandlet støj. I kirketonearten <strong>Lyt kun</strong> spiller appen først kort <em>neutral støj</em>, derefter længere <em>EQ-boosten</em> og viser automatisk båndet efter en kort tænkepause.</li>\n        <li><strong>Stereobillede &amp; panorama:</strong> Hør korte flerspors bandarrangementer (f.eks. <em>Soul-Funk, Akustisk Pop, Jazz-Bossa, Chamber-Pop</em>) og find hvor målinstrumentet står fra venstre til højre: <strong>Niveau 1</strong> spørg om <strong>5 soner</strong> (<code>L 100 %</code> til <code>R 100 %</code>), <strong>Niveau 2</strong> finjusterer til <strong>7 nuancer</strong>, <strong>Niveau 3</strong> bruger en <strong>trinløs skyder</strong> (<code>±15 %</code> tolerance) og <strong>Niveau 4</strong> lader dig placere <strong>3 instrumenter samtidig</strong> på scenen. <strong>Kontinuerlig løkke (loop)</strong> er aktiv automatisk; med <strong>»L / R-test«</strong> tjekker du hovedtelefonsiderne, og efter løsningen viser <strong>halvcirkelscenen</strong> samt <strong>»Fuld mix« / »Solo«</strong> hele mixet.</li>\n        <li><strong>EQ i bandmix (Boost &amp; Cut):</strong> Hør parametriske EQ-indgreb lige på hele bandmixet eller på et enkeltspor – fra <strong>5 hovedbånd (+Boost)</strong> via <strong>Boost &amp; Cut</strong> og <strong>7 bånd</strong> til <strong>Enkeltspor i mix</strong> (med direkte A/B-skifter mod <strong>Neutral</strong> og solo-sammenligning efter løsningen).</li>\n        <li><strong>Lydstyrkebalance:</strong> Vurder niveauafvigelse for et instrument i <strong>5 eller 7 db-soner</strong>, eller træk på <strong>niveau 3 og 4</strong> ét eller to instrumenter med <strong>live-fadere</strong> præcis ind i den afbalancerede referencemixen (<code>±1,5 db</code> tolerance).</li>\n        <li><strong>Klangdybde &amp; rum:</strong> Hør den tredje dimension i mixet – hvor nær eller dybt et instrument står i rummet (<strong>3 eller 4 dybdelag</strong>), skeln mellem <strong>rumstørrelser</strong> (<em>Tør · Lidt rum · Plate · Stor sal</em>) og placer på <strong>niveau 4</strong> <strong>3 instrumenter</strong> fra foran til bag i rummet.</li>\n        <li><strong>Kompression &amp; dynamik:</strong> Tren dynamiklytning uden lydstyrketrick (med automatisk niveauudjævnning): mærk igen den komprimerede mix i <strong>A/B-sammenligning</strong>, skeln mellem <strong>kompretionsstyrke</strong>, <strong>attack-tid</strong> (<em>Hurtig / blød</em> vs. <em>Langsom / snert</em>) og <strong>dynamikarakter</strong> (<em>Punchy · Blød · Pumpende</em>) – efter løsningen med overføringskurve og live gain-reduction-måler.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hovedtelefoner, høreværn &amp; prøve</h4>\n        <p>Til <strong>Stereobillede &amp; panorama</strong> anbefales lukkede eller åbn <strong>hovedtelefoner</strong> (eller præcis opstillede studiomonitorer); bandmixøvelserne er i tillæg kalibreret så forskelerne høres tydelig også på farten med mobilenheder. En indebygd -14 dbfs beskyttelseslimiter, niveauudjævnning rundt 2–4 khz og bløde overganger hindrer trettende topper. Efter fejl svar hjælper <strong>Hvorfor? (med løsning)</strong>, direkte <strong>Neutral</strong>-sammenligning samt i stereobilledet et skånsomt <strong>fokusløft</strong> på målinstrumentet. Når du føler dig tryg, kan du teste dig i <strong>Kategoriprøven</strong> – helt op til studiomixprøverne på <strong>Niveau 5 (EQ &amp; balance)</strong> og <strong>Niveau 6 (Rum &amp; dynamik)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Vejledning • Skalaer og kirketonearter","title":"Sådan fungerer træningen for skalaer og kirketonearter","lead":"I stedet for tørre intervaltabeller hører du hver kirketoneart i sin ægte klangfarve – over samme grundtone eller transponeret, valgfrit med indkoblingsbar grundtone-strygerklang.","sections":"\n      <h3>Øvelserne i oversigt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Genkend kirketoneart / skala:</strong> Efter den neutrale <strong>ankerkvinten</strong> (grundtone + kvint uden terts) klinger den 8-toners skalaen opad: Niveau 1 prøver de 4 grundmodier (<code>Jonisk, Æolisk, Dorisk, Mixolydisk</code>), niveau 2 alle de 7 kirketonearter i <code>C</code> og niveau 3 alle 7 med vekslende grundtone.</li>\n        <li><strong>Karaktertone og klangfarve:</strong> Efter ankerkvinten fokuserer en kort vending på karaktertonen (<code>♯4</code> lydisk, <code>♭7</code> mixolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledetonen <code>♯7</code> i <strong>harmonisk mol</strong>) – delt ind i niveau 1 (dur-kirketonearter), niveau 2 (mol-kirketonearter) og niveau 3 (alle 7 + harmonisk mol på frie grundtoner).</li>\n        <li><strong>Modale kadencer og akkordpendler:</strong> Totakters pendelakkorder (f.eks. <code>i – IV</code> dorisk, <code>I – ♭VII</code> mixolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk) først over 4 standard akkordpendler i <code>C</code> (niveau 1) og derefter som alle 6 modale akkordpendler transponeret (niveau 2). En akkordpendel er to akkorder som veksler om og om igen, så farven til modus bliver hørbar.</li>\n        <li><strong>Spil skalaer og kirketonearter:</strong> Spil den viste skala trin for trin opad, på dit keyboard eller på skærmklaviaturet. Efter dur og mol kommer kirketonearterne, derefter harmonisk og melodisk mol og pentatonik.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Grundtonetæppe, ankerkvint og sammenligning</h4>\n        <p>Sammenlign kirketonearter i starten parallelt fra <strong>samme grundtone</strong> (f.eks. <strong>C-jonisk</strong> mod <strong>C-mixolydisk</strong>). Med knappen <strong>»Grundtonetæppe: På/Af«</strong> lægger du en gennemgående strygerklang under hver opgave; et tryk på <strong>»Ankerkvint«</strong> (eller det venstre kort) henter frem den neutrale kvintrammen, og efter en fejl hører du med <strong>Dit valg</strong> og <strong>Facit</strong> begge kirketonearter over den samme grundtone. Også <strong>Løkke</strong>, <strong>Lyt kun</strong> og <strong>kategoriprøven</strong> står klare.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Vejledning • Sang","title":"Sådan fungerer sang- og stemmetræningen","lead":"Ideelt til korøvelse, sangundervisning eller før du øver: Vælg først ét af 5 stemmeomfang (SATB) og start ét af 7 strukturerede programmer – fra intensive pusteøvelser og trinløse sirener til skalaer, arpeggioer og korklang.","sections":"\n      <h3>De 7 programmene &amp; 4 fasene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 valgfrie programmer:</strong> Afhængig af tid og mål kan du starte <strong>Arpeggio &amp; registertræning</strong>, <strong>Skalaer (dur &amp; mol)</strong>, <strong>Pust &amp; støtte</strong> (4–7–8 afspænding, Farinelli-åndedrætstrappe 4–10 s, lang s-udånding op til 20 s &amp; staccato støttestrøm), <strong>Sirener &amp; registerflyt</strong> (trinløs glidning med live-kurve), <strong>Kompakt opvarmning (ca. 3 min)</strong>, <strong>5-minutters komplet opvarmning</strong> eller <strong>Koråndedræt &amp; intonation</strong>.</li>\n        <li><strong>Fase 1 – Pust &amp; krop:</strong> En rolig pustekule på <code>ffff / ssss</code> og bløde rytmiske artikulationsimpulser (<code>P – T – K</code>) vækker pustestøtten uden pres i halsen.</li>\n        <li><strong>Fase 2 – Resonans &amp; sirener:</strong> Blød nynnen / læbevibration (<code>Mmm / Brrr</code>), og nedadgående kvintsuk (<code>5–4–3–2–1</code>) binder bryst- og hovedklang skånsomt sammen.</li>\n        <li><strong>Fase 3 &amp; 4 – Skalaer, arpeggioer &amp; korklang:</strong> Hele oktavskalaer i <strong>dur samt naturlig, harmonisk &amp; melodisk mol</strong> og treklangs-/oktavarpeggioer modulerer i halvtonetrin tilpasset <strong>Kor-midt, Sopran, Alt, Tenor eller Bas</strong>, efterfulgt af vokalvandring (<code>O → At → A → E → I</code>) og en lagvis SATB-slutakkord.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Live-styring &amp; klaviatur</h4>\n        <p>Via knapperne øverst skifter du når som helst mellem <strong>Toneomfang (SATB)</strong>, <strong>Lyd</strong> (Piano, Piano + stemme eller Stemme) og <strong>Tempo</strong>; via <strong>faseknapperne</strong> hopper du direkte til enkelte afsnit. Nederst kan du tilpasse hver øvelse direkte med <strong>»−1 / +1 halvtone«</strong> og <strong>»En gang til«</strong> – eller du kan spille enkelte referencetoner direkte på <strong>live-klaviaturet</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Vejledning • Notation & nodelæsning","title":"Sådan fungerer nodelæsning-træningen","lead":"Læs noder, intervaller og akkorder i forskellige nøgler, byg dem selv og skriv ned det du hører efter gehør.","sections":"\n      <h3>Læse noder</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enkeltoner:</strong> I <strong>G-</strong>, <strong>F-</strong>, <strong>alt-</strong>, <strong>tenornøgle</strong> og i <strong>Alle nøgler blandet</strong> (skifter hver 3. node med et lille nøglesignal) samt i det tolinjede <strong>dobbeltnodesystemet</strong> (G- &amp; F-nøgle sammen) lyser den aktuelle målnode til venstre. Du trykker den ind på klaviaturet nedenfor – ved træf flytter rækken sig smidig videre.</li>\n        <li><strong>Læse akkorder:</strong> Stablede treklange &amp; septimakkorder vises direkte i nodesystemet. I stedet for enkelttangenter vælger du nedenfor blandt <strong>akkordsymbolbrikker</strong> (f.eks. <code>E, Em, E7, Esus4</code>): niveau 1 i G-nøgle, niveau 2 i F-nøgle, niveau 3 med omvendinger i begge nøgler og niveau 4 med alle typer &amp; septimakkorder.</li>\n        <li><strong>Læs intervaller:</strong> Melodisk står noderne ved siden af hinanden, harmonisk oven på hinanden. Tæl med begge noder. Fra niveau 3 tæller også kvaliteten. Med tilfældig toneart skifter tonearten efter otte nodepar.</li>\n        <li><strong>Bladspil med fortegn:</strong> Læs hele fraser med faste fortegn i starten af systemet.</li>\n        <li><strong>Syng fra bladet:</strong> Du hører starttonen og synger noderne i dit eget tempo. Mikrofonen tjekker tonehøjderne.</li>\n        <li><strong>Fejl &amp; Spring over:</strong> Fejl tangenter eller brikker markeres som fejl og stopper rækken, så du rolig kan tjekke placering, nøgle eller omvending. Med <strong>Spring over</strong> ser du løsningen og går videre.</li>\n      </ul>\n\n      <h3>Bygge selv</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Byg intervaller:</strong> Tryk ind den anden node i systemet, vælg dens fortegn og tjek den.</li>\n        <li><strong>Byg akkorder:</strong> Sæt ind de manglende toner i tæt beliggenhed over bassen. For at skifte vælger du en tone nedenfor.</li>\n      </ul>\n\n      <h3>Diktat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodihuller:</strong> Hør hele melodien, vælg en hul og tryk tonehøjden ind i systemet. Rytmen er git.</li>\n        <li><strong>Notere rytme:</strong> Skriv hver takt frit på rytmelinjen, med nodeværdier, pauser, punkteringer, buebindinger og trioler.</li>\n        <li><strong>Melodidiktat (frit):</strong> Vælg nodeværdi og tryk tonehøjden ind i nodesystemet. Her skriver du både rytme og toner selv.</li>\n        <li><strong>Tostemmigt diktat:</strong> To stemmer klinger sammen. I starten noterer du én af dem, senere begge.</li>\n      </ul>\n\n      <h3>Musiklære og tabulatur</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bestemme toneart:</strong> Læs tonearten ud fra fortegnene. Samme fortegn kan stå for dur eller mol.</li>\n        <li><strong>Genkende skala:</strong> Halvtonetrinene afslører typen.</li>\n        <li><strong>Læse taktart:</strong> Hver klamme markerer ét slag. Sådan genkender du for eksempel to halvnodeslag i 2/2-takt (alla breve) og fire fjerdedelsslag i 4/4-takt.</li>\n        <li><strong>Symboler &amp; spilleanvisninger:</strong> Dynamik, tempo, artikulation, forsiringer og forløbstegn som <strong>Segno</strong> og <strong>Coda</strong>. Som opslagsværk finder du <strong>Foredragstegn og symboler</strong> med lydeksempler i videnshubben.</li>\n        <li><strong>Tabulatur:</strong> Læs tal og akkorder for guitar og bas, placer greb og skriv ned fraser efter gehør. Dette har egne vejledninger.</li>\n      </ul>\n\n      <h3>Sværhedsgrader &amp; faste fortegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enkeltoner:</strong> Niveau 1 (5 linjer &amp; 4 mellemrum), niveau 2 (<code>±2 hjælpelinjer</code>), niveau 3 (<code>±3 hjælpelinjer</code>) og niveau 4 med tilfældige fortegn (<code>♯</code>/<code>♭</code> ) eller <strong>opløsningstegn (<code>♮</code>)</strong> ved aktiv toneart – i dansk (<code>H / B / Fis</code>) eller international skrivemåde (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Faste fortegn (1–6 ♯/♭):</strong> Vælg enkelte tonearter eller roterende udvalg (Let, Middel, Alle 12) øverst på udvalgssiden eller direkte via knappen <strong>Toneart</strong> i opgavehovedet. Fortegnene står i starten af systemet, præcis som i et ægte nodehefte.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Lydstyring, Kun lyt &amp; prøve</h4>\n        <p>Over indtastningen slår <strong>Nodelyd: På/Af</strong> lyden helt af når du vil øve på stille bladlæsning. Nedenfor spiller <strong>▶ Hør tone</strong> eller <strong>▶ Hør akkord</strong> af måltonen til venstre som valgfri lyttehjælp – i <strong>kategoriprøven</strong> ændres knappen til <strong>▶ Ankertone</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>) for ikke at afsløre løsningen. Til højre starter <strong>Lyt kun</strong> automatisk bladlæsning i det valgte <strong>tempoet</strong> (<em>Meget langsomt</em> til <em>Meget hurtig</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Læs tabulatur«","lead":"En tab viser dig hvor du skal tage greb. Her lærer du at navngiv streng og tone.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Se på det første tal:</strong> Spørgsmålet gælder altid det første, kraftige tallet. De svage tal bag kommer bagefter.</li>\n        <li><strong>2. Svare:</strong> På niveau 1 trykker du på strengen, fra niveau 2 på tonen i klaviaturet. Oktaven spiller ingen rolle.</li>\n        <li><strong>3. Lytte:</strong> Efter rigtigt svar klinger tonen, og rækken flytter videre. Med <strong>Hør tone</strong> hører du den allerede på forhånd.</li>\n        <li><strong>4. Fejl:</strong> Scenen viser dig hvordan du tæller frem til løsningen. Det samme steder kommerbage senere.</li>\n      </ul>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 1, linje og streng:</strong> Øverst ligger den lyse e-strengen, nederst den dybe E-strengen. Streng 1 er den lyseste.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 1, linje og streng:</strong> Øverst ligger den lyse G-strengen, nederst den dybe E-strengen. Streng 1 er den lyseste.</li>\n        <li><strong>Niveau 2, toner op til 3. bånd:</strong> Tæl opad fra den løse streng, hvert bånd er én halvtone.</li>\n        <li><strong>Niveau 3, første position med ♯ og ♭:</strong> Nu kommer alle toner op til 4. bånd med.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den næste lysere løse strengen, på G-strengen allerede det 4. båndet. I 12. bånd starter navnet på strengen igen.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den næste lysere løse strengen. I 12. bånd starter navnet på strengen igen.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Øve uden lyd</h4>\n        <p>Med <strong>Nodelyd: På/Af</strong> over svarene slår du af tonen efter svaret. <strong>Lyt kun</strong> spiller tallene efter hinanden og fortæller dig løsningen.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Tab efter gehør«","lead":"Du hører en kort frase og tjekker hvilken tab som passer. Sådan mærker du også om et tal i en tab fra internet ikke stemmer.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lytte:</strong> Tryk på <strong>Afspil</strong>. Alle tre tabene starter på samme sted. <strong>Starttone</strong> spiller kun den første tone, <strong>Frase</strong> spiller alt én gang til.</li>\n        <li><strong>2. Sammenligne:</strong> Find stederne der tabene skiller sig fra hinanden, og lyt ekstra nøje præcis der.</li>\n        <li><strong>3. Svare:</strong> Tryk på taben som passer. Bagefter klinger frasen én gang til, og markeringen følger med. Ét tryk går straks videre.</li>\n        <li><strong>4. Fejl:</strong> Tallet som afviger bliver rammet ind. Med <strong>Dit valg</strong> og <strong>Facit</strong> hører du begge i sammenligning. Den samme frase kommer tilbage senere.</li>\n      </ul>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, op eller ned:</strong> Tre eller fire toner. Det afgørende er hvor melodien stiger og hvor den falder.</li>\n        <li><strong>Niveau 2, på båndet præcis:</strong> Fem toner. Ét tal ligger ét til to bånd fejl, eller to toner er byttet om.</li>\n        <li><strong>Niveau 3, riff med rytme:</strong> Én takt efter fire stille optælingsslag. Haler og bjælker viser hvilke toner som er korte.</li>\n        <li><strong>Niveau 4, finde fejlen:</strong> Nu findes det kun én tab, og ét tal i den er fejl. Find tonen som lyder anderledes. Den første stemmer altid. Efter en fejl sammenligner du <strong>Som i taben</strong> med <strong>Spillet</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>For hurtigt?</h4>\n        <p>Still ned tempoet. At nynne med hjælper: Den som synger en tone, mærker lettere om den næste ligger lysere eller dybere.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Høre dybe toner godt</h4>\n        <p>Brug helst hovedtelefoner. Fra mobilhøjttaleren kommer dybe bastoner kun svagt frem.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Spilletegn«","lead":"Tal fortæller hvor du tager greb. Tegn fortæller hvordan tonen spilles. Her lærer du begge formene: trykte noder og sådan de ser ud i internet-tabs.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Læse:</strong> Nogle gange ser du et tegn og leder efter betydningen, andre gange er det omvendt. <strong>Hint</strong> giver dig et tip.</li>\n        <li><strong>2. Svare:</strong> Bagefter står navnet på tegnet på scenen, og du hører hvordan det lyder. På forhånd ville begge dele afsløret løsningen.</li>\n        <li><strong>3. Fejl:</strong> Du får vide hvilket tegn dit valg hører til, og kan prøve én gang til. Begge kommer tilbage senere.</li>\n      </ul>\n\n      <h3>Niveau 1: Grundtegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Åben streng</strong> <code>0</code>: Du spiller strengen uden at trykke den ned.</li>\n        <li><strong>Dæmpet tone</strong> <code>x</code>: Gribehånden kun berører strengen. Det klikker, uden klar tone.</li>\n        <li><strong>Tal oven på hinanden:</strong> Alle toner slås an samtidig.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår kun an den første tone. For den anden slår en gribefinger ned på strengen.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Du trækker fingeren af, og den dybere tone klinger.</li>\n        <li><strong>Slide</strong> <code>5/7</code> og <code>7&#92;5</code>: Fingeren glider langs strengen til næste bånd, op eller ned.</li>\n        <li><strong>Bending</strong> <code>7b8</code>: Du trækker strengen til siden til tonen stiger.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Gribefingeren bevæger strengen let, så tonen dirrer.</li>\n      </ul>\n\n      <h3>Niveau 2: Flere tegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Halvtone-bend</strong> <code>7b8</code>: Pilen bærer ½. Du bender én halvtone op, så langt som ét bånd.</li>\n        <li><strong>Heltone-bend</strong> <code>7b9</code>: Pilen bærer »fuld«. Du bender én heltone op, så langt som to bånd.</li>\n        <li><strong>Bend med release</strong> <code>7b9r7</code>: Du bender op og slipper strengen tilbage igen.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Håndryggen ligger let på strengene ved stolen. Det lyder kort og dæmpet. Den stiplede linje viser hvor længe.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Tonerne klinger videre og overlapper hinanden.</li>\n        <li><strong>Flageolet</strong> <code>&lt;12&gt;</code>: Du berører strengen lige over båndstaven uden at trykke den ned. Tonen klinger lyst som en klokke.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: En finger på anslagshånden slår ned på båndet.</li>\n        <li><strong>Trille</strong> <code>5tr7</code>: Du veksler hurtigt mellem to toner.</li>\n        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedad, mod gulvet. På tryk er tegnet kantede og åbent nederst.</li>\n        <li><strong>Opslag</strong> <code>u</code>: Du slår an opad. På tryk ser tegnet ud som en V.</li>\n        <li><strong>Tal i parentes</strong> <code>(5)</code>: Tonen klinger kun videre, eller du spiller den svagt. Hvad som menes, står i tegnforklaringen.</li>\n      </ul>\n\n      <h3>Niveau 3: Efter gehør</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lyt:</strong> Alle svar begynder på samme bånd. Lyt nøje og vælg tegnet som passer.</li>\n        <li><strong>Opad:</strong> Ved hammer-on hopper den anden tone op uden nyt anslag, ved slide glider den bånd for bånd, og ved bend stiger den trinløst.</li>\n        <li><strong>Nedad:</strong> Hører du et nyt anslag? Da er begge toner slået an. Ved pull-off hopper tonen lige ned. Ved slide hører du kort tonen på båndet imellem.</li>\n        <li><strong>Én tone:</strong> Bliver den stående, dirrer den, eller stiger den med ét eller to bånd?</li>\n        <li><strong>Sammenligne:</strong> Efter en fejl spiller du af begge lydene med <strong>Dit valg</strong> og <strong>Facit</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ingen fast norm</h4>\n        <p>Tabs er ikke ensartede. Det samme tegn kan se anderledes ud eller betyde noget andet. Ofte står det en tegnforklaring i starten eller slutningen, og den gælder.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Akkorder i tab«","lead":"En akkord står i taben som et talbillede. Her lærer du at kende igen dette billedet med ét blik i stedet for at læse hvert tal for sig.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Se på:</strong> Tal oven på hinanden slår du an samtidig, tal ved siden af hinanden efter tur. På en linje uden tal klinger ikke strengen med.</li>\n        <li><strong>2. Lytte, hvis du vil:</strong> <strong>Hør akkord</strong> spiller grebet. Sådan hører du også om den klinger som dur eller mol.</li>\n        <li><strong>3. Svare:</strong> Tryk på navnet som passer. Bagefter angiver scenen tonerne i grebet.</li>\n        <li><strong>4. Fejl:</strong> Scenen fortæller dig hvordan du ville kendt igen akkorden du valgte. Med <strong>Dit valg</strong> og <strong>Facit</strong> sammenligner du klangen af begge.</li>\n      </ul>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, åbn greb:</strong> Otte greb med løse strenge, først sammen, så tone for tone.</li>\n        <li><strong>Niveau 2, septimakkorder:</strong> Otte åbn greb med septim. Den bringer spænding ind i klangen.</li>\n        <li><strong>Niveau 3, brudt:</strong> Greb fra niveau 1 og 2 som plukkemønstre. Sæt tallene sammen igen til ét greb i hovedet.</li>\n        <li><strong>Niveau 4, barré og powerchords:</strong> Her kan du flytte formen, og navnet følger med. En powerchord har kun grundtone og kvint, derfor er den hverken dur eller mol.</li>\n      </ul>\n\n      <h3>Dette kan du se efter</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Det nederste tal:</strong> I alle greb i denne øvelse er den dybeste tone grundtone.</li>\n        <li><strong>Samme tal, andre strenge:</strong> e-dur og a-mol har næsten samme talbillede. For a-mol ligger det én linje højere.</li>\n        <li><strong>Dur eller mol:</strong> Forskellen er ét eneste tal, ét bånd fra hinanden.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Én akkord, mange greb</h4>\n        <p>Enhver akkord kan tages flere steder. I niveau 1 til 3 ser du altid det samme grebet, i niveau 4 nogle akkorder på to steder. Flere finder du i gribebrættet under »Værktøjer«.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Placer greb«","lead":"Her sætter du ind selv: Du læser en tone eller akkord og trykker på streng og bånd på gribebrættet.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Læse:</strong> Scenen angiver en tone eller akkord. Gribebrættet ligger som i taben, med den lyse streng øverst.</li>\n        <li><strong>2. Sette ind:</strong> Tryk på streng og bånd. Hver tone klinger. Ved akkorder gør et andre tryk tonen om til en <strong>X</strong>: denne streng spiller du ikke. Det tredje trykket tømmer feltet igen. Et andet bånd på samme streng flytter fingeren.</li>\n        <li><strong>3. Vurdere:</strong> Toner tæller med det samme. Ved akkorder trykker du på <strong>Tjek</strong> så snart grebet dit er klart.</li>\n        <li><strong>4. Fejl:</strong> Kun det som ikke passer bliver markeret. Med <strong>Facit</strong> hører du hvordan akkorden skal lyde. Med <strong>Næste</strong> får du se løsningen.</li>\n      </ul>\n\n      <h3>De fem niveauerne</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, én tone:</strong> Stamtoner op til 4. bånd. Ét rigtigt sted er nok, ringene viser derefter de øvrige.</li>\n        <li><strong>Niveau 2, alle steder:</strong> Alle tolv toner i udsnit op til 12. bånd. Her leder du op hvert sted der tonen ligger.</li>\n        <li><strong>Niveau 3, åbn greb:</strong> Otte akkorder med løse strenge.</li>\n        <li><strong>Niveau 4, septimakkorder:</strong> Otte åbn greb med septim.</li>\n        <li><strong>Niveau 5, barré og powerchords:</strong> Flytbare former op til 9. bånd, uden løse strenge.</li>\n      </ul>\n      <p>Niveau 1 og 2 findes også for bas, akkordniveauerne kun for guitar.</p>\n\n      <h3>Når et greb godkendes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kun akkordtoner:</strong> Ingen tone hører hjemme et andet sted, og ingen mangler. I septimakkorder kan kvinten udelades, som i almindelig C7.</li>\n        <li><strong>Grundtone nederst:</strong> Den dybeste tone er grundtonen.</li>\n        <li><strong>Spilbart:</strong> Fire fingre er nok. Det behøver ikke at være det mest kendte grebet, og tre strenge holder ofte.</li>\n        <li><strong>Stumme strenge:</strong> En streng med X og en urørt streng tæller ens, ingen af dem klinger. X-en hjælper dig at tænke gennem grebet, men er ikke påbudt. En åben streng som klinger med, har 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tastaturet</h4>\n        <p>Piltasterne flytter dig over gribebrættet, Enter eller mellemrumstasten trykker på feltet, Delete tømmer strengen. Når hurtigtaster er slået på, sætter et ciffer direkte ind båndet på den aktuelle streng.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Vejledning • Tabulatur","title":"Sådan fungerer »Tab-diktat«","lead":"Du hører en kort frase og skriver den ned tone for tone som tab. Sådan øver du på det du behøver når du skal plukke dine egne sanger efter gehør.","sections":"\n      <h3>Sådan går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lytte:</strong> Frasen klinger med det samme. Med <strong>Hør på frasen</strong> hører du den så ofte du vil. En markering følger med i taben og viser hvilken tone som klinger nu.</li>\n        <li><strong>2. Skrive:</strong> Tryk på streng og bånd på gribebrættet. Tonen klinger, tallet står på det markerede stedet i taben, og næste plads står for tur.</li>\n        <li><strong>3. Sammenligne:</strong> <strong>Min tab</strong> spiller det du har skrevet så langt. Tryk på en plads i taben for at høre den og skift den. Slettetasten tager bort en tone igen.</li>\n        <li><strong>4. Tjekke:</strong> Point gis først med <strong>Tjek</strong>. Det som stemmer, får en hake og bliver stående. For den første gale tone får du vide om den er for høj eller for dyb.</li>\n      </ul>\n      <p>Med <strong>Næste</strong> løser du opgaven og ser hele taben.</p>\n\n      <h3>De fire niveauer</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, kort frase:</strong> Tre eller fire toner. Den første står der allerede.</li>\n        <li><strong>Niveau 2, fem toner:</strong> Små melodier. Den første tone står der allerede.</li>\n        <li><strong>Niveau 3, riff:</strong> Én takt. Rytmen står under linjerne, du finder tonerne. Fire stille fjerdedele tæller op.</li>\n        <li><strong>Niveau 4, uden starttone:</strong> Melodier og riff der du også finder den første tone selv.</li>\n      </ul>\n\n      <h3>Når en tone godkendes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Klangen afgør:</strong> Mange toner ligger på flere strenge. Hvert sted som klinger præcis lige højt, er rigtigt.</li>\n        <li><strong>Udsnittet hjælper:</strong> Alle toner i frasen ligger i de fem båndene du ser.</li>\n        <li><strong>Første forsøg tæller:</strong> Bagefter kan du tage dig tid til at forbedre det.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>For bas</h4>\n        <p>Brug helst hovedtelefoner. Fra mobilhøjttaleren kommer dybe bastoner kun svagt frem.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tastaturet</h4>\n        <p>Piltasterne flytter dig over gribebrættet, Enter eller mellemrumstasten skriver tonen, Delete sletter den. Når hurtigtaster er slået på, skriver et ciffer direkte ind båndet på den aktuelle streng.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_DA = [{"category":"drumset","tag":"Trommesæt • Dybbasanker","tagClass":"tag-peach","name":"Stortromme / kick","role":"Tyngde & brysttryk (dybbas ~50–120 Hz)","earTip":"Dybt, tørt dunk i brystet på de tunge slagene – låser sig sammen med bassen og danner bunden.","desc":"Den største trommen i sættet, spillet med fodpedal. Forankrer tunge slag (almindeligvis 1 og 3, eller jævn four-on-the-floor-puls i dansemusik) og låser sig tæt til basguitaren.","rhythmKey":"inst-kick","btnLabel":"Hør kick-puls"},{"category":"drumset","tag":"Trommesæt • Backbeat-snert","tagClass":"tag-peach","name":"Lilletromme","role":"Sprød accent på slag 2 & 4","earTip":"Kort, piskende seidingssmæld midt i mixet – giver næsten hver eneste pop- og rockebeat rygraden sin.","desc":"Stramme metalseiding spændt over underskinnet summer mod kedlen ved anslag og skaber det skarpe pop-/rocksmældet, subtile ghost nodes og tætte hvirvler.","rhythmKey":"inst-snare","btnLabel":"Hør lilletromme & hvirvel"},{"category":"drumset","tag":"Trommesæt • Underdelinger","tagClass":"tag-peach","name":"Hi-hat & bækkener (ride / crash)","role":"Fin tidtagning & delskifter","earTip":"Sølvagtig, lys glans helt øverst i spekteret – stram og sprød når den er lukket, bred og brusende når den er åben.","desc":"To fodstyrede bækkener (hi-hat) tikker flytende ottendedels- eller sekstendedelsunderdelinger. En stor ridebækken bærer glitrende jazzswing, mens crashbækkener tænder omkvædsstarter.","rhythmKey":"inst-hat","btnLabel":"Hør hi-hat-underdeling"},{"category":"drumset","tag":"Trommesæt • Melodiske fills","tagClass":"tag-peach","name":"Tammer (hæng- & gulvtam)","role":"Overganger, fills & rullende hvirvler","earTip":"Runde, hule trommeslag uden seidingssus, som ruller nedad i tonetrin fra lyst til dybt.","desc":"Afstemte trommer uden seiding under. Stemt fra lyst til dybt ruller de nedad i tonehøjde for at binde vers sammen med omkvæd.","rhythmKey":"inst-toms","btnLabel":"Hør tam-fill"},{"category":"world","tag":"Håndpercussion • Allrounder","tagClass":"tag-lilac","name":"Cajón (kassetromme)","role":"Bærbart akustisk minisæt","earTip":"Veksler mellem et varmt, træagtig basdunk i midten og et tørt tre-skarpslag nær overkanten.","desc":"En trækassetromme fra Peru som du sidder på: slag nær midten giver dybt stortrommedunk, mens slag langs overkanten tænder indvendige seiding.","rhythmKey":"inst-cajon","btnLabel":"Hør cajón-groove"},{"category":"world","tag":"Håndpercussion • Latin & pop","tagClass":"tag-lilac","name":"Congas & bongos","role":"Rullende grooves & sprød detaljer","earTip":"Varme, tydelig stemte håndspilte par – rullende og organiske fremfor metalliske.","desc":"Høje, parvise afrocubanske håndtrommer. Congas bærer syngende, rullende tumbao-grooves mens mindre bongos gnistrer over med skarpe høje accenter.","rhythmKey":"inst-conga","btnLabel":"Hør conga-tumbao"},{"category":"world","tag":"Hånd & orkester","tagClass":"tag-lilac","name":"Djembe, darbuka & pauger","role":"Dynamik fra hvisking til torden","earTip":"Piskende høje slaps side om side med rik dyb bas; på pauger hører du til og med en klar, bestemt tonehøjde.","desc":"Begertrommer som den vestafrikanske djemben kombinerer dybe bastoner med skarpe slaps. I symfoniorkestre tilfører pedalstemte pauger umiskendelig tonehøjde til tordnende rytmer.","rhythmKey":"inst-djembe-timpani","btnLabel":"Hør djembe & pauger"},{"category":"world","tag":"Stavspil • Melodisk","tagClass":"tag-lilac","name":"Marimba, xylofon, vibrafon & klokkespil","role":"Rytme med fuld melodi & akkorder","earTip":"Marimba lyder varmt, træagtig og kort; vibrafon glitrer blødt og metallisk med svævende motortremolo.","desc":"Tre- eller metallstaver ordnet som et pianoklaviatur over resonansrør. <strong>Marimba</strong> (dyb, varm) og <strong>xylofon</strong> (lys, tør) er laget af hårdt træ; <strong>vibrafon</strong> (med sustainpedal &amp; motortremolo, elsket i jazz) og <strong>klokkespil</strong> er laget af metall.","demos":[{"label":"Marimba (tre-arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (jazzglans)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Tidsholder • Tre","tagClass":"tag-sage","name":"Claves & woodblock","role":"Laserskarpt timingkompas","earTip":"Ultratørt, højt treklik uden hale som skærer lige gennem selv den kraftigste blæserrække.","desc":"To klangfulde pinde af hårdt træ som slås mod hinanden. Selv om de får plads i én hånd, skærer det lyse klikket gennem et helt storband – og danner 3–2 Son Clave-rygraden i salsa og latin-groove.","rhythmKey":"inst-clave","btnLabel":"Hør 3–2 Son Clave"},{"category":"small","tag":"Småpercussion • Bevægelse","tagClass":"tag-sage","name":"Shaker, maracas & tamburin","role":"Fremdrift & luftig tekstur","earTip":"Jævn, finkornet raslen i de øvre frekvenser som holder pulsen uanstrengt glidende fremover.","desc":"Kulefyldte shakere væver uafbrudte sekstendedelsbølger som binder sammen kick- og skarpslag, og giver umiddelbart driv selv til rolige lyder.","rhythmKey":"inst-shaker","btnLabel":"Hør shaker-lag"},{"category":"small","tag":"Småpercussion • Metall","tagClass":"tag-sage","name":"Koklokke, agogô & triangel","role":"Gennemtrængende efterslag & lyse accenter","earTip":"Lyst, let dæmpet metallslag med umiskendelig resonansklang som hopper lige ud af mixet.","desc":"Klare metallstemmer elsket i funk, disco og latin-hooks – inklusive den totonede kald-og-svar-klangen fra agogô-bjælder.","rhythmKey":"inst-cowbell","btnLabel":"Hør koklokke-riff"},{"category":"small","tag":"Ikke overse disse!","tagClass":"tag-sage","name":"Basguitar, kontrabas & rytmeguitar","role":"Broen mellem rytme & harmoni","earTip":"Dybe bastoner låser sig lige på stortrommen, mens sprød guitarakkorder på slag 2 & 4 virker som en ekstra lilletromme.","desc":"Groove er ikke kun for trommeslagere! Stortromme og bas låser sig sammen som kompgruppens motor, mens sprød, dæmpede anslag på guitar eller clavinet fungerer præcis som stemt percussion.","ensembleKey":"ens-rhythm-section","btnLabel":"Hør kompgruppen sammen"}];
const INSTRUMENT_MODULES_DATA_DA = {"strings":{"title":"Strygeinstrumenter","subtitle":"Buens akustik, orkesterfamilien, toneomfang & spilletekniker","intro":{"tag":"Fysik & bygning","tagClass":"tag-peach","chip":"Helmholtz-svingning","heading":"Hvordan opstår strygeklangen?","body":"En bue af hestehår smøres ind med <em>kolofonium</em> (træharpiks). Dermed opstår det en ganske lille heft-og-slip-cyklus når man stryger: Buen trækker strengen kort med sig, den glipper tilbage, og gribes igen – hundredvis af gange i sekundet. Den af træ <em>stolen</em> overfører denne svingningen til granlokket på den hule resonanskassen, mens lydpind og basbjælke på indsiden sørger for den karakteristiske klang. Siden violin, bratsch, cello og kontrabas ikke har bånd, kan de intonere helt trinløst og rent."},"items":[{"name":"Violin","tag":"Strygernes sopran","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvinter: g – d¹ – a¹ – e²","role":"Hovedmelodi, brillans & virtuositet","earTip":"Strålende, syngende og smidig i det lyseste strygeregisteret; hurtige løb reagerer fjerlet.","desc":"Det lyseste og mest bevægelige medlemmet af familien. I symfoniorkesteret deles den ind i 1. violin (ofte melodibærende i højt beliggenhed) og 2. violin (andrestemme, harmonisk midte). Takket være lav egenvægt reagerer hurtige løb lynhurtigt.","demos":[{"label":"Violin strøget (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violin plukket (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Bratsch (viola)","tag":"Strygernes alt","tagClass":"tag-sage","range":"c – e³","tuning":"Kvinter: c – g – d¹ – a¹","role":"Harmonisk hjerte & mørk modmelodi","earTip":"Blødere, mere fløjelsagtig og let tilsløret melankolsk end violinen – det varme bindeleddet i midten.","desc":"Stemt en kvint dybere end violinen og traditionelt noteret i <em>altnøgle</em>. Kroppen er egentlig lidt mindre end det som ville været akustisk ideelt for de dybe toner – og lige det skaber den let tilslørede, fløjlsbløde, melankolsk-varme bratschklangen.","demos":[{"label":"Bratsch (fløjlsblødt legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello (cello)","tag":"Tenor & baryton","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvinter: C – G – d – a","role":"Varmt fundament & sangbare solokantilener","earTip":"Kommer forbløffende nær den menneskelige sangstemme – dybt klangfull og kraftfull nede, varm og lidenskabelig ope.","desc":"Klinger præcis én oktav dybere end bratschen og ligger meget nær det menneskelige stemmeomfanget. I bassen leverer den klangfull fylde, mens den på den øverste A-strengen synger lidenskabelige solomelodier med næsten tenor- og barytonpræg.","demos":[{"label":"Cello-kantilerne (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabas","tag":"Dybfundament","tagClass":"tag-peach","range":"E₁ (ev. C₁) – g¹ (klingende)","tuning":"Kvarter: E₁ – A₁ – D – G","role":"Orkesterbasis & jazz walking-bas","earTip":"Dyb, jordnær rumlen med buen eller rund, træagtig puls i plukket jazz walking-bas.","desc":"På grund af de store afstander for venstre hånd stemmes den som regel <em>i kvarter</em> i stedet for kvinter, og klinger <strong>én oktav dybere</strong> end noteret. Mens den i orkesteret oftest bærer dybe grundtoner med buen, dominerer plukket pizzicato (walking bas) i jazz og akustisk pop.","demos":[{"label":"Kontrabas arco (orkester)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazz walking-bas (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardangerfele & el-violin","tag":"Historisk, folkemusik & elektrisk","tagClass":"tag-sage","range":"D – e⁴ (afhængig af bygning)","tuning":"Gambe: 6–7 strenge med bånd • El-violin: som violin","role":"Tidligmusik, nordisk folkemusiktradition & rock/pop på scenen","earTip":"Gamber klinger sølvagtig, intimt og sart; resonansstrengene på hardangerfelen skaber skimrende efterklangsskyer; el-violiner tåler effekter som en el-guitar.","desc":"Før den moderne violinfamilie dominerede <em>gamber</em> med 6–7 tarmstrenge og bånd renæssance- og barokmusikken. I Norge beriger <em>hardangerfelen</em> klangen gennem medklingende resonansstrenge. Moderne <em>el-violiner</em> og <em>el-celloer</em> klarer sig uden resonanskasse og bruger mikrofon/pickup plus rumklang, delay eller forvrængning.","demos":[{"label":"Høre æteriske flageoletter","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Vigtige spilletekniker hos strygerne i lytte-sammenligning","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> betyder normalt strøget med buen (lang, bærende tone). <em>Pizzicato</em> betyder plukket med fingeren (kort, perkussiv, rund)."},{"title":"Spiccato & martelé","text":"<em>Spiccato</em> lader buen hoppe let fra strengen for lette, perlende hurtige figurer; <em>martelé</em> giver et skarpt accentueret »hammerslag« med buen."},{"title":"Tremolo & sul ponticello","text":"Lynhurtig frem-og-tilbage-strygning skaber dirrende spænding (filmmusik). At stryge lige ved stolen (<em>sul ponticello</em>) lyder glasagtig og spøgelsesagtig overtonerigt."},{"title":"Flageolet & con sordino","text":"Let berøring med fingeren på svingningsknuder (halvering/tredeling) isolerer rene, æteriske overtoner. En dæmper (<em>sordin</em>) på stolen gør klangen silkeblød og dæmpet."}],"demos":[{"label":"Arco (strøget)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (hoppende)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (spænding)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (dæmpet)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Treblæseinstrumenter","subtitle":"Luftblad, enkelt- & dobbelt rørblad, klangfarver & saxofon","intro":{"tag":"Luftsøjlens akustik","tagClass":"tag-sage","chip":"3 anblæsningsprincipper","heading":"Hvorfor saxofonen af metall regnes som treblæseinstrument","body":"Det afgørende for placeringen blandt treblæseinstrumenterne er i dag ikke materialet (tværfløjter lages som regel af sølv/guld, saxofoner af messing), men <strong>lydproduktionen og overblæsningsteknikken via tonehull</strong>: Enten brydes en luftstråle mod en skarp kant (fløjter), eller så sætter ét eller to elastiske rørblade af siv luftsøjlen på indsiden i svingning."},"items":[{"name":"Tværfløjte & piccolo","tag":"Luftblad (uden rørblad)","tagClass":"tag-peach","range":"c¹ – d⁴ (piccolo d² – c⁵)","tuning":"Klingende i C (piccolo +1 oktav)","role":"Sølvagtige overstemmer, triller & fuglekvitter","earTip":"Luftig, ren og sølvagtig tone med et blødt åndedrætsstøj og næsten uden skarpe bilyder – klarere end noget rørblad.","desc":"Luftstrømmen rammer kanten af mundhullet og svinger frem og tilbage. I det dybe lejet klinger tværfløjten pustende blødt og mørkt, i tredje oktav strålende og skarpt. Den bittelille piccolofløjten er ofte det lyseste instrument i hele orkesteret.","demos":[{"label":"Tværfløjte (lyrisk legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blokfløjte & panfløjte","tag":"Spaltefløjter & rørfløjter","tagClass":"tag-sage","range":"f – d⁴ (bas- til sopranblokfløjte, klingende)","tuning":"Som regel C (sopran/tenor) eller F (alt/bas)","role":"Barok kammermusik, folkemusik & tidlig indføring","earTip":"Direkte, rent træagtig og retlinjet uden vibrato – klarere end tværfløjten med et let anblæsning.","desc":"Hos <em>blokfløjten</em> leder en fast træblok i mundstykket luften direkte mod skærekanten (labiet). En komplet blokfløjtefamilie strækker sig fra ganske lille sopranino til mandshøj subbasfløjte. Hos <em>panfløjten</em> har hver tonehøjde sit eget rør med forskellig længde.","demos":[{"label":"Blokfløjte (klar treklang)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Obo & engelsk horn","tag":"Dobbelt rørblad (konisk)","tagClass":"tag-lilac","range":"b – a³ (engelsk horn i F: klingende e – c³)","tuning":"Obo i C • Kammertone a¹","role":"Stemmetone-giver & udtryksfulde solokantilener","earTip":"Straks genkendelig på sin fokuserede, let nasale og sjælfuldt indtrængende kerne som skærer tyndt gennem hele orkesteret.","desc":"To bittesmå, sammenbundne rørblade vibrerer mod hinanden i et smalt, konisk trærør. Det giver en ekstremt overtonerik, let nasal og indtrængende klangfarve. Fordi tonen er så gennemtrængende og stemningen knapt lader sig justere spontant, stemmer hele symfoniorkesteret efter <strong>oboens a¹</strong>. Det engelske horn er den større altsøsteren med pæreformet klangstykke for vemodige soli.","demos":[{"label":"Obo (dobbelt rørblad-legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinet & basklarinet","tag":"Enkelt rørblad (sylindrisk)","tagClass":"tag-sage","range":"d – b³ (klingende; basklarinet ned til B₁)","tuning":"Som regel i B eller A (transponerende)","role":"Fra fløjlsblød dybde til brillant jazz & klezmer","earTip":"I dybden fløjlsblød, hul og træagtig (næsten kun odde overtoner), i højden klar, rund og smidig.","desc":"Ét enkelt rørblad svinger mod et fast mundstykke på et sylindrisk rør. Akustisk særpræg: Den opfører sig som et rør som er lukket i én ende! Derfor klinger næsten kun odde overtoner i det mørke, varme <em>chalumeau-registeret</em>, og ved overblæsning hopper den ikke til oktaven, men lige op en <strong>duodecim</strong> (oktav + kvint).","demos":[{"label":"Klarinet (chalumeau → lyst)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot & kontrafagot","tag":"Dobbelt rørblad (bas)","tagClass":"tag-peach","range":"B₁ – e² (kontrafagot fra B₂)","tuning":"Klingende i C (brettet rør)","role":"Tør staccato-bas & syngende tenor","earTip":"Kort anblæst: tør, sprød og skøjeragtig; bundet: varm og træagtig som en melankolsk baryton.","desc":"Næsten 2,60 m konisk rør er brettet praktisk sammen gennem en U-bøj. Kort støt ud i dybden leverer fagoten tørre, humoristisk sprød staccatoer; bundet i mellemlejet synger den varmt som en menneskelig baryton. Kontrafagoten klinger én oktav dybere end noteret og rækker helt ned til subkontra-B (B₂).","demos":[{"label":"Fagot staccato (tør)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saxofonfamilien (sopran, alt, tenor, baryton)","tag":"Moderne treblæser-bro","tagClass":"tag-lilac","range":"Afhængig af type ca. Des til ess³ (klingende)","tuning":"Som regel Es (alt/baryton) eller B (sopran/tenor)","role":"Jazz, storband, funk, soul & pop-solo","earTip":"Varmere og mere kernefuld end klarinetten, rundere end oboen – med et umiskendelig, sangbart bid.","desc":"Opfundet rundt 1840 af Adolphe Sax som en akustisk hybrid: Den forener klarinettens enkle rørblad med en vid, konisk messingkrop. Dermed overblæser den normalt i oktaven, kombinerer blæserkraft med treblæser-smidighed og lader sig bøje ekstremt fra hviskende subtone til skrigende growl.","demos":[{"label":"Alt-/tenorsaxofon (bluesfrase)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Klangfarve-sammenligning & transponerende blæseinstrumenter","facts":[{"title":"Samme tone a¹, fire forskellige verdener","text":"Hør nedenfor lige efter hinanden den samme tone <strong>a¹ (440 Hz)</strong>: <em>Fløjten</em> forbliver luftig og ren, <em>oboen</em> fokuseret og nasal, <em>klarinetten</em> rund og hul, og <em>saxofonen</em> varm og kernefuld."},{"title":"Hvorfor står det B-, Es- eller F-instrumenter i noderne?","text":"For at musikere skal beholde præcis de samme grebene mellem forskellige størrelser (f. eks. alt- og barytonsaxofon)! Står det en skrevet <em>C</em> på et B-instrument, klinger en reel <em>B</em> (én heltone dybere)."},{"title":"Klangblanding i orkesteret","text":"Siden hvert treblæseinstrument har sin egen særegne overtonefarve (i modsætning til den ensartede strygefamilien), blandes de ger: Fløjte + obo giver sølvglans med kerne; klarinet + horn smelter sammen til varm fløjel."}],"demos":[{"label":"Fløjte på a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Obo på a¹ (stemmetone)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinet på a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofon på a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Messingblæseinstrumenter","subtitle":"Naturtonerække, ventiler, træk & dæmpere i lytte-sammenligning","intro":{"tag":"Leppesvingning","tagClass":"tag-lilac","chip":"Naturtoner + mekanik","heading":"Ikke metallet skaber tonen – men læberne!","body":"På trompet, horn, trombone eller tuba svinger de sammenpressede læber til musikeren direkte i kedel- eller traktmundstykket som en vibrerende membran. Uden ventiler kan et messingblæseinstrument kun spille den aktuelle <strong>naturtonerækken</strong> til rørlængden sin (som en gammel signaltrompet). <strong>Ventiler</strong> (dreje- eller stempelventiler) eller et <strong>træk</strong> kobler ind ekstra rørsløjfer på brøkdelen af et sekund og gør dermed alle 12 halvtoner spilbare."},"items":[{"name":"Trompet & flygelhorn","tag":"Lys messing (sylindrisk vs. konisk)","tagClass":"tag-peach","range":"e – c³ (klingende)","tuning":"Som regel i B eller C","role":"Fanfarer, storband-lead & glansfulde melodier","earTip":"Trompeten stråler lyst, skarpt og signalagtig; flygelhornet klinger på de samme toner mærkbart blødere, mørkere og mere fløjelsagtig.","desc":"Trompeten har et trangt, sylindrisk rør på næsten 2/3 af længden: Det gør klangen skarp, strålende og gennemtrængende når det spilles stærkt. Det beslægtede <em>flygelhornet</em> (vidt konisk) har med samme toneomfang en tydelig blødere, mørkere jazzballade-klang.","demos":[{"label":"Trompetfanfare (strålende)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flygelhorn (blødt & mørkt)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Valdhorn (horn i F / dobbelthorn)","tag":"Trangt konisk + hånd i klangstykket","tagClass":"tag-sage","range":"H₁ – f² (klingende)","tuning":"F / B dobbelthorn","role":"Episke filmmusikmelodier & varm klangbro","earTip":"Vid, edel og rund med blød indsvingning – virker som en gyllen glans mellem tre- og messingblæsere.","desc":"Udviklet fra det rundt 3,7 meter lange jagthornet og viklet sammen i spiral. Fordi det hovedsageligt er trangt konisk og spiller i de høje naturtoner, lyder det ædelt, vidt og rundt – det danner den perfekte klanglige broen mellem treblæsere og dyb messing. Med højre hånd dybt inde i klangstykket kan højden rundes af eller <em>stoppes</em> med metallisk snerren (cuivré).","demos":[{"label":"Hornkald (kvint & terts)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (tenor- & bastrombone)","tag":"Trinløst træk (7 positioner)","tagClass":"tag-lilac","range":"E – f² (med kvartventil ned til H₁)","tuning":"Ikke-transponerende klingende notation (B-grundtone)","role":"Fyldige akkordtæpper, bløde glissandoer & jazztryk","earTip":"Kraftig, klar lav-mellemtone-messing – og umiskendelig så snart et sømløst trækglissando glider fra tone til tone.","desc":"I stedet for ventiler forlænger en glat U-bøjle det sylindriske røret over 7 halvtonepositioner. Udøveren kan finjustere intonationen rent på gehør og spille umiskendelige trinløse <strong>glissandoer</strong>.","demos":[{"label":"Trombone (lav-mellemtone-messing)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Tromboneglissando (træk)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & euphonium","tag":"Bred konisk bas","tagClass":"tag-peach","range":"D1 – F4 (kontrabastuba ned til B0)","tuning":"Bygget i F, Es, C eller B","role":"Majestætisk subtyngde & fløjlsbløde dybharmonier","earTip":"Fyldig, rund og fløjelsdyb uden skarp summen – bærer hele messinggruppen som en blød pude.","desc":"Omtrent 3,7 m (F-tuba) til 5,5 m (B-tuba) med vidt, blødt konisk messingrør giver et overraskende varmt, rundt og blødt fundament uden skarp metallisk skraben. I harmoniorkester danner tuba og det sangbare <em>euphoniet</em> den fløjlsbløde bunden.","demos":[{"label":"Tubafundament (oktav + kvint)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Forvandle messing med dæmpere i lyttesammenligning","facts":[{"title":"Spidsdæmper (Straight Mute)","text":"Kegleformet dæmper af aluminium eller fiber: kutter bas og gør trompet/trombone lys, metallisk og sylskarp (jazz & filmmusik)."},{"title":"Harmon-dæmper (Wah-Wah)","text":"Gjort ikonisk af Miles Davis: lukker klangstykket helt med kun en lille åbning i midten – intim, summende, og en hånd over åbningen skaber den klassiske »wah-wah«-effekten."},{"title":"Kop-dæmper (Cup Mute) & plunger","text":"En kop-dæmper runder af skarpheden til røgfyldt blødhed; storbandmusikere får bogstaveligt talt hornene til at »snakke« ved at åbne og lukke en gummi-<em>plunger</em> over klokkestykket."}],"demos":[{"label":"Åben trompet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Spidsdæmper (spids klang)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon- / Wah-Wah-dæmper","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Tangentinstrumenter","subtitle":"Hammere, plektre, orgelpiper, elektromekanik & belg","intro":{"tag":"Polyfone kraftværk","tagClass":"tag-peach","chip":"Fælles tangentgrænseflade","heading":"Ét klaviatur – helt forskellige klangverdener","body":"Piano, cembalo, pipeorgel, Fender Rhoveds og harmonika deler alle det samme intuitive 12-tangentlayoutet per oktav (7 hvide, 5 sorte), så én udøver kan dække bas, fulde akkorder og melodi samtidig. Men det som sker inde i instrumentet når du trykker ned en tangent, er fysisk som nat og dag."},"items":[{"name":"Akustisk piano & koncertflygel","tag":"Anslåede strenge (hammermekanik)","tagClass":"tag-peach","range":"A0 – C8 (88 tangenter • 27,5 – 4 186 Hz)","tuning":"Ligesvævende med strækstemning (~230 strenge)","role":"Alsidig hovedinstrument i klassisk, jazz, pop & sangskrivning","earTip":"Klart, dynamisk hammeranslag efterfulgt af lang, naturlig udklang – enormt udtryksfuldt fra hviskende svagt til tordnende stærkt.","desc":"Filtbeklædte hammere <strong>slår an</strong> stramt spændte stålstrenger (op til 3 samstemte strenge per tone!) og hopper straks tilbage så strengene får klinge frit. Når du trykker ned højre <em>sustainpedal</em>, løftes alle dæmpere samtidig, så uanslåede strenge klinger med i sympatisk resonans.","demos":[{"label":"Koncertflygel (pedalarpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo","tag":"Knipsede strenge (plektre / fjerpenne)","tagClass":"tag-sage","range":"F1 – F6","tuning":"Ofte historiske stemninger (Werckmeister / Vallotti)","role":"Barok basso continuo & sprøt sølvagtig anslag","earTip":"Metallisk, sølvagtig, hurtigt knips med kort udklang og knapt nogle lydstyrkeforskel – umiskendelig barok.","desc":"I stedet for hammere <strong>knipser</strong> et lille plekter (traditionelt ravnefjer, nu Delrin) på strengen når tangenten trykkes ned. Fingerkraften ændrer knapt lydstyrken – kontraster skabes ved at træke registre (4', 8', koblinger) og gøre akkorderne tyndere eller tættere. Rigt på lyse overtoner.","demos":[{"label":"Cembalo (sølvagtig knips)","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Pipeorgel & harmonium","tag":"Aerofon (vindlade & registre)","tagClass":"tag-lilac","range":"Pedal ned til 32' (C0 ≈ 16,4 Hz) op til 1'-mixturer","tuning":"Labial- og orgelpiber efter fodtal","role":"Monumental polyfoni med endeløs klang","earTip":"Tonen svækkes aldrig efter anslaget – den fylder rummet med jævn fuld styrke helt til du løfter tangenten.","desc":"Når tangenter og pedaler trykkes ned, åbnes ventiler som slipper trykluft ind i hundredvis eller tusindvis af metall- og træpiber. <em>Labialpiber</em> fløjter som digre blokfløjter; <em>orgelpiber</em> knurrer som klarinetter eller trompeter. En tone holder jævn fuld styrke helt til fingeren løftes! <strong>Harmoniet</strong> klinger derimod gennem fritsvingende metalltunger – en slægtning af harmonika og mundharmonika.","demos":[{"label":"Pipeorgel (fuld registrering)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhoveds & stagepiano","tag":"Elektromekaniske metallstaver","tagClass":"tag-peach","range":"73 til 88 tangenter (E1 – E7)","tuning":"Metallstaver over magnetiske mikrofoner","role":"Jazz, neo-soul, popballader & lo-fi","earTip":"Klokkeagtig, varmt anslag (som et sart metalklokkespil) over en blød grundtone, ofte badet i blød tremolo.","desc":"Den legendariske <strong>Fender Rhoveds</strong> slår an ægte metallstaver med filt-/gummihammere lige over magnetiske guitarlignende pickupper. Spillet svagt gløder den krystalblødt; slået hårdere åbner den det klassiske varme »gøen«. Moderne stagepianoer genskaper Rhoveds, Wurlitzer og koncertflygler i bærbart format.","demos":[{"label":"Fender Rhoveds (neo-soul-voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & clavinet","tag":"Tonehjul, registre & funk-ikoner","tagClass":"tag-sage","range":"2 manualer + baspedaler (C2 – C7)","tuning":"9 registre + roterende Leslie-kabinet","role":"Gospel, soul, jazztrio, funk & klassisk rock","earTip":"Sprøt perkussivt tangentklik ved anslag, cremet orgelklang og hvirvlende Leslie-glød.","desc":"<strong>Hammond B3</strong> blander sinusbølger som skabes elektromagnetisk af roterende tonehjul via 9 <em>registre</em> (i orgelfodtal!) og sender dem gennem en roterende <em>Leslie-højttaler</em>. Det elektromekaniske <strong>clavinetet</strong> slår an ægte strenge med gummipuder – Stevie Wonders umiskendelige funkvåben.","demos":[{"label":"Hammond-registre (jazzvoicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Harmonika & bandoneon","tag":"Fritunger + belg","tagClass":"tag-lilac","range":"F3 – A6 (diskantklaviatur; basserne klinger lavere)","tuning":"Fritungerækker (ofte let ustemt for musette-glød)","role":"Tango, chanson, verdensmusik, folkemusik & samtidsmusik","earTip":"Varm, pustende belgklang med sart svævning (tremolo) mellem let forskelig stemte tungerækker.","desc":"At træk og skubbe <em>bælgen</em> sender luft forbi dusinvis af små metalltunger. Præcis som på strygeinstrumenter kan udøveren la en tone svulme mens den holdes (crescendo på liggende tone!). <em>Bandoneonet</em>, opfundet i Tyskland, bærer tangoens gribende stemme.","demos":[{"label":"Harmonika (musettemelodi)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Én tangent, fire fysiske verdener i direkte sammenligning","facts":[{"title":"Kurven gør hele forskellen","text":"Hør præcis den samme C-durakkorden på alle fire instrumenterne under: <em>piano</em> slår an og klinger langsomt ud, <em>cembalo</em> knipser lyst og kort, <em>orgel</em> holder uendelig, og <em>Rhoveds</em> klinger klokkeagtig blødt."},{"title":"Dynamik med fingre vs. luft","text":"På piano og Rhoveds styrer anslagshastigheden lydstyrken direkte. På cembalo og pipeorgel ændrer registræne fylden, mens belgtrykket former hver frase på harmonika."}],"demos":[{"label":"Piano (c-dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (c-dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgel (c-dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhoveds (c-dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Klimpreinstrumenter & guitarer","subtitle":"Nylon, stål, pickupper, elbas, harpe & verdens klimpreinstrumenter","intro":{"tag":"Klimpreimpuls","tagClass":"tag-sage","chip":"Klart anslag & naturlig udklang","heading":"Hvor du slår an, former klangen","body":"At slå an en streng med finger, negl eller plekter skaber en markant transient (anslag), efterfulgt af høje overtoner som dør ud hurtigere end grundtonen. Slå an tæt ved <strong>stolen</strong> (<em>sul ponticello</em>) for lys metallisk snert; slå an blødt over <strong>gribebrættet</strong> (<em>sul tasto</em>) for rund, harpelignende varme."},"items":[{"name":"Klassisk guitar (nylon) & stålstrengsguitar","tag":"Akustiske resonanskasser","tagClass":"tag-peach","range":"E2 – H5 (klingende • noteret +1 oktav)","tuning":"Standard: E2 – A2 – D3 – G3 – H3 – E4","role":"Akkordkomp, fingerspil, flamenco & sangskrivning","earTip":"Nylon lyder blødt, rundt og træagtig; stålstrenger gnistrer mærkbart lysere, længere og mere metallisk.","desc":"Nylonstrengede <em>klassiske guitarer</em> charmerer med rund varme, tydelig skille mellem stemmer og blødt anslag. <em>Stålstrengsguitarer</em> har højere strengespænding og skærer rent gennem tætte mixer med gnistrende akkordslag.","demos":[{"label":"Klassisk guitar (nylon, varm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Stålstrengsguitar (lys)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elguitar & signalkede","tag":"Magnetiske pickupper + forstærker","tagClass":"tag-lilac","range":"E2 – E6 (klingende • noteret +1 oktav; plus bend & flageoletter)","tuning":"E – A – D – G – H – E (plus drop-stemninger)","role":"Funkriff, klare clean-klange, crunch & syngende soloer","earTip":"Rent lyder den krystalklart og direkte; med overdrive eller forvrængning forvandler tætte overtoner tonerne til syngende rockriff.","desc":"En massiv elguitar lager næsten ingen akustisk rumlyd alene: trådspoler (<em>pickupper</em>) oversetter vibrerende stålstrenger til elektrisk strøm. <strong>Single coils</strong> (Strat/Tele) lyder spændstig og glasklart; tospolede <strong>humbuckere</strong> (Læs Paul) fjerner brum og pumper tyk, cremet mellemtone – brakt til live af forstærkere, overdrive og effekter.","demos":[{"label":"Elguitar clean (kvartvoicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elguitar overdrive (rockriff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Elbas (4-, 5-strengs & båndløs)","tag":"Bro mellem stortromme & harmoni","tagClass":"tag-sage","range":"E1 (eller H0 på 5-strengs) – G4 (klingende • noteret +1 oktav)","tuning":"E1 – A1 – D2 – G2","role":"Groove-anker med trommer, harmonisk bund på tværs af genrer","earTip":"Fast, defineret lavt anslag én oktav under guitaren – smelter rytme og akkordgrundtoner sammen til ét anker.","desc":"Ligger én oktav under guitaren og stemmes som kontrabas – men med bånd for præcis intonation. Spillet med fingrene gløder den rundt og fyldig; med plekter bidder den rent gennem rockemixer; <strong>slap &amp; pop</strong> (tommelslag + nap) tænder funk; og <em>båndløs bas</em> glider med flytende vokalvibrato.","demos":[{"label":"Elbasgroove (oktav & kvint)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Koncertharpe (dobbeltpedalharpe)","tag":"47 strenge & 7 dobbeltpedaler","tagClass":"tag-peach","range":"Ces1 – Ges7 (over 6,5 oktaver)","tuning":"Diatonisk (rød = C, blå/svart = F)","role":"Glitrende glissandoer, arpeggioer & orkestral glød","earTip":"Vægtløs, klokkeagtig rislende klang med lang udklang – umiskendelig i fejende harpeglissandoer.","desc":"Hver af koncertharpens 47 strenge tilsvarer ét diatonisk skalatrin. Syv fodpedaler med tre hak hver (♭, ♮, ♯) stemmer umiddelbart om hver oktav af et tonenavne mekanisk – så et glitrende glissando over alle strengene kan klinge i én enkelt akkord.","demos":[{"label":"Harpeglissando (pentatonisk)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolin & banjo","tag":"Kompakte folk- og akustiske farver","tagClass":"tag-sage","range":"D3 – A6 (banjo fra D3, mandolin fra G3, ukulele fra C4)","tuning":"Ukulele: G4–C4–E4–A4 • Mandolin: samme som violin","role":"Solrig akkompagnement, bluegras, folk & indiepop","earTip":"Ukulelen er let, lys og luftig; mandolinen glitrer med dobbeltstreng-tremolo; banjoen smælder klart fra trommeskinnet sit.","desc":"Den hawaiianske <strong>ukulelen</strong> bruger 4 bløde nylonstrenger i re-entrant stemning (øverste streng er stemt lyst!). <strong>Mandolinen</strong> har fire par stålstrenger stemt som en violin. På en <strong>banjo</strong> driver stolen et stramt trommeskin – noget som giver den ultradirekte, spændstige snerten.","demos":[{"label":"Ukulele (solrigt klimprekomp)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (sprød twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Verdens klimpreinstrumenter: oud, sitar & koto","tag":"Globale strengetraditioner","tagClass":"tag-lilac","range":"Ca. D2 – G5 (afhængig af tradition)","tuning":"Oud: båndløs (maqam) • Sitar: resonansstrenge","role":"Arabisk maqam-musik, indiske ragaer & klassisk japansk musik","earTip":"Oud lyder varmt, rundt og træagtig uden bånd; sitar summer med glitrende overtoner over resonansstrenge.","desc":"Den båndløse arabiske <strong>ouden</strong> er den historiske forfaren til den europæiske lutten – det glatte gribebræt åbner for kvarttoner og neutrale tertser. Den indiske <strong>sitaren</strong> har op til 13 resonansstrenge som væver en glitrende overtoneglorie, mens Japans <strong>koto</strong> knipser 13 lange silke- eller nylonstrenger over flytbare stoler.","demos":[{"label":"Oud (varm maqam-frase)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Hør anslagssted direkte: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (over gribebrættet)","text":"At slå an nær midten af strengen fremhæver grundtonen og varme lave overtoner – rundt, klokkeagtig og blødt."},{"title":"Sul ponticello (tæt ved stolen)","text":"At slå an lige ved stolen vækker høje overtoner – præcis samme tone bliver lys, metallisk, slank og skarp."}],"demos":[{"label":"Sul tasto (blødt over gribebrættet)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (lyst ved stolen)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektroniske & studioinstrumenter","subtitle":"Synthesizer-byggeklodser, FM, samplere, effekter & DAW","intro":{"tag":"Lyddesign & produktion","tagClass":"tag-sage","chip":"Elektrofonisk & digitalt","heading":"Fra fysisk resonans til at forme lydbølger direkte","body":"Akustiske instrumenter arver klangfarven sin fra tre, messing eller skin. Elektroniske instrumenter starter med rå elektriske spændinger eller digitale bølgeformer – så du kan forme præcis hvor mange overtoner som findes, hvor hurtigt en tone rammer og hvordan den udvikler sig over tid."},"items":[{"name":"Subtraktive synthesizere (analog & virtuel analog)","tag":"Oscillator + filter + envelope","tagClass":"tag-sage","range":"Hele det hørbare område (20 Hz subbas til ultradiskant)","tuning":"Volt/oktav eller MIDI (inklusive mikrotonalt)","role":"Massive basser, savtand-leads, fyldige analoge pads","earTip":"Rik, overtonetæt kerne som stryger jævnt fra mørkt og dæmpet til strålende lyst når resonansfilteret åbnes og lukkes.","desc":"<strong>1. Oscillator (VCO)</strong> lager overtonerige råbølger som <em>sagtan</em> (alle overtoner – fed &amp; strygerlignende), <em>firkant/puls</em> (firkant: kun odde overtoner, smallere puls lægger til lige – hul til nasal), eller <em>trekant/sinus</em> (ren/sub). <strong>2. Filter (VCF)</strong> former lysheden med <em>cutoff</em> og <em>resonans</em>-stryg! <strong>3. Envelope (ADSR)</strong> styrer Attack, Decay, Sustain og Release.","demos":[{"label":"Sagtan-lead (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filterbevægelse (cutoff + resonans)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Varm analog pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, wavetable- & granulærsyntese","tag":"Digitale klangverdener","tagClass":"tag-lilac","range":"Rene toner til skiftende filmiske teksturer","tuning":"Sample-præcis / mikrostembar","role":"80-talls glasklokker & elpianoer, moderne bas & lydlandskaper","earTip":"Glasagtige, klokkelignende eller metallisk glitrende overtoner som forvandler sig hurtigt i selve anslaget.","desc":"<strong>FM-syntese</strong> (legendarisk i Yamaha DX7) modulerer hastigheden til én bølgeform i lydområdet med en anden – og skaber iskolde metallklokker, sprød 80-talls elpianoer og spændstige slap-basser helt uden filter. <strong>Wavetable-synths</strong> glider sømløst gennem skiftende bølgeformer, mens <strong>granulærsynths</strong> kutter optagelse i bittesmå 10–50 ms korn og væver glitrende lydskyer.","demos":[{"label":"FM-klokker / DX7-karakter","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Svævende pad-voicing","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplere, Mellotron & trommemaskiner (808 / 909 / MPC)","tag":"Sampling & stegsekvensering","tagClass":"tag-peach","range":"Fuldt toneomfang via resampling","tuning":"Kromatisk spilbar via tangenter & pads","role":"Hip-hop, house, techno, popbeats & orkestermockups","earTip":"Du kender igen en 808-subbaslinje på den runde, dybe sinustyngden med et kort stortrommetryk helt i starten.","desc":"En <strong>sampler</strong> fanger enhver lyd fra virkeligheden – kor, vinylbreaks, fodtrin – og lægger den udover et klaviatur (foregrebet af den båndbaserede <em>Mellotronen</em>!). Klassiske trommemaskiner som Roland <em>TR-808</em> gav os ikoniske syntetiske lilletrommer, klap og koklokker – og at forlænge den dybe sinustrommen bliver lige til moderne hip-hop- og trap-subbasmelodier!","demos":[{"label":"Hør 808-subbaslinje","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effekter & klangforming (klang, delay, chorus, drive)","tag":"Rum, bevægelse & mætning","tagClass":"tag-lilac","range":"Efter ethvert signal – akustisk eller elektronisk","tuning":"Tørt / vådt blandingsforhold","role":"Rumdybde, rytmiske ekkoer & klangfarve","earTip":"Rumklang pakker tonen ind i en blød rumklangshale; delay gentager den tydelig som et rytmisk ekko.","desc":"Effekter har blevet egne instrumenter: <strong>Rumklang (reverb)</strong> simulerer ægte akustiske rum fra små stuer til enorme katedraler. <strong>Delay</strong> lager rytmiske ekkoer. <strong>Chorus &amp; phaser</strong> glitrer gennem bittesmå tids- og faseforskydninger, mens <strong>mætning / overdrive</strong> giver varm harmonisk gnist.","demos":[{"label":"Tørt signal","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Rumklang (rum)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (ekko)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuelle instrumenter & studiomix","tag":"Den moderne arbejdsbordet i studio","tagClass":"tag-sage","range":"Databaseret musikmiljø","tuning":"Tonehøjde & automatisering i realtid","role":"Komponering, arrangering, mixning & mastering","earTip":"Gode mixer føles rene og åben fordi EQ, kompression og panorering giver hver lyd sin egen tydelige plads.","desc":"En moderne <em>Digital Audio Workstation (DAW)</em> samler båndmaskiner, effektrack og hele virtuelle orkestre på én skærm. Via <strong>MIDI</strong> styrer du softwaresynths eller enorme samplebiblioteker, former frekvensrum med <strong>equalizere (EQ)</strong>, tæmmer topper med <strong>kompressorer</strong> og holder lyder levende med <strong>automatisering</strong>.","demos":[{"label":"Hør varm synth-lagdeling","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"De 4 kernebyggeklosser i enhver synthesizer","facts":[{"title":"1. Oscillator (OSC)","text":"Lager råbølgeformen (sinus, trekant, sagtan, firkant) og bestemmer tonehøjde og udgangspunktet for overtoner."},{"title":"2. Filter (VCF)","text":"Former lysheden som en mejsel: et lavpasfilter kutter diskant, mens <em>resonans</em> fremhæver grænsefrekvensen."},{"title":"3. Envelope (ADSR)","text":"Former lydstyrke eller filter over tid: <em>Attack</em> (stigning), <em>Decay</em> (fall), <em>Sustain</em> (holdeniveau) og <em>Release</em> (udklang)."},{"title":"4. LFO (modulation)","text":"En langsom, uhørbar oscillator (0,1–10 Hz) som rytmisk bevæger tonehøjde (vibrato), lydstyrke (tremolo) eller filterets grænsefrekvens."}]}},"ensembles":{"title":"Orkestre, band & ensembler","subtitle":"Hvorfor dusinvis af instrumenter sammen forbliver klare i stedet for grød","intro":{"tag":"Arrangement & frekvensrum","tagClass":"tag-peach","chip":"Klanglig arbejdsdeling","heading":"Hemmeligheden bag god instrumentering: frekvens + rolle","body":"Når 80 symfonikere eller 5 rockemusikere spiller samtidig, må hvert instrument ha sit eget <strong>frekvensfelt</strong> (bas, mellemtone, diskant) og en tydelig <strong>rytmisk eller harmonisk opgave</strong>. Hvert klassisk ensemble har vokset frem for at løse præcis det puslespillet."},"items":[{"name":"Symfoniorkesteret (~70–100 musikere)","tag":"4 klassiske familier","tagClass":"tag-peach","range":"Kontrabas-sub til piccolofløjteglans (~28 Hz – > 4 khz)","tuning":"Kammertone A4 = 440–443 Hz","role":"Enormt dynamisk spænd & orkestral farvepalet","earTip":"Et bredt, bærende strygertæppe som fundament, kronet med klare træblæserklange og strålende messinghøjdepunkter.","desc":"Hvorfor sidder over 50 strygere overfor kun 2–4 treblæsere eller messingblæsere? Fordi én trompet skærer lige gennem ti violiner! Store strygergrupper væver den varme, bærende <em>klangvævet</em>, solistiske treblæsere tegner smidige melodier, messingen rejser mægtige højdepunkter, og pauger &amp; slagtøj driver dramaet.","demos":[{"label":"Strygertæppe + messingfanfare","ensembleKey":"ens-orchestra"}]},{"name":"Kammermusik (strygekvartet & blæsekvintet)","tag":"Solistisk gennemsigtighed","tagClass":"tag-sage","range":"4–5 ligeværdige stemmer i samtale","tuning":"Ren, levende ensembleintonation","role":"Intimt sammenspil som i firestemt SATB-sang","earTip":"Hver enkelt stemme forbliver krystalklar at følge – som en nær samtale mellem fire ligeværdige partnere.","desc":"En klassisk <strong>strygekvartet</strong> (2 violiner, bratsch, cello) spejler et firestemt kor: ensartet klangfarve, knivskarp klarhed og smidig kontrapunkt. <strong>Blæsekvintetten</strong> (fløjte, obo, klarinet, fagot + valthorn!) gør det stik modsatte – fem kontrasterende stemmer bundet blødt sammen af det varme horn.","demos":[{"label":"Strygekvartet (4 stemmer bygger op)","ensembleKey":"ens-quartet"}]},{"name":"Storband & jazzcombo","tag":"Kompgruppe vs. blæserrække","tagClass":"tag-lilac","range":"Tæt jazzarrangering (blokvoicings)","tuning":"Swingfrasering & kald-og-svar","role":"Drivende walking bas & trommer under stablede blæsere","earTip":"En jævn swingpuls fra ridebækken og walking bas under stramme, synkoperede blæserstøt.","desc":"Storband deler sig rent i to: <strong>kompgruppen</strong> (trommer, kontrabas/elbas, piano, guitar) leverer uafbrudt groove, swing og akkorder, mens <strong>blæserrækken</strong> (5 saxofoner, 4 tromboner, 4 trompeter) kaster skarpe jazzvoicings (som <em>Drop-2-akkorder</em>) frem og tilbage i medrivende kald-og-svar.","demos":[{"label":"Storband (walking bas + blæserrække)","ensembleKey":"ens-bigband"}]},{"name":"Moderne pop-, rock- & funkband","tag":"Tydelige frekvensfelt","tagClass":"tag-peach","range":"Subbasgulv til vokalpræsens og luft","tuning":"Tæt sammenspil mellem stortromme & bas","role":"Stram groove, fengende hooks & tydelig vokal i fokus","earTip":"Stortromme og elbas svejser gulvet sammen, lilletrommen markerer 2 & 4, og tangenter/guitarer fylder mellemtonen med plads til vokalen.","desc":"<strong>Stortromme + basguitar (eller 808)</strong> låser sig sammen i dybbasen (40–250 Hz). <strong>Lilletromme &amp; hi-hat</strong> rammer ind rytmen. <strong>Guitarer, tangenter eller synths</strong> fylder den varme mellemtone (300 Hz – 3 khz), men trækker sig høflig lidt tilbage i versene for at give pusterum til <strong>hovedvokalen</strong> (1–4 khz).","demos":[{"label":"Bandgroove (trommer + bas + piano)","ensembleKey":"ens-rockband"}]},{"name":"Kor & vokalensemble (SATB)","tag":"Stemmer som instrument","tagClass":"tag-lilac","range":"Bas E2 til sopran C6 (SATB)","tuning":"Fleksibel ren intonation uden faste tangenter","role":"Sømløs akkordblanding, tekst & menneskelig varme","earTip":"Sømløs blanding af sopran, alt, tenor og bas – ofte renere og mere strålende a cappella end noget tangentinstrument.","desc":"Et blandet kor deler sig som en strygekvartet i fire stemmegrupper (<strong>sopran, alt, tenor, bas</strong>). Fordi menneskestemmer kan justere tonehøjden trinløst, låser rene tertser og kvinter sig svævningsfrit – en glød du hører ekstra tydelig i barbershop og a cappella.","demos":[{"label":"SATB-kor (bas → sopran)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Gyldne regler for gennemsigtig sammenspil","facts":[{"title":"Giv alle sit eget frekvensgulv","text":"Hvis bas, venstre hånd på piano og trombone alle spiller tætte akkorder under 150 Hz samtidig, bliver det grød med det samme. Gode arrangementer fordeler bas, mellemtone og diskant rent."},{"title":"Spørgsmål og svar (Call & Response)","text":"I stedet for at alle spiller uafbrudt, skifter grupperne på: mens vokalen bærer melodien, hviler blæserne – og hopper ind i pauserne."},{"title":"Scene- & stereodybde","text":"I en koncertsal sidder de svagere stryger foran mens kraftig messing og slagtøj sidder bagest; i studio spreder panorering instrumenterne til venstre, midten og højre."}]}}};
const MODES_ENCYCLOPEDIA_DA = [{"id":"lydian","name":"Lydisk","family":"major","familyLabel":"Durfamilien","brightness":"1 / 7 • Strålende & svævende","badgeClass":"badge-peach","rootLabel":"C","stammton":"4. kirketoneart af durskalaen (som c-dur fra F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Forstørret kvart (♯4, f.eks. Fis over C)","vamp":"I – II (C – D)","desc":"Den lyseste af alle syv diatoniske kirketonearter. At hæve kvarten til ♯4 fjerner den klassiske halvtonegnidningen mod stor terts – og giver lydisk sin vægtløse, drømmende, filmiske svæv.","usage":"<strong>Musikalsk brug:</strong> Stor favorit for undring, sci-fi &amp; filmmusik (John Williams <em>E.T.</em>, <em>The Simpsons</em>-temaet, Danny Elfman), udtryksfuld guitarsolo (Joe Satriani, Steve Vai) og svævende maj7(♯11)-akkorder i jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4","B4"],["D3","F#4","A4","C5"]]},{"id":"ionian","name":"Jonisk (dur)","family":"major","familyLabel":"Durfamilien","brightness":"2 / 7 • Afbalanceret & klar","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. kirketoneart – vores almindelige durskala (c-dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Ren kvart (4) + skarp ledetone (7 → 1)","vamp":"I – IV – V – I","desc":"Klassisk dur. Tritonusen mellem trin 4 og 7 klemmer sig rent ind mod grundtone og terts – og skaber umiskendelig stabilitet, klarhed og opløsning.","usage":"<strong>Musikalsk brug:</strong> Grundpilaren i vestlig funktionsharmonik, klassiske symfonier, opløftende popomkvæd og folkemelodier der klarhed og glæde står i centrum.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydisk","family":"major","familyLabel":"Durfamilien","brightness":"3 / 7 • Jordnær & drivende","badgeClass":"badge-peach","rootLabel":"C","stammton":"5. kirketoneart af durskalaen (som c-dur fra G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Lille septim (♭7, f.eks. B over C)","vamp":"I – ♭VII (C – B)","desc":"En durmodus som skifter ud den stramme klassiske ledetone med en afslappet ♭7 – og giver umiddelbart bluespræget, selvsikker rockegroove.","usage":"<strong>Musikalsk brug:</strong> Hovedmodus i klassisk rock, funk, keltisk folkemusik og reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), og førstevalget i jazz over dominantseptimakkorder (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4","Bb4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorisk","family":"minor","familyLabel":"Molfamilien","brightness":"4 / 7 • Fløjlsblød & groovy","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2. kirketoneart af durskalaen (som c-dur fra D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Hævet stor sekst i mol (♮6, f.eks. A over C)","vamp":"i – IV (Cm – F)","desc":"Midt i lyshedsspektret: lille terts og lille septim lyst op af en soulfull stor sekst (♮6). Kul, stilig, aldrig overdrevent tragisk – ren fremdrift.","usage":"<strong>Musikalsk brug:</strong> Ubestridt mester i funk, soul, modal jazz og progrock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) samt keltiske folkemelodier.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4","Bb4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Æolisk (ren mol)","family":"minor","familyLabel":"Molfamilien","brightness":"5 / 7 • Alvorlig & melankolsk","badgeClass":"badge-sage","rootLabel":"C","stammton":"6. kirketoneart af durskalaen (som c-dur fra A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Lille sekst (♭6, f.eks. As) + lille septim (♭7)","vamp":"i – ♭VI – ♭VII (Cm – A♭ – B)","desc":"Ren mol. At sænke seksten til ♭6 kun én halvtone over kvinten skaber stor patos, drama og dybt øm længsel.","usage":"<strong>Musikalsk brug:</strong> Overalt i rockeballader, pophymner i mol (Adele, <em>All Along the Watchtower</em>), R&amp;B og episke filmtrailere. I modsætning til dorisk lys ♮6 sukker ♭6 blødt ned i kvinten.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygisk","family":"minor","familyLabel":"Molfamilien","brightness":"6 / 7 • Mørk & eksotisk","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3. kirketoneart af durskalaen (som c-dur fra E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Lille sekund lige over grundtonen (♭2, f.eks. Des → C)","vamp":"i – ♭II (Cm – D♭)","desc":"At lægge en skarp halvtonegnidning lige over tonika giver umiddelbar mystik og spansk-midtøstlig præg. Denne ♭2 læner sig lige ned mod grundtonen igen.","usage":"<strong>Musikalsk brug:</strong> Sjælen i spansk flamenco (ofte med stor terts som <em>frygisk dominant</em>), heavy metal &amp; djent (Metallica), mørke trapbeats og spændingsmusik i thrillere.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrisk","family":"minor","familyLabel":"Molfamilien","brightness":"7 / 7 • Formindsket & ustabil","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7. kirketoneart af durskalaen (som c-dur fra H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Formindsket kvint (♭5, f.eks. Ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – D♭)","desc":"Den eneste diatoniske kirketonearten som mangler en stabil ren kvint over grundtonen. I stedet er selve tonikatreklangen formindsket / halvformindsket (m7♭5), fuld af uro.","usage":"<strong>Musikalsk brug:</strong> Sjældent som hel hovedtoneart (f.eks. følelsen i Björks <em>Army of Me</em>, progmetal), men uundværlig i jazz over halvformindskede akkorder (iiø7 i mol-ii–V–i-vendinger) og spændingsmusik.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonisk mol (bonusvariant)","family":"variant","familyLabel":"Molvariant","brightness":"Dramatisk • Klassisk, nyklassisk & Midtøsten","badgeClass":"badge-peach","rootLabel":"C","stammton":"Ren mol med hævet 7. trin som ledetone (♯7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♯7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Stor ledetone (7) + forstørret sekundspring (♭6 → 7, 3 halvtoner!)","vamp":"i – V7 (Cm – G7)","desc":"Kombinerer æolisk mørk ♭6 med en lys durledetone (7). Mellem dem åbner det sig et udtryksfuldt trehalvtoners spring (♭6 til 7) som straks leder tankene til barokdrama, tango eller midtøstlig ornamentik.","usage":"<strong>Musikalsk brug:</strong> Giver moltonearter en ægte dur-V7-dominant (Bach, Mozart, flamenco, nyklassisk guitar som Yngwie Malmsteen). Dens 5. kirketoneart giver <em>frygisk dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodisk mol (jazzmol)","family":"variant","familyLabel":"Molvariant","brightness":"Elegant • Film noir, moderne jazz & fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Præcis som dur, kun med lille terts (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 kombineret med hævet ♮6 og ledetone 7","vamp":"immaj7 – IV7 (Cmmaj7 – F7)","desc":"Oprindelig brugt opadgående for at jævne ud det store spring i harmonisk mol (før man gik tilbage til ren mol nedadgående). Moderne jazz beholder denne stramme hævede form begge veje som et eget harmonisk univers.","usage":"<strong>Musikalsk brug:</strong> Den grublende detektiv-film-noir-klangen (mmaj7) og moderskalaen til jazzfavoritter som lydisk dominant (4. kirketoneart) og altereret skala (7. kirketoneart).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_DA = [{"id":"key-0","group":"neutral","sigBadge":"0 fortegn","majorName":"c-dur","minorName":"a-mol","rootMidi":60,"minorMidi":57,"accidentalList":"Ingen kryds eller b-er (kun hvide tangenter)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am","instrumentTip":"Klassisk startpunkt på piano, blokfløjte & stemmeopvarmning"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"g-dur","minorName":"e-mol","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fis (ledetone til G)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em","instrumentTip":"Elsket af strygere (løse G/D/A/E-strenge) & akustisk guitar"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"d-dur","minorName":"h-mol","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fis, Cis","chords":"I D · ii Em · iii F♯m · IV G · V A · vi Hm","instrumentTip":"Brillant, festlig orkestertoneart (baroktrompeter, violin, cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"a-dur","minorName":"fis-mol","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fis, Cis, Gis","chords":"I A · ii Hm · iii C♯m · IV D · V E · vi F♯m","instrumentTip":"Åben, glødende og uanstrengt på guitar og strygere"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"e-dur","minorName":"cis-mol","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fis, Cis, Gis, Dis","chords":"I E · ii F♯m · iii G♯m · IV A · V H · vi C♯m","instrumentTip":"Typisk elguitar-, blues- og klassisk rock-toneart (dyb løs E-streng)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"h-dur (= ces-dur)","minorName":"gis-mol (= as-mol)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fis, Cis, Gis, Dis, Ais (enharmonisk ces-dur med 7♭)","chords":"I H · ii C♯m · iii D♯m · IV E · V F♯ · vi G♯m","instrumentTip":"Overraskende ergonomisk under pianofingrene fordi alle 5 sorte tangenter ligger naturlig til rette"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"fis-dur / ges-dur","minorName":"dis-mol / es-mol","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fis, Cis, Gis, Dis, Ais, Eis) eller 6♭ (B, Es, As, Des, Ges, Ces)","chords":"I F♯/G♭ · ii G♯m/A♭m · iii A♯m/Bm · IV H/C♭ · V C♯/D♭ · vi D♯m/E♭m","instrumentTip":"Ligger lige overfor c-dur i cirklen (tritonuspol!). Enharmonisk vejkryds"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"des-dur (= cis-dur)","minorName":"b-mol (= ais-mol)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: B, Es, As, Des, Ges (enharmonisk cis-dur med 7♯)","chords":"I D♭ · ii E♭m · iii Fm · IV G♭ · V A♭ · vi Bm","instrumentTip":"Elsket romantisk piano-, soul- og jazzballadetoneart (fløjlsblød under sorte tangenter)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"as-dur","minorName":"f-mol","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: B, Es, As, Des","chords":"I A♭ · ii Bm · iii Cm · IV D♭ · V E♭ · vi Fm","instrumentTip":"Stor favorit i jazzstandarder, harmoniorkester & R&B-/popballader"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"es-dur","minorName":"c-mol","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: B, Es, As","chords":"I E♭ · ii Fm · iii Gm · IV A♭ · V B · vi Cm","instrumentTip":"Heroisk symfonitoneart (Beethovens Eroica); ideel for altsaxofon & messing"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"b-dur","minorName":"g-mol","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: B, Es","chords":"I B · ii Cm · iii Dm · IV E♭ · V F · vi Gm","instrumentTip":"Hverdagstoneart i jazz, storband, brassband & B-trompeter/-klarinetter"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"f-dur","minorName":"d-mol","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: B (H sænket til B)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm","instrumentTip":"Varm, pastoral klang; behagelig beliggenhed for horn, fløjter & kor"}];
const CIRCLE_OF_FIFTHS_DA_DATA = {"C":{"sig":"0 fortegn","major":"c-dur","minor":"a-mol","enharmonic":"","acc":"Ingen kryds eller b-er (kun hvide tangenter på pianoet)","trick":"Nullpunktet kl. 12 i kvintcirklen: alle stamtonerne som reference.","vibe":"Åben og neutral: ideel at starte med, for kor og bladlæsning."},"G":{"sig":"1 kryds (♯)","major":"g-dur","minor":"e-mol","enharmonic":"","acc":"1♯: Fis (ledetone til G)","trick":"Sidste kryds (Fis) + 1 halvtone op = g-dur.","vibe":"Åben og klangrik på akustisk guitar, strygere og i folk/pop."},"D":{"sig":"2 kryds (♯)","major":"d-dur","minor":"h-mol","enharmonic":"","acc":"2♯: Fis, Cis","trick":"Sidste kryds = Cis → 1 halvtone op = d-dur.","vibe":"Strålende toneart for strygere, rock og orkester."},"A":{"sig":"3 kryds (♯)","major":"a-dur","minor":"fis-mol","enharmonic":"","acc":"3♯: Fis, Cis, Gis","trick":"Sidste kryds = Gis → 1 halvtone op = a-dur.","vibe":"Varm og lys på guitar, violin og for sang."},"E":{"sig":"4 kryds (♯)","major":"e-dur","minor":"cis-mol","enharmonic":"","acc":"4♯: Fis, Cis, Gis, Dis","trick":"Sidste kryds = Dis → 1 halvtone op = e-dur.","vibe":"Elguitarens, bluesens og den klassiske rockens hjemmebane."},"B":{"sig":"5 kryds (♯) / 7♭","major":"h-dur","minor":"gis-mol","enharmonic":"Enharmonisk: ces-dur (7♭) / as-mol","acc":"5♯: Fis, Cis, Gis, Dis, Ais","trick":"Sidste kryds = Ais → 1 halvtone op = h-dur.","vibe":"Ligger overraskende godt under fingrene på piano (bruger alle 5 sorte tangenter)."},"F#":{"sig":"6 kryds / 6 b-er","major":"fis-dur","minor":"dis- / es-mol","enharmonic":"Enharmonisk bro kl. 6: fis-dur (6♯) klinger præcis ens som ges-dur (6♭: Ges–As–B–Ces–Des–Es–F).","acc":"6♯: Fis, Cis, Gis, Dis, Ais, Eis  (eller 6♭: B, Es, As, Des, Ges, Ces)","trick":"Lige overfor c-dur (tritonuspol!): herfra er b-er ofte lettere at læse.","vibe":"Rik, glitrende klangfarve, elsket i gospel, R&B og impretionisme."},"Db":{"sig":"5 b-er (♭) / 7♯","major":"des-dur","minor":"b-mol","enharmonic":"Enharmonisk: cis-dur (7♯) / ais-mol","acc":"5♭: B, Es, As, Des, Ges","trick":"Den næst sidste b-en er Des → des-dur!","vibe":"Fløjlsblød og romantisk, elsket af jazzpianister og i ballader."},"Ab":{"sig":"4 b-er (♭)","major":"as-dur","minor":"f-mol","enharmonic":"","acc":"4♭: B, Es, As, Des","trick":"Næst sidste b = As → as-dur.","vibe":"Blød og bred: en ægte klassiker for jazzstandarder, soul og blæsere."},"Eb":{"sig":"3 b-er (♭)","major":"es-dur","minor":"c-mol","enharmonic":"","acc":"3♭: B, Es, As","trick":"Næst sidste b = Es → es-dur.","vibe":"Edel og kraftfull for messingblæsere, altsaxofon og symfoniorkester."},"Bb":{"sig":"2 b-er (♭)","major":"b-dur","minor":"g-mol","enharmonic":"","acc":"2♭: B, Es","trick":"Næst sidste b = B → b-dur.","vibe":"Hovedtonearten i storband, trompet, klarinet og moderne jazz."},"F":{"sig":"1 b (♭)","major":"f-dur","minor":"d-mol","enharmonic":"","acc":"1♭: B (H sænkes til B)","trick":"Den eneste du lærer udenad: én b ved nøglen er altid f-dur.","vibe":"Varm og pastoral, elsket af kor, horn og viseballader."}};
const CIRCLE_ROLES_DA = {"major":{"I":"Tonika","ii":"Supertonika","iii":"Mediant","IV":"Subdom.","V":"Dominant","V7":"Dom. 7","vi":"Parallelmol","vii°":"Form. ledetone"},"minor":{"i":"Moltonika","ii°":"Formindsket","III":"Parallel-dur","iv":"Molsubdom.","v":"Nat. dom.","V7":"Harm. dom. 7","VI":"Submediant","VII":"Subtonika"}};
registerKnowledgeBundle("da",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_DA,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_DA,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_DA,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_DA,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_DA,"melodyReferenceCopy":MELODY_REFERENCE_COPY_DA,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_DA,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_DA,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_DA,"solfegeSteps":SOLFEGE_STEPS_DA,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_DA,"knowledgeArticles":KNOWLEDGE_ARTICLES_DA,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_DA,"physicsOvertones":PHYSICS_OVERTONES_DA,"categoryHelpGuides":CATEGORY_HELP_GUIDES_DA,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_DA,"instrumentModules":INSTRUMENT_MODULES_DATA_DA,"modesEncyclopedia":MODES_ENCYCLOPEDIA_DA,"keysCircleData":KEYS_CIRCLE_DATA_DA},"renderers":{"arranging":renderArrangingReferenceHTML_DA,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_DA,"instrumentModule":renderInstrumentModuleHTML_DA,"intervalNamingGuide":getIntervalNamingGuideHTML_DA,"keys":renderKeysReferenceHTML_DA,"modes":renderModesReferenceHTML_DA,"notation":renderNotationReferenceHTML_DA,"physics":renderPhysicsReferenceHTML_DA,"rhythmInstruments":renderRhythmInstrumentsHTML_DA,"rhythm":renderRhythmReferenceHTML_DA,"singAndPlay":renderSingAndPlayReferenceHTML_DA,"vocals":renderVocalsReferenceHTML_DA},"circleData":CIRCLE_OF_FIFTHS_DA_DATA,"circleRoles":CIRCLE_ROLES_DA});
