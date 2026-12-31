// Lauscher • Wissen (nl) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_NL() {
  return `
    <!-- 1. Wat is arrangeren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Wat is arrangeren?</span>
        <span class="k-ratio-chip">Schets → Volledige partituur</span>
      </div>
      <h4>De kunst om van een muzikaal idee een levend klankbeeld te maken</h4>
      <p>
        Als de <strong>compositie</strong> de bouwtekening van een nummer is (de hoofdmelodie, basisakkoorden en tekst), dan vormt het <strong>arrangeren</strong> de complete architectuur, belichting, het kleurenpalet en de regie: <em>Wie speelt wat, wanneer, in welk octaaf, met welk ritme, welke dynamiek en welke klankkleur?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentatie &amp; klankkleur</strong>
          Kiezen welke instrumenten of stemmen de hoofdmelodie, baslijn, harmonische liggers en ritmische puls dragen — en hoe hun klankkleuren samensmelten.
        </div>
        <div class="physics-fact-item">
          <strong>Vorm &amp; spanningsboog</strong>
          Het vormgeven van de emotionele reis, van een intiem intro via coupletten en pre-chorussen naar de climax, brug en outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; ligging (voicing)</strong>
          Noten verdelen over diepe bas, warm middengebied en heldere hoge tonen, zodat elk instrument ademruimte heeft zonder dat het modderig klinkt.
        </div>
        <div class="physics-fact-item">
          <strong>Textuur, dialoog &amp; ruimte</strong>
          Bepalen wanneer iedereen samen speelt (<em>tutti</em>), wanneer één instrument antwoordt in zangpauzes en wanneer juist stilte voor kippenvel zorgt.
        </div>
      </div>
    </article>

    <!-- 2. Doel & toepassingen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Doel &amp; praktijktoepassingen</span>
        <span class="k-ratio-chip">Waarom we arrangeren</span>
      </div>
      <h4>Waarvoor gebruik je arrangeren — en waarom maakt het zo’n groot verschil?</h4>
      <p>
        Precies hetzelfde nummer met dezelfde vier akkoorden kan klinken als een <strong>intieme pianoballade</strong>, een <strong>stuwende funkgroove</strong>, een <strong>vierstemmig a-capellakoorwerk</strong> of een <strong>epische orkestrale filmmuziek</strong>. Het arrangement bepaalt het genre, de emotionele lading en de transparantie:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. De aandacht van de luisteraar sturen:</strong> Het menselijk oor kan hooguit <strong>2 tot 3 gelijktijdige muzikale elementen</strong> bewust volgen. Een goed arrangement maakt in het middengebied ruimte voor de zang of solomelodie, in plaats van die onder concurrerende partijen te begraven.
        </li>
        <li>
          <strong>2. Emotie &amp; stijl vertalen:</strong> Aangehouden strijkersakkoorden scheppen warmte en weidsheid, strakke blazersstoten geven energie en een enkele tokkelende gitaar brengt nabijheid en kwetsbaarheid.
        </li>
        <li>
          <strong>3. Luistermoeheid voorkomen (het gelaagdheidsprincipe):</strong> Als elk instrument vanaf maat 1 non-stop meespeelt, haakt het oor na 30 seconden af. Door sectie voor sectie lagen toe te voegen en weg te laten, blijft elk refrein en couplet fris klinken.
        </li>
        <li>
          <strong>4. Muziek aanpassen aan echte ensembles:</strong> Of je nu schrijft voor een schoolband, strijkkwartet, SATB-koor, jazzbigband of solopiano: arrangeren stemt een stuk precies af op de beschikbare instrumenten, toonbereiken en spelers.
        </li>
        <li>
          <strong>5. Overgangen &amp; “muzikale lijm” bouwen:</strong> Opmaten, drumfills, lopende baslijnen, crescendo’s en plotselinge stiltes (<em>breaks</em>) verbinden secties zodat elke overgang vanzelfsprekend aanvoelt.
        </li>
      </ul>
    </article>

    <!-- 3. De 4 muzikale lagen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Het 4-lagenmodel</span>
        <span class="k-ratio-chip">Muzikale rollen</span>
      </div>
      <h4>De 4 essentiële rollen in vrijwel elk arrangement</h4>
      <p>
        Of het nu gaat om popproducties, jazzensembles of orkestpartituren: heldere arrangementen verdelen instrumenten in <strong>vier duidelijke functionele rollen</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hoofdmelodie / Focus (voorgrond):</strong> De zangstem of het solo-instrument dat de primaire melodie en het verhaal draagt. Al het andere ondersteunt deze lijn.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elektrische bas, contrabas, tuba, linkerhand piano) en drums/percussie grijpen in elkaar om de harmonische grondtoon en de ritmische puls te verankeren.</li>
        <li><strong>3. Harmonische opvulling &amp; begeleiding (middengrond):</strong> Strijkers, koorakkoorden, orgel-/synthpads of ritmische gitaar-/pianoakkoorden zorgen voor harmonische kleur en warmte.</li>
        <li><strong>4. Tegenmelodie, fills &amp; klankaccenten:</strong> Korte melodische antwoorden, tegenstemmen of hoge accenten, precies geplaatst in de ruimtes waar de hoofdmelodie even ademhaalt.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Kale schets (alleen melodie &amp; grondtoon)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Volledig 4-lagenarrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, liggingen & frequentiescheiding -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; liggingen</span>
        <span class="k-ratio-chip">Helderheid vs. modder</span>
      </div>
      <h4>Waarom sommige arrangementen glashelder klinken — en andere modderig</h4>
      <p>
        De meest gemaakte fout bij het arrangeren is om piano, gitaar en strijkers allemaal volle akkoorden te laten spelen in precies hetzelfde middenoctaaf (<code>C3–C4</code>), waardoor ze elkaar maskeren en de zang verdringen.
      </p>
      <ul class="k-physics-list">
        <li><strong>De boventoonregel (wijd in de laagte, dicht in de hoogte):</strong> Onder <code>C3</code> vallen dicht bij elkaar liggende noten in dezelfde kritische band van ons gehoor. Nauwe tertsen of secundes in de bas klinken modderig en rommelig (<em>Low-Interval Limit</em>). Veranker het lage register met <strong>grondtonen, octaven en kwinten</strong>, en plaats tertsen, septiemen en kleurtonen (<code>9, 11, 13</code>) in het midden- en hoge register!</li>
        <li><strong>Nauwe ligging vs. wijde / Drop-2-ligging:</strong> Door de op één na hoogste noot van een nauw vierklankakkoord een octaaf omlaag te verplaatsen (<em>Drop-2</em>), ontstaat meteen een rijke, brede, filmische klank voor strijkers, blazers of koor.</li>
        <li><strong>Ritmische complementariteit:</strong> Als twee instrumenten hetzelfde register delen, geef ze dan contrasterende ritmes — bijvoorbeeld aangehouden hele noten van strijkers gecombineerd met strakke zestiende aanslagen op een akoestische gitaar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Modderig: nauwe tertsen opgepropt in de bas</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Helder: open studioligging (wijd laag, kleurrijk hoog)</button>
      </div>
    </article>

    <!-- 5. Spanning in de tijd: vraag & antwoord, contrapunt & drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamiek &amp; dialoog</span>
        <span class="k-ratio-chip">Vraag &amp; antwoord • De drop</span>
      </div>
      <h4>Hoe je een stuk van 4 minuten van begin tot eind boeiend houdt</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Vraag &amp; antwoord (Call &amp; Response):</strong> Wanneer de zangstem een frase afrondt en twee tellen rust heeft, antwoordt een blazersloopje, gitaarmotief of pianofill precies in die open ruimte — zo wordt begeleiding een gesprek.
        </li>
        <li>
          <strong>Tegenbeweging &amp; tegenmelodie:</strong> Een sterke tegenmelodie beweegt in de <em>tegengestelde richting</em> van de hoofdmelodie (stijgend wanneer de zang daalt) of beweegt juist terwijl de hoofdmelodie een lange noot aanhoudt.
        </li>
        <li>
          <strong>Kracht door weglating (“De drop”):</strong> Vaak ontstaat het grootste emotionele effect niet door vijf extra sporen toe te voegen, maar door bijna alles <strong>plotseling weg te laten</strong> (bijvoorbeeld één maat lang alleen zang en bas of kickdrum), voordat het hele ensemble weer invalt.
        </li>
        <li>
          <strong>Octaafverbreding in het refrein:</strong> De melodie een octaaf hoger verdubbelen terwijl de bas een octaaf lager zakt, trekt het klankbeeld zowel naar boven als naar beneden open.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Vraag &amp; antwoord (melodie vraagt, begeleiding antwoordt)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrapunt in tegenbeweging (stemmen gaan uit elkaar)</button>
      </div>
    </article>

    <!-- 6. Reharmonisatie & 5-puntschecklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisatie &amp; checklist</span>
        <span class="k-ratio-chip">Nieuw licht op dezelfde noten</span>
      </div>
      <h4>De emotionele lading veranderen zonder één noot van de melodie aan te passen</h4>
      <p>
        Een van de meest expressieve technieken bij het arrangeren is <strong>reharmonisatie</strong>: de melodie blijft 100% gelijk, terwijl je de akkoorden eronder vervangt — bijvoorbeeld een eenvoudig <code>C majeur (I)</code> door een warm <code>Fmaj7 (IVmaj7)</code>, een bitterzoet <code>Fm6 (iv6)</code> of een rijk <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodie (E–D–C) over eenvoudige drieklanken (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exact dezelfde melodie filmisch gereharmoniseerd</button>
      </div>
      <div class="k-meta-box">
        <div><strong>De 5-vragenchecklist voor je eigen arrangementen:</strong></div>
        <div>1. <strong>Wie staat er nu in de schijnwerpers?</strong> Op elk moment mag maar één element de hoofdrol opeisen.</div>
        <div>2. <strong>Waar zitten de ademruimtes?</strong> Plaats fills en tegenstemmen in de rusten van de hoofdmelodie.</div>
        <div>3. <strong>Is het laag opgeruimd?</strong> Vermijd nauwe tertsen onder <code>C3</code> — veranker de bas met grondtonen, kwinten en octaven.</div>
        <div>4. <strong>Hoor je meteen het verschil tussen couplet en refrein?</strong> Varieer in registerbreedte, ritmische dichtheid en het aantal instrumenten.</div>
        <div>5. <strong>De mute-test:</strong> Zet een spoor even stil. Als het nummer het niet mist, geef die partij dan een duidelijke eigen rol of laat haar moedig weg!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Naar ensembles &amp; orkesten →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Naar cadensen &amp; harmonie →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Naar akoestiek &amp; boventonen →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_NL() {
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
}
function renderInstrumentModuleHTML_NL(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_NL[refKey];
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
        <span class="inst-meta-pill">Bereik: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Rol:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Techniek &amp; luistertips</span>
        <span class="k-ratio-chip">Verdieping</span>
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
function getIntervalNamingGuideHTML_NL() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Actief: P / G / k" : "Actief: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Naamgeving &amp; Symbolen</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Hoe intervalsymbolen werken (letter + cijfer)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Elke intervalafkorting vat twee gegevens samen in twee tekens: het <strong>cijfer</strong> telt de toonladderstappen, terwijl de <strong>voorletter</strong> de exacte grootte in halve tonen bepaalt.</p>
        <ul class="k-physics-list">
          <li><strong>1. Het cijfer (<code>1</code>–<code>9</code>) telt toonladderstappen:</strong> Van <code>1</code> = prime (dezelfde noot), <code>2</code> = secunde, <code>3</code> = terts, <code>4</code> = kwart, <code>5</code> = kwint, <code>6</code> = sext, <code>7</code> = septiem, <code>8</code> = octaaf tot <code>9</code> = none.</li>
          <li><strong>2. Reine intervallen (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> en <code>P8</code> komen in slechts één reine vorm voor — open, stabiele frequentieverhoudingen zonder verdeling in groot en klein.</li>
          <li><strong>3. Grote &amp; kleine paren (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Deze vijf grootten bestaan in twee varianten die <strong>1 halve toon</strong> van elkaar verschillen:<br>
            – <strong>Internationaal (<code>P / M / m</code>):</strong> hoofdletter <strong><code>M</code></strong> (<em>Major</em> = groot) duidt het wijdere, helderdere interval aan; kleine letter <strong><code>m</code></strong> (<em>minor</em> = klein) ligt 1 halve toon dichterbij (bijv. <code>M3</code> vs. <code>m3</code>). Hoofdlettergebruik is hier essentieel!<br>
            – <strong>Duits (<code>P / G / k</code>):</strong> hoofdletter <strong><code>G</code></strong> (<em>Groß</em> = groot) vs. kleine letter <strong><code>k</code></strong> (<em>klein</em>, bijv. <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Deelt het octaaf precies doormidden op <strong>6 halve tonen</strong>, pal tussen <code>P4</code> en <code>P5</code> (overmatige kwart / verminderde kwint).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Actieve symbolen:</strong> Secunden: <code>${sym("m2")}</code> (1 HT) vs. <code>${sym("M2")}</code> (2 HT) · Tertsen: <code>${sym("m3")}</code> (3 HT) vs. <code>${sym("M3")}</code> (4 HT)</div>
          <div><strong>Aanpassen:</strong> Wissel op elk moment tussen <strong>Internationaal (P / M / m)</strong> en <strong>Duits (P / G / k)</strong> via <strong>App-instellingen → Muzikale notatie → Intervalnaamgeving</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_NL(circleFilter = "all") {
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
}
function renderModesReferenceHTML_NL(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_NL
    : MODES_ENCYCLOPEDIA_NL.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Kernprincipe</span>
        <span class="k-ratio-chip">Twee manieren om te vergelijken</span>
      </div>
      <h4>Wat zijn modi precies?</h4>
      <p>
        Een <strong>modus</strong> ontstaat wanneer je precies dezelfde verzameling tonen gebruikt, maar een andere noot als rustpunt en <strong>thuisbasis (tonica)</strong> kiest. Blijf je strikt op de witte pianotoetsen (de tonen van C majeur), dan levert elke begintoon een eigen patroon van hele en halve toonafstanden op: begin op <code>D</code> voor <em>dorisch</em>, <code>E</code> voor <em>frygisch</em>, <code>F</code> voor <em>lydisch</em>, <code>G</code> voor <em>mixolydisch</em>, <code>A</code> voor <em>eolisch</em> of <code>B</code> voor <em>lokrisch</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Dezelfde toetsen (relatief)</h5>
          <p>Handig voor het klavieroverzicht: “D dorisch gebruikt precies dezelfde toetsen als C majeur.” Voor je gehoor in het begin wel lastig, omdat C steeds als thuishaven probeert te klinken.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Dezelfde grondtoon (gelijknamig)</h5>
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
}
function renderNotationReferenceHTML_NL() {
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
        <span class="k-card-tag tag-peach">1. De 5-lijnige notenbalk</span>
        <span class="k-ratio-chip">Lijnen &amp; tussenruimtes</span>
      </div>
      <h4>Hoe toonhoogte &amp; tijd op papier worden vastgelegd</h4>
      <p>
        Standaardnotatie werkt als een muzikale grafiek: de <strong>verticale as</strong> geeft de toonhoogte weer (hoger op de pagina = hogere frequentie, lager = diepere toon), terwijl de <strong>horizontale as</strong> van links naar rechts door de tijd beweegt.
      </p>
      <ul class="k-physics-list">
        <li><strong>Altijd van onder naar boven tellen:</strong> Elke notenbalk bestaat uit <strong>5 lijnen</strong> (lijn 1 onderaan tot lijn 5 bovenaan) met daartussen <strong>4 tussenruimtes</strong>.</li>
        <li><strong>Afwisselend lijn – tussenruimte – lijn:</strong> Van elke lijn naar de direct aangrenzende tussenruimte ga je precies <strong>één stamtoon</strong> omhoog of omlaag (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Waarom sleutels bestaan:</strong> Op zichzelf hebben vijf lijnen nog geen toonnamen — de <strong>sleutel</strong> legt één onmiskenbaar ankerpunt op een specifieke lijn vast, zodat alle omliggende noten direct op hun plek vallen.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Toonnamen &amp; octaven</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Welke C? Octaafnummers, centrale C &amp; c'</h4>
      <p>
        De zeven stamtonen <code>C D E F G A B</code> herhalen zich over het hele klavier. Een losse letter vertelt je dus alleen <em>welke</em> toets in het patroon wordt bedoeld – niet <em>waar</em> hij zit. Door het octaaf toe te voegen leg je precies één toets vast: <code>C4</code> is niet zomaar een C, het is de centrale C.
      </p>
      <ul class="k-physics-list">
        <li><strong>Elk octaaf begint op C:</strong> Elk octaafnummer loopt van <code>C</code> tot en met <code>B</code> en verspringt pas bij de volgende C. Daarom ligt <code>B3</code> direct <em>onder</em> <code>C4</code>, en niet erboven.</li>
        <li><strong>Wetenschappelijke toonnotatie:</strong> De centrale C is <code>C4</code> en de kamertoon A is <code>A4</code> = 440 Hz. Eén octaaf hoger is <code>C5</code>, één octaaf lager <code>C3</code>. De piano loopt van <code>A0</code> tot <code>C8</code>.</li>
        <li><strong>Helmholtznotatie (Duitse en oudere Engelse teksten):</strong> Hoofdletters versus kleine letters met streepjes. <code>C</code> (groot octaaf) = C2, <code>c</code> (klein octaaf) = C3, <code>c'</code> (eengestreept octaaf) = C4, <code>c''</code> (tweegestreept) = C5, <code>c'''</code> (driegestreept) = C6. Onder het groot octaaf komen <code>C₁</code> (contra, = C1) en <code>C₂</code> (subcontra, = C0).</li>
        <li><strong>Waarom hoofdletters en kleine letters?</strong> De namen stammen uit de oude Duitse orgeltabulatuur: lage noten werden als hoofdletters geschreven, hogere in kleine letters, en elk volgend octaaf kreeg een streepje boven de letter – vandaar “eengestreept”, “tweegestreept” enzovoort. Vuistregel voor kleine letters: aantal streepjes + 3 = octaafnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bassleutel: C2, C3, C4</h5>
          <p>Drie C's telkens een octaaf uit elkaar: <code>C2</code> op de 2e hulplijn eronder, <code>C3</code> in de 2e tussenruimte en <code>C4</code> op de 1e hulplijn erboven.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Vioolsleutel: C4, C5, C6</h5>
          <p>De vioolsleutel gaat verder: <code>C4</code> op de 1e hulplijn eronder, <code>C5</code> in de 3e tussenruimte en <code>C6</code> op de 2e hulplijn erboven.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle octaven van de piano op een rij:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octaaf 0</strong> (subcontra, <code>C₂ – B₂</code>): alleen de drie laagste pianotoetsen, vanaf <code>A0</code> (27,5 Hz).</li>
        <li><strong>Octaaf 1</strong> (contra, <code>C₁ – B₁</code>): de diepste bastonen, bijv. de lage <code>E1</code> van contrabas en basgitaar (41 Hz).</li>
        <li><strong>Octaaf 2</strong> (groot, <code>C – B</code>): bijv. de C-snaar van de cello en de lage <code>E2</code> van de gitaar.</li>
        <li><strong>Octaaf 3</strong> (klein, <code>c – b</code>): het kernbereik van mannenstemmen; de laagste noot van de viool is <code>G3</code>.</li>
        <li><strong>Octaaf 4</strong> (eengestreept, <code>c' – b'</code>): centrale C en stemtoon <code>A4</code> = 440 Hz.</li>
        <li><strong>Octaaf 5</strong> (tweegestreept, <code>c'' – b''</code>): hoge vrouwenstemmen, dwarsfluit en viool.</li>
        <li><strong>Octaaf 6</strong> (driegestreept, <code>c''' – b'''</code>): piccolo en hoogste sopraannoten – de Koningin van de Nacht zingt tot <code>F6</code>.</li>
        <li><strong>Octaaf 7</strong> (viergestreept, <code>c'''' – b''''</code>), gevolgd door alleen nog <code>C8</code>, de hoogste pianotoets.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>In deze app:</strong> De labels onder de noten volgen je instelling voor “Nootbenaming” in de app-instellingen: “Internationaal” toont <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “Duits” toont <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Let op bij keyboards &amp; DAW's:</strong> Sommige programma's en instrumenten (bijv. Ableton Live of Yamaha-keyboards) noemen de centrale C <code>C3</code> in plaats van <code>C4</code>. Het MIDI-nummer is altijd eenduidig: de centrale C is altijd noot 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. De 3 hoofdsleutels (plus speciale sleutels)</span>
        <span class="k-ratio-chip">Viool • Bas • Alt</span>
      </div>
      <h4>Drie vensters op hetzelfde klavier</h4>
      <p>
        De gloeiende oranje lijn markeert de <strong>ankernoot</strong> van elke sleutel. Prent dat ene herkenningspunt in je geheugen en je leest elke andere lijn of tussenruimte razendsnel.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Vioolsleutel (G-sleutel)</h5>
          <p>De middelste krul draait precies om <strong>lijn 2 van onderaf = G4</strong>. Standaard voor zang (sopraan/alt), viool, dwarsfluit, trompet, gitaar en de rechterhand op de piano.</p>
          <p><strong>Ezelsbruggetjes (onder → boven):</strong> Lijnen <em>E4 – G4 – B4 – D5 – F5</em> (“Een Goede Boer Drinkt Fris”); tussenruimtes spellen <em>F4 – A4 – C5 – E5</em> (“FACE”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hoor ankernoot G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bassleutel (F-sleutel)</h5>
          <p>De twee stippen omsluiten <strong>lijn 4 van onderaf = F3</strong>. Onmisbaar voor de linkerhand op de piano, cello, contrabas, basgitaar, trombone, fagot en lage stemmen.</p>
          <p><strong>Ezelsbruggetjes (onder → boven):</strong> Lijnen <em>G2 – B2 – D3 – F3 – A3</em> (“Goede Boeren Doen Flinke Arbeid”); tussenruimtes <em>A2 – C3 – E3 – G3</em> (“Alle Cavia’s Eten Gras”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hoor ankernoot F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altsleutel (C-sleutel)</h5>
          <p>De middelste inkeping wijst precies naar <strong>lijn 3 (precies in het midden) = centrale C (C4)</strong>. De dagelijkse sleutel voor de altviool en klassieke vocale of ensemblepartituren.</p>
          <p><strong>Symmetrie-truc:</strong> Met <code>C4</code> pal in het midden geeft omhoog stappen <em>E4</em> (lijn 4) &amp; <em>G4</em> (lijn 5), en omlaag stappen <em>A3</em> (lijn 2) &amp; <em>F3</em> (lijn 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hoor ankernoot C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Dezelfde centrale C (C4) verbindt alle drie de sleutels:</strong> In de <strong>vioolsleutel</strong> rust C4 op de 1e hulplijn <em>eronder</em>; in de <strong>altsleutel</strong> zit hij precies in het <em>midden (lijn 3)</em>; en in de <strong>bassleutel</strong> zweeft hij op de 1e hulplijn <em>erboven</em>!</div>
        <div><strong>Speciale sleutels (vooruitblik):</strong> De <strong>tenorsleutel</strong> schuift dezelfde C-sleutel omhoog naar lijn 4 voor hoge cello-, fagot- en trombonepartijen, terwijl octaafsleutels (vioolsleutel met een kleine 8 eronder of erboven) gitaar of piccolo netjes een octaaf transponeren zonder wirwar van hulplijnen.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Tot 3 hulplijnen lezen</span>
        <span class="k-ratio-chip">±3 hulplijnen</span>
      </div>
      <h4>Boven en onder de balk lezen zonder traag te tellen</h4>
      <p>
        Wanneer noten boven lijn 5 uitstijgen of onder lijn 1 duiken, verlengen korte horizontale streepjes — <strong>hulplijnen</strong> genoemd — de notenbalk alleen bij die noten. Deze trainer behandelt tot <strong>3 hulplijnen in beide richtingen</strong> — het kernbereik dat nodig is voor echte orkest-, band- en pianopartituren.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Vioolsleutel: ±3 hulplijnen</h5>
          <p>Links: 3e, 2e &amp; 1e hulplijn eronder (<code>F3 – A3 – C4</code>); midden: lijn 3 <code>B4</code>; rechts: 1e, 2e &amp; 3e hulplijn erboven (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bassleutel: lage uitbreiding &amp; hoge passages</h5>
          <p>Onder de notenbalk: 3 hulplijnen reiken via <code>E2 – C2</code> omlaag tot de lage <code>A1</code>; boven de balk: omhoog voorbij de centrale C (<code>C4</code>) naar <code>E4</code> en <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Leer 2 anker-“boeien” buiten de notenbalk:</strong> In plaats van telkens elk streepje vanaf nul te tellen, prent je de 1e &amp; 2e hulplijn in (bijv. <code>C4</code> &amp; <code>A3</code> onder de vioolsleutel; <code>A5</code> &amp; <code>C6</code> erboven) en lees je directe stappen erboven of eronder.</li>
        <li><strong>Let op sprongen van lijn naar lijn en ruimte naar ruimte:</strong> Direct van de ene hulplijn naar de volgende springen omspant altijd een <strong>terts</strong> (net als bij het stapelen van drieklanken!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Voortekens &amp; notatiesystemen</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs. H</span>
      </div>
      <h4>Zwarte toetsen, enharmoniek &amp; internationale vs. Duitse spelling</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kruis (<code>♯</code>):</strong> Verhoogt de toonhoogte met <strong>1 halve toon</strong> (één toets naar rechts). <code>F</code> wordt <code>F♯</code> (Fis).</li>
            <li><strong>Mol (<code>♭</code>):</strong> Verlaagt de toonhoogte met <strong>1 halve toon</strong> (één toets naar links). <code>G</code> wordt <code>G♭</code> (Ges).</li>
            <li><strong>Enharmonische verwisseling:</strong> Op de piano klinken <code>F♯</code> en <code>G♭</code> op precies dezelfde fysieke toets — hun spelling op papier vertelt in welke richting de harmonie oplost.</li>
            <li><strong>Duits vs. internationaal:</strong> In Duitse partituren heet de stamtoon B <strong>H</strong>, terwijl een verlaagde B♭ (Bes) <strong>B</strong> heet! Je kunt beide conventies op elk moment wisselen in <em>App-instellingen</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Vaste voortekens &amp; van blad lezen</span>
        <span class="k-ratio-chip">Vaste ♯/♭ + ♮</span>
      </div>
      <h4>Wanneer voortekens de hele notenbalk bepalen</h4>
      <p>
        In plaats van voor elke noot een <code>♯</code> of <code>♭</code> te drukken, staan vaste voortekens direct <strong>naast de sleutel</strong> en veranderen ze automatisch die toonnamen in <strong>elk octaaf</strong>, tenzij een herstellingsteken (<code>♮</code>) dat opheft.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Toonsoorten met kruisen (volgorde: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p>In <strong>D-majeur (2♯)</strong> klinkt elke genoteerde <code>F</code> als <code>F♯</code> en elke <code>C</code> als <code>C♯</code> — alleen het <code>♮</code> vóór de derde noot brengt de witte toets <code>F</code> terug.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Toonsoorten met mollen (volgorde: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p>In <strong>Es-majeur (E♭, 3♭)</strong> bepalen <code>B♭</code>, <code>E♭</code> en <code>A♭</code> vanaf het begin de notenbalk en verschuiven ze elke bijbehorende lijn of tussenruimte totdat een herstellingsteken (<code>♮</code>) dat opheft.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hoe geluid &amp; tonen ontstaan</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Van trillende lucht tot een sinusgolf</h4>
      <p>
        Tokkel op een gitaarsnaar of begin te neuriën, en er trilt iets razendsnel heen en weer. Die kleine trillingen duwen tegen de luchtdeeltjes om zich heen — en sturen een drukgolf door de kamer met ongeveer <strong>343 meter per seconde</strong>. Zodra die golf je oor bereikt, trilt je trommelvlies in precies datzelfde ritme mee en maakt je brein er muziek van.
      </p>
      <p>
        Stel je een schommel voor die vloeiend en zonder schokken heen en weer zwaait: als je die rustige op-en-neergaande beweging uitzet in de tijd, krijg je een <strong>sinusgolf</strong> (<em>sinuskromme</em>). Het is de puurste bouwsteen in de natuur — slechts <strong>één enkele frequentie</strong> zonder iets extra’s. Echte instrumenten trillen daarentegen veel grilliger, omdat ze allerlei extra golven tegelijk mengen.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Zuivere sinusgolf (1 frequentie)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Vloeiende S-vorm zonder scherpe hoeken — klinkt helder en neutraal, zoals een stemvork of zacht gefluit.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Echte toon (grondtoon + boventonen)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Meerdere sinusgolven stapelen zich op. Die pieken en dalen geven elk instrument zijn eigen kenmerkende klank.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Snelheid</strong>
          <span><code>65 Hz</code> (lage <code>C2</code>) trilt 65 keer per seconde — een fysieke luchtgolf van <strong>5,24 meter</strong>! <code>440 Hz</code> (<code>A4</code>) krimpt tot slechts <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octaaf = Dubbele snelheid</strong>
          <span>Je oor volgt verhoudingen, geen losse Hz-waarden: de sprong van <code>220 → 440 Hz</code> (+220 Hz) en <code>440 → 880 Hz</code> (+440 Hz) klinkt precies even groot — allebei 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volume</strong>
          <span>Hoe sterk de golf heen en weer duwt (decibel, dB) bepaalt de luidheid zonder de toonhoogte te veranderen.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Golfvorm = Klankkleur</strong>
          <span>Vloeiende golf = zacht en fluitachtig. Hoekige golf = scherp en helder zoals een trompet of overstuurde gitaar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Luister mee – Octaafsprongen &amp; golfvormen op C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Zuivere sinusgolf</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Driehoek (zachter)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Zaagtand (scherp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Het frequentiespectrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klank-vingerafdruk: wat zit er eigenlijk in een noot?</h4>
      <p>
        Als een piano en een gitaar precies dezelfde <code>C4</code> spelen, hoor je in een fractie van een seconde het verschil — ook al is de hoofdtoonhoogte identiek! Het geheim is hun <strong>frequentiespectrum</strong>: elke echte toon bestaat uit een hele groep sinusgolven die tegelijk klinken.
      </p>
      <p>
        Zie een spectrum (zoals een EQ-visualizer in je muziekapp) als een röntgenfoto van geluid: helemaal links zit de grondtoon (<code>1×</code>), en rechts daarvan strekken de snellere boventonen zich uit (<code>2×</code> tot <code>10×</code>). Kies hieronder een klank om het recept te zien en te horen:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Zuivere sinustoon:</strong> Slechts één eenzame balk bij 1× — nul boventonen. Klinkt brandschoon, bijna steriel, zonder hogere frequenties die de klank kleuren.">▶ Sinusgolf (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Sterke grondtoon, ondersteund door ronde lagere boventonen die hogerop zachtjes uitdoven — dat geeft de piano zijn volle, warme klank.">▶ Pianosample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitaar (sample):</strong> Getokkelde snaren stoppen merkbaar meer energie in de middelste en bovenste balken — daar komen het heldere randje en de plectrum-aanslag vandaan.">▶ Gitaarsample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strijkers (sample):</strong> De strijkstok houdt zelfs hoge boventonen (6×–10×) voortdurend in beweging — wat een zijdeachtige glans geeft die moeiteloos door een mix heen prikt.">▶ Strijkerssample (C4)</button>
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
          <strong>Zuivere sinustoon:</strong> Slechts één eenzame balk bij 1× — nul boventonen. Klinkt brandschoon, bijna steriel, zonder hogere frequenties die de klank kleuren.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; bas (20 – 250 Hz)</strong>
          <span>Kickdrums, baslijnen, het lage fundament. Lange golven die je vaak al in je borst voelt voordat je ze bewust analyseert.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Midden &amp; warmte (250 Hz – 2 kHz)</strong>
          <span>Zang, pianoklank, gitaarakkoorden. Dit gebied zorgt voor volheid — duw je te veel, dan klinkt het al snel dozig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presence &amp; scherpte (2 – 6 kHz)</strong>
          <span>Medeklinkers (‘T’, ‘K’), tikjes van een plectrum, de felheid van een snaredrum. Menselijke oren zijn hier extra gevoelig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Lucht &amp; glans (6 – 20 kHz)</strong>
          <span>Het sissen van bekkens, adem in zang, fijne sprankeling helemaal tot aan de bovengrens van het menselijk gehoor.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interactief golflab</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Golf pauzeren</button>
      </div>
      <h4>Bekijk live hoe twee golven samensmelten</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Stippellijnen markeren <strong>1 volledige trilling van de grondtoon (groen)</strong>. Daaronder staat de <strong>2e noot (oranje)</strong> — en spoor 3 onderaan tekent in real time hun <strong>gecombineerde golf</strong>, precies zoals die je trommelvlies bereikt.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_NL["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octaaf (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kwint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kwart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Grote terts (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Kleine terts (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Grote sext (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Kleine secunde (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. De ingebouwde toonladder van de natuur</span>
        <span class="k-ratio-chip">1× tot 12× grondtoon</span>
      </div>
      <h4>Staande golven &amp; de harmonische boventoonreeks (1e–12e)</h4>
      <p>
        Houd een gitaarsnaar aan beide uiteinden vast en tokkel erop: de uiteinden moeten stil blijven staan, dus de snaar trilt vanzelf als één grote boog EN splitst zich tegelijk in helften (2× zo snel), derden (3× zo snel), kwarten (4×)… Dat betekent dat één enkele toon stiekem een hele ladder van boventonen bevat!
      </p>
      <p>
        Tik op de tegels hieronder! Let op de paars gemarkeerde tonen <strong>7</strong> en <strong>11</strong> (de klassieke ‘alpenhoorn-fa’): ze liggen precies <em>tussen</em> de pianotoetsen in — rauwe, natuurlijke harmonischen.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_NL.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Deeltoon #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Waarom majeur zo stevig klinkt:</strong> Harmonischen <strong>4 : 5 : 6</strong> vormen onderaan vanzelf een helder majeurakkoord. Een zuiver mineurakkoord schuilt pas veel hogerop bij <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_NL.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Volledige reeks (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Majeurkern (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mineurkern (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akoestische zweving</span>
        <span class="k-ratio-chip">Verschil in Hz = pulsen/s</span>
      </div>
      <h4>Wankelende golven: snaren op het gehoor stemmen</h4>
      <p>
        Speel twee snaren die bijna gelijk gestemd zijn, en hun golfpieken vallen even samen (dubbele uitslag, dus luider), om daarna tegen elkaar in te botsen (even zachter). Dat langzame ‘wah-wah-wah’-pulseren heet <strong>zweving</strong>. Hoeveel pulsen je per seconde hoort is gelijk aan het exacte <strong>Hz-verschil</strong> tussen de tonen — zodra ze zuiver gelijk staan, verdwijnt de zweving!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Rotsvast)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulsen/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Snel fladderen)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Rauwe wrijving)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stemming &amp; het pianocompromis</span>
        <span class="k-ratio-chip">+23,5 cent verschil</span>
      </div>
      <h4>Waarom geen enkele piano op aarde ‘helemaal zuiver’ is</h4>
      <p>
        Een gekke gril van de wiskunde: stapel 12 wiskundig zuivere kwinten (3:2) achter elkaar en je schiet 7 zuivere octaven voorbij met ongeveer <strong>23,5 cent</strong>! Stem je een piano strikt zuiver voor C majeur, dan klinken verre toonsoorten zoals Fis majeur pijnlijk vals.
      </p>
      <p>
        De slimme oplossing achter moderne muziek is de <strong>gelijkzwevende temperatuur</strong>: het octaaf wordt opgedeeld in 12 volkomen gelijke ministapjes. Elk nummer werkt nu in elke toonsoort — al ligt de grote terts (C–E) van een piano <strong>14 cent hoger</strong> dan in de zuivere natuur. Vergelijk theoretische reine stemming met echte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Zuivere reine stemming (5:4)</h5>
          <p>Geen zweving — smelt vloeiend samen, maar werkt niet zuiver in alle toonsoorten:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Zuivere terts (5:4 · Stabiel)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Zuivere C-majeurdrieklank</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / gelijkzwevend (+14 ct)</h5>
          <p>Echte studiopianosamples: lichte schittering — zuiver bespeelbaar in alle 12 toonsoorten:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoterts (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C majeur (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_NL(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_NL
    : RHYTHM_INSTRUMENTS_DATA_NL.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Hoe percussie één groove deelt (frequentieverdeling):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Elk instrument neemt zijn eigen klankgebied in zodat de groove strak blijft: <strong>Kick</strong> in het laag, <strong>Snare</strong> krachtig in het middengebied, <strong>Hi-Hat &amp; Shaker</strong> sprankelend in het hoog.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Bandgroove (Kick + Snare + Hat + Shaker)</button>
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
      <p><strong>Rol:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_NL() {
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
}
function renderSingAndPlayReferenceHTML_NL() {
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
}
function renderVocalsReferenceHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">De menselijke stem</span>
        <span class="k-ratio-chip">Het eerste instrument</span>
      </div>
      <h4>Hoe de menselijke stem geluid maakt</h4>
      <p>Je stem brengt drie mechanisch-akoestische systemen samen in één levend instrument. Anders dan bij een gitaar of fluit verandert haar “klankkast” in milliseconden van vorm — en vormt ze tegelijkertijd toonhoogte, volume, boventoonrijkdom en klinkers en medeklinkers.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. De krachtbron (adem &amp; ademsteun)</strong>
          Bij het inademen daalt het <em>middenrif</em> soepel om longruimte te creëren. Tijdens het zingen regelen buik- en tussenribspieren een constante <em>subglottische luchtdruk</em> (“ademsteun”), in plaats van de keel dicht te knijpen.
        </div>
        <div class="physics-fact-item">
          <strong>2. De trillingsbron (strottenhoofd &amp; stembanden)</strong>
          In het strottenhoofd spannen zich twee elastische <em>stembanden</em>. Langsstromende lucht trekt ze zachtjes dicht en duwt ze pulsgewijs open (100–1.000 keer per seconde door het <em>Bernoulli-effect</em>), wat een ruwe, boventoonrijke grondklank oplevert.
        </div>
        <div class="physics-fact-item">
          <strong>3. De resonator (aanzetstuk &amp; formanten)</strong>
          Je keel-, mond- en neusholte filteren die grondklank. Door tong, kaak, lippen en zachte gehemelte te verplaatsen verschuiven akoestische resonantiepieken die <em>formanten</em> heten — zo verandert een warme “Oe” in een heldere “Ie”.
        </div>
        <div class="physics-fact-item">
          <strong>4. De zangersformant (~3.000 Hz)</strong>
          Door het onderste deel van de keelholte te verwijden concentreren geschoolde klassieke zangers extra akoestische energie rond 2,8–3,2 kHz — precies waar het spectrum van een orkest inzakt — zodat één onversterkte operastem moeiteloos boven 80 instrumenten uitklinkt!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Koorakkoord op klinkers beluisteren</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registers &amp; technieken</span>
        <span class="k-ratio-chip">Stemkleuren</span>
      </div>
      <h4>Stemregisters &amp; zangtechnieken</h4>
      <p>Afhankelijk van welke spieren in het strottenhoofd actief zijn en of de volledige stembandmassa trilt of alleen de dunne buitenranden, verandert je stem compleet:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Borststem (modaal register, M1)</strong>
          De volledige spiermassa van de stembanden trilt mee. Dit geeft een warme, stevige, boventoonrijke klank — ons natuurlijke spreekregister en de krachtige basis voor het lage en middengebied.
        </div>
        <div class="physics-fact-item">
          <strong>Kopstem &amp; falset (M2)</strong>
          De stembanden rekken zich uit en worden dunner, zodat vooral hun fijne buitenranden trillen. Dit levert een lichtere, fluitachtige, zwevende klank op (een vloeiende lyrische kopstem of een duidelijk luchtig <em>falset</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Gemengde stem (Mix / Voix mixte)</strong>
          Slaat een soepele brug over de vocale <em>passaggio</em> (registerovergang). Een uitgebalanceerde spieractiviteit houdt het timbre verbonden van laag naar hoog zonder plotselinge overslag.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Neemt de krachtige volheid van de borststem mee omhoog de hoogte in met energieke ademsteun en heldere klinkervorming — een directe, krachtige klank, meestal tot ongeveer D5–F5 (vrouwen) of A4–C5 (mannen).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Een ontspannen, natuurlijke periodieke schommeling in toonhoogte en volume rond 5–7 Hz. Geeft warmte aan aangehouden noten en helpt een solostem helder los te komen in een ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; boventoonzang</strong>
          Jazz-<em>scat</em> bootst blazerssolo’s na met ritmische lettergrepen (“shoo-be-doo”). Bij <em>boventoonzang (keelzang)</em> versterkt een nauwkeurige tongstand één enkele boventoon boven een grondtoon, zodat er twee tonen tegelijk klinken!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Koorzetting (SATB)</span>
        <span class="k-ratio-chip">Stemgroepen &amp; stembereiken</span>
      </div>
      <h4>In het koor: SATB-stemgroepen &amp; stembereiken</h4>
      <p>Gemengde koren wereldwijd volgen de <strong>SATB</strong>-indeling — van boven naar beneden genoemd naar de vier hoofdstemmen. Grote symfonische koren verdelen elke partij vaak verder in Divisi I (hoger) en II (lager), wat acht partijen oplevert: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopraan (S) • Gebruikelijk bereik C4–C6</strong>
          De hoogste vrouwen- of kinderstem. Draagt meestal de hoofdmelodie, de hoogste harmonieën en geeft akkoorden een kristalheldere glans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Gebruikelijk bereik F3–E5</strong>
          De lagere vrouwenstem (of contratenorpartij). Zorgt voor warme middenstemmen (tertsen, septiemen, rijke voorhoudingen) die dicht onder de melodie aansluiten.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Gebruikelijk bereik C3–A4</strong>
          De hoge mannenstem (vaak genoteerd in de vioolsleutel, een octaaf lager klinkend!). Verbindt de boven- en onderstemmen met lyrische tegenmelodieën of stralende hoge tonen.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Gebruikelijk bereik E2–E4</strong>
          De diepste mannenstem en het akoestische fundament van het koor. De bassen leggen de harmonische grondtoon vast — zodra de bassen zuiver staan, valt de rest van het akkoord vanzelf op zijn plek.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopraan, bariton &amp; contratenor</strong>
          Drie belangrijke tussenstemmen: <em>mezzo</em> (A3–A5, rijke brug tussen sopraan en alt), <em>bariton</em> (G2–G4, de meest voorkomende mannentessituur) en <em>contratenor</em> (mannenaltbereik via geschoolde falset-/kopresonantie).
        </div>
        <div class="physics-fact-item">
          <strong>Andere ensemblevormen</strong>
          <em>Vrouwen- en kinderkoren (SSAA)</em> en <em>mannenkoren (TTBB / barbershop)</em> stapelen stemmen in nauwe harmonieën vol boventoonklank. Moderne <em>a-capellagroepen</em> voegen vocale percussie (beatboxing) toe in plaats van een drumstel.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Bereik sopraan</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Bereik alt</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Bereik tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament bas</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonatie &amp; luisteren</span>
        <span class="k-ratio-chip">Reine stemming</span>
      </div>
      <h4>Waarom een a-capellakoor zuiverder kan klinken dan een piano</h4>
      <p>Piano’s zijn gestemd in de <strong>12-toons gelijkzwevende stemming</strong>: hun grote tertsen staan ongeveer 14 cent te hoog (bijna een zevende van een halve toon) zodat alle twaalf toonsoorten bruikbaar blijven. Zangers zitten niet vast aan vaste frets of hamers.</p>
      <p>Onbegeleid passen goede koorstemmen zich intuïtief aan naar zuivere <strong>reine frequentieverhoudingen</strong> (2:1 rein octaaf, 3:2 reine kwint, 5:4 grote terts). Zodra een grote terts zonder zwevingen in elkaar klikt, versterken gedeelde boventonen elkaar — en bloeit het hele akkoord plotseling voller en helderder open (“barbershop ring”).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Stem voor stem opbouwen (bas → sop)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Volledig SATB-koorakkoord</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5-min. stemopwarming openen</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_NL = [{"key":"P1","symbol":"P1","name":"Reine prime","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 betekent: beide tonen trillen precies even snel. Terwijl toon 1 één trilling maakt, maakt toon 2 ook precies één trilling — het is exact dezelfde toonhoogte.","category":"pure","mood":"Volledige versmelting, rustpunt, identiteit","physics":"Beide tonen hebben exact dezelfde frequentie (bijv. 261,6 Hz en 261,6 Hz). De geluidsgolven vallen volledig samen.","songsAsc":"“One Note Samba” (coupletmelodie op één toon), het begin van “Thank You for the Music” (ABBA – eerste twee lettergrepen)","songsDesc":"Elke herhaalde toon in ritmische hooks (bijv. het intro van “Poker Face” van Lady Gaga)"},{"key":"m2","symbol":"m2","name":"Kleine secunde","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 betekent: de hogere toon trilt maar net iets sneller dan de lagere. Pas na 16 trillingen van de hoogste toon (of 15 van de laagste) vallen hun golfpieken weer samen — daartussen ontstaat een sterke akoestische wrijving.","category":"tension","mood":"Zeer gespannen, onheilspellend, geheimzinnig of stuwend (leidtoon!)","physics":"Pas na 16 trillingen van de bovenste toon komen de golven weer samen. Omdat beide toonhoogtes in je binnenoor zo dicht bij elkaar liggen, ontstaat er een duidelijk hoorbare ruwheid (wrijving).","songsAsc":"Thema van “Jaws” (du-dum…), “Pink Panther” (chromatische opmaat), “Für Elise” (motief E–Dis–E)","songsDesc":"“Für Elise” (Beethoven – eerste twee noten E → Dis), “Joy to the World” (eerste stap omlaag)"},{"key":"M2","symbol":"M2","name":"Grote secunde","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 betekent: tegenover 8 trillingen van de lagere toon staan precies 9 trillingen van de hogere toon. Dat ligt dicht bij elkaar, maar klinkt toch als een heldere, open melodiestap.","category":"major","mood":"Natuurlijke stap, verhalend, open, het begin van een melodie","physics":"De verhouding 9:8 ontstaat vanzelf als je twee reine kwinten op elkaar stapelt en er een octaaf vanaf haalt. Het klinkt als een zachte stap weg van de grondtoon.","songsAsc":"“Happy Birthday” (“Hap-py BIRTH-day”), “Stille Nacht”, “Vader Jacob” (eerste twee noten C → D)","songsDesc":"“Yesterday” (The Beatles – “Yes-ter-day”), “Mary Had a Little Lamb”"},{"key":"m3","symbol":"m3","name":"Kleine terts","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 betekent: terwijl de lagere toon 5 keer trilt, trilt de hogere toon 6 keer. Een eenvoudige, gelijkmatige verhouding die voor ons oor zacht, warm en harmonieus klinkt.","category":"minor","mood":"Bedachtzaam, warm, melancholisch, maar ook aards en intiem","physics":"Met 6:5 is de verhouding nog heel vloeiend (consonant), maar ligt lager dan de grote terts — de emotionele kern van elk mineurakkoord.","songsAsc":"“Seven Nation Army” (The White Stripes – eerste sprong in de basriff), “Greensleeves”, “Smoke on the Water” (eerste stap)","songsDesc":"“Hey Jude” (The Beatles – “Hey Jude”), een klassieke koekoeksroep in het bos, “This Old Man”"},{"key":"M3","symbol":"M3","name":"Grote terts","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 betekent: in 4 golven van de lagere toon passen precies 5 golven van de hogere toon. Doordat 5 en 4 zulke kleine getallen zijn, versmelten beide tonen tot een heldere, stralende majeurklank.","category":"major","mood":"Stralend, vriendelijk, warm, zelfverzekerd (het hart van elk majeurakkoord)","physics":"De verhouding 5:4 duikt vanzelf al vroeg op in de natuurlijke boventoonreeks (als 5e toon) van elke gezongen of getokkelde toon.","songsAsc":"“When the Saints Go Marching In”, “Morning Has Broken” (Cat Stevens), “Kumbaya”","songsDesc":"“Summertime” (Gershwin), “Swing Low, Sweet Chariot”, het begin van Beethovens 5e symfonie"},{"key":"P4","symbol":"P4","name":"Reine kwart","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 betekent: terwijl de lagere toon 3 keer trilt, trilt de hogere toon precies 4 keer. Al na elke 3e golftop komen beide golven weer op hetzelfde punt samen!","category":"pure","mood":"Oproepend, plechtig, fanfareachtig, wijd open","physics":"Als omkering van de reine kwint binnen een octaaf heeft de kwart een heel zuivere verhouding van 4:3. Op zichzelf klinkt hij oersterk, maar boven een bastoon wil hij vaak een stapje oplossen naar de terts.","songsAsc":"“Here Comes the Bride” (bruidsmars), “Harry Potter” (eerste sprong uit Hedwig’s Theme), “Amazing Grace”","songsDesc":"“Eine kleine Nachtmusik” (Mozart – eerste interval), “O Come, All Ye Faithful”"},{"key":"TT","symbol":"TT","name":"Tritonus (Overm. kwart / Verm. kwint)","semitones":6,"ratio":"ca. 45 : 32","ratioExplain":"45 : 32 betekent: de twee golven vinden nauwelijks een gezamenlijk ritme — pas na 32 en 45 trillingen vallen ze weer samen. Ons oor hoort dat voortdurende langs elkaar heen lopen als knetterende spanning!","category":"tension","mood":"Zwevend, mysterieus, elektriserend, onopgelost","physics":"Deelt het octaaf op de piano precies middendoor (6 halve tonen). Doordat de golven geen eenvoudig gemeenschappelijk veelvoud hebben, ontstaat er een duidelijke wrijving — de motor in een dominant septiemakkoord (V7).","songsAsc":"“The Simpsons”-thema (“The Simp-sons”), “Maria” (West Side Story)","songsDesc":"“Black Sabbath” (openingsriff), “YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Reine kwint","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 betekent: de hogere toon trilt precies anderhalf keer (1,5×) zo snel als de grondtoon. Op 2 lange golven onderin passen precies 3 kortere golven bovenin — pure, rotsvaste stabiliteit!","category":"pure","mood":"Heroïsch, krachtig, geaard, kristalhelder (de basis voor powerchords)","physics":"Na het octaaf is 3:2 de eenvoudigste getallenverhouding in de muziek. Door die enorme helderheid klinken zelfs flink vervormde elektrische gitaren met kwinten (powerchords) nog strak.","songsAsc":"“Star Wars” (Main Theme), “Altijd is Kortjakje ziek” (“Twinkle, Twinkle, Little Star”), “Also sprach Zarathustra” (2001)","songsDesc":"“The Flintstones”-thema, “Game of Thrones” (titelmuziek – eerste sprong omlaag)"},{"key":"m6","symbol":"m6","name":"Kleine sext","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 betekent: tegenover 5 trillingen van de grondtoon staan 8 trillingen van de hogere toon. Het patroon voelt weids, zacht en licht weemoedig aan.","category":"minor","mood":"Verlangend, dramatisch, bitterzoet, filmisch-romantisch","physics":"De omkering van de grote terts (8:5). Hij combineert een breed melodisch bereik met een zachte mineurkleuring.","songsAsc":"“The Entertainer” (Scott Joplin – na de opmaat), “In My Life” (The Beatles – gitaarintro)","songsDesc":"“Love Story”-thema (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Grote sext","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 betekent: terwijl de lagere toon 3 keer trilt, trilt de hogere toon 5 keer. Door de kleine getallen 5 en 3 klinkt deze grote sprong extra warm, rond en zangerig.","category":"major","mood":"Zwierig, warmhartig, pastoraal, uitnodigend","physics":"De verhouding 5:3 is nauw verwant aan de kleine terts (de omkering) en klinkt heel vloeiend, lyrisch en zangerig.","songsAsc":"“My Bonnie Lies Over the Ocean”, “Dashing Through the Snow” (Jingle Bells), de NBC-chimes","songsDesc":"“The Music of the Night” (Phantom of the Opera), “Man in the Mirror” (Michael Jackson – “I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"Kleine septiem","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (of 7 : 4 in de natuurtonenreeks) blijft net onder de dubbele snelheid van het octaaf (2:1). Dat kleine verschil geeft blues, soul en funk hun ontspannen aantrekkingskracht.","category":"tension","mood":"Bluesy, ontspannen, soulvol, met een zachte trek omlaag","physics":"Komt van nature voor als de 7e boventoon (7:4). In plaats van scherp te klinken, verzacht dit interval de harmonische strakheid en voedt het dominant-septiemgrooves.","songsAsc":"“The Winner Takes It All” (ABBA), “Somewhere” (West Side Story – “There’s a place for us”), het oorspronkelijke thema van “Star Trek”","songsDesc":"“Watermelon Man” (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Grote septiem","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 is slechts één kleine halve toon verwijderd van 16 : 8 (het octaaf van 2:1!). Doordat de tonen bijna — maar net niet helemaal — samenvallen in een octaaf, ontstaat er een fijne, glinsterende spanning.","category":"tension","mood":"Dromerig en zwevend (in een maj7-akkoord) of scherp en wringend (los gespeeld)","physics":"Slechts één halve toon onder het octaaf (15:8). Alleen gespeeld schuurt dit interval flink tegen de grondtoon aan, maar ingebed in een majeur-drieklank (Cmaj7) verandert het in moeiteloze jazzwarmte.","songsAsc":"“Take On Me” (a-ha – begin van het refrein), “Don’t Know Why” (Norah Jones), “Superman” (brug)","songsDesc":"“I Love You” (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Rein octaaf","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 betekent dat de hogere toon precies twee keer zo snel trilt als de lagere toon (de halve golflengte). Op elke lange golf passen precies twee korte golven — ze versmelten bijna tot één toon!","category":"pure","mood":"Ruimte, helderheid, afronding — dezelfde noot op een hoger niveau","physics":"Exacte verdubbeling van de frequentie (2:1). Wanneer mannen “dezelfde” melodie samen met vrouwen of kinderen zingen, zingen ze vanzelf een octaaf uit elkaar.","songsAsc":"“Somewhere Over the Rainbow” (The Wizard of Oz), “Singin’ in the Rain”","songsDesc":"“Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"Kleine none","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 betekent dat de bovenste noot iets meer dan twee keer zo snel trilt als de grondtoon (octaaf + kleine secunde). Deze ongelijke verhouding zorgt voor een intense, vurige spanning.","category":"tension","mood":"Exotisch, dramatisch, hooggespannen (flamenco & gealtereerde jazzliggingen)","physics":"Een octaaf plus een halve toon. De grotere afstand maakt de wrijving iets opener dan bij een kleine secunde, maar behoudt de donkere scherpte.","songsAsc":"Gealtereerde jazz-dominantliggingen (V7♭9) en Spaanse flamencogitaarloopjes","songsDesc":"Dramatische accenten in filmmuziek"},{"key":"M9","symbol":"M9","name":"Grote none","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 betekent dat terwijl de lage grondtoon 4 keer trilt, de hoge noot 9 trillingen maakt (meer dan twee keer zo snel). De ruime afstand zorgt voor een luchtige, stralende, moderne klankkleur.","category":"major","mood":"Luchtig, modern, zwevend en rijk (pop- & neo-soulkleur)","physics":"Een octaaf plus een grote secunde (of twee gestapelde reine kwinten: C → G → D). Geeft een glinsterende ruimtelijkheid aan add9- en maj9-akkoorden.","songsAsc":"“Every Breath You Take” (The Police – het kenmerkende gitaararpeggio strekt zich rechtstreeks uit tot de none!)","songsDesc":"Moderne pop- en R&B-pianoliggingen"}];
const CADENCE_ENCYCLOPEDIA_NL = [{"id":"authentic","category":"classic","name":"De klassieke authentieke cadens","formula":"I – IV – V – I","tag":"Basis & anker","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Vertelt een compleet kort verhaal in vier maten: **I (tonica)** stelt het thuis voor. **IV (subdominant)** opent de deur en gaat op pad. **V (dominant)** bouwt maximale spanning op met zijn leidtoon, en **I** lost die spanning bevredigend op.","songs":["“Twist and Shout” – The Beatles (I – IV – V)","“La Bamba” – Ritchie Valens","“Three Little Birds” – Bob Marley","Talloze volksliedjes en klassieke kinderliedjes"]},{"id":"plagal-amen","category":"classic","name":"De plagale cadens (“Amen”-slot)","formula":"I – IV – I","tag":"Warm & plechtig","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"In tegenstelling tot de spanningsvolle dominant (**V**) mist het **IV**-akkoord de scherpe leidtoon naar de tonica. Daarom voelt de overgang **IV → I** niet dramatisch en scherp aan, maar zacht, troostend en bijna plechtig — klassiek bekend als het “Amen” aan het einde van gezangen.","songs":["“Hey Jude” – The Beatles (lange “Na-na-na”-outro met ♭VII–IV–I)","“Let It Be” – The Beatles (tussenspel F–C)","Traditionele sloten in gospel en kerkmuziek (“Amen”)"]},{"id":"half-cadence","category":"classic","name":"De halve cadens (open vraag)","formula":"I – IV – ii – V","tag":"Spanningsboog","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Een frase die midden op de **dominant (V)** blijft staan, werkt als een dubbele punt in een zin: “…⁠en zo meteen gebeurt het!” In het couplet of het pre-chorus zorgt de halve cadens ervoor dat het invallen van het refrein op **I** als een echte ontlading voelt.","songs":["Klassieke sonatethema’s (Mozart, Haydn)","Bijna elke pop-pre-chorus vlak voor de grote refrein-drop","“Ode an die Freude” – Ludwig van Beethoven (einde van de eerste regel)"]},{"id":"pachelbel","category":"classic","name":"De Pachelbel-progressie","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Barok tot pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Een geniale baslijn van rond 1700: de bas daalt afwisselend een kwart en stijgt een secunde (**C → G → A → E → F → C**), voordat **F → G** terug naar de tonica leidt. Elke schakel grijpt naadloos in de volgende, zodat de hele reeks van acht akkoorden tegelijk rustgevend en eindeloos voorwaarts stuwend klinkt.","songs":["“Canon in D” – Johann Pachelbel","“Basket Case” – Green Day","“Memories” – Maroon 5","“Go West” – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"De “4-Chord” pophymne","formula":"I – V – vi – IV","tag":"Popklassieker","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Waarschijnlijk de succesvolste akkoordprogressie van de afgelopen 50 jaar! De truc: middenin zit een **bedrieglijke cadens (V → vi)** die meteen voor hartzeer en emotie zorgt. En omdat de reeks eindigt op de open **IV** in plaats van op de **I**, komt hij nooit helemaal tot rust – je wilt het refrein eindeloos in een loop blijven horen.","songs":["“Let It Be” – The Beatles (couplet)","“Someone Like You” – Adele (refrein)","“With or Without You” – U2","“No Woman, No Cry” – Bob Marley","“Don’t Stop Believin’” – Journey"]},{"id":"doowop","category":"pop","name":"De jaren ’50 / Doo-Wop-progressie","formula":"I – vi – IV – V","tag":"Soul & retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Vanuit de stralende tonica (**I**) glijdt de harmonie zachtjes naar de **relatieve mineur (vi)** – ze delen twee van de drie noten! Daarna bouwen **IV** en **V** een onweerstaanbare, nostalgische spanning op die je terugtrekt naar het begin.","songs":["“Stand By Me” – Ben E. King","“Every Breath You Take” – The Police","“Unchained Melody” – The Righteous Brothers","“Happiness Is a Warm Gun” – The Beatles (outro)"]},{"id":"sad-pop","category":"pop","name":"De emotionele mineur-startloop","formula":"vi – IV – I – V","tag":"Melancholie & drive","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Het verrassende is: dit zijn precies dezelfde vier akkoorden als bij “I – V – vi – IV”, maar de loop begint op de **relatieve mineur (vi)**! Door in mineur te beginnen slaat de hele sfeer meteen om van zonnig optimisme naar peinzend verlangen, terwijl via **I** en **V** weer enorme energie wordt opgebouwd.","songs":["“Zombie” – The Cranberries (Em – C – G – D)","“Save Tonight” – Eagle-Eye Cherry","“Numb” – Linkin Park","“Despacito” – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"De bitterzoete mineur-subdominant","formula":"I – IV – iv – I","tag":"Bitterzoet & Hollywood","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Een van de meest ontroerende trucs uit de harmonieleer: eerst gaan we optimistisch naar **IV (F-majeur)**, maar dan kleurt precies dat akkoord verrassend om naar **iv (F-mineur)** – dat heet *modal interchange* (geleend uit C-mineur). Binnen het akkoord zakt de noot **A** een halve toon naar **As** en lost teder op naar de **G** van de tonica.","songs":["“In My Life” – The Beatles","“Don’t Look Back in Anger” – Oasis (pre-chorus F → Fm → C)","“Wake Me Up When September Ends” – Green Day","Klassieke Disney-ballads & oude film-aftitelingen"]},{"id":"creep-chromatic","category":"pop","name":"De chromatische stijging (“Creep”)","formula":"I – III7 – IV – iv","tag":"Hartzeer-klassieker","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Luister naar de verborgen binnenstem: in **C-majeur (I)** ligt de **G**; het onverwachte majeurakkoord **E7 (III7)** tilt die op naar **Gis**; **F-majeur (IV)** stijgt verder naar **A**; en **F-mineur (iv)** laat hem weemoedig zakken naar **As**. Een subtiele chromatische melodielijn (**G → Gis → A → As**) houdt het hele nummer emotioneel bij elkaar.","songs":["“Creep” – Radiohead","“The Air That I Breathe” – The Hollies","“Get Free” – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"De “Royal Road” (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-Pop & anime-hymne","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"In Japan geldt deze als de koninklijke weg onder de akkoordprogressies: hij schiet meteen energiek uit de startblokken op de **IV**, stormt door naar de **V**, maar landt niet op de veilige **I** – in plaats daarvan zweeft hij via **iii** en **vi** verder. Door definitieve rust te vermijden ontstaat dat typische, euforisch-verlangende gevoel van moderne soundtracks.","songs":["“Kimi wa Rock o Kikanai” – Aimyon (J-pop, refrein)","“Never Gonna Give You Up” – Rick Astley (refrein)","Talloze anime-openings & Nintendo-soundtracks (bijv. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"De uitgestelde dominant-oplossing (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegante spanning","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"Bij **Vsus4** wordt de grote terts van het dominantakkoord (de **B** in G-majeur) even tegengehouden en vervangen door de kwart (**C**). Daardoor ontstaat een zwevende, metaalachtige spanning die zich op de volgende tel met het kleine stapje **C → B** bevrijdend ontlaadt naar de echte dominant **V** en vervolgens naar de **I**.","songs":["“Crazy Little Thing Called Love” – Queen","“Pinball Wizard” – The Who"]},{"id":"deceptive","category":"epic","name":"De bedrieglijke cadens","formula":"I – IV – V – vi","tag":"Emotionele twist","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Na **I – IV – V** zijn je hersenen er 100 % op ingesteld om het bevrijdende majeurakkoord (**I**) te horen. De leidtoon lost inderdaad op naar de grondtoon C, maar daaronder legt de bas een **A** neer in plaats van een **C** (**A-mineur** in plaats van C-majeur). Het resultaat: een verrassend, peinzend kippenvelmoment!","songs":["“Hallelujah” – Leonard Cohen (precies bij “the minor fall, the major lift…”)","“Livin’ on a Prayer” – Bon Jovi","Talrijke hoogtepunten uit de filmmuziek (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"De “Mario-cadens” (overwinningsfanfare)","formula":"I – ♭VI – ♭VII – I","tag":"Videogame & fanfare","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Hier duiken met **♭VI (As-majeur)** en **♭VII (Bes-majeur)** plotseling twee krachtige majeurakkoorden uit de mineurwereld op. Wanneer de bas heldhaftig in hele toonafstanden omhoog marcheert (**As → Bes → C**), ontstaat er meteen dat triomfantelijke gevoel van overwinning, avontuur en een gehaald level!","songs":["“Super Mario Bros.” – Level-Clear-fanfare (Nintendo)","“With a Little Help from My Friends” – The Beatles / Joe Cocker (einde)","“P.S. I Love You” – The Beatles & klassieke stadionrock-outro’s"]},{"id":"mixolydian-rock","category":"epic","name":"De stadionrockcadens (mixolydisch)","formula":"I – ♭VII – IV – I","tag":"Rock & groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Geen scherpe leidtoon, geen stijf schoolboekslot: door V te vervangen door **♭VII (Bes-majeur in C – met bes in plaats van de leidtoon b)** krijgt C-majeur een aards, rebels rockkarakter (mixolydische toonladder). Vanaf de **I** zak je nonchalant een hele toon omlaag naar de **♭VII** en rol je via de **IV** krachtig weer naar huis.","songs":["“Sweet Child o’ Mine” – Guns N’ Roses","“Sympathy for the Devil” – The Rolling Stones","“Hey Jude” – The Beatles (refrein-outro)","“Royals” – Lorde"]},{"id":"andalusian","category":"epic","name":"De Andalusische cadens","formula":"vi – V – IV – III7","tag":"Flamenco & drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Al eeuwenlang het toonbeeld van passie en drama: de bas zakt onverbiddelijk stapsgewijs omlaag (**A → G → F → E**), totdat het vurige majeurakkoord **E7 (III7)** de blik scherp omhoog trekt en de cyclus opnieuw laat ontvlammen.","songs":["“Hit the Road Jack” – Ray Charles","“Smooth Criminal” – Michael Jackson","“Sultans of Swing” – Dire Straits (couplet)"]},{"id":"jazz251","category":"jazz","name":"De jazzverbinding ii–V–I","formula":"ii – V7 – I – I","tag":"Jazz & soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"In jazz en soul vervangt de warme mineur-tweede trap (**ii**, in C-majeur: Dm) vaak de gewone IV. Van **ii → V7 → I** zakt de bas steeds een reine kwint omlaag (D → G → C) — de meest natuurlijke zwaartekrachtbeweging in de westerse muziek.","songs":["“Sunday Morning” – Maroon 5 (bijna het hele nummer bestaat uit ii – V7 – I!)","“Autumn Leaves” – jazzstandard","“Fly Me to the Moon” – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"De swingstandard (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & standards","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Het volwassen jazz-zusje van de jaren 50-progressie: de grote septiem in **Imaj7 (Cmaj7)** geeft de thuishaven een fluweelachtige glans, voordat **vi → ii → V7** langs de kwintencirkel boterzacht door de maat swingt.","songs":["“I Got Rhythm” – George Gershwin (Rhythm Changes)","“Blue Moon” – Richard Rodgers","“Heart and Soul” – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"De tritonussubstitutie","formula":"ii – ♭II7 – I – I","tag":"Geheim jazzwapen","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Waarom mag je in C-majeur in plaats van **G7 (V7)** gewoon **Des7 (♭II7)** spelen? Omdat beide akkoorden precies dezelfde **tritonus (F en B / Ces)** in zich dragen! Tegelijk glijdt de bas nu boterzacht in halve toonstappen omlaag: **D → Des → C**.","songs":["“The Girl from Ipanema” – Antônio Carlos Jobim","Kenmerkende slotwendingen in lo-fi hiphop, neo-soul en gospel"]},{"id":"blues12","category":"jazz","name":"De bluescadens (dominant-blues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock-’n-roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"In de klassieke harmonieleer draagt vooral de V de dominantseptiem (**V7**). De blues gooit die regel overboord en geeft alle drie de hoofdakkoorden (**I7, IV7, V7**) die rauwe, aardse wrijving tussen grote terts en kleine septiem — precies daaruit ontstaat dat onmiskenbare bluesgevoel.","songs":["“Johnny B. Goode” – Chuck Berry","“Hound Dog” – Elvis Presley","“Sweet Home Chicago” – Robert Johnson / The Blues Brothers"]}];
const CHORDS_ENCYCLOPEDIA_NL = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Drieklank • Niveau 1","formula":"1 – 3 – 5","name":"Grote drieklank (C / Cmaj)","notesC":"C · E · G","structure":"grote terts (4 HT) + kleine terts (3 HT)","character":"Helder, stabiel, open en rustend. Akoestisch de meest evenwichtige drieklank, omdat de tonen rechtstreeks voortkomen uit de eerste boventonen (4:5:6) van een grondtoon.","usage":"Thuishaven en slotakkoord van bijna alle stukken in majeur (tonica I), stralende refreinen, hymnen en volksliederen.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Drieklank • Niveau 1","formula":"1 – ♭3 – 5","name":"Kleine drieklank (Cm / Cmin)","notesC":"C · Es · G","structure":"kleine terts (3 HT) + grote terts (4 HT)","character":"Warm, peinzend, zacht melancholisch of serieus. Al één enkele halve toon lager op de terts verandert de hele grondstemming.","usage":"Tonica in mineurstukken (i) en het emotionele parallelakkoord (vi) in talloze popballads.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Drieklank • Niveau 1","formula":"1 – ♭3 – ♭5","name":"Verminderde drieklank (C° / Cdim)","notesC":"C · Es · Ges","structure":"kleine terts (3 HT) + kleine terts (3 HT)","character":"Krap, gespannen, onrustig en geheimzinnig. Tussen de grondtoon en de ♭5 ontstaat een spanningsvolle tritonus (6 HT) die dringend om oplossing vraagt.","usage":"Leidtoonakkoord op de 7e trap in majeur (vii°) en de 2e trap in mineur (ii°), en als dramatisch doorgangsakkoord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Drieklank • Niveau 1","formula":"1 – 3 – ♯5","name":"Overmatige drieklank (C+ / Caug)","notesC":"C · E · Gis","structure":"grote terts (4 HT) + grote terts (4 HT)","character":"Zwevend, dromerig, surrealistisch en licht onheilspellend. Doordat alle afstanden even groot zijn (een symmetrische verdeling van het octaaf in drie gelijke delen), verliest het oor heel even het houvast.","usage":"Chromatische stijgende overgangen (bijv. C → C+ → C6 → C7), Beatles-ballads (“Oh! Darling”), filmmuziek en droomscènes.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Voorhouding • Niveau 2","formula":"1 – 4 – 5","name":"Kwartvoorhouding (Csus4 / Csus)","notesC":"C · F · G","structure":"reine kwart (5 HT) + grote secunde (2 HT)","character":"Open, verwachtingsvol en zwevend — noch majeur noch mineur, omdat de terts ontbreekt en door de kwart wordt vervangen (voorgehouden).","usage":"Lost klassiek op naar beneden, terug naar de grote terts (Csus4 → C). Beroemd uit rockriffs (The Who “Pinball Wizard”), worship, folk en plechtige slotakkoorden.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Voorhouding • Niveau 3","formula":"1 – 2 – 5","name":"Secundevoorhouding (Csus2)","notesC":"C · D · G","structure":"grote secunde (2 HT) + reine kwart (5 HT)","character":"Luchtig, weids, helder en modern — nog opener en minder dringend dan sus4. Laat volop ruimte voor zang en melodieën.","usage":"Akoestische pop, indie, ambient, sprankelende gitaararpeggio’s (The Police, Coldplay, Tom Petty “Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Praktijkkleur • Tweeklank","formula":"1 – 5 (– 8)","name":"Powerchord (C5)","notesC":"C · G (· C)","structure":"reine kwint (7 HT), bewust zonder terts","character":"Krachtig, rauw, direct en neutraal (noch majeur noch mineur). Doordat er geen terts meeklinkt, smelten de boventonen zelfs bij zware gitaardistortion strak samen zonder modderig te worden.","usage":"De ruggengraat van rock, punk en metal — één enkele greep die je moeiteloos over de hele toets kunt verschuiven.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Praktijkkleur • Vierklank","formula":"1 – 3 – 5 – 6","name":"Majeur met grote sext (C6, sixte ajoutée)","notesC":"C · E · G · A","structure":"grote drieklank + grote sext (9 HT)","character":"Zonnig, charmant, nostalgisch en behaaglijk — als een warme vintage glimlach zonder de wrijving van een septiem. (Bevat precies dezelfde tonen als Am7!)","usage":"Swing, klassieke Beatles-slotakkoorden (“She Loves You”), Hawaïaanse gitaar, chanson en als zacht alternatief voor maj7 op de tonica.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Praktijkkleur • Vierklank","formula":"1 – ♭3 – 5 – 6","name":"Mineur met grote sext (Cm6)","notesC":"C · Es · G · A","structure":"kleine drieklank + grote sext (9 HT)","character":"Bitterzoet, elegant en licht geheimzinnig: de grote sext licht de mineurklank op, en tussen de kleine terts en de sext ligt een tritonus. (Bevat precies dezelfde tonen als Aø7!)","usage":"Als mineursubdominant met toegevoegde sext vóór de dominant, als mineurtonica in jazz en bossa nova, en in film- en detectivemuziek.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Praktijkkleur • Vierklank","formula":"1 – 3 – 5 – 9","name":"Add9-akkoord (Cadd9)","notesC":"C · E · G · D","structure":"grote drieklank + grote none (14 halve tonen), zonder septiem","character":"Sprankelend, fris, emotioneel en modern. Anders dan bij sus2 blijft de warme grote terts behouden; anders dan bij maj9 ontbreekt de jazzy septiem.","usage":"Een van de populairste pop- en singer-songwriterakkoorden ooit (Oasis “Wonderwall”, Green Day, akoestische ballads).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septiemakkoord • Niveau 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantseptiemakkoord (C7)","notesC":"C · E · G · B♭","structure":"grote drieklank + kleine septiem (10 halve tonen)","character":"Krachtig, bluesy en stuwend. Tussen de grote terts (E) en de kleine septiem (B♭) ligt een tritonus die als een magneet naar de tonica (F) trekt.","usage":"De motor van de westerse harmonie op de V-trap (V7 → I) – en in de blues zelfs als aardse basiskleur op alle drie de trappen (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septiemakkoord • Niveau 2","formula":"1 – 3 – 5 – 7","name":"Groot septiemakkoord (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"grote drieklank + grote septiem (11 halve tonen)","character":"Zijdezacht, dromerig, warm, verfijnd en zwevend. De subtiele wrijving tussen de grote septiem en het octaaf geeft het majeurakkoord meteen diepte en elegantie.","usage":"Bossa nova, neosoul, lo-fi beats, jazzballads en als verfijnd tonica- of subdominantakkoord (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septiemakkoord • Niveau 2","formula":"1 – ♭3 – 5 – ♭7","name":"Mineur-septiemakkoord (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"kleine drieklank + kleine septiem (10 halve tonen)","character":"Fluweelzacht, ontspannen, cool en soepel. De kleine septiem haalt de zwaarte van de zuivere mineurdrieklank af en maakt de klank rond en zacht.","usage":"Alomtegenwoordig in funk, R&amp;B, soul en lo-fi, en als het klassieke beginakkoord van de jazzcadens ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septiemakkoord • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Halfverminderd septiemakkoord (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"verminderde drieklank + kleine septiem (10 halve tonen)","character":"Bitterzoet, weemoedig, beschouwend en ingetogen duister. Minder scherp dan volledig verminderd, maar vol warme, herfstachtige spanning.","usage":"De kenmerkende tweede trap van elke mineurcadens (iiø7 – V7 – i) – beroemd uit “Autumn Leaves”, het chanson en filmballads.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septiemakkoord • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Volledig verminderd septiemakkoord (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"3 gestapelde kleine tertsen (3 + 3 + 3 halve tonen)","character":"Hoogst dramatisch, spannend en theatraal – bevat maar liefst twee in elkaar grijpende tritonussen. Volledig symmetrisch: elk van de 4 tonen kan als grondtoon dienen!","usage":"Spanningsopbouwer in klassieke muziek en stomme films, chromatisch doorgangsakkoord (bijv. C → C♯°7 → Dm7) en veelzijdige modulatie-joker.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septiemakkoord • Niveau 3","formula":"1 – ♭3 – 5 – 7","name":"Mineur-majeur-7 (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"kleine drieklank + grote septiem (11 halve tonen)","character":"Mysterieus, filmisch, spannend en een tikkeltje duister. In de bovenste drie tonen (E♭–G–B) zit een overmatige drieklank verstopt!","usage":"Het beroemde “James Bond”- en film-noir-slotakkoord, en de karakteristieke klank van chromatische mineurlijnen (“Stairway to Heaven”, “My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; uitbreiding • Niveau 4","formula":"1 – 3 – 5 – 7 – 9","name":"Majeur-9-akkoord (Cmaj9)","notesC":"C · E · G · B · D","structure":"groot septiemakkoord + grote none (14 halve tonen)","character":"Weelderig, glinsterend, zwevend en luxueus. Bovenin klinkt een volledige G-majeurdrieklank (G–B–D) mee boven het warme C-fundament.","usage":"Neosoul, fusion, smooth jazz, R&amp;B en als breed stralend slotakkoord in moderne arrangementen.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; uitbreiding • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant 7♭9 (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"dominantseptiemakkoord + kleine none (13 halve tonen)","character":"Vurig, dramatisch, kruidig en extreem belust op oplossing. Boven de grondtoon C staat een volledig verminderd septiemakkoord (E–G–B♭–D♭)!","usage":"De klassieke jazz- en flamencodominant vóór een mineurakkoord (V7♭9 → i) — trekt onweerstaanbaar naar het doel.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; extensie • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant 7♯9 • “Hendrix-akkoord” (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"dominant septiemakkoord + overmatige none (15 HT)","character":"Rauw, funky, bijtend en elektriserend! Klinkt als majeur en mineur tegelijk, doordat onderaan de grote terts (E) en bovenaan de ♯9 (die klinkt als de kleine terts E♭) tegen elkaar botsen.","usage":"Onsterfelijk gemaakt door Jimi Hendrix (“Purple Haze”), funk, bluesrock, soul en pittige moderne jazzdominanten.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_NL = {"sec1Tag":"1. Basisprincipe","sec1Chip":"Tertsstapeling","sec1Title":"Wat is een akkoord — en hoe bouw je het op?","sec1Lead":"Een <strong>akkoord</strong> ontstaat zodra minstens <strong>drie verschillende tonen</strong> tegelijk (of vlak na elkaar als gebroken <em>arpeggio</em>) klinken als één harmonische eenheid. Het klassieke bouwprincipe heet <strong>tertsstapeling</strong>: je begint op een toon van de toonladder, slaat de volgende over, neemt de toon daarna — en stapelt zo grondtoon (<code>1</code>), terts (<code>3</code>), kwint (<code>5</code>) en bij vierklanken de septiem (<code>7</code>).","sec1MajorTitle":"Majeurdrieklank (4 + 3 halve tonen)","sec1MajorText":"Onderop ligt een <strong>grote terts</strong> (4 HT, bijv. <code>C → E</code>) en bovenop een <strong>kleine terts</strong> (3 HT, <code>E → G</code>). Samen vormen ze een reine kwint (7 HT) — helder, duidelijk en stabiel.","sec1MinorTitle":"Mineurdrieklank (3 + 4 halve tonen)","sec1MinorText":"Onderop ligt een <strong>kleine terts</strong> (3 HT, <code>C → E♭</code>) en bovenop een <strong>grote terts</strong> (4 HT, <code>E♭ → G</code>). Dezelfde reine kwint aan de buitenkant, maar een halve toon lager in het midden kleurt de klank warm en peinzend.","sec1BtnBuildMaj":"▶ Majeur stapelen (C – E – G)","sec1BtnBuildMin":"▶ Mineur stapelen (C – E♭ – G)","sec1BtnCompare":"▶ Direct vergelijken: Majeur ↔ Mineur","lexTag":"2. Akkoordenencyclopedie","lexChip":"19 beluisterbare typen","lexTitle":"Alle belangrijke akkoordtypen in één oogopslag","lexIntro":"Filter op akkoordfamilie en beluister elk akkoord op grondtoon <code>C</code> als <strong>vol akkoord</strong> of gebroken als <strong>arpeggio</strong> — precies passend bij de zes niveaus van de akkoordtraining plus de belangrijkste songbookkleuren.","filterAria":"Akkoordtypen filteren","filterAll":"Alle","filterTriad":"Drieklanken","filterSus":"Sus & kleur","filterSeventh":"Septiemakkoorden","filterExtended":"Jazz & extensies","lblNotesC":"Tonen op C:","lblStructure":"Opbouw:","lblCharacter":"Klankkarakter:","lblUsage":"Praktijk & luisteranker:","btnBlock":"▶ Vol akkoord","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Omkeringen & slash-akkoorden","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"Waarom de laagste toon het karakter van een akkoord verandert","sec3Lead":"Zolang een akkoord dezelfde tonen bevat (bijv. <code>C, E, G</code>), blijft het een C-majeurakkoord — maar afhankelijk van <strong>welke toon helemaal onderaan in de bas</strong> ligt, veranderen de stabiliteit, soepelheid en trekkracht enorm:","sec3Steps":["<strong>Grondligging (<code>Bass: 1</code>, bijv. <code>C</code>):</strong> De grondtoon ligt onderaan (<code>C–E–G</code>). Maximaal stabiel en gegrond — ideaal voor het begin en het slot.","<strong>1e omkering • sextakkoord (<code>Bass: 3</code>, bijv. <code>C/E</code>, becijferde bas <code>6</code>):</strong> De terts ligt in de bas (<code>E–G–C</code>). Lichter, vloeiender en ideaal voor soepele baslijnen.","<strong>2e omkering • kwartsextakkoord (<code>Bass: 5</code>, bijv. <code>C/G</code>, becijferde bas <code>6/4</code>):</strong> De kwint ligt in de bas (<code>G–C–E</code>). Zwevend en vol spanning — werkt vóór de dominant vaak als aanloop naar een cadens.","<strong>3e omkering bij vierklanken (<code>Bass: 7</code>, bijv. <code>G7/F</code>, becijferde bas <code>2</code>):</strong> De septiem ligt helemaal onderaan! Die dringt haast dwingend één stap omlaag naar de terts van het doelakkoord (<code>G7/F → C/E</code>).","<strong>Slash-akkoorden lezen (<code>Chord/Bass</code>):</strong> Links van de schuine streep staat het akkoord, rechts de laagste bastoon. <code>C/E</code> is een omkering; <code>F/G</code> zet zelfs een akkoordvreemde toon in de bas (wat die bekende zwevende popklank <code>G9sus4</code> oplevert)."],"sec3BtnRoot":"▶ Grondligging (C)","sec3BtnInv1":"▶ 1e omkering (C/E)","sec3BtnInv2":"▶ 2e omkering (C/G)","sec3BtnInv3":"▶ 3e omkering (G7/F → C/E)","sec3BtnWalkdown":"▶ Bas-walkdown (C – G/B – Am – C/G – F)","sec4Tag":"4. Diatonische trapakkoorden","sec4Chip":"Toonladder → Akkoorden","sec4Title":"Welke akkoorden van nature in elke toonsoort zitten","sec4Lead":"Stapel twee tertsen boven elk van de 7 trappen van een toonladder met <em>alleen de noten van die toonladder</em> en je krijgt een vast patroon van majeur-, mineur- en verminderde akkoorden — <strong>identiek in elke majeur- of mineurtoonsoort!</strong> Tik op een trap om hem meteen te horen:","sec4MajorLabel":"C majeur (alle witte toetsen) — Hoofdletter = majeur, kleine letter = mineur:","sec4MinorLabel":"A mineur (natuurlijk) — precies dezelfde toetsen, maar dan gehoord vanaf vi:","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Min","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Min","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • Verm.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Min","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • Verm.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (vaak E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Hoor alle 7 trappen in C majeur (I → vii° → I)","sec4BtnMinScale":"▶ Hoor alle 7 trappen in A mineur (i → VII → i)","sec5Tag":"5. Extensies, voicings & stemvoering","sec5Chip":"9 • 11 • 13 & stemvoering","sec5Title":"Van basisgrepen naar professionele harmonie","sec5Items":["<strong>Wat betekenen 9, 11 en 13?</strong> Tel je verder voorbij het octaaf (<code>8</code>), dan wordt de <code>2</code> een <strong>none (9)</strong>, de <code>4</code> een <strong>undecime (11)</strong> en de <code>6</code> een <strong>tredecime (13)</strong> een octaaf hoger — daar schitteren ze als klankkleur bovenop zonder scherp tegen de grondtoon te schuren.","<strong>De meest gemaakte verwarring — <code>sus2</code> vs. <code>add9</code> vs. <code>maj9</code> vs. <code>9</code>:</strong> <code>Csus2</code> vervangt de terts (<code>1–2–5</code>). <code>Cadd9</code> behoudt de terts, maar heeft <em>geen</em> septiem (<code>1–3–5–9</code>). <code>Cmaj9</code> bevat de <em>grote</em> septiem (<code>1–3–5–7–9</code>), terwijl een gewone <code>C9</code> de <em>dominante</em> kleine septiem (<code>1–3–5–♭7–9</code>) meebrengt!","<strong>Guide tones (terts &amp; septiem):</strong> De terts (<code>3</code>) en de septiem (<code>7</code>) bepalen vrijwel het hele karakter van een septiemakkoord. De reine kwint (<code>5</code>) klinkt vanzelf al sterk mee in de boventonen van de grondtoon en kan in volle jazz- of bandvoicings gerust worden weggelaten.","<strong>Stemvoering (voice leading):</strong> In plaats van bij elke akkoordwissel met je hele hand van grondligging naar grondligging te springen, <strong>houd je gemeenschappelijke tonen aan</strong> en verplaats je de overige stemmen maar 1–2 halve tonen. Zelfs een simpel popschema van 4 akkoorden klinkt zo meteen vloeiend en zangerig."],"sec5BtnCompare9":"▶ Vergelijk: Csus2 → Cadd9 → Cmaj9","sec5BtnJumpy":"▶ Springende grondliggingen (C – Am – F – G – C)","sec5BtnSmooth":"▶ Vloeiende stemvoering (dezelfde akkoorden, kleinste stapjes)","sec6Tag":"6. Leadsheet-spiekbriefje","sec6Chip":"Symbolen lezen","sec6Title":"Akkoordsymbolen overal moeiteloos lezen","sec6Intro":"In songbooks, jazz-Real Books en popcharts worden vaak verschillende afkortingen gebruikt voor precies hetzelfde akkoord. Dit overzicht vertaalt de belangrijkste tekens in één oogopslag:","sec6Rows":[{"code":"C","meaning":"Majeurdrieklank (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Mineurdrieklank (1–♭3–5)"},{"code":"C7","meaning":"Dominantseptiemakkoord (majeur + kl. 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Majeurseptiemakkoord (majeur + gr. 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Mineurseptiemakkoord (mineur + kl. 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Verminderde drieklank / Volledig verminderd 7"},{"code":"Cø7 · Cm7♭5","meaning":"Halfverminderd septiemakkoord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Overmatige drieklank (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Voorhouding: terts vervangen door 4 of 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Toegevoegde 9 (zonder 7) · Drieklank met grote sext · Slash-bas E"}],"sec6Note":"<strong>Let op hoofdletters &amp; regionale nootnamen:</strong> <code>CM7</code> (hoofdletter M) betekent <em>Major 7</em>, terwijl <code>Cm7</code> (kleine letter m) staat voor <em>Minor 7</em>. In Duitse/Midden-Europese notatie wordt de internationale <code>B</code> geschreven als <code>H</code> en <code>B♭</code> als <code>B</code> — in de Instellingen kun je zelf je voorkeursnotatie kiezen.","sec7Tag":"7. Gehoortrainingskompas","sec7Chip":"4-stappenmethode","sec7Title":"Zo herken je akkoorden betrouwbaar op het gehoor","sec7Steps":["<strong>1. Voel de basiskleur:</strong> Klinkt de kern helder (majeur), warm en zacht (mineur), open en zwevend (sus2/sus4) of symmetrisch en gespannen (dim/aug)?","<strong>2. Controleer de kwint:</strong> Is het raamwerk stabiel (reine 5), naar binnen gedrukt (♭5 → verminderd / halfverminderd) of uitgerekt en dromerig (♯5 → overmatig)?","<strong>3. Luister naar de septiem:</strong> Hoor je een glanzende glinstering bovenin (<code>maj7</code>), een sterke drang vooruit (<code>7</code>) of een zacht, rond klankbed (<code>m7</code>)?","<strong>4. Neurie voor omkeringen de laagste noot mee:</strong> Zing eerst de basnoot en voel of die klinkt als de stevige grondtoon (<code>1</code>), de lichtere terts (<code>3</code>) of de zwevende kwint (<code>5</code>)."],"sec7JumpIntervals":"Naar intervallen →","sec7JumpCadences":"Naar cadensen & harmonie →","sec7JumpCircle":"Naar de kwintencirkel →","sec7JumpArranging":"Naar arrangeren →"};
const PRODUCTION_REFERENCE_COPY_NL = {"sec1Tag":"1. Frequentiekaart","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Het frequentiespectrum: waar elk instrument thuishoort","sec1Lead":"Het menselijk gehoor omvat ongeveer <strong>20 Hz tot 20 kHz</strong> — en we nemen toonhoogte en frequenties <strong>logaritmisch in octaven</strong> waar: elke verdubbeling (bijv. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) klinkt als een even grote stap omhoog. Daarom gebruiken EQ-trainingen <strong>roze ruis</strong>: dat verdeelt precies evenveel energie over elk octaaf. Tik op een band om de EQ-boost in roze ruis of de zuivere referentietoon te horen:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Toon","bands":[{"hz":63,"title":"63 Hz • Subbas","range":"20 – 80 Hz","desc":"Meer voelbaar dan hoorbaar: het diepe fundament van de kick, 808-sub en bioscoopdreun. Te veel hiervan vreet meteen je headroom op en dreunt op kleine speakers."},{"hz":125,"title":"125 Hz • Bas & punch","range":"80 – 180 Hz","desc":"Warmte en fysieke punch van basgitaar, de body van de kick en lage mannenstemmen. Hier wordt bepaald of het laag strak draagt of wollig dreunt."},{"hz":250,"title":"250 Hz • Body / Modder","range":"180 – 350 Hz","desc":"Volheid voor gitaren, piano en zang — maar ook de beruchtste <strong>modderzone</strong> als er zich te veel sporen opstapelen. Een subtiele verlaging ruimt de mix meteen op."},{"hz":500,"title":"500 Hz • Hout & dozig","range":"350 – 750 Hz","desc":"Houterige warmte bij akoestische instrumenten; als dit te sterk aanwezig is, klinkt een mix al snel hol, dozig of kartonachtig."},{"hz":1000,"title":"1 kHz • Kern & nasaal","range":"750 Hz – 1,5 kHz","desc":"Centraal ankerpunt van bijna elke melodie — komt zelfs door op piepkleine telefoonspeakers. Te veel hiervan klinkt al snel nasaal of toeterig."},{"hz":2000,"title":"2 kHz • Presentie & attack","range":"1,5 – 3 kHz","desc":"Spraakverstaanbaarheid, plectrumaanslag, de klik van de snare en definitie. Voor dit gebied is het menselijk oor extra gevoelig."},{"hz":4000,"title":"4 kHz • Bite & directheid","range":"3 – 5,5 kHz","desc":"Medeklinkers, gitaar-bite en nabijheid recht voor je neus. Doseer voorzichtig: te veel maakt de oren snel moe."},{"hz":8000,"title":"8 kHz • Briljantie & glans","range":"6 – 10 kHz","desc":"Scherpe S-klanken (sibilantie rond 6–7 kHz), bekkenglans en frisse studioglans bij akoestische gitaar en zang."},{"hz":12000,"title":"12 kHz • Lucht (Air)","range":"10 – 16 kHz","desc":"Een open, zijdeachtige ‘air’-glans over de hele mix — alsof je een raam opendoet zonder dat het scherp wordt."}],"sec2Tag":"2. De equalizer (EQ) begrijpen","sec2Chip":"Filters • Q-factor • Cut vs. boost","sec2Title":"De 4 filtervormen en de regel ‘eerst opruimen, dan kleuren’","sec2Lead":"Een <strong>equalizer</strong> is in feite een nauwkeurige volumeregelaar voor specifieke frequentiegebieden. Als je de vier basisvormen kent, hoor je elke ingreep meteen terug:","sec2Items":["<strong>Low-cut (hoogdoorlaatfilter):</strong> Snijdt alles onder een grensfrequentie weg. Het belangrijkste opruimfilter in de mix — verwijdert bijgeluiden, contactgeluid en onnodig laag uit zang, gitaren, strijkers en bekkens.","<strong>High-cut (laagdoorlaatfilter):</strong> Dempt alles boven een grensfrequentie. Maakt schelle sporen zachter of plaatst achtergrondpads subtiel verder naar achteren.","<strong>Bell-filter &amp; Q-factor:</strong> Versterkt of verzwakt rond een gekozen frequentie. De <strong>Q-factor</strong> bepaalt de breedte: een <em>lage Q</em> (bijv. <code>0.7</code>) vormt breed en muzikaal; een <em>hoge Q</em> (bijv. <code>4–6</code>) werkt smal en chirurgisch tegen specifieke resonanties.","<strong>Low &amp; high shelf:</strong> Verhoogt of verlaagt het volledige laag of hoog gelijkmatig als een plateau (bijv. een ‘air’-shelf van +2 dB vanaf 10 kHz).","<strong>Cut before boost &amp; maskering:</strong> Wanneer twee instrumenten om hetzelfde gebied vechten (bijv. kick en bas rond 80–120 Hz), klinkt zachtjes <em>verlagen</em> op de bijrol bijna altijd schoner dan eindeloos opdraaien van de hoofdrol."],"sec2BtnLowcut":"▶ A/B: Low-cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Brede Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Smalle Q (4,6)","sec2BtnCutMid":"▶ A/B: Midden-cut (−11 dB bij 500 Hz)","sec3Tag":"3. Stereobeeld & panning","sec3Chip":"Links • Midden • Rechts","sec3Title":"Breedte creëren zonder dat de mix uit elkaar valt","sec3Lead":"Met <strong>panning</strong> verdelen we instrumenten tussen helemaal links (<code>L 100%</code>), het midden (<code>C 0%</code>) en helemaal rechts (<code>R 100%</code>). Luister bij voorkeur met een koptelefoon of twee stereospeakers om de spreiding te horen:","sec3LeftTitle":"Wat thuishoort in het midden","sec3LeftText":"<strong>Kick, bas, snare en hoofdzang</strong> vormen de stabiele as in het midden. Lage frequenties bevatten veel energie — hard naar links of rechts gepand klinken ze uit balans en verliezen ze druk op monosystemen.","sec3RightTitle":"Wat naar links &amp; rechts mag","sec3RightText":"<strong>Slaggitaren, piano/keys, koortjes, percussie en tegenmelodieën</strong> geven aan de zijkanten ruimte voor de hoofdzang. Elkaar spiegelende partners (bijv. gitaar links, piano rechts) houden de stereobalans in evenwicht.","sec3Note":"<strong>Monocompatibiliteit controleren:</strong> Clubinstallaties, bluetoothspeakers en telefoons mengen links en rechts vaak samen tot <em>mono</em>. Als een extreem breed effect in mono plotseling hol of dun klinkt, doven fasecomponenten elkaar uit.","sec3BtnMono":"▶ 1. Smalle monomix (alles in het midden)","sec3BtnStereo":"▶ 2. Brede stereomix (gitaar L · piano R)","sec3BtnPanSweep":"▶ 3. Panoramabeweging (links → midden → rechts)","sec4Tag":"4. Dieptewerking (dichtbij & veraf)","sec4Chip":"Galm • Delay • Direct geluid","sec4Title":"De derde dimensie: dichtbij voorin vs. zwevend op de achtergrond","sec4Lead":"Een levendige mix heeft drie assen: <strong>hoogte</strong> (frequenties), <strong>breedte</strong> (panning) en <strong>diepte</strong> (voor ↔ achter). Onze hersenen schatten afstand in aan de hand van drie eenvoudige aanwijzingen:","sec4Steps":["<strong>1. Droog vs. galm (dry/wet):</strong> Hoe meer direct, droog geluid er aankomt, hoe dichterbij de muzikant klinkt. Veel galm (<em>reverb</em>) duwt een geluid meteen verder naar achteren in de ruimte.","<strong>2. Helderheid (demping van het hoog):</strong> Lucht absorbeert hoge frequenties over afstand. Een helder geluid klinkt dichtbij; een iets gedempter geluid (high-cut) klinkt verder weg.","<strong>3. Pre-delay &amp; delay in plaats van eindeloze galm:</strong> Een korte <em>pre-delay</em> (20–50 ms vóór de galmstaart) houdt zang duidelijk vooraan terwijl het toch ruimte geeft. Ritmische <em>delays</em> zorgen vaak voor zuiverdere diepte dan enorme galmdekens."],"sec4BtnDry":"▶ Dichtbij & direct (droog, vooraan in de mix)","sec4BtnWet":"▶ Veraf & zacht (stiller, veel ruimtelijke galm)","sec5Tag":"5. Dynamiek, compressie & headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Niveaus temmen zonder de muziek plat te drukken","sec5Lead":"<strong>Dynamiek</strong> is het verschil tussen zachte en luide passages. Een <strong>compressor</strong> werkt als een razendsnelle automatische volumeregelaar die luide pieken zachtjes temt, zodat zachte details hoorbaar blijven:","sec5Facts":[{"title":"Threshold (drempel)","text":"Het niveau (bijv. −18 dBFS) waarop de compressor begint in te grijpen. Alles wat zachter is, blijft onaangeroerd."},{"title":"Ratio (verhouding)","text":"Hoe sterk pieken boven de drempel worden teruggedrukt: <code>2:1</code> is mild, <code>4:1</code> stevig, en <code>10:1+</code> werkt als een limiter."},{"title":"Attack (aanspreektijd)","text":"Hoe snel hij ingrijpt: <em>snel</em> (1–5 ms) vlakt scherpe pieken af; <em>langzaam</em> (20–40 ms) laat de eerste aanslag (punch) door."},{"title":"Release (hersteltijd)","text":"Hoe snel het volume weer normaal wordt — het meest muzikaal als dit meeademt op de groove van het nummer."}],"sec5Headroom":"<strong>Headroom &amp; digitaal clippen (<code>0 dBFS</code>):</strong> In digitale audio is <code>0 dBFS</code> een hard plafond — alles daarboven vervormt lelijk (clipping). Laat tijdens het mixen zo'n <code>6 dB</code> ruimte (headroom) over; pas een zuivere <strong>limiter</strong> aan het eind verhoogt het eindvolume veilig.","sec6Tag":"6. Afluisteren & gehoorbescherming","sec6Chip":"Fletcher-Munson & pauzes","sec6Title":"Waarom zacht luisteren zowel je oren als je mixen beschermt","sec6Steps":["<strong>De luidheidsval (Fletcher-Munson-curve):</strong> Op hoger volume nemen menselijke oren automatisch meer bas en hoog waar. Daarom klinkt “1 dB harder” bij een A/B-vergelijking bijna altijd beter — stem het volume bij het vergelijken dus altijd op elkaar af!","<strong>Controleren op laag volume:</strong> Zet de mix even op rustig gespreksniveau. Blijven zang, snare en hoofdmelodie goed verstaanbaar, dan klopt je balans.","<strong>Gehoorbescherming &amp; frisse oren:</strong> Na 30–45 minuten geconcentreerd luisteren wennen je oren aan scherp hoog of zware bas. Slechts 5 minuten echte stilte reset je waarneming — en beschermt je gehoor voor het leven."],"sec6JumpArticle":"Artikel: Kern, rand & lucht →","sec6JumpPhysics":"Naar Fysica & geluid →","sec6JumpArranging":"Naar Arrangeren →"};
const MELODY_REFERENCE_COPY_NL = {"sec1Tag":"1. Stappen, sprongen & contour","sec1Chip":"Waarom melodieën blijven hangen","sec1Title":"Wat een melodie onvergetelijk maakt","sec1Lead":"De sterkste melodieën uit de muziekgeschiedenis klinken moeiteloos zingbaar — en dat is geen toeval. Ze combineren <strong>rustige stapsgewijze bewegingen</strong> (secunden) met een paar gerichte <strong>sprongen</strong> als emotioneel uitroepteken:","sec1LeftTitle":"Stappen dragen de stroom","sec1LeftText":"Wanneer een melodie vooral stapsgewijs beweegt (bijv. <code>Do – Re – Mi – Fa – Sol</code>), volgt het oor haar moeiteloos als een gesproken zin. Stappen geven warmte en zingbaarheid.","sec1RightTitle":"Sprongen zorgen voor hoogtepunten","sec1RightText":"Een grote sprong omhoog (kwart, kwint, sext of octaaf) opent ineens de ruimte en geeft kippenvel — vooral als de melodie daarna <strong>stapsgewijs in tegengestelde richting</strong> weer in balans komt.","sec1Contours":"<strong>De 4 klassieke melodiecontouren:</strong> <em>Boog</em> (stijgt naar een hoogtepunt en daalt rustig af — de tijdloze klassieker), <em>Golf</em> (deint zacht op en neer), <em>Stijgend</em> (bouwt spanning op naar het refrein) en <em>Dalend</em> (zuchtend, ontspannend).","sec1BtnStepwise":"▶ Zingbare boogmelodie (stappen + gerichte sprong)","sec1BtnJumpy":"▶ Contrast: alleen wijde sprongen (onrustig & moeilijk te onthouden)","sec2Tag":"2. Motief, variatie & sequens","sec2Chip":"Uit 3 tonen ontstaat een song","sec2Title":"Herhaling met een kleine variatie: het geheim achter oorwurmen","sec2Lead":"Een <strong>motief</strong> is het kleinste herkenbare muzikale idee — vaak slechts 3 tot 5 noten met een pakkend ritme (denk aan het beroemde <em>ta-ta-ta-taaa</em> uit Beethovens 5e symfonie). Sterke melodieën strooien niet om de twee maten met nieuwe ideeën, maar <strong>ontwikkelen één sterk motief</strong> verder:","sec2Items":["<strong>Letterlijke herhaling:</strong> Het oor houdt van herkenning! Een motief twee keer laten klinken zet het meteen vast in het geheugen.","<strong>Sequens (stapsgewijze verschuiving):</strong> Hetzelfde motief stijgt of daalt telkens een trapje (bijv. <code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>). Zo ontstaat voorwaartse stuwkracht met directe herkenbaarheid.","<strong>Ritmische variatie:</strong> Dezelfde tonen met een nieuw ritme (syncope, gepuncteerde noot of rust) klinken meteen fris, maar blijven toch vertrouwd.","<strong>Climax (hoogtepunt):</strong> Bij de derde poging breekt de melodie uit het patroon en bereikt haar hoogste of meest expressieve toon."],"sec2BtnSeq":"▶ Motiefsequens (zelfde motief stijgt stap voor stap)","sec2BtnVar":"▶ Motief + ritmische variatie (zelfde noten, nieuwe groove)","sec3Tag":"3. Frasering & vraag–antwoord","sec3Chip":"Voorzin • Nazin • Adem","sec3Title":"Muzikale interpunctie: waarom rusten net zo belangrijk zijn als noten","sec3Lead":"Een melodie zonder rusten klinkt als een tekst zonder punten en komma's. De meeste melodieën groeperen zich in <strong>frasen</strong> van 2 of 4 maten die werken als een gesprek tussen een <strong>vraag (voorzin)</strong> en een <strong>antwoord (nazin)</strong>:","sec3Steps":["<strong>1. De muzikale vraag (halve cadens):</strong> Eindigt op een onopgeloste dominanttoon (<code>V</code> – vaak <code>Re</code> of <code>Ti</code>). Je oor voelt meteen: “Hier komt nog iets achteraan!”","<strong>2. De adempauze (rust):</strong> Een kort moment van stilte laat de vraag bezinken, geeft de zanger lucht en maakt ruimte voor een korte fill van de begeleiding.","<strong>3. Het muzikale antwoord (authentieke cadens):</strong> Pakt het begin van de vraag weer op, maar buigt aan het einde rustig terug naar de grondtoon (<code>I</code> / <code>Do</code>) – het gevoel van thuiskomen."],"sec3BtnQuestion":"▶ Open vraag (eindigt vol spanning op V)","sec3BtnAnswer":"▶ Gesloten antwoord (komt rustig thuis op I)","sec3BtnPeriod":"▶ Volledige vraag-antwoordperiode","sec4Tag":"4. Akkoordtonen vs. spanningstonen","sec4Chip":"Melodie ontmoet harmonie","sec4Title":"Hoe melodietonen schuren tegen en oplossen in de akkoorden eronder","sec4Lead":"Boven elk akkoord spelen de 7 tonen van de toonladder heel verschillende rollen – als je dat verschil hoort, doorzie je meteen de emotionele kern van elke melodie:","sec4Items":["<strong>Akkoordtonen (<code>1, 3, 5</code> – stabiele ankers):</strong> Tonen die bij het klinkende akkoord horen. Landt een melodie daarop (vooral op beklemtoonde tellen), dan klinkt ze helder, geaard en zeker.","<strong>Doorgangstonen &amp; wisselnoten:</strong> Liggen meestal op onbeklemtoonde tellen en verbinden twee akkoordtonen soepel met elkaar (bijv. <code>C – D – E</code> boven C-majeur: <code>D</code> leidt elegant van <code>C</code> naar <code>E</code>).","<strong>Voorhouding (appoggiatura) – de kippenveltruc:</strong> Een akkoordvreemde toon staat gedurfd precies op een <em>beklemtoonde</em> tel (bijv. <code>A</code> boven C-majeur) en lost pas daarna één stap op naar de akkoordtoon (<code>G</code>). Juist die korte wrijving wekt verlangen op!"],"sec4BtnChordTones":"▶ Alleen akkoordtonen (stabiel, maar eenvoudig)","sec4BtnPassing":"▶ Met doorgangstonen & voorhouding (levendig & gevoelvol)","sec5Tag":"5. Songvormen & spanningsboog","sec5Chip":"Intro • Couplet • Refrein • Bridge","sec5Title":"De architectuur van complete songs","sec5Lead":"Een complete song ontstaat door contrasterende melodiedelen tot een spanningsboog te verbinden. Deze zes bouwstenen kom je in bijna elk pop-, rock- en folknummer tegen:","sec5Parts":[{"name":"Intro","role":"Opening & sfeer","desc":"Zet het tempo, de toonsoort en de klankwereld neer – vaak met de centrale riff of het akkoordpatroon, nog voordat de zang inzet."},{"name":"Couplet (Verse)","role":"Verhaal & opbouw","desc":"Vertelt het verhaal en beweegt zich meestal in een rustigere, lagere zangligging, zodat er later nog ruimte overblijft om te klimmen."},{"name":"Pre-Chorus","role":"Spanningsopbouw","desc":"Kort overgangsdeel (2–4 maten) dat harmonisch en melodisch aantrekt en maximale spanning opbouwt richting het refrein."},{"name":"Refrein (Chorus)","role":"Hoogtepunt & hook","desc":"Het emotionele hart van de song: de meest pakkende melodie, vaak in een hogere ligging, met een helder ritme en een voller arrangement."},{"name":"Bridge (C-deel)","role":"Contrast & keerpunt","desc":"Breekt na het 2e refrein bewust uit het patroon (nieuwe akkoorden, nieuwe melodiecontour), zodat het laatste refrein weer extra hard binnenkomt."},{"name":"Outro","role":"Afsluiting & einde","desc":"Bouwt de energie rustig af, herhaalt de hook of eindigt op een memorabel slotakkoord."}],"sec5FormLink":"Vormleer","sec5Note":"<strong>Twee tijdloze vormmodellen:</strong> Moderne nummers gebruiken meestal de <strong>couplet–refreinvorm</strong> (bijv. <code>Intro – V1 – C – V2 – C – Bridge – C – Outro</code>). Jazzstandards, musicals en veel Beatles-klassiekers (zoals “Yesterday”) gebruiken de <strong>AABA-vorm</strong>: twee keer het hoofdthema (<code>A</code>), een contrasterend middendeel (<code>B</code> / bridge) en de terugkeer naar <code>A</code>.","sec6Tag":"6. Gehoortrainingskompas voor melodieën","sec6Chip":"4-stappenmethode","sec6Title":"Zo onthoud en herken je melodieën betrouwbaar tijdens het oefenen","sec6Steps":["<strong>1. Voel eerst de contour, niet de losse noten:</strong> Teken in je hoofd de lijn mee – waar stijgt, daalt of springt de melodie?","<strong>2. Veranker begin- &amp; eindtoon in de toonsoort:</strong> Luister direct na de referentiecadens op welke solfège-trap (<code>Do, Mi, Sol …</code>) de frase begint en waar ze landt.","<strong>3. Scheid ritme en toonhoogte:</strong> Tik of spreek in je hoofd eerst het ritmische patroon (achtsten, kwarten, gepunteerde noten) en vul daarna de toonhoogtes in.","<strong>4. Zing het meteen in stilte na:</strong> Zodra je een frase na één keer luisteren innerlijk kunt neuriën, zit ze in je werkgeheugen en kun je elke noot rustig nakijken."],"sec6JumpSolfege":"Naar solfège & trappen →","sec6JumpIntervals":"Naar intervallen →","sec6JumpRhythm":"Naar ritme & maatsoort →","sec6JumpArranging":"Naar arrangeren →"};
const COUNTERPOINT_REFERENCE_COPY_NL = {"sec1Tag":"1. Wat is contrapunt?","sec1Chip":"Punctus contra punctum","sec1Title":"Wanneer twee melodieën een gelijkwaardig gesprek voeren","sec1Lead":"Het woord <strong>contrapunt</strong> komt van het Latijnse <em>punctus contra punctum</em> — letterlijk ‘punt tegen punt’ (punt = noot). In plaats van één melodie met begeleidende blokakkoorden weeft contrapunt <strong>twee of meer zelfstandige melodielijnen</strong> door elkaar, zodat elke stem afzonderlijk zingbaar blijft en ze samen een samenhangende harmonie vormen:","sec1LeftTitle":"Homofonie (verticaal)","sec1LeftText":"Eén duidelijke hoofdmelodie voert de boventoon, terwijl de andere stemmen eronder meebewegen als een ondersteunend akkoordtapijt. Ideaal wanneer tekst en zanglijn centraal staan.","sec1RightTitle":"Polyfonie / Contrapunt (horizontaal)","sec1RightText":"Meerdere gelijkwaardige lijnen bewegen met een eigen contour en een eigen ritme. Je oor kan elke stem afzonderlijk volgen of genieten van hoe ze in elkaar grijpen.","sec1BtnHomo":"▶ Homofonie (melodie + blokakkoorden)","sec1BtnPoly":"▶ Contrapunt (twee zelfstandige stemmen)","sec2Tag":"2. De 4 stembewegingen","sec2Chip":"Het ABC van stemvoering","sec2Title":"Hoe twee stemmen ten opzichte van elkaar kunnen bewegen","sec2Lead":"Zodra twee stemmen van de ene noot naar de volgende gaan, zijn er precies <strong>vier mogelijke soorten beweging</strong> — en die bepalen of stemmen samensmelten of zelfstandig blijven klinken:","sec2Motions":[{"name":"Tegenbeweging (Motus contrarius)","desc":"De ene stem stijgt terwijl de andere daalt. De gouden standaard van het contrapunt: het zorgt voor maximale zelfstandigheid en ruimtelijkheid."},{"name":"Zijbeweging (Motus obliquus)","desc":"Eén stem blijft liggen terwijl de andere beweegt. Dit geeft rust, houvast en vormt de basis voor expressieve voorhoudingen."},{"name":"Parallelle beweging (Motus parallelus)","desc":"Beide stemmen bewegen in dezelfde richting met hetzelfde interval. Warm en vol in tertsen en sexten — maar bij kwinten en octaven versmelten de stemmen te sterk."},{"name":"Rechte beweging (Motus rectus)","desc":"Beide stemmen gaan in dezelfde richting, maar met een verschillend interval (bijv. terts → sext). Spaarzaam toegepast houdt dit de balans erin."}],"sec2BtnContrary":"▶ Tegenbeweging (openen & sluiten)","sec2BtnOblique":"▶ Zijbeweging (één stem blijft liggen)","sec2BtnParallel":"▶ Parallelle beweging (warme tertsen)","sec2BtnSimilar":"▶ Rechte beweging (dezelfde richting, nieuw interval)","sec3Tag":"3. Consonantie & parallelverbod","sec3Chip":"Akoestiek, geen bureaucratie","sec3Title":"Waarom parallelle kwinten en octaven in contrapunt worden vermeden","sec3Lead":"De beroemde regels van het contrapunt zijn geen willekeurige bureaucratie, maar toegepaste akoestiek met één simpel doel: <strong>elke stem duidelijk hoorbaar en zelfstandig houden</strong>:","sec3Items":["<strong>Volkomen consonanten (<code>1, 5, 8</code>):</strong> Primen, kwinten en octaven hebben zulke eenvoudige frequentieverhoudingen dat veel van hun boventonen samenvallen. Bewegen twee stemmen parallel in kwinten of octaven, dan versmelten ze in het oor heel even tot één stem — de meerstemmigheid zakt in elkaar!","<strong>Onvolkomen consonanten (<code>3, 6</code>):</strong> Tertsen en sexten vormen de ruggengraat van het contrapunt: ze klinken warm en kleurrijk terwijl beide stemmen herkenbaar blijven.","<strong>Dissonanten (<code>2, 4, 7, tritone</code>):</strong> Wrijving zorgt voor leven en voorwaartse drang. In de strenge stijl springen dissonanten niet onvoorbereid binnen, maar komen ze vloeiend binnen als doorgangstoon of overgebonden voorhouding en lossen ze stapsgewijs op. De kwart geldt daarbij alleen als dissonant boven de laagste stem — akoestisch gezien is 4:3 een consonant.","<strong>Ritmisch geven en nemen &amp; aparte hoogtepunten:</strong> Wanneer de bovenstem rust op een lange noot, bloeit de onderstem op — en elke lijn bereikt op een ander moment zijn eigen hoogtepunt."],"sec3BtnParFifths":"▶ Parallele kwinten (stemmen versmelten tot een hol blok)","sec3BtnContraryThirds":"▶ Tegenbeweging (helder & levendig)","sec4Tag":"4. De 5 soorten van Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Stap voor stap naar vrij contrapunt","sec4Lead":"Componist Johann Joseph Fux ontwikkelde een trainingsprogramma waar ook Mozart, Haydn en Beethoven uit leerden. Boven een rustige basismelodie — de <strong>cantus firmus</strong> — oefen je vijf opbouwende niveaus (<em>soorten</em>):","sec4Species":[{"name":"1e soort","role":"1 : 1 • Noot tegen noot","desc":"Eén consonante noot tegenover elke noot van de cantus firmus. Scherpt je gevoel voor tegenbeweging en zuivere intervalkeuzes."},{"name":"2e soort","role":"2 : 1 • Twee tegen één","desc":"Twee halve noten per noot van de cantus firmus. Introduceert een vloeiend ritme en subtiele doorgangsdissonanten op lichte maatdelen."},{"name":"3e soort","role":"4 : 1 • Vier tegen één","desc":"Vier kwartnoten per noot van de cantus firmus. Bouwt levendige melodische bogen met doorgangs- en wisselnoten."},{"name":"4e soort","role":"Syncopen & voorhoudingen","desc":"Een consonante noot wordt over de maatstreep aangehouden, schuurt even als dissonant (bijv. 7–6 of 4–3) en lost zachtjes stapsgewijs omlaag op."},{"name":"5e soort","role":"Bloeiend contrapunt","desc":"Combineert alle vier de soorten vrij tot een expressieve, soepele tegenmelodie — echte levende muziek!"}],"sec4Note":"<strong>Luistertip voor de 4e soort:</strong> Let in het derde voorbeeld op de korte wrijving precies op elke nieuwe basnoot — dat is het klassieke <strong>voorhoudingseffect</strong> (suspension), dat van Palestrina en Bach tot moderne filmscores voor kippenvel zorgt.","sec4BtnSp1":"▶ 1e soort (noot tegen noot)","sec4BtnSp2":"▶ 2e soort (2 : 1 met doorgangstonen)","sec4BtnSp4":"▶ 4e soort (7–6-voorhoudingsketen)","sec5Tag":"5. Imitatie, canon & fuga","sec5Chip":"Eén idee, vele stemmen","sec5Title":"Wanneer stemmen elkaar nabootsen en spiegelen","sec5Lead":"Contrapunt wordt pas echt magisch wanneer stemmen niet zomaar bij elkaar passen, maar <strong>precies hetzelfde muzikale thema</strong> aan elkaar doorgeven:","sec5Items":["<strong>Imitatie:</strong> Stem 2 pakt vlak na stem 1 exact hetzelfde motief op — vaak op dezelfde toonhoogte, een octaaf lager of een kwint hoger.","<strong>Canon:</strong> De strengste vorm van imitatie. Elke stem speelt of zingt van begin tot eind exact dezelfde melodie, maar verschoven in de tijd (zoals ‘Vader Jacob’; in Pachelbels Canon vormen drie violen de canon boven een herhaalde bas).","<strong>Fuga:</strong> Het kroonjuweel (geperfectioneerd door Johann Sebastian Bach). Eén stem introduceert het thema (<em>Dux</em>) alleen, de volgende antwoordt een kwint verder (<em>Comes</em>), terwijl stem 1 een contrasterend <em>contrasubject</em> weeft.","<strong>Spiegelingen &amp; transformaties:</strong> Componisten draaien een thema ondersteboven (<em>omkering</em> — elke stap omhoog wordt een stap omlaag), rekken het uit in slow motion (<em>augmentatie</em>) of laten het achterstevoren klinken (<em>kreeftengang</em>)."],"sec5BtnCanon":"▶ Tweestemmige canon (verschoven imitatie)","sec5BtnInversion":"▶ Thema & omkering (spiegelcontrapunt)","sec6Tag":"6. Contrapunt vandaag & luisterkompas","sec6Chip":"Van Bach tot pop & film","sec6Title":"Waar je elke dag contrapunt hoort — en hoe je het herkent","sec6Lead":"Contrapunt is niet alleen voor barokorgels of renaissancekoren: een <strong>walking bass</strong> in de jazz, de melodieuze baslijnen van Paul McCartney bij The Beatles, twee elkaar beantwoordende gitaren in rock, tegenmelodieën in poprefreinen en epische filmthema’s steunen allemaal op precies dezelfde principes.","sec6Steps":["<strong>1. Volg de stemmen één voor één:</strong> Luister twee keer naar een passage — zing eerst in gedachten de bovenste lijn mee en richt je daarna uitsluitend op de laagste baslijn.","<strong>2. Voel het openen en sluiten:</strong> Wanneer de bovenstem stijgt terwijl de bas daalt, hoor je meteen de opbloeiende ruimte van de tegenbeweging.","<strong>3. Herken voorhoudingen als zoete wrijving:</strong> Luister naar korte botsingen op zware tellen die vloeiend één stap lager ontspannen.","<strong>4. Gebruik het in je eigen arrangementen:</strong> Houd één stem rustig wanneer de hoofdmelodie druk is — en laat de tegenmelodie antwoorden in de adempauzes."],"sec6JumpMelody":"Naar Melodie & songvorm →","sec6JumpIntervals":"Naar Intervallen →","sec6JumpChords":"Naar Akkoorden →","sec6JumpArranging":"Naar Arrangeren →"};
const INTONATION_REFERENCE_COPY_NL = {"sec1Tag":"1. Wat is intonatie?","sec1Chip":"Cent & fijnafstemming","sec1Title":"Meer dan “goed of fout” – de kunst van het zuiver raken","sec1Lead":"<strong>Intonatie</strong> betekent dat je een toon in zijn muzikale context precies zuiver raakt – ten opzichte van een grondtoon, een akkoord of het ensemble, en niet alleen op zichzelf. Fijne toonhoogteverschillen meten muzikanten in <strong>cent</strong>: 100 cent is precies één halve toon en 1.200 cent is één octaaf.","sec1LeftTitle":"Te laag (flat, − cent)","sec1LeftText":"Klinkt dof, zwaar of “inzakkend”. Bij koren, strijkers en blazers gebeurt dit meestal wanneer de ademsteun afneemt of tijdens dalende lijnen.","sec1RightTitle":"Te hoog (sharp, + cent)","sec1RightText":"Klinkt geknepen, gespannen of scherp. Vaak veroorzaakt door te veel spanning, luchtdruk of knijpkracht – vooral in hoge registers en luide passages.","sec1BtnFlat":"▶ Te laag (−25 ct)","sec1BtnClean":"▶ Zuiver (0 ct)","sec1BtnSharp":"▶ Te hoog (+25 ct)","sec2Tag":"2. Zwevingen horen","sec2Chip":"Ingebouwd kompas","sec2Title":"Waarom je oor onzuivere tonen als een “golven” ervaart","sec2Lead":"Wanneer twee tonen heel licht ten opzichte van elkaar ontstemd zijn, versterken en verzwakken hun geluidsgolven elkaar om de beurt – zo ontstaat een ritmisch pulseren dat we <strong>zweving</strong> noemen. Hoe groter het verschil, hoe sneller het trillen. Schuift de toon naar de zuivere plek, dan wordt het golven langzamer en verdwijnt het uiteindelijk helemaal. Hoe snel hangt ook af van de toonhoogte: bij A4 (440 Hz) geven 30 cent ongeveer 8 zwevingen per seconde en 10 cent ongeveer 2,5 – een octaaf lager slechts half zoveel.","sec2Facts":[{"name":"±30–35 ct (duidelijk)","desc":"Snelle, onrustige trilling – makkelijk te herkennen en ideaal om mee te beginnen."},{"name":"±15–20 ct (gemiddeld)","desc":"Duidelijk hoorbaar pulseren, als een zachte tremolo over de klank."},{"name":"±5–10 ct (fijn)","desc":"Langzaam, traag golven – het precisiegebied voor koor, orkest en studio."},{"name":"0 ct (op zijn plek)","desc":"Rustige glans en open resonantie – de toon “klikt op zijn plek”."}],"sec2BtnFast":"▶ Snelle trilling (+30 ct)","sec2BtnSlow":"▶ Langzaam golven (+10 ct)","sec2BtnLocked":"▶ Op zijn plek (0 ct)","sec3Tag":"3. Reine vs. gelijkzwevende stemming","sec3Chip":"Waarom 5 : 4 op zijn plek klikt","sec3Title":"In een akkoord klinkt “zuiver” anders dan op een piano","sec3Lead":"Een piano gebruikt de <strong>gelijkzwevende stemming</strong> (elke halve toon is precies 100 cent), zodat alle 24 toonsoorten even goed werken. Stemmen, strijkers en blazers kunnen elke noot flexibel bijsturen en stemmen akkoorden in <strong>reine stemming</strong>, zodat de boventonen zonder zweving samenvallen:","sec3Ratios":[{"name":"Octaaf (2 : 1)","offset":"0 ct","desc":"In beide stemmingen identiek – volkomen rustig, open en zonder wrijving."},{"name":"Reine kwint (3 : 2)","offset":"+2 ct","desc":"Slechts een piepkleine 2 cent wijder dan op een piano – de stabiele ruggengraat van elk ensemble."},{"name":"Grote terts (5 : 4)","offset":"−14 ct","desc":"Merkbaar lager dan op een piano! In een majeurakkoord zorgt juist die lichte ontspanning voor het warme, stralende “op-zijn-plek-klikken”."},{"name":"Kleine terts (6 : 5)","offset":"+16 ct","desc":"Merkbaar hoger dan op een piano – geeft mineurakkoorden heldere rust in plaats van doffe spanning."}],"sec3Note":"<strong>Goed om te weten voor het oefenen:</strong> In de Intonatietrainer geldt daarom <em>rein gestemd</em> ten opzichte van de bourdon of het akkoord als “zuiver” – precies zoals koren, strijkkwartetten en blazerssecties in de praktijk intoneren.","sec3BtnThirdEt":"▶ Grote terts gelijkzwevend (+14 ct)","sec3BtnThirdJust":"▶ Grote terts rein (5 : 4)","sec3BtnChordCompare":"▶ Majeurakkoord: gelijkzwevend → rein","sec4Tag":"4. Intonatie in de samenklank","sec4Chip":"Harmonie & melodie","sec4Title":"Dezelfde noot heeft afhankelijk van zijn rol een andere fijnafstemming nodig","sec4Lead":"Goede intonatie is nooit star – muzikanten balanceren voortdurend tussen <strong>verticaal</strong> (akkoord-) en <strong>horizontaal</strong> (melodisch) luisteren:","sec4Items":["<strong>Akkoordtertsen (verticaal):</strong> Ontspan in aangehouden majeurakkoorden de grote terts iets (−14 ct) en til in mineurakkoorden de kleine terts licht op (+16 ct), totdat de trilling verdwijnt.","<strong>Leidtonen (horizontaal):</strong> In een melodie neigt de leidtoon (bijv. B naar C) vaak iets omhoog naar zijn doeltoon voor extra melodische spanning.","<strong>Grondtoon &amp; kwint als anker:</strong> Bas en kwint vormen het harmonische fundament. Staan die rotsvast, dan vallen tertsen en sexten bijna vanzelf op hun plek.","<strong>Volume &amp; register:</strong> Bij crescendo's en in hoge registers gaan stemmen en instrumenten al snel te hoog klinken — blijf ontspannen en luister omlaag naar de bas."],"sec4BtnChordSharp":"▶ Majeurakkoord: terts te hoog (+18 ct boven rein)","sec4BtnChordJust":"▶ Majeurakkoord: rein gestemd","sec4BtnMinorJust":"▶ Mineurakkoord: rein gestemd","sec5Tag":"5. Veelvoorkomende valkuilen in de praktijk","sec5Chip":"Stem, strijkers, blazers","sec5Title":"Waar verschillende instrumenten op letten","sec5Lead":"Elk instrument heeft zijn eigen intonatievalkuilen — als je ze kent, corrigeer je razendsnel op gehoor:","sec5Tips":[{"name":"Zang &amp; koor","desc":"Dalende lijnen en lang aangehouden tonen zakken vaak wat te laag; houd grote tertsen in het slotakkoord daarentegen ontspannen en duw ze niet omhoog."},{"name":"Strijkers (viool, cello …)","desc":"Gebruik losse snaren als referentie voor reine kwinten en hoor de doeltoon eerst innerlijk voordat je van positie wisselt."},{"name":"Blazers (hout &amp; koper)","desc":"Embouchure, ademstroom en kamertemperatuur verschuiven bepaalde tonen — toonladders oefenen boven een bourdon traint automatische correctie."},{"name":"Gitaar &amp; frets","desc":"Te hard drukken of snaren zijwaarts trekken maakt tonen te hoog; druk de snaar vlak achter de fret met zo min mogelijk vingerdruk in."}],"sec6Tag":"6. Oefenkompas voor fijne oren","sec6Chip":"Oefenstrategie","sec6Title":"In 4 stappen naar een zekere intonatie","sec6Lead":"Zuiver intoneren is geen aangeboren talent, maar gerichte gewenning — al een paar minuten per dag boven een rustige referentietoon scherpt je gehoor merkbaar aan:","sec6Steps":["<strong>1. Laat eerst het fundament bezinken:</strong> Luister even bewust naar de bourdon of het akkoord voordat je oordeelt — zoek naar het rustige ‘vastklikken’, niet naar een losse toonhoogte.","<strong>2. Neurie zachtjes mee:</strong> Neurie bij twijfel eerst de referentietoon en daarna de doeltoon — je stem voelt vaak meteen of de toon omhoog of omlaag wil.","<strong>3. Gebruik een koptelefoon op gemiddeld volume:</strong> Juist bij ±5–15 cent zijn subtiele zwevingen via een koptelefoon veel duidelijker hoorbaar dan door kleine telefoonspeakers.","<strong>4. Combineer bourdon en trainer:</strong> Speel of zing langzame toonladders bij de tool <em>Bourdon &amp; stemtoon</em> en verfijn daarna je gehoor van niveau 1 tot 5 in de <em>Intonatietrainer</em>."],"sec6JumpIntervals":"Naar Intervallen →","sec6JumpVocals":"Naar Stem &amp; zang →","sec6JumpPhysics":"Naar Fysica &amp; klank →","sec6JumpTemperament":"Artikel: Stemming &amp; komma →"};
const TABLATURE_REFERENCE_COPY_NL = {"sec1Tag":"1. Zes lijnen, zes snaren","sec1Chip":"Hoge snaar bovenaan","sec1Title":"Een beeld van de toets","sec1Lead":"Een <strong>tabulatuur</strong>, kortweg <strong>tab</strong>, laat zien waar je op de gitaar je vingers moet zetten. Elke lijn staat voor één snaar: helemaal bovenaan de dunne, hoge <strong>e-snaar</strong>, en helemaal onderaan de dikke, lage <strong>E-snaar</strong>.","sec1Memory":"<strong>Ezelsbruggetje:</strong> Leg de gitaar plat op je schoot met de snaren richting het plafond. Vanuit jou gezien ligt de hoge e-snaar nu het verst weg, dus bovenaan — precies zoals in de tab.","sec1FigTitle":"C-majeurakkoord: eerst noot voor noot, dan samen","sec1FigText":"Van links naar rechts: A-snaar op fret 3, D-snaar op fret 2, losse G-snaar, {h}-snaar op fret 1, losse hoge e-snaar. Helemaal rechts klinken alle vijf tegelijk.","sec1BtnSeq":"Een voor een","sec1BtnAll":"Samen","sec1Points":["De letters links zijn de namen van de snaren. Veel tabs laten ze weg.","“TAB” aan het begin geeft alleen aan dat dit een tabulatuur is, en geen notenbalk met noten."],"sec2Tag":"2. Getallen lezen","sec2Chip":"Frets, geen vingers","sec2Title":"Elk getal is een fret","sec2Lead":"Het getal geeft aan bij welke <strong>fret</strong> je de snaar indrukt. Frets zijn de vakjes tussen de metalen staafjes op de hals. Je telt ze vanaf de kop van de gitaar.","sec2Points":["<strong>3</strong> betekent: indrukken bij fret 3. Welke vinger je gebruikt, staat er niet bij.","<strong>0</strong> betekent open snaar: aanslaan zonder in te drukken.","<strong>x</strong> betekent gedempt: je raakt de snaar alleen maar aan en hij klikt.","<strong>Naast elkaar</strong> betekent na elkaar, van links naar rechts. <strong>Boven elkaar</strong> betekent tegelijk.","Staat er geen cijfer op een lijn, dan speel je die snaar niet."],"sec2FigTitle":"Korte riff om mee te lezen","sec2FigText":"Het begint zo: twee keer de open A-snaar, de A-snaar op de 3e fret, de open D-snaar. Aan het eind klinken er twee snaren tegelijk. De markering laat zien waar je bent.","sec2Btn":"Riff beluisteren","sec3Tag":"3. Tab, akkoorddiagram of noten?","sec3Chip":"Drie schrijfwijzen","sec3Title":"Drie keer hetzelfde a-mineurakkoord","sec3Lead":"Tab en noten tonen het akkoord hier noot voor noot; het akkoorddiagram toont het in één keer.","sec3Btn":"Beluisteren","sec3TabTitle":"Tab","sec3TabText":"<strong>Toont</strong> snaar, fret en volgorde. <strong>Ontbrekend:</strong> de nootnamen en vaak het ritme.","sec3GripTitle":"Akkoorddiagram","sec3GripLabel":"Akkoorddiagram a-mineur, vanaf de lage E-snaar: niet spelen, open, 2e fret, 2e fret, 1e fret, open","sec3GripText":"<strong>Toont</strong> de hele greep. De snaren lopen verticaal met de lage E-snaar links, en x betekent niet spelen. <strong>Ontbrekend:</strong> volgorde en ritme.","sec3NotesTitle":"Noten","sec3NotesText":"<strong>Tonen</strong> toonhoogte en duur, voor elk instrument. <strong>Ontbrekend:</strong> op welke snaar je de noot speelt.","sec3Tool":"Op de toets zie je elke greep ook als tab. Tik daar op “Als tab”.","sec4Tag":"4. Ritme in tab","sec4Chip":"Soms wel, soms niet","sec4Title":"Dezelfde cijfers, ander ritme","sec4Lead":"De cijfers vertellen je wat je moet indrukken, maar niet hoe lang het klinkt. Daarvoor kom je drie oplossingen tegen:","sec4Points":["<strong>Geen ritme:</strong> Zo zien veel tabs op internet eruit. De afstand tussen de cijfers is hooguit een aanwijzing.","<strong>Stokken bij de tab:</strong> Streepjes en balken staan direct bij de cijfers of onder de lijnen.","<strong>Noten erboven:</strong> De notenbalk toont het ritme, de tab de greep."],"sec4LegendTitle":"Zo schrijft Lauscher het","sec4LegendText":"Van links naar rechts: <strong>kwartnoot</strong> met stok, twee <strong>achtste noten</strong> met een balk, <strong>halve noot</strong> met een cirkel en stok, <strong>hele noot</strong> met een cirkel zonder stok. Een vaste regel is er niet; andere boeken schrijven het anders.","sec4ATitle":"Ritme A","sec4AText":"Twee kwartnoten, twee achtste noten, één kwartnoot.","sec4ABtn":"Ritme A beluisteren","sec4BTitle":"Ritme B","sec4BText":"Vier achtste noten, daarna een halve noot.","sec4BBtn":"Ritme B beluisteren","sec4Tip":"<strong>Tip:</strong> Eerst luisteren, dan spelen. Zit de klank eenmaal in je oor, dan hoef je alleen nog maar de grepen uit de tab te halen.","sec4Article":"Artikel: Klopt deze tab? →","sec5Tag":"5. Speeltekens","sec5Chip":"Gedrukt en online","sec5Title":"Hoe een noot wordt gespeeld","sec5Lead":"Tekens bij de cijfers geven de speeltechniek aan. Bovenaan zie je telkens het gedrukte teken en naast de naam de schrijfwijze in internettabs.","sec5Hammer":"Sla alleen de eerste noot aan. Voor de tweede tik je met een vinger op de snaar.","sec5Pull":"Sla alleen de eerste noot aan. Daarna trek je je vinger weg, zodat de lagere noot klinkt.","sec5Slide":"De vinger glijdt over de snaar naar het volgende cijfer, omhoog of omlaag.","sec5Bend":"Duw of trek de snaar opzij tot de toon hoger klinkt. ½ betekent een halve toon hoger.","sec5Vibrato":"De vinger op de fret beweegt de snaar lichtjes, waardoor de toon trilt.","sec5Palm":"De zijkant van je aanslaghand rust lichtjes op de snaren bij de brug. Het klinkt kort en gedempt.","sec5MuteName":"Gedempte noot","sec5Mute":"De hand op de hals raakt de snaar alleen maar aan. Je hoort een klik, zonder duidelijke toon.","sec5Note":"Internettabs zijn niet uniform. Vaak staat er aan het begin of einde een legenda voor de tekens.","sec6Tag":"6. Stemming en capo","sec6Chip":"Meestal bovenaan","sec6Title":"Eerst stemmen, dan spelen","sec6Lead":"Als er niets bij staat, gebruikt de tab de <strong>standaardstemming</strong>, van laag naar hoog: E A D G {h} e. Een andere stemming of een capo staat meestal aan het begin van de tab.","sec6FigTitle":"Drop D","sec6FigText":"De lage E-snaar wordt een hele toon lager naar D gestemd. Daardoor kun je krachtige akkoorden op de drie laagste snaren met slechts één vinger spelen.","sec6Points":["<strong>Met een capo</strong> tellen de cijfers vanaf de capo: 0 is de snaar die bij de capo begint, 2 is de tweede fret daarna.","Staat de capo op de 2e fret, dan klinkt alles twee halve tonen hoger. De cijfers blijven gelijk."],"sec7Tag":"7. Bas en andere instrumenten","sec7Chip":"Lijnen = snaren","sec7Title":"Vier snaren, vier lijnen","sec7Lead":"Veel tokkelinstrumenten gebruiken tabs, meestal met één lijn per snaar. Een <strong>bas</strong>-tab heeft er vier: bovenaan de hoge G-snaar, onderaan de lage E-snaar.","sec7FigTitle":"Baslijn in C-majeur","sec7FigText":"Op een telefoon hoor je de lage noten beter met een koptelefoon.","sec7Btn":"Baslijn afspelen","sec7Points":["<strong>Ukelele:</strong> ook vier lijnen, van onderaf G C E A. De G wordt meestal hoog gestemd, waardoor de onderste lijn niet de laagste snaar is.","<strong>Een octaaf lager:</strong> Gitaar en bas klinken een octaaf lager dan hun noten geschreven staan. Voor tabs maakt dat niet uit, want die laten zien waar je moet spelen."],"linkTitle":"Tabs voor gitaar en bas","linkText":"Naast noten bestaat er tabulatuur: lijnen staan voor snaren, cijfers voor frets.","linkBtn":"Theorie: Tabulatuur →"};
const SOLFEGE_STEPS_NL = [{"syllable":"Do","degree":"1e trap (grondtoon)","semitones":0,"resolvePath":[0],"resolveDesc":"Rust al in de tonica (Do wordt ter bevestiging nogmaals aangeslagen)","color":"sage","character":"Rotsvast, rustpunt, thuiskomen","desc":"Alle andere tonen ontlenen hun spanning alleen aan hun verhouding tot Do. Wanneer een melodie op Do eindigt, ademt je oor uit."},{"syllable":"Re","degree":"2e trap (supertonica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Oplossing omlaag naar de tonica: Re → Do","color":"peach","character":"Zwevend, vragend, onderweg","desc":"Re staat tussen Do en Mi. Blijft een melodie op Re hangen, dan klinkt ze open en vragend – ze trekt zachtjes één stap omlaag terug naar de tonica (Re → Do)."},{"syllable":"Mi","degree":"3e trap (grote terts)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Daalt zachtjes langs de toonladder: Mi → Re → Do","color":"sage","character":"Warm, stralend, troostend, stabiel","desc":"Mi bepaalt het majeurkarakter van de toonsoort. Op weg naar huis glijdt hij via Re zachtjes omlaag naar de grondtoon Do."},{"syllable":"Fa","degree":"4e trap (subdominant)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Oplossing omlaag naar de tonica: Fa → Mi → Re → Do","color":"peach","character":"Gewichtig, serieus, met trekkracht omlaag","desc":"Fa ligt slechts een halve toon boven Mi! Daardoor werkt er een duidelijke zwaartekracht omlaag op Fa: hij valt eerst naar Mi en wandelt daarna via Re door naar Do."},{"syllable":"Sol","degree":"5e trap (dominant)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Klimt omhoog naar de bovenste tonica: Sol → La → Ti → Do","color":"sage","character":"Stralend, open, krachtig, tweede anker","desc":"Vanaf Sol klimt de bovenste helft van het octaaf omhoog naar de hoge Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6e trap (sext / mineurparallel)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Klimt omhoog naar de bovenste tonica: La → Ti → Do","color":"lilac","character":"Lyrisch, teder, met een vleugje melancholie","desc":"La is tegelijk de grondtoon van de parallelle mineurtoonsoort. Bij functioneel luisteren stijgt La via de leidtoon Ti omhoog naar de heldere hoge Do."},{"syllable":"Ti","degree":"7e trap (leidtoon)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Directe leidtoonoplossing omhoog: Ti → Do","color":"peach","character":"Magnetisch, scherp, dringend omhoog","desc":"Ti ligt slechts één halve toon onder de bovenste Do. Geen enkele andere noot in de toonladder verlangt zo sterk naar oplossing als Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_NL = [{"syllable":"Do","degree":"1e trap (grondtoon)","semitones":0,"resolvePath":[0],"resolveDesc":"Rust al op de mineurtonica (Do wordt herhaald om de stabiliteit te bevestigen)","color":"sage","character":"Serieus thuis, donker rustpunt","desc":"Ook in mineur blijft Do de grondtoon waar alles naar terugkeert. De kleine drieklank Do – Me – Sol kleurt dit thuis donkerder en serieuzer dan in majeur."},{"syllable":"Re","degree":"2e trap (supertonica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Lost neerwaarts op naar de tonica: Re → Do","color":"peach","character":"Onrustig, zoekend, als een zucht","desc":"Re ligt een hele toon boven Do. Doordat direct erboven de verlaagde Me volgt, voelt Re in mineur krapper en onrustiger – hij zakt terug naar Do."},{"syllable":"Me","degree":"♭3e trap (kleine terts)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Daalt stapsgewijs langs de toonladder: Me → Re → Do","color":"lilac","character":"Melancholisch, donker en warm, peinzend","desc":"Me is de kleine terts die de toonsoort mineur maakt – precies een halve toon lager dan Mi in majeur. Deze ene noot kleurt de hele klank droevig of beschouwend."},{"syllable":"Fa","degree":"4e trap (subdominant)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Lost neerwaarts op naar de tonica: Fa → Me → Re → Do","color":"peach","character":"Zwaar, klagend, met drang naar beneden","desc":"In mineur ligt Fa een hele toon boven Me. Hij draagt de mineur-subdominant (iv) en zakt via Me en Re terug naar Do."},{"syllable":"Sol","degree":"5e trap (dominant)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Stijgt opwaarts naar de bovenste tonica: Sol → Le → Te → Do","color":"sage","character":"Stabiel, open, tweede anker","desc":"De kwint is in majeur en mineur gelijk. Vanaf Sol stijgt de lijn door de bovenste helft van de mineurtoonladder omhoog naar de hoge Do."},{"syllable":"Le","degree":"♭6e trap (kleine sext)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Stijgt opwaarts naar de bovenste tonica: Le → Te → Do","color":"lilac","character":"Verlangend, weemoedig, dramatisch","desc":"Le ligt slechts een halve toon boven Sol en trekt daarom sterk omlaag terug (Le → Sol) – typerend voor klagende mineurmelodieën. Hier hoor je de weg omhoog via Te naar de hoge Do."},{"syllable":"Te","degree":"♭7e trap (kleine septiem)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Oplossing omhoog naar de bovenste tonica: Te → Do","color":"peach","character":"Zacht, modaal, zonder leidtoondruk","desc":"Te ligt een hele toon onder de bovenste Do en dringt daarom veel minder dan Ti in majeur. Voor een krachtig slot verhoogt harmonisch mineur deze trap weer naar Ti – die hoor je in het majeurakkoord V van de cadens."}];
const KNOWLEDGE_ARTICLES_NL = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Waarom je gehoor trainen?","subtitle":"Wat getrainde oren je opleveren, voor wie het bedoeld is en hoe je begint","tag":"Basis & motivatie","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Waarom gehoortraining?</span>
        <h2>De brug tussen je verbeelding en je muziek</h2>
        <p class="article-lead">
          Je herkent het vast wel: je hebt een aanstekelijke melodie in je hoofd of luistert naar een favoriet nummer, maar op je instrument blijf je zoeken naar de juiste noten. <strong>Gehoortraining</strong> verbindt die twee werelden met elkaar, zodat patronen, harmonische spanning en groove op het gehoor meteen logisch voelen.
        </p>

        <h3>Wat levert gehoortraining je concreet op?</h3>
        <ul class="article-steps-list">
          <li><strong>Melodieën &amp; nummers sneller op het gehoor uitzoeken:</strong> In plaats van elke noot afzonderlijk te gokken, herken je meteen sprongen (<em>“Dat is een reine kwint omhoog!”</em>) en bekende akkoordenschema’s (<em>“Dat is I–V–vi–IV!”</em>).</li>
          <li><strong>Vrijer spelen, improviseren &amp; nummers schrijven:</strong> Zodra je herkent hoe een subdominant, leidtoon of syncope aanvoelt, vloeien jammen, songwriting en arrangeren in je DAW rechtstreeks voort uit je eigen ideeën.</li>
          <li><strong>Zuiverder zingen &amp; strakker samenspelen:</strong> Je hoort eerder of je echt zuiver zit, hoe twee stemmen samensmelten en waar de groove binnen een band precies ligt.</li>
          <li><strong>Bladmuziek &amp; akkoordenschema’s in gedachten horen:</strong> Een leadsheet is niet langer slechts inkt op papier — je hoort al wat er komt voordat je ook maar één toets aanslaat.</li>
        </ul>

        <h3>Voor wie is deze training geschikt?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Beginners &amp; nieuwsgierige luisteraars (vanaf ca. 8 jaar)</h5>
            <p>Je hebt geen jarenlange muziekles of vlotte notenkennis nodig. Je leert spelenderwijs door nieuwsgierig te luisteren en direct te vergelijken, en bouwt vanaf dag één echte muzikale intuïtie op.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalisten &amp; zangers</h5>
            <p>Ideaal als je gitaar, piano of een blaasinstrument speelt of zingt, minder afhankelijk wilt zijn van bladmuziek en dieper wilt aanvoelen hoe harmonie in een band of koor werkt.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriters, beatmakers &amp; producers</h5>
            <p>Verscherpt je workflow in de DAW voor het herkennen van akkoordloops, baslijnen, drumgrooves en de frequentiebalans tussen kick, snare en percussie.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Gevorderden &amp; examenvoorbereiding</h5>
            <p>Werk toe naar tritonussubstituties, alle chromatische intervallen, onregelmatige maatsoorten, nauwkeurige EQ-banden met roze ruis en toonsoortwisselingen in solfège.</p>
          </div>
        </div>

        <h3>De grootste mythe: heb je een “absoluut gehoor” nodig?</h3>
        <p>
          <strong>Zeker niet!</strong> Een absoluut gehoor (een losse noot zonder enige context kunnen benoemen) is zeldzaam — en in de dagelijkse muziekpraktijk nauwelijks nodig. Vrijwel alle muziek draait om <strong>relatief (functioneel) gehoor</strong>: hoe tonen en akkoorden zich <em>ten opzichte van elkaar</em> gedragen.
        </p>

        <div class="article-highlight-box">
          <h4>Direct bewijs: je oor hoort vanzelf samenhang</h4>
          <p>Of het nu in C-majeur of F-majeur is: zodra een toonsoort vaststaat, voelt je oor vanzelf de spanning van de dominant (<strong>V</strong>) en de ontspanning van het thuiskomen op de tonica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Beluister authentieke cadens (I – IV – V7 – I)</button>
        </div>

        <h3>Zo word je merkbaar beter (de 10-minutenregel)</h3>
        <ul class="article-steps-list">
          <li><strong>Kort en vaak werkt het best:</strong> 5 tot 10 geconcentreerde minuten vier keer per week wint het altijd van een zondagsmarathon van twee uur.</li>
          <li><strong>Doe actief mee:</strong> Neurie de gezochte toon zachtjes mee, tik de puls mee met je voet en vergelijk na een misser <strong>Jouw keuze</strong> met <strong>Gezocht</strong>.</li>
          <li><strong>Nieuwsgierigheid boven druk:</strong> Elke fout leert je net zoveel als een voltreffer — juist door direct te vergelijken traint je oor zich opnieuw.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Hoe praat je over muziek?","subtitle":"Gevoelens, beelden & indrukken eenvoudig delen — helemaal zonder muziektheorie","tag":"Luisteren & dialoog","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Waarneming &amp; expressie</span>
        <h2>Over muziek praten zonder noten, akkoorden of vaktaal</h2>
        <p class="article-lead">
          Een muziekstuk raakt je, maakt je onrustig of roept een levendig beeld bij je op — maar zodra iemand vraagt: <em>“En, wat vond je ervan?”</em>, komt er vaak niet meer uit dan een ongemakkelijk <em>“Best mooi”</em> of <em>“Niet echt mijn ding.”</em> Waarom is het zo lastig om onder woorden te brengen wat je hoort — en hoe maak je dat heel makkelijk?
        </p>

        <p>
          Veel mensen houden zich stil omdat ze denken dat je eerst notennamen, theoretische termen of instrumenten moet kennen om mee te kunnen praten. Dat klopt niet. Of je nu met vrienden praat, op les zit of meezingt in een repetitie: een goed gesprek gaat zelden om het technische <strong>waarom</strong>. Waar het om draait, is het <strong>wat</strong>: wat komt er bij je binnen? Wat verandert er in je gevoel of lijf? Hoe ontwikkelt de klank zich van begin tot eind?
        </p>

        <div class="k-song-ref">
          <strong>Goed om te onthouden:</strong> Zelfs ervaren dirigenten, filmcomponisten, studiotechnici en koorleiders gebruiken in hun dagelijks werk vooral <em>zintuiglijke beelden en lichamelijke vergelijkingen</em>. Een zin als <em>“Het begin voelt als dichte mist, en halverwege gaat er ineens een raam open”</em> zegt muzikaal vaak veel meer dan droge vaktermen.
        </div>

        <h3>1. De gouden verschuiving: van oordeel naar waarneming</h3>
        <p>
          Algemene oordelen als <em>“saai”</em>, <em>“raar”</em> of <em>“geweldig”</em> sluiten een gesprek af, omdat de ander niet weet wat er precies bij jou binnenkwam. Een <strong>waarneming</strong> delen zet de deur juist open. Dit eenvoudige bruggetje in 3 stappen werkt altijd:
        </p>
        <ul class="article-steps-list">
          <li><strong>Waar in het stuk?</strong> Zet het moment kort vast in de tijd: <em>“Helemaal aan het begin”</em>, <em>“Als het in het midden aanzwelt”</em>, <em>“Vlak voor het einde”</em> of <em>“Bij die plotselinge omslag.”</em></li>
          <li><strong>Wat doet het daar met mij?</strong> Blijf rustig bij je eigen ervaring: <em>“Op mij komt het over als…”</em>, <em>“Mijn oren horen daar…”</em>, <em>“Op dat punt voel ik dat het trekt…”</em></li>
          <li><strong>Welk alledaags beeld past daarbij?</strong> Gebruik gewone woorden voor ruimte, licht, textuur of beweging: <em>“benauwd”</em>, <em>“warm”</em>, <em>“gejaagd”</em>, <em>“alsof je eindelijk uitademt.”</em></li>
        </ul>

        <h3>2. Zes alledaagse manieren om te luisteren</h3>
        <p>
          Je hebt geen dik woordenboek nodig. Bijna alles wat je tijdens het luisteren ervaart, past heel natuurlijk in zes zintuiglijke gebieden die iedereen meteen begrijpt:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Stemming &amp; gevoelskleur</h5>
            <p>Kijk net iets verder dan alleen “blij of verdrietig”: voelt het <em>troostend, weemoedig, verlangend, trots, speels, rusteloos, breekbaar, plechtig, ironisch, geaard, verzoenend</em> of <em>bitterzoet</em>? Juist gemengde gevoelens benoemen werkt geweldig: <em>“Luchtig aan de oppervlakte, maar moe van binnen.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Ruimte, nabijheid &amp; dichtheid</h5>
            <p>Hoe vol of intiem voelt het moment? Handige tegenstellingen: <em>nauw, opeengepakt, zwaar, vol, dicht</em> tegenover <em>wijds, luchtig, doorzichtig, schaars, fijngevoelig</em> — of <em>zo dichtbij alsof iemand in je oor fluistert</em> tegenover <em>ver weg, galmend door een grote hal</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Kleur, temperatuur &amp; textuur</h5>
            <p>Stel je voor dat je de klank kunt aanraken of zien: is die <em>warm, goudkleurig, fluweelachtig, mat, aards, rokerig, zacht</em> — of juist <em>koel, glazig, zilverachtig, helder, fel, scherp, korrelig, broos, metaalachtig</em>? Gewicht helpt ook: <em>zwaar als steen</em> tegenover <em>vederlicht</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Beweging, energie &amp; aantrekkingskracht</h5>
            <p>Let op hoe je lichaam wil reageren: <em>vooruitsturend, verend, slepend, struikelend, wiegend, cirkelend, ademloos, ontspannen, aarzelend</em>. Vraag jezelf af: <em>duwt het me vooruit, wiegt het me zachtjes of zet het de tijd helemaal stil?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Spanningsboog, spanning &amp; adem</h5>
            <p>Muziek vertelt een klein verhaal dat zich ontvouwt: <em>vaart maken, afwachten, kantelpunt, plotselinge ontlading, terugtrekken, nagalm, een onbeantwoorde vraag, thuiskomen</em>. Zinnen als <em>“Daar houd ik even mijn adem in”</em> of <em>“daar valt de druk weg”</em> komen altijd helder over.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Hoe stemmen samenspelen</h5>
            <p>Zelfs zonder instrumenten bij naam te noemen kun je de rollen beschrijven: <em>“Eén lijn stapt naar voren om te spreken terwijl de rest een zacht kussen vormt”</em>, <em>“alsof ze een bal overgooien”</em>, <em>“als één stevig blok samen optrekken”</em> of <em>“langs elkaar heen praten.”</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Luistercheck: hoor de tegenstellingen meteen</h4>
          <p>Vergeet de theorie even tien seconden — let bij elk paar alleen op welk <strong>alledaags gevoel</strong> meteen bij je opkomt:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Nauw &amp; vol</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Wijds &amp; luchtig</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Warm &amp; zacht</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Helder &amp; spits</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Vooruitsturend</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Zwevend &amp; stil</button>
          </div>
        </div>

        <h3>3. Wat helpt een gesprek vooruit — en wat blokkeert het</h3>
        <p>
          Sommige gewoontes leggen een gesprek over muziek ongemerkt stil of zorgen voor misverstanden — vooral tussen luisteraars met verschillende achtergronden.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Onbehulpzaam &amp; blokkerend</h5>
            <p><strong>Lege keurmerken:</strong> “Goed / slecht / goedkoop / professioneel / onmuzikaal.” Ze vellen een oordeel, maar laten de ander in het duister tasten over wat je echt hoorde.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Helder &amp; uitnodigend</h5>
            <p><strong>Beschrijf de verandering:</strong> “Het rustige begin trok me meteen mee, maar halverwege begon het voor mij wat gejaagd en schel te voelen.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Gegokte vaktermen</h5>
            <p>Woorden gebruiken als “vals”, “atonaal”, “overstuurd” of “te dynamisch” terwijl je eigenlijk “het schuurt”, “het klinkt te hard” of “ik mis warmte” bedoelt — professionals koppelen daar vaak heel precieze technische betekenissen aan.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Eerlijke alledaagse beelden</h5>
            <p>Blijf gewoon jezelf: “Ik ken het chique woord niet, maar op dat punt voelt het alsof twee randen even langs elkaar schuren voordat het weer zachter wordt.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Persoonlijke oordelen &amp; hokjes</h5>
            <p>“Totaal geen gevoel” of “Klinkt als liftmuziek / pure commercie.” Mensen of genres in een hokje duwen slaat alle nieuwsgierigheid meteen dood.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Benoem de textuur &amp; het contrast</h5>
            <p>“Voor mij vloeit die passage zo glad en gelijkmatig door dat ik verlang naar één kleine verrassing of een ruw randje om aan vast te grijpen.”</p>
          </div>
        </div>

        <h3>4. Zinnenvertaler: van “een beetje…” naar heldere taal</h3>
        <p>
          Vaak ben je maar één concreet beeld verwijderd van het omzetten van een vaag onderbuikgevoel in iets wat iedereen meteen snapt:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>In plaats van: “Klinkt een beetje raar / scheef.”</strong>
              <span>Probeer: “Er schuurt daar voor mij iets ongemakkelijk — onrustig, bijna alsof je heel even je evenwicht verliest.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>In plaats van: “Supersaai.”</strong>
              <span>Probeer: “Het blijft heel lang in precies dezelfde stemming hangen; ik blijf wachten op een vonkje of omslag.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>In plaats van: “Gewoon geweldig!”</strong>
              <span>Probeer: “Die overgang gaat zo wijd open dat het voelt alsof je eindelijk de frisse lucht in stapt.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>In plaats van: “Het gaat op een of andere manier te snel.”</strong>
              <span>Probeer: “Voor mijn gevoel buitelen de gebeurtenissen daar over elkaar heen — het voelt gehaast, ook al blijft de puls gelijk.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>In plaats van: “Te hard / irritant!”</strong>
              <span>Probeer: “In het luidere deel kruipt alles dicht op elkaar en klinkt het fel en snijdend aan mijn oren.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>In plaats van: “Gewoon verdrietige muziek.”</strong>
              <span>Probeer: “Niet tragisch — eerder stil, beschouwend en zacht troostend, zoals de schemering die invalt.”</span>
            </div>
          </div>
        </div>

        <h3>5. Praktische tips per situatie</h3>
        <ul class="article-steps-list">
          <li><strong>Na een concert of tijdens het luisteren met vrienden:</strong> Vervang <em>“Vond je het mooi?”</em> door vragen die meer losmaken, zoals <em>“Welk moment is je bijgebleven?”</em>, <em>“Welk weertype of welke filmscène past bij dat stuk?”</em> of <em>“Waar greep het je — en waar dwaalde je af?”</em></li>
          <li><strong>In een koor, band of op les:</strong> Benoem eerst wat er al werkt voordat je om verandering vraagt (<em>“Het begin klinkt heerlijk ingetogen en intiem — bij de terugkeer zou ik nog wat meer gloed en veerkracht willen”</em>). En als leerling: aarzel nooit om te zeggen <em>“Het voelt daar voor mij nauw / zwaar / gejaagd”</em> — goede docenten vertalen zo’n zintuiglijk signaal meteen naar een concrete oplossing.</li>
          <li><strong>Als twee luisteraars totaal iets anders horen:</strong> Waar jij <em>rust</em> voelt, hoort iemand anders misschien <em>eenzaamheid</em>. Persoonlijke herinneringen, stemming en achtergrond luisteren altijd mee met onze oren — juist het vergelijken van die eerlijke indrukken maakt praten over muziek zo rijk.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Spiekbriefje voor onderweg (4 simpele vragen voor elk moment)</h4>
          <p>Als je even geen woorden hebt, kies dan gewoon <strong>één</strong> van deze vier invalshoeken:</p>
          <ul class="article-steps-list">
            <li><strong>Kleur &amp; stemming:</strong> Warm, zacht en donker — of helder, koel en scherp?</li>
            <li><strong>Ruimte:</strong> Nauw en heel dichtbij — of wijds, open en luchtig?</li>
            <li><strong>Beweging:</strong> Vooruitduwend, wiegend, struikelend — of stil zwevend?</li>
            <li><strong>Keerpunt:</strong> Welk ene moment doet het gevoel in het stuk kantelen?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Vormleer","subtitle":"Liedvormen, rondo en variaties horen, en de sonatevorm begrijpen","tag":"Muzikale vorm","extraCopy":{"sentence":["De zin neemt een aanloop","Met dezelfde drie tonen kan ook een zin beginnen. In de muziek is dit een manier om een melodie op te bouwen. Het idee klinkt meteen nog een keer, vaak op een andere toonhoogte. Daarna worden de bouwstenen korter en stuwen ze naar het slot. De periode vraagt en antwoordt, de zin gaat op een doel af.","▶ Hoor de zin"],"strophic":["Strofelied","Elke strofe krijgt nieuwe tekst, maar de muziek blijft gelijk. Zo kun je na de eerste strofe al meezingen. Veel volksliederen werken zo, en ook Schubert componeerde “Heidenröslein” als strofelied."],"through":["Doorgecomponeerd","Hier krijgt elk deel zijn eigen muziek. Zo kan een lied het verhaal stap voor stap volgen, zoals in Schuberts “Erlkönig”. Daar houdt de hamerende piano alles bij elkaar. Luister op de overgangen: komt er ergens iets bekends terug?"],"bar":["Barvorm AAB","Twee gelijke delen, de Stollen, leiden naar een nieuw derde deel, de Abgesang. Al in de middeleeuwen bouwden minnezangers hun strofen zo op, en later ook veel koralen, zoals “Wachet auf, ruft uns die Stimme”. Anders dan bij AABA eindigt het stuk hier met B."],"blues":["Twaalfmaats blues","Ook veel bluesstrofen volgen AAB, hier als drie regels van elk vier maten. De eerste regel wordt herhaald, de derde geeft antwoord. Daaronder wisselen de akkoorden op de eerste, vierde en vijfde trap: I, IV en V. Luister naar het begin van elke regel. De tweede begint op IV, de derde op V."],"aaba":["Songvorm AABA","Veel jazzstandards volgen dit schema, net als “Yesterday” van The Beatles. Thema A klinkt twee keer achter elkaar, totdat het in je hoofd zit. Daarna brengt B, de bridge, iets nieuws en blijft aan het eind open. Neurie verder voordat A terugkeert. Meestal duurt elk deel acht maten; hier zijn het er maar twee."],"verseChorus":"Pop- en rocksongs wisselen meestal af tussen couplet en refrein. Het couplet heeft elke keer nieuwe tekst, terwijl het refrein met dezelfde woorden terugkeert. Hoe intro, pre-chorus en bridge daarbij aansluiten, lees je hier:","sonataKey":"Hier hoor je een heel deel in het klein. 1 staat voor het hoofdthema, 2 voor het neventhema en de pijl voor de overgang. 1′ is het veranderde hoofdthema.","sonataCompare":"De lange noot in het hoofdthema is de C, de grondtoon. Speel expositie en reprise direct achter elkaar af en neurie die noot steeds aan het eind mee. In de expositie eindigt het neventhema op een andere noot, de G. In de reprise kom je jouw C een octaaf lager weer tegen."},"render":() => renderMusicalFormArticle({
      heading: "Wanneer keert het begin terug?",
      lead: "Muzikale vorm is de manier waarop de delen van een stuk in elkaar passen. Neurie het begin en luister daarna naar herhaling, variatie en contrast. Wat keert precies zo terug als je het je herinnert? Wat verandert er? Wat klinkt helemaal nieuw?",
      periodTitle: "Van motief tot periode",
      period: "Een motief is een kort, herkenbaar idee. Meerdere motieven kunnen samen een frase vormen die je in één adem kunt zingen. Luister naar dezelfde drie noten aan het begin van elke helft van deze periode. De voorzin laat een vraag open. De nazin antwoordt met een sterkere cadens.",
      periodPlay: "▶ Luister naar vraag en antwoord",
      letters: "Voor grotere delen gebruiken we letters. Het eerste deel is A. Keert het onveranderd terug, dan schrijf je opnieuw A. Een gewijzigde terugkeer is A′ en een nieuw deel is B. Elk deel in deze miniaturen duurt twee maten.",
      binary: ["Tweedelige vorm", "A stijgt in twee sprongen en keert terug naar de beginnoot. B begint hoog en daalt in drie langere noten. Hier eindigt de muziek met B."],
      ternary: ["Driedelige vorm", "Het begin is hetzelfde. Neurie aan het eind van B de eerste noten van A. Deze keer keert het hele begindeel terug en omlijst zo het middendeel."],
      rondo: ["Rondo", "A keert steeds terug als refrein. Verschillende episodes wisselen het af. Herken je C aan de drie snelle herhalingen van een lage noot?"],
      variations: ["Thema met variaties", "Het thema A blijft in elke variatie hoorbaar. In A′ verandert alleen het ritme. In A″ vullen extra noten de sprongen op. Let op de eerste en laatste noten."],
      sonataTitle: "Sonatevorm",
      sonata: "Een sonate kan uit meerdere delen bestaan. De sonatevorm beschrijft de opbouw van één enkel deel. Luister naar de toonsoort waarin een bekend thema terugkeert.",
      stages: [
        ["Expositie", "Het hoofdthema begint bijvoorbeeld in C-majeur. Een overgang leidt naar het neventhema, hier in G-majeur."],
        ["Doorwerking", "Een kort motief trekt door verschillende toonsoorten. Je herkent het soms al aan het ritme alleen."],
        ["Reprise", "Het hoofdthema keert terug. Nu staat ook het neventhema in de hoofdtoonsoort C-majeur. Een coda kan het deel afronden."]
      ],
      tipTitle: "Breng een stuk op het gehoor in kaart",
      tip: "Schrijf een reeks letters op voor een favoriet nummer. Markeer bij de eerste keer luisteren de grenzen bij pauzes of duidelijke cadensen. Luister nog eens om te controleren of elke grens nieuwe muziek brengt. Verandert de tekst in het volgende couplet maar blijft de melodie gelijk, gebruik dan dezelfde letter.",
      more: "Melodie & liedvorm"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Muziekgeschiedenis & tijdperken","subtitle":"Zeven etappes van de middeleeuwen tot nu, met luistervoorbeelden en werktips","tag":"Luisteren & leren","render":() => renderMusicHistoryArticle({
      heading: "Hoeveel stemmen hoor je?",
      lead: "Speel de eerste twee voorbeelden direct na elkaar af. De melodie blijft gelijk. Wat verandert er wanneer er een tweede stem bij komt?",
      examples: "De jaartallen geven een globale richtlijn voor de westerse kunstmuziek. Stijlen overlappen elkaar. De knoppen spelen korte voorbeelden af die speciaal voor dit artikel zijn geschreven. De genoemde werken zijn suggesties om verder te luisteren.",
      since: "Sinds 1945",
      listen: "Luister bijvoorbeeld naar",
      medieval: ["Middeleeuwen", "Hildegard von Bingen schreef gezangen voor de eredienst in haar klooster. Zelfs als veel mensen samen dezelfde melodie zingen, hoor je één enkele melodielijn. Dat heet monofonie. In de middeleeuwen ontwikkelde zich ook muziek met meerdere zelfstandige stemmen.", "Eén melodie"],
      renaissance: ["Renaissance", "Gedrukte bladmuziek hielp muziekstukken zich wijd en zijd te verspreiden. In de motetten van Josquin des Prez nemen stemmen muzikale ideeën van elkaar over. Luister hoe de lagere stem het begin van de hogere nabootst. Dat heet imitatie.", "Twee stemmen"],
      baroque: ["Barok", "De eerste openbare operahuizen openden in Venetië. Van Vivaldi tot Bach gebruikten componisten vaak een basso continuo. Instrumenten zoals het klavecimbel of de luit speelden akkoorden boven een baslijn. Hier beweegt een kort motief stapsgewijs omlaag boven de bas. Dat heet een sequens.", "Sequens"],
      classical: ["Weense klassiek", "Haydn, Mozart en Beethoven gaven vorm aan het concertleven in Wenen. Luister naar de gebroken akkoorden in de begeleiding. De melodie erboven begint twee keer op dezelfde manier. Welk einde klinkt als een vraag en welk als een antwoord?", "Vraag en antwoord"],
      romantic: ["Romantiek", "In salons en concertzalen lieten pianisten melodieën zingen. Clara Schumann en Frédéric Chopin traden allebei op als pianist. Volg de bovenstem terwijl deze in halve tonen daalt, voordat hij aan het eind weer stijgt.", "Chromatische lijn"],
      modern: ["Vroeg modernisme", "Componisten in Parijs experimenteerden met klankkleur en ritme. Stravinsky’s ballet Le Sacre du printemps zit vol onverwachte accenten. Tel hier acht gelijkmatige tellen. De accenten verdelen ze in twee groepen van drie en één groep van twee.", "Accenten 3 + 3 + 2"],
      contemporary: ["Naoorlogse muziek tot nu", "Elektronische muziek, minimalisme en veel andere stijlen bestaan naast elkaar. Steve Reich werkt met herhalende patronen. Caroline Shaw combineert zang, spraak en gefluister in Partita for 8 Voices. In dit voorbeeld krijgt het patroon er bij elke herhaling een noot bij.", "Groeiend patroon"],
      tipTitle: "Eén aanwijzing is zelden genoeg",
      tip: "Vergelijk het barokvoorbeeld met het minimalistische voorbeeld. Beide gebruiken herhaling. Verplaatst het motief zich naar een andere toonhoogte of wordt het langer? Beschrijf wat je hoort voordat je de muziek in een periode probeert te plaatsen.",
      world: "Muzieksystemen van de wereld"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Muzikale genres","subtitle":"Van sonate tot requiem. Wie speelt de muziek, en waarvoor?","tag":"Luisteren & leren","render":() => renderMusicalGenresArticle({
      heading: "Wat kunnen de instrumenten je vertellen?",
      lead: "Een viool en een piano spelen samen. Maakt dat het stuk meteen een sonate? De bezetting geeft je een eerste aanwijzing. Ook de aanleiding, de tekst en de opbouw helpen om het genre, of soort werk, te herkennen.",
      exampleTitle: "Eén werk, drie vragen",
      example: "Wat is de Vijfde van Beethoven? Een symfonie, dat is het genre. Hoe is het eerste deel opgebouwd? Het volgt de sonatevorm. Tot welke periode behoort het? De Weense klassiek.",
      demos: "De knoppen laten korte voorbeelden horen die voor dit artikel zijn geschreven. De aanbevelingen zijn complete werken die je apart kunt verkennen.",
      listen: "Luister eens naar",
      instruments: "Wie speelt de melodie?",
      sonata: ["Sonate", "Een sonate heeft vaak meerdere delen. Ze kan voor één instrument alleen of voor twee instrumenten zijn geschreven. Hier antwoordt de piano de viool. Ze eindigen samen.", "Viool en piano"],
      quartet: ["Strijkkwartet", "De naam beschrijft zowel de groep als een werk dat ervoor geschreven is. Twee violen, een altviool en een cello spelen elk een eigen partij. Tel de inzetten van het laagste naar het hoogste instrument.", "Vier inzetten"],
      symphony: ["Symfonie", "Een symfonie is een orkestwerk, meestal in meerdere delen. Afzonderlijke instrumenten kunnen even op de voorgrond treden. Hoor hoe de koperblazers de melodie overnemen van de strijkers.", "Orkest"],
      concerto: ["Soloconcert", "Een solo-instrument is de partner van het orkest. Het begin is hetzelfde als in het voorbeeld van de symfonie. Dit keer antwoordt een piano met een snelle loop, waarna het hele orkest terugkeert. Tutti betekent iedereen samen.", "Solo en tutti"],
      movement: "Hoe beweegt de muziek?",
      march: ["Mars", "Een gelijkmatige stap drijft een mars aan, vaak in een 2/4- of 4/4-maat. Tel tijdens het voorbeeld steeds één, twee. De lage bastoon valt op één.", "Tweedelige maatsoort"],
      waltz: ["Wals", "Een wals is een dans in een driedelige maatsoort. De melodie gebruikt hier dezelfde toonhoogtes als de mars. Hoeveel lichte akkoorden volgen er nu na elke bastoon?", "Driedelige maatsoort"],
      suite: ["Suite", "Een suite brengt verschillende losse stukken samen. Een baroksuite bevat vaak dansen zoals de allemande, courante, sarabande en gigue. Een suite kan ook bestaan uit muziek uit een ballet."],
      voices: "Welk verhaal vertelt de stem?",
      lied: ["Kunstlied", "Een kunstlied, in het Duits Lied genoemd, zet vaak een gedicht op muziek voor zangstem en piano. De piano kan de handeling oproepen of commentaar geven op de tekst. Hier echoot de piano de woordloze zanglijn.", "Stem en piano"],
      opera: ["Opera", "Zangers spelen personages in een drama op het toneel. Het recitatief volgt vaak het ritme van de spraak. In een aria kan een personage langer stilstaan bij een gevoel."],
      oratorio: ["Oratorium", "Solisten, koor en orkest vertellen vaak een bijbels verhaal, meestal zonder enscenering. Oratoria bevatten ook aria’s en recitatieven. Aan één enkele aria hoor je zelden of het om een opera of een oratorium gaat."],
      texts: "Welke tekst wordt op muziek gezet?",
      cantata: ["Cantate", "Een cantate combineert vaak meerdere delen voor zangstemmen en instrumenten. Ze kan geestelijk of wereldlijk zijn. Bach schreef veel kerkcantates voor bepaalde zondagen en feestdagen."],
      mass: ["Mis", "Een mis zet liturgische teksten op muziek, zoals het Kyrie, Gloria, Credo, Sanctus en Agnus Dei. Hoor hoe vier koorpartijen samen in hetzelfde ritme van akkoord naar akkoord bewegen.", "Vier koorpartijen"],
      requiem: ["Requiem", "Een requiem was oorspronkelijk een dodenmis. Het ontleent zijn naam aan de beginwoorden “Requiem aeternam”, wat eeuwige rust betekent. Latere componisten schreven ook herdenkingswerken met vrij gekozen teksten."],
      tipTitle: "Luister nog eens",
      tip: "Vergelijk de symfonie en het soloconcert. Wie reageert op hetzelfde begin? Let in een compleet werk op of dat instrument steeds opnieuw de leiding neemt. Een korte solo alleen is nog niet genoeg om een soloconcert te herkennen.",
      more: "Orkesten en ensembles"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Het 4-akkoordenfenomeen","subtitle":"Waarom honderden wereldhits precies dezelfde vier akkoorden gebruiken","tag":"Cadensen & pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonie in de popmuziek</span>
        <h2>Waarom zijn 4 akkoorden genoeg voor 1.000 wereldhits?</h2>
        <p class="article-lead">
          Van The Beatles (<em>Let It Be</em>) tot Adele (<em>Someone Like You</em>), Green Day en Taylor Swift: steeds weer duikt precies dezelfde formule op: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Beluister de formule meteen (in C majeur: C – G – Am – F):</h4>
          <p>Let op hoe de sfeer van maat tot maat verandert:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Popcadens (I – V – vi – IV) afspelen</button>
        </div>

        <h3>De psychologie achter deze 4 maten</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Maat 1 – Tonica (I):</strong> Alles begint stabiel, helder en vertrouwd. We weten meteen waar thuis is.
          </li>
          <li>
            <strong>Maat 2 – Dominant (V):</strong> Er ontstaat ruimte en een eerste voorwaartse stuwing.
          </li>
          <li>
            <strong>Maat 3 – Mineurparallel (vi):</strong> Hier gebeurt het! In plaats van terug te keren naar de tonica, buigt de harmonie af in een <em>bedrieglijke cadens</em>. Ineens mengt zich een warm, licht weemoedig gevoel door het nummer.
          </li>
          <li>
            <strong>Maat 4 – Subdominant (IV):</strong> De vierde maat sluit de vraag nog niet definitief af, maar voelt als een open ademteug – ideaal om naadloos weer terug te springen naar maat 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>De truc met het startpunt</h4>
          <p>
            Veel producers gebruiken precies dezelfde vier akkoorden, maar starten de loop gewoon op het 3e akkoord (de mineurparallel: <strong>vi – IV – I – V</strong>), zoals Toto in het refrein van <em>Africa</em>. Meteen klinkt dezelfde loop dramatischer en serieuzer (zoals in <em>Numb</em> van Linkin Park of <em>Save Tonight</em> van Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Mineurvariant (vi – IV – I – V) vergelijken</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetisme in het oor: leidtoon & tritonus","subtitle":"Hoe twee halve tonen je brein laten verlangen naar oplossing","tag":"Spanning & oplossing","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonische zwaartekracht</span>
        <h2>Waarom trekt muziek ons aan als een magneet?</h2>
        <p class="article-lead">
          Wanneer we naar muziek luisteren, horen we tonen niet los van elkaar, maar voelen we krachten tussen hen – bijna als zwaartekracht of magnetisme. Twee kleine halve-toonmechanismen zijn daar vooral verantwoordelijk voor.
        </p>

        <h3>1. De leidtoon (7 → 1)</h3>
        <p>
          In een majeurtoonladder zit er tussen de 7e trap (in C majeur de <strong>B</strong>) en de bovenste grondtoon (<strong>C</strong>) maar één halve toonafstand. Speel je een toonladder van C tot B en stop je plotseling, dan vraagt je oor bijna dwingend om die laatste noot:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Toonladder tot B (onopgelost!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Oplossing B → C beluisteren</button>
        </div>

        <h3>2. Het inklappen van de tritonus (V7 → I)</h3>
        <p>
          Voeg de kleine septiem (de <strong>F</strong>) toe aan het dominantakkoord (G majeur) om <strong>G7</strong> te maken, en ineens schuren twee tonen tegen elkaar op een afstand van een <strong>tritonus</strong>:
        </p>
        <ul class="article-steps-list">
          <li>De <strong>B</strong> (7e trap) wil een halve toon omhoog naar de <strong>C</strong>.</li>
          <li>De <strong>F</strong> (4e trap) wil een halve toon omlaag naar de <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Luister hoe beide tonen naar binnen toe inklappen:</h4>
          <p>Eerst klinken F en B samen (spanning), daarna vallen ze naar binnen op E en C (pure ontspanning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Tritonus-inklapping (F+B → E+C) beluisteren</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"De kippenveltruc: mineur-subdominant (iv → I)","subtitle":"Van The Beatles tot Radiohead & Disney: als majeur even bitterzoet wordt","tag":"Songwriting-geheim","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonische kleur</span>
        <h2>De meest ontroerende akkoordwisseling uit de popmuziek?</h2>
        <p class="article-lead">
          Stel je een zonnige zomermiddag voor (majeur-tonica <strong>I</strong>), er drijft een lichte wolk voorbij (subdominant <strong>IV</strong>) — en voor één weemoedig moment kleurt het licht goudkleurig en nostalgisch voordat de zon weer doorbreekt.
        </p>

        <h3>Wat gebeurt er bij IV → iv → I?</h3>
        <p>
          In C-majeur is de subdominant een <strong>F-majeurdrieklank (F – A – C)</strong>. Verlaag de middelste noot <strong>A</strong> met een halve toon naar <strong>As</strong> en hij verandert in <strong>F-mineur (iv)</strong>. Die geleende <strong>As</strong> komt uit het gelijknamige C-mineur en glijdt daarna naadloos omlaag naar de <strong>G</strong> van C-majeur (wat een fluweelzachte chromatische lijn oplevert: <strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Luister naar de directe vergelijking:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Standaard: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Mineurtruc: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Iconische nummers met deze wending</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – “In My Life”</strong></li>
          <li><strong>Radiohead – “Creep”</strong> (de hele couplet- en refreinreeks: G – B – C – Cm)</li>
          <li><strong>Oasis – “Don’t Look Back in Anger”</strong> (in de pre-chorus)</li>
          <li><strong>Green Day – “Wake Me Up When September Ends”</strong></li>
          <li>Talloze <strong>Disney- &amp; Pixar-finales</strong> uit de gouden tijd</li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Consonantie & dissonantie: dansende geluidsgolven","subtitle":"Van eenvoudige verhoudingen tot kritische bandbreedte en muzikale context","tag":"Natuurkunde & akoestiek","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Natuurkunde &amp; psychoakoestiek</span>
        <h2>Dissonantie betekent niet “fout” — maar voorwaartse spanning!</h2>
        <p class="article-lead">
          Veel beginners zien <strong>consonantie</strong> als “mooi” en <strong>dissonantie</strong> als “vals”. In werkelijkheid zijn ze de yin en yang van muzikale zeggingskracht: consonantie staat voor <em>aankomen en uitrusten</em>, terwijl dissonantie de <em>aandrijving, prikkeling en het verlangen</em> naar het volgende geluid is.
        </p>

        <div class="article-highlight-box">
          <h4>Snelle luistertest: spanning vraagt om ontlading</h4>
          <p>Luister eerst naar pure, statische consonantie — en hoor daarna hoe zwevende wrijving zich zuiver oplost naar rust:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Alleen consonantie (statisch)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Wrijving → oplossing</button>
          </div>
        </div>

        <h3>1. Niet zwart-wit: het spectrum in 4 niveaus</h3>
        <p>
          Pythagoras ontdekte het al op een verdeelde snaar: hoe kleiner de gehele getallen in een frequentieverhouding, hoe naadlozer twee tonen samensmelten. De muziektheorie deelt intervallen in vier levendige gradaties in:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Volkomen consonantie (volledige versmelting)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Rein octaaf (2:1), reine kwint (3:2) &amp; reine kwart (4:3): zo zuiver en stabiel dat je bijna één samengestelde klank hoort — ideaal voor powerchords, bourdons en open slotakkoorden.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octaaf (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kwint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kwart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Onvolkomen consonantie (warm &amp; kleurrijk)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Grote &amp; kleine terts en sexten: genoeg eigenheid om met een warme majeur- of mineurkleur te stralen. Leuk weetje: in de vroege middeleeuwen golden tertsen nog als dissonant — pas in de renaissance werden ze het hart van de harmonie!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Gr. terts (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Kl. terts (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Gr. sext (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Milde dissonantie (soepele beweging &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Grote secunde en kleine septiem geven een aangename, beweeglijke wrijving — onmisbaar voor blues, soulvolle R&amp;B en rijke jazz-septiemakkoorden.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Gr. secunde (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Kl. septiem (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Scherpe dissonantie (hoge energie &amp; ruwheid)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Kleine secunde, grote septiem en tritonus botsen met snelle akoestische zwevingen — zoals de haai uit Jaws die rondcirkelt, of een leidtoon die dringend naar de tonica wil.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Gr. septiem (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Kl. secunde (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Wat gebeurt er biologisch in je binnenoor?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritische bandbreedte (cochlea):</strong> Op het basilair membraan van je binnenoor liggen de frequentiesensoren naast elkaar. Wanneer twee tonen binnen ongeveer 15–20 % van elkaars frequentie in Hz liggen, prikkelen ze tegelijkertijd dezelfde haarcellen — dat nemen we waar als “ruwheid”.</li>
          <li><strong>De modderval in het laag (Lower Interval Limit):</strong> In de diepe bas liggen frequenties in absolute Hertz-waarden veel dichter bij elkaar! Tussen <code>C2</code> (65 Hz) en <code>E2</code> (82 Hz) zit maar 17 Hz — daardoor vervaagt een normaal zo “vriendelijke” grote terts in dezelfde kritische band en klinkt hij troebel. Schuif je op naar het middenregister (<code>C4 + E4</code>, 68 Hz uit elkaar), dan bloeit hij helder open.</li>
          <li><strong>Schurende boventonen:</strong> Elke natuurlijke toon draagt zachtere boventonen met zich mee. Bij <code>C4 + B4</code> (grote septiem) is de 1e boventoon van C4 de <code>C5</code> — en die schuurt maar één halve toon boven de <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Krap &amp; korrelig (laag register)</h5>
            <p>Twee tonen dringen zich in dezelfde kritische band in het binnenoor:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Gr. terts in de bas (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Kl. secunde in de bas (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Open &amp; helder (midden / ruime ligging)</h5>
            <p>Exact hetzelfde interval scheidt zich kraakhelder wanneer je het omhoog verplaatst of wijd spreidt:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Gr. terts in het midden (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Wijd samengesteld (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Contextmagie: van wrijving naar glans</h3>
        <p>
          Of een toon bijtend of betoverend klinkt, hangt net zo sterk af van de harmonische context als van de pure natuurkunde. Speel twee tonen los van elkaar en hoor daarna exact datzelfde interval ingebed in een vol akkoord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: de grote septiem C + B (15 : 8)</h4>
          <p>Op zichzelf gespeeld bijt <strong>C4 + B4</strong> scherp. Voeg je E4 en G4 ertussen (zodat <strong>Cmaj7</strong> ontstaat), dan hoort je oor rijke ondersteuning van boventonen — en verandert de scherpte in gouden jazzwarmte!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Geïsoleerd: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ In context: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"De beste nummers als ezelsbruggetje voor het herkennen van intervallen","subtitle":"Van het Jaws-motief tot Star Wars en The Simpsons","tag":"Praktijkgids","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Geheugensteuntjes</span>
        <h2>Herken intervallen direct aan bekende beginmelodieën</h2>
        <p class="article-lead">
          De snelste mentale geheugensteun om elke toonsprong te herkennen, is hem koppelen aan het begin van een onvergetelijke melodie. Bij “Happy Birthday”, “Seven Nation Army” en “Altijd is Kortjakje ziek” wordt de eerste toon eerst herhaald, daarna komt de sprong. Hier is je spiekbriefje voor stijgende intervallen:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine secunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws-thema / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Grote secunde (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Vader Jacob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Grote terts (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwart (P4)</strong>
              <span>Harry Potter / Bruidsmars</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>The Simpsons (“The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwint (P5)</strong>
              <span>Star Wars / Altijd is Kortjakje ziek</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Grote sext (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Luister</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Rein octaaf (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Luister</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relatief vs. absoluut gehoor","subtitle":"Waarom het horen van harmonische functies het altijd wint van losse noten benoemen","tag":"Methode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Luisterfilosofie</span>
        <h2>Waarom onderlinge relaties belangrijker zijn dan losse frequenties</h2>
        <p class="article-lead">
          Mensen denken vaak dat een “goed gehoor” betekent dat je bij het rinkelen van een koffiekopje meteen “Fis!” kunt roepen (het zogenoemde <em>absoluut gehoor</em>). In de muzikale praktijk komt emotie echter juist voort uit harmonische functie.
        </p>

        <h3>Een losse toon heeft nog geen emotie</h3>
        <p>
          Dezelfde noot <strong>E</strong> klinkt warm, helder en ontspannen in <strong>C-majeur</strong> (omdat hij daar de ontspannen grote terts <em>Mi</em> is). Speel je precies diezelfde <strong>E</strong> echter in <strong>F-majeur</strong>, dan klinkt hij plotseling vol drang naar boven (omdat hij nu de leidtoon <em>Ti</em> is!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-experiment: precies dezelfde E4 in twee rollen</h4>
          <p>Luister twee keer naar precies dezelfde doeltoon <strong>E4</strong> — eenmaal na een C-majeurakkoord (rustige aankomst) en eenmaal na een F-majeurakkoord (rusteloze spanning):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 in C-majeur (ontspannen Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 in F-majeur (dringende Ti)</button>
          </div>
        </div>

        <p>
          Daarom bouwt Lauscher aan <strong>functioneel (relatief) luisteren</strong>: zodra je oor herkent welke <em>rol</em> een toon of akkoord in een toonsoort speelt, kun je dat gevoel meteen overbrengen naar alle 12 toonsoorten!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Muzieksystemen van de wereld: 12 tonen, microtonaliteit & cultuur","subtitle":"Waarom de westerse piano slechts één van de klankwerelden van de mensheid is","tag":"Wereldmuziek & akoestiek","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culturen, stemming &amp; microtonaliteit</span>
        <h2>Het 12-toonsraster is een uitvinding — geen natuurwet</h2>
        <p class="article-lead">
          Als je opgroeit met piano's, gitaren of westerse popmuziek, lijken 12 vaste halve tonen per octaaf al snel de natuurlijke basis van alle muziek. Kijk je echter de wereld rond, dan ontdek je een veel rijker beeld: tradities die het octaaf verdelen in 22 of 53 subtiele stapjes, toonhoogtes bewust tussen de pianotoetsen door buigen, orkestinstrumenten in paren stemmen met een opzettelijke akoestische zweving, of urenlange drama's vertellen zonder ook maar één westerse akkoordprogressie.
        </p>

        <h3>1. Het westerse compromis: waarom we de piano licht hebben “ontstemd”</h3>
        <p>
          In de natuurkunde trillen de zuiverste intervallen in eenvoudige verhoudingen van hele getallen (<em>reine stemming</em>): een reine kwint trilt op <code>3:2</code> (ca. 701,96 cent) en een reine grote terts op <code>5:4</code> (386,31 cent). Stapel je echter twaalf reine kwinten op elkaar, dan kom je niet precies zeven octaven hoger uit — je schiet er ongeveer <strong>23,5 cent</strong> overheen (het <em>pythagoreïsch komma</em>). Op een instrument met vaste toetsen betekent dit: stem je één toonsoort kristalhelder zuiver, dan klinken verder weg gelegen toonsoorten pijnlijk vals.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>De westerse oplossing (19e eeuw → nu)</h5>
            <p>Na eeuwen van ongelijke <em>welgetempereerde</em> stemmingen (zoals bij Bach, waarin elke toonsoort nog een eigen kleur behield), koos het Westen voor de <strong>12-toons gelijkzwevende stemming (12-TET)</strong>: elke halve toon is wiskundig vastgelegd op <code>100 cents</code>. Het oor betaalt daarvoor een subtiele prijs — elke grote terts is ongeveer <strong>+14 cent</strong> te hoog en elke kwint <strong>−2 cent</strong> te nauw — maar in ruil daarvoor kun je onbeperkt moduleren door alle 12 toonsoorten en meerstemmige harmonie (<em>verticale</em> opbouw) stapelen.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>De weg van veel wereldtradities</h5>
            <p>Muziektradities die draaien om meesterlijke melodische lijnen (<em>horizontale</em> opbouw) boven een aangehouden grondtoon (<em>drone / bourdon</em>) hoeven geen akkoorden door alle 12 toonsoorten te moduleren. Door gelijke halve tonen te vermijden, behouden ze glasheldere boventonen, ontsluiten ze expressieve nuances tussen de westerse noten en scheppen ze rijke toonwerelden (<em>Maqamat</em>, <em>Raga's</em>, <em>Dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Luistervergelijking: reine natuurdrieklank vs. westerse 12-TET-stemming</h4>
          <p>Luister eerst naar de akoestisch reine grote drieklank (<code>4:5:6</code> — kwint <code>3:2</code>, grote terts <code>5:4</code>) en hoor direct daarna hetzelfde C-majeurakkoord in gelijkzwevende stemming (12-TET). Let op de lichte zweving in de grote terts van 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Reine natuurdrieklank (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Gelijkzwevend 12-TET</button>
          </div>
        </div>

        <h3>2. Wat betekent “microtonaliteit” eigenlijk? (Cents &amp; komma's)</h3>
        <p>
          Om toonhoogtes buiten het westerse klavierraster nauwkeurig te meten, verdelen akoestici elk octaaf in precies <strong>1.200 cent</strong>. Elke standaard halve toon op de piano is gelijk aan <code>100 cents</code> — maar daartussen ligt een enorm universum aan expressie:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Wat het menselijk oor nog hoort</strong>
            In het middenregister horen getrainde luisteraars al verschillen van slechts <strong>3 tot 6 cent</strong> — vooral tegen aangehouden tonen door subtiele zweving of kleurverandering.
          </div>
          <div class="physics-fact-item">
            <strong>Kwarttonen &amp; neutrale stappen</strong>
            Een echte <strong>kwarttoon</strong> meet <code>50 cents</code>, terwijl een neutrale <strong>driekwarttoon</strong> op <code>150 cents</code> ligt — precies midden tussen een halve en een hele toon, wat melodieën een heel eigen evenwicht geeft.
          </div>
          <div class="physics-fact-item">
            <strong>Het komma (~22–24 cent)</strong>
            De Turkse makamtheorie verdeelt een hele toon in <strong>9 Holdriaanse komma's</strong> (~22,6 cent per stuk) — wat een ultrafijn <strong>53-toonsraster per octaaf</strong> oplevert!
          </div>
          <div class="physics-fact-item">
            <strong>Toonhoogte als beweging, niet als punt</strong>
            In een groot deel van de wereld is een noot geen statische toetsaanslag, maar een levende beweging van glissando's, vibrato's en aantrekkingskracht rond een tooncentrum.
          </div>
        </div>

        <h3>3. Arabische, Perzische &amp; Turkse tradities: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Van Marokko via Caïro, Bagdad en Teheran tot Istanbul leeft de klassieke kunstmuziek niet in akkoordprogressies, maar in fijnzinnig afgestemde melodische wegen: <strong>Maqamat</strong> (Arabisch), <strong>Makamlar</strong> (Turks) en <strong>Dastgāh-hā</strong> (Perzisch, met microtonale tekens als <em>Koron</em> en <em>Sori</em>). In plaats van een zevennotige toonladder als statisch basismateriaal te behandelen, denken musici in compacte bouwstenen van 3 tot 5 tonen, genaamd <strong>Jins</strong> (mv. <em>Ajnas</em>). Een maqam bepaalt zowel de stemmingsnuances, het voorkeurspad van de melodie (<em>Sayr</em> — waar de frase begint, draait en oplost) als de emotionele sfeer.
        </p>
        <p>
          Het bekendste klankkenmerk is het <strong>neutrale interval</strong> — met name de <em>neutrale terts</em> rond de <strong>350 cent</strong> (precies midden tussen een kleine terts van 300 cent en een grote terts van 400 cent!). Op een westerse piano bestaat die toon eenvoudigweg niet; op de fretloze <em>Oud</em> of de rietfluit <em>Ney</em> straalt hij een heldere, bitterzoete warmte uit die de kern vormt van eeuwenlang repertoire.
        </p>

        <div class="article-highlight-box">
          <h4>Microtonaal experiment: drie tertsen naast elkaar (Maqam Rast &amp; Bayati)</h4>
          <p>Vergelijk dezelfde grondtoon met een westerse grote terts (<code>400 ct</code>), een Arabische neutrale terts (<code>350 ct</code>) en een westerse kleine terts (<code>300 ct</code>) — en ontdek daarna <strong>Maqam Rast</strong> (met een neutrale 3e en 7e trap) en de kenmerkende kwarttoonbuiging van <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Grote vs. neutrale vs. kleine terts</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150-ct-wending)</button>
          </div>
        </div>

        <h3>4. Zuid-Azië (Pakistan &amp; India): Raga, 22 Shrutis, Tanpura &amp; Tala</h3>
        <p>
          In de klassieke tradities van Noord-India en Pakistan — van de zangkunst <em>Khyal</em> en spirituele <em>Qawwali</em> tot sitar, sarangi en bansuri — rust de hele muziek op één ononderbroken, boventoonrijk klanktapijt: de glinsterende bourdon van de <strong>Tanpura</strong> (meestal tonica <code>Sa</code> en kwint <code>Pa</code>). Omdat de harmonie nooit van grondtoon wisselt, zijn gelijkzwevende compromissen helemaal niet nodig.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shrutis (microtonale ankers):</strong> Hoewel een <em>raga</em> meestal 5, 6 of 7 hoofdtrappen (<em>Svara</em>) gebruikt, put de intonatie uit <strong>22 subtiele microtonale posities (Shrutis)</strong> per octaaf. Zo ligt de diep verlaagde <code>Ati-Komal Re</code> in Raga Bhairav ongeveer 90 cent boven de tonica <code>Sa</code> — net iets dichterbij dan een kleine secunde op de piano (100 cent) — wat zorgt voor die plechtige, schemerige zwaarte van de vroege ochtend.</li>
          <li><strong>De levende ruimte tussen de noten (Meend, Andolan &amp; Gamak):</strong> Op een sitar of in de zangstem voelt een strakke, onversierde toon bijna kaal. De echte kunst schuilt in <em>Meend</em> (vloeiend glijden tussen noten), <em>Andolan</em> (langzaam, meditatief wiegen rond een microtoon) en <em>Gamak</em> (krachtige versieringsbogen). De muziek leeft minstens zozeer in de gebogen bruggen tussen de tonen als in de eindpunten zelf.</li>
          <li><strong>Raga &amp; moment van de dag:</strong> Een raga is een complete muzikale persoonlijkheid, gevormd door stijgende (<em>Aroha</em>) en dalende (<em>Avaroha</em>) lijnen, een hoofdtoon (<em>Vadi</em>) en zelfs een eigen tijdstip van de dag (ochtendraga's zoals <em>Bhairav</em> vs. nachtraga's zoals <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyclische tijd):</strong> In plaats van rechtlijnig langs maatstrepen te marcheren, draait het ritme op de <em>tabla</em> in gesloten cycli — bijvoorbeeld van 16 tellen (<em>Teental</em>), 10 tellen (<em>Jhaptal</em>) of 7 tellen (<em>Rupak</em>) — die steeds weer thuiskomen op de eerste tel, de magnetische <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Luistervoorbeeld: Raga Bhairav boven een resonerende Tanpura-bourdon (Sa–Pa)</h4>
          <p>Let goed op de extra laag geïntoneerde tweede trap (<code>Ati-Komal Re</code>) en de verlaagde zesde trap (<code>Komal Dha</code>) terwijl de melodie langzaam terugzakt naar <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + 22-shruti-intonatie)</button>
          </div>
        </div>

        <h3>5. Indonesië (Java &amp; Bali): Gamelan, Sléndro, Pélog &amp; oceaangolven</h3>
        <p>
          Er zijn maar weinig tradities die westerse vanzelfsprekendheden zo radicaal doorbreken als de bronzen <strong>gamelan</strong>-ensembles van Java en Bali. Er bestaat hier geen universele stemtoon zoals <code>A = 440 Hz</code>: <strong>elk belangrijk gamelanorkest heeft zijn eigen unieke, zorgvuldig bewaarde stemming!</strong> Twee verschillende ensembles kunnen dan ook meestal niet zomaar samenspelen — elk orkest koestert zijn eigen levende klankidentiteit.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: vijf vrijwel gelijke stappen</h5>
            <p>Verdeelt het octaaf niet in 12 stukjes, maar grofweg in <strong>5 brede stappen</strong> van gemiddeld zo'n <code>240 cents</code> elk. Het fascinerende is dat een ideale sléndro-toonladder noch een westerse grote terts, noch een reine kwint of kwart bevat — waardoor je oor leert om westerse drieklankgewoontes volledig los te laten.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak (de glinsterende “golf”)</h5>
            <p><strong>Pélog</strong> omvat 7 asymmetrische toonhoogtes (een mix van kleine stappen en grote sprongen), waaruit vijfnotige modi worden gekozen. In de Balinese gamelan worden bronzen metallofonen in paren gestemd: één <em>Pengumbang</em> (iets lager) en zijn tegenhanger <em>Pengisep</em> (~<strong>5–8 Hz hoger</strong>). Samen aangeslagen ontstaat er <strong>Ombak</strong> (“oceaangolf”) — een opzettelijke akoestische zweving waarbij lichte ontstemming wordt gekoesterd als de ziel van de samenzang.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-reeks (~240 ct gelijkmatig)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinese Ombak-zweving (~7 Hz)</button>
        </div>

        <h3>6. Sub-Saharaans Afrika &amp; Oost-Azië: polyritmiek, blue notes &amp; de kunst van de stilte</h3>
        <ul class="article-steps-list">
          <li><strong>Sub-Saharaans Afrika — in elkaar grijpende cycli &amp; tijdlijnpatronen:</strong> Waar Europese symfonieën verticale akkoordharmonieën weven, bouwen traditionele West- en Centraal-Afrikaanse ensembles adembenemende ritmische bouwwerken. Musici leggen contrasterende pulsen tegelijkertijd over elkaar heen (<strong>3 tegen 4</strong> of <strong>3 tegen 2</strong> — echte <em>polyritmiek</em>), verankerd door een asymmetrisch metalen belpatroon, de <strong>Bell Timeline</strong> (zoals het klassieke 12/8-patroon <code>x . x . x x . x . x . x</code>). Geen enkele partij overheerst; het in elkaar haken (interlocking) en vraag-en-antwoord (<em>Call &amp; Response</em>) vormen samen de levende groove.</li>
          <li><strong>Hoe West-Afrika blues, jazz &amp; pop veranderde (blue notes!):</strong> Toen tot slaaf gemaakte Afrikaanse musici in Noord-Amerika in aanraking kwamen met westerse gitaren, piano's en koperblazers, pasten hun vocale, vloeiend verlaagde tertsen, kwinten en septiemen niet op vaste gelijkzwevende fretten en toetsen. Uit die botsing ontstonden de microtonale <strong>blue notes</strong> — tot op de dag van vandaag het expressieve hart van blues, gospel, jazz, soul en rock.</li>
          <li><strong>Oost-Azië — klankkleur, vingerbuiging &amp; “Ma”:</strong> Traditionele Chinese muziek (<em>Guqin</em>-citer met meer dan 100 aanslag- en glijtechnieken) en Japanse muziek (<em>Shakuhachi</em>-bamboefluit) gebruiken vaak een pentatonische basis, maar leggen enorme nuance in toonbuigingen, ademruis en de esthetiek van <strong>Ma (間)</strong> — de geladen stilte <em>tussen</em> twee tonen, die net zoveel zeggingskracht draagt als de klank zelf.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 Bell Timeline + 4-tegen-3-polyritmiek</button>
        </div>

        <h3>7. Vier assen wereldwijd — &amp; wat dat jouw gehoor oplevert</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Toonmateriaal &amp; stemming</strong>
              <span>Westen: 12 vaste stappen van 100 cent (12-TET). Wereldwijd: 5-toons Sléndro (~240 ct), 22 Shrutis, 53-komma-Makam of glijdende vocale tooncentra.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Verticale vs. horizontale opbouw</strong>
              <span>Westerse harmonie beweegt via gestapelde akkoorden. Maqam en Raga weven verfijnde microtonale lijnen boven een ononderbroken grondtoon.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klankideaal</strong>
              <span>Zuivere harmonische versmelting vs. Balinese <em>Ombak</em>-zwevingen, boventonen van de zoemende sitarkam (<em>Jawari</em>) of ademrijke bamboeresonantie.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Muzikaal tijdsgevoel</strong>
              <span>Lineaire 3/4- en 4/4-maten vs. cyclische <em>Tala</em>-patronen, asymmetrische 12/8-tijdlijnen of de ademende stilte van <em>Ma</em>.</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Wat levert dit jouw gehoor op?</strong> Elke muziektraditie traint een eigen muzikale superkracht: westerse harmonie scherpt je gevoel voor akkoordfuncties en modulatie; Maqam en Raga verfijnen je <strong>microtonale radar</strong> en intonatie bij zang of strijkinstrumenten; gamelan en Afrikaanse polyritmiek doorbreken het starre tellen van maatstrepen en verankeren de groove in je hele lichaam. Telkens wanneer je in Lauscher intervallen oefent, luister je naar <em>verhoudingen in plaats van starre etiketten</em> — en precies die nieuwsgierigheid opent elke klankcultuur op aarde.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Muzikale ezelsbruggetjes & geheugensteuntjes","subtitle":"Bekende ezelsbruggetjes voor kwintencirkel, notensleutels, losse snaren, intervallen & ritme","tag":"Geheugensteuntjes & praktijk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Geheugensteuntjes &amp; Praktijk</span>
        <h2>Muzikale ezelsbruggetjes die je nooit meer vergeet</h2>
        <p class="article-lead">
          Waarom onthouden we een grappig zinnetje over koeien die gras eten of een aap zonder banaan binnen tien seconden — terwijl losse rijtjes nootletters na vijf minuten alweer vervagen? Het menselijk brein is gemaakt voor <strong>levendige beelden, verhalen, rijm en ritme</strong>. Hier vind je de bekendste Nederlandse muzikale ezelsbruggetjes in één compleet overzicht.
        </p>

        <h3>1. Kwintencirkel &amp; volgorde van kruisen en mollen</h3>
        <p>
          Kruisen (<strong>♯</strong>) en mollen (<strong>♭</strong>) verschijnen op de notenbalk altijd in exact dezelfde volgorde — en die twee reeksen zijn elkaars spiegelbeeld:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Volgorde van kruisen (♯): F – C – G – D – A – E – B</h5>
            <p>
              <strong>“<u>F</u>rederik <u>C</u>arel <u>G</u>eeft <u>D</u>e <u>A</u>ap <u>E</u>en <u>B</u>anaan”</strong><br>
              <em>Alternatief:</em> “<strong>F</strong>linke <strong>C</strong>lowns <strong>G</strong>aan <strong>D</strong>ansend <strong>A</strong>lle <strong>E</strong>inden <strong>B</strong>innen”.<br>
              Majeurtoonsoorten met de klok mee vanaf C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>B</strong> (5♯), <strong>Fis</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Volgorde van mollen (♭): B – E – A – D – G – C – F</h5>
            <p>
              <strong>“<u>B</u>erend <u>E</u>et <u>A</u>lle <u>D</u>agen <u>G</u>raag <u>C</u>hinese <u>F</u>riet”</strong><br>
              <em>Korte truc:</em> Het Engelse woord <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>eef <strong><u>C</u></strong>lowns <strong><u>F</u></strong>riet!<br>
              Majeurtoonsoorten tegen de klok in: <strong>F</strong> (1♭), <strong>Bes</strong> (2♭), <strong>Es</strong> (3♭), <strong>As</strong> (4♭), <strong>Des</strong> (5♭), <strong>Ges</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Twee snelle trucs om de toonsoort meteen af te lezen</h4>
          <ul class="article-steps-list">
            <li><strong>Bij kruisen (♯):</strong> Het <em>laatste kruis rechts</em> is altijd de <strong>leidtoon (7e trap)</strong>. Ga <strong>één halve toon omhoog</strong> om de majeurtoonsoort te vinden! (Voorbeeld: laatste kruis is <em>Cis</em> → één halve toon hoger = <strong>D-majeur</strong>).</li>
            <li><strong>Bij mollen (♭):</strong> De <em>voorlaatste mol</em> noemt direct de majeurtoonsoort! (Voorbeeld: 3 mollen = Bes, <strong>Es</strong>, As → <strong>Es-majeur</strong>. Alleen 1♭ = <strong>F-majeur</strong> staat op zichzelf).</li>
            <li><strong>Parallelle mineurtoonsoort:</strong> Daal <strong>3 halve tonen (een kleine terts) omlaag</strong> vanaf de majeur-grondtoon (C-majeur → A-mineur, G-majeur → E-mineur).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Open de interactieve kwintencirkel</button>
        </div>

        <h3>2. Lijnen &amp; tussenruimtes (viool-, bas- en altsleutel)</h3>
        <p>
          Lees ezelsbruggetjes voor de notenbalk altijd <strong>van de onderste lijn/ruimte naar boven</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Vioolsleutel • 4 tussenruimtes: F – A – C – E</strong>
              <span>Vormt het Engelse woord <strong>“FACE”</strong> (gezicht) precies in de tussenruimtes!</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Vioolsleutel • 5 lijnen: E – G – B – D – F</strong>
              <span><em>“<strong>E</strong>en <strong>G</strong>oede <strong>B</strong>oer <strong>D</strong>rinkt <strong>F</strong>link”</em> (of <em>“<strong>E</strong>erst <strong>G</strong>even, <strong>B</strong>eter <strong>D</strong>an <strong>F</strong>oppen”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassleutel • 5 lijnen: G – B – D – F – A</strong>
              <span><em>“<strong>G</strong>rote <strong>B</strong>omen <strong>D</strong>ragen <strong>F</strong>risse <strong>A</strong>ppels”</em> (of <em>“<strong>G</strong>oed <strong>B</strong>egonnen <strong>D</strong>oet <strong>F</strong>link <strong>A</strong>anpakken”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassleutel • 4 tussenruimtes: A – C – E – G</strong>
              <span><em>“<strong>A</strong>lle <strong>C</strong>lowns <strong>E</strong>ten <strong>G</strong>roente”</em> (of <em>“<strong>A</strong>lle <strong>C</strong>ello’s <strong>E</strong>ten <strong>G</strong>ras”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 sleutel-ankerpunten (G-, F- en C-sleutel)</strong>
              <span>• <strong>Viool = G-sleutel:</strong> De binnenste krul draait om lijn 2 (<strong>G4</strong>).<br>• <strong>Bas = F-sleutel:</strong> De twee stippen staan aan weerszijden van lijn 4 (<strong>F3</strong>).<br>• <strong>Alt = C-sleutel:</strong> Het midden wijst recht naar lijn 3 = de <strong>centrale C (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Losse snaren op gitaar, bas, strijkers &amp; ukelele</h3>
        <p>
          Alle snaar-ezelsbruggetjes lees je <strong>van de laagste (dikste) naar de hoogste (dunste) snaar</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitaar (6 snaren: E – A – D – G – B – E):</strong> <em>“<strong>E</strong>en <strong>A</strong>ap <strong>D</strong>ie <strong>G</strong>een <strong>B</strong>ananen <strong>E</strong>et”</em> (of <em>“<strong>E</strong>et <strong>A</strong>lle <strong>D</strong>agen <strong>G</strong>rote <strong>B</strong>orden <strong>E</strong>rwtensoep”</em>).</li>
          <li><strong>Basgitaar &amp; contrabas (4 snaren: E – A – D – G):</strong> <em>“<strong>E</strong>en <strong>A</strong>ap <strong>D</strong>ie <strong>G</strong>eeuwt”</em> — een octaaf lager dan de vier laagste gitaarsnaren, gestemd in reine kwarten.</li>
          <li><strong>Viool (4 snaren: G – D – A – E):</strong> <em>“<strong>G</strong>roene <strong>D</strong>raken <strong>A</strong>ten <strong>E</strong>rwtjes”</em> — gestemd in stijgende reine kwinten!</li>
          <li><strong>Altviool &amp; cello (4 snaren: C – G – D – A):</strong> <em>“<strong>C</strong>esar <strong>G</strong>ing <strong>D</strong>oor <strong>A</strong>frika”</em> — stijgende reine kwinten vanaf C.</li>
          <li><strong>Ukelele (G – C – E – A):</strong> <em>“<strong>G</strong>oede <strong>C</strong>lowns <strong>E</strong>ten <strong>A</strong>ltijd”</em> — vanouds op gehoor gecontroleerd met het wijsje <em>“My Dog Has Fleas”</em>! Uitzondering op de regel: de G-snaar is hoog gestemd, de laagste snaar is C.</li>
        </ul>

        <h3>4. Interval-herkenningsliedjes (met live audio)</h3>
        <p>
          Koppel elke interval-sprong aan het begin van een liedje dat je al uit je hoofd kent:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine secunde (1 HT) &amp; Grote secunde (2 HT)</strong>
              <span>• <strong>Kleine secunde:</strong> <em>Jaws (thema)</em> stijgend / <em>Für Elise</em> dalend.<br>• <strong>Grote secunde:</strong> <em>Happy Birthday</em> (noten 2→3) of <em>Vader Jacob</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ k2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine terts (3 HT) &amp; Grote terts (4 HT)</strong>
              <span>• <strong>Kleine terts:</strong> <em>Greensleeves</em> stijgend / <em>Hey Jude</em> dalend.<br>• <strong>Grote terts:</strong> <em>Oh When the Saints</em> stijgend / <em>Summertime</em> dalend.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ g3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwart (5 HT) &amp; Tritonus (6 HT)</strong>
              <span>• <strong>Reine kwart:</strong> <em>Bruidsmars (Here Comes the Bride)</em> of <em>Amazing Grace</em>.<br>• <strong>Tritonus (overm. 4 / verm. 5):</strong> <em>The Simpsons (“The Simp-sons”)</em> of <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwint (7 HT), Grote sext (9 HT) &amp; Rein octaaf (12 HT)</strong>
              <span>• <strong>Reine kwint:</strong> <em>Star Wars (hoofdthema)</em> of <em>Altijd is Kortjakje ziek</em> (van “Altijd” naar “is”).<br>• <strong>Grote sext:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Rein octaaf:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ r5</button>
          </div>
        </div>

        <h3>5. Kerktoonladders, drieklanken &amp; ritme-woorden</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 kerktoonladders op volgorde (witte toetsen C t/m B)</h5>
            <p>
              <strong><u>I</u>onisch – <u>D</u>orisch – <u>F</u>rygisch – <u>L</u>ydisch – <u>M</u>ixolydisch – <u>E</u>olisch – <u>L</u>okrisch</strong><br>
              Zinnetje: <em>“<strong>I</strong>edere <strong>D</strong>ag <strong>F</strong>ietst <strong>L</strong>ukas <strong>M</strong>et <strong>E</strong>en <strong>L</strong>ach”</em>.<br>
              <strong>Herkennen aan de karaktertoon:</strong><br>
              • Majeur + heldere <strong>♯4</strong> = <strong>Lydisch</strong><br>
              • Majeur + bluesy <strong>♭7</strong> = <strong>Mixolydisch</strong><br>
              • Mineur + lichte <strong>♮6</strong> = <strong>Dorisch</strong><br>
              • Mineur + exotische <strong>♭2</strong> = <strong>Frygisch</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ritme-woorden &amp; drieklank-formules</h5>
            <p>
              <strong>Spreek onderverdelingen hardop uit:</strong><br>
              • Kwartnoot (♩): <em>“Taart”</em> / <em>“Stap”</em><br>
              • Achtste paar (♪♪): <em>“Ap-pel”</em> / <em>“Lo-pen”</em><br>
              • Achtste triool (3 per tel): <em>“A-na-nas”</em> / <em>“Ko-ko-noot”</em><br>
              • Vier zestienden (4 per tel): <em>“Cho-co-la-de”</em> / <em>“A-vo-ca-do”</em><br>
              <strong>Drieklank-recept in halve tonen:</strong><br>
              • <strong>Majeur = 4 + 3</strong> • <strong>Mineur = 3 + 4</strong><br>
              • <strong>Verminderd = 3 + 3</strong> • <strong>Overmatig = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Het Nashville-cijfersysteem","subtitle":"Hoe trapcijfers een hele studioband binnen enkele seconden laten transponeren","tag":"Studio & praktijk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraktijk &amp; harmonieleer</span>
        <h2>Het Nashville-cijfersysteem (Nashville Number System)</h2>
        <p class="article-lead">
          Stel je een opnamesessie voor: vijf muzikanten horen een nummer voor de allereerste keer, schrijven in drie minuten een blad vol cijfers als <strong>1 – 5 – 6- – 4</strong> op — en als de zanger roept: <em>“Laten we het een hele toon lager proberen!”</em>, verandert niemand ook maar één cijfer. Dat is de kracht van het <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Hoe is het systeem ontstaan?</h3>
        <p>
          Het systeem ontstond aan het <strong>eind van de jaren 50 in Nashville</strong>, rond de beroemde <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (eind jaren 50):</strong> Als achtergrondzangers van Elvis Presley en talloze countrysterren kregen ze elke dag weer te maken met andere zangers en last-minute toonsoortwisselingen. Om vierstemmige zangpartijen razendsnel aan te passen, begon Neal Matthews akkoordtrappen te noteren als eenvoudige toonladdernummers in plaats van vaste letternamen.
          </li>
          <li>
            <strong>Charlie McCoy &amp; de ritmesectie in de studio (jaren 60):</strong> Mondharmonicavirtuoos en multi-instrumentalist <strong>Charlie McCoy</strong> pakte het idee op en verfijnde het tot een complete schrijftaal voor ritmesecties (gitaar, bas, piano, pedal steel, drums). In strakke studiosessies van drie uur namen de legendarische sessiemuzikanten uit Nashville (het <em>Nashville A-Team</em>) vaak drie of vier nummers per sessie op zonder enige gedrukte bladmuziek.
          </li>
          <li>
            <strong>Van studio-steno naar wereldstandaard:</strong> Omdat één enkel cijferblad direct in alle 12 toonsoorten werkt, verspreidde het systeem zich tot ver buiten de countrymuziek naar pop-, rock-, gospel-, worship- en livebands over de hele wereld.
          </li>
        </ul>

        <h3>2. Hoe werkt het?</h3>
        <p>
          In plaats van vaste akkoordletters (zoals <em>G, C, D, Em</em>) nummer je de <strong>7 trappen van de majeurtoonladder</strong> van <strong>1 tot en met 7</strong>. De toonsoort staat maar één keer bovenaan de pagina (bijv. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — De drie majeurakkoorden (tonica, subdominant, dominant)</strong>
              <span>Worden als gewone cijfers geschreven: in C-majeur zijn dat <strong>C (1)</strong>, <strong>F (4)</strong> en <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — De drie mineurakkoorden</strong>
              <span>Een minteken (<strong>-</strong>) of <strong>m</strong> geeft mineur aan: in C-majeur dus <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> en <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — De verminderde trap (of 5/7)</strong>
              <span>De 7e trap is van nature verminderd (in C-majeur: <strong>B°</strong>). In pop en country gebruiken studio’s in plaats daarvan heel vaak het slash-akkoord in eerste omkering <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Cijfers vs. Romeinse cijfers (I – V – vi – IV)</h4>
          <p>
            Harmonisch betekenen <strong>I – V – vi – IV</strong> en <strong>1 – 5 – 6- – 4</strong> precies hetzelfde. Arabische cijfers winnen het in een drukke studio simpelweg op snelheid — ze zijn vlugger met de hand op te krabbelen en vanaf een schemerige lessenaar direct te onderscheiden (niemand haalt <code>4</code> en <code>6-</code> door elkaar, terwijl handgeschreven <code>iv</code> en <code>vi</code> gevaarlijk veel op elkaar lijken).
          </p>
        </div>

        <h3>3. Belangrijkste notatiesymbolen (studio-steno)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minteken (of m) = mineurakkoord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Slash = akkoord met een andere bastoon</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Onderstreept = 2 akkoorden in één maat (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Ruit = één keer aanslaan &amp; laten doorklinken</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cirkel = verminderde drieklank</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = vooruitgeschoven inzet (syncope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Eén cijfer = één hele maat:</strong> Als er <code>1  4  5  1</code> staat, krijgt elk akkoord een volledige maat (meestal 4 tellen).
          </li>
          <li>
            <strong>Onderstreping = split bar (gedeelde maat):</strong> Twee cijfers samen onderstreept (<u>4 &nbsp; 5</u>) delen één maat (elk 2 tellen).
          </li>
          <li>
            <strong>Mineurnummers in het NNS:</strong> Veel muzikanten in Nashville noteren ook nummers in mineur vanuit de <em>parallelle majeurtoonladder</em>. Een nummer in A-mineur staat dan vaak onder “Key: C” genoteerd als <strong>6- – 4 – 1 – 5</strong>, zodat bekende visuele patronen intact blijven.
          </li>
        </ul>

        <h3>4. Veelvoorkomende studiokleuren &amp; slash-akkoorden</h3>
        <p>
          Naast de 7 diatonische akkoorden kom je deze zes studioklassiekers vrijwel dagelijks tegen in moderne country-, pop- en gospelschema’s (weergegeven in <strong>C-majeur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Eerste omkering met stijgende baslijn</strong>
              <span>Verbindt <strong>1 → 1/3 → 4</strong> (C → C/E → F) vloeiend met een melodieuze baslijn omhoog (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospel- &amp; popvoorhouding (9sus4)</strong>
              <span>Warme, zwevende spanning vlak voor de oplossing naar huis — hét handelsmerk van klassieke pop- en soulballads.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — Leidtoon in de bas naar 1</strong>
              <span>Vervangt in bands vaak de verminderde 7° en zorgt voor klassieke dalende baslijnen zoals <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) — Geleend akkoord uit rock &amp; southern country</strong>
              <span>Geleend uit mixolydisch (<strong>1 – ♭7 – 4 – 1</strong>), wat direct energie en swing geeft.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — De mineur-subdominant</strong>
              <span>De overgang <strong>4 → 4- → 1</strong> (F → Fm → C) zorgt voor bitterzoete, filmische warmte.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-majeur in plaats van Dm) — Tussendominant → 5</strong>
              <span>Zonder minteken genoteerd trekt de grote <strong>2</strong> met veel vaart richting het <strong>5</strong>-akkoord (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Bekijk het live in het interactieve diagram</h4>
          <p>
            In het <strong>Nashville Number System-hulpmiddel</strong> kun je elke van de 12 toonsoorten aantikken en alle trappen direct beluisteren — en gebruik de losse <strong>Capo-vertaler</strong> om klinkende toonsoort, capopositie en akkoordgrepen rechtstreeks om te rekenen:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville-diagram openen</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Capo-vertaler openen</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Waarom komen mijn fouten steeds terug?","subtitle":"Hoe Lauscher terugbrengt wat je door elkaar haalt – en waarom gespreid oefenen zo goed werkt","tag":"Leren & methode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Leren met systeem</span>
        <h2>Je fouten zijn je persoonlijke oefenplan</h2>
        <p class="article-lead">
          Misschien is het je al opgevallen: je dacht net dat een kleine sext een grote sext was, en een paar opgaven later duikt precies die kleine sext weer op. Dat is geen toeval. Lauscher onthoudt wat je door elkaar haalt en blijft het terughalen tot het erin zit – zonder punten, zonder tellers, gewoon op de achtergrond.
        </p>

        <h3>Wat er achter de schermen gebeurt</h3>
        <ul class="article-steps-list">
          <li><strong>Eerst een korte pauze:</strong> Een verward onderdeel komt nooit meteen terug, maar op z’n vroegst 2–3 opgaven later. Zo moet je het echt herkennen in plaats van alleen je laatste antwoord te onthouden.</li>
          <li><strong>Daarna met steeds grotere tussenpozen:</strong> Na het eerste goede antwoord wacht het 5–8 opgaven, daarna 8–11. Elke tussenpoos is iets langer – precies zo komt kennis in je langetermijngeheugen terecht.</li>
          <li><strong>Tot het echt blijft hangen:</strong> Pas na 2 keer in één keer goed geldt het als geleerd. Heb je het vaker door elkaar gehaald, dan zijn er 3 keer nodig.</li>
          <li><strong>Ook de andere kant:</strong> Het antwoord dat je per ongeluk koos, komt ook een keer voorbij. Een verwarring heeft altijd twee kanten – je oefent ze allebei.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Zo kan dat er in één oefenronde uitzien:</strong></div>
          <div>Opgave 4: Je hoort de kleine sext als een grote sext. ✗</div>
          <div>Opgave 7: De kleine sext komt terug – dit keer goed. ✓</div>
          <div>Opgave 8: Ter vergelijking klinkt eenmaal de grote sext.</div>
          <div>Opgave 14: Nog een keer de kleine sext – weer goed. ✓ Geleerd!</div>
        </div>

        <h3>Over meerdere dagen: je gewichten voor zwakke plekken</h3>
        <p>
          Het geheugen voor de lopende oefenronde werkt alleen zolang de app openstaat. Om te voorkomen dat lastige onderdelen na het opnieuw opstarten zomaar verdwijnen, houdt Lauscher ook kleine <strong>gewichten voor zwakke plekken</strong> bij: elke fout verhoogt het gewicht van een onderdeel, elk antwoord dat in één keer goed is verlaagt het. Bij de normale willekeurige selectie worden lastige kandidaten daardoor tot wel vier keer zo vaak gekozen.
        </p>
        <p>
          En omdat vooruitgang echt is, vervagen de gewichten vanzelf: na vier dagen telt een oude fout nog maar half zo zwaar mee. Wat je intussen onder de knie hebt, schuift dus automatisch weer terug naar het normale gemiddelde.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Waar het werkt</h5>
            <p>In elke oefening met vaste antwoorden: intervallen, akkoorden, cadenstrappen, modi, solfège, noten lezen, maatsoorten en frequentiebanden.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Waar bewust niet</h5>
            <p>Toetsen blijven eerlijk willekeurig, en in de modus Alleen luisteren wordt niets beoordeeld. De gewichten staan alleen lokaal op je apparaat en reizen mee als je een back-up van je profiel maakt.</p>
          </div>
        </div>

        <h3>Waarom dit zo goed werkt</h3>
        <ul class="article-steps-list">
          <li><strong>Gespreide herhaling:</strong> Hermann Ebbinghaus beschreef al in de 19e eeuw de vergeetcurve. Sindsdien bevestigt geheugenonderzoek het keer op keer: wat we met groeiende pauzes herhalen, onthouden we veel langer dan wat we in één keer erin stampen.</li>
          <li><strong>Actief ophalen wint van alleen opnieuw luisteren:</strong> Elke herhaling is een kleine test. Actief herinneren versterkt het geheugenspoor meer dan iets alleen maar nog eens horen.</li>
          <li><strong>Daarna op de achtergrond verder luisteren:</strong> Waarschijnlijk werkt de combinatie het best. Zet na het oefenen “Alleen luisteren” aan en laat dezelfde klanken nog een paar minuten klinken terwijl je iets anders doet.</li>
          <li><strong>Contrast scherpt het gehoor:</strong> Vergelijkbare klanken vlak naast elkaar horen leert je oor precies het verschil dat telt.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Luistercheck: een typische verwarring</h4>
          <p>Kleine en grote sext liggen maar één halve toon uit elkaar. Luister naar allebei achter elkaar en let op de klankkleur: zacht en weemoedig – of open en stralend?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Kleine sext</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Grote sext</button>
          </div>
        </div>

        <h3>Zo haal je er het meeste uit</h3>
        <ul class="article-steps-list">
          <li><strong>Klik fouten niet zomaar weg:</strong> Gebruik na een fout antwoord de A/B-vergelijkingsknoppen en luister bewust naar beide klanken.</li>
          <li><strong>Liever kort en vaak:</strong> Meerdere korte sessies verspreid over de week sluiten perfect aan bij de groeiende tussenpozen.</li>
          <li><strong>Luister, gok niet:</strong> Een eerlijke fout helpt meer dan een gelukstreffer – het laat precies zien waar je oor nog oefenstof nodig heeft.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Waarom klinkt dorisch als Santana?","subtitle":"Eén enkele noot maakt het verschil: zo herken je modi aan hun karakteristieke noot","tag":"Modi & klankkleur","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Modi horen</span>
        <h2>Zeven kleuren uit dezelfde zeven tonen</h2>
        <p class="article-lead">
          Speel op een piano alleen de witte toetsen – één keer van C tot C, en één keer van D tot D. Het zijn precies dezelfde tonen, en toch klinkt de ene als een kinderliedje en de andere als Santana's <em>“Oye Como Va”</em>. De reden: als de grondtoon verschuift, verhuist het thuisgevoel mee en komen de halve toonafstanden op andere plekken te liggen. Precies dat geeft elke modus zijn kleur.
        </p>

        <h3>De truc: vergelijk altijd met majeur of mineur</h3>
        <p>
          Niemand leert zeven toonladders op het gehoor uit het hoofd. Geoefende oren stellen in plaats daarvan twee vragen: <strong>Klinkt het grondakkoord als majeur of als mineur?</strong> En daarna: <strong>Welke ene toon wijkt af van normaal majeur of mineur?</strong> Die toon heet de <strong>karakteristieke toon</strong> – het is de hele persoonlijkheid van de modus.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisch = majeur met ♯4</h5>
            <p>De verhoogde kwart tilt majeur los van de grond: zwevend, vol verwondering, filmisch. Typerend voor de filmmuziek van John Williams, de begintune van <em>The Simpsons</em> en Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Vamp I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisch = majeur met ♭7</h5>
            <p>De verlaagde septiem maakt majeur aards, ontspannen en rockachtig – zonder de dwingende leidtoon. Je hoort het in <em>“Sweet Home Alabama”</em>, <em>“Norwegian Wood”</em> en talloze rock- en folkriffs.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Vamp I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisch = mineur met ♮6</h5>
            <p>De grote sext licht mineur op: cool, groovy, een tikje hoopvol. <em>“Oye Como Va”</em>, <em>“So What”</em> van Miles Davis en <em>“Scarborough Fair”</em> drijven erop.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Vamp i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisch = mineur met ♭2</h5>
            <p>De verlaagde secunde direct boven de grondtoon klinkt duister, Spaans en dreigend – flamenco en metalriffs zijn er dol op.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karakteristieke wending</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Vamp i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Buren met maar één verschil</h3>
        <p>De meeste verwarringen ontstaan tussen twee modi die maar in één enkele toon verschillen. Luister direct na elkaar naar de paren, telkens vanaf grondtoon C:</p>
        <p><strong>Ionisch ↔ Lydisch:</strong> alleen de kwart (F of F♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ionisch</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisch</button>
        </div>
        <p><strong>Ionisch ↔ Mixolydisch:</strong> alleen de septiem (B of B♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ionisch</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolydisch</button>
        </div>
        <p><strong>Eolisch ↔ Dorisch:</strong> alleen de sext (A♭ of A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisch</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisch</button>
        </div>
        <p><strong>Eolisch ↔ Frygisch:</strong> alleen de secunde (D of D♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisch</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisch</button>
        </div>

        <h3>Van helder naar donker</h3>
        <p>
          Zet je de zeven modi op volgorde van hoeveel tonen er verlaagd zijn ten opzichte van lydisch, dan ontstaat een ladder van de helderste naar de donkerste klank: <strong>Lydisch → Ionisch → Mixolydisch → Dorisch → Eolisch → Frygisch → Lokrisch</strong>. Elke stap naar rechts verlaagt precies één toon. Lokrisch staat helemaal onderaan: door de verminderde kwint heeft het geen stabiel grondakkoord en komt het bijna alleen voor in metal en jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Naar het naslagwerk Modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips voor het oefenen met modi</h4>
          <ul class="article-steps-list">
            <li><strong>Kies eerst majeur of mineur:</strong> De terts boven de grondtoon halveert de keuzes meteen.</li>
            <li><strong>Zet de grondtoon-drone aan:</strong> Boven een liggende grondtoon hoor je elke wrijving van de karakteristieke toon veel duidelijker.</li>
            <li><strong>Neurie de grondtoon mee:</strong> Let op welke toon “vreemd, maar mooi” aanvoelt. Dat is bijna altijd de karakteristieke toon.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Body, rand & lucht","subtitle":"Hoe geluidstechnici over frequenties praten – en wat de frequentiebanden in de productie-oefeningen betekenen","tag":"Productie & Mixing","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frequenties horen</span>
        <h2>Een kaart van 20 Hz tot 20 kHz</h2>
        <p class="article-lead">
          In de studio zegt bijna niemand: “Doe er alsjeblieft 3 dB bij op 2,5 kHz.” In plaats daarvan hoor je: “De gitaar heeft meer randje nodig”, “De mix is modderig” of “Geef de zang wat lucht”. Achter die beelden zitten vrij nauwkeurige frequentiegebieden. Als je die eenmaal kent, worden mixtips meteen duidelijk – en plaats je de banden sneller in de productie-oefeningen.
        </p>

        <p>
          Onze oren horen grofweg van 20 Hz tot 20 kHz, en de bovengrens zakt naarmate je ouder wordt. Omdat we toonhoogte in verhoudingen waarnemen en niet lineair, is elke verdubbeling van de frequentie één octaaf: 63 → 125 → 250 → 500 Hz zijn voor je oor gelijke stappen, ook al maken de getallen steeds grotere sprongen.
        </p>

        <div class="article-highlight-box">
          <h4>Luistercheck: eenmaal dwars door het spectrum</h4>
          <p>Een sinustoon stijgt in grote stappen van 63 Hz naar 12 kHz. Voor het uiterste laag en hoog heb je een goede koptelefoon nodig – telefoonspeakers geven die randen nauwelijks weer. Begin alsjeblieft zacht!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinussweep 63 Hz → 12 kHz</button>
        </div>

        <h3>De banden en hun bijnamen</h3>
        <p>Elke knop speelt roze ruis af, eerst vlak en daarna met een flinke boost in die band – precies zoals in de EQ-oefening. Let op wat er verandert en bedenk er je eigen woord voor.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Laag: fundament &amp; punch</h5>
            <p>Hier zitten de kickdrum, de bas en de grondtonen van lage instrumenten. Subbas voel je meer in je lichaam dan dat je het hoort. Te veel: dreunend, rommelend. Te weinig: dun en slap.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Laag-midden: warmte of modder</h5>
            <p>Bijna elk instrument heeft hier energie, dus dit gebied stapelt zich snel op. Een beetje klinkt warm en vol, te veel klinkt modderig of doosachtig. Hier wordt in mixen het vaakst weggehaald.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Midden: body &amp; kern</h5>
            <p>Het hart van gitaar, piano en stem. Te veel klinkt nasaal, blikkerig of als een telefoon, te weinig klinkt hol. Dit bepaalt of een instrument herkenbaar blijft.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presentie: randje &amp; helderheid</h5>
            <p>Hier zijn onze oren het gevoeligst. Een kleine boost haalt zang en gitaar naar voren en maakt medeklinkers duidelijk. Te veel wordt al snel scherp, agressief en vermoeiend.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hoog: sprankeling &amp; lucht</h5>
            <p>Rond 6–8 kHz zitten de S-klanken en bekkens (te veel: scherp en sissend), daarboven zit de sprankeling en de “lucht” die een mix open en rijk laat klinken.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Waarom woorden in plaats van getallen?</h3>
        <p>
          Getallen zijn precies, woorden beschrijven wat je hoort. En elk frequentiegetal is eigenlijk een gebied: een brede EQ (zoals in niveau 1 van de EQ-oefening) werkt over bijna een octaaf, een chirurgische EQ (niveau 3) maar op een smal strookje. Een woord als “randje” duidt dus op een gebied, niet op een exact punt.
        </p>
        <div class="k-song-ref">
          <strong>Pro-truc “boost &amp; sweep”:</strong> Technici zetten een smalle band flink omhoog en schuiven die langzaam door het spectrum tot het probleem eruit springt. Precies daar snijden ze hem weg. De EQ-oefening traint dit soort luisteren.
        </div>

        <h3>Bescherm je oren</h3>
        <p>
          Frequentietraining werkt het best op laag volume. Als het hard staat, komen laag en hoog sterker naar voren en raken je oren snel vermoeid. Zet het volume zo dat je er nog gewoon een gesprek naast kunt voeren, en neem na 20–30 minuten even pauze.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Naar het naslagwerk Productie →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Waarom is de piano opzettelijk ontstemd?","subtitle":"Reine en gelijkzwevende stemming, het komma van Pythagoras en wat “Sweetened” in het stemapparaat betekent","tag":"Stemming & Akoestiek","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemming &amp; akoestiek</span>
        <h2>Een compromis dat je elke dag hoort</h2>
        <p class="article-lead">
          Strikt genomen is een pas gestemde piano in bijna elk interval een klein beetje ontstemd – en dat is helemaal met opzet. Alleen zo kun je op hetzelfde klavier in alle 24 majeur- en mineurtoonsoorten spelen. Daarachter schuilt een rekenprobleem dat musici al meer dan 2.000 jaar bezighoudt.
        </p>

        <h3>Reine intervallen: eenvoudige getalsverhoudingen</h3>
        <p>
          Wanneer twee tonen bijzonder rustig samen klinken, staan hun frequenties in een eenvoudige verhouding: octaaf <strong>2 : 1</strong>, kwint <strong>3 : 2</strong>, grote terts <strong>5 : 4</strong>. Hun boventonen vallen dan precies samen en er ontstaat geen zweving.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Naar het artikel “Consonantie &amp; dissonantie” →</button>
        </div>

        <h3>Het probleem: twaalf kwinten komen niet uit</h3>
        <p>
          Stapel twaalf reine kwinten op elkaar (C – G – D – A – E – …) en je komt weer uit bij C, zeven octaven hoger. In theorie dan. In werkelijkheid is die toren van kwinten een klein beetje te hoog: (3/2)¹² is ongeveer 129,75, maar zeven octaven zijn precies 2⁷ = 128. Dit verschil van ongeveer 23,5 cent – bijna een kwart van een halve toon – heet het <strong>komma van Pythagoras</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: het komma</h4>
          <p>Eerst de gewone C, daarna allebei tegelijk: de C aan het eind van twaalf reine kwinten (teruggebracht naar het beginoctaaf) samen met het origineel. Het golven is het verschil dat ergens in het systeem moet verdwijnen.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Originele C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kwinten-C + originele C</button>
          </div>
        </div>

        <h3>De oplossing: alle halve tonen even groot</h3>
        <p>De <strong>gelijkzwevende stemming</strong> verdeelt het komma eerlijk over alle twaalf kwinten. Elke halve toon is precies even groot (100 cent). De gevolgen:</p>
        <ul class="article-steps-list">
          <li><strong>Kwinten:</strong> iets minder dan 2 cent te klein – vrijwel rein. Je hoort hoogstens een langzame zweving.</li>
          <li><strong>Grote tertsen:</strong> ongeveer 14 cent te groot. Wie goed luistert, hoort een snelle trilling in de klank.</li>
          <li><strong>Daar staat tegenover:</strong> elke toonsoort klinkt even goed, en moduleren of transponeren kan onbeperkt.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Luistercheck: rein tegenover gelijkzwevend</h4>
          <p>Let op het snelle fladderen bij de gelijkzwevende terts – bij de reine terts staat de klank stil. Bij de kwinten is het verschil veel kleiner.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Reine grote terts (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Gelijkzwevende grote terts</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Reine kwint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Gelijkzwevende kwint</button>
          </div>
        </div>

        <h3>Een blik in de geschiedenis</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoreïsch (middeleeuwen)</h5>
            <p>Reine kwinten, maar heel scherpe tertsen – passend bij muziek die vooral op kwinten en octaven was gebouwd.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Middentoonstemming (renaissance &amp; vroege barok)</h5>
            <p>Reine grote tertsen, maar één onbruikbare “wolfskwint”. Ver weg gelegen toonsoorten klonken vals en werden vermeden.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Welgetempereerd &amp; gelijkzwevend</h5>
            <p>Bachs <em>Das wohltemperierte Klavier</em> (1722) liet zien dat je in alle 24 toonsoorten kunt spelen – nog wel met lichte kleurverschillen. De volledig gelijkzwevende stemming zette zich in de 19e eeuw door en is tegenwoordig de standaard.</p>
          </div>
        </div>

        <h3>Wat het stemapparaat ermee te maken heeft</h3>
        <ul class="article-steps-list">
          <li><strong>Gelijkzwevend:</strong> de standaardinstelling. Elke snaar wordt op zijn gelijkzwevende toonhoogte gestemd.</li>
          <li><strong>Sweetened (gitaar, onder “Intonatie”):</strong> De frets zijn gelijkzwevend geplaatst, maar bij het indrukken trekken snaarspanning en vingerdruk veel tonen iets te hoog. De Sweetened-stemming stemt de meeste snaren daarom 0,5 tot ruim 2 cent lager, met de B-snaar als referentie. Open akkoorden in de eerste positie klinken daardoor ronder.</li>
          <li><strong>Railsback (piano, onder “Spreiding”):</strong> Pianosnaren zijn stug, waardoor hun boventonen iets te hoog liggen. Pianostemmers spreiden daarom de octaven: de bas lager, de discant hoger – aan de uiteinden tot wel 30 cent. De curve is vernoemd naar de natuurkundige O. L. Railsback.</li>
          <li><strong>Kamertoon:</strong> 440 Hz voor de A is de internationale standaard. Veel orkesten stemmen iets hoger op 442 of 443 Hz, barokensembles vaak lager op 415 Hz. In het stemapparaat stel je de waarde in met de A-regelaar.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Stemapparaat openen →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Jazzvoicings horen","subtitle":"Hoe terts en septiem de klank bepalen en wanneer de kwint telt","tag":"Jazzharmonie","render":() => `
      <div class="article-body">
        <h2>Eén akkoord, twee liggingen</h2>
        <p class="article-lead">Een ligging (voicing) is de manier waarop de akkoordtonen over de stemmen zijn verdeeld. Luister twee keer naar C7. De grondtoon C blijft in de bas. Welke toon schuift omhoog?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 nauwe ligging</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 wijde ligging</button>
          <p>De terts E springt een octaaf omhoog. Nu ligt de kleine septiem onder de terts. Deze noot heet internationaal B♭ (Bes) en in de Duitse notatie B.</p>
        </div>
        <h3>Wat je kunt weglaten</h3>
        <p>Beide voorbeelden laten de kwint G weg. Boven de C hoor je aan de grote terts en de kleine septiem al dat het om C7 gaat. Verhoog je de septiem met een halve toon, dan ontstaat Cmaj7. Voeg je de grote none D toe, dan krijg je Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 zonder kwint</button>
        <h3>Wanneer één halve toon het verschil maakt</h3>
        <p>De volgende twee akkoorden hebben dezelfde grondtoon, kleine terts en kleine septiem. Let op de kwint G tussen de andere tonen. In het tweede voorbeeld zakt die een halve toon.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Pas die verminderde kwint maakt het halfverminderde akkoord hoorbaar.</p>
        </div>
        <p>Oefen maj9, 7♭9 en 7♯9 ook bij “Akkoorden (Gelijktijdig)” op niveau 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Jazzprogressies horen","subtitle":"Van ii–V–I naar turnarounds en tritonussubstitutie","tag":"Jazzharmonie","render":() => `
      <div class="article-body">
        <h2>Twee wegen naar C-majeur</h2>
        <p class="article-lead">Luister naar de bas. Begint die op D of F? Beide progressies leiden via G7 terug naar de tonica Cmaj7. Hier hoor je de progressies meteen. In de oefening klinkt eerst de tonica ter oriëntatie.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 staat op de tweede trap. De verbinding ii7–V7–Imaj7 heet kortweg ii–V–I. De F uit Dm7 blijft in G7 liggen en zakt daarna een halve toon naar E. In het tweede voorbeeld begint de bas op de vierde trap.</p>
        </div>
        <h3>In mineur</h3>
        <p>Boven D hoor je nu F, As en C. De verminderde kwint As maakt van Dm7 een halfverminderd akkoord (iiø7). Vergelijk het met Fm7 (iv7). G7 lost hier op in een eenvoudige c-mineurdrieklank.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Een turnaround leidt terug naar het begin</h3>
        <p>Luister twee keer achter elkaar naar de progressie. Het open einde op G7 trekt weer naar Cmaj7. In het tweede voorbeeld stijgt de terts van Am7 van C naar Cis. Zo wordt vi7 de tussendominant A7 (VI7), die naar Dm7 stuwt.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitutie</h3>
        <p>Vervang G7 door D♭7 (♭II7). De grondtonen G en Des liggen een tritonus uit elkaar. Terts en septiem van G7, B en F, blijven in de klank behouden. In D♭7 wordt de B als Ces geschreven. Terts en septiem wisselen van rol. De bas daalt in twee halve tonen van D via Des naar C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfrasering en swing","subtitle":"Akkoordtonen, chromatische naderingen, syncopen en rechte vs. geswingde achtsten","tag":"Jazz & melodie","render":() => `
      <div class="article-body">
        <h2>Akkoordtonen en doeltonen</h2>
        <p class="article-lead">Een jazzmelodie zwerft zelden willekeurig door de toonladder. Ze richt zich op hoorbare ankerpunten in het akkoord – vooral de terts en de septiem. Wanneer een motief over Cmaj7 landt op de grote septiem B, hoor je meteen die onmiskenbare jazzklank.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motief over Cmaj7 (doeltoon B)</button>
          <p>Richt je bij het luisteren eerst op de eerste noot en let erop op welke akkoordtoon de frase rust.</p>
        </div>
        <h3>Chromatische benaderingstonen en syncopen</h3>
        <p>Om een doeltoon met extra spanning te bereiken, wordt er vaak een laddervreemde noot een halve toon ernaast vlak voor geplaatst – bijvoorbeeld Fis naar G, of Es naar E. Tegelijkertijd leggen jazzfrasen graag accenten op lichte maatdelen (“en”-tellen) en binden ze die over de volgende tel heen. Zulke syncopen geven de melodie voorwaartse stuwkracht.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Syncope en chromatische benadering</button>
        <h3>Frasering over ii–V–I</h3>
        <p>In de verbinding Dm7 – G7 – Cmaj7 sluiten de guide tones (terts en septiem) met een halve toon op elkaar aan: F (de septiem van G7) lost soepel op naar E (de terts van Cmaj7). Als je tijdens het dictee de akkoordwisselingen volgt, zijn die doeltonen veel makkelijker te horen.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rechte frase over ii–V–I</button>
        <h3>Rechte vs. geswingde achtsten — zelfde notatie, ander gevoel</h3>
        <p>In jazznotatie worden geswingde achtste noten bijna altijd genoteerd als gewone, rechte achtsten. Het kenmerkende lang–kort-gevoel ontstaat tijdens het spelen binnen elke tel, terwijl rusten, overbindingen, maatstrepen en de harmonische begeleiding strak in de maat blijven.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Dezelfde frase: recht</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Dezelfde frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Geswingde melodie alleen</button>
          <p><strong>Praktijktip:</strong> De hier gebruikte verhouding 2:1 (zoals een triool van een kwartnoot en een achtste) is een vereenvoudigd oefenmodel voor gehoortraining. In echte jazz is swing nooit een star raster — afhankelijk van tempo, stijl en frasering kan het lichter, dieper of rechter aanvoelen. Bij een dictee noteer je in beide gevallen precies dezelfde achtste noten.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmoniek: Is Fis hetzelfde als Ges?","subtitle":"Eén toets, twee namen: waarom de schrijfwijze verraadt waar een noot naartoe wil","tag":"Harmonie & Notatie","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie &amp; notatie</span>
        <h2>Eén toets, twee namen</h2>
        <p class="article-lead">
          Op de piano zit er tussen F en G maar één zwarte toets. De ene keer heet hij Fis, de andere keer Ges. Tonen die hetzelfde klinken maar verschillend worden geschreven, heten <strong>enharmonisch gelijk</strong>. Als je de ene naam vervangt door de andere, heet dat een <strong>enharmonische verwisseling</strong>.
        </p>

        <h3>Deze tonen delen een toets</h3>
        <ul class="article-steps-list">
          <li><strong>Zwarte toetsen:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = Bes. In het Duits heet Bes (B♭) gewoon B.</li>
          <li><strong>Witte toetsen:</strong> Eis = F, Fes = E, Bis = C, Ces = B. Ook witte toetsen kunnen dus een voorteken krijgen.</li>
          <li><strong>Dubbele voortekens:</strong> Fisis (F met dubbelkruis) = G, Beses (B met dubbelmol) = A.</li>
        </ul>

        <h3>Waarom één naam niet genoeg is</h3>
        <p>
          Majeur- en mineurtoonladders gebruiken elke stamtoon precies één keer. Daarom spel je D-majeur als D – E – <strong>Fis</strong> – G – A – B – Cis. Met Ges zouden er twee verschillende G’s in de toonladder staan en helemaal geen F. In Des-majeur is het precies andersom: Des – Es – F – <strong>Ges</strong> – As – Bes – C. Hier zou Fis de volgorde verstoren.
        </p>
        <p>
          Hetzelfde geldt voor akkoorden. Drieklanken zijn opgebouwd uit tertsen, dus uit elke tweede stamtoon. c-mineur schrijf je als C – Es – G. C – Dis – G klinkt op de piano hetzelfde, maar ziet er niet meer uit als een drieklank.
        </p>

        <h3>De schrijfwijze laat de richting zien</h3>
        <p>
          Een kruis wijst vaak omhoog, een mol vaak omlaag: Gis neigt naar A, As naar G. Luister eerst naar de toets alleen en daarna in twee verschillende omgevingen.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: Gis of As?</h4>
          <p>Het middelste akkoord bevat beide keren dezelfde toets. In a-mineur is het de terts van E7 en trekt hij als leidtoon omhoog naar A. In C-majeur is het de terts van f-mineur en zakt hij omlaag naar G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Alleen de toon</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Als Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Als As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Ook intervallen veranderen daardoor van naam. F – As is een <strong>kleine terts</strong>, F – Gis een <strong>overmatige secunde</strong>. Allebei beslaan ze drie halve tonen. Je gehoor beslist op basis van de context, en het notenschrift legt die keuze vast.
        </p>

        <h3>Eén tritonus, twee bestemmingen</h3>
        <p>
          Bij de tritonus wordt het extra spannend. De toetsen B en F zitten in G7 en, geschreven als Ces en F, ook in Des7. Beide akkoorden delen dus hun meest spanningsvolle kern en lossen toch op naar heel verschillende toonsoorten.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: dezelfde spanning, twee oplossingen</h4>
          <p>B – F is een verminderde kwint en trekt samen naar C – E. Ces – F is een overmatige kwart en opent zich naar Bes – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Alleen de tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Componisten gebruiken zulke dubbelzinnigheden om verrassend naar verre toonsoorten over te stappen. Dat heet <strong>enharmonische modulatie</strong>. In de jazz vervangt men G7 vaak direct door Des7, de zogenoemde <strong>tritonussubstitutie</strong>.
        </p>

        <h3>Ook toonsoorten hebben dubbelgangers</h3>
        <p>
          Fis-majeur (6 ♯) en Ges-majeur (6 ♭) gebruiken dezelfde pianotoetsen en komen elkaar onderaan de kwintencirkel tegen. Bij andere paren wint meestal de schrijfwijze met de minste voortekens: Des-majeur (5 ♭) in plaats van Cis-majeur (7 ♯), B-majeur (5 ♯) in plaats van Ces-majeur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Naar de kwintencirkel →</button>
        </div>

        <h3>Klinkt het echt altijd hetzelfde?</h3>
        <p>
          Op een piano en keyboard wel, want de gelijkzwevende stemming maakt alle halve tonen precies even groot. In de reine stemming niet: stapel je vanaf C twee reine grote tertsen op elkaar, dan kom je uit op een Gis. De As ligt één reine grote terts onder de bovenste C en is ongeveer 41 cent hoger, dus bijna de helft van een halve toon.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: reine Gis tegen reine As</h4>
          <p>Vergelijk eerst de afzonderlijke tonen. Samen wrijven ze duidelijk.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Reine Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Reine As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Beide samen</button>
          </div>
        </div>
        <p>
          Sommige orgels en klavecimbels uit de renaissance en barok hadden daarom gedeelde zwarte toetsen. Wie zingt of een strijkinstrument bespeelt, past de toonhoogte vandaag de dag nog steeds aan de context aan. In melodieën schuift een leidtoon zoals Gis daardoor vaak nog dichter naar zijn doel toe en komt zo hoger uit dan As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Naar het artikel over stemming →</button>
        </div>

        <h3>Zo vind je de juiste schrijfwijze</h3>
        <ul class="article-steps-list">
          <li><strong>Controleer de toonsoort:</strong> Hoort de toon bij de toonladder, gebruik dan het bijbehorende voorteken.</li>
          <li><strong>Controleer het akkoord:</strong> Schrijf drieklanken en septiemakkoorden zo dat ze zijn opgebouwd uit tertsen.</li>
          <li><strong>Controleer de richting:</strong> Chromatische doorgangstonen schrijf je stijgend meestal met ♯ (F – Fis – G) en dalend meestal met ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Voortekens op de notenbalk bekijken →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Klopt deze tab?","subtitle":"In vijf stappen op het gehoor controleren of de cijfers kloppen","tag":"Praktijk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktijk</span>
        <h2>Klopt deze tab?</h2>
        <p class="article-lead">Tabs op internet worden vaak door fans op het gehoor uitgeschreven. Sommige zijn heel nauwkeurig, in andere staan verkeerde cijfers. Met vijf stappen ontdek je of je op een tab kunt vertrouwen.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Ons voorbeeld</h4>
          <p>Zo staat de riff in de tab. Gespeeld klinkt één plek anders. Vind je die voordat je verder leest?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zoals in de tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespeeld</span></button>
          </div>
        </div>

        <h3>1. Stemming en capo controleren</h3>
        <p>Kijk eerst bovenaan de tab. Daar staan meestal de stemming en de fret van de capodaster. Klinkt bij jou <strong>alles evenveel</strong> te hoog of te laag, dan kloppen de cijfers waarschijnlijk wel en ontbreekt alleen de capo of stemming.</p>
        <div class="article-highlight-box tab-example">
          <h4>Zelfde grepen, met en zonder capo</h4>
          <p>Met een capo op fret 2 klinkt de hele riff een hele toon hoger.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zonder capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo op fret 2</span></button>
          </div>
        </div>

        <h3>2. Eerste noot vergelijken</h3>
        <p>Speel alleen de eerste noot en zing hem na. Luister daarna naar het begin van de opname. Is het dezelfde noot? Pas als het begin klopt, heeft de rest zin.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Eerste noot</span></button>
        </div>

        <h3>3. De melodie volgen</h3>
        <p>Neurie de melodie en volg de tab met je vinger. Gaat je vinger naar een hogere snaar of een hogere fret, dan gaat de melodie meestal omhoog. Let op bij een snaarwissel: fret 5 op de A-snaar klinkt precies hetzelfde als de open D-snaar.</p>

        <h3>4. Ritme meetikken</h3>
        <p>In veel tabs op internet ontbreekt het ritme. Tik mee met de opname en zeg de cijfers erbij. Zo merk je welke noten kort zijn.</p>
        <div class="article-highlight-box tab-example">
          <h4>Zelfde cijfers, ander ritme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Onze riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Ander ritme</span></button>
          </div>
        </div>

        <h3>5. Verdachte plekken één voor één controleren</h3>
        <p>Klinkt iets vals, speel dan alleen die noot en de noot ervoor. Probeer daarna een fret hoger en een fret lager. Vaak is het maar één fret of de snaar ernaast.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>De oplossing</h4>
          <p>De derde noot klopte niet: in de tab stond fret 2 op de A-snaar, maar er wordt fret 3 gespeeld.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zoals in de tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespeeld</span></button>
          </div>
        </div>

        <h3>Ook jouw vingerzetting mag anders zijn</h3>
        <p>Dezelfde noot kun je vaak op meerdere plekken spelen. Pakt iemand in een video een andere plek dan in de tab staat, dan kunnen beide alsnog kloppen. Wat je hoort geeft de doorslag.</p>

        <div class="article-highlight-box">
          <h4>Tabs zijn ouder dan je denkt</h4>
          <p>Al meer dan 500 jaar geleden schreven luitspelers in tabulatuur. In 1507 verschenen in Venetië de eerste gedrukte luitboeken, van Francesco Spinacino. In Italië stond de hoogste snaar toen meestal <strong>onderaan</strong>. In Frankrijk gebruikte men <strong>letters</strong> in plaats van cijfers: a voor de open snaar, b voor fret 1. De Spanjaard Luis de Milán schreef in 1536 cijfers en zette de hoogste snaar bovenaan, net als nu.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Theorie: Tabulatuur →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: van akkoordenblad naar song","subtitle":"Waarom bas links en drieklank rechts nog niet als de song klinken","tag":"Pianopraktijk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktijk</span>
        <h2>Van akkoordenblad naar song</h2>
        <p class="article-lead">Je kent de akkoorden. Links speel je de bas, rechts de drieklank, en toch klinkt het niet als de song. Dat ligt niet aan je grepen. Op het akkoordenblad ontbreekt het meeste van wat je op de opname hoort.</p>
        <p>Wat ontbreekt, is de weg van de bas, de ligging van de tonen, het ritme, de fills en de opbouw. Hier komen ze er een voor een bij, laag voor laag, steeds met dezelfde vier akkoorden.</p>
        <div class="article-highlight-box comping-example">
          <h4>Beide keren staat er C, G, Am, F op het blad</h4>
          <p>Luister eerst naar beide versies. In het schema is elke rij een toets, van hoog naar laag, en de blokjes laten zien wanneer die klinkt. Tik op een akkoord om alleen die maat te horen.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Zoals op het blad</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Zoals in de song</span></button>
          </div>
        </div>
        <h3>1. Eerst luisteren: wie speelt wat?</h3>
        <p>Op de opname speelt meestal een hele band, jij hebt twee handen. Speel dus niet alles na, maar vertaal het belangrijkste.</p>
        <ul class="article-steps-list">
          <li><strong>Bas en basdrum</strong> worden je linkerhand.</li>
          <li><strong>Snare of handgeklap</strong> worden accenten rechts, meestal op 2 en 4.</li>
          <li><strong>Hi-hat of gitaar</strong> worden zachte tonen ertussen, vaak met de duim.</li>
          <li><strong>Strijkers en pads</strong> worden liggende tonen en pedaal.</li>
          <li><strong>De riff die iedereen herkent</strong> komt bovenaan in je rechterhand.</li>
          <li><strong>De zang</strong> speel je niet mee. Je geeft die de ruimte.</li>
        </ul>
        <p>Luister drie keer naar het refrein: één keer alleen naar de bas, één keer alleen naar de drums en één keer naar wat je zou meeneuriën. Kies daaruit <strong>één baslijn, één ritme en één herkenningsteken</strong>. Meer heb je zelden nodig.</p>
        <h3>2. Links: de bas wil ergens heen</h3>
        <p>Zet je alleen de grondtoon op de 1, dan staan er vier losse akkoorden naast elkaar. In een song speelt de bas een lijn die ze verbindt. Daar zijn drie manieren voor:</p>
        <ul class="article-steps-list">
          <li><strong>Neem het ritme van de basdrum over.</strong> Heel gebruikelijk is 1, “2 en”, 3.</li>
          <li><strong>Loop in stappen in plaats van te springen.</strong> Neem bij het G-akkoord de B in de bas, dan loopt de lijn C, B, A. Op het blad heet dat G/B.</li>
          <li><strong>Speel vlak voor de wissel een verbindende toon.</strong> Hier leidt een G van A naar F en later van F terug naar C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Van grondtoon naar lijn</h4>
          <p>Rechts blijft alles gelijk. Alleen de linkerhand verandert.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Alleen grondtonen</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Baslijn</span></button>
          </div>
        </div>
        <h3>3. Rechts: klank in plaats van drieklank</h3>
        <p>In popsongs hoor je de kale drieklank minder vaak dan het blad doet vermoeden. Drie dingen maken het verschil:</p>
        <ul class="article-steps-list">
          <li><strong>Eén toon blijft liggen.</strong> De G past hier bij alle vier de akkoorden. Am wordt daardoor Am7, en zonder zijn terts A klinkt de F open en wijd (Fsus2).</li>
          <li><strong>Dubbele tonen vallen weg.</strong> Ligt de B al in de bas, dan heb je die rechts niet nog eens nodig.</li>
          <li><strong>De bovenste toon telt het meest.</strong> Je hoort hem als een kleine melodie, hier C, D, C, C. Botst hij met de zang, zoek dan een andere ligging.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Drieklank of open klank?</h4>
          <p>De baslijn is dezelfde. Rechts beweegt alleen nog wat moet bewegen.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Drieklanken</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Open klank</span></button>
          </div>
        </div>
        <h3>4. Beide handen spelen één groove</h3>
        <p>Hier loopt het vaak het meest vast. Velen oefenen rechts en links apart en zetten ze daarna samen. Maar de groove ontstaat pas <strong>tussen</strong> de handen. Verdeel daarom je rechterhand: de bovenste tonen komen op de tellen, de duim speelt er zacht tussen. Samen met de bas geeft dat doorlopende achtsten, zoals bij een hi-hat.</p>
        <p>Tik het eerst op tafel en zeg erbij: “samen, duim, boven, samen, samen, duim, boven, duim”. Pas als dat soepel loopt, komen de toetsen erbij.</p>
        <div class="article-highlight-box comping-example">
          <h4>Aangehouden of in de groove?</h4>
          <p>Dezelfde tonen, alleen anders over de maat verdeeld.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Akkoorden aangehouden</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Met groove</span></button>
          </div>
        </div>
        <h3>5. Het akkoord komt eerder dan je denkt</h3>
        <p>In veel popsongs wisselt het akkoord niet op de 1, maar al op “4 en”. De bas komt toch op de 1. Die kleine verschuiving geeft vaart, en zonder klinkt een song al snel braaf. In het schema laat het gestippelde kader een toon zien die nog doorklinkt uit de vorige maat.</p>
        <div class="article-highlight-box comping-example">
          <h4>Op de 1 of vervroegd?</h4>
          <p>Let op de overgang tussen de maten. Oefen het vervroegen eerst op één plek, bijvoorbeeld vóór de F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Wissel op de 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Vervroegd</span></button>
          </div>
        </div>
        <h3>6. In de gaten spelen</h3>
        <p>Als er niemand zingt, mag de piano antwoorden. Drie tot vijf tonen zijn genoeg, en de laatste leidt naar het volgende akkoord. In C-majeur passen <strong>C, D, E, G en A</strong> over alle vier de akkoorden. Heeft de song een bekende riff, neem die dan in plaats van een eigen fill. Daaraan hoor je sneller welke song het is dan aan welk mooi akkoord ook.</p>
        <div class="article-highlight-box comping-example">
          <h4>De vierde maat antwoordt</h4>
          <p>Het schema toont de maat met de fill.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Zonder fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Met fill</span></button>
          </div>
        </div>
        <h3>7. Couplet en refrein zijn niet hetzelfde</h3>
        <p>Vaak komen de hele song dezelfde paar akkoorden terug. Dat er toch iets gebeurt, ligt aan vier regelaars: hoeveel tonen, hoe hoog, hoe luid en hoe beweeglijk de bas is.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> de riff of alleen de bovenste tonen.</li>
          <li><strong>Couplet:</strong> lange bas, weinig tonen, veel ruimte voor de tekst.</li>
          <li><strong>Voor het refrein:</strong> de groove begint en wordt luider. Of je laat één tel stilte.</li>
          <li><strong>Refrein:</strong> octaven links (losse bastonen als je hand klein is), volle akkoorden rechts, accenten op 2 en 4.</li>
          <li><strong>Laatste couplet of bridge:</strong> nog één keer bijna niets. Dan komt het laatste refrein echt binnen.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Vier maten couplet, vier maten refrein</h4>
          <p>Beide delen hebben dezelfde akkoorden en hetzelfde tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Couplet, dan refrein</span></button>
          </div>
        </div>
        <h3>8. Welk type is jouw song?</h3>
        <p>Niet elke song wiegt in achtsten. De baslijn en de ligging neem je mee, alleen het ritme verandert. De genoemde songs staan voor een manier van spelen. De voorbeelden zijn eigen kleine patronen.</p>
        <div class="article-highlight-box comping-example">
          <h4>Gebroken zestienden</h4>
          <p>Je hoort een gelijkmatig parelen, zoals in “Someone Like You” van Adele. Rechts wissel je tussen onder, boven, midden, boven, links ligt een lange bas. Alleen de eerste toon van elk groepje van vier krijgt een accent.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Gebroken zestienden</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Drie, drie, twee</h4>
          <p>Je hoort een rondgaand patroon dat tegen de maat in trekt, zoals in “Clocks” van Coldplay. Verdeel acht achtsten in 3 + 3 + 2 en geef telkens de bovenste toon een accent. Je voet tikt gewoon gelijkmatige kwarten.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Drie, drie, twee</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade in zes achtste</h4>
          <p>Je kunt “1 2 3 4 5 6” meetellen en wiegt op 1 en 4, zoals in “Hallelujah” van Leonard Cohen. Links komt de bas op 1 en 4, rechts loopt het akkoord omhoog en weer omlaag.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade in zes achtste</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitaarsong</h4>
          <p>In het origineel speelt vooral een gitaar. Neem het slagpatroon over in plaats van drieklanken aan te houden. Heel gangbaar is “neer, neer op, op neer op”: rechts op 1, 2, “2 en”, “3 en”, 4, “4 en”. Op de 3 ontbreekt de slag, daar springt de linkerhand in.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitaarsong</span></button>
          </div>
        </div>
        <h3>Zo pak je een nieuwe song aan</h3>
        <ol class="article-steps-list">
          <li><strong>Luisteren:</strong> drie keer het refrein, zoals hierboven. Noteer op het blad waar de bas speelt en of het akkoord op de 1 of eerder wisselt.</li>
          <li><strong>Bas:</strong> speel alleen de baslijn en neurie de melodie erbij.</li>
          <li><strong>Ligging:</strong> zoek de toon die kan blijven liggen en schrijf de bovenste tonen op.</li>
          <li><strong>Groove:</strong> oefen hem met maar twee akkoorden in een kringetje, langzaam, tot je erbij kunt praten.</li>
          <li><strong>Song:</strong> speel alles in één keer door. Dun daarna het couplet uit en voeg als laatste riff en fills toe.</li>
        </ol>
        <h3>Als het hapert</h3>
        <ul class="article-steps-list">
          <li><strong>Het is te veel tegelijk:</strong> laat lagen weg, in deze volgorde: fills, vervroegen, duim. De bas blijft.</li>
          <li><strong>De groove hapert bij de wissel:</strong> oefen alleen de naad, dus de laatste tel van een maat en de eerste van de volgende.</li>
          <li><strong>Het klinkt stijf:</strong> controleer het volume. De bas en de bovenste tonen dragen de klank, de duim hoor je nauwelijks.</li>
          <li><strong>Het klinkt modderig:</strong> laat het pedaal bij elke nieuwe bastoon even los en trap het direct daarna weer in. En speel links in de laagte losse tonen, kwinten of octaven in plaats van nauwe drieklanken.</li>
          <li><strong>Bij het zingen stort alles in:</strong> ga een laag terug, tot beide samen lopen.</li>
          <li><strong>Er zingt niemand:</strong> speel rechts bovenaan de melodie, met daaronder een of twee akkoordtonen op de tellen. De tonen ertussen neemt de linkerhand over.</li>
          <li><strong>Het klinkt ondanks alles verkeerd:</strong> vertrouw je oor meer dan het blad. Akkoordenbladen van internet laten bastonen en snelle wissels vaak weg.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Hulpmiddel: Klavier →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Theorie: Zingen &amp; spelen →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: Het 4-akkoordenfenomeen →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Waarom krijg je een oorwurm?","subtitle":"Hoe herhaling, verwachting en muzikaal geheugen een melodie in je hoofd laten rondzingen","tag":"Luisteren & geheugen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Luisteren &amp; geheugen</span>
        <h2>Een eindeloze lus die je brein zelf bouwt</h2>
        <p class="article-lead">
          Je vangt in het voorbijgaan een paar maten van een lied op – en uren later draait precies die regel nog steeds in je hoofd. In de muziekpsychologie heet dit <strong>onwillekeurige muzikale voorstelling</strong>, in het dagelijks leven gewoon een <strong>oorwurm</strong>. Dat een melodie zo hardnekkig blijft hangen is geen foutje, maar het samenspel van <strong>herhaling</strong>, <strong>verwachting</strong> en <strong>muzikaal geheugen</strong>.
        </p>

        <h3>1. Herhaling: waarom je brein dol is op patronen</h3>
        <p>
          Een oorwurm is bijna nooit een heel lied, maar een compact fragment – meestal een refrein of een kort motief van twee tot vier maten. Zulke bouwstenen pakt je brein in één keer op en speelt ze moeiteloos opnieuw af:
        </p>
        <ul class="article-steps-list">
          <li><strong>Korte, zingbare contour:</strong> typische oorwurmen bewegen vooral in kleine, goed zingbare stappen en sprongen (secunden en tertsen). Je oor volgt de lijn net zo vanzelfsprekend als een gesproken zin.</li>
          <li><strong>Eén opvallende haak:</strong> te glad wordt snel saai, te springerig blijft nauwelijks hangen. Een melodie nestelt zich het best wanneer een rustige lijn wordt gecombineerd met <em>één</em> duidelijke sprong of een kleine ritmische verschuiving.</li>
          <li><strong>Herhaling met een kleine draai:</strong> komt hetzelfde motief meteen daarna terug – licht verschoven of met een andere doeltoon –, dan voelt het direct vertrouwd en blijft het toch boeiend.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Luister en vergelijk: wat blijft eerder hangen?</h4>
          <p>Beide voorbeelden hebben dezelfde toonsoort en hetzelfde tempo. Het eerste bouwt op een terugkerend motief met een duidelijke sprong omhoog; het tweede zwerft zonder herhaling door grote sprongen:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Pakkende lus (motief + haak)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contrast: zonder herhaling</button>
          </div>
        </div>

        <h3>2. Verwachting: de trekkracht van een open lus</h3>
        <p>
          Je brein luistert nooit alleen passief naar muziek – het schat voortdurend één stap vooruit. Het verwacht de volgende puls, de volgende trap van de toonladder en vooral de harmonische oplossing terug naar de grondtoon (de <strong>tonica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Onvoltooide gedachten blijven actief:</strong> stopt een vertrouwde frase op een gespannen trap – zoals de dominant of de leidtoon –, dan mist je oor het rustpunt. Vergelijkbaar met het <strong>Zeigarnik-effect</strong> bij onafgemaakte taken houdt je brein open muzikale zinnen langer wakker dan netjes afgeronde.</li>
          <li><strong>Gemaakt om rond te lopen:</strong> veel poprefreinen en 4-akkoordenlussen landen aan het eind niet echt op een rustige slottonica, maar sturen harmonie en ritme direct terug naar de eerste maat – een gebouwde herhaallus.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Voel de spanning: open of geland?</h4>
          <p>Luister eerst naar de open versie: die stopt op de leidtoon <strong>B</strong> boven de dominant, waardoor je hoofd de ontbrekende <strong>C</strong> haast vanzelf aanvult. Luister daarna naar dezelfde frase met een rustig slot:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Open einde (trekt verder)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Gesloten slot (komt tot rust)</button>
          </div>
        </div>

        <h3>3. Muzikaal geheugen: de innerlijke luisterlus</h3>
        <p>
          Dat je een melodie zonder luidsprekers in je hoofd kunt horen, komt door de <strong>fonologische lus</strong> in je werkgeheugen. Dat is hetzelfde korte kladblok waarmee je een telefoonnummer onthoudt door het in stilte te herhalen – alleen dan voor toonhoogtes, klankkleuren en ritmes.
        </p>
        <p>
          Luisteren en bewegen werken daarbij nauw samen: zelfs bij stil meezingen in je hoofd worden motorische gebieden voor stem, adem en puls mee geactiveerd. Zodra een melodie stevig in je langetermijngeheugen zit, springt ze makkelijk aan wanneer je aandacht weinig te doen heeft – bij het tandenpoetsen, wandelen, douchen of vlak voor het slapen.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Veelvoorkomende triggers</h5>
            <p>Een los woord uit de tekst, een vergelijkbaar ritme zoals voetstappen of een knipperlicht, een vertrouwde plek of gewoon een rustige routine zonder veel denkwerk.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Jouw voordeel bij gehoortraining</h5>
            <p>Precies die innerlijke luisterlus maakt <strong>audiatie</strong> mogelijk – het innerlijk voorhoren van intervallen, trappen en melodieën. Wie oorwurmen krijgt, heeft al een heel wakker muzikaal geheugen.</p>
          </div>
        </div>

        <h3>4. Een oorwurm benutten – en weer loslaten</h3>
        <p>
          In plaats van je te ergeren aan een hardnekkige melodie kun je haar als kleine luisteroefening gebruiken: welke sprong vormt de haak? Blijft de zin open hangen of zakt ze rustig terug naar de tonica? Vaak doorbreekt dat nieuwsgierige luisteren de lus al.
        </p>
        <p>
          Blijft het deuntje toch maar rondzingen, dan helpen vier eenvoudige manieren:
        </p>
        <ul class="article-steps-list">
          <li><strong>Eén keer tot een echt slot luisteren:</strong> geef je brein de oplossing waar het op wacht. Zodra het nummer netjes eindigt, sluit de open verwachting zich vaak vanzelf.</li>
          <li><strong>Je werkgeheugen iets anders geven:</strong> een korte woordpuzzel, hardop lezen of een paar rekensommen gebruiken dezelfde lus en schuiven de melodie opzij.</li>
          <li><strong>Een korte, afgeronde melodie opzetten:</strong> een eenvoudig motief met een duidelijke slotcadens kan het vastgelopen fragment overschrijven.</li>
          <li><strong>Niet krampachtig wegdrukken:</strong> wie zich dwingt om <em>niet</em> aan een lied te denken, controleert steeds of het er nog is – en start de lus telkens opnieuw.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Naar de melodie-referentie →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetisme in het oor →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Waarom komen mijn fouten steeds terug? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Waarom klinkt majeur soms verdrietig?","subtitle":"Vier akkoorden, drie versies. Wat doen tempo en melodie met de sfeer?","tag":"Majeur en gevoel","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Luisterproef</span>
        <h2>Weerzien of afscheid?</h2>
        <p class="article-lead">Twee mensen zwaaien naar elkaar op het perron. Komt de trein aan of vertrekt hij? Luister naar beide versies. Welke past volgens jou bij welk tafereel?</p>

        <div class="article-highlight-box">
          <h3>Wat verandert er de tweede keer?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Vlot</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Langzaam</button>
          </div>
        </div>

        <p>In beide versies hoor je <strong>C majeur, F majeur, G majeur en weer C majeur</strong>. Zelfs de hoogste tonen gaan precies zo omhoog. Maar in B duurt het tweeënhalf keer zo lang voor het volgende akkoord klinkt. Zing de hoogste toon van elk akkoord mee. Voel je bij het derde akkoord hoe lang je op de laatste toon wacht?</p>

        <h3>Wat zegt het woord ‘majeur’?</h3>
        <p>Speel C, E en G tegelijk en je hoort de drieklank van C majeur. De E ligt een grote terts boven de C. Daaraan herken je hier majeur. Of je de muziek vrolijk, rustig of weemoedig vindt, hangt ook af van <strong>hoe de tonen bewegen</strong>.</p>

        <div class="article-highlight-box">
          <h3>Volg nu de hoogste toon</h3>
          <p>Vergelijk B en C. Ze zijn allebei even langzaam. Neurie eerst de ene lijn mee en dan de andere.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Stijgend</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Dalend</button>
          </div>
        </div>

        <p>In B stijgt de bovenstem stap voor stap naar de grondtoon <strong>(G – A – B – C)</strong>. In C daalt de bovenstem <strong>(C – A – G – E)</strong>. Alle andere stemmen blijven gelijk. De dalende lijn kan als een zucht klinken. Misschien hoor je er ook opluchting in.</p>
        <p>Probeer het met je eigen stem. Zeg twee keer ‘Tot gauw’, eerst snel met je stem omhoog en dan langzaam met je stem omlaag. De tweede keer klinkt er misschien al wat verdriet in door. Zulke vertrouwde bewegingen uit de spreektaal hoor je ook in een melodie.</p>
        <h3>Terug op het perron</h3>
        <p>Speel C nog eens af en stel je voor dat degene op wie je wacht eindelijk uitstapt. Luister dan naar dezelfde versie terwijl je de trein in gedachten ziet wegrijden. Voelt het anders? Ook het verhaal in je hoofd bepaalt wat je voelt.</p>
        <p><strong>De volgende keer dat je een liedje hoort,</strong> beschrijf je eerst de sfeer. Let dan op het tempo en zing de melodie mee. Ga pas daarna na of het slotakkoord majeur of mineur is. Zo houd je die twee dingen uit elkaar, ook als een afscheid in majeur klinkt.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"De toon die er niet is","subtitle":"Wat hoor je als Lauschebär de laagste toon weglaat?","tag":"Psychoakoestiek","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Kun je dezelfde toon blijven neuriën?</h2>
        <p class="article-lead">Lauschebär heeft vijf zuivere tonen tot één klank gemengd. De tweede keer laat hij de laagste weg. Luister op een matig volume. Gebruik gerust een koptelefoon.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Eerst luisteren, dan neuriën</h3>
          <p>Luister naar klank 1 en neurie de toon die in je oor blijft hangen. Speel nu klank 2 af. Moet je hoger gaan neuriën?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klank 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klank 2</button>
          </div>
        </div>

        <p>Misschien klinkt de tweede klank dunner of helderder, maar kun je op dezelfde toonhoogte blijven neuriën. Dan hoor je vooral een verschil in <strong>klankkleur</strong>. Hoor je losse hoge tonen? Luister dan eerst naar de lage toon op zichzelf en vergelijk de klanken opnieuw.</p>

        <h3>Welke toon ontbreekt?</h3>
        <p>De laagste toon van klank 1 trilt 220 keer per seconde. Dat is de <strong>grondtoon</strong>, een A van 220 Hz. Daarboven liggen vier <strong>boventonen</strong> van 440, 660, 880 en 1100 Hz. Bij klank 2 speelt Lauschebär alleen die vier.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Haal klank 2 uit elkaar</h3>
          <p>Luister eerst naar de ontbrekende toon. Hoor je hoe hoog de vier boventonen afzonderlijk klinken? Hoor je de lage A weer als ze samen klinken?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Alleen 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Boventonen één voor één</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Boventonen samen</button>
          </div>
        </div>

        <h3>Waar komt die lage A vandaan?</h3>
        <p>Stel je vier wielen voor met elk een rode stip op de rand. Alle stippen beginnen bovenaan. Terwijl het eerste wiel twee keer ronddraait, draaien de andere precies drie, vier en vijf keer rond. Nu staan alle stippen weer bovenaan.</p>
        <p>De vier boventonen trillen twee, drie, vier en vijf keer zo snel als de ontbrekende grondtoon. Het patroon dat ze samen vormen, herhaalt zich <strong>220 keer per seconde</strong>. Je kunt een toonhoogte van 220 Hz horen, ook al speelt de app geen sinustoon van die frequentie. Dit heet het verschijnsel van de <strong>ontbrekende grondtoon</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Blijft de A nu ook zo laag?</h3>
          <p>Vergelijk klank 2 en klank 3. De laagste gespeelde toon is nog steeds 440 Hz. De getallen onder de balkjes geven de frequenties in hertz aan. Een stippellijn geeft aan waar een toon ontbreekt.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klank 2 · Vier boventonen
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klank 3 · Alleen 440 en 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Laat 660 en 1100 Hz weg en er blijven twee wielen over. Als het ene één keer rond is, is het andere al twee keer rond. De stippen zijn in de helft van de tijd weer bovenaan. Het patroon herhaalt zich nu 440 keer per seconde. Hoorde je eerst de lage A? Dan hoor je nu misschien een sprong van <strong>een octaaf omhoog</strong>.</p>
        <h3>De bas uit je telefoon</h3>
        <p>Misschien ken je dit van een kleine luidspreker. Die geeft de laagste tonen van een baslijn nauwelijks weer en toch kun je de baslijn meeneuriën. Vaak zijn de boventonen genoeg om de bas te volgen.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Waarom herken ik intervallen niet terug in liedjes?","subtitle":"Zoek een grote terts in een melodie en zing de ontbrekende toon.","tag":"Intervallen in liedjes","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Waar zit de sprong?</h2>
        <p class="article-lead">Twee tonen, even nadenken en je weet het antwoord. In een liedje is de melodie al drie tonen verder terwijl jij nog nadenkt. Probeer eens wat je helpt om die plek terug te vinden.</p>

        <div class="article-highlight-box">
          <h3>Eerst los, dan in de melodie</h3>
          <p>Luister naar de twee fluittonen en neurie ze na. Van C omhoog naar E zijn het vier halve tonen, een <strong>grote terts</strong>. Speel nu de melodie met piano af. Steek een vinger op zodra je de fluit dezelfde sprong hoort maken.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Alleen C en E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fluit met piano</button>
          </div>
        </div>

        <h3>Wat maakt het moeilijker?</h3>
        <p>In de oefening weet je al welke twee tonen je moet vergelijken. In een liedje moet je eerst <strong>één stem volgen</strong> en daaruit <strong>twee opeenvolgende tonen kiezen</strong>. Als je van een lage pianotoon naar de fluit overschakelt, hoor je een heel ander interval.</p>
        <p>Ook het ritme speelt mee. Eerst had je de tijd om de C na te neuriën. In de melodie komt de E al een kwart seconde na de C. Die lange E valt veel meer op. Gebruik die als houvast.</p>

        <div class="article-highlight-box">
          <h3>Ga vanaf de lange toon één toon terug</h3>
          <p>Luister naar de fluit zonder piano. Zing de lange E in het midden mee. Luister nog eens en zing nu ook de korte toon vlak ervoor.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Alleen fluit</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>De fluit speelt E – D – <strong>C – E</strong> – F – D – C. De derde en vierde toon vormen de grote terts die je zoekt.</p>
        </div>

        <h3>Hoor je de volgende toon al?</h3>
        <p>Nu stopt de fluit na de C. Stel je de volgende toon voor en zing hem op ‘la’. Speel daarna de hele zin af en zing met de fluit mee terwijl de piano begeleidt.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Tot en met de C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Controleren met piano</button>
        </div>

        <h3>Hoe helpt een bekend liedje?</h3>
        <p>Het begin van een liedje kan je helpen een terts te benoemen. Maar misschien herken je de sprong alleen als ook het ritme en de volgende tonen kloppen met het liedje. Zing alleen de twee tonen van de sprong. Stop na de tweede. Zing het paar eerst snel, dan langzaam en tot slot vanaf een andere begintoon.</p>

        <div class="article-highlight-box">
          <h3>Luistertest met een andere begintoon</h3>
          <p>Beide melodieën beginnen met G en F. Luister naar de sprong van de <strong>tweede naar de derde toon</strong>. In welke melodie gaat de fluit vanaf de F een grote terts omhoog?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Antwoord op de luistertest</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodie B.</strong> Van F naar A zijn het vier halve tonen, net als van C naar E. In melodie A gaat de fluit van F naar As, maar drie halve tonen omhoog. Dat is een kleine terts. Zing in beide voorbeelden de F mee en let op hoe ver je daarna omhoog moet.</p>
            </div>
          </details>
        </div>

        <h3>Bij het volgende liedje</h3>
        <p>Zoek een lange toon in het refrein. Spoel een paar seconden terug. Zing alleen de toon vlak ervoor en dan de lange toon. Herhaal die twee tonen op ‘la’, zonder de tekst. Zo heb je van het liedje je eigen intervaloefening gemaakt.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Waar is de één?","subtitle":"Val midden in de groove en vind het begin van de maat.","tag":"Puls en maat","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Je voet tikt al mee. Wanneer zeg je ‘één’?</h2>
        <p class="article-lead">Je zet de radio aan. De band is al aan het spelen en binnen een paar seconden tik je mee. Probeer nu precies op tijd ‘één’ te zeggen. Waaraan hoor je dat er een nieuwe maat begint?</p>
        <div class="article-highlight-box">
          <h3>Val midden in de maat</h3>
          <p>Tik met je voet mee met de heldere, regelmatige slagen van de hi-hat. Blijf doortikken en tik met je hand alleen waar je denkt dat de één valt. Op elke vier tikken van je voet komt één tik van je hand.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Afspelen</span></button>
          <p>Begint het fragment op tel één, twee, drie of vier? Luister gerust nog eens voordat je kijkt.</p>
        </div>

        <h3>Wat elk instrument je vertelt</h3>
        <p>De <strong>hi-hat</strong> geeft hier de puls aan. De tijd tussen de slagen is steeds gelijk. In een <strong>4/4-maat</strong> groepeer je de tellen per vier. De eerste tel van elk groepje is de één.</p>
        <p>De <strong>snaredrum</strong> klinkt als een flinke klap in je handen. In deze groove valt hij op twee en vier. Zeg bij elke klap afwisselend ‘twee’ en ‘vier’. Als je ze omwisselt, klopt het nog steeds met de snaredrum.</p>
        <p>Luister nu naar de lage <strong>basdrum</strong>. Je hoort om de beurt één slag en twee slagen vlak na elkaar. Wat valt er samen met de piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controleer groove A en tel mee</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Je valt in op <strong>tel twee</strong>. Tel ‘twee – drie en – vier – <strong>één</strong>’. De tweede lage slag valt op ‘en’. Houd met je voet hetzelfde tempo aan. Pas bij de vierde tik van je voet hoor je de piano samen met de enkele slag van de basdrum.</p>
            <p>Een heldere houten tik markeert nu elke eerste tel. De cijfers laten zien waar je in de maat bent.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A meetellen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspelen</span></button>
          </div>
        </details>

        <h3>Moet de één het hardst klinken?</h3>
        <p>Nee. De één is een plek in de maat. De band kan daar zacht spelen of zelfs een rust laten vallen. Tel hardop ‘één, twee, drie, vier’. Denk de volgende keer de één in stilte en tel vanaf twee weer hardop. Je voet houdt de plek van de één vrij.</p>

        <div class="article-highlight-box">
          <h3>Probeer het zonder basdrum op de één</h3>
          <p>Het tweede fragment begint op een andere plek. De basdrum speelt alleen nog de dubbele slag. Tik weer met je hand op de één. Op welke tel begint het fragment?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Afspelen</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controleer groove B en tel mee</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>De dubbele slag verraadt <strong>tel drie</strong>. Tel ‘drie en – vier – <strong>één</strong>’. De piano valt al bij de derde tik van je voet in. Daar begint de nieuwe maat, ook al zwijgt de basdrum.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B meetellen</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Afspelen</span></button>
          </div>
        </details>

        <h3>En bij je volgende liedje?</h3>
        <p>Tik eerst mee zonder te tellen. Luister waar een baspatroon opnieuw begint of een akkoord wisselt. Probeer daar je één te zetten en tel een paar maten door. Klopt het de volgende ronde nog? Hoor je alleen een regelmatige puls, dan kunnen meerdere tellingen passen. Wacht tot er een andere partij bijkomt.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Hoe vind je de toonsoort op het gehoor?","subtitle":"Neurie de grondtoon en hoor het verschil tussen majeur en mineur","tag":"De toonsoort vinden","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Hoe zou jij de melodie afmaken?</h2>
        <p class="article-lead">De fluit en de piano stoppen vlak voor het einde. Neurie in de stilte de toon waarop je het stuk zou laten eindigen. Straks kun je die toon een naam geven.</p>

        <div class="article-highlight-box">
          <h3>Vergelijk je toon</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodie zonder slot</button>
          </div>
          <p>Blijf neuriën en speel deze tonen één voor één. Welke komt overeen met die van jou? Een octaaf hoger of lager telt ook.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Welke toon geeft rust?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>De fluit stopt op de E. Heb je die E aangehouden? Probeer eens een hele toon te zakken naar de <strong>D</strong>. Luister hoe de spanning in de pianopartij verdwijnt. De D is hier de <strong>grondtoon</strong> van de toonsoort.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Controleer met het slot</button>
            </div>
          </details>
        </div>

        <h3>Majeur of mineur?</h3>
        <p>Neurie bij beide versies dezelfde grondtoon. De fluit eindigt beide keren op de D. Let op de hoogste pianotoon in het slotakkoord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D majeur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D mineur</button>
        </div>
        <p>Meteen aan het begin hoor je een Fis. In het slot in <strong>D majeur</strong> komt die terug. In het tweede slot zakt alleen de Fis een halve toon naar de F. De grote terts boven de D wordt een kleine terts. Het slotakkoord verandert van kleur terwijl jij dezelfde toon blijft neuriën.</p>

        <div class="article-highlight-box">
          <h3>Nu zonder hints</h3>
          <p>De fluit begint op de E. Waar wil je uitkomen? Neurie je slottoon en zoek hem op een instrument. Luister nog eens naar het eerste pianoakkoord. Klinkt het als majeur of mineur?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Tweede melodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Bekijk de toonsoort</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Ga vanaf de laatste fluittoon, de Gis, een halve toon omhoog naar de <strong>A</strong>. De piano keert terug naar het eerste akkoord. A, C en E vormen samen <strong>A mineur</strong>. Voor A majeur zou je de C moeten verhogen naar Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Neurie de A mee</button>
            </div>
          </details>
        </div>

        <h3>Probeer het met een liedje</h3>
        <p>Pauzeer vlak voor het einde van een regel van het refrein. Neurie de toon waarop jij die regel zou afsluiten. Zoek hem toets voor toets op een piano. Daar heb je geen absoluut gehoor voor nodig. Speel op die grondtoon een majeur- en een mineurdrieklank en vergelijk ze met het punt waar het refrein tot rust komt.</p>
        <p>Probeer het op een andere plek. Een melodie kan ook eindigen op de terts of de kwint. Zelfs als je alle tonen kent, kun je nog twijfelen. C majeur en natuurlijk A mineur hebben dezelfde zeven tonen. Waar wil je steeds naar terug, naar de C of naar de A?</p>
        <p>Kan het allebei? Sommige akkoorden die zich steeds herhalen laten dat in het midden. En als je in het couplet op een andere toon tot rust komt dan in het refrein, kan de toonsoort veranderd zijn.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Waarom hoor ik altijd alleen de melodie?","subtitle":"Herken bas, drums en piano als de hele band speelt.","tag":"Gericht luisteren","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Wat neurie je straks na?</h2>
        <p class="article-lead">Luister één keer naar de band. Neurie of tik zodra het stil wordt het eerste na dat is blijven hangen.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>De hele band</span><span class="demo-action">Afspelen</span></button>
        <p>Waren het vier hoge tonen die steeds lager werden? Dan volgde je de strijkers. Misschien vielen juist de snelle pianotonen of de dreunen van de grote trom je op.</p>

        <h3>Eén stem uit vele</h3>
        <p>Stel je voor dat je met vrienden aan een volle tafel zit. Iedereen praat door elkaar. Dan hoor je je naam en ineens kun je het gesprek aan het andere eind volgen.</p>
        <p>Ook bij muziek kun je je aandacht sturen. Tonen met een vergelijkbare klankkleur die even hoog blijven of kleine stapjes maken, hoor je al gauw als één lijn. Als je die in gedachten meezingt, blijf je haar vaak volgen.</p>
        <p>Hoe vind je de bas? Geef je oor iets om te herkennen. Lauschebär vraagt de rest van de band even te pauzeren.</p>

        <div class="article-highlight-box">
          <h3>Eerst alleen, dan samen</h3>
          <p>Kies een instrument. Na twee maten begint het opnieuw en spelen de anderen mee. Blijf jouw instrument volgen. Met een koptelefoon hoor je de bas vaak beter dan via de luidspreker van je telefoon.</p>
          <p><strong>Bas</strong> · Neurie de vier lage tonen mee. Welke kant springt de laatste toon op?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, dan band</span><span class="demo-action">Afspelen</span></button>
          <p><strong>Drums</strong> · Tik bij de lage dreun op je knie en klap bij de heldere slag in je handen. Lukt dat om en om ook met de band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Drums, dan band</span><span class="demo-action">Afspelen</span></button>
          <p><strong>Piano</strong> · Laat je vingers met de eerste vier tonen over tafel lopen. Hoor je hoe het volgende groepje weer lager begint?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, dan band</span><span class="demo-action">Afspelen</span></button>
        </div>

        <h3>Nu zonder voorsprong</h3>
        <p>Je hoort dezelfde mix als aan het begin. Volg de bas tot het einde. Gaan de bas en de strijkers bij de laatste toon dezelfde kant op?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>De band nog eens</span><span class="demo-action">Afspelen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vergelijk de laatste twee tonen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>De bas springt <strong>omhoog</strong>. Vlak daarna gaan de strijkers nog een stapje <strong>omlaag</strong>. Speel het fragment twee keer af en teken met je hand eerst de ene beweging in de lucht en dan de andere.</p>
          </div>
        </details>

        <h3>Probeer het met je lievelingslied</h3>
        <p>Kies een refrein dat je kunt meezingen. Luister één keer en tik alleen het ritme van de bas mee. Zing de tweede keer mee. Wat doet de bas terwijl jij een lange toon aanhoudt?</p>
        <p>Ook de richting van het geluid helpt je een instrument terug te vinden. In <strong>Stereobeeld &amp; panorama</strong> hoor je met een koptelefoon waar het tussen links en rechts klinkt.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"De toonladder die nooit ophoudt","subtitle":"Luister naar de Shepardtoonladder en ontdek hoe drie stemmen een eindeloze trap vormen.","tag":"Gehoorillusie","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Hoe hoog komt de toonladder?</h2>
        <p class="article-lead">Lauschebär heeft een trap van tonen gebouwd. Sluit je ogen en beweeg je hand bij elke trede een stukje mee. Waar is je hand als de laatste toon wegsterft?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>De klanktrap</span><span class="demo-action">Afspelen</span></button>
        <p>Hoeveel hoger klinkt de laatste toon dan de eerste? Probeer de afstand te schatten. Een klein stapje, een octaaf of zelfs meerdere octaven?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Alleen het begin en het einde</span><span class="demo-action">Afspelen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hoe ver ben je gekomen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Je bent terug bij het begin. Na twaalf halve tonen hoor je precies dezelfde klank als aan het begin. In dit voorbeeld heb je drie rondjes gemaakt. Als je hand nu hoog in de lucht hangt, heeft de illusie gewerkt.</p>
          </div>
        </details>

        <h3>Wie neemt het over?</h3>
        <p>Stel je voor dat drie mensen dezelfde melodie zingen. De eerste zingt laag, de tweede een octaaf hoger en de derde nog een octaaf daarboven. Alle drie gaan ze samen omhoog, telkens een halve toon.</p>
        <p>De hoogste stem klinkt steeds zachter. Tegelijk hoor je van onderaf een zachte stem steeds duidelijker. Zo kun je de stijgende lijn volgen terwijl de klank als geheel in hetzelfde register blijft. Deze illusie heet de <strong>Shepardtoonladder</strong>.</p>

        <div class="article-highlight-box">
          <h3>Luister naar de drie lagen</h3>
          <p>Lauschebär gebruikt zuivere sinustonen. Elk staafje staat voor één klank in het rondje. De hoogte laat zien hoe hard die laag in de mix klinkt. Begin bovenaan.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Hoog</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspelen</span></button>
          <p>De tonen stijgen en verdwijnen bijna ongemerkt. Wanneer hoor je ze niet meer?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Laag</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspelen</span></button>
          <p>Hier begint het met stilte. Hoor je hoe de lage tonen langzaam naar voren komen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Midden</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Afspelen</span></button>
          <p>Deze stem klinkt halverwege het sterkst. Ze verbindt de andere twee.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Samen een rondje</span><span class="demo-action">Afspelen</span></button>
          <p>Aan het eind klinkt de lage stem even hoog en even hard als de middelste aan het begin. De middelste heeft de plaats van de hoogste ingenomen. Nu kan het volgende rondje beginnen.</p>
        </div>

        <h3>Kan het ook omlaag?</h3>
        <p>Neem de trap in de andere richting. Aan welke kant moet een stem nu zachter worden om te kunnen blijven dalen?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>De trap af</span><span class="demo-action">Afspelen</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controleer de richting</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Nu verdwijnt de laagste stem. Bovenaan komt er een nieuwe bij. Hoor je de wissel? Let dan de volgende keer alleen op de afstand tussen twee opeenvolgende klanken.</p>
          </div>
        </details>

        <h3>De volgende keer dat je muziek luistert</h3>
        <p>Let bij een lange stijgende lijn voor een refrein eens op de bas. Gaat die met de melodie mee omhoog, blijft hij op één toon of begint hij onderweg weer lager? Luister twee keer naar het fragment en volg telkens een andere stem.</p>
        <p>In de frequentietraining kun je met losse sinustonen oefenen om lage, middelhoge en hoge tonen te onderscheiden.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Waarom hoor ik de toon wel, maar zing ik hem niet zuiver?","subtitle":"Onthoud een toon en neurie hem na zonder microfoon","tag":"Zuiver zingen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Luisterproef</span>
        <h2>Hoor je de toon nog als het stil wordt?</h2>
        <p class="article-lead">Kies een toon die je makkelijk kunt neuriën. Laat hem uitklinken. Speel hem in gedachten nog eens af en neurie hem dan pas op ‘mmm’. Voor deze proef heb je geen microfoon nodig.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Lage toon</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Middelste toon</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Hoge toon</button>
        </div>
        <p>Blijf neuriën en tik nog eens op dezelfde knop. Klinkt je stem hoger dan de toon, lager of precies even hoog? Twijfel je, glijd dan met je stem een beetje omhoog. Wordt het verschil groter, probeer het dan omlaag.</p>

        <div class="article-highlight-box">
          <h3>Is de tweede toon hoger of lager?</h3>
          <p>Luister naar beide paren en bepaal voor elk paar of het omhoog of omlaag gaat. Luister eerst alleen. Speel dan elk paar nog eens af en neurie alleen de tweede toon na.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Toonpaar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Toonpaar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Waar komen de twee toonparen uit?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Paar <strong>A</strong> gaat omhoog en paar <strong>B</strong> gaat omlaag. Ze komen allebei op dezelfde toon uit. Blijf de tweede toon van A neuriën terwijl je B afspeelt. De eerste toon van B klinkt hoger dan je stem. Heb je de toonhoogte vastgehouden, dan valt de tweede toon samen met je stem.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Vergelijk met de doeltoon</button>
            </div>
          </details>
        </div>

        <h3>Waarom lukt horen eerder dan zingen?</h3>
        <p>Om ‘hoger’ te zeggen hoef je alleen maar twee tonen te <strong>vergelijken</strong>. Om een toon na te zingen moet je je de toonhoogte ook in de stilte kunnen <strong>voorstellen</strong>. En je stem moet vanaf de eerste ‘mmm’ precies op die hoogte <strong>inzetten</strong>. Je kunt meteen horen dat je te laag begon en toch even nodig hebben om de toon te vinden.</p>
        <p>Probeer het nog eens. Neurie dit keer al mee terwijl de toon klinkt. Stop even en zet opnieuw in als het stil is. Gaat dat makkelijk, wacht dan een ademhaling langer voordat je inzet.</p>

        <h3>Een beetje te hoog of een heel octaaf hoger?</h3>
        <p>Beide voorbeelden beginnen met de lage toon van daarnet. Hoe ver zou je met je stem telkens omhoog moeten?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Klein verschil</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Een octaaf</button>
        </div>
        <p>In het eerste voorbeeld is de tweede toon minder dan een halve toon hoger. Een kleine correctie is genoeg. In het tweede hoor je twee keer een <strong>D</strong>. De hoge D trilt twee keer zo snel. De tonen passen zo goed bij elkaar dat je zomaar een octaaf hoger kunt meezingen zonder het meteen te merken.</p>
        <p>Is de lage D te laag voor je, kies dan de hoge D als doeltoon. Nu zing je op een prettige hoogte en kun je horen of je nog iets omhoog of omlaag moet.</p>

        <h3>Inzetten bij het refrein</h3>
        <p>Speel het begin van een vertrouwd refrein af en pauzeer meteen na de eerste toon. Spoel een paar seconden terug. Neurie de toon zachtjes voordat de zang begint. Waar kom je uit als je het nog eens probeert en meteen het eerste woord zingt?</p>
        <p>Wil je feedback via de microfoon? Probeer dan ‘<strong>Trappen zingen</strong>’.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"De Kodály-methode","subtitle":"Innerlijk horen ontwikkelen met zang, lettergrepen en handgebaren","tag":"Methode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Muziekpedagogiek &amp; gehoortraining</span>
        <h2>Muziek is van iedereen — te beginnen met je eigen stem</h2>
        <p class="article-lead">
          <em>“Muziek is van iedereen”</em> — die overtuiging leidde de Hongaarse componist en muziekpedagoog <strong>Zoltán Kodály</strong> (1882–1967). In plaats van te beginnen met een instrument of droge theorieregels, start zijn aanpak bij het instrument dat iedereen al bij zich draagt: <strong>de menselijke stem</strong>. Eerst zingen en luisteren, daarna benoemen en lezen — zo groeit het <strong>innerlijk horen</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Luisterproef: van de So–Mi-roep naar de hele toonladder</h3>
          <p>
            Kodály begint niet met alle twaalf halve tonen. Het startpunt is het meest natuurlijke interval in kinderliedjes wereldwijd: de dalende kleine terts <strong>So–Mi</strong> (in de oefeningen van Lauscher ook <strong>Sol–Mi</strong> genoemd), zoals de speelse roep <em>“koekoek!”</em>. Daarna komt <strong>La</strong> erbij, gevolgd door <strong>Do</strong> en <strong>Re</strong> — zo ontstaat de halvetoonvrije <strong>pentatonische toonladder</strong>. Pas wanneer deze vijf tonen moeiteloos aanvoelen, komen <strong>Fa</strong> en <strong>Ti</strong> erbij met hun halvetoonspanning.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (kleine terts)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonisch (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Met Fa &amp; Ti (majeurladder)</button>
          </div>
          <p>
            Neurie eerst zachtjes <strong>So–Mi</strong> na. Luister daarna hoe open en ontspannen de pentatonische ladder nog klinkt — en hoe <strong>Fa</strong> en <strong>Ti</strong> in het vierde voorbeeld plotseling een sterke aantrekkingskracht richting Mi en Do oproepen.
          </p>
        </div>

        <h3>Vier hulpmiddelen die elkaar versterken</h3>
        <p>
          Kodály bedacht niet elk onderdeel van zijn methode helemaal zelf. Samen met Hongaarse docenten en collega’s verzamelde hij beproefde ideeën uit heel Europa en vlocht ze samen tot één heldere weg van het eerste liedje tot vloeiend van blad zingen.
        </p>

        <h3>1. Relatieve solmisatie (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Teruggaand op <em>Guido van Arezzo</em> en het Engelse <em>Tonic Sol-fa</em> (Sarah Glover en John Curwen) plaatst relatieve solmisatie altijd <strong>Do</strong> op de grondtoon van een majeurtoonsoort — of een stuk nu in C majeur, F majeur of Es majeur staat. Je oor leert de <strong>functie</strong> van elke toon in de toonsoort in plaats van losse nootnamen.
        </p>
        <div class="article-highlight-box">
          <h4>Luistervergelijking: andere toonsoort, dezelfde lettergrepen</h4>
          <p>
            Beide voorbeelden spelen precies hetzelfde motief <strong>Do–Mi–So–La–So–Mi–Do</strong> — eerst met C als Do, daarna met F als Do. Let op het gevoel van de toonladdertrappen in plaats van op de nootletters:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motief in C majeur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motief in F majeur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>En hoe zit het met mineur?</strong> In de Hongaarse Kodály-traditie begint parallel mineur op <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), zodat dezelfde lettergrepen gelden voor majeur en parallel mineur. In Lauscher gebruikt Solfège in het Engels en Duits standaard <strong>Do-gebaseerd mineur</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> met ♭3, ♭6, ♭7), terwijl Hongaars, Japans en Koreaans <strong>La-gebaseerd mineur</strong> gebruiken. Beide wegen trainen hetzelfde functionele gehoor.
        </p>

        <h3>2. Curwen-handgebaren</h3>
        <p>
          Ontwikkeld door John Curwen in de 19e eeuw en wereldwijd bekend geworden door het Kodály-onderwijs: bij elke lettergreep hoort een eigen handvorm op passende hoogte voor je lichaam. Zo zie en voel je de melodische spanning letterlijk: bij <strong>Fa</strong> wijst de duim omlaag naar Mi, terwijl bij <strong>Ti</strong> de wijsvinger omhoog wijst naar de hoge Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Gesloten vuist op heuphoogte — rustig ankerpunt</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Vlakke hand schuin omhoog — lichte opleving</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Horizontale vlakke hand — warm en in balans</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Duim wijst omlaag — duidelijke trek naar Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Handpalm naar het lichaam — open en stralend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Zacht gebogen hand — mild en zwevend</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Wijsvinger wijst omhoog — dringt naar de hoge Do</span>
          </div>
        </div>

        <h3>3. Ritmelettergrepen (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Gebaseerd op het Franse systeem van Aimé Paris en Émile Chevé: met ritmelettergrepen spreek je ritmes hardop uit nog voordat je met breuken gaat rekenen. Elke nootwaarde heeft zijn eigen mondgevoel — in Hongaarse lessen spreek je een kwartnoot uit als <em>tá</em>, houd je een halve noot aan (<em>ta-a</em>) en voel je een rust met een zachte <em>sj</em> of het openen van de handen.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Kwartnoot (1 tel)</strong>
              <span>Eén rustige, gelijkmatige stap precies op de puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (kwart)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Twee achtsten (2 per tel)</strong>
              <span>Twee vlotte, gelijke lettergrepen binnen één enkele tel.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (achtsten)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Vier zestienden (4 per tel)</strong>
              <span>Vier snelle, gelijkmatige lettergrepen op één tel.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (zestienden)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Gecombineerd patroon: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Spreek de lettergrepen twee keer hardop mee op de doorlopende puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Patroon afspelen</button>
          </div>
        </div>

        <h3>4. Eerst ervaren, dan lezen</h3>
        <p>
          De kern van de Kodály-pedagogiek volgt een heldere volgorde in drie stappen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Voorbereiden:</strong> Je zingt, klapt en hoort een nieuw muzikaal element in eenvoudige liedjes lang voordat het een naam krijgt.</li>
          <li><strong>Bewustmaken:</strong> Zodra je oor de klank allang herkent, krijgt deze zijn naam, handgebaar en notatie.</li>
          <li><strong>Oefenen en toepassen:</strong> Je herkent, leest en zingt het patroon in nieuwe melodieën — vaak eerst in verkorte <strong>stoknotatie</strong> (ritmestokjes met daaronder alleen de beginletters <code>d r m s l</code>) als brug naar de volledige vijflijnige notenbalk.</li>
        </ul>

        <h3>Volksliederen en het doel: innerlijk horen</h3>
        <p>
          Samen met <strong>Béla Bartók</strong> verzamelde Kodály duizenden volksliederen. Zijn overtuiging: eenvoudige melodieën die generaties lang zijn gegroeid, vormen een muzikale “moedertaal” — de meest natuurlijke basis voor koorzang, kunstmuziek en meerstemmigheid. Zijn onbegeleide tweestemmige zangoefeningen trainen bovendien zuiver, aandachtig luisteren zonder steun van een piano.
        </p>
        <p>
          Alles dient één doel: het <strong>innerlijk horen</strong> (audiatie). Je kijkt naar een geschreven frase en hoort haar in je hoofd — en wanneer muziek klinkt, krijgen de trappen en ritmes meteen vorm.
        </p>

        <h3>Zo gebruik je de Kodály-aanpak in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Trappen zingen:</strong> Neurie de gezochte toon eerst zachtjes op zijn lettergreep na voordat je je antwoord aantikt.</li>
          <li><strong>Ritmewiel met Kodály-lettergrepen:</strong> Open <strong>Ritme &amp; maten</strong>, schakel het <strong>Ritmewiel</strong> om naar <strong>Kodály</strong> en spreek <em>Ta</em>, <em>Ti-ti</em> en alle negen figuren mee op dezelfde puls.</li>
          <li><strong>Korte frasen als geheel zingen:</strong> Luister bij melodie- en ritmeoefeningen eerst naar de kleine wending als één geheel — zing of klap hem innerlijk mee voordat je de noten invoert.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Naar het naslagwerk Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Naar het ritmewiel (Kodály-lettergrepen) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_NL = {"2,1":"<strong>Octaaf (2 : 1):</strong> Op 2 lange groene grondgolven passen precies <strong>4 half zo lange oranje golven</strong>. In spoor 3 herhaalt het totaalbeeld zich bij elke verticale stippellijn exact hetzelfde – daarom smelten octaven bijna samen tot één toon.","3,2":"<strong>Reine kwint (3 : 2):</strong> Terwijl de grondtoon 2 lange groene golven maakt, tekent de hogere toon precies <strong>3 oranje golven</strong>. Elke 2 cycli komen ze weer strak samen – stabiel, open en vol kracht.","4,3":"<strong>Reine kwart (4 : 3):</strong> 3 groene golven sluiten precies aan op 4 oranje golven, waarna het hele patroon weer synchroon opnieuw begint.","5,4":"<strong>Grote terts (5 : 4):</strong> 4 groene golven op 5 oranje golven. Spoor 3 tekent een vloeiende, golvende mengvorm – dat is de warme klank achter majeurakkoorden.","6,5":"<strong>Kleine terts (6 : 5):</strong> 5 groene golven tegenover 6 oranje golven – iets dichter op elkaar dan de grote terts, wat mineurharmonie zijn gevoelvolle kleur geeft.","5,3":"<strong>Grote sext (5 : 3):</strong> Verhouding 1,67 : 1 – de omkering van de kleine terts. Klinkt breed, zangerig en aangenaam rustig.","45,32":"<strong>Tritonus (45 : 32):</strong> De oranje golftoppen passen bijna nergens netjes op het groene raster – kijk hoe spoor 3 hoekig en onrustig wordt vol spanning!","16,15":"<strong>Kleine secunde (16 : 15):</strong> Beide golven bewegen bijna even snel, maar lopen langzaam uit elkaar – dat zorgt voor de pulserende dikke en dunne buiken in spoor 3 (zweving)."};
const PHYSICS_OVERTONES_NL = [{"num":1,"note":"C2","ratio":"1× · Grondtoon","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Octaaf","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · R. kwint","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2e oct.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Gr. terts","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · R. kwint","freq":392.46,"special":false},{"num":7,"note":"~B♭4*","ratio":"7× · Nat. 7e","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3e oct.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Gr. sec.","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Gr. terts","freq":654.1,"special":false},{"num":11,"note":"~F5/Fis*","ratio":"11× · Alpenhoorn-fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Reine kwint","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_NL = {"cadence":{"tagClass":"tag-sage","tag":"Uitleg • Cadensen","title":"Zo werkt de cadenstraining","lead":"In plaats van losse akkoorden te raden, hoor je hier een complete akkoordprogressie van vier maten in context — zowel in <strong>majeur</strong> als in <strong>mineur</strong> — en bepaal je de ontbrekende harmonische functie bij het vraagteken. Daarnaast oefen je cadenssluitingen, modulaties, jazzprogressies en dictees.","sections":"\n      <h3>Het ontbrekende akkoord vinden (majeur &amp; mineur)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Majeur • Laatste akkoord zoeken</h5>\n          <p>Maten 1–3 zijn zichtbaar om de majeurtoonsoort neer te zetten. Luister naar alle vier de maten en kies het ontbrekende akkoord voor <strong>maat 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Majeur • Willekeurige maat (1–4)</h5>\n          <p>Het vraagteken verplaatst zich willekeurig over maat 1–4. Zelfs als maat 1 verborgen is, blijft een zichtbare tonica (<strong>I</strong>) staan als houvast voor je gehoor.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Mineur • Laatste akkoord zoeken</h5>\n          <p>Dezelfde oefeningen in context in echte mineurtoonsoorten (bijv. <code>i–iv–V</code>): luister naar drie maten context en kies het ontbrekende mineurakkoord in <strong>maat 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Mineur • Willekeurige maat (1–4)</h5>\n          <p>De verborgen maat verschuift ergens tussen maat 1–4; er blijft altijd minstens één zichtbare mineurtonica (<strong>i</strong>) op het scherm voor duidelijke oriëntatie.</p>\n        </div>\n      </div>\n\n      <h3>Moeilijkheidsgraden (majeur &amp; mineur)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Basis (I–V / i–V):</strong> De vier basispijlers: <code>I, IV, V, vi</code> in majeur, of <code>i, iv, V, VI</code> in mineur.</li>\n        <li><strong>Niveau 2 – Diatonisch (ii–vi / ii°–VII):</strong> Meer akkoorden van de toonsoort (in majeur komen <code>ii</code> &amp; <code>iii</code> erbij; in mineur <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Niveau 3 – Uitgebreid (V/V / N6):</strong> Voegt het dominantseptiemakkoord (<code>V7</code>) en tussendominant <code>V/V</code> toe, plus het Napolitaanse sextakkoord <code>N6</code> in mineur.</li>\n        <li><strong>Niveau 4 – Jazz &amp; tritonus (♭II7 / iiø7):</strong> Volledig harmonisch palet tot en met tritonussubstitutie <code>♭II7</code> en mineur <code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Niveau 5 – Omkeringen (I⁶, I⁶₄–V, V⁶₅ …):</strong> Benoem het akkoord <em>én</em> de ligging: eerste omkeringen (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kwintsextakkoorden (<code>ii⁶₅</code>, <code>V⁶₅</code>) en het cadens-kwartsextakkoord <code>I⁶₄</code> vóór de dominant – in vierstemmige zetting met een leidende baslijn (mineur: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Cadenssluitingen herkennen</h3>\n      <p>Hier zijn maat 3 en 4 verborgen. Jij bepaalt <strong>hoe de frase eindigt</strong>. <strong>Authentieke cadens</strong> (<code>V → I</code>, afgerond), <strong>halve cadens</strong> (<code>… → V</code>, open), <strong>bedrieglijke cadens</strong> (<code>V → vi</code> of <code>V → VI</code>, verrassend) en <strong>plagale cadens</strong> (<code>IV → I</code> of <code>iv → i</code>, zoals een “Amen”). Niveau 1 begint met authentieke en halve cadensen, niveau 4 mengt alle vier met omkeringen en het cadens-kwartsextakkoord. In mineur hoor je altijd de majeurdominant met zijn leidtoon.</p>\n\n      <h3>De modulatie herkennen</h3>\n      <p>Vier akkoorden zetten de begintoonsoort neer. Vier andere leiden naar een nieuwe toonsoort. Vanuit C-majeur is de dominanttoonsoort G-majeur, de subdominant F-majeur en de parallel a-mineur. Vanuit a-mineur zijn de doelen e-mineur, d-mineur en C-majeur. De laatste twee akkoorden bevestigen de nieuwe tonica.</p>\n\n      <h3>Meer oefeningen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Sluitingen en akkoorden:</strong> Je hoort eerst de tonica, daarna het slot. Benoem eerst het type cadens, daarna de akkoorden.</li>\n        <li><strong>Welk akkoord past?</strong> Luister naar een korte melodie en kies bij elke maat een akkoord. “Afspelen” speelt jouw akkoorden mee. Vaak passen er meerdere, en na het controleren kun je een andere begeleiding beluisteren.</li>\n        <li><strong>Jazzprogressies:</strong> Luister naar de tonica en daarna naar de progressie. Vul de ontbrekende akkoorden in, van <code>ii–V–I</code> tot de tritonussubstitutie.</li>\n        <li><strong>Akkoordprogressiedictee:</strong> Noteer vierstemmige akkoordprogressies. In het begin volstaan de symbolen, later voeg je omkering, bas en sopraan toe.</li>\n      </ul>\n\n      <h3>Trappen of functies?</h3>\n      <p>Boven de niveaulijst (of in Instellingen onder “Akkoordlabels”) schakel je tussen Romeinse cijfers (<code>I – IV – V</code>) en Duitse functiesymbolen (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in mineur <code>t – s – D</code>). Een subscriptcijfer geeft de basnoot aan (<code>T₃</code> = terts in de bas). Je voortgang blijft hetzelfde.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Bediening, Alleen luisteren &amp; toets</h4>\n        <p>Boven het oefenveld pas je altijd <strong>Toonsoort</strong> en <strong>Tempo (BPM)</strong> aan. Daaronder geven <strong>Tonica (I)</strong> / <strong>Tonica (i)</strong> en <strong>Akkoord opnieuw</strong> je gehoor houvast; onderaan herhaalt <strong>Loop</strong> doorlopend en speelt en toont <strong>Alleen luisteren</strong> de oplossingen automatisch. Na een fout spelen <strong>Jouw keuze</strong> en <strong>Gezocht</strong> beide akkoorden ter vergelijking, en speelt <strong>Basnoot horen</strong> alleen de bas. Het <strong>Categorie-examen</strong> geeft je één poging per vraag.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Uitleg • Intervallen","title":"Zo werkt de intervaltraining","lead":"Train je gehoor op zuivere afstanden tussen twee tonen — melodisch stijgend, melodisch dalend, gelijktijdige tweeklanken en tonen boven een aangehouden strijkers-pad. Melodische oefeningen beginnen eerst steeds op C; met wat oefening wisselt de begintoon. Boven de grondtoon-pad wisselt hij elke ronde, altijd binnen een helder middenregister van de piano. (Op zoek naar volledige akkoorden &amp; omkeringen? Die hebben hun eigen module <strong>Akkoorden</strong>!)","sections":"\n      <h3>Intervallen horen</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodische intervallen (opstijgend)</h5>\n          <p>Twee tonen klinken na elkaar omhoog: maat 1 geeft de begintoon (<code>F3–E4</code>), maat 2 vraagt je de sprong omhoog te benoemen.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodische intervallen (dalend)</h5>\n          <p>Twee tonen klinken na elkaar omlaag: maat 1 start op een hogere toon (<code>F#4–F5</code>), maat 2 vraagt naar de sprong omlaag — een klassieke gehooruitdaging! Er wordt gemeten vanaf de bovenste toon. Majeur en mineur gaan hier over de grootte van de intervallen, niet over de toonsoort: een grote terts onder C ligt As.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmonische intervallen</h5>\n          <p>Beide tonen klinken tegelijkertijd als samenklank. Luister naar versmelting of wrijving — na een goed antwoord zie je beide tonen (bijv. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervallen over grondtoon-pad (Strijkers ➔ Piano)</h5>\n          <p>Een warme <strong>strijkersklank</strong> houdt de grondtoon als harmonisch tapijt aan. Na een korte pauze speelt de <strong>piano</strong> de doeltoon erboven — met eigen schuifregelaars voor <strong>Grondtoon-pad</strong> (standaard 50%) en <strong>Interval</strong> om de balans op elk moment bij te stellen.</p>\n        </div>\n      </div>\n\n      <h3>Meer oefeningen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonatie:</strong> Boven een aangehouden toon klinkt een tweede toon. Is deze te laag, zuiver of te hoog?</li>\n        <li><strong>Intervallen lezen:</strong> Er staan twee noten op de notenbalk. Kies het bijpassende interval.</li>\n        <li><strong>Intervallen zingen:</strong> De begintoon klinkt en jij zingt het getoonde interval. Lauscher luistert mee via de microfoon.</li>\n        <li><strong>Intervallen spelen:</strong> Speel het getoonde interval op je keyboard of op het schermklavier.</li>\n      </ul>\n\n      <h3>Niveaus: Majeur, Mineur, Bereik, Chromatisch &amp; Aangepaste modus</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Beginner (Niveau 1 in Majeur / Mineur 1):</strong> Vier kenmerkende drieklank-intervallen: prime (<code>P1</code>), grote terts (<code>M3</code> in majeur) of kleine terts (<code>m3</code> in mineur), reine kwint (<code>P5</code>) en octaaf (<code>P8</code>).</li>\n        <li><strong>Onderste helft 1–4 (Niveau 2 in Majeur / Mineur 2):</strong> Het onderste tetrachord (4 intervallen): prime (<code>P1</code>), grote secunde (<code>M2</code>), grote of kleine terts (<code>M3</code> / <code>m3</code>) en reine kwart (<code>P4</code>).</li>\n        <li><strong>Bovenste helft 5–8 (Niveau 3 in Majeur / Mineur 3):</strong> Het bovenste tetrachord (4 intervallen): reine kwint (<code>P5</code>), grote of kleine sext (<code>M6</code> / <code>m6</code>), grote of kleine septiem (<code>M7</code> / <code>m7</code>) en octaaf (<code>P8</code>).</li>\n        <li><strong>Alle intervallen 1–8 (Niveau 4 in Majeur / Mineur 4):</strong> Alle 8 diatonische intervallen van de prime tot en met het octaaf in majeur of natuurlijk mineur.</li>\n        <li><strong>Op bereik:</strong> Vaste reeksen zonder de prime, zoals bij veel examens: eerst tot de kwint, dan tot het octaaf en ten slotte met de tritonus.</li>\n        <li><strong>Niveau 5 – Chromatisch:</strong> Alle 15 intervallen van de prime tot en met de grote none (<code>M9</code>), inclusief alle kleine/grote intervallen en de tritonus (<code>TT</code>).</li>\n        <li><strong>Vrije toonsoort &amp; modi (Eigen intervaltrainer):</strong> Kies een vaste <strong>grondtoon</strong> (<code>C</code> tot en met <code>B</code>) of <strong>Willekeurig</strong>, kies een <strong>toonladder of kerktoonsoort</strong> (<em>majeur/ionisch</em>, <em>natuurlijk/harmonisch/melodisch mineur</em>, <em>dorisch</em>, <em>frygisch</em>, <em>lydisch</em>, <em>mixolydisch</em>, <em>lokrisch</em>, <em>chromatisch</em>), selecteer een <strong>bereik</strong> (<em>Beginner</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>), of stel zelf 2 tot 8 intervallen samen — van de prime tot en met de grote decime (<code>M10</code>). Grondtoon, toonladder en bereik kun je ook live tijdens de oefening wijzigen via de badge rechtsboven.</li>\n      </ul>\n\n      <h3>Hoe intervalafkortingen werken</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Letter = Kwaliteit (rein, groot, klein), cijfer = toonafstand (<code>1</code>–<code>9</code>):</strong> Het cijfer telt het aantal stamtonen vanaf de begintoon (<code>1</code> = prime, <code>2</code> = secunde, <code>3</code> = terts … tot en met <code>9</code> = none), terwijl de letter ervoor de precieze grootte in halve tonen aangeeft.</li>\n        <li><strong><code>P</code> = Rein (Engels: Perfect):</strong> Geldt voor de prime (<code>P1</code>), kwart (<code>P4</code>), kwint (<code>P5</code>) en het octaaf (<code>P8</code>). Reine intervallen kennen geen groot/klein-variant — ze versmelten met een open, heldere klank.</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (Internationaal) of <code>G</code> &amp; <code>k</code> (Duits):</strong> Wordt gebruikt bij secundes (<code>2</code>), tertsen (<code>3</code>), sexten (<code>6</code>), septiemen (<code>7</code>) en nonen (<code>9</code>):<br>\n          – <strong>Hoofdletter <code>M</code></strong> (<em>Major</em>, Duits <strong><code>G</code></strong> = <em>Groß</em>) staat voor de grotere, helderdere variant (bijv. <code>M3</code> / <code>G3</code> = grote terts, 4 halve tonen).<br>\n          – <strong>Kleine letter <code>m</code></strong> (<em>Minor</em>, Duits <strong><code>k</code></strong> = <em>klein</em>) is altijd <strong>1 halve toon smaller</strong> en klinkt warmer of spannender (bijv. <code>m3</code> / <code>k3</code> = kleine terts, 3 halve tonen). Let goed op het verschil tussen <code>m</code> en <code>M</code> — ze staan voor totaal verschillende klanken!</li>\n        <li><strong><code>TT</code> = Tritonus:</strong> Het opvallende middelpunt van 6 halve tonen dat het octaaf precies middendoor deelt tussen <code>P4</code> en <code>P5</code>.</li>\n      </ul>\n      <p><em>Notatie wisselen:</em> Je kunt altijd schakelen tussen <strong>Internationaal (P / M / m)</strong> en <strong>Duits (P / G / k)</strong> via <strong>App-instellingen → Muzikale notatie → Intervalnaamgeving</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Meezingen, vergelijken &amp; examen</h4>\n        <p>De knop <strong>Meezingen</strong> bovenaan (met optionele neuriepauze) nodigt je stem uit om de afstand te voelen. Onderaan herhaalt <strong>Begintoon</strong> op elk moment de starttoon; na een fout spelen <strong>Jouw keuze</strong> en <strong>Gezocht</strong> beide intervallen vanaf precies dezelfde begintoon en in dezelfde richting. Gebruik <strong>Loop</strong> om eindeloos te herhalen (schakel <strong>Automatisch verder</strong> in bij de instellingen om bij een goed antwoord direct door te gaan naar de volgende vraag), probeer <strong>Alleen luisteren</strong> voor passieve herhaling, of doe het <strong>Categorie-examen</strong> voor majeur, mineur, beide gemengd, chromatisch, op bereik of je eigen toonsoort.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Uitleg • Akkoorden","title":"Zo werkt de akkoordtraining","lead":"Train je gehoor om akkoordkleuren direct te herkennen, zowel gebroken als arpeggio (omhoog en omlaag) als gelijktijdig als volle samenklank — en leer gericht horen welke akkoordtoon onderin de bas ligt.","sections":"\n      <h3>De oefeningen</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkoord-arpeggio (Omhoog ↗)</h5>\n          <p>De akkoordtonen klinken na elkaar van onder naar boven, zodat je elke terts, kwint en septiem glashelder kunt volgen — zodra je het goed hebt, voegt de app ze samen tot één vol akkoord.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akkoord-arpeggio (Omlaag ↘)</h5>\n          <p>Het akkoord rolt van boven naar beneden af. Ideaal om akkoordstructuren ook los van de gewone leesrichting te herkennen — na je antwoord klinkt het volledige akkoord gelijktijdig.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkoorden (Gelijktijdig)</h5>\n          <p>Drie tot vijf noten klinken tegelijk als één klankkleur. Luister naar de algehele helderheid of spanning — bij een goed antwoord klinkt een stijgend arpeggio dat elke noot laat horen (bijv. <code>C4 · E4 · G4 · B4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkoordomkeringen</h5>\n          <p>Herken welke akkoordtoon onderin als basstem ligt: <code>Bass: 1</code> (grondligging), <code>Bass: 3</code> (1e omkering), <code>Bass: 5</code> (2e omkering) of <code>Bass: 7</code> (3e omkering). De bastoon blijft steeds in het middenregister, zodat je op de klankkleur van de ligging let en niet op de absolute toonhoogte.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkoordtype + omkering</h5>\n          <p>Benoem beide tegelijk: tik het akkoordtype en de omkering in willekeurige volgorde aan – je antwoord wordt gecontroleerd zodra beide gekozen zijn. Onmogelijke combinaties zoals een drieklank in de 3e omkering zijn geblokkeerd; na een fout blijft het juiste deel geselecteerd.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazz-voicings</h5>\n          <p>Luister naar tertsen, septiemen en spanningstonen in wisselende liggingen en benoem het akkoordtype.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkoorden spelen</h5>\n          <p>Speel het getoonde akkoord op je keyboard of op het schermklavier, later ook met omkeringen en septiemakkoorden.</p>\n        </div>\n      </div>\n\n      <h3>Moeilijkheidsgraden: akkoordtypen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Instapniveau – Majeur of mineur:</strong> Alleen deze twee klankkleuren, helder of zacht. Ideaal voordat verminderd en overmatig erbij komen.</li>\n        <li><strong>Niveau 1 – Basisdrieklanken:</strong> De vier basisdrieklanken: majeur (<code>maj</code>), mineur (<code>m</code>), verminderd (<code>dim</code>) en overmatig (<code>aug</code>).</li>\n        <li><strong>Niveau 2 – Septiem &amp; sus:</strong> Voegt kwartvoorhouding (<code>sus4</code>), dominant septiemakkoord (<code>7</code>), groot septiemakkoord (<code>maj7</code>) en mineur-septiemakkoord (<code>m7</code>) toe.</li>\n        <li><strong>Niveau 3 – Uitgebreide vierklanken:</strong> Voegt <code>sus2</code>, halfverminderd (<code>m7♭5</code>), volledig verminderd (<code>°7</code>) en mineur-majeur-septiem (<code>m(maj7)</code>) toe.</li>\n        <li><strong>Niveau 4 – Jazz &amp; spanningstonen:</strong> Alle 15 akkoordkleuren, inclusief kleurrijke jazz-uitbreidingen zoals <code>maj9</code>, <code>7♭9</code> en <code>7♯9</code>.</li>\n        <li><strong>Niveau 5 – Vierstemmig op examenniveau:</strong> Majeur, mineur, overmatig, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> plus majeur en mineur met toegevoegde sext (<code>6</code>, <code>m6</code>) – in grondligging, vierstemmig in nauwe ligging tussen G3 en C6.</li>\n      </ul>\n\n      <h3>Moeilijkheidsgraden: omkeringen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Majeurdrieklank (3):</strong> Grondligging (<code>Bass: 1</code>), 1e omkering (<code>Bass: 3</code>) en 2e omkering (<code>Bass: 5</code>).</li>\n        <li><strong>Niveau 2 – Majeur &amp; mineur (3):</strong> Alle drie de liggingen door elkaar met zowel heldere majeur- als warme mineurdrieklanken.</li>\n        <li><strong>Niveau 3 – Septiemakkoorden (4):</strong> Vierstemmige septiemakkoorden (<code>7</code>, <code>maj7</code>, <code>m7</code>) inclusief de 3e omkering met de septiem in de bas (<code>Bass: 7</code>).</li>\n        <li><strong>Niveau 4 – Majeur, mineur &amp; verminderd (3):</strong> Nu ook met de verminderde drieklank. Overmatig ontbreekt bewust: de omkeringen daarvan klinken als andere overmatige drieklanken in grondligging.</li>\n        <li><strong>Niveau 5 – Vierstemmig, nauwe ligging:</strong> Bas plus drie bovenstemmen binnen één octaaf; de bastoon wordt verdubbeld.</li>\n        <li><strong>Niveau 6 – Vierstemmig, wijde ligging:</strong> De bovenstemmen zijn gespreid over meer dan een octaaf – zoals in een koorzetting.</li>\n      </ul>\n\n      <h3>Moeilijkheidsgraden: akkoordtype + omkering</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Drieklanken:</strong> Majeur, mineur en verminderd in grondligging, 1e of 2e omkering.</li>\n        <li><strong>Niveau 2 – Vierstemmige drieklanken:</strong> Dezelfde akkoorden in nauwe en wijde ligging.</li>\n        <li><strong>Niveau 3 – Septiemakkoorden:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> en <code>ø7</code> inclusief 3e omkering.</li>\n        <li><strong>Niveau 4 – Drieklanken &amp; septiemakkoorden:</strong> Alle zeven akkoordtypen gemengd, in nauwe en wijde ligging.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Oefentips</h4>\n        <p>Met <strong>Grondtoon</strong> hoor je op elk moment de grondtoon van het akkoord opnieuw; na een fout laten <strong>Jouw keuze</strong> en <strong>Doel</strong> beide akkoorden op exact dezelfde grondtoon horen, en bij omkeringen isoleert <strong>Bastoon horen</strong> de laagste stem heel zuiver. Je kunt ook <strong>Loop</strong>, <strong>Alleen luisteren</strong> en het <strong>Categorie-examen</strong> inschakelen.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Uitleg • Melodieën","title":"Zo werkt de melodietraining","lead":"Hier combineer je je solfège-gehoor met echt maatgevoel rechtstreeks op de notenbalk: na een korte cadens en één maat aftellen hoor je een frase en los je die noot voor noot op. Daarnaast zijn er oefeningen om frasen te vergelijken, afzonderlijke stemmen eruit te pikken en te zingen.","sections":"\n      <h3>Melodieën op het gehoor oplossen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadens, aftellen &amp; notenbalk:</strong> Een vaste akkoordprogressie van 4 akkoorden (<code>I – vi – IV – V</code> in majeur, <code>i – VI – iv – V</code> in mineur) stemt je gehoor af op de toonsoort, gevolgd door 1 maat aftellen en een korte frase die direct op de notenbalk verschijnt.</li>\n        <li><strong>2. Kiesbare stijlen:</strong> Op het categoriescherm kies je uit <strong>Ritmische melodie</strong> (de nootwaarden staan al op de notenbalk terwijl je de toonhoogte oplost), <strong>Volledig dictee</strong> (los zowel de toonhoogte op het klavier <em>als</em> de nootwaarde — <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> — eronder in willekeurige volgorde op) of <strong>Gelijkmatig (basis)</strong> (gelijkmatige halve noten voor een rustige start).</li>\n        <li><strong>3. Stap voor stap op de notenbalk oplossen:</strong> Zodra een noot helemaal is opgelost, verschijnt de <strong>solfègenaam</strong> (of het trapcijfer <code>1–7</code>) onder de notenbalk en springt de focus naar het volgende vraagteken.</li>\n        <li><strong>4. Opnieuw afspelen &amp; direct op noten tikken:</strong> Tik op elk moment op <strong>▶ Afspelen</strong> om de hele frase opnieuw te horen terwijl opgeloste noten zichtbaar blijven. <strong>Toon opnieuw</strong> (of tikken op een opgeloste/huidige noot direct op de notenbalk) laat alleen die noot horen met een korte pulsreferentie.</li>\n      </ul>\n\n      <h3>Niveaus, toonsoorten &amp; bediening</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Do–Fa:</strong> Korte frasen uit het onderste tetrachord (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Niveau 2 – Sol–Do:</strong> Korte frasen gericht op het bovenste spanningsgebied (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Niveau 3 – Hele toonsoort:</strong> Alle zeven solfège-trappen (<code>Do</code> tot en met <code>Do</code>).</li>\n        <li><strong>Niveau 4 – Harmonisch mineur:</strong> De mineurladder met een verhoogde 7e trap als leidtoon (<code>Ti</code>).</li>\n        <li><strong>Niveau 5 &amp; 6 – Lange frasen:</strong> Meer noten en drieklanksprongen, eerst in majeur en daarna in harmonisch mineur.</li>\n        <li><strong>Toonsoort en bereik:</strong> Boven de niveaulijst kies je <strong>C-majeur / c-mineur</strong> of <strong>Willekeurige toonsoorten</strong>, en <strong>1 octaaf</strong> of <strong>Meerdere octaven</strong>. De voortgang wordt voor elke combinatie afzonderlijk bijgehouden. ‘Ook geoefend’ bij een niveau noemt de andere combinaties die je al kent.</li>\n        <li><strong>Hulpmiddelen:</strong> Boven de notenbalk bedien je <strong>Toonsoort</strong>, <strong>Puls: Aan/Uit</strong> en <strong>Tempo (BPM)</strong>; eronder staan <strong>Tonica (Do)</strong>, <strong>Auto-volgende</strong> (linksonder), <strong>Alleen luisteren</strong> en het <strong>Categorie-examen</strong>.</li>\n      </ul>\n\n      <h3>Frasen vergelijken en kenmerken herkennen</h3>\n      <p><strong>Fouten horen:</strong> Vergelijk A met B. In niveau 3 vormen telkens twee tellen één maat. In niveau 5 hoor je maar één versie. Tel van linksaf om de verkeerde noot in de notatie te vinden.</p>\n      <p><strong>Muzikale kenmerken:</strong> Wordt de frase luider of zachter? Let op stiltes tussen de noten om de articulatie te beoordelen en op de tijd tussen de aanzetten voor het tempo. De terts boven de slotnoot helpt je majeur van mineur te onderscheiden.</p>\n\n      <h3>Meerstemmig, jazz en zingen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Stemmen eruit halen:</strong> Meerdere stemmen klinken tegelijk. Kies de notatie van de gevraagde stem.</li>\n        <li><strong>Twee luistervragen:</strong> Luister naar één frase en beantwoord beide vragen voordat je controleert.</li>\n        <li><strong>Jazzfrasen:</strong> Korte jazzmotieven, van herkennen en aanvullen tot swingdictee.</li>\n        <li><strong>Een stem nazingen:</strong> Luister naar meerdere stemmen en zing daarna zelf de gevraagde stem na. Alleen de volgorde van de toonhoogtes telt.</li>\n        <li><strong>Melodieën nazingen:</strong> Lauscher speelt een korte melodie voor en jij zingt die na. Via de microfoon krijg je op elke noot feedback.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Hoe het werkt • Solfège","title":"Zo werkt functionele solfège","lead":"Solfège met verplaatsbare Do traint je relatieve gehoor in majeur en mineur: je leert elke toonladdertrap (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te of trapcijfers) te herkennen aan zijn kenmerkende spanning en oplossingsdrang binnen een toonsoort.","sections":"\n      <h3>Hoe elke ronde werkt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Contextcadens:</strong> Een korte referentiecadens stemt je gehoor zuiver af op de toonsoort — <code>I – vi – IV – V</code> in majeur of <code>i – VI – iv – V</code> in mineur.</li>\n        <li><strong>2. Doeltrap:</strong> Na een korte pauze hoor je één losse toonladdertrap uit het actieve toonbereik.</li>\n        <li><strong>3. Speel het op het klavier:</strong> Alleen actieve tonen hebben een label (majeur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mineur: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>, of optioneel <em>trapnummers</em>), netjes omlijst door één randtoets aan elke kant; inactieve toetsen blijven gedimd.</li>\n        <li><strong>4. Stille fouten &amp; natuurlijke oplossing:</strong> Verkeerde toetsen worden stil gemarkeerd zodat je toongeheugen zuiver blijft. De juiste toets licht op en speelt automatisch de oplossing terug naar de tonica (<code>Do–Fa</code> omlaag, <code>Sol–Ti/Te</code> omhoog).</li>\n      </ul>\n\n      <h3>Trappen zingen</h3>\n      <p>Hier zing je zelf: na de cadens verschijnt er een toonladdertrap en die zing je met je stem. Lauscher luistert mee via de microfoon.</p>\n\n      <h3>Majeur, mineur &amp; eigen toonsoort (niveau-opbouw)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 &amp; 2 – Toonladderhelften (elk 4 tonen):</strong> Een rustige start met slechts 4 actieve toetsen — eerst de onderste helft <code>Do–Fa</code> en daarna de bovenste helft <code>Sol–Do</code> in een vaste toonsoort <code>C Major</code> of <code>C Minor</code>.</li>\n        <li><strong>Niveau 3 &amp; 4 – Volledige toonladder (1 octaaf):</strong> Alle 7 trappen in vast <code>C Major</code> / <code>C Minor</code> (niveau 3) of in een vaste willekeurige toonsoort voor de hele sessie (niveau 4).</li>\n        <li><strong>Niveau 5 &amp; 6 – Meerdere octaven:</strong> De doeltonen springen naar lagere of hogere octaven — in vast <code>C Major</code> / <code>C Minor</code> (niveau 5) of in een vaste willekeurige toonsoort (niveau 6).</li>\n        <li><strong>Niveau 7 &amp; 8 – Toonsoortwisselingen:</strong> Na elk goed antwoord moduleert de oefening naar een gloednieuwe toonsoort — eerst binnen 1 octaaf (niveau 7) en daarna over meerdere octaven (niveau 8).</li>\n        <li><strong>Volledig in majeur &amp; mineur:</strong> Alle niveaus zijn spiegelbeeldig beschikbaar voor zowel majeur als natuurlijk mineur.</li>\n        <li><strong>Eigen toonsoort (majeur &amp; mineur):</strong> Kies vrij voor majeur of mineur, een van de 12 toonsoorten (of willekeurig), het toonbereik (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Full Scale</code>) en het octaafregister — voor de start of op elk moment via de klikbare badge rechtsboven in de oefening.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hulpmiddelen, meezingen, notatie &amp; examen</h4>\n        <p>Bovenaan nodigt de knop <strong>Meezingen</strong> (optioneel met neuriepauze) je uit om terug te zingen naar Do / 1, met <strong>BPM</strong> er direct naast. Boven het klavier staan de <strong>toonsoort-badge</strong> (tik voor de majeur- of mineurdrieklank op de tonica), <strong>Tonica (Do)</strong> en <strong>Toon herhalen</strong>. Onderaan herhaalt de <strong>Loop-knop</strong> de doeltoon elke 3 seconden, en <strong>Alleen luisteren</strong> onthult en lost de toon automatisch op. Wissel op elk moment tussen <strong>Lettergrepen</strong> en <strong>Cijfers</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) of <strong>Automatisch volgende</strong> in de <strong>App-instellingen</strong> — en doe het <strong>Categorie-examen</strong> voor majeur, mineur, helften, majeur &amp; mineur gemengd, of je eigen toonsoort.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Handleiding • Ritme","title":"Zo werkt de ritmetraining","lead":"Train puls en maatgevoel, ritmisch dictee, natikken &amp; van blad tappen en groovegevoel — overzichtelijk genoteerd op een eenlijnige percussienotenbalk en in realtime aan te passen via het tempo (BPM).","sections":"\n      <h3>De oefeningen in vogelvlucht</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Maatsoort &amp; metrum:</strong> Luister naar twee maten percussie (met een geaccentueerde tel <code>1</code>) en onderscheid <code>4/4</code> &amp; <code>3/4</code> (niveau 1), <code>2/4</code> &amp; <code>6/8</code> (niveau 2) en onregelmatige maatsoorten <code>5/4</code> &amp; <code>7/8</code> (niveau 3). Gebruik <strong>Kwartpuls</strong> op elk moment als neutraal referentiepunt.</li>\n        <li><strong>Ritmedictee:</strong> Na één maat voortellen klinkt een ritme op de clave. Tot en met niveau 4 los je één patroon tel voor tel op, van kwartnoten, achtsten &amp; rusten via offbeats &amp; triolen tot zestiende noten en syncopen. Vanaf niveau 5 hoor je meerdere maten en kies je bij elke maat de juiste notatie. <strong>Metronoom (1–4)</strong>, <strong>Tel herhalen</strong> of <strong>Maat herhalen</strong> en <strong>Automatisch volgende</strong> helpen je verder.</li>\n        <li><strong>Puls en echo:</strong> Tik mee met de puls totdat alle vakjes vol zijn. Later benoem je ook de maatsoort of herhaal je twee maten als echo.</li>\n        <li><strong>Ritme natikken:</strong> Lauscher telt voor en speelt het patroon voor, daarna tik je het na op de <strong>Tap-pad</strong> (of <code>Spacebar</code>). <strong>Klik: Aan/Uit</strong> en <strong>Patroon afspelen</strong> helpen je op weg; op niveau 4 (<em>Blinde modus</em>) valt de klik weg tijdens jouw beurt.</li>\n        <li><strong>Ritmes van blad tikken:</strong> Hier is geen audiovoorbeeld. Lees het ritme rechtstreeks van de notenbalk af en tik het na 1 maat voortellen mee met de metronoom (niveau 4: <em>Zonder metronoom</em>).</li>\n        <li><strong>Tijdlijn:</strong> Na het tappen zie je bij elke tel of deze <code>exact</code>, <code>close</code>, <code>missed</code> of <code>extra</code> was.</li>\n        <li><strong>Groove, accenten &amp; microtiming:</strong> Niveau 1 herkent <em>groovestijlen</em> (mars, backbeat, syncope, swing, 3 tegen 2), niveau 2 zoekt het <em>offbeat cowbell-accent</em> (<code>1</code>–<code>4+</code>), niveau 3 traint <em>microtiming (±55 ms)</em> en niveau 4 <em>pro-timing (±28 ms)</em> (te vroeg / gehaast, strak in the pocket of laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Oefentips &amp; categorie-examen</h4>\n        <p>Begin bij <strong>Ritme natikken</strong> met de <strong>klik AAN</strong> rond 80–95 BPM en zet linksonder zo nodig <strong>Automatisch volgende</strong> aan. Zodra je interne klok stevig zit, waag je je aan de <strong>Blinde modus</strong>, <strong>Ritmes van blad tikken zonder metronoom</strong>, <strong>Alleen luisteren</strong> of het <strong>Categorie-examen</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Handleiding • Productie & Mixing","title":"Zo werkt de productie- & mixingtraining","lead":"Train je studiogehoor van de basis tot in de bandmix: zuivere sinustonen en roze-ruis-EQ, plus stereobeeld, EQ-boost/cut, volumebalans, galmdiepte en compressie op echte meersporengrooves.","sections":"\n      <h3>De oefeningen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Frequenties herkennen (sinustoon):</strong> Luister naar een uitgebalanceerde sinustoon tussen subbas (<code>63 Hz</code>) en luchtig hoog (<code>12 kHz</code>) over <strong>5 banden</strong>, <strong>8 octaafbanden</strong> of <strong>12 banden</strong> en plaats hem juist. Met <strong>“Ref: 1 kHz”</strong> kalibreer je je oor op elk moment opnieuw.</li>\n        <li><strong>EQ-boost in roze ruis:</strong> Bij <strong>vrij oefenen</strong> start de roze ruis meteen doorlopend met de versterkte doel-EQ (Niveau 1: Brede EQ <code>+10 dB / Q 1,6</code>, Niveau 2: Octaaf-EQ <code>+8,5 dB / Q 2,6</code>, Niveau 3: Chirurgisch <code>+7 dB / Q 4,2</code>). Via de bovenste kaart <strong>Neutraal</strong> of de knop <strong>“Neutraal luisteren”</strong> schakel je op elk moment over naar neutrale ruis. In de modus <strong>Alleen luisteren</strong> speelt de app eerst kort <em>neutrale ruis</em>, daarna langer de <em>EQ-boost</em> en toont na een korte denkpauze automatisch de band.</li>\n        <li><strong>Stereobeeld &amp; panorama:</strong> Luister naar korte meersporige bandarrangementen (bijv. <em>soul-funk, akoestische pop, jazz-bossa, chamber pop</em>) en plaats het gezochte instrument tussen links en rechts: <strong>Niveau 1</strong> vraagt om <strong>5 zones</strong> (<code>L 100%</code> tot <code>R 100%</code>), <strong>Niveau 2</strong> verfijnt naar <strong>7 nuances</strong>, <strong>Niveau 3</strong> gebruikt een <strong>traploze regelaar</strong> (<code>±15%</code> tolerantie) en <strong>Niveau 4</strong> laat je <strong>3 instrumenten tegelijk</strong> op het podium plaatsen. De <strong>eindeloze herhaling (Loop)</strong> staat automatisch aan; met <strong>“L / R-test”</strong> controleer je de kanten van je koptelefoon, en na het oplossen tonen het <strong>halfronde podium</strong> en <strong>“Volledige mix” / “Solo”</strong> de hele mix.</li>\n        <li><strong>EQ in bandmix (Boost &amp; Cut):</strong> Hoor parametrische EQ-ingrepen direct op de band-som of op één spoor – van <strong>5 hoofdbanden (+Boost)</strong> via <strong>Boost &amp; Cut</strong> en <strong>7 banden</strong> tot het <strong>enkele spoor in de mix</strong> (met live A/B-schakelaar tegenover <strong>Neutraal</strong> en solovergelijking na het oplossen).</li>\n        <li><strong>Volumebalans:</strong> Schat niveau-afwijkingen van een instrument in <strong>5 of 7 dB-zones</strong> in, of schuif op <strong>Niveau 3 en 4</strong> één of twee instrumenten met <strong>live-faders</strong> precies naar de uitgebalanceerde referentiebalans (<code>±1,5 dB</code> tolerantie).</li>\n        <li><strong>Galmdiepte &amp; ruimte:</strong> Herken de derde dimensie in de mix – hoe dichtbij of diep een instrument in de ruimte staat (<strong>3 of 4 dieptelagen</strong>), onderscheid <strong>ruimtegroottes</strong> (<em>Droog · Kleine ruimte · Plate · Grote zaal</em>) en plaats op <strong>Niveau 4</strong> <strong>3 instrumenten</strong> van voor naar achter in de ruimte.</li>\n        <li><strong>Compressie &amp; dynamiek:</strong> Train dynamisch luisteren zonder luidheidstruc (met automatische luidheidscompensatie): herken in de <strong>A/B-vergelijking</strong> de gecomprimeerde mix, onderscheid <strong>compressiesterkte</strong>, <strong>attacktijd</strong> (<em>Snel / zacht</em> vs. <em>Langzaam / pittig</em>) en <strong>dynamiekkarakter</strong> (<em>Punchy · Zacht · Pompend</em>) – na het oplossen met curve en live gain-reductionmeter.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Koptelefoon, gehoorbescherming &amp; examen</h4>\n        <p>Voor <strong>Stereobeeld &amp; panorama</strong> zijn een gesloten of open <strong>koptelefoon</strong> (of netjes uitgelijnde studiomonitoren) aanbevolen; de bandmix-oefeningen zijn bovendien zo gekalibreerd dat ze ook onderweg op mobiele apparaten duidelijk hoorbaar blijven. Een -14 dBFS beschermingslimiter, luidheidscompensatie rond 2–4 kHz en zachte fades voorkomen vermoeiende pieken. Na fouten helpen <strong>Waarom? (met antwoord)</strong>, directe <strong>Neutraal-vergelijking</strong> en in het stereobeeld een zachte <strong>focusversterking</strong> van het gezochte instrument. Zodra je zeker bent, test je jezelf in het <strong>Categorie-examen</strong> – tot aan de studiomix-examens <strong>Niveau 5 (EQ &amp; balans)</strong> en <strong>Niveau 6 (Ruimte &amp; dynamiek)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Hoe het werkt • Toonladders & modi","title":"Zo werkt de training voor toonladders & modi","lead":"Sla het droge stampen van grepen op de toets over: hoor elke kerktoonladder in levendige muzikale kleur — verankerd op één grondtoon of getransponeerd naar andere toonsoorten, optioneel met een aangehouden strijkersklank op de grondtoon eronder.","sections":"\n      <h3>De oefeningen in vogelvlucht</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Modus / toonladder herkennen:</strong> Eerst klinkt een neutrale <strong>ankerkwint</strong> (grondtoon + kwint, bewust zonder terts), gevolgd door de stijgende 8-tonige toonladder: Niveau 1 behandelt 4 basismodi (<code>Ionian, Aeolian, Dorian, Mixolydian</code>), Niveau 2 behandelt alle 7 in <code>C</code>, en Niveau 3 wisselt van grondtoon.</li>\n        <li><strong>Karaktertoon &amp; klankkleur:</strong> Na de ankerkwint benadrukt een korte melodische wending de kenmerkende toon van elke modus (<code>♯4</code> lydisch, <code>♭7</code> mixolydisch, <code>♮6</code> dorisch, <code>♭2</code> frygisch, of de leidtoon <code>♮7</code> in <strong>harmonisch mineur</strong>) — verdeeld over majeurmodi (Niveau 1), mineurmodi (Niveau 2) en alle 7 + harmonisch mineur op willekeurige grondtonen (Niveau 3).</li>\n        <li><strong>Modale cadensen &amp; akkoordpendels:</strong> Hoor kenmerkende modale lussen van twee of drie akkoorden (<code>i – IV</code> dorisch, <code>I – ♭VII</code> mixolydisch, <code>I – II</code> lydisch, <code>i – ♭II</code> frygisch) — beginnend met 4 standaard akkoordpendels in <code>C</code> (Niveau 1) tot alle 6 getransponeerde modale akkoordpendels (Niveau 2). Een akkoordpendel is hier een korte akkoordreeks die de kleur van de modus hoorbaar maakt.</li>\n        <li><strong>Toonladders &amp; modi spelen:</strong> Speel de getoonde toonladder stap voor stap omhoog, op je eigen keyboard of op het klavier op het scherm. Majeur en mineur komen eerst, daarna de kerktoonladders, en vervolgens harmonisch en melodisch mineur en de pentatonische toonladders.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Grondtoonklank, ankerkwint &amp; vergelijken</h4>\n        <p>Vergelijk modi in het begin vanaf <strong>dezelfde grondtoon</strong> (bijv. <strong>C-ionisch</strong> vs. <strong>C-mixolydisch</strong>). Schakel bovenaan <strong>“Grondtoonklank: Aan/Uit”</strong> in om onder elke opdracht een warme strijkersklank te laten doorklinken; tik op elk moment op <strong>“Ankerkwint”</strong> (of de linker kaart), en gebruik na een fout <strong>Jouw keuze</strong> en <strong>Gezocht</strong> om beide modi over precies die grondtoon te horen. <strong>Loop</strong>, <strong>Alleen luisteren</strong> en het <strong>Categorie-examen</strong> staan ook klaar.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Hoe het werkt • Stemopwarming","title":"Zo werkt de begeleide stemopwarming","lead":"Gemaakt voor koorrepetities, zanglessen en thuis oefenen: kies een van de 5 stembereiken (SATB) en start een van de 7 gestructureerde programma’s — compleet met een ademhalingsbol voor het tempo, een live klavier en directe toonsoortregeling.","sections":"\n      <h3>7 kiesbare programma’s &amp; 4 warming-upfasen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 programma’s om uit te kiezen:</strong> Kies <strong>Arpeggio &amp; registertraining</strong> voor beweeglijkheid, <strong>Toonladders (majeur &amp; mineur)</strong>, <strong>Adem &amp; ademsteun</strong> (4–7–8 ontspanning, Farinelli-ademladder 4–10 s, lang aanhoudend sissen tot 20 s &amp; kernpuls tot aanhouden), <strong>Stemsirenes &amp; registerflow</strong> (vloeiend glijden met live-toonhoogtecurve), <strong>Compacte warming-up (~3 min.)</strong> als snelle lesopener, de <strong>Complete stemwarming-up van 5 min.</strong> (alle 4 fasen incl. majeur- &amp; mineurladders) of <strong>Kooradem &amp; intonatie</strong>.</li>\n        <li><strong>Fase 1 – Adem &amp; lichaam:</strong> Een ritmische adembol op <code>ffff / ssss</code> en zachte ritmische articulatiepulsen (<code>P – T – K</code>) maken de ademsteun wakker zonder druk op de keel te zetten.</li>\n        <li><strong>Fase 2 – Resonantie &amp; plaatsing:</strong> Ontspannen neuriën / liptrillers (<code>Mmm / Brrr</code>) en dalende zuchten over een kwint (<code>5–4–3–2–1</code>) mengen borst- en kopresonantie zachtjes.</li>\n        <li><strong>Fase 3 &amp; 4 – Toonladders, arpeggio’s &amp; koorklank:</strong> Volledige octaaf-toonladders in <strong>majeur evenals natuurlijk, harmonisch &amp; melodisch mineur</strong> plus drieklank- en octaafarpeggio’s moduleren automatisch per halve toon in je gekozen bereik <strong>Koor midden, Sopraan, Alt, Tenor of Bas</strong>, gevolgd door een klinkerwandeling (<code>Oe → O → A → E → Ie</code>) en een gelaagd SATB-slotakkoord.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Live-bediening &amp; klavier</h4>\n        <p>Gebruik de chips bovenaan op elk moment om te wisselen tussen <strong>Stembereik (SATB)</strong>, <strong>Klank</strong> (Piano, Piano + stem of Stem) en <strong>Tempo</strong>, of spring direct tussen onderdelen via de <strong>fase-pills</strong>. Tik tijdens een oefening op <strong>“−1 / +1 halve toon”</strong> en <strong>“Opnieuw”</strong>, of speel losse referentietonen direct op het <strong>live-klavier</strong> hieronder.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Uitleg • Notatie & noten lezen","title":"Zo werkt de notenleestraining","lead":"Lees noten, intervallen en akkoorden in verschillende sleutels, schrijf ze zelf en noteer op gehoor wat je hoort.","sections":"\n      <h3>Noten lezen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Losse noten:</strong> In de <strong>Vioolsleutel</strong>, <strong>Bassleutel</strong>, <strong>Altsleutel</strong>, <strong>Tenorsleutel</strong>, <strong>Gemengde sleutels</strong> (wisselt elke 3 noten met een kleine sleutelaanduiding) en de tweeregelige <strong>Dubbele notenbalk</strong> (viool- + bassleutel verbonden door een piano-accolade) markeert de meest linkse strook de doelnoot. Speel deze op het klavier hieronder om het juiste octaaf te horen en door te gaan.</li>\n        <li><strong>Akkoorden lezen:</strong> Gestapelde drieklanken en septiemakkoorden verschijnen op de notenbalk. In plaats van losse toetsen kies je passende <strong>akkoordsymbool-tegels</strong> (bijv. <code>E, Em, E7, Esus4</code>): Niveau 1 (Drieklanken in vioolsleutel), Niveau 2 (Drieklanken in bassleutel), Niveau 3 (Omkeringen in beide sleutels) en Niveau 4 (Alle typen &amp; septiemakkoorden).</li>\n        <li><strong>Intervallen lezen:</strong> Melodische noten staan naast elkaar, harmonische noten boven elkaar. Tel beide noten mee. Vanaf niveau 3 benoem je ook de hoedanigheid. Willekeurige toonsoorten wisselen na acht paren.</li>\n        <li><strong>Van blad lezen met voortekens:</strong> Lees hele frasen met kruisen of mollen aan het begin van de notenbalk.</li>\n        <li><strong>Van blad zingen:</strong> Je hoort de eerste noot en zingt de noten in je eigen tempo. De microfoon controleert de toonhoogtes.</li>\n        <li><strong>Foute keuzes &amp; Overslaan:</strong> Foute toetsen of tegels worden als fout gemarkeerd en zetten de reeks stil, zodat je rustig de positie op de notenbalk, de sleutel of de omkering kunt controleren. Tik op <strong>Overslaan</strong> om het antwoord te zien en verder te gaan.</li>\n      </ul>\n\n      <h3>Noten schrijven</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intervallen schrijven:</strong> Tik de tweede noot op de notenbalk, kies het voorteken en controleer het.</li>\n        <li><strong>Akkoorden schrijven:</strong> Zet de ontbrekende noten in nauwe ligging boven de bas. Om een noot te wijzigen, selecteer je deze hieronder.</li>\n        <li><strong>Toonladders schrijven:</strong> De acht noten staan er al. Zet de kruisen en mollen die nog ontbreken en luister naar je toonladder voordat je hem controleert.</li>\n      </ul>\n\n      <h3>Dictees</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Open plekken in melodie:</strong> Luister naar de hele melodie, kies een lege plek en tik de toonhoogte op de notenbalk. Het ritme is gegeven.</li>\n        <li><strong>Ritme noteren:</strong> Schrijf elke maat vrij op de ritmeregel, met nootwaarden, rusten, punteringen, overbindingen en triolen.</li>\n        <li><strong>Vrij melodiedictee:</strong> Kies een nootwaarde en tik de toonhoogte op de notenbalk. Hier noteer je zowel het ritme als de noten zelf.</li>\n        <li><strong>Tweestemmig dictee:</strong> Twee stemmen klinken samen. Eerst noteer je er één, later allebei.</li>\n      </ul>\n\n      <h3>Muziektheorie en tabulatuur</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Toonsoort bepalen:</strong> Lees de toonsoort af aan de voortekens. Dezelfde voortekening kan voor majeur of mineur staan.</li>\n        <li><strong>Toonladder herkennen:</strong> De halve tonen verraden het type.</li>\n        <li><strong>Maatsoort lezen:</strong> Elke haak markeert één tel. Zo heeft 2/2 (alla breve) twee tellen van een halve noot en 4/4 vier tellen van een kwartnoot.</li>\n        <li><strong>Symbolen &amp; speelaanwijzingen:</strong> Dynamiek, tempo, articulatie, versieringen en navigatietekens zoals <strong>Segno</strong> en <strong>Coda</strong>. Om ze op te zoeken open je <strong>Voordrachtstekens &amp; symbolen</strong> in de kennishub, met audiovoorbeelden.</li>\n        <li><strong>Tabulatuur:</strong> Lees cijfers en akkoorden voor gitaar en bas, plaats vingerzettingen en noteer frasen op gehoor. Hiervoor zijn aparte handleidingen beschikbaar.</li>\n      </ul>\n\n      <h3>Moeilijkheidsgraden &amp; vaste voortekens</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Losse noten:</strong> Niveau 1 (5 notenbalklijnen &amp; 4 tussenruimten), Niveau 2 (<code>±2 Ledger Lines</code>), Niveau 3 (<code>±3 Ledger Lines</code>) en Niveau 4 met toevallige kruisen/mollen (<code>♯</code>/<code>♭</code>) of <strong>herstellingstekens (<code>♮</code>)</strong> wanneer een toonsoort actief is — in internationale (<code>B / B♭ / F♯</code>) of Duitse notatie (<code>H / B / Fis</code>).</li>\n        <li><strong>Vaste voortekens (1–6 ♯/♭):</strong> Kies een losse toonsoort of een wisselende selectie (Makkelijk, Gemiddeld, Alle 12) op de pagina Notatie of via de knop <strong>Toonsoort</strong> in de kopbalk. Kruisen en mollen staan net als in echte bladmuziek alleen bij de sleutel.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Audiobediening, Alleen luisteren &amp; Examen</h4>\n        <p>Boven het invoerveld kun je met <strong>Nootgeluid: Aan/Uit</strong> de weergave volledig dempen als je geluidloos van blad wilt lezen. Hieronder geeft <strong>▶ Noot beluisteren</strong> / <strong>▶ Akkoord beluisteren</strong> een optionele geluidshint bij vrij oefenen — in het <strong>Categorie-examen</strong> verandert dit in <strong>▶ Ankertoon</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) zodat het antwoord niet wordt verklapt. Rechts start <strong>Alleen luisteren</strong> automatisch van blad lezen op het door jou gekozen <strong>Tempo</strong> (<em>Zeer langzaam</em> tot <em>Zeer snel</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Handleiding • Tabulatuur","title":"Zo werkt “Tabs lezen”","lead":"Een tab laat je zien waar je moet spelen. Hier leer je de snaar en de noot te benoemen.","sections":"\n      <h3>Zo werkt een ronde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Bekijk het eerste cijfer:</strong> De vraag gaat altijd over het eerste, dikgedrukte cijfer. De lichte cijfers erna komen daarna.</li>\n        <li><strong>2. Antwoorden:</strong> Op niveau 1 tik je op de snaar, vanaf niveau 2 op de noot op het klavier. Het octaaf speelt geen rol.</li>\n        <li><strong>3. Luisteren:</strong> Na een goed antwoord klinkt de noot en schuift de reeks op. Tik op <strong>Noot horen</strong> om hem alvast te horen.</li>\n        <li><strong>4. Fouten:</strong> Het speelveld laat zien hoe je naar het antwoord telt. Dezelfde plek komt later nog eens terug.</li>\n      </ul>\n\n      <h3>De vier niveaus</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 1, lijnen en snaren:</strong> Bovenaan ligt de hoge e-snaar, onderaan de lage E-snaar. Snaar 1 is de hoogste.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 1, lijnen en snaren:</strong> Bovenaan ligt de hoge G-snaar, onderaan de lage E-snaar. Snaar 1 is de hoogste.</li>\n        <li><strong>Niveau 2, noten tot en met de 3e fret:</strong> Tel vanaf de losse snaar omhoog, elke fret is een halve toon.</li>\n        <li><strong>Niveau 3, eerste positie met ♯ en ♭:</strong> Nu doen alle noten tot en met de 4e fret mee.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 4, fret 5 tot en met 12:</strong> De 5e fret klinkt als de eerstvolgende hogere losse snaar; op de G-snaar is dat al de 4e fret. Bij de 12e fret begint de naam van de snaar opnieuw.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 4, fret 5 tot en met 12:</strong> De 5e fret klinkt als de eerstvolgende hogere losse snaar. Bij de 12e fret begint de naam van de snaar opnieuw.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Oefenen zonder geluid</h4>\n        <p>Met <strong>Nootgeluid: Aan/Uit</strong> boven de antwoorden zet je het geluid na elk antwoord uit. <strong>Alleen luisteren</strong> speelt de cijfers achter elkaar voor en geeft je het antwoord.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Handleiding • Tabulatuur","title":"Zo werkt “Tab op het gehoor”","lead":"Je hoort een korte frase en kijkt welke tab daarbij past. Zo merk je ook bij tabs van internet meteen of een cijfer niet klopt.","sections":"\n      <h3>Zo werkt een ronde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Luisteren:</strong> Tik op <strong>Afspelen</strong>. Alle drie de tabs beginnen op dezelfde plek. <strong>Eerste noot</strong> speelt alleen de eerste noot, <strong>Frase</strong> speelt alles nog eens.</li>\n        <li><strong>2. Vergelijken:</strong> Zoek de plekken waar de tabs van elkaar verschillen en luister daar heel goed.</li>\n        <li><strong>3. Antwoorden:</strong> Tik op de bijpassende tab. De frase klinkt daarna nog een keer en de markering loopt mee. Met een tik ga je meteen door.</li>\n        <li><strong>4. Fouten:</strong> Het afwijkende cijfer krijgt een kader. Met <strong>Jouw keuze</strong> en <strong>Gezocht</strong> hoor je ze allebei ter vergelijking. Dezelfde frase komt later nog eens terug.</li>\n      </ul>\n\n      <h3>De vier niveaus</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, omhoog of omlaag:</strong> Drie of vier noten. Het gaat erom waar de melodie stijgt en waar hij daalt.</li>\n        <li><strong>Niveau 2, precies de juiste fret:</strong> Vijf noten. Eén cijfer zit er een of twee frets naast, of twee noten zijn omgewisseld.</li>\n        <li><strong>Niveau 3, riffs met ritme:</strong> Eén maat na vier zachte tikken vooraf. Stokken en balken laten zien welke noten kort zijn.</li>\n        <li><strong>Niveau 4, fouten vinden:</strong> Nu is er maar één tab, en één cijfer daarin klopt niet. Zoek de noot die anders klinkt. De eerste klopt altijd. Na een fout vergelijk je <strong>Zoals genoteerd</strong> met <strong>Zoals gespeeld</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Te snel?</h4>\n        <p>Zet het tempo wat lager. Meeneuriën helpt: als je een noot zingt, merk je makkelijker of de volgende hoger of lager ligt.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Lage tonen goed horen</h4>\n        <p>Zet bij voorkeur een koptelefoon op. Uit een telefoonspeaker klinken lage basnoten maar zachtjes.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Handleiding • Tabulatuur","title":"Zo werkt “Speeltekens”","lead":"Cijfers vertellen waar je je vingers zet. Tekens vertellen hoe de noot wordt gespeeld. Hier leer je beide vormen: gedrukt en zoals ze in tabs van internet staan.","sections":"\n      <h3>Zo verloopt een ronde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lezen:</strong> Soms zie je een teken en zoek je de betekenis, soms is het andersom. <strong>Hint</strong> geeft je een tip.</li>\n        <li><strong>2. Antwoorden:</strong> Het podium toont dan de naam van het teken en je hoort hoe het klinkt. Vooraf zou dat allebei de oplossing verraden.</li>\n        <li><strong>3. Fouten:</strong> Je krijgt te zien bij welk teken jouw keuze hoort en kunt het opnieuw proberen. Beide komen later terug.</li>\n      </ul>\n\n      <h3>Niveau 1: Basistekens</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Losse snaar</strong> <code>0</code>: Je speelt de snaar zonder deze in te drukken.</li>\n        <li><strong>Gedempte toon</strong> <code>x</code>: De greephand raakt de snaar alleen maar aan. Je hoort een klik, geen duidelijke toon.</li>\n        <li><strong>Cijfers boven elkaar:</strong> Je slaat alle tonen tegelijkertijd aan.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Je slaat alleen de eerste toon aan. Voor de tweede hamert een vinger op de hals op de snaar.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Je trekt de vinger weg en de lagere toon klinkt.</li>\n        <li><strong>Slide</strong> <code>5/7</code> en <code>7&#92;5</code>: De vinger glijdt over de snaar naar het volgende cijfer, omhoog of omlaag.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: Je drukt de snaar opzij totdat de toonhoogte stijgt.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: De vinger op de toets beweegt de snaar lichtjes en de toon trilt.</li>\n      </ul>\n\n      <h3>Niveau 2: Meer tekens</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Halvetoons-bend</strong> <code>7b8</code>: Bij de pijl staat ½. Je drukt een halve toon omhoog, net zo ver als één fret.</li>\n        <li><strong>Heletoons-bend</strong> <code>7b9</code>: Bij de pijl staat “full”. Je drukt een hele toon omhoog, net zo ver als twee frets.</li>\n        <li><strong>Bend en release</strong> <code>7b9r7</code>: Je drukt omhoog en laat de snaar weer terugzakken.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: De zijkant van je aanslaghand rust lichtjes op de snaren bij de brug. De klank is kort en gedempt. De stippellijn geeft aan hoe lang.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: De tonen blijven doorklinken en overlappen elkaar.</li>\n        <li><strong>Flageolet</strong> <code>&lt;12&gt;</code>: Je raakt de snaar precies boven het fretdraadje aan zonder deze in te drukken. De toon klinkt helder als een belletje.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Een vinger van de aanslaghand tikt op de fret.</li>\n        <li><strong>Triller</strong> <code>5tr7</code>: Je wisselt snel tussen twee tonen.</li>\n        <li><strong>Neerslag</strong> <code>d</code>: Je slaat omlaag aan, richting de vloer. In drukwerk is het teken hoekig en aan de onderkant open.</li>\n        <li><strong>Opslag</strong> <code>u</code>: Je slaat omhoog aan. In drukwerk ziet het teken eruit als een V.</li>\n        <li><strong>Cijfer tussen haakjes</strong> <code>(5)</code>: De toon klinkt alleen maar door, of je speelt hem zacht. De legenda in de tab vertelt wat er bedoeld wordt.</li>\n      </ul>\n\n      <h3>Niveau 3: Op gehoor</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Luisteren:</strong> Alle antwoorden beginnen op dezelfde fret. Luister goed en kies het bijpassende teken.</li>\n        <li><strong>Omhoog:</strong> Bij een hammer-on springt de tweede toon zonder aanslag omhoog, bij een slide glijdt hij fret voor fret en bij een bend stijgt hij traploos.</li>\n        <li><strong>Omlaag:</strong> Hoor je een tweede aanslag? Dan zijn beide tonen aangeslagen. Bij een pull-off springt de toon meteen omlaag. Bij een slide hoor je even de toon van de fret ertussen.</li>\n        <li><strong>Eén toon:</strong> Blijft hij stabiel, trilt hij, of stijgt hij één of twee frets?</li>\n        <li><strong>Vergelijken:</strong> Na een fout speel je met <strong>Jouw keuze</strong> en <strong>Gezocht</strong> beide klanken af.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Geen vaste norm</h4>\n        <p>Tabs zijn niet uniform. Hetzelfde teken kan er anders uitzien of iets anders betekenen. Vaak staat er aan het begin of einde een legenda, en die is bepalend.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Uitleg • Tabulatuur","title":"Zo werkt “Akkoorden in tab”","lead":"In een tab staat een akkoord als een cijferpatroon. Hier leer je dit patroon in één oogopslag te herkennen, in plaats van elk cijfer apart te lezen.","sections":"\n      <h3>Zo verloopt een ronde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Bekijken:</strong> Cijfers boven elkaar sla je tegelijk aan, cijfers naast elkaar één voor één. Op een lijn zonder cijfer klinkt die snaar niet mee.</li>\n        <li><strong>2. Luisteren als je wilt:</strong> <strong>Akkoord beluisteren</strong> speelt de greep. Zo hoor je ook of het majeur of mineur klinkt.</li>\n        <li><strong>3. Antwoorden:</strong> Tik op de bijpassende naam. Daarna noemt het podium de tonen van het akkoord.</li>\n        <li><strong>4. Fouten:</strong> Het podium vertelt je waaraan je het gekozen akkoord kunt herkennen. Met <strong>Jouw keuze</strong> en <strong>Gezocht</strong> vergelijk je hoe ze klinken.</li>\n      </ul>\n\n      <h3>De vier niveaus</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, open akkoorden:</strong> Acht grepen met losse snaren, eerst samen, daarna toon voor toon.</li>\n        <li><strong>Niveau 2, septiemakkoorden:</strong> Acht open grepen met een septiem. Die brengt spanning in de klank.</li>\n        <li><strong>Niveau 3, gebroken akkoorden:</strong> Akkoorden uit niveau 1 en 2 als tokkelpatroon. Voeg de cijfers in gedachten weer samen tot één akkoord.</li>\n        <li><strong>Niveau 4, barré- en powerchords:</strong> Deze vormen kun je verschuiven en de naam schuift mee. Een powerchord heeft alleen de grondtoon en de kwint, en is dus noch majeur noch mineur.</li>\n      </ul>\n\n      <h3>Waar je op kunt letten</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Het onderste cijfer:</strong> Bij alle akkoorden in deze oefening is de laagste toon de grondtoon.</li>\n        <li><strong>Dezelfde cijfers, andere snaren:</strong> E majeur en A mineur hebben bijna hetzelfde cijferpatroon. Bij A mineur staat het een lijn hoger.</li>\n        <li><strong>Majeur of mineur:</strong> Het verschil is één enkel cijfer, één fret verderop.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Eén akkoord, veel grepen</h4>\n        <p>Elk akkoord kun je op meerdere plekken pakken. In niveau 1 tot en met 3 zie je steeds dezelfde greep, in niveau 4 komen sommige akkoorden op twee plekken voor. Meer vind je op de toets onder “Hulpmiddelen”.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Uitleg • Tabulatuur","title":"Zo werkt “Grepen plaatsen”","lead":"Hier plaats je zelf: je leest een toon of akkoord en tikt op de toets op snaar en fret.","sections":"\n      <h3>Zo werkt een ronde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lezen:</strong> Het podium noemt een noot of akkoord. De toets ligt zoals in een tab, met de hoogste snaar bovenaan.</li>\n        <li><strong>2. Plaatsen:</strong> Tik op een snaar en fret. Elke noot klinkt. Bij akkoorden maakt een tweede tik van de noot een <strong>X</strong>: deze snaar speel je niet. De derde tik maakt het vakje weer leeg. Tik op een andere fret op dezelfde snaar om je vinger te verplaatsen.</li>\n        <li><strong>3. Controleren:</strong> Noten tellen meteen mee. Bij akkoorden tik je op <strong>Controleren</strong> zodra je greep klaarstaat.</li>\n        <li><strong>4. Fouten:</strong> Alleen wat niet klopt wordt gemarkeerd. Met <strong>Doel</strong> hoor je vervolgens hoe het akkoord hoort te klinken. Met <strong>Volgende</strong> krijg je het antwoord te zien.</li>\n      </ul>\n\n      <h3>De vijf niveaus</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, één noot:</strong> Stamtonen tot de 4e fret. Eén juiste plek is genoeg; de ringen laten daarna de overige plekken zien.</li>\n        <li><strong>Niveau 2, alle plekken:</strong> Alle twaalf noten in vakken tot de 12e fret. Hier zoek je elke plek waar de noot ligt.</li>\n        <li><strong>Niveau 3, open akkoorden:</strong> Acht akkoorden met losse snaren.</li>\n        <li><strong>Niveau 4, septiemakkoorden:</strong> Acht open akkoorden met een septiem.</li>\n        <li><strong>Niveau 5, barré- en powerchords:</strong> Verschuifbare grepen tot de 9e fret, zonder losse snaren.</li>\n      </ul>\n      <p>Niveau 1 en 2 zijn er ook voor basgitaar; de akkoordniveaus zijn alleen voor gitaar.</p>\n\n      <h3>Wanneer een greep telt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Alleen akkoordnoten:</strong> Geen enkele noot hoort ergens anders thuis en er ontbreekt er geen. Bij septiemakkoorden mag de kwint worden weggelaten, zoals bij een gebruikelijke C7.</li>\n        <li><strong>Grondtoon onderaan:</strong> De laagste noot is de grondtoon.</li>\n        <li><strong>Speelbaar:</strong> Vier vingers zijn genoeg. Het hoeft niet de bekendste greep te zijn en drie snaren zijn vaak al voldoende.</li>\n        <li><strong>Gedempte snaren:</strong> Een snaar met een X en een onaangeraakte snaar tellen hetzelfde, geen van beide klinkt. De X helpt je bij het nadenken, maar is niet verplicht. Een losse snaar die meeklinkt krijgt de 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Met het toetsenbord</h4>\n        <p>De pijltjestoetsen bewegen je over de toets, Enter of spatie tikt op het vakje en Delete maakt de snaar leeg. Als sneltoetsen zijn ingeschakeld, zet een cijfertoets direct die fret op de huidige snaar.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Handleiding • Tabulatuur","title":"Zo werkt “Tabdictee”","lead":"Je hoort een korte frase en schrijft die noot voor noot op als tab. Zo oefen je precies wat je nodig hebt om nummers op gehoor uit te zoeken.","sections":"\n      <h3>Zo werkt een ronde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Luisteren:</strong> De frase klinkt meteen. Met <strong>Frase beluisteren</strong> hoor je haar zo vaak je wilt. Een markering loopt mee in de tab en laat zien welke noot er klinkt.</li>\n        <li><strong>2. Schrijven:</strong> Tik op de toets op snaar en fret. De noot klinkt, het cijfer verschijnt op de gemarkeerde plek in de tab en de volgende plek is aan de beurt.</li>\n        <li><strong>3. Vergelijken:</strong> <strong>Mijn tab</strong> speelt af wat je tot nu toe hebt opgeschreven. Tik in de tab op een plek om die te horen en aan te passen. Met de Delete-toets haal je een noot weer weg.</li>\n        <li><strong>4. Controleren:</strong> Er telt niets mee totdat je op <strong>Controleren</strong> tikt. Goede noten krijgen een vinkje en blijven staan. Bij de eerste foute noot hoor je of die te hoog of te laag is.</li>\n      </ul>\n      <p><strong>Volgende</strong> lost de opgave op en toont je de hele tab.</p>\n\n      <h3>De vier niveaus</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, korte frase:</strong> Drie of vier noten. De eerste staat er al.</li>\n        <li><strong>Niveau 2, vijf noten:</strong> Korte melodieën. De eerste noot staat er al.</li>\n        <li><strong>Niveau 3, riffs:</strong> Eén maat. Het ritme staat onder de lijnen, jij zoekt de noten. Vier zachte tellen tellen af.</li>\n        <li><strong>Niveau 4, zonder beginnoot:</strong> Melodieën en riffs waarbij je ook de eerste noot zelf zoekt.</li>\n      </ul>\n\n      <h3>Wanneer een noot telt</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>De klank beslist:</strong> Veel noten kun je op meer dan één snaar spelen. Elke plek die precies even hoog klinkt is goed.</li>\n        <li><strong>Het vak helpt:</strong> Alle noten van de frase liggen binnen de vijf frets die je ziet.</li>\n        <li><strong>De eerste poging telt:</strong> Daarna kun je rustig verbeteren.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Voor basgitaar</h4>\n        <p>Een koptelefoon werkt hier het best. Uit een telefoonspeaker klinken lage basnoten maar zacht.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Met het toetsenbord</h4>\n        <p>De pijltjestoetsen bewegen je over de toets, Enter of spatie schrijft de noot en Delete verwijdert hem. Als sneltoetsen zijn ingeschakeld, schrijft een cijfertoets direct die fret op de huidige snaar.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_NL = [{"category":"drumset","tag":"Drumstel • Laag fundament","tagClass":"tag-peach","name":"Bassdrum / Kick","role":"Zwaarte & druk (lage frequenties ~50–120 Hz)","earTip":"Diepe, droge dreun in je borst op de zware tellen – vormt samen met de bas het fundament.","desc":"De grootste trommel van het drumstel bespeel je met een voetpedaal. Hij verankert de zware tellen (meestal 1 en 3, of een doorlopende four-on-the-floor-puls in dance en house) en vormt samen met de basgitaar het stevige fundament.","rhythmKey":"inst-kick","btnLabel":"Kick-puls horen"},{"category":"drumset","tag":"Drumstel • Backbeat","tagClass":"tag-peach","name":"Snaredrum","role":"Scherp accent op tel 2 & 4","earTip":"Korte, felle snarenklap midden in de mix – geeft bijna elke pop- en rockbeat zijn houvast.","desc":"Onder het resonantievel zit een gespannen metalen snarenmat. Bij een slag trilt die tegen het vel aan en zorgt voor die felle, droge knal – ideaal voor de pop/rock-backbeat, zachte ghost notes en strakke roffels.","rhythmKey":"inst-snare","btnLabel":"Snare-slag & roffel horen"},{"category":"drumset","tag":"Drumstel • Bekkens & onderverdeling","tagClass":"tag-peach","name":"Hihat & bekkens (ride / crash)","role":"Fijne onderverdeling & vormdelen","earTip":"Zilverachtig, helder sissen helemaal bovenin het klankbeeld – gesloten kort en strak, geopend breed en ruisend.","desc":"Twee met een pedaal bediende bekkens (hihat) tikken doorlopende achtste of zestiende noten. Een groot ridebekken draagt vaak de verende jazzpuls, terwijl het crashbekken dramatisch een nieuw refrein inluidt.","rhythmKey":"inst-hat","btnLabel":"Hihat-puls horen"},{"category":"drumset","tag":"Drumstel • Melodische fills","tagClass":"tag-peach","name":"Toms (hangtoms & floortom)","role":"Overgangen, fills & roffels","earTip":"Ronde, holle trommelslagen zonder snarenruis, die in toonstappen van hoog naar laag dalen.","desc":"Meerdere verschillend gestemde trommels zonder snarenmat. Ze zorgen voor een warme, melodieuze daling van hoog naar laag als overgang naar het refrein.","rhythmKey":"inst-toms","btnLabel":"Tom-fill horen"},{"category":"world","tag":"Handpercussie • Allrounder","tagClass":"tag-lilac","name":"Cajón (kisttrommel)","role":"Draagbaar mini-drumstel voor akoestische sets","earTip":"Afwisseling tussen een warme, houten basklop (midden) en een droge houten snare-tik (bovenrand).","desc":"Een houten kist uit Peru waarop je zit: sla je in het midden, dan klinkt er een diepe basdreun zoals bij een kick; aan de bovenrand ritselen ingebouwde snaren of een matje als een snaredrum.","rhythmKey":"inst-cajon","btnLabel":"Cajón-groove horen"},{"category":"world","tag":"Handpercussie • Latin & pop","tagClass":"tag-lilac","name":"Conga's & bongo's","role":"Rollende grooves & heldere versieringen","earTip":"Warme, duidelijk herkenbare toonhoogte-paren met de hand gespeeld – rollend en organisch in plaats van metaalachtig.","desc":"Hoge, paarsgewijs bespeelde handtrommels uit de Afro-Cubaanse muziek. Conga's dragen warme, zingende tumbao-patronen; de kleinere bongo's zetten daar scherpe, hoge accenten bovenop.","rhythmKey":"inst-conga","btnLabel":"Conga-tumbao horen"},{"category":"world","tag":"Handpercussie & orkest","tagClass":"tag-lilac","name":"Djembé, darbuka & pauken (timpani)","role":"Dynamiek van fluisterzacht tot orkestdonder","earTip":"Felle, zweepende slaps naast een rijke diepe dreun; bij pauken hoor je zelfs een duidelijke muzikale toonhoogte.","desc":"Vaastrommels zoals de West-Afrikaanse djembé combineren extreem diepe bastonen met felle slaps. In het symfonieorkest geven stembare ketelpauken ritmische slagen bovendien een heldere, herkenbare toonhoogte.","rhythmKey":"inst-djembe-timpani","btnLabel":"Djembé & pauken horen"},{"category":"world","tag":"Staafinstrumenten • Melodisch slagwerk","tagClass":"tag-lilac","name":"Marimba, xylofoon, vibrafoon & klokkenspel","role":"Ritme met volledige melodie & akkoorden","earTip":"Een marimba klinkt warm, houtachtig en kort; een vibrafoon glinstert zacht en metaalachtig met een zwevende motortremolo.","desc":"Houten of metalen staven die als een pianoklavier zijn gerangschikt, meestal met klankbuizen eronder (het klokkenspel doet het zonder). <strong>Marimba</strong> (diep, warm) en <strong>xylofoon</strong> (helder, droog) zijn gemaakt van hardhout; <strong>vibrafoon</strong> (met sustainpedaal &amp; motortremolo, geliefd in de jazz) en <strong>klokkenspel</strong> zijn van metaal.","demos":[{"label":"Marimba (hout-arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafoon (jazzschittering)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Maathouder • Hout","tagClass":"tag-sage","name":"Claves & Woodblock","role":"Haarscherp ritmisch kompas","earTip":"Extreem droge, hoge houten klik zonder nagalm die dwars door zelfs de luidste blazerssecties heen snijdt.","desc":"Twee resonerende hardhouten stokjes die tegen elkaar worden geslagen. Hoewel ze in één hand passen, snijdt hun heldere tik door een hele bigband heen — in salsa en latin vormt de beroemde 3–2 Son-clave de ruggengraat van de hele groove.","rhythmKey":"inst-clave","btnLabel":"3–2 Son-clave horen"},{"category":"small","tag":"Kleine percussie • Beweging","tagClass":"tag-sage","name":"Shaker, maraca's & tamboerijn","role":"Voorwaartse stuwkracht & luchtige textuur","earTip":"Gelijkmatig, fijnkorrelig geritsel in de hoge frequenties dat de puls moeiteloos in beweging houdt.","desc":"Met korrels gevulde shakers weven doorlopende zestiendengolven die de ruimte tussen kickdrum en snaredrum overbruggen, en geven zelfs trage nummers meteen voorwaartse drive.","rhythmKey":"inst-shaker","btnLabel":"Shaker-laag horen"},{"category":"small","tag":"Kleine percussie • Metaal","tagClass":"tag-sage","name":"Cowbell, agogô & triangel","role":"Scherpe offbeats & heldere accenten","earTip":"Heldere, licht gedempte metalen aanslag met een onmiskenbare resonantie die meteen uit de mix springt.","desc":"Heldere metalen klanken met veel zeggingskracht, geliefd in funk-, disco- en latin-riffs — inclusief het tweetonige vraag-en-antwoordspel van de agogô-bellen.","rhythmKey":"inst-cowbell","btnLabel":"Cowbell-riff horen"},{"category":"small","tag":"Vergeet deze niet!","tagClass":"tag-sage","name":"Basgitaar, contrabas & slaggitaar","role":"De brug tussen ritme & harmonie","earTip":"Diepe basnoten klikken precies vast op de kickdrum, terwijl strakke gitaarakkoorden op tel 2 & 4 als een tweede snaredrum werken.","desc":"Groove is niet alleen voor drummers! Kickdrum en bas vormen samen de motor van de ritmesectie, terwijl strak afgedempte aanslagen op gitaar of clavinet precies zo werken als gestemde percussie.","ensembleKey":"ens-rhythm-section","btnLabel":"Ritmesectie samen horen"}];
const INSTRUMENT_MODULES_DATA_NL = {"strings":{"title":"Strijkinstrumenten","subtitle":"Akoestiek van de strijkstok, orkestfamilie, toonbereiken & speeltechnieken","intro":{"tag":"Fysica & bouw","tagClass":"tag-peach","chip":"Helmholtz-beweging (stick-slip)","heading":"Hoe ontstaat de strijkersklank?","body":"Paardenhaar dat met kleverige <em>hars</em> (colofonium) is ingewreven, grijpt en lost de snaar honderden keren per seconde in een strakke stick-slipcyclus. Een uitgesneden esdoornhouten <em>kam</em> geeft die trillingen door aan het holle sparrenhouten bovenblad, dat van binnen wordt gevormd door de stapel en de zangbalk. Omdat er geen frets zijn, stemmen strijkers elke toonhoogte vrij af voor een zuivere intonatie."},"items":[{"name":"Viool","tag":"Sopraan van de strijkers","tagClass":"tag-peach","range":"G3 – A7","tuning":"Gestemd in kwinten: G3 – D4 – A4 – E5","role":"Hoofdmelodie, briljantie & virtuositeit","earTip":"Stralend, zangerig en wendbaar in het hoogste strijkersregister; snelle loopjes spreken vederlicht aan.","desc":"Het hoogste en snelste lid van de familie. Orkesten verdelen de violen in Viool I (vaak hoog zwevend op de hoofdmelodie) en Viool II (middenstemmen en harmonie). Korte, lichte snaren reageren moeiteloos op razendsnelle passages.","demos":[{"label":"Viool gestreken (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Viool getokkeld (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Altviool","tag":"Alt van de strijkers","tagClass":"tag-sage","range":"C3 – E6","tuning":"Gestemd in kwinten: C3 – G3 – D4 – A4","role":"Harmonische warmte & donkere tegenmelodieën","earTip":"Zachter, fluweelachtiger en iets gedempter en melancholischer dan de viool — de warme schakel in het midden.","desc":"Een kwint lager gestemd dan de viool en traditioneel genoteerd in de <em>altsleutel</em>. De klankkast is eigenlijk iets kleiner dan akoestisch ideaal zou zijn voor zijn lage bereik — precies dat geeft de altviool zijn kenmerkende gedempte, fluwelen en expressieve klank.","demos":[{"label":"Altviool (fluwelig legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello (cello)","tag":"Tenor & bariton","tagClass":"tag-lilac","range":"C2 – A5","tuning":"Gestemd in kwinten: C2 – G2 – D3 – A3","role":"Warm fundament & zangerige solomelodieën","earTip":"Komt verbluffend dicht bij de menselijke zangstem – diep, sonoor en aards in de laagte; warm en hartstochtelijk in de hoogte.","desc":"Klinkt precies een octaaf lager dan de altviool en komt opvallend dicht bij het menselijk stembereik. De lage snaren zorgen voor sonore warmte, terwijl de hoogste A-snaar hartstochtelijke, bariton- tot tenorachtige solo's zingt.","demos":[{"label":"Cellocantilene (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Contrabas","tag":"Laag fundament","tagClass":"tag-peach","range":"E1 (of C1 met extensie) – G4","tuning":"Gestemd in kwarten: E1 – A1 – D2 – G2","role":"Orkestbasis & jazz walking bass","earTip":"Een diep, aards grommen met de strijkstok, of een ronde, houtachtige puls bij een getokkelde jazz-walking-bass.","desc":"Wordt vanwege de grote vingerafstanden meestal <em>in kwarten</em> in plaats van kwinten gestemd en klinkt <strong>een octaaf lager</strong> dan genoteerd. Gestreken geeft hij het orkest een enorm diep fundament; getokkeld (pizzicato) drijft hij als walking bass jazz en akoestische muziek aan.","demos":[{"label":"Contrabas arco (orkest)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazz walking bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardangerviool & elektrische viool","tag":"Historisch, folk & elektrisch","tagClass":"tag-sage","range":"A1 – A7 (afhankelijk van de bouw)","tuning":"Gamba: 6–7 snaren met fretten • Elektrische viool: zoals een viool","role":"Oude muziek, Scandinavische folktraditie & live rock/pop","earTip":"Gamba's klinken zilverachtig, intiem en verfijnd; de resonantiesnaren van de hardangerviool voegen een glinsterende naklank toe; elektrische violen kunnen net als een elektrische gitaar effecten gebruiken.","desc":"Vóór de moderne vioolfamilie domineerden <em>gamba's (viola da gamba)</em> met 6–7 darmsnaren en gebonden fretten de renaissance- en barokmuziek. In Noorwegen verrijkt de <em>hardangerviool</em> zijn klank met meetrillende resonantiesnaren. Moderne <em>elektrische violen</em> en <em>elektrische cello's</em> hebben geen klankkast meer en gebruiken elementen in combinatie met galm, delay of overdrive.","demos":[{"label":"Beluister etherische flageoletten","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Belangrijke speeltechnieken bij strijkers in luistervergelijking","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> betekent met de strijkstok gestreken voor lange, dragende tonen; <em>pizzicato</em> betekent met de vinger getokkeld voor korte, warme, percussieve noten."},{"title":"Spiccato & martelé","text":"<em>Spiccato</em> laat de strijkstok lichtjes van de snaar opveren voor sprankelende, snelle figuren; <em>martelé</em> zet scherp en krachtig aan als een kleine hamerslag."},{"title":"Tremolo & sul ponticello","text":"Razendsnel heen en weer strijken wekt zinderende spanning op (klassieke filmmuziek). Vlak bij de kam strijken (<em>sul ponticello</em>) klinkt glazig en spookachtig boventoonrijk."},{"title":"Flageolet & con sordino","text":"Het licht aanraken van de snaar op trillingsknopen isoleert zuivere, klokachtige boventonen. Een demper (<em>con sordino</em>) op de kam maakt de klank zijdezacht en ingetogen."}],"demos":[{"label":"Arco (gestreken)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (springend)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (spanning)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (gedempt)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Houtblazers","subtitle":"Luchtstroom, enkel- & dubbelriet, klankkleuren & saxofoon","intro":{"tag":"Akoestiek van de luchtkolom","tagClass":"tag-sage","chip":"3 aanblaasprincipes","heading":"Waarom de metalen saxofoon bij de houtblazers hoort","body":"Of een instrument bij de houtblazers hoort, hangt niet af van het materiaal (moderne dwarsfluiten zijn van zilver of goud, saxofoons van messing), maar van de <strong>klankopwekking en toongaten</strong>: óf een luchtstraal breekt tegen een scherpe rand (fluiten), óf één of twee veerkrachtige rietbladen brengen de luchtkolom van binnenuit in trilling."},"items":[{"name":"Dwarsfluit & piccolo","tag":"Luchtstraal over een rand (zonder riet)","tagClass":"tag-peach","range":"C4 – D7 (piccolo D5 – C8)","tuning":"Klinkend in C (piccolo +1 octaaf)","role":"Zilverachtige bovenstemmen, trillers & vogelzang","earTip":"Luchtige, zuivere en zilverachtige toon met een zacht ademruisje en vrijwel zonder scherpe bijgeluiden – helderder dan elk rietinstrument.","desc":"Je luchtstroom botst tegen de rand van het mondgat en trilt razendsnel heen en weer. In de laagte klinkt de dwarsfluit zacht, omfloerst en donker; in het derde octaaf snijdt hij helder en stralend door. De kleine piccolo is vaak het hoogst klinkende instrument van het hele orkest.","demos":[{"label":"Dwarsfluit (lyrisch legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blokfluit & panfluit","tag":"Kernspleet- & buisfluiten","tagClass":"tag-sage","range":"F3 – D7 klinkend (bas- tot sopraanblokfluit)","tuning":"Meestal C (sopraan/tenor) of F (alt/bas)","role":"Barokkamermuziek, folk & vroege instap","earTip":"Direct, puur houtachtig en rechtlijnig zonder vibrato — helderder dan een dwarsfluit, met een zacht aanblaas-pufje bij de aanzet.","desc":"Bij een <em>blokfluit</em> leidt een vast houten blok in het mondstuk de luchtstroom rechtstreeks langs een scherpe rand (het labium). Een complete blokfluitfamilie reikt van de piepkleine sopranino tot de manshoge subbas. Bij een <em>panfluit</em> heeft elke toonhoogte zijn eigen buis met een specifieke lengte.","demos":[{"label":"Blokfluit (heldere houtklank)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Hobo & Engelse hoorn","tag":"Dubbelriet (smal conisch)","tagClass":"tag-lilac","range":"Bes3 – A6 (Engelse hoorn in F: klinkend E3 – C6)","tuning":"Hobo in C • Geeft stemtoon A4","role":"Stemtoon-anker van het orkest & expressieve solo's","earTip":"Direct herkenbaar aan de gefocuste, licht nasale, zielvolle klankkern die helder door het hele orkest snijdt.","desc":"Twee flinterdunne, op elkaar gebonden rietblaadjes trillen tegen elkaar in een smalle conische houten buis. Dat levert een intens, boventoonrijk, licht nasaal en zangerig timbre op. Omdat de toonhoogte nauwelijks verschuift bij ademvariaties, stemt het hele symfonieorkest af op de <strong>A4 van de hobo</strong>. De grotere alt-variant, de Engelse hoorn, heeft een peervormige beker die gemaakt is voor melancholische solo's.","demos":[{"label":"Hobo (dubbelriet-legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinet & basklarinet","tag":"Enkelriet (cilindrisch)","tagClass":"tag-sage","range":"D3 – Bes6 klinkend (basklarinet tot Bes1)","tuning":"Meestal in Bes of A (transponerend)","role":"Fluwelige laagte tot vurige jazz & klezmer","earTip":"In de laagte fluwelig, hol en houtachtig (vooral oneven harmonischen), en in de hoogte helder, rond en beweeglijk.","desc":"Eén enkel riet trilt tegen een vast mondstuk op een cilindrische buis. Akoestische bijzonderheid: het instrument gedraagt zich als een eenzijdig gesloten pijp! Daardoor klinken in het donkere, warme <em>chalumeau</em>-register vrijwel alleen oneven harmonischen — en bij het overblazen springt de toon een <strong>duodeciem (octaaf + kwint)</strong> omhoog in plaats van een gewoon octaaf.","demos":[{"label":"Klarinet (chalumeau → helder)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot & contrafagot","tag":"Dubbelriet (bas)","tagClass":"tag-peach","range":"Bes1 – E5 (contrafagot tot Bes0)","tuning":"Klinkend in C (gevouwen U-buis)","role":"Droge staccato-bas & zangerige bariton-tenor","earTip":"Kort aangestoten klinkt hij droog, knapperig en ondeugend; gebonden (legato) juist warm en houtachtig als een melancholische bariton.","desc":"Bijna 2,60 m aan conische houten buis is via een U-bocht handzaam opgevouwen. Kort aangestoten in de laagte klinkt de fagot droog en gevat; legato in het middenregister zingt hij warm als een menselijke bariton. De contrafagot klinkt een octaaf lager dan genoteerd en daalt af tot subcontra-Bes (Bes0).","demos":[{"label":"Fagot staccato (droog)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saxofoonfamilie (sopraan, alt, tenor, bariton)","tag":"Moderne brug bij de houtblazers","tagClass":"tag-lilac","range":"Des2 tot Es6 klinkend (afhankelijk van het type)","tuning":"Afwisselend Es (alt/bariton) en Bes (sopraan/tenor)","role":"Jazz, bigband, funk, soul & popsolo's","earTip":"Warmer en pittiger dan de klarinet, ronder dan de hobo — met een onmiskenbare, zangerige bite.","desc":"Rond 1840 uitgevonden door Adolphe Sax als een akoestische hybride: het combineert het enkelriet van de klarinet met een wijde, conische messing buis. Daardoor overblaast de saxofoon gewoon op het octaaf, koppelt hij de slagkracht van koper aan de wendbaarheid van hout en laat hij zich vloeiend buigen van fluisterende subtone tot rauwe growl.","demos":[{"label":"Alt-/tenorsaxofoon (bluesfrase)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Klankkleurvergelijking & transponerende blaasinstrumenten","facts":[{"title":"Dezelfde toon A4, vier verschillende werelden","text":"Luister hieronder direct na elkaar naar exact dezelfde toon <strong>A4 (440 Hz)</strong>: de <em>fluit</em> blijft luchtig en zuiver, de <em>hobo</em> klinkt gefocust en nasaal, de <em>klarinet</em> rond en hol, en de <em>saxofoon</em> warm en pittig."},{"title":"Waarom staan blaasinstrumenten in Bes, Es of F genoteerd?","text":"Zodat een saxofonist die wisselt tussen alt en bariton — of een klarinettist die van instrument wisselt — exact dezelfde grepen behoudt! Speel je een genoteerde <em>C</em> op een Bes-trompet of -klarinet, dan klinkt er in werkelijkheid een <em>Bes</em> (een hele toon lager)."},{"title":"Klankmenging in het orkest","text":"Anders dan de uniforme strijkersfamilie heeft elk houtblaasinstrument een uitgesproken boventoonkleur — orkestrators mengen ze graag: fluit + hobo combineert zilverachtige glans met kern; klarinet + hoorn smelt samen tot warm fluweel."}],"demos":[{"label":"Fluit op A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Hobo op A4 (stemtoon)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinet op A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofoon op A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Koperblaasinstrumenten","subtitle":"Natuurtonenreeks, ventielen, schuiven & dempers in luistervergelijking","intro":{"tag":"Liptrilling","tagClass":"tag-lilac","chip":"Natuurtonen + mechaniek","heading":"Niet het metaal trilt — maar je lippen!","body":"Bij trompet, hoorn, trombone of tuba werken de tegen elkaar geperste lippen van de speler als een trillend membraan in het ketel- of trechtermondstuk. Zonder ventielen kan een koperblaasinstrument alleen de natuurlijke <strong>boventoonreeks</strong> van zijn buislengte spelen (zoals een signaaltrompet). <strong>Ventielen</strong> (draai- of pompventielen) of een uitschuifbare <strong>schuif</strong> schakelen razendsnel extra buislussen bij, zodat alle 12 chromatische tonen speelbaar worden."},"items":[{"name":"Trompet & bugel","tag":"Hoog koper (cilindrisch vs. conisch)","tagClass":"tag-peach","range":"E3 – C6 (klinkend)","tuning":"Meestal in Bes of C","role":"Fanfares, bigband-lead & stralende melodieën","earTip":"De trompet klinkt helder, scherp en signaalachtig; bij precies dezelfde tonen klinkt de bugel merkbaar zachter, donkerder en fluweelachtiger.","desc":"Ongeveer tweederde van de buis van een trompet is nauw en cilindrisch voordat hij wijd uitloopt: dat maakt harde noten helder, scherp en doordringend. De verwante <em>bugel</em> loopt over de hele lengte conisch wijder uit en hult precies dezelfde tonen in een donkere, warme jazzballadeklank.","demos":[{"label":"Trompetfanfare (stralend)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Bugel (zacht & donker)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Hoorn (F- / Bes-dubbelhoorn)","tag":"Nauw-conisch + hand in de beker","tagClass":"tag-sage","range":"B1 – F5 (klinkend)","tuning":"F / Bes dubbelhoorn","role":"Epische filmmuziekthema's & warme klankbrug in het orkest","earTip":"Ruim, nobel en rond met een zachte aanzet – glanst als goud tussen de hout- en koperblazers.","desc":"Ontwikkeld uit de rond 3,7 m lange opgerolde jachthoorn. Doordat de hoorn grotendeels nauw-conisch is en hoog in zijn boventoonreeks speelt, klinkt hij nobel, ruim en rond – en vormt zo de perfecte klankbrug tussen houtblazers en zwaar koper. Met de rechterhand in de beker kun je de klank donkerder kleuren of scherp <em>gestopt (cuivré)</em> laten snerpen.","demos":[{"label":"Hoornroep (kwint & terts)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (tenor- & bastrombone)","tag":"Traploze schuif (7 posities)","tagClass":"tag-lilac","range":"E2 – F5 (tot C2 met kwartventiel, bastrombone tot B1)","tuning":"Niet-transponerend, klinkend genoteerd (grondtoon Bes)","role":"Volle akkoordklanken, vloeiende glissando's & jazzsolo's","earTip":"Krachtig, helder laag-midden – en direct herkenbaar zodra een traploos schuifglissando van toon naar toon glijdt.","desc":"In plaats van ventielen verlengt een soepele U-schuif de cilindrische buis in 7 halve-toonposities. Het voordeel: trombonisten kunnen de intonatie op het gehoor tot op de micro-interval zuiver bijstellen en echte traploze <strong>glissandi</strong> spelen.","demos":[{"label":"Trombone (laag-midden)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Trombone-glissando (schuif)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & euphonium","tag":"Wijd-conische bas","tagClass":"tag-peach","range":"D1 – F4 (contrabastuba tot Bes0)","tuning":"Gebouwd in F, Es, C of Bes","role":"Majestueus basfundament & warme, zachte diepte","earTip":"Vol, rond en fluweelzacht-diep zonder scherp gesnerp – draagt de hele kopersectie als een zacht fundament.","desc":"Ongeveer 3,7 m (F-tuba) tot 5,5 m (Bes-tuba) aan wijd-conische messing buis zorgt voor een opvallend warme, ronde en volle bas – helemaal zonder het schelle gekletter van nauwere koperinstrumenten. In het harmonie- en fanfareorkest vormen de tuba en het zangerige <em>euphonium</em> het dragende fundament.","demos":[{"label":"Tubafundament (octaaf + kwint)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Klankverandering door dempers (mutes) in luistervergelijking","facts":[{"title":"Straight mute (puntdemper)","text":"Kegelvormige demper van aluminium of fiberglas: filtert de lage tonen weg en maakt trompet of trombone metaalachtig, puntig en vlijmscherp (veel gebruikt in jazz en filmmuziek)."},{"title":"Harmon (wah-wah) mute","text":"Beroemd geworden door Miles Davis: sluit de beker volledig af zodat het geluid alleen via een klein buisje ontsnapt – intiem en nasaal, en door de opening met de hand te openen en te sluiten ontstaat het klassieke ‘wah-wah’-effect. Miles Davis zelf liet het buisje weg."},{"title":"Cup mute & plunger","text":"Een cup mute (bekerdemper) rondt scherpe hoge tonen fluweelzacht af; met een rubberen <em>plunger</em> (gootsteenontstopper!) laat een bigbandblazer zijn instrument letterlijk ‘praten’ door de beker te openen en te sluiten."}],"demos":[{"label":"Open trompet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (puntig)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / wah-wah mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Toetsinstrumenten","subtitle":"Hamers, getokkelde veren, orgelpijpen, elektromechanica & balg","intro":{"tag":"Polyfone alleskunners","tagClass":"tag-peach","chip":"Gedeelde toetsbediening","heading":"Eén klavier — totaal verschillende klankwerelden","body":"Piano, klavecimbel, pijporgel, Fender Rhodes en accordeon delen allemaal dezelfde intuïtieve indeling van 12 toetsen per octaaf (7 witte, 5 zwarte), zodat één speler tegelijk bas, volledige akkoorden en melodie kan spelen. Maar wat er onder de motorkap gebeurt zodra je een toets indrukt, verschilt natuurkundig als dag en nacht."},"items":[{"name":"Akoestische piano & concertvleugel","tag":"Aangeslagen snaren (hamermechaniek)","tagClass":"tag-peach","range":"A0 – C8 (88 toetsen • 27,5 – 4.186 Hz)","tuning":"12-toons gelijkzwevend met spreiding (~230 snaren)","role":"Universeel werkpaard in klassiek, jazz, pop & compositie","earTip":"Heldere, dynamische hameraanslag gevolgd door een lange, natuurlijke uitklank — enorm expressief van fluisterzacht tot donderend.","desc":"Met vilt beklede hamers <strong>slaan</strong> tegen strak gespannen stalen snaren (tot 3 eenstemmige snaren per noot!) en veren direct terug zodat de snaren vrij kunnen trillen. Als je het rechter <em>sustainpedaal</em> indrukt, gaan alle dempers tegelijk omhoog, waardoor ongespeelde snaren door boventonen sympathisch meetrillen.","demos":[{"label":"Concertvleugel (pedaal-arpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Klavecimbel","tag":"Getokkelde snaren (plectra / veren)","tagClass":"tag-sage","range":"F1 – F6","tuning":"Vaak historische stemmingen (Werckmeister / Vallotti)","role":"Barokke basso continuo & heldere, zilverachtige aanslag","earTip":"Metaalachtig, zilverig, snel getokkel met een korte uitklank en nauwelijks volumeverschil — onmiskenbaar barok.","desc":"In plaats van hamers <strong>tokkelt</strong> een klein plectrum (vroeger een kraaienveer, nu Delrin) de snaar aan bij een toetsaanslag. Vingerkracht verandert het volume nauwelijks — contrast ontstaat door registers uit te trekken (4', 8', koppels) en akkoorden dunner of voller te spelen. Rijk aan heldere boventonen.","demos":[{"label":"Zilverige klavecimbelklank","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Pijporgel & harmonium","tag":"Aerofoon (windlade & registers)","tagClass":"tag-lilac","range":"Pedaal tot 32' (C0 ≈ 16,4 Hz), registers tot 1'","tuning":"Labiaal- & tongwerkpijpen per voetmaat","role":"Monumentale meerstemmigheid met eindeloze sustain","earTip":"De toon sterft na de aanslag niet uit, maar vult de ruimte op constante volle sterkte tot je de toets loslaat.","desc":"Door toetsen en pedalen in te drukken openen kleppen die lucht onder druk naar honderden of duizenden metalen en houten pijpen sturen. <em>Labiaalpijpen</em> fluiten als reusachtige blokfluiten; <em>tongwerkpijpen</em> knorren als klarinetten of trompetten. Een noot klinkt op constant vol volume door tot het moment dat je je vinger optilt! Het <strong>harmonium</strong> klinkt daarentegen door vrij doorslaande metalen tongen — familie van de accordeon en mondharmonica.","demos":[{"label":"Pijporgel (volle registratie)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & stagepiano","tag":"Elektromechanische metalen klankstaven (tines)","tagClass":"tag-peach","range":"73 tot 88 toetsen (E1 – E7)","tuning":"Metalen tines boven magnetische elementen","role":"Jazz, neo-soul, popballads & lo-fi","earTip":"Klokachtige, warme aanslag (als een fijn metalen belletje) boven een zachte grondtoon, vaak zwevend in een mild tremolo.","desc":"De legendarische <strong>Fender Rhodes</strong> slaat echte metalen klankstaven (tines) aan met vilt- of rubberhamers vlak boven magnetische gitaarelementen. Zacht gespeeld klinkt hij kristalhelder en fluweelzacht; harder aangeslagen komt die klassieke warme “bark” tevoorschijn. Moderne stagepiano's bootsen Rhodes, Wurlitzer en concertvleugels draagbaar na.","demos":[{"label":"Fender Rhodes (neo-soul-voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","tag":"Toonwielen, drawbars & funkiconen","tagClass":"tag-sage","range":"2 manualen + baspedalen (C2 – C7)","tuning":"9 drawbars (trekregisters) + roterend Leslie-kabinet","role":"Gospel, soul, jazztrio, funk & classic rock","earTip":"Korte, percussieve toetsklik bij elke aanslag, romige orgelboventonen en wervelende Leslie-glans.","desc":"De <strong>Hammond B3</strong> mengt sinusgolven die elektromagnetisch worden opgewekt door draaiende toonwielen via 9 <em>drawbars</em> (in orgelvoetmaten!) en stuurt ze door een roterende <em>Leslie-speaker</em>. Het elektromechanische <strong>Clavinet</strong> slaat echte snaren aan met rubberen hamertjes — het onmiskenbare funkwapen van Stevie Wonder.","demos":[{"label":"Hammond-drawbars (jazz-voicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Accordeon & bandoneon","tag":"Doorslaande tongen + balg","tagClass":"tag-lilac","range":"F3 – A6 (discantklavier; bassen klinken lager)","tuning":"Tongkoren (vaak licht ontstemd voor musettezweving)","role":"Tango, chanson, wereldmuziek, folk & hedendaagse klassieke muziek","earTip":"Warme, ademende balgklank met een subtiele zweving (tremolo) tussen licht ontstemde tongenkoren.","desc":"Door aan de <em>balg</em> te trekken en te duwen stroomt er lucht langs tientallen kleine metalen doorslaande tongen. Net als bij strijkers kan de speler een toon laten aanzwellen terwijl deze wordt aangehouden (crescendo op een aangehouden noot!). De in Duitsland uitgevonden <em>bandoneon</em> draagt het weemoedige geluid van de tango.","demos":[{"label":"Accordeon (musette-melodie)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Eén toets, vier fysieke klankwerelden direct vergeleken","facts":[{"title":"De envelope maakt het verschil","text":"Beluister precies hetzelfde C-majeurakkoord op alle vier de instrumenten hieronder: <em>piano</em> slaat aan en klinkt langzaam uit, <em>klavecimbel</em> tokkelt helder en kort, <em>orgel</em> houdt eindeloos aan en <em>Rhodes</em> klinkt klokachtig zacht."},{"title":"Dynamiek via vingers vs. lucht","text":"Op piano en Rhodes bepaalt de aanslagsnelheid direct het volume. Op klavecimbel en pijporgel veranderen registers de klankrijkdom, terwijl bij de accordeon de balgdruk elke frase vormgeeft."}],"demos":[{"label":"Piano (C majeur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Klavecimbel (C majeur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgel (C majeur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C majeur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Tokkelinstrumenten & gitaren","subtitle":"Nylon, staal, elementen, elektrische bas, harp & wereldtokkelinstrumenten","intro":{"tag":"Aantokkelen van de snaar","tagClass":"tag-sage","chip":"Scherpe attack & natuurlijk uitklinken","heading":"De aanslagplek verandert het boventoonspectrum","body":"Door een snaar met vinger, nagel of plectrum aan te tokkelen ontstaat een krachtige aanzet (attack), waarna hoge boventonen sneller uitsterven dan de grondtoon. Tokkel vlak bij de <strong>brug</strong> (<em>sul ponticello</em>) voor een helder, metaalachtig geluid; tokkel zacht boven de <strong>toets</strong> (<em>sul tasto</em>) voor een ronde, harpachtige warmte."},"items":[{"name":"Klassieke gitaar (nylon) & westerngitaar (staal)","tag":"Akoestische klankkasten","tagClass":"tag-peach","range":"E2 – B5 (klinkend • genoteerd +1 octaaf)","tuning":"Standaard: E2 – A2 – D3 – G3 – B3 – E4","role":"Akkoordbegeleiding, fingerpicking, flamenco & songwriting","earTip":"Nylon klinkt zacht, rond en houtachtig; stalen snaren sprankelen merkbaar helderder, langer en metaalachtiger.","desc":"De <em>klassieke gitaar</em> met nylonsnaren overtuigt door zachte warmte, heldere stemscheiding en een soepele aanslag. De <em>westerngitaar</em> met stalen snaren staat onder hogere spanning en snijdt met sprankelende, glinsterende akkoordaanslagen moeiteloos door een volle mix heen.","demos":[{"label":"Klassieke gitaar (nylon, warm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Westerngitaar (staal, helder)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elektrische gitaar & effectketen","tag":"Magnetische elementen + versterker","tagClass":"tag-lilac","range":"E2 – E6 (klinkend • genoteerd +1 octaaf; plus bends & flazoletten)","tuning":"E – A – D – G – B – E (en drop-tunings)","role":"Funk-riffs, sprankelende cleans, crunch & zingende solo's","earTip":"Clean klinkt hij kristalhelder en direct; met overdrive of distortion verdichten de boventonen het geluid tot zingende rock-riffs.","desc":"Een massieve elektrische gitaar maakt van zichzelf nauwelijks akoestisch geluid: magnetische spoelen (<em>pickups</em>) zetten de trilling van de stalen snaren om in elektrische stroom. <strong>Single coils</strong> (Strat/Tele) klinken helder, scherp en glasachtig; dubbelspoels <strong>humbuckers</strong> (Les Paul) onderdrukken brom en leveren dikke, romige middentonen — en pas met versterkers, overdrive en effecten komt de klank echt tot leven.","demos":[{"label":"Elektrische gitaar clean (kwart-voicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elektrische gitaar overdrive (rock-riff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Elektrische bas (4-, 5-snarig & fretless)","tag":"Schakel tussen kick & harmonie","tagClass":"tag-sage","range":"E1 (of B0 op 5-snarig) – G4 (klinkend • genoteerd +1 octaaf)","tuning":"E1 – A1 – D2 – G2","role":"Groove-anker met drums, harmonisch fundament in alle stijlen","earTip":"Stevige, gedefinieerde lage aanzet een octaaf onder de gitaar — verbindt ritme en akkoordgrondtonen tot één anker.","desc":"Een octaaf lager dan de gitaar en net zo gestemd als de contrabas — maar dan met frets voor zuivere intonatie. Met de vingers getokkeld klinkt hij rond en vet; met plectrum snijdt hij strak door rockmixen; <strong>slap &amp; pop</strong> (duimslag + aangetrokken snaar) brengt funk tot leven; en de <em>fretless bas</em> glijdt met een zangerig vibrato.","demos":[{"label":"Elektrische basgroove (octaaf & kwint)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Concertharp (dubbelpedaalharp)","tag":"47 snaren & 7 dubbelpedalen","tagClass":"tag-peach","range":"Ces1 – Ges7 (ruim 6,5 octaven)","tuning":"Diatonisch (rood = C, blauw/zwart = F)","role":"Glinsterende glissando's, arpeggio's & orkestrale glans","earTip":"Gewichtloos, klokachtig vloeiend parelen met een lange naklank — onmiskenbaar bij snelle harpglissando's.","desc":"Elke van de 47 snaren van een concertharp hoort bij één diatonische toonladdertrap. Zeven voetpedalen met elk drie standen (♭, ♮, ♯) stemmen alle octaven van een stamtoon razendsnel mechanisch om — zo kan de harp zelfs een glinsterend glissando over alle snaren heen in één enkel akkoord spelen.","demos":[{"label":"Harpglissando (pentatonisch)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukelele, mandoline & banjo","tag":"Compacte folk- & akoestische klankkleuren","tagClass":"tag-sage","range":"D3 – A6 (banjo vanaf D3, mandoline vanaf G3, ukelele vanaf C4)","tuning":"Ukelele: G4–C4–E4–A4 • Mandoline: zelfde als viool","role":"Zonnige begeleiding, bluegrass, folk & indiepop","earTip":"De ukelele is licht, hoog en luchtig; de mandoline glinstert met dubbelkorige tremolo; de banjo klinkt fel en percussief dankzij het trommelvel.","desc":"De Hawaïaanse <strong>ukelele</strong> gebruikt 4 zachte nylonsnaren in een terugkerende stemming (de bovenste snaar is hoog gestemd!). De <strong>mandoline</strong> heeft vier dubbele stalen snarenkoren, gestemd als een viool. Bij een <strong>banjo</strong> brengt de kam de trilling over op een strakgespannen trommelvel — vandaar die uiterst directe, heldere twang.","demos":[{"label":"Ukelele (zonnig tokkelen)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (felle twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Tokkelinstrumenten uit de wereldmuziek: oud, sitar & koto","tag":"Wereldwijde snaartradities","tagClass":"tag-lilac","range":"Ca. D2 – G5 (afhankelijk van de traditie)","tuning":"Oud: fretloos (maqam) • Sitar: resonantiesnaren","role":"Arabische maqammuziek, Indiase raga's & klassieke Japanse muziek","earTip":"De oud klinkt warm, rond en houtachtig zonder frets; de sitar zoemt met glinsterende boventonen boven resonantiesnaren.","desc":"De fretloze Arabische <strong>oud</strong> is de historische voorouder van de Europese luit — de gladde toets maakt kwarttonen en neutrale tertsen mogelijk. De Indiase <strong>sitar</strong> heeft tot wel 13 extra resonantiesnaren die een glinsterend boventoonkleed weven, terwijl de Japanse <strong>koto</strong> 13 lange zijden of nylon snaren over verplaatsbare kammen tokkelt.","demos":[{"label":"Oud (warme maqamfrase)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Aanslagplek direct horen: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (boven de toets)","text":"Als je dicht bij het midden van de snaar tokkelt, overheersen de grondtoon en warme lage boventonen — rond, klokachtig en zacht."},{"title":"Sul ponticello (dicht bij de kam)","text":"Direct bij de kam worden vooral hoge boventonen aangeslagen — precies dezelfde toonhoogte wordt ineens helder, metaalachtig, slank en doordringend."}],"demos":[{"label":"Sul tasto (zacht boven de toets)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (helder bij de kam)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektronische & studio-instrumenten","subtitle":"Synthesizer-bouwstenen, FM, samplers, effecten & DAW","intro":{"tag":"Sounddesign & productie","tagClass":"tag-sage","chip":"Elektrofoon & digitaal","heading":"Van fysieke resonantie naar het rechtstreeks vormgeven van geluidsgolven","body":"Akoestische instrumenten danken hun klankkleur aan hout, koper of vel. Elektronische instrumenten beginnen bij elektrische spanningen of digitale golfvormen — zo bepaal je zelf hoeveel boventonen er zijn, hoe snel een noot aanzet en hoe de klank zich in de tijd ontwikkelt."},"items":[{"name":"Subtractieve synthesizers (analoog & virtueel-analoog)","tag":"Oscillator + filter + envelope","tagClass":"tag-sage","range":"Volledige hoorbare bereik (20 Hz subbas tot ultrahoog)","tuning":"Volt/octaaf of MIDI (incl. microtonaal)","role":"Vette bassen, zaagtand-leads, weelderige analoge pads","earTip":"Volle, boventoonrijke basisklank die vloeiend van donker en gedempt naar stralend schuift zodra het resonante filter opent en sluit.","desc":"De klassieke Minimoog-opbouw: <strong>1. Oscillator (VCO)</strong> wekt boventoonrijke basisgolven op zoals <em>zaagtand</em> (alle harmonischen — vet &amp; strijkerachtig), <em>blok/puls</em> (blokgolf: alleen oneven harmonischen, smallere puls voegt ook even toe — hol tot nasaal) of <em>driehoek/sinus</em> (zuiver/sub). <strong>2. Filter (VCF)</strong> vormt de helderheid met <em>cutoff</em>- en <em>resonantie</em>-sweeps! <strong>3. Envelope (ADSR)</strong> regelt Attack, Decay, Sustain en Release.","demos":[{"label":"Zaagtand-lead (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filtersweep (cutoff + resonantie)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Warme analoge pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, wavetable- & granulaire synthese","tag":"Digitale klankwerelden","tagClass":"tag-lilac","range":"Van heldere tonen tot filmische, bewegende texturen","tuning":"Digitaal exact / microtonaal stembaar","role":"Glazen klokken & e-piano's uit de jaren 80, moderne bassen & soundscapes","earTip":"Glasheldere, klokachtige of metaalachtig glinsterende boventonen die tijdens de aanzet razendsnel veranderen.","desc":"<strong>FM-synthese</strong> (beroemd door de Yamaha DX7) moduleert de frequentie van een golfvorm op hoorbare snelheid met een andere — zo ontstaan ijzige metalen klokken, heldere e-piano's uit de jaren 80 en elastische slapbassen zonder filter. <strong>Wavetablesynths</strong> glijden vloeiend tussen opgeslagen golfvormen, terwijl <strong>granulaire synths</strong> opnames in minuscule korrels van 10–50 ms opdelen en opnieuw verweven tot glinsterende klankwolken.","demos":[{"label":"FM-klokken / DX7-karakter","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Zwevende pad-voicing","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplers, Mellotron & drumcomputers (808 / 909 / MPC)","tag":"Sampling & step-sequencing","tagClass":"tag-peach","range":"Volledig toonbereik via resampling","tuning":"Chromatisch bespeelbaar via toetsen & pads","role":"Hiphop, house, techno, popbeats & orkest-mockups","earTip":"Een 808-subbaslijn herken je aan de ronde, diepe sinusdruk met een korte kick-aanzet helemaal aan het begin.","desc":"Een <strong>sampler</strong> neemt elk willekeurig geluid uit de echte wereld op — koren, vinyl-breaks, voetstappen — en maakt het bespeelbaar over een klavier (voorafgegaan door de op tape gebaseerde <em>Mellotron</em>!). Klassieke drumcomputers zoals de Roland <em>TR-808</em> gaven ons iconische synthetische snares, claps en cowbells — en door de uitstervende sinuskick langer aan te houden ontstaat meteen een moderne hiphop- en trap-subbasmelodie!","demos":[{"label":"808-subbaslijn beluisteren","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effecten & klankvorming (galm, delay, chorus, drive)","tag":"Ruimte, beweging & verzadiging","tagClass":"tag-lilac","range":"Na elk signaal — akoestisch of elektronisch","tuning":"Dry/wet-mengverhouding","role":"Ruimtelijke diepte, ritmische echo's & klankkleur","earTip":"Galm (reverb) legt een zachte ruimtestaart om de noot; delay herhaalt hem helder als een ritmische echo.","desc":"Effecten zijn zelfstandige instrumenten geworden: <strong>Reverb (galm)</strong> bootst echte akoestische ruimtes na, van knusse kamers tot enorme kathedralen. <strong>Delay</strong> zorgt voor ritmische echo's. <strong>Chorus &amp; phaser</strong> geven een zwevend effect door minieme tijd- en faseverschuivingen, terwijl <strong>saturation / overdrive</strong> warme harmonische randjes toevoegt.","demos":[{"label":"Droog signaal (Dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Galm (Reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (Echo)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuele instrumenten & studiomix","tag":"De moderne studiowerkbank","tagClass":"tag-sage","range":"Muzieksoftware-omgeving op de computer","tuning":"Realtime pitch & automatisering","role":"Compositie, arrangement, mixen & masteren","earTip":"Goede mixen klinken opgeruimd en open, omdat EQ, compressie en panning elk geluid zijn eigen duidelijke plek geven.","desc":"Een moderne <em>Digital Audio Workstation (DAW)</em> brengt bandrecorders, racks vol randapparatuur en complete virtuele orkesten samen op één scherm. Via <strong>MIDI</strong> stuur je softwaresynthesizers of gigantische samplebibliotheken aan, vervolgens vorm je de frequentieruimte met <strong>equalizers (EQ)</strong>, tem je pieken met <strong>compressors</strong> en houd je nummers levendig met <strong>automatisering</strong>.","demos":[{"label":"Warme synth-laag beluisteren","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"De 4 basisbouwstenen van elke synthesizer","facts":[{"title":"1. Oscillator (OSC)","text":"Wekt de ruwe golfvorm op (sinus, driehoek, zaagtand, blokgolf) en bepaalt de toonhoogte en de hoeveelheid boventonen aan het begin."},{"title":"2. Filter (VCF)","text":"Vormt de helderheid als een beeldhouwer: een laagdoorlaatfilter (low-pass) haalt hoge tonen weg, terwijl <em>resonantie</em> de kantelfrequentie benadrukt."},{"title":"3. Envelope / omhullende (ADSR)","text":"Bepaalt het verloop van volume of filter in de tijd: <em>Attack</em> (aanzet), <em>Decay</em> (terugval), <em>Sustain</em> (aanhoudniveau) en <em>Release</em> (uitklank)."},{"title":"4. LFO (modulatie)","text":"Een onhoorbaar trage oscillator (0,1–10 Hz) die toonhoogte (vibrato), volume (tremolo) of de filterfrequentie ritmisch laat bewegen."}]}},"ensembles":{"title":"Orkesten, bands & ensembles","subtitle":"Waarom tientallen instrumenten samen helder blijven in plaats van één klankbrij te worden","intro":{"tag":"Arrangement & frequentieruimte","tagClass":"tag-peach","chip":"Taakverdeling in klank","heading":"Het geheim van een goede bezetting: frequentie + rol","body":"Als 80 musici in een symfonieorkest of 5 muzikanten in een rockband tegelijkertijd spelen, moet elk instrument zijn eigen <strong>frequentiegebied</strong> (laag, midden, hoog) en een duidelijke <strong>ritmische of harmonische taak</strong> op zich nemen. Elke klassieke bezetting is ontstaan om precies dat vraagstuk op te lossen."},"items":[{"name":"Het symfonieorkest (ca. 70–100 musici)","tag":"4 klassieke instrumentgroepen","tagClass":"tag-peach","range":"Van contrabas-laag tot piccolo-hoogte (ca. 29 Hz – > 4 kHz)","tuning":"Kamertoon A4 = 440–443 Hz","role":"Enorm dynamisch bereik & orkestraal kleurenpalet","earTip":"Een breed, dragend strijkerstapijt als fundament, met daarboven sprekende houtblazerskleuren en stralende koperclimaxen.","desc":"Waarom zitten er in een orkest meer dan 50 strijkers tegenover slechts 2–4 hout- of koperblazers? Omdat één enkele trompet moeiteloos boven tien violen uitkomt! Grote strijkersgroepen vormen het warme, dragende <em>fundament</em>, individueel gekleurde houtblazers schetsen wendbare melodieën, het koper bouwt grootse climaxen op en pauken &amp; slagwerk zorgen voor ritmische dramatiek.","demos":[{"label":"Strijkerstapijt + koperfanfare","ensembleKey":"ens-orchestra"}]},{"name":"Kamermuziek (strijkkwartet & blaaskwintet)","tag":"Solistische transparantie","tagClass":"tag-sage","range":"4 tot 5 gelijkwaardige stemmen","tuning":"Zuivere intonatie in het samenspel","role":"Intiem samenspel net als in een vierstemmig SATB-koor","earTip":"Elke afzonderlijke stem blijft glashelder te volgen — als een goed gesprek tussen vier gelijkwaardige partners.","desc":"Een klassiek <strong>strijkkwartet</strong> (2 violen, altviool, cello) is het exacte spiegelbeeld van een vierstemmig koor: een homogeen klankbeeld, uiterst transparant en wendbaar. Het <strong>blaaskwintet</strong> (fluit, hobo, klarinet, fagot + hoorn!) zoekt juist het tegenovergestelde op — vijf sterk verschillende klankkleuren die door de warme hoorn prachtig samensmelten.","demos":[{"label":"Strijkkwartet (4 stemmen bouwen op)","ensembleKey":"ens-quartet"}]},{"name":"Bigband & jazzcombo","tag":"Ritmesectie vs. blazerssectie","tagClass":"tag-lilac","range":"Strakke jazz-zetting (block voicings)","tuning":"Swing-frasering & call-and-response","role":"Aandrijving door walking bass & drums onder blazersriffs","earTip":"Een doorlopende swingpuls van ride-bekken en walking bass onder strakke, gesyncopeerde blazersaccenten.","desc":"Een klassieke bigband bestaat duidelijk uit twee delen: de <strong>ritmesectie</strong> (drums, contrabas/basgitaar, piano, gitaar) levert onafgebroken groove, swing en het harmonisch fundament, terwijl de <strong>blazerssectie</strong> (tot wel 5 saxofoons, 4 trombones en 4 trompetten) elkaar krachtige jazzakkoorden (zoals <em>Drop-2-voicings</em>) toespeelt in een meeslepend vraag-en-antwoordspel.","demos":[{"label":"Bigband (walking bass + blazerssectie)","ensembleKey":"ens-bigband"}]},{"name":"Moderne pop-, rock- & funkband","tag":"Duidelijke rolverdeling","tagClass":"tag-peach","range":"Van subbas-fundament tot vocale presentie","tuning":"Strakke timing tussen kick & bas","role":"Strakke groove, pakkende hooks & focus op de zang","earTip":"Kick en elektrische bas leggen samen de basis, de snare markeert tel 2 & 4 en toetsen/gitaren vullen het midden met ruimte voor de zang.","desc":"<strong>Bassdrum + basgitaar (of 808)</strong> vormen samen het strakke laag (40–250 Hz). <strong>Snare &amp; hihat</strong> zetten het ritmische kader neer. <strong>Gitaren, toetsen of synths</strong> vullen het warme middengebied (300 Hz – 3 kHz), maar houden zich in de coupletten vaak wat in om ademruimte te laten voor de <strong>zang</strong> (1–4 kHz).","demos":[{"label":"Bandgroove (drums + bas + piano)","ensembleKey":"ens-rockband"}]},{"name":"Koor & vocaal ensemble (SATB)","tag":"Stemmen als instrument","tagClass":"tag-lilac","range":"Bas E2 tot sopraan C6 (SATB)","tuning":"Flexibele zuivere intonatie zonder vaste toetsen","role":"Zuivere akkoordversmelting, tekst & menselijke warmte","earTip":"Naadloze versmelting van sopraan, alt, tenor en bas — a capella vaak nog zuiverder en stralender dan welk toetsinstrument ook.","desc":"Een gemengd koor verdeelt zich net als een strijkkwartet in vier stemgroepen (<strong>sopraan, alt, tenor, bas</strong>). Omdat menselijke stemmen hun toonhoogte traploos kunnen bijstellen, klikken reine kwinten en zuivere tertsen zonder enige zweving in elkaar — een effect dat je heel duidelijk hoort bij barbershop- en a-capellazang.","demos":[{"label":"SATB-koor (bas → sopraan)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Gouden regels voor transparant samenspel","facts":[{"title":"Geef iedereen zijn eigen frequentiegebied","text":"Als bas, linkerhand op de piano en trombone tegelijk dikke akkoorden onder de 150 Hz spelen, ontstaat direct een klankbrij. Goede arrangementen verdelen laag, midden en hoog netjes."},{"title":"Vraag en antwoord (call & response)","text":"In plaats van dat iedereen constant tegelijk speelt, wisselen groepen elkaar af: zingt de melodie, dan rusten de blazers — en in de zangpauzes valt het riff in."},{"title":"Podium- & stereodiepte","text":"In een concertzaal zitten zachte strijkers vooraan en luid koper en slagwerk achteraan; in de studio verdeelt de stereopanorama-regeling instrumenten naar links, midden en rechts."}]}}};
const MODES_ENCYCLOPEDIA_NL = [{"id":"lydian","name":"Lydisch","family":"major","familyLabel":"Majeurfamilie","brightness":"1 / 7 • Stralend en zwevend","badgeClass":"badge-peach","rootLabel":"C","stammton":"4e trap van de majeurtoonladder (zoals C majeur vanaf F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Overmatige kwart (♯4, bijv. Fis boven C)","vamp":"I – II (C – D)","desc":"De helderste van alle zeven diatonische modi. Door de 4e trap te verhogen naar ♯4 verdwijnt de klassieke wrijving van een halve toon met de grote terts — dat geeft Lydisch zijn gewichtloze, dromerige en filmische karakter.","usage":"<strong>Muzikale functie:</strong> Favoriet voor verwondering, sci-fi &amp; filmmuziek (John Williams <em>E.T.</em>, de titelsong van <em>The Simpsons</em>, Danny Elfman), virtuoze rockgitaar (Joe Satriani, Steve Vai) en zwevende Maj7(♯11)-akkoorden in de jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Ionisch (majeur)","family":"major","familyLabel":"Majeurfamilie","brightness":"2 / 7 • Evenwichtig & helder","badgeClass":"badge-sage","rootLabel":"C","stammton":"1e modus — onze vertrouwde majeurtoonladder (C-majeur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Reine kwart (4) + sterke leidtoon (7 → 1)","vamp":"I – IV – V – I","desc":"Klassiek majeur. De tritonus tussen de 4e en 7e trap lost zuiver op in grondtoon en terts — dat geeft onmiskenbare stabiliteit, helderheid en een duidelijk thuisgevoel.","usage":"<strong>Muzikale functie:</strong> De ruggengraat van de westerse functieharmonie, klassieke symfonieën, aanstekelijke poprefreinen en volksmelodieën — overal waar helderheid en vreugde vooropstaan.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydisch","family":"major","familyLabel":"Majeurfamilie","brightness":"3 / 7 • Aards & stuwend","badgeClass":"badge-peach","rootLabel":"C","stammton":"5e modus van de majeurtoonladder (zoals C-majeur vanaf G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Kleine septiem (♭7, bijv. Bes op C)","vamp":"I – ♭VII (C – Bb)","desc":"Een majeurmodus die de klassieke leidtoon inruilt voor een ontspannen ♭7 — wat meteen zorgt voor een bluesy, stuwende rockgroove.","usage":"<strong>Muzikale functie:</strong> Dé modus voor classic rock, funk, Keltische folk en reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) en in de jazz de vaste toonladder over dominantseptiemakkoorden (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorisch","family":"minor","familyLabel":"Mineurfamilie","brightness":"4 / 7 • Fluweelzacht & groovy","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2e modus van de majeurtoonladder (zoals C-majeur vanaf D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Grote sext in mineur (♮6, bijv. A op C)","vamp":"i – IV (Cm – F)","desc":"Precies het midden van de kerktoonladders: een kleine terts en kleine septiem opgelicht door een soulvolle grote sext (♮6). Koel, stijlvol, nooit te zwaar — pure voorwaartse energie.","usage":"<strong>Muzikale functie:</strong> Onbetwiste favoriet voor funk, soul, modale jazz en progrock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) en Keltische folkmelodieën.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eolisch (natuurlijk mineur)","family":"minor","familyLabel":"Mineurfamilie","brightness":"5 / 7 • Ernstig & melancholisch","badgeClass":"badge-sage","rootLabel":"C","stammton":"6e modus van de majeurtoonladder (zoals C-majeur vanaf A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Kleine sext (♭6, bijv. As) + kleine septiem (♭7)","vamp":"i – ♭VI – ♭VII (Cm – Ab – Bb)","desc":"Ons natuurlijke mineur. Door de verdonkerde kleine sext (♭6) vlak boven de kwint ontstaat meteen weidsheid, pathos, drama en een diep, teder verlangen.","usage":"<strong>Muzikale functie:</strong> Alomtegenwoordig in rockballades, popnummers in mineur (Adele, <em>All Along the Watchtower</em>), R&amp;B en epische filmtrailers. In tegenstelling tot de heldere ♮6 van dorisch neigt ♭6 gevoelvol omlaag naar de kwint.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygisch","family":"minor","familyLabel":"Mineurfamilie","brightness":"6 / 7 • Duister & exotisch","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3e modus van de majeurtoonladder (zoals C-majeur vanaf E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Kleine secunde direct boven de grondtoon (♭2, bijv. Des → C)","vamp":"i – ♭II (Cm – Db)","desc":"Een halve toonafstand direct boven de grondtoon zorgt meteen voor spanning, mysterie en een Spaans-oosters karakter. Die ♭2 valt als vanzelf terug naar de grondtoon.","usage":"<strong>Muzikale functie:</strong> Het hart van de Spaanse flamenco (vaak met een grote terts als <em>frygisch dominant</em>), heavy metal &amp; djent (Metallica), dark-trapbeats en zenuwslopende thrillermuziek.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrisch","family":"minor","familyLabel":"Mineurfamilie","brightness":"7 / 7 • Verminderd en instabiel","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7e trap van de majeurtoonladder (zoals C-majeur vanaf B)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Verminderde kwint (♭5, bijv. Ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Db)","desc":"De enige diatonische modus zonder stabiele reine kwint boven de grondtoon. In plaats daarvan is de tonica-drieklank zelf verminderd / halfverminderd (m7♭5), barstensvol onrust.","usage":"<strong>Muzikale functie:</strong> Zeldzaam als volledige hoofdtoonsoort (bijv. de sfeer van Björks <em>Army of Me</em>, progmetal), maar in de jazz onmisbaar boven halfverminderde akkoorden (iiø7 in mineur-ii–V–i-cadensen) en in spannende filmmuziek.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonisch mineur (extra variant)","family":"variant","familyLabel":"Mineurvariant","brightness":"Dramatisch • Klassiek, neoklassiek & Midden-Oosters","badgeClass":"badge-peach","rootLabel":"C","stammton":"Natuurlijk mineur met een verhoogde 7e trap als leidtoon (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Leidtoon (grote septiem, 7) + overmatige secunde (♭6 → 7, 3 halve tonen!)","vamp":"i – V7 (Cm – G7)","desc":"Combineert de stemmige ♭6 van eolisch met een heldere majeurleidtoon (7). Daartussen gaapt een expressieve sprong van 3 halve tonen (♭6 naar 7) die meteen doet denken aan barokdrama, tango of Midden-Oosterse versieringen.","usage":"<strong>Muzikale functie:</strong> Voorziet mineurtoonsoorten van een echte majeurdominant V7 (Bach, Mozart, flamenco, neoklassiek gitaarwerk zoals Yngwie Malmsteen). De 5e modus ervan levert <em>frygisch-dominant</em> op.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodisch mineur (jazzmineur)","family":"variant","familyLabel":"Mineurvariant","brightness":"Stijlvol • Film noir, moderne jazz & fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Net als majeur, maar dan met een kleine terts (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 gecombineerd met verhelderde ♮6 en leidtoon 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Oorspronkelijk stijgend gebruikt om de grote sprong van harmonisch mineur glad te strijken (en dalend weer terug naar natuurlijk mineur). Moderne jazz behoudt deze heldere, verhoogde vorm in beide richtingen als een zelfstandige harmonische klankwereld.","usage":"<strong>Muzikale functie:</strong> Dat broeierige detective-/film-noir-geluid (mMaj7) en de moederschaal van sterke jazzmodi zoals lydisch-dominant (4e modus) en de gealtereerde toonladder (7e modus).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_NL = [{"id":"key-0","group":"neutral","sigBadge":"0 voortekens","majorName":"C majeur","minorName":"A mineur","rootMidi":60,"minorMidi":57,"accidentalList":"Geen kruisen of mollen (alleen witte toetsen)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"Klassiek startpunt op piano, blokfluit & voor zangoefeningen"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G majeur","minorName":"E mineur","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fis (leidtoon naar G)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F#°","instrumentTip":"Geliefd bij strijkers (losse G/D/A/E-snaren) & akoestische gitaar"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D majeur","minorName":"B mineur","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fis, Cis","chords":"I D · ii Em · iii F#m · IV G · V A · vi Bm · vii° C#°","instrumentTip":"Briljante feestelijke orkesttoonsoort (baroktrompetten, viool, cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A majeur","minorName":"Fis mineur","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fis, Cis, Gis","chords":"I A · ii Bm · iii C#m · IV D · V E · vi F#m · vii° G#°","instrumentTip":"Open, warm en stralend op gitaar en strijkinstrumenten"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E majeur","minorName":"Cis mineur","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fis, Cis, Gis, Dis","chords":"I E · ii F#m · iii G#m · IV A · V B · vi C#m · vii° D#°","instrumentTip":"Klassieke toonsoort voor elektrische gitaar, blues en rock (open lage E-snaar)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"B majeur (= Ces majeur)","minorName":"Gis mineur (= As mineur)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fis, Cis, Gis, Dis, Ais (enharmonisch: Ces majeur met 7♭)","chords":"I B · ii C#m · iii D#m · IV E · V F# · vi G#m · vii° A#°","instrumentTip":"Ligt op de piano verrassend prettig onder de vingers doordat alle 5 zwarte toetsen natuurlijk samenvallen"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fis majeur / Ges majeur","minorName":"Dis mineur / Es mineur","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fis, Cis, Gis, Dis, Ais, Eis) of 6♭ (Bes, Es, As, Des, Ges, Ces)","chords":"I F#/Gb · ii G#m/Abm · iii A#m/Bbm · IV B/Cb · V C#/Db · vi D#m/Ebm · vii° E#°/F°","instrumentTip":"Lijnrecht tegenover C majeur in de kwintencirkel (tritonuspool!). Enharmonisch kruispunt"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Des majeur (= Cis majeur)","minorName":"Bes mineur (= Ais mineur)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Bes, Es, As, Des, Ges (enharmonisch: Cis majeur met 7♯)","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"Geliefde toonsoort voor romantische piano-, soul- en jazzballades (fluwelig dankzij de zwarte toetsen)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"As majeur","minorName":"F mineur","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Bes, Es, As, Des","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"Grote favoriet bij jazzstandards, harmonieorkesten en r&b-/popballades"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Es majeur","minorName":"C mineur","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Bes, Es, As","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"Heroïsche symfonietoonsoort (Beethovens Eroica); ideaal voor altsaxofoon en koperblazers"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Bes majeur","minorName":"G mineur","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Bes, Es","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"De standaardtoonsoort voor jazz, bigband, fanfare en Bes-trompet/klarinet"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F majeur","minorName":"D mineur","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Bes (B♮ verlaagd naar Bes)","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"Warme, pastorale klank; een comfortabele toonsoort voor hoorns, fluiten en koren"}];
const CIRCLE_OF_FIFTHS_NL_DATA = {"C":{"sig":"0 voortekens","major":"C-majeur","minor":"a-mineur","enharmonic":"","acc":"Geen kruisen of mollen (alleen de witte toetsen op de piano)","trick":"Nulpunt op 12 uur van de kwintencirkel: alle stamtonen als referentie.","vibe":"Open en neutraal: ideaal om te starten, voor koor en van blad lezen."},"G":{"sig":"1 kruis (♯)","major":"G-majeur","minor":"e-mineur","enharmonic":"","acc":"1♯: Fis (leidtoon naar G)","trick":"Laatste kruis (Fis) + 1 halve toon omhoog = G-majeur.","vibe":"Open en klankrijk op akoestische gitaar, strijkers en in folk/pop."},"D":{"sig":"2 kruisen (♯)","major":"D-majeur","minor":"b-mineur","enharmonic":"","acc":"2♯: Fis, Cis","trick":"Laatste kruis = Cis → 1 halve toon omhoog = D-majeur.","vibe":"Stralende toonsoort voor strijkers, rock en orkest."},"A":{"sig":"3 kruisen (♯)","major":"A-majeur","minor":"fis-mineur","enharmonic":"","acc":"3♯: Fis, Cis, Gis","trick":"Laatste kruis = Gis → 1 halve toon omhoog = A-majeur.","vibe":"Warm en helder op gitaar, viool en voor zang."},"E":{"sig":"4 kruisen (♯)","major":"E-majeur","minor":"cis-mineur","enharmonic":"","acc":"4♯: Fis, Cis, Gis, Dis","trick":"Laatste kruis = Dis → 1 halve toon omhoog = E-majeur.","vibe":"Het domein van de elektrische gitaar, blues en klassieke rock."},"B":{"sig":"5 kruisen (♯) / 7♭","major":"B-majeur","minor":"gis-mineur","enharmonic":"Enharmonisch: Ces-majeur (7♭) / as-mineur","acc":"5♯: Fis, Cis, Gis, Dis, Ais","trick":"Laatste kruis = Ais → 1 halve toon omhoog = B-majeur.","vibe":"Ligt verrassend prettig onder de vingers op de piano (gebruikt alle 5 zwarte toetsen)."},"F#":{"sig":"6 kruisen / 6 mollen","major":"Fis-majeur","minor":"dis- / es-mineur","enharmonic":"Enharmonische brug op 6 uur: Fis-majeur (6♯) klinkt exact hetzelfde als Ges-majeur (6♭: Ges–As–Bes–Ces–Des–Es–F).","acc":"6♯: Fis, Cis, Gis, Dis, Ais, Eis  (of 6♭: Bes, Es, As, Des, Ges, Ces)","trick":"Recht tegenover C-majeur (tritonuspool!): vanaf hier lezen mollen vaak makkelijker.","vibe":"Rijke, glanzende klankkleur, geliefd in gospel, R&B en impressionisme."},"Db":{"sig":"5 mollen (♭) / 7♯","major":"Des-majeur","minor":"bes-mineur","enharmonic":"Enharmonisch: Cis-majeur (7♯) / ais-mineur","acc":"5♭: Bes, Es, As, Des, Ges","trick":"De op één na laatste mol is Des → Des-majeur!","vibe":"Fluweelzacht en romantisch, geliefd bij jazzpianisten en in ballads."},"Ab":{"sig":"4 mollen (♭)","major":"As-majeur","minor":"f-mineur","enharmonic":"","acc":"4♭: Bes, Es, As, Des","trick":"Op één na laatste mol = As → As-majeur.","vibe":"Zacht en breed: een echte klassieker voor jazzstandards, soul en blazers."},"Eb":{"sig":"3 mollen (♭)","major":"Es-majeur","minor":"c-mineur","enharmonic":"","acc":"3♭: Bes, Es, As","trick":"Op één na laatste mol = Es → Es-majeur.","vibe":"Nobel en krachtig voor koperblazers, altsaxofoon en symfonieorkest."},"Bb":{"sig":"2 mollen (♭)","major":"Bes-majeur","minor":"g-mineur","enharmonic":"","acc":"2♭: Bes, Es","trick":"Op één na laatste mol = Bes → Bes-majeur.","vibe":"De koningstoonsoort van bigband, trompet, klarinet en moderne jazz."},"F":{"sig":"1 mol (♭)","major":"F-majeur","minor":"d-mineur","enharmonic":"","acc":"1♭: Bes (de B wordt verlaagd naar Bes)","trick":"De enige die je uit je hoofd leert: één mol aan de sleutel is altijd F-majeur.","vibe":"Warm en pastoraal, geliefd bij koren, hoorns en folkballads."}};
const CIRCLE_ROLES_NL = {"major":{"I":"Tonica","ii":"Supertonica","iii":"Mediant","IV":"Subdom.","V":"Dominant","V7":"Dom. 7","vi":"Parallel min.","vii°":"Verm. leidtoon"},"minor":{"i":"Mineur tonica","ii°":"Verminderd","III":"Parallel maj.","iv":"Mineur subdom.","v":"Nat. dom.","V7":"Harm. dom. 7","VI":"Submediant","VII":"Subtonica"}};
registerKnowledgeBundle("nl",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_NL,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_NL,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_NL,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_NL,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_NL,"melodyReferenceCopy":MELODY_REFERENCE_COPY_NL,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_NL,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_NL,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_NL,"solfegeSteps":SOLFEGE_STEPS_NL,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_NL,"knowledgeArticles":KNOWLEDGE_ARTICLES_NL,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_NL,"physicsOvertones":PHYSICS_OVERTONES_NL,"categoryHelpGuides":CATEGORY_HELP_GUIDES_NL,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_NL,"instrumentModules":INSTRUMENT_MODULES_DATA_NL,"modesEncyclopedia":MODES_ENCYCLOPEDIA_NL,"keysCircleData":KEYS_CIRCLE_DATA_NL},"renderers":{"arranging":renderArrangingReferenceHTML_NL,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_NL,"instrumentModule":renderInstrumentModuleHTML_NL,"intervalNamingGuide":getIntervalNamingGuideHTML_NL,"keys":renderKeysReferenceHTML_NL,"modes":renderModesReferenceHTML_NL,"notation":renderNotationReferenceHTML_NL,"physics":renderPhysicsReferenceHTML_NL,"rhythmInstruments":renderRhythmInstrumentsHTML_NL,"rhythm":renderRhythmReferenceHTML_NL,"singAndPlay":renderSingAndPlayReferenceHTML_NL,"vocals":renderVocalsReferenceHTML_NL},"circleData":CIRCLE_OF_FIFTHS_NL_DATA,"circleRoles":CIRCLE_ROLES_NL});
