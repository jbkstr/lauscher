// Lauscher • Wissen (hu) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_HU() {

  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Mi a hangszerelés?</span>
        <span class="k-ratio-chip">Vázlat → teljes mű</span>
      </div>
      <h4>A művészet, amely egy ötletből teli hangzású élményt épít</h4>
      <p>
        Ha a <strong>kompozíció</strong> egy dal alaprajza (vagyis a dallam, az alapakkordok és a szöveg egyetlen egyszerű lapon), akkor a <strong>hangszerelés</strong> az egész építészet, a térrendezés, a világítás és a színek: <em>ki mikor mit játszik, melyik oktávban, milyen ritmussal, dinamikával és hangszínnel?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Összeállítás és hangszerelés</strong>
          Mely hangszerek vagy szólamok viszik a dallamot, a basszust, a harmóniaszőnyeget és a ritmust – és hogyan olvadnak össze a hangszíneik?
        </div>
        <div class="physics-fact-item">
          <strong>Forma és feszültségív</strong>
          Hogyan nő egy darab a bensőséges introtól a versszakon és a pre-choruson át a nagy refrénig, a bridge-ig és a befejezésig?
        </div>
        <div class="physics-fact-item">
          <strong>Regiszter és felrakás</strong>
          Hogyan osztod el a hangokat a mély basszustól a csillogó magasakig a frekvenciaspektrumban, hogy minden hangszernek legyen levegője?
        </div>
        <div class="physics-fact-item">
          <strong>Párbeszéd, szövet és szünetek</strong>
          Mikor játszik mindenki együtt (<em>tutti</em>), mikor felel egyetlen hangszer az énekszünetekben, és mikor kelt libabőrt a csend?
        </div>
      </div>
    </article>

    <!-- 2. Wozu dient ein Arrangement – und wofür benutzt man es? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Célja és felhasználása</span>
        <span class="k-ratio-chip">Miért hangszerelünk</span>
      </div>
      <h4>Mire való a hangszerelés – és mire használják a zenében?</h4>
      <p>
        Ugyanaz a dal, pontosan ugyanazzal a négy akkorddal megszólalhat <strong>törékeny zongoraballadaként</strong>, <strong>hajtós funkszámként</strong>, <strong>négyszólamú a cappella kórusletétként</strong> vagy <strong>epikus filmzenekari műként</strong>. A stílusról, az érzelemről és a hatásról a hangszerelés dönt:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Irányítani a figyelmet, és helyet adni a fő mondanivalónak:</strong> az emberi hallás legfeljebb <strong>2–3 egyidejű zenei réteget</strong> tud tudatosan követni. A jó hangszerelés szabaddá teszi a középpontot a fődallamnak (vagy az éneknek), ahelyett hogy tíz versengő sáv alá temetné.
        </li>
        <li>
          <strong>2. Érzelmet és műfaji karaktert közvetíteni:</strong> a meleg vonósfelületek tágasságot és vágyódást, a rövid fúvósközbevetések (<em>brass stabs</em>) ütőerőt, a pengetett akusztikus gitár bensőséges közelséget ad.
        </li>
        <li>
          <strong>3. Megelőzni a hallás elfáradását (a „hagymaelv”):</strong> ha minden hangszer az első másodperctől a végéig szólna, a fül 30 másodperc után telítődne. Hangszerelni annyi, mint célzottan rétegeket felépíteni és lebontani, hogy a 2. versszak vagy az utolsó refrén még meglepetést okozhasson.
        </li>
        <li>
          <strong>4. Adott együttesre szabni a zenét:</strong> legyen az iskolai zenekar, vonósnégyes, kórus (SATB), big band, nagyzenekar vagy szólógitár – hangszereléskor pontosan a meglévő hangszerekre, a hangterjedelmükre és a játékosok erősségeire ülteted át a dalt.
        </li>
        <li>
          <strong>5. Átvezetéseket és zenei „ragasztót” formálni:</strong> felütések, dobfillek, basszusfutamok, fokozások (<em>crescendo / swell</em>) vagy hirtelen megállások (<em>break</em>) olyan természetesen kötik össze a versszakot és a refrént, hogy minden váltás magától értetődőnek hat.
        </li>
      </ul>
    </article>

    <!-- 3. Die 4 musikalischen Rollen (Schichten-Modell) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. A 4 rétegű modell</span>
        <span class="k-ratio-chip">Szereposztás</span>
      </div>
      <h4>Minden áttetsző hangszerelés 4 építőköve</h4>
      <p>
        Popprodukció, jazzcombo vagy szimfonikus zenekar – szinte minden sikerült hangszerelés <strong>négy világosan elkülönülő feladatkörre</strong> osztja a hangszereit:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Vezető szólam / fókusz (előtér):</strong> ének vagy szólóhangszer. A dallamot és az érzelmi vezetést viszi. Minden más ezt a vonalat szolgálja.</li>
        <li><strong>2. Alap (basszus és groove):</strong> a basszus (basszusgitár, nagybőgő, tuba, a zongorista bal keze) és a dob, illetve az ütők ritmikai és harmóniai talajjá olvadnak össze. A basszus a legmélyebb hanggal dönt arról, hogyan halljuk az egész fölötte álló akkordot!</li>
        <li><strong>3. Harmóniaszőnyeg (pad és kíséret):</strong> kitartott vonósok, kórusok, orgona- vagy szintipadek, illetve ritmikus gitár- vagy zongorakíséret töltik ki harmóniai melegséggel a középfekvést.</li>
        <li><strong>4. Ellendallam, díszítés és „ear candy” (fillek és ellenpont):</strong> kis dallami feleletek, magas fénypontok vagy közbevetések – szinte mindig pontosan ott, ahol a fődallam éppen levegőt vesz.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Csupasz vázlat (csak dallam és alaphang)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Kész hangszerelés (groove + basszus + szőnyeg + fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicing & Frequenz-Architektur -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Regiszter és felrakások</span>
        <span class="k-ratio-chip">Tisztaság sár helyett</span>
      </div>
      <h4>Miért kristálytiszta az egyik hangszerelés – és miért „sáros” a másik</h4>
      <p>
        A kezdők leggyakoribb hangszerelési hibája: a zongora, a gitár és a vonósok mind egyszerre teljes akkordokat játszanak, pontosan ugyanabban a középső oktávban (<code>C3–C4</code>). A felhangok egymásra rakódnak, és elfedik az éneket.
      </p>
      <ul class="k-physics-list">
        <li><strong>A felhangszabály (alul tágan, felül szűken):</strong> a mély regiszterben, <code>C3</code> alatt a szomszédos hangok a fülünk számára ugyanabba a frekvenciacsoportba esnek (kritikus sávszélesség). A szűk tercek vagy szekundok a basszusban azonnal zavarosak és dübörgők (<em>low interval limit</em>). Ezért a pincébe csak <strong>alaphangok, oktávok és kvintek</strong> valók – a tercek, a szeptimek és a színezőhangok (<code>9, 11, 13</code>) a közép- és magas fekvésben ragyognak!</li>
        <li><strong>Szűk fekvés (close voicing) és tág fekvés (open / drop 2):</strong> ha egy szűk négyeshangzat második legmagasabb hangját egy oktávval mélyebbre teszed (<em>drop 2</em>), az akkord azonnal szélesre, melegre és áttetszőre nyílik a fúvósok, a vonósok vagy a kórus számára.</li>
        <li><strong>Ritmikai munkamegosztás:</strong> ha két hangszer hasonló regiszterben játszik, ritmikailag egészítsék ki egymást – például a vonóspad nyugodt egészkottákat tart, miközben az akusztikus gitár rövid tizenhatod-hangsúlyokat tesz.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Sáros: szűk tercek mélyen a basszusban</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Kristálytiszta: nyitott stúdiófelrakás (alul tág, felül színes)</button>
      </div>
    </article>

    <!-- 5. Dramaturgie, Dialog & Kontrapunkt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Feszültség és párbeszéd</span>
        <span class="k-ratio-chip">Kérdés-felelet • Drop</span>
      </div>
      <h4>Hogyan marad élő egy dal 3–4 percen át</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Kérdés és felelet (call and response):</strong> ha az ének egy sor végén két ütést szünetel, pontosan ebben a résben felel egy kis fúvós-, gitár- vagy zongoramotívum. A hangszerek nem egymás ellen játszanak, hanem beszélgetnek.
        </li>
        <li>
          <strong>Ellenmozgás (ellenpont, ellendallam):</strong> a jó mellékszólam nem fut mereven párhuzamosan a fődallammal, hanem <em>ellentétesen</em> mozog (ha a dallam emelkedik, az ellenszólam ereszkedik), vagy nyugodt hangokat tart, amíg a dallam ugrik.
        </li>
        <li>
          <strong>Erő az elhagyásból (a „drop”-elv):</strong> egy hangszerelés leghatásosabb pillanata gyakran nem <em>több</em> hangszerből, hanem hirtelen <strong>ritkításból</strong> születik – például amikor a 2. versszak elején vagy az utolsó refrén előtt hirtelen csak a basszus és az ének marad, mielőtt az együttes újra teljesen belép.
        </li>
        <li>
          <strong>Regiszternyitás a refrénben:</strong> ha a refrénben a basszus egy oktávval lejjebb megy, és közben magas oktávszólam vagy világos cintányér is belép, a hangkép panorámaként tágul ki.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Kérdés-felelet (a dallam hív, a kíséret felel)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Ellenmozgásos ellenpont (a szólamok szétnyílnak)</button>
      </div>
    </article>

    <!-- 6. Reharmonisation & 5-Punkte-Praxischeck -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Újraharmonizálás és gyakorlati ellenőrzés</span>
        <span class="k-ratio-chip">Új fény ugyanazokra a hangokra</span>
      </div>
      <h4>Ugyanaz a dallam teljesen új harmóniai köntösben</h4>
      <p>
        A hangszerelés egyik legerősebb eszköze az <strong>újraharmonizálás</strong> (reharmonizáció): a dallam hangról hangra ugyanaz marad, de alatta kicseréled az akkordokat – például az egyszerű <code>C-dúrt (I)</code> meleg <code>Fmaj7-re (IVmaj7)</code>, fájdalmas <code>f-moll6-ra (iv6)</code> vagy <code>a-moll9-re (vi9)</code>. Ugyanaz a dallam azonnal más érzelmi történetet mesél.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Dallam (E–D–C) egyszerű dúr fölött (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Pontosan ugyanaz a dallam, filmszerűen újraharmonizálva</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 kérdéses ellenőrzőlista minden saját hangszereléshez:</strong></div>
        <div>1. <strong>Kinél van éppen a szó?</strong> Egyszerre legfeljebb <em>egy</em> elem álljon teljes reflektorfényben.</div>
        <div>2. <strong>Hol vannak a lélegzetvételnyi rések?</strong> A filleket és az ellendallamokat célzottan a fődallam szüneteibe tedd.</div>
        <div>3. <strong>Tiszta a mély tartomány?</strong> <code>C3</code> alatt ne rakj egymásra szűk terceket – ott az alaphang, a kvint és az oktáv uralkodik.</div>
        <div>4. <strong>Azonnal hallani a versszak és a refrén különbségét?</strong> Használj ellentéteket a regiszterben, a ritmusban és a hangszerek számában.</div>
        <div>5. <strong>A némítási próba (mute-teszt):</strong> némíts le próbaképpen egy sávot. Ha semmi sem hiányzik a dalból, csak töltelék volt – adj neki világos feladatot, vagy bátran hagyd el!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Zenekar és együttesek →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Kadenciák és harmóniák →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Fizika és felhangok →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_HU() {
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
function renderInstrumentModuleHTML_HU(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_HU[refKey];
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
        <span class="inst-meta-pill">Hangterjedelem: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Szerep:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Technika és hallgatási tippek</span>
        <span class="k-ratio-chip">Részletesen</span>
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
function getIntervalNamingGuideHTML_HU() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Aktív: T / N / k" : "Aktív: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Rendszer és rövidítések</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Hogyan nevezzük meg a hangközöket (betű + szám)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Minden hangközrövidítés egyszerre két dolgot árul el: a <strong>szám</strong> a skálán belüli lépést nevezi meg, az előtte álló <strong>betű</strong> a pontos nagyságot félhangokban.</p>
        <ul class="k-physics-list">
          <li><strong>1. A szám (<code>1</code>–<code>9</code>) a törzshangok lépéseit számolja:</strong> <code>1</code> = prím (ugyanaz a hang), <code>2</code> = szekund, <code>3</code> = terc, <code>4</code> = kvart, <code>5</code> = kvint, <code>6</code> = szext, <code>7</code> = szeptim, <code>8</code> = oktáv, <code>9</code> = nóna.</li>
          <li><strong>2. Tiszta hangközök (<code>T</code>, nemzetközileg <code>P</code> = <em>perfect</em>):</strong> a <code>T1</code>, <code>T4</code>, <code>T5</code> és <code>T8</code> csak egyféle – egyszerű számarányokban rezegnek, „nagy” és „kis” nélkül.</li>
          <li><strong>3. Nagy és kis hangközök (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> ennek az öt hangköznek két-két változata van, pontosan <strong>1 félhang különbséggel</strong>:<br>
            – <strong>Magyar (<code>T / N / k</code>):</strong> nagybetűs <strong><code>N</code></strong> (<em>nagy</em>) a tágabb, világosabb alakhoz, kisbetűs <strong><code>k</code></strong> (<em>kis</em>) az egy félhanggal szűkebbhez (pl. <code>N2</code> és <code>k2</code>, <code>N3</code> és <code>k3</code>).<br>
            – <strong>Nemzetközi (<code>P / M / m</code>):</strong> nagybetűs <strong><code>M</code></strong> (<em>major</em>) és kisbetűs <strong><code>m</code></strong> (<em>minor</em>) – itt egyedül a kis- és nagybetű dönt 1 félhangról és egy egészen más karakterről!</li>
          <li><strong>4. Tritónusz (<code>TT</code>):</strong> pontosan <strong>6 félhangnál</strong> osztja ketté az oktávot, a <code>T4</code> és a <code>T5</code> között (bővített kvart / szűkített kvint).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktív írásmód:</strong> szekund: <code>${sym("m2")}</code> (1 fh.) és <code>${sym("M2")}</code> (2 fh.) · terc: <code>${sym("m3")}</code> (3 fh.) és <code>${sym("M3")}</code> (4 fh.)</div>
          <div><strong>Átváltás:</strong> az <strong>Alkalmazásbeállítások → Zenei írásmód → Hangközök jelölése</strong> alatt bármikor válthatsz a <strong>Magyar (T / N / k)</strong> és a <strong>Nemzetközi (P / M / m)</strong> között.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_HU(circleFilter = "all") {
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
function renderModesReferenceHTML_HU(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_HU
    : MODES_ENCYCLOPEDIA_HU.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Alapelv</span>
        <span class="k-ratio-chip">Kétféle összehasonlítás</span>
      </div>
      <h4>Mik pontosan a móduszok (modális hangsorok)?</h4>
      <p>
        <strong>Módusz</strong> akkor születik, ha ugyanazt a hangkészletet használjuk, de egy másik hangot teszünk meg nyugvó <strong>alaphangnak (tonális központnak)</strong>. A zongora fehér billentyűin (a C-dúr hangkészletén) így a kezdőhangtól függően az egész- és félhanglépések egészen más sora adódik: <code>D-től</code> <em>dór</em>, <code>E-től</code> <em>fríg</em>, <code>F-től</code> <em>líd</em>, <code>G-től</code> <em>mixolíd</em>, <code>A-tól</code> <em>eol</em>, <code>H-tól</code> <em>lokriszi</em>. Szolmizálva: a dór <em>ré-</em>, a fríg <em>mi-</em>, a líd <em>fá-</em>, a mixolíd <em>szó-</em> végű hangsor – így ismered a magyar népdalokból is.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Azonos billentyűk (relatív)</h5>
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
function renderNotationReferenceHTML_HU() {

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
        <span class="k-card-tag tag-peach">1. Az ötvonalas rendszer</span>
        <span class="k-ratio-chip">Vonalak és vonalközök</span>
      </div>
      <h4>Hogyan válik láthatóvá a zene papíron</h4>
      <p>
        A kottaírás úgy működik, mint egy koordináta-rendszer: a <strong>függőleges tengely</strong> a hangmagasságot adja meg (feljebb = magasabb hang, lejjebb = mélyebb hang), a <strong>vízszintes tengelyt</strong> pedig szövegként, balról jobbra, időben haladva olvasod.
      </p>
      <ul class="k-physics-list">
        <li><strong>Mindig alulról felfelé számolj:</strong> a szokásos vonalrendszer <strong>5 vonalból</strong> (1 = legalsó, 5 = legfelső) és a köztük lévő <strong>4 vonalközből</strong> áll.</li>
        <li><strong>Felváltva vonal – vonalköz – vonal:</strong> minden lépés egy vonalközből a következő vonalra (vagy fordítva) pontosan <strong>egy törzshanggal</strong> visz tovább (<code>C → D → E → F → G → A → H</code>, nemzetközileg B).</li>
        <li><strong>Miért kell kulcs:</strong> kulcs nélkül a vonalak és a vonalközök névtelenek – a kulcs rögzít <em>egy biztos viszonyítási pontot</em> egy meghatározott vonalon.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Hangnevek és oktávok</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Melyik C-ről van szó? Nagy, kis és „vonalas” oktávok</h4>
      <p>
        A hét törzshang, a <code>C D E F G A H</code>, az egész klaviatúrán ismétlődik. A „C” <strong>hangnév</strong> ezért csak annyit mond, <em>melyik</em> billentyűről van szó a mintán belül – azt nem, hogy <em>hol</em> van. Pontosan egy billentyűt csak az <strong>oktávot is megadó hangnév</strong> jelöl ki: a <code>c'</code> nem akármelyik C, hanem a klaviatúra középső C-je.
      </p>
      <ul class="k-physics-list">
        <li><strong>Az oktáv mindig C-nél kezdődik:</strong> minden oktávtartomány <code>C-től</code> <code>H-ig</code> tart. Az írásmód csak a következő C-nél vált – a <code>h</code> ezért közvetlenül a <code>c'</code> <em>alatt</em> van, nem fölötte.</li>
        <li><strong>Nagybetű = mély, kisbetű = magasabb:</strong> a <strong>nagy oktávot</strong> azért hívjuk így, mert hangjait nagybetűvel írjuk (<code>C D E … H</code>). A fölötte lévő oktávot kisbetűvel írjuk (<code>c d e … h</code>) – ez a <strong>kis oktáv</strong>.</li>
        <li><strong>A „vonalas” azt jelenti: számold a vonásokat.</strong> A középső C-től minden magasabb oktáv eggyel több vonást kap: <code>c'</code> = <em>egyvonalas c</em>, <code>c''</code> = <em>kétvonalas c</em>, <code>c'''</code> = <em>háromvonalas c</em>. Vonások helyett felső indexbe írt számokat is láthatsz (<code>c¹</code>, <code>c²</code>, <code>c³</code>). A nevek a régi német orgonatabulatúrából származnak, ahol valóban vonásokat húztak a betűk fölé.</li>
        <li><strong>A nagy oktáv alatt:</strong> lefelé a <strong>kontraoktáv</strong> (<code>C₁</code>, így is írják: <code>,C</code>) és a <strong>szubkontraoktáv</strong> (<code>C₂</code>) következik. Itt vannak a zongora, a nagybőgő és az orgona legmélyebb hangjai.</li>
        <li><strong>Így mondjuk ki:</strong> <code>g'</code> = „egyvonalas g”, <code>fisz''</code> = „kétvonalas fisz”, <code>a</code> = „kis a”, <code>H</code> = „nagy H”, <code>E₁</code> = „kontra E”.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Basszuskulcs: nagy C, kis c, c'</h5>
          <p>Három C oktávtávolságra: <code>C</code> az alsó 2. pótvonalon, <code>c</code> a 2. vonalközben és <code>c'</code> a felső 1. pótvonalon.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Violinkulcs: c', c'', c'''</h5>
          <p>Violinkulcsban folytatódik: <code>c'</code> az alsó 1. pótvonalon, <code>c''</code> a 3. vonalközben és <code>c'''</code> a felső 2. pótvonalon.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>A klaviatúra összes oktávja áttekintésben:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Szubkontraoktáv</strong> <code>C₂ – H₂</code> (nemzetközileg <code>C0 – B0</code>): csak a zongora három legmélyebb billentyűje, <code>A₂-től</code> (27,5 Hz).</li>
        <li><strong>Kontraoktáv</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): a legmélyebb basszushangok, pl. a nagybőgő és a basszusgitár <code>E₁</code> hangja (41 Hz).</li>
        <li><strong>Nagy oktáv</strong> <code>C – H</code> (<code>C2 – B2</code>): pl. a cselló mély C-húrja és a gitár mély <code>E</code> hangja.</li>
        <li><strong>Kis oktáv</strong> <code>c – h</code> (<code>C3 – B3</code>): a férfihangok fő tartománya; a hegedű legmélyebb hangja a <code>g</code>.</li>
        <li><strong>Egyvonalas oktáv</strong> <code>c' – h'</code> (<code>C4 – B4</code>): a középső C és a kamarahang, <code>a'</code> = 440 Hz.</li>
        <li><strong>Kétvonalas oktáv</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): magas női hangok, fuvola és hegedű.</li>
        <li><strong>Háromvonalas oktáv</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): piccolo és a szoprán csúcshangjai – az Éj királynője <code>f'''-ig</code> énekel.</li>
        <li><strong>Négyvonalas oktáv</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), fölötte már csak a <code>c'''''</code> (<code>C8</code>), a zongora legmagasabb billentyűje.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Két írásmód, ugyanaz a hang:</strong> Magyarországon – a német nyelvterülethez hasonlóan – a vonásokkal kiegészített nagy- és kisbetűk a szokásosak (Helmholtz-féle írásmód). Nemzetközileg számokkal jelölik az oktávokat, amelyek szintén C-nél váltanak: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Ökölszabály kisbetűknél: vonások száma + 3 = az oktáv száma.</div>
        <div><strong>Ebben az alkalmazásban:</strong> a hangjegyek alatti feliratok az alkalmazásbeállítások „Hangnevek írásmódja” beállítását követik: magyar írásmódnál <code>c'</code>, <code>fisz''</code>, <code>H</code>, nemzetközinél <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Vigyázz a billentyűs hangszereknél és a DAW-oknál:</strong> egyes programok és hangszerek (pl. Ableton Live vagy a Yamaha billentyűsei) a középső C-t nem <code>C4-nek</code>, hanem <code>C3-nak</code> nevezik. A MIDI-szám egyértelmű: a középső C mindig a 60-as hang.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. A kulcsok áttekintése</span>
        <span class="k-ratio-chip">Violin • Basszus • Alt</span>
      </div>
      <h4>Három nézőpont ugyanarra a klaviatúrára</h4>
      <p>
        A narancssárgával jelölt vonal mindig a kulcs <strong>viszonyító hangját, a támaszhangot</strong> mutatja. Ebből az egyetlen ismert hangból minden másik vonal másodpercek alatt levezethető.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Violinkulcs (G-kulcs)</h5>
          <p>A spirál az <strong>alulról 2. vonalat = g' (G4)</strong> öleli körül. Szokásos a dallamhangszereknél (hegedű, fuvola, trombita), az énekben (szoprán/alt) és a zongorista jobb kezénél.</p>
          <p><strong>Emlékeztető a vonalakhoz (alulról felfelé):</strong> <em>e' – g' – h' – d'' – f''</em> („Egy Gólya Hajnalban Dalolva Fürdik.”); vonalközök: <em>f' – a' – c'' – e''</em> („Fáradt A Cica Este.”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Támaszhang: g' (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Basszuskulcs (F-kulcs)</h5>
          <p>A két pont az <strong>alulról 4. vonalat = kis f (F3)</strong> fogja közre. Szokásos a zongorista bal kezénél, csellónál, nagybőgőnél, basszusgitárnál, harsonánál, fagottnál és mély férfihangoknál.</p>
          <p><strong>Emlékeztető a vonalakhoz (alulról felfelé):</strong> <em>G – H – d – f – a</em> („Gazdag Húsleves Délben Friss Asztalon.”); vonalközök: <em>A – c – e – g</em> („Apró Cinke Este Gubbaszt.”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Támaszhang: f (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altkulcs (C-kulcs)</h5>
          <p>A jel közepe pontosan a <strong>3. (középső) vonalra = egyvonalas c' (C4 / középső C)</strong> mutat. A brácsa fő kulcsa, régen a kórusletéteké is.</p>
          <p><strong>Szimmetriafogás:</strong> mivel a középső <code>C4</code> pontosan a közepén ül, a <em>c'</em> a 3., az <em>e'</em> a 4., a <em>g'</em> az 5. vonalon van, lefelé pedig az <em>a</em> a 2., az <em>f</em> az 1. vonalon.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Támaszhang: c' (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Ugyanaz a középső C (C4) köti össze mind a három rendszert:</strong> <strong>violinkulcsban</strong> a c' az <em>alsó</em> 1. pótvonalon, <strong>altkulcsban</strong> pontosan <em>középen (3. vonal)</em>, <strong>basszuskulcsban</strong> pedig a <em>felső</em> 1. pótvonalon van!</div>
        <div><strong>További különleges kulcsok (kitekintés):</strong> a <strong>tenorkulcs</strong> ugyanazt a C-kulcsot egy vonallal feljebb, a 4. vonalra teszi (gyakori a magas cselló-, fagott- vagy harsonarészeknél). Az oktáváló kulcsok (violinkulcs alatta vagy fölötte kis 8-assal) kényelmesen egy egész oktávval tolják el a gitárt vagy a piccolót, pótvonal-káosz nélkül.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Pótvonalak biztos olvasása</span>
        <span class="k-ratio-chip">±3 pótvonalig</span>
      </div>
      <h4>Ki az ötvonalas ketrecből – számolás nélkül</h4>
      <p>
        Ha egy hang magasabb az 5. vonalnál vagy mélyebb az 1. vonalnál, a rendszert csak ennél a hangnál rövid <strong>pótvonalakkal</strong> hosszabbítjuk meg. Ebben az alkalmazásban <strong>mindkét irányban 3 pótvonalig</strong> gyakorolsz – pontosan abban a tartományban, amely az együttes-, zenekari és zongorairodalomban naponta előfordul.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Violinkulcs: 3 pótvonal alulról felfelé</h5>
          <p>Az ábra bal oldalán az alsó 3., 2. és 1. pótvonal (<code>f – a – c'</code>), középen a célvonal, <code>h'</code>, jobb oldalán a felső 1., 2. és 3. pótvonal (<code>a'' – c''' – e'''</code>) látható.</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Basszuskulcs: mély regiszterek és magas fekvések</h5>
          <p>Lefelé 3 pótvonal az <code>E – C</code> hangokon át a kontra A-ig (<code>A₁</code> = <code>A1</code>) ér, felfelé a középső <code>c'</code> után az <code>e'</code> és a <code>g'</code> következik a dallamos cselló- vagy balkézjátékhoz.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Tájékozódási pont számolgatás helyett:</strong> irányonként jegyezz meg két biztos „bóját” – violinkulcsban például alul a <code>c'</code> (1. pótvonal) és az <code>a</code> (2. pótvonal), felül az <code>a''</code> (1. pótvonal) és a <code>c'''</code> (2. pótvonal). A közvetlenül fölöttük vagy alattuk lévő hangot szomszédos lépésként olvasod.</li>
        <li><strong>Vonal- és vonalközminták felismerése:</strong> <em>vonaltól vonalig</em> vagy <em>vonalköztől vonalközig</em> mindig terc van (mint a hármashangzatban!), vonaltól vonalközig szekund. Ez legalább a felét megspórolja a számolásnak.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Módosítójelek és írásmód</span>
        <span class="k-ratio-chip">♯ • ♭ • H és B</span>
      </div>
      <h4>Fekete billentyűk, enharmónia és a H/B csapdája</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fisz</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / B</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kereszt (<code>♯</code>):</strong> pontosan <strong>1 félhanggal</strong> felemeli a törzshangot (egy billentyűvel jobbra). Az <code>F</code> hangból <code>Fisz</code> / <code>F♯</code> lesz.</li>
            <li><strong>Bé (<code>♭</code>):</strong> pontosan <strong>1 félhanggal</strong> leszállítja a törzshangot (egy billentyűvel balra). A <code>G</code> hangból <code>Gesz</code> / <code>G♭</code> lesz.</li>
            <li><strong>Enharmonikus azonosság:</strong> a klaviatúrán például a <code>Fisz (F♯)</code> és a <code>Gesz (G♭)</code> pontosan ugyanaz a fekete billentyű – a kottában azonban a hangnemtől függően más-más fokot látsz!</li>
            <li><strong>Vigyázz, magyar és nemzetközi:</strong> magyarul a C alatti fehér billentyű neve <strong>H</strong>, a leszállított fekete billentyűé <strong>B</strong>. Nemzetközileg (pl. angolul) a fehér billentyű neve <strong>B</strong>, a feketéé <strong>B♭</strong> – franciául, olaszul vagy spanyolul viszont <strong>si</strong> és <strong>si♭</strong>. Az <em>alkalmazásbeállításokban</em> bármikor átválthatsz.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Hangnemek és előjegyzés</span>
        <span class="k-ratio-chip">Lapról olvasás ♮ jellel</span>
      </div>
      <h4>Ha a módosítójelek az egész darabra érvényesek</h4>
      <p>
        Ahelyett, hogy minden egyes hang elé <code>♯</code> vagy <code>♭</code> kerülne, a hangnem állandó módosítójelei közvetlenül <strong>a sor elején, a kulcs mellett</strong> állnak. Ezt a hangot <strong>minden oktávban</strong> módosítják, amíg egy feloldójel (<code>♮</code>) közbe nem lép.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Keresztes hangnemek (sorrend: Fisz – Cisz – Gisz – Disz – Aisz – Eisz)</h5>
          <p><strong>D-dúrban (2♯)</strong> minden <code>F</code> hangból <code>Fisz</code>, minden <code>C</code> hangból <code>Cisz</code> lesz – csak az utolsó hang előtti <code>♮</code> teszi újra fehérré az <code>F-et</code>!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Bés hangnemek (sorrend: B – Esz – Asz – Desz – Gesz – Cesz)</h5>
          <p><strong>Esz-dúrban (3♭)</strong> a <code>B</code>, az <code>Esz</code> és az <code>Asz</code> a sor elején áll, és magától átalakítja az összes megfelelő hangot – amíg egy <code>♮</code> fel nem oldja (mint az utolsó hang előtt: asz helyett a).</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_HU() {
  return `
    <!-- 1. Wie Schall entsteht & was Sinuskurven sind -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hogyan születik a hang</span>
        <span class="k-ratio-chip">kb. 343 m/s</span>
      </div>
      <h4>A levegő rezgésétől a szinuszgörbéig</h4>
      <p>
        Ha megpengetsz egy gitárhúrt vagy dúdolni kezdesz, valami nagyon gyorsan ide-oda rezeg. Ez a remegés apró levegőrészecskéket lök meg – és mint a hullám a vízen, nyomáshullám terjed szét nagyjából <strong>343 méter per másodperc</strong> sebességgel. Amikor eléri a füledet, a dobhártyád pontosan ugyanabban az ütemben rezeg, és az agyad zenét csinál belőle.
      </p>
      <p>
        Képzelj el egy hintát, amely teljesen egyenletesen, rántás nélkül leng előre-hátra: ha ezt a szelíd mozgást az időben felrajzolod, <strong>szinuszgörbe</strong> lesz belőle. Ez minden hang ősi építőköve, és pontosan <strong>egyetlen frekvenciája</strong> van, semmi ráadás. A valódi hangszerek sokkal „göcsörtösebben” rezegnek, mert egyszerre sok további hullámot kevernek.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Tiszta szinuszgörbe (1 frekvencia)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Egészen kerek S-görbe csipkék nélkül – sima és semleges, mint egy hangvilla vagy egy halk fütty.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Valódi hang (alaphang + felhangok)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Sok szinuszgörbe rakódik egymásra. Ezek a csipkék és horpadások adják minden hangszer karakterét.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = a rezgés tempója</strong>
          <span>A <code>65 Hz</code> (mély <code>C2</code>) másodpercenként 65-ször rezeg – valóban <strong>5,24 méter</strong> hosszú hullám a térben! A <code>440 Hz</code> (<code>A4</code>) már csak <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktáv = kétszeres tempó</strong>
          <span>A fülünk arányokban gondolkodik: a <code>220 → 440 Hz</code> (+220 Hz) és a <code>440 → 880 Hz</code> (+440 Hz) ugrás pontosan egyformának hangzik – mindkettő 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitúdó = hangerő</strong>
          <span>Hogy a hullám mekkorát leng ki (decibelben, dB-ben mérve), az hangosabbá vagy halkabbá teszi a hangot. A tempót (a hangmagasságot) ez nem érinti.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Hullámforma = hangszín</strong>
          <span>Sima hullám = lágy, mint a fuvola. Csipkés hullám = harapós és felhanggazdag, mint a torzított elektromos gitár vagy a trombita.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Hallgass bele – oktávugrás és különböző hullámformák C4-en (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Tiszta szinuszgörbe</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Háromszög (lágyabb)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Fűrészfog (harapós)</button>
        </div>
      </div>
    </article>

    <!-- 2. Das Frequenzspektrum -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. A frekvenciaspektrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>A hang ujjlenyomata: mi rejtőzik egyetlen hangban?</h4>
      <p>
        Ha egy zongora és egy gitár pontosan ugyanazt a <code>C4</code> hangot játssza, azonnal hallod a különbséget – pedig a fő frekvencia azonos! A titok a <strong>frekvenciaspektrumban</strong> van: minden természetes hang valójában egyszerre szóló szinuszgörbék egész csapata.
      </p>
      <p>
        A spektrum (vagy a zenelejátszó vizualizációja) röntgenképként mutatja, mely frekvenciák milyen hangosan szólnak bele: a bal szélen áll az alaphang (<code>1×</code>), tőle jobbra világítanak gyorsabb testvérei (a felhangok, <code>2×</code>–<code>10×</code>). Válassz egy hangzást, és hallgasd meg azonnal a különbséget:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Tiszta szinuszhang:</strong> egyetlen oszlop 1×-nél – nulla felhang. Nagyon sima, szinte steril, mert nem színezik magasabb frekvenciák.">▶ Szinuszhang (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Zongora (hangminta):</strong> erős alaphang, hozzá kerek alsó felhangok, amelyek felfelé szelíden elhalkulnak – ezért telt és meleg a zongora.">▶ Zongora-hangminta (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitár (hangminta):</strong> a megpengetett húr jóval több energiát ad a középső és felső oszlopoknak – innen a ragyogás és a pengetés „pattanása”.">▶ Gitár-hangminta (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Vonósok (hangminta):</strong> a vonó a magas felhangokat (6×–10×) is folyamatosan gerjeszti. Ezért csillognak selymesen a vonósok, és ezért hallatszanak ki jól a keverékből.">▶ Vonós-hangminta (C4)</button>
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
          <strong>Tiszta szinuszhang:</strong> egyetlen oszlop 1×-nél – nulla felhang. Nagyon sima, szinte steril, mert nem színezik magasabb frekvenciák.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Szub és basszus (20 – 250 Hz)</strong>
          <span>Lábdob, basszusgitár és alap. Ezeket a hosszú hullámokat gyakran előbb a gyomrodban érzed.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Közép és melegség (250 Hz – 2 kHz)</strong>
          <span>Itt él az ének, a zongora teste és a gitárakkordok. Ha túl sok van belőle, a hangzás hamar „fazékhangú” lesz.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Jelenlét és él (2 – 6 kHz)</strong>
          <span>Mássalhangzók, mint a „t” és a „k”, pengetőkattanás és tisztaság. Itt különösen érzékeny a fülünk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Levegő és csillogás (6 – 20 kHz)</strong>
          <span>Cintányércsillogás, finom lélegzet és selymes térhangzás egészen az emberi hallás felső határáig.</span>
        </div>
      </div>
    </article>

    <!-- 3. Interaktives 3-Spur-Wellenlabor -->
    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktív hullámlabor</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Hullám megállítása</button>
      </div>
      <h4>Hullámhosszok és kevert hullámok élőben</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        A szaggatott vonalak az <strong>alaphang (zöld) 1-1 teljes hullámát</strong> jelölik. Alatta a <strong>2. hang (narancssárga)</strong> rezeg – legalul, a 3. sávban pedig a két hullám valódi <strong>összegét</strong> látod, pontosan úgy, ahogy a dobhártyádat nyomja.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_HU["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktáv (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">N. terc (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">K. terc (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">N. szext (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritónusz (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">K. szekund (16:15)</button>
      </div>
    </div>

    <!-- 4. Stehende Wellen & erweiterte Obertonreihe (1-12) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. A zene természeti törvénye</span>
        <span class="k-ratio-chip">Az alaphang 1×–12×-ese</span>
      </div>
      <h4>Állóhullámok és a felhangsor (1–12. részhang)</h4>
      <p>
        Ha megpengetsz egy két végén rögzített húrt, a végei mozdulatlanok maradnak. Ezért egyszerre rezeg egészben, felekben (kétszer olyan gyorsan), harmadokban (háromszor olyan gyorsan), negyedekben… Így minden egyes hangban a természettől fogva rejtett felhangok egész létrája születik!
      </p>
      <p>
        Koppints a csempékre! Különösen izgalmas a lilával jelölt <strong>7.</strong> és <strong>11.</strong> hang (utóbbi a „havasi kürt fája”): két billentyű <em>között</em> vannak (a 7. nagyjából 31 centtel a b alatt) – maga a hamisítatlan természet.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_HU.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">${ot.num}. részhang</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Miért hangzik a dúr olyan magától értetődően:</strong> a <strong>4 : 5 : 6</strong> részhangok maguktól ragyogó dúr hármashangzatot adnak. A tiszta moll hármashangzat csak jóval feljebb, <strong>10 : 12 : 15</strong>-nél bukkan fel!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_HU.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Teljes sor (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Dúr mag (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Moll mag (10:12:15)</button>
      </div>
    </article>

    <!-- 5. Schwebung (Beats) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akusztikai lebegés</span>
        <span class="k-ratio-chip">Különbség Hz-ben = lüktetés/mp</span>
      </div>
      <h4>Amikor a hullámok „pumpálnak”: hangolás hallás után</h4>
      <p>
        Ha két húr csaknem egyforma magasan szól, a hullámhegyeik hol összefutnak (kétszeres kitérés, tehát hangosabb), hol kevéssel később pontosan egymás ellen dolgoznak (egy pillanatra halk). Ezt a hallható hullámzást („vau-vau-vau”) <strong>lebegésnek</strong> hívjuk. Hogy másodpercenként hányszor lüktet, azt pontosan a <strong>hertzben mért különbség</strong> árulja el! Ha a két húr tökéletesen össze van hangolva, a hullámzás teljesen megnyugszik.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · teljesen nyugodt)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2×/mp)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · gyors vibrálás)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · érdes súrlódás)</button>
      </div>
    </article>

    <!-- 6. Reine Stimmung vs. Gleichstufige Klavier-Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Hangolás és a zongora kompromisszuma</span>
        <span class="k-ratio-chip">+23,5 cent rés</span>
      </div>
      <h4>Miért nincs a világon „teljesen tiszta” hangolású zongora</h4>
      <p>
        A fizika furcsa tréfája: ha 12 tökéletes kvintet (3:2) raksz egymásra, éppen csak egy kicsit túl magasra érsz – nagyjából <strong>23,5 centtel</strong> 7 pontos oktáv fölé! Ha a hangoló a C-dúrt teljesen tisztára hangolná, a távoli hangnemek, például a Fisz-dúr, borzalmasan hamisak lennének.
      </p>
      <p>
        Mai zenénk okos kompromisszuma az <strong>egyenletesen temperált hangolás</strong>: az oktávot egyszerűen 12 pontosan egyforma lépésre osztjuk. Így minden dal minden hangnemben működik – cserébe a nagy terc (C–E) minden zongorán <strong>14 centtel magasabb</strong>, mint a tiszta természetes terc. Hallgasd meg a különbséget az elméleti tiszta hangolás és egy valódi zongora hangmintája között:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Tiszta, természetes hangolás (5:4)</h5>
          <p>Nulla lebegés – simán összeolvad, de nem működik minden hangnemben:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Tiszta terc (5:4 · sima)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Tiszta C-dúr hármashangzat</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Zongora / temperált (+14 cent)</h5>
          <p>Valódi stúdiózongora-hangminták: enyhe csillogás – cserébe mind a 12 hangnemben játszható:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Zongoraterc (hangminta, C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Zongora, C-dúr (hangminta)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_HU(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_HU
    : RHYTHM_INSTRUMENTS_DATA_HU.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Hogyan osztoznak a dobok a frekvenciatartományon:</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Minden hangszer a saját sávjában marad, hogy a groove áttetsző legyen: a <strong>lábdob</strong> alul, a <strong>pergő</strong> középen üt, a <strong>lábcin és a shaker</strong> felül csillog.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Együttes-groove (lábdob + pergő + cin + shaker)</button>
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
      <p><strong>Szerep:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_HU() {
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
function renderSingAndPlayReferenceHTML_HU() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Az összehangolás elve</span>
        <span class="k-ratio-chip">Robotpilóta és fókusz</span>
      </div>
      <h4>Miért botladozik eleinte az egyidejű éneklés és játék</h4>
      <p>
        Ha egyszerre játszol és énekelsz, két teljesen különböző rendszer osztozik ugyanazon az ütemen: a <strong>kezed</strong> (finommozgás, fogásváltás, pengetés vagy billentés) és a <strong>hangod</strong> (légzés, hangmagasság, szöveg). A munkamemóriánk azonban nem tud egyszerre két <em>új</em> folyamatot tudatosan irányítani.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Legalább az egyik rendszer robotpilótán</strong>
          Ha a két szólam „összeakad”, az agyad még mindkettőn tudatosan gondolkodik. A megoldás: előbb a kíséretet (vagy előbb az éneket) sajátítsd el annyira, hogy magától menjen, mint a lépcsőzés.
        </div>
        <div class="physics-fact-item">
          <strong>Előbb a ritmus, aztán a hangmagasság</strong>
          A legtöbb elakadás ritmikai, nem hamis hang! Amint egy szótag két pengetés közé esik, a kéz megtorpan – hacsak az időzítést előbb külön össze nem kapcsoltad.
        </div>
        <div class="physics-fact-item">
          <strong>Előbb dúdolj egy „la” vagy „du” szótagra</strong>
          A dalszöveg rengeteg nyelvi figyelmet köt le. Ha egy részt előbb egyetlen szótagra énekelsz, teljes figyelmed marad az intonációra és a groove-ra.
        </div>
        <div class="physics-fact-item">
          <strong>Közös lüktetés a testben</strong>
          Egy szelíden járó láb vagy egy belső metronóm a közös karmester – nem a hang igazodik a kézhez vagy fordítva, hanem <em>mindkettő</em> a lüktetéshez.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Hatékony gyakorlás 5 lépésben</span>
        <span class="k-ratio-chip">Gyakorlati módszer</span>
      </div>
      <h4>A bevált ötlépéses módszer minden dalhoz</h4>
      <p>
        Ahelyett, hogy az egész dalt újra meg újra elölről próbálnád, és mindig ugyanott botlanál meg, bontsd az összjátékot röviden öt világos fokozatra:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. A beszélgetéspróba (a kéz automatizálása):</strong> 1–2 percig csak a kíséretmintát játszd, amíg közben lazán el nem tudsz számolni 20-ig, vagy rövid beszélgetést folytatni. Ha beszéd közben a kéz megakad, a hangszernek előbb még 5 nyugodt perc kell egyedül.
        </li>
        <li>
          <strong>2. Ritmus beszéddel, ének helyett:</strong> játszd végig az akkordjaidat, és <strong>mondd rá a szöveget pontos ritmusban</strong>, kényelmes beszédhangon. A dallam terhe nélkül azonnal érzed, mely szótagok esnek az ütésekre és közéjük.
        </li>
        <li>
          <strong>3. Kapcsolódási pontok jelölése („szótag találkozik ütéssel”):</strong> írj fel vagy gondolj magadban világos kapcsolódásokat: <em>„Az »éj« szónál fogom a basszushangot”</em> vagy <em>„A »szép« szótag pontosan a 2 és a 3 közötti felfelé pengetésre jön”</em>. Az agy pontos találkozási pontokon tanul!
        </li>
        <li>
          <strong>4. A kíséret erős leegyszerűsítése és 1 ütemes ismétlések:</strong> előbb csak <strong>egyetlen akkordot játssz az 1. ütésre</strong>, és énekeld fölötte végig a frázist. Csak ha ez könnyedén megy, jöjjön hozzá a 3. ütés, később a teljes pengetés- vagy kíséretminta – mindig csak 1–2 ütem ismétlésével!
        </li>
        <li>
          <strong>5. Lassítás (60%) és „néma éneklés”:</strong> csökkentsd jócskán a tempót. A nehéz belépéseknél egy menetben csak fejben, némán gondold végig a dallamot, a következőben dúdold halkan, aztán énekeld szabadon.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Konkrét gyakorlatok a mindennapokra</span>
        <span class="k-ratio-chip">Csináld velünk</span>
      </div>
      <h4>6 célzott összehangoló és függetlenítő gyakorlat</h4>
      <p>
        Már 5–8 perc egy-két ilyen gyakorlattal a dalod előtt érezhetően gyorsabban hat, mint a puszta ismételgetés:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>1. gyakorlat – Beszéd- és számolópróba:</strong> játssz egy egyszerű akkordmenetet (<code>I – V – vi – IV</code>) egyenletes pengetéssel vagy zongoramintával, és közben olvass fel hangosan néhány sort, vagy számolj vissza 20-tól 1-ig. A cél: a groove egy hajszálnyit se inogjon.
        </li>
        <li>
          <strong>2. gyakorlat – Egyetlen akkord horgonynak:</strong> minden akkordot pontosan egyszer szólaltass meg az 1. ütésen (egészkottaként), és a tovább zengő hangzásra énekeld szabadon a versszakot. Ez teret ad a kifejezésnek, a légzésnek és a pontos akkordváltásnak, időnyomás nélkül.
        </li>
        <li>
          <strong>3. gyakorlat – Kitartott alaphang (bordun):</strong> a hangszereden csak az üres alaphangot és a kvintet (<code>C3 + G3</code>) tartsd, és énekelj fölötte egy kis dallamot vagy hangközöket. Tökéletes a hangbiztonsághoz, fogásváltás nélkül.
        </li>
        <li>
          <strong>4. gyakorlat – Előrehozott belépés és offbeat („4 és”-csapda):</strong> a popban és a soulban az ének gyakran fél ütéssel az 1 <em>előtt</em> (a <code>4 és</code>-re) lép be, miközben a gitár vagy a zongora pontosan az 1-en vált. Kopogj egyenes negyedeket, és célzottan csak „és”-re induló frázisokat mondj vagy énekelj.
        </li>
        <li>
          <strong>5. gyakorlat – Vándorló basszus és kitartott énekhang:</strong> játssz a basszusban nyugodt menetet (pl. <code>C – F – G – C</code>), miközben a hangod végig ugyanazt a támaszhangot (<code>G</code>) tartja – az F fölött rövid időre nónaként súrlódik, éppen ezt a feszültséget kell kibírni –, vagy fordítva: tarts egyetlen akkordot, és énekelj hozzá skálahangokat fel és le.
        </li>
        <li>
          <strong>6. gyakorlat – 20 másodperces telefonfelvétel:</strong> vegyél fel a telefonoddal pontosan egy rövid ismétlést. Visszahallgatva azonnal leleplezed, hol tűnik el titokban egy ütés, vagy hol csúszik el egy belépés.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1. gyakorlat: akkordmenet beszédhez</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ 3. gyakorlat: bordun + dallam</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ 4. gyakorlat: lüktetés és előrehozás</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ 5. gyakorlat: a basszus vándorol, a hang marad</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Hangszeres tippek és buktatók</span>
        <span class="k-ratio-chip">Gitár, zongora és ének</span>
      </div>
      <h4>Mire figyelj különösen a hangszereden</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitár: az inga törvénye</strong>
          A pengető kezed mechanikus inga (<em>le – fel – le – fel</em>): énekszünetnél vagy szinkópánál is egyenletesen leng tovább az alkarod a rácsban – csak célzottan kihagysz húrokat, de nem állsz meg.
        </div>
        <div class="physics-fact-item">
          <strong>Zongora: rétegenként építkezz</strong>
          Kezdd csak a <em>bal kézzel (alaphang az 1-en) + énekkel</em>. Aztán vedd hozzá a jobb kéz nyugodt hármashangzatait az 1-en és a 3-on. Az összetett nyolcad-groove-ok vagy ellendallamok a legvégén jönnek.
        </div>
        <div class="physics-fact-item">
          <strong>Válaszd ki a megfelelő hangnemet</strong>
          Ha küzdened kell a magas hangokért, a kezek összehangolása azonnal szétesik. Ne félj a <strong>kápótól</strong> vagy a ±2 félhangos transzponálástól, hogy a hangod ellazultan szóljon.
        </div>
        <div class="physics-fact-item">
          <strong>Tervezd be a levegővételt</strong>
          Gyakran nem egy sor <em>közben</em> botlunk meg, hanem a következő belépése előtt. Tervezz be tudatosan egy negyednyi levegővételi szünetet a refrén elé, miközben a hangszer biztosan visz tovább.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher-tipp útközbenre:</strong> a <strong>Szolmizáció</strong> vagy a <strong>Dallamok</strong> gyakorlatainál előbb énekeld el hangosan a keresett célhangot, és csak aztán koppints – így a hallás, a hang és a fogás közvetlenül összekapcsolódik.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_HU() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Az emberi hang</span>
        <span class="k-ratio-chip">Az első hangszer</span>
      </div>
      <h4>Hogyan működik az emberi hang?</h4>
      <p>Az énekhang három mechanikai-akusztikai rendszert egyesít egyetlen testben. A gitárral vagy a fuvolával ellentétben a „háza” rugalmas: ezredmásodpercek alatt egyszerre változtathatjuk a hangmagasságot, a hangerőt, a felhangtartalmat és a beszédhangokat (magán- és mássalhangzókat).</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. A motor (légzés és támasz)</strong>
          Belégzéskor a <em>rekeszizom</em> kupolája lesüllyed, és helyet teremt a tüdőnek. Énekléskor a has- és a bordaközi izmok adagolva szabályozzák a <em>hangrés alatti légnyomást</em> („légtámasz”), a torok összeszorítása nélkül.
        </div>
        <div class="physics-fact-item">
          <strong>2. A hangkeltő (gége és hangrés)</strong>
          A gégében két <em>hangszalag</em> feszül. Az alulról érkező légnyomás szétnyitja, a feszülésük és a <em>Bernoulli-hatás</em> pedig újra zárja őket (másodpercenként 100–1000-szer). Így felhangokban gazdag nyers jel keletkezik.
        </div>
        <div class="physics-fact-item">
          <strong>3. A rezonátor (toldalékcső és formánsok)</strong>
          A garat, a száj- és az orrüreg megszűri ezt a nyers jelet. A nyelvvel, az állkapoccsal, az ajkakkal és a lágy szájpaddal <em>formánsokat</em> (rezonanciacsúcsokat) tolunk el: így különböztetjük meg a sötét „u”-t a világos „i”-től.
        </div>
        <div class="physics-fact-item">
          <strong>4. Az énekesformáns (~3000 Hz)</strong>
          A mély garat tágításával a képzett klasszikus hangok 2,8–3,2 kHz köré gyűjtik az energiát. Mivel a zenekar ebben a sávban halkul, egy operaénekes szólóhangja teljesen erősítés nélkül is áthatol 80 hangszeren!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Magánhangzós hangzás akkordként</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Regiszterek és technikák</span>
        <span class="k-ratio-chip">Hangszínek</span>
      </div>
      <h4>Hangregiszterek és énektechnikák</h4>
      <p>Attól függően, hogy mely izmok mennyire feszítik a hangszalagokat, és hogy teljes izomtömegük vagy csak a finom nyálkahártyaszéleik rezegnek, alapvetően megváltozik a hang karaktere:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Mellhang (modális regiszter, M1)</strong>
          A hangszalagok teljes tömege együtt rezeg. Az eredmény meleg, földelt, felhanggazdag hang – ez a szokásos beszédhangunk és az erő alapja a mély és középső fekvésben.
        </div>
        <div class="physics-fact-item">
          <strong>Fejhang és falzett (M2)</strong>
          A hangszalagok megnyúlnak és elvékonyodnak; főleg a finom széleik rezegnek. Könnyebb, lebegőbb, fuvolaszerűbb (férfiaknál elkülönülő <em>falzettként</em>, nőknél zökkenőmentesen lírai fejhangként).
        </div>
        <div class="physics-fact-item">
          <strong>Kevert hang (mix / voix mixte)</strong>
          Áthidalja a <em>passaggiót</em> (a mell- és a fejregiszter közötti váltási pontot). Kiegyensúlyozott izomfeszüléssel az átmenet végig szilárd, hirtelen átbillenés nélkül.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          A mellhang uralmának meghosszabbítása a magasabb fekvésbe, erős törzstámasszal és igazított magánhangzókkal – hangos, közvetlen, erős jelenlétű – többnyire kb. d²–f²-ig (nők), illetve a¹–c²-ig (férfiak).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrató</strong>
          A frekvencia és a hangerő természetes, szabályos ingadozása, nagyjából 5–7 Hz-cel, ellazult torokkal. Melegséget ad a hosszú hangoknak, és könnyebben kihallhatóvá teszi az énekest az együttesből.
        </div>
        <div class="physics-fact-item">
          <strong>Scat és felhangéneklés</strong>
          A <em>scat</em> (jazz) ritmikus szótagokkal („shoo-be-doo”) fúvósszólókat utánoz. <em>Felhangénekléskor</em> a szájüreg egy mély alaphang fölött olyan hegyes rezonanciákat formál, hogy a felhangok második, fütyülő dallamként hallhatóvá válnak!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Kórusletét (SATB)</span>
        <span class="k-ratio-chip">Hangfajok és felépítés</span>
      </div>
      <h4>Hogyan oszlik fel egy kórus: SATB és hangfajok</h4>
      <p>A vegyes karok világszerte szokásos összeállítása az <strong>SATB</strong> – a négy fő szólam nevéből, felülről lefelé. Nagyobb kórusokban mind a négy csoportot gyakran tovább osztják I-re (magasabb, világosabb) és II-re (mélyebb, sötétebb), így nyolcszólamú lesz: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Szoprán (S) • terjedelem kb. c¹–c³</strong>
          A legmagasabb női vagy fiúhang. Többnyire a fődallamot viszi, a felső szólamokat vezeti, és ragyogást, fényt ad az akkordnak.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • terjedelem kb. f–e²</strong>
          A mély női hang (vagy mély fiú-, illetve kontratenorfekvés). A harmónia szívét adja (terceket, szeptimeket, súrlódó késleltetéseket), és tömöríti a hangzást a szoprán alatt.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • terjedelem kb. c–a¹</strong>
          A magas férfihang (egy oktávval mélyebben szól, mint ahogy gyakran violinkulcsban írják!). Összeköti a férfi- és a női regisztert, lírai ellendallamokat vagy ragyogó csúcshangokat énekel.
        </div>
        <div class="physics-fact-item">
          <strong>Basszus (B) • terjedelem kb. E–e¹</strong>
          A legmélyebb férfihang, a kórus akusztikai alapja. A basszus adja meg a harmónia alaphangját – ha a basszus tisztán intonál, minden más szólam a helyére kattan fölötte.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzoszoprán, bariton és kontratenor</strong>
          Három fontos köztes hangfaj: <em>mezzoszoprán</em> (a–a², meleg, a szoprán és az alt között), <em>bariton</em> (G–g¹, a leggyakoribb férfihang a tenor és a basszus között) és <em>kontratenor</em> (férfi altfekvés képzett falzettel).
        </div>
        <div class="physics-fact-item">
          <strong>További kórusfajták</strong>
          A <em>női kar (SSAA)</em> és a <em>férfikar (TTBB / barbershop)</em> szűkebb fekvésben énekel, különösen sűrű felhang-összeolvadással. Az egynemű kar a magyar kóruskultúra egyik legfontosabb hagyománya. A modern <em>a cappella popban</em> a dobot egy ütőhangszert utánzó énekes (beatbox) helyettesíti.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Szoprán fekvés</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alt fekvés</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor fekvés</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Basszusalap</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonáció és hallás</span>
        <span class="k-ratio-chip">Tiszta hangolás</span>
      </div>
      <h4>Miért tisztább az a cappella kórus, mint a zongora</h4>
      <p>A zongorát <strong>egyenletesen temperált</strong> módon hangolják: nagy tercei nagyjából 14 centtel (körülbelül egy hetednyi félhanggal) magasabbak a tisztánál, hogy mind a tizenkét hangnemben játszani lehessen. Az énekeseket azonban nem kötik rögzített billentyűk.</p>
      <p>Ha a kórus hangszer nélkül énekel, a szólamok maguktól a természetes, <strong>tiszta frekvenciaarányokhoz</strong> (oktáv 2:1, kvint 3:2, nagy terc 5:4) igazodnak. Amint egy terc valóban lebegés nélkül, tisztán szól, a közös felhangok erősítik egymást – a kórus hirtelen nyugodtabban, teltebben és ragyogóbban szól. Erre épül Kodály kétszólamú énekgyakorlatainak tiszta intonációja is.</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ A szólamok felépülése (basszus → szoprán)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Teljes SATB-kórushangzás</button>
        <button class="btn-tool" data-open-warmup="true">▶ Az „Éneklés” terület megnyitása</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_HU = [{"key":"P1","symbol":"P1","name":"Tiszta prím","semitones":0,"ratio":"1 : 1","ratioExplain":"Az 1 : 1 azt jelenti: a két hang pontosan ugyanolyan gyorsan rezeg. Amíg az 1. hang egyet rezeg, a 2. hang is pontosan egyet – ez ugyanaz a hang.","category":"pure","mood":"Teljes összeolvadás, nyugvópont, azonosság","physics":"A két hang frekvenciája pontosan azonos (pl. 261,6 Hz és 261,6 Hz). A hanghullámok fedik egymást.","songsAsc":"„One Note Samba” (a versszak dallama egyetlen hangon), „Thank You for the Music” (ABBA – az első két szótag)","songsDesc":"Minden ismételt hang a ritmikus hookokban (pl. „Poker Face” – Lady Gaga, az intróban)"},{"key":"m2","symbol":"m2","name":"Kis szekund","semitones":1,"ratio":"16 : 15","ratioExplain":"A 16 : 15 azt jelenti: a magasabb hang csak alig valamivel rezeg gyorsabban a mélyebbnél. A hullámhegyeik csak a magasabb hang 16 (illetve a mélyebb 15) rezgése után találkoznak újra – közben erősen súrlódnak a füledben.","category":"tension","mood":"Rendkívül feszült, leselkedő, titokzatos vagy sürgető (vezetőhang!)","physics":"A hullámok csak a felső hang 16 rezgése után találkoznak újra. A két hang olyan közel van egymáshoz a fülben, hogy jól hallható akusztikai súrlódás (érdesség) keletkezik.","songsAsc":"„A cápa” (főtéma: dá-dam…), „A rózsaszín párduc” (felütés), „Für Elise” (váltóhangként: E–Disz–E)","songsDesc":"„Für Elise” (Beethoven – az első két hang: E → Disz), „Joy to the World” (az első lépés lefelé)"},{"key":"M2","symbol":"M2","name":"Nagy szekund","semitones":2,"ratio":"9 : 8","ratioExplain":"A 9 : 8 azt jelenti: a mélyebb hang 8 rezgésére a magasabb hang pontosan 9 rezgése jut. Még közel vannak egymáshoz, de már tiszta, nyitott dallamlépésként szólnak.","category":"major","mood":"Természetes lépés, elbeszélő, nyitott, egy dallam kezdete","physics":"A 9:8 arány úgy születik, hogy két tiszta kvintet egymásra rakunk, és levonunk belőlük egy oktávot. Olyan, mint egy szelíd mozdulat az alaphangtól elfelé.","songsAsc":"„János bácsi” (az első két hang), „Boldog szülinapot” („Happy Birthday” – a második és a harmadik hang között), „Csendes éj”","songsDesc":"„Yesterday” (The Beatles – „Yes-ter-day”), „Mary Had a Little Lamb”"},{"key":"m3","symbol":"m3","name":"Kis terc","semitones":3,"ratio":"6 : 5","ratioExplain":"A 6 : 5 azt jelenti: amíg a mélyebb hang 5-öt rezeg, a magasabb 6-ot. Egyszerű, szabályos arány, amely a fülünknek lágynak és harmonikusnak tűnik.","category":"minor","mood":"Elgondolkodó, meleg, melankolikus, de földközeli és bensőséges is","physics":"A 6:5 még nagyon sima arány (konszonancia), de szűkebb, mint a nagy terc – minden moll akkord alapreceptje.","songsAsc":"„Seven Nation Army” (The White Stripes – a basszusriff első ugrása), „Greensleeves”, „Smoke on the Water” (első lépés)","songsDesc":"„Zsipp-zsupp, kender-zsupp”, a kakukk hívása az erdőben, „Hey Jude” (The Beatles – „Hey Jude”)"},{"key":"M3","symbol":"M3","name":"Nagy terc","semitones":4,"ratio":"5 : 4","ratioExplain":"Az 5 : 4 azt jelenti: a mélyebb hang 4 hullámára a magasabb pontosan 5 hulláma jut. Mivel az 5 és a 4 ilyen kis szám, a két hang meleg, ragyogó dúr hangzássá olvad össze.","category":"major","mood":"Ragyogó, barátságos, meleg, bizakodó (minden dúr akkord szíve)","physics":"Az 5:4 arány már a természetes felhangsor 5. hangjaként magától megjelenik minden énekelt vagy pengetett hangban.","songsAsc":"„Boci, boci tarka”, „Oh When the Saints”, „Morning Has Broken” (Cat Stevens), „Kumbaya”","songsDesc":"„Summertime” (Gershwin), „Swing Low, Sweet Chariot”, „Sors-szimfónia” (Beethoven – 5. szimfónia)"},{"key":"P4","symbol":"P4","name":"Tiszta kvart","semitones":5,"ratio":"4 : 3","ratioExplain":"A 4 : 3 azt jelenti: amíg a mélyebb hang 3-at rezeg, a magasabb pontosan 4-et. A két hullám már minden 3. hullámhegy után újra ugyanabban a pontban találkozik!","category":"pure","mood":"Felszólító, ünnepélyes, fanfárszerű, nyitott","physics":"A kvart a kvint megfordítása az oktávon belül, aránya a nagyon sima 4:3. Önmagában rendkívül stabil, basszus fölött azonban a tercre oldódást kívánhatja.","songsAsc":"„Nászinduló” (Wagner: Lohengrin), „Marseillaise” (a felütés után), „Harry Potter” (Hedvig témája – első ugrás), „Amazing Grace”","songsDesc":"„Egy kis éji zene” (Mozart – első hangköz), „Ó, jöjjetek, hívek” („Adeste fideles”)"},{"key":"TT","symbol":"TT","name":"Tritónusz (bővített kvart / szűkített kvint)","semitones":6,"ratio":"kb. 45 : 32","ratioExplain":"A 45 : 32 azt jelenti: a két hullám alig talál közös ritmust – csak 32, illetve 45 rezgés után találkoznak újra. Ezt a folytonos egymásnak futást a fülünk sercegő feszültségként hallja!","category":"tension","mood":"Lebegő, rejtélyes, villanyozó, feloldatlan","physics":"Zongorán pontosan kettéosztja az oktávot (6 félhang). Mivel a hullámoknak nincs egyszerű közös többszörösük, markáns súrlódás keletkezik, amely a domináns szeptimakkordban (V7) a zene motorja.","songsAsc":"„A Simpson család” (főcímdal: „The Simp-sons”), „Maria” (West Side Story)","songsDesc":"„Black Sabbath” (az intró riffje), „YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Tiszta kvint","semitones":7,"ratio":"3 : 2","ratioExplain":"A 3 : 2 azt jelenti: a magasabb hang pontosan másfélszer (1,5×) olyan gyorsan rezeg, mint az alaphang. Alul 2 hosszú hullámra felül pontosan 3 rövidebb jut – ezért olyan sziklaszilárd és tiszta a kvint!","category":"pure","mood":"Hősies, erőteljes, földelt, kristálytiszta (a power chordok alapja)","physics":"Az oktáv után a legegyszerűbb számarány (3:2). A felső hang pontosan 1,5-szer olyan gyorsan rezeg, mint az alaphang – ezért szólnak tisztán a kvintek (power chordok) még torzított elektromos gitáron is.","songsAsc":"„Ábécédé, rajtam kezdé” („Twinkle, Twinkle, Little Star”), „Star Wars” (főtéma), „Imigyen szóla Zarathustra”","songsDesc":"„A Flintstone család” (Frédi és Béni), „Trónok harca” (főcímzene – első ugrás lefelé)"},{"key":"m6","symbol":"m6","name":"Kis szext","semitones":8,"ratio":"8 : 5","ratioExplain":"A 8 : 5 azt jelenti: az alaphang 5 rezgésére a felső hang 8 rezgése jut. A minta lágy, tágas ívű, enyhén vágyakozó színnel.","category":"minor","mood":"Vágyakozó, drámai, keserédes, filmszerűen romantikus","physics":"A nagy terc megfordítása (8:5). Tágas dallami teret köt össze lágy moll színnel.","songsAsc":"„The Entertainer” (Scott Joplin – a felütés után), „In My Life” (The Beatles – gitárintró)","songsDesc":"„Love Story” (filmzene: Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Nagy szext","semitones":9,"ratio":"5 : 3","ratioExplain":"Az 5 : 3 azt jelenti: amíg a mélyebb hang 3-at rezeg, a magasabb 5-öt. A kis számok, az 5 és a 3 miatt ez a nagy hangköz különösen meleg, kerek és barátságos.","category":"major","mood":"Lendületes, jószívű, pásztori, hívogató","physics":"Az 5:3 arány a kis terc közeli rokona, nagyon lágy és énekelhető.","songsAsc":"„My Bonnie Lies Over the Ocean”, Esz-dúr noktürn op. 9 no. 2 (Chopin – a kezdete), „Dashing Through the Snow” (Jingle Bells)","songsDesc":"„Music of the Night” (Az operaház fantomja), „Man in the Mirror” (Michael Jackson – „I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"Kis szeptim","semitones":10,"ratio":"16 : 9","ratioExplain":"A 16 : 9 (a természetes hangsorban 7 : 4 is) azt jelenti: a felső hang már csaknem az oktáv kétszeres sebességénél jár (a 18:9 volna 2:1), de éppen alatta marad. Ettől lesz jellegzetesen laza, bluesos és soulos húzása.","category":"tension","mood":"Bluesos, laza, lélekkel teli, szelíd húzással lefelé","physics":"A természetes hangsorban a természetes szeptim aránya egyenesen 7:4. Elveszi a zene szigorúságát, és laza groove-ot ad a bluesnak, a funknak és a jazznek.","songsAsc":"„The Winner Takes It All” (ABBA), „Somewhere” (West Side Story – „There’s a place for us”), „Star Trek” (eredeti főcím)","songsDesc":"„Watermelon Man” (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Nagy szeptim","semitones":11,"ratio":"15 : 8","ratioExplain":"A 15 : 8 azt jelenti: már csak egy parányi lépés hiányzik a 16 : 8-hoz (vagyis a 2 : 1-hez, az oktávhoz!). Mivel a két hang majdnem – de még nem egészen – oktávként rezeg, finom, csillámló súrlódás keletkezik.","category":"tension","mood":"Álmodozóan lebegő (maj7 akkordban) vagy hegyesen súrlódó (önmagában)","physics":"Csak egy félhanggal van az oktáv alatt (15:8). Önmagában erősen súrlódik, dúr hármashangzatba ágyazva (Cmaj7) viszont súlytalan lounge- vagy filmzeneként szól.","songsAsc":"„Take On Me” (a-ha – a refrénben), „Superman” (középrész)","songsDesc":"„I Love You” (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Tiszta oktáv","semitones":12,"ratio":"2 : 1","ratioExplain":"A 2 : 1 azt jelenti: a magasabb hang pontosan kétszer olyan gyorsan rezeg, mint az alaphang (a hullámhossza pontosan feleakkora). Minden hosszú hullámra pontosan 2 rövid jut – szinte egyetlen hanggá olvadnak össze!","category":"pure","mood":"Tágasság, ragyogás, lekerekítés – ugyanaz a hang magasabb szinten","physics":"Pontosan kétszeres frekvencia (2:1). Ha férfiak nőkkel vagy gyerekekkel „együtt” énekelnek egy dalt, többnyire maguktól is oktávtávolságban éneklik.","songsAsc":"„Somewhere Over the Rainbow” (Óz, a csodák csodája), „Singin’ in the Rain”","songsDesc":"„Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"Kis nóna","semitones":13,"ratio":"32 : 15","ratioExplain":"A 32 : 15 azt jelenti: a felső hang valamivel több mint kétszer olyan gyorsan rezeg, mint az alaphang (oktáv + kis szekund). A bonyolult arány drámai, tüzes feszültséget kelt.","category":"tension","mood":"Egzotikus, drámai, rendkívül feszült (flamenco- és jazzfeszültség)","physics":"Egy oktáv és egy kis szekund. A nagy távolság miatt valamivel nyitottabb, mint a szűk kis szekund, de megőrzi sötét élét.","songsAsc":"Alterált jazzdominánsok (V7♭9) és flamenco-gitárfutamok","songsDesc":"Drámai filmzenei hangsúlyok"},{"key":"M9","symbol":"M9","name":"Nagy nóna","semitones":14,"ratio":"9 : 4","ratioExplain":"A 9 : 4 azt jelenti: amíg a mély alaphang 4-et rezeg, a magas hang 9-et (több mint kétszer olyan gyors). Ettől nagyon nyitott, nemes és lebegő a hangzása.","category":"major","mood":"Levegős, modern, nemesen lebegő (pop- és neo soul-szín)","physics":"Egy oktáv és egy nagy szekund (vagy két tiszta kvint egymáson: C → G → D). Csillogó, tágas hangzást ad az akkordoknak (add9 / maj9).","songsAsc":"„Every Breath You Take” (The Police – a gitár-arpeggio pontosan ezt a messzire nyújtott nónát használja!)","songsDesc":"Modern pop- és R&B-zongorafelrakások"}];
const CADENCE_ENCYCLOPEDIA_HU = [{"id":"authentic","category":"classic","name":"A klasszikus teljes kadencia","formula":"I – IV – V – I","tag":"Alap és támpont","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Egy egész novellát mesél el négy ütemben: az **I (tonika)** bemutatja az otthont. A **IV (szubdomináns)** kinyitja az ajtót, és elindul. Az **V (domináns)** a vezetőhanggal a legnagyobb feszültséget teremti, az **I** pedig megnyugtatóan feloldja ezt a feszültséget.","songs":["„Twist and Shout” – The Beatles (I – IV – V)","„La Bamba” – Ritchie Valens","„Three Little Birds” – Bob Marley","Szinte minden klasszikus gyerekdal és sok népszerű dal"]},{"id":"plagal-amen","category":"classic","name":"A plagális zárlat („ámen-zárlat”)","formula":"I – IV – I","tag":"Meleg és emelkedett","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"A feszültséggel teli dominánssal (**V**) ellentétben a **IV**-ből hiányzik a tonikára törő, éles vezetőhang. Ezért a **IV → I** lépés nem drámaian kiélezett, hanem lágy, vigasztaló és szinte ünnepélyes – klasszikusan a korálok végi „ámenként” ismerjük.","songs":["„Hey Jude” – The Beatles (hosszú „na-na-na” befejezés, ♭VII–IV–I)","„Let It Be” – The Beatles (közjáték, F–C)","Hagyományos gospel- és egyházi zárlatok („ámen”)"]},{"id":"half-cadence","category":"classic","name":"A félzárlat (nyitott kérdés)","formula":"I – IV – ii – V","tag":"Feszültségív","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Az a frázis, amely a **dominánson (V)** áll meg, olyan, mint egy kettőspont a mondatban: „…⁠és mindjárt történik valami!” A versszakban vagy a pre-chorusban a félzárlat gondoskodik arról, hogy a refrén belépése az **I**-en felszabadulásként robbanjon.","songs":["Klasszikus szonáták nyitótételei (Mozart, Haydn)","Szinte minden poppre-chorus a nagy refrén előtt","„Örömóda” – Ludwig van Beethoven (az első sor vége)"]},{"id":"pachelbel","category":"classic","name":"A Pachelbel-szekvencia","formula":"I – V – vi – iii – IV – I – IV – V","tag":"A barokktól a popig","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Zseniális basszusmenet 1700 tájáról: a basszus felváltva egy kvartot esik és egy szekundot emelkedik (**C → G → A → E → F → C**), mielőtt az **F → G** visszavezet a tonikára. Minden lépés hézag nélkül kapcsolódik a következőhöz, így az egész nyolcakkordos lánc egyszerre megnyugtató és végtelenül előrehajtó.","songs":["„D-dúr kánon” – Johann Pachelbel","„Basket Case” – Green Day","„Memories” – Maroon 5","„Go West” – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"A „négyakkordos” pophimnusz","formula":"I – V – vi – IV","tag":"Popklasszikus","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Az elmúlt 50 év talán legsikeresebb akkordmenete! A trükk: a közepén egy **álzárlat (V → vi)** rejtőzik, ez hozza a szívfájdalmat és az érzelmet. És mivel nem az **I**-en, hanem a nyitott **IV**-en végződik, sosem nyugszik meg teljesen – az ember végtelen körben hallgatná a refrént.","songs":["„Let It Be” – The Beatles (versszak)","„Someone Like You” – Adele (refrén)","„With or Without You” – U2","„No Woman, No Cry” – Bob Marley","„Don’t Stop Believin’” – Journey"]},{"id":"doowop","category":"pop","name":"Az 50-es évek menete / soul-akkordmenet","formula":"I – vi – IV – V","tag":"Soul és retró","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"A ragyogó tonikáról (**I**) lágyan siklunk a rokon párhuzamos mollra (**vi**) – a kettő három hangjából kettő közös! Utána a **IV** és az **V** ellenállhatatlan vonzást épít vissza az elejére.","songs":["„Stand By Me” – Ben E. King","„Every Breath You Take” – The Police","„Unchained Melody” – The Righteous Brothers","„Happiness Is a Warm Gun” – The Beatles (befejezés)"]},{"id":"sad-pop","category":"pop","name":"Az érzelmes, mollban induló menet","formula":"vi – IV – I – V","tag":"Mélabú és erő","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Érdekes: pontosan ugyanaz a négy akkord, mint az „I – V – vi – IV” menetben – de a kör a **párhuzamos mollon (vi)** kezdődik. Ettől az alaphangulat a ragyogó derűből azonnal tűnődő vágyakozásba vált, pedig az **I** és az **V** ismét hatalmas energiát épít.","songs":["„Zombie” – The Cranberries (Em – C – G – D)","„Save Tonight” – Eagle-Eye Cherry","„Numb” – Linkin Park","„Despacito” – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"A nosztalgikus moll szubdomináns","formula":"I – IV – iv – I","tag":"Keserédes és hollywoodi","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Az összhangzattan egyik legmeghatóbb trükkje: előbb derűsen a **IV (F-dúr)** felé megyünk, de aztán pontosan ez az akkord váratlanul **iv (f-moll)** színt ölt – ennek neve *modal interchange* (kölcsönzés a c-mollból). Közben az **A** hang egy félhanggal **Asz**-ra süllyed, és gyengéden visszahúz a tonika **G** hangjához.","songs":["„In My Life” – The Beatles","„Don’t Look Back in Anger” – Oasis (pre-chorus: F → Fm → C)","„Wake Me Up When September Ends” – Green Day","Klasszikus Disney-balladák és régi filmek stáblistái"]},{"id":"creep-chromatic","category":"pop","name":"A kromatikus fokozás („Creep”)","formula":"I – III7 – IV – iv","tag":"Szívfájdító klasszikus","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Figyelj a rejtett belső szólamra: a C-dúrban (**I**) ott a **G**, a szokatlan dúr akkord, az **E7 (III7)** ezt **Gisz**-re emeli, az **F-dúr (IV)** tovább emelkedik az **A**-ra, az **f-moll (iv)** pedig borongósan **Asz**-ra ereszti. Egy észrevétlen dallamvonal (**G → Gisz → A → Asz**) érzelmileg az egész dalt összetartja.","songs":["„Creep” – Radiohead","„The Air That I Breathe” – The Hollies","„Get Free” – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"A „királyi út” (Royal Road, Oudou Shinkou)","formula":"IV – V – iii – vi","tag":"J-pop és animehimnuszok","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Japánban az akkordmenetek királyi útjának tartják: rögtön energikusan a **IV**-en indul, átrohan az **V**-ön, de nem a biztonságos **I**-re érkezik, hanem lebegve siklik át a **iii**-on és a **vi**-on. Ez megakadályozza a végleges megnyugvást, és megteremti a modern filmzenék jellegzetes, eufórikusan vágyakozó érzését.","songs":["„Kimi wa Rock o Kikanai” – Aimyon (J-pop, refrén)","„Never Gonna Give You Up” – Rick Astley (refrén)","Számtalan anime-főcím és Nintendo-játékzene (pl. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"A késleltetés feloldása (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Elegáns feszültség","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"A **Vsus4** akkordban a domináns nagy tercét (G-dúrban a **H**-t) rövid időre visszatartjuk, és a kvarttal (**C**) helyettesítjük. Ettől lebegő, fémes feszültség keletkezik, amely a következő ütésen az apró **C → H** lépéssel felszabadítóan a valódi dominánsra (**V**), majd az **I**-re oldódik.","songs":["„Crazy Little Thing Called Love” – Queen","„Pinball Wizard” – The Who"]},{"id":"deceptive","category":"epic","name":"Az álzárlat","formula":"I – IV – V – vi","tag":"Érzelmi csavar","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Az **I – IV – V** után az agyunk 100%-ig arra van beállítva, hogy a feloldó dúr akkordot (**I**) hallja. A vezetőhang valóban feloldódik a C alaphangra – de alatta a basszus **C** helyett **A**-t játszik (C-dúr helyett a-moll). Az eredmény: meglepő, elgondolkodtató, libabőrös pillanat.","songs":["„Hallelujah” – Leonard Cohen („the minor fall, the major lift…” résznél)","„Livin’ on a Prayer” – Bon Jovi","Számos filmzenei csúcspont (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"A „Mario-kadencia” (győzelmi fanfár)","formula":"I – ♭VI – ♭VII – I","tag":"Videójáték és fanfár","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Itt a **♭VI (Asz-dúr)** és a **♭VII (B-dúr)** személyében hirtelen két erőteljes dúr akkord bukkan fel a moll világából. Amikor a basszus hősiesen, egészhanglépésekben menetel felfelé (**Asz → B → C**), azonnal megszületik a győzelem, a kaland és a teljesített pálya diadalmas érzése!","songs":["„Super Mario Bros.” – pályateljesítő fanfár (Nintendo)","„With a Little Help from My Friends” – The Beatles / Joe Cocker (befejezés)","„P.S. I Love You” – The Beatles, valamint klasszikus rockbefejezések"]},{"id":"mixolydian-rock","category":"epic","name":"A stadionrock kadenciája (mixolíd)","formula":"I – ♭VII – IV – I","tag":"Rock és groove","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Semmi hegyes vezetőhang, semmi merev, iskolás zárlat: a **♭VII (B-dúr – a h vezetőhang helyett b hanggal)** földszagú, lázadó rockkaraktert ad a C-dúrnak (mixolíd skála). Az **I**-ről lazán egy egészhanggal lejjebb esünk a **♭VII**-re, majd a **IV**-en át súlyosan hazagördülünk.","songs":["„Sweet Child o’ Mine” – Guns N’ Roses","„Sympathy for the Devil” – The Rolling Stones","„Hey Jude” – The Beatles (a refrén befejezése)","„Royals” – Lorde"]},{"id":"andalusian","category":"epic","name":"Az andalúz kadencia","formula":"vi – V – IV – III7","tag":"Flamenco és dráma","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Évszázadok óta a szenvedély és a dráma megtestesítője: a basszus feltartóztathatatlanul, fokról fokra csúszik lefelé (**A → G → F → E**), míg a tüzes dúr akkord, az **E7 (III7)** élesen felfelé nem rántja a tekintetet, és újra lángra nem lobbantja a körforgást.","songs":["„Hit the Road Jack” – Ray Charles","„Smooth Criminal” – Michael Jackson","„Sultans of Swing” – Dire Straits (versszak)"]},{"id":"jazz251","category":"jazz","name":"A jazz ii–V–I fordulata","formula":"ii – V7 – I – I","tag":"Jazz és groove","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"A jazzben és a soulban a szokásos IV helyett gyakran a lágy párhuzamos szubdomináns áll (**ii**, C-dúrban: Dm). A **ii**-ről a **V7**-re, majd az **I**-re a basszus mindig egy tiszta kvintet esik (D → G → C) – ez a nyugati zene legtermészetesebb gravitációs mozgása.","songs":["„Sunday Morning” – Maroon 5 (az egész dal szinte csak ii – V7 – I!)","„Autumn Leaves” – jazz-sztenderd","„Fly Me to the Moon” – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"A swing alapmenete (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing és sztenderdek","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Az 50-es évek menetének felnőtt jazztestvére: az **Imaj7 (Cmaj7)** nagy szeptimje csillogó fénnyel nemesíti az otthont, mielőtt a **vi → ii → V7** a kvintkör mentén vajpuhán végigringatózik az ütemen.","songs":["„I Got Rhythm” – George Gershwin (rhythm changes)","„Blue Moon” – Richard Rodgers","„Heart and Soul” – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"A tritónuszhelyettesítés","formula":"ii – ♭II7 – I – I","tag":"A jazz titkos fegyvere","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Miért játszhatunk C-dúrban a **G7 (V7)** helyett egyszerűen **Desz7-et (♭II7)**? Mert mindkét akkord pontosan ugyanazt a **tritónuszt (F és H / Cesz)** hordozza magában! Közben a basszus vajpuhán, félhanglépésekben siklik lefelé: **D → Desz → C**.","songs":["„The Girl from Ipanema” – Antônio Carlos Jobim","Jellegzetes záró fordulatok a lo-fi hiphopban, a neo-soulban és a gospelben"]},{"id":"blues12","category":"jazz","name":"A blueskadencia (domináns blues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues és rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"A klasszikus összhangzattanban elsősorban az V hordozza a kis szeptimet (**V7**). A blues felrúgja ezt a szabályt, és mindhárom alapakkordnak (**I7, IV7, V7**) megadja a nagy terc és a kis szeptim nyers, földszagú súrlódását – pontosan ebből születik az utánozhatatlan bluesérzés.","songs":["„Johnny B. Goode” – Chuck Berry","„Hound Dog” – Elvis Presley","„Sweet Home Chicago” – Robert Johnson / Blues Brothers"]}];
const CHORDS_ENCYCLOPEDIA_HU = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Hármashangzat • 1. szint","formula":"1 – 3 – 5","name":"Dúr hármashangzat (C / Cmaj)","notesC":"C · E · G","structure":"nagy terc (4 félhang) + kis terc (3 félhang)","character":"Világos, stabil, nyitott és nyugvó. Akusztikailag a legkiegyensúlyozottabb hármashangzat, mert hangjai közvetlenül az alaphang első felhangjaiból (4:5:6) származnak.","usage":"Szinte minden dúr darab otthona és záróakkordja (tonika, I), ragyogó refrének, himnuszok és népdalfeldolgozások.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Hármashangzat • 1. szint","formula":"1 – ♭3 – 5","name":"Moll hármashangzat (Cm / Cmin)","notesC":"C · Esz · G","structure":"kis terc (3 félhang) + nagy terc (4 félhang)","character":"Meleg, elgondolkodó, szelíden mélabús vagy komoly. Már egyetlen félhanggal mélyebb terc is megfordítja az egész alaphangulatot.","usage":"Tonika a moll darabokban (i), valamint az érzelmes vi. fok számtalan popballadában.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Hármashangzat • 1. szint","formula":"1 – ♭3 – ♭5","name":"Szűkített hármashangzat (C° / Cdim)","notesC":"C · Esz · Gesz","structure":"kis terc (3 félhang) + kis terc (3 félhang)","character":"Szűk, feszült, nyugtalan és titokzatos. Az alaphang és a ♭5 között ott a feszültséggel teli tritónusz (6 félhang), amely sürgetően oldást keres.","usage":"Vezetőhangos akkord a dúr VII. fokán (vii°) és a moll II. fokán (ii°), valamint drámai átmenőakkord.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Hármashangzat • 1. szint","formula":"1 – 3 – ♯5","name":"Bővített hármashangzat (C+ / Caug)","notesC":"C · E · Gisz","structure":"nagy terc (4 félhang) + nagy terc (4 félhang)","character":"Lebegő, álmodozó, szürreális és enyhén hátborzongató. Mivel minden távolság egyforma (az oktáv szimmetrikus harmadolása), a fül egy pillanatra elveszíti a talajt.","usage":"Kromatikus átmenetek felfelé (pl. C → C+ → C6 → C7), Beatles-balladák („Oh! Darling”), filmzene és álomjelenetek.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Késleltetés • 2. szint","formula":"1 – 4 – 5","name":"Kvartkésleltetés (Csus4 / Csus)","notesC":"C · F · G","structure":"tiszta kvart (5 félhang) + nagy szekund (2 félhang)","character":"Nyitott, várakozó és lebegő – se nem dúr, se nem moll, mert a terc hiányzik, és a 4 lép a helyére (késlelteti).","usage":"Klasszikusan a dúr tercre húz vissza (Csus4 → C). Híres rockriffekből (The Who: „Pinball Wizard”), dicsőítő zenéből, folkból és ünnepélyes befejezésekből.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Késleltetés • 3. szint","formula":"1 – 2 – 5","name":"Szekundkésleltetés (Csus2)","notesC":"C · D · G","structure":"nagy szekund (2 félhang) + tiszta kvart (5 félhang)","character":"Levegős, tágas, tiszta és modern – még nyitottabb és kevésbé sürgető, mint a sus4. Sok teret hagy az éneknek és a dallamnak.","usage":"Akusztikus pop, indie, ambient, gitárarpeggiók (The Police, Coldplay, Tom Petty: „Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Gyakorlati szín • kéthangú","formula":"1 – 5 (– 8)","name":"Power chord (C5)","notesC":"C · G (· C)","structure":"tiszta kvint (7 félhang), tudatosan terc nélkül","character":"Erőteljes, nyers, közvetlen és hangnemileg semleges (se nem dúr, se nem moll). Mivel nem szól benne terc, a felhangok erős gitártorzításnál is összeolvadnak, és nem mosódnak össze.","usage":"A rock, a punk és a metál gerince – egyetlen fogással az egész fogólapon végigcsúsztatható.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Gyakorlati szín • négyeshangzat","formula":"1 – 3 – 5 – 6","name":"Dúr nagy szexttel (C6, sixte ajoutée)","notesC":"C · E · G · A","structure":"dúr hármashangzat + nagy szext (9 félhang)","character":"Napfényes, bájos, nosztalgikus és kellemes – mint egy meleg, régimódi mosoly, a szeptim súrlódása nélkül. (Ugyanazokból a hangokból áll, mint az Am7!)","usage":"Swing, Beatles-befejezések („She Loves You”), hawaii gitár, sanzon, és a maj7 lágy alternatívája a tonikán.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Gyakorlati szín • négyeshangzat","formula":"1 – ♭3 – 5 – 6","name":"Moll nagy szexttel (Cm6)","notesC":"C · Esz · G · A","structure":"moll hármashangzat + nagy szext (9 félhang)","character":"Fanyar, elegáns és enyhén titokzatos: a nagy szext megvilágítja a moll hangzást, a kis terc és a szext között tritónusz van. (Ugyanazokból a hangokból áll, mint az Aø7!)","usage":"Moll szubdomináns hozzáadott szexttel a domináns előtt, moll tonika a jazzben és a bossa novában, valamint film- és krimizenékben.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Gyakorlati szín • négyeshangzat","formula":"1 – 3 – 5 – 9","name":"Add9 akkord (Cadd9)","notesC":"C · E · G · D","structure":"dúr hármashangzat + nagy nóna (14 félhang), szeptim nélkül","character":"Fényes, friss, érzelmes és modern. A sus2-vel ellentétben megmarad a meleg dúr terc; a maj9-cel ellentétben hiányzik a jazzes szeptim.","usage":"A pop és a dalszerző-előadók egyik legkedveltebb akkordja (Oasis: „Wonderwall”, Green Day, akusztikus balladák).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Szeptimakkord • 2. szint","formula":"1 – 3 – 5 – ♭7","name":"Domináns szeptimakkord (C7)","notesC":"C · E · G · B","structure":"dúr hármashangzat + kis szeptim (10 félhang)","character":"Erőteljes, bluesos és előretörő. A nagy terc (E) és a kis szeptim (B) között tritónusz van, amely mágnesként húz a tonikára (F).","usage":"A nyugati harmónia motorja az V. fokon (V7 → I) – a bluesban pedig földszagú alapszín mindhárom fokon (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Szeptimakkord • 2. szint","formula":"1 – 3 – 5 – 7","name":"Nagy szeptimakkord (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"dúr hármashangzat + nagy szeptim (11 félhang)","character":"Selymes, álmodozó, nemes, meleg és lebegő. A nagy szeptim és az oktáv szelíd súrlódása azonnal mélységet és eleganciát ad a dúr hangzásnak.","usage":"Bossa nova, neo-soul, lo-fi beatek, jazzballadák, és nemes tonika- vagy szubdominánsakkord (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Szeptimakkord • 2. szint","formula":"1 – ♭3 – 5 – ♭7","name":"Moll szeptimakkord (Cm7 / Cmin7)","notesC":"C · Esz · G · B","structure":"moll hármashangzat + kis szeptim (10 félhang)","character":"Bársonyos, laza, hűvös és puha. A kis szeptim leveszi a tiszta moll súlyát, kerekké és simulékonnyá teszi.","usage":"Mindenütt jelen van a funkban, az R&B-ben, a soulban és a lo-fiban, és az ii7 – V7 – Imaj7 jazzkadencia klasszikus kezdete.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Szeptimakkord • 3. szint","formula":"1 – ♭3 – ♭5 – ♭7","name":"Félszűkített szeptimakkord (Cm7♭5 / Cø7)","notesC":"C · Esz · Gesz · B","structure":"szűkített hármashangzat + kis szeptim (10 félhang)","character":"Keserédes, vágyakozó, elgondolkodó és nemesen sötét. Kevésbé éles, mint a szűkített, viszont tele van meleg, őszies feszültséggel.","usage":"Minden moll kadencia központi II. foka (iiø7 – V7 – i) – híres az „Autumn Leaves” című dalból, sanzonokból és filmballadákból.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Szeptimakkord • 3. szint","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Szűkített szeptimakkord (C°7 / Cdim7)","notesC":"C · Esz · Gesz · Heszesz (A)","structure":"3 kis terc egymáson (3 + 3 + 3 félhang)","character":"Rendkívül drámai, kiélezett, színpadias – mindjárt két, egymásba fonódó tritónuszt tartalmaz. Teljesen szimmetrikus: mind a 4 hangja lehet alaphang!","usage":"Feszültségfokozó a klasszikus zenében és a némafilmben, kromatikus átmenőakkord (pl. C → Cisz°7 → Dm7) és rugalmas modulációs joker.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Szeptimakkord • 3. szint","formula":"1 – ♭3 – 5 – 7","name":"Moll nagy szeptimmel (Cm(maj7))","notesC":"C · Esz · G · H","structure":"moll hármashangzat + nagy szeptim (11 félhang)","character":"Titokzatos, filmszerű, feszültséggel teli és enyhén kétes. A felső három hangban (Esz–G–H) egy bővített hármashangzat rejtőzik!","usage":"A híres „James Bond”- és film noir záróakkord, valamint a kromatikus moll menetek jellegzetes hangzása („Stairway to Heaven”, „My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz és színezés • 4. szint","formula":"1 – 3 – 5 – 7 – 9","name":"Maj9 akkord (Cmaj9)","notesC":"C · E · G · H · D","structure":"nagy szeptimakkord + nagy nóna (14 félhang)","character":"Dús, csillogó, lebegő és fényűző. Fent egy teljes G-dúr hármashangzat (G–H–D) szól a meleg C-alap fölött.","usage":"Neo-soul, fusion, smooth jazz, R&B, és modern hangszerelések ragyogó, tágas záróakkordja.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz és színezés • 4. szint","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Domináns 7♭9 (C7♭9)","notesC":"C · E · G · B · Desz","structure":"domináns szeptimakkord + kis nóna (13 félhang)","character":"Tüzes, drámai, keletiesen fűszeres és rendkívül oldásra éhes. A C alaphang fölött egy teljes szűkített szeptimakkord áll (E–G–B–Desz)!","usage":"A jazz és a flamenco klasszikus dominánsa egy moll akkord előtt (V7♭9 → i) – ellenállhatatlanul húz a cél felé.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz és színezés • 4. szint","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Domináns 7♯9 • „Hendrix-akkord” (C7♯9)","notesC":"C · E · G · B · Disz","structure":"domináns szeptimakkord + bővített nóna (15 félhang)","character":"Nyers, funkos, harapós és felvillanyozó! Úgy szól, mintha egyszerre lenne dúr és moll, mert lent a nagy terc (E), fent a ♯9 (kis tercként, Eszként halljuk) ütközik össze.","usage":"Jimi Hendrix tette halhatatlanná („Purple Haze”); funk, bluesrock, soul és modern jazzdominánsok.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_HU = {"sec1Tag":"1. Alapelv","sec1Chip":"Tercépítkezés","sec1Title":"Mi az akkord – és hogyan építjük fel?","sec1Lead":"<strong>Akkord</strong> akkor születik, amikor legalább <strong>három különböző hang</strong> egyszerre (vagy közvetlenül egymás után, <em>arpeggióként</em> felbontva) szól, és közös harmóniai egységet alkot. A klasszikus építési elv a <strong>tercépítkezés</strong>: a skála egyik hangjáról indulunk, a következőt átugorjuk, az azutánit felvesszük – így kerül egymásra az alaphang (<code>1</code>), a terc (<code>3</code>), a kvint (<code>5</code>), a négyeshangzatoknál pedig a szeptim (<code>7</code>).","sec1MajorTitle":"Dúr hármashangzat (4 + 3 félhang)","sec1MajorText":"Alul egy <strong>nagy terc</strong> (4 félhang, pl. <code>C → E</code>), fölötte egy <strong>kis terc</strong> (3 félhang, <code>E → G</code>) áll. Együtt tiszta kvintet (7 félhang) feszítenek ki – világosat, tisztát és stabilat.","sec1MinorTitle":"Moll hármashangzat (3 + 4 félhang)","sec1MinorText":"Alul a <strong>kis terc</strong> (3 félhang, <code>C → Esz</code>), felül a <strong>nagy terc</strong> (4 félhang, <code>Esz → G</code>) áll. Kívül ugyanaz a tiszta kvint, de középen egy félhanggal mélyebb hang melegre és elgondolkodóra színezi a hangzást.","sec1BtnBuildMaj":"▶ Dúr felépítése (C – E – G)","sec1BtnBuildMin":"▶ Moll felépítése (C – Esz – G)","sec1BtnCompare":"▶ Közvetlen összehasonlítás: dúr ↔ moll","lexTag":"2. Akkordlexikon","lexChip":"19 meghallgatható típus","lexTitle":"Minden fontos akkordtípus egy helyen","lexIntro":"Szűrj akkordcsalád szerint, és hallgasd meg mindegyik akkordot a <code>C</code> alaphang fölött <strong>egyszerre</strong> megszólaltatva vagy <strong>arpeggióként</strong> felbontva – pontosan az akkordgyakorlatok hat szintjéhez igazítva, a legfontosabb daloskönyvszínekkel kiegészítve.","filterAria":"Akkordtípusok szűrése","filterAll":"Mind","filterTriad":"Hármashangzatok","filterSus":"Sus és szín","filterSeventh":"Szeptimakkordok","filterExtended":"Jazz és színezőhangok","lblNotesC":"Hangok C fölött:","lblStructure":"Felépítés:","lblCharacter":"Hangzáskarakter:","lblUsage":"Gyakorlat és hallási támpont:","btnBlock":"▶ Egyszerre","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Fordítások és törtakkordok","sec3Chip":"Basszus: 1 • 3 • 5 • 7","sec3Title":"Miért változtatja meg a legmélyebb hang az akkord karakterét","sec3Lead":"Amíg egy akkord ugyanazokból a hangokból áll (pl. <code>C, E, G</code>), C-dúr akkord marad – de attól függően, hogy <strong>melyik hang van legalul, a basszusban</strong>, drámaian megváltozik a stabilitása és a mozgásiránya:","sec3Steps":["<strong>Alaphelyzet (<code>basszus: 1</code>, pl. <code>C</code>):</strong> az alaphang van alul (<code>C–E–G</code>). A legstabilabb, földhözragadt, ideális kezdéshez és befejezéshez.","<strong>1. fordítás • szextakkord (<code>basszus: 3</code>, pl. <code>C/E</code>, számozott basszus <code>6</code>):</strong> a terc van a basszusban (<code>E–G–C</code>). Könnyebb, folyékonyabb, és simán köti össze a szomszédos akkordokat.","<strong>2. fordítás • kvartszextakkord (<code>basszus: 5</code>, pl. <code>C/G</code>, számozott basszus <code>6/4</code>):</strong> a kvint van a basszusban (<code>G–C–E</code>). Lebegő és feszült – a domináns előtt gyakran nekifutás a zárókadenciához.","<strong>3. fordítás négyeshangzatoknál (<code>basszus: 7</code>, pl. <code>G7/F</code>, számozott basszus <code>2</code>):</strong> a szeptim van legalul! Szinte kényszerítően húz egy lépéssel lefelé, a célakkord tercére (<code>G7/F → C/E</code>).","<strong>Törtakkordok olvasása (<code>akkord/basszus</code>):</strong> a perjeltől balra az akkord, jobbra a legmélyebb basszushang áll. A <code>C/E</code> egy fordítás; az <code>F/G</code> viszont akkordidegen basszust tesz alá (ez a híres lebegő pophangzás, a <code>G9sus4</code>)."],"sec3BtnRoot":"▶ Alaphelyzet (C)","sec3BtnInv1":"▶ 1. fordítás (C/E)","sec3BtnInv2":"▶ 2. fordítás (C/G)","sec3BtnInv3":"▶ 3. fordítás (G7/F → C/E)","sec3BtnWalkdown":"▶ Lépcsőző basszus lefelé (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatonikus akkordok a fokokon","sec4Chip":"Skála → akkordok","sec4Title":"Mely akkordok vannak benne eleve egy hangnemben","sec4Lead":"Ha egy skála mind a 7 fokára <em>csak a skála saját hangjaiból</em> két tercet építünk, dúr, moll és szűkített akkordok rögzített mintája jön létre – <strong>minden dúr, illetve moll hangnemben ugyanaz!</strong> Koppints egy fokra, és azonnal meghallgathatod:","sec4MajorLabel":"C-dúr (csupa fehér billentyű) – nagybetű = dúr, kisbetű = moll:","sec4MinorLabel":"a-moll (természetes) – ugyanazok a billentyűk, de a vi. foktól számolva:","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • dúr","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • moll","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • dúr","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • dúr","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • moll","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • szűk.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • moll","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • szűk.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • dúr","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (gyakran E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • dúr","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • dúr","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Mind a 7 fok C-dúrban (I → vii° → I)","sec4BtnMinScale":"▶ Mind a 7 fok a-mollban (i → VII → i)","sec5Tag":"5. Színezőhangok, felrakások és szólamvezetés","sec5Chip":"9 • 11 • 13 és szólamvezetés","sec5Title":"Az alapfogástól a nemes hangzásig","sec5Items":["<strong>Mit jelent a 9, a 11 és a 13?</strong> Ha az oktávon (<code>8</code>) túl is számolunk, a <code>2</code>-ből <strong>nóna (9)</strong>, a <code>4</code>-ből <strong>undecima (11)</strong>, a <code>6</code>-ból <strong>tredecima (13)</strong> lesz egy oktávval feljebb – ott alig súrlódnak már az alaphanggal, inkább színként csillognak fölötte.","<strong>A leggyakoribb félreértés – <code>sus2</code>, <code>add9</code>, <code>maj9</code> és <code>9</code>:</strong> a <code>Csus2</code> helyettesíti a tercet (<code>1–2–5</code>). A <code>Cadd9</code> megtartja a tercet, de <em>nincs</em> szeptimje (<code>1–3–5–9</code>). A <code>Cmaj9</code> a <em>nagy</em> szeptimet tartalmazza (<code>1–3–5–7–9</code>), az egyszerű <code>C9</code> viszont a <em>kis</em> szeptimet hozza magával (<code>1–3–5–♭7–9</code>)!","<strong>Vezérhangok (guide tones: terc és szeptim):</strong> a terc (<code>3</code>) és a szeptim (<code>7</code>) határozza meg egy négyeshangzat szinte egész karakterét. A tiszta kvint (<code>5</code>) amúgy is benne van az alaphang felhangjai között, ezért a telt jazz- vagy zenekari felrakásokból gond nélkül elhagyható.","<strong>Szólamvezetés (voice leading):</strong> ahelyett, hogy minden akkordváltásnál az egész kezünk messzire ugrana a billentyűkön vagy a fogólapon, a <strong>közös hangokat fekve hagyjuk</strong>, és a többi szólamot csak 1–2 félhanggal mozdítjuk. Így egy egyszerű popmenet is azonnal nyugodt, profi és énekelhető lesz."],"sec5BtnCompare9":"▶ Összehasonlítás: Csus2 → Cadd9 → Cmaj9","sec5BtnJumpy":"▶ Ugráló alaphelyzetek (C – Am – F – G – C)","sec5BtnSmooth":"▶ Lágy szólamvezetés (ugyanazok az akkordok, a legkisebb utak)","sec6Tag":"6. Puska az akkordjelekhez","sec6Chip":"Jelek olvasása","sec6Title":"Akkordjelek biztos megfejtése a világ bármely kottájában","sec6Intro":"A daloskönyvekben, a Real Bookokban és a popkottákban gyakran több rövidítés is létezik ugyanarra az akkordra. Ez az áttekintés lefordítja a legfontosabb jeleket:","sec6Rows":[{"code":"C","meaning":"Dúr hármashangzat (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Moll hármashangzat (1–♭3–5)"},{"code":"C7","meaning":"Domináns szeptimakkord (dúr + kis 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Nagy szeptimakkord (dúr + nagy 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Moll szeptimakkord (moll + kis 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Szűkített hármashangzat / szűkített szeptimakkord"},{"code":"Cø7 · Cm7♭5","meaning":"Félszűkített szeptimakkord (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Bővített hármashangzat (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Késleltetés: a terc helyén 4, illetve 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Hozzáadott 9 (7 nélkül) · hármashangzat nagy szexttel · törtakkord E basszussal"}],"sec6Note":"<strong>Figyelj a kis- és nagybetűre, valamint a magyar H/B-re:</strong> nemzetközileg a <code>CM7</code> (nagy M) jelentése <em>major 7</em>, a <code>Cm7</code> (kis m) jelentése <em>minor 7</em>. A magyar írásmódban a nemzetközi <code>B</code> neve <code>H</code>, a <code>B♭</code> neve pedig <code>B</code> – az alkalmazás beállításaiban szabadon megválaszthatod az írásmódot.","sec7Tag":"7. Hallásfejlesztő iránytű","sec7Chip":"4 lépéses módszer","sec7Title":"Így ismered fel biztosan az akkordokat a hallásgyakorlatokban","sec7Steps":["<strong>1. Érezd meg az alapszínt:</strong> a hangzás magja világos (dúr), melegen lágy (moll), lebegőn nyitott (sus2/sus4) vagy feszülten szimmetrikus (dim/aug)?","<strong>2. Ellenőrizd a kvintet:</strong> stabil a váz (tiszta 5), nyomottan szűk (♭5 → szűkített / félszűkített) vagy széthúzott, álmodozó (♯5 → bővített)?","<strong>3. Halld ki a szeptimet:</strong> nemes fény lebeg fölötte (<code>maj7</code>), erősen előretör (<code>7</code>), vagy lágyan kerek (<code>m7</code>)?","<strong>4. Fordításoknál énekeld a legmélyebb hangot:</strong> dúdold előbb a basszus legmélyebb hangját, és próbáld ki fejben, stabil alapnak (<code>1</code>), könnyű tercnek (<code>3</code>) vagy lebegő kvintnek (<code>5</code>) érzed-e."],"sec7JumpIntervals":"Hangközök →","sec7JumpCadences":"Kadenciák és harmóniák →","sec7JumpCircle":"Kvintkör →","sec7JumpArranging":"Hangszerelés →"};
const PRODUCTION_REFERENCE_COPY_HU = {"sec1Tag":"1. Frekvenciatérkép","sec1Chip":"63 Hz → 12 kHz","sec1Title":"A frekvenciaspektrum: hol van otthon az egyes hangszer","sec1Lead":"A hallásunk nagyjából <strong>20 Hz és 20 kHz</strong> között működik – de a hangmagasságot és a frekvenciát <strong>logaritmikusan, oktávokban</strong> érzékeljük: a frekvencia megduplázása (pl. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) mindig ugyanakkora lépésnek hallatszik felfelé. Éppen ezért használ az EQ-gyakorlat <strong>rózsazajt (pink noise)</strong>: ez pontosan ugyanannyi energiát oszt minden oktávra. Koppints egy sávra, hogy meghallgasd a kiemelést a zajban vagy a tiszta referenciahangot:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Hang","bands":[{"hz":63,"title":"63 Hz • Szubbasszus","range":"20 – 80 Hz","desc":"Inkább érezni, mint hallani: a lábdob mély alapja, 808-as szub és moziszerű erő. Ha túl sok, azonnal felemészti az egész tartalékot, és kis hangszórókon dübörög."},{"hz":125,"title":"125 Hz • Basszus és nyomás","range":"80 – 180 Hz","desc":"A basszusgitár, a lábdob teste és a mély férfihang melegsége és ereje. Itt dől el, hogy hordoz-e az alap, vagy dübörög."},{"hz":250,"title":"250 Hz • Teltség / sár","range":"180 – 350 Hz","desc":"A gitárok, a zongora és az ének teste – egyben a leggyakoribb <strong>sáros sáv</strong>, ha túl sok hangszer halmozódik itt. Egy finom vágás azonnal rendet tesz."},{"hz":500,"title":"500 Hz • Fa és karton","range":"350 – 750 Hz","desc":"Fás melegség az akusztikus hangszereknél; ha túl sok, a keverék azonnal üreges, papírszerű lesz, „mintha kartondobozból szólna”."},{"hz":1000,"title":"1 kHz • Mag és orr","range":"750 Hz – 1,5 kHz","desc":"Szinte minden dallam központi támpontja – egy egészen kis telefonhangszórón is átjön. Ha túl sok, hamar orrhangú vagy kvákogó lesz."},{"hz":2000,"title":"2 kHz • Jelenlét és attack","range":"1,5–3 kHz","desc":"Beszédérthetőség, pengető koppanása, a pergő csattanása és átütőerő. Ebben a tartományban különösen érzékeny az emberi fül."},{"hz":4000,"title":"4 kHz • Közvetlenség és harapás","range":"3–5,5 kHz","desc":"Mássalhangzók, a gitár harapása és az „orrunk előtti” közelség. Óvatosan adagold: a túl sok hamar elfárasztja a fület."},{"hz":8000,"title":"8 kHz • Csillogás és fény","range":"6 – 10 kHz","desc":"Éles sz-hangok (sziszegés 6–7 kHz körül), a cintányérok csillogása és friss stúdiófény az akusztikus gitáron és az éneken."},{"hz":12000,"title":"12 kHz • Levegő (air)","range":"10 – 16 kHz","desc":"Nyitott, selymes „air”-csillogás az egész keverék fölött – mint egy frissen kinyitott ablak, élesség nélkül."}],"sec2Tag":"2. Az equalizer (EQ) megértése","sec2Chip":"Szűrő • Q-tényező • Vágás és kiemelés","sec2Title":"A 4 szűrőforma és az „előbb takaríts, aztán színezz” szabálya","sec2Lead":"Az <strong>equalizer</strong> alapjában véve egy finom hangerőszabályzó az egyes frekvenciatartományokhoz. Aki ismeri a négy alapformát, azonnal célzottan meghallja a beavatkozásokat:","sec2Items":["<strong>Low-cut (felüláteresztő szűrő):</strong> levág mindent egy határfrekvencia alatt. A keverés legfontosabb takarítószűrője – eltávolítja a fogászajt, a lépészajt és a basszusszemetet az énekről, a gitárokról, a vonósokról és a cintányérokról.","<strong>High-cut (aluláteresztő szűrő):</strong> tompít mindent egy határfrekvencia fölött. Lágyabbá teszi az éles sávokat, vagy finoman hátrébb tolja a háttérszőnyegeket.","<strong>Bell / harangszűrő és Q-tényező:</strong> egy kiválasztott frekvencia körül emel ki vagy vág. A <strong>Q-tényező</strong> határozza meg a szélességet: a <em>kis Q</em> (pl. <code>0,7</code>) szélesen és zeneien formál; a <em>nagy Q</em> (pl. <code>4–6</code>) keskenyen és sebészi pontossággal dolgozik egyes zavaró frekvenciák ellen.","<strong>Low és high shelf (polcszűrő):</strong> az egész mély vagy magas tartományt egyenletesen emeli vagy csökkenti, mint egy szelíd fennsík (pl. +2 dB „air” polc 10 kHz-től).","<strong>Előbb vágj, aztán emelj – és az elfedés:</strong> ha két hangszer ugyanazért a tartományért harcol (pl. a lábdob és a basszus 80–120 Hz között), a mellékszereplő finom <em>csökkentése</em> szinte mindig tisztább, mint a főszereplő végtelen felhúzása."],"sec2BtnLowcut":"▶ A/B: low-cut (380 Hz)","sec2BtnHighcut":"▶ A/B: high-cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: széles Q (0,75)","sec2BtnNarrowQ":"▶ A/B: keskeny Q (4,6)","sec2BtnCutMid":"▶ A/B: középvágás (−11 dB 500 Hz-en)","sec3Tag":"3. Sztereókép és panoráma","sec3Chip":"Bal • Közép • Jobb","sec3Title":"Szélesség anélkül, hogy a keverék szétesne","sec3Lead":"A <strong>panorámában</strong> a hangszereket a teljesen bal (<code>L 100%</code>), a közép (<code>C 0%</code>) és a teljesen jobb (<code>R 100%</code>) között osztjuk el. A különbséget fejhallgatóval vagy két hangszóróval hallod a legjobban:","sec3LeftTitle":"Ami középre (center) való","sec3LeftText":"<strong>A lábdob, a basszus, a pergő és a főének</strong> alkotja a stabil középtengelyt. A mély frekvenciáknak sok energiájuk van – erősen balra vagy jobbra húzva bizonytalanná válnak, és monó rendszereken veszítenek az erejükből.","sec3RightTitle":"Ami balra és jobbra kerülhet","sec3RightText":"<strong>A kísérőgitárok, a zongora és a billentyűk, a kórusok, az ütősök és az ellendallamok</strong> a széleken levegőt adnak az éneknek. A tükörképszerű párok (pl. gitár balra, zongora jobbra) egyensúlyban tartják a mérleget.","sec3Note":"<strong>Ellenőrizd a monó kompatibilitást:</strong> a klubhangosítás, a Bluetooth-hangszórók és a telefonok a bal és a jobb oldalt gyakran <em>monóvá</em> keverik össze. Ha egy rendkívül széles effekt monóban hirtelen üreges vagy vékony lesz, a fázisrészek kioltják egymást.","sec3BtnMono":"▶ 1. Szűk monó keverék (minden középen)","sec3BtnStereo":"▶ 2. Széles sztereó keverék (gitár L · zongora R)","sec3BtnPanSweep":"▶ 3. Panorámamozgás (bal → közép → jobb)","sec4Tag":"4. Mélységi rétegek (közel és távol)","sec4Chip":"Zengés • Delay • Közvetlen hang","sec4Title":"A harmadik dimenzió: mi áll elöl, és mi lebeg a háttérben","sec4Lead":"Egy élő keveréknek három tengelye van: <strong>magasság</strong> (frekvenciák), <strong>szélesség</strong> (panoráma) és <strong>mélység</strong> (elöl ↔ hátul). Az agyunk a térbeli távolságot három egyszerű jelből méri fel:","sec4Steps":["<strong>1. Száraz vagy zengő (dry/wet):</strong> minél több közvetlen, száraz hang érkezik, annál közelebb áll előtted a zenész. A sok zengés (<em>reverb</em>) azonnal hátrébb tolja a jelet a térben.","<strong>2. Világosság (a magasak csillapítása):</strong> a levegő távolról elnyeli a magas frekvenciákat. A magasakban gazdag jel közelinek hat; az enyhén sötétített (high-cut) jel távolabbinak.","<strong>3. Pre-delay és delay az állandó zengés helyett:</strong> egy rövid <em>pre-delay</em> (20–50 ms a lecsengés előtt) térérzet mellett is tisztán elöl tartja az éneket. A ritmikus <em>delay</em> (visszhang) gyakran több mélységet ad, jóval kevesebb sárral, mint a hosszú lecsengés."],"sec4BtnDry":"▶ Közeli és közvetlen (száraz, elöl a keverékben)","sec4BtnWet":"▶ Távoli és lágy (halkabb, sok térzengés)","sec5Tag":"5. Dinamika, kompresszor és headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"A jelszint megszelídítése anélkül, hogy összenyomnánk a zenét","sec5Lead":"A <strong>dinamika</strong> a halk és a hangos részek közötti különbség. A <strong>kompresszor</strong> olyan, mint egy villámgyors, önműködő hangerőszabályzó: finoman elkapja a hangos csúcsokat, hogy a halk részletek jobban hallhatók maradjanak:","sec5Facts":[{"title":"Threshold (küszöb)","text":"Milyen jelszinttől (pl. −18 dBFS) avatkozik be egyáltalán a kompresszor. Ami alatta van, érintetlen marad."},{"title":"Ratio (arány)","text":"Mennyire nyomja le a küszöb fölötti jelszintet: a <code>2:1</code> szelíd, a <code>4:1</code> feszes, <code>10:1</code>-től limiterről beszélünk."},{"title":"Attack (felfutási idő)","text":"Milyen gyorsan kap el: a <em>gyors</em> (1–5 ms) elsimítja a kemény csúcsokat; a <em>lassú</em> (20–40 ms) átengedi az első ütést (punch)."},{"title":"Release (elengedési idő)","text":"Milyen gyorsan tér vissza a jelszint a szokásoshoz – akkor a legzeneibb, ha a dal tempójának groove-jához igazodik."}],"sec5Headroom":"<strong>Headroom és digitális clipping (<code>0 dBFS</code>):</strong> a digitális világban a <code>0 dBFS</code> a kemény plafon – ami fölötte van, durván torzul (clipping). Keveréskor hagyj nyugodtan <code>6 dB</code> tartalékot (headroomot) az összegsávon; csak a végén, egy tisztán beállított <strong>limiter</strong> emeli meg biztonságosan az összhangosságot.","sec6Tag":"6. Lehallgatási gyakorlat és hallásvédelem","sec6Chip":"Fletcher–Munson és szünetek","sec6Title":"Miért védi a füledet és a keveréseidet a halk hallgatás","sec6Steps":["<strong>A hangosságcsapda (azonos hangosságú görbék, Fletcher–Munson / ISO 226):</strong> nagyobb hangerőnél az emberi fül önkéntelenül erősebben érzékeli a mélyeket és a magasakat. Ezért az A/B tesztben az „1 dB-lel hangosabb” szinte mindig jobbnak tűnik – összehasonlításkor tehát mindig egyenlítsd ki a hangerőt!","<strong>Halk ellenőrzés:</strong> tekerd le a keveréket röviden szobai hangerőre. Ha az ének, a pergő és a fődallam tisztán érthető marad, rendben van az egyensúly.","<strong>Hallásvédelem és szünetek:</strong> 30–45 perc összpontosított hallgatás után a fül hozzászokik a túl éles magasakhoz vagy a túl sok basszushoz. Már 5 perc valódi csend újrakalibrálja a hallásodat – és hosszú távon megőrzi a füled egészségét."],"sec6JumpArticle":"Cikk: Test, él és levegő →","sec6JumpPhysics":"Fizika és hangzás →","sec6JumpArranging":"Hangszerelés →"};
const MELODY_REFERENCE_COPY_HU = {"sec1Tag":"1. Lépés, ugrás és dallamvonal","sec1Chip":"Miért maradnak a dallamok a fülünkben","sec1Title":"Mitől felejthetetlen egy dallam","sec1Lead":"A zenetörténet legerősebb dallamai könnyedén énekelhetők – és ez nem véletlen. Egyszerű egyensúlyt követnek: <strong>nyugodt lépések</strong> (szekundok) és kevés, célzott <strong>ugrás</strong>, mint érzelmi felkiáltójel:","sec1LeftTitle":"A lépések viszik a folyamatot","sec1LeftText":"Ha egy dallam túlnyomórészt lépésekben mozog (pl. <code>dó – ré – mi – fá – szó</code>), a fül könnyedén követi, mint egy kimondott mondatot. A lépések közelséget és énekelhetőséget teremtenek.","sec1RightTitle":"Az ugrások tűzik ki a csúcspontokat","sec1RightText":"Egy nagy ugrás felfelé (kvart, kvint, szext vagy oktáv) hirtelen kitárja a teret, és libabőrt okoz – különösen akkor hatásos, ha a dallam utána <strong>ellenkező irányba, lépésekben</strong> egyenlíti ki.","sec1Contours":"<strong>A 4 klasszikus dallamvonal:</strong> <em>boltív</em> (csúcspontig emelkedik, majd nyugodtan ereszkedik – az örökzöld), <em>hullám</em> (szelíden ringatózik fel és le), <em>emelkedő</em> (feszültséget épít a refrénig) és <em>ereszkedő</em> (sóhajtó, megnyugtató).","sec1BtnStepwise":"▶ Énekelhető, boltíves dallam (lépések + célzott ugrás)","sec1BtnJumpy":"▶ Kontraszt: csak tág ugrások (nyugtalan és nehezen megjegyezhető)","sec2Tag":"2. Motívum, variáció és szekvencia","sec2Chip":"3 hangból dal születik","sec2Title":"Ismétlés kis változással: a fülbemászó dallamok titka","sec2Lead":"A <strong>motívum</strong> a legkisebb felismerhető zenei gondolat – gyakran csak 3–5 hang egy megragadó ritmussal (gondolj a legendás <em>ta-ta-ta-táá</em> motívumra Beethoven 5. szimfóniájából). A jó dallamok nem dobnak be kétütemenként új ötletet, hanem <strong>egyetlen motívumot fejlesztenek</strong> tovább:","sec2Items":["<strong>Szó szerinti ismétlés:</strong> a fül szereti a viszontlátást! Ha egy motívumot kétszer hozunk, azonnal rögzül az emlékezetben.","<strong>Szekvencia (lépésenkénti áthelyezés):</strong> ugyanaz a motívum egy fokkal feljebb vagy lejjebb vándorol (pl. <code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>). Így a legnagyobb ismerősség mellett születik előrelendület.","<strong>Ritmikai variáció:</strong> ugyanazok a hangok új ritmusban (szinkópa, pontozás vagy szünet) azonnal frissek, mégis rokonok maradnak.","<strong>Csúcspont (climax):</strong> a harmadik nekifutásra a dallam kitör a mintából, és eléri legmagasabb vagy legkifejezőbb hangját."],"sec2BtnSeq":"▶ Motívumszekvencia (ugyanaz az alakzat emelkedik)","sec2BtnVar":"▶ Motívum + ritmikai variáció (ugyanazok a hangok, új groove)","sec3Tag":"3. Frazeálás és kérdés–felelet","sec3Chip":"Előtag • Utótag • Lélegzet","sec3Title":"A zene írásjelei: miért ugyanolyan fontos a szünet, mint a hang","sec3Lead":"Egy dallam szünetek nélkül olyan, mint egy szöveg pont és vessző nélkül. A dallamok többnyire 2 vagy 4 ütemes <strong>frázisokba</strong> rendeződnek, amelyek úgy működnek, mint egy beszélgetés <strong>kérdéssel (előtag)</strong> és <strong>felelettel (utótag)</strong>:","sec3Steps":["<strong>1. A zenei kérdés (félzárlat):</strong> a domináns (<code>V</code>) egyik feszült hangján végződik – gyakran a <code>ré</code> vagy a <code>ti</code> hangon. A fül azonnal érzi: „Itt még jön valami!”","<strong>2. A lélegzetvételnyi rés (szünet):</strong> egy rövid pillanatnyi csend hagyja hatni a kérdést, levegőt ad a hangnak, és helyet nyit egy kis kísérőfordulatnak.","<strong>3. A zenei felelet (egész zárlat):</strong> átveszi a kérdés elejét, a végén azonban nyugodtan az alaphangra (<code>I</code> / <code>dó</code>) kanyarodik – ez a „megérkeztünk” érzés."],"sec3BtnQuestion":"▶ Nyitott kérdés (feszülten az V-ön végződik)","sec3BtnAnswer":"▶ Lezárt felelet (nyugodtan az I-re érkezik)","sec3BtnPeriod":"▶ Teljes kérdés–felelet periódus","sec4Tag":"4. Akkordhangok és feszültséghangok","sec4Chip":"A dallam találkozik a harmóniával","sec4Title":"Hogyan súrlódnak és oldódnak a dallamhangok az alattuk szóló akkordokon","sec4Lead":"Minden akkord fölött egészen más szerepet játszik a skála 7 hangja – aki hallja ezt a különbséget, azonnal átlátja egy dallam érzelmi magját:","sec4Items":["<strong>Akkordhangok (<code>1, 3, 5</code> – stabil támpontok):</strong> közvetlenül az éppen szóló akkordhoz tartoznak. Ha egy dallam rájuk érkezik (különösen hangsúlyos ütésen), világosan, szilárdan és biztosan szól.","<strong>Átmenő- és váltóhangok:</strong> többnyire hangsúlytalan helyen állnak, és simán kötnek össze két akkordhangot (pl. <code>C – D – E</code> a C-dúr fölött: a <code>D</code> elegánsan vezet <code>C</code>-ről <code>E</code>-re).","<strong>Késleltetés (appoggiatura) – a libabőrös trükk:</strong> egy akkordidegen hang bátran pontosan a <em>hangsúlyos</em> ütésre áll (pl. <code>A</code> a C-dúr fölött), és csak utána oldódik egy lépéssel az akkordhangra (<code>G</code>). Pontosan ez a rövid súrlódás kelt vágyakozást!"],"sec4BtnChordTones":"▶ Csak akkordhangok (stabil, de egyszerű)","sec4BtnPassing":"▶ Átmenőhangokkal és késleltetéssel (élő és érzelmes)","sec5Tag":"5. Dalformák és feszültségív","sec5Chip":"Intro • Versszak • Refrén • Bridge","sec5Title":"Egész dalok építészete","sec5Lead":"Egy egész dal úgy születik, hogy ellentétes dallamrészeket kötünk össze egyetlen drámai ívvé. Ezzel a hat építőelemmel szinte minden pop-, rock- és folkdalban találkozol:","sec5Parts":[{"name":"Intro","role":"Nyitás és hangulat","desc":"Bemutatja a tempót, a hangnemet és a hangszínt – gyakran a központi riffel vagy akkordmintával, még ének nélkül."},{"name":"Versszak (verse)","role":"Történet és építkezés","desc":"Elmeséli a szöveget, és többnyire nyugodtabb, mélyebb énekfekvésben mozog, hogy később legyen még hová emelkedni."},{"name":"Pre-chorus","role":"Feszültségrámpa","desc":"Rövid átvezető rész (2–4 ütem), amely harmóniailag és dallamilag is felpörög, és a lehető legnagyobb várakozást kelti a refrén iránt."},{"name":"Refrén (chorus)","role":"Csúcspont és hook","desc":"A dal érzelmi központja: a legfülbemászóbb dallam, többnyire magasabb fekvés, világos ritmus és teltebb hangszerelés."},{"name":"Bridge (C rész)","role":"Kontraszt és fordulópont","desc":"A 2. refrén után tudatosan kitör (új akkordok, új dallamvonal), hogy a befejező refrén ismét igazán hasson."},{"name":"Outro","role":"Lecsengés és zárókép","desc":"Nyugodtan visszavezeti az energiát, megismétli a hookot, vagy meglepő záróakkordot tesz a végére."}],"sec5FormLink":"Formatan","sec5Note":"<strong>A formatan két nagy klasszikusa:</strong> a modern dalok többnyire a <strong>versszak–refrén formát</strong> használják (pl. <code>intro – V1 – R – V2 – R – bridge – R – outro</code>). A jazz-sztenderdek, a musicalek és sok Beatles-dal (pl. a „Yesterday”) az <strong>AABA formát</strong>: kétszer a főtéma (<code>A</code>), egy ellentétes középrész (<code>B</code> / bridge), majd visszatérés az <code>A</code>-hoz.","sec6Tag":"6. Hallási iránytű a dallamdiktáláshoz","sec6Chip":"4 lépéses módszer","sec6Title":"Így jegyzed meg és ismered fel biztosan a dallamokat","sec6Steps":["<strong>1. Előbb a dallamvonal, ne az egyes hangok:</strong> rajzold fejben, hol emelkedik, ereszkedik vagy ugrik a vonal – pontosan úgy, mint egy kis hegylánc.","<strong>2. Rögzítsd a hangnemben a kezdőhangot és a célhangot:</strong> a viszonyító kadencia után először azt figyeld meg, melyik szolmizációs hangon (<code>dó, mi, szó…</code>) kezdődik a frázis, és hová érkezik.","<strong>3. Válaszd külön a ritmust a hangmagasságtól:</strong> kopogd vagy mondd el fejben előbb a ritmusképletet (nyolcad, negyed, pontozás), aztán töltsd fel hangmagasságokkal.","<strong>4. Rögtön énekeld belül:</strong> aki egyetlen hallgatás után hangtalanul utána tud énekelni egy frázist, annak már ott van a rövid távú memóriájában, és nyugodtan ellenőrizheti minden hangját."],"sec6JumpSolfege":"Szolmizáció és fokok →","sec6JumpIntervals":"Hangközök →","sec6JumpRhythm":"Ritmus és ütemek →","sec6JumpArranging":"Hangszerelés →"};
const COUNTERPOINT_REFERENCE_COPY_HU = {"sec1Tag":"1. Mi az ellenpont?","sec1Chip":"Punctus contra punctum","sec1Title":"Amikor két dallam egyenrangú beszélgetést folytat","sec1Lead":"Az <strong>ellenpont</strong> (kontrapunkt) neve a latin <em>punctus contra punctum</em> kifejezésből ered – szó szerint „pont a pont ellen” (pont = hang). Egy dallam és néma akkordkíséret helyett az ellenpont <strong>két vagy több önálló dallamvonalat</strong> sző úgy egymásba, hogy mindegyik szólam önmagában is énekelhető marad, együtt pedig logikus harmóniákat alkotnak:","sec1LeftTitle":"Homofónia (függőleges)","sec1LeftText":"Egy világos fődallam vezet, a többi szólam zárt akkordszőnyegként követi alatta. Ideális olyan dalokhoz, ahol a szöveg áll a középpontban.","sec1RightTitle":"Polifónia / ellenpont (vízszintes)","sec1RightText":"Több egyenrangú vonal mozog, saját dallamívvel és saját ritmussal. A fül mindegyik szólamot külön is követheti, vagy élvezheti az összjátékukat.","sec1BtnHomo":"▶ Homofónia (dallam + akkordtömbök)","sec1BtnPoly":"▶ Ellenpont (két önálló szólam)","sec2Tag":"2. A 4 szólammozgás","sec2Chip":"A mozgások ábécéje","sec2Title":"Hogyan mozoghat két szólam egymáshoz képest","sec2Lead":"Amint két szólam egyik hangról a következőre lép, pontosan <strong>négy lehetséges mozgásfajta</strong> adódik – ezek döntik el, hogy a szólamok összeolvadnak-e, vagy önállóan ragyognak:","sec2Motions":[{"name":"Ellenmozgás (motus contrarius)","desc":"Az egyik szólam emelkedik, a másik ereszkedik. Az ellenpont szíve: ez teremti a legnagyobb önállóságot és tágasságot."},{"name":"Oldalmozgás (motus obliquus)","desc":"Az egyik szólam fekve marad, miközben a másik mozog. Nyugalmat és világos tájékozódást ad, és ez a kifejező késleltetések alapja."},{"name":"Párhuzamos mozgás (motus parallelus)","desc":"Mindkét szólam azonos távolságban, azonos irányba mozog. Tercekben és szextekben ez meleg és telt – kvintekben és oktávokban a szólamok túlságosan összeolvadnak."},{"name":"Egyirányú mozgás (motus rectus)","desc":"Mindkét szólam ugyanabba az irányba megy, de változó hangközzel (pl. terc → szext). Takarékosan használva megtartja az egyensúlyt."}],"sec2BtnContrary":"▶ Ellenmozgás (nyitás és zárás)","sec2BtnOblique":"▶ Oldalmozgás (egy szólam pihen)","sec2BtnParallel":"▶ Párhuzamos mozgás (meleg tercek)","sec2BtnSimilar":"▶ Egyirányú mozgás (azonos irány, új távolság)","sec3Tag":"3. Konszonancia és a párhuzamok tilalma","sec3Chip":"Hallás, nem bürokrácia","sec3Title":"Miért tilos az ellenpontban a kvint- és oktávpárhuzam","sec3Lead":"Az ellenpont híres szabályai nem száraz kötelességek, hanem alkalmazott akusztika – egyetlen céljuk, hogy <strong>minden szólam jól hallható és önálló maradjon</strong>:","sec3Items":["<strong>Tökéletes konszonanciák (<code>1, 5, 8</code>):</strong> a prím, a kvint és az oktáv rezgésaránya olyan egyszerű, hogy sok felhangjuk egybeesik. Ha két szólam kvint- vagy oktávpárhuzamban halad, a fülünkben egy pillanatra egyetlen szólammá olvadnak – a többszólamúság összeomlik!","<strong>Tökéletlen konszonanciák (<code>3, 6</code>):</strong> a tercek és a szextek az ellenpont gerince: melegek és színesek anélkül, hogy feloldanák a szólamok önállóságát.","<strong>Disszonanciák (<code>2, 4, 7, tritónusz</code>):</strong> a súrlódás életet és előrelendületet ad. A szigorú szerkesztésben a disszonancia nem robban be előkészítés nélkül, hanem átmenőhangként vagy átkötött késleltetésként, folyamatosan jelenik meg, és lépéssel oldódik. A kvart csak a legmélyebb hang fölött számít disszonanciának – akusztikailag a 4:3 konszonancia.","<strong>Ritmikai munkamegosztás és saját csúcspontok:</strong> ha a felső szólam egy hosszú hangon pihen, az alsó kibontakozhat – és minden vonal máskor éri el a saját legmagasabb pontját."],"sec3BtnParFifths":"▶ Kvintpárhuzam (a szólamok üresen összeolvadnak)","sec3BtnContraryThirds":"▶ Ellenmozgás (tiszta és élő)","sec4Tag":"4. Az 5 Fux-féle szerkesztésfajta","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Lépésről lépésre a szabad ellenpontig","sec4Lead":"Johann Joseph Fux zeneszerző olyan gyakorlóprogramot dolgozott ki, amelyből már Mozart, Haydn és Beethoven is tanult. Egy nyugodt alapdallam – a <strong>cantus firmus</strong> – fölött öt egymásra épülő fokozatot (<em>szerkesztésfajtát</em>) gyakorlunk:","sec4Species":[{"name":"1. fajta","role":"1:1 • Hang hang ellen","desc":"A cantus firmus minden hangjára pontosan egy konszonáns hang jut. Élesíti a szemet az ellenmozgásra és a tiszta célhangközökre."},{"name":"2. fajta","role":"2:1 • Kettő egy ellen","desc":"Két félkotta a cantus firmus minden hangjára. Itt jelennek meg először a folyamatos, hangsúlytalan átmenő disszonanciák."},{"name":"3. fajta","role":"4:1 • Négy egy ellen","desc":"Négy negyed a cantus firmus minden hangjára. Átmenő- és váltóhangokkal élénk dallamívek születnek."},{"name":"4. fajta","role":"Szinkópák és késleltetések","desc":"Egy konszonáns hangot átkötünk az ütemvonalon, az rövid ideig disszonanciaként súrlódik (pl. 7–6 vagy 4–3), majd lágyan lefelé oldódik."},{"name":"5. fajta","role":"Floridus • Virágzó","desc":"Szabadon egyesíti mind a négy fajtát egy kifejező, simulékony ellendallamban – ez már igazi zene!"}],"sec4Note":"<strong>Hallgatási tipp a 4. fajtához:</strong> a harmadik hangzó példában figyelj a rövid súrlódásra pontosan minden új basszushangon – ez a híres <strong>késleltetéshatás</strong> (<em>suspension</em>), amely Palestrinától Bachon át a modern filmzenékig libabőrt okoz.","sec4BtnSp1":"▶ 1. fajta (hang hang ellen)","sec4BtnSp2":"▶ 2. fajta (2:1 átmenőhangokkal)","sec4BtnSp4":"▶ 4. fajta (7–6 késleltetéslánc szinkópákkal)","sec5Tag":"5. Imitáció, kánon és fúga","sec5Chip":"Egy gondolat, sok szólam","sec5Title":"Amikor a szólamok utánozzák és tükrözik egymást","sec5Lead":"Az ellenpont akkor igazán lenyűgöző, ha a szólamok nemcsak valahogy összeillenek, hanem <strong>ugyanazt a zenei témát</strong> adják tovább egymásnak:","sec5Items":["<strong>Imitáció:</strong> a 2. szólam röviddel az 1. után pontosan ugyanazt a motívumot veszi át – gyakran azonos magasságon, egy oktávval mélyebben vagy egy kvinttel magasabban.","<strong>Kánon:</strong> az imitáció legszigorúbb formája. Minden szólam az egész darabon át pontosan ugyanazt a dallamot játssza vagy énekli, csak időben eltolva (mint a „János bácsi” című dalban; Pachelbel kánonjában három hegedű alkotja a kánont egy ismétlődő basszus fölött).","<strong>Fúga:</strong> a királyi műfaj (mesterfokon Johann Sebastian Bachnál). Az egyik szólam egyedül mutatja be a témát (<em>dux</em>), a következő a kvinten válaszol (<em>comes</em>), miközben az 1. szólam saját ellendallamot (<em>kontraszubjektumot</em>) sző tovább.","<strong>Tükrözés és átváltozás:</strong> a zeneszerzők fejre állítják a témát (<em>megfordítás</em> – minden felfelé lépésből lefelé lépés lesz), lassított felvételként megnyújtják (<em>augmentáció</em>), vagy visszafelé játsszák (<em>rákfordítás</em>)."],"sec5BtnCanon":"▶ Kétszólamú kánon (időben eltolt imitáció)","sec5BtnInversion":"▶ Téma és megfordítása (tükörkép az ellenpontban)","sec6Tag":"6. Az ellenpont ma és hallási iránytű","sec6Chip":"Bachtól a popig és a filmig","sec6Title":"Hol találkozol nap mint nap ellenponttal – és hogyan hallod meg","sec6Lead":"Az ellenpont nemcsak barokk orgonát vagy reneszánsz kórust jelent: a jazz <strong>walking bassza</strong>, Paul McCartney dallamos basszusmenetei a Beatlesben, két egymásnak felelő elektromos gitár a rockban, a poprefrének ellendallamai vagy a nagyszabású filmzenei témák pontosan ugyanezeket az elveket használják.","sec6Steps":["<strong>1. Kövesd külön a szólamokat:</strong> hallgass meg egy részletet kétszer – elsőre belül a legfelső vonalat énekeld, másodszorra csak a legmélyebb basszust.","<strong>2. Figyelj a nyitásra és a zárásra:</strong> ha a felső vonal emelkedik, a basszus pedig ereszkedik, azonnal hallod az ellenmozgás jellegzetes kinyílását.","<strong>3. Érezd súrlódásnak a késleltetést:</strong> figyelj a hangsúlyos ütések rövid feszültségpillanataira, amelyek egy lépéssel lejjebb azonnal megenyhülnek.","<strong>4. Használd a saját hangszereléseidben:</strong> tarts nyugton egy szólamot, amikor a fődallamban sok minden történik – és engedd, hogy az ellenszólam a lélegzetvételnyi résekben válaszoljon."],"sec6JumpMelody":"Dallam és dalforma →","sec6JumpIntervals":"Hangközök →","sec6JumpChords":"Akkordok →","sec6JumpArranging":"Hangszerelés →"};
const INTONATION_REFERENCE_COPY_HU = {"sec1Tag":"1. Mi az intonáció?","sec1Chip":"Cent és finomhangolás","sec1Title":"Több, mint „helyes vagy hibás” – a pontos eltalálás művészete","sec1Lead":"Az <strong>intonáció</strong> azt jelenti, hogy egy hangot nemcsak nagyjából, hanem az együtthangzásban pontosan tisztán találunk el – egy alaphanghoz, egy akkordhoz vagy az együtteshez képest. A finom eltéréseket a zenészek <strong>centben</strong> mérik: 100 cent pontosan egy félhang, 1200 cent egy oktáv.","sec1LeftTitle":"Túl mély (flat, − cent)","sec1LeftText":"Fakó, nehéz vagy „lógó” hangzás. Kórusban, vonósoknál és fúvósoknál gyakran akkor fordul elő, ha enged a testtartás, vagy ereszkedik a dallam.","sec1RightTitle":"Túl magas (sharp, + cent)","sec1RightText":"Szűk, szorított vagy éles hangzás. Gyakran a túl sok nyomás, levegő vagy feszültség okozza – különösen magas fekvésben és hangos részeknél.","sec1BtnFlat":"▶ Túl mély (−25 ct)","sec1BtnClean":"▶ Tiszta (0 ct)","sec1BtnSharp":"▶ Túl magas (+25 ct)","sec2Tag":"2. A lebegés meghallása","sec2Chip":"Akusztikus iránytű","sec2Title":"Miért érzi a fül „hullámzásnak” a hamisságot","sec2Lead":"Ha két hang egy egészen kicsit eltér egymástól, a hanghullámaik felváltva erősítik és gyengítik egymást – ritmikus lüktetés keletkezik: ez a <strong>lebegés</strong>. Minél nagyobb a távolság, annál gyorsabb a vibrálás. Ahogy a hang a tiszta helyére kerül, a hullámzás lelassul, végül teljesen eltűnik. A sebesség a hangmagasságtól is függ: az a¹ hangnál (440 Hz) 30 cent másodpercenként kb. 8 lebegést ad, 10 cent kb. 2,5-öt – egy oktávval mélyebben csak feleannyit.","sec2Facts":[{"name":"±30–35 ct (erős)","desc":"Gyors, nyugtalan vibrálás – könnyen hallható, és ideális kezdésnek."},{"name":"±15–20 ct (közepes)","desc":"Tisztán hallható lüktetés, mint egy szelíd tremoló a hangzás fölött."},{"name":"±5–10 ct (finom)","desc":"Lassú, lomha hullámzás – a kórus, a zenekar és a stúdió finom tartománya."},{"name":"0 ct (a helyén)","desc":"Nyugodt ragyogás és érezhető rezonancia – a hang „a helyére kattan”."}],"sec2BtnFast":"▶ Erős vibrálás (+30 ct)","sec2BtnSlow":"▶ Lassú hullámzás (+10 ct)","sec2BtnLocked":"▶ A helyén (0 ct)","sec3Tag":"3. Tiszta és egyenletes hangolás","sec3Chip":"Miért kattan a helyére az 5:4","sec3Title":"Az akkordban a „tiszta” mást jelent, mint a zongorán","sec3Lead":"A zongora <strong>egyenletes hangolást</strong> használ (minden félhang pontosan 100 cent), hogy mind a 24 hangnem egyformán működjön. Az énekhang, a vonósok és a fúvósok minden hangot rugalmasan igazíthatnak, és az akkordokat <strong>tisztán</strong> intonálják, így a felhangok lebegés nélkül találkoznak:","sec3Ratios":[{"name":"Oktáv (2:1)","offset":"0 ct","desc":"Mindkét hangolásban azonos – teljesen nyugodt, nyitott, súrlódás nélküli."},{"name":"Tiszta kvint (3:2)","offset":"+2 ct","desc":"Csak parányi 2 centtel tágabb, mint a zongorán – az együttes stabil gerince."},{"name":"Nagy terc (5:4)","offset":"−14 ct","desc":"Érezhetően mélyebb, mint a zongorán! A dúr akkordban pontosan ez adja a meleg, ragyogó „helyére kattanást”."},{"name":"Kis terc (6:5)","offset":"+16 ct","desc":"Érezhetően magasabb, mint a zongorán – a moll akkordoknak tompa nyomás helyett világos nyugalmat ad."}],"sec3Note":"<strong>Fontos a gyakorlathoz:</strong> az intonációs gyakorlatban ezért a bordunhoz vagy az akkordhoz <em>tisztán hangolt</em> hang számít „tisztának” – pontosan úgy, ahogy a vonósok, a fúvósok és a kórusok a gyakorlatban intonálnak.","sec3BtnThirdEt":"▶ Dúr terc, egyenletes (+14 ct)","sec3BtnThirdJust":"▶ Dúr terc, tiszta (5:4)","sec3BtnChordCompare":"▶ Dúr akkord: egyenletes → tiszta","sec4Tag":"4. Intonáció az együtthangzásban","sec4Chip":"Harmónia és dallam","sec4Title":"Ugyanaz a hang szerepétől függően más finomhangolást kíván","sec4Lead":"A jó intonáció nem merev – a zenélők folyton egyensúlyoznak a <strong>függőleges</strong> (akkordbeli) és a <strong>vízszintes</strong> (dallami) hallás között:","sec4Items":["<strong>Akkordtercek (függőlegesen):</strong> kitartott dúr akkordokban kissé lazítsd a nagy tercet (−14 ct), moll akkordokban emeld meg finoman a kis tercet (+16 ct), amíg a vibrálás el nem tűnik.","<strong>Vezetőhangok (vízszintesen):</strong> egy dallamban a vezetőhang (pl. H a C előtt) gyakran kissé felfelé húz a célhanghoz – ez növeli a dallami feszültséget.","<strong>Alaphang és kvint mint támpont:</strong> a basszus és a kvint tartja az alapot. Ha ezek nyugodtan állnak, a tercek és a szextek szinte maguktól megtalálják a helyüket.","<strong>Hangerő és fekvés:</strong> hangosodáskor vagy magas fekvésben sok hang és hangszer felfelé csúszik – maradj tudatosan laza, és hallgass lefelé."],"sec4BtnChordSharp":"▶ Dúr akkord: túl magas terc (+18 ct a tiszta fölött)","sec4BtnChordJust":"▶ Dúr akkord: tisztán hangolva","sec4BtnMinorJust":"▶ Moll akkord: tisztán hangolva","sec5Tag":"5. Tipikus csapdák a gyakorlatban","sec5Chip":"Énekhang, vonósok, fúvósok","sec5Title":"Mire figyelnek különösen az egyes hangszerek","sec5Lead":"Minden hangszernek megvannak a maga intonációs csapdái – aki ismeri őket, hallás után villámgyorsan javít:","sec5Tips":[{"name":"Ének és kórus","desc":"Az ereszkedő dallamok és a hosszú kitartott hangok gyakran lesüllyednek; a záróakkord nagy terceit viszont inkább lazán, felfelé nyomás nélkül énekeld."},{"name":"Vonósok (hegedű, cselló…)","desc":"Használd az üres húrokat tiszta kvintes viszonyításnak, és fekvésváltáskor előbb belül halld a célhangot, csak aztán fogd le."},{"name":"Fúvósok (fa és réz)","desc":"A befúvás, a levegővezetés és a terem hőmérséklete egyes hangokat eltol – a bordunnal való rendszeres gyakorlás megtanít az önkéntelen kiegyenlítésre."},{"name":"Gitár és bundok","desc":"A túl erős lefogás vagy az oldalirányú húzás túl magassá teszi a hangot; közvetlenül a bund mögött, enyhe nyomással fogd le a húrt."}],"sec6Tag":"6. Gyakorlási iránytű finom füleknek","sec6Chip":"Gyakorlási stratégia","sec6Title":"4 lépésben a biztos intonációhoz","sec6Lead":"Az intonáció nem veleszületett tehetség, hanem célzott hozzászokás – napi néhány perc egy nyugodt viszonyítási hang fölött már érezhetően megváltoztatja a hallást:","sec6Steps":["<strong>1. Előbb hagyd hatni az alapot:</strong> hallgass bele tudatosan a bordunba vagy az akkordba, mielőtt ítélsz – a nyugodt „helyére kattanást” keresd, ne egy elszigetelt hangmagasságot.","<strong>2. Dúdold halkan:</strong> ha bizonytalan vagy, dúdold el röviden előbb a viszonyítási hangot, aztán a célhangot – a tested gyakran azonnal érzi, hogy a hang felfelé vagy lefelé kívánkozik.","<strong>3. Fejhallgató és közepes hangerő:</strong> éppen ±5–15 centnél fejhallgatóval sokkal tisztábban hallod a finom lebegést, mint egy telefon kis hangszóróján.","<strong>4. Bordun és gyakorló együtt:</strong> játssz vagy énekelj lassú skálákat a <em>Bordun és kamarahang</em> eszközhöz, és finomítsd az ítéletedet az <em>intonációs gyakorlatban</em> az 1. szinttől az 5.-ig."],"sec6JumpIntervals":"Hangközök →","sec6JumpVocals":"Ének és hang →","sec6JumpPhysics":"Fizika és hangzás →","sec6JumpTemperament":"Cikk: Hangolás és komma →"};
const TABLATURE_REFERENCE_COPY_HU = {"sec1Tag":"1. Hat vonal, hat húr","sec1Chip":"Magas húr felül","sec1Title":"A fogólap képe","sec1Lead":"A <strong>tabulatúra</strong>, röviden <strong>tab</strong> megmutatja, hol fogd le a gitárt. Minden vonal egy húrt jelent: legfelül a vékony, magas <strong>e-húr</strong>, legalul a vastag, mély <strong>E-húr</strong>.","sec1Memory":"<strong>Így jegyezd meg:</strong> fektesd a gitárt laposan az öledbe, a húrok a plafon felé néznek. Tőled nézve most a magas e-húr van a legtávolabb, tehát felül, pontosan úgy, mint a tabban.","sec1FigTitle":"C-dúr akkord: előbb hangonként, aztán együtt","sec1FigText":"Balról: A-húr a 3. bundon, D-húr a 2. bundon, üres G-húr, {h}-húr az 1. bundon, üres magas e-húr. Jobb szélen mind az öt egyszerre szól.","sec1BtnSeq":"Egymás után","sec1BtnAll":"Együtt","sec1Points":["A bal oldali betűk a húrok nevei. Sok tab elhagyja őket.","Az elején álló „TAB” csak ennyit mond: ez itt tabulatúra, nem kottasor."],"sec2Tag":"2. Számok olvasása","sec2Chip":"Bund, nem ujj","sec2Title":"Minden szám egy bund","sec2Lead":"A szám megmondja, melyik <strong>bundon</strong> nyomod le a húrt. A bundok a nyakon lévő fémpálcák közötti mezők. A gitár fejétől számoljuk őket.","sec2Points":["A <strong>3</strong> jelentése: nyomd le a 3. bundon. Hogy melyik ujjaddal, az nincs odaírva.","A <strong>0</strong> jelentése üres húr: pengesd meg lefogás nélkül.","Az <strong>x</strong> jelentése tompított: csak megérinted a húrt, és az kattan.","Az <strong>egymás mellett</strong> álló számok egymás után jönnek, balról jobbra. Az <strong>egymás fölött</strong> állók egyszerre szólnak.","Ha egy vonalon nincs szám, azt a húrt nem játszod."],"sec2FigTitle":"Rövid riff, amelyet együtt olvashatsz","sec2FigText":"Így kezdődik: kétszer üres A-húr, A-húr a 3. bundon, üres D-húr. A végén két húr szól egyszerre. A jelölés mutatja, hol tartasz.","sec2Btn":"Riff meghallgatása","sec3Tag":"3. Tab, akkorddiagram vagy kotta?","sec3Chip":"Három írásmód","sec3Title":"Háromszor ugyanaz az a-moll akkord","sec3Lead":"A tab és a kotta itt hangonként mutatja az akkordot, az akkorddiagram egyszerre.","sec3Btn":"Meghallgatás","sec3TabTitle":"Tab","sec3TabText":"<strong>Megmutatja</strong> a húrt, a bundot és a sorrendet. <strong>Hiányoznak</strong> a hangnevek és gyakran a ritmus is.","sec3GripTitle":"Akkorddiagram","sec3GripLabel":"Az a-moll akkorddiagramja a mély E-húrtól: nem játsszuk, üres, 2. bund, 2. bund, 1. bund, üres","sec3GripText":"<strong>Megmutatja</strong> az egész fogást. A húrok függőlegesek, a mély E-húr bal oldalt van, az x jelentése: nem játsszuk. <strong>Hiányzik</strong> a sorrend és a ritmus.","sec3NotesTitle":"Hangok","sec3NotesText":"<strong>Megmutatja</strong> a hangmagasságot és az időtartamot, minden hangszerre. <strong>Hiányzik belőle,</strong> melyik húron játszd a hangot.","sec3Tool":"A fogólapon minden fogást tabként is láthatsz. Koppints ott a „Tabként” gombra.","sec4Tag":"4. Ritmus a tabban","sec4Chip":"Hol van, hol nincs","sec4Title":"Ugyanazok a számok, más ritmus","sec4Lead":"A számok megmondják, mit fogj le, de azt nem, meddig szóljon. Erre háromféle megoldással találkozol:","sec4Points":["<strong>Nincs ritmus:</strong> ilyen sok internetes tab. A számok távolsága legfeljebb utalás.","<strong>Szárak a tabon:</strong> a vonások és a gerendák közvetlenül a számoknál vagy a vonalak alatt állnak.","<strong>Kotta fölötte:</strong> a kottasor a ritmust, a tab a fogást mutatja."],"sec4LegendTitle":"Így írja a Lauscher","sec4LegendText":"Balról: szárral jelölt <strong>negyed</strong>, két gerendás <strong>nyolcad</strong>, <strong>félkotta</strong> körrel és szárral, <strong>egészkotta</strong> körrel, szár nélkül. Nincs rögzített szabály, más füzetek másként írják.","sec4ATitle":"A ritmus","sec4AText":"Két negyed, két nyolcad, egy negyed.","sec4ABtn":"A ritmus meghallgatása","sec4BTitle":"B ritmus","sec4BText":"Négy nyolcad, aztán egy félkotta.","sec4BBtn":"B ritmus meghallgatása","sec4Tip":"<strong>Tipp:</strong> előbb hallgasd, aztán játszd. Ha már a füledben van a hangzás, a tabból csak a fogásokat kell kiolvasnod.","sec4Article":"Cikk: Jó ez a tab? →","sec5Tag":"5. Játékjelek","sec5Chip":"Nyomtatásban és az interneten","sec5Title":"Hogyan szólaltasd meg a hangot","sec5Lead":"A számok melletti jelek elárulják a játéktechnikát. Felül mindig a nyomtatott jelet látod, a név mellett az internetes tabok írásmódját.","sec5Hammer":"Csak az első hangot pengesd meg. A másodikhoz egy ujjaddal ráütsz a húrra.","sec5Pull":"Csak az első hangot pengesd meg. Aztán elhúzod az ujjad, és a mélyebb hang szól.","sec5Slide":"Az ujj a húron a következő számra csúszik, felfelé vagy lefelé.","sec5Bend":"Húzd oldalra a húrt, amíg a hang magasabb nem lesz. A ½ jelentése: egy félhanggal magasabban.","sec5Vibrato":"A lefogó ujj enyhén mozgatja a húrt, a hang remeg.","sec5Palm":"A kézél a húrlábnál lazán a húrokon fekszik. A hang rövid és tompa.","sec5MuteName":"Tompított","sec5Mute":"A fogó kéz csak érinti a húrt. Kattan, tiszta hang nélkül.","sec5Note":"Az internetes tabok nem egységesek. Az elején vagy a végén gyakran van jelmagyarázat.","sec6Tag":"6. Hangolás és kápó","sec6Chip":"Többnyire az elején áll","sec6Title":"Előbb hangolj, aztán fogj le","sec6Lead":"Ha semmi sincs odaírva, a <strong>normál hangolás</strong> érvényes, mélytől magasig: E A D G {h} e. Az ettől eltérő hangolás vagy a kápó többnyire a tab elején szerepel.","sec6FigTitle":"Drop D","sec6FigText":"A mély E-húrt egy egészhanggal mélyebbre, D-re hangoljuk. Így a három mély húron egyetlen ujjal is erőteljes akkordokat foghatsz.","sec6Points":["<strong>Kápóval</strong> a számok a kápótól számítanak: a 0 a kápónál kezdődő húr, a 2 a kápó utáni második bund.","Ha a kápó a 2. bundon van, minden két félhanggal magasabban szól. A számok ugyanazok maradnak."],"sec7Tag":"7. Basszusgitár és más hangszerek","sec7Chip":"Vonalak = húrok","sec7Title":"Négy húr, négy vonal","sec7Lead":"Tab sokféle pengetős hangszerhez létezik, többnyire húronként egy vonallal. A <strong>basszusgitárnál</strong> négy van: felül a magas G-húr, alul a mély E-húr.","sec7FigTitle":"Basszusmenet C-dúrban","sec7FigText":"Telefonon a mély hangokat fejhallgatóval jobban hallod.","sec7Btn":"Basszusmenet meghallgatása","sec7Points":["<strong>Ukulele:</strong> szintén négy vonal, alulról G C E A. Szokásosan a G magas, ilyenkor a legalsó vonal nem a legmélyebb húr.","<strong>Egy oktávval mélyebben:</strong> a gitár és a basszusgitár egy oktávval mélyebben szól, mint ahogy a kottája írja. A tabnál ez nem számít, mert az a fogást mutatja."],"linkTitle":"Tabok gitárhoz és basszusgitárhoz","linkText":"A kotta mellett létezik a tabulatúra is: a vonalak a húrokat, a számok a bundokat jelölik.","linkBtn":"Tudástár: tabulatúra →"};
const SOLFEGE_STEPS_HU = [{"syllable":"Do","degree":"1. fok (alaphang)","semitones":0,"resolvePath":[0],"resolveDesc":"Már a tonikán nyugszik (a dó megerősítésként még egyszer megszólal)","color":"sage","character":"Szikla a hullámverésben, nyugvópont, otthon","desc":"Minden más hang a dóhoz való viszonyából meríti a feszültségét. Ha egy dallam dón végződik, a fül megkönnyebbül."},{"syllable":"Re","degree":"2. fok","semitones":2,"resolvePath":[2,0],"resolveDesc":"Oldás lefelé a tonikára: Ti → Lá","color":"peach","character":"Lebegő, kérdő, úton lévő","desc":"A ré a dó és a mi között áll. Ha egy dallam a rén megáll, nyitva marad – szelíden egy lépéssel lefelé húz vissza a tonikára (Ré → Dó)."},{"syllable":"Mi","degree":"3. fok (dúr terc)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Oldás lefelé a skálán: Mi → Ré → Dó","color":"sage","character":"Meleg, fénylő, vigasztaló, szilárd","desc":"A mi dönti el, hogy a hangnem dúr. Hazafelé a rén át szelíden lépked le a dóra, az alaphangra."},{"syllable":"Fa","degree":"4. fok (kvart)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Oldás lefelé a tonikára: Fá → Mi → Ré → Dó","color":"peach","character":"Súlyos, komoly, lefelé húzó","desc":"A fá csak egy félhanggal van a mi fölött! Ezért érezhető nehézkedés húzza lefelé: előbb a mire esik, aztán a rén át vándorol tovább a dóra."},{"syllable":"Sol","degree":"5. fok (kvint)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Oldás felfelé a felső tonikára: Szó → Lá → Ti → Dó","color":"sage","character":"Ragyogó, nyitott, erős, második horgony","desc":"A szótól a dallamvonal az oktáv felső felében a magas dóig emelkedik (Szó → Lá → Ti → Dó)."},{"syllable":"La","degree":"6. fok (szext / a párhuzamos moll alaphangja)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Oldás felfelé a felső tonikára: Lá → Ti → Dó","color":"lilac","character":"Lírai, lágy, egy lehelet melankólia","desc":"A lá egyúttal a párhuzamos moll hangnem alaphangja. Funkciós hallással a lá a ti vezetőhangon át felfelé, a világos dóra törekszik."},{"syllable":"Ti","degree":"7. fok (vezetőhang)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Közvetlen vezetőhang-oldás felfelé: Ti → Dó","color":"peach","character":"Mágneses, hegyes, felfelé sürgető","desc":"A ti egyetlen félhanggal van a felső dó alatt. Egyetlen más hang sem vágyik annyira oldásra, mint a Ti → Dó!"}];
const SOLFEGE_STEPS_MINOR_HU = [{"syllable":"Do","degree":"1. fok (alaphang)","semitones":0,"resolvePath":[0],"resolveDesc":"Már a moll tonikán nyugszik (a lá megerősítésként még egyszer megszólal)","color":"sage","character":"Komoly otthon, sötét nyugvópont","desc":"Mollban a lá az alaphang, amelyre minden visszahull. A moll hármashangzat, a lá – dó – mi, sötétebbre és komolyabbra színezi ezt az otthont, mint dúrban a dó – mi – szó."},{"syllable":"Re","degree":"2. fok","semitones":2,"resolvePath":[2,0],"resolveDesc":"Oldás lefelé a tonikára: Ti → Lá","color":"peach","character":"Nyugtalan, kereső, mint egy sóhaj","desc":"A ti egy egészhanggal van a lá fölött. Mivel közvetlenül fölötte, csak félhangnyira ott a dó, mollban a 2. fok szűkebbnek és nyugtalanabbnak hat – visszahull a lára."},{"syllable":"Me","degree":"♭3. fok (moll terc)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Oldás lefelé a skálán: Dó → Ti → Lá","color":"lilac","character":"Melankolikus, sötéten meleg, elgondolkodó","desc":"A dó itt a kis terc, és ettől moll a hangnem – pontosan egy félhanggal mélyebb, mint a dúr nagy terce ugyanarról az alaphangról. Ez az egyetlen hang szomorúra vagy elgondolkodóra színezi az egész hangzást."},{"syllable":"Fa","degree":"4. fok (kvart)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Oldás lefelé a tonikára: Ré → Dó → Ti → Lá","color":"peach","character":"Súlyos, panaszos, lefelé húzó","desc":"A ré mollban egy egészhanggal van a dó fölött. Ő hordozza a moll szubdominánst (iv), és a dón meg a tin át hull vissza a lára."},{"syllable":"Sol","degree":"5. fok (kvint)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Oldás felfelé a felső tonikára: Mi → Fá → Szó → Lá","color":"sage","character":"Szilárd, nyitott, második horgony","desc":"A kvint ugyanakkora dúrban és mollban. A mitől a dallamvonal a moll skála felső felén át a magas láig emelkedik."},{"syllable":"Le","degree":"♭6. fok (kis szext)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Oldás felfelé a felső tonikára: Fá → Szó → Lá","color":"lilac","character":"Vágyakozó, fájdalmas, drámai","desc":"A fá csak egy félhanggal van a mi fölött, ezért erősen visszahúz lefelé (Fá → Mi) – a panaszos moll dallamok jellegzetessége. Itt a felfelé vezető utat hallod, a szón át a magas láig."},{"syllable":"Te","degree":"♭7. fok (kis szeptim)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Oldás felfelé a felső tonikára: Szó → Lá","color":"peach","character":"Lágy, modális, vezetőhang-nyomás nélkül","desc":"A szó egy egészhanggal van a felső lá alatt, ezért sokkal kevésbé sürget, mint dúrban a ti. Az erős záráshoz az összhangzatos moll felemeli ezt a fokot: a szóból szi lesz – ezt hallod a kadencia V. fokú dúr akkordjában."}];
const KNOWLEDGE_ARTICLES_HU = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Miért érdemes hallást fejleszteni?","subtitle":"Mit ad neked a gyakorlott fül, kinek való, és hogyan kezdj hozzá","tag":"Alapok és motiváció","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Miért hallásfejlesztés?</span>
        <h2>Híd a fejed és a zene között</h2>
        <p class="article-lead">
          Talán ismerős: van egy dallam a fejedben, vagy szól az egyik kedvenc dalod – a hangszereden mégis sokáig kell próbálgatnod, mire megtalálod a megfelelő hangokat. A <strong>hallásfejlesztés</strong> pontosan ezt a kapcsolatot erősíti: amit a füled észlel, azt azonnal mintaként, feszültségként és ritmusként érted.
        </p>

        <h3>Mit ad neked a hallásfejlesztés egészen konkrétan?</h3>
        <ul class="article-steps-list">
          <li><strong>Dallamok és dalok gyorsabb leszedése hallás után:</strong> nem hangonként találgatsz, hanem azonnal felismered az ugrásokat (<em>„Ez egy kvint felfelé!”</em>) és a jellegzetes akkordmeneteket (<em>„Ez I–V–vi–IV!”</em>).</li>
          <li><strong>Szabadabb játék, improvizáció és zeneszerzés:</strong> aki tudja, milyen érzés egy szubdomináns, egy vezetőhang vagy egy szinkópa, az közös zenéléskor, dalíráskor vagy a DAW-ban biztosan megtalálja a következő odaillő hangzást.</li>
          <li><strong>Tisztább éneklés és biztosabb együttjáték:</strong> a füled hamarabb észreveszi, hogy egy hang valóban tiszta-e, hogyan olvad össze két szólam, és hol van egy zenekarban a közös lüktetés.</li>
          <li><strong>Kotta és akkordjelek belső hallása:</strong> egy akkordos lap vagy egy dallam többé nem néma szöveg – olvasás közben belül már hallod, mi következik.</li>
        </ul>

        <h3>Kinek való ez a gyakorlás?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Kezdőknek és kíváncsiaknak (kb. 8 éves kortól)</h5>
            <p>Nem kellenek hozzá évekig tartó zeneórák, sem tökéletes kottaismeret. Játékosan tanulsz: hallgatsz, összehasonlítasz és rácsodálkozol – és a kezdetektől valódi hangzásérzéket építesz.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hangszereseknek és énekeseknek</h5>
            <p>Ideális, ha gitározol, zongorázol, fúvós hangszeren játszol vagy énekelsz, szeretnél függetlenebb lenni a kottától, és közvetlenül érezni a harmóniai összefüggéseket a zenekarban vagy a kórusban.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dalszerzőknek, beatkészítőknek és producereknek</h5>
            <p>A DAW-ban a gyakorlott hallás segít felismerni a kadenciákat, basszusmeneteket, groove-okat, valamint a lábdob, a pergő és az ütősök szerepét a frekvenciák között.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Haladóknak és vizsgára készülőknek</h5>
            <p>A tritónuszhelyettesítésig, az összes kromatikus hangközig és a szolmizáció szabad hangnemváltásaiig vezető szintekkel célzottan gyakorolhatsz igényes anyagot is.</p>
          </div>
        </div>

        <h3>A legnagyobb tévhit: kell-e hozzá „abszolút hallás”?</h3>
        <p>
          <strong>Nem!</strong> Abszolút hallása (vagyis hogy egyetlen hangot minden viszonyítás nélkül meg tudjon nevezni) csak nagyon kevés embernek van – és a zenei hétköznapokban alig van rá szükség. Szinte minden zene a <strong>relatív (funkciós) hallásra</strong> épül: hogyan viszonyulnak a hangok és az akkordok <em>egymáshoz</em>?
        </p>

        <div class="article-highlight-box">
          <h4>Azonnali bizonyíték: a füled magától felismeri a viszonyokat</h4>
          <p>Mindegy, hogy C-dúrban vagy F-dúrban: amint összefüggést hallasz, a füled érzi a domináns (<strong>V</strong>) feszültségét és a hazaérkezést a tonikára (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Teljes kadencia (I – IV – V7 – I) meghallgatása</button>
        </div>

        <h3>Így fejlődsz érezhetően (a 10 perces szabály)</h3>
        <ul class="article-steps-list">
          <li><strong>Inkább gyakran röviden, mint ritkán hosszan:</strong> heti négy napon 5–10 perc jóval többet ér, mint egy kétórás vasárnapi maraton.</li>
          <li><strong>Vegyél részt benne aktívan:</strong> dúdold halkan a keresett hangot, kopogd a lábaddal a lüktetést, vagy tévedés után hasonlítsd össze <strong>A te választásod</strong> és a <strong>Keresett</strong> hangzást.</li>
          <li><strong>Kíváncsiság nyomás helyett:</strong> minden hiba ugyanúgy edzi az agyadat, mint a találat – a fül csak a közvetlen összehasonlításból tanulja meg a finom különbségeket.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Hogyan beszélgessünk a zenéről?","subtitle":"Érzések, képek és észlelések egyszerű megosztása – szaknyelv nélkül","tag":"Kommunikáció és hallgatás","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Észlelés és nyelv</span>
        <h2>Zenéről beszélni kotta és szakszavak nélkül</h2>
        <p class="article-lead">
          Egy dal mélyen megérint, nyugtalanná tesz, vagy egy bizonyos képet varázsol a lelki szemeid elé – de amint valaki megkérdezi: <em>„Na, hogy tetszett?”</em>, gyakran csak egy tanácstalan <em>„Valahogy szép volt”</em> vagy <em>„Nekem annyira nem jött be”</em> marad. Miért olyan nehéz beszélni arról, amit hallottunk – és hogyan lesz egészen könnyű?
        </p>

        <p>
          Sokan azért hallgatnak a zenéről, mert azt hiszik, előbb kottát, szakkifejezéseket vagy hangszerneveket kell ismerniük, hogy hozzászólhassanak. Pontosan ez nem igaz. A hétköznapokban – közös zenehallgatáskor, koncert után, órán vagy próbán – ritkán a technikai <strong>miértről</strong> van szó. A <strong>mi</strong> a döntő: mit érzel? Mit veszel észre? Hogyan változik számodra a hangzás a darab során?
        </p>

        <div class="k-song-ref">
          <strong>Fontos különbség:</strong> a profik, filmzeneszerzők, zenekarok és karvezetők is túlnyomórészt <em>érzésekben, képekben és testi benyomásokban</em> beszélnek munka közben. Egy olyan mondat, mint <em>„Az elején olyan, mint a sűrű köd, a közepétől pedig hirtelen felszakad az ég”</em>, zeneileg gyakran sokkal többet mond bármilyen száraz címkénél.
        </div>

        <h3>1. A legfontosabb alapszabály: az ítélettől az észlelésig</h3>
        <p>
          Egy olyan ítélet, mint <em>„Ez unalmas”</em>, <em>„Ez hamis”</em> vagy <em>„Ez szuper”</em>, lezárja a beszélgetést, mert senki sem tudja meg, mi történt valójában a füledben. Az <strong>észlelés</strong> viszont meghívja a többieket, hogy veled hallgassák. Ebben egy egyszerű, háromlépéses híd segít:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hol a darabban?</strong> Röviden helyezd el időben a benyomásodat: <em>„Rögtön az elején”</em>, <em>„Amint hangosabb lesz”</em>, <em>„Kevéssel a vége előtt”</em> vagy <em>„Annál a hirtelen törésnél”</em>.</li>
          <li><strong>Mi történik ott velem?</strong> Maradj tudatosan a saját nézőpontodnál: <em>„Rám úgy hat…”</em>, <em>„Ott azt érzem…”</em>, <em>„Az én fülemnek ott…”</em>.</li>
          <li><strong>Mire emlékeztet ez az érzés?</strong> Használj egészen hétköznapi szavakat a tér, a hőmérséklet, a mozgás vagy a hangulat világából: <em>„szűk”</em>, <em>„meleg”</em>, <em>„hajszolt”</em>, <em>„mint egy mély lélegzet”</em>.</li>
        </ul>

        <h3>2. Hat egyszerű észlelési mező a hétköznapokra</h3>
        <p>
          Nincs szükséged óriási szakszókincsre. Szinte minden, amit a zene kivált belőlünk, leírható hat egészen hétköznapi érzékelési síkon, amelyeket valóban mindenki azonnal ért:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Hangulat és érzelmi tónus</h5>
            <p>Lépj egyet tovább a „szomorú” és a „vidám” szavaknál: inkább <em>vigasztaló, borongós, vágyakozó, oltalmazó, megbékélt, büszke, játékos, gúnyos, nyughatatlan, titokzatos, sebezhető</em> vagy <em>keserédes</em>? Különösen pontos leszel, ha keverékeket nevezel meg: <em>„Első hallásra könnyed, de komoly felhanggal.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Tér, közelség és sűrűség</h5>
            <p>Mennyire telt és mennyire közeli az adott pillanat? Hasznos szavak: <em>szűk, sűrű, tömör, túlzsúfolt, súlyos</em>, illetve <em>tágas, levegős, áttetsző, letisztult, törékeny</em> – valamint <em>egészen közeli (mintha valaki a füledbe súgna)</em>, illetve <em>távoli / mint egy nagy csarnokban</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Szín, melegség és felület</h5>
            <p>Képzeld el, hogy meg tudod érinteni vagy látod a hangzást: <em>meleg, arany, bársonyos, matt, füstös, földes, puha</em> – vagy inkább <em>hűvös, ezüstös, üveges, világos, rikító, hegyes, szögletes, szemcsés, érdes, bádogos</em>? A súly is segít: <em>ólomnehéz</em>, illetve <em>pehelykönnyű</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Mozgás és testi sodrás</h5>
            <p>Mit csinál a tested (vagy mit csinálna szívesen)? Csupa élettel teli szó: <em>előretörő, ruganyos, vonszolódó, menetelő, botladozó, tántorgó, körbejáró, lélegzetelállító, hátradőlő, tétova</em>. És: <em>magával ragad – vagy lefékez?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Feszültség, lélegzés és folyamat</h5>
            <p>Minden darab egy kis utazást mesél el: <em>nekifutás, várakozás, fordulópont, felszabadulás, hirtelen megtorpanás, visszahúzódás, nyitott kérdés, megérkezés, utórezgés</em>. Az olyan mondatok, mint <em>„Ott belül visszatartom a lélegzetem”</em> vagy <em>„Ott végre enged a nyomás”</em>, telitalálatok.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. A szólamok együttélése</h5>
            <p>Hangszernevek nélkül is leírhatod az összjátékot: <em>„Egy hang előlép és mesél, a többi szőnyegként hordozza”</em>, <em>„mint egy kérdés-felelet játék”</em>, <em>„mind egy irányba húznak”</em> vagy <em>„hirtelen mindenki egyszerre beszél”</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Hallgatási próba: érezd ugyanazt a különbséget egyetlen szakszó nélkül</h4>
          <p>Ennél a három rövid párnál ne a „helyes hangokra” figyelj, csak arra, melyik <strong>hétköznapi szó</strong> születik meg benned ösztönösen:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Szűk és tömör</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Tágas és levegős</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Meleg és puha</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Világos és hegyes</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Előretörő</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Lebegő és nyugodt</button>
          </div>
        </div>

        <h3>3. Mi segít a beszélgetésben – és mi akasztja meg?</h3>
        <p>
          Néhány jó szándékú kifejezés sajnos azonnal beszűkíti a beszélgetést, vagy félreértést okoz – főleg, ha különböző előképzettségű emberek ülnek együtt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Inkább hátráltat és homályos</h5>
            <p><strong>Üres minősítések:</strong> „Jó / rossz / gagyi / profi / zeneietlen.” Csak ítéletet közölnek, de a másik fél teljes homályban marad afelől, mi érintett meg vagy mi zavart.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Segít és összeköt</h5>
            <p><strong>Konkrét hatás leírása:</strong> „Az elején a nyugodt jellege azonnal magával visz – a középrészben viszont túl hajszolt és rikító lesz nekem a hangulat.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Találomra bedobott álszakszavak</h5>
            <p>Olyan szavak, mint „hamis”, „atonális”, „túlvezérelt”, „túl sok dinamika” vagy „ferde”, amikor valójában azt érted rajta, hogy „súrlódik”, „túl éles lesz” vagy „hiányzik belőle a melegség” – a profik ezeken technikailag gyakran egészen mást értenek.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Őszinte képes beszéd</h5>
            <p>Inkább maradj természetes: „Nem ismerem a szakszót, de azon a ponton olyan, mintha két dolog egy pillanatra egymáshoz súrlódna, mielőtt újra lágy lesz.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Személyre szóló ítéletek és skatulyák</h5>
            <p>„Nincs benne érzés” vagy „Tipikus liftzene / merő üzlet.” Ez leértékel, és egy csoportot vagy beszélgetést azonnal védekezésre késztet.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Pillanat és kontraszt megnevezése</h5>
            <p>„Számomra ez az egész rész olyan egyenletesen folyik, hogy hiányzik egy kis horog vagy perem, amibe kapaszkodhatnék.”</p>
          </div>
        </div>

        <h3>4. A fordító: a „valahogy…” szótól a világos mondatokig</h3>
        <p>
          Gyakran csak egy kis lökés hiányzik ahhoz, hogy egy homályos megérzésből találó mondat legyen. Ez a hat hétköznapi példa megmutatja, milyen egyszerű:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ehelyett: „Valahogy furán / ferdén szól.”</strong>
              <span>Jobb: „Ott számomra valami egy pillanatra súrlódik – nyugtalan, szinte mintha az egyensúlyát keresné.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ehelyett: „Tök unalmas.”</strong>
              <span>Jobb: „Számomra sokáig ugyanabban a hangulatban marad; egy idő után várok egy kis törést vagy elmozdulást.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ehelyett: „Egyszerűen csodaszép.”</strong>
              <span>Jobb: „Az átmenetnél számomra igazán kitágul a tér – hirtelen mélyet tudok lélegezni.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ehelyett: „Valahogy túl gyors.”</strong>
              <span>Jobb: „Úgy érzem, ott egymásra torlódnak az események – hajszoltnak hat, még ha a tempó ugyanaz marad is.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ehelyett: „Túl hangos / idegesítő!”</strong>
              <span>Jobb: „A hangos részben minden nagyon összezsúfolódik, és a fülemnek kemény és metsző lesz.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ehelyett: „Hát, szomorú.”</strong>
              <span>Jobb: „Nem kétségbeesett, inkább csendes, visszatekintő és egy kicsit vigasztaló, mint egy késő este.”</span>
            </div>
          </div>
        </div>

        <h3>5. Ötletek különböző helyzetekre</h3>
        <ul class="article-steps-list">
          <li><strong>Koncert után vagy barátokkal zenét hallgatva:</strong> ne csak azt kérdezd: <em>„Hogy tetszett?”</em>, hanem ezt: <em>„Melyik pillanat maradt meg benned?”</em>, <em>„Melyik napszak vagy filmjelenet illik hozzá szerinted?”</em> vagy <em>„Hol veszített el a zene – és hol ragadott meg?”</em></li>
          <li><strong>Kórusban, zenekarban vagy órán:</strong> ha te adsz visszajelzést, előbb tükrözd vissza a már meglévő hatást, és csak utána kérj mást (<em>„A versszak már csodálatosan gyengéd és visszafogott – az utolsó részben még több ragyogást és bátorságot szeretnék”</em>). Ha pedig te tanulsz vagy énekelsz: nyugodtan merd kimondani, hogy <em>„Ott szűknek/nehéznek/hajszoltnak érzem”</em> – a tanárok pontosan az ilyen őszinte benyomásokkal tudnak azonnal továbbdolgozni!</li>
          <li><strong>Ha két ember egészen mást hall:</strong> ami neked <em>vigasztaló</em>, azt más talán <em>mélabúsnak</em> vagy <em>hűvösnek</em> érzi. A zenében az érzéseknek nincs helyes vagy helytelen változata – a saját emlékeink, a kultúránk és a napi formánk is mindig velünk hallgat. Éppen a különbségek teszik izgalmassá a beszélgetést.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Puska a következő zenei beszélgetésedhez (4 egyszerű kérdés)</h4>
          <p>Ha egyszer nem találod a szavakat, válassz ki egyszerűen <strong>egyet</strong> ebből a négy kérdésből:</p>
          <ul class="article-steps-list">
            <li><strong>Szín és érzés:</strong> inkább meleg, puha, sötét – vagy világos, hűvös, hegyes?</li>
            <li><strong>Tér:</strong> szűknek és közelinek hat – vagy tágasnak, nyitottnak és levegősnek?</li>
            <li><strong>Mozgás:</strong> előretör, ringatózik, megakad – vagy nyugodtan áll?</li>
            <li><strong>Folyamat:</strong> melyik pillanat változtatja meg hirtelen a darab érzését?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Formatan","subtitle":"Dalformák, rondó és variáció hallás után, a szonátaforma megértése","tag":"Zenei forma","extraCopy":{"sentence":["A mondat lendületet vesz","Ugyanezzel a három hanggal mondat is kezdődhet. Itt egy dallamformát jelent, nem egy szonáta tételét. A gondolat azonnal még egyszer megszólal, gyakran más hangmagasságon. Utána rövidülnek az építőelemek, és a zárlat felé törnek. A periódus kérdez és felel, a mondat egy cél felé tart.","▶ Mondat meghallgatása"],"strophic":["Strófikus dal","Minden versszak új szöveget hoz, a zene ugyanaz marad. Így már az első versszak után te is énekelheted. Sok népdal ilyen, és Schubert a „Vadrózsát” is strófikus dalként zenésítette meg."],"through":["Végigkomponált dal","Itt minden szakasz saját zenét kap. Így a dal lépésről lépésre követheti a történetét, például Schubert „A rémkirály” című dalában. Ott a lüktető zongora tart össze mindent. Figyeld a határokat: visszatér valahol valami ismerős?"],"bar":["Bar-forma: AAB","Két egyforma rész, a stollenek, egy új harmadikhoz vezet, az abgesanghoz. Már a minnesängerek is így építették a strófáikat, később sok korál is, például a „Wachet auf, ruft uns die Stimme”. Az AABA formától eltérően a darab itt B-vel zárul."],"blues":["Tizenkét ütemes blues","Sok bluesstrófa is AAB formájú, itt három, egyenként négyütemes sorral. Az első sor megismétlődik, a harmadik felel rá. Alattuk az első, a negyedik és az ötödik fok akkordjai váltakoznak: I, IV és V. Figyeld minden sor elejét. A második IV-gyel kezdődik, a harmadik V-tel."],"aaba":["AABA dalforma","Sok jazz-sztenderd ezt a tervet követi, a Beatles „Yesterday” című dala is. Az A téma rögtön kétszer megszólal, míg a füledbe nem mászik. Aztán a B, a bridge valami újat hoz, és a végén nyitva marad. Dúdold tovább, mielőtt az A visszatér. Az egyes részek gyakran nyolcütemesek, itt csak kettő."],"verseChorus":"A pop- és rockdalok többnyire versszak és refrén között váltakoznak. A versszak mindig új szöveget hoz, a refrén ugyanazokkal a szavakkal tér vissza. Hogy miként társul hozzá az intro, a pre-chorus és a bridge, itt olvashatod:","sonataKey":"Itt egy egész tételt hallasz kicsiben. Az 1 a főtémát, a 2 a melléktémát, a nyíl az átvezetést jelöli. Az 1′ a megváltozott főtéma.","sonataCompare":"A főtéma hosszú hangja a C, az alaphang. Játszd le közvetlenül egymás után az expozíciót és a visszatérést, és a végén mindig dúdold el ezt a hangot. Az expozícióban a melléktéma egy másik hangon, a G-n zárul. A visszatérésben a C-det egy oktávval mélyebben találod meg újra."},"render":() => renderMusicalFormArticle({
      heading: "Mikor tér vissza az eleje?",
      lead: "Egy darab formája azt írja le, hogyan függenek össze a részei. Dúdold az elejét, aztán figyelj három dologra. Hol ismersz fel ismétlést? Mi változott meg? Hol hallasz világos ellentétet?",
      periodTitle: "A motívumtól a periódusig",
      period: "A motívum rövid, jellegzetes ötlet. Több motívum frázissá állhat össze, amelyet egy lélegzettel elénekelsz. Itt az első három hangra figyelj. Ezek nyitják a periódus mindkét felét. Az előtag nyitva marad, mint egy kérdés, az utótag világosabb zárlattal felel rá.",
      periodPlay: "▶ Kérdés és felelet meghallgatása",
      letters: "A nagyobb szakaszokat betűkkel jelöljük. Az első neve A. Ha változatlanul visszatér, újra A-t írunk. A változata A′, az új rész B. A következő miniatűrökben minden rész két ütemig tart.",
      binary: ["Kéttagú dalforma", "Az A két ugrással emelkedik, majd visszatér a kiinduló hanghoz. A B magasan lép be, és három hosszabb hanggal ereszkedik le. A darab itt már a B-vel véget ér."],
      ternary: ["Háromtagú dalforma", "Ugyanazt az elejét hallod. A B végén dúdold el az A első hangjait. Ezúttal az egész első rész visszatér, és keretbe foglalja a közepét."],
      rondo: ["Rondó", "Az A rondótémaként újra meg újra visszatér. Közben különböző közjátékok, epizódok állnak. Felismered a C-t arról, hogy ugyanaz a mély hang háromszor röviden megszólal?"],
      variations: ["Téma variációkkal", "Az A téma minden variációban felismerhető marad. Az A′ részben csak a ritmus változik. Az A″ részben további hangok kötik össze a dallam ugrásait. Figyelj az első és az utolsó hangra."],
      sonataTitle: "Szonátaforma",
      sonata: "Egy szonátának több tétele is lehet. A szonátaforma egyetlen tétel felépítését írja le. Hallgatás közben figyeld meg, milyen hangnemben tér vissza egy ismerős téma.",
      stages: [
        ["Expozíció", "A főtéma például C-dúrban kezdődik. Átvezetés visz a melléktémához, itt G-dúrba."],
        ["Kidolgozás", "Egy rövid motívum különböző hangnemeken vándorol át. Talán már csak a ritmusáról ismered fel."],
        ["Repríz (visszatérés)", "A főtéma visszatér. Most a melléktéma is az alaphangnemben, C-dúrban szólal meg. A tételt kóda kerekítheti le."]
      ],
      tipTitle: "A hallgatási terved",
      tip: "Írd fel betűsorként a kedvenc darabod formáját. Az első hallgatáskor jelöld be a határokat a szüneteknél vagy a világos zárlatoknál. Másodszorra ellenőrizd, hogy minden határ után valami új kezdődik-e. Ha új versszakszövegnél a zene ugyanaz marad, a betű is ugyanaz marad.",
      more: "Dallam és dalforma"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Zenetörténet és korszakok","subtitle":"Hét állomás a középkortól napjainkig hangzó példákkal és műajánlókkal","tag":"Hallgatás és tanulás","render":() => renderMusicHistoryArticle({
      heading: "Hány szólamot hallasz?",
      lead: "Hallgasd meg az első két példát közvetlenül egymás után. A dallam ugyanaz marad. Mi változik, amikor belép egy második szólam?",
      examples: "Az évszámok nagyjából eligazítanak a nyugati műzenében. A stílusok átfedik egymást. A gombok rövid, külön ide írt példákat játszanak le. A megnevezett műveket utána magad is felfedezheted.",
      since: "1945 óta",
      listen: "Hallgasd meg",
      medieval: ["Középkor", "Hildegard von Bingen a kolostorban az istentiszteletre komponált énekeket. Ha sokan éneklik is ugyanazt a dallamot, csak egy szólamot hallasz. Ennek neve egyszólamúság (monofónia). A középkorban alakult ki a többszólamúság is.", "Egy dallam"],
      renaissance: ["Reneszánsz", "A kottanyomtatás segített a zenét messzire eljuttatni. Josquin des Prez motettáiban az egyik szólam átveszi a másik dallamát. Figyeld meg a példában, hogyan utánozza a mélyebb szólam a magasabb kezdetét. Ezt imitációnak hívjuk.", "Két szólam"],
      baroque: ["Barokk", "Velencében nyíltak meg az első nyilvános operaházak. Vivalditól Bachig gyakran a számozott basszus (basso continuo) adta az alapot. A basszusszólam fölött például egy csembaló vagy egy lant játszott akkordokat. Itt ugyanaz a kis figura vándorol lépésenként lefelé a basszus fölött. Ez a szekvencia.", "Szekvencia"],
      classical: ["Bécsi klasszika", "Haydn, Mozart és Beethoven formálta Bécs hangversenyéletét. Figyelj a felbontott akkordokból álló kíséretre. Fölötte a dallam kétszer egyformán kezdődik. Melyik zárlat hangzik kérdésnek, melyik feleletnek?", "Kérdés és felelet"],
      romantic: ["Romantika", "A szalonokban és hangversenytermekben a zongora énekelte a dallamokat. Clara Schumann és Frédéric Chopin maguk is felléptek zongoristaként. Kövesd a felső szólamot. Félhanglépésekben ereszkedik, mielőtt a végén újra felemelkedik.", "Kromatikus vonal"],
      modern: ["Korai modernizmus", "Párizsban a zeneszerzők hangszínekkel és ritmussal kísérleteztek. Stravinsky „Tavaszi áldozat” című balettjében meglepnek a hangsúlyok. Számolj itt nyolc egyenletes ütést. A hangsúlyok két hármas és egy kettes csoportra osztják őket. Bartók és Kodály közben népdalokból merített új zenei nyelvet.", "Hangsúlyok 3 + 3 + 2"],
      contemporary: ["A háború utántól máig", "Elektronikus zene, minimálzene és sok más stílus él egymás mellett. Steve Reich ismétlődő mintákkal dolgozik. Caroline Shaw „Partita for 8 Voices” című műve éneket, beszédet és suttogást köt össze. Itt minden ismétléskor egy új hang jön hozzá.", "Növekvő minta"],
      tipTitle: "Egyetlen jegy ritkán elég",
      tip: "Hasonlítsd össze a barokkot és a minimálzenét. Mindkét példában ismétléseket hallasz. A figura más hangmagasságra vándorol, vagy hosszabb lesz? Előbb írd le, mit hallasz, és csak aztán sorold be egy korszakba.",
      world: "A világ zenei rendszerei"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Zenei műfajok","subtitle":"A szonátától a requiemig. Kik játsszák, és mire való?","tag":"Hallgatás és tanulás","render":() => renderMusicalGenresArticle({
      heading: "Mit árul el a hangszer-összeállítás?",
      lead: "Egy hegedű és egy zongora együtt játszik. Ez már szonáta? A hangszer-összeállítás az első támpont. A műfajhoz, vagyis a mű fajtájához az alkalom, a szöveg és a felépítés is számít.",
      exampleTitle: "Egy mű, három kérdés",
      example: "Mi Beethoven Ötödikje? Szimfónia, ez a műfaja. Hogyan épül fel az első tétel? Szonátaformát követ. Melyik korszakba tartozik a mű? A bécsi klasszikába.",
      demos: "A gombok rövid példákat játszanak le, amelyeket ehhez a cikkhez írtunk. A „Hallgasd meg” alatt mindig találsz egy művet a folytatáshoz.",
      listen: "Hallgasd meg",
      instruments: "Ki veszi át a dallamot?",
      sonata: ["Szonáta", "A szonátának gyakran több tétele van. Szólhat egyetlen hangszerre vagy kettőre is. Itt a zongora felel a hegedűnek. A végén együtt játszanak.", "Hegedű és zongora"],
      quartet: ["Vonósnégyes", "A név az együttest és a neki írt művet is jelöli. Két hegedű, brácsa és cselló játszik, mindegyik saját szólamot. Számold a belépéseket a legmélyebb hangszertől a legmagasabbig.", "Négy belépés"],
      symphony: ["Szimfónia", "A szimfónia zenekari mű, többnyire több tétellel. Egyes hangszerek rövid időre előtérbe léphetnek. Figyeld meg, hogyan veszik át a rézfúvósok a dallamot a vonósoktól.", "Zenekar"],
      concerto: ["Versenymű", "Egy szólóhangszer társként áll szemben a zenekarral. Az eleje úgy szól, mint a szimfónia példájában. Ezúttal egy zongora felel gyors futammal, majd visszatér az egész zenekar. Ha mindenki együtt játszik, azt tuttinak hívjuk.", "Szóló és tutti"],
      movement: "Hogyan mozog a zene?",
      march: ["Induló", "Az indulót egyenletes lépés jellemzi, gyakran 2/4-es vagy 4/4-es ütemben. A példában számold végig: egy, két. A mély basszushang az egyre esik.", "Páros ütem"],
      waltz: ["Keringő", "A keringő hármas lüktetésű tánc. A dallam hangjai itt ugyanazok, mint az indulónál. Hány könnyű akkordot hallasz most minden basszushang után?", "Páratlan ütem"],
      suite: ["Szvit", "A szvit több önálló darabot fűz össze. A barokk szvitben gyakran táncok követik egymást, például allemande, courante, sarabande és gigue. Egy balett zenéjéből is összeállhat szvit."],
      voices: "Mit mesél az énekhang?",
      lied: ["Műdal", "Gyakran egy verset zenésít meg énekhangra és zongorára. A zongora hallhatóvá teheti a történéseket, vagy kommentálhatja az éneket. Itt a szöveg nélküli énekszólam dallamát veszi át.", "Ének és zongora"],
      opera: ["Opera", "A színpadon énekesek keltik életre egy történet szereplőit. A recitativo gyakran a beszéd ritmusát követi. Az áriában a szereplő elidőzhet egy érzésnél."],
      oratorio: ["Oratórium", "Szólóénekesek, kórus és zenekar gyakran bibliai történetet mesélnek el, többnyire színpadi játék nélkül. Itt is vannak áriák és recitativók. Egyetlen ária ezért ritkán árulja el, hogy operát vagy oratóriumot hallasz."],
      texts: "Milyen szöveget zenésítettek meg?",
      cantata: ["Kantáta", "A kantáta gyakran több énekes és hangszeres részt kapcsol össze. Lehet egyházi vagy világi. Bach sok egyházi kantátát írt meghatározott vasárnapokra és ünnepekre."],
      mass: ["Mise", "A mise liturgikus szövegeket zenésít meg: Kyrie, Gloria, Credo, Sanctus és Agnus Dei. Figyeld meg a példában, hogyan lép négy kórusszólam azonos ritmusban akkordról akkordra.", "Négy kórusszólam"],
      requiem: ["Requiem", "A requiem eredetileg gyászmise. Nevét az első szavakról kapta: „Requiem aeternam” – örök nyugalmat. Később szabad formájú művek is születtek az elhunytak emlékére."],
      tipTitle: "Hallgasd meg még egyszer",
      tip: "Hasonlítsd össze a szimfóniát és a versenyművet. Ki felel ugyanarra a kezdetre? Egy teljes műnél figyeld meg, hogy ez a hangszer újra meg újra átveszi-e a vezetést. Egyetlen rövid szóló még nem bizonyítja, hogy versenyművet hallasz.",
      more: "Zenekar és együttesek"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"A négyakkordos jelenség","subtitle":"Miért elég több száz világslágerhez ugyanaz a négy fok","tag":"Kadenciák és pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kadenciák a popzenében</span>
        <h2>Miért elég 4 akkord 1000 világslágerhez?</h2>
        <p class="article-lead">
          A Beatlestől (<em>Let It Be</em>) Adele-en át (<em>Someone Like You</em>) egészen a Green Dayig és Taylor Swiftig: újra meg újra pontosan ugyanazzal a képlettel találkozunk: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Hallgasd meg a képletet (C-dúrban: C – G – Am – F):</h4>
          <p>Figyeld meg, hogyan változik a hangulat ütemről ütemre:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Popkadencia (I – V – vi – IV) lejátszása</button>
        </div>

        <h3>A 4 ütem lélektana</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1. ütem – tonika (I):</strong> minden stabilan, világosan és ismerősen kezdődik. Azonnal tudjuk, hol vagyunk otthon.
          </li>
          <li>
            <strong>2. ütem – domináns (V):</strong> kitágul a tér, és megjelenik az első előrelendület.
          </li>
          <li>
            <strong>3. ütem – a párhuzamos moll (vi):</strong> itt történik a varázslat! A zene nem tér vissza a tonikára, hanem <em>álzárlatba</em> kanyarodik. Hirtelen meleg, enyhén borongós érzés vegyül a dalba.
          </li>
          <li>
            <strong>4. ütem – szubdomináns (IV):</strong> a negyedik ütem még nem válaszolja meg végleg a kérdést, hanem úgy hat, mint egy nyitott belégzés – tökéletes ahhoz, hogy zökkenőmentesen visszaugorjunk az 1. ütemre!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>A kezdőpont trükkje</h4>
          <p>
            Sok producer pontosan ugyanezt a négy akkordot használja, de a kört egyszerűen a 3. akkordon indítja (tehát a párhuzamos mollon: <strong>vi – IV – I – V</strong>), ahogy a Toto is az <em>Africa</em> refrénjében. Ugyanaz a loop azonnal drámaibb és komolyabb lesz (mint a Linkin Park <em>Numb</em> vagy Eagle-Eye Cherry <em>Save Tonight</em> című dalában):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Mollváltozat (vi – IV – I – V) összehasonlítása</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Mágnesesség a fülben: vezetőhang és tritónusz","subtitle":"Hogyan kelti fel két félhang az agyunkban az oldás vágyát","tag":"Feszültség és oldás","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmóniai gravitáció</span>
        <h2>Miért vonz minket mágnesként a zene?</h2>
        <p class="article-lead">
          Amikor zenét hallgatunk, a hangokat nem elszigetelten észleljük, hanem erőket érzünk közöttük – szinte mint a gravitáció vagy a mágnesesség. Elsősorban két jelenség felelős ezért.
        </p>

        <h3>1. A vezetőhang (7 → 1)</h3>
        <p>
          A dúr skálában a 7. hang (C-dúrban a <strong>H</strong>) és a felső alaphang (<strong>C</strong>) között csak egyetlen félhanglépés van. Ha egy skálát C-től H-ig játszunk, és hirtelen megállunk, a fülünk szabályosan fellázad:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skála H-ig (feloldatlanul!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Oldás: H → C</button>
        </div>

        <h3>2. A tritónusz összeomlása (V7 → I)</h3>
        <p>
          Még erősebb a vonzás, ha a dominánshoz (G-dúr) hozzátesszük a kis szeptimet (az <strong>F</strong> hangot). Ekkor a <strong>G7</strong> akkordban két olyan hang találkozik, amely egy <strong>tritónusz</strong> távolságában súrlódik:
        </p>
        <ul class="article-steps-list">
          <li>A <strong>H</strong> (VII. fok) egy félhanggal felfelé, a <strong>C</strong>-re akar lépni.</li>
          <li>Az <strong>F</strong> (IV. fok) egy félhanggal lefelé, az <strong>E</strong>-re akar lépni.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hallgasd meg külön a két hangot, amint befelé omlanak:</h4>
          <p>Előbb F és H együtt szól (feszültség), aztán befelé, az E-re és a C-re esnek (feloldódás):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Tritónusz összeomlása (F+H → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"A libabőrös trükk: moll szubdomináns (iv → I)","subtitle":"A Beatlestől a Radioheaden át a Disneyig: amikor a dúr egy pillanatra elborong","tag":"A dalírás titka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmóniai színek</span>
        <h2>A poptörténet legszebb akkordváltása?</h2>
        <p class="article-lead">
          Képzelj el egy meleg nyári napot (dúr tonika, <strong>I</strong>), feltűnik egy világos felhő (szubdomináns, <strong>IV</strong>) – és az ég hirtelen egy pillanatra aranyló-mélabús színt ölt, mielőtt újra áttör a nap.
        </p>

        <h3>Mi történik a IV → iv → I menetben?</h3>
        <p>
          C-dúrban a szubdomináns egy <strong>F-dúr akkord (F – A – C)</strong>. Ha a középső <strong>A</strong> hangot egy félhanggal leszállítjuk <strong>Asz</strong>-ra, <strong>f-moll (iv)</strong> lesz belőle. Ezt az <strong>Asz</strong> hangot a c-mollból „kölcsönözzük”, és utána vajpuhán siklik tovább lefelé a C-dúr akkord <strong>G</strong> hangjára (<strong>A → Asz → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Hallgasd meg a közvetlen összehasonlítást:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Szokásos: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Molltrükkel: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Híres dalok pontosan ezzel a hatással</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – „In My Life”</strong></li>
          <li><strong>Radiohead – „Creep”</strong> (az összes versszak és a refrén: G – H – C – Cm)</li>
          <li><strong>Oasis – „Don’t Look Back in Anger”</strong> (a pre-chorusban)</li>
          <li><strong>Green Day – „Wake Me Up When September Ends”</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konszonancia és disszonancia: amikor a léghullámok táncolnak","subtitle":"A spektrumtól a kritikus sávszélességen át az összefüggés varázsáig","tag":"Fizika és akusztika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fizika és pszichoakusztika</span>
        <h2>A disszonancia nem „hibás” – hanem feszültség!</h2>
        <p class="article-lead">
          A <strong>konszonanciáról</strong> gyakran a „szép”, a <strong>disszonanciáról</strong> a „hibás” jut eszünkbe. Valójában ez a két pólus teszi egyáltalán elbeszélővé a zenét: a konszonancia a <em>megérkezés és a pihenés</em>, a disszonancia az <em>elindulás, az inger és a hajtóerő</em> a következő hangzás felé.
        </p>

        <div class="article-highlight-box">
          <h4>Gyors próba: a feszültség oldást kíván</h4>
          <p>Hallgass meg egy akkordmenetet, amely csupán nyugalomban időzik – és közvetlenül mellette egy késleltetés súrlódását, amely felszabadítóan oldódik:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Csak konszonancia (mozdulatlan)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Súrlódás → oldás</button>
          </div>
        </div>

        <h3>1. Nem fekete-fehér: a négyfokozatú spektrum</h3>
        <p>
          Már Püthagorasz felfedezte a felosztott húron: minél kisebb egész számokból áll egy frekvenciaarány, annál erősebben olvad egységgé a két hang. A zeneelmélet négy finom fokozatot különböztet meg:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Tökéletes konszonancia (a legteljesebb összeolvadás)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktáv (2:1), kvint (3:2) és kvart (4:3): olyan sima és stabil, hogy alig hallani ki belőle két külön szólamot – ideális power chordokhoz, nyitott bordunhangzásokhoz vagy záróakkordokhoz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktáv (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvint (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvart (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Tökéletlen konszonancia (meleg és színes)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Nagy és kis terc, valamint a szextek: elég önállóak ahhoz, hogy élővé tegyék a dúr és a moll színeit. Érdekesség: a korai középkorban a terc még disszonanciának számított – csak a reneszánszban lett belőle a konszonancia szíve!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Nagy terc (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Kis terc (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Nagy szext (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Enyhe disszonancia (lágy inger és áramlás)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">A nagy szekund és a kis szeptim kellemes, mozgékony súrlódást kelt – nélkülözhetetlen a jazz szeptimakkordjaihoz, a blueshoz és a modern balladákhoz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Nagy szekund (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Kis szeptim (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Éles disszonancia (nagy energia és érdesség)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">A kis szekund, a nagy szeptim és a tritónusz gyors lebegéssel ütközik össze – mint a cápa a vízben, vagy a vezetőhang közvetlenül a feloldódása előtt.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritónusz (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Nagy szeptim (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Kis szekund (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Mi történik közben biológiailag a belső fülben?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritikus sávszélesség (csiga):</strong> a fülünk csigájában (az alaphártyán) a különböző frekvenciák receptorai egymás mellett helyezkednek el. Ha két hang túl közel van egymáshoz (kb. 15–20% frekvenciakülönbség alatt), pontosan ugyanazok a szőrsejtek kerülnek egyszerre nyomás alá – ezt érdes vibrálásnak („érdességnek”) érezzük.</li>
          <li><strong>A basszushatás (lower interval limit):</strong> a mély basszusban a hertztávolságok rendkívül közel kerülnek egymáshoz! A <code>C2</code> (65 Hz) és az <code>E2</code> (82 Hz) között csak 17 Hz van – az egyébként „barátságos” nagy terc itt ugyanabba a kritikus sávba esik, és összemosódik. Középfekvésben (<code>C4 + E4</code>, 68 Hz távolság) ugyanez a hangköz ragyogóan tiszta.</li>
          <li><strong>Súrlódó felhangok:</strong> minden természetes hang halk felhangokat hoz magával. A <code>C4 + H4</code> esetén (nagy szeptim) a C4 1. felhangja a <code>C5</code> – és ez mindössze egyetlen félhanggal a <code>H4</code> fölött súrlódik!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Szűk és érdes (mély regiszter)</h5>
            <p>Két hang tolong a belső fül ugyanazon kritikus sávjában:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Nagy terc a basszusban (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Kis szekund a basszusban (C2+Desz2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Világos és szétváló (közép / tág)</h5>
            <p>Ugyanaz a hangköz magasabb vagy tágabb fekvésben tisztán szétválik:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Nagy terc középen (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Tágan kifeszítve (C3+Desz5)</button>
          </div>
        </div>

        <h3>3. Az összefüggés varázsa: hogyan lesz a súrlódásból fény</h3>
        <p>
          Hogy egy hang élesnek vagy varázslatosnak hat-e, azt nemcsak a fizika dönti el, hanem a zenei emlékezeted és a kísérő hangok is. Játssz le két hangot önmagában – majd hallgasd meg pontosan ugyanazt a hangközt egy teljes akkordba ágyazva:
        </p>

        <div class="article-highlight-box">
          <h4>Kísérlet: a nagy szeptim, C + H (15:8)</h4>
          <p>Önmagában a <strong>C4 + H4</strong> hegyesen súrlódik a fülben. De ha közéjük tesszük az E4 és a G4 hangot (<strong>Cmaj7</strong>), az agyunk meleg, kerek akkordot hall – az élesség aranyló jazzfénnyé változik!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Önmagában: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Összefüggésben: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"A legjobb dalkezdetek a hangközökhöz","subtitle":"A Star Warstól a Simpson családig","tag":"Gyakorlati útmutató","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Emlékeztetők a gyakorláshoz</span>
        <h2>Hangközök felismerése dalkezdetekről</h2>
        <p class="article-lead">
          Egy hangközt úgy ismersz fel leggyorsabban, ha a fejedben van egy ismerős dal, amelynek az elején pontosan ez az ugrás szerepel. A „Happy Birthday”, a „Seven Nation Army” és az „Ábécédé, rajtam kezdé” előbb megismétli az első hangot, és csak utána ugrik. Itt a puska a legfontosabb felfelé lépő hangközökhöz:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kis szekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "k2"})</strong>
              <span>A cápa (főtéma)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Nagy szekund (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "N2"})</strong>
              <span>János bácsi / Happy Birthday</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kis terc (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "k3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Nagy terc (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "N3"})</strong>
              <span>Boci, boci tarka / Oh When the Saints</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta kvart (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P4") : "T4"})</strong>
              <span>Harry Potter / Nászinduló</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritónusz (TT)</strong>
              <span>A Simpson család („The Simp-sons”)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta kvint (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P5") : "T5"})</strong>
              <span>Star Wars / Ábécédé, rajtam kezdé</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Nagy szext (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "N6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Meghallgatás</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta oktáv (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("P8") : "T8"})</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Meghallgatás</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Relatív vagy abszolút hallás","subtitle":"Miért sokkal zeneibb a funkciós hallás a puszta hangtalálgatásnál","tag":"Módszer","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Háttér és didaktika</span>
        <h2>Miért fontosabbak a viszonyok a frekvenciáknál</h2>
        <p class="article-lead">
          Sokan azt hiszik, a „jó hallás” azt jelenti, hogy egy csésze csörrenésekor azonnal rávágjuk: „Ez egy Fisz volt!” (ez az úgynevezett <em>abszolút hallás</em>). Valójában azonban a zene egészen másként működik.
        </p>

        <h3>Egyetlen hangnak még nincs érzése</h3>
        <p>
          Ugyanaz az <strong>E</strong> hang <strong>C-dúrban</strong> meleg, ragyogó és nyugodt (mert ott a nagy terc, a <em>mi</em>). Ha viszont pontosan ugyanezt az <strong>E</strong> hangot <strong>F-dúrban</strong> játsszuk, hirtelen feszült és sürgető lesz (mert ott ő a vezetőhang, a <em>ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Az ahakísérlet: ugyanaz az E4 két szerepben</h4>
          <p>Hallgasd meg kétszer pontosan ugyanazt a célhangot, az <strong>E4</strong>-et – egyszer C-dúr akkord után (nyugalom), egyszer F-dúr akkord után (feszültség):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 C-dúrban (nyugodt mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 F-dúrban (feszült ti)</button>
          </div>
        </div>

        <p>
          Éppen ezért gyakoroljuk itt a <strong>funkciós (relatív) hallást</strong>: a füled megtanulja, milyen <em>szerepet</em> játszik egy hang vagy akkord az egészben – és ez a képesség azonnal mind a 12 hangnemben működik!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"A világ zenei rendszerei: 12 hang, mikrotonalitás és kultúra","subtitle":"Miért csak egy a sok hangzásvilág közül a nyugati zongora","tag":"Világzene és akusztika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kultúrák, hangolás és mikrotonalitás</span>
        <h2>A 12 hangos rács találmány – nem természeti törvény</h2>
        <p class="article-lead">
          Aki zongorával, gitárral vagy nyugati popzenével nő fel, gyakran az oktávonkénti 12 rögzített félhangot tartja minden zene természetes alaprendjének. Ha azonban körülnézünk a világban, épp az ellenkezőjét látjuk: más kultúrák 22 vagy akár 53 fokozatra finomítják a skálát, tudatosan a zongorabillentyűk közé hajlítják a hangokat, egész zenekarokat hangolnak szándékos lebegéssel – vagy órákig tartó drámákat mesélnek el nyugati akkordmenetek nélkül.
        </p>

        <h3>1. A nyugati dilemma: miért „hangoltuk el” kicsit a zongorát</h3>
        <p>
          A természetben a hangközök egyszerű számarányokban rezegnek (<em>tiszta hangolás</em>): a tiszta kvint aránya pontosan <code>3:2</code> (kb. 701,96 cent), a tiszta nagy tercé <code>5:4</code> (386,31 cent). Ha azonban tizenkét tiszta kvintet egymásra építünk, nem pontosan hét oktávval feljebb érkezünk – marad egy kis többlet, nagyjából <strong>23,5 cent</strong> (a <em>püthagoraszi komma</em>). Egy kötött hangolású billentyűs hangszeren ez azt jelenti: ha az egyik hangnemet kristálytisztára hangolod, a távoli hangnemek szörnyen hamisak lesznek.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>A nyugati megoldás (a 19. századtól máig)</h5>
            <p>A <em>jól temperált hangolások</em> évszázadai után (mint Bachnál, ahol még minden hangnemnek megvolt a maga színe) az <strong>egyenletes lebegésű 12 fokú hangolás (12-TET)</strong> terjedt el: mind a 12 félhang matematikailag pontosan <code>100 cent</code>. Ezért a fülünk halk árat fizet: minden nagy terc nagyjából <strong>+14 centtel</strong> tágabb, minden kvint pedig <strong>−2 centtel</strong> szűkebb a tisztánál – jutalmul viszont mind a 12 hangnem között szabadon modulálhatunk, és egész zenekarok szólamait rétegezhetjük egymásra (<em>függőlegesen</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Sok más kultúra útja</h5>
            <p>Azoknak a hagyományoknak, amelyek a mesteri dallamvonalra (<em>vízszintesen</em>) vagy a kitartott alaphangra (<em>bordun / drone</em>) összpontosítanak, nincs szükségük a kvintkörön átívelő akkordmodulációkra. Tudatosan lemondanak az egyforma félhangokról – és cserébe csengően tiszta felhangokat, a billentyűk közötti legfinomabb érzelmi árnyalatokat és számtalan skálaszínt nyernek (<em>maqamat</em>, <em>ragák</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Halláspróba: tiszta természetes hármashangzat és nyugati 12-TET hangolás</h4>
          <p>Hallgasd meg előbb a fizikailag tiszta dúr hármashangzatot (<code>4:5:6</code> – kvint <code>3:2</code>, terc <code>5:4</code>) – majd közvetlenül utána ugyanazt a C-dúr akkordot egyenletes 12-TET hangolásban. Figyelj a 12-TET terc halk vibrálására!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Tiszta dúr hármashangzat (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Egyenletes 12-TET</button>
          </div>
        </div>

        <h3>2. Mit jelent valójában a „mikrotonalitás”? (Centek és kommák)</h3>
        <p>
          Hogy a zongora rácsán túli hangmagasságokat is pontosan mérhessék, az akusztikusok minden oktávot pontosan <strong>1200 centre</strong> osztanak. Minden nyugati félhang pontosan <code>100 cent</code> – közöttük azonban óriási világegyetem rejtőzik:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Amit a fül még megkülönböztet</strong>
            Jó hallható fekvésben a gyakorlott fül már <strong>3–6 cent</strong> eltérést is észrevesz – különösen kitartott hangoknál, a finom lebegésből vagy a színváltásból.
          </div>
          <div class="physics-fact-item">
            <strong>Negyedhang és háromnegyedhang</strong>
            Egy valódi <strong>negyedhang</strong> <code>50 cent</code>, egy semleges <strong>háromnegyedhang</strong> <code>150 cent</code> – ez utóbbi pontosan félúton van a félhang és az egészhang között, és egészen önálló világnak hangzik.
          </div>
          <div class="physics-fact-item">
            <strong>A komma (kb. 22–24 cent)</strong>
            A török makámelmélet az egészhangot <strong>9 Holder-kommára</strong> osztja (egyenként ~22,6 cent) – így <strong>oktávonként 53 fokozatú</strong> finom rács jön létre!
          </div>
          <div class="physics-fact-item">
            <strong>A hang mozgás, nem pont</strong>
            Sok kultúrában a hang nem mozdulatlan pont egy zongorabillentyűn, hanem egy célközpont köré rajzolt, élő ív rácsúszásból, vibratóból és lecsengésből.
          </div>
        </div>

        <h3>3. Arab, perzsa és török világ: maqam, makám és dastgāh</h3>
        <p>
          Az Atlanti-óceántól Kairón, Bagdadon és Teheránon át Isztambulig a műzene szíve nem akkordmenetekben dobog, hanem a legfinomabban összehangolt dallamutakban: a <strong>maqamat</strong> (arab), a <strong>makamlar</strong> (török) vagy a <strong>dastgāh-ha</strong> (perzsa, a <em>koron</em> és <em>sori</em> negyedhangjelekkel) világában. A teljes hétfokú skála mint puszta nyersanyag helyett itt kis, 3–5 hangos sejtekben gondolkodnak, ezek neve <strong>jins</strong> (többes száma <em>ajnas</em>). A maqam egyszerre skála, kedvelt dallamirány (<em>sayr</em> – hol indul a dallam, hol pihen meg, merre oldódik?) és lelkiállapot.
        </p>
        <p>
          E világ leghíresebb védjegyei a <strong>semleges hangközök</strong> – például a <em>semleges terc</em> nagyjából <strong>350 centtel</strong> (pontosan félúton a nyugati kis terc 300 és a nagy terc 400 centje között!). Egy nyugati zongorán ez a hang egyszerűen nem létezik; a bund nélküli húros hangszereken, mint az <em>úd</em>, vagy a <em>ney</em> nevű fuvolán viszont egész korszakok ragyogó, mégis lágy középpontja.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrohang-kísérlet: három terc közvetlen összehasonlításban (maqam rast és bayati)</h4>
          <p>Hallgasd meg ugyanazt az alaphangot nyugati nagy terccel (<code>400 ct</code>), arab semleges terccel (<code>350 ct</code>) és nyugati kis terccel (<code>300 ct</code>) – utána egy valódi dallamfordulatot <strong>maqam rastban</strong> (semleges III. és VII. fokkal), valamint a <strong>maqam bayati</strong> jellegzetes negyedhangos ingamozgását:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Nagy, semleges és kis terc</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam rast (350 és 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam bayati (150 ct-es lépés)</button>
          </div>
        </div>

        <h3>4. Dél-Ázsia (Pakisztán és India): rága, 22 sruti, tanpura és tala</h3>
        <p>
          A klasszikus hindusztáni zenében – amely egész Észak-Indiában és Pakisztánban mélyen gyökerezik (például a <em>khyal</em> és a spirituális <em>qawwali</em> énekében, vagy szitáron, szárangin és bánszurin) – minden egyetlen, szüntelenül rezgő hangszőnyegen nyugszik: a <strong>tanpura</strong> felhangokban gazdag bordunján (többnyire a <code>Sa</code> alaphang és a <code>Pa</code> kvint). Mivel a harmónia nem váltogatja folyton az alaphangot, senkinek sincs szüksége temperált, kompromisszumos hangokra.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 sruti (mikrofokozat):</strong> bár egy <em>rága</em> többnyire 5, 6 vagy 7 fő fokot (<em>szvara</em>) használ, a rendszer oktávonként <strong>22 finom mikrohang-helyből (sruti)</strong> választ. A Bhairav rága mélyen leszállított <code>Ati-Komal Re</code> hangja nagyjából 90 centtel még közelebb van az alaphanghoz, mint a nyugati kis szekund (100 cent) – és éppen ettől lesz olyan ünnepélyes, hajnalian súlyos.</li>
          <li><strong>A hangok közötti tér (meend, andolan és gamak):</strong> szitáron vagy énekhangon az egyenes, mozdulatlan hang szinte csupasznak számít. Az igazi szépség a <em>meendben</em> (sima csúszás egyik hangról a másikra), az <em>andolanban</em> (egy mikrohang lassú, gyengéd körüljárása) és a <em>gamakban</em> (erőteljes díszítőívek) rejlik. Nem az egyetlen pont a hang – a köztük ívelő híd meséli el a történetet.</li>
          <li><strong>Rága és napszak:</strong> a rága zenei személyiség, felfelé (<em>aroha</em>) és lefelé vezető úttal (<em>avaroha</em>), főhanggal (<em>vadi</em>) és saját napszakkal (reggeli rágák, mint a <em>Bhairav</em>, és éjszakai rágák, mint a <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (ciklikus idő):</strong> a ritmus nem egyenes ütemekben menetel előre, hanem a <em>tablán</em> zárt ciklusokban kering, pl. 16 ütéssel (<em>teental</em>), 10 ütéssel (<em>jhaptal</em>) vagy 7 ütéssel (<em>rupak</em>), és mindig visszatér az arany „egyhez” – ez a <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Hangzó példa: Bhairav rága rezgő tanpurabordun fölött (Sa–Pa)</h4>
          <p>Figyelj tudatosan a nagyon mélyen intonált második fokra (<code>Ati-Komal Re</code>) és a szintén leszállított hatodik fok (<code>Komal Dha</code>) feszültségére, amint lassan visszaereszkedik a nyugvó <code>Sa</code> hangra:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Bhairav rága (tanpura + 22 srutis intonáció)</button>
          </div>
        </div>

        <h3>5. Indonézia (Jáva és Bali): gamelán, sléndro, pélog és tengerhullámok</h3>
        <p>
          Aligha dönt nagyobb tabukat a nyugati iskolai zeneoktatásban bármely más hagyomány, mint a jávai és balinéz <strong>gamelán</strong> zenekar. Itt nem az általános érvényű kamarahangról, az <code>A = 440 Hz</code>-ről van szó: <strong>minden jelentős gamelánegyüttesnek teljesen saját, összetéveszthetetlen hangolása van!</strong> Két együttest ezért nem lehet egyszerűen együtt megszólaltatni – ahogyan minden zenekar őrzi a maga jellegzetes hangzását.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 csaknem egyforma lépés</h5>
            <p>Az oktávot nem 12 félhangra, hanem nagyjából <strong>5 hasonló nagyságú távolságra</strong> osztja, egyenként kb. <code>240 centtel</code>. A lenyűgöző benne: egy ideális sléndro hangolásban nincs se pontos nyugati nagy terc, se klasszikus tiszta kvint vagy kvart – a fül egyszerűen elengedi a nyugati akkordokhoz fűződő elvárásait!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog és ombak (a „tengerhullám”)</h5>
            <p>A <strong>pélog</strong> 7 aszimmetrikus hangot feszít ki (hol szűk félhangokat, hol óriási ugrásokat), ebből választanak ötfokú móduszokat. Balin a metallofonokat ráadásul párban szólaltatják meg: az egyik hangszer neve <em>pengumbang</em> (kissé mélyebb), a párjáé <em>pengisep</em> (nagyjából <strong>5–8 Hz-cel magasabb</strong>). Együtt megütve nem hiba születik, hanem az <strong>ombak</strong> („hullám”) nevű csillogó, lélegző lüktetés.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro sor (~240 ct, egyenletes)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balinéz ombak-csillogás (~7 Hz)</button>
        </div>

        <h3>6. Szubszaharai Afrika és Kelet-Ázsia: poliritmika, blue note-ok és a csend művészete</h3>
        <ul class="article-steps-list">
          <li><strong>Szubszaharai Afrika – egymásba fogódzó ciklusok és aszimmetria:</strong> ahol a nyugati zene gyakran összetett akkordváltásokból épül, ott a hagyományos nyugat- és közép-afrikai együttesek lélegzetelállító ritmushálókat építenek. Több zenész játszik egyszerre ellentétes alaplüktetésben (<strong>3 a 4 ellen</strong> vagy <strong>3 a 2 ellen</strong>, tehát valódi <em>poliritmikában</em>), és egy aszimmetrikus fémes vezérfigura, a <strong>bell timeline</strong> tartja össze őket (pl. a 12/8-os alapminta: <code>x . x . x x . x . x . x</code>). Figyelj jól – egyik szólam sem uralkodik egyedül; az összfonódás (<em>interlocking</em>) és a hívás-válasz váltakozása (<em>call &amp; response</em>) adja ki együtt a teljes dallamot.</li>
          <li><strong>Nyugat-Afrikából a bluesba, a jazzbe és a popba (blue note-ok!):</strong> amikor a rabszolgasorba hurcolt afrikai zenészek Észak-Amerikában találkoztak a nyugati gitárral, zongorával és rézfúvósokkal, énekelt, kissé lefelé hajlított terceik, kvintjeik és szeptimjeik nem illettek a rögzített zongorabillentyűkre. Ebből a találkozásból születtek a híres mikrotonális <strong>blue note-ok</strong> – a blues, a gospel, a jazz, a soul és a rock legérzelmesebb „köztes tere” mind a mai napig!</li>
          <li><strong>Kelet-Ázsia – hangszín, ujjnyomás és a „ma” elve:</strong> a hagyományos kínai (<em>guqin</em>, pentatónia több mint 100 pengetési és húzási technikával) és japán zene (<em>shakuhachi</em> bambuszfuvola) gyakran öt hangot használ oktávonként (pentatónia), de a művészetet mélyen a mikrohangos hajlításokba, a lélegzet zajába és a <strong>ma (間)</strong> tudatos időérzetébe helyezi – ez a két hangzás <em>közötti</em> feszült csend, amelynek ugyanakkora súlya van, mint magának a megszólaló hangnak.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8-os bell timeline + 4 a 3 ellen poliritmika</button>
        </div>

        <h3>7. Négy tengely a világ összehasonlításában – és mit jelent ez a hallásodnak</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Hangkészlet és hangolás</strong>
              <span>Nyugat: 12 rögzített, 100 centes fokozat (12-TET). Világszerte: ötfokú sléndro (~240 ct), 22 sruti, 53 kommás makám vagy csúszó hangközpontok.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Függőleges és vízszintes</strong>
              <span>A nyugati klasszikus és popzene többszólamú akkordmenetekkel mesél. A maqam és a rága mikrotonális dallamvezetéssel és díszítéssel mesél egy alaphang fölött.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Hangzásideál</strong>
              <span>A nyugati törekvés a „tisztán nyugodt” összeolvadásra, szemben a balinéz <em>ombak</em>-csillogással, a szitár zizegő húrlábával (<em>jawari</em>) vagy a levegős fuvolafelhangokkal.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Időérzet</strong>
              <span>Egyenes vonalú 3/4-es és 4/4-es ütemek, szemben a zárt ciklusokkal (<em>tala</em>), az egymásba fonódó poliritmikával (12/8-os timeline-ok) vagy a lélegző szünetek esztétikájával (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Mit visz magával ebből a füled?</strong> Minden zenei hagyomány egy-egy sajátos hallási szuperképességet élesít: a nyugati rendszer az akkordfunkciókat és a modulációt gyakoroltatja; a maqam és a rága a <strong>mikrohang-radarodat</strong> és a legfinomabb intonációt edzi éneklés közben vagy vonós hangszereken; a gamelán és az afrikai poliritmika feloldja a merev számolást, és mélyen a testedbe gyökerezteti a ritmusérzéked. Amikor a Lauscherben hangközöket hallgatsz, mindig <em>viszonyokat keresel, nem puszta címkéket</em> – és éppen ez a kíváncsiság nyitja meg előtted a világ minden hangkultúráját.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Emlékeztetők a zenetanuláshoz","subtitle":"A legjobb mondatok a kvintkörhöz, a kulcsokhoz, a húrokhoz, a hangközökhöz és a ritmushoz","tag":"Emlékeztetők és gyakorlat","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Emlékeztetők és gyakorlat</span>
        <h2>Emlékeztetők a zenetanuláshoz: tudás, amely azonnal megmarad</h2>
        <p class="article-lead">
          Miért jegyzünk meg tíz másodperc alatt egy vicces mondatot egy fürge cicáról – miközben a száraz betűsorok öt perc múlva már el is tűntek? Az agyunk szereti a <strong>képeket, a történeteket, a rímeket és a ritmust</strong>. Itt egy helyen megtalálod a leghasznosabb emlékeztetőket kottához, hangnemekhez, húrokhoz és hangközökhöz.
        </p>

        <h3>1. Kvintkör és a hangnemek előjegyzése</h3>
        <p>
          A kvintkörben a hangnemek az óramutató járásával megegyező irányban tiszta kvintekkel lépnek felfelé (minden lépésnél eggyel több a <strong>♯</strong>), ellenkező irányban kvintekkel lefelé (minden lépésnél eggyel több a <strong>♭</strong>):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Keresztes hangnemek (1♯–6♯): G – D – A – E – H – Fisz</h5>
            <p>
              <strong>„<u>G</u>yere, <u>D</u>alolj <u>A</u>z <u>E</u>rdőben <u>H</u>alkan <u>F</u>ütyülve!”</strong><br>
              <em>A keresztek sorrendje:</em> „<strong>F</strong>ürge <strong>C</strong>ica <strong>G</strong>ombolyagot <strong>D</strong>obál, <strong>A</strong>ztán <strong>E</strong>ste <strong>H</strong>everészik.”<br>
              Kiindulás a C-dúr (nincs előjegyzés) → 1♯ = G-dúr, 2♯ = D-dúr, 3♯ = A-dúr, 4♯ = E-dúr, 5♯ = H-dúr, 6♯ = Fisz-dúr.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Bés hangnemek (1♭–6♭): F – B – Esz – Asz – Desz – Gesz</h5>
            <p>
              <strong>„<u>F</u>áradt <u>B</u>éka <u>E</u>ste <u>A</u>lszik, <u>D</u>élben <u>G</u>uggol.”</strong><br>
              <em>A bék sorrendje:</em> „<strong>B</strong>átor <strong>E</strong>gér <strong>A</strong>lmát <strong>D</strong>ézsmál, <strong>G</strong>esztenyét <strong>C</strong>ipel <strong>F</strong>észkébe.”<br>
              1♭ = F-dúr, 2♭ = B-dúr, 3♭ = Esz-dúr, 4♭ = Asz-dúr, 5♭ = Desz-dúr, 6♭ = Gesz-dúr.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Két gyors profi trükk a hangnem leolvasásához a kotta elején</h4>
          <ul class="article-steps-list">
            <li><strong>Kereszteknél (♯):</strong> az előjegyzés jobb szélén álló <em>legutolsó kereszt</em> mindig a <strong>vezetőhang (VII. fok)</strong>. Lépj onnan <strong>egy félhanggal feljebb</strong> – és már meg is van a dúr hangnem! (Példa: az utolsó kereszt a <em>Cisz</em> → egy félhanggal feljebb = <strong>D-dúr</strong>.)</li>
            <li><strong>Béknél (♭):</strong> az <em>utolsó előtti ♭</em> közvetlenül elárulja a dúr hangnem nevét! (Példa: 3 bé = B, <strong>Esz</strong>, Asz → <strong>Esz-dúr</strong>. Csak az 1♭ = <strong>F-dúr</strong> esetet kell külön megjegyezned.)</li>
            <li><strong>A párhuzamos moll hangnem megkeresése:</strong> számolj a dúr alaphangjától <strong>3 félhangot (egy kis tercet) lefelé</strong> (vagy olvasd le a VI. fokon: C-dúr → a-moll, G-dúr → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Tovább az interaktív kvintkörhöz</button>
        </div>

        <h3>2. Vonalak és vonalközök violin-, basszus- és altkulcsban</h3>
        <p>
          Kottaolvasáskor nem kell minden vonalat külön leszámolnod – ezekkel a mondatokkal (mindig <strong>alulról felfelé</strong> olvasva) azonnal biztos támpontod van:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Violinkulcs • 4 vonalköz: F – A – C – E</strong>
              <span>Alulról felfelé olvasva az angol <strong>„FACE”</strong> (arc) szót adja ki – vagy ezt a mondatot: <em>„<strong>F</strong>áradt <strong>A</strong> <strong>C</strong>ica <strong>E</strong>ste.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Violinkulcs • 5 vonal: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>gy <strong>G</strong>ólya <strong>H</strong>ajnalban <strong>D</strong>alolva <strong>F</strong>ürdik.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basszuskulcs • 5 vonal: G – H – D – F – A</strong>
              <span><em>„<strong>G</strong>azdag <strong>H</strong>úsleves <strong>D</strong>élben <strong>F</strong>riss <strong>A</strong>sztalon.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basszuskulcs • 4 vonalköz: A – C – E – G</strong>
              <span><em>„<strong>A</strong>pró <strong>C</strong>inke <strong>E</strong>ste <strong>G</strong>ubbaszt.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>A 3 kulcs támpontja (G-, F- és C-kulcs)</strong>
              <span>• <strong>Violinkulcs = G-kulcs:</strong> a csigavonal a 2. vonalat (<strong>g'</strong>) öleli körül.<br>• <strong>Basszuskulcs = F-kulcs:</strong> a két pont a 4. vonalat (<strong>f</strong>) fogja közre. <em>Átszámítási trükk:</em> a basszuskulcsban minden hang neve <strong>két fokkal (egy terccel) magasabb</strong>, mint ugyanazon a helyen a violinkulcsban (legalsó vonal: <strong>e'</strong> → <strong>G</strong>)!<br>• <strong>Altkulcs = C-kulcs:</strong> a középső bemélyedés pontosan a 3. vonalra mutat = ez az <strong>egyvonalas C (c')</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Üres húrok gitáron, basszusgitáron, vonósokon és ukulelén</h3>
        <p>
          A húrokra szóló mondatokat alapesetben <strong>a legmélyebb (legvastagabb) húrtól a legmagasabb (legvékonyabb) felé</strong> mondjuk:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitár (6 húr: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>z <strong>A</strong> <strong>D</strong>allam <strong>G</strong>itáron <strong>H</strong>angzik <strong>E</strong>l.”</em></li>
          <li><strong>Basszusgitár és nagybőgő (4 húr: E – A – D – G):</strong> <em>„<strong>E</strong>z <strong>A</strong> <strong>D</strong>allam <strong>G</strong>ördül.”</em> – egy oktávval mélyebb, mint a gitár négy mély húrja (csupa tiszta kvart felfelé).</li>
          <li><strong>Hegedű (4 húr: G – D – A – E):</strong> <em>„<strong>G</strong>yere, <strong>D</strong>alolj <strong>A</strong>z <strong>E</strong>rdőben!”</em> – pontosan a kvintkör első négy lépése tiszta kvintekkel felfelé!</li>
          <li><strong>Brácsa és cselló (4 húr: C – G – D – A):</strong> <em>„<strong>C</strong>ica <strong>G</strong>ombolyagot <strong>D</strong>obál <strong>A</strong>lattam.”</em> – ugyancsak tiszta kvintek felfelé, C-től.</li>
          <li><strong>Ukulele (4 húr C-hangolásban: G – C – E – A):</strong> <em>„<strong>G</strong>yors <strong>C</strong>ica <strong>E</strong>ste <strong>A</strong>lszik.”</em> – és a négy üres húr hangzása pontosan illik a <em>„My Dog Has Fleas”</em> dallamára! Kivétel a szabály alól: a G-húr magasra van hangolva, a legmélyebb húr a C.</li>
        </ul>

        <h3>4. Hangközök felismerése dalkezdetekről</h3>
        <p>
          A hallásod legerősebb kapaszkodói azok az ismert dallamok, amelyeknek az elején éppen a keresett hangköz szerepel. Koppints egy hangközre, és azonnal meghallgathatod:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kis szekund (1 félhang) és nagy szekund (2 félhang)</strong>
              <span>• <strong>Kis szekund:</strong> <em>A cápa (Jaws)</em> felfelé / <em>Für Elise</em> lefelé.<br>• <strong>Nagy szekund:</strong> <em>János bácsi</em> (1. → 2. hang) vagy <em>Happy Birthday</em> (az ismételt hang után).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ k2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kis terc (3 félhang) és nagy terc (4 félhang)</strong>
              <span>• <strong>Kis terc:</strong> <em>Greensleeves</em> felfelé / <em>Zsipp-zsupp, kender-zsupp</em> vagy <em>Hey Jude</em> lefelé (szó–mi).<br>• <strong>Nagy terc:</strong> <em>Boci, boci tarka</em> vagy <em>Oh When the Saints</em> (felfelé), <em>Summertime</em> (lefelé).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ N3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta kvart (5 félhang) és tritónusz (6 félhang)</strong>
              <span>• <strong>Kvart:</strong> <em>Nászinduló (Lohengrin)</em> vagy <em>Amazing Grace</em>.<br>• <strong>Tritónusz (bőv. 4 / szűk. 5):</strong> <em>A Simpson család („The Simp-sons”)</em> vagy <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritónusz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kvint (7 félhang), szext (9 félhang) és oktáv (12 félhang)</strong>
              <span>• <strong>Kvint:</strong> <em>Ábécédé, rajtam kezdé</em> (a „bé” és a „cé” között) vagy <em>Star Wars (főtéma)</em>.<br>• <strong>Nagy szext (9 félhang):</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktáv (12 félhang):</strong> <em>Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvint</button>
          </div>
        </div>

        <h3>5. Modális hangsorok, hármashangzatok és ritmusnevek</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>A 7 modális hangsor (módusz) helyes sorrendben</h5>
            <p>
              A <strong>C – D – E – F – G – A – H</strong> fehér billentyűkből levezetve:<br>
              <strong><u>I</u>ón – <u>D</u>ór – <u>F</u>ríg – <u>L</u>íd – <u>M</u>ixolíd – <u>E</u>ol – <u>L</u>okriszi</strong><br>
              Emlékeztető: <em>„<strong>I</strong>ldi <strong>D</strong>élben <strong>F</strong>agyit <strong>L</strong>akmározott, <strong>M</strong>ari <strong>E</strong>pret <strong>L</strong>opkodott.”</em><br>
              <strong>Hallás utáni rövidítés a karakterhanggal:</strong><br>
              • dúr + magas <strong>♯4</strong> (lebegő) = <strong>líd</strong><br>
              • dúr + mély <strong>♭7</strong> (bluesos, rockos) = <strong>mixolíd</strong><br>
              • moll + világos <strong>♮6</strong> = <strong>dór</strong><br>
              • moll + sötét <strong>♭2</strong> (flamenco) = <strong>fríg</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ritmusnevek, szavak és a hármashangzatok képlete</h5>
            <p>
              <strong>Mondjuk a ritmust, ne számoljuk:</strong><br>
              • Negyed (♩): <em>„tá”</em> / <em>„Lépj!”</em><br>
              • Nyolcadpár (♪♪): <em>„ti-ti”</em> / <em>„al-ma”</em><br>
              • Nyolcadtriola (3 egy ütésre): <em>„tri-o-la”</em> / <em>„ka-ka-ó”</em><br>
              • Négy tizenhatod (4 egy ütésre): <em>„ti-ri-ti-ri”</em> / <em>„cso-ko-lá-dé”</em><br>
              <strong>Hármashangzatok távolságai (félhangban):</strong><br>
              • <strong>Dúr = 4 + 3</strong> (előbb nagy terc, aztán kis terc)<br>
              • <strong>Moll = 3 + 4</strong> (előbb kis terc, aztán nagy terc)<br>
              • <strong>Szűkített = 3 + 3</strong> • <strong>Bővített = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"A Nashville-számrendszer","subtitle":"Hogyan transzponálnak egész zenekarok pillanatok alatt, ha akkordnevek helyett számokat írnak","tag":"Gyakorlat és stúdió","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Stúdiógyakorlat és összhangzattan</span>
        <h2>A Nashville-számrendszer (Nashville Number System)</h2>
        <p class="article-lead">
          Képzelj el egy stúdiófelvételt: öt zenész életében először hall egy új dalt, három perc alatt felír egy lapra számokat, például <strong>1 – 5 – 6- – 4</strong> – és amikor az énekes hirtelen így szól: <em>„Próbáljuk meg egy egészhanggal mélyebben!”</em>, senkinek sem kell egyetlen számot sem átírnia. Pontosan erre találták ki a <strong>Nashville Number Systemet</strong>.
        </p>

        <h3>1. Hogyan született a rendszer?</h3>
        <p>
          A rendszer gyökerei az <strong>1950-es évek végi Nashville-be</strong>, a legendás <em>Music Row</em> környékére nyúlnak vissza:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. és a The Jordanaires (az 1950-es évek vége):</strong> Elvis Presley és számtalan countrysztár vokalistáiként a Jordanaires tagjai nap mint nap más énekesekkel és folyton változó hangnemekkel dolgoztak. Hogy a négyszólamú vokálokat villámgyorsan átalakíthassák, Neal Matthews a harmóniákat nem rögzített betűkkel, hanem a skála egyszerű számaival kezdte jelölni.
          </li>
          <li>
            <strong>Charlie McCoy és a stúdiómesterség (1960-as évek):</strong> a szájharmonika-virtuóz és multiinstrumentalista <strong>Charlie McCoy</strong> az 1960-as évek elején átvette az elvet, és teljes ritmusszekciókra (gitár, basszus, zongora, pedal steel, dob) fejlesztette tovább. A stúdióelit (a <em>Nashville A-Team</em>) feszes, háromórás felvételein gyakran alkalmanként három-négy dalt kellett feljátszani – kész partitúra nélkül.
          </li>
          <li>
            <strong>Titkos kódból világszintű szabvány:</strong> mivel egyetlen számos lap bármelyik hangnemben azonnal működik, a rendszer rég nemcsak a countrystúdiókat hódította meg, hanem a pop-, rock-, gospel-, dicsőítő és élő zenekarokat is világszerte.
          </li>
        </ul>

        <h3>2. Hogyan működik?</h3>
        <p>
          Az alapötlet meglepően egyszerű: abszolút akkordnevek (mint <em>G, C, D, Em</em>) helyett a <strong>dúr skálán belüli fokot</strong> írod fel arab számmal, <strong>1-től 7-ig</strong>. A lap tetején csak egyszer szerepel a kívánt hangnem (pl. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — A három dúr fok (tonika, szubdomináns, domináns)</strong>
              <span>Alapalakjukban nincs mellettük külön jel: C-dúrban ezek a <strong>C (1)</strong>, az <strong>F (4)</strong> és a <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — A három moll fok</strong>
              <span>Egy kis mínuszjel (<strong>-</strong>) vagy <strong>m</strong> jelöli a mollt: C-dúrban tehát <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> és <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — A szűkített fok (vagy 5/7)</strong>
              <span>A 7. fok természeténél fogva szűkített (C-dúrban: <strong>H°</strong>, nemzetközi jelöléssel <strong>B°</strong>). A popban és a countryban helyette rendkívül gyakran az <strong>5/7</strong> fordítás bukkan fel (G akkord H basszushanggal)!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Különbség a római számokhoz képest (I – V – vi – IV)</h4>
          <p>
            Zeneileg az <strong>I – V – vi – IV</strong> és az <strong>1 – 5 – 6- – 4</strong> pontosan ugyanazt jelenti. A római számok a klasszikus összhangzattanból származnak – a lázas stúdiómunkában azonban az arab számokat sokkal gyorsabb kézzel leírni, és két méterről is azonnal egyértelműek a kottatartón (senki sem keveri össze a <code>4</code> és a <code>6-</code> jelet, míg az <code>iv</code> és a <code>vi</code> félhomályban hasonló!).
          </p>
        </div>

        <h3>3. A legfontosabb jelek a lapon (stúdiós gyorsírás)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Mínusz (vagy m) = moll akkord</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Perjel = akkord más basszushang fölött</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Aláhúzva = 2 akkord egy ütemben (split bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Gyémánt = egyszer megütni és kicsengetni</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Kör = szűkített hármashangzat</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = előrehozott belépés (szinkópa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>1 szám = 1 teljes ütem:</strong> ha <code>1  4  5  1</code> áll ott, minden akkord egy teljes ütemet kap (többnyire 4 ütést).
          </li>
          <li>
            <strong>Aláhúzás = split bar (osztott ütem):</strong> ha két szám közösen van aláhúzva (<u>4 &nbsp; 5</u>), egy ütemen osztoznak (2-2 ütés).
          </li>
          <li>
            <strong>Moll dalok a stúdióban:</strong> sok nashville-i zenész a moll dalokat is a <em>párhuzamos dúr skálából</em> gondolja végig. Egy a-moll dal ekkor gyakran a „Key: C” alatt szerepel, <strong>6- – 4 – 1 – 5</strong> alakban – így minden megszokott számminta azonnal kéznél marad.
          </li>
        </ul>

        <h3>4. Jellegzetes stúdiószínek és törtakkordok</h3>
        <p>
          A 7 alapfokon túl szinte minden modern country-, pop- vagy gospellapon találkozol ezzel a hat stúdióklasszikussal (példa <strong>C-dúrban</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — Első fordítás, terccel a basszusban</strong>
              <span>Az <strong>1 → 1/3 → 4</strong> menetet (C → C/E → F) csodálatosan folyékony basszusmenettel (C → E → F) köti össze.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — A gospel és a pop késleltetése (9sus4-hangzás)</strong>
              <span>Meleg, lebegő és nemes hangzás a záróakkord előtt – a 80-as és 90-es évek ezernyi balladájának ismertetőjele.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) — Átmenő basszus (h)</strong>
              <span>A stúdióban nagyon gyakran a szűkített 7° helyett áll, és a lépcsőzetes basszussal (<strong>1 → 5/7 → 6-</strong>) lágyan vezet lefelé.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B / B♭) — Rock- és southern country szín</strong>
              <span>A mixolídból kölcsönzött akkord (pl. <strong>1 – ♭7 – 4 – 1</strong>, mint a <em>Sweet Home Alabama</em> című dalban vagy számtalan rockhimnuszban).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — A moll szubdomináns</strong>
              <span>Egy rövid <strong>4 → 4- → 1</strong> váltás (F → Fm → C) azonnal borongós mozihangulatot varázsol a refrénbe.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-dúr a Dm helyett) — Váltódomináns az 5-höz</strong>
              <span>Ha a 2. fok mínusz nélkül, dúr akkordként szerepel, erős lendülettel húz közvetlenül az <strong>5</strong> felé (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Nézz utána az interaktív diagramon</h4>
          <p>
            A <strong>Nashville-számrendszer eszközben</strong> mind a 12 hangnemre rákoppinthatsz, és minden fokot azonnal meghallgathatsz – a különálló <strong>Kápóátszámítóban</strong> pedig közvetlenül átszámíthatod a hangzó hangnemet, a bundot és a lefogott formákat:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville-diagram megnyitása</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Kápóátszámító megnyitása</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Miért térnek vissza a hibáim?","subtitle":"Hogyan ismétli célzottan a Lauscher az összetévesztett hangzásokat – és miért hat olyan jól az elosztott gyakorlás","tag":"Tanulás és módszer","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Tanulás rendszerrel</span>
        <h2>A hibáid a személyes gyakorlási terved</h2>
        <p class="article-lead">
          Talán már feltűnt: ha az imént egy kis szextet nagynak hallottál, néhány feladattal később pontosan ez a kis szext bukkan fel újra. Ez nem véletlen. A Lauscher megjegyzi, mit tévesztesz össze, és addig hozza vissza, amíg biztosan nem megy – pontok és kijelzés nélkül, csak úgy mellékesen.
        </p>

        <h3>Mi történik közben a háttérben</h3>
        <ul class="article-steps-list">
          <li><strong>Előbb egy rövid szünet:</strong> az összetévesztett elem soha nem jön vissza azonnal, legkorábban 2–3 feladattal később. Így valóban fel kell ismerned, nem csupán az előző válaszra emlékezned.</li>
          <li><strong>Aztán növekvő távolsággal:</strong> az első találat után 5–8 feladatot vár, utána 8–11-et. Minden távolság kicsit nagyobb – pontosan így vándorol a tudás a hosszú távú memóriába.</li>
          <li><strong>Amíg valóban biztos nem lesz:</strong> csak 2 elsőre eltalált válasz után számít megtanultnak. Ha többször is összetévesztetted, 3 kell hozzá.</li>
          <li><strong>A másik oldal is:</strong> a tévesen választott válasz is sorra kerül egyszer. Az összetévesztésnek mindig két oldala van – te mindkettőt gyakorlod.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Így nézhet ki ez egy gyakorláson belül:</strong></div>
          <div>4. feladat: a kis szextet nagynak hallod. ✗</div>
          <div>7. feladat: újra a kis szext – ezúttal helyesen. ✓</div>
          <div>8. feladat: összehasonlításul egyszer megszólal a nagy szext.</div>
          <div>14. feladat: még egyszer a kis szext – ismét helyesen. ✓ Megtanultad!</div>
        </div>

        <h3>Napokon át: a gyengeségeid súlyai</h3>
        <p>
          A folyamatban lévő gyakorlás emlékezete csak addig él, amíg az alkalmazás nyitva van. Hogy a nehéz dolgok egy újraindítás után ne tűnjenek el egyszerűen, a Lauscher kis <strong>gyengeségsúlyokat</strong> is vezet: minden hiba növeli egy elem súlyát, minden elsőre eltalált válasz csökkenti. Így az egészen szokásos véletlenszerű válogatásban a nehéz jelöltek akár négyszer olyan gyakran kerülnek elő.
        </p>
        <p>
          És mivel a fejlődés valódi, a súlyok maguktól elhalványulnak: négy nap múlva egy régi hiba már csak feleannyit számít. Amit időközben megtanultál, az tehát magától visszakerül a szokásos középmezőnybe.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ahol működik</h5>
            <p>Minden gyakorlatban, amelynek rögzített válaszai vannak: hangközök, akkordok, kadenciafokok, móduszok, szolmizáció, kottaolvasás, ütemfajták és frekvenciasávok.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ahol tudatosan nem</h5>
            <p>A vizsgákban minden méltányosan véletlenszerű marad, a „Csak hallgatás” módban pedig semmit sem értékelünk. A súlyok csak helyben, az eszközödön vannak, és veled tartanak, ha elmented a profilod.</p>
          </div>
        </div>

        <h3>Miért működik ez ilyen jól</h3>
        <ul class="article-steps-list">
          <li><strong>Elosztott ismétlés:</strong> Hermann Ebbinghaus már a 19. században leírta a felejtési görbét. Azóta az emlékezetkutatás újra meg újra igazolja: amit növekvő szünetekkel ismétlünk, azt sokkal tovább megjegyezzük, mint amit egyszerre bemagolunk.</li>
          <li><strong>Felidézés a puszta hallgatás helyett:</strong> minden ismétlés egy kis teszt. Az aktív emlékezés jobban megerősíti az emléknyomot, mint az egyszerű újrahallgatás.</li>
          <li><strong>Utána hallgasd tovább háttérben:</strong> valószínűleg a kettő együtt hat a legjobban. Gyakorlás után kapcsold be a „Csak hallgatás” módot, és hagyd, hogy ugyanazok a hangzások még néhány percig szóljanak, miközben mást csinálsz.</li>
          <li><strong>A kontraszt élesíti a fület:</strong> ha a hasonló hangzásokat közvetlenül egymás mellett hallod, a füled épp azt a különbséget tanulja meg, amelyik számít.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Halláspróba: egy tipikus összetévesztés</h4>
          <p>A kis és a nagy szext között csak egy félhang a különbség. Hallgasd meg őket egymás után, és figyelj a színükre: lágy és borongós – vagy nyitott és ragyogó?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Kis szext</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Nagy szext</button>
          </div>
        </div>

        <h3>Így hozod ki belőle a legtöbbet</h3>
        <ul class="article-steps-list">
          <li><strong>Ne kattintsd el a hibát:</strong> téves válasz után használd az A/B összehasonlító gombokat, és hallgasd meg tudatosan mindkét hangzást.</li>
          <li><strong>Inkább röviden és gyakran:</strong> a hétre elosztott több rövid gyakorlás tökéletesen illik a növekvő távolságokhoz.</li>
          <li><strong>Hallgass, ne találgass:</strong> egy őszinte hiba többet segít, mint egy szerencsés találat – pontosan megmutatja, hol kell még táplálék a fülednek.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Miért idézi a dór Santanát?","subtitle":"Egyetlen hang teszi a különbséget: így ismered fel a móduszokat a karakterhangjukról","tag":"Móduszok és hangszín","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Móduszok hallás után</span>
        <h2>Hét szín ugyanabból a hét hangból</h2>
        <p class="article-lead">
          Játssz a zongorán csak a fehér billentyűkön – egyszer C-től C-ig, egyszer D-től D-ig. Pontosan ugyanazok a hangok, az egyik mégis gyerekdalra emlékeztet, a másik pedig Santana <em>„Oye Como Va”</em> című számára. Az ok: az alaphanggal együtt az otthon is elmozdul, így a félhanglépések más helyre kerülnek. Pontosan ez adja minden módusz színét.
        </p>

        <h3>A trükk: mindig a dúrhoz vagy a mollhoz viszonyíts</h3>
        <p>
          Senki sem hét skálát hall kívülről. A gyakorlott fül inkább két kérdést tesz fel: <strong>dúrnak vagy mollnak hangzik az alapakkord?</strong> Majd: <strong>melyik az az egyetlen hang, amelyik eltér a szokásos dúrtól vagy molltól?</strong> Ennek a neve <strong>karakterhang</strong> – ez a módusz egész személyisége.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Líd = dúr ♯4-gyel</h5>
            <p>A felemelt kvart elveszi a dúr talajhoz kötöttségét: lebegő, ámuló, filmszerű. Jellemző John Williams filmzenéire, a <em>Simpson család</em> főcímdalára és Joe Satrianira.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Akkordinga: I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolíd = dúr ♭7-tel</h5>
            <p>A leszállított szeptim földszagúvá, lazává és rockossá teszi a dúrt – a sürgető vezetőhang nélkül. Hallható a <em>„Sweet Home Alabama”</em> és a <em>„Norwegian Wood”</em> című dalban, valamint számtalan rock- és folkriffben.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Akkordinga: I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dór = moll ♮6-tal</h5>
            <p>A nagy szext megvilágítja a mollt: laza, groove-os, egy kicsit reménykedő. Az <em>„Oye Como Va”</em>, Miles Davis <em>„So What”</em> című darabja és a <em>„Scarborough Fair”</em> ebből él.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Akkordinga: i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Fríg = moll ♭2-vel</h5>
            <p>A közvetlenül az alaphang fölötti kis szekund sötét, spanyolos és fenyegető – a flamenco és a metálriffek kedvence.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Jellegzetes fordulat</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Akkordinga: i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Szomszédok egyetlen különbséggel</h3>
        <p>A legtöbb tévesztés két olyan módusz között történik, amelyek csak egyetlen hangban különböznek. Hallgasd meg a párokat közvetlenül egymás után, mindig a C alaphangról:</p>
        <p><strong>Ión ↔ líd:</strong> csak a kvart (F vagy Fisz)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ión</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-líd</button>
        </div>
        <p><strong>Ión ↔ mixolíd:</strong> csak a szeptim (H vagy B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-ión</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-mixolíd</button>
        </div>
        <p><strong>Eol ↔ dór:</strong> csak a szext (Asz vagy A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eol</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-dór</button>
        </div>
        <p><strong>Eol ↔ fríg:</strong> csak a szekund (D vagy Desz)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-eol</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-fríg</button>
        </div>

        <h3>A világostól a sötétig</h3>
        <p>
          Ha a hét móduszt aszerint rendezzük, hány hangjuk van leszállítva a lídhez képest, létra rajzolódik ki a legvilágosabb hangzástól a legsötétebbig: <strong>líd → ión → mixolíd → dór → eol → fríg → lokriszi</strong>. Minden lépés jobbra pontosan egy hangot szállít le. A lokriszi van legalul: szűkített kvintje miatt nincs stabil alapakkordja, és szinte csak a metálban és a jazzben bukkan fel.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Tovább a móduszok segédletéhez →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Tippek a móduszok gyakorlásához</h4>
          <ul class="article-steps-list">
            <li><strong>Előbb dúr vagy moll:</strong> az alaphang fölötti terc azonnal megfelezi a választékot.</li>
            <li><strong>Kapcsold be a kitartott alaphangot:</strong> egy kitartott alaphang fölött sokkal tisztábban hallod a karakterhang minden súrlódását.</li>
            <li><strong>Dúdold az alaphangot:</strong> figyeld meg, melyik hang „idegen, de szép”. Szinte mindig az a karakterhang.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Test, él és levegő","subtitle":"Hogyan beszélnek a hangtechnikusok a frekvenciákról – és mit jelentenek a sávok a produkciós gyakorlatokban","tag":"Produkció és keverés","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frekvenciák hallása</span>
        <h2>Térkép 20 Hz-től 20 kHz-ig</h2>
        <p class="article-lead">
          A stúdióban szinte senki sem mondja: „Kérek 3 dB-lel többet 2,5 kHz-en.” Inkább ezt hallod: „A gitárnak több él kell”, „Sáros a keverék” vagy „Adj egy kis levegőt az éneknek”. E képek mögött elég pontos frekvenciatartományok vannak. Aki ismeri őket, azonnal megérti a keverési tanácsokat – és a produkciós gyakorlatokban gyorsabban a helyükre teszi a sávokat.
        </p>

        <p>
          A fülünk nagyjából 20 Hz és 20 kHz között hall, a felső határ a korral csökken. Mivel a hangmagasságot nem lineárisan, hanem arányokban érzékeljük, a frekvencia minden megkétszereződése egy oktáv: a 63 → 125 → 250 → 500 Hz a fülednek egyforma lépés, bár a számok egyre nagyobbat ugranak.
        </p>

        <div class="article-highlight-box">
          <h4>Halláspróba: egyszer végig a spektrumon</h4>
          <p>Egy szinuszhang nagy lépésekben vándorol 63 Hz-től 12 kHz-ig. A legaljához és a legtetejéhez jó fejhallgató kell – a telefon hangszórója alig szólaltatja meg a szélsőségeket. Kérlek, halkan kezdd!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Szinuszvándorlás 63 Hz → 12 kHz</button>
        </div>

        <h3>A sávok és beceneveik</h3>
        <p>Minden gomb előbb semlegesen szólaltatja meg a rózsazajt, aztán erőteljes kiemeléssel az adott sávban – pontosan úgy, mint az EQ-gyakorlatban. Figyeld meg, mi változik, és keress rá saját szót.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Mélyek: alap és nyomás</h5>
            <p>Itt lakik a lábdob, a basszus és a mély hangszerek alaphangja. A szubbasszust inkább a testedben érzed, mint hallod. Ha túl sok: dübörgő, dongó. Ha túl kevés: vékony és erőtlen.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mélyközép: melegség vagy sár</h5>
            <p>Itt szinte minden hangszernek van energiája, ezért ez a tartomány gyorsan feltorlódik. Egy kevés meleg és telt, a túl sok sáros vagy dobozhangú. Keveréskor itt vágnak a leggyakrabban.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Közép: test és mag</h5>
            <p>A gitár, a zongora és az ének központja. Ha túl sok, orrhangú, bádogos vagy telefonszerű, ha túl kevés, üreges. Itt dől el, felismerhető marad-e egy hangszer.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Jelenlét: él és érthetőség</h5>
            <p>Itt a legérzékenyebb a fülünk. Némi kiemelés előretolja az éneket és a gitárt, és érthetővé teszi a mássalhangzókat. A túl sok gyorsan kemény, agresszív és fárasztó lesz.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Magasak: csillogás és levegő</h5>
            <p>6–8 kHz körül vannak a sziszegő hangok és a cintányérok (ha túl sok: éles és sziszegő), fölöttük a ragyogás és a „levegő”, amelytől a keverék nyitott és igényes hangzású.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Miért szavak számok helyett?</h3>
        <p>
          A számok pontosak, a szavak azt írják le, amit hallasz. Ráadásul minden frekvenciaadat valójában tartomány: a széles EQ (mint az EQ-gyakorlat 1. szintjén) csaknem egy oktávra hat, a sebészi EQ (3. szint) csak egy keskeny csíkra. Az olyan szó, mint az „él”, ezért környéket jelent, nem pontos pontot.
        </p>
        <div class="k-song-ref">
          <strong>Profi fogás: „boost and sweep”:</strong> a hangmérnökök erősen kiemelnek egy keskeny sávot, és lassan végigpásztázzák vele a spektrumot, amíg a zavaró rész hangossá nem válik. Aztán pontosan ott vágnak. Az EQ-gyakorlat ezt a hallást fejleszti.
        </div>

        <h3>Védd a füledet</h3>
        <p>
          A frekvenciagyakorlás halkan sikerül a legjobban. Nagy hangerőn a mélyek és a magasak jobban előtérbe kerülnek, és a fül gyorsan elfárad. Úgy állítsd be a hangerőt, hogy közben még rendesen beszélgethetnél, és 20–30 perc után tarts szünetet.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Tudástár: produkció →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Miért hangoljuk el szándékosan a zongorát?","subtitle":"Tiszta és egyenletes hangolás, a püthagoraszi komma, és mit jelent a hangolóban a „Sweetened”","tag":"Hangolás és akusztika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hangolás és akusztika</span>
        <h2>Egy kompromisszum, amelyet nap mint nap hallasz</h2>
        <p class="article-lead">
          Egy frissen hangolt zongora szigorúan véve szinte minden hangközében egy egészen kicsit hamis – méghozzá teljesen szándékosan. Csak így lehet ugyanazon a billentyűzeten mind a 24 dúr és moll hangnemben játszani. Emögött egy számtani probléma áll, amely több mint 2000 éve foglalkoztatja a zenészeket.
        </p>

        <h3>Tiszta hangközök: egyszerű számarányok</h3>
        <p>
          Ha két hang különösen nyugodtan szól együtt, a frekvenciáik egyszerű arányban állnak: oktáv <strong>2:1</strong>, kvint <strong>3:2</strong>, nagy terc <strong>5:4</strong>. Ekkor a felhangjaik pontosan egymásra illenek, és semmi sem lebeg.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Tovább a „Konszonancia és disszonancia” cikkhez →</button>
        </div>

        <h3>A probléma: tizenkét kvint nem ér körbe</h3>
        <p>
          Ha tizenkét tiszta kvintet rakunk egymásra (C – G – D – A – E – …), újra C-re érkezünk, hét oktávval feljebb. Elvileg. Valójában a kvinttorony egy kicsivel túl magas: a (3/2)¹² nagyjából 129,75, hét oktáv viszont pontosan 2⁷ = 128. Ennek a nagyjából 23,5 centes – majdnem negyed félhangnyi – résnek a neve <strong>püthagoraszi komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: a komma</h4>
          <p>Előbb a szokásos C, aztán a kettő egyszerre: a tizenkét tiszta kvint végén álló C (visszahozva a kiinduló oktávba) az eredetivel együtt. A hullámzás az a rés, amelynek valahol el kell tűnnie a rendszerben.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Eredeti C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvintekből kapott C + eredeti C</button>
          </div>
        </div>

        <h3>A megoldás: minden félhang egyforma</h3>
        <p>Az <strong>egyenletes hangolás</strong> igazságosan elosztja a kommát mind a tizenkét kvint között. Minden félhang pontosan egyforma (100 cent). A következmények:</p>
        <ul class="article-steps-list">
          <li><strong>Kvintek:</strong> csak alig 2 centtel szűkebbek – gyakorlatilag tiszták. Legfeljebb lassú lebegést hallasz.</li>
          <li><strong>Nagy tercek:</strong> nagyjából 14 centtel tágabbak. Aki jól figyel, gyors vibrálást vesz észre a hangzásban.</li>
          <li><strong>Cserébe:</strong> minden hangnem egyformán jól szól, és korlátlanul lehet modulálni vagy transzponálni.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Halláspróba: tiszta és egyenletes</h4>
          <p>Figyelj a gyors vibrálásra az egyenletes hangolású tercnél – a tiszta tercnél a hangzás nyugodtan áll. A kvinteknél sokkal kisebb a különbség.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Tiszta nagy terc (5:4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Egyenletes hangolású nagy terc</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Tiszta kvint (3:2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Egyenletes hangolású kvint</button>
          </div>
        </div>

        <h3>Pillantás a történelembe</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Püthagoraszi (középkor)</h5>
            <p>Tiszta kvintek, cserébe nagyon éles tercek – ez illett egy olyan zenéhez, amely főként kvintekre és oktávokra épült.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Középhangos (reneszánsz és kora barokk)</h5>
            <p>Tiszta nagy tercek, cserébe egy használhatatlan „farkaskvint”. A távoli hangnemek hamisan szóltak, ezért kerülték őket.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Jól temperált és egyenletes</h5>
            <p>Bach <em>Das Wohltemperierte Klavier</em> című gyűjteménye (1722) megmutatta, hogy mind a 24 hangnemben lehet játszani – még enyhe színkülönbségekkel. A teljesen egyenletes hangolás a 19. században terjedt el, és ma ez a szabvány.</p>
          </div>
        </div>

        <h3>Mi köze ehhez a hangolónak</h3>
        <ul class="article-steps-list">
          <li><strong>Egyenletes:</strong> az alapbeállítás. Minden húrt az egyenletes hangolás szerinti magasságára hangolunk.</li>
          <li><strong>Sweetened (gitár, az „Intonáció” alatt):</strong> a bundok egyenletes hangolás szerint vannak elhelyezve, de lefogáskor a húrfeszesség és az ujjnyomás sok hangot kissé felfelé húz. A Sweetened hangolás ezért a legtöbb húrt 0,5–2 centtel mélyebbre hangolja, a viszonyítási alap a H-húr marad. Az első fekvés nyitott akkordjai így kerekebbek.</li>
          <li><strong>Railsback (zongora, a „Széthúzás” alatt):</strong> a zongorahúrok merevek, felhangjaik kissé magasabban vannak az elvártnál. A zongorahangolók ezért széthúzzák az oktávokat: a basszust mélyebbre, a diszkantot magasabbra – a széleken akár 30 centtel. A görbe O. L. Railsback fizikus nevét viseli.</li>
          <li><strong>Kamarahang:</strong> az A 440 Hz a nemzetközi szabvány. Sok zenekar kissé magasabbra, 442 vagy 443 Hz-re hangol, a barokk együttesek gyakran mélyebbre, 415 Hz-re. A hangolóban az értéket az A-szabályozóval állítod be.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Hangoló megnyitása →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Jazzfelrakások hallás után","subtitle":"Hogyan formálja a terc és a szeptim a hangzást, és mikor dönt a kvint","tag":"Jazzharmónia","render":() => `
      <div class="article-body">
        <h2>Egy akkord, két fekvés</h2>
        <p class="article-lead">A felrakás az akkordhangok elosztása a szólamok között. Hallgasd meg kétszer a C7-et. A C alaphang a basszusban marad. Melyik hang vándorol felfelé?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 szűk fekvésben</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 tág fekvésben</button>
          <p>Az E terc egy oktávval feljebb ugrik. Így a kis szeptim a terc alá kerül. Magyar neve B, nemzetközi jelölése B♭.</p>
        </div>
        <h3>Mit hagyhatsz el</h3>
        <p>Mindkét példa megvan a G kvint nélkül. A C fölött már a nagy tercből és a kis szeptimből hallod, hogy C7. Ha a szeptimet egy félhanggal felemeled, Cmaj7 lesz belőle. A D nagy nónával pedig Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 kvint nélkül</button>
        <h3>Amikor egy félhang dönt</h3>
        <p>A következő két hangzásban az alaphang, a kis terc és a kis szeptim ugyanaz marad. Kövesd a G kvintet a többi hang között. A második példában egy félhanggal lejjebb kerül.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Csak a szűkített kvint teszi hallhatóvá a félszűkített akkordot.</p>
        </div>
        <p>A maj9, a 7♭9 és a 7♯9 akkordot az „Akkordok (együtt)” gyakorlat 4. szintjén is gyakorolhatod.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Jazzmenetek hallás után","subtitle":"A ii–V–I menettől a turnaroundig és a tritónuszhelyettesítésig","tag":"Jazzharmónia","render":() => `
      <div class="article-body">
        <h2>Két út C-dúrba</h2>
        <p class="article-lead">Figyeld a basszust. D-n vagy F-en kezdődik? Mindkét menet G7-en át vezet vissza a Cmaj7 tonikára. Itt közvetlenül hallod a meneteket. A gyakorlatban tájékozódásul előbb a tonika szólal meg.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>A Dm7 a második fokon áll. Az ii7–V7–Imaj7 kapcsolat rövid neve ii–V–I. A Dm7 F hangja a G7-ben fekve marad, majd egy félhanggal az E-re süllyed. A második példában a basszus a negyedik fokról indul.</p>
        </div>
        <h3>Mollban</h3>
        <p>A D fölött most F, Asz és C szól. Az Asz szűkített kvint a Dm7-ből félszűkített akkordot formál (iiø7). Hasonlítsd össze az Fm7-tel (iv7). A G7 itt egyszerű c-moll hármashangzatra oldódik.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>A turnaround visszavezet az elejére</h3>
        <p>Hallgasd meg a menetet kétszer egymás után. A G7-en nyitva maradó vég újra a Cmaj7 felé húz. A második példában az Am7 terce C-ről Ciszre emelkedik. Így lesz a vi7-ből az A7 mellékdomináns (VI7), amely a Dm7 felé tör.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritónuszhelyettesítés</h3>
        <p>Cseréld a G7-et Desz7-re (♭II7). A G és a Desz alaphang egy tritónusznyira van egymástól. A G7 két feszültséghangja, a H és az F megmarad a hangzásban. A Desz7-ben a H neve már Cesz. A terc és a szeptim szerepet cserél. A basszus két félhanglépéssel megy D-ről Deszen át C-re.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Desz7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfrazeálás és swing","subtitle":"Akkordhangok, megközelítések, szinkópák, egyenes és swingelt nyolcadok","tag":"Jazz és dallam","render":() => `
      <div class="article-body">
        <h2>Akkordhangok és célhangok</h2>
        <p class="article-lead">Egy jazzdallam ritkán vándorol céltalanul a skálán. Az akkord hallható támpontjai felé tart – mindenekelőtt a terc és a szeptim felé. Ha egy motívum Cmaj7 fölött a H nagy szeptimre érkezik, azonnal hallod a jellegzetes jazzszínt.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motívum Cmaj7 fölött (célhang: H)</button>
          <p>Hallgatáskor indulj az első hangtól, és figyeld meg, melyik akkordhangon pihen meg a frázis.</p>
        </div>
        <h3>Kromatikus megközelítő hangok és szinkópák</h3>
        <p>Hogy izgalmasabban érjünk el egy célhangot, gyakran egy skálaidegen hangot teszünk elé egy félhanggal alulról vagy felülről – például Fiszt a G elé vagy Eszt az E elé. Közben a jazzfrázisok szívesen hangsúlyozzák a könnyű ütemrészeket (az „és” helyeket), és átkötik őket a következő ütésre. Az ilyen szinkópák előrelendületet adnak a dallamnak.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Szinkópa és kromatikus megközelítés</button>
        <h3>Frazeálás a ii–V–I fölött</h3>
        <p>A Dm7 – G7 – Cmaj7 menetben a vezérhangok félhanglépéssel váltanak: az F (a G7 szeptimje) közvetlenül az E-re (a Cmaj7 tercére) esik. Ha diktáláskor előbb az akkordokat követed, sok célhang szinte magától adódik.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Egyenes frázis a ii–V–I fölött</button>
        <h3>Egyenes nyolcadok és swing – ugyanaz a kotta, más játék</h3>
        <p>A jazzben a swingnyolcadokat szinte mindig szokásos, egyenes nyolcadokként jegyzik le. A jellegzetes hosszú–rövid érzet csak játék közben, ugyanazon az ütésen belül születik meg. A szünetek, az átkötések, az ütemhatárok és a kíséret közben megtartják rögzített metrikai helyüket.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Ugyanaz a frázis: egyenesen</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Ugyanaz a frázis: swinggel</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ A swingdallam egyedül</button>
          <p><strong>Fontos a gyakorlathoz:</strong> az itt használt 2:1 arány (mint egy negyedből és nyolcadból álló triola) a hallásfejlesztéshez egyszerűsített gyakorlóváltozat. A valódi jazzben a swing nem merev rács – tempótól, stílustól és kifejezéstől függően könnyedebb, lazább vagy élesebb. A diktálásban mindkét esetben ugyanazokat a leírt nyolcadokat jegyzed le.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmónia: ugyanaz a Fisz, mint a Gesz?","subtitle":"Egy billentyű, két név: miért árulja el az írásmód, merre tart egy hang","tag":"Harmónia és hangjegyírás","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmónia és hangjegyírás</span>
        <h2>Egy billentyű, két név</h2>
        <p class="article-lead">
          A zongorán az F és a G között egyetlen fekete billentyű van. Hol Fisz a neve, hol Gesz. Az egyformán szóló, de másképp írt hangokat <strong>enharmonikusan egyenlőnek</strong> nevezzük. Aki az egyik nevet a másikra cseréli, <strong>enharmonikus átértelmezést</strong> végez.
        </p>

        <h3>Ezek a hangok egy billentyűn osztoznak</h3>
        <ul class="article-steps-list">
          <li><strong>Fekete billentyűk:</strong> Cisz = Desz, Disz = Esz, Fisz = Gesz, Gisz = Asz, Aisz = B. A magyar B nemzetközi jelölése B♭.</li>
          <li><strong>Fehér billentyűk:</strong> Eisz = F, Fesz = E, Hisz = C, Cesz = H. Tehát ezek előtt is állhat módosítójel.</li>
          <li><strong>Kettős módosítójelek:</strong> Fiszisz (F kettőskereszttel) = G, Heszesz (H kettős bével) = A.</li>
        </ul>

        <h3>Miért nem elég egy név</h3>
        <p>
          A dúr és a moll skálák minden törzshangot pontosan egyszer használnak. A D-dúr ezért D – E – <strong>Fisz</strong> – G – A – H – Cisz. Gesszel két különböző G állna a skálában, F viszont egy sem. Desz-dúrban fordítva van: Desz – Esz – F – <strong>Gesz</strong> – Asz – B – C. Itt a Fisz zavarná meg a rendet.
        </p>
        <p>
          Ugyanez érvényes az akkordokra. A hármashangzatok tercekből épülnek, tehát minden második törzshangból. A c-mollt így írjuk: C – Esz – G. A C – Disz – G a zongorán ugyanúgy szól, de már nem úgy néz ki, mint egy hármashangzat.
        </p>

        <h3>Az írásmód mutatja az irányt</h3>
        <p>
          A kereszt gyakran felfelé mutat, a bé gyakran lefelé: a Gisz az A felé törekszik, az Asz a G felé. Hallgasd meg előbb a billentyűt önmagában, aztán két környezetben.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: Gisz vagy Asz?</h4>
          <p>A középső akkordban mindkétszer ugyanaz a billentyű szól. A-mollban az E7 terce, és vezetőhangként felfelé, az A-ra húz. C-dúrban az f-moll terce, és lefelé, a G-re süllyed.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Csak a hang</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Giszként: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Aszként: C – Fm – C</button>
          </div>
        </div>
        <p>
          Ettől a hangközök neve is megváltozik. Az F – Asz <strong>kis terc</strong>, az F – Gisz <strong>bővített szekund</strong>. Mindkettő három félhang. A fül az összefüggés alapján dönt, a kotta ezt a döntést rögzíti.
        </p>

        <h3>Egy tritónusz, két cél</h3>
        <p>
          A tritónusznál válik igazán izgalmassá a dolog. A H és az F billentyű benne van a G7-ben, és Cesz–F írásmóddal a Desz7-ben is. A két akkord tehát osztozik legfeszültebb magján, mégis egészen különböző hangnemekbe oldódik.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: ugyanaz a feszültség, két oldás</h4>
          <p>A H – F szűkített kvint, és befelé, a C – E tercre húzódik össze. A Cesz – F bővített kvart, és kifelé, a B – Gesz hangokra nyílik.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Csak a tritónusz</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Desz7 → Gesz</button>
          </div>
        </div>
        <p>
          A zeneszerzők az ilyen kétértelműséget arra használják, hogy meglepő módon távoli hangnembe váltsanak. Ennek neve <strong>enharmonikus moduláció</strong>. A jazzben a G7-et szívesen cserélik közvetlenül Desz7-re, ez a <strong>tritónuszhelyettesítés</strong>.
        </p>

        <h3>A hangnemeknek is van hasonmásuk</h3>
        <p>
          A Fisz-dúr (6 ♯) és a Gesz-dúr (6 ♭) ugyanazokon a billentyűkön szól, és a kvintkör alján találkozik. Más pároknál többnyire a kevesebb előjegyzésű írásmód győz: Desz-dúr (5 ♭) a Cisz-dúr (7 ♯) helyett, H-dúr (5 ♯) a Cesz-dúr (7 ♭) helyett.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Tovább a kvintkörhöz →</button>
        </div>

        <h3>Valóban mindig ugyanúgy szól?</h3>
        <p>
          Zongorán és billentyűs hangszeren igen, mert az egyenletes hangolás minden félhangot egyformává tesz. Tiszta hangolásban nem: ha a C-től két tiszta nagy tercet építünk felfelé, egy Giszhez jutunk. Az Asz egy tiszta nagy terccel van a felső C alatt, és nagyjából 41 centtel magasabb, tehát majdnem egy fél félhanggal.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: tiszta Gisz és tiszta Asz</h4>
          <p>Hasonlítsd össze előbb külön a két hangot. Együtt jól hallhatóan súrlódnak.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Tiszta Gisz</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Tiszta Asz</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ A kettő együtt</button>
          </div>
        </div>
        <p>
          Ezért néhány reneszánsz és barokk orgonának és csembalónak osztott fekete billentyűi voltak. Aki énekel vagy vonós hangszeren játszik, a hangmagasságot ma is az összefüggéshez igazítja. Dallamokban egy olyan vezetőhang, mint a Gisz, gyakran még közelebb is húzódik a céljához, és magasabb lesz az Asznál.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Tovább a hangolásról szóló cikkhez →</button>
        </div>

        <h3>Így találod meg a helyes írásmódot</h3>
        <ul class="article-steps-list">
          <li><strong>Nézd meg a hangnemet:</strong> ha a hang a skálához tartozik, annak az előjegyzése érvényes.</li>
          <li><strong>Nézd meg az akkordot:</strong> a hármashangzatokat és szeptimakkordokat úgy írd le, hogy tercekből épüljenek fel.</li>
          <li><strong>Nézd meg az irányt:</strong> a kromatikus átmenőhangokat felfelé többnyire ♯ jellel írjuk (F – Fisz – G), lefelé többnyire ♭ jellel (G – Gesz – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Módosítójelek a vonalrendszerben →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Jó ez a tab?","subtitle":"Öt lépésben ellenőrizd füllel, helyesek-e a számok","tag":"Gyakorlat","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Gyakorlat</span>
        <h2>Jó ez a tab?</h2>
        <p class="article-lead">Az internetes tabokat gyakran rajongók írják le hallás után. Némelyik nagyon pontos, másokban hibás számok állnak. Öt lépésben kiderítheted, megbízhatsz-e egy tabban.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>A példánk</h4>
          <p>Így áll a riff a tabban. Eljátszva egy helyen másként szól. Megtalálod, mielőtt továbbolvasnál?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Ahogy a tabban áll</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Eljátszva</span></button>
          </div>
        </div>

        <h3>1. Tisztázd a hangolást és a kápót</h3>
        <p>Nézd meg először a tab elejét. Ott szerepel többnyire a hangolás és a kápó bundja. Ha nálad <strong>minden egyformán</strong> túl magas vagy túl mély, a számok valószínűleg helyesek, és csak a kápó vagy a hangolás hiányzik.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ugyanazok a fogások, kápóval és kápó nélkül</h4>
          <p>A 2. bundra tett kápóval az egész riff egy egészhanggal magasabban szól.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Kápó nélkül</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kápó a 2. bundon</span></button>
          </div>
        </div>

        <h3>2. Hasonlítsd össze a kezdőhangot</h3>
        <p>Játszd el csak az első hangot, és énekeld utána. Aztán hallgasd meg a felvétel elejét. Ugyanaz a hang? Csak akkor érdemes továbbmenni, ha a kezdés stimmel.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Kezdőhang</span></button>
        </div>

        <h3>3. Kövesd füllel a dallam irányát</h3>
        <p>Dúdold a dallamot, és húzd végig az ujjad a tabon. Ha az ujjad magasabb húrra vagy magasabb bundra lép, a dallam többnyire felfelé megy. Vigyázz a húrváltásnál: az A-húr 5. bundja ugyanúgy szól, mint az üres D-húr.</p>

        <h3>4. Kopogd el a ritmust</h3>
        <p>Sok internetes tabból hiányzik a ritmus. Kopogd együtt a felvétellel, és mondd hozzá a számokat. Így észreveszed, melyik hangok rövidek.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ugyanazok a számok, más ritmus</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">A mi riffünk</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Más ritmussal</span></button>
          </div>
        </div>

        <h3>5. Vizsgáld meg külön a gyanús helyeket</h3>
        <p>Ha valami hamisan szól, játszd el csak azt a hangot és az előtte állót. Aztán próbáld ki egy bunddal feljebb és eggyel lejjebb. Gyakran csak egy bundról vagy a szomszédos húrról van szó.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Megoldás</h4>
          <p>A harmadik hang volt hibás: a tabban az A-húr 2. bundja állt, valójában a 3. bund szól.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Ahogy a tabban áll</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Eljátszva</span></button>
          </div>
        </div>

        <h3>A te fogásod is lehet más</h3>
        <p>Ugyanaz a hang gyakran több helyen is megtalálható. Ha valaki a videóban máshol fogja le, mint a tabban, attól még mindkettő helyes lehet. Az a döntő, amit hallasz.</p>

        <div class="article-highlight-box">
          <h4>A tab régebbi, mint gondolnád</h4>
          <p>A lantjátékosok már több mint 500 éve tabulatúrát írtak. 1507-ben jelentek meg Velencében az első nyomtatott lantkönyvek, Francesco Spinacino művei. Itáliában akkoriban többnyire <strong>alul</strong> volt a legmagasabb húr. Franciaországban számok helyett <strong>betűket</strong> használtak: az a az üres húrt, a b az 1. bundot jelölte. A spanyol Luis de Milán 1536-ban számokat írt, és felülre tette a legmagasabb húrt, ahogyan ma szokás.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Tudástár: tabulatúra →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Zongora: az akkordos laptól a dalig","subtitle":"Miért nem szól még úgy, mint a dal, ha balban a basszus, jobbban a hármashangzat","tag":"Zongoragyakorlat","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Gyakorlat</span>
        <h2>Az akkordos laptól a dalig</h2>
        <p class="article-lead">Tudod az akkordokat. Bal kézzel a basszust játszod, jobbal a hármashangzatot, és mégsem úgy szól, mint a dal. Ez nem a fogásaidon múlik. Az akkordos lapról hiányzik a legtöbb abból, amit a felvételen hallasz.</p>
        <p>Hiányzik a basszus útja, a hangok fekvése, a ritmus, a közbevetések és a felépítés. Itt ezek egymás után, rétegről rétegre kerülnek hozzá, mindig ugyanazzal a négy akkorddal.</p>
        <div class="article-highlight-box comping-example">
          <h4>Mindkétszer C, G, Am, F áll a lapon</h4>
          <p>Hallgasd meg előbb mindkét változatot. A képen minden sor egy billentyű, a magastól a mélyig, a négyzetek pedig azt mutatják, mikor szól. Ha rákoppintasz egy akkordra, csak azt az ütemet hallod.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Ahogy a lapon áll</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Mint a dalban</span></button>
          </div>
        </div>
        <h3>1. Először hallgass: ki mit játszik?</h3>
        <p>A felvételen többnyire egész zenekar játszik, neked két kezed van. Ne játssz tehát utána mindent, hanem fordítsd le a legfontosabbat.</p>
        <ul class="article-steps-list">
          <li><strong>A basszus és a lábdob</strong> lesz a bal kéz.</li>
          <li><strong>A pergő vagy a taps</strong> hangsúllyá válik a jobb kézben, többnyire a 2-n és a 4-en.</li>
          <li><strong>A lábcin vagy a gitár</strong> halk közbülső hangokká válik, gyakran a hüvelykujjal.</li>
          <li><strong>A vonósok és a hangszőnyegek</strong> kitartott hangokká és pedállá válnak.</li>
          <li><strong>A riff, amelyet mindenki felismer,</strong> felülre, a jobb kézbe kerül.</li>
          <li><strong>Az éneket</strong> nem játszod. Helyet hagysz neki.</li>
        </ul>
        <p>Hallgasd meg háromszor a refrént: egyszer csak a basszusra, egyszer csak a dobra figyelve, egyszer pedig arra, amit te dúdolnál. Ebből kiválasztasz <strong>egy basszusmenetet, egy ritmust és egy ismertetőjelet</strong>. Ritkán kell ennél több.</p>
        <h3>2. Bal kéz: a basszus tart valahová</h3>
        <p>Ha csak az alaphangot teszed az 1-re, négy akkord áll egymás mellett. A dalban a basszus olyan vonalat játszik, amely összeköti őket. Erre három eszköz van:</p>
        <ul class="article-steps-list">
          <li><strong>Vedd át a lábdob ritmusát.</strong> Nagyon gyakori az 1, „2 és”, 3.</li>
          <li><strong>Lépj, ne ugorj.</strong> A G akkordnál tedd a H-t a basszusba, így a menet C, H, A lesz. A lapon ez G/H, nemzetközi jelöléssel G/B.</li>
          <li><strong>Közvetlenül a váltás előtt játssz egy összekötő hangot.</strong> Itt egy G vezet A-ról F-re, később pedig F-ről vissza C-re.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Az alaphangtól a basszusmenetig</h4>
          <p>A jobb kéz változatlan, csak a bal kéz más.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Csak alaphangok</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basszusmenet</span></button>
          </div>
        </div>
        <h3>3. Jobb kéz: hangzás a hármashangzat helyett</h3>
        <p>Popdalokban ritkábban hallod a csupasz hármashangzatot, mint a lap alapján gondolnád. Három dolog teszi a különbséget:</p>
        <ul class="article-steps-list">
          <li><strong>Egy hang fekve marad.</strong> Itt a G mind a négy akkordhoz illik. Az Am így Am7 lesz, az F pedig az A terce nélkül nyitottan és tágasan szól (Fsus2).</li>
          <li><strong>A kettőzött hangok kimaradnak.</strong> Ha a H már a basszusban van, a jobb kézben nem kell még egyszer.</li>
          <li><strong>A legfelső hang számít a legtöbbet.</strong> Kis dallamként halljuk, itt C, D, C, C. Ha súrlódik az énekkel, keress másik fekvést.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Hármashangzat vagy nyitott hangzás?</h4>
          <p>A basszusmenet ugyanaz. A jobb kézben már csak az mozog, aminek mozognia kell.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Hármashangzatok</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Nyitott hangzás</span></button>
          </div>
        </div>
        <h3>4. A két kéz egyetlen groove-ot játszik</h3>
        <p>Gyakran itt akad el leginkább a dolog. Sokan külön gyakorolják a jobb és a bal kezet, aztán összerakják a kettőt. A groove azonban csak a két kéz <strong>között</strong> születik meg. Oszd fel ehhez a jobb kezet: a felső hangok az ütésekre kerülnek, a hüvelykujj halkan játszik közöttük. A basszussal együtt ebből folyamatos nyolcadok lesznek, mint egy lábcinnél.</p>
        <p>Kopogd el előbb az asztalon, és mondd hozzá: „mindkettő, hüvelyk, fent, mindkettő, mindkettő, hüvelyk, fent, hüvelyk”. Csak akkor jöhetnek a billentyűk, ha ez már gördülékeny.</p>
        <div class="article-highlight-box comping-example">
          <h4>Kitartva vagy groove-ban?</h4>
          <p>Ugyanazok a hangok, csak másként elosztva az ütemben.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Kitartott akkordok</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Groove-val</span></button>
          </div>
        </div>
        <h3>5. Az akkord hamarabb jön, mint gondolnád</h3>
        <p>Sok popdalban az akkord nem az 1-en vált, hanem már a „4 és”-en. A basszus ennek ellenére az 1-en jön. Ez a kis eltolás lendületet ad, nélküle egy dal hamar jólfésült lesz. A képen a szaggatott keret azt a hangot jelöli, amelyik még az előző ütemből szól.</p>
        <div class="article-highlight-box comping-example">
          <h4>Az 1-en vagy előrehozva?</h4>
          <p>Figyeld az ütemek közötti átmenetet. Az előrehozást először csak egyetlen helyen gyakorold, például az F előtt.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Váltás az 1-en</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Előrehozva</span></button>
          </div>
        </div>
        <h3>6. Játék a résekben</h3>
        <p>Ha épp senki sem énekel, a zongora válaszolhat. Három-öt hang elég, és az utolsó a következő akkordba vezet. C-dúrban a <strong>C, D, E, G és A</strong> mind a négy akkord fölött jól szól. Ha a dalnak van ismert riffje, azt használd a saját közbevetésed helyett. Minden szép akkordnál gyorsabban elárulja az embereknek, melyik dal szól.</p>
        <div class="article-highlight-box comping-example">
          <h4>A negyedik ütem válaszol</h4>
          <p>A képen a közbevetés ütemét látod.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Közbevetés nélkül</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Közbevetéssel</span></button>
          </div>
        </div>
        <h3>7. A versszak és a refrén nem egyforma</h3>
        <p>Többnyire az egész dalban ugyanaz a néhány akkord tér vissza. Hogy mégis történik valami, az négy szabályozón múlik: hány hang szól, milyen magasan, milyen hangosan, és mennyire mozgékony a basszus.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> a riff vagy a felső hangok egyedül.</li>
          <li><strong>Versszak:</strong> hosszú basszus, kevés hang, sok hely a szövegnek.</li>
          <li><strong>A refrén előtt:</strong> belép a groove, és egyre hangosabb. Vagy hagysz egy ütésnyi csendet.</li>
          <li><strong>Refrén:</strong> oktávok a bal kézben (kis kéznél egyes basszushangok), telt akkordok a jobban, hangsúlyok a 2-n és a 4-en.</li>
          <li><strong>Utolsó versszak vagy bridge:</strong> még egyszer szinte semmi. Ettől hat az utolsó refrén.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Négy ütem versszak, négy ütem refrén</h4>
          <p>A két rész akkordjai és tempója ugyanaz.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Versszak, aztán refrén</span></button>
          </div>
        </div>
        <h3>8. Milyen típusú a dalod?</h3>
        <p>Nem minden dal ringatózik nyolcadokban. A basszusmenetet és a fekvést magaddal viszed, csak a ritmus változik. Az említett dalok a játékmódot képviselik, a példák saját kis minták.</p>
        <div class="article-highlight-box comping-example">
          <h4>Felbontott tizenhatodok</h4>
          <p>Egyenletes gyöngyözést hallasz, mint Adele „Someone Like You” című dalában. Jobb kézzel lent, fent, középen, fent között váltakozol, balban hosszú basszus szól. Csak minden négyes csoport első hangja hangsúlyos.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Felbontott tizenhatodok</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Három, három, kettő</h4>
          <p>Körben forgó mintát hallasz, amely szembemegy az ütemmel, mint a Coldplay „Clocks” című dalában. Oszd a nyolc nyolcadot 3 + 3 + 2 részre, és mindig a legfelső hangot hangsúlyozd. A lábad közben egyenletes negyedeket kopog.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Három, három, kettő</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Hatnyolcados ballada</h4>
          <p>Számolhatod, hogy „1 2 3 4 5 6”, és az 1-re és a 4-re ringatózol, mint Leonard Cohen „Hallelujah” című dalában. Bal kézben az 1-en és a 4-en jön a basszus, jobbban az akkord felfut, majd újra le.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Hatnyolcados ballada</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitáros dal</h4>
          <p>Az eredetiben főként gitár játszik. Vidd át a pengetésmintáját ahelyett, hogy hármashangzatokat tartanál ki. Nagyon elterjedt a „le, le-fel, fel-le-fel”: jobb kézzel az 1, 2, „2 és”, „3 és”, 4, „4 és” helyen. A 3-on hiányzik az ütés, oda ugrik be a bal kéz.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitáros dal</span></button>
          </div>
        </div>
        <h3>Így közelíts egy új dalhoz</h3>
        <ol class="article-steps-list">
          <li><strong>Hallgatás:</strong> a refrén háromszor, mint fent. Jelöld a lapon, hol játszik a basszus, és hogy az akkord az 1-en vagy korábban vált-e.</li>
          <li><strong>Basszus:</strong> játszd csak a basszusmenetet, és dúdold hozzá a dallamot.</li>
          <li><strong>Fekvés:</strong> keresd meg azt a hangot, amely fekve maradhat, és írd fel a legfelső hangokat.</li>
          <li><strong>Groove:</strong> gyakorold csak két akkorddal körben, lassan, amíg közben beszélni is tudsz.</li>
          <li><strong>Dal:</strong> játszd végig egyhuzamban. Utána ritkítsd meg a versszakot, és végül tedd hozzá a riffet és a közbevetéseket.</li>
        </ol>
        <h3>Ha megakadsz</h3>
        <ul class="article-steps-list">
          <li><strong>Túl sok egyszerre:</strong> hagyj el rétegeket, mégpedig ebben a sorrendben: közbevetések, előrehozás, hüvelykujj. A basszus marad.</li>
          <li><strong>A groove megakad a váltásnál:</strong> gyakorold csak az illesztést, tehát az ütem utolsó és a következő ütem első ütését.</li>
          <li><strong>Merev a hangzás:</strong> ellenőrizd a hangerőket. A basszus és a felső hangok hordoznak, a hüvelykujjat szinte csak sejteni.</li>
          <li><strong>Összemosódik:</strong> minden új basszushangnál emeld fel röviden a pedált, és közvetlenül utána nyomd le újra. Bal kézzel pedig a mélyben egyes hangokat, kvinteket vagy oktávokat játssz a szűk hármashangzatok helyett.</li>
          <li><strong>Énekléskor minden szétesik:</strong> lépj vissza egy réteget, amíg a kettő együtt nem megy.</li>
          <li><strong>Senki sem énekel:</strong> akkor a jobb kéz felül a dallamot játssza, alatta egy-két akkordhanggal az ütéseken. A közbülső hangokat a bal kéz veszi át.</li>
          <li><strong>Mindezek ellenére hibásan szól:</strong> bízz jobban a füledben, mint a lapban. Az internetes akkordos lapokról gyakran hiányoznak a basszushangok és a gyors váltások.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Eszköz: Klaviatúra →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Tudástár: Éneklés és játék →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Cikk: A négyakkordos jelenség →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Miért ragad a fülünkbe egy dallam?","subtitle":"Hogyan forgatja a fejünkben a dallamokat az ismétlés, az elvárás és a zenei emlékezet","tag":"Hallás és emlékezet","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hallás és emlékezet</span>
        <h2>Egy végtelen hurok, amelyet maga az agyad épít</h2>
        <p class="article-lead">
          Elhaladtodban hallasz pár ütemet egy dalból – és órákkal később még mindig pontosan ez a sor jár a fejedben. A zenepszichológiában ennek <strong>akaratlan zenei képzelet</strong> a neve, a hétköznapokban egyszerűen <strong>fülbemászó dallam</strong>. Hogy egy dallam ilyen makacsul megragad, az nem a rendszer hibája, hanem az <strong>ismétlés</strong>, az <strong>elvárás</strong> és a <strong>zenei emlékezet</strong> összjátéka.
        </p>

        <h3>1. Ismétlés: miért szereti az agyad a mintákat</h3>
        <p>
          A fülbemászó dallam szinte sosem egy egész dal, hanem egy tömör részlet – többnyire egy refrén vagy egy rövid, két-négy ütemes motívum. Pontosan az ilyen építőelemeket tudja az agyad egyetlen mozdulattal megragadni és újra meg újra lejátszani:
        </p>
        <ul class="article-steps-list">
          <li><strong>Rövid, énekelhető dallamvonal:</strong> a jellegzetes fülbemászó dallamok túlnyomórészt kis, jól énekelhető lépésekben és ugrásokban mozognak (szekundokban és tercekben). A füled könnyedén követi a vonalat, mint egy kimondott mondatot.</li>
          <li><strong>Egyetlen jellegzetes horog:</strong> ami túl sima, hamar unalmas lesz, ami túl ugrálós, alig jegyezhető meg. Különösen fülbemászó egy dallam, ha egy nyugodt vonalra <em>egyetlen</em> feltűnő ugrást vagy kis ritmikai eltolást tesz.</li>
          <li><strong>Ismétlés kis csavarral:</strong> ha ugyanaz a motívum közvetlenül utána még egyszer visszatér – kissé eltolva vagy más célhanggal –, azonnal ismerős lesz, és közben izgalmas is marad.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Halláspróba: melyik ragad meg inkább?</h4>
          <p>A két példa hangneme és tempója ugyanaz. Az első egy visszatérő motívumra épül, világos felfelé ugrással; a második ismétlés nélkül vándorol tág ugrásokkal:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Fülbemászó hurok (motívum + horog)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontraszt: ismétlés nélkül</button>
          </div>
        </div>

        <h3>2. Elvárás: a nyitott hurok sodrása</h3>
        <p>
          Az agyad sosem csak passzívan hallgatja a zenét – folyton egy lépéssel előre találgat. Várja a következő ütést, a skála következő fokát, és mindenekelőtt a harmóniai oldást vissza az alaphangra (a <strong>tonikára</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Ami befejezetlen, jobban jelen marad:</strong> ha egy ismerős frázis feszült fokon szakad meg – például a dominánson vagy a vezetőhangon –, a fülnek hiányzik a nyugvópont. Az elintézetlen feladatokra jellemző <strong>Zeigarnik-hatáshoz</strong> hasonlóan az agy a nyitott zenei gondolatokat tovább tartja ébren, mint a szépen lezártakat.</li>
          <li><strong>Az észrevétlen visszaugrás:</strong> sok poprefrén és négyakkordos kör a végén egyáltalán nem érkezik tartósan nyugodt záró tonikára, hanem harmóniailag és ritmikailag közvetlenül visszavezet az első ütembe. A vége készíti elő az elejét – egy megépített végtelen hurok.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Érezd a sodrást: nyitva vagy megérkezve?</h4>
          <p>Hallgasd meg előbb a nyitott változatot: a domináns fölött, a <strong>H</strong> vezetőhangon szakad meg, így a hiányzó <strong>C</strong>-t a fejed szinte magától kiegészíti. Aztán hallgasd meg ugyanazt a frázist nyugodt befejezéssel:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Nyitott vég (továbbhajt)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Lezárt befejezés (megérkezik)</button>
          </div>
        </div>

        <h3>3. Zenei emlékezet: a belső hallási hurok</h3>
        <p>
          Hogy hangszóró nélkül is hallasz egy dallamot a fejedben, az a munkamemória <strong>fonológiai hurkának</strong> köszönhető. Ez ugyanaz a rövid átmeneti tár, amellyel egy telefonszámot hangtalanul ismételgetve megjegyzel – csak éppen hangmagasságokhoz, hangszínekhez és ritmusokhoz.
        </p>
        <p>
          A hallás és a mozgás közben szorosan együttműködik: már a puszta belső énekléskor is aktiválódnak a hangért, a légzésért és az ütemért felelős mozgatóterületek. És minél többször kapcsolódott össze egy dallam a hosszú távú memóriában, annál könnyebben elindul, amint a figyelmed épp nincs teljesen lefoglalva – fogmosás, séta, zuhanyozás közben vagy közvetlenül elalvás előtt.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Jellegzetes kiváltók a hétköznapokban</h5>
            <p>Egyetlen szó a dalszövegből, egy lépésekhez vagy indexkattogáshoz hasonló ritmus, egy ismerős hely vagy egyszerűen a nyugodt rutin, amikor az agy üresben jár.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Az előnyöd a hallásfejlesztésben</h5>
            <p>Pontosan ez a belső hallási hurok teszi lehetővé a <strong>belső hallást</strong> (audiációt) – a hangközök, fokok és dallamok előzetes elképzelését. Akinek fülébe másznak a dallamok, annak már nagyon éber a zenei emlékezete.</p>
          </div>
        </div>

        <h3>4. A fülbemászó dallam haszna – és hogyan szabadulj meg tőle</h3>
        <p>
          Ahelyett, hogy bosszankodnál egy makacs dallamon, használd egyenesen kis hallási gyakorlatnak: melyik hangköz adja a jellegzetes horgot? Emelkedik a vonal a végén, vagy nyugodtan visszaesik az alaphangra? Gyakran már ez a tudatos odafigyelés is elég, hogy megtörje a hurkot.
        </p>
        <p>
          Ha egy dallam mégsem akar továbbállni, négy egyszerű út segít:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hallgasd meg egyszer a valódi végéig:</strong> add meg az agyadnak a hiányzó oldást. Amint a dal rendesen véget ér, a nyitott elvárás gyakran magától lezárul.</li>
          <li><strong>Foglald le mással a belső hurkot:</strong> egy rövid szórejtvény, a hangos olvasás vagy néhány számtanfeladat ugyanazt a munkamemóriát használja, és kiszorítja a dallamot.</li>
          <li><strong>Játssz le egy rövid ellenmotívumot:</strong> egy egyszerű, világosan lezárt dallam felülírhatja a munkamemóriában beragadt nyomot.</li>
          <li><strong>Ne nyomd el görcsösen:</strong> aki kényszeríti magát, hogy ne gondoljon a dalra, folyton ellenőrzi, ott van-e még – és közben minden alkalommal újraindítja a hurkot.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Tovább a dallam segédletéhez →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Cikk: Mágnesesség a fülben →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Cikk: Miért térnek vissza a hibáim? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Miért hangzik a dúr néha szomorúnak?","subtitle":"Négy akkord, három változat. Mit tesz a tempó és a dallam a hangulattal?","tag":"Dúr és érzelem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hallási kísérlet</span>
        <h2>Viszontlátás vagy búcsú?</h2>
        <p class="article-lead">Két ember integet egymásnak a peronon. Most érkezik a vonat, vagy éppen indul? Hallgasd meg mindkét változatot. Szerinted melyik melyik jelenethez illik?</p>

        <div class="article-highlight-box">
          <h3>Mi változik másodszorra?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Lendületesen</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lassan</button>
          </div>
        </div>

        <p>Mindkét változatban ezt hallod: <strong>C-dúr, F-dúr, G-dúr és újra C-dúr</strong>. Még a legmagasabb hangok is pontosan ugyanúgy emelkednek. A B-ben azonban két és félszer annyi idő telik el a következő akkordig. Énekeld a legmagasabb hangot. Érzed a harmadik akkordnál, milyen sokáig vársz az utolsó hangra?</p>

        <h3>Mit árul el a „dúr” szó?</h3>
        <p>Ha együtt játszod a C, az E és a G hangot, C-dúr hármashangzatot hallasz. Az E egy nagy terccel van a C fölött. Erről ismered fel itt a dúrt. Hogy a zene vidámnak, nyugodtnak vagy borongósnak hat-e rád, az attól is függ, <strong>hogyan mozognak a hangok</strong>.</p>

        <div class="article-highlight-box">
          <h3>Most kövesd a legmagasabb hangot</h3>
          <p>Hasonlítsd össze a B-t és a C-t. Mindkettő egyformán lassú. Dúdold előbb az egyik vonalat, aztán a másikat.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Felfelé</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Lefelé</button>
          </div>
        </div>

        <p>A B-ben a felső szólam lépésről lépésre emelkedik az alaphangig <strong>(G – A – H – C)</strong>. A C-ben ereszkedik <strong>(C – A – G – E)</strong>. Az összes többi szólam ugyanaz marad. Az ereszkedő vonal sóhajnak hangozhat. Talán megkönnyebbülést is hallasz benne.</p>
        <p>Próbáld ki a saját hangoddal. Mondd ki kétszer: „Viszlát!”, egyszer gyorsan és emelkedő hanggal, aztán lassan és ereszkedő hanggal. Másodszorra talán már egy kis búcsú is cseng benne. Az ilyen ismerős mozgásokat egy dallamban is meghallhatjuk.</p>
        <h3>Vissza a peronra</h3>
        <p>Játszd le még egyszer a C-t, és képzeld el, hogy végre leszáll valaki a vonatról. Aztán hallgasd meg ugyanazt a változatot az induló vonat képével. Megváltozik a benyomásod? A fejedben lévő történet is alakítja, amit érzel.</p>
        <p><strong>A következő dalnál</strong> előbb írd le a hangulatot. Aztán figyelj a tempóra, és énekeld a dallamot. Csak utána nézd meg, dúr vagy moll-e a záróakkord. Így szét tudod választani a kettőt, akkor is, ha egy búcsú dúrban szól.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"A hang, amely ott sincs","subtitle":"Mit hallasz, ha Lauschebär elveszi a legmélyebb hangot?","tag":"Pszichoakusztika","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Tovább tudod dúdolni ugyanazt a hangot?</h2>
        <p class="article-lead">Lauschebär öt szinuszhangot kevert egyetlen hangzássá. Másodszorra elhagyja a legmélyebbet. Előbb mérsékelt hangerővel hallgasd. Ha szeretnéd, használj fejhallgatót.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Előbb hallgasd, aztán dúdold</h3>
          <p>Hallgasd meg az 1. hangzást, és dúdold el azt a hangot, amelyik a füledben marad. Most játszd le a 2. hangzást. Feljebb kell menned a hangoddal?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 1. hangzás</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. hangzás</button>
          </div>
        </div>

        <p>Másodszorra talán vékonyabb, világosabb hangzást hallasz, és mégis tovább tudsz dúdolni ugyanazon a hangmagasságon. Ekkor számodra főként a <strong>hangszín</strong> változott meg. Ha egyes magas hangokat hallasz ki belőle, próbáld meg rögtön még egyszer az összehasonlítást, a mély hanggal mint támponttal.</p>

        <h3>Melyik hang hiányzik?</h3>
        <p>Az 1. hangzásban a legmélyebb hang másodpercenként 220-szor rezeg. Ez az <strong>alaphang</strong>, egy 220 Hz-es A. Fölötte négy <strong>felhang</strong> szól: 440, 660, 880 és 1100 Hz. A 2. hangzásban Lauschebär csak ezt a négyet játssza.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>A 2. hangzás szétbontása</h3>
          <p>Hallgasd meg előbb a hiányzó hangot. Aztán figyeld meg, milyen magas külön-külön a négy felhang. Felismered újra a mély A-t, amikor mind a négy együtt szól?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz egyedül</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Felhangok külön</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Felhangok együtt</button>
          </div>
        </div>

        <h3>Honnan jön a mély A?</h3>
        <p>Képzelj el négy kereket, mindegyiknek egy-egy piros pont van a peremén. Minden pont felül indul. Mire az első kerék kétszer körbefordul, a többi pontosan három-, négy- és ötször fordul. Ekkor megint minden pont felül van.</p>
        <p>A négy felhang pontosan két-, három-, négy- és ötször olyan gyorsan rezeg, mint a hiányzó alaphang. Közös mintájuk <strong>másodpercenként 220-szor</strong> ismétlődik. A hallásod ebben felismerheti a 220 Hz-es hangmagasságot, bár az alkalmazás nem játszik ilyen frekvenciájú szinuszhangot. Ez a <strong>hiányzó alaphang</strong> jelensége.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Ezúttal is ilyen mély marad az A?</h3>
          <p>Hasonlítsd össze a 2. és a 3. hangzást. A legmélyebb megszólaló hang itt is 440 Hz. Az oszlopok alatt a hertzben mért frekvenciák állnak. A szaggatott vonal azt mutatja, hol hiányzik egy hang.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. hangzás · Négy felhang
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 3. hangzás · Csak 440 és 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>A 660 és az 1100 Hz nélkül csak két kerék marad. Mire az egyik kerék egyszer körbefordul, a másik már két kört tett meg. A két pont tehát már feleannyi idő után újra felül van. A minta most másodpercenként 440-szer ismétlődik. Ha előtte a mély A-t hallottad, itt <strong>egy oktávnyi ugrást hallhatsz felfelé</strong>.</p>
        <h3>Basszus a telefonból</h3>
        <p>Talán ismered ezt egy kis hangszóróról. Egy basszusmenet legmélyebb hangjait alig adja vissza, és mégis együtt tudod vele dúdolni. Gyakran elegendők a felhangok ahhoz, hogy halljuk, merre mozog a basszus.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Miért nem ismerem fel a hangközöket a dalokban?","subtitle":"Találj meg egy nagy tercet egy dallamban, és énekeld el a hiányzó hangot.","tag":"Hangközök a dalokban","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Hol rejtőzik az ugrás?</h2>
        <p class="article-lead">Két hang, egy rövid szünet a gondolkodáshoz, és már tudod is. A dalban a dallam már három hanggal előrébb jár, amíg te még gondolkodsz. Próbáld ki, mi segít megtalálni a helyét.</p>

        <div class="article-highlight-box">
          <h3>Előbb egyedül, aztán a sűrűjében</h3>
          <p>Hallgasd meg a két fuvolahangot, és dúdold utánuk. A C-től felfelé az E-ig négy félhang van, ez egy <strong>nagy terc</strong>. Aztán játszd le a dallamot zongorával. Emeld fel az ujjad, amint ugyanezt az ugrást hallod a fuvolán.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C és E egyedül</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Fuvola zongorával</button>
          </div>
        </div>

        <h3>Miért nehezebb ez?</h3>
        <p>A gyakorlatban már tudjuk, melyik két hangot kell összehasonlítani. A dalban előbb <strong>követned kell egy szólamot</strong>, és abból <strong>ki kell választanod két egymást követő hangot</strong>. Ha a mély zongorahangról a fuvolára ugrasz, egészen más távolságot hallasz.</p>
        <p>A ritmus is beleszól. Az imént volt időd eldúdolni a C-t. A dallamban már negyed másodperccel a C után megszólal az E. Ez a hosszú E sokkal feltűnőbb. Éppen itt fogódzkodhatsz meg.</p>

        <div class="article-highlight-box">
          <h3>Lépj vissza egyet a hosszú hangtól</h3>
          <p>Hallgasd meg a fuvolát zongora nélkül. Énekeld a középen lévő hosszú E-t. Hallgasd meg még egyszer, és vedd hozzá a közvetlenül előtte álló rövid hangot.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Fuvola egyedül</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>A fuvola ezt játssza: E – D – <strong>C – E</strong> – F – D – C. A harmadik és a negyedik hang adja a keresett tercet.</p>
        </div>

        <h3>Hallod már a célhangot?</h3>
        <p>A fuvola most a C után elhallgat. Képzeld el röviden a következő hangot, és énekeld el „lá”-zva. Utána játszd le az egész részletet, és ezúttal énekelj a zongora fölött is.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ A C-ig</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Ellenőrzés zongorával</button>
        </div>

        <h3>Hogyan segít egy ismerős dalkezdet?</h3>
        <p>Egy dalkezdet segíthet megnevezni egy tercet. De lehet, hogy az ugrást csak akkor ismered fel, ha a ritmus és a következő hangok is a dalhoz illenek. Énekeld ezért csak azt a két hangot, amelyek között az ugrás van. A második után állj meg. Énekeld a párt előbb gyorsan, aztán lassan, végül más kiindulóhangról.</p>

        <div class="article-highlight-box">
          <h3>Halláspróba új kiindulóhanggal</h3>
          <p>Mindkét dallam G-vel és F-fel kezdődik. Figyelj a <strong>második és a harmadik hang</strong> közötti ugrásra. Melyik dallamban megy az F-ről egy nagy terccel felfelé?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ A dallam</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ B dallam</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>A halláspróba megoldása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A B dallam.</strong> Az F-től az A-ig négy félhang van, pontosan annyi, mint C-től E-ig. Az A dallamban az F-ről az Aszra lép, tehát csak három félhanggal felfelé. Ez kis terc. Énekeld mindkettőnél az F-et, és figyeld meg, mennyit kell utána felfelé menned.</p>
            </div>
          </details>
        </div>

        <h3>A következő dalnál</h3>
        <p>Keress a refrénben egy hosszú hangot. Tekerj vissza néhány másodpercet. Énekeld el csak a közvetlenül előtte álló hangot, majd a hosszú hangot. Ismételd el a két hangot szöveg nélkül, „lá”-zva. Ezzel saját hangközfeladatot készítettél magadnak a dalból.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Hol van az egy?","subtitle":"Szállj be a groove közepén, és találd meg az ütem elejét.","tag":"Lüktetés és ütem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>A lábad már mozog. De mikor mondod, hogy „egy”?</h2>
        <p class="article-lead">Bekapcsolod a rádiót. A zenekar már régen játszik, és néhány másodperc múlva te is ringatózol. Próbáld meg most a megfelelő pillanatban kimondani, hogy „egy”. Mi árulja el, hol kezdődik új ütem?</p>
        <div class="article-highlight-box">
          <h3>Szállj be az ütem közepén</h3>
          <p>Mozogj a lábcin egyenletes, világos ütéseire. A lábad menjen tovább, a kezeddel pedig csak a sejtett egyre kopogj. Négy lábütésre egy kézzel kopogott ütés jut.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>A groove</span><span class="demo-action">Lejátszás</span></button>
          <p>Az egyen, a kettőn, a hármon vagy a négyen kezdődik a részlet? Nyugodtan hallgasd meg még egyszer, mielőtt megnézed.</p>
        </div>

        <h3>Mit árulnak el az egyes hangszerek</h3>
        <p>Itt a <strong>lábcin</strong> adja a lüktetést. Az ütések egyforma távolságra jönnek egymástól. A <strong>4/4-es ütemben</strong> mindig négy ilyen ütést fogsz össze egy csoporttá. Minden csoport első ütése az egy.</p>
        <p>A <strong>pergő</strong> úgy szól, mint egy erőteljes taps. Ebben a groove-ban a kettőn és a négyen van. Mondd minden tapsra felváltva, hogy „kettő” és „négy”. Ha felcseréled a kettőt, a pergőhöz akkor is illik.</p>
        <p>Most figyelj a mély <strong>lábdobra</strong>. Egyszer egyetlen ütést játszik, máskor kettőt szorosan egymás után. Melyik esik egybe a zongorával?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Az A groove megoldása és számolása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>A <strong>kettőn</strong> szállsz be. Számolj így: „kettő – három és – négy – <strong>egy</strong>”. Az „és”-nél hallod a második mély ütést. A lábad ugyanabban a tempóban marad. A zongorát csak a negyedik lábütésnél hallod az egyetlen lábdobütéssel együtt.</p>
            <p>Most egy világos fahang jelöl minden egyet. A számok megmutatják, hol tartasz az ütemben.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Az A groove számolása</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Lejátszás</span></button>
          </div>
        </details>

        <h3>Az egynek kell a leghangosabb ütésnek lennie?</h3>
        <p>Nem. Az egy egy hely az ütemben. Egy zenekar játszhat ott halkan, sőt akár szünetet is tarthat. Számolj egyszer hangosan: „egy, kettő, három, négy”. A következő menetben az egyet csak gondolod, és csak a „kettőnél” szólalsz meg újra. A lábad szabadon tartja a hiányzó egy helyét.</p>

        <div class="article-highlight-box">
          <h3>Még egy próba lábdob nélkül az egyen</h3>
          <p>A második részlet máshol kezdődik. A lábdob már csak a dupla ütést játssza. Kopogj megint az egyre. Melyik ütésen lép be a felvétel?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>B groove</span><span class="demo-action">Lejátszás</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>A B groove megoldása és számolása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>A dupla ütés elárulja a <strong>hármat</strong>. Számolj így: „három és – négy – <strong>egy</strong>”. A zongora már a harmadik lábütésnél belép. Ott kezdődik az új ütem, bár a lábdob hallgat.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>A B groove számolása</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Lejátszás</span></button>
          </div>
        </details>

        <h3>És a következő dalodnál?</h3>
        <p>Először csak mozogj rá, számolás nélkül. Aztán figyeld meg, hol kezdődik elölről egy basszusminta, vagy hol vált az akkord. Próbáld oda tenni az egyet, és számolj tovább néhány ütemet. Illik a következő kör is? Ha csak egyenletes lüktetés hallható, több számolás is jó lehet. Várd meg, amíg belép még egy szólam.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Hogyan halljuk ki a hangnemet?","subtitle":"Az alaphang eldúdolása, a dúr és a moll megkülönböztetése","tag":"Hangnem hallás után","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Te hogyan fejeznéd be a dallamot?</h2>
        <p class="article-lead">A fuvola és a zongora kevéssel a befejezés előtt elhallgat. Dúdold bele a csendbe azt a hangot, amelyen szerinted véget érhetne a darab. Hogy mi a neve, rögtön kiderítheted.</p>

        <div class="article-highlight-box">
          <h3>A te hangod összehasonlításban</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Dallam befejezés nélkül</button>
          </div>
          <p>Dúdolj tovább, és játszd hozzá egyenként a hangokat. Melyik találja el a tiédet? Ha egy oktávval magasabban vagy mélyebben énekelsz, az is jó.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Melyik hang hoz nyugalmat?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>A fuvola az E-n áll meg. Tovább dúdoltad az E-t? Próbálj most egy egészhanggal mélyebben, a <strong>D</strong>-n megérkezni. Figyeld meg, hogyan oldódik közben a zongora feszültsége. Itt a D a hangnem <strong>alaphangja</strong>.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ellenőrzés befejezéssel</button>
            </div>
          </details>
        </div>

        <h3>Dúr vagy moll?</h3>
        <p>Dúdold mindkét befejezésnél ugyanazt az alaphangot. A fuvola mindkétszer a D-re érkezik. Az utolsó akkordnál figyelj a zongora legmagasabb hangjára.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dúr</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-moll</button>
        </div>
        <p>Már az elején hallasz egy Fiszt. A <strong>D-dúr</strong> befejezés ezt veszi elő újra. A második befejezésnél csak ez a Fisz csúszik egy félhanggal lejjebb, az F-re. Így lesz a D fölötti nagy tercből kis terc. Ezzel megváltoztathatod a záróakkord színét, miközben a dúdolt hangod ugyanaz marad.</p>

        <div class="article-highlight-box">
          <h3>Még egyszer, segítség nélkül</h3>
          <p>A fuvola az E-n kezd. Hová szeretnél a végén megérkezni? Dúdold el a záróhangodat, és keresd meg egy hangszeren. Figyelj még egyszer az első zongoraakkordra. Dúrnak vagy mollnak hangzik?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Második dallam</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>A hangnem felfedése</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Az utolsó fuvolahangtól, a Gisztől egy félhanggal feljebb jutunk az <strong>A</strong>-ra. A zongora visszatér az első akkordhoz. Az A, a C és az E együtt <strong>a-moll</strong>. Az A-dúrhoz a C-t Ciszre kellene emelned.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Dúdold vele az A-t</button>
            </div>
          </details>
        </div>

        <h3>Próbáld ki egy dallal</h3>
        <p>Állj meg kevéssel egy refrénsor vége előtt. Dúdold azt a hangot, amelyen befejeznéd a sort. Keresd meg billentyűről billentyűre egy zongorán. Ehhez nem kell abszolút hallás. Játssz erre az alaphangra egy dúr és egy moll hármashangzatot, és hasonlítsd össze mindkettőt azzal a hellyel, ahol a refrén megnyugszik.</p>
        <p>Ismételd meg ezt egy másik helyen is. Egy dallam a tercen vagy a kvinten is végződhet. És néha még az összes hang együtt sem árulja el a hangnemet. A C-dúr és a természetes a-moll ugyanazon a hét hangon osztozik. Az a döntő, hogy újra meg újra a C-hez vagy az A-hoz vágysz-e vissza.</p>
        <p>Mindkettő lehetséges marad? Néhány akkordkör ezt nyitva hagyja. Ha pedig a versszakban más alaphang szilárdul meg, mint a refrénben, akkor lehet, hogy hangnemet váltott a dal.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Miért csak a dallamot hallom mindig?","subtitle":"Találd meg a basszust, a dobot és a zongorát az egész zenekar hangzásában.","tag":"Célzott odafigyelés","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Mit fogsz elsőként utánadúdolni?</h2>
        <p class="article-lead">Hagyd játszani egyszer a zenekart. Amikor csend lesz, dúdold vagy kopogd el az elsőt, ami a füledben maradt.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Az egész zenekar</span><span class="demo-action">Lejátszás</span></button>
        <p>Négy magas hang volt, amely egyre mélyebbre lép? Akkor a vonósokat követted. De az is lehet, hogy a gyors zongorahangok vagy a nagydob dübörgése ragadott meg.</p>

        <h3>Egy szólam a sok közül</h3>
        <p>Képzeld el, hogy barátokkal ülsz egy zsúfolt asztalnál. Mindenki egyszerre beszél. Aztán meghallod a nevedet, és hirtelen követni tudod a beszélgetést az asztal másik végén.</p>
        <p>Zenehallgatás közben is irányíthatod a figyelmedet. A hasonló hangszínű hangokat, amelyek azonos magasságban maradnak vagy kis lépésekben mozognak, könnyen összefüggő vonalnak hallod. Ha belül már vele énekelsz, gyakran vele is maradsz.</p>
        <p>Hogyan találod meg hát a basszust? Adj a fülednek valamit, amit felismerhet. Lauschebär ehhez rövid időre elhallgattatja a zenekart.</p>

        <div class="article-highlight-box">
          <h3>Előbb egyedül, aztán együtt</h3>
          <p>Válassz egy hangszert. Két ütem után elölről kezdi, és a többiek is belépnek. Maradj a saját szólamodnál. Fejhallgatóval a basszust gyakran jobban hallod, mint a telefon hangszóróján.</p>
          <p><strong>Basszus</strong> · Dúdold a négy mély hangot. Merre ugrik az utolsó hang?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basszus, aztán zenekar</span><span class="demo-action">Lejátszás</span></button>
          <p><strong>Dob</strong> · A mély dobbanásra üss a térdedre, a világosabb ütésre tapsolj. A zenekarral együtt is sikerül a váltás?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Dob, aztán zenekar</span><span class="demo-action">Lejátszás</span></button>
          <p><strong>Zongora</strong> · Járasd végig az ujjaidat az asztalon az első négy hanggal. Hallod, hogy a következő csoport megint mélyebbről indul?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Zongora, aztán zenekar</span><span class="demo-action">Lejátszás</span></button>
        </div>

        <h3>Most előny nélkül</h3>
        <p>Itt a zenekar pontosan úgy játszik, mint az elején. Ezúttal kövesd a basszust a végéig. Az utolsó hangnál ugyanabba az irányba megy a basszus és a vonósok?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>A zenekar még egyszer</span><span class="demo-action">Lejátszás</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Az utolsó két hang összehasonlítása</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>A basszus <strong>felfelé</strong> ugrik. Nem sokkal később a vonósok még egyet lépnek <strong>lefelé</strong>. Játszd le kétszer a részletet, és rajzold a kezeddel a levegőbe előbb az egyik, aztán a másik mozgást.</p>
          </div>
        </details>

        <h3>A kedvenc dalodnál</h3>
        <p>Válassz egy refrént, amelyet te is tudsz énekelni. Hallgasd meg egyszer, és közben csak a basszus ritmusát kopogd. Másodszorra énekelj megint. Hol csinál a basszus valami izgalmasat, miközben te hosszú hangot tartasz?</p>
        <p>Az irány is segíthet újra megtalálni egy hangszert. A <strong>Sztereókép és panoráma</strong> gyakorlatban fejhallgatóval hallod, hol játszik a bal és a jobb oldal között.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"A skála, amely sosem ér véget","subtitle":"Hallgasd meg a Shepard-skálát, és fedezd fel, hogyan alkot három szólam végtelen lépcsőt.","tag":"Hallási illúzió","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Milyen magasra jut a skála?</h2>
        <p class="article-lead">Lauschebär hangokból épített lépcsőt. Hunyd be a szemed, és minden lépésnél emeld egy kicsit a kezed. Hol van a kezed, amikor az utolsó hang elhal?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>A hanglépcső</span><span class="demo-action">Lejátszás</span></button>
        <p>Mennyivel magasabb az utolsó hang az elsőnél? Próbáld megbecsülni a távolságot. Egy kis lépés, egy oktáv vagy akár több is?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Csak az eleje és a vége</span><span class="demo-action">Lejátszás</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Milyen messzire jutottál?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Újra a kiindulópontnál vagy. Tizenkét félhanglépés után megint pontosan a kezdő hangzást hallod. Ebben a példában háromszor tetted meg a kört. Ha a kezed most magasan van, működött az érzékcsalódás.</p>
          </div>
        </details>

        <h3>Ki veszi át a következő fokot?</h3>
        <p>Képzeld el, hogy három ember ugyanazt a dallamot énekli. Az egyik hang mélyen, a második egy oktávval feljebb, a harmadik még egy oktávval magasabban. Együtt emelkednek félhangról félhangra.</p>
        <p>Most a legmagasabb hang egyre halkul. Közben alulról egy halk hang egyre tisztábban áttör. Így követni tudod az emelkedést, bár a hangzás egésze ugyanabban a magasságban marad. Ennek a hallási illúziónak a neve <strong>Shepard-skála</strong>.</p>

        <div class="article-highlight-box">
          <h3>Hallgasd meg a három réteget</h3>
          <p>Lauschebär ehhez tiszta szinuszhangokat használ. Minden oszlop a kör egy hangzását jelöli. A magassága azt mutatja, milyen hangosan van bekeverve az adott réteg. Először a felsőre figyelj.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Fent</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Lejátszás</span></button>
          <p>A hangok emelkednek, és közben szinte észrevétlenül eltűnnek. Mikortól nem hallod már őket?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Lent</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Lejátszás</span></button>
          <p>Itt csenddel kezdődik. Hallod, ahogy a mély hangok előretolakodnak?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Középen</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Lejátszás</span></button>
          <p>Ez a szólam félúton a legerősebb. Összeköti a másik kettőt.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Egy kör együtt</span><span class="demo-action">Lejátszás</span></button>
          <p>A végén az alsó szólam pontosan olyan magas és olyan hangos, mint az elején a középső. A középső átvette a felső helyét. Ezzel kezdődhet a következő kör.</p>
        </div>

        <h3>Lefelé is működik?</h3>
        <p>Fordítsd meg a lépcsőt. Melyik végén kell most halkulnia egy szólamnak, hogy az ereszkedés mindig folytatódhasson?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>A lépcső lefelé</span><span class="demo-action">Lejátszás</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Az irány ellenőrzése</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Ezúttal a legmélyebb szólam tűnik el. Felül egy új lép be. Ha meghallod a váltást, legközelebb csak a két egymást követő hangzás távolságát kövesd.</p>
          </div>
        </details>

        <h3>A következő zenehallgatáskor</h3>
        <p>A következő hosszú, refrén előtti emelkedésnél figyelj a basszusra. A dallammal együtt emelkedik, fekve marad, vagy közben mélyebbről újrakezdi? Hallgasd meg kétszer a részletet, és mindkétszer más szólamot kövess.</p>
        <p>A frekvenciagyakorlatban egyes szinuszhangokkal gyakorolhatod a mély, a közepes és a magas fekvés megkülönböztetését.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Miért hallom a hangot, és miért nem találom el éneklés közben?","subtitle":"Egy hang fejben tartása és utánadúdolása, mikrofon nélkül","tag":"Hangok eltalálása","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hallási kísérlet</span>
        <h2>Hallod még a hangot, amikor csend van?</h2>
        <p class="article-lead">Válassz egy hangot, amelyet kényelmesen el tudsz dúdolni. Hagyd elhalni. Játszd le gondolatban még egyszer, és csak utána dúdold el „mmm”-mel. Ehhez a kísérlethez nem kell mikrofon.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Mély hang</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Közepes hang</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Magas hang</button>
        </div>
        <p>Dúdolj tovább, és koppints még egyszer ugyanarra a gombra. A hangod a megszólaló hang fölött van, alatta vagy pontosan rajta? Ha bizonytalan vagy, dúdolás közben csússz egy kicsit feljebb. Ha nő a távolság, próbáld lefelé.</p>

        <div class="article-highlight-box">
          <h3>A második hang magasabb vagy mélyebb?</h3>
          <p>Először csak hallgasd, és döntsd el minden hangpárnál, felfelé vagy lefelé megy-e. Aztán játszd le mindegyik párt még egyszer, és mindig csak a második hangot dúdold utána.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ A hangpár</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ B hangpár</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hová vezet a két hangpár?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Az <strong>A</strong> felfelé, a <strong>B</strong> lefelé megy. Mindkettő ugyanarra a hangra érkezik. Dúdold tovább az A második hangját, miközben lejátszod a B-t. A B első hangja a hangod fölött van. Ha megtartottad a magasságot, a második pontosan eltalálja a dúdolt hangodat.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Célhang összehasonlításul</button>
            </div>
          </details>
        </div>

        <h3>Miért megy a hallás már az éneklés előtt?</h3>
        <p>A „magasabb” eldöntéséhez elég két hangot <strong>összehasonlítani</strong>. Ahhoz, hogy utánaénekeld, a hangmagasságot a csendben is <strong>el kell képzelned</strong>. A hangodnak pedig már az első „mmm”-nél ezen a magasságon kell <strong>megszólalnia</strong>. Lehet tehát, hogy azonnal hallod, túl mélyen kezdted, és mégis kell egy pillanat, míg eltalálod a hangot.</p>
        <p>Próbáld meg még egyszer. Ezúttal már akkor dúdold, amikor a hangod szól. Hagyd abba röviden, és a csendben szólalj meg újra. Ha sikerül, hagyj egy lélegzetvétellel több időt a következő megszólalás előtt.</p>

        <h3>Épphogy mellé, vagy egy oktávval feljebb?</h3>
        <p>Mindkét példa a fenti mély hanggal kezdődik. Mennyivel kellene feljebb mozdítanod a hangodat az egyik és a másik esetben?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Kis távolság</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Egy oktáv</button>
        </div>
        <p>Az első példában a második hang kevesebb mint egy félhanggal magasabb. Ide elég egy kis igazítás. A másodikban kétszer hallasz <strong>D</strong>-t. A magas D kétszer olyan gyorsan rezeg. A kettő annyira összeillik, hogy éneklés közben könnyen egy egész oktávval feljebb érkezhetsz anélkül, hogy azonnal észrevennéd.</p>
        <p>Ha a mély D túl mély neked, a magas D legyen a célhangod. Így a saját fekvésedben hallhatod, kell-e még egy kicsit feljebb vagy lejjebb menned.</p>

        <h3>A belépésed a refrénben</h3>
        <p>Játszd le egy ismerős refrén elejét, és állj meg rögtön az első hang után. Tekerj vissza néhány másodpercet. Dúdold el halkan a hangot, még mielőtt belép az ének. Hová érkezel, ha utána rögtön az első szóval próbálod?</p>
        <p>Ha a mikrofonon keresztül szeretnél visszajelzést, próbáld ki a <strong>Fokok eltalálása</strong> gyakorlatot.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"A Kodály-módszer","subtitle":"Énekkel, szótagokkal és kézjelekkel a belső hallásig","tag":"Módszer","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Zenepedagógia és hallásfejlesztés</span>
        <h2>A zene mindenkié – a saját énekhangodtól indulva</h2>
        <p class="article-lead">
          <em>„A zene mindenkié”</em> – ez a hitvallás vezette <strong>Kodály Zoltán</strong> (1882–1967) magyar zeneszerzőt és zenepedagógust. Módszere nem hangszerrel és nem száraz elméleti szabályokkal kezd, hanem azzal a hangszerrel, amelyet mindenki magában hordoz: az <strong>emberi énekhanggal</strong>. Előbb énekelj és hallgass, csak azután nevezd meg és olvasd a hangokat – így fejlődik ki a <strong>belső hallás</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Halláskísérlet: A Szó–Mi hívástól a teljes hangsorig</h3>
          <p>
            Kodály nem mind a tizenkét félhanggal indít. A kiindulópont a világ gyermekdalaiban legtermészetesebb hangköz: a lefelé lépő kis terc, a <strong>Szó–Mi</strong> (a nemzetközi angolszász anyagokban gyakran <strong>Sol–Mi</strong>) – mint a játékos <em>„kakukk!”</em> kiáltás. Ezután csatlakozik a <strong>Lá</strong>, majd a <strong>Dó</strong> és a <strong>Ré</strong>: máris kész a félhang nélküli <strong>pentaton hangsor</strong>. Csak akkor lép be a <strong>Fá</strong> és a <strong>Ti</strong> a maga félhangos vonzásával, ha ez az öt hang már biztosan él a füledben.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ Szó–Mi (kis terc)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ Szó–Lá–Szó–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentaton (Dó–Ré–Mi–Szó–Lá)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Fá és Ti hanggal (dúr skála)</button>
          </div>
          <p>
            Először halkan dúdold vissza a <strong>Szó–Mi</strong> hangközt. Utána figyeld meg, milyen nyitottnak és nyugodtnak hat a pentaton sor – és hogyan hoz a negyedik példában a <strong>Fá</strong> és a <strong>Ti</strong> hirtelen erős feszültséget a mi és a dó felé.
          </p>
        </div>

        <h3>Négy eszköz, amelyek egymásra épülnek</h3>
        <p>
          Kodály nem a semmiből találta ki módszere minden elemét. Magyar zenetanárokkal és munkatársakkal közösen összegyűjtötte Európa bevált pedagógiai megoldásait, és egyetlen összefüggő úttá fűzte őket az első daloktól a biztos lapról éneklésig.
        </p>

        <h3>1. Relatív szolmizáció (Dó–Ré–Mi–Fá–Szó–Lá–Ti)</h3>
        <p>
          Az alapgondolat <em>Arezzói Guidótól</em> és az angol <em>Tonic Sol-fa</em> rendszertől (Sarah Glover és John Curwen) ered: a relatív szolmizációban a <strong>Dó</strong> mindig a dúr hangnem alaphangja – mindegy, hogy a dallam C-dúrban, F-dúrban vagy Esz-dúrban szól. A füled elszigetelt hangnevek helyett minden fok <strong>szerepét</strong> tanulja meg a hangnemben.
        </p>
        <div class="article-highlight-box">
          <h4>Hallás-összehasonlítás: Más hangnem, ugyanazok a szótagok</h4>
          <p>
            Mindkét példa pontosan ugyanazt a <strong>Dó–Mi–Szó–Lá–Szó–Mi–Dó</strong> motívumot játssza – először C-vel mint dóval, majd F-fel mint dóval. Figyelj a fokok karakterére, ne a betűnevekre:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motívum C-dúrban (Dó = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motívum F-dúrban (Dó = F)</button>
          </div>
        </div>
        <p>
          <strong>És mi a helyzet a mollal?</strong> A magyar Kodály-hagyományban – ahogy a hazai zeneiskolai oktatásban is – a párhuzamos moll a <strong>Lá</strong> hangról indul (<em>Lá–Ti–Dó–Ré–Mi–Fá–Szó</em>), így a szótagok ugyanazok maradnak a párhuzamos dúrban és mollban. Míg az angol és a német beállítás alapértelmezése a <strong>Do-alapú moll</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em>, ♭3, ♭6 és ♭7 fokokkal), addig a Lauscher magyar felülete – a japánnal és a koreaival együtt – ezt a hazai <strong>lá-alapú mollt</strong> használja. Mindkét út ugyanazt a funkcionális hallást fejleszti.
        </p>

        <h3>2. Curwen-féle kézjelek</h3>
        <p>
          John Curwen dolgozta ki a 19. században, majd a Kodály-oktatás tette világszerte ismertté: a kézjelek minden szolmizációs szótagot saját kézformához kötnek a test előtti, megfelelő magasságban. Szinte látod és érzed a dallam irányát: a <strong>Fá</strong> hüvelykujja lefelé mutat a mi felé, míg a <strong>Ti</strong> mutatóujja felfelé tör a felső dó irányába.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Dó</span>
            <span class="nns-legend-desc">Zárt ököl derékmagasságban – nyugodt támpont</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ré</span>
            <span class="nns-legend-desc">Lapos kéz rézsút felfelé – könnyed emelkedés</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vízszintes, lapos kéz – meleg és kiegyensúlyozott</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fá</span>
            <span class="nns-legend-desc">Lefelé mutató hüvelykujj – határozott vonzás a mi felé</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Szó</span>
            <span class="nns-legend-desc">Test felé forduló tenyér – nyitott és ragyogó</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Lá</span>
            <span class="nns-legend-desc">Lágyan domborított kéz – szelíd és lebegő</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Felfelé mutató mutatóujj – a felső dó felé vezet</span>
          </div>
        </div>

        <h3>3. Ritmusnevek (tá, ti-ti, tiri-tiri)</h3>
        <p>
          Aimé Paris és Émile Chevé francia rendszeréből átültetve a ritmusnevek lehetővé teszik, hogy a ritmusokat hangosan kimondd, mielőtt törtszámokkal számolnál. Minden hangértéknek saját szájérzete van: a magyar órákon a negyed <em>tá</em>, a fél hang nyújtva szól (<em>tá-á</em>), a szünetet pedig halk <em>szün</em> szótaggal vagy a kezek néma szétnyitásával érezzük meg.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Tá — Negyed (1 ütés)</strong>
              <span>Egy egyenletes, nyugodt lépés pontosan a lüktetésre.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Tá (negyed)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Két nyolcad (2 egy ütésre)</strong>
              <span>Két fürge, egyforma szótag egyetlen ütésen belül.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (nyolcadok)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Négy tizenhatod (4 egy ütésre)</strong>
              <span>Négy gyors, egyenletes szótag egyetlen alapütésre.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (tizenhatodok)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Összetett minta: Tá · Ti-ti · Tiri-tiri · Tá</strong>
              <span>Mondd ki hangosan kétszer a szótagokat a folyamatos lüktetés fölött.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Minta lejátszása</button>
          </div>
        </div>

        <h3>4. Előbb átélni, aztán kottázni</h3>
        <p>
          A Kodály-pedagógia szívében egy háromlépcsős folyamat áll:
        </p>
        <ul class="article-steps-list">
          <li><strong>Előkészítés:</strong> Egyszerű dalokon keresztül énekelsz, tapsolsz és hallasz egy új zenei elemet, jóval azelőtt, hogy nevet adnál neki.</li>
          <li><strong>Tudatosítás:</strong> Amikor a füled már biztosan felismeri a hangzást, megkapja a nevét, a kézjelét és az írott jelét.</li>
          <li><strong>Gyakorlás:</strong> Új dallamokban is felismered, olvasod és elénekled a fordulatot – az ötvonalas kottasor előtti hídként gyakran először <strong>ritmus- és betűkottával</strong> (kottaszárak, alattuk csak a szolmizációs kezdőbetűkkel: <code>d r m s l</code>).</li>
        </ul>

        <h3>Népdalok és a cél: a belső hallás</h3>
        <p>
          <strong>Bartók Bélával</strong> közösen Kodály több ezer népdalt gyűjtött össze. Meggyőződése volt, hogy a nemzedékeken át csiszolódott egyszerű dallamok alkotják a zenei „anyanyelvet” – a legtermészetesebb alapot a kórusénekléshez, a műzenéhez és a harmóniák világához. Kíséret nélküli kétszólamú énekgyakorlatai zongoratámasz nélkül is tiszta, figyelmes intonációra nevelnek.
        </p>
        <p>
          Minden lépés egyetlen célt szolgál: a <strong>belső hallást</strong>. Ránézel egy leírt frázisra, és a fejedben hallod – amikor pedig zenét hallgatsz, a fokai és ritmusai azonnal alakot öltenek benned.
        </p>

        <h3>Így használhatod a Kodály-módszert a Lauscherben</h3>
        <ul class="article-steps-list">
          <li><strong>Szolmizáció és Fokok eltalálása:</strong> Mielőtt rákoppintanál a válaszra, dúdold el halkan a hangot a saját szolmizációs szótagjával.</li>
          <li><strong>Ritmuskerék Kodály-szótagokkal:</strong> Nyisd meg a <strong>Ritmus és ütem</strong> segédanyagot, váltsd át a <strong>Ritmuskereket</strong> <strong>Kodály</strong> módra, és mondd végig a <em>tá</em>, <em>ti-ti</em> és a többi kilenc figura szótagját az egyenletes lüktetésre.</li>
          <li><strong>Énekelj rövid frázisokat egyben:</strong> A dallam- és ritmusfeladatokban egyben fogd át a kis zenei fordulatot – énekeld vagy tapsold el magadban, mielőtt beírod a hangjegyeket.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Tovább a Szolmizáció és fokok segédlethez →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Tovább a Ritmuskerékhez (Kodály-szótagok) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_HU = {"2,1":"<strong>Oktáv (2 : 1):</strong> 2 hosszú zöld hullámra pontosan <strong>4 feleolyan hosszú narancssárga hullám</strong> jut. A 3. sávban az összkép minden szaggatott vonalnál hajszálpontosan ismétlődik – ezért olvad össze a két hang szinte eggyé.","3,2":"<strong>Tiszta kvint (3 : 2):</strong> amíg az alaphang 2 hosszú zöld hullámot tesz meg, a magasabb hang pontosan <strong>3 narancssárgát</strong>. A kezdetnél és minden 2-es csoport után tisztán találkoznak – szilárd, nyitott és erővel teli.","4,3":"<strong>Tiszta kvart (4 : 3):</strong> 3 zöld hullám pontosan 4 narancssárgával találkozik. Utána az egész minta teljesen összehangoltan újrakezdődik.","5,4":"<strong>Nagy terc (5 : 4):</strong> 4 zöld hullámra 5 narancssárga jut. A 3. sávban lágy, kerek kevert hullám keletkezik – pontosan ez a dúr akkordok meleg hangzása.","6,5":"<strong>Kis terc (6 : 5):</strong> 5 zöld hullámra 6 narancssárga jut: kicsit sűrűbb, mint a nagy terc – pontosan ez a finom hullámmozgás adja a moll érzelmes színét.","5,3":"<strong>Nagy szext (5 : 3):</strong> aránya 1,67 : 1 – a kis terc megfordítása. Tágas, énekelhető és kellemesen rendezett.","45,32":"<strong>Tritónusz (45 : 32):</strong> a narancssárga hullámhegyek szinte sehol sem illenek a zöld hullám rácsába – nézd a 3. sávot: csipkés, nyugtalanul billegő, feszültséggel teli hullám.","16,15":"<strong>Kis szekund (16 : 15):</strong> a két hullám csaknem egyforma gyors, de lépésről lépésre eltávolodik egymástól – ettől lesznek a vastag és vékony „hasak” a 3. sávban (lebegés)."};
const PHYSICS_OVERTONES_HU = [{"num":1,"note":"C2","ratio":"1x · Alaphang","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2x · Oktáv","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3x · Kvint","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4x · 2. okt.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5x · N. terc","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6x · Kvint","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7x · Term. 7","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8x · 3. okt.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9x · Szekund","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10x · N. terc","freq":654.1,"special":false},{"num":11,"note":"~F5/Fisz*","ratio":"11x · Havasi fá","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12x · Kvint","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_HU = {"cadence":{"tagClass":"tag-sage","tag":"Útmutató • Kadenciák","title":"Így működik a kadenciagyakorlat","lead":"Itt nem egyes akkordokat találgatsz elszigetelten, hanem teljes, négyütemes akkordmeneteket hallasz összefüggésben – <strong>dúrban</strong> és <strong>mollban</strong> –, és meghatározod a kérdőjelnél keresett akkordfokot. Ehhez jönnek a zárlatok, a modulációk, a jazzmenetek és a diktálások.","sections":"\n      <h3>A hiányzó akkord megtalálása (dúr és moll)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dúr • Keresd az utolsó akkordot</h5>\n          <p>Az 1–3. ütem látható, és megalapozza a dúr hangnemet. Mind a négy ütemet hallod, és meghatározod a <strong>4. ütem</strong> hiányzó akkordját.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dúr • Véletlen ütem (1–4)</h5>\n          <p>A kérdőjel véletlenszerűen az 1., a 2., a 3. vagy a 4. ütemre vándorol. Akkor is mindig marad egy látható tonika (<strong>I</strong>), ha az 1. ütemet keresed.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Moll • Keresd az utolsó akkordot</h5>\n          <p>Ugyanezek a hallásfeladatok valódi moll hangnemekben (pl. <code>i–iv–V</code>): hallgass meg három ütemnyi összefüggést, és válaszd ki a <strong>4. ütem</strong> hiányzó moll funkcióját.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Moll • Véletlen ütem (1–4)</h5>\n          <p>A kérdőjel valahol az 1–4. ütemben áll; a biztos tájékozódáshoz mindig marad legalább egy látható moll tonika (<strong>i</strong>) a kottában.</p>\n        </div>\n      </div>\n\n      <h3>Nehézségi szintek (dúr és moll)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint – Alapok (I–V / i–V):</strong> a négy alappillér: dúrban <code>I, IV, V, vi</code>, mollban <code>i, iv, V, VI</code>.</li>\n        <li><strong>2. szint – Diatonikus (ii–vi / ii°–VII):</strong> a hangnem további akkordjai (dúrban a <code>ii</code> és a <code>iii</code> is; mollban a <code>ii°, III, v, V, VII</code> is).</li>\n        <li><strong>3. szint – Bővített (V/V / N6):</strong> a <code>V7</code> és a <code>V/V</code> mellékdomináns mellett mollban megjelenik a nápolyi akkord, az <code>N6</code>.</li>\n        <li><strong>4. szint – Jazz és tritónusz (♭II7 / iiø7):</strong> a teljes kör, egészen a tritónuszhelyettesítésig (<code>♭II7</code>) és a moll <code>ii–V</code> menetig (<code>iiø7</code>).</li>\n        <li><strong>5. szint – Fordítások (I⁶, I⁶₄–V, V⁶₅ …):</strong> az akkordot <em>és</em> a helyzetet is meg kell határozni: szextakkordok (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvintszextakkordok (<code>ii⁶₅</code>, <code>V⁶₅</code>) és a domináns előtti késleltető kvartszext, az <code>I⁶₄</code> – négyszólamú szerkesztésben, vezetett basszusszólammal (mollban: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Zárlatok felismerése</h3>\n      <p>Itt a 3. és a 4. ütem rejtve van. Te határozod meg, <strong>hogyan végződik a frázis</strong>. <strong>Egész zárlat</strong> (<code>V → I</code>, megérkezett), <strong>félzárlat</strong> (<code>… → V</code>, nyitott), <strong>álzárlat</strong> (<code>V → vi</code>, illetve <code>V → VI</code>, meglepő) és <strong>plagális zárlat</strong> (<code>IV → I</code>, illetve <code>iv → i</code>, mint egy „ámen”). Az 1. szint egész és félzárlattal kezdődik, a 4. szint mind a négyet vegyíti fordításokkal és késleltető kvartszexttel. Mollban mindig a vezetőhangos dúr domináns szól.</p>\n\n      <h3>Moduláció felismerése</h3>\n      <p>Négy akkord megszilárdítja a kiinduló hangnemet. További négy új hangnembe vezet. C-dúrból a domináns G-dúrba, a szubdomináns F-dúrba, a párhuzamos hangnem a-mollba vezet. A-mollból a célok: e-moll, d-moll és C-dúr. Az utolsó két akkord megerősíti az új tonikát.</p>\n\n      <h3>További gyakorlatok</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Zárlatok és akkordok:</strong> a tonika után a zárlatot hallod. Előbb a zárlat fajtáját határozd meg, aztán az akkordokat.</li>\n        <li><strong>Melyik akkord illik ide?</strong> Hallgass meg egy rövid dallamot, és válassz minden ütemhez egy akkordot. A „Lejátszás” a te akkordjaidat is megszólaltatja. Gyakran több is illik, és az ellenőrzés után meghallgathatsz egy másik kíséretet.</li>\n        <li><strong>Jazz-akkordmenetek:</strong> hallgasd meg a tonikát, majd a menetet. Írd be a hiányzó akkordokat, a <code>ii–V–I</code> menettől a tritónuszhelyettesítésig.</li>\n        <li><strong>Akkordmenet-diktálás:</strong> jegyezz le négyszólamú akkordmeneteket. Kezdetben elegendők a jelek, később jön hozzá a helyzet, a basszus és a felső szólam.</li>\n      </ul>\n\n      <h3>Fokok vagy funkciók?</h3>\n      <p>A fokválasztó fölött (vagy a beállításokban az „Akkordjelölés” alatt) válthatsz a római számok (<code>I – IV – V</code>) és a funkciós jelek között (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, mollban <code>t – s – D</code>). Az alsó indexben álló szám a basszushangot nevezi meg (<code>T₃</code> = terc a basszusban). A haladásod közben változatlan marad.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Vezérlés, Csak hallgatás és vizsga</h4>\n        <p>A feladatmező tetején kiválasztod a <strong>hangnemet</strong> és a <strong>tempót (BPM)</strong>. Alul a <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> és az <strong>Akkord még egyszer</strong> gomb ad közvetlen támpontot; balra az <strong>Ismétlés gomb</strong> kapcsolja be a végtelen ismétlést, jobbra a <strong>Csak hallgatás</strong> az önműködő lejátszást. Tévedés után <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal összehasonlíthatod a két akkordot, a <strong>Basszushang meghallgatása</strong> pedig csak a basszust játssza le. A <strong>kategóriavizsgában</strong> kérdésenként egy próbálkozásod van.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Útmutató • Hangközök","title":"Így működik a hangközgyakorlat","lead":"Itt két hang egyes távolságaira élesíted a hallásodat – felfelé, lefelé, egyszerre és kitartott vonósszőnyeg fölött. A melodikus hangközök eleinte mindig C-ről indulnak, egy kis gyakorlás után a kiindulóhang változik. A hangszőnyegnél minden feladatban változik, mindig jól hallható középfekvésben. (Az egész akkordoknak és a fordításoknak saját területük van: <strong>Akkordok</strong>!)","sections":"\n      <h3>Hangközök hallás után</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodikus hangközök (felfelé)</h5>\n          <p>Két hang szól egymás után felfelé: az 1. ütem a kiindulóhangot mutatja (<code>F3–E4</code> fekvésben), a 2. ütem a magasabb célhangra vezető ugrást kérdezi.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodikus hangközök (lefelé)</h5>\n          <p>Két hang szól egymás után lefelé: az 1. ütem egy magasabb kiindulóhangról indul (<code>Fisz4–F5</code> fekvésben), a 2. ütem a lefelé mért távolságot kérdezi – klasszikus hallási kihívás! A mérés a felső hangtól indul. A dúr és a moll itt a hangközök nagyságát jelenti, nem a hangnemet: a C alatt egy nagy terccel az Asz van.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Harmonikus hangközök</h5>\n          <p>A két hang egyszerre, együtthangzásként szól. Az összeolvadásra vagy a súrlódásra figyelsz – helyes válasz után felül mindkét hang megjelenik (pl. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Hangközök kitartott alaphang fölött (vonósok ➔ zongora)</h5>\n          <p>Egy meleg <strong>vonósszőnyeg</strong> teríti le az alaphangot. Rövid késéssel a <strong>zongora</strong> játssza fölötte a keresett hangot – a <strong>Kitartott alaphang</strong> (alapértéke 50%) és a <strong>Hangköz</strong> szabályzóval bármikor beállíthatod a hangerőarányt.</p>\n        </div>\n      </div>\n\n      <h3>További gyakorlatok</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonáció:</strong> egy kitartott hang fölött megszólal egy második. Túl mély, tiszta vagy túl magas?</li>\n        <li><strong>Hangközök olvasása:</strong> két hang áll a vonalrendszerben. Válaszd ki a megfelelő hangközt.</li>\n        <li><strong>Hangközök eltalálása:</strong> megszólal a kiindulóhang, te pedig elénekled a jelzett hangközt. A Lauscher a mikrofonon át hallgat.</li>\n        <li><strong>Hangközök játszása:</strong> játszd el a jelzett hangközt a billentyűzeteden vagy a képernyő-billentyűzeten.</li>\n      </ul>\n\n      <h3>Szintek: dúr, moll, terjedelem, kromatikus és szabad választás</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kezdő (1. szint dúrban / Moll 1):</strong> négy jellegzetes hármashangzat-támpont (felfelé, lefelé, egyszerre vagy hangszőnyeg fölött): prím (<code>T1</code>), nagy terc (<code>N3</code>, dúrban), illetve kis terc (<code>k3</code>, mollban), tiszta kvint (<code>T5</code>) és oktáv (<code>T8</code>).</li>\n        <li><strong>Alsó fél, 1–4 (2. szint dúrban / Moll 2):</strong> az alsó tetrachord 4 hangközzel: prím (<code>T1</code>), nagy szekund (<code>N2</code>), nagy, illetve kis terc (<code>N3</code> / <code>k3</code>) és tiszta kvart (<code>T4</code>).</li>\n        <li><strong>Felső fél, 5–8 (3. szint dúrban / Moll 3):</strong> a felső tetrachord 4 hangközzel: tiszta kvint (<code>T5</code>), nagy, illetve kis szext (<code>N6</code> / <code>k6</code>), nagy, illetve kis szeptim (<code>N7</code> / <code>k7</code>) és oktáv (<code>T8</code>).</li>\n        <li><strong>Minden hangköz, 1–8 (4. szint dúrban / Moll 4):</strong> mind a 8 diatonikus hangköz a kiindulóhangtól az oktávig, dúrban, illetve természetes mollban.</li>\n        <li><strong>Terjedelem szerint:</strong> rögzített válogatás prím nélkül, mint sok vizsgán: előbb a kvintig, aztán az oktávig, végül tritónusszal.</li>\n        <li><strong>5. szint – Kromatikus:</strong> mind a 15 hangköz a prímtől a nagy nónáig (<code>N9</code>), az összes kis és nagy hangközzel és a tritónusszal (<code>TT</code>) együtt.</li>\n        <li><strong>Szabad hangnem és móduszok (saját hangközgyakorlat):</strong> válassz rögzített <strong>alaphangot</strong> (<code>C</code>-től <code>H</code>-ig) vagy <strong>véletlent</strong>, egy <strong>skálát vagy modális hangsort</strong> (<em>dúr/ión</em>, <em>természetes/összhangzatos/dallamos moll</em>, <em>dór</em>, <em>fríg</em>, <em>líd</em>, <em>mixolíd</em>, <em>lokriszi</em>, <em>kromatikus</em>), <strong>terjedelmet</strong> (<em>kezdő</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>), vagy állíts össze magadnak 2–8 hangközt – a prímtől a nagy decimáig (<code>N10</code>). Az alaphangot, a skálát és a terjedelmet gyakorlás közben is átválthatod a jobb felső jelvényen.</li>\n      </ul>\n\n      <h3>Hogyan működnek a hangközök rövidítései</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Betű = minőség (tiszta, nagy, kis), szám = lépésszám (<code>1</code>–<code>9</code>):</strong> a szám a törzshangokat számolja a kiindulóhangtól a célhangig (pl. <code>1</code> = prím, <code>2</code> = szekund, <code>3</code> = terc, … egészen a <code>9</code> = nónáig). A betű árulja el a pontos nagyságot félhangokban.</li>\n        <li><strong><code>T</code> (nemzetközileg <code>P</code>) = tiszta (angolul <em>perfect</em>):</strong> a prímre (<code>T1</code>), a kvartra (<code>T4</code>), a kvintre (<code>T5</code>) és az oktávra (<code>T8</code>) érvényes. Ezeknek nincs „nagy” és „kis” változatuk – akusztikailag különösen stabilan és tisztán olvadnak össze.</li>\n        <li><strong><code>N</code> és <code>k</code> (magyar) vagy <code>M</code> és <code>m</code> (nemzetközi):</strong> a szekundnál (<code>2</code>), a tercnél (<code>3</code>), a szextnél (<code>6</code>), a szeptimnél (<code>7</code>) és a nónánál (<code>9</code>) áll:<br>\n          – A <strong>nagybetűs <code>N</code></strong> (<em>nagy</em>), nemzetközileg <strong><code>M</code></strong> (<em>major</em>), a nagyobb, világosabb változatot jelöli (pl. <code>N3</code> / <code>M3</code> = nagy terc, 4 félhang).<br>\n          – A <strong>kisbetűs <code>k</code></strong> (<em>kis</em>), nemzetközileg <strong><code>m</code></strong> (<em>minor</em>), pontosan <strong>1 félhanggal szűkebb</strong>, és lágyabb vagy feszültebb (pl. <code>k3</code> / <code>m3</code> = kis terc, 3 félhang). A nemzetközi írásmódban különösen figyelj a kis <code>m</code> és a nagy <code>M</code> különbségére!</li>\n        <li><strong><code>TT</code> = tritónusz:</strong> a jellegzetes, 6 félhangos ugrás pontosan a kvart (<code>T4</code>) és a kvint (<code>T5</code>) között.</li>\n      </ul>\n      <p><em>Írásmód váltása:</em> az <strong>Alkalmazásbeállítások → Zenei írásmód → Hangközök jelölése</strong> alatt bármikor választhatsz a <strong>Magyar (T / N / k)</strong> és a <strong>Nemzetközi (P / M / m)</strong> között.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Éneklés közben, összehasonlítás és vizsga</h4>\n        <p>A felső <strong>Éneklés közben</strong> chip (választható dúdolási szünettel) segít, hogy a hangoddal is megérezd a távolságot. Alul a <strong>Kiindulóhang</strong> bármikor lejátssza a kezdőhangot; tévedés után <strong>A te választásod</strong> és a <strong>Keresett</strong> mindkét hangközt pontosan erről a kiindulóhangról és azonos irányban szólaltatja meg. Az <strong>Ismétléssel</strong> végtelenül ismételheted a feladatot (a beállításokban az <strong>automatikus továbblépés</strong> találat után közvetlenül a következőre vált), a <strong>Csak hallgatás</strong> módban a menet magától fut a megoldással együtt – <strong>kategóriavizsga</strong> pedig van dúrhoz, mollhoz, a kettőhöz vegyesen, kromatikusan, terjedelem szerint és a szabad hangnemedhez is.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Útmutató • Akkordok","title":"Így működik az akkordgyakorlat","lead":"Gyakorold az akkordszíneket arpeggióként felbontva (felfelé és lefelé) és teljes együtthangzásként is – és tanuld meg célzottan meghallani, melyik akkordhang van legalul, a basszusban.","sections":"\n      <h3>A gyakorlatok</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordarpeggio (felfelé ↗)</h5>\n          <p>Az akkordhangok egymás után, alulról felfelé szólnak. Így kristálytisztán kihallod a terceket, a kvinteket és a szeptimeket – találat után az alkalmazás röviden egyszerre is megszólaltatja az akkordot.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akkordarpeggio (lefelé ↘)</h5>\n          <p>Az akkord felülről lefelé bomlik ki. Ideális, hogy az akkordszerkezetet a megszokott olvasásiránnyal szemben is biztosan felismerd – a megoldás után a teljes akkord egyszerre szól.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkordok (együtt)</h5>\n          <p>Három–öt hang szól egyszerre. Az összhatásra figyelsz – helyes válasz után egy arpeggio tisztán szétteríti az összes hangot (pl. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordfordítások</h5>\n          <p>Ismerd fel, melyik akkordhang van legalul, a basszusban: <code>basszus: 1</code> (alaphelyzet), <code>basszus: 3</code> (1. fordítás), <code>basszus: 5</code> (2. fordítás) vagy <code>basszus: 7</code> (3. fordítás). A basszushang mindig középfekvésben marad, hogy a hangszín alapján dönts, ne az abszolút hangmagasság szerint.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akkordtípus + helyzet</h5>\n          <p>Határozd meg egyszerre mindkettőt: koppints az akkordtípusra és a helyzetre tetszőleges sorrendben – akkor értékelünk, ha mindkettőt kiválasztottad. A lehetetlen párok, mint a hármashangzat + 3. fordítás, le vannak tiltva; hiba után a helyes rész kiválasztva marad.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazzfelrakások</h5>\n          <p>Hallgasd a tercet, a szeptimet és a színezőhangokat változó fekvésekben, és határozd meg az akkordtípust.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akkordok játszása</h5>\n          <p>Fogd le a jelzett akkordot a billentyűzeteden vagy a képernyő-billentyűzeten, később fordításokkal és szeptimakkordokkal is.</p>\n        </div>\n      </div>\n\n      <h3>Nehézségi szintek: akkordtípusok</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Belépő – Dúr vagy moll:</strong> csak ez a két hangszín, világos vagy lágy. Ideális, mielőtt a szűkített és a bővített is hozzájönne.</li>\n        <li><strong>1. szint – Egyszerű hármashangzatok:</strong> a négy alapszín: dúr (<code>maj</code>), moll (<code>m</code>), szűkített (<code>dim</code>) és bővített (<code>aug</code>).</li>\n        <li><strong>2. szint – Szeptim és sus:</strong> továbbá kvartkésleltetés (<code>sus4</code>), domináns szeptimakkord (<code>7</code>), nagy szeptimakkord (<code>maj7</code>) és moll szeptimakkord (<code>m7</code>).</li>\n        <li><strong>3. szint – Bővebb négyeshangzatok:</strong> <code>sus2</code>, félszűkített (<code>m7♭5</code>), szűkített (<code>°7</code>) és moll nagy szeptimmel (<code>m(maj7)</code>).</li>\n        <li><strong>4. szint – Jazz és színezőhangok:</strong> mind a 15 akkordtípus, egészen az olyan színes jazzfeszültségekig, mint a <code>maj9</code>, a <code>7♭9</code> és a <code>7♯9</code>.</li>\n        <li><strong>5. szint – Vizsgaszerűen, négy szólamban:</strong> dúr, moll, bővített, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code>, valamint dúr és moll nagy szexttel (<code>6</code>, <code>m6</code>, sixte ajoutée) – alaphelyzetben, négy szólamban, szűk fekvésben g és c³ között.</li>\n      </ul>\n\n      <h3>Nehézségi szintek: akkordfordítások</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint – Dúr hármashangzat (3):</strong> alaphelyzet (<code>basszus: 1</code>), szextakkord / 1. fordítás (<code>basszus: 3</code>) és kvartszextakkord / 2. fordítás (<code>basszus: 5</code>).</li>\n        <li><strong>2. szint – Dúr és moll (3):</strong> mindhárom helyzet világos dúr és lágy moll hármashangzatokkal is.</li>\n        <li><strong>3. szint – Szeptimakkordok (4):</strong> négyszólamú szeptimakkordok (<code>7</code>, <code>maj7</code>, <code>m7</code>) a 3. fordítással együtt, szeptimmel a basszusban (<code>basszus: 7</code>).</li>\n        <li><strong>4. szint – Dúr, moll és szűkített (3):</strong> most már a szűkített hármashangzat is. A bővített szándékosan hiányzik: fordításai úgy szólnak, mint más bővített hármashangzatok alaphelyzetben.</li>\n        <li><strong>5. szint – Négy szólam, szűk fekvés:</strong> basszus és három felső szólam egy oktávon belül; a basszushangot kettőzzük.</li>\n        <li><strong>6. szint – Négy szólam, tág fekvés:</strong> a felső szólamok több mint egy oktávra terülnek szét – mint a kórusletétben.</li>\n      </ul>\n\n      <h3>Nehézségi szintek: akkordtípus + helyzet</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint – Hármashangzatok:</strong> dúr, moll és szűkített alaphelyzetben, 1. vagy 2. fordításban.</li>\n        <li><strong>2. szint – Négyszólamú hármashangzatok:</strong> ugyanazok az akkordok szűk és tág fekvésben.</li>\n        <li><strong>3. szint – Szeptimakkordok:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> és <code>ø7</code>, a 3. fordítással együtt.</li>\n        <li><strong>4. szint – Hármas- és négyeshangzatok:</strong> mind a hét akkordtípus vegyesen, szűk és tág fekvésben.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tippek a gyakorláshoz</h4>\n        <p>Az <strong>Alaphang</strong> gomb bármikor lejátssza az aktuális feladat alaphangját; sikertelen próbálkozás után <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal ugyanarra az alapra építve hallod a két akkordot, fordításoknál a <strong>Basszushang meghallgatása</strong> a legmélyebb szólamot is külön megszólaltatja. Használd az <strong>Ismétlést</strong>, a <strong>Csak hallgatás</strong> módot és a <strong>kategóriavizsgát</strong> is.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Útmutató • Dallamok","title":"Így működik a dallamgyakorlat","lead":"Itt a szolmizációs hallásodat valódi ütemérzékkel kötöd össze, közvetlenül a vonalrendszerben: egy rövid kadencia és egy ütem beszámolás után hallasz egy frázist, és hangról hangra megoldod. Ehhez jönnek az összehasonlító, az egyes szólamokat kihallgató és az éneklős gyakorlatok.","sections":"\n      <h3>Dallamok megoldása hallás után</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadencia, beszámolás és valódi vonalrendszer:</strong> egy viszonyító kadencia (dúrban <code>I – vi – IV – V</code>, mollban <code>i – VI – iv – V</code>) ráhangolja a füled a hangnemre. 1 ütem beszámolás után megszólal egy rövid frázis, és kottaképként is megjelenik az ötvonalas rendszerben.</li>\n        <li><strong>2. Választható dallamstílusok:</strong> a választóoldalon ezek közül választhatsz: <strong>Ritmikus dallam</strong> (a hangértékek már a kottában állnak, a hangmagasságra figyelsz), <strong>Teljes diktálás</strong> (a hangmagasságot a klaviatúrán <em>és</em> alatta a hangértéket – <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> – tetszőleges sorrendben oldod meg) és <strong>Egyenletes (alapok)</strong> (nyugodt félkották kezdésnek).</li>\n        <li><strong>3. Megoldás lépésről lépésre a kottában:</strong> amint megoldottál egy hangot, közvetlenül a hangjegy alatt megjelenik a szolmizációs neve (vagy fokszáma, <code>1–7</code>), és a fókusz a következő kérdőjelre lép.</li>\n        <li><strong>4. Ismétlés és egyes hangok megkoppintása:</strong> a <strong>▶ Lejátszás</strong> gombbal újra meghallgathatod az egész frázist, a haladásod elvesztése nélkül. A <strong>Hang újra</strong> (vagy egy már megoldott, illetve aktív hangjegy megkoppintása) célzottan csak azt a hangot játssza le, rövid előlüktetéssel.</li>\n      </ul>\n\n      <h3>Szintek, hangnemek és vezérlés</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint – Dó–Fá:</strong> rövid frázisok az alsó tetrachordból (<code>dó, ré, mi, fá</code>).</li>\n        <li><strong>2. szint – Szó–Dó:</strong> rövid frázisok a felső tartományból az oktávig (<code>szó, lá, ti, dó</code>).</li>\n        <li><strong>3. szint – Teljes hangnem:</strong> mind a hét szolmizációs hang (<code>dó</code>-tól <code>dó</code>-ig).</li>\n        <li><strong>4. szint – Összhangzatos moll:</strong> a moll skála, felemelt 7. foka a vezetőhang (<code>szi</code>).</li>\n        <li><strong>5. és 6. szint – Hosszú frázisok:</strong> több hang és hármashangzat-ugrások, előbb dúrban, aztán összhangzatos mollban.</li>\n        <li><strong>Hangnem és terjedelem:</strong> a szintek listája fölött választhatsz: <strong>C-dúr / c-moll</strong> vagy <strong>Véletlen hangnemek</strong>, és <strong>1 oktáv</strong> vagy <strong>Több oktáv</strong>. A haladás minden összeállításnál külön számít. Az „Ezt is gyakoroltad” felirat minden szintnél megnevezi a többi összeállítást, amelyet már ismersz.</li>\n        <li><strong>Segítségek:</strong> felül állítod a <strong>hangnemet</strong>, a <strong>lüktetést (be/ki)</strong> és a <strong>tempót (BPM)</strong>; alul van a <strong>Tonika (alaphang)</strong>, az <strong>automatikus továbblépés</strong> (balra), a <strong>Csak hallgatás</strong> és a <strong>kategóriavizsga</strong>.</li>\n      </ul>\n\n      <h3>Dallamok összehasonlítása és leírása</h3>\n      <p><strong>Hibakeresés hallás után:</strong> hasonlítsd össze az A-t a B-vel. A 3. szinten két-két ütés alkot egy ütemet. Az 5. szinten csak egy változatot hallasz. Számold a hangokat balról, és találd meg a hibásat.</p>\n      <p><strong>Zenei jellemzők:</strong> erősödik vagy halkul a frázis? Az artikulációnál a résekre figyelj, a tempónál a hangok kezdete közötti távolságokra. A záróhang fölötti terc segít megkülönböztetni a dúrt a molltól.</p>\n\n      <h3>Többszólamúság, jazz és éneklés</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hallgasd a szólamokat:</strong> több szólam szól együtt. Válaszd ki a megnevezett szólam kottaképét.</li>\n        <li><strong>Két hallgatási kérdés:</strong> hallgass meg egy frázist, és válaszolj mindkét kérdésre, mielőtt ellenőrzöd.</li>\n        <li><strong>Jazzfrázisok:</strong> rövid jazzmotívumok, a felismeréstől a kiegészítésen át a swingdiktálásig.</li>\n        <li><strong>Egy szólam visszaéneklése:</strong> hallgass meg több szólamot, majd énekeld el egyedül a kérdezettet. Csak a hangok sorrendje számít.</li>\n        <li><strong>Dallamok eltalálása:</strong> a Lauscher eljátszik egy rövid dallamot, te pedig visszaénekled. A mikrofonon keresztül minden hanghoz visszajelzést kapsz.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Útmutató • Szolmizáció","title":"Így működik a szolmizációs gyakorlat","lead":"A szolmizáció a relatív hallást fejleszti dúrban és mollban: megtanulod minden hangfokot (dúrban dó–ti, mollban lá–szó, vagy fokszámok) a hangnemen belüli jellegzetes feszültségéről és oldási vágyáról felismerni.","sections":"\n      <h3>Így zajlik minden egyes feladat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Bevezető kadencia:</strong> az elején a választott tempóban megszólal egy viszonyító kadencia – dúrban <code>I – vi – IV – V</code>, mollban <code>i – VI – iv – V</code> –, hogy a hallásod biztosan elhelyezkedjen a hangnemben.</li>\n        <li><strong>2. Keresett hang:</strong> egy világos szünet után pontosan egy fokot hallasz az aktív hangtartományból.</li>\n        <li><strong>3. Válasz a klaviatúrán:</strong> csak az adott gyakorlat aktív hangjain van felirat (dúr: <em>dó–ré–mi–fá–szó–lá–ti–dó</em>, moll: <em>lá–ti–dó–ré–mi–fá–szó–lá</em> vagy tetszés szerint <em>fokszámok</em>), mindkét szélen egy-egy keretező billentyűvel; az inaktív billentyűk elsötétülnek.</li>\n        <li><strong>4. Visszajelzés és oldás:</strong> a téves billentyűt hangtalanul jelöljük hibásnak, hogy a hangelképzelésed szilárd maradjon. A helyes billentyű felragyog, és magától lejátssza az oldást vissza az alaphangra (a skála alsó feléből lefelé, a felső feléből felfelé).</li>\n      </ul>\n\n      <h3>Fokok eltalálása</h3>\n      <p>Itt te magad énekelsz: a kadencia után megjelenik egy fok, és a hangoddal kell eltalálnod. A Lauscher a mikrofonon át hallgat.</p>\n\n      <h3>Dúr, moll és saját hangnem (a szintek felépítése)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. és 2. szint – A skála fele (4-4 hang):</strong> szelíd kezdés csak 4 aktív billentyűvel: előbb az alsó fél (dúrban <code>dó–fá</code>, mollban <code>lá–ré</code>), aztán a felső fél (dúrban <code>szó–dó</code>, mollban <code>mi–lá</code>), rögzített hangnemben (<code>C-dúr</code>, illetve <code>c-moll</code>).</li>\n        <li><strong>3. és 4. szint – Teljes skála (1 oktáv):</strong> mind a 7 fok <code>C-dúrban</code> / <code>c-mollban</code> (3. szint), illetve egy véletlenszerűen kiválasztott, az egész gyakorlás alatt rögzített másik hangnemben (4. szint).</li>\n        <li><strong>5. és 6. szint – Több oktáv:</strong> a célhang mélyebb vagy magasabb oktávokba is ugrik – rögzítetten <code>C-dúrban</code> / <code>c-mollban</code> (5. szint), illetve egy rögzített véletlen hangnemben (6. szint).</li>\n        <li><strong>7. és 8. szint – Hangnemváltás:</strong> minden helyes válasz után új hangnem jön – előbb egy oktávon belül (7. szint), aztán több oktávon át (8. szint).</li>\n        <li><strong>Teljes egészében dúrban és mollban:</strong> minden szint ugyanúgy elérhető dúrban és természetes mollban.</li>\n        <li><strong>Saját hangnem (dúr és moll):</strong> válaszd meg szabadon a hangnemet (dúr/moll, mind a 12 alaphang vagy véletlen), a hangtartományt (<code>alsó fél</code>, <code>felső fél</code>, <code>teljes hangnem</code>) és az oktávfekvést – indulás előtt, vagy bármikor közvetlenül a gyakorlat jobb felső, megkoppintható jelvényén.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Segítségek, Éneklés közben, írásmód és vizsga</h4>\n        <p>Felül az <strong>Éneklés közben</strong> (választható dúdolási szünettel) arra hív, hogy énekelj vissza az alaphangig; tőle jobbra állítod be a <strong>tempót (BPM)</strong>. A klaviatúra fölött vár a <strong>hangnemgomb</strong> (megszólaltatja a dúr vagy a moll tonikai akkordot), a <strong>Tonika (alaphang)</strong> és a <strong>Hang újra</strong>. Alul az <strong>Ismétlés gomb</strong> 3 másodpercenként megismétli a célhangot, a <strong>Csak hallgatás</strong> magától megoldja oldással együtt. A <strong>szolmizációs nevek</strong> és a <strong>fokszámok</strong> (<code>1–7</code>, illetve <code>♭3, ♭6, ♭7</code>) között, valamint az <strong>automatikus továbblépést</strong> az <strong>alkalmazásbeállításokban</strong> kapcsolhatod át – a <strong>kategóriavizsga</strong> pedig a dúrt, a mollt, a skála két felét, a dúr és a moll váltakozását, valamint a saját hangnemedet kérdezi.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Útmutató • Ritmus","title":"Így működik a ritmusgyakorlat","lead":"Gyakorold a lüktetést és az ütemérzéket, a ritmusdiktálást, a visszakopogást és a lapról kopogást, valamint a groove időzítését – áttekinthetően lekottázva az egyvonalas rendszerben, szabályozható tempóval (BPM).","sections":"\n      <h3>A gyakorlatok áttekintése</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Ütemfajta és metrum felismerése:</strong> hallgass meg két ütemnyi ütőhangszert (hangsúlyos <code>1</code>-gyel), és különböztesd meg a <code>4/4</code>-et és a <code>3/4</code>-et (1. szint), a <code>2/4</code>-et és a <code>6/8</code>-ot (2. szint), valamint a páratlan <code>5/4</code>-et és <code>7/8</code>-ot (3. szint). Alul a <strong>Negyedlüktetés</strong> bármikor megadja az alapmetrumot.</li>\n        <li><strong>Ritmusdiktálás:</strong> 1 ütem beszámolás után megszólal egy ritmus klávén. A 4. szintig ütésről ütésre oldasz meg egy mintát: a negyedektől, nyolcadoktól és szünetektől az offbeateken és triolákon át a tizenhatodokig és szinkópákig. Az 5. szinttől több ütemet hallasz, és mindegyikhez kiválasztod a megfelelő kottaképet. Ebben segít a <strong>Metronóm (1–4)</strong>, az <strong>Ütés még egyszer</strong> vagy az <strong>Ütem még egyszer</strong> és az <strong>automatikus továbblépés</strong>.</li>\n        <li><strong>Lüktetés és visszhang:</strong> koppints a lüktetésre, amíg minden mező be nem telik. Később az ütemet is meghatározod hozzá, vagy két ütemet kopogsz vissza.</li>\n        <li><strong>Ritmus visszakopogása:</strong> hallod a beszámolást és a mintát, majd visszakopogod a ritmust a <strong>kopogófelületen</strong> (vagy a <code>szóközzel</code>). A <strong>Kattanás: be/ki</strong> és a <strong>Lejátszás</strong> segít, a 4. szinten (<em>vakrepülés</em>) a te köröd alatt elhallgat a kattanás.</li>\n        <li><strong>Ritmuskopogás kottából:</strong> itt nincs előzetes lejátszás. A ritmust közvetlenül a kottából olvasod le, és 1 ütem beszámolás után a metronómra kopogod el (4. szint: <em>metronóm nélkül</em>).</li>\n        <li><strong>Idővonal:</strong> a kopogás után minden ütésnél látod, hogy <code>pontos</code>, <code>majdnem</code>, <code>kimaradt</code> vagy <code>fölösleges</code> volt-e.</li>\n        <li><strong>Groove, hangsúlyok és mikroidőzítés:</strong> az 1. szint <em>groove-stílusokat</em> különböztet meg (induló, backbeat, szinkópa, swing, 3 a 2 ellen), a 2. szint a kolomp <em>offbeat-hangsúlyát</em> keresi (<code>1</code>–<code>4+</code>), a 3. szint a <em>mikroidőzítést (±55 ms)</em>, a 4. szint a <em>profi időzítést (±28 ms)</em> gyakoroltatja (túl korán, pontosan „in the pocket” vagy laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tippek a gyakorláshoz és kategóriavizsga</h4>\n        <p>A <strong>kopogófelületen</strong> bekapcsolt <strong>kattanással</strong>, 80–95 BPM-en kezdj, és szükség esetén balra lent kapcsold be az <strong>automatikus továbblépést</strong>. Ha a belső lüktetésed már biztos, tedd próbára magad <strong>vakrepülésben</strong>, <strong>metronóm nélküli lapról kopogásban</strong>, a <strong>Csak hallgatás módban</strong> vagy a <strong>kategóriavizsgában</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Útmutató • Produkció és keverés","title":"Így működik a produkciós és keverési gyakorlat","lead":"Fejleszd a stúdióhallásodat az alapoktól az együttes keverékéig: tiszta szinuszhangok és EQ rózsazajban, valamint sztereókép, EQ-kiemelés és -vágás, hangerőegyensúly, zengésmélység és kompresszió valódi többsávos groove-okon.","sections":"\n      <h3>A gyakorlatok</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Frekvenciák felismerése (szinusz):</strong> hallgass meg egy kiegyenlített szinuszhangot a szubbasszus (<code>63 Hz</code>) és a levegős magasak (<code>12 kHz</code>) között <strong>5 sávban</strong>, <strong>8 oktávsávban</strong> vagy <strong>12 sávban</strong>, és rendeld a helyére. A <strong>„Ref.: 1 kHz”</strong> gombbal bármikor újrakalibrálhatod a füledet.</li>\n        <li><strong>EQ-kiemelés rózsazajban:</strong> <strong>szabad gyakorlásban</strong> a rózsazaj azonnal, folyamatosan indul a kiemelt cél-EQ-val (1. szint: széles EQ, <code>+10 dB / Q 1,6</code>, 2. szint: oktáv-EQ, <code>+8,5 dB / Q 2,6</code>, 3. szint: sebészi, <code>+7 dB / Q 4,2</code>). A felső <strong>Semleges</strong> kártyával vagy a <strong>„Semleges meghallgatása”</strong> gombbal bármikor semleges zajra válthatsz. <strong>Csak hallgatás</strong> módban az alkalmazás előbb röviden <em>semleges zajt</em>, aztán hosszabban az <em>EQ-kiemelést</em> játssza, és rövid gondolkodási idő után magától megmutatja a sávot.</li>\n        <li><strong>Sztereókép és panoráma:</strong> hallgass rövid, többsávos zenekari hangszereléseket (pl. <em>soul-funk, akusztikus pop, jazz-bossa, kamarapop</em>), és keresd meg a kérdezett hangszert bal és jobb között: az <strong>1. szint</strong> <strong>5 zónát</strong> kérdez (<code>L 100%</code>-tól <code>R 100%</code>-ig), a <strong>2. szint</strong> <strong>7 árnyalatra</strong> finomít, a <strong>3. szint</strong> <strong>fokozatmentes szabályzót</strong> használ (<code>±15%</code> tűréssel), a <strong>4. szinten</strong> pedig <strong>3 hangszert egyszerre</strong> helyezel el a színpadon. Az <strong>ismétlés (loop)</strong> magától bekapcsol; a <strong>„L / R próba”</strong> gombbal ellenőrzöd a fejhallgatód oldalait, a megoldás után pedig a <strong>félkör alakú színpad</strong>, valamint a <strong>„Teljes keverék” / „Szóló”</strong> gomb mutatja az egész keveréket.</li>\n        <li><strong>EQ az együttes keverékében (kiemelés és vágás):</strong> hallgass parametrikus EQ-beavatkozásokat közvetlenül az egész együttesen vagy egyetlen sávon – az <strong>5 fő sávtól (+ kiemelés)</strong> a <strong>kiemelésen és vágáson</strong> meg a <strong>7 sávon</strong> át az <strong>egyetlen sávig a keverékben</strong> (élő A/B váltóval a <strong>Semlegeshez</strong> képest és szóló összehasonlítással a megoldás után).</li>\n        <li><strong>Hangerőegyensúly:</strong> becsüld meg egy hangszer jelszintjének eltérését <strong>5 vagy 7 dB-zónában</strong>, vagy a <strong>3. és 4. szinten</strong> egy, illetve két hangszert húzz <strong>élő faderekkel</strong> pontosan a kiegyensúlyozott referenciára (<code>±1,5 dB</code> tűréssel).</li>\n        <li><strong>Zengésmélység és tér:</strong> ismerd fel a keverék harmadik dimenzióját – mennyire közel vagy mélyen áll egy hangszer a térben (<strong>3 vagy 4 mélységi réteg</strong>), különböztesd meg a <strong>termek méretét</strong> (<em>száraz · kis terem · lemez · nagyterem</em>), és a <strong>4. szinten</strong> rendezz el <strong>3 hangszert</strong> elölről hátrafelé a térben.</li>\n        <li><strong>Kompresszió és dinamika:</strong> gyakorold a dinamika meghallását hangossági trükk nélkül (önműködő hangosságkiegyenlítéssel): ismerd fel <strong>A/B összehasonlításban</strong> a kompresszált keveréket, különböztesd meg a <strong>kompresszió erősségét</strong>, az <strong>attack-időt</strong> (<em>gyors / lágy</em> vagy <em>lassú / ütős</em>) és a <strong>dinamikai jelleget</strong> (<em>ütős · lágy · pumpáló</em>) – a megoldás után jelleggörbével és élő gain reduction mérővel.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Fejhallgató, hallásvédelem és vizsga</h4>\n        <p>A <strong>Sztereókép és panoráma</strong> gyakorlathoz zárt vagy nyitott <strong>fejhallgatót</strong> ajánlunk (vagy gondosan beállított stúdiómonitort); az együttes keverékével dolgozó gyakorlatok úgy vannak kalibrálva, hogy útközben, mobileszközön is jól hallhatók maradjanak. Egy −14 dBFS-es védőlimiter, a 2–4 kHz körüli hangosságkiegyenlítés és a lágy átúsztatások megakadályozzák a fárasztó csúcsokat. Sikertelen próbálkozás után segít a <strong>Miért? (megoldással)</strong>, a közvetlen <strong>összehasonlítás a semlegessel</strong>, a sztereóképnél pedig a keresett hangszer finom <strong>kiemelése</strong>. Ha biztos vagy a dolgodban, tedd próbára magad a <strong>kategóriavizsgában</strong> – egészen a stúdiókeverési vizsgákig: <strong>5. szint (EQ és egyensúly)</strong> és <strong>6. szint (tér és dinamika)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Útmutató • Skálák és móduszok","title":"Így működik a skálák és móduszok gyakorlata","lead":"Száraz hangköztáblázatok helyett minden modális hangsort a valódi színében hallasz – ugyanarról az alaphangról vagy transzponálva, kívánságra bekapcsolható, vonósokon kitartott alaphanggal.","sections":"\n      <h3>A gyakorlatok áttekintése</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Módusz / skála felismerése:</strong> a semleges <strong>támaszkvint</strong> (alaphang + kvint, terc nélkül) után megszólal a 8 hangos skála felfelé: az 1. szint a 4 alapmóduszt kérdezi (<code>ión, eol, dór, mixolíd</code>), a 2. szint mind a 7 modális hangsort <code>C</code>-ről, a 3. szint mind a 7-et változó alaphanggal.</li>\n        <li><strong>Karakterhang és hangszín:</strong> a támaszkvint után egy rövid fordulat a karakterhangra irányítja a figyelmet (<code>♯4</code> líd, <code>♭7</code> mixolíd, <code>♮6</code> dór, <code>♭2</code> fríg, illetve a <code>♮7</code> vezetőhang az <strong>összhangzatos mollban</strong>) – külön az 1. szinten (dúr jellegű móduszok), a 2. szinten (moll jellegű móduszok) és a 3. szinten (mind a 7 + összhangzatos moll szabad alaphangokról).</li>\n        <li><strong>Modális kadenciák és akkordinga:</strong> ingázó akkordok (pl. <code>i – IV</code> dór, <code>I – ♭VII</code> mixolíd, <code>I – II</code> líd, <code>i – ♭II</code> fríg), előbb 4 szokásos akkordinga <code>C</code>-ről (1. szint), aztán mind a 6 modális akkordinga transzponálva (2. szint). Az akkordinga itt egy rövid akkordmenet, amely hallhatóvá teszi a módusz színét.</li>\n        <li><strong>Skálák és móduszok játszása:</strong> játszd el a jelzett skálát lépésről lépésre felfelé, a billentyűzeteden vagy a képernyő-billentyűzeten. A dúr és a moll után a modális hangsorok jönnek, majd az összhangzatos és a dallamos moll meg a pentatónia.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kitartott alaphang, támaszkvint és összehasonlítás</h4>\n        <p>A móduszokat eleinte <strong>ugyanarról az alaphangról</strong> hasonlítsd össze (pl. <strong>C-ión</strong> és <strong>C-mixolíd</strong>). A <strong>„Kitartott alaphang: be/ki”</strong> gombbal minden feladat alá folyamatos vonósszőnyeget teríthetsz; a <strong>„Támaszkvint”</strong> gomb (vagy a bal oldali kártya) előhívja a semleges kvintkeretet, tévedés után pedig <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal mindkét móduszt ugyanarról az alaphangról hallod. Az <strong>Ismétlés</strong>, a <strong>Csak hallgatás</strong> és a <strong>kategóriavizsga</strong> is rendelkezésre áll.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Útmutató • Éneklés","title":"Így működik az ének- és hangképző gyakorlat","lead":"Ideális kóruspróbához, magánórához vagy gyakorlás előttre: válassz először egyet az 5 hangterjedelemből (SATB), és indíts el egyet a 7 felépített program közül – az intenzív légzőgyakorlatoktól és a fokozatmentes szirénáktól a skálákig, az arpeggiókig és a kórushangzásig.","sections":"\n      <h3>A 7 program és a 4 szakasz</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 választható program:</strong> időd és célod szerint indítsd el ezek egyikét: <strong>Arpeggio és regisztergyakorlat</strong>, <strong>Skálák (dúr és moll)</strong>, <strong>Légzés és támasz</strong> (4–7–8 ellazulás, Farinelli-légzőlétra 4–10 s, hosszú sziszegő kilégzés 20 s-ig és staccato támaszgyakorlat), <strong>Szirénák és regiszterváltás</strong> (fokozatmentes siklás élő görbével), <strong>Gyors bemelegítés (kb. 3 perc)</strong>, <strong>5 perces teljes beéneklés</strong> vagy <strong>Kóruslégzés és intonáció</strong>.</li>\n        <li><strong>1. szakasz – Légzés és test:</strong> az animált légzőgömb élő másodperc-visszaszámlálással biztosan végigvezet a hasi légzésen, a 4–7–8-on, a Farinelli-fokozáson, a kitartó sziszegésen és a rekeszimpulzusokon.</li>\n        <li><strong>2. szakasz – Rezonancia és szirénák:</strong> szelíd dúdolás / ajakpergetés (<code>mmm / brrr</code>), fokozatmentes <strong>szirénagörbék</strong> (kvint, oktáv, hullámvasút) a simulékony regiszterváltáshoz (passaggio) és sóhajtó ereszkedések nyitják meg lágyan a rezonanciateret.</li>\n        <li><strong>3. és 4. szakasz – Skálák, arpeggiók és kórushangzás:</strong> egész oktávnyi skálák <strong>dúrban, valamint természetes, összhangzatos és dallamos mollban</strong>, továbbá hármashangzat- és oktávarpeggiók lépkednek félhangonként, <strong>középfekvéshez, szopránhoz, althoz, tenorhoz vagy basszushoz</strong> igazítva; ezt magánhangzó-vándorlás (<code>U → O → Á → E → I</code>) és rétegenként felépülő SATB záróakkord követi.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Élő vezérlés és klaviatúra</h4>\n        <p>A felső chipekkel bármikor válthatsz a <strong>hangterjedelem (SATB)</strong>, a <strong>hangzás</strong> (zongora, zongora + énekhang vagy énekhang) és a <strong>tempó</strong> között; a <strong>szakaszgombokkal</strong> célzottan ugorhatsz az egyes részekhez. Alul minden gyakorlat közvetlenül igazítható a <strong>„−1 / +1 félhang”</strong> és az <strong>„Újra”</strong> gombbal – vagy az <strong>élő klaviatúrán</strong> magad is megszólaltathatsz egyes referenciahangokat.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Útmutató • Kotta és kottaolvasás","title":"Így működik a kottaolvasó gyakorlat","lead":"Olvass hangokat, hangközöket és akkordokat különböző kulcsokban, építs ilyeneket te magad, és írd le hallás után, amit hallasz.","sections":"\n      <h3>Kottaolvasás</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Egyes hangok:</strong> <strong>violin-</strong>, <strong>basszus-</strong>, <strong>alt-</strong> és <strong>tenorkulcsban</strong>, a <strong>Minden kulcs vegyesen</strong> szinten (3 hangonként vált, kis kulcsjelzéssel), valamint a kétsoros <strong>zongorakottában</strong> (violin- és basszuskulcs együtt) bal oldalt világít az aktuális célhang. Alul, a klaviatúrán koppintasz rá – találat után a sor simán továbblép.</li>\n        <li><strong>Akkordolvasás:</strong> egymásra épített hármashangzatok és szeptimakkordok jelennek meg közvetlenül a vonalrendszerben. Egyes billentyűk helyett alul <strong>akkordjeles csempék</strong> közül választasz (pl. <code>E, Em, E7, Esus4</code>): 1. szint violinkulcsban, 2. szint basszuskulcsban, 3. szint fordításokkal mindkét kulcsban, 4. szint minden típussal és szeptimakkorddal.</li>\n        <li><strong>Hangközök olvasása:</strong> dallami formában a hangok egymás mellett, harmonikus formában egymás fölött állnak. Mindkét hangot számold bele. A 3. szinttől a minőség is számít. Véletlen módban nyolc hangpár után vált a hangnem.</li>\n        <li><strong>Lapról olvasás hangnemekben:</strong> olvass egész frázisokat a sor elején álló előjegyzéssel.</li>\n        <li><strong>Éneklés lapról:</strong> meghallgatod a kezdőhangot, és a saját tempódban elénekled a hangokat. A mikrofon a hangmagasságokat ellenőrzi.</li>\n        <li><strong>Tévedés és kihagyás:</strong> a téves billentyűt vagy csempét hibásnak jelöljük, és a sor megáll, hogy nyugodtan ellenőrizhesd a helyet, a kulcsot vagy a fordítást. A <strong>Kihagyás</strong> gombbal látod a megoldást, és továbblépsz.</li>\n      </ul>\n\n      <h3>Te magad építed</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hangközök építése:</strong> koppintsd a második hangot a vonalrendszerbe, válaszd ki a módosítójelét, és ellenőrizd.</li>\n        <li><strong>Akkordok építése:</strong> tedd a hiányzó hangokat szűk fekvésben a basszus fölé. Módosításhoz alul válassz ki egy hangot.</li>\n        <li><strong>Skálák építése:</strong> a nyolc hang már ott van. Tedd ki a hiányzó kereszteket és béket, és hallgasd meg a skáládat, mielőtt ellenőrzöd.</li>\n      </ul>\n\n      <h3>Diktálások</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hiányos dallam:</strong> hallgasd meg az egész dallamot, válassz egy üres helyet, és koppintsd a hangmagasságot a vonalrendszerbe. A ritmus adott.</li>\n        <li><strong>Ritmus lejegyzése:</strong> írj le szabadon minden ütemet a ritmussorba, hangértékekkel, szünetekkel, pontozással, átkötésekkel és triolákkal.</li>\n        <li><strong>Dallamdiktálás (szabadon):</strong> válaszd ki a hangértéket, és koppintsd a hangmagasságot a vonalrendszerbe. Itt a ritmust és a hangokat is te írod.</li>\n        <li><strong>Kétszólamú diktálás:</strong> két szólam szól együtt. Kezdetben az egyiket jegyzed le, később mindkettőt.</li>\n      </ul>\n\n      <h3>Zeneelmélet és tabulatúra</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hangnem meghatározása:</strong> olvasd le a hangnemet az előjegyzésről. Ugyanaz az előjegyzés dúrt és mollt is jelenthet.</li>\n        <li><strong>Skála felismerése:</strong> a félhanglépések elárulják a típust.</li>\n        <li><strong>Ütemfajta leolvasása:</strong> minden kapocs egy ütést jelöl. Így ismered fel például a két félkottányi ütést a 2/2-es ütemben (alla breve) és a négy negyedet a 4/4-es ütemben.</li>\n        <li><strong>Jelek és előadói utasítások:</strong> dinamika, tempó, artikuláció, díszítések és sorrendi jelek, mint a <strong>segno</strong> és a <strong>coda</strong>. A Tudástárban utánanézhetsz: az <strong>Előadási jelek és szimbólumok</strong> hangzó példákat is tartalmaz.</li>\n        <li><strong>Tabulatúra:</strong> olvass számokat és akkordokat gitárra és basszusgitárra, helyezz el fogásokat, és írj le frázisokat hallás után. Ezekhez külön útmutatók vannak.</li>\n      </ul>\n\n      <h3>Nehézségi szintek és előjegyzés</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Egyes hangok:</strong> 1. szint (5 vonal és 4 vonalköz), 2. szint (<code>±2 pótvonal</code>), 3. szint (<code>±3 pótvonal</code>) és 4. szint módosítójelekkel (<code>♯</code>/<code>♭</code>, illetve <code>♮</code> feloldójel bekapcsolt hangnemnél) – magyar (<code>H / B / Fisz</code>) vagy nemzetközi írásmóddal (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Előjegyzés (1–6 ♯/♭):</strong> a választóoldal tetején vagy közben, a feladat fejlécében lévő <strong>Hangnem</strong> gombbal választhatsz egyes hangnemeket vagy váltakozó csoportokat (könnyű, közepes, mind a 12). Az előjegyzés a sor elején áll, mint egy valódi kottafüzetben.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Hangvezérlés, Csak hallgatás és vizsga</h4>\n        <p>A beviteli mező fölött a <strong>Hang: be/ki</strong> némítja a megszólalást, ha teljesen hangtalanul szeretnél lapról olvasni. Alul a <strong>▶ Hang meghallgatása</strong>, illetve a <strong>▶ Akkord meghallgatása</strong> választható hallási segítségként megszólaltatja a bal oldali célt – a <strong>kategóriavizsgában</strong> a gomb <strong>▶ Támaszhanggá</strong> alakul (<code>g'</code> / <code>f</code> / <code>c'</code>), hogy ne árulja el a megoldást. Jobbra a <strong>Csak hallgatás</strong> indítja el az önműködő olvasást választható <strong>tempóval</strong> (<em>nagyon lassútól</em> <em>nagyon gyorsig</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Útmutató • Tabulatúra","title":"Így működik a „Tabok olvasása”","lead":"A tab megmutatja, hol kell lefognod. Itt megtanulod megnevezni hozzá a húrt és a hangot.","sections":"\n      <h3>Így zajlik egy kör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Nézd meg az első számot:</strong> mindig az első, erős szám a kérdés. A mögötte álló halvány számok jönnek utána.</li>\n        <li><strong>2. Válaszolj:</strong> az 1. szinten a húrra koppintasz, a 2. szinttől a hangra a klaviatúrán. Az oktáv nem számít.</li>\n        <li><strong>3. Hallgasd meg:</strong> a helyes válasz után megszólal a hang, és a sor továbblép. A <strong>Hang meghallgatása</strong> gombbal már előbb is hallhatod.</li>\n        <li><strong>4. Hiba:</strong> a feladatmező megmutatja, hogyan számolsz el a megoldásig. Ugyanaz a hely később még egyszer előkerül.</li>\n      </ul>\n\n      <h3>A négy szint</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>1. szint, vonal és húr:</strong> felül van a magas e-húr, alul a mély E-húr. Az 1. húr a legmagasabb.</li>\n        <li data-tab-instrument=\"bass\"><strong>1. szint, vonal és húr:</strong> felül van a magas G-húr, alul a mély E-húr. Az 1. húr a legmagasabb.</li>\n        <li><strong>2. szint, hangok a 3. bundig:</strong> számolj az üres húrtól felfelé, minden bund egy félhang.</li>\n        <li><strong>3. szint, első fekvés ♯ és ♭ jelekkel:</strong> most a 4. bundig minden hang hozzájön.</li>\n        <li data-tab-instrument=\"guitar\"><strong>4. szint, 5–12. bund:</strong> az 5. bund úgy szól, mint a következő magasabb üres húr, a G-húron már a 4. bund. A 12. bundnál elölről kezdődik a húr neve.</li>\n        <li data-tab-instrument=\"bass\"><strong>4. szint, 5–12. bund:</strong> az 5. bund úgy szól, mint a következő magasabb üres húr. A 12. bundnál elölről kezdődik a húr neve.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Gyakorlás hang nélkül</h4>\n        <p>A válaszok fölötti <strong>Hang: be/ki</strong> gombbal kikapcsolod a válasz utáni hangot. A <strong>Csak hallgatás</strong> egymás után lejátssza a számokat, és megmondja a megoldást.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Útmutató • Tabulatúra","title":"Így működik a „Tab hallás után”","lead":"Hallasz egy rövid frázist, és megnézed, melyik tab illik hozzá. Így az internetes taboknál is észreveszed, ha egy szám nem stimmel.","sections":"\n      <h3>Így zajlik egy kör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Hallgasd meg:</strong> koppints a <strong>Lejátszás</strong> gombra. Mindhárom tab ugyanazon a helyen kezdődik. A <strong>Kezdőhang</strong> csak az első hangot játssza, a <strong>Frázis</strong> az egészet még egyszer.</li>\n        <li><strong>2. Hasonlítsd össze:</strong> keresd meg azokat a helyeket, ahol a tabok különböznek, és pontosan oda figyelj.</li>\n        <li><strong>3. Válaszolj:</strong> koppints a megfelelő tabra. Utána a frázis még egyszer megszólal, és a jelölés vele halad. Egy koppintással azonnal továbbléphetsz.</li>\n        <li><strong>4. Hiba:</strong> az eltérő számot bekeretezzük. <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal összehasonlíthatod a kettőt. Ugyanaz a frázis később még egyszer előkerül.</li>\n      </ul>\n\n      <h3>A négy szint</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint, fel vagy le:</strong> három vagy négy hang. Az a döntő, hol emelkedik és hol ereszkedik a dallam.</li>\n        <li><strong>2. szint, bundra pontosan:</strong> öt hang. Egy szám egy-két bunddal mellé van, vagy két hang felcserélődött.</li>\n        <li><strong>3. szint, riffek ritmussal:</strong> egy ütem négy halk beszámoló ütéssel. A szárak és a gerendák mutatják, melyik hangok rövidek.</li>\n        <li><strong>4. szint, hibakeresés:</strong> most csak egy tab van, és egy szám hibás benne. Találd meg a hangot, amelyik másként szól. Az első mindig helyes. Hiba után összehasonlítod az <strong>Ahogy a tabban áll</strong> és az <strong>Ahogy szólt</strong> változatot.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Túl gyors?</h4>\n        <p>Vedd lassabbra a tempót. A dúdolás is segít: aki elénekel egy hangot, könnyebben észreveszi, magasabb vagy mélyebb-e a következő.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>A mély hangok jobb hallása</h4>\n        <p>Lehetőleg használj fejhallgatót. A telefon hangszórójából a mély basszushangok csak halkan jönnek.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Útmutató • Tabulatúra","title":"Így működnek a „Játékjelek”","lead":"A számok megmondják, hol fogj le. A jelek megmondják, hogyan szólaltasd meg a hangot. Itt mindkét formájukat megtanulod: a nyomtatottat és azt, ahogy az internetes tabokban állnak.","sections":"\n      <h3>Így zajlik egy kör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Olvasd el:</strong> hol egy jelet látsz, és a jelentését keresed, hol fordítva. A <strong>Tipp</strong> gomb segítséget ad.</li>\n        <li><strong>2. Válaszolj:</strong> utána a jel neve megjelenik a feladatmezőben, és hallod, hogyan szól. Előbb mindkettő elárulná a megoldást.</li>\n        <li><strong>3. Hiba:</strong> megtudod, melyik jelhez tartozik a választásod, és újra megpróbálhatod. Később mindkettő visszatér.</li>\n      </ul>\n\n      <h3>1. szint: alapjelek</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Üres húr</strong> <code>0</code>: megszólaltatod a húrt lefogás nélkül.</li>\n        <li><strong>Tompított hang</strong> <code>x</code>: a fogó kéz csak érinti a húrt. Kattan, tiszta hang nélkül.</li>\n        <li><strong>Számok egymás fölött:</strong> minden hangot egyszerre pengetsz meg.</li>\n        <li><strong>Ráütés (hammer-on)</strong> <code>5h7</code>: csak az első hangot pengeted meg. A másodikhoz egy fogó ujj rácsap a húrra.</li>\n        <li><strong>Visszapengetés (pull-off)</strong> <code>7p5</code>: elhúzod az ujjad, és a mélyebb hang szól.</li>\n        <li><strong>Csúszás (slide)</strong> <code>5/7</code> és <code>7&#92;5</code>: az ujj a húron a következő számra csúszik, felfelé vagy lefelé.</li>\n        <li><strong>Nyújtás (bend)</strong> <code>7b8</code>: oldalra húzod a húrt, amíg a hang meg nem emelkedik.</li>\n        <li><strong>Vibrató</strong> <code>7~</code>: a fogó ujj enyhén mozgatja a húrt, a hang remeg.</li>\n      </ul>\n\n      <h3>2. szint: további jelek</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Félhangos nyújtás</strong> <code>7b8</code>: a nyílon ½ áll. Egy félhanggal húzod feljebb, annyival, mint egy bund.</li>\n        <li><strong>Egészhangos nyújtás</strong> <code>7b9</code>: a nyílon „full” áll. Egy egészhanggal húzod feljebb, annyival, mint két bund.</li>\n        <li><strong>Nyújtás és visszaengedés</strong> <code>7b9r7</code>: felhúzod, aztán visszaengeded a húrt.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: a kézél a húrlábnál lazán a húrokon fekszik. A hang rövid és tompa. A szaggatott vonal mutatja, meddig tart.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: a hangok tovább szólnak és átfedik egymást.</li>\n        <li><strong>Üveghang</strong> <code>&lt;12&gt;</code>: pontosan a bundpálca fölött érinted meg a húrt, és nem nyomod le. A hang világos, mint egy harang.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: a pengető kéz egyik ujja a bundra csap.</li>\n        <li><strong>Trilla</strong> <code>5tr7</code>: gyorsan váltogatsz két hang között.</li>\n        <li><strong>Lefelé pengetés</strong> <code>d</code>: lefelé, a föld felé pengetsz. Nyomtatásban a jel szögletes és alul nyitott.</li>\n        <li><strong>Felfelé pengetés</strong> <code>u</code>: felfelé pengetsz. Nyomtatásban a jel olyan, mint egy V.</li>\n        <li><strong>Szám zárójelben</strong> <code>(5)</code>: a hang csak tovább szól, vagy halkan játszod. Hogy melyik érvényes, az a jelmagyarázatban áll.</li>\n      </ul>\n\n      <h3>3. szint: hallás után</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Hallgatás:</strong> minden válasz ugyanazon a bundon kezdődik. Figyelj jól, és válaszd ki a megfelelő jelet.</li>\n        <li><strong>Felfelé:</strong> ráütésnél a második hang pengetés nélkül ugrik fel, csúszásnál bundról bundra siklik, nyújtásnál fokozatok nélkül emelkedik.</li>\n        <li><strong>Lefelé:</strong> hallasz egy második pengetést? Akkor két külön megszólaltatásról van szó. Visszapengetésnél a hang közvetlenül leugrik. Csúszásnál röviden hallod a közbülső bundot is.</li>\n        <li><strong>Egyetlen hang:</strong> mozdulatlan marad, remeg, vagy egy-két bundnyit emelkedik?</li>\n        <li><strong>Összehasonlítás:</strong> hiba után <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal mindkét hangzást lejátszhatod.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Nincs kötelező szabvány</h4>\n        <p>A tabok nem egységesek. Ugyanaz a jel másként is kinézhet, vagy mást is jelenthet. Az elején vagy a végén gyakran van jelmagyarázat, és az érvényes.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Útmutató • Tabulatúra","title":"Így működnek az „Akkordok a tabban”","lead":"A tabban az akkord egy számkép. Itt megtanulod, hogy ezt a képet egyetlen pillantással felismerd, ne számonként olvasd.","sections":"\n      <h3>Így zajlik egy kör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Nézd meg:</strong> az egymás fölötti számokat együtt, az egymás mellettieket egymás után pengeted. Ahol a vonalon nincs szám, az a húr nem szól.</li>\n        <li><strong>2. Hallgasd meg, ha szeretnéd:</strong> az <strong>Akkord meghallgatása</strong> lejátssza a fogást. Így azt is hallod, dúrnak vagy mollnak hangzik-e.</li>\n        <li><strong>3. Válaszolj:</strong> koppints a megfelelő névre. Utána a feladatmező megnevezi a fogás hangjait.</li>\n        <li><strong>4. Hiba:</strong> a feladatmező megmondja, miről ismernéd fel a választott akkordot. <strong>A te választásod</strong> és a <strong>Keresett</strong> gombbal hangzásban is összehasonlíthatod a kettőt.</li>\n      </ul>\n\n      <h3>A négy szint</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint, nyitott fogások:</strong> nyolc fogás üres húrokkal, előbb együtt, aztán hangonként.</li>\n        <li><strong>2. szint, szeptimakkordok:</strong> nyolc nyitott fogás szeptimmel. Ez feszültséget visz a hangzásba.</li>\n        <li><strong>3. szint, felbontva:</strong> az 1. és 2. szint fogásai pengetésmintaként. Rakd össze fejben a számokat újra egyetlen fogássá.</li>\n        <li><strong>4. szint, barré és power chordok:</strong> itt eltolhatod a formát, és a név vele vándorol. A power chordban csak alaphang és kvint van, ezért se nem dúr, se nem moll.</li>\n      </ul>\n\n      <h3>Erre érdemes figyelned</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>A legalsó szám:</strong> ebben a gyakorlatban minden fogás legmélyebb hangja az alaphang.</li>\n        <li><strong>Ugyanazok a számok, más húrok:</strong> az E-dúr és az a-moll számképe csaknem azonos. Az a-mollnál egy vonallal feljebb van.</li>\n        <li><strong>Dúr vagy moll:</strong> a különbség egyetlen szám, egyetlen bundnyi eltéréssel.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Egy akkord, sok fogás</h4>\n        <p>Minden akkordot több helyen is le lehet fogni. Az 1–3. szinten mindig ugyanazt a fogást látod, a 4. szinten néhány akkordot két helyen is. Továbbiakat az „Eszközök” között, a fogólapon találsz.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Útmutató • Tabulatúra","title":"Így működik a „Fogások elhelyezése”","lead":"Itt te rakod le az ujjakat: elolvasol egy hangot vagy akkordot, és a fogólapon a húrra és a bundra koppintasz.","sections":"\n      <h3>Így zajlik egy kör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Olvasd el:</strong> a feladatmező megnevez egy hangot vagy akkordot. A fogólap úgy fekszik, mint a tabban, a magas húr felül van.</li>\n        <li><strong>2. Helyezd el:</strong> koppints a húrra és a bundra. Minden hang megszólal. Akkordoknál a második koppintás <strong>X</strong>-et csinál a hangból: ezt a húrt nem játszod. A harmadik koppintás újra kiüríti a mezőt. Ha ugyanazon a húron másik bundra koppintasz, az ujj oda kerül.</li>\n        <li><strong>3. Értékelés:</strong> az egyes hangok azonnal számítanak. Akkordoknál akkor koppints az <strong>Ellenőrzés</strong> gombra, amikor kész a fogásod.</li>\n        <li><strong>4. Hiba:</strong> csak azt jelöljük meg, ami nem illik. A <strong>Keresett</strong> gombbal meghallgatod, hogyan kell szólnia az akkordnak. A <strong>Tovább</strong> gombbal felfeded a megoldást.</li>\n      </ul>\n\n      <h3>Az öt szint</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint, egy hang:</strong> törzshangok a 4. bundig. Egy helyes hely elég, a gyűrűk utána megmutatják a többit.</li>\n        <li><strong>2. szint, minden hely:</strong> mind a tizenkét hang, részletekben a 12. bundig. Itt minden helyet megkeresel, ahol a hang megtalálható.</li>\n        <li><strong>3. szint, nyitott fogások:</strong> nyolc akkord üres húrokkal.</li>\n        <li><strong>4. szint, szeptimakkordok:</strong> nyolc nyitott fogás szeptimmel.</li>\n        <li><strong>5. szint, barré és power chordok:</strong> eltolható formák a 9. bundig, üres húrok nélkül.</li>\n      </ul>\n      <p>Az 1. és a 2. szint basszusgitárra is elérhető, az akkordszintek csak gitárra.</p>\n\n      <h3>Mikor számít helyesnek egy fogás</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Csak akkordhangok:</strong> egyetlen hang sem tartozik máshová, és egy sem hiányzik. Szeptimakkordoknál a kvint hiányozhat, mint a szokásos C7-ben.</li>\n        <li><strong>Alaphang alul:</strong> a legmélyebb hang az alaphang.</li>\n        <li><strong>Eljátszható:</strong> négy ujj elegendő hozzá. Nem kell a legismertebb fogásnak lennie, és gyakran három húr is elég.</li>\n        <li><strong>Néma húrok:</strong> az X-szel jelölt és az érintetlen húr egyformán számít, egyik sem szól. Az X segít a gondolkodásban, de nem kötelező. A megszólaló üres húron 0 áll.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Billentyűzettel</h4>\n        <p>A nyílbillentyűkkel mozogsz a fogólapon, az Enter vagy a szóköz a mezőre koppint, a Delete kiüríti a húrt. Ha be vannak kapcsolva a gyorsbillentyűk, egy számjegy közvetlenül beállítja a bundot az aktuális húron.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Útmutató • Tabulatúra","title":"Így működik a „Tabdiktálás”","lead":"Hallasz egy rövid frázist, és hangról hangra leírod tabként. Így azt gyakorlod, amire a saját dalaid hallás utáni leírásához szükséged van.","sections":"\n      <h3>Így zajlik egy kör</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Hallgasd meg:</strong> a frázis azonnal megszólal. A <strong>Frázis meghallgatása</strong> gombbal annyiszor hallgathatod, ahányszor szeretnéd. Egy jelölés halad végig a tabon, és mutatja, éppen melyik hang szól.</li>\n        <li><strong>2. Írd le:</strong> koppints a fogólapon a húrra és a bundra. A hang megszólal, a száma a tab megjelölt helyére kerül, és jön a következő hely.</li>\n        <li><strong>3. Hasonlítsd össze:</strong> <strong>Az én tabom</strong> lejátssza, amit eddig leírtál. Koppints a tab egyik helyére, hogy meghallgasd és módosítsd. A törlés gomb újra kivesz egy hangot.</li>\n        <li><strong>4. Ellenőrizd:</strong> csak az <strong>Ellenőrzés</strong> gombbal értékelünk. Ami helyes, pipát kap, és a helyén marad. Az első hibás hangról megtudod, túl magas vagy túl mély-e.</li>\n      </ul>\n      <p>A <strong>Tovább</strong> gombbal felfeded a feladat megoldását, és látod az egész tabot.</p>\n\n      <h3>A négy szint</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. szint, rövid frázis:</strong> három vagy négy hang. Az első már a helyén van.</li>\n        <li><strong>2. szint, öt hang:</strong> kis dallamok. Az első hang már a helyén van.</li>\n        <li><strong>3. szint, riffek:</strong> egy ütem. A ritmus a vonalak alatt áll, te a hangokat keresed. Négy halk negyed számol be.</li>\n        <li><strong>4. szint, kezdőhang nélkül:</strong> dallamok és riffek, amelyeknek az első hangját is te találod meg.</li>\n      </ul>\n\n      <h3>Mikor számít helyesnek egy hang</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>A hangzás dönt:</strong> sok hang több húron is megtalálható. Minden hely helyes, amelyik ugyanolyan magasan szól.</li>\n        <li><strong>A részlet segít:</strong> a frázis minden hangja abban az öt bundban van, amelyet látsz.</li>\n        <li><strong>Az első próbálkozás számít:</strong> utána nyugodtan javíthatsz.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Basszusgitárhoz</h4>\n        <p>Lehetőleg használj fejhallgatót. A telefon hangszórójából a mély basszushangok csak halkan jönnek.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Billentyűzettel</h4>\n        <p>A nyílbillentyűkkel mozogsz a fogólapon, az Enter vagy a szóköz leírja a hangot, a Delete törli. Ha be vannak kapcsolva a gyorsbillentyűk, egy számjegy közvetlenül beírja a bundot az aktuális húron.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_HU = [{"category":"drumset","tag":"Dob • Mély alap","tagClass":"tag-peach","name":"Nagydob (lábdob)","role":"Súlypont és nyomás (mély frekvencia, ~50–120 Hz)","earTip":"Mély, száraz mellkasi lökés a súlyos ütéseken – a basszussal együtt adja az alapot.","desc":"A dobfelszerelés legnagyobb dobját lábpedállal ütik. Lehorgonyozza a súlyos ütéseket (gyakran az 1-et és a 3-at, vagy folyamatos négynegyedes lüktetésként a dance és house zenében), és a basszussal együtt adja az alapot.","rhythmKey":"inst-kick","btnLabel":"Lábdobalap meghallgatása"},{"category":"drumset","tag":"Dob • Backbeat","tagClass":"tag-peach","name":"Pergődob","role":"Tiszta hangsúly a 2. és a 4. ütésen","earTip":"Rövid, ostorszerű csattanás a hangkép közepén – szinte minden pop- és rockütemnek ez ad tartást.","desc":"Az alsó bőr alatt feszített fém sodronyok futnak. Ütéskor ezek keltik az éles, ropogós zizegést – ideális a pop/rock backbeathez, a halk ghost note-okhoz és a gyors pergetéshez.","rhythmKey":"inst-snare","btnLabel":"Pergőütés és pergetés meghallgatása"},{"category":"drumset","tag":"Dob • Cintányérok","tagClass":"tag-peach","name":"Lábcin és cintányérok (ride / crash)","role":"A legfinomabb osztás és a formai részek","earTip":"Ezüstös, világos sziszegés a hangkép tetején – zárva rövid és pontos, nyitva zúgó és széles.","desc":"Két, pedállal összezárt cintányér (lábcin) számolja a folyamatos nyolcadokat vagy tizenhatodokat. A rugalmas jazzlüktetést gyakran egy nagy ride cintányér viszi, a crash pedig drámaian bevezeti az új refrént.","rhythmKey":"inst-hat","btnLabel":"Lábcinlüktetés meghallgatása"},{"category":"drumset","tag":"Dob • Dallamos fillek","tagClass":"tag-peach","name":"Tamok (függő- és állótam)","role":"Átvezetések, fillek és pergetések","earTip":"Kerek, üreges dobütések zizegés nélkül, amelyek lépcsőzetesen ereszkednek magasról mélyre.","desc":"Több, különböző méretű és hangolású dob sodrony nélkül. Meleg, dallamos ereszkedést adnak magasról mélyre a refrén előtti átvezetésekhez.","rhythmKey":"inst-toms","btnLabel":"Tamfill meghallgatása"},{"category":"world","tag":"Kézi ütőhangszerek • Mindenes","tagClass":"tag-lilac","name":"Cajón (ládadob)","role":"Hordozható minidob akusztikus fellépésekhez","earTip":"Meleg, fás basszusdobbanás (középen) és száraz, fás, pergőszerű csattanás (felső perem) váltakozása.","desc":"Perui eredetű faláda, amelyen ülve játszanak: középen megütve mély basszusnyomás szól, mint a lábdobnál; a felső peremnél beépített húrok vagy sodronyok zizegnek, mint a pergőnél.","rhythmKey":"inst-cajon","btnLabel":"Cajón-groove meghallgatása"},{"category":"world","tag":"Kézi ütőhangszerek • Latin és pop","tagClass":"tag-lilac","name":"Conga és bongó","role":"Gördülő groove-ok és díszítések","earTip":"Meleg, jól felismerhető hangmagasságpárok tenyérrel – gördülő és természetes, nem fémes.","desc":"Magas, párban játszott kézidobok az afrokubai zenéből. A congák meleg, éneklő tumbao-mintákat adnak; a kisebb bongók éles, magas hangsúlyokat tesznek föléjük.","rhythmKey":"inst-conga","btnLabel":"Conga-tumbao meghallgatása"},{"category":"world","tag":"Kézi ütőhangszerek és zenekar","tagClass":"tag-lilac","name":"Djembe, darbuka és üstdob (timpani)","role":"Dinamika a suttogástól a zenekari mennydörgésig","earTip":"Ostorszerű magasak telt, mély dobbanás mellett; az üstdobnál egyértelmű zenei hangmagasságot is hallasz.","desc":"A kehely alakú dobok, mint a nyugat-afrikai djembe, rendkívül mély basszusütéseket kapcsolnak össze ostorszerű csattanásokkal. A szimfonikus zenekarban a hangolható üstdobok a ritmikus ütéseknek tiszta zenei hangmagasságot is adnak.","rhythmKey":"inst-djembe-timpani","btnLabel":"Djembe és üstdob meghallgatása"},{"category":"world","tag":"Dallamütők • Dallam és ritmus","tagClass":"tag-lilac","name":"Marimba, xilofon, vibrafon és harangjáték","role":"Ritmus teljes dallammal és akkordokkal","earTip":"A marimba melegen fás és rövid; a vibrafon fémesen lágyan csillog, lebegő motoros tremolóval.","desc":"Zongorabillentyűzet módjára elrendezett fa- vagy fémlapok, alattuk többnyire rezonátorcsövekkel (a harangjátéknak nincs rá szüksége). A <strong>marimba</strong> (mély, meleg) és a <strong>xilofon</strong> (világos, száraz) keményfából, a <strong>vibrafon</strong> (zengetőpedállal és motoros tremolóval, a jazz kedveltje) és a <strong>harangjáték</strong> fémből készül.","demos":[{"label":"Marimba (fás arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (jazzcsillogás)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Ütemadó • Fa","tagClass":"tag-sage","name":"Claves (klávé) és fatömb","role":"Átható iránytűkattanás","earTip":"Rendkívül száraz, magas fakattanás utózengés nélkül, amely a hangos fúvósokon is átvág.","desc":"Két száraz keményfa pálca, amelyeket egymáshoz ütnek. Apró mérete ellenére világos kattanása minden big banden átvág – a salsában és a latin zenében a híres 3–2-es son clave az egész dal gerince.","rhythmKey":"inst-clave","btnLabel":"3–2-es son clave meghallgatása"},{"category":"small","tag":"Kis ütőhangszerek • Folyamat","tagClass":"tag-sage","name":"Shaker, rumbatök és csörgődob","role":"Mozgás, tempó és szőnyegérzet","earTip":"Egyenletes, finom szemcsés zizegés a magas frekvenciákon – könnyedén mozgásban tartja a lüktetést.","desc":"A homokkal vagy magvakkal töltött shaker és a keretében csörgőket hordó csörgődob folyamatos tizenhatodhullámokat kelt. Mindkettő kitölti a lábdob és a pergő közötti réseket, és a lassú daraboknak is azonnal előrehajtó lendületet ad.","rhythmKey":"inst-shaker","btnLabel":"Shakerszőnyeg meghallgatása"},{"category":"small","tag":"Kis ütőhangszerek • Fém","tagClass":"tag-sage","name":"Kolomp, agogó és triangulum","role":"Jellegzetes offbeatek és fénypontok","earTip":"Világos, enyhén tompított fémütés markáns egyéni hanggal – azonnal kihallható.","desc":"Világos fémhangszerek nagy átütőerővel – híresek funk-, diszkó- és latinriffekből vagy az agogóharangok kéthangú kérdés-felelet játékából.","rhythmKey":"inst-cowbell","btnLabel":"Kolompriff meghallgatása"},{"category":"small","tag":"Vigyázat, könnyű összekeverni!","tagClass":"tag-sage","name":"Basszusgitár, nagybőgő és ritmusgitár","role":"Híd a ritmus és a harmónia között","earTip":"A mély basszushangok pontosan a lábdobra kattannak rá, a rövid gitárakkordok pedig a 2. és a 4. ütésen második pergőként hatnak.","desc":"Ritmus nem csak dobokon születik! A basszus és a lábdob szinte minden együttesben összeforrott egység, a ritmusszekció szíve, a gitáron vagy clavineten ropogósan letompított akkordok pedig gyakran hangmagassággal rendelkező ütőhangszerként hatnak.","ensembleKey":"ens-rhythm-section","btnLabel":"Ritmusszekció meghallgatása együtt"}];
const INSTRUMENT_MODULES_DATA_HU = {"strings":{"title":"Vonós hangszerek","subtitle":"A vonó akusztikája, zenekari család, hangterjedelmek és játéktechnikák","intro":{"tag":"Fizika és felépítés","tagClass":"tag-peach","chip":"Helmholtz-rezgés","heading":"Hogyan születik a vonóshangzás?","body":"A lószőrből készült vonót <em>gyantával</em> (kolofóniummal) kenik be. Vonózáskor ettől apró tapadás–csúszás ciklus jön létre: a vonó egy pillanatra magával húzza a húrt, az visszacsúszik, aztán a vonó újra elkapja – másodpercenként több százszor. A fából készült <em>húrláb</em> (a vonósoknál egyszerűen „láb”) átadja ezt a rezgést az üreges hangszertest lucfenyő tetejének, a belsejében pedig a lélek és a gerenda gondoskodik a jellegzetes hangzásról. Mivel a hegedűn, a brácsán, a csellón és a nagybőgőn nincsenek bundok, teljesen fokozatmentesen és tisztán lehet rajtuk intonálni."},"items":[{"name":"Hegedű","tag":"A vonósok szopránja","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvintek: g – d¹ – a¹ – e²","role":"Fődallam, ragyogás és virtuozitás","earTip":"Sugárzó, éneklő és fürge a legmagasabb vonósfekvésben; a gyors futamok pehelykönnyen szólalnak meg.","desc":"A család legmagasabb és legmozgékonyabb tagja. A szimfonikus zenekarban első hegedűre (gyakran dallamvivő, magas fekvésben) és második hegedűre (második szólam, harmóniai közép) oszlik. Kis súlya miatt a gyors futamok villámgyorsan megszólalnak rajta.","demos":[{"label":"Hegedű vonóval (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Hegedű pengetve (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Brácsa (mélyhegedű)","tag":"A vonósok altja","tagClass":"tag-sage","range":"c – e³","tuning":"Kvintek: c – g – d¹ – a¹","role":"Harmóniai szív és sötét ellendallam","earTip":"Lágyabb, bársonyosabb és kissé fátyolosabb, melankolikusabb a hegedűnél – meleg összekötő kapocs a középső fekvésben.","desc":"Egy kvinttel mélyebbre hangolják, mint a hegedűt, és hagyományosan <em>altkulcsban</em> írják. A teste valójában kicsit kisebb annál, ami mély hangjaihoz akusztikailag ideális volna – éppen ettől lesz enyhén fátyolos, bársonyos, melankolikusan meleg a brácsa hangja.","demos":[{"label":"Brácsa (bársonyos legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Cselló (gordonka)","tag":"Tenor és bariton","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvintek: C – G – d – a","role":"Meleg alap és éneklő szólódallamok","earTip":"Meglepően közel áll az emberi énekhanghoz – mélyen zengő és érdes, magasan meleg és szenvedélyes.","desc":"Pontosan egy oktávval mélyebben szól, mint a brácsa, és rendkívül közel áll az emberi hang terjedelméhez. Basszusként zengő teltséget ad, a legfelső A-húron szenvedélyes, szinte tenor-baritonos szólódallamokat énekel.","demos":[{"label":"Csellókantiléna (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Nagybőgő","tag":"A mélység alapja","tagClass":"tag-peach","range":"E₁ (ill. C₁) – g¹ (hangzó)","tuning":"Kvartok: E₁ – A₁ – D – G","role":"A zenekar alapja és walking bass a jazzben","earTip":"Mély, földes morajlás vonóval, vagy kerek, fás lüktetés a pengetett walking bassben.","desc":"A bal kéz nagy távolságai miatt többnyire kvintek helyett <em>kvartokban</em> hangolják, és <strong>egy oktávval mélyebben</strong> szól az írottnál. Míg a zenekarban többnyire vonóval, mély alaphangokkal tartja a hangzást, a jazzben és az akusztikus popban a pengetett pizzicato (walking bass) uralkodik.","demos":[{"label":"Nagybőgő arco (zenekar)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazzes walking bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardangerhegedű és elektromos hegedű","tag":"Historikus, népzenei és elektromos","tagClass":"tag-sage","range":"A₁ – a⁴ (építésmódtól függően)","tuning":"Gamba: 6–7 húr, bundokkal • Elektromos hegedű: mint a hegedű","role":"Régi zene, északi népzenei hagyomány és színpadi rock/pop","earTip":"A gambák ezüstösen bensőségesek és gyengédek; a hardangerhegedű rezonánshúrjai csillogó utózengést keltenek; az elektromos hegedű ugyanúgy viseli az effekteket, mint az elektromos gitár.","desc":"A modern hegedűcsalád előtt a reneszánsz és a barokk zenében a 6–7 bélhúros, bundozott <em>gambák</em> voltak meghatározók. Norvégiában a <em>hardangerhegedű</em> együtt rezgő rezonánshúrokkal gazdagítja a hangzást. A modern <em>elektromos hegedűk</em> és <em>elektromos csellók</em> elhagyják a rezonáló testet, helyette hangszedőt, zengetést, delayt vagy torzítást használnak.","demos":[{"label":"Éteri üveghangok meghallgatása","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"A vonósok fontos játéktechnikái hangzó összehasonlításban","facts":[{"title":"Arco és pizzicato","text":"Az <em>arco</em> a szokásos, vonóval játszott hang (hosszú, hordozó). A <em>pizzicato</em> azt jelenti: ujjal pengetve (rövid, ütős, kerek)."},{"title":"Spiccato és martelé","text":"Az egyiknél a vonó elpattan a húrról, könnyű, pergő, gyors figurákhoz; a másik élesen hangsúlyos vonó-„kalapácsütés”."},{"title":"Tremolo és sul ponticello","text":"A sebes oda-vissza vonózás vibráló feszültséget kelt (filmzene). A közvetlenül a lábnál húzott vonó (<em>sul ponticello</em>) üvegesen, kísértetiesen, felhangokban gazdagon szól."},{"title":"Üveghang (flageolett) és con sordino","text":"Ha az ujj a rezgés csomópontjainál (a húr felénél, harmadánál) csak finoman érinti a húrt, tiszta, éteri felhangok szólalnak meg. A lábra tett hangfogó (<em>sordino</em>) selymesen visszafogottá teszi a hangzást."}],"demos":[{"label":"Arco (vonóval)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (pattogó)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (feszültség)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (hangfogóval)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Fafúvós hangszerek","subtitle":"Légnád, egyszerű és dupla nádnyelv, hangszínek és szaxofon","intro":{"tag":"A légoszlop akusztikája","tagClass":"tag-sage","chip":"3 megszólaltatási elv","heading":"Miért tartozik a fémből készült szaxofon a fafúvósok közé","body":"Ma nem az anyag dönti el, hogy egy hangszer fafúvós-e (a fuvolák többnyire ezüstből vagy aranyból, a szaxofonok sárgarézből készülnek), hanem a <strong>hangkeltés és a hanglyukakkal működő játékmód</strong>: vagy egy légsugár törik meg egy éles peremen (fuvolák), vagy egy, illetve két rugalmas nádnyelv hozza rezgésbe a hangszer belsejében lévő légoszlopot."},"items":[{"name":"Fuvola és piccolo","tag":"Légnád (nádnyelv nélkül)","tagClass":"tag-peach","range":"c¹ – d⁴ (piccolo d² – c⁵)","tuning":"C-ben szól (piccolo +1 oktáv)","role":"Ezüstös felső szólamok, trillák és madárhangok","earTip":"Levegősen tiszta, ezüstös hang szelíd lélegzettel, szinte éles mellékzörejek nélkül – tisztább bármelyik nádnyelvnél.","desc":"A légáram a befúvónyílás peremének ütközik, és ide-oda leng. A fuvola mély fekvésben leheletlágyan és sötéten, a harmadik oktávban ragyogóan és élesen szól. Az apró piccolo gyakran az egész zenekar legmagasabb hangszere.","demos":[{"label":"Fuvola (lírai legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Furulya és pánsíp","tag":"Magréses fuvola és csősípok","tagClass":"tag-sage","range":"f – d⁴ (basszustól szopránfurulyáig, hangzó)","tuning":"Többnyire C (szoprán/tenor) vagy F (alt/basszus)","role":"Barokk kamarazene, népzene és korai kezdés","earTip":"Közvetlen, tisztán fás és egyenes, vibrató nélkül – áttetszőbb a fuvolánál, enyhe indítólökettel.","desc":"A <em>furulyánál</em> a fejben lévő szilárd fadugó közvetlenül a hasítóélre (labium) vezeti a levegőt. A teljes furulyacsalád az apró szopraninótól az embermagasságú szubbasszus furulyáig ér. A <em>pánsípnál</em> minden hangmagasságnak saját, különböző hosszúságú csöve van.","demos":[{"label":"Furulya (tiszta, fás hang)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboa és angolkürt","tag":"Dupla nádnyelv (kúpos)","tagClass":"tag-lilac","range":"b – a³ (angolkürt F-ben: hangzó e – c³)","tuning":"Oboa C-ben • kamarahang a¹","role":"A hangolóhang megadója és kifejező szólódallamok","earTip":"Azonnal felismerhető összpontosított, enyhén orrhangú, lélekkel teli, átható magjáról, amely vékonyan átvágja az egész zenekart.","desc":"Két apró, egymáshoz kötözött nádlap rezeg egymásnak egy szűk, kúpos facsőben. Ettől rendkívül felhanggazdag, enyhén orrhangú, átható a hangszíne. Mivel a hangja ennyire átható, és a hangolása játék közben alig igazítható, az egész szimfonikus zenekar az <strong>oboa a¹ hangjára</strong> hangol. Az angolkürt a nagy, alt fekvésű testvére, körte alakú tölcsérrel, vágyakozó szólókhoz.","demos":[{"label":"Oboa (dupla nádnyelv, legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinét és basszusklarinét","tag":"Egyszerű nádnyelv (hengeres)","tagClass":"tag-sage","range":"d – b³ (hangzó; basszusklarinét B₁-ig)","tuning":"Többnyire B vagy A (transzponáló)","role":"A bársonyos mélységtől a ragyogó jazzig és klezmerig","earTip":"Mélyen bársonyosan üreges és fás (szinte csak páratlan részhangok), magasan tiszta, kerek és mozgékony.","desc":"Egyetlen nádnyelv rezeg a szilárd fúvókán, hengeres csövön. Akusztikai különlegessége: úgy viselkedik, mint egy egyik végén zárt cső! Ezért sötét, meleg <em>chalumeau-regiszterében</em> szinte csak páratlan részhangok szólnak, átfúváskor pedig nem oktávot, hanem rögtön egy <strong>duodecimát</strong> (oktáv + kvint) ugrik felfelé.","demos":[{"label":"Klarinét (chalumeau → világos)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagott és kontrafagott","tag":"Dupla nádnyelv (basszus)","tagClass":"tag-peach","range":"B₁ – e² (kontrafagott B₂-től)","tuning":"C-ben szól (hajtogatott cső)","role":"Száraz staccato basszus és éneklő tenor","earTip":"Röviden indítva száraz, ropogós és huncut; kötve melegen fás, mint egy melankolikus bariton.","desc":"A csaknem 2,60 m hosszú kúpos csövet U alakú könyök hajtja kezelhető méretűre. A fagott mélyen, röviden indítva száraz, humoros, ropogós staccatókat ad; a középső fekvésben kötve melegen énekel, mint egy bariton. A kontrafagott egy oktávval mélyebben szól az írottnál, és egészen a szubkontra B-ig (B₂) leér.","demos":[{"label":"Fagott staccato (száraz)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagott legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Szaxofoncsalád (szoprán, alt, tenor, bariton)","tag":"Modern híd a fafúvósokhoz","tagClass":"tag-lilac","range":"Típustól függően kb. Desztől esz³-ig (hangzó)","tuning":"Többnyire Esz (alt/bariton) vagy B (szoprán/tenor)","role":"Jazz, big band, funk, soul és popszóló","earTip":"Melegebb és magvasabb a klarinétnál, kerekebb az oboánál – összetéveszthetetlen, éneklő éllel.","desc":"1840 körül Adolphe Sax találta fel mint akusztikai hibridet: a klarinét egyszerű nádnyelvét tág, kúpos sárgaréz testtel köti össze. Ezért átfúváskor szabályosan oktávot vált, a rézfúvósok átütő erejét a fafúvósok mozgékonyságával egyesíti, és a leheletnyi subtone-tól az üvöltő growlig szélsőségesen hajlítható.","demos":[{"label":"Alt-/tenorszaxofon (bluesfrázis)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Hangszín-összehasonlítás és transzponáló fúvós hangszerek","facts":[{"title":"Ugyanaz az a¹ hang, négy különböző világ","text":"Hallgasd meg alul közvetlenül egymás után ugyanazt az <strong>a¹ (440 Hz)</strong> hangot: a <em>fuvola</em> levegősen tiszta, az <em>oboa</em> összpontosítottan orrhangú, a <em>klarinét</em> kerek és üreges, a <em>szaxofon</em> meleg és magvas."},{"title":"Miért szerepelnek B, Esz vagy F hangolású hangszerek a kottában?","text":"Azért, hogy a zenészek a különböző méretek (pl. alt- és baritonszaxofon) között pontosan ugyanazokat a fogásokat használhassák! Ha egy B hangszer kottájában írott <em>C</em> áll, valójában <em>B</em> szól (egy egészhanggal mélyebben)."},{"title":"A hangszínek keverése a zenekarban","text":"Mivel minden fafúvósnak saját, egyéni felhangszíne van (az egységes vonóscsaláddal ellentétben), szívesen keverik őket: a fuvola + oboa magvas ezüstcsillogást ad; a klarinét + kürt meleg bársonnyá olvad össze."}],"demos":[{"label":"Fuvola, a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboa, a¹ (hangolóhang)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinét, a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Szaxofon, a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Rézfúvós hangszerek","subtitle":"Természetes hangsor, szelepek, tolócső és hangfogók hangzó összehasonlításban","intro":{"tag":"Ajakrezgés","tagClass":"tag-lilac","chip":"Természetes hangok + mechanika","heading":"Nem a fém kelti a hangot – hanem az ajkak!","body":"A trombitán, a kürtön, a harsonán vagy a tubán a játékos összeszorított ajkai közvetlenül a csésze vagy tölcsér alakú fúvókában rezegnek, mint egy membrán. Szelepek nélkül a rézfúvós hangszer csak a csőhosszához tartozó <strong>természetes hangsort</strong> tudja megszólaltatni (mint egy régi jelzőtrombita). A <strong>szelepek</strong> (forgó- vagy dugattyús szelepek) vagy a <strong>tolócső</strong> a másodperc törtrésze alatt iktatnak be további csőszakaszokat, így mind a 12 félhang játszhatóvá válik."},"items":[{"name":"Trombita és szárnykürt","tag":"Magas rézfúvós (hengeres és kúpos)","tagClass":"tag-peach","range":"e – c³ (hangzó)","tuning":"Többnyire B vagy C","role":"Fanfárok, big band-vezérszólam és ragyogó dallamok","earTip":"A trombita világosan, élesen, jelzésszerűen ragyog; a szárnykürt ugyanazokon a hangokon érezhetően lágyabb, sötétebb és bársonyosabb.","desc":"A trombita csöve a hosszának csaknem 2/3-án szűk és hengeres: ettől hangosan éles, sugárzó és átütő a hangja. A rokon <em>szárnykürt</em> (tágan kúpos) ugyanilyen hangterjedelem mellett jóval lágyabb, sötétebb, jazzballadákhoz illő hangú.","demos":[{"label":"Trombitafanfár (ragyogó)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Szárnykürt (lágy és sötét)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Vadászkürt (F-kürt / duplakürt)","tag":"Szűk, kúpos + kéz a tölcsérben","tagClass":"tag-sage","range":"H₁ – f² (hangzó)","tuning":"F / B duplakürt","role":"Epikus filmzenei dallamok és meleg hangzó híd","earTip":"Tágas, nemes és kerek, lágy megszólalással – mint aranyló fény a fa- és a rézfúvósok között.","desc":"A nagyjából 3,7 méter hosszú, feltekert vadászkürtből fejlődött ki. Mivel túlnyomórészt szűken kúpos csővel, a magas természetes hangokon játszik, nemesen, tágasan és kereken szól – tökéletes hangzó híd a fafúvósok és a mély rezek között. A tölcsérbe mélyen betett jobb kézzel a magasak lekerekíthetők, vagy harsogóan <em>fojthatók</em> (cuivré).","demos":[{"label":"Kürthívás (kvint és terc)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Harsona (tenor- és basszusharsona)","tag":"Fokozatmentes tolócső (7 pozíció)","tagClass":"tag-lilac","range":"E – f² (kvartszeleppel C-ig, basszusharsonán H₁-ig)","tuning":"Alaphangolása B, hangzó magasságban írják (nem transzponál)","role":"Telt akkordok, glissando és jazzszólók","earTip":"Erőteljes, tiszta mélyközép – és összetéveszthetetlen, amint fokozatmentes glissandóval siklik hangról hangra.","desc":"Szelepek helyett egy könnyen járó, U alakú tolócső hosszabbítja meg a hengeres csövet 7, félhangonkénti pozícióban. Előnye: a harsonások a mikrohangközöket hallás után teljesen tisztára igazíthatják, és valódi, fokozatmentes <strong>glissandót</strong> (hangról hangra sikló átmenetet) játszhatnak.","demos":[{"label":"Harsona (mélyközép)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Harsonaglissando (tolócső)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba és eufónium","tag":"Tágan kúpos basszus","tagClass":"tag-peach","range":"D₁ – f¹ (kontrabasszustuba B₂-től)","tuning":"F, Esz, C vagy B","role":"Fenséges basszusalap és lágy, mély hangzás","earTip":"Telt, kerek és bársonyosan mély, éles berregés nélkül – puha alapként tartja az egész rézkart.","desc":"A nagyjából 3,7 m (F-tuba) és 5,5 m (B-tuba) közötti, tágan kúpos sárgarézcső meglepően meleg, kerek és telt basszust ad – teljesen a szűkebb rézfúvósok metsző csörgése nélkül. A fúvószenekarban a tuba (gyakran a szelíden éneklő <em>eufóniummal</em> együtt) adja a hordozó alapot.","demos":[{"label":"Tubaalap (oktáv + kvint)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"A hangzás átváltozása hangfogóval (mute), hangzó összehasonlításban","facts":[{"title":"Straight mute (egyenes hangfogó)","text":"Fémből vagy üvegszálból: kiszűri a mély összetevőket, a trombitát és a harsonát fémesen hegyessé és élessé teszi (gyakori a jazzben és Sosztakovicsnál)."},{"title":"Harmon / wah-wah mute","text":"Miles Davis tette híressé: teljesen elzárja a tölcsért, és a hangot csak egy kis csövön engedi ki – bensőséges, orrhangú, a kézzel nyitva-zárva pedig megszületik a „wah-wah” hatás. Maga Miles Davis kivette ezt a csövet."},{"title":"Cup mute és plunger","text":"A csészés hangfogó bársonyosan lekerekíti a rikító magasakat; a <em>plungerrel</em> (egyszerű gumi vécépumpafej!) a big band fúvósa szinte „beszél” a hangszeren keresztül."}],"demos":[{"label":"Trombita hangfogó nélkül","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (hegyes)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / wah-wah mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Billentyűs hangszerek","subtitle":"Kalapács, tollszár, sípok levegője, elektromechanika és fújtató","intro":{"tag":"Sokszólamú mindentudók","tagClass":"tag-peach","chip":"Billentyűs vezérlés","heading":"Egyetlen billentyűzet – teljesen különböző hangzásvilágok","body":"Ami a zongorát, a csembalót, a templomi orgonát, a Fender Rhodest és a harmonikát összeköti, az csupán a kezelőfelület: az oktávonkénti 12 billentyű (7 fehér, 5 fekete) lehetővé teszi, hogy egyetlen ember egyszerre játsszon basszust, teljes akkordokat és dallamot. Ami a billentyű lenyomásakor a burkolat alatt történik, az fizikailag ég és föld."},"items":[{"name":"Zongora és hangversenyzongora","tag":"Megütött húrok (kalapácsmechanika)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 billentyű • 27,5 – 4186 Hz)","tuning":"Egyenletesen temperált (kb. 230 húr)","role":"Univerzális hangszer a klasszikus zenében, a jazzben, a popban és a zeneszerzésben","earTip":"Tiszta, dinamikus kalapácsütés, utána természetes, hosszú lecsengés – rendkívül változatos a suttogóan halktól az erőteljesig.","desc":"Filccel bevont kalapácsok <strong>ütnek</strong> a feszes acélhúrokra (a magas regiszterben hangonként 3 húr!), és azonnal visszaesnek, hogy a húr szabadon rezeghessen. A jobb oldali <em>zengetőpedál</em> egyszerre emeli fel az összes tompítót: a meg nem ütött húrok a felhangok révén együtt rezegnek, és ragyogó hangfürdőt teremtenek.","demos":[{"label":"Zongorahang (arpeggio pedállal)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Csembaló","tag":"Pengetett húrok (tollszárak / plektrumok)","tagClass":"tag-sage","range":"F₁ – f³","tuning":"Gyakran történeti temperálások (Werckmeister/Vallotti)","role":"A barokk basso continuo alapja és ezüstös billentés","earTip":"Fémesen ezüstös, gyors pengetés rövid utózengéssel, alig változó hangerővel – azonnal barokk.","desc":"Kalapácsok helyett egy kis tollszár (ma delrin) pengeti meg a húrt a billentyű lenyomásakor. Ezért az ujj nyomása alig befolyásolja a hangerőt: a csembalón a dinamika regiszterekkel (4', 8', kopulák), valamint sűrű és ritka akkordokkal, díszítésekkel születik. Rendkívül felhanggazdag és ritmikailag határozott.","demos":[{"label":"Csembaló, ezüstös hangzás","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Orgona és harmónium","tag":"Aerofon (szélládák és regiszterek)","tagClass":"tag-lilac","range":"Pedál 32'-ig (C₂ ≈ 16,4 Hz), regiszterek 1'-ig","tuning":"Ajak- és nyelvsípok különböző lábszámokban","role":"Monumentális többszólamúság végtelen kitartással","earTip":"A hang a megszólalás után nem cseng le, hanem egyenletesen, telten áll a térben, amíg fel nem engeded a billentyűt.","desc":"Az orgonista kézzel (manuálok) és lábbal (pedál) vezérli több száz vagy több ezer fém- és fasíp szelepeit. Az <em>ajaksípok</em> úgy működnek, mint a furulya, a <em>nyelvsípok</em> berregnek, mint a klarinét vagy a trombita. Egy hang pontosan addig szól teljes hangerővel, amíg fel nem emeled az ujjad! A <strong>harmónium</strong> ezzel szemben szabadon lengő fémnyelvekkel kelti a hangot – a harmonika és a szájharmonika rokona.","demos":[{"label":"Orgona (teljes hangzás)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes és színpadi zongora","tag":"Elektromechanikus hangolt fémpálcák","tagClass":"tag-peach","range":"73–88 billentyű (E₁ – e⁴)","tuning":"Fémpálcák (tines) hangszedők fölött","role":"Jazz, neo soul, popballadák és lo-fi","earTip":"Harangszerűen meleg megszólalás (mint egy finom fémes csengés) lágy alaphang fölött, gyakran szelíden hullámzó tremolóval.","desc":"A legendás <strong>Fender Rhodes</strong> filc- vagy gumikalapácsokkal valódi hangolt fémpálcákat (<em>tines</em>) üt meg, amelyeket az elektromos gitárhoz hasonlóan elektromágneses hangszedők érzékelnek. Halkan játszva kristálytisztán bársonyos, erősen megütve megszületik a jellegzetes, meleg „bark”. A modern színpadi zongorák hordozható formában utánozzák a Rhodest, a Wurlitzert és a hangversenyzongorát.","demos":[{"label":"Fender Rhodes (neo soul-felrakás)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 és clavinet","tag":"Hangkerekek, húzókák és funk-kultusz","tagClass":"tag-sage","range":"2 manuál + basszuspedál (C – c⁴)","tuning":"9 húzóka (drawbar) + Leslie-hangfal","role":"Gospel, soul, jazztrió, funk és klasszikus rock","earTip":"Rövid, ütős billentyűkattanás minden hang elején, krémes orgonafelhangok és kavargó Leslie-csillogás.","desc":"A <strong>Hammond B3</strong> 9 <em>húzókával (drawbars)</em> forgó hangkerekek által elektromágnesesen keltett szinuszhangokat kever össze (orgonás lábszámokban!), és forgó <em>Leslie-hangszórón</em> küldi át őket. A szintén elektromechanikus <strong>clavinet</strong> gumibetétekkel valódi húrokat üt egy fémüllőhöz – Stevie Wonder csattanós funk-klasszikusa.","demos":[{"label":"Hammond-húzókák (jazzfelrakás)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Harmonika és bandoneon","tag":"Szabadon lengő nyelvek + légszekrény","tagClass":"tag-lilac","range":"f – a³ (diszkant; a basszusok mélyebbek)","tuning":"Nyelvkórusok (gyakran lebegéssel, musette)","role":"Tangó, sanzon, világzene, népzene és kortárs zene","earTip":"Meleg, lélegző hang finom lebegéssel (tremolóval) az enyhén elhangolt nyelvkórusok között.","desc":"A <em>légszekrény</em> húzásakor és nyomásakor levegő áramlik el több tucat finom fémnyelv mellett. A játékos a vonósokhoz hasonlóan a már szóló hangot is erősítheti (crescendo egyetlen kitartott hangon!). A Németországban feltalált <em>bandoneon</em> hordozza a tangó vágyakozó hangzását.","demos":[{"label":"Harmonika (musette-dallam)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Egy billentyű, négy fizikai világ közvetlen összehasonlításban","facts":[{"title":"A burkológörbe teszi a különbséget","text":"Játszd el alul ugyanazt a C-dúr akkordot mind a négy hangszeren: a <em>zongora</em> megüti, és lassan lecseng, a <em>csembaló</em> világosan és röviden penget, az <em>orgona</em> végtelenül, telten kitart, a <em>Rhodes</em> harangszerűen lágyan énekel."},{"title":"Dinamika ujjal vagy levegővel","text":"A zongorán és a Rhodeson a billentés sebessége határozza meg a hangerőt. A csembalón és az orgonán a regiszterek változtatják a hangzás teltségét, a harmonikán a légszekrény nyomása."}],"demos":[{"label":"Zongora (C-dúr)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Csembaló (C-dúr)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgona (C-dúr)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C-dúr)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Pengetős hangszerek és gitárok","subtitle":"Nylon, acél, hangszedők, basszusgitár, hárfa és a világ pengetősei","intro":{"tag":"A húr megpengetése","tagClass":"tag-sage","chip":"Meredek indulás és lecsengés","heading":"A pengetés helye megváltoztatja a felhangspektrumot","body":"Ha a húrt ujjal, körömmel vagy pengetővel szólaltatod meg, erős indulási impulzus (attack) keletkezik, utána pedig a magas felhangok gyorsabban csengenek le, mint az alaprezgés. A <strong>húrláb</strong> közelében pengetve (<em>sul ponticello</em>) a hangszer kemény, fémes és ragyogó; középen, a <strong>fogólap</strong> fölött pengetve (<em>sul tasto</em>) ugyanaz a hang kerek, harangszerű és meleg."},"items":[{"name":"Klasszikus gitár (nylon) és akusztikus gitár (acélhúros)","tag":"Akusztikus rezonáló testek","tagClass":"tag-peach","range":"E – h² (hangzó • +1 oktávval írják)","tuning":"Normál: E – A – d – g – h – e¹","role":"Kíséret, ujjal pengetés, flamenco és dalszerzés","earTip":"A nylon lágyan, kereken és fásan szól; az acélhúrok jóval világosabban, hosszabban, fémes jelenléttel csillognak.","desc":"A nylonhúros (tekert basszushúrokkal felszerelt) <em>klasszikus gitár</em> kerek melegségével, a szólamok tiszta elkülönülésével és lágy vibratójával győz meg. Az acélhúros <em>akusztikus gitár (western)</em> húrjai jóval feszesebbek, és világos, csillogó felhangjaival sokkal erősebben vágja át a hangszerelést (strumming, akusztikus pop).","demos":[{"label":"Klasszikus gitár (nylon, meleg)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Akusztikus gitár (acél, ragyogó)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elektromos gitár és effektlánc","tag":"Mágneses hangszedők + erősítő","tagClass":"tag-lilac","range":"E – e³ (hangzó • +1 oktávval írják; nyújtással és üveghangokkal)","tuning":"E – A – d – g – h – e¹ (gyakran drop hangolás is)","role":"Funkriffek, tiszta akkordok, rockriffek és éneklő szólók","earTip":"Tiszta hangzással kristályosan és közvetlenül gyöngyözik; torzítva a felhangok hordozó rockriffekké sűrítik a hangot.","desc":"A tömör fából készült elektromos gitárnak szinte nincs akusztikus rezonáló teste: mágneses tekercsek (<em>hangszedők</em>) alakítják a húr rezgését váltakozó árammá. A <strong>single coil</strong> (Strat/Tele) tisztán, gyöngyözve, ropogósan szól; a kéttekercses <strong>humbucker</strong> (Les Paul) elnyomja a búgást, és telt, krémes közepet ad. A hangot csak az erősítő, a torzítás és az effektek teszik teljessé.","demos":[{"label":"Elektromos gitár, tiszta (kvartfelrakás)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elektromos gitár, torzított (rockriff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Basszusgitár (4 és 5 húros, fretless)","tag":"A lábdob és a harmónia összekötője","tagClass":"tag-sage","range":"E₁ (5 húrosnál H₂) – g¹ (hangzó • +1 oktávval írják)","tuning":"E₁ – A₁ – D – G","role":"Groove-horgony a dobbal, minden zenekari stílus alapja","earTip":"Szilárd, körvonalazott mély hang egy oktávval a gitár alatt – összekapcsolja a ritmust és az akkordok alaphangjait.","desc":"Egy oktávval mélyebben szól a gitárnál, és ugyanúgy hangolják, mint a nagybőgőt – de bundokkal a pontos intonációhoz. Ujjal (melegen, kereken), pengetővel (ropogósan, erős indulással a rockban és a punkban) vagy <strong>slap és pop</strong> technikával (hüvelykujjütés és rántott húr a funkban) játsszák. A <em>fretless</em> basszusgitáron nincsenek bundok, ezért éneklő vibratóra képes.","demos":[{"label":"Basszusgitár-groove (oktáv és kvint)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Nagyhárfa (kettős pedálhárfa)","tag":"47 húr és 7 kettős pedál","tagClass":"tag-peach","range":"Cesz₁ – gesz⁴ (több mint 6,5 oktáv)","tuning":"Diatonikus (piros = C, kék/fekete = F)","role":"Csillogó glissandók, arpeggiók és zenekari ragyogás","earTip":"Súlytalan, harangszerűen folyékony gyöngyözés hosszú utózengéssel – a gyors hárfaglissandókban összehasonlíthatatlan.","desc":"A hangversenyhárfa mind a 47 húrjának saját diatonikus hangja van. Hét lábpedál, egyenként három rögzíthető állással (♭, ♮, ♯), villámgyorsan áthangolja egy törzshang minden oktávját. Így a hárfa akár az összes húron végigfutó, csillámló glissandót is játszhat pontosan egyetlen akkordban.","demos":[{"label":"Hárfaglissando (pentaton)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolin és bendzsó","tag":"Kis méretű népzenei és akusztikus színek","tagClass":"tag-sage","range":"d – a³ (bendzsó d-től, mandolin g-től, ukulele c¹-től)","tuning":"Ukulele: g¹–c¹–e¹–a¹ • Mandolin: mint a hegedű","role":"Napfényes kíséret, bluegrass, folk és indie pop","earTip":"Az ukulele könnyű, magas és napfényes; a mandolin ezüstös, kettőzött húrú tremolóval; a bendzsó a membrán miatt éles és ütős.","desc":"A hawaii <strong>ukulele</strong> 4 lágy nylonhúrt használ visszatérő hangolásban (a legfelső húrt magasra hangolják!). A <strong>mandolinon</strong> négy kettőzött acélhúrpár van, hegedűhangolásban. A <strong>bendzsónál</strong> a húrláb feszes dobbőrre viszi át a rezgést – innen a rendkívül közvetlen, világos „twang”.","demos":[{"label":"Ukulele (napfényes pengetés)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Bendzsó (ropogós twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"A világ pengetősei: úd, szitár és koto","tag":"Húros hagyományok világszerte","tagClass":"tag-lilac","range":"Kb. D – g² (kultúrától függően)","tuning":"Úd: bund nélküli (maqám) • Szitár: rezonánshúrok","role":"Arab maqámzene, indiai rágák és japán klasszikus zene","earTip":"Az úd melegen, kereken és fásan szól, bundok nélkül; a szitár felhangokban gazdagon zsong az együtt rezgő húrok fölött.","desc":"A bund nélküli arab <strong>úd</strong> az európai lant történeti őse – sima fogólapja a legfinomabb negyedhangokat és semleges terceket is lehetővé teszi. Az indiai <strong>szitárnak</strong> akár 13 további rezonánshúrja van, amelyek csillogó felhangszőnyeget terítenek, míg a japán <strong>koto</strong> 13 hosszú selyem- vagy nylonhúrját mozgatható lábak fölött pengetik.","demos":[{"label":"Úd (meleg maqámfordulat)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"A pengetés helye hallás után: sul tasto és sul ponticello","facts":[{"title":"Sul tasto (a fogólap fölött)","text":"Ha a húr közepéhez közel pengetsz, az alaphang és a meleg, mély felhangok uralkodnak – a hangzás kerek, harangszerű és lágy lesz."},{"title":"Sul ponticello (közel a húrlábhoz)","text":"Közvetlenül a húrlábnál főleg a magas felhangok szólalnak meg – ugyanaz a hang hirtelen világos, fémes, karcsú és átütő lesz."}],"demos":[{"label":"Sul tasto (lágyan a fogólapnál)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (ragyogóan a húrlábnál)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Modern és elektronikus hangszerek","subtitle":"A szintetizátor építőelemei, FM, sampler, effektek és DAW","intro":{"tag":"Hangtervezés és produkció","tagClass":"tag-sage","chip":"Elektrofon és digitális","heading":"A természetes hangszertől a hanghullám szabad építéséig","body":"Az akusztikus hangszereknél a fa, a sárgaréz vagy a bőr fizikája nagyrészt meghatározza a hangszínt. Az elektronikus hangkeltők viszont az elektromos jelnél vagy matematikai hullámformáknál kezdődnek: te magad építed fel, hány felhang legyen, milyen gyorsan szólaljon meg a hang, és hogyan mozogjon a térben."},"items":[{"name":"Szubtraktív szintetizátorok (analóg és virtuális analóg)","tag":"Oszcillátor + szűrő + burkológörbe","tagClass":"tag-sage","range":"Tetszőleges (20 Hz-es szubbasszustól az ultramagasakig)","tuning":"Volt/oktáv vagy MIDI (mikrotonalitással is)","role":"Telt basszusok, fűrészfogú szólóhangok, meleg padek","earTip":"Telt, felhanggazdag alaphangzás, amely a rezonáns szűrő nyitásával és zárásával folyamatosan tompából ragyogóvá alakul.","desc":"A leghíresebb elv a Minimoog óta: <strong>1. az oszcillátor (VCO)</strong> felhanggazdag alaphullámokat kelt, például <em>fűrészfogat</em> (minden részhang – telt és vonósszerű), <em>négyszög- vagy impulzushullámot</em> (a négyszög csak páratlan részhangokat, a keskeny impulzus párosakat is tartalmaz – üregestől orrhangúig) vagy <em>háromszög- és szinuszhullámot</em> (lágy, szub). <strong>2. A szűrő (VCF)</strong> <em>cutoff</em> és <em>rezonancia</em> segítségével felhangokat vág le („váó”-szűrőmenetek!). <strong>3. A burkológörbe (ADSR)</strong> az attacket, a decayt, a sustaint és a release-t szabályozza.","demos":[{"label":"Fűrészfogú szólóhang (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Szűrőpásztázás (cutoff + rezonancia)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Meleg analóg pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, hullámtábla- és granuláris szintézis","tag":"Digitális hangzásvilágok","tagClass":"tag-lilac","range":"Rendkívül rugalmas, egészen a zörejes textúrákig","tuning":"Digitálisan pontos / szabadon hangolható","role":"80-as évekbeli harangszerű elektromos zongorák, EDM-basszusok és filmes hangtervezés","earTip":"Kristálytiszta, harangszerű vagy fémesen csillogó felhangok, amelyek a megszólalás pillanatában villámgyorsan változnak.","desc":"Az <strong>FM-szintézis</strong> (a Yamaha DX7 tette híressé) egy hullám frekvenciáját egy másik, hallható sebességű hullámmal modulálja – így születnek szűrő nélkül összetett fémes harangok, ropogós elektromos zongorák és csattanós slap basszusok. A <strong>hullámtáblás szintetizátorok</strong> varratmentesen alakulnak át tárolt hullámformák között, a <strong>granuláris szintézis</strong> pedig apró hangszemcsékre („grain”, 10–50 ms) bontja és újrarétegezi a felvételeket.","demos":[{"label":"FM-harangok / DX7-karakter","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Lebegő padfelrakás","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Sampler, mellotron és dobgép (808 / 909 / MPC)","tag":"Mintavételezés és lépésszekvencer","tagClass":"tag-peach","range":"Teljes spektrum hangmagasság-eltolással","tuning":"Kromatikusan játszható billentyűzeten és padeken","role":"Hiphop, house, techno, popbeatek és zenekari vázlatok","earTip":"A 808-as szubbasszusmenetet kerek, mély szinusznyomásként hallod, a legelején rövid lábdobütéssel.","desc":"A <strong>sampler</strong> tetszőleges valódi hangokat (kórust, hanglemezt, hétköznapi zajokat) vesz fel, és kromatikusan játszhatóvá teszi őket (előfutára a többek között a Beatlestől ismert, analóg magnószalagos <em>mellotron</em> volt!). A legendás <strong>dobgépek</strong>, például a Roland <em>TR-808</em>, ikonikus elektronikus lábdobokat, tapsokat és kolompokat teremtettek – a 808-as lecsengő szinuszhulláma a hiphopban és a trapben ma közvetlenül játszható szubbasszus-dallamként szolgál!","demos":[{"label":"808-as szubbasszusmenet meghallgatása","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effektek és hangformálás (zengés, delay, chorus, drive)","tag":"Tér, mozgás és telítés","tagClass":"tag-lilac","range":"Minden jel mögött – akusztikus vagy elektronikus","tuning":"Dry / wet keverési arány","role":"Térbeli mélység, ritmikus visszhangok és hangkarakter","earTip":"A zengés puha térfátylat borít a hang köré; a delay tiszta, ritmikus visszhangként ismétli.","desc":"Az effektek rég önálló hangszerek: a <strong>reverb (zengés)</strong> valódi tereket utánoz a szobányi kamrától a katedrálisig. A <strong>delay (visszhang)</strong> ritmikus ismétléseket kelt. A <strong>chorus és a phaser</strong> apró idő- és fáziseltolásokkal lebeg, a <strong>saturation / overdrive</strong> pedig meleg felhangokat ad hozzá.","demos":[{"label":"Száraz (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ zengés (reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ visszhang (delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuális hangszerek és stúdiókeverés","tag":"A modern stúdió munkapadja","tagClass":"tag-sage","range":"Szoftverkörnyezet (stúdió a számítógépen)","tuning":"Valós idejű hangmagasság és automatizálás","role":"Zeneszerzés, hangszerelés, keverés és mastering","earTip":"A jó keverés rendezettnek hat, mert az EQ, a kompresszió és a panoráma minden hangnak világos helyet ad.","desc":"Ma egy <em>digitális audio-munkaállomás (DAW)</em> egész magnóparkokat és hangstúdiókat helyettesít: <strong>MIDI-n</strong> keresztül pontos hangértékeket és dinamikát küldesz szoftveres szintetizátoroknak vagy óriási zenekari hangmintatáraknak. A keverésben az <strong>equalizer (EQ)</strong> formálja a frekvenciatereket, a <strong>kompresszorok</strong> megszelídítik a hangerőugrásokat, az <strong>automatizálás</strong> pedig életben tartja a dalt.","demos":[{"label":"Meleg szintiréteg meghallgatása","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Minden szintetizátor 4 alapeleme","facts":[{"title":"1. Oszcillátor (OSC)","text":"A nyers alaphullámot adja (szinusz, háromszög, fűrészfog, négyszög), és meghatározza a hangmagasságot meg a kiinduló felhangtartalmat."},{"title":"2. Szűrő (VCF)","text":"Szobrászként formálja a világosságot: az aluláteresztő szűrő elveszi a magasakat, a <em>rezonancia</em> kiemeli a határfrekvenciát."},{"title":"3. Burkológörbe (ADSR)","text":"Az időbeli lefolyást rögzíti: <em>attack</em> (felfutás), <em>decay</em> (esés), <em>sustain</em> (kitartási szint), <em>release</em> (lecsengés)."},{"title":"4. LFO (moduláció)","text":"Hallhatatlanul lassú oszcillátor (0,1–10 Hz), amely ritmikusan mozgatja a hangmagasságot (vibrató), a hangerőt (tremolo) vagy a szűrőt."}]}},"ensembles":{"title":"Zenekar, együttes és kisebb formációk","subtitle":"Miért nem folynak össze zavaros masszává a különböző hangszerek","intro":{"tag":"Hangszerelés és frekvenciatér","tagClass":"tag-peach","chip":"Munkamegosztás a hangzásban","heading":"A jó összeállítás titka: frekvencia + szerep","body":"Ha egy szimfonikus zenekar 80 tagja vagy egy rockegyüttes 5 zenésze egyszerre játszik, minden hangszernek saját <strong>frekvenciatartományt</strong> (mély, közép, magas) és saját <strong>ritmikai vagy harmóniai feladatot</strong> kell vállalnia. Történetileg pontosan eszerint nőtt fel minden nagy hangszer-összeállítás."},"items":[{"name":"A szimfonikus zenekar (kb. 70–100 zenész)","tag":"4 klasszikus csoport","tagClass":"tag-peach","range":"A nagybőgőtől a piccolo magasáig (kb. 29 Hz – > 4 kHz)","tuning":"Egységes kamarahang: a¹ = 440–443 Hz","role":"A legnagyobb dinamikai és hangszínpaletta","earTip":"Széles, hordozó vonósszőnyeg az alapja, fölötte célzott fafúvósszínek és ragyogó rézfúvós csúcspontok.","desc":"Miért ül a zenekarban több mint 50 vonós, miközben fafúvósból és rézfúvósból hangszerenként csak 2–4? Mert egyetlen trombita vagy harsona hangosabban harsog, mint sok hegedű együtt! A nagy vonóscsoportok alkotják a puha, mindent betöltő <em>alapot</em>, az egyéni színű fafúvósok hangsúlyokat tesznek ki, a rezek ragyogó csúcspontokat emelnek, az üstdob és az ütők pedig ritmikai drámát adnak.","demos":[{"label":"Vonósszőnyeg + rézfúvós fanfár","ensembleKey":"ens-orchestra"}]},{"name":"Kamarazene (vonósnégyes és fúvósötös)","tag":"Szólisztikus áttetszőség","tagClass":"tag-sage","range":"4–5 egyenrangú szólam","tuning":"Tiszta intonáció az együttjátékban","role":"Finom párbeszéd, mint a kórusletétben","earTip":"Minden egyes szólam kristálytisztán követhető – mint négy egyenrangú ember beszélgetése.","desc":"A klasszikus <strong>vonósnégyesben</strong> (2 hegedű, brácsa, cselló) a négy hangszer pontosan megfelel a négyszólamú SATB-kórusnak: egységes hangzású, a lehető legáttetszőbb és mozgékony. A <strong>fúvósötösben</strong> (fuvola, oboa, klarinét, fagott + kürt!) éppen az ellenkezője vonzó: öt teljesen különböző hangszín olvad össze a közvetítő kürt révén.","demos":[{"label":"Vonósnégyes (4 szólam felépül)","ensembleKey":"ens-quartet"}]},{"name":"Big band és jazzcombo","tag":"Ritmusszekció és fúvósszekció","tagClass":"tag-lilac","range":"Teljes jazz-szerkesztéstechnika (blokkfelrakások)","tuning":"Swingfrazírozás és kérdés-felelet","role":"Hajtóerő: walking bass/dob + fúvósriffek","earTip":"A cintányér és a walking bass folyamatos swinglüktetése pontos, szinkópált fúvósközbevetések alatt.","desc":"A klasszikus big band világosan tagolódik: a <strong>ritmusszekció</strong> (dob, nagybőgő/basszusgitár, zongora, gitár) folyamatosan adja a lüktetést, a harmóniavázat és a swinget. Vele szemben áll a <strong>fúvósszekció</strong>: legfeljebb 5 szaxofon, 4 harsona és 4 trombita, amelyek telt, súrlódásokkal teli jazzakkordokban (<em>drop 2-felrakások</em>) adogatják egymásnak a zenei labdát.","demos":[{"label":"Big band (walking bass + fúvósszekció)","ensembleKey":"ens-bigband"}]},{"name":"Modern pop-, rock- és funkegyüttes","tag":"Tömör szereposztás","tagClass":"tag-peach","range":"A szubalaptól a vokális jelenléti tartományig","tuning":"Feszes időzítés a lábdob és a basszus között","role":"Groove, fülbemászó hookok és énekközpontúság","earTip":"A lábdob és a basszusgitár összeforrasztja az alapot, a pergő a 2-t és a 4-et jelöli, a billentyűk és a gitárok helyet hagyva az éneknek kitöltik a közepet.","desc":"A <strong>lábdob és a basszusgitár (vagy a 808)</strong> közös motorként osztozik a mély tartományon (40–250 Hz). A <strong>pergő és a lábcin</strong> feszíti ki a ritmikai hálót. A <strong>gitárok, a zongora vagy a szintik</strong> foglalják el a meleg középtartományt (300 Hz – 3 kHz) – és a versszakban gyakran visszahúzódnak, hogy az <strong>ének</strong> levegőhöz jusson a jelenléti közepeken (1–4 kHz).","demos":[{"label":"Együttes-groove (dob + basszus + zongora)","ensembleKey":"ens-rockband"}]},{"name":"Kórus és énekegyüttes (SATB)","tag":"Az emberi hang mint hangszer","tagClass":"tag-lilac","range":"Basszus E-től szoprán c³-ig (SATB)","tuning":"Rugalmas, tiszta intonáció rögzített billentyűk nélkül","role":"Tisztán összeolvadó akkordok, szöveg és emberi melegség","earTip":"Szoprán, alt, tenor és basszus varratmentes összeolvadása – a cappella gyakran tisztább és ragyogóbb, mint a billentyűs hangszerek.","desc":"A vegyes kar a vonósnégyeshez hasonlóan négy fekvésre oszlik (<strong>szoprán, alt, tenor, basszus</strong>). Mivel az emberi hang fokozatok nélkül tud igazítani a magasságon, a tiszta tercek és kvintek lebegés nélkül „bekattannak” – ezt különösen a barbershop- és az a cappella éneklésben hallod.","demos":[{"label":"SATB-kórus (basszus → szoprán)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Az áttetsző együttjáték aranyszabályai","facts":[{"title":"Mindenki saját frekvenciaemeletet kap","text":"Ha a basszus, a zongorista bal keze és a harsona egyszerre játszik mély akkordokat 150 Hz alatt, a hangzás azonnal összefolyik. A jó hangszerelés tisztán elosztja a mélyet, a közepet és a magasat."},{"title":"Kérdés és felelet (call and response)","text":"Ahelyett, hogy mindenki egyszerre játszana, a csoportok felváltva szólnak: amíg a dallam énekel, a fúvósok pihennek – az énekszünetben felel a riff."},{"title":"Elhelyezés a színpadon és a sztereóképben","text":"A hangversenyteremben a halk vonósok elöl, a hangos rezek és ütők hátul ülnek; a stúdióban a sztereó panoráma balra, középre és jobbra osztja el a hangszereket."}]}}};
const MODES_ENCYCLOPEDIA_HU = [{"id":"lydian","name":"Líd","family":"major","familyLabel":"Dúr jellegű","brightness":"1 / 7 • Ragyogóan lebegő","badgeClass":"badge-peach","rootLabel":"C","stammton":"A törzshangsor 4. foka (mint a C-dúr F-től)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"E – E – E – F – E – E – F","charNote":"Bővített kvart (♯4, pl. fisz a C fölött)","vamp":"I – II (C – D)","desc":"A hét diatonikus módusz közül a legvilágosabb. Mivel a ♯4 elkerüli a dúr terc fölötti kényes félhangot („avoid note”), a líd lebegő, álomszerű és határtalan – földhözragadt súly nélkül.","usage":"<strong>Zenei szerepe:</strong> ideális filmzenéhez, ámulathoz és sci-fihez (John Williams: <em>E. T.</em>, <em>A Simpson család</em> főcíme, Danny Elfman), virtuóz rockhoz (Joe Satriani, Steve Vai), valamint a jazzben álló maj7(♯11) akkordok fölött.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Ión (dúr)","family":"major","familyLabel":"Dúr jellegű","brightness":"2 / 7 • Kiegyensúlyozottan nyitott","badgeClass":"badge-sage","rootLabel":"C","stammton":"A törzshangsor 1. foka (C-dúr)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"E – E – F – E – E – E – F","charNote":"Tiszta kvart (4) + vezetőhang (7 → 1)","vamp":"I – IV – V – I","desc":"A klasszikus dúr. A 4. és a 7. fok közötti tritónusz tisztán oldódik az alaphangra és a tercre – ettől világos „otthon”-érzés, szilárdság és céltudatosság születik.","usage":"<strong>Zenei szerepe:</strong> a nyugati funkciós összhangzattan, a klasszikus szimfóniák, a pophimnuszok és a gyerekdalok gerince. Mindig, amikor a zene egyértelmű tonális központot és derűs oldást keres.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolíd","family":"major","familyLabel":"Dúr jellegű","brightness":"3 / 7 • Földes, hajtó","badgeClass":"badge-peach","rootLabel":"C","stammton":"A törzshangsor 5. foka (mint a C-dúr G-től)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"E – E – F – E – E – F – E","charNote":"Kis szeptim (♭7, pl. b a C fölött)","vamp":"I – ♭VII (C – B)","desc":"Dúr jellegű módusz, amelyből hiányzik a klasszikus, felfelé húzó vezetőhang. Helyette a kis szeptim, a ♭7 laza blues-, rock- és groove-karaktert ad, előrehajtó erővel.","usage":"<strong>Zenei szerepe:</strong> a klasszikus rock, a funk, a folk és a reggae uralkodó módusza (Beatles: <em>Norwegian Wood</em>, AC/DC, Deep Purple), a jazzben pedig kötelező skála a domináns szeptimakkordok (V7) fölött.","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dór","family":"minor","familyLabel":"Moll jellegű","brightness":"4 / 7 • Bársonyosan groove-os","badgeClass":"badge-lilac","rootLabel":"C","stammton":"A törzshangsor 2. foka (mint a C-dúr D-től)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"E – F – E – E – E – F – E","charNote":"Nagy szext moll köntösben (♮6, pl. a a C fölött)","vamp":"i – IV (Cm – F)","desc":"A modális hangsorok egyensúlyi közepe: a moll terc és a kis szeptim a kivilágosított nagy szexttel (♮6) találkozik. Nem szomorúan súlyos és nem giccses – hűvös, stílusos és táncolható.","usage":"<strong>Zenei szerepe:</strong> a funk, a soul, a modális jazz és a progresszív rock vitathatatlan kedvence (Miles Davis: <em>So What</em>, Santana: <em>Oye Como Va</em>, Daft Punk: <em>Get Lucky</em>, Pink Floyd), de a magyar népdalokban és a kelta balladákban is otthonos.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eol (természetes moll)","family":"minor","familyLabel":"Moll jellegű","brightness":"5 / 7 • Komolyan melankolikus","badgeClass":"badge-sage","rootLabel":"C","stammton":"A törzshangsor 6. foka (mint a C-dúr A-tól)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"E – F – E – E – F – E – E","charNote":"Kis szext (♭6, pl. asz) + kis szeptim (♭7)","vamp":"i – ♭VI – ♭VII (Cm – Asz – B)","desc":"A természetes moll. A kvint fölötti sötétebb kis szext (♭6) azonnal tágasságot, pátoszt, vágyódást vagy epikus elmélyülést teremt.","usage":"<strong>Zenei szerepe:</strong> mindenütt jelen van a rockballadákban, a moll popdalokban (Adele, <em>All Along the Watchtower</em>), az R&B-ben és a drámai filmzenében. A dórral ellentétben a ♭6 érzelmesen lefelé, a kvintre húz.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Fríg","family":"minor","familyLabel":"Moll jellegű","brightness":"6 / 7 • Sötéten egzotikus","badgeClass":"badge-lilac","rootLabel":"C","stammton":"A törzshangsor 3. foka (mint a C-dúr E-től)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"F – E – E – E – F – E – E","charNote":"Kis szekund rögtön az elején (♭2, pl. desz → c)","vamp":"i – ♭II (Cm – Desz)","desc":"A közvetlenül az alaphang fölötti félhanglépés azonnali feszültséget, titokzatosságot és spanyolos-keleties temperamentumot ad. A ♭2 mágnesként hull vissza az alaphangra.","usage":"<strong>Zenei szerepe:</strong> a flamenco (ott gyakran dúr terccel, <em>fríg dominánsként</em>), a heavy metal / djent (Metallica), a dark trap beatek és a feszült filmthrillerek szíve.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokriszi","family":"minor","familyLabel":"Moll jellegű","brightness":"7 / 7 • Szűkített, ingatag","badgeClass":"badge-lilac","rootLabel":"C","stammton":"A törzshangsor 7. foka (mint a C-dúr H-tól)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"F – E – E – F – E – E – E","charNote":"Szűkített kvint (♭5, pl. gesz) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Desz)","desc":"Az egyetlen diatonikus módusz, amelynek alaphangja fölött nincs tiszta kvint. Nyugalom helyett az alapakkord szűkített hármashangzat / félszűkített m7♭5 hangzás, tele súrlódással.","usage":"<strong>Zenei szerepe:</strong> ritkán egy egész dal alapja (pl. Björk: <em>Army of Me</em> egyes részei, progresszív metal), a jazzben viszont nélkülözhetetlen eszköz a félszűkített akkord fölött (iiø7 a moll II–V–I menetekben), és a horror- és thrillerzenékben.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Összhangzatos moll (gyakorlati kiegészítés)","family":"variant","familyLabel":"Mollváltozat","brightness":"Feszültség • Klasszikus, neoklasszikus és keleties","badgeClass":"badge-peach","rootLabel":"C","stammton":"Az eolból származik, felemelt 7. fokkal","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"E – F – E – E – F – 1½ – F","charNote":"Vezetőhang (7) + bővített szekund (♭6 → 7, 3 félhang!)","vamp":"i – V7 (Cm – G7)","desc":"Az eol komoly ♭6-ját a dúr valódi vezetőhangjával (7) köti össze. Közöttük tátong a híres másfél hangos lépés (hiátus, ♭6–7), amely azonnal drámainak vagy barokkos-keletiesnek hat.","usage":"<strong>Zenei szerepe:</strong> ez teremti meg a moll hangnemekben a valódi dúr dominánst, a V7-et (Bach, Mozart, tangó, neoklasszikus gitárvirtuozitás, mint Yngwie Malmsteen). 5. fokáról a <em>fríg domináns</em> indul.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Dallamos moll (jazzmoll)","family":"variant","familyLabel":"Mollváltozat","brightness":"Modern • Film noir, jazz és fúzió","badgeClass":"badge-sage","rootLabel":"C","stammton":"Mint a dúr, csak nagy terc helyett kis terccel (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"E – F – E – E – E – E – F","charNote":"♭3 a kivilágosított ♮6-tal és a 7-es vezetőhanggal","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"A klasszikus zenében felfelé énekelve a 6. és a 7. fokot is felemelték, hogy elsimítsák a hiátust (lefelé viszont újra természetes). A jazz mindkét irányban, önálló hangzásvilágként használja ezt a skálát.","usage":"<strong>Zenei szerepe:</strong> a nemesen titokzatos „detektívfilm”- vagy „film noir”-hangzás (imMaj7), és számos modern jazzmódusz anyja, mint az akusztikus skála (líd domináns, 4. fok) vagy az alterált skála (7. fok).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_HU = [{"id":"key-0","group":"neutral","sigBadge":"Előjegyzés nélkül","majorName":"C-dúr","minorName":"a-moll","rootMidi":60,"minorMidi":57,"accidentalList":"Se kereszt, se bé az előjegyzésben (csak törzshangok)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Szokásos kezdés zongorán, furulyán és énekgyakorlatokhoz"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G-dúr","minorName":"e-moll","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: fisz (G vezetőhangja)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fisz°","instrumentTip":"Nagyon kedvelt a vonósoknál (üres G/D/A/E-húr) és akusztikus gitáron"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D-dúr","minorName":"h-moll","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: fisz, cisz","chords":"I D · ii Em · iii Fiszm · IV G · V A · vi Hm · vii° Cisz°","instrumentTip":"Ragyogó, ünnepi zenekari hangnem (D trombiták, hegedű, cselló)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A-dúr","minorName":"fisz-moll","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: fisz, cisz, gisz","chords":"I A · ii Hm · iii Ciszm · IV D · V E · vi Fiszm · vii° Gisz°","instrumentTip":"Nyitott, meleg és ragyogó gitáron és vonós hangszereken"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E-dúr","minorName":"cisz-moll","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: fisz, cisz, gisz, disz","chords":"I E · ii Fiszm · iii Giszm · IV A · V H · vi Ciszm · vii° Disz°","instrumentTip":"Klasszikus elektromosgitár-, blues- és rockhangnem (üres mély E-húr)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"H-dúr (= Cesz-dúr)","minorName":"gisz-moll (= asz-moll)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: fisz, cisz, gisz, disz, aisz (enharmonikusan: Cesz-dúr 7♭-vel)","chords":"I H · ii Ciszm · iii Diszm · IV E · V Fisz · vi Giszm · vii° Aisz°","instrumentTip":"Mind az 5 fekete billentyű miatt meglepően kényelmesen esik kézre a zongorán"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fisz-dúr / Gesz-dúr","minorName":"disz-moll / esz-moll","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (fisz, cisz, gisz, disz, aisz, eisz) vagy 6♭ (b, esz, asz, desz, gesz, cesz)","chords":"I Fisz/Gesz · ii Giszm/Aszm · iii Aiszm/Bm · IV H/Cesz · V Cisz/Desz · vi Diszm/Eszm · vii° Eisz°/F°","instrumentTip":"A C-dúrral szemközt a körön (tritónuszpólus!). Enharmonikus átjáró"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Desz-dúr (= Cisz-dúr)","minorName":"b-moll (= aisz-moll)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: b, esz, asz, desz, gesz (enharmonikusan: Cisz-dúr 7♯-tel)","chords":"I Desz · ii Eszm · iii Fm · IV Gesz · V Asz · vi Bm · vii° C°","instrumentTip":"Kedvelt romantikus zongora-, soul- és jazzballada-hangnem (bársonyos a fekete billentyűktől)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Asz-dúr","minorName":"f-moll","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: b, esz, asz, desz","chords":"I Asz · ii Bm · iii Cm · IV Desz · V Esz · vi Fm · vii° G°","instrumentTip":"Nagyon gyakori jazzsztenderdekben, fúvószenekarokban és popballadákban"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Esz-dúr","minorName":"c-moll","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: b, esz, asz","chords":"I Esz · ii Fm · iii Gm · IV Asz · V B · vi Cm · vii° D°","instrumentTip":"A hősi hangnem (Beethoven: Eroica), az altszaxofon és a B/Esz fúvósok otthona"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"B-dúr","minorName":"g-moll","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: b, esz","chords":"I B · ii Cm · iii Dm · IV Esz · V F · vi Gm · vii° A°","instrumentTip":"A jazz, a big band, a fúvószenekar és a B trombita/klarinét kedvenc hangneme"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F-dúr","minorName":"d-moll","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: b (a h-ból b lesz)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Melegen pásztori hangzás; kényelmes hangnem kürtöknek, fuvoláknak és kórusoknak"}];
const CIRCLE_OF_FIFTHS_HU_DATA = {"C":{"sig":"nincs előjegyzés","major":"C-dúr","minor":"a-moll","enharmonic":"","acc":"Se kereszt, se bé (csak a zongora fehér billentyűi)","trick":"A kvintkör nullpontja 12 óránál: a módosítatlan törzshangok jelentik a kiindulást minden más hangnemhez.","vibe":"Nyitott, semleges, ideális kezdéshez, kórushoz és klasszikus etűdökhöz."},"G":{"sig":"1 kereszt (♯)","major":"G-dúr","minor":"e-moll","enharmonic":"","acc":"1♯: fisz (G vezetőhangja)","trick":"Az utolsó kereszt (fisz) + 1 félhang felfelé = G-dúr.","vibe":"Kedvelt akusztikus gitáron, vonósokon, a népzenében és a popban."},"D":{"sig":"2 kereszt (♯)","major":"D-dúr","minor":"h-moll","enharmonic":"","acc":"2♯: fisz, cisz","trick":"Az utolsó kereszt cisz → egy félhanggal feljebb van a D-dúr.","vibe":"A vonósok, a rock és az ünnepi zene ragyogó hangneme."},"A":{"sig":"3 kereszt (♯)","major":"A-dúr","minor":"fisz-moll","enharmonic":"","acc":"3♯: fisz, cisz, gisz","trick":"Utolsó kereszt = gisz → egy félhanggal feljebb = A-dúr.","vibe":"Meleg és ragyogó gitáron, hegedűn és énekben."},"E":{"sig":"4 kereszt (♯)","major":"E-dúr","minor":"cisz-moll","enharmonic":"","acc":"4♯: fisz, cisz, gisz, disz","trick":"Utolsó kereszt = disz → egy félhanggal feljebb = E-dúr.","vibe":"A gitár, a blues és a rock erős otthona (üres mély E-húr)."},"B":{"sig":"5 kereszt (♯) / 7♭","major":"H-dúr","minor":"gisz-moll","enharmonic":"Enharmonikusan: Cesz-dúr (7♭) / asz-moll","acc":"5♯: fisz, cisz, gisz, disz, aisz","trick":"Utolsó kereszt = aisz → egy félhanggal feljebb = H-dúr.","vibe":"Zongorán az 5 fekete billentyű miatt meglepően kényelmes."},"F#":{"sig":"6 kereszt / 6 bé","major":"Fisz-dúr","minor":"disz- / esz-moll","enharmonic":"Enharmonikus híd 6 óránál: a Fisz-dúr (6♯) pontosan úgy szól, mint a Gesz-dúr (6♭: Gesz–Asz–B–Cesz–Desz–Esz–F).","acc":"6♯: fisz, cisz, gisz, disz, aisz, eisz  (vagy 6♭: b, esz, asz, desz, gesz, cesz)","trick":"Pontosan szemközt a C-dúrral (tritónuszpólus!): innentől többnyire kényelmesebb béket olvasni.","vibe":"Gazdag, csillogó szín – kedvelt a gospelben, az R&B-ben és az impresszionizmusban."},"Db":{"sig":"5 bé (♭) / 7♯","major":"Desz-dúr","minor":"b-moll","enharmonic":"Enharmonikusan: Cisz-dúr (7♯) / aisz-moll","acc":"5♭: b, esz, asz, desz, gesz","trick":"Az utolsó előtti bé a desz → tehát Desz-dúr!","vibe":"Bársonyos, romantikus – jazz-zongoristák és soulballadák kedvence."},"Ab":{"sig":"4 bé (♭)","major":"Asz-dúr","minor":"f-moll","enharmonic":"","acc":"4♭: b, esz, asz, desz","trick":"Utolsó előtti bé = asz → Asz-dúr.","vibe":"Lágy és mély – jazzsztenderdek, soul és fúvósok klasszikusa."},"Eb":{"sig":"3 bé (♭)","major":"Esz-dúr","minor":"c-moll","enharmonic":"","acc":"3♭: b, esz, asz","trick":"Utolsó előtti bé = esz → Esz-dúr.","vibe":"Nemes és hősies – rézfúvósoknak, altszaxofonnak és szimfóniáknak."},"Bb":{"sig":"2 bé (♭)","major":"B-dúr","minor":"g-moll","enharmonic":"","acc":"2♭: b, esz","trick":"Utolsó előtti bé = b → B-dúr.","vibe":"A big bandek, a trombiták, a klarinétok és a modern jazz fő hangneme."},"F":{"sig":"1 bé (♭)","major":"F-dúr","minor":"d-moll","enharmonic":"","acc":"1♭: b (a h-ból b lesz)","trick":"Az egyetlen, amelyet külön jegyezz meg: egy bé a kulcsnál mindig F-dúr (vagy párhuzamosa, d-moll).","vibe":"Meleg, pásztori szín, amelyet kórusok, kürtök és népi balladák kedvelnek."}};
const CIRCLE_ROLES_HU = {"major":{"I":"Tonika","ii":"II. fok","iii":"Mediáns","IV":"Szubdomináns","V":"Domináns","V7":"Dom. szeptim","vi":"Párh. moll","vii°":"VII. fok (szűk.)"},"minor":{"i":"Moll tonika","ii°":"II. fok (szűk.)","III":"Párh. dúr","iv":"Moll szubdom.","v":"Term. domináns","V7":"Összh. dom. 7","VI":"Szubmediáns","VII":"Szubtonika"}};
registerKnowledgeBundle("hu",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_HU,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_HU,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_HU,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_HU,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_HU,"melodyReferenceCopy":MELODY_REFERENCE_COPY_HU,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_HU,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_HU,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_HU,"solfegeSteps":SOLFEGE_STEPS_HU,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_HU,"knowledgeArticles":KNOWLEDGE_ARTICLES_HU,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_HU,"physicsOvertones":PHYSICS_OVERTONES_HU,"categoryHelpGuides":CATEGORY_HELP_GUIDES_HU,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_HU,"instrumentModules":INSTRUMENT_MODULES_DATA_HU,"modesEncyclopedia":MODES_ENCYCLOPEDIA_HU,"keysCircleData":KEYS_CIRCLE_DATA_HU},"renderers":{"arranging":renderArrangingReferenceHTML_HU,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_HU,"instrumentModule":renderInstrumentModuleHTML_HU,"intervalNamingGuide":getIntervalNamingGuideHTML_HU,"keys":renderKeysReferenceHTML_HU,"modes":renderModesReferenceHTML_HU,"notation":renderNotationReferenceHTML_HU,"physics":renderPhysicsReferenceHTML_HU,"rhythmInstruments":renderRhythmInstrumentsHTML_HU,"rhythm":renderRhythmReferenceHTML_HU,"singAndPlay":renderSingAndPlayReferenceHTML_HU,"vocals":renderVocalsReferenceHTML_HU},"circleData":CIRCLE_OF_FIFTHS_HU_DATA,"circleRoles":CIRCLE_ROLES_HU});
