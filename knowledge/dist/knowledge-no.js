// Lauscher • Wissen (no) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_NO() {
  return `
    <!-- 1. Hva er arrangering? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hva er arrangering?</span>
        <span class="k-ratio-chip">Skisse → Full partitur</span>
      </div>
      <h4>Kunsten å gjøre en musikalsk idé til et levende klangbilde</h4>
      <p>
        Hvis <strong>komposisjonen</strong> er byggetegningen til en låt (hovedmelodi, grunnleggende akkorder og tekst), er <strong>arrangering</strong> hele arkitekturen, lyssettingen, fargepaletten og regien: <em>Hvem spiller hva, når, i hvilken oktav, med hvilken rytme, dynamikk og klangfarge?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentering &amp; klangfarge</strong>
          Velge hvilke instrumenter eller stemmer som bærer hovedmelodien, basslinjen, harmoniske tepper og rytmisk puls – og hvordan klangfargene deres smelter sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spenningsbue</strong>
          Forme den følelsesmessige reisen, fra intim intro gjennom vers og før-refreng til høydepunkt, bro og outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; akkordlegging (voicing)</strong>
          Fordele toner mellom dyp bass, varm mellomtone og klar diskant, så hvert instrument får pusterom uten at det blir grumsete.
        </div>
        <div class="physics-fact-item">
          <strong>Tekstur, dialog &amp; rom</strong>
          Avgjøre når alle spiller sammen (<em>tutti</em>), når ett instrument svarer i sangpausene og når selve stillheten gir gåsehud.
        </div>
      </div>
    </article>

    <!-- 2. Formål & praktisk bruk -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Formål &amp; praksis</span>
        <span class="k-ratio-chip">Hvorfor vi arrangerer</span>
      </div>
      <h4>Hva bruker du arrangering til – og hvorfor gjør det så stor forskjell?</h4>
      <p>
        Nøyaktig den samme låten med de samme fire akkordene kan låte som en <strong>intim pianoballade</strong>, en <strong>drivende funkgroove</strong>, et <strong>firestemt a cappella-korverk</strong> eller <strong>episk orkestral filmmusikk</strong>. Arrangementet avgjør sjanger, følelsesmessig tyngde og gjennomsiktighet:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styre lytterens oppmerksomhet:</strong> Menneskeøret kan bevisst følge høyst <strong>2 til 3 musikalske elementer samtidig</strong>. Et godt arrangement skaper rom i mellomtonen for vokal eller solomelodi i stedet for å begrave dem under konkurrerende stemmer.
        </li>
        <li>
          <strong>2. Oversette følelse &amp; stil:</strong> Liggende strykerakkorder skaper varme og vidde, stramme blåserstøt gir energi, og én enkelt fingerspilt gitar gir nærhet og sårbarhet.
        </li>
        <li>
          <strong>3. Unngå lyttetretthet (lagdelingsprinsippet):</strong> Hvis alle instrumenter spiller uavbrutt fra takt 1, faller øret av etter 30 sekunder. Ved å legge til og ta bort lag del for del forblir hvert refreng og vers friskt.
        </li>
        <li>
          <strong>4. Tilpasse musikken til ekte ensembler:</strong> Enten du skriver for skoleband, strykekvartett, SATB-kor, storband eller solopiano: arrangering skreddersyr stykket til tilgjengelige instrumenter, toneomfang og utøvere.
        </li>
        <li>
          <strong>5. Bygge overganger &amp; «musikalsk lim»:</strong> Opptakter, trommefills, vandrende basslinjer, crescendoer og brå stillheter (<em>breaks</em>) binder delene sammen så hver overgang kjennes selvfølgelig.
        </li>
      </ul>
    </article>

    <!-- 3. De 4 musikalske lagene -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4-lagsmodellen</span>
        <span class="k-ratio-chip">Musikalske roller</span>
      </div>
      <h4>De 4 kjerneoppgavene i nesten ethvert arrangement</h4>
      <p>
        Enten det er popproduksjoner, jazzensembler eller orkesterpartiturer: klare arrangementer fordeler instrumentene i <strong>fire tydelige funksjonelle roller</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hovedmelodi / fokus (forgrunn):</strong> Sangstemmen eller soloinstrumentet som bærer hovedmelodien og fortellingen. Alt annet støtter denne linjen.</li>
        <li><strong>2. Fundament (bass &amp; groove):</strong> Bass (elbass, kontrabass, tuba, venstre hånd på piano) og trommer/perkusjon låser seg sammen for å forankre grunntonen og pulsen.</li>
        <li><strong>3. Harmonisk fyll &amp; komp (mellomgrunn):</strong> Strykere, korakkorder, orgel-/synthpads eller rytmiske gitar-/pianoakkorder gir harmonisk farge og varme.</li>
        <li><strong>4. Motmelodi, fills &amp; aksenter:</strong> Korte melodiske svar, motstemmer eller lyse aksenter plassert nøyaktig i pustepausene til hovedmelodien.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Enkel skisse (bare melodi &amp; grunntone)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Fullt 4-lagsarrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, voicinger & frekvensskille -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; voicinger</span>
        <span class="k-ratio-chip">Klarhet vs. grums</span>
      </div>
      <h4>Hvorfor noen arrangementer låter glassklare – og andre grumsete</h4>
      <p>
        Den vanligste feilen i arrangering er å la piano, gitar og strykere spille fulle akkorder i nøyaktig samme mellomoktav (<code>C3–C4</code>), så de maskerer hverandre og fortrenger vokalen.
      </p>
      <ul class="k-physics-list">
        <li><strong>Overtoneregelen (vidt i bassen, tett i diskanten):</strong> Under <code>C3</code> faller tette toner inn i samme kritiske bånd i øret. Tette terser eller sekunder i bassen låter grumsete og urolig (<em>Low-Interval Limit</em>). Forankre dypet med <strong>grunntoner, oktaver og kvinter</strong>, og legg terser, septimer og fargetoner (<code>9, 11, 13</code>) i mellomtonen og diskanten!</li>
        <li><strong>Tett leie vs. åpent / Drop-2-leie:</strong> Ved å flytte den nest øverste tonen i en tett firklang én oktav ned (<em>Drop-2</em>) får du umiddelbart en rik, bred, filmatisk klang for strykere, blåsere eller kor.</li>
        <li><strong>Rytmisk utfylling:</strong> Hvis to instrumenter deler register, gi dem kontrasterende rytmer – for eksempel liggende helnoter på strykere kombinert med stramme sekstendedelsslag på akustisk gitar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Grumsete: tette terser pakket sammen i bassen</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Klart: åpen studiovoicing (vid bass, fargerik topp)</button>
      </div>
    </article>

    <!-- 5. Spenning over tid: spørsmål & svar, kontrapunkt & drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamikk &amp; dialog</span>
        <span class="k-ratio-chip">Spørsmål &amp; svar • Drop</span>
      </div>
      <h4>Slik holder du et 4-minutters stykke spennende fra start til slutt</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Spørsmål &amp; svar (Call &amp; Response):</strong> Når sangstemmen avslutter en frase og har to slag pause, svarer et blåserløp, gitarmotiv eller pianofill akkurat i det åpne rommet – slik blir akkompagnement en samtale.
        </li>
        <li>
          <strong>Motbevegelse &amp; motmelodi:</strong> En sterk motmelodi går i <em>motsatt retning</em> av hovedmelodien (stiger når vokalen synker) eller beveger seg mens hovedmelodien holder en lang tone.
        </li>
        <li>
          <strong>Kraft gjennom utelatelse («Drop»):</strong> Ofte oppstår den sterkeste følelsesmessige effekten ikke ved å legge på fem ekstra spor, men ved å <strong>plutselig ta bort nesten alt</strong> (for eksempel én takt med bare vokal og bass eller basstromme), før hele ensemblet slår inn igjen.
        </li>
        <li>
          <strong>Oktavåpning i refrenget:</strong> Å doble melodien én oktav høyere mens bassen synker én oktav lavere, trekker klangbildet åpent både oppover og nedover.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Spørsmål &amp; svar (melodi spør, komp svarer)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt i motbevegelse (stemmer går fra hverandre)</button>
      </div>
    </article>

    <!-- 6. Reharmonisering & 5-punkts sjekkliste -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; sjekkliste</span>
        <span class="k-ratio-chip">Nytt lys på samme toner</span>
      </div>
      <h4>Endre stemningen uten å forandre én eneste tone i melodien</h4>
      <p>
        En av de mest uttrykksfulle teknikkene i arrangering er <strong>reharmonisering</strong>: melodien forblir 100 % uendret mens du bytter ut akkordene under – for eksempel en enkel <code>C-dur (I)</code> med en varm <code>Fmaj7 (IVmaj7)</code>, en bittersøt <code>Fm6 (iv6)</code> eller en rik <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) over enkle treklanger (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Nøyaktig samme melodi filmatisk reharmonisert</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5-spørsmåls sjekkliste for dine egne arrangementer:</strong></div>
        <div>1. <strong>Hvem står i rampelyset akkurat nå?</strong> Bare ett element bør kreve hovedrollen om gangen.</div>
        <div>2. <strong>Hvor er pusterommene?</strong> Plasser fills og motstemmer i pausene til hovedmelodien.</div>
        <div>3. <strong>Er bassen ryddig?</strong> Unngå tette terser under <code>C3</code> – forankre bassen med grunntoner, kvinter og oktaver.</div>
        <div>4. <strong>Hører du straks forskjellen mellom vers og refreng?</strong> Varier registerbredde, rytmisk tetthet og antall instrumenter.</div>
        <div>5. <strong>Mute-testen:</strong> Slå av ett spor et øyeblikk. Hvis låten ikke savner det, gi stemmen en tydelig egen rolle – eller våg å droppe den!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Til ensembler &amp; orkestre →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Til kadenser &amp; harmoni →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Til akustikk &amp; overtoner →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_NO() {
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
}
function renderInstrumentModuleHTML_NO(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_NO[refKey];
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
        <span class="k-card-tag tag-lilac">Teknikk &amp; lyttetips</span>
        <span class="k-ratio-chip">Fordypning</span>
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
function getIntervalNamingGuideHTML_NO() {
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
          <h4>Slik fungerer intervallsymbolene (bokstav + tall)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Hver intervallforkortelse samler to opplysninger i to tegn: <strong>tallet</strong> teller skalatrinn, mens <strong>forbokstaven</strong> angir den nøyaktige størrelsen i halvtoner.</p>
        <ul class="k-physics-list">
          <li><strong>1. Tallet (<code>1</code>–<code>9</code>) teller skalatrinn:</strong> Fra <code>1</code> = prim (samme tone), <code>2</code> = sekund, <code>3</code> = ters, <code>4</code> = kvart, <code>5</code> = kvint, <code>6</code> = sekst, <code>7</code> = septim, <code>8</code> = oktav til <code>9</code> = none.</li>
          <li><strong>2. Rene intervaller (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> og <code>P8</code> finnes bare i én ren form – åpne, stabile frekvensforhold uten oppdeling i stor og liten.</li>
          <li><strong>3. Store &amp; små par (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Disse fem størrelsene finnes i to varianter som skiller seg med <strong>1 halvtone</strong>:<br>
            – <strong>Internasjonalt (<code>P / M / m</code>):</strong> stor bokstav <strong><code>M</code></strong> (<em>Major</em> = stor) angir det videre, lysere intervallet; liten bokstav <strong><code>m</code></strong> (<em>minor</em> = liten) ligger 1 halvtone tettere (f.eks. <code>M3</code> vs. <code>m3</code>). Store og små bokstaver er avgjørende her!<br>
            – <strong>Tysk (<code>P / G / k</code>):</strong> stor bokstav <strong><code>G</code></strong> (<em>Groß</em> = stor) vs. liten bokstav <strong><code>k</code></strong> (<em>klein</em>, f.eks. <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Deler oktaven nøyaktig på midten ved <strong>6 halvtoner</strong>, midt mellom <code>P4</code> og <code>P5</code> (forstørret kvart / forminsket kvint).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktive symboler:</strong> Sekunder: <code>${sym("m2")}</code> (1 HT) vs. <code>${sym("M2")}</code> (2 HT) · Terser: <code>${sym("m3")}</code> (3 HT) vs. <code>${sym("M3")}</code> (4 HT)</div>
          <div><strong>Tilpass:</strong> Bytt når som helst mellom <strong>Tysk (P / G / k)</strong> og <strong>Internasjonalt (P / M / m)</strong> under <strong>Innstillinger → Musikalsk skrivemåte → Intervallnavn</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_NO(circleFilter = "all") {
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
}
function renderModesReferenceHTML_NO(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_NO
    : MODES_ENCYCLOPEDIA_NO.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Kjerneprinsipp</span>
        <span class="k-ratio-chip">To måter å sammenligne på</span>
      </div>
      <h4>Hva er egentlig modi (kirketonearter)?</h4>
      <p>
        En <strong>modus</strong> oppstår når du bruker nøyaktig det samme toneforrådet, men velger en annen tone som hvilepunkt og <strong>hjem (tonika)</strong>. Holder du deg utelukkende til de hvite pianotangentene (tonene i C-dur), gir hver starttone sitt eget mønster av hel- og halvtoner: start på <code>D</code> for <em>dorisk</em>, <code>E</code> for <em>frygisk</em>, <code>F</code> for <em>lydisk</em>, <code>G</code> for <em>miksolydisk</em>, <code>A</code> for <em>eolisk</em> eller <code>H</code> for <em>lokrisk</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Samme tangenter (relativ)</h5>
          <p>Nyttig for oversikt på klaviaturet: «D-dorisk bruker nøyaktig de samme tangentene som C-dur.» For øret kan det være vrient i starten, fordi C hele tiden prøver å høres ut som hjemme.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Samme grunntone (variant)</h5>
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
}
function renderNotationReferenceHTML_NO() {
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
        <span class="k-card-tag tag-peach">1. 5-linjers notesystem</span>
        <span class="k-ratio-chip">Linjer &amp; mellomrom</span>
      </div>
      <h4>Hvordan tonehøyde &amp; tid festes på papiret</h4>
      <p>
        Standardnotasjon fungerer som en musikalsk graf: den <strong>loddrette aksen</strong> viser tonehøyden (høyere på siden = høyere frekvens, lavere = dypere tone), mens den <strong>vannrette aksen</strong> går gjennom tiden fra venstre mot høyre.
      </p>
      <ul class="k-physics-list">
        <li><strong>Tell alltid nedenfra og opp:</strong> Hvert notesystem har <strong>5 linjer</strong> (linje 1 nederst til linje 5 øverst) med <strong>4 mellomrom</strong> imellom.</li>
        <li><strong>Annenhver linje – mellomrom – linje:</strong> Fra hver linje til nærmeste mellomrom går du nøyaktig <strong>én stamtone</strong> opp eller ned (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Hvorfor nøkler finnes:</strong> Alene har ikke fem linjer tonenavn ennå – <strong>nøkkelen</strong> låser ett tydelig ankerpunkt til en bestemt linje, så alle omliggende toner faller på plass med én gang.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Tonenavn &amp; oktaver</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Hvilken C? Oktavnumre, enstrøken C &amp; c'</h4>
      <p>
        De sju stamtonene <code>C D E F G A H</code> gjentar seg over hele klaviaturet. En enkelt bokstav forteller altså bare <em>hvilken</em> tangent i mønsteret som menes – ikke <em>hvor</em> den ligger. Med oktavtallet peker du ut nøyaktig én tangent: <code>C4</code> er ikke bare en C, det er enstrøken C (c').
      </p>
      <ul class="k-physics-list">
        <li><strong>Hver oktav starter på C:</strong> Hvert oktavnummer går fra <code>C</code> til og med <code>H</code> (internasjonalt <code>B</code>) og hopper først opp ved neste C. Derfor ligger <code>H3</code> rett <em>under</em> <code>C4</code>, ikke over.</li>
        <li><strong>Vitenskapelig tonenotasjon:</strong> Enstrøken C er <code>C4</code> og kammertonen A er <code>A4</code> = 440 Hz. Én oktav høyere er <code>C5</code>, én oktav lavere <code>C3</code>. Pianoet går fra <code>A0</code> til <code>C8</code>.</li>
        <li><strong>Helmholtz-notasjon (norsk/tysk og eldre fagbøker):</strong> Store bokstaver mot små bokstaver med strøktegn. <code>C</code> (stor oktav) = C2, <code>c</code> (lille oktav) = C3, <code>c'</code> (enstrøken oktav) = C4, <code>c''</code> (tostrøken) = C5, <code>c'''</code> (trestrøken) = C6. Under stor oktav kommer <code>C₁</code> (kontra, = C1) og <code>C₂</code> (subkontra, = C0).</li>
        <li><strong>Hvorfor store og små bokstaver?</strong> Navnene stammer fra gammel tysk orgeltabulatur: dype toner ble skrevet med store bokstaver, lysere med små, og hver nye oktav fikk et strøk over bokstaven – derav «enstrøken», «tostrøken» osv. Huskeregel for små bokstaver: antall strøk + 3 = oktavnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bassnøkkel: C2, C3, C4</h5>
          <p>Tre C-er med én oktavs avstand: <code>C2</code> på 2. hjelpelinje under, <code>C3</code> i 2. mellomrom og <code>C4</code> på 1. hjelpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Diskantnøkkel: C4, C5, C6</h5>
          <p>Diskantnøkkelen fortsetter videre: <code>C4</code> på 1. hjelpelinje under, <code>C5</code> i 3. mellomrom og <code>C6</code> på 2. hjelpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle oktavene på pianoet samlet:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (subkontra, <code>C₂ – H₂</code>): bare de tre dypeste pianotangentene, fra <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oktav 1</strong> (kontra, <code>C₁ – H₁</code>): de dypeste basstonene, f.eks. dype <code>E1</code> på kontrabass og elbass (41 Hz).</li>
        <li><strong>Oktav 2</strong> (stor, <code>C – H</code>): f.eks. C-strengen på cello og dype <code>E2</code> på gitar.</li>
        <li><strong>Oktav 3</strong> (lille, <code>c – h</code>): kjerneområdet for mannsstemmer; laveste tone på fiolin er <code>G3</code>.</li>
        <li><strong>Oktav 4</strong> (enstrøken, <code>c' – h'</code>): enstrøken C og kammertonen <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (tostrøken, <code>c'' – h''</code>): lyse kvinnestemmer, tverrfløyte og fiolin.</li>
        <li><strong>Oktav 6</strong> (trestrøken, <code>c''' – h'''</code>): pikkolo og høyeste soprantoner – Nattens dronning synger opp til <code>F6</code>.</li>
        <li><strong>Oktav 7</strong> (firstrøken, <code>c'''' – h''''</code>), etterfulgt av bare <code>C8</code>, den lyseste pianotangenten.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>I denne appen:</strong> Etikettene under notene følger valget ditt for «Tonenavn» i innstillingene: «Norsk» viser <code>c'</code>, <code>fiss''</code>, <code>H</code>; «Internasjonalt» viser <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Merk ved keyboards &amp; DAW-er:</strong> Noen programmer og instrumenter (f.eks. Ableton Live eller Yamaha-keyboards) kaller enstrøken C for <code>C3</code> i stedet for <code>C4</code>. MIDI-nummeret er alltid entydig: enstrøken C er alltid note 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. De 3 hovednøklene (pluss spesialnøkler)</span>
        <span class="k-ratio-chip">Diskant • Bass • Alt</span>
      </div>
      <h4>Tre vinduer mot det samme klaviaturet</h4>
      <p>
        Den glødende oransje linjen markerer <strong>ankertonen</strong> til hver nøkkel. Fest det ene holdepunktet i minnet, så leser du raskt alle andre linjer og mellomrom.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Diskantnøkkel (G-nøkkel)</h5>
          <p>Midtspiralen slynger seg rundt <strong>2. linje nedenfra = g' (G4)</strong>. Standard for sang (sopran/alt), fiolin, fløyte, trompet, gitar og høyre hånd på piano.</p>
          <p><strong>Huskeregler (nedenfra → opp):</strong> Linjer <em>E4 – G4 – H4 – D5 – F5</em> («En God Hund Drikker Friskt»); mellomrom danner <em>F4 – A4 – C5 – E5</em> («FACE»).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hør ankertone G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bassnøkkel (F-nøkkel)</h5>
          <p>De to prikkene rammer inn <strong>4. linje nedenfra = f (F3)</strong>. Uunnværlig for venstre hånd på piano, cello, kontrabass, elbass, trombone, fagott og dype stemmer.</p>
          <p><strong>Huskeregler (nedenfra → opp):</strong> Linjer <em>G2 – H2 – D3 – F3 – A3</em> («Gode Hunder Danser For Alle»); mellomrom <em>A2 – C3 – E3 – G3</em> («Alle Cellister Elsker Grøt»).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hør ankertone F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altnøkkel (C-nøkkel)</h5>
          <p>Midtspissen peker rett på <strong>3. linje (midt i systemet) = enstrøken C (c' / C4)</strong>. Hverdagsnøkkelen for bratsj og klassiske vokal- eller ensemblepartiturer.</p>
          <p><strong>Symmetritriks:</strong> Med <code>C4</code> midt på gir steg oppover <em>E4</em> (linje 4) &amp; <em>G4</em> (linje 5), og steg nedover <em>A3</em> (linje 2) &amp; <em>F3</em> (linje 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hør ankertone C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Den samme enstrøken C (C4) binder alle tre nøklene sammen:</strong> I <strong>diskantnøkkel</strong> hviler C4 på 1. hjelpelinje <em>under</em>; i <strong>altnøkkel</strong> sitter den midt på <em>(linje 3)</em>; og i <strong>bassnøkkel</strong> svever den på 1. hjelpelinje <em>over</em>!</div>
        <div><strong>Spesialnøkler (blikk fremover):</strong> <strong>Tenornøkkelen</strong> flytter den samme C-nøkkelen opp til 4. linje for høye cello-, fagott- og trombonepartier, mens oktavnøkler (diskantnøkkel med et lite 8-tall under eller over) transponerer gitar eller pikkolo én oktav uten virvar av hjelpelinjer.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Lese opptil 3 hjelpelinjer</span>
        <span class="k-ratio-chip">±3 hjelpelinjer</span>
      </div>
      <h4>Lese over og under systemet uten å telle sakte</h4>
      <p>
        Når toner stiger over linje 5 eller dykker under linje 1, forlenger korte vannrette streker – kalt <strong>hjelpelinjer</strong> – notesystemet bare for disse tonene. Denne treneren dekker opptil <strong>3 hjelpelinjer i begge retninger</strong> – kjerneområdet du møter i ekte orkester-, band- og pianonoter.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Diskantnøkkel: ±3 hjelpelinjer</h5>
          <p>Til venstre: 3., 2. &amp; 1. hjelpelinje under (<code>F3 – A3 – C4</code>); i midten: 3. linje <code>H4</code>; til høyre: 1., 2. &amp; 3. hjelpelinje over (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bassnøkkel: dybde &amp; høye passasjer</h5>
          <p>Under systemet: 3 hjelpelinjer når via <code>E2 – C2</code> helt ned til dype <code>A1</code>; over systemet: opp forbi enstrøken C (<code>C4</code>) til <code>E4</code> og <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Lær deg 2 anker-«bøyer» utenfor systemet:</strong> I stedet for å telle hver strek fra null hver gang, lær 1. &amp; 2. hjelpelinje utenat (f.eks. <code>C4</code> &amp; <code>A3</code> under diskantnøkkelen; <code>A5</code> &amp; <code>C6</code> over) og les nabotonene direkte derfra.</li>
        <li><strong>Se etter sprang fra linje til linje og mellomrom til mellomrom:</strong> Å hoppe rett fra én hjelpelinje til neste spenner alltid over en <strong>ters</strong> (akkurat som når man stabler treklanger!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Fortegn &amp; notasjonssystemer</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Svarte tangenter, enharmonikk &amp; nordisk vs. internasjonal skrivemåte</h4>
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
            <li><strong>Kryss (<code>♯</code>):</strong> Hever tonen med <strong>1 halvtone</strong> (én tangent mot høyre). <code>F</code> blir <code>F♯</code> (Fiss).</li>
            <li><strong>B-fortegn (<code>♭</code>):</strong> Senker tonen med <strong>1 halvtone</strong> (én tangent mot venstre). <code>G</code> blir <code>G♭</code> (Gess).</li>
            <li><strong>Enharmonisk forveksling:</strong> På pianoet klinger <code>F♯</code> og <code>G♭</code> på nøyaktig samme tangent – skrivemåten på papiret viser hvilken retning harmonien løser seg opp i.</li>
            <li><strong>Nordisk/tysk vs. internasjonalt:</strong> I norsk og tysk tradisjon heter stamtonen <strong>H</strong>, mens senket H heter <strong>B</strong> (internasjonalt kalles disse <code>B</code> og <code>B♭</code>)! Du kan bytte mellom begge systemene når som helst under <em>Innstillinger</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Faste fortegn &amp; bladlesing</span>
        <span class="k-ratio-chip">Faste ♯/♭ + ♮</span>
      </div>
      <h4>Når fortegn styrer hele notesystemet</h4>
      <p>
        I stedet for å trykke <code>♯</code> eller <code>♭</code> foran hver note står faste fortegn rett <strong>ved nøkkelen</strong> og endrer automatisk disse tonene i <strong>hver oktav</strong>, helt til et oppløsningstegn (<code>♮</code>) opphever det.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Krysstonearter (rekkefølge: Fiss – Ciss – Giss – Diss – Aiss – Eiss)</h5>
          <p>I <strong>D-dur (2♯)</strong> klinger hver notert <code>F</code> som <code>Fiss</code> og hver <code>C</code> som <code>Ciss</code> – bare oppløsningstegnet <code>♮</code> foran den tredje noten henter tilbake den hvite tangenten <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>B-tonearter (rekkefølge: B – Ess – Ass – Dess – Gess – Cess)</h5>
          <p>I <strong>Ess-dur (E♭, 3♭)</strong> styrer <code>B</code>, <code>Ess</code> og <code>Ass</code> notesystemet fra starten og senker hver tilhørende linje eller mellomrom til et oppløsningstegn (<code>♮</code>) opphever det.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hvordan lyd &amp; toner oppstår</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Fra vibrerende luft til en sinusbølge</h4>
      <p>
        Slå an en gitarstreng eller begynn å nynne, og noe vibrerer lynraskt frem og tilbake. Disse små svingningene dytter på luftpartiklene rundt seg – og sender en trykkbølge gjennom rommet i omtrent <strong>343 meter i sekundet</strong>. Så snart bølgen når øret ditt, vibrerer trommehinnen i nøyaktig samme takt, og hjernen gjør det til musikk.
      </p>
      <p>
        Tenk deg en huske som svinger jevnt og mykt frem og tilbake: hvis du tegner den rolige opp-og-ned-bevegelsen over tid, får du en <strong>sinusbølge</strong> (<em>sinuskurve</em>). Den er den reneste byggeklossen i naturen – bare <strong>én enkelt frekvens</strong> uten noe ekstra. Ekte instrumenter vibrerer derimot langt mer sammensatt fordi de blander mange ekstra bølger samtidig.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Ren sinusbølge (1 frekvens)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Myk S-form uten skarpe kanter – låter klart og nøytralt, som en stemmegaffel eller myk plystring.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Ekte tone (grunntone + overtoner)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Flere sinusbølger stables oppå hverandre. Toppene og dalene gir hvert instrument sin egen karakteristiske klang.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Hastighet</strong>
          <span><code>65 Hz</code> (dyp <code>C2</code>) svinger 65 ganger i sekundet – en fysisk luftbølge på <strong>5,24 meter</strong>! <code>440 Hz</code> (<code>A4</code>) krymper til bare <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = Dobbel hastighet</strong>
          <span>Øret følger forhold, ikke løse Hz-tall: spranget fra <code>220 → 440 Hz</code> (+220 Hz) og <code>440 → 880 Hz</code> (+440 Hz) låter nøyaktig like stort – begge er 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volum</strong>
          <span>Hvor kraftig bølgen skyver frem og tilbake (desibel, dB) bestemmer lydstyrken uten å endre tonehøyden.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Bølgeform = Klangfarge</strong>
          <span>Myk bølge = rund og fløyteaktig. Kantete bølge = skarp og lys som en trompet eller vrengt gitar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Lytt med – oktavsprang &amp; bølgeformer på C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Ren sinusbølge</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trekant (mykere)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sagtann (skarp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspekteret</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klang-fingeravtrykk: hva skjuler seg egentlig i én tone?</h4>
      <p>
        Når et piano og en gitar spiller nøyaktig samme <code>C4</code>, hører du forskjellen på brøkdelen av et sekund – selv om grunntonen er identisk! Hemmeligheten er <strong>frekvensspekteret</strong>: hver ekte tone består av en hel bukett sinusbølger som klinger samtidig.
      </p>
      <p>
        Se på et spekter (som en EQ-graf i musikkappen din) som et røntgenbilde av lyd: helt til venstre står grunntonen (<code>1×</code>), og til høyre strekker de raskere overtonene seg utover (<code>2×</code> til <code>10×</code>). Velg en klang under for å se og høre oppskriften:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinustone:</strong> Bare én enslig søyle ved 1× – null overtoner. Låter krystallrent, nesten sterilt, uten høyere frekvenser som farger klangen.">▶ Sinusbølge (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Sterk grunntone støttet av runde nedre overtoner som fader mykt ut oppover – det gir pianoet sin fyldige, varme klang.">▶ Pianosample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitar (sample):</strong> Klimprede strenger sender merkbart mer energi inn i de midtre og øvre søylene – der kommer den lyse kanten og plekteranslaget fra.">▶ Gitarsample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strykere (sample):</strong> Buen holder selv høye overtoner (6×–10×) i stadig bevegelse – noe som gir en silkemyk glans som bærer lett gjennom en miks.">▶ Strykersample (C4)</button>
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
          <strong>Ren sinustone:</strong> Bare én enslig søyle ved 1× – null overtoner. Låter krystallrent, nesten sterilt, uten høyere frekvenser som farger klangen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; bass (20 – 250 Hz)</strong>
          <span>Basstrommer, basslinjer, det dype fundamentet. Lange bølger du ofte kjenner i brystet før du bevisst analyserer dem.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mellomtone &amp; varme (250 Hz – 2 kHz)</strong>
          <span>Vokal, pianoklang, gitarakkorder. Dette området gir fylde – presser du for mye, låter det raskt boksaktig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presens &amp; skarphet (2 – 6 kHz)</strong>
          <span>Konsonanter («T», «K»), plekterklikk, snerten i en skarptromme. Menneskeøret er ekstra følsomt her.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 kHz)</strong>
          <span>Cymbalsus, pust i vokal, fin gnist helt opp til den øvre grensen for menneskelig hørsel.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktiv bølgelab</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pause bølge</button>
      </div>
      <h4>Se direkte hvordan to bølger smelter sammen</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Stiplede linjer markerer <strong>1 hel svingning av grunntonen (grønn)</strong>. Under står <strong>2. tone (oransje)</strong> – og spor 3 nederst tegner i sanntid den <strong>sammensatte bølgen</strong>, akkurat slik den treffer trommehinnen din.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_NO["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Stor ters (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Liten ters (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Stor sekst (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Liten sekund (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Naturens innebygde skala</span>
        <span class="k-ratio-chip">1× til 12× grunntone</span>
      </div>
      <h4>Stående bølger &amp; den harmoniske overtonerekken (1.–12.)</h4>
      <p>
        Hold en gitarstreng fast i begge ender og slå den an: endene må stå stille, så strengen svinger både som én stor bue OG deler seg samtidig i halvdeler (2× så raskt), tredeler (3×), fjerdedeler (4×)… Det betyr at én enkelt tone i smug inneholder en hel stige av overtoner!
      </p>
      <p>
        Trykk på brikkene under! Legg merke til de lilla merkede tonene <strong>7</strong> og <strong>11</strong> (den klassiske «alpehorn-fa»): de ligger rett <em>mellom</em> pianotangentene – rå, naturlige overtoner.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_NO.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Deltone #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Hvorfor dur låter så stødig:</strong> Overtonene <strong>4 : 5 : 6</strong> danner nederst helt av seg selv en klar durakkord. En ren mollakkord gjemmer seg først mye høyere oppe ved <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_NO.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hele rekken (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durkjerne (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollkjerne (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustisk svevning</span>
        <span class="k-ratio-chip">Forskjell i Hz = pulser/s</span>
      </div>
      <h4>Vuggende bølger: stemme strenger på gehør</h4>
      <p>
        Spill to strenger som er nesten likt stemt, så faller bølgetoppene sammen et øyeblikk (dobbelt utslag, altså sterkere) før de motvirker hverandre (svakere). Den langsomme «wah-wah-wah»-pulseringen kalles <strong>svevning</strong>. Antall pulser i sekundet er lik den nøyaktige <strong>Hz-forskjellen</strong> mellom tonene – så snart de stemmer rent, forsvinner svevningen!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Fjellstø)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulser/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Rask blaffring)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Rå gnisning)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stemming &amp; pianokompromisset</span>
        <span class="k-ratio-chip">+23,5 cent forskjell</span>
      </div>
      <h4>Hvorfor ikke ett eneste piano på jorda er «helt rent»</h4>
      <p>
        Et merkelig lune i matematikken: stabler du 12 matematisk rene kvinter (3:2) etter hverandre, skyter du forbi 7 rene oktaver med omtrent <strong>23,5 cent</strong>! Stemmer du et piano strengt rent for C-dur, låter fjerne tonearter som Fiss-dur smertefullt surt.
      </p>
      <p>
        Den smarte løsningen bak moderne musikk er <strong>likesvevende temperatur</strong>: oktaven deles i 12 helt like små steg. Nå fungerer hver låt i alle tonearter – selv om den store tersen (C–E) på pianoet ligger <strong>14 cent høyere</strong> enn i ren naturstemming. Sammenlign teoretisk ren stemming med ekte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren naturstemming (5:4)</h5>
          <p>Ingen svevning – smelter mykt sammen, men fungerer ikke rent i alle tonearter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren ters (5:4 · Stabil)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / likesvevende (+14 ct)</h5>
          <p>Ekte studiopianosamples: lett skimmer – rent spillbar i alle 12 tonearter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoters (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C-dur (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_NO(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_NO
    : RHYTHM_INSTRUMENTS_DATA_NO.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Hvordan perkusjon deler én groove (frekvensfordeling):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Hvert instrument tar sitt eget klangområde så grooven forblir stram: <strong>Kick</strong> i dypbassen, <strong>Skarptromme</strong> kraftfullt i mellomtonen, <strong>Hi-hat &amp; shaker</strong> glitrende i diskanten.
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
function renderRhythmReferenceHTML_NO() {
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
}
function renderSingAndPlayReferenceHTML_NO() {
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
}
function renderVocalsReferenceHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Menneskestemmen</span>
        <span class="k-ratio-chip">Det første instrumentet</span>
      </div>
      <h4>Hvordan menneskestemmen lager lyd</h4>
      <p>Stemmen din samler tre mekanisk-akustiske systemer i ett levende instrument. I motsetning til en gitar eller fløyte endrer «resonanskassen» form på millisekunder – og former samtidig tonehøyde, volum, overtonerikdom samt vokaler og konsonanter.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Kraftkilden (pust &amp; pustestøtte)</strong>
          Når du puster inn, senker <em>mellomgulvet</em> seg mykt for å gi plass til lungene. Under sang styrer mage- og ribbeinsmusklene et jevnt <em>subglottisk lufttrykk</em> («pustestøtte») i stedet for å klemme igjen halsen.
        </div>
        <div class="physics-fact-item">
          <strong>2. Svingningskilden (strupehode &amp; stemmebånd)</strong>
          Inni strupehodet spennes to elastiske <em>stemmebånd</em>. Luftstrømmen trekker dem mykt sammen og åpner dem i pulser (100–1 000 ganger i sekundet via <em>Bernoulli-effekten</em>), noe som skaper en rå, overtonerik grunnklang.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatoren (ansatsrør &amp; formanter)</strong>
          Svelg, munn- og nesehule filtrerer denne grunnklangen. Ved å flytte tunge, kjeve, lepper og bløt gane forskyves akustiske resonanstopper kalt <em>formanter</em> – slik blir en varm «O» til en lys «I».
        </div>
        <div class="physics-fact-item">
          <strong>4. Sangerformanten (~3 000 Hz)</strong>
          Ved å utvide nedre del av svelget samler skolerte klassiske sangere ekstra akustisk energi rundt 2,8–3,2 kHz – akkurat der et orkesters spekter faller – så én uforsterket operastemme bærer uanstrengt over 80 instrumenter!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hør korakkord på vokaler</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registre &amp; teknikker</span>
        <span class="k-ratio-chip">Stemmefarger</span>
      </div>
      <h4>Stemmeregistre &amp; sangteknikker</h4>
      <p>Avhengig av hvilke muskler i strupehodet som jobber, og om hele stemmebåndsmassen svinger eller bare de tynne ytterkantene, forvandler stemmen seg fullstendig:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bryststemme (modalt register, M1)</strong>
          Hele muskelmassen i stemmebåndene svinger med. Det gir en varm, kraftfull, overtonerik klang – vårt naturlige taleregister og den stødige basen i dypt og midtre leie.
        </div>
        <div class="physics-fact-item">
          <strong>Hodestemme &amp; falsett (M2)</strong>
          Stemmebåndene strekkes og blir tynnere, så mest de fine ytterkantene svinger. Det gir en lettere, fløyteaktig, svevende klang (en sammenhengende lyrisk hodestemme eller en tydelig luftig <em>falsett</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Blandingsstemme (Mix / Voix mixte)</strong>
          Bygger en smidig bro over den vokale <em>passaggio</em> (registerovergangen). Balansert muskelbruk holder klangfargen sammenhengende fra bunn til topp uten brått knekk.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musikal, gospel)</strong>
          Tar med seg bryststemmens kraftfulle fylde opp i høyden med energisk pustestøtte og klar vokalforming – en direkte, sterk klang, vanligvis opp til rundt D5–F5 (kvinner) eller A4–C5 (menn).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          En avspent, naturlig periodisk svingning i tonehøyde og volum rundt 5–7 Hz. Gir varme til lange toner og hjelper en solostemme å skille seg klart ut i et ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; overtonesang</strong>
          Jazz-<em>scat</em> etterligner blåsersoloer med rytmiske stavelser («shoo-be-doo»). I <em>overtonesang (strupesang)</em> forsterker en presis tungeposisjon én enkelt overtone over en grunntone, så to toner klinger samtidig!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Korsats (SATB)</span>
        <span class="k-ratio-chip">Stemmegrupper &amp; stemmeomfang</span>
      </div>
      <h4>I koret: SATB-stemmegrupper &amp; stemmeomfang</h4>
      <p>Blandede kor verden over følger <strong>SATB</strong>-inndelingen – oppkalt ovenfra og ned etter de fire hovedstemmene. Store symfoniske kor deler ofte hver stemme videre i Divisi I (høyere) og II (lavere), som gir åtte stemmer: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Vanlig omfang C4–C6</strong>
          Den lyseste kvinne- eller barnestemmen. Bærer oftest hovedmelodien, de øverste harmoniene og gir akkordene krystallklar glans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Vanlig omfang F3–E5</strong>
          Den dypere kvinnestemmen (eller kontratenorstemme). Skaper varme mellomstemmer (terser, septimer, rike forholdninger) tett under melodien.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Vanlig omfang C3–A4</strong>
          Den lyse mannsstemmen (ofte notert i diskantnøkkel, klingende én oktav lavere!). Binder over- og understemmer sammen med lyriske motmelodier eller strålende høye toner.
        </div>
        <div class="physics-fact-item">
          <strong>Bass (B) • Vanlig omfang E2–E4</strong>
          Den dypeste mannsstemmen og det akustiske fundamentet i koret. Bassene legger den harmoniske grunntonen – når bassene sitter rent, faller resten av akkorden på plass av seg selv.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton &amp; kontratenor</strong>
          Tre viktige mellomstemmer: <em>mezzo</em> (A3–A5, rik bro mellom sopran og alt), <em>baryton</em> (G2–G4, den vanligste mannsstemmen) og <em>kontratenor</em> (mannlig altleie med skolert falsett-/hoderesonans).
        </div>
        <div class="physics-fact-item">
          <strong>Andre ensembleformer</strong>
          <em>Dame- og barnekor (SSAA)</em> og <em>mannskor (TTBB / barbershop)</em> stabler stemmer i tette harmonier fulle av overtoneklang. Moderne <em>a cappella-grupper</em> legger til vokalperkusjon (beatboxing) i stedet for trommesett.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Omfang sopran</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Omfang alt</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Omfang tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament bass</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonasjon &amp; lytting</span>
        <span class="k-ratio-chip">Ren stemming</span>
      </div>
      <h4>Hvorfor et a cappella-kor kan låte renere enn et piano</h4>
      <p>Pianoer er stemt i <strong>12-toners likesvevende stemming</strong>: de store tersene ligger omtrent 14 cent for høyt (nesten en sjuendedels halvtone) for at alle tolv tonearter skal fungere. Sangere er ikke låst til faste bånd eller hammere.</p>
      <p>Uten akkompagnement tilpasser gode korstemmer seg intuitivt til rene <strong>naturstemte frekvensforhold</strong> (2:1 ren oktav, 3:2 ren kvint, 5:4 stor ters). Så snart en stor ters klikker på plass uten svevning, forsterker felles overtoner hverandre – og hele akkorden blomstrer plutselig fyldigere og klarere opp («barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Bygg opp stemme for stemme (bass → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Fullt SATB-korakkord</button>
        <button class="btn-tool" data-open-warmup="true">▶ Åpne 5-min. stemmeoppvarming</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_NO = [{"key":"P1","symbol":"P1","name":"Ren prim","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 betyr at begge tonene svinger i nøyaktig samme hastighet. Mens tone 1 fullfører én svingning, fullfører tone 2 én svingning – det er nøyaktig samme tonehøyde.","category":"pure","mood":"Full sammensmelting, hvilepunkt, identitet","physics":"Begge tonene har nøyaktig samme frekvens (f.eks. 261,6 Hz og 261,6 Hz). Lydbølgene deres overlapper fullstendig.","songsAsc":"«One Note Samba» (versmelodien på én tone), starten på «Thank You for the Music» (ABBA – de to første stavelsene)","songsDesc":"Enhver gjentatt tone i rytmiske hooks (f.eks. introen til Lady Gagas «Poker Face»)"},{"key":"m2","symbol":"m2","name":"Liten sekund","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 betyr at den øvre tonen svinger bare så vidt raskere enn den nedre. Bølgetoppene møtes bare én gang per 16 svingninger (eller 15 av den nedre) – det skaper skarp akustisk svevning imellom.","category":"tension","mood":"Spent, smygende, mystisk, påtrengende (ledetone!)","physics":"Bølgene trenger 16 svingninger for å møtes igjen. Fordi begge tonene ligger så tett på det indre ørets basilarmembran, gir de tydelig hørbar ruhet.","songsAsc":"«Haisommer»-temaet (du-dum…), «Den rosa panteren» (kromatisk åpningssteg), «Til Elise» (motivet E–Diss–E)","songsDesc":"«Til Elise» (Beethoven – de to første tonene E → Diss), «Joy to the World» (første steg nedover)"},{"key":"M2","symbol":"M2","name":"Stor sekund","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 betyr at 8 svingninger av den nedre tonen møter 9 svingninger av den øvre. Tett nok til å henge sammen, men åpent nok til å høres som et klart melodisk steg.","category":"major","mood":"Naturlig gangsteg, fortellende, åpent, begynnelse på en melodi","physics":"Forholdet 9:8 oppstår naturlig ved å stable to rene kvinter og legge ned én oktav. Det låter som et rolig steg bort fra hjemmet.","songsAsc":"«Happy Birthday» («Hap-py BIRTH-day»), «Glade jul», «Lisa gikk til skolen» og «Fader Jakob» (de to første tonene C → D)","songsDesc":"«Yesterday» (The Beatles – «Yes-ter-day»), «Mary Had a Little Lamb»"},{"key":"m3","symbol":"m3","name":"Liten ters","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 betyr at mens den nedre tonen svinger 5 ganger, svinger den øvre 6 ganger. Et kompakt, stabilt forhold som låter varmt, mykt og dypt uttrykksfullt.","category":"minor","mood":"Ettertenksom, varm, melankolsk, jordnær og intim","physics":"Ved 6:5 er forholdet fortsatt svært mykt (konsonant), men ligger lavere enn stor ters – den følelsesmessige kjernen i enhver mollakkord.","songsAsc":"«Seven Nation Army» (The White Stripes – første sprang i riffet), «Greensleeves», «Smoke on the Water» (første steg)","songsDesc":"«Hey Jude» (The Beatles – «Hey Jude»), klassisk gjøkrop i skogen, «This Old Man»"},{"key":"M3","symbol":"M3","name":"Stor ters","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 betyr at 5 svingninger av den øvre tonen passer rent inn i 4 svingninger av grunntonen. Fordi 5 og 4 er små heltall, smelter tonene sammen til en lys, strålende durklang.","category":"major","mood":"Lys, vennlig, varm, trygg (hjertet i enhver durtreklang)","physics":"Forholdet 5:4 dukker naturlig opp helt nederst i overtonerekken (5. deltone) i hver eneste sunget eller anslått tone.","songsAsc":"«When the Saints Go Marching In», «Morning Has Broken» (Cat Stevens), «Kumbaya»","songsDesc":"«Summertime» (Gershwin), «Swing Low, Sweet Chariot», åpningen av Beethovens 5. symfoni"},{"key":"P4","symbol":"P4","name":"Ren kvart","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 betyr at mens den nedre tonen svinger 3 ganger, svinger den øvre 4 ganger. På hver 3. bølgetopp låser begge tonene seg rett sammen igjen!","category":"pure","mood":"Kallende, høytidelig, fanfareaktig, vidåpen","physics":"Som omvending av ren kvint innenfor oktaven har kvarten et rent 4:3-forhold. Alene låter den fjellstøtt, men over en bass vil den ofte falle ett steg ned til tersen.","songsAsc":"«Brudekoret» (Wagner), «Harry Potter» (første sprang i Hedwigs tema), «Amazing Grace»","songsDesc":"«Eine kleine Nachtmusik» (Mozart – første intervall), «Å kom nå med lovsang»"},{"key":"TT","symbol":"TT","name":"Tritonus (forst. kvart / form. kvint)","semitones":6,"ratio":"ca. 45 : 32","ratioExplain":"45 : 32 betyr at de to bølgene sliter med å finne felles fotfeste – de møtes først etter 32 og 45 svingninger. Øret opplever denne motstrømmen som knitrende spenning!","category":"tension","mood":"Svevende, mystisk, elektriserende, uoppløst","physics":"På pianoet deler den oktaven nøyaktig på midten (6 halvtoner). Fordi bølgene mangler et enkelt felles multiplum, skaper den umiskjennelig harmonisk friksjon – motoren i dominantseptimakkorder (V7).","songsAsc":"«The Simpsons»-temaet («The Simp-sons»), «Maria» (West Side Story)","songsDesc":"«Black Sabbath» (åpningsriff), «YYZ» (Rush)"},{"key":"P5","symbol":"P5","name":"Ren kvint","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 betyr at den øvre tonen svinger nøyaktig halvannen gang (1,5×) raskere enn grunntonen. To lange nedre bølger rommer tre øvre bølger uten svevning – ren stabilitet!","category":"pure","mood":"Heroisk, kraftfull, forankret, krystallklar (ryggraden i powerakkorder)","physics":"Nest etter oktaven er 3:2 det enkleste frekvensforholdet i musikken. Den ekstreme klarheten er grunnen til at selv kraftig vrengte elgitarer i kvinter (powerakkorder) låter stramt.","songsAsc":"«Star Wars» (hovedtema), «Blinke, blinke stjernelill», «Also sprach Zarathustra» (2001)","songsDesc":"«The Flintstones»-temaet, «Game of Thrones» (hovedtema – første sprang nedover)"},{"key":"m6","symbol":"m6","name":"Liten sekst","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 betyr at 5 svingninger av grunntonen møter 8 svingninger av den øvre tonen. Formen føles vid, sveipende og farget av myk lengsel.","category":"minor","mood":"Lengtende, dramatisk, bittersøt, filmatisk-romantisk","physics":"Omvendingen av stor ters (8:5). Forener vid melodisk spennvidde med myk mollfarge.","songsAsc":"«The Entertainer» (Scott Joplin – etter opptakten), «In My Life» (The Beatles – gitarintro)","songsDesc":"Temaet fra «Love Story» (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Stor sekst","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 betyr at mens grunntonen svinger 3 ganger, svinger den øvre tonen 5 ganger. Små heltall gir dette vide spranget en spesielt varm, sangbar glød.","category":"major","mood":"Oppløftende, varmhjertet, pastoral, innbydende","physics":"Nært beslektet med liten ters (dens omvending) – forholdet 5:3 føles mykt, lyrisk og naturlig å synge.","songsAsc":"«My Bonnie Lies Over the Ocean», «Bjelleklang» («Dashing Through the Snow»), NBC-klokkene","songsDesc":"«The Music of the Night» (Phantom of the Opera), «Man in the Mirror» (Michael Jackson – «I’m gonna make a change»)"},{"key":"m7","symbol":"m7","name":"Liten septim","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (eller 7 : 4 i naturovertonerekken) stopper rett under oktavens 2:1-tempo. Det lille underskuddet gir blues, soul og funk sitt avslappede tyngdekraftsdrag.","category":"tension","mood":"Bluespreget, tilbakelent, soulfull, med mykt drag nedover","physics":"Dukker naturlig opp som 7. overtone (7:4). I stedet for å låte skarpt myker den opp harmonisk stivhet og driver dominantseptim-groover.","songsAsc":"«The Winner Takes It All» (ABBA), «Somewhere» (West Side Story – «There’s a place for us»), det originale «Star Trek»-temaet","songsDesc":"«Watermelon Man» (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Stor septim","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 er bare én liten halvtone unna 16 : 8 (2:1-oktaven!). Fordi tonene nesten – men ikke helt – låser seg i oktaven, glitrer de av sprø spenning.","category":"tension","mood":"Drømmende og fyldig (i en maj7-akkord) eller bitende og spent (isolert)","physics":"Bare én halvtone under oktaven (15:8). Helt alene gnisser den skarpt mot grunntonen, men pakket inn i en durtreklang (Cmaj7) blir den uanstrengt jazzvarme.","songsAsc":"«Take On Me» (a-ha – starten på refrenget), «Don’t Know Why» (Norah Jones), «Superman» (bro)","songsDesc":"«I Love You» (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Ren oktav","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 betyr at den øvre tonen svinger nøyaktig dobbelt så raskt som den nedre (halv bølgelengde). Hver lange bølge rammer inn to korte bølger rent – de smelter nesten til én tone!","category":"pure","mood":"Romfølelse, klarhet, fullendelse – samme tone på et høyere plan","physics":"Eksakt frekvensdobling (2:1). Når menn synger «samme» melodi sammen med kvinner eller barn, synger de naturlig én oktav fra hverandre.","songsAsc":"«Somewhere Over the Rainbow» (Trollmannen fra Oz), «Singin’ in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"Liten none","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 betyr at den øvre tonen svinger litt over dobbelt så raskt som grunntonen (oktav + liten sekund). Det skjeve forholdet gir intenst, brennende harmonisk bitt.","category":"tension","mood":"Eksotisk, dramatisk, høyspent (flamenco & altererte jazzvoicinger)","physics":"En oktav pluss én halvtone. Større avstand demper den tetteste gnisningen litt sammenlignet med liten sekund, men bevarer den mørke brodden.","songsAsc":"Altererte jazzdominantvoicinger (V7♭9) og spanske flamencogitarløp","songsDesc":"Dramatiske filmmusikk-aksenter"},{"key":"M9","symbol":"M9","name":"Stor none","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 betyr at mens den dype grunntonen svinger 4 ganger, fullfører den øvre tonen 9 svingninger (mer enn dobbel hastighet). Den vide avstanden gir en luftig, lysende, moderne farge.","category":"major","mood":"Luftig, moderne, svevende og fyldig (pop- & neo-soul-farge)","physics":"En oktav pluss en stor sekund (eller to stablede kvinter: C → G → D). Gir glitrende bredde til add9- og maj9-akkorder.","songsAsc":"«Every Breath You Take» (The Police – det kjente gitararpeggioet strekker seg rett opp til nonen!)","songsDesc":"Moderne pop- og R&B-pianovoicinger"}];
const CADENCE_ENCYCLOPEDIA_NO = [{"id":"authentic","category":"classic","name":"Den klassiske helkadensen","formula":"I – IV – V – I","tag":"Grunnlag & anker","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Den forteller en hel liten historie på fire takter: **I (tonika)** presenterer hjemmet. **IV (subdominant)** åpner døren og legger ut på tur. **V (dominant)** skaper maksimal spenning med ledetonen, og **I** løser spenningen tilfredsstillende opp.","songs":["«Twist and Shout» – The Beatles (I – IV – V)","«La Bamba» – Ritchie Valens","«Three Little Birds» – Bob Marley","Nesten hver eneste klassiske barne- og folkesang"]},{"id":"plagal-amen","category":"classic","name":"Plagalkadensen («Amen-slutt»)","formula":"I – IV – I","tag":"Varm & høytidelig","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"I motsetning til den spenningsfylte dominanten (**V**) mangler **IV** den skarpe ledetonen til tonika. Derfor virker overgangen **IV → I** ikke dramatisk tilspisset, men myk, trøstende og nærmest høytidelig – klassisk kjent som «Amen» på slutten av koraler og salmer.","songs":["«Hey Jude» – The Beatles (lang «Na-na-na»-outro med ♭VII–IV–I)","«Let It Be» – The Beatles (mellomspill F–C)","Tradisjonelle gospel- og kirkeslutter («Amen»)"]},{"id":"half-cadence","category":"classic","name":"Halvkadensen (åpent spørsmål)","formula":"I – IV – ii – V","tag":"Spenningsbue","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"En frase som stanser midt på **dominanten (V)**, virker som et kolon i en setning: «… og straks skjer det!» I verset eller pre-chorus sørger halvkadensen for at overgangen inn i refrenget på **I** smeller som en befrielse.","songs":["Klassiske sonatehovedsatser (Mozart, Haydn)","Nesten hvert eneste pop-pre-chorus rett før det store refreng-droppet","«Ode til gleden» – Ludwig van Beethoven (slutten av første linje)"]},{"id":"pachelbel","category":"classic","name":"Pachelbel-sekvensen","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Barokk til pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"En genial basslinje fra tiden rundt år 1700: Bassen faller vekselvis en kvart og stiger en sekund (**C → G → A → E → F → C**), før **F → G** fører tilbake til tonika. Hvert steg griper sømløst inn i det neste, slik at hele kjeden på åtte akkorder klinger både beroligende og endeløst drivende på samme tid.","songs":["«Kanon i D» – Johann Pachelbel","«Basket Case» – Green Day","«Memories» – Maroon 5","«Go West» – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"«4-akkords»-pophymnen","formula":"I – V – vi – IV","tag":"Popklassiker","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Trolig den mest suksessrike akkordfølgen de siste 50 årene! Trikset: Midt i ligger en **skuffende kadens (V → vi)** som skaper hjertesorg og følelser. Og fordi den slutter på den åpne **IV** i stedet for på **I**, faller den aldri helt til ro – man får lyst til å høre refrenget i det uendelige.","songs":["«Let It Be» – The Beatles (vers)","«Someone Like You» – Adele (refreng)","«With or Without You» – U2","«No Woman, No Cry» – Bob Marley","«Don’t Stop Believin’» – Journey"]},{"id":"doowop","category":"pop","name":"50-talls- / soul-progresjonen","formula":"I – vi – IV – V","tag":"Soul & retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Fra den strålende tonikaen (**I**) glir man mykt over i den beslektede mollparallellen (**vi**) – begge deler to av tre toner! Deretter bygger **IV** og **V** opp et uimotståelig sug tilbake til starten.","songs":["«Stand By Me» – Ben E. King","«Every Breath You Take» – The Police","«Unchained Melody» – The Righteous Brothers","«Happiness Is a Warm Gun» – The Beatles (outro)"]},{"id":"sad-pop","category":"pop","name":"Den emosjonelle moll-start-følgen","formula":"vi – IV – I – V","tag":"Melankoli & kraft","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Spennende: Det er nøyaktig de samme fire akkordene som i «I – V – vi – IV» – men sløyfen starter på **mollparallellen (vi)**. Dermed skifter grunnstemningen umiddelbart fra strålende optimisme til ettertenksom lengsel, selv om det bygger seg opp voldsom energi igjen over **I** og **V**.","songs":["«Zombie» – The Cranberries (Em – C – G – D)","«Save Tonight» – Eagle-Eye Cherry","«Numb» – Linkin Park","«Despacito» – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Den nostalgiske mollsubdominanten","formula":"I – IV – iv – I","tag":"Bittersøt & Hollywood","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Et av harmonilærens mest rørende triks: Først går det optimistisk til **IV (F-dur)**, men så farges nettopp denne akkorden overraskende om til **iv (f-moll)** – det kalles *modal interchange* (lån fra c-moll). Da synker tonen **A** en halvtone ned til **Ass** og trekker ømt tilbake til **G** i tonika.","songs":["«In My Life» – The Beatles","«Don’t Look Back in Anger» – Oasis (pre-chorus F → Fm → C)","«Wake Me Up When September Ends» – Green Day","Klassiske Disney-ballader & gamle rulletekst-avslutninger på film"]},{"id":"creep-chromatic","category":"pop","name":"Den kromatiske stigningen («Creep»)","formula":"I – III7 – IV – iv","tag":"Hjertesorg-klassiker","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Lytt til den skjulte indre stemmen: I C-dur (**I**) ligger **G**, den uventede durakkorden **E7 (III7)** løfter den til **Giss**, **F-dur (IV)** stiger videre til **A**, og **f-moll (iv)** lar den synke vemodig ned til **Ass**. En diskret melodilinje (**G → Giss → A → Ass**) holder hele låten følelsesmessig sammen.","songs":["«Creep» – Radiohead","«The Air That I Breathe» – The Hollies","«Get Free» – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"«Royal Road» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-Pop & anime-hymne","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"I Japan regnes den som kongeveien blant akkordfølger: Den starter rett på med energi fra **IV**, stormer videre over **V**, men lander ikke på trygge **I** – i stedet glir den svevende gjennom **iii** og **vi**. Dette hindrer endelig hvile og skaper den typisk euforisk-lengtende følelsen i moderne lydspor.","songs":["«Kimi wa Rock o Kikanai» – Aimyon (J-pop, refreng)","«Never Gonna Give You Up» – Rick Astley (refreng)","Utallige anime-åpninger & Nintendo-lydspor (f.eks. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Forholdningsoppløsningen (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegant spenning","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"I **Vsus4** holdes den store tersen i dominantakkorden (**H** i G-dur) kort tilbake og erstattes av kvarten (**C**). Slik oppstår en svevende, metallisk spenning som på neste slag utløses befriende gjennom det bittelille steget **C → H** inn i den ekte dominanten **V**, og videre til **I**.","songs":["«Crazy Little Thing Called Love» – Queen","«Pinball Wizard» – The Who"]},{"id":"deceptive","category":"epic","name":"Den skuffende kadensen","formula":"I – IV – V – vi","tag":"Emosjonell vri","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Etter **I – IV – V** er hjernen vår 100 % programmert til å høre den forløsende durakkorden (**I**). Ledetonen løser seg riktignok opp til grunntonen C – men under legger bassen en **A** i stedet for en **C** (a-moll i stedet for C-dur). Resultatet: Et overraskende, ettertenksomt gåsehud-øyeblikk.","songs":["«Hallelujah» – Leonard Cohen (akkurat på «the minor fall, the major lift…»)","«Livin’ on a Prayer» – Bon Jovi","Tallrike høydepunkter i filmmusikk (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"«Mario-kadensen» (seiersfanfare)","formula":"I – ♭VI – ♭VII – I","tag":"Videospill & fanfare","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Her dukker det med **♭VI (Ass-dur)** og **♭VII (B-dur)** plutselig opp to kraftfulle durakkorder fra mollverdenen. Når bassen marsjerer heroisk oppover i heltonetrinn (**Ass → B → C**), oppstår øyeblikkelig den triumferende følelsen av seier, eventyr og «brett fullført»!","songs":["«Super Mario Bros.» – Level Clear-fanfare (Nintendo)","«With a Little Help from My Friends» – The Beatles / Joe Cocker (avslutning)","«P.S. I Love You» – The Beatles & klassiske rocke-outroer"]},{"id":"mixolydian-rock","category":"epic","name":"Stadionrock-kadensen (miksolydisk)","formula":"I – ♭VII – IV – I","tag":"Rock & groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Ingen spiss ledetone, ingen stiv skolebok-avslutning: Med **♭VII (B-dur – med B i stedet for ledetonen H)** får C-dur en jordnær, opprørsk rockekarakter (miksolydisk skala). Fra **I** faller man avslappet én heltone ned til **♭VII** og ruller tungt hjemover via **IV**.","songs":["«Sweet Child o’ Mine» – Guns N’ Roses","«Sympathy for the Devil» – The Rolling Stones","«Hey Jude» – The Beatles (refreng-outro)","«Royals» – Lorde"]},{"id":"andalusian","category":"epic","name":"Den andalusiske kadensen","formula":"vi – V – IV – III7","tag":"Flamenco & drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"I århundrer selve symbolet på lidenskap og drama: Bassen sklir ubønnhørlig trinnvis nedover (**A → G → F → E**), helt til den fyrige durakkorden **E7 (III7)** rykker blikket skarpt oppover og tenner kretsløpet på nytt.","songs":["«Hit the Road Jack» – Ray Charles","«Smooth Criminal» – Michael Jackson","«Sultans of Swing» – Dire Straits (vers)"]},{"id":"jazz251","category":"jazz","name":"Jazzkadensen (ii–V–I)","formula":"ii – V7 – I – I","tag":"Jazz & groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"I jazz og soul erstatter den myke subdominantparallellen (**ii**, i C-dur: Dm) ofte den vanlige IV. Fra **ii** til **V7** til **I** faller bassen en ren kvint nedover ved hvert akkordskifte (D → G → C) – den mest naturlige tyngdekraftbevegelsen i vestlig musikk.","songs":["«Sunday Morning» – Maroon 5 (nesten hele låten består bare av ii – V7 – I!)","«Autumn Leaves» – jazzstandard","«Fly Me to the Moon» – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swing-standarden (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & standarder","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Den voksne jazzsøsteren til 50-tallsprogresjonen: Den store septimen i **Imaj7 (Cmaj7)** foredler hjemmet med en skimrende glans, før **vi → ii → V7** svinger silkemykt gjennom takten langs kvintsirkelen.","songs":["«I Got Rhythm» – George Gershwin (Rhythm Changes)","«Blue Moon» – Richard Rodgers","«Heart and Soul» – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Tritonussubstitusjonen","formula":"ii – ♭II7 – I – I","tag":"Jazzens hemmelige våpen","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Hvorfor kan man i C-dur spille **Dess7 (♭II7)** i stedet for **G7 (V7)**? Fordi begge akkordene bærer nøyaktig den samme **tritonusen (F og H / Cess)** i kjernen! Samtidig glir bassen nå silkemykt nedover i halvtonetrinn: **D → Dess → C**.","songs":["«The Girl from Ipanema» – Antônio Carlos Jobim","Typiske sluttvendinger i lo-fi hip-hop, neo-soul og gospel"]},{"id":"blues12","category":"jazz","name":"Blueskadensen (dominantblues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"I klassisk harmonilære bærer fremfor alt V dominantseptimen (**V7**). Bluesen kaster denne regelen over bord og gir alle de tre hovedakkordene (**I7, IV7, V7**) denne rå, jordnære friksjonen mellom stor ters og liten septim – nettopp det som skaper den uforlignelige bluesfølelsen.","songs":["«Johnny B. Goode» – Chuck Berry","«Hound Dog» – Elvis Presley","«Sweet Home Chicago» – Robert Johnson / The Blues Brothers"]}];
const CHORDS_ENCYCLOPEDIA_NO = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Treklang • Nivå 1","formula":"1 – 3 – 5","name":"Dur-treklang (C / Cmaj)","notesC":"C · E · G","structure":"stor ters (4 HT) + liten ters (3 HT)","character":"Lys, stabil, åpen og hvilende. Den akustisk mest balanserte treklangen, fordi tonene kommer rett fra de første overtonene (4:5:6) til en grunntone.","usage":"Hjemmehavn og sluttakkord i nesten alle durstykker (tonika I), strålende refrenger, hymner og folkesanger.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Treklang • Nivå 1","formula":"1 – ♭3 – 5","name":"Moll-treklang (Cm / Cmin)","notesC":"C · Ess · G","structure":"liten ters (3 HT) + stor ters (4 HT)","character":"Varm, ettertenksom, mildt melankolsk eller alvorlig. Bare én halvtone lavere på tersen snur hele grunnstemningen.","usage":"Tonika i mollstykker (i) samt det følelsesfulle parallelltrinnet (vi) i utallige popballader.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Treklang • Nivå 1","formula":"1 – ♭3 – ♭5","name":"Forminsket treklang (C° / Cdim)","notesC":"C · Ess · Gess","structure":"liten ters (3 HT) + liten ters (3 HT)","character":"Trang, spent, urolig og mystisk. Mellom grunntone og ♭5 oppstår den spenningsfylte tritonusen (6 HT), som roper etter oppløsning.","usage":"Ledetone-akkord på 7. trinn i dur (vii°) og 2. trinn i moll (ii°), samt som dramatisk gjennomgangsakkord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Treklang • Nivå 1","formula":"1 – 3 – ♯5","name":"Forstørret treklang (C+ / Caug)","notesC":"C · E · Giss","structure":"stor ters (4 HT) + stor ters (4 HT)","character":"Svevende, drømmende, surrealistisk og lett uhyggelig. Siden begge avstandene er like store (symmetrisk tredeling av oktaven), mister øret et øyeblikk fotfestet.","usage":"Kromatiske oppadgående overganger (f.eks. C → C+ → C6 → C7), Beatles-ballader («Oh! Darling»), filmmusikk og drømmesekvenser.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Forholdning • Nivå 2","formula":"1 – 4 – 5","name":"Kvartforholdning (Csus4 / Csus)","notesC":"C · F · G","structure":"ren kvart (5 HT) + stor sekund (2 HT)","character":"Åpen, forventningsfull og svevende – verken dur eller moll, fordi tersen mangler og erstattes av (holdes tilbake på) kvarten.","usage":"Presser klassisk tilbake mot durtersen (Csus4 → C). Berømt i rockeriff (The Who «Pinball Wizard»), lovsang, folk og høytidelige avslutninger.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Forholdning • Nivå 3","formula":"1 – 2 – 5","name":"Sekundforholdning (Csus2)","notesC":"C · D · G","structure":"stor sekund (2 HT) + ren kvart (5 HT)","character":"Luftig, vid, klar og moderne – enda åpnere og mindre pågående enn sus4. Gir rikelig med plass til vokal og melodier.","usage":"Akustisk pop, indie, ambient, gitararpeggioer (The Police, Coldplay, Tom Petty «Free Fallin’»).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Praksisfarge • Toklang","formula":"1 – 5 (– 8)","name":"Powerakkord (C5)","notesC":"C · G (· C)","structure":"ren kvint (7 HT), bevisst uten ters","character":"Trøkkfull, rå, direkte og uten tonekjønn (verken dur eller moll). Fordi ingen ters klinger med, smelter overtonene sammen uten å bli grøtete selv med kraftig gitarvreng.","usage":"Ryggraden i rock, punk og metal – kan flyttes over hele gripebrettet med ett enkelt grepmønster.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Praksisfarge • Firklang","formula":"1 – 3 – 5 – 6","name":"Dur med stor sekst (C6, Sixte ajoutée)","notesC":"C · E · G · A","structure":"dur-treklang + stor sekst (9 HT)","character":"Solrik, sjarmerende, nostalgisk og behagelig – som et varmt vintagesmil uten friksjonen fra en septim. (Inneholder de samme tonene som Am7!)","usage":"Swing, Beatles-avslutninger («She Loves You»), hawaiigitar, chanson og som et mykt alternativ til maj7 på tonika.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Praksisfarge • Firklang","formula":"1 – ♭3 – 5 – 6","name":"Moll med stor sekst (Cm6)","notesC":"C · Ess · G · A","structure":"moll-treklang + stor sekst (9 HT)","character":"Bittersøt, elegant og lett mystisk: Den store seksten lyser opp mollklangen, og mellom liten ters og sekst ligger det en tritonus. (Inneholder de samme tonene som Aø7!)","usage":"Som mollsubdominant med tilføyd sekst før dominanten, som molltonika i jazz og bossa nova samt i film- og krimmusikk.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Praksisfarge • Firklang","formula":"1 – 3 – 5 – 9","name":"Add9-akkord (Cadd9)","notesC":"C · E · G · D","structure":"dur-treklang + stor none (14 HT), uten septim","character":"Skinnende, frisk, emosjonell og moderne. Til forskjell fra sus2 bevares den varme durtersen; til forskjell fra maj9 mangler den jazzete septimen.","usage":"En av de mest populære pop- og singer-songwriter-akkordene noensinne (Oasis «Wonderwall», Green Day, akustiske ballader).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Nivå 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantseptimakkord (C7)","notesC":"C · E · G · B","structure":"dur-treklang + liten septim (10 HT)","character":"Kraftfull, bluesete og fremoverdrivende. Mellom den store tersen (E) og den lille septimen (B) ligger en tritonus som trekker som en magnet mot tonika (F).","usage":"Motoren i vestlig harmonikk på V. trinn (V7 → I) – og i blues til og med som jordnær grunnfarge på alle tre trinn (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Nivå 2","formula":"1 – 3 – 5 – 7","name":"Stor septimakkord (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"dur-treklang + stor septim (11 HT)","character":"Silkeaktig, drømmende, edel, varm og svevende. Den myke friksjonen mellom stor septim og oktav gir durklangen dybde og eleganse med én gang.","usage":"Bossa nova, neo-soul, lo-fi-beats, jazzballader og som raffinert tonika- eller subdominantakkord (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Nivå 2","formula":"1 – ♭3 – 5 – ♭7","name":"Moll-septimakkord (Cm7 / Cmin7)","notesC":"C · Ess · G · B","structure":"moll-treklang + liten septim (10 HT)","character":"Fløyelsmyk, avslappet, kul og rund. Den lille septimen tar bort tyngden i ren moll og gjør den myk og smidig.","usage":"Allestedsnærværende i funk, R&amp;B, soul, lo-fi og som klassisk åpning i jazzkadensen ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Nivå 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Halvforminsket septimakkord (Cm7♭5 / Cø7)","notesC":"C · Ess · Gess · B","structure":"forminsket treklang + liten septim (10 HT)","character":"Bittersøt, lengtende, ettertenksom og mørkt elegant. Mindre spiss enn helforminsket, men full av varm, høstlig spenning.","usage":"Det sentrale II. trinnet i enhver mollkadens (iiø7 – V7 – i) – berømt fra «Autumn Leaves», chanson og filmballader.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Nivå 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Helforminsket septimakkord (C°7 / Cdim7)","notesC":"C · Ess · Gess · Hessess (A)","structure":"3 små terser oppå hverandre (3 + 3 + 3 HT)","character":"Høydramatisk, tilspisset, teatralsk – inneholder hele to tritonuser flettet i hverandre. Fullstendig symmetrisk: Hver av de 4 tonene kan være grunntone!","usage":"Spenningsbygger i klassisk musikk & stumfilm, kromatisk overgangsakkord (f.eks. C → Ciss°7 → Dm7) og fleksibel modulasjonsjoker.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimakkord • Nivå 3","formula":"1 – ♭3 – 5 – 7","name":"Moll-major-7 (Cm(maj7))","notesC":"C · Ess · G · H","structure":"moll-treklang + stor septim (11 HT)","character":"Mystisk, filmatisk, spenningsladet og litt dunkelt. I de tre øverste tonene (Ess–G–H) skjuler det seg en forstørret treklang!","usage":"Den berømte «James Bond»- og film noir-sluttakkorden, samt karakteristisk klang i kromatiske mollinjer («Stairway to Heaven», «My Funny Valentine»).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; utvidelse • Nivå 4","formula":"1 – 3 – 5 – 7 – 9","name":"Major-9-akkord (Cmaj9)","notesC":"C · E · G · H · D","structure":"stor septimakkord + stor none (14 HT)","character":"Frodige overtoner, skimrende, svevende og luksuriøs. På toppen klinger en komplett G-dur-treklang (G–H–D) over det varme C-fundamentet.","usage":"Neo-soul, fusion, smooth jazz, R&amp;B og som vidt strålende sluttakkord i moderne arrangementer.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; utvidelse • Nivå 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant-7♭9 (C7♭9)","notesC":"C · E · G · B · Dess","structure":"dominantseptimakkord + liten none (13 HT)","character":"Fyrig, dramatisk, krydret og ekstremt sulten på oppløsning. Over grunntonen C står en komplett helforminsket septimakkord (E–G–B–Dess)!","usage":"Den klassiske jazz- og flamencodominanten før en mollakkord (V7♭9 → i) – trekker uimotståelig mot målet.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; utvidelse • Nivå 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant-7♯9 • «Hendrix-akkorden» (C7♯9)","notesC":"C · E · G · B · Diss","structure":"dominantseptimakkord + forstørret none (15 HT)","character":"Rå, funky, bitende og elektriserende! Klinger som dur og moll samtidig, fordi den store tersen (E) nede møter ♯9 (som klinger som molltersen Ess) oppe.","usage":"Gjort udødelig av Jimi Hendrix («Purple Haze»), funk, bluesrock, soul og moderne jazzdominanter.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_NO = {"sec1Tag":"1. Grunnprinsipp","sec1Chip":"Tersstabling","sec1Title":"Hva er en akkord – og hvordan bygger man den?","sec1Lead":"En <strong>akkord</strong> oppstår så snart minst <strong>tre ulike toner</strong> klinger samtidig (eller rett etter hverandre som et brutt <em>arpeggio</em>) og danner en felles harmonisk enhet. Det klassiske byggeprinsippet kalles <strong>tersstabling</strong>: Man starter på en tone i skalaen, hopper over den neste, tar den etter der – og stabler slik grunntone (<code>1</code>), ters (<code>3</code>), kvint (<code>5</code>) og ved firklanger septimen (<code>7</code>).","sec1MajorTitle":"Dur-treklang (4 + 3 halvtoner)","sec1MajorText":"Nederst ligger en <strong>stor ters</strong> (4 HT, f.eks. <code>C → E</code>), og øverst en <strong>liten ters</strong> (3 HT, <code>E → G</code>). Sammen spenner de opp en ren kvint (7 HT) – lys, klar og stabil.","sec1MinorTitle":"Moll-treklang (3 + 4 halvtoner)","sec1MinorText":"Nederst ligger den <strong>lille tersen</strong> (3 HT, <code>C → Ess</code>), øverst den <strong>store tersen</strong> (4 HT, <code>Ess → G</code>). Samme rene kvint ytterst, men én halvtone lavere i midten farger klangen varm og ettertenksom.","sec1BtnBuildMaj":"▶ Stable dur (C – E – G)","sec1BtnBuildMin":"▶ Stable moll (C – Ess – G)","sec1BtnCompare":"▶ Direkte sammenligning: Dur ↔ Moll","lexTag":"2. Akkordleksikon","lexChip":"19 typer å lytte til","lexTitle":"Alle viktige akkordtyper på ett sted","lexIntro":"Filtrer etter akkordfamilie og hør hver akkord over grunntonen <code>C</code> som <strong>samklang</strong> eller brutt som <strong>arpeggio</strong> – nøyaktig tilpasset de seks nivåene i akkordtreningen pluss de viktigste songbook-fargene.","filterAria":"Filtrer akkordtyper","filterAll":"Alle","filterTriad":"Treklanger","filterSus":"Sus & farge","filterSeventh":"Septimakkorder","filterExtended":"Jazz & utvidelser","lblNotesC":"Toner over C:","lblStructure":"Oppbygning:","lblCharacter":"Klangkarakter:","lblUsage":"Bruk & lytteanker:","btnBlock":"▶ Samklang","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Omvendinger & slash-akkorder","sec3Chip":"Bass: 1 • 3 • 5 • 7","sec3Title":"Hvorfor den dypeste tonen forandrer en akkords karakter","sec3Lead":"Så lenge en akkord inneholder de samme tonene (f.eks. <code>C, E, G</code>), forblir den en C-dur-akkord – men avhengig av <strong>hvilken tone som ligger helt nederst i bassen</strong>, endrer stabiliteten og bevegelsesretningen seg dramatisk:","sec3Steps":["<strong>Grunnstilling (<code>Bass: 1</code>, f.eks. <code>C</code>):</strong> Grunntonen ligger nederst (<code>C–E–G</code>). Maksimalt stabil, jordnær og ideell til start og slutt.","<strong>1. omvending • Sekstakkord (<code>Bass: 3</code>, f.eks. <code>C/E</code>, generalbass <code>6</code>):</strong> Tersen ligger i bassen (<code>E–G–C</code>). Klinger lettere, mer flytende og binder naboakkorder smidig sammen.","<strong>2. omvending • Kvartsekstakkord (<code>Bass: 5</code>, f.eks. <code>C/G</code>, generalbass <code>6/4</code>):</strong> Kvinten ligger i bassen (<code>G–C–E</code>). Svevende og spent – virker før dominanten ofte som et tilløp til sluttkadensen.","<strong>3. omvending ved firklanger (<code>Bass: 7</code>, f.eks. <code>G7/F</code>, generalbass <code>2</code>):</strong> Septimen ligger helt nederst! Den presser nærmest tvingende ett trinn nedover inn i tersen på målakkorden (<code>G7/F → C/E</code>).","<strong>Slik leser du slash-akkorder (<code>Akkord/Bass</code>):</strong> Til venstre for skråstreken står akkorden, til høyre den dypeste basstonen. <code>C/E</code> er en omvending; <code>F/G</code> legger til og med en akkordfremmed bass under (gir den berømte svevende popklangen <code>G9sus4</code>)."],"sec3BtnRoot":"▶ Grunnstilling (C)","sec3BtnInv1":"▶ 1. omvending (C/E)","sec3BtnInv2":"▶ 2. omvending (C/G)","sec3BtnInv3":"▶ 3. omvending (G7/F → C/E)","sec3BtnWalkdown":"▶ Bassgang nedover (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatoniske trinnakkorder","sec4Chip":"Skala → Akkorder","sec4Title":"Hvilke akkorder som automatisk bor i en toneart","sec4Lead":"Stabler man to terser på hvert av de 7 trinnene i en skala <em>bare med skalaens egne toner</em>, oppstår et fast mønster av dur-, moll- og forminskede akkorder – <strong>identisk i enhver dur- eller molltoneart!</strong> Trykk på et trinn for å høre det med én gang:","sec4MajorLabel":"C-dur (alle hvite tangenter) – stor bokstav = dur, liten bokstav = moll:","sec4MinorLabel":"a-moll (naturlig) – de samme tangentene, men tenkt fra trinn vi:","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Moll","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Form.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Form.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (ofte E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Alle 7 trinn i C-dur (I → vii° → I)","sec4BtnMinScale":"▶ Alle 7 trinn i a-moll (i → VII → i)","sec5Tag":"5. Utvidelser, voicings & stemmeføring","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"Fra grunngrep til rikt klangbilde","sec5Items":["<strong>Hva betyr 9, 11 og 13?</strong> Teller man videre forbi oktaven (<code>8</code>), havner <code>2</code> som <strong>none (9)</strong>, <code>4</code> som <strong>undesim (11)</strong> og <code>6</code> som <strong>tredesim (13)</strong> én oktav høyere – der gnisser de knapt mot grunntonen lenger, men glitrer som klangfarge oppå.","<strong>Den vanligste forvekslingen – <code>sus2</code> vs. <code>add9</code> vs. <code>maj9</code> vs. <code>9</code>:</strong> <code>Csus2</code> erstatter tersen (<code>1–2–5</code>). <code>Cadd9</code> beholder tersen, men har <em>ingen</em> septim (<code>1–3–5–9</code>). <code>Cmaj9</code> inneholder den <em>store</em> septimen (<code>1–3–5–7–9</code>), mens vanlig <code>C9</code> har med den <em>lille</em> dominantseptimen (<code>1–3–5–♭7–9</code>)!","<strong>Guide tones (ters &amp; septim):</strong> Ters (<code>3</code>) og septim (<code>7</code>) bestemmer nesten hele karakteren til en firklang. Den rene kvinten (<code>5</code>) finnes allerede i overtonespekteret til grunntonen og kan trygt utelates i fyldige jazz- eller bandvoicings.","<strong>Stemmeføring (Voice Leading):</strong> I stedet for å la hele hånden hoppe langt over tangentene eller gripebrettet ved hvert akkordskifte, lar man <strong>felles toner ligge</strong> og flytter de øvrige stemmene bare 1–2 halvtoner. Straks klinger selv en enkel popfølge rolig, profesjonell og sangbar."],"sec5BtnCompare9":"▶ Sammenligning: Csus2 → Cadd9 → Cmaj9","sec5BtnJumpy":"▶ Hoppende grunnstillinger (C – Am – F – G – C)","sec5BtnSmooth":"▶ Myk stemmeføring (samme akkorder, minste vei)","sec6Tag":"6. Lead-sheet-huskelapp","sec6Chip":"Lese symboler","sec6Title":"Slik tyder du akkordsymboler trygt overalt","sec6Intro":"I sangbøker, Real Books og popnoter finnes det ofte flere kortformer for den samme akkorden. Denne oversikten oversetter de viktigste tegnene på et blunk:","sec6Rows":[{"code":"C","meaning":"Dur-treklang (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Moll-treklang (1–♭3–5)"},{"code":"C7","meaning":"Dominantseptimakkord (dur + liten 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Stor septimakkord (dur + stor 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Moll-septimakkord (moll + liten 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Forminsket treklang / helforminsket 7"},{"code":"Cø7 · Cm7♭5","meaning":"Halvforminsket septimakkord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Forstørret treklang (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Forholdning: ters erstattet av 4 eller 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Tilføyd 9 (uten 7) · treklang med stor sekst · slash-bass E"}],"sec6Note":"<strong>Pass på store/små bokstaver &amp; norsk H/B:</strong> Internasjonalt står <code>CM7</code> (stor M) for <em>Major 7</em>, og <code>Cm7</code> (liten m) for <em>Minor 7</em>. I Norge og Tyskland kalles internasjonalt <code>B</code> som regel <code>H</code>, og <code>B♭</code> kalles <code>B</code> – i appens innstillinger kan du fritt velge hvilken skrivemåte du foretrekker.","sec7Tag":"7. Hørelære-kompass","sec7Chip":"4-stegsmetode","sec7Title":"Slik kjenner du igjen akkorder sikkert i hørelære","sec7Steps":["<strong>1. Kjenn på grunnfargen:</strong> Klinger kjernen lys (dur), varm-myk (moll), svevende-åpen (sus2/sus4) eller spent-symmetrisk (dim/aug)?","<strong>2. Sjekk kvinten:</strong> Er rammeverket stabilt (ren 5), klemt sammen (♭5 → forminsket / halvforminsket) eller strukket ut og drømmende (♯5 → forstørret)?","<strong>3. Hør etter septimen:</strong> Svever det en edel glans øverst (<code>maj7</code>), presser det sterkt fremover (<code>7</code>), eller klinger det mykt og rundt (<code>m7</code>)?","<strong>4. Ved omvendinger, syng med på den dypeste tonen:</strong> Nynn først den dypeste tonen i bassen og kjenn etter om den føles som det stabile fundamentet (<code>1</code>), den lette tersen (<code>3</code>) eller den svevende kvinten (<code>5</code>)."],"sec7JumpIntervals":"Til intervaller →","sec7JumpCadences":"Til kadenser & harmonier →","sec7JumpCircle":"Til kvintsirkelen →","sec7JumpArranging":"Til arrangering →"};
const PRODUCTION_REFERENCE_COPY_NO = {"sec1Tag":"1. Frekvenskart","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Frekvensspekteret: hvor hvert instrument hører hjemme","sec1Lead":"Menneskeøret spenner omtrent fra <strong>20 Hz til 20 kHz</strong> – og vi oppfatter tonehøyde og frekvenser <strong>logaritmisk i oktaver</strong>: hver dobling (f.eks. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) låter som et like stort steg oppover. Derfor bruker EQ-trenere <strong>rosa støy</strong>: den har lik energi per oktav. Trykk på et bånd for å høre EQ-hevingen i rosa støy eller ren referansetone:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tone","bands":[{"hz":63,"title":"63 Hz • Subbass","range":"20 – 80 Hz","desc":"Kjennes mer enn den høres: dyp basstrommetyngde, 808-sub og kinodur. For mye spiser raskt opp headroom og buldrer i små høyttalere."},{"hz":125,"title":"125 Hz • Bass & trykk","range":"80 – 180 Hz","desc":"Varme og fysisk trøkk i bassgitar, basstrommekropp og dype mannsstemmer. Avgjørende for om bunnen føles stram eller oppblåst."},{"hz":250,"title":"250 Hz • Fylde / grums","range":"180 – 350 Hz","desc":"Fylde for gitarer, piano og vokal – men også den klassiske <strong>grumssonen</strong> når for mange spor hoper seg opp. Lett demping rydder miksen umiddelbart."},{"hz":500,"title":"500 Hz • Tre & bokslyd","range":"350 – 750 Hz","desc":"Treaktig varme i akustiske instrumenter; overdrives den, låter miksen raskt hul, boksaktig eller pappaktig."},{"hz":1000,"title":"1 kHz • Kjerne & nasalitet","range":"750 Hz – 1,5 kHz","desc":"Sentralt anker for nesten enhver melodi – bærer selv gjennom små mobilhøyttalere. For mye blir nasalt eller tutete."},{"hz":2000,"title":"2 kHz • Presens & anslag","range":"1,5 – 3 kHz","desc":"Vokalklarhet, plekteranslag, skarptrommesmell og fokus. Menneskeøret er ekstra følsomt i dette området."},{"hz":4000,"title":"4 kHz • Bitt & nærhet","range":"3 – 5,5 kHz","desc":"Konsonanter, gitarkant og direkte nærhet. Bruk med varsomhet – for mye gir raskt øretretthet."},{"hz":8000,"title":"8 kHz • Briljans & glans","range":"6 – 10 kHz","desc":"Sprø S-lyder (sibilanter rundt 6–7 kHz), cymbalkimmer og frisk studioglans på akustisk gitar og vokal."},{"hz":12000,"title":"12 kHz • Luft","range":"10 – 16 kHz","desc":"Åpen, silkemyk «luft» over hele miksen – som å åpne et vindu på gløtt uten at det blir skarpt."}],"sec2Tag":"2. Forstå EQ","sec2Chip":"Filtre • Q-faktor • Demping vs. heving","sec2Title":"De 4 filterformene og «rydd før du farger»","sec2Lead":"En <strong>equalizer</strong> er i bunn og grunn en presis volumkontroll for bestemte frekvensområder. Når du kjenner de fire grunnformene, hører du hvert grep umiddelbart:","sec2Items":["<strong>Low-Cut (høypassfilter):</strong> Fjerner alt under en grensefrekvens. Det viktigste ryddeverktøyet i miksing – tar bort rumling og bunngrums fra vokal, gitarer, strykere og cymbaler.","<strong>High-Cut (lavpassfilter):</strong> Demper alt over en grensefrekvens. Temmer skarpe spor eller legger bakgrunnspads mykt lenger bak.","<strong>Klokkefilter (Bell) &amp; Q-faktor:</strong> Hever eller demper rundt én valgt frekvens. <strong>Q-faktoren</strong> styrer bredden: <em>lav Q</em> (f.eks. <code>0,7</code>) former bredt og musikalsk; <em>høy Q</em> (f.eks. <code>4–6</code>) jobber smalt og kirurgisk på bestemte resonanser.","<strong>Low- &amp; High-Shelf:</strong> Løfter eller senker hele bass- eller diskantenden jevnt som et platå (f.eks. +2 dB «luft»-shelf over 10 kHz).","<strong>Demp før du hever &amp; maskering:</strong> Når to instrumenter slåss om samme bånd (f.eks. basstromme og bass rundt 80–120 Hz), låter det nesten alltid renere å <em>dempe</em> biinstrumentet forsiktig enn å heve hovedsporet i det uendelige."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Bred Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Smal Q (4,6)","sec2BtnCutMid":"▶ A/B: Mellomtonedemp (−11 dB ved 500 Hz)","sec3Tag":"3. Stereobilde & panorering","sec3Chip":"Venstre • Midten • Høyre","sec3Title":"Skape bredde uten å miste stabilitet","sec3Lead":"Med <strong>panorering</strong> plasserer vi instrumenter hvor som helst fra helt til venstre (<code>V 100 %</code>) via midten (<code>M 0 %</code>) til helt til høyre (<code>H 100 %</code>). Lytt med hodetelefoner eller stereohøyttalere for å høre spredningen:","sec3LeftTitle":"Hva som hører hjemme i midten","sec3LeftText":"<strong>Basstromme, bass, skarptromme og hovedvokal</strong> danner den stødige ryggraden i midten. Lave frekvenser bærer mye energi – panorert hardt til én side føles de ubalanserte og mister trykk i mono.","sec3RightTitle":"Hva som kan spres til venstre &amp; høyre","sec3RightText":"<strong>Rytmegitarer, piano/tangenter, kor, perkusjon og motmelodier</strong> åpner rom rundt hovedstemmen. Speilvendte partnere (f.eks. gitar til venstre, piano til høyre) holder stereobalansen jevn.","sec3Note":"<strong>Sjekk monokompatibilitet:</strong> Klubb-PA-er, Bluetooth-høyttalere og mobiler legger ofte venstre og høyre sammen til <em>mono</em>. Hvis en ultrabred effekt plutselig låter hul eller tynn i mono, utligner fasekomponentene hverandre.","sec3BtnMono":"▶ 1. Smal monomiks (alt i midten)","sec3BtnStereo":"▶ 2. Bred stereomiks (Gitar V · Piano H)","sec3BtnPanSweep":"▶ 3. Panoreringssveip (Venstre → Midten → Høyre)","sec4Tag":"4. Dybde forfra og bakover","sec4Chip":"Klang • Delay • Direktelyd","sec4Title":"Den tredje dimensjonen: helt nær foran vs. svevende bak","sec4Lead":"En levende miks har tre akser: <strong>høyde</strong> (frekvenser), <strong>bredde</strong> (panorering) og <strong>dybde</strong> (foran ↔ bak). Hjernen vurderer avstand ut fra tre enkle signaler:","sec4Steps":["<strong>1. Tørt vs. vått (romklang):</strong> Jo mer direkte, tørr lyd som kommer frem, desto nærmere oppleves utøveren. Mye <em>romklang</em> skyver straks lyden lenger bak i rommet.","<strong>2. Klarhet (diskanttap):</strong> Luft demper høye frekvenser over avstand. En lys lyd føles nær; en forsiktig mørkere lyd (high-cut) føles lenger unna.","<strong>3. Pre-delay &amp; delay i stedet for endeløs klang:</strong> En kort <em>pre-delay</em> (20–50 ms før klanghalen) holder vokalen fremme samtidig som den får rom. Rytmisk <em>delay</em> skaper ofte renere dybde enn store klangtepper."],"sec4BtnDry":"▶ Nær & direkte (tørr, langt fremme)","sec4BtnWet":"▶ Fjern & myk (lavere, fyldig romklang)","sec5Tag":"5. Dynamikk, kompresjon & headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Styre nivåer uten å kvele musikken","sec5Lead":"<strong>Dynamikk</strong> er avstanden mellom svake og sterke partier. En <strong>kompressor</strong> fungerer som en lynrask automatisk fader som mykt temmer høye topper så svake detaljer forblir hørbare:","sec5Facts":[{"title":"Threshold (terskel)","text":"Nivået (f.eks. −18 dBFS) der kompressoren begynner å jobbe. Alt som er svakere passerer urørt."},{"title":"Ratio (forhold)","text":"Hvor kraftig topper over terskelen dempes: <code>2:1</code> er mykt, <code>4:1</code> tydelig, og <code>10:1+</code> oppfører seg som en limiter."},{"title":"Attack","text":"Hvor raskt den griper inn: <em>rask</em> (1–5 ms) glatter ut skarpe transienter; <em>langsom</em> (20–40 ms) slipper det første anslaget gjennom."},{"title":"Release","text":"Hvor raskt nivået vender tilbake til normalt – mest musikalsk når den puster i takt med låtens groove."}],"sec5Headroom":"<strong>Headroom &amp; digital klipping (<code>0 dBFS</code>):</strong> I digital lyd er <code>0 dBFS</code> et absolutt tak – alt over forvrenger skarpt (klipping). La det være omtrent <code>6 dB</code> headroom under miksing; først en ren <strong>limiter</strong> til slutt løfter sluttvolumet trygt.","sec6Tag":"6. Lytting & ørehelse","sec6Chip":"Fletcher-Munson & pauser","sec6Title":"Hvorfor rolig lytting beskytter både ørene og miksene dine","sec6Steps":["<strong>Volumfellen (Fletcher-Munson-kurven):</strong> Ved høyere volum oppfatter menneskeøret automatisk mer bass og diskant. Derfor lurer «1 dB høyere» oss nesten alltid til å tro at det låter bedre – utlign alltid volumet i A/B-sammenligninger!","<strong>Sjekk på lavt volum:</strong> Skru miksen ned til rolig samtalenivå. Hvis vokal, skarptromme og hovedmelodi fortsatt trer klart fram, fungerer balansen.","<strong>Ørepleie &amp; friske ører:</strong> Etter 30–45 minutter med konsentrert lytting venner ørene seg til skarp diskant eller tung bass. Bare 5 minutter med ekte stillhet nullstiller hørselen – og beskytter den for livet."],"sec6JumpArticle":"Artikkel: Kjerne, bitt & luft →","sec6JumpPhysics":"Til fysikk & klang →","sec6JumpArranging":"Til arrangering →"};
const MELODY_REFERENCE_COPY_NO = {"sec1Tag":"1. Steg, sprang & kontur","sec1Chip":"Hvorfor melodier fester seg","sec1Title":"Hva som gjør en melodi uforglemmelig","sec1Lead":"De største melodiene i musikkhistorien låter uanstrengt å synge – og det er ingen tilfeldighet. De balanserer <strong>myke trinnvise bevegelser</strong> (sekunder) med noen få velplasserte <strong>sprang</strong> som følelsesmessige utropstegn:","sec1LeftTitle":"Steg bærer flyten","sec1LeftText":"Når en melodi mest beveger seg i steg (f.eks. <code>Do – Re – Mi – Fa – Sol</code>), følger øret den like lett som naturlig tale. Steg skaper varme og sangbarhet.","sec1RightTitle":"Sprang skaper høydepunkter","sec1RightText":"Et stort sprang oppover (kvart, kvint, sekst eller oktav) åpner plutselig himmelen og gir gåsehud – særlig virkningsfullt når melodien deretter <strong>balanserer tilbake trinnvis i motsatt retning</strong>.","sec1Contours":"<strong>De 4 klassiske melodikonturene:</strong> <em>Bue</em> (stiger til en topp og faller rolig ned – den tidløse klassikeren), <em>Bølge</em> (bølger mykt opp og ned), <em>Stigende</em> (bygger energi inn mot et refreng) og <em>Synkende</em> (sukkende, forløsende).","sec1BtnStepwise":"▶ Sangbar buemelodi (steg + balansert sprang)","sec1BtnJumpy":"▶ Kontrast: Bare store sprang (urolig og vanskelig å huske)","sec2Tag":"2. Motiv, variasjon & sekvens","sec2Chip":"3 toner blir til en sang","sec2Title":"Gjentakelse med en vri: hemmeligheten bak ørehengere","sec2Lead":"Et <strong>motiv</strong> er det minste gjenkjennelige musikalske frøet – ofte bare 3 til 5 toner med en fengende rytme (tenk på Beethovens berømte <em>da-da-da-daaa</em>). Gode melodier kaster ikke nye ideer mot deg annenhver takt; de <strong>utvikler ett sterkt motiv</strong>:","sec2Items":["<strong>Eksakt gjentakelse:</strong> Øret elsker gjenkjennelse. Å høre et motiv to ganger låser det straks i minnet.","<strong>Sekvens (trinnvis forskyvning):</strong> Det samme motivet klatrer eller synker trinn for trinn (f.eks. <code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>), og skaper fremdrift med umiddelbar gjenkjennelighet.","<strong>Rytmisk variasjon:</strong> Nøyaktig de samme tonene med ny rytme (synkope, punktering eller pause) føles friskt samtidig som sammenhengen består.","<strong>Høydepunkt:</strong> På tredje runde bryter melodien ut av mønsteret og treffer sitt høyeste eller mest uttrykksfulle punkt."],"sec2BtnSeq":"▶ Melodisk sekvens (samme motiv klatrer trinn for trinn)","sec2BtnVar":"▶ Motiv + rytmisk variasjon (samme toner, ny groove)","sec3Tag":"3. Frasering & spørsmål–svar","sec3Chip":"Forsetning • Ettersetning • Pust","sec3Title":"Musikalsk tegnsetting: hvorfor pauser er like viktige som toner","sec3Lead":"En melodi uten pauser låter som en setning uten punktum eller komma. De fleste melodier samler seg i 2- eller 4-takters <strong>fraser</strong> som snakker sammen som <strong>spørsmål (forsetning)</strong> og <strong>svar (ettersetning)</strong>:","sec3Steps":["<strong>1. Det musikalske spørsmålet (halvkadens):</strong> Slutter på en uoppløst dominanttone (<code>V</code> – ofte <code>Re</code> eller <code>Ti</code>). Øret kjenner straks: «Her kommer det mer!»","<strong>2. Pusterommet (pause):</strong> Et lite rom av stillhet lar spørsmålet synke inn, gir sangeren luft og åpner for et kort band-fill.","<strong>3. Det musikalske svaret (helkadens):</strong> Gjentar starten på spørsmålet, og svinger så fredelig hjem til tonika (<code>I</code> / <code>Do</code>) – fullstendig ankomst."],"sec3BtnQuestion":"▶ Åpent spørsmål (blir hengende på V)","sec3BtnAnswer":"▶ Lukket svar (lander rolig på I)","sec3BtnPeriod":"▶ Komplett spørsmål–svar-periode","sec4Tag":"4. Akkordtoner vs. spenningstoner","sec4Chip":"Melodi møter harmoni","sec4Title":"Hvordan meloditoner gnisser mot og løser seg opp i akkordene","sec4Lead":"Over en akkord spiller de 7 skalatrinnene svært ulike roller – å høre den forskjellen låser opp den følelsesmessige kjernen i enhver melodi:","sec4Items":["<strong>Akkordtoner (<code>1, 3, 5</code> – stabile anker):</strong> Toner som tilhører den nåværende akkorden. Å lande på dem (særlig på tunge slag) låter trygt, klart og forankret.","<strong>Gjennomgangs- &amp; vekseltoner:</strong> Faller vanligvis på lette slag og binder to akkordtoner mykt sammen (f.eks. <code>C – D – E</code> over C-dur: <code>D</code> glir mykt fra <code>C</code> til <code>E</code>).","<strong>Appoggiatura / forslagstone (gåsehudtrikset):</strong> En akkordfremmed tone lander djervt på et <em>tungt</em> slag (f.eks. <code>A</code> over C-dur) og løses opp ett trinn ned til akkordtonen (<code>G</code>). Den korte gnisningen skaper umiskjennelig lengsel!"],"sec4BtnChordTones":"▶ Bare akkordtoner (stabilt, enkelt)","sec4BtnPassing":"▶ Med gjennomgangstoner og forslagstone (uttrykksfullt og levende)","sec5Tag":"5. Sangformer & dramatisk bue","sec5Chip":"Intro • Vers • Refreng • Bro","sec5Title":"Arkitekturen bak komplette låter","sec5Lead":"En hel låt setter sammen kontrasterende melodideler til en reise. Disse seks byggeklossene dukker opp i nesten hver pop-, rock- og viselåt:","sec5Parts":[{"name":"Intro","role":"Åpning & stemning","desc":"Setter tempo, toneart og lydverden – presenterer ofte hovedriffet eller akkordrunden før vokalen kommer inn."},{"name":"Vers","role":"Historie & oppbygning","desc":"Forteller historien og ligger vanligvis i et roligere, lavere stemmeleie så det finnes rom til å stige senere."},{"name":"Pre-chorus (før-refreng)","role":"Spenningsstigning","desc":"Et kort 2–4 takters løft som strammer til harmoni og melodi for å bygge forventning mot refrenget."},{"name":"Refreng","role":"Høydepunkt & hook","desc":"Det følelsesmessige hjertet i låten: den mest fengende melodien, ofte høyere leie, tydelig rytme og fyldigere arrangement."},{"name":"Bro (bridge)","role":"Kontrast & vendepunkt","desc":"Bryter bevisst ut etter andre refreng (nye akkorder, ny kontur) så det siste refrenget treffer sterkt igjen."},{"name":"Outro","role":"Avrunding & slutt","desc":"Roer energien ned, gjentar hooket eller lander på en minneverdig sluttakkord."}],"sec5FormLink":"Formlære","sec5Note":"<strong>To tidløse formmaler:</strong> Moderne låter bruker som regel <strong>vers–refreng-form</strong> (f.eks. <code>Intro – V1 – R – V2 – R – Bro – R – Outro</code>). Jazzstandarder, musikaler og mange Beatles-klassikere (som «Yesterday») bruker <strong>AABA-form</strong>: hovedtemaet to ganger (<code>A</code>), en kontrasterende midtdel (<code>B</code> / bro) og tilbake til <code>A</code>.","sec6Tag":"6. Hørelærekompass for melodier","sec6Chip":"4-stegsmetode","sec6Title":"Slik husker og noterer du melodier trygt","sec6Steps":["<strong>1. Kjenn konturen først, ikke enkeltoner:</strong> Tegn silhuetten i hodet – hvor stiger, synker eller hopper linjen?","<strong>2. Forankre første og siste tone i tonearten:</strong> Rett etter referansekadensen, hør hvilket solfège-trinn (<code>Do, Mi, Sol …</code>) frasen starter på og hvor den lander.","<strong>3. Skill rytme fra tonehøyde:</strong> Klapp eller si det rytmiske mønsteret først (åttendedeler, fjerdedeler, punkteringer), og sett deretter inn tonehøydene.","<strong>4. Syng den stille tilbake med én gang:</strong> Så snart du kan nynne en frase inni deg etter én avspilling, ligger den i arbeidsminnet og du kan granske hver tone i ro og mak."],"sec6JumpSolfege":"Til solfège & skalatrinn →","sec6JumpIntervals":"Til intervaller →","sec6JumpRhythm":"Til rytme & taktart →","sec6JumpArranging":"Til arrangering →"};
const COUNTERPOINT_REFERENCE_COPY_NO = {"sec1Tag":"1. Hva er kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"Når to melodier fører en likeverdig samtale","sec1Lead":"Begrepet <strong>kontrapunkt</strong> kommer fra latin <em>punctus contra punctum</em> – ordrett «punkt mot punkt» (punkt = note). I stedet for én melodi med stillestående akkordakkompagnement vever kontrapunktet <strong>to eller flere selvstendige melodilinjer</strong> inn i hverandre slik at hver stemme forblir sangbar alene, samtidig som alle sammen danner sammenhengende harmonier:","sec1LeftTitle":"Homofoni (vertikal)","sec1LeftText":"Én tydelig hovedmelodi leder an, mens de øvrige stemmene følger etter som et samlet akkordteppe under. Ideelt for låter der teksten står i sentrum.","sec1RightTitle":"Polyfoni / kontrapunkt (horisontal)","sec1RightText":"Flere likeverdige linjer beveger seg med sin egen kontur og sin egen rytme. Øret kan følge hver stemme enkeltvis eller nyte samspillet mellom dem.","sec1BtnHomo":"▶ Homofoni (melodi + blokkakkorder)","sec1BtnPoly":"▶ Kontrapunkt (to selvstendige stemmer)","sec2Tag":"2. De 4 stemmebevegelsene","sec2Chip":"Stemmeføringens ABC","sec2Title":"Hvordan to stemmer kan bevege seg i forhold til hverandre","sec2Lead":"Hver gang to stemmer beveger seg fra én tone til den neste, finnes det nøyaktig <strong>fire mulige bevegelsestyper</strong> – og de avgjør om stemmene smelter sammen eller skinner hver for seg:","sec2Motions":[{"name":"Motbevegelse (Motus contrarius)","desc":"Én stemme stiger mens den andre synker. Gullstandarden i kontrapunkt: skaper maksimal selvstendighet og åpen romfølelse."},{"name":"Sidebevegelse (Motus obliquus)","desc":"Én stemme ligger stille mens den andre beveger seg. Gir rolig forankring, tydelig fokus og grunnlag for uttrykksfulle forslag og forsinkede oppløsninger."},{"name":"Parallellbevegelse (Motus parallelus)","desc":"Begge stemmene går i samme retning med samme intervall. Varmt og fyldig i terser og sekster – men kvinter og oktaver smelter for tett sammen."},{"name":"Rett bevegelse (Motus rectus)","desc":"Begge stemmene går i samme retning med ulike intervaller (f.eks. ters → sekst). Brukt med måte holder det fremdriften i balanse."}],"sec2BtnContrary":"▶ Motbevegelse (åpner og lukker seg)","sec2BtnOblique":"▶ Sidebevegelse (én stemme holder tonen)","sec2BtnParallel":"▶ Parallellbevegelse (varme terser)","sec2BtnSimilar":"▶ Rett bevegelse (samme retning, nytt intervall)","sec3Tag":"3. Konsonans & parallellkvinter","sec3Chip":"Akustikk, ikke byråkrati","sec3Title":"Hvorfor parallellkvinter og -oktaver unngås i kontrapunkt","sec3Lead":"De berømte kontrapunktreglene er ikke vilkårlig pirk – de er anvendt akustikk med ett enkelt mål: <strong>å holde hver stemme tydelig hørbar og selvstendig</strong>:","sec3Items":["<strong>Fullkomne konsonanser (<code>1, 5, 8</code>):</strong> Prim, kvint og oktav har så enkle frekvensforhold at mange av overtonene deres faller sammen. Når to stemmer flytter seg i parallellkvinter eller -oktaver, smelter øret dem et øyeblikk sammen til én stemme – flerstemmigheten kollapser!","<strong>Ufullkomne konsonanser (<code>3, 6</code>):</strong> Terser og sekster er ryggraden i kontrapunkt: de låter varmt og rikt samtidig som begge stemmene forblir tydelig adskilt.","<strong>Dissonanser (<code>2, 4, 7, tritonus</code>):</strong> Gnisning gir liv og fremdrift. I streng stil hopper ikke dissonanser uforberedt inn – de kommer mykt inn som gjennomgangstoner eller overbundne forslag (synkoper) og løses opp trinnvis. Kvarten regnes bare som dissonans over dypeste stemme – akustisk er 4:3 en konsonans.","<strong>Rytmisk veksling &amp; adskilte høydepunkter:</strong> Når overstemmen hviler på en lang tone, blomstrer understemmen – og hver linje når sitt eget høydepunkt på ulikt tidspunkt."],"sec3BtnParFifths":"▶ Parallellkvinter (stemmene smelter til en hul blokk)","sec3BtnContraryThirds":"▶ Motbevegelse (klart og levende)","sec4Tag":"4. De 5 artene hos Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Steg for steg mot fritt kontrapunkt","sec4Lead":"Komponisten Johann Joseph Fux skapte et treningssystem som både Mozart, Haydn og Beethoven studerte. Over en rolig gitt melodi – <strong>cantus firmus</strong> – øver du fem stigende nivåer (<em>arter</em>):","sec4Species":[{"name":"1. art","role":"1 : 1 • Note mot note","desc":"Én konsonerende tone mot hver cantus-firmus-tone. Skjerper følelsen for motbevegelse og rene intervallvalg."},{"name":"2. art","role":"2 : 1 • To mot én","desc":"To halvnoter per cantus-tone. Introduserer flytende rytme og myke gjennomgangsdissonanser på ubetonte slag."},{"name":"3. art","role":"4 : 1 • Fire mot én","desc":"Fire fjerdedelsnoter per cantus-tone. Bygger livlige melodibuer med gjennomgangs- og vekseltoner."},{"name":"4. art","role":"Synkoper & forslag (suspensjoner)","desc":"En konsonerende tone bindes over taktstreken, gnisser kort som dissonans (f.eks. 7–6 eller 4–3) og smelter mykt ett steg ned."},{"name":"5. art","role":"Blomstrende kontrapunkt","desc":"Blander alle fire artene fritt til en uttrykksfull, smidig motstemme – ekte, levende musikk!"}],"sec4Note":"<strong>Lyttetips for 4. art:</strong> I det tredje eksempelet, lytt etter den korte gnisningen akkurat på hver ny basstone – det er den klassiske <strong>forholdningseffekten</strong> som gir gåsehud fra Palestrina og Bach til moderne filmmusikk.","sec4BtnSp1":"▶ 1. art (note mot note)","sec4BtnSp2":"▶ 2. art (2 : 1 med gjennomgangstoner)","sec4BtnSp4":"▶ 4. art (7–6-forholdningskjede)","sec5Tag":"5. Imitasjon, kanon & fuge","sec5Chip":"Én idé, mange stemmer","sec5Title":"Når stemmer gjentar og speiler hverandre","sec5Lead":"Kontrapunkt blir virkelig magisk når stemmene ikke bare passer sammen, men <strong>sender det samme musikalske temaet videre</strong> fra linje til linje:","sec5Items":["<strong>Imitasjon:</strong> Stemme 2 tar opp det samme motivet rett etter stemme 1 – ofte på samme tonehøyde, én oktav lavere eller én kvint høyere.","<strong>Kanon:</strong> Den strengeste formen for imitasjon. Hver stemme spiller eller synger nøyaktig samme melodi fra start til slutt, forskjøvet i tid (som «Fader Jakob»; i Pachelbels kanon danner tre fioliner kanonen over en gjentatt bass).","<strong>Fuge:</strong> Kronjuvelen (perfeksjonert av Johann Sebastian Bach). Én stemme presenterer temaet (<em>Dux</em>) alene, den neste svarer en kvint unna (<em>Comes</em>) mens stemme 1 spinner et kontrasterende <em>mottema</em>.","<strong>Speiling &amp; forvandlinger:</strong> Komponister snur et tema opp ned (<em>omvending</em> – hvert steg opp blir et steg ned), strekker det ut i sakte film (<em>augmentasjon</em>) eller spiller det baklengs (<em>kreps</em>)."],"sec5BtnCanon":"▶ Tostemt kanon (forskjøvet imitasjon)","sec5BtnInversion":"▶ Tema og omvending (speilkontrapunkt)","sec6Tag":"6. Kontrapunkt i dag & lyttekompass","sec6Chip":"Fra Bach til pop & film","sec6Title":"Hvor du hører kontrapunkt hver dag – og hvordan du følger det","sec6Lead":"Kontrapunkt er ikke bare for barokkorgel eller renessansekor: en jazz-<strong>walking bass</strong>, Paul McCartneys melodiske basslinjer i The Beatles, to svar-gitarer i rock, motmelodier i poprefrenger og episke filmtemaer bygger på nøyaktig de samme prinsippene.","sec6Steps":["<strong>1. Følg én stemme av gangen:</strong> Lytt til et parti to ganger – nynn først overstemmen stille med, og rett så hele oppmerksomheten mot den dypeste basslinjen.","<strong>2. Kjenn åpningen og lukkingen:</strong> Når overstemmen stiger mens bassen synker, hører du straks det åpne rommet i motbevegelsen.","<strong>3. Legg merke til forholdninger som søt gnisning:</strong> Lytt etter korte sammenstøt på tunge slag som løser seg mykt opp ett trinn ned.","<strong>4. Bruk det i egne arrangementer:</strong> Hold én stemme rolig når hovedmelodien er aktiv – og la motstemmen svare i pustepausene."],"sec6JumpMelody":"Til melodi & sangform →","sec6JumpIntervals":"Til intervaller →","sec6JumpChords":"Til akkorder →","sec6JumpArranging":"Til arrangering →"};
const INTONATION_REFERENCE_COPY_NO = {"sec1Tag":"1. Hva er intonasjon?","sec1Chip":"Cent & finstemming","sec1Title":"Mer enn «riktig eller galt» – kunsten å treffe tonen rent","sec1Lead":"<strong>Intonasjon</strong> betyr å lande rent på en tone i musikalsk sammenheng – i forhold til en grunntone, en akkord eller et ensemble, ikke bare alene. Musikere måler små tonehøydeavvik i <strong>cent</strong>: 100 cent tilsvarer én halvtone, og 1 200 cent tilsvarer én oktav.","sec1LeftTitle":"For lav (flat, − cent)","sec1LeftText":"Låter matt, tungt eller «sigende». I kor, strykere og blåsere skjer dette oftest når pustestøtten faller eller i nedadgående linjer.","sec1RightTitle":"For høy (skarp, + cent)","sec1RightText":"Låter klemt, anstrengt eller spisst. Skyldes ofte for mye spenning, lufttrykk eller grepstrykk – særlig i høye leier og sterke partier.","sec1BtnFlat":"▶ For lav (−25 ct)","sec1BtnClean":"▶ Rent (0 ct)","sec1BtnSharp":"▶ For høy (+25 ct)","sec2Tag":"2. Høre akustisk svevning","sec2Chip":"Innebygd kompass","sec2Title":"Hvorfor øret opplever sure toner som en «vugging»","sec2Lead":"Når to toner er litt ute av stemming, forsterker og utligner lydbølgene hverandre vekselvis og skaper en rytmisk pulsering kalt <strong>svevning</strong>. Jo lenger unna de er, desto raskere blaffrer det. Når tonen glir på plass, roer bølgene seg og forsvinner i en jevn glød. Hvor raskt avhenger også av tonehøyden: ved A4 (440 Hz) gir 30 cent omtrent 8 svevninger i sekundet og 10 cent omtrent 2,5 – én oktav lavere bare halvparten så mange.","sec2Facts":[{"name":"±30–35 ct (tydelig)","desc":"Rask, urolig blaffring – lett å oppdage og ideell å starte med."},{"name":"±15–20 ct (moderat)","desc":"Tydelig pulsering, som en myk tremolo over klangen."},{"name":"±5–10 ct (fin)","desc":"Langsom, rolig svelling – presisjonssonen for kor, orkestre og studioarbeid."},{"name":"0 ct (på plass)","desc":"Rolig glød og åpen resonans – tonen «klikker på plass»."}],"sec2BtnFast":"▶ Rask blaffring (+30 ct)","sec2BtnSlow":"▶ Langsom svevning (+10 ct)","sec2BtnLocked":"▶ På plass (0 ct)","sec3Tag":"3. Ren vs. likesvevende stemming","sec3Chip":"Hvorfor 5 : 4 låser seg på plass","sec3Title":"I en akkord låter «rent» annerledes enn på et piano","sec3Lead":"Et piano bruker <strong>likesvevende stemming</strong> (hver halvtone er nøyaktig 100 cent) så alle 24 tonearter fungerer like godt. Stemmer, strykere og blåsere kan justere hver tone underveis og stemme akkorder i <strong>ren stemming</strong> så overtonene faller sammen uten svevning:","sec3Ratios":[{"name":"Oktav (2 : 1)","offset":"0 ct","desc":"Identisk i begge systemer – helt stille, åpen og friksjonsfri."},{"name":"Ren kvint (3 : 2)","offset":"+2 ct","desc":"Bare ørsmå 2 cent videre enn på piano – den stødige ryggraden i ethvert ensemble."},{"name":"Stor ters (5 : 4)","offset":"−14 ct","desc":"Merkbart lavere enn på piano! I en durakkord gir denne lille avspenningen den varme, glødende roen."},{"name":"Liten ters (6 : 5)","offset":"+16 ct","desc":"Merkbart høyere enn på piano – gir mollakkorder klar ro i stedet for grumsete spenning."}],"sec3Note":"<strong>Greit å vite for treningen:</strong> I intonasjonstreneren regnes <em>ren stemming</em> mot bordunen eller akkorden som «rent» – akkurat slik kor, strykekvartetter og blåserekker stemmer i virkeligheten.","sec3BtnThirdEt":"▶ Likesvevende stor ters (+14 ct)","sec3BtnThirdJust":"▶ Ren stor ters (5 : 4)","sec3BtnChordCompare":"▶ Durakkord: likesvevende → ren","sec4Tag":"4. Kontekstavhengig intonasjon","sec4Chip":"Harmoni & melodi","sec4Title":"Samme tone trenger ulik finjustering etter rollen sin","sec4Lead":"God intonasjon er aldri stiv – musikere balanserer hele tiden <strong>vertikal</strong> (akkordisk) og <strong>horisontal</strong> (melodisk) lytting:","sec4Items":["<strong>Akkordterser (vertikalt):</strong> Slapp av litt på store terser (−14 ct) i liggende durakkorder og løft små terser varsomt (+16 ct) i mollakkorder til svevningen forsvinner.","<strong>Ledetoner (horisontalt):</strong> I melodilinjer lener ledetonen (f.eks. H på vei til C) seg ofte ørlite oppover mot måltonen for uttrykksfullt drag.","<strong>Grunntone &amp; kvint som anker:</strong> Bass og kvint bygger det harmoniske gulvet. Når de sitter fjellstøtt, faller terser og sekster nesten automatisk på plass.","<strong>Lydstyrke &amp; leie:</strong> Crescendoer og høye toner dytter lett stemmer og instrumenter for høyt – hold kroppen avspent og lytt nedover mot bassen."],"sec4BtnChordSharp":"▶ Durakkord: ters for høy (+18 ct over ren)","sec4BtnChordJust":"▶ Durakkord: rent stemt","sec4BtnMinorJust":"▶ Mollakkord: rent stemt","sec5Tag":"5. Vanlige feller i praksis","sec5Chip":"Stemme, strykere, blåsere","sec5Title":"Hva ulike instrumenter passer ekstra på","sec5Lead":"Hvert instrument har sine egne intonasjonsegenheter – kjenner du dem, korrigerer du på gehør på brøkdelen av et sekund:","sec5Tips":[{"name":"Stemme &amp; kor","desc":"Nedadgående fraser og lange holdte toner har en tendens til å synke; omvendt bør store slutters holdes avspent i stedet for å presses opp."},{"name":"Strykere (fiolin, cello …)","desc":"Bruk løse strenger som rene kvintreferanser og hør måltonen inni deg før du skifter posisjon."},{"name":"Blåsere (treblås &amp; messing)","desc":"Ansats, luftstrøm og romtemperatur flytter bestemte toner – å øve skalaer over en bordun bygger automatisk reflekskorreksjon."},{"name":"Gitar &amp; bånd","desc":"Å trykke for hardt eller dra strengen sideveis bøyer tonen for høyt; sett fingeren rett bak båndstaven med lett trykk."}],"sec6Tag":"6. Øvingskompass for fine ører","sec6Chip":"Treningsstrategi","sec6Title":"4 steg til trygg intonasjon","sec6Lead":"Fin intonasjon er ikke en medfødt gave – det er opptrent kjennskap. Bare noen få minutter daglig mot en stødig referanse skjerper hørselen merkbart:","sec6Steps":["<strong>1. La grunnmuren legge seg først:</strong> Ta inn bordunen eller akkorden et øyeblikk før du vurderer – lytt etter rolig «klikk på plass» fremfor en isolert tone.","<strong>2. Nynn lavt med:</strong> Når du er usikker, nynn referansen og så måltonen – stemmen din kjenner ofte straks om den vil opp eller ned.","<strong>3. Bruk hodetelefoner på moderat volum:</strong> Særlig ved ±5–15 cent er fin svevning langt tydeligere i hodetelefoner enn gjennom små mobilhøyttalere.","<strong>4. Kombiner bordun og trener:</strong> Spill eller syng langsomme skalaer over verktøyet <em>Bordun &amp; referansetone</em>, og skjerp så vurderingen fra nivå 1 til 5 i <em>Intonasjonstreneren</em>."],"sec6JumpIntervals":"Til intervaller →","sec6JumpVocals":"Til sang & stemme →","sec6JumpPhysics":"Til fysikk & klang →","sec6JumpTemperament":"Artikkel: Stemming & komma →"};
const TABLATURE_REFERENCE_COPY_NO = {"sec1Tag":"1. Seks linjer, seks strenger","sec1Chip":"Tynn streng øverst","sec1Title":"Et bilde av gripebrettet","sec1Lead":"<strong>Tabulatur</strong>, eller <strong>tab</strong> for kort, viser hvor du skal sette fingrene på gitaren. Hver linje står for én streng: den tynne, lyse <strong>e-strengen</strong> øverst, den tykke, dype <strong>E-strengen</strong> nederst.","sec1Memory":"<strong>Se det for deg:</strong> Legg gitaren flatt i fanget med strengene opp mot taket. Sett fra der du sitter, er den lyse e-strengen nå lengst unna – altså øverst, akkurat som i tabulaturen.","sec1FigTitle":"C-durakkord: tone for tone, deretter sammen","sec1FigText":"Fra venstre: A-strengen på 3. bånd, D-strengen på 2. bånd, løs G-streng, {h}-strengen på 1. bånd, løs lys e-streng. Helt til høyre klinger alle fem samtidig.","sec1BtnSeq":"Én etter én","sec1BtnAll":"Sammen","sec1Points":["Bokstavene til venstre er strengenavnene. Mange tabulaturer utelater dem.","«TAB» i starten forteller bare at dette er tabulatur, ikke et vanlig notesystem."],"sec2Tag":"2. Lese tallene","sec2Chip":"Bånd, ikke fingre","sec2Title":"Hvert tall er et bånd","sec2Lead":"Tallet forteller hvilket <strong>bånd</strong> du skal trykke ned strengen på. Båndene er feltene mellom metallstavene på halsen, og du teller dem fra gitarhodet.","sec2Points":["<strong>3</strong> betyr: trykk ned på 3. bånd. Det sier ikke hvilken finger du skal bruke.","<strong>0</strong> betyr løs streng: slå an strengen uten å trykke den ned.","<strong>x</strong> betyr dempet: du bare berører strengen, så den gir et klikk.","<strong>Ved siden av hverandre</strong> betyr etter hverandre, fra venstre mot høyre. <strong>Over hverandre</strong> betyr samtidig.","Hvis en linje ikke har noe tall, spiller du ikke den strengen."],"sec2FigTitle":"Et kort riff å lese med på","sec2FigText":"Det begynner slik: løs A-streng to ganger, A-strengen på 3. bånd, løs D-streng. Til slutt klinger to strenger samtidig. Markøren viser hvor du er.","sec2Btn":"Spill riffet","sec3Tag":"3. Tab, akkorddiagram eller noter?","sec3Chip":"Tre måter å skrive det på","sec3Title":"Den samme a-mollakkorden, tre ganger","sec3Lead":"Her viser tabulaturen og notene akkorden tone for tone. Akkorddiagrammet viser alt på én gang.","sec3Btn":"Lytt","sec3TabTitle":"Tab","sec3TabText":"<strong>Viser</strong> streng, bånd og rekkefølge. <strong>Mangler:</strong> tonenavnene og ofte rytmen.","sec3GripTitle":"Akkorddiagram","sec3GripLabel":"Akkorddiagram for a-moll, fra dype E-streng: ikke spill, løs, 2. bånd, 2. bånd, 1. bånd, løs","sec3GripText":"<strong>Viser</strong> hele grepet. Strengene går loddrett med den dype E-strengen til venstre, og x betyr ikke spill. <strong>Mangler:</strong> rekkefølge og rytme.","sec3NotesTitle":"Noter","sec3NotesText":"<strong>Viser</strong> tonehøyde og lengde, for ethvert instrument. <strong>Mangler:</strong> hvilken streng tonen skal spilles på.","sec3Tool":"Gripebrettet kan også vise enhver akkord som tabulatur. Trykk bare på «Som tab» der.","sec4Tag":"4. Rytme i tabulatur","sec4Chip":"Noen ganger med, noen ganger ikke","sec4Title":"Samme tall, ulik rytme","sec4Lead":"Tallene forteller hva du skal spille, men ikke hvor lenge det varer. Du møter tre løsninger:","sec4Points":["<strong>Uten rytme:</strong> Mange tabulaturer på nettet ser slik ut. Avstanden mellom tallene er i beste fall et hint.","<strong>Notehalser på taben:</strong> Streker og bjelker sitter rett på tallene eller under linjene.","<strong>Noter over:</strong> Notesystemet viser rytmen, tabulaturen viser hvor du skal spille."],"sec4LegendTitle":"Slik skriver Lauscher det","sec4LegendText":"Fra venstre: <strong>fjerdedelsnote</strong> med hals, to <strong>åttendedelsnoter</strong> med bjelke, <strong>halvnote</strong> med ring og hals, <strong>helnote</strong> med ring uten hals. Det finnes ingen fast regel, og andre bøker skriver det annerledes.","sec4ATitle":"Rytme A","sec4AText":"To fjerdedelsnoter, to åttendedelsnoter, én fjerdedelsnote.","sec4ABtn":"Spill rytme A","sec4BTitle":"Rytme B","sec4BText":"Fire åttendedelsnoter, deretter en halvnote.","sec4BBtn":"Spill rytme B","sec4Tip":"<strong>Tips:</strong> Lytt først, spill etterpå. Når klangen først sitter i øret, trenger taben bare å vise hvor du finner den.","sec4Article":"Artikkel: Stemmer denne taben? →","sec5Tag":"5. Spillesymboler","sec5Chip":"På trykk og på nett","sec5Title":"Hvordan en tone spilles","sec5Lead":"Symboler ved tallene viser spilleteknikken. Bildet viser det trykte tegnet, og ved siden av navnet ser du hvordan nettabulaturer skriver det.","sec5Hammer":"Slå bare an den første tonen. For den andre hamrer du en finger ned på strengen.","sec5Pull":"Slå bare an den første tonen. Trekk så fingeren av, så klinger den lavere tonen.","sec5Slide":"Fingeren glir langs strengen til neste tall, oppover eller nedover.","sec5Bend":"Skyv strengen sideveis til tonehøyden stiger. ½ betyr én halvtone høyere.","sec5Vibrato":"Gripefingeren beveger strengen lett, så tonen vibrerer.","sec5Palm":"Kanten av anslagshånden hviler lett på strengene ved stolen. Lyden blir kort og dempet.","sec5MuteName":"Dempet tone","sec5Mute":"Gripehånden berører bare strengen. Du hører et klikk, ikke en klar tone.","sec5Note":"Nettabulaturer er ikke alltid konsekvente. Ofte står det en tegnforklaring helt i starten eller slutten.","sec6Tag":"6. Stemming og kapo","sec6Chip":"Vanligvis øverst","sec6Title":"Stem først, spill etterpå","sec6Lead":"Hvis ingenting er angitt, bruker taben <strong>standardstemming</strong>, fra dyp til lys: E A D G {h} e. Annen stemming eller kapo står vanligvis øverst i taben.","sec6FigTitle":"Drop D","sec6FigText":"Den dype E-strengen stemmes én heltone ned til D. Da kan du spille kraftfulle akkorder på de tre dypeste strengene med én finger.","sec6Points":["<strong>Med kapo</strong> teller tallene fra kapoen: 0 er strengen fra kapoen, 2 er andre bånd etter den.","Med kapo på 2. bånd klinger alt to halvtoner høyere. Tallene forblir de samme."],"sec7Tag":"7. Bass og andre instrumenter","sec7Chip":"Linjer = strenger","sec7Title":"Fire strenger, fire linjer","sec7Lead":"Mange klimpreinstrumenter bruker tabulatur, vanligvis med én linje per streng. En <strong>bass</strong>-tab har fire: den lyse G-strengen øverst, den dype E-strengen nederst.","sec7FigTitle":"Basslinje i C-dur","sec7FigText":"På mobilen gjør hodetelefoner de dype tonene lettere å høre.","sec7Btn":"Spill basslinjen","sec7Points":["<strong>Ukulele:</strong> også fire linjer, nedenfra G C E A. G-strengen er vanligvis stemt lyst, så den nederste linjen er ikke den dypeste strengen.","<strong>Én oktav lavere:</strong> Gitar og bass klinger én oktav lavere enn notene deres skrives. For tabulatur spiller det ingen rolle, fordi den viser hvor du skal spille."],"linkTitle":"Tabulatur for gitar og bass","linkText":"Ved siden av noter finnes tabulatur: linjer står for strenger, tall for bånd.","linkBtn":"Teori: Tabulatur →"};
const SOLFEGE_STEPS_NO = [{"syllable":"Do","degree":"1. trinn (tonikagrunntone)","semitones":0,"resolvePath":[0],"resolveDesc":"Hviler allerede hjemme på tonika (Do gjentas for å bekrefte stabilitet)","color":"sage","character":"Fjellstø, fredelig, hjemkomst","desc":"Alle andre skalatrinn låner spenningen sin utelukkende fra forholdet til Do. Når en melodi lander på Do, puster øret ut."},{"syllable":"Re","degree":"2. trinn (supertonika)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Løser seg nedover til tonika: Re → Do","color":"peach","character":"Svevende, spørrende, i bevegelse","desc":"Re ligger behagelig mellom Do og Mi. Å stoppe en frase på Re låter åpent og spørrende – den lener seg naturlig ett steg ned i Do."},{"syllable":"Mi","degree":"3. trinn (stor ters)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Glir mykt ned skalaen: Mi → Re → Do","color":"sage","character":"Varm, lysende, trøstende, stabil","desc":"Mi definerer durkarakteren i tonearten. På vei hjem glir den fredelig gjennom Re ned til tonika Do."},{"syllable":"Fa","degree":"4. trinn (subdominant)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Løser seg nedover til tonika: Fa → Mi → Re → Do","color":"peach","character":"Vektig, alvorlig, trukket nedover","desc":"Fa ligger bare én halvtone over Mi! Det tette steget skaper sterk tyngdekraft nedover: Fa faller først inn i Mi og går hjem gjennom Re til Do."},{"syllable":"Sol","degree":"5. trinn (dominant)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Stiger oppover til øvre tonika: Sol → La → Ti → Do","color":"sage","character":"Strålende, åpen, sterk, andre anker","desc":"Fra Sol og oppover klatrer øvre halvdel av oktaven mot høye Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6. trinn (mollparallellens grunntone)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Stiger oppover til øvre tonika: La → Ti → Do","color":"lilac","character":"Lyrisk, øm, et snev av bittersøtt","desc":"La er også grunntonen i parallellmoll. I funksjonell durlytting stiger La gjennom ledetonen Ti inn i lyse øvre Do."},{"syllable":"Ti","degree":"7. trinn (ledetone)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Direkte ledetoneoppløsning opp: Ti → Do","color":"peach","character":"Magnetisk, påtrengende, lengtende oppover","desc":"Ti lener seg bare én halvtone under øvre Do. Ingen annen tone i skalaen lengter så intenst etter oppløsning som Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_NO = [{"syllable":"Do","degree":"1. trinn (tonikagrunntone)","semitones":0,"resolvePath":[0],"resolveDesc":"Hviler allerede på molltonika (Do gjentas for å bekrefte roen)","color":"sage","character":"Alvorlig hjemme, mørkt hvilepunkt","desc":"I moll er Do fortsatt grunntonen alt faller tilbake til. Molltreklangen Do – Me – Sol farger dette hjemmet mørkere og mer alvorlig enn i dur."},{"syllable":"Re","degree":"2. trinn (supertonika)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Løser seg nedover til tonika: Re → Do","color":"peach","character":"Urolig, søkende, som et sukk","desc":"Re ligger én heltone over Do. Med den lavere Me rett over seg føles Re trangere og mer urolig i moll – den synker tilbake i Do."},{"syllable":"Me","degree":"♭3. trinn (liten ters)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Går trinnvis ned skalaen: Me → Re → Do","color":"lilac","character":"Melankolsk, mørk og varm, ettertenksom","desc":"Me er den lille tersen som gjør tonearten til moll – nøyaktig én halvtone under Mi i dur. Denne ene tonen farger hele klangen vemodig eller ettertenksom."},{"syllable":"Fa","degree":"4. trinn (subdominant)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Løser seg nedover til tonika: Fa → Me → Re → Do","color":"peach","character":"Tung, klagende, trukket nedover","desc":"I moll ligger Fa én heltone over Me. Den bærer mollsubdominanten (iv) og synker gjennom Me og Re tilbake til Do."},{"syllable":"Sol","degree":"5. trinn (dominant)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Stiger oppover til øvre tonika: Sol → Le → Te → Do","color":"sage","character":"Stabil, åpen, andre anker","desc":"Kvinten er den samme i dur og moll. Fra Sol klatrer linjen gjennom øvre halvdel av mollskalaen til høye Do."},{"syllable":"Le","degree":"♭6. trinn (liten sekst)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Stiger oppover til øvre tonika: Le → Te → Do","color":"lilac","character":"Lengtende, smertefull, dramatisk","desc":"Le ligger bare én halvtone over Sol, så den trekker sterkt tilbake ned (Le → Sol) – typisk for klagende mollmelodier. Her hører du veien opp gjennom Te til høye Do."},{"syllable":"Te","degree":"♭7. trinn (liten septim)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Løser seg oppover til øvre tonika: Te → Do","color":"peach","character":"Myk, modal, uten ledetonepress","desc":"Te ligger én heltone under øvre Do, så den presser langt mindre enn Ti i dur. For en sterk avslutning hever harmonisk moll dette trinnet tilbake til Ti – du hører det i dur-V-akkorden i kadensen."}];
const KNOWLEDGE_ARTICLES_NO = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor trene gehøret?","subtitle":"Hva trente ører gir deg, hvem det passer for, og hvordan du kommer i gang","tag":"Grunnlag og motivasjon","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hvorfor hørelære?</span>
        <h2>Broen mellom hodet ditt og musikken</h2>
        <p class="article-lead">
          Kanskje kjenner du deg igjen: Du har en melodi i hodet eller hører en favorittlåt – men på instrumentet må du lete lenge før du treffer de riktige tonene. <strong>Hørelære</strong> trener opp akkurat denne forbindelsen: Det øret oppfatter, forstår du umiddelbart som mønstre, spenning og rytme.
        </p>

        <h3>Hva gir hørelære deg helt konkret?</h3>
        <ul class="article-steps-list">
          <li><strong>Plukke melodier og låter raskere på gehør:</strong> I stedet for å gjette én og én tone gjenkjenner du straks sprang (<em>«Det er en ren kvint opp!»</em>) og typiske akkordrekker (<em>«Det er I–V–vi–IV!»</em>).</li>
          <li><strong>Spille friere, improvisere og komponere:</strong> Når du vet hvordan en subdominant, en ledetone eller en synkope føles, finner du treffsikkert neste riktige klang når du jammer, skriver låter eller jobber i DAW-en.</li>
          <li><strong>Synge renere og spille tryggere sammen med andre:</strong> Øret ditt merker tidligere om en tone faktisk stemmer, hvordan to stemmer klinger sammen, og hvor den felles pulsen ligger i et band.</li>
          <li><strong>Høre noter og akkordskjemaer inni deg:</strong> Et noteark eller et akkordskjema er ikke lenger taus tekst – du hører i hodet hva som kommer før du slår an en eneste tone.</li>
        </ul>

        <h3>Hvem passer denne treningen for?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Nybegynnere og nysgjerrige (fra ca. 8 år)</h5>
            <p>Du trenger verken årevis med spilletimer eller å kunne lese noter flytende. Du lærer lekende lett gjennom å lytte og sammenligne – og bygger ekte musikalsk forståelse fra første dag.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister og sangere</h5>
            <p>Ideelt hvis du spiller gitar, piano, blåseinstrumenter eller synger, vil bli mindre avhengig av noter og kjenne harmoniske sammenhenger tydeligere i band eller kor.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Låtskrivere, beatmakere og produsenter</h5>
            <p>I DAW-en hjelper et trent øre deg med å gjenkjenne kadenser, basslinjer, grooves og frekvensroller for basstromme, skarptromme og perkusjon.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Viderekomne og eksamensforberedelse</h5>
            <p>Med akkordtrinn helt opp til tritonussubstitusjon, alle kromatiske intervaller, skjeve taktarter, presise EQ-bånd med rosa støy og toneartskifter i solfège får du også krevende utfordringer.</p>
          </div>
        </div>

        <h3>Den største myten: Trenger man «absolutt gehør»?</h3>
        <p>
          <strong>Nei!</strong> Absolutt gehør (å navngi en enkelt tone helt uten referanse) er det svært få som har – og i musikalsk hverdag trenger man det knapt. Nesten all musikk lever av <strong>relativt (funksjonelt) gehør</strong>: Hvordan oppfører toner og akkorder seg <em>i forhold til hverandre</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Umiddelbart bevis: Øret ditt gjenkjenner sammenhenger automatisk</h4>
          <p>Enten det er i C-dur eller F-dur: Så snart du hører en musikalsk sammenheng, kjenner øret spenningen i dominanten (<strong>V</strong>) og lettelsen ved å komme hjem til tonika (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Hør helkadens (I – IV – V7 – I)</button>
        </div>

        <h3>Slik blir du merkbart bedre (10-minuttersregelen)</h3>
        <ul class="article-steps-list">
          <li><strong>Hellere ofte og kort enn sjelden og lenge:</strong> 5 til 10 fokuserte minutter fire dager i uka slår alltid én to timers maratonøkt på søndag.</li>
          <li><strong>Vær aktivt med:</strong> Nynn tonen du leter etter stille for deg selv, tramp pulsen med foten, og sammenlign <strong>Ditt valg</strong> med <strong>Fasit</strong> etter en feil.</li>
          <li><strong>Nysgjerrighet fremfor press:</strong> Hver feil lærer hjernen din like mye som et treff – det er nettopp gjennom direkte sammenligning øret lærer fine nyanser.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Hvordan snakker man om musikk?","subtitle":"Del følelser, bilder og inntrykk på en enkel måte – helt uten fagspråk","tag":"Lytting og samtale","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Opplevelse og språk</span>
        <h2>Snakk om musikk uten å trenge noter eller fagord</h2>
        <p class="article-lead">
          En låt rører deg dypt, gjør deg urolig eller maler et tydelig bilde i hodet ditt – men straks noen spør: <em>«Vel, hva syntes du?»</em>, blir svaret ofte et hjelpeløst <em>«Ganske fint»</em> eller <em>«Ikke helt min greie»</em>. Hvorfor er det så vanskelig å sette ord på det vi hører – og hvordan blir det helt naturlig?
        </p>

        <p>
          Mange tier om musikk fordi de tror man må kunne noter, faguttrykk eller navn på instrumenter for å få lov til å delta i samtalen. Det stemmer ikke. I hverdagen – når man lytter sammen, etter en konsert, i undervisning eller på øving – handler det sjelden om det tekniske <strong>hvorfor</strong>. Det avgjørende er <strong>hva</strong>: Hva kjenner du? Hva legger du merke til? Hvordan forandrer klangen seg for deg gjennom stykket?
        </p>

        <div class="k-song-ref">
          <strong>Viktig poeng:</strong> Selv proffer, filmkomponister, orkestre og kordirigenter snakker i arbeidshverdagen først og fremst gjennom <em>følelser, bilder og kroppslige opplevelser</em>. En setning som <em>«I starten kjennes det som tett tåke, og midtveis åpner himmelen seg plutselig»</em> sier ofte mye mer musikalsk enn tørre fagmerkelapper.
        </div>

        <h3>1. Den viktigste grunnregelen: Fra dom til opplevelse</h3>
        <p>
          En dom som <em>«Det er kjedelig»</em>, <em>«Det er rart»</em> eller <em>«Det er kjempebra»</em> lukker samtalen fordi ingen vet hva som faktisk skjedde i øret ditt. En <strong>opplevelse</strong> derimot inviterer andre til å lytte med. Denne enkle tretrinnsbroen hjelper deg:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hvor i stykket?</strong> Forankre inntrykket i tid: <em>«Helt i starten»</em>, <em>«Idet det vokser i styrke»</em>, <em>«Rett før slutten»</em> eller <em>«Ved det plutselige bruddet»</em>.</li>
          <li><strong>Hva skjer der for meg?</strong> Hold deg bevisst til jeg-perspektivet: <em>«På meg virker det…»</em>, <em>«Der kjenner jeg…»</em>, <em>«For mine ører blir det da…»</em>.</li>
          <li><strong>Hva minner følelsen om?</strong> Bruk helt vanlige ord fra rom, temperatur, bevegelse eller stemning: <em>«trangt»</em>, <em>«varmt»</em>, <em>«jagende»</em>, <em>«som å puste ut»</em>.</li>
        </ul>

        <h3>2. Seks enkle lytteområder for hverdagen</h3>
        <p>
          Du trenger ikke et stort spesialvokabular. Nesten alt musikk vekker i oss kan beskrives gjennom seks hverdagslige sanseområder som alle forstår med én gang:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Stemning og følelsestone</h5>
            <p>Gå ett steg videre fra «trist» og «glad»: Høres det mer <em>trøstende, vemodig, lengtende, stolt, lekent, rastløst, sårbart, høytidelig, ironisk, trygt, forsonende</em> eller <em>bittersøtt</em> ut? Ekstra treffende blir det når du beskriver blandinger: <em>«Lett på overflaten, men med en alvorlig undertone.»</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Rom, nærhet og tetthet</h5>
            <p>Hvor fullt og nært kjennes øyeblikket? Nyttige kontraster er <em>trangt, tett, kompakt, overfylt, tungt</em> mot <em>vidt, luftig, gjennomsiktig, ryddig, skjørt</em> – og <em>helt nært (som om noen hvisker i øret)</em> mot <em>langt borte / som i en stor sal</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Farge, varme og overflate</h5>
            <p>Tenk deg at du kunne ta på eller se klangen: Er den <em>varm, gyllen, fløyelsmyk, matt, jordnær, røykfylt, myk</em> – eller mer <em>kjølig, sølvaktig, glassklar, lys, skarp, kantete, kornete, ru, metallisk</em>? Tyngde hjelper også: <em>tung som bly</em> mot <em>fjærlett</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Bevegelse og kroppslig driv</h5>
            <p>Hva gjør kroppen din (eller hva får den lyst til å gjøre)? Ord fulle av liv: <em>fremoverdrivende, spretten, slepende, marsjerende, snublende, svaiende, kretsende, andpusten, tilbakelent, nølende</em>. Spør deg selv: <em>Drar musikken meg med – eller holder den meg igjen?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Spenning, pust og forløp</h5>
            <p>Hvert stykke forteller en liten reise: <em>ta fart, vente, vippepunkt, befrielse, brå stans, tilbaketrekning, et åpent spørsmål, å lande, etterklang</em>. Setninger som <em>«Der holder jeg pusten inni meg»</em> eller <em>«Der slipper endelig presset»</em> treffer blink.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Samspill mellom stemmene</h5>
            <p>Også uten å nevne instrumenter kan du skildre samspillet: <em>«Én stemme trer frem og forteller, mens resten legger et mykt teppe under»</em>, <em>«som en lek med spørsmål og svar»</em>, <em>«alle drar i samme retning»</em> eller <em>«plutselig snakker alle i munnen på hverandre»</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttesjekk: Kjenn den samme klangforskjellen helt uten fagord</h4>
          <p>Ikke tenk på «riktige toner» i disse tre korte parene – legg bare merke til hvilket <strong>hverdagsord</strong> som spontant dukker opp i kroppen:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Trangt og tett</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Vidt og luftig</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Varmt og mykt</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Lyst og spisst</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Drivende fremover</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Svevende og rolig</button>
          </div>
        </div>

        <h3>3. Hva som hjelper samtalen – og hva som bremser den</h3>
        <p>
          Enkelte velmente uttrykk gjør dessverre samtalen trang med én gang eller skaper misforståelser – særlig når folk med ulik bakgrunn snakker sammen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lite hjelpsomt og uklart</h5>
            <p><strong>Tomme merkelapper:</strong> «Bra / dårlig / billig / profesjonelt / umusikalsk.» De feller bare en dom, og lar den andre lure på hva som egentlig rørte eller forstyrret deg.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Tydelig og inviterende</h5>
            <p><strong>Beskriv virkningen:</strong> «Den rolige starten drar meg rett inn – i midtpartiet blir stemningen derimot litt for jagende og skarp for meg.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Halvgjette fagord</h5>
            <p>Ord som «falskt», «atonalt», «overstyrt», «for mye dynamikk» eller «surt» når man egentlig mener «det gnisser», «det blir for spisst» eller «jeg savner varme» – fagfolk legger ofte noe helt annet i de tekniske begrepene.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ærlig bildespråk</h5>
            <p>Vær heller direkte: «Jeg kan ikke fagordet, men akkurat der kjennes det som om to kanter gnisser mot hverandre før det mykner opp igjen.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Persondommer og båser</h5>
            <p>«Han har ingen innlevelse» eller «Typisk heismusikk / ren kommers.» Å sette merkelapper på folk eller sjangre gjør samtalen defensiv med én gang.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Pek på øyeblikk og kontrast</h5>
            <p>«For meg flyter hele dette partiet så jevnt avgårde at jeg savner en liten krok eller kant å holde meg fast i.»</p>
          </div>
        </div>

        <h3>4. Oversetteren: Fra «liksom…» til klare setninger</h3>
        <p>
          Ofte skal det bare et lite dytt til for å gjøre en vag magefølelse om til en treffende setning. Disse seks hverdags­eksemplene viser hvor enkelt det er:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: «Høres liksom rart / surt ut.»</strong>
              <span>Bedre: «På det stedet er det noe som gnisser litt for meg – urolig, nesten som å miste balansen et øyeblikk.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: «Skikkelig kjedelig.»</strong>
              <span>Bedre: «Det blir veldig lenge i samme stemning; jeg går og venter på et lite brudd eller skifte.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: «Bare helt sykt fint!»</strong>
              <span>Bedre: «I den overgangen åpner rommet seg skikkelig opp – plutselig kan jeg trekke pusten dypt.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: «Det går liksom for fort.»</strong>
              <span>Bedre: «For meg hoper ting seg litt opp der – det kjennes stresset selv om tempoet egentlig er det samme.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: «For høyt / slitsomt!»</strong>
              <span>Bedre: «I det sterke partiet pakker alt seg veldig tett sammen og blir hardt og stikkende i ørene mine.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stedet for: «Bare trist musikk.»</strong>
              <span>Bedre: «Det virker ikke fortvilet, men heller stille, tilbakeskuende og litt trøstende, som en sen kveld.»</span>
            </div>
          </div>
        </div>

        <h3>5. Tips til ulike situasjoner</h3>
        <ul class="article-steps-list">
          <li><strong>Etter en konsert eller når du lytter med venner:</strong> Bytt ut <em>«Likte du det?»</em> med spørsmål som <em>«Hvilket øyeblikk husker du best?»</em>, <em>«Hvilken tid på døgnet eller filmscene passer til dette?»</em> eller <em>«Hvor fanget musikken deg – og hvor mistet du tråden?»</em></li>
          <li><strong>I kor, band eller spilletimer:</strong> Speil det som allerede fungerer før du ønsker deg en endring (<em>«Versene låter allerede nydelig vart og tilbaketrukket – i siste del ønsker jeg meg enda mer glød og løft»</em>). Og når du selv lærer eller synger: Våg å si <em>«Der kjennes det trangt/tungt/jagende for meg»</em> – akkurat slike ærlige inntrykk kan lærere omsette direkte til god hjelp!</li>
          <li><strong>Når to mennesker hører helt forskjellige ting:</strong> Det som låter <em>trøstende</em> for deg, kan oppleves som <em>vemodig</em> eller kjølig for en annen. I musikk finnes det ikke noe riktig eller galt ved følelser – egne minner, kultur og dagsform lytter alltid med. Det er nettopp ulikhetene som gjør samtalen spennende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Huskelapp til neste musikksamtale (4 enkle spørsmål)</h4>
          <p>Når ordene stopper opp, plukker du bare ut <strong>ett</strong> av disse fire spørsmålene:</p>
          <ul class="article-steps-list">
            <li><strong>Farge og følelse:</strong> Er det mest varmt, mykt og mørkt – eller lyst, kjølig og spisst?</li>
            <li><strong>Rom:</strong> Virker det trangt og nært – eller vidt, åpent og luftig?</li>
            <li><strong>Bevegelse:</strong> Driver det fremover, vugger det, hakker det – eller står det stille?</li>
            <li><strong>Forløp:</strong> Hvilket øyeblikk endrer plutselig følelsen i stykket?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Formlære","subtitle":"Hør hvordan deler settes sammen i todelt og tredelt sangform, rondo, variasjoner og sonateform","tag":"Musikalsk form","extraCopy":{"sentence":["Setningen tar fart","Med de samme tre tonene kan også en setning begynne. Her menes en melodiform, ikke en sats i en sonate. Ideen gjentas med én gang, ofte på en annen tonehøyde. Deretter blir byggesteinene kortere og driver mot slutten. Perioden spør og svarer, mens setningen styrer rett mot et mål.","▶ Hør setningen"],"strophic":["Strofisk sang","Hvert vers har ny tekst, men musikken forblir den samme. Dermed kan du synge med allerede etter første vers. Mange folkesanger fungerer slik, og Schubert tonesatte også «Heidenröslein» som en strofisk sang."],"through":["Gjennomkomponert","Her får hvert avsnitt sin egen musikk. Slik kan en sang følge historien sin steg for steg, som i Schuberts «Erlkönig». Der holder det bankende pianoet alt sammen. Lytt ved overgangene: Dukker noe kjent opp igjen noe sted?"],"bar":["Barform AAB","To like deler, kalt stoller, leder frem til en ny tredje del, avsangen. Allerede middelalderens minnesangere bygde strofene sine slik, og senere mange koraler, for eksempel «Wachet auf, ruft uns die Stimme». I motsetning til AABA slutter stykket med B her."],"blues":["Tolvtakters blues","Mange bluesvers følger også AAB, her som tre linjer på fire takter hver. Den første linjen gjentas, og den tredje svarer. Under veksler akkordene mellom første, fjerde og femte trinn: I, IV og V. Lytt til starten av hver linje. Den andre begynner på IV, den tredje på V."],"aaba":["Sangform AABA","Mange jazzstandarder følger denne planen, også «Yesterday» av The Beatles. Tema A kommer to ganger rett etter hverandre til det sitter i øret. Så bringer B, broen, noe nytt og lar slutten stå åpen. Nynn videre før A vender tilbake. Ofte varer hver del åtte takter, her bare to."],"verseChorus":"Pop- og rockelåter veksler som regel mellom vers og refreng. Verset har ny tekst hver gang, mens refrenget vender tilbake med de samme ordene. Les her hvordan intro, pre-chorus og bridge hører sammen:","sonataKey":"Her hører du en hel sats i miniatyr. 1 står for hovedtemaet, 2 for sidetemaet og pilen for overgangen. 1′ er hovedtemaet i forandret skikkelse.","sonataCompare":"Den lange tonen i hovedtemaet er C, grunntonen. Spill av eksposisjonen og reprisen rett etter hverandre, og nynn den på slutten av hver del. I eksposisjonen slutter sidetemaet på en annen tone, G. I reprisen møter du din C igjen, én oktav dypere."},"render":() => renderMusicalFormArticle({
      heading: "Når kommer begynnelsen tilbake?",
      lead: "Musikalsk form er måten delene i et stykke henger sammen på. Nynn begynnelsen og lytt deretter etter gjentakelse, variasjon og kontrast. Hva kommer tilbake nøyaktig slik du husker det? Hva endrer seg? Hva låter helt nytt?",
      periodTitle: "Fra motiv til periode",
      period: "Et motiv er en kort, gjenkjennelig idé. Flere motiver kan danne en frase du kan synge på ett pust. Lytt til de samme tre tonene i starten av hver halvdel i denne perioden. Forsetningen lar et spørsmål stå åpent. Ettersetningen svarer med en sterkere kadens.",
      periodPlay: "▶ Lytt til spørsmål og svar",
      letters: "For større deler bruker vi bokstaver. Første del er A. Kommer den uendret tilbake, skriver du A igjen. En endret tilbakekomst er A′ og en ny del er B. Hver del i disse miniatyrene varer i to takter.",
      binary: ["Todelt form", "A stiger i to sprang og vender tilbake til starttonen. B begynner høyt og synker i tre lengre toner. Her slutter musikken med B."],
      ternary: ["Tredelt form", "Begynnelsen er den samme. Nynn de første tonene av A på slutten av B. Denne gangen vender hele åpningsdelen tilbake og rammer inn midtdelen."],
      rondo: ["Rondo", "A kommer stadig tilbake som refreng. Ulike episoder veksler med den. Kjenner du igjen C på de tre raske gjentakelsene av en dyp tone?"],
      variations: ["Tema med variasjoner", "Temaet A forblir hørbart i hver variasjon. I A′ endres bare rytmen. I A″ fyller ekstra toner ut sprangene. Legg merke til første og siste tone."],
      sonataTitle: "Sonatesatsform",
      sonata: "En sonate kan bestå av flere satser. Sonatesatsformen beskriver oppbygningen av én enkelt sats. Lytt til hvilken toneart et kjent tema vender tilbake i.",
      stages: [
        ["Eksposisjon", "Hovedtemaet begynner for eksempel i C-dur. En overgang leder til sidetemaet, her i G-dur."],
        ["Gjennomføring", "Et kort motiv vandrer gjennom ulike tonearter. Noen ganger kjenner du det igjen bare på rytmen."],
        ["Reprise", "Hovedtemaet vender tilbake. Nå står også sidetemaet i hovedtonearten C-dur. En coda kan avrunde satsen."]
      ],
      tipTitle: "Tegn kart over et stykke på gehør",
      tip: "Skriv en rekke bokstaver for en favorittlåt. Marker grensene ved pauser eller tydelige kadenser på første lytting. Lytt én gang til for å sjekke om hver grense bringer ny musikk. Hvis teksten endrer seg i neste vers mens melodien er lik, beholder du samme bokstav.",
      more: "Melodi & sangform"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Musikkhistorie og epoker","subtitle":"Sju stopp fra middelalderen til i dag med lytteeksempler og verktips","tag":"Lytting og læring","render":() => renderMusicHistoryArticle({
      heading: "Hvor mange stemmer hører du?",
      lead: "Spill av de to første eksemplene rett etter hverandre. Melodien forblir den samme. Hva endrer seg når en andre stemme kommer inn?",
      examples: "Årstallene gir en grov pekepinn for vestlig kunstmusikk. Stiler overlapper hverandre. Knappene spiller korte eksempler skrevet spesielt for denne artikkelen. Verkene som nevnes er forslag til videre lytting.",
      since: "Siden 1945",
      listen: "Lytt for eksempel til",
      medieval: ["Middelalderen", "Hildegard von Bingen skrev sanger til gudstjenesten i klosteret sitt. Selv når mange synger den samme melodien sammen, hører du én enkelt melodilinje. Det kalles monofoni. I middelalderen vokste også musikk med flere selvstendige stemmer fram.", "Én melodi"],
      renaissance: ["Renessansen", "Trykte noter hjalp musikkstykker med å spre seg vidt og bredt. I motettene til Josquin des Prez tar stemmene opp musikalske ideer fra hverandre. Lytt til hvordan den dypere stemmen etterligner starten til den lysere. Det kalles imitasjon.", "To stemmer"],
      baroque: ["Barokken", "De første offentlige operahusene åpnet i Venezia. Fra Vivaldi til Bach brukte komponister ofte basso continuo. Instrumenter som cembalo eller lutt spilte akkorder over en basslinje. Her flytter et kort motiv seg trinnvis nedover over bassen. Det kalles en sekvens.", "Sekvens"],
      classical: ["Wienerklassisismen", "Haydn, Mozart og Beethoven formet konsertlivet i Wien. Lytt til de brutte akkordene i akkompagnementet. Melodien over starter to ganger på samme måte. Hvilken avslutning låter som et spørsmål, og hvilken som et svar?", "Spørsmål og svar"],
      romantic: ["Romantikken", "I salonger og konsertsaler fikk pianister melodiene til å synge. Clara Schumann og Frédéric Chopin opptrådte begge som pianister. Følg overstemmen mens den synker i halvtoner før den stiger igjen til slutt.", "Kromatisk linje"],
      modern: ["Tidlig modernisme", "Komponister i Paris eksperimenterte med klangfarge og rytme. Stravinskijs ballett Vårofferet er full av uventede aksenter. Tell åtte jevne slag her. Aksentene deler dem i to grupper på tre og én gruppe på to.", "Aksenter 3 + 3 + 2"],
      contemporary: ["Etterkrigstiden til i dag", "Elektronisk musikk, minimalisme og mange andre retninger lever side om side. Steve Reich jobber med gjentatte mønstre. Caroline Shaw kombinerer sang, tale og hvisking i Partita for 8 Voices. I dette eksempelet får mønsteret én ny tone for hver gjentakelse.", "Voksende mønster"],
      tipTitle: "Ett spor er sjelden nok",
      tip: "Sammenlign barokkeksempelet med det minimalistiske eksempelet. Begge bruker gjentakelse. Flytter motivet seg til en annen tonehøyde, eller blir det lengre? Beskriv det du hører før du prøver å plassere musikken i en epoke.",
      world: "Verdens musikksystemer"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musikalske sjangre og former","subtitle":"Fra sonate til rekviem. Hvem spiller musikken, og til hvilken anledning?","tag":"Lytting og læring","render":() => renderMusicalGenresArticle({
      heading: "Hva kan instrumentene fortelle deg?",
      lead: "En fiolin og et piano spiller sammen. Gjør det stykket automatisk til en sonate? Besetningen gir deg et første spor. Også anledningen, teksten og oppbygningen hjelper deg med å kjenne igjen sjangeren eller verktypen.",
      exampleTitle: "Ett verk, tre spørsmål",
      example: "Hva er Beethovens femte? En symfoni – det er sjangeren. Hvordan er første sats bygget opp? Den følger sonatesatsformen. Hvilken epoke tilhører den? Wienerklassisismen.",
      demos: "Knappene spiller korte eksempler skrevet for denne artikkelen. Anbefalingene er hele verk du kan utforske på egen hånd.",
      listen: "Lytt gjerne til",
      instruments: "Hvem spiller melodien?",
      sonata: ["Sonate", "En sonate har ofte flere satser. Den kan være skrevet for ett instrument alene eller for to instrumenter. Her svarer pianoet fiolinen, og de avslutter sammen.", "Fiolin og piano"],
      quartet: ["Strykekvartett", "Navnet beskriver både gruppen og et verk skrevet for den. To fioliner, en bratsj og en cello spiller hver sin selvstendige stemme. Tell innsatsene fra det dypeste til det lyseste instrumentet.", "Fire innsatser"],
      symphony: ["Symfoni", "En symfoni er et orkesterverk, som regel i flere satser. Enkelte instrumenter kan tre frem et øyeblikk. Hør hvordan messingblåserne overtar melodien fra strykerne.", "Orkester"],
      concerto: ["Solokonsert", "Et soloinstrument er orkesterets samtalepartner. Begynnelsen er den samme som i symfonieksempelet. Denne gangen svarer et piano med et raskt løp før hele orkesteret vender tilbake. Tutti betyr alle sammen.", "Solo og tutti"],
      movement: "Hvordan beveger musikken seg?",
      march: ["Marsj", "Et jevnt steg driver en marsj fremover, ofte i 2/4- eller 4/4-takt. Tell én, to gjennom eksempelet. Den dype basstonen faller på én.", "Todelt taktart"],
      waltz: ["Vals", "En vals er en dans i tredelt taktart. Melodien bruker her de samme tonene som marsjen. Hvor mange lette akkorder følger nå etter hver basstone?", "Tredelt taktart"],
      suite: ["Suite", "En suite samler flere frittstående stykker. En barokksuite inneholder ofte danser som allemande, courante, sarabande og gigue. En suite kan også bestå av musikk fra en ballett."],
      voices: "Hvilken historie forteller stemmen?",
      lied: ["Kunstsang (Lied)", "En kunstsang, på tysk kalt Lied, setter ofte musikk til et dikt for sangstemme og piano. Pianoet kan male stemningen eller kommentere teksten. Her gjentar pianoet den ordløse sanglinjen.", "Stemme og piano"],
      opera: ["Opera", "Sangere spiller roller i et drama på scenen. Resitativet følger ofte talerytmen. I en arie kan en rollefigur dvele lenger ved en følelse."],
      oratorio: ["Oratorium", "Solister, kor og orkester forteller ofte en bibelsk historie, som regel uten scenografi. Oratorier inneholder også arier og resitativer. På én enkelt arie hører man sjelden om det er en opera eller et oratorium."],
      texts: "Hvilken tekst settes det musikk til?",
      cantata: ["Kantate", "En kantate samler ofte flere satser for sangstemmer og instrumenter. Den kan være kirkelig eller verdslig. Bach skrev mange kirkekantater til bestemte søndager og høytidsdager."],
      mass: ["Messe", "En messe setter musikk til liturgiske tekster som Kyrie, Gloria, Credo, Sanctus og Agnus Dei. Hør hvordan fire korstemmer beveger seg sammen i samme rytme fra akkord til akkord.", "Fire korstemmer"],
      requiem: ["Rekviem", "Et rekviem var opprinnelig en dødsmesse. Navnet kommer fra åpningsordene «Requiem aeternam», som betyr evig hvile. Senere komponister har også skrevet minneverk med fritt valgte tekster."],
      tipTitle: "Lytt én gang til",
      tip: "Sammenlign symfonien og solokonserten. Hvem svarer på den samme åpningen? I et helt verk kan du lytte etter om det instrumentet stadig tar ledelsen. En kort solo alene er ikke nok til å kjenne igjen en solokonsert.",
      more: "Orkestre og ensembler"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"4-akkord-fenomenet","subtitle":"Hvorfor hundrevis av verdenshits klarer seg med de samme fire trinnene","tag":"Kadenser og pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenser i popmusikk</span>
        <h2>Hvorfor holder 4 akkorder til 1 000 verdenshits?</h2>
        <p class="article-lead">
          Fra The Beatles (<em>Let It Be</em>) via Adele (<em>Someone Like You</em>) til Green Day og Taylor Swift: Gang på gang møter vi nøyaktig den samme formelen: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hør formelen med én gang (i C-dur: C – G – Am – F):</h4>
          <p>Legg merke til hvordan stemningen skifter fra takt til takt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Spill av popkadens (I – V – vi – IV)</button>
        </div>

        <h3>Psykologien bak de 4 taktene</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – Tonika (I):</strong> Alt begynner stabilt, klart og velkjent. Vi vet umiddelbart hvor vi hører hjemme.
          </li>
          <li>
            <strong>Takt 2 – Dominant (V):</strong> Det oppstår vidde og et første fremoverdriv.
          </li>
          <li>
            <strong>Takt 3 – Mollparallell (vi):</strong> Her skjer magien! I stedet for å gå tilbake til tonika svinger musikken av i en <em>skuffende kadens</em>. Plutselig blander en varm, litt vemodig følelse seg inn i låten.
          </li>
          <li>
            <strong>Takt 4 – Subdominant (IV):</strong> Den fjerde takten løser ikke spørsmålet helt, men virker som et åpent innpust – perfekt for å hoppe sømløst rett tilbake til takt 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Trikset med startpunktet</h4>
          <p>
            Mange produsenter bruker nøyaktig de samme fire akkordene, men starter bare runden på den 3. akkorden (altså på mollparallellen: <strong>vi – IV – I – V</strong>), slik Toto gjør i refrenget på <em>Africa</em>. Straks låter den samme loopen mer dramatisk og alvorlig (som i <em>Numb</em> av Linkin Park eller <em>Save Tonight</em> av Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Sammenlign mollvariant (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetisme i øret: Ledetone og tritonus","subtitle":"Hvordan to halvtoner får hjernen vår til å lengte etter oppløsning","tag":"Spenning og oppløsning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdekraft</span>
        <h2>Hvorfor trekker musikk oss mot seg som en magnet?</h2>
        <p class="article-lead">
          Når vi lytter til tonal musikk, oppfatter vi ikke toner isolert, men kjenner krefter mellom dem – nesten som tyngdekraft eller magnetisme. To fenomener står for det meste av denne kraften.
        </p>

        <h3>1. Ledetonen (7 → 1)</h3>
        <p>
          I en durskala ligger det bare ett eneste halvtonetrinn mellom den 7. tonen (i C-dur er det <strong>H</strong>) og den øvre grunntonen (<strong>C</strong>). Spiller du en skala fra C opp til H og stopper brått, protesterer øret nærmest av seg selv:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala til H (uoppløst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hør oppløsning H → C</button>
        </div>

        <h3>2. Tritonuskollapsen (V7 → I)</h3>
        <p>
          Enda sterkere blir dragningen når vi legger til den lille septimen (<strong>F</strong>) på dominanten (G-dur). Nå møtes to tangenter i akkorden <strong>G7</strong> som gnisser mot hverandre i avstanden til en <strong>tritonus</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. trinn) vil en halvtone opp til <strong>C</strong>.</li>
          <li><strong>F</strong> (4. trinn) vil en halvtone ned til <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hør begge tonene isolert idet de faller innover:</h4>
          <p>Først klinger F og H sammen (skarp spenning), deretter faller de innover mot E og C (ren forløsning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Hør tritonuskollaps (F+H → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Gåsehudtrikset: Mollsubdominant (iv → I)","subtitle":"Fra The Beatles til Radiohead og Disney: Når dur blir kortvarig vemodig","tag":"Låtskriverhemmelighet","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoniske farger</span>
        <h2>Pophistoriens vakreste akkordskifte?</h2>
        <p class="article-lead">
          Se for deg en varm sommerdag (durtonika <strong>I</strong>), en lys sky driver forbi (subdominant <strong>IV</strong>) – og plutselig farges himmelen gyllen og vemodig et lite øyeblikk før solen bryter gjennom igjen.
        </p>

        <h3>Hva skjer i IV → iv → I?</h3>
        <p>
          I C-dur er subdominanten en <strong>F-dur-treklang (F – A – C)</strong>. Hvis vi nå senker den midterste tonen <strong>A</strong> med én halvtone ned til <strong>Ass</strong>, blir den til <strong>F-moll (iv)</strong>. Denne tonen <strong>Ass</strong> er «lånt» fra C-moll og glir deretter silkemykt videre ned til <strong>G</strong> i C-dur-akkorden (<strong>A → Ass → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hør den direkte sammenligningen:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Vanlig: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Med molltriks: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kjente låter med akkurat denne effekten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (hele verset og refrenget: G – H – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (i før-refrenget)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Utallige klassiske finaler fra <strong>Disney og Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonans og dissonans: Når lydbølger danser","subtitle":"Fra frekvensforhold og kritisk båndbredde til kontekstens magi","tag":"Fysikk og akustikk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysikk og psykoakustikk</span>
        <h2>Dissonans betyr ikke «feil» – men spenning!</h2>
        <p class="article-lead">
          Ofte tenker man at <strong>konsonans</strong> betyr «pent» og <strong>dissonans</strong> betyr «feil». I virkeligheten er de to poler som i det hele tatt gjør musikk fortellende: Konsonans er <em>å lande og hvile</em>, mens dissonans er <em>oppbrudd, nerve og drivkraft</em> videre mot neste klang.
        </p>

        <div class="article-highlight-box">
          <h4>Kort lyttetest: Spenning trenger forløsning</h4>
          <p>Hør først en akkordrekke som bare blir værende i ren ro – og rett ved siden av en forholdningsfriksjon som løses opp hjem:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Bare konsonans (statisk)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Med friksjon → oppløsning</button>
          </div>
        </div>

        <h3>1. Ikke svart-hvitt: Spekteret i 4 trinn</h3>
        <p>
          Allerede Pytagoras oppdaget på den delte strengen: Jo mindre heltallene i et frekvensforhold er, desto sterkere smelter to toner sammen til én enhet. Musikkteorien skiller her mellom fire fine nyanser:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Fullkommen konsonans (maksimal sammensmelting)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), ren kvint (3:2) og ren kvart (4:3): Så glatt og stabilt at man knapt hører to atskilte stemmer – ideelt for powerakkorder, åpne bordunklanger eller sluttakkorder.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Ufullkommen konsonans (varm og fargerik)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Stor og liten ters samt sekster: Akkurat nok selvstendighet til å gjøre dur- og mollfarger levende. Morsomt faktum: Tidlig i middelalderen ble terser regnet som dissonans – først i renessansen ble de selve kjernen i harmonikken!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Stor ters (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Liten ters (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Stor sekst (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mild dissonans (mykt driv og flyt)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Stor sekund og liten septim skaper en behagelig, bevegelig friksjon – uunnværlig i jazzseptimakkorder, blues og moderne ballader.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Stor sekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Liten septim (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Skarp dissonans (høy energi og ruhet)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Liten sekund, stor septim og tritonus støter sammen med raske svevninger – som haien i Haisommer eller ledetonen rett før forløsningen.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Stor septim (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Liten sekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Hva skjer biologisk i det indre øret?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritisk båndbredde (sneglehuset):</strong> Langs basilarmembranen i det indre øret ligger sansecellene for ulike frekvenser side om side. Ligger to toner for tett sammen (under ca. 15–20 % frekvensavstand), blir akkurat de samme hårcellene overbelastet samtidig – vi opplever en ru dirring («ruhet»).</li>
          <li><strong>Basseffekten (Lower Interval Limit):</strong> I den dype bassen kommer hertz-avstandene ekstremt tett! Mellom <code>C2</code> (65 Hz) og <code>E2</code> (82 Hz) er det bare 17 Hz – den ellers «vennlige» store tersen havner der i det samme kritiske båndet og begynner å grøte seg til. I mellomleiet (<code>C4 + E4</code>, 68 Hz avstand) klinger det samme intervallet strålende klart.</li>
          <li><strong>Gnissende overtoner:</strong> Hver naturlig tone har svake overtoner med seg. Ved <code>C4 + H4</code> (stor septim) er 1. overtone av C4 nemlig <code>C5</code> – og den gnisser bare én eneste halvtone over <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trangt og ru (dypt register)</h5>
            <p>To toner presser seg inn i det samme kritiske båndet i det indre øret:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Stor ters i bassen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Liten sekund i bassen (C2+Dess2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klart og oppløst (mellomleie / vidt)</h5>
            <p>Det samme intervallet skiller seg rent ut i høyere eller videre leie:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Stor ters i mellomleiet (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Vidt spent (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. Kontekstens magi: Hvordan en akkord forvandler friksjon til glans</h3>
        <p>
          Om en tone virker skarp eller fortryllende avgjøres ikke bare av fysikk, men også av det musikalske minnet ditt og støttetone­ne rundt. Spill to toner isolert – og hør deretter nøyaktig det samme intervallet lagt inn i en full akkord:
        </p>

        <div class="article-highlight-box">
          <h4>Eksperiment: Den store septimen C + H (15 : 8)</h4>
          <p>Spilt alene skjærer <strong>C4 + H4</strong> spisst i øret. Legger man derimot E4 og G4 imellom (<strong>Cmaj7</strong>), hører hjernen en varm, helhetlig akkord – skarpheten forvandles til gyllen jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolert: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I kontekst: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"De beste låt-huskereglene for intervaller","subtitle":"Fra Haisommer til Star Wars og The Simpsons","tag":"Praksisguide","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler</span>
        <h2>Kjenn igjen intervaller straks på kjente sangåpninger</h2>
        <p class="article-lead">
          Den raskeste mentale snarveien for å gjenkjenne ethvert tonesprang er å koble det til begynnelsen av en uforglemmelig melodi. I «Happy Birthday», «Seven Nation Army» og «Blinke, blinke stjernelill» gjentas den første tonen før spranget kommer. Her er jukselappen din for oppadgående intervaller:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Haisommer-temaet / Den rosa panteren</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Fader Jakob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (P4)</strong>
              <span>Harry Potter / Brudekoret</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (P5)</strong>
              <span>Star Wars / Blinke, blinke stjernelill</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekst (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Lytt</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Lytt</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relativt vs. absolutt gehør","subtitle":"Hvorfor funksjonell høring er mye mer musikalsk enn ren tonegjetting","tag":"Metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Bakgrunn og didaktikk</span>
        <h2>Hvorfor sammenhenger betyr mer enn rene frekvenser</h2>
        <p class="article-lead">
          Mange tror at et «godt gehør» betyr at man kan høre klirringen fra en kaffekopp og straks rope: «Det var en fiss!» (såkalt <em>absolutt gehør</em>). I virkeligheten fungerer musikk helt annerledes.
        </p>

        <h3>Én tone alene har ingen følelse</h3>
        <p>
          Den samme tonen <strong>E</strong> klinger varmt, strålende og avslappet i <strong>C-dur</strong> (fordi den der er den store tersen, <em>Mi</em>). Spiller du derimot nøyaktig den samme tonen <strong>E</strong> i <strong>F-dur</strong>, blir den plutselig full av spenning og dragning oppover (fordi den der er ledetonen, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-eksperimentet: Nøyaktig samme E4 i to roller</h4>
          <p>Hør nøyaktig den samme måltonen <strong>E4</strong> to ganger – først etter en C-durakkord (ro og hvile) og deretter etter en F-durakkord (spenning):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 i C-dur (avslappet Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 i F-dur (spent Ti)</button>
          </div>
        </div>

        <p>
          Nettopp derfor trener Lauscher opp det <strong>funksjonelle (relative) gehøret</strong>: Når øret ditt lærer hvilken <em>rolle</em> en tone eller akkord spiller i helheten, kan du ta med deg denne ferdigheten rett over i alle 12 tonearter!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Verdens musikksystemer: 12 toner, mikrotonalitet og kultur","subtitle":"Hvorfor det vestlige pianoet bare er én av mange klangverdener","tag":"Verdensmusikk og akustikk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stemming og mikrotonalitet</span>
        <h2>12-tonerutenettet er en oppfinnelse – ikke en naturlov</h2>
        <p class="article-lead">
          Vokser man opp med piano, gitar eller vestlig popmusikk, føles 12 faste halvtoner per oktav lett som den naturlige grunnordningen for all musikk. Et blikk utover i verden viser derimot det motsatte: Andre kulturer finfordeler oktaven i 22 eller 53 trinn, bøyer toner rett gjennom sprekkene mellom pianotangentene, stemmer hele orkestre med bevisst svevning – eller forteller timeslange dramaer helt uten vestlige akkordrekker.
        </p>

        <h3>1. Det vestlige kompromisset: Hvorfor vi «stemte pianoet litt skjevt»</h3>
        <p>
          I fysikken svinger de reneste intervallene i enkle heltallsforhold (<em>ren stemming</em>): En ren kvint svinger i nøyaktig <code>3:2</code> (ca. 701,96 cent), og en ren stor ters i <code>5:4</code> (386,31 cent). Stabler man derimot tolv rene kvinter oppå hverandre, lander man ikke nøyaktig sju oktaver høyere – det blir et lite overskudd på omtrent <strong>23,5 cent</strong> (det <em>pytagoreiske komma</em>). På et fast tangentinstrument betyr det at dersom du stemmer én toneart krystallklart rent, vil fjerne tonearter klinge smertefullt surt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Det vestlige valget (1800-tallet → i dag)</h5>
            <p>Etter århundrer med ulike <em>veltempererte</em> stemminger (som hos Bach, der hver toneart beholdt sitt eget særpreg) vant <strong>12-toners likesvevende stemming (12-TET)</strong> frem: Alle 12 halvtoner er matematisk låst til nøyaktig <code>100 cent</code>. Øret betaler en subtil akustisk pris for dette – hver stor ters er rundt <strong>+14 cent</strong> for høy og hver kvint <strong>−2 cent</strong> for trang – men belønningen er fri modulasjon mellom alle 12 tonearter og mektig flerstemmig harmonikk (<em>vertikal</em> arkitektur).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Veien mange andre musikktradisjoner valgte</h5>
            <p>Tradisjoner som bygger på mesterlig melodisk fortellerkunst (<em>horisontal</em> arkitektur) over en liggende grunntone (<em>bordun / drone</em>), trenger aldri å modulere akkorder gjennom kvintsirkelen. Ved å gi slipp på like store halvtoner beholder de klokkerene overtoner, uttrykksfulle mikro-nyanser mellom tangentene og rike klangverdener (<em>Maqamat</em>, <em>Ragaer</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyttelaboratorium: Ren naturtreklang mot vestlig 12-TET-stemming</h4>
          <p>Hør først den fysisk rene durtreklangen (<code>4:5:6</code> – kvint <code>3:2</code>, stor ters <code>5:4</code>) – og rett etterpå den samme C-durakkorden i likesvevende stemming (12-TET). Legg merke til den svake flimringen i 12-TET-tersen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren naturtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Likesvevende 12-TET</button>
          </div>
        </div>

        <h3>2. Hva betyr egentlig «mikrotonalitet»? (Cent og komma)</h3>
        <p>
          For å måle tonehøyder utenfor det vestlige klaviaturet deler akustikere hver oktav i nøyaktig <strong>1 200 cent</strong>. Hver vanlig halvtone på pianoet tilsvarer nøyaktig <code>100 cent</code> – men mellom disse merkene skjuler det seg et helt univers:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Hva menneskeøret klarer å skille</strong>
            I mellomleiet oppdager trente ører toneforskjeller helt ned mot <strong>3 til 6 cent</strong> – særlig mot en liggende tone gjennom svak svevning eller fargeskift.
          </div>
          <div class="physics-fact-item">
            <strong>Kvarttone og nøytrale trinn</strong>
            En ekte <strong>kvarttone</strong> måler <code>50 cent</code>, mens en nøytral <strong>trekvarttone</strong> ligger på <code>150 cent</code> – sistnevnte ligger nøyaktig midt mellom halvtone og heltone og klinger helt særegent.
          </div>
          <div class="physics-fact-item">
            <strong>Kommaet (ca. 22–24 cent)</strong>
            I tyrkisk Makam-teori deles en heltone inn i <strong>9 holdrianske kommaer</strong> (ca. 22,6 cent hver) – det gir et finmasket rutenett på <strong>53 trinn per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tone som bevegelse, ikke punkt</strong>
            I mange kulturer er ikke en tone et statisk punkt på en tangent, men en levende bevegelse av glidninger, vibrato og dragning rundt et tonesentrum.
          </div>
        </div>

        <h3>3. Arabiske, persiske og tyrkiske tradisjoner: Maqam, Makam og Dastgāh</h3>
        <p>
          Fra Marokko via Kairo, Bagdad og Teheran til Istanbul ligger hjertet av den klassiske kunstmusikken ikke i akkordrekker, men i fint avstemte melodiske veier: <strong>Maqamat</strong> (arabisk), <strong>Makamlar</strong> (tyrkisk) og <strong>Dastgāh-hā</strong> (persisk, med kvarttonetegnene <em>Koron</em> og <em>Sori</em>). I stedet for å se en sjutoners skala som rent råmateriale tenker man i små 3- til 5-toners byggesteiner kalt <strong>Jins</strong> (flertall <em>Ajnas</em>). En Maqam bestemmer både intonasjonsnyanser, foretrukket melodisk forløp (<em>Sayr</em> – hvor frasen starter, hviler og løser seg opp) og emosjonell stemning.
        </p>
        <p>
          Det mest kjente kjennetegnet er de <strong>nøytrale intervallene</strong> – særlig den <em>nøytrale tersen</em> rundt <strong>350 cent</strong> (midt mellom en liten ters på 300 cent og en stor ters på 400 cent!). På et vestlig piano finnes rett og slett ikke denne tonen; på den båndløse lutten <em>Oud</em> eller langfløyten <em>Ney</em> stråler den derimot med en varm, lysende dybde som bærer århundrer av repertoar.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonelabb: Tre terser side om side (Maqam Rast og Bayati)</h4>
          <p>Sammenlign samme grunntone med vestlig stor ters (<code>400 ct</code>), arabisk nøytral ters (<code>350 ct</code>) og vestlig liten ters (<code>300 ct</code>) – og hør deretter <strong>Maqam Rast</strong> (med nøytralt 3. og 7. trinn) samt den karakteristiske kvarttonevendingen i <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Stor vs. nøytral vs. liten ters</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 og 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-vending)</button>
          </div>
        </div>

        <h3>4. Sør-Asia (Pakistan og India): Raga, 22 shrutier, tanpura og tala</h3>
        <p>
          I nordindisk og pakistansk klassisk tradisjon – fra <em>Khyal</em>-sang og åndelig <em>Qawwali</em> til sitar, sarangi og bansuri – hviler hele det musikalske lerretet over én sammenhengende, overtonerik klangflate: den glitrende bordunen fra <strong>tanpuraen</strong> (vanligvis grunntone <code>Sa</code> og kvint <code>Pa</code>). Fordi harmonikken ikke stadig skifter grunntone, trengs ingen tempererte kompromisser.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutier (mikrotonale ankerpunkt):</strong> Selv om en <em>Raga</em> som regel bruker 5, 6 eller 7 hovedtrinn (<em>Svara</em>), hentes intonasjonen fra <strong>22 fine mikrotonale posisjoner (shrutier)</strong> i oktaven. Den dypt senkede <code>Ati-Komal Re</code> i Raga Bhairav ligger rundt 90 cent over grunntonen <code>Sa</code> – litt nærmere enn pianoets lille sekund (100 cent) – og skaper nettopp den høytidelige morgengry-tyngden.</li>
          <li><strong>Rommet mellom tonene (Meend, Andolan og Gamak):</strong> På sitar eller i sang oppleves en rett, ubevegelig tone ofte som naken. Den virkelige kunsten ligger i <em>Meend</em> (sømløse glidninger mellom toner), <em>Andolan</em> (langsom, meditativ svingning rundt en mikrotone) og <em>Gamak</em> (kraftfulle forsiringsbuer). Musikken lever like mye i de buede broene mellom tonene som i selve måltonene.</li>
          <li><strong>Raga og tid på døgnet:</strong> En Raga er en hel musikalsk personlighet med regler for oppgang (<em>Aroha</em>) og nedgang (<em>Avaroha</em>), en hovedtone (<em>Vadi</em>) og til og med sin egen tid på døgnet (morgen-ragaer som <em>Bhairav</em> mot midnatts-ragaer som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (syklisk tid):</strong> I stedet for å marsjere rett fremover gjennom taktstreker kretser rytmen på <em>tabla</em> i lukkede sykluser – for eksempel 16 slag (<em>Teental</em>), 10 slag (<em>Jhaptal</em>) eller 7 slag (<em>Rupak</em>) – som alltid vender hjem til eneren, den magnetiske <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytteeksempel: Raga Bhairav over klingende tanpura-bordun (Sa–Pa)</h4>
          <p>Lytt bevisst etter det ekstra dypt ansatte andretrinnet (<code>Ati-Komal Re</code>) og spenningen i det senkede sjettetrinnet (<code>Komal Dha</code>) når linjen faller tilbake til <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-shruti-intonasjon)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java og Bali): Gamelan, Sléndro, Pélog og havbølger</h3>
        <p>
          Få tradisjoner utfordrer vestlige vaneforestillinger mer enn bronseorkestrene i <strong>Gamelan</strong> fra Java og Bali. Her finnes ingen felles kammertone som <code>A = 440 Hz</code>: <strong>Hvert betydelige gamelanensemble har sin helt egne, nøye voktede grunntone og stemming!</strong> To ulike ensembler kan derfor som regel ikke spille sammen – omtrent slik hvert orkester verner om sin egen klangidentitet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: Fem nesten like store trinn</h5>
            <p>Deler ikke oktaven i 12 skiver, men grovt i <strong>5 brede trinn</strong> på rundt <code>240 cent</code> hver. Det fascinerende er at en ideell Sléndro-skala verken inneholder en vanlig vestlig stor ters, ren kvint eller kvart – øret lærer ganske enkelt å gi slipp på vestlige akkordforventninger.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog og Ombak (Den glitrende «bølgen»)</h5>
            <p><strong>Pélog</strong> spenner over 7 asymmetriske toner (både trange halvtonetrinn og brede sprang), som man velger femtonersmodi fra. På Bali stemmes metallofonene i par: én <em>Pengumbang</em> (litt dypere) og tvillingen <em>Pengisep</em> (ca. <strong>5–8 Hz høyere</strong>). Når de slås an samtidig, oppstår <strong>Ombak</strong> («havbølge») – en villet akustisk pulsering der den lette svevningen er selve sjelen i ensembleklangen.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-skala (~240 ct jevnt)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesisk Ombak-svevning (~7 Hz)</button>
        </div>

        <h3>6. Afrika sør for Sahara og Øst-Asia: Polyrytmikk, Blue Notes og stillhetens kunst</h3>
        <ul class="article-steps-list">
          <li><strong>Afrika sør for Sahara – sammenvevde sykluser og tidslinjemønstre:</strong> Der europeiske symfonier bygger vertikale akkordharmonier, vever tradisjonelle vest- og sentralafrikanske ensembler imponerende arkitektoniske rytmenett. Flere musikere spiller ulike grunnpulser samtidig (<strong>3 mot 4</strong> eller <strong>3 mot 2</strong> – ekte <em>polyrytmikk</em>), holdt sammen av et asymmetrisk jernklokkemønster kalt en <strong>Bell Timeline</strong> (for eksempel den klassiske 12/8-figuren <code>x . x . x x . x . x . x</code>). Ingen enkeltstemme dominerer; felles samspill (interlocking) og kall-og-svar (<em>Call &amp; Response</em>) skaper helheten.</li>
          <li><strong>Hvordan Vest-Afrika formet blues, jazz og pop (Blue Notes!):</strong> Da slavebundne afrikanske musikere møtte vestlige gitarer, pianoer og messingblåsere i Nord-Amerika, passet ikke deres fleksible, lett senkede terser, kvinter og septimer inn på faste bånd og pianotangenter. Dette møtet fødte de mikrotonale <strong>Blue Notes</strong> – selve det emosjonelle hjerteslaget i blues, gospel, jazz, soul og rock frem til i dag.</li>
          <li><strong>Øst-Asia – klangfarge, fingertrykk og «Ma»:</strong> Klassisk kinesisk musikk (<em>Guqin</em>-siter med over 100 anslags- og glideteknikker) og japansk musikk (bambusfløyten <em>Shakuhachi</em>) tar ofte utgangspunkt i fem toner (pentatonikk), men legger enorme nyanser i tonebøying, pustelyder og estetikken rundt <strong>Ma (間)</strong> – den spenningsfylte stillheten <em>mellom</em> tonene som bærer like stor vekt som selve klangen.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-mot-3 polyrytmikk</button>
        </div>

        <h3>7. Fire akser på tvers av kulturer – og hva det gir ørene dine</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonemateriale og stemming</strong>
              <span>Vestlig: 12 faste 100-cent-trinn (12-TET). Globalt: 5-toners Sléndro (~240 ct), 22 shrutier, 53-komma-Makam eller glidende tonesentre.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikal mot horisontal arkitektur</strong>
              <span>Vestlig harmonikk forteller gjennom lagdelte akkordrekker. Maqam og Raga vever intrikate mikrotonale linjer over en fast grunntone.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Ren harmonisk sammensmelting mot balinesisk <em>Ombak</em>-svevning, sitarens surrende stol (<em>Jawari</em>) eller luftig bambusklang.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Opplevelse av musikalsk tid</strong>
              <span>Lineære 3/4- og 4/4-takter mot sirkulære <em>Tala</em>-sykluser, asymmetriske 12/8-tidslinjer eller romslig, ettertenksom stillhet (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Hva tar øret ditt med seg fra dette?</strong> Hver musikktradisjon skjerper sin egen superkraft: Vestlig harmonikk trener akkordfunksjoner og modulasjon; Maqam og Raga skjerper din <strong>mikrotonale radar</strong> og intonasjon i sang og strykeinstrumenter; gamelan og afrikansk polyrytmikk løser opp stiv takttelling og forankrer pulsen i hele kroppen. Når du trener intervaller i Lauscher, lytter du alltid etter <em>sammenhenger i stedet for rene merkelapper</em> – og den nysgjerrigheten åpner døren til alle verdens klangkulturer.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Huskeregler og musikalske triks","subtitle":"Klassiske huskeregler for kvintsirkelen, notelesing, løse strenger, intervaller og rytme","tag":"Huskeregler og praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler &amp; praksis</span>
        <h2>Musikalske huskeregler som sitter livet ut</h2>
        <p class="article-lead">
          Hvorfor husker vi en morsom setning om kyr og hunder på ti sekunder – mens nakne lister med tonenavn forsvinner på fem minutter? Hjernen vår er bygget for <strong>levende bilder, historier, rim og rytme</strong>. Her finner du de beste norske og internasjonale huskereglene i musikkopplæringen samlet på ett sted.
        </p>

        <h3>1. Kvintsirkelen &amp; rekkefølgen på kryss og b-er</h3>
        <p>
          Kryss (<strong>♯</strong>) og b-er (<strong>♭</strong>) dukker alltid opp i nøyaktig samme rekkefølge i notebildet – og de to rekkene er speilbilder av hverandre:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Rekkefølgen på kryss (♯): F – C – G – D – A – E – H</h5>
            <p>
              <strong>«<u>F</u>erske <u>C</u>itroner <u>G</u>ir <u>D</u>eilig <u>A</u>roma <u>E</u>tter <u>H</u>verandre»</strong><br>
              <em>Alternativ:</em> «<strong>F</strong>linke <strong>C</strong>ellister <strong>G</strong>jør <strong>D</strong>et <strong>A</strong>lltid <strong>E</strong>kstra <strong>H</strong>elt».<br>
              Durtonearter med klokken fra C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>H</strong> (5♯), <strong>Fiss</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Rekkefølgen på b-er (♭): H/B – E – A – D – G – C – F</h5>
            <p>
              <strong>«<u>B</u>are <u>E</u>n <u>A</u>pe <u>D</u>anser <u>G</u>jerne <u>C</u>ha-cha <u>F</u>reidig»</strong><br>
              <em>Kort huskeregel:</em> Ordet <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>ode <strong><u>C</u></strong>elloer <strong><u>F</u></strong>lyter!<br>
              Durtonearter mot klokken: <strong>F</strong> (1♭), <strong>B</strong> (2♭), <strong>Ess</strong> (3♭), <strong>Ass</strong> (4♭), <strong>Dess</strong> (5♭), <strong>Gess</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>To lynraske snarveier for å lese fortegn</h4>
          <ul class="article-steps-list">
            <li><strong>Ved kryss (♯):</strong> Det <em>siste krysset til høyre</em> er alltid <strong>ledetonen (Ti / 7. trinn)</strong>. Gå <strong>én halvtone</strong> opp for å finne durtonearten! (Eksempel: Siste kryss er <em>Ciss</em> → én halvtone opp = <strong>D-dur</strong>).</li>
            <li><strong>Ved b-er (♭):</strong> Den <em>nest siste b-en</em> gir deg durtonearten direkte! (Eksempel: 3 b-er = B, <strong>Ess</strong>, Ass → <strong>Ess-dur</strong>. Bare 1♭ = <strong>F-dur</strong> står alene).</li>
            <li><strong>Parallellmoll:</strong> Gå <strong>3 halvtoner (en liten ters) ned</strong> fra durgrunntonen (C-dur → a-moll, G-dur → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Åpne den interaktive kvintsirkelen</button>
        </div>

        <h3>2. Notelinjer &amp; mellomrom (diskant-, bass- og altnøkkel)</h3>
        <p>
          Les alltid huskereglene for notelinjene <strong>nedenfra og opp</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Diskantnøkkel • 4 mellomrom: F – A – C – E</strong>
              <span>Danner rett og slett det engelske ordet <strong>«FACE»</strong> i mellomrommene («Face in the space!»).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Diskantnøkkel • 5 linjer: E – G – H – D – F</strong>
              <span><em>«<strong>E</strong>n <strong>G</strong>od <strong>H</strong>und <strong>D</strong>rikker <strong>F</strong>riskt»</em> (eller internasjonalt med B: <em>«<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine»</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassnøkkel • 5 linjer: G – H – D – F – A</strong>
              <span><em>«<strong>G</strong>ode <strong>H</strong>under <strong>D</strong>anser <strong>F</strong>or <strong>A</strong>lle»</em> (eller <em>«<strong>G</strong>amle <strong>H</strong>ester <strong>D</strong>rømmer <strong>F</strong>int <strong>A</strong>lltid»</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassnøkkel • 4 mellomrom: A – C – E – G</strong>
              <span><em>«<strong>A</strong>lle <strong>C</strong>ellister <strong>E</strong>lsker <strong>G</strong>røt»</em> (eller engelsk: <em>«<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass»</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 nøkkelmerkene (G-, F- &amp; C-nøkkel)</strong>
              <span>• <strong>Diskant = G-nøkkel:</strong> Spiralen slynger seg rundt 2. linje (<strong>g' / G4</strong>).<br>• <strong>Bass = F-nøkkel:</strong> De to prikkene rammer inn 4. linje (<strong>f / F3</strong>).<br>• <strong>Alt = C-nøkkel:</strong> Midtspissen peker rett på 3. linje = <strong>enstrøken C (c' / C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Løse strenger på gitar, bass, strykere &amp; ukulele</h3>
        <p>
          Alle strengereglene leses <strong>fra dypeste (tykkeste) til lyseste (tynneste) streng</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitar (6 strenger: E – A – D – G – H – E):</strong> <em>«<strong>E</strong>n <strong>A</strong>nnen <strong>D</strong>ag <strong>G</strong>år <strong>H</strong>unden <strong>E</strong>tter»</em> (eller <em>«<strong>E</strong>n <strong>A</strong>pe <strong>D</strong>anser <strong>G</strong>jerne <strong>H</strong>os <strong>E</strong>lg»</em>).</li>
          <li><strong>Elbass &amp; kontrabass (4 strenger: E – A – D – G):</strong> <em>«<strong>E</strong>n <strong>A</strong>nnen <strong>D</strong>ag <strong>G</strong>år»</em> – en oktav under de fire dypeste gitarstrengene, stemt i rene kvarter.</li>
          <li><strong>Fiolin (4 strenger: G – D – A – E):</strong> <em>«<strong>G</strong>ode <strong>D</strong>ager <strong>A</strong>lltid <strong>E</strong>nder»</em> – stemt i stigende rene kvinter!</li>
          <li><strong>Bratsj &amp; cello (4 strenger: C – G – D – A):</strong> <em>«<strong>C</strong>arl <strong>G</strong>ikk <strong>D</strong>er <strong>A</strong>lene»</em> – stigende rene kvinter fra C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>«<strong>G</strong>ode <strong>C</strong>elloer <strong>E</strong>lsker <strong>A</strong>kkorder»</em> – sjekkes tradisjonelt på gehør med melodien <em>«My Dog Has Fleas»</em>! Unntaket fra regelen: G-strengen er stemt høyt, den dypeste strengen er C.</li>
        </ul>

        <h3>4. Sangankere for intervaller (med lyd)</h3>
        <p>
          Koble hvert intervallsprang til begynnelsen av en melodi du allerede kan utenat:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (1 HT) &amp; stor sekund (2 HT)</strong>
              <span>• <strong>Liten sekund:</strong> <em>Haisommer (tema)</em> oppover / <em>Til Elise</em> nedover.<br>• <strong>Stor sekund:</strong> <em>Happy Birthday</em> (tone 2→3) eller <em>Fader Jakob</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ l2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (3 HT) &amp; stor ters (4 HT)</strong>
              <span>• <strong>Liten ters:</strong> <em>Greensleeves</em> oppover / <em>Hey Jude</em> nedover.<br>• <strong>Stor ters:</strong> <em>Oh When the Saints</em> oppover / <em>Summertime</em> nedover.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ st3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (5 HT) &amp; tritonus (6 HT)</strong>
              <span>• <strong>Ren kvart:</strong> <em>Brudekoret (Wagner)</em> eller <em>Amazing Grace</em>.<br>• <strong>Tritonus (forst. 4 / form. 5):</strong> <em>The Simpsons («The Simp-sons»)</em> eller <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (7 HT), stor sekst (9 HT) &amp; oktav (12 HT)</strong>
              <span>• <strong>Ren kvint:</strong> <em>Star Wars (hovedtema)</em> eller <em>Blinke, blinke stjernelill</em> (fra det første «blinke» til det andre).<br>• <strong>Stor sekst:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ r5</button>
          </div>
        </div>

        <h3>5. Modi, treklanger &amp; rytmeord</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 modi i rekkefølge (hvite tangenter C til H)</h5>
            <p>
              <strong><u>J</u>onisk – <u>D</u>orisk – <u>F</u>rygisk – <u>L</u>ydisk – <u>M</u>iksolydisk – <u>E</u>olisk – <u>L</u>okrisk</strong><br>
              Huskeregel: <em>«<strong>J</strong>eg <strong>D</strong>rikker <strong>F</strong>risk <strong>L</strong>imonade <strong>M</strong>ed <strong>E</strong>kstra <strong>L</strong>ime»</em>.<br>
              <strong>Snarveier for karaktertoner på gehør:</strong><br>
              • Dur + lys <strong>♯4</strong> = <strong>Lydisk</strong><br>
              • Dur + bluespreget <strong>♭7</strong> = <strong>Miksolydisk</strong><br>
              • Moll + lys <strong>♮6</strong> = <strong>Dorisk</strong><br>
              • Moll + eksotisk <strong>♭2</strong> = <strong>Frygisk</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rytmeord &amp; treklangsformler</h5>
            <p>
              <strong>Si underdelingene høyt:</strong><br>
              • Fjerdedel (♩): <em>«Brød»</em> / <em>«Gå»</em><br>
              • To åttendedeler (♪♪): <em>«Ep-le»</em> / <em>«Lø-pe»</em><br>
              • Åttendedelstriol (3 på slaget): <em>«A-na-nas»</em> / <em>«Syk-ke-len»</em><br>
              • Fire sekstendedeler (4 på slaget): <em>«Sjo-ko-la-de»</em> / <em>«A-vo-ka-do»</em><br>
              <strong>Treklangens halvtoneoppskrift:</strong><br>
              • <strong>Dur = 4 + 3</strong> • <strong>Moll = 3 + 4</strong><br>
              • <strong>Forminsket = 3 + 3</strong> • <strong>Forstørret = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Nashville-tallsystemet","subtitle":"Hvordan trinntall i stedet for akkordnavn lar et helt band transponere på sekunder","tag":"Studio og praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraksis &amp; harmonilære</span>
        <h2>Nashville-tallsystemet (Nashville Number System)</h2>
        <p class="article-lead">
          Se for deg en innspillingsøkt: Fem musikere hører en ny låt for aller første gang, noterer seg et ark med tall som <strong>1 – 5 – 6- – 4</strong> på tre minutter – og når vokalisten spontant roper <em>«La oss prøve den en heltone dypere!»</em>, endrer ingen så mye som ett eneste siffer. Akkurat til det ble <strong>Nashville Number System</strong> oppfunnet.
        </p>

        <h3>1. Hvordan oppsto systemet?</h3>
        <p>
          Røttene til systemet ligger i <strong>Nashville på slutten av 1950-tallet</strong> rundt den legendariske <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (sent på 1950-tallet):</strong> Som korister for Elvis Presley og utallige countrystjerner sto The Jordanaires daglig overfor skiftende vokalister og stadig nye tonearter. For å tilpasse firestemmige vokalarrangementer lynraskt begynte Neal Matthews å notere harmoniene som enkle tall i skalaen i stedet for faste bokstaver.
          </li>
          <li>
            <strong>Charlie McCoy &amp; studiohåndverket (1960-tallet):</strong> Munnspillvirtuosen og multiinstrumentalisten <strong>Charlie McCoy</strong> tok opp prinsippet tidlig på 1960-tallet og videreutviklet det for komplette rytmeseksjoner (gitar, bass, piano, pedal steel, trommer). I de stramme 3-timersøktene til studioeliten (kjent som <em>Nashville A-Team</em>) måtte ofte tre til fire låter spilles inn per økt – helt uten ferdige partiturer.
          </li>
          <li>
            <strong>Fra hemmelig kode til verdensstandard:</strong> Fordi ett enkelt tallark fungerer umiddelbart i hvilken som helst toneart, erobret systemet langt mer enn bare countrystudioer – i dag brukes det av pop-, rock-, gospel-, lovsang- og liveband over hele verden.
          </li>
        </ul>

        <h3>2. Hvordan fungerer det?</h3>
        <p>
          Grunnidéen er forbløffende enkel: I stedet for absolutte akkordnavn (som <em>G, C, D, Em</em>) skriver du <strong>trinnet i durskalaen</strong> som arabisk tall fra <strong>1 til 7</strong>. Helt øverst på arket står ønsket toneart bare én gang (f.eks. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De tre durtrinnene (tonika, subdominant, dominant)</strong>
              <span>Har ingen tilleggstegn i grunnformen: I C-dur er det <strong>C (1)</strong>, <strong>F (4)</strong> og <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De tre molltrinnene</strong>
              <span>Et lite minus (<strong>-</strong>) eller <strong>m</strong> markerer moll: I C-dur altså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> og <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Det forminskede trinnet (eller 5/7)</strong>
              <span>Det 7. trinnet er av natur forminsket (i C-dur: <strong>H° / B°</strong>). I pop og country dukker i stedet omvendingen <strong>5/7</strong> (G over basstone H) ekstremt ofte opp!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Forskjell fra romertall (I – V – vi – IV)</h4>
          <p>
            Musikalsk betyr <strong>I – V – vi – IV</strong> og <strong>1 – 5 – 6- – 4</strong> nøyaktig det samme. Romertall kommer fra klassisk harmonilære – i et hektisk studio er arabiske tall derimot mye raskere å skrive for hånd og umulige å ta feil av på to meters avstand fra notestativet (ingen forveksler <code>4</code> og <code>6-</code>, mens håndskrevet <code>iv</code> og <code>vi</code> ser farlig like ut i dempet lys!).
          </p>
        </div>

        <h3>3. De viktigste tegnene (studio-hurtigskrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (eller m) = mollakkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Skråstrek = akkord over en annen basstone</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Understreket = 2 akkorder i én takt (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = slå an én gang &amp; la klinge ut</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Sirkel = forminsket treklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = fremskutt innsats (synkope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 tall = 1 hel takt:</strong> Står det <code>1  4  5  1</code>, får hver akkord én hel takt (vanligvis 4 slag).
          </li>
          <li>
            <strong>Understreking = Split Bar (delt takt):</strong> Står to tall understreket sammen (<u>4 &nbsp; 5</u>), deler de én takt (2 slag hver).
          </li>
          <li>
            <strong>Moll-låter i studio:</strong> Mange Nashville-musikere tenker også i moll-låter ut fra den <em>parallelle durskalaen</em>. En låt i a-moll står da ofte under «Key: C» som <strong>6- – 4 – 1 – 5</strong> – slik forblir alle kjente tallmønstre umiddelbart tilgjengelige.
          </li>
        </ul>

        <h3>4. Typiske studiofarger &amp; slash-akkorder</h3>
        <p>
          Utover de 7 grunntrinnene møter du disse seks studioklassikerne i nesten hvert eneste moderne country-, pop- eller gospelark (vist i <strong>C-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Første omvending med ters i bassen</strong>
              <span>Binder sammen <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en nydelig, flytende basslinje (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel- &amp; pop-forholdningen (9sus4-klang)</strong>
              <span>Klinger varmt, svevende og edelt før sluttakkorden – kjennemerket på tusenvis av 80- og 90-tallsballader.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Gjennomgangsbass (h)</strong>
              <span>Erstatter svært ofte den forminskede 7° i studio og leder mykt nedover gjennom den fallende bassen <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Rock- &amp; sørstatscountry-farge</strong>
              <span>Lånt fra miksolydisk (f.eks. <strong>1 – ♭7 – 4 – 1</strong> som i Sweet Home Alabama eller utallige rockehymner).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Mollsubdominanten</strong>
              <span>Et kort skifte fra <strong>4 → 4- → 1</strong> (F → Fm → C) tryller umiddelbart fram vemodig kinofølelse i refrenget.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-dur i stedet for Dm) — Bidominant til 5</strong>
              <span>Noteres <strong>2</strong> uten minus som durakkord, trekker den med sterk fremdrift rett inn i <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Slå opp direkte i det interaktive diagrammet</h4>
          <p>
            I <strong>Nashville Number System-verktøyet</strong> kan du trykke på hver av de 12 toneartene og høre alle trinnene direkte – og i den frittstående <strong>Kapo-oversetteren</strong> regner du enkelt om klingende toneart, bånd og grepsformer:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Åpne Nashville-diagramverktøy</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Åpne Kapo-oversetter</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor dukker feilene mine opp igjen?","subtitle":"Hvordan Lauscher repeterer forvekslinger målrettet – og hvorfor fordelt øving virker så godt","tag":"Læring & metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Systematisk læring</span>
        <h2>Feilene dine er din personlige øvingsplan</h2>
        <p class="article-lead">
          Kanskje du allerede har lagt merke til det: Tok du nettopp en liten sekst for å være en stor, dukker akkurat den lille seksten opp igjen noen oppgaver senere. Det er ingen tilfeldighet. Lauscher husker hva du forveksler, og henter det tilbake helt til det sitter – uten poeng, uten tellere, helt ubemerket i bakgrunnen.
        </p>

        <h3>Hva som skjer i bakgrunnen</h3>
        <ul class="article-steps-list">
          <li><strong>Først en kort pause:</strong> Et forvekslet element kommer aldri umiddelbart tilbake, men tidligst 2–3 oppgaver senere. Slik må du faktisk kjenne det igjen i stedet for bare å huske det forrige svaret.</li>
          <li><strong>Deretter med økende avstand:</strong> Etter første treff venter det 5–8 oppgaver, deretter 8–11. Hvert mellomrom blir litt større – akkurat slik flyttes kunnskap over i langtidshukommelsen.</li>
          <li><strong>Helt til det virkelig sitter:</strong> Først etter 2 treff på første forsøk regnes det som lært. Har du forvekslet det flere ganger, kreves det 3.</li>
          <li><strong>Også den andre siden:</strong> Svaret du valgte ved en feil, kommer også opp én gang. En forveksling har alltid to sider – du øver på begge.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Slik kan det se ut i en øvingsrunde:</strong></div>
          <div>Oppgave 4: Du tar den lille seksten for å være en stor. ✗</div>
          <div>Oppgave 7: Den lille seksten kommer tilbake – riktig denne gangen. ✓</div>
          <div>Oppgave 8: Til sammenligning klinger den store seksten én gang.</div>
          <div>Oppgave 14: Nok en gang den lille seksten – riktig igjen. ✓ Lært!</div>
        </div>

        <h3>Over flere dager: dine svakhetsvekter</h3>
        <p>
          Hukommelsen for den pågående øvingsrunden varer bare så lenge appen er åpen. For at vanskelige elementer ikke bare skal forsvinne etter en omstart, legger Lauscher i tillegg inn små <strong>svakhetsvekter</strong>: Hver feil øker vekten til et element, hvert treff på første forsøk senker den. Ved helt vanlig tilfeldig utvalg blir vanskelige kandidater dermed trukket opptil fire ganger så ofte.
        </p>
        <p>
          Og fordi fremgang er ekte, blekner vektene av seg selv: Etter fire dager teller en gammel feil bare halvparten så mye. Det du har lært i mellomtiden, glir altså automatisk tilbake til det normale midtfeltet.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Hvor det virker</h5>
            <p>I alle øvelser med faste svar: intervaller, akkorder, kadenstrinn, kirketonearter, solfège, notelesing, taktarter og frekvensbånd.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hvor det bevisst ikke virker</h5>
            <p>I prøver forblir alt rettferdig tilfeldig, og i Bare lytt-modusen blir ingenting vurdert. Vektene ligger bare lokalt på enheten din og følger med når du tar sikkerhetskopi av profilen din.</p>
          </div>
        </div>

        <h3>Hvorfor dette fungerer så godt</h3>
        <ul class="article-steps-list">
          <li><strong>Fordelt repetisjon:</strong> Allerede Hermann Ebbinghaus beskrev glemselskurven på 1800-tallet. Siden den gang har hukommelsesforskning bekreftet det igjen og igjen: Det vi repeterer med økende pauser, husker vi mye lenger enn det vi pugger i ett strekk.</li>
          <li><strong>Hente fram i stedet for bare å lytte:</strong> Hver repetisjon er en liten test. Aktiv gjenkalling styrker minnesporet mer enn bare å høre noe på nytt.</li>
          <li><strong>Lytt videre ved siden av etterpå:</strong> De to tingene virker trolig best sammen. Slå på «Bare lytt» etter øvingen, og la de samme klangene gå noen minutter til mens du gjør noe annet.</li>
          <li><strong>Kontrast skjerper øret:</strong> Å høre lignende klanger rett opp mot hverandre lærer øret ditt nøyaktig den forskjellen som betyr noe.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyttesjekk: en typisk forveksling</h4>
          <p>Liten og stor sekst ligger bare én halvtone fra hverandre. Hør begge rett etter hverandre og legg merke til fargen: myk og vemodig – eller åpen og strålende?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Liten sekst</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Stor sekst</button>
          </div>
        </div>

        <h3>Slik får du mest mulig ut av det</h3>
        <ul class="article-steps-list">
          <li><strong>Ikke klikk deg forbi feil:</strong> Bruk A/B-sammenligningsknappene etter et galt svar, og lytt bevisst til begge klangene.</li>
          <li><strong>Hellere kort og ofte:</strong> Flere korte økter spredt utover uken passer perfekt til de økende mellomrommene.</li>
          <li><strong>Lytt i stedet for å gjette:</strong> En ærlig feil hjelper mer enn et lykketreff – den viser nøyaktig hvor øret ditt fortsatt trenger næring.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Hvorfor høres dorisk ut som Santana?","subtitle":"Én enkelt tone gjør forskjellen: slik gjenkjenner du modi på karaktertonen sin","tag":"Modi & klangfarge","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Høre modi</span>
        <h2>Sju farger fra de samme sju tonene</h2>
        <p class="article-lead">
          Spill bare de hvite tangentene på pianoet – én gang fra C til C, én gang fra D til D. Det er nøyaktig de samme tonene, og likevel høres den ene ut som en barnesang og den andre som Santanas <em>«Oye Como Va»</em>. Grunnen: Når grunntonen flytter seg, flytter «hjemme» seg med den, og dermed havner halvtone-trinnene på andre steder. Akkurat det gir hver modus sin farge.
        </p>

        <h3>Trikset: Sammenlign alltid med dur eller moll</h3>
        <p>
          Ingen hører sju skalaer utenat. Trente ører stiller i stedet to spørsmål: <strong>Høres grunnakkorden ut som dur eller moll?</strong> Og deretter: <strong>Hvilken ene tone skiller seg fra vanlig dur eller moll?</strong> Denne tonen heter <strong>karaktertone</strong> – den er hele personligheten til modusen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den forstørrede kvarten løfter dur fra bakken: svevende, undrende, filmatisk. Typisk for John Williams’ filmmusikk, kjenningsmelodien til <em>The Simpsons</em> og Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolydisk = dur med ♭7</h5>
            <p>Den lave septimen gjør dur jordnær, avslappet og rocka – uten den pågående ledetonen. Hør den i <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> og utallige rock- og folkriff.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisk = moll med ♮6</h5>
            <p>Den store seksten lyser opp moll: kul, groovy, litt håpefull. <em>«Oye Como Va»</em>, Miles Davis’ <em>«So What»</em> og <em>«Scarborough Fair»</em> lever på den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisk = moll med ♭2</h5>
            <p>Den lave sekunden rett over grunntonen høres mørk, spansk og truende ut – flamenco og metalriff elsker den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karaktervending</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Naboene med bare én forskjell</h3>
        <p>De fleste forvekslinger skjer mellom to modi som bare skiller seg i én enkelt tone. Hør parene rett etter hverandre, hver gang med grunntone C:</p>
        <p><strong>Jonisk ↔ Lydisk:</strong> bare kvarten (F eller Fiss)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisk</button>
        </div>
        <p><strong>Jonisk ↔ Miksolydisk:</strong> bare septimen (H eller B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-miksolydisk</button>
        </div>
        <p><strong>Eolisk ↔ Dorisk:</strong> bare seksten (Ass eller A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisk</button>
        </div>
        <p><strong>Eolisk ↔ Frygisk:</strong> bare sekunden (D eller Dess)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisk</button>
        </div>

        <h3>Fra lyst til mørkt</h3>
        <p>
          Sorterer man de sju modiene etter hvor mange toner som er senket sammenlignet med lydisk, får man en stige fra den lyseste til den mørkeste klangen: <strong>Lydisk → Jonisk → Miksolydisk → Dorisk → Eolisk → Frygisk → Lokrisk</strong>. Hvert steg mot høyre senker nøyaktig én tone. Lokrisk står helt nederst: Med sin forminskede kvint har den ingen stabil grunnakkord og dukker nesten bare opp i metal og jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Gå til oppslagsverket for modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips for trening med modi</h4>
          <ul class="article-steps-list">
            <li><strong>Avgjør dur eller moll først:</strong> Tersen over grunntonen halverer utvalget umiddelbart.</li>
            <li><strong>Slå på grunntone-drone:</strong> Over en liggende grunntone hører du hver minste gnissning fra karaktertonen mye tydeligere.</li>
            <li><strong>Nynn grunntonen med:</strong> Legg merke til hvilken tone som føles «fremmed, men vakker». Det er nesten alltid karaktertonen.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Fylde, kant og luft","subtitle":"Hvordan lydteknikere snakker om frekvenser – og hva båndene i produksjonsøvelsene betyr","tag":"Produksjon & miksing","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Høre frekvenser</span>
        <h2>Et kart fra 20 Hz til 20 kHz</h2>
        <p class="article-lead">
          I studio sier nesten ingen: «Legg til 3 dB ved 2,5 kHz, er du snill.» I stedet hører du: «Gitaren trenger mer bitt», «Miksen er grumsete» eller «Gi vokalen litt luft». Bak disse bildene ligger ganske presise frekvensområder. Når du først kjenner dem, blir miksetips straks forståelige – og du plasserer båndene raskere i produksjonsøvelsene.
        </p>

        <p>
          Ørene våre hører grovt sett fra 20 Hz til 20 kHz, og den øvre grensen synker med alderen. Fordi vi oppfatter tonehøyde i forhold og ikke lineært, er hver dobling av frekvensen én oktav: 63 → 125 → 250 → 500 Hz er like store steg for øret, selv om tallene gjør stadig større hopp.
        </p>

        <div class="article-highlight-box">
          <h4>Lyttesjekk: én tur rett gjennom spekteret</h4>
          <p>En sinustone stiger i store steg fra 63 Hz til 12 kHz. For de ytterste bass- og diskantkantene trenger du gode hodetelefoner – mobilhøyttalere gjengir dem knapt. Start gjerne lavt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinussveip 63 Hz → 12 kHz</button>
        </div>

        <h3>Båndene og kallenavnene deres</h3>
        <p>Hver knapp spiller rosa støy, først nøytral og deretter med en tydelig heving i det båndet – akkurat som i EQ-øvelsen. Legg merke til hva som endrer seg og lag ditt eget ord for det.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bass: fundament &amp; trøkk</h5>
            <p>Her bor basstrommen, bassen og grunntonene til dype instrumenter. Subbass kjennes mer i kroppen enn den høres. For mye: buldrende, rumlende. For lite: tynt og slapt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lav mellomtone: varme eller grums</h5>
            <p>Nesten alle instrumenter har energi her, så området hoper seg raskt opp. Litt låter varmt og fyldig, for mye låter grumsete eller boksaktig. Her dempes det oftest i en miks.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellomtone: kropp &amp; kjerne</h5>
            <p>Hjertet i gitar, piano og stemme. For mye låter nasalt, blikkaktig eller som en telefon; for lite låter hult. Dette avgjør om et instrument forblir gjenkjennelig.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presens: bitt &amp; tydelighet</h5>
            <p>Her er ørene våre aller mest følsomme. En liten heving løfter vokal og gitar frem og gjør konsonanter klare. For mye blir fort skarpt, aggressivt og slitsomt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskant: glans &amp; luft</h5>
            <p>Rundt 6–8 kHz ligger S-lyder og cymbaler (for mye: skarpt og hvislende), og over det ligger glansen og «luften» som gjør at en miks låter åpen og rik.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Hvorfor ord i stedet for tall?</h3>
        <p>
          Tall er presise, ord beskriver hva du hører. Og hvert frekvenstall er egentlig et område: en bred EQ (som på nivå 1 i EQ-øvelsen) virker over nesten én oktav, mens en kirurgisk EQ (nivå 3) bare treffer en smal stripe. Et ord som «bitt» peker altså på et område, ikke ett eksakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Profftriks «boost &amp; sweep»:</strong> Lydteknikere hever et smalt bånd kraftig og sveiper det langsomt gjennom spekteret til problemet stikker seg ut. Akkurat der demper de det. EQ-øvelsen trener denne måten å lytte på.
        </div>

        <h3>Ta vare på ørene</h3>
        <p>
          Frekvenstrening fungerer best på lavt volum. Når det er høyt, trer bass og diskant tydeligere fram, og ørene blir fort slitne. Sett volumet så du fortsatt kan føre en vanlig samtale ved siden av, og ta en kort pause etter 20–30 minutter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Til oppslagsverket Produksjon →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Hvorfor er pianoet stemt litt falskt med vilje?","subtitle":"Ren og likesvevende stemming, det pytagoreiske kommaet og hva «Sweetened» betyr i stemmeapparatet","tag":"Stemming & akustikk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemming &amp; akustikk</span>
        <h2>Et kompromiss du hører hver eneste dag</h2>
        <p class="article-lead">
          Strengt tatt er et nystemt piano ørlite ustemt i nesten alle intervaller – og det helt med vilje. Bare slik går det an å spille i alle 24 dur- og molltonearter på det samme klaviaturet. Bak dette ligger et regneproblem som har opptatt musikere i over 2 000 år.
        </p>

        <h3>Rene intervaller: enkle tallforhold</h3>
        <p>
          Når to toner klinger ekstra rolig sammen, står frekvensene deres i et enkelt forhold: oktav <strong>2 : 1</strong>, kvint <strong>3 : 2</strong>, stor ters <strong>5 : 4</strong>. Overtonene deres passer da nøyaktig oppå hverandre, og ingenting svever.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Til artikkelen «Konsonans &amp; dissonans» →</button>
        </div>

        <h3>Problemet: Tolv kvinter går ikke opp</h3>
        <p>
          Stabler man tolv rene kvinter oppå hverandre (C – G – D – A – E – …), havner man tilbake på C, sju oktaver høyere. Egentlig. I virkeligheten er kvinttårnet et lite stykke for høyt: (3/2)¹² blir omtrent 129,75, mens sju oktaver er nøyaktig 2⁷ = 128. Denne glippen på rundt 23,5 cent – nesten en kvart halvtone – kalles <strong>pytagoreisk komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: kommaet</h4>
          <p>Først den vanlige C-en, deretter begge samtidig: C-en på slutten av tolv rene kvinter (hentet tilbake til utgangsoktaven) sammen med originalen. Svevningen er glippen som må forsvinne et sted i systemet.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original-C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvint-C + original-C</button>
          </div>
        </div>

        <h3>Løsningen: alle halvtoner like store</h3>
        <p><strong>Likesvevende stemming</strong> fordeler kommaet rettferdig på alle tolv kvinter. Hver halvtone er nøyaktig like stor (100 cent). Konsekvensene:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinter:</strong> bare snaut 2 cent for små – praktisk talt rene. Du hører høyst en langsom svevning.</li>
          <li><strong>Store terser:</strong> rundt 14 cent for store. Den som lytter nøye, merker en rask dirring i klangen.</li>
          <li><strong>Til gjengjeld:</strong> Hver toneart klinger like bra, og modulering eller transponering er grenseløst mulig.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: ren mot likesvevende</h4>
          <p>Legg merke til den raske flagringen i den likesvevende tersen – i den rene tersen står klangen stille. På kvintene er forskjellen mye mindre.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Ren stor ters (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Likesvevende stor ters</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Ren kvint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Likesvevende kvint</button>
          </div>
        </div>

        <h3>Et blikk inn i historien</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pytagoreisk (middelalder)</h5>
            <p>Rene kvinter, men svært skarpe terser – passende til musikk som først og fremst bygde på kvinter og oktaver.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Middeltone (renessanse &amp; tidlig barokk)</h5>
            <p>Rene store terser, men en ubrukelig «ulvekvint». Fjerne tonearter lød surt og ble unngått.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Veltemperert &amp; likesvevende</h5>
            <p>Bachs <em>Veltempererte klaver</em> (1722) viste at man kan spille i alle 24 tonearter – fortsatt med små fargeforskjeller. Helt likesvevende stemming slo igjennom på 1800-tallet og er standard i dag.</p>
          </div>
        </div>

        <h3>Hva stemmeapparatet har med dette å gjøre</h3>
        <ul class="article-steps-list">
          <li><strong>Likesvevende:</strong> standardinnstillingen. Hver streng stemmes til sin likesvevende tonehøyde.</li>
          <li><strong>Sweetened (gitar, under «Intonasjon»):</strong> Båndene er satt etter likesvevende stemming, men når du griper, trekker strengespenning og fingertrykk mange toner litt opp. Sweetened-stemmingen stemmer derfor de fleste strengene 0,5 til drøyt 2 cent dypere, mens H-strengen forblir referansen. Åpne akkorder i første posisjon klinger dermed rundere.</li>
          <li><strong>Railsback (piano, under «Spredning»):</strong> Pianostrenger er stive, og overtonene deres ligger litt for høyt. Pianostemmere sprer derfor oktavene: bassen dypere, diskanten høyere – helt opp mot 30 cent i ytterkantene. Kurven er oppkalt etter fysikeren O. L. Railsback.</li>
          <li><strong>Kammertone:</strong> 440 Hz for A er internasjonal standard. Mange orkestre stemmer litt høyere til 442 eller 443 Hz, barokkensembler ofte dypere til 415 Hz. I tuneren stiller du inn verdien med A-kontrollen.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Åpne stemmeapparat →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Å høre jazzvoicinger","subtitle":"Hvordan ters og septim preger klangen og når kvinten avgjør","tag":"Jazzharmonikk","render":() => `
      <div class="article-body">
        <h2>Én akkord, to leier</h2>
        <p class="article-lead">En voicing er fordelingen av akkordtonene på stemmene. Hør på C7 to ganger. Grunntonen C blir værende i bassen. Hvilken tone vandrer oppover?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tett</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 åpen</button>
          <p>Tersen E hopper én oktav opp. Nå ligger den lille septimen under tersen. Den heter B i norsk og tysk skrivemåte, internasjonalt B♭.</p>
        </div>
        <h3>Hva du kan utelate</h3>
        <p>Begge eksemplene klarer seg uten kvinten G. Over C hører du allerede på den store tersen og den lille septimen at det er C7. Hever du septimen med én halvtone, oppstår Cmaj7. Med den store nonen D blir det Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 uten kvint</button>
        <h3>Når én halvtone avgjør</h3>
        <p>I de to neste klangene forblir grunntone, liten ters og liten septim like. Følg kvinten G mellom de andre tonene. I det andre eksempelet synker den med én halvtone.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Først den forminskede kvinten gjør den halvforminskede akkorden hørbar.</p>
        </div>
        <p>Øv også på maj9, 7♭9 og 7♯9 under «Akkorder (samtidig)» på nivå 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Å høre jazzprogresjoner","subtitle":"Fra ii–V–I til turnaround og tritonussubstitusjon","tag":"Jazzharmonikk","render":() => `
      <div class="article-body">
        <h2>To veier til C-dur</h2>
        <p class="article-lead">Lytt til bassen. Begynner den på D eller F? Begge progresjonene fører via G7 tilbake til tonika Cmaj7. Her hører du progresjonene direkte. I øvelsen klinger tonika først som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på det andre trinnet. Forbindelsen ii7–V7–Imaj7 kalles kort ii–V–I. F-en fra Dm7 blir liggende i G7 og synker så én halvtone til E. I det andre eksempelet starter bassen på det fjerde trinnet.</p>
        </div>
        <h3>I moll</h3>
        <p>Over D hører du nå F, Ass og C. Den forminskede kvinten Ass gjør Dm7 om til en halvforminsket akkord (iiø7). Sammenlign den med Fm7 (iv7). G7 løser seg her opp i en enkel c-moll-treklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tilbake til starten</h3>
        <p>Hør progresjonen to ganger etter hverandre. Den åpne slutten på G7 trekker tilbake til Cmaj7. I det andre eksempelet stiger tersen i Am7 fra C til Ciss. Slik blir vi7 til bidominanten A7 (VI7), som presser mot Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitusjon</h3>
        <p>Erstatt G7 med Dess7 (♭II7). Grunntonene G og Dess ligger én tritonus fra hverandre. Begge guide tones H og F fra G7 blir værende i klangen. I Dess7 kalles H nå Cess. Ters og septim bytter roller. Bassen går i to halvtonetrinn fra D via Dess til C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Dess7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfrasering og swing","subtitle":"Akkordtoner, tilnærmingstoner, synkoper og rette vs. swing-åttendedeler","tag":"Jazz & melodi","render":() => `
      <div class="article-body">
        <h2>Akkordtoner og måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrer sjelden planløst gjennom skalaen. Den styrer mot hørbare ankerpunkter i akkorden – fremfor alt ters og septim. Når et motiv over Cmaj7 lander på den store septimen H, hører du umiddelbart den typiske jazzfargen.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv over Cmaj7 (måltone H)</button>
          <p>Start med å lytte til den første tonen og sjekk hvilken akkordtone frasen hviler på.</p>
        </div>
        <h3>Kromatiske tilnærmingstoner og synkoper</h3>
        <p>For å nå en måltone på en mer spennende måte skyver man ofte inn en skalafremmed tone én halvtone under eller over rett før den – for eksempel Fiss før G eller Ess før E. Samtidig liker jazzfraser å legge aksenter på lette taktdeler («og»-tellinger) og binde dem over til neste slag. Slike synkoper gir linjen fremdrift.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope og kromatisk tilnærming</button>
        <h3>Frasering over ii–V–I</h3>
        <p>I forbindelsen Dm7 – G7 – Cmaj7 skifter guide tones i halvtonetrinn: F-en (septimen i G7) faller direkte ned på E-en (tersen i Cmaj7). Hvis du følger akkordene først under diktat, gir mange måltoner seg nesten av seg selv.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rett frase over ii–V–I</button>
        <h3>Rette åttendedeler vs. swing – samme notasjon, annet spill</h3>
        <p>I jazz blir swing-åttendedeler nesten alltid notert som vanlige, rette åttendedeler. Først når man spiller, oppstår den typiske lang–kort-følelsen innenfor samme slag. Pauser, bindebuer, taktstreker og akkompagnementet beholder samtidig sin faste metriske plass.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samme frase: rett</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samme frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-melodi alene</button>
          <p><strong>Viktig for praksis:</strong> 2:1-forholdet som brukes her (som en triol av fjerdedel og åttendedel) er en forenklet øvingsvariant for hørelære. I ekte jazzmusikk er swing aldri et stivt rutenett – avhengig av tempo, stil og uttrykk blir den lettere, mer avslappet eller skarpere. I diktat noterer du uansett de samme skrevne åttendedelene.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonikk: Er Fiss det samme som Gess?","subtitle":"Én tangent, to navn: hvorfor skrivemåten avslører hvor en tone vil","tag":"Harmoni & notasjon","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoni &amp; notasjon</span>
        <h2>Én tangent, to navn</h2>
        <p class="article-lead">
          Mellom F og G på pianoet ligger det én enkelt svart tangent. Noen ganger heter den Fiss, andre ganger Gess. Toner som klinger likt, men skrives forskjellig, kalles <strong>enharmonisk like</strong>. Å bytte ut det ene navnet med det andre kalles <strong>enharmonisk forveksling</strong>.
        </p>

        <h3>Disse tonene deler samme tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Svarte tangenter:</strong> Ciss = Dess, Diss = Ess, Fiss = Gess, Giss = Ass, Aiss = B. Det norsk-tyske B heter internasjonalt B♭.</li>
          <li><strong>Hvite tangenter:</strong> Eiss = F, Fess = E, Hiss = C, Cess = H. Også hvite tangenter kan altså ha fortegn.</li>
          <li><strong>Dobbelte fortegn:</strong> Fississ (F med dobbeltkryss) = G, Hessess (H med dobbelt-b) = A.</li>
        </ul>

        <h3>Hvorfor ett navn ikke er nok</h3>
        <p>
          Dur- og mollskalaer bruker hvert stamtonenavn nøyaktig én gang. D-dur heter derfor D – E – <strong>Fiss</strong> – G – A – H – Ciss. Med Gess ville det stått to ulike G-er i skalaen og ingen F i det hele tatt. I Dess-dur er det omvendt: Dess – Ess – F – <strong>Gess</strong> – Ass – B – C. Her ville Fiss ødelagt mønsteret.
        </p>
        <p>
          Det samme gjelder for akkorder. Treklanger bygges av terser, altså av annenhver stamtone. c-moll skrives C – Ess – G. C – Diss – G klinger likt på pianoet, men ser ikke lenger ut som en treklang.
        </p>

        <h3>Skrivemåten viser retningen</h3>
        <p>
          Et kryss peker ofte oppover, en b ofte nedover: Giss streber mot A, Ass mot G. Lytt først til tangenten alene, og deretter i to ulike sammenhenger.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: Giss eller Ass?</h4>
          <p>Den midterste akkorden inneholder den samme tangenten begge gangene. I a-moll er den tersen i E7 og trekker som ledetone oppover mot A. I C-dur er den tersen i f-moll og synker nedover mot G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Bare tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Giss: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som Ass: C – Fm – C</button>
          </div>
        </div>
        <p>
          Også intervaller skifter navn på denne måten. F – Ass er en <strong>liten ters</strong>, F – Giss en <strong>forstørret sekund</strong>. Begge spenner over tre halvtoner. Øret avgjør ut fra sammenhengen, og notasjonen holder fast på denne avgjørelsen.
        </p>

        <h3>Én tritonus, to mål</h3>
        <p>
          Særlig spennende blir det med tritonus. Tangentene H og F inngår i G7, og – skrevet som Cess og F – også i D♭7. Begge akkordene deler altså sin mest spenningsfylte kjerne, og likevel løser de seg opp til helt ulike tonearter.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: samme spenning, to oppløsninger</h4>
          <p>H – F er en forminsket kvint og trekker seg sammen til C – E. Cess – F er en forstørret kvart og åpner seg ut til B – Gess.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Bare tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Komponister utnytter slik dobbelttydighet til å skli overraskende inn i fjerne tonearter. Dette kalles <strong>enharmonisk modulasjon</strong>. I jazz erstatter man ofte G7 direkte med D♭7, såkalt <strong>tritonussubstitusjon</strong>.
        </p>

        <h3>Også tonearter har dobbeltgjengere</h3>
        <p>
          Fiss-dur (6 ♯) og Gess-dur (6 ♭) ligger på de samme tangentene og møtes nederst i kvintsirkelen. For andre par vinner som regel skrivemåten med færrest fortegn: Dess-dur (5 ♭) i stedet for Ciss-dur (7 ♯), H-dur (5 ♯) i stedet for Cess-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Til kvintsirkelen →</button>
        </div>

        <h3>Klinger det virkelig alltid likt?</h3>
        <p>
          På piano og keyboard gjør det det, for likesvevende temperatur gjør alle halvtoner like store. I ren stemming derimot: Går man opp to rene store terser fra C, havner man på en Giss. Ass ligger én ren stor ters under den øvre C-en og er rundt 41 cent høyere, altså nesten en halv halvtone.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: ren Giss mot ren Ass</h4>
          <p>Sammenlign først enkelttonene. Sammen gnisser de tydelig mot hverandre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Ren Giss</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Ren Ass</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Begge sammen</button>
          </div>
        </div>
        <p>
          Noen orgler og cembali fra renessansen og barokken hadde derfor delte svarte tangenter. Sangere og strykere tilpasser fortsatt tonehøyden etter sammenhengen den dag i dag. I melodier rykker en ledetone som Giss ofte enda nærmere målet sitt og blir høyere enn Ass.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Til artikkelen om stemming →</button>
        </div>

        <h3>Slik finner du riktig skrivemåte</h3>
        <ul class="article-steps-list">
          <li><strong>Sjekk tonearten:</strong> Hører tonen hjemme i skalaen, gjelder skalaens fortegn.</li>
          <li><strong>Sjekk akkorden:</strong> Skriv treklanger og firklanger slik at de bygges opp av terser.</li>
          <li><strong>Sjekk retningen:</strong> Kromatiske gjennomgangstoner skrives vanligvis med ♯ oppover (F – Fiss – G) og med ♭ nedover (G – Gess – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Se fortegn i notesystemet →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Stemmer denne taben?","subtitle":"Fem steg for å sjekke med ørene om tallene er riktige","tag":"Praksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Stemmer denne taben?</h2>
        <p class="article-lead">Tabs på internett er ofte skrevet ned av fans etter øret. Noen er svært nøyaktige, mens andre har feil tall. Med fem steg finner du ut om du kan stole på en tab.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vårt eksempel</h4>
          <p>Slik står riffet i taben. Når det spilles, klinger det annerledes på ett sted. Finner du det før du leser videre?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i taben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spilt</span></button>
          </div>
        </div>

        <h3>1. Avklar stemming og kapo</h3>
        <p>Se først på starten av taben. Der står vanligvis stemmingen og hvilket bånd kapoen sitter på. Klinger <strong>alt like langt</strong> for lyst eller for mørkt hos deg, er tallene trolig riktige og bare kapo eller stemming mangler.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme grep, med og uten kapo</h4>
          <p>Med kapo i 2. bånd klinger hele riffet én heltone lysere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Uten kapo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo i 2. bånd</span></button>
          </div>
        </div>

        <h3>2. Sammenlign starttonen</h3>
        <p>Spill bare den første tonen og syng den etter. Lytt så til starten av innspillingen. Er det samme tone? Først når starten stemmer, lønner det seg å sjekke resten.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Starttone</span></button>
        </div>

        <h3>3. Lytt med på forløpet</h3>
        <p>Nynn melodien og følg taben med fingeren. Flytter fingeren seg til en lysere streng eller et høyere bånd, går melodien som regel oppover. Pass på ved strengeskifte: 5. bånd på A-strengen klinger nøyaktig likt som den åpne D-strengen.</p>

        <h3>4. Klapp rytmen</h3>
        <p>I mange internett-tabs mangler rytmen. Klapp den med til innspillingen og si tallene høyt samtidig. Slik merker du hvilke toner som er korte.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samme tall, annen rytme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vårt riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Annen rytme</span></button>
          </div>
        </div>

        <h3>5. Sjekk mistenkelige steder enkeltvis</h3>
        <p>Klinger noe surt, spill bare denne tonen og den rett før. Prøv deretter ett bånd høyere og ett bånd lavere. Ofte er det bare snakk om ett bånd feil eller nabostrengen.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Løsningen</h4>
          <p>Den tredje tonen var feil: I taben sto 2. bånd på A-strengen, men det er 3. bånd som spilles.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i taben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spilt</span></button>
          </div>
        </div>

        <h3>Grepet ditt kan også være annerledes</h3>
        <p>Den samme tonen finnes ofte flere steder. Tar noen et annet grep i en video enn det som står i taben, kan begge likevel ha rett. Det avgjørende er hva du hører.</p>

        <div class="article-highlight-box">
          <h4>Tabs er eldre enn du tror</h4>
          <p>Allerede for over 500 år siden skrev luttspillere i tabulatur. I 1507 kom de første trykte luttbøkene ut i Venezia, laget av Francesco Spinacino. I Italia sto den lyseste strengen den gang vanligvis <strong>nederst</strong>. I Frankrike brukte man <strong>bokstaver</strong> i stedet for tall: a for den åpne strengen, b for 1. bånd. Spanjolen Luis de Milán skrev tall i 1536 og satte den lyseste strengen øverst, slik vi gjør i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Kunnskap: Tabulatur →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: fra akkordark til låt","subtitle":"Hvorfor bass i venstre hånd og treklanger i høyre ennå ikke låter som sangen","tag":"Pianopraksis","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Fra akkordark til låt</h2>
        <p class="article-lead">Du kan akkordene. Du spiller bass i venstre hånd og treklang i høyre, og likevel låter det ikke helt som sangen. Grepene dine er ikke problemet. Akkordarket utelater det meste av det du hører på innspillingen.</p>
        <p>Det som mangler, er hvor bassen er på vei, hvordan tonene fordeles, rytmen, fyllene og oppbygningen. Her kommer de én etter én, lag for lag, hele tiden over de samme fire akkordene.</p>
        <div class="article-highlight-box comping-example">
          <h4>Begge ganger står det C, G, Am, F på arket</h4>
          <p>Lytt til begge versjonene først. I figuren er hver rad én tangent, fra lyst til dypt, og boksene viser når den klinger. Trykk på en akkord for å høre bare den takten.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på arket</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i en låt</span></button>
          </div>
        </div>
        <h3>1. Lytt først: hvem spiller hva?</h3>
        <p>På innspillingen er det som regel et helt band. Du har to hender. Ikke prøv å kopiere alt. Oversett det viktigste.</p>
        <ul class="article-steps-list">
          <li><strong>Bass og basstromme</strong> blir venstre hånd.</li>
          <li><strong>Skarptromme eller klapp</strong> blir aksenter i høyre hånd, vanligvis på 2 og 4.</li>
          <li><strong>Hi-hat eller gitar</strong> blir myke toner imellom, ofte spilt med tommelen.</li>
          <li><strong>Strykere og pads</strong> blir liggende toner og pedal.</li>
          <li><strong>Riffet alle kjenner igjen</strong> ligger øverst i høyre hånd.</li>
          <li><strong>Vokalen</strong> er ikke din å spille. Du gir den plass.</li>
        </ul>
        <p>Lytt til refrenget tre ganger: én gang bare for bassen, én gang bare for trommene, og én gang for det du ville nynnet med på. Velg derfra <strong>én basslinje, én rytme og ett gjenkjennelig kjennetegn</strong>. Du trenger sjelden mer.</p>
        <h3>2. Venstre hånd: bassen er på vei et sted</h3>
        <p>Setter du bare grunntonen på slag 1, får du fire adskilte akkorder. I en låt spiller bassen en linje som binder dem sammen. Det finnes tre måter å gjøre det på:</p>
        <ul class="article-steps-list">
          <li><strong>Lån rytmen til basstrommen.</strong> En svært vanlig rytme er 1, «og» etter 2, og 3.</li>
          <li><strong>Gå i stedet for å hoppe.</strong> Legg en H i bassen under G-akkorden, så går linjen C, H, A. På et akkordark skrives det G/H (eller G/B).</li>
          <li><strong>Spill en overgangstone rett før skiftet.</strong> Her leder en G fra A til F, og senere fra F tilbake til C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fra grunntoner til en linje</h4>
          <p>Høyre hånd gjør det samme. Bare venstre hånd endrer seg.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Bare grunntoner</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basslinje</span></button>
          </div>
        </div>
        <h3>3. Høyre hånd: klang, ikke bare treklanger</h3>
        <p>I poplåter hører du rene treklanger sjeldnere enn arket gir inntrykk av. Tre ting gjør forskjellen:</p>
        <ul class="article-steps-list">
          <li><strong>Én tone blir liggende.</strong> Her passer G til alle fire akkordene. Den gjør Am til Am7, og uten tersen A låter F åpent og vidt (Fsus2).</li>
          <li><strong>Doblede toner utelates.</strong> Hvis H allerede ligger i bassen, trenger du den ikke én gang til i høyre hånd.</li>
          <li><strong>Topptonen betyr mest.</strong> Folk hører den som en liten melodi, her C, D, C, C. Hvis den krasjer med vokalen, finn et annet leie.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Treklanger eller åpen klang?</h4>
          <p>Basslinjen er den samme. I høyre hånd flytter bare tonene som må flytte seg.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Treklanger</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Åpen klang</span></button>
          </div>
        </div>
        <h3>4. Begge hendene spiller én groove</h3>
        <p>Dette er ofte den vanskeligste delen. Mange øver høyre og venstre hver for seg og setter dem sammen etterpå. Men grooven oppstår først <strong>mellom</strong> hendene. Del derfor høyre hånd: topptonene faller på slagene, og tommelen spiller mykt imellom. Sammen med bassen gir det jevne åttendedeler, som en hi-hat.</p>
        <p>Klapp det på et bord først og si: «begge, tommel, topp, begge, begge, tommel, topp, tommel.» Gå først til tangentene når det glir av seg selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Holdt eller i grooven?</h4>
          <p>De samme tonene, bare fordelt annerledes utover takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Holdte akkorder</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Akkorden kommer tidligere enn du tror</h3>
        <p>I mange poplåter skifter ikke akkorden på slag 1, men allerede på «og» etter 4. Bassen lander fortsatt på 1. Denne lille forskyvningen driver musikken fremover, og uten den kan en låt virke stiv. I figuren viser en stiplet ramme en tone som fortsatt klinger fra takten før.</p>
        <div class="article-highlight-box comping-example">
          <h4>På slag 1 eller tidlig?</h4>
          <p>Lytt til øyeblikket mellom to takter. Øv det tidlige skiftet bare ett sted i starten, for eksempel før F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Skifte på slag 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Tidlig skifte</span></button>
          </div>
        </div>
        <h3>6. Spill inn i pausene</h3>
        <p>Når ingen synger, kan pianoet svare. Tre til fem toner er nok, og den siste leder inn i neste akkord. I C-dur passer <strong>C, D, E, G og A</strong> over alle fire akkordene. Hvis låten har et kjent riff, bruk det i stedet for et eget fill. Det forteller folk hvilken låt det er raskere enn noen pen akkord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Den fjerde takten svarer</h4>
          <p>Figuren viser takten med filen.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Uten fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Med fill</span></button>
          </div>
        </div>
        <h3>7. Vers og refreng er ikke like</h3>
        <p>Ofte går de samme få akkordene gjennom hele låten. Likevel bygger den seg opp ved hjelp av fire knapper: hvor mange toner, hvor høyt, hvor sterkt og hvor aktiv bassen er.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffet, eller bare topptonene.</li>
          <li><strong>Vers:</strong> lange basstoner, få toner på toppen, god plass til teksten.</li>
          <li><strong>Før refrenget:</strong> grooven kommer inn og blir sterkere. Eller du legger inn ett slag stillhet.</li>
          <li><strong>Refreng:</strong> oktaver i venstre hånd (enkelte basstoner hvis hånden er liten), fulle akkorder i høyre, aksenter på 2 og 4.</li>
          <li><strong>Siste vers eller bro:</strong> nesten ingenting én gang til. Det får det siste refrenget til å løfte skikkelig.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fire takter vers, fire takter refreng</h4>
          <p>Begge delene bruker de samme akkordene og det samme tempoet.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Vers, så refreng</span></button>
          </div>
        </div>
        <h3>8. Hvilken type låt spiller du?</h3>
        <p>Ikke alle låter vugger i åttendedeler. Behold basslinjen og akkordleggingen, og bytt bare rytme. Låtene som nevnes her står for en spillemåte. Eksemplene er små mønstre vi har laget selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brutte sekstendedeler</h4>
          <p>Du hører en jevn risling, som i «Someone Like You» av Adele. Høyre hånd veksler bunn, topp, midt, topp over en lang basstone. Bare den første tonen i hver gruppe på fire betones.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brutte sekstendedeler</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, to</h4>
          <p>Du hører et kretsende mønster som drar mot pulsen, som i «Clocks» av Coldplay. Del åtte åttendedeler i 3 + 3 + 2 og beton topptonen hver gang. Foten fortsetter å trampe jevne fjerdedeler.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, to</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade i seks-åttendedels takt</h4>
          <p>Du kan telle «1 2 3 4 5 6» og vugge på 1 og 4, som i «Hallelujah» av Leonard Cohen. Bassen kommer på 1 og 4, og høyre hånd løper opp gjennom akkorden og ned igjen.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade i 6/8</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitarlåt</h4>
          <p>Originalen bæres mest av gitar. Overfør slagmønsteret i stedet for å holde treklanger. Et svært vanlig mønster er «ned, ned opp, opp ned opp»: høyre hånd på 1, 2, «og» etter 2, «og» etter 3, 4 og «og» etter 4. På 3 er det intet slag, så venstre hånd fyller ut.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitarlåt</span></button>
          </div>
        </div>
        <h3>Slik griper du an en ny låt</h3>
        <ol class="article-steps-list">
          <li><strong>Lytt:</strong> refrenget tre ganger, som over. Marker på arket hvor bassen spiller, og om akkorden skifter på slag 1 eller tidligere.</li>
          <li><strong>Bass:</strong> spill bare basslinjen og nynn melodien.</li>
          <li><strong>Akkordlegging:</strong> finn tonen som kan bli liggende, og skriv ned topptonene.</li>
          <li><strong>Groove:</strong> øv den i loop over bare to akkorder, sakte, til du kan snakke mens du spiller.</li>
          <li><strong>Låt:</strong> spill hele låten igjennom. Tynn så ut verset, og legg på riff og fills til slutt.</li>
        </ol>
        <h3>Når du står fast</h3>
        <ul class="article-steps-list">
          <li><strong>Det blir for mye på én gang:</strong> ta bort lag i denne rekkefølgen: fills, tidlige skifter, tommel. Bassen blir stående.</li>
          <li><strong>Grooven snubler i skiftet:</strong> øv bare overgangen – siste slag i én takt og første slag i den neste.</li>
          <li><strong>Det låter stivt:</strong> sjekk balansen i volum. Bassen og topptonene bærer klangen, mens tommelen knapt skal høres.</li>
          <li><strong>Det låter grumsete:</strong> løft pedalen på hver nye basstone og trykk den ned rett etterpå. Og lavt i venstre hånd spiller du enkeltoner, kvinter eller oktaver i stedet for tette treklanger.</li>
          <li><strong>Alt faller fra hverandre når du synger:</strong> gå ett lag tilbake til begge fungerer sammen.</li>
          <li><strong>Ingen synger:</strong> spill melodien øverst i høyre hånd, med én eller to akkordtoner under på slagene. Venstre hånd tar tonene imellom.</li>
          <li><strong>Det låter fortsatt feil:</strong> stol mer på øret enn på arket. Akkordark fra nettet utelater ofte basstoner og raske skifter.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Verktøy: Klaviaturoppslag →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Kunnskap: Synge &amp; spille →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikkel: 4-akkordsfenomenet →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Hvorfor får vi en øreorm?","subtitle":"Hvordan gjentakelse, forventning og musikalsk minne får en melodi til å gå i ring i hodet","tag":"Lytting og hukommelse","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytting og hukommelse</span>
        <h2>En evig løkke som hjernen din bygger selv</h2>
        <p class="article-lead">
          Du hører noen få takter av en låt i forbifarten – og timer senere går akkurat den linjen fortsatt i ring i hodet ditt. Innen musikkpsykologi kalles dette <strong>ufrivillig musikalsk forestilling</strong>, og i hverdagen rett og slett en <strong>øreorm</strong>. At en melodi fester seg så godt, er ingen feil i systemet, men samspillet mellom <strong>gjentakelse</strong>, <strong>forventning</strong> og <strong>musikalsk minne</strong>.
        </p>

        <h3>1. Gjentakelse: hvorfor hjernen elsker mønstre</h3>
        <p>
          En øreorm er nesten aldri en hel sang, men et kompakt utdrag – som regel et refreng eller et kort motiv på to til fire takter. Slike små byggeklosser får lett plass i arbeidsminnet og kan spilles av om og om igjen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sangbar kontur:</strong> typiske øreormer beveger seg mest i små, lette trinn og sprang (sekunder og terser). Øret følger linjen like uanstrengt som en talt setning.</li>
          <li><strong>Én tydelig krok:</strong> blir det for glatt, mister vi interessen; blir det for hoppete, er det vanskelig å huske. En melodi setter seg best når en rolig trinnvis linje har <em>ett</em> tydelig sprang eller en liten rytmisk forskyvning.</li>
          <li><strong>Gjentakelse med en liten vri:</strong> når det samme motivet kommer tilbake med en gang – litt forskjøvet eller med en ny sluttone –, føles det både kjent og spennende.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lytt og sammenlign: hva fester seg lettest?</h4>
          <p>Begge eksemplene bruker samme toneart og samme tempo. Det første bygger på et gjentatt motiv med ett tydelig sprang oppover; det andre vandrer gjennom store sprang uten gjentakelse:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Fengende løkke (motiv + krok)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: uten gjentakelse</button>
          </div>
        </div>

        <h3>2. Forventning: dragsuget i en åpen løkke</h3>
        <p>
          Hjernen lytter aldri bare passivt til musikk – den gjetter hele tiden ett steg fremover. Den venter på neste pulsslag, neste skalatrinn og ikke minst den harmoniske oppløsningen tilbake til grunntonen (<strong>tonika</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Det ufullstendige blir hengende igjen:</strong> stanser en kjent frase på et spent trinn – som dominant eller ledetone –, savner øret hvilepunktet. I slekt med <strong>Zeigarnik-effekten</strong> for uferdige oppgaver holder hjernen åpne musikalske tanker mer våkne enn de som er ryddig avsluttet.</li>
          <li><strong>Bygget for å rulle videre:</strong> mange poprefreng og 4-akkordsløkker lander aldri helt til ro på en slutt-tonika, men leder harmonisk og rytmisk rett tilbake til første takt. Slutten forbereder starten – en ferdig evighetsløkke.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kjenn draget: åpen eller ferdig?</h4>
          <p>Lytt først til den åpne versjonen: den stopper på ledetonen <strong>H</strong> over dominanten, slik at hodet ditt nesten legger til den manglende <strong>C</strong>-en selv. Lytt deretter til den samme frasen med en rolig avslutning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Åpen slutt (drar videre)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lukket slutt (kommer til ro)</button>
          </div>
        </div>

        <h3>3. Musikalsk minne: den indre lytteløkken</h3>
        <p>
          Grunnen til at du kan høre en melodi i hodet uten høyttalere, er den <strong>fonologiske løkken</strong> i arbeidsminnet. Det er den samme korte huskelappen du bruker for å huske et telefonnummer ved å gjenta det inni deg – bare for tonehøyder, klangfarger og rytmer.
        </p>
        <p>
          Her samarbeider lytting og bevegelse tett: selv stille nynning i tankene vekker motoriske områder for stemme, pust og puls. Når en melodi først ligger godt lagret i langtidsminnet, dukker den lett opp når oppmerksomheten går på tomgang – mens du pusser tenner, går tur, dusjer eller skal sove.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Vanlige utløsere i hverdagen</h5>
            <p>Et enkelt ord fra sangteksten, en lignende rytme som fottrinn eller blinklys, et kjent sted eller rett og slett rolige rutiner uten mye tankearbeid.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Din fordel i hørelæren</h5>
            <p>Nettopp denne indre lytteløkken gjør <strong>audiasjon</strong> mulig – å høre intervaller, trinn og melodier inni deg. Får du øreormer, har du allerede et veldig våkent musikalsk minne.</p>
          </div>
        </div>

        <h3>4. Bruk øreormen – og bli kvitt den igjen</h3>
        <p>
          I stedet for å irritere deg over en sta melodi kan du gjøre den til en liten lytteøvelse: hvilket sprang danner kroken? Ender frasen åpent, eller faller den rolig ned til tonika? Ofte er det nok å lytte nysgjerrig for å løse opp løkken.
        </p>
        <p>
          Hvis melodien likevel ikke vil slippe taket, hjelper gjerne fire enkle grep:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hør sangen helt til en ekte slutt:</strong> gi hjernen oppløsningen den venter på. Når låten avsluttes ordentlig, faller ofte den åpne forventningen til ro.</li>
          <li><strong>Gi arbeidsminnet en annen oppgave:</strong> en kort ordgåte, høytlesning eller litt hoderegning bruker den samme indre løkken og dytter melodien til side.</li>
          <li><strong>Spill en kort, avrundet melodi:</strong> et enkelt motiv med en tydelig sluttkadens kan overskrive det fastlåste klippet.</li>
          <li><strong>Ikke tving den bort:</strong> prøver du hardt å <em>ikke</em> tenke på sangen, sjekker du hele tiden om den fortsatt er der – og starter løkken på nytt.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Til melodiguiden →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikkel: Magnetisme i øret →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikkel: Hvorfor dukker feilene mine opp igjen? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Hvorfor kan dur høres trist ut?","subtitle":"Fire akkorder, tre versjoner. Hva gjør tempo og melodi med stemningen?","tag":"Dur og følelser","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lytteforsøk</span>
        <h2>Gjensyn eller avskjed?</h2>
        <p class="article-lead">To personer vinker til hverandre på perrongen. Kommer toget inn eller kjører det av gårde? Lytt til begge versjonene. Hvilken synes du passer til hver scene?</p>

        <div class="article-highlight-box">
          <h3>Hva endrer seg andre gang?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Raskt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langsomt</button>
          </div>
        </div>

        <p>I begge versjonene hører du <strong>C-dur, F-dur, G-dur og C-dur igjen</strong>. Selv de høyeste tonene stiger helt likt. Men i B tar det to og en halv gang så lang tid før neste akkord kommer. Syng med på den høyeste tonen i hver akkord. Merker du ved den tredje akkorden hvor lenge du venter på den siste tonen?</p>

        <h3>Hva forteller ordet «dur» deg?</h3>
        <p>Spiller du C, E og G samtidig, hører du en C-durtreklang. E ligger en stor ters over C. Det er slik du kjenner igjen dur her. Om musikken virker glad, rolig eller vemodig, avhenger også av <strong>hvordan tonene beveger seg</strong>.</p>

        <div class="article-highlight-box">
          <h3>Følg den høyeste tonen</h3>
          <p>Sammenlign B og C. Begge går like langsomt. Nynn først den ene linjen, så den andre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Oppover</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedover</button>
          </div>
        </div>

        <p>I B stiger overstemmen trinn for trinn opp til grunntonen <strong>(G – A – H – C)</strong>. I C synker den <strong>(C – A – G – E)</strong>. Alle de andre stemmene er uendret. Den fallende linjen kan høres ut som et sukk. Kanskje hører du også lettelse.</p>
        <p>Prøv med din egen stemme. Si «Vi ses» to ganger, først raskt med stigende tonefall, så langsomt med fallende tonefall. Andre gang hører du kanskje litt av vemodet ved å ta farvel. Slike kjente tonefall kan vi også høre i en melodi.</p>
        <h3>Tilbake på perrongen</h3>
        <p>Spill C igjen og se for deg at den du venter på, endelig går av toget. Lytt så til samme versjon mens du ser for deg at toget kjører av gårde. Endrer inntrykket seg? Historien du ser for deg, påvirker også hva du føler.</p>
        <p><strong>Neste gang du hører en sang,</strong> kan du først beskrive stemningen. Lytt så til tempoet og syng med på melodien. Først etterpå sjekker du om sluttakkorden er dur eller moll. Slik kan du skille de to tingene fra hverandre, selv når en avskjed går i dur.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Tonen som ikke er der","subtitle":"Hva hører du når Lauschebär tar bort den dypeste tonen?","tag":"Psykoakustikk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Kan du fortsette å nynne på samme tone?</h2>
        <p class="article-lead">Lauschebär har blandet fem rene toner til én klang. Andre gang tar han bort den dypeste. Lytt med moderat lydstyrke. Bruk gjerne hodetelefoner.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lytt først, så nynn</h3>
          <p>Lytt til klang 1 og nynn tonen som sitter igjen i øret. Spill så klang 2. Må du gå opp i tonehøyde?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Kanskje den andre klangen virker tynnere eller lysere, men du kan fortsette å nynne i samme tonehøyde. Da er det først og fremst <strong>klangfargen</strong> som endrer seg for deg. Hører du flere høye toner hver for seg, kan du lytte til den dype tonen alene og prøve igjen.</p>

        <h3>Hvilken tone mangler?</h3>
        <p>Den dypeste tonen i klang 1 svinger 220 ganger i sekundet. Det er <strong>grunntonen</strong>, en A på 220 Hz. Over den ligger fire <strong>overtoner</strong> på 440, 660, 880 og 1100 Hz. I klang 2 spiller Lauschebär bare disse fire.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Plukk klang 2 fra hverandre</h3>
          <p>Lytt først til tonen som mangler. Legg merke til hvor høye de fire overtonene er hver for seg. Hører du den dype A-en igjen når alle fire klinger sammen?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz alene</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Overtoner én om gangen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Overtoner sammen</button>
          </div>
        </div>

        <h3>Hvor kommer den dype A-en fra?</h3>
        <p>Se for deg fire hjul med en rød prikk på kanten av hvert hjul. Alle prikkene starter øverst. Mens det første hjulet går to runder, går de andre nøyaktig tre, fire og fem runder. Nå er alle prikkene øverst igjen.</p>
        <p>De fire overtonene svinger to, tre, fire og fem ganger så raskt som grunntonen som mangler. Mønsteret de danner sammen, gjentar seg <strong>220 ganger i sekundet</strong>. Du kan høre en tonehøyde på 220 Hz selv om appen ikke spiller noen sinustone med den frekvensen. Dette fenomenet kalles <strong>den manglende grunntonen</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Er A-en like dyp nå?</h3>
          <p>Sammenlign klang 2 og 3. Den dypeste tonen som spilles, er fortsatt 440 Hz. Tallene under strekene viser frekvensene i hertz. En stiplet strek viser at en tone mangler.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Fire overtoner
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Bare 440 og 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Tar du bort 660 og 1100 Hz, står du igjen med to hjul. Når det ene har gått én runde, har det andre gått to. Prikkene er tilbake på toppen på halve tiden. Nå gjentar mønsteret seg 440 ganger i sekundet. Hvis du hørte den dype A-en i sted, hører du kanskje et sprang <strong>en oktav opp</strong>.</p>
        <h3>Bassen fra mobilhøyttaleren</h3>
        <p>Kanskje du har lagt merke til det med en liten høyttaler. Den gjengir knapt de dypeste tonene i en basslinje, men du kan likevel nynne med. Ofte er overtonene nok til at du kan følge bassen.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor kjenner jeg ikke igjen intervaller i sanger?","subtitle":"Finn en stor ters i en melodi og syng tonen som mangler.","tag":"Intervaller i sanger","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hvor er spranget?</h2>
        <p class="article-lead">To toner, et øyeblikk til å tenke, og du vet svaret. I en sang er melodien allerede tre toner videre mens du ennå tenker. Prøv noen måter å finne igjen stedet på.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så midt i melodien</h3>
          <p>Lytt til de to fløytetonene og nynn dem etterpå. Fra C opp til E er det fire halvtoner, en <strong>stor ters</strong>. Spill nå melodien med piano. Løft en finger når du hører fløyten gjøre det samme spranget.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Bare C og E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fløyte med piano</button>
          </div>
        </div>

        <h3>Hvorfor er det vanskeligere?</h3>
        <p>I øvelsen vet du allerede hvilke to toner du skal sammenligne. I en sang må du først <strong>følge én stemme</strong> og <strong>velge to toner som kommer rett etter hverandre</strong> i den stemmen. Hvis du går fra en dyp pianotone til fløyten, hører du et helt annet intervall.</p>
        <p>Rytmen spiller også inn. I starten hadde du tid til å nynne C-en. I melodien kommer E-en bare et kvart sekund etter C-en. Den lange E-en er mye lettere å legge merke til. Begynn der.</p>

        <div class="article-highlight-box">
          <h3>Gå én tone tilbake fra den lange tonen</h3>
          <p>Lytt til fløyten uten piano. Syng med på den lange E-en i midten. Lytt igjen og ta med den korte tonen rett før.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fløyte alene</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Fløyten spiller E – D – <strong>C – E</strong> – F – D – C. Den tredje og fjerde tonen danner den store tersen du leter etter.</p>
        </div>

        <h3>Hører du allerede neste tone?</h3>
        <p>Nå stopper fløyten etter C-en. Se for deg hvordan neste tone klinger, og syng den på «la». Spill så hele frasen og syng med fløyten mens pianoet spiller til.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Til og med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Sjekk med piano</button>
        </div>

        <h3>Hvordan kan en kjent sang hjelpe?</h3>
        <p>Starten på en kjent sang kan hjelpe deg å sette navn på en ters. Men kanskje kjenner du bare igjen spranget når rytmen og de neste tonene også stemmer med sangen. Syng bare de to tonene i spranget. Stopp etter den andre. Syng dem raskt, så langsomt og til slutt fra en annen utgangstone.</p>

        <div class="article-highlight-box">
          <h3>Lyttetest med ny utgangstone</h3>
          <p>Begge melodiene begynner med G og F. Lytt til spranget fra <strong>andre til tredje tone</strong>. I hvilken melodi går fløyten en stor ters opp fra F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodi A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodi B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Svar på lyttetesten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodi B.</strong> Fra F til A er det fire halvtoner, akkurat som fra C til E. I melodi A går fløyten fra F til Ass, bare tre halvtoner opp. Det er en liten ters. Syng med på F-en i begge eksemplene og legg merke til hvor langt opp du må etterpå.</p>
            </div>
          </details>
        </div>

        <h3>Neste gang du hører en sang</h3>
        <p>Finn en lang tone i refrenget. Spol noen sekunder tilbake. Syng bare tonen rett før og så den lange tonen. Gjenta de to tonene på «la» uten teksten. Nå har du laget din egen intervalløvelse av sangen.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Hvor er eneren?","subtitle":"Kom inn midt i grooven og finn starten på takten.","tag":"Puls og takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Foten går allerede i takt. Når sier du «én»?</h2>
        <p class="article-lead">Du slår på radioen. Bandet er i full gang, og etter noen sekunder tramper du takten. Prøv å si «én» på riktig tidspunkt. Hva forteller deg at en ny takt begynner?</p>
        <div class="article-highlight-box">
          <h3>Start midt i takten</h3>
          <p>Følg de lyse, jevne slagene på hi-haten med foten. Hold foten i gang og klapp med hånden bare der du tror eneren er. For hvert fjerde slag med foten slår du én gang med hånden.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Spill av</span></button>
          <p>Begynner klippet på første, andre, tredje eller fjerde slag? Lytt gjerne en gang til før du sjekker.</p>
        </div>

        <h3>Hva instrumentene forteller deg</h3>
        <p>Her gir <strong>hi-haten</strong> deg pulsen. Det er like lang tid mellom slagene. I <strong>4/4-takt</strong> samler du fire og fire slag. Første slag i hver gruppe er eneren.</p>
        <p>Lyden av <strong>skarptrommen</strong> ligner et kraftig håndklapp. I denne grooven kommer den på to og fire. Si «to» og «fire» annenhver gang du hører klappet. Bytter du om på dem, passer det fortsatt med skarptrommen.</p>
        <p>Lytt nå til den dype <strong>stortrommen</strong>. Den veksler mellom et enkelt slag og to slag tett etter hverandre. Hva faller sammen med pianoet?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sjekk groove A og tell med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du kommer inn på <strong>andre slag</strong>. Tell «to – tre og – fire – <strong>én</strong>». Det andre dype slaget kommer på «og». Hold samme tempo med foten. Først på det fjerde slaget med foten hører du pianoet sammen med enkeltslaget på stortrommen.</p>
            <p>Nå markerer et lyst slag på en treblokk hver ener. Tallene viser hvor du er i takten.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Tell med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spill av</span></button>
          </div>
        </details>

        <h3>Må eneren være det sterkeste slaget?</h3>
        <p>Nei. Eneren er en plass i takten. Bandet kan spille svakt der eller til og med ta en pause. Tell «én, to, tre, fire» høyt. Neste gang tenker du «én» inni deg og begynner å telle høyt igjen på «to». Foten holder av plassen til eneren.</p>

        <div class="article-highlight-box">
          <h3>Prøv uten stortromme på eneren</h3>
          <p>Det andre klippet begynner et annet sted. Stortrommen spiller bare dobbeltslaget. Slå igjen med hånden på eneren. Hvilket slag starter klippet på?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Spill av</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sjekk groove B og tell med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dobbeltslaget avslører <strong>tredje slag</strong>. Tell «tre og – fire – <strong>én</strong>». Pianoet kommer inn allerede på det tredje slaget med foten. Der begynner den nye takten selv om stortrommen er stille.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Tell med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spill av</span></button>
          </div>
        </details>

        <h3>Hva med neste sang?</h3>
        <p>Følg pulsen med foten uten å telle først. Lytt etter når et bassmønster begynner på nytt eller en akkord skifter. Prøv å legge eneren der og tell videre i noen takter. Passer det neste gang også? Hvis du bare hører en jevn puls, kan flere måter å telle på passe. Vent til en ny stemme kommer inn.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Hvordan finner du tonearten på gehør?","subtitle":"Nynn grunntonen og hør forskjell på dur og moll","tag":"Finn tonearten","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hvordan ville du avsluttet melodien?</h2>
        <p class="article-lead">Fløyta og pianoet stopper like før slutten. Nynn den tonen du synes stykket kan slutte på. Snart kan du sette navn på den.</p>

        <div class="article-highlight-box">
          <h3>Sammenlign tonen din</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi uten slutt</button>
          </div>
          <p>Fortsett å nynne og spill én tone om gangen. Hvilken stemmer med din? En oktav høyere eller lavere teller også.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvilken tone gir ro?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fløyta stopper på E. Nynnet du videre på E? Prøv å gå en heltone ned til <strong>D</strong>. Hør hvordan spenningen i pianostemmen løser seg opp. D er <strong>grunntonen</strong> i denne tonearten.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Sjekk med slutten</button>
            </div>
          </details>
        </div>

        <h3>Dur eller moll?</h3>
        <p>Nynn den samme grunntonen til begge avslutningene. Fløyta lander på D begge gangene. Lytt etter den høyeste pianotonen i den siste akkorden.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D-moll</button>
        </div>
        <p>Du hører Fiss helt i starten. I avslutningen i <strong>D-dur</strong> kommer den tilbake. I den andre avslutningen går bare Fiss en halvtone ned til F. Den store tersen over D blir en liten ters. Sluttakkorden skifter farge mens du nynner den samme tonen.</p>

        <div class="article-highlight-box">
          <h3>Prøv igjen uten hint</h3>
          <p>Fløyta begynner på E. Hvor vil du lande? Nynn slutttonen din og finn den på et instrument. Lytt til den første pianoakkorden igjen. Høres den ut som dur eller moll?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Andre melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Vis tonearten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Fra Giss, den siste tonen i fløyta, går du en halvtone opp til <strong>A</strong>. Pianoet vender tilbake til den første akkorden. A, C og E gir <strong>A-moll</strong>. For å få A-dur må du heve C til Ciss.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nynn med på A</button>
            </div>
          </details>
        </div>

        <h3>Prøv med en sang</h3>
        <p>Sett sangen på pause like før slutten av en linje i refrenget. Nynn tonen du ville avsluttet linjen på. Finn den på pianoet, tangent for tangent. Du trenger ikke absolutt gehør. Spill en durtreklang og en molltreklang med denne grunntonen. Sammenlign dem med stedet der refrenget faller til ro.</p>
        <p>Prøv et annet sted i sangen. En melodi kan også slutte på tersen eller kvinten. Selv om du kjenner alle tonene, kan du fortsatt være i tvil. C-dur og naturlig A-moll har de samme sju tonene. Hvilken tone vil du stadig tilbake til, C eller A?</p>
        <p>Passer begge? Noen akkordrekker som går i sløyfe, gir ikke noe klart svar. Og hvis du finner ro på en annen tone i verset enn i refrenget, kan tonearten ha skiftet.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor hører jeg alltid bare melodien?","subtitle":"Finn igjen bass, trommer og piano når hele bandet spiller.","tag":"Målrettet lytting","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hva nynner du etterpå?</h2>
        <p class="article-lead">Hør på bandet én gang. Når det blir stille, nynner eller banker du det første du husker.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hele bandet</span><span class="demo-action">Spill av</span></button>
        <p>Var det fire lyse toner som ble stadig dypere? Da fulgte du strykerne. Kanskje du heller la merke til de raske pianotonene eller dunkene fra stortromma.</p>

        <h3>Én stemme blant mange</h3>
        <p>Tenk deg at du sitter sammen med venner rundt et fullt bord. Alle snakker i munnen på hverandre. Så hører du navnet ditt og kan plutselig følge samtalen i den andre enden av bordet.</p>
        <p>Du kan styre oppmerksomheten når du lytter til musikk også. Toner med lik klangfarge som holder samme tonehøyde eller beveger seg i små trinn, hører du lett som én sammenhengende linje. Når du synger med inni deg, fortsetter du gjerne å følge den.</p>
        <p>Hvordan finner du bassen? Gi øret noe å kjenne igjen. Lauschebär ber resten av bandet ta en liten pause.</p>

        <div class="article-highlight-box">
          <h3>Først alene, så sammen</h3>
          <p>Velg et instrument. Etter to takter begynner det på nytt, og de andre spiller med. Fortsett å følge instrumentet ditt. Du hører ofte bassen bedre med hodetelefoner enn gjennom mobilhøyttaleren.</p>
          <p><strong>Bass</strong> · Nynn med på de fire dype tonene. Hvilken vei hopper den siste tonen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bass, så band</span><span class="demo-action">Spill av</span></button>
          <p><strong>Trommer</strong> · Klapp på kneet ved det dype dunket og i hendene ved det lysere slaget. Klarer du å veksle også når bandet blir med?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trommer, så band</span><span class="demo-action">Spill av</span></button>
          <p><strong>Piano</strong> · La fingrene gå over bordet i takt med de fire første tonene. Hører du at neste gruppe starter dypere igjen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, så band</span><span class="demo-action">Spill av</span></button>
        </div>

        <h3>Nå uten forsprang</h3>
        <p>Her er samme miks som i starten. Følg bassen helt til slutt. Går bassen og strykerne i samme retning på den siste tonen?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hør bandet igjen</span><span class="demo-action">Spill av</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sammenlign de to siste tonene</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bassen hopper <strong>opp</strong>. Like etter går strykerne enda et trinn <strong>ned</strong>. Spill av utdraget to ganger og tegn først den ene bevegelsen i lufta med hånda, så den andre.</p>
          </div>
        </details>

        <h3>Prøv med favorittsangen din</h3>
        <p>Velg et refreng du kan synge med på. Lytt én gang og bank bare rytmen til bassen. Syng med den andre gangen. Hva gjør bassen mens du holder en lang tone?</p>
        <p>Retningen på lyden kan også hjelpe deg å finne igjen et instrument. I <strong>Stereobilde &amp; panorama</strong> hører du med hodetelefoner hvor det ligger mellom venstre og høyre.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Skalaen som aldri tar slutt","subtitle":"Hør Shepard-skalaen og oppdag hvordan tre stemmer danner en endeløs trapp.","tag":"Lydillusjon","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hvor høyt går skalaen?</h2>
        <p class="article-lead">Lauschebär har bygd en trapp av toner. Lukk øynene og flytt hånda litt for hvert trinn. Hvor er hånda når den siste tonen dør ut?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Lydtrappa</span><span class="demo-action">Spill av</span></button>
        <p>Hvor mye høyere høres den siste tonen ut enn den første? Prøv å anslå avstanden. Et lite trinn, en oktav eller kanskje flere?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Bare starten og slutten</span><span class="demo-action">Spill av</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hvor langt kom du?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du er tilbake der du startet. Etter tolv halvtoner hører du nøyaktig samme klang som i starten. I dette eksemplet gikk du tre runder. Hvis hånda di nå er høyt i været, har illusjonen virket.</p>
          </div>
        </details>

        <h3>Hvem tar over?</h3>
        <p>Se for deg tre personer som synger samme melodi. Den første synger dypt, den andre en oktav høyere og den tredje enda en oktav over. Alle tre går oppover sammen, en halvtone om gangen.</p>
        <p>Den høyeste stemmen blir stadig svakere. Samtidig hører du en svak stemme nedenfra stadig tydeligere. Slik kan du følge stigningen selv om klangen som helhet holder seg i samme register. Denne illusjonen kalles <strong>Shepard-skalaen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lytt til de tre lagene</h3>
          <p>Lauschebär bruker rene sinustoner. Hver søyle står for én klang i runden. Høyden viser hvor sterkt dette laget er i miksen. Begynn øverst.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Øverst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spill av</span></button>
          <p>Tonene stiger og forsvinner nesten uten at du merker det. Når slutter du å høre dem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Nederst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spill av</span></button>
          <p>Her begynner det i stillhet. Hører du hvordan de dype tonene gradvis trer fram?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Midten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spill av</span></button>
          <p>Denne stemmen er sterkest halvveis. Den binder sammen de to andre.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Én runde sammen</span><span class="demo-action">Spill av</span></button>
          <p>På slutten har den nederste stemmen samme tonehøyde og styrke som den midterste hadde i starten. Den midterste har tatt plassen til den øverste. Nå kan neste runde begynne.</p>
        </div>

        <h3>Går det an å gå ned også?</h3>
        <p>Gå den andre veien i trappa. I hvilken ende må en stemme nå bli svakere for at vi skal kunne fortsette nedover?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Ned trappa</span><span class="demo-action">Spill av</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sjekk retningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Denne gangen forsvinner den nederste stemmen. En ny kommer inn øverst. Hvis du hører skiftet, kan du prøve å lytte bare til avstanden mellom to påfølgende klanger neste gang.</p>
          </div>
        </details>

        <h3>Neste gang du hører på musikk</h3>
        <p>Lytt til bassen neste gang du hører en lang stigning før et refreng. Går den opp med melodien, holder den samme tone, eller begynner den på nytt lenger nede underveis? Hør partiet to ganger og følg en ny stemme andre gang.</p>
        <p>I frekvenstreningen kan du øve med enkeltstående sinustoner på å skille mellom dype, mellomlyse og lyse toner.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Hvorfor hører jeg tonen, men bommer når jeg synger?","subtitle":"Hold på en tone i hodet og nynn den etterpå uten mikrofon","tag":"Treff tonen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lytteforsøk</span>
        <h2>Hører du fortsatt tonen når det blir stille?</h2>
        <p class="article-lead">Velg en tone som er behagelig å nynne. La den klinge ut. Spill den en gang til i hodet før du nynner den på «mmm». Du trenger ingen mikrofon til dette forsøket.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lav tone</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Midterste tone</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Høy tone</button>
        </div>
        <p>Fortsett å nynne og trykk på den samme knappen en gang til. Ligger stemmen din over tonen, under den eller akkurat på den? Hvis du er usikker, kan du la stemmen gli litt oppover. Blir avstanden større, prøver du nedover.</p>

        <div class="article-highlight-box">
          <h3>Er den andre tonen høyere eller lavere?</h3>
          <p>Lytt til begge toneparene og avgjør om det går opp eller ned i hvert par. Bare lytt i første omgang. Spill så hvert par på nytt og nynn bare den andre tonen.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonepar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hvor ender de to toneparene?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det oppover, og i par <strong>B</strong> går det nedover. Begge ender på samme tone. Fortsett å nynne den andre tonen i A mens du spiller av B. Den første tonen i B ligger over stemmen din. Har du holdt tonehøyden, treffer den andre tonen stemmen din akkurat.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Sammenlign med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Hvorfor får du til å høre tonen før du klarer å synge den?</h3>
        <p>For å si «høyere» trenger du bare å <strong>sammenligne</strong> to toner. For å synge en tone du har hørt, må du også kunne <strong>forestille deg</strong> tonehøyden når det er stille. Så må stemmen <strong>sette inn</strong> i akkurat den høyden fra første «mmm». Du kan høre med en gang at du startet for lavt, og likevel trenge litt tid til å finne tonen.</p>
        <p>Prøv igjen. Denne gangen nynner du med mens tonen fortsatt klinger. Ta en kort pause og sett inn igjen når det er stille. Når det går lett, kan du vente et ekstra åndedrag før du begynner.</p>

        <h3>Litt for høyt eller en hel oktav opp?</h3>
        <p>Begge eksemplene begynner med den lave tonen fra i sted. Hvor langt opp må du med stemmen i hvert eksempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Liten avstand</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det første eksempelet ligger den andre tonen mindre enn en halvtone høyere. Det holder med en liten justering. I det andre hører du tonen <strong>D</strong> to ganger. Den høye D-en svinger dobbelt så fort. Tonene klinger så godt sammen at du kan synge med en hel oktav høyere uten å merke det med en gang.</p>
        <p>Er den lave D-en for lav for deg, kan du bruke den høye D-en som måltone. Nå kan du lytte etter om du må litt opp eller ned, i et leie som er behagelig for stemmen.</p>

        <h3>Når du kommer inn i refrenget</h3>
        <p>Spill starten av et refreng du kjenner godt, og sett på pause rett etter første tone. Spol noen sekunder tilbake. Nynn tonen svakt før sangstemmen kommer inn. Hvor havner du hvis du prøver igjen og synger det første ordet med en gang?</p>
        <p>Vil du ha tilbakemelding via mikrofonen, kan du prøve «<strong>Syng trinn</strong>».</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Kodály-metoden","subtitle":"Bygg indre hørsel med sang, stavelser og håndtegn","tag":"Metode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikkpedagogikk &amp; hørelære</span>
        <h2>Musikken tilhører alle – med din egen stemme som første instrument</h2>
        <p class="article-lead">
          <em>«Musikken tilhører alle»</em> – den setningen oppsummerer livsverket til den ungarske komponisten og musikkpedagogen <strong>Zoltán Kodály</strong> (1882–1967). I stedet for å begynne med et instrument eller tørre teoriregler starter metoden hans med det instrumentet du alltid bærer med deg: <strong>din egen stemme</strong>. Først synge og lytte, deretter navngi og lese – slik vokser den <strong>indre hørselen</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Lytteforsøk: Fra ropet So–Mi til hele skalaen</h3>
          <p>
            Kodály begynner ikke med alle tolv halvtonene. Utgangspunktet er det mest naturlige intervallet i barnesanger verden over: den fallende lille tersen <strong>So–Mi</strong> (kalt <strong>Sol–Mi</strong> i Lauschers øvelser) – som et lekent <em>«ko-ko!»</em>. Deretter kommer <strong>La</strong> til, så <strong>Do</strong> og <strong>Re</strong> – og du har den halvtonefrie <strong>pentatone skalaen</strong>. Først når disse fem tonene sitter trygt, kommer <strong>Fa</strong> og <strong>Ti</strong> inn med sin halvtonespenning.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (liten ters)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentaton (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Med Fa &amp; Ti (durskala)</button>
          </div>
          <p>
            Nynn <strong>So–Mi</strong> stille tilbake først. Lytt deretter til hvor åpen og rolig den pentatone skalaen føles – og hvordan <strong>Fa</strong> og <strong>Ti</strong> i det fjerde eksemplet plutselig skaper en tydelig spenning som trekker mot Mi og Do.
          </p>
        </div>

        <h3>Fire verktøy som forsterker hverandre</h3>
        <p>
          Kodály oppfant ikke alle delene av metoden sin fra bunnen av. Sammen med ungarske lærere og kolleger samlet han velprøvde ideer fra hele Europa og vevde dem sammen til én helhetlig vei fra første sang til trygg bladlesing.
        </p>

        <h3>1. Relativ solmisasjon (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Ideen går tilbake til <em>Guido av Arezzo</em> og engelske <em>Tonic Sol-fa</em> (Sarah Glover og John Curwen): <strong>Do</strong> er alltid grunntonen i durtonearten – enten et stykke står i C-dur, F-dur eller Ess-dur. Øret ditt lærer hver tones <strong>rolle</strong> i tonearten i stedet for isolerte bokstavnavn.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesammenligning: Ny toneart, samme stavelser</h4>
          <p>
            Begge eksemplene spiller nøyaktig det samme motivet <strong>Do–Mi–So–La–So–Mi–Do</strong> – først med C som Do, deretter med F som Do. Lytt etter følelsen av skalatrinnene heller enn notebokstavene:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv i C-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv i F-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Hva med moll?</strong> I ungarsk Kodály-undervisning starter parallellmoll på <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), slik at stavelsene forblir de samme mellom parallell dur og moll. I Lauscher bruker solfège som standard <strong>Do-basert moll</strong> på norsk, tysk og engelsk (<em>Do–Re–Me–Fa–Sol–Le–Te</em> med ♭3, ♭6, ♭7), mens ungarsk, japansk og koreansk bruker <strong>La-basert moll</strong>. Begge veier trener det samme funksjonelle gehøret.
        </p>

        <h3>2. Curwens håndtegn</h3>
        <p>
          Utviklet av John Curwen på 1800-tallet og gjort verdenskjent gjennom Kodály-undervisningen: Hver stavelse får sin egen håndform i en passende høyde foran kroppen. Du kan bokstavelig talt se og kjenne melodisk spenning: Ved <strong>Fa</strong> peker tommelen nedover mot Mi, mens pekefingeren ved <strong>Ti</strong> peker oppover mot høye Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Lukket knyttneve i midjehøyde – rolig anker</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Flat hånd skrått oppover – lett løft</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vannrett flat hånd – varm og avklart</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Tommelen peker nedover – tydelig drag mot Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Håndflaten vendt innover – åpen og lys</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mykt hvelvet hånd – mild og svevende</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Pekefingeren peker oppover – leder mot høye Do</span>
          </div>
        </div>

        <h3>3. Rytmestavelser (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Tilpasset fra det franske systemet til Aimé Paris og Émile Chevé lar rytmestavelser deg si rytmer høyt før du regner brøker. Hver noteverdi har sin egen talefølelse – i ungarsk undervisning sies fjerdedelsnoten <em>tá</em>, en halvnote holdes ut (<em>ta-a</em>), og en pause kjennes med et stille <em>sj</em> eller åpne hender.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Fjerdedelsnote (1 slag)</strong>
              <span>Ett rolig, jevnt skritt akkurat på pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (fjerdedel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — To åttendedelsnoter (2 per slag)</strong>
              <span>To kvikke, jevne stavelser innenfor ett enkelt pulsslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (åttendedeler)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Fire sekstendedelsnoter (4 per slag)</strong>
              <span>Fire raske, jevne stavelser over ett grunnslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sekstendedeler)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Samlet mønster: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Si stavelsene høyt to ganger over den faste pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Spill mønster</button>
          </div>
        </div>

        <h3>4. Oppleve først, notasjon etterpå</h3>
        <p>
          Kjernen i Kodály-pedagogikken følger en tydelig tretrinnsrekke:
        </p>
        <ul class="article-steps-list">
          <li><strong>Forberede:</strong> Du synger, klapper og hører et nytt musikalsk mønster i enkle sanger lenge før du setter navn på det.</li>
          <li><strong>Bevisstgjøre:</strong> Når øret ditt allerede kjenner klangen, får den sitt navn, sitt håndtegn og sitt skrevne symbol.</li>
          <li><strong>Øve og overføre:</strong> Du gjenkjenner, leser og synger mønsteret i nye melodier – ofte først med <strong>stavnotasjon</strong> (notehalser for rytmen med bare forbokstavene <code>d r m s l</code> under) som bro til det fulle femlinjers notesystemet.</li>
        </ul>

        <h3>Folkesanger og målet: indre hørsel</h3>
        <p>
          Sammen med <strong>Béla Bartók</strong> samlet Kodály inn tusenvis av folkesanger. Han mente at enkle melodier formet gjennom generasjoner danner et musikalsk «morsmål» – det mest naturlige grunnlaget for korsang, kunstmusikk og flerstemmighet. Hans tostemmige sangøvelser uten akkompagnement trener dessuten ren, oppmerksom intonasjon uten å lene seg på et piano.
        </p>
        <p>
          Hvert steg tjener ett mål: <strong>indre hørsel</strong>. Du ser på en skrevet frase og hører den inni deg – og når du hører musikk, tar skalatrinnene og rytmene straks form i tankene.
        </p>

        <h3>Slik bruker du Kodály-ideen i Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Syng trinn:</strong> Nynn den søkte tonen stille på stavelsen sin før du trykker på svaret.</li>
          <li><strong>Rytmehjul med Kodály-stavelser:</strong> Åpne <strong>Rytme &amp; takter</strong>, bytt <strong>Rytmehjulet</strong> til <strong>Kodály</strong>, og si <em>Ta</em>, <em>Ti-ti</em> og alle ni figurene i takt med den faste pulsen.</li>
          <li><strong>Syng korte fraser som helhet:</strong> I melodi- og rytmeøvelser lytter du til hele den lille vendingen samlet – syng eller klapp den inni deg før du legger inn notene.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Til oppslagsverket Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Til Rytmehjulet (Kodály-stavelser) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_NO = {"2,1":"<strong>Oktav (2 : 1):</strong> To lange grønne grunntonebølger rommer nøyaktig <strong>4 halv-lengde oransje bølger</strong>. I spor 3 gjentar den sammensatte formen seg identisk ved hvert stiplede merke – derfor smelter oktaver nesten sammen til én tone.","3,2":"<strong>Ren kvint (3 : 2):</strong> Mens grunntonen fullfører 2 lange grønne bølger, tegner den øvre tonen nøyaktig <strong>3 oransje bølger</strong>. De låser seg rent sammen igjen annenhver syklus – stødig, åpent og fullt av kraft.","4,3":"<strong>Ren kvart (4 : 3):</strong> 3 grønne sykluser faller pent sammen med 4 oransje sykluser, før hele mønsteret starter i takt igjen.","5,4":"<strong>Stor ters (5 : 4):</strong> 4 grønne sykluser møter 5 oransje sykluser. Spor 3 tegner en myk, rullende bølge – den varme klangen bak durakkorder.","6,5":"<strong>Liten ters (6 : 5):</strong> 5 grønne sykluser mot 6 oransje sykluser – litt tettere overlapping enn stor ters, som gir mollharmoni sin inderlige farge.","5,3":"<strong>Stor sekst (5 : 3):</strong> Forholdet 1,67 : 1 – omvendingen av liten ters. Vid, syngende og pent forankret.","45,32":"<strong>Tritonus (45 : 32):</strong> De oransje bølgetoppene nekter å falle sammen med det grønne rutenettet – se hvordan spor 3 blir taggete og urolig av spenning!","16,15":"<strong>Liten sekund (16 : 15):</strong> Begge bølgene beveger seg i nesten samme hastighet og driver sakte inn og ut av takt – noe som skaper de pulserende tykk-og-tynn-svellingene i spor 3 (svevning)."};
const PHYSICS_OVERTONES_NO = [{"num":1,"note":"C2","ratio":"1× · Grunntone","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Oktav","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Ren kvint","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2. oktav","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Stor ters","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Ren kvint","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7× · Naturseptim","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3. oktav","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Stor sekund","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Stor ters","freq":654.1,"special":false},{"num":11,"note":"~F5/Fiss*","ratio":"11× · Alpehorn-fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Ren kvint","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_NO = {"cadence":{"tagClass":"tag-sage","tag":"Slik fungerer det • Kadenser","title":"Slik fungerer kadenstreningen","lead":"I stedet for å gjette isolerte akkorder hører du en hel firetakters progresjon i sammenheng – i både <strong>dur</strong> og <strong>moll</strong> – og kjenner igjen den manglende harmoniske funksjonen ved spørsmålstegnet. Du øver også kadenstyper, modulasjoner, jazzprogresjoner og diktat.","sections":"\n      <h3>Finne den manglende akkorden (dur og moll)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • Siste akkord mangler</h5>\n          <p>Takt 1–3 er synlige og etablerer durtonearten. Du hører alle fire taktene og bestemmer den manglende akkorden for <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • Tilfeldig takt (1–4)</h5>\n          <p>Spørsmålstegnet flytter seg tilfeldig til takt 1, 2, 3 eller 4. Selv når takt 1 er skjult, blir det alltid stående en synlig tonika (<strong>I</strong>) som støtte.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Moll • Siste akkord mangler</h5>\n          <p>De samme lytteoppgavene i ekte molltonearter (f.eks. <code>i–iv–V</code>): Hør tre takter med kontekst og velg den manglende mollfunksjonen i <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Moll • Tilfeldig takt (1–4)</h5>\n          <p>Spørsmålstegnet står et sted i takt 1–4; for trygg orientering blir det alltid minst én synlig molltonika (<strong>i</strong>) stående i notesystemet.</p>\n        </div>\n      </div>\n\n      <h3>Vanskelighetsgrader (dur og moll)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – Grunnleggende (I–V / i–V):</strong> De fire grunnpilarene: i dur <code>I, IV, V, vi</code>, i moll <code>i, iv, V, VI</code>.</li>\n        <li><strong>Nivå 2 – Diatonisk (ii–vi / ii°–VII):</strong> Flere av toneartens akkorder (i dur inkludert <code>ii</code> og <code>iii</code>; i moll inkludert <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Nivå 3 – Utvidet (V/V / N6):</strong> I tillegg til <code>V7</code> og bidominanten <code>V/V</code> dukker neapolitaneren <code>N6</code> opp i moll.</li>\n        <li><strong>Nivå 4 – Jazz og tritonus (♭II7 / iiø7):</strong> Fullt omfang helt opp til tritonussubstitusjon <code>♭II7</code> samt moll-<code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Nivå 5 – Omvendinger (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestem akkord <em>og</em> stilling: sekstakkorder (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsekstakkorder (<code>ii⁶₅</code>, <code>V⁶₅</code>) og kvartsekstforholdningen <code>I⁶₄</code> før dominanten – i firstemmig sats med ført basstemme (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Gjenkjenne kadenstyper</h3>\n      <p>Her er takt 3 og 4 skjult. Du bestemmer <strong>hvordan frasen slutter</strong>. <strong>Helkadens</strong> (<code>V → I</code>, fremme i mål), <strong>halvkadens</strong> (<code>… → V</code>, åpen), <strong>skuffende kadens</strong> (<code>V → vi</code> eller <code>V → VI</code>, overraskende) og <strong>plagalkadens</strong> (<code>IV → I</code> eller <code>iv → i</code>, som et «amen»). Nivå 1 starter med hel- og halvkadens, mens nivå 4 blander alle fire med omvendinger og kvartsekstforholdning. I moll klinger alltid durdominanten med ledetone.</p>\n\n      <h3>Gjenkjenne modulasjon</h3>\n      <p>Fire akkorder befester utgangstonearten. Fire til fører til en ny toneart. Fra C-dur fører dominanten til G-dur, subdominanten til F-dur og parallellen til a-moll. Fra a-moll er målene e-moll, d-moll og C-dur. De to siste akkordene bekrefter den nye tonikaen.</p>\n\n      <h3>Flere øvelser</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kadens og akkorder:</strong> Etter tonika hører du slutningen. Bestem først kadenstypen, deretter akkordene.</li>\n        <li><strong>Hvilken akkord passer?</strong> Lytt til en kort melodi og velg en akkord til hver takt. «Spill av» tar med akkordene dine. Ofte passer flere, og når du har sjekket, kan du høre et annet akkompagnement.</li>\n        <li><strong>Jazzprogresjoner:</strong> Hør tonika og deretter akkordrekken. Fyll inn de manglende akkordene, fra <code>ii–V–I</code> til tritonussubstitusjon.</li>\n        <li><strong>Akkordrekke-diktat:</strong> Noter firstemmige akkordrekker. I starten holder det med symbolene, senere kommer stilling, bass og overstemme i tillegg.</li>\n      </ul>\n\n      <h3>Trinn eller funksjoner?</h3>\n      <p>Over nivålisten (eller i innstillingene under «Akkordbetegnelse») veksler du mellom romertallstrinn (<code>I – IV – V</code>) og funksjonssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i moll <code>t – s – D</code>). Et senket tall angir basstonen (<code>T₃</code> = ters i bassen). Fremgangen din forblir uendret.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Styring, Bare lytt og prøve</h4>\n        <p>Øverst i oppgavefeltet velger du <strong>Toneart</strong> og <strong>Tempo (BPM)</strong>. Nedenfor gir <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> og <strong>Akkord på nytt</strong> deg trygg støtte; til venstre slår <strong>Sløyfe-knappen</strong> på gjentakelse, og til høyre starter <strong>Bare lytt</strong> automatisk gjennomspilling. Etter en feil kan du med <strong>Ditt valg</strong> og <strong>Fasit</strong> høre begge akkordene sammenlignet, og <strong>Hør basstone</strong> spiller bare bassen. I <strong>kategoriprøven</strong> har du ett forsøk per spørsmål.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Veiledning • Intervaller","title":"Slik fungerer intervalltreningen","lead":"Her skjerper du øret for enkelte toneavstander mellom to toner – oppover, nedover, samtidig og over en holdt strykerflate. Melodiske intervaller begynner først alltid på C, og med litt øving skifter utgangstonen. Over strykerflaten skifter den i hver oppgave, alltid innenfor et godt hørbart mellomregister. (For hele akkorder og omvendinger finnes den egne modulen <strong>Akkorder</strong>!)","sections":"\n      <h3>Høre intervaller</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodiske intervaller (oppover)</h5>\n          <p>To toner klinger etter hverandre oppover: Takt 1 viser utgangstonen (leie <code>F3–E4</code>), takt 2 spør etter spranget opp til den høyere måltonen.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodiske intervaller (nedover)</h5>\n          <p>To toner klinger etter hverandre nedover: Takt 1 starter på en høyere utgangstone (leie <code>Fiss4–F5</code>), takt 2 spør etter avstanden nedover – en klassisk lytteutfordring! Det måles fra den øverste tonen. Dur og moll handler her om størrelsen på intervallene, ikke om tonearten: En stor ters under C ligger Ass.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmoniske intervaller</h5>\n          <p>Begge tonene klinger samtidig som en toklang. Du lytter etter sammensmelting eller friksjon – etter riktig svar vises begge tonene øverst (f.eks. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervaller over grunntoneflate (strykere ➔ piano)</h5>\n          <p>En varm <strong>strykerflate</strong> legger ut grunntonen som et klangteppe. Etter en kort forsinkelse spiller <strong>pianoet</strong> den søkte tonen over – med de to glidebryterne <strong>Grunntoneflate</strong> (standard 50 %) og <strong>Intervall</strong> justerer du volumforholdet når som helst.</p>\n        </div>\n      </div>\n\n      <h3>Flere øvelser</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonasjon:</strong> Over en holdt tone klinger en annen. Er den for lav, ren eller for høy?</li>\n        <li><strong>Lese intervaller:</strong> To noter står i notesystemet. Velg det riktige intervallet.</li>\n        <li><strong>Syng intervaller:</strong> Utgangstonen klinger, og du synger det viste intervallet. Lauscher lytter via mikrofonen.</li>\n        <li><strong>Spille intervaller:</strong> Spill det viste intervallet på keyboardet ditt eller på skjermklaviaturet.</li>\n      </ul>\n\n      <h3>Nivåoppbygging: dur, moll, omfang, kromatisk og eget valg</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nybegynner (Nivå 1 i dur / moll 1):</strong> Fire tydelige treklangsankere (oppover, nedover, samtidig eller over flate): prim (<code>P1</code>), stor ters (<code>M3</code> i dur) eller liten ters (<code>m3</code> i moll), ren kvint (<code>P5</code>) og oktav (<code>P8</code>).</li>\n        <li><strong>Nedre halvdel 1–4 (Nivå 2 i dur / moll 2):</strong> Det nedre tetrakordet med 4 intervaller: prim (<code>P1</code>), stor sekund (<code>M2</code>), stor eller liten ters (<code>M3</code> / <code>m3</code>) og ren kvart (<code>P4</code>).</li>\n        <li><strong>Øvre halvdel 5–8 (Nivå 3 i dur / moll 3):</strong> Det øvre tetrakordet med 4 intervaller: ren kvint (<code>P5</code>), stor eller liten sekst (<code>M6</code> / <code>m6</code>), stor eller liten septim (<code>M7</code> / <code>m7</code>) og oktav (<code>P8</code>).</li>\n        <li><strong>Alle intervaller 1–8 (Nivå 4 i dur / moll 4):</strong> Alle de 8 diatoniske intervallene fra utgangstonen til oktaven i dur eller naturlig moll.</li>\n        <li><strong>Etter omfang:</strong> Fast utvalg uten prim, som i mange prøver: først opp til kvinten, så opp til oktaven, til slutt med tritonus.</li>\n        <li><strong>Nivå 5 – Kromatisk:</strong> Alle 15 intervallene fra prim opp til stor none (<code>M9</code>) inkludert samtlige små/store intervaller og tritonus (<code>TT</code>).</li>\n        <li><strong>Fri toneart og modi (Egen intervalltrening):</strong> Velg en fast <strong>grunntone</strong> (<code>C</code> til <code>H</code>) eller <strong>Tilfeldig</strong>, en <strong>skala eller kirketoneart</strong> (<em>dur/jonisk</em>, <em>naturlig/harmonisk/melodisk moll</em>, <em>dorisk</em>, <em>frygisk</em>, <em>lydisk</em>, <em>miksolydisk</em>, <em>lokrisk</em>, <em>kromatisk</em>), <strong>omfang</strong> (<em>Nybegynner</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) eller sett sammen 2 til 8 intervaller selv – fra prim opp til stor desim (<code>M10</code>). Grunntone, skala og omfang kan også byttes direkte i øvelsen via merket øverst til høyre.</li>\n      </ul>\n\n      <h3>Slik fungerer intervallforkortelsene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bokstav = kvalitet (ren, stor, liten), tall = tonetrinn (<code>1</code>–<code>9</code>):</strong> Tallet teller stamtonene fra start- til måltone (f.eks. <code>1</code> = prim, <code>2</code> = sekund, <code>3</code> = ters, … til <code>9</code> = none). Bokstaven angir den nøyaktige størrelsen i halvtoner.</li>\n        <li><strong><code>P</code> = Ren (eng. Perfect):</strong> Gjelder prim (<code>P1</code>), kvart (<code>P4</code>), kvint (<code>P5</code>) og oktav (<code>P8</code>). Disse avstandene finnes ikke som «stor» eller «liten» – de smelter akustisk sammen med åpen og stabil klarhet.</li>\n        <li><strong><code>M</code> og <code>m</code> (Internasjonal) eller <code>G</code> og <code>k</code> (Tysk):</strong> Brukes ved sekund (<code>2</code>), ters (<code>3</code>), sekst (<code>6</code>), septim (<code>7</code>) og none (<code>9</code>):<br>\n          – <strong>Stor bokstav <code>M</code></strong> (<em>Major</em>, tysk <strong><code>G</code></strong> = <em>Groß</em>) markerer den større, lysere varianten (f.eks. <code>M3</code> / <code>G3</code> = stor ters, 4 halvtoner).<br>\n          – <strong>Liten bokstav <code>m</code></strong> (<em>minor</em>, tysk <strong><code>k</code></strong> = <em>klein</em>) ligger nøyaktig <strong>1 halvtone trangere</strong> og klinger mykere eller mer spent (f.eks. <code>m3</code> / <code>k3</code> = liten ters, 3 halvtoner). Vær spesielt oppmerksom på liten <code>m</code> mot stor <code>M</code> i internasjonal skrivemåte!</li>\n        <li><strong><code>TT</code> = Tritonus:</strong> Det karakteristiske 6-halvtonespranget nøyaktig mellom kvart (<code>P4</code>) og kvint (<code>P5</code>).</li>\n      </ul>\n      <p><em>Bytte skrivemåte:</em> I <strong>App-innstillinger → Musikalsk skrivemåte → Intervallnavn</strong> kan du når som helst velge mellom <strong>Internasjonal (P / M / m)</strong> og <strong>Tysk (P / G / k)</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Synge med, sammenligne og prøve</h4>\n        <p>Knappen <strong>Syng med</strong> øverst (med valgfri nynnepause) hjelper stemmen din å kjenne avstanden. Nedenfor spiller <strong>Utgangstone</strong> alltid starttonen på nytt; etter en feil spiller <strong>Ditt valg</strong> og <strong>Fasit</strong> begge intervallene fra nøyaktig den samme utgangstonen og i samme retning. Med <strong>Sløyfe</strong> gjentar du oppgaven i det uendelige (<strong>Auto-neste</strong> i innstillingene går rett til neste ved treff), med <strong>Bare lytt</strong> går gjennomgangen passivt med fasit – og <strong>kategoriprøven</strong> finnes for dur, moll, begge blandet, kromatisk, etter omfang og for din egen toneart.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Veiledning • Akkorder","title":"Slik fungerer akkordtreningen","lead":"Tren akkordfarger både brutt som arpeggio (oppover og nedover) og som full samklang – og lær målrettet å høre hvilken akkordtone som ligger nederst i bassen.","sections":"\n      <h3>Øvelsene</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkord-arpeggio (oppover ↗)</h5>\n          <p>Akkordtonene klinger etter hverandre nedenfra og opp. Slik hører du terser, kvinter og septimer krystallklart – etter riktig svar samler appen akkorden til en kort full samklang.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akkord-arpeggio (nedover ↘)</h5>\n          <p>Akkorden ruller nedover fra topp til bunn. Ideelt for å kjenne igjen akkordstrukturer også mot vanlig leseretning – etter løsningen klinger hele akkorden samtidig.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkorder (samtidig)</h5>\n          <p>Tre til fem toner klinger samtidig som én farge. Du lytter etter helhetskarakteren – etter riktig svar folder et arpeggio ut alle enkelttonene tydelig (f.eks. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordomvendinger</h5>\n          <p>Kjenn igjen hvilken akkordtone som ligger nederst i bassen: <code>Bass: 1</code> (grunnstilling), <code>Bass: 3</code> (1. omvending), <code>Bass: 5</code> (2. omvending) eller <code>Bass: 7</code> (3. omvending). Basstonen holder seg alltid i et mellomregister slik at du avgjør ut fra klangfarge i stedet for absolutt tonehøyde.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkordtype + stilling</h5>\n          <p>Bestem begge deler samtidig: Trykk på akkordtypen og stillingen i valgfri rekkefølge – svaret vurderes så snart begge er valgt. Umulige kombinasjoner som treklang + 3. omvending er sperret; etter en feil forblir den riktige delen valgt.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazz-voicinger</h5>\n          <p>Hør ters, septim og tilleggstoner i vekslende leier og bestem akkordtypen.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Spille akkorder</h5>\n          <p>Spill den viste akkorden på keyboardet ditt eller på skjermklaviaturet, senere også med omvendinger og septimakkorder.</p>\n        </div>\n      </div>\n\n      <h3>Vanskelighetsgrader: Akkordtyper</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Inngang – dur eller moll:</strong> Bare disse to klangfargene, lys eller myk. Ideelt før forminsket og forstørret kommer til.</li>\n        <li><strong>Nivå 1 – Enkle treklanger:</strong> De fire grunnfargene dur (<code>maj</code>), moll (<code>m</code>), forminsket (<code>dim</code>) og forstørret (<code>aug</code>).</li>\n        <li><strong>Nivå 2 – Septim og sus:</strong> I tillegg kvartforholdning (<code>sus4</code>), dominantseptimakkord (<code>7</code>), stor septimakkord (<code>maj7</code>) og mollseptimakkord (<code>m7</code>).</li>\n        <li><strong>Nivå 3 – Utvidede firklanger:</strong> Med <code>sus2</code>, halvforminsket (<code>m7♭5</code>), helforminsket (<code>°7</code>) og moll-major-7 (<code>m(maj7)</code>).</li>\n        <li><strong>Nivå 4 – Jazz og tilleggstoner:</strong> Alle 15 akkordtypene helt opp til fargerike jazzspenninger som <code>maj9</code>, <code>7♭9</code> og <code>7♯9</code>.</li>\n        <li><strong>Nivå 5 – Eksamensnær firstemmig:</strong> Dur, moll, forstørret, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> samt dur og moll med stor sekst (<code>6</code>, <code>m6</code>, sixte ajoutée) – i grunnstilling, firstemmig i tett leie mellom g og c³.</li>\n      </ul>\n\n      <h3>Vanskelighetsgrader: Akkordomvendinger</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – Durtreklang (3):</strong> Grunnstilling (<code>Bass: 1</code>), sekstakkord / 1. omvending (<code>Bass: 3</code>) og kvartsekstakkord / 2. omvending (<code>Bass: 5</code>).</li>\n        <li><strong>Nivå 2 – Dur og moll (3):</strong> Alle tre stillingene med både lyse dur- og myke molltreklanger.</li>\n        <li><strong>Nivå 3 – Septimakkorder (4):</strong> Firstemmige septimakkorder (<code>7</code>, <code>maj7</code>, <code>m7</code>) inkludert 3. omvending med septimen i bassen (<code>Bass: 7</code>).</li>\n        <li><strong>Nivå 4 – Dur, moll og forminsket (3):</strong> Nå også den forminskede treklangen. Forstørret er utelatt med hensikt: omvendingene dens klinger som andre forstørrede treklanger i grunnstilling.</li>\n        <li><strong>Nivå 5 – Firstemmig, tett leie:</strong> Bass pluss tre overstemmer innenfor én oktav; basstonen dobles.</li>\n        <li><strong>Nivå 6 – Firstemmig, spredt leie:</strong> Overstemmene er spredt over mer enn én oktav – som i korsats.</li>\n      </ul>\n\n      <h3>Vanskelighetsgrader: Akkordtype + stilling</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – Treklanger:</strong> Dur, moll og forminsket i grunnstilling, 1. eller 2. omvending.</li>\n        <li><strong>Nivå 2 – Treklanger firstemmig:</strong> De samme akkordene i tett og spredt leie.</li>\n        <li><strong>Nivå 3 – Septimakkorder:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> og <code>ø7</code> inkludert 3. omvending.</li>\n        <li><strong>Nivå 4 – Tre- og firklanger:</strong> Alle sju akkordtypene blandet, i tett og spredt leie.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tips til øvingsrunden din</h4>\n        <p>Knappen <strong>Grunntone</strong> spiller når som helst grunntonen til den aktuelle oppgaven; etter et feilforsøk hører du med <strong>Ditt valg</strong> og <strong>Fasit</strong> begge akkordene på samme grunntone, og ved omvendinger isolerer <strong>Hør basstone</strong> i tillegg den dypeste stemmen. Bruk også <strong>Sløyfe</strong>, <strong>Bare lytt</strong> og <strong>kategoriprøven</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Veiledning • Melodier","title":"Slik fungerer meloditreningen","lead":"Her kobler du solfège-øret ditt med ekte taktfølelse rett i notesystemet: Etter en kort kadens og én takt opptelling hører du en frase og løser den tone for tone. I tillegg kommer øvelser i å sammenligne fraser, lytte ut enkeltstemmer og synge.","sections":"\n      <h3>Løse melodier etter øret</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadens, opptelling og ekte notesystem:</strong> En referansekadens (i dur <code>I – vi – IV – V</code>, i moll <code>i – VI – iv – V</code>) stiller øret inn på tonearten. Etter 1 takt opptelling klinger en kort frase, synlig som notebilde i det 5-linjers notesystemet.</li>\n        <li><strong>2. Valgbare melodistiler:</strong> På valgskjermen velger du mellom <strong>Rytmisk melodi</strong> (noteverdiene står allerede i systemet, fokus på tonehøyde), <strong>Kombidiktat</strong> (løs både tonehøyde på klaviaturet <em>og</em> noteverdi <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> nedenfor i valgfri rekkefølge) og <strong>Jevn (basis)</strong> (rolige halvnoter til å begynne med).</li>\n        <li><strong>3. Løs steg for steg i notebildet:</strong> Så snart en tone er løst, dukker <strong>solfège-stavelsen</strong> (eller trinntallet <code>1–7</code>) opp rett under noten, og fokuset flytter seg videre til neste spørsmålstegn.</li>\n        <li><strong>4. Gjenta og trykk på enkelttoner:</strong> Med <strong>▶ Spill av</strong> hører du hele frasen på nytt uten å miste fremgang. <strong>Tone på nytt</strong> (eller å trykke på en allerede løst/aktiv note i systemet) spiller bare denne tonen med en kort forhåndspuls.</li>\n      </ul>\n\n      <h3>Nivåer, tonearter og styring</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – Do–Fa:</strong> Korte fraser fra det nedre tetrakordet (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Nivå 2 – Sol–Do:</strong> Korte fraser fra det øvre området opp til oktaven (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Nivå 3 – Hel toneart:</strong> Alle sju solfège-trinnene (<code>Do</code> til <code>Do</code>).</li>\n        <li><strong>Nivå 4 – Harmonisk moll:</strong> Mollskalaen med forhøyet 7. trinn som ledetone (<code>Ti</code>).</li>\n        <li><strong>Nivå 5 og 6 – Lange fraser:</strong> Flere toner og treklangssprang, først i dur, så i harmonisk moll.</li>\n        <li><strong>Toneart og omfang:</strong> Over nivålisten velger du <strong>C-dur / c-moll</strong> eller <strong>Tilfeldige tonearter</strong>, og <strong>1 oktav</strong> eller <strong>Flere oktaver</strong>. Fremgangen telles separat for hver kombinasjon. «Også øvd» nevner ved hvert nivå de andre kombinasjonene du allerede kan.</li>\n        <li><strong>Hjelpere:</strong> Øverst styrer du <strong>Toneart</strong>, <strong>Puls: På/Av</strong> og <strong>Tempo (BPM)</strong>; nederst ligger <strong>Tonika (Do)</strong>, <strong>Auto-neste</strong> (til venstre), <strong>Bare lytt</strong> og <strong>kategoriprøven</strong>.</li>\n      </ul>\n\n      <h3>Sammenligne og beskrive melodier</h3>\n      <p><strong>Feillytting:</strong> Sammenlign A med B. På nivå 3 danner to og to slag én takt. På nivå 5 hører du bare én versjon. Tell notene fra venstre og finn den feile tonen.</p>\n      <p><strong>Musikalske kjennetegn:</strong> Blir frasen sterkere eller svakere? Legg merke til mellomrom ved artikulasjon og avstanden mellom toneanslagene ved tempo. Tersen over slutt-tonen hjelper deg å skille dur og moll.</p>\n\n      <h3>Flerstemmig, jazz og sang</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Høre ut stemmer:</strong> Flere stemmer klinger sammen. Velg notebildet for den oppgitte stemmen.</li>\n        <li><strong>To lyttespørsmål:</strong> Hør en frase og svar på begge spørsmålene før du sjekker.</li>\n        <li><strong>Jazzfraser:</strong> Korte jazzmotiver, fra gjenkjenning og utfylling til swingdiktat.</li>\n        <li><strong>Synge etter én stemme:</strong> Hør flere stemmer og syng den etterspurte alene etterpå. Bare tonefølgen teller.</li>\n        <li><strong>Syng melodier:</strong> Lauscher spiller en kort melodi, og du synger den etter. Via mikrofonen får du tilbakemelding på hver tone.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Veiledning • Solfège","title":"Slik fungerer solfège-treningen","lead":"Solfège trener det relative gehøret i dur og moll: Du lærer å gjenkjenne hvert skalatrinn (Do–Ti eller Do–Re–Me–Fa–Sol–Le–Te eller trinntall) på sin typiske spenning og oppløsningstrang innenfor en toneart.","sections":"\n      <h3>Forløpet i hver enkelt oppgave</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kontekstkadens:</strong> Til å begynne med klinger en referansekadens i valgt tempo – i dur <code>I – vi – IV – V</code>, i moll <code>i – VI – iv – V</code> – slik at øret ditt stiller seg trygt inn på tonearten.</li>\n        <li><strong>2. Søkt enkelttone:</strong> Etter en tydelig pause hører du nøyaktig ett trinn fra det aktive toneområdet.</li>\n        <li><strong>3. Svar på klaviaturet:</strong> Bare de aktive tonene i den aktuelle øvelsen har merking (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller valgfritt <em>trinntall</em>), rammet inn av én kanttangent på hver side; inaktive tangenter er nedtonet.</li>\n        <li><strong>4. Tilbakemelding og oppløsning:</strong> En feil tangent markeres stille som feil, slik at toneforestillingen din holder seg stabil. Ved riktig tangent lyser den opp og spiller automatisk oppløsningen tilbake til tonika (<code>Do–Fa</code> nedover, <code>Sol–Ti/Te</code> oppover).</li>\n      </ul>\n\n      <h3>Syng trinn</h3>\n      <p>Her synger du selv: Etter kadensen vises et skalatrinn, og du treffer det med stemmen. Lauscher lytter via mikrofonen.</p>\n\n      <h3>Dur, moll og egen toneart (nivåoppbygging)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 og 2 – Skalahalvdeler (4 toner hver):</strong> Myk start med bare 4 aktive tangenter: først den nedre halvdelen <code>Do–Fa</code>, så den øvre halvdelen <code>Sol–Do</code> i fast grunntoneart (<code>C-dur</code> eller <code>c-moll</code>).</li>\n        <li><strong>Nivå 3 og 4 – Hel skala (1 oktav):</strong> Alle 7 trinnene i <code>C-dur</code> / <code>c-moll</code> (nivå 3) eller i en tilfeldig valgt annen toneart for hele økten (nivå 4).</li>\n        <li><strong>Nivå 5 og 6 – Flere oktaver:</strong> Måltonen hopper også til dypere eller høyere oktaver – fast i <code>C-dur</code> / <code>c-moll</code> (nivå 5) eller i en fast tilfeldig toneart (nivå 6).</li>\n        <li><strong>Nivå 7 og 8 – Toneartsskifte:</strong> Etter hvert riktig svar skifter tonearten på nytt – først innenfor én oktav (nivå 7), så over flere oktaver (nivå 8).</li>\n        <li><strong>Komplett i dur og moll:</strong> Alle nivåer står speilvendt klare for både dur og naturlig moll.</li>\n        <li><strong>Egen toneart (dur og moll):</strong> Velg tonekjønn (dur/moll), valgfri toneart (alle 12 eller tilfeldig), toneområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Hel toneart</code>) og oktavleie fritt – før start eller når som helst direkte via det klikkbare merket øverst til høyre i øvelsen.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hjelpemidler, synge med, skrivemåte og prøve</h4>\n        <p>Øverst inviterer <strong>Syng med</strong> (valgfritt med nynnepause) til å synge etter tilbake til Do; rett ved siden av justerer du <strong>Tempo (BPM)</strong>. Over klaviaturet ligger <strong>toneartsknappen</strong> (spiller dur- eller moll-tonikaakkorden), <strong>Tonika (Do)</strong> og <strong>Tone på nytt</strong> klare. Nedenfor gjentar <strong>Sløyfe-knappen</strong> måltonen hvert 3. sekund, og <strong>Bare lytt</strong> løser automatisk med oppløsning. Mellom <strong>stavelser</strong> og <strong>trinntall</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) samt <strong>Auto-neste</strong> veksler du i <strong>App-innstillinger</strong> – og <strong>kategoriprøven</strong> tester dur, moll, halvdeler, dur og moll vekselvis samt din egen toneart.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Veiledning • Rytme","title":"Slik fungerer rytmetreningen","lead":"Tren puls og taktfølelse, rytmediktat, klapping etter gehør og fra noter samt groove-timing – oversiktlig notert på et énlinjet notesystem og styrbart med tempo (BPM).","sections":"\n      <h3>Øvelsene i oversikt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Gjenkjenne taktart og metrum:</strong> Hør to takter perkusjon (med betont <code>1</code>) og skill mellom <code>4/4</code> og <code>3/4</code> (nivå 1), <code>2/4</code> og <code>6/8</code> (nivå 2) samt odde taktarter <code>5/4</code> og <code>7/8</code> (nivå 3). Nedenfor gir <strong>Fjerdedelspuls</strong> alltid grunnmetrumet.</li>\n        <li><strong>Rytmediktat:</strong> Etter 1 takt opptelling klinger en rytme på clave. Opp til nivå 4 løser du et mønster slag for slag, fra fjerdedeler, åttendedeler og pauser via offbeats og trioler til sekstendedeler og synkoper. Fra nivå 5 hører du flere takter og velger riktig notebilde for hver av dem. Her hjelper <strong>Metronom (1–4)</strong>, <strong>Slag på nytt</strong> eller <strong>Takt på nytt</strong> og <strong>Auto-neste</strong> deg.</li>\n        <li><strong>Puls og ekko:</strong> Klapp med i pulsen til alle feltene er fulle. Senere bestemmer du også taktarten eller klapper to takter etter.</li>\n        <li><strong>Klapp etter gehør:</strong> Du hører opptelling og mønster og klapper rytmen etter på <strong>Tap-Pad</strong> (eller <code>mellomromstasten</code>). <strong>Klikk: På/Av</strong> og <strong>Spill av</strong> hjelper deg; på nivå 4 (<em>Blindflyging</em>) stilner klikket under din runde.</li>\n        <li><strong>Klapp fra noter:</strong> Her faller avspillingen bort. Du leser rytmen direkte fra notesystemet og klapper den til metronomen etter 1 takt opptelling (nivå 4: <em>Uten metronom</em>).</li>\n        <li><strong>Tidslinje:</strong> Etter klappingen ser du for hvert slag om det var <code>nøyaktig</code>, <code>nær</code>, <code>bommet</code> eller <code>for mye</code>.</li>\n        <li><strong>Groove, aksenter og mikrotiming:</strong> Nivå 1 skiller mellom <em>groovestiler</em> (marsj, backbeat, synkope, swing, 3 mot 2), nivå 2 finner kubjelle-<em>offbeat-aksenten</em> (<code>1</code>–<code>4+</code>), nivå 3 trener <em>mikrotiming (±55 ms)</em> og nivå 4 <em>proff-timing (±28 ms)</em> (for tidlig, nøyaktig «in the pocket» eller laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tips til øving og kategoriprøve</h4>\n        <p>Start med <strong>Tap-Pad</strong> med <strong>Klikk</strong> slått på rundt 80–95 BPM og slå på <strong>Auto-neste</strong> nederst til venstre ved behov. Når den indre pulsen din sitter, test deg i <strong>Blindflyging</strong>, i <strong>Klapp fra noter uten metronom</strong>, i <strong>Bare lytt-modus</strong> eller i <strong>kategoriprøven</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Veiledning • Produksjon og miksing","title":"Slik fungerer produksjons- og miksetreningen","lead":"Tren studioøret fra grunnen av og helt inn i bandmiksen: rene sinustoner og rosa støy-EQ samt stereobilde, EQ-boost/cut, lydstyrkebalanse, klangdybde og kompresjon på ekte flerspors-groover.","sections":"\n      <h3>Øvelsene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Gjenkjenne frekvenser (sinustone):</strong> Hør en nivåtilpasset sinustone mellom subbass (<code>63 Hz</code>) og luftig diskant (<code>12 kHz</code>) over <strong>5 bånd</strong>, <strong>8 oktavbånd</strong> eller <strong>12 bånd</strong> og plasser den riktig. Med <strong>«Ref: 1 kHz»</strong> kalibrerer du øret på nytt når som helst.</li>\n        <li><strong>EQ-boost i rosa støy:</strong> I <strong>fri trening</strong> starter den rosa støyen straks kontinuerlig med den aktiverte mål-EQ-en (Nivå 1: Bred EQ <code>+10 dB / Q 1,6</code>, Nivå 2: Oktav-EQ <code>+8,5 dB / Q 2,6</code>, Nivå 3: Kirurgisk <code>+7 dB / Q 4,2</code>). Via det øverste kortet <strong>Nøytral</strong> eller knappen <strong>«Hør nøytral»</strong> bytter du når som helst mykt til ubehandlet støy. I modusen <strong>Bare lytt</strong> spiller appen først kort <em>nøytral støy</em>, deretter lenger <em>EQ-boosten</em> og viser automatisk båndet etter en kort tenkepause.</li>\n        <li><strong>Stereobilde &amp; panorama:</strong> Hør korte flerspors bandarrangementer (f.eks. <em>Soul-Funk, Akustisk Pop, Jazz-Bossa, Chamber-Pop</em>) og finn hvor målinstrumentet står fra venstre til høyre: <strong>Nivå 1</strong> spør om <strong>5 soner</strong> (<code>L 100 %</code> til <code>R 100 %</code>), <strong>Nivå 2</strong> finjusterer til <strong>7 nyanser</strong>, <strong>Nivå 3</strong> bruker en <strong>trinnløs glidebryter</strong> (<code>±15 %</code> toleranse) og <strong>Nivå 4</strong> lar deg plassere <strong>3 instrumenter samtidig</strong> på scenen. <strong>Kontinuerlig sløyfe (loop)</strong> er aktiv automatisk; med <strong>«L / R-test»</strong> sjekker du hodetelefonsidene, og etter løsningen viser <strong>halvsirkelscenen</strong> samt <strong>«Full miks» / «Solo»</strong> hele miksen.</li>\n        <li><strong>EQ i bandmiks (Boost &amp; Cut):</strong> Hør parametriske EQ-inngrep rett på hele bandmiksen eller på et enkeltspor – fra <strong>5 hovedbånd (+Boost)</strong> via <strong>Boost &amp; Cut</strong> og <strong>7 bånd</strong> til <strong>Enkeltspor i miks</strong> (med direkte A/B-bryter mot <strong>Nøytral</strong> og solo-sammenligning etter løsningen).</li>\n        <li><strong>Lydstyrkebalanse:</strong> Vurder nivåavvik for et instrument i <strong>5 eller 7 dB-soner</strong>, eller dra på <strong>nivå 3 og 4</strong> ett eller to instrumenter med <strong>live-fadere</strong> nøyaktig inn i den balanserte referansemiksen (<code>±1,5 dB</code> toleranse).</li>\n        <li><strong>Klangdybde &amp; rom:</strong> Hør den tredje dimensjonen i miksen – hvor nær eller dypt et instrument står i rommet (<strong>3 eller 4 dybdelag</strong>), skill mellom <strong>romstørrelser</strong> (<em>Tørr · Lite rom · Plate · Stor sal</em>) og plasser på <strong>nivå 4</strong> <strong>3 instrumenter</strong> fra foran til bak i rommet.</li>\n        <li><strong>Kompresjon &amp; dynamikk:</strong> Tren dynamikklytting uten lydstyrketriks (med automatisk nivåutjevning): kjenn igjen den komprimerte miksen i <strong>A/B-sammenligning</strong>, skill mellom <strong>kompresjonsstyrke</strong>, <strong>attack-tid</strong> (<em>Rask / myk</em> vs. <em>Langsom / snert</em>) og <strong>dynamikkarakter</strong> (<em>Punchy · Myk · Pumpende</em>) – etter løsningen med overføringskurve og live gain-reduction-måler.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hodetelefoner, hørselsvern &amp; prøve</h4>\n        <p>Til <strong>Stereobilde &amp; panorama</strong> anbefales lukkede eller åpne <strong>hodetelefoner</strong> (eller nøyaktig oppstilte studiomonitorer); bandmiksøvelsene er i tillegg kalibrert slik at forskjellene høres tydelig også på farten med mobilenheter. En innebygd -14 dBFS beskyttelseslimiter, nivåutjevning rundt 2–4 kHz og myke overganger hindrer trettende topper. Etter feil svar hjelper <strong>Hvorfor? (med løsning)</strong>, direkte <strong>Nøytral</strong>-sammenligning samt i stereobildet et skånsomt <strong>fokusløft</strong> på målinstrumentet. Når du føler deg trygg, kan du teste deg i <strong>Kategoriprøven</strong> – helt opp til studiomiksprøvene på <strong>Nivå 5 (EQ &amp; balanse)</strong> og <strong>Nivå 6 (Rom &amp; dynamikk)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Veiledning • Skalaer og modi","title":"Slik fungerer treningen for skalaer og modi","lead":"I stedet for tørre intervalltabeller hører du hver kirketoneart i sin ekte klangfarge – over samme grunntone eller transponert, valgfritt med innkoblingsbar grunntone-strykerflate.","sections":"\n      <h3>Øvelsene i oversikt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Gjenkjenne modus / skala:</strong> Etter den nøytrale <strong>ankerkvinten</strong> (grunntone + kvint uten ters) klinger den 8-toners skalaen oppover: Nivå 1 prøver de 4 grunnmodiene (<code>Jonisk, Eolisk, Dorisk, Miksolydisk</code>), nivå 2 alle de 7 kirketoneartene i <code>C</code> og nivå 3 alle 7 med vekslende grunntone.</li>\n        <li><strong>Karaktertone og klangfarge:</strong> Etter ankerkvinten fokuserer en kort vending på karaktertonen (<code>♯4</code> lydisk, <code>♭7</code> miksolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledetonen <code>♮7</code> i <strong>harmonisk moll</strong>) – delt inn i nivå 1 (dur-modi), nivå 2 (moll-modi) og nivå 3 (alle 7 + harmonisk moll på frie grunntoner).</li>\n        <li><strong>Modale kadenser og akkordpendler:</strong> Pendelakkorder (f.eks. <code>i – IV</code> dorisk, <code>I – ♭VII</code> miksolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk) først over 4 standard akkordpendler i <code>C</code> (nivå 1) og deretter som alle 6 modale akkordpendler transponert (nivå 2). En akkordpendel er her en kort akkordrekke som gjør fargen til moduset hørbar.</li>\n        <li><strong>Spille skalaer og modi:</strong> Spill den viste skalaen trinn for trinn oppover, på keyboardet ditt eller på skjermklaviaturet. Etter dur og moll kommer kirketoneartene, deretter harmonisk og melodisk moll og pentatonikk.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Grunntoneflate, ankerkvint og sammenligning</h4>\n        <p>Sammenlign modi i starten fra <strong>samme grunntone</strong> (f.eks. <strong>C-jonisk</strong> mot <strong>C-miksolydisk</strong>). Med knappen <strong>«Grunntoneflate: På/Av»</strong> legger du en gjennomgående strykerflate under hver oppgave; et trykk på <strong>«Ankerkvint»</strong> (eller det venstre kortet) henter frem den nøytrale kvintrammen, og etter en feil hører du med <strong>Ditt valg</strong> og <strong>Fasit</strong> begge modiene over den samme grunntonen. Også <strong>Sløyfe</strong>, <strong>Bare lytt</strong> og <strong>kategoriprøven</strong> står klare.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Veiledning • Sang","title":"Slik fungerer sang- og stemmetreningen","lead":"Ideelt til korøvelse, sangundervisning eller før du øver: Velg først ett av 5 stemmeomfang (SATB) og start ett av 7 strukturerte programmer – fra intensive pusteøvelser og trinnløse sirener til skalaer, arpeggioer og korklang.","sections":"\n      <h3>De 7 programmene &amp; 4 fasene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 valgfrie programmer:</strong> Avhengig av tid og mål kan du starte <strong>Arpeggio &amp; registertrening</strong>, <strong>Skalaer (dur &amp; moll)</strong>, <strong>Pust &amp; støtte</strong> (4–7–8 avspenning, Farinelli-pustetrapp 4–10 s, lang s-utpust opptil 20 s &amp; staccato støttestrøm), <strong>Sirener &amp; registerflyt</strong> (trinnløs glidning med live-kurve), <strong>Kompakt oppvarming (ca. 3 min)</strong>, <strong>5-minutters komplett oppvarming</strong> eller <strong>Korpust &amp; intonasjon</strong>.</li>\n        <li><strong>Fase 1 – Pust &amp; kropp:</strong> En rolig pustekule på <code>ffff / ssss</code> og myke rytmiske artikulasjonsimpulser (<code>P – T – K</code>) vekker pustestøtten uten press i halsen.</li>\n        <li><strong>Fase 2 – Resonans &amp; sirener:</strong> Myk nynning / leppevibrasjon (<code>Mmm / Brrr</code>), og nedadgående kvintsukk (<code>5–4–3–2–1</code>) binder bryst- og hodeklang skånsomt sammen.</li>\n        <li><strong>Fase 3 &amp; 4 – Skalaer, arpeggioer &amp; korklang:</strong> Hele oktavskalaer i <strong>dur samt naturlig, harmonisk &amp; melodisk moll</strong> og treklangs-/oktavarpeggioer modulerer i halvtonetrinn tilpasset <strong>Kor-midt, Sopran, Alt, Tenor eller Bass</strong>, etterfulgt av vokalvandring (<code>O → Å → A → E → I</code>) og en lagvis SATB-sluttakkord.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Live-styring &amp; klaviatur</h4>\n        <p>Via knappene øverst bytter du når som helst mellom <strong>Toneomfang (SATB)</strong>, <strong>Lyd</strong> (Piano, Piano + stemme eller Stemme) og <strong>Tempo</strong>; via <strong>faseknappene</strong> hopper du direkte til enkelte avsnitt. Nederst kan du tilpasse hver øvelse direkte med <strong>«−1 / +1 halvtone»</strong> og <strong>«En gang til»</strong> – eller du kan spille enkelte referansetoner direkte på <strong>live-klaviaturet</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Veiledning • Notasjon & notelesing","title":"Slik fungerer notelesing-treningen","lead":"Les noter, intervaller og akkorder i ulike nøkler, bygg dem selv og skriv ned det du hører etter gehør.","sections":"\n      <h3>Lese noter</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enkeltoner:</strong> I <strong>G-</strong>, <strong>F-</strong>, <strong>alt-</strong>, <strong>tenornøkkel</strong> og i <strong>Alle nøkler blandet</strong> (bytter hver 3. note med et lite nøkkelsignal) samt i det tolinjers <strong>dobbeltnotesystemet</strong> (G- &amp; F-nøkkel sammen) lyser den aktuelle målnoten til venstre. Du trykker den inn på klaviaturet nedenfor – ved treff flytter rekken seg smidig videre.</li>\n        <li><strong>Lese akkorder:</strong> Stablede treklanger &amp; septimakkorder vises direkte i notesystemet. I stedet for enkelttangenter velger du nedenfor blant <strong>akkordsymbolbrikker</strong> (f.eks. <code>E, Em, E7, Esus4</code>): nivå 1 i G-nøkkel, nivå 2 i F-nøkkel, nivå 3 med omvendinger i begge nøkler og nivå 4 med alle typer &amp; septimakkorder.</li>\n        <li><strong>Lese intervaller:</strong> Melodisk står notene ved siden av hverandre, harmonisk oppå hverandre. Tell med begge notene. Fra nivå 3 teller også kvaliteten. I tilfeldig modus bytter tonearten etter åtte notepar.</li>\n        <li><strong>Bladspill med fortegn:</strong> Les hele fraser med faste fortegn i starten av systemet.</li>\n        <li><strong>Syng fra bladet:</strong> Du hører starttonen og synger notene i ditt eget tempo. Mikrofonen sjekker tonehøydene.</li>\n        <li><strong>Feil &amp; Hopp over:</strong> Feil tangenter eller brikker markeres som feil og stopper rekken, slik at du rolig kan sjekke plassering, nøkkel eller omvending. Med <strong>Hopp over</strong> ser du løsningen og går videre.</li>\n      </ul>\n\n      <h3>Bygge selv</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bygge intervaller:</strong> Trykk inn den andre noten i systemet, velg fortegnet dens og sjekk den.</li>\n        <li><strong>Bygge akkorder:</strong> Sett inn de manglende tonene i tett leie over bassen. For å endre velger du en tone nedenfor.</li>\n        <li><strong>Bygge skalaer:</strong> De åtte notene står der allerede. Sett inn kryssene og b-ene som mangler, og hør på skalaen din før du sjekker den.</li>\n      </ul>\n\n      <h3>Diktat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodiluker:</strong> Hør hele melodien, velg en luke og trykk tonehøyden inn i systemet. Rytmen er gitt.</li>\n        <li><strong>Notere rytme:</strong> Skriv hver takt fritt på rytmelinjen, med noteverdier, pauser, punkteringer, buebindinger og trioler.</li>\n        <li><strong>Melodidiktat (fritt):</strong> Velg noteverdi og trykk tonehøyden inn i notesystemet. Her skriver du både rytme og toner selv.</li>\n        <li><strong>Tostemt diktat:</strong> To stemmer klinger sammen. I starten noterer du én av dem, senere begge.</li>\n      </ul>\n\n      <h3>Musikklære og tabulatur</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bestemme toneart:</strong> Les tonearten ut fra fortegnene. Samme fortegn kan stå for dur eller moll.</li>\n        <li><strong>Gjenkjenne skala:</strong> Halvtonetrinnene avslører typen.</li>\n        <li><strong>Lese taktart:</strong> Hver klamme markerer ett slag. Slik gjenkjenner du for eksempel to halvnoteslag i 2/2-takt (alla breve) og fire fjerdedelsslag i 4/4-takt.</li>\n        <li><strong>Symboler &amp; spillanvisninger:</strong> Dynamikk, tempo, artikulasjon, forsiringer og forløpstegn som <strong>Segno</strong> og <strong>Coda</strong>. Som oppslagsverk finner du <strong>Foredragstegn og symboler</strong> med lydeksempler i kunnskapshubben.</li>\n        <li><strong>Tabulatur:</strong> Les tall og akkorder for gitar og bass, plasser grep og skriv ned fraser etter gehør. Dette har egne veiledninger.</li>\n      </ul>\n\n      <h3>Vanskelighetsgrader &amp; faste fortegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enkeltoner:</strong> Nivå 1 (5 linjer &amp; 4 mellomrom), nivå 2 (<code>±2 hjelpelinjer</code>), nivå 3 (<code>±3 hjelpelinjer</code>) og nivå 4 med tilfeldige fortegn (<code>♯</code>/<code>♭</code> ) eller <strong>oppløsningstegn (<code>♮</code>)</strong> ved aktiv toneart – i norsk (<code>H / B / Fiss</code>) eller internasjonal skrivemåte (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Faste fortegn (1–6 ♯/♭):</strong> Velg enkelte tonearter eller roterende utvalg (Lett, Middels, Alle 12) øverst på utvalgssiden eller direkte via knappen <strong>Toneart</strong> i oppgavehodet. Fortegnene står i starten av systemet, akkurat som i et ekte notehefte.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Lydstyring, Bare lytt &amp; prøve</h4>\n        <p>Over inntastingen slår <strong>Notelyd: På/Av</strong> lyden helt av når du vil øve på stille bladlesing. Nedenfor spiller <strong>▶ Hør tone</strong> eller <strong>▶ Hør akkord</strong> av måltonen til venstre som valgfri lyttehjelp – i <strong>kategoriprøven</strong> endres knappen til <strong>▶ Ankertone</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>) for ikke å røpe løsningen. Til høyre starter <strong>Bare lytt</strong> automatisk bladlesing i det valgte <strong>tempoet</strong> (<em>Svært sakte</em> til <em>Svært hurtig</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Veiledning • Tabulatur","title":"Slik fungerer «Lese tabs»","lead":"En tab viser deg hvor du skal ta grep. Her lærer du å navngi streng og tone.","sections":"\n      <h3>Slik går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Se på det første tallet:</strong> Spørsmålet gjelder alltid det første, kraftige tallet. De svake tallene bak kommer etterpå.</li>\n        <li><strong>2. Svare:</strong> På nivå 1 trykker du på strengen, fra nivå 2 på tonen i klaviaturet. Oktaven spiller ingen rolle.</li>\n        <li><strong>3. Lytte:</strong> Etter riktig svar klinger tonen, og rekken flytter videre. Med <strong>Hør tone</strong> hører du den allerede på forhånd.</li>\n        <li><strong>4. Feil:</strong> Scenen viser deg hvordan du teller frem til løsningen. Det samme stedet kommer tilbake senere.</li>\n      </ul>\n\n      <h3>De fire nivåene</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Nivå 1, linje og streng:</strong> Øverst ligger den lyse e-strengen, nederst den dype E-strengen. Streng 1 er den lyseste.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nivå 1, linje og streng:</strong> Øverst ligger den lyse G-strengen, nederst den dype E-strengen. Streng 1 er den lyseste.</li>\n        <li><strong>Nivå 2, toner opptil 3. bånd:</strong> Tell oppover fra den åpne strengen, hvert bånd er én halvtone.</li>\n        <li><strong>Nivå 3, første posisjon med ♯ og ♭:</strong> Nå kommer alle toner opptil 4. bånd med.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Nivå 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den neste lysere åpne strengen, på G-strengen allerede det 4. båndet. I 12. bånd starter navnet på strengen på nytt.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nivå 4, bånd 5 til 12:</strong> Det 5. båndet klinger som den neste lysere åpne strengen. I 12. bånd starter navnet på strengen på nytt.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Øve uten lyd</h4>\n        <p>Med <strong>Notelyd: På/Av</strong> over svarene slår du av tonen etter svaret. <strong>Bare lytt</strong> spiller tallene etter hverandre og forteller deg løsningen.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Veiledning • Tabulatur","title":"Slik fungerer «Tab etter gehør»","lead":"Du hører en kort frase og sjekker hvilken tab som passer. Slik merker du også om et tall i en tab fra internett ikke stemmer.","sections":"\n      <h3>Slik går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lytte:</strong> Trykk på <strong>Spill av</strong>. Alle tre tabene starter på samme sted. <strong>Starttone</strong> spiller bare den første tonen, <strong>Frase</strong> spiller alt én gang til.</li>\n        <li><strong>2. Sammenligne:</strong> Finn stedene der tabene skiller seg fra hverandre, og lytt ekstra nøye akkurat der.</li>\n        <li><strong>3. Svare:</strong> Trykk på taben som passer. Etterpå klinger frasen én gang til, og markeringen følger med. Ett trykk går straks videre.</li>\n        <li><strong>4. Feil:</strong> Tallet som avviker blir rammet inn. Med <strong>Ditt valg</strong> og <strong>Fasit</strong> hører du begge i sammenligning. Den samme frasen kommer tilbake senere.</li>\n      </ul>\n\n      <h3>De fire nivåene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, opp eller ned:</strong> Tre eller fire toner. Det avgjørende er hvor melodien stiger og hvor den faller.</li>\n        <li><strong>Nivå 2, på båndet nøyaktig:</strong> Fem toner. Ett tall ligger ett til to bånd feil, eller to toner er byttet om.</li>\n        <li><strong>Nivå 3, riff med rytme:</strong> Én takt etter fire stille opptellingsslag. Haler og bjelker viser hvilke toner som er korte.</li>\n        <li><strong>Nivå 4, finne feilen:</strong> Nå finnes det bare én tab, og ett tall i den er feil. Finn tonen som låter annerledes. Den første stemmer alltid. Etter en feil sammenligner du <strong>Som i taben</strong> med <strong>Spilt</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>For raskt?</h4>\n        <p>Still ned tempoet. Å nynne med hjelper: Den som synger en tone, merker lettere om den neste ligger lysere eller dypere.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Høre dype toner godt</h4>\n        <p>Bruk helst hodetelefoner. Fra mobilhøyttaleren kommer dype basstoner bare svakt frem.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Veiledning • Tabulatur","title":"Slik fungerer «Spilletegn»","lead":"Tall forteller hvor du tar grep. Tegn forteller hvordan tonen spilles. Her lærer du begge formene: trykte noter og slik de ser ut i internett-tabs.","sections":"\n      <h3>Slik går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lese:</strong> Noen ganger ser du et tegn og leter etter betydningen, andre ganger er det omvendt. <strong>Hint</strong> gir deg et tips.</li>\n        <li><strong>2. Svare:</strong> Etterpå står navnet på tegnet på scenen, og du hører hvordan det låter. På forhånd ville begge deler røpet løsningen.</li>\n        <li><strong>3. Feil:</strong> Du får vite hvilket tegn valget ditt hører til, og kan prøve én gang til. Begge kommer tilbake senere.</li>\n      </ul>\n\n      <h3>Nivå 1: Grunntegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Åpen streng</strong> <code>0</code>: Du spiller strengen uten å trykke den ned.</li>\n        <li><strong>Dempet tone</strong> <code>x</code>: Grepshånden bare berører strengen. Det klikker, uten klar tone.</li>\n        <li><strong>Tall oppå hverandre:</strong> Alle toner slås an samtidig.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår bare an den første tonen. For den andre slår en grepsfinger ned på strengen.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Du trekker fingeren av, og den dypere tonen klinger.</li>\n        <li><strong>Slide</strong> <code>5/7</code> og <code>7&#92;5</code>: Fingeren glir langs strengen til neste tall, opp eller ned.</li>\n        <li><strong>Bending</strong> <code>7b8</code>: Du drar strengen til siden til tonen stiger.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Grepsfingeren beveger strengen lett, så tonen dirrer.</li>\n      </ul>\n\n      <h3>Nivå 2: Flere tegn</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Halvtone-bend</strong> <code>7b8</code>: Pilen bærer ½. Du bender én halvtone opp, så langt som ett bånd.</li>\n        <li><strong>Heltone-bend</strong> <code>7b9</code>: Pilen bærer «full». Du bender én heltone opp, så langt som to bånd.</li>\n        <li><strong>Bend med release</strong> <code>7b9r7</code>: Du bender opp og slipper strengen tilbake igjen.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Håndbaken ligger lett på strengene ved stolen. Det låter kort og dempet. Den stiplede linjen viser hvor lenge.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Tonene klinger videre og overlapper hverandre.</li>\n        <li><strong>Flageolett</strong> <code>&lt;12&gt;</code>: Du berører strengen rett over båndstaven uten å trykke den ned. Tonen klinger lyst som en klokke.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: En finger på anslagshånden slår ned på båndet.</li>\n        <li><strong>Trille</strong> <code>5tr7</code>: Du veksler raskt mellom to toner.</li>\n        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedover, mot gulvet. På trykk er tegnet kantete og åpent nederst.</li>\n        <li><strong>Oppslag</strong> <code>u</code>: Du slår an oppover. På trykk ser tegnet ut som en V.</li>\n        <li><strong>Tall i parentes</strong> <code>(5)</code>: Tonen klinger bare videre, eller du spiller den svakt. Hva som menes, står i tegnforklaringen.</li>\n      </ul>\n\n      <h3>Nivå 3: Etter gehør</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lytt:</strong> Alle svar begynner på samme bånd. Lytt nøye og velg tegnet som passer.</li>\n        <li><strong>Oppover:</strong> Ved hammer-on hopper den andre tonen opp uten nytt anslag, ved slide glir den bånd for bånd, og ved bend stiger den trinnløst.</li>\n        <li><strong>Nedover:</strong> Hører du et nytt anslag? Da er begge tonene slått an. Ved pull-off hopper tonen rett ned. Ved slide hører du kort tonen på båndet imellom.</li>\n        <li><strong>Én tone:</strong> Blir den stående, dirrer den, eller stiger den med ett eller to bånd?</li>\n        <li><strong>Sammenligne:</strong> Etter en feil spiller du av begge lydene med <strong>Ditt valg</strong> og <strong>Fasit</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ingen fast norm</h4>\n        <p>Tabs er ikke ensartede. Det samme tegnet kan se annerledes ut eller bety noe annet. Ofte står det en tegnforklaring i starten eller slutten, og den gjelder.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Veiledning • Tabulatur","title":"Slik fungerer «Akkorder i tab»","lead":"En akkord står i taben som et tallbilde. Her lærer du å kjenne igjen dette bildet med ett blikk i stedet for å lese hvert tall for seg.","sections":"\n      <h3>Slik går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Se på:</strong> Tall oppå hverandre slår du an samtidig, tall ved siden av hverandre etter tur. På en linje uten tall klinger ikke strengen med.</li>\n        <li><strong>2. Lytte, hvis du vil:</strong> <strong>Hør akkord</strong> spiller grepet. Slik hører du også om den klinger som dur eller moll.</li>\n        <li><strong>3. Svare:</strong> Trykk på navnet som passer. Etterpå oppgir scenen tonene i grepet.</li>\n        <li><strong>4. Feil:</strong> Scenen forteller deg hvordan du ville kjent igjen akkorden du valgte. Med <strong>Ditt valg</strong> og <strong>Fasit</strong> sammenligner du klangen av begge.</li>\n      </ul>\n\n      <h3>De fire nivåene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, åpne grep:</strong> Åtte grep med åpne strenger, først sammen, så tone for tone.</li>\n        <li><strong>Nivå 2, septimakkorder:</strong> Åtte åpne grep med septim. Den bringer spenning inn i klangen.</li>\n        <li><strong>Nivå 3, brutt:</strong> Grep fra nivå 1 og 2 som plukkemønstre. Sett tallene sammen igjen til ett grep i hodet.</li>\n        <li><strong>Nivå 4, barré og powerchords:</strong> Her kan du flytte formen, og navnet følger med. En powerchord har bare grunntone og kvint, derfor er den verken dur eller moll.</li>\n      </ul>\n\n      <h3>Dette kan du se etter</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Det nederste tallet:</strong> I alle grep i denne øvelsen er den dypeste tonen grunntonen.</li>\n        <li><strong>Samme tall, andre strenger:</strong> E-dur og a-moll har nesten samme tallbilde. For a-moll ligger det én linje høyere.</li>\n        <li><strong>Dur eller moll:</strong> Forskjellen er ett eneste tall, ett bånd fra hverandre.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Én akkord, mange grep</h4>\n        <p>Enhver akkord kan tas flere steder. I nivå 1 til 3 ser du alltid det samme grepet, i nivå 4 noen akkorder på to steder. Flere finner du i gripebrettet under «Verktøy».</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Veiledning • Tabulatur","title":"Slik fungerer «Plasser grep»","lead":"Her setter du inn selv: Du leser en tone eller akkord og trykker på streng og bånd på gripebrettet.","sections":"\n      <h3>Slik går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lese:</strong> Scenen oppgir en tone eller akkord. Gripebrettet ligger som i taben, med den lyse strengen øverst.</li>\n        <li><strong>2. Sette inn:</strong> Trykk på streng og bånd. Hver tone klinger. Ved akkorder gjør et andre trykk tonen om til en <strong>X</strong>: denne strengen spiller du ikke. Det tredje trykket tømmer feltet igjen. Et annet bånd på samme streng flytter fingeren.</li>\n        <li><strong>3. Vurdere:</strong> Toner teller med én gang. Ved akkorder trykker du på <strong>Sjekk</strong> så snart grepet ditt er klart.</li>\n        <li><strong>4. Feil:</strong> Bare det som ikke passer blir markert. Med <strong>Fasit</strong> hører du hvordan akkorden skal låte. Med <strong>Neste</strong> får du se løsningen.</li>\n      </ul>\n\n      <h3>De fem nivåene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, én tone:</strong> Stamtoner opptil 4. bånd. Ett riktig sted er nok, ringene viser deretter de øvrige.</li>\n        <li><strong>Nivå 2, alle steder:</strong> Alle tolv toner i utsnitt opptil 12. bånd. Her leter du opp hvert sted der tonen ligger.</li>\n        <li><strong>Nivå 3, åpne grep:</strong> Åtte akkorder med åpne strenger.</li>\n        <li><strong>Nivå 4, septimakkorder:</strong> Åtte åpne grep med septim.</li>\n        <li><strong>Nivå 5, barré og powerchords:</strong> Flyttbare former opptil 9. bånd, uten åpne strenger.</li>\n      </ul>\n      <p>Nivå 1 og 2 finnes også for bass, akkordnivåene bare for gitar.</p>\n\n      <h3>Når et grep godkjennes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bare akkordtoner:</strong> Ingen tone hører hjemme et annet sted, og ingen mangler. I septimakkorder kan kvinten utelates, som i vanlig C7.</li>\n        <li><strong>Grunntone nederst:</strong> Den dypeste tonen er grunntonen.</li>\n        <li><strong>Spillbart:</strong> Fire fingre er nok. Det trenger ikke å være det mest kjente grepet, og tre strenger holder ofte.</li>\n        <li><strong>Stumme strenger:</strong> En streng med X og en urørt streng teller likt, ingen av dem klinger. X-en hjelper deg å tenke gjennom grepet, men er ikke påbudt. En åpen streng som klinger med, har 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tastaturet</h4>\n        <p>Piltastene flytter deg over gripebrettet, Enter eller mellomromstasten trykker på feltet, Delete tømmer strengen. Når hurtigtaster er slått på, setter et siffer direkte inn båndet på den aktuelle strengen.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Veiledning • Tabulatur","title":"Slik fungerer «Tab-diktat»","lead":"Du hører en kort frase og skriver den ned tone for tone som tab. Slik øver du på det du trenger når du skal plukke dine egne sanger etter gehør.","sections":"\n      <h3>Slik går en runde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lytte:</strong> Frasen klinger med én gang. Med <strong>Hør på frasen</strong> hører du den så ofte du vil. En markering følger med i taben og viser hvilken tone som klinger nå.</li>\n        <li><strong>2. Skrive:</strong> Trykk på streng og bånd på gripebrettet. Tonen klinger, tallet står på det markerte stedet i taben, og neste plass står for tur.</li>\n        <li><strong>3. Sammenligne:</strong> <strong>Min tab</strong> spiller det du har skrevet så langt. Trykk på en plass i taben for å høre den og endre den. Slettetasten tar bort en tone igjen.</li>\n        <li><strong>4. Sjekke:</strong> Poeng gis først med <strong>Sjekk</strong>. Det som stemmer, får en hake og blir stående. For den første gale tonen får du vite om den er for høy eller for dyp.</li>\n      </ul>\n      <p>Med <strong>Neste</strong> løser du oppgaven og ser hele taben.</p>\n\n      <h3>De fire nivåene</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, kort frase:</strong> Tre eller fire toner. Den første står der allerede.</li>\n        <li><strong>Nivå 2, fem toner:</strong> Små melodier. Den første tonen står der allerede.</li>\n        <li><strong>Nivå 3, riff:</strong> Én takt. Rytmen står under linjene, du finner tonene. Fire stille fjerdedeler teller opp.</li>\n        <li><strong>Nivå 4, uten starttone:</strong> Melodier og riff der du også finner den første tonen selv.</li>\n      </ul>\n\n      <h3>Når en tone godkjennes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Klangen avgjør:</strong> Mange toner ligger på flere strenger. Hvert sted som klinger akkurat like høyt, er riktig.</li>\n        <li><strong>Utsnittet hjelper:</strong> Alle tonene i frasen ligger i de fem båndene du ser.</li>\n        <li><strong>Første forsøk teller:</strong> Etterpå kan du ta deg tid til å forbedre det.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>For bass</h4>\n        <p>Bruk helst hodetelefoner. Fra mobilhøyttaleren kommer dype basstoner bare svakt frem.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tastaturet</h4>\n        <p>Piltastene flytter deg over gripebrettet, Enter eller mellomromstasten skriver tonen, Delete sletter den. Når hurtigtaster er slått på, skriver et siffer direkte inn båndet på den aktuelle strengen.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_NO = [{"category":"drumset","tag":"Trommesett • Dypbassanker","tagClass":"tag-peach","name":"Basstromme / kick","role":"Tyngde & brysttrykk (dypbass ~50–120 Hz)","earTip":"Dypt, tørt dunk i brystet på de tunge slagene – låser seg sammen med bassen og danner bunnen.","desc":"Den største trommen i settet, spilt med fotpedal. Forankrer tunge slag (vanligvis 1 og 3, eller jevn four-on-the-floor-puls i dansemusikk) og låser seg tett til bassgitaren.","rhythmKey":"inst-kick","btnLabel":"Hør kick-puls"},{"category":"drumset","tag":"Trommesett • Backbeat-snert","tagClass":"tag-peach","name":"Skarptromme","role":"Sprø aksent på slag 2 & 4","earTip":"Kort, piskende seidesmell midt i miksen – gir nesten hver eneste pop- og rockebeat ryggraden sin.","desc":"Stramme metallseider spent over underskinnet summer mot skinnet ved anslag og skaper det skarpe pop-/rockesmellet, subtile ghost notes og tette virvler.","rhythmKey":"inst-snare","btnLabel":"Hør skarptromme & virvel"},{"category":"drumset","tag":"Trommesett • Underdelinger","tagClass":"tag-peach","name":"Hi-hat & cymbaler (ride / crash)","role":"Fin tidtaking & delskifter","earTip":"Sølvaktig, lys glans helt øverst i spekteret – stram og sprø når den er lukket, bred og brusende når den er åpen.","desc":"To fotstyrte cymbaler (hi-hat) tikker flytende åttendedels- eller sekstendedelsunderdelinger. En stor ridecymbal bærer glitrende jazzswing, mens crashcymbaler tenner refrengstarter.","rhythmKey":"inst-hat","btnLabel":"Hør hi-hat-underdeling"},{"category":"drumset","tag":"Trommesett • Melodiske fills","tagClass":"tag-peach","name":"Tammer (heng- & gulvtam)","role":"Overganger, fills & rullende virvler","earTip":"Runde, hule trommeslag uten seidesus, som ruller nedover i tonetrinn fra lyst til dypt.","desc":"Avstemte trommer uten seider under. Stemt fra lyst til dypt ruller de nedover i tonehøyde for å binde vers sammen med refreng.","rhythmKey":"inst-toms","btnLabel":"Hør tam-fill"},{"category":"world","tag":"Håndperkusjon • Allrounder","tagClass":"tag-lilac","name":"Cajón (kassetromme)","role":"Bærbart akustisk minisett","earTip":"Veksler mellom et varmt, treaktig bassdunk i midten og et tørt tre-skarpslag nær overkanten.","desc":"En trekassetromme fra Peru som du sitter på: slag nær midten gir dypt basstrommedunk, mens slag langs overkanten tenner innvendige seider.","rhythmKey":"inst-cajon","btnLabel":"Hør cajón-groove"},{"category":"world","tag":"Håndperkusjon • Latin & pop","tagClass":"tag-lilac","name":"Congas & bongos","role":"Rullende groover & sprø detaljer","earTip":"Varme, tydelig stemte håndspilte par – rullende og organiske fremfor metalliske.","desc":"Høye, parvise afrokubanske håndtrommer. Congas bærer syngende, rullende tumbao-groover mens mindre bongos gnistrer over med skarpe høye aksenter.","rhythmKey":"inst-conga","btnLabel":"Hør conga-tumbao"},{"category":"world","tag":"Hånd & orkester","tagClass":"tag-lilac","name":"Djembe, darbuka & pauker","role":"Dynamikk fra hvisking til torden","earTip":"Piskende høye slaps side om side med rik dyp bass; på pauker hører du til og med en klar, bestemt tonehøyde.","desc":"Begertrommer som den vestafrikanske djemben kombinerer dype basstoner med skarpe slaps. I symfoniorkestre tilfører pedalstemte pauker umiskjennelig tonehøyde til tordnende rytmer.","rhythmKey":"inst-djembe-timpani","btnLabel":"Hør djembe & pauker"},{"category":"world","tag":"Stavspill • Melodisk","tagClass":"tag-lilac","name":"Marimba, xylofon, vibrafon & klokkespill","role":"Rytme med full melodi & akkorder","earTip":"Marimba låter varmt, treaktig og kort; vibrafon glitrer mykt og metallisk med svevende motortremolo.","desc":"Tre- eller metallstaver ordnet som et pianoklaviatur, som regel med resonansrør under (klokkespillet klarer seg uten). <strong>Marimba</strong> (dyp, varm) og <strong>xylofon</strong> (lys, tørr) er laget av hardtre; <strong>vibrafon</strong> (med sustainpedal &amp; motortremolo, elsket i jazz) og <strong>klokkespill</strong> er laget av metall.","demos":[{"label":"Marimba (tre-arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (jazzglans)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Tidsholder • Tre","tagClass":"tag-sage","name":"Claves & woodblock","role":"Laserskarpt timingkompass","earTip":"Ultratørt, høyt treklikk uten hale som skjærer rett gjennom selv den kraftigste blåserekke.","desc":"To klangfulle hardtrepinner som slås mot hverandre. Selv om de får plass i én hånd, skjærer det lyse klikket gjennom et helt storband – og danner 3–2 Son Clave-ryggraden i salsa og latin-groove.","rhythmKey":"inst-clave","btnLabel":"Hør 3–2 Son Clave"},{"category":"small","tag":"Småperkusjon • Bevegelse","tagClass":"tag-sage","name":"Shaker, maracas & tamburin","role":"Fremdrift & luftig tekstur","earTip":"Jevn, finkornet rasling i de øvre frekvensene som holder pulsen uanstrengt glidende fremover.","desc":"Kulefylte shakere vever uavbrutte sekstendedelsbølger som binder sammen kick- og skarpslag, og gir umiddelbart driv selv til rolige låter.","rhythmKey":"inst-shaker","btnLabel":"Hør shaker-lag"},{"category":"small","tag":"Småperkusjon • Metall","tagClass":"tag-sage","name":"Kubjelle, agogô & triangel","role":"Gjennomtrengende etterslag & lyse aksenter","earTip":"Lyst, lett dempet metallslag med umiskjennelig resonansklang som spretter rett ut av miksen.","desc":"Klare metallstemmer elsket i funk, disco og latin-hooks – inkludert den totonede kall-og-svar-klangen fra agogô-bjeller.","rhythmKey":"inst-cowbell","btnLabel":"Hør kubjelle-riff"},{"category":"small","tag":"Ikke overse disse!","tagClass":"tag-sage","name":"Bassgitar, kontrabass & rytmegitar","role":"Broen mellom rytme & harmoni","earTip":"Dype basstoner låser seg rett på basstrommen, mens sprø gitarakkorder på slag 2 & 4 virker som en ekstra skarptromme.","desc":"Groove er ikke bare for trommeslagere! Basstromme og bass låser seg sammen som kompgruppens motor, mens sprø, dempede anslag på gitar eller clavinet fungerer akkurat som stemt perkusjon.","ensembleKey":"ens-rhythm-section","btnLabel":"Hør kompgruppen sammen"}];
const INSTRUMENT_MODULES_DATA_NO = {"strings":{"title":"Strykeinstrumenter","subtitle":"Buens akustikk, orkesterfamilien, toneomfang & spilleteknikker","intro":{"tag":"Fysikk & bygning","tagClass":"tag-peach","chip":"Helmholtz-svingning","heading":"Hvordan oppstår strykeklangen?","body":"En bue av hestetaggl smøres inn med <em>kolofonium</em> (treharpiks). Dermed oppstår det en bitteliten heft-og-glipp-syklus når man stryker: Buen trekker strengen kort med seg, den glipper tilbake, og gripes på nytt – hundrevis av ganger i sekundet. Den trelagede <em>stolen</em> overfører denne svingningen til granlokket på den hule resonanskassen, mens lydpinne og bassbjelke på innsiden sørger for den karakteristiske klangen. Siden fiolin, bratsj, cello og kontrabass ikke har bånd, kan de intonere helt trinnløst og rent."},"items":[{"name":"Fiolin","tag":"Strykernes sopran","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvinter: g – d¹ – a¹ – e²","role":"Hovedmelodi, briljans & virtuositet","earTip":"Strålende, syngende og smidig i det lyseste strykeregisteret; raske løp reagerer fjærlett.","desc":"Det lyseste og mest bevegelige medlemmet av familien. I symfoniorkesteret deles den inn i 1. fiolin (ofte melodibærende i høyt leie) og 2. fiolin (andrestemme, harmonisk midte). Takket være lav egenvekt reagerer raske løp lynraskt.","demos":[{"label":"Fiolin strøket (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Fiolin plukket (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Bratsj (viola)","tag":"Strykernes alt","tagClass":"tag-sage","range":"c – e³","tuning":"Kvinter: c – g – d¹ – a¹","role":"Harmonisk hjerte & mørk motmelodi","earTip":"Mykere, mer fløyelsaktig og lett tilslørt melankolsk enn fiolinen – det varme bindeleddet i midten.","desc":"Stemt en kvint dypere enn fiolinen og tradisjonelt notert i <em>altnøkkel</em>. Kroppen er egentlig litt mindre enn det som ville vært akustisk ideelt for de dype tonene – og nettopp det skaper den lett tilslørte, fløyelsmyke, melankolsk-varme bratsjklangen.","demos":[{"label":"Bratsj (fløyelsmykt legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello (cello)","tag":"Tenor & baryton","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvinter: C – G – d – a","role":"Varmt fundament & sangbare solokantilener","earTip":"Kommer forbløffende nær den menneskelige sangstemmen – dypt klangfull og kraftfull nede, varm og lidenskapelig oppe.","desc":"Klinger nøyaktig én oktav dypere enn bratsjen og ligger svært nær det menneskelige stemmeomfanget. I bassen leverer den klangfull fylde, mens den på den øverste A-strengen synger lidenskapelige solomelodier med nesten tenor- og barytonpreg.","demos":[{"label":"Cello-kantilene (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabass","tag":"Dypfundament","tagClass":"tag-peach","range":"E₁ (ev. C₁) – g¹ (klingende)","tuning":"Kvarter: E₁ – A₁ – D – G","role":"Orkesterbasis & jazz walking-bass","earTip":"Dyp, jordnær rumling med buen eller rund, treaktig puls i plukket jazz walking-bass.","desc":"På grunn av de store avstandene for venstre hånd stemmes den som regel <em>i kvarter</em> i stedet for kvinter, og klinger <strong>én oktav dypere</strong> enn notert. Mens den i orkesteret oftest bærer dype grunntoner med buen, dominerer plukket pizzicato (walking bass) i jazz og akustisk pop.","demos":[{"label":"Kontrabass arco (orkester)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazz walking-bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardingfele & el-fiolin","tag":"Historisk, folkemusikk & elektrisk","tagClass":"tag-sage","range":"A₁ – a⁴ (avhengig av bygning)","tuning":"Gambe: 6–7 strenger med bånd • El-fiolin: som fiolin","role":"Tidligmusikk, nordisk folkemusikktradisjon & rock/pop på scenen","earTip":"Gamber klinger sølvaktig, intimt og sart; resonansstrengene på hardingfela skaper skimrende etterklangsskyer; el-fioliner tåler effekter som en el-gitar.","desc":"Før den moderne fiolinfamilien dominerte <em>gamber</em> med 6–7 tarmstrenger og bånd renessanse- og barokkmusikken. I Norge beriker <em>hardingfela</em> klangen gjennom medklingende resonansstrenger. Moderne <em>el-fioliner</em> og <em>el-celloer</em> klarer seg uten resonanskasse og bruker mikrofon/pickup pluss romklang, delay eller vreng.","demos":[{"label":"Høre eteriske flageoletter","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Viktige spilleteknikker hos strykerne i lytte-sammenligning","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> betyr normalt strøket med buen (lang, bærende tone). <em>Pizzicato</em> betyr plukket med fingeren (kort, perkussiv, rund)."},{"title":"Spiccato & martelé","text":"<em>Spiccato</em> lar buen sprette lett fra strengen for lette, perlende raske figurer; <em>martelé</em> gir et skarpt aksentuert «hammerslag» med buen."},{"title":"Tremolo & sul ponticello","text":"Lynrask frem-og-tilbake-stryking skaper dirrende spenning (filmmusikk). Å stryke rett ved stolen (<em>sul ponticello</em>) låter glassaktig og spøkelsesaktig overtonerikt."},{"title":"Flageolett & con sordino","text":"Lett berøring med fingeren på svingningsknuter (halvering/tredeling) isolerer rene, eteriske overtoner. En demper (<em>sordin</em>) på stolen gjør klangen silkemyk og dempet."}],"demos":[{"label":"Arco (strøket)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (sprettende)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (spenning)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (dempet)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Treblåseinstrumenter","subtitle":"Luftblad, enkelt- & dobbelt rørblad, klangfarger & saksofon","intro":{"tag":"Luftsøylens akustikk","tagClass":"tag-sage","chip":"3 anblåsingsprinsipper","heading":"Hvorfor saksofonen av metall regnes som treblåseinstrument","body":"Det avgjørende for plasseringen blant treblåseinstrumentene er i dag ikke materialet (tverrfløyter lages som regel av sølv/gull, saksofoner av messing), men <strong>lydproduksjonen og overblåsingsteknikken via tonehull</strong>: Enten brytes en luftstråle mot en skarp kant (fløyter), eller så setter ett eller to elastiske rørblader av siv luftsøylen på innsiden i svingning."},"items":[{"name":"Tverrfløyte & pikkolo","tag":"Luftblad (uten rørblad)","tagClass":"tag-peach","range":"c¹ – d⁴ (pikkolo d² – c⁵)","tuning":"Klingende i C (pikkolo +1 oktav)","role":"Sølvaktige overstemmer, triller & fuglekvitter","earTip":"Luftig, ren og sølvaktig tone med et mykt pustesus og nesten uten skarpe bilyder – klarere enn noe rørblad.","desc":"Luftstrømmen treffer kanten av munningshullet og svinger frem og tilbake. I det dype leiet klinger tverrfløyten pustende mykt og mørkt, i tredje oktav strålende og skarpt. Den bittelille pikkolofløyten er ofte det lyseste instrumentet i hele orkesteret.","demos":[{"label":"Tverrfløyte (lyrisk legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blokkfløyte & panfløyte","tag":"Spaltefløyter & rørfløyter","tagClass":"tag-sage","range":"f – d⁴ (bass- til sopranblokkfløyte, klingende)","tuning":"Som regel C (sopran/tenor) eller F (alt/bass)","role":"Barokk kammermusikk, folkemusikk & tidlig innføring","earTip":"Direkte, rent treaktig og rettlinjet uten vibrato – klarere enn tverrfløyten med et lett anblåsingspust.","desc":"Hos <em>blokkfløyten</em> leder en fast treblokk i munnstykket luften direkte mot skjærekanten (labiet). En komplett blokkfløytefamilie strekker seg fra bitteliten sopranino til mannshøy subbassfløyte. Hos <em>panfløyten</em> har hver tonehøyde sitt eget rør med ulik lengde.","demos":[{"label":"Blokkfløyte (klar treklang)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Obo & engelsk horn","tag":"Dobbelt rørblad (konisk)","tagClass":"tag-lilac","range":"b – a³ (engelsk horn i F: klingende e – c³)","tuning":"Obo i C • Kammertone a¹","role":"Stemmetone-giver & uttrykksfulle solokantilener","earTip":"Straks gjenkjennelig på sin fokuserte, lett nasale og sjelfullt inntrengende kjerne som skjærer tynt gjennom hele orkesteret.","desc":"To bittesmå, sammenbundne sivrørblader vibrerer mot hverandre i et smalt, konisk trerør. Det gir en ekstremt overtonerik, lett nasal og inntrengende klangfarge. Fordi tonen er så gjennomtrengende og stemmingen knapt lar seg justere spontant, stemmer hele symfoniorkesteret etter <strong>oboens a¹</strong>. Det engelske hornet er den større altsøsteren med pæreformet sjallstykke for vemodige soli.","demos":[{"label":"Obo (dobbelt rørblad-legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinett & bassklarinett","tag":"Enkelt rørblad (sylindrisk)","tagClass":"tag-sage","range":"d – b³ (klingende; bassklarinett ned til B₁)","tuning":"Som regel i B eller A (transponerende)","role":"Fra fløyelsmyk dybde til briljant jazz & klezmer","earTip":"I dybden fløyelsmyk, hul og treaktig (nesten bare odde deltoner), i høyden klar, rund og smidig.","desc":"Ett enkelt rørblad svinger mot et fast munnstykke på et sylindrisk rør. Akustisk særpreg: Den oppfører seg som et rør som er lukket i én ende! Derfor klinger nesten bare odde deltoner i det mørke, varme <em>chalumeau-registeret</em>, og ved overblåsing hopper den ikke til oktaven, men rett opp en <strong>duodesim</strong> (oktav + kvint).","demos":[{"label":"Klarinett (chalumeau → lyst)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagott & kontrafagott","tag":"Dobbelt rørblad (bass)","tagClass":"tag-peach","range":"B₁ – e² (kontrafagott fra B₂)","tuning":"Klingende i C (brettet rør)","role":"Tørr staccato-bass & syngende tenor","earTip":"Kort anblåst: tørr, sprø og skøyeraktig; bundet: varm og treaktig som en melankolsk baryton.","desc":"Nesten 2,60 m konisk rør er brettet hendig sammen gjennom en U-bøy. Kort støtt ut i dybden leverer fagotten tørre, humoristisk sprø staccatoer; bundet i mellomleiet synger den varmt som en menneskelig baryton. Kontrafagotten klinger én oktav dypere enn notert og rekker helt ned til subkontra-B (B₂).","demos":[{"label":"Fagott staccato (tørr)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagott legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saksofonfamilien (sopran, alt, tenor, baryton)","tag":"Moderne treblåser-bro","tagClass":"tag-lilac","range":"Avhengig av type ca. Dess til ess³ (klingende)","tuning":"Som regel Ess (alt/baryton) eller B (sopran/tenor)","role":"Jazz, storband, funk, soul & pop-solo","earTip":"Varmere og mer kjernefull enn klarinetten, rundere enn oboen – med et umiskjennelig, sangbart bitt.","desc":"Oppfunnet rundt 1840 av Adolphe Sax som en akustisk hybrid: Den forener klarinettens enkle rørblad med en vid, konisk messingkropp. Dermed overblåser den normalt i oktaven, kombinerer blåserkraft med treblåser-smidighet og lar seg bøye ekstremt fra hviskende subtone til skrikende growl.","demos":[{"label":"Alt-/tenorsaksofon (bluesfrase)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Klangfarge-sammenligning & transponerende blåseinstrumenter","facts":[{"title":"Samme tone a¹, fire ulike verdener","text":"Hør nedenfor rett etter hverandre den samme tonen <strong>a¹ (440 Hz)</strong>: <em>Fløyten</em> forblir luftig og ren, <em>oboen</em> fokusert og nasal, <em>klarinetten</em> rund og hul, og <em>saksofonen</em> varm og kjernefull."},{"title":"Hvorfor står det B-, Ess- eller F-instrumenter i notene?","text":"For at musikere skal beholde nøyaktig de samme grepene mellom ulike størrelser (f. eks. alt- og barytonsaksofon)! Står det en skrevet <em>C</em> på et B-instrument, klinger en reell <em>B</em> (én heltone dypere)."},{"title":"Klangblanding i orkesteret","text":"Siden hvert treblåseinstrument har sin egen særegne overtonefarge (i motsetning til den ensartede strykefamilien), blandes de gjerne: Fløyte + obo gir sølvglans med kjerne; klarinett + horn smelter sammen til varm fløyel."}],"demos":[{"label":"Fløyte på a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Obo på a¹ (stemmetone)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinett på a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saksofon på a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Messingblåseinstrumenter","subtitle":"Naturtonerekke, ventiler, trekk & dempere i lytte-sammenligning","intro":{"tag":"Leppesvingning","tagClass":"tag-lilac","chip":"Naturtoner + mekanikk","heading":"Ikke metallet skaper tonen – men leppene!","body":"På trompet, horn, trombone eller tuba svinger de sammenpressede leppene til musikeren direkte i kjel- eller traktmunnstykket som en vibrerende membran. Uten ventiler kan et messingblåseinstrument bare spille den aktuelle <strong>naturtonerekken</strong> til rørlengden sin (som en gammel signaltrompet). <strong>Ventiler</strong> (dreie- eller stempelventiler) eller et <strong>trekk</strong> kobler inn ekstra rørsløyfer på brøkdelen av et sekund og gjør dermed alle 12 halvtoner spillbare."},"items":[{"name":"Trompet & flygelhorn","tag":"Lys messing (sylindrisk vs. konisk)","tagClass":"tag-peach","range":"e – c³ (klingende)","tuning":"Som regel i B eller C","role":"Fanfarer, storband-lead & glansfulle melodier","earTip":"Trompeten stråler lyst, skarpt og signalaktig; flygelhornet klinger på de samme tonene merkbart mykere, mørkere og mer fløyelsaktig.","desc":"Trompeten har et trangt, sylindrisk rør på nesten 2/3 av lengden: Det gjør klangen skarp, strålende og gjennomtrengende når det spilles sterkt. Det beslektede <em>flygelhornet</em> (vidt konisk) har med samme toneomfang en tydelig mykere, mørkere jazzballade-klang.","demos":[{"label":"Trompetfanfare (strålende)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flygelhorn (mykt & mørkt)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Valdhorn (horn i F / dobbelthorn)","tag":"Trangt konisk + hånd i sjallstykket","tagClass":"tag-sage","range":"H₁ – f² (klingende)","tuning":"F / B dobbelthorn","role":"Episke filmmusikkmelodier & varm klangbro","earTip":"Vid, edel og rund med myk innsvinging – virker som en gyllen glans mellom tre- og messingblåsere.","desc":"Utviklet fra det rundt 3,7 meter lange jakthornet og kveilet sammen i spiral. Fordi det hovedsakelig er trangt konisk og spiller i de høye naturtonene, låter det edelt, vidt og rundt – det danner den perfekte klanglige broen mellom treblåsere og dyp messing. Med høyre hånd dypt inne i sjallstykket kan høyden rundes av eller <em>stoppes</em> med metallisk snerr (cuivré).","demos":[{"label":"Hornrop (kvint & ters)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (tenor- & basstrombone)","tag":"Trinnløst trekk (7 posisjoner)","tagClass":"tag-lilac","range":"E – f² (med kvartventil ned til C, basstrombone ned til H₁)","tuning":"Ikke-transponerende klingende notasjon (B-grunntone)","role":"Fyldige akkordtepper, myke glissandoer & jazztrøkk","earTip":"Kraftig, klar lav-mellomtone-messing – og umiskjennelig så snart et sømløst trekkglissando glir fra tone til tone.","desc":"I stedet for ventiler forlenger en glatt U-bøyle det sylindriske røret over 7 halvtoneposisjoner. Utøveren kan finjustere intonasjonen rent på gehør og spille umiskjennelige trinnløse <strong>glissandoer</strong>.","demos":[{"label":"Trombone (lav-mellomtone-messing)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Tromboneglissando (trekk)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & eufonium","tag":"Bred konisk bass","tagClass":"tag-peach","range":"D1 – F4 (kontrabasstuba ned til B0)","tuning":"Bygget i F, Ess, C eller B","role":"Majestetisk subtyngde & fløyelsmyke dypharmonier","earTip":"Fyldig, rund og fløyelsdyp uten skarp summing – bærer hele messinggruppen som en myk pute.","desc":"Omtrent 3,7 m (F-tuba) til 5,5 m (B-tuba) med vidt, mykt konisk messingrør gir et overraskende varmt, rundt og mykt fundament uten skarp metallisk skraping. I janitsjarkorps danner tuba og det sangbare <em>eufoniet</em> den fløyelsmyke bunnen.","demos":[{"label":"Tubafundament (oktav + kvint)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Forvandle messing med dempere i lyttesammenligning","facts":[{"title":"Spissdemper (Straight Mute)","text":"Kjegleformet demper av aluminium eller fiber: kutter bass og gjør trompet/trombone lys, metallisk og sylskarp (jazz & filmmusikk)."},{"title":"Harmon-demper (Wah-Wah)","text":"Gjort ikonisk av Miles Davis: tetter sjallstykket helt med bare en liten åpning i midten – intim, summende, og en hånd over åpningen skaper den klassiske «wah-wah»-effekten. Miles Davis selv tok ut det lille røret i midten."},{"title":"Kopp-demper (Cup Mute) & plunger","text":"En kopp-demper runder av skarpheten til røykfylt mykhet; storbandmusikere får bokstavelig talt hornene til å «snakke» ved å åpne og lukke en gummi-<em>plunger</em> over klokkestykket."}],"demos":[{"label":"Åpen trompet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Spissdemper (spiss klang)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon- / Wah-Wah-demper","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Tangentinstrumenter","subtitle":"Hammere, plektre, orgelpiper, elektromekanikk & belg","intro":{"tag":"Polyfone kraftverk","tagClass":"tag-peach","chip":"Felles tangentgrensesnitt","heading":"Ett klaviatur – helt ulike klangverdener","body":"Piano, cembalo, pipeorgel, Fender Rhodes og trekkspill deler alle det samme intuitive 12-tangentoppsettet per oktav (7 hvite, 5 svarte), slik at én utøver kan dekke bass, fulle akkorder og melodi samtidig. Men det som skjer inni instrumentet når du trykker ned en tangent, er fysisk som natt og dag."},"items":[{"name":"Akustisk piano & konsertflygel","tag":"Anslåtte strenger (hammermekanikk)","tagClass":"tag-peach","range":"A0 – C8 (88 tangenter • 27,5 – 4 186 Hz)","tuning":"Likesvevende med strekkstemming (~230 strenger)","role":"Allsidig hovedinstrument i klassisk, jazz, pop & låtskriving","earTip":"Klart, dynamisk hammeranslag etterfulgt av lang, naturlig utklinging – enormt uttrykksfullt fra hviskende svakt til tordnende sterkt.","desc":"Filtkledde hammere <strong>slår an</strong> stramt spente stålstrenger (opptil 3 samstemte strenger per tone!) og spretter straks tilbake så strengene får klinge fritt. Når du trykker ned høyre <em>sustainpedal</em>, løftes alle dempere samtidig, slik at uanslåtte strenger klinger med i sympatisk resonans.","demos":[{"label":"Konsertflygel (pedalarpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo","tag":"Knipsede strenger (plektre / fjærpenner)","tagClass":"tag-sage","range":"F1 – F6","tuning":"Ofte historiske stemminger (Werckmeister / Vallotti)","role":"Barokk basso continuo & sprøtt sølvaktig anslag","earTip":"Metallisk, sølvaktig, raskt knips med kort utklinging og knapt noen volumforskjell – umiskjennelig barokk.","desc":"I stedet for hammere <strong>knipser</strong> et lite plekter (tradisjonelt ravnefjær, nå Delrin) på strengen når tangenten trykkes ned. Fingerkraften endrer knapt lydstyrken – kontraster skapes ved å trekke registre (4', 8', koplinger) og gjøre akkordene tynnere eller tettere. Rikt på lyse overtoner.","demos":[{"label":"Cembalo (sølvaktig knips)","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Pipeorgel & harmonium","tag":"Aerofon (vindlade & registre)","tagClass":"tag-lilac","range":"Pedal ned til 32' (C0 ≈ 16,4 Hz), registre opp til 1'","tuning":"Labial- og rørpiper etter fottall","role":"Monumental polyfoni med endeløs klang","earTip":"Tonen svekkes aldri etter anslaget – den fyller rommet med jevn full styrke helt til du løfter tangenten.","desc":"Når tangenter og pedaler trykkes ned, åpnes ventiler som slipper trykkluft inn i hundrevis eller tusenvis av metall- og trepiper. <em>Labialpiper</em> fløyter som digre blokkfløyter; <em>rørpiper</em> knurrer som klarinetter eller trompeter. En tone holder jevn full styrke helt til fingeren løftes! <strong>Harmoniet</strong> klinger derimot gjennom frittsvingende metalltunger – en slektning av trekkspill og munnspill.","demos":[{"label":"Pipeorgel (full registrering)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & stagepiano","tag":"Elektromekaniske metallstaver","tagClass":"tag-peach","range":"73 til 88 tangenter (E1 – E7)","tuning":"Metallstaver over magnetiske mikrofoner","role":"Jazz, neo-soul, popballader & lo-fi","earTip":"Klokkeaktig, varmt anslag (som et sart metallklokkespill) over en myk grunntone, ofte badet i myk tremolo.","desc":"Den legendariske <strong>Fender Rhodes</strong> slår an ekte metallstaver med filt-/gummihammere rett over magnetiske gitarlignende pickuper. Spilt svakt gløder den krystallmykt; slått hardere åpner den det klassiske varme «bjeffet». Moderne stagepianoer gjenskaper Rhodes, Wurlitzer og konsertflygler i bærbart format.","demos":[{"label":"Fender Rhodes (neo-soul-voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & clavinet","tag":"Tonehjul, trekkstenger & funk-ikoner","tagClass":"tag-sage","range":"2 manualer + basspedaler (C2 – C7)","tuning":"9 trekkstenger + roterende Leslie-kabinett","role":"Gospel, soul, jazztrio, funk & klassisk rock","earTip":"Sprøtt perkussivt tangentklikk ved anslag, kremet orgelklang og virvlende Leslie-glød.","desc":"<strong>Hammond B3</strong> blander sinusbølger som skapes elektromagnetisk av roterende tonehjul via 9 <em>trekkstenger</em> (i orgelfottall!) og sender dem gjennom en roterende <em>Leslie-høyttaler</em>. Det elektromekaniske <strong>clavinetet</strong> slår an ekte strenger med gummiputer – Stevie Wonders umiskjennelige funkvåpen.","demos":[{"label":"Hammond-trekkstenger (jazzvoicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Trekkspill & bandoneon","tag":"Fritunger + belg","tagClass":"tag-lilac","range":"F3 – A6 (diskantklaviatur; bassene klinger lavere)","tuning":"Fritungerekker (ofte lett ustemt for musette-glød)","role":"Tango, chanson, verdensmusikk, folkemusikk & samtidsmusikk","earTip":"Varm, pustende belgklang med sart svevning (tremolo) mellom lett forskjellig stemte tungerekker.","desc":"Å dra og skyve <em>belgen</em> sender luft forbi dusinvis av små metalltunger. Akkurat som på strykeinstrumenter kan utøveren la en tone svulme mens den holdes (crescendo på liggende tone!). <em>Bandoneonet</em>, oppfunnet i Tyskland, bærer tangoens gripende stemme.","demos":[{"label":"Trekkspill (musettemelodi)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Én tangent, fire fysiske verdener i direkte sammenligning","facts":[{"title":"Kurven gjør hele forskjellen","text":"Hør nøyaktig den samme C-durakkorden på alle fire instrumentene under: <em>piano</em> slår an og klinger sakte ut, <em>cembalo</em> knipser lyst og kort, <em>orgel</em> holder uendelig, og <em>Rhodes</em> klinger klokkeaktig mykt."},{"title":"Dynamikk med fingre vs. luft","text":"På piano og Rhodes styrer anslagshastigheten volumet direkte. På cembalo og pipeorgel endrer registrene fylden, mens belgtrykket former hver frase på trekkspill."}],"demos":[{"label":"Piano (C-dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (C-dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgel (C-dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C-dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Klimpreinstrumenter & gitarer","subtitle":"Nylon, stål, pickuper, elbass, harpe & verdens klimpreinstrumenter","intro":{"tag":"Klimpreimpuls","tagClass":"tag-sage","chip":"Klart anslag & naturlig utklinging","heading":"Hvor du slår an, former klangen","body":"Å slå an en streng med finger, negl eller plekter skaper en markant transient (anslag), etterfulgt av høye overtoner som dør ut raskere enn grunntonen. Slå an tett ved <strong>stolen</strong> (<em>sul ponticello</em>) for lys metallisk snert; slå an mykt over <strong>gripebrettet</strong> (<em>sul tasto</em>) for rund, harpelignende varme."},"items":[{"name":"Klassisk gitar (nylon) & stålstrengsgitar","tag":"Akustiske resonanskasser","tagClass":"tag-peach","range":"E2 – H5 (klingende • notert +1 oktav)","tuning":"Standard: E2 – A2 – D3 – G3 – H3 – E4","role":"Akkordkomp, fingerspill, flamenco & låtskriving","earTip":"Nylon låter mykt, rundt og treaktig; stålstrenger gnistrer merkbart lysere, lenger og mer metallisk.","desc":"Nylonstrengede <em>klassiske gitarer</em> sjarmerer med rund varme, tydelig skille mellom stemmer og mykt anslag. <em>Stålstrengsgitarer</em> har høyere strengespenning og skjærer rent gjennom tette mikser med gnistrende akkordslag.","demos":[{"label":"Klassisk gitar (nylon, varm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Stålstrengsgitar (lys)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elgitar & signalkjede","tag":"Magnetiske pickuper + forsterker","tagClass":"tag-lilac","range":"E2 – E6 (klingende • notert +1 oktav; pluss bend & flageoletter)","tuning":"E – A – D – G – H – E (pluss drop-stemminger)","role":"Funkriff, klare clean-klanger, crunch & syngende soloer","earTip":"Rent låter den krystallklart og direkte; med overdrive eller vreng forvandler tette overtoner tonene til syngende rockriff.","desc":"En massiv elgitar lager nesten ingen akustisk romlyd alene: trådspoler (<em>pickuper</em>) oversetter vibrerende stålstrenger til elektrisk strøm. <strong>Single coils</strong> (Strat/Tele) låter spenstig og glassklart; tospolede <strong>humbuckere</strong> (Les Paul) fjerner brum og pumper tykk, kremet mellomtone – brakt til live av forsterkere, overdrive og effekter.","demos":[{"label":"Elgitar clean (kvartvoicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elgitar overdrive (rockriff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Elbass (4-, 5-strengs & båndløs)","tag":"Bro mellom basstromme & harmoni","tagClass":"tag-sage","range":"E1 (eller H0 på 5-strengs) – G4 (klingende • notert +1 oktav)","tuning":"E1 – A1 – D2 – G2","role":"Groove-anker med trommer, harmonisk bunn på tvers av sjangre","earTip":"Fast, definert lavt anslag én oktav under gitaren – smelter rytme og akkordgrunntoner sammen til ett anker.","desc":"Ligger én oktav under gitaren og stemmes som kontrabass – men med bånd for presis intonasjon. Spilt med fingrene gløder den rundt og fyldig; med plekter biter den rent gjennom rockemikser; <strong>slap &amp; pop</strong> (tommelslag + napp) tenner funk; og <em>båndløs bass</em> glir med flytende vokalvibrato.","demos":[{"label":"Elbassgroove (oktav & kvint)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Konsertharpe (dobbelpedalharpe)","tag":"47 strenger & 7 dobbeltpedaler","tagClass":"tag-peach","range":"Cess1 – Gess7 (over 6,5 oktaver)","tuning":"Diatonisk (rød = C, blå/svart = F)","role":"Glitrende glissandoer, arpeggioer & orkestral glød","earTip":"Vektløs, klokkeaktig rislende klang med lang utklinging – umiskjennelig i sveipende harpeglissandoer.","desc":"Hver av konsertharpens 47 strenger tilsvarer ett diatonisk skalatrinn. Sju fotpedaler med tre hakk hver (♭, ♮, ♯) stemmer umiddelbart om hver oktav av et tonenavn mekanisk – slik at et glitrende glissando over alle strengene kan klinge i én enkelt akkord.","demos":[{"label":"Harpeglissando (pentatonisk)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolin & banjo","tag":"Kompakte folk- og akustiske farger","tagClass":"tag-sage","range":"D3 – A6 (banjo fra D3, mandolin fra G3, ukulele fra C4)","tuning":"Ukulele: G4–C4–E4–A4 • Mandolin: samme som fiolin","role":"Solrik akkompagnement, bluegrass, folk & indiepop","earTip":"Ukulelen er lett, lys og luftig; mandolinen glitrer med dobbeltstreng-tremolo; banjoen smeller klart fra trommeskinnet sitt.","desc":"Den hawaiiske <strong>ukulelen</strong> bruker 4 myke nylonstrenger i re-entrant stemming (øverste streng er stemt lyst!). <strong>Mandolinen</strong> har fire par stålstrenger stemt som en fiolin. På en <strong>banjo</strong> driver stolen et stramt trommeskinn – noe som gir den ultradirekte, spenstige snerten.","demos":[{"label":"Ukulele (solrikt klimprekomp)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (sprø twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Verdens klimpreinstrumenter: oud, sitar & koto","tag":"Globale strengetradisjoner","tagClass":"tag-lilac","range":"Ca. D2 – G5 (avhengig av tradisjon)","tuning":"Oud: båndløs (maqam) • Sitar: resonansstrenger","role":"Arabisk maqam-musikk, indiske ragaer & klassisk japansk musikk","earTip":"Oud låter varmt, rundt og treaktig uten bånd; sitar summer med glitrende overtoner over resonansstrenger.","desc":"Den båndløse arabiske <strong>ouden</strong> er den historiske forfaren til den europeiske lutten – det glatte gripebrettet åpner for kvarttoner og nøytrale terser. Den indiske <strong>sitaren</strong> har opptil 13 resonansstrenger som vever en glitrende overtoneglorie, mens Japans <strong>koto</strong> knipser 13 lange silke- eller nylonstrenger over flyttbare stoler.","demos":[{"label":"Oud (varm maqam-frase)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Hør anslagssted direkte: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (over gripebrettet)","text":"Å slå an nær midten av strengen fremhever grunntonen og varme lave overtoner – rundt, klokkeaktig og mykt."},{"title":"Sul ponticello (tett ved stolen)","text":"Å slå an rett ved stolen vekker høye overtoner – nøyaktig samme tone blir lys, metallisk, slank og skarp."}],"demos":[{"label":"Sul tasto (mykt over gripebrettet)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (lyst ved stolen)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektroniske & studioinstrumenter","subtitle":"Synthesizer-byggeklosser, FM, samplere, effekter & DAW","intro":{"tag":"Lyddesign & produksjon","tagClass":"tag-sage","chip":"Elektrofonisk & digitalt","heading":"Fra fysisk resonans til å forme lydbølger direkte","body":"Akustiske instrumenter arver klangfargen sin fra tre, messing eller skinn. Elektroniske instrumenter starter med rå elektriske spenninger eller digitale bølgeformer – så du kan forme nøyaktig hvor mange overtoner som finnes, hvor raskt en tone treffer og hvordan den utvikler seg over tid."},"items":[{"name":"Subtraktive synthesizere (analog & virtuell analog)","tag":"Oscillator + filter + envelope","tagClass":"tag-sage","range":"Hele det hørbare området (20 Hz subbass til ultradiskant)","tuning":"Volt/oktav eller MIDI (inkludert mikrotonalt)","role":"Massive basser, sagtanne-leads, fyldige analoge pads","earTip":"Rik, overtonetett kjerne som sveiper jevnt fra mørkt og dempet til strålende lyst når resonansfilteret åpnes og lukkes.","desc":"<strong>1. Oscillator (VCO)</strong> lager overtonerike råbølger som <em>sagtann</em> (alle deltoner – fet &amp; strykerlignende), <em>firkant/puls</em> (firkant: bare odde deltoner, smalere puls legger til like – hul til nasal), eller <em>trekant/sinus</em> (ren/sub). <strong>2. Filter (VCF)</strong> former lysheten med <em>cutoff</em> og <em>resonans</em>-sveip! <strong>3. Envelope (ADSR)</strong> styrer Attack, Decay, Sustain og Release.","demos":[{"label":"Sagtann-lead (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filtersveip (cutoff + resonans)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Varm analog pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, wavetable- & granulærsyntese","tag":"Digitale klangverdener","tagClass":"tag-lilac","range":"Rene toner til skiftende filmatiske teksturer","tuning":"Sample-nøyaktig / mikrostembar","role":"80-talls glassklokker & elpianoer, moderne bass & lydlandskaper","earTip":"Glassaktige, klokkelignende eller metallisk glitrende overtoner som forvandler seg raskt i selve anslaget.","desc":"<strong>FM-syntese</strong> (legendarisk i Yamaha DX7) modulerer hastigheten til én bølgeform i lydområdet med en annen – og skaper iskalde metallklokker, sprø 80-talls elpianoer og spenstige slap-basser helt uten filter. <strong>Wavetable-synther</strong> glir sømløst gjennom skiftende bølgeformer, mens <strong>granulærsynther</strong> kutter opptak i bittesmå 10–50 ms korn og vever glitrende lydskyer.","demos":[{"label":"FM-klokker / DX7-karakter","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Svevende pad-voicing","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplere, Mellotron & trommemaskiner (808 / 909 / MPC)","tag":"Sampling & stegsekvensering","tagClass":"tag-peach","range":"Fullt toneomfang via resampling","tuning":"Kromatisk spillbar via tangenter & pads","role":"Hip-hop, house, techno, popbeats & orkestermockuper","earTip":"Du kjenner igjen en 808-subbasslinje på den runde, dype sinustyngden med et kort basstrommetrøkk helt i starten.","desc":"En <strong>sampler</strong> fanger enhver lyd fra virkeligheten – kor, vinylbreaks, fottrinn – og legger den utover et klaviatur (foregrepet av den båndbaserte <em>Mellotronen</em>!). Klassiske trommemaskiner som Roland <em>TR-808</em> ga oss ikoniske syntetiske skarptrommer, klapp og kubjeller – og å forlenge den dype sinustrommen blir rett til moderne hip-hop- og trap-subbassmelodier!","demos":[{"label":"Hør 808-subbasslinje","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effekter & klangforming (klang, delay, chorus, drive)","tag":"Rom, bevegelse & metning","tagClass":"tag-lilac","range":"Etter ethvert signal – akustisk eller elektronisk","tuning":"Tørt / vått blandingsforhold","role":"Romdybde, rytmiske ekkoer & klangfarge","earTip":"Romklang pakker tonen inn i en myk romhale; delay gjentar den tydelig som et rytmisk ekko.","desc":"Effekter har blitt egne instrumenter: <strong>Romklang (reverb)</strong> simulerer ekte akustiske rom fra små stuer til enorme katedraler. <strong>Delay</strong> lager rytmiske ekkoer. <strong>Chorus &amp; phaser</strong> glitrer gjennom bittesmå tids- og faseforskyvninger, mens <strong>metning / overdrive</strong> gir varm harmonisk gnist.","demos":[{"label":"Tørt signal","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Romklang (rom)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (ekko)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuelle instrumenter & studiomiks","tag":"Den moderne arbeidsbenken i studio","tagClass":"tag-sage","range":"Databasert musikkmiljø","tuning":"Tonehøyde & automatisering i sanntid","role":"Komponering, arrangering, miksing & mastering","earTip":"Gode mikser føles rene og åpne fordi EQ, kompresjon og panorering gir hver lyd sin egen tydelige plass.","desc":"En moderne <em>Digital Audio Workstation (DAW)</em> samler båndmaskiner, effektrack og hele virtuelle orkestre på én skjerm. Via <strong>MIDI</strong> styrer du programvaresynther eller enorme samplebiblioteker, former frekvensrom med <strong>equalizere (EQ)</strong>, temmer topper med <strong>kompressorer</strong> og holder låter levende med <strong>automatisering</strong>.","demos":[{"label":"Hør varm synth-lagdeling","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"De 4 kjernebyggeklossene i enhver synthesizer","facts":[{"title":"1. Oscillator (OSC)","text":"Lager råbølgeformen (sinus, trekant, sagtann, firkant) og bestemmer tonehøyde og utgangspunktet for overtoner."},{"title":"2. Filter (VCF)","text":"Former lysheten som en meisel: et lavpassfilter kutter diskant, mens <em>resonans</em> fremhever grensefrekvensen."},{"title":"3. Envelope (ADSR)","text":"Former volum eller filter over tid: <em>Attack</em> (stigning), <em>Decay</em> (fall), <em>Sustain</em> (holdenivå) og <em>Release</em> (utklinging)."},{"title":"4. LFO (modulasjon)","text":"En langsom, uhørbar oscillator (0,1–10 Hz) som rytmisk beveger tonehøyde (vibrato), volum (tremolo) eller filterets grensefrekvens."}]}},"ensembles":{"title":"Orkestre, band & ensembler","subtitle":"Hvorfor dusinvis av instrumenter sammen forblir klare i stedet for grøt","intro":{"tag":"Arrangement & frekvensrom","tagClass":"tag-peach","chip":"Klanglig arbeidsdeling","heading":"Hemmeligheten bak god instrumentering: frekvens + rolle","body":"Når 80 symfonikere eller 5 rockemusikere spiller samtidig, må hvert instrument ha sitt eget <strong>frekvensfelt</strong> (bass, mellomtone, diskant) og en tydelig <strong>rytmisk eller harmonisk oppgave</strong>. Hvert klassisk ensemble har vokst fram for å løse akkurat det puslespillet."},"items":[{"name":"Symfoniorkesteret (~70–100 musikere)","tag":"4 klassiske familier","tagClass":"tag-peach","range":"Kontrabass-sub til pikkolofløyteglans (~29 Hz – > 4 kHz)","tuning":"Kammertone A4 = 440–443 Hz","role":"Enormt dynamisk spenn & orkestral fargepalett","earTip":"Et bredt, bærende strykerteppe som fundament, kronet med klare treblåsfarger og strålende messinghøydepunkter.","desc":"Hvorfor sitter over 50 strykere overfor bare 2–4 treblåsere eller messingblåsere? Fordi én trompet skjærer rett gjennom ti fioliner! Store strykergrupper vever den varme, bærende <em>klangveven</em>, solistiske treblåsere tegner smidige melodier, messingen reiser mektige høydepunkter, og pauker &amp; slagverk driver dramaet.","demos":[{"label":"Strykerteppe + messingfanfare","ensembleKey":"ens-orchestra"}]},{"name":"Kammermusikk (strykekvartett & blåsekvintett)","tag":"Solistisk gjennomsiktighet","tagClass":"tag-sage","range":"4–5 likeverdige stemmer i samtale","tuning":"Ren, levende ensembleintonasjon","role":"Intimt samspill som i firestemt SATB-sang","earTip":"Hver enkelt stemme forblir krystallklar å følge – som en nær samtale mellom fire likeverdige partnere.","desc":"En klassisk <strong>strykekvartett</strong> (2 fioliner, bratsj, cello) speiler et firestemt kor: enhetlig klangfarge, knivskarp klarhet og smidig kontrapunkt. <strong>Blåsekvintetten</strong> (fløyte, obo, klarinett, fagott + valthorn!) gjør det stikk motsatte – fem kontrasterende stemmer bundet mykt sammen av det varme hornet.","demos":[{"label":"Strykekvartett (4 stemmer bygger opp)","ensembleKey":"ens-quartet"}]},{"name":"Storband & jazzkombo","tag":"Kompgruppe vs. blåserekke","tagClass":"tag-lilac","range":"Tett jazzarrangering (blokkvoicinger)","tuning":"Swingfrasering & kall-og-svar","role":"Drivende walking bass & trommer under stablede blåsere","earTip":"En jevn swingpuls fra ridecymbal og walking bass under stramme, synkoperte blåserstøt.","desc":"Storband deler seg rent i to: <strong>kompgruppen</strong> (trommer, kontrabass/elbass, piano, gitar) leverer uavbrutt groove, swing og akkorder, mens <strong>blåserekken</strong> (5 saksofoner, 4 tromboner, 4 trompeter) kaster skarpe jazzvoicinger (som <em>Drop-2-akkorder</em>) frem og tilbake i medrivende kall-og-svar.","demos":[{"label":"Storband (walking bass + blåserekke)","ensembleKey":"ens-bigband"}]},{"name":"Moderne pop-, rock- & funkband","tag":"Tydelige frekvensfelt","tagClass":"tag-peach","range":"Subbassgulv til vokalpresens og luft","tuning":"Tett samspill mellom basstromme & bass","role":"Stram groove, fengende hooks & tydelig vokal i fokus","earTip":"Basstromme og elbass sveiser gulvet sammen, skarptrommen markerer 2 & 4, og tangenter/gitarer fyller mellomtonen med plass til vokalen.","desc":"<strong>Basstromme + bassgitar (eller 808)</strong> låser seg sammen i dypbassen (40–250 Hz). <strong>Skarptromme &amp; hi-hat</strong> rammer inn rytmen. <strong>Gitarer, tangenter eller synther</strong> fyller den varme mellomtonen (300 Hz – 3 kHz), men trekker seg høflig litt tilbake i versene for å gi pusterom til <strong>hovedvokalen</strong> (1–4 kHz).","demos":[{"label":"Bandgroove (trommer + bass + piano)","ensembleKey":"ens-rockband"}]},{"name":"Kor & vokalensemble (SATB)","tag":"Stemmer som instrument","tagClass":"tag-lilac","range":"Bass E2 til sopran C6 (SATB)","tuning":"Fleksibel ren intonasjon uten faste tangenter","role":"Sømløs akkordblanding, tekst & menneskelig varme","earTip":"Sømløs blanding av sopran, alt, tenor og bass – ofte renere og mer strålende a cappella enn noe tangentinstrument.","desc":"Et blandet kor deler seg som en strykekvartett i fire stemmegrupper (<strong>sopran, alt, tenor, bass</strong>). Fordi menneskestemmer kan justere tonehøyden trinnløst, låser rene terser og kvinter seg svevningsfritt – en glød du hører ekstra tydelig i barbershop og a cappella.","demos":[{"label":"SATB-kor (bass → sopran)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Gylne regler for gjennomsiktig ensemblespill","facts":[{"title":"Gi alle sitt eget frekvensgulv","text":"Hvis bass, venstre hånd på piano og trombone alle spiller tette akkorder under 150 Hz samtidig, blir det grøt med én gang. Gode arrangementer fordeler bass, mellomtone og diskant rent."},{"title":"Spørsmål og svar (Call & Response)","text":"I stedet for at alle spiller uavbrutt, bytter gruppene på: mens vokalen bærer melodien, hviler blåserne – og hopper inn i pausene."},{"title":"Scene- & stereodybde","text":"I en konsertsal sitter de svakere strykerne foran mens kraftig messing og slagverk sitter bakerst; i studio sprer panorering instrumentene til venstre, midten og høyre."}]}}};
const MODES_ENCYCLOPEDIA_NO = [{"id":"lydian","name":"Lydisk","family":"major","familyLabel":"Durfamilien","brightness":"1 / 7 • Strålende & svevende","badgeClass":"badge-peach","rootLabel":"C","stammton":"4. modus av durskalaen (som C-dur fra F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Forstørret kvart (♯4, f.eks. Fiss over C)","vamp":"I – II (C – D)","desc":"Den lyseste av alle sju diatoniske modi. Å heve kvarten til ♯4 fjerner den klassiske halvtonegnisningen mot stor ters – og gir lydisk sin vektløse, drømmende, filmatiske svev.","usage":"<strong>Musikalsk bruk:</strong> Stor favoritt for undring, sci-fi &amp; filmmusikk (John Williams <em>E.T.</em>, <em>The Simpsons</em>-temaet, Danny Elfman), uttrykksfull gitarsolo (Joe Satriani, Steve Vai) og svevende maj7(♯11)-akkorder i jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jonisk (dur)","family":"major","familyLabel":"Durfamilien","brightness":"2 / 7 • Balansert & klar","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. modus – vår vanlige durskala (C-dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Ren kvart (4) + skarp ledetone (7 → 1)","vamp":"I – IV – V – I","desc":"Klassisk dur. Tritonusen mellom trinn 4 og 7 klemmer seg rent inn mot grunntone og ters – og skaper umiskjennelig stabilitet, klarhet og oppløsning.","usage":"<strong>Musikalsk bruk:</strong> Grunnpilaren i vestlig funksjonsharmonikk, klassiske symfonier, oppløftende poprefrenger og folkemelodier der klarhet og glede står i sentrum.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Miksolydisk","family":"major","familyLabel":"Durfamilien","brightness":"3 / 7 • Jordnær & drivende","badgeClass":"badge-peach","rootLabel":"C","stammton":"5. modus av durskalaen (som C-dur fra G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Liten septim (♭7, f.eks. B over C)","vamp":"I – ♭VII (C – B)","desc":"En durmodus som bytter ut den stramme klassiske ledetonen med en avslappet ♭7 – og gir umiddelbart bluespreget, selvsikker rockegroove.","usage":"<strong>Musikalsk bruk:</strong> Hovedmodus i klassisk rock, funk, keltisk folkemusikk og reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), og førstevalget i jazz over dominantseptimakkorder (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorisk","family":"minor","familyLabel":"Mollfamilien","brightness":"4 / 7 • Fløyelsmyk & groovy","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2. modus av durskalaen (som C-dur fra D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Hevet stor sekst i moll (♮6, f.eks. A over C)","vamp":"i – IV (Cm – F)","desc":"Midt i lyshetsspekteret: liten ters og liten septim lyst opp av en soulfull stor sekst (♮6). Kul, stilig, aldri overdrevent tragisk – ren fremdrift.","usage":"<strong>Musikalsk bruk:</strong> Ubestridt mester i funk, soul, modal jazz og progrock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) samt keltiske folkemelodier.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eolisk (ren moll)","family":"minor","familyLabel":"Mollfamilien","brightness":"5 / 7 • Alvorlig & melankolsk","badgeClass":"badge-sage","rootLabel":"C","stammton":"6. modus av durskalaen (som C-dur fra A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Liten sekst (♭6, f.eks. Ass) + liten septim (♭7)","vamp":"i – ♭VI – ♭VII (Cm – Ass – B)","desc":"Ren moll. Å senke seksten til ♭6 bare én halvtone over kvinten skaper stor patos, drama og dypt øm lengsel.","usage":"<strong>Musikalsk bruk:</strong> Overalt i rockeballader, pophymner i moll (Adele, <em>All Along the Watchtower</em>), R&amp;B og episke filmtrailere. I motsetning til dorisk lys ♮6 sukker ♭6 mykt ned i kvinten.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygisk","family":"minor","familyLabel":"Mollfamilien","brightness":"6 / 7 • Mørk & eksotisk","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3. modus av durskalaen (som C-dur fra E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Liten sekund rett over grunntonen (♭2, f.eks. Dess → C)","vamp":"i – ♭II (Cm – Dess)","desc":"Å legge en skarp halvtonegnisning rett over tonika gir umiddelbar mystikk og spansk-midtøstlig preg. Denne ♭2 lener seg rett ned mot grunntonen igjen.","usage":"<strong>Musikalsk bruk:</strong> Sjelen i spansk flamenco (ofte med stor ters som <em>frygisk dominant</em>), heavy metal &amp; djent (Metallica), mørke trapbeats og spenningsmusikk i thrillere.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrisk","family":"minor","familyLabel":"Mollfamilien","brightness":"7 / 7 • Forminsket & ustabil","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7. modus av durskalaen (som C-dur fra H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Forminsket kvint (♭5, f.eks. Gess) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Dess)","desc":"Den eneste diatoniske modusen som mangler en stabil ren kvint over grunntonen. I stedet er selve tonikatreklangen forminsket / halvforminsket (m7♭5), full av uro.","usage":"<strong>Musikalsk bruk:</strong> Sjelden som hel hovedtoneart (f.eks. følelsen i Björks <em>Army of Me</em>, progmetal), men uunnværlig i jazz over halvforminskede akkorder (iiø7 i moll-ii–V–i-vendinger) og spenningsmusikk.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonisk moll (bonusvariant)","family":"variant","familyLabel":"Mollvariant","brightness":"Dramatisk • Klassisk, nyklassisk & Midtøsten","badgeClass":"badge-peach","rootLabel":"C","stammton":"Ren moll med hevet 7. trinn som ledetone (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Ledetone (stor septim, 7) + forstørret sekundsprang (♭6 → 7, 3 halvtoner!)","vamp":"i – V7 (Cm – G7)","desc":"Kombinerer eolisk mørk ♭6 med en lys durledetone (7). Mellom dem åpner det seg et uttrykksfullt trehalvtoners sprang (♭6 til 7) som straks leder tankene til barokkdrama, tango eller midtøstlig ornamentikk.","usage":"<strong>Musikalsk bruk:</strong> Gir molltonearter en ekte dur-V7-dominant (Bach, Mozart, flamenco, nyklassisk gitar som Yngwie Malmsteen). Dens 5. modus gir <em>frygisk dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodisk moll (jazzmoll)","family":"variant","familyLabel":"Mollvariant","brightness":"Elegant • Film noir, moderne jazz & fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Akkurat som dur, bare med liten ters (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 kombinert med hevet ♮6 og ledetone 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Opprinnelig brukt oppadgående for å jevne ut det store spranget i harmonisk moll (før man gikk tilbake til ren moll nedadgående). Moderne jazz beholder denne stramme hevede formen begge veier som et eget harmonisk univers.","usage":"<strong>Musikalsk bruk:</strong> Den grublende detektiv-film-noir-klangen (mMaj7) og moderskalaen til jazzfavoritter som lydisk dominant (4. modus) og alterert skala (7. modus).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_NO = [{"id":"key-0","group":"neutral","sigBadge":"0 fortegn","majorName":"C-dur","minorName":"a-moll","rootMidi":60,"minorMidi":57,"accidentalList":"Ingen kryss eller b-er (bare hvite tangenter)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Klassisk startpunkt på piano, blokkfløyte & sangoppvarming"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G-dur","minorName":"e-moll","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fiss (ledetone til G)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fiss°","instrumentTip":"Elsket av strykere (løse G/D/A/E-strenger) & akustisk gitar"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D-dur","minorName":"h-moll","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fiss, Ciss","chords":"I D · ii Em · iii Fissm · IV G · V A · vi Hm · vii° Ciss°","instrumentTip":"Briljant, festlig orkestertoneart (barokktrompeter, fiolin, cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A-dur","minorName":"fiss-moll","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fiss, Ciss, Giss","chords":"I A · ii Hm · iii Cissm · IV D · V E · vi Fissm · vii° Giss°","instrumentTip":"Åpen, glødende og uanstrengt på gitar og strykere"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E-dur","minorName":"ciss-moll","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fiss, Ciss, Giss, Diss","chords":"I E · ii Fissm · iii Gissm · IV A · V H · vi Cissm · vii° Diss°","instrumentTip":"Typisk elgitar-, blues- og klassisk rock-toneart (dyp løs E-streng)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"H-dur (= Cess-dur)","minorName":"giss-moll (= ass-moll)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fiss, Ciss, Giss, Diss, Aiss (enharmonisk Cess-dur med 7♭)","chords":"I H · ii Cissm · iii Dissm · IV E · V Fiss · vi Gissm · vii° Aiss°","instrumentTip":"Overraskende ergonomisk under pianofingrene fordi alle 5 svarte tangenter ligger naturlig til rette"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fiss-dur / Gess-dur","minorName":"diss-moll / ess-moll","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fiss, Ciss, Giss, Diss, Aiss, Eiss) eller 6♭ (B, Ess, Ass, Dess, Gess, Cess)","chords":"I Fiss/Gess · ii Gissm/Assm · iii Aissm/Bm · IV H/Cess · V Ciss/Dess · vi Dissm/Essm · vii° Eiss°/F°","instrumentTip":"Ligger rett overfor C-dur i sirkelen (tritonuspol!). Enharmonisk veikryss"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Dess-dur (= Ciss-dur)","minorName":"b-moll (= aiss-moll)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: B, Ess, Ass, Dess, Gess (enharmonisk Ciss-dur med 7♯)","chords":"I Dess · ii Essm · iii Fm · IV Gess · V Ass · vi Bm · vii° C°","instrumentTip":"Elsket romantisk piano-, soul- og jazzballadetoneart (fløyelsmyk under svarte tangenter)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Ass-dur","minorName":"f-moll","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: B, Ess, Ass, Dess","chords":"I Ass · ii Bm · iii Cm · IV Dess · V Ess · vi Fm · vii° G°","instrumentTip":"Stor favoritt i jazzstandarder, janitsjarkorps & R&B-/popballader"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Ess-dur","minorName":"c-moll","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: B, Ess, Ass","chords":"I Ess · ii Fm · iii Gm · IV Ass · V B · vi Cm · vii° D°","instrumentTip":"Heroisk symfonitoneart (Beethovens Eroica); ideell for altsaksofon & messing"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"B-dur","minorName":"g-moll","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: B, Ess","chords":"I B · ii Cm · iii Dm · IV Ess · V F · vi Gm · vii° A°","instrumentTip":"Hverdagstoneart i jazz, storband, brassband & B-trompeter/-klarinetter"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F-dur","minorName":"d-moll","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: B (H senket til B)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Varm, pastoral klang; behagelig leie for horn, fløyter & kor"}];
const CIRCLE_OF_FIFTHS_NO_DATA = {"C":{"sig":"0 fortegn","major":"C-dur","minor":"a-moll","enharmonic":"","acc":"Ingen kryss eller b-er (bare hvite tangenter på pianoet)","trick":"Nullpunktet kl. 12 i kvintsirkelen: alle stamtonene som referanse.","vibe":"Åpen og nøytral: ideell å starte med, for kor og bladlesing."},"G":{"sig":"1 kryss (♯)","major":"G-dur","minor":"e-moll","enharmonic":"","acc":"1♯: Fiss (ledetone til G)","trick":"Siste kryss (Fiss) + 1 halvtone opp = G-dur.","vibe":"Åpen og klangrik på akustisk gitar, strykere og i folk/pop."},"D":{"sig":"2 kryss (♯)","major":"D-dur","minor":"h-moll","enharmonic":"","acc":"2♯: Fiss, Ciss","trick":"Siste kryss = Ciss → 1 halvtone opp = D-dur.","vibe":"Strålende toneart for strykere, rock og orkester."},"A":{"sig":"3 kryss (♯)","major":"A-dur","minor":"fiss-moll","enharmonic":"","acc":"3♯: Fiss, Ciss, Giss","trick":"Siste kryss = Giss → 1 halvtone opp = A-dur.","vibe":"Varm og lys på gitar, fiolin og for sang."},"E":{"sig":"4 kryss (♯)","major":"E-dur","minor":"ciss-moll","enharmonic":"","acc":"4♯: Fiss, Ciss, Giss, Diss","trick":"Siste kryss = Diss → 1 halvtone opp = E-dur.","vibe":"Elgitarens, bluesens og den klassiske rockens hjemmebane."},"B":{"sig":"5 kryss (♯) / 7♭","major":"H-dur","minor":"giss-moll","enharmonic":"Enharmonisk: Cess-dur (7♭) / ass-moll","acc":"5♯: Fiss, Ciss, Giss, Diss, Aiss","trick":"Siste kryss = Aiss → 1 halvtone opp = H-dur.","vibe":"Ligger overraskende godt under fingrene på piano (bruker alle 5 svarte tangenter)."},"F#":{"sig":"6 kryss / 6 b-er","major":"Fiss-dur","minor":"diss- / ess-moll","enharmonic":"Enharmonisk bro kl. 6: Fiss-dur (6♯) klinger nøyaktig likt som Gess-dur (6♭: Gess–Ass–B–Cess–Dess–Ess–F).","acc":"6♯: Fiss, Ciss, Giss, Diss, Aiss, Eiss  (eller 6♭: B, Ess, Ass, Dess, Gess, Cess)","trick":"Rett overfor C-dur (tritonuspol!): herfra er b-er ofte lettere å lese.","vibe":"Rik, glitrende klangfarge, elsket i gospel, R&B og impresjonisme."},"Db":{"sig":"5 b-er (♭) / 7♯","major":"Dess-dur","minor":"b-moll","enharmonic":"Enharmonisk: Ciss-dur (7♯) / aiss-moll","acc":"5♭: B, Ess, Ass, Dess, Gess","trick":"Den nest siste b-en er Dess → Dess-dur!","vibe":"Fløyelsmyk og romantisk, elsket av jazzpianister og i ballader."},"Ab":{"sig":"4 b-er (♭)","major":"Ass-dur","minor":"f-moll","enharmonic":"","acc":"4♭: B, Ess, Ass, Dess","trick":"Nest siste b = Ass → Ass-dur.","vibe":"Myk og bred: en ekte klassiker for jazzstandarder, soul og blåsere."},"Eb":{"sig":"3 b-er (♭)","major":"Ess-dur","minor":"c-moll","enharmonic":"","acc":"3♭: B, Ess, Ass","trick":"Nest siste b = Ess → Ess-dur.","vibe":"Edel og kraftfull for messingblåsere, altsaksofon og symfoniorkester."},"Bb":{"sig":"2 b-er (♭)","major":"B-dur","minor":"g-moll","enharmonic":"","acc":"2♭: B, Ess","trick":"Nest siste b = B → B-dur.","vibe":"Hovedtonearten i storband, trompet, klarinett og moderne jazz."},"F":{"sig":"1 b (♭)","major":"F-dur","minor":"d-moll","enharmonic":"","acc":"1♭: B (H senkes til B)","trick":"Den eneste du lærer utenat: én b ved nøkkelen er alltid F-dur.","vibe":"Varm og pastoral, elsket av kor, horn og viseballader."}};
const CIRCLE_ROLES_NO = {"major":{"I":"Tonika","ii":"Supertonika","iii":"Mediant","IV":"Subdom.","V":"Dominant","V7":"Dom. 7","vi":"Parallellmoll","vii°":"Form. ledetone"},"minor":{"i":"Molltonika","ii°":"Forminsket","III":"Parallell-dur","iv":"Mollsubdom.","v":"Nat. dom.","V7":"Harm. dom. 7","VI":"Submediant","VII":"Subtonika"}};
registerKnowledgeBundle("no",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_NO,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_NO,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_NO,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_NO,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_NO,"melodyReferenceCopy":MELODY_REFERENCE_COPY_NO,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_NO,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_NO,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_NO,"solfegeSteps":SOLFEGE_STEPS_NO,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_NO,"knowledgeArticles":KNOWLEDGE_ARTICLES_NO,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_NO,"physicsOvertones":PHYSICS_OVERTONES_NO,"categoryHelpGuides":CATEGORY_HELP_GUIDES_NO,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_NO,"instrumentModules":INSTRUMENT_MODULES_DATA_NO,"modesEncyclopedia":MODES_ENCYCLOPEDIA_NO,"keysCircleData":KEYS_CIRCLE_DATA_NO},"renderers":{"arranging":renderArrangingReferenceHTML_NO,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_NO,"instrumentModule":renderInstrumentModuleHTML_NO,"intervalNamingGuide":getIntervalNamingGuideHTML_NO,"keys":renderKeysReferenceHTML_NO,"modes":renderModesReferenceHTML_NO,"notation":renderNotationReferenceHTML_NO,"physics":renderPhysicsReferenceHTML_NO,"rhythmInstruments":renderRhythmInstrumentsHTML_NO,"rhythm":renderRhythmReferenceHTML_NO,"singAndPlay":renderSingAndPlayReferenceHTML_NO,"vocals":renderVocalsReferenceHTML_NO},"circleData":CIRCLE_OF_FIFTHS_NO_DATA,"circleRoles":CIRCLE_ROLES_NO});
