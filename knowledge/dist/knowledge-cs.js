// Lauscher • Wissen (cs) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_CS() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Co je aranžování?</span> <span class="k-ratio-chip">Od náčrtu k celku</span>
      </div>
      <h4>Umění postavit z nápadu plnokrevný zvukový zážitek</h4>
      <p>
        Když je <strong>kompozice</strong> půdorys písně (tedy melodie, základní akordy a text na jednoduchém listu papíru), je <strong>aranžmá</strong> celá architektura, uspořádání prostoru, osvětlení a barvy: <em>Kdo hraje kdy a co, ve které oktávě, s jakým rytmem, dynamikou a barvou zvuku?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Obsazení a instrumentace</strong> Které nástroje nebo hlasy převezmou melodii, bas, harmonickou výplň a rytmus – a jak se jejich barvy zvuku (témbry) kombinují?
        </div>
        <div class="physics-fact-item">
          <strong>Forma a oblouk napětí</strong> Jak skladba roste od intimního úvodu přes sloku a pre-chorus až k velkému refrénu, bridgi a závěru?
        </div>
        <div class="physics-fact-item">
          <strong>Rejstřík a voicing</strong> Jak rozložit tóny od hlubokého basu po třpytivé výšky přes celé frekvenční spektrum, aby měl každý nástroj kde dýchat?
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, textura a pauzy</strong> Kdy hrají všichni společně (<em>tutti</em>), kdy v pauzách zpěvu odpovídá jediný nástroj a kdy vyvolá husí kůži ticho?
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Účel a využití</span> <span class="k-ratio-chip">Proč se aranžuje</span>
      </div>
      <h4>K čemu aranžmá slouží – a kde se v hudbě používá?</h4>
      <p>
        Tatáž píseň s přesně stejnými čtyřmi akordy může zaznít jako <strong>křehká klavírní balada</strong>, <strong>ženoucí se funk</strong>, <strong>čtyřhlasá sborová úprava a cappella</strong> nebo jako <strong>epický filmový orchestr</strong>. O stylu, emoci a účinku rozhoduje teprve aranžmá:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Vést pozornost a udělat místo hlavnímu sdělení:</strong> Lidský sluch dokáže vědomě sledovat nanejvýš <strong>2 až 3 hudební vrstvy současně</strong>. Dobré aranžmá uvolní hlavní melodii (nebo zpěvu) místo uprostřed, místo aby ji pohřbilo pod deseti soupeřícími stopami.
        </li>
        <li>
          <strong>2. Přeložit emoce a charakter žánru:</strong> Teplé smyčcové plochy vytvářejí šíři a touhu, krátké vstupy dechů (<em>brass stabs</em>) dodají úder, vybrnkávaná akustická kytara intimní blízkost.
        </li>
        <li>
          <strong>3. Předejít únavě sluchu („princip cibule“):</strong> Kdyby všechny nástroje hrály nepřetržitě od první sekundy do konce, ucho by mělo po 30 sekundách dost. Aranžovat znamená cíleně vrstvy přidávat a zase ubírat, aby druhá sloka nebo poslední refrén mohly ještě překvapit.
        </li>
        <li>
          <strong>4. Ušít hudbu na míru konkrétnímu obsazení:</strong> Ať je to školní kapela, smyčcový kvartet, sbor (SATB), big band, orchestr nebo sólová kytara – při aranžování se píseň přenese přesně na dostupné nástroje, jejich rozsahy a silné stránky spoluhráčů.
        </li>
        <li>
          <strong>5. Utvářet přechody a hudební „lepidlo“:</strong> Předtaktí, bicí přechody, stoupající bas, gradace (<em>crescendo / swells</em>) nebo náhlá zastavení (<em>breaky</em>) spojují sloku a refrén tak organicky, že každá změna působí nevyhnutelně.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Model 4 vrstev</span> <span class="k-ratio-chip">Rozdělení rolí</span>
      </div>
      <h4>4 stavební kameny každého průzračného aranžmá</h4>
      <p>
        Ať je to popová produkce, jazzové combo nebo symfonický orchestr – skoro každé povedené aranžmá rozděluje nástroje do <strong>čtyř jasně oddělených oblastí</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / hlavní linka (popředí):</strong> Zpěv nebo sólový nástroj. Nese melodii a citové vedení. Všechno ostatní slouží této lince.</li>
        <li><strong>2. Základ (bas a groove):</strong> Bas (baskytara, kontrabas, tuba, levá ruka klavíru) a bicí/perkuse splývají v rytmickou a harmonickou půdu. Bas přitom svým nejhlubším tónem určuje, jak vnímáme celý akord nad ním!</li>
        <li><strong>3. Harmonická výplň (pad a comping):</strong> Držené smyčce, sbory, varhany a syntezátorové plochy nebo rytmický doprovod kytary či klavíru vyplňují harmonickým teplem střední polohu.</li>
        <li><strong>4. Protimelodie, ozdoby a „ear candy“ (vyhrávky a kontrapunkt):</strong> Malé melodické odpovědi, vysoké lesklé body nebo krátké vstupy – skoro vždy přesně tam, kde se hlavní melodie právě nadechuje.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Holý náčrt (jen melodie a základní tón)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Hotové aranžmá (groove + bas + výplň + vyhrávka)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Rejstříky a voicingy</span> <span class="k-ratio-chip">Jasno místo bláta</span>
      </div>
      <h4>Proč některá aranžmá znějí křišťálově čistě – a jiná „blátivě“</h4>
      <p>
        Nejčastější začátečnická chyba při aranžování: klavír, kytara i smyčce hrají současně plné akordy v přesně stejné střední oktávě (<code>C3–C4</code>). Vyšší harmonické tóny se překrývají a zakrývají hlas.
      </p>
      <ul class="k-physics-list">
        <li><strong>Pravidlo harmonických tónů (dole široce, nahoře těsně):</strong> V hlubokém rejstříku pod <code>C3</code> padají blízké tóny pro naše ucho do téže frekvenční skupiny (kritická šířka pásma). Těsné tercie nebo sekundy v base proto hned znějí kalně a duní (<em>low interval limit</em>). Do sklepa tedy patří jen <strong>základní tóny, oktávy a kvinty</strong> – zatímco tercie, septimy a tenze (<code>9, 11, 13</code>) září ve střední poloze a ve výškách!</li>
        <li><strong>Úzká harmonie (close voicing) vs. široká harmonie (open / drop 2 voicing):</strong> Když u septakordu v úzké harmonii posuneš druhý nejvyšší tón o oktávu níž (<em>drop 2</em>), akord se hned otevře do šířky a zní teple a průzračně pro dechovou, smyčcovou nebo sborovou sazbu.</li>
        <li><strong>Rytmická dělba práce:</strong> Když dva nástroje hrají v podobném rejstříku, měly by se rytmicky doplňovat – např. smyčcová plocha drží klidné celé noty, zatímco akustická kytara přidává krátké šestnáctinové akcenty.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Blátivě: těsné tercie hluboko v base</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Křišťálově: otevřený studiový voicing (dole široce, nahoře barevně)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Napětí a dialog</span> <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Jak udržet píseň živou po dobu 3–4 minut</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; response (otázka a odpověď):</strong> Když má zpěv na konci řádku dvě doby pauzu, odpoví přesně v této mezeře malý motiv dechů, kytary nebo klavíru. Nástroje nehrají proti sobě, ale vedou rozhovor.
        </li>
        <li>
          <strong>Protisměrné vedení hlasů (kontrapunkt / protimelodie):</strong> Dobrý vedlejší hlas neběží tvrdošíjně paralelně s hlavní melodií, ale pohybuje se <em>opačně</em> (když melodie stoupá, protihlas klesá) nebo drží klidné tóny, zatímco melodie skáče.
        </li>
        <li>
          <strong>Síla vynechání (princip „dropu“):</strong> Nejúčinnější okamžik aranžmá často nevznikne <em>větším</em> počtem nástrojů, ale náhlým <strong>prořídnutím</strong> – třeba když na začátku druhé sloky nebo před posledním refrénem zůstanou najednou jen bas a zpěv, než kapela znovu naplno nastoupí.
        </li>
        <li>
          <strong>Otevření rejstříku v refrénu:</strong> Když jde bas v refrénu o oktávu níž a současně přibude vysoký hlas v oktávě nebo jasné činely, zvukový obraz se rozšíří jako panorama.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (melodie volá, doprovod odpovídá)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Protisměrný kontrapunkt (hlasy se otevírají)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonizace a kontrola v praxi</span> <span class="k-ratio-chip">Nové světlo na stejných tónech</span>
      </div>
      <h4>Tatáž melodie v úplně novém harmonickém hávu</h4>
      <p>
        Jedním z nejmocnějších nástrojů aranžování je <strong>reharmonizace</strong>: melodie zůstává tón po tónu stejná, ale vymění se akordy pod ní – např. místo prostého <code>C dur (I)</code> zazní teplý <code>Fmaj7 (IVmaj7)</code>, teskný <code>Fm6 (iv6)</code> nebo <code>Am9 (vi9)</code>. Tatáž melodie hned vypráví jiný citový příběh.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodie (E–D–C) nad prostým dur (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Přesně stejná melodie filmově reharmonizovaná</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Kontrolní seznam 5 otázek pro každé vlastní aranžmá:</strong></div>
        <div>1. <strong>Kdo má právě slovo?</strong> V plném světle by měl v každém okamžiku stát nanejvýš <em>jeden</em> prvek.</div>
        <div>2. <strong>Kde jsou místa na nádech?</strong> Vyhrávky a protimelodie umisťuj cíleně do pauz hlavní melodie.</div>
        <div>3. <strong>Je oblast hlubokých tónů čistá?</strong> Pod <code>C3</code> nevrstvi těsné tercie – tam vládnou základní tón, kvinta a oktáva.</div>
        <div>4. <strong>Je hned slyšet rozdíl mezi slokou a refrénem?</strong> Využij kontrasty ve výšce rejstříku, rytmu a počtu nástrojů.</div>
        <div>5. <strong>Zkouška ztlumením (mute test):</strong> Zkus jednu stopu ztlumit. Když písni nic nechybí, byla to jen vycpávka – dej jí jasný úkol, nebo ji odvážně vynech!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Na orchestr a kapely →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Na kadence a harmonii →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Na fyziku a harmonické tóny →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_CS() {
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
}
function renderInstrumentModuleHTML_CS(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_CS[refKey];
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
        <span class="k-ratio-chip">${item.role.split(/,| a | \(| •/)[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">Rozsah: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Role:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Technika a tipy k poslechu</span>
        <span class="k-ratio-chip">Do hloubky</span>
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
function getIntervalNamingGuideHTML_CS() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Aktivní: č / v / m" : "Aktivní: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Systém a zkratky</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Jak se intervaly pojmenovávají (písmeno + číslo)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Každá zkratka intervalu ti prozradí dvě věci najednou: <strong>číslo</strong> pojmenovává krok ve stupnici, <strong>písmeno</strong> před ním udává přesnou velikost v půltónech.</p>
        <ul class="k-physics-list">
          <li><strong>1. Číslo (<code>1</code>–<code>9</code>) počítá kroky po základních tónech:</strong> <code>1</code> = prima (tentýž tón), <code>2</code> = sekunda, <code>3</code> = tercie, <code>4</code> = kvarta, <code>5</code> = kvinta, <code>6</code> = sexta, <code>7</code> = septima, <code>8</code> = oktáva, <code>9</code> = nona.</li>
          <li><strong>2. Čisté intervaly (<code>č</code>, mezinárodně <code>P</code> = <em>perfect</em>):</strong> <code>č1</code>, <code>č4</code>, <code>č5</code> a <code>č8</code> existují jen v jedné základní podobě – kmitají v jednoduchých číselných poměrech a nedělí se na „velké“ a „malé“.</li>
          <li><strong>3. Velké a malé intervaly (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Těchto pět intervalů existuje vždy ve dvou podobách, které se liší přesně o <strong>1 půltón</strong>:<br> – <strong>České (<code>č / v / m</code>):</strong> <strong><code>v</code></strong> (<em>velká</em>) pro širší, světlejší podobu, <strong><code>m</code></strong> (<em>malá</em>) pro podobu o půltón užší (např. <code>v2</code> vs. <code>m2</code>, <code>v3</code> vs. <code>m3</code>).<br> – <strong>Mezinárodní (<code>P / M / m</code>):</strong> velké <strong><code>M</code></strong> (<em>major</em>) vs. malé <strong><code>m</code></strong> (<em>minor</em>) – tady rozhoduje o 1 půltónu a úplně jiném charakteru jen velké, nebo malé písmeno!</li>
          <li><strong>4. Tritón (<code>TT</code>):</strong> Dělí oktávu přesně v polovině. Má <strong>6 půltónů</strong> a leží mezi <code>č4</code> a <code>č5</code> (zvětšená kvarta <code>zv4</code> / zmenšená kvinta <code>zm5</code>).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktuální zápis:</strong> sekunda: <code>${sym("m2")}</code> (1 půltón) vs. <code>${sym("M2")}</code> (2 půltóny) · tercie: <code>${sym("m3")}</code> (3 půltóny) vs. <code>${sym("M3")}</code> (4 půltóny)</div>
          <div><strong>Přepnutí:</strong> V <strong>Nastavení aplikace → Hudební zápis → Zkratky intervalů</strong> můžeš kdykoli přepnout mezi <strong>České (č / v / m)</strong> a <strong>Mezinárodní (P / M / m)</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_CS(circleFilter = "all") {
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
}
function renderModesReferenceHTML_CS(familyFilter = "all") {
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
}
function renderNotationReferenceHTML_CS() {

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
        <span class="k-card-tag tag-peach">1. Pětilinková osnova</span> <span class="k-ratio-chip">Linky a mezery</span>
      </div>
      <h4>Jak se hudba zviditelní na papíře</h4>
      <p>
        Notový zápis funguje jako soustava souřadnic: <strong>svislá osa</strong> určuje výšku tónu (výš na papíře = vyšší tón, níž = hlubší tón), <strong>vodorovná osa</strong> se čte jako text zleva doprava v čase.
      </p>
      <ul class="k-physics-list">
        <li><strong>Vždy počítej odspodu nahoru:</strong> Běžná notová osnova má <strong>5 linek</strong> (1 = nejspodnější až 5 = nejvyšší) a mezi nimi <strong>4 mezery</strong>.</li>
        <li><strong>Střídavě linka – mezera – linka:</strong> Každý krok z mezery na další linku (nebo naopak) postoupí přesně o <strong>jeden základní tón</strong> hudební abecedy (<code>C → D → E → F → G → A → H</code>, mezinárodně B).</li>
        <li><strong>Proč je potřeba klíč:</strong> Bez notového klíče jsou linky a mezery bezejmenné – teprve klíč ukotví <em>jeden pevný vztažný bod</em> na určité lince.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Názvy not a oktávy</span> <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Které C se myslí? Velké, malé a „čárkované“</h4>
      <p>
        Sedm základních tónů <code>C D E F G A H</code> se opakuje po celé klaviatuře. <strong>Název tónu</strong> „C“ proto říká jen to, <em>která</em> klávesa ve vzorci se myslí – ne, <em>kde</em> leží. Teprve <strong>název s určením oktávy</strong> stanoví přesně jednu klávesu: <code>c'</code> není jen tak nějaké C, ale střední C klaviatury.
      </p>
      <ul class="k-physics-list">
        <li><strong>Oktáva začíná vždy u C:</strong> Každá oktáva sahá od <code>C</code> po <code>H</code>. Zápis se mění teprve u dalšího C – <code>h</code> proto leží hned <em>pod</em> <code>c'</code>, ne nad ním.</li>
        <li><strong>Velké = hluboko, malé = výš:</strong> <strong>Velká oktáva</strong> se tak jmenuje proto, že se její tóny píšou velkými písmeny (<code>C D E … H</code>). Oktáva nad ní se píše malými písmeny (<code>c d e … h</code>) – to je <strong>malá oktáva</strong>.</li>
        <li><strong>„Čárkované“ znamená: počítej čárky.</strong> Od středního C dostane každá vyšší oktáva o jednu čárku víc: <code>c'</code> = <em>jednočárkované c</em>, <code>c''</code> = <em>dvoučárkované c</em>, <code>c'''</code> = <em>tříčárkované c</em>. Místo čárek se píšou i horní indexy (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Názvy pocházejí ze staré německé varhanní tabulatury, ve které se nad písmena opravdu kreslily čárky.</li>
        <li><strong>Pod velkou oktávou:</strong> Směrem dolů následuje <strong>kontra oktáva</strong> (<code>C₁</code>, píše se i <code>,C</code>) a <strong>subkontra oktáva</strong> (<code>C₂</code>). Tam leží nejhlubší tóny klavíru, kontrabasu a varhan.</li>
        <li><strong>Takhle se to čte:</strong> <code>g'</code> = „jednočárkované g“, <code>fis''</code> = „dvoučárkované fis“, <code>a</code> = „malé a“, <code>H</code> = „velké H“, <code>E₁</code> = „kontra E“.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Basový klíč: velké C, malé c, c'</h5>
          <p>Tři C v odstupu oktávy: <code>C</code> na 2. pomocné lince dole, <code>c</code> ve 2. mezeře a <code>c'</code> na 1. pomocné lince nahoře.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Houslový klíč: c', c'', c'''</h5>
          <p>V houslovém klíči to pokračuje: <code>c'</code> na 1. pomocné lince dole, <code>c''</code> ve 3. mezeře a <code>c'''</code> na 2. pomocné lince nahoře.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Všechny oktávy klaviatury přehledně:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Subkontra oktáva</strong> <code>C₂ – H₂</code> (mezinárodně <code>C0 – B0</code>): jen tři nejhlubší klávesy klavíru od <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Kontra oktáva</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): nejhlubší basové tóny, např. <code>E₁</code> kontrabasu a baskytary (41 Hz).</li>
        <li><strong>Velká oktáva</strong> <code>C – H</code> (<code>C2 – B2</code>): např. hluboká struna C violoncella a hluboké <code>E</code> kytary.</li>
        <li><strong>Malá oktáva</strong> <code>c – h</code> (<code>C3 – B3</code>): hlavní oblast mužských hlasů; nejhlubší tón houslí je <code>g</code>.</li>
        <li><strong>Jednočárkovaná oktáva</strong> <code>c' – h'</code> (<code>C4 – B4</code>): střední C a komorní <code>a'</code> = 440 Hz.</li>
        <li><strong>Dvoučárkovaná oktáva</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): vysoké ženské hlasy, flétna a housle.</li>
        <li><strong>Tříčárkovaná oktáva</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): pikola a nejvyšší tóny sopránu – Královna noci zpívá až po <code>f'''</code>.</li>
        <li><strong>Čtyřčárkovaná oktáva</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), nad ní už jen <code>c'''''</code> (<code>C8</code>) jako nejvyšší klávesa klavíru.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Dva zápisy, tentýž tón:</strong> V Česku jsou obvyklá velká a malá písmena s čárkami (Helmholtzův zápis). Mezinárodně se oktávy místo toho počítají čísly, která se také mění u C: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Pravidlo pro malá písmena: počet čárek + 3 = číslo oktávy.</div>
        <div><strong>V této aplikaci:</strong> Popisky pod notami se řídí volbou „Názvy tónů“ v nastavení aplikace: u volby „České“ <code>c'</code>, <code>fis''</code>, <code>H</code>, u volby „Mezinárodní“ <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Pozor u keyboardů a DAW:</strong> Některé programy a nástroje (např. Ableton Live nebo keyboardy Yamaha) neříkají střednímu C <code>C4</code>, ale <code>C3</code>. Jednoznačné je číslo MIDI: střední C je vždy nota 60.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Přehled notových klíčů</span> <span class="k-ratio-chip">Houslový • basový • altový</span>
      </div>
      <h4>Tři pohledy na tutéž klaviaturu</h4>
      <p>
        Oranžově vyznačená linka vždy ukazuje <strong>opěrný tón</strong> klíče. Z tohoto jediného známého tónu se dá během okamžiku odvodit každá další linka.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Houslový klíč (klíč G)</h5>
          <p>Spirála obepíná <strong>2. linku odspodu = g' (G4)</strong>. Běžný pro melodické nástroje (housle, flétna, trubka), zpěv (soprán/alt) a pravou ruku klavíru.</p>
          <p><strong>Pomůcka pro linky (odspodu nahoru):</strong> <em>e' – g' – h' – d'' – f''</em> („Eva Griluje Houby, Dana Fazole“); mezery: <em>f' – a' – c'' – e''</em> („Fenka Andulka Cupitá Elegantně“).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Poslechnout opěrné g' (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Basový klíč (klíč F)</h5>
          <p>Obě tečky ohraničují <strong>4. linku odspodu = malé f (F3)</strong>. Běžný pro levou ruku klavíru, violoncello, kontrabas, baskytaru, pozoun, fagot a hluboké mužské hlasy.</p>
          <p><strong>Pomůcka pro linky (odspodu nahoru):</strong> <em>G – H – d – f – a</em> („Gustav Hledá Dva Fialové Autobusy“); mezery: <em>A – c – e – g</em> („Adam Cinká Elegantním Gongem“).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Poslechnout opěrné f (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altový klíč (klíč C)</h5>
          <p>Střed značky ukazuje přesně na <strong>3. (prostřední) linku = jednočárkované c' (C4 / střední C)</strong>. Hlavní klíč violy a starších sborových sazeb.</p>
          <p><strong>Trik se souměrností:</strong> Protože střední <code>C4</code> sedí přesně uprostřed, leží <em>c'</em> na 3. lince, <em>e'</em> na 4. lince, <em>g'</em> na 5. lince a směrem dolů <em>a</em> na 2. lince a <em>f</em> na 1. lince.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Poslechnout opěrné c' (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Totéž střední C (C4) spojuje všechny tři osnovy:</strong> V <strong>houslovém klíči</strong> leží c' na 1. pomocné lince <em>dole</em>, v <strong>altovém klíči</strong> přesně <em>uprostřed (3. linka)</em> a v <strong>basovém klíči</strong> na 1. pomocné lince <em>nahoře</em>!</div>
        <div><strong>Další zvláštní klíče (výhled):</strong> <strong>Tenorový klíč</strong> posouvá tentýž klíč C o linku výš na 4. linku (často pro vysoká místa violoncella, fagotu nebo pozounu). Oktávové klíče (houslový klíč s malou 8 pod sebou nebo nad sebou) pohodlně posunou kytaru nebo pikolu o celou oktávu bez zmatku pomocných linek.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Jisté čtení pomocných linek</span> <span class="k-ratio-chip">Až ±3 pomocné linky</span>
      </div>
      <h4>Ven z klece 5 linek – bez počítání</h4>
      <p>
        Když tóny leží nad 5. linkou nebo pod 1. linkou, osnova se jen pro danou notu prodlouží krátkými <strong>pomocnými linkami</strong>. V této aplikaci trénuješ až <strong>3 pomocné linky oběma směry</strong> – přesně ten rozsah, který se v kapelních, orchestrálních a klavírních notách vyskytuje denně.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Houslový klíč: 3 pomocné linky dole i nahoře</h5>
          <p>Obrázek ukazuje vlevo 3., 2. a 1. pomocnou linku dole (<code>f – a – c'</code>), uprostřed prostřední linku <code>h'</code> a vpravo 1., 2. a 3. pomocnou linku nahoře (<code>a'' – c''' – e'''</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Basový klíč: hluboké rejstříky a vysoké polohy</h5>
          <p>Směrem dolů sahají 3 pomocné linky přes <code>E – C</code> až ke kontra A (<code>A₁</code> = <code>A1</code>), směrem nahoru přes střední <code>c'</code> až k <code>e'</code> a <code>g'</code> pro melodickou hru violoncella nebo levé ruky.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Orientační bod místo počítání:</strong> Zapamatuj si v každém směru dvě pevné „bóje“ – v houslovém klíči např. dole <code>c'</code> (1. linka) a <code>a</code> (2. linka) a nahoře <code>a''</code> (1. linka) a <code>c'''</code> (2. linka). Každý tón hned nad nimi nebo pod nimi přečteš jako sousední krok.</li>
        <li><strong>Poznávej vzorce linek a mezer:</strong> Z <em>linky na linku</em> nebo z <em>mezery do mezery</em> je to vždy tercie (jako v kvintakordu!), z linky do mezery sekunda. Ušetří ti to aspoň polovinu přemýšlení.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Posuvky a zápis</span> <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Černé klávesy, enharmonika a past H/B</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fis</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / B</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Křížek (<code>♯</code>):</strong> Zvyšuje základní tón přesně o <strong>1 půltón</strong> (o jednu klávesu doprava). Z <code>F</code> se stane <code>Fis</code> / <code>F♯</code>.</li>
            <li><strong>Béčko (<code>♭</code>):</strong> Snižuje základní tón přesně o <strong>1 půltón</strong> (o jednu klávesu doleva). Z <code>G</code> se stane <code>Ges</code> / <code>G♭</code>.</li>
            <li><strong>Enharmonická záměna:</strong> Na klaviatuře sdílejí např. <code>Fis (F♯)</code> a <code>Ges (G♭)</code> přesně tutéž černou klávesu – v notách ale podle tóniny uvidíš různé stupně!</li>
            <li><strong>Pozor, česky vs. mezinárodně:</strong> Česky se bílá klávesa pod C jmenuje <strong>H</strong> a snížená černá klávesa <strong>B</strong>. Mezinárodně (např. anglicky) se bílá klávesa jmenuje <strong>B</strong> a černá <strong>B♭</strong> – ve francouzštině, italštině nebo španělštině naopak <strong>si</strong> a <strong>si♭</strong>. Kdykoli to můžeš přepnout v <em>nastavení aplikace</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tóniny a předznamenání</span> <span class="k-ratio-chip">Zpěv a hra z listu s ♮</span>
      </div>
      <h4>Když posuvky platí pro celou skladbu</h4>
      <p>
        Místo aby se <code>♯</code> nebo <code>♭</code> tisklo před každou jednotlivou notu, stojí stálé posuvky tóniny hned <strong>na začátku vedle notového klíče</strong>. Mění daný tón ve <strong>všech oktávách</strong>, dokud nezasáhne odrážka (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Křížkové tóniny (pořadí: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>V <strong>D dur (2♯)</strong> se z každého <code>F</code> stane <code>Fis</code> a z každého <code>C</code> <code>Cis</code> – teprve <code>♮</code> před poslední notou udělá z <code>F</code> zase bílou klávesu!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Béčkové tóniny (pořadí: B – Es – As – Des – Ges – Ces)</h5>
          <p>V <strong>Es dur (3♭)</strong> stojí <code>B</code>, <code>Es</code> a <code>As</code> na začátku osnovy a automaticky promění každou odpovídající notu – dokud je nezruší <code>♮</code> (jako před poslední notou: a místo as).</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Jak vzniká zvuk a tóny</span> <span class="k-ratio-chip">asi 343 m/s</span>
      </div>
      <h4>Od chvění vzduchu k sinusové křivce</h4>
      <p>
        Když brnkneš na kytarovou strunu nebo si začneš broukat, něco se velmi rychle chvěje sem a tam. Toto chvění postrkuje drobounké částečky vzduchu – stejně jako vlny na vodě se šíří tlaková vlna rychlostí asi <strong>343 metrů za sekundu</strong>. Když k tobě dorazí, bubínek se chvěje přesně ve stejném rytmu a mozek z toho udělá hudbu.
      </p>
      <p>
        Představ si houpačku, která se úplně plynule a rovnoměrně houpe dopředu a dozadu: když tento jemný pohyb zakreslíš v čase, vznikne <strong>sinusová křivka</strong>. Je to základní stavební kámen každého zvuku a má <strong>jedinou frekvenci</strong> bez čehokoli navíc. Skutečné nástroje kmitají mnohem „hrbolatěji“, protože současně míchají mnoho dalších vln.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Čistá sinusová křivka (1 frekvence)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Úplně kulatá křivka bez hran – zní hladce a neutrálně, jako ladička nebo tiché pískání.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Skutečný zvuk (základní tón + vyšší harmonické tóny)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Mnoho sinusových křivek se překrývá. Tyto zuby a prohlubně dávají každému nástroji jeho charakter.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = rychlost kmitání</strong> <span><code>65 Hz</code> (hluboké <code>C2</code>) kmitne 65krát za sekundu – v prostoru je to vlna opravdu dlouhá <strong>5,24 metru</strong>! <code>440 Hz</code> (<code>A4</code>) měří už jen <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktáva = dvojnásobná rychlost</strong> <span>Naše ucho myslí v poměrech: <code>220 → 440 Hz</code> (+220 Hz) a <code>440 → 880 Hz</code> (+440 Hz) zní jako přesně stejný skok – obojí je 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplituda = hlasitost</strong> <span>To, jak silně se vlna vychýlí (měří se v decibelech, dB), dělá tón hlasitějším nebo tišším. Rychlosti (výšky tónu) se to netýká.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tvar vlny = barva zvuku</strong> <span>Hladká vlna = měkká jako flétna. Zubatá vlna = kousavá a bohatá na vyšší harmonické tóny jako zkreslená elektrická kytara nebo trubka.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Hned si poslechni – oktávový skok a různé tvary vlny na C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Čistá sinusovka</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trojúhelník (měkčí)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Pila (kousavá)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvenční spektrum</span> <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Zvukový otisk prstu: co všechno je v jednom tónu?</h4>
      <p>
        Když klavír a kytara zahrají přesně tentýž tón <code>C4</code>, hned poznáš rozdíl – i když je hlavní frekvence stejná! Tajemství tkví v <strong>frekvenční spektru</strong>: každý přirozený tón je vlastně celý tým mnoha sinusových křivek najednou.
      </p>
      <p>
        Spektrum (nebo vizualizace v přehrávači hudby) ukazuje jako rentgen, které frekvence se jak hlasitě přidávají: úplně vlevo stojí základní tón (<code>1×</code>), vpravo vedle něj září jeho rychlejší sourozenci (vyšší harmonické tóny <code>2×</code> až <code>10×</code>). Zvol zvuk a hned uslyšíš rozdíl:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Čistý sinusový tón:</strong> Jen jediný sloupec u 1× – žádné vyšší harmonické tóny. Zní velmi hladce, skoro sterilně, protože ho žádné vyšší frekvence nepřibarvují.">▶ Sinusový tón (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Klavír (nahrávka):</strong> Silný základní tón podpírají kulaté nižší harmonické tóny, které směrem nahoru pozvolna slábnou – klavír tak zní plně a teple.">▶ Nahrávka klavíru (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Kytara (nahrávka):</strong> Drnknutá struna má ve středních a horních sloupcích znatelně víc energie – právě tam vzniká jasné, ostré drnknutí.">▶ Nahrávka kytary (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Smyčce (nahrávka):</strong> Smyčec dodává energii nepřetržitě i vysokým harmonickým tónům (6×–10×) – vzniká hedvábný třpyt, který snadno pronikne mixem.">▶ Nahrávka smyčců (C4)</button>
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
          <strong>Čistý sinusový tón:</strong> Jen jediný sloupec u 1× – žádné vyšší harmonické tóny. Zní velmi hladce, skoro sterilně, protože ho žádné vyšší frekvence nepřibarvují.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subbasy a basy (20 – 250 Hz)</strong> <span>Kopák, baskytara a základ. Tyto dlouhé vlny často ucítíš nejdřív v žaludku.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Středy a teplo (250 Hz – 2 kHz)</strong> <span>Tady žije zpěv, tělo klavíru a kytarové akordy. Příliš mnoho zní rychle „jako z hrnce“.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Prezence a ostrost (2 – 6 kHz)</strong> <span>Souhlásky jako „T“ a „K“, cvaknutí trsátka a jasnost. Naše ucho je tu obzvlášť citlivé.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Vzduch a lesk (6 – 20 kHz)</strong> <span>Třpyt činelů, jemný dech a hedvábný prostor až po hranici lidského sluchu.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktivní laboratoř vln</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Zastavit vlnu</button>
      </div>
      <h4>Sleduj naživo vlnové délky a smíšené vlny</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Přerušované čáry vždy označují <strong>1 celou vlnu základního tónu (zelená)</strong>. Pod ní kmitá <strong>2. tón (oranžová)</strong> – a úplně dole ve 3. stopě vidíš skutečný <strong>součet obou vln</strong>, přesně tak, jak tlačí na tvůj bubínek.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_CS["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktáva (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Velká tercie (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Malá tercie (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Velká sexta (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritón (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Malá sekunda (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Přírodní zákon hudby</span> <span class="k-ratio-chip">1× až 12× základní tón</span>
      </div>
      <h4>Stojaté vlny a řada harmonických tónů (1. až 12.)</h4>
      <p>
        Když brnkneš na strunu upevněnou vlevo i vpravo, zůstanou její konce v klidu. Proto kmitá současně jako celek, po polovinách (dvakrát rychleji), po třetinách (třikrát rychleji), po čtvrtinách… V každém jednotlivém tónu tak od přírody vzniká celý žebřík skrytých harmonických tónů!
      </p>
      <p>
        Klepni na dlaždice! Obzvlášť zajímavé jsou fialově označené tóny <strong>7</strong> a <strong>11</strong> („alpské fa“): leží <em>mezi</em> dvěma klávesami klavíru (7 asi 31 centů pod b) – čistá, nefalšovaná příroda.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_CS.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">${ot.num}. harm. tón</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Proč dur zní tak samozřejmě:</strong> Harmonické tóny <strong>4 : 5 : 6</strong> samy od sebe dávají zářivý durový kvintakord. Čistý mollový kvintakord se objeví mnohem výš, teprve u <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_CS.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Celá řada (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durové jádro (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollové jádro (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustické rázy</span> <span class="k-ratio-chip">Rozdíl v Hz = rázy za sekundu</span>
      </div>
      <h4>Když vlny „pumpují“: ladění podle sluchu</h4>
      <p>
        Když dvě struny znějí skoro stejně vysoko, jejich hřebeny se chvíli potkávají (dvojnásobná výchylka, tedy hlasitěji) a hned potom jdou přesně proti sobě (na chvíli ticho). Tomuto slyšitelnému vlnění („vau-vau-vau“) se říká <strong>rázy</strong>. Kolikrát za sekundu pulsují, prozradí přesně <strong>rozdíl v hertzech</strong>! Když jsou obě struny dokonale naladěné, vlnění se úplně uklidní.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · dokonalý klid)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2× za s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · rychlé chvění)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · drsné tření)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Ladění a klavírní kompromis</span> <span class="k-ratio-chip">Mezera +23,5 centu</span>
      </div>
      <h4>Proč žádný klavír na světě není naladěný „úplně čistě“</h4>
      <p>
        Zvláštní rozmar fyziky: když navrstvíš 12 čistých kvint (3:2), skončíš o kousek moc vysoko – asi o <strong>23,5 centu</strong> výš než 7 přesných oktáv! Kdyby ladič naladil C dur úplně čistě, vzdálené tóniny jako Fis dur by zněly příšerně falešně.
      </p>
      <p>
        Chytrý kompromis naší moderní hudby se jmenuje <strong>rovnoměrně temperované ladění</strong>: oktáva se prostě rozdělí na 12 přesně stejných krůčků. Každá píseň teď sice funguje v každé tónině – naše velká tercie (C–E) je ale na každém klavíru asi o <strong>14 centů výš</strong> než čistá přirozená tercie. Poslechni si rozdíl mezi teoretickým čistým laděním a skutečnou nahrávkou klavíru:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Čisté přirozené ladění (5:4)</h5>
          <p>Žádné rázy – hladce splývá, ale nefunguje ve všech tóninách:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Čistá tercie (5:4 · hladce)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Čistý kvintakord C dur</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Klavír / temperovaně (+14 ct)</h5>
          <p>Skutečné studiové nahrávky klavíru: lehké chvění – zato se dá hrát ve všech 12 tóninách:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Klavírní tercie (nahrávka C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Klavír C dur (nahrávka)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_CS(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_CS
    : RHYTHM_INSTRUMENTS_DATA_CS.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Jak se bicí a perkuse dělí o jeden groove (rozdělení frekvencí):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Každý nástroj má vlastní zvukový prostor, aby groove zůstal zřetelný: <strong>kopák</strong> úplně dole, <strong>malý buben</strong> v úderném středu, <strong>hi-hat a shaker</strong> úplně nahoře ve výškách.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Groove kapely (kopák + malý buben + hi-hat + shaker)</button>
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
      <p><strong>Role:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_CS() {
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
}
function renderSingAndPlayReferenceHTML_CS() {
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
}
function renderVocalsReferenceHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Lidský hlas</span> <span class="k-ratio-chip">První nástroj</span>
      </div>
      <h4>Jak funguje lidský hlas?</h4>
      <p>Hlas spojuje v jediném těle tři mechanicko-akustické systémy. Na rozdíl od kytary nebo flétny je „tělo nástroje“ pružné: během milisekund umíme současně měnit výšku tónu, hlasitost, obsah vyšších harmonických tónů i hlásky (samohlásky a souhlásky).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Motor (dech a opora)</strong> Při nádechu klesá kopule <em>bránice</em> a vytváří místo v plicích. Při zpěvu břišní a mezižeberní svaly dávkují <em>subglotický tlak vzduchu</em> („dechová opora“), místo aby se svíralo hrdlo.
        </div>
        <div class="physics-fact-item">
          <strong>2. Zdroj tónu (hrtan a hlasová štěrbina)</strong> V hrtanu se napínají dvě <em>hlasivky</em>. Tlak vzduchu zdola je rozevře, jejich pružnost a <em>Bernoulliho efekt</em> je zase zavřou (100–1000× za sekundu). Vzniká surový signál bohatý na vyšší harmonické tóny.
        </div>
        <div class="physics-fact-item">
          <strong>3. Rezonátor (hlasový trakt a formanty)</strong> Hltan, ústní a nosní dutina tento surový signál filtrují. Jazykem, čelistí, rty a měkkým patrem posouváme <em>formanty</em> (rezonanční vrcholy): tak rozlišujeme temné „U“ od světlého „I“.
        </div>
        <div class="physics-fact-item">
          <strong>4. Pěvecký formant (~3 000 Hz)</strong> Rozšířením dolní části hltanu soustřeďují školené klasické hlasy energii kolem 2,8–3,2 kHz. Protože orchestr je v tomto pásmu tišší, pronikne sólový operní hlas přes 80 nástrojů úplně bez zesílení!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Poslechnout zvuk samohlásky jako akord</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Rejstříky a techniky</span> <span class="k-ratio-chip">Barvy zvuku</span>
      </div>
      <h4>Hlasové rejstříky a pěvecké techniky</h4>
      <p>Podle toho, které svaly hlasivky jak silně napínají a jestli kmitá celá jejich hmota, nebo jen jemné okraje sliznice, se charakter hlasu zásadně mění:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Hrudní hlas (modální rejstřík, M1)</strong> Naplno kmitá celá hmota hlasivek. Výsledek: teplý, uzemněný zvuk bohatý na vyšší harmonické tóny – náš běžný mluvní hlas a základ síly v hlubokých a středních polohách.
        </div>
        <div class="physics-fact-item">
          <strong>Hlavový hlas a falzet (M2)</strong> Hlasivky se prodlouží a ztenčí; kmitají hlavně jejich jemné okraje. Zní to lehčeji, vznášivěji, skoro jako flétna (u mužů oddělený jako <em>falzet</em>, u žen plynulý jako lyrický hlavový hlas).
        </div>
        <div class="physics-fact-item">
          <strong>Smíšený hlas (mix / voix mixte)</strong> Překlenuje <em>passaggio</em> (přechod mezi hrudním a hlavovým rejstříkem). Díky vyváženému svalovému napětí zní přechod celou dobu stabilně, bez náhlého přeskočení.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, muzikál, gospel)</strong> Převaha hrudního hlasu prodloužená do vyšší polohy se silnou oporou trupu a přizpůsobenými samohláskami – hlasitě, přímo a s plnou prezencí – většinou asi po d²–f² (ženy), respektive a¹–c² (muži).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> Přirozené pravidelné kolísání frekvence a hlasitosti asi 5–7 Hz při uvolněném hrdle. Dodává dlouhým tónům teplo a pomáhá hlasu vyniknout v souboru.
        </div>
        <div class="physics-fact-item">
          <strong>Scat a alikvotní zpěv</strong> <em>Scat</em> (jazz) napodobuje sóla dechů rytmickými slabikami („shoo-be-doo“). Při <em>alikvotním zpěvu</em> tvaruje ústní dutina nad hlubokým základním tónem tak úzké rezonance, že jsou vyšší harmonické tóny slyšet jako druhá, hvízdavá melodie!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Sborová sazba (SATB)</span> <span class="k-ratio-chip">Hlasové obory a stavba</span>
      </div>
      <h4>Jak se dělí sbor: SATB a hlasové polohy</h4>
      <p>Standard pro smíšené sbory na celém světě se jmenuje <strong>SATB</strong> – podle čtyř hlavních hlasů shora dolů. Ve větších sborech se každá z těchto čtyř skupin často ještě dělí na I (výš/světleji) a II (níž/temněji), osmihlasně: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprán (S) • rozsah asi c¹–c³</strong> Nejvyšší ženský nebo chlapecký hlas. Většinou nese hlavní melodii, vede horní hlasy a dodává akordu záři a lesk.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • rozsah asi f–e²</strong> Hluboký ženský hlas (nebo hluboká chlapecká či kontratenorová poloha). Dodává harmonické srdce (tercie, septimy, průtahy plné tření) a zahušťuje zvuk pod sopránem.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • rozsah asi c–a¹</strong> Vysoký mužský hlas (zní o oktávu níž, než bývá zapsán v houslovém klíči!). Spojuje mužské a ženské rejstříky, zpívá lyrické protimelodie nebo zářivé nejvyšší tóny.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • rozsah asi E–e¹</strong> Nejhlubší mužský hlas a akustický základ sboru. Bas udává harmonický základní tón – když intonuje čistě, zapadnou nad ním na místo všechny ostatní hlasy.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprán, baryton a kontratenor</strong> Tři důležité obory mezi nimi: <em>mezzosoprán</em> (a–a², teplý mezi sopránem a altem), <em>baryton</em> (G–g¹, nejčastější mužský hlas mezi tenorem a basem) a <em>kontratenor</em> (mužská altová poloha díky školenému falzetu).
        </div>
        <div class="physics-fact-item">
          <strong>Další druhy sborů</strong> <em>Ženský sbor (SSAA)</em> a <em>mužský sbor (TTBB / barbershop)</em> používají užší polohy s obzvlášť hustým splýváním harmonických tónů. V moderním <em>popu a cappella</em> nahrazuje bicí hlas vokálních perkusí (beatbox).
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Poloha sopránu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Poloha altu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Poloha tenoru</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Základ basu</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonace a poslech</span> <span class="k-ratio-chip">Čisté ladění</span>
      </div>
      <h4>Proč sbor a cappella zní čistěji než klavír</h4>
      <p>Klavír je naladěný <strong>rovnoměrně temperovaně</strong>: jeho velké tercie znějí asi o 14 centů (asi o sedminu půltónu) výš, aby se dalo hrát ve všech dvanácti tóninách. Zpěvačky a zpěváci ale nejsou vázáni na pevné klávesy.</p>
      <p>Když sbor zpívá bez nástrojů, hlasy se automaticky přizpůsobí fyzikálně <strong>čistým poměrům frekvencí</strong> (oktáva 2:1, kvinta 3:2, velká tercie 5:4). Jakmile se tercie zazpívá opravdu čistě a bez rázů, společné harmonické tóny se zesílí – sbor najednou zní klidněji, plněji a zářivěji.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Stavba hlasů (bas → soprán)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Plný zvuk sboru SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Otevřít část „Zpěv“</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_CS = [{"key":"P1","symbol":"P1","name":"Čistá prima","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 znamená: oba tóny kmitají přesně stejně rychle. Zatímco 1. tón udělá jeden kmit, udělá 2. tón také přesně jeden kmit – je to tentýž tón.","category":"pure","mood":"Dokonalé splynutí, bod klidu, totožnost","physics":"Oba tóny mají přesně stejnou frekvenci (např. 261,6 Hz a 261,6 Hz). Zvukové vlny se přesně překrývají.","songsAsc":"„One Note Samba“ (melodie sloky na jednom tónu), začátek „Thank You for the Music“ (ABBA – první dvě slabiky)","songsDesc":"Každý opakovaný tón v rytmickém hooku (např. „Poker Face“ – Lady Gaga, intro)"},{"key":"m2","symbol":"m2","name":"Malá sekunda","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 znamená: vyšší tón kmitá jen nepatrně rychleji než hlubší. Hřebeny vln se znovu setkají až po 16 kmitech vyššího (a 15 kmitech hlubšího) tónu – mezitím se v uchu silně třou.","category":"tension","mood":"Velmi napjatá, číhavá, tajemná nebo naléhavá (citlivý tón!)","physics":"Vlny se znovu setkají až po 16 kmitech horního tónu. V uchu leží oba tóny tak blízko u sebe, že vzniká zřetelné akustické tření (drsnost).","songsAsc":"„Čelisti“ (téma žraloka: dů-dum…), „Růžový panter“ (předtaktí), „Pro Elišku“ (střídavý tón E–Dis–E)","songsDesc":"„Pro Elišku“ (Beethoven – první dva tóny E → Dis), „Joy to the World“ (první krok dolů)"},{"key":"M2","symbol":"M2","name":"Velká sekunda","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 znamená: na 8 kmitů hlubšího tónu připadá přesně 9 kmitů vyššího tónu. Tóny jsou stále blízko u sebe, ale zní to už jako jasný, otevřený melodický krok.","category":"major","mood":"Přirozený krok chůze, vypravěčská, otevřená, začátek melodie","physics":"Poměr 9:8 vznikne, když se navrství dvě čisté kvinty a odečte se oktáva. Zní jako jemný pohyb pryč od základního tónu.","songsAsc":"„Kočka leze dírou“ (první dva tóny), „Hodně štěstí, zdraví“ (z druhého na třetí tón: „Hod-ně ŠTĚS-tí“), „Tichá noc“","songsDesc":"„Yesterday“ (The Beatles – „Yes-ter-day“), „Mary Had a Little Lamb“"},{"key":"m3","symbol":"m3","name":"Malá tercie","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 znamená: zatímco hlubší tón kmitne 5krát, vyšší kmitne 6krát. Jednoduchý, pravidelný poměr, který našemu uchu připadá měkký a harmonický.","category":"minor","mood":"Zádumčivá, teplá, melancholická, ale také zemitá a intimní","physics":"Poměr 6:5 je stále velmi jednoduchý (konsonance), interval je ale užší než velká tercie – základní recept na každý mollový akord.","songsAsc":"„Seven Nation Army“ (The White Stripes – první skok v basovém riffu), „Greensleeves“, „Smoke on the Water“ (první krok)","songsDesc":"Volání kukačky v lese, „Skákal pes“, „Hey Jude“ (The Beatles – „Hey Jude“)"},{"key":"M3","symbol":"M3","name":"Velká tercie","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 znamená: na 4 vlny hlubšího tónu připadá přesně 5 vln vyššího tónu. Protože jsou čísla 5 a 4 tak malá, splynou oba tóny v teplý, zářivý durový zvuk.","category":"major","mood":"Zářivá, přívětivá, teplá, plná naděje (srdce každého durového akordu)","physics":"Poměr 5:4 se úplně sám objevuje už jako 5. tón v přirozené řadě harmonických tónů každého zpívaného nebo drnkaného tónu.","songsAsc":"„Ovčáci, čtveráci“, „Oh When the Saints“, „Morning Has Broken“ (Cat Stevens), „Kumbaya“","songsDesc":"„Summertime“ (Gershwin), „Swing Low, Sweet Chariot“, „Osudová“ (Beethoven – 5. symfonie)"},{"key":"P4","symbol":"P4","name":"Čistá kvarta","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 znamená: zatímco hlubší tón udělá 3 kmity, stihne vyšší přesně 4. Obě vlny se na stejném místě setkají už po každém 3. hřebenu!","category":"pure","mood":"Vyzývavá, slavnostní, fanfárová, otevřená","physics":"Kvarta je obrat kvinty v oktávě a má velmi jednoduchý poměr 4:3. Samotná působí mimořádně stabilně, nad basem ale může vyžadovat rozvod do tercie.","songsAsc":"„Svatební pochod“ (Wagner), „Když jsem k vám chodíval“, „Harry Potter“ (Hedwig’s Theme – první skok), „Amazing Grace“","songsDesc":"„Malá noční hudba“ (Mozart – první interval), „Oh Come, All Ye Faithful“"},{"key":"TT","symbol":"TT","name":"Tritón (zvětšená kvarta / zmenšená kvinta)","semitones":6,"ratio":"přibl. 45 : 32","ratioExplain":"45 : 32 znamená: obě vlny skoro nenajdou společný rytmus – znovu se setkají až po 32, respektive 45 kmitech. Naše ucho slyší tento neustálý protiběh jako jiskřivé napětí!","category":"tension","mood":"Vznášivý, tajemný, elektrizující, nerozvedený","physics":"Na klavíru dělí oktávu přesně uprostřed (6 půltónů). Protože vlny nemají jednoduchý společný násobek, vzniká výrazné tření, které v dominantním septakordu (V7) slouží jako motor hudby.","songsAsc":"„Simpsonovi“ (titulní melodie: „The Simp-sons“), „Maria“ (West Side Story)","songsDesc":"„Black Sabbath“ (úvodní riff), „YYZ“ (Rush)"},{"key":"P5","symbol":"P5","name":"Čistá kvinta","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 znamená: vyšší tón kmitá přesně 1,5krát tak rychle jako základní tón. Na 2 dlouhé vlny dole připadají přesně 3 kratší vlny nahoře – proto zní kvinta tak pevně a čistě!","category":"pure","mood":"Hrdinská, silná, uzemněná, křišťálově jasná (základ power chordů)","physics":"Po oktávě vůbec nejjednodušší číselný poměr (3:2). Horní tón kmitá přesně 1,5krát tak rychle jako základní – proto s kvintami (power chordy) znějí čistě i zkreslené elektrické kytary.","songsAsc":"„Hvězdné války“ (hlavní téma), „Twinkle, Twinkle, Little Star“, „Tak pravil Zarathustra“","songsDesc":"„Flintstoneovi“, „Hra o trůny“ (titulní melodie – první skok dolů)"},{"key":"m6","symbol":"m6","name":"Malá sexta","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 znamená: na 5 kmitů základního tónu připadá 8 kmitů horního tónu. Vzorec je měkký, široce rozepjatý a má lehce toužebné zabarvení.","category":"minor","mood":"Toužebná, dramatická, hořkosladká, filmově romantická","physics":"Obrat velké tercie (8:5). Spojuje široký melodický prostor s měkkým mollovým zabarvením.","songsAsc":"„The Entertainer“ (Scott Joplin – po předtaktí), „In My Life“ (The Beatles – kytarové intro)","songsDesc":"„Love Story“ (filmová melodie: Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Velká sexta","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 znamená: zatímco hlubší tón kmitne 3krát, vyšší kmitne 5krát. Díky malým číslům 5 a 3 zní tento velký interval obzvlášť teple, kulatě a přívětivě.","category":"major","mood":"Rozmáchlá, srdečná, pastorální, vstřícná","physics":"Poměr 5:3 je úzce spřízněný s malou tercií a zní velmi měkce a zpěvně.","songsAsc":"„U panského dvora“, „My Bonnie Lies Over the Ocean“, Nokturno Es dur op. 9 č. 2 (Chopin – začátek), „Dashing Through the Snow“ (Jingle Bells)","songsDesc":"„Music of the Night“ (Fantom opery), „Man in the Mirror“ (Michael Jackson – „I’m gonna make a change“)"},{"key":"m7","symbol":"m7","name":"Malá septima","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (v řadě přirozených tónů také 7 : 4) znamená: horní tón už má skoro dvojnásobnou rychlost oktávy (18:9 by bylo 2:1), zůstává ale těsně pod ní. Vzniká tím typicky ležérní tah blues a soulu.","category":"tension","mood":"Bluesová, ležérní, soulová, s jemným tahem dolů","physics":"V řadě přirozených tónů se přirozená septima objevuje dokonce v poměru 7:4. Bere hudbě přísnost a dává blues, funku a jazzu uvolněný groove.","songsAsc":"„The Winner Takes It All“ (ABBA), „Somewhere“ (West Side Story – „There’s a place for us“), „Star Trek“ (původní téma)","songsDesc":"„Watermelon Man“ (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Velká septima","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 znamená: do 16 : 8 (tedy 2 : 1, oktávy!) chybí už jen nepatrný krok. Protože oba tóny kmitají skoro – ale ještě ne úplně – v souladu oktávy, vzniká jemné, měňavé tření.","category":"tension","mood":"Zasněně vznášivá (v akordu maj7), nebo ostře třecí (samostatně)","physics":"Jen o půltón pod oktávou (15:8). Samotná se silně tře, ale zasazená do durového kvintakordu (Cmaj7) zní jako beztížná loungeová nebo filmová hudba.","songsAsc":"„Take On Me“ (a-ha – v refrénu), „Superman“ (střední část)","songsDesc":"„I Love You“ (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Čistá oktáva","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 znamená: vyšší tón kmitá přesně dvakrát tak rychle jako základní (jeho vlnová délka je přesně poloviční). Na každou dlouhou vlnu připadají přesně 2 krátké vlny – splynou skoro v jediný tón!","category":"pure","mood":"Šíře, lesk, zaokrouhlení – tentýž tón o patro výš","physics":"Přesně dvojnásobná frekvence (2:1). Když muži zpívají píseň „společně“ s ženami nebo dětmi, většinou zpívají automaticky v oktávách.","songsAsc":"„Sil jsem proso“ (z druhého na třetí tón), „Somewhere Over the Rainbow“ (Čaroděj ze země Oz), „Singin’ in the Rain“","songsDesc":"„Willow Weep for Me“"},{"key":"m9","symbol":"m9","name":"Malá nona","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 znamená: horní tón kmitá o něco víc než dvakrát tak rychle jako základní (oktáva + malá sekunda). Složitý poměr vytváří dramatické, ohnivé napětí.","category":"tension","mood":"Exotická, dramatická, vysoce napjatá (napětí flamenca a jazzu)","physics":"Oktáva plus malá sekunda. Díky velké vzdálenosti zní o něco otevřeněji než úzká malá sekunda, ale temnou ostrost si zachovává.","songsAsc":"Alterované jazzové dominanty (V7♭9) a kytarové běhy flamenca","songsDesc":"Dramatické akcenty filmové hudby"},{"key":"M9","symbol":"M9","name":"Velká nona","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 znamená: zatímco hluboký základní tón kmitne 4krát, udělá vysoký tón 9 kmitů (víc než dvojnásobná rychlost). Výsledkem je velmi otevřený, ušlechtilý a vznášivý zvuk.","category":"major","mood":"Vzdušná, moderní, ušlechtile vznášivá (barva popu a neo-soulu)","physics":"Oktáva plus velká sekunda (nebo dvě čisté kvinty nad sebou: C → G → D). Dodává akordům (add9 / maj9) třpytivý, široký zvuk.","songsAsc":"„Every Breath You Take“ (The Police – kytarové arpeggio používá právě tuto roztaženou nonu!)","songsDesc":"Moderní klavírní voicingy popu a R&B"}];
const CADENCE_ENCYCLOPEDIA_CS = [{"id":"authentic","category":"classic","name":"Klasická úplná kadence","formula":"I – IV – V – I","tag":"Základ a opora","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Ve čtyřech taktech vypráví celý krátký příběh: **I (tónika)** představí domov. **IV (subdominanta)** otevře dveře a vydá se na cestu. **V (dominanta)** vytvoří díky citlivému tónu největší napětí a **I** toto napětí uspokojivě rozvede.","songs":["„Twist and Shout“ – The Beatles (I – IV – V)","„La Bamba“ – Ritchie Valens","„Three Little Birds“ – Bob Marley","Skoro každá klasická dětská a lidová píseň"]},{"id":"plagal-amen","category":"classic","name":"Plagální závěr („amen“)","formula":"I – IV – I","tag":"Teplá a vznešená","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Na rozdíl od napjaté dominanty (**V**) chybí akordu **IV** ostrý citlivý tón k tónice. Přechod **IV → I** proto nepůsobí dramaticky vyhroceně, ale měkce, konejšivě a skoro slavnostně – klasicky ho známe jako „amen“ na konci chorálů.","songs":["„Hey Jude“ – The Beatles (dlouhé závěrečné „na-na-na“ s ♭VII–IV–I)","„Let It Be“ – The Beatles (mezihra F–C)","Tradiční gospelové a chrámové závěry („amen“)"]},{"id":"half-cadence","category":"classic","name":"Poloviční závěr (otevřená otázka)","formula":"I – IV – ii – V","tag":"Oblouk napětí","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Fráze, která zůstane stát na **dominantě (V)**, působí jako dvojtečka ve větě: „…⁠a za chvíli se to stane!“ Ve sloce nebo v pre-chorusu se poloviční závěr postará o to, aby nástup refrénu na **I** zapůsobil jako osvobození.","songs":["Hlavní témata klasických sonát (Mozart, Haydn)","Skoro každý popový pre-chorus před velkým refrénem","„Óda na radost“ – Ludwig van Beethoven (konec prvního verše)"]},{"id":"pachelbel","category":"classic","name":"Pachelbelova sekvence","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Od baroka po pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Geniální basová linka z doby kolem roku 1700: bas střídavě klesá o kvartu a stoupá o sekundu (**C → G → A → E → F → C**), než **F → G** vede zpátky na tóniku. Každý krok plynule zapadá do dalšího, takže celý řetěz osmi akordů zní konejšivě a zároveň se nekonečně žene vpřed.","songs":["„Kánon D dur“ – Johann Pachelbel","„Basket Case“ – Green Day","„Memories“ – Maroon 5","„Go West“ – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Popová hymna „4 akordů“","formula":"I – V – vi – IV","tag":"Popová klasika","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Asi nejúspěšnější akordový postup posledních 50 let! Trik: uprostřed se skrývá **klamný závěr (V → vi)**, který dodá bolest a emoce. A protože končí na otevřené **IV** místo na **I**, nikdy se úplně neuklidní – refrén by se dal poslouchat ve smyčce donekonečna.","songs":["„Let It Be“ – The Beatles (sloka)","„Someone Like You“ – Adele (refrén)","„With or Without You“ – U2","„No Woman, No Cry“ – Bob Marley","„Don’t Stop Believin’“ – Journey"]},{"id":"doowop","category":"pop","name":"Soulový postup 50. let","formula":"I – vi – IV – V","tag":"Soul a retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Ze zářivé tóniky (**I**) se jemně sklouzne do příbuzného paralelního mollového akordu (**vi**) – oba sdílejí dva ze tří tónů! Potom se přes **IV** a **V** vytvoří neodolatelný tah zpátky na začátek.","songs":["„Stand By Me“ – Ben E. King","„Every Breath You Take“ – The Police","„Unchained Melody“ – The Righteous Brothers","„Happiness Is a Warm Gun“ – The Beatles (závěr)"]},{"id":"sad-pop","category":"pop","name":"Emotivní postup s mollovým začátkem","formula":"vi – IV – I – V","tag":"Melancholie a síla","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Zajímavé: jsou to přesně tytéž čtyři akordy jako u „I – V – vi – IV“ – ale smyčka začíná na **paralelním mollovém akordu (vi)**. Základní nálada se tím hned změní ze zářivého optimismu na zádumčivou touhu, i když se přes **I** a **V** znovu buduje obrovská energie.","songs":["„Zombie“ – The Cranberries (Em – C – G – D)","„Save Tonight“ – Eagle-Eye Cherry","„Numb“ – Linkin Park","„Despacito“ – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Nostalgická mollová subdominanta","formula":"I – IV – iv – I","tag":"Hořkosladká a hollywoodská","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Jeden z nejdojemnějších triků harmonie: nejdřív to jde optimisticky na **IV (F dur)**, ale potom se právě tento akord překvapivě zbarví do **iv (f moll)** – mluví se o *modal interchange* (výpůjčka z c moll). Tón **A** přitom klesne o půltón na **As** a něžně táhne zpátky ke **G** z tóniky.","songs":["„In My Life“ – The Beatles","„Don’t Look Back in Anger“ – Oasis (pre-chorus F → Fm → C)","„Wake Me Up When September Ends“ – Green Day","Klasické disneyovské balady a staré filmové titulky"]},{"id":"creep-chromatic","category":"pop","name":"Chromatické stoupání („Creep“)","formula":"I – III7 – IV – iv","tag":"Klasika na zlomené srdce","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Poslouchej skrytý vnitřní hlas: v C dur (**I**) leží **G**, nezvyklý durový akord **E7 (III7)** ho zvedne na **Gis**, **F dur (IV)** stoupá dál na **A** a **f moll (iv)** ho nechá teskně klesnout na **As**. Nenápadná melodická linka (**G → Gis → A → As**) drží citově pohromadě celou píseň.","songs":["„Creep“ – Radiohead","„The Air That I Breathe“ – The Hollies","„Get Free“ – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"„Royal Road“ – královská cesta (Ódó šinkó)","formula":"IV – V – iii – vi","tag":"Hymna J-popu a anime","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"V Japonsku platí za královskou cestu mezi akordovými postupy: začíná hned plná energie na **IV**, prožene se přes **V**, ale nepřistane na bezpečné **I** a místo toho vznášivě proklouzne přes **iii** a **vi**. Brání to definitivnímu klidu a vytváří typicky euforicko-toužebný pocit moderních soundtracků.","songs":["„Kimi wa Rock o Kikanai“ – Aimyon (J-pop, refrén)","„Never Gonna Give You Up“ – Rick Astley (refrén)","Nespočet úvodních písní anime a soundtracků Nintenda (např. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Rozvod průtahu (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegantní napětí","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"U **Vsus4** se velká tercie dominantního akordu (**H** v G dur) krátce pozdrží a nahradí ji kvarta (**C**). Vznikne vznášivé, kovové napětí, které se na další dobu drobným krokem **C → H** osvobodivě uvolní do skutečné dominanty **V** a potom na **I**.","songs":["„Crazy Little Thing Called Love“ – Queen","„Pinball Wizard“ – The Who"]},{"id":"deceptive","category":"epic","name":"Klamný závěr","formula":"I – IV – V – vi","tag":"Citový zvrat","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Po **I – IV – V** je náš mozek na 100 % nastavený na to, že uslyší osvobodivý durový akord (**I**). Citlivý tón se sice opravdu rozvede do základního tónu C – ale bas pod něj položí **A** místo **C** (a moll místo C dur). Výsledek: překvapivý, zádumčivý okamžik s husí kůží.","songs":["„Hallelujah“ – Leonard Cohen (v místě „the minor fall, the major lift…“)","„Livin’ on a Prayer“ – Bon Jovi","Mnoho vrcholů filmové hudby (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"„Mariova kadence“ (vítězná fanfára)","formula":"I – ♭VI – ♭VII – I","tag":"Videohry a fanfáry","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"S akordy **♭VI (As dur)** a **♭VII (B dur)** se tu najednou objeví dva silné durové akordy z mollového světa. Když bas hrdinsky pochoduje vzhůru po celých tónech (**As → B → C**), hned vznikne triumfální pocit vítězství, dobrodružství a dokončené úrovně!","songs":["„Super Mario Bros.“ – fanfára po dokončení úrovně (Nintendo)","„With a Little Help from My Friends“ – The Beatles / Joe Cocker (závěr)","„P.S. I Love You“ – The Beatles a klasické rockové závěry"]},{"id":"mixolydian-rock","category":"epic","name":"Kadence stadionového rocku (mixolydická)","formula":"I – ♭VII – IV – I","tag":"Rock a groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Žádný špičatý citlivý tón, žádný upjatý učebnicový závěr: díky **♭VII (B dur – s tónem b místo citlivého tónu h)** získá C dur zemitý, rebelský rockový charakter (mixolydická stupnice). Z **I** se ležérně klesne o celý tón na **♭VII** a přes **IV** se mohutně dorazí domů.","songs":["„Sweet Child o’ Mine“ – Guns N’ Roses","„Sympathy for the Devil“ – The Rolling Stones","„Hey Jude“ – The Beatles (závěrečný refrén)","„Royals“ – Lorde"]},{"id":"andalusian","category":"epic","name":"Andaluská kadence","formula":"vi – V – IV – III7","tag":"Flamenco a drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Už po staletí ztělesnění vášně a dramatu: bas nezadržitelně klouže po stupních dolů (**A → G → F → E**), dokud ohnivý durový akord **E7 (III7)** prudce nestrhne pohled vzhůru a nerozpoutá koloběh od začátku.","songs":["„Hit the Road Jack“ – Ray Charles","„Smooth Criminal“ – Michael Jackson","„Sultans of Swing“ – Dire Straits (sloka)"]},{"id":"jazz251","category":"jazz","name":"Jazzový spoj ii–V–I","formula":"ii – V7 – I – I","tag":"Jazz a groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"V jazzu a soulu nahrazuje běžnou IV často měkká paralela subdominanty (**ii**, v C dur: Dm). Z **ii** přes **V7** na **I** klesá bas vždy o čistou kvintu (D → G → C) – nejpřirozenější gravitační pohyb západní hudby.","songs":["„Sunday Morning“ – Maroon 5 (celá píseň se skládá skoro jen z ii – V7 – I!)","„Autumn Leaves“ – jazzový standard","„Fly Me to the Moon“ – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swingový standard (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing a standardy","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Dospělá jazzová sestra postupu z 50. let: velká septima v **Imaj7 (Cmaj7)** zušlechtí domov třpytivým leskem, než se **vi → ii → V7** hebce prohoupne taktem podél kvintového kruhu.","songs":["„I Got Rhythm“ – George Gershwin (rhythm changes)","„Blue Moon“ – Richard Rodgers","„Heart and Soul“ – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Tritónová substituce","formula":"ii – ♭II7 – I – I","tag":"Tajná zbraň jazzu","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Proč se dá v C dur místo **G7 (V7)** prostě zahrát **Des7 (♭II7)**? Protože oba akordy v sobě nesou přesně tentýž **tritón (F a H / Ces)**! Bas teď navíc hebce klouže po půltónech dolů: **D → Des → C**.","songs":["„The Girl from Ipanema“ – Antônio Carlos Jobim","Typické závěrečné obraty v lo-fi hip-hopu, neo-soulu a gospelu"]},{"id":"blues12","category":"jazz","name":"Bluesová kadence (dominantní blues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues a rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"V klasické harmonii nese dominantní septimu hlavně V (**V7**). Blues toto pravidlo hodí přes palubu a dá všem třem základním akordům (**I7, IV7, V7**) drsné, zemité tření mezi velkou tercií a malou septimou – právě z toho vzniká nenapodobitelný bluesový pocit.","songs":["„Johnny B. Goode“ – Chuck Berry","„Hound Dog“ – Elvis Presley","„Sweet Home Chicago“ – Robert Johnson / Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_CS = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_CS = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Kvintakord • Úroveň 1","formula":"1 – 3 – 5","name":"Durový kvintakord (C / Cmaj)","notesC":"C · E · G","structure":"velká tercie (4 půltóny) + malá tercie (3 půltóny)","character":"Světlý, stabilní, otevřený a klidný. Akusticky nejvyváženější kvintakord, protože jeho tóny pocházejí přímo z prvních harmonických tónů (4:5:6) základního tónu.","usage":"Domovský přístav a závěrečný akord skoro všech durových skladeb (tónika I), zářivé refrény, hymny a lidové písně.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Kvintakord • Úroveň 1","formula":"1 – ♭3 – 5","name":"Mollový kvintakord (Cm / Cmin)","notesC":"C · Es · G","structure":"malá tercie (3 půltóny) + velká tercie (4 půltóny)","character":"Teplý, zádumčivý, jemně melancholický nebo vážný. Celou náladu otočí už jediný půltón: stačí nižší tercie.","usage":"Tónika v mollových skladbách (i) a také procítěný paralelní stupeň (vi) v bezpočtu popových balad.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Kvintakord • Úroveň 1","formula":"1 – ♭3 – ♭5","name":"Zmenšený kvintakord (C° / Cdim)","notesC":"C · Es · Ges","structure":"malá tercie (3 půltóny) + malá tercie (3 půltóny)","character":"Úzký, napjatý, neklidný a tajemný. Mezi základním tónem a ♭5 vzniká tritón plný napětí (6 půltónů), který naléhavě hledá rozvod.","usage":"Akord na citlivém tónu, tedy na 7. stupni v dur (vii°), a akord na 2. stupni v moll (ii°), také dramatický průchodný akord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Kvintakord • Úroveň 1","formula":"1 – 3 – ♯5","name":"Zvětšený kvintakord (C+ / Caug)","notesC":"C · E · Gis","structure":"velká tercie (4 půltóny) + velká tercie (4 půltóny)","character":"Vznášivý, zasněný, surreálný a lehce tajuplný. Protože jsou všechny vzdálenosti stejně velké (souměrné rozdělení oktávy na třetiny), ztratí ucho na chvíli půdu pod nohama.","usage":"Chromatické přechody nahoru (např. C → C+ → C6 → C7), balady Beatles („Oh! Darling“), filmová hudba a snové scény.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Průtah • Úroveň 2","formula":"1 – 4 – 5","name":"Kvartový průtah (Csus4 / Csus)","notesC":"C · F · G","structure":"čistá kvarta (5 půltónů) + velká sekunda (2 půltóny)","character":"Otevřený, plný očekávání a vznášivý – ani dur, ani moll, protože tercie chybí a nahrazuje (zadržuje) ji 4.","usage":"Klasicky se žene zpátky do velké tercie (Csus4 → C). Proslulý v rockových riffech (The Who „Pinball Wizard“), v chválách, folku a slavnostních závěrech.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Průtah • Úroveň 3","formula":"1 – 2 – 5","name":"Sekundový průtah (Csus2)","notesC":"C · D · G","structure":"velká sekunda (2 půltóny) + čistá kvarta (5 půltónů)","character":"Vzdušný, široký, jasný a moderní – ještě otevřenější a méně naléhavý než sus4. Nechává hodně prostoru pro zpěv a melodie.","usage":"Akustický pop, indie, ambient, kytarová arpeggia (The Police, Coldplay, Tom Petty „Free Fallin’“).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Barva z praxe • Dvojzvuk","formula":"1 – 5 (– 8)","name":"Power chord (C5)","notesC":"C · G (· C)","structure":"čistá kvinta (7 půltónů), záměrně bez tercie","character":"Průrazný, syrový, přímý a bez tónorodu (ani dur, ani moll). Protože nezní tercie, splývají vyšší harmonické tóny i při silném zkreslení kytary, aniž by se zvuk slil.","usage":"Páteř rocku, punku a metalu – s jediným tvarem hmatu se dá posouvat po celém hmatníku.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Barva z praxe • Čtyři tóny","formula":"1 – 3 – 5 – 6","name":"Durový kvintakord s velkou sextou (C6, sixte ajoutée)","notesC":"C · E · G · A","structure":"durový kvintakord + velká sexta (9 půltónů)","character":"Slunečný, okouzlující, nostalgický a příjemný – jako teplý úsměv ze starých časů, bez tření septimy. (Obsahuje stejné tóny jako Am7!)","usage":"Swing, závěry Beatles („She Loves You“), havajská kytara, šanson a měkká alternativa k maj7 na tónice.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Barva z praxe • Čtyři tóny","formula":"1 – ♭3 – 5 – 6","name":"Mollový kvintakord s velkou sextou (Cm6)","notesC":"C · Es · G · A","structure":"mollový kvintakord + velká sexta (9 půltónů)","character":"Trpký, elegantní a lehce tajemný: velká sexta mollový zvuk prosvětlí a mezi malou tercií a sextou leží tritón. (Obsahuje stejné tóny jako Aø7!)","usage":"Jako mollová subdominanta s přidanou sextou před dominantou, jako mollová tónika v jazzu a bossa nově a také ve filmové a detektivní hudbě.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Barva z praxe • Čtyři tóny","formula":"1 – 3 – 5 – 9","name":"Akord add9 (Cadd9)","notesC":"C · E · G · D","structure":"durový kvintakord + velká nona (14 půltónů), bez septimy","character":"Lesklý, svěží, emotivní a moderní. Na rozdíl od sus2 zůstává teplá velká tercie; na rozdíl od maj9 chybí jazzová septima.","usage":"Jeden z vůbec nejoblíbenějších akordů popu a písničkářů (Oasis „Wonderwall“, Green Day, akustické balady).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septakord • Úroveň 2","formula":"1 – 3 – 5 – ♭7","name":"Dominantní septakord (C7)","notesC":"C · E · G · B","structure":"durový kvintakord + malá septima (10 půltónů)","character":"Silný, bluesový a ženoucí se vpřed. Mezi velkou tercií (E) a malou septimou (B) leží tritón, který jako magnet táhne k tónice (F).","usage":"Motor západní harmonie na V. stupni (V7 → I) – a v blues dokonce zemitá základní barva na všech třech stupních (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septakord • Úroveň 2","formula":"1 – 3 – 5 – 7","name":"Velký durový septakord (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"durový kvintakord + velká septima (11 půltónů)","character":"Hedvábný, zasněný, ušlechtilý, teplý a vznášivý. Jemné tření mezi velkou septimou a oktávou dodá durovému zvuku hned hloubku a eleganci.","usage":"Bossa nova, neo-soul, lo-fi beaty, jazzové balady a ušlechtilý akord na tónice nebo subdominantě (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septakord • Úroveň 2","formula":"1 – ♭3 – 5 – ♭7","name":"Malý mollový septakord (Cm7 / Cmin7)","notesC":"C · Es · G · B","structure":"mollový kvintakord + malá septima (10 půltónů)","character":"Sametový, uvolněný, cool a měkký. Malá septima bere čistému moll tíhu a dělá ho kulatým a hebkým.","usage":"Všudypřítomný ve funku, R&B, soulu a lo-fi, klasický začátek jazzové kadence ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septakord • Úroveň 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Zmenšeně malý septakord (Cm7♭5 / Cø7)","notesC":"C · Es · Ges · B","structure":"zmenšený kvintakord + malá septima (10 půltónů)","character":"Hořkosladký, toužebný, zádumčivý a ušlechtile temný. Méně ostrý než zmenšený septakord, zato plný teplého podzimního napětí.","usage":"Ústřední II. stupeň každé mollové kadence (iiø7 – V7 – i) – známý z „Autumn Leaves“, šansonu a filmových balad.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septakord • Úroveň 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Zmenšený septakord (C°7 / Cdim7)","notesC":"C · Es · Ges · Heses (A)","structure":"3 malé tercie nad sebou (3 + 3 + 3 půltóny)","character":"Vysoce dramatický, vyhrocený, teatrální – obsahuje hned dva propletené tritóny. Zcela souměrný: základním tónem může být kterýkoli z jeho 4 tónů!","usage":"Stupňuje napětí v klasice a němém filmu, slouží jako chromatický přechodný akord (např. C → Cis°7 → Dm7) a jako žolík pro modulace.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septakord • Úroveň 3","formula":"1 – ♭3 – 5 – 7","name":"Velký mollový septakord (Cm(maj7))","notesC":"C · Es · G · H","structure":"mollový kvintakord + velká septima (11 půltónů)","character":"Tajemný, filmový, plný napětí a lehce temný. V horních třech tónech (Es–G–H) se skrývá zvětšený kvintakord!","usage":"Slavný závěrečný akord „Jamese Bonda“ a filmu noir, také charakteristický zvuk chromatických mollových linek („Stairway to Heaven“, „My Funny Valentine“).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz a tenze • Úroveň 4","formula":"1 – 3 – 5 – 7 – 9","name":"Akord maj9 (Cmaj9)","notesC":"C · E · G · H · D","structure":"velký durový septakord + velká nona (14 půltónů)","character":"Bohatý, třpytivý, vznášivý a luxusní. Nahoře nad teplým základem C zní celý kvintakord G dur (G–H–D).","usage":"Neo-soul, fusion, smooth jazz, R&B a široce zářivý závěrečný akord moderních aranžmá.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz a tenze • Úroveň 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominantní 7♭9 (C7♭9)","notesC":"C · E · G · B · Des","structure":"dominantní septakord + malá nona (13 půltónů)","character":"Ohnivý, dramatický, orientálně kořeněný a nesmírně toužící po rozvodu. Nad základním tónem C stojí celý zmenšený septakord (E–G–B–Des)!","usage":"Klasická dominanta jazzu a flamenca před mollovým akordem (V7♭9 → i) – neodolatelně táhne k cíli.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz a tenze • Úroveň 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominantní 7♯9 • „Hendrixův akord“ (C7♯9)","notesC":"C · E · G · B · Dis","structure":"dominantní septakord + zvětšená nona (15 půltónů)","character":"Syrový, funkový, kousavý a elektrizující! Zní jako dur a moll zároveň, protože do sebe naráží dole velká tercie (E) a nahoře ♯9 (zní jako malá tercie Es).","usage":"Nesmrtelný díky Jimimu Hendrixovi („Purple Haze“), dále funk, blues rock, soul a moderní jazzové dominanty.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_CS = {"sec1Tag":"1. Základní princip","sec1Chip":"Vrstvení tercií","sec1Title":"Co je akord – a jak se staví?","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ Přímé srovnání: dur ↔ moll","lexTag":"2. Slovník akordů","lexChip":"19 druhů k poslechu","lexTitle":"Všechny důležité druhy akordů přehledně","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"Kvintakordy","filterSus":"Sus a barvy","filterSeventh":"Septakordy","filterExtended":"Jazz a tenze","lblStructure":"Stavba:","lblCharacter":"Charakter zvuku:","lblUsage":"Praxe a opora pro sluch:","btnBlock":"▶ Plný souzvuk","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Obraty a akordy s jiným basem","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"Proč nejhlubší tón mění charakter akordu","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Klesající bas (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatonické akordy na stupních","sec4Chip":"Stupnice → akordy","sec4Title":"Které akordy jsou v tónině automaticky","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Moll","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Zm.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Zm.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (často E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Všech 7 stupňů v C dur (I → vii° → I)","sec4BtnMinScale":"▶ Všech 7 stupňů v a moll (i → VII → i)","sec5Tag":"5. Tenze, voicingy a vedení hlasů","sec5Chip":"9 • 11 • 13 a vedení hlasů","sec5Title":"Od základního hmatu k ušlechtilému zvuku","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. Tahák na akordové značky","sec6Chip":"Čtení značek","sec6Title":"Jak spolehlivě rozluštit akordové značky z celého světa","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"Durový kvintakord (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Mollový kvintakord (1–♭3–5)"},{"code":"C7","meaning":"Dominantní septakord (dur + malá 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Velký durový septakord (dur + velká 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Malý mollový septakord (moll + malá 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Zmenšený kvintakord / zmenšený septakord"},{"code":"Cø7 · Cm7♭5","meaning":"Zmenšeně malý septakord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Zvětšený kvintakord (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Průtah: tercii nahrazuje 4, nebo 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Přidaná 9 (bez 7) · akord se sextou · bas E"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. Kompas pro trénink sluchu","sec7Chip":"Metoda 4 kroků","sec7Title":"Jak při tréninku sluchu spolehlivě poznat akordy","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"Na intervaly →","sec7JumpCadences":"Na kadence a harmonii →","sec7JumpCircle":"Na kvintový kruh →","sec7JumpArranging":"Na aranžování →"};
const PRODUCTION_REFERENCE_COPY_CS = {"sec1Tag":"1. Mapa frekvencí","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Frekvenční spektrum: kde je který nástroj doma","sec1Lead":"Náš sluch zachytí přibližně <strong>20 Hz až 20 kHz</strong> – výšky tónů a frekvence ale vnímáme <strong>logaritmicky po oktávách</strong>: zdvojnásobení frekvence (např. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) zní pokaždé jako stejně velký krok nahoru. Právě proto se při tréninku EQ používá <strong>růžový šum (pink noise)</strong>: každé oktávě dává přesně stejné množství energie. Klepni na kterékoli pásmo a poslechni si jeho zesílení v šumu nebo čistý referenční tón:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tón","bands":[{"hz":63,"title":"63 Hz • Subbasy","range":"20 – 80 Hz","desc":"Spíš cítit než slyšet: hluboký základ kopáku, sub z bicího automatu 808 a síla kina. Příliš mnoho hned spolkne celý headroom a na malých reproduktorech duní."},{"hz":125,"title":"125 Hz • Basy a tlak","range":"80 – 180 Hz","desc":"Teplo a tělesný úder baskytary, těla kopáku a hlubokého mužského hlasu. Tady se rozhoduje, jestli základ nese, nebo duní."},{"hz":250,"title":"250 Hz • Plnost / bláto","range":"180 – 350 Hz","desc":"Tělo pro kytary, klavír a zpěv – ale také nejčastější <strong>blátivá oblast</strong>, když se tu navrší příliš mnoho stop. Jemné zeslabení zvuk hned vyčistí."},{"hz":500,"title":"500 Hz • Dřevo a karton","range":"350 – 750 Hz","desc":"Dřevité teplo akustických nástrojů; když je pásma příliš, zní mix hned dutě, papírově nebo „jako z krabice“."},{"hz":1000,"title":"1 kHz • Jádro a nos","range":"750 Hz – 1,5 kHz","desc":"Ústřední opěrný bod skoro každé melodie – nese i na miniaturních reproduktorech telefonu. Příliš mnoho působí rychle nosově nebo kvákavě."},{"hz":2000,"title":"2 kHz • Prezence a úder","range":"1,5 – 3 kHz","desc":"Srozumitelnost řeči, úder trsátka, lupnutí malého bubnu a průraznost. V této oblasti je lidské ucho obzvlášť citlivé."},{"hz":4000,"title":"4 kHz • Přímost a ostrost","range":"3 – 5,5 kHz","desc":"Souhlásky, ostrost kytary a blízkost „přímo před nosem“. Dávkuj opatrně: příliš mnoho uši rychle unaví."},{"hz":8000,"title":"8 kHz • Brilance a lesk","range":"6 – 10 kHz","desc":"Ostré sykavky (sibilance kolem 6–7 kHz), třpyt činelů a svěží studiový lesk akustické kytary a zpěvu."},{"hz":12000,"title":"12 kHz • Vzduch (air)","range":"10 – 16 kHz","desc":"Otevřený, hedvábný třpyt „vzduchu“ nad celým mixem – jako čerstvě otevřené okno, bez ostrosti."}],"sec2Tag":"2. Porozumět ekvalizéru (EQ)","sec2Chip":"Filtry • činitel Q • zeslabit, nebo zesílit","sec2Title":"Čtyři tvary filtrů a pravidlo „nejdřív uklidit, pak barvit“","sec2Lead":"<strong>Ekvalizér</strong> je v podstatě citlivý regulátor hlasitosti pro jednotlivá frekvenční pásma. Kdo zná čtyři základní tvary, uslyší zásahy hned cíleně:","sec2Items":["<strong>Low-cut (filtr typu horní propust):</strong> Odřízne všechno pod mezní frekvencí. Nejdůležitější úklidový filtr v mixu – odstraňuje hluk prstů na strunách, dupání a basový nepořádek ze zpěvu, kytar, smyčců a činelů.","<strong>High-cut (filtr typu dolní propust):</strong> Tlumí všechno nad mezní frekvencí. Změkčí pronikavé stopy nebo nenápadně posune podkladové plochy dozadu.","<strong>Bell / zvonový filtr a činitel Q:</strong> Zesiluje nebo zeslabuje okolí zvolené frekvence. <strong>Činitel Q</strong> určuje šířku: <em>malé Q</em> (např. <code>0,7</code>) tvaruje široce a hudebně; <em>vysoké Q</em> (např. <code>4–6</code>) pracuje úzce a chirurgicky proti jednotlivým rušivým frekvencím.","<strong>Low-shelf a high-shelf (policový filtr):</strong> Zesiluje nebo zeslabuje celou oblast basů nebo výšek rovnoměrně jako mírná náhorní plošina (např. shelf „vzduchu“ +2 dB od 10 kHz).","<strong>Nejdřív ubrat, pak přidat; maskování:</strong> Když dva nástroje bojují o stejnou oblast (např. kopák a basa kolem 80–120 Hz), zní jemné <em>zeslabení</em> vedlejší role skoro vždy čistěji než nekonečné přidávání té hlavní."],"sec2BtnLowcut":"▶ A/B: Low-cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Široké Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Úzké Q (4,6)","sec2BtnCutMid":"▶ A/B: Zeslabené středy (−11 dB na 500 Hz)","sec3Tag":"3. Stereo obraz a panorama","sec3Chip":"Vlevo • střed • vpravo","sec3Title":"Jak vytvořit šířku, aby se mix nerozpadl","sec3Lead":"V <strong>panoramatu</strong> rozmisťujeme nástroje mezi krajní levou stranu (<code>L 100 %</code>), střed (<code>C 0 %</code>) a krajní pravou stranu (<code>R 100 %</code>). Rozdíl uslyšíš nejlépe ve sluchátkách nebo ze dvou reproduktorů:","sec3LeftTitle":"Co patří doprostřed (center)","sec3LeftText":"<strong>Kopák, basa, malý buben a hlavní zpěv</strong> tvoří stabilní osu uprostřed. Hluboké frekvence mají hodně energie – úplně vlevo nebo vpravo působí nestabilně a na mono aparaturách ztrácejí tlak.","sec3RightTitle":"Co může doleva a doprava","sec3RightText":"<strong>Doprovodné kytary, klavír/klávesy, sbory, perkuse a protimelodie</strong> uvolní po stranách místo pro zpěv. Zrcadlové dvojice (např. kytara vlevo, klavír vpravo) drží rovnováhu.","sec3Note":"<strong>Ověř kompatibilitu s mono:</strong> Klubové aparatury, bluetooth reproduktory a telefony často smíchají levý a pravý kanál do <em>mono</em>. Pokud extrémně široký efekt v mono najednou zní dutě nebo tence, jeho fázové složky se navzájem ruší.","sec3BtnMono":"▶ 1. Úzký mono mix (všechno uprostřed)","sec3BtnStereo":"▶ 2. Široký stereo mix (kytara L · klavír P)","sec3BtnPanSweep":"▶ 3. Jízda panoramatem (vlevo → střed → vpravo)","sec4Tag":"4. Hloubka prostoru (blízko a daleko)","sec4Chip":"Dozvuk • delay • přímý zvuk","sec4Title":"Třetí rozměr: co stojí vpředu a co se vznáší v pozadí","sec4Lead":"Živý mix má tři osy: <strong>výšku</strong> (frekvence), <strong>šířku</strong> (panorama) a <strong>hloubku</strong> (vpředu ↔ vzadu). Náš mozek odhaduje vzdálenost v prostoru podle tří jednoduchých vodítek:","sec4Steps":["<strong>1. Suchý zvuk vs. dozvuk (dry/wet):</strong> Čím víc přímého, suchého zvuku k tobě dorazí, tím blíž zdroj zvuku stojí. Hodně dozvuku (<em>reverb</em>) signál hned posune dál do prostoru.","<strong>2. Jas (útlum výšek):</strong> Vzduch na dálku pohlcuje vysoké frekvence. Signál bohatý na výšky působí blízko, lehce ztemnělý signál (high-cut) působí vzdáleněji.","<strong>3. Pre-delay a delay místo stálého dozvuku:</strong> Krátký <em>pre-delay</em> (20–50 ms před dozvukem) nechá zpěv i s pocitem prostoru stát jasně vpředu. Rytmické <em>delaye</em> (ozvěny) často vytvoří víc hloubky a mnohem méně bláta než dlouhé dozvuky."],"sec4BtnDry":"▶ Blízko a přímo (suché, v mixu vpředu)","sec4BtnWet":"▶ Daleko a měkce (tišší, hodně dozvuku)","sec5Tag":"5. Dynamika, kompresor a headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Zkrotit úroveň, ale hudbu nezploštit","sec5Lead":"<strong>Dynamika</strong> je rozdíl mezi tichými a hlasitými místy. <strong>Kompresor</strong> je jako bleskově rychlý automatický regulátor hlasitosti, který jemně zachytí hlasité špičky, aby zůstaly lépe slyšet tiché detaily:","sec5Facts":[{"title":"Threshold (práh)","text":"Od jaké úrovně signálu (např. −18 dBFS) kompresor vůbec zasahuje. Všechno pod ní zůstává beze změny."},{"title":"Ratio (poměr)","text":"Jak silně se stlačí úrovně nad prahem: <code>2:1</code> je jemné, <code>4:1</code> pevné, od <code>10:1</code> se mluví o limiteru."},{"title":"Attack (doba náběhu)","text":"Jak rychle kompresor zabere: <em>rychle</em> (1–5 ms) vyhladí tvrdé špičky; <em>pomalu</em> (20–40 ms) propustí první úder (punch)."},{"title":"Release (doba doběhu)","text":"Jak rychle se úroveň vrátí k normálu – nejhudebněji v groovu podle tempa písně."}],"sec5Headroom":"<strong>Headroom a digitální clipping (<code>0 dBFS</code>):</strong> V digitálním světě je <code>0 dBFS</code> tvrdý strop – všechno nad ním se tvrdě zkreslí (clipping). Při mixování klidně nech na hlavním výstupu rezervu <code>6 dB</code> (headroom); teprve dobře nastavený <strong>limiter</strong> na konci bezpečně zvedne celkovou hlasitost.","sec6Tag":"6. Poslech v praxi a ochrana sluchu","sec6Chip":"Fletcher-Munson a přestávky","sec6Title":"Proč tichý poslech chrání tvé uši i tvé mixy","sec6Steps":["<strong>Past hlasitosti (křivky stejné hlasitosti, Fletcher-Munson / ISO 226):</strong> Při vyšší hlasitosti vnímá lidské ucho basy a výšky automaticky silněji. Proto „o 1 dB hlasitější“ zní v testu A/B skoro vždy lépe – při srovnávání tedy hlasitost vždy vyrovnej!","<strong>Zkontroluj mix potichu:</strong> Ztlum mix krátce na pokojovou hlasitost. Když zůstanou zpěv, malý buben a hlavní melodie jasně srozumitelné, vyvážení sedí.","<strong>Ochrana sluchu a přestávky:</strong> Po 30–45 minutách soustředěného poslechu si uši zvyknou na příliš ostré výšky nebo na příliš mnoho basů. Už 5 minut skutečného ticha sluch znovu nastaví – a dlouhodobě ho chrání."],"sec6JumpArticle":"Článek: Tělo, hrana a vzduch →","sec6JumpPhysics":"Na fyziku a zvuk →","sec6JumpArranging":"Na aranžování →"};
const MELODY_REFERENCE_COPY_CS = {"sec1Tag":"1. Krok, skok a obrys","sec1Chip":"Proč nám melodie zůstávají v uchu","sec1Title":"Co dělá melodii nezapomenutelnou","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. Motiv, variace a sekvence","sec2Chip":"Ze 3 tónů je píseň","sec2Title":"Opakování s malou změnou: tajemství melodií, které se nedají dostat z hlavy","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. Frázování a otázka–odpověď","sec3Chip":"Předvětí • závětí • nádech","sec3Title":"Interpunkce hudby: proč jsou pomlky stejně důležité jako tóny","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. Akordické tóny a tóny napětí","sec4Chip":"Melodie potkává harmonii","sec4Title":"Jak se melodické tóny třou o akordy pod nimi a jak se rozvádějí","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. Formy písní a oblouk napětí","sec5Chip":"Intro • Sloka • Refrén • Bridge","sec5Title":"Architektura celých písní","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"Intro","role":"Úvod a atmosféra","desc":"Představí tempo, tóninu a barvu zvuku – často ústředním riffem nebo akordovým vzorcem, ještě bez zpěvu."},{"name":"Sloka (verse)","role":"Příběh a výstavba","desc":"Vypráví text a pohybuje se většinou v klidnější, hlubší poloze, aby později ještě zbyl prostor směrem nahoru."},{"name":"Pre-chorus","role":"Rampa napětí","desc":"Krátká přechodová část (2–4 takty), která harmonicky i melodicky přitvrdí a vyvolá největší těšení na refrén."},{"name":"Refrén (chorus)","role":"Vrchol a hook","desc":"Citový střed písně: nejchytlavější melodie, většinou vyšší poloha, jasný rytmus a plnější aranžmá."},{"name":"Bridge (díl C)","role":"Kontrast a bod obratu","desc":"Po 2. refrénu záměrně vybočí (nové akordy, nový melodický obrys), aby poslední refrén znovu pořádně zabral."},{"name":"Outro","role":"Doznění a závěrečný obraz","desc":"Klidně stáhne energii, zopakuje hook nebo skončí překvapivým závěrečným akordem."}],"sec5FormLink":"Hudební formy","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. Kompas pro melodický diktát","sec6Chip":"Metoda 4 kroků","sec6Title":"Jak si při tréninku melodie spolehlivě zapamatovat a poznat","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"Na solmizaci a stupně →","sec6JumpIntervals":"Na intervaly →","sec6JumpRhythm":"Na rytmus a takty →","sec6JumpArranging":"Na aranžování →"};
const COUNTERPOINT_REFERENCE_COPY_CS = {"sec1Tag":"1. Co je kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"Když dvě melodie vedou rovnocenný rozhovor","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. Čtyři druhy pohybu hlasů","sec2Chip":"Abeceda pohybu","sec2Title":"Jak se dva hlasy mohou vůči sobě pohybovat","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. Konsonance a zákaz paralel","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"Proč jsou paralelní kvinty a oktávy v kontrapunktu zakázané","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. Pět druhů kontrapunktu podle Fuxe","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Krok za krokem k volnému kontrapunktu","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"1. druh","role":"1 : 1 • Nota proti notě","desc":"Na každý tón cantu firmu připadá přesně jeden konsonantní tón. Cvičí smysl pro protipohyb a čisté cílové intervaly."},{"name":"2. druh","role":"2 : 1 • Dvě proti jedné","desc":"Dvě půlové noty na jeden tón cantu firmu. Poprvé přicházejí do hry plynulé nepřízvučné průchodné disonance."},{"name":"3. druh","role":"4 : 1 • Čtyři proti jedné","desc":"Čtyři čtvrťové noty na jeden tón cantu firmu. Vznikají živé melodické oblouky s průchodnými a střídavými tóny."},{"name":"4. druh","role":"Synkopy a průtahy","desc":"Konsonantní tón se podrží přes taktovou čáru, krátce se tře jako disonance (např. 7–6 nebo 4–3) a jemně se rozvede dolů."},{"name":"5. druh","role":"Floridus • Kvetoucí","desc":"Volně spojuje všechny čtyři předchozí druhy do výrazné a pružné protimelodie – opravdová hudba!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. Imitace, kánon a fuga","sec5Chip":"Jeden nápad, mnoho hlasů","sec5Title":"Když se hlasy navzájem napodobují a zrcadlí","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. Kontrapunkt dnes a poslechový kompas","sec6Chip":"Od Bacha po pop a film","sec6Title":"Kde se s kontrapunktem denně setkáváš – a jak ho slyšet","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"Na melodii a formu písně →","sec6JumpIntervals":"Na intervaly →","sec6JumpChords":"Na akordy →","sec6JumpArranging":"Na aranžování →"};
const INTONATION_REFERENCE_COPY_CS = {"sec1Tag":"1. Co je intonace?","sec1Chip":"Centy a jemné doladění","sec1Title":"Víc než „správně, nebo špatně“ – umění přesně se trefit","sec1Lead":"<strong>Intonace</strong> znamená trefit tón nejen přibližně, ale v souvislosti s ostatním zvukem přesně čistě – vůči základnímu tónu, akordu nebo souboru. Jemné odchylky se v hudbě měří v <strong>centech</strong>: 100 centů je přesně jeden půltón, 1 200 centů je oktáva.","sec1LeftTitle":"Příliš nízko (flat, − centy)","sec1LeftText":"Zní matně, těžce nebo „pod tónem“. Ve sboru, u smyčců a dechů se to často stává, když ochabne tělesné napětí, nebo v klesajících linkách.","sec1RightTitle":"Příliš vysoko (sharp, + centy)","sec1RightText":"Zní úzce, stísněně nebo pronikavě. Často vzniká při přílišném tlaku, množství vzduchu nebo napětí – hlavně ve vysokých polohách a v hlasitých místech.","sec1BtnFlat":"▶ Příliš nízko (−25 ct)","sec1BtnClean":"▶ Čistě (0 ct)","sec1BtnSharp":"▶ Příliš vysoko (+25 ct)","sec2Tag":"2. Slyšet rázy","sec2Chip":"Akustický kompas","sec2Title":"Proč ucho vnímá rozladění jako „vlnění“","sec2Lead":"Když jsou dva tóny vůči sobě nepatrně rozladěné, jejich zvukové vlny se střídavě zesilují a zeslabují – vzniká rytmické pulsování: <strong>rázy</strong>. Čím větší odchylka, tím rychlejší chvění. Když se tón přiblíží k čistému místu, vlnění se zpomaluje, až nakonec úplně zmizí. Rychlost závisí i na výšce tónu: u a¹ (440 Hz) dá 30 centů asi 8 rázů za sekundu, 10 centů asi 2,5 – o oktávu níž jen polovinu.","sec2Facts":[{"name":"±30–35 ct (výrazné)","desc":"Rychlé, neklidné chvění – snadno slyšitelné a ideální pro začátek."},{"name":"±15–20 ct (střední)","desc":"Jasně slyšitelné pulsování, jako jemné tremolo nad zvukem."},{"name":"±5–10 ct (jemné)","desc":"Pomalé, líné vlnění – jemná oblast pro sbor, orchestr a studio."},{"name":"0 ct (zapadlo)","desc":"Klidné rozzáření a citelná rezonance – tón „zapadne na místo“."}],"sec2BtnFast":"▶ Silné chvění (+30 ct)","sec2BtnSlow":"▶ Pomalé vlnění (+10 ct)","sec2BtnLocked":"▶ Zapadlo (0 ct)","sec3Tag":"3. Čisté a rovnoměrně temperované ladění","sec3Chip":"Proč 5 : 4 zapadne na místo","sec3Title":"V akordu zní „čistě“ něco jiného než na klavíru","sec3Lead":"Klavír používá <strong>rovnoměrně temperované ladění</strong> (každý půltón přesně 100 centů), aby všech 24 tónin fungovalo stejně dobře. Hlasy, smyčce a dechy mohou každý tón pružně přizpůsobit a akordy ladí <strong>čistě</strong>, takže se vyšší harmonické tóny potkávají bez rázů:","sec3Ratios":[{"name":"Oktáva (2 : 1)","offset":"0 ct","desc":"V obou laděních stejná – naprosto klidná, otevřená a bez tření."},{"name":"Čistá kvinta (3 : 2)","offset":"+2 ct","desc":"Jen o nepatrné 2 centy širší než na klavíru – stabilní páteř souboru."},{"name":"Velká tercie (5 : 4)","offset":"−14 ct","desc":"Citelně nižší než na klavíru! Právě díky tomu durový akord teple a zářivě „zapadne na místo“."},{"name":"Malá tercie (6 : 5)","offset":"+16 ct","desc":"Citelně vyšší než na klavíru – dává mollovým akordům jasný klid místo tupého tlaku."}],"sec3Note":"<strong>Důležité pro cvičení:</strong> V tréninku intonace proto za „čistý“ platí tón <em>čistě naladěný</em> k bordunu nebo akordu – přesně tak v praxi intonují smyčce, dechy a sbory.","sec3BtnThirdEt":"▶ Velká tercie temperovaně (+14 ct)","sec3BtnThirdJust":"▶ Velká tercie čistě (5 : 4)","sec3BtnChordCompare":"▶ Durový akord: temperovaně → čistě","sec4Tag":"4. Intonace v souzvuku","sec4Chip":"Harmonie a melodie","sec4Title":"Tentýž tón potřebuje podle své role jiné doladění","sec4Lead":"Dobrá intonace není strnulá – při hře i zpěvu se neustále hledá rovnováha mezi <strong>vertikálním</strong> (akordickým) a <strong>horizontálním</strong> (melodickým) slyšením:","sec4Items":["<strong>Tercie v akordu (vertikálně):</strong> V držených durových akordech velkou tercii lehce uvolni (−14 ct), v mollových akordech malou tercii jemně zvedni (+16 ct), až chvění zmizí.","<strong>Citlivé tóny (horizontálně):</strong> V melodii citlivý tón (např. H před C) často táhne o kousek nahoru k cílovému tónu – zvyšuje to melodické napětí.","<strong>Základní tón a kvinta jako opora:</strong> Bas a kvinta nesou základ. Když stojí klidně, najdou si tercie a sexty své místo skoro samy.","<strong>Hlasitost a poloha:</strong> Při zesilování nebo ve vysokých polohách se mnoho hlasů a nástrojů posouvá nahoru – vědomě zůstaň v uvolnění a poslouchej směrem dolů."],"sec4BtnChordSharp":"▶ Durový akord: tercie moc vysoko (+18 ct nad čistou)","sec4BtnChordJust":"▶ Durový akord: čistě naladěný","sec4BtnMinorJust":"▶ Mollový akord: čistě naladěný","sec5Tag":"5. Typické nástrahy v praxi","sec5Chip":"Hlas, smyčce, dechy","sec5Title":"Na co si dát pozor u různých nástrojů","sec5Lead":"Každý nástroj má vlastní intonační záludnosti – kdo je zná, opraví je bleskově podle sluchu:","sec5Tips":[{"name":"Zpěv a sbor","desc":"Klesající linky a dlouhé držené tóny často padají; velké tercie v závěrečném akordu raději uvolni a netlač je nahoru."},{"name":"Smyčce (housle, violoncello…)","desc":"Prázdné struny používej jako oporu pro čisté kvinty a při výměně polohy cílový tón nejdřív uslyš v duchu a teprve potom ho hmátni."},{"name":"Dechy (dřevěné a žesťové)","desc":"Nátisk, vedení dechu a teplota v místnosti posouvají jednotlivé tóny – pravidelné cvičení s bordunem trénuje automatické vyrovnávání."},{"name":"Kytara a pražce","desc":"Příliš silný stisk nebo tažení do strany tón zvyšuje; tiskni struny lehce a těsně u pražce."}],"sec6Tag":"6. Kompas cvičení pro jemné uši","sec6Chip":"Strategie pro praxi","sec6Title":"Ve 4 krocích k jisté intonaci","sec6Lead":"Intonace není vrozený talent, ale cílený návyk – už pár minut denně nad klidným vztažným tónem sluch citelně promění:","sec6Steps":["<strong>1. Nejdřív nech působit základ:</strong> Než začneš hodnotit, vědomě se zaposlouchej do bordunu nebo akordu – hledej klidné „zapadnutí na místo“, ne osamocenou výšku tónu.","<strong>2. Tiše si broukej:</strong> Při nejistotě si krátce zabroukej nejdřív vztažný a potom cílový tón – tělo často hned ucítí, jestli tón chce nahoru, nebo dolů.","<strong>3. Sluchátka a střední hlasitost:</strong> Právě u ±5–15 centů jsou jemné rázy ve sluchátkách mnohem zřetelnější než z malého reproduktoru telefonu.","<strong>4. Kombinuj bordun a trénink:</strong> Hraj nebo zpívej pomalé stupnice s nástrojem <em>Bordun a ladicí tón</em> a zpřesňuj svůj úsudek v <em>tréninku intonace</em> od úrovně 1 do 5."],"sec6JumpIntervals":"Na intervaly →","sec6JumpVocals":"Na zpěv a hlas →","sec6JumpPhysics":"Na fyziku a zvuk →","sec6JumpTemperament":"Článek: Ladění a koma →"};
const TABLATURE_REFERENCE_COPY_CS = {"sec1Tag":"1. Šest linek, šest strun","sec1Chip":"Vysoká struna nahoře","sec1Title":"Obrázek hmatníku","sec1Lead":"<strong>Tabulatura</strong>, zkráceně <strong>tab</strong>, ti ukazuje, kde na kytaře držet prsty. Každá linka znamená jednu strunu: úplně nahoře je tenká vysoká <strong>struna e</strong>, úplně dole tlustá hluboká <strong>struna E</strong>.","sec1Memory":"<strong>Pomůcka:</strong> Polož si kytaru naplocho na klín, struny směřují ke stropu. Z tvého pohledu je teď vysoká struna e nejdál, tedy nahoře, přesně jako v tabulatuře.","sec1FigTitle":"Akord C dur: nejdřív tón po tónu, potom dohromady","sec1FigText":"Zleva: struna A na 3. pražci, struna D na 2. pražci, struna G prázdná, struna {h} na 1. pražci, vysoká struna e prázdná. Úplně vpravo zní všech pět současně.","sec1BtnSeq":"Postupně","sec1BtnAll":"Dohromady","sec1Points":["Písmena vlevo jsou názvy strun. V mnoha tabulaturách chybí.","„TAB“ na začátku říká jen to, že jde o tabulaturu, ne o notovou osnovu."],"sec2Tag":"2. Čtení čísel","sec2Chip":"Pražec, ne prst","sec2Title":"Každé číslo je pražec","sec2Lead":"Číslo ti říká, na kterém <strong>pražci</strong> strunu stiskneš. Myslí se tím políčko mezi kovovými pražci na krku. Počítá se od hlavy kytary.","sec2Points":["<strong>3</strong> znamená: stiskni strunu na 3. pražci. Který prst použiješ, tam napsáno není.","<strong>0</strong> znamená prázdnou strunu: brnkni bez stisknutí.","<strong>x</strong> znamená tlumený tón: struny se jen dotkneš a ozve se cvaknutí.","<strong>Vedle sebe</strong> znamená postupně, zleva doprava. <strong>Nad sebou</strong> znamená současně.","Když na lince není číslo, strunu nehraješ."],"sec2FigTitle":"Krátký riff ke čtení","sec2FigText":"Začíná takto: struna A dvakrát prázdná, struna A na 3. pražci, struna D prázdná. Na konci znějí dvě struny současně. Značka ukazuje, kde právě jsi.","sec2Btn":"Poslechnout riff","sec3Tag":"3. Tabulatura, diagram hmatu, nebo noty?","sec3Chip":"Tři způsoby zápisu","sec3Title":"Třikrát tentýž akord a moll","sec3Lead":"Tabulatura a noty tu ukazují akord tón po tónu, diagram hmatu ho ukazuje najednou.","sec3Btn":"Poslechnout","sec3TabTitle":"Tabulatura","sec3TabText":"<strong>Ukazuje</strong> strunu, pražec a pořadí. <strong>Chybí</strong> názvy tónů a často i rytmus.","sec3GripTitle":"Diagram hmatu","sec3GripLabel":"Diagram hmatu a moll od hluboké struny E: nehrát, prázdná, 2. pražec, 2. pražec, 1. pražec, prázdná","sec3GripText":"<strong>Ukazuje</strong> celý hmat. Struny stojí svisle, hluboká struna E je vlevo, x znamená nehrát. <strong>Chybí</strong> pořadí a rytmus.","sec3NotesTitle":"Noty","sec3NotesText":"<strong>Ukazují</strong> výšku a délku tónu pro každý nástroj. <strong>Chybí,</strong> na které struně tón zahrát.","sec3Tool":"Na hmatníku vidíš každý hmat i jako tabulaturu. Klepni tam na „Jako tabulatura“.","sec4Tag":"4. Rytmus v tabulatuře","sec4Chip":"Někdy je, někdy není","sec4Title":"Stejná čísla, jiný rytmus","sec4Lead":"Čísla ti říkají, co stisknout, ale ne, jak dlouho to zní. Najdeš pro to tři řešení:","sec4Points":["<strong>Bez rytmu:</strong> Tak vypadá mnoho tabulatur na internetu. Vzdálenost čísel je nanejvýš nápověda.","<strong>Nožičky u tabulatury:</strong> Čárky a trámce stojí přímo u čísel nebo pod linkami.","<strong>Noty nad ní:</strong> Notová osnova ukazuje rytmus, tabulatura hmat."],"sec4LegendTitle":"Jak to zapisuje Lauscher","sec4LegendText":"Zleva: <strong>čtvrťová</strong> s nožičkou, dvě <strong>osminové</strong> s trámcem, <strong>půlová</strong> s kroužkem a nožičkou, <strong>celá</strong> s kroužkem bez nožičky. Pevné pravidlo neexistuje, jiné sešity to zapisují jinak.","sec4ATitle":"Rytmus A","sec4AText":"Dvě čtvrťové, dvě osminové, jedna čtvrťová.","sec4ABtn":"Poslechnout rytmus A","sec4BTitle":"Rytmus B","sec4BText":"Čtyři osminové, potom jedna půlová.","sec4BBtn":"Poslechnout rytmus B","sec4Tip":"<strong>Tip:</strong> Nejdřív poslouchej, potom hraj. Když máš zvuk v uchu, stačí z tabulatury vyčíst už jen hmaty.","sec4Article":"Článek: Je tahle tabulatura správně? →","sec5Tag":"5. Značky technik","sec5Chip":"V tisku a na internetu","sec5Title":"Jak se tón zahraje","sec5Lead":"Značky u čísel prozradí techniku hry. Nahoře vždy vidíš tištěnou značku, vedle názvu způsob zápisu v internetových tabulaturách.","sec5Hammer":"Brnkni jen první tón. Druhý tón zahraješ úderem prstu na strunu.","sec5Pull":"Brnkni jen první tón. Potom prst ze struny odtáhneš a zazní nižší tón.","sec5Slide":"Prst po struně sklouzne na další číslo, nahoru nebo dolů.","sec5Bend":"Vytáhni strunu do strany, až tón zazní výš. ½ znamená: o půltón výš.","sec5Vibrato":"Hmatající prst strunou lehce pohybuje, tón se chvěje.","sec5Palm":"Hrana dlaně leží u kobylky lehce na strunách. Zní to krátce a tlumeně.","sec5MuteName":"Tlumený tón","sec5Mute":"Hmatající ruka se struny jen dotkne. Ozve se cvaknutí bez jasného tónu.","sec5Note":"Internetové tabulatury nejsou jednotné. Vysvětlivky značek bývají na začátku nebo na konci.","sec6Tag":"6. Ladění a kapodastr","sec6Chip":"Většinou na začátku","sec6Title":"Nejdřív naladit, potom hrát","sec6Lead":"Když není nic uvedeno, platí <strong>standardní ladění</strong>, od hluboké struny k vysoké: E A D G {h} e. Jiné ladění nebo kapodastr bývá uvedené na začátku tabulatury.","sec6FigTitle":"Drop D","sec6FigText":"Hluboká struna E se přeladí o celý tón níž na D. Díky tomu zahraješ na třech hlubokých strunách mohutné akordy jediným prstem.","sec6Points":["<strong>S kapodastrem</strong> se čísla počítají od kapa: 0 je struna, která začíná u kapa, 2 je druhý pražec za kapem.","Když je kapo na 2. pražci, všechno zní o dva půltóny výš. Čísla zůstávají stejná."],"sec7Tag":"7. Baskytara a další nástroje","sec7Chip":"Linky = struny","sec7Title":"Čtyři struny, čtyři linky","sec7Lead":"Tabulatury existují pro mnoho drnkacích nástrojů, většinou s jednou linkou pro každou strunu. U <strong>baskytary</strong> jsou čtyři: nahoře vysoká struna G, dole hluboká struna E.","sec7FigTitle":"Basový běh v C dur","sec7FigText":"Na telefonu uslyšíš hluboké tóny lépe se sluchátky.","sec7Btn":"Poslechnout basový běh","sec7Points":["<strong>Ukulele:</strong> také čtyři linky, odspodu G C E A. Obvyklé je vysoké G, takže nejspodnější linka není nejhlubší struna.","<strong>O oktávu níž:</strong> Kytara a baskytara znějí o oktávu níž, než jsou zapsané jejich noty. V tabulatuře to nehraje roli, protože ukazuje hmat."],"linkTitle":"Tabulatury pro kytaru a baskytaru","linkText":"Kromě not existuje tabulatura: linky znamenají struny, čísla pražce.","linkBtn":"Znalosti: Tabulatura →"};
const SOLFEGE_STEPS_CS = [{"syllable":"Do","degree":"1. stupeň (základní tón)","semitones":0,"resolvePath":[0],"resolveDesc":"Už odpočívá v tónice (Do zazní pro potvrzení ještě jednou)","color":"sage","character":"Pevný jako skála, bod klidu, domov","desc":"Všechny ostatní tóny čerpají své napětí jen ze vztahu k Do. Když melodie skončí na Do, ucho si vydechne."},{"syllable":"Re","degree":"2. stupeň","semitones":2,"resolvePath":[2,0],"resolveDesc":"Rozvod dolů na tóniku: Re → Do","color":"peach","character":"Vznášivý, tázavý, na cestě","desc":"Re stojí mezi Do a Mi. Když melodie zůstane stát na Re, zní otevřeně – jemně táhne o krok zpátky dolů na tóniku (Re → Do)."},{"syllable":"Mi","degree":"3. stupeň (velká tercie)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Rozvod dolů po stupnici: Mi → Re → Do","color":"sage","character":"Teplý, zářivý, konejšivý, stabilní","desc":"Mi rozhoduje o tónorodu (dur). Na cestě domů jemně sestupuje přes Re k základnímu tónu Do."},{"syllable":"Fa","degree":"4. stupeň (kvarta)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Rozvod dolů na tóniku: Fa → Mi → Re → Do","color":"peach","character":"Závažný, vážný, s tahem dolů","desc":"Fa leží jen o půltón nad Mi! Proto na Fa působí citelná přitažlivost směrem dolů: nejdřív klesne na Mi a potom putuje přes Re na Do."},{"syllable":"Sol","degree":"5. stupeň (kvinta)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Rozvod nahoru na horní tóniku: Sol → La → Ti → Do","color":"sage","character":"Zářivý, otevřený, silný, druhá opora","desc":"Od Sol stoupá melodická linka horní polovinou oktávy k vysokému Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6. stupeň (sexta / paralelní moll)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Rozvod nahoru na horní tóniku: La → Ti → Do","color":"lilac","character":"Lyrický, měkký, s nádechem melancholie","desc":"La je zároveň základní tón paralelní mollové tóniny. Při funkčním poslechu směřuje La přes citlivý tón Ti nahoru do světlého Do."},{"syllable":"Ti","degree":"7. stupeň (citlivý tón)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Přímý rozvod citlivého tónu nahoru: Ti → Do","color":"peach","character":"Magnetický, ostrý, ženoucí se nahoru","desc":"Ti leží jen jediný půltón pod horním Do. Žádný jiný tón nemá tak silnou touhu po rozvodu jako Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_CS = [{"syllable":"Do","degree":"1. stupeň (základní tón)","semitones":0,"resolvePath":[0],"resolveDesc":"Už odpočívá v mollové tónice (Do zazní pro potvrzení ještě jednou)","color":"sage","character":"Vážný domov, temný bod klidu","desc":"I v moll zůstává Do základním tónem, na který se všechno vrací. Mollový kvintakord Do – Me – Sol zbarví tento domov temněji a vážněji než v dur."},{"syllable":"Re","degree":"2. stupeň","semitones":2,"resolvePath":[2,0],"resolveDesc":"Rozvod dolů na tóniku: Re → Do","color":"peach","character":"Neklidný, hledající, jako povzdech","desc":"Re leží o celý tón nad Do. Protože hned nad ním následuje snížené Me, působí Re v moll stísněněji a neklidněji – klesá zpátky na Do."},{"syllable":"Me","degree":"♭3. stupeň (malá tercie)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Rozvod dolů po stupnici: Me → Re → Do","color":"lilac","character":"Melancholický, temně teplý, zádumčivý","desc":"Me je malá tercie a dělá z tóniny moll – leží přesně o půltón níž než Mi v dur. Tento jediný tón zbarví celý zvuk smutně nebo zádumčivě."},{"syllable":"Fa","degree":"4. stupeň (kvarta)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Rozvod dolů na tóniku: Fa → Me → Re → Do","color":"peach","character":"Těžký, žalující, s tahem dolů","desc":"Fa leží v moll o celý tón nad Me. Nese mollovou subdominantu (iv) a přes Me a Re klesá zpátky na Do."},{"syllable":"Sol","degree":"5. stupeň (kvinta)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Rozvod nahoru na horní tóniku: Sol → Le → Te → Do","color":"sage","character":"Stabilní, otevřený, druhá opora","desc":"Kvinta je v dur i v moll stejná. Od Sol linka stoupá horní polovinou mollové stupnice až k vysokému Do."},{"syllable":"Le","degree":"♭6. stupeň (malá sexta)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Rozvod nahoru na horní tóniku: Le → Te → Do","color":"lilac","character":"Toužebný, bolestný, dramatický","desc":"Le leží jen o půltón nad Sol, a proto silně táhne zpátky dolů (Le → Sol) – typicky v žalujících mollových melodiích. Tady uslyšíš cestu nahoru přes Te k vysokému Do."},{"syllable":"Te","degree":"♭7. stupeň (malá septima)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Rozvod nahoru na horní tóniku: Te → Do","color":"peach","character":"Měkký, modální, bez tlaku citlivého tónu","desc":"Te leží o celý tón pod horním Do, a proto se žene mnohem méně než Ti v dur. Pro silný závěr zvyšuje harmonická moll tento stupeň zpátky na Ti – uslyšíš ho v durovém akordu V v kadenci."}];
const KNOWLEDGE_ARTICLES_CS = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Proč vlastně trénovat sluch?","subtitle":"Co ti trénovaný sluch přinese, pro koho se hodí a jak začít","tag":"Základy a motivace","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Proč trénovat sluch?</span>
        <h2>Most mezi tvou hlavou a hudbou</h2>
        <p class="article-lead">
          Možná to znáš: máš v hlavě melodii nebo posloucháš oblíbenou píseň – ale na nástroji pak dlouho zkoušíš, než najdeš správné tóny. <strong>Sluchová výchova</strong> trénuje přesně toto spojení: co zachytí tvé ucho, hned chápeš jako vzorec, napětí a rytmus.
        </p>

        <h3>Co ti trénink sluchu konkrétně přinese?</h3>
        <ul class="article-steps-list">
          <li><strong>Rychleji odposloucháš melodie a písně:</strong> Místo hádání jednotlivých tónů hned poznáš skoky (<em>„To je kvinta nahoru!“</em>) a typické akordové postupy (<em>„To je I–V–vi–IV!“</em>).</li>
          <li><strong>Volnější hra, improvizace a skládání:</strong> Kdo ví, jaký pocit vyvolá subdominanta, citlivý tón nebo synkopa, najde při jamování, psaní písní nebo v DAW s jistotou další zvuk, který sedí.</li>
          <li><strong>Čistší zpěv a jistější souhra:</strong> Tvé ucho dřív pozná, jestli tón opravdu ladí, jak dva hlasy splývají a kde má kapela společný puls.</li>
          <li><strong>Vnitřně slyšet noty a akordové značky:</strong> Akordový zápis nebo melodie už nejsou němý text – při čtení v duchu slyšíš, co přijde.</li>
        </ul>

        <h3>Pro koho se tento trénink hodí?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pro začátek a pro zvědavé uši (asi od 8 let)</h5>
            <p>Nepotřebuješ roky výuky ani dokonalou znalost not. Učíš se hravě poslechem, porovnáváním a objevováním – a od začátku si buduješ skutečné porozumění zvuku.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pro hru na nástroj a zpěv</h5>
            <p>Ideální, když hraješ na kytaru, klavír nebo dechový nástroj, nebo zpíváš, chceš méně záviset na notách a harmonické souvislosti vnímat přímo v kapele nebo ve sboru.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Pro psaní písní, beaty a produkci</h5>
            <p>V DAW pomáhá trénovaný sluch rozpoznat kadence, basové linky, groovy a frekvenční role kopáku, malého bubnu a perkusí.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Pro pokročilé a přípravu na zkoušky</h5>
            <p>Úrovně až po tritónovou substituci, všechny chromatické intervaly a volné změny tóniny v solmizaci ti dají cílený trénink i na náročné látce.</p>
          </div>
        </div>

        <h3>Největší mýtus: Je potřeba „absolutní sluch“?</h3>
        <p>
          <strong>Ne!</strong> Absolutní sluch (pojmenovat jediný tón úplně bez srovnání) má jen velmi málo lidí – a v hudební praxi ho skoro nepotřebuješ. Téměř celá hudba stojí na <strong>relativním (funkčním) sluchu</strong>: Jaký vztah mají tóny a akordy <em>k sobě navzájem</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Důkaz na místě: tvůj sluch poznává vztahy automaticky</h4>
          <p>Ať v C dur, nebo v F dur: jakmile slyšíš souvislost, cítí tvé ucho napětí dominanty (<strong>V</strong>) a návrat domů na tóniku (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Poslechnout celou kadenci (I – IV – V7 – I)</button>
        </div>

        <h3>Jak se znatelně zlepšíš (pravidlo 10 minut)</h3>
        <ul class="article-steps-list">
          <li><strong>Raději často a krátce než zřídka a dlouho:</strong> 5 až 10 minut čtyři dny v týdnu jasně porazí dvouhodinový nedělní maraton.</li>
          <li><strong>Zapoj se aktivně:</strong> Hledaný tón si potichu broukej, vyťukávej puls nohou nebo po omylu porovnej <strong>Tvoji volbu</strong> s tím, co se <strong>hledá</strong>.</li>
          <li><strong>Zvědavost místo tlaku:</strong> Každá chyba trénuje tvůj mozek stejně jako správná odpověď – jemné rozdíly se ucho naučí teprve přímým srovnáním.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Jak se mluví o hudbě?","subtitle":"Snadno sdílet pocity, obrazy a dojmy – úplně bez odborného jazyka","tag":"Komunikace a poslech","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Vnímání a jazyk</span>
        <h2>Mluvit o hudbě bez not a odborných slov</h2>
        <p class="article-lead">
          Píseň se tě hluboce dotkne, znepokojí tě nebo ti vykouzlí před očima určitý obraz – ale když se někdo zeptá: <em>„Tak co, jak se ti to líbilo?“</em>, zbude často jen bezradné <em>„Nějak hezké“</em> nebo <em>„Moc mě to nebavilo“</em>. Proč je tak těžké mluvit o tom, co slyšíme – a jak to půjde úplně snadno?
        </p>

        <p>
          Mnoho lidí o hudbě mlčí, protože si myslí, že nejdřív musí znát noty, odborné pojmy nebo názvy nástrojů, aby mohli mluvit do debaty. Jenže to není pravda. V běžném životě – při společném poslechu, po koncertě, ve výuce nebo na zkoušce – jde málokdy o technické <strong>proč</strong>. Rozhoduje <strong>co</strong>: Co cítíš? Čeho si všímáš? Jak se zvuk během skladby pro tebe mění?
        </p>

        <div class="k-song-ref">
          <strong>Důležitý rozdíl:</strong> I profesionálové mluví ve filmové hudbě, v orchestru i ve sboru při práci většinou o <em>pocitech, obrazech a tělesných vjemech</em>. Věta jako <em>„Na začátku to působí jako hustá mlha a od poloviny se najednou protrhne nebe“</em> řekne hudebně často mnohem víc než jakákoli suchá nálepka.
        </div>

        <h3>1. Nejdůležitější pravidlo: od soudu k vnímání</h3>
        <p>
          Soud jako <em>„To je nuda“</em>, <em>„To je falešné“</em> nebo <em>„To je super“</em> rozhovor uzavře, protože nikdo neví, co se přesně stalo ve tvém uchu. <strong>Vjem</strong> naopak zve ostatní, aby poslouchali s tebou. Pomůže jednoduchý most o třech krocích:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kde ve skladbě?</strong> Krátce svůj dojem ukotvi v čase: <em>„Úplně na začátku“</em>, <em>„Jakmile to zesílí“</em>, <em>„Těsně před koncem“</em> nebo <em>„Při tom náhlém zlomu“</em>.</li>
          <li><strong>Co se tam pro mě děje?</strong> Zůstaň vědomě u sebe: <em>„Na mě to působí…“</em>, <em>„Tam cítím…“</em>, <em>„Pro moje uši to tam začne být…“</em>.</li>
          <li><strong>Co ten pocit připomíná?</strong> Použij úplně běžná slova o prostoru, teplotě, pohybu nebo náladě: <em>„těsné“</em>, <em>„teplé“</em>, <em>„uspěchané“</em>, <em>„jako hluboký nádech“</em>.</li>
        </ul>

        <h3>2. Šest jednoduchých oblastí vnímání pro každý den</h3>
        <p>
          Nepotřebuješ obrovskou odbornou slovní zásobu. Skoro všechno, co v nás hudba vyvolá, se dá popsat v šesti každodenních smyslových rovinách, kterým opravdu každý hned rozumí:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Nálada a citový tón</h5>
            <p>Udělej krok dál než „smutné“ a „veselé“: Zní to spíš <em>konejšivě, teskně, toužebně, bezpečně, smířlivě, hrdě, hravě, posměšně, neklidně, tajemně, zranitelně</em>, nebo <em>hořkosladce</em>? Obzvlášť přesné je pojmenovat směs: <em>„Na první pohled lehké, ale s vážným nádechem.“</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Prostor, blízkost a hustota</h5>
            <p>Jak plný a jak blízký ten okamžik je? Pomohou slova <em>těsné, husté, sevřené, přeplněné, mohutné</em> vs. <em>široké, vzdušné, průzračné, uspořádané, křehké</em> – a také <em>úplně blízko (jako by někdo šeptal do ucha)</em> vs. <em>daleko / jako ve velké hale</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Barva, teplo a povrch</h5>
            <p>Představ si, že na zvuk můžeš sáhnout nebo ho vidět: Je <em>teplý, zlatý, sametový, matný, kouřový, zemitý, měkký</em> – nebo spíš <em>chladný, stříbrný, skleněný, jasný, křiklavý, špičatý, hranatý, zrnitý, drsný, plechový</em>? Pomůže i váha: <em>těžký jako olovo</em> vs. <em>lehký jako pírko</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Pohyb a tah v těle</h5>
            <p>Co dělá tvoje tělo (nebo co by dělalo rádo)? Slova plná života: <em>ženoucí se, pružné, vlekoucí se, pochodující, klopýtající, vrávorající, kroužící, bezdeché, uvolněné, váhavé</em>. A také: <em>Strhává tě to s sebou – nebo tě to brzdí?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Napětí, dech a průběh</h5>
            <p>Každá skladba vypráví malou cestu: <em>rozběh, čekání, bod zlomu, osvobození, náhlé zastavení, ústup, otevřená otázka, příchod do cíle, doznívání</em>. Věty jako <em>„Tam uvnitř zadržuju dech“</em> nebo <em>„Tam konečně spadne tlak“</em> jdou přímo k věci.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Vztahy mezi hlasy</h5>
            <p>Souhru dokážeš popsat i bez názvů nástrojů: <em>„Jeden hlas vystoupí a vypráví, ostatní ho nesou jako koberec“</em>, <em>„jako hra na otázku a odpověď“</em>, <em>„všichni táhnou za jeden provaz“</em> nebo <em>„najednou mluví všichni přes sebe“</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: vnímej tentýž zvukový rozdíl bez jediného odborného slova</h4>
          <p>U těchto tří krátkých dvojic neposlouchej „správné tóny“, ale jen to, jaké <strong>běžné slovo</strong> se ti v těle samo vybaví:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Těsně a sevřeně</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Široce a vzdušně</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Teple a měkce</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Jasně a špičatě</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Naléhavě vpřed</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Vznášivě a klidně</button>
          </div>
        </div>

        <h3>3. Co v rozhovoru pomáhá – a co spíš překáží</h3>
        <p>
          Některé dobře míněné výrazy rozhovor bohužel hned sevřou nebo vedou k nedorozumění – hlavně když se sejdou lidé s různými znalostmi.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Spíš překáží a mate</h5>
            <p><strong>Prázdné známky kvality:</strong> „Dobré / špatné / laciné / profesionální / nemuzikální.“ Sdělují jen soud, ale druhého nechají úplně potmě, co se tě dotklo nebo co ti vadilo.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Pomáhá a spojuje</h5>
            <p><strong>Popsat konkrétní účinek:</strong> „Na začátku mě ten klid hned vtáhne – ve střední části je pak nálada na mě moc uspěchaná a křiklavá.“</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Zdánlivě odborná slova naslepo</h5>
            <p>Slova jako „falešné“, „atonální“, „přebuzené“, „moc dynamiky“ nebo „ujeté“, když vlastně myslíš „drhne to“, „začíná to být moc ostré“ nebo „chybí mi teplo“ – profesionálové si pod nimi často představí něco technicky úplně jiného.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Upřímná obrazná řeč</h5>
            <p>Raději mluv nestrojeně: „Neznám odborné slovo, ale v tom místě mi to připadá, jako by se o sebe dvě věci krátce třely, než to zase změkne.“</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Soudy o lidech a škatulky</h5>
            <p>„Nemá cit“ nebo „Typická hudba do výtahu / čistá komerce.“ To snižuje hodnotu a skupina nebo rozhovor se hned začnou bránit.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Pojmenovat okamžik a kontrast</h5>
            <p>„Pro mě celé to místo plyne tak rovnoměrně, že mi chybí malý háček nebo hrana, čeho se chytit.“</p>
          </div>
        </div>

        <h3>4. Překladač: od „nějak…“ k jasným větám</h3>
        <p>
          Často chybí jen malé postrčení, aby se z neurčitého pocitu stala výstižná věta. Šest každodenních příkladů ukazuje, jak je to jednoduché:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Místo: „Zní to nějak divně.“</strong> <span>Lépe: „V tom místě pro mě něco krátce drhne – neklidně, skoro jako chvilkové hledání rovnováhy.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Místo: „Hrozná nuda.“</strong> <span>Lépe: „Pro mě to dlouho zůstává ve stejné náladě; po chvíli čekám na malý zlom nebo rozjezd.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Místo: „Prostě krása.“</strong> <span>Lépe: „Při přechodu se pro mě otevře obrovský prostor – najednou se můžu zhluboka nadechnout.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Místo: „Je to nějak moc rychlé.“</strong> <span>Lépe: „Mám pocit, že se tam události překotně valí – působí to uspěchaně, i když tempo zůstává stejné.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Místo: „Moc nahlas / otravné!“</strong> <span>Lépe: „V hlasité části se všechno natlačí těsně k sobě a pro moje uši to začne být tvrdé a řezavé.“</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Místo: „No, zní to smutně.“</strong> <span>Lépe: „Nepůsobí to zoufale, spíš tiše, jako ohlédnutí zpátky, a trochu konejšivě jako pozdní večer.“</span>
            </div>
          </div>
        </div>

        <h3>5. Tipy pro různé situace</h3>
        <ul class="article-steps-list">
          <li><strong>Po koncertě nebo při poslechu s přáteli:</strong> Neptej se jen <em>„Jak se ti to líbilo?“</em>, ale: <em>„Který okamžik ti zůstal v paměti?“</em>, <em>„Jaká denní doba nebo filmová scéna se ti k tomu hodí?“</em> nebo <em>„Kde tě hudba ztratila – a kde chytla?“</em></li>
          <li><strong>Ve sboru, v kapele nebo ve výuce:</strong> Když dáváš zpětnou vazbu, popiš nejdřív to, co už působí, a teprve potom své přání (<em>„Sloka už zní nádherně křehce a zdrženlivě – v poslední části si přeju ještě víc světla a odvahy“</em>). A když se učíš nebo zpíváš ty: klidně řekni <em>„Tady mi to připadá těsné/těžké/uspěchané“</em> – právě s takovými upřímnými dojmy se dá ve výuce hned pracovat!</li>
          <li><strong>Když dva lidé slyší něco úplně jiného:</strong> Co tobě zní <em>konejšivě</em>, může někdo jiný vnímat jako <em>osamělost</em>. U pocitů z hudby neexistuje správně a špatně – vlastní vzpomínky, kultura i nálada dne poslouchají vždycky s námi. Právě rozdíly dělají rozhovor zajímavým.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tahák pro tvůj příští rozhovor o hudbě (4 jednoduché otázky)</h4>
          <p>Když ti někdy dojdou slova, vyber si prostě <strong>jednu</strong> z těchto čtyř otázek:</p>
          <ul class="article-steps-list">
            <li><strong>Barva a pocit:</strong> Je to spíš teplé, měkké, tmavé – nebo jasné, chladné, ostré?</li>
            <li><strong>Prostor:</strong> Působí to těsně a blízko – nebo široce, otevřeně a vzdušně?</li>
            <li><strong>Pohyb:</strong> Žene se to dopředu, houpe se to, zadrhává se to – nebo to klidně stojí?</li>
            <li><strong>Průběh:</strong> Který okamžik najednou změní pocit ze skladby?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Hudební formy","subtitle":"Slyšet písňové formy, rondo a variace, porozumět sonátové formě","tag":"Hudební forma","extraCopy":{"sentence":["Věta se rozbíhá","Stejnými třemi tóny může začínat i hudební věta. Myslí se tím stavba melodie, ne věta sonáty. Myšlenka zazní hned ještě jednou, často v jiné výšce. Potom se stavební díly zkracují a ženou se k závěru. Perioda se ptá a odpovídá, věta míří k cíli.","▶ Poslechnout větu"],"strophic":["Strofická píseň","Každá sloka přináší nový text, hudba zůstává stejná. Po první sloce tak už můžeš zpívat s ostatními. Funguje tak spousta lidových písní a strofickou píseň napsal i Schubert, třeba „Heidenröslein“."],"through":["Prokomponovaná píseň","Tady má každý oddíl vlastní hudbu. Píseň tak může krok za krokem sledovat svůj příběh, třeba v Schubertově „Králi duchů“ (Erlkönig). Všechno tam drží pohromadě tepající klavír. Poslouchej hranice: Vrací se někde něco známého?"],"bar":["Barová forma AAB","Dva stejné díly (německy Stollen) vedou k novému třetímu, závěrečnému zpěvu (Abgesang). Tak stavěli své sloky už minnesängři a později i autoři mnoha chorálů, například „Wachet auf, ruft uns die Stimme“. Na rozdíl od AABA tu skladba končí dílem B."],"blues":["Dvanáctitaktové blues","I mnoho bluesových slok má formu AAB, tady jako tři řádky po čtyřech taktech. První řádek se opakuje, třetí odpovídá. Pod tím se střídají akordy na prvním, čtvrtém a pátém stupni: I, IV a V. Poslouchej začátek každého řádku. Druhý začíná na IV, třetí na V."],"aaba":["Písňová forma AABA","Tento plán má mnoho jazzových standardů, ale i „Yesterday“ od Beatles. Téma A zazní hned dvakrát, až ti zůstane v uchu. Potom B, bridge, přinese něco nového a na konci zůstane otevřené. Broukej dál, než se A vrátí. Každý díl trvá často osm taktů, tady jen dva."],"verseChorus":"Popové a rockové písně většinou střídají sloku a refrén. Sloka přináší pokaždé nový text, refrén se vrací se stejnými slovy. Jak k tomu přibývají předehra, pre-chorus a bridge, si přečteš tady:","sonataKey":"Tady uslyšíš celou větu v malém formátu. 1 znamená hlavní téma, 2 vedlejší téma a šipka mezivětu. 1′ je pozměněné hlavní téma.","sonataCompare":"Dlouhý tón v hlavním tématu je C, základní tón. Přehraj si expozici a reprízu hned po sobě a na konci si ho vždycky zabroukej. V expozici končí vedlejší téma na jiném tónu, na G. V repríze své C znovu potkáš, o oktávu níž."},"render":() => renderMusicalFormArticle({
      heading: "Kdy se vrátí začátek?",
      lead: "Forma skladby popisuje, jak spolu její části souvisejí. Broukej si začátek a potom poslouchej tři věci. Kde poznáváš opakování? Co se změnilo? Kde slyšíš zřetelný kontrast?",
      periodTitle: "Od motivu k periodě",
      period: "Motiv je krátký, výrazný nápad. Několik motivů může tvořit frázi, kterou zazpíváš na jeden nádech. Poslouchej tady první tři tóny. Otevírají obě poloviny periody. Předvětí zůstane otevřené jako otázka, závětí odpoví zřetelnějším závěrem.",
      periodPlay: "▶ Poslechnout otázku a odpověď",
      letters: "Větší části označujeme písmeny. První se jmenuje A. Když se vrátí beze změny, píšeme znovu A. Obměna se označuje A′, nová část B. V následujících miniaturách trvá každá část dva takty.",
      binary: ["Dvoudílná písňová forma", "A stoupá ve dvou skocích a vrací se k výchozímu tónu. B nastoupí vysoko a klesá ve třech delších tónech. Skladba tu končí už dílem B."],
      ternary: ["Třídílná písňová forma", "Slyšíš stejný začátek. Na konci B si zabroukej první tóny A. Tentokrát se celý první díl vrátí a zarámuje střed."],
      rondo: ["Rondo", "A se stále vrací jako refrén. Mezi návraty stojí různé mezidíly, kterým se říká kuplety. Poznáš C podle toho, že tentýž hluboký tón třikrát krátce zazní?"],
      variations: ["Téma s variacemi", "Téma A zůstává v každé variaci rozpoznatelné. V A′ se mění jen rytmus. V A″ spojují skoky melodie další tóny. Všímej si prvního a posledního tónu."],
      sonataTitle: "Sonátová forma",
      sonata: "Sonáta může mít několik vět. Sonátová forma popisuje stavbu jediné věty. Při poslechu si všímej, ve které tónině se známé téma vrátí.",
      stages: [
        ["Expozice", "Hlavní téma začíná třeba v C dur. Mezivěta vede k vedlejšímu tématu, tady v G dur."],
        ["Provedení", "Krátký motiv putuje různými tóninami. Možná ho poznáš už jen podle rytmu."],
        ["Repríza", "Hlavní téma se vrací. Také vedlejší téma teď zazní v základní tónině C dur. Větu může zakončit kóda."]
      ],
      tipTitle: "Tvůj poslechový plán",
      tip: "Zapiš formu své oblíbené skladby jako řadu písmen. Při prvním poslechu si vyznač hranice podle pauz nebo zřetelných závěrů. Při druhém ověř, jestli po každé hranici začíná něco nového. Když hudba zůstane stejná a změní se jen text sloky, zůstává stejné i písmeno.",
      more: "Melodie a forma písně"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Dějiny hudby a epochy","subtitle":"Sedm zastavení od středověku po dnešek se zvukovými ukázkami a tipy na skladby","tag":"Poslech a učení","render":() => renderMusicHistoryArticle({
      heading: "Kolik hlasů slyšíš?",
      lead: "Poslechni si první dvě ukázky hned po sobě. Melodie zůstává stejná. Co se změní, jakmile nastoupí druhý hlas?",
      examples: "Letopočty ti dávají hrubou orientaci v západní umělecké hudbě. Styly se překrývají. Tlačítka přehrávají krátké ukázky napsané přímo pro tento článek. Uvedená díla pak můžeš objevovat na vlastní pěst.",
      since: "od roku 1945",
      listen: "Tip k poslechu",
      medieval: ["Středověk", "Hildegarda z Bingenu skládala v klášteře zpěvy pro bohoslužbu. I když tutéž melodii zpívá mnoho lidí, slyšíš jen jeden hlas. Říká se tomu jednohlas. Ve středověku se rozvíjel i vícehlas.", "Jedna melodie"],
      renaissance: ["Renesance", "Notový tisk pomáhal šířit hudbu na velké vzdálenosti. V motetech Josquina des Prez přebírá jeden hlas melodii druhého. Poslechni si v ukázce, jak hlubší hlas napodobuje začátek vyššího. Tomu se říká imitace.", "Dva hlasy"],
      baroque: ["Baroko", "V Benátkách vznikly první veřejné operní domy. Od Vivaldiho po Bacha tvořil základ často generálbas. Nad basovou linkou hrálo akordy třeba cembalo nebo loutna. Tady tatáž malá figura putuje nad basem po stupních dolů. To je sekvence.", "Sekvence"],
      classical: ["Vídeňský klasicismus", "Haydn, Mozart a Beethoven utvářeli vídeňský koncertní život. Všímej si doprovodu z rozložených akordů. Melodie nad ním začíná dvakrát stejně. Který závěr zní jako otázka a který jako odpověď?", "Otázka a odpověď"],
      romantic: ["Romantismus", "V salonech a koncertních sálech klavír rozezpíval melodie. Clara Schumannová a Fryderyk Chopin sami vystupovali jako klavíristé. Sleduj horní hlas. Klesá po půltónech, než se na konci zase zvedne.", "Chromatická linka"],
      modern: ["Raná moderna", "V Paříži skladatelé experimentovali s barvami zvuku a rytmem. Ve Stravinského baletu „Svěcení jara“ překvapují akcenty. Napočítej tu osm rovnoměrných dob. Důrazy je dělí na dvě skupiny po třech a jednu po dvou.", "Akcenty 3 + 3 + 2"],
      contemporary: ["Od poválečné doby po dnešek", "Elektronická hudba, minimalismus a mnoho dalších stylů existuje vedle sebe. Steve Reich pracuje s opakovanými vzorci. Caroline Shaw spojuje v „Partitě pro 8 hlasů“ zpěv, řeč a šepot. Tady při každém opakování přibude jeden tón.", "Rostoucí vzorec"],
      tipTitle: "Jeden znak stačí málokdy",
      tip: "Porovnej baroko a minimalismus. V obou ukázkách slyšíš opakování. Přesune se figura do jiné výšky, nebo se prodlouží? Nejdřív popiš, co slyšíš, a teprve potom to zařaď do období.",
      world: "Hudební systémy světa"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Hudební druhy","subtitle":"Od sonáty po rekviem. Kdo hraje a k jaké příležitosti?","tag":"Poslech a učení","render":() => renderMusicalGenresArticle({
      heading: "Co ti prozradí obsazení?",
      lead: "Housle a klavír hrají spolu. Je to už sonáta? Obsazení ti dává první vodítko. O druhu skladby ale rozhoduje i příležitost, text a stavba.",
      exampleTitle: "Jedno dílo, tři otázky",
      example: "Co je Beethovenova Pátá? Symfonie, to je její druh. Jak je postavená první věta? Drží se sonátové formy. Do kterého období dílo patří? Do vídeňského klasicismu.",
      demos: "Tlačítka přehrávají krátké ukázky, které jsme napsali pro tento článek. Pod „Tip k poslechu“ najdeš vždy dílo k dalšímu poslechu.",
      listen: "Tip k poslechu",
      instruments: "Kdo převezme melodii?",
      sonata: ["Sonáta", "Sonáta má často několik vět. Může být napsaná pro jediný nástroj nebo pro dva. Tady klavír odpovídá houslím. Na závěr hrají oba společně.", "Housle a klavír"],
      quartet: ["Smyčcový kvartet", "Název označuje skupinu hráčů i dílo pro ni. Dvoje housle, viola a violoncello hrají každý vlastní hlas. Počítej nástupy od nejhlubšího nástroje k nejvyššímu.", "Čtyři nástupy"],
      symphony: ["Symfonie", "Symfonie je orchestrální dílo, které má většinou několik vět. Jednotlivé nástroje mohou krátce vystoupit do popředí. Poslechni si, jak žestě převezmou melodii od smyčců.", "Orchestr"],
      concerto: ["Sólový koncert", "Sólový nástroj stojí proti orchestru jako partner. Začátek zní jako v ukázce symfonie. Tentokrát odpoví klavír rychlým během a potom se vrátí celý orchestr. Když hrají všichni společně, říká se tomu tutti.", "Sólo a tutti"],
      movement: "Jak se hudba pohybuje?",
      march: ["Pochod", "Pro pochod je typický rovnoměrný krok, často ve 2/4 nebo 4/4 taktu. Počítej v ukázce stále raz, dva. Na první dobu připadá hluboký basový tón.", "Dvoudobý takt"],
      waltz: ["Valčík", "Valčík je tanec v třídobém taktu. Melodie tu má stejné tóny jako u pochodu. Kolik lehkých akordů teď slyšíš po každém basovém tónu?", "Třídobý takt"],
      suite: ["Suita", "Suita spojuje několik samostatných skladeb. V barokní suitě po sobě často následují tance jako allemanda, couranta, sarabanda a gigue. Suitu může tvořit i hudba z baletu."],
      voices: "Co vypráví hlas?",
      lied: ["Umělá píseň", "Zpěvní hlas s klavírem často zhudebňuje báseň. Klavír může děj přiblížit zvukem nebo hlas komentovat. Tady převezme melodii zpěvu beze slov.", "Hlas a klavír"],
      opera: ["Opera", "Na jevišti ztvárňují zpěvačky a zpěváci postavy příběhu. Recitativ se často řídí rytmem řeči. V árii se postava může zastavit u jediného pocitu."],
      oratorio: ["Oratorium", "Sólové hlasy, sbor a orchestr často vyprávějí biblický příběh, většinou bez jevištní akce. I tady zaznívají árie a recitativy. Podle jediné árie proto málokdy poznáš, jestli posloucháš operu, nebo oratorium."],
      texts: "Jaký text se zhudebňuje?",
      cantata: ["Kantáta", "Kantáta často spojuje několik částí pro zpěv a nástroje. Může být duchovní i světská. Bach napsal mnoho chrámových kantát pro určité neděle a svátky."],
      mass: ["Mše", "Mše zhudebňuje liturgické texty jako Kyrie, Gloria, Credo, Sanctus a Agnus Dei. Poslechni si v ukázce, jak čtyři sborové hlasy přecházejí ve stejném rytmu od akordu k akordu.", "Čtyři sborové hlasy"],
      requiem: ["Rekviem", "Rekviem je původně zádušní mše. Jméno má podle prvních slov „Requiem aeternam“ – odpočinutí věčné. Později vznikala i volná díla na památku zemřelých."],
      tipTitle: "Poslechni si to ještě jednou",
      tip: "Porovnej symfonii a sólový koncert. Kdo odpovídá na stejný začátek? U celého díla si všímej, jestli tento nástroj znovu a znovu přebírá vedení. Jediné krátké sólo ještě nedokazuje, že jde o sólový koncert.",
      more: "Orchestr a soubory"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Fenomén 4 akordů","subtitle":"Proč si stovky světových hitů vystačí se stejnými čtyřmi stupni","tag":"Kadence a pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadence v popu</span>
        <h2>Proč stačí 4 akordy na 1 000 světových hitů?</h2>
        <p class="article-lead">
          Od Beatles (<em>Let It Be</em>) přes Adele (<em>Someone Like You</em>) až po Green Day a Taylor Swift: znovu a znovu potkáváme přesně tentýž vzorec: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hned si ten vzorec poslechni (v C dur: C – G – Am – F):</h4>
          <p>Všímej si, jak se nálada mění takt od taktu:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Přehrát popový postup (I – V – vi – IV)</button>
        </div>

        <h3>Psychologie čtyř taktů</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 – tónika (I):</strong> Všechno začíná stabilně, jasně a důvěrně. Hned víme, kde jsme doma.
          </li>
          <li>
            <strong>Takt 2 – dominanta (V):</strong> Otevírá se prostor a vzniká první tah vpřed.
          </li>
          <li>
            <strong>Takt 3 – paralelní mollový akord (vi):</strong> Tady se děje kouzlo! Místo návratu na tóniku zahne hudba do <em>klamného závěru</em>. Do písně se najednou přimísí teplá, lehce teskná emoce.
          </li>
          <li>
            <strong>Takt 4 – subdominanta (IV):</strong> Čtvrtý takt otázku ještě definitivně neuzavře, ale působí jako otevřený nádech – ideální k plynulému skoku zpátky do taktu 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Trik s výchozím bodem</h4>
          <p>
            V mnoha produkcích zní přesně tytéž čtyři akordy, jen smyčka začíná na 3. akordu (tedy na paralelním mollovém akordu: <strong>vi – IV – I – V</strong>), jako Toto v refrénu písně <em>Africa</em>. Stejná smyčka hned zní dramatičtěji a vážněji (jako v <em>Numb</em> od Linkin Park nebo <em>Save Tonight</em> od Eagle-Eye Cherryho):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Porovnat s mollovou variantou (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetismus v uchu: citlivý tón a tritón","subtitle":"Jak dva půltóny probudí v našem mozku touhu po rozvodu","tag":"Napětí a rozvod","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonická gravitace</span>
        <h2>Proč nás hudba přitahuje jako magnet?</h2>
        <p class="article-lead">
          Když posloucháme hudbu, nevnímáme tóny odděleně, ale cítíme mezi nimi síly – skoro jako gravitaci nebo magnetismus. Hlavně za to mohou dva jevy.
        </p>

        <h3>1. Citlivý tón (7 → 1)</h3>
        <p>
          V durové stupnici leží mezi 7. tónem (v C dur <strong>H</strong>) a horním základním tónem (<strong>C</strong>) jen jediný půltón. Když zahraješ stupnici od C po H a najednou se zastavíš, ucho se doslova vzbouří:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Stupnice po H (bez rozvodu!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Poslechnout rozvod H → C</button>
        </div>

        <h3>2. Sevření tritónu (V7 → I)</h3>
        <p>
          Tah ještě zesílí, když k dominantě (G dur) přidáme malou septimu (tón <strong>F</strong>). V akordu <strong>G7</strong> se teď setkají dva tóny, které se o sebe třou ve vzdálenosti <strong>tritónu</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. stupeň) chce o půltón nahoru na <strong>C</strong>.</li>
          <li><strong>F</strong> (4. stupeň) chce o půltón dolů na <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Poslechni si jen tyto dva tóny, jak se sevřou dovnitř:</h4>
          <p>Nejdřív zní F a H společně (napětí), potom se rozvedou na E a C: F klesne, H stoupne (uvolnění):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Poslechnout sevření tritónu (F+H → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Trik na husí kůži: mollová subdominanta (iv → I)","subtitle":"Od Beatles přes Radiohead po Disneyho: když dur na chvíli posmutní","tag":"Tajemství psaní písní","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonické barvy</span>
        <h2>Nejkrásnější změna akordu v dějinách popu?</h2>
        <p class="article-lead">
          Představ si teplý letní den (durová tónika <strong>I</strong>), připluje světlý mrak (subdominanta <strong>IV</strong>) – a nebe se najednou na okamžik zbarví zlatě a melancholicky, než slunce znovu prorazí.
        </p>

        <h3>Co se děje při IV → iv → I?</h3>
        <p>
          V C dur je subdominantou <strong>akord F dur (F – A – C)</strong>. Když jeho prostřední tón <strong>A</strong> snížíme o půltón na <strong>As</strong>, vznikne <strong>f moll (iv)</strong>. Tento tón <strong>As</strong> je „vypůjčený“ z c moll a potom hebce sklouzne dál dolů na <strong>G</strong> z akordu C dur (<strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Poslechni si přímé srovnání:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Běžně: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ S mollovým trikem: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Slavné písně právě s tímto efektem</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – „In My Life“</strong></li>
          <li><strong>Radiohead – „Creep“</strong> (celé sloky i refrén: G – H – C – Cm)</li>
          <li><strong>Oasis – „Don’t Look Back in Anger“</strong> (v pre-chorusu)</li>
          <li><strong>Green Day – „Wake Me Up When September Ends“</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonance a disonance: když tančí vzduchové vlny","subtitle":"Od spektra přes kritické pásmo až po kouzlo kontextu","tag":"Fyzika a akustika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fyzika a psychoakustika</span>
        <h2>Disonance neznamená „špatně“ – ale napětí!</h2>
        <p class="article-lead">
          U <strong>konsonance</strong> si často představíme „hezké“ a u <strong>disonance</strong> „falešné“. Ve skutečnosti jsou to dva póly, díky kterým hudba vůbec dokáže vyprávět: konsonance je <em>příchod a odpočinek</em>, disonance je <em>výprava, podnět a motor</em> směrem k dalšímu zvuku.
        </p>

        <div class="article-highlight-box">
          <h4>Rychlý test: napětí potřebuje uvolnění</h4>
          <p>Poslechni si akordový postup, který setrvává v čistém klidu – a hned vedle něj tření průtahu, které se osvobodivě uvolní:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Jen konsonance (staticky)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ S třením → rozvod</button>
          </div>
        </div>

        <h3>1. Žádné černobílé vidění: spektrum o 4 stupních</h3>
        <p>
          Už Pythagoras objevil na rozdělené struně: čím menší celá čísla tvoří poměr frekvencí, tím silněji dva tóny splývají v jeden celek. Hudební teorie přitom rozlišuje čtyři jemné stupně:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Dokonalá konsonance (maximální splynutí)</span> <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktáva (2:1), kvinta (3:2) a kvarta (4:3): tak hladké a stabilní, že dva samostatné hlasy skoro nerozeznáš – ideální pro power chordy, otevřený bordun nebo závěrečné akordy.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktáva (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Nedokonalá konsonance (teplá a barevná)</span> <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Velká a malá tercie a také sexty: dost samostatné na to, aby durové a mollové barvy ožily. Zajímavost: v raném středověku se tercie ještě považovaly za disonanci – srdcem souzvuku se staly až v renesanci!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Velká tercie (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Malá tercie (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Velká sexta (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Mírná disonance (jemný podnět a plynutí)</span> <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Velká sekunda a malá septima vytvářejí příjemné, pohyblivé tření – nepostradatelné pro jazzové septakordy, blues a moderní balady.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Velká sekunda (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Malá septima (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Ostrá disonance (vysoká energie a drsnost)</span> <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Malá sekunda, velká septima a tritón do sebe narážejí s rychlými rázy – jako žralok z Čelistí nebo citlivý tón těsně před uvolněním.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritón (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Velká septima (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Malá sekunda (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Co se přitom biologicky děje ve vnitřním uchu?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritické pásmo (hlemýžď):</strong> Na bazilární membráně v hlemýždi leží receptory pro různé frekvence vedle sebe. Když jsou dva tóny moc blízko (rozdíl frekvencí pod asi 15–20 %), dostanou se do stresu současně tytéž vláskové buňky – vnímáme drsné třepotání („drsnost“).</li>
          <li><strong>Basový efekt (Lower Interval Limit):</strong> V hlubokých basech jsou rozdíly v hertzech extrémně malé! Mezi <code>C2</code> (65 Hz) a <code>E2</code> (82 Hz) leží jen 17 Hz – jinak „přátelská“ velká tercie tu spadne do stejného kritického pásma a začne se slévat. Ve střední poloze (<code>C4 + E4</code>, rozdíl 68 Hz) zní tentýž interval zářivě jasně.</li>
          <li><strong>Tření vyšších harmonických:</strong> Každý přirozený tón s sebou nese slabé vyšší harmonické tóny. U <code>C4 + H4</code> (velká septima) je prvním vyšším harmonickým tónem od C4 tón <code>C5</code> – a ten se tře jen jediný půltón nad <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Těsné a drsné (hluboký rejstřík)</h5>
            <p>Dva tóny se ve vnitřním uchu tlačí do stejného kritického pásma:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Velká tercie v base (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Malá sekunda v base (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Jasné a oddělené (střed / široko)</h5>
            <p>Tentýž interval ve vyšší nebo širší poloze se čistě rozdělí:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Velká tercie uprostřed (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Široce rozložené (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Kouzlo kontextu: jak akord promění tření v lesk</h3>
        <p>
          Jestli tón působí ostře, nebo kouzelně, nerozhoduje jen fyzika, ale také tvá hudební paměť a tóny kolem. Zahraj dva tóny samostatně – a potom si poslechni přesně tentýž interval zasazený do plného akordu:
        </p>

        <div class="article-highlight-box">
          <h4>Experiment: velká septima C + H (15 : 8)</h4>
          <p>Samostatně se <strong>C4 + H4</strong> v uchu ostře tře. Když ale mezi ně vložíš E4 a G4 (<strong>Cmaj7</strong>), slyší náš mozek teplý, soudržný akord – ostrost se promění ve zlatý jazzový lesk!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Samostatně: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ V kontextu: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Nejlepší písničkové pomůcky pro intervaly","subtitle":"Od Čelistí přes Hvězdné války až po Simpsonovy","tag":"Praktický průvodce","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pomůcky pro trénink</span>
        <h2>Poznávání intervalů podle začátků písní</h2>
        <p class="article-lead">
          Nejrychlejší cesta, jak interval hned poznat, je známá píseň v hlavě, na jejímž začátku právě tento skok zazní. V písních „Hodně štěstí, zdraví“, „Seven Nation Army“ a „Twinkle, Twinkle, Little Star“ se tón nejdřív zopakuje a teprve pak přijde skok. Tady je tahák na nejdůležitější intervaly směrem nahoru:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Malá sekunda (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong> <span>Čelisti</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Velká sekunda (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong> <span>Kočka leze dírou / Hodně štěstí, zdraví</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Malá tercie (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong> <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Velká tercie (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong> <span>Ovčáci, čtveráci / Oh When the Saints</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá kvarta (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P4") : "P4"})</strong> <span>Chodíme, chodíme / Svatební pochod (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritón (TT)</strong> <span>Simpsonovi („The Simp-sons“)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá kvinta (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P5") : "P5"})</strong> <span>Hvězdné války / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Velká sexta (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong> <span>U panského dvora / My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Poslechnout</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá oktáva (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P8") : "P8"})</strong> <span>Sil jsem proso / Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Poslechnout</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relativní vs. absolutní sluch","subtitle":"Proč je funkční poslech mnohem hudebnější než pouhé hádání tónů","tag":"Metoda","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Souvislosti a didaktika</span>
        <h2>Proč jsou vztahy důležitější než frekvence</h2>
        <p class="article-lead">
          Mnozí si myslí, že „dobrý sluch“ znamená umět po cinknutí šálku hned říct: „To bylo Fis!“ (takzvaný <em>absolutní sluch</em>). Hudba ale ve skutečnosti funguje úplně jinak.
        </p>

        <h3>Samotný tón ještě nenese žádný pocit</h3>
        <p>
          Tentýž tón <strong>E</strong> zní v <strong>C dur</strong> teple, zářivě a uvolněně (protože je tam velkou tercií <em>Mi</em>). Když ale přesně totéž <strong>E</strong> zahraješ v <strong>F dur</strong>, zní najednou velmi napjatě a naléhavě (protože je tam citlivým tónem <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-experiment: tentýž tón E4 ve dvou rolích</h4>
          <p>Poslechni si dvakrát přesně tentýž cílový tón <strong>E4</strong> – jednou po akordu C dur (klid) a jednou po akordu F dur (napětí):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 v C dur (uvolněné Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 v F dur (napjaté Ti)</button>
          </div>
        </div>

        <p>
          Právě proto tady trénujeme <strong>funkční (relativní) sluch</strong>: tvé ucho se učí, jakou <em>roli</em> hraje tón nebo akord ve velkém celku – a tato schopnost funguje hned ve všech 12 tóninách!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Hudební systémy světa: 12 tónů, mikrotonalita a kultura","subtitle":"Proč je západní klavír jen jedním z mnoha zvukových světů","tag":"Hudba světa a akustika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kultury, ladění a mikrotonalita</span>
        <h2>Rastr 12 tónů je vynález – ne přírodní zákon</h2>
        <p class="article-lead">
          Kdo vyrůstá s klavírem, kytarou nebo západním popem, často považuje 12 pevných půltónů v oktávě za přirozený řád veškeré hudby. Pohled po celém světě ale ukazuje opak: jiné kultury zjemňují stupnice na 22 nebo dokonce 53 stupňů, vědomě ohýbají tóny mezi klávesami klavíru, ladí celé orchestry se záměrnými rázy – nebo vyprávějí hodinová dramata úplně bez západních akordových postupů.
        </p>

        <h3>1. Západní dilema: proč jsme klavír „lehce rozladili“</h3>
        <p>
          Ve fyzice kmitají intervaly v jednoduchých číselných poměrech (<em>čisté ladění</em>): čistá kvinta přesně <code>3:2</code> (asi 701,96 centu), čistá velká tercie <code>5:4</code> (386,31 centu). Když ale na sebe postavíš dvanáct čistých kvint, nedojdeš přesně o sedm oktáv výš – zbude malý přebytek asi <strong>23,5 centu</strong> (<em>pythagorejské koma</em>). Na nástroji s pevnými klávesami to znamená: když jednu tóninu naladíš křišťálově čistě, vzdálené tóniny zní krutě rozladěně.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Západní řešení (od 19. století → dodnes)</h5>
            <p>Po staletích <em>dobře temperovaných ladění</em> (jako u Bacha, kde si každá tónina ještě nechávala vlastní zabarvení) se prosadilo <strong>rovnoměrně temperované dvanáctitónové ladění (12-TET)</strong>: všech 12 půltónů má matematicky přesně <code>100 centů</code>. Ucho za to platí malou cenu: každá velká tercie je asi o <strong>+14 centů</strong> moc vysoko a každá kvinta o <strong>−2 centy</strong> moc úzká – odměnou se ale dá volně modulovat mezi všemi 12 tóninami a vrstvit celé orchestry vícehlasně (<em>vertikálně</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Cesta mnoha světových kultur</h5>
            <p>Tradice, které se soustředí na mistrovskou melodickou linku (<em>horizontálně</em>) nebo na ležící základní tón (<em>bordun</em>), nepotřebují pevné akordové modulace napříč kvintovým kruhem. Stejně velkých půltónů se vědomě vzdávají – a získávají za to zvonivě čisté vyšší harmonické tóny, nejjemnější citové odstíny mezi klávesami a nespočet barev stupnic (<em>maqamat</em>, <em>rágy</em>, <em>dastgáh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Poslechové srovnání: čistý přirozený kvintakord vs. západní ladění 12-TET</h4>
          <p>Poslechni si nejdřív fyzikálně čistý durový kvintakord (<code>4:5:6</code> – kvinta <code>3:2</code>, tercie <code>5:4</code>) – a hned potom tentýž akord C dur v rovnoměrně temperovaném ladění 12-TET. Všímej si jemného chvění v tercii 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Čistý durový kvintakord (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Rovnoměrně temperovaný 12-TET</button>
          </div>
        </div>

        <h3>2. Co vlastně znamená „mikrotonalita“? (centy a komata)</h3>
        <p>
          Aby se daly výšky mimo náš klavírní rastr přesně měřit, dělí akustika každou oktávu na přesně <strong>1 200 centů</strong>. Každý západní půltón odpovídá přesně <code>100 centům</code> – mezi nimi ale leží obrovský vesmír:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Co ucho ještě rozliší</strong> V dobré poslechové poloze poznají trénované uši už rozdíly od <strong>3 do 6 centů</strong> – hlavně u držených tónů díky jemným rázům nebo proměnám barvy.
          </div>
          <div class="physics-fact-item">
            <strong>Čtvrttón a tříčtvrtětón</strong> Skutečný <strong>čtvrttón</strong> má <code>50 centů</code>, neutrální <strong>tříčtvrtětón</strong> <code>150 centů</code> – ten leží přesně mezi půltónem a celým tónem a zní jako úplně svébytný svět.
          </div>
          <div class="physics-fact-item">
            <strong>Koma (asi 22–24 centů)</strong> V turecké teorii makamu se celý tón dělí na <strong>9 Holderových komat</strong> (po ~22,6 centu) – vzniká tak jemný rastr <strong>53 stupňů v oktávě</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Tón jako pohyb, ne bod</strong> V mnoha kulturách není tón nehybným bodem na klávese, ale živou křivkou z náběhu, vibrata a doznívání kolem cílového středu.
          </div>
        </div>

        <h3>3. Arabský, perský a turecký svět: maqam, makam a dastgáh</h3>
        <p>
          Od Atlantiku přes Káhiru, Bagdád a Teherán až po Istanbul nebije srdce umělé hudby v akordových postupech, ale v jemně vyladěných melodických cestách: <strong>maqamat</strong> (arabsky), <strong>makamlar</strong> (turecky) nebo <strong>dastgáh-há</strong> (persky, se čtvrttónovými značkami <em>koron</em> a <em>sori</em>). Místo celé sedmitónové stupnice jako pouhé suroviny se tu přemýšlí v malých buňkách o 3 až 5 tónech zvaných <strong>jins</strong> (mn. č. <em>ajnas</em>). Maqam je současně stupnice, upřednostňovaný směr frázování (<em>sayr</em> – kde melodie začíná, kde odpočívá, kam se rozvádí?) i citový stav duše.
        </p>
        <p>
          Nejslavnějším poznávacím znamením tohoto světa jsou <strong>neutrální intervaly</strong> – třeba <em>neutrální tercie</em> kolem <strong>350 centů</strong> (přesně uprostřed mezi západní malou tercií s 300 centy a velkou tercií se 400 centy!). Na západním klavíru tento tón prostě neexistuje; na bezpražcových strunných nástrojích, jako je <em>úd</em>, nebo na podélné flétně <em>ney</em> tvoří naopak zářivý a zároveň měkký střed celých epoch.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotónový experiment: tři tercie v přímém srovnání (maqam Rast a Bayati)</h4>
          <p>Poslechni si tentýž základní tón se západní velkou tercií (<code>400 ct</code>), arabskou neutrální tercií (<code>350 ct</code>) a západní malou tercií (<code>300 ct</code>) – potom skutečný obrat v <strong>maqamu Rast</strong> (s neutrálním 3. a 7. stupněm) a charakteristické čtvrttónové kývání <strong>maqamu Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Velká vs. neutrální vs. malá tercie</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 a 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (krok 150 ct)</button>
          </div>
        </div>

        <h3>4. Jižní Asie (Pákistán a Indie): rága, 22 šruti, tanpura a tála</h3>
        <p>
          V klasické hindustánské hudbě – hluboce zakořeněné v celé severní Indii a Pákistánu (třeba ve zpěvu <em>khyal</em>, v duchovním <em>qawwali</em> nebo ve hře na sitár, sarangi a bansuri) – spočívá všechno na jediném, nepřetržitě znějícím zvukovém koberci: na bordunu <strong>tanpury</strong> bohatém na vyšší harmonické tóny (většinou základní tón <code>Sa</code> a kvinta <code>Pa</code>). Protože harmonie stále nemění základní tón, nikdo nepotřebuje temperované kompromisní tóny.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 šruti (jemné odstupňování):</strong> I když <em>rága</em> používá většinou 5, 6 nebo 7 hlavních stupňů (<em>svara</em>), vybírá systém z <strong>22 jemných mikrotónových poloh (šruti)</strong> v oktávě. Hluboko snížené <code>Ati-Komal Re</code> v ráze Bhairav leží asi 90 centů nad základním tónem <code>Sa</code>, tedy ještě o něco blíž než západní malá sekunda (100 centů) – a právě tím vzniká jeho slavnostní tíže úsvitu.</li>
          <li><strong>Prostor mezi notami (meend, andolan a gamak):</strong> Na sitáru nebo ve zpěvu působí rovný, nehybný tón skoro nahý. Skutečná krása spočívá v <em>meendu</em> (hladké tažení od jednoho tónu ke druhému), <em>andolanu</em> (pomalé jemné kroužení kolem mikrotónu) a <em>gamaku</em> (silné ozdobné oblouky). Tónem není jednotlivý bod – příběh vypráví klenutý most mezi nimi.</li>
          <li><strong>Rága a denní doba:</strong> Rága je hudební osobnost s cestou vzhůru (<em>aroha</em>) a dolů (<em>avaroha</em>), hlavním tónem (<em>vadi</em>) a vlastní denní dobou (ranní rágy jako <em>Bhairav</em> vs. noční rágy jako <em>Darbari Kanada</em>).</li>
          <li><strong>Tála (cyklický čas):</strong> Místo pochodu v rovných taktech krouží rytmus <em>tably</em> v uzavřených cyklech, např. o 16 dobách (<em>teental</em>), 10 dobách (<em>jhaptal</em>) nebo 7 dobách (<em>rupak</em>), a pokaždé se vrací ke zlaté „jedničce“ – <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zvuková ukázka: rága Bhairav nad znějícím bordunem tanpury (Sa–Pa)</h4>
          <p>Vědomě si všímej velmi nízko posazeného druhého stupně (<code>Ati-Komal Re</code>) a napětí rovněž sníženého šestého stupně (<code>Komal Dha</code>), který pomalu klesá zpátky ke klidnému <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Rága Bhairav (tanpura + intonace 22 šruti)</button>
          </div>
        </div>

        <h3>5. Indonésie (Jáva a Bali): gamelan, sléndro, pélog a mořské vlny</h3>
        <p>
          Málokterá tradice boří tabu naší západní školní hudby tak radikálně jako orchestr <strong>gamelan</strong> z Jávy a Bali. Nejde tu o obecně platné komorní <code>A = 440 Hz</code>: <strong>každý významný gamelan má své vlastní, nezaměnitelné celkové ladění!</strong> Dva soubory proto nemůžou jen tak hrát spolu – podobně jako si každý orchestr střeží svůj charakteristický zvuk.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 skoro stejně velkých kroků</h5>
            <p>Nedělí oktávu na 12 půltónů, ale zhruba na <strong>5 podobně velkých vzdáleností</strong> kolem <code>240 centů</code>. Fascinující je, že v ideálním ladění sléndro neexistuje přesná západní velká tercie ani klasická čistá kvinta nebo kvarta – ucho západní akordová očekávání prostě pustí!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog a ombak („mořská vlna“)</h5>
            <p><strong>Pélog</strong> rozprostírá 7 nesouměrných tónů (zčásti těsné půltóny, zčásti obrovské skoky), ze kterých se vybírají pětitónové mody. Na Bali se navíc na metalofony hraje ve dvojicích: jeden nástroj se jmenuje <em>pengumbang</em> (o něco níž), jeho partner <em>pengisep</em> (asi o <strong>5–8 Hz výš</strong>). Když zaznějí společně, není to chyba, ale třpytivé, dýchající pulsování zvané <strong>ombak</strong> („vlna“).</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Řada sléndro (rovnoměrně po ~240 ct)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balijské třpytivé ombak (~7 Hz)</button>
        </div>

        <h3>6. Subsaharská Afrika a východní Asie: polyrytmika, blue notes a umění ticha</h3>
        <ul class="article-steps-list">
          <li><strong>Subsaharská Afrika – propojené cykly a asymetrie:</strong> Kde západní hudba často klene složité změny akordů, staví tradiční souborová hudba západní a střední Afriky dechberoucí architekturu rytmických sítí. Několik hráčů hraje současně v protikladných základních pulsech (<strong>3 proti 4</strong> nebo <strong>3 proti 2</strong>, tedy skutečná <em>polyrytmika</em>) a drží je pohromadě asymetrická vodicí figura na kovový zvon zvaná <strong>bell timeline</strong> (např. standardní vzorec ve 12/8 <code>x . x . x x . x . x . x</code>). Poslouchej pozorně – žádný part nevládne sám; celkovou melodii vytvoří až vzájemné zapadání do sebe a střídání výzvy a odpovědi (<em>call &amp; response</em>).</li>
          <li><strong>Ze západní Afriky do blues, jazzu a popu (blue notes!):</strong> Když se zotročení afričtí hudebníci v Severní Americe setkali se západní kytarou, klavírem a žesťovými nástroji, jejich zpívané, lehce dolů ohnuté tercie, kvinty a septimy neseděly na pevné klávesy. Z tohoto setkání vznikly slavné mikrotónové <strong>blue notes</strong> – nejemotivnější „meziprostor“ v blues, gospelu, jazzu, soulu a rocku až dodnes!</li>
          <li><strong>Východní Asie – barva zvuku, tlak prstu a princip „ma“:</strong> Tradiční čínská hudba (<em>guqin</em>, pentatonika s více než 100 technikami úhozu a tahu) nebo japonská hudba (bambusová flétna <em>shakuhachi</em>) používá často pět tónů v oktávě (pentatonika), umění ale přesouvá hluboko do mikrotónových ohybů, dechových šumů a vědomého vnímání času <strong>ma (間)</strong> – napínavého ticha <em>mezi</em> dvěma zvuky, které má stejnou váhu jako samotný zahraný tón.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Bell timeline ve 12/8 + polyrytmus 4 proti 3</button>
        </div>

        <h3>7. Čtyři osy ve světovém srovnání – a co to znamená pro tvůj sluch</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Tónový materiál a ladění</strong> <span>Západ: 12 pevných stupňů po 100 centech (12-TET). Ve světě: pětitónové sléndro (~240 ct), 22 šruti, makam s 53 komaty nebo klouzavá tónová centra.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertikálně vs. horizontálně</strong> <span>Západní klasika a pop vyprávějí vícehlasými akordovými postupy. Maqam a rága vyprávějí mikrotónovým vedením linky a ozdobami nad jedním základním tónem.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Zvukový ideál</strong> <span>Západní snaha o „čisté a klidné“ splynutí vs. třpytivé balijské <em>ombak</em>, drnčivá kobylka sitáru (<em>jawari</em>) nebo vzdušné alikvoty flétny.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Vnímání času</strong> <span>Lineární takty 3/4 a 4/4 vs. uzavřené cykly (<em>tála</em>), propojená polyrytmika (timelines ve 12/8) nebo dýchající estetika pauz (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Co si z toho odnese tvůj sluch?</strong> Každá hudební tradice brousí určitou superschopnost vnímání: západní systém trénuje akordové funkce a modulaci; maqam a rága školí tvůj <strong>mikrotónový radar</strong> a nejjemnější intonaci při zpěvu nebo hře na smyčcové nástroje; gamelan a africká polyrytmika uvolňují strnulé počítání a ukotví tvůj smysl pro rytmus hluboko v těle. Když v Lauscheru posloucháš intervaly, hledáš vždycky <em>vztahy místo pouhých nálepek</em> – a právě tato zvědavost ti otevře každou zvukovou kulturu světa.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Pomůcky k zapamatování","subtitle":"Nejlepší říkadla a triky pro kvintový kruh, klíče, struny, intervaly a rytmus","tag":"Pomůcky a praxe","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pomůcky a praxe</span>
        <h2>Pomůcky k zapamatování: hudební znalosti, které hned utkví</h2>
        <p class="article-lead">
          Proč si legrační větu o grilovaných houbách zapamatujeme za deset vteřin – zatímco suchá řada písmen se za pět minut vypaří? Náš mozek miluje <strong>obrazy, příběhy, rýmy a rytmus</strong>. Tady najdeš nejužitečnější pomůcky pro noty, tóniny, struny a intervaly na jednom místě.
        </p>

        <h3>1. Kvintový kruh a předznamenání tónin</h3>
        <p>
          V kvintovém kruhu postupují tóniny po směru hodinových ručiček v čistých kvintách nahoru (s každým krokem přibude jeden <strong>♯</strong>) a proti směru v kvintách dolů (s každým krokem přibude jedno <strong>♭</strong>):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Tóniny s křížky (1♯ až 6♯): G – D – A – E – H – Fis</h5>
            <p>
              <strong>„<u>G</u>ustav <u>D</u>nes <u>A</u>si <u>E</u>legantně <u>H</u>raje <u>Fis</u>.“</strong><br>
              Začátek je v C dur (bez předznamenání) → 1♯ = G dur, 2♯ = D dur, 3♯ = A dur, 4♯ = E dur, 5♯ = H dur, 6♯ = Fis dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tóniny s béčky (1♭ až 6♭): F – B – Es – As – Des – Ges</h5>
            <p>
              <strong>„<u>F</u>rantišek <u>B</u>rouká <u>Es</u>, <u>As</u>, <u>Des</u> i <u>Ges</u>.“</strong><br>
              1♭ = F dur, 2♭ = B dur, 3♭ = Es dur, 4♭ = As dur, 5♭ = Des dur, 6♭ = Ges dur.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dva profesionální triky, jak přečíst tóninu na začátku not</h4>
          <ul class="article-steps-list">
            <li><strong>U křížků (♯):</strong> <em>Úplně poslední křížek</em> vpravo v předznamenání je vždy <strong>citlivý tón (7. stupeň)</strong>. Jdi od něj <strong>o půltón výš</strong> – a máš durovou tóninu! (Příklad: poslední křížek je <em>Cis</em> → o půltón výš = <strong>D dur</strong>.)</li>
            <li><strong>U béček (♭):</strong> <em>Předposlední ♭</em> rovnou prozradí jméno durové tóniny! (Příklad: 3 béčka = B, <strong>Es</strong>, As → <strong>Es dur</strong>. Jen 1♭ = <strong>F dur</strong> si zapamatuj zvlášť.)</li>
            <li><strong>Jak najít paralelní mollovou tóninu:</strong> Od durového základního tónu jdi <strong>3 půltóny (malou tercii) dolů</strong> (nebo ji odečti na 6. stupni: C dur → a moll, G dur → e moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Rovnou na interaktivní kvintový kruh</button>
        </div>

        <h3>2. Linky a mezery v houslovém, basovém a altovém klíči</h3>
        <p>
          Při čtení not nemusíš odpočítávat každou linku zvlášť – s těmito větami (čtenými vždy <strong>zdola nahoru</strong>) máš hned pevnou oporu:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Houslový klíč • 4 mezery: F – A – C – E</strong>
              <span>Zdola nahoru dávají anglické slovo <strong>„FACE“</strong> (obličej) – nebo větu: <em>„<strong>F</strong>enka <strong>A</strong>ndulka <strong>C</strong>upitá <strong>E</strong>legantně“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Houslový klíč • 5 linek: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>va <strong>G</strong>riluje <strong>H</strong>ouby, <strong>D</strong>ana <strong>F</strong>azole“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basový klíč • 5 linek: G – H – D – F – A</strong>
              <span><em>„<strong>G</strong>ustav <strong>H</strong>ledá <strong>D</strong>va <strong>F</strong>ialové <strong>A</strong>utobusy“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basový klíč • 4 mezery: A – C – E – G</strong>
              <span><em>„<strong>A</strong>dam <strong>C</strong>inká <strong>E</strong>legantním <strong>G</strong>ongem“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3 opěrné body klíčů (klíč G, F a C)</strong>
              <span>• <strong>Houslový klíč = klíč G:</strong> Spirála krouží kolem 2. linky (<strong>g¹</strong>).<br>• <strong>Basový klíč = klíč F:</strong> Dvě tečky ohraničují 4. linku (<strong>f</strong>). <em>Přepočítávací trik:</em> Každá nota v basovém klíči se jmenuje <strong>o dva stupně (o tercii) výš</strong> než na stejném místě v houslovém klíči (nejspodnější linka: <strong>e¹</strong> → <strong>G</strong>)!<br>• <strong>Altový klíč = klíč C:</strong> Zářez uprostřed ukazuje přesně na 3. linku = <strong>jednočárkované c (c¹)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Prázdné struny na kytaře, base, smyčcích a ukulele</h3>
        <p>
          Všechny strunové pomůcky se říkají <strong>od nejhlubší (nejtlustší) k nejvyšší (nejtenčí) struně</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kytara (6 strun: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>ma <strong>A</strong> <strong>D</strong>an <strong>G</strong>rilují <strong>H</strong>romadu <strong>E</strong>mentálu“</em>.</li>
          <li><strong>Baskytara a kontrabas (4 struny: E – A – D – G):</strong> <em>„<strong>E</strong>ma <strong>A</strong> <strong>D</strong>an <strong>G</strong>rilují“</em> – o oktávu níž než čtyři hluboké kytarové struny (samé čisté kvarty nahoru).</li>
          <li><strong>Housle (4 struny: G – D – A – E):</strong> <em>„<strong>G</strong>ustav <strong>D</strong>nes <strong>A</strong>si <strong>E</strong>legantně …“</em> – přesně první čtyři kroky kvintového kruhu v čistých kvintách nahoru!</li>
          <li><strong>Viola a violoncello (4 struny: C – G – D – A):</strong> <em>„<strong>C</strong>yril <strong>G</strong>riluje <strong>D</strong>obré <strong>A</strong>vokádo“</em> – také čisté kvinty nahoru, od C.</li>
          <li><strong>Ukulele (4 struny v ladění C: G – C – E – A):</strong> <em>„<strong>G</strong>orila <strong>C</strong>estuje <strong>E</strong>vropou <strong>A</strong>utobusem“</em> – a zvukem čtyři prázdné struny přesně sedí na anglický popěvek <em>„My Dog Has Fleas“</em>! Výjimka z pravidla: struna G je naladěná vysoko, nejhlubší struna je C.</li>
        </ul>

        <h3>4. Hned poznat intervaly podle začátků písní</h3>
        <p>
          Nejsilnější pomůckou pro sluch jsou známé melodie, ve kterých zazní právě hledaný interval. Klepni na interval a poslechni si ho rovnou:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Malá sekunda (1 půltón) a velká sekunda (2 půltóny)</strong>
              <span>• <strong>Malá sekunda:</strong> <em>Čelisti</em> nahoru / <em>Pro Elišku</em> dolů.<br>• <strong>Velká sekunda:</strong> <em>Kočka leze dírou</em> (tón 1→2) nebo <em>Hodně štěstí, zdraví</em> (po opakovaném tónu).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Malá tercie (3 půltóny) a velká tercie (4 půltóny)</strong>
              <span>• <strong>Malá tercie:</strong> <em>Greensleeves</em> nahoru / <em>Skákal pes</em> nebo volání kukačky dolů.<br>• <strong>Velká tercie:</strong> <em>Ovčáci, čtveráci</em> nebo <em>Oh When the Saints</em> (nahoru), <em>Summertime</em> (dolů).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ v3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá kvarta (5 půltónů) a tritón (6 půltónů)</strong>
              <span>• <strong>Kvarta:</strong> Wagnerův <em>Svatební pochod</em> nebo <em>Chodíme, chodíme</em>.<br>• <strong>Tritón (zv4 / zm5):</strong> <em>Simpsonovi („The Simp-sons“)</em> nebo <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritón</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kvinta (7 půltónů), sexta (9 půltónů) a oktáva (12 půltónů)</strong>
              <span>• <strong>Kvinta:</strong> <em>Hvězdné války (hlavní téma)</em> nebo <em>Twinkle, Twinkle, Little Star</em> (po opakovaném tónu).<br>• <strong>Velká sexta (9 půltónů):</strong> <em>U panského dvora</em> nebo <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktáva (12 půltónů):</strong> <em>Sil jsem proso</em> nebo <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvinta</button>
          </div>
        </div>

        <h3>5. Církevní mody, kvintakordy a rytmická slova</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 církevních modů ve správném pořadí</h5>
            <p>
              Odvozené od bílých kláves <strong>C – D – E – F – G – A – H</strong>:<br>
              <strong><u>J</u>ónský – <u>d</u>órský – <u>f</u>rygický – <u>l</u>ydický – <u>m</u>ixolydický – <u>a</u>iolský – <u>l</u>okrický</strong><br>
              Pomůcka: <em>„<strong>J</strong>ana <strong>D</strong>nes <strong>F</strong>otí <strong>L</strong>amy, <strong>M</strong>edvědy <strong>A</strong> <strong>L</strong>vy“</em>.<br>
              <strong>Zkratka pro sluch podle charakteristického tónu:</strong><br>
              • Dur + vysoká <strong>♯4</strong> (vznášivý) = <strong>lydický</strong><br>
              • Dur + nízká <strong>♭7</strong> (bluesově rockový) = <strong>mixolydický</strong><br>
              • Moll + světlá <strong>♮6</strong> = <strong>dórský</strong><br>
              • Moll + tmavá <strong>♭2</strong> (flamenco) = <strong>frygický</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Slova pro rytmus a stavba kvintakordů</h5>
            <p>
              <strong>Rytmy říkat místo počítat:</strong><br>
              • Čtvrťová nota (♩): <em>„krok“</em> / <em>„čaj“</em><br>
              • Dvojice osmin (♪♪): <em>„ká-va“</em> / <em>„bě-žím“</em><br>
              • Osminová triola (3 na 1 dobu): <em>„ma-li-na“</em> / <em>„ja-ho-da“</em><br>
              • Čtyři šestnáctiny (4 na 1 dobu): <em>„čo-ko-lá-da“</em> / <em>„ka-ra-me-la“</em><br>
              <strong>Vzdálenosti v kvintakordech (půltóny):</strong><br>
              • <strong>Dur = 4 + 3</strong> (nejdřív velká, potom malá tercie)<br>
              • <strong>Moll = 3 + 4</strong> (nejdřív malá, potom velká tercie)<br>
              • <strong>Zmenšený = 3 + 3</strong> • <strong>Zvětšený = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Nashvillský číselný systém","subtitle":"Jak čísla místo názvů akordů umožní celé kapele transponovat během vteřiny","tag":"Praxe a studio","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiová praxe a harmonie</span>
        <h2>Nashvillský číselný systém (Nashville Number System)</h2>
        <p class="article-lead">
          Představ si nahrávání: pět muzikantů slyší novou píseň úplně poprvé, za tři minuty si napíšou list s čísly jako <strong>1 – 5 – 6- – 4</strong> – a když zpěvák najednou zavolá <em>„Zkusme to o celý tón níž!“</em>, nikdo nezmění ani jedinou číslici. Přesně proto vznikl <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Jak systém vznikl?</h3>
        <p>
          Kořeny systému leží v <strong>Nashvillu konce 50. let 20. století</strong> v okolí legendární <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. a The Jordanaires (konec 50. let):</strong> Jako doprovodní zpěváci Elvise Presleyho a bezpočtu country hvězd čelili Jordanaires každý den jiným zpěvákům a stále se měnícím tóninám. Aby čtyřhlasá pěvecká aranžmá bleskově přizpůsobil, začal Neal Matthews zapisovat harmonie ne pevnými písmeny, ale jednoduchými čísly stupňů stupnice.
          </li>
          <li>
            <strong>Charlie McCoy a studiové řemeslo (60. léta):</strong> Virtuos na foukací harmoniku a multiinstrumentalista <strong>Charlie McCoy</strong> princip na začátku 60. let převzal a rozvinul ho pro celé rytmické sekce (kytara, basa, klavír, pedal steel, bicí). V nabitých tříhodinových nahrávacích frekvencích studiové elity (známé jako <em>Nashville A-Team</em>) se často musely natočit tři až čtyři písně za termín – bez hotových partitur.
          </li>
          <li>
            <strong>Od tajného kódu ke světovému standardu:</strong> Protože jediný list s čísly funguje hned v libovolné tónině, dobyl systém už dávno nejen countryová studia, ale i popové, rockové, gospelové, chválové a koncertní kapely po celém světě.
          </li>
        </ul>

        <h3>2. Jak to funguje?</h3>
        <p>
          Základní myšlenka je překvapivě jednoduchá: místo absolutních názvů akordů (jako <em>G, C, D, Em</em>) napíšeš <strong>stupeň v durové stupnici</strong> arabskou číslicí od <strong>1 do 7</strong>. Úplně nahoře na listu stojí jen jednou požadovaná tónina (např. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Tři durové stupně (tónika, subdominanta, dominanta)</strong> <span>V základní podobě nemají žádnou značku navíc: v C dur jsou to <strong>C (1)</strong>, <strong>F (4)</strong> a <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Tři mollové stupně</strong> <span>Malé minus (<strong>-</strong>) nebo <strong>m</strong> označuje moll: v C dur tedy <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> a <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Zmenšený stupeň (nebo 5/7)</strong> <span>7. stupeň je od přírody zmenšený (v C dur: <strong>H°, mezinárodně B°</strong>). V popu a country se místo něj velmi často objevuje obrat <strong>5/7</strong> (G nad basovým tónem H)!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Rozdíl oproti římským stupňům (I – V – vi – IV)</h4>
          <p>
            Hudebně znamenají <strong>I – V – vi – IV</strong> a <strong>1 – 5 – 6- – 4</strong> přesně totéž. Římské číslice pocházejí z klasické harmonie – v hektickém studiu se ale arabské číslice píšou rukou mnohem rychleji a na notovém pultu je hned rozeznáš i ze dvou metrů (nikdo si nesplete <code>4</code> a <code>6-</code>, zatímco <code>iv</code> a <code>vi</code> vypadají v pološeru podobně!).
          </p>
        </div>

        <h3>3. Nejdůležitější značky v zápisu (studiový těsnopis)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span> <span class="nns-legend-desc">Minus (nebo m) = mollový akord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span> <span class="nns-legend-desc">Lomítko = akord nad jiným basovým tónem</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span> <span class="nns-legend-desc">Podtrženo = 2 akordy v jednom taktu (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span> <span class="nns-legend-desc">Kosočtverec = zahrát jednou a nechat doznít</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span> <span class="nns-legend-desc">Kroužek = zmenšený kvintakord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span> <span class="nns-legend-desc">Push = předsunutý nástup (synkopa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 číslice = 1 celý takt:</strong> Když tam stojí <code>1  4  5  1</code>, má každý akord celý takt (většinou 4 doby).
          </li>
          <li>
            <strong>Podtržení = split bar (rozdělený takt):</strong> Když jsou dvě čísla podtržená společně (<u>4 &nbsp; 5</u>), dělí se o jeden takt (každé má 2 doby).
          </li>
          <li>
            <strong>Mollové písně ve studiu:</strong> Mnoho muzikantů v Nashvillu přemýšlí i u mollových písní od <em>paralelní durové stupnice</em>. Píseň v a moll pak bývá zapsaná pod „Key: C“ jako <strong>6- – 4 – 1 – 5</strong> – všechny navyklé číselné vzorce tak zůstanou hned po ruce.
          </li>
        </ul>

        <h3>4. Typické studiové barvy a akordy s jiným basem</h3>
        <p>
          Kromě 7 základních stupňů potkáš skoro v každém moderním zápisu country, popu nebo gospelu těchto šest studiových klasik (příklad v <strong>C dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — První obrat s tercií v base</strong> <span>Spojuje <strong>1 → 1/3 → 4</strong> (C → C/E → F) nádherně plynulou basovou linkou (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — Gospelový a popový průtah (zvuk 9sus4)</strong> <span>Před závěrečným akordem zní teple, vznášivě a ušlechtile – poznávací znamení tisíců balad 80. a 90. let.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Průchodný bas (H)</strong> <span>Ve studiu velmi často nahrazuje zmenšený 7° a přes klesající bas <strong>1 → 5/7 → 6-</strong> vede jemně dolů.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Barva rocku a jižanského country</strong> <span>Vypůjčená z mixolydického modu (<strong>1 – ♭7 – 4 – 1</strong>, třeba v bezpočtu rockových hymen).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — Mollová subdominanta</strong> <span>Krátká změna <strong>4 → 4- → 1</strong> (F → Fm → C) hned vykouzlí v refrénu teskné filmové emoce.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D dur místo Dm) — Dominanta dominanty k 5</strong> <span>Když je durový akord na <strong>2</strong> zapsaný bez minusu, táhne velkou silou přímo do <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Rovnou vyhledat v interaktivním diagramu</h4>
          <p>
            V <strong>nástroji Nashvillský číselný systém</strong> můžeš klepnout na kteroukoli z 12 tónin a hned si poslechnout všechny stupně – a v samostatném <strong>kapodastrovém překladači</strong> rovnou přepočítáš znějící tóninu, pražec a hmaty:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Otevřít nashvillský diagram</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Otevřít kapodastrový překladač</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Proč se moje chyby vracejí?","subtitle":"Jak Lauscher cíleně opakuje záměny – a proč tak dobře funguje cvičení rozložené v čase","tag":"Učení a metoda","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Učení se systémem</span>
        <h2>Tvoje chyby jsou tvůj osobní cvičební plán</h2>
        <p class="article-lead">
          Možná to znáš: malou sextu považuješ za velkou a o pár úloh později se právě ta malá sexta objeví znovu. To není náhoda. Lauscher si pamatuje, co zaměňuješ, a vrací to, dokud to nesedí – bez bodů, bez ukazatelů, úplně mimochodem.
        </p>

        <h3>Co se přitom děje na pozadí</h3>
        <ul class="article-steps-list">
          <li><strong>Nejdřív krátká pauza:</strong> Zaměněný prvek se nikdy nevrátí hned, ale nejdřív po 2–3 úlohách. Musíš ho tak opravdu znovu poznat, a ne si jen vybavit poslední odpověď.</li>
          <li><strong>Potom s rostoucím odstupem:</strong> Po první správné odpovědi čeká 5–8 úloh, potom 8–11. Každý odstup je o něco větší – přesně tak putují znalosti do dlouhodobé paměti.</li>
          <li><strong>Dokud to opravdu nesedí:</strong> Za naučené se považuje až po 2 správných odpovědích hned napoprvé. Po několika záměnách jsou potřeba 3.</li>
          <li><strong>I druhá strana:</strong> Jednou přijde na řadu i mylně zvolená odpověď. Záměna má vždycky dvě strany – procvičíš obě.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>V cvičném kole to může vypadat takto:</strong></div>
          <div>Úloha 4: Malou sextu považuješ za velkou. ✗</div>
          <div>Úloha 7: Malá sexta se vrací – tentokrát správně. ✓</div>
          <div>Úloha 8: Pro srovnání jednou zazní velká sexta.</div>
          <div>Úloha 14: Ještě jednou malá sexta – zase správně. ✓ Naučeno!</div>
        </div>

        <h3>V průběhu dnů: váhy slabých míst</h3>
        <p>
          Paměť probíhajícího cvičného kola platí jen, dokud je aplikace otevřená. Aby obtížné věci po restartu prostě nezmizely, vytváří Lauscher navíc malé <strong>váhy slabých míst</strong>: každá chyba váhu prvku zvýší, každá správná odpověď hned napoprvé ji sníží. Při úplně běžném náhodném výběru se tak obtížní kandidáti vylosují až čtyřikrát častěji.
        </p>
        <p>
          A protože pokrok je skutečný, váhy samy blednou: po čtyřech dnech se stará chyba počítá už jen napůl. Co už mezitím umíš, se tedy automaticky vrátí do běžného průměru.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Kde to působí</h5>
            <p>Ve všech cvičeních s pevnými odpověďmi: intervaly, akordy, stupně kadencí, mody, solmizace, čtení not, druhy taktu a frekvenční pásma.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Kde schválně ne</h5>
            <p>Ve zkouškách zůstává všechno spravedlivě náhodné a v režimu Jen poslech se nic nehodnotí. Váhy jsou uložené jen místně ve tvém zařízení a přenesou se s sebou, když si zálohuješ profil.</p>
          </div>
        </div>

        <h3>Proč to tak dobře funguje</h3>
        <ul class="article-steps-list">
          <li><strong>Opakování rozložené v čase:</strong> Křivku zapomínání popsal už v 19. století Hermann Ebbinghaus. Výzkum paměti od té doby znovu a znovu potvrzuje: co opakujeme s rostoucími přestávkami, si pamatujeme mnohem déle než látku nabiflovanou najednou.</li>
          <li><strong>Vybavovat místo pouhého poslechu:</strong> Každé opakování je malý test. Aktivní vzpomínání upevní stopu v paměti víc než další pouhý poslech.</li>
          <li><strong>Potom poslouchat dál jen tak při něčem:</strong> Nejlépe asi funguje obojí dohromady. Po cvičení zapni „Jen poslech“ a nech stejné zvuky hrát ještě pár minut, zatímco děláš něco jiného.</li>
          <li><strong>Kontrast brousí ucho:</strong> Když slyšíš podobné zvuky přímo proti sobě, naučí se tvé ucho právě ten rozdíl, na kterém záleží.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: typická záměna</h4>
          <p>Malou a velkou sextu dělí jen jediný půltón. Poslechni si obě po sobě a všímej si barvy: měkká a teskná – nebo otevřená a zářivá?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Malá sexta</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Velká sexta</button>
          </div>
        </div>

        <h3>Jak z toho vytěžit co nejvíc</h3>
        <ul class="article-steps-list">
          <li><strong>Chybu jen tak neodklepni:</strong> Po nesprávné odpovědi použij tlačítka pro srovnání A/B a oba zvuky si vědomě poslechni.</li>
          <li><strong>Raději krátce a často:</strong> Několik krátkých cvičení rozložených do týdne se dokonale hodí k rostoucím odstupům.</li>
          <li><strong>Poslouchat místo hádat:</strong> Upřímná chyba pomůže víc než šťastná trefa – ukáže přesně, kde tvé ucho ještě potřebuje potravu.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Proč dórská zní jako Santana?","subtitle":"Rozhoduje jediný tón: tak poznáš mody podle charakteristického tónu","tag":"Mody a barva zvuku","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Poslouchat mody</span>
        <h2>Sedm barev ze stejných sedmi tónů</h2>
        <p class="article-lead">
          Zahraj na klavíru jen bílé klávesy – jednou od C do C, jednou od D do D. Jsou to přesně tytéž tóny, a přesto jedno zní jako dětská písnička a druhé jako <em>„Oye Como Va“</em> od Santany. Důvod: se základním tónem se posune i místo, kde je hudba doma, a půltónové kroky se tím ocitnou jinde. Právě to dává každému modu jeho barvu.
        </p>

        <h3>Trik: vždycky porovnávej s dur nebo moll</h3>
        <p>
          Nikdo neslyší sedm stupnic zpaměti. Zkušené uši si místo toho kladou dvě otázky: <strong>Zní základní akord durově, nebo mollově?</strong> A potom: <strong>Který jediný tón se liší od běžného dur nebo moll?</strong> Tento tón se jmenuje <strong>charakteristický tón</strong> – je to celá osobnost modu.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydický = dur s ♯4</h5>
            <p>Zvýšená kvarta bere dur pevnou půdu pod nohama: vznášivý, užaslý, filmový. Typický pro filmovou hudbu Johna Williamse, znělku <em>Simpsonových</em> a Joea Satrianiho.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Kývání I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydický = dur s ♭7</h5>
            <p>Malá septima dodá dur zemitost, uvolněnost a rockový zvuk – bez naléhavého citlivého tónu. Uslyšíš ho v písních <em>„Sweet Home Alabama“</em>, <em>„Norwegian Wood“</em> a v bezpočtu rockových a folkových riffů.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Kývání I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dórský = moll s ♮6</h5>
            <p>Velká sexta moll prosvětlí: cool, groovy, trochu nadějně. Žijí z ní <em>„Oye Como Va“</em>, <em>„So What“</em> Milese Davise a <em>„Scarborough Fair“</em>.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Kývání i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygický = moll s ♭2</h5>
            <p>Malá sekunda přímo nad základním tónem zní temně, španělsky a hrozivě – milují ji flamenco i metalové riffy.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Charakteristický obrat</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Kývání i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Sousedé s jediným rozdílem</h3>
        <p>Nejvíc záměn vzniká mezi dvěma mody, které se liší jen jediným tónem. Poslechni si dvojice hned po sobě, vždy od základního tónu C:</p>
        <p><strong>Jónský ↔ lydický:</strong> jen kvarta (F, nebo Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jónská</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C lydická</button>
        </div>
        <p><strong>Jónský ↔ mixolydický:</strong> jen septima (H, nebo B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jónská</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C mixolydická</button>
        </div>
        <p><strong>Aiolský ↔ dórský:</strong> jen sexta (As, nebo A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C aiolská</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C dórská</button>
        </div>
        <p><strong>Aiolský ↔ frygický:</strong> jen sekunda (D, nebo Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C aiolská</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C frygická</button>
        </div>

        <h3>Od světlého po tmavý</h3>
        <p>
          Když sedm modů seřadíš podle toho, kolik tónů je oproti lydickému sníženo, vznikne žebříček od nejsvětlejšího zvuku k nejtmavšímu: <strong>lydický → jónský → mixolydický → dórský → aiolský → frygický → lokrický</strong>. Každý krok doprava sníží přesně jeden tón. Lokrický je úplně dole: kvůli zmenšené kvintě nemá stabilní základní akord a objevuje se skoro jen v metalu a jazzu.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Na přehled modů →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tipy pro trénink modů</h4>
          <ul class="article-steps-list">
            <li><strong>Nejdřív rozhodni dur, nebo moll:</strong> Tercie nad základním tónem hned zmenší výběr na polovinu.</li>
            <li><strong>Zapni držený základní tón:</strong> Nad ležícím základním tónem uslyšíš každé tření charakteristického tónu mnohem zřetelněji.</li>
            <li><strong>Broukej si základní tón:</strong> Všímej si, který tón působí „cize, ale krásně“. To je skoro vždycky charakteristický tón.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Tělo, hrana a vzduch","subtitle":"Jak se ve zvukařské praxi mluví o frekvencích – a co znamenají pásma v tréninku produkce","tag":"Produkce a mix","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Slyšet frekvence</span>
        <h2>Mapa od 20 Hz do 20 kHz</h2>
        <p class="article-lead">
          Ve studiu skoro nikdo neřekne: „Prosím o 3 dB víc na 2,5 kHz.“ Místo toho se říká: „Kytara potřebuje víc hrany“, „Mix je blátivý“ nebo „Dej hlasu trochu vzduchu“. Za těmito obrazy se skrývají docela přesná frekvenční pásma. Kdo je zná, hned rozumí tipům k mixování – a při tréninku produkce rychleji přiřadí pásma.
        </p>

        <p>
          Naše ucho slyší přibližně od 20 Hz do 20 kHz, horní hranice s věkem klesá. Protože výšky tónů nevnímáme lineárně, ale v poměrech, je každé zdvojnásobení frekvence jedna oktáva: 63 → 125 → 250 → 500 Hz jsou pro tvé ucho stejně velké kroky, i když čísla skáčou čím dál víc.
        </p>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: jednou napříč spektrem</h4>
          <p>Sinusový tón putuje velkými kroky od 63 Hz do 12 kHz. Pro úplně nejhlubší a nejvyšší tóny potřebuješ dobrá sluchátka – reproduktory telefonu krajní pásma skoro nepřehrají. Začni prosím potichu!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Cesta sinusového tónu 63 Hz → 12 kHz</button>
        </div>

        <h3>Pásma a jejich přezdívky</h3>
        <p>Každé tlačítko přehraje růžový šum nejdřív neutrálně a potom se silným zesílením v daném pásmu – přesně jako v tréninku EQ. Všímej si, co se mění, a najdi pro to vlastní slovo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Hloubky: základ a tlak</h5>
            <p>Tady sídlí kopák, basa a základní tóny hlubokých nástrojů. Subbasy spíš ucítíš v těle, než uslyšíš. Příliš mnoho: dunivé, hučivé. Příliš málo: tenké a bez síly.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Nižší středy: teplo, nebo bláto</h5>
            <p>Skoro všechny nástroje tu mají energii, a proto se tato oblast rychle hromadí. Trochu zní teple a plně, příliš mnoho blátivě nebo jako z krabice. V mixu se tu ubírá nejčastěji.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Středy: tělo a jádro</h5>
            <p>Střed kytary, klavíru a hlasu. Příliš mnoho zní nosově, plechově nebo jako z telefonu, příliš málo dutě. Tady se rozhoduje, jestli nástroj zůstane rozpoznatelný.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Prezence: hrana a srozumitelnost</h5>
            <p>Tady je naše ucho nejcitlivější. Trocha zesílení posune hlas a kytaru dopředu a zvýrazní souhlásky. Příliš mnoho je rychle tvrdé, agresivní a únavné.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Výšky: lesk a vzduch</h5>
            <p>Kolem 6–8 kHz sídlí sykavky a činely (příliš mnoho: ostré a syčivé), nad nimi brilance a „vzduch“, díky kterému zní mix otevřeně a kvalitně.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Proč slova místo čísel?</h3>
        <p>
          Čísla jsou přesná, slova popisují, co slyšíš. Každý údaj o frekvenci je navíc ve skutečnosti pásmo: široký EQ (jako na úrovni 1 tréninku EQ) působí skoro přes oktávu, chirurgický EQ (úroveň 3) jen na úzký proužek. Slovo jako „hrana“ proto znamená oblast, ne přesný bod.
        </p>
        <div class="k-song-ref">
          <strong>Profesionální trik „boost &amp; sweep“:</strong> Zvukaři výrazně zesílí úzké pásmo a pomalu s ním projíždějí spektrem, dokud rušivý zvuk nezesílí. Přesně tam potom uberou. Trénink EQ učí právě tomuto slyšení.
        </div>

        <h3>Chraň si uši</h3>
        <p>
          Trénink frekvencí jde nejlépe potichu. Při velké hlasitosti basy a výšky víc vystupují a ucho se rychle unaví. Nastav hlasitost tak, aby se při ní dalo normálně mluvit, a po 20–30 minutách si dej přestávku.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Na přehled produkce →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Proč je klavír schválně rozladěný?","subtitle":"Čisté a rovnoměrně temperované ladění, pythagorejské koma a co v ladičce znamená „Sweetened“","tag":"Ladění a akustika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Ladění a akustika</span>
        <h2>Kompromis, který slyšíš každý den</h2>
        <p class="article-lead">
          Čerstvě naladěný klavír je přísně vzato skoro ve všech intervalech maličko rozladěný – a to zcela záměrně. Jen tak se dá na téže klaviatuře hrát ve všech 24 durových a mollových tóninách. Vězí za tím početní problém, který hudebníky zaměstnává už přes 2 000 let.
        </p>

        <h3>Čisté intervaly: jednoduché číselné poměry</h3>
        <p>
          Když dva tóny znějí společně obzvlášť klidně, jsou jejich frekvence v jednoduchém poměru: oktáva <strong>2 : 1</strong>, kvinta <strong>3 : 2</strong>, velká tercie <strong>5 : 4</strong>. Jejich vyšší harmonické tóny na sebe pak přesně sednou a nevznikají žádné rázy.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Na článek „Konsonance a disonance“ →</button>
        </div>

        <h3>Problém: dvanáct kvint nevychází</h3>
        <p>
          Když na sebe naskládáš dvanáct čistých kvint (C – G – D – A – E – …), skončíš zase na C, o sedm oktáv výš. Teoreticky. Ve skutečnosti je kvintová věž o kousek moc vysoká: (3/2)¹² dává asi 129,75, sedm oktáv ale přesně 2⁷ = 128. Tato mezera asi 23,5 centu – skoro čtvrtina půltónu – se jmenuje <strong>pythagorejské koma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: koma</h4>
          <p>Nejdřív běžné C, potom obě současně: C na konci dvanácti čistých kvint (vrácené do výchozí oktávy) společně s původním. To chvění je mezera, která se musí někde v systému ztratit.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Původní C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C z kvint + původní C</button>
          </div>
        </div>

        <h3>Řešení: všechny půltóny stejně velké</h3>
        <p><strong>Rovnoměrně temperované ladění</strong> rozdělí koma spravedlivě mezi všech dvanáct kvint. Každý půltón je přesně stejně velký (100 centů). Důsledky:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinty:</strong> jen asi o 2 centy menší – prakticky čisté. Uslyšíš nanejvýš pomalé rázy.</li>
          <li><strong>Velké tercie:</strong> asi o 14 centů větší. Při pozorném poslechu si všimneš rychlého chvění ve zvuku.</li>
          <li><strong>Zato:</strong> každá tónina zní stejně dobře a modulovat nebo transponovat se dá bez omezení.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: čistě vs. rovnoměrně temperovaně</h4>
          <p>Všímej si rychlého třepotání u temperované tercie – u čisté tercie zvuk klidně stojí. U kvint je rozdíl mnohem menší.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Čistá velká tercie (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Temperovaná velká tercie</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Čistá kvinta (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Temperovaná kvinta</button>
          </div>
        </div>

        <h3>Pohled do historie</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagorejské (středověk)</h5>
            <p>Čisté kvinty, zato velmi ostré tercie – vhodné pro hudbu, která stavěla hlavně na kvintách a oktávách.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Středotónové (renesance a rané baroko)</h5>
            <p>Čisté velké tercie, zato nepoužitelná „vlčí kvinta“. Vzdálené tóniny zněly falešně a skladby se jim vyhýbaly.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dobře temperované a rovnoměrně temperované</h5>
            <p>Bachův <em>Dobře temperovaný klavír</em> (1722) ukázal, že se dá hrát ve všech 24 tóninách – ještě s lehkými rozdíly v barvě. Zcela rovnoměrně temperované ladění se prosadilo v 19. století a dnes je standardem.</p>
          </div>
        </div>

        <h3>Co s tím má společného ladička</h3>
        <ul class="article-steps-list">
          <li><strong>Rovnoměrně temperované:</strong> standardní nastavení. Každá struna se ladí na svou temperovanou výšku.</li>
          <li><strong>Sweetened (kytara, v části „Intonace“):</strong> Pražce jsou rozmístěné rovnoměrně temperovaně, ale při hmatání napětí strun a tlak prstů mnoho tónů lehce zvýší. Ladění Sweetened proto ladí většinu strun o 0,5 až něco přes 2 centy níž, struna H zůstává vztažným bodem. Otevřené akordy v první poloze tak znějí kulatěji.</li>
          <li><strong>Railsback (klavír, v části „Roztažení“):</strong> Klavírní struny jsou tuhé a jejich vyšší harmonické tóny leží trochu moc vysoko. Při ladění klavíru se proto oktávy roztahují: basy níž, diskant výš – na okrajích až o 30 centů. Křivka se jmenuje po fyzikovi O. L. Railsbackovi.</li>
          <li><strong>Komorní a:</strong> 440 Hz pro tón a¹ je mezinárodní standard. Mnoho orchestrů ladí o něco výš, na 442 nebo 443 Hz, barokní soubory často níž, na 415 Hz. V ladičce nastavíš hodnotu ovladačem A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Otevřít ladičku →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Jak slyšet jazzové voicingy","subtitle":"Jak tercie a septima určují zvuk a kdy rozhoduje kvinta","tag":"Jazzová harmonie","render":() => `
      <div class="article-body">
        <h2>Jeden akord, dvě úpravy</h2>
        <p class="article-lead">Voicing je rozložení akordických tónů do hlasů. Poslechni si dvakrát C7. Základní tón C zůstává v base. Který tón se přesune nahoru?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 úzce</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 široce</button>
          <p>Tercie E skočí o oktávu nahoru. Malá septima teď leží pod tercií. V českém zápisu se jmenuje B, mezinárodně B♭.</p>
        </div>
        <h3>Co můžeš vynechat</h3>
        <p>Obě ukázky se obejdou bez kvinty G. Nad C slyšíš už podle velké tercie a malé septimy, že je to C7. Když septimu zvýšíš o půltón, vznikne Cmaj7. S velkou nonou D z něj bude Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 bez kvinty</button>
        <h3>Kdy rozhoduje půltón</h3>
        <p>V dalších dvou akordech zůstává základní tón, malá tercie i malá septima stejná. Sleduj kvintu G mezi ostatními tóny. Ve druhé ukázce klesne o půltón.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Teprve podle zmenšené kvinty poznáš zmenšeně malý septakord.</p>
        </div>
        <p>Akordy maj9, 7♭9 a 7♯9 si procvičíš i v části „Akordy (současně)“ na úrovni 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Jak slyšet jazzové postupy","subtitle":"Od ii–V–I k turnaroundu a tritónové substituci","tag":"Jazzová harmonie","render":() => `
      <div class="article-body">
        <h2>Dvě cesty do C dur</h2>
        <p class="article-lead">Poslouchej bas. Začíná na D, nebo na F? Oba postupy vedou přes G7 zpátky na tóniku Cmaj7. Tady slyšíš postupy rovnou. Ve cvičení zazní nejdřív pro orientaci tónika.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 stojí na druhém stupni. Postupu ii7–V7–Imaj7 se krátce říká ii–V–I. Tón F z Dm7 zůstává v G7 ležet a potom klesne o půltón na E. Ve druhé ukázce začíná bas na čtvrtém stupni.</p>
        </div>
        <h3>V moll</h3>
        <p>Nad D teď slyšíš F, As a C. Zmenšená kvinta As udělá z Dm7 zmenšeně malý septakord (iiø7). Porovnej ho s Fm7 (iv7). G7 se tu rozvádí do prostého kvintakordu c moll.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround vede zpátky na začátek</h3>
        <p>Poslechni si postup dvakrát za sebou. Otevřený konec na G7 táhne zase ke Cmaj7. Ve druhé ukázce stoupne tercie z Am7 z C na Cis. Z vi7 se tak stane mimotonální dominanta A7 (VI7), která se žene k Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritónová substituce</h3>
        <p>Nahraď G7 akordem Des7 (♭II7). Základní tóny G a Des jsou od sebe vzdálené tritón. Oba vodicí tóny H a F z G7 ve zvuku zůstanou. V Des7 se H jmenuje Ces. Tercie a septima si vymění role. Bas jde dvěma půltónovými kroky z D přes Des na C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzové frázování a swing","subtitle":"Akordické tóny, přibližovací tóny, synkopy a rovné vs. swingové osminy","tag":"Jazz a melodie","render":() => `
      <div class="article-body">
        <h2>Akordické tóny a cílové tóny</h2>
        <p class="article-lead">Jazzová melodie málokdy bloudí stupnicí bez cíle. Míří na slyšitelné opěrné body akordu – hlavně na tercii a septimu. Když motiv nad Cmaj7 přistane na velké septimě H, hned uslyšíš typickou jazzovou barvu.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv nad Cmaj7 (cílový tón H)</button>
          <p>Při poslechu začni u prvního tónu a zjisti, na kterém akordickém tónu fráze spočine.</p>
        </div>
        <h3>Chromatické přibližovací tóny a synkopy</h3>
        <p>Aby byl příchod na cílový tón napínavější, předsune se před něj často tón mimo stupnici o půltón níž nebo výš – například Fis před G nebo Es před E. Jazzové fráze zároveň rády dávají akcenty na lehké části taktu (na „a“ mezi dobami) a vážou je přes další dobu. Takové synkopy dodávají lince tah vpřed.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkopa a chromatické přiblížení</button>
        <h3>Frázování nad ii–V–I</h3>
        <p>V postupu Dm7 – G7 – Cmaj7 se vodicí tóny mění půltónovým krokem: F (septima z G7) klesne přímo na E (tercii z Cmaj7). Když při diktátu nejdřív sleduješ akordy, mnoho cílových tónů vyplyne skoro samo.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rovná fráze nad ii–V–I</button>
        <h3>Rovné osminy vs. swing – stejný zápis, jiná hra</h3>
        <p>V jazzu se swingové osminy skoro vždy zapisují jako obyčejné rovné osminy. Typický pocit dlouhá–krátká v rámci téže doby vznikne až při hře. Pomlky, ligatury, taktové čáry i doprovod si přitom nechávají pevné metrické místo.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Stejná fráze: rovně</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Stejná fráze: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Samotná swingová melodie</button>
          <p><strong>Důležité pro praxi:</strong> Poměr 2:1, který tu používáme (jako triola ze čtvrťové a osminové noty), je zjednodušená cvičná varianta pro trénink sluchu. Ve skutečném jazzu není swing strnulý rastr – podle tempa, stylu a výrazu bývá lehčí, uvolněnější nebo ostřejší. V diktátu zapíšeš v obou případech stejné psané osminy.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonika: Je Fis totéž co Ges?","subtitle":"Jedna klávesa, dvě jména: proč zápis prozradí, kam tón směřuje","tag":"Harmonie a notace","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie a notace</span>
        <h2>Jedna klávesa, dvě jména</h2>
        <p class="article-lead">
          Mezi F a G leží na klavíru jediná černá klávesa. Jednou se jmenuje Fis, jindy Ges. Tónům, které znějí stejně, ale píšou se různě, říkáme <strong>enharmonické</strong>. Když jedno jméno nahradíš druhým, provádíš <strong>enharmonickou záměnu</strong>.
        </p>

        <h3>Tyto tóny sdílejí jednu klávesu</h3>
        <ul class="article-steps-list">
          <li><strong>Černé klávesy:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. České B se mezinárodně píše B♭.</li>
          <li><strong>Bílé klávesy:</strong> Eis = F, Fes = E, His = C, Ces = H. I ony tedy můžou mít posuvku.</li>
          <li><strong>Dvojité posuvky:</strong> Fisis (F s dvojkřížkem) = G, Heses (H s dvojitým béčkem) = A.</li>
        </ul>

        <h3>Proč jedno jméno nestačí</h3>
        <p>
          Durové a mollové stupnice používají každé písmeno notové abecedy přesně jednou. D dur se proto píše D – E – <strong>Fis</strong> – G – A – H – Cis. S Ges by ve stupnici stála dvě různá G a žádné F. V Des dur je to naopak: Des – Es – F – <strong>Ges</strong> – As – B – C. Tady by pořádek narušilo Fis.
        </p>
        <p>
          Totéž platí pro akordy. Kvintakordy se stavějí z tercií, tedy z každého druhého písmena. c moll se píše C – Es – G. C – Dis – G zní na klavíru stejně, ale už nevypadá jako kvintakord.
        </p>

        <h3>Zápis ukazuje směr</h3>
        <p>
          Křížek často míří nahoru, béčko často dolů: Gis směřuje k A, As ke G. Poslechni si klávesu nejdřív samotnou a potom ve dvou prostředích.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: Gis, nebo As?</h4>
          <p>Prostřední akord obsahuje v obou případech tutéž klávesu. V a moll je tercií E7 a jako citlivý tón táhne nahoru k A. V C dur je tercií f moll a klesá dolů na G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Jen tón</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Jako Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Jako As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Tím mění jméno i intervaly. F – As je <strong>malá tercie</strong>, F – Gis <strong>zvětšená sekunda</strong>. Obě mají tři půltóny. Ucho rozhoduje podle souvislosti, noty toto rozhodnutí zachytí.
        </p>

        <h3>Jeden tritón, dva cíle</h3>
        <p>
          Obzvlášť zajímavé je to u tritónu. Klávesy H a F jsou v G7 a, zapsané jako Ces a F, také v Des7. Oba akordy tedy sdílejí své nejnapjatější jádro, a přesto se rozvádějí do úplně různých tónin.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: stejné napětí, dva rozvody</h4>
          <p>H – F je zmenšená kvinta a stáhne se do C – E. Ces – F je zvětšená kvarta a otevře se do B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Jen tritón</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Ve skladbách se takové dvojznačnosti využívají k překvapivým přechodům do vzdálených tónin. Říká se tomu <strong>enharmonická modulace</strong>. V jazzu se G7 rádo nahrazuje přímo akordem Des7, to je <strong>tritónová substituce</strong>.
        </p>

        <h3>I tóniny mají dvojníky</h3>
        <p>
          Fis dur (6 ♯) a Ges dur (6 ♭) leží na stejných klávesách a setkávají se dole v kvintovém kruhu. U ostatních dvojic většinou vyhraje zápis s menším počtem posuvek: Des dur (5 ♭) místo Cis dur (7 ♯), H dur (5 ♯) místo Ces dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Na kvintový kruh →</button>
        </div>

        <h3>Zní to opravdu vždycky stejně?</h3>
        <p>
          Na klavíru a klávesách ano, protože rovnoměrně temperované ladění má všechny půltóny stejně velké. V čistém ladění ne: když od C postavíš dvě čisté velké tercie nahoru, dojdeš na Gis. As leží čistou velkou tercii pod horním C a je asi o 41 centů výš, tedy skoro o polovinu půltónu.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: čisté Gis vs. čisté As</h4>
          <p>Nejdřív porovnej jednotlivé tóny. Společně se o sebe zřetelně třou.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Čisté Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Čisté As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Obě společně</button>
          </div>
        </div>
        <p>
          Některé varhany a cembala v renesanci a baroku měly proto dělené černé klávesy. Kdo zpívá nebo hraje na smyčcový nástroj, přizpůsobuje výšku souvislosti dodnes. V melodiích se přitom citlivý tón jako Gis často posune ještě blíž ke svému cíli a vyjde výš než As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Na článek o ladění →</button>
        </div>

        <h3>Jak najít správný zápis</h3>
        <ul class="article-steps-list">
          <li><strong>Zkontroluj tóninu:</strong> Když tón patří do stupnice, platí její předznamenání.</li>
          <li><strong>Zkontroluj akord:</strong> Kvintakordy a septakordy piš tak, aby byly postavené z tercií.</li>
          <li><strong>Zkontroluj směr:</strong> Chromatické průchody se nahoru většinou píšou s ♯ (F – Fis – G), dolů většinou s ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Podívat se na posuvky v notové osnově →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Je tahle tabulatura správně?","subtitle":"V pěti krocích sluchem ověřit, jestli čísla sedí","tag":"Praxe","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxe</span>
        <h2>Je tahle tabulatura správně?</h2>
        <p class="article-lead">Tabulatury na internetu často píšou fanoušci podle sluchu. Některé jsou velmi přesné, v jiných jsou špatná čísla. V pěti krocích zjistíš, jestli se na tabulaturu dá spolehnout.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Náš příklad</h4>
          <p>Takto je riff v tabulatuře. Zahraný ale zní na jednom místě jinak. Najdeš ho, než budeš číst dál?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Podle tabulatury</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zahráno</span></button>
          </div>
        </div>

        <h3>1. Vyjasni ladění a kapo</h3>
        <p>Podívej se nejdřív na začátek tabulatury. Většinou tam stojí ladění a pražec kapodastru. Když ti zní <strong>všechno stejně</strong> vysoko nebo nízko vedle, jsou čísla asi správně a chybí jen kapo nebo ladění.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stejné hmaty, s kapem a bez něj</h4>
          <p>S kapem na 2. pražci zní celý riff o celý tón výš.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Bez kapa</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo na 2. pražci</span></button>
          </div>
        </div>

        <h3>2. Porovnej počáteční tón</h3>
        <p>Zahraj jen první tón a zazpívej ho. Potom si poslechni začátek nahrávky. Je to stejný tón? Teprve když sedí začátek, má smysl zkoušet zbytek.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Počáteční tón</span></button>
        </div>

        <h3>3. Sleduj průběh sluchem</h3>
        <p>Broukej si melodii a jeď prstem po tabulatuře. Když se prst přesune na vyšší strunu nebo vyšší pražec, jde melodie většinou nahoru. Pozor při změně struny: 5. pražec struny A zní stejně jako prázdná struna D.</p>

        <h3>4. Vyťukej rytmus</h3>
        <p>V mnoha internetových tabulaturách chybí rytmus. Ťukej ho s nahrávkou a říkej k tomu čísla. Tak poznáš, které tóny jsou krátké.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stejná čísla, jiný rytmus</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Náš riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Jiný rytmus</span></button>
          </div>
        </div>

        <h3>5. Podezřelá místa zkontroluj zvlášť</h3>
        <p>Když něco zní falešně, zahraj jen tento tón a ten před ním. Potom zkus o pražec výš a o pražec níž. Často jde jen o jeden pražec nebo o sousední strunu.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Řešení</h4>
          <p>Špatně byl třetí tón: v tabulatuře stál 2. pražec struny A, hraje se 3. pražec.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Podle tabulatury</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zahráno</span></button>
          </div>
        </div>

        <h3>I tvůj hmat může být jiný</h3>
        <p>Tentýž tón bývá na několika místech. Když někdo ve videu hmatá jinde, než stojí v tabulatuře, můžou mít pravdu oba. Rozhoduje, co slyšíš.</p>

        <div class="article-highlight-box">
          <h4>Tabulatury jsou starší, než si myslíš</h4>
          <p>Loutnisté zapisovali hudbu do tabulatur už před více než 500 lety. V roce 1507 vyšly v Benátkách první tištěné loutnové knihy, jejich autorem byl Francesco Spinacino. V Itálii byla tehdy nejvyšší struna většinou <strong>dole</strong>. Ve Francii se místo čísel používala <strong>písmena</strong>: a pro prázdnou strunu, b pro 1. pražec. Španěl Luis de Milán psal roku 1536 čísla a nejvyšší strunu umístil nahoru, stejně jako dnes.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Znalosti: Tabulatura →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Klavír: od akordového zápisu k písni","subtitle":"Proč bas vlevo a kvintakord vpravo ještě neznějí jako ta píseň","tag":"Klavírní praxe","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxe</span>
        <h2>Od akordového zápisu k písni</h2>
        <p class="article-lead">Akordy umíš. Vlevo hraješ bas, vpravo kvintakord, a přesto to nezní jako ta píseň. Není to tvými hmaty. V akordovém zápisu chybí většina toho, co slyšíš na nahrávce.</p>
        <p>Chybí cesta basu, poloha tónů, rytmus, vstupy a výstavba. Tady přibývají jedno po druhém, vrstvu za vrstvou, pořád se stejnými čtyřmi akordy.</p>
        <div class="article-highlight-box comping-example">
          <h4>V obou případech je v zápisu C, G, Am, F</h4>
          <p>Poslechni si nejdřív obě verze. Na obrázku je každý řádek jedna klávesa, od vysokých po hluboké, a políčka ukazují, kdy zní. Když klepneš na akord, uslyšíš jen tento takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Podle zápisu</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Jako v písni</span></button>
          </div>
        </div>
        <h3>1. Nejdřív poslouchej: Kdo co hraje?</h3>
        <p>Na nahrávce hraje většinou celá kapela, ty máš dvě ruce. Nehraj proto všechno, ale přelož to nejdůležitější.</p>
        <ul class="article-steps-list">
          <li><strong>Basa a kopák</strong> se stanou levou rukou.</li>
          <li><strong>Malý buben nebo tleskání</strong> se stanou akcenty vpravo, většinou na 2 a 4.</li>
          <li><strong>Hi-hat nebo kytara</strong> se stanou tichými tóny mezi tím, často palcem.</li>
          <li><strong>Smyčce a podklady</strong> se stanou drženými tóny a pedálem.</li>
          <li><strong>Riff, který každý pozná,</strong> přijde nahoru do pravé ruky.</li>
          <li><strong>Zpěv</strong> nehraješ. Necháš mu prostor.</li>
        </ul>
        <p>Poslechni si refrén třikrát: jednou jen basu, jednou jen bicí a jednou to, co by se ti chtělo broukat. Z toho vyber <strong>jednu basovou linku, jeden rytmus a jedno poznávací znamení</strong>. Víc je málokdy potřeba.</p>
        <h3>2. Vlevo: Bas chce někam dojít</h3>
        <p>Když dáš na 1 jen základní tón, stojí čtyři akordy vedle sebe. V písni hraje basa linku, která je spojuje. Jsou k tomu tři prostředky:</p>
        <ul class="article-steps-list">
          <li><strong>Převzít rytmus kopáku.</strong> Velmi častý je 1, „2 a“, 3.</li>
          <li><strong>Jít po krocích místo skákání.</strong> U akordu G vezmi do basu H, potom jde C, H, A. V zápisu se to píše G/H, mezinárodně G/B.</li>
          <li><strong>Těsně před změnou zahrát spojovací tón.</strong> Tady vede G od A k F a později od F zpátky k C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Od základního tónu k lince</h4>
          <p>Vpravo zůstává všechno stejné, mění se jen levá ruka.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Jen základní tóny</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basová linka</span></button>
          </div>
        </div>
        <h3>3. Vpravo: Zvuk místo kvintakordu</h3>
        <p>V popových písních uslyšíš holý kvintakord méně často, než by se podle zápisu zdálo. Rozdíl dělají tři věci:</p>
        <ul class="article-steps-list">
          <li><strong>Jeden tón zůstává ležet.</strong> G se tu hodí ke všem čtyřem akordům. Z Am se tím stane Am7 a F zní bez své tercie A otevřeně a široce (Fsus2).</li>
          <li><strong>Zdvojené tóny odpadnou.</strong> Když už je H v base, vpravo ho znovu nepotřebuješ.</li>
          <li><strong>Nejvíc se počítá nejvyšší tón.</strong> Slyšíme ho jako malou melodii, tady C, D, C, C. Když se tře se zpěvem, najdi jinou polohu.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Kvintakord, nebo otevřený zvuk?</h4>
          <p>Basová linka je stejná. Vpravo se hýbe už jen to, co se hýbat musí.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Kvintakordy</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Otevřený zvuk</span></button>
          </div>
        </div>
        <h3>4. Obě ruce hrají jeden groove</h3>
        <p>Tady to často drhne nejvíc. Mnozí cvičí pravou a levou ruku zvlášť a potom je spojí. Groove ale vzniká až <strong>mezi</strong> rukama. Rozděl si k tomu pravou ruku: horní tóny přijdou na doby, palec hraje tiše mezi nimi. Spolu s basem tak vzniknou průběžné osminy jako u hi-hatu.</p>
        <p>Vyťukej si to nejdřív na stole a říkej k tomu: „obě, palec, horní, obě, obě, palec, horní, palec“. Klávesy přidej, až to poběží hladce.</p>
        <div class="article-highlight-box comping-example">
          <h4>Drženě, nebo v groovu?</h4>
          <p>Stejné tóny, jen jinak rozložené v taktu.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Držené akordy</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">S groovem</span></button>
          </div>
        </div>
        <h3>5. Akord přichází dřív, než čekáš</h3>
        <p>V mnoha popových písních se akord nemění na 1, ale už na „4 a“. Bas přesto přijde na 1. Tento malý posun dodá tah a bez něj zní píseň snadno příliš krotce. Na obrázku ukazuje čárkovaný rámeček tón, který ještě leží z předchozího taktu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Na 1, nebo předsunutě?</h4>
          <p>Všímej si přechodu mezi takty. Předsunutí cvič nejdřív jen na jediném místě, například před F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Změna na 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Předsunutě</span></button>
          </div>
        </div>
        <h3>6. Hrát do mezer</h3>
        <p>Když zrovna nikdo nezpívá, může klavír odpovědět. Stačí tři až pět tónů a poslední vede do dalšího akordu. V C dur se nad všechny čtyři akordy hodí <strong>C, D, E, G a A</strong>. Když má píseň známý riff, použij ho místo vlastního vstupu. Prozradí lidem rychleji než jakýkoli krásný akord, která píseň zrovna hraje.</p>
        <div class="article-highlight-box comping-example">
          <h4>Čtvrtý takt odpovídá</h4>
          <p>Na obrázku vidíš takt se vstupem.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Bez vstupu</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Se vstupem</span></button>
          </div>
        </div>
        <h3>7. Sloka a refrén nejsou stejné</h3>
        <p>V celé písni se většinou vrací těch samých pár akordů. To, že se přesto něco vyvíjí, zařídí čtyři ovladače: kolik tónů, jak vysoko, jak hlasitě a jak pohyblivý je bas.</p>
        <ul class="article-steps-list">
          <li><strong>Předehra:</strong> samotný riff nebo samotné horní tóny.</li>
          <li><strong>Sloka:</strong> dlouhý bas, málo tónů, hodně prostoru pro text.</li>
          <li><strong>Před refrénem:</strong> nastoupí groove a zesiluje. Nebo necháš jednu dobu ticha.</li>
          <li><strong>Refrén:</strong> vlevo oktávy (s malýma rukama jednotlivé basové tóny), vpravo plné akordy, akcenty na 2 a 4.</li>
          <li><strong>Poslední sloka nebo bridge:</strong> ještě jednou skoro nic. Potom poslední refrén opravdu zapůsobí.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Čtyři takty sloky, čtyři takty refrénu</h4>
          <p>Obě části mají stejné akordy a stejné tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Sloka, potom refrén</span></button>
          </div>
        </div>
        <h3>8. Jaký typ je tvoje píseň?</h3>
        <p>Ne každá píseň se houpe v osminách. Basovou linku a polohu si vezmeš s sebou, mění se jen rytmus. Uvedené písně zastupují daný styl, ukázky jsou naše vlastní malé vzorce.</p>
        <div class="article-highlight-box comping-example">
          <h4>Rozložené šestnáctiny</h4>
          <p>Slyšíš rovnoměrné perlení jako v „Someone Like You“ od Adele. Vpravo střídáš dole, nahoře, uprostřed, nahoře, vlevo leží dlouhý bas. Zdůrazní se jen první tón každé čtveřice.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Rozložené šestnáctiny</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tři, tři, dva</h4>
          <p>Slyšíš kroužící vzorec, který se staví proti taktu, jako v „Clocks“ od Coldplay. Rozděl osm osmin na 3 + 3 + 2 a zdůrazni vždy nejvyšší tón. Noha přitom rovnoměrně ťuká čtvrtky.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tři, tři, dva</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balada v šestiosminovém taktu</h4>
          <p>Můžeš počítat „1 2 3 4 5 6“ a pohupuješ se na 1 a 4 jako v „Hallelujah“ od Leonarda Cohena. Vlevo přijde bas na 1 a 4, vpravo jde akord nahoru a zase dolů.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Šestiosminová balada</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Kytarová píseň</h4>
          <p>V originálu hraje hlavně kytara. Přenes její úderový vzorec, místo držení kvintakordů. Velmi rozšířený je „dolů, dolů nahoru, nahoru dolů nahoru“: vpravo na 1, 2, „2 a“, „3 a“, 4, „4 a“. Na 3 úder chybí, tam zaskočí levá ruka.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Kytarová píseň</span></button>
          </div>
        </div>
        <h3>Jak na novou píseň</h3>
        <ol class="article-steps-list">
          <li><strong>Poslech:</strong> Refrén třikrát, jako nahoře. Do zápisu si poznamenej, kde hraje bas a jestli se akord mění na 1, nebo dřív.</li>
          <li><strong>Bas:</strong> Hraj jen basovou linku a broukej si k ní melodii.</li>
          <li><strong>Poloha:</strong> Najdi tón, který může zůstat ležet, a zapiš si nejvyšší tóny.</li>
          <li><strong>Groove:</strong> Cvič ho jen se dvěma akordy dokola, pomalu, dokud u toho nedokážeš mluvit.</li>
          <li><strong>Píseň:</strong> Zahraj všechno v jednom tahu. Potom sloku proředíš a nakonec přidáš riff a vstupy.</li>
        </ol>
        <h3>Když to drhne</h3>
        <ul class="article-steps-list">
          <li><strong>Je toho moc najednou:</strong> Vynech vrstvy, a to v tomto pořadí: vstupy, předsunutí, palec. Bas zůstává.</li>
          <li><strong>Groove se při změně zadrhává:</strong> Cvič jen místo spoje, tedy poslední dobu jednoho taktu a první dobu dalšího.</li>
          <li><strong>Zní to strnule:</strong> Zkontroluj hlasitosti. Nesou to bas a horní tóny, palec jen lehce tušíš.</li>
          <li><strong>Slévá se to:</strong> U každého nového basového tónu pedál krátce zvedni a hned potom zase sešlápni. A vlevo hraj v hloubce jednotlivé tóny, kvinty nebo oktávy místo úzkých kvintakordů.</li>
          <li><strong>Při zpěvu se všechno rozpadne:</strong> Vrať se o vrstvu zpátky, dokud obojí nepůjde dohromady.</li>
          <li><strong>Nikdo nezpívá:</strong> Potom hraje pravá ruka nahoře melodii a pod ní jeden nebo dva akordické tóny na doby. Tóny mezi tím převezme levá ruka.</li>
          <li><strong>Přes to všechno to zní špatně:</strong> Věř víc svému uchu než zápisu. Akordové zápisy z internetu často vynechávají basové tóny a rychlé změny.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Nástroj: Klaviatura →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Znalosti: Zpěv a doprovod →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Článek: Fenomén 4 akordů →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Proč nám písnička uvízne v hlavě?","subtitle":"Jak opakování, očekávání a hudební paměť roztáčejí melodie v hlavě","tag":"Poslech a paměť","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Poslech a paměť</span>
        <h2>Nekonečná smyčka, kterou si mozek staví sám</h2>
        <p class="article-lead">
          V chůzi zaslechneš pár taktů písně – a o několik hodin později ti přesně tenhle řádek pořád běží hlavou. V psychologii hudby se tomu říká <strong>mimovolná hudební představa</strong>, v běžné řeči třeba <strong>ušní červ</strong>. Že se melodie drží tak tvrdošíjně, není chyba v systému, ale souhra <strong>opakování</strong>, <strong>očekávání</strong> a <strong>hudební paměti</strong>.
        </p>

        <h3>1. Opakování: proč tvůj mozek miluje vzorce</h3>
        <p>
          V hlavě skoro nikdy neuvízne celá píseň, ale kompaktní úsek – většinou refrén nebo krátký motiv o dvou až čtyřech taktech. Právě takové stavební díly dokáže mozek uchopit najednou a přehrávat je znovu a znovu:
        </p>
        <ul class="article-steps-list">
          <li><strong>Krátká, zpěvná kontura:</strong> Typické chytlavé melodie se pohybují převážně v malých, dobře zpívatelných krocích a skocích (sekundy a tercie). Tvé ucho sleduje linku bez námahy jako vyslovenou větu.</li>
          <li><strong>Jediný výrazný háček:</strong> Příliš hladká melodie rychle nudí, příliš skákavá se skoro nedá zapamatovat. Obzvlášť chytlavá je, když na klidnou linku posadí <em>jeden</em> nápadný skok nebo malý rytmický posun.</li>
          <li><strong>Opakování s lehkou obměnou:</strong> Když se tentýž motiv hned potom vrátí – trochu posunutý nebo se změněným cílovým tónem –, působí okamžitě povědomě a zároveň zůstává zajímavý.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: Co spíš uvízne?</h4>
          <p>Obě ukázky mají stejnou tóninu i tempo. První staví na vracejícím se motivu s jasným skokem nahoru; druhá bloudí bez opakování širokými skoky:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Chytlavá smyčka (motiv + háček)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: bez opakování</button>
          </div>
        </div>

        <h3>2. Očekávání: tah otevřené smyčky</h3>
        <p>
          Tvůj mozek nikdy neposlouchá hudbu jen pasivně – pořád hádá o krok dopředu. Očekává další úder pulsu, další stupeň stupnice a hlavně harmonický rozvod zpátky na základní tón (<strong>tóniku</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Neúplné zůstává živější:</strong> Když známá fráze skončí na napjatém stupni – třeba na dominantě nebo citlivém tónu –, chybí uchu bod klidu. Podobně jako u <strong>efektu Zeigarnikové</strong> s nedokončenými úkoly drží mozek otevřené hudební myšlenky vzhůru déle než čistě uzavřené.</li>
          <li><strong>Plynulý skok zpátky:</strong> Mnoho popových refrénů a smyček o 4 akordech na konci vůbec nespočine na klidné závěrečné tónice, ale harmonicky i rytmicky vede rovnou zpátky do prvního taktu. Konec připravuje začátek – hotová nekonečná smyčka.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Vnímej tah: otevřeno, nebo doma?</h4>
          <p>Poslechni si nejdřív otevřenou verzi: skončí na citlivém tónu <strong>H</strong> nad dominantou, takže chybějící <strong>C</strong> si hlava doplní skoro sama. Potom si poslechni tutéž frázi s klidným závěrem:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Otevřený konec (žene se dál)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Uzavřený závěr (dorazí domů)</button>
          </div>
        </div>

        <h3>3. Hudební paměť: vnitřní poslechová smyčka</h3>
        <p>
          To, že slyšíš melodii v hlavě bez reproduktoru, umožňuje <strong>fonologická smyčka</strong> v pracovní paměti. Je to tentýž krátký mezisklad, díky kterému si zapamatuješ telefonní číslo, když si ho neslyšně opakuješ – jen pro výšky tónů, barvy zvuku a rytmy.
        </p>
        <p>
          Poslech a pohyb přitom úzce spolupracují: už při čistě vnitřním zpěvu se zapojují i motorické oblasti pro hlas, dech a takt. A čím častěji se melodie propojila v dlouhodobé paměti, tím snáz naskočí, jakmile tvoje pozornost není úplně zaměstnaná – při čištění zubů, procházce, sprchování nebo těsně před usnutím.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Typické spouštěče v běžném dni</h5>
            <p>Jediné slovo z textu písně, podobný rytmus jako kroky nebo blinkr, známé místo nebo prostě klidná rutina, kdy mozek běží naprázdno.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tvoje výhoda při tréninku sluchu</h5>
            <p>Právě tato vnitřní poslechová smyčka umožňuje <strong>audiaci</strong> – slyšet intervaly, stupně a melodie předem v duchu. Komu melodie uvíznou v hlavě, ten už má velmi bdělou hudební paměť.</p>
          </div>
        </div>

        <h3>4. Jak uvízlou melodii využít – a jak se jí zbavit</h3>
        <p>
          Místo rozčilování nad neodbytnou melodií z ní můžeš udělat malé poslechové cvičení: Který skok tvoří ten výrazný háček? Stoupá linka na konci, nebo klidně klesá na základní tón? Často už toto vědomé naslouchání stačí, aby se smyčka přerušila.
        </p>
        <p>
          Když melodie přesto nechce jít dál, pomohou čtyři prosté cesty:
        </p>
        <ul class="article-steps-list">
          <li><strong>Jednou doposlouchat až do skutečného závěru:</strong> Dej mozku chybějící rozvod. Jakmile píseň čistě dozní, otevřené očekávání se často uzavře samo.</li>
          <li><strong>Zaměstnat vnitřní smyčku jinak:</strong> Krátká slovní hádanka, hlasité čtení nebo pár početních úloh využívají stejnou pracovní paměť a melodii vytlačí.</li>
          <li><strong>Zahrát krátký protimotiv:</strong> Prostá, jasně uzavřená melodie může přepsat uvízlou stopu v pracovní paměti.</li>
          <li><strong>Nevytlačovat ji silou:</strong> Kdo se nutí na píseň <em>nemyslet</em>, pořád kontroluje, jestli tam ještě je – a pokaždé tím smyčku spustí znovu.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Na přehled melodie →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Článek: Magnetismus v uchu →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Článek: Proč se moje chyby vracejí? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Proč dur někdy zní smutně?","subtitle":"Čtyři akordy, tři verze. Co udělá s náladou tempo a melodie?","tag":"Dur a emoce","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Poslechový pokus</span>
        <h2>Shledání, nebo loučení?</h2>
        <p class="article-lead">Dva lidé si na nástupišti mávají. Vlak právě přijíždí, nebo odjíždí? Poslechni si obě verze. Která se ti hodí ke které scéně?</p>

        <div class="article-highlight-box">
          <h3>Co se podruhé změní?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Svižně</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Pomalu</button>
          </div>
        </div>

        <p>V obou verzích slyšíš <strong>C dur, F dur, G dur a zase C dur</strong>. Dokonce i nejvyšší tóny stoupají přesně stejně. V B ale trvá dvaapůlkrát déle, než přijde další akord. Zpívej s nejvyšším tónem. Cítíš u třetího akordu, jak dlouho čekáš na poslední tón?</p>

        <h3>Co ti prozradí slovo „dur“?</h3>
        <p>Když zahraješ C, E a G společně, uslyšíš kvintakord C dur. E leží velkou tercii nad C. Podle toho tu poznáš dur. Jestli na tebe hudba působí vesele, klidně, nebo teskně, závisí také na tom, <strong>jak se tóny pohybují</strong>.</p>

        <div class="article-highlight-box">
          <h3>Teď sleduj nejvyšší tón</h3>
          <p>Porovnej B a C. Obě verze jsou stejně pomalé. Broukej si nejdřív jednu linku, potom druhou.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Nahoru</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Dolů</button>
          </div>
        </div>

        <p>V B stoupá vrchní hlas krok za krokem k základnímu tónu <strong>(G – A – H – C)</strong>. V C klesá <strong>(C – A – G – E)</strong>. Všechny ostatní hlasy zůstávají stejné. Klesající linka může znít jako povzdech. Možná v ní uslyšíš i úlevu.</p>
        <p>Vyzkoušej to svým hlasem. Řekni dvakrát „Tak ahoj“, jednou rychle a se stoupajícím hlasem, potom pomalu a s klesajícím hlasem. Podruhé v tom možná zazní už trochu loučení. Takové známé pohyby můžeme slyšet i v melodii.</p>
        <h3>Zpátky na nástupiště</h3>
        <p>Přehraj si C ještě jednou a představ si, že někdo konečně vystupuje z vlaku. Potom si tutéž verzi poslechni k obrazu odjíždějícího vlaku. Mění se tvůj dojem? I příběh, který máš v hlavě, ovlivňuje to, co cítíš.</p>
        <p><strong>U další písně</strong> nejdřív popiš náladu. Potom poslouchej tempo a zpívej s melodií. Teprve pak ověř, jestli je závěrečný akord dur, nebo moll. Obojí tak dokážeš rozlišit, i když loučení zní v dur.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Tón, který tam vůbec není","subtitle":"Co uslyšíš, když Lauschebär odebere nejhlubší tón?","tag":"Psychoakustika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Dokážeš broukat dál stejný tón?</h2>
        <p class="article-lead">Lauschebär smíchal pět sinusových tónů do jednoho zvuku. Podruhé vynechá ten nejhlubší. Poslouchej nejdřív při střední hlasitosti. Jestli chceš, vezmi si sluchátka.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Nejdřív poslouchat, potom broukat</h3>
          <p>Poslechni si zvuk 1 a zabroukej tón, který ti zůstane v uchu. Teď přehraj zvuk 2. Musíš jít hlasem výš?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Zvuk 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Zvuk 2</button>
          </div>
        </div>

        <p>Možná podruhé slyšíš tenčí, jasnější zvuk, a přesto můžeš broukat dál ve stejné výšce. Potom se pro tebe změnila hlavně <strong>barva zvuku</strong>. Jestli rozlišíš jednotlivé vysoké tóny, zkus srovnání hned ještě jednou s hlubokým tónem jako orientací.</p>

        <h3>Který tón chybí?</h3>
        <p>Ve zvuku 1 kmitá nejhlubší tón 220krát za sekundu. To je <strong>základní tón</strong>, A s 220 Hz. Nad ním leží čtyři <strong>vyšší harmonické tóny</strong> se 440, 660, 880 a 1100 Hz. Ve zvuku 2 hraje Lauschebär jen tyto čtyři.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Rozložit zvuk 2</h3>
          <p>Poslechni si nejdřív chybějící tón. Potom si poslechni, jak vysoko znějí čtyři vyšší harmonické tóny jednotlivě. Poznáš hluboké A, když hrají všechny čtyři společně?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Jen 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Vyšší harmonické jednotlivě</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Vyšší harmonické společně</button>
          </div>
        </div>

        <h3>Odkud se bere hluboké A?</h3>
        <p>Představ si čtyři kola, každé s červenou tečkou na okraji. Všechny tečky začínají nahoře. Než se první kolo otočí dvakrát, otočí se ostatní přesně třikrát, čtyřikrát a pětkrát. Teď jsou všechny tečky zase nahoře.</p>
        <p>Čtyři vyšší harmonické tóny kmitají přesně dvakrát, třikrát, čtyřikrát a pětkrát tak rychle jako chybějící základní tón. Jejich společný vzorec se opakuje <strong>220krát za sekundu</strong>. Tvůj sluch v něm dokáže rozpoznat výšku 220 Hz, i když aplikace žádný sinusový tón s touto frekvencí nehraje. To je jev <strong>chybějícího základního tónu</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Zůstane A tentokrát tak hluboké?</h3>
          <p>Porovnej zvuk 2 se zvukem 3. I tady je nejhlubší zahraný tón 440 Hz. Pod sloupci jsou frekvence v hertzech. Čárkovaná čára ukazuje, kde tón chybí.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Zvuk 2 · Čtyři vyšší harmonické <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Zvuk 3 · Jen 440 a 880 Hz <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Bez 660 a 1100 Hz zbudou jen dvě kola. Když se jedno kolo otočí jednou, druhé už stihne dvě otáčky. Obě tečky jsou tedy zase nahoře už po polovině času. Vzorec se teď opakuje 440krát za sekundu. Jestli bylo předtím slyšet hluboké A, můžeš tady slyšet skok o <strong>oktávu nahoru</strong>.</p>
        <h3>Basy z mobilu</h3>
        <p>Možná to znáš z malého reproduktoru. Nejhlubší tóny basové linky skoro nepřehraje, a přesto si je dokážeš broukat. Často stačí vyšší harmonické tóny, aby bylo slyšet, kam se bas pohybuje.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Proč v písních nepoznávám intervaly?","subtitle":"Najdi v melodii velkou tercii a zazpívej chybějící tón.","tag":"Intervaly v písni","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Kde se skrývá skok?</h2>
        <p class="article-lead">Dva tóny, krátká pauza na rozmyšlenou, a víš to. V písni je melodie už o tři tóny dál, zatímco ty ještě přemýšlíš. Vyzkoušej, co ti pomůže to místo znovu najít.</p>

        <div class="article-highlight-box">
          <h3>Nejdřív samostatně, potom uprostřed</h3>
          <p>Poslechni si oba tóny flétny a zabroukej je. Od C nahoru k E jsou to čtyři půltóny, <strong>velká tercie</strong>. Potom si přehraj melodii s klavírem. Zvedni prst, jakmile ve flétně uslyšíš stejný skok.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Samotné C a E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flétna s klavírem</button>
          </div>
        </div>

        <h3>Proč je to těžší?</h3>
        <p>Ve cvičení je předem jasné, které dva tóny máš porovnat. V písni musíš nejdřív <strong>sledovat jeden hlas</strong> a v něm <strong>vybrat dva po sobě jdoucí tóny</strong>. Když přeskočíš od hlubokého tónu klavíru k flétně, uslyšíš úplně jinou vzdálenost.</p>
        <p>Svou roli hraje i rytmus. Předtím byl čas C zabroukat. V melodii nastoupí E už čtvrt sekundy po C. Toto dlouhé E je mnohem nápadnější. Právě tam můžeš začít.</p>

        <div class="article-highlight-box">
          <h3>Od dlouhého tónu o krok zpátky</h3>
          <p>Poslechni si flétnu bez klavíru. Zpívej s ní dlouhé E uprostřed. Poslechni si ji znovu a přidej krátký tón těsně před ním.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Samotná flétna</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Flétna hraje E – D – <strong>C – E</strong> – F – D – C. Třetí a čtvrtý tón tvoří hledanou tercii.</p>
        </div>

        <h3>Slyšíš už cílový tón předem?</h3>
        <p>Teď flétna po C skončí. Krátce si další tón představ a zazpívej ho na „la“. Potom přehraj celé místo a tentokrát zpívej přes klavír.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Až k C</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Ověřit s klavírem</button>
        </div>

        <h3>Jak ti pomůže známý začátek písně?</h3>
        <p>Začátek písně ti může pomoct tercii pojmenovat. Možná ale skok poznáš, jen když k písni sedí i rytmus a další tóny. Zazpívej proto jen dva tóny, mezi kterými je skok. Po druhém se zastav. Zazpívej dvojici nejdřív rychle, potom pomalu a nakonec od jiného výchozího tónu.</p>

        <div class="article-highlight-box">
          <h3>Poslechový test s novým výchozím tónem</h3>
          <p>Obě melodie začínají tóny G a F. Poslouchej skok od <strong>druhého ke třetímu tónu</strong>. Ve které melodii jde od F velká tercie nahoru?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Řešení poslechového testu</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodie B.</strong> Od F k A jsou to čtyři půltóny, přesně jako od C k E. V melodii A to jde od F k As, tedy jen tři půltóny nahoru. To je malá tercie. Zpívej v obou F a všímej si, jak daleko pak musíš nahoru.</p>
            </div>
          </details>
        </div>

        <h3>U další písně</h3>
        <p>Najdi si v refrénu dlouhý tón. Přetoč o pár sekund zpátky. Zazpívej jen tón těsně před ním a potom dlouhý tón. Opakuj oba tóny bez textu na „la“. A z písně je tvoje vlastní úloha na intervaly.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Kde je jednička?","subtitle":"Naskoč doprostřed groovu a najdi začátek taktu.","tag":"Puls a takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Noha už podupává. Ale kdy řekneš „jedna“?</h2>
        <p class="article-lead">Zapneš rádio. Kapela už dávno hraje a za pár vteřin si podupáváš. Zkus teď ve správný okamžik říct „jedna“. Co ti prozradí, kde začíná nový takt?</p>
        <div class="article-highlight-box">
          <h3>Naskoč doprostřed taktu</h3>
          <p>Podupávej si na rovnoměrné, jasné údery hi-hatu. Nech nohu běžet dál a rukou klepni jen tam, kde tušíš jedničku. Na čtyři doby nohou připadne jedno klepnutí rukou.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Přehrát</span></button>
          <p>Začíná ukázka na jedničce, dvojce, trojce, nebo čtyřce? Klidně si ji poslechni ještě jednou, než se podíváš.</p>
        </div>

        <h3>Co ti prozradí jednotlivé nástroje</h3>
        <p><strong>Hi-hat</strong> ti tady dává puls. Údery přicházejí ve stejných odstupech. V <strong>taktu 4/4</strong> spojíš vždy čtyři tyto údery do jedné skupiny. První úder každé skupiny je jednička.</p>
        <p><strong>Malý buben</strong> zní jako silné tlesknutí. V tomto groovu sedí na dvojce a čtyřce. Ke každému tlesknutí řekni střídavě „dva“ a „čtyři“. Když obojí prohodíš, k malému bubnu to bude sedět pořád.</p>
        <p>Teď poslouchej hluboký <strong>kopák</strong>. Jednou zahraje jediný úder, podruhé dva těsně za sebou. Který z nich zazní společně s klavírem?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Řešení groovu A a společné počítání</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Naskočíš na <strong>dvojce</strong>. Počítej „dva – tři a – čtyři – <strong>jedna</strong>“. Na „a“ slyšíš druhý hluboký úder. Noha zůstává ve stejném tempu. Teprve u čtvrtého dupnutí uslyšíš klavír společně s jednotlivým úderem kopáku.</p>
            <p>Teď každou jedničku označí jasný úder na dřevo. Čísla ti ukazují, kde v taktu jsi.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Počítat s groovem A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Přehrát</span></button>
          </div>
        </details>

        <h3>Musí být jednička nejhlasitější úder?</h3>
        <p>Ne. Jednička je místo v taktu. Kapela tam může hrát tiše nebo dokonce nechat pomlku. Počítej jednou nahlas „jedna, dva, tři, čtyři“. Podruhé si jedničku jen mysli a nahlas začni až od „dva“. Noha chybějící jedničce drží místo.</p>

        <div class="article-highlight-box">
          <h3>Ještě jeden pokus bez kopáku na jedničce</h3>
          <p>Druhá ukázka začíná na jiném místě. Kopák hraje už jen dvojitý úder. Znovu klepni na jedničku. Na které době nahrávka naskočí?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Přehrát</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Řešení groovu B a společné počítání</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Dvojitý úder prozradí <strong>trojku</strong>. Počítej „tři a – čtyři – <strong>jedna</strong>“. Klavír nastoupí už u třetího dupnutí. Tam začíná nový takt, i když kopák mlčí.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Počítat s groovem B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Přehrát</span></button>
          </div>
        </details>

        <h3>A co tvoje další píseň?</h3>
        <p>Nejdřív si jen podupávej, bez počítání. Potom poslouchej, kde basový vzorec začíná znovu nebo kde se mění akord. Zkus tam svou jedničku a počítej pár taktů dál. Sedí i další kolo? Když je slyšet jen rovnoměrný puls, může sedět víc způsobů počítání. Počkej, až se přidá další hlas.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Jak sluchem najít tóninu?","subtitle":"Zabroukat základní tón a rozlišit dur od moll","tag":"Poslech tóniny","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Jak by podle tebe měla melodie skončit?</h2>
        <p class="article-lead">Flétna a klavír přestanou hrát těsně před závěrem. Zabroukej do ticha tón, na kterém by podle tebe mohla skladba skončit. Jak se jmenuje, zjistíš hned potom.</p>

        <div class="article-highlight-box">
          <h3>Tvůj tón ve srovnání</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodie bez závěru</button>
          </div>
          <p>Broukej dál a přehrávej si k tomu jednotlivé tóny. Který odpovídá tvému tónu? Když zpíváš o oktávu výš nebo níž, počítá se to také.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Který tón přináší klid?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flétna zůstane stát na E. Zní u tebe dál E? Zkus teď přistát o celý tón níž na <strong>D</strong>. Poslechni si, jak se přitom uvolní napětí v klavíru. D je tady <strong>základní tón</strong> tóniny.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ověřit se závěrem</button>
            </div>
          </details>
        </div>

        <h3>Dur, nebo moll?</h3>
        <p>Broukej si u obou závěrů stejný základní tón. Flétna přistane v obou případech na D. U posledního akordu si všímej nejvyššího tónu klavíru.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d moll</button>
        </div>
        <p>Hned na začátku slyšíš Fis. Závěr v <strong>D dur</strong> se k němu vrátí. U druhého závěru klesne jen toto Fis o půltón na F. Z velké tercie nad D se tak stane malá. Můžeš tedy změnit barvu závěrečného akordu, zatímco tvůj broukaný tón zůstává stejný.</p>

        <div class="article-highlight-box">
          <h3>Ještě jednou bez nápovědy</h3>
          <p>Flétna začíná na E. Kam chceš na konci dojít? Zabroukej svůj závěrečný tón a najdi ho na nástroji. Poslechni si ještě jednou první akord klavíru. Zní durově, nebo mollově?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Druhá melodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Odhalit tóninu</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Od posledního tónu flétny, Gis, to jde o půltón nahoru na <strong>A</strong>. Klavír se vrátí k prvnímu akordu. A, C a E dávají <strong>a moll</strong>. Pro A dur by se C muselo zvýšit na Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Broukat s A</button>
            </div>
          </details>
        </div>

        <h3>Zkus to s písní</h3>
        <p>Zastav těsně před koncem řádku refrénu. Zabroukej tón, na kterém by podle tebe měl řádek skončit. Hledej ho klávesu po klávese na klavíru. Absolutní sluch k tomu nepotřebuješ. Zahraj na tomto základním tónu durový a mollový kvintakord a oba porovnej s místem, kde se refrén uklidní.</p>
        <p>Zopakuj to na druhém místě. Melodie může skončit i na tercii nebo kvintě. A někdy tóninu neprozradí ani všechny tóny dohromady. C dur a přirozená a moll mají stejných sedm tónů. Rozhoduje, jestli tě to pořád táhne zpátky k C, nebo k A.</p>
        <p>Dává smysl obojí? Některé akordové smyčky to nechávají otevřené. A když se ve sloce usadí jiný základní tón než v refrénu, mohla se změnit tónina.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Proč slyším vždycky jen melodii?","subtitle":"Najdi basu, bicí a klavír ve zvuku celé kapely.","tag":"Cílený poslech","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Co si potom zabroukáš?</h2>
        <p class="article-lead">Nech kapelu jednou zahrát. Až bude ticho, zabroukej nebo vyťukej to první, co ti zůstalo v uchu.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Celá kapela</span><span class="demo-action">Přehrát</span></button>
        <p>Byly to čtyři vysoké tóny, které postupně klesají? Potom tvé ucho sledovalo smyčce. Možná tě ale zaujaly rychlé tóny klavíru nebo dunění velkého bubnu.</p>

        <h3>Jeden hlas z mnoha</h3>
        <p>Představ si, že sedíš s přáteli u plného stolu. Všichni mluví přes sebe. Potom zaslechneš své jméno a najednou dokážeš sledovat rozhovor na druhém konci.</p>
        <p>I při poslechu hudby můžeš svou pozornost řídit. Tóny podobné barvy, které zůstávají ve stejné výšce nebo se pohybují po malých krocích, slyšíš snadno jako souvislou linku. Když si ji v duchu zpíváš, často u ní vydržíš.</p>
        <p>Jak teď najít basu? Dej uchu něco, co dokáže znovu poznat. Lauschebär kvůli tomu nechá kapelu na chvíli odmlčet.</p>

        <div class="article-highlight-box">
          <h3>Nejdřív samostatně, potom společně</h3>
          <p>Vyber si nástroj. Po dvou taktech začne znovu a ostatní se přidají. Zůstaň u svého hlasu. Se sluchátky uslyšíš basu často lépe než z reproduktoru telefonu.</p>
          <p><strong>Basa</strong> · Broukej s ní čtyři hluboké tóny. Kam skočí poslední tón?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basa, potom kapela</span><span class="demo-action">Přehrát</span></button>
          <p><strong>Bicí</strong> · Na hluboké „bum“ se plácni do kolena a na jasnější úder tleskni. Zvládneš střídání i s kapelou?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Bicí, potom kapela</span><span class="demo-action">Přehrát</span></button>
          <p><strong>Klavír</strong> · Nech prsty putovat po stole s prvními čtyřmi tóny. Slyšíš, jak další skupina začíná zase níž?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Klavír, potom kapela</span><span class="demo-action">Přehrát</span></button>
        </div>

        <h3>Teď bez náskoku</h3>
        <p>Kapela tu hraje přesně jako na začátku. Tentokrát sleduj basu až do konce. Jdou basa a smyčce u posledního tónu stejným směrem?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Kapela ještě jednou</span><span class="demo-action">Přehrát</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Porovnat poslední dva tóny</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Basa skočí <strong>nahoru</strong>. Krátce potom jdou smyčce ještě o krok <strong>dolů</strong>. Přehraj si ukázku dvakrát a rukou kresli do vzduchu nejdřív jeden pohyb, potom druhý.</p>
          </div>
        </details>

        <h3>U tvé oblíbené písně</h3>
        <p>Vyber si refrén, který umíš zpívat. Jednou si ho poslechni a vyťukávej jen rytmus basy. Podruhé zase zpívej. Na kterém místě dělá basa něco zajímavého, zatímco ty držíš dlouhý tón?</p>
        <p>Nástroj ti pomůže najít i směr. V části <strong>Stereo obraz a panorama</strong> uslyšíš se sluchátky, kde mezi levou a pravou stranou hraje.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Stupnice, která nikdy nekončí","subtitle":"Poslechni si Shepardovu stupnici a objev, jak tři hlasy vytvoří nekonečné schody.","tag":"Sluchový klam","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Jak vysoko stupnice dojde?</h2>
        <p class="article-lead">Lauschebär postavil schody z tónů. Zavři oči a s každým krokem posuň ruku o kousek. Kde bude tvoje ruka, až dozní poslední tón?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Zvukové schody</span><span class="demo-action">Přehrát</span></button>
        <p>O kolik výš zní poslední tón než první? Zkus vzdálenost odhadnout. Malý krok, oktáva, nebo dokonce několik oktáv?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Jen začátek a konec</span><span class="demo-action">Přehrát</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Jak vysoko teď jsi?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Jsi zase na začátku. Po dvanácti půltónových krocích slyšíš znovu přesně počáteční zvuk. V této ukázce zazní celé kolo třikrát. Jestli je tvoje ruka teď vysoko nahoře, klam zafungoval.</p>
          </div>
        </details>

        <h3>Kdo převezme další stupeň?</h3>
        <p>Představ si, že tutéž melodii zpívají tři lidé. Jeden hlas zpívá hluboko, druhý o oktávu výš a třetí ještě o oktávu výš. Všichni stoupají společně půltón za půltónem.</p>
        <p>Teď nejvyšší hlas postupně slábne. Zároveň zdola čím dál zřetelněji proniká slabý hlas. Díky tomu můžeš sledovat stoupání, i když zvuk jako celek zůstává ve stejné poloze. Tento sluchový klam se jmenuje <strong>Shepardova stupnice</strong>.</p>

        <div class="article-highlight-box">
          <h3>Poslechni si tři vrstvy</h3>
          <p>Lauschebär k tomu používá čisté sinusové tóny. Každý sloupec představuje jeden zvuk z kola. Jeho výška ukazuje, jak hlasitě je daná vrstva přimíchaná. Poslouchej nejdřív nahoře.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Nahoře</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Přehrát</span></button>
          <p>Tóny stoupají a skoro nepozorovaně přitom mizí. Od kdy je už neslyšíš?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Dole</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Přehrát</span></button>
          <p>Tady to začíná tichem. Slyšíš, jak se hluboké tóny derou dopředu?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Uprostřed</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Přehrát</span></button>
          <p>Tento hlas je nejsilnější v půlce cesty. Spojuje oba ostatní.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Jedno kolo společně</span><span class="demo-action">Přehrát</span></button>
          <p>Na konci zní spodní hlas přesně stejně vysoko a stejně hlasitě jako prostřední na začátku. Prostřední převzal místo vrchního. Tím může začít další kolo.</p>
        </div>

        <h3>Jde to i dolů?</h3>
        <p>Otoč schody obráceně. Na kterém konci teď musí hlas slábnout, aby sestup mohl jít pořád dál?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Schody dolů</span><span class="demo-action">Přehrát</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Ověřit směr</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tentokrát mizí nejhlubší hlas. Nahoře přibývá nový. Když zaslechneš změnu, sleduj příště jen vzdálenost mezi dvěma po sobě jdoucími zvuky.</p>
          </div>
        </details>

        <h3>Při dalším poslechu hudby</h3>
        <p>Až příště uslyšíš dlouhé stoupání před refrénem, všímej si basu. Stoupá s melodií, zůstává ležet, nebo mezitím nastoupí znovu níž? Poslechni si to místo dvakrát a pokaždé sleduj jiný hlas.</p>
        <p>V tréninku frekvencí si můžeš na jednotlivých sinusových tónech procvičit rozlišování hlubokých, středních a vysokých poloh.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Proč tón slyším, ale při zpěvu ho netrefím?","subtitle":"Udržet tón v hlavě a zabroukat ho, úplně bez mikrofonu","tag":"Trefit tón","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Poslechový pokus</span>
        <h2>Slyšíš tón, i když už je ticho?</h2>
        <p class="article-lead">Vyber si tón, který se ti pohodlně brouká. Nech ho doznít. Přehraj si ho ještě jednou v duchu a teprve potom ho zabroukej na „mmm“. K tomuto pokusu nepotřebuješ mikrofon.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Hluboký tón</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Střední tón</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Vysoký tón</button>
        </div>
        <p>Broukej dál a klepni ještě jednou na stejné tlačítko. Je tvůj hlas nad tónem, pod ním, nebo přesně na něm? Když váháš, sklouzni při broukání kousek nahoru. Když se vzdálenost zvětší, zkus to dolů.</p>

        <div class="article-highlight-box">
          <h3>Je druhý tón vyšší, nebo nižší?</h3>
          <p>Nejdřív jen poslouchej a u každé dvojice rozhodni, jestli jde nahoru, nebo dolů. Potom si každou dvojici přehraj znovu a zabroukej vždy jen druhý tón.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Dvojice tónů A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Dvojice tónů B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Kam vedou obě dvojice?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>U <strong>A</strong> to jde nahoru, u <strong>B</strong> dolů. Obě přistanou na stejném tónu. Broukej dál druhý tón z A a přitom přehraj B. První tón z B leží nad tvým hlasem. Jestli výška vydržela, druhý se trefí přesně do tvého broukaného tónu.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Cílový tón ke srovnání</button>
            </div>
          </details>
        </div>

        <h3>Proč jde poslech dřív než zpěv?</h3>
        <p>Na „vyšší“ stačí dva tóny <strong>porovnat</strong>. K zazpívání je potřeba výšku si <strong>představit</strong> i v tichu. A tvůj hlas musí hned při prvním „mmm“ v této výšce <strong>nasadit</strong>. Můžeš tedy hned slyšet, že začátek byl moc nízko, a přesto potřebovat chvíli, než tón trefíš.</p>
        <p>Zkus to ještě jednou. Tentokrát broukej, už když tvůj tón zní. Krátce přestaň a v tichu nasaď znovu. Když se to podaří, nech si před dalším nasazením o jeden nádech víc času.</p>

        <h3>Těsně vedle, nebo o oktávu výš?</h3>
        <p>Obě ukázky začínají hlubokým tónem shora. Jak daleko nahoru je potřeba hlas v každé z nich posunout?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Malá vzdálenost</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Oktáva</button>
        </div>
        <p>V první ukázce leží druhý tón výš o méně než půltón. Tam stačí malá oprava. Ve druhé slyšíš dvakrát <strong>D</strong>. U vysokého D kmitá tón dvakrát rychleji. Oba k sobě sedí tak dobře, že při zpěvu můžeš snadno přistát o celou oktávu výš a hned si toho nevšimnout.</p>
        <p>Jestli je pro tebe hluboké D moc nízko, vezmi za cílový tón vysoké D. Teď můžeš ve své poloze slyšet, jestli musíš ještě kousek výš, nebo níž.</p>

        <h3>Tvůj nástup v refrénu</h3>
        <p>Přehraj začátek známého refrénu a hned po prvním tónu zastav. Přetoč o pár sekund zpátky. Zabroukej tón potichu ještě dřív, než hlas nastoupí. Kde přistaneš, když to potom zkusíš hned s prvním slovem?</p>
        <p>Jestli chceš zpětnou vazbu přes mikrofon, vyzkoušej <strong>Zpívání stupňů</strong>.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Kodályova metoda","subtitle":"Zpěvem, slabikami a ručními znaky k vnitřnímu sluchu","tag":"Metoda","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hudební pedagogika &amp; sluchová výchova</span>
        <h2>Hudba patří všem – počínaje tvým vlastním hlasem</h2>
        <p class="article-lead">
          <em>„Hudba patří všem“</em> – toto přesvědčení provázelo celoživotní dílo maďarského skladatele a hudebního pedagoga <strong>Zoltána Kodályho</strong> (1882–1967). Jeho metoda nezačíná nástrojem ani suchými pravidly teorie, ale nástrojem, který má každý už v sobě: <strong>lidským hlasem</strong>. Nejprve zpívat a poslouchat, potom pojmenovat a číst – tak roste <strong>vnitřní sluch</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Poslechový pokus: Od volání So–Mi k celé stupnici</h3>
          <p>
            Kodály nezačíná všemi dvanácti půltóny. Výchozím bodem je nejpřirozenější interval dětských písní po celém světě: klesající malá tercie <strong>So–Mi</strong> (ve cvičeních v Lauscheru nazývaná <strong>Sol–Mi</strong>), jako hravé <em>„ku-ku!“</em>. Pak přibude <strong>La</strong>, potom <strong>Do</strong> a <strong>Re</strong> – a vznikne bezpůltónová <strong>pentatonická stupnice</strong>. Teprve když těchto pět tónů zní zcela přirozeně, vstupují do hry <strong>Fa</strong> a <strong>Ti</strong> se svým půltónovým pnutím.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (malá tercie)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonika (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ S Fa &amp; Ti (durová stupnice)</button>
          </div>
          <p>
            Nejprve si tiše zazpívej nebo zabroukej <strong>So–Mi</strong>. Potom poslouchej, jak otevřeně a klidně pentatonická stupnice působí – a jak <strong>Fa</strong> a <strong>Ti</strong> ve čtvrté ukázce najednou vnášejí silný tah směrem k Mi a Do.
          </p>
        </div>

        <h3>Čtyři nástroje, které se navzájem posilují</h3>
        <p>
          Kodály nevymyslel každou část své metody z ničeho. Spolu s maďarskými učiteli a kolegy shromáždil osvědčené postupy z celé Evropy a spojil je v ucelenou cestu od prvních písniček k jistému zpěvu z listu.
        </p>

        <h3>1. Relativní solmizace (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Myšlenka sahá od <em>Guida z Arezza</em> k anglické metodě <em>Tonic Sol-fa</em> (Sarah Gloverová a John Curwen): v relativní solmizaci je <strong>Do</strong> vždy základním tónem durové tóniny – ať je skladba v C dur, F dur nebo Es dur. Ucho se tak učí vnímat <strong>roli</strong> každého tónu v tónině místo izolovaných písmenných názvů.
        </p>
        <div class="article-highlight-box">
          <h4>Poslechové srovnání: Jiná tónina, stejné slabiky</h4>
          <p>
            Obě ukázky hrají přesně tentýž motiv <strong>Do–Mi–So–La–So–Mi–Do</strong> – nejprve s C jako Do, potom s F jako Do. Zaměř se na charakter jednotlivých stupňů stupnice spíš než na názvy not:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motiv v tónině C dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motiv v tónině F dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>A jak je to s moll?</strong> V maďarské kodályovské výuce začíná paralelní moll na slabice <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), takže slabiky zůstávají mezi paralelní dur a moll stejné. V Lauscheru používá solmizace v češtině, němčině a angličtině jako výchozí <strong>moll vycházející z Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> s ♭3, ♭6, ♭7), zatímco maďarština, japonština a korejština používají <strong>moll vycházející z La</strong>. Obě cesty cvičí týž funkční sluch.
        </p>

        <h3>2. Curwenovy ruční znaky</h3>
        <p>
          Ruční znaky, které v 19. století vytvořil John Curwen a Kodályho výuka je proslavila po celém světě, přiřazují každé slabice vlastní tvar ruky v odpovídající výšce před tělem. Melodické napětí tak doslova vidíš a cítíš: u <strong>Fa</strong> směřuje palec dolů k Mi, zatímco u <strong>Ti</strong> míří ukazováček vzhůru k vysokému Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Zavřená pěst ve výšce pasu – klidná kotva</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Plochá ruka šikmo vzhůru – lehký vzlet</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vodorovná plochá ruka – vřelá a vyrovnaná</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Palec ukazuje dolů – zřetelný tah k Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Dlaň obrácená k tělu – otevřená a jasná</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Měkce klenutá ruka – jemná a vznášivá</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Ukazováček směřuje vzhůru – vede k vysokému Do</span>
          </div>
        </div>

        <h3>3. Rytmické slabiky (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Rytmické slabiky, převzaté z francouzského systému Aimého Parise a Émila Chevého, umožňují vyslovovat rytmy nahlas dřív, než začneš počítat zlomky. Každá délka má v ústech svůj vlastní pocit – v maďarských třídách se čtvrťová nota říká <em>tá</em>, půlová se protáhne (<em>ta-a</em>) a pomlka se prožije tichým <em>š</em> nebo rozevřením dlaní.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Čtvrťová nota (1 doba)</strong>
              <span>Jeden klidný, rovnoměrný krok přesně na puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (čtvrťová)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Dvě osminové noty (2 na dobu)</strong>
              <span>Dvě svižné, stejnoměrné slabiky v rámci jedné doby.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (osminové)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Čtyři šestnáctinové noty (4 na dobu)</strong>
              <span>Čtyři rychlé, rovnoměrné slabiky na jeden základní puls.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (šestnáctinové)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Spojený vzor: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Říkej slabiky nahlas dvakrát do stálého pulsu.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Přehrát vzor</button>
          </div>
        </div>

        <h3>4. Nejprve prožitek, potom notový zápis</h3>
        <p>
          Jádro Kodályho pedagogiky stojí na jasném tříkrokovém postupu:
        </p>
        <ul class="article-steps-list">
          <li><strong>Příprava:</strong> Nový hudební prvek zpíváš, tleskáš a slyšíš v jednoduchých písních dávno předtím, než ho pojmenuješ.</li>
          <li><strong>Uvědomění:</strong> Jakmile tvé ucho zvuk už bezpečně zná, dostane své jméno, ruční znak a psanou značku.</li>
          <li><strong>Procvičování:</strong> Vzor poznáváš, čteš a zpíváš v nových melodiích – často nejprve ve zkrácené <strong>tyčinkové notaci</strong> (nožičky not pro rytmus a pod nimi jen počáteční písmena slabik <code>d r m s l</code>) jako mostu k plné pětilinkové notové osnově.</li>
        </ul>

        <h3>Lidové písně a cíl: vnitřní sluch</h3>
        <p>
          Společně s <strong>Bélou Bartókem</strong> nasbíral Kodály tisíce lidových písní. Věřil, že prosté melodie formované po generace tvoří hudební „mateřštinu“ – nejpřirozenější základ pro sborový zpěv, umělou hudbu a vícehlas. Jeho dvojhlasá pěvecká cvičení bez doprovodu navíc cvičí čistou, soustředěnou intonaci bez opory o klavír.
        </p>
        <p>
          Každý krok slouží jedinému cíli: <strong>vnitřnímu sluchu</strong>. Podíváš se na zapsanou frázi a slyšíš ji v duchu – a když slyšíš hudbu, její stupně a rytmy před tebou okamžitě dostávají jasný tvar.
        </p>

        <h3>Jak využít Kodályho přístup v Lauscheru</h3>
        <ul class="article-steps-list">
          <li><strong>Solmizace a Zpívání stupňů:</strong> Hledaný tón si nejprve tiše zabroukej na jeho slabiku, než klepneš na odpověď.</li>
          <li><strong>Rytmické kolo s Kodályho slabikami:</strong> Otevři <strong>Rytmus a takty</strong>, přepni <strong>Rytmické kolo</strong> na <strong>Kodály</strong> a odříkávej <em>Ta</em>, <em>Ti-ti</em> i všech devět figur do stejného pulsu.</li>
          <li><strong>Zpívej krátké fráze vcelku:</strong> V melodických a rytmických cvičeních vnímej krátký obrat jako celek – nejprve si ho v duchu zazpívej nebo vytleskej, pak teprve zadávej noty.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Otevřít přehled Solmizace →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Přejít na Rytmické kolo (Kodályho slabiky) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_CS = {"2,1":"<strong>Oktáva (2 : 1):</strong> Na 2 dlouhé zelené vlny připadají přesně <strong>4 poloviční oranžové vlny</strong>. Ve 3. stopě se celý obraz u každé přerušované čáry přesně opakuje – proto oba tóny skoro splynou v jeden.","3,2":"<strong>Čistá kvinta (3 : 2):</strong> Zatímco základní tón udělá 2 dlouhé zelené vlny, vyšší tón stihne přesně <strong>3 oranžové vlny</strong>. Na začátku a po každém bloku dvou vln se čistě setkají – stabilně, otevřeně a plně síly.","4,3":"<strong>Čistá kvarta (4 : 3):</strong> 3 zelené vlny se přesně setkají se 4 oranžovými. Potom celý vzorec úplně souběžně začíná znovu.","5,4":"<strong>Velká tercie (5 : 4):</strong> 4 zelené na 5 oranžových vln. Ve 3. stopě vzniká měkká, kulatá smíšená vlna – přesně to je teplý zvuk našich durových akordů.","6,5":"<strong>Malá tercie (6 : 5):</strong> 5 zelených na 6 oranžových vln: vlny jsou o něco hustší než u velké tercie – právě tento jemný pohyb dává moll jeho procítěnou barvu.","5,3":"<strong>Velká sexta (5 : 3):</strong> Poměr 1,67 : 1 – obrat malé tercie. Zní široce, zpěvně a příjemně uspořádaně.","45,32":"<strong>Tritón (45 : 32):</strong> Oranžové hřebeny skoro nikde nezapadnou do mřížky zelené vlny – podívej se na 3. stopu: zubatá, neklidně se převracející vlna plná napětí.","16,15":"<strong>Malá sekunda (16 : 15):</strong> Obě vlny jsou skoro stejně rychlé, ale kousek po kousku se rozcházejí – tím ve 3. stopě vznikají tlustá a tenká „břicha“ (rázy)."};
const PHYSICS_OVERTONES_CS = [{"num":1,"note":"C2","ratio":"1× · Základní tón","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Oktáva","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Kvinta","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2. okt.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Velká t.","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Kvinta","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7× · Přir. 7","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3. okt.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Sekunda","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Velká t.","freq":654.1,"special":false},{"num":11,"note":"~F5/F♯5*","ratio":"11× · Alpské fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Kvinta","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_CS = {"cadence":{"tagClass":"tag-sage","tag":"Návod • Kadence","title":"Jak funguje trénink kadencí","lead":"Místo hádání jednotlivých akordů tu slyšíš celé čtyřtaktové akordové postupy v souvislosti – v <strong>dur</strong> i v <strong>moll</strong> – a určuješ hledaný stupeň u otazníku. K tomu patří druhy závěrů, modulace, jazzové spoje a diktáty.","sections":"\n      <h3>Najít chybějící akord (dur a moll)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • Hledá se poslední akord</h5>\n          <p>Takty 1–3 jsou vidět a upevňují durovou tóninu. Slyšíš všechny čtyři takty a určíš chybějící akord pro <strong>takt 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • Náhodný takt (1–4)</h5>\n          <p>Otazník se náhodně přesouvá na takt 1, 2, 3 nebo 4. I když se hledá takt 1, vždycky zůstane viditelná jedna tónika (<strong>I</strong>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Moll • Hledá se poslední akord</h5>\n          <p>Stejné poslechové úlohy ve skutečných mollových tóninách (např. <code>i–iv–V</code>): poslechni si tři takty kontextu a zvol chybějící mollovou funkci v <strong>taktu 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Moll • Náhodný takt (1–4)</h5>\n          <p>Otazník je někde v taktech 1–4; pro jistou orientaci zůstává v zápisu vždy aspoň jedna viditelná mollová tónika (<strong>i</strong>).</p>\n        </div>\n      </div>\n\n      <h3>Úrovně obtížnosti (dur a moll)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1 – Základ (I–V / i–V):</strong> Čtyři základní pilíře: v dur <code>I, IV, V, vi</code>, v moll <code>i, iv, V, VI</code>.</li>\n        <li><strong>Úroveň 2 – Diatonické (ii–vi / ii°–VII):</strong> Další akordy tóniny (v dur včetně <code>ii</code> a <code>iii</code>; v moll včetně <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Úroveň 3 – Rozšířené (V/V / N6):</strong> Vedle <code>V7</code> a mimotonální dominanty <code>V/V</code> se v moll objeví neapolský sextakord <code>N6</code>.</li>\n        <li><strong>Úroveň 4 – Jazz a tritón (♭II7 / iiø7):</strong> Plný rozsah až po tritónovou substituci <code>♭II7</code> a mollové <code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Úroveň 5 – Obraty (I⁶, I⁶₄–V, V⁶₅ …):</strong> Určit akord <em>i</em> obrat: sextakordy (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintsextakordy (<code>ii⁶₅</code>, <code>V⁶₅</code>) a průtažný kvartsextakord <code>I⁶₄</code> před dominantou – ve čtyřhlasé sazbě s vedeným basem (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Poznávání druhů závěrů</h3>\n      <p>Tady jsou zakryté takty 3 a 4. Určuješ, <strong>jak fráze končí</strong>. <strong>Autentický závěr</strong> (<code>V → I</code>, doma), <strong>poloviční závěr</strong> (<code>… → V</code>, otevřený), <strong>klamný závěr</strong> (<code>V → vi</code> nebo <code>V → VI</code>, překvapivý) a <strong>plagální závěr</strong> (<code>IV → I</code> nebo <code>iv → i</code>, jako „amen“). Úroveň 1 začíná autentickým a polovičním závěrem, úroveň 4 míchá všechny čtyři s obraty a průtažným kvartsextakordem. V moll zní vždy durová dominanta s citlivým tónem.</p>\n\n      <h3>Poznávání modulací</h3>\n      <p>Čtyři akordy upevní výchozí tóninu. Další čtyři vedou do nové tóniny. Z C dur vede dominanta do G dur, subdominanta do F dur a paralelní tónina do a moll. Z a moll jsou cílem e moll, d moll a C dur. Poslední dva akordy novou tóniku potvrdí.</p>\n\n      <h3>Další cvičení</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Závěr a akordy:</strong> Po tónice slyšíš závěr. Urči nejdřív druh závěru, potom akordy.</li>\n        <li><strong>Který akord se hodí?</strong> Poslechni si krátkou melodii a ke každému taktu zvol akord. „Přehrát“ zahraje i tvoje akordy. Často se jich hodí víc a po kontrole si můžeš poslechnout jiný doprovod.</li>\n        <li><strong>Jazzové spoje:</strong> Poslechni si tóniku a potom postup. Doplň chybějící akordy, od <code>ii–V–I</code> až po tritónovou substituci.</li>\n        <li><strong>Diktát akordových postupů:</strong> Zapisuj čtyřhlasé akordové postupy. Na začátku stačí značky, později přibude obrat, bas a vrchní hlas.</li>\n      </ul>\n\n      <h3>Stupně, nebo funkce?</h3>\n      <p>Nad výběrem úrovní (nebo v nastavení v části „Označení akordů“) přepínáš mezi římskými stupni (<code>I – IV – V</code>) a funkčními značkami (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, v moll <code>t – s – D</code>). Číslo dole udává basový tón (<code>T₃</code> = tercie v base). Tvůj postup přitom zůstává stejný.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ovládání, Jen poslech a zkouška</h4>\n        <p>Nahoře v poli úlohy zvolíš <strong>tóninu</strong> a <strong>tempo (BPM)</strong>. Dole ti dají přímou oporu <strong>Tónika (I)</strong> / <strong>Tónika (i)</strong> a <strong>Akord ještě jednou</strong>; vlevo zapíná <strong>tlačítko Smyčka</strong> nekonečné opakování, vpravo <strong>Jen poslech</strong> automatický průchod. Po omylu si pomocí <strong>Tvoje volba</strong> a <strong>Hledá se</strong> porovnáš oba akordy a <strong>Poslechnout basový tón</strong> zahraje jen bas. Ve <strong>zkoušce kategorie</strong> máš na každou otázku jeden pokus.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Návod • Intervaly","title":"Jak funguje trénink intervalů","lead":"Tady si brousíš sluch na jednotlivé vzdálenosti mezi dvěma tóny – nahoru, dolů, současně i nad drženým smyčcovým podkladem. Melodické intervaly začínají nejdřív vždy na C, s trochou cviku se výchozí tón mění. Nad podkladem se mění v každé úloze, vždy v dobře slyšitelné střední poloze. (Pro celé akordy a obraty je tu samostatná část <strong>Akordy</strong>!)","sections":"\n      <h3>Poslouchat intervaly</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodické intervaly (vzestupně)</h5>\n          <p>Dva tóny zazní po sobě směrem nahoru: takt 1 ukazuje výchozí tón (poloha <code>F3–E4</code>), takt 2 se ptá na skok nahoru k vyššímu cílovému tónu.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodické intervaly (sestupně)</h5>\n          <p>Dva tóny zazní po sobě směrem dolů: takt 1 začíná na vyšším výchozím tónu (poloha <code>Fis4–F5</code>), takt 2 se ptá na vzdálenost dolů – klasická poslechová výzva! Měří se od horního tónu. Dur a moll tu označují velikost intervalů, ne tóninu: velkou tercii pod C leží As.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmonické intervaly</h5>\n          <p>Oba tóny znějí současně jako dvojzvuk. Všímáš si splynutí nebo tření – po správné odpovědi se nahoře ukážou oba tóny (např. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervaly nad drženým základním tónem (smyčce ➔ klavír)</h5>\n          <p>Teplý <strong>smyčcový podklad</strong> rozprostře základní tón jako zvukový koberec. Po krátké prodlevě zahraje nad ním <strong>klavír</strong> hledaný tón – dvěma ovladači <strong>Držený základní tón</strong> (výchozí hodnota 50 %) a <strong>Interval</strong> můžeš kdykoli upravit poměr hlasitostí.</p>\n        </div>\n      </div>\n\n      <h3>Další cvičení</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonace:</strong> Nad drženým tónem zazní druhý. Je moc nízko, čistě, nebo moc vysoko?</li>\n        <li><strong>Čtení intervalů:</strong> V notové osnově jsou dvě noty. Zvol správný interval.</li>\n        <li><strong>Zpívání intervalů:</strong> Zazní výchozí tón a ty zazpíváš zobrazený interval. Lauscher poslouchá přes mikrofon.</li>\n        <li><strong>Hraní intervalů:</strong> Zahraj zobrazený interval na svých klávesách nebo na klaviatuře na obrazovce.</li>\n      </ul>\n\n      <h3>Stavba úrovní: dur, moll, rozsah, chromaticky a volný výběr</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Začátečníci (úroveň 1 v dur / moll 1):</strong> Čtyři výrazné opěrné body kvintakordu (vzestupně, sestupně, současně nebo nad podkladem): prima (<code>č1</code>), velká tercie (<code>v3</code> v dur), případně malá tercie (<code>m3</code> v moll), čistá kvinta (<code>č5</code>) a oktáva (<code>č8</code>).</li>\n        <li><strong>Spodní polovina 1–4 (úroveň 2 v dur / moll 2):</strong> Spodní tetrachord se 4 intervaly: prima (<code>č1</code>), velká sekunda (<code>v2</code>), velká nebo malá tercie (<code>v3</code> / <code>m3</code>) a čistá kvarta (<code>č4</code>).</li>\n        <li><strong>Horní polovina 5–8 (úroveň 3 v dur / moll 3):</strong> Horní tetrachord se 4 intervaly: čistá kvinta (<code>č5</code>), velká nebo malá sexta (<code>v6</code> / <code>m6</code>), velká nebo malá septima (<code>v7</code> / <code>m7</code>) a oktáva (<code>č8</code>).</li>\n        <li><strong>Všechny intervaly 1–8 (úroveň 4 v dur / moll 4):</strong> Všech 8 diatonických intervalů od výchozího tónu po oktávu v dur nebo v přirozené moll.</li>\n        <li><strong>Podle rozsahu:</strong> Pevný výběr bez primy, jako v mnoha zkouškách: nejdřív po kvintu, potom po oktávu, nakonec s tritónem.</li>\n        <li><strong>Úroveň 5 – Chromaticky:</strong> Všech 15 intervalů od primy po velkou nonu (<code>v9</code>) včetně všech malých a velkých intervalů a tritónu (<code>TT</code>).</li>\n        <li><strong>Volná tónina a mody (vlastní trénink intervalů):</strong> Zvol pevný <strong>základní tón</strong> (<code>C</code> až <code>H</code>) nebo <strong>Náhodně</strong>, <strong>stupnici nebo církevní modus</strong> (<em>dur/jónský</em>, <em>přirozená/harmonická/melodická moll</em>, <em>dórský</em>, <em>frygický</em>, <em>lydický</em>, <em>mixolydický</em>, <em>lokrický</em>, <em>chromatická</em>), <strong>rozsah</strong> (<em>Začátečníci</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>), nebo si sestav 2 až 8 vlastních intervalů – od primy po velkou decimu (<code>v10</code>). Základní tón, stupnici i rozsah můžeš měnit i přímo ve cvičení přes štítek vpravo nahoře.</li>\n      </ul>\n\n      <h3>Jak fungují zkratky intervalů</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Písmeno = druh (čistý, velký, malý), číslo = počet stupňů (<code>1</code>–<code>9</code>):</strong> Číslo počítá názvy not od počátečního po cílový tón (např. <code>1</code> = prima, <code>2</code> = sekunda, <code>3</code> = tercie, … až <code>9</code> = nona). Písmeno prozradí přesnou velikost v půltónech.</li>\n        <li><strong><code>č</code> (mezinárodně <code>P</code>) = čistá (angl. <em>perfect</em>):</strong> Platí pro primu (<code>č1</code>), kvartu (<code>č4</code>), kvintu (<code>č5</code>) a oktávu (<code>č8</code>). Tyto intervaly nemají „velkou“ a „malou“ podobu – akusticky splývají obzvlášť stabilně a jasně.</li>\n        <li><strong><code>v</code> a <code>m</code> (česky) nebo <code>M</code> a <code>m</code> (mezinárodně):</strong> Používají se u sekundy (<code>2</code>), tercie (<code>3</code>), sexty (<code>6</code>), septimy (<code>7</code>) a nony (<code>9</code>):<br> – <strong><code>v</code></strong> (<em>velká</em>), mezinárodně <strong>velké <code>M</code></strong> (<em>major</em>), označuje větší, světlejší podobu (např. <code>v3</code> / <code>M3</code> = velká tercie, 4 půltóny).<br> – <strong><code>m</code></strong> (<em>malá</em>), mezinárodně <strong>malé <code>m</code></strong> (<em>minor</em>), je přesně o <strong>1 půltón užší</strong> a zní měkčeji nebo napjatěji (např. <code>m3</code> / <code>m3</code> = malá tercie, 3 půltóny). V mezinárodním zápisu pozorně rozlišuj malé <code>m</code> a velké <code>M</code>!</li>\n        <li><strong><code>TT</code> = tritón:</strong> Charakteristický skok o 6 půltónů přesně mezi kvartou (<code>č4</code>) a kvintou (<code>č5</code>).</li>\n      </ul>\n      <p><em>Změnit zápis:</em> V <strong>Nastavení aplikace → Hudební zápis → Zkratky intervalů</strong> můžeš kdykoli volit mezi <strong>České (č / v / m)</strong> a <strong>Mezinárodní (P / M / m)</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Zpívání, porovnávání a zkouška</h4>\n        <p>Štítek <strong>Zpívat si k tomu</strong> nahoře (volitelně s pauzou na broukání) pomůže tvému hlasu vzdálenost procítit. Dole zahraje <strong>Výchozí tón</strong> kdykoli počáteční tón; po omylu zahrají <strong>Tvoje volba</strong> a <strong>Hledá se</strong> oba intervaly přesně od tohoto výchozího tónu a stejným směrem. <strong>Smyčka</strong> opakuje úlohu donekonečna (<strong>Automaticky dál</strong> v nastavení přejde po správné odpovědi rovnou na další), s <strong>Jen poslech</strong> běží kolo samo i s řešením – a <strong>zkouška kategorie</strong> existuje pro dur, moll, obojí dohromady, chromaticky, podle rozsahu i pro tvou volnou tóninu.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Návod • Akordy","title":"Jak funguje trénink akordů","lead":"Trénuj barvy akordů jak rozložené v arpeggiu (nahoru i dolů), tak v plném souzvuku – a uč se cíleně slyšet, který akordický tón leží úplně dole v base.","sections":"\n      <h3>Cvičení</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akordové arpeggio (vzestupně ↗)</h5>\n          <p>Akordické tóny zazní po sobě zdola nahoru. Tercie, kvinty a septimy tak uslyšíš křišťálově jasně – po správné odpovědi aplikace akord krátce shrne do plného souzvuku.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akordové arpeggio (sestupně ↘)</h5>\n          <p>Akord se rozvine shora dolů. Ideální pro jisté rozpoznání stavby akordu i proti navyklému směru – po vyřešení zazní celý akord současně.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akordy (současně)</h5>\n          <p>Tři až pět tónů zní současně v plném souzvuku. Všímáš si celkového charakteru – po správné odpovědi arpeggio všechny tóny čistě rozloží (např. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Obraty akordů</h5>\n          <p>Poznej, který akordický tón leží úplně dole v base: <code>Bas: 1</code> (základní tvar), <code>Bas: 3</code> (1. obrat), <code>Bas: 5</code> (2. obrat) nebo <code>Bas: 7</code> (3. obrat). Basový tón přitom zůstává vždy ve střední poloze, aby rozhodovala barva, a ne absolutní výška.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Druh akordu + obrat</h5>\n          <p>Urči obojí najednou: klepni na druh akordu a na obrat v libovolném pořadí – hodnotí se, jakmile je zvoleno obojí. Nemožné dvojice jako kvintakord + 3. obrat jsou zablokované; po chybě zůstane správná část vybraná.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazzové voicingy</h5>\n          <p>Poslouchej tercii, septimu a tenze v různých polohách a urči druh akordu.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Hraní akordů</h5>\n          <p>Zahraj zobrazený akord na svých klávesách nebo na klaviatuře na obrazovce, později i s obraty a septakordy.</p>\n        </div>\n      </div>\n\n      <h3>Úrovně obtížnosti: druhy akordů</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Začátek – dur, nebo moll:</strong> Jen tyto dvě barvy, světlá, nebo měkká. Ideální, než přibude zmenšený a zvětšený kvintakord.</li>\n        <li><strong>Úroveň 1 – Jednoduché kvintakordy:</strong> Čtyři základní barvy: durový (<code>maj</code>), mollový (<code>m</code>), zmenšený (<code>dim</code>) a zvětšený (<code>aug</code>).</li>\n        <li><strong>Úroveň 2 – 7 a sus:</strong> Navíc kvartový průtah (<code>sus4</code>), dominantní septakord (<code>7</code>), velký durový septakord (<code>maj7</code>) a malý mollový septakord (<code>m7</code>).</li>\n        <li><strong>Úroveň 3 – Rozšířené septakordy:</strong> Se <code>sus2</code>, zmenšeně malým (<code>m7♭5</code>), zmenšeným (<code>°7</code>) a velkým mollovým septakordem (<code>m(maj7)</code>).</li>\n        <li><strong>Úroveň 4 – Jazz a tenze:</strong> Všech 15 druhů akordů až po barevná jazzová napětí jako <code>maj9</code>, <code>7♭9</code> a <code>7♯9</code>.</li>\n        <li><strong>Úroveň 5 – Čtyřhlasně jako u zkoušky:</strong> Durový, mollový, zvětšený, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> a dur i moll s přidanou velkou sextou (<code>6</code>, <code>m6</code>, sixte ajoutée) – v základním tvaru, čtyřhlasně v úzké harmonii mezi g a c³.</li>\n      </ul>\n\n      <h3>Úrovně obtížnosti: obraty akordů</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1 – Durový kvintakord (3):</strong> Základní tvar (<code>Bas: 1</code>), sextakord / 1. obrat (<code>Bas: 3</code>) a kvartsextakord / 2. obrat (<code>Bas: 5</code>).</li>\n        <li><strong>Úroveň 2 – Dur a moll (3):</strong> Všechny tři tvary se světlými durovými i měkkými mollovými kvintakordy.</li>\n        <li><strong>Úroveň 3 – Septakordy (4):</strong> Čtyřhlasé septakordy (<code>7</code>, <code>maj7</code>, <code>m7</code>) včetně 3. obratu se septimou v base (<code>Bas: 7</code>).</li>\n        <li><strong>Úroveň 4 – Dur, moll a zmenšený (3):</strong> Teď i zmenšený kvintakord. Zvětšený schválně chybí: jeho obraty znějí jako jiné zvětšené kvintakordy v základním tvaru.</li>\n        <li><strong>Úroveň 5 – Čtyřhlasně, úzká harmonie:</strong> Bas a tři horní hlasy v rámci jedné oktávy; zdvojuje se basový tón.</li>\n        <li><strong>Úroveň 6 – Čtyřhlasně, široká harmonie:</strong> Horní hlasy jsou rozložené přes víc než oktávu – jako ve sborové sazbě.</li>\n      </ul>\n\n      <h3>Úrovně obtížnosti: druh akordu + obrat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1 – Kvintakordy:</strong> Durový, mollový a zmenšený v základním tvaru, 1. nebo 2. obratu.</li>\n        <li><strong>Úroveň 2 – Kvintakordy čtyřhlasně:</strong> Tytéž akordy v úzké a široké harmonii.</li>\n        <li><strong>Úroveň 3 – Septakordy:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> a <code>ø7</code> včetně 3. obratu.</li>\n        <li><strong>Úroveň 4 – Kvintakordy a septakordy:</strong> Všech sedm druhů akordů dohromady, v úzké a široké harmonii.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tipy pro tvé cvičné kolo</h4>\n        <p>Tlačítko <strong>Základní tón</strong> zahraje kdykoli základní tón aktuální úlohy; po neúspěšném pokusu uslyšíš přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> oba akordy od stejného základního tónu a u obratů <strong>Poslechnout basový tón</strong> navíc oddělí nejhlubší hlas. Využij také <strong>Smyčku</strong>, <strong>Jen poslech</strong> a <strong>zkoušku kategorie</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Návod • Melodie","title":"Jak funguje trénink melodií","lead":"Tady spojuješ svůj sluch ze solmizace se skutečným citem pro takt přímo v notové osnově: po krátké kadenci a jednom taktu odpočítání slyšíš frázi a řešíš ji tón po tónu. K tomu patří cvičení na porovnávání, rozlišování jednotlivých hlasů a zpěv.","sections":"\n      <h3>Řešit melodie podle sluchu</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadence, odpočítání a skutečná notová osnova:</strong> Referenční kadence (v dur <code>I – vi – IV – V</code>, v moll <code>i – VI – iv – V</code>) naladí tvé ucho na tóninu. Po 1 taktu odpočítání zazní krátká fráze, zapsaná v notové osnově s 5 linkami.</li>\n        <li><strong>2. Volitelné styly melodie:</strong> Na stránce výběru volíš mezi <strong>Rytmická melodie</strong> (délky not už jsou v osnově, soustředíš se na výšku), <strong>Kombinovaný diktát</strong> (výšku na klaviatuře <em>i</em> délku noty <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> pod ní řešíš v libovolném pořadí) a <strong>Rovnoměrně (základ)</strong> (klidné půlové noty pro začátek).</li>\n        <li><strong>3. Krok za krokem v notách:</strong> Jakmile je nota úplně vyřešená, objeví se pod osnovou její <strong>solmizační slabika</strong> (nebo číslo stupně <code>1–7</code>) a pozornost se přesune na další otazník.</li>\n        <li><strong>4. Opakovat a klepat na jednotlivé tóny:</strong> Tlačítkem <strong>▶ Přehrát</strong> si celou frázi znovu poslechneš bez ztráty postupu. <strong>Tón znovu</strong> (nebo klepnutí na už vyřešenou či aktivní notu v osnově) zahraje jen tento tón s krátkým pulsem předem.</li>\n      </ul>\n\n      <h3>Úrovně, tóniny a ovládání</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1 – Do–Fa:</strong> Krátké fráze ze spodního tetrachordu (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Úroveň 2 – Sol–Do:</strong> Krátké fráze z horní části až po oktávu (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Úroveň 3 – Celá tónina:</strong> Všech sedm solmizačních stupňů (<code>Do</code> až <code>Do</code>).</li>\n        <li><strong>Úroveň 4 – Harmonická moll:</strong> Mollová stupnice se zvýšeným 7. stupněm jako citlivým tónem (<code>Ti</code>).</li>\n        <li><strong>Úrovně 5 a 6 – Dlouhé fráze:</strong> Více tónů a skoky po kvintakordu, nejdřív v dur, potom v harmonické moll.</li>\n        <li><strong>Tónina a rozsah:</strong> Nad seznamem úrovní volíš <strong>C dur / c moll</strong> nebo <strong>Náhodné tóniny</strong> a <strong>1 oktáva</strong> nebo <strong>Více oktáv</strong>. Postup se počítá pro každou kombinaci zvlášť. „Také procvičeno“ uvádí u každé úrovně další kombinace, které už znáš.</li>\n        <li><strong>Pomocníci:</strong> Nahoře ovládáš <strong>tóninu</strong>, <strong>Puls: zap./vyp.</strong> a <strong>tempo (BPM)</strong>; dole jsou <strong>Tónika (Do)</strong>, <strong>Automaticky dál</strong> (vlevo), <strong>Jen poslech</strong> a <strong>zkouška kategorie</strong>.</li>\n      </ul>\n\n      <h3>Porovnávat a popisovat melodie</h3>\n      <p><strong>Hledání chyb sluchem:</strong> Porovnej A s B. Na úrovni 3 tvoří takt vždy dvě doby. Na úrovni 5 slyšíš jen jednu verzi. Počítej noty zleva a najdi nesprávný tón.</p>\n      <p><strong>Hudební znaky:</strong> Fráze zesiluje, nebo zeslabuje? U artikulace si všímej mezer a u tempa odstupů mezi začátky tónů. Rozlišit dur a moll ti pomůže tercie nad závěrečným tónem.</p>\n\n      <h3>Vícehlas, jazz a zpěv</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Rozlišuj hlasy:</strong> Několik hlasů zní společně. Zvol zápis hlasu, na který se úloha ptá.</li>\n        <li><strong>Dvě poslechové otázky:</strong> Poslechni si frázi a odpověz na obě otázky, než si odpovědi zkontroluješ.</li>\n        <li><strong>Jazzové fráze:</strong> Krátké jazzové motivy, od poznávání přes doplňování až po swingový diktát.</li>\n        <li><strong>Zazpívat jeden hlas:</strong> Poslechni si několik hlasů a potom zazpívej jen ten hledaný. Počítá se pouze sled tónů.</li>\n        <li><strong>Zpívání melodií:</strong> Lauscher předehraje krátkou melodii a ty ji zazpíváš. Přes mikrofon dostaneš zpětnou vazbu ke každému tónu.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Návod • Solmizace","title":"Jak funguje trénink solmizace","lead":"Solmizace školí relativní sluch v dur i moll: učíš se poznat každý stupeň (Do–Ti, případně Do–Re–Me–Fa–Sol–Le–Te nebo čísla stupňů) podle jeho typického napětí a tahu k rozvodu v dané tónině.","sections":"\n      <h3>Průběh každé úlohy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadence pro kontext:</strong> Na začátku zazní ve zvoleném tempu referenční kadence – v dur <code>I – vi – IV – V</code>, v moll <code>i – VI – iv – V</code> –, aby se tvůj sluch v tónině jistě usadil.</li>\n        <li><strong>2. Hledaný tón:</strong> Po zřetelné pauze uslyšíš přesně jeden stupeň z aktivního tónového prostoru.</li>\n        <li><strong>3. Odpověď na klaviatuře:</strong> Popisky mají jen aktivní tóny daného cvičení (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> nebo volitelně <em>čísla stupňů</em>), na každém kraji je jedna okrajová klávesa; neaktivní klávesy jsou ztmavené.</li>\n        <li><strong>4. Zpětná vazba a rozvod:</strong> Nesprávná klávesa se potichu označí jako chybná, aby tvá představa tónu zůstala stabilní. Správná klávesa se rozsvítí a automaticky zahraje rozvod zpátky do tóniky (<code>Do–Fa</code> dolů, <code>Sol–Ti/Te</code> nahoru).</li>\n      </ul>\n\n      <h3>Zpívání stupňů</h3>\n      <p>Tady zpíváš ty: po kadenci se objeví stupeň a ty ho trefíš hlasem. Lauscher poslouchá přes mikrofon.</p>\n\n      <h3>Dur, moll a vlastní tónina (stavba úrovní)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úrovně 1 a 2 – Poloviny stupnice (po 4 tónech):</strong> Pozvolný začátek jen se 4 aktivními klávesami: nejdřív spodní polovina <code>Do–Fa</code>, potom horní polovina <code>Sol–Do</code> v pevné základní tónině (<code>C dur</code> nebo <code>c moll</code>).</li>\n        <li><strong>Úrovně 3 a 4 – Celá stupnice (1 oktáva):</strong> Všech 7 stupňů v <code>C dur</code> / <code>c moll</code> (úroveň 3) nebo v jiné, náhodně určené tónině pro celé cvičení (úroveň 4).</li>\n        <li><strong>Úrovně 5 a 6 – Více oktáv:</strong> Cílový tón skáče i do nižších nebo vyšších oktáv – pevně v <code>C dur</code> / <code>c moll</code> (úroveň 5) nebo v jedné pevné náhodné tónině (úroveň 6).</li>\n        <li><strong>Úrovně 7 a 8 – Změna tóniny:</strong> Po každé správné odpovědi se tónina změní – nejdřív v rámci jedné oktávy (úroveň 7), potom přes více oktáv (úroveň 8).</li>\n        <li><strong>Kompletně v dur i moll:</strong> Všechny úrovně jsou k dispozici zrcadlově pro dur i přirozenou moll.</li>\n        <li><strong>Vlastní tónina (dur a moll):</strong> Tónorod (dur/moll), libovolnou tóninu (všech 12 nebo náhodně), tónový prostor (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Celá tónina</code>) i polohu oktávy zvolíš volně – před začátkem nebo kdykoli přímo přes štítek vpravo nahoře ve cvičení.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Pomůcky, zpěv, zápis a zkouška</h4>\n        <p>Nahoře tě <strong>Zpívat si k tomu</strong> (volitelně s pauzou na broukání) zve k dozpívání zpátky na Do; vpravo vedle upravíš <strong>tempo (BPM)</strong>. Nad klaviaturou je <strong>tlačítko tóniny</strong> (zahraje durový nebo mollový akord tóniky), <strong>Tónika (Do)</strong> a <strong>Tón znovu</strong>. Dole opakuje <strong>tlačítko Smyčka</strong> cílový tón každé 3 sekundy, <strong>Jen poslech</strong> úlohu automaticky vyřeší i s rozvodem. Mezi <strong>slabikami</strong> a <strong>čísly stupňů</strong> (<code>1–7</code>, případně <code>♭3, ♭6, ♭7</code>) a také <strong>Automaticky dál</strong> přepínáš v <strong>nastavení aplikace</strong> – a <strong>zkouška kategorie</strong> prověří dur, moll, poloviny, střídání dur a moll i tvou vlastní tóninu.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Návod • Rytmus","title":"Jak funguje trénink rytmu","lead":"Trénuj puls a cit pro takt, rytmický diktát, vyťukávání podle sluchu i z listu a načasování groovu – přehledně zapsané na jedné lince a s nastavitelným tempem (BPM).","sections":"\n      <h3>Přehled cvičení</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poznávání druhu taktu a metra:</strong> Poslechni si dva takty perkusí (s přízvučnou <code>1</code>) a rozliš <code>4/4</code> a <code>3/4</code> (úroveň 1), <code>2/4</code> a <code>6/8</code> (úroveň 2) a liché takty <code>5/4</code> a <code>7/8</code> (úroveň 3). Dole ti <strong>Čtvrťový puls</strong> kdykoli dá základní metrum.</li>\n        <li><strong>Rytmický diktát:</strong> Po 1 taktu odpočítání zazní rytmus na claves. Do úrovně 4 řešíš vzorec dobu po době, od čtvrťových a osminových not s pomlkami přes offbeaty a trioly až po šestnáctiny a synkopy. Od úrovně 5 slyšíš několik taktů a pro každý volíš správný zápis. Pomohou <strong>Metronom (1–4)</strong>, <strong>Dobu ještě jednou</strong> nebo <strong>Takt ještě jednou</strong> a <strong>Automaticky dál</strong>.</li>\n        <li><strong>Puls a ozvěna:</strong> Ťukej v pulsu, dokud se nezaplní všechna políčka. Později k tomu určíš druh taktu nebo vyťukáš dva takty po vzoru.</li>\n        <li><strong>Vyťukávání rytmu:</strong> Uslyšíš odpočítání a předlohu a vyťukáš rytmus na <strong>podložce</strong> (nebo <code>mezerníkem</code>). <strong>Klik: zap./vyp.</strong> a <strong>Předehrát</strong> ti pomohou, na úrovni 4 (<em>Naslepo</em>) klik během tvého kola utichne.</li>\n        <li><strong>Vyťukávání rytmu z listu:</strong> Tady se nic nepředehrává. Rytmus čteš přímo z not a po 1 taktu odpočítání ho vyťukáš s metronomem (úroveň 4: <em>Bez metronomu</em>).</li>\n        <li><strong>Časová osa:</strong> Po vyťukávání podle sluchu i z listu vidíš u každého úderu, jestli byl <code>přesně</code>, <code>těsně</code>, <code>chybí</code>, nebo je <code>navíc</code>.</li>\n        <li><strong>Groove, akcenty a mikrotiming:</strong> Úroveň 1 rozlišuje <em>styly groovu</em> (pochod, backbeat, synkopa, swing, 3 proti 2), úroveň 2 hledá <em>offbeatový akcent</em> cowbellu (<code>1</code>–<code>4 a</code>), úroveň 3 trénuje <em>mikrotiming (±55 ms)</em> a úroveň 4 <em>profi timing (±28 ms)</em> (moc brzy, přesně „in the pocket“, nebo laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tipy ke cvičení a zkouška kategorie</h4>\n        <p>S <strong>podložkou</strong> začni se zapnutým <strong>klikem</strong> na 80–95 BPM a podle potřeby zapni vlevo dole <strong>Automaticky dál</strong>. Až bude tvůj vnitřní puls sedět, vyzkoušej se <strong>naslepo</strong>, při <strong>vyťukávání z listu bez metronomu</strong>, v <strong>režimu Jen poslech</strong> nebo ve <strong>zkoušce kategorie</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Návod • Produkce a mix","title":"Jak funguje trénink produkce a mixu","lead":"Trénuj své studiové ucho od základů až po mix kapely: čisté sinusové tóny a EQ v růžovém šumu, stereo obraz, zesílení a zeslabení EQ, vyvážení hlasitostí, hloubka dozvuku a komprese ve skutečných vícestopých groovech.","sections":"\n      <h3>Cvičení</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poznávání frekvencí (sinusový tón):</strong> Poslechni si vyrovnaný sinusový tón mezi subbasem (<code>63 Hz</code>) a vzdušnými výškami (<code>12 kHz</code>) v <strong>5 pásmech</strong>, <strong>8 oktávových pásmech</strong> nebo <strong>12 pásmech</strong> a zařaď ho. Pomocí <strong>„Ref: 1 kHz“</strong> si ucho kdykoli znovu zkalibruješ.</li>\n        <li><strong>Zesílení EQ v růžovém šumu:</strong> Ve <strong>volném tréninku</strong> začne nepřetržitý růžový šum hned <strong>se zesíleným hledaným pásmem</strong> (úroveň 1: široký EQ <code>+10 dB / Q 1,6</code>, úroveň 2: oktávový EQ <code>+8,5 dB / Q 2,6</code>, úroveň 3: chirurgický <code>+7 dB / Q 4,2</code>). Horní kartou <strong>Neutrálně</strong> nebo tlačítkem <strong>„Poslechnout neutrálně“</strong> kdykoli přepneš na neutrální šum. V režimu <strong>Jen poslech</strong> zahraje aplikace nejdřív krátce neutrální šum, potom déle <em>zesílení EQ</em> a po krátké pauze na rozmyšlenou automaticky ukáže pásmo.</li>\n        <li><strong>Stereo obraz a panorama:</strong> Poslouchej krátká vícestopá aranžmá kapely (např. <em>soul-funk, akustický pop, jazz-bossa, komorní pop</em>) a najdi hledaný nástroj mezi levou a pravou stranou: <strong>úroveň 1</strong> má <strong>5 zón</strong> (<code>L 100 %</code> až <code>P 100 %</code>), <strong>úroveň 2</strong> zjemňuje na <strong>7 odstínů</strong>, <strong>úroveň 3</strong> používá <strong>plynulý ovladač</strong> (tolerance <code>±15 %</code>) a na <strong>úrovni 4</strong> umístíš na pódium <strong>3 nástroje současně</strong>. <strong>Nekonečná smyčka</strong> se zapne automaticky; pomocí <strong>„Test L / P“</strong> zkontroluješ strany sluchátek a po vyřešení ukáže <strong>půlkruhové pódium</strong> a také <strong>„Celý mix“ / „Sólo“</strong> celý mix.</li>\n        <li><strong>EQ v mixu kapely (zesílení a zeslabení):</strong> Poslouchej zásahy parametrického EQ přímo na celé kapele nebo na jedné stopě – od <strong>5 hlavních pásem (zesílení)</strong> přes <strong>zesílení i zeslabení</strong> a <strong>7 pásem</strong> až po <strong>jednu stopu v mixu</strong> (s živým přepínačem A/B proti <strong>Neutrálně</strong> a sólovým srovnáním po vyřešení).</li>\n        <li><strong>Vyvážení hlasitostí:</strong> Odhadni odchylku hlasitosti nástroje v <strong>5 nebo 7 zónách v dB</strong>, nebo na <strong>úrovních 3 a 4</strong> přesuň jeden či dva nástroje <strong>živými fadery</strong> přesně do vyvážené referenční polohy (tolerance <code>±1,5 dB</code>).</li>\n        <li><strong>Hloubka dozvuku a prostor:</strong> Poznej třetí rozměr mixu – jak blízko nebo hluboko v prostoru nástroj stojí (<strong>3 nebo 4 hloubkové roviny</strong>), rozliš <strong>velikosti prostoru</strong> (<em>suše · malá místnost · deskový dozvuk · velký sál</em>) a na <strong>úrovni 4</strong> seřaď v prostoru <strong>3 nástroje</strong> zepředu dozadu.</li>\n        <li><strong>Komprese a dynamika:</strong> Trénuj poslech dynamiky bez triku s hlasitostí (s automatickým vyrovnáním hlasitosti): poznej <strong>porovnáním A/B</strong> komprimovaný mix, rozliš <strong>sílu komprese</strong>, <strong>dobu náběhu (attack)</strong> (<em>rychlý / měkký</em> vs. <em>pomalý / úderný</em>) a <strong>charakter dynamiky</strong> (<em>úderný · hladký · pumpující</em>) – po vyřešení s křivkou kompresoru a živým měřičem gain reduction.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sluchátka, ochrana sluchu a zkouška</h4>\n        <p>Pro <strong>stereo obraz a panorama</strong> se hodí uzavřená nebo otevřená <strong>sluchátka</strong> (nebo správně nasměrované studiové monitory); cvičení s mixem kapely jsou navíc zkalibrovaná tak, aby byla dobře slyšet i na cestách na mobilních zařízeních. Ochranný limiter na -14 dBFS, vyrovnání hlasitosti kolem 2–4 kHz a měkké prolínání brání únavným špičkám. Po neúspěšných pokusech pomůže <strong>Proč? (s odpovědí)</strong>, přímé <strong>srovnání s neutrálním zvukem</strong> a ve stereo obrazu jemné <strong>zvýraznění</strong> hledaného nástroje. Až si budeš věřit, vyzkoušej se ve <strong>zkoušce kategorie</strong> – až po studiové zkoušky mixu <strong>úroveň 5 (EQ a vyvážení)</strong> a <strong>úroveň 6 (prostor a dynamika)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Návod • Stupnice a mody","title":"Jak funguje trénink stupnic a modů","lead":"Místo suchých tabulek intervalů slyšíš každý církevní modus v jeho skutečné barvě – nad stejným základním tónem nebo transponovaně, na přání se zapínatelným smyčcovým podkladem na základním tónu.","sections":"\n      <h3>Přehled cvičení</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poznávání modu / stupnice:</strong> Po neutrální <strong>opěrné kvintě</strong> (základní tón + kvinta bez tercie) zazní stupnice vzestupně přes celou oktávu: úroveň 1 prověří 4 základní mody (<code>jónský, aiolský, dórský, mixolydický</code>), úroveň 2 všech 7 církevních modů od <code>C</code> a úroveň 3 všech 7 s proměnlivým základním tónem.</li>\n        <li><strong>Charakteristický tón a barva:</strong> Po opěrné kvintě zaměří krátký obrat pozornost na charakteristický tón (<code>♯4</code> lydický, <code>♭7</code> mixolydický, <code>♮6</code> dórský, <code>♭2</code> frygický nebo citlivý tón <code>♮7</code> v <strong>harmonické moll</strong>) – rozděleno na úroveň 1 (durové mody), úroveň 2 (mollové mody) a úroveň 3 (všech 7 + harmonická moll na volných základních tónech).</li>\n        <li><strong>Modální kadence a akordové smyčky:</strong> Smyčky (např. <code>i – IV</code> dórský, <code>I – ♭VII</code> mixolydický, <code>I – II</code> lydický, <code>i – ♭II</code> frygický) nejdřív jako 4 standardní akordové smyčky od <code>C</code> (úroveň 1) a potom všech 6 modálních smyček transponovaně (úroveň 2). Akordová smyčka je tu krátký sled akordů, ve kterém je dobře slyšet barva modu.</li>\n        <li><strong>Hraní stupnic a modů:</strong> Zahraj zobrazenou stupnici krok za krokem nahoru, na svých klávesách nebo na klaviatuře na obrazovce. Po dur a moll přijdou církevní mody, potom harmonická a melodická moll a pentatonika.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Držený základní tón, opěrná kvinta a porovnávání</h4>\n        <p>Mody porovnávej ze začátku od <strong>stejného základního tónu</strong> (např. <strong>C jónská</strong> vs. <strong>C mixolydická</strong>). Tlačítkem <strong>„Držený základní tón: zapnuto/vypnuto“</strong> podložíš každou úlohu souvislým smyčcovým podkladem; klepnutí na <strong>„Kvinta jako opora“</strong> (nebo na levou kartu) zahraje neutrální kvintový rámec a po omylu uslyšíš přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> oba mody nad stejným základním tónem. K dispozici jsou i <strong>Smyčka</strong>, <strong>Jen poslech</strong> a <strong>zkouška kategorie</strong>.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Návod • Zpěv","title":"Jak funguje trénink zpěvu a hlasu","lead":"Ideální před sborovou zkouškou, hodinou zpěvu nebo cvičením: nejdřív zvol jeden z 5 hlasových rozsahů (SATB) a spusť jeden ze 7 strukturovaných programů – od intenzivních dechových cvičení a plynulých sirén až po stupnice, arpeggia a sborový zvuk.","sections":"\n      <h3>7 programů a 4 fáze</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 programů na výběr:</strong> Podle času a cíle spusť <strong>Arpeggia a vyrovnání rejstříků</strong>, <strong>Stupnice (dur a moll)</strong>, <strong>Dech a opora</strong> (uvolnění 4–7–8, Farinelliho dechové schody 4–10 s, dlouhý výdech se sykotem až 20 s a staccatový proud s oporou), <strong>Sirény a plynulost rejstříků</strong> (plynulé klouzání s živou křivkou), <strong>Krátké rozezpívání (asi 3 min)</strong>, <strong>Kompletní rozezpívání za 5 minut</strong> nebo <strong>Sborový dech a intonace</strong>.</li>\n        <li><strong>Fáze 1 – Dech a tělo:</strong> Animovaná dechová koule s živým odpočtem sekund tě bezpečně provede břišním dýcháním, cvičením 4–7–8, Farinelliho stupňováním, dlouhým sykotem <code>ssss</code> i bráničními impulsy (<code>P – T – K</code>).</li>\n        <li><strong>Fáze 2 – Rezonance a sirény:</strong> Jemné brumendo / retní trylek (<code>Mmm / Brrr</code>), plynulé sirény (kvinta, oktáva, horská dráha) pro pružné přechody mezi rejstříky (passaggio) a povzdechy dolů (<code>5–4–3–2–1</code>) měkce otevřou rezonanční prostor.</li>\n        <li><strong>Fáze 3 a 4 – Stupnice, arpeggia a sborový zvuk:</strong> Celé oktávové stupnice v <strong>dur a v přirozené, harmonické i melodické moll</strong> a arpeggia přes kvintakord a oktávu se posouvají po půltónech podle hlasu: <strong>střed sboru, soprán, alt, tenor nebo bas</strong>. Následuje putování vokálů (<code>U → O → A → E → I</code>) a závěrečný akord SATB, vrstvený po hlasech.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Živé ovládání a klaviatura</h4>\n        <p>Štítky nahoře kdykoli přepneš <strong>hlasový rozsah (SATB)</strong>, <strong>zvuk</strong> (klavír, klavír + hlas nebo hlas) a <strong>tempo</strong>; tlačítky <strong>fází</strong> skočíš cíleně na jednotlivé části. Dole se dá každé cvičení rovnou upravit pomocí <strong>„−1 / +1 půltón“</strong> a <strong>„Znovu“</strong> – nebo si na <strong>živé klaviatuře</strong> zahraješ jednotlivé referenční tóny.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Návod • Notace a čtení not","title":"Jak funguje trénink čtení not","lead":"Čti noty, intervaly a akordy v různých klíčích, tvoř je a podle sluchu zapisuj, co slyšíš.","sections":"\n      <h3>Číst noty</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Jednotlivé noty:</strong> V <strong>houslovém</strong>, <strong>basovém</strong>, <strong>altovém</strong> a <strong>tenorovém klíči</strong>, ve <strong>všech klíčích dohromady</strong> (mění se každé 3 noty s malým upozorněním na klíč) i v dvouřádkové <strong>klavírní osnově</strong> (houslový a basový klíč společně) svítí vlevo aktuální cílová nota. Klepneš na ni dole na klaviatuře – po správné odpovědi se řada plynule posune.</li>\n        <li><strong>Čtení akordů:</strong> Kvintakordy a septakordy zapsané nad sebou se objeví přímo v osnově. Místo jednotlivých kláves dole vybíráš z <strong>dlaždic s akordovými značkami</strong> (např. <code>E, Em, E7, Esus4</code>): úroveň 1 v houslovém klíči, úroveň 2 v basovém klíči, úroveň 3 s obraty v obou klíčích a úroveň 4 se všemi druhy a septakordy.</li>\n        <li><strong>Čtení intervalů:</strong> Melodicky stojí noty vedle sebe, harmonicky nad sebou. Počítej i obě krajní noty. Od úrovně 3 rozhoduje i druh intervalu. V náhodném režimu se tónina mění po osmi dvojicích not.</li>\n        <li><strong>Čtení z listu v tóninách:</strong> Čti celé fráze s předznamenáním na začátku osnovy.</li>\n        <li><strong>Zpěv z listu:</strong> Uslyšíš počáteční tón a noty zpíváš vlastním tempem. Mikrofon kontroluje výšky tónů.</li>\n        <li><strong>Omyly a přeskakování:</strong> Nesprávné klávesy nebo dlaždice se označí jako chybné a řada se zastaví, takže máš klid na kontrolu polohy, klíče nebo obratu. Tlačítkem <strong>Přeskočit</strong> uvidíš řešení a posuneš se dál.</li>\n      </ul>\n\n      <h3>Tvořit</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tvoření intervalů:</strong> Klepnutím umísti druhou notu do osnovy, zvol její posuvku a zkontroluj ji.</li>\n        <li><strong>Tvoření akordů:</strong> Doplň chybějící tóny v úzké harmonii nad bas. Když chceš něco změnit, vyber tón dole.</li>\n        <li><strong>Tvoření stupnic:</strong> Osm not už je zapsaných. Doplň chybějící křížky a béčka a poslechni si svou stupnici, než ji zkontroluješ.</li>\n      </ul>\n\n      <h3>Diktáty</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Mezery v melodii:</strong> Poslechni si celou melodii, vyber mezeru a klepnutím zadej výšku do osnovy. Rytmus je daný.</li>\n        <li><strong>Zápis rytmu:</strong> Každý takt zapisuješ volně na rytmickou linku: délky not, pomlky, noty s tečkou, ligatury i trioly.</li>\n        <li><strong>Melodický diktát (volný):</strong> Zvol délku noty a klepnutím zadej výšku do osnovy. Tady zapisuješ rytmus i tóny.</li>\n        <li><strong>Dvojhlasý diktát:</strong> Dva hlasy zní společně. Na začátku zapisuješ jeden z nich, později oba.</li>\n      </ul>\n\n      <h3>Hudební nauka a tabulatura</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Určování tóniny:</strong> Odečti tóninu z předznamenání. Stejné předznamenání může znamenat dur i moll.</li>\n        <li><strong>Poznávání stupnic:</strong> Druh stupnice prozradí půltónové kroky.</li>\n        <li><strong>Čtení druhu taktu:</strong> Každá svorka označuje jednu dobu. Poznáš tak třeba dvě půlové doby v taktu 2/2 (alla breve) a čtyři čtvrťové doby v taktu 4/4.</li>\n        <li><strong>Značky a přednesové pokyny:</strong> Dynamika, tempo, artikulace, ozdoby a značky průběhu jako <strong>segno</strong> a <strong>coda</strong>. K vyhledání slouží ve Znalostech <strong>Přednesová označení a značky</strong> se zvukovými ukázkami.</li>\n        <li><strong>Tabulatura:</strong> Čti čísla a akordy pro kytaru a basu, hledej hmaty a zapisuj fráze podle sluchu. Každé cvičení má vlastní návod.</li>\n      </ul>\n\n      <h3>Úrovně obtížnosti a předznamenání</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Jednotlivé noty:</strong> Úroveň 1 (5 linek a 4 mezery), úroveň 2 (<code>±2 pomocné linky</code>), úroveň 3 (<code>±3 pomocné linky</code>) a úroveň 4 s posuvkami (<code>♯</code>/<code>♭</code>) nebo s <strong>odrážkami (<code>♮</code>)</strong>, když je nastavená tónina – v českém (<code>H / B / Fis</code>) nebo mezinárodním zápisu (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Předznamenání (1–6 ♯/♭):</strong> Nahoře na stránce výběru nebo přímo ve cvičení tlačítkem <strong>Tónina</strong> v hlavičce úlohy zvolíš jednotlivé tóniny nebo střídající se skupiny (lehké, střední, všech 12). Předznamenání je na začátku osnovy jako ve skutečných notách.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ovládání zvuku, Jen poslech a zkouška</h4>\n        <p>Nad zadáváním ztlumíš zvuk tlačítkem <strong>Zvuk not: zap./vyp.</strong>, když chceš číst z listu úplně potichu. Dole zahraje <strong>▶ Poslechnout tón</strong> nebo <strong>▶ Poslechnout akord</strong> notu či akord vlevo jako volitelnou nápovědu – ve <strong>zkoušce kategorie</strong> se tlačítko změní na <strong>▶ Opěrný tón</strong> (<code>g¹</code> / <code>f</code> / <code>c¹</code>), aby řešení neprozradilo. Vpravo spustí <strong>Jen poslech</strong> s volitelným <strong>tempem</strong> (<em>Velmi pomalu</em> až <em>Velmi rychle</em>) automatické čtení.</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Návod • Tabulatura","title":"Jak funguje „Čtení tabulatur“","lead":"Tabulatura ti ukáže, kam sáhnout. Tady se naučíš pojmenovat k tomu strunu a tón.","sections":"\n      <h3>Jak probíhá kolo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Podívej se na první číslo:</strong> Úloha se ptá vždy na první, výrazné číslo. Bledá čísla za ním přijdou na řadu potom.</li>\n        <li><strong>2. Odpověz:</strong> Na úrovni 1 klepneš na strunu, od úrovně 2 na tón na klaviatuře. Na oktávě nezáleží.</li>\n        <li><strong>3. Poslouchej:</strong> Po správné odpovědi tón zazní a řada se posune. Tlačítkem <strong>Poslechnout tón</strong> ho uslyšíš už předem.</li>\n        <li><strong>4. Chyba:</strong> Obrazovka ti ukáže, jak se k řešení dopočítat. Stejné místo se později objeví ještě jednou.</li>\n      </ul>\n\n      <h3>Čtyři úrovně</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Úroveň 1, linka a struna:</strong> Nahoře je vysoká struna e, dole hluboká struna E. Struna 1 je nejvyšší.</li>\n        <li data-tab-instrument=\"bass\"><strong>Úroveň 1, linka a struna:</strong> Nahoře je vysoká struna G, dole hluboká struna E. Struna 1 je nejvyšší.</li>\n        <li><strong>Úroveň 2, tóny do 3. pražce:</strong> Počítej od prázdné struny nahoru, každý pražec je jeden půltón.</li>\n        <li><strong>Úroveň 3, první poloha s ♯ a ♭:</strong> Teď přibydou všechny tóny do 4. pražce.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Úroveň 4, pražce 5 až 12:</strong> 5. pražec zní jako nejbližší vyšší prázdná struna, na struně G už 4. pražec. Na 12. pražci začínají názvy znovu od názvu struny.</li>\n        <li data-tab-instrument=\"bass\"><strong>Úroveň 4, pražce 5 až 12:</strong> 5. pražec zní jako nejbližší vyšší prázdná struna. Na 12. pražci začínají názvy znovu od názvu struny.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Cvičit bez zvuku</h4>\n        <p>Tlačítkem <strong>Zvuk not: zap./vyp.</strong> nad odpověďmi vypneš zvuk po odpovědi. <strong>Jen poslech</strong> přehraje čísla po sobě a řekne ti řešení.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Návod • Tabulatura","title":"Jak funguje „Tabulatura podle sluchu“","lead":"Slyšíš krátkou frázi a zjišťuješ, která tabulatura k ní sedí. I u tabulatur z internetu tak poznáš, že některé číslo nesouhlasí.","sections":"\n      <h3>Jak probíhá kolo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Poslouchej:</strong> Klepni na <strong>Přehrát</strong>. Všechny tři tabulatury začínají na stejném místě. <strong>Počáteční tón</strong> zahraje jen první tón, <strong>Fráze</strong> všechno ještě jednou.</li>\n        <li><strong>2. Porovnej:</strong> Najdi místa, ve kterých se tabulatury liší, a poslouchej pozorně právě tam.</li>\n        <li><strong>3. Odpověz:</strong> Klepni na správnou tabulaturu. Potom fráze zazní ještě jednou a značka ji sleduje. Klepnutím můžeš jít hned dál.</li>\n        <li><strong>4. Chyba:</strong> Odlišné číslo se orámuje. Přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> si obojí poslechneš ve srovnání. Stejná fráze se později objeví ještě jednou.</li>\n      </ul>\n\n      <h3>Čtyři úrovně</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1, nahoru, nebo dolů:</strong> Tři nebo čtyři tóny. Rozhoduje, kde melodie stoupá a kde klesá.</li>\n        <li><strong>Úroveň 2, přesně na pražec:</strong> Pět tónů. Jedno číslo je o jeden až dva pražce vedle, nebo jsou dva tóny prohozené.</li>\n        <li><strong>Úroveň 3, riffy s rytmem:</strong> Jeden takt se čtyřmi tichými údery předem. Nožičky a trámce ukazují, které tóny jsou krátké.</li>\n        <li><strong>Úroveň 4, najít chybu:</strong> Teď je tu jen jedna tabulatura a jedno číslo v ní je špatně. Najdi tón, který zní jinak. První je vždycky správně. Po chybě porovnáš <strong>Podle tabulatury</strong> a <strong>Zahráno</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Moc rychle?</h4>\n        <p>Nastav pomalejší tempo. Pomáhá broukat si: kdo tón zpívá, snáz pozná, jestli je další výš, nebo níž.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Dobře slyšet hluboké tóny</h4>\n        <p>Nejlepší jsou sluchátka. Z reproduktoru telefonu se hluboké basové tóny ozývají jen slabě.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Návod • Tabulatura","title":"Jak fungují „Značky technik“","lead":"Čísla říkají, kam sáhnout. Značky říkají, jak se tón hraje. Tady se naučíš obě podoby: tištěnou i tu, která se používá v internetových tabulaturách.","sections":"\n      <h3>Jak probíhá kolo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Čti:</strong> Jednou vidíš značku a hledáš význam, jindy je to naopak. <strong>Nápověda</strong> ti poradí.</li>\n        <li><strong>2. Odpověz:</strong> Potom se na obrazovce ukáže název značky a uslyšíš, jak zní. Předem by obojí prozradilo řešení.</li>\n        <li><strong>3. Chyba:</strong> Dozvíš se, ke které značce tvá volba patří, a můžeš to zkusit ještě jednou. Obě se později vrátí.</li>\n      </ul>\n\n      <h3>Úroveň 1: Základní značky</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Prázdná struna</strong> <code>0</code>: Zahraješ strunu bez hmatu.</li>\n        <li><strong>Zatlumený tón</strong> <code>x</code>: Levá ruka se struny jen dotýká. Ozve se cvaknutí bez jasného tónu.</li>\n        <li><strong>Čísla nad sebou:</strong> Všechny tóny zahraješ současně.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Brnkneš jen první tón. Druhý zazní, když prst levé ruky udeří na strunu.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Odtáhneš prst a zazní nižší tón.</li>\n        <li><strong>Slide</strong> <code>5/7</code> a <code>7&#92;5</code>: Prst klouže po struně na další číslo, nahoru nebo dolů.</li>\n        <li><strong>Bending</strong> <code>7b8</code>: Vytahuješ strunu do strany, dokud tón nestoupne.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Prst levé ruky strunou lehce pohybuje, tón se chvěje.</li>\n      </ul>\n\n      <h3>Úroveň 2: Další značky</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Půltónový bending</strong> <code>7b8</code>: U šipky je ½. Vytáhneš strunu o půltón, tedy o jeden pražec.</li>\n        <li><strong>Celotónový bending</strong> <code>7b9</code>: U šipky je „full“. Vytáhneš strunu o celý tón, tedy o dva pražce.</li>\n        <li><strong>Bending s návratem (release)</strong> <code>7b9r7</code>: Vytáhneš strunu nahoru a zase ji vrátíš.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Hrana dlaně leží u kobylky lehce na strunách. Zní to krátce a tlumeně. Čárkovaná čára ukazuje, jak dlouho.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Tóny znějí dál a překrývají se.</li>\n        <li><strong>Flažolet</strong> <code>&lt;12&gt;</code>: Dotkneš se struny přesně nad pražcem a netiskneš ji dolů. Tón zní jasně jako zvonek.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Na pražec udeří prst pravé ruky.</li>\n        <li><strong>Trylek</strong> <code>5tr7</code>: Rychle střídáš dva tóny.</li>\n        <li><strong>Úder dolů</strong> <code>d</code>: Hraješ směrem dolů, k zemi. Tištěná značka je hranatá a dole otevřená.</li>\n        <li><strong>Úder nahoru</strong> <code>u</code>: Hraješ směrem nahoru. Tištěná značka vypadá jako V.</li>\n        <li><strong>Číslo v závorce</strong> <code>(5)</code>: Tón jen doznívá, nebo ho zahraješ slabě. Co přesně to znamená, stojí v legendě.</li>\n      </ul>\n\n      <h3>Úroveň 3: Podle sluchu</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poslouchej:</strong> Všechny odpovědi začínají na stejném pražci. Poslouchej pozorně a zvol správnou značku.</li>\n        <li><strong>Nahoru:</strong> U hammer-onu druhý tón vyskočí bez brnknutí, u slidu klouže pražec po pražci, u bendingu stoupá bez stupňů.</li>\n        <li><strong>Dolů:</strong> Slyšíš druhé brnknutí? Potom jsou to dva úhozy. U pull-offu skočí tón přímo dolů. U slidu krátce uslyšíš pražec mezi tím.</li>\n        <li><strong>Jeden tón:</strong> Zůstává stát, chvěje se, nebo stoupne o jeden či dva pražce?</li>\n        <li><strong>Porovnej:</strong> Po chybě si přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> přehraješ oba zvuky.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Žádná pevná norma</h4>\n        <p>Tabulatury nejsou jednotné. Stejná značka může vypadat jinak nebo znamenat něco jiného. Na začátku nebo na konci bývá legenda, a ta platí.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Návod • Tabulatura","title":"Jak fungují „Akordy v tabulatuře“","lead":"Akord vypadá v tabulatuře jako obrázek z čísel. Tady se naučíš tento obrázek poznat jedním pohledem, místo čtení čísla po čísle.","sections":"\n      <h3>Jak probíhá kolo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Podívej se:</strong> Čísla nad sebou zahraješ společně, čísla vedle sebe po sobě. Na lince bez čísla struna nezní.</li>\n        <li><strong>2. Jestli chceš, poslechni si to:</strong> <strong>Poslechnout akord</strong> zahraje hmat. Uslyšíš tak i to, jestli zní durově, nebo mollově.</li>\n        <li><strong>3. Odpověz:</strong> Klepni na správný název. Potom se na obrazovce ukážou tóny hmatu.</li>\n        <li><strong>4. Chyba:</strong> Obrazovka ti řekne, podle čeho poznáš akord, který byl zvolen. Přes <strong>Tvoje volba</strong> a <strong>Hledá se</strong> porovnáš zvuk obou.</li>\n      </ul>\n\n      <h3>Čtyři úrovně</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1, otevřené hmaty:</strong> Osm hmatů s prázdnými strunami, nejdřív společně, potom tón po tónu.</li>\n        <li><strong>Úroveň 2, septakordy:</strong> Osm otevřených hmatů se septimou. Ta dodá zvuku napětí.</li>\n        <li><strong>Úroveň 3, rozloženě:</strong> Hmaty z úrovní 1 a 2 jako vybrnkávání. Slož si čísla v hlavě zase do hmatu.</li>\n        <li><strong>Úroveň 4, barré a power chordy:</strong> Tady můžeš tvar posouvat a název se posouvá s ním. Power chord má jen základní tón a kvintu, proto není ani dur, ani moll.</li>\n      </ul>\n\n      <h3>Čeho si můžeš všímat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nejspodnější číslo:</strong> U všech hmatů v tomto cvičení je nejhlubší tón základním tónem.</li>\n        <li><strong>Stejná čísla, jiné struny:</strong> E dur a a moll mají skoro stejný číselný obrázek. U a moll leží o linku výš.</li>\n        <li><strong>Dur, nebo moll:</strong> Rozdíl je jediné číslo, posunuté o jeden pražec.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Jeden akord, mnoho hmatů</h4>\n        <p>Každý akord se dá zahrát na několika místech. Na úrovních 1 až 3 vidíš vždy stejný hmat, na úrovni 4 některé akordy na dvou místech. Další najdeš na hmatníku v části „Nástroje“.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Návod • Tabulatura","title":"Jak funguje „Hledání hmatů“","lead":"Tady hmatáš ty: přečteš si tón nebo akord a na hmatníku klepneš na strunu a pražec.","sections":"\n      <h3>Jak probíhá kolo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Čti:</strong> Obrazovka uvádí tón nebo akord. Hmatník je otočený jako tabulatura, vysoká struna je nahoře.</li>\n        <li><strong>2. Hmatej:</strong> Klepni na strunu a pražec. Každý tón zazní. U akordů změní druhé klepnutí tón na <strong>X</strong>: tuto strunu nehraješ. Třetí klepnutí políčko zase vyprázdní. Jiný pražec na stejné struně prst přesune.</li>\n        <li><strong>3. Vyhodnocení:</strong> Tóny se počítají hned. U akordů klepneš na <strong>Zkontrolovat</strong>, jakmile je hmat hotový.</li>\n        <li><strong>4. Chyba:</strong> Označí se jen to, co nesedí. Přes <strong>Hledá se</strong> potom uslyšíš, jak má akord znít. Tlačítkem <strong>Dál</strong> zobrazíš řešení.</li>\n      </ul>\n\n      <h3>Pět úrovní</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1, jeden tón:</strong> Tóny bez posuvek do 4. pražce. Stačí jedno správné místo, kroužky potom ukážou ostatní.</li>\n        <li><strong>Úroveň 2, všechna místa:</strong> Všech dvanáct tónů ve výřezech do 12. pražce. Tady hledáš každé místo, kde tón leží.</li>\n        <li><strong>Úroveň 3, otevřené hmaty:</strong> Osm akordů s prázdnými strunami.</li>\n        <li><strong>Úroveň 4, septakordy:</strong> Osm otevřených hmatů se septimou.</li>\n        <li><strong>Úroveň 5, barré a power chordy:</strong> Posuvné tvary do 9. pražce, bez prázdných strun.</li>\n      </ul>\n      <p>Úrovně 1 a 2 existují i pro basu, úrovně s akordy jen pro kytaru.</p>\n\n      <h3>Kdy se hmat počítá</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Jen akordické tóny:</strong> Žádný tón nepatří jinam a žádný nechybí. U septakordů smí chybět kvinta, jako v běžném C7.</li>\n        <li><strong>Základní tón dole:</strong> Nejhlubší tón je základní tón.</li>\n        <li><strong>Hratelně:</strong> Stačí čtyři prsty. Nemusí to být nejznámější hmat a často stačí tři struny.</li>\n        <li><strong>Němé struny:</strong> Struna s X a nedotčená struna se počítají stejně, obě nezní. X ti pomáhá při přemýšlení, povinné není. Prázdná struna, která zní, má 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>S klávesnicí</h4>\n        <p>Šipkami se pohybuješ po hmatníku, Enter nebo mezerník klepne na políčko, Delete strunu vyprázdní. Když jsou zapnuté klávesové zkratky, číslice umístí prst přímo na pražec aktuální struny.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Návod • Tabulatura","title":"Jak funguje „Diktát v tabulatuře“","lead":"Slyšíš krátkou frázi a zapíšeš ji tón po tónu jako tabulaturu. Procvičíš si tak to, co potřebuješ při odposlechu vlastních písní.","sections":"\n      <h3>Jak probíhá kolo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Poslouchej:</strong> Fráze zazní hned. Tlačítkem <strong>Poslechnout frázi</strong> si ji přehraješ, kolikrát chceš. Značka běží v tabulatuře a ukazuje, který tón právě zní.</li>\n        <li><strong>2. Piš:</strong> Na hmatníku klepni na strunu a pražec. Tón zazní, jeho číslo se objeví na označeném místě v tabulatuře a na řadu přijde další místo.</li>\n        <li><strong>3. Porovnej:</strong> <strong>Moje tabulatura</strong> zahraje, co je zatím zapsané. Klepni v tabulatuře na místo, které chceš slyšet a změnit. Tlačítko mazání tón zase odstraní.</li>\n        <li><strong>4. Zkontroluj:</strong> Hodnotí se až po klepnutí na <strong>Zkontrolovat</strong>. Co je správně, dostane fajfku a zůstane. U prvního nesprávného tónu se dozvíš, jestli je moc vysoko, nebo moc nízko.</li>\n      </ul>\n      <p>Tlačítkem <strong>Dál</strong> úlohu vyřešíš a uvidíš celou tabulaturu.</p>\n\n      <h3>Čtyři úrovně</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Úroveň 1, krátká fráze:</strong> Tři nebo čtyři tóny. První už je zapsaný.</li>\n        <li><strong>Úroveň 2, pět tónů:</strong> Malé melodie. První tón už je zapsaný.</li>\n        <li><strong>Úroveň 3, riffy:</strong> Jeden takt. Rytmus je pod linkami, ty hledáš tóny. Předem odpočítají čtyři tiché čtvrtky.</li>\n        <li><strong>Úroveň 4, bez počátečního tónu:</strong> Melodie a riffy, u kterých hledáš i první tón.</li>\n      </ul>\n\n      <h3>Kdy se tón počítá</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Rozhoduje zvuk:</strong> Mnoho tónů leží na několika strunách. Správné je každé místo, které zní stejně vysoko.</li>\n        <li><strong>Výřez pomáhá:</strong> Všechny tóny fráze leží v pěti pražcích, které vidíš.</li>\n        <li><strong>Počítá se první pokus:</strong> Potom můžeš v klidu opravovat.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Pro basu</h4>\n        <p>Nejlepší jsou sluchátka. Z reproduktoru telefonu se hluboké basové tóny ozývají jen slabě.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>S klávesnicí</h4>\n        <p>Šipkami se pohybuješ po hmatníku, Enter nebo mezerník zapíše tón, Delete ho smaže. Když jsou zapnuté klávesové zkratky, číslice zapíše pražec přímo na aktuální strunu.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_CS = [{"category":"drumset","tag":"Bicí • Hluboký základ","tagClass":"tag-peach","name":"Basový buben / kopák","role":"Těžiště a tlak (hluboké frekvence ~50–120 Hz)","earTip":"Hluboký, suchý úder do hrudi na těžkých dobách – spolu s basou tvoří základ.","desc":"Na největší buben bicí soupravy se hraje nožním pedálem. Ukotvuje těžké doby (často 1 a 3, nebo jako nepřetržitý puls four-on-the-floor v dance a house music) a spolu s basou tvoří základ.","rhythmKey":"inst-kick","btnLabel":"Poslechnout puls kopáku"},{"category":"drumset","tag":"Bicí • Backbeat","tagClass":"tag-peach","name":"Malý buben (snare)","role":"Jasný akcent na 2. a 4. dobu","earTip":"Krátké, švihnuté prásknutí uprostřed zvukového obrazu – dává oporu skoro každému popovému a rockovému beatu.","desc":"Pod rezonanční blánou je napjatý kovový strunník. Při úderu vytvoří ostrý, řízný šum – ideální pro popový a rockový backbeat, tiché ghost notes a rychlé víření.","rhythmKey":"inst-snare","btnLabel":"Poslechnout úder a víření"},{"category":"drumset","tag":"Bicí • Činely","tagClass":"tag-peach","name":"Hi-hat a činely (ride / crash)","role":"Nejjemnější dělení a předěly formy","earTip":"Stříbřité, jasné syčení úplně nahoře ve zvukovém obrazu – zavřené krátce a přesně, otevřené šumivě široce.","desc":"Dva činely na sobě ovládané pedálem (hi-hat) odpočítávají souvislé osminy nebo šestnáctiny. Velký činel ride často nese pružný jazzový puls, zatímco činel crash dramaticky ohlásí nový refrén.","rhythmKey":"inst-hat","btnLabel":"Poslechnout puls hi-hat"},{"category":"drumset","tag":"Bicí • Melodické přechody","tagClass":"tag-peach","name":"Tomy (závěsné a podlahový)","role":"Přechody, vyhrávky a víření","earTip":"Kulaté, duté údery bez šustění, které po stupních klesají z výšky do hloubky.","desc":"Několik různě naladěných bubnů bez strunníku. Vytvářejí teplý, zpěvný pád z výšky do hloubky pro přechody před refrénem.","rhythmKey":"inst-toms","btnLabel":"Poslechnout přechod na tomy"},{"category":"world","tag":"Ruční perkuse • Všestranný nástroj","tagClass":"tag-lilac","name":"Cajón (krabicový buben)","role":"Přenosná malá bicí souprava pro akustická hraní","earTip":"Střídání teplého dřevitého basového dunění (střed) a suchého dřevěného plesknutí podobného malému bubnu (horní okraj).","desc":"Dřevěná bedna původem z Peru, na které se sedí: úder doprostřed vytvoří hluboký basový tlak jako kopák; u horního okraje šustí zabudované struny nebo strunník jako malý buben.","rhythmKey":"inst-cajon","btnLabel":"Poslechnout groove cajónu"},{"category":"world","tag":"Ruční perkuse • Latin a pop","tagClass":"tag-lilac","name":"Conga a bonga","role":"Valivé groovy a ozdoby","earTip":"Teplé dvojice tónů z dlaní s jasně rozeznatelnou výškou – valivé a organické, ne kovové.","desc":"Vysoké ruční bubny z afrokubánské hudby, na které se hraje po dvou. Conga dodávají teplé, zpěvné vzorce tumbao; menší bonga nad nimi kladou ostré, vysoké akcenty.","rhythmKey":"inst-conga","btnLabel":"Poslechnout tumbao na conga"},{"category":"world","tag":"Ruční perkuse a orchestr","tagClass":"tag-lilac","name":"Djembe, darbuka a tympány","role":"Dynamika od šepotu po orchestrální hrom","earTip":"Švihnuté výšky vedle sytého hlubokého dunění; u tympánů dokonce uslyšíš jednoznačnou hudební výšku tónu.","desc":"Pohárové bubny jako západoafrické djembe spojují extrémně hluboké basové údery se švihnutými slapy. V symfonickém orchestru dávají laditelné tympány rytmickým úderům navíc jasnou výšku tónu.","rhythmKey":"inst-djembe-timpani","btnLabel":"Poslechnout djembe a tympány"},{"category":"world","tag":"Paličkové nástroje • Melodické perkuse","tagClass":"tag-lilac","name":"Marimba, xylofon, vibrafon a zvonkohra","role":"Rytmus s celou melodií a akordy","earTip":"Marimba zní teple, dřevitě a krátce; vibrafon se třpytí kovově měkce se vznášivým motorovým tremolem.","desc":"Dřevěné nebo kovové kameny uspořádané jako klaviatura, většinou s rezonančními trubicemi pod sebou (zvonkohra se obejde bez nich). <strong>Marimba</strong> (hluboká, teplá) a <strong>xylofon</strong> (jasný, suchý) jsou z tvrdého dřeva; <strong>vibrafon</strong> (s pedálem a motorovým tremolem, oblíbený v jazzu) a <strong>zvonkohra</strong> z kovu.","demos":[{"label":"Marimba (dřevěné arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (jazzový třpyt)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Udávání taktu • Dřevo","tagClass":"tag-sage","name":"Claves a woodblock","role":"Pronikavé cvaknutí jako kompas","earTip":"Extrémně suché, vysoké dřevěné cvaknutí bez dozvuku, které prořízne i hlasitou dechovou sekci.","desc":"Dvě suché tyčky z tvrdého dřeva, kterými se udeří o sebe. I když jsou maličké, jejich jasné cvaknutí prořízne každý plný big band – v salse a latině tvoří slavná son clave 3–2 páteř celé písně.","rhythmKey":"inst-clave","btnLabel":"Poslechnout son clave 3–2"},{"category":"small","tag":"Drobné perkuse • Plynulý pohyb","tagClass":"tag-sage","name":"Shaker, maracas a tamburína","role":"Pohyb, tempo a vzdušná textura","earTip":"Rovnoměrné, jemnozrnné šustění ve vysokých frekvencích – udržuje puls bez námahy v pohybu.","desc":"Shakery plněné pískem nebo zrnky a tamburína s činelky v rámu vytvářejí nepřetržité vlny šestnáctin. Obojí vyplňuje mezery mezi kopákem a malým bubnem a i pomalým skladbám hned dodá tah vpřed.","rhythmKey":"inst-shaker","btnLabel":"Poslechnout vrstvu shakeru"},{"category":"small","tag":"Drobné perkuse • Kov","tagClass":"tag-sage","name":"Cowbell, agogô a triangl","role":"Výrazné offbeaty a lesklé body","earTip":"Jasný, lehce ztlumený kovový úder s výrazným vlastním zvukem – hned ho poznáš.","desc":"Jasné kovové nástroje s velkou průrazností – proslulé ve funkových, diskotékových a latinských riffech nebo jako dvoutónová hra na otázku a odpověď zvonců agogô.","rhythmKey":"inst-cowbell","btnLabel":"Poslechnout riff na cowbell"},{"category":"small","tag":"Pozor, snadno se přehlédnou!","tagClass":"tag-sage","name":"Baskytara, kontrabas a rytmická kytara","role":"Most mezi rytmem a harmonií","earTip":"Hluboké basové tóny zapadají přesně do kopáku, zatímco krátké kytarové akordy na 2 a 4 působí jako druhý malý buben.","desc":"Rytmus nevzniká jen na bubnech! Basa a kopák tvoří skoro v každé kapele svařený celek, srdce rytmické sekce, a řízně tlumené akordy na kytaře nebo clavinetu často působí jako tónový bicí nástroj.","ensembleKey":"ens-rhythm-section","btnLabel":"Poslechnout rytmickou sekci dohromady"}];
const INSTRUMENT_MODULES_DATA_CS = {"strings":{"title":"Smyčcové nástroje","subtitle":"Akustika smyčce, rodina v orchestru, rozsahy a techniky hry","intro":{"tag":"Fyzika a stavba","tagClass":"tag-peach","chip":"Helmholtzovo kmitání","heading":"Jak vzniká zvuk smyčců?","body":"Smyčec z koňských žíní se natírá <em>kalafunou</em> (stromovou pryskyřicí). Při tahu smyčcem pak vzniká drobný cyklus přilnutí a skluzu: smyčec strunu na okamžik strhne s sebou, ta sklouzne zpátky, znovu se zachytí – a to i několiksetkrát za sekundu. Dřevěná <em>kobylka</em> přenáší toto kmitání na smrkovou desku duté rezonanční skříně, zatímco uvnitř se o charakteristický zvuk starají duše a basový trámec. Protože housle, viola, violoncello a kontrabas nemají pražce, dají se na nich tóny ladit úplně plynule a čistě."},"items":[{"name":"Housle","tag":"Soprán smyčců","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvinty: g – d¹ – a¹ – e²","role":"Hlavní melodie, brilance a virtuozita","earTip":"Zářivé, zpěvné a hbité v nejvyšší smyčcové poloze; rychlé běhy se ozývají s lehkostí peříčka.","desc":"Nejvyšší a nejpohyblivější člen rodiny. V symfonickém orchestru se dělí na první housle (často nesou melodii ve vysoké poloze) a druhé housle (druhý hlas, harmonický střed). Díky malé hmotnosti se rychlé běhy ozývají bleskově.","demos":[{"label":"Housle smyčcem (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Housle drnkané (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola","tag":"Alt smyčců","tagClass":"tag-sage","range":"c – e³","tuning":"Kvinty: c – g – d¹ – a¹","role":"Harmonické srdce a temná protimelodie","earTip":"Měkčí, sametovější a trochu zastřeně melancholičtější než housle – teplý spojovací článek uprostřed.","desc":"Je naladěná o kvintu níž než housle a tradičně se zapisuje v <em>altovém klíči</em>. Její korpus je vlastně o něco menší, než by bylo pro její hluboké tóny akusticky ideální – a právě tím vzniká lehce zastřený, sametový, melancholicky teplý zvuk violy.","demos":[{"label":"Viola (sametové legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello","tag":"Tenor a baryton","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvinty: C – G – d – a","role":"Teplý základ a zpěvné sólové kantilény","earTip":"Překvapivě se blíží lidskému zpěvu – hluboko sonorní a drsné, vysoko teplé a vášnivé.","desc":"Zní přesně o oktávu níž než viola a má velmi blízko k rozsahu lidského hlasu. V base dodává sonorní plnost, na nejvyšší struně A zpívá vášnivé sólové melodie skoro jako tenor nebo baryton.","demos":[{"label":"Violoncellová kantiléna (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabas","tag":"Hluboký základ","tagClass":"tag-peach","range":"E₁ (nebo C₁) – g¹ (znějící)","tuning":"Kvarty: E₁ – A₁ – D – G","role":"Základ orchestru a jazzový walking bass","earTip":"Hluboké, zemité dunění smyčcem, nebo kulatý, dřevitý puls drnkaného jazzového walking bassu.","desc":"Kvůli velkým vzdálenostem pro levou ruku se většinou ladí <em>v kvartách</em> místo v kvintách a zní <strong>o oktávu níž</strong>, než je zapsán. V orchestru nese většinou smyčcem hluboké základní tóny, v jazzu a akustickém popu převládá drnkané pizzicato (walking bass).","demos":[{"label":"Kontrabas arco (orchestr)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazzový walking bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardangerské housle a elektrické housle","tag":"Historie, folk a elektřina","tagClass":"tag-sage","range":"A₁ – a⁴ (podle konstrukce)","tuning":"Gamba: 6–7 strun a pražce • elektrické housle: jako housle","role":"Stará hudba, severská lidová tradice a pódiový rock/pop","earTip":"Gamby znějí stříbřitě, intimně a něžně; rezonanční struny hardangerských houslí vytvářejí třpytivé obláčky doznívání; elektrické housle snesou efekty jako elektrická kytara.","desc":"Před moderní houslovou rodinou vládly renesanční a barokní hudbě <em>gamby</em> se 6–7 střevovými strunami a pražci. V Norsku obohacují <em>hardangerské housle</em> zvuk o rezonanční struny, které znějí spolu s ostatními. Moderní <em>elektrické housle</em> a <em>elektrická violoncella</em> se obejdou bez rezonanční skříně a využívají snímače spolu s dozvukem, delayem nebo zkreslením.","demos":[{"label":"Poslechnout éterický flažolet","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Důležité techniky smyčců v poslechovém srovnání","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> znamená běžnou hru smyčcem (dlouhý, nosný tón). <em>Pizzicato</em> znamená drnkání prstem (krátké, perkusivní, kulaté)."},{"title":"Spiccato a martelé","text":"Skákavý smyčec, který se odráží od struny, pro lehké, perlivě rychlé figury vs. ostře akcentovaný „úder kladívka“ smyčcem."},{"title":"Tremolo a sul ponticello","text":"Zběsilý pohyb smyčce tam a zpět vytváří chvějivé napětí (filmová hudba). Hra těsně u kobylky (<em>sul ponticello</em>) zní skelně a strašidelně, s mnoha vyššími harmonickými tóny."},{"title":"Flažolet a con sordino","text":"Lehké položení prstu na uzel kmitání (v polovině nebo třetině struny) oddělí čisté, éterické vyšší harmonické tóny. Dusítko (<em>sordino</em>) na kobylce dodá zvuku hedvábnou zdrženlivost."}],"demos":[{"label":"Arco (smyčcem)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (skákavě)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (napětí)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (s dusítkem)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Dřevěné dechové nástroje","subtitle":"Proud vzduchu, jednoduchý a dvojitý plátek, barvy zvuku a saxofon","intro":{"tag":"Akustika vzduchového sloupce","tagClass":"tag-sage","chip":"3 principy buzení tónu","heading":"Proč kovový saxofon patří mezi dřevěné dechové nástroje","body":"O zařazení mezi dřevěné dechové nástroje dnes nerozhoduje materiál (příčné flétny jsou většinou ze stříbra nebo zlata, saxofony z mosazi), ale <strong>způsob tvoření tónu a přefukování pomocí tónových otvorů</strong>: buď se proud vzduchu láme o ostrou hranu (flétny), nebo vzduchový sloupec uvnitř rozkmitá jeden či dva pružné třtinové plátky."},"items":[{"name":"Příčná flétna a pikola","tag":"Proud vzduchu (bez plátku)","tagClass":"tag-peach","range":"c¹ – d⁴ (pikola d² – c⁵)","tuning":"Znějící v C (pikola +1 oktáva)","role":"Stříbřité horní hlasy, trylky a ptačí zpěv","earTip":"Vzdušně čistý, stříbřitý tón s jemným dechem a skoro bez ostrých vedlejších zvuků – jasnější než kterýkoli plátkový nástroj.","desc":"Proud vzduchu dopadá na hranu náustkového otvoru a kmitá sem a tam. V hluboké poloze zní příčná flétna měkce, temně a s příměsí dechu, ve třetí oktávě zářivě a ostře. Drobná pikola je často nejvyšší nástroj celého orchestru.","demos":[{"label":"Příčná flétna (lyrické legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Zobcová a Panova flétna","tag":"Flétny se štěrbinou a píšťalové flétny","tagClass":"tag-sage","range":"f – d⁴ (od basové po sopránovou zobcovou flétnu, znějící)","tuning":"Většinou C (soprán/tenor) nebo F (alt/bas)","role":"Barokní komorní hudba, folk a první kroky s hudbou","earTip":"Přímý, čistě dřevitý a rovný tón bez vibrata – jasnější než příčná flétna, s lehkým nasazením dechu.","desc":"U <em>zobcové flétny</em> vede pevný dřevěný špalík v náustku vzduch přímo na hranu (labium). Celá rodina zobcových fléten sahá od drobounkého sopranina až po subbasovou flétnu vysokou jako člověk. U <em>Panovy flétny</em> má každá výška tónu vlastní, různě dlouhou píšťalu.","demos":[{"label":"Zobcová flétna (jasný dřevěný zvuk)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Hoboj a anglický roh","tag":"Dvojitý plátek (kónický)","tagClass":"tag-lilac","range":"b – a³ (anglický roh in F: znějící e – c³)","tuning":"Hoboj in C • komorní a¹","role":"Udává ladicí tón a zpívá výrazné sólové kantilény","earTip":"Okamžitě k poznání podle soustředěného, lehce nosového, oduševněle naléhavého jádra, které tence prořízne celý orchestr.","desc":"Dva drobné svázané třtinové plátky kmitají proti sobě v úzké kónické dřevěné trubici. Vzniká barva extrémně bohatá na vyšší harmonické tóny, lehce nosová a naléhavá. Protože je tón hoboje tak pronikavý a jeho ladění se dá narychlo sotva přizpůsobit, ladí celý symfonický orchestr podle <strong>a¹ hoboje</strong>. Anglický roh je jeho velká altová sestra s hruškovitým ozvučníkem pro tesklivá sóla.","demos":[{"label":"Hoboj (legato s dvojitým plátkem)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinet a basklarinet","tag":"Jednoduchý plátek (cylindrický)","tagClass":"tag-sage","range":"d – b³ (znějící; basklarinet až po B₁)","tuning":"Většinou in B nebo in A (transponující)","role":"Od sametové hloubky po brilantní jazz a klezmer","earTip":"V hloubce sametově dutý a dřevitý (skoro jen liché harmonické tóny), ve výšce jasný, kulatý a pohyblivý.","desc":"Jediný plátek kmitá proti pevné hubičce na cylindrické trubici. Akustická zvláštnost: klarinet se chová jako trubice na jednom konci uzavřená! V jeho temném, teplém <em>rejstříku chalumeau</em> proto znějí skoro jen liché harmonické tóny a při přefouknutí neskočí o oktávu, ale hned o <strong>duodecimu</strong> (oktávu + kvintu) nahoru.","demos":[{"label":"Klarinet (chalumeau → jasně)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot a kontrafagot","tag":"Dvojitý plátek (bas)","tagClass":"tag-peach","range":"B₁ – e² (kontrafagot od B₂)","tuning":"Znějící in C (přeložená trubice)","role":"Suchý staccatový bas a zpěvný tenor","earTip":"Krátce nasazený suše řízný a šibalský; vázaný teple dřevitý jako melancholický baryton.","desc":"Skoro 2,60 m kónické trubice je ohybem ve tvaru U přeloženo do příruční velikosti. Při hlubokém nasazení nabízí fagot suchá, vtipně řízná staccata; vázaně ve střední poloze zpívá teple jako lidský baryton. Kontrafagot zní o oktávu níž, než je zapsán, a sahá až k subkontra B (B₂).","demos":[{"label":"Fagot staccato (suše)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Rodina saxofonů (soprán, alt, tenor, baryton)","tag":"Moderní most mezi dřevy a žestěmi","tagClass":"tag-lilac","range":"Podle typu přibl. Des až es³ (znějící)","tuning":"Většinou Es (alt/baryton) nebo B (soprán/tenor)","role":"Jazz, big band, funk, soul a popová sóla","earTip":"Teplejší a jadrnější než klarinet, kulatější než hoboj – s nezaměnitelnou zpěvnou ostrostí.","desc":"Kolem roku 1840 ho vynalezl Adolphe Sax jako akustického křížence: spojuje jednoduchý plátek klarinetu se širokým kónickým mosazným tělem. Díky tomu se přefukuje běžně do oktávy, spojuje průraznost žesťů s pohyblivostí dřev a jeho zvuk se dá extrémně tvarovat od dýchavého subtónu až po křičící growl.","demos":[{"label":"Altsaxofon/tenorsaxofon (bluesová fráze)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Srovnání barev a transponující dechové nástroje","facts":[{"title":"Tentýž tón a¹, čtyři různé světy","text":"Poslechni si dole hned po sobě tentýž tón <strong>a¹ (440 Hz)</strong>: <em>flétna</em> zůstává vzdušně čistá, <em>hoboj</em> soustředěně nosový, <em>klarinet</em> kulatě dutý a <em>saxofon</em> teple jadrný."},{"title":"Proč jsou v notách nástroje in B, in Es nebo in F?","text":"Aby hudebníci mohli na různě velkých nástrojích (např. na altsaxofonu a barytonsaxofonu) používat přesně stejné prstoklady! Když je na nástroji in B zapsané <em>C</em>, ve skutečnosti zní <em>B</em> (o celý tón níž)."},{"title":"Míchání barev v orchestru","text":"Protože každý dřevěný dechový nástroj má svéráznou barvu (na rozdíl od jednotné smyčcové rodiny), rádi se míchají: flétna + hoboj dají stříbrný třpyt s jádrem; klarinet + lesní roh splynou v teplý samet."}],"demos":[{"label":"Flétna na a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Hoboj na a¹ (ladicí tón)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinet na a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofon na a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Žesťové nástroje","subtitle":"Řada přirozených tónů, ventily, snižec a dusítka v poslechovém srovnání","intro":{"tag":"Kmitání rtů","tagClass":"tag-lilac","chip":"Přirozené tóny + mechanika","heading":"Tón netvoří kov – tvoří ho rty!","body":"U trubky, lesního rohu, pozounu nebo tuby kmitají stisknuté rty hráče přímo v kotlíkovém nebo nálevkovitém nátrubku jako chvějící se membrána. Bez ventilů umí žesťový nástroj zahrát jen <strong>řadu přirozených tónů</strong> podle délky své trubice (jako stará signální trubka). <strong>Ventily</strong> (otočné nebo pístové) nebo <strong>snižec</strong> ve zlomku sekundy připojí další délku trubice, a tím zpřístupní všech 12 půltónů."},"items":[{"name":"Trubka a křídlovka","tag":"Vysoké žestě (cylindrické vs. kónické)","tagClass":"tag-peach","range":"e – c³ (znějící)","tuning":"Většinou in B nebo in C","role":"Fanfáry, vedoucí hlas big bandu a lesklé melodie","earTip":"Trubka září jasně, ostře a jako signál; křídlovka zní na stejných tónech citelně měkčeji, temněji a sametověji.","desc":"Trubka má skoro ve 2/3 své délky úzkou cylindrickou trubici: při větší hlasitosti je proto její zvuk ostrý, zářivý a průrazný. Příbuzná <em>křídlovka</em> (široce kónická) má při stejném rozsahu zřetelně měkčí a temnější zvuk jazzových balad.","demos":[{"label":"Trubková fanfára (zářivě)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Křídlovka (měkce a temně)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Lesní roh (roh in F / dvojitý roh)","tag":"Úzce kónický + ruka v ozvučníku","tagClass":"tag-sage","range":"H₁ – f² (znějící)","tuning":"Dvojitý roh F / B","role":"Epické melodie filmové hudby a teplý most mezi barvami","earTip":"Široký, ušlechtilý a kulatý, s měkkým nasazením – působí jako zlatý lesk mezi dřevy a žestěmi.","desc":"Vyvinul se z loveckého rohu, jeho trubice dlouhá asi 3,7 metru je stočená do kruhu. Protože hraje převážně ve vysokých přirozených tónech a má úzké, z velké části kónické vrtání, zní ušlechtile, široce a kulatě – tvoří dokonalý zvukový most mezi dřevy a hlubokými žestěmi. Pravou rukou hluboko v ozvučníku se dají výšky zakulatit nebo <em>krytím</em> získat řinčivý kovový zvuk (cuivré).","demos":[{"label":"Volání rohu (kvinta a tercie)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Pozoun (tenorový a basový)","tag":"Plynulý snižec (7 poloh)","tagClass":"tag-lilac","range":"E – f² (s kvartventilem až po C, basový pozoun po H₁)","tuning":"Základní ladění B, zapisuje se znějící výška (netransponuje)","role":"Sytá akordová sazba, glissando a jazzová sóla","earTip":"Silné, jasné hluboké středy – a nezaměnitelný, jakmile plynulé glissando snižce klouže od tónu k tónu.","desc":"Místo ventilů prodlužuje cylindrickou trubici lehce pohyblivý snižec ve tvaru U v 7 polohách po půltónech. Výhoda: hráči na pozoun mohou podle sluchu úplně čistě dolaďovat mikrointervaly a hrát skutečná plynulá <strong>glissanda</strong> (klouzavé přechody od tónu k tónu).","demos":[{"label":"Pozoun (hluboké středy)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Glissando pozounu (snižec)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba a eufonium","tag":"Široce kónický bas","tagClass":"tag-peach","range":"D₁ – f¹ (kontrabasová tuba od B₂)","tuning":"In F, Es, C nebo B","role":"Majestátní basový základ a měkký hluboký zvuk","earTip":"Sytý, kulatý a sametově hluboký, bez ostrého chrčení – nese celé žestě jako měkký základ.","desc":"Asi 3,7 m (tuba F) až 5,5 m (tuba B) široce kónické mosazné trubice dává překvapivě teplý, kulatý a plný bas – úplně bez řezavého řinčení užších žesťů. V dechovém orchestru dodává tuba (často společně s jemně zpívajícím <em>eufoniem</em>) nosný základ.","demos":[{"label":"Základ tuby (oktáva + kvinta)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Proměna zvuku dusítky v poslechovém srovnání","facts":[{"title":"Straight mute (rovné dusítko)","text":"Z kovu nebo sklolaminátu: odfiltruje hluboké složky a zvuk trubky nebo pozounu je pak kovově špičatý a ostrý (často v jazzu a u Šostakoviče)."},{"title":"Harmon / wah-wah mute","text":"Proslavil ho Miles Davis: úplně uzavře ozvučník a zvuk pustí ven jen malou trubičkou – intimně a nosově; otevíráním a zavíráním rukou vzniká efekt „wah-wah“. Sám Miles Davis trubičku vyndával."},{"title":"Cup mute a plunger","text":"Kalíškové dusítko sametově zakulatí pronikavé výšky; s <em>plungerem</em> (obyčejný gumový zvon na odpad!) hráč v big bandu přes nástroj doslova „mluví“."}],"demos":[{"label":"Trubka bez dusítka","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (špičatě)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / wah-wah mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Klávesové nástroje","subtitle":"Kladívko, brko, vzduch v píšťalách, elektromechanika a měch","intro":{"tag":"Polyfonní všeuměly","tagClass":"tag-peach","chip":"Ovládání klávesami","heading":"Jedna klaviatura – úplně různé zvukové světy","body":"To, co spojuje klavír, cembalo, chrámové varhany, Fender Rhodes a akordeon, je jen ovládání: 12 kláves v oktávě (7 bílých, 5 černých) umožní jedinému člověku hrát současně bas, celé akordy i melodii. To, co se po stisku klávesy děje uvnitř, se fyzikálně liší jako den a noc."},"items":[{"name":"Klavír a koncertní křídlo","tag":"Struny rozeznívané úderem (kladívková mechanika)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 kláves • 27,5 – 4 186 Hz)","tuning":"Rovnoměrně temperované (asi 230 strun)","role":"Univerzální nástroj klasiky, jazzu, popu a skladby","earTip":"Jasný, dynamický úder kladívka, po kterém následuje přirozený dlouhý dozvuk – extrémně proměnlivý od šepotu až po plnou sílu.","desc":"Kladívka potažená plstí <strong>udeří</strong> do napjatých ocelových strun (v diskantu vždy 3 struny na jeden tón!) a hned odpadnou, aby struna volně kmitala. <em>Pravý pedál</em> zvedne všechna dusítka najednou: struny, na které se nehraje, se díky vyšším harmonickým tónům rozezní také a vytvoří zářivou zvukovou lázeň.","demos":[{"label":"Zvuk křídla (arpeggio s pedálem)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo","tag":"Drnkané struny (brka / trsátka)","tagClass":"tag-sage","range":"F₁ – f³","tuning":"Často historické temperatury (Werckmeister/Vallotti)","role":"Základ barokního bassa continua a stříbřitý úhoz","earTip":"Kovově stříbřité, rychlé drnknutí s krátkým dozvukem a skoro bez rozdílu v hlasitosti – okamžitě baroko.","desc":"Místo úderu kladívka strunu při stisku klávesy drnkne malé brko (dnes z delrinu). Síla prstu proto nemá na hlasitost skoro žádný vliv: dynamika vzniká na cembale rejstříky (4', 8', spojky) a hustými nebo řídkými akordy a ozdobami. Zvuk je extrémně bohatý na vyšší harmonické tóny a rytmicky zřetelný.","demos":[{"label":"Stříbrný zvuk cembala","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Varhany a harmonium","tag":"Aerofon (vzdušnice a rejstříky)","tagClass":"tag-lilac","range":"Pedál až 32' (C₂ ≈ 16,4 Hz), rejstříky až po 1'","tuning":"Retné a jazýčkové píšťaly ve stopových polohách","role":"Monumentální vícehlas s nekonečným sustainem","earTip":"Tón po stisku nezeslábne, ale stojí v prostoru rovnoměrně plný, dokud klávesu nepustíš.","desc":"Varhaník ovládá rukama (manuály) a nohama (pedál) ventily pod stovkami až tisíci kovových a dřevěných píšťal. <em>Retné píšťaly</em> fungují jako zobcové flétny, <em>jazýčkové píšťaly</em> drnčí jako klarinety nebo trubky. Tón zní v plné síle přesně tak dlouho, dokud se prst nezvedne! <strong>Harmonium</strong> naproti tomu tvoří tón průraznými kovovými jazýčky – je příbuzné s akordeonem a foukací harmonikou.","demos":[{"label":"Varhany (plný zvuk)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes a stage piano","tag":"Elektromechanické ladicí hroty","tagClass":"tag-peach","range":"73 až 88 kláves (E₁ – e⁴)","tuning":"Kovové tines nad snímači","role":"Jazz, neo-soul, popové balady a lo-fi","earTip":"Zvonivě teplý úhoz (jako jemné kovové cinknutí) nad měkkým základním tónem, často s jemně se vznášejícím tremolem.","desc":"Legendární <strong>Fender Rhodes</strong> rozeznívá plstěnými nebo gumovými kladívky skutečné kovové hroty (<em>tines</em>), které se snímají elektromagneticky jako u elektrické kytary. Při tiché hře zní křišťálově sametově, při silném úhozu vzniká typická teplá ostrost „bark“. Moderní stage piana napodobují Rhodes, Wurlitzer a koncertní křídlo v přenosné podobě pro pódium.","demos":[{"label":"Fender Rhodes (neo-soulový voicing)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 a clavinet","tag":"Tónová kola, táhla a kult funku","tagClass":"tag-sage","range":"2 manuály + basový pedál (C – c⁴)","tuning":"9 táhel (drawbars) + skříň Leslie","role":"Gospel, soul, jazzové trio, funk a classic rock","earTip":"Krátké perkusivní cvaknutí při každém úhozu, krémové harmonické tóny varhan a vířivý třpyt Leslie.","desc":"<strong>Hammond B3</strong> míchá 9 <em>táhly (drawbars)</em> sinusové tóny, které elektromagneticky vytvářejí otáčející se tónová kola (ve varhanních stopových polohách!), a posílá je do rotujícího <em>reproduktoru Leslie</em>. Také elektromechanický <strong>clavinet</strong> přitiskne gumovými razítky skutečné struny ke kovové kovadlince – úderná funková klasika Stevieho Wondera.","demos":[{"label":"Táhla Hammond (jazzový voicing)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Akordeon a bandoneon","tag":"Průrazné jazýčky + měch","tagClass":"tag-lilac","range":"f – a³ (diskant; basy znějí níž)","tuning":"Sbory jazýčků (často s rázy, ladění musette)","role":"Tango, šanson, world music, folk a soudobá hudba","earTip":"Teplý, dýchající zvuk měchu s jemnými rázy (tremolem) mezi lehce rozladěnými sbory jazýčků.","desc":"Roztahováním a stlačováním <em>měchu</em> proudí vzduch kolem desítek jemných kovových jazýčků. Stejně jako u smyčců se dá tón zesilovat, zatímco zní (crescendo na držené notě!). <em>Bandoneon</em>, vynalezený v Německu, nese toužebný zvuk tanga.","demos":[{"label":"Akordeon (melodie musette)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Jedna klávesa, čtyři fyzikální světy v přímém srovnání","facts":[{"title":"Rozdíl dělá obálka","text":"Zahraj tentýž akord C dur na všech čtyřech nástrojích dole: <em>klavír</em> udeří a pomalu doznívá, <em>cembalo</em> drnkne světle a krátce, <em>varhany</em> drží nekonečně plně, <em>Rhodes</em> zpívá zvonivě měkce."},{"title":"Dynamika prsty vs. vzduchem","text":"Na klavíru a Rhodes určuje hlasitost rychlost úhozu. Na cembale a varhanách mění plnost zvuku rejstříky, u akordeonu tlak měchu."}],"demos":[{"label":"Klavír (C dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (C dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Varhany (C dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Drnkací nástroje a kytary","subtitle":"Nylon, ocel, snímače, baskytara, harfa a drnkací nástroje světa","intro":{"tag":"Drnknutí na strunu","tagClass":"tag-sage","chip":"Prudký náběh a doznívání","heading":"Místo drnknutí mění složení vyšších harmonických tónů","body":"Když strunu rozezní prst, nehet nebo trsátko, vznikne silný počáteční impuls (attack) a vysoké harmonické tóny potom doznívají rychleji než základní kmit. Drnknutí těsně u <strong>kobylky</strong> (<em>sul ponticello</em>) zní tvrdě, kovově a brilantně; drnknutí blíž ke středu struny nad <strong>hmatníkem</strong> (<em>sul tasto</em>) dá témuž tónu kulatý, zvonivý a teplý zvuk."},"items":[{"name":"Klasická kytara (nylon) a westernová kytara (ocel)","tag":"Akustické rezonanční skříně","tagClass":"tag-peach","range":"E – h² (znějící • zápis +1 oktáva)","tuning":"Standardní: E – A – d – g – h – e¹","role":"Doprovod, fingerpicking, flamenco a psaní písní","earTip":"Nylon zní měkce, kulatě a dřevitě; ocelové struny se třpytí zřetelně jasněji, déle a s kovovou prezencí.","desc":"<em>Klasická kytara</em> s nylonovými strunami (basové jsou opředené) přesvědčí kulatým teplem, jasným oddělením hlasů a měkkým vibratem. <em>Westernová kytara</em> s ocelovými strunami má mnohem větší tah strun a jasnými, třpytivými vyššími harmonickými tóny pronikne aranžmá mnohem hlasitěji (strumming, akustický pop).","demos":[{"label":"Klasická kytara (nylon, teple)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Westernová kytara (ocel, brilantně)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elektrická kytara a řetězec efektů","tag":"Magnetické snímače + zesilovač","tagClass":"tag-lilac","range":"E – e³ (znějící • zápis +1 oktáva; s bendingem a flažolety)","tuning":"E – A – d – g – h – e¹ (často i podladění drop)","role":"Funkové riffy, čisté akordy, rockové riffy a zpěvná sóla","earTip":"Čistý zvuk perlí křišťálově jasně a přímo; s overdrivem nebo zkreslením vyšší harmonické tóny zahustí zvuk do nosných rockových riffů.","desc":"Elektrická kytara z masivního dřeva nemá skoro žádnou akustickou rezonanční skříň: magnetické cívky (<em>snímače</em>) mění kmitání strun na střídavý proud. <strong>Single coily</strong> (Strat/Tele) znějí jasně, perlivě a řízně; dvoucívkové <strong>humbuckery</strong> (Les Paul) potlačují brum a dodávají tučné, krémové středy. Teprve zesilovač, overdrive či zkreslení a efekty zvuk dotvoří.","demos":[{"label":"Elektrická kytara clean (kvartový voicing)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elektrická kytara overdrive (rockový riff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Baskytara (4 struny, 5 strun a bezpražcová)","tag":"Spojení kopáku a harmonie","tagClass":"tag-sage","range":"E₁ (u pětistrunné H₂) – g¹ (znějící • zápis +1 oktáva)","tuning":"E₁ – A₁ – D – G","role":"Opora groovu spolu s bicími, základ všech kapelních stylů","earTip":"Pevný, zřetelný hluboký úder o oktávu pod kytarou – spojuje rytmus se základními tóny akordů.","desc":"Zní o oktávu níž než kytara a ladí se stejně jako kontrabas – má ale pražce pro přesnou intonaci. Hraje se prsty (teple, kulatě), trsátkem (řízně, se silným attackem v rocku a punku) nebo technikou <strong>slap & pop</strong> (úder palcem + vytržení struny ve funku). <em>Bezpražcová baskytara</em> se obejde bez pražců a umožňuje zpěvné vibrato.","demos":[{"label":"Groove baskytary (oktáva a kvinta)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Koncertní harfa (s dvojitou pedálovou mechanikou)","tag":"47 strun a 7 pedálů","tagClass":"tag-peach","range":"Ces₁ – ges⁴ (přes 6,5 oktávy)","tuning":"Diatonická (červená = C, modrá/černá = F)","role":"Třpytivá glissanda, arpeggia a lesk orchestru","earTip":"Beztížné, zvonivě plynoucí perlení s dlouhým dozvukem – nesrovnatelné při rychlých harfových glissandech.","desc":"Každá ze 47 strun koncertní harfy má svůj vlastní diatonický stupeň. Sedm nožních pedálů se třemi polohami (♭, ♮, ♯) bleskově mechanicky přeladí všechny oktávy téhož tónu. Harfa tak dokáže zahrát měňavé glissando přes všechny struny dokonce v jediném akordu.","demos":[{"label":"Harfové glissando (pentatonika)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolína a banjo","tag":"Drobné barvy folku a akustické hudby","tagClass":"tag-sage","range":"d – a³ (banjo od d, mandolína od g, ukulele od c¹)","tuning":"Ukulele: g¹–c¹–e¹–a¹ • mandolína: jako housle","role":"Slunečný doprovod, bluegrass, folk a indie pop","earTip":"Ukulele je lehké, vysoké a slunečné; mandolína stříbřitá s tremolem na dvojitých strunách; banjo díky bláně ostře perkusivní.","desc":"Havajské <strong>ukulele</strong> má 4 měkké nylonové struny v ladění, které neklesá postupně (horní struna je naladěná vysoko!). <strong>Mandolína</strong> má čtyři páry dvojitých ocelových strun laděné jako housle. U <strong>banja</strong> přenáší kobylka kmitání na napjatou blánu – odtud jeho extrémně přímý, jasný twang.","demos":[{"label":"Ukulele (slunečné drnkání)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (řízný twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Drnkací nástroje světa: úd, sitár a koto","tag":"Strunné tradice světa","tagClass":"tag-lilac","range":"Přibl. D – g² (podle kultury)","tuning":"Úd: bez pražců (maqam) • sitár: rezonanční struny","role":"Arabská hudba maqam, indické rágy a japonská klasika","earTip":"Úd zní teple, kulatě a dřevitě, bez pražců; sitár bzučí bohatstvím harmonických tónů nad spoluznějícími strunami.","desc":"Bezpražcový arabský <strong>úd</strong> je historický předchůdce naší evropské loutny – jeho hladký hmatník umožňuje nejjemnější čtvrttóny a neutrální tercie. Indický <strong>sitár</strong> má až 13 rezonančních strun navíc, které nesou třpytivý koberec harmonických tónů, zatímco na japonském <strong>kotu</strong> se drnká na 13 dlouhých hedvábných nebo nylonových strun nad posuvnými kobylkami.","demos":[{"label":"Úd (teplá figura maqam)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Slyšet místo drnknutí: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (nad hmatníkem)","text":"Když drnkneš blízko středu struny, převládne základní tón a teplé nízké harmonické tóny – zvuk je kulatý, zvonivý a měkký."},{"title":"Sul ponticello (těsně u kobylky)","text":"Přímo u kobylky se dají rozeznít hlavně vysoké harmonické tóny – tentýž tón zní najednou jasně, kovově, štíhle a průrazně."}],"demos":[{"label":"Sul tasto (měkce nad hmatníkem)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (brilantně u kobylky)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Moderní a elektronické nástroje","subtitle":"Stavební kameny syntezátoru, FM, sampler, efekty a DAW","intro":{"tag":"Zvukový design a produkce","tagClass":"tag-sage","chip":"Elektrofon a digitál","heading":"Od přírodního nástroje k volné konstrukci zvukové vlny","body":"U akustických nástrojů určuje barvu zvuku z velké části fyzika dřeva, mosazi nebo blány. Elektronické zdroje zvuku naopak začínají u elektrického signálu nebo matematických vlnových průběhů: tady rozhoduješ ty, kolik vyšších harmonických tónů zazní, jak rychle tón nabíhá a jak se pohybuje v prostoru."},"items":[{"name":"Subtraktivní syntezátory (analogové a virtuálně analogové)","tag":"Oscilátor + filtr + obálka","tagClass":"tag-sage","range":"Libovolný (od subbasu 20 Hz po nejvyšší výšky)","tuning":"Volt/oktáva nebo MIDI (včetně mikrotonality)","role":"Tučné basy, pilové leady, teplé plochy","earTip":"Sytý základní zvuk bohatý na vyšší harmonické tóny, který se otevíráním a zavíráním rezonančního filtru plynule mění od temného k zářivému.","desc":"Nejslavnější princip od dob Minimoogu: <strong>1. Oscilátor (VCO)</strong> vytváří základní vlny bohaté na harmonické tóny, například <em>pilovou</em> (všechny harmonické tóny – tučná a podobná smyčcům), <em>obdélníkovou/pulsní</em> (obdélník jen liché, úzký puls i sudé – od duté po nosovou) nebo <em>trojúhelníkovou/sinusovou</em> (měkká/sub). <strong>2. Filtr (VCF)</strong> pomocí <em>cutoffu</em> a <em>rezonance</em> odřezává harmonické tóny (jízdy filtrem s efektem „wow“!). <strong>3. Obálka (ADSR)</strong> řídí attack, decay, sustain a release.","demos":[{"label":"Pilový lead (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Jízda filtrem (cutoff + rezonance)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Teplá analogová plocha","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM, wavetable a granulární syntéza","tag":"Digitální zvukové světy","tagClass":"tag-lilac","range":"Mimořádně pružné, až po šumové textury","tuning":"Digitálně přesné / volně laditelné","role":"Zvonivá elektrická piana 80. let, basy EDM a filmový zvukový design","earTip":"Křišťálově jasné, zvonivé nebo kovově třpytivé harmonické tóny, které se při nasazení bleskově mění.","desc":"<strong>FM syntéza</strong> (proslavila ji Yamaha DX7) moduluje frekvenci jedné vlny druhou vlnou ve slyšitelném pásmu – bez filtrů tak vznikají složité kovové zvony, svěží elektrická piana a drnkavé slap basy. <strong>Wavetable syntezátory</strong> plynule přecházejí mezi uloženými vlnovými průběhy, zatímco <strong>granulární syntéza</strong> rozloží nahrávky na drobná zvuková zrnka („grains“, 10–50 ms) a znovu je navrství.","demos":[{"label":"FM zvony / charakter DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Vznášivý voicing plochy","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Sampler, mellotron a bicí automaty (808 / 909 / MPC)","tag":"Samplování a krokové sekvencery","tagClass":"tag-peach","range":"Celé spektrum díky posunu výšky","tuning":"Chromaticky hratelné klávesami a pady","role":"Hip-hop, house, techno, popové beaty a orchestrální dema","earTip":"Subbasovou linku 808 uslyšíš jako kulatý, hluboký sinusový tlak s krátkým úderem kopáku úplně na začátku.","desc":"<strong>Sampler</strong> nahraje libovolné skutečné zvuky (sbory, gramodesky, zvuky všedního dne) a umožní na ně hrát chromaticky (předchůdcem byl analogový páskový <em>mellotron</em>, známý mimo jiné díky Beatles!). Legendární <strong>bicí automaty</strong> jako Roland <em>TR-808</em> vytvořily ikonické elektronické kopáky, tlesknutí a cowbelly – doznívající sinusová vlna kopáku 808 dnes v hip-hopu a trapu slouží přímo jako subbasová melodie!","demos":[{"label":"Poslechnout subbasovou linku 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Efekty a tvarování zvuku (dozvuk, delay, chorus, drive)","tag":"Prostor, pohyb a saturace","tagClass":"tag-lilac","range":"Za každým signálem – akustickým i elektronickým","tuning":"Poměr dry / wet","role":"Prostorová hloubka, rytmické ozvěny a charakter zvuku","earTip":"Dozvuk obalí tón měkkým prostorem; delay ho jasně opakuje jako rytmickou ozvěnu.","desc":"Efekty jsou už dávno samostatné nástroje: <strong>reverb (dozvuk)</strong> napodobuje skutečné prostory od obývacího pokoje po katedrálu. <strong>Delay (ozvěna)</strong> vytváří rytmická opakování. <strong>Chorus a phaser</strong> se vznášejí díky nepatrným časovým a fázovým posunům, zatímco <strong>saturace / overdrive</strong> přidává teplé harmonické tóny.","demos":[{"label":"Suchý (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ dozvuk (reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ ozvěna (delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuální nástroje a studiový mix","tag":"Moderní studiová dílna","tagClass":"tag-sage","range":"Softwarové prostředí (studio v počítači)","tuning":"Ladění a automatizace v reálném čase","role":"Skladba, aranžmá, mix a mastering","earTip":"Dobré mixy působí uklizeně, protože EQ, komprese a panorama dají každému zvuku jasné místo.","desc":"<em>Digital Audio Workstation (DAW)</em> dnes nahrazuje celé páskové stroje a nahrávací studia: přes <strong>MIDI</strong> se posílají přesné délky not a dynamika do softwarových syntezátorů nebo obrovských knihoven orchestrálních samplů. V mixu tvarují <strong>ekvalizéry (EQ)</strong> prostor frekvencí, <strong>kompresory</strong> krotí skoky v hlasitosti a <strong>automatizace</strong> udržuje píseň živou.","demos":[{"label":"Poslechnout teplou syntezátorovou vrstvu","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"4 základní stavební kameny každého syntezátoru","facts":[{"title":"1. Oscilátor (OSC)","text":"Dodává surovou základní vlnu (sinus, trojúhelník, pila, obdélník) a určuje výšku tónu a výchozí obsah harmonických tónů."},{"title":"2. Filtr (VCF)","text":"Tvaruje jas jako sochař: dolní propust ubírá výšky, <em>rezonance</em> zdůrazňuje mezní frekvenci."},{"title":"3. Obálka (ADSR)","text":"Určuje průběh v čase: <em>attack</em> (náběh), <em>decay</em> (pokles), <em>sustain</em> (držená úroveň), <em>release</em> (doznění)."},{"title":"4. LFO (modulace)","text":"Neslyšitelně pomalý oscilátor (0,1–10 Hz), který rytmicky pohybuje výškou tónu (vibrato), hlasitostí (tremolo) nebo filtrem."}]}},"ensembles":{"title":"Orchestr, kapela a soubory","subtitle":"Proč různé nástroje dohromady nesplynou v jednu kaši","intro":{"tag":"Aranžmá a prostor frekvencí","tagClass":"tag-peach","chip":"Dělba práce ve zvuku","heading":"Tajemství dobrého obsazení: frekvence + role","body":"Když současně hraje 80 lidí v symfonickém orchestru nebo 5 členů rockové kapely, musí každý nástroj převzít vlastní <strong>frekvenční pásmo</strong> (hloubky, středy, výšky) a vlastní <strong>rytmický nebo harmonický úkol</strong>. Přesně podle toho se historicky vyvinula všechna velká obsazení."},"items":[{"name":"Symfonický orchestr (asi 70–100 hráčů)","tag":"4 klasické skupiny","tagClass":"tag-peach","range":"Od kontrabasu po výšku pikoly (asi 29 Hz – > 4 kHz)","tuning":"Jednotné komorní a¹ = 440 až 443 Hz","role":"Největší paleta dynamiky a barev","earTip":"Základem je široký, nosný smyčcový koberec, nad ním cílené barvy dřev a lesklé vrcholy žesťů.","desc":"Proč sedí v orchestru přes 50 smyčců vedle pouhých 2–4 hráčů na každý dechový nástroj? Protože jediná trubka nebo pozoun zní hlasitěji než mnoho houslí dohromady! Velké smyčcové skupiny tvoří měkký souvislý <em>základ</em>, zatímco dřeva s osobitými barvami přidávají akcenty, žestě vrší lesklé vrcholy a tympány s bicími dodávají rytmické drama.","demos":[{"label":"Smyčcový koberec + žesťová fanfára","ensembleKey":"ens-orchestra"}]},{"name":"Komorní hudba (smyčcový kvartet a dechový kvintet)","tag":"Sólistická průzračnost","tagClass":"tag-sage","range":"4 až 5 rovnocenných hlasů","tuning":"Čistá intonace v souhře","role":"Jemný rozhovor jako ve sborové sazbě","earTip":"Každý jednotlivý hlas se dá křišťálově jasně sledovat – jako rozhovor čtyř rovnocenných osob.","desc":"V klasickém <strong>smyčcovém kvartetu</strong> (2 housle, viola, violoncello) tvoří čtyři nástroje přesný protějšek čtyřhlasého sboru SATB: jednotný zvuk, největší průzračnost a pohyblivost. <strong>Dechový kvintet</strong> (flétna, hoboj, klarinet, fagot + lesní roh!) láká pravým opakem: pět úplně různých barev splývá díky zprostředkujícímu rohu.","demos":[{"label":"Smyčcový kvartet (4 hlasy nastupují postupně)","ensembleKey":"ens-quartet"}]},{"name":"Big band a jazzové combo","tag":"Rytmická sekce vs. dechová sekce","tagClass":"tag-lilac","range":"Kompletní jazzová sazba (blokové voicingy)","tuning":"Swingové frázování a call-and-response","role":"Tah walking bassu a bicích + riffy dechů","earTip":"Nepřetržitý swingový puls činelu a walking bassu pod přesnými synkopovanými vstupy dechů.","desc":"Klasický big band se jasně dělí: <strong>rytmická sekce</strong> (bicí, kontrabas nebo baskytara, klavír, kytara) dodává nepřetržitý puls, harmonickou kostru a swing. Proti ní stojí <strong>dechová sekce</strong> až s 5 saxofony, 4 pozouny a 4 trubkami, které si přihrávají v plných jazzových akordech s výrazným třením (<em>voicingy drop 2</em>).","demos":[{"label":"Big band (walking bass + dechová sekce)","ensembleKey":"ens-bigband"}]},{"name":"Moderní popová, rocková a funková kapela","tag":"Přehledné rozdělení rolí","tagClass":"tag-peach","range":"Od subbasového základu po prezenci zpěvu","tuning":"Těsná souhra kopáku a basy","role":"Groove, chytlavé hooky a důraz na zpěv","earTip":"Kopák a baskytara svaří základ dohromady, malý buben označuje 2 a 4, klávesy a kytary vyplní středy a nechají prostor zpěvu.","desc":"<strong>Kopák + baskytara (nebo 808)</strong> si jako společný motor dělí basové pásmo (40–250 Hz). <strong>Malý buben a hi-hat</strong> napínají rytmickou síť. <strong>Kytary, klavír nebo syntezátory</strong> obsazují teplé středy (300 Hz – 3 kHz) – a ve sloce se často drží zpátky, aby nechaly <strong>zpěvu</strong> vzduch v pásmu prezence (1–4 kHz).","demos":[{"label":"Groove kapely (bicí + basa + klavír)","ensembleKey":"ens-rockband"}]},{"name":"Sbor a vokální soubor (SATB)","tag":"Hlasy jako nástroj","tagClass":"tag-lilac","range":"Bas E až soprán c³ (SATB)","tuning":"Pružná čistá intonace bez pevných kláves","role":"Čisté splynutí akordů, text a lidské teplo","earTip":"Dokonalé splynutí sopránu, altu, tenoru a basu – a cappella často čistší a zářivější než klávesové nástroje.","desc":"Smíšený sbor se podobně jako smyčcový kvartet dělí na čtyři polohy (<strong>soprán, alt, tenor, bas</strong>). Protože lidské hlasy mohou výšku tónu plynule přizpůsobit, čisté tercie a kvinty zapadnou na místo bez rázů – efekt, který je slyšet hlavně v barbershopu a zpěvu a cappella.","demos":[{"label":"Sbor SATB (bas → soprán)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Zlatá pravidla průzračné souhry","facts":[{"title":"Každý dostane vlastní patro frekvencí","text":"Když basa, levá ruka klavíru a pozoun hrají současně hluboké akordy pod 150 Hz, hned vznikne zvuková kaše. Dobrá aranžmá rozdělují hloubky, středy a výšky přehledně."},{"title":"Otázka a odpověď (call & response)","text":"Místo aby všichni hráli současně, skupiny se střídají: když zní zpěv, dechy mlčí – v jeho pauze odpoví riff."},{"title":"Rozmístění na pódiu a ve stereu","text":"V koncertním sále sedí tiché smyčce vpředu a hlasité žestě s bicími vzadu; ve studiu rozmístí nástroje doleva, na střed a doprava stereo panorama."}]}}};
const MODES_ENCYCLOPEDIA_CS = [{"id":"lydian","name":"Lydický","family":"major","familyLabel":"Durová rodina","brightness":"1 / 7 • Zářivě vznášivý","badgeClass":"badge-peach","rootLabel":"C","stammton":"4. stupeň durové stupnice (jako C dur od F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Zvětšená kvarta (♯4, např. fis nad C)","vamp":"I – II (C – D)","desc":"Nejsvětlejší ze všech sedmi diatonických modů. Protože se ♯4 vyhne kritickému půltónu nad velkou tercií („avoid note“), zní lydický modus vznášivě, snově a bez hranic – úplně bez zemské tíže.","usage":"<strong>Hudební funkce:</strong> Ideální pro filmovou hudbu, úžas a sci-fi (John Williams <em>E.T.</em>, titulní téma <em>Simpsonových</em>, Danny Elfman), virtuózní rock (Joe Satriani, Steve Vai) a v jazzu nad drženými akordy maj7(♯11).","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jónský (dur)","family":"major","familyLabel":"Durová rodina","brightness":"2 / 7 • Vyváženě otevřený","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. stupeň durové stupnice (C dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Čistá kvarta (4) + citlivý tón (7 → 1)","vamp":"I – IV – V – I","desc":"Náš klasický dur. Tritón mezi 4. a 7. stupněm se čistě rozvede do základního tónu a tercie – vzniká tak jasný pocit domova, stabilita a směřování k cíli.","usage":"<strong>Hudební funkce:</strong> Páteř evropské funkční harmonie, klasických symfonií, popových hymen a dětských písní. Vždy, když hudba hledá jednoznačné tonální centrum a radostný rozvod.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydický","family":"major","familyLabel":"Durová rodina","brightness":"3 / 7 • Zemitý a ženoucí se","badgeClass":"badge-peach","rootLabel":"C","stammton":"5. stupeň durové stupnice (jako C dur od G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Malá septima (♭7, např. b nad C)","vamp":"I – ♭VII (C – B)","desc":"Durový modus, kterému chybí klasický citlivý tón táhnoucí nahoru. Malá septima ♭7 místo toho přináší uvolněný charakter blues, rocku a groovu s tahem vpřed.","usage":"<strong>Hudební funkce:</strong> Převládající modus v classic rocku, funku, folku a reggae (Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) a povinná stupnice v jazzu nad dominantními septakordy (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dórský","family":"minor","familyLabel":"Mollová rodina","brightness":"4 / 7 • Sametový a groovový","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2. stupeň durové stupnice (jako C dur od D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Velká sexta v mollovém hávu (♮6, např. a nad C)","vamp":"i – IV (Cm – F)","desc":"Střed rovnováhy všech církevních modů: malá tercie a malá septima se setkávají s prosvětlenou velkou sextou (♮6). Ani smutně těžký, ani kýčovitý – chladný, stylový a taneční.","usage":"<strong>Hudební funkce:</strong> Jasný favorit pro funk, soul, modální jazz a progresivní rock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) a pro keltské folkové balady.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Aiolský (přirozená moll)","family":"minor","familyLabel":"Mollová rodina","brightness":"5 / 7 • Vážně melancholický","badgeClass":"badge-sage","rootLabel":"C","stammton":"6. stupeň durové stupnice (jako C dur od A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Malá sexta (♭6, např. as) + malá septima (♭7)","vamp":"i – ♭VI – ♭VII (Cm – As – B)","desc":"Naše přirozená moll. Ztemnělá malá sexta (♭6) nad kvintou hned vytvoří šíři, patos, touhu nebo epickou zádumčivost.","usage":"<strong>Hudební funkce:</strong> Všudypřítomný v rockových baladách, mollovém popu (Adele, <em>All Along the Watchtower</em>), R&B a dramatické filmové hudbě. Na rozdíl od dórského modu táhne ♭6 procítěně dolů ke kvintě.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygický","family":"minor","familyLabel":"Mollová rodina","brightness":"6 / 7 • Temně exotický","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3. stupeň durové stupnice (jako C dur od E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Malá sekunda hned na začátku (♭2, např. des → c)","vamp":"i – ♭II (Cm – Des)","desc":"Půltónový krok hned nad základním tónem přináší okamžité napětí, tajemství a španělsko-orientální temperament. ♭2 padá jako přitahovaná magnetem zpátky do základního tónu.","usage":"<strong>Hudební funkce:</strong> Srdce flamenca (tam často s velkou tercií jako <em>frygický dominantní</em>), heavy metalu a djentu (Metallica), temných trapových beatů a napínavých filmových thrillerů.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrický","family":"minor","familyLabel":"Mollová rodina","brightness":"7 / 7 • Zmenšeně nestabilní","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7. stupeň durové stupnice (jako C dur od H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Zmenšená kvinta (♭5, např. ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Des)","desc":"Jediný diatonický modus bez čisté kvinty nad základním tónem. Místo klidu tvoří základní akord zmenšený kvintakord nebo zmenšeně malý septakord m7♭5 plný tření.","usage":"<strong>Hudební funkce:</strong> Zřídka základ celé písně (např. náznaky u Björk <em>Army of Me</em>, prog metal), zato v jazzu nepostradatelný nástroj nad zmenšeně malým septakordem (iiø7 v mollových kadencích II-V-I) a v hororové a napínavé filmové hudbě.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmonická moll (doplněk pro praxi)","family":"variant","familyLabel":"Mollová varianta","brightness":"Napětí • Klasika, neoklasika a Orient","badgeClass":"badge-peach","rootLabel":"C","stammton":"Odvozená od aiolského modu se zvýšeným 7. stupněm","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Citlivý tón (7) + zvětšená sekunda (♭6 → 7, 3 půltóny!)","vamp":"i – V7 (Cm – G7)","desc":"Spojuje vážnou ♭6 aiolského modu se skutečným citlivým tónem z dur (7). Mezi nimi zeje slavný jedenapůltónový krok (hiát ♭6–7), který hned zní dramaticky nebo barokně orientálně.","usage":"<strong>Hudební funkce:</strong> Teprve ona dává mollovým tóninám skutečnou durovou dominantu V7 (Bach, Mozart, tango, neoklasický shredding jako Yngwie Malmsteen). Od jejího 5. stupně vzniká <em>frygický dominantní modus</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodická moll (jazz minor)","family":"variant","familyLabel":"Mollová varianta","brightness":"Moderní • Film noir, jazz a fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Jako dur, jen s malou tercií (♭3) místo velké","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 spojená s prosvětlenou ♮6 a citlivým tónem 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"V klasice se při postupu nahoru zvyšoval 6. i 7. stupeň, aby se hiát vyhladil (dolů potom zase přirozeně). V jazzu se tato stupnice používá oběma směry jako samostatný zvukový svět.","usage":"<strong>Hudební funkce:</strong> Ušlechtile tajemný „detektivní“ zvuk filmu noir (imMaj7) a matka mnoha modů moderního jazzu, například lydického dominantního (4. stupeň) nebo alterované stupnice (7. stupeň).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_CS = [{"id":"key-0","group":"neutral","sigBadge":"0 posuvek","majorName":"C dur","minorName":"a moll","rootMidi":60,"minorMidi":57,"accidentalList":"Žádné křížky ani béčka (jen základní tóny)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Obvyklý začátek na klavíru, zobcové flétně a při pěveckých cvičeních"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G dur","minorName":"e moll","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: fis (citlivý tón ke G)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fis°","instrumentTip":"Velmi oblíbená u smyčců (prázdné struny G/D/A/E) a na akustické kytaře"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D dur","minorName":"h moll","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: fis, cis","chords":"I D · ii Em · iii Fism · IV G · V A · vi Hm · vii° Cis°","instrumentTip":"Brilantní slavnostní tónina orchestru (trubky in D, housle, violoncello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A dur","minorName":"fis moll","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: fis, cis, gis","chords":"I A · ii Hm · iii Cism · IV D · V E · vi Fism · vii° Gis°","instrumentTip":"Otevřená, teplá a brilantní na kytaře a smyčcích"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E dur","minorName":"cis moll","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: fis, cis, gis, dis","chords":"I E · ii Fism · iii Gism · IV A · V H · vi Cism · vii° Dis°","instrumentTip":"Klasická tónina elektrické kytary, blues a rocku (prázdná hluboká struna E)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"H dur (= Ces dur)","minorName":"gis moll (= as moll)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: fis, cis, gis, dis, ais (enharmonicky: Ces dur se 7♭)","chords":"I H · ii Cism · iii Dism · IV E · V Fis · vi Gism · vii° Ais°","instrumentTip":"Díky všem 5 černým klávesám leží na klavíru pod prsty překvapivě pohodlně"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fis dur / Ges dur","minorName":"dis moll / es moll","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (fis, cis, gis, dis, ais, eis) nebo 6♭ (b, es, as, des, ges, ces)","chords":"I Fis/Ges · ii Gism/Asm · iii Aism/Bm · IV H/Ces · V Cis/Des · vi Dism/Esm · vii° Eis°/F°","instrumentTip":"Protipól C dur v kvintovém kruhu (tritónový pól!). Bod enharmonické záměny"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Des dur (= Cis dur)","minorName":"b moll (= ais moll)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: b, es, as, des, ges (enharmonicky: Cis dur se 7♯)","chords":"I Des · ii Esm · iii Fm · IV Ges · V As · vi Bm · vii° C°","instrumentTip":"Oblíbená tónina romantického klavíru a soulových i jazzových balad (sametová díky černým klávesám)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"As dur","minorName":"f moll","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: b, es, as, des","chords":"I As · ii Bm · iii Cm · IV Des · V Es · vi Fm · vii° G°","instrumentTip":"Velmi častá v jazzových standardech, dechových orchestrech a popových baladách"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Es dur","minorName":"c moll","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: b, es, as","chords":"I Es · ii Fm · iii Gm · IV As · V B · vi Cm · vii° D°","instrumentTip":"Tónina hrdinů (Beethovenova Eroica), domov pro altsaxofon a dechy in B a in Es"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"B dur","minorName":"g moll","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: b, es","chords":"I B · ii Cm · iii Dm · IV Es · V F · vi Gm · vii° A°","instrumentTip":"Přehlídková tónina pro jazz, big band, dechovku, trubku a klarinet in B"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F dur","minorName":"d moll","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: b (z h se stane b)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Teplý pastorální zvuk; příjemná tónina pro lesní rohy, flétny a sbory"}];
const CIRCLE_OF_FIFTHS_CS_DATA = {"C":{"sig":"0 posuvek","major":"C dur","minor":"a moll","enharmonic":"","acc":"Žádné křížky ani béčka (jen bílé klávesy klavíru)","trick":"Nulový bod kruhu na 12. hodině: základní tóny bez posuvek jsou výchozím bodem pro všechny ostatní tóniny.","vibe":"Otevřená, neutrální, ideální pro začátek, sbor a klasické etudy."},"G":{"sig":"1 křížek (♯)","major":"G dur","minor":"e moll","enharmonic":"","acc":"1♯: fis (citlivý tón ke G)","trick":"Poslední křížek (fis) + 1 půltón nahoru = G dur.","vibe":"Oblíbená na akustické kytaře, smyčcích a ve folku a popu."},"D":{"sig":"2 křížky (♯)","major":"D dur","minor":"h moll","enharmonic":"","acc":"2♯: fis, cis","trick":"Poslední křížek je cis → o půltón výš leží D dur.","vibe":"Zářivá tónina smyčců, rocku a slavnostní hudby."},"A":{"sig":"3 křížky (♯)","major":"A dur","minor":"fis moll","enharmonic":"","acc":"3♯: fis, cis, gis","trick":"Poslední křížek = gis → o půltón výš = A dur.","vibe":"Teplá a brilantní na kytaře, houslích a ve zpěvu."},"E":{"sig":"4 křížky (♯)","major":"E dur","minor":"cis moll","enharmonic":"","acc":"4♯: fis, cis, gis, dis","trick":"Poslední křížek = dis → o půltón výš = E dur.","vibe":"Silný domov kytary, blues a rocku (hluboká prázdná struna E)."},"B":{"sig":"5 křížků (♯) / 7♭","major":"H dur","minor":"gis moll","enharmonic":"Enharmonicky: Ces dur (7♭) / as moll","acc":"5♯: fis, cis, gis, dis, ais","trick":"Poslední křížek = ais → o půltón výš = H dur.","vibe":"Na klavíru překvapivě pohodlná díky všem 5 černým klávesám."},"F#":{"sig":"6 křížků / 6 béček","major":"Fis dur","minor":"dis / es moll","enharmonic":"Enharmonický most na 6. hodině: Fis dur (6♯) zní přesně stejně jako Ges dur (6♭: Ges–As–B–Ces–Des–Es–F).","acc":"6♯: fis, cis, gis, dis, ais, eis  (nebo 6♭: b, es, as, des, ges, ces)","trick":"Přímo naproti C dur (tritónový pól!): odtud dál se většinou pohodlněji čtou béčka.","vibe":"Bohatá, třpytivá barva – oblíbená v gospelu, R&B a impresionismu."},"Db":{"sig":"5 béček (♭) / 7♯","major":"Des dur","minor":"b moll","enharmonic":"Enharmonicky: Cis dur (7♯) / ais moll","acc":"5♭: b, es, as, des, ges","trick":"Předposlední béčko je des → tedy Des dur!","vibe":"Sametová, romantická – oblíbená u jazzových klavíristů a v soulových baladách."},"Ab":{"sig":"4 béčka (♭)","major":"As dur","minor":"f moll","enharmonic":"","acc":"4♭: b, es, as, des","trick":"Předposlední béčko = as → As dur.","vibe":"Měkká a hluboká – klasika jazzových standardů, soulu a dechů."},"Eb":{"sig":"3 béčka (♭)","major":"Es dur","minor":"c moll","enharmonic":"","acc":"3♭: b, es, as","trick":"Předposlední béčko = es → Es dur.","vibe":"Ušlechtilá a hrdinská – pro žestě, altsaxofon a symfonie."},"Bb":{"sig":"2 béčka (♭)","major":"B dur","minor":"g moll","enharmonic":"","acc":"2♭: b, es","trick":"Předposlední béčko = b → B dur.","vibe":"Hlavní tónina big bandů, trubek, klarinetů a moderního jazzu."},"F":{"sig":"1 béčko (♭)","major":"F dur","minor":"d moll","enharmonic":"","acc":"1♭: b (z h se stane b)","trick":"Jediná, kterou si zapamatuj zvlášť: jedno béčko u klíče je vždy F dur.","vibe":"Teplá, pastorální barva, kterou mají rády sbory, lesní rohy a folkové balady."}};
const CIRCLE_ROLES_CS = {"major":{"I":"Tónika","ii":"Par. subd.","iii":"Par. dom.","IV":"Subdominanta","V":"Dominanta","V7":"Dom. sept.","vi":"Paral. moll","vii°":"Na citl. tónu"},"minor":{"i":"Moll. tónika","ii°":"Zmenšený","III":"Paral. dur","iv":"Moll. subd.","v":"Přir. dom.","V7":"Harm. dom. 7","VI":"Par. subd.","VII":"Subtónika"}};
registerKnowledgeBundle("cs",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_CS,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_CS,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_CS,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_CS,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_CS,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_CS,"melodyReferenceCopy":MELODY_REFERENCE_COPY_CS,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_CS,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_CS,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_CS,"solfegeSteps":SOLFEGE_STEPS_CS,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_CS,"knowledgeArticles":KNOWLEDGE_ARTICLES_CS,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_CS,"physicsOvertones":PHYSICS_OVERTONES_CS,"categoryHelpGuides":CATEGORY_HELP_GUIDES_CS,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_CS,"instrumentModules":INSTRUMENT_MODULES_DATA_CS,"modesEncyclopedia":MODES_ENCYCLOPEDIA_CS,"keysCircleData":KEYS_CIRCLE_DATA_CS},"renderers":{"arranging":renderArrangingReferenceHTML_CS,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_CS,"instrumentModule":renderInstrumentModuleHTML_CS,"intervalNamingGuide":getIntervalNamingGuideHTML_CS,"keys":renderKeysReferenceHTML_CS,"modes":renderModesReferenceHTML_CS,"notation":renderNotationReferenceHTML_CS,"physics":renderPhysicsReferenceHTML_CS,"rhythmInstruments":renderRhythmInstrumentsHTML_CS,"rhythm":renderRhythmReferenceHTML_CS,"singAndPlay":renderSingAndPlayReferenceHTML_CS,"vocals":renderVocalsReferenceHTML_CS},"circleData":CIRCLE_OF_FIFTHS_CS_DATA,"circleRoles":CIRCLE_ROLES_CS});
