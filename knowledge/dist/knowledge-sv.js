// Lauscher • Wissen (sv) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_SV() {

  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Vad är arrangering?</span>
        <span class="k-ratio-chip">Skiss → helhet</span>
      </div>
      <h4>Konsten att bygga en klangrik upplevelse av en idé</h4>
      <p>
        Om <strong>kompositionen</strong> är ritningen till en låt (alltså melodi, grundackord och text på ett enkelt blad), så är <strong>arrangemanget</strong> hela arkitekturen, inredningen, ljussättningen och färgvalet: <em>Vem spelar vad och när, i vilken oktav, med vilken rytm, dynamik och klangfärg?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Besättning &amp; instrumentation</strong> Vilka instrument eller stämmor tar hand om melodi, bas, harmonimatta och rytm, och hur blandas deras klangfärger?
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spänningsbåge</strong> Hur växer ett stycke från ett intimt intro via vers och pre-chorus till den stora refrängen, sticket och slutet?
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; voicing</strong> Hur fördelar man toner från den djupa basen till den glittrande höjden över frekvensområdet, så att varje instrument får luft?
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, textur &amp; pauser</strong> När spelar alla tillsammans (<em>tutti</em>), när svarar ett enskilt instrument i sångens pauser, och när ger tystnaden gåshud?
        </div>
      </div>
    </article>

    <!-- 2. Wozu dient ein Arrangement – und wofür benutzt man es? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Syfte &amp; användning</span>
        <span class="k-ratio-chip">Varför man arrangerar</span>
      </div>
      <h4>Vad är ett arrangemang bra för, och hur används det i musiken?</h4>
      <p>
        En och samma låt med exakt samma fyra ackord kan bli en <strong>skör pianoballad</strong>, ett <strong>drivande funkspår</strong>, en <strong>fyrstämmig a cappella-sats</strong> eller <strong>episk filmmusik för orkester</strong>. Det är arrangemanget som avgör stil, känsla och verkan:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styra fokus &amp; ge plats åt det viktigaste:</strong> Örat kan medvetet följa högst <strong>2 till 3 musikaliska skikt samtidigt</strong>. Ett bra arrangemang lämnar mitten fri för huvudmelodin (eller sången) i stället för att begrava den under tio konkurrerande spår.
        </li>
        <li>
          <strong>2. Översätta känslor &amp; genrekaraktär:</strong> Varma stråkmattor skapar rymd och längtan, korta blåsinpass (<em>brass stabs</em>) ger tryck, plockad akustisk gitarr ger intim närhet.
        </li>
        <li>
          <strong>3. Motverka lyssningströtthet (”lökprincipen”):</strong> Om alla instrument spelade oavbrutet från första sekunden till slutet skulle örat vara mätt efter 30 sekunder. Att arrangera är att bygga upp och plocka bort lager med omtanke, så att vers 2 eller sista refrängen fortfarande kan överraska.
        </li>
        <li>
          <strong>4. Skräddarsy musik för en viss besättning:</strong> Oavsett om det gäller skolband, stråkkvartett, kör (SATB), storband, orkester eller sologitarr anpassar man låten exakt till instrumenten som finns, deras tonomfång och musikernas styrkor.
        </li>
        <li>
          <strong>5. Forma övergångar &amp; musikaliskt ”lim”:</strong> Upptakter, trumfill, basgångar uppåt, stegringar (<em>crescendo / swells</em>) eller plötsliga stopp (<em>breaks</em>) binder ihop vers och refräng så organiskt att varje byte känns självklart.
        </li>
      </ul>
    </article>

    <!-- 3. Die 4 musikalischen Rollen (Schichten-Modell) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Modellen med 4 skikt</span>
        <span class="k-ratio-chip">Rollfördelning</span>
      </div>
      <h4>De 4 byggstenarna i varje genomskinligt arrangemang</h4>
      <p>
        Oavsett om det är popproduktion, jazzcombo eller symfoniorkester fördelar nästan alla lyckade arrangemang sina instrument på <strong>fyra tydligt skilda uppgifter</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / fokus (förgrund):</strong> Sång eller soloinstrument. Bär melodin och leder känslomässigt. Allt annat tjänar den linjen.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elbas, kontrabas, tuba, pianots vänsterhand) och trummor/slagverk smälter ihop till den rytmiska och harmoniska grunden. Med den lägsta tonen bestämmer basen hur vi uppfattar hela ackordet ovanför!</li>
        <li><strong>3. Harmonimatta (pad &amp; komp):</strong> Liggande stråkar, körer, orgel/synthmattor eller rytmiskt gitarr- och pianokomp fyller mellanregistret med harmonisk värme.</li>
        <li><strong>4. Motmelodi, utsmyckning &amp; ”ear candy” (fill &amp; kontrapunkt):</strong> Små melodiska svar, höga glansiga detaljer eller inpass, nästan alltid placerade precis där huvudmelodin hämtar andan.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Naken skiss (bara melodi &amp; grundton)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Färdigt arrangemang (groove + bas + matta + fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicing & Frequenz-Architektur -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; voicings</span>
        <span class="k-ratio-chip">Klarhet i stället för gröt</span>
      </div>
      <h4>Varför vissa arrangemang låter kristallklara och andra ”grötiga”</h4>
      <p>
        Det vanligaste nybörjarfelet när man arrangerar: piano, gitarr och stråkar spelar alla fulla ackord samtidigt i exakt samma mellanoktav (<code>C3–C4</code>). Övertonerna lägger sig över varandra och täcker sången.
      </p>
      <ul class="k-physics-list">
        <li><strong>Övertonsregeln (glest nere, tätt uppe):</strong> I det djupa registret under <code>C3</code> hamnar toner som ligger nära varandra i samma frekvensgrupp för örat (kritisk bandbredd). Täta terser eller sekunder i basen låter genast grumliga och mullrande (<em>low interval limit</em>). Därför hör bara <strong>grundtoner, oktaver och kvinter</strong> hemma i källaren, medan terser, septimor och färgtoner (<code>9, 11, 13</code>) lyser i mellanläget och höjden!</li>
        <li><strong>Sammanträngt läge (close voicing) och spritt läge (open / drop 2):</strong> Om man flyttar den näst högsta tonen i en tät fyrklang en oktav ner (<em>drop 2</em>) öppnar sig ackordet direkt, brett, varmt och genomskinligt för blås-, stråk- eller körsatser.</li>
        <li><strong>Rytmisk arbetsfördelning:</strong> Om två instrument spelar i liknande register bör de komplettera varandra rytmiskt. Stråkmattan kan till exempel hålla lugna helnoter medan den akustiska gitarren lägger korta sextondelsaccenter.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Grötigt: täta terser djupt i basen</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Kristallklart: öppen studiovoicing (glest nere, färgrikt uppe)</button>
      </div>
    </article>

    <!-- 5. Dramaturgie, Dialog & Kontrapunkt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Spänning &amp; dialog</span>
        <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Så håller man en låt levande i 3–4 minuter</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; response (fråga &amp; svar):</strong> När sången har paus i två slag i slutet av en rad svarar ett litet blås-, gitarr- eller pianomotiv precis i den luckan. I stället för att spela mot varandra för instrumenten ett samtal.
        </li>
        <li>
          <strong>Motrörelse i stämföringen (kontrapunkt / countermelody):</strong> En bra bistämma går inte envist parallellt med huvudmelodin, utan rör sig <em>åt motsatt håll</em> (när melodin stiger sjunker motstämman) eller håller lugna toner medan melodin hoppar.
        </li>
        <li>
          <strong>Kraft genom att ta bort (”drop-principen”):</strong> Det mest verkningsfulla ögonblicket i ett arrangemang uppstår ofta inte genom <em>fler</em> instrument, utan genom att det plötsligt <strong>glesnar</strong>, till exempel när bara bas och sång blir kvar i början av vers 2 eller före sista refrängen, innan bandet kommer in med full kraft igen.
        </li>
        <li>
          <strong>Öppna registret i refrängen:</strong> När basen går ner en oktav i refrängen och en hög oktavstämma eller ljusa cymbaler tillkommer samtidigt, vidgas klangbilden som ett panorama.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (melodin ropar, kompet svarar)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt i motrörelse (stämmorna öppnar sig)</button>
      </div>
    </article>

    <!-- 6. Reharmonisation & 5-Punkte-Praxischeck -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; praktisk kontroll</span>
        <span class="k-ratio-chip">Nytt ljus på samma toner</span>
      </div>
      <h4>Samma melodi i en helt ny harmonisk dräkt</h4>
      <p>
        Ett av de mäktigaste verktygen när man arrangerar är <strong>reharmonisering</strong>: melodin är identisk ton för ton, men man byter ackorden under den. Ett enkelt <code>C-dur (I)</code> kan till exempel ersättas av ett varmt <code>Fmaj7 (IVmaj7)</code>, ett vemodigt <code>Fm6 (iv6)</code> eller <code>Am9 (vi9)</code>. Genast berättar samma melodi en annan historia.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) över enkel dur (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exakt samma melodi i filmisk reharmonisering</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Checklista med 5 frågor för varje eget arrangemang:</strong></div>
        <div>1. <strong>Vem har ordet just nu?</strong> I varje ögonblick bör högst <em>ett</em> element stå i strålkastarljuset.</div>
        <div>2. <strong>Var finns andningshålen?</strong> Placera fill och motmelodier medvetet i huvudmelodins pauser.</div>
        <div>3. <strong>Är basregistret rent?</strong> Stapla inga täta terser under <code>C3</code>. Där regerar grundton, kvint och oktav.</div>
        <div>4. <strong>Hör man genast skillnaden mellan vers och refräng?</strong> Använd kontraster i register, rytm och antal instrument.</div>
        <div>5. <strong>Mutetestet:</strong> Stäng av ett spår på prov. Om låten inte saknar något var det bara utfyllnad. Ge det en tydlig uppgift, eller våga ta bort det!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Till orkester &amp; band →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Till kadenser &amp; harmonik →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Till fysik &amp; övertoner →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_SV() {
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
}
function renderInstrumentModuleHTML_SV(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_SV[refKey];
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
        <span class="inst-meta-pill">Omfång: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Roll:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Teknik &amp; lyssningstips</span>
        <span class="k-ratio-chip">Fördjupning</span>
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
function getIntervalNamingGuideHTML_SV() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Aktivt: P / G / k" : "Aktivt: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Systematik &amp; förkortningar</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Så namnges intervall (bokstav + siffra)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Varje intervallförkortning säger två saker på en gång: <strong>siffran</strong> anger steget i skalan, och <strong>bokstaven</strong> framför anger den exakta storleken i halvtoner.</p>
        <ul class="k-physics-list">
          <li><strong>1. Siffran (<code>1</code>–<code>9</code>) räknar stamtonssteg:</strong> Från <code>1</code> = prim (samma ton), <code>2</code> = sekund, <code>3</code> = ters, <code>4</code> = kvart, <code>5</code> = kvint, <code>6</code> = sext, <code>7</code> = septima, <code>8</code> = oktav till <code>9</code> = nona.</li>
          <li><strong>2. Rena intervall (<code>P</code> = <em>perfect</em>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> och <code>P8</code> finns bara i en form. De svänger i enkla talförhållanden utan ”stor” eller ”liten”.</li>
          <li><strong>3. Stora &amp; små intervall (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> De här fem intervallen finns i två varianter med exakt <strong>1 halvtons skillnad</strong>:<br> – <strong>Tyskt (<code>P / G / k</code>):</strong> stort <strong><code>G</code></strong> (<em>groß</em>, stor) för den vidare, ljusare formen, litet <strong><code>k</code></strong> (<em>klein</em>, liten) för formen som är en halvton trängre (t.ex. <code>G2</code> mot <code>k2</code>, <code>G3</code> mot <code>k3</code>).<br> – <strong>Internationellt (<code>P / M / m</code>):</strong> stort <strong><code>M</code></strong> (<em>major</em>) mot litet <strong><code>m</code></strong> (<em>minor</em>). Här är det bara stor eller liten bokstav som avgör 1 halvton och en helt annan karaktär!<br> – <strong>I svenska läroböcker (<code>R / S / L</code>):</strong> Där står ofta <strong><code>R</code></strong> för ren, <strong><code>S</code></strong> för stor och <strong><code>L</code></strong> för liten (t.ex. <code>R5</code>, <code>S3</code>, <code>L3</code>).</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Delar oktaven exakt vid <strong>6 halvtoner</strong> mellan <code>P4</code> och <code>P5</code> (överstigande kvart / förminskad kvint).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktivt skrivsätt:</strong> sekund: <code>${sym("m2")}</code> (1 HT) mot <code>${sym("M2")}</code> (2 HT) · ters: <code>${sym("m3")}</code> (3 HT) mot <code>${sym("M3")}</code> (4 HT)</div>
          <div><strong>Byta:</strong> Under <strong>Appinställningar → Musikaliskt skrivsätt → Intervallnamn</strong> kan du när som helst växla mellan <strong>Tysk (P / G / k)</strong> och <strong>Internationell (P / M / m)</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_SV(circleFilter = "all") {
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
}
function renderModesReferenceHTML_SV(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_SV
    : MODES_ENCYCLOPEDIA_SV.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Grundprincip</span>
        <span class="k-ratio-chip">Två sätt att jämföra</span>
      </div>
      <h4>Vad är egentligen modus (kyrkotonarter)?</h4>
      <p>
        Ett <strong>modus</strong> uppstår när vi använder samma tonförråd men gör en annan ton till vilande <strong>grundton (toncentrum)</strong>. På pianots vita tangenter (tonerna i C-dur) får man beroende på startton en helt annan följd av hel- och halvtonssteg: från <code>D</code> blir det <em>dorisk</em>, från <code>E</code> <em>frygisk</em>, från <code>F</code> <em>lydisk</em>, från <code>G</code> <em>mixolydisk</em>, från <code>A</code> <em>eolisk</em> och från <code>B</code> <em>lokrisk</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Samma tangenter (relativt)</h5>
          <p>Bra för teori &amp; greppbilder: ”D-dorisk använder exakt samma toner som C-dur.” Men lömskt för gehöret, eftersom C ofta klingar kvar i örat.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Samma grundton (variant)</h5>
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
}
function renderNotationReferenceHTML_SV() {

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
    <!-- 1. Aufbau des 5-Linien-Systems -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Systemet med 5 linjer</span>
        <span class="k-ratio-chip">Linjer &amp; mellanrum</span>
      </div>
      <h4>Så blir musik synlig på papper</h4>
      <p>
        Notskrift fungerar som ett koordinatsystem: den <strong>lodräta axeln</strong> bestämmer tonhöjden (längre upp = högre ton, längre ner = lägre ton), och den <strong>vågräta axeln</strong> läser man som text från vänster till höger genom tiden.
      </p>
      <ul class="k-physics-list">
        <li><strong>Räkna alltid nerifrån och upp:</strong> Det vanliga notsystemet består av <strong>5 notlinjer</strong> (1 = understa linjen till 5 = översta linjen) och <strong>4 mellanrum</strong> däremellan.</li>
        <li><strong>Omväxlande linje – mellanrum – linje:</strong> Varje steg från ett mellanrum till nästa linje (eller tvärtom) går exakt <strong>en stamton</strong> vidare i alfabetet (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Varför man behöver en klav:</strong> Utan klav är linjer och mellanrum namnlösa. Det är klaven som förankrar <em>en fast referenspunkt</em> på en viss linje.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Notnamn &amp; oktaver</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Vilket C menas? Stort, litet &amp; ”struket”</h4>
      <p>
        De sju stamtonerna <code>C D E F G A B</code> upprepas över hela klaviaturen. <strong>Tonnamnet</strong> ”C” säger därför bara <em>vilken</em> tangent i mönstret som menas, inte <em>var</em> den ligger. Först <strong>notnamnet med oktav</strong> pekar ut exakt en tangent: <code>c'</code> är inte vilket C som helst, utan klaviaturens mittersta C.
      </p>
      <ul class="k-physics-list">
        <li><strong>En oktav börjar alltid på C:</strong> Varje oktavområde går från <code>C</code> till <code>B</code>. Skrivsättet byts först vid nästa C. Därför ligger <code>b</code> direkt <em>under</em> <code>c'</code> och inte ovanför.</li>
        <li><strong>Stor = låg, liten = högre:</strong> <strong>Stora oktaven</strong> heter så för att man skriver dess toner med stora bokstäver (<code>C D E … B</code>). Oktaven ovanför skrivs med små (<code>c d e … b</code>), och det är <strong>lilla oktaven</strong>.</li>
        <li><strong>”Struket” betyder: räkna strecken.</strong> Från mittersta C får varje högre oktav ett streck till: <code>c'</code> = <em>ettstruket c</em>, <code>c''</code> = <em>tvåstruket c</em>, <code>c'''</code> = <em>trestruket c</em>. I stället för streck ser man också upphöjda siffror (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Namnen kommer från den gamla tyska orgeltabulaturen, där man faktiskt drog streck ovanför bokstäverna.</li>
        <li><strong>Under stora oktaven:</strong> Nedåt följer <strong>kontraoktaven</strong> (<code>C₁</code>, skrivs även <code>,C</code>) och <strong>subkontraoktaven</strong> (<code>C₂</code>). Där finns de lägsta tonerna på piano, kontrabas och orgel.</li>
        <li><strong>Så säger man:</strong> <code>g'</code> = ”ettstruket g”, <code>fiss''</code> = ”tvåstruket fiss”, <code>a</code> = ”lilla a”, <code>B</code> = ”stora B”, <code>E₁</code> = ”kontra-E”.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Basklav: stora C, lilla c, c'</h5>
          <p>Tre C med en oktavs avstånd: <code>C</code> på 2:a hjälplinjen nedanför, <code>c</code> i 2:a mellanrummet och <code>c'</code> på 1:a hjälplinjen ovanför.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-klav: c', c'', c'''</h5>
          <p>I G-klaven fortsätter det: <code>c'</code> på 1:a hjälplinjen nedanför, <code>c''</code> i 3:e mellanrummet och <code>c'''</code> på 2:a hjälplinjen ovanför.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Klaviaturens alla oktaver i en överblick:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Subkontraoktaven</strong> <code>C₂ – B₂</code> (internationellt <code>C0 – B0</code>): bara pianots tre lägsta tangenter från <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Kontraoktaven</strong> <code>C₁ – B₁</code> (<code>C1 – B1</code>): de lägsta bastonerna, t.ex. <code>E₁</code> på kontrabas och elbas (41 Hz).</li>
        <li><strong>Stora oktaven</strong> <code>C – B</code> (<code>C2 – B2</code>): t.ex. cellons låga C-sträng och gitarrens låga <code>E</code>.</li>
        <li><strong>Lilla oktaven</strong> <code>c – b</code> (<code>C3 – B3</code>): mansrösternas kärnområde; fiolens lägsta ton är <code>g</code>.</li>
        <li><strong>Ettstrukna oktaven</strong> <code>c' – b'</code> (<code>C4 – B4</code>): mittersta C och kammartonen <code>a'</code> = 440 Hz.</li>
        <li><strong>Tvåstrukna oktaven</strong> <code>c'' – b''</code> (<code>C5 – B5</code>): höga kvinnoröster, flöjt och fiol.</li>
        <li><strong>Trestrukna oktaven</strong> <code>c''' – b'''</code> (<code>C6 – B6</code>): piccolaflöjt och sopranens topptoner. Nattens drottning sjunger upp till <code>f'''</code>.</li>
        <li><strong>Fyrstrukna oktaven</strong> <code>c'''' – b''''</code> (<code>C7 – B7</code>), och ovanför den bara <code>c'''''</code> (<code>C8</code>) som pianots högsta tangent.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Två skrivsätt, samma ton:</strong> I Sverige och de tyskspråkiga länderna är stora och små bokstäver med streck vanliga (Helmholtz skrivsätt). Internationellt numrerar man oktaverna i stället, och även de byts vid C: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Tumregel för små bokstäver: antal streck + 3 = oktavnummer.</div>
        <div><strong>I den här appen:</strong> Texten under noterna följer din inställning ”Notsystem” i appinställningarna: med ”Traditionell” <code>c'</code>, <code>fiss''</code>, <code>H</code>, med ”Internationell” <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Se upp med keyboard &amp; DAW:</strong> Vissa program och instrument (t.ex. Ableton Live och Yamaha-keyboard) kallar mittersta C för <code>C3</code> i stället för <code>C4</code>. MIDI-numret är entydigt: mittersta C är alltid not 60.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Klaverna i en överblick</span>
        <span class="k-ratio-chip">G-klav • basklav • altklav</span>
      </div>
      <h4>Tre perspektiv på samma klaviatur</h4>
      <p>
        Den orange linjen visar klavens <strong>referens- eller ankarton</strong>. Från den enda kända tonen kan du räkna ut varje annan linje på några sekunder.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-klav (diskantklav)</h5>
          <p>Spiralen omsluter <strong>2:a linjen nerifrån = g' (G4)</strong>. Standard för melodiinstrument (fiol, flöjt, trumpet), sång (sopran/alt) och pianots högerhand.</p>
          <p><strong>Minnesramsa för linjerna (nerifrån och upp):</strong> <em>e' – g' – b' – d'' – f''</em> (”En Gammal Björn Dansar Fint”); mellanrummen: <em>f' – a' – c'' – e''</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hör ankartonen g' (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Basklav (F-klav)</h5>
          <p>De två prickarna ramar in <strong>4:e linjen nerifrån = lilla f (F3)</strong>. Standard för pianots vänsterhand, cello, kontrabas, elbas, trombon, fagott och låga mansröster.</p>
          <p><strong>Minnesramsa för linjerna (nerifrån och upp):</strong> <em>G – B – d – f – a</em> (”Glada Björnar Dansar Fint Alltid”); mellanrummen: <em>A – c – e – g</em> (”Alla Cyklar Efter Glass”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hör ankartonen f (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altklav (C-klav)</h5>
          <p>Tecknets mitt pekar exakt på <strong>3:e (mittersta) linjen = ettstruket c' (C4 / mittersta C)</strong>. Huvudklaven för viola och äldre körsatser.</p>
          <p><strong>Symmetriknepet:</strong> Eftersom <code>C4</code> sitter exakt i mitten ligger <em>c'</em> på linje 3, <em>e'</em> på linje 4 och <em>g'</em> på linje 5, och nedåt <em>a</em> på linje 2 och <em>f</em> på linje 1.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hör ankartonen c' (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Samma mittersta C (C4) förbinder alla tre systemen:</strong> I <strong>G-klaven</strong> ligger c' på 1:a hjälplinjen <em>nedanför</em>, i <strong>altklaven</strong> precis i <em>mitten (linje 3)</em> och i <strong>basklaven</strong> på 1:a hjälplinjen <em>ovanför</em>!</div>
        <div><strong>Fler specialklaver (utblick):</strong> <strong>Tenorklaven</strong> placerar samma C-klav en linje högre, på 4:e linjen (vanligt för höga passager på cello, fagott och trombon). Oktaverande klaver (G-klav med en liten 8 under eller över) flyttar gitarr eller piccola bekvämt en hel oktav utan ett virrvarr av hjälplinjer.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Läs hjälplinjer säkert</span>
        <span class="k-ratio-chip">Upp till ±3 hjälplinjer</span>
      </div>
      <h4>Ut ur buren med 5 linjer, utan att räkna</h4>
      <p>
        När toner ligger högre än 5:e linjen eller lägre än 1:a linjen förlänger man systemet bara för den noten med korta <strong>hjälplinjer</strong>. I den här appen tränar du upp till <strong>3 hjälplinjer åt båda håll</strong>, precis det område som förekommer dagligen i noter för band, orkester och piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>G-klav: 3 hjälplinjer nedanför och ovanför</h5>
          <p>Bilden visar till vänster 3:e, 2:a och 1:a hjälplinjen nedanför (<code>f – a – c'</code>), i mitten mittlinjen <code>b'</code> och till höger 1:a, 2:a och 3:e hjälplinjen ovanför (<code>a'' – c''' – e'''</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Basklav: djupa register &amp; höga lägen</h5>
          <p>Nedåt räcker 3 hjälplinjer via <code>E – C</code> till kontra-A (<code>A₁</code> = <code>A1</code>), uppåt via mittersta <code>c'</code> till <code>e'</code> och <code>g'</code> för melodiskt spel på cello eller med pianots vänsterhand.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Riktmärken i stället för att räkna:</strong> Lägg två fasta ”bojar” på minnet åt varje håll, i G-klaven till exempel nedanför <code>c'</code> (1:a linjen) &amp; <code>a</code> (2:a linjen) och ovanför <code>a''</code> (1:a linjen) &amp; <code>c'''</code> (2:a linjen). Varje ton direkt ovanför eller under läser du som ett grannsteg.</li>
        <li><strong>Känn igen mönster av linjer och mellanrum:</strong> Från <em>linje till linje</em> eller <em>mellanrum till mellanrum</em> är det alltid en ters (som i treklangen!), från linje till mellanrum en sekund. Det sparar minst hälften av räknandet.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Förtecken &amp; skrivsätt</span>
        <span class="k-ratio-chip">♯ • ♭ • B eller H</span>
      </div>
      <h4>Svarta tangenter, enharmonik &amp; B/H-fällan</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fiss</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / Bess</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kors (<code>♯</code>):</strong> Höjer stamtonen med exakt <strong>1 halvton</strong> (en tangent åt höger). <code>F</code> blir <code>Fiss</code> / <code>F♯</code>.</li>
            <li><strong>b (<code>♭</code>):</strong> Sänker stamtonen med exakt <strong>1 halvton</strong> (en tangent åt vänster). <code>G</code> blir <code>Gess</code> / <code>G♭</code>.</li>
            <li><strong>Enharmonisk förväxling:</strong> På klaviaturen delar till exempel <code>Fiss (F♯)</code> och <code>Gess (G♭)</code> exakt samma svarta tangent, men i noterna ser man olika steg beroende på tonarten!</li>
            <li><strong>Se upp med B och H:</strong> I dagens musikundervisning heter den vita tangenten under C <strong>B</strong> och den sänkta svarta tangenten <strong>Bess</strong>. I skrift motsvarar det <strong>B</strong> och <strong>B♭</strong>, precis som på engelska. I äldre svenska noter och ofta i klassisk musik heter de i stället <strong>H</strong> och <strong>B</strong>, som på tyska. På franska, italienska och spanska heter de <strong>si</strong> och <strong>si♭</strong>. Kontrollera därför alltid vad ett B betyder i dina noter. Du kan byta när som helst i <em>appinställningarna</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tonarter &amp; fasta förtecken</span>
        <span class="k-ratio-chip">Notläsning med ♮</span>
      </div>
      <h4>När förtecken gäller för hela stycket</h4>
      <p>
        I stället för att trycka ett <code>♯</code> eller <code>♭</code> framför varje enskild not står tonartens fasta förtecken <strong>i början, bredvid klaven</strong>. De ändrar den tonen i <strong>alla oktaver</strong>, så länge inget återställningstecken (<code>♮</code>) griper in.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Korstonarter (ordning: Fiss – Ciss – Giss – Diss – Aiss – Eiss)</h5>
          <p>I <strong>D-dur (2♯)</strong> blir varje <code>F</code> till <code>Fiss</code> och varje <code>C</code> till <code>Ciss</code>. Först <code>♮</code> framför den sista noten gör <code>F</code> vitt igen!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>♭-tonarter (ordning: Bess – Ess – Ass – Dess – Gess – Cess)</h5>
          <p>I <strong>Ess-dur (3♭)</strong> står <code>Bess</code>, <code>Ess</code> och <code>Ass</code> i början av systemet och förvandlar varje sådan not automatiskt, tills ett <code>♮</code> återställer den (som framför den sista noten: a i stället för ass).</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_SV() {
  return `
    <!-- 1. Wie Schall entsteht & was Sinuskurven sind -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Så uppstår ljud &amp; klang</span>
        <span class="k-ratio-chip">cirka 343 m/s</span>
      </div>
      <h4>Från darrande luft till sinuskurva</h4>
      <p>
        När du knäpper på en gitarrsträng eller börjar nynna rör sig något mycket snabbt fram och tillbaka. Darrningen knuffar till små luftpartiklar, och precis som vågor på vatten breder en tryckvåg ut sig med omkring <strong>343 meter per sekund</strong>. När den når dig rör sig din trumhinna i exakt samma takt, och hjärnan gör musik av det.
      </p>
      <p>
        Tänk dig en gunga som svänger fram och tillbaka helt jämnt och utan ryck. Ritar du upp den mjuka rörelsen över tid får du en <strong>sinuskurva</strong>. Den är varje klangs minsta byggsten och har exakt <strong>en enda frekvens</strong> utan tillägg. Riktiga instrument svänger mycket ”knöligare”, eftersom de blandar många extra vågor samtidigt.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Ren sinuskurva (1 frekvens)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>En helt rund S-kurva utan taggar. Låter slät och neutral, som en stämgaffel eller en svag vissling.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Riktig klang (grundton + övertoner)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Många sinuskurvor lägger sig ovanpå varandra. Taggarna och groparna ger varje instrument dess karaktär.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = svängningens hastighet</strong>
          <span><code>65 Hz</code> (lågt <code>C2</code>) svänger 65 gånger per sekund, en verklig våg på <strong>5,24 meter</strong> i rummet! <code>440 Hz</code> (<code>A4</code>) mäter bara <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = dubbel hastighet</strong>
          <span>Örat tänker i förhållanden: från <code>220 → 440 Hz</code> (+220 Hz) och från <code>440 → 880 Hz</code> (+440 Hz) låter språnget exakt lika. Båda är 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitud = ljudstyrka</strong>
          <span>Hur kraftigt vågen slår ut (mäts i decibel, dB) gör tonen starkare eller svagare. Hastigheten (tonhöjden) påverkas inte.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Vågform = klangfärg</strong>
          <span>Slät våg = mjuk som en flöjt. Taggig våg = bitande och övertonsrik som en distad elgitarr eller trumpet.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Lyssna direkt: oktavsprång &amp; olika vågformer på C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Ren sinuskurva</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangel (mjukare)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sågtand (bitande)</button>
        </div>
      </div>
    </article>

    <!-- 2. Das Frequenzspektrum -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspektrumet</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klangens fingeravtryck: vad finns i en ton?</h4>
      <p>
        När ett piano och en gitarr spelar exakt samma ton <code>C4</code> hör du skillnaden direkt, trots att huvudfrekvensen är identisk! Hemligheten ligger i <strong>frekvensspektrumet</strong>: varje naturlig ton är egentligen ett helt lag av många sinuskurvor samtidigt.
      </p>
      <p>
        Ett spektrum (eller visualiseringen i en musikspelare) visar som en röntgenbild vilka frekvenser som är med och hur starka de är. Längst till vänster står grundtonen (<code>1×</code>), och till höger om den lyser dess snabbare syskon (övertonerna <code>2×</code> till <code>10×</code>). Välj en klang och hör skillnaden direkt:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinuston:</strong> Bara en enda stapel vid 1×, inga övertoner alls. Låter mycket slätt, nästan sterilt, eftersom inga högre frekvenser färgar klangen.">▶ Sinuston (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sampling):</strong> Kraftig grundton och runda låga övertoner som tonar ut mjukt uppåt. Därför låter pianot fylligt och varmt.">▶ Pianosampling (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitarr (sampling):</strong> Den plockade strängen lägger betydligt mer energi i de mellersta och övre staplarna. Därifrån kommer briljansen och anslagets ”pluck”.">▶ Gitarrsampling (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Stråkar (sampling):</strong> Stråken håller även höga övertoner (6×–10×) igång hela tiden. Därför skimrar stråkar som silke och hörs bra igenom mixen.">▶ Stråksampling (C4)</button>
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
          <strong>Ren sinuston:</strong> Bara en enda stapel vid 1×, inga övertoner alls. Låter mycket slätt, nästan sterilt, eftersom inga högre frekvenser färgar klangen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subbas &amp; bas (20 – 250 Hz)</strong>
          <span>Bastrumma, elbas och fundament. De här långa vågorna känner du ofta först i magen.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mellanregister &amp; värme (250 Hz – 2 kHz)</strong>
          <span>Här bor sång, pianots kropp och gitarrackord. För mycket av det låter lätt ”burkigt”.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Närvaro &amp; bett (2 – 6 kHz)</strong>
          <span>Konsonanter som ”T” och ”K”, plektrumklick och tydlighet. Örat är särskilt känsligt här.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 kHz)</strong>
          <span>Cymbalskimmer, fina andetag och silkeslen rumsklang ända upp till gränsen för människans hörsel.</span>
        </div>
      </div>
    </article>

    <!-- 3. Interaktives 3-Spur-Wellenlabor -->
    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktivt våglabb</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Stoppa vågen</button>
      </div>
      <h4>Se våglängder &amp; blandade vågor live</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        De streckade linjerna markerar <strong>1 hel våg av grundtonen (grön)</strong>. Under den svänger den <strong>2:a tonen (orange)</strong>, och längst ner i spår 3 ser du den verkliga <strong>summan av båda vågorna</strong>, precis så som den trycker mot trumhinnan.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_SV["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Stor ters (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Liten ters (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Stor sext (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Liten sekund (16:15)</button>
      </div>
    </div>

    <!-- 4. Stehende Wellen & erweiterte Obertonreihe (1-12) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Musikens naturlag</span>
        <span class="k-ratio-chip">1× till 12× grundton</span>
      </div>
      <h4>Stående vågor &amp; övertonsserien (deltoner 1 till 12)</h4>
      <p>
        När du knäpper på en sträng som är fastspänd till vänster och höger står den still i ändarna. Därför svänger den samtidigt som helhet, i halvor (dubbelt så snabbt), i tredjedelar (tre gånger så snabbt), i fjärdedelar… Så finns det av naturen en hel stege av dolda övertoner i varje enskild ton!
      </p>
      <p>
        Tryck på brickorna! Särskilt spännande är de lila tonerna <strong>7</strong> och <strong>11</strong> (”alphornets fa”): de ligger <em>mellan</em> två pianotangenter (7:an omkring 31 cent under bess). Ren, oförfalskad natur.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_SV.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Delton ${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Varför dur låter så självklart:</strong> Deltonerna <strong>4 : 5 : 6</strong> bildar automatiskt en strålande durtreklang. En ren molltreklang dyker upp mycket högre upp, först vid <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_SV.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hela serien (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durkärnan (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollkärnan (10:12:15)</button>
      </div>
    </article>

    <!-- 5. Schwebung (Beats) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustiska svävningar</span>
        <span class="k-ratio-chip">Avstånd i Hz = pulser/s</span>
      </div>
      <h4>När vågor ”pumpar”: stämma på gehör</h4>
      <p>
        När två strängar klingar nästan lika högt möts deras vågtoppar ibland (dubbelt utslag, alltså starkare) och går strax därefter rakt emot varandra (tyst ett ögonblick). Det hörbara gungandet (”vau-vau-vau”) kallas <strong>svävning</strong>. Hur många gånger det pulserar per sekund visar exakt <strong>skillnaden i hertz</strong>! När båda strängarna är perfekt stämda blir gungandet helt lugnt.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · helt lugnt)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 ggr/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · snabbt flimmer)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · sträv friktion)</button>
      </div>
    </article>

    <!-- 6. Reine Stimmung vs. Gleichstufige Klavier-Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stämning &amp; pianots kompromiss</span>
        <span class="k-ratio-chip">+23,5 cent glapp</span>
      </div>
      <h4>Varför inget piano i världen är stämt ”helt rent”</h4>
      <p>
        Ett märkligt påhitt av fysiken: staplar man 12 perfekta kvinter (3:2) ovanpå varandra hamnar man en aning för högt, omkring <strong>23,5 cent</strong> högre än 7 exakta oktaver! Om en pianostämmare stämde C-dur absolut rent skulle avlägsna tonarter som Fiss-dur låta fruktansvärt falskt.
      </p>
      <p>
        Den moderna musikens smarta kompromiss heter <strong>liksvävande stämning</strong>: oktaven delas helt enkelt i 12 exakt lika stora små steg. Nu fungerar varje låt i varje tonart, men i gengäld ligger den stora tersen (C–E) på varje piano <strong>14 cent högre</strong> än den rena naturtersen. Hör skillnaden mellan teoretiskt ren stämning och ett riktigt inspelat piano:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren stämning (5:4)</h5>
          <p>Inga svävningar alls. Smälter ihop helt slätt, men fungerar inte i alla tonarter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren ters (5:4 · slät)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / liksvävande (+14 ct)</h5>
          <p>Riktiga pianosamplingar från studion: ett lätt skimmer, men spelbart i alla 12 tonarter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoters (sampling C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C-dur (sampling)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_SV(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_SV
    : RHYTHM_INSTRUMENTS_DATA_SV.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Så delar slagverket på ett groove (frekvensfördelning):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Varje instrument har sitt eget klangområde, så att groovet förblir tydligt: <strong>bastrumman</strong> längst ner, <strong>virveln</strong> med tryck i mellanregistret, <strong>hi-hat &amp; shaker</strong> som glittrar högst upp.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Bandgroove (bastrumma + virvel + hi-hat + shaker)</button>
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
      <p><strong>Roll:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_SV() {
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
}
function renderSingAndPlayReferenceHTML_SV() {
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
}
function renderVocalsReferenceHTML_SV() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Människans röst</span>
        <span class="k-ratio-chip">Det första instrumentet</span>
      </div>
      <h4>Hur fungerar människans röst?</h4>
      <p>Rösten förenar tre mekaniskt-akustiska system i en enda kropp. Till skillnad från en gitarr eller flöjt är ”lådan” böjlig: på några millisekunder kan vi ändra tonhöjd, ljudstyrka, övertonshalt och språkljud (vokaler och konsonanter) samtidigt.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Motorn (andning &amp; stöd)</strong> När du andas in sänks <em>mellangärdet</em> och skapar plats i lungorna. När du sjunger doserar magmusklerna och musklerna mellan revbenen det <em>subglottiska lufttrycket</em> (”stödet”) i stället för att snöra ihop halsen.
        </div>
        <div class="physics-fact-item">
          <strong>2. Tongeneratorn (struphuvudet &amp; glottis)</strong> I struphuvudet spänns de två <em>stämläpparna</em>. Lufttrycket underifrån pressar isär dem, och deras spänning och <em>Bernoullieffekten</em> sluter dem igen (100–1000 gånger per sekund). Då uppstår en övertonsrik råsignal.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonatorn (ansatsröret &amp; formanter)</strong> Svalg, mun- och näshåla filtrerar råsignalen. Med tunga, käke, läppar och mjuka gommen flyttar vi <em>formanter</em> (resonanstoppar). Så skiljer vi ett mörkt ”O” från ett ljust ”I”.
        </div>
        <div class="physics-fact-item">
          <strong>4. Sångarformanten (~3 000 Hz)</strong> Genom att vidga nedre svalget samlar skolade klassiska röster energi kring 2,8–3,2 kHz. Eftersom en orkester är svagare i det området tränger en operasolist igenom 80 instrument helt utan förstärkning!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Hör vokalklang som ackord</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Register &amp; tekniker</span>
        <span class="k-ratio-chip">Klangfärger</span>
      </div>
      <h4>Röstregister &amp; sångtekniker</h4>
      <p>Röstens karaktär förändras i grunden beroende på vilka muskler som spänner stämläpparna och hur mycket, och på om hela muskelmassan svänger eller bara de fina slemhinnekanterna:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Bröströst (modalregister, M1)</strong> Hela stämläpparnas massa svänger med. Resultatet är en varm, jordad och övertonsrik klang. Det är vår vanliga talröst och kraftbasen i låga och mellersta lägen.
        </div>
        <div class="physics-fact-item">
          <strong>Huvudröst &amp; falsett (M2)</strong> Stämläpparna sträcks ut och blir tunnare, och det är främst de fina kanterna som svänger. Låter lättare, svävande och flöjtlikt (hos män avgränsat som <em>falsett</em>, hos kvinnor sömlöst som lyrisk huvudröst).
        </div>
        <div class="physics-fact-item">
          <strong>Mixröst (mix / voix mixte)</strong> Överbryggar <em>passaggiot</em> (skarven mellan bröst- och huvudregister). Med balanserad muskelspänning låter övergången stabil rakt igenom, utan att rösten plötsligt slår över.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musikal, gospel)</strong> Bröströstens dominans förlängd upp i högre lägen, med kraftigt bålstöd och anpassade vokaler. Starkt, direkt och fullt av närvaro, oftast upp till ungefär d²–f² (kvinnor) respektive a¹–c² (män).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> En naturlig, regelbunden variation i frekvens och ljudstyrka på ungefär 5–7 Hz när strupen är avspänd. Ger långa toner värme och gör det lättare att höra en röst i ensemblen.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; övertonssång</strong> <em>Scat</em> (jazz) härmar blåssolon med rytmiska stavelser (”shoo-be-doo”). I <em>övertonssång</em> formar munhålan så skarpa resonanser över en låg grundton att övertoner hörs som en andra, visslande melodi!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Körsats (SATB)</span>
        <span class="k-ratio-chip">Stämmor &amp; uppbyggnad</span>
      </div>
      <h4>Så delas en kör upp: SATB &amp; röstlägen</h4>
      <p>Standarden för blandade körer världen över heter <strong>SATB</strong>, efter de fyra huvudstämmorna uppifrån och ner. I större körer delas var och en av grupperna ofta upp i I (högre/ljusare) och II (lägre/mörkare) (åttastämmigt: <em>SSAATTBB</em>).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • omfång cirka c¹–c³</strong> Den högsta kvinno- eller gossrösten. Bär oftast huvudmelodin, leder överstämmorna och ger ackordet strålglans.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • omfång cirka f–e²</strong> Den låga kvinnorösten (eller låg gossröst/kontratenor). Ger det harmoniska hjärtat (terser, septimor, skavande förhållningar) och tätar klangen under sopranen.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • omfång cirka c–a¹</strong> Den höga mansrösten (klingar en oktav lägre än den ofta noteras i G-klav!). Binder ihop mans- och kvinnoregistren och sjunger lyriska motmelodier eller strålande topptoner.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • omfång cirka E–e¹</strong> Den lägsta mansrösten och körens akustiska fundament. Basen anger den harmoniska grundtonen. Intonerar basen rent faller alla andra stämmor på plats ovanför.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton &amp; kontratenor</strong> Tre viktiga mellanlägen: <em>mezzosopran</em> (a–a², varm, mellan sopran och alt), <em>baryton</em> (G–g¹, den vanligaste mansrösten, mellan tenor och bas) och <em>kontratenor</em> (manlig altröst med tränad falsett).
        </div>
        <div class="physics-fact-item">
          <strong>Andra körtyper</strong> <em>Damkör (SSAA)</em> och <em>manskör (TTBB / barbershop)</em> använder tätare lägen där övertonerna smälter ihop extra mycket. I modern <em>a cappella-pop</em> ersätter en röst med vocal percussion (beatbox) trummorna.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Sopranläge</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Altläge</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenorläge</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Basfundament</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonation &amp; lyssnande</span>
        <span class="k-ratio-chip">Ren stämning</span>
      </div>
      <h4>Varför en a cappella-kör låter renare än ett piano</h4>
      <p>Ett piano är stämt i <strong>liksvävande temperatur</strong>: de stora terserna klingar ungefär 14 cent (omkring en sjundedels halvton) för högt, så att man kan spela i alla tolv tonarter. Men sångare är inte bundna till fasta tangenter.</p>
      <p>När en kör sjunger utan instrument anpassar sig rösterna av sig själva till de fysikaliskt <strong>rena frekvensförhållandena</strong> (oktav 2:1, kvint 3:2, stor ters 5:4). Så fort en ters sjungs verkligt ren och utan svävningar förstärker de gemensamma övertonerna varandra, och kören låter plötsligt lugnare, fylligare och mer strålande.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Bygg stämmorna (bas → sopran)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Full SATB-körklang</button>
        <button class="btn-tool" data-open-warmup="true">▶ Öppna avsnittet ”Sång”</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_SV = [{"key":"P1","symbol":"P1","name":"Ren prim","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 betyder att båda tonerna svänger exakt lika snabbt. När ton 1 gör en svängning gör ton 2 också en. Det är precis samma tonhöjd.","category":"pure","mood":"Total sammansmältning, vila, identitet","physics":"Båda tonerna har exakt samma frekvens (t.ex. 261,6 Hz och 261,6 Hz). Ljudvågorna täcker varandra helt.","songsAsc":"”One Note Samba” (versmelodin på en enda ton), början av ”Thank You for the Music” (ABBA – de två första stavelserna)","songsDesc":"Varje upprepad ton i rytmiska hookar (t.ex. introt till Lady Gagas ”Poker Face”)"},{"key":"m2","symbol":"m2","name":"Liten sekund","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 betyder att den övre tonen svänger bara lite snabbare än den undre. Topparna möts först efter 16 svängningar (eller 15 i den undre tonen), och däremellan uppstår skarp friktion.","category":"tension","mood":"Hårt spänd, smygande, mystisk, angelägen (ledton!)","physics":"Vågorna behöver 16 svängningar för att mötas igen. Eftersom tonerna ligger så nära varandra på basilarmembranet i innerörat uppstår en tydligt hörbar strävhet.","songsAsc":"”Hajen” (Jaws-temat: du-dum…), ”Rosa pantern” (det första kromatiska steget), ”Für Elise” (motivet E–Diss–E)","songsDesc":"”Für Elise” (Beethoven – de två första tonerna E → Diss), ”Joy to the World” (det första steget nedåt)"},{"key":"M2","symbol":"M2","name":"Stor sekund","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 betyder att 8 svängningar i den undre tonen motsvarar 9 i den övre. Så nära att tonerna hör ihop, men så långt ifrån att det låter som ett tydligt melodiskt steg.","category":"major","mood":"Naturligt gångsteg, berättande, öppet, början på en melodi","physics":"Förhållandet 9:8 uppstår av sig självt när du staplar två rena kvinter och går ner en oktav. Det låter som ett mjukt steg hemifrån.","songsAsc":"”Happy Birthday” (”Hap-py BIRTH-day”), ”Stilla natt”, ”Broder Jakob” (de två första tonerna C → D)","songsDesc":"”Yesterday” (The Beatles – ”Yes-ter-day”), ”Mary Had a Little Lamb”"},{"key":"m3","symbol":"m3","name":"Liten ters","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 betyder att den övre tonen svänger 6 gånger medan den undre svänger 5. Ett tätt, stabilt förhållande som låter varmt, mjukt och uttrycksfullt.","category":"minor","mood":"Eftertänksam, varm, melankolisk, jordig och intim","physics":"Med 6:5 är förhållandet fortfarande mycket enkelt (konsonant), men tonen ligger lägre än i den stora tersen. Det är den känslomässiga kärnan i varje mollackord.","songsAsc":"”Seven Nation Army” (The White Stripes – riffets första språng), ”Greensleeves”, ”Smoke on the Water” (första steget)","songsDesc":"”Hey Jude” (The Beatles – ”Hey Jude”), gökens klassiska rop i skogen, ”This Old Man”"},{"key":"M3","symbol":"M3","name":"Stor ters","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 betyder att 5 svängningar i den övre tonen ryms i 4 i grundtonen. Eftersom 5 och 4 är små heltal smälter tonerna ihop till en ljus, strålande durklang.","category":"major","mood":"Ljus, vänlig, varm, självsäker (hjärtat i varje durtreklang)","physics":"Förhållandet 5:4 finns redan långt ner i övertonsserien (femte deltonen) i varje sjungen eller knäppt ton.","songsAsc":"”When the Saints Go Marching In”, ”Morning Has Broken” (Cat Stevens), ”Kumbaya”","songsDesc":"”Summertime” (Gershwin), ”Swing Low, Sweet Chariot”, början av Beethovens femte symfoni"},{"key":"P4","symbol":"P4","name":"Ren kvart","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 betyder att den övre tonen svänger 4 gånger medan den undre svänger 3. Efter var tredje svängning möts tonerna igen!","category":"pure","mood":"Ropande, högtidlig, fanfarlik, vidöppen","physics":"Som kvintens omvändning inom oktaven har kvarten det enkla förhållandet 4:3. Ensam låter den stensäker, men över en baston vill den ofta gå ett steg ner till tersen.","songsAsc":"”Bröllopsmarschen” (Wagner – ”Here Comes the Bride”), ”Harry Potter” (första språnget i Hedwigs tema), ”Amazing Grace”","songsDesc":"”Eine kleine Nachtmusik” (Mozart – första intervallet), ”O Come, All Ye Faithful”"},{"key":"TT","symbol":"TT","name":"Tritonus (överst. kvart / förm. kvint)","semitones":6,"ratio":"ca 45 : 32","ratioExplain":"45 : 32 betyder att vågorna nästan inte hittar någon gemensam nämnare. De möts först efter 32 och 45 svängningar. Örat hör den ständiga korsströmmen som knastrande spänning!","category":"tension","mood":"Svävande, mystisk, elektrisk, oupplöst","physics":"På pianot delar den oktaven exakt på mitten (6 halvtoner). Eftersom vågorna saknar en enkel gemensam nämnare uppstår en omisskännlig harmonisk friktion. Den är motorn i dominantseptimackordet (V7).","songsAsc":"Temat till ”Simpsons” (”The Simp-sons”), ”Maria” (West Side Story)","songsDesc":"”Black Sabbath” (inledningsriffet), ”YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Ren kvint","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 betyder att den övre tonen svänger exakt en och en halv gång så snabbt som grundtonen. På två långa vågor går tre korta, helt utan svävning. Ren stabilitet!","category":"pure","mood":"Heroisk, kraftfull, jordad, kristallklar (powerchordens ryggrad)","physics":"Efter oktaven är 3:2 musikens enklaste frekvensförhållande. Tack vare den klarheten låter kvinter (powerchords) tajta även på kraftigt distade elgitarrer.","songsAsc":"”Star Wars” (huvudtemat), ”Blinka lilla stjärna”, ”Also sprach Zarathustra” (2001)","songsDesc":"Temat till ”The Flintstones”, ”Game of Thrones” (huvudtemat – första språnget nedåt)"},{"key":"m6","symbol":"m6","name":"Liten sext","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 betyder att 5 svängningar i grundtonen motsvarar 8 i den övre tonen. Klangen känns vid och svepande med en stråk av längtan.","category":"minor","mood":"Längtansfull, dramatisk, bitterljuv, filmiskt romantisk","physics":"Den stora tersens omvändning (8:5). Förenar stort melodiskt omfång med mjuk mollfärg.","songsAsc":"”The Entertainer” (Scott Joplin – efter upptakten), ”In My Life” (The Beatles – gitarrintrot)","songsDesc":"Temat till ”Love Story” (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Stor sext","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 betyder att den övre tonen svänger 5 gånger medan grundtonen svänger 3. De små heltalen ger det stora språnget en särskilt varm, sånglig glöd.","category":"major","mood":"Lyftande, hjärtlig, lantlig, inbjudande","physics":"Nära släkt med den lilla tersen (dess omvändning). Förhållandet 5:3 känns mjukt, lyriskt och naturligt att sjunga.","songsAsc":"”My Bonnie Lies Over the Ocean”, ”Dashing Through the Snow” (Jingle Bells), tv-bolaget NBC:s signal","songsDesc":"”The Music of the Night” (Fantomen på Operan), ”Man in the Mirror” (Michael Jackson – ”I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"Liten septima","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (i naturtonsserien även 7 : 4) betyder att den övre tonen nästan har oktavens dubbla hastighet (18:9 vore 2:1) men stannar strax under. Det ger det typiskt avslappnade draget i blues och soul.","category":"tension","mood":"Bluesig, avslappnad, själfull, med ett mjukt drag nedåt","physics":"Finns naturligt som sjunde deltonen (7:4). Den låter inte hård utan mjukar upp harmoniken och driver grooves med dominantseptimackord.","songsAsc":"”The Winner Takes It All” (ABBA), ”Somewhere” (West Side Story – ”There’s a place for us”), det ursprungliga ”Star Trek”-temat","songsDesc":"”Watermelon Man” (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Stor septima","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 är bara en liten halvton från 16 : 8 (oktaven 2:1!). Eftersom tonerna nästan men inte riktigt når oktaven skimrar de av skarp spänning.","category":"tension","mood":"Drömsk och fyllig (i maj7-ackord) eller bitsk och spänd (ensam)","physics":"Bara en halvton under oktaven (15:8). Naken skaver den skarpt mot grundtonen, men inbäddad i en durtreklang (Cmaj7) blir den till varm, avslappnad jazz.","songsAsc":"”Take On Me” (a-ha – refrängens början), ”Don’t Know Why” (Norah Jones), ”Superman” (mellandelen)","songsDesc":"”I Love You” (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Ren oktav","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 betyder att den övre tonen svänger exakt dubbelt så snabbt som den undre (halva våglängden). Varje lång våg ramar in två korta, och de smälter nästan ihop till en enda ton!","category":"pure","mood":"Rymd, klarhet, fullbordan: samma ton på en högre nivå","physics":"Exakt dubbel frekvens (2:1). När män sjunger ”samma” melodi tillsammans med kvinnor eller barn sjunger de oftast helt naturligt på oktavavstånd.","songsAsc":"”Somewhere Over the Rainbow” (Trollkarlen från Oz), ”Singin’ in the Rain”","songsDesc":"”Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"Liten nona","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 betyder att den övre tonen svänger lite mer än dubbelt så snabbt som grundtonen (oktav + liten sekund). Det krångliga förhållandet ger intensiv, eldig friktion.","category":"tension","mood":"Exotisk, dramatisk, högspänd (flamenco & altererade jazzvoicings)","physics":"En oktav plus en halvton. Det större avståndet mildrar skärpan något jämfört med den lilla sekunden men behåller den mörka udden.","songsAsc":"Altererade dominantvoicings i jazz (V7♭9) och spanska flamencolöpningar på gitarr","songsDesc":"Dramatiska accenter i filmmusik"},{"key":"M9","symbol":"M9","name":"Stor nona","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 betyder att den övre tonen gör 9 svängningar medan den djupa grundtonen gör 4 (mer än dubbelt så snabbt). Det stora avståndet ger en luftig, ljus och modern färg.","category":"major","mood":"Luftig, modern, svävande och fyllig (färg i pop & neosoul)","physics":"En oktav plus en stor sekund (eller två staplade kvinter: C → G → D). Ger add9- och maj9-ackord skimrande bredd.","songsAsc":"”Every Breath You Take” (The Police – det kända gitarrarpeggiot sträcker sig ända upp till nonan!)","songsDesc":"Moderna pianovoicings i pop och R&B"}];
const CADENCE_ENCYCLOPEDIA_SV = [{"id":"authentic","category":"classic","name":"Den klassiska helkadensen","formula":"I – IV – V – I","tag":"Bas & ankare","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Berättar en hel historia på fyra takter: **I (tonika)** visar var hemma är. **IV (subdominant)** öppnar dörren och går ut. **V (dominant)** bygger med sin ledton upp den största spänningen, och **I** låter allt landa tryggt igen.","songs":["”Twist and Shout” – The Beatles (I – IV – V)","”La Bamba” – Ritchie Valens","”Three Little Birds” – Bob Marley","Otaliga folkvisor och tidlösa klassiker"]},{"id":"plagal-amen","category":"classic","name":"Plagalkadensen (”Amen-slutet”)","formula":"I – IV – I","tag":"Varmt & högtidligt","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Till skillnad från den spända dominanten (**V**) saknar **IV**-ackordet en vass ledton som drar tillbaka mot grundtonen. Därför känns **IV → I** inte som en dramatisk smäll utan som en varm, mjuk landning, välkänd som ”Amen” i slutet av psalmer.","songs":["”Hey Jude” – The Beatles (det långa ”Na-na-na”-slutet med ♭VII–IV–I)","”Let It Be” – The Beatles (mellanspelet F–C)","Traditionell gospel och psalmslut (”Amen”)"]},{"id":"half-cadence","category":"classic","name":"Halvkadensen (öppen fråga)","formula":"I – IV – ii – V","tag":"Spänningsbåge","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Att stanna mitt i frasen på **dominanten (V)** fungerar som ett musikaliskt kolon: ”…⁠vänta, nu kommer det!” I en vers eller brygga gör halvkadensen att refrängen på **I** känns befriande.","songs":["Klassiska sonatteman (Mozart, Haydn)","Nästan varje brygga i pop precis innan refrängen släpps loss","”Ode till glädjen” – Ludwig van Beethoven (slutet av första raden)"]},{"id":"pachelbel","category":"classic","name":"Pachelbelföljden","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Barock till pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"En genial baslinje från tiden runt 1700: basen faller omväxlande en kvart och stiger en sekund (**C → G → A → E → F → C**), innan **F → G** leder tillbaka till tonikan. Varje steg hakar i nästa utan skarv, så att hela kedjan av åtta ackord låter både lugnande och oändligt framåtdrivande.","songs":["”Kanon i D” – Johann Pachelbel","”Basket Case” – Green Day","”Memories” – Maroon 5","”Go West” – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Pophymnen med fyra ackord","formula":"I – V – vi – IV","tag":"Popklassiker","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Kanske de senaste 50 årens mest framgångsrika ackordföljd! Hemligheten: mitt i den finns en **bedräglig kadens (V → vi)** som direkt ger en känslomässig stöt. Och eftersom **IV** på slutet lämnar allt öppet kan refrängen gå runt i all oändlighet.","songs":["”Let It Be” – The Beatles (vers)","”Someone Like You” – Adele (refräng)","”With or Without You” – U2","”No Woman, No Cry” – Bob Marley","”Don’t Stop Believin’” – Journey"]},{"id":"doowop","category":"pop","name":"50-tals-/doo-wop-följden","formula":"I – vi – IV – V","tag":"Soul & retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Från den ljusa tonikan (**I**) glider harmoniken ömt ner i sin **parallelltonart i moll (vi)** – de delar hela två toner! Därifrån bygger **IV** och **V** upp ett nostalgiskt drag tillbaka till början som är svårt att motstå.","songs":["”Stand By Me” – Ben E. King","”Every Breath You Take” – The Police","”Unchained Melody” – The Righteous Brothers","”Happiness Is a Warm Gun” – The Beatles (outro)"]},{"id":"sad-pop","category":"pop","name":"Den känslosamma mollstarten","formula":"vi – IV – I – V","tag":"Melankoli & kraft","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Det fina är att det är exakt samma fyra ackord som i ”I – V – vi – IV”, bara förskjutna så att de börjar i **parallelltonarten (vi)**! Mollstarten vänder hela stämningen från solig optimism till grubblande intensitet, medan **I** och **V** ändå driver på med full kraft.","songs":["”Zombie” – The Cranberries (Em – C – G – D)","”Save Tonight” – Eagle-Eye Cherry","”Numb” – Linkin Park","”Despacito” – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Den nostalgiska mollsubdominanten","formula":"I – IV – iv – I","tag":"Bitterljuvt & Hollywood","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Ett av harmonilärans mest rörande knep: först går det optimistiskt till **IV (F-dur)**, men sedan färgas just det ackordet om till **iv (f-moll)**. Det kallas *modal interchange*, ett lån från c-moll. Tonen **A** sjunker då en halvton till **Ass** och dras ömt vidare till tonikans **G**.","songs":["”In My Life” – The Beatles","”Don’t Look Back in Anger” – Oasis (bryggan F → Fm → C)","”Wake Me Up When September Ends” – Green Day","Klassiska Disneyballader & slut i gamla Hollywoodfilmer"]},{"id":"creep-chromatic","category":"pop","name":"Den kromatiska stegringen (”Creep”)","formula":"I – III7 – IV – iv","tag":"Hjärtesorgsklassiker","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Lyssna efter den dolda innerstämman: i C-dur (**I**) ligger **G**, det oväntade durackordet **E7 (III7)** lyfter det till **Giss**, **F-dur (IV)** stiger vidare till **A** och **f-moll (iv)** låter det vemodigt sjunka till **Ass**. En diskret melodilinje (**G → Giss → A → Ass**) håller ihop hela låten känslomässigt.","songs":["”Creep” – Radiohead","”The Air That I Breathe” – The Hollies","”Get Free” – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"”Royal Road” (Ōdō shinkō)","formula":"IV – V – iii – vi","tag":"J-pop- & animehymn","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"I japansk pop kallas den här ackordföljden för kungsvägen: den startar mitt i rörelsen på **IV**, rusar förbi **V**, väjer helt för **I** och glider i stället genom **iii** och **vi**. Just för att den aldrig löser upp helt får den sin andlösa, svävande soundtrackkänsla.","songs":["”Kimi wa Rock o Kikanai” – Aimyon (J-pop, refräng)","”Never Gonna Give You Up” – Rick Astley (refräng)","Otaliga animeintron & Nintendoteman (t.ex. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Förhållningen som löser upp sig (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegant spänning","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"I **Vsus4** hålls dominantackordets stora ters (**B** i G-dur) tillbaka en stund och ersätts av kvarten (**C**). Det ger en svävande, metallisk spänning som i nästa slag löses upp med det lilla steget **C → B** till den riktiga dominanten **V** och sedan till **I**.","songs":["”Crazy Little Thing Called Love” – Queen","”Pinball Wizard” – The Who"]},{"id":"deceptive","category":"epic","name":"Den bedrägliga kadensen","formula":"I – IV – V – vi","tag":"Känslosam vändning","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Efter **I – IV – V** är hjärnan 100 % inställd på att få höra det förlösande durackordet **I**. Ledtonen löses visserligen upp till grundtonen C, men under den lägger basen ett **A** i stället för ett **C** (a-moll i stället för C-dur). Resultatet blir ett oväntat, eftertänksamt gåshudsögonblick.","songs":["”Hallelujah” – Leonard Cohen (precis vid ”the minor fall, the major lift…”)","”Livin’ on a Prayer” – Bon Jovi","Filmmusikens stora höjdpunkter (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"”Mariokadensen” (segerfanfar)","formula":"I – ♭VI – ♭VII – I","tag":"Tv-spel & fanfar","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Här dyker två kraftiga durackord från mollvärlden plötsligt upp: **♭VI (Ass-dur)** och **♭VII (Bess-dur)**. När basen hjältemodigt marscherar uppåt i heltonssteg (**Ass → Bess → C**) kommer direkt den där triumferande känslan av seger, äventyr och avklarad bana!","songs":["”Super Mario Bros.” – fanfaren när banan är klar (Nintendo)","”With a Little Help from My Friends” – The Beatles / Joe Cocker (slutet)","”P.S. I Love You” – The Beatles & klassiska arenarockslut"]},{"id":"mixolydian-rock","category":"epic","name":"Arenarockskadensen (mixolydisk)","formula":"I – ♭VII – IV – I","tag":"Rock & groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Ingen vass ledton, inget stelt slut ur läroboken: med **♭VII (Bess-dur, med bess i stället för ledtonen b)** får C-dur en jordig, rebellisk rockkaraktär (mixolydisk skala). Från **I** faller du avslappnat en helton till **♭VII** och rullar sedan tungt hem via **IV**.","songs":["”Sweet Child o’ Mine” – Guns N’ Roses","”Sympathy for the Devil” – The Rolling Stones","”Hey Jude” – The Beatles (slutrefrängen)","”Royals” – Lorde"]},{"id":"andalusian","category":"epic","name":"Den andalusiska kadensen","formula":"vi – V – IV – III7","tag":"Flamenco & drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"I århundraden själva sinnebilden för passion och drama: basen glider obevekligt nedåt steg för steg (**A → G → F → E**), tills det eldiga durackordet **E7 (III7)** riktar blicken uppåt igen och tänder kretsloppet på nytt.","songs":["”Hit the Road Jack” – Ray Charles","”Smooth Criminal” – Michael Jackson","”Sultans of Swing” – Dire Straits (vers)"]},{"id":"jazz251","category":"jazz","name":"Jazzens ii–V–I","formula":"ii – V7 – I – I","tag":"Jazz & groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"I jazz och soul ersätter den mjuka subdominantparallellen (**ii**, i C-dur: Dm) ofta den vanliga IV. Från **ii** till **V7** till **I** faller basen en ren kvint i varje steg (D → G → C), den mest naturliga tyngdkraften i västerländsk musik.","songs":["”Sunday Morning” – Maroon 5 (nästan hela låten är ii – V7 – I!)","”Autumn Leaves” – jazzstandard","”Fly Me to the Moon” – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swingstandarden (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & standards","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"50-talsföljdens vuxna jazzsyster: den stora septiman i **Imaj7 (Cmaj7)** ger hemmet en skimrande glans, innan **vi → ii → V7** svänger silkeslent genom takten längs kvintcirkeln.","songs":["”I Got Rhythm” – George Gershwin (rhythm changes)","”Blue Moon” – Richard Rodgers","”Heart and Soul” – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Tritonussubstitutionen","formula":"ii – ♭II7 – I – I","tag":"Jazzens hemliga vapen","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Varför får du i C-dur byta **G7 (V7)** mot **D♭7 (♭II7)**? För att båda ackorden bär på exakt samma **tritonus (F och B / Cess)**! Samtidigt glider basen mjukt nedåt i halvtonssteg: **D → Dess → C**.","songs":["”The Girl from Ipanema” – Antônio Carlos Jobim","Typiska slutvändningar i lo-fi-hiphop, neosoul och gospel"]},{"id":"blues12","category":"jazz","name":"Blueskadensen (dominantblues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"I klassisk harmonilära hör dominantseptimackord bara hemma på V. Bluesen struntar i den regeln och kryddar alla tre huvudackorden (**I7, IV7, V7**) med den sträva friktionen mellan stor ters och liten septima. Ren bluesattityd.","songs":["”Johnny B. Goode” – Chuck Berry","”Hound Dog” – Elvis Presley","”Sweet Home Chicago” – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_SV = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_SV = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Treklang • nivå 1","formula":"1 – 3 – 5","name":"Durtreklang (C / Cmaj)","notesC":"C · E · G","structure":"stor ters (4 HT) + liten ters (3 HT)","character":"Ljus, stabil, öppen och jordad. Akustiskt den mest stabila treklangen, eftersom tonerna speglar grundtonens lägsta övertoner (4:5:6).","usage":"Hemackord och upplösning i nästan alla låtar i dur (tonika I), lyftande refränger, hymner och folkvisor.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Treklang • nivå 1","formula":"1 – ♭3 – 5","name":"Molltreklang (Cm / Cmin)","notesC":"C · Ess · G","structure":"liten ters (3 HT) + stor ters (4 HT)","character":"Varm, eftertänksam, lätt melankolisk eller allvarlig. Att bara mittentonen ligger en halvton lägre förändrar hela den känslomässiga färgen.","usage":"Hemackord i molltonarter (i) och känslosam parallelltonart (vi) i otaliga popballader.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Treklang • nivå 1","formula":"1 – ♭3 – ♭5","name":"Förminskad treklang (C° / Cdim)","notesC":"C · Ess · Gess","structure":"liten ters (3 HT) + liten ters (3 HT)","character":"Trång, spänd, orolig och gåtfull. Grundtonen och ♭5 bildar en spänd tritonus (6 HT) som trycker på för att lösas upp.","usage":"Ledtonsackord på steg 7 i dur (vii°) och steg 2 i moll (ii°), samt dramatiska genomgångsackord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Treklang • nivå 1","formula":"1 – 3 – ♯5","name":"Överstigande treklang (C+ / Caug)","notesC":"C · E · Giss","structure":"stor ters (4 HT) + stor ters (4 HT)","character":"Svävande, drömsk, surrealistisk och lite kuslig. Eftersom båda intervallen är lika stora (oktaven delas i tre lika delar) tappar örat fotfästet en stund.","usage":"Kromatiskt stigande linjer (t.ex. C → C+ → C6 → C7), Beatlesballader (”Oh! Darling”), filmmusik och drömscener.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Förhållning • nivå 2","formula":"1 – 4 – 5","name":"Kvartförhållning (Csus4 / Csus)","notesC":"C · F · G","structure":"ren kvart (5 HT) + stor sekund (2 HT)","character":"Öppen, förväntansfull och svävande, varken dur eller moll, eftersom tersen ersätts (hålls tillbaka) av kvarten.","usage":"Löses klassiskt nedåt till den stora tersen (Csus4 → C). Vanlig i rockriff (The Who ”Pinball Wizard”), lovsång, folk och storslagna slut.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Förhållning • nivå 3","formula":"1 – 2 – 5","name":"Sekundförhållning (Csus2)","notesC":"C · D · G","structure":"stor sekund (2 HT) + ren kvart (5 HT)","character":"Luftig, vid, klar och modern. Ännu öppnare och mindre pådrivande än sus4, med gott om plats för sång och melodier.","usage":"Akustisk pop, indie, ambient och skimrande gitarrarpeggion (The Police, Coldplay, Tom Petty ”Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Vardagsfärg • tvåklang","formula":"1 – 5 (– 8)","name":"Powerchord (C5)","notesC":"C · G (· C)","structure":"ren kvint (7 HT), medvetet utan ters","character":"Kraftig, rå, rak och neutral. Utan ters smälter övertonerna ihop även med kraftig gitarrdistorsion, utan att det blir grötigt.","usage":"Ryggraden i rock, punk och metal: ett enda grepp som går att skjuta fritt upp och ner längs greppbrädan.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Vardagsfärg • fyrklang","formula":"1 – 3 – 5 – 6","name":"Durackord med stor sext (C6)","notesC":"C · E · G · A","structure":"durtreklang + stor sext (9 HT)","character":"Solig, charmig, nostalgisk och hemtrevlig, som ett varmt retroleende utan septimans skärpa. (Har exakt samma toner som Am7!)","usage":"Swing, klassiska Beatlesslut (”She Loves You”), hawaiigitarr, chanson och som ett mjukt alternativ till maj7 på tonikan.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Vardagsfärg • fyrklang","formula":"1 – ♭3 – 5 – 6","name":"Mollackord med stor sext (Cm6)","notesC":"C · Ess · G · A","structure":"molltreklang + stor sext (9 HT)","character":"Bitterljuv, elegant och lite gåtfull: den stora sexten gör mollklangen ljusare, och mellan den lilla tersen och sexten ligger en tritonus. (Har exakt samma toner som Aø7!)","usage":"Som mollsubdominant med tillagd sext före dominanten, som mollfärgad tonika i jazz och bossa nova samt i film- och deckarmusik.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Vardagsfärg • fyrklang","formula":"1 – 3 – 5 – 9","name":"Add9-ackord (Cadd9)","notesC":"C · E · G · D","structure":"durtreklang + stor nona (14 HT), utan septima","character":"Gnistrande, fräsch, känslosam och modern. Till skillnad från sus2 behåller den den varma stora tersen, och till skillnad från maj9 hoppar den över den jazziga septiman.","usage":"En av de mest älskade ackordfärgerna någonsin hos pop- och singer-songwriter-artister (Oasis ”Wonderwall”, Green Day, akustiska ballader).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septimackord • nivå 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantseptimackord (C7)","notesC":"C · E · G · Bess","structure":"durtreklang + liten septima (10 HT)","character":"Kraftfull, bluesig och framåtdrivande. Mellan den stora tersen (E) och den lilla septiman (Bess) ligger en tritonus som dras som en magnet mot tonikan (F).","usage":"Motorn i västerländsk harmonik på steg V (V7 → I), och i bluesen den sträva grundfärgen på alla tre ackorden (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimackord • nivå 2","formula":"1 – 3 – 5 – 7","name":"Stort septimackord (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"durtreklang + stor septima (11 HT)","character":"Silkeslen, drömsk, fyllig, varm och svävande. Det mjuka skimret mellan stor septima och oktav ger genast durklangen djup och elegans.","usage":"Bossa nova, neosoul, lo-fi-beats, jazzballader och som förfinat tonika- eller subdominantackord (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septimackord • nivå 2","formula":"1 – ♭3 – 5 – ♭7","name":"Mollseptimackord (Cm7 / Cmin7)","notesC":"C · Ess · G · Bess","structure":"molltreklang + liten septima (10 HT)","character":"Sammetslen, avslappnad, cool och mjuk. Den lilla septiman tar udden av den rena molltreklangen och gör den rund och behaglig.","usage":"Överallt i funk, R&amp;B, soul och lo-fi, och som det typiska inledande ackordet i jazzkadensen ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septimackord • nivå 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Halvförminskat septimackord (Cm7♭5 / Cø7)","notesC":"C · Ess · Gess · Bess","structure":"förminskad treklang + liten septima (10 HT)","character":"Bitterljuv, längtansfull, eftertänksam och mörkt elegant. Mindre skarp än den helförminskade och full av varm, höstlig spänning.","usage":"Det typiska ii-ackordet i varje mollkadens (iiø7 – V7 – i), känt från ”Autumn Leaves”, chanson och filmiska ballader.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septimackord • nivå 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Helförminskat septimackord (C°7 / Cdim7)","notesC":"C · Ess · Gess · Bessess (A)","structure":"3 staplade små terser (3 + 3 + 3 HT)","character":"Högdramatisk, tillspetsad och teatralisk. Innehåller två tritonus som griper in i varandra. Helt symmetrisk: vilken som helst av de 4 tonerna kan vara grundton!","usage":"Spänningshöjare i klassisk musik och stumfilmsmusik, kromatiskt genomgångsackord (t.ex. C → C♯°7 → Dm7) och flexibel joker vid tonartsbyten.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimackord • nivå 3","formula":"1 – ♭3 – 5 – 7","name":"Moll med stor septima (Cm(maj7))","notesC":"C · Ess · G · B","structure":"molltreklang + stor septima (11 HT)","character":"Gåtfull, filmisk, spänd och noir-aktig. I de tre översta tonerna (Ess–G–B) gömmer sig en överstigande treklang!","usage":"Det berömda slutackordet i James Bond och film noir, och den typiska klangen i kromatiska mollinjer (”Stairway to Heaven”, ”My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz & färgtoner • nivå 4","formula":"1 – 3 – 5 – 7 – 9","name":"Major 9-ackord (Cmaj9)","notesC":"C · E · G · B · D","structure":"stort septimackord + stor nona (14 HT)","character":"Fyllig, skimrande, tyngdlös och lyxig. Ovanpå det varma C-fundamentet svävar en hel G-durtreklang (G–B–D).","usage":"Neosoul, fusion, smooth jazz, R&amp;B och strålande slutackord i moderna arrangemang.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz & färgtoner • nivå 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant 7♭9 (C7♭9)","notesC":"C · E · G · Bess · Dess","structure":"dominantseptimackord + liten nona (13 HT)","character":"Eldig, dramatisk, kryddig och extremt sugen på upplösning. Ovanför grundtonen C ligger ett helt helförminskat septimackord (E–G–Bess–Dess)!","usage":"Den klassiska dominanten i jazz och flamenco på väg till ett mollackord (V7♭9 → i). Drar oemotståndligt hemåt.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz & färgtoner • nivå 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant 7♯9 • ”Hendrixackordet” (C7♯9)","notesC":"C · E · G · Bess · Diss","structure":"dominantseptimackord + överstigande nona (15 HT)","character":"Rå, funkig, bitsk och elektrisk! Låter som dur och moll samtidigt, eftersom den stora tersen (E) nere krockar med ♯9 däruppe (som låter som den lilla tersen Ess).","usage":"Odödliggjort av Jimi Hendrix (”Purple Haze”), och vanligt i funk, bluesrock, soul och knastriga moderna jazzdominanter.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_SV = {"sec1Tag":"1. Grundprincip","sec1Chip":"Terser på varandra","sec1Title":"Vad är ett ackord – och hur byggs det?","sec1Lead":"Ett <strong>ackord</strong> består av minst <strong>tre olika toner</strong> som klingar tillsammans eller tätt efter varandra (<em>arpeggio</em>). Det klassiska receptet är att stapla <strong>terser</strong>: ta en ton ur skalan, hoppa över nästa och lägg till den därefter.","sec1Captions":{"maj":"<strong>Stor ters underst, liten ters överst.</strong> De yttersta tonerna bildar en ren kvint på 7 halvtoner (ht): ljust, klart och stabilt.","min":"<strong>Liten ters underst, stor ters överst.</strong> Bara mittentonen ligger en halvton lägre än i dur. Kvinten är fortfarande ren, men klangen blir varm och eftertänksam.","dim":"<strong>Två små terser.</strong> Mellan de yttersta tonerna är det bara 6 halvtoner, en tritonus: trångt, spänt och oroligt.","aug":"<strong>Två stora terser.</strong> Kvinten växer till 8 halvtoner. Båda avstånden är lika stora, så klangen svävar utan fast mark."},"sec1After":"En ters till ovanpå gör treklangen till ett <strong>septimackord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Ton för ton","sec1BtnCompare":"▶ Jämför direkt: dur ↔ moll","lexTag":"2. Ackordlexikon","lexChip":"19 typer att lyssna på","lexTitle":"Alla viktiga ackordtyper i en överblick","lexIntro":"Tryck på en symbol. Du hör ackordet och ser vilka toner det behöver över <code>C</code>.","filterTriad":"Treklanger","filterSus":"Sus & färg","filterSeventh":"Septimackord","filterExtended":"Jazz & färgtoner","lblStructure":"Uppbyggnad:","lblCharacter":"Klangkaraktär:","lblUsage":"Användning & hörankare:","btnBlock":"▶ Samklang","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Omvändningar & slashackord","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"Varför den lägsta tonen förändrar hur ackordet känns","sec3Lead":"Ett ackord behåller sitt namn även när tonerna byter plats. Hur stabilt det känns beror på den <strong>lägsta tonen</strong>.","sec3Captions":["<strong>Grundtonen i basen.</strong> Så stabilt det kan bli, perfekt för början och slut.","<strong>Tersen i basen</strong> (generalbas <code>6</code>). Grundtonen har flyttat upp. Lättare och mer flytande binder det samman grannackorden mjukt.","<strong>Kvinten i basen</strong> (generalbas <code>6/4</code>). Svävande och avvaktande. Före dominanten leder det ofta in i slutkadensen.","<strong>Septiman i basen</strong>, bara möjligt i septimackord (generalbas <code>2</code>). Den drar ett steg nedåt till målackordets ters: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Omvändningar gör basen till en linje","sec3Slash":"<strong>Så läser du slashackord:</strong> till vänster om snedstrecket står ackordet, till höger den lägsta tonen. <code>C/E</code> är en omvändning. I <code>F/G</code> hör bastonen inte till ackordet, och det ger den svävande popklangen <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Basgång nedåt (C – G/B – Am – C/G – F)","sec4Tag":"4. Diatoniska ackord på skalstegen","sec4Chip":"Skala → ackord","sec4Title":"Vilka ackord som naturligt hör hemma i en tonart","sec4Lead":"Stapla två terser på varje steg i en skala <em>med bara skalans egna toner</em>, så uppstår ett fast mönster. Det är <strong>likadant i alla durtonarter</strong>, och på samma sätt i alla naturliga molltonarter. Stora romerska siffror betyder dur, små betyder moll och ° betyder förminskat.","sec4KeyMajor":"C-dur","sec4KeyMinor":"a-moll (naturlig)","sec4Quality":{"major":"durtreklang,","minor":"molltreklang,","dim":"förminskad treklang,"},"sec4Seventh":"med septima","sec4MajorNote":"På två ställen är skalsteget bara en halvton: E–F och B–C. Därför är den undre tersen ibland stor och ibland liten.","sec4MinorNote":"Samma tangenter som i C-dur, men från steg vi. I moll används ofta E-dur eller E7 i stället för v: tonen Giss är ledton och leder tillbaka till grundtonen.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • moll","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • moll","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • förm.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • moll","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • förm.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (ofta E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Alla 7 stegen i C-dur (I → vii° → I)","sec4BtnMinScale":"▶ Alla 7 stegen i a-moll (i → VII → i)","sec5Tag":"5. Färgtoner, voicings & stämföring","sec5Chip":"9 • 11 • 13 & stämföring","sec5Title":"Från grundgrepp till elegant klang","sec5ExtTitle":"9, 11 och 13: räkna vidare förbi oktaven","sec5ExtText":"Räknar du vidare förbi oktaven (<code>8</code>) möter du 2, 4 och 6 igen som <strong>nona</strong>, <strong>undecima</strong> och <strong>tredecima</strong>. Där uppe skaver de knappt mot grundtonen utan färgar klangen.","sec5ExtLow":"underst","sec5ExtHigh":"ovanför","sec5MixTitle":"sus2, add9, 9 eller maj9?","sec5MixText":"<code>sus2</code> ersätter tersen, <code>add9</code> behåller den. Finns det en septima avgör dess storlek: <code>C9</code> har den lilla, <code>Cmaj9</code> den stora. Tryck på en symbol för att höra den.","sec5Guide":"<strong>Karaktärstoner:</strong> tersen och septiman avgör nästan hela karaktären hos ett septimackord. I fylliga voicings kan den rena kvinten utelämnas, för den klingar redan med i grundtonens övertoner.","sec5VoiceTitle":"Stämföring: korta steg i stället för hopp","sec5VoiceAria":"Stämföring","sec5VoiceJumpy":"Bara grundlägen","sec5VoiceSmooth":"Korta steg","sec5JumpyCaption":"Hela handen hoppar: tillsammans rör sig de tre stämmorna {n} halvtoner.","sec5SmoothCaption":"Samma ackord: <strong>gemensamma toner ligger kvar</strong> (breda linjer) och de andra går till närmaste ton. Tillsammans är det bara {n} halvtoner, och ackordföljden låter lugn och sångbar.","sec6Tag":"6. Lathund för ackordsymboler","sec6Chip":"Läsa symboler","sec6Title":"Så läser du ackordbeteckningar överallt","sec6Intro":"Samma ackord skrivs ofta på flera sätt. Här är de vanligaste:","sec6Rows":[{"code":"C","meaning":"Durtreklang (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Molltreklang (1–♭3–5)"},{"code":"C7","meaning":"Dominantseptimackord (dur + liten septima: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Major 7 (dur + stor septima: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Mollseptimackord (moll + liten septima: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Förminskad treklang / helförminskat septimackord"},{"code":"Cø7 · Cm7♭5","meaning":"Halvförminskat (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Överstigande treklang (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Förhållning: tersen ersatt av 4 eller 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Med nona (utan 7) · stor sext · slashbas E"}],"sec6Note":"<strong>Stort eller litet m?</strong> <code>CM7</code> betyder <em>major 7</em>, <code>Cm7</code> betyder <em>moll 7</em>. I tysk och äldre svensk notskrift skrivs <code>B</code> oftast <code>H</code>, och <code>B♭</code> skrivs <code>B</code>. Välj skrivsätt i inställningarna.","sec7Tag":"7. Kompass för gehörsträning","sec7Chip":"Metod i 4 steg","sec7Title":"Så känner du säkert igen ackord på gehör","sec7Steps":["<strong>1. Grundfärg:</strong> låter ackordet ljust (dur), varmt (moll), öppet (sus2/sus4) eller spänt (förminskat/överstigande)?","<strong>2. Kvint:</strong> är den stadig (ren), trång (♭5: förminskat, halvförminskat) eller uttänjd (♯5: överstigande)?","<strong>3. Septima:</strong> hör du ett fint skimmer (<code>maj7</code>), ett drag framåt (<code>7</code>) eller en mjuk, rund klang (<code>m7</code>)?","<strong>4. Omvändning:</strong> nynna den lägsta tonen. Känns den som fast mark (<code>1</code>), en lätt ters (<code>3</code>) eller en svävande kvint (<code>5</code>)?"],"sec7JumpIntervals":"Till intervallen →","sec7JumpCadences":"Till kadenser & harmonik →","sec7JumpCircle":"Till kvintcirkeln →","sec7JumpArranging":"Till arrangering →"};
const PRODUCTION_REFERENCE_COPY_SV = {"sec1Tag":"1. Frekvenskarta","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Frekvensspektrumet: här bor varje instrument","sec1Lead":"Människans hörsel sträcker sig från ungefär <strong>20 Hz till 20 kHz</strong>, och vi uppfattar tonhöjd och frekvenser <strong>logaritmiskt i oktaver</strong>: varje fördubbling (t.ex. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) låter som ett lika stort steg uppåt. Därför använder EQ-övningar <strong>rosa brus</strong>, som har lika mycket energi i varje oktav. Tryck på ett band för att höra höjningen i rosa brus eller den rena referenstonen:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Ton","bands":[{"hz":63,"title":"63 Hz • Subbas","range":"20 – 80 Hz","desc":"Känns mer än den hörs: djup tyngd i bastrumman, 808-sub och biomuller. För mycket äter snabbt upp headroom och dånar i små högtalare."},{"hz":125,"title":"125 Hz • Bas & tryck","range":"80 – 180 Hz","desc":"Värme och kroppslig tyngd i elbas, bastrumma och låga mansröster. Avgör om botten känns stram eller svullen."},{"hz":250,"title":"250 Hz • Fyllighet / grötighet","range":"180 – 350 Hz","desc":"Ger fyllighet åt gitarrer, piano och sång, men är också den klassiska <strong>grötzonen</strong> när för många spår ligger på varandra. Mjuka sänkningar gör mixen klarare direkt."},{"hz":500,"title":"500 Hz • Trä & kartong","range":"350 – 750 Hz","desc":"Träig värme i akustiska instrument. För mycket får mixen att snabbt låta ihålig, instängd eller som ur en kartong."},{"hz":1000,"title":"1 kHz • Kärna & näsa","range":"750 Hz – 1,5 kHz","desc":"Det centrala ankaret i nästan alla melodier, hörs även i små mobilhögtalare. För mycket låter nasalt eller tutigt."},{"hz":2000,"title":"2 kHz • Närvaro & attack","range":"1,5 – 3 kHz","desc":"Tydlig sång, plektrumanslag, smäll i virveln och fokus. Örat är extra känsligt i det här området."},{"hz":4000,"title":"4 kHz • Direkthet & bett","range":"3 – 5,5 kHz","desc":"Konsonanter, skärpa i gitarren och direkt närhet. Använd med måtta, för mycket tröttar snabbt ut örat."},{"hz":8000,"title":"8 kHz • Briljans & glans","range":"6 – 10 kHz","desc":"Tydliga s-ljud (sibilanter runt 6–7 kHz), skimmer i cymbalerna och fräsch studioglans på akustisk gitarr och sång."},{"hz":12000,"title":"12 kHz • Luft (air)","range":"10 – 16 kHz","desc":"Öppen, silkeslen ”luft” över hela mixen, som när du öppnar ett fönster, men utan skärpa."}],"sec2Tag":"2. Förstå equalizern (EQ)","sec2Chip":"Filter • Q-värde • sänka eller höja","sec2Title":"De 4 filtertyperna och principen ”städa innan du färgar”","sec2Lead":"En <strong>equalizer</strong> är egentligen en exakt volymkontroll för bestämda frekvensområden. Kan du de fyra grundformerna hör du varje ingrepp direkt:","sec2Items":["<strong>Low cut (högpassfilter):</strong> Tar bort allt under en gränsfrekvens. Mixens viktigaste städverktyg: rensar bort hanteringsljud och muller från sång, gitarrer, stråkar och cymbaler.","<strong>High cut (lågpassfilter):</strong> Dämpar allt över en gränsfrekvens. Tämjer vassa spår eller flyttar bakgrundsmattor mjukt längre bak.","<strong>Klockfilter (bell) &amp; Q-värde:</strong> Höjer eller sänker runt en vald frekvens. <strong>Q-värdet</strong> bestämmer bredden: ett <em>lågt Q</em> (t.ex. <code>0,7</code>) formar brett och musikaliskt, ett <em>högt Q</em> (t.ex. <code>4–6</code>) arbetar smalt och kirurgiskt på enskilda resonanser.","<strong>Low &amp; high shelf (hyllfilter):</strong> Höjer eller sänker hela bas- eller diskantområdet jämnt som en platå (t.ex. en ”luft”-höjning på +2 dB från 10 kHz).","<strong>Sänk innan du höjer &amp; maskering:</strong> När två instrument slåss om samma område (t.ex. bastrumma och bas runt 80–120 Hz) låter det nästan alltid renare att <em>sänka</em> biinstrumentet lite än att höja huvudinstrumentet hela tiden."],"sec2BtnLowcut":"▶ A/B: Low cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Brett Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Smalt Q (4,6)","sec2BtnCutMid":"▶ A/B: Sänkt mellanregister (−11 dB vid 500 Hz)","sec3Tag":"3. Stereobild & panorering","sec3Chip":"Vänster • mitten • höger","sec3Title":"Så blir mixen bred utan att tappa stabilitet","sec3Lead":"Med <strong>panorering</strong> placerar vi instrument steglöst från längst till vänster (<code>V 100%</code>) via mitten (<code>C 0%</code>) till längst till höger (<code>H 100%</code>). Lyssna i hörlurar eller stereohögtalare:","sec3LeftTitle":"Det som hör hemma i mitten","sec3LeftText":"<strong>Bastrumma, bas, virvel och huvudsång</strong> är den stabila ryggraden i mitten. Låga frekvenser bär mycket energi. Panorerade långt åt sidan känns de obalanserade och tappar kraft i monosystem.","sec3RightTitle":"Det som får gå åt vänster &amp; höger","sec3RightText":"<strong>Kompgitarrer, piano/klaviatur, körsång, slagverk och motmelodier</strong> öppnar rummet runt huvudstämman. Spegelvända par (t.ex. gitarr till vänster, piano till höger) håller stereobilden i balans.","sec3Note":"<strong>Kontrollera att det håller i mono:</strong> Klubbanläggningar, Bluetooth-högtalare och mobiler lägger ofta ihop vänster och höger till <em>mono</em>. Låter en jättebred effekt plötsligt ihålig eller tunn i mono släcker dess faslägen ut varandra.","sec3BtnMono":"▶ 1. Smal monomix (allt i mitten)","sec3BtnStereo":"▶ 2. Bred stereomix (gitarr V · piano H)","sec3BtnPanSweep":"▶ 3. Panorering (vänster → mitten → höger)","sec4Tag":"4. Djup i mixen (nära & långt bort)","sec4Chip":"Reverb • delay • direktljud","sec4Title":"Den tredje dimensionen: vad som står längst fram och vad som svävar i bakgrunden","sec4Lead":"En levande mix har tre axlar: <strong>höjd</strong> (frekvenser), <strong>bredd</strong> (panorering) och <strong>djup</strong> (framme ↔ bak). Hjärnan bedömer avstånd med hjälp av tre enkla ledtrådar:","sec4Steps":["<strong>1. Torrt eller vått (reverb):</strong> Ju mer direkt, torrt ljud, desto närmare känns musikern. Mycket <em>reverb</em> flyttar genast ljudet längre bak i rummet.","<strong>2. Ljushet (diskanten avtar):</strong> Luft slukar höga frekvenser på avstånd. Ett ljust ljud känns nära, ett försiktigt mörkare ljud (high cut) längre bort.","<strong>3. Pre-delay &amp; delay i stället för oändligt reverb:</strong> En kort <em>pre-delay</em> (20–50 ms före efterklangen) håller sången längst fram men ger ändå rymd. Rytmiska <em>delays</em> ger ofta renare djup än stora reverbmoln."],"sec4BtnDry":"▶ Nära & direkt (torrt, långt fram i mixen)","sec4BtnWet":"▶ Långt bort & mjukt (svagare, mycket efterklang)","sec5Tag":"5. Dynamik, kompressor & headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Ha koll på nivåerna utan att platta till musiken","sec5Lead":"<strong>Dynamik</strong> är avståndet mellan svaga och starka ställen. En <strong>kompressor</strong> fungerar som en blixtsnabb automatisk regel som mjukt fångar upp starka toppar, så att svaga detaljer förblir hörbara:","sec5Facts":[{"title":"Threshold (tröskel)","text":"Nivån (t.ex. −18 dBFS) där kompressorn börjar arbeta. Allt som är svagare lämnas orört."},{"title":"Ratio (förhållande)","text":"Hur mycket toppar över tröskeln dämpas: <code>2:1</code> är mjukt, <code>4:1</code> tydligt och <code>10:1+</code> fungerar som en limiter."},{"title":"Attack (ansatstid)","text":"Hur snabbt den griper in: <em>snabbt</em> (1–5 ms) jämnar ut vassa transienter, <em>långsamt</em> (20–40 ms) släpper igenom den första smällen."},{"title":"Release (återgångstid)","text":"Hur snabbt nivån återgår till det normala. Mest musikaliskt när den andas i takt med låtens groove."}],"sec5Headroom":"<strong>Headroom &amp; digital clipping (<code>0 dBFS</code>):</strong> I digitalt ljud är <code>0 dBFS</code> ett absolut tak. Allt däröver distorderar fult (clipping). Lämna runt <code>6 dB</code> marginal när du mixar. Först på slutet höjer en ren <strong>limiter</strong> slutvolymen på ett säkert sätt.","sec6Tag":"6. Lyssna rätt & skydda hörseln","sec6Chip":"Fletcher–Munson & pauser","sec6Title":"Därför skyddar svag lyssning både öronen och mixen","sec6Steps":["<strong>Volymfällan (Fletcher–Munson-kurvan):</strong> Vid högre volym uppfattar örat automatiskt mer bas och diskant. Därför lurar ”1 dB starkare” oss nästan alltid att tro att det låter bättre. Jämför alltid A/B med samma volym!","<strong>Kontrollera på låg volym:</strong> Sänk mixen till nivån för ett lugnt samtal. Hör du fortfarande sång, virvel och huvudmelodi tydligt stämmer balansen.","<strong>Hörselskydd &amp; fräscha öron:</strong> Efter 30–45 minuters koncentrerat lyssnande vänjer sig öronen vid vass diskant eller tung bas. Bara 5 minuters riktig tystnad nollställer hörseln, och skyddar den livet ut."],"sec6JumpArticle":"Artikel: Kropp, kant & luft →","sec6JumpPhysics":"Till fysik & klang →","sec6JumpArranging":"Till arrangering →"};
const MELODY_REFERENCE_COPY_SV = {"sec1Tag":"1. Steg, språng & kontur","sec1Chip":"Varför melodier fastnar i örat","sec1Title":"Vad som gör en melodi oförglömlig","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. Motiv, variation & sekvens","sec2Chip":"3 toner blir en låt","sec2Title":"Upprepning med en twist: hemligheten bakom öronmaskar","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. Frasering & fråga–svar","sec3Chip":"Försats • eftersats • andning","sec3Title":"Musikens skiljetecken: varför pauser är lika viktiga som toner","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. Ackordtoner & spänningstoner","sec4Chip":"Melodi möter harmonik","sec4Title":"Så skaver melodins toner mot ackorden och löses upp","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. Låtformer & spänningsbåge","sec5Chip":"Intro • vers • refräng • stick","sec5Title":"Hela låtars arkitektur","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"Intro","role":"Öppning & stämning","desc":"Anger tempo, tonart och ljudvärld. Presenterar ofta huvudriffet eller ackordslingan innan sången kommer in."},{"name":"Vers","role":"Berättelse & uppbyggnad","desc":"Berättar historien och ligger oftast lugnare och lägre i röstläget, så att det finns utrymme att stiga senare."},{"name":"Brygga (pre-chorus)","role":"Spänningsramp","desc":"Ett kort lyft på 2–4 takter som stramar åt harmonik och melodi för att bygga förväntan inför refrängen."},{"name":"Refräng (chorus)","role":"Höjdpunkt & hook","desc":"Låtens känslomässiga kärna: den mest slagkraftiga melodin, ofta högre läge, tydlig rytm och fylligare arrangemang."},{"name":"Stick (bridge)","role":"Kontrast & vändpunkt","desc":"Bryter medvetet av efter den andra refrängen (nya ackord, ny kontur), så att den sista refrängen träffar med full kraft igen."},{"name":"Outro","role":"Avrundning & slutbild","desc":"Låter energin mjukt ebba ut, upprepar hooken eller landar i ett minnesvärt slutackord."}],"sec5FormLink":"Formlära","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. Gehörskompass för melodier","sec6Chip":"Metod i 4 steg","sec6Title":"Så minns och skriver du säkert ner melodier","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"Till solfège & steg →","sec6JumpIntervals":"Till intervallen →","sec6JumpRhythm":"Till rytm & takt →","sec6JumpArranging":"Till arrangering →"};
const COUNTERPOINT_REFERENCE_COPY_SV = {"sec1Tag":"1. Vad är kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"När två melodier samtalar på lika villkor","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. De 4 stämrörelserna","sec2Chip":"Stämföringens ABC","sec2Title":"Så kan två stämmor röra sig i förhållande till varandra","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. Konsonans & parallellförbud","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"Varför parallella kvinter och oktaver undviks i kontrapunkt","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. De 5 arterna enligt Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Steg för steg mot fri kontrapunkt","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"1:a arten","role":"1 : 1 • not mot not","desc":"En konsonant ton mot varje ton i cantus firmus. Skärper känslan för motrörelse och rena intervall."},{"name":"2:a arten","role":"2 : 1 • två mot en","desc":"Två halvnoter per cantuston. Här kommer flytande rytm och mjuka genomgångsdissonanser på obetonade taktdelar."},{"name":"3:e arten","role":"4 : 1 • fyra mot en","desc":"Fyra fjärdedelar per cantuston. Bygger livliga melodibågar med genomgångs- och växeltoner."},{"name":"4:e arten","role":"Synkoper & förhållningar","desc":"En konsonant ton binds över taktstrecket, skaver kort som dissonans (t.ex. 7–6 eller 4–3) och löses mjukt ett steg nedåt."},{"name":"5:e arten","role":"Floridus • blommande","desc":"Blandar fritt alla fyra arterna till en uttrycksfull och smidig motstämma. Riktigt levande musik!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. Imitation, kanon & fuga","sec5Chip":"En idé, många stämmor","sec5Title":"När stämmor ekar och speglar varandra","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. Kontrapunkt i dag & lyssningskompass","sec6Chip":"Från Bach till pop & film","sec6Title":"Var du hör kontrapunkt varje dag, och hur du följer den","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"Till melodi & sångform →","sec6JumpIntervals":"Till intervallen →","sec6JumpChords":"Till ackorden →","sec6JumpArranging":"Till arrangering →"};
const INTONATION_REFERENCE_COPY_SV = {"sec1Tag":"1. Vad är intonation?","sec1Chip":"Cent & finstämning","sec1Title":"Mer än ”rätt eller fel” – konsten att träffa tonen rent","sec1Lead":"<strong>Intonation</strong> betyder att träffa en tonhöjd exakt i sitt musikaliska sammanhang: i förhållande till en grundton, ett ackord eller en ensemble och inte bara för sig. Musiker mäter små avvikelser i <strong>cent</strong>: 100 cent är en halvton och 1 200 cent är en oktav.","sec1LeftTitle":"För lågt (flat, − cent)","sec1LeftText":"Låter matt, tungt eller ”hängande”. I kör, stråk och blås händer det oftast när andningsstödet tappar kraft eller i fallande linjer.","sec1RightTitle":"För högt (sharp, + cent)","sec1RightText":"Låter pressat, ansträngt eller vasst. Beror ofta på för mycket spänning, lufttryck eller greppkraft, särskilt i högt läge och starka partier.","sec1BtnFlat":"▶ För lågt (−25 ct)","sec1BtnClean":"▶ Rent (0 ct)","sec1BtnSharp":"▶ För högt (+25 ct)","sec2Tag":"2. Hör svävningar","sec2Chip":"Akustisk kompass","sec2Title":"Varför örat upplever orena toner som ett ”vibrerande”","sec2Lead":"När två toner är lite ostämda mot varandra förstärker och släcker ljudvågorna varandra omväxlande. Då uppstår en rytmisk pulsering som kallas <strong>svävning</strong>. Ju längre ifrån varandra tonerna ligger, desto snabbare vibrerar det. Närmar sig tonen rätt läge blir vågorna långsammare och försvinner i en lugn klang. Hastigheten beror också på tonhöjden: vid a¹ (440 Hz) ger 30 cent ungefär 8 svävningar i sekunden och 10 cent ungefär 2,5. En oktav lägre är det bara hälften så många.","sec2Facts":[{"name":"±30–35 ct (tydligt)","desc":"Snabbt, oroligt vibrerande. Lätt att upptäcka och perfekt att börja med."},{"name":"±15–20 ct (medel)","desc":"Tydlig pulsering, som ett mjukt tremolo ovanpå klangen."},{"name":"±5–10 ct (fint)","desc":"Långsamt, trögt böljande. Precisionsområdet för kör, orkester och studio."},{"name":"0 ct (på plats)","desc":"Lugn strålglans och öppen resonans. Tonen ”klickar på plats”."}],"sec2BtnFast":"▶ Snabbt vibrerande (+30 ct)","sec2BtnSlow":"▶ Långsamt böljande (+10 ct)","sec2BtnLocked":"▶ På plats (0 ct)","sec3Tag":"3. Ren eller liksvävande stämning","sec3Chip":"Varför 5 : 4 klickar på plats","sec3Title":"I ett ackord låter ”rent” annorlunda än på pianot","sec3Lead":"Ett piano är <strong>liksvävande</strong> stämt (varje halvton är exakt 100 cent), så att alla 24 tonarter fungerar lika bra. Röster, stråkar och blåsare kan justera varje ton i stunden och stämma ackord i <strong>ren stämning</strong>, så att övertonerna möts utan svävningar:","sec3Ratios":[{"name":"Oktav (2 : 1)","offset":"0 ct","desc":"Likadan i båda systemen: helt stilla, öppen och utan friktion."},{"name":"Ren kvint (3 : 2)","offset":"+2 ct","desc":"Bara 2 cent vidare än på pianot. Den stabila ryggraden i alla ensembler."},{"name":"Stor ters (5 : 4)","offset":"−14 ct","desc":"Märkbart lägre än på pianot! I ett durackord ger just den avspänningen en varm och lysande klang."},{"name":"Liten ters (6 : 5)","offset":"+16 ct","desc":"Märkbart högre än på pianot. Ger mollackord klart lugn i stället för grumlig spänning."}],"sec3Note":"<strong>Bra att veta för träningen:</strong> I intonationsträningen räknas <em>ren stämning</em> mot bordunen eller ackordet som ”rent”, precis som körer, stråkkvartetter och blåsgrupper stämmer på riktigt.","sec3BtnThirdEt":"▶ Durters liksvävande (+14 ct)","sec3BtnThirdJust":"▶ Durters ren (5 : 4)","sec3BtnChordCompare":"▶ Durackord: liksvävande → rent","sec4Tag":"4. Intonation i samklang","sec4Chip":"Harmoni och melodi","sec4Title":"Samma ton behöver olika finstämning beroende på sin roll","sec4Lead":"Bra intonation är aldrig stel. Musiker växlar hela tiden mellan att lyssna <strong>vertikalt</strong> (i ackordet) och <strong>horisontellt</strong> (i melodin):","sec4Items":["<strong>Tersen i ackordet (vertikalt):</strong> Sänk stora terser lite (−14 ct) i liggande durackord och höj små terser försiktigt (+16 ct) i mollackord, tills vibrerandet försvinner.","<strong>Ledtoner (horisontellt):</strong> I melodilinjer får ledtonen (t.ex. B på väg till C) gärna luta sig lite uppåt mot sin målton för att öka draget.","<strong>Grundton &amp; kvint som ankare:</strong> Basen och kvinten är golvet i harmoniken. När de sitter stabilt faller terser och sexter nästan av sig själva på plats.","<strong>Styrka &amp; läge:</strong> Vid crescendon och höga toner glider röster och instrument lätt för högt. Håll kroppen avslappnad och lyssna nedåt mot basen."],"sec4BtnChordSharp":"▶ Durackord: tersen för hög (+18 ct över ren)","sec4BtnChordJust":"▶ Durackord: rent stämt","sec4BtnMinorJust":"▶ Mollackord: rent stämt","sec5Tag":"5. Vanliga fällor i praktiken","sec5Chip":"Röst, stråk, blås","sec5Title":"Vad olika instrument behöver se upp med","sec5Lead":"Varje instrument har sina egna fällor när det gäller intonation. Känner du till dem kan du justera på gehör på en bråkdel av en sekund:","sec5Tips":[{"name":"Sång &amp; kör","desc":"Fallande fraser och långa toner sjunker lätt för lågt. Håll omvänt durtersen avslappnad i slutackord i stället för att pressa upp den."},{"name":"Stråkar (violin, cello …)","desc":"Använd lösa strängar som rena kvintreferenser och hör måltonen inom dig före varje lägesbyte."},{"name":"Blåsare (trä &amp; bleck)","desc":"Embouchure, luftflöde och rumstemperatur förskjuter vissa toner. Skalor över en bordun bygger upp en automatisk korrigering."},{"name":"Gitarr &amp; band","desc":"Trycker du för hårt eller drar strängen åt sidan blir tonen för hög. Tryck lätt precis bakom bandet."}],"sec6Tag":"6. Övningskompass för fina öron","sec6Chip":"Övningsstrategi","sec6Title":"Säker intonation i 4 steg","sec6Lead":"Fin intonation är ingen medfödd gåva utan tränad vana. Några minuter om dagen mot en stabil referens skärper hörseln märkbart:","sec6Steps":["<strong>1. Låt grunden landa först:</strong> Lyssna in dig på bordunen eller ackordet en stund innan du bedömer. Leta efter lugnet när tonen är på plats, inte efter en enskild tonhöjd.","<strong>2. Nynna tyst med:</strong> När du är osäker, nynna referensen och sedan måltonen. Rösten känner ofta direkt om den vill uppåt eller nedåt.","<strong>3. Hörlurar på måttlig volym:</strong> Särskilt vid ±5–15 cent hörs fina svävningar mycket tydligare i hörlurar än i mobilens små högtalare.","<strong>4. Kombinera bordun och träning:</strong> Spela eller sjung långsamma skalor med verktyget <em>Bordun & referenston</em> och skärp sedan omdömet från nivå 1 till 5 i <em>Intonationsträning</em>."],"sec6JumpIntervals":"Till intervallen →","sec6JumpVocals":"Till sång &amp; röst →","sec6JumpPhysics":"Till fysik &amp; klang →","sec6JumpTemperament":"Artikel: Stämning &amp; komma →"};
const TABLATURE_REFERENCE_COPY_SV = {"sec1Tag":"1. Sex linjer, sex strängar","sec1Chip":"Ljusa strängen överst","sec1Title":"En bild av greppbrädan","sec1Lead":"<strong>Tabulatur</strong>, kort <strong>tabb</strong>, visar var du ska sätta fingrarna på gitarren. Varje linje står för en sträng: överst den tunna, ljusa <strong>e-strängen</strong>, underst den tjocka, mörka <strong>E-strängen</strong>.","sec1Memory":"<strong>Tänk dig det så här:</strong> Lägg gitarren platt i knät med strängarna mot taket. Från där du sitter ligger den ljusa e-strängen nu längst bort, alltså överst, precis som i tabben.","sec1FigTitle":"C-durackord: först ton för ton, sedan tillsammans","sec1FigText":"Från vänster: A-strängen på band 3, D-strängen på band 2, lös G-sträng, {h}-strängen på band 1, lös ljus e-sträng. Längst till höger klingar alla fem samtidigt.","sec1BtnSeq":"En i taget","sec1BtnAll":"Tillsammans","sec1Points":["Bokstäverna till vänster är strängarnas namn. Många tabbar hoppar över dem.","”TAB” i början säger bara att det här är tabulatur och inget notsystem med noter."],"sec2Tag":"2. Läsa siffror","sec2Chip":"Band, inte finger","sec2Title":"Varje siffra är ett band","sec2Lead":"Siffran talar om på vilket <strong>band</strong> du trycker ner strängen. Banden är fälten mellan metallstavarna på halsen. Du räknar dem från gitarrens huvud.","sec2Points":["<strong>3</strong> betyder: tryck på band 3. Vilket finger du tar står inte där.","<strong>0</strong> betyder lös sträng: knäpp utan att trycka.","<strong>x</strong> betyder dämpad: du rör bara vid strängen, och det klickar.","<strong>Bredvid varandra</strong> betyder efter varandra, från vänster till höger. <strong>Ovanför varandra</strong> betyder samtidigt.","Saknar en linje siffra spelar du inte den strängen."],"sec2FigTitle":"Ett kort riff att läsa med i","sec2FigText":"Det börjar så här: lös A-sträng två gånger, A-strängen på band 3, lös D-sträng. I slutet klingar två strängar samtidigt. Markören visar var du är.","sec2Btn":"Lyssna på riffet","sec3Tag":"3. Tabb, greppbild eller noter?","sec3Chip":"Tre skrivsätt","sec3Title":"Samma a-mollackord tre gånger","sec3Lead":"Här visar tabben och noterna ackordet ton för ton. Greppbilden visar allt på en gång.","sec3Btn":"Lyssna","sec3TabTitle":"Tabb","sec3TabText":"<strong>Visar</strong> sträng, band och ordning. <strong>Saknas:</strong> tonernas namn och ofta rytmen.","sec3GripTitle":"Greppbild","sec3GripLabel":"Greppbild för a-moll, från den mörka E-strängen: spela inte, lös, band 2, band 2, band 1, lös","sec3GripText":"<strong>Visar</strong> hela greppet. Strängarna går lodrätt med den mörka E-strängen till vänster, och x betyder spela inte. <strong>Saknas:</strong> ordning och rytm.","sec3NotesTitle":"Noter","sec3NotesText":"<strong>Visar</strong> tonhöjd och längd, för alla instrument. <strong>Saknas:</strong> vilken sträng du spelar tonen på.","sec3Tool":"Greppbrädan visar också varje ackord som tabb. Tryck bara på ”Som tabb” där.","sec4Tag":"4. Rytm i tabben","sec4Chip":"Ibland finns den, ibland inte","sec4Title":"Samma siffror, annan rytm","sec4Lead":"Siffrorna talar om vad du ska spela, men inte hur länge det ska klinga. Du möter tre lösningar:","sec4Points":["<strong>Ingen rytm:</strong> Så ser många tabbar på nätet ut. Avståndet mellan siffrorna är på sin höjd en ledtråd.","<strong>Skaft på tabben:</strong> Streck och balkar sitter direkt vid siffrorna eller under linjerna.","<strong>Noter ovanför:</strong> Notsystemet visar rytmen, tabben visar var du spelar."],"sec4LegendTitle":"Så skriver Lauscher","sec4LegendText":"Från vänster: <strong>fjärdedel</strong> med skaft, två <strong>åttondelar</strong> med balk, <strong>halvnot</strong> med ring och skaft, <strong>helnot</strong> med ring utan skaft. Det finns ingen fast regel, andra böcker skriver det annorlunda.","sec4ATitle":"Rytm A","sec4AText":"Två fjärdedelar, två åttondelar, en fjärdedel.","sec4ABtn":"Lyssna på rytm A","sec4BTitle":"Rytm B","sec4BText":"Fyra åttondelar, sedan en halvnot.","sec4BBtn":"Lyssna på rytm B","sec4Tip":"<strong>Tips:</strong> Lyssna först, spela sedan. När du har klangen i örat behöver tabben bara visa var du hittar den.","sec4Article":"Artikel: Stämmer den här tabben? →","sec5Tag":"5. Speltecken","sec5Chip":"I tryck och på nätet","sec5Title":"Hur en ton spelas","sec5Lead":"Tecken vid siffrorna visar speltekniken. Bilden visar det tryckta tecknet, och bredvid namnet ser du hur tabbar på nätet skriver det.","sec5Hammer":"Knäpp bara den första tonen. Till den andra slår du ner ett finger på strängen.","sec5Pull":"Knäpp bara den första tonen. Dra sedan bort fingret, så klingar den lägre tonen.","sec5Slide":"Fingret glider längs strängen till nästa siffra, uppåt eller nedåt.","sec5Bend":"Tryck strängen åt sidan tills tonen stiger. ½ betyder en halvton högre.","sec5Vibrato":"Greppfingret rör strängen lite, och tonen svajar.","sec5Palm":"Anslagshandens kant vilar lätt på strängarna vid stallet. Det låter kort och dovt.","sec5MuteName":"Dämpad ton","sec5Mute":"Grepphanden rör bara vid strängen. Du hör ett klick, ingen klar ton.","sec5Note":"Tabbar på nätet är inte enhetliga. I början eller slutet finns ofta en teckenförklaring.","sec6Tag":"6. Stämning och capo","sec6Chip":"Står oftast i början","sec6Title":"Stäm först, greppa sedan","sec6Lead":"Står inget angivet gäller <strong>standardstämning</strong>, från mörk till ljus: E A D G {h} e. En annan stämning eller ett capo står oftast i början av tabben.","sec6FigTitle":"Drop D","sec6FigText":"Den mörka E-strängen är stämd en helton lägre, till D. Då kan du spela tunga ackord på de tre mörkaste strängarna med bara ett finger.","sec6Points":["<strong>Med capo</strong> räknas siffrorna från capot: 0 är strängen från capot, 2 är det andra bandet efter det.","Med capo på band 2 klingar allt två halvtoner högre. Siffrorna förblir desamma."],"sec7Tag":"7. Bas och andra instrument","sec7Chip":"Linjer = strängar","sec7Title":"Fyra strängar, fyra linjer","sec7Lead":"Många knäppinstrument använder tabbar, oftast med en linje per sträng. En <strong>bastabb</strong> har fyra: överst den ljusa G-strängen, underst den mörka E-strängen.","sec7FigTitle":"Basgång i C-dur","sec7FigText":"I mobilen hör du de låga tonerna bättre med hörlurar.","sec7Btn":"Lyssna på basgången","sec7Points":["<strong>Ukulele:</strong> också fyra linjer, nerifrån G C E A. G är oftast högt stämt, så den understa linjen är inte den mörkaste strängen.","<strong>En oktav lägre:</strong> Gitarr och bas klingar en oktav lägre än noterna är skrivna. För tabbar spelar det ingen roll, eftersom de visar var du spelar."],"linkTitle":"Tabbar för gitarr och bas","linkText":"Förutom noter finns tabulatur: linjer står för strängar, siffror för band.","linkBtn":"Kunskap: Tabulatur →"};
const SOLFEGE_STEPS_SV = [{"syllable":"Do","degree":"1:a steget (grundton)","semitones":0,"resolvePath":[0],"resolveDesc":"Är redan hemma på tonikan (Do upprepas för att bekräfta lugnet)","color":"sage","character":"Klippfast, fridfull, hemma","desc":"Alla andra skalsteg får sin spänning enbart genom sin relation till Do. När en melodi landar på Do andas örat ut."},{"syllable":"Re","degree":"2:a steget","semitones":2,"resolvePath":[2,0],"resolveDesc":"Löses nedåt till tonikan: Re → Do","color":"peach","character":"Svävande, frågande, på väg","desc":"Re ligger bekvämt mellan Do och Mi. Stannar en fras på Re låter det öppet och frågande, och tonen lutar sig naturligt ett steg ner mot Do."},{"syllable":"Mi","degree":"3:e steget (durters)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Går mjukt nedåt i skalan: Mi → Re → Do","color":"sage","character":"Varm, lysande, tröstande, stabil","desc":"Mi avgör att tonarten är dur. På väg hem glider den lugnt via Re ner till tonikan Do."},{"syllable":"Fa","degree":"4:e steget (kvart)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Löses nedåt till tonikan: Fa → Mi → Re → Do","color":"peach","character":"Tung, allvarlig, med drag nedåt","desc":"Fa ligger bara en halvton över Mi! Det lilla steget ger ett starkt drag nedåt: Fa faller först till Mi och går sedan hem via Re till Do."},{"syllable":"Sol","degree":"5:e steget (kvint)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Klättrar uppåt till den höga tonikan: Sol → La → Ti → Do","color":"sage","character":"Strålande, öppen, stark, ett andra ankare","desc":"Från Sol klättrar oktavens övre halva mot höga Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6:e steget (sext / parallelltonart i moll)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Klättrar uppåt till den höga tonikan: La → Ti → Do","color":"lilac","character":"Lyrisk, mjuk, en aning melankolisk","desc":"La är också grundton i den parallella molltonarten. När du hör i dur stiger La genom ledtonen Ti till det ljusa höga Do."},{"syllable":"Ti","degree":"7:e steget (ledton)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Direkt ledtonsupplösning uppåt: Ti → Do","color":"peach","character":"Magnetisk, spetsig, trycker uppåt","desc":"Ti ligger bara en halvton under höga Do. Ingen annan ton i skalan längtar så starkt efter upplösning som Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_SV = [{"syllable":"Do","degree":"1:a steget (grundton)","semitones":0,"resolvePath":[0],"resolveDesc":"Vilar redan på molltonikan (Do upprepas för att bekräfta lugnet)","color":"sage","character":"Allvarligt hem, mörk vilopunkt","desc":"Även i moll är Do grundtonen som allt faller tillbaka till. Molltreklangen Do – Me – Sol färgar hemmet mörkare och allvarligare än i dur."},{"syllable":"Re","degree":"2:a steget","semitones":2,"resolvePath":[2,0],"resolveDesc":"Löses nedåt till tonikan: Re → Do","color":"peach","character":"Orolig, sökande, som en suck","desc":"Re ligger en helton över Do. Med det låga Me strax ovanför känns Re trängre och oroligare i moll, och det sjunker tillbaka till Do."},{"syllable":"Me","degree":"♭3:e steget (mollters)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Går stegvis nedåt i skalan: Me → Re → Do","color":"lilac","character":"Melankolisk, mörk och varm, eftertänksam","desc":"Me är den lilla tersen som gör tonarten till moll, exakt en halvton under Mi i dur. Den enda tonen färgar hela klangen sorgsen eller eftertänksam."},{"syllable":"Fa","degree":"4:e steget (kvart)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Löses nedåt till tonikan: Fa → Me → Re → Do","color":"peach","character":"Tung, klagande, med drag nedåt","desc":"I moll ligger Fa en helton över Me. Det bär mollsubdominanten (iv) och sjunker via Me och Re tillbaka till Do."},{"syllable":"Sol","degree":"5:e steget (kvint)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Klättrar uppåt till den höga tonikan: Sol → Le → Te → Do","color":"sage","character":"Stabil, öppen, ett andra ankare","desc":"Kvinten är densamma i dur och moll. Från Sol klättrar linjen genom mollskalans övre halva till höga Do."},{"syllable":"Le","degree":"♭6:e steget (liten sext)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Klättrar uppåt till den höga tonikan: Le → Te → Do","color":"lilac","character":"Längtansfull, smärtsam, dramatisk","desc":"Le ligger bara en halvton över Sol och dras därför starkt nedåt (Le → Sol), typiskt för klagande mollmelodier. Här hör du vägen uppåt via Te till höga Do."},{"syllable":"Te","degree":"♭7:e steget (liten septima)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Löses uppåt till den höga tonikan: Te → Do","color":"peach","character":"Mjuk, modal, utan ledtonens tryck","desc":"Te ligger en helton under höga Do och trycker därför på mycket mindre än Ti i dur. För ett starkt slut höjer harmonisk moll steget till Ti. Det hör du i kadensens V-ackord i dur."}];
const KNOWLEDGE_ARTICLES_SV = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Varför träna gehöret?","subtitle":"Vad ett tränat gehör öppnar för dig, vem som har mest nytta av det och hur du kommer igång","tag":"Grunder & motivation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Varför träna gehöret?</span>
        <h2>Bron mellan ditt huvud och musiken</h2>
        <p class="article-lead">
          Du kanske känner igen det: du har en melodi i huvudet eller hör en favoritlåt, men på instrumentet måste du leta länge innan du hittar rätt toner. <strong>Gehörsträning</strong> tränar just den kopplingen: det örat uppfattar förstår du direkt som mönster, spänning och rytm.
        </p>

        <h3>Vad får du konkret ut av gehörsträning?</h3>
        <ul class="article-steps-list">
          <li><strong>Plocka ut melodier &amp; låtar snabbare:</strong> I stället för att gissa varje ton känner du direkt igen språng (<em>”Det där är en kvint uppåt!”</em>) och typiska ackordföljder (<em>”Det där är I–V–vi–IV!”</em>).</li>
          <li><strong>Spela, improvisera &amp; komponera friare:</strong> När du vet hur en subdominant, en ledton eller en synkop känns hittar du säkert nästa klang som passar, när du jammar, skriver låtar eller sitter i din DAW.</li>
          <li><strong>Sjung renare &amp; spela säkrare ihop:</strong> Örat märker tidigare om en ton verkligen stämmer, hur två stämmor smälter ihop och var bandets gemensamma puls ligger.</li>
          <li><strong>Hör noter och ackordsymboler inom dig:</strong> Ett ackordblad eller en melodi är inte längre stum text. När du läser hör du inom dig vad som kommer.</li>
        </ul>

        <h3>Vem passar träningen för?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Nybörjare &amp; nyfikna (från ungefär 8 år)</h5>
            <p>Du behöver varken många års lektioner eller perfekta notkunskaper. Du lär dig lekfullt genom att lyssna, jämföra och förundras, och bygger upp en riktig förståelse för klang från början.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentalister &amp; sångare</h5>
            <p>Perfekt om du spelar gitarr, piano eller blåsinstrument eller sjunger, vill bli mindre beroende av noter och vill känna harmoniska samband direkt i bandet eller kören.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Låtskrivare, beatmakare &amp; producenter</h5>
            <p>I din DAW hjälper ett tränat gehör dig att känna igen kadenser, basgångar, grooves och vilka frekvenser som bastrumma, virvel och slagverk tar.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Avancerade &amp; provförberedelse</h5>
            <p>Med nivåer ända till tritonussubstitution, alla kromatiska intervall och fria tonartsbyten i solfègemodulen tränar du även krävande material målmedvetet.</p>
          </div>
        </div>

        <h3>Den största myten: måste man ha ”absolut gehör”?</h3>
        <p>
          <strong>Nej!</strong> Absolut gehör (att namnge en enskild ton helt utan jämförelse) har bara väldigt få människor, och i musikens vardag behövs det knappt. Nästan all musik lever av <strong>relativt (funktionellt) hörande</strong>: hur förhåller sig toner och ackord <em>till varandra</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Direkt bevis: örat hör samband automatiskt</h4>
          <p>Oavsett om det är C-dur eller F-dur: så fort du hör ett sammanhang känner örat spänningen i dominanten (<strong>V</strong>) och hemkomsten på tonikan (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Lyssna på helkadensen (I – IV – V7 – I)</button>
        </div>

        <h3>Så blir du märkbart bättre (tiominutersregeln)</h3>
        <ul class="article-steps-list">
          <li><strong>Hellre kort och ofta än länge och sällan:</strong> 5 till 10 minuter fyra dagar i veckan slår ett två timmar långt maratonpass på söndagen med råge.</li>
          <li><strong>Var aktiv:</strong> Nynna tyst den ton du söker, stampa pulsen med foten eller jämför <strong>Ditt val</strong> med <strong>Rätt svar</strong> när det blev fel.</li>
          <li><strong>Nyfikenhet i stället för press:</strong> Varje fel tränar hjärnan lika mycket som en träff. Det är först genom direkt jämförelse som örat lär sig fina skillnader.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Hur pratar man om musik?","subtitle":"Beskriv känslor, bilder och intryck med enkla ord, helt utan musikteori","tag":"Prata & lyssna","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Upplevelse &amp; språk</span>
        <h2>Prata om musik utan noter eller facktermer</h2>
        <p class="article-lead">
          En låt berör dig djupt, gör dig orolig eller målar upp en viss bild för ditt inre öga. Men så fort någon frågar <em>”Nå, vad tyckte du?”</em> blir det ofta bara ett hjälplöst <em>”Fint på nåt sätt”</em> eller <em>”Det var inget för mig”</em>. Varför är det så svårt att prata om det man hör, och hur blir det riktigt lätt?
        </p>

        <p>
          Många är tysta om musik, eftersom de tror att man först måste kunna noter, facktermer eller instrumentnamn för att få vara med och prata. Just det stämmer inte. I vardagen, när ni lyssnar på musik tillsammans, efter en konsert, på lektionen eller på repet, handlar det sällan om det tekniska <strong>varför</strong>. Det avgörande är <strong>vad</strong>: Vad känner du? Vad lägger du märke till? Hur förändras klangen för dig under styckets gång?
        </p>

        <div class="k-song-ref">
          <strong>Viktig skillnad:</strong> Även proffs, filmkompositörer, orkestrar och körledare talar i jobbet mest om <em>känslor, bilder och hur det känns i kroppen</em>. En mening som <em>”I början känns det som tät dimma, och från mitten spricker himlen plötsligt upp”</em> säger ofta mycket mer musikaliskt än en torr etikett.
        </div>

        <h3>1. Den viktigaste grundregeln: från omdöme till upplevelse</h3>
        <p>
          Ett omdöme som <em>”Det är tråkigt”</em>, <em>”Det låter falskt”</em> eller <em>”Det är jättebra”</em> avslutar samtalet, eftersom ingen vet vad som egentligen hände i dina öron. En <strong>upplevelse</strong> bjuder däremot in andra att lyssna med. En enkel bro i tre steg hjälper dig:
        </p>
        <ul class="article-steps-list">
          <li><strong>Var i stycket?</strong> Förankra kort intrycket i tiden: <em>”Alldeles i början”</em>, <em>”När det blir starkare”</em>, <em>”Strax före slutet”</em> eller <em>”Vid det plötsliga avbrottet”</em>.</li>
          <li><strong>Vad händer där för mig?</strong> Håll dig medvetet till jag-perspektivet: <em>”För mig känns det…”</em>, <em>”Där känner jag…”</em>, <em>”I mina öron blir det…”</em>.</li>
          <li><strong>Vad påminner känslan om?</strong> Använd helt vanliga ord för rum, temperatur, rörelse eller stämning: <em>”trångt”</em>, <em>”varmt”</em>, <em>”jagat”</em>, <em>”som att andas ut”</em>.</li>
        </ul>

        <h3>2. Sex enkla områden att lyssna efter i vardagen</h3>
        <p>
          Du behöver inget stort specialordförråd. Nästan allt som musik väcker i oss går att beskriva på sex helt vardagliga sinnesnivåer som alla förstår direkt:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Stämning &amp; känsloton</h5>
            <p>Gå ett steg längre än ”sorgligt” och ”glatt”: låter det snarare <em>tröstande, vemodigt, längtansfullt, tryggt, försonande, stolt, lekfullt, spydigt, rastlöst, hemlighetsfullt, sårbart</em> eller <em>bitterljuvt</em>? Extra träffsäkert blir det när du beskriver blandningar: <em>”Lätt vid första anblicken, men med en allvarlig underton.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Rum, närhet &amp; täthet</h5>
            <p>Hur fullt och hur nära känns ögonblicket? Användbara ord är <em>trångt, tätt, kompakt, överlastat, mäktigt</em> eller <em>vidsträckt, luftigt, genomskinligt, välordnat, skört</em>, och <em>alldeles nära (som om någon viskade i örat)</em> eller <em>långt borta / som i en stor hall</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Färg, värme &amp; yta</h5>
            <p>Tänk dig att du kunde ta på klangen eller se den: är den <em>varm, gyllene, sammetslen, matt, rökig, jordig, mjuk</em> eller snarare <em>sval, silvrig, glasartad, ljus, gäll, spetsig, kantig, kornig, sträv, plåtig</em>? Också tyngd hjälper: <em>tung som bly</em> eller <em>fjäderlätt</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Rörelse &amp; drag i kroppen</h5>
            <p>Vad gör kroppen (eller vad skulle den vilja göra)? Ord fulla av liv: <em>framåtdrivande, fjädrande, släpande, marscherande, snubblande, raglande, kretsande, andlös, tillbakalutad, tvekande</em>. Och: <em>Drar det med dig, eller bromsar det dig?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Spänning, andning &amp; förlopp</h5>
            <p>Varje stycke berättar en liten resa: <em>ta sats, vänta, vändpunkt, befrielse, plötsligt stanna upp, reträtt, öppen fråga, komma fram, efterklang</em>. Meningar som <em>”Där håller jag andan inombords”</em> eller <em>”Där släpper äntligen trycket”</em> träffar mitt i prick.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Stämmornas samspel</h5>
            <p>Även utan instrumentnamn kan du beskriva samspelet: <em>”En stämma kliver fram och berättar, resten bär som en matta”</em>, <em>”som en lek med frågor och svar”</em>, <em>”alla drar åt samma håll”</em> eller <em>”plötsligt pratar alla i munnen på varandra”</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Lyssningstest: känn samma klangskillnad helt utan facktermer</h4>
          <p>Lyssna inte efter ”rätt toner” i de här tre korta paren, utan bara efter vilket <strong>vardagsord</strong> som spontant dyker upp i kroppen:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Trångt &amp; tätt</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Vitt &amp; luftigt</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Varmt &amp; mjukt</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Ljust &amp; spetsigt</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Drivande framåt</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Svävande &amp; lugnt</button>
          </div>
        </div>

        <h3>3. Vad som hjälper i samtalet, och vad som snarare blockerar</h3>
        <p>
          En del välmenande uttryck gör tyvärr samtalet trångt direkt eller leder till missförstånd, särskilt när människor med olika förkunskaper pratar med varandra.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Hindrar snarare &amp; är oklart</h5>
            <p><strong>Tomma betyg:</strong> ”Bra / dåligt / billigt / proffsigt / omusikaliskt.” De förmedlar bara ett omdöme men säger ingenting om vad som berörde eller störde dig.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Hjälper &amp; förenar</h5>
            <p><strong>Beskriv konkret hur det verkar:</strong> ”I början drar den lugna stilen med mig direkt, men i mitten blir stämningen för jagad och gäll för mig.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Facktermer på chans</h5>
            <p>Ord som ”fel”, ”atonalt”, ”överstyrt”, ”för mycket dynamik” eller ”snett” när du egentligen menar ”det skaver”, ”det blir för vasst” eller ”jag saknar värme”. Proffs menar ofta något helt annat, tekniskt sett.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ärligt bildspråk</h5>
            <p>Var hellre uppriktig: ”Jag kan inte facktermen, men just där känns det som om två saker skaver mot varandra en stund, innan det blir mjukt igen.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Omdömen om personer &amp; fack</h5>
            <p>”Han har ingen känsla” eller ”Typisk hissmusik / ren kommers.” Det nedvärderar och får direkt en grupp eller ett samtal att gå i försvar.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Beskriv ögonblick &amp; kontrast</h5>
            <p>”För mig flyter hela stället på så jämnt att jag saknar en liten hake eller kant att hålla fast vid.”</p>
          </div>
        </div>

        <h3>4. Översättaren: från ”på nåt sätt…” till tydliga meningar</h3>
        <p>
          Ofta behövs bara en liten knuff för att göra en vag magkänsla till en träffande mening. De här sex vardagsexemplen visar hur enkelt det är:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>I stället för: ”Det låter konstigt / snett på nåt sätt.”</strong>
              <span>Bättre: ”Just där skaver något kort för mig, oroligt, nästan som när man tappar balansen en sekund.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stället för: ”Så tråkigt.”</strong>
              <span>Bättre: ”För mig är stämningen densamma länge. Till slut väntar jag på ett litet avbrott eller en ny början.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stället för: ”Bara jättefint.”</strong>
              <span>Bättre: ”Vid övergången öppnar sig verkligen allt för mig, och plötsligt kan jag andas djupt.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stället för: ”Det är för snabbt på nåt sätt.”</strong>
              <span>Bättre: ”För min känsla snubblar händelserna över varandra där. Det känns jagat, även om tempot är detsamma.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stället för: ”För högt / irriterande!”</strong>
              <span>Bättre: ”I det starka partiet kommer allt väldigt tätt inpå och blir hårt och skärande i mina öron.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>I stället för: ”Det låter ju sorgligt.”</strong>
              <span>Bättre: ”Det känns inte förtvivlat utan snarare stilla, tillbakablickande och lite tröstande, som en sen kväll.”</span>
            </div>
          </div>
        </div>

        <h3>5. Tips för olika situationer</h3>
        <ul class="article-steps-list">
          <li><strong>Efter en konsert eller när du lyssnar med vänner:</strong> Fråga inte bara <em>”Vad tyckte du?”</em> utan <em>”Vilket ögonblick har stannat kvar?”</em>, <em>”Vilken tid på dygnet eller vilken filmscen passar det till, tycker du?”</em> eller <em>”Var tappade musiken dig, och var fångade den dig?”</em></li>
          <li><strong>I kören, bandet eller på lektionen:</strong> När du själv ger feedback, beskriv först den verkan som redan finns innan du önskar dig något annat (<em>”Versen låter redan underbart skör och återhållen. I sista delen önskar jag mig ännu mer ljus och mod”</em>). Och när du själv lär dig eller sjunger: våga säga <em>”Där känns det trångt/tungt/jagat för mig”</em>. Just sådana ärliga intryck kan lärare jobba vidare med direkt!</li>
          <li><strong>När två människor hör helt olika saker:</strong> Det som låter <em>tröstande</em> för dig upplever någon annan kanske som <em>melankoliskt</em> eller <em>kyligt</em>. När det gäller känslor i musik finns inget rätt eller fel. Egna minnen, kultur och dagsform lyssnar alltid med. Det är skillnaderna som gör samtalet spännande.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Fusklapp för nästa samtal om musik (4 enkla frågor)</h4>
          <p>Om du saknar ord, välj bara <strong>en</strong> av de här fyra frågorna:</p>
          <ul class="article-steps-list">
            <li><strong>Färg &amp; känsla:</strong> Är det snarare varmt, mjukt, mörkt, eller ljust, svalt, spetsigt?</li>
            <li><strong>Rum:</strong> Känns det trångt och nära, eller vidsträckt, öppet och luftigt?</li>
            <li><strong>Rörelse:</strong> Driver det framåt, vaggar det, hakar det upp sig, eller står det lugnt?</li>
            <li><strong>Förlopp:</strong> Vilket ögonblick förändrar plötsligt känslan i stycket?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Formlära","subtitle":"Hör hur delarna hänger ihop i två- och tredelad form, rondo och variationer","tag":"Musikalisk form","extraCopy":{"sentence":["Satsen tar sats","En sats kan börja med samma tre toner. I musiken är det här ett sätt att bygga en melodi. Idén upprepas direkt, ofta på en annan tonhöjd. Sedan blir byggstenarna kortare och driver mot kadensen. En period frågar och svarar, en sats siktar mot ett mål.","▶ Lyssna på satsen"],"strophic":["Strofisk visa","Varje vers får ny text, men musiken är densamma. Efter en vers kan du redan sjunga med. Många folkvisor fungerar så, och även Schuberts ”Heidenröslein”."],"through":["Genomkomponerad","Här får varje avsnitt egen musik. Då kan sången följa sin berättelse steg för steg, som i Schuberts ”Erlkönig”. Där håller det dunkande pianot ihop allt. Lyssna vid varje gräns: kommer något välbekant tillbaka?"],"bar":["Barform AAB","Två likadana avsnitt, så kallade Stollen, leder till ett nytt tredje, Abgesang. Så byggde de tyska minnesångarna sina strofer, och så byggdes senare många koraler, till exempel ”Wachet auf, ruft uns die Stimme”. Till skillnad från AABA slutar musiken här med B."],"blues":["Tolvtaktsblues","Många bluesverser följer också AAB, här som tre rader med fyra takter var. Den första raden upprepas, den tredje svarar. Under dem växlar ackorden mellan första, fjärde och femte steget: I, IV och V. Lyssna på början av varje rad. Den andra börjar på IV, den tredje på V."],"aaba":["Sångform AABA","Många jazzstandards följer den här planen, och även ”Yesterday” med The Beatles. Temat A kommer två gånger, tills det sitter i örat. Sedan kommer B, sticket, med något nytt och ett öppet slut. Nynna det som borde komma härnäst, innan A återvänder. Varje del är ofta åtta takter lång. Här är den bara två."],"verseChorus":"Pop- och rocklåtar växlar oftast mellan vers och refräng. Varje vers har ny text, medan refrängen återkommer med samma ord. Läs här hur intro, brygga och stick passar in:","sonataKey":"Här är en hel sats i miniatyr. 1 är huvudtemat, 2 är sidotemat och pilen är överledningen. 1′ är huvudtemat i förvandlad form.","sonataCompare":"Den långa tonen i huvudtemat är C, hemtonen. Spela expositionen och återtagningen direkt efter varandra och nynna den i slutet av båda. I expositionen slutar sidotemat på en annan ton, G. I återtagningen möter du ditt C igen, en oktav lägre."},"render":() => renderMusicalFormArticle({
      heading: "När kommer början tillbaka?",
      lead: "Ett styckes form beskriver hur delarna hänger ihop. Nynna med i början och lyssna sedan efter tre saker. Var känner du igen en upprepning? Vad har förändrats? Var hör du en tydlig kontrast?",
      periodTitle: "Från motiv till period",
      period: "Ett motiv är en kort, tydlig idé. Flera motiv kan bilda en fras som du sjunger i ett andetag. Lyssna här på de tre första tonerna. De inleder båda halvorna av en period. Försatsen förblir öppen som en fråga, och eftersatsen svarar med ett tydligare slut.",
      periodPlay: "▶ Lyssna på fråga och svar",
      letters: "Större avsnitt får bokstäver. Det första heter A. Kommer det tillbaka oförändrat skriver vi A igen. En variant heter A′, en ny del B. I miniatyrerna här är varje del två takter lång.",
      binary: ["Tvådelad visform", "A stiger i två språng och återvänder till utgångstonen. B börjar högt och faller i tre längre toner. Här slutar stycket redan med B."],
      ternary: ["Tredelad visform", "Du hör samma början. Nynna de första tonerna i A när B tar slut. Den här gången kommer hela den första delen tillbaka och ramar in mitten."],
      rondo: ["Rondo", "A återkommer gång på gång som refräng. Däremellan ligger olika mellanspel, kupletterna. Känner du igen C på att samma låga ton hörs kort tre gånger?"],
      variations: ["Tema med variationer", "Temat A går att känna igen i varje variation. I A′ ändras bara rytmen. I A″ binder extra toner ihop melodins språng. Lyssna på den första och den sista tonen."],
      sonataTitle: "Sonatform",
      sonata: "En sonat kan ha flera satser. Sonatformen beskriver hur en enskild sats är uppbyggd. Lyssna efter vilken tonart ett välbekant tema kommer tillbaka i.",
      stages: [
        ["Exposition", "Huvudtemat börjar till exempel i C-dur. En överledning leder till sidotemat, här i G-dur."],
        ["Genomföring", "Ett kort motiv vandrar genom olika tonarter. Kanske känner du bara igen det på rytmen."],
        ["Återtagning", "Huvudtemat kommer tillbaka. Även sidotemat klingar nu i grundtonarten C-dur. En coda kan avrunda satsen."]
      ],
      tipTitle: "Din lyssningsplan",
      tip: "Skriv ner formen på din favoritlåt som en rad bokstäver. Markera gränserna vid pauser eller tydliga slut när du lyssnar första gången. Kontrollera andra gången om något nytt börjar efter varje gräns. Är musiken densamma när versen får ny text är bokstaven också densamma.",
      more: "Melodi & låtform"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Musikhistoria & epoker","subtitle":"Sju stationer från medeltiden till i dag, med lyssningsexempel och verk att upptäcka","tag":"Lyssna och lära","render":() => renderMusicHistoryArticle({
      heading: "Hur många stämmor hör du?",
      lead: "Lyssna på de två första exemplen direkt efter varandra. Melodin är densamma. Vad ändras när en andra stämma kommer in?",
      examples: "Årtalen ger dig en grov orientering i den västerländska konstmusiken. Stilarna överlappar varandra. Lyssningsknapparna spelar korta exempel som vi har skrivit själva. Verken som nämns kan du sedan upptäcka på egen hand.",
      since: "sedan 1945",
      listen: "Lyssningstips",
      medieval: ["Medeltiden", "I klostret komponerade Hildegard av Bingen sånger för gudstjänsten. Även om många sjunger samma melodi hör du bara en stämma. Det kallas enstämmighet. Under medeltiden utvecklades också flerstämmigheten.", "En melodi"],
      renaissance: ["Renässansen", "Nottrycket hjälpte musiken att spridas över långa avstånd. I Josquin des Prez motetter tar en stämma över den andras melodi. Hör i exemplet hur den lägre stämman härmar början av den högre. Det kallas imitation.", "Två stämmor"],
      baroque: ["Barocken", "I Venedig öppnade de första offentliga operahusen. Från Vivaldi till Bach var generalbasen ofta grunden. Över en baslinje spelade till exempel en cembalo eller en luta ackord. Här vandrar samma lilla figur stegvis nedåt över basen. Det är en sekvens.", "Sekvens"],
      classical: ["Wienklassicismen", "Haydn, Mozart och Beethoven präglade konsertlivet i Wien. Lyssna på ackompanjemanget av brutna ackord. Ovanför börjar melodin likadant två gånger. Vilket slut låter som en fråga och vilket som ett svar?", "Fråga och svar"],
      romantic: ["Romantiken", "I salonger och konsertsalar fick pianot melodierna att sjunga. Clara Schumann och Frédéric Chopin uppträdde själva som pianister. Följ överstämman. Den sjunker i halvtonssteg innan den stiger igen på slutet.", "Kromatisk linje"],
      modern: ["Tidig modernism", "I Paris experimenterade tonsättare med klangfärger och rytm. I Stravinskys balett ”Le Sacre du printemps” (”Våroffer”) överraskar accenterna. Räkna åtta jämna slag här. Betoningarna delar in dem i två grupper om tre och en grupp om två.", "Accenter 3 + 3 + 2"],
      contemporary: ["Efterkrigstiden till i dag", "Elektronisk musik, minimalism och många andra stilar finns sida vid sida. Steve Reich arbetar med mönster som upprepas. Caroline Shaw förenar sång, tal och viskningar i sin ”Partita for 8 Voices”. Här tillkommer en ton vid varje upprepning.", "Växande mönster"],
      tipTitle: "Ett kännetecken räcker sällan",
      tip: "Jämför barock och minimalism. I båda exemplen hör du upprepningar. Flyttar figuren till en annan tonhöjd, eller blir den längre? Beskriv först vad du hör och placera det sedan i en epok.",
      world: "Världens musiksystem"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musikaliska genrer","subtitle":"Från sonat till rekviem. Vem spelar musiken, och vid vilket tillfälle?","tag":"Lyssna och lära","render":() => renderMusicalGenresArticle({
      heading: "Vad avslöjar besättningen?",
      lead: "En violin och ett piano spelar tillsammans. Är det redan en sonat? Besättningen ger dig en första ledtråd. För genren, alltså vilken sorts verk det är, räknas också tillfället, texten och uppbyggnaden.",
      exampleTitle: "Ett verk, tre frågor",
      example: "Vad är Beethovens femma? En symfoni, det är genren. Hur är första satsen uppbyggd? Den följer sonatformen. Vilken epok hör verket till? Wienklassicismen.",
      demos: "Lyssningsknapparna spelar korta exempel som vi har skrivit för den här artikeln. Under ”Lyssningstips” hittar du varje gång ett verk att lyssna vidare på.",
      listen: "Lyssningstips",
      instruments: "Vem tar melodin?",
      sonata: ["Sonat", "En sonat har ofta flera satser. Den kan vara skriven för ett ensamt instrument eller för två. Här svarar pianot violinen. På slutet spelar båda tillsammans.", "Violin och piano"],
      quartet: ["Stråkkvartett", "Namnet betyder både gruppen och verket för den. Två violiner, viola och cello spelar var sin stämma. Räkna insatserna från det lägsta till det högsta instrumentet.", "Fyra insatser"],
      symphony: ["Symfoni", "En symfoni är ett orkesterverk, oftast med flera satser. Enskilda instrument kan träda fram en stund. Hör hur bleckblåsarna tar över melodin från stråkarna.", "Orkester"],
      concerto: ["Solokonsert", "Ett soloinstrument möter orkestern som partner. Början låter som i symfoniexemplet. Den här gången svarar ett piano med en snabb löpning, och sedan kommer hela orkestern tillbaka. När alla spelar tillsammans kallas det tutti.", "Solo och tutti"],
      movement: "Hur rör sig musiken?",
      march: ["Marsch", "Jämna steg präglar marschen, ofta i 2/4- eller 4/4-takt. Räkna hela tiden ett, två i exemplet. På ettan kommer den låga bastonen.", "Tvåtakt"],
      waltz: ["Vals", "Valsen är en dans i tretakt. Melodin har här samma toner som i marschen. Hur många lätta ackord hör du nu efter varje baston?", "Tretakt"],
      suite: ["Svit", "En svit samlar flera självständiga stycken. I en barocksvit följer ofta danser som allemande, courante, sarabande och gigue på varandra. Även musik ur en balett kan bilda en svit."],
      voices: "Vad berättar rösten?",
      lied: ["Konstvisa (lied)", "Ofta tonsätter en sångstämma med piano en dikt. Pianot kan göra händelserna hörbara eller kommentera rösten. Här tar det upp melodin från den ordlösa sångstämman.", "Röst och piano"],
      opera: ["Opera", "På scenen gestaltar sångare personer i en handling. Ett recitativ följer ofta talets rytm. I en aria kan en person stanna kvar i en känsla."],
      oratorio: ["Oratorium", "Solister, kör och orkester berättar ofta en biblisk historia, oftast utan sceniskt spel. Även här finns arior och recitativ. En enstaka aria avslöjar därför sällan om du hör en opera eller ett oratorium."],
      texts: "Vilken text tonsätts?",
      cantata: ["Kantat", "En kantat förenar ofta flera delar för sång och instrument. Den kan vara andlig eller världslig. Bach skrev många kyrkokantater för bestämda söndagar och högtider."],
      mass: ["Mässa", "En mässa tonsätter liturgiska texter som Kyrie, Gloria, Credo, Sanctus och Agnus Dei. Hör i exemplet hur fyra körstämmor växlar från ackord till ackord i samma rytm.", "Fyra körstämmor"],
      requiem: ["Rekviem", "Ett rekviem är från början en dödsmässa. Namnet kommer från de första orden, ”Requiem aeternam”, evig vila. Senare skrevs även fria verk till minne av avlidna."],
      tipTitle: "Lyssna en gång till",
      tip: "Jämför symfoni och solokonsert. Vem svarar på samma början? När du lyssnar på ett helt verk, lägg märke till om det instrumentet tar ledningen gång på gång. Ett enda kort solo räcker inte för att det ska vara en solokonsert.",
      more: "Orkester och ensembler"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Fenomenet med de fyra ackorden","subtitle":"Varför hundratals hits bygger på exakt samma fyra ackord","tag":"Kadenser & pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenser i popmusiken</span>
        <h2>Varför räcker 4 ackord till 1 000 världshits?</h2>
        <p class="article-lead">
          Från The Beatles (<em>Let It Be</em>) via Adele (<em>Someone Like You</em>) till Green Day och Taylor Swift: gång på gång möter vi exakt samma formel, <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Lyssna direkt på formeln (i C-dur: C – G – Am – F):</h4>
          <p>Lyssna efter hur stämningen förändras från takt till takt:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Spela popkadensen (I – V – vi – IV)</button>
        </div>

        <h3>Psykologin bakom de 4 takterna</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – tonika (I):</strong> Allt börjar stabilt, klart och välbekant. Vi vet direkt var vi är hemma.
          </li>
          <li>
            <strong>Takt 2 – dominant (V):</strong> Det öppnar sig, och ett första driv framåt uppstår.
          </li>
          <li>
            <strong>Takt 3 – parallelltonarten i moll (vi):</strong> Här händer det magiska! I stället för att gå tillbaka till tonikan viker musiken av till en <em>bedräglig kadens</em>. Plötsligt blandas en varm, lätt vemodig känsla in i låten.
          </li>
          <li>
            <strong>Takt 4 – subdominant (IV):</strong> Den fjärde takten besvarar inte frågan helt utan känns som en öppen inandning, perfekt för att hoppa tillbaka till takt 1 utan skarv!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tricket med startpunkten</h4>
          <p>
            Många producenter använder exakt samma fyra ackord men startar slingan på det tredje ackordet (alltså parallelltonarten i moll: <strong>vi – IV – I – V</strong>), som Toto gör i refrängen till <em>Africa</em>. Genast låter samma slinga mer dramatisk och allvarlig (som i <em>Numb</em> med Linkin Park eller <em>Save Tonight</em> med Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Jämför mollvarianten (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetism i örat: ledton & tritonus","subtitle":"Så får två halvtoner hjärnan att längta efter upplösning","tag":"Spänning & upplösning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdkraft</span>
        <h2>Varför drar musiken i oss som en magnet?</h2>
        <p class="article-lead">
          När vi hör musik uppfattar vi inte tonerna var för sig, utan vi känner krafter mellan dem, nästan som tyngdkraft eller magnetism. Två fenomen är de viktigaste orsakerna.
        </p>

        <h3>1. Ledtonen (7 → 1)</h3>
        <p>
          I en durskala är det bara en enda halvton mellan den sjunde tonen (i C-dur <strong>B</strong>) och den höga grundtonen (<strong>C</strong>). Spelar du en skala från C till B och plötsligt stannar gör örat rent av uppror:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala till B (oupplöst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Lyssna på upplösningen B → C</button>
        </div>

        <h3>2. Tritonusens kollaps (V7 → I)</h3>
        <p>
          Draget blir ännu starkare när vi lägger till den lilla septiman (<strong>F</strong>) till dominanten (G-dur). Nu möts i ackordet <strong>G7</strong> två toner som skaver mot varandra på <strong>tritonusavstånd</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (7:e steget) vill en halvton uppåt till <strong>C</strong>.</li>
          <li><strong>F</strong> (4:e steget) vill en halvton nedåt till <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hör de två tonerna för sig när de faller inåt:</h4>
          <p>Först klingar F och B tillsammans (spänning), sedan faller de inåt till E och C (förlösning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Lyssna på tritonusens kollaps (F+B → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Gåshudstricket: moll-iv → I","subtitle":"Från The Beatles till Radiohead & Disney: när dur plötsligt blir bitterljuvt","tag":"Låtskrivarhemlighet","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmoniska färger</span>
        <h2>Pophistoriens vackraste ackordbyte?</h2>
        <p class="article-lead">
          Tänk dig en varm sommardag (durtonika <strong>I</strong>), ett ljust moln drar in (subdominant <strong>IV</strong>), och plötsligt färgas himlen en stund gyllene och melankolisk innan solen bryter fram igen.
        </p>

        <h3>Vad händer vid IV → iv → I?</h3>
        <p>
          I C-dur är subdominanten ett <strong>F-durackord (F – A – C)</strong>. Sänker vi mittentonen <strong>A</strong> en halvton till <strong>Ass</strong> blir det <strong>f-moll (iv)</strong>. Tonen <strong>Ass</strong> är ”lånad” från c-moll och glider sedan mjukt vidare ner till <strong>G</strong> i C-durackordet (<strong>A → Ass → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Jämför direkt:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Vanligt: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Med molltricket: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kända låtar med just den effekten</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – ”In My Life”</strong></li>
          <li><strong>Radiohead – ”Creep”</strong> (alla verser och refrängen: G – B – C – Cm)</li>
          <li><strong>Oasis – ”Don’t Look Back in Anger”</strong> (i bryggan före refrängen)</li>
          <li><strong>Green Day – ”Wake Me Up When September Ends”</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonans & dissonans: ljudvågor som dansar","subtitle":"Från enkla talförhållanden till kritisk bandbredd och musikaliskt sammanhang","tag":"Fysik & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysik &amp; psykoakustik</span>
        <h2>Dissonans betyder inte ”fel” utan spänning!</h2>
        <p class="article-lead">
          Ofta tänker man att <strong>konsonans</strong> är ”vackert” och <strong>dissonans</strong> ”fel”. I själva verket är de två poler som gör att musik över huvud taget kan berätta något: konsonans är att <em>komma fram och vila</em>, dissonans är <em>uppbrott, lockelse och motor</em> på väg till nästa klang.
        </p>

        <div class="article-highlight-box">
          <h4>Snabbtest: spänning behöver förlösning</h4>
          <p>Lyssna på en ackordföljd som bara vilar, och direkt efter på en förhållning som skaver och sedan löses upp:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Bara konsonans (statiskt)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Med friktion → upplösning</button>
          </div>
        </div>

        <h3>1. Inget svart eller vitt: ett spektrum i 4 steg</h3>
        <p>
          Redan Pythagoras upptäckte på den delade strängen: ju mindre heltal i ett frekvensförhållande, desto starkare smälter två toner ihop till en enhet. Musikteorin skiljer på fyra fina steg:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Perfekt konsonans (störst sammansmältning)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), kvint (3:2) &amp; kvart (4:3): så jämna och stabila att du knappt hör två skilda stämmor. Perfekta för powerchords, öppna bordunklanger och slutackord.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Imperfekt konsonans (varm &amp; färgrik)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Stor &amp; liten ters samt sexter: tillräckligt självständiga för att göra dur- och mollfärger levande. Kul att veta: i tidig medeltid räknades terser fortfarande som dissonanser. Först under renässansen blev de konsonansens hjärta!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ St. ters (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ L. ters (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ St. sext (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mild dissonans (mjuk lockelse &amp; flöde)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Stor sekund och liten septima ger en behaglig, rörlig friktion. Oumbärliga för septimackord i jazz, för blues och moderna ballader.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ St. sekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ L. septima (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Skarp dissonans (hög energi &amp; strävhet)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Liten sekund, stor septima och tritonus krockar med snabba svävningar, som hajen i vattnet eller ledtonen precis före sin förlösning.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ St. septima (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ L. sekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Vad händer biologiskt i innerörat?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritisk bandbredd (cochlea):</strong> I hörselsnäckan ligger receptorerna för olika frekvenser bredvid varandra på basilarmembranet. Ligger två toner för nära varandra (mindre än ungefär 15–20 % frekvensavstånd) stressas exakt samma hårceller samtidigt, och vi upplever ett strävt fladder (”roughness”).</li>
          <li><strong>Baseffekten (Lower Interval Limit):</strong> Långt ner i basen ligger tonerna extremt nära varandra i hertz! Mellan <code>C2</code> (65 Hz) och <code>E2</code> (82 Hz) är det bara 17 Hz. Den egentligen ”vänliga” stora tersen hamnar där i samma kritiska band och börjar bli grötig. I mellanläget (<code>C4 + E4</code>, 68 Hz avstånd) låter samma intervall strålande klart.</li>
          <li><strong>Övertoner som skaver:</strong> Varje naturlig ton har svaga övertoner med sig. Vid <code>C4 + B4</code> (stor septima) är den första övertonen till C4 just <code>C5</code>, och den skaver bara en enda halvton ovanför <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trångt &amp; strävt (lågt register)</h5>
            <p>Två toner tränger sig in i samma kritiska band i innerörat:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ St. ters i basen (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ L. sekund i basen (C2+Dess2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Klart &amp; upplöst (mellanläge / vitt)</h5>
            <p>Samma intervall i högre eller vidare läge delar upp sig rent:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ St. ters i mitten (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Vitt läge (C3+Dess5)</button>
          </div>
        </div>

        <h3>3. Sammanhangets magi: så gör ett ackord friktion till glans</h3>
        <p>
          Om en ton låter vass eller förtrollande avgörs inte bara av fysiken utan också av ditt musikaliska minne och tonerna runt omkring. Spela två toner för sig, och hör sedan exakt samma intervall inbäddat i ett helt ackord:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: den stora septiman C + B (15 : 8)</h4>
          <p>Ensamma skaver <strong>C4 + B4</strong> vasst i örat. Lägger du E4 och G4 emellan (<strong>Cmaj7</strong>) hör hjärnan ett varmt, sammanhållet ackord, och skärpan blir till gyllene jazzglans!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ För sig: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ I sammanhang: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"De bästa låtarna att känna igen intervall med","subtitle":"Från hajmotivet till Star Wars och Simpsons","tag":"Praktisk guide","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Minnesregler för träningen</span>
        <h2>Känn igen intervall på hur låtar börjar</h2>
        <p class="article-lead">
          Det snabbaste sättet att direkt känna igen ett intervall är en välbekant låt i huvudet där just det språnget finns i början. I ”Happy Birthday”, ”Seven Nation Army” och ”Blinka lilla stjärna” upprepas den första tonen innan språnget kommer. Här är fusklappen för de viktigaste sprången uppåt:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Hajen (Jaws)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Broder Jakob</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor ters (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>Oh When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (P4)</strong>
              <span>Harry Potter / Bröllopsmarschen (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>Simpsons (”The Simp-sons”)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (P5)</strong>
              <span>Star Wars / Blinka lilla stjärna</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Stor sext (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Lyssna</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Lyssna</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relativt eller absolut gehör","subtitle":"Varför det i vardagen slår rena notnamn att höra tonernas roller","tag":"Metod","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Bakgrund & pedagogik</span>
        <h2>Varför samband är viktigare än frekvenser</h2>
        <p class="article-lead">
          Många tror att ett ”bra gehör” betyder att man direkt kan säga ”Det där var ett Fiss!” när en kaffekopp klirrar (så kallat <em>absolut gehör</em>). I själva verket fungerar musik helt annorlunda.
        </p>

        <h3>En ensam ton har ännu ingen känsla</h3>
        <p>
          Samma ton <strong>E</strong> låter varm, strålande och avslappnad i <strong>C-dur</strong> (för där är den den stora tersen <em>Mi</em>). Men spelar du exakt samma <strong>E</strong> i <strong>F-dur</strong> låter den plötsligt högspänd och pådrivande (för där är den ledtonen <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-experimentet: samma ton E4 i två roller</h4>
          <p>Hör exakt samma målton <strong>E4</strong> två gånger, en gång efter ett C-durackord (vila) och en gång efter ett F-durackord (spänning):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 i C-dur (avslappnat Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 i F-dur (spänt Ti)</button>
          </div>
        </div>

        <p>
          Just därför tränar vi här det <strong>funktionella (relativa) gehöret</strong>: örat lär sig vilken <em>roll</em> en ton eller ett ackord spelar i helheten, och den förmågan fungerar direkt i alla 12 tonarter!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Världens musiksystem: 12 toner, mikrotonalitet & kultur","subtitle":"Varför det västerländska pianot bara är ett av mänsklighetens klanguniversum","tag":"Världsmusik & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulturer, stämning &amp; mikrotonalitet</span>
        <h2>Rutnätet med 12 toner är en uppfinning, ingen naturlag</h2>
        <p class="article-lead">
          Den som växer upp med piano, gitarr eller västerländsk pop tror ofta att 12 fasta halvtoner per oktav är all musiks naturliga grundordning. Men en blick runt jorden visar motsatsen: andra kulturer delar oktaven i 22 eller 53 steg, böjer medvetet toner mellan pianotangenterna, stämmer hela orkestrar med avsiktliga svävningar eller berättar timslånga dramer helt utan västerländska ackordföljder.
        </p>

        <h3>1. Det västerländska dilemmat: varför vi har ”stämt om pianot lite fel”</h3>
        <p>
          I naturens fysik svänger intervall i enkla talförhållanden (<em>ren stämning</em>): en ren kvint svänger exakt <code>3:2</code> (ca 701,96 cent), en ren stor ters <code>5:4</code> (386,31 cent). Men staplar du tolv rena kvinter på varandra hamnar du inte precis sju oktaver högre. Det blir ett litet överskott på ungefär <strong>23,5 cent</strong> (det <em>pythagoreiska kommat</em>). På ett instrument med fasta tangenter betyder det: stämmer du en tonart kristallklart rent låter avlägsna tonarter hemskt ostämda.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Den västerländska lösningen (från 1800-talet till i dag)</h5>
            <p>Efter århundraden av <em>väl tempererade stämningar</em> (som hos Bach, där varje tonart fortfarande hade sin egen färg) slog den <strong>liksvävande tolvtonsstämningen (12-TET)</strong> igenom: alla 12 halvtoner är matematiskt exakt <code>100 cent</code> stora. För det betalar örat ett litet pris: varje stor ters är ungefär <strong>+14 cent</strong> för hög och varje kvint <strong>−2 cent</strong> för smal. Som belöning går det att modulera fritt mellan alla 12 tonarter och bygga hela orkestrar flerstämmigt (<em>vertikalt</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Många världskulturers väg</h5>
            <p>Traditioner som koncentrerar sig på en mästerlig melodilinje (<em>horisontellt</em>) eller en liggande grundton (<em>bordun</em>) behöver inga stela ackordmodulationer tvärs genom kvintcirkeln. De avstår medvetet från lika stora halvtoner och vinner i stället klockrena övertoner, de finaste känslomässiga nyanser mellan tangenterna och otaliga skalfärger (<em>maqamat</em>, <em>ragas</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Jämför: ren naturtreklang och västerländsk 12-TET-stämning</h4>
          <p>Hör först den fysikaliskt rena durtreklangen (<code>4:5:6</code>, kvint <code>3:2</code>, ters <code>5:4</code>) och direkt därefter samma C-durackord i liksvävande 12-TET. Lyssna efter det svaga flimret i 12-TET-tersen!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Ren durtreklang (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Liksvävande 12-TET</button>
          </div>
        </div>

        <h3>2. Vad betyder egentligen ”mikrotonalitet”? (Cent &amp; komman)</h3>
        <p>
          För att mäta tonhöjder bortom pianots rutnät exakt delar akustiker varje oktav i precis <strong>1 200 cent</strong>. Varje västerländsk halvton motsvarar exakt <code>100 cent</code>, och däremellan ligger ett helt universum:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Vad örat kan urskilja</strong> I ett bra läge hör tränade öron skillnader redan från <strong>3 till 6 cent</strong>, särskilt på liggande toner genom fina svävningar eller färgskiften.
          </div>
          <div class="physics-fact-item">
            <strong>Kvartston &amp; trekvartston</strong> En äkta <strong>kvartston</strong> är <code>50 cent</code>, en neutral <strong>trekvartston</strong> <code>150 cent</code>. Den senare ligger exakt mitt emellan halvton och helton och låter som en helt egen värld.
          </div>
          <div class="physics-fact-item">
            <strong>Kommat (ca 22–24 cent)</strong> I turkisk makamteori delas heltonen i <strong>9 Holdriankomman</strong> (~22,6 cent var), vilket ger ett fint rutnät med <strong>53 steg per oktav</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tonen som rörelse, inte punkt</strong> I många kulturer är en ton ingen orörlig punkt på en pianotangent utan en levande kurva av glidningar, vibrato och utklingning kring ett centrum.
          </div>
        </div>

        <h3>3. Den arabiska, persiska &amp; turkiska världen: maqam, makam &amp; dastgāh</h3>
        <p>
          Från Atlanten via Kairo, Bagdad och Teheran till Istanbul slår konstmusikens hjärta inte i ackordföljder utan i fint avstämda melodiska vägar: <strong>maqamat</strong> (arabiska), <strong>makamlar</strong> (turkiska) eller <strong>dastgāh-ha</strong> (persiska, med kvartstonstecknen <em>koron</em> och <em>sori</em>). I stället för att se hela sjutonsskalan som ren råvara tänker man i små celler på 3 till 5 toner som kallas <strong>jins</strong> (plural <em>ajnas</em>). En maqam är samtidigt skala, frasriktning (<em>sayr</em>: var börjar melodin, var vilar den, vart löses den?) och känslotillstånd.
        </p>
        <p>
          Den här världens mest kända kännetecken är de <strong>neutrala intervallen</strong>, till exempel den <em>neutrala tersen</em> på ungefär <strong>350 cent</strong> (precis mitt emellan västerländsk liten ters på 300 cent och stor ters på 400 cent!). På ett västerländskt piano finns den tonen helt enkelt inte. På stränginstrument utan band som <em>oud</em> eller på längdflöjten <em>ney</em> är den däremot det strålande och samtidigt mjuka centrumet i hela epoker.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonsexperiment: tre terser i direkt jämförelse (maqam rast &amp; bayati)</h4>
          <p>Hör samma grundton med västerländsk stor ters (<code>400 ct</code>), arabisk neutral ters (<code>350 ct</code>) och västerländsk liten ters (<code>300 ct</code>), sedan en äkta vändning i <strong>maqam rast</strong> (med neutralt 3:e och 7:e steg) och den typiska kvartstonspendeln i <strong>maqam bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ St., neutral & l. ters</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam bayati (150-ct-steg)</button>
          </div>
        </div>

        <h3>4. Sydasien (Pakistan &amp; Indien): raga, 22 shruti, tanpura &amp; tala</h3>
        <p>
          I klassisk hindustansk musik, djupt rotad i hela norra Indien och Pakistan (till exempel i sångformen <em>khyal</em>, i den andliga <em>qawwali</em> eller på sitar, sarangi och bansuri), vilar allt på en enda ljudmatta som aldrig slutar svänga: den övertonsrika bordunen från <strong>tanpuran</strong> (oftast grundton <code>Sa</code> och kvint <code>Pa</code>). Eftersom harmoniken inte ständigt byter grundton behöver ingen tempererade kompromisstoner.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shruti (mikrosteg):</strong> En <em>raga</em> använder oftast 5, 6 eller 7 huvudsteg (<em>svara</em>), men systemet väljer bland <strong>22 fina mikrotonslägen (shruti)</strong> per oktav. Ett djupt sänkt <code>Ati-Komal Re</code> i raga Bhairav ligger på ungefär 90 cent, ännu lite närmare grundtonen än en västerländsk liten sekund (100 cent), och skapar just därför sin högtidliga gryningstyngd.</li>
          <li><strong>Rummet mellan tonerna (meend, andolan &amp; gamak):</strong> På en sitar eller i sångrösten känns en rak, orörlig ton nästan naken. Den verkliga skönheten ligger i <em>meend</em> (mjuk glidning från en ton till en annan), <em>andolan</em> (långsamt, mjukt kretsande kring en mikroton) och <em>gamak</em> (kraftfulla utsmyckningar). Tonen är inte den enskilda punkten. Det är den svängda bron däremellan som berättar historien.</li>
          <li><strong>Raga &amp; tid på dygnet:</strong> En raga är en musikalisk personlighet med en väg uppåt (<em>aroha</em>) och en väg nedåt (<em>avaroha</em>), en huvudton (<em>vadi</em>) och en egen tid på dygnet (morgonragor som <em>Bhairav</em>, nattragor som <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (cyklisk tid):</strong> I stället för att marschera framåt i raka takter kretsar rytmen på <em>tabla</em> i slutna cykler på till exempel 16 slag (<em>teental</em>), 10 slag (<em>jhaptal</em>) eller 7 slag (<em>rupak</em>), gång på gång tillbaka till den gyllene ”ettan”, <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyssningsexempel: raga Bhairav över svängande tanpurabordun (Sa–Pa)</h4>
          <p>Lyssna särskilt efter det mycket lågt ansatta andra steget (<code>Ati-Komal Re</code>) och spänningen i det också sänkta sjätte steget (<code>Komal Dha</code>), som sakta sjunker tillbaka till vilande <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (tanpura + 22-shruti-intonation)</button>
          </div>
        </div>

        <h3>5. Indonesien (Java &amp; Bali): gamelan, sléndro, pélog &amp; havsvågor</h3>
        <p>
          Få traditioner bryter så radikalt mot vår västerländska skolmusik som <strong>gamelanorkestern</strong> från Java och Bali. Här finns ingen allmängiltig kammarton <code>A = 440 Hz</code>: <strong>varje betydande gamelanensemble har sin helt egen, omisskännliga stämning!</strong> Därför kan två ensembler inte bara spela ihop, ungefär som varje orkester vårdar sin egen klangkaraktär.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 nästan lika stora steg</h5>
            <p>Delar inte oktaven i 12 halvtoner utan grovt i <strong>5 ungefär lika stora avstånd</strong> på runt <code>240 cent</code>. Det fascinerande: i en idealisk sléndrostämning finns varken en exakt västerländsk stor ters eller en klassisk ren kvint eller kvart. Örat släpper helt enkelt taget om västerländska ackordförväntningar!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (”havsvågen”)</h5>
            <p><strong>Pélog</strong> spänner upp 7 asymmetriska toner (några trånga halvtoner, några jättesprång), och ur dem väljs modus med fem toner. På Bali spelas metallofoner dessutom i par: det ena instrumentet heter <em>pengumbang</em> (lite lägre) och partnern <em>pengisep</em> (ungefär <strong>5–8 Hz högre</strong>). När de slås an tillsammans uppstår inget fel utan den skimrande, andande pulsen <strong>ombak</strong> (”våg”).</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndroserie (~240 ct lika steg)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinesiskt ombakskimmer (~7 Hz)</button>
        </div>

        <h3>6. Afrika söder om Sahara &amp; Östasien: polyrytmik, blue notes &amp; tystnadens konst</h3>
        <ul class="article-steps-list">
          <li><strong>Afrika söder om Sahara – sammanflätade cykler &amp; asymmetri:</strong> Där västerländsk musik ofta bygger spänning med komplexa ackordbyten bygger traditionell väst- och centralafrikansk ensemblemusik hisnande rytmiska nätverk. Flera musiker spelar samtidigt i motsatta grundpulser (<strong>3 mot 4</strong> eller <strong>3 mot 2</strong>, alltså äkta <em>polyrytmik</em>), sammanhållna av en asymmetrisk ledfigur på metall som kallas <strong>bell timeline</strong> (t.ex. standardmönstret i 12/8 <code>x . x . x x . x . x . x</code>). Lyssna noga: ingen stämma dominerar ensam. Först samspelet (<em>interlocking</em>) och växlingen mellan rop och svar (<em>call &amp; response</em>) ger hela melodin.</li>
          <li><strong>Från Västafrika till blues, jazz &amp; pop (blue notes!):</strong> När förslavade afrikanska musiker i Nordamerika mötte västerländsk gitarr, piano och bleckblåsinstrument passade deras sjungna, lätt nedåtböjda terser, kvinter och septimor inte på fasta pianotangenter. Mötet skapade de berömda mikrotonala <strong>blue notes</strong>, det mest känslofyllda ”mellanrummet” i blues, gospel, jazz, soul och rock än i dag!</li>
          <li><strong>Östasien – klangfärg, fingertryck &amp; principen ”ma”:</strong> Traditionell kinesisk musik (<em>guqin</em>, pentatonik med över 100 anslags- och dragtekniker) och japansk musik (bambuflöjten <em>shakuhachi</em>) använder ofta fem toner per oktav (pentatonik) men flyttar konsten till mikrotonala böjningar, andningsljud och den medvetna tidskänslan <strong>ma (間)</strong>: den spänningsfyllda tystnaden <em>mellan</em> två klanger, som väger lika tungt som själva tonen.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 bell timeline + polyrytmik 4 mot 3</button>
        </div>

        <h3>7. Fyra axlar för att jämföra världens musik, &amp; vad det betyder för ditt gehör</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tonförråd &amp; stämning</strong>
              <span>Väst: 12 fasta steg på 100 cent (12-TET). Världen: sléndro med 5 toner (~240 ct), 22 shruti, makam med 53 komman eller glidande toncentra.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikalt eller horisontellt</strong>
              <span>Västerländsk konstmusik &amp; pop berättar genom flerstämmiga ackordföljder. Maqam &amp; raga berättar genom mikrotonal linjeföring och utsmyckning över en grundton.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Klangideal</strong>
              <span>Västerländsk strävan efter ”ren och lugn” sammansmältning, eller balinesiskt <em>ombakskimmer</em>, sitarens surrande stall (<em>jawari</em>) och luftiga flöjtövertoner.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Tidskänsla</strong>
              <span>Linjära 3/4- och 4/4-takter, eller slutna cykler (<em>tala</em>), sammanflätad polyrytmik (12/8-timelines) och andande pausestetik (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Vad tar ditt gehör med sig?</strong> Varje musiktradition skärper en egen superkraft: det västerländska systemet tränar ackordfunktioner och modulation. Maqam och raga tränar din <strong>mikrotonsradar</strong> och den finaste intonationen när du sjunger eller spelar stråkinstrument. Gamelan och afrikansk polyrytmik löser upp stelt räknande och förankrar rytmkänslan djupt i kroppen. När du hör intervall i Lauscher letar du alltid efter <em>samband i stället för bara etiketter</em>, och just den nyfikenheten öppnar dörren till världens alla musikkulturer.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Minnesregler för musiken","subtitle":"Klassiska ramsor för kvintcirkeln, notläsning, lösa strängar, intervall & rytm","tag":"Minnesknep & praktik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Minnesregler &amp; praktik</span>
        <h2>Minnesregler: musikkunskap som fastnar direkt</h2>
        <p class="article-lead">
          Varför minns vi en rolig mening om busiga fiskar på tio sekunder, medan torra rader av bokstäver är borta efter fem minuter? Hjärnan älskar <strong>bilder, berättelser, rim och rytm</strong>. Här hittar du användbara minnesregler för musiken i en överblick. Hitta gärna på egna, de fastnar bäst.
        </p>

        <h3>1. Kvintcirkeln &amp; tonarternas förtecken</h3>
        <p>
          I kvintcirkeln vandrar tonarterna medurs uppåt i rena kvinter (varje steg får ett <strong>♯</strong> till) och moturs nedåt i kvinter (varje steg får ett <strong>♭</strong> till):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Korstonarter (1♯ till 6♯): G – D – A – E – B – Fiss</h5>
            <p>
              <strong>”<u>G</u>ustav <u>D</u>rog <u>A</u>lltid <u>E</u>fter <u>B</u>usiga <u>Fis</u>kar”</strong><br> <em>Alternativ:</em> ”<strong>G</strong>lada <strong>D</strong>ansare <strong>A</strong>nvänder <strong>E</strong>gna <strong>B</strong>ekväma <strong>Fis</strong>kskor”.<br> Börja på C-dur (0 förtecken) → 1♯ = G-dur, 2♯ = D-dur, 3♯ = A-dur, 4♯ = E-dur, 5♯ = B-dur, 6♯ = Fiss-dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>♭-tonarter (1♭ till 6♭): F – Bess – Ess – Ass – Dess – Gess</h5>
            <p>
              <strong>”<u>F</u>ru <u>Bess</u> <u>Ess</u>enser <u>Ass</u>isterar <u>Dess</u>ertens <u>Ges</u>ter”</strong><br> <em>Knep:</em> efter <strong>F</strong> kommer <strong>B</strong>, <strong>E</strong>, <strong>A</strong>, <strong>D</strong>, <strong>G</strong>, precis som strängarna på en femsträngad bas, fast med -ss på slutet.<br> 1♭ = F-dur, 2♭ = Bess-dur, 3♭ = Ess-dur, 4♭ = Ass-dur, 5♭ = Dess-dur, 6♭ = Gess-dur.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Två proffsknep för att läsa av tonarten i början av noterna</h4>
          <ul class="article-steps-list">
            <li><strong>Med kors (♯):</strong> Det <em>allra sista korset</em> till höger bland de fasta förtecknen är alltid <strong>ledtonen (7:e steget)</strong>. Gå <strong>en halvton uppåt</strong> därifrån, så har du durtonarten! (Exempel: sista korset på <em>Ciss</em> → en halvton upp = <strong>D-dur</strong>).</li>
            <li><strong>Med b (♭):</strong> Det <em>näst sista ♭</em> avslöjar direkt durtonartens namn! (Exempel: 3 b = Bess, <strong>Ess</strong>, Ass → <strong>Ess-dur</strong>. Att bara 1♭ = <strong>F-dur</strong> får du komma ihåg för sig).</li>
            <li><strong>Hitta parallelltonarten i moll:</strong> Räkna <strong>3 halvtoner (en liten ters) nedåt</strong> från durtonartens grundton (eller läs av på 6:e steget: C-dur → a-moll, G-dur → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Direkt till den interaktiva kvintcirkeln</button>
        </div>

        <h3>2. Notlinjer &amp; mellanrum i G-, bas- och altklav</h3>
        <p>
          När du läser noter behöver du inte räkna varje linje för sig. Med de här ramsorna (läs alltid <strong>nerifrån och upp</strong>) har du direkt ett fast rutnät:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>G-klav • 4 mellanrum: F – A – C – E</strong>
              <span>Blir nerifrån och upp det engelska ordet <strong>”FACE”</strong> (ansikte), eller ramsan <em>”<strong>F</strong>yra <strong>A</strong>por <strong>C</strong>yklar <strong>E</strong>nsamma”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>G-klav • 5 linjer: E – G – B – D – F</strong>
              <span><em>”<strong>E</strong>n <strong>G</strong>ammal <strong>B</strong>jörn <strong>D</strong>ansar <strong>F</strong>int”</em> eller <em>”<strong>E</strong>lva <strong>G</strong>lada <strong>B</strong>jörnar <strong>D</strong>rog <strong>F</strong>örbi”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basklav • 5 linjer: G – B – D – F – A</strong>
              <span><em>”<strong>G</strong>ustavs <strong>B</strong>jörn <strong>D</strong>rack <strong>F</strong>em <strong>A</strong>pelsinläskar”</em> eller <em>”<strong>G</strong>lada <strong>B</strong>jörnar <strong>D</strong>ansar <strong>F</strong>int <strong>A</strong>lltid”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basklav • 4 mellanrum: A – C – E – G</strong>
              <span><em>”<strong>A</strong>lla <strong>C</strong>yklar <strong>E</strong>fter <strong>G</strong>lass”</em> (eller <em>”<strong>A</strong>lla <strong>C</strong>ellor <strong>E</strong>kar <strong>G</strong>ott”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 klavernas ankarpunkter (G-, F- och C-klav)</strong>
              <span>• <strong>Diskantklav = G-klav:</strong> Snurran kretsar kring andra linjen (<strong>g'</strong>).<br>• <strong>Basklav = F-klav:</strong> De två prickarna ramar in fjärde linjen (<strong>f</strong>). <em>Omräkningsknep:</em> Varje not i basklav heter <strong>två steg (en ters) högre</strong> än på samma plats i G-klav (understa linjen: <strong>e'</strong> → <strong>G</strong>)!<br>• <strong>Altklav = C-klav:</strong> Inskärningen i mitten pekar exakt på tredje linjen = <strong>ettstrukna C (c')</strong>, pianots nyckelhåls-C!</span>
            </div>
          </div>
        </div>

        <h3>3. Lösa strängar på gitarr, bas, stråkar &amp; ukulele</h3>
        <p>
          Alla strängramsor läses från <strong>den mörkaste (tjockaste) till den ljusaste (tunnaste) strängen</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitarr (6 strängar: E – A – D – G – B – E):</strong> <em>”<strong>E</strong>lefanten <strong>A</strong>nna <strong>D</strong>ansar <strong>G</strong>ärna <strong>B</strong>alett <strong>E</strong>nsam”</em> (eller <em>”<strong>E</strong>n <strong>A</strong>nnan <strong>D</strong>ag <strong>G</strong>år <strong>B</strong>jörn <strong>E</strong>nsam”</em>).</li>
          <li><strong>Elbas &amp; kontrabas (4 strängar: E – A – D – G):</strong> <em>”<strong>E</strong>lefanten <strong>A</strong>nna <strong>D</strong>ansar <strong>G</strong>ärna”</em>, en oktav under gitarrens fyra mörkaste strängar (alla i rena kvarter uppåt).</li>
          <li><strong>Violin / fiol (4 strängar: G – D – A – E):</strong> <em>”<strong>G</strong>ustav <strong>D</strong>rog <strong>A</strong>lltid <strong>E</strong>fter”</em>, exakt de fyra första stegen i kvintcirkeln, i rena kvinter uppåt!</li>
          <li><strong>Viola &amp; cello (4 strängar: C – G – D – A):</strong> <em>”<strong>C</strong>yklande <strong>G</strong>rodor <strong>D</strong>ansar <strong>A</strong>lltid”</em> (eller <em>”<strong>C</strong>lowner <strong>G</strong>ör <strong>D</strong>et <strong>A</strong>lltid”</em>, också rena kvinter uppåt från C).</li>
          <li><strong>Ukulele (4 strängar i C-stämning: G – C – E – A):</strong> <em>”<strong>G</strong>lada <strong>C</strong>lowner <strong>E</strong>fterlyser <strong>A</strong>por”</em>. De fyra lösa strängarna passar dessutom exakt på melodin <em>”My Dog Has Fleas”</em>! Undantaget från regeln: G-strängen är stämd högt, den mörkaste strängen är C.</li>
        </ul>

        <h3>4. Känn direkt igen intervall på hur låtar börjar</h3>
        <p>
          Den starkaste minnesregeln för örat är välkända melodier där just det intervall du söker finns i början. Tryck på ett intervall för att höra bron direkt:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (1 HT) &amp; stor sekund (2 HT)</strong>
              <span>• <strong>L. sekund:</strong> <em>Hajen (Jaws)</em> uppåt / <em>Für Elise</em> nedåt.<br>• <strong>St. sekund:</strong> <em>Broder Jakob</em> (ton 1→2) eller <em>Happy Birthday</em> (efter den upprepade tonen).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ l. 2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (3 HT) &amp; stor ters (4 HT)</strong>
              <span>• <strong>L. ters:</strong> <em>Greensleeves</em> uppåt / <em>gökens rop</em> eller <em>Hey Jude</em> nedåt.<br>• <strong>St. ters:</strong> <em>Oh When the Saints</em> eller <em>Morning Has Broken</em> (uppåt), <em>Summertime</em> (nedåt).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ st. 3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (5 HT) &amp; tritonus (6 HT)</strong>
              <span>• <strong>Kvart:</strong> <em>Bröllopsmarschen (”Here Comes the Bride”)</em> eller <em>Amazing Grace</em>.<br>• <strong>Tritonus (överst. 4 / förm. 5):</strong> <em>The Simpsons (”The Simp-sons”)</em> eller <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kvint (7 HT), sext (9 HT) &amp; oktav (12 HT)</strong>
              <span>• <strong>Kvint:</strong> <em>Star Wars (huvudtemat)</em> eller <em>Blinka lilla stjärna</em> (från ”Blinka” till ”lilla”).<br>• <strong>Stor sext (9 HT):</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav (12 HT):</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvint</button>
          </div>
        </div>

        <h3>5. Kyrkotonarter, treklanger &amp; rytmstavelser</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 kyrkotonarterna (modus) i rätt ordning</h5>
            <p>
              Härledda från de vita tangenterna <strong>C – D – E – F – G – A – B</strong>:<br> <strong><u>J</u>onisk – <u>D</u>orisk – <u>F</u>rygisk – <u>L</u>ydisk – <u>M</u>ixolydisk – <u>E</u>olisk – <u>L</u>okrisk</strong><br> Ramsa: <em>”<strong>J</strong>ag <strong>D</strong>ansar <strong>F</strong>aktiskt <strong>L</strong>ite <strong>M</strong>ed <strong>E</strong>n <strong>L</strong>ejoninna”</em>.<br> <strong>Lyssna efter karaktärstonen:</strong><br> • Dur + hög <strong>♯4</strong> (svävande) = <strong>lydisk</strong><br> • Dur + låg <strong>♭7</strong> (bluesig rock) = <strong>mixolydisk</strong><br> • Moll + ljus <strong>♮6</strong> = <strong>dorisk</strong><br> • Moll + mörk <strong>♭2</strong> (flamenco) = <strong>frygisk</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ord som rytmankare &amp; treklangsformeln</h5>
            <p>
              <strong>Säg rytmen i stället för att räkna:</strong><br> • Fjärdedel (♩): <em>”steg”</em> / <em>”te”</em><br> • Två åttondelar (♪♪): <em>”kaf-fe”</em> / <em>”sprin-ga”</em><br> • Åttondelstriol (3 på 1 slag): <em>”a-na-nas”</em> / <em>”jord-gub-be”</em><br> • Fyra sextondelar (4 på 1 slag): <em>”cho-klad-ka-ka”</em> / <em>”äp-pel-ka-ka”</em><br> <strong>Avstånd i treklanger (halvtoner):</strong><br> • <strong>Dur = 4 + 3</strong> (först stor ters, sedan liten ters)<br> • <strong>Moll = 3 + 4</strong> (först liten ters, sedan stor ters)<br> • <strong>Förminskad = 3 + 3</strong> • <strong>Överstigande = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Nashvillesystemet","subtitle":"Så transponerar ett helt studioband på några sekunder med siffror för skalstegen","tag":"Praktik & studio","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiopraktik &amp; harmonilära</span>
        <h2>Nashvillesystemet (Nashville Number System)</h2>
        <p class="article-lead">
          Tänk dig en inspelning: fem musiker hör en ny låt för allra första gången och skriver på tre minuter ner ett blad med siffror som <strong>1 – 5 – 6- – 4</strong>. När sångaren spontant ropar <em>”Vi testar en helton lägre!”</em> behöver ingen ändra en enda siffra. Just därför uppfanns <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Hur kom systemet till?</h3>
        <p>
          Systemet har sina rötter i <strong>Nashville i slutet av 1950-talet</strong>, runt den legendariska <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (slutet av 1950-talet):</strong> Som körsångare åt Elvis Presley och otaliga countrystjärnor mötte The Jordanaires varje dag nya sångare och tonarter som ändrades hela tiden. För att blixtsnabbt kunna anpassa fyrstämmiga sångarrangemang började Neal Matthews skriva harmonierna som enkla siffror för skalstegen i stället för fasta bokstäver.
          </li>
          <li>
            <strong>Charlie McCoy &amp; studiohantverket (1960-talet):</strong> Munspelsvirtuosen och multiinstrumentalisten <strong>Charlie McCoy</strong> tog över principen i början av 1960-talet och utvecklade den för hela kompgrupper (gitarr, bas, piano, pedal steel, trummor). På studioelitens tätt schemalagda tretimmarspass (gruppen kallades <em>Nashville A-Team</em>) skulle ofta tre till fyra låtar spelas in per tillfälle, utan färdiga partitur.
          </li>
          <li>
            <strong>Från hemlig kod till världsstandard:</strong> Eftersom ett enda sifferblad fungerar direkt i vilken tonart som helst har systemet för länge sedan erövrat inte bara countrystudior utan även pop-, rock-, gospel-, lovsångs- och liveband i hela världen.
          </li>
        </ul>

        <h3>2. Hur fungerar det?</h3>
        <p>
          Grundidén är förbluffande enkel: i stället för absoluta ackordnamn (som <em>G, C, D, Em</em>) skriver du <strong>steget i durskalan</strong> som en arabisk siffra från <strong>1 till 7</strong>. Högst upp på bladet står den önskade tonarten en enda gång (t.ex. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 – de tre durstegen (tonika, subdominant, dominant)</strong>
              <span>Har inget extra tecken i grundformen: i C-dur är de <strong>C (1)</strong>, <strong>F (4)</strong> och <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- – de tre mollstegen</strong>
              <span>Ett litet minus (<strong>-</strong>) eller <strong>m</strong> markerar moll: i C-dur alltså <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> och <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° – det förminskade steget (eller 5/7)</strong>
              <span>Det 7:e steget är av naturen förminskat (i C-dur: <strong>B°</strong>). I pop och country dyker i stället omvändningen <strong>5/7</strong> (G över bastonen B) upp extremt ofta!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Skillnaden mot romerska siffror (I – V – vi – IV)</h4>
          <p>
            Musikaliskt betyder <strong>I – V – vi – IV</strong> och <strong>1 – 5 – 6- – 4</strong> exakt samma sak. Romerska siffror kommer från klassisk harmonilära, men i den stressiga studion går arabiska siffror mycket snabbare att skriva för hand och är lätta att skilja åt på två meters avstånd (ingen blandar ihop <code>4</code> och <code>6-</code>, medan <code>iv</code> och <code>vi</code> ser lika ut i halvmörkret!).
          </p>
        </div>

        <h3>3. De viktigaste tecknen (studions kortskrift)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (eller m) = mollackord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Snedstreck = ackord över en annan baston</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Understruket = 2 ackord i en takt (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamant = slå an en gång &amp; låt klinga ut</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cirkel = förminskad treklang</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = tidigarelagd insats (synkop)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 siffra = 1 hel takt:</strong> Står det <code>1 4 5 1</code> får varje ackord en hel takt (oftast 4 slag).
          </li>
          <li>
            <strong>Understrykning = split bar (delad takt):</strong> Står två siffror understrukna tillsammans (<u>4 &nbsp; 5</u>) delar de på en takt (2 slag var).
          </li>
          <li>
            <strong>Mollåtar i studion:</strong> Många musiker i Nashville tänker utifrån den <em>parallella durskalan</em> även i mollåtar. En låt i a-moll står då ofta under ”Key: C” som <strong>6- – 4 – 1 – 5</strong>. Då går alla invanda siffermönster att använda direkt.
          </li>
        </ul>

        <h3>4. Typiska studiofärger &amp; slashackord</h3>
        <p>
          Utöver de 7 grundstegen möter du de här sex studioklassikerna i nästan varje modernt country-, pop- eller gospelblad (exempel i <strong>C-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) – första omvändningen med tersen i basen</strong>
              <span>Binder ihop <strong>1 → 1/3 → 4</strong> (C → C/E → F) med en härligt flytande baslinje (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) – förhållningen i gospel &amp; pop (9sus4-klang)</strong>
              <span>Låter varmt, svävande och elegant före slutackordet. Kännetecknet för tusentals ballader från 80- och 90-talet.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) – genomgångsbas (b)</strong>
              <span>Ersätter mycket ofta den förminskade 7° i studion och leder mjukt nedåt med den fallande basen <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) – rock- &amp; southernfärg</strong>
              <span>Lånad från mixolydisk (t.ex. <strong>1 – ♭7 – 4 – 1</strong> som i otaliga rockhymner).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) – mollsubdominanten</strong>
              <span>Ett kort byte <strong>4 → 4- → 1</strong> (F → Fm → C) trollar genast in vemodig filmkänsla i refrängen.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-dur i stället för Dm) – växeldominant till 5</strong>
              <span>Skrivs det 2:a steget utan minus, som durackord, drar det med full fart rakt in i <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Slå upp direkt i det interaktiva diagrammet</h4>
          <p>
            I <strong>Nashvilleverktyget</strong> kan du trycka på vilken som helst av de 12 tonarterna och lyssna på alla steg direkt. I den fristående <strong>Capoöversättaren</strong> räknar du om klingande tonart, band och ackordgrepp:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Öppna Nashvilleverktyget</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Öppna Capoöversättaren</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Varför kommer mina fel tillbaka?","subtitle":"Så tar Lauscher upp det du blandar ihop – och därför fungerar övning med pauser så bra","tag":"Lärande & metod","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lär dig med system</span>
        <h2>Dina fel är din personliga övningsplan</h2>
        <p class="article-lead">
          Kanske har du redan märkt det: om du nyss tog en liten sext för en stor dyker just den lilla sexten upp igen några uppgifter senare. Det är ingen slump. Lauscher minns vad du blandar ihop och tar tillbaka det tills det sitter, utan poäng, utan visning, helt i förbigående.
        </p>

        <h3>Vad som händer i bakgrunden</h3>
        <ul class="article-steps-list">
          <li><strong>Först en kort paus:</strong> Något du har blandat ihop kommer aldrig tillbaka direkt, utan tidigast 2–3 uppgifter senare. Då måste du verkligen känna igen det i stället för att bara minnas det senaste svaret.</li>
          <li><strong>Sedan med växande avstånd:</strong> Efter den första träffen väntar det 5–8 uppgifter, därefter 8–11. Varje avstånd är lite större, och just så vandrar kunskap in i långtidsminnet.</li>
          <li><strong>Tills det verkligen sitter:</strong> Först efter 2 träffar på första försöket räknas det som inlärt. Har du blandat ihop det flera gånger krävs 3.</li>
          <li><strong>Även motparten:</strong> Svaret du valde av misstag kommer också en gång. En förväxling har alltid två sidor, och du övar båda.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Så kan det se ut under en övningsomgång:</strong></div>
          <div>Uppgift 4: Du tar den lilla sexten för en stor. ✗</div>
          <div>Uppgift 7: Den lilla sexten kommer igen, den här gången rätt. ✓</div>
          <div>Uppgift 8: Som jämförelse hörs den stora sexten en gång.</div>
          <div>Uppgift 14: Den lilla sexten en gång till, rätt igen. ✓ Inlärt!</div>
        </div>

        <h3>Dag för dag: dina svaghetsvikter</h3>
        <p>
          Minnet för den pågående övningsomgången gäller bara så länge appen är öppen. För att det svåra inte bara ska försvinna efter en omstart sparar Lauscher dessutom små <strong>svaghetsvikter</strong>: varje fel höjer vikten, varje träff på första försöket sänker den. I det vanliga slumpurvalet kommer svåra kandidater därför upp till fyra gånger så ofta.
        </p>
        <p>
          Och eftersom framsteg är på riktigt bleknar vikterna av sig själva: efter fyra dagar räknas ett gammalt fel bara hälften så mycket. Det du har lärt dig glider alltså automatiskt tillbaka till det normala.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Där det fungerar</h5>
            <p>I alla övningar med fasta svar: intervall, ackord, kadenssteg, modus, solfège, notläsning, taktarter och frekvensband.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Där det medvetet inte används</h5>
            <p>I prov är allt rättvist slumpat, och i läget Bara lyssna bedöms ingenting. Vikterna finns bara lokalt på din enhet och följer med när du säkerhetskopierar din profil.</p>
          </div>
        </div>

        <h3>Varför det fungerar så bra</h3>
        <ul class="article-steps-list">
          <li><strong>Utspridd repetition:</strong> Redan Hermann Ebbinghaus beskrev glömskekurvan på 1800-talet. Sedan dess har minnesforskningen bekräftat det gång på gång: det vi repeterar med växande pauser minns vi mycket längre än det vi pluggar i ett svep.</li>
          <li><strong>Plocka fram i stället för att bara lyssna:</strong> Varje repetition är ett litet test. Att aktivt minnas stärker spåret i minnet mer än att bara höra igen.</li>
          <li><strong>Lyssna sedan vidare vid sidan av:</strong> De två fungerar troligen bäst tillsammans. Slå på ”Bara lyssna” efter övningen och låt samma klanger spela några minuter till medan du gör något annat.</li>
          <li><strong>Kontrast skärper örat:</strong> När du hör liknande klanger direkt mot varandra lär sig örat precis den skillnad som är viktig.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyssningstest: en typisk förväxling</h4>
          <p>Liten och stor sext skiljer sig bara med en halvton. Hör båda efter varandra och lyssna på färgen: mjuk och vemodig, eller öppen och strålande?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Liten sext</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Stor sext</button>
          </div>
        </div>

        <h3>Så får du ut mest</h3>
        <ul class="article-steps-list">
          <li><strong>Klicka inte bort fel:</strong> Använd A/B-knapparna för att jämföra efter ett felaktigt svar, och lyssna medvetet på båda klangerna.</li>
          <li><strong>Hellre kort och ofta:</strong> Flera korta pass utspridda över veckan passar perfekt ihop med de växande avstånden.</li>
          <li><strong>Lyssna i stället för att gissa:</strong> Ett ärligt fel hjälper mer än en lyckträff. Det visar precis var örat behöver mer näring.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Varför låter dorisk som Santana?","subtitle":"En enda ton gör skillnaden: så känner du igen kyrkotonarter på deras karaktärston","tag":"Modus & klangfärg","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hör modus</span>
        <h2>Sju färger av samma sju toner</h2>
        <p class="article-lead">
          Spela bara de vita tangenterna på pianot, en gång från C till C och en gång från D till D. Det är exakt samma toner, och ändå låter det ena som en barnvisa och det andra som Santanas <em>”Oye Como Va”</em>. Orsaken: med grundtonen flyttar hemmet, och därmed hamnar halvtonsstegen på andra ställen. Just det ger varje modus dess färg.
        </p>

        <h3>Knepet: jämför alltid med dur eller moll</h3>
        <p>
          Ingen kan höra sju skalor utantill. Tränade öron ställer i stället två frågor: <strong>Låter grundackordet som dur eller moll?</strong> Och sedan: <strong>Vilken enda ton avviker från vanlig dur eller moll?</strong> Den tonen kallas <strong>karaktärston</strong>, och den är hela personligheten i ett modus.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydisk = dur med ♯4</h5>
            <p>Den höjda kvarten får dur att tappa markkontakten: svävande, förundrad, filmisk. Typisk för John Williams filmmusik, temat till <em>Simpsons</em> och Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendel I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydisk = dur med ♭7</h5>
            <p>Den låga septiman gör dur jordig, avslappnad och rockig, utan den pådrivande ledtonen. Du hör den i <em>”Norwegian Wood”</em> och i otaliga rock- och folkriff.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendel I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorisk = moll med ♮6</h5>
            <p>Den stora sexten gör moll ljusare: cool, groovig, lite hoppfull. <em>”Oye Como Va”</em>, Miles Davis <em>”So What”</em> och <em>”Scarborough Fair”</em> lever av den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendel i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygisk = moll med ♭2</h5>
            <p>Den låga sekunden precis ovanför grundtonen låter mörk, spansk och hotfull. Flamenco och metalriff älskar den.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karaktärsvändning</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendel i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Grannarna med en enda skillnad</h3>
        <p>De flesta förväxlingar sker mellan två modus som bara skiljer sig i en enda ton. Hör paren direkt efter varandra, alltid från grundtonen C:</p>
        <p><strong>Jonisk ↔ lydisk:</strong> bara kvarten (F eller Fiss)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lydisk</button>
        </div>
        <p><strong>Jonisk ↔ mixolydisk:</strong> bara septiman (B eller Bess)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jonisk</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolydisk</button>
        </div>
        <p><strong>Eolisk ↔ dorisk:</strong> bara sexten (Ass eller A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dorisk</button>
        </div>
        <p><strong>Eolisk ↔ frygisk:</strong> bara sekunden (D eller Dess)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eolisk</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-frygisk</button>
        </div>

        <h3>Från ljust till mörkt</h3>
        <p>
          Sorterar du de sju modus efter hur många toner som är sänkta jämfört med lydisk får du en stege från den ljusaste till den mörkaste klangen: <strong>lydisk → jonisk → mixolydisk → dorisk → eolisk → frygisk → lokrisk</strong>. Varje steg åt höger sänker exakt en ton. Lokrisk ligger längst ner: med sin förminskade kvint saknar den ett stabilt grundackord och dyker nästan bara upp i metal och jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Till uppslagsdelen Modus →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tips för modusträningen</h4>
          <ul class="article-steps-list">
            <li><strong>Bestäm först dur eller moll:</strong> Tersen över grundtonen halverar genast urvalet.</li>
            <li><strong>Slå på grundtonsmattan:</strong> Över en liggande grundton hör du karaktärstonens friktion mycket tydligare.</li>
            <li><strong>Nynna med på grundtonen:</strong> Lägg märke till vilken ton som känns ”främmande men vacker”. Det är nästan alltid karaktärstonen.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Kropp, kant & luft","subtitle":"Så pratar ljudtekniker om frekvenser – och det här betyder banden i produktionsövningarna","tag":"Produktion och mixning","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Hör frekvenser</span>
        <h2>En karta från 20 Hz till 20 kHz</h2>
        <p class="article-lead">
          I studion säger knappt någon: ”3 dB mer vid 2,5 kHz, tack.” I stället heter det: ”Gitarren behöver mer kant”, ”Mixen är grötig” eller ”Ge rösten lite luft”. Bakom bilderna finns ganska exakta frekvensområden. Känner du dem förstår du mixtips direkt och placerar banden snabbare i produktionsträningen.
        </p>

        <p>
          Örat hör ungefär från 20 Hz till 20 kHz, och den övre gränsen sjunker med åldern. Eftersom vi inte uppfattar tonhöjder linjärt utan som förhållanden är varje fördubbling av frekvensen en oktav: 63 → 125 → 250 → 500 Hz är lika stora steg för örat, även om siffrorna hoppar allt längre.
        </p>

        <div class="article-highlight-box">
          <h4>Lyssningstest: tvärs genom spektrumet</h4>
          <p>En sinuston vandrar i stora steg från 63 Hz till 12 kHz. Allra längst ner och högst upp behöver du bra hörlurar, för mobilens högtalare återger knappt ytterligheterna. Börja svagt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinusvandring 63 Hz → 12 kHz</button>
        </div>

        <h3>Banden och deras smeknamn</h3>
        <p>Varje knapp spelar rosa brus, först neutralt och sedan med en kraftig höjning i det bandet, precis som i EQ-träningen. Lägg märke till vad som ändras och hitta ett eget ord för det.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Botten: grund &amp; tryck</h5>
            <p>Här finns bastrumma, bas och de mörka instrumentens grundtoner. Subbas känner du mer i kroppen än du hör den. För mycket: dånande och mullrande. För lite: tunt och kraftlöst.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lägre mellanregister: värme eller gröt</h5>
            <p>Nästan alla instrument har energi här, så området fylls snabbt på. Lite grann låter varmt och fylligt, för mycket grötigt eller som ur en kartong. Här sänker man oftast i en mix.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellanregister: kropp &amp; kärna</h5>
            <p>Centrum för gitarr, piano och röst. För mycket låter nasalt, plåtigt eller som en telefon, för lite ihåligt. Här avgörs om ett instrument går att känna igen.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Närvaro: kant &amp; tydlighet</h5>
            <p>Här är örat som känsligast. En liten höjning flyttar fram röst och gitarr och gör konsonanterna tydliga. För mycket blir snabbt hårt, aggressivt och tröttande.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Höjd: glans &amp; luft</h5>
            <p>Runt 6–8 kHz ligger s-ljud och cymbaler (för mycket: vasst och väsande), däröver briljansen och ”luften” som får en mix att låta öppen och exklusiv.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Varför ord i stället för siffror?</h3>
        <p>
          Siffror är exakta, ord beskriver vad du hör. Dessutom är varje frekvensangivelse egentligen ett område: en bred EQ (som på nivå 1 i EQ-träningen) verkar över nästan en oktav, en kirurgisk EQ (nivå 3) bara på en smal remsa. Ett ord som ”kant” betyder därför en trakt, inte en exakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Proffsknepet ”boost &amp; sweep”:</strong> Ljudtekniker höjer ett smalt band kraftigt och sveper långsamt genom spektrumet tills det störande blir starkt. Just där sänker de sedan. EQ-träningen övar upp det här lyssnandet.
        </div>

        <h3>Skydda öronen</h3>
        <p>
          Frekvensträning fungerar bäst på låg volym. Vid hög volym träder bas och diskant fram mer, och örat tröttnar snabbt. Ställ in volymen så att du fortfarande skulle kunna prata som vanligt samtidigt, och ta en paus efter 20–30 minuter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Till uppslagsdelen Produktion →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Varför är pianot ostämt med flit?","subtitle":"Ren och liksvävande stämning, det pythagoreiska kommat och vad ”Sweetened” betyder i stämapparaten","tag":"Stämning & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stämning &amp; akustik</span>
        <h2>En kompromiss du hör varje dag</h2>
        <p class="article-lead">
          Ett nystämt piano är strängt taget lite ostämt i nästan alla intervall, och det är helt med flit. Bara så går det att spela i alla 24 dur- och molltonarter på samma klaviatur. Bakom ligger ett räkneproblem som har sysselsatt musiker i över 2 000 år.
        </p>

        <h3>Rena intervall: enkla talförhållanden</h3>
        <p>
          När två toner klingar särskilt lugnt ihop står deras frekvenser i ett enkelt förhållande: oktav <strong>2 : 1</strong>, kvint <strong>3 : 2</strong>, stor ters <strong>5 : 4</strong>. Då passar övertonerna exakt på varandra, och ingenting svävar.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Till artikeln ”Konsonans &amp; dissonans” →</button>
        </div>

        <h3>Problemet: tolv kvinter går inte jämnt ut</h3>
        <p>
          Staplar du tolv rena kvinter på varandra (C – G – D – A – E – …) hamnar du på C igen, sju oktaver högre. Egentligen. I verkligheten är kvinttornet lite för högt: (3/2)¹² är ungefär 129,75, men sju oktaver är exakt 2⁷ = 128. Glappet på ungefär 23,5 cent, nästan en fjärdedels halvton, kallas det <strong>pythagoreiska kommat</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: kommat</h4>
          <p>Först vanligt C, sedan båda samtidigt: det C som kommer efter tolv rena kvinter (flyttat tillbaka till utgångsoktaven) tillsammans med originalet. Wobblandet är glappet som måste försvinna någonstans i systemet.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Originalets C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvinternas C + originalets C</button>
          </div>
        </div>

        <h3>Lösningen: alla halvtoner lika stora</h3>
        <p>Den <strong>liksvävande stämningen</strong> fördelar kommat rättvist på alla tolv kvinterna. Varje halvton är exakt lika stor (100 cent). Följderna:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinter:</strong> bara knappt 2 cent för små, i praktiken rena. Du hör på sin höjd en långsam svävning.</li>
          <li><strong>Stora terser:</strong> ungefär 14 cent för stora. Lyssnar du noga märker du ett snabbt flimmer i klangen.</li>
          <li><strong>I gengäld:</strong> Varje tonart låter lika bra, och du kan modulera och transponera utan gränser.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Lyssningstest: rent och liksvävande</h4>
          <p>Lyssna efter det snabba fladdret i den liksvävande tersen. I den rena tersen står klangen stilla. Hos kvinterna är skillnaden mycket mindre.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Ren stor ters (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Liksvävande stor ters</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Ren kvint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Liksvävande kvint</button>
          </div>
        </div>

        <h3>En titt i historien</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoreisk (medeltiden)</h5>
            <p>Rena kvinter men mycket vassa terser. Det passade en musik som framför allt byggde på kvinter och oktaver.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Medelton (renässansen &amp; tidig barock)</h5>
            <p>Rena stora terser men i gengäld en oanvändbar ”vargkvint”. Avlägsna tonarter lät falskt och undveks.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Väl tempererad &amp; liksvävande</h5>
            <p>Bachs <em>Das Wohltemperierte Klavier</em> (1722) visade att det går att spela i alla 24 tonarter, fortfarande med små skillnader i färg. Den helt liksvävande stämningen slog igenom på 1800-talet och är standard i dag.</p>
          </div>
        </div>

        <h3>Vad stämapparaten har med det att göra</h3>
        <ul class="article-steps-list">
          <li><strong>Liksvävande:</strong> standardinställningen. Varje sträng stäms till sin liksvävande tonhöjd.</li>
          <li><strong>Sweetened (gitarr, under ”Intonation”):</strong> Banden sitter liksvävande, men när du greppar drar strängspänningen och fingertrycket upp många toner lite. Därför stämmer Sweetened de flesta strängarna 0,5 till drygt 2 cent lägre, medan B-strängen är referens. Då låter öppna ackord i första läget rundare.</li>
          <li><strong>Railsback (piano, under ”Sträckning”):</strong> Pianosträngar är styva, och deras övertoner ligger lite för högt. Därför tänjer pianostämmare ut oktaverna: basen lägre, diskanten högre, vid ytterkanterna med upp till 30 cent. Kurvan har fått sitt namn efter fysikern O. L. Railsback.</li>
          <li><strong>Kammarton:</strong> 440 Hz för A är internationell standard. Många orkestrar stämmer lite högre, till 442 eller 443 Hz, och barockensembler ofta lägre, till 415 Hz. I stämapparaten ställer du in värdet med reglaget för A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Öppna stämapparaten →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Hör jazzvoicings","subtitle":"Hur tersen och septiman formar klangen och när kvinten spelar roll","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>Ett ackord, två lägen</h2>
        <p class="article-lead">En voicing är hur ackordets toner fördelas på stämmorna. Hör C7 två gånger. Grundtonen C ligger kvar i basen. Vilken ton flyttar uppåt?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tätt</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 spritt</button>
          <p>Tersen E hoppar upp en oktav. Nu ligger den lilla septiman under tersen. Den skrivs B♭ och kallas Bess på svenska.</p>
        </div>
        <h3>Vad du kan utelämna</h3>
        <p>Båda exemplen klarar sig utan kvinten G. Redan den stora tersen och den lilla septiman över C visar att det är C7. Höjer du septiman en halvton får du Cmaj7. Med den stora nonan D blir det Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 utan kvint</button>
        <h3>När en halvton avgör</h3>
        <p>I de två nästa klangerna är grundton, liten ters och liten septima desamma. Följ kvinten G mellan de andra tonerna. I det andra exemplet sjunker den en halvton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Först den förminskade kvinten gör det halvförminskade ackordet hörbart.</p>
        </div>
        <p>Öva även maj9, 7♭9 och 7♯9 under ”Ackord (samtidigt)” på nivå 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Hör ackordföljder i jazz","subtitle":"Från ii–V–I till turnarounds och tritonussubstitution","tag":"Jazzharmonik","render":() => `
      <div class="article-body">
        <h2>Två vägar till C-dur</h2>
        <p class="article-lead">Lyssna på basen. Börjar den på D eller F? Båda följderna leder via G7 tillbaka till tonikan Cmaj7. Här hör du följderna direkt. I övningen hörs först tonikan som orientering.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 står på andra steget. Förbindelsen ii7–V7–Imaj7 kallas kort ii–V–I. F från Dm7 ligger kvar i G7 och sjunker sedan en halvton till E. I det andra exemplet börjar basen på fjärde steget.</p>
        </div>
        <h3>I moll</h3>
        <p>Över D hör du nu F, Ass och C. Den förminskade kvinten Ass gör Dm7 till ett halvförminskat ackord (iiø7). Jämför det med Fm7 (iv7). G7 löses här upp till en enkel c-molltreklang.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>En turnaround leder tillbaka till början</h3>
        <p>Hör följden två gånger i rad. Det öppna slutet på G7 drar tillbaka till Cmaj7. I det andra exemplet stiger tersen i Am7 från C till Ciss. Då blir vi7 till mellandominanten A7 (VI7), som driver mot Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonussubstitution</h3>
        <p>Byt G7 mot Dess7 (♭II7). Grundtonerna G och Dess ligger en tritonus ifrån varandra. Tersen och septiman i G7, B och F, finns kvar i klangen. I Dess7 heter B nu Cess. Ters och septima byter roll. Basen går i två halvtonssteg från D via Dess till C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Dess7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfrasering och swing","subtitle":"Ackordtoner, kromatiska ledtoner, synkoper och raka eller swingade åttondelar","tag":"Jazz & melodi","render":() => `
      <div class="article-body">
        <h2>Ackordtoner och måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrar sällan planlöst genom skalan. Den siktar på hörbara ankarpunkter i ackordet, framför allt ters och septima. När ett motiv över Cmaj7 landar på den stora septiman B hör du direkt den typiska jazzfärgen.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv över Cmaj7 (målton B)</button>
          <p>Börja med att lyssna på den första tonen och kontrollera vilken ackordton frasen vilar på.</p>
        </div>
        <h3>Kromatiska närmandetoner och synkoper</h3>
        <p>För att nå en målton på ett mer spännande sätt lägger man ofta en skalfrämmande ton en halvton under eller över före den, till exempel Fiss före G eller Ess före E. Samtidigt sätter jazzfraser gärna accenter på lätta taktdelar (”och”-slagen) och binder dem över nästa slag. Sådana synkoper ger linjen framåtdrag.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkop och kromatisk närmandeton</button>
        <h3>Frasering över ii–V–I</h3>
        <p>I förbindelsen Dm7 – G7 – Cmaj7 växlar guide tones (ters och septima) i halvtonssteg: F (septiman i G7) faller direkt till E (tersen i Cmaj7). Följer du först ackorden i diktatet ger sig många måltoner nästan av sig själva.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rak fras över ii–V–I</button>
        <h3>Raka åttondelar och swing: samma notation, olika spel</h3>
        <p>I jazz noteras swingåttondelar nästan alltid som vanliga, raka åttondelar. Först när man spelar uppstår den typiska lång–kort-känslan inom samma slag. Pauser, bindebågar, taktstreck och kompet behåller sin fasta plats i takten.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samma fras: rakt</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samma fras: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Bara swingmelodin</button>
          <p><strong>Viktigt i praktiken:</strong> Förhållandet 2:1 som används här (som en triol av fjärdedel och åttondel) är en förenklad övningsvariant för gehörsträningen. I riktig jazz är swing inget stelt rutnät. Beroende på tempo, stil och uttryck blir den lättare, mer avslappnad eller skarpare. I diktatet noterar du samma skrivna åttondelar i båda fallen.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonik: Är Fiss samma sak som Gess?","subtitle":"En tangent, två namn: därför visar stavningen vart en ton vill","tag":"Harmonik & notation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonik &amp; notation</span>
        <h2>En tangent, två namn</h2>
        <p class="article-lead">
          Mellan F och G ligger en enda svart tangent på pianot. Ibland heter den Fiss, ibland Gess. Toner som låter likadant men skrivs olika kallas <strong>enharmoniskt lika</strong>. Byter du det ena namnet mot det andra gör du en <strong>enharmonisk förväxling</strong>.
        </p>

        <h3>De här tonerna delar tangent</h3>
        <ul class="article-steps-list">
          <li><strong>Svarta tangenter:</strong> Ciss = Dess, Diss = Ess, Fiss = Gess, Giss = Ass, Aiss = Bess (B♭). I äldre svenska noter kan samma ton heta B.</li>
          <li><strong>Vita tangenter:</strong> Eiss = F, Fess = E, Biss = C, Cess = B. Även de kan alltså ha förtecken.</li>
          <li><strong>Dubbla förtecken:</strong> Fississ (F med dubbelkors) = G, Bessess (B med dubbel-b) = A.</li>
        </ul>

        <h3>Varför ett namn inte räcker</h3>
        <p>
          Dur- och mollskalor använder varje stamton exakt en gång. Därför heter D-dur D – E – <strong>Fiss</strong> – G – A – B – Ciss. Med Gess skulle det finnas två olika G i skalan och inget F alls. I Dess-dur är det tvärtom: Dess – Ess – F – <strong>Gess</strong> – Ass – Bess – C. Där skulle Fiss störa ordningen.
        </p>
        <p>
          Samma sak gäller ackord. Treklanger byggs av terser, alltså av varannan stamton. c-moll skrivs C – Ess – G. C – Diss – G låter likadant på pianot men ser inte längre ut som en treklang.
        </p>

        <h3>Stavningen visar riktningen</h3>
        <p>
          Ett kors pekar ofta uppåt, ett b ofta nedåt: Giss strävar mot A, Ass mot G. Hör först tangenten ensam och sedan i två sammanhang.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: Giss eller Ass?</h4>
          <p>Mittenackordet innehåller samma tangent båda gångerna. I a-moll är den tersen i E7 och drar som ledton upp till A. I C-dur är den tersen i f-moll och sjunker ner till G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Bara tonen</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Som Giss: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Som Ass: C – Fm – C</button>
          </div>
        </div>
        <p>
          Även intervall byter namn på det sättet. F – Ass är en <strong>liten ters</strong>, F – Giss en <strong>överstigande sekund</strong>. Båda omfattar tre halvtoner. Örat avgör efter sammanhanget, och noterna skriver fast beslutet.
        </p>

        <h3>En tritonus, två mål</h3>
        <p>
          Extra spännande blir det med tritonus. Tangenterna B och F finns i G7 och, skrivna som Cess och F, även i Dess7. De båda ackorden delar alltså sin mest spänningsfyllda kärna och löses ändå upp i helt olika tonarter.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: samma spänning, två upplösningar</h4>
          <p>B – F är en förminskad kvint och drar ihop sig till C – E. Cess – F är en överstigande kvart och öppnar sig till Bess – Gess.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Bara tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Dess7 → Gess</button>
          </div>
        </div>
        <p>
          Tonsättare använder sådana dubbeltydigheter för att överraskande byta till avlägsna tonarter. Det kallas <strong>enharmonisk modulation</strong>. I jazz byter man gärna ut G7 direkt mot Dess7, <strong>tritonussubstitutionen</strong>.
        </p>

        <h3>Även tonarter har dubbelgångare</h3>
        <p>
          Fiss-dur (6 ♯) och Gess-dur (6 ♭) ligger på samma tangenter och möts längst ner i kvintcirkeln. Hos andra par vinner oftast stavningen med färre förtecken: Dess-dur (5 ♭) i stället för Ciss-dur (7 ♯), B-dur (5 ♯) i stället för Cess-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Till kvintcirkeln →</button>
        </div>

        <h3>Låter det verkligen alltid likadant?</h3>
        <p>
          På piano och keyboard ja, för den liksvävande stämningen gör alla halvtoner lika stora. I ren stämning inte: bygger du två rena stora terser uppåt från C hamnar du på ett Giss. Ass ligger en ren stor ters under det höga C och är ungefär 41 cent högre, alltså nästan en halv halvton.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: rent Giss mot rent Ass</h4>
          <p>Jämför först tonerna var för sig. Tillsammans skaver de tydligt.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Rent Giss</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Rent Ass</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Båda tillsammans</button>
          </div>
        </div>
        <p>
          Därför hade en del orglar och cembali under renässansen och barocken delade svarta tangenter. Den som sjunger eller spelar ett stråkinstrument anpassar än i dag tonhöjden efter sammanhanget. I melodier flyttar en ledton som Giss ofta till och med närmare sitt mål och hamnar högre än Ass.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Till artikeln om stämning →</button>
        </div>

        <h3>Så hittar du rätt stavning</h3>
        <ul class="article-steps-list">
          <li><strong>Kontrollera tonarten:</strong> Hör tonen till skalan gäller skalans förtecken.</li>
          <li><strong>Kontrollera ackordet:</strong> Skriv treklanger och septimackord så att de byggs upp av terser.</li>
          <li><strong>Kontrollera riktningen:</strong> Kromatiska genomgångar skrivs uppåt oftast med ♯ (F – Fiss – G) och nedåt oftast med ♭ (G – Gess – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Se förtecken i notsystemet →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Stämmer den här tabben?","subtitle":"Fem steg för att kontrollera med örat om siffrorna är rätt","tag":"Praktik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktik</span>
        <h2>Stämmer den här tabben?</h2>
        <p class="article-lead">Tabbar på nätet skrivs ofta av fans på gehör. En del är väldigt exakta, i andra står det fel siffror. Med fem steg tar du reda på om du kan lita på en tabb.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Vårt exempel</h4>
          <p>Så står riffet i tabben. När det spelas låter det annorlunda på ett ställe. Hittar du det innan du läser vidare?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i tabben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spelat</span></button>
          </div>
        </div>

        <h3>1. Ta reda på stämning och capo</h3>
        <p>Titta först i början av tabben. Där står oftast stämningen och på vilket band capot sitter. Låter allt hos dig <strong>lika mycket</strong> för högt eller för lågt är siffrorna troligen rätt, och det är bara capo eller stämning som saknas.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samma grepp, med och utan capo</h4>
          <p>Med capo på band 2 låter hela riffet en helton högre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Utan capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo på band 2</span></button>
          </div>
        </div>

        <h3>2. Jämför första tonen</h3>
        <p>Spela bara den första tonen och sjung efter. Lyssna sedan på början av inspelningen. Är det samma ton? Först när starten stämmer är det värt att gå vidare.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Första tonen</span></button>
        </div>

        <h3>3. Följ melodins väg</h3>
        <p>Nynna melodin och följ tabben med fingret. Går fingret till en ljusare sträng eller ett högre band går melodin oftast uppåt. Se upp vid strängbyten: band 5 på A-strängen låter precis som den lösa D-strängen.</p>

        <h3>4. Klappa med i rytmen</h3>
        <p>I många tabbar på nätet saknas rytmen. Klappa den till inspelningen och säg siffrorna samtidigt. Då märker du vilka toner som är korta.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samma siffror, annan rytm</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Vårt riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Annan rytm</span></button>
          </div>
        </div>

        <h3>5. Kontrollera misstänkta ställen ett i taget</h3>
        <p>Låter något skevt, spela bara den tonen och den före. Prova sedan ett band högre och ett lägre. Ofta är det bara ett band fel eller strängen bredvid.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Lösning</h4>
          <p>Den tredje tonen var fel: i tabben stod band 2 på A-strängen, men det är band 3 som spelas.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Som i tabben</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Spelat</span></button>
          </div>
        </div>

        <h3>Även ditt grepp får vara annorlunda</h3>
        <p>Samma ton finns ofta på flera ställen. Greppar någon i en video på ett annat ställe än i tabben kan ändå båda ha rätt. Det avgörande är vad du hör.</p>

        <div class="article-highlight-box">
          <h4>Tabbar är äldre än du tror</h4>
          <p>Redan för över 500 år sedan skrev lutspelare i tabulatur. 1507 kom de första tryckta lutböckerna ut i Venedig, av Francesco Spinacino. I Italien låg den ljusaste strängen då oftast <strong>underst</strong>. I Frankrike använde man <strong>bokstäver</strong> i stället för siffror: a för lös sträng, b för band 1. Spanjoren Luis de Milán skrev siffror 1536 och satte den ljusaste strängen överst, precis som i dag.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Kunskap: Tabulatur →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: från ackordblad till låt","subtitle":"Varför bas till vänster och treklang till höger ännu inte låter som låten","tag":"Pianopraktik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktik</span>
        <h2>Från ackordblad till låt</h2>
        <p class="article-lead">Du kan ackorden. Du spelar basen med vänster hand och treklangen med höger, och ändå låter det inte som låten. Det beror inte på dina grepp. På ackordbladet saknas det mesta av det du hör på inspelningen.</p>
        <p>Det som saknas är basens väg, tonernas läge, rytmen, inpassen (fills) och uppbyggnaden. Här läggs de till en efter en, lager för lager, alltid över samma fyra ackord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Båda gångerna står det C, G, Am, F på bladet</h4>
          <p>Lyssna först på båda versionerna. I bilden är varje rad en tangent, från hög till låg, och rutorna visar när den klingar. Tryck på ett ackord för att höra bara den takten.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på bladet</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i låten</span></button>
          </div>
        </div>
        <h3>1. Lyssna först: vem spelar vad?</h3>
        <p>På inspelningen spelar oftast ett helt band, och du har två händer. Härma därför inte allt, utan översätt det viktigaste.</p>
        <ul class="article-steps-list">
          <li><strong>Bas och bastrumma</strong> blir din vänsterhand.</li>
          <li><strong>Virveltrumma eller handklapp</strong> blir accenter i höger hand, oftast på 2 och 4.</li>
          <li><strong>Hi-hat eller gitarr</strong> blir svaga toner däremellan, ofta med tummen.</li>
          <li><strong>Stråkar och ljudmattor</strong> blir liggande toner och pedal.</li>
          <li><strong>Riffet som alla känner igen</strong> hamnar överst i höger hand.</li>
          <li><strong>Sången</strong> spelar du inte med i. Du lämnar plats åt den.</li>
        </ul>
        <p>Lyssna på refrängen tre gånger: en gång bara på basen, en gång bara på trummorna och en gång på det du själv skulle nynna med i. Välj ur det <strong>en basgång, en rytm och ett kännetecken</strong>. Mer behövs sällan.</p>
        <h3>2. Vänster hand: basen är på väg någonstans</h3>
        <p>Om du bara lägger grundtonen på 1 får du fyra ackord som står för sig själva. I en låt spelar basen en linje som binder ihop dem. Det finns tre sätt att göra det:</p>
        <ul class="article-steps-list">
          <li><strong>Ta över bastrummans rytm.</strong> Mycket vanligt är 1, ”2 och”, 3.</li>
          <li><strong>Gå stegvis i stället för att hoppa.</strong> Lägg tonen B (i äldre svensk notskrift H) i basen till G-ackordet, så går linjen C, B, A. På bladet skrivs det G/B.</li>
          <li><strong>Spela en förbindande ton strax före bytet.</strong> Här leder ett G från A till F och senare från F tillbaka till C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Från grundton till linje</h4>
          <p>Höger hand är oförändrad. Bara vänster hand ändras.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Bara grundtoner</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basgång</span></button>
          </div>
        </div>
        <h3>3. Höger hand: klang i stället för treklang</h3>
        <p>I poplåtar hör du den rena treklangen mer sällan än bladet antyder. Tre saker gör skillnaden:</p>
        <ul class="article-steps-list">
          <li><strong>En ton ligger kvar.</strong> Här passar G till alla fyra ackorden. Am blir då Am7, och utan sin ters A låter F öppet och brett (Fsus2).</li>
          <li><strong>Dubblerade toner tas bort.</strong> Ligger B redan i basen behöver du inte spela det igen i höger hand.</li>
          <li><strong>Den översta tonen betyder mest.</strong> Den hörs som en liten melodi, här C, D, C, C. Skaver den mot sången, leta upp ett annat läge.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Treklang eller öppen klang?</h4>
          <p>Basgången är densamma. I höger hand rör sig bara det som måste röra sig.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Treklanger</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Öppen klang</span></button>
          </div>
        </div>
        <h3>4. Båda händerna spelar ett och samma groove</h3>
        <p>Det är ofta här det tar emot mest. Många övar höger och vänster hand var för sig och sätter sedan ihop dem. Men groovet uppstår först <strong>mellan</strong> händerna. Dela därför upp höger hand: de övre tonerna kommer på slagen, och tummen spelar svagt däremellan. Tillsammans med basen ger det jämna åttondelar, som på en hi-hat.</p>
        <p>Knacka det först på bordet och säg: ”båda, tumme, topp, båda, båda, tumme, topp, tumme”. Lägg till tangenterna först när det flyter.</p>
        <div class="article-highlight-box comping-example">
          <h4>Uthållet eller med groove?</h4>
          <p>Samma toner, bara annorlunda fördelade över takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Uthållna ackord</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Ackordet kommer tidigare än du tror</h3>
        <p>I många poplåtar byts ackordet inte på 1, utan redan på ”4 och”. Basen kommer ändå på 1. Den lilla förskjutningen driver musiken framåt, och utan den kan en låt lätt låta stel. I bilden visar den streckade ramen en ton som fortfarande ligger kvar från takten före.</p>
        <div class="article-highlight-box comping-example">
          <h4>På 1 eller tidigare?</h4>
          <p>Lyssna på övergången mellan takterna. Öva det tidiga bytet på ett enda ställe först, till exempel före F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Byte på 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Tidigt byte</span></button>
          </div>
        </div>
        <h3>6. Spela i luckorna</h3>
        <p>När ingen sjunger får pianot svara. Tre till fem toner räcker, och den sista leder till nästa ackord. I C-dur passar <strong>C, D, E, G och A</strong> över alla fyra ackorden. Har låten ett känt riff, använd det i stället för ett eget inpass. Det avslöjar vilken låt det är snabbare än något vackert ackord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Den fjärde takten svarar</h4>
          <p>Bilden visar takten med inpasset.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Utan inpass</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Med inpass</span></button>
          </div>
        </div>
        <h3>7. Vers och refräng är inte likadana</h3>
        <p>Ofta återkommer samma få ackord genom hela låten. Att det ändå händer något beror på fyra reglage: hur många toner, hur högt upp de ligger, hur starkt du spelar och hur rörlig basen är.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffet eller bara de övre tonerna.</li>
          <li><strong>Vers:</strong> långa bastoner, få toner, gott om plats för texten.</li>
          <li><strong>Före refrängen:</strong> groovet sätter i gång och blir starkare. Eller så lämnar du ett slag tyst.</li>
          <li><strong>Refräng:</strong> oktaver i vänster hand (enstaka bastoner om handen är liten), fulla ackord i höger, accenter på 2 och 4.</li>
          <li><strong>Sista versen eller sticket:</strong> nästan ingenting en gång till. Då får den sista refrängen effekt.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fyra takter vers, fyra takter refräng</h4>
          <p>Båda delarna har samma ackord och samma tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Vers, sedan refräng</span></button>
          </div>
        </div>
        <h3>8. Vilken typ är din låt?</h3>
        <p>Alla låtar gungar inte i åttondelar. Behåll basgången och läget och byt bara rytm. Låtarna som nämns står för ett sätt att spela. Exemplen är egna små mönster.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brutna sextondelar</h4>
          <p>Du hör ett jämnt porlande, som i ”Someone Like You” med Adele. Höger hand växlar mellan nederst, överst, mitten, överst över en lång baston. Bara den första tonen i varje fyrgrupp betonas.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brutna sextondelar</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, två</h4>
          <p>Du hör ett kretsande mönster som drar mot pulsen, som i ”Clocks” med Coldplay. Dela upp åtta åttondelar i 3 + 3 + 2 och betona den översta tonen varje gång. Foten fortsätter att stampa jämna fjärdedelar.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, två</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballad i sex åttondelar</h4>
          <p>Du kan räkna ”1 2 3 4 5 6” och gungar på 1 och 4, som i ”Hallelujah” av Leonard Cohen. Basen kommer på 1 och 4, och höger hand går uppåt genom ackordet och ner igen.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballad i sex åttondelar</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitarrlåt</h4>
          <p>I originalet är det mest en gitarr som spelar. Överför gitarrens kompmönster i stället för att hålla ut treklanger. Mycket vanligt är ”ner, ner upp, upp ner upp”: höger hand på 1, 2, ”2 och”, ”3 och”, 4, ”4 och”. På 3 saknas slaget, så där rycker vänster hand in.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitarrlåt</span></button>
          </div>
        </div>
        <h3>Så tar du dig an en ny låt</h3>
        <ol class="article-steps-list">
          <li><strong>Lyssna:</strong> på refrängen tre gånger, som ovan. Anteckna på bladet var basen spelar och om ackordet byts på 1 eller tidigare.</li>
          <li><strong>Bas:</strong> spela bara basgången och nynna melodin till.</li>
          <li><strong>Läge:</strong> leta upp tonen som kan ligga kvar och skriv upp de översta tonerna.</li>
          <li><strong>Groove:</strong> öva det runt, runt med bara två ackord, långsamt, tills du kan prata samtidigt.</li>
          <li><strong>Låt:</strong> spela igenom allt i ett svep. Tunna sedan ut versen och lägg till riff och inpass sist.</li>
        </ol>
        <h3>När det kör ihop sig</h3>
        <ul class="article-steps-list">
          <li><strong>Det är för mycket på en gång:</strong> ta bort lager i den här ordningen: inpass, tidiga byten, tumme. Basen är kvar.</li>
          <li><strong>Groovet hakar upp sig vid bytet:</strong> öva bara skarven, alltså sista slaget i en takt och första slaget i nästa.</li>
          <li><strong>Det låter stelt:</strong> kontrollera styrkan. Basen och de övre tonerna bär klangen, och tummen hörs knappt.</li>
          <li><strong>Det låter grötigt:</strong> lyft pedalen vid varje ny baston och tryck ner den igen direkt efteråt. Och spela enstaka toner, kvinter eller oktaver i vänster hands låga läge i stället för täta treklanger.</li>
          <li><strong>Allt rasar när du sjunger:</strong> gå tillbaka ett lager tills båda fungerar tillsammans.</li>
          <li><strong>Ingen sjunger:</strong> spela melodin överst i höger hand, med en eller två ackordtoner under på slagen. Tonerna däremellan tar vänster hand över.</li>
          <li><strong>Det låter ändå fel:</strong> lita mer på ditt öra än på bladet. Ackordblad från internet utelämnar ofta bastoner och snabba byten.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Verktyg: Klaviatur →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Kunskap: Sjunga och spela →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: Fenomenet med de fyra ackorden →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Varför får vi en öronmask?","subtitle":"Hur upprepning, förväntan och musikaliskt minne får en melodi att snurra i huvudet","tag":"Lyssning & minne","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lyssning &amp; minne</span>
        <h2>En oändlig loop som din hjärna bygger själv</h2>
        <p class="article-lead">
          Du hör några takter av en låt i förbifarten – och timmar senare snurrar just den raden fortfarande i huvudet. Inom musikpsykologin kallas det <strong>ofrivilliga musikaliska minnesbilder</strong>, och i vardagen helt enkelt en <strong>öronmask</strong>. Att en melodi biter sig fast så är inget fel i systemet, utan ett samspel mellan <strong>upprepning</strong>, <strong>förväntan</strong> och <strong>musikaliskt minne</strong>.
        </p>

        <h3>1. Upprepning: varför hjärnan gillar mönster</h3>
        <p>
          En öronmask är nästan aldrig en hel låt, utan ett kompakt utdrag – oftast en refräng eller ett kort motiv på två till fyra takter. Sådana små byggstenar ryms lätt i arbetsminnet och kan spelas upp om och om igen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kort, sångbar kontur:</strong> typiska öronmaskar rör sig mest i små, lättsjungna steg och språng (sekunder och terser). Örat följer linjen lika ledigt som en talad mening.</li>
          <li><strong>En enda tydlig krok:</strong> för slätt blir snabbt tråkigt, för hoppigt är svårt att minnas. En melodi fastnar bäst när en lugn stegvis linje får <em>ett</em> tydligt språng eller en liten rytmisk förskjutning.</li>
          <li><strong>Upprepning med en lätt vändning:</strong> när samma motiv kommer tillbaka direkt – lite förskjutet eller med en ny slutton – känns det genast välbekant utan att tappa spänning.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lyssna och jämför: vad fastnar lättast?</h4>
          <p>Båda exemplen har samma tonart och samma tempo. Det första bygger på ett återkommande motiv med ett tydligt språng uppåt; det andra vandrar med vida språng utan upprepning:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Medryckande loop (motiv + krok)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: utan upprepning</button>
          </div>
        </div>

        <h3>2. Förväntan: suget i en öppen loop</h3>
        <p>
          Din hjärna lyssnar aldrig bara passivt på musik – den gissar hela tiden ett steg framåt. Den väntar på nästa pulsslag, nästa skalsteg och framför allt den harmoniska upplösningen tillbaka till grundtonen (<strong>tonikan</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Det ofullbordade ligger kvar:</strong> stannar en välbekant fras på ett spänt skalsteg – som dominanten eller ledtonen – märker örat att vilan saknas. Ungefär som vid <strong>Zeigarnik-effekten</strong> för oavslutade uppgifter håller hjärnan öppna musikaliska tankar mer vakna än tydligt avslutade.</li>
          <li><strong>Byggd för att rulla vidare:</strong> många poprefränger och 4-ackordsloopar landar aldrig riktigt på en lugn sluttonika, utan leder harmoniskt och rytmiskt rakt tillbaka till första takten. Slutet förbereder början – en färdig evighetsloop.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Känn suget: öppet eller i mål?</h4>
          <p>Lyssna först på den öppna versionen: den stannar på ledtonen <strong>B</strong> över dominanten, så att huvudet nästan fyller i det saknade <strong>C</strong>-et självt. Lyssna sedan på samma fras med ett lugnt slut:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Öppet slut (drar vidare)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Slutet slut (kommer till ro)</button>
          </div>
        </div>

        <h3>3. Musikaliskt minne: den inre lyssningsloopen</h3>
        <p>
          Att du kan höra en melodi i huvudet utan högtalare beror på den <strong>fonologiska loopen</strong> i arbetsminnet. Det är samma korta minnesyta som hjälper dig att hålla kvar ett telefonnummer genom att upprepa det tyst – bara att den här lagrar tonhöjder, klangfärger och rytm.
        </p>
        <p>
          Lyssning och rörelse samarbetar tätt: även när du bara sjunger tyst i tanken aktiveras motoriska områden för röst, andning och puls. När en melodi väl har satt sig i långtidsminnet dyker den lätt upp när uppmärksamheten går på tomgång – när du borstar tänderna, promenerar, duschar eller ska sova.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Vanliga utlösare i vardagen</h5>
            <p>Ett enstaka ord ur låttexten, en liknande rytm som fotsteg eller blinkers, en bekant plats eller helt enkelt en lugn rutin utan mycket tankearbete.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Din fördel i gehörsträningen</h5>
            <p>Just den här inre loopen gör <strong>audiation</strong> möjlig – att höra intervall, skalsteg och melodier tyst i huvudet. Får du öronmaskar har du redan ett mycket vaket musikaliskt minne.</p>
          </div>
        </div>

        <h3>4. Använd öronmasken – och släpp den igen</h3>
        <p>
          I stället för att reta dig på en envis melodi kan du göra den till en liten lyssningsövning: vilket språng skapar kroken? Slutar frasen öppet eller faller den lugnt ned på tonikan? Ofta räcker det med det nyfikna lyssnandet för att lösa upp loopen.
        </p>
        <p>
          Om melodin ändå inte vill släppa hjälper ofta fyra enkla knep:
        </p>
        <ul class="article-steps-list">
          <li><strong>Lyssna till ett riktigt slut:</strong> ge hjärnan upplösningen den väntar på. När låten får sluta rent stänger sig ofta den öppna förväntningen av sig själv.</li>
          <li><strong>Ge arbetsminnet en annan uppgift:</strong> en kort ordgåta, högläsning eller lite huvudräkning använder samma inre loop och knuffar mjukt bort melodin.</li>
          <li><strong>Spela en kort, tydligt avslutad melodi:</strong> ett enkelt motiv med en klar slutkadens kan skriva över det fastnade klippet.</li>
          <li><strong>Tvinga inte bort den:</strong> försöker du hårt att <em>inte</em> tänka på låten kollar du hela tiden om den är kvar – och startar loopen på nytt varje gång.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Till melodiguiden →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikel: Magnetism i örat →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikel: Varför kommer mina fel tillbaka? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Varför låter dur ibland sorgligt?","subtitle":"Fyra ackord, tre versioner. Hur påverkar tempo och melodi stämningen?","tag":"Dur och känslor","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Lyssningsexperiment</span>
        <h2>Återseende eller avsked?</h2>
        <p class="article-lead">Två personer vinkar till varandra på perrongen. Rullar tåget in eller är det på väg bort? Lyssna på båda versionerna. Vilken tycker du passar till vilken scen?</p>

        <div class="article-highlight-box">
          <h3>Vad förändras andra gången?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Snabbt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Långsamt</button>
          </div>
        </div>

        <p>I båda versionerna hör du <strong>C-dur, F-dur, G-dur och C-dur igen</strong>. Till och med de högsta tonerna stiger på precis samma sätt. Men i B tar det två och en halv gång så lång tid innan nästa ackord kommer. Sjung med i den högsta tonen i varje ackord. Känner du vid det tredje ackordet hur länge du väntar på den sista tonen?</p>

        <h3>Vad säger ordet ”dur”?</h3>
        <p>Spela C, E och G samtidigt så hör du en treklang i C-dur. E ligger en stor ters över C. Det är så du känner igen dur här. Om musiken känns glad, lugn eller vemodig beror också på <strong>hur tonerna rör sig</strong>.</p>

        <div class="article-highlight-box">
          <h3>Följ den högsta tonen</h3>
          <p>Jämför B och C. Båda går lika långsamt. Nynna först med i den ena stämman och sedan i den andra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Uppåt</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Nedåt</button>
          </div>
        </div>

        <p>I B stiger överstämman steg för steg till grundtonen <strong>(G – A – B – C)</strong>. I C sjunker den <strong>(C – A – G – E)</strong>. Alla andra stämmor är oförändrade. Den fallande linjen kan låta som en suck. Kanske hör du också en känsla av lättnad.</p>
        <p>Prova med din egen röst. Säg ”Vi ses” två gånger, först snabbt med stigande tonfall och sedan långsamt med fallande tonfall. Andra gången kanske du redan hör lite av avskedets vemod. Sådana välbekanta tonfall kan vi också höra i en melodi.</p>
        <h3>Tillbaka på perrongen</h3>
        <p>Spela C igen och föreställ dig att den du väntat på äntligen kliver av tåget. Lyssna sedan på samma version medan du ser framför dig hur tåget åker iväg. Ändras ditt intryck? Berättelsen du har i huvudet påverkar också vad du känner.</p>
        <p><strong>Nästa gång du hör en låt,</strong> börja med att beskriva stämningen. Lyssna sedan på tempot och sjung med i melodin. Först därefter tar du reda på om slutackordet är dur eller moll. Så kan du skilja på de två sakerna, även när ett avsked går i dur.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Tonen som inte finns där","subtitle":"Vad hör du när Lauschebär tar bort den lägsta tonen?","tag":"Psykoakustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Kan du fortsätta nynna på samma ton?</h2>
        <p class="article-lead">Lauschebär har blandat fem rena toner till en enda klang. Andra gången tar han bort den lägsta. Lyssna på måttlig volym. Använd gärna hörlurar.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Lyssna först, nynna sedan</h3>
          <p>Lyssna på klang 1 och nynna på tonen som dröjer sig kvar i örat. Spela nu klang 2. Behöver du gå upp i tonhöjd?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Klang 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2</button>
          </div>
        </div>

        <p>Kanske låter den andra klangen tunnare eller ljusare, men du kan fortsätta nynna på samma tonhöjd. Då är det framför allt <strong>klangfärgen</strong> som förändras för dig. Om du hör flera höga toner var för sig kan du lyssna på den låga tonen ensam och sedan jämföra igen.</p>

        <h3>Vilken ton saknas?</h3>
        <p>Den lägsta tonen i klang 1 svänger 220 gånger i sekunden. Det är <strong>grundtonen</strong>, ett A på 220 Hz. Ovanför den finns fyra <strong>övertoner</strong> på 440, 660, 880 och 1100 Hz. I klang 2 spelar Lauschebär bara de fyra.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Plocka isär klang 2</h3>
          <p>Lyssna först på tonen som saknas. Lägg märke till hur höga de fyra övertonerna låter var för sig. Hör du det låga A:et igen när alla fyra klingar tillsammans?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Bara 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Övertoner en i taget</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Övertoner tillsammans</button>
          </div>
        </div>

        <h3>Varifrån kommer det låga A:et?</h3>
        <p>Föreställ dig fyra hjul med en röd prick på kanten av varje hjul. Alla prickar börjar högst upp. Medan det första hjulet snurrar två varv snurrar de andra exakt tre, fyra och fem varv. Nu är alla prickar högst upp igen.</p>
        <p>De fyra övertonerna svänger två, tre, fyra och fem gånger så snabbt som den grundton som saknas. Mönstret de bildar tillsammans upprepas <strong>220 gånger i sekunden</strong>. Du kan uppfatta en tonhöjd på 220 Hz trots att appen inte spelar någon sinuston med den frekvensen. Fenomenet kallas <strong>den saknade grundtonen</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Är A:et lika lågt nu?</h3>
          <p>Jämför klang 2 och 3. Den lägsta tonen som spelas är fortfarande 440 Hz. Talen under strecken visar frekvenserna i hertz. Streckade linjer visar var toner saknas.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Klang 2 · Fyra övertoner
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Klang 3 · Bara 440 och 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Tar du bort 660 och 1100 Hz återstår två hjul. När det ena har snurrat ett varv har det andra snurrat två. Prickarna är tillbaka högst upp på halva tiden. Nu upprepas mönstret 440 gånger i sekunden. Om du hörde det låga A:et förut kanske du hör ett språng <strong>en oktav uppåt</strong>.</p>
        <h3>Basen från mobilens högtalare</h3>
        <p>Du kanske har märkt det med en liten högtalare. Den återger knappt de lägsta tonerna i en basgång, men ändå kan du nynna med. Ofta räcker övertonerna för att du ska kunna följa basgången.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Varför känner jag inte igen intervall i låtar?","subtitle":"Hitta en stor ters i en melodi och sjung tonen som saknas.","tag":"Intervall i låtar","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Var finns språnget?</h2>
        <p class="article-lead">Två toner, en stund att tänka och du vet svaret. I en låt har melodin redan hunnit tre toner längre medan du fortfarande funderar. Prova vad som hjälper dig att hitta tillbaka till rätt ställe.</p>

        <div class="article-highlight-box">
          <h3>Först för sig, sedan mitt i melodin</h3>
          <p>Lyssna på de två flöjttonerna och härma dem genom att nynna. Från C upp till E är det fyra halvtoner, en <strong>stor ters</strong>. Spela nu melodin med piano. Lyft ett finger när du hör flöjten göra samma språng.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Bara C och E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flöjt med piano</button>
          </div>
        </div>

        <h3>Vad gör det svårare?</h3>
        <p>I övningen vet du redan vilka två toner du ska jämföra. I en låt behöver du först <strong>följa en stämma</strong> och <strong>välja två toner som följer direkt på varandra</strong> i den stämman. Om du växlar från en låg pianoton till flöjten hör du ett helt annat intervall.</p>
        <p>Rytmen spelar också in. Först hade du tid att nynna på C:et. I melodin kommer E:et bara en kvarts sekund efter C:et. Det långa E:et är mycket lättare att lägga märke till. Börja där.</p>

        <div class="article-highlight-box">
          <h3>Gå en ton tillbaka från den långa tonen</h3>
          <p>Lyssna på flöjten utan piano. Sjung med i det långa E:et i mitten. Lyssna igen och ta med den korta tonen precis före.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Enbart flöjt</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Flöjten spelar E – D – <strong>C – E</strong> – F – D – C. Den tredje och fjärde tonen bildar den stora ters du letar efter.</p>
        </div>

        <h3>Hör du redan nästa ton?</h3>
        <p>Nu stannar flöjten efter C:et. Föreställ dig hur nästa ton låter och sjung den på ”la”. Spela sedan hela frasen och sjung med flöjten till pianots ackompanjemang.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Till och med C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Kolla med piano</button>
        </div>

        <h3>Hur kan en bekant låt hjälpa?</h3>
        <p>Början av en låt kan hjälpa dig att sätta namn på en ters. Men kanske känner du bara igen språnget när rytmen och de följande tonerna också stämmer med låten. Sjung bara språngets två toner. Stanna efter den andra. Sjung dem snabbt, sedan långsamt och till sist från en annan startton.</p>

        <div class="article-highlight-box">
          <h3>Lyssningstest med ny startton</h3>
          <p>Båda melodierna börjar med G och F. Lyssna efter språnget från <strong>andra till tredje tonen</strong>. I vilken melodi går flöjten upp en stor ters från F?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodi A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodi B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Svar på lyssningstestet</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodi B.</strong> Från F till A är det fyra halvtoner, precis som från C till E. I melodi A går flöjten från F till Ass, bara tre halvtoner upp. Det är en liten ters. Sjung med i F:et i båda exemplen och lägg märke till hur långt upp du behöver gå sedan.</p>
            </div>
          </details>
        </div>

        <h3>Nästa gång du hör en låt</h3>
        <p>Leta upp en lång ton i refrängen. Spola tillbaka några sekunder. Sjung bara tonen precis före och sedan den långa tonen. Upprepa de två tonerna på ”la” utan texten. Nu har du gjort en egen intervallövning av låten.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Var är ettan?","subtitle":"Hoppa in mitt i groovet och hitta början på takten.","tag":"Puls och takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Foten går redan i takt. När säger du ”ett”?</h2>
        <p class="article-lead">Du slår på radion. Bandet spelar redan och efter några sekunder stampar du takten. Försök nu säga ”ett” i rätt ögonblick. Vad avslöjar att en ny takt börjar?</p>
        <div class="article-highlight-box">
          <h3>Börja mitt i takten</h3>
          <p>Följ hi-hatens ljusa, jämna slag med foten. Håll foten i gång och slå med handen bara där du tror att ettan ligger. På fyra slag med foten går det ett slag med handen.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Spela</span></button>
          <p>Börjar klippet på ett, två, tre eller fyra? Lyssna gärna en gång till innan du kollar.</p>
        </div>

        <h3>Vad instrumenten berättar</h3>
        <p>Här ger <strong>hi-haten</strong> dig pulsen. Slagen kommer med jämna mellanrum. I <strong>4/4-takt</strong> grupperar du slagen fyra och fyra. Första slaget i varje grupp är ettan.</p>
        <p>Ljudet från <strong>virveltrumman</strong> liknar en kraftig handklapp. I det här groovet hörs den på två och fyra. Säg omväxlande ”två” och ”fyra” vid varje klapp. Byter du plats på dem stämmer det fortfarande med virveltrumman.</p>
        <p>Lyssna nu på den djupa <strong>bastrumman</strong>. Den växlar mellan ett ensamt slag och två täta slag. Vilket av dem sammanfaller med pianot?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kolla groove A och räkna med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du kommer in på <strong>tvåan</strong>. Räkna ”två – tre och – fyra – <strong>ett</strong>”. Det andra djupa slaget kommer på ”och”. Håll samma tempo med foten. Först på fjärde slaget med foten hör du pianot tillsammans med bastrummans enkelslag.</p>
            <p>Nu markerar ett ljust slag på ett träblock varje etta. Siffrorna visar var i takten du är.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Räkna med i groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spela</span></button>
          </div>
        </details>

        <h3>Måste ettan låta starkast?</h3>
        <p>Nej. Ettan är en plats i takten. Bandet kan spela svagt där eller till och med lägga in en paus. Räkna ”ett, två, tre, fyra” högt. Nästa varv tänker du ”ett” tyst och börjar räkna högt igen på ”två”. Foten håller platsen åt ettan.</p>

        <div class="article-highlight-box">
          <h3>Prova utan bastrumma på ettan</h3>
          <p>Det andra klippet börjar på ett annat ställe. Bastrumman spelar nu bara dubbelslaget. Slå med handen på ettan igen. På vilket slag börjar klippet?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Spela</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kolla groove B och räkna med</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dubbelslaget avslöjar <strong>trean</strong>. Räkna ”tre och – fyra – <strong>ett</strong>”. Pianot kommer in redan vid tredje slaget med foten. Där börjar den nya takten fast bastrumman är tyst.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Räkna med i groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Spela</span></button>
          </div>
        </details>

        <h3>Och i nästa låt?</h3>
        <p>Följ pulsen med foten utan att räkna först. Lyssna efter när ett basmönster börjar om eller ett ackord byts. Prova att lägga ettan där och räkna vidare några takter. Stämmer det nästa varv också? Om du bara hör en jämn puls kan flera sätt att räkna passa. Vänta tills en ny stämma kommer in.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Hur hittar du tonarten på gehör?","subtitle":"Nynna grundtonen och hör skillnad på dur och moll","tag":"Hitta tonarten","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Lyssningsövning</span>
        <h2>Hur skulle du avsluta melodin?</h2>
        <p class="article-lead">Flöjten och pianot tystnar strax före slutet. Nynna den ton som du vill att stycket ska sluta på. Snart kan du sätta namn på den.</p>

        <div class="article-highlight-box">
          <h3>Jämför din ton</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodi utan slut</button>
          </div>
          <p>Fortsätt nynna och spela en ton i taget. Vilken stämmer med din? En oktav högre eller lägre går lika bra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>På vilken ton hittar du vila?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flöjten stannar på E. Fortsatte du nynna på E? Prova att gå ner en helton till <strong>D</strong>. Hör hur spänningen i pianostämman släpper. D är <strong>grundtonen</strong> i den här tonarten.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Kontrollera med slutet</button>
            </div>
          </details>
        </div>

        <h3>Dur eller moll?</h3>
        <p>Nynna samma grundton till båda sluten. Flöjten landar på D båda gångerna. Lyssna efter den högsta pianotonen i sista ackordet.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ D-moll</button>
        </div>
        <p>Du hör ett Fiss redan i början. I slutet i <strong>D-dur</strong> kommer det tillbaka. I det andra slutet är det bara Fiss som sänks en halvton till F. Den stora tersen över D blir en liten ters. Slutackordet skiftar färg medan du nynnar samma ton.</p>

        <div class="article-highlight-box">
          <h3>Försök igen utan ledtrådar</h3>
          <p>Flöjten börjar på E. Var vill du landa? Nynna din slutton och leta upp den på ett instrument. Lyssna på det första pianoackordet igen. Låter det som dur eller moll?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Andra melodin</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Visa tonarten</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Från flöjtens sista ton Giss går du upp en halvton till <strong>A</strong>. Pianot återvänder till första ackordet. A, C och E bildar <strong>A-moll</strong>. För att få A-dur behöver du höja C till Ciss.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Nynna med på A</button>
            </div>
          </details>
        </div>

        <h3>Prova med en låt</h3>
        <p>Pausa strax innan en rad i refrängen tar slut. Nynna den ton du skulle avsluta raden på. Leta upp den på pianot, tangent för tangent. Du behöver inget absolut gehör. Spela en durtreklang och en molltreklang med den grundtonen och jämför dem med stället där refrängen kommer till ro.</p>
        <p>Prova på ett annat ställe i låten. En melodi kan också sluta på tersen eller kvinten. Till och med om du känner till alla toner kan du vara osäker. C-dur och naturlig A-moll har samma sju toner. Vilken vill du hela tiden tillbaka till, C eller A?</p>
        <p>Fungerar båda? Vissa ackordföljder som går runt ger inget entydigt svar. Och om melodin vilar på en annan ton i versen än i refrängen kan tonarten ha ändrats.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Varför hör jag alltid bara melodin?","subtitle":"Hitta bas, trummor och piano när hela bandet spelar.","tag":"Riktat lyssnande","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Vad kommer du att nynna?</h2>
        <p class="article-lead">Lyssna på bandet en gång. När det blir tyst kan du nynna eller knacka det första som fastnade.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hela bandet</span><span class="demo-action">Spela</span></button>
        <p>Var det fyra ljusa toner som blev allt lägre? Då följde du stråkarna. Kanske fastnade du i stället för de snabba pianotonerna eller dunket från bastrumman.</p>

        <h3>En röst bland många</h3>
        <p>Tänk dig att du sitter med vänner vid ett fullsatt bord. Alla pratar i munnen på varandra. Så hör du ditt namn och kan plötsligt följa samtalet i andra änden av bordet.</p>
        <p>Du kan styra din uppmärksamhet även när du lyssnar på musik. Toner med liknande klangfärg som ligger kvar på samma tonhöjd eller rör sig i små steg hör du lätt som en sammanhängande linje. När du sjunger med tyst för dig själv brukar du fortsätta följa den.</p>
        <p>Hur hittar du basen? Ge örat något att känna igen. Lauschebär ber resten av bandet att ta en kort paus.</p>

        <div class="article-highlight-box">
          <h3>Först ensam, sedan tillsammans</h3>
          <p>Välj ett instrument. Efter två takter börjar det om och de andra spelar med. Fortsätt följa ditt instrument. Med hörlurar hör du ofta basen bättre än genom mobilens högtalare.</p>
          <p><strong>Bas</strong> · Nynna med i de fyra låga tonerna. Åt vilket håll hoppar den sista tonen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, sedan band</span><span class="demo-action">Spela</span></button>
          <p><strong>Trummor</strong> · Klappa på knät vid det djupa dunket och i händerna vid det ljusare slaget. Kan du fortsätta växla när bandet kommer in?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Trummor, sedan band</span><span class="demo-action">Spela</span></button>
          <p><strong>Piano</strong> · Låt fingrarna gå över bordet i takt med de fyra första tonerna. Hör du hur nästa grupp börjar längre ner igen?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, sedan band</span><span class="demo-action">Spela</span></button>
        </div>

        <h3>Nu utan försprång</h3>
        <p>Här är samma mix som i början. Följ basen ända till slutet. Går basen och stråkarna åt samma håll på sista tonen?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Hör bandet igen</span><span class="demo-action">Spela</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Jämför de två sista tonerna</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Basen hoppar <strong>uppåt</strong>. Strax efter tar stråkarna ännu ett steg <strong>nedåt</strong>. Spela upp avsnittet två gånger och rita först den ena rörelsen i luften med handen och sedan den andra.</p>
          </div>
        </details>

        <h3>Prova med din favoritlåt</h3>
        <p>Välj en refräng du kan sjunga med i. Lyssna en gång och knacka bara basens rytm. Sjung med andra gången. Vad gör basen medan du håller ut en lång ton?</p>
        <p>Ljudets riktning kan också hjälpa dig att hitta ett instrument. I <strong>Stereobild och panorama</strong> hör du med hörlurar var det ligger mellan vänster och höger.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Skalan som aldrig tar slut","subtitle":"Lyssna på Shepard-skalan och upptäck hur tre stämmor bildar en oändlig trappa.","tag":"Ljudillusion","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Lyssningsexperiment</span>
        <h2>Hur högt når skalan?</h2>
        <p class="article-lead">Lauschebär har byggt en trappa av toner. Blunda och flytta handen en liten bit för varje steg. Var är handen när den sista tonen klingar ut?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Ljudtrappan</span><span class="demo-action">Spela</span></button>
        <p>Hur mycket högre låter den sista tonen än den första? Försök uppskatta avståndet. Ett litet steg, en oktav eller kanske flera?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Bara början och slutet</span><span class="demo-action">Spela</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Hur långt kom du?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Du är tillbaka där du började. Efter tolv halvtoner hör du precis samma klang som i början. I det här exemplet gick du tre varv. Om du håller handen högt i luften nu har illusionen fungerat.</p>
          </div>
        </details>

        <h3>Vem tar över?</h3>
        <p>Föreställ dig tre personer som sjunger samma melodi. Den första sjunger lågt, den andra en oktav högre och den tredje ytterligare en oktav upp. Alla tre går uppåt tillsammans, en halvton i taget.</p>
        <p>Den högsta stämman blir allt svagare. Samtidigt hör du en svag stämma nerifrån allt tydligare. På så sätt kan du följa stigningen trots att klangen som helhet ligger kvar i samma register. Den här illusionen kallas <strong>Shepard-skalan</strong>.</p>

        <div class="article-highlight-box">
          <h3>Lyssna på de tre stämmorna</h3>
          <p>Lauschebär använder rena sinustoner. Varje stapel står för en klang under varvet. Höjden visar hur starkt stämman hörs i mixen. Börja högst upp.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Överst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spela</span></button>
          <p>Tonerna stiger och försvinner nästan utan att du märker det. När slutar du höra dem?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Nederst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spela</span></button>
          <p>Här börjar det med tystnad. Hör du hur de låga tonerna gradvis träder fram?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Mitten</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Spela</span></button>
          <p>Den här stämman är starkast halvvägs. Den binder ihop de andra två.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Ett varv tillsammans</span><span class="demo-action">Spela</span></button>
          <p>I slutet har den nedersta stämman samma tonhöjd och styrka som den mellersta hade i början. Den mellersta har tagit den överstas plats. Nu kan nästa varv börja.</p>
        </div>

        <h3>Går det att gå ner också?</h3>
        <p>Ta trappan åt andra hållet. I vilken ände måste en stämma nu bli svagare för att vi ska kunna fortsätta neråt?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Nerför trappan</span><span class="demo-action">Spela</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kontrollera riktningen</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Den här gången försvinner den nedersta stämman. En ny kommer in högst upp. Om du hör bytet kan du nästa gång försöka lyssna bara på avståndet mellan två klanger i följd.</p>
          </div>
        </details>

        <h3>Nästa gång du lyssnar på musik</h3>
        <p>Lyssna på basen nästa gång du hör en lång stigning före en refräng. Går den upp med melodin, ligger den kvar på en ton eller börjar den om längre ner på vägen? Lyssna på avsnittet två gånger och följ en ny stämma andra gången.</p>
        <p>I frekvensträningen kan du öva på att skilja mellan lågt, mellanliggande och högt register med hjälp av enskilda sinustoner.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Varför hör jag tonen men missar den när jag sjunger?","subtitle":"Håll kvar en ton i huvudet och nynna den utan mikrofon","tag":"Träffa tonen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Lyssningsförsök</span>
        <h2>Hör du fortfarande tonen när det blir tyst?</h2>
        <p class="article-lead">Välj en ton som känns bekväm att nynna. Låt den klinga ut. Spela upp den en gång till i huvudet och nynna den först därefter på ”mmm”. Du behöver ingen mikrofon för det här försöket.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Låg ton</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Mellanton</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Hög ton</button>
        </div>
        <p>Fortsätt nynna och tryck på samma knapp igen. Ligger din röst över tonen, under den eller mitt i prick? Om du är osäker kan du låta rösten glida lite uppåt. Blir avståndet större, prova att glida nedåt.</p>

        <div class="article-highlight-box">
          <h3>Är den andra tonen högre eller lägre?</h3>
          <p>Lyssna på båda tonparen och avgör för varje par om det går uppåt eller nedåt. Börja med att bara lyssna. Spela sedan varje par igen och nynna bara den andra tonen.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpar A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Tonpar B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Var landar de två tonparen?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>I par <strong>A</strong> går det uppåt och i par <strong>B</strong> går det nedåt. Båda landar på samma ton. Fortsätt nynna den andra tonen i A medan du spelar upp B. Den första tonen i B ligger över din röst. Om du har hållit kvar tonhöjden möts din röst och den andra tonen.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Jämför med måltonen</button>
            </div>
          </details>
        </div>

        <h3>Varför kan du höra tonen innan du kan sjunga den?</h3>
        <p>För att säga ”högre” behöver du bara <strong>jämföra</strong> två toner. För att sjunga en ton du har hört behöver du också kunna <strong>föreställa dig</strong> tonhöjden när det är tyst. Sedan ska rösten <strong>börja</strong> på precis den höjden redan från första ”mmm”. Du kan höra direkt att du började för lågt och ändå behöva en stund för att hitta tonen.</p>
        <p>Prova igen. Nynna den här gången med medan tonen fortfarande klingar. Gör en kort paus och börja om när det är tyst. När det går lätt kan du vänta ett andetag till innan du börjar.</p>

        <h3>Lite för högt eller en hel oktav upp?</h3>
        <p>Båda exemplen börjar med den låga tonen från förut. Hur långt upp behöver du gå med rösten i varje exempel?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Litet avstånd</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ En oktav</button>
        </div>
        <p>I det första exemplet ligger den andra tonen mindre än en halvton högre. Det räcker med en liten justering. I det andra hör du två <strong>D</strong>. Det höga D:et svänger dubbelt så snabbt. Tonerna smälter ihop så väl att du kan sjunga med en hel oktav högre utan att märka det direkt.</p>
        <p>Om det låga D:et är för lågt för dig kan du välja det höga D:et som målton. Nu kan du lyssna efter om du behöver gå lite uppåt eller nedåt i ett läge som känns bekvämt för rösten.</p>

        <h3>När du börjar sjunga i refrängen</h3>
        <p>Spela början av en refräng du känner väl och pausa direkt efter första tonen. Spola tillbaka några sekunder. Nynna tonen svagt innan sången börjar. Var hamnar du om du försöker igen och sjunger första ordet direkt?</p>
        <p>Vill du ha återkoppling via mikrofonen kan du prova ”<strong>Träffa skalsteg</strong>”.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Kodálymetoden","subtitle":"Bygg inre hörande med sång, stavelser och handtecken","tag":"Metod","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musikpedagogik &amp; gehörsträning</span>
        <h2>Musiken tillhör alla – med din egen röst som första instrument</h2>
        <p class="article-lead">
          <em>”Musiken tillhör alla”</em> – den övertygelsen ledde den ungerske tonsättaren och musikpedagogen <strong>Zoltán Kodály</strong> (1882–1967). I stället för att börja med ett instrument eller torra teoriregler tar hans metod avstamp i det instrument alla redan bär med sig: <strong>den mänskliga rösten</strong>. Sjunga och lyssna först, namnge och läsa sedan – så växer det <strong>inre hörandet</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Lyssningsexperiment: Från ropet So–Mi till hela skalan</h3>
          <p>
            Kodály börjar inte med alla tolv halvtonerna. Startpunkten är det mest naturliga intervallet i barnsånger världen över: den fallande lilla tersen <strong>So–Mi</strong> (kallad <strong>Sol–Mi</strong> i Lauschers övningar), som ett lekfullt <em>”kucku!”</em>. Därefter läggs <strong>La</strong> till, sedan <strong>Do</strong> och <strong>Re</strong> – vilket ger den halvtonsfria <strong>pentatoniska skalan</strong>. Först när de fem tonerna sitter säkert kommer <strong>Fa</strong> och <strong>Ti</strong> in med sin halvtonsspänning.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (liten ters)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonik (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Med Fa &amp; Ti (durskala)</button>
          </div>
          <p>
            Nynna tillbaka <strong>So–Mi</strong> tyst först. Lyssna sedan på hur öppen och vilsam den pentatoniska skalan känns – och hur <strong>Fa</strong> och <strong>Ti</strong> i det fjärde exemplet plötsligt skapar en tydlig dragningskraft mot Mi och Do.
          </p>
        </div>

        <h3>Fyra verktyg som förstärker varandra</h3>
        <p>
          Kodály uppfann inte varje del av sin metod från grunden. Tillsammans med ungerska lärare och kollegor samlade han beprövade idéer från hela Europa och vävde samman dem till en sammanhängande väg från de första sångerna till säker a vista-sång.
        </p>

        <h3>1. Relativ solmisation (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Med rötter hos <em>Guido av Arezzo</em> och engelsk <em>Tonic Sol-fa</em> (Sarah Glover och John Curwen) placerar relativ solmisation alltid <strong>Do</strong> på grundtonen i en durtonart – oavsett om ett stycke går i C-dur, F-dur eller Ess-dur. Ditt öra lär sig varje tons <strong>roll</strong> i tonarten i stället för isolerade bokstavsnamn.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningsjämförelse: Annan tonart, samma stavelser</h4>
          <p>
            Båda exemplen spelar exakt samma motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – först med C som Do, sedan med F som Do. Fokusera på känslan i skalstegen snarare än notbokstäverna:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv i C-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv i F-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Hur är det med moll?</strong> I ungersk Kodály-undervisning börjar parallellmoll på <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), så att stavelserna förblir desamma mellan parallell dur och moll. I Lauscher använder solfège som standard <strong>Do-baserad moll</strong> på svenska, tyska och engelska (<em>Do–Re–Me–Fa–Sol–Le–Te</em> med ♭3, ♭6, ♭7), medan ungerska, japanska och koreanska använder <strong>La-baserad moll</strong>. Båda vägarna tränar samma funktionella gehör.
        </p>

        <h3>2. Curwens handtecken</h3>
        <p>
          Utvecklade av John Curwen på 1800-talet och spridda över hela världen genom Kodály-pedagogiken kopplar handtecknen varje stavelse till en tydlig form på passande höjd framför kroppen. Du kan bokstavligen se och känna melodisk spänning: <strong>Fa</strong> pekar tummen nedåt mot Mi, medan <strong>Ti</strong> pekar pekfingret uppåt mot höga Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Sluten hand i midjehöjd – lugnt ankare</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Plan hand snett uppåt – lätt lyft</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vågrät plan hand – varm och stadgad</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Tummen pekar nedåt – tydligt drag mot Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Handflatan vänd inåt – öppen och ljus</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mjukt välvd hand – mild och svävande</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Pekfingret pekar uppåt – leder till höga Do</span>
          </div>
        </div>

        <h3>3. Rytmstavelser (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Anpassade efter det franska systemet av Aimé Paris och Émile Chevé låter rytmstavelser dig tala rytmer högt innan du räknar bråkdelar. Varje notvärde har sin egen känsla i munnen – i ungerska klassrum uttalas fjärdedelsnoten <em>tá</em>, en halvnot hålls ut (<em>ta-a</em>) och en paus känns med ett tyst <em>sj</em> eller öppna händer.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Fjärdedelsnot (1 slag)</strong>
              <span>Ett stadigt steg som landar rakt på pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (fjärdedel)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Två åttondelsnoter (2 per slag)</strong>
              <span>Två rappa, jämna stavelser inom ett enda pulsslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (åttondelar)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Fyra sextondelsnoter (4 per slag)</strong>
              <span>Fyra snabba, jämna stavelser över ett grundslag.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (sextondelar)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kombinerat mönster: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Säg stavelserna högt två gånger över den stadiga pulsen.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Spela mönster</button>
          </div>
        </div>

        <h3>4. Uppleva först, notskrift sedan</h3>
        <p>
          I hjärtat av Kodály-pedagogiken finns en tydlig trestegsordning:
        </p>
        <ul class="article-steps-list">
          <li><strong>Förbereda:</strong> Du sjunger, klappar och hör ett nytt musikaliskt mönster i enkla sånger långt innan du sätter namn på det.</li>
          <li><strong>Medvetandegöra:</strong> När ditt öra redan känner igen klangen får den sitt namn, sitt handtecken och sin skrivna symbol.</li>
          <li><strong>Öva och tillämpa:</strong> Du känner igen, läser och sjunger mönstret i nya melodier – ofta med början i <strong>stavnotation</strong> (notskaft för rytmen med bara stavelsernas begynnelsebokstäver <code>d r m s l</code> under) som bro till det fulla femlinjiga notsystemet.</li>
        </ul>

        <h3>Folksånger och målet: inre hörande</h3>
        <p>
          Tillsammans med <strong>Béla Bartók</strong> samlade Kodály in tusentals folksånger. Han var övertygad om att enkla melodier formade under generationer bildar ett musikaliskt ”modersmål” – den mest naturliga grunden för körsång, konstmusik och flerstämmighet. Hans a cappella-övningar för två stämmor tränar dessutom ren, lyhörd intonation utan att luta sig mot ett piano.
        </p>
        <p>
          Varje steg tjänar ett mål: <strong>inre hörande</strong>. Du tittar på en skriven fras och hör den i huvudet – och när du hör musik tar dess skalsteg och rytmer omedelbart form inom dig.
        </p>

        <h3>Så använder du Kodály-idén i Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Träffa skalsteg:</strong> Nynna tillbaka tonen tyst på sin stavelse innan du trycker på ditt svar.</li>
          <li><strong>Rytmhjul med Kodálystavelser:</strong> Öppna <strong>Rytm och takter</strong>, slå om <strong>Rytmhjulet</strong> till <strong>Kodály</strong> och säg <em>Ta</em>, <em>Ti-ti</em> och alla nio figurerna i takt med den stadiga pulsen.</li>
          <li><strong>Sjung korta fraser som helhet:</strong> Ta i melodi- och rytmövningar in den lilla frasen som en helhet – sjung eller klappa den inom dig innan du matar in tonerna.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Till uppslagsverket Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Till Rytmhjulet (Kodálystavelser) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_SV = {"2,1":"<strong>Oktav (2 : 1):</strong> På två långa gröna grundtonsvågor går exakt <strong>4 hälften så långa orange vågor</strong>. I spår 3 upprepas den gemensamma formen likadant vid varje streckad lodrät linje. Därför smälter oktaver nästan ihop till en enda ton.","3,2":"<strong>Ren kvint (3 : 2):</strong> Medan grundtonen gör 2 långa gröna vågor ritar den övre tonen exakt <strong>3 orange vågor</strong>. Varannan svängning möts de exakt igen: stabilt, öppet och kraftfullt.","4,3":"<strong>Ren kvart (4 : 3):</strong> 3 gröna svängningar passar exakt mot 4 orange, sedan börjar hela mönstret om i takt.","5,4":"<strong>Stor ters (5 : 4):</strong> 4 gröna svängningar möter 5 orange. Spår 3 ritar en mjuk, rullande våg, den varma klangen bakom durackorden.","6,5":"<strong>Liten ters (6 : 5):</strong> 5 gröna svängningar mot 6 orange. Vågorna ligger lite tätare än i den stora tersen och ger mollen dess själfulla färg.","5,3":"<strong>Stor sext (5 : 3):</strong> Förhållandet 1,67 : 1, den lilla tersens omvändning. Vid, sånglig och behagligt lugn.","45,32":"<strong>Tritonus (45 : 32):</strong> De orange vågtopparna vägrar passa in i det gröna rutnätet. Se hur spår 3 blir taggigt och oroligt av spänning!","16,15":"<strong>Liten sekund (16 : 15):</strong> Båda vågorna är nästan lika snabba och glider långsamt i och ur fas. Det ger de pulserande tjocka och tunna partierna i spår 3 (svävning)."};
const PHYSICS_OVERTONES_SV = [{"num":1,"note":"C2","ratio":"1x · grundton","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2x · oktav","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3x · kvint","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4x · 2:a okt.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5x · st. ters","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6x · kvint","freq":392.46,"special":false},{"num":7,"note":"~B♭4*","ratio":"7x · naturseptima","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8x · 3:e okt.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9x · sekund","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10x · st. ters","freq":654.1,"special":false},{"num":11,"note":"~F5/Fiss*","ratio":"11x · alphornsfa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12x · kvint","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_SV = {"cadence":{"tagClass":"tag-sage","tag":"Guide • Kadenser","title":"Så fungerar kadensträningen","lead":"I stället för att gissa enskilda ackord hör du en hel ackordföljd på fyra takter i sitt sammanhang, i både <strong>dur</strong> och <strong>moll</strong>, och ringar in den funktion som saknas vid frågetecknet. Du övar också slutfall, modulationer, jazzföljder och diktat.","sections":"\n      <h3>Hitta ackordet som saknas (dur &amp; moll)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • hitta det sista ackordet</h5>\n          <p>Takterna 1–3 syns och slår fast durtonarten. Du hör alla fyra takterna och bestämmer ackordet som saknas i <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • slumpad takt (1–4)</h5>\n          <p>Frågetecknet hamnar slumpvis på takt 1, 2, 3 eller 4. Även när takt 1 söks finns alltid en synlig tonika (<strong>I</strong>) kvar.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Moll • hitta det sista ackordet</h5>\n          <p>Samma lyssningsuppgifter i riktiga molltonarter (t.ex. <code>i–iv–V</code>): hör tre takters sammanhang och välj mollfunktionen som saknas i <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Moll • slumpad takt (1–4)</h5>\n          <p>Frågetecknet finns någonstans i takt 1–4. För säker orientering finns alltid minst en synlig molltonika (<strong>i</strong>) kvar.</p>\n        </div>\n      </div>\n\n      <h3>Svårighetsnivåer (dur &amp; moll)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – grund (I–V / i–V):</strong> De fyra grundpelarna: i dur <code>I, IV, V, vi</code>, i moll <code>i, iv, V, VI</code>.</li>\n        <li><strong>Nivå 2 – diatoniskt (ii–vi / ii°–VII):</strong> Fler av tonartens ackord (i dur även <code>ii</code> &amp; <code>iii</code>, i moll även <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Nivå 3 – utökat (V/V / N6):</strong> Utöver <code>V7</code> och mellandominanten <code>V/V</code> dyker i moll det neapolitanska ackordet <code>N6</code> upp.</li>\n        <li><strong>Nivå 4 – jazz &amp; tritonus (♭II7 / iiø7):</strong> Hela omfånget, ända till tritonussubstitutionen <code>♭II7</code> och mollens <code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Nivå 5 – omvändningar (I⁶, I⁶₄–V, V⁶₅ …):</strong> Bestäm ackord <em>och</em> läge: sextackord (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsextackord (<code>ii⁶₅</code>, <code>V⁶₅</code>) och kvartsextförhållningen <code>I⁶₄</code> före dominanten, i fyrstämmig sats med genomtänkt basstämma (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Känn igen slutfall</h3>\n      <p>Här är takt 3 och 4 dolda. Du bestämmer <strong>hur frasen slutar</strong>: <strong>helkadens</strong> (<code>V → I</code>, framme), <strong>halvkadens</strong> (<code>… → V</code>, öppet), <strong>bedräglig kadens</strong> (<code>V → vi</code> eller <code>V → VI</code>, överraskande) och <strong>plagal kadens</strong> (<code>IV → I</code> eller <code>iv → i</code>, som ett ”Amen”). Nivå 1 börjar med hel- och halvkadens, och nivå 4 blandar alla fyra med omvändningar och kvartsextförhållning. I moll hörs alltid durdominanten med ledton.</p>\n\n      <h3>Känn igen modulation</h3>\n      <p>Fyra ackord slår fast utgångstonarten. Fyra till leder till en ny tonart. Från C-dur leder dominanten till G-dur, subdominanten till F-dur och parallelltonarten till a-moll. Från a-moll är målen e-moll, d-moll och C-dur. De två sista ackorden bekräftar den nya tonikan.</p>\n\n      <h3>Fler övningar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Slut och ackord:</strong> Efter tonikan hör du slutet. Bestäm först slutfallet, sedan ackorden.</li>\n        <li><strong>Vilket ackord passar?</strong> Lyssna på en kort melodi och välj ett ackord till varje takt. ”Spela” tar med dina ackord. Ofta passar flera, och efter kontrollen kan du lyssna på ett annat ackompanjemang.</li>\n        <li><strong>Jazzkadenser:</strong> Hör tonikan och sedan följden. Fyll i ackorden som saknas, från <code>ii–V–I</code> till tritonussubstitution.</li>\n        <li><strong>Ackordföljdsdiktat:</strong> Notera fyrstämmiga ackordföljder. I början räcker symbolerna, senare tillkommer läge, bas och överstämma.</li>\n      </ul>\n\n      <h3>Steg eller funktioner?</h3>\n      <p>Ovanför valet av steg (eller i inställningarna under ”Ackordbeteckning”) växlar du mellan romerska siffror (<code>I – IV – V</code>) och funktionssymboler (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, i moll <code>t – s – D</code>). En nedsänkt siffra anger bastonen (<code>T₃</code> = tersen i basen). Dina framsteg påverkas inte.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Reglage, Bara lyssna &amp; prov</h4>\n        <p>Högst upp i uppgiften väljer du <strong>tonart</strong> och <strong>tempo (BPM)</strong>. Längst ner ger <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> och <strong>Ackordet igen</strong> dig fotfäste. Till vänster startar <strong>slingknappen</strong> den oändliga slingan, och till höger startar <strong>Bara lyssna</strong> den automatiska genomgången. Efter ett fel jämför du båda ackorden med <strong>Ditt val</strong> och <strong>Rätt svar</strong>, och <strong>Lyssna på bastonen</strong> spelar bara basen. I <strong>kategoriprovet</strong> har du ett försök per fråga.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Guide • Intervall","title":"Så fungerar intervallträningen","lead":"Träna örat på rena tvåtonsavstånd: melodiskt uppåt, melodiskt nedåt, samtidigt som samklang och som ton över en liggande stråkmatta. De melodiska övningarna börjar först alltid på C, och med lite övning börjar starttonen växla. I grundtonsövningarna byts den varje omgång, alltid inom ett klart mellanregister på pianot. (Letar du efter hela ackord &amp; omvändningar? De har en egen modul: <strong>Ackord</strong>!)","sections":"\n      <h3>Hör intervall</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodiska intervall (uppåt)</h5>\n          <p>Två toner klingar efter varandra uppåt: takt 1 visar starttonen (läge <code>F3–E4</code>), takt 2 frågar efter språnget upp till den högre måltonen.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodiska intervall (nedåt)</h5>\n          <p>Två toner klingar efter varandra nedåt: takt 1 börjar på en högre startton (läge <code>Fiss4–F5</code>), takt 2 frågar efter avståndet nedåt. En klassisk utmaning för örat! Vi mäter från den övre tonen. Dur och moll beskriver här intervallens storlek, inte tonarten: en stor ters under C ligger Ass.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmoniska intervall</h5>\n          <p>Båda tonerna klingar samtidigt som tvåklang. Lyssna efter sammansmältning eller friktion. Efter rätt svar visas båda tonerna högst upp (t.ex. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervall över grundtonsmatta (stråkar ➔ piano)</h5>\n          <p>En varm <strong>stråkmatta</strong> lägger ut grundtonen under allt. Efter en kort stund spelar <strong>pianot</strong> den sökta tonen ovanpå. Med de två reglagen <strong>Grundtonsmatta</strong> (standard 50 %) och <strong>Intervall</strong> ändrar du balansen när du vill.</p>\n        </div>\n      </div>\n\n      <h3>Fler övningar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonation:</strong> Över en liggande ton klingar en till. Är den för låg, ren eller för hög?</li>\n        <li><strong>Läsa intervall:</strong> Två noter står i notsystemet. Välj intervallet som passar.</li>\n        <li><strong>Träffa intervall:</strong> Starttonen klingar, och du sjunger intervallet som visas. Lauscher lyssnar via mikrofonen.</li>\n        <li><strong>Spela intervall:</strong> Spela intervallet som visas på ditt keyboard eller på klaviaturen på skärmen.</li>\n      </ul>\n\n      <h3>Nivåer: dur, moll, omfång, kromatiskt &amp; fritt val</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nybörjare (nivå 1 i dur / moll 1):</strong> Fyra tydliga ankare från treklangen (uppåt, nedåt, samtidigt eller över mattan): prim (<code>P1</code>), stor ters (<code>M3</code> i dur) eller liten ters (<code>m3</code> i moll), ren kvint (<code>P5</code>) och oktav (<code>P8</code>).</li>\n        <li><strong>Nedre halvan 1–4 (nivå 2 i dur / moll 2):</strong> Det nedre tetrakordet med 4 intervall: prim (<code>P1</code>), stor sekund (<code>M2</code>), stor eller liten ters (<code>M3</code> / <code>m3</code>) och ren kvart (<code>P4</code>).</li>\n        <li><strong>Övre halvan 5–8 (nivå 3 i dur / moll 3):</strong> Det övre tetrakordet med 4 intervall: ren kvint (<code>P5</code>), stor eller liten sext (<code>M6</code> / <code>m6</code>), stor eller liten septima (<code>M7</code> / <code>m7</code>) och oktav (<code>P8</code>).</li>\n        <li><strong>Alla intervall 1–8 (nivå 4 i dur / moll 4):</strong> Alla 8 diatoniska intervall från starttonen till oktaven, i dur eller naturlig moll.</li>\n        <li><strong>Efter omfång:</strong> Fast urval utan prim, som i många prov: först upp till kvinten, sedan upp till oktaven och till sist med tritonus.</li>\n        <li><strong>Nivå 5 – kromatiskt:</strong> Alla 15 intervall från prim till stor nona (<code>M9</code>), med alla små och stora intervall och tritonus (<code>TT</code>).</li>\n        <li><strong>Egen tonart och modus (fri intervallträning):</strong> Välj en fast <strong>grundton</strong> (<code>C</code> till <code>B</code>) eller <strong>Slump</strong>, en <strong>skala eller kyrkotonart</strong> (<em>dur/jonisk</em>, <em>naturlig/harmonisk/melodisk moll</em>, <em>dorisk</em>, <em>frygisk</em>, <em>lydisk</em>, <em>mixolydisk</em>, <em>lokrisk</em>, <em>kromatisk</em>) och <strong>omfång</strong> (<em>nybörjare</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>), eller sätt själv ihop 2 till 8 intervall, från prim till stor decima (<code>M10</code>). Grundton, skala och omfång går också att byta under övningen via märket uppe till höger.</li>\n      </ul>\n\n      <h3>Så fungerar intervallens förkortningar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bokstav = kvalitet (ren, stor, liten), siffra = tonsteg (<code>1</code>–<code>9</code>):</strong> Siffran räknar stamtonerna från starttonen till måltonen (t.ex. <code>1</code> = prim, <code>2</code> = sekund, <code>3</code> = ters, … upp till <code>9</code> = nona). Bokstaven visar den exakta storleken i halvtoner.</li>\n        <li><strong><code>P</code> = ren (eng. <em>perfect</em>):</strong> Gäller prim (<code>P1</code>), kvart (<code>P4</code>), kvint (<code>P5</code>) och oktav (<code>P8</code>). De avstånden finns inte som ”stora” eller ”små”. De smälter ihop särskilt stabilt och klart.</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (internationellt) eller <code>G</code> &amp; <code>k</code> (tyskt):</strong> Används för sekund (<code>2</code>), ters (<code>3</code>), sext (<code>6</code>), septima (<code>7</code>) och nona (<code>9</code>):<br> – <strong>Stort <code>M</code></strong> (<em>major</em>) eller <strong><code>G</code></strong> (<em>groß</em>) är den större, ljusare varianten (t.ex. <code>M3</code> / <code>G3</code> = stor ters, 4 halvtoner).<br> – <strong>Litet <code>m</code></strong> (<em>minor</em>) eller <strong><code>k</code></strong> (<em>klein</em>) är exakt <strong>1 halvton mindre</strong> och låter mjukare eller mer spänt (t.ex. <code>m3</code> / <code>k3</code> = liten ters, 3 halvtoner). Se särskilt upp med litet <code>m</code> och stort <code>M</code>!</li>\n        <li><strong><code>TT</code> = tritonus:</strong> Det karaktäristiska språnget på 6 halvtoner, precis mellan kvart (<code>P4</code>) och kvint (<code>P5</code>).</li>\n      </ul>\n      <p><em>Byta skrivsätt:</em> Under <strong>Appinställningar → Musikaliskt skrivsätt → Intervallnamn</strong> kan du när som helst välja <strong>Internationell (P / M / m)</strong> eller <strong>Tysk (P / G / k)</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sjung med, jämför &amp; gör prov</h4>\n        <p>Knappen <strong>Sjung med</strong> högst upp (med nynnpaus om du vill) hjälper rösten att känna avståndet. Längst ner spelar <strong>Startton</strong> starttonen när som helst. Efter ett fel spelar <strong>Ditt val</strong> och <strong>Rätt svar</strong> båda intervallen från exakt samma startton och åt samma håll. Med <strong>Slinga</strong> upprepar du uppgiften hur länge du vill (automatisk fortsättning i inställningarna går direkt vidare efter en träff), och med <strong>Bara lyssna</strong> spelas omgången upp av sig själv med lösning. <strong>Kategoriprovet</strong> finns för dur, moll, båda blandade, kromatiskt, efter omfång och för din egen tonart.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Guide • Ackord","title":"Så fungerar ackordträningen","lead":"Lär dig känna igen ackordtyper direkt, både brutna ton för ton (arpeggio uppåt eller nedåt) och anslagna samtidigt, och hör vilken ackordton som ligger i basen.","sections":"\n      <h3>Övningarna</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Ackordarpeggio (uppåt ↗)</h5>\n          <p>Ackordets toner klingar en i taget nerifrån och upp. Då hör du terser, kvinter och septimor kristallklart. Efter en träff spelar appen hela ackordet kort som samklang.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Ackordarpeggio (nedåt ↘)</h5>\n          <p>Ackordet rullar uppifrån och ner. Perfekt för att säkert känna igen ackord även åt det ovana hållet. Efter lösningen klingar hela ackordet samtidigt.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Ackord (samtidigt)</h5>\n          <p>Tre till fem toner klingar samtidigt. Lyssna på helhetens karaktär. Efter rätt svar spelar ett arpeggio alla enskilda toner (t.ex. <code>C4 · E4 · G4 · B4</code>) tydligt.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Ackordomvändningar</h5>\n          <p>Känn igen vilken ackordton som ligger längst ner i basen: <code>Bas: 1</code> (grundläge), <code>Bas: 3</code> (1:a omvändningen), <code>Bas: 5</code> (2:a omvändningen) eller <code>Bas: 7</code> (3:e omvändningen). Bastonen håller sig alltid i ett mellanläge, så att du bedömer efter färg och inte efter absolut tonhöjd.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Ackordtyp + läge</h5>\n          <p>Bestäm båda på en gång: tryck på ackordtyp och läge i valfri ordning. Svaret räknas när du har valt båda. Omöjliga par som treklang + 3:e omvändningen är spärrade, och efter ett fel ligger den rätta delen kvar.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazzvoicings</h5>\n          <p>Hör ters, septima och färgtoner i olika lägen och bestäm ackordtypen.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Spela ackord</h5>\n          <p>Spela ackordet som visas på ditt keyboard eller på klaviaturen på skärmen, senare även med omvändningar och septimackord.</p>\n        </div>\n      </div>\n\n      <h3>Svårighetsnivåer: ackordtyper</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Start – dur eller moll:</strong> Bara de här två klangfärgerna, ljus eller mjuk. Perfekt innan förminskat och överstigande tillkommer.</li>\n        <li><strong>Nivå 1 – enkla treklanger:</strong> De fyra grundfärgerna dur (<code>maj</code>), moll (<code>m</code>), förminskad (<code>dim</code>) och överstigande (<code>aug</code>).</li>\n        <li><strong>Nivå 2 – septima &amp; sus:</strong> Dessutom kvartförhållning (<code>sus4</code>), dominantseptimackord (<code>7</code>), stort septimackord (<code>maj7</code>) och mollseptimackord (<code>m7</code>).</li>\n        <li><strong>Nivå 3 – utökade fyrklanger:</strong> Med <code>sus2</code>, halvförminskat (<code>m7♭5</code>), helförminskat (<code>°7</code>) och moll med stor septima (<code>m(maj7)</code>).</li>\n        <li><strong>Nivå 4 – jazz &amp; färgtoner:</strong> Alla 15 ackordtyper, ända till färgrika jazzspänningar som <code>maj9</code>, <code>7♭9</code> och <code>7♯9</code>.</li>\n        <li><strong>Nivå 5 – fyrstämmigt som i prov:</strong> Dur, moll, överstigande, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> samt dur och moll med stor sext (<code>6</code>, <code>m6</code>, sixte ajoutée), i grundläge, fyrstämmigt i sammanträngt läge mellan g och c³.</li>\n      </ul>\n\n      <h3>Svårighetsnivåer: ackordomvändningar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – durtreklang (3):</strong> Grundläge (<code>Bas: 1</code>), sextackord / 1:a omvändningen (<code>Bas: 3</code>) och kvartsextackord / 2:a omvändningen (<code>Bas: 5</code>).</li>\n        <li><strong>Nivå 2 – dur &amp; moll (3):</strong> Alla tre lägena med både ljusa durtreklanger och mjuka molltreklanger.</li>\n        <li><strong>Nivå 3 – septimackord (4):</strong> Fyrstämmiga septimackord (<code>7</code>, <code>maj7</code>, <code>m7</code>), även 3:e omvändningen med septiman i basen (<code>Bas: 7</code>).</li>\n        <li><strong>Nivå 4 – dur, moll &amp; förminskad (3):</strong> Nu också den förminskade treklangen. Den överstigande saknas med flit: dess omvändningar låter som andra överstigande treklanger i grundläge.</li>\n        <li><strong>Nivå 5 – fyrstämmigt, sammanträngt läge:</strong> Bas plus tre överstämmor inom en oktav, med bastonen dubblerad.</li>\n        <li><strong>Nivå 6 – fyrstämmigt, spritt läge:</strong> Överstämmorna sträcker sig över mer än en oktav, som i en körsats.</li>\n      </ul>\n\n      <h3>Svårighetsnivåer: ackordtyp + läge</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – treklanger:</strong> Dur, moll och förminskad i grundläge, 1:a eller 2:a omvändningen.</li>\n        <li><strong>Nivå 2 – fyrstämmiga treklanger:</strong> Samma ackord i tätt och spritt läge.</li>\n        <li><strong>Nivå 3 – septimackord:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> och <code>ø7</code>, även 3:e omvändningen.</li>\n        <li><strong>Nivå 4 – tre- &amp; fyrklanger:</strong> Alla sju ackordtyperna blandade, i tätt och spritt läge.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tips för din övningsomgång</h4>\n        <p>Knappen <strong>Grundton</strong> spelar när som helst den aktuella uppgiftens grundton. Efter ett fel hör du med <strong>Ditt val</strong> och <strong>Rätt svar</strong> båda ackorden på samma bas, och vid omvändningar plockar <strong>Lyssna på bastonen</strong> dessutom fram den lägsta stämman. Använd också <strong>Slinga</strong>, <strong>Bara lyssna</strong> och <strong>kategoriprovet</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Guide • Melodier","title":"Så fungerar meloditräningen","lead":"Kombinera ditt solfègeöra med riktig musikalisk frasering direkt i ett notsystem med fem linjer: efter en kort kadens och en takts inräkning hör du en fras och löser den ton för ton. I andra övningar jämför du fraser, följer enskilda stämmor och sjunger.","sections":"\n      <h3>Lös melodier på gehör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadens, inräkning &amp; riktigt notsystem:</strong> En referenskadens (i dur <code>I – vi – IV – V</code>, i moll <code>i – VI – iv – V</code>) ställer in örat på tonarten. Efter 1 takts inräkning hörs en kort fras, som syns i notsystemet med 5 linjer.</li>\n        <li><strong>2. Välj melodistil:</strong> På urvalssidan väljer du mellan <strong>Rytmisk melodi</strong> (notvärdena står redan i systemet, fokus på tonhöjd), <strong>Kombinerat diktat</strong> (tonhöjd på klaviaturen <em>och</em> notvärde <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> under, i valfri ordning) och <strong>Jämnt (grund)</strong> (lugna halvnoter som start).</li>\n        <li><strong>3. Lös steg för steg i notbilden:</strong> När en ton är löst visas dess solfègestavelse (eller skalsteg <code>1–7</code>) direkt under noten, och fokus flyttar till nästa frågetecken.</li>\n        <li><strong>4. Upprepa &amp; tryck på enskilda toner:</strong> Med <strong>▶ Spela</strong> hör du hela frasen igen utan att tappa framsteg. <strong>Tonen igen</strong> (eller ett tryck på en löst eller aktiv not i systemet) spelar bara den tonen med en kort förpuls.</li>\n      </ul>\n\n      <h3>Nivåer, tonarter &amp; reglage</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 – Do–Fa:</strong> Korta fraser ur det nedre tetrakordet (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Nivå 2 – Sol–Do:</strong> Korta fraser ur det övre området upp till oktaven (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Nivå 3 – hela tonarten:</strong> Alla sju solfègestegen (<code>Do</code> till <code>Do</code>).</li>\n        <li><strong>Nivå 4 – harmonisk moll:</strong> Mollskalan med höjt 7:e steg som ledton (<code>Ti</code>).</li>\n        <li><strong>Nivå 5 &amp; 6 – långa fraser:</strong> Fler toner och treklangssprång, först i dur, sedan i harmonisk moll.</li>\n        <li><strong>Tonart och omfång:</strong> Ovanför nivålistan väljer du <strong>C-dur / c-moll</strong> eller <strong>Slumpade tonarter</strong> och <strong>1 oktav</strong> eller <strong>Flera oktaver</strong>. Framstegen räknas för varje kombination för sig. ”Även övat” visar på varje nivå vilka andra kombinationer du redan kan.</li>\n        <li><strong>Hjälpmedel:</strong> Högst upp styr du <strong>tonart</strong>, <strong>Puls: på/av</strong> och <strong>tempo (BPM)</strong>. Längst ner finns <strong>Tonika (Do)</strong>, automatisk fortsättning (till vänster), <strong>Bara lyssna</strong> och <strong>kategoriprovet</strong>.</li>\n      </ul>\n\n      <h3>Jämför och beskriv melodier</h3>\n      <p><strong>Hitta felet:</strong> Jämför A med B. På nivå 3 bildar två slag en takt. På nivå 5 hör du bara en version. Räkna noterna från vänster och hitta den felaktiga tonen.</p>\n      <p><strong>Musikaliska kännetecken:</strong> Blir frasen starkare eller svagare? Lyssna efter luckor när det gäller artikulation, och efter avståndet mellan tonernas början när det gäller tempo. Tersen över sluttonen hjälper dig att skilja mellan dur och moll.</p>\n\n      <h3>Flerstämmigt, jazz och sång</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hör ut stämmor:</strong> Flera stämmor klingar tillsammans. Välj notbilden för stämman som efterfrågas.</li>\n        <li><strong>Två lyssningsfrågor:</strong> Hör en fras och svara på båda frågorna innan du kontrollerar.</li>\n        <li><strong>Jazzfraser:</strong> Korta jazzmotiv, från att känna igen och komplettera till swingdiktat.</li>\n        <li><strong>Sjung efter en stämma:</strong> Hör flera stämmor och sjung sedan den efterfrågade ensam. Bara tonföljden räknas.</li>\n        <li><strong>Träffa melodier:</strong> Lauscher spelar en kort melodi, och du sjunger efter. Via mikrofonen får du återkoppling på varje ton.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Guide • Solfège","title":"Så fungerar solfègeträningen","lead":"Rörligt do bygger upp ditt relativa gehör i både dur och moll: du lär dig känna igen varje skalsteg (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te eller siffror) på dess egen spänning och dragning i tonarten.","sections":"\n      <h3>Så går varje uppgift till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadens som sammanhang:</strong> Först hörs en referenskadens i det valda tempot, i dur <code>I – vi – IV – V</code>, i moll <code>i – VI – iv – V</code>, så att örat landar säkert i tonarten.</li>\n        <li><strong>2. Tonen du ska hitta:</strong> Efter en tydlig paus hör du exakt ett skalsteg ur det aktiva tonområdet.</li>\n        <li><strong>3. Svara på klaviaturen:</strong> Bara övningens aktiva toner har etiketter (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> eller <em>siffror</em> om du vill), inramade av en tangent på varje sida. Inaktiva tangenter är mörkare.</li>\n        <li><strong>4. Återkoppling &amp; upplösning:</strong> En felaktig tangent markeras utan ljud, så att din inre tonbild håller sig stabil. Den rätta tangenten lyser upp och spelar automatiskt upplösningen tillbaka till tonikan (<code>Do–Fa</code> nedåt, <code>Sol–Ti/Te</code> uppåt).</li>\n      </ul>\n\n      <h3>Träffa skalsteg</h3>\n      <p>Här sjunger du själv: efter kadensen visas ett skalsteg, och du träffar det med rösten. Lauscher lyssnar via mikrofonen.</p>\n\n      <h3>Dur, moll &amp; egen tonart (nivåerna)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1 &amp; 2 – halva skalan (4 toner var):</strong> Mjuk start med bara 4 aktiva tangenter: först nedre halvan <code>Do–Fa</code>, sedan övre halvan <code>Sol–Do</code> i en fast tonart (<code>C-dur</code> eller <code>c-moll</code>).</li>\n        <li><strong>Nivå 3 &amp; 4 – hela skalan (1 oktav):</strong> Alla 7 stegen i <code>C-dur</code> / <code>c-moll</code> (nivå 3) eller i en slumpad annan tonart för hela omgången (nivå 4).</li>\n        <li><strong>Nivå 5 &amp; 6 – flera oktaver:</strong> Måltonen hoppar även till lägre eller högre oktaver, fast i <code>C-dur</code> / <code>c-moll</code> (nivå 5) eller i en fast slumpad tonart (nivå 6).</li>\n        <li><strong>Nivå 7 &amp; 8 – tonartsbyten:</strong> Efter varje rätt svar byts tonarten, först inom en oktav (nivå 7), sedan över flera oktaver (nivå 8).</li>\n        <li><strong>Komplett i dur &amp; moll:</strong> Alla nivåer finns på samma sätt för dur och naturlig moll.</li>\n        <li><strong>Egen tonart (dur och moll):</strong> Välj tonkön (dur/moll), valfri tonart (alla 12 eller slump), tonområde (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>hela tonarten</code>) och oktavläge fritt, före start eller när som helst via märket uppe till höger i övningen.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hjälpmedel, sjung med, skrivsätt &amp; prov</h4>\n        <p>Högst upp bjuder <strong>Sjung med</strong> (med nynnpaus om du vill) in dig att sjunga tillbaka till Do, och till höger ändrar du <strong>tempo (BPM)</strong>. Ovanför klaviaturen finns <strong>tonartsknappen</strong> (spelar tonikaackordet i dur eller moll), <strong>Tonika (Do)</strong> och <strong>Tonen igen</strong>. Längst ner upprepar <strong>slingknappen</strong> måltonen var tredje sekund, och <strong>Bara lyssna</strong> ger lösningen automatiskt med upplösning. Mellan <strong>stavelser</strong> och <strong>skalsteg</strong> (<code>1–7</code> eller <code>♭3, ♭6, ♭7</code>) växlar du i <strong>appinställningarna</strong>, där även automatisk fortsättning finns. <strong>Kategoriprovet</strong> testar dur, moll, halvor, dur &amp; moll omväxlande och din egen tonart.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Guide • Rytm","title":"Så fungerar rytmträningen","lead":"Träna puls och taktart, rytmdiktat, att knacka efter &amp; knacka från blad och känsla för groove. Allt ritas tydligt på en slagverkslinje, och tempot (BPM) ändrar du i realtid.","sections":"\n      <h3>Övningarna i en överblick</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Känn igen taktart &amp; metrum:</strong> Hör två takter slagverk (med betonad <code>1</code>) och skilj på <code>4/4</code> &amp; <code>3/4</code> (nivå 1), <code>2/4</code> &amp; <code>6/8</code> (nivå 2) och de udda takterna <code>5/4</code> &amp; <code>7/8</code> (nivå 3). Längst ner ger <strong>Fjärdedelspuls</strong> grundpulsen när som helst.</li>\n        <li><strong>Rytmdiktat:</strong> Efter 1 takts inräkning spelas en rytm på clave. Till och med nivå 4 löser du ett mönster slag för slag, från fjärdedelar, åttondelar &amp; pauser via offbeats &amp; trioler till sextondelar och synkoper. Från nivå 5 hör du flera takter och väljer notbilden som passar för var och en. Till hjälp har du <strong>Metronom (1–4)</strong>, <strong>Slaget igen</strong> eller <strong>Takten igen</strong> och automatisk fortsättning.</li>\n        <li><strong>Puls och eko:</strong> Tryck med i pulsen tills alla fält är fulla. Senare bestämmer du dessutom takten eller trycker efter två takter.</li>\n        <li><strong>Tryck efter rytmen:</strong> Du hör inräkningen och förebilden och trycker rytmen på <strong>tryckplattan</strong> (eller med <code>mellanslag</code>). <strong>Klick: på/av</strong> och <strong>Spela upp</strong> hjälper dig. På nivå 4 (<em>I blindo</em>) tystnar klicket under din omgång.</li>\n        <li><strong>Tryck rytmer direkt från noter:</strong> Här spelas inget upp i förväg. Du läser rytmen direkt i notsystemet och trycker den till metronomen efter 1 takts inräkning (nivå 4: <em>utan metronom</em>).</li>\n        <li><strong>Tidslinje:</strong> Efteråt ser du för varje slag om det var <code>exakt</code>, <code>nära</code>, <code>missat</code> eller <code>för mycket</code>.</li>\n        <li><strong>Groove, accenter &amp; mikrotiming:</strong> Nivå 1 skiljer på <em>groovestilar</em> (marsch, backbeat, synkop, swing, 3 mot 2), nivå 2 söker koskällans <em>offbeataccent</em> (<code>1</code>–<code>4+</code>), nivå 3 tränar <em>mikrotiming (±55 ms)</em> och nivå 4 <em>proffstiming (±28 ms)</em> (för tidigt, exakt ”i pocket” eller bakåtlutat).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tips för övningen &amp; kategoriprovet</h4>\n        <p>Börja på <strong>tryckplattan</strong> med <strong>klicket</strong> på i 80–95 BPM, och slå vid behov på automatisk fortsättning nere till vänster. När din inre puls sitter testar du dig <strong>i blindo</strong>, med <strong>noter utan metronom</strong>, i läget <strong>Bara lyssna</strong> eller i <strong>kategoriprovet</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Guide • Produktion & mixning","title":"Så fungerar produktions- & mixträningen","lead":"Träna ditt studioöra från grunderna rakt in i bandmixen: rena sinustoner och rosa brus-EQ samt stereobild, EQ-boost/cut, volymbalans, reverbdjup och kompression på riktiga flerspårsgrooves.","sections":"\n      <h3>Övningarna</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Känn igen frekvenser (sinuston):</strong> Hör en nivåmatchad sinuston mellan subbas (<code>63 Hz</code>) och luftig diskant (<code>12 kHz</code>) över <strong>5 band</strong>, <strong>8 oktavband</strong> eller <strong>12 band</strong> och placera den rätt. Med <strong>”Ref: 1 kHz”</strong> kalibrerar du örat när som helst.</li>\n        <li><strong>EQ-boost i rosa brus:</strong> I <strong>fri träning</strong> startar det rosa bruset direkt kontinuerligt med mål-EQ:n aktiv (Nivå 1: Bred EQ <code>+10 dB / Q 1,6</code>, Nivå 2: Oktav-EQ <code>+8,5 dB / Q 2,6</code>, Nivå 3: Kirurgisk <code>+7 dB / Q 4,2</code>). Via det övre kortet <strong>Neutralt</strong> eller knappen <strong>”Lyssna neutralt”</strong> växlar du när som helst mjukt till obearbetat brus. I läget <strong>Bara lyssna</strong> spelar appen först kort <em>neutralt brus</em>, sedan längre <em>EQ-höjningen</em> och visar automatiskt bandet efter en kort betänketid.</li>\n        <li><strong>Stereobild &amp; panorama:</strong> Lyssna på korta flerspåriga bandarrangemang (t.ex. <em>Soul-Funk, Akustisk Pop, Jazz-Bossa, Chamber-Pop</em>) och lokalisera målinstrumentet mellan vänster och höger: <strong>Nivå 1</strong> frågar efter <strong>5 zoner</strong> (<code>L 100 %</code> till <code>R 100 %</code>), <strong>Nivå 2</strong> förfinar till <strong>7 nyanser</strong>, <strong>Nivå 3</strong> använder ett <strong>steglöst reglage</strong> (<code>±15 %</code> tolerans) och <strong>Nivå 4</strong> låter dig placera <strong>3 instrument samtidigt</strong> på scenen. <strong>Slinga (loop)</strong> är aktiv automatiskt; med <strong>”V/H-test”</strong> kontrollerar du hörlurarnas sidor, och efter lösningen visar den <strong>halvrunda scenen</strong> samt <strong>”Hela mixen” / ”Solo”</strong> hela mixen.</li>\n        <li><strong>EQ i bandmix (Boost &amp; Cut):</strong> Hör parametriska EQ-ingrepp direkt på bandets summa eller på ett enskilt spår – från <strong>5 huvudband (+Boost)</strong> via <strong>Boost &amp; Cut</strong> och <strong>7 band</strong> till <strong>Enskilt spår i mix</strong> (med direkt A/B-växling mot <strong>Neutralt</strong> och solo-jämförelse efter lösningen).</li>\n        <li><strong>Volymbalans:</strong> Bedöm nivåavvikelser för ett instrument i <strong>5 eller 7 dB-zoner</strong>, eller dra på <strong>nivå 3 och 4</strong> ett eller två instrument med <strong>live-faders</strong> exakt till den balanserade referensmixen (<code>±1,5 dB</code> tolerans).</li>\n        <li><strong>Reverbdjup &amp; rum:</strong> Hör den tredje dimensionen i mixen – hur nära eller långt bak ett instrument sitter i rummet (<strong>3 eller 4 djuplager</strong>), skilj mellan <strong>rumsstorlekar</strong> (<em>Torr · Litet rum · Plåt · Stor sal</em>) och placera på <strong>nivå 4</strong> <strong>3 instrument</strong> framifrån och bakåt i rummet.</li>\n        <li><strong>Kompression &amp; dynamik:</strong> Träna dynamiklyssning utan volymtrick (med automatisk nivåkompensation): känn igen den komprimerade mixen i <strong>A/B-jämförelse</strong>, skilj på <strong>kompressionsstyrka</strong>, <strong>attacktid</strong> (<em>Snabb / mjuk</em> vs. <em>Långsam / snärtig</em>) och <strong>dynamikkaraktär</strong> (<em>Punchy · Mjuk · Pumpande</em>) – efter lösningen med överföringskurva och live gain-reduction-mätare.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hörlurar, hörselskydd &amp; prov</h4>\n        <p>För <strong>Stereobild &amp; panorama</strong> rekommenderas slutna eller öppna <strong>hörlurar</strong> (eller väl placerade studiomonitorer); bandmixövningarna är dessutom kalibrerade så att skillnaderna hörs tydligt även på språng med mobila enheter. En inbyggd -14 dBFS skyddslimiter, nivåutjämning runt 2–4 kHz och mjuka övergångar förhindrar tröttande toppar. Efter ett fel svar hjälper <strong>Varför? (med lösning)</strong>, direkt <strong>Neutralt</strong>-jämförelse samt i stereobilden en mjuk <strong>fokuslyftning</strong> av målinstrumentet. När du känner dig säker kan du testa dig själv i <strong>Kategoriprovet</strong> – hela vägen upp till studiomixproven på <strong>Nivå 5 (EQ &amp; balans)</strong> och <strong>Nivå 6 (Rum &amp; dynamik)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Guide • Skalor & modus","title":"Så fungerar skal- & modusträningen","lead":"Slipp torrt pluggande av fingersättningar: hör varje kyrkotonart i levande klangfärg, förankrad på en och samma grundton eller transponerad mellan tonarter, och om du vill med en liggande grundtonsmatta av stråkar under.","sections":"\n      <h3>Övningarna i en överblick</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Känn igen modus / skala:</strong> Efter den neutrala <strong>ankarkvinten</strong> (grundton + kvint utan ters) spelas skalan med 8 toner uppåt: nivå 1 frågar efter de 4 grundläggande modusen (<code>jonisk, eolisk, dorisk, mixolydisk</code>), nivå 2 alla 7 kyrkotonarter i <code>C</code> och nivå 3 alla 7 med växlande grundton.</li>\n        <li><strong>Karaktärston och klangfärg:</strong> Efter ankarkvinten lyfter en kort vändning fram karaktärstonen (<code>♯4</code> lydisk, <code>♭7</code> mixolydisk, <code>♮6</code> dorisk, <code>♭2</code> frygisk eller ledtonen <code>♮7</code> i <strong>harmonisk moll</strong>), uppdelat i nivå 1 (durmodus), nivå 2 (mollmodus) och nivå 3 (alla 7 + harmonisk moll på fria grundtoner).</li>\n        <li><strong>Modala kadenser och ackordslingor:</strong> Slingor (t.ex. <code>i – IV</code> dorisk, <code>I – ♭VII</code> mixolydisk, <code>I – II</code> lydisk, <code>i – ♭II</code> frygisk), först 4 standardslingor i <code>C</code> (nivå 1) och sedan alla 6 modala ackordslingor transponerade (nivå 2). En ackordslinga är här en kort ackordföljd som låter modusets färg höras.</li>\n        <li><strong>Spela skalor och modus:</strong> Spela skalan som visas steg för steg uppåt, på ditt keyboard eller på klaviaturen på skärmen. Efter dur och moll kommer kyrkotonarterna, sedan harmonisk och melodisk moll och pentatonik.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Grundtonsmatta, ankarkvint &amp; jämförelser</h4>\n        <p>Jämför i början modus från <strong>samma grundton</strong> (t.ex. <strong>C-jonisk</strong> och <strong>C-mixolydisk</strong>). Med knappen <strong>”Grundtonsmatta: på/av”</strong> lägger du en genomgående stråkmatta under varje uppgift. Ett tryck på <strong>”Ankarkvint”</strong> (eller det vänstra kortet) spelar den neutrala kvintramen, och efter ett fel hör du med <strong>Ditt val</strong> och <strong>Rätt svar</strong> båda modusen över samma grundton. Även <strong>Slinga</strong>, <strong>Bara lyssna</strong> och <strong>kategoriprovet</strong> finns.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Guide • Sång","title":"Så fungerar sång- & rösträningen","lead":"Perfekt inför körrepetitionen, sånglektionen eller egen övning: välj ett av 5 röstomfång (SATB) och starta ett av 7 strukturerade program, från intensiva andningsövningar och steglösa sirener till skalor, arpeggion och körklang.","sections":"\n      <h3>De 7 programmen &amp; 4 faserna</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 program att välja på:</strong> Starta efter tid och mål <strong>Arpeggio- och registerträning</strong>, <strong>Skalor (dur och moll)</strong>, <strong>Andning och stöd</strong> (avslappning 4–7–8, Farinellis andningstrappa 4–10 s, lång väsande utandning upp till 20 s &amp; staccatoflöde), <strong>Sirener och registerflöde</strong> (steglöst glidande med livekurva), <strong>Kompakt uppvärmning (cirka 3 min.)</strong>, <strong>Komplett uppsjungning på 5 minuter</strong> eller <strong>Körandning och intonation</strong>.</li>\n        <li><strong>Fas 1 – andning &amp; kropp:</strong> Den animerade andningsbollen med nedräkning i sekunder leder dig säkert genom magandning, 4–7–8, Farinellitrappan, lång väsning och impulser från mellangärdet.</li>\n        <li><strong>Fas 2 – resonans &amp; sirener:</strong> Mjukt nynnande / läppdrillar (<code>Mmm / Brrr</code>), steglösa <strong>sirenkurvor</strong> (kvint, oktav, berg-och-dalbana) för smidiga registerövergångar (passaggio) och suckar nedåt öppnar mjukt resonansrummet.</li>\n        <li><strong>Fas 3 &amp; 4 – skalor, arpeggion &amp; körklang:</strong> Hela oktavskalor i <strong>dur samt naturlig, harmonisk &amp; melodisk moll</strong> och arpeggion i treklanger och oktaver flyttas i halvtonssteg, anpassade för <strong>körens mellanläge, sopran, alt, tenor eller bas</strong>. Sedan följer vokalvandring (<code>O → Å → A → E → I</code>) och ett SATB-slutackord som byggs upp lager för lager.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Livereglage &amp; klaviatur</h4>\n        <p>Med knapparna högst upp byter du när som helst <strong>röstomfång (SATB)</strong>, <strong>klang</strong> (piano, piano + röst eller röst) och <strong>tempo</strong>. Med <strong>fasknapparna</strong> hoppar du direkt till enskilda avsnitt. Längst ner anpassar du varje övning med <strong>”−1 / +1 halvton”</strong> och <strong>”Igen”</strong>, eller så spelar du enskilda referenstoner själv på <strong>liveklaviaturen</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Guide • Notation & notläsning","title":"Så fungerar notläsningsträningen","lead":"Läs toner, intervall och ackord i olika klaver, skriv dem själv och notera det du hör.","sections":"\n      <h3>Läsa noter</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enskilda noter:</strong> I <strong>G-klav</strong>, <strong>basklav</strong>, <strong>altklav</strong>, <strong>tenorklav</strong> och <strong>Alla klaver blandade</strong> (byter var tredje not med en liten klavsignal) samt i <strong>dubbelsystemet</strong> med två rader (G-klav &amp; basklav tillsammans) lyser den aktuella målnoten till vänster. Tryck på den nere på klaviaturen. Vid träff flyttas raden mjukt vidare.</li>\n        <li><strong>Läsa ackord:</strong> Staplade treklanger &amp; septimackord visas direkt i notsystemet. I stället för enskilda tangenter väljer du bland <strong>brickor med ackordsymboler</strong> (t.ex. <code>E, Em, E7, Esus4</code>): nivå 1 i G-klav, nivå 2 i basklav, nivå 3 med omvändningar i båda klaverna och nivå 4 med alla typer &amp; septimackord.</li>\n        <li><strong>Läsa intervall:</strong> Melodiskt står noterna bredvid varandra, harmoniskt ovanför varandra. Räkna med båda noterna. Från nivå 3 räknas även kvaliteten. I slumpläget byts tonarten efter åtta notpar.</li>\n        <li><strong>Notläsning i tonarter:</strong> Läs hela fraser med fasta förtecken i början av systemet.</li>\n        <li><strong>Sjunga från bladet:</strong> Du hör starttonen och sjunger noterna i din egen takt. Mikrofonen kontrollerar tonhöjden.</li>\n        <li><strong>Misstag &amp; hoppa över:</strong> Fel tangenter eller brickor markeras och stoppar raden, så att du i lugn och ro kan kontrollera läge, klav eller omvändning. Med <strong>Hoppa över</strong> ser du lösningen och går vidare.</li>\n      </ul>\n\n      <h3>Skriv själv</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Skriva intervall:</strong> Tryck in den andra noten i systemet, välj dess förtecken och kontrollera den.</li>\n        <li><strong>Skriva ackord:</strong> Sätt ut de toner som saknas i sammanträngt läge ovanför basen. Vill du ändra något väljer du en ton längst ner.</li>\n        <li><strong>Skriva skalor:</strong> De åtta noterna står redan där. Sätt ut de kors och b-förtecken som saknas och lyssna på din skala innan du kontrollerar den.</li>\n      </ul>\n\n      <h3>Diktat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodiluckor:</strong> Hör hela melodin, välj en lucka och tryck in tonhöjden i systemet. Rytmen är given.</li>\n        <li><strong>Notera rytm:</strong> Skriv varje takt fritt på rytmraden, med notvärden, pauser, punkteringar, bindebågar och trioler.</li>\n        <li><strong>Melodidiktat (fritt):</strong> Välj notvärde och tryck in tonhöjden i notsystemet. Här skriver du både rytm och toner själv.</li>\n        <li><strong>Tvåstämmigt diktat:</strong> Två stämmor klingar tillsammans. I början noterar du en av dem, senare båda.</li>\n      </ul>\n\n      <h3>Musiklära och tabulatur</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bestäm tonarten:</strong> Läs av tonarten på förtecknen. Samma förtecken kan stå för dur eller moll.</li>\n        <li><strong>Känn igen skalan:</strong> Halvtonsstegen avslöjar typen.</li>\n        <li><strong>Läs taktarten:</strong> Varje klammer markerar ett slag. Så känner du till exempel igen två halvnotsslag i 2/2-takt (alla breve) och fyra fjärdedelsslag i 4/4-takt.</li>\n        <li><strong>Symboler och spelanvisningar:</strong> Dynamik, tempo, artikulation, ornament och formtecken som <strong>Segno</strong> och <strong>Coda</strong>. Vill du slå upp något finns <strong>Föredragsbeteckningar och symboler</strong> med ljudexempel under Kunskap.</li>\n        <li><strong>Tabulatur:</strong> Läs siffror och ackord för gitarr och bas, sätt grepp och skriv ner fraser på gehör. Det finns egna anvisningar för det.</li>\n      </ul>\n\n      <h3>Svårighetsnivåer &amp; fasta förtecken</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Enskilda noter:</strong> Nivå 1 (5 linjer &amp; 4 mellanrum), nivå 2 (<code>±2 hjälplinjer</code>), nivå 3 (<code>±3 hjälplinjer</code>) och nivå 4 med tillfälliga förtecken (<code>♯</code>/<code>♭</code> eller återställningstecken <code>♮</code> när en tonart är vald), med traditionellt (<code>H / B / Fiss</code>) eller internationellt skrivsätt (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Fasta förtecken (1–6 ♯/♭):</strong> Välj högst upp på urvalssidan, eller under övningen med knappen <strong>Tonart</strong>, enskilda tonarter eller växlande grupper (lätt, medel, alla 12). Förtecknen står i början av systemet precis som i ett riktigt nothäfte.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ljud, Bara lyssna &amp; prov</h4>\n        <p>Ovanför svaren stänger <strong>Notljud: på/av</strong> av ljudet om du vill läsa helt tyst. Längst ner spelar <strong>▶ Lyssna på tonen</strong> eller <strong>▶ Lyssna på ackordet</strong> den vänstra målnoten som frivillig hjälp. I <strong>kategoriprovet</strong> blir knappen i stället <strong>▶ Ankarton</strong> (<code>g'</code> / <code>f</code> / <code>c'</code>), så att lösningen inte avslöjas. Till höger startar <strong>Bara lyssna</strong> den automatiska genomläsningen i valt <strong>tempo</strong> (<em>mycket långsamt</em> till <em>mycket snabbt</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Guide • Tabulatur","title":"Så fungerar ”Läsa tabbar”","lead":"En tabb visar var du ska spela. Här lär du dig att namnge strängen och tonen.","sections":"\n      <h3>Så går en omgång till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Titta på första siffran:</strong> Det är alltid den första, tydliga siffran som gäller. De bleka siffrorna bakom kommer sedan.</li>\n        <li><strong>2. Svara:</strong> På nivå 1 trycker du på strängen, från nivå 2 på tonen på klaviaturen. Oktaven spelar ingen roll.</li>\n        <li><strong>3. Lyssna:</strong> Efter rätt svar klingar tonen och raden flyttas fram. Med <strong>Lyssna på tonen</strong> hör du den redan innan.</li>\n        <li><strong>4. Fel:</strong> Du får se hur du räknar dig fram till lösningen. Samma ställe kommer tillbaka senare.</li>\n      </ul>\n\n      <h3>De fyra nivåerna</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Nivå 1, linje och sträng:</strong> Överst ligger den höga e-strängen, underst den låga E-strängen. Sträng 1 är den högsta.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nivå 1, linje och sträng:</strong> Överst ligger den höga G-strängen, underst den låga E-strängen. Sträng 1 är den högsta.</li>\n        <li><strong>Nivå 2, toner till och med 3:e bandet:</strong> Räkna uppåt från den lösa strängen, varje band är ett halvtonssteg.</li>\n        <li><strong>Nivå 3, första läget med ♯ och ♭:</strong> Nu tillkommer alla toner till och med 4:e bandet.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Nivå 4, band 5 till 12:</strong> 5:e bandet låter som nästa högre lösa sträng, på G-strängen redan 4:e bandet. På 12:e bandet börjar strängens tonnamn om från början.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nivå 4, band 5 till 12:</strong> 5:e bandet låter som nästa högre lösa sträng. På 12:e bandet börjar strängens tonnamn om från början.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Öva utan ljud</h4>\n        <p>Med <strong>Notljud: på/av</strong> ovanför svaren stänger du av tonen efter svaret. <strong>Bara lyssna</strong> spelar upp siffrorna en efter en och säger lösningen.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Guide • Tabulatur","title":"Så fungerar ”Tabb på gehör”","lead":"Du hör en kort fras och kontrollerar vilken tabb som passar. Så märker du också när en siffra i en tabb från nätet inte stämmer.","sections":"\n      <h3>Så går en omgång till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lyssna:</strong> Tryck på <strong>Spela</strong>. Alla tre tabbarna börjar på samma ställe. <strong>Startton</strong> spelar bara första tonen, <strong>Fras</strong> hela frasen igen.</li>\n        <li><strong>2. Jämför:</strong> Leta upp ställena där tabbarna skiljer sig åt och lyssna extra noga just där.</li>\n        <li><strong>3. Svara:</strong> Tryck på tabben som passar. Sedan spelas frasen igen, och markeringen följer med. Ett tryck går direkt vidare.</li>\n        <li><strong>4. Fel:</strong> Siffran som avviker ramas in. Med <strong>Ditt val</strong> och <strong>Rätt svar</strong> jämför du båda. Samma fras kommer tillbaka senare.</li>\n      </ul>\n\n      <h3>De fyra nivåerna</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, upp eller ner:</strong> Tre eller fyra toner. Det avgörande är var melodin stiger och var den faller.</li>\n        <li><strong>Nivå 2, exakt på bandet:</strong> Fem toner. En siffra ligger ett eller två band fel, eller så har två toner bytt plats.</li>\n        <li><strong>Nivå 3, riff med rytm:</strong> En takt med fyra svaga inräkningsslag. Skaft och balkar visar vilka toner som är korta.</li>\n        <li><strong>Nivå 4, hitta felet:</strong> Nu finns bara en tabb, och en siffra i den är fel. Hitta tonen som låter annorlunda. Den första stämmer alltid. Efter ett fel jämför du <strong>Som i tabben</strong> med <strong>Spelat</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>För snabbt?</h4>\n        <p>Sänk tempot. Det hjälper att nynna med: den som sjunger en ton märker lättare om nästa ligger högre eller lägre.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Hör låga toner bra</h4>\n        <p>Använd helst hörlurar. Ur mobilens högtalare hörs låga bastoner bara svagt.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Guide • Tabulatur","title":"Så fungerar ”Speltecken”","lead":"Siffror talar om var du ska sätta fingrarna. Tecken talar om hur du spelar tonen. Här lär du dig båda formerna: i tryck och som de ser ut i tabbar på nätet.","sections":"\n      <h3>Så går en omgång till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Läs:</strong> Ibland ser du ett tecken och söker betydelsen, ibland är det tvärtom. <strong>Ledtråd</strong> ger dig ett tips.</li>\n        <li><strong>2. Svara:</strong> Sedan visas tecknets namn och du får höra hur det låter. Innan dess skulle båda avslöja lösningen.</li>\n        <li><strong>3. Fel:</strong> Du får veta vilket tecken ditt val hör till och kan försöka igen. Båda kommer tillbaka senare.</li>\n      </ul>\n\n      <h3>Nivå 1: grundtecken</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lös sträng</strong> <code>0</code>: Du spelar strängen utan att trycka ner den.</li>\n        <li><strong>Dämpad ton</strong> <code>x</code>: Greppfingrarna rör bara vid strängen. Det klickar till, utan klar ton.</li>\n        <li><strong>Siffror ovanpå varandra:</strong> Alla toner slås an samtidigt.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Du slår bara an den första tonen. För den andra slår ett greppfinger ner på strängen.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Du drar av fingret, och den lägre tonen klingar.</li>\n        <li><strong>Slide</strong> <code>5/7</code> och <code>7&#92;5</code>: Fingret glider på strängen till nästa siffra, uppåt eller nedåt.</li>\n        <li><strong>Bending</strong> <code>7b8</code>: Du drar strängen åt sidan tills tonen stiger.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Greppfingret rör strängen lite fram och tillbaka, så att tonen darrar.</li>\n      </ul>\n\n      <h3>Nivå 2: fler tecken</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Halvtonsbending</strong> <code>7b8</code>: Pilen är märkt ½. Du drar upp en halvton, lika mycket som ett band.</li>\n        <li><strong>Heltonsbending</strong> <code>7b9</code>: Pilen är märkt ”full”. Du drar upp en helton, lika mycket som två band.</li>\n        <li><strong>Bending med release</strong> <code>7b9r7</code>: Du drar upp och släpper tillbaka strängen igen.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Handflatans kant vilar lätt på strängarna vid stallet. Det låter kort och dovt. Den streckade linjen visar hur länge.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Tonerna får klinga ut och överlappar varandra.</li>\n        <li><strong>Flageolett</strong> <code>&lt;12&gt;</code>: Du rör vid strängen precis ovanför bandstaven utan att trycka ner den. Tonen klingar ljust som en klocka.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Ett finger på anslagshanden slår ner på bandet.</li>\n        <li><strong>Drill</strong> <code>5tr7</code>: Du växlar snabbt mellan två toner.</li>\n        <li><strong>Nedslag</strong> <code>d</code>: Du slår an nedåt, mot golvet. I tryck är tecknet kantigt och öppet nedtill.</li>\n        <li><strong>Uppslag</strong> <code>u</code>: Du slår an uppåt. I tryck ser tecknet ut som ett V.</li>\n        <li><strong>Siffra inom parentes</strong> <code>(5)</code>: Tonen klingar bara vidare, eller så spelar du den svagt. Vad som menas står i teckenförklaringen.</li>\n      </ul>\n\n      <h3>Nivå 3: på gehör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lyssna:</strong> Alla svar börjar på samma band. Lyssna noga och välj det tecken som passar.</li>\n        <li><strong>Uppåt:</strong> Vid hammer-on hoppar den andra tonen upp utan nytt anslag, vid slide glider den band för band och vid bending stiger den steglöst.</li>\n        <li><strong>Nedåt:</strong> Hör du ett andra anslag? Då slås båda tonerna an. Vid pull-off hoppar tonen direkt ner. Vid slide hör du tonen på bandet emellan en kort stund.</li>\n        <li><strong>En ton:</strong> Ligger den still, darrar den eller stiger den ett eller två band?</li>\n        <li><strong>Jämför:</strong> Efter ett fel spelar du upp båda klangerna med <strong>Ditt val</strong> och <strong>Rätt svar</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ingen fast standard</h4>\n        <p>Tabbar är inte enhetliga. Samma tecken kan se olika ut eller betyda något annat. Ofta finns en teckenförklaring i början eller slutet, och då är det den som gäller.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Guide • Tabulatur","title":"Så fungerar ”Ackord i tabb”","lead":"I en tabb är ett ackord ett mönster av siffror. Här lär du dig känna igen mönstret med en enda blick i stället för att läsa varje siffra.","sections":"\n      <h3>Så går en omgång till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Titta:</strong> Siffror ovanpå varandra slår du an tillsammans, siffror bredvid varandra efter varandra. På en linje utan siffra klingar strängen inte med.</li>\n        <li><strong>2. Lyssna om du vill:</strong> <strong>Lyssna på ackordet</strong> spelar greppet. Då hör du också om det låter som dur eller moll.</li>\n        <li><strong>3. Svara:</strong> Tryck på namnet som passar. Sedan visas tonerna i greppet.</li>\n        <li><strong>4. Fel:</strong> Du får veta hur du skulle känna igen ackordet du valde. Med <strong>Ditt val</strong> och <strong>Rätt svar</strong> jämför du hur båda låter.</li>\n      </ul>\n\n      <h3>De fyra nivåerna</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, öppna grepp:</strong> Åtta grepp med lösa strängar, först tillsammans, sedan ton för ton.</li>\n        <li><strong>Nivå 2, septimackord:</strong> Åtta öppna grepp med septima. Den ger klangen spänning.</li>\n        <li><strong>Nivå 3, brutna:</strong> Grepp från nivå 1 och 2 som plockmönster. Sätt ihop siffrorna till ett grepp igen i huvudet.</li>\n        <li><strong>Nivå 4, barré och powerackord:</strong> Här kan du flytta formen, och namnet följer med. Ett powerackord har bara grundton och kvint, därför är det varken dur eller moll.</li>\n      </ul>\n\n      <h3>Det här kan du titta efter</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Den understa siffran:</strong> I alla grepp i den här övningen är den lägsta tonen grundton.</li>\n        <li><strong>Samma siffror, andra strängar:</strong> E-dur och a-moll har nästan samma sifferbild. I a-moll ligger den en linje högre.</li>\n        <li><strong>Dur eller moll:</strong> Skillnaden är en enda siffra, ett band ifrån.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ett ackord, många grepp</h4>\n        <p>Varje ackord går att ta på flera ställen. På nivå 1 till 3 ser du alltid samma grepp, på nivå 4 vissa ackord på två ställen. Fler hittar du på greppbrädan under ”Verktyg”.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Guide • Tabulatur","title":"Så fungerar ”Sätt greppen”","lead":"Här är det du som placerar: du läser en ton eller ett ackord och trycker på sträng och band på greppbrädan.","sections":"\n      <h3>Så går en omgång till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Läs:</strong> Du får en ton eller ett ackord. Greppbrädan ligger som i tabben, med den höga strängen överst.</li>\n        <li><strong>2. Sätt:</strong> Tryck på sträng och band. Varje ton klingar. Vid ackord gör ett andra tryck tonen till ett <strong>X</strong>: den strängen spelar du inte. Ett tredje tryck tömmer fältet igen. Ett annat band på samma sträng flyttar fingret.</li>\n        <li><strong>3. Rättning:</strong> Toner räknas direkt. Vid ackord trycker du på <strong>Kontrollera</strong> när greppet är klart.</li>\n        <li><strong>4. Fel:</strong> Bara det som inte stämmer markeras. Med <strong>Rätt svar</strong> hör du sedan hur ackordet ska låta. Med <strong>Nästa</strong> visar du lösningen.</li>\n      </ul>\n\n      <h3>De fem nivåerna</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, en ton:</strong> Stamtoner till och med 4:e bandet. Ett rätt ställe räcker, ringarna visar sedan de andra.</li>\n        <li><strong>Nivå 2, alla ställen:</strong> Alla tolv toner i utsnitt upp till 12:e bandet. Här letar du upp varje ställe där tonen finns.</li>\n        <li><strong>Nivå 3, öppna grepp:</strong> Åtta ackord med lösa strängar.</li>\n        <li><strong>Nivå 4, septimackord:</strong> Åtta öppna grepp med septima.</li>\n        <li><strong>Nivå 5, barré och powerackord:</strong> Flyttbara former upp till 9:e bandet, utan lösa strängar.</li>\n      </ul>\n      <p>Nivå 1 och 2 finns även för bas, ackordnivåerna bara för gitarr.</p>\n\n      <h3>När ett grepp räknas</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bara ackordtoner:</strong> Ingen ton hör hemma någon annanstans, och ingen saknas. I septimackord får kvinten saknas, som i det vanliga C7.</li>\n        <li><strong>Grundtonen underst:</strong> Den lägsta tonen är grundtonen.</li>\n        <li><strong>Spelbart:</strong> Fyra fingrar räcker. Det behöver inte vara det vanligaste greppet, och ofta räcker tre strängar.</li>\n        <li><strong>Tysta strängar:</strong> En sträng med X och en orörd sträng räknas lika, ingen av dem klingar. X:et hjälper dig att tänka men är inget krav. En lös sträng som klingar med har en 0:a.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tangentbordet</h4>\n        <p>Med piltangenterna rör du dig över greppbrädan, Enter eller mellanslag trycker på fältet och Delete tömmer strängen. Är kortkommandon påslagna sätter en siffra bandet direkt på den aktuella strängen.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Guide • Tabulatur","title":"Så fungerar ”Tabbdiktat”","lead":"Du hör en kort fras och skriver ner den som tabb, ton för ton. Det är precis vad du behöver för att plocka ut låtar på gehör.","sections":"\n      <h3>Så går en omgång till</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lyssna:</strong> Frasen spelas direkt. Med <strong>Lyssna på frasen</strong> hör du den så ofta du vill. En markering följer med i tabben och visar vilken ton som klingar just då.</li>\n        <li><strong>2. Skriv:</strong> Tryck på sträng och band på greppbrädan. Tonen klingar, siffran hamnar på den markerade platsen i tabben och nästa plats står på tur.</li>\n        <li><strong>3. Jämför:</strong> <strong>Min tabb</strong> spelar det du har skrivit hittills. Tryck på en plats i tabben för att höra och ändra den. Raderingsknappen tar bort en ton igen.</li>\n        <li><strong>4. Kontrollera:</strong> Rättningen sker först med <strong>Kontrollera</strong>. Det som stämmer får en bock och står kvar. För den första felaktiga tonen får du veta om den är för hög eller för låg.</li>\n      </ul>\n      <p>Med <strong>Nästa</strong> visar du lösningen och ser hela tabben.</p>\n\n      <h3>De fyra nivåerna</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivå 1, kort fras:</strong> Tre eller fyra toner. Den första står redan där.</li>\n        <li><strong>Nivå 2, fem toner:</strong> Små melodier. Den första tonen står redan där.</li>\n        <li><strong>Nivå 3, riff:</strong> En takt. Rytmen står under linjerna, du letar upp tonerna. Fyra svaga fjärdedelar räknar in.</li>\n        <li><strong>Nivå 4, utan startton:</strong> Melodier och riff där du hittar även den första tonen själv.</li>\n      </ul>\n\n      <h3>När en ton räknas</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Klangen avgör:</strong> Många toner finns på flera strängar. Varje ställe som låter lika högt är rätt.</li>\n        <li><strong>Utsnittet hjälper:</strong> Alla toner i frasen ligger inom de fem band du ser.</li>\n        <li><strong>Första försöket räknas:</strong> Därefter får du rätta i lugn och ro.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>För bas</h4>\n        <p>Använd helst hörlurar. Ur mobilens högtalare hörs låga bastoner bara svagt.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Med tangentbordet</h4>\n        <p>Med piltangenterna rör du dig över greppbrädan, Enter eller mellanslag skriver tonen och Delete raderar den. Är kortkommandon påslagna skriver en siffra bandet direkt på den aktuella strängen.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_SV = [{"category":"drumset","tag":"Trumset • djupt fundament","tagClass":"tag-peach","name":"Bastrumma / kick","role":"Tyngd & tryck i magen (botten ~50–120 Hz)","earTip":"Djup, torr duns på de tunga slagen. Tillsammans med basen bildar den grunden.","desc":"Den största trumman i setet, spelas med fotpedal. Markerar de tunga slagen (oftast 1 & 3, eller jämnt på alla fyra i dansmusik) och låser tajt ihop med basen.","rhythmKey":"inst-kick","btnLabel":"Lyssna på bastrummans puls"},{"category":"drumset","tag":"Trumset • backbeat","tagClass":"tag-peach","name":"Virveltrumma","role":"Tydlig accent på slag 2 & 4","earTip":"Kort, piskande smäll mitt i mixen. Ger nästan alla pop- och rockbeats sin ryggrad.","desc":"Metallsejaren spänd över det undre skinnet surrar vid slaget och ger den skarpa smällen i pop och rock, diskreta ghost notes och tajta virvlar.","rhythmKey":"inst-snare","btnLabel":"Lyssna på virvelslag & virvel"},{"category":"drumset","tag":"Trumset • cymbaler","tagClass":"tag-peach","name":"Hi-hat & cymbaler (ride / crash)","role":"Fin underdelning & markering av delar","earTip":"Silvrigt, ljust skimmer högst upp i spektrumet. Stängd är den tajt och kort, öppen bred och frasande.","desc":"Två cymbaler som styrs med foten (hi-hat) tickar flytande åttondelar eller sextondelar. Den stora ridecymbalen bär jazzens skimrande swing, och crashcymbaler tänder refrängens första slag.","rhythmKey":"inst-hat","btnLabel":"Lyssna på hi-hatpuls"},{"category":"drumset","tag":"Trumset • melodiska fills","tagClass":"tag-peach","name":"Pukor (häng- & golvpuka)","role":"Övergångar, fills & rullande löpningar","earTip":"Runda, ihåliga trumslag utan surrande sejare, som faller stegvis från högt till lågt.","desc":"Trummor i olika storlekar utan sejare. Stämda från högt till lågt rullar de nedåt i tonhöjd och leder från versen till refrängen.","rhythmKey":"inst-toms","btnLabel":"Lyssna på ett pukfill"},{"category":"world","tag":"Handslagverk • allround","tagClass":"tag-lilac","name":"Cajón (lådtrumma)","role":"Bärbart akustiskt minitrumset","earTip":"Växlar mellan varm, träig basduns i mitten och torr virvelsmäll nära överkanten.","desc":"En trälåda från Peru som du sitter på. Slag nära mitten ger en djup duns som en bastrumma, och slag på överkanten får sejare på insidan att smattra.","rhythmKey":"inst-cajon","btnLabel":"Lyssna på cajóngroove"},{"category":"world","tag":"Handslagverk • latin & pop","tagClass":"tag-lilac","name":"Congas & bongos","role":"Rullande grooves & utsmyckningar","earTip":"Varma trumpar med tydlig tonhöjd, spelade med händerna. Rullande och organiska i stället för metalliska.","desc":"Höga afrokubanska handtrummor i par. Congas bär sjungande, rullande tumbaogrooves, medan de mindre bongotrummorna glittrar ovanför med skarpa, höga accenter.","rhythmKey":"inst-conga","btnLabel":"Lyssna på congatumbao"},{"category":"world","tag":"Handslagverk & orkester","tagClass":"tag-lilac","name":"Djembe, darbuka & orkesterpukor","role":"Dynamik från viskning till åska","earTip":"Piskande höga slag bredvid en fyllig djup duns. På pukor hör du till och med en klar, bestämd tonhöjd.","desc":"Bägarformade trummor som västafrikansk djembe förenar djupa bastoner med smällande slaps. I symfoniorkestern ger pedalstämda pukor dånande rytmer en bestämd tonhöjd.","rhythmKey":"inst-djembe-timpani","btnLabel":"Lyssna på djembe & pukor"},{"category":"world","tag":"Stavspel • melodiskt slagverk","tagClass":"tag-lilac","name":"Marimba, xylofon, vibrafon & klockspel","role":"Rytm med hela melodier & ackord","earTip":"Marimban låter varm, träig och kort. Vibrafonen skimrar mjukt och metalliskt med ett svävande motortremolo.","desc":"Stavar av trä eller metall ligger som en pianoklaviatur, oftast med resonansrör under (klockspelet klarar sig utan). <strong>Marimba</strong> (djup, varm) och <strong>xylofon</strong> (ljus, torr) är av hårt trä, medan <strong>vibrafon</strong> (med pedal &amp; motortremolo, älskad i jazz) och <strong>klockspel</strong> är av metall.","demos":[{"label":"Marimba (träarpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (jazzskimmer)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Taktpinnar • trä","tagClass":"tag-sage","name":"Claves & woodblock","role":"Genomträngande klick som håller kursen","earTip":"Extremt torrt, högt träklick utan efterklang, som skär rakt igenom även den starkaste blåssektion.","desc":"Två välklingande pinnar av hårt trä slås mot varandra. De ryms i handen, men det ljusa klicket skär genom ett helt storband. De bildar 3–2-son-clave, ryggraden i salsa och latingroove.","rhythmKey":"inst-clave","btnLabel":"Lyssna på 3–2-son-clave"},{"category":"small","tag":"Småslagverk • flöde","tagClass":"tag-sage","name":"Shaker, maracas & tamburin","role":"Rörelse, tempo & mjuk matta","earTip":"Jämnt, finkornigt fras i de höga frekvenserna som håller pulsen i glidande rörelse framåt.","desc":"Shakers fyllda med små kulor väver löpande sextondelar som fyller luckorna mellan bastrumma och virvel och ger driv även åt långsamma låtar.","rhythmKey":"inst-shaker","btnLabel":"Lyssna på shakermatta"},{"category":"small","tag":"Småslagverk • metall","tagClass":"tag-sage","name":"Koskälla, agogô & triangel","role":"Tydliga offbeats & glanspunkter","earTip":"Ljust, lätt dämpat metallslag med en omisskännlig klang som hoppar rakt ut ur mixen.","desc":"Genomträngande metallfärger, älskade i funk, disco och latinhookar, med agogôklockornas fråga och svar på två toner.","rhythmKey":"inst-cowbell","btnLabel":"Lyssna på koskällsriff"},{"category":"small","tag":"Lätt att missa!","tagClass":"tag-sage","name":"Elbas, kontrabas & kompgitarr","role":"Bryggan mellan rytm & harmonik","earTip":"Låga bastoner låser direkt mot bastrumman, medan korta gitarrackord på slag 2 & 4 fungerar som en extra virvel.","desc":"Groove är inte bara till för trummisar! Bastrumma och bas smälter ihop till kompsektionens motor, och korta dämpade anslag på gitarr eller Clavinet fungerar precis som slagverk med tonhöjd.","ensembleKey":"ens-rhythm-section","btnLabel":"Lyssna på hela kompsektionen"}];
const INSTRUMENT_MODULES_DATA_SV = {"strings":{"title":"Stråkinstrument","subtitle":"Stråkens fysik, orkesterns stråkfamilj, omfång & spelsätt","intro":{"tag":"Fysik & konstruktion","tagClass":"tag-peach","chip":"Helmholtzrörelsen","heading":"Hur uppstår stråkklangen?","body":"En stråke med tagel gnids in med <em>harts</em>. När den dras över strängen uppstår en pytteliten cykel av fäste och glidning: stråken drar med sig strängen en kort stund, den glider tillbaka och fångas igen, hundratals gånger i sekunden. <em>Stallet</em> av trä för över svängningen till granlocket på den ihåliga resonanslådan, medan ljudpinnen och basbjälken inuti ger den typiska klangen. Eftersom stråkinstrumenten saknar band kan musikerna intonera helt steglöst och rent."},"items":[{"name":"Violin (fiol)","tag":"Stråkarnas sopran","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvinter: g – d¹ – a¹ – e²","role":"Huvudmelodi, briljans & virtuositet","earTip":"Strålande, sjungande och rörlig i stråkarnas högsta register. Snabba löpningar går lekande lätt.","desc":"Familjens högsta och rörligaste medlem. I orkestern delas fiolerna upp i förstafioler (ofta med höga melodier) och andrafioler (mellanstämmor och harmonik). De korta, lätta strängarna svarar direkt även i blixtsnabba passager.","demos":[{"label":"Violin med stråke (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violin knäppt (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola (altfiol)","tag":"Stråkarnas alt","tagClass":"tag-sage","range":"c – e³","tuning":"Kvinter: c – g – d¹ – a¹","role":"Harmoniskt hjärta & mörka motmelodier","earTip":"Mjukare, mer sammetslen och lite mer beslöjad och melankolisk än violinen. Den varma länken i mitten.","desc":"Stämd en kvint lägre än violinen och skrivs traditionellt i <em>altklav</em>. Kroppen är lite mindre än vad fysiken egentligen kräver för det låga registret, och just det ger violan dess typiskt mörka, sammetslena och uttrycksfulla ton.","demos":[{"label":"Viola (sammetslent legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncell (cello)","tag":"Tenor & baryton","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvinter: C – G – d – a","role":"Fyllig grund & lyriska solomelodier","earTip":"Förbluffande nära den mänskliga sångrösten: djup, fyllig och jordig i botten, varm och passionerad i höjden.","desc":"En hel oktav under violan och mycket nära människans röstomfång. De låga strängarna ger djup värme, medan den ljusa a-strängen sjunger gripande solon från baryton till tenor.","demos":[{"label":"Cellokantilena (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabas","tag":"Djupt fundament","tagClass":"tag-peach","range":"E₁ (eller C₁) – g¹ (klingande)","tuning":"Kvarter: E₁ – A₁ – D – G","role":"Orkesterns bas & walking bass i jazz","earTip":"Djupt, jordigt morrande med stråke, eller en rund och träig puls när den knäpps i en walking bass.","desc":"Stäms i <em>kvarter</em> i stället för kvinter, så att avstånden går att greppa, och klingar <strong>en oktav lägre</strong> än noterat. Med långsam stråke ger den orkestern stort djup, och knäppt i pizzicato driver den jazz och akustisk swing.","demos":[{"label":"Kontrabas arco (orkester)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Walking bass i jazz (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardingfela & elfiol","tag":"Historiskt, folkligt & elektriskt","tagClass":"tag-sage","range":"A₁ – a⁴ (beroende på typ)","tuning":"Gamba: 6–7 strängar med band • elfiol: som violin","role":"Tidig musik, nordisk folkmusik & rock/pop live","earTip":"Gambor låter silvriga, intima och spröda. Hardingfelans resonanssträngar lägger till ett skimrande sken. Elfioler tar emot effekter precis som en elgitarr.","desc":"Före den moderna violinfamiljen dominerade <em>gambor</em> med 6–7 sensträngar och band under renässansen och barocken. I Norge berikar <em>hardingfelan</em> klangen med resonanssträngar som svänger med. Moderna <em>elfioler</em> och <em>elcellor</em> klarar sig utan resonanslåda och använder pickuper plus reverb, delay eller distorsion.","demos":[{"label":"Lyssna på eteriska flageoletter","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"De viktigaste spelsätten för stråkar i direkt jämförelse","facts":[{"title":"Arco & pizzicato","text":"<em>Arco</em> betyder med stråke, för sammanhängande linjer. <em>Pizzicato</em> betyder knäppt med fingret, för korta, varma och perkussiva toner."},{"title":"Spiccato & martelé","text":"<em>Spiccato</em> låter stråken studsa lätt på strängen och låter pärlande. <em>Martelé</em> har en skarp ansats med tydligt bett."},{"title":"Tremolo & sul ponticello","text":"Snabba stråkdrag fram och tillbaka skapar darrande spänning (klassiskt i film). Med stråken alldeles intill stallet (<em>sul ponticello</em>) blir klangen glasartad och spöklik."},{"title":"Flageolett & con sordino","text":"En lätt beröring vid strängens svängningsnoder lockar fram kusliga, klockliknande övertoner. En sordin på stallet (<em>con sordino</em>) beslöjar tonen till silke."}],"demos":[{"label":"Arco (med stråke)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (studsande)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (spänning)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (dämpat)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Träblåsinstrument","subtitle":"Luftström, enkelt & dubbelt rörblad, klangfärger & saxofon","intro":{"tag":"Luftpelarens akustik","tagClass":"tag-sage","chip":"3 sätt att skapa ton","heading":"Varför en saxofon av metall räknas som träblås","body":"Det är inte materialet som avgör (moderna flöjter är av silver eller guld, saxofoner av mässing) utan <strong>hur tonen bildas och tonhålen</strong>: antingen delas en luftström mot en vass kant (flöjter), eller så vibrerar ett eller två fjädrande rörblad i munstycket och sätter luftpelaren i svängning."},"items":[{"name":"Tvärflöjt & piccolaflöjt","tag":"Luftström (utan rörblad)","tagClass":"tag-peach","range":"c¹ – d⁴ (piccola d² – c⁵)","tuning":"Klingar i C (piccola +1 oktav)","role":"Silvriga överstämmor, drillar & fågelsång","earTip":"Luftig, klar, silvrig ton med ett lätt andningsbrus och nästan ingen skärpa. Renare än alla instrument med rörblad.","desc":"Luften delas mot munhålets kant och svänger snabbt in och ut. Låga toner låter andningsnära och mörka, medan den tredje oktaven skär igenom med silvrig briljans. Den lilla piccolaflöjten når ofta högst av hela orkestern.","demos":[{"label":"Tvärflöjt (lyriskt legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blockflöjt & panflöjt","tag":"Blockflöjter & rörflöjter","tagClass":"tag-sage","range":"f – d⁴ (bas- till sopranblockflöjt, klingande)","tuning":"Oftast C (sopran/tenor) eller F (alt/bas)","role":"Barock kammarmusik, folkmusik & nybörjare","earTip":"Direkt, rent träig och rak utan vibrato. Tydligare än en tvärflöjt, med en mjuk luftpuff i ansatsen.","desc":"I en <em>blockflöjt</em> leder ett fast träblock luften rakt mot en vass kant. En hel blockflöjtsfamilj räcker från pytteliten sopranino till manshög subbas. På en <em>panflöjt</em> har varje ton ett eget rör med sin egen längd.","demos":[{"label":"Blockflöjt (klar träklang)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboe & engelskt horn","tag":"Dubbelt rörblad (koniskt)","tagClass":"tag-lilac","range":"bess – a³ (engelskt horn i F: klingande e – c³)","tuning":"Oboe i C • ger kammartonen a¹","role":"Orkesterns stämton & gripande solon","earTip":"Känns igen direkt på sin samlade, lätt nasala och själfulla kärna, som skär tydligt genom hela orkestern.","desc":"Två tunna rörblad som är bundna mot varandra vibrerar i ett smalt koniskt trärör. Det ger en övertonsrik, intensiv och lite nasalt klagande ton. Eftersom tonen är så genomträngande och knappt går att stämma om i stunden stämmer hela symfoniorkestern efter <strong>oboens a¹</strong>. Engelskt horn är den större altsystern med päronformat klockstycke, gjord för vemodiga solon.","demos":[{"label":"Oboe (legato med dubbelt rörblad)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinett & basklarinett","tag":"Enkelt rörblad (cylindriskt)","tagClass":"tag-sage","range":"d – bess³ (klingande; basklarinett ner till Bess₁)","tuning":"Oftast i B♭ eller A (transponerande)","role":"Sammetslent djup till het jazz & klezmer","earTip":"Sammetslen, ihålig och träig i det låga registret (mest udda deltoner), klar, rund och rörlig i höjden.","desc":"Ett enda rörblad svänger mot ett fast munstycke på ett cylindriskt rör. Den akustiska egenheten: klarinetten beter sig som ett rör som är stängt i ena änden! Därför klingar nästan bara udda deltoner i det mörka <em>chalumeauregistret</em>, och vid överblåsning hoppar den inte en oktav utan en hel <strong>duodecima</strong> (oktav + kvint) uppåt.","demos":[{"label":"Klarinett (chalumeau → ljust)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagott & kontrafagott","tag":"Dubbelt rörblad (bas)","tagClass":"tag-peach","range":"Bess₁ – e² (kontrafagott från Bess₂)","tuning":"Klingar i C (vikt rör)","role":"Torr staccatobas & sjungande baryton","earTip":"Torr, spänstig och skälmsk i korta toner, varm och träig som en melankolisk baryton i legato.","desc":"Nästan 2,60 m koniskt rör viks till ett handigt format med en U-böj. I djupet ger fagotten torra, humoristiskt spänstiga staccaton. Bundet i mellanläget sjunger den varmt som en mänsklig baryton. Kontrafagotten klingar en oktav lägre än noterat och når ner till subkontra-B (Bess₂).","demos":[{"label":"Fagott staccato (torrt)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagott legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saxofonfamiljen (sopran, alt, tenor, baryton)","tag":"Modern brygga mellan trä och bleck","tagClass":"tag-lilac","range":"Beroende på typ ca Dess till ess³ (klingande)","tuning":"Oftast Ess (alt/baryton) eller Bess (sopran/tenor)","role":"Jazz, storband, funk, soul & popsolon","earTip":"Varmare och kraftigare än klarinetten, rundare än oboen, med ett omisskännligt röstlikt bett.","desc":"Uppfanns runt 1840 av Adolphe Sax som en akustisk korsning: klarinettens lättspelade rörblad möter ett vitt koniskt rör av mässing. Den överblåser vanligt till oktaven, har bleckets kraft och träblåsets rörlighet och glider fritt från viskande subtone till rått growl.","demos":[{"label":"Alt-/tenorsaxofon (bluesfras)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Klangjämförelse & transponerande blåsinstrument","facts":[{"title":"Samma ton a¹, fyra olika världar","text":"Hör här samma tonhöjd <strong>a¹ (440 Hz)</strong> direkt efter varandra: <em>flöjten</em> är luftig och ren, <em>oboen</em> samlad och nasal, <em>klarinetten</em> rund och ihålig och <em>saxofonen</em> varm och kraftig."},{"title":"Varför finns det Bess-, Ess- och F-instrument i noterna?","text":"För att musiker ska kunna byta mellan olika storlekar (t.ex. alt- och barytonsaxofon) med exakt samma fingersättning! Står det ett skrivet <em>C</em> för ett B♭-instrument klingar ett riktigt <em>Bess</em> (en helton lägre)."},{"title":"Klangblandning i orkestern","text":"Till skillnad från den enhetliga stråkfamiljen har varje träblåsinstrument ett tydligt eget övertonsmönster. Orkestratorer älskar att blanda dem: flöjt + oboe förenar glans och kärna, klarinett + horn ger smält sammet."}],"demos":[{"label":"Flöjt på a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboe på a¹ (stämton)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinett på a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofon på a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Bleckblåsinstrument","subtitle":"Naturtoner, ventiler, drag & sordiner i direkt jämförelse","intro":{"tag":"Läpparnas svängning","tagClass":"tag-lilac","chip":"Naturtoner + mekanik","heading":"Det är inte metallen som svänger, utan läpparna!","body":"I trumpet, horn, trombon och tuba är de surrande läpparna ett levande membran mot ett skål- eller trattformat munstycke. Utan nedtryckta ventiler ger instrumentet bara rörets naturliga <strong>övertonsserie</strong> (som ett signalhorn). <strong>Ventiler</strong> eller ett <strong>drag</strong> förlänger röret blixtsnabbt och öppnar för alla 12 kromatiska toner."},"items":[{"name":"Trumpet & flygelhorn","tag":"Högt bleck (cylindriskt eller koniskt)","tagClass":"tag-peach","range":"e – c³ (klingande)","tuning":"Oftast i B♭ eller C","role":"Fanfarglans, storbandsledare & strålande melodier","earTip":"Trumpeten strålar ljust, skarpt och fanfarlikt. På samma tonhöjd låter flygelhornet märkbart mjukare, mörkare och mer sammetslent.","desc":"Ungefär två tredjedelar av trumpetens rör är smalt cylindriskt innan det vidgas. Därför blir starka toner ljusa, bitska och strålande. Syskonet <em>flygelhorn</em> vidgas hela vägen och klär samma toner i mörk, varm balladsammet från jazzen.","demos":[{"label":"Trumpetfanfar (strålande)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flygelhorn (mjukt & mörkt)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Valthorn (F-horn / dubbelhorn)","tag":"Smalt koniskt + hand i klockstycket","tagClass":"tag-sage","range":"B₁ – f² (klingande)","tuning":"F/B♭-dubbelhorn","role":"Episka filmteman & orkesterns bindemedel","earTip":"Vidsträckt, ädelt och runt med mjuk ansats. Glöder som guld mellan träblås och bleck.","desc":"Utvecklat ur hoprullade jakthorn på ungefär 3,7 m. Eftersom hornet spelar högt upp i sin övertonsserie får det en ädel, glödande rundhet som binder ihop träblås och tungt bleck. Högerhanden i klockstycket gör tonen mörkare eller lockar fram ett metalliskt morrande (<em>stopptoner/cuivré</em>).","demos":[{"label":"Hornsignal (kvint & ters)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombon (tenor- & bastrombon)","tag":"Steglöst drag (7 lägen)","tagClass":"tag-lilac","range":"E – f² (med kvartventil ner till C, bastrombon ner till B₁)","tuning":"Grundstämning Bess, noteras klingande (inte transponerande)","role":"Fylliga ackordmattor, mjukt glissando & jazztryck","earTip":"Kraftigt, klart bleck i mellanregistret. Omisskännligt så fort draget glider steglöst från ton till ton.","desc":"I stället för ventiler förlänger ett U-format drag det cylindriska röret i 7 lägen, ett per halvton. Trombonister kan finjustera intonationen helt på gehör och spela omisskännliga steglösa <strong>glissandon</strong>.","demos":[{"label":"Trombon (lågt mellanregister)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Trombonglissando (drag)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & eufonium","tag":"Vid konisk bas","tagClass":"tag-peach","range":"D₁ – f¹ (kontrabastuba från Bess₂)","tuning":"I F, Ess, C eller Bess","role":"Majestätisk tyngd & mjuka låga harmonier","earTip":"Fyllig, rund och sammetsdjup utan vass klang. Bär hela blecksektionen som en mjuk kudde.","desc":"Mellan ungefär 3,7 m (F-tuba) och 5,5 m (B♭-tuba) vidgat koniskt rör ger en förbluffande varm, rund och mjuk grund utan metallisk skärpa. I blåsorkestern bildar tuban och det sjungande <em>eufoniet</em> det sammetslena fundamentet.","demos":[{"label":"Tubafundament (oktav + kvint)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Sordiner förvandlar blecket: direkt jämförelse","facts":[{"title":"Straight mute (rak sordin)","text":"Konformad sordin av aluminium eller fiber. Tar bort djupet och gör trumpet/trombon ljus, metallisk och skarp (jazz & filmmusik)."},{"title":"Harmon- / wah-wah-sordin","text":"Berömd genom Miles Davis: tätar klockstycket och lämnar bara ett litet rör öppet i mitten. Intimt och surrande, och när handen rör sig över röret uppstår det klassiska ”wah-wah”. Miles Davis själv tog bort röret."},{"title":"Cup mute & plunger","text":"En cup mute rundar av glansen till rökig mjukhet. Storbandsmusiker får bokstavligen blecket att ”prata” genom att öppna och stänga klockstycket med en <em>plunger</em> av gummi."}],"demos":[{"label":"Öppen trumpet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (rak)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon- / wah-wah-sordin","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Klaverinstrument","subtitle":"Hammare, plektrum, orgelpipor, elektromekanik & bälg","intro":{"tag":"Flerstämmiga mångsysslare","tagClass":"tag-peach","chip":"Styrs med tangenter","heading":"Samma klaviatur, helt olika ljudvärldar","body":"Det enda som piano, cembalo, piporgel, Fender Rhodes och dragspel har gemensamt är klaviaturen: 12 tangenter per oktav (7 vita, 5 svarta) låter en enda människa spela bas, hela ackord och melodi samtidigt. Vad som händer under huven när du trycker ner en tangent är fysikaliskt som natt och dag."},"items":[{"name":"Piano & konsertflygel","tag":"Anslagna strängar (hammarmekanik)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 tangenter • 27,5 – 4 186 Hz)","tuning":"Liksvävande med stretchstämning (~230 strängar)","role":"Universalinstrument i klassiskt, jazz, pop & låtskrivande","earTip":"Tydligt, dynamiskt hammaranslag och sedan en lång, naturlig utklingning. Uttrycksfullt från viskande svagt till dånande.","desc":"Filtklädda hammare <strong>slår an</strong> hårt spända stålsträngar (upp till 3 per ton!) och studsar genast tillbaka så att strängen klingar fritt. Med högerpedalen (<em>sustainpedalen</em>) lyfts alla dämmare samtidigt, och då skimrar även strängar som inte spelas med i resonans.","demos":[{"label":"Flygelklang (pedalarpeggio)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo","tag":"Knäppta strängar (plektrum)","tagClass":"tag-sage","range":"F₁ – f³","tuning":"Ofta historiska stämningar (Werckmeister / Vallotti)","role":"Generalbas i barocken & klar, silvrig ansats","earTip":"Metalliskt, silvrigt och snabbt knäppt med kort utklingning och nästan inga styrkeskillnader. Omisskännligt barock.","desc":"I stället för en hammare <strong>knäpper</strong> ett litet plektrum (förr korpfjäder, i dag Delrin) på strängen när du trycker ner tangenten. Fingerkraften ändrar knappt styrkan. Kontraster skapas med register (4', 8', koppel) och tunnare eller tätare ackord. Rikt på ljusa, höga övertoner.","demos":[{"label":"Cembalons silverklang","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Piporgel & harmonium","tag":"Aerofon (väderlådor & register)","tagClass":"tag-lilac","range":"Pedal ner till 32' (C₂ ≈ 16,4 Hz), stämmor upp till 1'","tuning":"Labial- & lingualpipor i olika fottal","role":"Monumental flerstämmighet med oändlig ton","earTip":"Tonen klingar inte av efter ansatsen. Den fyller rummet med samma styrka tills du släpper tangenten.","desc":"Organisten styr med händer (manualer) och fötter (pedal) ventiler under hundratals till tusentals pipor av metall och trä. <em>Labialpipor</em> fungerar som blockflöjter, <em>lingualpipor</em> (rörverk) surrar som klarinetter och trumpeter. En ton hålls i full styrka precis tills du lyfter fingret! <strong>Harmoniet</strong> bildar däremot tonen med fritt svängande metalltungor och är släkt med dragspel och munspel.","demos":[{"label":"Piporgel (full klang)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & stagepiano","tag":"Elektromekaniska klangstavar","tagClass":"tag-peach","range":"73 till 88 tangenter (E₁ – e⁴)","tuning":"Metallstavar (tines) över pickuper","role":"Jazz, neosoul, popballader & lo-fi","earTip":"Klockliknande, varm ansats (som ett sprött klockspel av metall) över en mjuk grundton, ofta med ett mjukt tremolo.","desc":"Legendariska <strong>Fender Rhodes</strong> slår med filt- eller gummihammare på riktiga metallstavar (<em>tines</em>), och ljudet fångas elektromagnetiskt som på en elgitarr. Svagt spelat låter det kristallklart och sammetslent, hårt anslaget kommer det typiska varma bettet, ”bark”. Moderna stagepianon återger Rhodes, Wurlitzer och konsertflygel i ett format som går att ta med till scenen.","demos":[{"label":"Fender Rhodes (neosoulvoicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","tag":"Tonhjul, dragreglar & funkkult","tagClass":"tag-sage","range":"2 manualer + baspedal (C – c⁴)","tuning":"9 dragreglar + roterande Leslie-högtalare","role":"Gospel, soul, jazztrio, funk & klassisk rock","earTip":"Tydligt perkussivt klick i ansatsen, krämiga orgelövertoner och virvlande Leslie-skimmer.","desc":"<strong>Hammond B3</strong> blandar med 9 <em>dragreglar (drawbars)</em> sinustoner som skapas elektromagnetiskt av roterande tonhjul (i orgelns fottal!) och skickar dem genom en roterande <em>Leslie-högtalare</em>. Elektromekaniska <strong>Clavinet</strong> slår riktiga strängar mot ett metallstäd med gummistämplar. Det är Stevie Wonders smattrande funkklassiker.","demos":[{"label":"Hammondorgel (jazzvoicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Dragspel & bandoneon","tag":"Fria tungor + bälg","tagClass":"tag-lilac","range":"f – a³ (diskant; basarna klingar lägre)","tuning":"Körer av tungor (ofta med svävning/musette)","role":"Tango, chanson, världsmusik, folk & nutida konstmusik","earTip":"Varm, andande bälgton med ett fint svävande skimmer (tremolo) mellan lätt förstämda tungkörer.","desc":"När du drar och trycker på <em>bälgen</em> strömmar luft förbi dussintals små metalltungor. Precis som på stråkinstrument kan du ändra styrkan medan tonen klingar (crescendo på en liggande ton!). <em>Bandoneon</em>, uppfunnet i Tyskland, är tangons gripande röst.","demos":[{"label":"Dragspel (musettemelodi)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Samma tangent, fyra fysiska världar i direkt jämförelse","facts":[{"title":"Envelopen gör skillnaden","text":"Hör här exakt samma C-durackord på alla fyra instrumenten: <em>pianot</em> slås an och klingar sakta av, <em>cembalon</em> knäpps ljust och kort, <em>orgeln</em> håller tonen i all oändlighet och <em>Rhodes</em> klingar klockmjukt."},{"title":"Dynamik med fingrarna eller med luft","text":"På piano och Rhodes styr anslagshastigheten volymen direkt. På cembalo och piporgel ändrar registren fylligheten, medan bälgtrycket formar varje fras på dragspel."}],"demos":[{"label":"Piano (C-dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (C-dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgel (C-dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C-dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Knäppinstrument & gitarrer","subtitle":"Nylon, stål, pickuper, elbas, harpa & knäppinstrument från hela världen","intro":{"tag":"När strängen knäpps","tagClass":"tag-sage","chip":"Skarp ansats & utklingning","heading":"Var du knäpper förändrar klangen","body":"När du knäpper en sträng med fingertopp, nagel eller plektrum uppstår en skarp transient (attack), och sedan klingar höga övertoner av snabbare än grundtonen. Nära <strong>stallet</strong> (<em>sul ponticello</em>) blir klangen ljus, metallisk och spänstig. Över <strong>greppbrädan</strong> (<em>sul tasto</em>) blir den rund, varm och harplik."},"items":[{"name":"Klassisk gitarr (nylon) & western (stål)","tag":"Akustiska resonanslådor","tagClass":"tag-peach","range":"E – b² (klingande • noteras +1 oktav)","tuning":"Standard: E – A – d – g – b – e¹","role":"Ackordkomp, fingerspel, flamenco & låtskrivande","earTip":"Nylonsträngar låter mjukt, runt och träigt. Stålsträngar klingar märkbart ljusare, längre och mer metalliskt.","desc":"<em>Klassiska gitarrer</em> med nylonsträngar lockar med mjuk värme, tydlig flerstämmighet och lätt anslag. <em>Westerngitarrer</em> med stålsträngar har högre spänning och skär tydligt genom mixen med briljanta, skimrande ackord.","demos":[{"label":"Klassisk gitarr (nylon, varm)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Westerngitarr (stål, briljant)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elgitarr & effektkedja","tag":"Magnetiska pickuper + förstärkare","tagClass":"tag-lilac","range":"E – e³ (klingande • noteras +1 oktav; med bending & flageoletter)","tuning":"E – A – d – g – b – e¹ (ofta även drop-stämningar)","role":"Funkriff, rena klanger, crunch & sjungande solon","earTip":"Rent spelat låter den glasklart och direkt. Med overdrive eller distorsion gör täta övertoner tonerna till sjungande rockriff.","desc":"En solid elgitarr ger nästan ingen egen akustisk klang: spolar (<em>pickuper</em>) omvandlar stålsträngarnas svängningar till ström. <strong>Single coils</strong> (Strat/Tele) låter spänstigt och glasklart, <strong>humbuckers</strong> (Les Paul) med dubbla spolar tar bort brummet och ger feta, krämiga mellanregister. Förstärkare, overdrive och effekter ger det liv.","demos":[{"label":"Elgitarr, ren (kvartvoicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elgitarr, overdrive (rockriff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Elbas (4- & 5-strängad & bandlös)","tag":"Länken mellan bastrumma & harmonik","tagClass":"tag-sage","range":"E₁ (eller B₂ på 5-strängad) – g¹ (klingande • noteras +1 oktav)","tuning":"E₁ – A₁ – D – G","role":"Groovens ankare med trummorna, harmonisk botten i alla stilar","earTip":"Fast, tydlig ansats en oktav under gitarren. Smälter ihop rytm och ackordens grundtoner till ett ankare.","desc":"Stämd en oktav under gitarren, som en kontrabas, men med band för säker intonation. Med fingrarna klingar den runt och fylligt, med plektrum skär den tydligt genom rockmixen, <strong>slap &amp; pop</strong> (slag med tummen + ryck) tänder funken, och den <em>bandlösa basen</em> glider med sångligt vibrato.","demos":[{"label":"Elbasgroove (oktav & kvint)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Konsertharpa (dubbelpedalharpa)","tag":"47 strängar & 7 dubbelpedaler","tagClass":"tag-peach","range":"Cess₁ – gess⁴ (över 6,5 oktaver)","tuning":"Diatonisk (röd = C, blå/svart = F)","role":"Skimrande glissandon, arpeggion & orkesterglans","earTip":"Tyngdlöst, klockliknande porlande med lång utklingning. Omisskännligt i svepande harpglissandon.","desc":"Var och en av konsertharpans 47 strängar har sitt eget diatoniska steg. Sju fotpedaler med tre lägen var (♭, ♮, ♯) stämmer blixtsnabbt om alla oktaver av en stamton på mekanisk väg. Därför kan harpan spela ett skimrande glissando över alla strängar i ett enda ackord.","demos":[{"label":"Harpglissando (pentatoniskt)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolin & banjo","tag":"Kompakta färger för folk & akustiskt","tagClass":"tag-sage","range":"d – a³ (banjo från d, mandolin från g, ukulele från c¹)","tuning":"Ukulele: g¹–c¹–e¹–a¹ • mandolin: som violin","role":"Soligt komp, bluegrass, folk & indiepop","earTip":"Ukulelen är lätt, ljus och luftig, mandolinen skimrar med tremolo på dubbla strängar och banjon smattrar ljust från sitt trumskinn.","desc":"Hawaiianska <strong>ukulelen</strong> har 4 mjuka nylonsträngar i så kallad re-entrant stämning (den översta strängen är högt stämd!). <strong>Mandolinen</strong> har fyra dubbla par stålsträngar, stämda som på en violin. På <strong>banjon</strong> för stallet över svängningen till ett spänt trumskinn, och det ger den direkta, ljusa twangen.","demos":[{"label":"Ukulele (soligt plock)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (spänstig twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Knäppinstrument från världen: oud, sitar & koto","tag":"Strängtraditioner från hela världen","tagClass":"tag-lilac","range":"Ca D – g² (beroende på tradition)","tuning":"Oud: utan band (maqam) • sitar: resonanssträngar","role":"Arabisk maqam, indisk raga & japansk konstmusik","earTip":"Ouden låter varm, rund och träig utan band. Sitaren surrar med skimrande övertoner över resonanssträngar.","desc":"Arabiska <strong>ouden</strong>, som saknar band, är historisk förebild för den europeiska lutan. Den släta greppbrädan öppnar för kvartstoner och neutrala terser. Indiska <strong>sitaren</strong> har upp till 13 resonanssträngar som ger ett skimrande harmoniskt sken, medan Japans <strong>koto</strong> har 13 långa silkes- eller nylonsträngar som knäpps över flyttbara stall.","demos":[{"label":"Oud (varm maqamfigur)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Hör var strängen knäpps: sul tasto & sul ponticello","facts":[{"title":"Sul tasto (över greppbrädan)","text":"Knäpper du nära strängens mitt framhävs grundtonen och de varma låga övertonerna. Runt, klockliknande och mjukt."},{"title":"Sul ponticello (nära stallet)","text":"Knäpper du alldeles intill stallet väcks höga övertoner. Exakt samma ton blir ljus, metallisk, slank och skarp."}],"demos":[{"label":"Sul tasto (mjukt vid greppbrädan)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (briljant vid stallet)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Moderna & elektroniska instrument","subtitle":"Syntens byggstenar, FM, samplers, effekter & DAW","intro":{"tag":"Ljuddesign & produktion","tagClass":"tag-sage","chip":"Elektrofoner & digitalt","heading":"Från fysisk resonans till fritt formade vågformer","body":"Akustiska instrument får sin klang av trä, mässing eller skinn. Elektroniska instrument börjar med rena spänningar eller digitala vågformer. Då bestämmer du exakt hur många övertoner som finns, hur snabbt en ton börjar och hur den förändras över tid."},"items":[{"name":"Subtraktiva syntar (analoga & virtuellt analoga)","tag":"Oscillator + filter + envelope","tagClass":"tag-sage","range":"Valfritt (subbas 20 Hz till ultrahöga toner)","tuning":"Volt/oktav eller MIDI (även mikrotonalt)","role":"Tunga basar, sågtandssolon, fylliga analoga mattor","earTip":"Fyllig, övertonsrik kärna som glider från mörkt och dovt till strålande när resonansfiltret öppnas och stängs.","desc":"Den klassiska Minimoog-arkitekturen: <strong>1. Oscillatorn (VCO)</strong> skapar övertonsrika råvågor som <em>sågtand</em> (alla deltoner, fet &amp; stråklik), <em>fyrkant/puls</em> (fyrkant: bara udda deltoner, smalare puls även jämna, ihåligt till nasalt) eller <em>triangel/sinus</em> (rent/sub). <strong>2. Filtret (VCF)</strong> formar ljusheten med <em>cutoff</em> och <em>resonans</em>! <strong>3. Envelopen (ADSR)</strong> styr attack, decay, sustain och release.","demos":[{"label":"Sågtandslead (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filtersvep (cutoff + resonans)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Varm analog matta","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, wavetable- & granulärsyntes","tag":"Digitala ljudvärldar","tagClass":"tag-lilac","range":"Rena toner till filmiska texturer i förändring","tuning":"Digitalt exakt / fritt stämbart","role":"80-talets glasklockor & elpianon, moderna basar & ljudlandskap","earTip":"Glasartade, klockliknande eller metalliskt skimrande övertoner som förändras snabbt i ansatsen.","desc":"<strong>FM-syntes</strong> (legendarisk i Yamaha DX7) låter en vågform modulera en annan i ljudfrekvens. Det ger iskalla metallklockor, tydliga 80-talselpianon och gummiaktiga slapbasar helt utan filter. <strong>Wavetablesyntar</strong> glider mjukt mellan olika vågformer, medan <strong>granulärsyntar</strong> hackar inspelningar i små korn på 10–50 ms och väver nya skimrande moln av dem.","demos":[{"label":"FM-klockor / DX7-karaktär","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Svävande matta","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplers, Mellotron & trummaskiner (808 / 909 / MPC)","tag":"Sampling & stegsekvenser","tagClass":"tag-peach","range":"Hela registret genom pitch shifting","tuning":"Spelas kromatiskt med tangenter & pads","role":"Hiphop, house, techno, popbeats & orkesterskisser","earTip":"En 808-subbas känner du igen på den runda, djupa sinustyngden med en kort kick i början.","desc":"En <strong>sampler</strong> spelar in vilket ljud som helst, som körer, vinylbreaks eller fotsteg, och lägger ut det över klaviaturen (redan bandbaserade <em>Mellotron</em> var en föregångare!). Klassiska trummaskiner som Roland <em>TR-808</em> gav oss ikoniska syntetiska virvlar, handklapp och koskällor. Låter du dess sinuskick klinga ut länge får du subbasmelodierna i modern hiphop och trap!","demos":[{"label":"Lyssna på 808-subbas","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effekter & ljudformning (reverb, delay, chorus, drive)","tag":"Rum, rörelse & mättnad","tagClass":"tag-lilac","range":"Efter vilken signal som helst, akustisk eller elektronisk","tuning":"Blandning av torrt/vått (dry/wet)","role":"Rumsligt djup, rytmiska ekon & klangfärg","earTip":"Reverb lägger en mjuk efterklang runt tonen, delay upprepar den tydligt som ett rytmiskt eko.","desc":"Effekter har blivit egna instrument: <strong>reverb</strong> efterliknar riktiga rum, från mysiga till stora katedraler. <strong>Delay</strong> skapar rytmiska ekon. <strong>Chorus &amp; phaser</strong> skimrar genom små tids- och fasförskjutningar, medan <strong>mättnad / overdrive</strong> ger varm harmonisk strävhet.","demos":[{"label":"Torr signal (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ efterklang (reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ eko (delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuella instrument & studiomix","tag":"Den moderna studions arbetsbänk","tagClass":"tag-sage","range":"Programvara (studion i datorn)","tuning":"Tonhöjd & automation i realtid","role":"Komponera, arrangera, mixa & mastra","earTip":"En bra mix känns ren och öppen, eftersom EQ, kompression och panorering ger varje ljud sin egen plats.","desc":"En modern <em>Digital Audio Workstation (DAW)</em> samlar bandmaskiner, rackar med studioutrustning och hela virtuella orkestrar på en skärm. Via <strong>MIDI</strong> styr du mjukvarusyntar eller samplingsbibliotek på många gigabyte. Sedan formar du frekvensutrymmet med <strong>equalizer (EQ)</strong>, tämjer toppar med <strong>kompressorer</strong> och håller låten levande med <strong>automation</strong>.","demos":[{"label":"Lyssna på en varm syntklang","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"De 4 grundstenarna i varje synt","facts":[{"title":"1. Oscillator (OSC)","text":"Skapar råvågen (sinus, triangel, sågtand, fyrkant) och bestämmer tonhöjd och övertoner från början."},{"title":"2. Filter (VCF)","text":"Formar ljusheten som en mejsel: ett lågpassfilter tar bort höjden, medan <em>resonans</em> förstärker gränsfrekvensen."},{"title":"3. Envelope (ADSR)","text":"Formar volym eller filter över tid: <em>attack</em> (ansats), <em>decay</em> (sjunker), <em>sustain</em> (hållnivå) och <em>release</em> (klingar ut)."},{"title":"4. LFO (modulation)","text":"En långsam, ohörbar oscillator (0,1–10 Hz) som rytmiskt rör tonhöjd (vibrato), volym (tremolo) eller filtrets cutoff."}]}},"ensembles":{"title":"Orkester, band & ensembler","subtitle":"Varför dussintals instrument tillsammans låter klart i stället för grötigt","intro":{"tag":"Arrangemang & frekvensutrymme","tagClass":"tag-peach","chip":"Arbetsfördelning i klangen","heading":"Hemligheten bakom bra instrumentation: frekvens + roll","body":"När 80 symfonimusiker eller 5 rockmusiker spelar samtidigt måste varje instrument ha sin egen <strong>frekvensfil</strong> (botten, mellanregister, höjd) och en tydlig <strong>rytmisk eller harmonisk uppgift</strong>. Alla klassiska ensembler har utvecklats för att lösa precis det pusslet."},"items":[{"name":"Symfoniorkestern (~70–100 musiker)","tag":"4 klassiska grupper","tagClass":"tag-peach","range":"Kontrabas till piccolahöjd (ca 29 Hz – > 4 kHz)","tuning":"Gemensam kammarton a¹ = 440 till 443 Hz","role":"Störst dynamik & klangpalett","earTip":"En bred, bärande stråkbädd som grund, med tydliga träblåsfärger och strålande bleckhöjdpunkter ovanpå.","desc":"Varför sitter det över 50 stråkmusiker i orkestern men bara 2–4 av varje träblås- och bleckblåsinstrument? För att en enda trumpet eller trombon låter starkare än många fioler tillsammans! De stora stråkgrupperna bildar den mjuka, heltäckande <em>grunden</em>, medan träblåset med sina egna färger sätter accenter, blecket bygger glansfulla höjdpunkter och pukor och slagverk står för den rytmiska dramatiken.","demos":[{"label":"Stråkmatta + bleckfanfar","ensembleKey":"ens-orchestra"}]},{"name":"Kammarmusik (stråkkvartett & blåskvintett)","tag":"Solistisk genomskinlighet","tagClass":"tag-sage","range":"4 till 5 likvärdiga stämmor","tuning":"Ren intonation i samspelet","role":"Fint samtal som i körsats","earTip":"Varje enskild stämma går hela tiden att följa kristallklart, som ett förtroligt samtal mellan fyra jämlikar.","desc":"En klassisk <strong>stråkkvartett</strong> (2 violiner, viola, cello) fungerar som en fyrstämmig kör: enhetlig klang, full klarhet och livlig kontrapunkt. <strong>Blåskvintetten</strong> (flöjt, oboe, klarinett, fagott + valthorn!) gör precis tvärtom: fem starkt kontrasterande röster som det varma hornet binder ihop.","demos":[{"label":"Stråkkvartett (4 stämmor byggs upp)","ensembleKey":"ens-quartet"}]},{"name":"Storband & jazzcombo","tag":"Kompsektion och blåssektion","tagClass":"tag-lilac","range":"Tät jazzsats (blockvoicings)","tuning":"Swingfrasering & call and response","role":"Drivande walking bass & trummor under täta blåsackord","earTip":"En oavbruten swingpuls från ridecymbal och walking bass under täta, synkoperade blåsinsatser.","desc":"Storbandet delas tydligt i två läger: <strong>kompsektionen</strong> (trummor, kontrabas/elbas, piano, gitarr) står för groove, swing och ackord utan uppehåll, medan <strong>blåssektionen</strong> (5 saxofoner, 4 tromboner, 4 trumpeter) kastar kraftiga jazzvoicings (som <em>drop 2-ackord</em>) mellan sig i medryckande call and response.","demos":[{"label":"Storband (walking bass + blåssektion)","ensembleKey":"ens-bigband"}]},{"name":"Modernt pop-, rock- & funkband","tag":"Tydlig rollfördelning","tagClass":"tag-peach","range":"Subbotten till sångens närvaroområde","tuning":"Tajt timing mellan bastrumma & bas","role":"Groove, hookar som fastnar & fokus på sången","earTip":"Bastrumma och elbas smälter ihop till ett fundament, virveln markerar 2 & 4, och klaviatur/gitarr fyller mellanregistret med plats för sången.","desc":"<strong>Bastrumma + bas (eller 808)</strong> låser ihop botten (40–250 Hz). <strong>Virvel &amp; hi-hat</strong> ger den rytmiska ramen. <strong>Gitarrer, klaviatur eller syntar</strong> fyller det varma mellanregistret (300 Hz – 3 kHz) men drar sig tillbaka i versen, så att <strong>huvudsången</strong> (1–4 kHz) får luft.","demos":[{"label":"Bandgroove (trummor + bas + piano)","ensembleKey":"ens-rockband"}]},{"name":"Kör & vokalensemble (SATB)","tag":"Rösten som instrument","tagClass":"tag-lilac","range":"Bas E till sopran c³ (SATB)","tuning":"Flexibel ren intonation utan fasta tangenter","role":"Tät ackordklang, text & mänsklig värme","earTip":"Tät blandning av sopran, alt, tenor och bas. A cappella ofta renare och mer lysande än något klaviaturinstrument.","desc":"En blandad kör delas som en stråkkvartett i fyra röstlägen (<strong>sopran, alt, tenor, bas</strong>). Eftersom rösten kan ändra tonhöjd steglöst faller rena terser och kvinter på plats utan svävningar. Det hör du allra tydligast i barbershop och a cappella.","demos":[{"label":"SATB-kör (bas → sopran)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Gyllene regler för ett genomskinligt samspel","facts":[{"title":"Alla får sin egen våning i frekvenshuset","text":"Om bas, pianots vänsterhand och trombon alla spelar tjocka ackord under 150 Hz blir det genast grötigt. Bra arrangemang delar upp botten, mellanregister och höjd tydligt."},{"title":"Fråga och svar (call & response)","text":"I stället för att alla spelar hela tiden turas grupperna om: när sången bär melodin pausar blåset, och i luckorna hoppar det in."},{"title":"Placering på scenen & i stereobilden","text":"I konserthuset sitter svaga stråkar längst fram och starkt bleck och slagverk längst bak. I studion sprids instrumenten till vänster, i mitten och till höger med panorering."}]}}};
const MODES_ENCYCLOPEDIA_SV = [{"id":"lydian","name":"Lydisk","family":"major","familyLabel":"Durfamiljen","brightness":"1 / 7 • Strålande & svävande","badgeClass":"badge-peach","rootLabel":"C","stammton":"4:e steget i stamtonsraden (som C-dur från F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Överstigande kvart (♯4, t.ex. fiss över C)","vamp":"I – II (C – D)","desc":"Den ljusaste av alla sju kyrkotonarter. När kvarten höjs till ♯4 försvinner den klassiska halvtonskrocken med den stora tersen. Därför svävar lydisk så tyngdlöst, drömskt och filmiskt.","usage":"<strong>Så används den:</strong> Stor favorit för förundran, science fiction &amp; filmmusik (John Williams <em>E.T.</em>, temat till <em>Simpsons</em>, Danny Elfman), uttrycksfull sologitarr (Joe Satriani, Steve Vai) och svävande maj7(♯11)-ackord i jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jonisk (dur)","family":"major","familyLabel":"Durfamiljen","brightness":"2 / 7 • Balanserad & öppen","badgeClass":"badge-sage","rootLabel":"C","stammton":"1:a steget i stamtonsraden (C-dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Ren kvart (4) + skarp ledton (7 → 1)","vamp":"I – IV – V – I","desc":"Klassisk dur. Tritonusen mellan steg 4 och 7 löses upp till grundton och ters. Det ger omisskännlig stabilitet, klarhet och upplösning.","usage":"<strong>Så används den:</strong> Grundpelaren i västerländsk funktionsharmonik, klassiska symfonier, lyftande poprefränger och folkmelodier där klarhet och glädje kommer först.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydisk","family":"major","familyLabel":"Durfamiljen","brightness":"3 / 7 • Jordig & drivande","badgeClass":"badge-peach","rootLabel":"C","stammton":"5:e steget i stamtonsraden (som C-dur från G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Liten septima (♭7, t.ex. bess över C)","vamp":"I – ♭VII (C – Bb)","desc":"En durskala som byter ut den stela klassiska ledtonen mot en avslappnad ♭7. Det ger genast ett bluesigt, coolt rockgroove.","usage":"<strong>Så används den:</strong> Den härskande skalan i klassisk rock, funk, keltisk folkmusik och reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), och förstahandsvalet i jazz över dominantseptimackord (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorisk","family":"minor","familyLabel":"Mollfamiljen","brightness":"4 / 7 • Sammetslen & groovig","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2:a steget i stamtonsraden (som C-dur från D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Stor sext i mollskrud (♮6, t.ex. a över C)","vamp":"i – IV (Cm – F)","desc":"Precis mitt i ljusskalan: liten ters och liten septima som lyses upp av en själfull stor sext (♮6). Cool, stilren, aldrig för tragisk. Ren rörelse framåt.","usage":"<strong>Så används den:</strong> Ohotad mästare i funk, soul, modal jazz och progrock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) och i keltiska låtar.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eolisk (naturlig moll)","family":"minor","familyLabel":"Mollfamiljen","brightness":"5 / 7 • Allvarlig & melankolisk","badgeClass":"badge-sage","rootLabel":"C","stammton":"6:e steget i stamtonsraden (som C-dur från A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Liten sext (♭6, t.ex. ass) + liten septima (♭7)","vamp":"i – ♭VI – ♭VII (Cm – Ab – Bb)","desc":"Naturlig moll. När sexten blir mörkare, till ♭6 bara en halvton över kvinten, uppstår stort patos, drama och öm längtan.","usage":"<strong>Så används den:</strong> Överallt i rockballader, popens mollhymner (Adele, <em>All Along the Watchtower</em>), R&amp;B och episka filmtrailrar. Till skillnad från doriskans ljusa ♮6 suckar ♭6 mjukt ner till kvinten.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygisk","family":"minor","familyLabel":"Mollfamiljen","brightness":"6 / 7 • Dyster & exotisk","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3:e steget i stamtonsraden (som C-dur från E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Liten sekund direkt i början (♭2, t.ex. dess → c)","vamp":"i – ♭II (Cm – Db)","desc":"En skarp halvtonsfriktion precis ovanför tonikan ger genast mystik och spansk-orientalisk färg. ♭2 lutar sig rakt tillbaka ner mot grundtonen.","usage":"<strong>Så används den:</strong> Själen i spansk flamenco (ofta med stor ters som <em>frygisk dominant</em>), heavy metal &amp; djent (Metallica), mörka trapbeats och spännande thrillermusik.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrisk","family":"minor","familyLabel":"Mollfamiljen","brightness":"7 / 7 • Förminskad & instabil","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7:e steget i stamtonsraden (som C-dur från B)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Förminskad kvint (♭5, t.ex. gess) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Db)","desc":"Den enda diatoniska skalan utan en stabil ren kvint över grundtonen. I stället är själva tonikatreklangen förminskad / halvförminskad (m7♭5) och full av rastlöshet.","usage":"<strong>Så används den:</strong> Sällsynt som tonart för en hel låt (t.ex. känslan i Björks <em>Army of Me</em>, progmetal) men oumbärlig i jazz över halvförminskade ackord (iiø7 i ii–V–i i moll) och i spänningsmusik.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonisk moll (praktiskt tillägg)","family":"variant","familyLabel":"Mollvariant","brightness":"Dramatisk • klassisk, neoklassisk & orientalisk","badgeClass":"badge-peach","rootLabel":"C","stammton":"Naturlig moll med höjt 7:e steg som ledton (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Stor septima som ledton (7) + överstigande sekund (♭6 → 7, 3 halvtoner!)","vamp":"i – V7 (Cm – G7)","desc":"Förenar eoliskans mörka ♭6 med durens ljusa ledton (7). Mellan dem öppnas ett uttrycksfullt språng på 3 halvtoner (♭6 till 7), som direkt för tankarna till barockdramatik, tango eller orientaliska utsmyckningar.","usage":"<strong>Så används den:</strong> Ger molltonarter en riktig durdominant V7 (Bach, Mozart, flamenco, neoklassisk gitarr som hos Yngwie Malmsteen). Från 5:e steget får du <em>frygisk dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodisk moll (jazzmoll)","family":"variant","familyLabel":"Mollvariant","brightness":"Modern • film noir, jazz & fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Precis som dur, bara med liten ters (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 tillsammans med höjd ♮6 och ledton 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Användes från början uppåt för att jämna ut det stora språnget i harmonisk moll (och nedåt som naturlig moll). Modern jazz behåller den höjda formen åt båda hållen som ett eget harmoniskt universum.","usage":"<strong>Så används den:</strong> Den grubblande deckarklangen från film noir (mMaj7) och grunden till jazzens stora skalor som lydisk dominant (4:e steget) och den altererade skalan (7:e steget).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_SV = [{"id":"key-0","group":"neutral","sigBadge":"0 förtecken","majorName":"C-dur","minorName":"a-moll","rootMidi":60,"minorMidi":57,"accidentalList":"Inga kors eller b (bara stamtoner)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"Klassisk start på piano, blockflöjt & i sånguppvärmning"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G-dur","minorName":"e-moll","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: fiss (ledton till G)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F#°","instrumentTip":"Älskad av stråkar (lösa strängar G/D/A/E) & akustisk gitarr"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D-dur","minorName":"b-moll","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: fiss, ciss","chords":"I D · ii Em · iii F#m · IV G · V A · vi Bm · vii° C#°","instrumentTip":"Strålande festlig orkestertonart (barocktrumpeter, violin, cello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A-dur","minorName":"fiss-moll","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: fiss, ciss, giss","chords":"I A · ii Bm · iii C#m · IV D · V E · vi F#m · vii° G#°","instrumentTip":"Öppen, lysande och lättspelad på gitarr och stråkar"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E-dur","minorName":"ciss-moll","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: fiss, ciss, giss, diss","chords":"I E · ii F#m · iii G#m · IV A · V B · vi C#m · vii° D#°","instrumentTip":"Elgitarrens, bluesens & den klassiska rockens tonart (låg lös E-sträng)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"B-dur (= Cess-dur)","minorName":"giss-moll (= ass-moll)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: fiss, ciss, giss, diss, aiss (enharmoniskt: Cess-dur med 7♭)","chords":"I B · ii C#m · iii D#m · IV E · V F# · vi G#m · vii° A#°","instrumentTip":"Förvånansvärt bekväm för pianofingrar, eftersom alla 5 svarta tangenter ligger naturligt i handen"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fiss-dur / Gess-dur","minorName":"diss-moll / ess-moll","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (fiss, ciss, giss, diss, aiss, eiss) eller 6♭ (bess, ess, ass, dess, gess, cess)","chords":"I F#/Gb · ii G#m/Abm · iii A#m/Bbm · IV B/Cb · V C#/Db · vi D#m/Ebm · vii° E#°/F°","instrumentTip":"Ligger mitt emot C-dur i cirkeln (tritonuspolen!). Enharmonisk vägkorsning"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Dess-dur (= Ciss-dur)","minorName":"bess-moll (= aiss-moll)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: bess, ess, ass, dess, gess (enharmoniskt: Ciss-dur med 7♯)","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"Älskad i romantisk pianomusik, soul & jazzballader (sammetslen på de svarta tangenterna)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Ass-dur","minorName":"f-moll","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: bess, ess, ass, dess","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"Stor favorit för jazzstandards, blåsorkester & R&B-/popballader"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Ess-dur","minorName":"c-moll","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: bess, ess, ass","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"Heroisk symfonitonart (Beethovens Eroica), passar altsaxofon & bleck perfekt"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Bess-dur","minorName":"g-moll","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: bess, ess","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"Vardagstonart för jazz, storband, blåsorkester & B♭-trumpet/klarinett"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F-dur","minorName":"d-moll","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: bess (b blir bess)","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"Varm, lantlig klang. Behagligt läge för horn, flöjt & kör"}];
const CIRCLE_OF_FIFTHS_SV_DATA = {"C":{"sig":"0 förtecken","major":"C-dur","minor":"a-moll","enharmonic":"","acc":"Inga kors eller b (bara pianots vita tangenter)","trick":"Nollpunkten klockan 12 i kvintcirkeln: alla stamtoner som referens.","vibe":"Öppen och neutral: idealisk för nybörjare, kör och notläsning."},"G":{"sig":"1 kors (♯)","major":"G-dur","minor":"e-moll","enharmonic":"","acc":"1♯: Fiss (ledton till G)","trick":"Sista korset (Fiss) + 1 halvton upp = G-dur.","vibe":"Öppen och klangfull på akustisk gitarr, stråkar och i folk/pop."},"D":{"sig":"2 kors (♯)","major":"D-dur","minor":"b-moll","enharmonic":"","acc":"2♯: Fiss, Ciss","trick":"Sista korset = Ciss → 1 halvton upp = D-dur.","vibe":"Strålande tonart för stråkar, rock och orkester."},"A":{"sig":"3 kors (♯)","major":"A-dur","minor":"fiss-moll","enharmonic":"","acc":"3♯: Fiss, Ciss, Giss","trick":"Sista korset = Giss → 1 halvton upp = A-dur.","vibe":"Varm och ljus på gitarr, fiol och för sång."},"E":{"sig":"4 kors (♯)","major":"E-dur","minor":"ciss-moll","enharmonic":"","acc":"4♯: Fiss, Ciss, Giss, Diss","trick":"Sista korset = Diss → 1 halvton upp = E-dur.","vibe":"Elgitarrens, bluesens och den klassiska rockens hemmaplan."},"B":{"sig":"5 kors (♯) / 7♭","major":"B-dur","minor":"giss-moll","enharmonic":"Enharmoniskt: Cess-dur (7♭) / ass-moll","acc":"5♯: Fiss, Ciss, Giss, Diss, Aiss","trick":"Sista korset = Aiss → 1 halvton upp = B-dur.","vibe":"Ligger förvånansvärt skönt under fingrarna på piano (använder alla 5 svarta tangenterna)."},"F#":{"sig":"6 kors / 6 b","major":"Fiss-dur","minor":"diss- / ess-moll","enharmonic":"Enharmonisk bro klockan 6: Fiss-dur (6♯) låter exakt likadant som Gess-dur (6♭: Gess–Ass–Bess–Cess–Dess–Ess–F).","acc":"6♯: Fiss, Ciss, Giss, Diss, Aiss, Eiss  (eller 6♭: Bess, Ess, Ass, Dess, Gess, Cess)","trick":"Rakt emot C-dur (tritonuspolen!): härifrån är b-förtecken ofta lättare att läsa.","vibe":"Rik, glänsande klangfärg, omtyckt i gospel, R&B och impressionism."},"Db":{"sig":"5 b (♭) / 7♯","major":"Dess-dur","minor":"bess-moll","enharmonic":"Enharmoniskt: Ciss-dur (7♯) / aiss-moll","acc":"5♭: Bess, Ess, Ass, Dess, Gess","trick":"Näst sista b:t är Dess → Dess-dur!","vibe":"Sammetsmjuk och romantisk, omtyckt av jazzpianister och i ballader."},"Ab":{"sig":"4 b (♭)","major":"Ass-dur","minor":"f-moll","enharmonic":"","acc":"4♭: Bess, Ess, Ass, Dess","trick":"Näst sista b:t = Ass → Ass-dur.","vibe":"Mjuk och bred: en äkta klassiker för jazzstandards, soul och blåsare."},"Eb":{"sig":"3 b (♭)","major":"Ess-dur","minor":"c-moll","enharmonic":"","acc":"3♭: Bess, Ess, Ass","trick":"Näst sista b:t = Ess → Ess-dur.","vibe":"Ädel och kraftfull för bleckblås, altsaxofon och symfoniorkester."},"Bb":{"sig":"2 b (♭)","major":"Bess-dur","minor":"g-moll","enharmonic":"","acc":"2♭: Bess, Ess","trick":"Näst sista b:t = Bess → Bess-dur.","vibe":"Paradtonarten för storband, trumpet, klarinett och modern jazz."},"F":{"sig":"1 b (♭)","major":"F-dur","minor":"d-moll","enharmonic":"","acc":"1♭: Bess (B sänks till Bess)","trick":"Den enda du lär dig utantill: ett enda b vid klaven är alltid F-dur.","vibe":"Varm och lantlig, omtyckt av körer, valthorn och folkballader."}};
const CIRCLE_ROLES_SV = {"major":{"I":"Tonika","ii":"Subd.-par.","iii":"Dom.-par.","IV":"Subdominant","V":"Dominant","V7":"Dom. 7","vi":"Mollparallell","vii°":"Förm. ledton"},"minor":{"i":"Molltonika","ii°":"Förminskad","III":"Durparallell","iv":"Mollsubdom.","v":"Nat. dom.","V7":"Harm. dom. 7","VI":"Subd.-par.","VII":"Subtonika"}};
registerKnowledgeBundle("sv",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_SV,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_SV,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_SV,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_SV,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_SV,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_SV,"melodyReferenceCopy":MELODY_REFERENCE_COPY_SV,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_SV,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_SV,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_SV,"solfegeSteps":SOLFEGE_STEPS_SV,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_SV,"knowledgeArticles":KNOWLEDGE_ARTICLES_SV,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_SV,"physicsOvertones":PHYSICS_OVERTONES_SV,"categoryHelpGuides":CATEGORY_HELP_GUIDES_SV,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_SV,"instrumentModules":INSTRUMENT_MODULES_DATA_SV,"modesEncyclopedia":MODES_ENCYCLOPEDIA_SV,"keysCircleData":KEYS_CIRCLE_DATA_SV},"renderers":{"arranging":renderArrangingReferenceHTML_SV,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_SV,"instrumentModule":renderInstrumentModuleHTML_SV,"intervalNamingGuide":getIntervalNamingGuideHTML_SV,"keys":renderKeysReferenceHTML_SV,"modes":renderModesReferenceHTML_SV,"notation":renderNotationReferenceHTML_SV,"physics":renderPhysicsReferenceHTML_SV,"rhythmInstruments":renderRhythmInstrumentsHTML_SV,"rhythm":renderRhythmReferenceHTML_SV,"singAndPlay":renderSingAndPlayReferenceHTML_SV,"vocals":renderVocalsReferenceHTML_SV},"circleData":CIRCLE_OF_FIFTHS_SV_DATA,"circleRoles":CIRCLE_ROLES_SV});
