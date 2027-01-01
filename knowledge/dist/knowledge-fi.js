// Lauscher • Wissen (fi) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_FI() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Mitä sovittaminen on?</span>
        <span class="k-ratio-chip">Luonnos → koko partituuri</span>
      </div>
      <h4>Taito tehdä musiikillisesta ideasta elävä sointimaisema</h4>
      <p>
        Jos <strong>sävellys</strong> on kappaleen rakennuspiirustus (ydinmelodia, perussoinnut ja sanat), <strong>sovitus</strong> on koko arkkitehtuuri, valaistus, värimaailma ja ohjaus: <em>Kuka soittaa mitä, milloin, missä oktaavissa, millä rytmillä, dynamiikalla ja sointivärillä?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soitinnus ja sointiväri</strong> Mitkä soittimet tai lauluäänet kantavat päämelodiaa, bassolinjaa, harmoniamattoa ja rytmistä sykettä – ja miten niiden sointivärit sulautuvat.
        </div>
        <div class="physics-fact-item">
          <strong>Muoto ja draaman kaari</strong> Tunteiden matka intiimistä introsta säkeistöjen ja esikertosäkeiden kautta huippukohtaan, väliosaan ja outroon.
        </div>
        <div class="physics-fact-item">
          <strong>Rekisteri ja hajotus</strong> Sävelten jakaminen matalaan bassoon, lämpimään keskialueeseen ja hohtavaan diskanttiin, jotta jokaisella soittimella on tilaa hengittää eikä sointi puuroudu.
        </div>
        <div class="physics-fact-item">
          <strong>Tekstuuri, vuoropuhelu ja tila</strong> Milloin kaikki soittavat yhdessä (<em>tutti</em>), milloin yksi soitin vastaa laulun tauoissa ja milloin hiljaisuus nostaa ihon kananlihalle.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Tarkoitus ja käyttö</span>
        <span class="k-ratio-chip">Miksi sovitamme</span>
      </div>
      <h4>Mihin sovittamista tarvitaan – ja miksi se on niin tärkeää?</h4>
      <p>
        Täsmälleen sama kappale samoilla neljällä soinnulla voi kuulostaa <strong>intiimiltä pianoballadilta</strong>, <strong>eteenpäin rynnivältä funkgroovelta</strong>, <strong>neliääniseltä a cappella -kuoroteokselta</strong> tai <strong>eeppiseltä elokuvaorkesterilta</strong>. Sovitus ratkaisee tyylilajin, tunteen painon ja selkeyden:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Kuulijan huomion ohjaaminen:</strong> Ihmisen korva pystyy seuraamaan tietoisesti enintään <strong>2–3 musiikillista ainesta yhtä aikaa</strong>. Hyvä sovitus tekee keskialueelle tilaa päälaululle tai soolomelodialle eikä hautaa sitä kilpailevien raitojen alle.
        </li>
        <li>
          <strong>2. Tunteen ja tyylin tulkinta:</strong> Pitkät jousimatot luovat lämpöä ja avaruutta, tiukat vaskiosumat energiaa ja yksinäinen näppäilty kitara läheisyyttä ja haavoittuvuutta.
        </li>
        <li>
          <strong>3. Korvan väsymisen ehkäisy (kerrosten periaate):</strong> Jos kaikki soittimet soittavat tauotta ensimmäisestä tahdista alkaen, kuulija lakkaa kuuntelemasta 30 sekunnin jälkeen. Kun kerroksia lisätään ja riisutaan osa kerrallaan, jokainen kertosäe ja säkeistö tuntuu tuoreelta.
        </li>
        <li>
          <strong>4. Musiikin sovittaminen oikeille kokoonpanoille:</strong> Kirjoitatpa koulubändille, jousikvartetille, SATB-kuorolle, big bandille tai soolopianolle, sovitus räätälöi kappaleen juuri käytettävissä oleville soittimille, äänialoille ja soittajille.
        </li>
        <li>
          <strong>5. Siirtymät ja ”musiikillinen liima”:</strong> Kohotahdit, rumpufillit, basson kulut, crescendot ja äkilliset pysähdykset (<em>breakit</em>) yhdistävät osat niin, että jokainen siirtymä tuntuu väistämättömältä.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Neljän kerroksen malli</span>
        <span class="k-ratio-chip">Musiikilliset roolit</span>
      </div>
      <h4>4 olennaista roolia lähes jokaisessa sovituksessa</h4>
      <p>
        Niin poptuotannoissa, jazzyhtyeissä kuin orkesteripartituureissakin selkeä sovitus jakaa soittimet <strong>neljään rooliin</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Pää-ääni / keskipiste (etuala):</strong> Päälaulu tai soolosoitin, joka kantaa päämelodiaa ja tarinaa. Kaikki muu tukee tätä linjaa.</li>
        <li><strong>2. Perusta (basso ja groove):</strong> Basso (sähköbasso, kontrabasso, tuuba, pianon vasen käsi) ja rummut tai lyömäsoittimet lukittuvat yhteen ja ankkuroivat harmonian pohjasävelen ja rytmin.</li>
        <li><strong>3. Harmoniamatto ja komppi (keskiala):</strong> Jouset, kuoromatot, urku- tai syntikkamatot tai rytmiset kitara- ja pianosoinnut tuovat harmonista väriä ja lämpöä.</li>
        <li><strong>4. Vastamelodia, fillit ja ”korvakarkit”:</strong> Lyhyitä melodisia vastauksia, vastalinjoja tai korkeaa kimallusta juuri niissä aukoissa, joissa päämelodia hengittää.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Paljas luonnos (vain melodia ja pohjasävel)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Täysi neljän kerroksen sovitus (groove + matto + filli)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Rekisteri ja hajotukset</span>
        <span class="k-ratio-chip">Selkeyttä vai puuroa</span>
      </div>
      <h4>Miksi jotkut sovitukset kuulostavat kristallinkirkkailta – ja toiset puuroisilta</h4>
      <p>
        Yleisin sovitusvirhe on, että piano, kitara ja jouset soittavat tiheitä sointuja täsmälleen samassa keskioktaavissa (<code>C3–C4</code>), peittävät toisensa ja ahdistavat päälaulua.
      </p>
      <ul class="k-physics-list">
        <li><strong>Yläsävelsarjan sääntö (alhaalla väljää, ylhäällä tiheää):</strong> <code>C3</code>:n alapuolella lähekkäiset sävelet osuvat kuulomme samalle kriittiselle kaistalle. Tiheät terssit tai sekunnit bassossa kuulostavat mutaisilta ja jyriseviltä (<em>low interval limit</em>). Ankkuroi matala rekisteri <strong>pohjasäveliin, oktaaveihin ja kvintteihin</strong> ja sijoita terssit, septimit ja lisäsävelet (<code>9, 11, 13</code>) keski- ja ylärekisteriin!</li>
        <li><strong>Ahdas asettelu ja avoin / drop 2 -hajotus:</strong> Kun ahtaan neliäänisen soinnun toiseksi ylin sävel lasketaan oktaavia alemmas (<em>drop 2</em>), jousille, puhaltimille tai kuorolle avautuu heti täyteläinen, leveä, elokuvallinen sointi.</li>
        <li><strong>Toisiaan täydentävät rytmit:</strong> Jos kaksi soitinta soi samanlaisessa rekisterissä, anna niille erilaiset rytmit – esimerkiksi pitkät kokonuottimatot jousille ja napakat kuudestoistaosakompit akustiselle kitaralle.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Puuroista: tiheitä terssejä bassossa</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Selkeää: avoin studiohajotus (alhaalla väljä, ylhäällä värikäs)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamiikka ja vuoropuhelu</span>
        <span class="k-ratio-chip">Kutsu ja vastaus • Drop</span>
      </div>
      <h4>Miten 4 minuutin kappale pysyy kiinnostavana alusta loppuun</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Kutsu ja vastaus:</strong> Kun päälaulu päättää fraasin ja on kaksi iskua hiljaa, puhallinriffi, kitara-aihe tai pianofilli vastaa juuri siinä avoimessa tilassa – säestyksestä tulee keskustelu.
        </li>
        <li>
          <strong>Vastaliike ja vastamelodia:</strong> Vahva vastamelodia liikkuu päämelodialle <em>vastakkaiseen suuntaan</em> (nousee, kun melodia laskee) tai liikkuu, kun melodia pitää pitkää säveltä.
        </li>
        <li>
          <strong>Voimaa vähentämällä (”drop”):</strong> Suurin tunnevaikutus ei usein synny viidestä lisäraidasta, vaan siitä, että lähes kaikki <strong>riisutaan yhtäkkiä pois</strong> (tahdin ajan jäljellä on vain laulu ja basso tai basari), ennen kuin koko kokoonpano palaa.
        </li>
        <li>
          <strong>Kertosäkeen laajennus oktaavein:</strong> Kun melodia kahdennetaan oktaavia korkeammalle ja basso laskee oktaavia alemmas, sointi avautuu sekä ylös että alas.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Kutsu ja vastaus (melodia kutsuu, säestys vastaa)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Vastaliike (äänet avautuvat ulospäin)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisointi ja muistilista</span>
        <span class="k-ratio-chip">Uusi valo samoille sävelille</span>
      </div>
      <h4>Tunteen merkitys muuttuu, vaikka yksikään melodian sävel ei muutu</h4>
      <p>
        Yksi sovittamisen ilmeikkäimmistä keinoista on <strong>reharmonisointi</strong>: melodia pysyy täysin samana, mutta soinnut sen alla vaihtuvat – esimerkiksi tavallisen <code>C-duurin (I)</code> tilalle tulee lämmin <code>Fmaj7 (IVmaj7)</code>, karvaan suloinen <code>Fm6 (iv6)</code> tai täyteläinen <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia (E–D–C) pelkkien kolmisointujen päällä (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Täsmälleen sama melodia elokuvallisesti reharmonisoituna</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 kysymyksen muistilista omiin sovituksiin:</strong></div>
        <div>1. <strong>Kuka on juuri nyt valokeilassa?</strong> Vain yhden aineksen pitäisi vaatia päähuomio kerrallaan.</div>
        <div>2. <strong>Missä ovat hengityspaikat?</strong> Sijoita fillit ja vastalinjat päämelodian taukoihin.</div>
        <div>3. <strong>Onko bassoalue puhdas?</strong> Vältä tiheitä terssejä <code>C3</code>:n alapuolella – ankkuroi basso pohjasäveliin, kvintteihin ja oktaaveihin.</div>
        <div>4. <strong>Kuuleeko säkeistön ja kertosäkeen eron heti?</strong> Luo kontrastia rekisterin leveydellä, rytmin tiheydellä ja soitinten määrällä.</div>
        <div>5. <strong>Mykistystesti:</strong> Mykistä yksi raita hetkeksi. Jos kappale ei jää kaipaamaan sitä, anna raidalle selvä rooli tai jätä se rohkeasti pois!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Siirry yhtyeisiin ja orkestereihin →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Siirry kadensseihin ja harmoniaan →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Siirry akustiikkaan ja yläsäveliin →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Perusajatus</span>
        <span class="k-ratio-chip">3:2 • 12 sävellajia</span>
      </div>
      <h4>Mikä kvinttiympyrä on – ja miksi juuri ympyrä?</h4>
      <p>
        Heti oktaavin (<code>2:1</code>) jälkeen <strong>puhdas kvintti (3:2)</strong> on musiikin läheisin akustinen sukulaisuussuhde. Kun kuljet <strong>C</strong>:stä kvintti kerrallaan ylöspäin (<code>C → G → D → A → E → H → Fis…</code>), joka askeleella yksi sävel nousee puolisävelaskelen uudeksi johtosäveleksi – myötäpäivään tulee aina <strong>yksi ylennysmerkki (♯)</strong> lisää. Vastapäivään kuljetaan kvinttejä alas eli yhtä hyvin <strong>kvartteja</strong> ylös (<code>C → F → B → Es → As → Des → Ges</code>): jännite pehmenee askel askeleelta, ja joka askeleella tulee <strong>yksi alennusmerkki (♭)</strong> lisää.
      </p>
      <p>
        Kuuden askelen jälkeen kummassakin suunnassa ylennys- ja alennusmerkkien puolet kohtaavat <strong>kello kuuden kohdalla (Fis / Ges)</strong>, missä 6 ylennysmerkkiä ja 6 alennusmerkkiä soivat tasavireisessä virityksessä täsmälleen samoilla pianon koskettimilla. 12 kvintin jälkeen olet taas C:ssä (<strong>enharmoninen vastaavuus</strong>). 12 irrallisen asteikon sijaan saat yhden ainoan musiikillisen kompassin!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Myötäpäivään (+1 ♯) • kvinttejä ylös</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Sointi kirkastuu askel askeleelta. Duurisävellajien muistilause: <em>”Gorilla Dippasi Ananaksen Etikkaan Hirveän Fiksusti”</em>. Ylennysmerkkien järjestys: <code>Fis – Cis – Gis – Dis – Ais – Eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Vastapäivään (+1 ♭) • kvartteja ylös</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Väri lämpenee ja rentoutuu. Duurisävellajien muistilause: <em>”Flamingon Bussissa Eeva Antoi Delfiinille Grahamleipää”</em>. Alennusmerkkien järjestys: <code>B – Es – As – Des – Ges – Ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Miten sitä luetaan</span>
            <span class="k-ratio-chip">Kellotaulun logiikka</span>
          </div>
          <h4>Opi lukemaan ja käyttämään ympyrää 20 sekunnissa</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Ulkokehällä duurisävellajit, sisäkehällä rinnakkaismollit:</strong> Jokaisessa lohkossa on duurisävellaji ja suoraan sen alla <strong>rinnakkaismolli</strong> (<code>C / Am</code>, <code>G / Em</code>, <code>D / Hm</code>…). Niissä on <em>täsmälleen samat 7 säveltä ja sama etumerkintä</em> – mollin keskus on vain 3 puolisävelaskelta alempana (6. aste / <em>La</em>).</li>
          <li><strong>Sekunnin niksi ylennysmerkeille:</strong> Katso etumerkinnän <em>viimeistä ylennysmerkkiä</em> ja nouse <strong>puolisävelaskel</strong> – siinä on duurisävellajin toonika! (Esim. 2 ylennysmerkkiä <code>Fis, Cis</code> → puolisävelaskel <code>Cis</code>:n yläpuolella = <strong>D-duuri</strong>.)</li>
          <li><strong>Sekunnin niksi alennusmerkeille:</strong> Etumerkinnän <em>toiseksi viimeinen alennusmerkki</em> on suoraan duurisävellajin nimi! (Esim. 3 alennusmerkkiä <code>B, Es, As</code> → toiseksi viimeinen on <strong>Es-duuri</strong>; vain <code>1♭ = F-duuri</code> opetellaan erikseen.)</li>
          <li><strong>Lue vasen, keskus ja oikea kuin karttaa:</strong> Valitsemasi lohko on aina <code>I</code> (koti). Sen vasen naapuri on aina <strong>subdominantti (IV)</strong> ja oikea naapuri aina <strong>dominantti (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Miksi siitä on niin paljon hyötyä</span>
            <span class="k-ratio-chip">Käytännön hyöty musiikissa</span>
          </div>
          <h4>Mikä muuttuu helpommaksi, kun ymmärrät kvinttiympyrän?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Valmis sointukartta säveltämiseen ja jameihin</strong> Katso yllä olevan ympyrän korostettua kolmen lohkon palaa: toonika sekä sen vasen ja oikea naapuri antavat <strong>kaikki sävellajin 6 tärkeintä omaa sointua</strong> (ulkona <code>IV – I – V</code>, sisällä <code>ii – vi – iii</code>)! Tuhannet pop-, rock-, folk- ja gospelhitit eivät käytä mitään muuta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Vaivatonta transponointia ja capon käyttöä</strong> Liian korkea laulaa? Siirrä kolmen lohkon palaa ympyrällä myötä- tai vastapäivään – suhteet pysyvät samoina (C:n <code>I–V–vi–IV</code> siirtyy suoraan muotoon <code>G–D–Em–C</code> tai <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Luontevia sävellajin vaihtoja (modulaatioita)</strong> Vierekkäisissä lohkoissa eroaa <strong>vain yksi sävel</strong> (6 seitsemästä on yhteisiä!), joten modulaatio säkeistöstä väliosaan tuntuu saumattomalta. Hyppy suoraan ympyrän yli (6 askelta / tritonus) vaihtaa lähes kaikki sävelet ja yllättää kuin elokuvassa.
          </div>
          <div class="physics-fact-item">
            <strong>4. Nopeampaa kuulemista ja lukemista</strong> Huomaa, miten jazzin ja popin tuttujen kulkujen (<code>iii – vi – ii – V – I</code>) pohjasävelet kulkevat ympyrällä <em>vastapäivään</em> lohko kerrallaan (<code>E → A → D → G → C</code>)! Korvasi alkaa ennakoida sointujen pohjasäveliä kuin kartalta eikä arvaa sokkona.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Harjoituksia</span>
            <span class="k-ratio-chip">Soita ja kuuntele</span>
          </div>
          <h4>4 tehokasta tapaa harjoitella kvinttiympyrällä</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Murra ”vain C ja G” -tottumus:</strong> Ota mikä tahansa uusi kuvio, asteikko tai sointukulku ja siirry joka päivä askel myötäpäivään (<code>C → G → D → A</code>) tai vastapäivään puhaltajille mukavien alennusmerkkisävellajien läpi (<code>F → B → Es → As</code>). 12 päivässä olet käynyt läpi koko koskettimiston tai otelaudan.</li>
          <li><strong>Kuuntele kvinttikulkuja (<code>vi–ii–V–I</code>):</strong> Kulje taaksepäin kohti kello kahtatoista: jokainen sointu toimii pienenä dominanttina, joka vetää seuraavaan lohkoon! Soita alta, niin kuulet tämän vetovoiman C-duurissa.</li>
          <li><strong>Lainaa naapurin väri (välidominantit):</strong> Soitat C-duurissa ja haluat enemmän nostetta ennen <code>G:tä (V)</code>? Siirry askel myötäpäivään ja poimi <code>Fis</code>, niin mollimuotoinen <code>ii (Dm)</code> muuttuu kirkkaaksi soinnuksi <strong>D7 (V/V)</strong>, joka osoittaa suoraan G:hen!</li>
          <li><strong>Vertaa lämmintä ja kirkasta vetoa kappaleissa:</strong> Liike ympyrällä vasemmalle (<code>I → IV → ♭VII</code>) kuulostaa maanläheiseltä, sielukkaalta ja rennolta; nousu oikealle (<code>I → V → V/V</code>) lisää jännitystä ja kirkkautta.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Kuuntele ympyrän vetovoima (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Kuuntele nousu myötäpäivään (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_FI(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_FI[refKey];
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
        <span class="inst-meta-pill">Ääniala: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Rooli:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Soittotekniikka ja kuunteluvinkkejä</span>
        <span class="k-ratio-chip">Syvemmälle</span>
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
function getIntervalNamingGuideHTML_FI() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Käytössä: P / s / p" : "Käytössä: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Nimet ja merkit</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Miten intervallimerkit toimivat (kirjain + numero)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Jokainen intervallimerkki kertoo kahdella merkillä kaksi asiaa: <strong>numero</strong> laskee asteikon sävelnimet, ja <strong>edessä oleva kirjain</strong> määrää tarkan koon puolisävelaskelina.</p>
        <ul class="k-physics-list">
          <li><strong>1. Numero (<code>1</code>–<code>9</code>) laskee asteikon askelia:</strong> <code>1</code> = priimi (sama sävel), <code>2</code> = sekunti, <code>3</code> = terssi, <code>4</code> = kvartti, <code>5</code> = kvintti, <code>6</code> = seksti, <code>7</code> = septimi, <code>8</code> = oktaavi ja <code>9</code> = nooni.</li>
          <li><strong>2. Puhtaat intervallit (iso <code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> ja <code>P8</code> esiintyvät vain yhdessä puhtaassa muodossa – avoimia, vakaita taajuussuhteita, jotka eivät jakaudu suuriin ja pieniin.</li>
          <li><strong>3. Suuret ja pienet parit (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Näistä viidestä on kaksi sävyä, joiden ero on <strong>1 puolisävelaskel</strong>:<br> – <strong>Suomalainen (<code>P / s / p</code>):</strong> <strong><code>s</code></strong> = <em>suuri</em>, pieni <strong><code>p</code></strong> = <em>pieni</em> (esim. <code>s3</code> ja <code>p3</code>). Iso <code>P</code> tarkoittaa puhdasta, pieni <code>p</code> pientä.<br> – <strong>Kansainvälinen (<code>P / M / m</code>):</strong> iso <strong><code>M</code></strong> (<em>major</em>) tarkoittaa laajempaa, kirkkaampaa intervallia, ja pieni <strong><code>m</code></strong> (<em>minor</em>) on 1 puolisävelaskelen suppeampi (esim. <code>M3</code> ja <code>m3</code>). Tässä kirjaimen koko ratkaisee kaiken!</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Jakaa oktaavin tarkasti kahtia <strong>6 puolisävelaskelen</strong> kohdalta, <code>P4</code>:n ja <code>P5</code>:n puolivälistä (ylinouseva kvartti / vähennetty kvintti).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Käytössä olevat merkit:</strong> sekunnit: <code>${sym("m2")}</code> (1 ps) ja <code>${sym("M2")}</code> (2 ps) · terssit: <code>${sym("m3")}</code> (3 ps) ja <code>${sym("M3")}</code> (4 ps)</div>
          <div><strong>Muokkaa:</strong> Valitse milloin tahansa <strong>suomalainen (P / s / p)</strong> tai <strong>kansainvälinen (P / M / m)</strong> merkintä kohdassa <strong>Asetukset → Musiikin merkintätavat → Intervallien merkintä</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_FI(circleFilter = "all") {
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
}
function renderModesReferenceHTML_FI(familyFilter = "all") {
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
}
function renderNotationReferenceHTML_FI() {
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
        <span class="k-card-tag tag-peach">1. Viisiviivainen nuottiviivasto</span>
        <span class="k-ratio-chip">Viivat ja välit</span>
      </div>
      <h4>Miten sävelkorkeus ja aika merkitään paperille</h4>
      <p>
        Nuottikirjoitus toimii kuin musiikillinen koordinaatisto: <strong>pystysuunta</strong> kertoo sävelkorkeuden (ylempänä = suurempi taajuus, alempana = matalampi sävel), <strong>vaakasuunta</strong> kulkee ajassa vasemmalta oikealle.
      </p>
      <ul class="k-physics-list">
        <li><strong>Laske aina alhaalta ylös:</strong> Viivastossa on <strong>5 viivaa</strong> (1. viiva alimpana, 5. ylimpänä) ja niiden välissä <strong>4 väliä</strong>.</li>
        <li><strong>Vuorotellen viiva – väli – viiva:</strong> Kun siirryt viivalta heti seuraavaan väliin, kuljet täsmälleen <strong>yhden kantasävelen</strong> ylös tai alas (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Miksi avaimia tarvitaan:</strong> Pelkkä viisi viivaa ei kerro sävelten nimiä – <strong>avain</strong> kiinnittää yhden sävelen tietylle viivalle, ja kaikki muut asettuvat paikoilleen sen mukaan.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Sävelnimet ja oktaavialat</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Mikä C? Oktaavinumerot, keski-C ja c'</h4>
      <p>
        Seitsemän sävelnimeä <code>C D E F G A H</code> toistuvat koko koskettimiston läpi. Pelkkä kirjain kertoo siksi vain, <em>mitä</em> kosketinta kuviossa tarkoitetaan – ei, <em>missä</em> se on. Oktaavialan kanssa tarkoitetaan täsmälleen yhtä kosketinta: <code>C4</code> ei ole mikä tahansa C, vaan keski-C.
      </p>
      <ul class="k-physics-list">
        <li><strong>Jokainen oktaaviala alkaa C:stä:</strong> Oktaavinumero on voimassa <code>C</code>:stä <code>H</code>:hon ja vaihtuu vasta seuraavassa C:ssä. Siksi <code>H3</code> on heti <code>C4</code>:n <em>alapuolella</em>, ei sen yläpuolella.</li>
        <li><strong>Kansainvälinen merkintä:</strong> Keski-C on <code>C4</code> ja viritysääni A on <code>A4</code> = 440 Hz. Oktaavia ylempänä on <code>C5</code>, oktaavia alempana <code>C3</code>. Piano ulottuu <code>A0</code>:sta <code>C8</code>:aan.</li>
        <li><strong>Perinteinen merkintä (myös Suomessa, Helmholtzin mukaan):</strong> Isot ja pienet kirjaimet sekä viivat. <code>C</code> (suuri oktaavi) = C2, <code>c</code> (pieni oktaavi) = C3, <code>c'</code> (yksiviivainen oktaavi) = C4, <code>c''</code> (kaksiviivainen) = C5, <code>c'''</code> (kolmiviivainen) = C6. Suuren oktaavin alapuolella ovat <code>C₁</code> (kontraoktaavi, = C1) ja <code>C₂</code> (subkontraoktaavi, = C0).</li>
        <li><strong>Miksi isoja ja pieniä kirjaimia?</strong> Nimet ovat peräisin vanhasta saksalaisesta urkutabulatuurista: matalat sävelet kirjoitettiin isoilla kirjaimilla, korkeammat pienillä, ja jokainen seuraava oktaavi sai viivan kirjaimen päälle – siitä ”yksiviivainen”, ”kaksiviivainen” ja niin edelleen. Muistisääntö pienille kirjaimille: viivojen määrä + 3 = oktaavinumero.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>F-avain: C2, C3, C4</h5>
          <p>Kolme C:tä oktaavin välein: <code>C2</code> 2. apuviivalla alhaalla, <code>C3</code> 2. välissä ja <code>C4</code> 1. apuviivalla ylhäällä.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-avain: C4, C5, C6</h5>
          <p>G-avain jatkaa siitä: <code>C4</code> 1. apuviivalla alhaalla, <code>C5</code> 3. välissä ja <code>C6</code> 2. apuviivalla ylhäällä.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Pianon kaikki oktaavialat yhdellä silmäyksellä:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktaavi 0</strong> (subkontraoktaavi, <code>C₂ – H₂</code>): vain pianon kolme matalinta kosketinta, <code>A0</code>:sta alkaen (27,5 Hz).</li>
        <li><strong>Oktaavi 1</strong> (kontraoktaavi, <code>C₁ – H₁</code>): syvimmät bassosävelet, esim. kontrabasson ja bassokitaran matala <code>E1</code> (41 Hz).</li>
        <li><strong>Oktaavi 2</strong> (suuri oktaavi, <code>C – H</code>): esim. sellon C-kieli ja kitaran matala <code>E2</code>.</li>
        <li><strong>Oktaavi 3</strong> (pieni oktaavi, <code>c – h</code>): miesäänten ydinalue; viulun matalin sävel on <code>G3</code>.</li>
        <li><strong>Oktaavi 4</strong> (yksiviivainen oktaavi, <code>c' – h'</code>): keski-C ja viritysääni <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktaavi 5</strong> (kaksiviivainen oktaavi, <code>c'' – h''</code>): korkeat naisäänet, huilu ja viulu.</li>
        <li><strong>Oktaavi 6</strong> (kolmiviivainen oktaavi, <code>c''' – h'''</code>): pikkolo ja sopraanon huippusävelet – Yön kuningatar laulaa <code>F6</code>:een asti.</li>
        <li><strong>Oktaavi 7</strong> (neliviivainen oktaavi, <code>c'''' – h''''</code>), ja sen jälkeen enää <code>C8</code>, pianon korkein kosketin.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Tässä sovelluksessa:</strong> Nuottien alla olevat nimet noudattavat asetusten kohtaa ”Sävelnimet”: ”Suomalainen” näyttää <code>c'</code>, <code>fis''</code>, <code>H</code>; ”Kansainvälinen” näyttää <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Tarkkana koskettimistojen ja musiikkiohjelmien kanssa:</strong> Jotkin ohjelmat ja soittimet (esim. Ableton Live tai Yamahan koskettimistot) kutsuvat keski-C:tä nimellä <code>C3</code> eikä <code>C4</code>. MIDI-numero on yksiselitteinen: keski-C on aina nuotti 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Kolme pääavainta (ja erikoisavaimet)</span>
        <span class="k-ratio-chip">G-avain • F-avain • Alttoavain</span>
      </div>
      <h4>Kolme ikkunaa samaan koskettimistoon</h4>
      <p>
        Hohtava oranssi viiva korostaa jokaisen avaimen <strong>kiintopistesävelen</strong>. Paina yksi maamerkki mieleesi, niin luet kaikki muut viivat ja välit nopeasti.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-avain (diskanttiavain)</h5>
          <p>Sisempi kierre kiertyy suoraan <strong>alhaalta 2. viivan = G4</strong> ympärille. Käytössä lauluäänillä (sopraano ja altto), viululla, huilulla, trumpetilla, kitaralla ja pianon oikealla kädellä.</p>
          <p><strong>Muistilauseet (alhaalta ylös):</strong> viivat <em>E4 – G4 – H4 – D5 – F5</em> (”Eilen Gorilla Harjoitteli Didgeridoolla Fuugaa”); välit <em>F4 – A4 – C5 – E5</em> (”Flamingo Antoi Cecilialle Eväät”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Kuuntele kiintopiste G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>F-avain (bassoavain)</h5>
          <p>Kaksi pistettä ovat <strong>alhaalta 4. viivan = F3</strong> molemmin puolin. Käytössä pianon vasemmalla kädellä, sellolla, kontrabassolla, bassokitaralla, pasuunalla, fagotilla ja matalilla lauluäänillä.</p>
          <p><strong>Muistilauseet (alhaalta ylös):</strong> viivat <em>G2 – H2 – D3 – F3 – A3</em> (”Gorilla Halaa Delfiiniä, Flamingo Auttaa”); välit <em>A2 – C3 – E3 – G3</em> (”Anna Cecilialle Eväät, Gorilla!”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Kuuntele kiintopiste F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Alttoavain (C-avain)</h5>
          <p>Keskikohta osoittaa suoraan <strong>3. viivaan (aivan keskellä) = keski-C (C4)</strong>. Alttoviulun tavallinen avain, jota käytetään myös vanhoissa laulu- ja yhtyepartituureissa.</p>
          <p><strong>Symmetrian niksi:</strong> Koska <code>C4</code> on täsmälleen keskellä, ylöspäin tulevat <em>E4</em> (4. viiva) ja <em>G4</em> (5. viiva) ja alaspäin <em>A3</em> (2. viiva) ja <em>F3</em> (1. viiva).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Kuuntele kiintopiste C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Sama keski-C (C4) yhdistää kaikki kolme avainta:</strong> <strong>G-avaimella</strong> C4 on 1. apuviivalla <em>alhaalla</em>, <strong>alttoavaimella</strong> aivan <em>keskellä (3. viiva)</em> ja <strong>F-avaimella</strong> 1. apuviivalla <em>ylhäällä</em>!</div>
        <div><strong>Erikoisavaimia:</strong> <strong>Tenoriavain</strong> siirtää saman C-avaimen 4. viivalle sellon, fagotin ja pasuunan korkeita kohtia varten, ja oktaaviavaimet (G-avain, jonka ala- tai yläpuolella on pieni 8) siirtävät kitaran tai pikkolon tasan oktaavilla ilman apuviivojen tungosta.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Luku kolmelle apuviivalle asti</span>
        <span class="k-ratio-chip">±3 apuviivaa</span>
      </div>
      <h4>Viivaston ylä- ja alapuolelle ilman hidasta laskemista</h4>
      <p>
        Kun nuotit nousevat 5. viivan yläpuolelle tai laskevat 1. viivan alapuolelle, lyhyet vaakaviivat eli <strong>apuviivat</strong> jatkavat viivastoa juuri näiden nuottien kohdalla. Harjoitus kattaa enintään <strong>3 apuviivaa kumpaankin suuntaan</strong> – alueen, jota tarvitset oikeissa orkesteri-, bändi- ja pianonuoteissa.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>G-avain: ±3 apuviivaa</h5>
          <p>Vasemmalla: 3., 2. ja 1. apuviiva alhaalla (<code>F3 – A3 – C4</code>); keskellä: 3. viiva <code>H4</code>; oikealla: 1., 2. ja 3. apuviiva ylhäällä (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>F-avain: matala laajennus ja korkeat kohdat</h5>
          <p>Viivaston alapuolella 3 apuviivaa ulottuvat <code>E2 – C2</code>:n kautta matalaan <code>A1</code>:een; yläpuolella keski-C:stä (<code>C4</code>) <code>E4</code>:ään ja <code>G4</code>:ään.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Opettele 2 ”poijua” viivaston ulkopuolelta:</strong> Älä laske jokaista viivaa alusta, vaan paina mieleesi 1. ja 2. apuviiva (esim. <code>C4</code> ja <code>A3</code> G-avaimen alapuolella; <code>A5</code> ja <code>C6</code> yläpuolella) ja lue niistä viereiset askeleet ylös tai alas.</li>
        <li><strong>Huomaa hypyt viivalta viivalle ja välistä väliin:</strong> Hyppy apuviivalta suoraan seuraavalle on aina <strong>terssi</strong> (aivan kuten kolmisoinnuissa!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Etumerkit ja merkintätavat</span>
        <span class="k-ratio-chip">♯ • ♭ • H ja B</span>
      </div>
      <h4>Mustat koskettimet, enharmonia sekä suomalaiset ja kansainväliset nimet</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ Fis4 / Ges4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B4 (B♭4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Ylennysmerkki (<code>♯</code>):</strong> Nostaa säveltä <strong>1 puolisävelaskelen</strong> (yksi kosketin oikealle). <code>F</code>:stä tulee <code>Fis</code>.</li>
            <li><strong>Alennusmerkki (<code>♭</code>):</strong> Laskee säveltä <strong>1 puolisävelaskelen</strong> (yksi kosketin vasemmalle). <code>G</code>:stä tulee <code>Ges</code>.</li>
            <li><strong>Enharmoninen vastaavuus:</strong> Pianossa <code>Fis</code> ja <code>Ges</code> ovat täsmälleen sama kosketin – kirjoitustapa kertoo, mihin suuntaan harmonia purkautuu.</li>
            <li><strong>Vinkki sävelnimiin:</strong> Suomessa valkoisen koskettimen sävel on <strong>H</strong> ja puolisävelaskelen matalampi sen vieressä <strong>B</strong>. Kansainvälisesti samat sävelet ovat B ja B♭! Voit vaihtaa merkintätapaa milloin tahansa <em>asetuksissa</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Etumerkinnät ja nuotinluku</span>
        <span class="k-ratio-chip">Yhteiset ♯/♭ + ♮</span>
      </div>
      <h4>Kun etumerkit koskevat koko viivastoa</h4>
      <p>
        Etumerkkiä <code>♯</code> tai <code>♭</code> ei paineta jokaisen nuotin eteen, vaan etumerkintä on heti <strong>avaimen vieressä</strong> ja muuttaa samannimiset sävelet itsestään <strong>kaikissa oktaaveissa</strong>, ellei palautusmerkki (<code>♮</code>) kumoa sitä.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Ylennysmerkkisävellajit (järjestys: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p><strong>D-duurissa (2♯)</strong> jokainen kirjoitettu <code>F</code> soitetaan <code>Fis</code>:nä ja jokainen <code>C</code> <code>Cis</code>:nä – vasta kolmannen nuotin edessä oleva <code>♮</code> palauttaa valkoisen <code>F</code>:n.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Alennusmerkkisävellajit (järjestys: B – Es – As – Des – Ges – Ces)</h5>
          <p><strong>Es-duurissa (3♭)</strong> <code>B</code>, <code>Es</code> ja <code>As</code> ovat voimassa heti alusta ja koskevat jokaista vastaavaa viivaa ja väliä, kunnes palautusmerkki (<code>♮</code>) kumoaa ne.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Miten ääni ja sävelet syntyvät</span>
        <span class="k-ratio-chip">noin 343 m/s</span>
      </div>
      <h4>Värähtelevästä ilmasta siniaalloksi</h4>
      <p>
        Kun näppäät kitaran kieltä tai hyräilet, jokin liikkuu nopeasti edestakaisin. Pienet värähdykset tönivät ilman hiukkasia – ja paineaalto kulkee huoneen läpi noin <strong>343 metriä sekunnissa</strong>. Kun aalto osuu korvaasi, tärykalvo värähtelee täsmälleen samassa rytmissä ja aivosi tekevät siitä musiikkia.
      </p>
      <p>
        Kuvittele keinu, joka liikkuu pehmeästi edestakaisin nykimättä: kun piirrät tämän tasaisen liikkeen ajan mukaan, saat <strong>siniaallon</strong> (<em>sinikäyrän</em>). Se on luonnon puhtain rakennuspalikka – vain <strong>yksi ainoa taajuus</strong> ilman mitään lisää. Oikeat soittimet värähtelevät monimutkaisemmin, koska niissä yhdistyy monta aaltoa yhtä aikaa.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Puhdas siniaalto (1 taajuus)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Tasainen S-käyrä ilman kulmia – kuulostaa puhtaalta ja neutraalilta, kuin äänirauta tai hiljainen vihellys.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Todellinen sävel (perusääni + yläsävelet)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Monta siniaaltoa päällekkäin. Juuri huiput ja laaksot antavat jokaiselle soittimelle sen oman äänen.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertsi (Hz) = nopeus</strong>
          <span><code>65 Hz</code> (matala <code>C2</code>) värähtelee 65 kertaa sekunnissa – ilmassa <strong>5,24 metrin</strong> aalto! <code>440 Hz</code> (<code>A4</code>) on enää vain <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktaavi = kaksinkertainen nopeus</strong>
          <span>Korvasi seuraa suhteita eikä hertsejä: hyppy <code>220 → 440 Hz</code> (+220 Hz) ja hyppy <code>440 → 880 Hz</code> (+440 Hz) tuntuvat täsmälleen yhtä suurilta – 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitudi = voimakkuus</strong>
          <span>Se, kuinka voimakkaasti aalto heilahtelee (desibelit, dB), määrää äänen voimakkuuden mutta ei muuta sävelkorkeutta lainkaan.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Aallon muoto = sointiväri</strong>
          <span>Pyöreä aalto = pehmeä ja huilumainen. Sahalaitainen aalto = terävä ja kirkas kuin trumpetti tai säröllä soiva kitara.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Kuuntele – oktaavihyppyjä ja aaltomuotoja sävelellä C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Puhdas siniaalto</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Kolmioaalto (pehmeämpi)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sahalaita-aalto (terävä)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Taajuusspektri</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Soinnin sormenjälki: mitä sävelen sisällä oikeastaan on?</h4>
      <p>
        Kun piano ja kitara soittavat täsmälleen saman <code>C4</code>:n, erotat ne silmänräpäyksessä – vaikka sävelkorkeus on sama! Salaisuus on niiden <strong>taajuusspektri</strong>: jokainen todellinen sävel on joukko siniaaltoja, jotka soivat yhtä aikaa.
      </p>
      <p>
        Ajattele spektriä (kuin musiikkisovelluksen taajuuspylväitä) äänen röntgenkuvana: vasemmassa reunassa on perusääni (<code>1×</code>), ja siitä oikealle ovat sen nopeammat yläsävelet (<code>2×</code>–<code>10×</code>). Valitse alta sointi, niin näet ja kuulet sen reseptin:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Puhdas siniääni:</strong> Vain yksi yksinäinen pylväs kohdassa 1× – ei yhtään yläsäveltä. Kuulostaa erittäin puhtaalta, melkein steriililtä, ilman korkeampien taajuuksien väriä.">▶ Siniaalto (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Vahva perusääni ja pyöreitä matalia yläsäveliä, jotka vaimenevat ylöspäin tasaisesti – siitä tulee pianon täysi, lämmin runko.">▶ Pianosample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Kitara (sample):</strong> Näppäillyissä kielissä on selvästi enemmän energiaa keski- ja yläpylväissä – siellä asuvat kirkas napsahdus ja näppäyksen aluke.">▶ Kitarasample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Jouset (sample):</strong> Jousi pitää myös korkeat yläsävelet (6×–10×) jatkuvasti liikkeessä – siitä syntyy silkkinen hohto, joka kuuluu vaivatta läpi miksin.">▶ Jousisample (C4)</button>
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
          <strong>Puhdas siniääni:</strong> Vain yksi yksinäinen pylväs kohdassa 1× – ei yhtään yläsäveltä. Kuulostaa erittäin puhtaalta, melkein steriililtä, ilman korkeampien taajuuksien väriä.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Alabasso ja basso (20 – 250 Hz)</strong>
          <span>Basarit, bassolinjat, matala perusta. Pitkiä aaltoja, jotka tunnet usein rinnassasi ennen kuin ehdit eritellä niitä.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Keskialue ja lämpö (250 Hz – 2 kHz)</strong>
          <span>Laulu, pianon runko, kitarasoinnut. Tämä alue tuo täyteläisyyttä – liika kuulostaa laatikkomaiselta.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Preesens ja terä (2 – 6 kHz)</strong>
          <span>Konsonantit (”T”, ”K”), plektran naksahdukset, virvelin napsahdus. Ihmiskorva on juuri tässä erityisen herkkä.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ilma ja hohto (6 – 20 kHz)</strong>
          <span>Symbaalien sihinä, laulun hengitys, hieno yläkimallus ihmisen kuulon ylärajaan asti.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Vuorovaikutteinen aaltolaboratorio</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pysäytä aalto</button>
      </div>
      <h4>Katso, miten kaksi aaltoa yhdistyy</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Katkoviivat merkitsevät <strong>perussävelen (vihreä) yhtä kokonaista jaksoa</strong>. Sen alla on <strong>2. sävel (oranssi)</strong> – ja alimpana 3. raita piirtää niiden <strong>yhteisen aallon</strong> juuri sellaisena kuin se osuu tärykalvoosi.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_FI["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktaavi (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvintti (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvartti (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">S. terssi (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">P. terssi (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">S. seksti (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">P. sekunti (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Luonnon oma asteikko</span>
        <span class="k-ratio-chip">1×–12× perusääni</span>
      </div>
      <h4>Seisovat aallot ja yläsävelsarja (1.–12. osasävel)</h4>
      <p>
        Kun kitaran kieli on kiinni molemmista päistä ja näppäät sitä, päiden on pysyttävä paikallaan. Siksi kieli värähtelee yhtenä kokonaisena kaarena JA jakautuu samalla puolikkaisiin (2× nopeammin), kolmasosiin (3× nopeammin), neljäsosiin (4×)… Yksi ainoa sävel kätkee siis sisäänsä kokonaiset yläsävelten tikapuut!
      </p>
      <p>
        Napauta alla olevia ruutuja! Huomaa violetilla korostetut sävelet <strong>7</strong> ja <strong>11</strong> (kuuluisa ”alppitorven fa”): ne osuvat <em>pianon koskettimien väliin</em> – raakoja luonnonsäveliä.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_FI.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Osasävel nro ${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Miksi duuri tuntuu niin tukevalta:</strong> Osasävelet <strong>4 : 5 : 6</strong> muodostavat itsestään kirkkaan duurisoinnun jo sarjan alkupäässä. Puhdas mollisointu on piilossa paljon korkeammalla, kohdassa <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_FI.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Koko sarja (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Duurin ydin (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollin ydin (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustinen huojunta</span>
        <span class="k-ratio-chip">Ero hertseinä = sykäystä sekunnissa</span>
      </div>
      <h4>Huojuvat aallot: kielten viritys korvakuulolta</h4>
      <p>
        Soita kaksi lähes samaan korkeuteen viritettyä kieltä, niin aaltojen huiput osuvat hetkeksi päällekkäin (kaksinkertainen amplitudi, siis voimakkaammin) ja kumoavat sitten toisensa (hetken hiljempaa). Tätä hidasta ”vau-vau-vau”-sykintää kutsutaan <strong>huojunnaksi</strong>. Sykäysten määrä sekunnissa on täsmälleen sävelten <strong>ero hertseinä</strong> – kun kielet ovat vireessä, huojunta katoaa!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · täysin tasainen)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 sykäystä/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · nopea väreily)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · karhea kitka)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Viritysjärjestelmät ja pianon kompromissi</span>
        <span class="k-ratio-chip">+23,5 sentin ero</span>
      </div>
      <h4>Miksi mikään piano maailmassa ei ole ”täysin puhdas”</h4>
      <p>
        Matematiikan omituisuus: kun pinoat 12 laskennallisesti puhdasta kvinttiä (3:2), menet noin <strong>23,5 senttiä</strong> yli 7 puhtaan oktaavin! Jos piano viritetään täysin puhtaaksi C-duurissa, kaukaiset sävellajit kuten Fis-duuri kuulostavat pahasti epävireisiltä.
      </p>
      <p>
        Nykymusiikin nerokas ratkaisu on <strong>tasavireinen viritys</strong>: oktaavi jaetaan 12 täysin yhtä suureen askeleeseen. Jokainen kappale toimii nyt missä sävellajissa tahansa – mutta pianon suuri terssi (C–E) on <strong>14 senttiä suurempi</strong> kuin luonnonpuhdas. Vertaa laskennallista puhdasta viritystä todellisiin studiopianon sampleihin:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Puhdas viritys (5:4)</h5>
          <p>Ei lainkaan huojuntaa – sulautuu pehmeästi yhteen, mutta ei toimi puhtaasti kaikissa sävellajeissa:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Luonnonpuhdas terssi (5:4 · tasainen)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Puhdas C-duurikolmisointu</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / tasavireinen (+14 ct)</h5>
          <p>Todellisia studiopianon sampleja: kevyttä väreilyä – soi hyvin kaikissa 12 sävellajissa:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianon terssi (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Pianon C-duuri (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_FI(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_FI
    : RHYTHM_INSTRUMENTS_DATA_FI.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Miten lyömäsoittimet jakavat saman grooven (taajuuksien työnjako):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Jokaisella soittimella on oma kaistansa, joten groove pysyy selkeänä: <strong>basari</strong> alhaalla, <strong>virveli</strong> keskialueella ja <strong>hi-hat ja shaker</strong> kimaltavat ylhäällä.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Bändigroove (basari + virveli + hi-hat + shaker)</button>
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
      <p><strong>Rooli:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_FI() {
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
}
function renderSingAndPlayReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Miksi koordinaatio takkuaa</span>
        <span class="k-ratio-chip">Automaatio ja huomio</span>
      </div>
      <h4>Miksi laulaminen soittaessa tuntuu aluksi niin vaikealta</h4>
      <p>
        Heti kun soitat ja laulat yhtä aikaa, kaksi erillistä järjestelmää jakaa saman sykkeen: <strong>kätesi</strong> (liikemuisti, soinnut, komppaus) ja <strong>äänesi</strong> (hengitys, sävelkorkeus, sanat). Työmuisti ei pysty ohjaamaan tarkasti kahta <em>aivan uutta</em> kuviota yhtä aikaa.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Ainakin toisen täytyy kulkea itsestään</strong> Kun ääni ja kädet törmäävät, aivosi ohjaavat vielä molempia tietoisesti. Ratkaisu: harjoittele säestystä (tai laulumelodiaa), kunnes se kulkee itsestään kuin portaiden nousu.
        </div>
        <div class="physics-fact-item">
          <strong>Rytmi ennen sävelkorkeutta</strong> Useimmat jumit johtuvat rytmistä, eivät vääristä sävelistä! Kun tavu osuu lyöntien väliin, kädet pysähtyvät – ellei molempia rytmejä ole selvitetty ensin.
        </div>
        <div class="physics-fact-item">
          <strong>Hyräile ensin ”la” tai ”duu”</strong> Sanojen muistaminen vie valtavasti kapasiteettia. Kun hyräilet melodian ensin yhdellä neutraalilla tavulla, huomio vapautuu sävelkorkeuteen ja grooveen.
        </div>
        <div class="physics-fact-item">
          <strong>Yksi yhteinen sisäinen syke</strong> Anna jalan kevyen naputuksen tai metronomin olla pomo – ääni ei juokse käden perässä eikä käsi odota ääntä; <em>molemmat</em> lukittuvat sykkeeseen.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Näin harjoittelet tehokkaasti: 5 askelta</span>
        <span class="k-ratio-chip">Askel askeleelta</span>
      </div>
      <h4>Toimiva viiden askelen harjoitus mihin tahansa kappaleeseen</h4>
      <p>
        Älä aloita aina ensimmäisestä tahdista ja kompastu joka kerta samaan kohtaan, vaan jaa koordinaatio hetkeksi viiteen tarkkaan askeleeseen:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Juttelutesti (kädet kulkemaan itsestään):</strong> Kierrätä pelkkää groovea tai sointukuviota 1–2 minuuttia, kunnes pystyt samalla laskemaan ääneen kahteenkymmeneen tai juttelemaan sujuvasti. Jos kädet takeltelevat puhuessa, harjoittele soitinta ensin 5 minuuttia yksin.
        </li>
        <li>
          <strong>2. Puhu sanat rytmissä:</strong> Soita soinnut ja <strong>puhu sanat tarkasti tahdissa</strong> yhdellä mukavalla korkeudella. Ilman melodiaa tunnet heti, mitkä tavut osuvat iskuille ja mitkä lyöntien väliin.
        </li>
        <li>
          <strong>3. Merkitse kiintopisteet:</strong> Merkitse tarkat kohtaamispaikat: <em>”Peukalon bassosävel osuu sanaan ’yö’”</em> tai <em>”sana ’vapaa’ osuu ylöslyöntiin kakkosen ja kolmosen väliin”</em>. Selvien ankkurien ympärillä aivot koordinoivat saumattomasti!
        </li>
        <li>
          <strong>4. Riisu soinnut ja kierrätä 1–2 tahtia:</strong> Aloita <strong>yhdellä sointulyönnillä ykkösellä</strong> ja laula vapaasti sen päällä. Kun se on varmaa, lisää kolmonen ja palauta sitten koko komppi tai murtosointu – aina tiukoissa 1–2 tahdin silmukoissa!
        </li>
        <li>
          <strong>5. Hidastus (60 %) ja ”haamulaulu”:</strong> Puolita tempo lähes kokonaan. Hankalissa kohotahdeissa muodosta melodia ensin äänettömästi huulilla tai mielessäsi samalla kun soitat, hyräile seuraavalla kierroksella hiljaa ja laula sitten täydellä äänellä.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Itsenäisyysharjoituksia joka päivälle</span>
        <span class="k-ratio-chip">Kokeile heti</span>
      </div>
      <h4>6 kohdennettua harjoitusta koordinaatioon ja itsenäisyyteen</h4>
      <p>
        Vain 5–8 minuuttia yhtä tai kahta näistä ennen omia kappaleita vahvistaa itsenäisyyttä paljon nopeammin kuin sinnikäs toistaminen:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Harjoitus 1 – Puhu ja laske:</strong> Soita tasaista neljän soinnun kulkua (<code>I – V – vi – IV</code>) rauhallisella kompilla ja lue samalla kappale tekstiä ääneen tai laske takaperin 20:stä 1:een. Sääntö: groove ei saa horjua milliäkään.
        </li>
        <li>
          <strong>Harjoitus 2 – Ykkösen ankkuri:</strong> Soita jokainen sointu kerran ykkösellä (pitkänä kokonuottina) ja laula koko säkeistö sen päällä. Kehittää fraseerausta, hengityksen hallintaa ja kiireettömiä soinnunvaihtoja.
        </li>
        <li>
          <strong>Harjoitus 3 – Viritys bordunaan:</strong> Pidä soittimellasi avointa perussävelen ja kvintin bordunaa (<code>C3 + G3</code>) ja laula sen päällä melodioita tai intervalleja. Kehittää äänen itsenäisyyttä ilman, että vasen käsi häiritsee.
        </li>
        <li>
          <strong>Harjoitus 4 – Ennakot ja ”4 ja” -ansa:</strong> Popissa ja soulissa laulu alkaa usein puoli iskua <em>etuajassa</em> (kohdassa <code>4 ja</code>), kun kitara tai piano vaihtaa vasta ykkösellä. Taputa tasaisia neljäsosia ja laula fraaseja, jotka alkavat täsmälleen ”ja”-kohdasta.
        </li>
        <li>
          <strong>Harjoitus 5 – Liikkuva basso ja pitkä laulusävel:</strong> Soita yksinkertaista bassokulkua (esim. <code>C – F – G – C</code>) ja pidä laulaen yhtä säveltä (<code>G</code>, joka on F:n päällä hetken nooni) – tai toisin päin: pidä yhtä sointua ja laula asteikkoja rauhassa ylös ja alas.
        </li>
        <li>
          <strong>Harjoitus 6 – 20 sekunnin puhelintesti:</strong> Äänitä puhelimella yksi lyhyt silmukka ja kuuntele se heti. Ulkopuolelta kuulet heti piilossa olleet pudonneet iskut ja kiirehtimisen.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Harjoitus 1: groove puheen alle</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Harjoitus 3: borduna + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Harjoitus 4: syke ja ennakko</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Harjoitus 5: liikkuva basso, pitkä sävel</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Soitinkohtaisia vinkkejä ja tavallisia ansoja</span>
        <span class="k-ratio-chip">Kitara, piano ja laulu</span>
      </div>
      <h4>Vinkkejä, jotka säästävät viikkojen turhautumiselta</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Kitara: pidä heiluri liikkeessä</strong> Lyöntikäsi on katkeamaton metronomin heiluri (<em>alas – ylös – alas – ylös</em>). Älä pysäytä kättä edes tauoissa tai laulun synkopoiduissa kohotahdeissa – anna sen kulkea kielten ohi ilmassa.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: yksi rytmikerros kerrallaan</strong> Aloita pelkästään <em>vasemman käden pohjasävelillä ykkösellä + laululla</em>. Lisää sitten oikean käden rauhalliset kolmisoinnut iskuille 1 ja 3. Vilkas kahdeksasosakomppi tai vastaäänet tulevat vasta aivan lopuksi.
        </div>
        <div class="physics-fact-item">
          <strong>Transponoi mukavaan äänialaan</strong> Ponnistelu liian korkeilla sävelillä sekoittaa heti myös käsien koordinaation. Käytä rohkeasti <strong>capoa</strong> tai transponoi ±2 puolisävelaskelta, niin ääni kantaa vaivatta.
        </div>
        <div class="physics-fact-item">
          <strong>Suunnittele hengitykset kuin nuotit</strong> Kompastukset osuvat usein juuri säkeiden väliin eikä keskelle tahtia! Varaa ennen kertosäkeen alkua yksi tarkoituksellinen neljäsosan hengitys samalla, kun soitin jatkaa tasaisesti alla.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscherin lisävinkki:</strong> Kokeile harjoituksissa <strong>Solmisaatio</strong> ja <strong>Melodiat</strong> laulaa haettu sävel ääneen <em>ennen</em> kuin napautat kosketinta – näin korva, ääni ja kädet kytkeytyvät yhdeksi refleksiksi.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Ihmisääni</span>
        <span class="k-ratio-chip">Ensimmäinen soitin</span>
      </div>
      <h4>Miten ihmisen ääni synnyttää soinnin</h4>
      <p>Äänessäsi on kolme mekaanis-akustista järjestelmää yhdessä elävässä soittimessa. Toisin kuin kitaralla tai huilulla, sen ”runko” muuttaa muotoaan millisekunneissa – ja muovaa yhtä aikaa sävelkorkeutta, voimakkuutta, yläsäveliä sekä vokaaleja ja konsonantteja.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Voimanlähde (hengitys ja tuki)</strong> Sisäänhengityksessä <em>pallea</em> laskeutuu ja antaa keuhkoille tilaa. Laulaessa vatsa- ja kylkivälilihakset säätelevät tasaista <em>äänihuulten alapuolista ilmanpainetta</em> (”hengitystuki”) – kurkkua ei puristeta.
        </div>
        <div class="physics-fact-item">
          <strong>2. Värähtelijä (kurkunpää ja äänihuulet)</strong> Kurkunpäässä on kaksi joustavaa <em>äänihuulta</em>. Ilmavirta tuo ne lempeästi yhteen ja avaa ne taas (100–1 000 kertaa sekunnissa, apuna <em>Bernoullin ilmiö</em>), ja syntyy raaka, yläsävelistä rikas surina.
        </div>
        <div class="physics-fact-item">
          <strong>3. Resonaattori (ääniväylä ja formantit)</strong> Nielu, suu ja nenäontelo suodattavat surinan. Kieli, leuka, huulet ja pehmeä kitalaki siirtävät akustisia resonanssihuippuja, <em>formantteja</em> – ja lämmin ”U” muuttuu kirkkaaksi ”I”:ksi.
        </div>
        <div class="physics-fact-item">
          <strong>4. Laulajan formantti (~3 000 Hz)</strong> Koulutetut klassiset laulajat keskittävät alanielua avartamalla energiaa noin 2,8–3,2 kilohertsin alueelle – juuri siihen, missä orkesterin spektrissä on aukko – ja yksi vahvistamaton oopperaääni kuuluu 80 soittimen yli!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Kuuntele kuoron vokaalisointu</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Rekisterit ja tekniikat</span>
        <span class="k-ratio-chip">Äänen värit</span>
      </div>
      <h4>Äänen rekisterit ja laulutekniikat</h4>
      <p>Äänesi muuttuu täysin sen mukaan, mitkä kurkunpään lihakset ovat mukana ja värähteleekö äänihuuli koko paksuudeltaan vai vain ohuesta reunastaan:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Rintaääni (modaalirekisteri, M1)</strong> Äänihuulten koko lihasmassa värähtelee. Syntyy lämmin, tukeva, yläsävelistä rikas ääni – luonnollinen puherekisterimme ja matalan ja keskialueen voima.
        </div>
        <div class="physics-fact-item">
          <strong>Pää-ääni ja falsetti (M2)</strong> Äänihuulet pitenevät ja ohenevat, ja lähinnä niiden herkät reunat värähtelevät. Ääni on kevyempi, huilumainen ja leijuva (sulava lyyrinen pää-ääni tai selvästi ilmava <em>falsetti</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Miksattu ääni (mix / voix mixte)</strong> Yhdistää rekisterit sulavasti <em>passaggion</em> (rekisterinvaihdoksen) yli. Tasapainoinen lihastyö pitää sointivärin yhtenäisenä matalalta korkealle ilman äkillistä murtumista.
        </div>
        <div class="physics-fact-item">
          <strong>Belttaus (pop, musikaali, gospel)</strong> Vie rintaäänen täyteläisyyden korkealle vahvan hengitystuen ja kirkkaiden vokaalien avulla – rohkea, suora preesens, tyypillisesti noin D5–F5:een (naiset) tai A4–C5:een (miehet) asti.
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> Rento, luonnollinen sävelkorkeuden ja voimakkuuden säännöllinen värinä, noin 5–7 Hz. Tuo lämpöä pitkiin säveliin ja auttaa sooloääntä erottumaan yhtyeestä.
        </div>
        <div class="physics-fact-item">
          <strong>Scat ja ylä-äänilaulu</strong> Jazzin <em>scat</em> jäljittelee puhallinsooloja rytmisillä tavuilla (”shuu-bi-duu”). <em>Ylä-äänilaulussa (kurkkulaulussa)</em> kielen tarkka asento vahvistaa kapean yläsävelen bordunan päällä, kunnes kaksi säveltä kuuluu yhtä aikaa!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Kuorosatsi (SATB)</span>
        <span class="k-ratio-chip">Stemmat ja äänialat</span>
      </div>
      <h4>Kuoron sisällä: SATB-stemmat ja äänialat</h4>
      <p>Sekakuorot kaikkialla maailmassa noudattavat <strong>SATB</strong>-jakoa – nimi tulee neljästä pää-äänestä ylhäältä alas. Suuret sinfoniakuorot jakavat jokaisen stemman usein vielä kahtia, I (korkeampi) ja II (matalampi), jolloin ääniä on kahdeksan: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopraano (S) • tavallinen ääniala C4–C6</strong> Korkein nais- tai lapsiääni. Kantaa yleensä päämelodiaa, sointujen ylimpiä säveliä ja kirkasta hohtoa.
        </div>
        <div class="physics-fact-item">
          <strong>Altto (A) • tavallinen ääniala F3–E5</strong> Matalampi nais- tai lapsiääni (tai kontratenori). Tuo soinnun sisään lämpöä (terssejä, septimejä, täyteläisiä pidätyksiä) aivan melodian alapuolella.
        </div>
        <div class="physics-fact-item">
          <strong>Tenori (T) • tavallinen ääniala C3–A4</strong> Korkea miesääni (kirjoitetaan usein G-avaimelle, soi oktaavia matalammalta!). Yhdistää ylä- ja alaosan laulavilla vastalinjoilla tai säteilevillä korkeilla sävelillä.
        </div>
        <div class="physics-fact-item">
          <strong>Basso (B) • tavallinen ääniala E2–E4</strong> Matalin miesääni ja kuoron akustinen ankkuri. Basson sävelet määräävät harmonian pohjan – kun bassot virittyvät yhteen, muu sointu asettuu heti paikalleen.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopraano, baritoni ja kontratenori</strong> Kolme tärkeää välialaa: <em>mezzo</em> (A3–A5, täyteläinen silta sopraanon ja alton välillä), <em>baritoni</em> (G2–G4, miesäänistä yleisin) ja <em>kontratenori</em> (miehen alttoala, joka syntyy harjoitetulla falsetilla ja pää-äänellä).
        </div>
        <div class="physics-fact-item">
          <strong>Muita kokoonpanoja</strong> <em>Naiskuorot (SSAA)</em> ja <em>mieskuorot (TTBB / barbershop)</em> pakkaavat äänet tiiviisiin, yläsävelistä rikkaisiin harmonioihin. Nykyisissä <em>a cappella</em> -yhtyeissä äänellä tehdyt lyömäsoittimet (beatbox) korvaavat rummut.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Sopraanon ääniala</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alton ääniala</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenorin ääniala</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Basson perusta</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonaatio ja kuuntelu</span>
        <span class="k-ratio-chip">Puhdas viritys</span>
      </div>
      <h4>Miksi a cappella -kuoro voi soida puhtaammin kuin piano</h4>
      <p>Pianot ovat <strong>tasavireisiä</strong>: niiden suuret terssit ovat noin 14 senttiä liian suuria (lähes seitsemäsosa puolisävelaskelesta), jotta kaikki kaksitoista sävellajia pysyvät käyttökelpoisina. Laulajia eivät sido nauhat eivätkä koskettimet.</p>
      <p>Hyvä kuoro mukautuu säestyksettä laulaessaan vaistomaisesti <strong>puhtaan virityksen suhteisiin</strong> (oktaavi 2:1, kvintti 3:2, suuri terssi 5:4). Kun suuri terssi asettuu paikalleen ilman huojuntaa, yhteiset yläsävelet vahvistavat toisiaan – ja koko sointu puhkeaa yhtäkkiä täydemmäksi ja kirkkaammaksi (”barbershop ring”).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Rakenna ääni kerrallaan (basso → sopraano)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Täysi SATB-kuorosointu</button>
        <button class="btn-tool" data-open-warmup="true">▶ Avaa 5 minuutin äänenavaus</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_FI = [{"key":"P1","symbol":"P1","name":"Puhdas priimi","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 tarkoittaa, että molemmat sävelet värähtelevät täsmälleen yhtä nopeasti. Kun 1. sävel tekee yhden värähdyksen, myös 2. sävel tekee yhden – ne ovat sama sävelkorkeus.","category":"pure","mood":"Täydellinen sulautuminen, lepopiste, samuus","physics":"Molemmilla sävelillä on täsmälleen sama taajuus (esim. 261,6 Hz ja 261,6 Hz). Niiden ääniaallot osuvat täysin päällekkäin.","songsAsc":"”One Note Samba” (säkeistön melodia yhdellä sävelellä), ”Thank You for the Music” (ABBA – alun kaksi ensimmäistä tavua)","songsDesc":"Mikä tahansa toistuva sävel rytmisissä koukuissa (esim. Lady Gagan ”Poker Face”, intro)"},{"key":"m2","symbol":"m2","name":"Pieni sekunti","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 tarkoittaa, että korkeampi sävel värähtelee vain hiukan nopeammin kuin matalampi. Huiput osuvat yhteen vasta joka 16. värähdyksellä (matalammalla sävelellä joka 15.) – välissä syntyy terävää huojuntaa.","category":"tension","mood":"Kireä, vaaniva, salaperäinen, kiirehtivä (johtosävel!)","physics":"Aallot tarvitsevat 16 värähdystä osuakseen taas yhteen. Koska molemmat sävelet ovat sisäkorvan basilaarikalvolla aivan vierekkäin, ne tuottavat selvästi kuuluvaa karheutta.","songsAsc":"”Tappajahain” teema (duu-dum…), ”Vaaleanpunainen pantteri” (alun kromaattinen askel), ”Für Elise” (aihe E–Dis–E)","songsDesc":"”Für Elise” (Beethoven – kaksi ensimmäistä säveltä E → Dis), ”Joy to the World” (ensimmäinen askel alaspäin)"},{"key":"M2","symbol":"M2","name":"Suuri sekunti","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 tarkoittaa, että matalamman sävelen 8 värähdystä vastaa korkeamman 9 värähdystä. Tarpeeksi lähellä tuntuakseen yhteenkuuluvalta, tarpeeksi avoin kuulostaakseen selvältä melodian askeleelta.","category":"major","mood":"Luonnollinen kävelyaskel, kertova, avoin, melodian alku","physics":"Suhde 9:8 syntyy luontevasti, kun kaksi puhdasta kvinttiä pinotaan päällekkäin ja laskeudutaan oktaavi. Se kuulostaa lempeältä askeleelta poispäin kotoa.","songsAsc":"”Paljon onnea vaan” (toisesta kolmanteen säveleen: ”Pal-JON ON-nea”), ”Jouluyö, juhlayö”, ”Jaakko kulta” (kaksi ensimmäistä säveltä C → D)","songsDesc":"”Yesterday” (The Beatles – ”Yes-ter-day”), ”Mary Had a Little Lamb”"},{"key":"m3","symbol":"m3","name":"Pieni terssi","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 tarkoittaa, että kun matalampi sävel värähtelee 5 kertaa, korkeampi värähtelee 6 kertaa. Tiivis, vakaa suhde, joka kuulostaa lämpimältä, pehmeältä ja hyvin ilmeikkäältä.","category":"minor","mood":"Mietteliäs, lämmin, kaihoisa, maanläheinen ja läheinen","physics":"Suhde 6:5 on yhä hyvin sulava (konsonoiva), mutta pienempi kuin suuri terssi – jokaisen mollisoinnun tunteen ydin.","songsAsc":"”Seven Nation Army” (The White Stripes – riffin ensimmäinen hyppy), ”Greensleeves”, ”Smoke on the Water” (ensimmäinen askel)","songsDesc":"Käen kukunta metsässä, ”Hey Jude” (The Beatles – ”Hey Jude”)"},{"key":"M3","symbol":"M3","name":"Suuri terssi","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 tarkoittaa, että ylemmän sävelen 5 värähdystä mahtuu tarkalleen perussävelen 4 värähdykseen. Koska 5 ja 4 ovat pieniä kokonaislukuja, sävelet sulautuvat kirkkaaksi, säteileväksi duurisoinniksi.","category":"major","mood":"Kirkas, ystävällinen, lämmin, itsevarma (jokaisen duurikolmisoinnun sydän)","physics":"Suhde 5:4 esiintyy luonnostaan yläsävelsarjan alkupäässä (5. osasävel) jokaisessa lauletussa tai näpätyssä sävelessä.","songsAsc":"”When the Saints Go Marching In”, ”Morning Has Broken” (Cat Stevens), ”Kumbaya”","songsDesc":"”Summertime” (Gershwin), ”Swing Low, Sweet Chariot”, Beethovenin 5. sinfonian alku"},{"key":"P4","symbol":"P4","name":"Puhdas kvartti","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 tarkoittaa, että kun matalampi sävel värähtelee 3 kertaa, korkeampi värähtelee 4 kertaa. Joka kolmannella aallonhuipulla sävelet lukittuvat taas yhteen!","category":"pure","mood":"Kutsuva, juhlava, fanfaarimainen, avoin","physics":"Puhtaan kvintin käännöksenä oktaavin sisällä kvartilla on selkeä suhde 4:3. Yksinään se kuulostaa kivenlujalta, mutta basson yläpuolella se haluaa usein laskeutua askeleen terssille.","songsAsc":"”Here Comes the Bride” (Wagnerin häämarssi), ”Harry Potter” (Hedwigin teeman ensimmäinen hyppy), ”Amazing Grace”","songsDesc":"”Eine kleine Nachtmusik” (Mozart – ensimmäinen intervalli), ”O Come, All Ye Faithful”"},{"key":"TT","symbol":"TT","name":"Tritonus (ylin. kvartti / väh. kvintti)","semitones":6,"ratio":"noin 45 : 32","ratioExplain":"45 : 32 tarkoittaa, että aaltojen on vaikea löytää yhteistä säveltä – ne osuvat yhteen vasta 32 ja 45 värähdyksen jälkeen. Korvamme kuulee tämän jatkuvan ristiaallokon rätisevänä jännitteenä!","category":"tension","mood":"Leijuva, salaperäinen, sähköistävä, purkautumaton","physics":"Jakaa pianolla oktaavin täsmälleen kahtia (6 puolisävelaskelta). Koska aaltomuodoilla ei ole yksinkertaista yhteistä jaksoa, syntyy selvä harmoninen kitka – se on dominanttiseptimisoinnun (V7) moottori.","songsAsc":"”Simpsonit”-teema (”The Simp-sons”), ”Maria” (West Side Story)","songsDesc":"”Black Sabbath” (avausriffi), ”YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Puhdas kvintti","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 tarkoittaa, että ylempi sävel värähtelee täsmälleen puolitoista kertaa (1,5×) niin nopeasti kuin perussävel. Kahteen pitkään aaltoon mahtuu kolme lyhyempää ilman huojuntaa – puhdasta vakautta!","category":"pure","mood":"Sankarillinen, voimakas, tukeva, kristallinkirkas (voimasointujen selkäranka)","physics":"Oktaavin jälkeen 3:2 on musiikin yksinkertaisin taajuussuhde. Tämän selkeyden ansiosta jopa voimakkaasti säröytynyt sähkökitara kuulostaa kvinteissä (voimasoinnuissa) tiukalta.","songsAsc":"”Tähtien sota” (pääteema), ”Tuiki, tuiki, tähtönen”, ”Also sprach Zarathustra” (2001)","songsDesc":"”Kiviset ja Soraset” (tunnari), ”Game of Thrones” (tunnusmelodia – ensimmäinen hyppy alaspäin)"},{"key":"m6","symbol":"m6","name":"Pieni seksti","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 tarkoittaa, että perussävelen 5 värähdystä vastaa ylemmän sävelen 8 värähdystä. Muoto tuntuu avaralta, kaartuvalta ja hieman kaihoisalta.","category":"minor","mood":"Kaipaava, dramaattinen, haikea, elokuvallisen romanttinen","physics":"Suuren terssin käännös (8:5). Siinä yhdistyvät melodian laaja kaari ja pehmeä molliväri.","songsAsc":"”The Entertainer” (Scott Joplin – kohotahdin jälkeen), ”In My Life” (The Beatles – kitaraintro)","songsDesc":"”Love Story” -teema (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Suuri seksti","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 tarkoittaa, että kun perussävel värähtelee 3 kertaa, ylempi sävel värähtelee 5 kertaa. Pienet kokonaisluvut antavat tälle suurelle hypylle erityisen lämpimän, laulavan hehkun.","category":"major","mood":"Keinuva, lämminhenkinen, maalaismaisen rauhallinen, kutsuva","physics":"Läheistä sukua pienelle terssille (sen käännös): suhde 5:3 tuntuu sulavalta, lyyriseltä ja luonnolliselta laulaa.","songsAsc":"”My Bonnie Lies Over the Ocean”, Nokturno Es-duuri op. 9 nro 2 (Chopin – alku), ”Dashing Through the Snow” (Jingle Bells)","songsDesc":"”The Music of the Night” (Oopperan kummitus), ”Man in the Mirror” (Michael Jackson – ”I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"Pieni septimi","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (luonnonsävelsarjassa 7 : 4) jää juuri vajaaksi oktaavin 2:1-nopeudesta. Tämä pieni vajaus antaa bluesille, soulille ja funkille niiden rennon vedon.","category":"tension","mood":"Bluesmainen, rento, sielukas, vetää kevyesti alaspäin","physics":"Esiintyy luonnostaan 7. osasävelenä (7:4). Se ei kuulosta kovalta, vaan pehmentää harmonian jäykkyyttä ja kuljettaa dominanttiseptimin grooveja.","songsAsc":"”The Winner Takes It All” (ABBA), ”Somewhere” (West Side Story – ”There’s a place for us”), alkuperäinen ”Star Trek” -teema","songsDesc":"”Watermelon Man” (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Suuri septimi","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 jää vain yhden pienen puolisävelaskeleen päähän suhteesta 16 : 8 (oktaavi 2:1!). Koska sävelet melkein – mutta eivät aivan – lukittuvat oktaaviksi, ne kimaltelevat terävää jännitettä.","category":"tension","mood":"Unenomainen ja täyteläinen (maj7-soinnussa) tai pureva ja jännittynyt (yksinään)","physics":"Vain puolisävelaskel oktaavin alapuolella (15:8). Yksinään se hankaa terävästi perussäveltä vasten, mutta duurikolmisoinnun ympäröimänä (Cmaj7) siitä tulee vaivatonta jazzin lämpöä.","songsAsc":"”Take On Me” (a-ha – kertosäkeen alku), ”Superman” (väliosa)","songsDesc":"”I Love You” (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Puhdas oktaavi","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 tarkoittaa, että ylempi sävel värähtelee täsmälleen kaksi kertaa niin nopeasti kuin alempi (puolet aallonpituudesta). Jokaiseen pitkään aaltoon mahtuu tarkasti kaksi lyhyttä – ne sulautuvat lähes yhdeksi säveleksi!","category":"pure","mood":"Avaruus, selkeys, täydellisyys – sama sävel korkeammalla tasolla","physics":"Taajuuden täsmällinen kaksinkertaistuminen (2:1). Kun naiset, miehet ja lapset laulavat ”samaa” melodiaa yhdessä, he laulavat luonnostaan oktaavin päässä toisistaan.","songsAsc":"”Somewhere Over the Rainbow” (Ihmemaa Oz), ”Singin’ in the Rain”","songsDesc":"”Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"Pieni nooni","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 tarkoittaa, että ylempi sävel värähtelee hieman yli kaksi kertaa niin nopeasti kuin perussävel (oktaavi + pieni sekunti). Hankala suhde tuottaa voimakkaan, tulisen harmonisen purevuuden.","category":"tension","mood":"Eksoottinen, dramaattinen, erittäin jännitteinen (flamenco ja muunnellut jazzhajotukset)","physics":"Oktaavi ja puolisävelaskel. Laajempi väli pehmentää kitkaa hieman pieneen sekuntiin verrattuna, mutta tumma terävyys säilyy.","songsAsc":"Jazzin muunnellut dominanttihajotukset (V7♭9) ja espanjalaisen flamencokitaran juoksutukset","songsDesc":"Elokuvamusiikin dramaattiset iskut"},{"key":"M9","symbol":"M9","name":"Suuri nooni","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 tarkoittaa, että kun syvä perussävel värähtelee 4 kertaa, ylempi sävel ehtii värähdellä 9 kertaa (yli kaksinkertaisella nopeudella). Laaja väli luo ilmavan, valoisan ja modernin värin.","category":"major","mood":"Ilmava, moderni, leijuva ja täyteläinen (popin ja neosoulin väri)","physics":"Oktaavi ja suuri sekunti (tai kaksi kvinttiä päällekkäin: C → G → D). Antaa add9- ja maj9-soinnuille hohtavaa leveyttä.","songsAsc":"”Every Breath You Take” (The Police – kitaran tunnusomainen murtosointukuvio ulottuu suoraan nooniin!)","songsDesc":"Popin ja R&B:n modernit pianohajotukset"}];
const CADENCE_ENCYCLOPEDIA_FI = [{"id":"authentic","category":"classic","name":"Klassinen kadenssi","formula":"I – IV – V – I","tag":"Perusta ja koti","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Kertoo kokonaisen tarinan neljässä tahdissa: **I (toonika)** esittelee kodin. **IV (subdominantti)** avaa oven ja lähtee matkaan. **V (dominantti)** luo johtosävelellään suurimman jännitteen, ja **I** tuo kaiken levollisesti perille.","songs":["”Twist and Shout” – The Beatles (I – IV – V)","”La Bamba” – Ritchie Valens","”Three Little Birds” – Bob Marley","Lukemattomat kansanlaulut ja ikivihreät"]},{"id":"plagal-amen","category":"classic","name":"Plagaalinen lopuke (”aamen-lopuke”)","formula":"I – IV – I","tag":"Lämmin ja juhlava","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Toisin kuin jännitteisessä dominantissa (**V**), **IV** asteen soinnussa ei ole terävää johtosäveltä, joka vetäisi perussäveleen. Siksi kulku **IV → I** ei palaa kotiin dramaattisesti, vaan laskeutuu lämpimästi ja pehmeästi. Se tunnetaan virsien lopun laulettuna ”aamenena”.","songs":["”Hey Jude” – The Beatles (lopun pitkä ”Na-na-na”, ♭VII–IV–I)","”Let It Be” – The Beatles (välisoitto F–C)","Perinteiset gospelin ja virsien loput (”aamen”)"]},{"id":"half-cadence","category":"classic","name":"Puolilopuke (avoin kysymys)","formula":"I – IV – ii – V","tag":"Ilmaan jäävä jännite","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Kun fraasi pysähtyy **dominantille (V)**, se toimii kuin kaksoispiste: ”…⁠odota, nyt se tulee!” Säkeistön tai esikertosäkeen lopussa puolilopuke saa kertosäkeen alun **I** asteella tuntumaan vapauttavalta.","songs":["Klassisten sonaattien teemat (Mozart, Haydn)","Lähes jokainen popin esikertosäe juuri ennen kertosäettä","”Oodi ilolle” – Ludwig van Beethoven (ensimmäisen säkeen loppu)"]},{"id":"pachelbel","category":"classic","name":"Pachelbelin sointukulku","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Barokista poppiin","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Nerokas bassolinja noin vuodelta 1700: basso laskeutuu ja hyppää säännöllisesti (**C → G → A → E → F → C → F → G**). Jokainen lenkki lukittuu saumattomasti seuraavaan, ja syntyy kahdeksan soinnun kierto, joka kuulostaa yhtä aikaa levolliselta ja loputtomasti eteenpäin kulkevalta.","songs":["”Kaanon D-duuri” – Johann Pachelbel","”Basket Case” – Green Day","”Memories” – Maroon 5","”Go West” – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Neljän soinnun pophymni","formula":"I – V – vi – IV","tag":"Popklassikko","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Todennäköisesti viimeisten 50 vuoden menestynein sointukulku! Sen salaisuus on keskellä piilevä **harhalopuke (V → vi)**, joka koskettaa heti. Ja koska loppu jää avoimelle **IV** asteelle, kaikki pysyy purkautumatta ja kierto voi jatkua loputtomiin.","songs":["”Let It Be” – The Beatles (säkeistö)","”Someone Like You” – Adele (kertosäe)","”With or Without You” – U2","”No Woman, No Cry” – Bob Marley","”Don’t Stop Believin’” – Journey"]},{"id":"doowop","category":"pop","name":"50-luvun / doo-wopin sointukulku","formula":"I – vi – IV – V","tag":"Soul ja retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Kirkkaasta toonikasta (**I**) harmonia liukuu hellästi **rinnakkaismolliin (vi)**, jonka kanssa sillä on kaksi yhteistä säveltä! Siitä **IV** ja **V** rakentavat vastustamattoman nostalgisen vedon takaisin alkuun.","songs":["”Stand By Me” – Ben E. King","”Every Breath You Take” – The Police","”Unchained Melody” – The Righteous Brothers","”Happiness Is a Warm Gun” – The Beatles (loppu)"]},{"id":"sad-pop","category":"pop","name":"Tunteikas mollista alkava kierto","formula":"vi – IV – I – V","tag":"Kaiho ja voima","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Tässä on juju: nämä ovat täsmälleen samat neljä sointua kuin kulussa ”I – V – vi – IV”, mutta kierto alkaa **rinnakkaismollista (vi)**! Mollialku muuttaa koko tunnelman aurinkoisesta optimismista synkän intensiiviseksi, ja silti **I** ja **V** vievät voimalla eteenpäin.","songs":["”Zombie” – The Cranberries (Em – C – G – D)","”Save Tonight” – Eagle-Eye Cherry","”Numb” – Linkin Park","”Despacito” – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Haikea mollisubdominantti","formula":"I – IV – iv – I","tag":"Elokuva ja nostalgia","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Yksi harmonian koskettavimmista käänteistä: ensin mennään toiveikkaasti **IV asteelle (F-duuri)**, mutta sitten juuri tämä sointu tummuu **iv asteeksi (f-molli)**. Ilmiön nimi on *modal interchange* (laina c-mollista). Samalla sävel **A** laskee puolisävelaskeleen **As**:ksi ja sulaa toonikan **G**:hen.","songs":["”In My Life” – The Beatles","”Don’t Look Back in Anger” – Oasis (esikertosäe F → Fm → C)","”Wake Me Up When September Ends” – Green Day","Disneyn klassiset balladit ja Hollywoodin kulta-ajan elokuvien loput"]},{"id":"creep-chromatic","category":"pop","name":"Kromaattisesti nouseva linja (”Creep”)","formula":"I – III7 – IV – iv","tag":"Sydänsurujen klassikko","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Kuuntele kätkettyä sisä-ääntä: **C-duurissa (I)** soi **G**, yllättävä duurisointu **E7 (III7)** nostaa sen **Gis**:ksi, **F-duuri (IV)** nousee edelleen **A**:han ja **f-molli (iv)** laskee sen kaihoisasti **As**:ään. Tämä huomaamaton melodialinja (**G → Gis → A → As**) pitää koko sointukulun koossa.","songs":["”Creep” – Radiohead","”The Air That I Breathe” – The Hollies","”Get Free” – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"”Royal Road” eli kuninkaantie (Ōdō shinkō)","formula":"IV – V – iii – vi","tag":"J-popin ja animen hymni","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Japanilaisessa popissa sitä kunnioitetaan sointukulkujen kuninkaantienä: se lähtee suoraan liikkeelle **IV** asteelta, kiihdyttää **V** asteen kautta, väistää sitten kokonaan **I** asteen ja liukuu **iii** ja **vi** asteelle. Koska täyttä purkausta ei tule, syntyy hengästyttävä, kohoava tunne.","songs":["”Kimi wa Rock o Kikanai” – Aimyon (J-pop, kertosäe)","”Never Gonna Give You Up” – Rick Astley (kertosäe)","Lukemattomat animetunnarit ja Nintendon teemat (esim. Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Dominantin pidätys ja purkaus (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Tyylikäs jännite","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"Soinnussa **Vsus4** dominanttisoinnun suurta terssiä (G-duurissa **H**) pidätetään, ja sen paikalla on kvartti (**C**). Tämä leijuva, metallinen jännite sulaa puolisävelaskeleen (**C → H**) alaspäin puhtaaseen **V** asteeseen ja purkautuu sitten **I** asteelle.","songs":["”Crazy Little Thing Called Love” – Queen","”Pinball Wizard” – The Who"]},{"id":"deceptive","category":"epic","name":"Harhalopuke","formula":"I – IV – V – vi","tag":"Tunteikas käänne","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Kulun **I – IV – V** jälkeen aivosi odottavat täydellä varmuudella vapauttavaa **I** asteen duurisointua. Johtosävel purkautuukin C:hen, mutta alla basso soittaa **A**:n eikä C:tä (tuloksena **a-molli**). Yllätys, joka nostaa kylmät väreet!","songs":["”Hallelujah” – Leonard Cohen (juuri kohdassa ”the minor fall, the major lift…”)","”Livin’ on a Prayer” – Bon Jovi","Elokuvamusiikin suuret huipennukset (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"”Mario-kadenssi” (voitonfanfaari)","formula":"I – ♭VI – ♭VII – I","tag":"Videopelit ja fanfaarit","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Kaksi uljasta duurisointua on lainattu suoraan muunnosmollista – **♭VI (As-duuri)** ja **♭VII (B-duuri)**. Kun basso marssii kokosävelaskelin ylös (**As → B → C**), syntyy heti voiton, seikkailun ja läpäistyn kentän riemu!","songs":["”Super Mario Bros.” – kentän läpäisyn fanfaari (Nintendo)","”With a Little Help from My Friends” – The Beatles / Joe Cocker (loppu)","”P.S. I Love You” – The Beatles ja areenarockin klassiset loput"]},{"id":"mixolydian-rock","category":"epic","name":"Stadionrockin kadenssi (miksolyydinen)","formula":"I – ♭VII – IV – I","tag":"Rock ja asenne","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Ei terävää johtosäveltä, ei koulukirjan jäykkyyttä: kun V asteen tilalla on **♭VII (C-duurissa B-duuri, jossa on B eikä johtosävel H)**, toonika saa maanläheisen, kapinallisen rocksoinnin (miksolyydinen). **I** asteelta pudotaan rennosti kokosävelaskel **♭VII** asteelle ja vyörytään **IV** asteen kautta voimalla kotiin.","songs":["”Sweet Child o’ Mine” – Guns N’ Roses","”Sympathy for the Devil” – The Rolling Stones","”Hey Jude” – The Beatles (kertosäkeen kierto)","”Royals” – Lorde"]},{"id":"andalusian","category":"epic","name":"Andalusialainen kadenssi","formula":"vi – V – IV – III7","tag":"Flamenco ja draama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Vuosisatojen intohimo neljässä soinnussa: basso astelee vääjäämättä alas (**A → G → F → E**), kunnes tulinen duuridominantti **E7 (III7)** leimahtaa ja kääntää kierron taas alkuun.","songs":["”Hit the Road Jack” – Ray Charles","”Smooth Criminal” – Michael Jackson","”Sultans of Swing” – Dire Straits (säkeistö)"]},{"id":"jazz251","category":"jazz","name":"Jazzin ii–V–I-kulku","formula":"ii – V7 – I – I","tag":"Jazz ja soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"Jazzissa ja soulissa IV asteen paikalla on lämmin toisen asteen mollisointu (**ii**, C-duurissa Dm). Kulussa **ii → V7 → I** basso laskee jokaisessa soinnunvaihdossa puhtaan kvintin (D → G → C) – se on länsimaisen harmonian vahvin luonnollinen pohjasävelten liike.","songs":["”Sunday Morning” – Maroon 5 (lähes koko kappale on ii – V7 – I!)","”Autumn Leaves” – jazzstandardi","”Fly Me to the Moon” – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swingstandardi (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing ja standardit","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"50-luvun doo-wopin aikuinen jazzserkku: suuri septimi soinnussa **Imaj7 (Cmaj7)** antaa kodille samettisen hohteen, minkä jälkeen **vi → ii → V7** liukuu pehmeästi pitkin kvinttiympyrää.","songs":["”I Got Rhythm” – George Gershwin (Rhythm Changes)","”Blue Moon” – Richard Rodgers","”Heart and Soul” – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Tritonuskorvaus","formula":"ii – ♭II7 – I – I","tag":"Jazzin salainen ase","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Miten **Des7 (♭II7)** voi korvata C-duurissa soinnun **G7 (V7)**? Siten, että molemmissa on täsmälleen sama **tritonus** (**F ja H / Ces**)! Samalla basso liukuu puolisävelaskelin suoraan alas kotiin: **D → Des → C**.","songs":["”The Girl from Ipanema” – Antônio Carlos Jobim","Lo-fi-hiphopin, neosoulin ja gospelin tunnusomaiset lopetukset"]},{"id":"blues12","category":"jazz","name":"Blueskadenssi (dominanttiblues)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues ja rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"Klassisessa harmoniassa dominanttiseptimisointu kuuluu vain V asteelle. Blues heittää säännön menemään ja maustaa jokaisen pääsoinnun (**I7, IV7, V7**) suuren terssin ja pienen septimin karhealla kitkalla – pelkkää bluesasennetta.","songs":["”Johnny B. Goode” – Chuck Berry","”Hound Dog” – Elvis Presley","”Sweet Home Chicago” – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_FI = {"sec1Tag":"1. Lepo ja jännite","sec1Chip":"Neljä lopuketta","sec1Title":"Miksi sointukuluilla on päämäärä","sec1Lead":"Soinnuilla on sävellajissa kolme tehtävää: <strong>toonika</strong> (I) lepää, <strong>subdominantti</strong> (IV) vie poispäin ja <strong>dominantti</strong> (V) vetää takaisin. Fraasin vaikutuksen ratkaisee ennen kaikkea viimeinen askel.","sec1Aria":"Lopuke","sec1Captions":{"authentic":"<strong>V → I: perillä.</strong> Dominantin johtosävel nousee pohjasäveleen, ja jännite purkautuu kokonaan.","half":"<strong>… → V: avoin.</strong> Fraasi pysähtyy jännitteeseen kuin lause kaksoispisteeseen. Purkaus (katkoviiva) tulee vasta sen jälkeen.","deceptive":"<strong>V → vi: sivuun.</strong> Korva odottaa sointua I (katkoviiva). Johtosävel purkautuu, mutta basso menee rinnakkaismollin pohjasäveleen.","plagal":"<strong>IV → I: pehmeästi kotiin.</strong> Soinnussa IV ei ole johtosäveltä. Siksi lopuke kuulostaa rauhalliselta ja juhlavalta, ja se tunnetaan nimellä ”Aamen”."},"sec2Tag":"2. Kadenssisanasto","sec2Chip":"{n} sointukulkua kuunneltavaksi","sec2Title":"Tuttuja sointukulkuja ja mitä niissä on","sec2Lead":"Napauta sointukulkua: kuulet sen C-duurissa ja näet, minne kukin ääni menee. Leveät nauhat ovat säveliä, jotka jäävät paikalleen.","sec2GroupAria":"Tyyli","sec2Aria":"Sointukulku","sec2Line":"Paksu viiva:","sec2Bass":"basso","sec2Inner":"väliääni","sec2Top":"yläääni","sec3Tag":"3. Luupit","sec3Chip":"Samat soinnut, uusi alku","sec3Title":"Ensimmäinen sointu luo tunnelman","sec3Lead":"Monet popkappaleet kiertävät samoja neljää sointua. Siirrä luupin alkua ja vertaa.","sec3Aria":"Luupin alku","sec3Major":"Alku duurissa","sec3Minor":"Alku mollissa","sec3MajorCaption":"<strong>Kirkas ja avoin</strong>, kuten kappaleissa ”Let It Be” tai ”With or Without You”. Luuppi päättyy sointuun IV eikä sointuun I, ei koskaan asetu kokonaan ja haluaa alkaa alusta.","sec3MinorCaption":"<strong>Mietteliäs ja kaihoisa</strong>, kuten kappaleissa ”Zombie” tai ”Numb”. Soinnut ovat samat, mutta rinnakkaismolli vi luo tunnelman. Sointujen I ja V kautta energia kasvaa taas."};
const CHORDS_ENCYCLOPEDIA_FI = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Kolmisointu • Taso 1","formula":"1 – 3 – 5","name":"Duurikolmisointu (C / Cmaj)","notesC":"C · E · G","structure":"suuri terssi (4 ps) + pieni terssi (3 ps)","character":"Kirkas, vakaa, avoin ja tukeva. Akustisesti levollisin kolmisointu, koska sen sävelet vastaavat perusäänen alimpia yläsäveliä (4:5:6).","usage":"Lähes jokaisen duurikappaleen kotisointu ja päätepiste (toonika I), nostattavat kertosäkeet, virret ja kansansävelmät.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Kolmisointu • Taso 1","formula":"1 – ♭3 – 5","name":"Mollikolmisointu (Cm / Cmin)","notesC":"C · Es · G","structure":"pieni terssi (3 ps) + suuri terssi (4 ps)","character":"Lämmin, mietteliäs, hieman kaihoisa tai vakava. Kun keskimmäinen sävel laskee vain puolisävelaskeleen, koko tunnelma muuttuu.","usage":"Mollisävellajien kotisointu (i) ja tunteikas rinnakkaismolli (vi) lukemattomissa popballadeissa.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Kolmisointu • Taso 1","formula":"1 – ♭3 – ♭5","name":"Vähennetty kolmisointu (C° / Cdim)","notesC":"C · Es · Ges","structure":"pieni terssi (3 ps) + pieni terssi (3 ps)","character":"Tiukka, jännittynyt, levoton ja salaperäinen. Pohjasävel ja ♭5 muodostavat jännitteisen tritonuksen (6 ps), joka pyrkii voimakkaasti purkaukseen.","usage":"Johtosävelen sointu duurin 7. asteella (vii°) ja mollin 2. asteella (ii°) sekä dramaattiset lomasoinnut.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Kolmisointu • Taso 1","formula":"1 – 3 – ♯5","name":"Ylinouseva kolmisointu (C+ / Caug)","notesC":"C · E · Gis","structure":"suuri terssi (4 ps) + suuri terssi (4 ps)","character":"Leijuva, unenomainen, epätodellinen ja hieman aavemainen. Koska molemmat intervallit ovat samat (oktaavi jakautuu kolmeen yhtä suureen osaan), korva menettää hetkeksi painovoiman.","usage":"Kromaattisesti nousevat linjat (esim. C → C+ → C6 → C7), Beatles-balladit (”Oh! Darling”), elokuvamusiikki ja unijaksot.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Pidätys • Taso 2","formula":"1 – 4 – 5","name":"Sus4-sointu (Csus4 / Csus)","notesC":"C · F · G","structure":"puhdas kvartti (5 ps) + suuri sekunti (2 ps)","character":"Avoin, odottava ja leijuva – ei duuria eikä mollia, koska terssin paikalla on pidätyksenä kvartti.","usage":"Purkautuu perinteisesti alas suureen terssiin (Csus4 → C). Tuttu rockriffeistä (The Who, ”Pinball Wizard”), gospelista, folkista ja suurista lopetuksista.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Pidätys • Taso 3","formula":"1 – 2 – 5","name":"Sus2-sointu (Csus2)","notesC":"C · D · G","structure":"suuri sekunti (2 ps) + puhdas kvartti (5 ps)","character":"Ilmava, avara, selkeä ja moderni – vielä avoimempi ja vähemmän vaativa kuin sus4, ja jättää runsaasti tilaa laululle ja melodialle.","usage":"Akustinen pop, indie, ambient ja helmeilevät kitaran murtosoinnut (The Police, Coldplay, Tom Petty ”Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Käytännön väri • Kaksisointu","formula":"1 – 5 (– 8)","name":"Voimasointu (C5)","notesC":"C · G (· C)","structure":"puhdas kvintti (7 ps), tarkoituksella ilman terssiä","character":"Iskevä, raaka, suora ja neutraali. Ilman terssiä yläsävelet sulautuvat yhteen selkeästi myös kitaran voimakkaassa särössä.","usage":"Rockin, punkin ja metallin selkäranka – yksi siirrettävä ote, joka liukuu vaivattomasti pitkin otelautaa.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Käytännön väri • Nelisointu","formula":"1 – 3 – 5 – 6","name":"Duuri ja suuri seksti (C6)","notesC":"C · E · G · A","structure":"duurikolmisointu + suuri seksti (9 ps)","character":"Aurinkoinen, viehättävä, nostalginen ja kodikas – kuin lämmin vanhan ajan hymy ilman septimin terävyyttä. (Täsmälleen samat sävelet kuin soinnussa Am7!)","usage":"Swing, Beatlesin klassiset lopetukset (”She Loves You”), havaijilainen kitara, chanson ja pehmeä vaihtoehto maj7-soinnulle toonikalla.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Käytännön väri • Nelisointu","formula":"1 – ♭3 – 5 – 6","name":"Molli ja suuri seksti (Cm6)","notesC":"C · Es · G · A","structure":"mollikolmisointu + suuri seksti (9 ps)","character":"Haikea, tyylikäs ja hieman salaperäinen: suuri seksti kirkastaa mollin sointia, ja pienen terssin ja sekstin välissä on tritonus. (Täsmälleen samat sävelet kuin soinnussa Aø7!)","usage":"Mollisubdominanttina, johon on lisätty seksti, ennen dominanttia, mollitoonikana jazzissa ja bossa novassa sekä elokuva- ja rikosmusiikissa.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Käytännön väri • Nelisointu","formula":"1 – 3 – 5 – 9","name":"Add9-sointu (Cadd9)","notesC":"C · E · G · D","structure":"duurikolmisointu + suuri nooni (14 ps), ei septimiä","character":"Kimalteleva, raikas, tunteikas ja moderni. Toisin kuin sus2, se säilyttää lämpimän suuren terssin; toisin kuin maj9, siinä ei ole jazzahtavaa septimiä.","usage":"Yksi popin ja laulaja-lauluntekijöiden kaikkien aikojen rakastetuimmista soinnuista (Oasis ”Wonderwall”, Green Day, akustiset balladit).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septimisointu • Taso 2","formula":"1 – 3 – 5 – ♭7","name":"Dominanttiseptimisointu (C7)","notesC":"C · E · G · B","structure":"duurikolmisointu + pieni septimi (10 ps)","character":"Energinen, bluesmainen ja eteenpäin pyrkivä. Suuren terssin (E) ja pienen septimin (B) välissä on tritonus, joka vetää magneetin lailla toonikaan (F).","usage":"Länsimaisen harmonian moottori V asteella (V7 → I) – ja bluesissa kaikkien kolmen soinnun (I7, IV7, V7) karhea kotiväri.","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimisointu • Taso 2","formula":"1 – 3 – 5 – 7","name":"Suurseptimisointu (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"duurikolmisointu + suuri septimi (11 ps)","character":"Silkkinen, unenomainen, täyteläinen, lämmin ja leijuva. Suuren septimin ja oktaavin välinen hieno kimallus tuo duuriin heti syvyyttä ja tyylikkyyttä.","usage":"Bossa nova, neosoul, lo-fi-biitit, jazzballadit sekä hienostunut toonika tai subdominantti (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septimisointu • Taso 2","formula":"1 – ♭3 – 5 – ♭7","name":"Molliseptimisointu (Cm7 / Cmin7)","notesC":"C · Es · G · B","structure":"mollikolmisointu + pieni septimi (10 ps)","character":"Samettinen, rento, viileä ja pehmeä. Pieni septimi pehmentää mollikolmisoinnun karuutta ja tekee siitä pyöreän ja lempeän.","usage":"Kaikkialla funkissa, R&amp;B:ssä, soulissa ja lo-fissa sekä jazzkadenssin ii7 – V7 – Imaj7 tunnusomaisena avaussointuna.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septimisointu • Taso 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Puolivähennetty septimisointu (Cm7♭5 / Cø7)","notesC":"C · Es · Ges · B","structure":"vähennetty kolmisointu + pieni septimi (10 ps)","character":"Haikea, kaipaava, mietteliäs ja tummasti tyylikäs. Lievempi kuin kokonaan vähennetty – täynnä lämmintä, syksyistä jännitettä.","usage":"Jokaisen mollikadenssin tunnusomainen toisen asteen sointu (iiø7 – V7 – i), tuttu kappaleesta ”Autumn Leaves”, chansonista ja elokuvaballadeista.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septimisointu • Taso 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Vähennetty septimisointu (C°7 / Cdim7)","notesC":"C · Es · Ges · Heses (A)","structure":"3 pientä terssiä päällekkäin (3 + 3 + 3 ps)","character":"Hyvin dramaattinen, terävä ja teatraalinen – sisältää kaksi lomittaista tritonusta. Täysin symmetrinen: mikä tahansa sen 4 sävelestä voi olla pohjasävel!","usage":"Jännityksen luoja klassisessa ja mykkäelokuvien musiikissa, kromaattinen lomasointu (esim. C → Cis°7 → Dm7) ja monipuolinen modulaation jokerikortti.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septimisointu • Taso 3","formula":"1 – ♭3 – 5 – 7","name":"Molli ja suuri septimi (Cm(maj7))","notesC":"C · Es · G · H","structure":"mollikolmisointu + suuri septimi (11 ps)","character":"Salaperäinen, elokuvallinen, jännittynyt ja film noir -henkinen. Kolmessa ylimmässä sävelessä (Es–G–H) piilee ylinouseva kolmisointu!","usage":"Kuuluisa ”James Bondin” ja film noirin loppusointu sekä kromaattisesti laskevat mollilinjat (”Stairway to Heaven”, ”My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz ja lisäsävelet • Taso 4","formula":"1 – 3 – 5 – 7 – 9","name":"Suurnoonisointu (Cmaj9)","notesC":"C · E · G · H · D","structure":"suurseptimisointu + suuri nooni (14 ps)","character":"Täyteläinen, hohtava, painoton ja ylellinen. Lämpimän C-perustan yllä leijuu kokonainen G-duurikolmisointu (G–H–D).","usage":"Neosoul, fuusio, smooth jazz, R&amp;B ja säteilevät loppusoinnut moderneissa sovituksissa.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz ja lisäsävelet • Taso 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominantti 7♭9 (C7♭9)","notesC":"C · E · G · B · Des","structure":"dominanttiseptimisointu + pieni nooni (13 ps)","character":"Tulinen, dramaattinen, mausteinen ja purkausta kiihkeästi odottava. Pohjasävelen C yllä on kokonainen vähennetty septimisointu (E–G–B–Des)!","usage":"Jazzin ja flamencon klassinen dominantti mollisoinnun edellä (V7♭9 → i) – vetää vastustamattomasti kotiin.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz ja lisäsävelet • Taso 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominantti 7♯9 • ”Hendrix-sointu” (C7♯9)","notesC":"C · E · G · B · Dis","structure":"dominanttiseptimisointu + ylinouseva nooni (15 ps)","character":"Karhea, funky, pureva ja sähköistävä! Kuulostaa yhtä aikaa duurilta ja mollilta, koska alhaalla suuri terssi (E) törmää ylhäällä ♯9:ään (joka kuulostaa pieneltä terssiltä Es).","usage":"Jimi Hendrixin ikuistama (”Purple Haze”), funk, bluesrock, soul ja modernin jazzin rouheat dominantit.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_FI = {"sec1Tag":"1. Perusperiaate","sec1Chip":"Terssien pinoaminen","sec1Title":"Mikä sointu on – ja miten se rakentuu?","sec1Lead":"<strong>Soinnussa</strong> on vähintään <strong>kolme eri säveltä</strong>, jotka soivat yhdessä tai nopeasti peräkkäin (<em>murtosointu</em>). Klassinen resepti on pinota <strong>terssejä</strong>: ota asteikosta sävel, hyppää seuraavan yli ja lisää sitä seuraava.","sec1Captions":{"maj":"<strong>Suuri terssi alla, pieni terssi päällä.</strong> Uloimmat sävelet muodostavat puhtaan kvintin, 7 puolisävelaskelta (ps): kirkas, selkeä ja vakaa.","min":"<strong>Pieni terssi alla, suuri terssi päällä.</strong> Vain keskimmäinen sävel on puolisävelaskeleen matalampi kuin duurissa. Kvintti pysyy puhtaana, mutta sointi muuttuu lämpimäksi ja mietteliääksi.","dim":"<strong>Kaksi pientä terssiä.</strong> Uloimpien sävelten väli on vain 6 puolisävelaskelta eli tritonus: ahdas, jännittynyt ja levoton.","aug":"<strong>Kaksi suurta terssiä.</strong> Kvintti kasvaa 8 puolisävelaskeleeseen. Molemmat välit ovat yhtä suuret, joten sointi leijuu ilman tukevaa pohjaa."},"sec1After":"Yksi terssi lisää päälle tekee kolmisoinnusta <strong>septimisoinnun</strong> (<code>7</code>).","sec1BtnBuild":"▶ Sävel kerrallaan","sec1BtnCompare":"▶ Vertaa: duuri ↔ molli","lexTag":"2. Sointusanakirja","lexChip":"19 tyyppiä kuunneltavaksi","lexTitle":"Kaikki tärkeät sointutyypit yhdellä silmäyksellä","lexIntro":"Napauta merkkiä: kuulet soinnun ja näet, mitkä sävelet se tarvitsee <code>C</code>:n päälle.","filterTriad":"Kolmisoinnut","filterSus":"Sus ja väri","filterSeventh":"Septimisoinnut","filterExtended":"Jazz ja lisäsävelet","lblStructure":"Rakenne:","lblCharacter":"Sointiväri:","lblUsage":"Käyttö ja kuuntelun kiintopiste:","btnBlock":"▶ Yhtä aikaa","btnArpUp":"▶ Murtosointu ↗","btnArpDown":"▶ Murtosointu ↘","sec3Tag":"3. Käännökset ja kauttaviivasoinnut","sec3Chip":"Basso: 1 • 3 • 5 • 7","sec3Title":"Miksi alin sävel muuttaa soinnun tuntua","sec3Lead":"Sointu säilyttää nimensä, vaikka sen sävelet vaihtaisivat paikkaa. <strong>Alin sävel</strong> ratkaisee, kuinka vakaalta se tuntuu.","sec3Captions":["<strong>Pohjasävel bassossa.</strong> Vakain mahdollinen muoto, ihanteellinen alkuun ja loppuun.","<strong>Terssi bassossa</strong> (kenraalibassossa <code>6</code>). Pohjasävel on siirtynyt ylös. Kevyempi ja sulavampi sointu yhdistää naapurisoinnut pehmeästi.","<strong>Kvintti bassossa</strong> (kenraalibassossa <code>6/4</code>). Leijuva ja odottava: ennen dominanttia se valmistelee usein lopuketta.","<strong>Septimi bassossa</strong>, mahdollinen vain septimisoinnuissa (kenraalibassossa <code>2</code>). Se vetää askeleen alaspäin kohdesoinnun terssiin: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Käännökset tekevät bassosta linjan","sec3Slash":"<strong>Näin luet kauttaviivasointuja:</strong> kauttaviivan vasemmalla puolella on sointu, oikealla alin sävel. <code>C/E</code> on käännös. Soinnussa <code>F/G</code> basso ei kuulu sointuun, ja siitä syntyy popin leijuva <code>G9sus4</code>-sointi.","sec3BtnWalkdown":"▶ Laskeva bassolinja (C – G/H – Am – C/G – F)","sec4Tag":"4. Sävellajin omat soinnut","sec4Chip":"Asteikko → soinnut","sec4Title":"Mitkä soinnut kuuluvat luontaisesti sävellajiin","sec4Lead":"Pinoa asteikon jokaiselle asteelle kaksi terssiä <em>vain sen omista sävelistä</em>, niin syntyy pysyvä kaava. Se on <strong>sama kaikissa duurisävellajeissa</strong> ja samoin kaikissa luonnollisissa mollisävellajeissa. Isot roomalaiset numerot tarkoittavat duuria, pienet mollia ja ° vähennettyä.","sec4KeyMajor":"C-duuri","sec4KeyMinor":"a-molli (luonnollinen)","sec4Quality":{"major":"duurikolmisointu,","minor":"mollikolmisointu,","dim":"vähennetty kolmisointu,"},"sec4Seventh":"septimin kanssa","sec4MajorNote":"Kahdessa kohdassa asteikkoa on vain puolisävelaskel: E–F ja H–C. Siksi alempi terssi on välillä suuri, välillä pieni.","sec4MinorNote":"Samat koskettimet kuin C-duurissa, mutta alku on vi asteella. Mollissa v:n tilalla on usein E-duuri tai E7: sen Gis vie johtosävelenä takaisin perussäveleen.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Duuri","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Molli","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Molli","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Duuri","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Duuri","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Molli","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Väh.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Molli","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Väh.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Duuri","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Molli","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (usein E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Duuri","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Duuri","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Kuuntele C-duurin kaikki 7 astetta (I → vii° → I)","sec4BtnMinScale":"▶ Kuuntele a-mollin kaikki 7 astetta (i → VII → i)","sec5Tag":"5. Lisäsävelet, hajotukset ja äänenkuljetus","sec5Chip":"9 • 11 • 13 ja äänenkuljetus","sec5Title":"Perusotteista ammattimaiseen sointiin","sec5ExtTitle":"9, 11 ja 13: laskeminen jatkuu oktaavin yli","sec5ExtText":"Kun lasket oktaavin (<code>8</code>) yli, kohtaat 2:n, 4:n ja 6:n uudelleen <strong>noonina</strong>, <strong>undesimina</strong> ja <strong>tredesimina</strong>. Ylhäällä ne tuskin hankaavat pohjasäveltä vasten vaan värittävät sointia.","sec5ExtLow":"alla","sec5ExtHigh":"yllä","sec5MixTitle":"sus2, add9, 9 vai maj9?","sec5MixText":"<code>sus2</code> korvaa terssin, <code>add9</code> säilyttää sen. Jos mukana on septimi, sen koko ratkaisee: soinnussa <code>C9</code> on pieni, soinnussa <code>Cmaj9</code> suuri. Napauta merkkiä, niin kuulet sen.","sec5Guide":"<strong>Johtavat sävelet:</strong> terssi ja septimi määräävät lähes koko septimisoinnun luonteen. Täyteläisistä soinnuista puhtaan kvintin voi jättää pois, koska se soi jo pohjasävelen yläsävelissä.","sec5VoiceTitle":"Äänenkuljetus: lyhyitä askelia hyppyjen sijaan","sec5VoiceAria":"Äänenkuljetus","sec5VoiceJumpy":"Vain perusmuodot","sec5VoiceSmooth":"Lyhyet askeleet","sec5JumpyCaption":"Koko käsi hyppää: kolme ääntä kulkee yhteensä {n} puolisävelaskelta.","sec5SmoothCaption":"Samat soinnut: <strong>yhteiset sävelet pysyvät paikallaan</strong> (leveät viivat) ja muut siirtyvät lähimpään säveleen. Yhteensä se on vain {n} puolisävelaskelta, ja sointukulku kuulostaa rauhalliselta ja laulavalta.","sec6Tag":"6. Lunttilappu sointumerkkeihin","sec6Chip":"Merkkien lukeminen","sec6Title":"Näin luet sointumerkkejä missä tahansa","sec6Intro":"Sama sointu kirjoitetaan usein monella tavalla. Tässä yleisimmät yhdellä silmäyksellä:","sec6Rows":[{"code":"C","meaning":"Duurikolmisointu (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Mollikolmisointu (1–♭3–5)"},{"code":"C7","meaning":"Dominanttiseptimisointu (duuri + pieni septimi: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Suurseptimisointu (duuri + suuri septimi: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Molliseptimisointu (molli + pieni septimi: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Vähennetty kolmisointu / vähennetty septimisointu"},{"code":"Cø7 · Cm7♭5","meaning":"Puolivähennetty septimisointu (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Ylinouseva kolmisointu (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Pidätys: terssin paikalla kvartti tai sekunti"},{"code":"Cadd9 · C6 · C/E","meaning":"Lisätty nooni (ei septimiä) · suuri seksti · kauttaviivabasso E"}],"sec6Note":"<strong>Iso vai pieni M?</strong> <code>CM7</code> tarkoittaa <em>suurta septimiä</em>, <code>Cm7</code> taas <em>molliseptimisointua</em>. Suomalaisessa, saksalaisessa ja keskieurooppalaisessa nuotinnuksessa kansainvälinen <code>B</code> on yleensä <code>H</code> ja <code>B♭</code> on <code>B</code>. Valitse sävelnimet asetuksissa.","sec7Tag":"7. Sävelkorvan kompassi","sec7Chip":"Neljän askeleen menetelmä","sec7Title":"Näin tunnistat soinnut varmasti korvakuulolta","sec7Steps":["<strong>1. Perusväri:</strong> kuulostaako sointu kirkkaalta (duuri), lämpimältä (molli), avoimelta (sus2/sus4) vai jännittyneeltä (vähennetty/ylinouseva)?","<strong>2. Kvintti:</strong> onko se tukeva (puhdas), ahdas (♭5: vähennetty, puolivähennetty) vai venytetty (♯5: ylinouseva)?","<strong>3. Septimi:</strong> kuuletko hienon hohteen (<code>maj7</code>), vedon eteenpäin (<code>7</code>) vai pehmeän, pyöreän soinnin (<code>m7</code>)?","<strong>4. Käännös:</strong> hyräile alinta säveltä. Tuntuuko se tukevalta pohjalta (<code>1</code>), kevyeltä terssiltä (<code>3</code>) vai leijuvalta kvintiltä (<code>5</code>)?"],"sec7JumpIntervals":"Intervalleihin →","sec7JumpCadences":"Kadensseihin ja harmoniaan →","sec7JumpCircle":"Kvinttiympyrään →","sec7JumpArranging":"Sovittamiseen →"};
const PRODUCTION_REFERENCE_COPY_FI = {"sec1Tag":"1. Taajuuskartta","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Taajuusspektri: missä mikin soitin asuu","sec1Lead":"Ihmisen kuulo kattaa noin <strong>20 Hz – 20 kHz</strong> – ja kuulemme sävelkorkeuden ja taajuudet <strong>logaritmisesti, oktaaveina</strong>: jokainen kaksinkertaistuminen (esim. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) kuulostaa yhtä suurelta askeleelta ylöspäin. Siksi EQ-harjoituksissa käytetään <strong>vaaleanpunaista kohinaa</strong>: siinä on yhtä paljon energiaa jokaisessa oktaavissa. Napauta kaistaa, niin kuulet sen EQ-korostuksen vaaleanpunaisessa kohinassa tai puhtaana siniäänenä:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Ääni","bands":[{"hz":63,"title":"63 Hz • Alabasso","range":"20 – 80 Hz","desc":"Enemmän tunnetaan kuin kuullaan: syvän basarin paino, 808-alabasso ja elokuvateatterin jylinä. Liika syö nopeasti pelivaran ja kumisee pienissä kaiuttimissa."},{"hz":125,"title":"125 Hz • Basso ja isku","range":"80 – 180 Hz","desc":"Bassokitaran, basarin rungon ja matalan miesäänen lämpö ja voima. Ratkaisee, tuntuuko alapää tiukalta vai pöhöttyneeltä."},{"hz":250,"title":"250 Hz • Täyteläisyys / muta","range":"180 – 350 Hz","desc":"Täyteläisyyttä kitaroille, pianolle ja laululle – mutta myös klassinen <strong>muta-alue</strong>, kun liian moni raita kasautuu. Kevyet leikkaukset selkeyttävät miksin heti."},{"hz":500,"title":"500 Hz • Puu ja pahvi","range":"350 – 750 Hz","desc":"Akustisten soittimien puumainen lämpö; liioiteltuna miksi kuulostaa nopeasti ontolta, laatikkomaiselta tai pahviselta."},{"hz":1000,"title":"1 kHz • Ydin ja nenä","range":"750 Hz – 1,5 kHz","desc":"Lähes jokaisen melodian keskeinen ankkuri – kuuluu jopa puhelimen pienestä kaiuttimesta. Liika muuttuu nasaaliksi tai honottavaksi."},{"hz":2000,"title":"2 kHz • Läsnäolo ja isku","range":"1,5 – 3 kHz","desc":"Laulun selkeys, plektran isku, virvelin läiskähdys ja tarkkuus. Ihmiskorva on tällä alueella erityisen herkkä."},{"hz":4000,"title":"4 kHz • Suoruus ja purevuus","range":"3 – 5,5 kHz","desc":"Konsonantit, kitaran terä ja vahva läheisyys. Käytä harkiten – liika väsyttää korvan nopeasti."},{"hz":8000,"title":"8 kHz • Kirkkaus ja kiilto","range":"6 – 10 kHz","desc":"Terävät s-äänteet (sihinä noin 6–7 kHz), symbaalien hohde sekä akustisen kitaran ja laulun raikas studiokiilto."},{"hz":12000,"title":"12 kHz • Ilma (air)","range":"10 – 16 kHz","desc":"Avointa, silkkistä ”ilmaa” koko miksin yllä – kuin raottaisi ikkunaa, ilman terävyyttä."}],"sec2Tag":"2. Taajuuskorjaimen (EQ) ymmärtäminen","sec2Chip":"Suotimet • Q-arvo • Leikkaus vai korostus","sec2Title":"Neljä suodinmuotoa ja ”siivoa ennen kuin väritä”","sec2Lead":"<strong>Taajuuskorjain</strong> on oikeastaan tarkka voimakkuussäädin tietyille taajuusalueille. Kun tunnet neljä perusmuotoa, kuulet jokaisen säädön heti:","sec2Items":["<strong>Low cut (ylipäästösuodin):</strong> Poistaa kaiken rajataajuuden alapuolelta. Miksauksen tärkein siivousväline – poistaa käsittelyäänet ja matalan sotkun laulusta, kitaroista, jousista ja symbaaleista.","<strong>High cut (alipäästösuodin):</strong> Pehmentää kaikkea rajataajuuden yläpuolella. Hillitsee teräviä raitoja tai siirtää taustamattoja lempeästi taaemmas.","<strong>Kellosuodin ja Q-arvo:</strong> Korostaa tai leikkaa valitun taajuuden ympäriltä. <strong>Q-arvo</strong> määrää leveyden: <em>pieni Q</em> (esim. <code>0,7</code>) muotoilee leveästi ja musikaalisesti; <em>suuri Q</em> (esim. <code>4–6</code>) vaikuttaa kapeasti ja kirurgisesti yksittäisiin resonansseihin.","<strong>Ala- ja ylähyllysuodin:</strong> Nostaa tai laskee koko basso- tai diskanttialuetta tasaisesti kuin tasankoa (esim. +2 dB:n ”ilmahylly” 10 kHz:n yläpuolella).","<strong>Leikkaus ennen korostusta ja peittyminen:</strong> Kun kaksi soitinta kilpailee samasta kaistasta (esim. basari ja basso noin 80–120 Hz), säestävän soittimen kevyt <em>leikkaaminen</em> kuulostaa lähes aina selkeämmältä kuin johtavan loputon korostaminen."],"sec2BtnLowcut":"▶ A/B: low cut (380 Hz)","sec2BtnHighcut":"▶ A/B: high cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: leveä Q (0,75)","sec2BtnNarrowQ":"▶ A/B: kapea Q (4,6)","sec2BtnCutMid":"▶ A/B: keskialueen leikkaus (−11 dB, 500 Hz)","sec3Tag":"3. Stereokuva ja panorointi","sec3Chip":"Vasen • Keskellä • Oikea","sec3Title":"Leveyttä ilman, että vakaus kärsii","sec3Lead":"<strong>Panoroinnilla</strong> soittimet sijoitetaan mihin tahansa äärivasemmalta (<code>V 100 %</code>) keskeltä (<code>K 0 %</code>) äärioikealle (<code>O 100 %</code>). Kuuntele kuulokkeilla tai stereokaiuttimilla, niin kuulet levityksen:","sec3LeftTitle":"Mikä kuuluu keskelle","sec3LeftText":"<strong>Basari, basso, virveli ja päälaulu</strong> muodostavat vahvan selkärangan keskelle. Matalissa taajuuksissa on valtavasti energiaa – aivan reunaan panoroituina ne tuntuvat epätasapainoisilta ja menettävät voimansa monolaitteissa.","sec3RightTitle":"Mikä saa levittäytyä sivuille","sec3RightText":"<strong>Komppikitarat, piano ja koskettimet, taustalaulut, lyömäsoittimet ja vastamelodiat</strong> avaavat tilaa päälaulun ympärille. Vastinparit (esim. kitara vasemmalla, piano oikealla) pitävät stereokuvan tasapainossa.","sec3Note":"<strong>Tarkista monoyhteensopivuus:</strong> Klubien äänentoisto, Bluetooth-kaiuttimet ja puhelimet yhdistävät vasemman ja oikean usein <em>monoksi</em>. Jos erittäin leveä tehoste muuttuu monona yhtäkkiä ontoksi tai ohueksi, sen osat kumoavat toisensa eri vaiheissa.","sec3BtnMono":"▶ 1. Kapea monomiksi (kaikki keskellä)","sec3BtnStereo":"▶ 2. Leveä stereomiksi (kitara V · piano O)","sec3BtnPanSweep":"▶ 3. Panoroinnin liuku (vasen → keskellä → oikea)","sec4Tag":"4. Syvyys edestä taakse","sec4Chip":"Kaiku • Viive • Suora ääni","sec4Title":"Kolmas ulottuvuus: lähellä edessä vai leijumassa takana","sec4Lead":"Elävässä miksissä on kolme akselia: <strong>korkeus</strong> (taajuudet), <strong>leveys</strong> (panorointi) ja <strong>syvyys</strong> (edessä ↔ takana). Aivomme arvioivat etäisyyttä kolmen yksinkertaisen vihjeen avulla:","sec4Steps":["<strong>1. Kuiva ja märkä (kaiku):</strong> Mitä enemmän suoraa, kuivaa ääntä kuuluu, sitä lähempänä soittaja tuntuu olevan. Runsas <em>kaiku</em> työntää äänen heti kauemmas tilaan.","<strong>2. Kirkkaus (diskantin vaimeneminen):</strong> Ilma vaimentaa korkeita taajuuksia matkan varrella. Kirkas ääni tuntuu läheiseltä, kevyesti tummennettu (high cut) kaukaisemmalta.","<strong>3. Esiviive ja viive loputtoman kaiun sijaan:</strong> Lyhyt <em>esiviive</em> (20–50 ms ennen kaikua) pitää laulun edessä ja lisää silti tilaa. Rytmiset <em>viiveet</em> luovat usein selkeämpää syvyyttä kuin valtavat kaikupilvet."],"sec4BtnDry":"▶ Lähellä ja suoraan (kuiva, edessä)","sec4BtnWet":"▶ Kaukana ja pehmeästi (hiljaisempi, runsas kaiku)","sec5Tag":"5. Dynamiikka, kompressori ja pelivara","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Voimakkuuden hallinta musiikkia litistämättä","sec5Lead":"<strong>Dynamiikka</strong> on hiljaisten ja voimakkaiden hetkien välinen ero. <strong>Kompressori</strong> toimii kuin salamannopea automaattinen liukusäädin, joka hillitsee voimakkaita huippuja lempeästi, jotta hiljaiset yksityiskohdat pysyvät kuuluvissa:","sec5Facts":[{"title":"Threshold (kynnys)","text":"Taso (esim. −18 dBFS), josta kompressori alkaa toimia. Kaikki hiljaisempi kulkee läpi koskemattomana."},{"title":"Ratio (suhde)","text":"Kuinka voimakkaasti kynnyksen ylittäviä huippuja vaimennetaan: <code>2:1</code> on lempeä, <code>4:1</code> napakka ja <code>10:1+</code> toimii kuin limitteri."},{"title":"Attack (tarttumisaika)","text":"Kuinka nopeasti kompressori tarttuu: <em>nopea</em> (1–5 ms) tasoittaa terävät alut; <em>hidas</em> (20–40 ms) päästää ensimmäisen iskun läpi."},{"title":"Release (vapautumisaika)","text":"Kuinka nopeasti voimakkuus palaa normaaliksi – musikaalisinta on, kun se hengittää kappaleen grooven tahdissa."}],"sec5Headroom":"<strong>Pelivara ja digitaalinen särö (<code>0 dBFS</code>):</strong> Digitaalisessa äänessä <code>0 dBFS</code> on ehdoton katto – kaikki sen yli säröytyy rumasti (clipping). Jätä miksatessa noin <code>6 dB</code> pelivaraa; vasta lopun siisti <strong>limitteri</strong> nostaa lopullisen voimakkuuden turvallisesti.","sec6Tag":"6. Kuuntelutavat ja kuulon suojelu","sec6Chip":"Fletcher-Munson ja tauot","sec6Title":"Miksi hiljainen kuuntelu suojelee sekä korviasi että miksejäsi","sec6Steps":["<strong>Voimakkuuden harha (Fletcher-Munson-käyrä):</strong> Kun ääni on voimakkaampi, ihmiskorva kuulee automaattisesti enemmän bassoa ja diskanttia. Siksi ”1 dB voimakkaampi” kuulostaa lähes aina paremmalta – säädä A/B-vertailussa voimakkuudet aina samoiksi!","<strong>Tarkista hiljaisella:</strong> Laske miksi hiljaisen keskustelun tasolle. Jos laulu, virveli ja päämelodia erottuvat yhä selvästi, tasapaino toimii.","<strong>Kuulon suojelu ja tuoreet korvat:</strong> 30–45 minuutin keskittyneen kuuntelun jälkeen korvat tottuvat terävään diskanttiin tai raskaaseen bassoon. Jo 5 minuutin todellinen hiljaisuus palauttaa kuulohavaintosi – ja suojelee kuuloasi koko elämän."],"sec6JumpArticle":"Artikkeli: Keskialue, reuna ja ilma →","sec6JumpPhysics":"Fysiikkaan ja ääneen →","sec6JumpArranging":"Sovittamiseen →"};
const MELODY_REFERENCE_COPY_FI = {"sec1Tag":"1. Askel, hyppy ja kaari","sec1Chip":"Miksi melodiat jäävät mieleen","sec1Title":"Mikä tekee melodiasta unohtumattoman","sec1Lead":"Laulettavissa melodioissa on yksinkertainen tasapaino: paljon <strong>askelia</strong> naapurisäveleen ja muutama harkittu <strong>hyppy</strong>. Kuvassa korkeus kertoo sävelkorkeuden ja pituus keston. Hypyt kvartista ylöspäin on piirretty paksulla.","sec1Aria":"Melodian tyyppi","sec1Options":{"steps":"Askelia + yksi hyppy","leaps":"Vain hyppyjä"},"sec1Captions":{"steps":"<strong>Askeleet kantavat, hyppy luo huipun.</strong> Askel askeleelta korva seuraa linjaa kuin puhuttua lausetta. Hyppy ylös avaa tilaa, ja sitten askeleet vastakkaiseen suuntaan tasapainottavat sen.","leaps":"<strong>Jokainen liike on hyppy.</strong> Linja kuulostaa levottomalta ja on vaikea muistaa."},"sec1ShapeTitle":"Neljä klassista kaarta","sec1ShapeAria":"Melodian kaari","sec1ShapeOptions":{"arch":"Kaari","wave":"Aalto","rise":"Nouseva","fall":"Laskeva"},"sec1ShapeCaptions":{"arch":"<strong>Kaari:</strong> nousee huippuun ja laskeutuu rauhassa. Ajaton klassikko.","wave":"<strong>Aalto:</strong> keinuu lempeästi ylös ja alas.","rise":"<strong>Nouseva:</strong> kerää energiaa, esimerkiksi kertosäettä kohti.","fall":"<strong>Laskeva:</strong> kuulostaa huokaukselta ja päästää jännitteen pois."},"sec2Tag":"2. Motiivi, muuntelu ja sekvenssi","sec2Chip":"3 sävelestä syntyy laulu","sec2Title":"Toistoa pienellä muutoksella: korvamatojen salaisuus","sec2Lead":"<strong>Motiivi</strong> on pienin tunnistettava musiikillinen ajatus, usein vain 3–5 säveltä ja tarttuva rytmi, kuten <em>ta-ta-ta-taaa</em> Beethovenin viidennessä. Hyvät melodiat eivät tuo koko ajan uusia ajatuksia, vaan <strong>kehittelevät yhtä</strong>.","sec2Aria":"Mitä motiiville tapahtuu","sec2Options":{"repeat":"Toisto","sequence":"Sekvenssi","rhythm":"Uusi rytmi","climax":"Huippu"},"sec2Captions":{"repeat":"<strong>Tarkka toisto:</strong> korva rakastaa tuttua. Jo toisella kerralla motiivi jää muistiin.","sequence":"<strong>Sekvenssi:</strong> sama motiivi siirtyy joka kerta asteikon askeleen ylemmäs, ja alaspäin se toimii yhtä hyvin. Se vie eteenpäin ja pysyy tuttuna.","rhythm":"<strong>Rytmin muuntelu:</strong> samat sävelet, ensin pisteellisinä, sitten synkopoituina tauon kanssa. Se kuulostaa tuoreelta ja silti sukulaiselta.","climax":"<strong>Huippu:</strong> kolmannella kerralla melodia murtautuu kaavasta ja saavuttaa korkeimman sävelensä."},"sec3Tag":"3. Fraseeraus ja kysymys–vastaus","sec3Chip":"Etusäe • Jälkisäe • Hengitys","sec3Title":"Musiikin välimerkit: miksi tauot ovat yhtä tärkeitä kuin sävelet","sec3Lead":"Ilman taukoja melodia on kuin teksti ilman pisteitä ja pilkkuja. Tavallisesti 2 tai 4 tahtia muodostaa <strong>fraasin</strong>. Kaksi fraasia toimii usein kuin <strong>kysymys (etusäe)</strong> ja <strong>vastaus (jälkisäe)</strong>.","sec3BtnQuestion":"▶ Kysymys","sec3BtnAnswer":"▶ Vastaus","sec3BtnPeriod":"▶ Kysymys ja vastaus","sec3Question":"Kysymys","sec3Answer":"Vastaus","sec3Caption":"<strong>Molemmat alkavat samoin, vain loppu eroaa.</strong> Kysymys jää jännitteisenä dominantin (V) säveleen, usein Re tai Ti: puolilopuke. Tauko antaa sen vaikuttaa, antaa laulajalle ilmaa ja tilaa pienelle fillille. Vastaus laskeutuu pohjasäveleen soinnun I päällä: kokolopuke.","sec4Tag":"4. Sointusävelet ja jännitesävelet","sec4Chip":"Melodia kohtaa harmonian","sec4Title":"Miten melodian sävelet hankaavat sointuja vasten ja purkautuvat niihin","sec4Lead":"Jokaisen soinnun päällä asteikon sävelillä on eri tehtävät. Värilliset radat näyttävät C-duurisoinnun sävelet: <code>1</code>, <code>3</code> ja <code>5</code>. Kehystetyt sävelet eivät kuulu sointuun.","sec4Aria":"Melodian sävelet C-duurin päällä","sec4Options":{"chord":"Vain sointusävelet","passing":"Lomasävel","leaning":"Nojasävel"},"sec4Captions":{"chord":"<strong>Sointusävelet ovat vakaita ankkureita.</strong> Kun melodia laskeutuu niihin, varsinkin painollisilla iskuilla, se kuulostaa selkeältä ja varmalta mutta myös yksinkertaiselta.","passing":"<strong>Loma- ja sivusävel:</strong> D yhdistää sävelet C ja E. F poikkeaa vain hetkeksi ja palaa säveleen E. Molemmat osuvat yleensä painottomille iskuille.","leaning":"<strong>Nojasävel (appoggiatura):</strong> A osuu juuri painolliselle iskulle soinnun ulkopuolella ja purkautuu vasta sitten askeleen alas säveleen G. Tämä lyhyt kitka herättää kaipuun."},"sec5Tag":"5. Laulun muodot ja jännitteen kaari","sec5Chip":"Intro • Säkeistö • Kertosäe • Väliosa","sec5Title":"Kokonaisen laulun arkkitehtuuri","sec5Lead":"Laulu yhdistää vastakkaiset osat yhdeksi kaareksi. Napauta osaa ja katso, missä se on. Mitä korkeampi palkki, sitä enemmän jännitettä, karkeasti ottaen.","sec5Parts":[{"name":"Intro","role":"Avaus ja tunnelma","desc":"Asettaa tempon, sävellajin ja sointimaailman – esittelee usein pääriffin tai sointukierron ennen laulua."},{"name":"Säkeistö","role":"Tarina ja pohjustus","desc":"Kertoo tarinan ja liikkuu yleensä rauhallisemmalla, matalammalla alueella, jotta myöhemmin on tilaa nousta."},{"name":"Esikertosäe","role":"Jännitteen nousu","desc":"Lyhyt 2–4 tahdin nostatus, joka tiivistää harmoniaa ja melodiaa ja kasvattaa kertosäkeen odotuksen huippuunsa."},{"name":"Kertosäe","role":"Huippu ja koukku","desc":"Laulun sydän: tarttuvin melodia, usein korkeampi alue, selkeä rytmi ja täydempi sovitus."},{"name":"Väliosa (C-osa)","role":"Vastakohta ja käännekohta","desc":"Irtautuu tarkoituksella 2. kertosäkeen jälkeen (uudet soinnut, uusi melodian kaari), jotta viimeinen kertosäe osuu taas täysillä."},{"name":"Outro","role":"Rauhoittuminen ja loppu","desc":"Laskee energiaa lempeästi, toistaa koukkua tai päättyy mieleen jäävään loppusointuun."}],"sec5FormLink":"Muoto-oppi","sec5Note":"Nykykappaleissa on useimmiten yllä näkyvä <strong>säkeistö–kertosäe-muoto</strong>. Jazzstandardit, musikaalit ja monet Beatlesin kappaleet (kuten ”Yesterday”) käyttävät <strong>AABA-muotoa</strong>: pääteema kahdesti, vastakkainen keskiosa (väliosa) ja paluu.","sec5Aria":"Laulun osa","sec5AabaTitle":"AABA: toinen suuri muoto","sec6Tag":"6. Sävelkorvan kompassi melodioille","sec6Chip":"Neljän askeleen menetelmä","sec6Title":"Näin muistat ja kirjoitat melodioita varmasti","sec6Steps":["<strong>1. Ensin kaari:</strong> missä linja nousee, laskee tai hyppää? Yksittäiset sävelet tulevat myöhemmin.","<strong>2. Alku ja päämäärä:</strong> miltä asteelta (<code>Do, Mi, Sol …</code>) fraasi alkaa alun kadenssin jälkeen, ja mihin se päättyy?","<strong>3. Erota rytmi ja sävelkorkeus:</strong> taputa tai sano ensin rytmi ja lisää sitten sävelet.","<strong>4. Laula mielessäsi:</strong> minkä pystyt laulamaan hiljaa mielessäsi, se on tallessa. Nyt voit tarkistaa jokaisen sävelen rauhassa."],"sec6JumpSolfege":"Solmisaatioon ja sävelasteisiin →","sec6JumpIntervals":"Intervalleihin →","sec6JumpRhythm":"Rytmiin ja tahtilajeihin →","sec6JumpArranging":"Sovittamiseen →"};
const COUNTERPOINT_REFERENCE_COPY_FI = {"sec1Tag":"1. Mitä kontrapunkti on?","sec1Chip":"Punctus contra punctum","sec1Title":"Kun kaksi melodiaa keskustelee tasavertaisina","sec1Lead":"<strong>Kontrapunkti</strong> tulee latinan sanoista <em>punctus contra punctum</em>, ”piste pistettä vastaan” (piste = nuotti). Yhden säestetyn melodian sijaan toisiinsa kietoutuu <strong>kaksi tai useampia itsenäisiä linjoja</strong>. Jokaista voi laulaa yksinään, ja yhdessä ne muodostavat eheän harmonian.","sec1Aria":"Kudos","sec1Options":{"homo":"Homofonia","poly":"Kontrapunkti"},"sec1Captions":{"homo":"<strong>Yksi linja johtaa (pystysuora ajattelu).</strong> Muut äänet ovat sen alla sointuina. Sopii, kun teksti on pääosassa.","poly":"<strong>Kaksi tasavertaista linjaa (vaakasuora ajattelu, polyfonia).</strong> Kummallakin on oma kaarensa ja rytminsä. Korva voi seurata yhtä ääntä tai molempia."},"sec2Tag":"2. Äänten 4 liikettä","sec2Chip":"Äänenkuljetuksen aakkoset","sec2Title":"Miten kaksi ääntä voi liikkua toistensa suhteen","sec2Lead":"Kun kaksi ääntä siirtyy seuraavaan säveleen, on <strong>neljä liikkumistapaa</strong>. Ne ratkaisevat, sulautuvatko äänet yhteen vai pysyvätkö ne itsenäisinä. Alla olevat numerot kertovat intervallin: 3 on terssi, 8 oktaavi.","sec2Aria":"Liikkeen laji","sec2Options":{"contrary":"Vasta","oblique":"Sivu","parallel":"Rinnakkais","similar":"Samaan suuntaan"},"sec2Captions":{"contrary":"<strong>Yksi nousee, toinen laskee</strong> (<em>motus contrarius</em>). Kontrapunktin ydin: suurin itsenäisyys ja avaruus.","oblique":"<strong>Yksi pysyy, toinen liikkuu</strong> (<em>motus obliquus</em>). Se tuo rauhaa ja selkeyttä ja on pidätysten perusta.","parallel":"<strong>Sama suunta, sama intervalli</strong> (<em>motus parallelus</em>). Tersseissä ja seksteissä se kuulostaa lämpimältä ja täyteläiseltä, kvinteissä ja oktaaveissa äänet sulautuvat liikaa.","similar":"<strong>Sama suunta, eri intervalli</strong> (<em>motus rectus</em>), tässä vuorotellen terssejä ja sekstejä. Säästeliäästi käytettynä tasapaino säilyy."},"sec3Tag":"3. Konsonanssi ja rinnakkaiskvintit","sec3Chip":"Akustiikkaa, ei byrokratiaa","sec3Title":"Miksi kontrapunktissa vältetään rinnakkaisia kvinttejä ja oktaaveja","sec3Lead":"Kontrapunktin säännöillä on yksi tavoite: <strong>jokaisen äänen pitää kuulua selvästi ja pysyä itsenäisenä.</strong> Vertaa kahta yläääntä saman alaäänen päällä.","sec3Aria":"Yläääni","sec3Options":{"fifths":"Rinnakkaiset kvintit","contrary":"Vastaliike"},"sec3Captions":{"fifths":"<strong>Aina 5: yläääni muuttuu kopioksi.</strong> Korva sulattaa linjat hetkeksi yhdeksi ontoksi ääneksi. Moniäänisyys romahtaa.","contrary":"<strong>Kumpikin linja säilyttää oman hahmonsa.</strong> Toinen on korkeimmalla, kun toinen on matalimmalla. Myös rytmi voi erottaa ne: kun yksi ääni lepää pitkällä sävelellä, toinen saa kukoistaa."},"sec3OvertoneTitle":"Miksi kvintit sulautuvat","sec3OvertoneText":"Jokainen sävel kantaa mukanaan joukon yläsäveliä. Mitä yksinkertaisempi kahden sävelen taajuussuhde on, sitä useampi yläsävel osuu päällekkäin. Yhdistetyt yläsävelet osuvat päällekkäin, tässä puhtaassa virityksessä sävelen C päällä.","sec3Groups":{"perfect":"Täydellinen konsonanssi","imperfect":"Epätäydellinen konsonanssi","dissonant":"Dissonanssi"},"sec3OvertoneLabel":"Sävelten {a} ja {b} yläsävelet: sävelen {a} ensimmäisistä {max} yläsävelestä yhteisiä sävelen {b} kanssa on {n}","sec3OvertoneCaptions":{"perfect":"Monet yläsävelet osuvat päällekkäin ja sävelet sulautuvat. Siksi äänet menettävät itsenäisyytensä, kun ne kulkevat rinnakkain.","imperfect":"Vain vähän osuu päällekkäin. Terssit ja sekstit kuulostavat lämpimiltä ja värikkäiltä, ja molemmat äänet erottuvat. Ne ovat kontrapunktin selkäranka, myös pienenä terssinä ja pienenä sekstinä.","dissonant":"Tällä alueella mikään ei osu päällekkäin. Kitka tuo elämää ja vie eteenpäin. Ankarassa tyylissä se tulee valmisteltuna, lomasävelenä tai sidottuna pidätyksenä, ja purkautuu asteittain.","fourth":"Erikoistapaus: akustisesti kvartti on konsonanssi. Alimman äänen päällä ankara tyyli kohtelee sitä silti dissonanssina."},"sec4Tag":"4. Fuxin 5 lajia","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Askel askeleelta kohti vapaata kontrapunktia","sec4Lead":"Johann Joseph Fux kehitti menetelmän, jolla Haydn, Mozart ja Beethoven opiskelivat. Rauhallisen perusmelodian, <strong>cantus firmuksen</strong>, päällä toinen ääni muuttuu viidessä vaiheessa (<em>lajissa</em>) yhä liikkuvammaksi. Kehystetyt numerot ovat dissonansseja.","sec4Species":[{"name":"1. laji","role":"1 : 1 • Nuotti nuottia vastaan","desc":"Yksi konsonoiva sävel jokaista cantus firmuksen säveltä vastaan. Terävöittää vastaliikkeen ja puhtaiden intervallivalintojen tajua."},{"name":"2. laji","role":"2 : 1 • Kaksi yhtä vastaan","desc":"Kaksi puolinuottia cantuksen säveltä kohti. Tuo mukaan virtaavan rytmin ja painottomien iskujen sulavat lomadissonanssit."},{"name":"3. laji","role":"4 : 1 • Neljä yhtä vastaan","desc":"Neljä neljäsosanuottia cantuksen säveltä kohti. Rakentaa eläviä melodiakaaria loma- ja sivusävelillä."},{"name":"4. laji","role":"Synkoopit ja pidätykset","desc":"Konsonoiva sävel sidotaan tahtiviivan yli, hankaa hetken dissonanssina (esim. 7–6 tai 4–3) ja sulaa pehmeästi askeleen alaspäin."},{"name":"5. laji","role":"Floridus • Kukkiva kontrapunkti","desc":"Yhdistää kaikki neljä lajia vapaasti ilmeikkääksi, joustavaksi vastamelodiaksi – oikeaksi, eläväksi musiikiksi!"}],"sec4Aria":"Laji","sec4Hint":"Kuuntele lyhyttä kitkaa jokaisella uudella bassosävelellä: 7, sitten 6. Tämä <strong>pidätys</strong> nostaa kylmät väreet Palestrinasta ja Bachista elokuvamusiikkiin.","sec5Tag":"5. Imitaatio, kaanon ja fuuga","sec5Chip":"Yksi ajatus, monta ääntä","sec5Title":"Kun äänet kaiuttavat ja peilaavat toisiaan","sec5Lead":"Kontrapunkti tihenee erityisesti, kun äänet antavat <strong>saman teeman</strong> eteenpäin. Kun 2. ääni poimii motiivin pian 1. äänen jälkeen, se on <strong>imitaatiota</strong>, usein samalta korkeudelta, oktaavia alempaa tai kvinttiä ylempää.","sec5Aria":"Imitaation muoto","sec5Options":{"canon":"Kaanon","fugue":"Fuuga"},"sec5Theme":"Teema","sec5Countersubject":"Vastateema","sec5Captions":{"canon":"<strong>Kaanon: sama melodia, mutta myöhemmin.</strong> Imitaation ankarin muoto läpi koko kappaleen, kuten laulussa ”Jaakko kulta”. Pachelbelin kaanonissa kaanonin muodostavat kolme viulua toistuvan basson päällä.","fugue":"<strong>Fuuga: vastaus kvintiltä.</strong> Yksi ääni esittelee teeman (<em>dux</em>) yksin. Seuraava vastaa kvinttiä ylempää (<em>comes</em>), ja ensimmäinen jatkaa omalla vastamelodiallaan (<em>vastateema</em>). Mestari oli Johann Sebastian Bach."},"sec5TransformTitle":"Teeman muuntaminen","sec5TransformAria":"Muunnos","sec5TransformOptions":{"inversion":"Inversio","retrograde":"Rapuliike","augmentation":"Augmentaatio"},"sec5TransformCaptions":{"inversion":"<strong>Ylösalaisin:</strong> jokainen matka ylös muuttuu samaksi matkaksi alas, katkoviivan suhteen peilattuna.","retrograde":"<strong>Takaperin:</strong> viimeinen sävel tulee ensin.","augmentation":"<strong>Hidastettuna:</strong> jokainen sävel kestää kaksi kertaa niin kauan."},"sec6Tag":"6. Kontrapunkti tänään ja kuuntelukompassi","sec6Chip":"Bachista poppiin ja elokuviin","sec6Title":"Missä kuulet kontrapunktia joka päivä – ja miten seuraat sitä","sec6Lead":"<strong>Walking bass</strong> jazzissa, Paul McCartneyn bassolinjat Beatlesissa, kaksi toisilleen vastaavaa kitaraa rockissa, vastamelodiat popin kertosäkeessä tai elokuvamusiikissa: samat periaatteet pätevät kaikkialla.","sec6Steps":["<strong>1. Seuraa yhtä ääntä kerrallaan:</strong> laula ensimmäisellä kuuntelulla mielessäsi ylintä linjaa, toisella vain bassoa.","<strong>2. Avautuminen ja sulkeutuminen:</strong> kun ylin linja nousee ja basso laskee, kuulet vastaliikkeen kukoistavan.","<strong>3. Tunne pidätykset:</strong> lyhyt jännite painollisilla iskuilla, joka purkautuu askeleen alemmas.","<strong>4. Käytä itse:</strong> pidä yksi ääni rauhallisena, kun melodialla on paljon tekemistä, ja anna sen vastata hengityspaikoissa."],"sec6JumpMelody":"Melodiaan ja laulun muotoon →","sec6JumpIntervals":"Intervalleihin →","sec6JumpChords":"Sointuihin →","sec6JumpArranging":"Sovittamiseen →"};
const INTONATION_REFERENCE_COPY_FI = {"sec1Tag":"1. Mitä intonaatio on?","sec1Chip":"Sentit ja hienosäätö","sec1Title":"Enemmän kuin ”oikein tai väärin” – taito osua säveleen puhtaasti","sec1Lead":"<strong>Intonaatio</strong> tarkoittaa osumista säveleen täsmälleen oikein musiikillisessa yhteydessä – suhteessa perussäveleen, sointuun tai yhtyeeseen, ei vain yksinään. Muusikot mittaavat pieniä poikkeamia <strong>sentteinä</strong>: 100 senttiä on yksi puolisävelaskel ja 1 200 senttiä yksi oktaavi.","sec1LeftTitle":"Liian matala (alavireinen, − senttiä)","sec1LeftText":"Kuulostaa himmeältä, raskaalta tai ”roikkuvalta”. Kuorossa, jousissa ja puhaltimissa näin käy useimmin, kun hengitystuki heikkenee tai linja laskee.","sec1RightTitle":"Liian korkea (ylävireinen, + senttiä)","sec1RightText":"Kuulostaa kireältä, puristetulta tai liian kirkkaalta. Syynä on usein liika jännitys, ilmanpaine tai puristusvoima – etenkin korkealla ja voimakkaasti soitettaessa.","sec1BtnFlat":"▶ Liian matala (−25 ct)","sec1BtnClean":"▶ Puhdas (0 ct)","sec1BtnSharp":"▶ Liian korkea (+25 ct)","sec2Tag":"2. Huojunnan kuuleminen","sec2Chip":"Akustinen kompassi","sec2Title":"Miksi korvasi kuulee epäpuhtaan sävelen ”aaltoiluna”","sec2Lead":"Kun kaksi säveltä on hieman eri vireessä, niiden ääniaallot vuoroin vahvistavat ja vaimentavat toisiaan. Syntyy rytmistä sykintää, jota kutsutaan <strong>huojunnaksi</strong>. Mitä kauempana sävelet ovat toisistaan, sitä nopeampaa se on. Kun sävel liukuu vireeseen, aallot hidastuvat ja katoavat tasaiseen hohteeseen. Nopeus riippuu myös sävelkorkeudesta: yksiviivaisen A:n (440 Hz) kohdalla 30 senttiä tuottaa noin 8 huojahdusta sekunnissa ja 10 senttiä noin 2,5 – oktaavia alempana vain puolet siitä.","sec2Facts":[{"name":"±30–35 ct (selvä)","desc":"Nopeaa, levotonta värinää – helppo huomata ja ihanteellinen aluksi."},{"name":"±15–20 ct (keskitaso)","desc":"Selvää sykintää, kuin kevyt tremolo äänen päällä."},{"name":"±5–10 ct (hieno)","desc":"Hidasta, laiskaa aaltoilua – kuorojen, orkesterien ja studiotyön tarkkuusalue."},{"name":"0 ct (lukittunut)","desc":"Rauhallinen hohde ja avoin sointi – sävel ”loksahtaa paikalleen”."}],"sec2BtnFast":"▶ Nopea värinä (+30 ct)","sec2BtnSlow":"▶ Hidas aaltoilu (+10 ct)","sec2BtnLocked":"▶ Lukittunut (0 ct)","sec3Tag":"3. Puhdas vai tasavireinen","sec3Chip":"Miksi 5 : 4 lukittuu","sec3Title":"Soinnussa ”puhdas” kuulostaa erilaiselta kuin pianossa","sec3Lead":"Piano on <strong>tasavireinen</strong> (jokainen puolisävelaskel on täsmälleen 100 senttiä), jotta kaikki 24 sävellajia toimivat yhtä hyvin. Laulajat, jousisoittajat ja puhaltajat voivat säätää jokaista säveltä soiton aikana ja virittää soinnut <strong>puhtaiksi</strong>, jolloin yläsävelet osuvat yhteen ilman huojuntaa:","sec3Ratios":[{"name":"Oktaavi (2 : 1)","offset":"0 ct","desc":"Sama molemmissa järjestelmissä – täysin tyyni, avoin ja kitkaton."},{"name":"Puhdas kvintti (3 : 2)","offset":"+2 ct","desc":"Vain 2 senttiä suurempi kuin pianossa – jokaisen yhtyeen vakaa selkäranka."},{"name":"Suuri terssi (5 : 4)","offset":"−14 ct","desc":"Selvästi matalampi kuin pianossa! Duurisoinnussa juuri tämä pieni rentoutuminen luo lämpimän, hohtavan lukittumisen."},{"name":"Pieni terssi (6 : 5)","offset":"+16 ct","desc":"Selvästi korkeampi kuin pianossa – antaa mollisoinnuille kirkkaan levon sumuisen jännitteen sijaan."}],"sec3Note":"<strong>Hyvä tietää harjoitellessa:</strong> Intonaatioharjoituksessa ”puhdas” tarkoittaa <em>puhdasta viritystä</em> suhteessa bordunaan tai sointuun – juuri niin kuorot, jousikvartetit ja puhallinyhtyeet virittävät oikeasti.","sec3BtnThirdEt":"▶ Suuri terssi tasavireisenä (+14 ct)","sec3BtnThirdJust":"▶ Suuri terssi puhtaana (5 : 4)","sec3BtnChordCompare":"▶ Duurisointu: tasavireinen → puhdas","sec4Tag":"4. Intonaatio yhteissoinnissa","sec4Chip":"Harmonia ja melodia","sec4Title":"Sama sävel viritetään eri tavalla sen tehtävän mukaan","sec4Lead":"Hyvä intonaatio ei ole koskaan jäykkä – muusikot tasapainottavat jatkuvasti <strong>pystysuoraa</strong> (soinnut) ja <strong>vaakasuoraa</strong> (melodia) kuuntelua:","sec4Items":["<strong>Sointujen terssit (pystysuora):</strong> Laske pitkien duurisointujen suurta terssiä hieman (−14 ct) ja nosta mollisointujen pientä terssiä kevyesti (+16 ct), kunnes värinä katoaa.","<strong>Johtosävelet (vaakasuora):</strong> Melodiassa johtosävel (esim. H ennen C:tä) nojaa usein hieman ylöspäin kohti kohdesäveltään, mikä lisää ilmeikästä vetoa.","<strong>Pohjasävel ja kvintti ankkureina:</strong> Basso ja kvintti rakentavat harmonian lattian. Kun ne ovat kivenlujasti paikallaan, terssit ja sekstit asettuvat lähes itsestään.","<strong>Voimakkuus ja korkeus:</strong> Crescendo ja korkeat sävelet nostavat helposti laulajan tai soittimen ylävireiseksi – pysy rentona ja kuuntele alaspäin bassoa."],"sec4BtnChordSharp":"▶ Duurisointu: terssi liian korkea (+18 ct yli puhtaan)","sec4BtnChordJust":"▶ Duurisointu: puhtaaksi viritetty","sec4BtnMinorJust":"▶ Mollisointu: puhtaaksi viritetty","sec5Tag":"5. Käytännön tyypilliset sudenkuopat","sec5Chip":"Laulu, jouset, puhaltimet","sec5Title":"Mihin eri soittimissa kannattaa kiinnittää huomiota","sec5Lead":"Jokaisella soittimella on intonaatiossa omat oikkunsa – kun tunnet ne, korjaat kuulemasi hetkessä:","sec5Tips":[{"name":"Laulu ja kuoro","desc":"Laskevat fraasit ja pitkät sävelet vajoavat helposti alavireisiksi; päätöksen suuri terssi kannattaa taas pitää rentona eikä puristaa sitä ylävireiseksi."},{"name":"Jouset (viulu, sello …)","desc":"Käytä vapaita kieliä puhtaiden kvinttien vertailukohtana ja kuule kohdesävel mielessäsi ennen asemanvaihtoa."},{"name":"Puhaltimet (puu- ja vaskipuhaltimet)","desc":"Ansatsi, ilmavirta ja huoneen lämpötila siirtävät yksittäisiä säveliä – kun harjoittelet asteikkoja bordunan päällä, korjaaminen muuttuu refleksiksi."},{"name":"Kitara ja nauhat","desc":"Liian kova painaminen tai kielen vetäminen sivulle nostaa säveltä; paina kieltä aivan nauhan takaa mahdollisimman kevyesti."}],"sec6Tag":"6. Harjoittelun kompassi tarkoille korville","sec6Chip":"Harjoittelustrategia","sec6Title":"4 askelta varmaan intonaatioon","sec6Lead":"Tarkka intonaatio ei ole synnynnäinen lahja, vaan harjoiteltu tottumus. Jo muutama minuutti päivässä vakaata vertailusäveltä vasten terävöittää kuuloasi selvästi:","sec6Steps":["<strong>1. Anna perustan asettua ensin:</strong> Kuuntele bordunaa tai sointua hetki ennen kuin arvioit – etsi rauhallista ”lukittumista”, älä irrallista sävelkorkeutta.","<strong>2. Hyräile hiljaa mukana:</strong> Jos olet epävarma, hyräile ensin vertailusävel ja sitten kohdesävel – äänesi tuntee usein heti, haluaako se ylös vai alas.","<strong>3. Käytä kuulokkeita kohtuullisella voimakkuudella:</strong> Etenkin ±5–15 sentin erossa hieno huojunta kuuluu kuulokkeilla paljon selvemmin kuin puhelimen pienestä kaiuttimesta.","<strong>4. Yhdistä borduna ja harjoitus:</strong> Soita tai laula hitaita asteikkoja työkalun <em>Borduna ja vertailusävel</em> päälle ja terävöitä sitten arviointikykyäsi <em>intonaatioharjoituksessa</em> tasolta 1 tasolle 5."],"sec6JumpIntervals":"Intervalleihin →","sec6JumpVocals":"Lauluun ja ääneen →","sec6JumpPhysics":"Fysiikkaan ja ääneen →","sec6JumpTemperament":"Artikkeli: Viritys ja komma →"};
const TABLATURE_REFERENCE_COPY_FI = {"sec1Tag":"1. Kuusi viivaa, kuusi kieltä","sec1Chip":"Korkea kieli ylhäällä","sec1Title":"Kuva otelaudasta","sec1Lead":"<strong>Tabulatuuri</strong> eli lyhyesti <strong>tabi</strong> näyttää, mihin asetat sormesi kitarassa. Jokainen viiva on yksi kieli: ohut, korkea <strong>e-kieli</strong> on ylimpänä, paksu, matala <strong>E-kieli</strong> alimpana.","sec1Memory":"<strong>Kuvittele näin:</strong> Aseta kitara syliisi selälleen, kielet kattoa kohti. Sinusta katsottuna korkea e-kieli on nyt kauimpana, siis ylimpänä, aivan kuten tabulatuurissa.","sec1FigTitle":"C-duurisointu: sävel kerrallaan, sitten yhdessä","sec1FigText":"Vasemmalta: A-kieli nauhalla 3, D-kieli nauhalla 2, vapaa G-kieli, {h}-kieli nauhalla 1, vapaa korkea e-kieli. Aivan oikealla kaikki viisi soivat yhtä aikaa.","sec1BtnSeq":"Peräkkäin","sec1BtnAll":"Yhtä aikaa","sec1Points":["Vasemmalla olevat kirjaimet ovat kielten nimet. Monista tabulatuureista ne puuttuvat.","Alussa oleva ”TAB” kertoo vain, että kyseessä on tabulatuuri eikä nuottiviivasto."],"sec2Tag":"2. Lukujen lukeminen","sec2Chip":"Nauha, ei sormi","sec2Title":"Jokainen luku on nauha","sec2Lead":"Luku kertoo, miltä <strong>nauhalta</strong> painat kieltä. Nauhaväli on kaulan metallisten nauhojen väli, ja painat kieltä siinä. Laskeminen alkaa kitaran lavasta päin.","sec2Points":["<strong>3</strong> tarkoittaa: paina 3. nauhalta. Se ei kerro, mitä sormea käytät.","<strong>0</strong> tarkoittaa vapaata kieltä: näppää sitä painamatta.","<strong>x</strong> tarkoittaa sammutettua: vain kosketat kieltä, ja se naksahtaa.","<strong>Vierekkäin</strong> tarkoittaa peräkkäin, vasemmalta oikealle. <strong>Päällekkäin</strong> tarkoittaa yhtä aikaa.","Jos viivalla ei ole lukua, et soita sitä kieltä."],"sec2FigTitle":"Lyhyt riffi luettavaksi mukana","sec2FigText":"Se alkaa näin: vapaa A-kieli kahdesti, A-kieli nauhalla 3, vapaa D-kieli. Lopussa kaksi kieltä soi yhtä aikaa. Merkki näyttää, missä kohdassa ollaan.","sec2Btn":"Kuuntele riffi","sec3Tag":"3. Tabulatuuri, otekaavio vai nuotit?","sec3Chip":"Kolme kirjoitustapaa","sec3Title":"Sama a-mollisointu kolmesti","sec3Lead":"Tabulatuurissa ja nuoteissa sointu on tässä sävel kerrallaan. Otekaavio näyttää sen kokonaan yhdellä kertaa.","sec3Btn":"Kuuntele","sec3TabTitle":"Tabulatuuri","sec3TabText":"<strong>Näyttää</strong> kielen, nauhan ja järjestyksen. <strong>Puuttuu:</strong> sävelten nimet ja usein rytmi.","sec3GripTitle":"Otekaavio","sec3GripLabel":"A-mollin otekaavio matalasta E-kielestä alkaen: ei soiteta, vapaa, nauha 2, nauha 2, nauha 1, vapaa","sec3GripText":"<strong>Näyttää</strong> koko otteen. Kielet ovat pystysuorassa, matala E-kieli vasemmalla, ja x tarkoittaa, ettei kieltä soiteta. <strong>Puuttuu:</strong> järjestys ja rytmi.","sec3NotesTitle":"Nuotit","sec3NotesText":"<strong>Näyttävät</strong> sävelkorkeuden ja keston mille tahansa soittimelle. <strong>Puuttuu:</strong> millä kielellä sävel soitetaan.","sec3Tool":"Otelauta-työkalu näyttää jokaisen soinnun myös tabulatuurina. Napauta siellä ”Tabulatuurina”.","sec4Tag":"4. Rytmi tabulatuurissa","sec4Chip":"Joskus mukana, joskus ei","sec4Title":"Samat luvut, eri rytmi","sec4Lead":"Luvut kertovat, mitä soitat, mutta eivät, kuinka kauan. Kohtaat kolme ratkaisua:","sec4Points":["<strong>Ei rytmiä:</strong> Tällaisia monet internetin tabulatuurit ovat. Lukujen välit ovat korkeintaan vihje.","<strong>Varret tabulatuurissa:</strong> Varret ja palkit ovat suoraan luvuissa tai viivojen alla.","<strong>Nuotit yläpuolella:</strong> Nuottiviivasto näyttää rytmin, tabulatuuri soittokohdan."],"sec4LegendTitle":"Näin Lauscher kirjoittaa sen","sec4LegendText":"Vasemmalta: <strong>neljäsosanuotti</strong>, jossa on varsi, kaksi <strong>kahdeksasosanuottia</strong>, joilla on yhteinen palkki, <strong>puolinuotti</strong>, jossa on ympyrä ja varsi, <strong>kokonuotti</strong>, jossa on ympyrä ilman vartta. Vakiintunutta sääntöä ei ole, ja muissa kirjoissa se merkitään toisin.","sec4ATitle":"Rytmi A","sec4AText":"Kaksi neljäsosanuottia, kaksi kahdeksasosanuottia, yksi neljäsosanuotti.","sec4ABtn":"Kuuntele rytmi A","sec4BTitle":"Rytmi B","sec4BText":"Neljä kahdeksasosanuottia, sitten puolinuotti.","sec4BBtn":"Kuuntele rytmi B","sec4Tip":"<strong>Vinkki:</strong> Kuuntele ensin, soita sitten. Kun sointi on korvassasi, tabulatuurin tarvitsee enää näyttää, mistä sen löydät.","sec4Article":"Artikkeli: Onko tämä tabulatuuri oikein? →","sec5Tag":"5. Soittomerkit","sec5Chip":"Painettuna ja internetissä","sec5Title":"Miten sävel soitetaan","sec5Lead":"Lukujen merkit kertovat soittotavan. Kuvassa on painettu merkki, ja nimen vieressä näet, miten se kirjoitetaan nettitabulatuureissa.","sec5Hammer":"Näppää vain ensimmäinen sävel. Toisen saat iskemällä sormen kielelle.","sec5Pull":"Näppää vain ensimmäinen sävel. Vedä sitten sormi pois, niin alempi sävel soi.","sec5Slide":"Sormi liukuu kieltä pitkin seuraavaan numeroon, ylös tai alas.","sec5Bend":"Työnnä kieltä sivulle, kunnes sävel nousee. ½ tarkoittaa puolisävelaskelta ylemmäs.","sec5Vibrato":"Otekäden sormi liikuttaa kieltä kevyesti, ja sävel värisee.","sec5Palm":"Plektrakäden syrjä lepää kevyesti kielillä tallan kohdalla. Ääni on lyhyt ja vaimea.","sec5MuteName":"Sammutettu sävel","sec5Mute":"Otekäsi vain koskettaa kieltä. Kuulet naksahduksen, et selkeää säveltä.","sec5Note":"Nettitabulatuurit eivät ole yhtenäisiä. Merkkien selitys on usein alussa tai lopussa.","sec6Tag":"6. Viritys ja capo","sec6Chip":"Yleensä alussa","sec6Title":"Viritä ensin, soita sitten","sec6Lead":"Jos mitään ei ole merkitty, tabulatuuri käyttää <strong>perusviritystä</strong>, matalasta korkeaan: E A D G {h} e. Toisenlainen viritys tai capo merkitään yleensä tabulatuurin alkuun.","sec6FigTitle":"Drop D","sec6FigText":"Matala E-kieli viritetään kokosävelaskel alemmas D:hen. Silloin voit soittaa kolmella alimmalla kielellä voimakkaita sointuja yhdellä sormella.","sec6Points":["<strong>Capon kanssa</strong> luvut lasketaan caposta: 0 on capon kohdalta soiva kieli, 2 on toinen nauha sen jälkeen.","Kun capo on 2. nauhalla, kaikki kuulostaa kaksi puolisävelaskelta korkeammalta. Luvut pysyvät samoina."],"sec7Tag":"7. Basso ja muut soittimet","sec7Chip":"Viivat = kielet","sec7Title":"Neljä kieltä, neljä viivaa","sec7Lead":"Monilla näppäilysoittimilla käytetään tabulatuuria, yleensä yksi viiva kieltä kohti. <strong>Basson</strong> tabulatuurissa viivoja on neljä: korkea G-kieli ylimpänä, matala E-kieli alimpana.","sec7FigTitle":"Bassokuljetus C-duurissa","sec7FigText":"Puhelimella matalat sävelet kuulet paremmin kuulokkeilla.","sec7Btn":"Kuuntele bassokuljetus","sec7Points":["<strong>Ukulele:</strong> myös neljä viivaa, alhaalta G C E A. G viritetään yleensä korkeaksi, joten alin viiva ei ole matalin kieli.","<strong>Oktaavia matalampi:</strong> Kitara ja basso soivat oktaavia matalammalta kuin niiden nuotit on kirjoitettu. Tabulatuurissa sillä ei ole väliä, koska se näyttää soittokohdan."],"linkTitle":"Tabulatuurit kitaralle ja bassolle","linkText":"Nuottien lisäksi on tabulatuuri: viivat ovat kieliä, luvut nauhoja.","linkBtn":"Tietopankki: Tabulatuuri →"};
const SOLFEGE_STEPS_FI = [{"syllable":"Do","degree":"1. aste (perussävel)","semitones":0,"resolvePath":[0],"resolveDesc":"On jo kotona toonikalla (Do toistuu ja vahvistaa vakauden)","color":"sage","character":"Kivenluja, levollinen, kotona","desc":"Kaikkien muiden asteiden jännite syntyy vain niiden suhteesta Do:hon. Kun melodia laskeutuu Do:lle, korvasi hengähtää."},{"syllable":"Re","degree":"2. aste","semitones":2,"resolvePath":[2,0],"resolveDesc":"Purkautuu alas toonikalle: Re → Do","color":"peach","character":"Leijuva, kysyvä, matkalla","desc":"Re on sopivasti Do:n ja Mi:n välissä. Kun fraasi pysähtyy Re:hen, se kuulostaa avoimelta ja kysyvältä – Re nojaa luonnostaan askeleen alas Do:hon."},{"syllable":"Mi","degree":"3. aste (suuri terssi)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Astelee lempeästi asteikkoa alas: Mi → Re → Do","color":"sage","character":"Lämmin, valoisa, lohduttava, vakaa","desc":"Mi tekee sävellajista duurin. Kotimatkalla se liukuu rauhassa Re:n kautta toonikan Do:hon."},{"syllable":"Fa","degree":"4. aste (subdominantti)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Purkautuu alas toonikalle: Fa → Mi → Re → Do","color":"peach","character":"Painava, vakava, alaspäin vetävä","desc":"Fa on vain puolisävelaskeleen Mi:n yläpuolella! Tämä pieni askel luo voimakkaan vedon alaspäin: Fa putoaa ensin Mi:hin ja kulkee Re:n kautta kotiin Do:hon."},{"syllable":"Sol","degree":"5. aste (dominantti)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Nousee ylös ylemmälle toonikalle: Sol → La → Ti → Do","color":"sage","character":"Säteilevä, avoin, vahva, toinen ankkuri","desc":"Sol:sta ylöspäin oktaavin yläosa nousee kohti korkeaa Do:ta (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6. aste (rinnakkaismollin perussävel)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Nousee ylös ylemmälle toonikalle: La → Ti → Do","color":"lilac","character":"Lyyrinen, hellä, hieman haikea","desc":"La on myös rinnakkaismollin perussävel. Duurissa kuunneltuna La nousee johtosävelen Ti kautta kirkkaaseen ylempään Do:hon."},{"syllable":"Ti","degree":"7. aste (johtosävel)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Johtosävelen suora purkaus ylös: Ti → Do","color":"peach","character":"Magneettinen, kiirehtivä, ylös kaipaava","desc":"Ti on vain puolisävelaskeleen ylemmän Do:n alapuolella. Mikään muu asteikon sävel ei kaipaa purkausta yhtä voimakkaasti kuin Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_FI = [{"syllable":"Do","degree":"1. aste (perussävel)","semitones":0,"resolvePath":[0],"resolveDesc":"On jo mollin toonikalla (Do toistuu ja vahvistaa vakauden)","color":"sage","character":"Vakava koti, tumma lepopiste","desc":"Myös mollissa Do on perussävel, johon kaikki palaa. Mollikolmisointu Do – Me – Sol värittää tämän kodin tummemmaksi ja vakavammaksi kuin duurissa."},{"syllable":"Re","degree":"2. aste","semitones":2,"resolvePath":[2,0],"resolveDesc":"Purkautuu alas toonikalle: Re → Do","color":"peach","character":"Levoton, etsivä, kuin huokaus","desc":"Re on kokosävelaskeleen Do:n yläpuolella. Koska matala Me on heti sen yläpuolella, Re tuntuu mollissa tiukemmalta ja levottomammalta – se vajoaa takaisin Do:hon."},{"syllable":"Me","degree":"♭3. aste (pieni terssi)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Astelee asteikkoa alas: Me → Re → Do","color":"lilac","character":"Kaihoisa, tumma ja lämmin, mietteliäs","desc":"Me on se pieni terssi, joka tekee sävellajista mollin – täsmälleen puolisävelaskelen duurin Mi:n alapuolella. Tämä yksi sävel värittää koko soinnin surulliseksi tai mietteliääksi."},{"syllable":"Fa","degree":"4. aste (subdominantti)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Purkautuu alas toonikalle: Fa → Me → Re → Do","color":"peach","character":"Raskas, surumielinen, alaspäin vetävä","desc":"Mollissa Fa on kokosävelaskeleen Me:n yläpuolella. Se kannattelee mollisubdominanttia (iv) ja vajoaa Me:n ja Re:n kautta takaisin Do:hon."},{"syllable":"Sol","degree":"5. aste (dominantti)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Nousee ylös ylemmälle toonikalle: Sol → Le → Te → Do","color":"sage","character":"Vakaa, avoin, toinen ankkuri","desc":"Kvintti on duurissa ja mollissa sama. Sol:sta linja nousee molliasteikon yläosan kautta korkeaan Do:hon."},{"syllable":"Le","degree":"♭6. aste (pieni seksti)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Nousee ylös ylemmälle toonikalle: Le → Te → Do","color":"lilac","character":"Kaipaava, kipeä, dramaattinen","desc":"Le on vain puolisävelaskeleen Sol:n yläpuolella, joten se vetää voimakkaasti takaisin alas (Le → Sol) – tyypillistä surullisille mollimelodioille. Tässä kuulet tien ylöspäin Te:n kautta korkeaan Do:hon."},{"syllable":"Te","degree":"♭7. aste (pieni septimi)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Purkautuu ylös ylemmälle toonikalle: Te → Do","color":"peach","character":"Pehmeä, modaalinen, ilman johtosävelen painetta","desc":"Te on kokosävelaskeleen ylemmän Do:n alapuolella, joten se vetää paljon vähemmän kuin duurin Ti. Vahvaa lopetusta varten harmoninen molli korottaa tämän asteen takaisin Ti:ksi – kuulet sen kadenssin duurimuotoisessa V asteen soinnussa."}];
const KNOWLEDGE_ARTICLES_FI = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Miksi sävelkorvaa kannattaa harjoittaa?","subtitle":"Mitä harjoitettu korva mahdollistaa, ketä se auttaa eniten ja miten pääset alkuun","tag":"Perusteet ja motivaatio","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Miksi sävelkorvaa kannattaa harjoittaa?</span>
        <h2>Silta mielikuvituksesi ja musiikkisi välillä</h2>
        <p class="article-lead">
          Tämä on varmasti tuttua: kuulet päässäsi tarttuvan melodian tai suosikkikappaleen, mutta soittimen ääressä etsit oikeita säveliä sokkona. <strong>Sävelkorvan harjoittaminen</strong> yhdistää nämä kaksi maailmaa, niin että kuviot, harmonian jännitteet ja groove avautuvat heti kuulemalla.
        </p>

        <h3>Mitä konkreettista sävelkorvan harjoittamisesta saa?</h3>
        <ul class="article-steps-list">
          <li><strong>Poimit melodioita ja kappaleita nopeammin korvakuulolta:</strong> Et arvaile jokaista säveltä, vaan tunnistat hypyt (<em>”Tuo on puhdas kvintti ylöspäin!”</em>) ja tutut sointukulut (<em>”Tuo on I–V–vi–IV!”</em>).</li>
          <li><strong>Soitat vapaammin, improvisoit ja teet kappaleita:</strong> Kun tunnistat, miltä subdominantti, johtosävel tai synkooppi tuntuu, jamit, laulunteko ja sovittaminen virtaavat suoraan ideoistasi.</li>
          <li><strong>Puhtaampi vire ja tiiviimpi yhteissoitto:</strong> Huomaat aiemmin, oletko todella vireessä, miten kaksi ääntä sulautuu yhteen ja missä bändin groove on.</li>
          <li><strong>Kuulet nuotit ja sointulaput mielessäsi:</strong> Nuotti ei ole enää pelkkää mustetta paperilla – kuulet, mitä seuraavaksi tulee, ennen kuin soitat säveltäkään.</li>
        </ul>

        <h3>Kenelle tästä harjoittelusta on hyötyä?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Aloittelijoille ja uteliaille kuuntelijoille (8-vuotiaista alkaen)</h5>
            <p>Et tarvitse vuosien soittotunteja etkä sujuvaa nuotinlukutaitoa. Opit uteliaasti kuuntelemalla ja suoraan vertaamalla ja rakennat aitoa musiikillista vaistoa ensimmäisestä päivästä alkaen.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Soittajille ja laulajille</h5>
            <p>Hienoa, jos soitat kitaraa, pianoa tai puhallinta tai laulat ja haluat olla vähemmän riippuvainen nuoteista ja kuulla bändin ja kuoron harmoniaa syvemmin.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Lauluntekijöille, biitintekijöille ja tuottajille</h5>
            <p>Terävöittää korvaasi sointukiertojen, bassolinjojen ja rumpugrooven tunnistamisessa sekä basarin, virvelin ja lyömäsoittimien taajuustasapainossa.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Edistyneille muusikoille ja kokeisiin valmistautuville</h5>
            <p>Harjoittele tritonuskorvauksiin, kaikkiin kromaattisiin intervalleihin, vaihtojakoisiin tahtilajeihin, kapeisiin EQ-kaistoihin vaaleanpunaisessa kohinassa ja solmisaation sävellajinvaihdoksiin asti.</p>
          </div>
        </div>

        <h3>Suurin myytti: tarvitaanko ”absoluuttinen sävelkorva”?</h3>
        <p>
          <strong>Ei lainkaan!</strong> Absoluuttinen sävelkorva (yksittäisen sävelen nimeäminen ilman yhteyttä) on harvinainen – eikä sitä juuri tarvita musiikin arjessa. Lähes kaikki musiikki elää <strong>suhteellisesta (funktionaalisesta) sävelkorvasta</strong>: siitä, miten sävelet ja soinnut käyttäytyvät <em>suhteessa toisiinsa</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Todiste heti: korvasi kuulee jo yhteyden</h4>
          <p>Olipa sävellaji C- tai F-duuri: heti kun sävellaji on selvä, korvasi tuntee luonnostaan dominantin vedon (<strong>V</strong>) ja helpotuksen, kun palataan kotiin toonikalle (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Kuuntele kokolopuke (I – IV – V7 – I)</button>
        </div>

        <h3>Näin edistyt tasaisesti (10 minuutin tapa)</h3>
        <ul class="article-steps-list">
          <li><strong>Vähän ja usein voittaa:</strong> 5–10 keskittynyttä minuuttia neljä kertaa viikossa voittaa aina yhden kahden tunnin sunnuntaimaratonin.</li>
          <li><strong>Ota keho mukaan:</strong> Hyräile haettua säveltä hiljaa, taputa perussykettä jalalla ja vertaa virheen jälkeen kohtia <strong>Valintasi</strong> ja <strong>Haettu</strong>.</li>
          <li><strong>Uteliaisuutta, ei painetta:</strong> Jokainen väärä vastaus opettaa yhtä paljon kuin osuma – suora vertailu on se, joka kehittää korvaasi.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Miten musiikista puhutaan?","subtitle":"Tunteiden, mielikuvien ja vaikutelmien kuvailua yksinkertaisesti – musiikin teoriaa ei tarvita","tag":"Kuuntelu ja keskustelu","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Havainto ja ilmaisu</span>
        <h2>Musiikista puhuminen ilman nuotteja, sointuja ja ammattisanastoa</h2>
        <p class="article-lead">
          Musiikki liikuttaa sinua, saa sinut levottomaksi tai maalaa mieleesi elävän kuvan – mutta heti kun joku kysyy <em>”No, mitä pidit?”</em>, suusta tulee vain avuton <em>”Ihan kiva”</em> tai <em>”Ei oikein mun juttu.”</em> Miksi musiikin kokemusta on niin vaikea pukea sanoiksi – ja miten se helpottuu?
        </p>

        <p>
          Moni arastelee, koska luulee tarvitsevansa sävelnimiä, teorian termejä tai soitintietoa päästäkseen mukaan keskusteluun. Et tarvitse niitä. Juttelitpa ystävien kanssa, soittotunnilla tai kuoroharjoituksessa, hyvä keskustelu tarvitsee harvoin teknistä <strong>miksi</strong>-kysymystä. Tärkeää on <strong>mitä</strong>: Mitä korviisi osuu? Mitä kehossasi tapahtuu? Miten sointi kehittyy alusta loppuun?
        </p>

        <div class="k-song-ref">
          <strong>Hyvä muistaa:</strong> Myös kokeneet kapellimestarit, elokuvasäveltäjät, studioiden äänitarkkailijat ja kuoronjohtajat käyttävät joka päivä <em>aistillisia mielikuvia ja kehollisia vertauksia</em>. Lause <em>”Alku tuntuu sankalta sumulta, ja sitten puolivälissä ikkuna avautuu yhtäkkiä”</em> kertoo paljon enemmän kuin kuivat tekniset termit.
        </div>

        <h3>1. Kultainen käänne: arvostelusta havaintoon</h3>
        <p>
          Yleistuomiot, kuten <em>”tylsä”</em>, <em>”outo”</em> tai <em>”mahtava”</em>, katkaisevat keskustelun, koska ne eivät kerro toiselle, mitä sinulle oikeasti välittyi. <strong>Havainnon</strong> jakaminen taas avaa oven. Tämä yksinkertainen kolmen askeleen silta toimii missä tahansa:
        </p>
        <ul class="article-steps-list">
          <li><strong>Missä kohdassa kappaletta?</strong> Ankkuroi hetki aikaan: <em>”Heti alussa”</em>, <em>”Kun se keskellä kasvaa”</em>, <em>”Juuri ennen loppua”</em> tai <em>”Siinä yhtäkkisessä pudotuksessa.”</em></li>
          <li><strong>Mitä minulle tapahtuu siinä?</strong> Puhu lempeästi omasta kokemuksestasi: <em>”Minusta se tuntuu…”</em>, <em>”Korvani huomaa…”</em>, <em>”Juuri siinä tunnen vedon…”</em></li>
          <li><strong>Mikä arkinen kuva sopii?</strong> Lainaa tavallisia sanoja tilasta, valosta, kosketuksesta tai liikkeestä: <em>”ahdas”</em>, <em>”lämmin”</em>, <em>”kiireinen”</em>, <em>”kuin saisi vihdoin hengittää ulos.”</em></li>
        </ul>

        <h3>2. Kuuntelun kuusi arkista ulottuvuutta</h3>
        <p>
          Et tarvitse paksua sanastoa. Melkein kaikki, mitä kuunnellessasi koet, mahtuu kuuteen aistialueeseen, jotka jokainen ymmärtää vaistomaisesti:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Tunnelma ja tunteen sävy</h5>
            <p>Katso hieman pidemmälle kuin ”iloinen vai surullinen”: tuntuuko se <em>lohduttavalta, kaihoisalta, kaipaavalta, ylpeältä, leikkisältä, levottomalta, hauraalta, juhlavalta, ironiselta, vakaalta, sovittelevalta</em> vai <em>haikealta</em>? Myös sekoittuneiden tunteiden nimeäminen auttaa: <em>”Pinnalta valoisa, mutta alla väsynyt.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Tila, läheisyys ja tiheys</h5>
            <p>Kuinka täysi tai läheinen hetki on? Hyödyllisiä vastakohtia: <em>ahdas, täyteen pakattu, raskas, ruuhkainen, tiheä</em> ja <em>avara, ilmava, läpikuultava, niukka, hento</em> – tai <em>kuiskauksen lähellä korvaasi</em> ja <em>kaukainen, suuressa salissa kaikuva</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Väri, lämpötila ja pinta</h5>
            <p>Kuvittele, että kosketat ääntä tai näet sen: onko se <em>lämmin, kultainen, samettinen, matta, maanläheinen, savuinen, pehmeä</em> – vai <em>viileä, lasimainen, hopeinen, kirkas, häikäisevä, terävä, rakeinen, hauras, metallinen</em>? Myös paino auttaa: <em>vakaa kuin kivi</em> tai <em>höyhenenkevyt</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Liike, energia ja veto</h5>
            <p>Huomaa, miten kehosi haluaa vastata: <em>eteenpäin syöksyvä, pomppiva, laahaava, kompasteleva, keinuva, kiertävä, hengästynyt, rento, epäröivä</em>. Kysy: <em>Työntääkö se minua eteenpäin, keinuttaako se lempeästi vai pysäyttääkö se ajan kokonaan?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Kaari, jännite ja hengitys</h5>
            <p>Musiikki kertoo pienen tarinan: <em>vauhdin kerääminen, odotus, käännekohta, yhtäkkinen vapautus, vetäytyminen, jälkikaiku, vastaamaton kysymys, kotiinpaluu</em>. Lauseet <em>”siinä pidätän hengitystäni”</em> ja <em>”paino putoaa hartioilta”</em> ymmärretään aina.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Miten äänet toimivat yhdessä</h5>
            <p>Vaikka et tuntisi soittimien nimiä, voit kuvata tehtäviä: <em>”Yksi ääni astuu esiin puhumaan, muut muodostavat pehmeän tyynyn”</em>, <em>”kuin heiteltäisiin palloa edestakaisin”</em>, <em>”liikkuvat yhtenä möhkäleenä”</em> tai <em>”puhuvat toistensa ohi.”</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kuuntelukoe: kuule vastakkaiset sanat suoraan</h4>
          <p>Unohda teoria kymmeneksi sekunniksi – huomaa vain, mikä <strong>arkinen tuntemus</strong> kustakin parista tulee mieleesi:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Ahdas ja täysi</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Avara ja ilmava</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Lämmin ja pehmustettu</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Kirkas ja terävä</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Eteenpäin syöksyvä</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Leijuva ja tyyni</button>
          </div>
        </div>

        <h3>3. Mikä vie keskustelua eteenpäin – ja mikä pysäyttää sen</h3>
        <p>
          Tietyt tavat jarruttavat musiikista puhumista huomaamatta tai aiheuttavat väärinkäsityksiä – etenkin kun kuuntelijoiden taustat ovat erilaiset.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Hyödytöntä ja pysäyttävää</h5>
            <p><strong>Tyhjät arvosanat:</strong> ”Hyvä / huono / halpa / ammattimainen / epämusikaalinen.” Ne antavat tuomion, mutta toinen jää arvaamaan, mitä oikeasti kuulit.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Selkeää ja kutsuvaa</h5>
            <p><strong>Kuvaile muutosta:</strong> ”Lempeä alku vei minut heti mukanaan, mutta puolivälissä se alkoi tuntua minusta hieman kiireiseltä ja kovalta.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Arvailuun perustuvat muotisanat</h5>
            <p>Sanat ”väärin”, ”atonaalinen”, ”säröytyy” tai ”liian dynaaminen”, kun oikeasti tarkoitat ”se hankaa pahasti”, ”se tuntuu liian kovalta” tai ”siitä puuttuu lämpöä” – ammattilaisille noilla termeillä on usein tarkka tekninen merkitys.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Aidot arkiset mielikuvat</h5>
            <p>Pysy luonnollisena: ”En tiedä hienoa sanaa, mutta juuri siinä tuntuu kuin kaksi reunaa hankaisi toisiaan vasten ja sitten kaikki pehmenisi taas.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Henkilökohtaiset hyökkäykset ja stereotypiat</h5>
            <p>”Ei yhtään tunnetta” tai ”Kuulostaa hissimusiikilta / pelkältä kaupalliselta hötöltä.” Ihmisten tai tyylilajien leimaaminen sammuttaa uteliaisuuden heti.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nimeä pinta ja vastakohta</h5>
            <p>”Minulle tämä kohta virtaa niin sulavasti ja tasaisesti, että kaipaan yhtä pientä yllätystä tai rosoista reunaa, johon tarttua.”</p>
          </div>
        </div>

        <h3>4. Lausekääntäjä: epämääräisestä eläväksi ja selkeäksi</h3>
        <p>
          Usein tarvitaan vain yksi konkreettinen kuva, ja epämääräinen aavistus muuttuu sellaiseksi, jonka kaikki ymmärtävät heti:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Älä sano: ”Kuulostaa jotenkin oudolta / väärältä.”</strong>
              <span>Kokeile: ”Jokin hankaa minusta siinä epämukavasti – levotonta, melkein kuin menettäisi hetkeksi tasapainon.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Älä sano: ”Supertylsää.”</strong>
              <span>Kokeile: ”Se pysyy pitkään täsmälleen samassa tunnehuoneessa; odotan koko ajan kipinää tai muutosta.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Älä sano: ”Aivan mahtavaa!”</strong>
              <span>Kokeile: ”Tuo siirtymä avautuu niin avaraksi, että tuntuu kuin astuisi vihdoin raittiiseen ilmaan.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Älä sano: ”Se on jotenkin liian nopea.”</strong>
              <span>Kokeile: ”Minusta asiat kasautuvat siinä toistensa päälle – se tuntuu hätäiseltä, vaikka tempo pysyy tasaisena.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Älä sano: ”Liian kovaa / ärsyttävää!”</strong>
              <span>Kokeile: ”Voimakkaammassa kohdassa kaikki ahtautuu yhteen ja tuntuu korvissani kirkkaalta ja pistävältä.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Älä sano: ”Pelkkää surullista musiikkia.”</strong>
              <span>Kokeile: ”Ei traagista – ennemminkin hiljaista, mietteliästä ja pehmeästi lohduttavaa, kuin hämärän laskeutuminen.”</span>
            </div>
          </div>
        </div>

        <h3>5. Arjen vinkkejä eri tilanteisiin</h3>
        <ul class="article-steps-list">
          <li><strong>Konsertin jälkeen tai ystävien kanssa kuunnellessa:</strong> Vaihda <em>”Piditkö siitä?”</em> lämpimämpiin kysymyksiin: <em>”Mikä hetki jäi mieleesi?”</em>, <em>”Mikä sää tai elokuvan kohtaus sopisi tähän?”</em> tai <em>”Missä kohdassa se vei mukanaan – ja missä ajatuksesi lähtivät harhailemaan?”</em></li>
          <li><strong>Kuorossa, bändissä tai tunnilla:</strong> Kerro ensin, mikä jo toimii, ennen kuin pyydät muutosta (<em>”Alku kuulostaa ihanan hiljaiselta ja läheiseltä – kertauksessa toivoisin vielä enemmän hehkua ja nostetta”</em>). Ja oppilaana voit aina sanoa <em>”Tuo kohta tuntuu minusta kireältä / raskaalta / kiireiseltä”</em> – hyvä opettaja osaa muuttaa tällaisen aistivihjeen suoraan avuksi.</li>
          <li><strong>Kun kaksi kuuntelijaa kuulee aivan eri asioita:</strong> Siinä, missä sinä tunnet <em>rauhan</em>, toinen voi kuulla <em>yksinäisyyden</em>. Omat muistot, mieliala ja tausta kuuntelevat aina korvien mukana – juuri näiden vilpittömien vaikutelmien vertailu tekee musiikista puhumisesta rikasta.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Taskulunttilappu (4 helppoa kysymystä mihin tahansa)</h4>
          <p>Kun sanat loppuvat, valitse vain <strong>yksi</strong> näistä neljästä näkökulmasta:</p>
          <ul class="article-steps-list">
            <li><strong>Väri ja tunnelma:</strong> Lämmin, pehmeä ja tumma – vai kirkas, viileä ja terävä?</li>
            <li><strong>Tila:</strong> Ahdas ja aivan lähellä – vai avara, avoin ja ilmava?</li>
            <li><strong>Liike:</strong> Eteenpäin työntyvä, keinuva, kompasteleva – vai paikallaan leijuva?</li>
            <li><strong>Käännekohta:</strong> Mikä yksittäinen hetki muuttaa kappaleen tunnelman?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Muoto-oppi","subtitle":"Kuule, miten osat liittyvät toisiinsa kaksi- ja kolmiosaisessa muodossa, rondossa ja muunnelmissa","tag":"Musiikillinen muoto","extraCopy":{"sentence":["Lauserakenne ottaa vauhtia","Myös lauserakenne voi alkaa samoilla kolmella sävelellä. Musiikissa se tarkoittaa tapaa rakentaa melodia: ajatus toistetaan heti, usein eri korkeudelta. Sitten rakennuspalat lyhenevät ja työntyvät kohti lopuketta. Periodi kysyy ja vastaa, lauserakenne pyrkii maaliin.","▶ Kuuntele lauserakenne"],"strophic":["Säkeistölaulu","Jokainen säkeistö tuo uudet sanat, mutta musiikki pysyy samana. Jo yhden säkeistön jälkeen voit laulaa mukana. Näin toimivat monet kansanlaulut ja myös Schubertin ”Heidenröslein”."],"through":["Läpisävelletty","Tässä jokainen osa saa oman musiikkinsa. Näin laulu voi seurata tarinaansa askel askeleelta, kuten Schubertin ”Erlkönig” (Keijujen kuningas). Siinä pianon takova rytmi pitää kaiken koossa. Kuuntele jokaisessa rajakohdassa: palaako jotain tuttua?"],"bar":["Bar-muoto AAB","Kaksi samanlaista osaa, nimeltään Stollen, johtaa uuteen kolmanteen osaan, joka on Abgesang. Saksalaiset minnelaulajat rakensivat säkeistönsä näin, samoin monet myöhemmät koraalit, kuten ”Wachet auf, ruft uns die Stimme” (Sions väktare). Toisin kuin AABA:ssa, musiikki päättyy tässä B-osaan."],"blues":["Kahdentoista tahdin blues","Myös monet bluessäkeistöt noudattavat kaavaa AAB, tässä kolmena neljän tahdin säkeenä. Ensimmäinen säe toistetaan, kolmas vastaa. Alla soinnut liikkuvat ensimmäisen, neljännen ja viidennen asteen välillä: I, IV ja V. Kuuntele jokaisen säkeen alkua. Toinen alkaa IV asteelta, kolmas V asteelta."],"aaba":["Laulumuoto AABA","Tätä kaavaa noudattavat monet jazzstandardit ja myös Beatlesin ”Yesterday”. A-osan teema kuullaan kahdesti, kunnes se jää korvaan. Sitten B, väliosa, tuo jotain uutta ja jättää lopun avoimeksi. Hyräile, mitä seuraavaksi pitäisi tulla, ennen kuin A palaa. Usein jokainen osa on kahdeksan tahdin mittainen. Tässä se on vain kaksi tahtia."],"verseChorus":"Pop- ja rockkappaleissa vuorottelevat enimmäkseen säkeistö ja kertosäe. Jokaisessa säkeistössä on uudet sanat, kertosäe palaa samoin sanoin. Lue tästä, miten intro, esikertosäe ja väliosa sopivat mukaan:","sonataKey":"Tässä on kokonainen osa pienoiskoossa. 1 on pääteema, 2 on sivuteema ja nuoli on ylimeno. 1′ on muunneltu pääteema.","sonataCompare":"Pääteeman pitkä sävel on C, kotisävel. Soita esittelyjakso ja kertausjakso peräkkäin ja hyräile sitä kummankin lopussa. Esittelyjaksossa sivuteema päättyy toiseen säveleen, G:hen. Kertausjaksossa kohtaat C:si uudelleen, oktaavia matalammalla."},"render":() => renderMusicalFormArticle({
      heading: "Milloin alku palaa?",
      lead: "Musiikillinen muoto on tapa, jolla kappaleen osat liittyvät toisiinsa. Hyräile alku ja kuuntele sitten toistoa, muuntelua ja vastakohtia. Mikä palaa täsmälleen sellaisena kuin muistat? Mikä muuttuu? Mikä kuulostaa täysin uudelta?",
      periodTitle: "Motiivista periodiin",
      period: "Motiivi on lyhyt, tunnusomainen ajatus. Useat motiivit voivat muodostaa fraasin, jonka voisit laulaa yhdellä hengityksellä. Kuuntele tämän periodin kummankin puoliskon alussa samoja kolmea säveltä. Etusäe jättää kysymyksen auki. Jälkisäe vastaa vahvemmalla lopukkeella.",
      periodPlay: "▶ Kuuntele kysymys ja vastaus",
      letters: "Suuremmille osille käytetään kirjaimia. Ensimmäinen on A. Jos se palaa muuttumattomana, kirjoita taas A. Muunneltu paluu on A′, ja uusi osa on B. Näissä pienoiskappaleissa jokainen osa kestää kaksi tahtia.",
      binary: ["Kaksiosainen muoto", "A nousee kahdella hypyllä ja palaa alkusäveleensä. B alkaa korkealta ja laskeutuu kolmella pidemmällä sävelellä. Tässä musiikki päättyy B-osaan."],
      ternary: ["Kolmiosainen muoto", "Alku on sama. Kun B päättyy, hyräile A:n ensimmäiset sävelet. Tällä kertaa koko alkuosa palaa ja kehystää keskiosan."],
      rondo: ["Rondo", "A palaa yhä uudelleen kertautuvana teemana. Sen kanssa vuorottelevat erilaiset välikkeet. Tunnistatko C:n matalan sävelen kolmesta nopeasta toistosta?"],
      variations: ["Teema ja muunnelmat", "Teema A kuuluu yhä jokaisessa muunnelmassa. A′:ssa muuttuu vain rytmi. A″:ssa hyppyjä täytetään lisäsävelillä. Kuuntele ensimmäistä ja viimeistä säveltä."],
      sonataTitle: "Sonaattimuoto",
      sonata: "Sonaatissa voi olla useita osia. Sonaattimuoto taas kuvaa yhden osan rakennetta. Kuuntele, missä sävellajissa tuttu teema palaa.",
      stages: [
        ["Esittelyjakso", "Pääteema voi alkaa C-duurissa. Ylimeno johtaa sivuteemaan, joka on tässä G-duurissa."],
        ["Kehittelyjakso", "Lyhyt motiivi kulkee eri sävellajien läpi. Saatat tunnistaa sen pelkästä rytmistä."],
        ["Kertausjakso", "Pääteema palaa. Nyt myös sivuteema on pääsävellajissa C-duurissa. Lopuksi osan voi päättää coda."]
      ],
      tipTitle: "Kartoita kappale korvakuulolta",
      tip: "Kirjoita lempikappaleestasi kirjainrivi. Merkitse ensimmäisellä kuuntelulla rajat taukojen tai vahvojen lopukkeiden kohdalle. Kuuntele uudelleen ja tarkista, tuoko jokainen raja uutta musiikkia. Jos seuraavassa säkeistössä sanat vaihtuvat mutta sävelmä pysyy samana, käytä samaa kirjainta.",
      more: "Melodia ja laulun muoto"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Musiikin historia ja aikakaudet","subtitle":"Seitsemän pysähdystä keskiajalta nykypäivään, mukana kuuntelunäytteitä ja teoksia, joihin tutustua","tag":"Kuuntelu ja oppiminen","render":() => renderMusicHistoryArticle({
      heading: "Kuinka monta ääntä kuulet?",
      lead: "Soita kaksi ensimmäistä esimerkkiä peräkkäin. Sävelmä pysyy samana. Mikä muuttuu, kun mukaan tulee toinen ääni?",
      examples: "Vuosiluvut antavat karkean kuvan länsimaisen taidemusiikin vaiheista. Tyylit limittyvät. Painikkeista kuulet lyhyitä, tätä artikkelia varten kirjoitettuja esimerkkejä. Luetellut teokset ovat kuunteluvinkkejä.",
      since: "Vuodesta 1945",
      listen: "Kuuntele vaikkapa",
      medieval: ["Keskiaika", "Hildegard Bingeniläinen kirjoitti lauluja luostarinsa jumalanpalveluksiin. Vaikka moni laulaisi saman sävelmän yhdessä, kuulet vain yhden melodialinjan. Tätä kutsutaan yksiäänisyydeksi. Keskiajalla kehittyi myös musiikkia, jossa on useita itsenäisiä ääniä.", "Yksi melodia"],
      renaissance: ["Renessanssi", "Painetut nuotit auttoivat teoksia leviämään laajalle. Josquin des Prez’n moteteissa äänet poimivat ajatuksia toisiltaan. Kuuntele, miten alempi ääni toistaa ylemmän alun. Tätä kutsutaan imitaatioksi.", "Kaksi ääntä"],
      baroque: ["Barokki", "Venetsiassa avattiin ensimmäiset julkiset oopperatalot. Vivaldista Bachiin säveltäjät käyttivät usein basso continuoa. Cembalon tai luutun kaltainen soitin soitti sointuja bassolinjan päälle. Tässä lyhyt kuvio siirtyy askelittain alaspäin basson yllä. Tätä kutsutaan sekvenssiksi.", "Sekvenssi"],
      classical: ["Wieniläisklassismi", "Haydn, Mozart ja Beethoven muovasivat Wienin konserttielämää. Kuuntele säestyksen murtosointuja. Niiden yläpuolella melodia alkaa kahdesti samalla tavalla. Kumpi loppu kuulostaa kysymykseltä ja kumpi vastaukselta?", "Kysymys ja vastaus"],
      romantic: ["Romantiikka", "Salongeissa ja konserttisaleissa pianistit saivat melodiat laulamaan. Clara Schumann ja Frédéric Chopin esiintyivät molemmat pianisteina. Seuraa ylintä ääntä, joka laskee puolisävelaskelin ja nousee lopussa taas.", "Kromaattinen linja"],
      modern: ["Varhainen modernismi", "Pariisissa säveltäjät kokeilivat sointivärejä ja rytmejä. Stravinskyn baletti Kevätuhri on täynnä odottamattomia aksentteja. Laske tässä kahdeksan tasaista iskua. Aksentit ryhmittelevät ne kahdeksi kolmen ja yhdeksi kahden iskun ryhmäksi.", "Aksentit 3 + 3 + 2"],
      contemporary: ["Sodanjälkeinen musiikki tähän päivään", "Elektroninen musiikki, minimalismi ja monet muut tyylit elävät rinnakkain. Steve Reich käyttää toistuvia kuvioita. Caroline Shaw yhdistää laulua, puhetta ja kuiskauksia teoksessa Partita for 8 Voices. Tässä esimerkissä kuvio saa jokaisella toistolla yhden sävelen lisää.", "Kasvava kuvio"],
      tipTitle: "Yksi vihje riittää harvoin",
      tip: "Vertaa barokin ja minimalismin esimerkkejä. Molemmissa käytetään toistoa. Siirtyykö kuvio uudelle korkeudelle vai kasvaako se pidemmäksi? Kuvaile kuulemaasi, ennen kuin sijoitat musiikin aikakauteen.",
      world: "Maailman säveljärjestelmät"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Musiikin lajit","subtitle":"Sonaatista requiemiin. Kuka musiikkia esittää, ja missä tilanteessa?","tag":"Kuuntelu ja oppiminen","render":() => renderMusicalGenresArticle({
      heading: "Mitä soittimet paljastavat?",
      lead: "Viulu ja piano soittavat yhdessä. Tekeekö se kappaleesta sonaatin? Esittäjät antavat ensimmäisen vihjeen. Myös tilanne, sanat ja rakenne auttavat tunnistamaan musiikin lajin.",
      exampleTitle: "Yksi teos, kolme kysymystä",
      example: "Mikä Beethovenin viides on? Sinfonia, se on teoksen laji. Miten ensimmäinen osa on rakennettu? Se noudattaa sonaattimuotoa. Mihin aikakauteen se kuuluu? Wieniläisklassismiin.",
      demos: "Painikkeista kuulet lyhyitä, tätä artikkelia varten kirjoitettuja esimerkkejä. Suositukset ovat kokonaisia teoksia, joihin voit tutustua erikseen.",
      listen: "Kuuntele vaikkapa",
      instruments: "Kuka saa melodian?",
      sonata: ["Sonaatti", "Sonaatissa on usein useita osia. Se voi olla kirjoitettu yhdelle tai kahdelle soittimelle. Tässä piano vastaa viululle. Ne päättävät yhdessä.", "Viulu ja piano"],
      quartet: ["Jousikvartetti", "Nimi tarkoittaa sekä yhtyettä että sille kirjoitettua teosta. Kaksi viulua, alttoviulu ja sello soittavat kukin omaa stemmaansa. Laske soittimien sisääntulot matalimmasta korkeimpaan.", "Neljä sisääntuloa"],
      symphony: ["Sinfonia", "Sinfonia on orkesteriteos, jossa on yleensä useita osia. Yksittäiset soittimet voivat nousta hetkeksi esiin. Kuuntele, miten vaskipuhaltimet ottavat sävelmän jousilta.", "Orkesteri"],
      concerto: ["Soolokonsertto", "Soolosoitin kohtaa orkesterin. Alku on sama kuin sinfoniaesimerkissä. Tällä kertaa piano vastaa nopealla juoksutuksella, ja sitten koko orkesteri palaa. Tutti tarkoittaa kaikkia yhdessä.", "Soolo ja tutti"],
      movement: "Miten musiikki liikkuu?",
      march: ["Marssi", "Marssia kuljettaa tasainen kävelysyke, usein 2/4 tai 4/4. Laske esimerkin ajan yksi, kaksi. Matala bassosävel osuu ykköselle.", "Kaksijakoinen tahti"],
      waltz: ["Valssi", "Valssi on kolmijakoinen tanssi. Melodiassa on samat sävelet kuin marssissa. Kuinka monta kevyttä sointua nyt seuraa jokaista bassosäveltä?", "Kolmijakoinen tahti"],
      suite: ["Sarja", "Sarja (suite) kokoaa yhteen useita erillisiä kappaleita. Barokin sarjassa on usein tansseja, kuten allemande, courante, sarabande ja gigue. Sarja voi myös koostua baletin musiikista."],
      voices: "Mitä ääni kertoo?",
      lied: ["Yksinlaulu", "Yksinlaulu, saksaksi Lied, on usein runo, joka on sävelletty laulajalle ja pianolle. Piano voi kuvata tapahtumia tai kommentoida sanoja. Tässä se toistaa sanattoman laulumelodian.", "Laulu ja piano"],
      opera: ["Ooppera", "Laulajat esittävät näytelmän henkilöitä lavalla. Resitatiivi seuraa usein puheen rytmiä. Aariassa henkilö voi viipyä yhdessä tunteessa."],
      oratorio: ["Oratorio", "Solistit, kuoro ja orkesteri kertovat usein raamatullisen tarinan, yleensä ilman näyttämötoimintaa. Myös oratoriossa on aarioita ja resitatiiveja. Yksittäinen aaria kertoo harvoin, kuuletko oopperaa vai oratoriota."],
      texts: "Mitkä sanat on sävelletty?",
      cantata: ["Kantaatti", "Kantaatissa yhdistyy usein useita osia laulajille ja soittimille. Se voi olla hengellinen tai maallinen. Bach kirjoitti monia kirkkokantaatteja tietyille sunnuntaille ja juhlapäiville."],
      mass: ["Messu", "Messu säveltää liturgisia tekstejä, kuten Kyrie, Gloria, Credo, Sanctus ja Agnus Dei. Kuuntele, miten neljä kuoron ääntä siirtyy yhdessä samassa rytmissä soinnusta sointuun.", "Neljä kuoron ääntä"],
      requiem: ["Requiem", "Requiem oli alun perin messu vainajille. Se on saanut nimensä alkusanoista ”Requiem aeternam” eli ikuinen lepo. Myöhemmin säveltäjät kirjoittivat muistoteoksia myös vapaasti valittuihin teksteihin."],
      tipTitle: "Kuuntele uudelleen",
      tip: "Vertaa sinfoniaa ja soolokonserttoa. Kuka vastaa samaan alkuun? Kuuntele kokonaisessa teoksessa, nouseeko tämä soitin toistuvasti johtoon. Pelkkä lyhyt soolo ei riitä konserton tunnistamiseen.",
      more: "Orkesterit ja yhtyeet"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Neljän soinnun ilmiö","subtitle":"Miksi sadat hitit rakentuvat täsmälleen samoista neljästä soinnusta","tag":"Kadenssit ja pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonia popmusiikissa</span>
        <h2>Miksi 4 sointua kuljettaa 1 000 maailmanhittiä?</h2>
        <p class="article-lead">
          Beatlesista (<em>Let It Be</em>) Adeleen (<em>Someone Like You</em>), Green Dayhin ja Taylor Swiftiin – yksi kaava löytyy kaikkialta: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Kuuntele kaava heti (C-duurissa: C – G – Am – F):</h4>
          <p>Kuuntele, miten tunteen väri muuttuu tahdista toiseen:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Soita popin sointukulku (I – V – vi – IV)</button>
        </div>

        <h3>Neljän tahdin psykologia</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Tahti 1 – toonika (I):</strong> Kaikki alkaa selkeänä, vakaana ja erehtymättömänä. Tiedämme heti, missä koti on.
          </li>
          <li>
            <strong>Tahti 2 – dominantti (V):</strong> Avaa näkymän ja vie napakasti eteenpäin.
          </li>
          <li>
            <strong>Tahti 3 – rinnakkaismolli (vi):</strong> Tässä tunne kääntyy! Harmonia ei palaa suoraan kotiin, vaan kiertää <em>harhalopukkeen</em> kautta ja tuo kertosäkeeseen lämmintä nostalgiaa.
          </li>
          <li>
            <strong>Tahti 4 – subdominantti (IV):</strong> Tahti 4 ei sulje ovea, vaan jää auki kuin syvä hengenveto – ja palaa saumattomasti tahtiin 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Lähtökohdan vaihtaminen</h4>
          <p>
            Monet tuottajat säilyttävät täsmälleen samat neljä sointua mutta aloittavat kierron 3. soinnusta (rinnakkaismollista: <strong>vi – IV – I – V</strong>), kuten Toto <em>Africa</em>-kappaleen kertosäkeessä. Kierrosta tulee heti tummempi, tunnelmallisempi ja dramaattisempi (kuten Linkin Parkin <em>Numb</em> tai Eagle-Eye Cherryn <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Vertaa mollista alkavaa kiertoa (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Musiikin vetovoima: johtosävel ja tritonus","subtitle":"Miten kaksi puolisävelaskelta saa aivosi kaipaamaan purkausta","tag":"Jännite ja purkaus","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonian painovoima</span>
        <h2>Miksi musiikki vetää meitä kotiin kuin painovoima?</h2>
        <p class="article-lead">
          Kun kuuntelemme tonaalista musiikkia, emme kuule säveliä irrallisina pisteinä – tunnemme niiden välillä magneettisia voimia. Suurimman työn tekee kaksi pientä puolisävelaskeleen mekanismia.
        </p>

        <h3>1. Johtosävel (7 → 1)</h3>
        <p>
          Duuriasteikossa 7. asteen (C-duurissa <strong>H</strong>) ja ylemmän toonikan (<strong>C</strong>) väli on vain yksi puolisävelaskel. Soita asteikkoa C:stä ylös H:hon ja pysähdy siihen, niin korvasi suorastaan vaatii viimeistä säveltä:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Asteikko pysähtyy H:hon (purkautumatta!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Kuuntele purkaus H → C</button>
        </div>

        <h3>2. Tritonuksen purkaus (V7 → I)</h3>
        <p>
          Lisää dominanttisointuun (G-duuri) pieni septimi (<strong>F</strong>), niin saat soinnun <strong>G7</strong>. Siinä kaksi säveltä hankaa <strong>tritonuksen</strong> päässä toisistaan:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. aste) haluaa nousta puolisävelaskeleen <strong>C</strong>:hen.</li>
          <li><strong>F</strong> (4. aste) haluaa sulaa puolisävelaskeleen alas <strong>E</strong>:hen.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Kuuntele, miten molemmat johtavat sävelet painuvat sisäänpäin:</h4>
          <p>Ensin F ja H soivat yhdessä terävässä jännitteessä, sitten ne puristuvat sisäänpäin E:ksi ja C:ksi (pelkkä vapautus):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Kuuntele tritonuksen purkaus (F+H → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Kylmien väreiden sointukulku: molli-iv → I","subtitle":"Beatlesista Radioheadiin ja Disneyyn: duuri muuttuu haikeaksi","tag":"Laulunteon salaisuus","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonian väri</span>
        <h2>Popmusiikin tunteikkain soinnunvaihto?</h2>
        <p class="article-lead">
          Kuvittele aurinkoinen kesäpäivä (duuritoonika <strong>I</strong>), kirkas pilvi lipuu ohi (subdominantti <strong>IV</strong>) – ja yhden haikean hetken ajan valo on kultainen ja nostalginen, ennen kuin aurinko palaa.
        </p>

        <h3>Mitä kulussa IV → iv → I tapahtuu?</h3>
        <p>
          C-duurissa subdominantti on <strong>F-duurikolmisointu (F – A – C)</strong>. Laske sen keskimmäistä säveltä <strong>A</strong> puolisävelaskel <strong>As</strong>:ksi, niin siitä tulee <strong>f-molli (iv)</strong>. Tämä lainattu <strong>As</strong> tulee C-duurin muunnosmollista ja liukuu saumattomasti alas C-duurin <strong>G</strong>:hen (samettinen kromaattinen linja: <strong>A → As → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Kuuntele suora vertailu:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Tavallinen: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Mollikikka: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kuuluisia kappaleita, joissa tämä käänne kuullaan</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – ”In My Life”</strong></li>
          <li><strong>Radiohead – ”Creep”</strong> (säkeistön ja kertosäkeen koko kierto: G – H – C – Cm)</li>
          <li><strong>Oasis – ”Don’t Look Back in Anger”</strong> (esikertosäkeessä)</li>
          <li><strong>Green Day – ”Wake Me Up When September Ends”</strong></li>
          <li>Lukemattomat <strong>Disneyn ja Pixarin loppukohtaukset</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonanssi ja dissonanssi: tanssivat ääniaallot","subtitle":"Yksinkertaisista lukusuhteista kriittiseen kaistaan ja musiikilliseen yhteyteen","tag":"Fysiikka ja akustiikka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fysiikka ja psykoakustiikka</span>
        <h2>Dissonanssi ei ole ”väärin” – se vie eteenpäin!</h2>
        <p class="article-lead">
          Moni aloittelija pitää <strong>konsonanssia</strong> ”kauniina” ja <strong>dissonanssia</strong> ”rikkinäisenä”. Todellisuudessa ne ovat äänellä kerrotun tarinan jin ja jang: konsonanssi on <em>lepoa ja perille pääsyä</em>, dissonanssi <em>liikettä, maustetta ja kaipuuta</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Nopea kuuntelukoe: jännite tarvitsee purkauksen</h4>
          <p>Kuuntele ensin puhdasta, paikallaan pysyvää konsonanssia – ja sitten kitkaa, joka purkautuu puhtaasti kotiin:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Vain puhdas konsonanssi (paikallaan)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Kitka → purkaus</button>
          </div>
        </div>

        <h3>1. Ei mustavalkoista: neljä astetta</h3>
        <p>
          Pythagoras havaitsi jaetulla kielellä: mitä pienempiä kokonaislukuja taajuussuhteessa on, sitä saumattomammin kaksi säveltä sulautuu yhteen. Teoriassa intervallit jaetaan neljään selvästi erottuvaan ryhmään:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Täydellinen konsonanssi (täysi sulautuminen)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktaavi (2:1), puhdas kvintti (3:2) ja puhdas kvartti (4:3): niin puhtaat ja yhteen lukittuneet, että kuulet melkein yhden äänen – sopivat voimasointuihin, bordunaan ja kaikuviin lopetuksiin.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktaavi (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kvintti (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kvartti (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Epätäydellinen konsonanssi (lämmin ja värikäs)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Suuret ja pienet terssit ja sekstit: tarpeeksi itsenäisiä hehkumaan lämmintä duurin tai mollin tunnetta. Hauska tieto: varhaiskeskiajan teoreetikot pitivät terssejä dissonansseina, ennen kuin renessanssi teki niistä harmonian sydämen!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ S. terssi (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ P. terssi (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ S. seksti (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Pehmeä dissonanssi (sulavaa liikettä ja sielua)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Suuri sekunti ja pieni septimi tuovat mukaan lempeän, liikkuvan kitkan – välttämätön bluesissa, sielukkaassa R&amp;B:ssä ja jazzin täyteläisissä septimisoinnuissa.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ S. sekunti (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ P. septimi (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Terävä dissonanssi (paljon energiaa ja karheutta)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Pieni sekunti, suuri septimi ja tritonus törmäävät nopeaksi huojunnaksi – kuin Tappajahain kiertelevä hai tai johtosävel, joka nojaa kiireesti kotiin.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritonus (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ S. septimi (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ P. sekunti (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Mitä korvassasi tapahtuu biologisesti?</h3>
        <ul class="article-steps-list">
          <li><strong>Kriittinen kaista (simpukka):</strong> Sisäkorvan basilaarikalvolla taajuuksien aistinsolut ovat vierekkäin. Kun kahden sävelen ero on alle noin 15–20 % hertseinä, ne ärsyttävät yhtä aikaa samoja karvasoluja – ja kuulemme ”karheutta”.</li>
          <li><strong>Basson puuro (lower interval limit):</strong> Syvässä bassossa taajuudet ovat hertseinä paljon lähempänä toisiaan! Sävelten <code>C2</code> (65 Hz) ja <code>E2</code> (82 Hz) väli on vain 17 Hz – siksi muuten ”ystävällinen” suuri terssi osuu samaan kriittiseen kaistaan ja puuroutuu. Keskialueella (<code>C4 + E4</code>, väli 68 Hz) sama intervalli kukoistaa selkeänä.</li>
          <li><strong>Hankaavat yläsävelet:</strong> Jokainen luonnollinen sävel tuo mukanaan hiljaisempia yläsäveliä. Parissa <code>C4 + H4</code> (suuri septimi) C4:n 1. yläsävel on <code>C5</code> – ja se hankaa vain puolisävelaskeleen <code>H4</code>:n yläpuolella!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Ahdas ja karhea (matalalla)</h5>
            <p>Kaksi säveltä puristuu sisäkorvassa samaan kriittiseen kaistaan:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ S. terssi bassossa (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ P. sekunti bassossa (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Avoin ja selkeä (keskialue / hajallinen asettelu)</h5>
            <p>Täsmälleen sama intervalli erottuu selkeänä, kun se nostetaan tai levitetään:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ S. terssi keskialueella (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Laaja väli (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Yhteyden taika: kitkasta tulee hohdetta</h3>
        <p>
          Se, kuulostaako sävel purevalta vai kauniilta, riippuu harmonisesta yhteydestä yhtä paljon kuin pelkästä fysiikasta. Soita kaksi säveltä yksinään ja kuuntele sitten täsmälleen sama intervalli kokonaisessa soinnussa:
        </p>

        <div class="article-highlight-box">
          <h4>Koe: suuri septimi C + H (15 : 8)</h4>
          <p>Yksinään <strong>C4 + H4</strong> puree terävästi. Lisää väliin E4 ja G4 (jolloin syntyy <strong>Cmaj7</strong>), niin korvasi kuulee yläsävelten täyteläisen tuen – terävyys muuttuu kultaiseksi jazzin lämmöksi!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Yksinään: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Yhteydessä: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Parhaat laulut intervallien tunnistamiseen","subtitle":"Tappajahain motiivista Tähtien sotaan ja Simpsoneihin","tag":"Käytännön opas","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Muistiankkurit</span>
        <h2>Tunnista intervallit heti kuuluisista aluista</h2>
        <p class="article-lead">
          Nopein muistikikka minkä tahansa hypyn tunnistamiseen on ankkuroida se unohtumattoman melodian alkuun. Kappaleissa ”Paljon onnea vaan”, ”Seven Nation Army” ja ”Tuiki, tuiki, tähtönen” ensimmäinen sävel toistuu ennen hyppyä. Tässä on nousevien intervallien lunttilappu:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Pieni sekunti (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Tappajahai / Vaaleanpunainen pantteri</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Suuri sekunti (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Paljon onnea vaan / Jaakko kulta</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Pieni terssi (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Suuri terssi (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvartti (P4)</strong>
              <span>Harry Potter / Wagnerin häämarssi</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritonus (TT)</strong>
              <span>Simpsonit (”The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvintti (P5)</strong>
              <span>Tähtien sota / Tuiki, tuiki, tähtönen</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Suuri seksti (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Kuuntele</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas oktaavi (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Kuuntele</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Suhteellinen vai absoluuttinen sävelkorva","subtitle":"Miksi sointujen tehtävien kuuleminen on arjessa hyödyllisempää kuin pelkkien sävelten nimeäminen","tag":"Menetelmä","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kuuntelun ajatus</span>
        <h2>Miksi suhteet ovat tärkeämpiä kuin pelkät taajuudet</h2>
        <p class="article-lead">
          Usein ajatellaan, että ”hyvä korva” kuulee kahvikupin kilahduksen ja huudahtaa ”Fis!” (niin sanottu <em>absoluuttinen sävelkorva</em>). Todellisessa musiikissa tunne syntyy kuitenkin harmonisesta tehtävästä.
        </p>

        <h3>Yksittäisellä sävelellä ei ole tunnetta</h3>
        <p>
          Täsmälleen sama sävel <strong>E</strong> kuulostaa <strong>C-duurissa</strong> lämpimältä, kirkkaalta ja levolliselta (koska se on siinä rauhallinen suuri terssi, <em>Mi</em>). Soita sama <strong>E</strong> <strong>F-duurissa</strong>, niin se yhtäkkiä kaipaa kiihkeästi ylöspäin (koska se on nyt johtosävel, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Ahaa-koe: täsmälleen sama E4 kahdessa tehtävässä</h4>
          <p>Kuuntele täsmälleen sama sävel <strong>E4</strong> kahdesti – ensin C-duurisoinnun jälkeen (rauhassa perillä) ja sitten F-duurisoinnun jälkeen (levottomasti nojaten):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 C-duurissa (rauhallinen Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 F-duurissa (kiirehtivä Ti)</button>
          </div>
        </div>

        <p>
          Siksi Lauscher rakentaa <strong>funktionaalista (suhteellista) kuuntelua</strong>: kun korvasi tunnistaa, mikä <em>tehtävä</em> sävelellä tai soinnulla on sävellajissa, voit siirtää taidon heti kaikkiin 12 sävellajiin!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Maailman säveljärjestelmät: 12 säveltä, mikrotonaalisuus ja kulttuuri","subtitle":"Miksi länsimainen piano on vain yksi ihmiskunnan monista sävelmaailmoista","tag":"Maailmanmusiikki ja akustiikka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kulttuurit, viritys ja mikrotonaalisuus</span>
        <h2>12 sävelen ruudukko on keksintö – ei luonnonlaki</h2>
        <p class="article-lead">
          Jos olet kasvanut pianon, kitaran tai länsimaisen popin parissa, oktaavin 12 kiinteää puolisävelaskelta voivat tuntua kaiken musiikin luonnolliselta rakenteelta. Maailmalta löytyy kuitenkin paljon rikkaampi kuva: perinteitä, jotka jakavat oktaavin 22 tai 53 hienoon askeleeseen, taivuttavat säveliä pianon koskettimien väleihin, virittävät orkesterin soitinparit tarkoituksella huojuviksi tai kertovat tunnin mittaisia tarinoita ilman yhtäkään länsimaista sointukulkua.
        </p>

        <h3>1. Länsimainen kompromissi: miksi piano viritettiin hieman ”epävireeseen”</h3>
        <p>
          Fysiikassa puhtaimmat intervallit värähtelevät yksinkertaisina kokonaislukusuhteina (<em>puhdas viritys</em>): puhdas kvintti on <code>3:2</code> (~701,96 senttiä) ja puhdas suuri terssi <code>5:4</code> (386,31 senttiä). Kun pinoat kaksitoista puhdasta kvinttiä päällekkäin, et kuitenkaan osu tarkasti seitsemää oktaavia ylemmäs – menet yli noin <strong>23,5 senttiä</strong> (<em>pythagoralainen komma</em>). Jos soittimessa on kiinteät koskettimet ja yksi sävellaji viritetään kristallinpuhtaaksi, kaukaiset sävellajit kuulostavat pahasti epävireisiltä.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Länsimainen valinta (1800-luku → nykyaika)</h5>
            <p>Vuosisatoja käytettiin epätasaisia <em>hyvin temperoituja</em> virityksiä (kuten Bachilla, jolla jokainen sävellaji säilytti oman luonteensa). Sitten länsimaissa vakiintui <strong>12-säveltasavireisyys (12-TET)</strong>: jokainen puolisävelaskel on matemaattisesti tasan <code>100 senttiä</code>. Korva maksaa siitä pienen akustisen hinnan – jokainen suuri terssi on noin <strong>+14 senttiä</strong> liian suuri ja jokainen kvintti <strong>−2 senttiä</strong> liian pieni – ja saa vastineeksi rajattoman modulaation kaikkiin 12 sävellajiin ja mahtavan moniäänisen harmonian (<em>pystysuora</em> rakenne).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Monien maailman perinteiden tie</h5>
            <p>Musiikissa, jonka ytimessä on taidokas melodinen kerronta (<em>vaakasuora</em> rakenne) pitkän vertailusävelen (<em>bordunan</em>) päällä, sointuja ei tarvitse koskaan kuljettaa kaikkien 12 sävellajin läpi. Kun tasakokoisista puolisävelaskelista luovutaan, yläsävelet säilyvät soivan puhtaina, länsimaisten sävelten väliin avautuu ilmeikkäitä mikrosävyjä ja syntyy laajoja sävelmaailmoja (<em>maqamat</em>, <em>ragat</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kuuntelulaboratorio: luonnonpuhdas kolmisointu ja länsimainen tasavireinen viritys</h4>
          <p>Kuuntele ensin akustisesti puhdas duurikolmisointu (<code>4:5:6</code> – kvintti <code>3:2</code>, suuri terssi <code>5:4</code>) ja heti perään sama C-duurisointu tasavireisenä (12-TET). Huomaa tasavireisen suuren terssin hieno väreily!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Puhdas kolmisointu (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Tasavireinen 12-TET</button>
          </div>
        </div>

        <h3>2. Mitä ”mikrotonaalisuus” oikeastaan tarkoittaa? (sentit ja kommat)</h3>
        <p>
          Jotta sävelkorkeutta voidaan mitata länsimaisen koskettimiston ulkopuolella, akustiikassa oktaavi jaetaan täsmälleen <strong>1 200 senttiin</strong>. Pianon jokainen puolisävelaskel on <code>100 senttiä</code> – mutta näiden merkkien välissä on valtava ilmaisun maailma:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Mitä ihmiskorva erottaa</strong> Keskialueella harjaantunut kuulija huomaa luotettavasti jo <strong>3–6 sentin</strong> eron – etenkin pitkän bordunan päällä, hienon huojunnan tai värin muutoksen ansiosta.
          </div>
          <div class="physics-fact-item">
            <strong>Neljäsosasävelaskeleet ja neutraalit askeleet</strong> Todellinen <strong>neljäsosasävelaskel</strong> on <code>50 senttiä</code>, ja neutraali <strong>kolmen neljäsosan askel</strong> on <code>150 senttiä</code>. Se on täsmälleen puolisävelaskeleen ja kokosävelaskeleen puolivälissä ja antaa melodioille aivan oman värinsä.
          </div>
          <div class="physics-fact-item">
            <strong>Komma (~22–24 senttiä)</strong> Turkkilaisen makamin teoriassa kokosävelaskel jaetaan <strong>9 Holderin kommaan</strong> (kukin ~22,6 senttiä) – siitä syntyy erittäin hieno <strong>53 sävelen ruudukko oktaavia kohti</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Sävel liikkeenä, ei pisteenä</strong> Suuressa osassa maailmaa sävel ei ole paikallaan pysyvä koskettimen painallus, vaan elävä ele: liukuja, vibratoa ja vetoa sävelkeskuksen ympärillä.
          </div>
        </div>

        <h3>3. Arabialaiset, persialaiset ja turkkilaiset perinteet: maqam, makam ja dastgāh</h3>
        <p>
          Marokosta Kairon, Bagdadin ja Teheranin kautta Istanbuliin klassinen taidemusiikki ei elä sointukuluista, vaan syvästi ilmeikkäistä melodisista poluista: <strong>maqamat</strong> (arabialainen), <strong>makamlar</strong> (turkkilainen) ja <strong>dastgāh-hā</strong> (persialainen, jossa on mikrotonaalisia merkkejä kuten <em>koron</em> ja <em>sori</em>). Seitsemän sävelen asteikko ei ole valmista raaka-ainetta, vaan muusikot säveltävät 3–5 sävelen rakennuspaloilla, joiden nimi on <strong>jins</strong> (mon. <em>ajnas</em>). Maqam määrää yhtä aikaa virityksen vivahteet, melodian suosiman kulun (<em>sayr</em> – missä fraasi alkaa, kääntyy ja purkautuu) ja tunteen luonteen.
        </p>
        <p>
          Sen tunnetuin sointi on <strong>neutraali intervalli</strong> – etenkin <em>neutraali terssi</em>, noin <strong>350 senttiä</strong> (300 sentin pienen terssin ja 400 sentin suuren terssin puolivälissä!). Länsimaisessa pianossa tätä säveltä ei ole; nauhattomalla <em>udilla</em> tai <em>ney</em>-huilulla se säteilee valoisaa, haikeaa lämpöä, joka on ollut ohjelmiston ytimessä vuosisatoja.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonaalinen laboratorio: kolme terssiä rinnakkain (maqam Rast ja Bayati)</h4>
          <p>Vertaa saman perussävelen päällä länsimaista suurta terssiä (<code>400 ct</code>), arabialaista neutraalia terssiä (<code>350 ct</code>) ja länsimaista pientä terssiä (<code>300 ct</code>) – ja tutustu sitten <strong>maqam Rastiin</strong> (neutraali 3. ja 7. aste) ja <strong>maqam Bayatin</strong> tunnusomaiseen neljäsosasävelaskeleen käänteeseen:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Suuri, neutraali ja pieni terssi</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 ja 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (150 ct:n käänne)</button>
          </div>
        </div>

        <h3>4. Etelä-Aasia (Pakistan ja Intia): raga, 22 shrutia, tanpura ja tala</h3>
        <p>
          Pohjois-Intian ja Pakistanin klassisissa perinteissä – <em>khyal</em>-laulusta hengelliseen <em>qawwaliin</em>, sitariin, sarangiin ja bansuriin – koko musiikki lepää yhden katkeamattoman, yläsävelistä rikkaan vertailuäänen päällä: se on <strong>tanpuran</strong> hohtava borduna (yleensä perussävel <code>Sa</code> ja kvintti <code>Pa</code>). Koska harmonia ei koskaan hyppää pohjasävelestä toiseen, tasavireisen virityksen kompromisseja ei tarvita.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutia (mikrotonaaliset kiintopisteet):</strong> <em>Ragassa</em> on 5, 6 tai 7 pääsäveltä (<em>svara</em>), mutta intonaatio ammentaa oktaavin <strong>22 hienosta mikrotonaalisesta paikasta (shruti)</strong>. Esimerkiksi Raga Bhairavin hyvin matala <code>Ati-Komal Re</code> on noin 90 senttiä perussävelen <code>Sa</code> yläpuolella – hieman lähempänä kuin pianon pieni sekunti (100 senttiä) – ja siitä syntyy ragan juhlava, aamuhämärän vakavuus.</li>
          <li><strong>Sävelten välinen elävä tila (meend, andolan ja gamak):</strong> Sitarilla tai laulettuna jäykkä, koristelematon sävel tuntuu usein paljaalta. Todellinen taito asuu <em>meendissä</em> (saumattomat liu’ut sävelestä toiseen), <em>andolanissa</em> (hidas, meditatiivinen keinunta mikrosävelen ympärillä) ja <em>gamakissa</em> (voimakkaat koristekaaret). Musiikki elää sävelten välisissä silloissa yhtä paljon kuin itse sävelissä.</li>
          <li><strong>Raga ja vuorokaudenaika:</strong> Raga on kokonainen melodinen persoona: sillä on omat sääntönsä nousulle (<em>aroha</em>) ja laskulle (<em>avaroha</em>), tärkein sävel (<em>vadi</em>) ja jopa oma vuorokaudenaikansa (aamuragat kuten <em>Bhairav</em>, keskiyön ragat kuten <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (kiertävä aika):</strong> Rytmi ei marssi tahtiviivoja pitkin, vaan kiertää <em>tablalla</em> suljettuina jaksoina – esimerkiksi 16 iskua (<em>teental</em>), 10 iskua (<em>jhaptal</em>) tai 7 iskua (<em>rupak</em>) – ja palaa aina kotiin ykköselle, magneettiselle <strong>samille</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kuuntelulaboratorio: Raga Bhairav tanpuran bordunan päällä (Sa–Pa)</h4>
          <p>Kuuntele tarkasti erityisen matalaa toista astetta (<code>Ati-Komal Re</code>) ja alennettua kuudetta astetta (<code>Komal Dha</code>), kun linja laskeutuu takaisin <code>Sa</code>:han:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (tanpura + 22 shrutin intonaatio)</button>
          </div>
        </div>

        <h3>5. Indonesia (Jaava ja Bali): gamelan, sléndro, pélog ja meren aallot</h3>
        <p>
          Harva perinne haastaa länsimaisia oletuksia yhtä rohkeasti kuin Jaavan ja Balin pronssiset <strong>gamelan</strong>-orkesterit. Yhteistä viritystaajuutta kuten <code>A = 440 Hz</code> ei ole: <strong>jokaisella merkittävällä gamelan-orkesterilla on oma, tarkoin varjeltu virityksensä!</strong> Kaksi eri orkesteria ei yleensä voi edes soittaa yhdessä – jokainen vaalii omaa elävää sointiaan.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: viisi lähes yhtä suurta askelta</h5>
            <p>Jakaa oktaavin ei 12 osaan, vaan noin <strong>5 suureen askeleeseen</strong>, joista kukin on keskimäärin noin <code>240 senttiä</code>. Ihanteellisessa sléndro-asteikossa ei ole tavallista länsimaista suurta terssiä eikä puhdasta kvinttiä tai kvarttia – se opettaa korvan päästämään irti länsimaisista kolmisointutottumuksista.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog ja ombak (väreilevä ”aalto”)</h5>
            <p><strong>Pélogissa</strong> on 7 epätasaisin välein olevaa säveltä (pieniä askeleita ja suuria hyppyjä), joista valitaan viisisävelisiä moodeja. Balilaisessa gamelanissa pronssiset metallofonit viritetään pareittain: <em>pengumbang</em> (hieman matalampi) ja sen kaksonen <em>pengisep</em> ( <strong>5–8 Hz korkeampi</strong>). Yhdessä soitettuina niistä syntyy <strong>ombak</strong> (”meren aalto”) – tarkoituksellinen akustinen sykintä, jossa pientä vire-eroa arvostetaan yhteissoinnin sieluna.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro-asteikko (~240 ct, tasavälinen)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balilainen ombak-huojunta (~7 Hz)</button>
        </div>

        <h3>6. Saharan eteläpuolinen Afrikka ja Itä-Aasia: polyrytmi, blue notet ja hiljaisuuden taito</h3>
        <ul class="article-steps-list">
          <li><strong>Saharan eteläpuolinen Afrikka – lomittuvia jaksoja ja aikalinjoja:</strong> Siinä missä eurooppalaiset sinfoniat kutovat pystysuoria sointuja, Länsi- ja Keski-Afrikan perinteiset yhtyeet rakentavat hengästyttäviä rytmien verkkoja. Soittajat lomittavat erilaisia sykkeitä yhtä aikaa (<strong>3 vastaan 4</strong> tai <strong>3 vastaan 2</strong> – aito <em>polyrytmi</em>), ja ankkurina on epäsymmetrinen rautakellon kuvio eli <strong>aikalinja (bell timeline)</strong> (kuten klassinen 12/8-kuvio <code>x . x . x x . x . x . x</code>). Mikään ääni ei hallitse yksin, vaan elävä groove syntyy yhteisestä lomittumisesta sekä <em>kutsusta ja vastauksesta</em>.</li>
          <li><strong>Miten Länsi-Afrikka muutti bluesin, jazzin ja popin (blue notet!):</strong> Kun orjuutetut afrikkalaiset muusikot kohtasivat Pohjois-Amerikassa länsimaisia kitaroita, pianoja ja vaskisoittimia, heidän laulunsa liukuvasti madalletut terssit, kvintit ja septimit eivät mahtuneet tasavireisten nauhojen ja koskettimien jäykkään ruudukkoon. Tästä kulttuurien kohtaamisesta syntyivät mikrotonaaliset <strong>blue notet</strong> – ilmaisun syke nykyisen bluesin, gospelin, jazzin, soulin ja rockin takana.</li>
          <li><strong>Itä-Aasia – sointiväri, sormien vivahteet ja ”ma”:</strong> Kiinan klassinen musiikki (<em>guqin</em>-sitra, jossa on yli 100 kosketus- ja liukutekniikkaa) ja Japanin musiikki (<em>shakuhachi</em>-bambuhuilu) rakentuvat usein pentatonisille kiintopisteille. Valtava määrä vivahteita syntyy sävelten taivutuksista, hengityksen äänistä ja <strong>man (間)</strong> estetiikasta – sävelten <em>välisestä</em> latautuneesta hiljaisuudesta, jolla on yhtä paljon ilmaisuvoimaa kuin itse äänellä.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8-aikalinja + polyrytmi 4 vastaan 3</button>
        </div>

        <h3>7. Neljä akselia kulttuurien välillä – ja mitä korvasi niistä saa</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Sävelvarasto ja viritys</strong>
              <span>Länsi: 12 kiinteää 100 sentin askelta (12-TET). Maailma: 5-sävelinen sléndro (~240 ct), 22 shrutia, 53 komman makam tai laulun liikkuvat sävelkeskukset.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Pystysuora vai vaakasuora rakenne</strong>
              <span>Länsimainen harmonia liikkuu pinottuina sointuina. Maqam ja raga kutovat hienoja mikrotonaalisia linjoja katkeamattoman kiintosävelen päälle.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Sointi-ihanne</strong>
              <span>Puhdas harmoninen sulautuminen – tai Balin <em>ombakin</em> väreilevä huojunta, sitarin surisevan tallan (<em>jawari</em>) yläsävelet tai bambuhuilun hengittävä sointi.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Musiikillisen ajan taju</strong>
              <span>Suoraan eteenevät 3/4- ja 4/4-tahdit – tai kiertävät <em>tala</em>-jaksot, epäsymmetriset 12/8-aikalinjat tai avara, mietiskelevä hiljaisuus (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Mitä korvasi saa tästä?</strong> Jokainen perinne harjoittaa omaa musiikillista supervoimaansa: länsimainen harmonia terävöittää sointujen tehtävien ja modulaation kuulemista; maqam ja raga herkistävät <strong>mikrotonaalisen tutkasi</strong> sekä laulun ja jousisoittimien intonaation; gamelan ja afrikkalainen polyrytmi irrottavat jäykästä tahtien laskemisesta ja ankkuroivat grooven koko kehoon. Aina kun harjoittelet intervalleja Lauscherissa, kuuntelet <em>suhteita etkä jäykkiä nimiä</em> – ja juuri tämä uteliaisuus avaa jokaisen musiikkikulttuurin maailmassa.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Musiikin muistisäännöt ja muistikikat","subtitle":"Tuttuja muistilauseita kvinttiympyrään, nuotinlukuun, vapaisiin kieliin, intervalleihin ja rytmiin","tag":"Muistin tuki ja harjoittelu","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Muistin tuki ja harjoittelu</span>
        <h2>Musiikin muistisäännöt, jotka jäävät mieleen koko elämäksi</h2>
        <p class="article-lead">
          Miksi hassu lause gorillasta ja ananaksesta jää mieleen kymmenessä sekunnissa – mutta pelkkä kirjainrivi katoaa viidessä minuutissa? Aivomme rakastavat <strong>eläviä kuvia, tarinoita, riimejä ja rytmiä</strong>. Tässä on Lauscherin oma suomenkielinen kokoelma. Samat hahmot palaavat lauseesta toiseen, joten muistettavaa on vähän.
        </p>

        <h3>1. Kvinttiympyrä sekä ylennys- ja alennusmerkkien järjestys</h3>
        <p>
          Ylennysmerkit (<strong>♯</strong>) ja alennusmerkit (<strong>♭</strong>) ovat nuottiviivastolla aina täsmälleen samassa järjestyksessä – ja järjestykset ovat toistensa peilikuvia:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ylennysmerkkien järjestys (♯): Fis – Cis – Gis – Dis – Ais – Eis – His</h5>
            <p>
              <strong>”<u>F</u>iksu <u>C</u>ecilian <u>G</u>orilla <u>D</u>ippasi <u>A</u>nanaksen <u>E</u>tikkaan <u>H</u>etkeksi”</strong><br> <em>Samalla lauseella:</em> duurisävellajit C:stä (0) myötäpäivään: ”<strong>G</strong>orilla <strong>D</strong>ippasi <strong>A</strong>nanaksen <strong>E</strong>tikkaan <strong>H</strong>irveän <strong>F</strong>iksusti”.<br> <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>H</strong> (5♯), <strong>Fis</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Alennusmerkkien järjestys (♭): B – Es – As – Des – Ges – Ces – Fes</h5>
            <p>
              <strong>”<u>B</u>ussissa <u>E</u>eva <u>A</u>ntoi <u>D</u>elfiinille <u>G</u>rahamleipää, <u>C</u>ecilialle <u>F</u>etaa”</strong><br> <em>Samalla lauseella:</em> duurisävellajit C:stä vastapäivään: ”<strong>F</strong>lamingon <strong>B</strong>ussissa <strong>E</strong>eva <strong>A</strong>ntoi <strong>D</strong>elfiinille <strong>G</strong>rahamleipää”.<br> <strong>F</strong> (1♭), <strong>B</strong> (2♭), <strong>Es</strong> (3♭), <strong>As</strong> (4♭), <strong>Des</strong> (5♭), <strong>Ges</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kaksi pikakeinoa etumerkinnän lukemiseen</h4>
          <ul class="article-steps-list">
            <li><strong>Ylennysmerkit (♯):</strong> <em>Viimeinen ylennysmerkki oikealla</em> on aina <strong>johtosävel (Ti / 7. aste)</strong>. Nouse siitä <strong>puolisävelaskel</strong>, niin saat duurisävellajin nimen! (Esimerkki: viimeinen ylennysmerkki on <em>Cis</em> → puolisävelaskel ylös = <strong>D-duuri</strong>.)</li>
            <li><strong>Alennusmerkit (♭):</strong> <em>Toiseksi viimeinen alennusmerkki</em> on suoraan duurisävellajin nimi! (Esimerkki: 3 alennusmerkkiä = B, <strong>Es</strong>, As → <strong>Es-duuri</strong>. Vain yksi ♭ on poikkeus: <strong>F-duuri</strong>.)</li>
            <li><strong>Rinnakkaismolli:</strong> Laske duurin perussävelestä <strong>3 puolisävelaskelta (pieni terssi) alas</strong> (C-duuri → a-molli, G-duuri → e-molli).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Avaa vuorovaikutteinen kvinttiympyrä</button>
        </div>

        <h3>2. Nuottiviivaston viivat ja välit (G-, F- ja alttoavain)</h3>
        <p>
          Lue viivaston muistilauseet aina <strong>alimmasta viivasta tai välistä ylöspäin</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>G-avain • 4 väliä: F – A – C – E</strong>
              <span><em>”<strong>F</strong>lamingo <strong>A</strong>ntoi <strong>C</strong>ecilialle <strong>E</strong>väät”</em>. Englanniksi välit muodostavat sanan <strong>FACE</strong> (kasvot).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>G-avain • 5 viivaa: E – G – H – D – F</strong>
              <span><em>”<strong>E</strong>ilen <strong>G</strong>orilla <strong>H</strong>arjoitteli <strong>D</strong>idgeridoolla <strong>F</strong>uugaa”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-avain • 5 viivaa: G – H – D – F – A</strong>
              <span><em>”<strong>G</strong>orilla <strong>H</strong>alaa <strong>D</strong>elfiiniä, <strong>F</strong>lamingo <strong>A</strong>uttaa”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-avain • 4 väliä: A – C – E – G</strong>
              <span><em>”<strong>A</strong>nna <strong>C</strong>ecilialle <strong>E</strong>väät, <strong>G</strong>orilla!”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Avainten 3 kiintopistettä (G-, F- ja C-avain)</strong>
              <span>• <strong>G-avain:</strong> Sisempi kierre kiertyy 2. viivan ympärille (<strong>g¹</strong>).<br>• <strong>F-avain:</strong> Kaksi pistettä on 4. viivan molemmin puolin (<strong>f</strong>).<br>• <strong>Alttoavain = C-avain:</strong> Keskikohta osoittaa suoraan 3. viivaan = <strong>keski-C (c¹)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Kitaran, basson, jousisoittimien ja ukulelen vapaat kielet</h3>
        <p>
          Kaikki kielten muistilauseet luetaan <strong>matalimmasta (paksuimmasta) kielestä korkeimpaan (ohuimpaan)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kitara (6 kieltä: E – A – D – G – H – E):</strong> <em>”<strong>E</strong>eva <strong>A</strong>ntoi <strong>D</strong>elfiinille <strong>G</strong>rahamleipää <strong>H</strong>unajalla <strong>E</strong>ilen”</em>.</li>
          <li><strong>Bassokitara ja kontrabasso (4 kieltä: E – A – D – G):</strong> <em>”<strong>E</strong>eva <strong>A</strong>ntoi <strong>D</strong>elfiinille <strong>G</strong>rahamleipää”</em> – oktaavin matalammalla kuin kitaran neljä matalinta kieltä, puhtain kvartein.</li>
          <li><strong>Viulu (4 kieltä: G – D – A – E):</strong> <em>”<strong>G</strong>orilla <strong>D</strong>ippasi <strong>A</strong>nanaksen <strong>E</strong>tikkaan”</em> – nousevin puhtain kvintein!</li>
          <li><strong>Alttoviulu ja sello (4 kieltä: C – G – D – A):</strong> <em>”<strong>C</strong>ecilian <strong>G</strong>orilla <strong>D</strong>ippasi <strong>A</strong>nanaksen”</em> – nousevia puhtaita kvinttejä C:stä alkaen.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>”<strong>G</strong>orilla ja <strong>C</strong>ecilia <strong>E</strong>tsivät <strong>A</strong>nanasta”</em> – perinteisesti viritys tarkistetaan korvakuulolta englanninkielisellä säkeellä <em>”My Dog Has Fleas”</em>! Poikkeus sääntöön: G-kieli on viritetty korkeaksi, matalin kieli on C.</li>
        </ul>

        <h3>4. Intervallien lauluankkurit (kuunneltavissa)</h3>
        <p>
          Yhdistä jokainen intervalli kahteen säveleen laulusta, jonka jo osaat ulkoa:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Pieni sekunti (1 ps) ja suuri sekunti (2 ps)</strong>
              <span>• <strong>Pieni sekunti:</strong> <em>Tappajahain teema</em> ylöspäin / <em>Für Elise</em> alaspäin.<br>• <strong>Suuri sekunti:</strong> <em>Paljon onnea vaan</em> (2. ja 3. sävel) tai <em>Jaakko kulta</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ P. sekunti</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Pieni terssi (3 ps) ja suuri terssi (4 ps)</strong>
              <span>• <strong>Pieni terssi:</strong> <em>Greensleeves</em> ylöspäin / <em>käen kukunta</em> tai <em>Hey Jude</em> alaspäin.<br>• <strong>Suuri terssi:</strong> <em>When the Saints</em> ylöspäin / <em>Summertime</em> alaspäin.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ S. terssi</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvartti (5 ps) ja tritonus (6 ps)</strong>
              <span>• <strong>Puhdas kvartti:</strong> <em>Wagnerin häämarssi</em> tai <em>Amazing Grace</em>.<br>• <strong>Tritonus (ylin. 4 / väh. 5):</strong> <em>Simpsonit (”The Simp-sons”)</em> tai <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvintti (7 ps), suuri seksti (9 ps) ja oktaavi (12 ps)</strong>
              <span>• <strong>Puhdas kvintti:</strong> <em>Tähtien sota (pääteema)</em> tai <em>Tuiki, tuiki, tähtönen</em> (ensimmäisestä ”tuiki”-sanasta toiseen).<br>• <strong>Suuri seksti:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktaavi:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvintti</button>
          </div>
        </div>

        <h3>5. Moodit, kolmisoinnut ja rytmisanat</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 moodia järjestyksessä (valkoiset koskettimet C:stä H:hon)</h5>
            <p>
              <strong><u>J</u>ooninen – <u>D</u>oorinen – <u>F</u>ryyginen – <u>L</u>yydinen – <u>M</u>iksolyydinen – <u>A</u>iolinen – <u>L</u>okrinen</strong><br> Muistilause: <em>”<strong>J</strong>os <strong>D</strong>elfiini <strong>F</strong>uskaa, <strong>L</strong>inda <strong>M</strong>enee <strong>A</strong>ina <strong>L</strong>omalle”</em>.<br> <strong>Kuuntelun oikotie tunnussävelen avulla:</strong><br> • Duuri + kirkas <strong>♯4</strong> = <strong>lyydinen</strong><br> • Duuri + bluesmainen <strong>♭7</strong> = <strong>miksolyydinen</strong><br> • Molli + kirkas <strong>♮6</strong> = <strong>doorinen</strong><br> • Molli + eksoottinen <strong>♭2</strong> = <strong>fryyginen</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rytmisanat ja kolmisointujen kaavat</h5>
            <p>
              <strong>Lausu rytmit ääneen:</strong><br> • Neljäsosanuotti (♩): <em>”Puu”</em> / <em>”Taa”</em><br> • Kaksi kahdeksasosaa (♪♪): <em>”Kis-sa”</em> / <em>”Ti-ti”</em><br> • Trioli (3 iskua kohti): <em>”Man-sik-ka”</em> / <em>”Tri-o-li”</em><br> • Neljä kuudestoistaosaa (4 iskua kohti): <em>”Li-mo-na-di”</em> / <em>”Ti-ri-ti-ri”</em><br> <strong>Kolmisoinnun resepti puolisävelaskelina:</strong><br> • <strong>Duuri = 4 + 3</strong> • <strong>Molli = 3 + 4</strong><br> • <strong>Vähennetty = 3 + 3</strong> • <strong>Ylinouseva = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Nashvillen numerojärjestelmä","subtitle":"Miten asteiden numerot auttavat koko studiobändiä transponoimaan sekunneissa","tag":"Studio ja käytäntö","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Studiokäytäntö ja harmonia</span>
        <h2>Nashvillen numerojärjestelmä (NNS)</h2>
        <p class="article-lead">
          Kuvittele äänityssessio: viisi muusikkoa kuulee kappaleen ensimmäistä kertaa ja kirjoittaa kolmessa minuutissa yhden sivun numeroita kuten <strong>1 – 5 – 6- – 4</strong>. Ja kun laulaja sanoo <em>”Lasketaan kokosävelaskel!”</em>, kenenkään ei tarvitse muuttaa yhtäkään numeroa. Se on <strong>Nashvillen numerojärjestelmän</strong> taika.
        </p>

        <h3>1. Miten se alkoi?</h3>
        <p>
          Järjestelmä syntyi <strong>Nashvillessa 1950-luvun lopulla</strong> kuuluisan <em>Music Row</em>’n varrella:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. ja The Jordanaires (1950-luvun loppu):</strong> Elvis Presleyn ja lukemattomien country-tähtien taustalaulajina yhtye sovitti lauluharmoniansa joka päivä eri laulajille ja viime hetken sävellajinvaihdoksiin. Neal Matthews alkoi kirjoittaa sointujen asteet pelkkinä asteikon numeroina kiinteiden kirjainten sijaan.
          </li>
          <li>
            <strong>Charlie McCoy ja studion rytmiryhmä (1960-luku):</strong> Huuliharppuvirtuoosi ja monisoittaja <strong>Charlie McCoy</strong> tarttui ideaan ja kehitti siitä kokonaisen merkintätavan rytmiryhmälle (kitara, basso, piano, pedal steel, rummut). Tiukoissa kolmen tunnin sessioissa Nashvillen legendaariset studiomuusikot (<em>Nashville A-Team</em>) äänittivät usein kolme tai neljä kappaletta ilman yhtään painettua nuottia.
          </li>
          <li>
            <strong>Studion pikakirjoituksesta maailmanlaajuiseksi käytännöksi:</strong> Koska yksi lappu toimii heti kaikissa 12 sävellajissa, järjestelmä levisi countrysta popiin, rockiin, gospeliin, seurakuntamusiikkiin ja kiertueorkestereihin ympäri maailmaa.
          </li>
        </ul>

        <h3>2. Miten se toimii?</h3>
        <p>
          Kiinteiden sointukirjainten (kuten <em>G, C, D, Em</em>) sijaan numeroit <strong>duuriasteikon 7 astetta</strong> numeroilla <strong>1–7</strong>. Sävellaji kirjoitetaan vain kerran sivun yläreunaan (esim. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 – kolme duurisointua (toonika, subdominantti, dominantti)</strong>
              <span>Kirjoitetaan pelkkinä numeroina: C-duurissa ne ovat <strong>C (1)</strong>, <strong>F (4)</strong> ja <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- – kolme mollisointua</strong>
              <span>Miinusmerkki (<strong>-</strong>) tai <strong>m</strong> tarkoittaa mollia: C-duurissa <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> ja <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° – vähennetty aste (tai 5/7)</strong>
              <span>7. aste on luonnostaan vähennetty (C-duurissa: <strong>H°</strong>). Popissa ja countryssa studiot käyttävät sen sijaan usein 1. käännöstä kauttaviivasointuna <strong>5/7</strong> (G/H).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Numerot ja roomalaiset numerot (I – V – vi – IV)</h4>
          <p>
            Harmoninen merkitys on sama: <strong>I – V – vi – IV</strong> ja <strong>1 – 5 – 6- – 4</strong> kuvaavat täsmälleen samoja sointuja. Arabialaiset numerot voittavat studion kiireessä – ne on nopeampi kirjoittaa käsin, ja ne erottuvat hämärässäkin nuottitelineeltä (kukaan ei sekoita merkkejä <code>4</code> ja <code>6-</code>, mutta käsin kirjoitetut <code>iv</code> ja <code>vi</code> näyttävät vaarallisen samanlaisilta).
          </p>
        </div>

        <h3>3. Tärkeimmät merkit (studion pikakirjoitus)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Miinus (tai m) = mollisointu</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Kauttaviiva = sointu toisen bassosävelen päällä</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Alleviivaus = 2 sointua samassa tahdissa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Vinoneliö = soita kerran ja anna soida</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Ympyrä = vähennetty kolmisointu</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = ennakoitu isku (synkooppi)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Yksi numero = yksi kokonainen tahti:</strong> Merkintä <code>1 4 5 1</code> antaa jokaiselle soinnulle kokonaisen tahdin (yleensä 4 iskua).
          </li>
          <li>
            <strong>Alleviivaus = jaettu tahti:</strong> Kaksi yhdessä alleviivattua numeroa (<u>4 &nbsp; 5</u>) jakaa yhden tahdin (2 iskua kummallekin).
          </li>
          <li>
            <strong>Mollikappaleet NNS:ssä:</strong> Monet Nashvillen muusikot kirjoittavat mollikappaleetkin suhteessa <em>rinnakkaisduuriin</em>. A-mollissa oleva kappale kirjoitetaan usein merkinnällä ”Key: C” muodossa <strong>6- – 4 – 1 – 5</strong>, jotta tutut kuviot säilyvät.
          </li>
        </ul>

        <h3>4. Studion yleiset värit ja kauttaviivasoinnut</h3>
        <p>
          Seitsemän diatonisen soinnun lisäksi nämä kuusi vakiosointua näkyvät joka päivä countryn, popin ja gospelin lapuissa (tässä <strong>C-duurissa</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) – 1. käännös, basso kulkee</strong>
              <span>Yhdistää kulun <strong>1 → 1/3 → 4</strong> (C → C/E → F) sulavasti melodisella nousevalla bassolla (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) – gospelin ja popin pidätys (9sus4)</strong>
              <span>Lämmin, leijuva jännite juuri ennen kotiinpaluuta – klassisten pop- ja soulballadien tunnusmerkki.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/H) – johtosävel bassossa kohti 1:tä</strong>
              <span>Korvaa bändeissä usein vähennetyn 7°:n ja kuljettaa klassisia laskevia bassoja kuten <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B) – rockin ja etelän countryn lainasointu</strong>
              <span>Lainattu miksolyydisestä (<strong>1 – ♭7 – 4 – 1</strong>), antaa heti asennetta ja nostetta.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) – mollisubdominantti</strong>
              <span>Kulku <strong>4 → 4- → 1</strong> (F → Fm → C) tuo haikeaa, elokuvallista lämpöä.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D-duuri Dm:n sijaan) – välidominantti → 5</strong>
              <span>Ilman miinusmerkkiä kirjoitettu duurimuotoinen <strong>2</strong> pyrkii voimakkaasti <strong>5</strong>-soinnulle (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kokeile itse vuorovaikutteisessa kaaviossa</h4>
          <p>
            <strong>Nashvillen numerojärjestelmän työkalussa</strong> voit napauttaa mitä tahansa 12 sävellajista ja soittaa jokaisen asteen – ja erillisellä <strong>capomuuntimella</strong> muunnat soivan sävellajin, capon nauhan ja sointuotteet suoraan toisikseen:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Avaa Nashville-kaavio</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Avaa capomuunnin</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Miksi virheeni palaavat?","subtitle":"Miten Lauscher tuo takaisin sen, minkä sekoitat – ja miksi välein kertaaminen toimii niin hyvin","tag":"Oppiminen ja menetelmä","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Oppimista järjestelmällisesti</span>
        <h2>Virheesi ovat oma harjoitussuunnitelmasi</h2>
        <p class="article-lead">
          Ehkä olet jo huomannut sen: luulit pientä sekstiä suureksi, ja muutaman kysymyksen päästä juuri sama pieni seksti tulee uudelleen vastaan. Se ei ole sattumaa. Lauscher muistaa, mitä sekoitat keskenään, ja tuo sitä takaisin, kunnes se jää mieleen – ilman pisteitä, ilman laskureita, hiljaa taustalla.
        </p>

        <h3>Mitä taustalla tapahtuu</h3>
        <ul class="article-steps-list">
          <li><strong>Ensin lyhyt tauko:</strong> Sekaannus ei koskaan palaa heti, vaan aikaisintaan 2–3 kysymyksen päästä. Silloin sinun täytyy todella tunnistaa se eikä vain muistaa edellistä vastaustasi.</li>
          <li><strong>Sitten yhä pidemmin välein:</strong> Ensimmäisen oikean vastauksen jälkeen tauko on 5–8 kysymystä, sitten 8–11. Jokainen väli on vähän edellistä pidempi – juuri näin tieto siirtyy pitkäkestoiseen muistiin.</li>
          <li><strong>Kunnes se todella pysyy:</strong> Tehtävä on opittu vasta, kun vastaat siihen kahdesti heti oikein. Jos sekoitit sen useita kertoja, tarvitaan kolme kertaa.</li>
          <li><strong>Myös toinen puoli:</strong> Vastaus, jonka valitsit vahingossa, tulee sekin kerran kysyttäväksi. Jokaisessa sekaannuksessa on kaksi puolta – harjoittelet molempia.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Näin se voi näkyä yhdessä harjoituksessa:</strong></div>
          <div>Kysymys 4: Kuulet pienen sekstin suurena sekstinä. ✗</div>
          <div>Kysymys 7: Pieni seksti palaa – tällä kertaa oikein. ✓</div>
          <div>Kysymys 8: Vertailuksi suuri seksti soi kerran.</div>
          <div>Kysymys 14: Pieni seksti vielä kerran – taas oikein. ✓ Opittu!</div>
        </div>

        <h3>Päivästä toiseen: heikkojen kohtien painotukset</h3>
        <p>
          Meneillään olevan harjoituksen muisti säilyy vain niin kauan kuin sovellus on auki. Jotta vaikeat tehtävät eivät katoaisi uudelleenkäynnistyksessä, Lauscher tallentaa lisäksi pieniä <strong>painotuksia heikoille kohdille</strong>: jokainen virhe nostaa tehtävän painoa ja jokainen heti oikein annettu vastaus laskee sitä. Tavallisessa satunnaisvalinnassa vaikeat tehtävät tulevat silloin jopa neljä kertaa useammin.
        </p>
        <p>
          Ja koska kehityt oikeasti, painotukset haalistuvat itsestään: neljän päivän päästä vanha virhe painaa enää puolet. Mitä olet tällä välin oppinut, palaa itsestään tavalliseen vaihteluun.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Missä se toimii</h5>
            <p>Kaikissa harjoituksissa, joissa on valmiit vastausvaihtoehdot: intervallit, soinnut, kadenssien asteet, moodit, solmisaatio, nuottien luku, tahtilajit ja taajuusalueet.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Missä se on tarkoituksella pois päältä</h5>
            <p>Kokeet arvotaan tasapuolisesti, eikä Vain kuuntelu -tilaa pisteytetä. Painotukset ovat vain omalla laitteellasi ja kulkevat mukana profiilin varmuuskopiossa.</p>
          </div>
        </div>

        <h3>Miksi tämä toimii niin hyvin</h3>
        <ul class="article-steps-list">
          <li><strong>Hajautettu kertaus:</strong> Hermann Ebbinghaus kuvasi unohtamiskäyrän jo 1800-luvulla. Muistitutkimus on sen jälkeen vahvistanut asian yhä uudelleen: mitä kertaamme pitenevin tauoin, pysyy mielessä paljon kauemmin kuin yhdellä kertaa päntätty.</li>
          <li><strong>Mieleen palauttaminen voittaa uudelleen kuuntelun:</strong> Jokainen kertaus on pieni testi. Aktiivinen muistaminen vahvistaa muistijälkeä enemmän kuin pelkkä uudelleen kuuleminen.</li>
          <li><strong>Kuuntele sitten vielä taustalla:</strong> Nämä kaksi toimivat luultavasti parhaiten yhdessä. Laita harjoittelun jälkeen ”Vain kuuntelu” päälle ja anna samojen sointien soida vielä muutama minuutti, kun teet jotain muuta.</li>
          <li><strong>Kontrasti terävöittää korvaa:</strong> Kun samankaltaiset soinnit kuulee aivan peräkkäin, korva oppii juuri sen eron, joka ratkaisee.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kuuntelukoe: tyypillinen sekaannus</h4>
          <p>Pienen ja suuren sekstin ero on vain yksi puolisävelaskel. Kuuntele molemmat peräkkäin ja keskity sävyyn: pehmeä ja haikea – vai avoin ja kirkas?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Pieni seksti</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Suuri seksti</button>
          </div>
        </div>

        <h3>Näin saat siitä eniten irti</h3>
        <ul class="article-steps-list">
          <li><strong>Älä ohita virheitä:</strong> Käytä väärän vastauksen jälkeen A/B-vertailun painikkeita ja kuuntele molemmat soinnit ajatuksella.</li>
          <li><strong>Lyhyesti ja usein:</strong> Monta lyhyttä harjoitushetkeä viikon mittaan sopii piteneviin väleihin täydellisesti.</li>
          <li><strong>Kuuntele, älä arvaa:</strong> Vilpitön virhe auttaa enemmän kuin onnekas osuma – se näyttää tarkasti, mitä korvasi vielä kaipaa.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Miksi doorinen kuulostaa Santanalta?","subtitle":"Yksi ainoa sävel ratkaisee: näin tunnistat moodit niiden tunnussävelestä","tag":"Moodit ja sointiväri","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Moodien kuuleminen</span>
        <h2>Seitsemän väriä samoista seitsemästä sävelestä</h2>
        <p class="article-lead">
          Soita pianolla vain valkoisia koskettimia – kerran C:stä C:hen, kerran D:stä D:hen. Sävelet ovat täsmälleen samat, ja silti toinen kuulostaa lastenlaululta ja toinen Santanan kappaleelta <em>”Oye Como Va”</em>. Syy: kun perussävel siirtyy, koti siirtyy sen mukana ja puolisävelaskeleet osuvat eri paikkoihin. Juuri se antaa jokaiselle moodille oman värin.
        </p>

        <h3>Niksi: vertaa aina duuriin tai molliin</h3>
        <p>
          Kukaan ei opettele seitsemää asteikkoa korvakuulolta erikseen. Harjaantunut korva kysyy sen sijaan kaksi kysymystä: <strong>Kuulostaako kotisointu duurilta vai mollilta?</strong> Ja sitten: <strong>Mikä yksi sävel eroaa tavallisesta duurista tai mollista?</strong> Sitä säveltä kutsutaan <strong>tunnussäveleksi</strong> – se on moodin koko persoona.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lyydinen = duuri, jossa on ♯4</h5>
            <p>Ylennetty neljäs aste nostaa duurin irti maasta: leijuva, ihmettelevä, elokuvallinen. Tyypillistä John Williamsin elokuvamusiikille, <em>Simpsonien</em> tunnusmusiikille ja Joe Satrianille.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Kierto I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolyydinen = duuri, jossa on ♭7</h5>
            <p>Alennettu seitsemäs aste tekee duurista maanläheisen, rennon ja rokahtavan – ilman johtosävelen painetta. Kuulet sen kappaleissa <em>”Sweet Home Alabama”</em> ja <em>”Norwegian Wood”</em> sekä lukemattomissa rock- ja folkriffeissä.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Kierto I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Doorinen = molli, jossa on ♮6</h5>
            <p>Suuri seksti valaisee mollia: viileä, groovaava, hieman toiveikas. <em>”Oye Como Va”</em>, Miles Davisin <em>”So What”</em> ja <em>”Scarborough Fair”</em> elävät siitä.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Kierto i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Fryyginen = molli, jossa on ♭2</h5>
            <p>Alennettu toinen aste aivan perussävelen yläpuolella kuulostaa synkältä, espanjalaiselta ja uhkaavalta – flamenco ja metalliriffit rakastavat sitä.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Tunnusomainen käänne</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Kierto i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Naapurit, joilla on vain yksi ero</h3>
        <p>Useimmat sekaannukset syntyvät kahden moodin välillä, jotka eroavat vain yhdestä sävelestä. Kuuntele parit peräkkäin, kaikki C:stä alkaen:</p>
        <p><strong>Jooninen ↔ lyydinen:</strong> vain neljäs aste (F tai Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jooninen</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C-lyydinen</button>
        </div>
        <p><strong>Jooninen ↔ miksolyydinen:</strong> vain seitsemäs aste (H tai B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C-jooninen</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C-miksolyydinen</button>
        </div>
        <p><strong>Aiolinen ↔ doorinen:</strong> vain kuudes aste (As tai A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-aiolinen</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C-doorinen</button>
        </div>
        <p><strong>Aiolinen ↔ fryyginen:</strong> vain toinen aste (D tai Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C-aiolinen</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C-fryyginen</button>
        </div>

        <h3>Kirkkaasta tummaan</h3>
        <p>
          Kun järjestät seitsemän moodia sen mukaan, montako säveltä niissä on alennettu lyydiseen verrattuna, saat tikapuut kirkkaimmasta tummimpaan: <strong>lyydinen → jooninen → miksolyydinen → doorinen → aiolinen → fryyginen → lokrinen</strong>. Jokainen askel oikealle alentaa täsmälleen yhden sävelen. Lokrinen on aivan alimpana: vähennetyn kvintin takia sillä ei ole vakaata kotisointua, ja sitä kuulee lähinnä metallissa ja jazzissa.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Siirry moodien tietosivulle →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Vinkkejä moodiharjoituksiin</h4>
          <ul class="article-steps-list">
            <li><strong>Päätä ensin, onko kyse duurista vai mollista:</strong> Terssi perussävelen yläpuolella puolittaa vaihtoehdot heti.</li>
            <li><strong>Kytke perussävelen borduna päälle:</strong> Pitkän perussävelen päällä kuulet tunnussävelen jokaisen hankauksen paljon selvemmin.</li>
            <li><strong>Hyräile perussäveltä mukana:</strong> Huomaa, mikä sävel tuntuu ”vieraalta mutta kauniilta”. Se on melkein aina tunnussävel.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Keskialue, reuna ja ilma","subtitle":"Miten äänitarkkailijat puhuvat taajuuksista – ja mitä tuotantoharjoitusten kaistat tarkoittavat","tag":"Tuotanto ja miksaus","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Taajuuksien kuuleminen</span>
        <h2>Kartta 20 hertsistä 20 kilohertsiin</h2>
        <p class="article-lead">
          Studiossa tuskin kukaan sanoo: ”Lisää 3 dB kohtaan 2,5 kHz, kiitos.” Sen sijaan kuulet: ”Kitara kaipaa lisää terää”, ”Miksaus on mutainen” tai ”Anna laululle vähän ilmaa”. Kuvien takana on varsin tarkkoja taajuusalueita. Kun tunnet ne, ymmärrät miksausvinkit heti – ja löydät alueet nopeammin tuotantoharjoituksissa.
        </p>

        <p>
          Korvamme kuulevat suunnilleen 20 hertsistä 20 kilohertsiin, ja yläraja laskee iän myötä. Koska koemme sävelkorkeuden suhteina emmekä tasavälein, jokainen taajuuden kaksinkertaistus on yksi oktaavi: 63 → 125 → 250 → 500 Hz ovat korvalle yhtä suuria askelia, vaikka luvut hyppäävät yhä kauemmas.
        </p>

        <div class="article-highlight-box">
          <h4>Kuuntelukoe: kerran koko taajuusalueen läpi</h4>
          <p>Siniääni nousee suurin askelin 63 hertsistä 12 kilohertsiin. Aivan alimpaan ja ylimpään tarvitset hyvät kuulokkeet – puhelimen kaiutin toistaa ääripäitä tuskin lainkaan. Aloita hiljaa!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Siniääni 63 Hz → 12 kHz</button>
        </div>

        <h3>Taajuusalueet ja niiden lempinimet</h3>
        <p>Jokainen painike soittaa vaaleanpunaista kohinaa, ensin sellaisenaan ja sitten voimakkaalla korostuksella kyseisellä alueella – aivan kuten EQ-harjoituksessa. Huomaa, mikä muuttuu, ja keksi sille oma sana.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bassot: perusta ja potku</h5>
            <p>Täällä asuvat basari, basso ja matalien soittimien perusäänet. Syvimmän basson tunnet enemmän kehossa kuin kuulet. Liikaa: kumiseva, jyrisevä. Liian vähän: ohut ja voimaton.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Alakeskialue: lämpöä tai mutaa</h5>
            <p>Lähes jokaisella soittimella on täällä energiaa, joten alue täyttyy nopeasti. Vähän kuulostaa lämpimältä ja täyteläiseltä, liika mutaiselta tai laatikkomaiselta. Tätä aluetta miksauksissa leikataan useimmin.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Keskialue: runko ja ydin</h5>
            <p>Kitaran, pianon ja lauluäänen keskus. Liika kuulostaa nasaalilta, peltiseltä tai puhelimelta, liian vähän ontolta. Tässä ratkeaa, pysyykö soitin tunnistettavana.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Preesens: terää ja selkeyttä</h5>
            <p>Tällä alueella korvamme ovat herkimmillään. Pieni korostus tuo laulun ja kitaran eteen ja selkeyttää konsonantteja. Liika muuttuu nopeasti kovaksi, hyökkääväksi ja väsyttäväksi.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskantti: kimallusta ja ilmaa</h5>
            <p>Noin 6–8 kilohertsin kohdalla ovat s-äänteet ja symbaalit (liikaa: terävä ja sihisevä), sen yläpuolella kimallus ja ”ilma”, joka saa miksauksen kuulostamaan avoimelta ja arvokkaalta.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Miksi sanoja eikä lukuja?</h3>
        <p>
          Luvut ovat tarkkoja, sanat kuvaavat, mitä kuulet. Ja jokainen taajuusluku on oikeastaan alue: leveä EQ (kuten EQ-harjoituksen tasolla 1) vaikuttaa lähes oktaavin alueella, kirurginen EQ (taso 3) vain kapealla kaistalla. Sana kuten ”terä” tarkoittaa siis lähialuetta, ei täsmällistä pistettä.
        </p>
        <div class="k-song-ref">
          <strong>Ammattilaisen niksi ”korosta ja pyyhkäise”:</strong> Äänittäjät korostavat kapeaa kaistaa voimakkaasti ja liu’uttavat sitä hitaasti taajuusalueen läpi, kunnes ongelma hyppää esiin. Juuri siitä kohdasta he leikkaavat. EQ-harjoitus kehittää tällaista kuuntelua.
        </div>

        <h3>Suojele korviasi</h3>
        <p>
          Taajuuksia harjoitellaan parhaiten hiljaisella voimakkuudella. Kovalla bassot ja diskantti korostuvat, ja korvat väsyvät nopeasti. Säädä voimakkuus niin, että voisit vielä keskustella normaalisti, ja pidä tauko 20–30 minuutin välein.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Siirry tuotannon tietosivulle →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Miksi piano on tarkoituksella epävireessä?","subtitle":"Puhdas ja tasavireinen viritys, pythagoralainen komma ja mitä ”Sweetened” tarkoittaa viritysmittarissa","tag":"Viritys ja akustiikka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Viritys ja akustiikka</span>
        <h2>Kompromissi, jonka kuulet joka päivä</h2>
        <p class="article-lead">
          Tarkkaan ottaen vastaviritetty piano on hieman epävireessä lähes jokaisessa intervallissa – ja täysin tarkoituksella. Vain niin samalla koskettimistolla voi soittaa kaikissa 24 duuri- ja mollisävellajissa. Taustalla on laskuongelma, joka on askarruttanut muusikoita yli 2 000 vuotta.
        </p>

        <h3>Puhtaat intervallit: yksinkertaiset lukusuhteet</h3>
        <p>
          Kun kaksi säveltä kuulostaa yhdessä erityisen levolliselta, niiden taajuudet muodostavat yksinkertaisen suhteen: oktaavi <strong>2 : 1</strong>, kvintti <strong>3 : 2</strong>, suuri terssi <strong>5 : 4</strong>. Silloin yläsävelet osuvat tarkasti päällekkäin eikä mikään huoju.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Siirry aiheeseen ”Konsonanssi ja dissonanssi” →</button>
        </div>

        <h3>Ongelma: kaksitoista kvinttiä ei mene tasan</h3>
        <p>
          Pinoa kaksitoista puhdasta kvinttiä (C – G – D – A – E – …), niin palaat C:hen seitsemän oktaavia ylemmäs. Teoriassa. Todellisuudessa kvinttitorni on aavistuksen liian korkea: (3/2)¹² on noin 129,75, mutta seitsemän oktaavia on tasan 2⁷ = 128. Tätä noin 23,5 sentin eroa – lähes neljäsosaa puolisävelaskelesta – kutsutaan nimellä <strong>pythagoralainen komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: komma</h4>
          <p>Ensin tavallinen C, sitten kaksi yhtä aikaa: kahdentoista puhtaan kvintin päässä oleva C (tuotuna takaisin lähtöoktaaviin) ja alkuperäinen. Huojunta on se ero, jonka täytyy kadota järjestelmään jonnekin.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Alkuperäinen C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvinttien C + alkuperäinen C</button>
          </div>
        </div>

        <h3>Ratkaisu: kaikki puolisävelaskeleet yhtä suuria</h3>
        <p><strong>Tasavireinen viritys</strong> jakaa komman tasan kaikille kahdelletoista kvintille. Jokainen puolisävelaskel on täsmälleen yhtä suuri (100 senttiä). Seuraukset:</p>
        <ul class="article-steps-list">
          <li><strong>Kvintit:</strong> vajaat 2 senttiä liian pieniä – käytännössä puhtaita. Kuulet korkeintaan hitaan huojunnan.</li>
          <li><strong>Suuret terssit:</strong> noin 14 senttiä liian suuria. Kun kuuntelet tarkasti, huomaat soinnissa nopean väreilyn.</li>
          <li><strong>Vastineeksi:</strong> jokainen sävellaji kuulostaa yhtä hyvältä, ja moduloida ja transponoida voi rajattomasti.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: puhdas ja tasavireinen</h4>
          <p>Kiinnitä huomiota tasavireisen terssin nopeaan väreilyyn – puhtaassa terssissä sointi seisoo paikallaan. Kvinteissä ero on paljon pienempi.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Puhdas suuri terssi (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tasavireinen suuri terssi</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Puhdas kvintti (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Tasavireinen kvintti</button>
          </div>
        </div>

        <h3>Katsaus historiaan</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoralainen (keskiaika)</h5>
            <p>Puhtaat kvintit mutta hyvin suuret terssit – sopi musiikkiin, joka rakentui lähinnä kvinteistä ja oktaaveista.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Keskisävelviritys (renessanssi ja varhaisbarokki)</h5>
            <p>Puhtaat suuret terssit mutta käyttökelvoton ”susikvintti”. Kaukaiset sävellajit kuulostivat kirpeiltä, ja niitä vältettiin.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Hyvin temperoitu ja tasavireinen</h5>
            <p>Bachin <em>Das Wohltemperierte Klavier</em> (1722) osoitti, että kaikissa 24 sävellajissa voi soittaa – vielä pienin värieroin. Täysin tasavireinen viritys yleistyi 1800-luvulla ja on nykyään vakiintunut käytäntö.</p>
          </div>
        </div>

        <h3>Miten tämä liittyy viritysmittariin</h3>
        <ul class="article-steps-list">
          <li><strong>Tasavireinen:</strong> oletusasetus. Jokainen kieli viritetään tasavireiseen korkeuteensa.</li>
          <li><strong>Sweetened (kitara, kohdassa ”Intonaatio”):</strong> Nauhat on sijoitettu tasavireistä viritystä varten, mutta kun painat kieltä, sen kireys ja sormen paino nostavat monia säveliä hieman. Siksi Sweetened-viritys laskee useimpia kieliä 0,5 sentistä vähän yli 2 senttiin, ja H-kieli on vertailukohta. Ensimmäisen aseman avoimet soinnut kuulostavat sen ansiosta pyöreämmiltä.</li>
          <li><strong>Railsback (piano, kohdassa ”Venytys”):</strong> Pianon kielet ovat jäykkiä, joten niiden yläsävelet ovat hieman liian korkeita. Siksi pianonvirittäjät venyttävät oktaaveja: bassoa alemmas, diskanttia ylemmäs – ääripäissä jopa 30 senttiä. Käyrä on saanut nimensä fyysikko O. L. Railsbackilta.</li>
          <li><strong>Viritystaajuus:</strong> A = 440 Hz on kansainvälinen standardi. Monet orkesterit virittävät hieman korkeammalle, 442 tai 443 hertsiin, barokkiyhtyeet usein matalammalle, 415 hertsiin. Viritysmittarissa arvo valitaan A-säätimellä.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Avaa viritysmittari →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Jazzhajotusten kuuleminen","subtitle":"Miten terssi ja septimi muovaavat sointia ja milloin kvintillä on merkitystä","tag":"Jazzharmonia","render":() => `
      <div class="article-body">
        <h2>Yksi sointu, kaksi hajotusta</h2>
        <p class="article-lead">Hajotus (engl. voicing) kertoo, miten soinnun sävelet jakautuvat eri äänille. Kuuntele C7 kahdesti. Pohjasävel C pysyy bassossa. Mikä sävel siirtyy ylemmäs?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7, ahdas asettelu</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7, hajallinen asettelu</button>
          <p>Terssi E hyppää oktaavin ylemmäs. Pieni septimi on nyt terssin alapuolella. Suomessa tämän sävelen nimi on B, kansainvälisesti B♭.</p>
        </div>
        <h3>Mitä voit jättää pois</h3>
        <p>Kummastakin esimerkistä puuttuu kvintti G. C:n päällä jo suuri terssi ja pieni septimi tekevät soinnusta C7:n. Kun nostat septimiä puolisävelaskelen, saat Cmaj7:n. Lisää suuri nooni D, niin syntyy Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 ilman kvinttiä</button>
        <h3>Kun puolisävelaskel ratkaisee</h3>
        <p>Seuraavissa kahdessa soinnussa on sama pohjasävel, sama pieni terssi ja sama pieni septimi. Etsi muiden sävelten joukosta kvintti G. Toisessa esimerkissä se laskee puolisävelaskelen.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Juuri tästä vähennetystä kvintistä puolivähennetyn soinnun tunnistaa.</p>
        </div>
        <p>Sointuja maj9, 7♭9 ja 7♯9 voit harjoitella lisää harjoituksen ”Soinnut (yhtä aikaa)” tasolla 4.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Jazzin sointukulkujen kuuleminen","subtitle":"Kulusta ii–V–I turnaroundeihin ja tritonuskorvaukseen","tag":"Jazzharmonia","render":() => `
      <div class="article-body">
        <h2>Kaksi reittiä C-duuriin</h2>
        <p class="article-lead">Seuraa bassoa. Alkaako se D:stä vai F:stä? Molemmat kulut johtavat G7:n kautta takaisin toonikalle Cmaj7. Nämä esimerkit alkavat heti. Harjoituksessa kuulet ensin toonikan, jotta löydät sävellajin.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 rakentuu toiselle asteelle. Kulkua ii7–V7–Imaj7 kutsutaan lyhyesti nimellä ii–V–I. Dm7:n F pysyy paikallaan G7:ssä ja laskee sitten puolisävelaskelen E:hen. Toisessa esimerkissä basso alkaa neljänneltä asteelta.</p>
        </div>
        <h3>Mollissa</h3>
        <p>D:n päällä kuulet nyt sävelet F, As ja C. Vähennetty kvintti As tekee Dm7:stä puolivähennetyn soinnun (iiø7). Vertaa sitä sointuun Fm7 (iv7). G7 purkautuu tässä tavalliseen c-mollikolmisointuun.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround vie takaisin alkuun</h3>
        <p>Soita kulku kahdesti peräkkäin. Avoin loppu G7:llä vetää takaisin Cmaj7:ään. Toisessa esimerkissä Am7:n terssi nousee C:stä Cis:iin. Näin vi7:stä tulee välidominantti A7 (VI7), joka johtaa Dm7:ään.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Tritonuskorvaus</h3>
        <p>Korvaa G7 soinnulla Des7 (♭II7). Pohjasävelet G ja Des ovat tritonuksen päässä toisistaan. G7:n terssi ja septimi, H ja F, soivat yhä. Des7:ssä H kirjoitetaan nimellä Ces. Terssi ja septimi vaihtavat rooleja. Basso laskee kaksi puolisävelaskelta: D, Des, C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Jazzfraseeraus ja swing","subtitle":"Sointusävelet, kromaattiset lähestymiset, synkoopit sekä suorat ja kolmimuunteiset kahdeksasosat","tag":"Jazz ja melodia","render":() => `
      <div class="article-body">
        <h2>Sointusävelet ja kohdesävelet</h2>
        <p class="article-lead">Jazzlinja kulkee harvoin sattumanvaraisesti asteikkoa pitkin. Se tähtää harmonian kuultaviin kiintopisteisiin – etenkin terssiin ja septimiin. Kun Cmaj7:n päällä kulkeva aihe päätyy suureen septimiin H, kuulet heti tutun jazzsävyn.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Aihe Cmaj7:n päällä (kohdesävel H)</button>
          <p>Tartu ensin aloitussäveleen ja huomaa sitten, mihin sointusäveleen fraasi asettuu.</p>
        </div>
        <h3>Kromaattiset lähestymissävelet ja synkoopit</h3>
        <p>Kun kohdesäveleen halutaan enemmän vetoa, juuri ennen sitä soitetaan usein puolisävelaskelen päässä oleva asteikon ulkopuolinen sävel – kuten Fis ennen G:tä tai Es ennen E:tä. Samalla jazzlinjat sijoittavat mielellään painotuksia iskujen väliin (”ja”-kohtiin) ja sitovat ne seuraavan iskun yli. Nämä synkoopit vievät melodiaa eteenpäin.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkooppi ja kromaattinen lähestyminen</button>
        <h3>Fraaseja ii–V–I-kulun päällä</h3>
        <p>Kulussa Dm7 – G7 – Cmaj7 guide tonet (terssi ja septimi) liittyvät toisiinsa puolisävelaskelella: F (G7:n septimi) purkautuu sulavasti alas E:hen (Cmaj7:n terssi). Kun seuraat sointujen vaihtumista diktaatin aikana, kuulet kohdesävelet paljon helpommin.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Suora fraasi ii–V–I-kulun päällä</button>
        <h3>Suorat ja svengaavat kahdeksasosat – sama nuottikuva, eri fiilis</h3>
        <p>Jazzin nuottikirjoituksessa svengaavat kahdeksasosat kirjoitetaan lähes aina tavallisina, suorina kahdeksasosina. Tyypillinen pitkä–lyhyt-fiilis syntyy vasta soitossa jokaisen iskun sisällä, kun taas tauot, sidekaaret, tahtiviivat ja säestävä harmonia pysyvät metrisesti paikoillaan.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Sama fraasi: suora</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Sama fraasi: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Pelkkä svengaava melodia</button>
          <p><strong>Huomio harjoitteluun:</strong> Tässä käytetty suhde 2:1 (kuin triolin neljäsosa ja kahdeksasosa) on yksinkertaistettu malli sävelkorvan harjoittamiseen. Elävässä jazzissa swing ei ole koskaan jäykkä ruudukko – tempon, tyylin ja fraseerauksen mukaan se voi tuntua kevyemmältä, syvemmältä tai suoremmalta. Diktaatissa kirjoitat kummassakin tapauksessa täsmälleen samat kahdeksasosat.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonia: onko Fis sama kuin Ges?","subtitle":"Yksi kosketin, kaksi nimeä: miksi kirjoitusasu kertoo, minne sävel haluaa","tag":"Harmonia ja nuottikirjoitus","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonia ja nuottikirjoitus</span>
        <h2>Yksi kosketin, kaksi nimeä</h2>
        <p class="article-lead">
          Pianossa F:n ja G:n välissä on yksi musta kosketin. Joskus sen nimi on Fis, joskus Ges. Säveliä, jotka kuulostavat samalta mutta kirjoitetaan eri tavalla, kutsutaan <strong>enharmonisiksi</strong>. Kun nimi vaihdetaan toiseen, puhutaan <strong>enharmonisesta vaihdosta</strong>.
        </p>

        <h3>Nämä sävelet jakavat koskettimen</h3>
        <ul class="article-steps-list">
          <li><strong>Mustat koskettimet:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Kansainvälisesti B:n nimi on B♭.</li>
          <li><strong>Valkoiset koskettimet:</strong> Eis = F, Fes = E, His = C, Ces = H. Myös valkoisella koskettimella voi siis olla etumerkki.</li>
          <li><strong>Kaksoisetumerkit:</strong> Fisis = G, Heses = A.</li>
        </ul>

        <h3>Miksi yksi nimi ei riitä</h3>
        <p>
          Duuri- ja molliasteikoissa jokainen kirjainnimi esiintyy täsmälleen kerran. Siksi D-duuri kirjoitetaan D – E – <strong>Fis</strong> – G – A – H – Cis. Ges-sävelen kanssa asteikossa olisi kaksi eri G:tä eikä yhtään F:ää. Des-duurissa on toisin päin: Des – Es – F – <strong>Ges</strong> – As – B – C. Siinä Fis rikkoisi kuvion.
        </p>
        <p>
          Sama pätee sointuihin. Kolmisoinnut rakennetaan tersseistä eli joka toisesta kirjaimesta. c-molli kirjoitetaan C – Es – G. C – Dis – G kuulostaa pianossa samalta, mutta ei enää näytä kolmisoinnulta.
        </p>

        <h3>Kirjoitustapa näyttää suunnan</h3>
        <p>
          Ylennysmerkki osoittaa usein ylös, alennusmerkki usein alas: Gis nojaa kohti A:ta, As kohti G:tä. Kuuntele kosketin ensin yksinään ja sitten kahdessa eri ympäristössä.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: Gis vai As?</h4>
          <p>Keskimmäisessä soinnussa on molemmilla kerroilla sama kosketin. a-mollissa se on E7:n terssi ja vetää johtosävelenä ylös A:han. C-duurissa se on f-mollisoinnun terssi ja laskeutuu G:hen.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Pelkkä sävel</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Gis-sävelenä: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ As-sävelenä: C – Fm – C</button>
          </div>
        </div>
        <p>
          Samalla tavalla intervallit vaihtavat nimeä. F – As on <strong>pieni terssi</strong>, F – Gis <strong>ylinouseva sekunti</strong>. Kummassakin on kolme puolisävelaskelta. Korva päättää yhteyden perusteella, ja nuottikirjoitus tallentaa päätöksen.
        </p>

        <h3>Yksi tritonus, kaksi päämäärää</h3>
        <p>
          Tritonuksessa tämä on erityisen jännittävää. Koskettimet H ja F kuuluvat G7:ään ja kirjoitusasussa Ces ja F myös Des7:ään. Soinnuilla on yhteinen jännittynein ydin, ja silti ne purkautuvat aivan eri sävellajeihin.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: sama jännite, kaksi purkausta</h4>
          <p>H – F on vähennetty kvintti ja supistuu säveliin C – E. Ces – F on ylinouseva kvartti ja laajenee säveliin B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Pelkkä tritonus</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Säveltäjät käyttävät tätä kaksiselitteisyyttä päästäkseen yllättäen kaukaisiin sävellajeihin. Sitä kutsutaan <strong>enharmoniseksi modulaatioksi</strong>. Jazzmuusikot korvaavat G7:n usein suoraan Des7:llä – se on nimeltään <strong>tritonuskorvaus</strong>.
        </p>

        <h3>Myös sävellajeilla on kaksoisolentoja</h3>
        <p>
          Fis-duuri (6 ♯) ja Ges-duuri (6 ♭) käyttävät samoja pianon koskettimia ja kohtaavat kvinttiympyrän alaosassa. Muissa pareissa voittaa yleensä kirjoitusasu, jossa on vähemmän etumerkkejä: Des-duuri (5 ♭) eikä Cis-duuri (7 ♯), H-duuri (5 ♯) eikä Ces-duuri (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Siirry kvinttiympyrään →</button>
        </div>

        <h3>Kuulostavatko ne todella aina samalta?</h3>
        <p>
          Pianolla ja kosketinsoittimilla kyllä, koska tasavireisessä virityksessä jokainen puolisävelaskel on yhtä suuri. Puhtaassa virityksessä eivät: kun nouset C:stä kaksi puhdasta suurta terssiä, päädyt Gis-säveleen. As on yhden puhtaan suuren terssin ylemmän C:n alapuolella ja noin 41 senttiä korkeampi, siis lähes puolikkaan puolisävelaskelen verran.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: puhdas Gis ja puhdas As</h4>
          <p>Vertaa ensin yksittäisiä säveliä. Yhdessä ne hankaavat selvästi.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Puhdas Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Puhdas As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Molemmat yhdessä</button>
          </div>
        </div>
        <p>
          Siksi joissakin renessanssin ja barokin uruissa ja cembaloissa oli jaettuja mustia koskettimia. Laulajat ja jousisoittajat sovittavat sävelkorkeutta yhä yhteyden mukaan. Melodiassa johtosävel kuten Gis siirtyy usein vielä lähemmäs kohdettaan ja on silloin As-säveltä korkeampi.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Siirry viritystä käsittelevään artikkeliin →</button>
        </div>

        <h3>Näin löydät oikean kirjoitusasun</h3>
        <ul class="article-steps-list">
          <li><strong>Tarkista sävellaji:</strong> Jos sävel kuuluu asteikkoon, käytä asteikon etumerkkiä.</li>
          <li><strong>Tarkista sointu:</strong> Kirjoita kolmi- ja septimisoinnut niin, että ne pinoutuvat tersseittäin.</li>
          <li><strong>Tarkista suunta:</strong> Kromaattiset lomasävelet kirjoitetaan yleensä ylöspäin ♯-merkillä (F – Fis – G) ja alaspäin ♭-merkillä (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Katso etumerkit nuottiviivastolla →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Onko tämä tabulatuuri oikein?","subtitle":"Viisi askelta, joilla tarkistat luvut korvakuulolta","tag":"Käytäntö","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Käytäntö</span>
        <h2>Pitääkö tämä tabulatuuri paikkansa?</h2>
        <p class="article-lead">Internetin tabulatuurit ovat usein harrastajien korvakuulolta kirjoittamia. Jotkut ovat hyvin tarkkoja, toisissa on vääriä numeroita. Näillä viidellä askeleella selvität, voiko tabulatuuriin luottaa.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Esimerkkimme</h4>
          <p>Tällainen riffi on tabulatuurin mukaan. Soitettuna yksi kohta kuulostaa erilaiselta. Löydätkö sen, ennen kuin luet eteenpäin?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Tabulatuurin mukaan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Soitettuna</span></button>
          </div>
        </div>

        <h3>1. Tarkista viritys ja capo</h3>
        <p>Katso ensin tabulatuurin yläreunaan. Viritys ja capon nauha löytyvät yleensä sieltä. Jos <strong>kaikki kuulostaa yhtä paljon liian korkealta tai matalalta</strong>, numerot ovat luultavasti oikein ja vain capo tai viritys puuttuu.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samat otteet capolla ja ilman</h4>
          <p>Kun capo on 2. nauhalla, koko riffi soi kokosävelaskelen korkeammalta.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Ilman capoa</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo 2. nauhalla</span></button>
          </div>
        </div>

        <h3>2. Vertaa ensimmäistä säveltä</h3>
        <p>Soita vain ensimmäinen sävel ja laula se perässä. Kuuntele sitten äänitteen alku. Onko sävel sama? Loput kannattaa tarkistaa vasta, kun alku on oikein.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Ensimmäinen sävel</span></button>
        </div>

        <h3>3. Seuraa melodiaa</h3>
        <p>Hyräile melodiaa ja kulje sormella tabulatuuria pitkin. Kun sormesi siirtyy korkeammalle kielelle tai korkeammalle nauhalle, melodia yleensä nousee. Ole tarkkana, kun kieli vaihtuu: A-kielen 5. nauha kuulostaa täsmälleen samalta kuin vapaa D-kieli.</p>

        <h3>4. Taputa rytmi</h3>
        <p>Monista internetin tabulatuureista puuttuu rytmi. Taputa äänitteen mukana ja sano numerot samalla ääneen. Näin huomaat, mitkä sävelet ovat lyhyitä.</p>
        <div class="article-highlight-box tab-example">
          <h4>Samat numerot, eri rytmi</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Meidän riffimme</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Eri rytmi</span></button>
          </div>
        </div>

        <h3>5. Tarkista epäilyttävät kohdat yksitellen</h3>
        <p>Jos jokin kuulostaa väärältä, soita vain se sävel ja sitä edeltävä. Kokeile sitten yhtä nauhaa ylempää ja yhtä nauhaa alempaa. Usein kyse on vain yhdestä nauhasta tai viereisestä kielestä.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Ratkaisu</h4>
          <p>Kolmas sävel oli väärin: tabulatuurissa oli A-kielen 2. nauha, mutta oikeasti soitetaan 3. nauhaa.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Tabulatuurin mukaan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Soitettuna</span></button>
          </div>
        </div>

        <h3>Myös sormitus voi olla eri</h3>
        <p>Saman sävelen voi usein soittaa monessa paikassa. Jos videolla käytetään eri paikkaa kuin tabulatuurissa, molemmat voivat silti olla oikein. Ratkaisevaa on, mitä kuulet.</p>

        <div class="article-highlight-box">
          <h4>Tabulatuurit ovat vanhempia kuin luulet</h4>
          <p>Luutunsoittajat kirjoittivat tabulatuureja jo yli 500 vuotta sitten. Vuonna 1507 Venetsiassa ilmestyivät ensimmäiset painetut luuttukirjat, tekijänä Francesco Spinacino. Italiassa korkein kieli oli tuolloin yleensä <strong>alimpana</strong>. Ranskassa käytettiin numeroiden sijaan <strong>kirjaimia</strong>: a tarkoitti vapaata kieltä, b 1. nauhaa. Vuonna 1536 espanjalainen Luis de Milán kirjoitti numeroita ja sijoitti korkeimman kielen ylimmäksi, aivan kuten nykyään.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tabulatuuri →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: sointulapusta lauluksi","subtitle":"Miksi basso vasemmalla ja kolmisoinnut oikealla eivät vielä kuulosta laululta","tag":"Pianonsoiton käytäntö","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Käytäntö</span>
        <h2>Sointulapusta kappaleeksi</h2>
        <p class="article-lead">Osaat soinnut. Soitat vasemmalla kädellä basson ja oikealla kolmisoinnun, eikä se silti kuulosta kappaleelta. Vika ei ole otteissasi. Sointulapusta puuttuu suurin osa siitä, mitä kuulet äänitteellä.</p>
        <p>Puuttuu se, mihin basso on menossa, miten sävelet jakautuvat, rytmi, fillit ja kasvu. Tässä ne lisätään yksi kerrallaan, kerros kerrokselta, aina samojen neljän soinnun päälle.</p>
        <div class="article-highlight-box comping-example">
          <h4>Molemmilla kerroilla lapussa lukee C, G, Am, F</h4>
          <p>Kuuntele ensin molemmat versiot. Kuvassa jokainen rivi on yksi kosketin, korkeimmasta matalimpaan, ja laatikot näyttävät, milloin se soi. Napauta sointua, niin kuulet vain sen tahdin.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Kuten lapussa</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Kuten kappaleessa</span></button>
          </div>
        </div>
        <h3>1. Kuuntele ensin: kuka soittaa mitä?</h3>
        <p>Äänitteellä soittaa yleensä koko bändi. Sinulla on kaksi kättä. Älä siis yritä jäljitellä kaikkea. Sovita käsillesi se, mikä on tärkeintä.</p>
        <ul class="article-steps-list">
          <li><strong>Basso ja basari</strong> siirtyvät vasempaan käteesi.</li>
          <li><strong>Virveli tai taputukset</strong> muuttuvat oikean käden painotuksiksi, yleensä iskuille 2 ja 4.</li>
          <li><strong>Hi-hat tai kitara</strong> muuttuvat hiljaisiksi välisäveliksi, joita soittaa usein peukalo.</li>
          <li><strong>Jouset ja syntikkamatot</strong> muuttuvat pitkiksi säveliksi ja pedaaliksi.</li>
          <li><strong>Riffi, jonka kaikki tunnistavat</strong> menee oikean käden ylimmäksi ääneksi.</li>
          <li><strong>Laulu</strong> ei ole sinun soitettavanasi. Sille jätät tilaa.</li>
        </ul>
        <p>Kuuntele kertosäe kolmesti: kerran vain bassoa, kerran vain rumpuja ja kerran sitä, mitä itse hyräilisit mukana. Valitse siitä <strong>yksi bassolinja, yksi rytmi ja yksi tunnistettava aihe</strong>. Enempää tarvitset harvoin.</p>
        <h3>2. Vasen käsi: basso on matkalla johonkin</h3>
        <p>Jos soitat pelkän pohjasävelen iskulla 1, syntyy neljä erillistä sointua. Kappaleessa basso soittaa linjaa, joka yhdistää ne. Siihen on kolme keinoa:</p>
        <ul class="article-steps-list">
          <li><strong>Lainaa basarin rytmi.</strong> Hyvin yleinen on 1, kakkosen ”ja” ja 3.</li>
          <li><strong>Kävele äläkä hypi.</strong> Kun laitat G-soinnun alle bassoon H:n, linja kulkee C, H, A. Sointulapussa se kirjoitetaan G/H.</li>
          <li><strong>Soita yhdistävä sävel juuri ennen vaihtoa.</strong> Tässä G johtaa A:sta F:ään ja myöhemmin F:stä takaisin C:hen.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Pohjasävelistä linjaksi</h4>
          <p>Oikea käsi pysyy samana. Vain vasen käsi muuttuu.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Vain pohjasävelet</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Bassolinja</span></button>
          </div>
        </div>
        <h3>3. Oikea käsi: sointia, ei kolmisointuja</h3>
        <p>Popkappaleissa kuulet pelkkiä kolmisointuja harvemmin kuin lapusta voisi päätellä. Kolme asiaa ratkaisee:</p>
        <ul class="article-steps-list">
          <li><strong>Yksi sävel pysyy paikallaan.</strong> Tässä G sopii kaikkiin neljään sointuun. Am:stä tulee sen kanssa Am7, ja ilman terssiään A F kuulostaa avoimelta ja laajalta (Fsus2).</li>
          <li><strong>Kahdennetut sävelet jäävät pois.</strong> Jos H on jo bassossa, et tarvitse sitä enää oikealla.</li>
          <li><strong>Ylin sävel on tärkein.</strong> Se kuullaan pienenä melodiana, tässä C, D, C, C. Jos se hankaa laulua vastaan, etsi toinen asema.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Kolmisoinnut vai avoin sointi?</h4>
          <p>Bassolinja on sama. Oikealla liikkuvat enää vain ne sävelet, joiden on pakko.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Kolmisoinnut</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Avoin sointi</span></button>
          </div>
        </div>
        <h3>4. Molemmat kädet soittavat yhtä groovea</h3>
        <p>Tämä on usein vaikein osa. Moni harjoittelee oikean ja vasemman erikseen ja yhdistää ne sitten. Groove syntyy kuitenkin vasta käsien <strong>välissä</strong>. Jaa siis oikea kätesi: ylemmät sävelet tulevat iskuille, ja peukalo soittaa hiljaa niiden välissä. Yhdessä basson kanssa syntyy tasaisia kahdeksasosia kuin hi-hatissa.</p>
        <p>Taputa se ensin pöytään ja sano samalla: ”molemmat, peukalo, ylä, molemmat, molemmat, peukalo, ylä, peukalo.” Siirry koskettimille vasta, kun se sujuu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Pitkinä vai groovessa?</h4>
          <p>Samat sävelet, vain eri tavalla tahtiin jaettuina.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Soinnut pitkinä</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Groovella</span></button>
          </div>
        </div>
        <h3>5. Sointu tulee aikaisemmin kuin luulet</h3>
        <p>Monissa popkappaleissa sointu ei vaihdu iskulla 1 vaan jo nelosen ”ja”-kohdalla. Basso tulee silti vasta ykköselle. Tämä pieni siirto vie musiikkia eteenpäin, ja ilman sitä kappale voi kuulostaa jäykältä. Kuvassa katkoviivareunus merkitsee säveltä, joka soi vielä edellisestä tahdista.</p>
        <div class="article-highlight-box comping-example">
          <h4>Ykkösellä vai etuajassa?</h4>
          <p>Kuuntele kahden tahdin välistä hetkeä. Harjoittele etuajassa tulevaa vaihtoa aluksi vain yhdessä paikassa, esimerkiksi ennen F:ää.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Vaihto ykkösellä</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Vaihto etuajassa</span></button>
          </div>
        </div>
        <h3>6. Soita aukkoihin</h3>
        <p>Kun kukaan ei laula, piano voi vastata. Kolmesta viiteen säveltä riittää, ja viimeinen johtaa seuraavaan sointuun. C-duurissa <strong>C, D, E, G ja A</strong> sopivat kaikkien neljän soinnun päälle. Jos kappaleessa on tunnettu riffi, käytä sitä oman fillin sijaan. Siitä kuulijat tunnistavat kappaleen nopeammin kuin mistään kauniista soinnusta.</p>
        <div class="article-highlight-box comping-example">
          <h4>Neljäs tahti vastaa</h4>
          <p>Kuvassa näkyy tahti, jossa on filli.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Ilman filliä</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Fillin kanssa</span></button>
          </div>
        </div>
        <h3>7. Säkeistö ja kertosäe eivät ole sama asia</h3>
        <p>Usein samat muutamat soinnut kiertävät koko kappaleen ajan. Silti se etenee, koska säätimiä on neljä: kuinka monta säveltä, kuinka korkealla, kuinka kovaa ja kuinka vilkas basso on.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffi tai vain ylemmät sävelet.</li>
          <li><strong>Säkeistö:</strong> pitkiä bassosäveliä, ylhäällä vähän säveliä, paljon tilaa sanoille.</li>
          <li><strong>Ennen kertosäettä:</strong> groove tulee mukaan ja voimistuu. Tai jätät yhden iskun hiljaisuuden.</li>
          <li><strong>Kertosäe:</strong> vasemmalla oktaaveja (pienellä kädellä yksittäisiä bassosäveliä), oikealla täysiä sointuja, painotukset iskuilla 2 ja 4.</li>
          <li><strong>Viimeinen säkeistö tai väliosa:</strong> vielä kerran melkein ei mitään. Sen jälkeen viimeinen kertosäe tuntuu.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Neljä tahtia säkeistöä, neljä tahtia kertosäettä</h4>
          <p>Kummassakin osassa on samat soinnut ja sama tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Säkeistö, sitten kertosäe</span></button>
          </div>
        </div>
        <h3>8. Mitä tyyppiä kappaleesi on?</h3>
        <p>Kaikki kappaleet eivät kulje kahdeksasosissa. Pidä bassolinja ja hajotus, vaihda vain rytmi. Tässä mainitut kappaleet edustavat soittotapaa. Esimerkit ovat omia pieniä kuvioitamme.</p>
        <div class="article-highlight-box comping-example">
          <h4>Murretut kuudestoistaosat</h4>
          <p>Kuulet tasaista solinaa kuten Adelen kappaleessa ”Someone Like You”. Oikea käsi vuorottelee alin, ylin, keskimmäinen, ylin pitkän bassosävelen päällä. Jokaisesta neljän ryhmästä vain ensimmäinen sävel on painokas.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Murretut kuudestoistaosat</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Kolme, kolme, kaksi</h4>
          <p>Kuulet kiertävän kuvion, joka vetää iskuja vastaan, kuten Coldplayn kappaleessa ”Clocks”. Jaa kahdeksan kahdeksasosaa ryhmiin 3 + 3 + 2 ja painota joka kerta ylintä säveltä. Jalkasi jatkaa tasaisia neljäsosia.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Kolme, kolme, kaksi</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balladi kuudessa kahdeksasosassa</h4>
          <p>Voit laskea ”1 2 3 4 5 6” ja keinua ykkösellä ja nelosella, kuten Leonard Cohenin kappaleessa ”Hallelujah”. Basso tulee iskuille 1 ja 4, ja oikea käsi kulkee sointua ylös ja takaisin alas.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Balladi kuudessa kahdeksasosassa</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Kitarakappale</h4>
          <p>Alkuperäisessä soi lähinnä kitara. Siirrä sen komppikuvio pianolle sen sijaan, että pitäisit kolmisointuja pitkinä. Hyvin yleinen on ”alas, alas ylös, ylös alas ylös”: oikea käsi iskuilla 1 ja 2, kakkosen ”ja”-kohdalla, kolmosen ”ja”-kohdalla, iskulla 4 ja nelosen ”ja”-kohdalla. Kolmosella ei ole lyöntiä, joten vasen käsi täyttää sen.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Kitarakappale</span></button>
          </div>
        </div>
        <h3>Näin lähestyt uutta kappaletta</h3>
        <ol class="article-steps-list">
          <li><strong>Kuuntele:</strong> kertosäe kolmesti kuten edellä. Merkitse lappuun, missä basso soittaa ja vaihtuuko sointu ykkösellä vai aikaisemmin.</li>
          <li><strong>Basso:</strong> soita vain bassolinja ja hyräile melodiaa.</li>
          <li><strong>Hajotus:</strong> etsi sävel, joka voi pysyä paikallaan, ja kirjoita ylimmät sävelet muistiin.</li>
          <li><strong>Groove:</strong> kierrätä vain kahta sointua, hitaasti, kunnes pystyt puhumaan soittaessasi.</li>
          <li><strong>Kappale:</strong> soita se kerran kokonaan läpi. Ohenna sitten säkeistöä ja lisää riffi ja fillit viimeisenä.</li>
        </ol>
        <h3>Kun jokin takkuaa</h3>
        <ul class="article-steps-list">
          <li><strong>Liikaa kerralla:</strong> ota kerroksia pois tässä järjestyksessä: fillit, etuajassa tulevat vaihdot, peukalo. Basso jää.</li>
          <li><strong>Groove kompastuu vaihtoon:</strong> harjoittele vain sauma eli tahdin viimeinen isku ja seuraavan tahdin ensimmäinen isku.</li>
          <li><strong>Kuulostaa jäykältä:</strong> tarkista voimakkuudet. Basso ja ylemmät sävelet kantavat, peukalo on tuskin läsnä.</li>
          <li><strong>Kuulostaa puuroiselta:</strong> nosta pedaali jokaisella uudella bassosävelellä ja paina se heti perään uudelleen. Soita matalalla vasemmalla kädellä yksittäisiä säveliä, kvinttejä tai oktaaveja, ei ahtaita kolmisointuja.</li>
          <li><strong>Kaikki hajoaa, kun laulat:</strong> palaa yksi kerros taaksepäin, kunnes molemmat onnistuvat yhdessä.</li>
          <li><strong>Kukaan ei laula:</strong> soita melodia oikean käden ylimpänä äänenä ja iskuilla sen alla yksi tai kaksi sointusäveltä. Vasen käsi hoitaa välisävelet.</li>
          <li><strong>Kuulostaa yhä väärältä:</strong> luota korvaasi enemmän kuin lappuun. Internetin sointulapuista puuttuvat usein bassosävelet ja nopeat vaihdot.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Työkalu: Piano-opas →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Tietopankki: Laula ja soita →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikkeli: Neljän soinnun ilmiö →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Miksi saamme korvamatoja?","subtitle":"Miten toisto, odotus ja musiikkimuisti pitävät melodian pyörimässä päässäsi","tag":"Kuuntelu ja muisti","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kuuntelu ja muisti</span>
        <h2>Luuppi, jonka aivosi rakentavat ihan itse</h2>
        <p class="article-lead">
          Kuulet ohimennen muutaman tahdin jostakin kappaleesta – ja tuntien päästä juuri se säe pyörii yhä päässäsi. Musiikkipsykologit kutsuvat tätä <strong>tahattomaksi musiikilliseksi mielikuvaksi</strong>, arjessa se on <strong>korvamato</strong>. Kun melodia jää näin kiinni, se ei ole häiriö vaan seurausta siitä, että <strong>toisto</strong>, <strong>odotus</strong> ja <strong>musiikillinen muisti</strong> toimivat tiiviisti yhdessä.
        </p>

        <h3>1. Toisto: miksi aivosi rakastavat kuvioita</h3>
        <p>
          Korvamato on tuskin koskaan koko kappale. Yleensä se on tiivis pätkä – kertosäkeen koukku tai lyhyt, kahden tai neljän tahdin aihe. Sen kokoiset palat mahtuvat hyvin työmuistiin ja soivat uudelleen vaivatta:
        </p>
        <ul class="article-steps-list">
          <li><strong>Lyhyt, laulettava linja:</strong> Tarttuvat melodiat kulkevat enimmäkseen pienin, helposti laulettavin askelin ja hypyin (sekunnein ja terssein). Korvasi seuraa linjaa yhtä luontevasti kuin puhuttua lausetta.</li>
          <li><strong>Yksi mieleen jäävä koukku:</strong> Liian sileä tuntuu ennalta arvattavalta, liian hyppivää on vaikea pitää mielessä. Melodia tarttuu parhaiten, kun rauhallinen asteittainen linja yhdistyy <em>yhteen</em> tunnusomaiseen hyppyyn tai rytmiseen käänteeseen.</li>
          <li><strong>Toisto pienellä käänteellä:</strong> Kun sama aihe palaa heti – hieman siirrettynä tai uuteen säveleen päättyen – se tuntuu tutulta ja pysyy silti kiinnostavana.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Kuuntele ja vertaa: kumpi jää helpommin mieleen?</h4>
          <p>Molemmissa esimerkeissä on sama sävellaji ja tempo. Ensimmäinen rakentuu toistuvalle aiheelle, jossa on yksi selvä koukku ylöspäin; toinen harhailee suurin hypyin ilman toistoa:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Tarttuva luuppi (aihe + koukku)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Vertailuksi: ilman toistoa</button>
          </div>
        </div>

        <h3>2. Odotus: avoimen luupin veto</h3>
        <p>
          Aivosi eivät koskaan kuuntele musiikkia passiivisesti – ne ennustavat aina askelen eteenpäin. Ne odottavat seuraavaa iskua, seuraavaa sävelastetta ja ennen kaikkea harmonista purkausta takaisin kotisävelelle (<strong>toonikalle</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Keskeneräiset ajatukset pysyvät vireillä:</strong> Kun tuttu fraasi pysähtyy jännitteiselle asteelle – kuten dominantille tai johtosävelelle – korvasi huomaa puuttuvan laskeutumisen. Samoin kuin keskeneräisissä tehtävissä (<strong>Zeigarnik-ilmiö</strong>), aivot pitävät avoimia musiikillisia ajatuksia lähempänä pintaa kuin siististi loppuun vietyjä.</li>
          <li><strong>Tehty palaamaan alkuun:</strong> Monet popkertosäkeet ja neljän soinnun luupit eivät koskaan asetu lopulliselle, lepäävälle toonikalle. Sen sijaan viimeinen sointu ja kohotahdin sävelet nojaavat suoraan takaisin ensimmäiseen tahtiin – tarkoituksellinen päättymätön luuppi.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Tunne veto: avoin vai levossa?</h4>
          <p>Kuuntele ensin avoin versio: se pysähtyy johtosäveleen <strong>H</strong> dominantin päällä, ja mielesi melkein täydentää puuttuvan <strong>C:n</strong> itsestään. Kuuntele sitten, miten sama fraasi päätyy rauhassa lepoon:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Avoin loppu (vetää eteenpäin)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Suljettu loppu (tulee lepoon)</button>
          </div>
        </div>

        <h3>3. Musiikillinen muisti: sisäinen kuuntelun kehä</h3>
        <p>
          Kuulet melodian päässäsi ilman kaiuttimia <strong>fonologisen kehän</strong> ansiosta, joka on osa työmuistia. Se on sama lyhyt muistilappu, jolla pidät puhelinnumeron mielessä toistamalla sitä hiljaa – tällä kertaa se vain tallentaa sävelkorkeutta, sointiväriä ja rytmiä.
        </p>
        <p>
          Kuuntelu ja liike kytkeytyvät siinä tiiviisti toisiinsa: jo hiljainen laulaminen mielessä aktivoi äänen, hengityksen ja sykkeen liikealueita. Kun melodia on hioutunut syvälle pitkäkestoiseen muistiin, se nousee pintaan etenkin silloin, kun huomiosi on kevyesti varattu – hampaita pestessä, kävelyllä, suihkussa tai nukahtaessa.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Arjen tavallisia laukaisijoita</h5>
            <p>Yksittäinen sana sanoituksesta, sopiva rytmi kuten askeleet tai vilkku, tuttu paikka tai hiljainen rutiini, kun mieli käy tyhjäkäynnillä.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Miksi tästä on apua sävelkorvalle</h5>
            <p>Juuri sama sisäinen kuuntelun kehä kannattelee <strong>audiaatiota</strong> eli sisäistä kuulemista: intervallien, sävelasteiden ja melodioiden kuulemista hiljaa mielessä. Jos saat korvamatoja, musiikillinen muistisi on jo täysin hereillä.</p>
          </div>
        </div>

        <h3>4. Korvamadosta harjoitukseksi – ja irti siitä</h3>
        <p>
          Älä taistele sitkeää melodiaa vastaan, vaan tee siitä nopea kuunteluharjoitus: mikä hyppy luo koukun? Jääkö fraasi leijumaan, vai asettuuko se rauhassa toonikalle? Usein jo siirtyminen uteliaaseen kuunteluun riittää avaamaan kehän.
        </p>
        <p>
          Kun melodia ei silti suostu lähtemään, neljä yksinkertaista keinoa auttaa yleensä:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kuuntele kappale oikeaan loppuun asti:</strong> Anna aivoillesi purkaus, jota ne yhä tavoittelevat. Kun kuulet kappaleen päättyvän selvästi, avoin odotus usein sulkeutuu.</li>
          <li><strong>Anna työmuistille muuta tekemistä:</strong> Nopea sanapeli, ääneen lukeminen tai pieni päässälasku käyttää samaa sisäistä kehää ja työntää melodian lempeästi syrjään.</li>
          <li><strong>Soita sen tilalle lyhyt, purkautuva melodia:</strong> Yksinkertainen melodia, jossa on selvä lopuke, voi korvata juuttuneen pätkän työmuistissa.</li>
          <li><strong>Älä yritä pakottaa sitä pois:</strong> Kun yrität kovasti <em>olla ajattelematta</em> melodiaa, tarkistat koko ajan, onko se vielä siellä – ja käynnistät kehän joka kerta uudelleen.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Siirry melodian tietosivulle →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artikkeli: Musiikillinen magnetismi →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artikkeli: Miksi virheeni palaavat yhä uudelleen? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Miksi duuri voi kuulostaa surulliselta?","subtitle":"Neljä sointua, kolme versiota. Miten tempo ja melodia muuttavat tunnelmaa?","tag":"Duuri ja tunne","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kuuntelukoe</span>
        <h2>Jälleennäkeminen vai hyvästit?</h2>
        <p class="article-lead">Kaksi ihmistä vilkuttaa toisilleen rautatieasemalla. Saapuuko juna vai lähteekö se? Kuuntele molemmat versiot. Kumpi sopii mielestäsi kumpaankin tilanteeseen?</p>

        <div class="article-highlight-box">
          <h3>Mikä muuttuu toisella kerralla?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Reipas</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Hidas</button>
          </div>
        </div>

        <p>Molemmissa versioissa ovat <strong>C-duuri, F-duuri, G-duuri ja taas C-duuri</strong>. Ylimmät sävelet nousevat täsmälleen samalla tavalla. B:ssä jokaista uutta sointua saa kuitenkin odottaa kaksi ja puoli kertaa kauemmin. Laula ylimpiä säveliä mukana. Tunnetko kolmannella soinnulla, miten odotat viimeistä säveltä?</p>

        <h3>Mitä ”duuri” kertoo?</h3>
        <p>Soita C, E ja G yhtä aikaa, niin kuulet C-duurikolmisoinnun. E on suuren terssin C:n yläpuolella. Siitä tunnistat tämän kolmisoinnun duuriksi. Se, tuntuuko musiikki iloiselta, rauhalliselta vai haikealta, riippuu myös siitä, <strong>miten sävelet liikkuvat</strong>.</p>

        <div class="article-highlight-box">
          <h3>Seuraa nyt ylintä säveltä</h3>
          <p>Vertaa B:tä ja C:tä. Molemmat ovat yhtä hitaita. Hyräile ensin toista linjaa, sitten toista.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Nouseva</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Laskeva</button>
          </div>
        </div>

        <p>B:ssä ylin linja nousee askel askeleelta toonikaan <strong>(G – A – H – C)</strong>. C:ssä se laskee <strong>(C – A – G – E)</strong>. Kaikki muut äänet pysyvät samoina. Laskeva linja voi kuulostaa huokaukselta. Ehkä kuulet siinä jopa helpotusta.</p>
        <p>Kokeile omalla äänelläsi. Sano ”Nähdään pian” kahdesti, ensin nopeasti nousevalla äänellä, sitten hitaasti laskevalla. Toisella kerralla hyvästeistä voi kuulua hiven surua. Samoja tuttuja puheen kaaria voimme kuulla myös melodiassa.</p>
        <h3>Takaisin asemalle</h3>
        <p>Soita C vielä kerran ja kuvittele, miten joku viimein astuu junasta. Kuuntele sitten täsmälleen sama versio ja kuvittele, että juna lähtee. Tuntuuko se erilaiselta? Myös tarina mielessäsi muovaa sitä, mitä tunnet.</p>
        <p><strong>Kun seuraavan kerran kuulet kappaleen,</strong> kuvaile ensin sen tunnelma. Kiinnitä sitten huomiota tempoon ja laula melodiaa mukana. Tarkista vasta sen jälkeen, onko loppusointu duuria vai mollia. Näin erotat kysymykset toisistaan, vaikka hyvästit olisivat duurissa.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Sävel, jota ei ole","subtitle":"Mitä kuulet, kun Lauschebär ottaa pois alimman äänen?","tag":"Psykoakustiikka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Pystytkö hyräilemään yhä samaa säveltä?</h2>
        <p class="article-lead">Lauschebär on sekoittanut viisi puhdasta siniääntä yhdeksi soinniksi. Toisella kerralla siitä puuttuu matalin. Kuuntele kohtuullisella voimakkuudella. Kokeile halutessasi kuulokkeilla.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Kuuntele ensin, hyräile sitten</h3>
          <p>Soita ääni 1 ja hyräile säveltä, joka jää korvaasi. Soita nyt ääni 2. Pitääkö sinun hyräillä korkeampaa säveltä?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Ääni 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Ääni 2</button>
          </div>
        </div>

        <p>Toinen ääni voi tuntua ohuemmalta tai kirkkaammalta, ja silti voit jatkaa hyräilyä samalta korkeudelta. Silloin kuulet ennen kaikkea <strong>sointivärin</strong> muuttuvan. Jos kuulet erillisiä korkeita säveliä, tee vertailu uudelleen kuunneltuasi ensin matalan sävelen yksinään.</p>

        <h3>Mikä sävel puuttuu?</h3>
        <p>Äänen 1 matalin sävel värähtelee 220 kertaa sekunnissa. Se on <strong>perusääni</strong>, A taajuudella 220 Hz. Sen yläpuolella on neljä <strong>yläsäveltä</strong> taajuuksilla 440, 660, 880 ja 1 100 Hz. Äänessä 2 Lauschebär soittaa vain nämä neljä.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Pura ääni 2 osiin</h3>
          <p>Kuuntele ensin puuttuva sävel. Huomaa sitten, miten korkeita neljä yläsäveltä ovat yksitellen. Löydätkö matalan A:n taas, kun kaikki neljä soivat yhdessä?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz yksin</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Yläsävelet yksitellen</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Yläsävelet yhdessä</button>
          </div>
        </div>

        <h3>Mistä matala A tulee?</h3>
        <p>Kuvittele neljä pyörää, joiden jokaisen kehällä on punainen piste. Aluksi kaikki pisteet ovat ylhäällä. Kun ensimmäinen pyörä on pyörähtänyt kahdesti, muut ovat pyörähtäneet tasan kolme, neljä ja viisi kertaa. Nyt kaikki pisteet ovat taas ylhäällä.</p>
        <p>Neljä yläsäveltä värähtelevät kaksi, kolme, neljä ja viisi kertaa niin nopeasti kuin puuttuva perusääni. Niiden yhteinen kuvio toistuu <strong>220 kertaa sekunnissa</strong>. Korvasi voi kuulla siitä sävelkorkeuden 220 Hz, vaikka sovellus ei soita sillä taajuudella lainkaan siniääntä. Tämä on nimeltään <strong>puuttuva perusääni</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Pysyykö A tälläkin kertaa matalana?</h3>
          <p>Vertaa ääntä 2 ääneen 3. Matalin soitettu sävel on yhä 440 Hz. Pylväiden alla olevat luvut ovat taajuuksia hertseinä. Katkoviivat merkitsevät puuttuvia säveliä.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Ääni 2 · Neljä yläsäveltä
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Ääni 3 · Vain 440 ja 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Kun otat pois 660 ja 1 100 Hz, jäljellä on enää kaksi pyörää. Kun toinen on pyörähtänyt kerran, toinen on pyörähtänyt kahdesti. Molemmat pisteet ovat taas ylhäällä jo puolessa ajassa. Kuvio toistuu nyt 440 kertaa sekunnissa. Jos kuulit äsken matalan A:n, voit nyt kuulla sävelen hyppäävän <strong>oktaavin ylemmäs</strong>.</p>
        <h3>Bassoa puhelimen kaiuttimesta</h3>
        <p>Olet ehkä huomannut tämän pienellä kaiuttimella. Se tuskin toistaa bassolinjan matalimpia säveliä, ja silti voit hyräillä mukana. Yläsävelet kertovat usein, mihin basso on menossa.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Miksi en tunnista intervalleja lauluista?","subtitle":"Etsi suuri terssi melodiasta ja laula puuttuva sävel.","tag":"Intervallit lauluissa","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Missä hyppy on?</h2>
        <p class="article-lead">Kaksi säveltä, hetki miettimistä, ja tiedät vastauksen. Kappaleessa melodia on jo kolme säveltä edellä, kun vielä mietit. Kokeile muutamaa tapaa löytää kohta uudelleen.</p>

        <div class="article-highlight-box">
          <h3>Ensin yksin, sitten fraasissa</h3>
          <p>Kuuntele huilun kaksi säveltä ja hyräile ne perässä. C:stä ylös E:hen on neljä puolisävelaskelta, <strong>suuri terssi</strong>. Soita nyt melodia pianon kanssa. Nosta sormi, kun kuulet huilun tekevän saman hypyn.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C ja E yksin</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Huilu ja piano</button>
          </div>
        </div>

        <h3>Mikä siitä tekee vaikeampaa?</h3>
        <p>Harjoituksessa tiedät jo, mitä kahta säveltä vertaat. Kappaleessa sinun täytyy ensin <strong>seurata yhtä ääntä</strong> ja <strong>poimia siitä kaksi peräkkäistä säveltä</strong>. Jos siirryt pianon matalasta sävelestä huiluun, kuulet aivan toisen intervallin.</p>
        <p>Myös rytmi vaikuttaa. Ensimmäisessä esimerkissä ehdit hyräillä C:n. Melodiassa E tulee vain neljännessekunnin C:n jälkeen. Pitkä E erottuu paljon selvemmin. Siitä saat lähtökohdan.</p>

        <div class="article-highlight-box">
          <h3>Palaa pitkästä sävelestä yksi taaksepäin</h3>
          <p>Kuuntele huilu ilman pianoa. Laula mukana keskellä olevaa pitkää E:tä. Kuuntele uudelleen ja lisää sitä juuri edeltävä lyhyt sävel.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Huilu yksin</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Huilu soittaa E – D – <strong>C – E</strong> – F – D – C. Kolmas ja neljäs sävel muodostavat etsimäsi suuren terssin.</p>
        </div>

        <h3>Kuuletko jo seuraavan sävelen?</h3>
        <p>Tällä kertaa huilu pysähtyy C:hen. Kuvittele seuraava sävel ja laula se sitten tavulla ”la”. Soita koko fraasi ja laula mukana pianon päällä.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ C:hen asti</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Tarkista pianon kanssa</button>
        </div>

        <h3>Miten tuttu kappale voi auttaa?</h3>
        <p>Tutun kappaleen alku voi auttaa nimeämään terssin. Ehkä tunnistat hypyn kuitenkin vain silloin, kun myös rytmi ja seuraavat sävelet sopivat kappaleeseen. Kokeile laulaa vain hypyn kaksi säveltä. Pysähdy toisen jälkeen. Laula pari ensin nopeasti, sitten hitaasti ja lopuksi toisesta aloitussävelestä.</p>

        <div class="article-highlight-box">
          <h3>Kuuntelukoe uudesta aloitussävelestä</h3>
          <p>Molemmat melodiat alkavat sävelillä G ja F. Kuuntele hyppyä <strong>toisesta sävelestä kolmanteen</strong>. Kummassa melodiassa huilu nousee F:stä suuren terssin?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Kuuntelukokeen ratkaisu</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> F:stä A:han on neljä puolisävelaskelta, aivan kuten C:stä E:hen. Melodiassa A huilu kulkee F:stä As:ään eli vain kolme puolisävelaskelta ylös. Se on pieni terssi. Laula F molemmissa esimerkeissä ja huomaa, kuinka paljon sinun täytyy sen jälkeen nousta.</p>
            </div>
          </details>
        </div>

        <h3>Kokeile seuraavassa kappaleessa</h3>
        <p>Etsi kertosäkeestä pitkä sävel. Palaa muutama sekunti taaksepäin. Laula vain sitä edeltävä sävel ja sitten itse pitkä sävel. Toista molemmat tavulla ”la” ilman sanoja. Teit juuri kappaleesta oman intervalliharjoituksen.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Missä ykkönen on?","subtitle":"Hyppää grooveen keskellä tahtia ja etsi ykkönen.","tag":"Perussyke ja tahti","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Jalkasi käy jo. Milloin sanot ”yksi”?</h2>
        <p class="article-lead">Avaat radion. Bändi soittaa jo, ja muutamassa sekunnissa jalkasi käy mukana. Yritä nyt sanoa ”yksi” juuri oikealla hetkellä. Mistä tiedät, milloin uusi tahti alkaa?</p>
        <div class="article-highlight-box">
          <h3>Hyppää mukaan kesken tahdin</h3>
          <p>Naputa jalalla hi-hatin kirkkaiden, tasaisten lyöntien mukana. Pidä jalka käynnissä ja taputa kädellä vain siihen, missä ykkönen mielestäsi on. Kätesi pitäisi taputtaa kerran neljää jalan naputusta kohti.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Soita</span></button>
          <p>Alkaako katkelma ykköseltä, kakkoselta, kolmoselta vai neloselta? Kuuntele halutessasi uudelleen, ennen kuin tarkistat vastauksen.</p>
        </div>

        <h3>Mitä kukin soitin kertoo</h3>
        <p><strong>Hi-hat</strong> antaa tässä perussykkeen. Sen lyönnit tulevat tasaisin välein. <strong>4/4-tahtilajissa</strong> iskut ryhmitellään neljän ryhmiin. Jokaisen ryhmän ensimmäinen isku on tahdin alku eli ykkönen.</p>
        <p><strong>Virveli</strong> kuulostaa terävältä kädentaputukselta. Tässä groovessa se osuu kakkoselle ja neloselle. Sano jokaisella taputuksella vuorotellen ”kaksi” ja ”neljä”. Vaikka vaihtaisit ne keskenään, ne sopisivat yhä virveliin.</p>
        <p>Kuuntele nyt matalaa <strong>basaria</strong>. Siinä vuorottelevat yksi lyönti ja kaksi lyöntiä tiheästi peräkkäin. Kumpi niistä osuu yhteen pianon kanssa?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tarkista groove A ja laske mukana</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tulet mukaan <strong>kakkosella</strong>. Laske ”kaksi – kolme ja – neljä – <strong>yksi</strong>”. Toinen matala lyönti osuu ”ja”-kohtaan. Pidä jalka tasaisena. Vasta neljännellä jalan naputuksella kuulet pianon yhdessä yksittäisen basarilyönnin kanssa.</p>
            <p>Kirkas puinen naksahdus merkitsee nyt jokaisen ykkösen. Numerot näyttävät, missä kohdassa tahtia olet.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Laske groovea A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Soita</span></button>
          </div>
        </details>

        <h3>Täytyykö ykkösen olla kovin isku?</h3>
        <p>Ei. Ykkönen on paikka tahdissa. Bändi voi soittaa sen hiljaa tai jättää siihen vaikka tauon. Laske ääneen ”yksi, kaksi, kolme, neljä”. Ajattele seuraavalla kerralla ”yksi” hiljaa mielessäsi ja jatka ääneen kohdasta ”kaksi”. Jalkasi pitää puuttuvan iskun paikan.</p>

        <div class="article-highlight-box">
          <h3>Kokeile ilman basaria ykkösellä</h3>
          <p>Toinen katkelma alkaa eri kohdasta. Basari soittaa nyt vain kaksoislyönnin. Taputa taas kädellä ykköselle. Miltä iskulta katkelma alkaa?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Soita</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tarkista groove B ja laske mukana</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Kaksoislyönti paljastaa <strong>kolmosen</strong>. Laske ”kolme ja – neljä – <strong>yksi</strong>”. Piano tulee mukaan kolmannella jalan naputuksella. Siitä alkaa uusi tahti, vaikka basari on hiljaa.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Laske groovea B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Soita</span></button>
          </div>
        </details>

        <h3>Kokeile seuraavassa kappaleessa</h3>
        <p>Naputa ensin laskematta. Etsi kohta, jossa bassokuvio alkaa alusta tai sointu vaihtuu. Kokeile laskea siitä yhdestä alkaen ja jatka muutama tahti. Sopiiko se vielä seuraavallakin kierroksella? Jos kuulet vain tasaisen sykkeen, monta laskutapaa voi sopia. Odota silloin toisen äänen mukaantuloa.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Miten sävellajin kuulee?","subtitle":"Hyräile kotisävel ja erota duuri mollista","tag":"Sävellajin kuuleminen","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Miten sinä päättäisit melodian?</h2>
        <p class="article-lead">Huilu ja piano pysähtyvät juuri ennen loppua. Hyräile sävel, johon melodia mielestäsi kauniisti päättyisi. Kohta voit antaa sille nimen.</p>

        <div class="article-highlight-box">
          <h3>Etsi sävelesi</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia ilman loppua</button>
          </div>
          <p>Hyräile edelleen ja soita nämä sävelet yksitellen. Mikä niistä on sama kuin omasi? Oktaavia korkeampi tai matalampikin käy.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Mikä sävel tuntuu kodilta?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Huilu pysähtyy E:hen. Jäitkö hyräilemään tätä E:tä? Laskeudu kokeeksi kokosävelaskel <strong>D:hen</strong>. Kuuntele, miten pianon jännite purkautuu, kun saavut perille. D on tämän sävellajin <strong>toonika</strong> eli kotisävel.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Tarkista loppu</button>
            </div>
          </details>
        </div>

        <h3>Duuri vai molli?</h3>
        <p>Hyräile samaa kotisäveltä molempien loppujen päällä. Huilu päätyy kummallakin kerralla D:hen. Kuuntele loppusoinnun korkeinta pianosäveltä.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-duuri</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-molli</button>
        </div>
        <p>Fis soi heti alussa. <strong>D-duuriloppu</strong> tuo sen takaisin. Toisessa lopussa vain tämä Fis laskee puolisävelaskelen F:ään. D:n yläpuolella olevasta suuresta terssistä tulee pieni terssi. Loppusoinnun väri muuttuu, mutta hyräilemäsi sävel pysyy samana.</p>

        <div class="article-highlight-box">
          <h3>Kokeile uudelleen ilman vihjeitä</h3>
          <p>Huilu alkaa E:stä. Mihin haluaisit lopuksi päätyä? Hyräile loppusäveltäsi ja etsi se soittimelta. Kuuntele uudelleen pianon ensimmäinen sointu. Kuulostaako se duurilta vai mollilta?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Toinen melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Paljasta sävellaji</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Nouse Gis:stä, viimeisestä huilulla kuulemastasi sävelestä, puolisävelaskel <strong>A:han</strong>. Piano palaa alkusointuunsa. A, C ja E muodostavat <strong>a-mollin</strong>. A-duuria varten nostaisit C:n Cis:iin.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Hyräile mukana A:ta</button>
            </div>
          </details>
        </div>

        <h3>Kokeile kappaleella</h3>
        <p>Pysäytä kertosäe juuri ennen säkeen loppua. Hyräile sävel, johon päättäisit säkeen. Etsi se pianolta kosketin kerrallaan. Absoluuttista sävelkorvaa et tarvitse. Rakenna tälle sävelelle duuri- ja mollikolmisointu ja vertaa kumpaakin kohtaan, jossa kertosäe tulee lepoon.</p>
        <p>Kokeile toista kohtaa kappaleessa. Melodia voi päättyä myös terssiin tai kvinttiin. Edes luettelo kaikista sävelistä ei aina ratkaise asiaa. C-duurissa ja luonnollisessa a-mollissa on samat seitsemän säveltä. Ratkaisevaa on, haluatko palata yhä uudelleen C:hen vai A:han.</p>
        <p>Tuntuvatko molemmat mahdollisilta? Jotkin sointukierrot jättävät kysymyksen avoimeksi. Ja jos säkeistössä ja kertosäkeessä eri sävel tuntuu kodilta, sävellaji on ehkä vaihtunut.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Miksi kuulen vain melodian?","subtitle":"Poimi basso, rummut ja piano, kun koko bändi soittaa.","tag":"Kohdennettu kuuntelu","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Mitä hyräilet perässä?</h2>
        <p class="article-lead">Anna bändin soittaa kerran. Kun se hiljenee, hyräile tai taputa ensimmäinen asia, joka jäi korvaasi.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Koko bändi</span><span class="demo-action">Soita</span></button>
        <p>Olivatko ne neljä korkeaa säveltä, jotka laskivat joka kerta? Silloin seurasit jousia. Ehkä korvaasi tarttuivat sen sijaan pianon nopeat sävelet tai basarin kumahdus.</p>

        <h3>Yksi ääni monen joukossa</h3>
        <p>Kuvittele istuvasi täydessä pöydässä ystävien kanssa. Kaikki puhuvat yhtä aikaa. Sitten kuulet nimesi, ja yhtäkkiä pystyt seuraamaan keskustelua pöydän toisessa päässä.</p>
        <p>Myös musiikissa voit siirtää huomiotasi. Kun sävelillä on sama sointiväri ja ne pysyvät samalla korkeudella tai liikkuvat pienin askelin, ne on helppo kuulla yhtenä linjana. Kun alat laulaa mielessäsi mukana, pysyt yleensä siinä.</p>
        <p>Miten siis löydät basson? Anna korvallesi jotain tunnistettavaa. Lauschebär pyytää muuta bändiä pitämään hetken taukoa.</p>

        <div class="article-highlight-box">
          <h3>Ensin yksin, sitten yhdessä</h3>
          <p>Valitse soitin. Kahden tahdin jälkeen se alkaa alusta ja muut tulevat mukaan. Pysy omassa äänessäsi. Kuulokkeilla basson voi kuulla paremmin kuin puhelimen kaiuttimesta.</p>
          <p><strong>Basso</strong> · Hyräile mukana neljää matalaa säveltä. Mihin suuntaan viimeinen sävel hyppää?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basso, sitten bändi</span><span class="demo-action">Soita</span></button>
          <p><strong>Rummut</strong> · Taputa polvea matalalla kumahduksella ja lyö kädet yhteen kirkkaammalla lyönnillä. Pystytkö jatkamaan vuorottelua, kun bändi tulee mukaan?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Rummut, sitten bändi</span><span class="demo-action">Soita</span></button>
          <p><strong>Piano</strong> · Kävelytä sormiasi pöydällä neljän ensimmäisen sävelen tahdissa. Kuuletko, miten seuraava ryhmä alkaa taas matalammalta?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, sitten bändi</span><span class="demo-action">Soita</span></button>
        </div>

        <h3>Nyt ilman etumatkaa</h3>
        <p>Tässä on sama miksaus kuin alussa. Seuraa bassoa koko ajan. Liikkuvatko basso ja jouset viimeisellä sävelellään samaan suuntaan?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Kuuntele bändi uudelleen</span><span class="demo-action">Soita</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vertaa kahta viimeistä säveltä</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Basso hyppää <strong>ylös</strong>. Hetkeä myöhemmin jouset ottavat vielä askelen <strong>alas</strong>. Soita katkelma kahdesti ja piirrä liikkeet kädelläsi ilmaan, yksi kerrallaan.</p>
          </div>
        </details>

        <h3>Kokeile lempikappaleellasi</h3>
        <p>Valitse kertosäe, jonka osaat laulaa mukana. Kuuntele kerran ja taputa vain basson rytmi. Laula toisella kerralla mukana. Missä basso tekee jotain kiinnostavaa sillä aikaa, kun pidät pitkää säveltä?</p>
        <p>Myös suunta voi auttaa erottamaan soittimen. Harjoituksessa <strong>Äänikuva ja panorointi</strong> kuuntelet kuulokkeilla, missä kohdassa vasemman ja oikean välissä soitin on.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Asteikko, joka ei lopu koskaan","subtitle":"Kuuntele Shepardin asteikko ja selvitä, miten kolme ääntä rakentaa loputtomat portaat.","tag":"Kuuloharha","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Kuinka korkealle asteikko nousee?</h2>
        <p class="article-lead">Lauschebär on rakentanut portaat äänestä. Sulje silmäsi ja liikuta kättäsi vähän jokaisella askelmalla. Missä kätesi on, kun viimeinen ääni vaimenee?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Portaat äänestä</span><span class="demo-action">Soita</span></button>
        <p>Kuinka paljon korkeammalta viimeinen ääni kuulostaa kuin ensimmäinen? Arvaa. Pienen askelen, oktaavin vai jopa monta oktaavia?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Vain ensimmäinen ja viimeinen ääni</span><span class="demo-action">Soita</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Kuinka pitkälle pääsit?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Olet palannut lähtöpisteeseen. Kahdentoista puolisävelaskelen jälkeen kuulet täsmälleen saman äänen kuin alussa. Tässä esimerkissä kiersit kierroksen kolmesti. Jos kätesi on korkealla ilmassa, harha onnistui.</p>
          </div>
        </details>

        <h3>Kuka jatkaa seuraavaksi?</h3>
        <p>Kuvittele kolme ihmistä laulamassa samaa melodiaa. Yksi laulaa matalalta, toinen oktaavin ylempää ja kolmas vielä oktaavin sitäkin ylempää. Kaikki kolme nousevat yhdessä, puolisävelaskel kerrallaan.</p>
        <p>Nyt korkein ääni hiljenee hiljenemistään. Samaan aikaan alhaalla alkaa kuulua selvemmin hiljainen matala ääni. Voit seurata nousua, vaikka sointi kokonaisuutena pysyy samalla alueella. Tämä harha on nimeltään <strong>Shepardin asteikko</strong>.</p>

        <div class="article-highlight-box">
          <h3>Kuuntele kolme kerrosta</h3>
          <p>Lauschebär käyttää ääninä puhtaita siniääniä. Jokainen pylväs vastaa yhtä kierroksen ääntä. Sen korkeus näyttää, kuinka voimakkaana kerros on mukana. Aloita ylhäältä.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Korkea kerros</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Soita</span></button>
          <p>Sävelet nousevat ja vaimenevat melkein huomaamatta. Missä kohdassa kadotat ne?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Matala kerros</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Soita</span></button>
          <p>Tämä alkaa hiljaisuudesta. Kuuletko, miten matalat sävelet nousevat vähitellen esiin?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Keskimmäinen kerros</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Soita</span></button>
          <p>Tämä ääni on voimakkaimmillaan puolivälissä. Se yhdistää kaksi muuta.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Yksi kierros yhdessä</span><span class="demo-action">Soita</span></button>
          <p>Lopussa matala ääni on samalla sävelkorkeudella ja yhtä voimakas kuin keskimmäinen ääni alussa. Keskimmäinen on siirtynyt korkean paikalle. Nyt seuraava kierros voi alkaa.</p>
        </div>

        <h3>Pääseekö myös alaspäin?</h3>
        <p>Käännä portaat ympäri. Kumman pään täytyy nyt häipyä, jotta lasku voi jatkua?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Portaat alas</span><span class="demo-action">Soita</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Tarkista suunta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tällä kertaa matalin ääni häipyy. Ylhäällä tulee mukaan uusi. Jos kuulet vaihdon, kuuntele seuraavalla kerralla vain peräkkäisten äänten välistä etäisyyttä.</p>
          </div>
        </details>

        <h3>Kun seuraavan kerran kuuntelet musiikkia</h3>
        <p>Kiinnitä huomiota bassoon, kun musiikki seuraavan kerran nousee pitkään kohti kertosäettä. Nouseeko basso melodian mukana, pysyykö se yhdellä sävelellä vai alkaako se matkan varrella uudelleen alempaa? Soita kohta kahdesti ja seuraa joka kerta eri ääntä.</p>
        <p>Taajuusharjoituksissa voit harjoitella matalan, keskimmäisen ja korkean alueen erottamista yksittäisillä siniäänillä.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Miksi kuulen sävelen, mutta en osu siihen laulaessani?","subtitle":"Pidä sävel mielessäsi ja hyräile se perässä ilman mikrofonia","tag":"Säveleen osuminen","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Kuuntelukoe</span>
        <h2>Kuuletko sävelen vielä, kun se on hiljaa?</h2>
        <p class="article-lead">Valitse sävel, jota on mukava hyräillä. Anna sen vaimeta. Soita se vielä kerran mielessäsi ja hyräile sitten ”mmm”. Mikrofonia et tarvitse tähän kokeeseen.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Matala sävel</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Keskimmäinen sävel</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Korkea sävel</button>
        </div>
        <p>Hyräile edelleen ja napauta samaa painiketta uudelleen. Onko äänesi sävelen ylä- vai alapuolella vai täsmälleen kohdalla? Jos et ole varma, liu’u hyräillen hieman ylöspäin. Jos etäisyys kasvaa, kokeile alaspäin.</p>

        <div class="article-highlight-box">
          <h3>Onko toinen sävel korkeampi vai matalampi?</h3>
          <p>Kuuntele molemmat sävelparit ja päätä, mihin suuntaan kumpikin menee. Kuuntele nyt vain. Soita parit sitten uudelleen ja hyräile perässä vain toinen sävel.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Sävelpari A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Sävelpari B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Mihin parit päätyvät?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Pari <strong>A</strong> menee ylös, pari <strong>B</strong> alas. Molemmat päätyvät samaan säveleen. Hyräile A:n toista säveltä samalla, kun soitat B:n. Ensimmäinen sävel on silloin äänesi yläpuolella. Jos olet pysynyt korkeudella, toinen osuu siihen.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Tarkista kohdesävel</button>
            </div>
          </details>
        </div>

        <h3>Miksi kuulet sen ennen kuin osaat laulaa sen?</h3>
        <p>Vastaukseen ”korkeampi” riittää, että <strong>vertaat</strong> säveliä. Perässä laulamiseen sinun täytyy lisäksi <strong>kuvitella</strong> sävelkorkeus hiljaisuudessa. Sitten äänesi pitää <strong>aloittaa</strong> suoraan siitä, heti ensimmäisestä ”mmm”:stä. Voit kuulla heti, että aloitit liian matalalta, ja silti sävelen löytäminen vie vielä hetken.</p>
        <p>Kokeile uudelleen. Hyräile tällä kertaa jo silloin, kun sävelesi vielä soi. Lopeta hyräily hetkeksi ja jatka sitten hiljaisuudessa. Kun se tuntuu helpolta, odota yksi hengenveto pidempään ennen kuin aloitat.</p>

        <h3>Vähän ylävireessä vai kokonainen oktaavi?</h3>
        <p>Molemmat esimerkit alkavat äskeisestä matalasta sävelestä. Kuinka paljon sinun pitäisi kummassakin siirtää ääntäsi ylöspäin?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Pieni ero</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Oktaavi</button>
        </div>
        <p>Ensimmäisessä esimerkissä toinen sävel on alle puolisävelaskelen korkeampi. Pieni korjaus riittää. Toisessa molemmat sävelet ovat <strong>D</strong>. Korkeampi D värähtelee kaksi kertaa niin nopeasti. Sävelet sulautuvat niin hyvin yhteen, että saatat aluksi laulaa huomaamattasi koko oktaavin korkeammalta.</p>
        <p>Jos matala D on sinulle liian matala, valitse tavoitteeksi korkea D. Nyt voit kuunnella pieniä korjauksia ylös tai alas alueella, joka tuntuu mukavalta.</p>

        <h3>Mukaan kertosäkeeseen</h3>
        <p>Soita tutun kertosäkeen alku ja pysäytä heti ensimmäisen sävelen jälkeen. Palaa muutama sekunti taaksepäin. Hyräile sävel hiljaa ennen kuin laulu alkaa. Mihin osut, kun yrität uudelleen ja laulat ensimmäisen sanan suoraan?</p>
        <p>Jos haluat palautetta mikrofonin kautta, kokeile harjoitusta <strong>Laula sävelasteita</strong>.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Kodály-menetelmä","subtitle":"Laululla, tavuilla ja käsimerkeillä kohti sisäistä kuulemista","tag":"Menetelmä","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Musiikkipedagogiikka &amp; säveltapailu</span>
        <h2>Musiikki kuuluu kaikille – alkaen omasta äänestä</h2>
        <p class="article-lead">
          <em>”Musiikki kuuluu kaikille”</em> – tämä ajatus ohjasi unkarilaisen säveltäjän ja musiikkipedagogin <strong>Zoltán Kodályn</strong> (1882–1967) elämäntyötä. Soittimen tai kuivien teoriasääntöjen sijaan hänen menetelmänsä alkaa soittimesta, joka jokaisella on jo mukanaan: <strong>ihmisäänestä</strong>. Ensin lauletaan ja kuunnellaan, sitten nimetään ja luetaan – näin <strong>sisäinen kuuleminen</strong> kasvaa.
        </p>

        <div class="article-highlight-box">
          <h3>Kuuntelukoe: So–Mi-huudosta koko asteikkoon</h3>
          <p>
            Kodály ei aloita kaikista kahdestatoista puolisävelaskeleesta. Lähtökohtana on maailman lastenlaulujen luonnollisin intervalli: laskeva pieni terssi <strong>So–Mi</strong> (Lauscherin harjoituksissa nimeltään <strong>Sol–Mi</strong>), kuin leikkisä <em>”kukkuu!”</em>-huuto. Seuraavaksi mukaan tulee <strong>La</strong>, sitten <strong>Do</strong> ja <strong>Re</strong> – ja näin syntyy puolisävelaskeleeton <strong>pentatoninen asteikko</strong>. Vasta kun nämä viisi säveltä sujuvat vaivattomasti, <strong>Fa</strong> ja <strong>Ti</strong> tuovat mukanaan puolisävelaskeleen jännitteen.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (pieni terssi)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatoniikka (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Fa &amp; Ti mukana (duuriasteikko)</button>
          </div>
          <p>
            Hyraile ensin <strong>So–Mi</strong> hiljaa perässä. Kuuntele sitten, kuinka avoimelta ja levolliselta pentatoninen asteikko tuntuu – ja miten <strong>Fa</strong> ja <strong>Ti</strong> neljännessä esimerkissä tuovat yhtäkkiä voimakkaan vedon kohti Mi:tä ja Do:ta.
          </p>
        </div>

        <h3>Neljä toisiaan vahvistavaa työkalua</h3>
        <p>
          Kodály ei keksinyt menetelmänsä jokaista osaa tyhjästä. Yhdessä unkarilaisten opettajien ja kollegojen kanssa hän kokosi hyväksi havaittuja ideoita eri puolilta Eurooppaa ja punoi niistä yhtenäisen polun ensimmäisistä lauluista sujuvaan prima vista -lauluun.
        </p>

        <h3>1. Liikkuvan do:n solmisaatio (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Juuret ulottuvat <em>Guido Arezzolaiseen</em> ja englantilaiseen <em>Tonic Sol-fa</em> -järjestelmään (Sarah Glover ja John Curwen): liikkuvassa solmisaatiossa <strong>Do</strong> on aina duurisävellajin perussävel – olipa kappale C-duurissa, F-duurissa tai Es-duurissa. Korvasi oppii jokaisen sävelen <strong>roolin</strong> sävellajissa yksittäisten sävelnimien sijaan.
        </p>
        <div class="article-highlight-box">
          <h4>Kuunteluvertailu: Eri sävellaji, samat tavut</h4>
          <p>
            Molemmat esimerkit soittavat täsmälleen saman aiheen <strong>Do–Mi–So–La–So–Mi–Do</strong> – ensin niin että Do on C, ja sitten niin että Do on F. Keskity sävelasteiden tuntuun nuottinimien sijaan:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Aihe C-duurissa (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Aihe F-duurissa (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Entä molli?</strong> Unkarilaisessa Kodály-opetuksessa rinnakkaismolli alkaa sävelestä <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), jolloin tavut pysyvät samoina rinnakkaisten duurin ja mollin välillä. Lauscherissa suomen-, saksan- ja englanninkielinen solmisaatio käyttää oletuksena <strong>Do-pohjaista mollia</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em>, joissa ♭3, ♭6, ♭7), kun taas unkari, japani ja korea käyttävät <strong>La-pohjaista mollia</strong>. Molemmat tavat harjoittavat samaa funktionaalista sävelkorvaa.
        </p>

        <h3>2. Curwenin käsimerkit</h3>
        <p>
          John Curwenin 1800-luvulla kehittämät ja Kodály-opetuksen maailmanlaajuisesti tunnetuksi tekemät käsimerkit yhdistävät jokaisen tavun omaan muotoonsa sopivalla korkeudella kehon edessä. Melodian jännitteen voi kirjaimellisesti nähdä ja tuntea: <strong>Fa</strong>-merkissä peukalo osoittaa alaspäin kohti Mi:tä, kun taas <strong>Ti</strong>-merkissä etusormi osoittaa ylöspäin kohti korkeaa Do:ta.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Suljettu nyrkki vyötärön korkeudella – rauhallinen ankkuri</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Suora käsi viistosti ylöspäin – kevyt nousu</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Vaakasuora suora käsi – lämmin ja vakaa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Peukalo osoittaa alas – selkeä veto kohti Mi:tä</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Kämmen kehoon päin – avoin ja kirkas</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Pehmeästi kaareva käsi – lempeä ja leijuva</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Etusormi osoittaa ylös – johtaa korkeaan Do:hon</span>
          </div>
        </div>

        <h3>3. Rytmitavut (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Aimé Paris’n ja Émile Chevén ranskalaisesta järjestelmästä muokatut rytmitavut antavat puhua rytmejä ääneen ennen murtolukulaskuja. Jokaisella kestolla on oma puhetuntunsa – unkarilaisissa luokkahuoneissa neljäsosanuotti sanotaan <em>tá</em>, puolinuottia jatketaan (<em>ta-a</em>) ja tauko koetaan hiljaisella <em>sh</em>-äänteellä tai avaamalla kädet.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Neljäsosanuotti (1 isku)</strong>
              <span>Yksi tasainen askel suoraan sykkeelle.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (neljäsosa)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Kaksi kahdeksasosanuottia (2 iskulla)</strong>
              <span>Kaksi napakkaa, tasaista tavua yhden iskun sisällä.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (kahdeksasosat)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Neljä kuudestoistaosanuottia (4 iskulla)</strong>
              <span>Neljä nopeaa, tasaista tavua yhden perusiskun aikana.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (kuudestoistaosat)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Yhdistetty kuvio: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sano tavut ääneen kahdesti tasaisen sykkeen päälle.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Soita kuvio</button>
          </div>
        </div>

        <h3>4. Ensin kokemus, sitten nuottikirjoitus</h3>
        <p>
          Kodály-pedagogiikan ytimessä on kolmivaiheinen eteneminen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Valmistelu:</strong> Laulat, taputat ja kuuntelet uuden musiikillisen ilmiön yksinkertaisissa lauluissa kauan ennen sen nimeämistä.</li>
          <li><strong>Tiedostaminen:</strong> Kun korvasi jo tuntee soinnin, se saa nimensä, käsimerkkinsä ja kirjoitetun merkkinsä.</li>
          <li><strong>Harjoittelu:</strong> Tunnistat, luet ja laulat kuvion uusissa melodioissa – aluksi usein <strong>sauvanotaatiolla</strong> (rytmin nuotinvarret ja niiden alla vain tavujen alkukirjaimet <code>d r m s l</code>) siltana täyteen viisiviivaiseen nuottiviivastoon.</li>
        </ul>

        <h3>Kansanlaulut ja tavoite: sisäinen kuuleminen</h3>
        <p>
          Yhdessä <strong>Béla Bartókin</strong> kanssa Kodály keräsi tuhansia kansanlauluja. Hän uskoi, että sukupolvien muovaamat yksinkertaiset melodiat muodostavat musiikillisen ”äidinkielen” – luonnollisimman perustan kuorolaululle, taidemusiikille ja moniäänisyydelle. Hänen säestyksettömät kaksiääniset lauluharjoituksensa kehittävät myös puhdasta, tarkkaavaista intonaatiota ilman pianon tukea.
        </p>
        <p>
          Jokainen askel palvelee yhtä tavoitetta: <strong>sisäistä kuulemista</strong>. Katsot kirjoitettua fraasia ja kuulet sen mielessäsi – ja kun kuulet musiikkia, sen sävelasteet ja rytmit piirtyvät heti näkyviin.
        </p>

        <h3>Näin hyödynnät Kodály-menetelmää Lauscherissa</h3>
        <ul class="article-steps-list">
          <li><strong>Solmisaatio &amp; Laula sävelasteita:</strong> Hyraile sävel hiljaa omalla tavullaan ennen vastauksen napauttamista.</li>
          <li><strong>Rytmipyörä Kodály-tavuilla:</strong> Avaa <strong>Rytmi ja tahtilajit</strong>, vaihda <strong>Rytmipyörä</strong> kohtaan <strong>Kodály</strong> ja puhu <em>Ta</em>, <em>Ti-ti</em> sekä kaikki yhdeksän kuviota tasaisen sykkeen mukana.</li>
          <li><strong>Laula lyhyet fraasit kokonaisuutena:</strong> Hahmota melodia- ja rytmiharjoituksissa pieni fraasi kokonaisuutena – laula tai taputa se mielessäsi ennen sävelten syöttämistä.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Avaa hakuteos Solmisaatio →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Avaa Rytmipyörä (Kodály-tavut) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_FI = {"2,1":"<strong>Oktaavi (2 : 1):</strong> Kahteen pitkään vihreään perusaaltoon mahtuu täsmälleen <strong>4 puolet lyhyempää oranssia aaltoa</strong>. 3. raidalla yhdistetty muoto toistuu samanlaisena jokaisen katkoviivan kohdalla – siksi oktaavi sulautuu lähes yhdeksi säveleksi.","3,2":"<strong>Puhdas kvintti (3 : 2):</strong> Kun perussävel tekee 2 pitkää vihreää aaltoa, ylempi sävel piirtää täsmälleen <strong>3 oranssia aaltoa</strong>. Ne lukittuvat taas yhteen joka 2. aallolla – vakaata, avointa ja voimakasta.","4,3":"<strong>Puhdas kvartti (4 : 3):</strong> 3 vihreää aaltoa vastaa tarkasti 4 oranssia, sitten koko kuvio alkaa taas samassa tahdissa.","5,4":"<strong>Suuri terssi (5 : 4):</strong> 4 vihreää aaltoa kohtaa 5 oranssia. 3. raita piirtää sulavan, vyöryvän aallon – duurisointujen lämpimän äänen.","6,5":"<strong>Pieni terssi (6 : 5):</strong> 5 vihreää aaltoa ja 6 oranssia – hieman tiiviimpi limitys kuin suuressa terssissä, ja siitä molli saa sielukkaan värinsä.","5,3":"<strong>Suuri seksti (5 : 3):</strong> Suhde 1,67 : 1 – pienen terssin käännös. Avara, laulava ja levollinen.","45,32":"<strong>Tritonus (45 : 32):</strong> Oranssin aallon huiput eivät suostu osumaan vihreään rytmiin – katso, miten 3. raidasta tulee piikikäs ja levoton!","16,15":"<strong>Pieni sekunti (16 : 15):</strong> Molemmat aallot liikkuvat lähes samalla nopeudella ja ajautuvat hitaasti samaan ja eri tahtiin – 3. raidalla näet siitä syntyvän sykkivän paksunemisen ja ohenemisen (huojunta)."};
const PHYSICS_OVERTONES_FI = [{"num":1,"note":"C2","ratio":"1× · Perusääni","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Oktaavi","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Kvintti","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2. okt.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · S. terssi","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Kvintti","freq":392.46,"special":false},{"num":7,"note":"~B4*","ratio":"7× · Luonnon-7","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3. okt.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Sekunti","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · S. terssi","freq":654.1,"special":false},{"num":11,"note":"~F5/Fis*","ratio":"11× · Alppitorven fa","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Kvintti","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_FI = {"cadence":{"tagClass":"tag-sage","tag":"Näin se toimii: Kadenssit","title":"Näin kadenssiharjoitus toimii","lead":"Et arvaile irrallisia sointuja, vaan kuulet kokonaisen neljän tahdin sointukulun yhteydessään – sekä <strong>duurissa</strong> että <strong>mollissa</strong> – ja tunnistat kysymysmerkin kohdalta puuttuvan harmonisen tehon. Lisäksi harjoittelet lopukkeita, modulaatioita, jazzin sointukulkuja ja diktaatteja.","sections":"\n      <h3>Puuttuvan soinnun löytäminen (duuri ja molli)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Duuri • Etsi viimeinen sointu</h5>\n          <p>Tahdit 1–3 näytetään, jotta duurisävellaji vakiintuu korvaasi. Kuuntele kaikki neljä tahtia ja valitse <strong>tahdin 4</strong> puuttuva sointu.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Duuri • Satunnainen tahti (1–4)</h5>\n          <p>Kysymysmerkki siirtyy arvaamatta tahdeissa 1–4. Vaikka juuri tahti 1 olisi piilossa, näkyviin jää aina toonika (<strong>I</strong>), josta korva saa kiinni.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Molli • Etsi viimeinen sointu</h5>\n          <p>Sama harjoitus aidoissa mollisävellajeissa (esim. <code>i–iv–V</code>): kuulet kolme johdattelevaa tahtia ja valitset <strong>tahdin 4</strong> puuttuvan sointuasteen.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Molli • Satunnainen tahti (1–4)</h5>\n          <p>Piilotettu tahti vaihtelee tahdeissa 1–4; vähintään yksi näkyvä mollitoonika (<strong>i</strong>) pysyy näytöllä kiintopisteenä.</p>\n        </div>\n      </div>\n\n      <h3>Vaikeustasot (duuri ja molli)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1 – Perusteet (I–V / i–V):</strong> Neljä tukipilaria: duurissa <code>I, IV, V, vi</code>, mollissa <code>i, iv, V, VI</code>.</li>\n        <li><strong>Taso 2 – Diatoninen (ii–vi / ii°–VII):</strong> Lisää sävellajin sointuja (duuriin tulevat <code>ii</code> ja <code>iii</code>, molliin <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Taso 3 – Laajennettu (V/V / N6):</strong> Lisää dominanttiseptimisoinnun (<code>V7</code>), välidominantin <code>V/V</code> ja mollissa napolilaisen soinnun <code>N6</code>.</li>\n        <li><strong>Taso 4 – Jazz ja tritonus (♭II7 / iiø7):</strong> Koko harmoninen paletti tritonuskorvaukseen <code>♭II7</code> ja mollin <code>ii–V</code>-kulkuun (<code>iiø7</code>) asti.</li>\n        <li><strong>Taso 5 – Käännökset (I⁶, I⁶₄–V, V⁶₅ …):</strong> Nimeä sointu <em>ja</em> sen asema: sekstisoinnut (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kvinttisekstisoinnut (<code>ii⁶₅</code>, <code>V⁶₅</code>) ja kadensoiva kvarttisekstisointu <code>I⁶₄</code> ennen dominanttia – neliäänisenä satsina, jossa bassolinja liikkuu (mollissa <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Lopukkeiden tunnistaminen</h3>\n      <p>Tässä tahdit 3 ja 4 ovat piilossa. Sinä päätät, <strong>miten fraasi loppuu</strong>. <strong>Kokolopuke</strong> (<code>V → I</code>, perillä), <strong>puolilopuke</strong> (<code>… → V</code>, avoin), <strong>harhalopuke</strong> (<code>V → vi</code> tai <code>V → VI</code>, yllätys) ja <strong>plagaalinen lopuke</strong> (<code>IV → I</code> tai <code>iv → i</code>, kuin ”aamen”). Taso 1 alkaa koko- ja puolilopukkeella, tasolla 4 ovat mukana kaikki neljä käännöksineen ja kadensoivine kvarttisekstisointuineen. Mollissa kuulet aina duurimuotoisen dominantin, jossa on johtosävel.</p>\n\n      <h3>Tunnista modulaatio</h3>\n      <p>Neljä sointua vakiinnuttaa lähtösävellajin. Neljä seuraavaa vie uuteen. C-duurista dominanttisävellaji on G-duuri, subdominanttisävellaji F-duuri ja rinnakkaissävellaji a-molli. a-mollista kohteet ovat e-molli, d-molli ja C-duuri. Kaksi viimeistä sointua vahvistavat uuden toonikan.</p>\n\n      <h3>Muita harjoituksia</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lopukkeet ja soinnut:</strong> Kuulet ensin toonikan ja sitten lopun. Nimeä ensin lopuketyyppi, sitten soinnut.</li>\n        <li><strong>Mikä sointu sopii?</strong> Kuuntele lyhyt melodia ja valitse jokaiseen tahtiin sointu. ”Soita” ottaa mukaan myös valitsemasi soinnut. Usein useampi sopii, ja tarkistuksen jälkeen voit kuunnella toisen säestyksen.</li>\n        <li><strong>Jazzin sointukulut:</strong> Kuuntele toonika ja sitten sointukulku. Täydennä puuttuvat soinnut kulusta <code>ii–V–I</code> tritonuskorvaukseen asti.</li>\n        <li><strong>Sointudiktaatti:</strong> Kirjoita neliäänisiä sointukulkuja. Aluksi riittävät sointumerkit, myöhemmin lisäät käännöksen, basson ja sopraanon.</li>\n      </ul>\n\n      <h3>Asteet vai tehot?</h3>\n      <p>Tasoluettelon yläpuolella (tai asetuksissa kohdassa ”Sointujen merkintä”) voit vaihtaa roomalaisten numeroiden (<code>I – IV – V</code>) ja tehomerkkien (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, mollissa <code>t – s – D</code>) välillä. Alaindeksi ilmoittaa bassosävelen (<code>T₃</code> = terssi bassossa). Edistymisesi säilyy ennallaan.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ohjaimet, Vain kuuntelu ja koe</h4>\n        <p>Yläosassa säädät milloin tahansa <strong>sävellajin</strong> ja <strong>tempon (BPM)</strong>. Sen alla <strong>Toonika (I)</strong> / <strong>Toonika (i)</strong> ja <strong>Sointu uudelleen</strong> auttavat korvaa; alhaalla <strong>Jatkuva toisto</strong> kertaa tauotta ja <strong>Vain kuuntelu</strong> soittaa ja näyttää ratkaisut itsestään. Virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat soinnut vertailtavaksi, ja <strong>Kuuntele bassosävel</strong> soittaa vain basson. <strong>Kategoriakokeessa</strong> sinulla on yksi yritys kysymystä kohti.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Näin se toimii: Intervallit","title":"Näin intervalliharjoitus toimii","lead":"Harjoitat korvaasi puhtailla kahden sävelen etäisyyksillä – melodisina ylös ja alas, yhtä aikaa soivina kaksisointuina ja sävelinä pitkän jousimaton päällä. Melodiset harjoitukset alkavat aluksi aina C:stä, ja pienen harjoittelun jälkeen lähtösävel alkaa vaihdella. Perussävelmaton päällä se vaihtuu joka kierroksella, aina pianon selkeällä keskialueella. (Etsitkö kokonaisia sointuja ja käännöksiä? Niillä on oma <strong>Soinnut</strong>-osionsa!)","sections":"\n      <h3>Intervallien kuuleminen</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervallit melodisesti (nouseva)</h5>\n          <p>Kaksi säveltä soi peräkkäin ylöspäin: tahti 1 antaa lähtösävelen (<code>F3–E4</code>), tahdissa 2 nimeät hypyn ylöspäin.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Intervallit melodisesti (laskeva)</h5>\n          <p>Kaksi säveltä soi peräkkäin alaspäin: tahti 1 alkaa ylemmästä sävelestä (<code>Fis4–F5</code>), tahdissa 2 nimeät hypyn alaspäin – korvan klassinen haaste! Mitataan ylemmästä sävelestä alaspäin. Duuri ja molli kertovat tässä intervallien koosta, eivät sävellajista: suuren terssin päässä C:n alapuolella on As.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Intervallit harmonisesti</h5>\n          <p>Molemmat sävelet soivat yhtä aikaa kaksisointuna. Kuuntele, sulautuvatko ne vai hankaavatko ne – ratkaisun jälkeen kortissa näkyvät molemmat sävelet (esim. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervallit perussävelmaton päällä (jouset ➔ piano)</h5>\n          <p>Lämmin <strong>jousimatto</strong> pitää perussäveltä harmonisena alustana. Pienen viiveen jälkeen <strong>piano</strong> soittaa haetun sävelen sen yläpuolelle – omilla liukusäätimillä <strong>Perussävelmatto</strong> (oletus 50 %) ja <strong>Intervalli</strong> säädät tasapainon milloin tahansa.</p>\n        </div>\n      </div>\n\n      <h3>Muita harjoituksia</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonaatio:</strong> Pitkän sävelen yläpuolella soi toinen sävel. Onko se alavireessä, puhdas vai ylävireessä?</li>\n        <li><strong>Intervallien luku:</strong> Nuottiviivastolla näkyy kaksi nuottia. Valitse niihin sopiva intervalli.</li>\n        <li><strong>Laula intervalleja:</strong> Lähtösävel soi, ja sinä laulat näytetyn intervallin. Lauscher kuuntelee mikrofonin kautta.</li>\n        <li><strong>Soita intervalleja:</strong> Soita näytetty intervalli omalla koskettimistollasi tai näytön koskettimilla.</li>\n      </ul>\n\n      <h3>Tasot: duuri, molli, laajuus, kromaattinen ja oma valinta</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Aloittelija (duuri taso 1 / molli 1):</strong> Neljä kolmisoinnun perusintervallia: priimi (<code>P1</code>), suuri terssi (duurissa <code>s3</code>) tai pieni terssi (mollissa <code>p3</code>), puhdas kvintti (<code>P5</code>) ja oktaavi (<code>P8</code>).</li>\n        <li><strong>Alempi puolisko 1–4 (duuri taso 2 / molli 2):</strong> Alempi tetrakordi (4 intervallia): priimi (<code>P1</code>), suuri sekunti (<code>s2</code>), suuri tai pieni terssi (<code>s3</code> / <code>p3</code>) ja puhdas kvartti (<code>P4</code>).</li>\n        <li><strong>Ylempi puolisko 5–8 (duuri taso 3 / molli 3):</strong> Ylempi tetrakordi (4 intervallia): puhdas kvintti (<code>P5</code>), suuri tai pieni seksti (<code>s6</code> / <code>p6</code>), suuri tai pieni septimi (<code>s7</code> / <code>p7</code>) ja oktaavi (<code>P8</code>).</li>\n        <li><strong>Kaikki intervallit 1–8 (duuri taso 4 / molli 4):</strong> Kaikki 8 diatonista intervallia priimistä oktaaviin duurissa tai luonnollisessa mollissa.</li>\n        <li><strong>Laajuuden mukaan:</strong> Kiinteitä valikoimia ilman priimiä, kuten monissa kokeissa: ensin kvinttiin asti, sitten oktaaviin ja lopuksi tritonuksen kanssa.</li>\n        <li><strong>Taso 5 – Kromaattinen:</strong> Kaikki 15 intervallia priimistä suureen nooniin (<code>s9</code>), mukana kaikki pienet ja suuret intervallit sekä tritonus (<code>TT</code>).</li>\n        <li><strong>Oma sävellaji ja moodit (oma intervalliharjoittelu):</strong> Valitse kiinteä <strong>perussävel</strong> (<code>C</code>–<code>H</code>) tai <strong>satunnainen</strong>, mikä tahansa <strong>asteikko tai kirkkosävellaji</strong> (<em>duuri/jooninen</em>, <em>luonnollinen/harmoninen/melodinen molli</em>, <em>doorinen</em>, <em>fryyginen</em>, <em>lyydinen</em>, <em>miksolyydinen</em>, <em>lokrinen</em>, <em>kromaattinen</em>) ja <strong>laajuus</strong> (<em>aloittelija</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) – tai kokoa oma 2–8 intervallin valikoimasi priimistä suureen desimiin (<code>s10</code>) asti. Perussävelen, asteikon ja laajuuden voit vaihtaa myös kesken harjoituksen oikean yläkulman merkistä.</li>\n      </ul>\n\n      <h3>Miten intervallimerkit toimivat</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kirjain = laatu (puhdas, suuri, pieni), numero = etäisyys asteikolla (<code>1</code>–<code>9</code>):</strong> Numero laskee sävelnimet lähtösävelestä alkaen (<code>1</code> = priimi, <code>2</code> = sekunti, <code>3</code> = terssi … <code>9</code> = nooni), ja edessä oleva kirjain täsmentää koon puolisävelaskelina.</li>\n        <li><strong>Iso <code>P</code> = puhdas:</strong> Priimi (<code>P1</code>), kvartti (<code>P4</code>), kvintti (<code>P5</code>) ja oktaavi (<code>P8</code>). Puhtaat intervallit eivät jakaudu suuriin ja pieniin – ne sulautuvat akustisesti avoimiksi ja kirkkaiksi.</li>\n        <li><strong><code>s</code> ja pieni <code>p</code> (suomalainen) tai <code>M</code> ja <code>m</code> (kansainvälinen):</strong> Käytetään sekunneissa (<code>2</code>), tersseissä (<code>3</code>), seksteissä (<code>6</code>), septimeissä (<code>7</code>) ja nooneissa (<code>9</code>):<br> – <strong><code>s</code></strong> (<em>suuri</em>) tai <strong><code>M</code></strong> (<em>major</em>) tarkoittaa laajempaa ja kirkkaampaa muotoa (esim. <code>s3</code> / <code>M3</code> = suuri terssi, 4 puolisävelaskelta).<br> – <strong><code>p</code></strong> (<em>pieni</em>) tai <strong><code>m</code></strong> (<em>minor</em>) on aina <strong>1 puolisävelaskelen suppeampi</strong> ja soi pehmeämmin tai jännitteisemmin (esim. <code>p3</code> / <code>m3</code> = pieni terssi, 3 puolisävelaskelta). Katso kirjaimen kokoa: iso <code>P</code> on puhdas, pieni <code>p</code> on pieni. Kansainvälisessä merkinnässä sama koskee kirjaimia <code>M</code> ja <code>m</code>!</li>\n        <li><strong><code>TT</code> = tritonus:</strong> Tunnusomainen 6 puolisävelaskelen hyppy tarkalleen kvartin (<code>P4</code>) ja kvintin (<code>P5</code>) välissä.</li>\n      </ul>\n      <p><em>Vaihda merkintätapa:</em> Voit milloin tahansa valita <strong>suomalaisen (P / s / p)</strong> tai <strong>kansainvälisen (P / M / m)</strong> merkinnän kohdassa <strong>Asetukset → Musiikin merkintätavat → Intervallien merkintä</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Laula mukana, vertaile ja tee koe</h4>\n        <p>Yläosan painike <strong>Laula mukana</strong> (halutessasi hyräilytauon kanssa) kutsuu tuntemaan etäisyyden omalla äänelläsi. Sen alla <strong>Lähtösävel</strong> soittaa lähtösävelen uudelleen milloin tahansa; virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat intervallit täsmälleen samasta lähtösävelestä ja samaan suuntaan. <strong>Jatkuva toisto</strong> kertaa tauotta (kun asetuksissa on päällä <strong>Siirry eteenpäin automaattisesti</strong>, siirryt osumasta suoraan seuraavaan kysymykseen), <strong>Vain kuuntelu</strong> sopii rentoon kertaukseen, ja <strong>kategoriakokeen</strong> voit tehdä duurissa, mollissa, molemmissa sekaisin, kromaattisesti, laajuuden mukaan tai omassa sävellajissasi.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Näin se toimii: Soinnut","title":"Näin sointuharjoitus toimii","lead":"Opit tunnistamaan sointutyypit heti, soivatpa ne sävel kerrallaan (murtosointuna ylös tai alas) tai yhtä aikaa – ja kuulemaan, mikä soinnun sävel on bassossa.","sections":"\n      <h3>Harjoitukset</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Murtosoinnut ↗</h5>\n          <p>Sointusävelet soivat yksitellen alhaalta ylös, joten kuulet jokaisen terssin, kvintin ja septimin selvästi – ratkaisun jälkeen sovellus yhdistää ne kokonaiseksi soinnuksi.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Murtosoinnut ↘</h5>\n          <p>Sointu puretaan ylhäältä alas. Auttaa irti totutusta kuuntelusuunnasta – vastauksen jälkeen kaikki sävelet soivat yhtä aikaa ja kuulet kokonaisen soinnun.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Soinnut (yhtä aikaa)</h5>\n          <p>Kolmesta viiteen säveltä soi yhtä aikaa yhtenä värinä. Kuuntele yleistä kirkkautta tai jännitettä – ratkaisun jälkeen kortti näyttää sointusävelet nousevana murtosointuna (esim. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Sointujen käännökset</h5>\n          <p>Tunnista, mikä sointusävel on alimpana bassossa: <code>Basso: 1</code> (perusmuoto), <code>Basso: 3</code> (1. käännös), <code>Basso: 5</code> (2. käännös) tai <code>Basso: 7</code> (3. käännös). Bassosävel pysyy keskirekisterissä, joten arvioit soinnun jännitettä etkä korkeutta.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Sointutyyppi + käännös</h5>\n          <p>Nimeä molemmat: napauta sointutyyppiä ja käännöstä missä järjestyksessä tahansa – vastaus tarkistetaan heti, kun molemmat on valittu. Mahdottomat yhdistelmät, kuten kolmisoinnun 3. käännös, on lukittu; virheen jälkeen oikea osa jää valituksi.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Jazzhajotukset</h5>\n          <p>Kuuntele vaihtelevista hajotuksista terssejä, septimejä ja lisäsäveliä ja nimeä sointutyyppi.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Soita sointuja</h5>\n          <p>Soita näytetty sointu omalla koskettimistollasi tai näytön koskettimilla, myöhemmin myös käännöksinä ja septimisointuina.</p>\n        </div>\n      </div>\n\n      <h3>Sointutyyppien vaikeustasot</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Aloitustaso – Duuri vai molli:</strong> Vain nämä kaksi väriä, kirkas tai pehmeä. Sopii ennen kuin vähennetty ja ylinouseva tulevat mukaan.</li>\n        <li><strong>Taso 1 – Peruskolmisoinnut:</strong> Neljä peruskolmisointua: duuri (<code>maj</code>), molli (<code>m</code>), vähennetty (<code>dim</code>) ja ylinouseva (<code>aug</code>).</li>\n        <li><strong>Taso 2 – Septimi ja sus:</strong> Lisää kvarttipidätyksen (<code>sus4</code>), dominanttiseptimisoinnun (<code>7</code>), suurseptimisoinnun (<code>maj7</code>) ja mollin, jossa on pieni septimi (<code>m7</code>).</li>\n        <li><strong>Taso 3 – Lisää septimisointuja:</strong> Mukaan tulevat <code>sus2</code>, puolivähennetty (<code>m7♭5</code>), vähennetty septimisointu (<code>°7</code>) ja molli, jossa on suuri septimi (<code>m(maj7)</code>).</li>\n        <li><strong>Taso 4 – Jazz ja lisäsävelet:</strong> Kaikki 15 sointuväriä, mukana täyteläiset jazzsoinnut kuten <code>maj9</code>, <code>7♭9</code> ja <code>7♯9</code>.</li>\n        <li><strong>Taso 5 – Neliääninen kuten kokeissa:</strong> Duuri, molli, ylinouseva, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> sekä duuri ja molli lisätyllä sekstillä (<code>6</code>, <code>m6</code>) – perusmuoto, neliääninen ahdas asettelu välillä G3–C6.</li>\n      </ul>\n\n      <h3>Käännösten vaikeustasot</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1 – Duurikolmisointu (3):</strong> Perusmuoto (<code>Basso: 1</code>), 1. käännös (<code>Basso: 3</code>) ja 2. käännös (<code>Basso: 5</code>).</li>\n        <li><strong>Taso 2 – Duuri ja molli (3):</strong> Kaikki kolme kolmisoinnun asemaa sekaisin kirkkaina duurisointuina ja lämpiminä mollisointuina.</li>\n        <li><strong>Taso 3 – Septimisoinnut (4):</strong> Nelisävelisiä septimisointuja (<code>7</code>, <code>maj7</code>, <code>m7</code>), mukana 3. käännös, jossa septimi on bassossa (<code>Basso: 7</code>).</li>\n        <li><strong>Taso 4 – Duuri, molli ja vähennetty (3):</strong> Nyt mukana on myös vähennetty kolmisointu. Ylinouseva puuttuu tarkoituksella: sen käännökset kuulostavat muiden ylinousevien kolmisointujen perusmuodoilta.</li>\n        <li><strong>Taso 5 – Neliääninen, ahdas asettelu:</strong> Basso ja kolme ylä-ääntä oktaavin sisällä; bassosävel on kahdennettu.</li>\n        <li><strong>Taso 6 – Neliääninen, hajallinen asettelu:</strong> Ylä-äänet levittäytyvät oktaavia laajemmalle – kuten kuorosatsissa.</li>\n      </ul>\n\n      <h3>Tehtävän ”Sointutyyppi + käännös” vaikeustasot</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1 – Kolmisoinnut:</strong> Duuri, molli ja vähennetty perusmuodossa, 1. tai 2. käännöksenä.</li>\n        <li><strong>Taso 2 – Neliääniset kolmisoinnut:</strong> Samat soinnut ahtaassa ja hajallisessa asettelussa.</li>\n        <li><strong>Taso 3 – Septimisoinnut:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> ja <code>ø7</code>, mukana 3. käännös.</li>\n        <li><strong>Taso 4 – Kolmi- ja septimisoinnut:</strong> Kaikki seitsemän sointutyyppiä sekaisin, ahtaassa ja hajallisessa asettelussa.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Harjoitteluvinkkejä</h4>\n        <p><strong>Perussävel</strong> soittaa soinnun pohjasävelen uudelleen milloin tahansa; virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat soinnut täsmälleen samalta pohjasäveleltä, ja käännöksissä <strong>Kuuntele bassosävel</strong> soittaa alimman äänen yksinään. Käytössäsi ovat myös <strong>Jatkuva toisto</strong>, <strong>Vain kuuntelu</strong> ja <strong>kategoriakoe</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Näin se toimii: Melodiat","title":"Näin melodiaharjoitus toimii","lead":"Yhdistät solmisaatiokorvasi oikeisiin musiikillisiin fraaseihin suoraan viiden viivan nuottiviivastolla: lyhyen kadenssin ja yhden tahdin sisäänlaskun jälkeen kuulet fraasin ja ratkaiset sen sävel kerrallaan. Muissa harjoituksissa vertaat fraaseja, seuraat yksittäisiä stemmoja ja laulat.","sections":"\n      <h3>Melodioiden ratkaiseminen korvakuulolta</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadenssi, sisäänlasku ja nuottiviivasto:</strong> Kiinteä neljän soinnun kulku (duurissa <code>I – vi – IV – V</code>, mollissa <code>i – VI – iv – V</code>) vakiinnuttaa sävellajin korvaasi, sitten tulee yhden tahdin sisäänlasku ja lyhyt fraasi, joka näkyy suoraan nuottiviivastolla.</li>\n        <li><strong>2. Valittavat muodot:</strong> Valitse kategorian näkymässä <strong>Rytminen melodia</strong> (aika-arvot näkyvät suoraan viivastolla, ja sinä ratkaiset sävelkorkeudet), <strong>Täysi diktaatti</strong> (ratkaise sekä sävelkorkeus koskettimilta <em>että</em> aika-arvo – <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> – sen alta missä järjestyksessä tahansa) tai <strong>Tasainen (perusteet)</strong> (tasaisia puolinuotteja rauhalliseen alkuun).</li>\n        <li><strong>3. Askel kerrallaan viivastolla:</strong> Kun nuotti on kokonaan ratkaistu, sen <strong>solmisaationimi</strong> (tai asteluku <code>1–7</code>) ilmestyy viivaston alle ja siirryt seuraavaan kysymysmerkkiin.</li>\n        <li><strong>4. Toista ja napauta nuotteja:</strong> Napauta <strong>▶ Soita</strong> milloin tahansa, niin kuulet koko fraasin uudelleen, ja ratkaistut nuotit pysyvät näkyvissä. <strong>Sävel uudelleen</strong> (tai ratkaistun tai nykyisen nuotin napautus viivastolla) soittaa vain sen sävelen lyhyen sykkeen kanssa.</li>\n      </ul>\n\n      <h3>Tasot, sävellajit ja ohjaimet</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1 – Do–Fa:</strong> Lyhyitä fraaseja alemmasta tetrakordista (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Taso 2 – Sol–Do:</strong> Lyhyitä fraaseja ylemmästä, jännitteisemmästä alueesta (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Taso 3 – Koko sävellaji:</strong> Kaikki seitsemän solmisaatioastetta (<code>Do</code>–<code>Do</code>).</li>\n        <li><strong>Taso 4 – Harmoninen molli:</strong> Molliasteikko, jonka korotettu 7. aste on johtosävel (<code>Ti</code>).</li>\n        <li><strong>Tasot 5 ja 6 – Pitkät fraasit:</strong> Enemmän säveliä ja kolmisointuhyppyjä, ensin duurissa, sitten harmonisessa mollissa.</li>\n        <li><strong>Sävellaji ja ala:</strong> Tasoluettelon yläpuolella valitset <strong>C-duuri / c-molli</strong> tai <strong>Arvotut sävellajit</strong> sekä <strong>1 oktaavi</strong> tai <strong>Useita oktaaveja</strong>. Edistyminen lasketaan jokaiselle yhdistelmälle erikseen. Tason ”Harjoiteltu myös” kertoo muut yhdistelmät, jotka jo osaat.</li>\n        <li><strong>Apukeinot:</strong> Viivaston yläpuolella ovat <strong>Sävellaji</strong>, <strong>Syke: päällä/pois</strong> ja <strong>tempo (BPM)</strong>; alla <strong>Toonika (Do)</strong>, <strong>Siirry eteenpäin automaattisesti</strong> (vasemmalla alhaalla), <strong>Vain kuuntelu</strong> ja <strong>kategoriakoe</strong>.</li>\n      </ul>\n\n      <h3>Fraasien vertailu ja piirteiden tunnistaminen</h3>\n      <p><strong>Huomaa muutos:</strong> Vertaa A:ta ja B:tä. Tasolla 3 kaksi iskua muodostaa aina yhden tahdin. Tasolla 5 kuulet vain yhden version. Etsi nuottikuvasta väärä nuotti laskemalla vasemmalta.</p>\n      <p><strong>Musiikin piirteet:</strong> Voimistuuko vai hiljeneekö fraasi? Artikulaation kuulet sävelten välisistä aukoista ja tempon siitä, kuinka tiheästi sävelet alkavat. Terssi loppusävelen yläpuolella auttaa erottamaan duurin ja mollin.</p>\n\n      <h3>Moniäänisyys, jazz ja laulaminen</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kuule stemmat:</strong> Useita ääniä soi yhtä aikaa. Valitse kysytyn stemman nuottikuva.</li>\n        <li><strong>Kaksi kuuntelukysymystä:</strong> Kuuntele yksi fraasi ja vastaa molempiin kysymyksiin ennen tarkistusta.</li>\n        <li><strong>Jazzfraasit:</strong> Lyhyitä jazzaiheita, tunnistamisesta ja täydentämisestä swingdiktaattiin.</li>\n        <li><strong>Laula stemma perässä:</strong> Kuuntele useita ääniä ja laula sitten kysytty stemma yksin. Vain sävelten järjestys ratkaisee.</li>\n        <li><strong>Laula melodioita:</strong> Lauscher soittaa lyhyen melodian, ja sinä laulat sen perässä. Mikrofonin kautta saat palautetta jokaisesta sävelestä.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Näin se toimii: Solmisaatio","title":"Näin funktionaalinen solmisaatio toimii","lead":"Liikkuvan do:n solmisaatio rakentaa suhteellista sävelkorvaa duurissa ja mollissa: opit tunnistamaan jokaisen sävelasteen (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te tai asteiden numerot) sille ominaisesta jännitteestä ja vedosta sävellajissa.","sections":"\n      <h3>Näin jokainen kierros toimii</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Johdatteleva kadenssi:</strong> Lyhyt sointukulku virittää korvasi sävellajiin – duurissa <code>I – vi – IV – V</code>, mollissa <code>i – VI – iv – V</code>.</li>\n        <li><strong>2. Haettu aste:</strong> Lyhyen tauon jälkeen kuulet yhden yksittäisen asteen valitulta asteikon alueelta.</li>\n        <li><strong>3. Soita se koskettimilla:</strong> Vain käytössä olevissa koskettimissa on nimet (duuri: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, molli: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> tai halutessasi <em>asteluvut</em>), ja kummallakin puolella on yksi reunakosketin; muut koskettimet jäävät himmeiksi.</li>\n        <li><strong>4. Hiljaiset virheet ja luonteva purkaus:</strong> Väärät koskettimet merkitään äänettömästi, jotta sävelmuistisi pysyy puhtaana. Oikea kosketin syttyy ja soittaa tehtävänsä mukaisen purkauksen takaisin kotiin (<code>Do–Fa</code> alaspäin, <code>Sol–Ti/Te</code> ylöspäin).</li>\n      </ul>\n\n      <h3>Laula sävelasteita</h3>\n      <p>Tässä laulat itse: kadenssin jälkeen näkyy sävelaste, johon osut äänelläsi. Lauscher kuuntelee mikrofonin kautta.</p>\n\n      <h3>Duuri, molli ja oma sävellaji (tasojen eteneminen)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tasot 1 ja 2 – Asteikon puoliskot (4 säveltä):</strong> Lempeä alku vain 4 koskettimella – ensin alempi puolisko <code>Do–Fa</code>, sitten ylempi <code>Sol–Do</code>, sävellajina kiinteä <code>C-duuri</code> tai <code>c-molli</code>.</li>\n        <li><strong>Tasot 3 ja 4 – Koko asteikko (1 oktaavi):</strong> Kaikki 7 astetta, sävellajina kiinteä <code>C-duuri</code> / <code>c-molli</code> (taso 3) tai arvottu sävellaji, joka pysyy samana koko harjoituksen (taso 4).</li>\n        <li><strong>Tasot 5 ja 6 – Useita oktaaveja:</strong> Haettu aste hyppää matalampiin tai korkeampiin oktaaveihin – kiinteässä <code>C-duurissa</code> / <code>c-mollissa</code> (taso 5) tai samana pysyvässä arvotussa sävellajissa (taso 6).</li>\n        <li><strong>Tasot 7 ja 8 – Vaihtuva sävellaji:</strong> Jokainen ratkaistu tehtävä vaihtaa uuteen sävellajiin – ensin 1 oktaavin sisällä (taso 7), sitten useissa oktaaveissa (taso 8).</li>\n        <li><strong>Duuri ja molli yhtä kattavasti:</strong> Kaikki tasot ovat käytössä samalla tavalla duurissa ja luonnollisessa mollissa.</li>\n        <li><strong>Oma sävellaji (duuri ja molli):</strong> Valitse vapaasti duuri tai molli, mikä tahansa 12 sävellajista (tai satunnainen), asteikon alue (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Koko sävellaji</code>) ja oktaaviala – ennen aloitusta tai milloin tahansa harjoituksen oikean yläkulman merkistä.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Apukeinot, laula mukana, nimet ja koe</h4>\n        <p>Yläosan painike <strong>Laula mukana</strong> (halutessasi hyräilytauon kanssa) kutsuu laulamaan takaisin Do:hon / 1:een, ja <strong>BPM</strong> on aivan sen vieressä. Koskettimien yläpuolella ovat <strong>sävellajimerkki</strong> (napauta, niin kuulet duuri- tai mollitoonikan kolmisoinnun), <strong>Toonika (Do)</strong> ja <strong>Sävel uudelleen</strong>. Alla <strong>Jatkuva toisto</strong> kertaa haetun sävelen 3 sekunnin välein, ja <strong>Vain kuuntelu</strong> näyttää ratkaisut ja purkaukset itsestään. Vaihda <strong>tavujen</strong> ja <strong>numeroiden</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) välillä tai kytke <strong>Siirry eteenpäin automaattisesti</strong> milloin tahansa <strong>asetuksissa</strong> – ja tee <strong>kategoriakoe</strong> duurissa, mollissa, puoliskoissa, duuri ja molli sekaisin tai omassa sävellajissasi.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Näin se toimii: Rytmi","title":"Näin rytmiharjoitus toimii","lead":"Harjoittelet perussykettä ja tahtilajeja, rytmidiktaattia, taputusta kaikuna ja nuoteista sekä grooven tuntua – selkeästi yhden viivan rytmiviivastolla, ja tempoa (BPM) voit säätää koska tahansa.","sections":"\n      <h3>Harjoitukset yhdellä silmäyksellä</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tahtilaji ja metri:</strong> Kuuntele kaksi tahtia lyömäsoittimia (isku <code>1</code> on painotettu) ja erota <code>4/4</code> ja <code>3/4</code> (taso 1), <code>2/4</code> ja <code>6/8</code> (taso 2) sekä epäsymmetriset tahtilajit <code>5/4</code> ja <code>7/8</code> (taso 3). <strong>Neljäsosasykettä</strong> voit käyttää milloin tahansa neutraalina kiintopisteenä.</li>\n        <li><strong>Rytmidiktaatti:</strong> Yhden tahdin sisäänlaskun jälkeen rytmi soi clavesilla. Tasolle 4 asti ratkaiset yhden kuvion isku kerrallaan – neljäsosista, kahdeksasosista ja tauoista iskujen välien ja triolien kautta kuudestoistaosiin ja synkooppeihin. Tasosta 5 alkaen kuulet useita tahteja ja valitset jokaiseen sopivan nuottikuvan. Apunasi ovat <strong>Metronomi (1–4)</strong>, <strong>Isku uudelleen</strong> tai <strong>Tahti uudelleen</strong> ja <strong>Siirry eteenpäin automaattisesti</strong>.</li>\n        <li><strong>Syke ja kaiku:</strong> Taputa sykkeen mukana, kunnes kaikki ruudut ovat täynnä. Myöhemmin tunnistat myös tahtilajin tai taputat kaksi tahtia kaikuna.</li>\n        <li><strong>Rytmin taputus:</strong> Lauscher laskee sisään ja soittaa kuvion, sitten taputat sen perässä <strong>taputusalustalla</strong> (tai <code>välilyönnillä</code>). <strong>Klikki: päällä/pois</strong> ja <strong>Soita kuvio</strong> auttavat sinua; tasolla 4 (<em>Sokkolento</em>) klikki vaikenee vuorollasi.</li>\n        <li><strong>Taputus nuoteista:</strong> Tässä et kuule mallia. Lue rytmi suoraan nuottiviivastolta ja taputa se metronomin mukana 1 tahdin sisäänlaskun jälkeen (taso 4: <em>Ilman metronomia</em>).</li>\n        <li><strong>Aikajana:</strong> Taputuksen jälkeen näet jokaisesta iskusta, oliko se <code>tarkka</code>, <code>lähellä</code>, <code>ohi</code> vai <code>ylimääräinen</code>.</li>\n        <li><strong>Groove, korostukset ja mikroajoitus:</strong> Tasolla 1 tunnistat <em>groovetyylejä</em> (marssi, backbeat, synkooppi, swing, 3 vastaan 2), tasolla 2 löydät <em>lehmänkellon korostuksen</em> (<code>1</code>–<code>4 ja</code>), tasolla 3 harjoittelet <em>mikroajoitusta (±55 ms)</em> ja tasolla 4 <em>ammattilaisen ajoitusta (±28 ms)</em> (edellä, tarkalleen iskulla vai hieman jäljessä).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Harjoitteluvinkkejä ja kategoriakoe</h4>\n        <p>Aloita <strong>rytmin taputus</strong> niin, että <strong>klikki on päällä</strong> ja tempo noin 80–95 BPM, ja kytke halutessasi vasemmalta alhaalta <strong>Siirry eteenpäin automaattisesti</strong>. Kun sisäinen sykkeesi tuntuu varmalta, siirry <strong>sokkolentoon</strong>, <strong>taputukseen nuoteista ilman metronomia</strong>, <strong>Vain kuuntelu -tilaan</strong> tai <strong>kategoriakokeeseen</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Näin se toimii: Tuotanto ja miksaus","title":"Näin tuotanto- ja miksausharjoitus toimii","lead":"Harjoitat studiokorvaasi perusteista suoraan bändimiksiin: yksittäiset siniäänet ja EQ vaaleanpunaisessa kohinassa sekä oikeissa moniraitaisissa grooveissa äänikuva ja panorointi, EQ-korostus ja -leikkaus, voimakkuuksien tasapaino, kaiun syvyys ja kompressio.","sections":"\n      <h3>Harjoitukset</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taajuuksien tunnistus (siniääni):</strong> Kuulet tasaiseksi säädetyn siniäänen syvästä bassosta (<code>63 Hz</code>) ilmavaan diskanttiin (<code>12 kHz</code>): <strong>5 pääkaistaa</strong>, <strong>8 oktaavikaistaa</strong> tai <strong>12 kaistaa</strong>. Napauta <strong>”Vert.: 1 kHz”</strong> milloin tahansa, kun haluat kalibroida korvasi uudelleen.</li>\n        <li><strong>EQ-korostus vaaleanpunaisessa kohinassa:</strong> <strong>Vapaassa harjoittelussa</strong> kohina alkaa heti niin, että <strong>EQ-korostus on päällä</strong> (taso 1: leveä EQ <code>+10 dB / Q 1,6</code>, taso 2: oktaavi-EQ <code>+8,5 dB / Q 2,6</code>, taso 3: kirurginen <code>+7 dB / Q 4,2</code>). Voit milloin tahansa vaihtaa pehmeästi korostetun ja käsittelemättömän äänen välillä ylemmästä <strong>Neutraali</strong>-kortista tai painikkeesta <strong>”Kuuntele neutraali”</strong>. <strong>Vain kuuntelu -tilassa</strong> sovellus soittaa ensin neutraalia kohinaa, vaihtaa sitten pidempään <em>EQ-korostukseen</em> ja näyttää lopuksi kaistan itsestään.</li>\n        <li><strong>Äänikuva ja panorointi:</strong> Kuuntele lyhyitä moniraitaisia bändigrooveja (<em>Soul-Funk, Acoustic Pop, Jazz Bossa, Chamber Pop</em>) ja paikanna haettu soitin vasemmalta oikealle: <strong>tasolla 1</strong> on <strong>5 vyöhykettä</strong> (<code>V 100 %</code>–<code>O 100 %</code>), <strong>tasolla 2</strong> <strong>7 tarkempaa paikkaa</strong>, <strong>tasolla 3</strong> <strong>portaaton panorointiliukusäädin</strong> (sallittu ero <code>±15 %</code>), ja <strong>tasolla 4</strong> sijoitat <strong>3 soitinta yhtä aikaa</strong> näyttämölle. <strong>Jatkuva toisto</strong> kytkeytyy päälle itsestään, <strong>”V/O-testi”</strong> tarkistaa, että kuulokkeet ovat oikein päin, ja ratkaisun jälkeen voit tutkia miksiä <strong>puolikaaren muotoisella näyttämöllä</strong> sekä painikkeilla <strong>”Koko miksi” / ”Soolo”</strong>.</li>\n        <li><strong>EQ bändimiksissä (korostus ja leikkaus):</strong> Tunnista parametrisen EQ:n muutoksia suoraan koko bändin tai yksittäisen raidan soinnista – <strong>5 pääkaistasta (+korostus)</strong> <strong>korostukseen ja leikkaukseen</strong>, <strong>7 kaistaan</strong> ja <strong>yhteen raitaan miksissä</strong> (suora A/B-vaihto <strong>neutraaliin</strong> ja soolovertailu ratkaisun jälkeen).</li>\n        <li><strong>Voimakkuuksien tasapaino:</strong> Arvioi haetun soittimen voimakkuuseroja <strong>5 tai 7 dB-alueella</strong>, tai säädä <strong>tasoilla 3 ja 4</strong> <strong>yhtä tai kahta liukusäädintä</strong>, kunnes raita vastaa tasapainoista vertailumiksiä (sallittu ero <code>±1,5 dB</code>).</li>\n        <li><strong>Kaiun syvyys ja tila:</strong> Kuule miksin kolmas ulottuvuus – kuinka lähellä tai kaukana soitin on (<strong>3 tai 4 syvyystasoa</strong>), erota <strong>huonekoot</strong> (<em>Kuiva · Pieni huone · Levykaiku · Konserttisali</em>) ja sijoita <strong>tasolla 4</strong> <strong>3 soitinta</strong> edestä taakse.</li>\n        <li><strong>Kompressio ja dynamiikka:</strong> Harjoittele dynamiikan kuulemista ilman voimakkuuden harhautuksia (tason automaattinen kompensointi on päällä): löydä kompressoitu miksi <strong>A/B-vertailussa</strong>, erota <strong>kompression määrä</strong>, <strong>attack-aika</strong> (<em>nopea / pehmeä</em> tai <em>hidas / napakka</em>) ja <strong>dynamiikan luonne</strong> (<em>Iskevä · Tasainen · Pumppaava</em>) – ratkaisun jälkeen näet siirtokäyrän ja elävän vaimennusmittarin.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kuulokkeet, kuulon suojelu ja koe</h4>\n        <p>Käytä <strong>kuulokkeita</strong> (tai tasapainoisia stereokaiuttimia) harjoituksessa <strong>Äänikuva ja panorointi</strong>; bändimiksiharjoitukset on säädetty niin, että erot kuulee myös puhelimen kaiuttimesta ja tavallisista kuulokkeista. Korviasi suojaavat sisäänrakennettu −14 dBFS:n rajoitin, kuulokäyrän mukainen kompensointi noin 2–4 kilohertsin kohdalla ja pehmeät häivytykset. Virheen jälkeen auttavat <strong>Miksi? (ja ratkaisu)</strong>, suora vertailu <strong>neutraaliin</strong> ja äänikuvassa halutessasi haetun soittimen kevyt <strong>korostus</strong>. Kun olosi on varma, testaa itsesi <strong>kategoriakokeessa</strong> – mukana ovat myös studiomiksauksen kokeet <strong>tasolla 5 (EQ ja tasapaino)</strong> ja <strong>tasolla 6 (tila ja dynamiikka)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Näin se toimii: Asteikot ja moodit","title":"Näin asteikko- ja moodiharjoitus toimii","lead":"Älä pänttää otteita ulkoa: kuule jokainen moodi elävänä sointivärinä – saman perussävelen päällä tai eri sävellajeihin siirrettynä, halutessasi pitkän jousimaton kannattelemana.","sections":"\n      <h3>Harjoitukset yhdellä silmäyksellä</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Moodin / asteikon tunnistus:</strong> Ensin soi neutraali <strong>ankkurikvintti</strong> (perussävel + kvintti, tarkoituksella ilman terssiä), sitten nouseva kahdeksan sävelen asteikko: tasolla 1 opit 4 perusmoodia (<code>jooninen, aiolinen, doorinen, miksolyydinen</code>), tasolla 2 kaikki 7 <code>C</code>:stä alkaen, ja tasolla 3 perussävel vaihtelee.</li>\n        <li><strong>Tunnussävel ja sointiväri:</strong> Ankkurikvintin jälkeen melodinen käänne tuo esiin moodin tunnussävelen (lyydisen <code>♯4</code>, miksolyydisen <code>♭7</code>, doorisen <code>♮6</code>, fryygisen <code>♭2</code> tai <strong>harmonisen mollin</strong> johtosävelen <code>♮7</code>) – duurimoodeissa (taso 1), mollimoodeissa (taso 2) ja kaikissa 7 moodissa + harmonisessa mollissa vaihtelevilta perussäveliltä (taso 3).</li>\n        <li><strong>Modaaliset kadenssit ja sointuluupit:</strong> Kuuntele tunnusomaisia kahden tai kolmen soinnun luuppeja (doorinen <code>i – IV</code>, miksolyydinen <code>I – ♭VII</code>, lyydinen <code>I – II</code>, fryyginen <code>i – ♭II</code>) – ensin 4 tavallista sointuluuppia <code>C</code>:ssä (taso 1), lopuksi kaikki 6 modaalista sointuluuppia eri sävellajeissa (taso 2). Sointuluuppi on tässä lyhyt sointukulku, joka tuo moodin värin esiin.</li>\n        <li><strong>Soita asteikkoja ja moodeja:</strong> Soita näytetty asteikko askel askeleelta ylöspäin omalla koskettimistollasi tai näytön koskettimilla. Ensin tulevat duuri ja molli, sitten kirkkosävellajit ja lopuksi harmoninen ja melodinen molli sekä pentatoniset asteikot.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Perussävelmatto, ankkurikvintti ja vertailu</h4>\n        <p>Vertaa moodeja <strong>samalta perussäveleltä</strong> (esim. <strong>C-jooninen</strong> ja <strong>C-miksolyydinen</strong>), älä samojen valkoisten koskettimien kautta. Kytke näyttämön yläosasta <strong>”Perussävelmatto: päällä/pois”</strong>, niin lämmin jousiborduna soi tehtävän alla; napauta <strong>”Ankkurikvintti”</strong> (tai vasenta korttia) milloin tahansa, ja kuuntele virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> samalta perussäveleltä. Käytössäsi ovat myös <strong>Jatkuva toisto</strong>, <strong>Vain kuuntelu</strong> ja <strong>kategoriakoe</strong>.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Näin se toimii: Laulaminen","title":"Näin ohjattu äänenavaus toimii","lead":"Tehty kuoroharjoituksiin, laulutunneille ja kotiharjoitteluun: valitse yksi 5 äänialasta (SATB) ja käynnistä yksi 7 ohjelmasta – mukana hengityksen tahdittava pallo, elävä koskettimisto ja sävellajin säätö lennossa.","sections":"\n      <h3>7 valittavaa ohjelmaa ja äänenavauksen 4 vaihetta</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 ohjelmaa, joista valita:</strong> <strong>Murtosoinnut ja rekisterit</strong> ketteryyteen, <strong>Asteikot (duuri ja molli)</strong>, <strong>Hengitys ja tuki</strong> (4–7–8-rentoutus, Farinellin hengitysportaat 4–10 s, pitkä suhiseva uloshengitys enintään 20 s ja tukiharjoitus), <strong>Sireenit ja rekisterien virtaus</strong> (portaatonta liukua ja elävä sävelkorkeuskäyrä), <strong>Tiivis lämmittely (n. 3 min)</strong> tunnin nopeaan alkuun, <strong>5 minuutin täysi äänenavaus</strong> (kaikki 4 vaihetta, mukana duuri- ja molliasteikot) tai <strong>Kuorohengitys ja intonaatio</strong>.</li>\n        <li><strong>Vaihe 1 – Hengitys ja keho:</strong> Rauhallisesti sykkivä hengityspallo äänteillä <code>ffff / ssss</code> ja kevyet rytmiset impulssit (<code>P – T – K</code>) herättävät hengitystuen puristamatta kurkkua.</li>\n        <li><strong>Vaihe 2 – Resonanssi ja äänen sijoittelu:</strong> Kevyt hyminä ja huulipärinä (<code>Mmm / Brrr</code>) sekä laskevat kvinttihuokaukset (<code>5–4–3–2–1</code>) yhdistävät lempeästi rinta- ja päärekisterin sointia.</li>\n        <li><strong>Vaiheet 3 ja 4 – Asteikot, murtosoinnut ja kuorosointi:</strong> Kokonaiset oktaavin asteikot <strong>duurissa sekä luonnollisessa, harmonisessa ja melodisessa mollissa</strong> ja kolmisointujen ja oktaavin murtosoinnut siirtyvät itsestään puolisävelaskelin valitsemallasi äänialueella (<strong>kuoron keskiala, sopraano, altto, tenori tai basso</strong>), ja lopuksi tulevat vokaalien liuku (<code>U → O → A → E → I</code>) ja kerroksittain rakentuva SATB-loppusointu.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ohjaimet tunnin aikana ja koskettimet</h4>\n        <p>Vaihda yläosan painikkeista milloin tahansa <strong>äänialue (SATB)</strong>, <strong>sointi</strong> (piano, piano + ääni tai ääni) ja <strong>tempo</strong>, tai hyppää osiosta toiseen <strong>vaihepainikkeilla</strong>. Napauta kesken harjoituksen <strong>”−1 / +1 puoliaskel”</strong> ja <strong>”Uudelleen”</strong>, tai soita yksittäisiä vertailusäveliä suoraan alla olevilla <strong>koskettimilla</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Näin se toimii: Nuotit ja nuotinluku","title":"Näin nuotinlukuharjoitus toimii","lead":"Lue nuotteja, intervalleja ja sointuja eri avaimilla, kirjoita niitä itse ja nuotinna kuulemasi.","sections":"\n      <h3>Nuottien luku</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Yksittäiset nuotit:</strong> Avaimina <strong>G-avain</strong>, <strong>F-avain</strong>, <strong>alttoavain</strong>, <strong>tenoriavain</strong>, <strong>Avaimet sekaisin</strong> (vaihtuu 3 nuotin välein, pieni avain näyttää seuraavan) ja kaksirivinen <strong>kaksoisviivasto</strong> (G- ja F-avain pianon aaltosulkeella yhdistettynä); vasemmanpuoleinen palkki merkitsee haetun nuotin. Soita se alla olevilla koskettimilla, niin kuulet sen oikeassa oktaavissa ja rivi etenee.</li>\n        <li><strong>Sointujen luku:</strong> Viivastolla näkyy pinottuja kolmi- ja septimisointuja. Yksittäisten koskettimien sijaan valitset sopivan <strong>sointumerkin</strong> (esim. <code>E, Em, E7, Esus4</code>): taso 1 (kolmisoinnut G-avaimella), taso 2 (kolmisoinnut F-avaimella), taso 3 (käännökset molemmilla avaimilla) ja taso 4 (kaikki tyypit ja septimisoinnut).</li>\n        <li><strong>Intervallien luku:</strong> Melodisen intervallin nuotit ovat vierekkäin, harmonisen päällekkäin. Laske molemmat nuotit mukaan. Tasosta 3 alkaen nimeät myös laadun. Arvotut sävellajit vaihtuvat kahdeksan parin jälkeen.</li>\n        <li><strong>Nuotinluku eri sävellajeissa:</strong> Lue kokonaisia fraaseja, joiden viivaston alussa on ylennys- tai alennusmerkkejä.</li>\n        <li><strong>Prima vista -laulu:</strong> Kuulet ensimmäisen sävelen ja laulat nuotit omaan tahtiisi. Mikrofoni tarkistaa sävelkorkeudet.</li>\n        <li><strong>Väärät valinnat ja Ohita:</strong> Väärät koskettimet ja ruudut merkitään vääriksi ja rivi pysähtyy, joten voit rauhassa tarkistaa nuotin paikan, avaimen tai käännöksen. Napauta <strong>Ohita</strong>, niin näet ratkaisun ja pääset eteenpäin.</li>\n      </ul>\n\n      <h3>Nuottien kirjoitus</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intervallien kirjoitus:</strong> Napauta toinen nuotti viivastolle, valitse sen etumerkki ja tarkista.</li>\n        <li><strong>Sointujen kirjoitus:</strong> Lisää puuttuvat sävelet ahtaassa asettelussa basson yläpuolelle. Kun haluat muuttaa nuottia, valitse se alta.</li>\n        <li><strong>Asteikkojen kirjoitus:</strong> Kahdeksan nuottia on jo paikoillaan. Lisää puuttuvat ylennykset ja alennukset ja kuuntele asteikkosi ennen kuin tarkistat sen.</li>\n      </ul>\n\n      <h3>Diktaatti</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodian aukot:</strong> Kuuntele koko melodia, valitse aukko ja napauta sen sävelkorkeus viivastolle. Rytmi on annettu valmiiksi.</li>\n        <li><strong>Rytmin nuotinnus:</strong> Kirjoita jokainen tahti vapaasti rytmiviivalle aika-arvoin, tauoin, pistein, sidekaarin ja triolein.</li>\n        <li><strong>Vapaa melodiadiktaatti:</strong> Valitse aika-arvo ja napauta sävelkorkeus viivastolle. Tässä kirjoitat itse sekä rytmin että sävelet.</li>\n        <li><strong>Kaksiääninen diktaatti:</strong> Kaksi ääntä soi yhtä aikaa. Aluksi kirjoitat niistä toisen, myöhemmin molemmat.</li>\n      </ul>\n\n      <h3>Musiikinteoria ja tabulatuuri</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tunnista sävellaji:</strong> Lue sävellaji etumerkinnästä. Sama etumerkintä voi tarkoittaa duuria tai mollia.</li>\n        <li><strong>Tunnista asteikko:</strong> Puolisävelaskeleet paljastavat tyypin.</li>\n        <li><strong>Lue tahtilaji:</strong> Jokainen hakanen merkitsee yhden iskun. Esimerkiksi tahtilajissa 2/2 (alla breve) on kaksi puolinuotin iskua ja tahtilajissa 4/4 neljä neljäsosaiskua.</li>\n        <li><strong>Merkit ja termit:</strong> Dynamiikka, tempo, artikulaatio, koristeet ja kertausmerkit kuten <strong>segno</strong> ja <strong>coda</strong>. Ne löydät ääniesimerkkeineen tietopankin kohdasta <strong>Esitysmerkinnät ja symbolit</strong>.</li>\n        <li><strong>Tabulatuuri:</strong> Lue lukuja ja sointuja kitaralle ja bassolle, aseta otteita ja kirjoita fraaseja korvakuulolta. Sille on omat oppaat.</li>\n      </ul>\n\n      <h3>Vaikeustasot ja etumerkinnät</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Yksittäiset nuotit:</strong> Taso 1 (5 viivaa ja 4 väliä), taso 2 (<code>±2 apuviivaa</code>), taso 3 (<code>±3 apuviivaa</code>) ja taso 4, jossa on tilapäisiä ylennyksiä ja alennuksia (<code>♯</code>/<code>♭</code>) tai <strong>palautusmerkkejä (<code>♮</code>)</strong>, kun etumerkintä on käytössä – suomalaisin (<code>H / B / Fis</code>) tai kansainvälisin nimin (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Etumerkinnät (1–6 ♯/♭):</strong> Valitse nuottien sivulla tai yläosan <strong>Sävellaji</strong>-painikkeesta mikä tahansa yksittäinen sävellaji tai vaihteleva valikoima (helppo, keskitaso, kaikki 12). Ylennys- ja alennusmerkit näkyvät vain avaimen vieressä kuten oikeissa nuoteissa.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Äänen säätö, Vain kuuntelu ja koe</h4>\n        <p>Syöttöalueen yläpuolella <strong>Nuotin ääni: päällä/pois</strong> mykistää äänen kokonaan, kun haluat lukea nuotteja hiljaa. Alla <strong>▶ Kuuntele sävel</strong> / <strong>▶ Kuuntele sointu</strong> antaa vapaassa harjoittelussa kuunteluvihjeen – <strong>kategoriakokeessa</strong> sen tilalla on <strong>▶ Vertailusävel</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), jotta vastaus ei paljastu. Oikealla <strong>Vain kuuntelu</strong> vie nuotinlukua eteenpäin itsestään valitsemallasi <strong>tempolla</strong> (<em>hyvin hidas</em> – <em>hyvin nopea</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Näin se toimii: Tabulatuuri","title":"Näin ”Tabulatuurin luku” toimii","lead":"Tabulatuuri näyttää, mistä kohdasta soitat. Täällä opit nimeämään kielen ja sävelen.","sections":"\n      <h3>Näin kierros etenee</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Katso ensimmäistä lukua:</strong> Kysymys koskee aina ensimmäistä, lihavoitua lukua. Sen perässä olevat vaaleat luvut tulevat vuoroon seuraavaksi.</li>\n        <li><strong>2. Vastaa:</strong> Tasolla 1 napautat kieltä, tasosta 2 alkaen säveltä koskettimilla. Oktaavilla ei ole väliä.</li>\n        <li><strong>3. Kuuntele:</strong> Oikean vastauksen jälkeen sävel soi ja rivi siirtyy eteenpäin. <strong>Kuuntele sävel</strong> soittaa sen jo etukäteen.</li>\n        <li><strong>4. Virheet:</strong> Näyttämöllä näet, miten lasket vastaukseen. Sama paikka tulee myöhemmin uudelleen.</li>\n      </ul>\n\n      <h3>Neljä tasoa</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Taso 1, viivat ja kielet:</strong> Korkea e-kieli on ylimpänä, matala E-kieli alimpana. 1. kieli on korkein.</li>\n        <li data-tab-instrument=\"bass\"><strong>Taso 1, viivat ja kielet:</strong> Korkea G-kieli on ylimpänä, matala E-kieli alimpana. 1. kieli on korkein.</li>\n        <li><strong>Taso 2, sävelet 3. nauhaan asti:</strong> Laske vapaasta kielestä ylöspäin, jokainen nauha on puolisävelaskel.</li>\n        <li><strong>Taso 3, ensimmäinen asema, mukana ♯ ja ♭:</strong> Nyt mukana ovat kaikki sävelet 4. nauhaan asti.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Taso 4, nauhat 5–12:</strong> 5. nauha kuulostaa samalta kuin seuraava korkeampi vapaa kieli, G-kielellä se on 4. nauha. 12. nauhalla kielen oma nimi tulee taas vastaan.</li>\n        <li data-tab-instrument=\"bass\"><strong>Taso 4, nauhat 5–12:</strong> 5. nauha kuulostaa samalta kuin seuraava korkeampi vapaa kieli. 12. nauhalla kielen oma nimi tulee taas vastaan.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Harjoittelu ilman ääntä</h4>\n        <p>Vastausten yläpuolella olevasta kohdasta <strong>Nuotin ääni: päällä/pois</strong> voit mykistää sävelen, joka soi vastauksen jälkeen. <strong>Vain kuuntelu</strong> soittaa luvut peräkkäin ja kertoo ratkaisun.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Näin se toimii: Tabulatuuri","title":"Näin ”Tabulatuuri korvakuulolta” toimii","lead":"Kuulet lyhyen fraasin ja tarkistat, mikä tabulatuuri sopii siihen. Samalla tavalla huomaat, jos netistä löytyneessä tabulatuurissa on väärä luku.","sections":"\n      <h3>Näin kierros etenee</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kuuntele:</strong> Napauta <strong>Soita</strong>. Kaikki kolme tabulatuuria alkavat samasta kohdasta. <strong>Ensimmäinen sävel</strong> soittaa vain ensimmäisen sävelen, <strong>Fraasi</strong> soittaa kaiken uudelleen.</li>\n        <li><strong>2. Vertaa:</strong> Etsi kohdat, joissa tabulatuurit eroavat, ja kuuntele tarkasti juuri siinä.</li>\n        <li><strong>3. Vastaa:</strong> Napauta sopivaa tabulatuuria. Fraasi soi vielä kerran, ja merkki kulkee mukana. Napautuksella siirryt heti eteenpäin.</li>\n        <li><strong>4. Virheet:</strong> Eroava luku saa kehyksen. <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat vertailtavaksi. Sama fraasi tulee myöhemmin uudelleen.</li>\n      </ul>\n\n      <h3>Neljä tasoa</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1, ylös vai alas:</strong> Kolme tai neljä säveltä. Ratkaisevaa on, missä melodia nousee ja missä laskee.</li>\n        <li><strong>Taso 2, täsmälleen oikea nauha:</strong> Viisi säveltä. Yksi luku on yhden tai kahden nauhan verran pielessä, tai kaksi säveltä on vaihtanut paikkaa.</li>\n        <li><strong>Taso 3, riffejä rytmin kanssa:</strong> Yksi tahti neljän hiljaisen klikin jälkeen. Varret ja palkit näyttävät, mitkä sävelet ovat lyhyitä.</li>\n        <li><strong>Taso 4, etsi virhe:</strong> Nyt tabulatuureja on vain yksi, ja yksi sen luvuista on väärin. Etsi sävel, joka kuulostaa erilaiselta. Ensimmäinen on aina oikein. Vertaa virheen jälkeen vaihtoehtoja <strong>Tabulatuurin mukaan</strong> ja <strong>Soitettuna</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Liian nopea?</h4>\n        <p>Hidasta tempoa. Hyräily auttaa: kun laulat sävelen mukana, huomaat helpommin, onko seuraava korkeampi vai matalampi.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Matalien sävelten kuuleminen</h4>\n        <p>Tässä kuulokkeet ovat parhaat. Puhelimen kaiuttimet toistavat basson matalat sävelet vain hiljaa.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Näin se toimii: Tabulatuuri","title":"Näin ”Soittomerkit” toimii","lead":"Luvut kertovat, mihin asetat sormesi. Merkit kertovat, miten soitat sävelen. Täällä opit molemmat muodot: painetun ja sen, miltä merkit näyttävät nettitabulatuureissa.","sections":"\n      <h3>Näin kierros etenee</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lue:</strong> Joskus näet merkin ja etsit sen merkitystä, joskus päinvastoin. <strong>Vihje</strong> auttaa eteenpäin.</li>\n        <li><strong>2. Vastaa:</strong> Sen jälkeen näyttämöllä näkyy merkin nimi, ja kuulet, miltä se kuulostaa. Ennen vastausta kumpikin paljastaisi ratkaisun.</li>\n        <li><strong>3. Virheet:</strong> Saat tietää, mihin merkkiin valintasi kuuluu, ja voit yrittää uudelleen. Molemmat tulevat myöhemmin uudelleen.</li>\n      </ul>\n\n      <h3>Taso 1: Perusmerkit</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Vapaa kieli</strong> <code>0</code>: Soitat kieltä painamatta sitä.</li>\n        <li><strong>Sammutettu sävel</strong> <code>x</code>: Otekäsi vain koskettaa kieltä. Kuulet naksahduksen, et selkeää säveltä.</li>\n        <li><strong>Luvut päällekkäin:</strong> Näppäät kaikki sävelet yhtä aikaa.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Näppäät vain ensimmäisen sävelen. Toinen syntyy, kun otekäden sormi iskee kielelle.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Vedät sormen pois, ja alempi sävel soi.</li>\n        <li><strong>Slide</strong> <code>5/7</code> ja <code>7&#92;5</code>: Sormi liukuu kieltä pitkin seuraavaan numeroon, ylös tai alas.</li>\n        <li><strong>Venytys (bend)</strong> <code>7b8</code>: Työnnät kieltä sivulle, kunnes sävel nousee.</li>\n        <li><strong>Vibrato</strong> <code>7 </code>: Otekäden sormi liikuttaa kieltä kevyesti, ja sävel värisee.</li>\n      </ul>\n\n      <h3>Taso 2: Lisää merkkejä</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Puoliaskeleen venytys</strong> <code>7b8</code>: Nuolen vieressä on ½. Venytät puolisävelaskelen ylöspäin eli yhden nauhan verran.</li>\n        <li><strong>Kokoaskeleen venytys</strong> <code>7b9</code>: Nuolen vieressä on ”full”. Venytät kokosävelaskelen ylöspäin eli kahden nauhan verran.</li>\n        <li><strong>Venytys ja palautus</strong> <code>7b9r7</code>: Venytät ylös ja päästät kielen takaisin.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Plektrakäden syrjä lepää kevyesti kielillä tallan kohdalla. Ääni on lyhyt ja vaimea. Katkoviiva näyttää, kuinka pitkään.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Sävelet soivat edelleen toistensa päälle.</li>\n        <li><strong>Huiluääni</strong> <code>&lt;12&gt;</code>: Kosketat kieltä täsmälleen nauhan kohdalta painamatta sitä alas. Sävel on kirkas kuin kello.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Plektrakäden sormi iskee nauhalle.</li>\n        <li><strong>Trilli</strong> <code>5tr7</code>: Vaihtelet nopeasti kahden sävelen välillä.</li>\n        <li><strong>Alaslyönti</strong> <code>d</code>: Lyöt alaspäin, lattiaa kohti. Painettu merkki on kulmikas ja alhaalta avoin.</li>\n        <li><strong>Ylöslyönti</strong> <code>u</code>: Lyöt ylöspäin. Painettu merkki näyttää V:ltä.</li>\n        <li><strong>Luku suluissa</strong> <code>(5)</code>: Sävel vain soi edelleen, tai soitat sen hiljaa. Kumpi pätee, selviää tabulatuurin merkkien selityksestä.</li>\n      </ul>\n\n      <h3>Taso 3: Korvakuulolta</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kuuntele:</strong> Kaikki vastaukset alkavat samalta nauhalta. Kuuntele tarkasti ja valitse sopiva merkki.</li>\n        <li><strong>Ylöspäin:</strong> Hammer-onissa toinen sävel hyppää ylös ilman uutta näppäystä, slidessa se liukuu nauha kerrallaan ja venytyksessä se nousee portaattomasti.</li>\n        <li><strong>Alaspäin:</strong> Kuuletko toisen näppäyksen? Silloin molemmat sävelet näpätään. Pull-offissa sävel putoaa suoraan alas. Slidessa kuulet hetken välissä olevan nauhan.</li>\n        <li><strong>Yksi sävel:</strong> Pysyykö se paikallaan, väriseekö se vai nouseeko se yhden tai kahden nauhan verran?</li>\n        <li><strong>Vertaa:</strong> Virheen jälkeen <strong>Valintasi</strong> ja <strong>Haettu</strong> soittavat molemmat äänet.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ei yhtä vakiintunutta käytäntöä</h4>\n        <p>Tabulatuurit eivät ole yhtenäisiä. Sama merkki voi näyttää erilaiselta tai tarkoittaa jotain muuta. Alussa tai lopussa on usein merkkien selitys, ja se ratkaisee.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Näin se toimii: Tabulatuuri","title":"Näin ”Soinnut tabulatuurina” toimii","lead":"Tabulatuurissa sointu on lukujen kuvio. Täällä opit tunnistamaan sen yhdellä silmäyksellä etkä lue jokaista lukua erikseen.","sections":"\n      <h3>Näin kierros etenee</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Katso:</strong> Päällekkäiset luvut soitat yhtä aikaa, vierekkäiset näppäät yksitellen. Jos viivalla ei ole lukua, kieli on hiljaa.</li>\n        <li><strong>2. Kuuntele halutessasi:</strong> <strong>Kuuntele sointu</strong> soittaa soinnun. Näin kuulet myös, onko se duurin vai mollin sävyinen.</li>\n        <li><strong>3. Vastaa:</strong> Napauta sopivaa nimeä. Näyttämöllä näet sen jälkeen, mitä säveliä soinnussa on.</li>\n        <li><strong>4. Virheet:</strong> Näyttämöllä kerrotaan, mistä valitsemasi soinnun tunnistaa. <strong>Valintasi</strong> ja <strong>Haettu</strong> -painikkeilla vertaat, miltä ne kuulostavat.</li>\n      </ul>\n\n      <h3>Neljä tasoa</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1, avosoinnut:</strong> Kahdeksan sointua, joissa on vapaita kieliä, ensin yhtä aikaa ja sitten sävel kerrallaan.</li>\n        <li><strong>Taso 2, septimisoinnut:</strong> Kahdeksan avosointua, joissa on septimi. Se tuo sointiin jännitettä.</li>\n        <li><strong>Taso 3, murtosoinnut:</strong> Tasojen 1 ja 2 soinnut näppäilykuvioina. Kokoa luvut mielessäsi takaisin yhdeksi soinnuksi.</li>\n        <li><strong>Taso 4, barré- ja voimasoinnut:</strong> Näitä otteita voi siirtää, ja nimi siirtyy mukana. Voimasoinnussa on vain pohjasävel ja kvintti, joten se ei ole duuri eikä molli.</li>\n      </ul>\n\n      <h3>Mihin kannattaa kiinnittää huomiota</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Alin luku:</strong> Tämän harjoituksen kaikissa soinnuissa matalin sävel on pohjasävel.</li>\n        <li><strong>Samat luvut, eri kielet:</strong> E-duurilla ja a-mollilla on lähes sama kuvio. a-mollissa se on yhtä viivaa ylempänä.</li>\n        <li><strong>Duuri vai molli:</strong> Eron tekee yksi ainoa luku, yhden nauhan verran.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Yksi sointu, monta otetta</h4>\n        <p>Jokaisen soinnun voi soittaa monessa paikassa. Tasoilla 1–3 näet aina saman otteen, tasolla 4 jotkin soinnut esiintyvät kahdessa paikassa. Lisää löydät otelaudalta kohdasta ”Työkalut”.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Näin se toimii: Tabulatuuri","title":"Näin ”Etsi otteet” toimii","lead":"Täällä asetat sormet itse: luet sävelen tai soinnun ja napautat kieltä ja nauhaa otelaudalla.","sections":"\n      <h3>Näin kierros etenee</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lue:</strong> Näyttämöllä on sävelen tai soinnun nimi. Otelauta on samoin päin kuin tabulatuuri, korkea kieli ylimpänä.</li>\n        <li><strong>2. Aseta:</strong> Napauta kieltä ja nauhaa. Jokainen sävel soi. Soinnuissa toinen napautus muuttaa sävelen <strong>X</strong>:ksi: tätä kieltä et soita. Kolmas napautus tyhjentää kohdan. Kun napautat saman kielen toista nauhaa, sormi siirtyy sinne.</li>\n        <li><strong>3. Tarkista:</strong> Yksittäiset sävelet lasketaan heti. Soinnuissa napauta <strong>Tarkista</strong>, kun otteesi on valmis.</li>\n        <li><strong>4. Virheet:</strong> Vain se, mikä ei sovi, merkitään. <strong>Haettu</strong> soittaa silloin, miltä soinnun pitäisi kuulostaa. <strong>Seuraava</strong> näyttää ratkaisun.</li>\n      </ul>\n\n      <h3>Viisi tasoa</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1, yksi sävel:</strong> Sävelet ilman ylennyksiä ja alennuksia 4. nauhaan asti. Yksi oikea paikka riittää, ja renkaat näyttävät sitten muut.</li>\n        <li><strong>Taso 2, kaikki paikat:</strong> Kaikki kaksitoista säveltä osissa 12. nauhaan asti. Tässä etsit kaikki paikat, joista sävel löytyy.</li>\n        <li><strong>Taso 3, avosoinnut:</strong> Kahdeksan sointua, joissa on vapaita kieliä.</li>\n        <li><strong>Taso 4, septimisoinnut:</strong> Kahdeksan avosointua, joissa on septimi.</li>\n        <li><strong>Taso 5, barré- ja voimasoinnut:</strong> Siirrettäviä otteita 9. nauhaan asti ilman vapaita kieliä.</li>\n      </ul>\n      <p>Tasot 1 ja 2 ovat myös bassolle, sointutasot vain kitaralle.</p>\n\n      <h3>Milloin ote kelpaa</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Vain sointusäveliä:</strong> Mukana ei ole vieraita säveliä eikä mitään puutu. Septimisoinnuista kvintti voi jäädä pois, kuten tavallisesta C7-otteesta.</li>\n        <li><strong>Pohjasävel alimpana:</strong> Matalin sävel on pohjasävel.</li>\n        <li><strong>Soitettavissa:</strong> Neljä sormea riittää. Otteen ei tarvitse olla tunnetuin, ja usein kolme kieltä riittää.</li>\n        <li><strong>Hiljaiset kielet:</strong> X:llä merkitty ja koskematon kieli ovat sama asia, kumpikaan ei soi. X auttaa ajattelemaan, mutta se ei ole pakollinen. Soiva vapaa kieli merkitään nollalla.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Näppäimistöllä</h4>\n        <p>Nuolinäppäimillä liikut otelaudalla, Enter tai välilyönti napauttaa kohtaa ja Delete tyhjentää kielen. Kun pikanäppäimet ovat käytössä, numeronäppäin asettaa kyseisen nauhan nykyiselle kielelle.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Näin se toimii: Tabulatuuri","title":"Näin ”Tabulatuuridiktaatti” toimii","lead":"Kuulet lyhyen fraasin ja kirjoitat sen tabulatuuriksi sävel kerrallaan. Juuri tätä taitoa tarvitset, kun poimit kappaleita korvakuulolta.","sections":"\n      <h3>Näin kierros etenee</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kuuntele:</strong> Fraasi soi heti. <strong>Kuuntele fraasi</strong> toistaa sen niin usein kuin haluat. Merkki kulkee tabulatuurissa ja näyttää, mikä sävel juuri soi.</li>\n        <li><strong>2. Kirjoita:</strong> Napauta otelaudalla kieltä ja nauhaa. Sävel soi, sen luku ilmestyy tabulatuurin merkittyyn kohtaan, ja seuraava kohta on vuorossa.</li>\n        <li><strong>3. Vertaa:</strong> <strong>Oma tabulatuurini</strong> soittaa sen, mitä olet tähän mennessä kirjoittanut. Napauta tabulatuurin kohtaa, niin kuulet sen ja voit muuttaa sitä. Poistopainike poistaa sävelen.</li>\n        <li><strong>4. Tarkista:</strong> Mitään ei lasketa ennen kuin napautat <strong>Tarkista</strong>. Oikeat sävelet saavat merkin ja pysyvät. Ensimmäisestä väärästä sävelestä saat tietää, onko se liian korkea vai liian matala.</li>\n      </ul>\n      <p><strong>Seuraava</strong> ratkaisee tehtävän ja näyttää koko tabulatuurin.</p>\n\n      <h3>Neljä tasoa</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Taso 1, lyhyt fraasi:</strong> Kolme tai neljä säveltä. Ensimmäinen on annettu.</li>\n        <li><strong>Taso 2, viisi säveltä:</strong> Lyhyitä melodioita. Ensimmäinen sävel on annettu.</li>\n        <li><strong>Taso 3, riffit:</strong> Yksi tahti. Rytmi on viivojen alla, sinä etsit sävelet. Neljä hiljaista iskua laskee sisään.</li>\n        <li><strong>Taso 4, ilman ensimmäistä säveltä:</strong> Melodioita ja riffejä, joissa etsit itse myös ensimmäisen sävelen.</li>\n      </ul>\n\n      <h3>Milloin sävel lasketaan oikeaksi</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Sointi ratkaisee:</strong> Monen sävelen voi soittaa usealla kielellä. Jokainen paikka, jossa on täsmälleen sama sävelkorkeus, on oikein.</li>\n        <li><strong>Rajattu alue auttaa:</strong> Kaikki fraasin sävelet ovat näkyvissä olevilla viidellä nauhalla.</li>\n        <li><strong>Ensimmäinen yritys ratkaisee:</strong> Sen jälkeen voit korjata kaikessa rauhassa.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Bassolla</h4>\n        <p>Tässä kuulokkeet ovat parhaat. Puhelimen kaiuttimet toistavat basson matalat sävelet vain hiljaa.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Näppäimistöllä</h4>\n        <p>Nuolinäppäimillä liikut otelaudalla, Enter tai välilyönti kirjoittaa sävelen ja Delete poistaa sen. Kun pikanäppäimet ovat käytössä, numeronäppäin kirjoittaa kyseisen nauhan nykyiselle kielelle.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_FI = [{"category":"drumset","tag":"Rummut • Matala perusta","tagClass":"tag-peach","name":"Basari (bassorumpu)","role":"Paino ja isku rinnassa (matala kaista ~50–120 Hz)","earTip":"Syvä, kuiva tömähdys painollisilla iskuilla – muodostaa yhdessä basson kanssa pohjan.","desc":"Rumpusetin suurin rumpu, jota soitetaan jalkapedaalilla. Ankkuroi painolliset iskut (yleensä 1 ja 3 tai tanssimusiikissa tasaisen sykkeen joka iskulla) ja lukittuu tiiviisti basson kanssa.","rhythmKey":"inst-kick","btnLabel":"Kuuntele basarin syke"},{"category":"drumset","tag":"Rummut • Backbeat","tagClass":"tag-peach","name":"Virveli (pikkurumpu)","role":"Selkeä aksentti iskuilla 2 ja 4","earTip":"Lyhyt, läiskähtävä metallilankojen isku aivan miksin keskellä – lähes jokaisen pop- ja rockbiitin selkäranka.","desc":"Alakalvoa vasten pingotetut metalliset virvelilangat surisevat iskusta kalvoa vasten. Niistä syntyvät popin ja rockin terävä läiskähdys, hienovaraiset haamunuotit ja tiiviit pärinät.","rhythmKey":"inst-snare","btnLabel":"Kuuntele virveli ja pärinä"},{"category":"drumset","tag":"Rummut • Iskujen jako","tagClass":"tag-peach","name":"Hi-hat ja symbaalit (ride / crash)","role":"Tarkka jako ja osien merkit","earTip":"Hopeinen, kirkas hohde taajuusalueen yläreunassa – suljettuna tiivis ja napakka, avoimena leveä ja roiskuva.","desc":"Kaksi jalalla ohjattavaa symbaalia (hi-hat) naksuttaa virtaavia kahdeksas- tai kuudestoistaosia. Suuri ride-symbaali kantaa jazzin hohtavaa swingiä, ja crash-symbaalit sytyttävät kertosäkeen ykkösen.","rhythmKey":"inst-hat","btnLabel":"Kuuntele hi-hatin jako"},{"category":"drumset","tag":"Rummut • Melodiset fillit","tagClass":"tag-peach","name":"Tom-rummut (pikku- ja lattiatomit)","role":"Siirtymät, fillit ja vyöryt","earTip":"Pyöreitä, onttoja iskuja ilman virvelin surinaa, laskeutuvat portaittain korkeasta matalaan.","desc":"Erikokoisia rumpuja ilman virvelilankoja. Korkeasta matalaan viritettyinä ne vyöryvät alaspäin ja yhdistävät säkeistön kertosäkeeseen.","rhythmKey":"inst-toms","btnLabel":"Kuuntele tom-filli"},{"category":"world","tag":"Käsirummut • Monitaituri","tagClass":"tag-lilac","name":"Cajón (laatikkorumpu)","role":"Kannettava akustinen minirumpusetti","earTip":"Vuorottelee keskikohdan lämpimän, puumaisen bassotömähdyksen ja yläreunan kuivan, virvelimäisen läpsähdyksen välillä.","desc":"Perusta peräisin oleva puinen laatikkorumpu, jonka päällä istutaan: isku lähelle keskustaa antaa basarimaisen syvän äänen, isku yläreunaan napsauttaa sisällä olevia virvelilankoja.","rhythmKey":"inst-cajon","btnLabel":"Kuuntele cajón-groove"},{"category":"world","tag":"Käsirummut • Latin ja pop","tagClass":"tag-lilac","name":"Congat ja bongot","role":"Rullaavia grooveja ja napakoita koristeita","earTip":"Lämpimiä, selvästi eri korkeuksille viritettyjä käsin soitettavia pareja – rullaavia ja luonnollisia, ei metallisia.","desc":"Afrokuubalaisia käsirumpupareja. Congat kantavat laulavia, rullaavia tumbao-grooveja, ja pienemmät bongot kimaltelevat niiden yllä terävin, korkein aksentein.","rhythmKey":"inst-conga","btnLabel":"Kuuntele congan tumbao"},{"category":"world","tag":"Käsirummut ja orkesteri","tagClass":"tag-lilac","name":"Djembe, darbuka ja patarummut","role":"Dynamiikka kuiskauksesta ukkoseen","earTip":"Läiskähtäviä korkeita iskuja ja täyteläinen matala bassoääni; patarummuista kuulee jopa selvän, määrätyn sävelkorkeuden.","desc":"Pikarin muotoisissa rummuissa, kuten länsiafrikkalaisessa djembessä, yhdistyvät syvä bassoääni ja läiskähtävät iskut. Sinfoniaorkesterissa pedaaleilla viritettävät patarummut lisäävät jylinään selvän sävelkorkeuden.","rhythmKey":"inst-djembe-timpani","btnLabel":"Kuuntele djembe ja patarummut"},{"category":"world","tag":"Laattasoittimet • Melodia","tagClass":"tag-lilac","name":"Marimba, ksylofoni, vibrafoni ja kellopeli","role":"Rytmiä, melodiaa ja sointuja","earTip":"Marimba kuulostaa lämpimältä, puumaiselta ja lyhyeltä; vibrafoni hohtaa pehmeästi ja metallisesti moottorin leijuvassa tremolossa.","desc":"Puu- tai metallilaattoja, jotka on järjestetty kuin pianon koskettimet, useimmiten kaikuputkien ylle (kellopeli pärjää ilman). <strong>Marimba</strong> (syvä, lämmin) ja <strong>ksylofoni</strong> (kirkas, kuiva) ovat kovapuuta; <strong>vibrafoni</strong> (kaikupedaali ja moottorin tremolo, jazzin rakastama) ja <strong>kellopeli</strong> ovat metallia.","demos":[{"label":"Marimba (puinen murtosointu)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafoni (jazzin hohde)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Tahdinpitäjä • Puu","tagClass":"tag-sage","name":"Claves ja puublokki","role":"Läpitunkeva ajoituksen kompassi","earTip":"Erittäin kuiva, korkea puun naksahdus ilman jälkisointia, leikkaa läpi voimakkaimmastakin puhallinsektiosta.","desc":"Kaksi soivaa kovapuista kapulaa lyödään yhteen. Vaikka ne mahtuvat käteen, niiden kirkas naksahdus kuuluu koko big bandin läpi – niiden 3–2 son clave on salsan ja latingrooven selkäranka.","rhythmKey":"inst-clave","btnLabel":"Kuuntele 3–2 son clave"},{"category":"small","tag":"Pienet lyömäsoittimet • Liike","tagClass":"tag-sage","name":"Shaker, marakassit ja tamburiini","role":"Eteenpäin vievää liikettä ja ilmavaa kudosta","earTip":"Tasaista, hienojakoista kahinaa ylätaajuuksilla, pitää perussykkeen vaivattomasti liikkeessä.","desc":"Helmillä täytetyt shakerit kutovat jatkuvaa kuudestoistaosien virtaa, joka yhdistää basarin ja virvelin iskut ja vie eteenpäin myös hitaassa tempossa.","rhythmKey":"inst-shaker","btnLabel":"Kuuntele shaker-kerros"},{"category":"small","tag":"Pienet lyömäsoittimet • Metalli","tagClass":"tag-sage","name":"Lehmänkello, agogô ja triangeli","role":"Läpileikkaavia iskujen välejä ja kirkkaita korostuksia","earTip":"Kirkas, hieman vaimennettu metallinen isku, jonka tunnusomainen sointi nousee heti esiin miksistä.","desc":"Korkeita metalliääniä, joita funk, disko ja latin rakastavat – mukana myös kaksiäänisten agogô-kellojen kutsu ja vastaus.","rhythmKey":"inst-cowbell","btnLabel":"Kuuntele lehmänkelloriffi"},{"category":"small","tag":"Älä unohda näitä!","tagClass":"tag-sage","name":"Bassokitara, kontrabasso ja komppikitara","role":"Silta rytmin ja harmonian välillä","earTip":"Matalat bassosävelet lukittuvat suoraan basariin, ja iskujen 2 ja 4 napakat kitarasoinnut toimivat kuin toinen virveli.","desc":"Groove ei kuulu vain rumpaleille! Basari ja basso ovat yhdessä rytmiryhmän moottori, ja kitaran tai clavinetin napakat, vaimennetut iskut toimivat kuin sävelletyt lyömäsoittimet.","ensembleKey":"ens-rhythm-section","btnLabel":"Kuuntele rytmiryhmä yhdessä"}];
const INSTRUMENT_MODULES_DATA_FI = {"strings":{"title":"Jousisoittimet","subtitle":"Jousen fysiikka, orkesterin jousisoittimet, äänialat ja soittotavat","intro":{"tag":"Fysiikka ja rakenne","tagClass":"tag-peach","chip":"Helmholtzin liike","heading":"Miten jousi saa kielen soimaan?","body":"<em>Hartsilla</em> sivelty jouhi tarttuu kieleen ja päästää sen irti satoja kertoja sekunnissa. Vaahterasta veistetty <em>talla</em> siirtää värähtelyn onttoon kuusikanteen, jota sisältä tukevat ääniristi ja bassopalkki. Koska nauhoja ei ole, soittaja säätää jokaisen sävelkorkeuden vapaasti ja voi soittaa täysin puhtaasti."},"items":[{"name":"Viulu","tag":"Jousten sopraano","tagClass":"tag-peach","range":"g – a⁴","tuning":"Kvintit: g – d¹ – a¹ – e²","role":"Päämelodia, loisto ja ketterä virtuoosisuus","earTip":"Säteilevä, laulava ja ketterä korkeimmalla alueella; nopeat juoksutukset syttyvät höyhenenkevyesti.","desc":"Perheen korkein ja liikkuvin jäsen. Orkesterissa viulut jaetaan ensiviuluihin (usein korkea päämelodia) ja toisiin viuluihin (keskiäänet ja harmonia). Lyhyet, kevyet kielet vastaavat tarkasti nopeimpiinkin kuvioihin.","demos":[{"label":"Viulu jousella (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Viulu näppäillen (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Alttoviulu","tag":"Jousten altto","tagClass":"tag-sage","range":"c – e³","tuning":"Kvintit: c – g – d¹ – a¹","role":"Harmonian sisäinen lämpö ja tummat vastamelodiat","earTip":"Pehmeämpi, samettisempi, hieman verhotumpi ja kaihoisampi kuin viulu – lämmin keskimmäinen lenkki.","desc":"Viritetty kvinttiä matalammalle kuin viulu ja kirjoitettu perinteisesti <em>alttoavaimelle</em>. Runko on hieman pienempi kuin matala ääniala fysiikan mukaan vaatisi – siitä alttoviulu saa tunnusomaisen hämärän, samettisen ja ilmeikkään sointinsa.","demos":[{"label":"Alttoviulu (samettinen legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Sello","tag":"Tenori ja baritoni","tagClass":"tag-lilac","range":"C – a²","tuning":"Kvintit: C – G – d – a","role":"Täyteläinen perusta ja lyyriset soolomelodiat","earTip":"Hämmästyttävän lähellä ihmisen lauluääntä – matalalla syvä, soiva ja maanläheinen, korkealla lämmin ja intohimoinen.","desc":"Tarkalleen oktaavia alttoviulua matalampi ja huomattavan lähellä ihmisäänen alaa. Matalat kielet antavat syvää lämpöä, ylin a-kieli laulaa kaihoisia sooloja baritonista tenoriin.","demos":[{"label":"Sellon kantileena (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabasso","tag":"Syvyyden perusta","tagClass":"tag-peach","range":"E₁ (tai C₁) – g¹ (soiva)","tuning":"Kvartit: E₁ – A₁ – D – G","role":"Orkesterin basso ja jazzin walking bass","earTip":"Jousella syvä, maanläheinen murina, jazzin walking bassissa pyöreä, puumainen isku.","desc":"Viritetty <em>kvartein</em> eikä kvintein, jotta venytykset pysyvät soitettavina, ja soi <strong>oktaavia matalammalta</strong> kuin on kirjoitettu. Hitaasti jousella soitettuna se antaa orkesterille valtavan syvyyden; pizzicatona se kuljettaa jazzia ja akustista swingiä.","demos":[{"label":"Kontrabasso arco (orkesteri)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazzin walking bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, hardangerinviulu ja sähköviulu","tag":"Historiallinen, kansanmusiikki ja sähköinen","tagClass":"tag-sage","range":"A₁ – a⁴ (mallin mukaan)","tuning":"Gamba: 6–7 kieltä ja nauhat • Sähköviulu: kuten viulu","role":"Vanha musiikki, pohjoismainen kansanmusiikki ja live-rock/pop","earTip":"Gambat kuulostavat hopeisilta, läheisiltä ja herkiltä; hardangerinviulun myötäsoivat kielet luovat hohtavan sädekehän; sähköviulu käyttää tehosteita kuin sähkökitara.","desc":"Ennen nykyistä viuluperhettä renessanssi- ja barokkimusiikkia hallitsivat <em>gambat (viola da gamba)</em>, joissa on 6–7 suolikieltä ja sidotut nauhat. Norjassa <em>hardangerinviulu</em> rikastuttaa ääntään myötäsoivilla kielillä. Nykyiset <em>sähköviulut</em> ja <em>sähkösellot</em> käyttävät onton rungon sijaan mikrofoneja sekä kaikua, viivettä tai säröä.","demos":[{"label":"Kuuntele eteerisiä huiluääniä","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Tärkeimmät jousisoittotavat vertailussa","facts":[{"title":"Arco ja pizzicato","text":"<em>Arco</em> tarkoittaa jousella soitettuja pitkiä linjoja; <em>pizzicato</em> tarkoittaa sormella näpättyjä lyhyitä, lämpimiä ja iskeviä säveliä."},{"title":"Spiccato ja martelé","text":"<em>Spiccatossa</em> jousi pomppii kevyesti kieleltä kimaltelevan ketterästi; <em>martelé</em> iskee napakasti ja terävästi."},{"title":"Tremolo ja sul ponticello","text":"Nopeat edestakaiset jousenvedot luovat väräjävää jännitystä (elokuvien klassikko). Kun jousi kulkee aivan tallan vieressä (<em>sul ponticello</em>), sointi muuttuu lasimaiseksi ja aavemaiseksi."},{"title":"Huiluäänet ja con sordino","text":"Kun kieltä koskettaa kevyesti solmukohdasta, siitä irtoaa eteerisiä, kellomaisia yläsäveliä. Tallaan kiinnitetty sordiino (<em>con sordino</em>) verhoaa sävyn silkiksi."}],"demos":[{"label":"Arco (jousella)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (pomppiva)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (jännitys)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (vaimennettu)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Puupuhaltimet","subtitle":"Ilmasuihku, yksi- ja kaksiruokolehtiset, sointivärit ja saksofoni","intro":{"tag":"Ilmapatsaan akustiikka","tagClass":"tag-sage","chip":"3 tapaa synnyttää ääni","heading":"Miksi metallinen saksofoni on puupuhallin","body":"Ratkaisevaa ei ole materiaali (nykyhuilut ovat hopeaa tai kultaa, saksofonit messinkiä), vaan <strong>äänen synty ja ääniaukot</strong>: joko ilmasuihku halkeaa terävään reunaan (huilut) tai yksi tai kaksi joustavaa ruokolehteä värähtelee suukappaleessa ja saa ilmapatsaan soimaan."},"items":[{"name":"Huilu ja pikkolo","tag":"Ilmasuihku (ei ruokolehteä)","tagClass":"tag-peach","range":"c¹ – d⁴ (pikkolo d² – c⁵)","tuning":"Soi C-vireessä (pikkolo oktaavia ylempänä)","role":"Hopeiset ylälinjat, trillit ja linnunlaulun väri","earTip":"Ilmava, puhdas ja hopeinen sointi, jossa on kevyt hengitys mukana ja tuskin lainkaan terävyyttä – puhtaampi kuin missään ruokolehtisoittimessa.","desc":"Hengitys halkeaa puhallusaukon reunaan ja värähtelee nopeasti sisään ja ulos. Matalat sävelet kuulostavat ilmavilta ja tummilta, kolmas oktaavi leikkaa läpi hopeisen kirkkaana. Pieni pikkolo soi usein koko orkesterin yläpuolella.","demos":[{"label":"Huilu (lyyrinen legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Nokkahuilu ja panhuilu","tag":"Nokka- ja putkihuilut","tagClass":"tag-sage","range":"f – d⁴ soiva (basso- ja sopraanonokkahuilu)","tuning":"Yleensä C (sopraano/tenori) tai F (altto/basso)","role":"Barokin kamarimusiikki, kansanmusiikki ja soitonopiskelun alku","earTip":"Suora, puhtaan puumainen ja vibratoton – poikkihuilua täsmällisempi, ja alukkeessa on pehmeä puhallus.","desc":"<em>Nokkahuilussa</em> kiinteä puutappi ohjaa ilmavirran suoraan terävään reunaan. Koko nokkahuiluperhe ulottuu pienestä sopraniinosta ihmisen kokoiseen kontrabassoon. <em>Panhuilussa</em> jokaisella sävelellä on oma, eripituinen putkensa.","demos":[{"label":"Nokkahuilu (kirkas puun sointi)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboe ja englannintorvi","tag":"Kaksiruokolehti (kapea kartio)","tagClass":"tag-lilac","range":"b – a³ (englannintorvi F-vireessä: soi e – c³)","tuning":"Oboe C-vireessä • Antaa viritysäänen a¹","role":"Orkesterin virityksen ankkuri ja koskettavat soolot","earTip":"Tunnistat sen heti keskittyneestä, hieman nasaalista ja sielukkaasta ytimestä, joka leikkaa puhtaasti koko orkesterin läpi.","desc":"Kaksi yhteen sidottua, ohuenohutta ruokolehteä värähtelee toisiaan vasten kapeassa kartiomaisessa putkessa. Tuloksena on intensiivinen, yläsävelrikas ja valittavan laulava sointi. Koska vire tuskin muuttuu puhalluksen mukana, koko orkesteri virittää <strong>oboen a¹:n</strong> mukaan. Suuremmassa alttoversiossa, englannintorvessa, on päärynänmuotoinen kellotorvi, joka sopii kaihoisiin sooloihin.","demos":[{"label":"Oboe (kaksiruokolehtinen legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarinetti ja bassoklarinetti","tag":"Yksi ruokolehti (sylinteri)","tagClass":"tag-sage","range":"d – b³ soiva (bassoklarinetti alas B₁:een)","tuning":"Yleensä B- tai A-vireinen (transponoiva)","role":"Matalan samettisesta lämmöstä tuliseen jazziin ja klezmeriin","earTip":"Matalalla samettinen, ontto ja puumainen (enimmäkseen parittomia osasäveliä), korkealla kirkas, pyöreä ja ketterä.","desc":"Yksi ruokolehti värähtelee kiinteää suukappaletta vasten sylinterimäisessä putkessa. Akustinen erikoisuus: se käyttäytyy kuin toisesta päästä suljettu putki! Siksi sen tumma <em>chalumeau-rekisteri</em> suosii vain parittomia osasäveliä – ja ylipuhallettaessa se hyppää <strong>duodesimin (oktaavi + kvintti)</strong> eikä tavallista oktaavia.","demos":[{"label":"Klarinetti (chalumeau → kirkas)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagotti ja kontrafagotti","tag":"Kaksiruokolehti (basso)","tagClass":"tag-peach","range":"B₁ – e² (kontrafagotti alkaen B₂)","tuning":"Soi C-vireessä (taitettu putki)","role":"Kuiva staccatobasso ja laulava baritonitenori","earTip":"Lyhyenä kuiva, napakka ja veijarimainen; legatossa lämmin ja puumainen kuin kaihoisa baritoni.","desc":"Lähes 2,6 m kartiomaista puuputkea U-muotoon taitettuna. Matalalla lyhyesti artikuloituna se kuulostaa napakalta ja hauskalta, keskialueen legatossa se laulaa lämpimästi kuin ihmisen baritoni. Kontrafagotti soi oktaavia matalammalta kuin on kirjoitettu ja ulottuu subkontraoktaavin B₂:een.","demos":[{"label":"Fagotti staccato (kuiva)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagotti legato (tenori)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saksofoniperhe (sopraano, altto, tenori, baritoni)","tag":"Puupuhaltimien moderni silta","tagClass":"tag-lilac","range":"des – es³ soiva (koon mukaan)","tuning":"Vuorotellen Es (altto/baritoni) ja B (sopraano/tenori)","role":"Jazzin, big bandin, funkin, soulin ja popin soolot","earTip":"Klarinettia lämpimämpi ja iskevämpi, oboeta pyöreämpi – ja mukana on selvästi ihmisäänen kaltainen purevuus.","desc":"Adolphe Saxin noin vuonna 1840 keksimä akustinen risteytys: klarinetin helppo yksiruokolehti ja leveä messinkinen kartioputki. Se ylipuhaltaa tavalliseen tapaan oktaavin, soi läpi kuin vaskipuhallin, on ketterä kuin puupuhallin ja taipuu sulavasti kuiskaavasta subtonesta karheaan murinaan.","demos":[{"label":"Altto-/tenorisaksofoni (bluesfraasi)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Sointivärien vertailu ja transponoivat puhaltimet","facts":[{"title":"Sama sävel a¹, neljä eri maailmaa","text":"Kuuntele alla täsmälleen sama sävel <strong>a¹ (440 Hz)</strong> peräkkäin: <em>huilu</em> pysyy ilmavana ja puhtaana, <em>oboe</em> on keskittynyt ja nasaali, <em>klarinetti</em> pyöreä ja ontto ja <em>saksofoni</em> lämmin ja iskevä."},{"title":"Miksi puhaltimet kirjoitetaan B-, Es- tai F-vireeseen?","text":"Siksi, että alttosaksofonista baritoniin tai klarinetista toiseen vaihtava soittaja voi käyttää samoja sormituksia! Kun soitat kirjoitetun <em>C:n</em> B-trumpetilla, kuuluu soiva <em>B</em>, kokosävelaskelta matalampi. Tenorisaksofoni soi vielä oktaavia matalammalta."},{"title":"Sointien sekoittaminen orkesterissa","text":"Toisin kuin yhtenäisessä jousiperheessä, jokaisella puupuhaltimella on vahva oma sointinsa – orkestroijat sekoittavat niitä mielellään: huilu + oboe yhdistää hohteen ja ytimen, klarinetti + käyrätorvi luo sulavaa samettia."}],"demos":[{"label":"Huilu, sävel a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboe, sävel a¹ (viritysääni)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarinetti, sävel a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saksofoni, sävel a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Vaskipuhaltimet","subtitle":"Luonnonsävelet, venttiilit, vetoputki ja sordiinot kuunteluvertailussa","intro":{"tag":"Huulten värähtely","tagClass":"tag-lilac","chip":"Luonnonsävelet + mekaniikka","heading":"Metalli ei värähtele – huulesi värähtelevät!","body":"Trumpetissa, käyrätorvessa, pasuunassa ja tuubassa soittajan värähtelevät huulet toimivat elävänä kalvona kuppi- tai suppilomaista suukappaletta vasten. Ilman venttiileitä vaskipuhallin soittaa vain putkensa pituuden mukaisia <strong>luonnonsäveliä</strong> eli yläsävelsarjaa (kuten signaalitorvi). <strong>Venttiilit</strong> tai liukuva <strong>vetoputki</strong> lisäävät salamannopeasti tarkasti mitoitettua putkea ja tuovat käyttöön kaikki 12 kromaattista säveltä."},"items":[{"name":"Trumpetti ja flyygelitorvi","tag":"Korkeat vasket (sylinterimäinen ja kartiomainen)","tagClass":"tag-peach","range":"e – c³ (soiva)","tuning":"Yleensä B- tai C-vireinen","role":"Fanfaarien loisto, big bandin johto ja säteilevät melodiat","earTip":"Trumpetti loistaa kirkkaana, terävänä ja juhlavana; flyygelitorvi kuulostaa täsmälleen samoilla sävelillä selvästi pehmeämmältä, tummemmalta ja samettisemmalta.","desc":"Trumpetin putkesta noin kaksi kolmasosaa pysyy kapeana sylinterinä ennen kuin se levenee – siksi voimakkaat sävelet kuulostavat kirkkailta, purevilta ja sähköisiltä. Sisarsoitin <em>flyygelitorvi</em> levenee koko matkaltaan ja verhoaa samat sävelet jazzballadien tummaan, lämpimään samettiin.","demos":[{"label":"Trumpettifanfaari (säteilevä)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flyygelitorvi (pehmeä ja tumma)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Käyrätorvi (F- / kaksoistorvi)","tag":"Kapea kartio + käsi kellotorvessa","tagClass":"tag-sage","range":"H₁ – f² (soiva)","tuning":"F / B -kaksoistorvi","role":"Mahtipontiset elokuvateemat ja orkesterin saumaton liima","earTip":"Avara, ylväs ja pyöreä, aluke avautuu pehmeästi – hohtaa kuin kulta puu- ja vaskipuhaltimien välissä.","desc":"Kehittynyt noin 3,7 m pitkistä, kerälle kierretyistä metsästystorvista. Koska käyrätorvi soi luonnonsävelsarjansa yläpäässä, se saa ylvään, hohtavan pyöreyden, joka liimaa yhteen puupuhaltimet ja raskaat vasket. Oikea käsi kellotorvessa tummentaa sävyä tai vapauttaa metallisen <em>tukitun (stopped/cuivré)</em> särähdyksen.","demos":[{"label":"Torvikutsu (kvintti ja terssi)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Pasuuna (tenori- ja bassopasuuna)","tag":"Portaaton vetoputki (7 asemaa)","tagClass":"tag-lilac","range":"E – f² (kvarttiventtiilillä C:hen, bassopasuunalla H₁:een)","tuning":"Ei-transponoiva, soiva vire (perusääni B)","role":"Täyteläiset sointumatot, sulavat glissandot ja jazzin iskevyys","earTip":"Voimakas, selkeä vasken alakeskialue – ja erehtymätön heti, kun saumaton glissando liukuu sävelestä toiseen.","desc":"Venttiilien sijaan sulava U-muotoinen vetoputki pidentää sylinteriputkea 7 asemassa puolisävelaskelin. Soittaja säätää vireen tarkasti korvakuulolta ja voi soittaa erehtymättömiä, portaattomia <strong>glissandoja</strong>.","demos":[{"label":"Pasuuna (alakeskialue)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Pasuunan glissando (vetoputki)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuuba ja eufonium","tag":"Leveän kartion basso","tagClass":"tag-peach","range":"D₁ – f¹ (kontrabassotuuba alkaen B₂)","tuning":"Vireet F, Es, C tai B","role":"Majesteettinen pohjapaino ja voinpehmeät matalat harmoniat","earTip":"Täysi, pyöreä ja samettisen syvä ilman terävää surinaa – kannattelee koko vaskisektiota kuin pehmeä tyyny.","desc":"Noin 3,7 m (F-tuuba) – 5,5 m (B-tuuba) lempeästi levenevää kartiomaista messinkiputkea tuottaa hämmästyttävän lämpimän, pyöreän ja pehmeän perustan ilman metallista terävyyttä. Puhallinorkesterissa tuuba ja laulava <em>eufonium</em> muodostavat samettisen alapään.","demos":[{"label":"Tuuban perusta (oktaavi + kvintti)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Vaskien muuntaminen sordiinoilla kuunteluvertailussa","facts":[{"title":"Straight mute (suora sordiino)","text":"Kartiomainen alumiini- tai kuitusordiino: karsii matalat taajuudet ja tekee trumpetista ja pasuunasta kirkkaan, metallisen ja partaveitsenterävän (jazz ja elokuvamusiikki)."},{"title":"Harmon- / wah-wah-sordiino","text":"Miles Davisin tunnetuksi tekemä: sulkee kellotorven tiiviisti, ja vain pieni putki keskellä jää auki – läheinen ja suriseva. Kun kättä liikuttaa putken edessä, syntyy klassinen, ihmisääntä muistuttava ”wah-wah”. Miles Davis itse poisti tämän putken."},{"title":"Cup mute ja plunger","text":"Kuppisordiino pyöristää terävyyden savuiseksi pehmeydeksi; big bandin soittajat saavat torvet suorastaan ”puhumaan” avaamalla ja sulkemalla kellotorvea kumisella <em>plungerilla</em>."}],"demos":[{"label":"Avoin trumpetti","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (terävä)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon- / wah-wah-sordiino","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Kosketinsoittimet","subtitle":"Vasarat, näpätyt kielet, urkupillit, sähkömekaniikka ja palkeet","intro":{"tag":"Moniääniset yleissoittimet","tagClass":"tag-peach","chip":"Yhteinen koskettimisto","heading":"Yksi koskettimisto – täysin erilaiset äänimaailmat","body":"Pianossa, cembalossa, uruissa, Fender Rhodesissa ja harmonikassa on sama selkeä 12 koskettimen oktaavi (7 valkoista, 5 mustaa), joten yksi soittaja hallitsee yhtä aikaa basson, soinnut ja melodian. Mutta se, mitä sisällä tapahtuu kosketinta painettaessa, on fysikaalisesti kuin yö ja päivä."},"items":[{"name":"Piano ja konserttiflyygeli","tag":"Lyödyt kielet (vasarakoneisto)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 kosketinta • 27,5 – 4 186 Hz)","tuning":"Tasavireinen, venytetty viritys (~230 kieltä)","role":"Klassisen, jazzin, popin ja laulunteon yleissoitin","earTip":"Selkeä, dynaaminen vasaran isku ja pitkä, luonnollinen vaimeneminen – valtavan ilmeikäs kuiskauksesta jylinään.","desc":"Huovalla päällystetyt vasarat <strong>lyövät</strong> kireitä teräskieliä (jopa 3 samaan vireeseen viritettyä kieltä säveltä kohti!) ja ponnahtavat heti takaisin, jotta kielet soivat vapaasti. Oikea <em>kaikupedaali</em> nostaa kaikki sammuttajat yhtä aikaa, jolloin myös soittamattomat kielet alkavat soida mukana.","demos":[{"label":"Flyygeli (murtosointu pedaalilla)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cembalo","tag":"Näpätyt kielet (sulkakynnet / plektrat)","tagClass":"tag-sage","range":"F₁ – f³","tuning":"Usein historiallisia virityksiä (Werckmeister / Vallotti)","role":"Barokin basso continuo ja napakka, hopeinen aluke","earTip":"Metallinen, hopeinen ja nopea näppäys, lyhyt sointi ja tuskin lainkaan voimakkuuseroja – erehtymättä barokkia.","desc":"Vasaran sijaan pieni plektra (perinteisesti korpinsulasta, nykyisin Delrinistä) <strong>näppää</strong> kieltä, kun kosketinta painetaan. Sormen voima tuskin vaikuttaa voimakkuuteen – vaihtelu syntyy äänikerroista (4', 8', yhdistimet) ja sointujen ohentamisesta tai täyttämisestä. Runsaasti kirkkaita yläsäveliä.","demos":[{"label":"Cembalon hopeinen sointi","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Urut ja harmoni","tag":"Aerofoni (ilmalaatikot ja äänikerrat)","tagClass":"tag-lilac","range":"Jalkio alas 32':een (C₂ ≈ 16,4 Hz), äänikerrat 1':een asti","tuning":"Huuli- ja kielipillit jalkamitoittain","role":"Mahtava moniäänisyys, joka soi loputtomasti","earTip":"Sävel ei vaimene alukkeen jälkeen, vaan täyttää tilan tasaisella voimalla, kunnes nostat koskettimen.","desc":"Koskettimet ja jalkio avaavat venttiilejä, joista paineilma virtaa satoihin tai tuhansiin metalli- ja puupilleihin. <em>Huulipillit</em> viheltävät kuin jättiläisnokkahuilut; <em>kielipillit</em> särisevät kuin klarinetit tai trumpetit. Sävel soi tasaisella täydellä voimalla siihen hetkeen asti, kun sormesi nousee! <strong>Harmoni</strong> taas soi vapaasti värähtelevillä metallikielillä – se on harmonikan ja huuliharpun sukulainen.","demos":[{"label":"Urut (täysi rekisteröinti)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes ja stagepiano","tag":"Sähkömekaaniset metallikielekkeet","tagClass":"tag-peach","range":"73–88 kosketinta (E₁ – e⁴)","tuning":"Metallikielekkeet mikrofonien yllä","role":"Jazz, neosoul, popballadit ja lo-fi","earTip":"Kellomainen, lämmin aluke (kuin hento metallinen kello) pehmeän perusäänen yllä, usein kevyessä tremolossa.","desc":"Legendaarisessa <strong>Fender Rhodesissa</strong> huopa- tai kumivasarat lyövät oikeita metallikielekkeitä aivan kitaramaisten magneettimikrofonien edessä. Hiljaa soitettuna se hohtaa kristallinpehmeänä; kovempaa soitettuna siitä irtoaa klassinen lämmin ”haukahdus”. Nykyiset stagepianot jäljittelevät Rhodesia, Wurlitzeria ja flyygeliä kannettavassa muodossa.","demos":[{"label":"Fender Rhodes (neosoul-hajotus)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 ja Clavinet","tag":"Äänipyörät, vetotangot ja funkin ikonit","tagClass":"tag-sage","range":"2 sormiota + bassojalkio (C – c⁴)","tuning":"9 vetotankoa + pyörivä Leslie-kaiutin","role":"Gospel, soul, jazztrio, funk ja klassinen rock","earTip":"Terävä, iskevä kosketinnaksahdus alussa, kermaiset urkujen yläsävelet ja Leslie-kaiuttimen pyörivä hohde.","desc":"<strong>Hammond B3</strong> sekoittaa pyörivien äänipyörien sähkömagneettisesti tuottamia siniääniä 9 <em>vetotangolla</em> (urkujen jalkamitoin!) ja lähettää ne pyörivään <em>Leslie-kaiuttimeen</em>. Sähkömekaaninen <strong>Clavinet</strong> lyö oikeita kieliä kumityynyillä – Stevie Wonderin erehtymätön funk-ase.","demos":[{"label":"Hammondin vetotangot (jazzhajotus)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Harmonikka ja bandoneon","tag":"Vapaat kielet + palje","tagClass":"tag-lilac","range":"f – a³ (diskanttikoskettimisto; bassot soivat matalammalta)","tuning":"Vapaakieliset äänikerrat (musettessa usein hieman eri vireessä)","role":"Tango, chanson, maailmanmusiikki, kansanmusiikki ja nykymusiikki","earTip":"Lämmin, hengittävä palkeen ääni, jossa hieman eri vireessä olevat äänikerrat luovat herkän huojunnan (tremolon).","desc":"Kun <em>paljetta</em> vedetään ja työnnetään, ilma virtaa kymmenien pienten vapaasti värähtelevien metallikielten ohi. Kuten jousisoittaja, myös harmonikansoittaja voi voimistaa säveltä sen soidessa (crescendo pidetyllä sävelellä!). Saksassa keksitty <em>bandoneon</em> on tangon koskettava ääni.","demos":[{"label":"Harmonikka (musettemelodia)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Yksi kosketin, neljä fysikaalista maailmaa vertailussa","facts":[{"title":"Verhokäyrä ratkaisee","text":"Kuuntele täsmälleen sama C-duurisointu kaikilla neljällä soittimella: <em>piano</em> lyö ja vaimenee hitaasti, <em>cembalo</em> näppää kirkkaasti ja lyhyesti, <em>urut</em> soivat loputtomasti ja <em>Rhodes</em> soi kellomaisen pehmeästi."},{"title":"Dynamiikka sormista vai ilmasta","text":"Pianossa ja Rhodesissa kosketusnopeus säätää suoraan voimakkuutta. Cembalossa ja uruissa äänikerrat muuttavat täyteläisyyttä, ja harmonikassa palkeen paine muovaa jokaista fraasia."}],"demos":[{"label":"Piano (C-duuri)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cembalo (C-duuri)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Urut (C-duuri)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C-duuri)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Näppäilysoittimet ja kitarat","subtitle":"Nailon, teräs, mikrofonit, sähköbasso, harppu ja maailman näppäilysoittimet","intro":{"tag":"Kielen näppäys","tagClass":"tag-sage","chip":"Terävä aluke ja luonnollinen vaimeneminen","heading":"Näppäyskohta muuttaa sointia","body":"Kun kieltä näpätään sormenpäällä, kynnellä tai plektralla, syntyy iskevä aluke, jonka jälkeen korkeat yläsävelet vaimenevat nopeammin kuin perusääni. Näppää aivan <strong>tallan</strong> vierestä (<em>sul ponticello</em>), niin sointi on kirkas ja metallinen; näppää <strong>otelaudan</strong> päältä (<em>sul tasto</em>), niin se on pyöreä ja harppumaisen lämmin."},"items":[{"name":"Klassinen kitara (nailon) ja teräskielinen akustinen kitara","tag":"Akustiset kaikukopat","tagClass":"tag-peach","range":"E – h² (soiva • kirjoitettu oktaavia ylemmäs)","tuning":"Perusviritys: E – A – d – g – h – e¹","role":"Komppi, sormisoitto, flamenco ja laulunteko","earTip":"Nailon kuulostaa pehmeältä, pyöreältä ja puumaiselta; teräskielet soivat selvästi kirkkaammin, pidempään ja metallisemmin.","desc":"Nailonkielisen <em>klassisen kitaran</em> viehätys on lempeässä lämmössä, moniäänisyyden selkeydessä ja pehmeässä kosketuksessa. <em>Teräskielisessä akustisessa kitarassa</em> kielten jännite on suurempi, ja sen kimaltelevat komppisoinnut erottuvat puhtaasti tiheästäkin miksistä.","demos":[{"label":"Klassinen kitara (nailon, lämmin)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Teräskielinen akustinen kitara (kirkas)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Sähkökitara ja signaaliketju","tag":"Magneettimikrofonit + vahvistin","tagClass":"tag-lilac","range":"E – e⁴ (soiva • kirjoitettu oktaavia ylemmäs; lisäksi venytykset ja huiluäänet)","tuning":"E – A – D – G – H – E (myös drop-viritykset)","role":"Funkriffit, helisevä puhdas sointi, särö ja laulavat soolot","earTip":"Puhtaana se helisee kristallinkirkkaasti ja suoraan; overdrivella tai säröllä tiheät yläsävelet muuttavat sävelet laulaviksi rockriffeiksi.","desc":"Lankkurunkoinen sähkökitara ei itsessään juuri soi akustisesti: lankakelat (<em>mikrofonit</em>) muuttavat teräskielten värähtelyn sähköksi. <strong>Yksikelaiset mikrofonit</strong> (Strat/Tele) kuulostavat napakoilta ja lasimaisilta; kaksikelaiset <strong>humbuckerit</strong> (Les Paul) poistavat hurinan ja tuovat täyteläistä, kermaista keskialuetta – ja vahvistin, särö ja tehosteet herättävät ne eloon.","demos":[{"label":"Sähkökitara puhtaana (kvarttihajotus)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Sähkökitara säröllä (rockriffi)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Sähköbasso (4- ja 5-kielinen sekä nauhaton)","tag":"Silta basarin ja harmonian välillä","tagClass":"tag-sage","range":"E₁ (5-kielisessä H₂) – g¹ (soiva • kirjoitettu oktaavia ylemmäs)","tuning":"E₁ – A₁ – D – G","role":"Grooven ankkuri rumpujen kanssa, harmonian pohja kaikissa tyyleissä","earTip":"Tukeva, selkeärajainen matala aluke oktaavia kitaran alapuolella – yhdistää rytmin ja sointujen pohjasävelet yhdeksi ankkuriksi.","desc":"Viritetty oktaavia kitaran alapuolelle, samoin kuin kontrabasso – mutta nauhat takaavat puhtaan vireen. Sormin näpättynä se hohtaa pyöreänä ja täyteläisenä; plektralla se puree läpi rockmiksistä; <strong>slap ja pop</strong> (peukalon isku + napsautettu kieli) sytyttää funkin; ja <em>nauhaton basso</em> liukuu sulavasti kuin laulaen vibraton kanssa.","demos":[{"label":"Sähköbasson groove (oktaavi ja kvintti)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Konserttiharppu (kaksoispedaaliharppu)","tag":"47 kieltä ja 7 kaksoispedaalia","tagClass":"tag-peach","range":"Ces₁ – ges⁴ (yli 6,5 oktaavia)","tuning":"Diatoninen (punainen = C, sininen/musta = F)","role":"Hohtavat glissandot, murtosoinnut ja orkesterin hehku","earTip":"Painoton, kellomainen, virtaava helinä, joka soi pitkään – harpun glissandoissa erehtymätön.","desc":"Konserttiharpun 47 kielestä jokainen vastaa yhtä diatonista asteikon säveltä. Seitsemän jalkapedaalia, joissa on kolme lovea (♭, ♮, ♯), virittää mekaanisesti hetkessä saman nimiset sävelet kaikissa oktaaveissa – siksi hohtava glissando kaikkien kielten yli voi soida yhtenä sointuna.","demos":[{"label":"Harpun glissando (pentatoninen)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandoliini ja banjo","tag":"Pienet folk- ja akustiset värit","tagClass":"tag-sage","range":"d – a³ (banjo alkaen d, mandoliini g, ukulele c¹)","tuning":"Ukulele: g¹–c¹–e¹–a¹ • Mandoliini: kuten viulu","role":"Aurinkoinen säestys, bluegrass, folk ja indiepop","earTip":"Ukulele on kevyt, korkea ja ilmava; mandoliini hohtaa kaksoiskielten tremolossa; banjo napsahtaa kirkkaasti rumpukalvoltaan.","desc":"Havaijilaisessa <strong>ukulelessa</strong> on 4 pehmeää nailonkieltä, eivätkä ne ole korkeusjärjestyksessä (ylin kieli on viritetty korkeaksi!). <strong>Mandoliinissa</strong> on neljä teräskieliparia, jotka viritetään kuten viulu. <strong>Banjossa</strong> talla värähdyttää kireää rumpukalvoa – siitä syntyy sen hyvin suora, napakka sointi.","demos":[{"label":"Ukulele (aurinkoinen näppäily)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (napakka helähdys)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Maailman näppäilysoittimia: ud, sitar ja koto","tag":"Maailman kieliperinteet","tagClass":"tag-lilac","range":"Noin D – g² (perinteen mukaan)","tuning":"Ud: nauhaton (maqam) • Sitar: myötäsoivat kielet","role":"Arabialainen maqam-musiikki, intialaiset ragat ja japanilainen klassinen musiikki","earTip":"Ud kuulostaa nauhattomana lämpimältä, pyöreältä ja puumaiselta; sitar surisee hohtavin yläsävelin myötäsoivien kielten päällä.","desc":"Nauhaton arabialainen <strong>ud</strong> on eurooppalaisen luutun esi-isä – sileällä otelaudalla voi soittaa neljäsosasävelaskelia ja neutraaleja terssejä. Intialaisessa <strong>sitarissa</strong> on lisäksi jopa 13 myötäsoivaa kieltä, jotka kutovat hohtavan yläsävelverhon. Japanilaisessa <strong>kotossa</strong> näpätään 13 pitkää silkki- tai nailonkieltä, joilla on siirrettävät tallat.","demos":[{"label":"Ud (lämmin maqam-fraasi)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Kuule näppäyskohdan ero: sul tasto ja sul ponticello","facts":[{"title":"Sul tasto (otelaudan päällä)","text":"Kun kieltä näpätään läheltä sen keskikohtaa, perusääni ja lämpimät alimmat yläsävelet korostuvat – sointi on pyöreä, kellomainen ja lempeä."},{"title":"Sul ponticello (lähellä tallaa)","text":"Kun kieltä näpätään aivan tallan vierestä, korkeat yläsävelet heräävät – täsmälleen sama sävel muuttuu kirkkaaksi, metalliseksi, ohueksi ja leikkaavaksi."}],"demos":[{"label":"Sul tasto (pehmeä, otelaudan päällä)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (kirkas, tallan vieressä)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektroniset ja studiosoittimet","subtitle":"Syntetisaattorin rakennuspalat, FM, samplerit, tehosteet ja DAW","intro":{"tag":"Äänisuunnittelu ja tuotanto","tagClass":"tag-sage","chip":"Elektrofoninen ja digitaalinen","heading":"Fyysisestä resonanssista aaltomuodon suoraan muovaamiseen","body":"Akustiset soittimet saavat sointinsa puusta, messingistä tai nahasta. Elektroniset soittimet lähtevät pelkästä sähköjännitteestä tai digitaalisesta aaltomuodosta – voit itse päättää tarkasti, kuinka monta yläsäveltä äänessä on, kuinka nopeasti sävel alkaa ja miten se kehittyy."},"items":[{"name":"Subtraktiiviset syntetisaattorit (analogi ja virtuaalianalogi)","tag":"Oskillaattori + suodin + verhokäyrä","tagClass":"tag-sage","range":"Koko kuuloalue (20 Hz:n alabassosta korkeimpiin ääniin)","tuning":"Voltti/oktaavi tai MIDI (myös mikrotonaalisesti)","role":"Valtavat bassot, sahalaitasoolot ja täyteläiset analogimatot","earTip":"Täyteläinen, yläsävelrikas ydin, joka liukuu portaatta tummasta ja vaimeasta säteileväksi, kun resonoiva suodin avautuu ja sulkeutuu.","desc":"Minimoogin klassinen rakenne: <strong>1. Oskillaattori (VCO)</strong> tuottaa yläsävelrikkaita raaka-aaltomuotoja, kuten <em>sahalaita-aallon</em> (kaikki osasävelet – täyteläinen ja jousimainen), <em>kanttiaallon ja pulssin</em> (kanttiaallossa vain parittomat osasävelet, kapeampi pulssi tuo mukaan parillisia – ontosta nasaaliin) tai <em>kolmio- ja siniaallon</em> (puhdas/alabasso). <strong>2. Suodin (VCF)</strong> muotoilee kirkkautta <em>rajataajuuden (cutoff)</em> ja <em>resonanssin</em> liikkeillä! <strong>3. Verhokäyrä (ADSR)</strong> muotoilee vaiheet attack, decay, sustain ja release.","demos":[{"label":"Sahalaitasoolo (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Suotimen liuku (cutoff + resonanssi)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Lämmin analogimatto","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, wavetable- ja granulaarisynteesi","tag":"Digitaaliset äänimaailmat","tagClass":"tag-lilac","range":"Puhtaista sävelistä eläviin elokuvallisiin kudoksiin","tuning":"Digitaalisen tarkka / vapaasti viritettävä","role":"80-luvun lasikellot ja sähköpianot, moderni basso ja äänimaisemat","earTip":"Lasimaiset, kellomaiset tai metallisesti hohtavat yläsävelet, jotka muuttuvat nopeasti alukkeen aikana.","desc":"<strong>FM-synteesi</strong> (legendaarinen Yamaha DX7) moduloi yhden aallon taajuutta toisella äänitaajuudella – siitä syntyy jäisiä metallikelloja, napakoita 80-luvun sähköpianoja ja kumisia slap-bassoja ilman suodinta. <strong>Wavetable-syntetisaattorit</strong> liukuvat sulavasti aaltomuodosta toiseen, ja <strong>granulaarisyntetisaattorit</strong> pilkkovat äänitteen pieniksi 10–50 ms:n rakeiksi ja kutovat ne uudelleen hohtaviksi pilviksi.","demos":[{"label":"FM-kellot / DX7-luonne","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Leijuva matto","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplerit, Mellotron ja rumpukoneet (808 / 909 / MPC)","tag":"Samplaus ja askelsekvensointi","tagClass":"tag-peach","range":"Koko sävelala näytteen nopeutta muuttamalla","tuning":"Soitettavissa kromaattisesti koskettimilla ja padeilla","role":"Hiphop, house, techno, popbiitit ja orkesterijäljitelmät","earTip":"808-alabassolinjan tunnistat pyöreästä, syvästä siniäänestä ja lyhyestä basarin iskusta aivan alussa.","desc":"<strong>Sampleri</strong> tallentaa minkä tahansa todellisen äänen – kuoron, vinyylibreikin, askeleet – ja jakaa sen koskettimistolle (edelläkävijänä nauhoihin perustuva <em>Mellotron</em>!). Klassiset rumpukoneet, kuten Rolandin <em>TR-808</em>, antoivat meille ikoniset synteettiset virvelit, taputukset ja lehmänkellot – ja kun sen vaimeneva siniääninen basari venytetään pitkäksi, siitä syntyy modernin hiphopin ja trapin alabassomelodia!","demos":[{"label":"Kuuntele 808-alabassolinja","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Tehosteet ja äänen muokkaus (kaiku, viive, chorus, särö)","tag":"Tila, liike ja kyllästys","tagClass":"tag-lilac","range":"Minkä tahansa signaalin jälkeen – akustisen tai elektronisen","tuning":"Kuivan ja märän sekoitussuhde","role":"Tilan syvyys, rytmiset kaiut ja sointiväri","earTip":"Kaiku kietoo sävelen pehmeään tilan häntään; viive toistaa sen selvästi rytmisenä kaikuna.","desc":"Tehosteista on tullut soittimia: <strong>kaiku (reverb)</strong> jäljittelee todellisia tiloja kodikkaasta huoneesta valtavaan katedraaliin. <strong>Viive (delay)</strong> luo rytmisiä kaikuja. <strong>Chorus ja phaser</strong> hohtavat pienten ajan ja vaiheen siirtojen ansiosta, ja <strong>saturaatio ja overdrive</strong> lisäävät lämpimiä, karheita yläsäveliä.","demos":[{"label":"Kuiva ääni","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Kaiku (tila)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Viive (toisto)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, virtuaalisoittimet ja studiomiksi","tag":"Modernin studion työpöytä","tagClass":"tag-sage","range":"Tietokoneeseen perustuva musiikkiympäristö","tuning":"Reaaliaikainen sävelkorkeus ja automaatio","role":"Säveltäminen, sovittaminen, miksaus ja masterointi","earTip":"Hyvä miksi tuntuu selkeältä ja avoimelta, koska EQ, kompressio ja panorointi antavat jokaiselle äänelle oman paikan.","desc":"Nykyaikainen <em>digitaalinen äänityöasema (DAW)</em> kokoaa nauhurit, laiteräkit ja kokonaiset virtuaaliorkesterit yhdelle näytölle. <strong>MIDIllä</strong> ohjaat ohjelmistosyntetisaattoreita ja gigatavujen näytekirjastoja, <strong>taajuuskorjaimella (EQ)</strong> muotoilet taajuustilaa, <strong>kompressorilla</strong> hillitset huippuja ja <strong>automaatiolla</strong> pidät kappaleen elossa.","demos":[{"label":"Kuuntele lämmin syntetisaattorikerros","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Jokaisen syntetisaattorin 4 perusosaa","facts":[{"title":"1. Oskillaattori (OSC)","text":"Tuottaa raaka-aaltomuodon (sini, kolmio, sahalaita, kantti) ja määrää sävelkorkeuden ja yläsävelten lähtökohdan."},{"title":"2. Suodin (VCF)","text":"Veistää kirkkautta kuin taltta: alipäästösuodin karsii diskanttia, ja <em>resonanssi</em> korostaa rajataajuutta."},{"title":"3. Verhokäyrä (ADSR)","text":"Muotoilee voimakkuutta tai suodinta ajassa: <em>attack</em> (nousu), <em>decay</em> (lasku), <em>sustain</em> (pito) ja <em>release</em> (vaimeneminen)."},{"title":"4. LFO (modulaatio)","text":"Hidas, kuulumaton oskillaattori (0,1–10 Hz), joka liikuttaa rytmisesti sävelkorkeutta (vibrato), voimakkuutta (tremolo) tai suotimen rajataajuutta."}]}},"ensembles":{"title":"Orkesterit, bändit ja yhtyeet","subtitle":"Miksi kymmenet soittimet kuulostavat yhdessä selkeiltä eivätkä puuroudu","intro":{"tag":"Sovitus ja taajuustila","tagClass":"tag-peach","chip":"Soinnin työnjako","heading":"Hyvän soitinnuksen salaisuus: taajuus + tehtävä","body":"Kun 80 orkesterisoittajaa tai 5 rockbändin jäsentä soittaa yhtä aikaa, jokainen soitin tarvitsee oman <strong>taajuuskaistansa</strong> (bassot, keskialue, diskantti) ja selvän <strong>rytmisen tai harmonisen tehtävän</strong>. Jokainen klassinen kokoonpano on kehittynyt ratkaisemaan juuri tämän pulman."},"items":[{"name":"Sinfoniaorkesteri (~70–100 soittajaa)","tag":"4 klassista ryhmää","tagClass":"tag-peach","range":"Kontrabasson syvyyksistä pikkolon loistoon (~29 Hz – > 4 kHz)","tuning":"Viritysääni a¹ = 440–443 Hz","role":"Valtava dynamiikka ja orkesterin väripaletti","earTip":"Leveä, pitkä jousimatto perustana, sen päällä puupuhaltimien selkeät värit ja vaskien säteilevät huipennukset.","desc":"Miksi yli 50 jousisoittajaa istuu vain 2–4 puhaltajan rinnalla kutakin soitinta kohti? Koska yksi trumpetti kuuluu suoraan kymmenen viulun läpi! Suuret jousiryhmät kutovat lämpimän, kannattelevan <em>kudoksen</em>, puupuhaltimet piirtävät ketteriä melodioita yksittäisinä ääninä, vasket nostavat komeat huipennukset ja patarummut ja lyömäsoittimet luovat dramatiikkaa.","demos":[{"label":"Jousimatto + vaskifanfaari","ensembleKey":"ens-orchestra"}]},{"name":"Kamarimusiikki (jousikvartetti ja puhallinkvintetti)","tag":"Solistinen läpikuultavuus","tagClass":"tag-sage","range":"4–5 tasavertaista ääntä","tuning":"Puhdas intonaatio yhteissoitossa","role":"Läheistä yhteissoittoa kuin neliäänisessä kuorossa (SATB)","earTip":"Jokaista ääntä voi seurata kristallinkirkkaasti – kuin neljän tasavertaisen läheistä keskustelua.","desc":"Klassinen <strong>jousikvartetti</strong> (2 viulua, alttoviulu, sello) vastaa neliäänistä kuoroa: yhtenäinen sointi, terävä selkeys ja ketterä kontrapunkti. <strong>Puhallinkvintetti</strong> (huilu, oboe, klarinetti, fagotti + käyrätorvi!) on täsmälleen päinvastainen – viisi erilaista ääntä, jotka lämmin käyrätorvi sulattaa yhteen.","demos":[{"label":"Jousikvartetti (4 ääntä kasvaa yhteen)","ensembleKey":"ens-quartet"}]},{"name":"Big band ja jazzkokoonpano","tag":"Rytmiryhmä ja puhallinsektio","tagClass":"tag-lilac","range":"Tiivis jazzin sektiokirjoitus (block voicing)","tuning":"Swingfraseeraus sekä kutsu ja vastaus","role":"Eteenpäin vievä walking bass ja rummut pinottujen puhaltimien alla","earTip":"Ride-symbaalin ja walking bassin jatkuva swingsyke tiiviiden, synkopoitujen puhallinaksenttien alla.","desc":"Big band jakautuu selvästi kahtia: <strong>rytmiryhmä</strong> (rummut, kontra- tai sähköbasso, piano, kitara) tuottaa jatkuvan grooven, swingin ja soinnut, ja <strong>puhallinsektio</strong> (5 saksofonia, 4 pasuunaa, 4 trumpettia) heittelee iskeviä jazzhajotuksia (kuten <em>drop 2 -sointuja</em>) jännittävänä kutsuna ja vastauksena.","demos":[{"label":"Big band (walking bass + puhallinsektio)","ensembleKey":"ens-bigband"}]},{"name":"Moderni pop-, rock- ja funkbändi","tag":"Selkeä työnjako","tagClass":"tag-peach","range":"Alabassosta laulun läsnäoloon ja ilmaan","tuning":"Basari ja basso lukittuvat yhteen","role":"Tiivis groove, mieleen jäävät koukut ja laulu selvästi keskiössä","earTip":"Basari ja sähköbasso hitsaavat pohjan yhteen, virveli merkitsee 2:n ja 4:n, ja koskettimet ja kitarat täyttävät keskialueen mutta jättävät tilaa laululle.","desc":"<strong>Basari + sähköbasso (tai 808)</strong> lukittuvat yhteen matalalla (40–250 Hz). <strong>Virveli ja hi-hat</strong> napsauttavat rytmin kehyksen. <strong>Kitarat, koskettimet tai syntetisaattorit</strong> täyttävät lämpimän keskialueen (300 Hz – 3 kHz) mutta väistävät säkeistöissä kohteliaasti, jotta <strong>päälaululle</strong> (1–4 kHz) jää avointa hengitystilaa.","demos":[{"label":"Bändigroove (rummut + basso + piano)","ensembleKey":"ens-rockband"}]},{"name":"Kuoro ja lauluyhtye (SATB)","tag":"Äänet soittimena","tagClass":"tag-lilac","range":"Bassosta E sopraanon c³:een (SATB)","tuning":"Joustava, puhdas intonaatio ilman kiinteitä koskettimia","role":"Saumaton sointujen yhteissointi, sanat ja inhimillinen lämpö","earTip":"Sopraanon, alton, tenorin ja basson saumaton yhteissointi – a cappella usein puhtaampi ja säteilevämpi kuin mikään kosketinsoitin.","desc":"Sekakuoro jakautuu jousikvartetin tavoin neljään äänialaan (<strong>sopraano, altto, tenori, basso</strong>). Koska ihmisäänen sävelkorkeutta voi säätää portaattomasti, puhtaat terssit ja kvintit lukittuvat ilman huojuntaa – sen hohteen kuulee selvimmin barbershop- ja a cappella -laulussa.","demos":[{"label":"SATB-kuoro (basso → sopraano)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Selkeän yhteissoiton kultaiset säännöt","facts":[{"title":"Anna jokaiselle oma taajuuskerros","text":"Jos basso, pianon vasen käsi ja pasuuna soittavat kaikki tiiviitä sointuja alle 150 Hz:n alueella, tuloksena on heti puuroa. Hyvä sovitus jakaa bassot, keskialueen ja diskantin selkeästi."},{"title":"Kysymys ja vastaus (call & response)","text":"Kaikki eivät soita taukoamatta, vaan ryhmät vuorottelevat: kun laulu kantaa melodiaa, puhaltimet lepäävät – ja tarttuvat vuoroonsa laulun taukojen aikana."},{"title":"Lavan ja stereokuvan syvyys","text":"Konserttisalissa hiljaisemmat jouset istuvat edessä, voimakkaat vasket ja lyömäsoittimet takana; studiossa panorointi jakaa soittimet vasemmalle, keskelle ja oikealle."}]}}};
const MODES_ENCYCLOPEDIA_FI = [{"id":"lydian","name":"Lyydinen","family":"major","familyLabel":"Duuriperhe","brightness":"1 / 7 • Säteilevä ja leijuva","badgeClass":"badge-peach","rootLabel":"C","stammton":"Duuriasteikon 4. moodi (kuin C-duuri alkaen sävelestä F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"1 – 1 – 1 – ½ – 1 – 1 – ½","charNote":"Ylinouseva kvartti (♯4, esim. Fis C:n päällä)","vamp":"I – II (C – D)","desc":"Seitsemästä diatonisesta moodista kirkkain. Kun kvartti nostetaan ♯4:ksi, klassinen puolisävelaskeleen kitka suureen terssiin katoaa – siitä lyydinen saa painottoman, unenomaisen ja elokuvallisen leijuntansa.","usage":"<strong>Käyttö musiikissa:</strong> Ihmetyksen, scifin ja elokuvamusiikin suosikki (John Williams <em>E.T.</em>, <em>Simpsonit</em>-tunnari, Danny Elfman), ilmeikäs soolokitara (Joe Satriani, Steve Vai) ja jazzin leijuvat Maj7(♯11)-soinnut.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jooninen (duuri)","family":"major","familyLabel":"Duuriperhe","brightness":"2 / 7 • Tasapainoinen ja selkeä","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. moodi – tuttu duuriasteikkomme (C-duuri)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"1 – 1 – ½ – 1 – 1 – 1 – ½","charNote":"Puhdas kvartti (4) + voimakas johtosävel (7 → 1)","vamp":"I – IV – V – I","desc":"Klassinen duuri. Asteiden 4 ja 7 välinen tritonus purkautuu puhtaasti perussäveleen ja terssiin – tuloksena on erehtymätön vakaus, selkeys ja purkaus.","usage":"<strong>Käyttö musiikissa:</strong> Länsimaisen funktionaalisen harmonian, klassisten sinfonioiden, nostattavien popkertosäkeiden ja kansansävelmien tukipilari aina, kun selkeys ja ilo ovat pääasia.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Miksolyydinen","family":"major","familyLabel":"Duuriperhe","brightness":"3 / 7 • Maanläheinen ja eteenpäin vievä","badgeClass":"badge-peach","rootLabel":"C","stammton":"Duuriasteikon 5. moodi (kuin C-duuri alkaen sävelestä G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"1 – 1 – ½ – 1 – 1 – ½ – 1","charNote":"Pieni septimi (♭7, esim. B C:n päällä)","vamp":"I – ♭VII (C – B)","desc":"Duurimoodi, joka vaihtaa jäykän klassisen johtosävelen rentoon ♭7:ään – heti syntyy bluesmainen, omapäinen rockgroove.","usage":"<strong>Käyttö musiikissa:</strong> Klassisen rockin, funkin, kelttiläisen kansanmusiikin ja reggaen hallitseva moodi (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) ja jazzin perusasteikko dominanttiseptimisoinnuille (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Doorinen","family":"minor","familyLabel":"Molliperhe","brightness":"4 / 7 • Samettinen ja groovaava","badgeClass":"badge-lilac","rootLabel":"C","stammton":"Duuriasteikon 2. moodi (kuin C-duuri alkaen sävelestä D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"1 – ½ – 1 – 1 – 1 – ½ – 1","charNote":"Suuri seksti mollissa (♮6, esim. A C:n päällä)","vamp":"i – IV (Cm – F)","desc":"Täsmälleen kirkkausjanan keskellä: pieni terssi ja pieni septimi, joita kirkastaa sielukas suuri seksti (♮6). Viileä, tyylikäs, ei koskaan liian surullinen – pelkkää liikettä eteenpäin.","usage":"<strong>Käyttö musiikissa:</strong> Funkin, soulin, modaalisen jazzin ja progen kiistaton suosikki (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) sekä kelttiläiset kansansävelmät.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Aiolinen (luonnollinen molli)","family":"minor","familyLabel":"Molliperhe","brightness":"5 / 7 • Vakava ja kaihoisa","badgeClass":"badge-sage","rootLabel":"C","stammton":"Duuriasteikon 6. moodi (kuin C-duuri alkaen sävelestä A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"1 – ½ – 1 – 1 – ½ – 1 – 1","charNote":"Pieni seksti (♭6, esim. As) + pieni septimi (♭7)","vamp":"i – ♭VI – ♭VII (Cm – As – B)","desc":"Luonnollinen molli. Kun seksti tummuu ♭6:ksi vain puolisävelaskeleen päähän kvintistä, syntyy suurta paatosta, dramatiikkaa ja hyvin hellää kaipuuta.","usage":"<strong>Käyttö musiikissa:</strong> Kaikkialla rockballadeissa, popin mollihiteissä (Adele, <em>All Along the Watchtower</em>), R&amp;B:ssä ja mahtipontisissa elokuvatrailereissa. Toisin kuin doorisen kirkas ♮6, ♭6 huokaa pehmeästi alas kvinttiin.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Fryyginen","family":"minor","familyLabel":"Molliperhe","brightness":"6 / 7 • Synkkä ja eksoottinen","badgeClass":"badge-lilac","rootLabel":"C","stammton":"Duuriasteikon 3. moodi (kuin C-duuri alkaen sävelestä E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½ – 1 – 1 – 1 – ½ – 1 – 1","charNote":"Pieni sekunti heti perussävelen yläpuolella (♭2, esim. Des → C)","vamp":"i – ♭II (Cm – Des)","desc":"Terävä puolisävelaskeleen kitka heti toonikan yläpuolella luo salaperäisyyttä ja espanjalais-itämaista tunnelmaa. ♭2 nojaa suoraan takaisin perussäveleen.","usage":"<strong>Käyttö musiikissa:</strong> Espanjalaisen flamencon sielu (usein suuren terssin kanssa, <em>fryyginen dominantti</em>), heavy metal ja djent (Metallica), synkät trap-biitit ja jännittävä trillerimusiikki.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrinen","family":"minor","familyLabel":"Molliperhe","brightness":"7 / 7 • Vähennetty ja epävakaa","badgeClass":"badge-lilac","rootLabel":"C","stammton":"Duuriasteikon 7. moodi (kuin C-duuri alkaen sävelestä H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½ – 1 – 1 – ½ – 1 – 1 – 1","charNote":"Vähennetty kvintti (♭5, esim. Ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Des)","desc":"Ainoa diatoninen moodi, jossa perussävelen yllä ei ole vakaata puhdasta kvinttiä. Toonikan sointu on itsessään vähennetty tai puolivähennetty (m7♭5) ja täynnä levottomuutta.","usage":"<strong>Käyttö musiikissa:</strong> Harvinainen koko kappaleen sävellajina (esim. Björkin <em>Army of Me</em> -tunnelma, progemetalli), mutta välttämätön jazzissa puolivähennettyjen sointujen päällä (iiø7 mollin kuluissa ii–V–i) ja jännitysmusiikissa.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Harmoninen molli (lisämuunnelma)","family":"variant","familyLabel":"Mollin muunnelma","brightness":"Dramaattinen • Klassinen, uusklassinen ja itämainen","badgeClass":"badge-peach","rootLabel":"C","stammton":"Luonnollinen molli, jossa 7. aste on korotettu johtosäveleksi (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"1 – ½ – 1 – 1 – ½ – 1½ – ½","charNote":"Johtosävel (7) + ylinousevan sekunnin väli (♭6 → 7, 3 puolisävelaskelta!)","vamp":"i – V7 (Cm – G7)","desc":"Yhdistää aiolisen synkän ♭6:n ja duurin kirkkaan johtosävelen (7). Niiden väliin avautuu ilmeikäs 3 puolisävelaskeleen hyppy (♭6:sta 7:ään), joka tuo heti mieleen barokin draaman, tangon tai itämaisen koristelun.","usage":"<strong>Käyttö musiikissa:</strong> Antaa mollisävellajeille todellisen duurimuotoisen V7-dominantin (Bach, Mozart, flamenco, Yngwie Malmsteenin kaltainen uusklassinen kitara). Sen 5. moodi on <em>fryyginen dominantti</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodinen molli (jazzmolli)","family":"variant","familyLabel":"Mollin muunnelma","brightness":"Moderni • Film noir, jazz ja fuusio","badgeClass":"badge-sage","rootLabel":"C","stammton":"Kuin duuri, mutta pieni terssi (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"1 – ½ – 1 – 1 – 1 – 1 – ½","charNote":"♭3 sekä korotettu ♮6 ja johtosävel 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Alun perin nousevana muotona tasoittamassa harmonisen mollin suurta hyppyä (alaspäin palattiin luonnolliseen molliin). Moderni jazz käyttää tätä korotettua muotoa molempiin suuntiin itsenäisenä harmonisena maailmana.","usage":"<strong>Käyttö musiikissa:</strong> Synkkä, etsiväelokuvien film noir -sointi (mMaj7) ja jazzin tärkeiden asteikkojen lähtökohta: lyydinen dominantti (4. moodi) ja altered-asteikko (7. moodi).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_FI = [{"id":"key-0","group":"neutral","sigBadge":"0 etumerkkiä","majorName":"C-duuri","minorName":"a-molli","rootMidi":60,"minorMidi":57,"accidentalList":"Ei ylennyksiä eikä alennuksia (vain valkoiset koskettimet)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Klassinen aloitussävellaji pianolla, nokkahuilulla ja äänenavauksessa"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G-duuri","minorName":"e-molli","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: fis (G-duurin johtosävel)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fis°","instrumentTip":"Jousisoittajien (vapaat kielet G/D/A/E) ja akustisen kitaran suosikki"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D-duuri","minorName":"h-molli","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: fis, cis","chords":"I D · ii Em · iii Fism · IV G · V A · vi Hm · vii° Cis°","instrumentTip":"Loistelias, juhlava orkesterisävellaji (barokkitrumpetit, viulu, sello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A-duuri","minorName":"fis-molli","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: fis, cis, gis","chords":"I A · ii Hm · iii Cism · IV D · V E · vi Fism · vii° Gis°","instrumentTip":"Avoin, hehkuva ja vaivaton kitaralla ja jousilla"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E-duuri","minorName":"cis-molli","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: fis, cis, gis, dis","chords":"I E · ii Fism · iii Gism · IV A · V H · vi Cism · vii° Dis°","instrumentTip":"Sähkökitaran, bluesin ja klassisen rockin sävellaji (vapaa matala E-kieli)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"H-duuri (= Ces-duuri)","minorName":"gis-molli (= as-molli)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: fis, cis, gis, dis, ais (enharmonisesti Ces-duuri, 7♭)","chords":"I H · ii Cism · iii Dism · IV E · V Fis · vi Gism · vii° Ais°","instrumentTip":"Pianolla yllättävän mukava sormille, koska kaikki 5 mustaa kosketinta osuvat luonnostaan kohdalleen"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fis-duuri / Ges-duuri","minorName":"dis-molli / es-molli","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (fis, cis, gis, dis, ais, eis) tai 6♭ (b, es, as, des, ges, ces)","chords":"I Fis/Ges · ii Gism/Asm · iii Aism/Bm · IV H/Ces · V Cis/Des · vi Dism/Esm · vii° Eis°/F°","instrumentTip":"Kvinttiympyrässä täsmälleen C-duuria vastapäätä (tritonuksen päässä!). Enharmonian risteys"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Des-duuri (= Cis-duuri)","minorName":"b-molli (= ais-molli)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: b, es, as, des, ges (enharmonisesti Cis-duuri, 7♯)","chords":"I Des · ii Esm · iii Fm · IV Ges · V As · vi Bm · vii° C°","instrumentTip":"Romanttisen pianomusiikin, soulin ja jazzballadien rakastettu sävellaji (samettinen mustilla koskettimilla)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"As-duuri","minorName":"f-molli","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: b, es, as, des","chords":"I As · ii Bm · iii Cm · IV Des · V Es · vi Fm · vii° G°","instrumentTip":"Jazzstandardien, puhallinorkesterien ja R&B-/popballadien suosikki"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Es-duuri","minorName":"c-molli","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: b, es, as","chords":"I Es · ii Fm · iii Gm · IV As · V B · vi Cm · vii° D°","instrumentTip":"Sankarillinen sinfoniasävellaji (Beethovenin Eroica); alttosaksofonin ja vaskien mieluisa alue"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"B-duuri","minorName":"g-molli","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: b, es","chords":"I B · ii Cm · iii Dm · IV Es · V F · vi Gm · vii° A°","instrumentTip":"Jazzin, big bandin, puhallinorkesterien sekä B-trumpettien ja B-klarinettien perussävellaji"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F-duuri","minorName":"d-molli","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: b (h alennettuna b:ksi)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Lämmin, rauhallinen sointi; käyrätorvien, huilujen ja kuorojen mukavuusalue"}];
const CIRCLE_OF_FIFTHS_FI_DATA = {"C":{"sig":"0 etumerkkiä","major":"C-duuri","minor":"a-molli","enharmonic":"","acc":"Ei ylennys- eikä alennusmerkkejä (vain pianon valkoiset koskettimet)","trick":"Kvinttiympyrän nollapiste kello 12:ssa: kaikki kantasävelet vertailukohtana.","vibe":"Avoin ja neutraali: ihanteellinen aloittelijoille, kuorolle ja nuotinlukuun."},"G":{"sig":"1 ylennys (♯)","major":"G-duuri","minor":"e-molli","enharmonic":"","acc":"1♯: Fis (G:n johtosävel)","trick":"Viimeinen ylennys (Fis) + 1 puolisävelaskel ylös = G-duuri.","vibe":"Avoin ja soiva akustisella kitaralla, jousilla sekä folkissa ja popissa."},"D":{"sig":"2 ylennystä (♯)","major":"D-duuri","minor":"h-molli","enharmonic":"","acc":"2♯: Fis, Cis","trick":"Viimeinen ylennys = Cis → 1 puolisävelaskel ylös = D-duuri.","vibe":"Säteilevä sävellaji jousille, rockille ja orkesterille."},"A":{"sig":"3 ylennystä (♯)","major":"A-duuri","minor":"fis-molli","enharmonic":"","acc":"3♯: Fis, Cis, Gis","trick":"Viimeinen ylennys = Gis → 1 puolisävelaskel ylös = A-duuri.","vibe":"Lämmin ja kirkas kitaralla, viululla ja laulussa."},"E":{"sig":"4 ylennystä (♯)","major":"E-duuri","minor":"cis-molli","enharmonic":"","acc":"4♯: Fis, Cis, Gis, Dis","trick":"Viimeinen ylennys = Dis → 1 puolisävelaskel ylös = E-duuri.","vibe":"Sähkökitaran, bluesin ja klassisen rockin kotikenttä."},"B":{"sig":"5 ylennystä (♯) / 7♭","major":"H-duuri","minor":"gis-molli","enharmonic":"Enharmonisesti: Ces-duuri (7♭) / as-molli","acc":"5♯: Fis, Cis, Gis, Dis, Ais","trick":"Viimeinen ylennys = Ais → 1 puolisävelaskel ylös = H-duuri.","vibe":"Istuu yllättävän mukavasti sormiin pianolla (käyttää kaikkia 5:tä mustaa kosketinta)."},"F#":{"sig":"6 ylennystä / 6 alennusta","major":"Fis-duuri","minor":"dis- / es-molli","enharmonic":"Enharmoninen silta kello 6:ssa: Fis-duuri (6♯) kuulostaa täsmälleen samalta kuin Ges-duuri (6♭: Ges–As–B–Ces–Des–Es–F).","acc":"6♯: Fis, Cis, Gis, Dis, Ais, Eis  (tai 6♭: B, Es, As, Des, Ges, Ces)","trick":"Suoraan C-duuria vastapäätä (tritonuksen napa!): tästä eteenpäin alennusmerkit ovat usein helpompia lukea.","vibe":"Runsas, kiiltävä sointiväri, suosittu gospelissa, R&B:ssä ja impressionismissa."},"Db":{"sig":"5 alennusta (♭) / 7♯","major":"Des-duuri","minor":"b-molli","enharmonic":"Enharmonisesti: Cis-duuri (7♯) / ais-molli","acc":"5♭: B, Es, As, Des, Ges","trick":"Toiseksi viimeinen alennus on Des → Des-duuri!","vibe":"Samettinen ja romanttinen, jazzpianistien ja balladien suosikki."},"Ab":{"sig":"4 alennusta (♭)","major":"As-duuri","minor":"f-molli","enharmonic":"","acc":"4♭: B, Es, As, Des","trick":"Toiseksi viimeinen alennus = As → As-duuri.","vibe":"Pehmeä ja leveä: aito klassikko jazzstandardeille, soulille ja puhaltimille."},"Eb":{"sig":"3 alennusta (♭)","major":"Es-duuri","minor":"c-molli","enharmonic":"","acc":"3♭: B, Es, As","trick":"Toiseksi viimeinen alennus = Es → Es-duuri.","vibe":"Jalo ja voimakas vaskille, alttosaksofonille ja sinfoniaorkesterille."},"Bb":{"sig":"2 alennusta (♭)","major":"B-duuri","minor":"g-molli","enharmonic":"","acc":"2♭: B, Es","trick":"Toiseksi viimeinen alennus = B → B-duuri.","vibe":"Big bandin, trumpetin, klarinetin ja modernin jazzin näytössävellaji."},"F":{"sig":"1 alennus (♭)","major":"F-duuri","minor":"d-molli","enharmonic":"","acc":"1♭: B (H alennetaan B:ksi)","trick":"Ainoa, joka opetellaan ulkoa: yksi alennusmerkki avaimen vieressä on aina F-duuri.","vibe":"Lämmin ja maanläheinen, kuorojen, käyrätorven ja folkballadien suosikki."}};
const CIRCLE_ROLES_FI = {"major":{"I":"Toonika","ii":"II aste","iii":"III aste","IV":"Subdominantti","V":"Dominantti","V7":"Dom. 7","vi":"Rinnakkaismolli","vii°":"Väh. johtosävel"},"minor":{"i":"Mollitoonika","ii°":"Vähennetty","III":"Rinnakkaisduuri","iv":"Mollisubdom.","v":"Luonn. dom.","V7":"Harm. dom. 7","VI":"VI aste","VII":"VII aste"}};
registerKnowledgeBundle("fi",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_FI,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_FI,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_FI,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_FI,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_FI,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_FI,"melodyReferenceCopy":MELODY_REFERENCE_COPY_FI,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_FI,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_FI,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_FI,"solfegeSteps":SOLFEGE_STEPS_FI,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_FI,"knowledgeArticles":KNOWLEDGE_ARTICLES_FI,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_FI,"physicsOvertones":PHYSICS_OVERTONES_FI,"categoryHelpGuides":CATEGORY_HELP_GUIDES_FI,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_FI,"instrumentModules":INSTRUMENT_MODULES_DATA_FI,"modesEncyclopedia":MODES_ENCYCLOPEDIA_FI,"keysCircleData":KEYS_CIRCLE_DATA_FI},"renderers":{"arranging":renderArrangingReferenceHTML_FI,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_FI,"instrumentModule":renderInstrumentModuleHTML_FI,"intervalNamingGuide":getIntervalNamingGuideHTML_FI,"keys":renderKeysReferenceHTML_FI,"modes":renderModesReferenceHTML_FI,"notation":renderNotationReferenceHTML_FI,"physics":renderPhysicsReferenceHTML_FI,"rhythmInstruments":renderRhythmInstrumentsHTML_FI,"rhythm":renderRhythmReferenceHTML_FI,"singAndPlay":renderSingAndPlayReferenceHTML_FI,"vocals":renderVocalsReferenceHTML_FI},"circleData":CIRCLE_OF_FIFTHS_FI_DATA,"circleRoles":CIRCLE_ROLES_FI});
