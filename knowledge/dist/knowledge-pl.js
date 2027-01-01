// Lauscher • Wissen (pl) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Czym jest aranżacja?</span>
        <span class="k-ratio-chip">Szkic → Pełne brzmienie</span>
      </div>
      <h4>Sztuka zmieniania pomysłu muzycznego w żywą opowieść</h4>
      <p>
        Jeśli <strong>kompozycja</strong> to fundament i plan utworu (melodia, podstawowe akordy i tekst), to <strong>aranżacja</strong> jest całą architekturą wnętrza, oświetleniem i doborem barw: <em>Kto gra co, w którym momencie, w jakiej oktawie, z jakim rytmem, dynamiką i barwą?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Obsada i instrumentacja</strong>
          Wybór instrumentów lub głosów prowadzących melodię, bas, tło harmoniczne i puls rytmiczny oraz łączenie ich barw.
        </div>
        <div class="physics-fact-item">
          <strong>Forma i dramaturgia</strong>
          Budowanie napięcia od kameralnego wstępu przez zwrotkę aż po punkt kulminacyjny w refrenie i finał.
        </div>
        <div class="physics-fact-item">
          <strong>Rejestry i voicing</strong>
          Rozmieszczenie dźwięków od głębokiego basu po jasne góry tak, by każdy instrument miał własną przestrzeń.
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, faktura i pauzy</strong>
          Decydowanie, kiedy grają wszyscy (<em>tutti</em>), kiedy pojedynczy instrument odpowiada w przerwach wokalu i kiedy cisza buduje emocje.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Cel i zastosowanie</span>
        <span class="k-ratio-chip">Po co aranżujemy?</span>
      </div>
      <h4>Do czego służy aranżacja i kiedy się ją stosuje?</h4>
      <p>
        Ta sama piosenka oparta na czterech akordach może zabrzmieć jako <strong>intymna ballada fortepianowa</strong>, <strong>energetyczny funk</strong>, <strong>czterogłosowy chór a cappella</strong> albo <strong>epicka muzyka filmowa</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Kierowanie uwagi słuchacza:</strong> Ludzkie ucho potrafi świadomie śledzić maksymalnie <strong>2–3 jednoczesne plany muzyczne</strong>. Dobra aranżacja robi miejsce w środkowym paśmie dla głównej melodii.</li>
        <li><strong>2. Przekładanie emocji i stylu:</strong> Smyczki dają ciepło i przestrzeń, krótkie akcenty dęte (<em>brass stabs</em>) dodają energii, a gitara akustyczna tworzy bliskość.</li>
        <li><strong>3. Chronienie ucha przed znużeniem:</strong> Gdy wszystkie instrumenty grają bez przerwy od pierwszego taktu, słuchacz szybko się męczy. Stopniowe dokładanie i odejmowanie warstw utrzymuje świeżość.</li>
        <li><strong>4. Dopasowanie do konkretnego składu:</strong> Zespół szkolny, kwartet smyczkowy, chór SATB, big-band czy solo na gitarze — aranżacja dostosowuje utwór do dostępnych wykonawców.</li>
        <li><strong>5. Klej muzyczny i przejścia:</strong> Przedtakty, przejścia perkusyjne, pochody basu, crescenda i zatrzymania (<em>breaks</em>) spajają części utworu w jedną całość.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Model 4 warstw</span>
        <span class="k-ratio-chip">Podział ról</span>
      </div>
      <h4>4 filary przejrzystej aranżacji</h4>
      <ul class="k-physics-list">
        <li><strong>1. Plan pierwszy (Lead / Melodia):</strong> Wokal lub instrument solowy niosący główny temat.</li>
        <li><strong>2. Fundament (Bas i Groove):</strong> Bas określa prymę harmonii, a perkusja buduje puls rytmiczny.</li>
        <li><strong>3. Poduszka harmoniczna (Pad i Comping):</strong> Długie nuty smyczków, chóru lub rytmiczny akompaniament gitary/pianina w średnicy.</li>
        <li><strong>4. Kontrapunkt i dopowiedzenia (Fills / Ear Candy):</strong> Krótkie motywy pojawiające się dokładnie tam, gdzie główna melodia bierze oddech.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Surowy szkic (melodia i bas)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Pełna aranżacja 4-warstwowa</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Rejestry i voicing</span>
        <span class="k-ratio-chip">Przejrzystość zamiast mułu</span>
      </div>
      <h4>Dlaczego jedne aranżacje brzmią krystalicznie, a inne „muliście”?</h4>
      <ul class="k-physics-list">
        <li><strong>Zasada alikwotów (Na dole szeroko, u góry gęsto):</strong> Poniżej <code>C3</code> ciasne tercje brzmią ciężko i mętnie (<em>Low-Interval Limit</em>). W dole zostaw prymy, kwinty i oktawy, a tercje, septymy i rozszerzenia umieść wyżej.</li>
        <li><strong>Układ skupiony vs rozległy (Drop-2):</strong> Przeniesienie drugiego dźwięku od góry o oktawę w dół natychmiast otwiera przestrzeń akordu.</li>
        <li><strong>Podział rytmiczny:</strong> Instrumenty w podobnym rejestrze powinny grać różnymi wartościami rytmicznymi (np. długie tło smyczków + krótkie szesnastki gitary).</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Muliście: Ciasne tercje nisko w basie</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Przejrzyście: Otwarty voicing studyjny</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Napięcie i dialog</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Jak utrzymać uwagę słuchacza przez cały utwór</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; Response (Zawołanie i odpowiedź):</strong> Instrument odpowiada w pauzach na końcu frazy wokalnej.</li>
        <li><strong>Ruch przeciwny i kontramelodia:</strong> Drugi głos opada, gdy główna melodia wznosi się, albo porusza się podczas długiej nuty wokalu.</li>
        <li><strong>Siła odejmowania („The Drop”):</strong> Nagłe wyciszenie większości ścieżek na jeden takt często daje większe wrażenie niż dodanie kolejnych instrumentów.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (dialog w pauzie)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt w ruchu przeciwnym</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonizacja i lista kontrolna</span>
        <span class="k-ratio-chip">Te same nuty, nowy klimat</span>
      </div>
      <h4>Ta sama melodia w zupełnie nowej szacie harmonicznej</h4>
      <p>
        <strong>Reharmonizacja</strong> pozostawia melodię bez zmian, ale wymienia akordy pod spodem (np. <code>Fmaj7 – Fm6 – Am9</code> zamiast prostego <code>C – G – C</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia na prostych trójdźwiękach (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Ta sama melodia z filmową reharmonizacją</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 pytań kontrolnych do własnej aranżacji:</strong></div>
        <div>1. <strong>Kto ma teraz głos?</strong> W każdej chwili tylko jeden element powinien być na pierwszym planie.</div>
        <div>2. <strong>Gdzie są oddechy?</strong> Umieszczaj dopowiedzenia w pauzach głównej melodii.</div>
        <div>3. <strong>Czy dół pasma jest czysty?</strong> Unikaj ciasnych tercji poniżej <code>C3</code>.</div>
        <div>4. <strong>Czy zwrotka i refren wyraźnie się różnią?</strong> Różnicuj szerokość rejestrów i gęstość rytmu.</div>
        <div>5. <strong>Test wyciszenia (Mute Test):</strong> Jeśli po wyciszeniu ścieżki niczego nie brakuje, nadaj jej wyraźną funkcję lub odważnie ją usuń!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Do Orkiestr i Zespołów →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Do Kadencji i Harmonii →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Do Fizyki i Alikwotów →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Główna idea</span>
        <span class="k-ratio-chip">Kwinta 3:2 • 12 tonacji</span>
      </div>
      <h4>Czym jest Koło kwintowe — i dlaczego się domyka?</h4>
      <p>
        Zaraz po oktawie (<code>2:1</code>) <strong>kwinta czysta (3:2)</strong> jest najsilniejszą relacją akustyczną w muzyce. Jeśli wspinasz się kwintami od <strong>C</strong> (<code>C → G → D → A → E → H → Fis…</code>), w każdym kroku podwyższa się dokładnie jeden dźwięk na nowy dźwięk prowadzący — zgodnie z ruchem zegara przybywa po <strong>jednym krzyżyku (♯)</strong>. Ruch w drugą stronę (kwinty w dół lub <strong>kwarty w górę</strong>: <code>C → F → B → Es → As → Des → Ges</code>) ociepla brzmienie i dodaje po <strong>jednym bemolu (♭)</strong>.
      </p>
      <p>
        Po 6 krokach w każdą stronę strona krzyżyków i bemoli spotykają się na <strong>godzinie 6 (Fis / Ges)</strong>, gdzie w stroju równomiernie temperowanym 6 krzyżyków i 6 bemoli trafia w dokładnie te same klawisze. Po 12 kwintach wracasz do C (<strong>enharmonia</strong>). Zamiast uczyć się 12 osobnych gam na pamięć, dostajesz jedną przejrzystą mapę!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>W prawo (+1 ♯) • Kwintami w górę</h5>
          <p><code>C → G → D → A → E → H → Fis</code><br>Brzmienie stopniowo się rozjaśnia. Kolejność krzyżyków: <code>Fis – Cis – Gis – Dis – Ais – Eis</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>W lewo (+1 ♭) • Kwartami w górę</h5>
          <p><code>C → F → B → Es → As → Des → Ges</code><br>Barwa staje się cieplejsza i miększa. Kolejność bemoli idzie dokładnie wspak: <code>B – Es – As – Des – Ges – Ces</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Jak z niego korzystać</span>
            <span class="k-ratio-chip">Logika tarczy</span>
          </div>
          <h4>Jak odczytać Koło kwintowe w 20 sekund</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Pierścień zewnętrzny = Dur, Pierścień wewnętrzny = Moll równoległy:</strong> Każdy sektor łączy tonację durową z jej <strong>mollem równoległym</strong> dokładnie pod nią (<code>C / am</code>, <code>G / em</code>, <code>D / hm</code>…). Dzielą <em>dokładnie ten sam zestaw 7 dźwięków i znaków przykluczowych</em> — moll zaczyna się po prostu od VI stopnia (3 półtony niżej).</li>
          <li><strong>1-sekundowy trik dla krzyżyków:</strong> Spójrz na <em>ostatni krzyżyk</em> przy kluczu i podnieś go o <strong>półton w górę</strong> — otrzymasz tonikę durową! (np. 2 krzyżyki <code>Fis, Cis</code> → półton nad <code>Cis</code> = <strong>D-dur</strong>).</li>
          <li><strong>1-sekundowy trik dla bemoli:</strong> <em>Przedostatni bemol</em> przy kluczu wprost nazywa tonację durową! (np. 3 bemole <code>B, Es, As</code> → przedostatni = <strong>Es-dur</strong>; zapamiętać trzeba tylko jedno wyjątkowe <code>1♭ = F-dur</code>).</li>
          <li><strong>Czytaj Lewo – Środek – Prawo jak mapę drogową:</strong> Wybrany sektor to Twój dom <code>I</code>. Sąsiad po lewej to zawsze <strong>Subdominanta (IV)</strong>, a sąsiad po prawej — zawsze <strong>Dominanta (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Dlaczego to supermoc</span>
            <span class="k-ratio-chip">Korzyść w praktyce</span>
          </div>
          <h4>Co poprawia się od razu, gdy zrozumiesz Koło?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Gotowa mapa akordów na dżemy i piosenki</strong>
            Spójrz na podświetlony 3-sektorowy klin na tarczy: Twoja tonika plus lewy i prawy sąsiad dają <strong>sześć najważniejszych akordów diatonicznych</strong> tonacji (<code>IV – I – V</code> na zewnątrz + <code>ii – vi – iii</code> wewnątrz)! Tysiące hitów mieszczą się w tym jednym wycinku.
          </div>
          <div class="physics-fact-item">
            <strong>2. Błyskawiczna transpozycja i kapodaster</strong>
            Za wysoko do śpiewania? Obróć cały 3-częściowy klin o jedno pole w lewo lub w prawo — wszystkie relacje zostają bez zmian (<code>I–V–vi–IV</code> w C przenosi się od razu na <code>G–D–Em–C</code> albo <code>F–C–Dm–B</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Płynne i dramatyczne modulacje</strong>
            Sąsiednie sektory różnią się <strong>tylko jednym dźwiękiem</strong> (6 wspólnych z 7!), więc zmiana tonacji w mostku brzmi naturalnie. Przeskok na drugi koniec koła (6 kroków / biegun trytonu) wymienia niemal wszystkie dźwięki — efekt filmowego kontrastu.
          </div>
          <div class="physics-fact-item">
            <strong>4. Szybsze granie ze słuchu i czytanie</strong>
            Widzisz, jak prymy klasycznej sekwencji jazzowej i popowej (<code>iii – vi – ii – V – I</code>) kroczą po kole <em>przeciwnie do wskazówek zegara</em> sektor po sektorze (<code>E → A → D → G → C</code>)? Ucho zaczyna przewidywać ruch basu geometrycznie zamiast zgadywać.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Praktyka</span>
            <span class="k-ratio-chip">Graj i słuchaj</span>
          </div>
          <h4>4 konkretne sposoby ćwiczenia z Kołem</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Wyjdź poza „tylko C i G”:</strong> Weź dowolny nowy riff, skalę czy kadencję i przesuwaj ją każdego dnia o jeden sektor w prawo (<code>C → G → D → A</code>) albo w lewo przez dęte bemole (<code>F → B → Es → As</code>). W 12 dni opanujesz cały gryf lub klawiaturę.</li>
          <li><strong>Słuchaj sekwencji po kole (<code>vi–ii–V–I</code>):</strong> Odliczaj wstecz do godziny 12: każdy akord staje się małą dominantą ciągnącą do kolejnego sektora! Kliknij poniżej, by poczuć tę grawitację w C-dur.</li>
          <li><strong>Pożyczaj sąsiednią barwę (dominanty wtrącone):</strong> Grając w C-dur przed <code>G (V)</code>, zajrzyj krok w prawo po <code>Fis</code> i zmień molowe <code>ii (Dm)</code> w jasne <strong>D7 (V/V)</strong> prowadzące prosto w G!</li>
          <li><strong>Kontrast ciepłych i jasnych kroków:</strong> Skok w lewo (<code>I → IV → ♭VII</code>) daje ciepły, soulowy, rozluźniony klimat; krok w prawo (<code>I → V → V/V</code>) wnosi blask i napęd.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Opadanie kwintowe (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Wzlot w prawo (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_PL(refKey) {
  const mod = INSTRUMENT_MODULES_PL[refKey];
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
        <span class="k-ratio-chip">${item.role.split(" •")[0].split(" (")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">Skala: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Rola:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Praktyka i niuanse brzmienia</span>
        <span class="k-ratio-chip">Pogłębienie</span>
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
function getIntervalNamingGuideHTML_PL() {
  const isDeNotation = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const sym = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol : k => k;
  const activeLabel = isDeNotation ? "Niemieckie (P / G / k)" : "Międzynarodowe (P / M / m)";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Nazwy i skróty</span>
            <span class="k-ratio-chip">Aktywne: ${activeLabel}</span>
          </div>
          <h4>Jak działają symbole interwałów (Litera + Cyfra)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Każdy skrót koduje dwie informacje w dwóch znakach: <strong>cyfra</strong> liczy stopnie gamy od dolnej nuty, a <strong>litera przed nią</strong> określa dokładną szerokość w półtonach.</p>
        <ul class="k-physics-list">
          <li><strong>1. Cyfra (<code>1</code>–<code>9</code>) liczy stopnie skali:</strong> Od <code>1</code> = Pryma (ten sam ton), <code>2</code> = Sekunda, <code>3</code> = Tercja, <code>4</code> = Kwarta, <code>5</code> = Kwinta, <code>6</code> = Seksta, <code>7</code> = Septyma, <code>8</code> = Oktawa aż po <code>9</code> = Nona.</li>
          <li><strong>2. Interwały czyste (<code>P</code> = <em>Perfect</em>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> i <code>P8</code> występują wyłącznie w czystej postaci — nie dzielą się na wielkie i małe.</li>
          <li><strong>3. Pary wielkie i małe (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Każdy z tych pięciu interwałów ma dwie odmiany różniące się o <strong>1 półton</strong>:<br>
            – <strong>Niemieckie (<code>P / G / k</code>):</strong> wielka litera <strong><code>G</code></strong> (<em>Groß</em> = wielki) kontra mała <strong><code>k</code></strong> (<em>klein</em> = mały, np. <code>G3</code> kontra <code>k3</code>).<br>
            – <strong>Międzynarodowe (<code>P / M / m</code>):</strong> wielkie <strong><code>M</code></strong> (<em>Major</em>) oznacza wariant wielki, szerszy; małe <strong><code>m</code></strong> (<em>minor</em>) to wariant mały, o 1 półton węższy (np. <code>M3</code> kontra <code>m3</code>). Wielkość litery zmienia dźwięk!</li>
          <li><strong>4. Tryton (<code>TT</code>):</strong> Dzieli oktawę dokładnie na pół o <strong>6 półtonów</strong> między <code>P4</code> a <code>P5</code> (kwarta zwiększona / kwinta zmniejszona).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Bieżące skróty:</strong> Sekundy: <code>${sym("m2")}</code> (1 pt) vs. <code>${sym("M2")}</code> (2 pt) · Tercje: <code>${sym("m3")}</code> (3 pt) vs. <code>${sym("M3")}</code> (4 pt)</div>
          <div><strong>Przełącznik:</strong> W menu <strong>Ustawienia → Język i notacja → Zapis muzyczny → Symbole interwałów</strong> zawsze możesz zmienić między <strong>Niemieckimi (P / G / k)</strong> a <strong>Międzynarodowymi (P / M / m)</strong>.</div>
        </div>
      </div>
    </details>
  `;
}
function renderKeysReferenceHTML_PL(circleFilter = "all") {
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
}
function renderModesReferenceHTML_PL(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_PL
    : MODES_ENCYCLOPEDIA_PL.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Główna zasada</span>
        <span class="k-ratio-chip">Dwa sposoby porównywania</span>
      </div>
      <h4>Czym są tryby (skale kościelne / modalne)?</h4>
      <p>
        <strong>Modus (tryb)</strong> powstaje wtedy, gdy bierzesz dokładnie ten sam zestaw dźwięków, lecz przenosisz środek ciężkości (<strong>tonikę</strong>) na inną nutę. Na samych białych klawiszach (materiale C-dur) każdy inny punkt startu daje inny układ całych tonów i półtonów: zacznij od <code>D</code> — dostaniesz <em>dorycką</em>, od <code>E</code> — <em>frygijską</em>, od <code>F</code> — <em>lidyjską</em>, od <code>G</code> — <em>miksolidyjską</em>, od <code>A</code> — <em>eolską</em>, od <code>H</code> — <em>lokrycką</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Te same klawisze (skale pokrewne)</h5>
          <p>Wygodne na klawiaturze: „D-dorycka używa tych samych białych klawiszy co C-dur”. Dla ucha bywa jednak zwodnicze, bo pamięć nadal ściąga do C jako domu.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Wspólna tonika (skale jednoimienne)</h5>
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
}
function renderNotationReferenceHTML_PL() {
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
        <span class="k-card-tag tag-peach">1. Pięciolinia</span>
        <span class="k-ratio-chip">Linie i pola</span>
      </div>
      <h4>Jak muzyka zamienia się w współrzędne</h4>
      <p>
        Zapis nutowy działa jak dokładny wykres: <strong>oś pionowa</strong> wskazuje wysokość dźwięku (wyżej = wyższy ton, niżej = głębszy bas), a <strong>oś pozioma</strong> przesuwa czas od lewej do prawej.
      </p>
      <ul class="k-physics-list">
        <li><strong>Zawsze licz od dołu w górę:</strong> Pięciolinia ma <strong>5 linii</strong> (1. na dole, 5. na górze) oraz <strong>4 pola</strong> pomiędzy nimi.</li>
        <li><strong>Naprzemiennie „linia – pole”:</strong> Przejście z linii na sąsiednie pole (lub odwrotnie) odpowiada dokładnie <strong>jednemu krokowi diatonicznemu</strong> (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Po co jest klucz:</strong> Bez klucza linie są bezimienne — to klucz przybija <em>jedną pewną nutę odniesienia</em> na konkretnej linii.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nazwy dźwięków &amp; oktawy</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Które C? Wielka, mała &amp; oktawa „kreślna”</h4>
      <p>
        Siedem dźwięków podstawowych <code>C D E F G A H</code> powtarza się na całej klawiaturze. Sama nazwa „C” mówi więc tylko, <em>który</em> klawisz we wzorze chodzi – ale nie <em>gdzie</em> on leży. Dopiero nazwa z oktawą wskazuje jeden konkretny klawisz: <code>c'</code> (<code>c¹</code>) to nie jakiekolwiek C, lecz środkowe C fortepianu.
      </p>
      <ul class="k-physics-list">
        <li><strong>Oktawa zawsze zaczyna się od C:</strong> każda oktawa obejmuje dźwięki od <code>C</code> do <code>H</code>, a zapis zmienia się dopiero przy następnym C. Dlatego <code>h</code> leży bezpośrednio <em>pod</em> <code>c'</code>, a nie nad nim.</li>
        <li><strong>Wielkie litery = nisko, małe = wyżej:</strong> <strong>oktawa wielka</strong> nazywa się tak, bo jej dźwięki zapisuje się wielkimi literami (<code>C D E … H</code>). Oktawę powyżej zapisuje się małymi literami (<code>c d e … h</code>) – to <strong>oktawa mała</strong>.</li>
        <li><strong>„Kreślna” = licz kreski:</strong> od środkowego C każda wyższa oktawa dostaje jedną kreskę więcej: <code>c'</code> = <em>c razkreślne</em>, <code>c''</code> = <em>c dwukreślne</em>, <code>c'''</code> = <em>c trzykreślne</em>. Zamiast kresek używa się też cyfr w indeksie górnym (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Nazwy pochodzą z dawnej niemieckiej tabulatury organowej, w której nad literami rzeczywiście stawiano kreski.</li>
        <li><strong>Poniżej oktawy wielkiej:</strong> dalej w dół są <strong>oktawa kontra</strong> (<code>C₁</code>) i <strong>oktawa subkontra</strong> (<code>C₂</code>) – tam leżą najniższe dźwięki fortepianu, kontrabasu i organów.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Klucz basowy: C, c, c'</h5>
          <p>Trzy dźwięki C w odstępie oktawy: <code>C</code> na 2. linii dodanej dolnej, <code>c</code> w 2. polu i <code>c'</code> na 1. linii dodanej górnej.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Klucz wiolinowy: c', c'', c'''</h5>
          <p>W kluczu wiolinowym dalej: <code>c'</code> na 1. linii dodanej dolnej, <code>c''</code> w 3. polu i <code>c'''</code> na 2. linii dodanej górnej.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Wszystkie oktawy klawiatury w skrócie:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktawa subkontra</strong> <code>C₂ – H₂</code> (międzynarodowo <code>C0 – B0</code>): tylko trzy najniższe klawisze fortepianu od <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Oktawa kontra</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): najniższe dźwięki basowe, np. <code>E₁</code> kontrabasu i gitary basowej (41 Hz).</li>
        <li><strong>Oktawa wielka</strong> <code>C – H</code> (<code>C2 – B2</code>): np. struna C wiolonczeli i niskie <code>E</code> gitary.</li>
        <li><strong>Oktawa mała</strong> <code>c – h</code> (<code>C3 – B3</code>): główny zakres głosów męskich; najniższy dźwięk skrzypiec to <code>g</code>.</li>
        <li><strong>Oktawa razkreślna</strong> <code>c' – h'</code> (<code>C4 – B4</code>): środkowe C i dźwięk strojenia <code>a'</code> = 440 Hz.</li>
        <li><strong>Oktawa dwukreślna</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): wysokie głosy żeńskie, flet i skrzypce.</li>
        <li><strong>Oktawa trzykreślna</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): pikolo i najwyższe dźwięki sopranu – Królowa Nocy śpiewa aż do <code>f'''</code>.</li>
        <li><strong>Oktawa czterokreślna</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), a nad nią już tylko <code>c'''''</code> (<code>C8</code>) – najwyższy klawisz fortepianu.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Dwa zapisy, ten sam dźwięk:</strong> w Polsce i Niemczech używa się wielkich/małych liter z kreskami (zapis Helmholtza). Międzynarodowo oktawy liczy się cyframi, które też zmieniają się przy C: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Reguła dla małych liter: liczba kresek + 3 = numer oktawy.</div>
        <div><strong>W tej aplikacji:</strong> podpisy pod nutami zależą od ustawienia „Nazewnictwo dźwięków” w ustawieniach aplikacji: „Polska / DE” pokazuje <code>c'</code>, <code>fis''</code>, <code>H</code>, „Międzynarodowy” – <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Uwaga przy keyboardach &amp; DAW:</strong> niektóre programy i instrumenty (np. Ableton Live lub keyboardy Yamaha) nazywają środkowe C nie <code>C4</code>, lecz <code>C3</code>. Jednoznaczny jest numer MIDI: środkowe C to zawsze nuta 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Trzy główne klucze (i klucze specjalne)</span>
        <span class="k-ratio-chip">Wiolinowy • Basowy • Altowy</span>
      </div>
      <h4>Trzy spojrzenia na tę samą klawiaturę</h4>
      <p>
        Pomarańczowa linia wyróżnia <strong>dźwięk orientacyjny</strong> każdego klucza. Zapamiętaj tę jedną latarnię, a sąsiednie stopnie odczytasz błyskawicznie.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Klucz wiolinowy (klucz G)</h5>
          <p>Środek ślimaka otacza <strong>2. linię od dołu = G razkreślne (g¹)</strong>. Standard dla śpiewu (sopran/alt), skrzypiec, fletu, trąbki, gitary i prawej ręki fortepianu.</p>
          <p><strong>Punkty odniesienia (dół → góra):</strong> linie <em>e¹ – g¹ – h¹ – d² – f²</em>; pola <em>f¹ – a¹ – c² – e²</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Posłuchaj nuty g¹</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Klucz basowy (klucz F)</h5>
          <p>Dwie kropki obejmują <strong>4. linię od dołu = F małe (f)</strong>. Podstawa dla lewej ręki fortepianu, wiolonczeli, kontrabasu, gitary basowej, puzonu, fagotu i głosów basowych.</p>
          <p><strong>Punkty odniesienia (dół → góra):</strong> linie <em>G – H – d – f – a</em>; pola <em>A – c – e – g</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Posłuchaj nuty f</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Klucz altowy (klucz C na 3. linii)</h5>
          <p>Środek znaku wskazuje dokładnie <strong>3. (środkową) linię = c razkreślne (c¹)</strong>. Główny klucz altówki w orkiestrze oraz dawnej polifonii.</p>
          <p><strong>Symetria klucza C:</strong> Ponieważ <code>c¹</code> leży idealnie pośrodku, w górę na 4. i 5. linii leżą <em>e¹</em> i <em>g¹</em>, a w dół na 2. i 1. linii <em>a</em> oraz <em>f</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Posłuchaj nuty c¹</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>To samo środkowe c¹ (C4) łączy wszystkie trzy klucze:</strong> w <strong>wiolinowym</strong> siedzi na 1. linii dodanej <em>dolnej</em>, w <strong>altowym</strong> dokładnie w <em>środku (3. linia)</em>, a w <strong>basowym</strong> na 1. linii dodanej <em>górnej</em>!</div>
        <div><strong>Klucze specjalne (przegląd):</strong> <strong>Klucz tenorowy</strong> przesuwa ten sam klucz C na 4. linię (dla wysokich partii wiolonczeli, fagotu i puzonu), a klucze oktawowe (klucz wiolinowy z małą ósemką pod lub nad nim) transponują zapis gitary lub fletu piccolo bez nadmiaru linii dodanych.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Do 3 linii dodanych</span>
        <span class="k-ratio-chip">±3 linie dodane</span>
      </div>
      <h4>Czytaj wysoko i nisko bez powolnego liczenia po jednej linii</h4>
      <p>
        Gdy melodia wchodzi nad 5. lub pod 1. linię, tylko pod samą nutą dorysowuje się krótkie <strong>linie dodane</strong>. Trener obejmuje do <strong>3 linii dodanych w obie strony</strong> — dokładnie tyle, ile spotyka się na co dzień w utworach na fortepian i zespoły.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Klucz wiolinowy: ±3 linie dodane</h5>
          <p>Po lewej: 3., 2. i 1. linia dolna (<code>F3 – A3 – C4</code>); środek: <code>H4</code>; po prawej: 1., 2. i 3. linia górna (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Klucz basowy: głęboki bas i wysoki rejestr</h5>
          <p>W dół 3 linie sięgają przez <code>E2 – C2</code> aż do kontrowego A (<code>A1</code>), a w górę przez środkowe <code>c¹</code> otwierają <code>e¹</code> i <code>g¹</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Zapamiętaj po 2 kotwice poza pięciolinią:</strong> Utrwal 1. i 2. linię dodaną (np. <code>c¹</code> i <code>a</code> pod wiolinowym albo <code>a²</code> i <code>c³</code> nad nim), a nuty na sąsiednich polach odczytasz w ułamku sekundy.</li>
        <li><strong>Widź skoki co drugą linię:</strong> Przeskok z jednej linii dodanej na następną to zawsze <strong>tercja</strong> — dokładnie tak samo, jak buduje się trójdźwięki!</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Znaki chromatyczne i systemy nazw</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs B</span>
      </div>
      <h4>Czarne klawisze, enharmonia i tradycyjna notacja H / B</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ f¹</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ fis¹ / ges¹</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ b¹ (Bb4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Krzyżyk (<code>♯</code>):</strong> Podwyższa dźwięk o dokładnie <strong>1 półton</strong> (na najbliższy klawisz po prawej). Z <code>F</code> robi <code>Fis</code>.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> Obniża dźwięk o dokładnie <strong>1 półton</strong> (w lewo). Z <code>G</code> robi <code>Ges</code>.</li>
            <li><strong>Enharmonia:</strong> Na klawiaturze <code>Fis</code> i <code>Ges</code> to ten sam fizyczny klawisz, lecz zapis w nutach zdradza funkcję harmoniczną.</li>
            <li><strong>Tradycja PL/DE kontra międzynarodowa:</strong> W polskiej i niemieckiej szkole muzycznej biały dźwięk po A nazywa się <strong>H</strong>, a obniżony o półton <strong>B</strong> (w systemie anglosaskim odpowiednio <em>B</em> i <em>B♭</em>). W <em>Ustawieniach</em> możesz dowolnie przełączać oba systemy.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tonacje i znaki przykluczowe</span>
        <span class="k-ratio-chip">Czytanie a vista z ♮</span>
      </div>
      <h4>Gdy znaki przy kluczu obowiązują w całej pięciolinii</h4>
      <p>
        Zamiast pisać <code>♯</code> czy <code>♭</code> przed każdą pojedynczą nutą, <strong>znaki przykluczowe</strong> stoją <strong>tuż za kluczem</strong> i automatycznie zmieniają przypisane stopnie we <strong>wszystkich oktawach</strong>, dopóki nie zniesie ich kasownik (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonacje krzyżykowe (Kolejność: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>W tonacji <strong>D-dur (2♯)</strong> każde <code>F</code> brzmi jako <code>Fis</code>, a każde <code>C</code> jako <code>Cis</code> — dopiero kasownik (<code>♮</code>) przy trzeciej nucie przywraca czyste białe <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonacje bemolowe (Kolejność: B – Es – As – Des – Ges – Ces)</h5>
          <p>W tonacji <strong>Es-dur (3♭)</strong> znaki <code>B</code>, <code>Es</code> i <code>As</code> obowiązują od razu na całej wysokości pięciolinii, aż pojawi się kasownik <code>♮</code>.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_PL() {
  const waveBanner = typeof currentWaveExplainKey !== "undefined"
    ? (PHYSICS_WAVE_EXPLANATIONS_PL[currentWaveExplainKey] || PHYSICS_WAVE_EXPLANATIONS_PL["2,1"])
    : PHYSICS_WAVE_EXPLANATIONS_PL["2,1"];

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Jak powstaje dźwięk i fala</span>
        <span class="k-ratio-chip">ok. 343 m/s</span>
      </div>
      <h4>Od drgającego powietrza do krzywej sinusoidalnej</h4>
      <p>
        Kiedy szarpniesz strunę gitary albo zaczniesz nucić, coś bardzo szybko drga tam i z powrotem. Te drgania popychają cząsteczki powietrza obok — i jak zmarszczki na wodzie wysyłają falę ciśnienia z prędkością ok. <strong>343 metrów na sekundę</strong> (ponad 1200 km/h!). Gdy dotrze do ucha, Twoja błona bębenkowa drga w tym samym rytmie, a mózg zamienia to w muzykę.
      </p>
      <p>
        Wyobraź sobie huśtawkę płynnie bujającą się bez żadnych szarpnięć: jeśli rozrysujesz ten ruch w czasie, wyjdzie <strong>krzywa sinusoidalna</strong>. To najprostsza cegiełka każdego brzmienia — ma dokładnie <strong>jedną częstotliwość</strong> i nic poza tym. Prawdziwe instrumenty rysują falę znacznie bardziej „pofalowaną”, bo mieszają mnóstwo dodatkowych drgań naraz.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Czysta sinusoida (1 częstotliwość)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Gładka litera S bez ostrych zagięć — brzmi czysto i neutralnie, jak kamerton albo ciche gwizdanie.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Prawdziwy dźwięk (Podstawa + Alikwoty)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Wiele sinusoid nakłada się na siebie. Te garby i ząbki nadają instrumentom własny głos.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Herce (Hz) = Tempo drgań</strong>
          <span><code>65 Hz</code> (niskie <code>C</code>) drga 65 razy na sekundę — to fala o długości <strong>5,24 metra</strong> w pokoju! <code>440 Hz</code> (<code>a¹</code>) ma już tylko <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktawa = Podwójne tempo</strong>
          <span>Ucho ocenia proporcje: skok <code>220 → 440 Hz</code> (+220 Hz) i <code>440 → 880 Hz</code> (+440 Hz) brzmi tak samo — oba to 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplituda = Głośność</strong>
          <span>Siła wychylenia fali (decybele, dB) zmienia głośność, ale nigdy nie zmienia wysokości dźwięku.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Kształt fali = Barwa</strong>
          <span>Gładka fala = miękki dźwięk jak flet. Ostra i kanciasta = zadziorna jak trąbka czy przesterowana gitara.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Posłuchaj na żywo — skoki oktaw i kształty fal na c¹ (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Czysta sinusoida</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trójkąt (miększy)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Piła (zadziorna)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Widmo częstotliwości</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Odcisk palca dźwięku: co kryje się w jednej nucie?</h4>
      <p>
        Jeśli fortepian i gitara zagrają dokładnie to samo <code>c¹</code>, od razu je odróżnisz — mimo że główna wysokość dźwięku jest identyczna! Sekret tkwi w <strong>widmie częstotliwości</strong>: każdy naturalny dźwięk to cała drużyna sinusoid grających naraz.
      </p>
      <p>
        Widmo (jak słupki w odtwarzaczu czy korektorze EQ) działa jak zdjęcie rentgenowskie brzmienia: z lewej stoi ton główny (<code>1×</code>), a dalej w prawo jego szybsze alikwoty (<code>2×</code> do <code>10×</code>). Wybierz brzmienie i sprawdź różnicę:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Czysty ton sinusoidalny:</strong> Tylko jeden słupek na 1× — zero alikwotów. Brzmi gładko i sterylnie, bo nie barwią go wyższe częstotliwości.">▶ Sinusoida (c¹)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Fortepian (Sample):</strong> Mocny ton bazowy i pełne dolne alikwoty, które łagodnie cichną w górę — stąd ciepłe, okrągłe brzmienie.">▶ Fortepian Sample (c¹)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitara (Sample):</strong> Szarpnięta struna wrzuca znacznie więcej energii w środkowe i górne słupki — to daje wyraźny atak i blask.">▶ Gitara Sample (c¹)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Smyczki (Sample):</strong> Smyczek stale podtrzymuje nawet wysokie alikwoty (6×–10×). Dlatego smyczki lśnią jedwabiście i przebijają się w miksie.">▶ Smyczki Sample (c¹)</button>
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
          <strong>Czysty ton sinusoidalny:</strong> Tylko jeden słupek na 1× — zero alikwotów. Brzmi gładko i sterylnie, bo nie barwią go wyższe częstotliwości.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub i Bas (20 – 250 Hz)</strong>
          <span>Stopa perkusyjna, bas, fundament. Długie fale, które często czujesz w klatce piersiowej szybciej niż analizujesz słuchem.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Środek i Ciało (250 Hz – 2 kHz)</strong>
          <span>Wokal, korpus fortepianu i akordy gitary. Za dużo w tym paśmie brzmi szybko „pudełkowato”.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Prezencja i Atak (2 – 6 kHz)</strong>
          <span>Spółgłoski („T”, „K”), klik kostki i wyrazistość. W tym zakresie ludzkie ucho jest wyjątkowo wyczulone.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Powietrze i Blask (6 – 20 kHz)</strong>
          <span>Szelest talerzy, oddech i drobny pył najwyższych alikwotów aż po granicę ludzkiego słuchu.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktywne laboratorium fal</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Wstrzymaj falę</button>
      </div>
      <h4>Zobacz, jak łączą się dwie fale na żywo</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Przerywane linie wyznaczają <strong>1 pełny cykl dźwięku bazowego (zielony)</strong>. Pod spodem drga <strong>2. ton (pomarańczowy)</strong>, a najniżej 3. ścieżka pokazuje prawdziwą <strong>falę mieszaną</strong>, która trafia prosto do Twojego bębenka.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${waveBanner}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktawa (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kwinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kwarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Tercja w. (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Tercja m. (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Seksta w. (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tryton (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Sekunda m. (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Wbudowana skala natury</span>
        <span class="k-ratio-chip">1× do 12× Podstawa</span>
      </div>
      <h4>Fale stojące i naturalny szereg alikwotowy (1–12)</h4>
      <p>
        Złap strunę za oba końce i ją szarpnij: ponieważ końce nie mogą się ruszać, struna drga jako całość ORAZ jednocześnie dzieli się na połówki (2× szybciej), trzecie części (3×), ćwiartki (4×)… W jednej pojedynczej nucie kryje się cała drabina ukrytych dźwięków!
      </p>
      <p>
        Klikaj kafelki! Fioletowe tony <strong>7</strong> i <strong>11</strong> („alpejskie F”) wypadają <em>między</em> klawiszami fortepianu — to czysta natura bez korekt stroju.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_PL.map(o => `
          <button class="overtone-btn ${o.special ? "is-blue" : ""}" data-play-freqs="${o.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Ton #${o.num}</span>
            <span class="overtone-note">${o.note}</span>
            <span class="overtone-ratio">${o.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Dlaczego dur brzmi tak naturalnie:</strong> Alikwoty <strong>4 : 5 : 6</strong> same z siebie tworzą pogodny akord durowy u podstawy. Czyste moll chowa się znacznie wyżej na <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="65.41,130.82,196.23,261.64,327.05,392.46,457.87,523.28,588.69,654.1,719.51,784.92" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Cały szereg (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Rdzeń dur (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Rdzeń moll (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Dudnienia akustyczne</span>
        <span class="k-ratio-chip">Różnica Hz = Puls/s</span>
      </div>
      <h4>Gdy fale „pompują”: strojenie ze słuchu</h4>
      <p>
        Zagraj dwie struny niemal tak samo wysoko, a ich grzbiety na chwilę się dodadzą (podwójne wychylenie, czyli głośniej) i zaraz zniosą (krótki spadek). To słyszalne falowanie („łau-łau-łau”) to <strong>dudnienie</strong>. Liczba pulsów na sekundę równa się dokładnej <strong>różnicy w Hz</strong> — gdy struny są dobrze nastrojone, falowanie całkiem cichnie!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · idealnie równo)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulsy/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · szybkie drżenie)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · szorstkie tarcie)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Strój a kompromis fortepianu</span>
        <span class="k-ratio-chip">Luka +23,5 centa</span>
      </div>
      <h4>Dlaczego żaden fortepian na świecie nie jest „absolutnie czysty”</h4>
      <p>
        Dziwny kaprys matematyki: ułóż 12 idealnych kwint (3:2) jedna na drugiej, a wylądujesz ciut za wysoko — o około <strong>23,5 centa</strong> powyżej 7 dokładnych oktaw! Gdyby stroiciel ustawił fortepian zupełnie czysto dla C-dur, odległe tonacje jak Fis-dur brzmiałyby okropnie fałszywie.
      </p>
      <p>
        Sprytny kompromis współczesnej muzyki to <strong>strój równomiernie temperowany</strong>: oktawę dzieli się na 12 idealnie równych kroczków. Teraz każdy utwór działa w dowolnej tonacji — ale w zamian tercja wielka (C–E) na fortepianie brzmi o <strong>14 centów wyżej</strong> niż czysta natura. Porównaj czyste proporcje i prawdziwe sample fortepianu:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Strój czysty (5:4)</h5>
          <p>Zero dudnień — gładkie zlanie, ale nie działa we wszystkich tonacjach:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Czysta tercja (5:4 · gładko)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Czysty trójdźwięk C</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Fortepian / Temperowany (+14 c.)</h5>
          <p>Prawdziwe studyjne sample fortepianu: lekkie migotanie — grasz w każdych 12 tonacjach:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Tercja fortepianu (Sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ C-dur fortepianu (Sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_PL(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_PL
    : RHYTHM_INSTRUMENTS_DATA_PL.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Jak bębny i perkusjonalia dzielą wspólny groove (podział pasm):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Każdy instrument zajmuje własne piętro częstotliwości, by uniknąć zgiełku: <strong>Stopa</strong> trzyma dół, <strong>Werbel</strong> strzela w środku, a <strong>Hi-hat i Shaker</strong> skrzą się w górze.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Groove zespołu (Stopa + Werbel + Hat + Shaker)</button>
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
      <p><strong>Rola:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Puls i metrum</span>
        <span class="k-ratio-chip">Takt</span>
      </div>
      <h4>Co spaja każdy utwór w czasie</h4>
      <p>
        Prawie cała muzyka oddycha równym biciem serca zwanym <strong>pulsem (miarą)</strong>. Jego prędkość mierzymy w <strong>BPM</strong> (<em>uderzeń na minutę</em>). <strong>Metrum</strong> porządkuje miary w powtarzające się takty — najwyraźniej czuć pierwszą, akcentowaną <strong>miarę („raz”)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 (Cztery ćwierćnuty)</strong>
          <span>Cztery miary ćwierćnutowe w takcie (<strong>1</strong>–2–3–4). Kręgosłup niemal całego popu, rocka, hip-hopu i funku.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 (Walc)</strong>
          <span>Trzy miary ćwierćnutowe w takcie (<strong>1</strong>–2–3). Wirujący ruch walca (<em>Nad pięknym modrym Dunajem</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 (Złożone dwudzielne)</strong>
          <span>Sześć ósemek zgrupowanych w dwa kołyszące impulsy triolowe (<strong>1</strong>-2-3-<strong>4</strong>-5-6): typowe dla wielkich ballad (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 (Nieregularne / asymetryczne)</strong>
          <span>Podział 3 + 2 (lub 2 + 3), słynne dzięki jazzowemu klasykowi Dave’a Brubecka <em>Take Five</em> oraz motywowi <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Klasyczne</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Walc</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Kołyszące</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Asymetryczne (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Wartości rytmiczne i podziały</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Jak dzielimy jedno uderzenie pulsu</h4>
      <p>
        Gdy stopa utrzymuje równy puls, muzycy dzielą każdą miarę na drobniejsze cząstki (<strong>podziały / subdiwizje</strong>). <strong>Kropka</strong> przy nucie przedłuża ją dokładnie o połowę jej wartości — tworząc sprężyste skoki „długa–krótka”.
      </p>
      <ul class="k-physics-list">
        <li><strong>Cała nuta i półnuta:</strong> Długie brzmienie przez 4 lub 2 miary taktu.</li>
        <li><strong>Ćwierćnuty:</strong> Dokładnie w każde uderzenie pulsu (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Ósemki:</strong> Dwa równe uderzenia na miarę (<em>raz-i – dwa-i</em>).</li>
        <li><strong>Triole:</strong> Trzy równe dźwięki w czasie jednej miary (<em>raz-ta-ta – dwa-ta-ta</em>).</li>
        <li><strong>Szesnastki:</strong> Cztery ostre uderzenia na miarę (<em>1-e-i-a</em>) — napęd funkowego groovu i hi-hatów trapowych.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Ćwierćnuty (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Ósemki (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triole (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Szesnastki (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Koło Rytmiczne</span>
        <span class="k-ratio-chip">9 figur · 1 miara</span>
      </div>
      <h4>Usłysz wszystkie podziały na tym samym pulsie</h4>
      <p>
        Ćwierćnuta w środku trzyma stały puls. Dotknij dowolnej figury na zewnątrz, aby płynnie przejść w kolejnym uderzeniu – lub włącz <strong>Auto-przegląd</strong> zgodnie z ruchem wskazówek zegara.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat i swing</span>
        <span class="k-ratio-chip">Onbeat vs. offbeat</span>
      </div>
      <h4>Dlaczego ten sam takt 4/4 może bujać zupełnie inaczej</h4>
      <p>
        To, czy rytm maszeruje sztywno czy kołysze ciałem, zależy niemal wyłącznie od tego, na które miejsca w takcie padają akcenty:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marsz kontra Backbeat (2 i 4)</h5>
          <p>Akcent na <strong>1 i 3</strong> brzmi jak orkiestra marszowa. Przełóż trzask werbla na <strong>2 i 4</strong> (<em>backbeat</em>) — i rodzi się pop, rock oraz soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marsz (1 i 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 i 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Synkopa i Swing / Shuffle</h5>
          <p><strong>Synkopa</strong> przenosi ciężar na słabe „i” między miarami. W <strong>swingu</strong> ósemki kołyszą się nierówno (ok. 2:1 o triolowym odbiciu zamiast sztywnego 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove synkopowany</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Odczucie swingu</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polirytmia i piosenki-klucze</span>
        <span class="k-ratio-chip">3 przeciw 2</span>
      </div>
      <h4>Dwa zegary naraz + niezapomniane utwory</h4>
      <p>
        <strong>Polirytmia</strong> nakłada na siebie dwie różne siatki podziału w tym samym czasie — najsłynniejsza para to <strong>3 przeciw 2</strong> (woodblock dzieli takt na 3, gdy stopa bije 2 równe kroki w tym samym oknie). Pamiętasz Fizykę i dźwięk? To dokładnie proporcja <code>3:2</code> kwinty czystej!
      </p>
      <div class="k-meta-box">
        <strong>Skojarz metra ze znanymi nagraniami:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Metrum 4/4:</strong> „We Will Rock You” (Queen) • „Billie Jean” (Michael Jackson)</li>
          <li><strong>Metrum 3/4:</strong> „Piano Man” (Billy Joel) • klasyczny walc wiedeński</li>
          <li><strong>Metrum 6/8:</strong> „Nothing Else Matters” (Metallica) • „We Are the Champions” (Queen)</li>
          <li><strong>Metrum 5/4:</strong> „Take Five” (Dave Brubeck) • „Mission: Impossible”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Posłuchaj polirytmii „3 na 2”</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Dlaczego rozjeżdża się koordynacja</span>
        <span class="k-ratio-chip">Autopilot i skupienie</span>
      </div>
      <h4>Dlaczego granie i śpiewanie naraz bywa na początku tak trudne</h4>
      <p>
        Kiedy grasz i śpiewasz jednocześnie, dwa zupełnie różne układy dzielą ten sam czas: <strong>ręce</strong> (pamięć ruchowa, chwyty akordów, bicie) oraz <strong>głos</strong> (oddech, intonacja, tekst). Pamięć robocza mózgu nie potrafi świadomie kontrolować dwóch <em>nowych</em> czynności jednocześnie.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Przełącz przynajmniej ręce na autopilota</strong>
          Jeśli głos i dłonie sobie przeszkadzają, mózg wciąż pilnuje obu naraz. Rozwiązanie: doprowadź akompaniament (lub linię wokalną) do nawyku równie swobodnego jak chodzenie po schodach.
        </div>
        <div class="physics-fact-item">
          <strong>Opanuj rytm przed dźwiękami</strong>
          Większość zacięć wynika z rytmu, nie ze złych dźwięków! Gdy sylaba tekstu wypada pomiędzy uderzeniami ręki, dłoń zatrzymuje się odruchowo — dopóki oba rytmy nie zazębią się w czasie.
        </div>
        <div class="physics-fact-item">
          <strong>Nuć na „La” albo „Du” na start</strong>
          Przypominanie sobie słów pożera mnóstwo uwagi. Prześpiewanie melodii na jednej neutralnej sylabie uwalnia głowę dla stroju i groovu.
        </div>
        <div class="physics-fact-item">
          <strong>Jeden wspólny wewnętrzny metronom</strong>
          Niech równe przytupywanie stopą wyznacza prawo — ani głos nie goni rąk, ani ręce nie czekają na głos: <em>oboje</em> podążają za wspólnym pulsem.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Skuteczny plan 5 kroków</span>
        <span class="k-ratio-chip">Metoda krok po kroku</span>
      </div>
      <h4>Sprawdzony schemat 5 kroków do każdego utworu</h4>
      <p>
        Zamiast zaczynać wciąż od początku i potykać się zawsze na tej samej zwrotce, rozbij koordynację na pięć konkretnych etapów:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Test rozmowy (zautomatyzuj ręce):</strong> Zapętl akordy lub bicie na 1–2 minuty i spróbuj jednocześnie liczyć głośno do 20 albo rozmawiać. Jeśli dłonie się plączą — poświęć im jeszcze 5 minut solo.
        </li>
        <li>
          <strong>2. Mów tekst ściśle w rytmie:</strong> Graj akompaniament i <strong>wyraźnie wymawiaj słowa w rytmie</strong> piosenki bez melodii (na jednym wygodnym dźwięku). Bez melodii błyskawicznie poczujesz, które sylaby padają na miarę, a które między uderzeniami.
        </li>
        <li>
          <strong>3. Zaznacz fizyczne punkty styku:</strong> Wyznacz konkretne kotwice: <em>„Bas lewej ręki wchodzi równo na słowo noc”</em> albo <em>„słowo wiatr trafia na ruch kostką w górę między 2 a 3”</em>. Mózg momentalnie porządkuje się wokół takich punktów!
        </li>
        <li>
          <strong>4. Uprość akompaniament i zapętl 1–2 takty:</strong> Najpierw zagraj dokładnie <strong>jedno uderzenie na „raz”</strong> w takcie i śpiewaj swobodnie powyżej. Następnie dodaj trzecią miarę, a na końcu pełne bicie lub arpeggio — zawsze w krótkich pętlach 1–2 taktów!
        </li>
        <li>
          <strong>5. Zwolnienie (60%) i „śpiew w myślach”:</strong> Zmniejsz tempo niemal o połowę. Na trudnych wejściach przedtaktowych zaśpiewaj melodię bezgłośnie w głowie przy akompaniamencie, potem zanuć po cichu, a dopiero potem zaśpiewaj pełnym głosem.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Codzienne ćwiczenia na niezależność</span>
        <span class="k-ratio-chip">Wypróbuj od razu</span>
      </div>
      <h4>6 celowanych ćwiczeń na zgranie głosu i rąk</h4>
      <p>
        Wystarczy 5–8 minut jednego z tych ćwiczeń przed nauką piosenek, by zdobyć swobodę wielokrotnie szybciej niż przez mechaniczne powtarzanie:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Ćwiczenie 1 — Test rozmowy i liczenia:</strong> Graj równą progresję czterech akordów (<code>I – V – vi – IV</code>) biciem gitarowym lub na pianinie, równocześnie czytając na głos akapit lub licząc wstecz od 20 do 1. Zasada: groove nie może drgnąć ani na milimetr.
        </li>
        <li>
          <strong>Ćwiczenie 2 — Kotwica na pierwszą miarę:</strong> Uderzaj każdy akord tylko raz na „raz” (wybrzmiewając przez cały takt) i śpiewaj zwrotkę nad otwartym brzmieniem. Ćwiczy frazowanie, oddech i płynną zmianę akordów bez pośpiechu.
        </li>
        <li>
          <strong>Ćwiczenie 3 — Intonacja nad burdonem:</strong> Trzymaj na instrumencie pustą kwintę bazową (<code>C + G</code>) i śpiewaj ponad nią melodie lub interwały. Skutecznie oddziela kontrolę ucha i głosu od ruchów lewej dłoni.
        </li>
        <li>
          <strong>Ćwiczenie 4 — Synkopy i pułapka „4-i”:</strong> W śpiewie pop i soul fraza często wchodzi o pół miary <em>wcześniej</em> (na <code>4-i</code>), podczas gdy gitara lub piano zmienia akord dokładnie na 1. Wystukuj równe ćwierćnuty, zaczynając wokal na „i”.
        </li>
        <li>
          <strong>Ćwiczenie 5 — Ruchomy bas kontra stała nuta:</strong> Graj prostą linię basu (np. <code>C – F – G – C</code>), podczas gdy głos trzyma jedną nutę (<code>G</code>, nad F chwilowo jako nona) — albo odwrotnie: trzymaj jeden statyczny akord i śpiewaj gamy w górę oraz w dół.
        </li>
        <li>
          <strong>Ćwiczenie 6 — 20-sekundowe nagranie telefonem:</strong> Nagraj krótki fragment na dyktafon i od razu odsłuchaj. Świeże ucho natychmiast wychwyci niezauważalne podczas grania przyspieszenia czy urwane miary.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ćwiczenie 1: Groove do mówienia</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Ćwiczenie 3: Burdon + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Ćwiczenie 4: Puls kontra przedtakt</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Ćwiczenie 5: Ruchomy bas, stały ton</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Triki instrumentalne i najczęstsze pułapki</span>
        <span class="k-ratio-chip">Gitara, fortepian i głos</span>
      </div>
      <h4>Wskazówki oszczędzające tygodnie prób</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitara: nie zatrzymuj wahadła prawej ręki</strong>
          Prawa ręka to nieprzerwany metronom (<em>W dół – W górę – W dół – W górę</em>). Nawet na pauzach i synkopach wokalnych nie zatrzymuj jej — po prostu machnij nad strunami w powietrzu.
        </div>
        <div class="physics-fact-item">
          <strong>Fortepian: układaj rytmy warstwami</strong>
          Zacznij wyłącznie od <em>basu w lewej ręce na „raz” + śpiew</em>. Potem dodaj spokojne trójdźwięki w prawej na 1 i 3. Gęstsze ósemki i ozdobniki dokładaj na sam koniec.
        </div>
        <div class="physics-fact-item">
          <strong>Śmiało transponuj pod swój głos</strong>
          Walka z niewygodną górą natychmiast rozbija koordynację rąk. Bez wahania załóż <strong>kapodaster</strong> albo zmień tonację o ±2 półtony, by głos płynął swobodnie.
        </div>
        <div class="physics-fact-item">
          <strong>Planuj oddechy jak nuty w takcie</strong>
          Potknięcia zdarzają się najczęściej nie w środku frazy, lecz między zwrotką a refrenem! Zarezerwuj jedną pauzę ćwierćnutową na spokojny wdech przed refrenem, gdy instrument równo gra dalej.
        </div>
      </div>
      <p class="k-tip"><strong>Bonus od Lauscher:</strong> W modułach <strong>Solfeż</strong> i <strong>Melodie</strong> spróbuj najpierw cicho zaśpiewać szukaną nutę na głos <em>zanim</em> naciśniesz klawisz — połączysz słuch, krtań i palce w jeden odruch.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Głos ludzki</span>
        <span class="k-ratio-chip">Pierwszy instrument</span>
      </div>
      <h4>Jak ludzki głos wytwarza dźwięk</h4>
      <p>Twój głos łączy trzy układy akustyczne w jednym żywym instrumencie. W przeciwieństwie do gitary czy fletu jego „pudło rezonansowe” zmienia kształt w milisekundach — błyskawicznie kształtując wysokość, głośność, blask i każdą samogłoskę lub spółgłoskę.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Źródło energii (Oddech i podparcie)</strong>
          Podczas wdechu <em>przepona</em> obniża się miękko, napełniając płuca. Podczas śpiewu mięśnie brzucha i międzyżebrowe utrzymują równe <em>ciśnienie podgłośniowe</em> („podparcie”) bez zaciskania gardła.
        </div>
        <div class="physics-fact-item">
          <strong>2. Wibrator (Krtań i fałdy głosowe)</strong>
          W krtani napięte są dwie elastyczne <em>struny (fałdy) głosowe</em>. Strumień powietrza przywiera i otwiera je 100–1000 razy na sekundę (<em>efekt Bernoulliego</em>), rodząc surowy dźwięk bogaty w alikwoty.
        </div>
        <div class="physics-fact-item">
          <strong>3. Rezonator (Trakt głosowy i formanty)</strong>
          Gardło, jama ustna i nosowa działają jak zmienny filtr. Ruchy języka, żuchwy, warg i podniebienia miękkiego przesuwają szczyty rezonansu — <em>formanty</em>, zmieniając ciemne „U” w świetliste „I”.
        </div>
        <div class="physics-fact-item">
          <strong>4. Formant śpiewaczy (~3000 Hz)</strong>
          Poszerzając dolne gardło, śpiewacy operowi skupiają dodatkową energię w okolicy 2,8–3,2 kHz — dokładnie tam, gdzie orkiestra jest cichsza, więc jeden nienagłośniony głos przebija 80 instrumentów!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Posłuchaj akordu chóralnego</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Rejestry i techniki</span>
        <span class="k-ratio-chip">Barwy głosu</span>
      </div>
      <h4>Rejestry wokalne i style śpiewu</h4>
      <p>Zależnie od tego, które mięśnie krtani pracują oraz czy drga cała masa fałdów głosowych, czy tylko ich cienka krawędź, głos radykalnie zmienia charakter:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Głos piersiowy (Rejestr modalny, M1)</strong>
          Drga cała masa mięśniowa fałdów. Daje soczyste, ciepłe, bogate w alikwoty brzmienie — nasz naturalny głos mówiony i mocną podstawę dołu oraz środka.
        </div>
        <div class="physics-fact-item">
          <strong>Głos głowowy i falset (M2)</strong>
          Fałdy wydłużają się i stają cieńsze, więc drgają głównie ich brzegi. Barwa staje się lekka, lotna i fletowa (spięty klasyczny głos głowowy lub zwiewny <em>falset</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Mix (Mixed Voice / Voix mixte)</strong>
          Płynny pomost przez dźwięki przejściowe (<em>passaggio</em>). Zrównoważona koordynacja mięśni łączy pełnię głosu piersiowego z lekkością góry bez załamania głosu.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, musical, gospel)</strong>
          Prowadzi gęstą energię modalną wysoko w górę przy mocnym podparciu oddechowym i otwartych samogłoskach — śmiały, bezpośredni dźwięk, zwykle do ok. d²–f² (kobiety) lub a¹–c² (mężczyźni).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Naturalna, rozluźniona okresowa pulsacja wysokości i głośności ok. 5–7 Hz. Ociepla długie nuty i pozwala głosowi solowemu wybić się z zespołu.
        </div>
        <div class="physics-fact-item">
          <strong>Scat i śpiew alikwotowy</strong>
          Jazzowy <em>scat</em> imituje solówki dęte rytmicznymi sylabami. W <em>śpiewie alikwotowym</em> precyzyjny kształt języka wzmacnia pojedynczą składową ponad burdonem — jeden śpiewak wydobywa dwa dźwięki naraz!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Obsada chóralna (SATB)</span>
        <span class="k-ratio-chip">Głosy i skale</span>
      </div>
      <h4>Wewnątrz chóru: cztery głosy SATB i skale</h4>
      <p>Chóry mieszane na całym świecie opierają się na układzie <strong>SATB</strong> — od najwyższego do najniższego głosu. Wielkie chóry symfoniczne często dzielą każdy głos na pierwsze i drugie: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Sopran (S) • Skala c¹–c³</strong>
          Najwyższy głos żeński lub chłopięcy. Zazwyczaj prowadzi główną linię melodyczną, wysokie kontrapunkty i krystaliczny blask akordu.
        </div>
        <div class="physics-fact-item">
          <strong>Alt (A) • Skala f–e²</strong>
          Niższy głos żeński (lub partia kontratenora). Wypełnia ciepłe wnętrze harmonii — tercje, septymy i miękkie linie tuż pod melodią.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Skala c–a¹</strong>
          Wysoki głos męski (w nutach zapisywany często w kluczu wiolinowym o oktawę wyżej niż brzmi!). Łączy górę i dół śpiewnymi liniami.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Skala E–e¹</strong>
          Najniższy głos męski i akustyczna kotwica chóru. Nuta basowa wyznacza fundament harmonii — gdy basy trzymają czysty strój, cały akord staje jak mur.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosopran, baryton i kontratenor</strong>
          Trzy ważne głosy pośrednie: <em>Mezzosopran</em> (a–a², ciepły łącznik sopranu i altu), <em>Baryton</em> (G–g¹, najczęstszy męski rejestr) oraz <em>Kontratenor</em> (męski alt w wykształconym rejestrze głowowym).
        </div>
        <div class="physics-fact-item">
          <strong>Inne składy wokalne</strong>
          <em>Chóry żeńskie/dziecięce (SSAA)</em> i <em>męskie (TTBB / barbershop)</em> tworzą gęste, lśniące współbrzmienia. Zespoły <em>a cappella</em> dodają perkusję wokalną (beatbox) zamiast bębnów.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Skala sopranu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Skala altu</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Skala tenoru</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundament basu</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonacja i słuch</span>
        <span class="k-ratio-chip">Strój czysty</span>
      </div>
      <h4>Dlaczego chór a cappella potrafi zabrzmieć czyściej niż fortepian</h4>
      <p>Fortepian strojony jest w <strong>12-stopniowym stroju równomiernie temperowanym</strong>: jego tercja wielka jest o 14 centów za wysoka wobec ideału, by móc swobodnie grać w każdej tonacji. Wokaliści nie są skrępowani progami ani młoteczkami.</p>
      <p>Śpiewając bez akompaniamentu, dobry chór intuicyjnie stroi się w bezbłędne <strong>naturalne proporcje częstotliwości</strong> (2:1 oktawa, 3:2 kwinta, 5:4 tercja wielka). Gdy tercja wielka siada bez żadnych dudnień, wspólne alikwoty wzmacniają się — i akord nagle rozkwita dzwoniącym blaskiem („ring” w barbershopie).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Zbuduj kolejno głosami (Bas → Sopran)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Pełny akord chóru SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Otwórz 5-min rozgrzewkę</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_PL = [{"key":"P1","symbol":"P1","name":"Pryma czysta","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 oznacza, że oba dźwięki drgają z dokładnie tą samą częstotliwością. Gdy pierwszy wykonuje jedno drganie, drugi robi dokładnie jedno — to ta sama wysokość tonu.","category":"pure","mood":"Pełne stopienie, punkt spokoju, tożsamość","physics":"Oba dźwięki mają identyczną częstotliwość (np. 261,6 Hz i 261,6 Hz). Fale dźwiękowe nakładają się idealnie w unisonie.","songsAsc":"„One Note Samba” (zwrotka na jednym dźwięku), początek „Thank You for the Music” (ABBA — pierwsze dwie sylaby)","songsDesc":"Każdy powtarzany dźwięk w rytmicznym riffie (np. wstęp „Poker Face” Lady Gagi)"},{"key":"m2","symbol":"m2","name":"Sekunda mała","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 oznacza, że wyższy ton drga zaledwie odrobinę szybciej od niższego. Ich szczyty zbiegają się raz na 16 cykli — wywołując wyraźne, ostre tarcie akustyczne.","category":"tension","mood":"Napięta, groźna, tajemnicza, ostro ciążąca (dźwięk prowadzący!)","physics":"Fale potrzebują aż 16 cykli, by znów się zrównać. Ponieważ oba tony leżą bardzo blisko siebie w uchu wewnętrznym, powstaje ostra szorstkość.","songsAsc":"Motyw przewodni „Szczęk / Jaws” (du-dum…), „Mazurek Dąbrowskiego” („JESZ-CZE”), początek „Różowej Pantery”, motyw e–dis–e z „Dla Elizy”","songsDesc":"„Dla Elizy” Beethovena (dwa pierwsze dźwięki e² → dis²), „Joy to the World” (pierwszy krok w dół)"},{"key":"M2","symbol":"M2","name":"Sekunda wielka","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 oznacza, że na 8 drgań niższego dźwięku przypada 9 drgań wyższego. Wystarczająco blisko dla ciągłości, a już dość daleko na wyraźny krok melodyczny.","category":"major","mood":"Naturalny krok, narracja, otwartość, początek melodii","physics":"Proporcja 9:8 wynika z nałożenia dwóch kwint czystych sprowadzonych do oktawy. Brzmi jak pewny pierwszy krok z domu.","songsAsc":"„Sto lat / Happy Birthday” („Hap-py BIRTH-day”), „Cicha noc”, „Panie Janie / Frère Jacques” (C → D)","songsDesc":"„Yesterday” (The Beatles — „Yes-ter-day”), „Mary Had a Little Lamb”"},{"key":"m3","symbol":"m3","name":"Tercja mała","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 oznacza, że gdy dolny ton drga 5 razy, górny wykonuje 6 drgań. Zwarta, stabilna proporcja o ciepłym, głębokim i emocjonalnym charakterze.","category":"minor","mood":"Zadumana, ciepła, liryczna, melancholijna i bliska","physics":"Proporcja 6:5 jest w pełni konsonansowa, lecz brzmi ciemniej niż tercja wielka — to emocjonalne serce każdego akordu molowego.","songsAsc":"„Seven Nation Army” (The White Stripes — pierwszy skok riffu), „Greensleeves”, „Smoke on the Water” (pierwszy krok)","songsDesc":"„Hey Jude” (The Beatles — „Hey Jude”), leśne wołanie kukułki"},{"key":"M3","symbol":"M3","name":"Tercja wielka","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 oznacza, że 5 drgań górnego tonu mieści się idealnie w 4 drganiach podstawy. Ponieważ 5 i 4 to małe liczby całkowite, dźwięki zlewają się w jasny durowy blask.","category":"major","mood":"Jasna, pogodna, słoneczna, pewna (rdzeń trójdźwięku durowego)","physics":"Proporcja 5:4 pojawia się naturalnie u dołu szeregu alikwotowego (5. składowa) w każdym śpiewanym i strunowym dźwięku.","songsAsc":"„When the Saints Go Marching In”, „Morning Has Broken” (Cat Stevens), „Kumbaya”","songsDesc":"„Summertime” (G. Gershwin), początek V Symfonii Beethovena („Tak los puka do drzwi”)"},{"key":"P4","symbol":"P4","name":"Kwarta czysta","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 oznacza, że gdy niższy dźwięk drga 3 razy, wyższy robi 4 drgania. Co trzeci cykl fale zrównują się co do punktu!","category":"pure","mood":"Wezwanie, fanfara, uroczysta otwartość, przestrzeń","physics":"Jako przewrót kwinty czystej w oktawie kwarta zachowuje zwartą proporcję 4:3. Sama brzmi mocno, choć nad basem często chce opaść o półton do tercji.","songsAsc":"Marsz weselny Wagnera, temat z „Harry’ego Pottera” (pierwszy skok), „Amazing Grace”","songsDesc":"„Eine kleine Nachtmusik” Mozarta (pierwszy skok), „O Come, All Ye Faithful”"},{"key":"TT","symbol":"TT","name":"Tryton (kwarta zw. / kwinta zmn.)","semitones":6,"ratio":"ok. 45 : 32","ratioExplain":"45 : 32 oznacza, że fale bardzo długo nie znajdują wspólnego punktu — spotykają się dopiero co 32 i 45 drgań. Ucho odbiera to skrzyżowanie jako naelektryzowane napięcie!","category":"tension","mood":"Zawieszony, tajemniczy, ostry, poszukujący rozwiązania","physics":"Na pianinie dzieli oktawę dokładnie na pół (6 półtonów). Brak prostego wspólnego dzielnika daje silne napięcie — silnik dominanty septymowej (V7).","songsAsc":"Czołówka „Simpsonów” („The Simp-sons”), „Maria” z „West Side Story”","songsDesc":"Riff „Black Sabbath”, „YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Kwinta czysta","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 oznacza, że górny ton drga dokładnie półtora raza (1,5×) szybciej niż dolny. Dwie długie fale podstawy mieszczą idealnie trzy fale górnego dźwięku — absolutna stabilność!","category":"pure","mood":"Heroiczna, potężna, stabilna, krystalicznie czysta (podstawa power chordów)","physics":"Tuż po oktawie 3:2 to najprostsza relacja harmoniczna w muzyce. Dlatego nawet mocno przesterowane gitary rockowe brzmią w kwintach czysto i potężnie.","songsAsc":"„Gwiezdne wojny / Star Wars” (motyw główny), „Twinkle, Twinkle, Little Star”, „Tako rzecze Zaratustra” R. Straussa","songsDesc":"Motyw „Flintstonów”, temat główny „Gry o tron” (pierwszy skok w dół)"},{"key":"m6","symbol":"m6","name":"Seksta mała","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 oznacza, że 5 drgań dźwięku bazowego zgrywa się z 8 drganiami górnego. Brzmienie jest szerokie, śpiewne i pełne subtelnej tęsknoty.","category":"minor","mood":"Tęskna, dramatyczna, słodko-gorzka, filmowo-romantyczna","physics":"Przewrót tercji wielkiej (8:5). Łączy rozległy skok melodyczny z miękkim molowym zabarwieniem.","songsAsc":"„The Entertainer” Scotta Joplina (po przedtakcie), „In My Life” (The Beatles — intro gitarowe)","songsDesc":"Temat z „Love Story” (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Seksta wielka","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 oznacza, że gdy dolny ton wykonuje 3 drgania, górny robi 5. Małe liczby całkowite nadają temu szerokiemu skokowi ciepły, kantylenowy blask.","category":"major","mood":"Szlachetna, serdeczna, pastoralna, szeroko otwarta","physics":"Blisko spokrewniona z tercją małą (swym przewrotem); proporcja 5:3 brzmi naturalnie, śpiewnie i lekko dla głosu.","songsAsc":"„My Bonnie Lies Over the Ocean”, „Jingle Bells” („Dash-ing through the snow”), sygnał NBC","songsDesc":"„The Music of the Night” („Upiór w operze”), „Man in the Mirror” Michaela Jacksona („I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"Septyma mała","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (lub 7 : 4 w szeregu naturalnym) zatrzymuje się tuż przed oktawową prędkością 2:1. Ten lekki niedosyt daje bluesowi, soulowi i funkowi swobodny pęd ku rozwiązaniu.","category":"tension","mood":"Bluesowa, swobodna, soulowa, z łagodnym ciążeniem w dół","physics":"Występuje naturalnie jako 7. alikwot (7:4). Zamiast ostrości zmiękcza harmonię i napędza groove akordów dominantowych.","songsAsc":"„The Winner Takes It All” (ABBA), „Somewhere” („West Side Story” — „There’s a place for us”), klasyczny motyw „Star Trek”","songsDesc":"„Watermelon Man” Herbiego Hancocka"},{"key":"M7","symbol":"M7","name":"Septyma wielka","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 — zaledwie jeden mały półton przed 16 : 8 (oktawą 2:1!). Ponieważ fale niemal, ale nie do końca zbiegają się w oktawę, iskrzą ostrym napięciem.","category":"tension","mood":"Marzycielska i bogata (w akordzie Maj7) albo ostra i kłująca (solo)","physics":"O krok — jeden półton — od oktawy (15:8). W duecie trze ostro o podstawę, ale w pełnym akordzie durowym (Cmaj7) zamienia się w jazzowy aksamit.","songsAsc":"„Take On Me” (a-ha — wejście refrenu), „Don’t Know Why” Norah Jones","songsDesc":"„I Love You” Cole’a Portera"},{"key":"P8","symbol":"P8","name":"Oktawa czysta","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 oznacza, że górny dźwięk drga dokładnie dwa razy szybciej od dolnego (połowa długości fali). Każda długa fala zamyka dokładnie dwie krótkie — brzmią niemal jak jeden dźwięk!","category":"pure","mood":"Przestrzeń, klarowność, dopełnienie — ta sama nuta piętro wyżej","physics":"Dokładne podwojenie częstotliwości (2:1). Gdy kobiety, mężczyźni i dzieci śpiewają razem „tę samą” melodię, intuicyjnie śpiewają w oktawach.","songsAsc":"„Somewhere Over the Rainbow” („Czarnoksiężnik z Krainy Oz”), „Singin’ in the Rain”","songsDesc":"„Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"Nona mała","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 oznacza, że wyższy ton drga minimalnie szybciej niż podwojona podstawa (oktawa + sekunda mała). Złożona relacja wnosi żarliwą dramaturgię.","category":"tension","mood":"Egzotyczna, dramatyczna, o silnym napięciu (flamenco i alterowany jazz)","physics":"Oktawa plus półton. Szerszy rozstaw łagodzi bezpośrednie starcie z sekundy małej, zachowując jednak mroczny pazur.","songsAsc":"Alterowane voicingi dominantowe w jazzie (V7♭9) oraz frazy hiszpańskiego flamenco","songsDesc":"Dramatyczne akcenty orkiestrowe w muzyce filmowej"},{"key":"M9","symbol":"M9","name":"Nona wielka","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 oznacza, że na 4 drgania głębokiej podstawy przypadają 9 górnego dźwięku (ponad dwa razy szybciej). Szeroki skok brzmi lekko, świetliście i nowocześnie.","category":"major","mood":"Przestronna, nowoczesna, zwiewna i szeroka (barwa ballad pop i neo-soulu)","physics":"Oktawa plus sekunda wielka (lub dwie ułożone kwinty: C → G → D). Nadaje krystalicznej głębi akordom add9 i maj9.","songsAsc":"„Every Breath You Take” (The Police — słynny riff gitarowy sięga prosto do nony!)","songsDesc":"Współczesne fortepianowe voicingi pop i R&B"}];
const CADENCE_ENCYCLOPEDIA_PL = [{"id":"authentic","category":"classic","name":"Klasyczna kadencja doskonała","formula":"I – IV – V – I","tag":"Podstawa i dom","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Opowiada pełną czterotaktową historię: **I (Tonika)** ustanawia dom. **IV (Subdominanta)** otwiera drzwi do podróży. **V (Dominanta)** buduje maksimum napięcia swoim dźwiękiem prowadzącym, a **I** pewnie wraca do spokoju.","songs":["„Twist and Shout” — The Beatles (I – IV – V)","„La Bamba” — Ritchie Valens","„Three Little Birds” — Bob Marley","Setki melodii ludowych i klasycznych"]},{"id":"plagal-amen","category":"classic","name":"Kadencja plagalna (Zakończenie „Amen”)","formula":"I – IV – I","tag":"Ciepła i uroczysta","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"W przeciwieństwie do napiętej Dominanty (**V**), akord **IV** nie ma ostrego dźwięku prowadzącego do prymy. Dlatego przejście **IV → I** nie wpada dramatycznie do celu, lecz miękko opada w spokój — klasyczne chóralne „Amen”.","songs":["„Hey Jude” — The Beatles (długie „Na-na-na” ♭VII–IV–I)","„Let It Be” — The Beatles (łącznik F–C)","Hymny kościelne i finały gospel („Amen”)"]},{"id":"half-cadence","category":"classic","name":"Półkadencja (Otwarte pytanie)","formula":"I – IV – ii – V","tag":"Zawieszone napięcie","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Zatrzymanie frazy na **Dominancie (V)** działa jak dwukropek w zdaniu: „…⁠uwaga, zaraz zacznie się najważniejsze!”. Tuż przed refrenem takie zawieszenie czyni powrót **I** niezwykle wybuchowym.","songs":["Klasyczne tematy sonatowe (Mozart, Haydn)","Prawie każdy mostek (bridge) przed wejściem refrenu","„Oda do radości” — Ludwig van Beethoven (koniec pierwszego wersu)"]},{"id":"pachelbel","category":"classic","name":"Sekwencja Pachelbela","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Od baroku do popu","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Genialna linia basowa z czasów około 1700 roku: bas kroczy i przeskakuje symetrycznymi stopniami (**C → G → A → E → F → C → F → G**). Każdy akord płynnie podaje rękę następnemu w nieskończonym kole ośmiu akordów.","songs":["„Kanon D-dur” — Johann Pachelbel","„Basket Case” — Green Day","„Memories” — Maroon 5","„Go West” — Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Popowa formuła 4 akordów","formula":"I – V – vi – IV","tag":"Klasyka muzyki pop","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Prawdopodobnie najpopularniejszy obieg akordów ostatnich 50 lat! Jego sekret to ukryta **kadencja zwodnicza (V → vi)**, wnosząca ciepłą nutę wzruszenia, a otwarta **IV** na końcu płynnie zapętla cały refren.","songs":["„Let It Be” — The Beatles (zwrotka)","„Someone Like You” — Adele (refren)","„With or Without You” — U2","„No Woman, No Cry” — Bob Marley","„Don’t Stop Believin’” — Journey"]},{"id":"doowop","category":"pop","name":"Obieg lat 50. / Doo-Wop","formula":"I – vi – IV – V","tag":"Soul i retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Z pogodnej Toniki (**I**) harmonia miękko osuwa się w **moll równoległy (vi)** — dzielą przecież aż dwa z trzech dźwięków! Stamtąd **IV** i **V** budują ciepłą nostalgiczną falę z powrotem do pierwszego taktu.","songs":["„Stand By Me” — Ben E. King","„Every Breath You Take” — The Police","„Unchained Melody” — The Righteous Brothers","„Happiness Is a Warm Gun” — The Beatles (finał)"]},{"id":"sad-pop","category":"pop","name":"Emocjonalna pętla od mola","formula":"vi – IV – I – V","tag":"Melancholia i siła","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Sprytna sztuczka: to dokładnie te same cztery akordy co w „I – V – vi – IV”, tylko pętla startuje od **mola równoległego (vi)**! Molowy początek zamienia słoneczną pogodę w dramat, zachowując nośny refren przez **I** i **V**.","songs":["„Zombie” — The Cranberries (Em – C – G – D)","„Save Tonight” — Eagle-Eye Cherry","„Numb” — Linkin Park","„Despacito” — Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Słodko-gorzka subdominanta molowa","formula":"I – IV – iv – I","tag":"Film i nostalgia","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Jeden z najbardziej poruszających zwrotów w harmonii: najpierw pewnie wchodzimy na **IV (F-dur)**, po czym akord roztapia się w **iv (f-moll)** — pożyczce z jednoimiennego mola. Środkowy głos spływa gładko: **A → As → G**.","songs":["„In My Life” — The Beatles","„Don’t Look Back in Anger” — Oasis (przejście F → Fm → C)","„Wake Me Up When September Ends” — Green Day","Klasyka ballad filmowych Disneya"]},{"id":"creep-chromatic","category":"pop","name":"Linia chromatyczna („Creep”)","formula":"I – III7 – IV – iv","tag":"Klasyk tęsknoty","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Wsłuchaj się w wewnętrzny głos prowadzący: **C (I)** trzyma **G**; niespodziewane durowe **E7 (III7)** podnosi go do **Gis**; **F (IV)** idzie wyżej do **A**; a **Fm (iv)** łamie serce opadnięciem na **As**. Ta nić (**G → Gis → A → As**) trzyma całą magię.","songs":["„Creep” — Radiohead","„The Air That I Breathe” — The Hollies","„Get Free” — Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"„Królewska droga” (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-Pop i soundtrack anime","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Ulubiony zwrot japońskiego popu: muzyka rusza już w biegu od **IV**, rozpędza się przez **V**, lecz omija **I**, ślizgając się przez **iii** do **vi**. Brak twardego lądowania daje poczucie ciągłego unoszenia się.","songs":["„Kimi wa Rock o Kikanai” — Aimyon (J-pop, refren)","„Never Gonna Give You Up” — Rick Astley (refren)","Setki ścieżek dźwiękowych anime i gier Nintendo"]},{"id":"sus4-resolve","category":"pop","name":"Opóźnienie na dominancie (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Szlachetne zawieszenie","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"W akordzie **Vsus4** tercja wielka dominanty (**H** w G-dur) zostaje chwilowo zastąpiona czystą kwartą (**C**). To dźwięczne zawieszenie opada czysto o półton (**C → H**) do pełnej **V**, a potem ląduje w **I**.","songs":["„Crazy Little Thing Called Love” — Queen","„Pinball Wizard” — The Who"]},{"id":"deceptive","category":"epic","name":"Kadencja zwodnicza","formula":"I – IV – V – vi","tag":"Emocjonalny zwrot","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Po **I – IV – V** mózg w 100% spodziewa się uroczystego **I**. Dźwięk prowadzący rzeczywiście zmierza do C — lecz bas podstawia **A** zamiast C (powstaje **a-moll**). Natychmiastowe zaskoczenie z dreszczem emocji!","songs":["„Hallelujah” — Leonard Cohen (słowa „the minor fall, the major lift…”)","„Livin’ on a Prayer” — Bon Jovi","Kulminacje orkiestrowe muzyki filmowej (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"„Kadencja Mario” (Fanfara zwycięstwa)","formula":"I – ♭VI – ♭VII – I","tag":"Fanfara gier wideo","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Dwa mocne trójdźwięki durowe pożyczone z jednoimiennego mola — **♭VI (As-dur)** i **♭VII (B-dur)** — wspinają się pewnymi krokami całotonowymi w górę (**As → B → C**), wywołując czysty triumf ukończonego etapu!","songs":["„Super Mario Bros.” — fanfara ukończenia poziomu (Nintendo)","„With a Little Help from My Friends” — The Beatles / Joe Cocker (finał)","„P.S. I Love You” — The Beatles i finały rockowe"]},{"id":"mixolydian-rock","category":"epic","name":"Miksolidyjska kadencja rockowa","formula":"I – ♭VII – IV – I","tag":"Rockowy pazur","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Bez akademickiego dźwięku prowadzącego: zastąpienie V akordem **♭VII (B w tonacji C)** nadaje tonice zuchwały, miksolidyjski bunt. Z **I** schodzi się lekko o cały ton do **♭VII**, by z impetem wrócić przez **IV**.","songs":["„Sweet Child o’ Mine” — Guns N’ Roses","„Sympathy for the Devil” — The Rolling Stones","„Hey Jude” — The Beatles (koda)","„Royals” — Lorde"]},{"id":"andalusian","category":"epic","name":"Kadencja andaluzyjska","formula":"vi – V – IV – III7","tag":"Flamenco i dramat","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Stulecia żaru w czterech akordach: bas nieubłaganie schodzi stopniami (**A → G → F → E**), po czym wybucha ognista dominanta **E7 (III7)**, trzymając słuchacza w napięciu przed powrotem.","songs":["„Hit the Road Jack” — Ray Charles","„Smooth Criminal” — Michael Jackson","„Sultans of Swing” — Dire Straits (zwrotka)"]},{"id":"jazz251","category":"jazz","name":"Jazzowe ii–V–I","formula":"ii – V7 – I – I","tag":"Jazz i soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"W jazzie i soulu miękki molowy II stopień (**ii**, Dm w C-dur) zastępuje IV. W ciągu **ii → V7 → I** bas za każdym razem opada o czystą kwintę (D → G → C) — najsilniejsze naturalne przyciąganie harmoniczne.","songs":["„Sunday Morning” — Maroon 5 (niemal cały utwór to ii – V7 – I!)","„Autumn Leaves” — standard jazzowy","„Fly Me to the Moon” — Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Standard swingowy (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing i standardy","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Starszy jazzowy brat doo-wopu: dodanie septymy wielkiej do **Imaj7 (Cmaj7)** nadaje tonice aksamitny połysk, zanim **vi → ii → V7** gładko potoczy się po kole kwintowym.","songs":["„I Got Rhythm” — George Gershwin (Rhythm Changes)","„Blue Moon” — Richard Rodgers","„Heart and Soul” — Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Substytut trytonowy","formula":"ii – ♭II7 – I – I","tag":"Tajna broń jazzu","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Dlaczego **Des7 (♭II7)** bez trudu zastępuje **G7 (V7)** w C-dur? Ponieważ oba czterodźwięki dzielą ten sam **tryton** dźwięków prowadzących (**F i H/Ces**)! Bas schodzi wtedy gładko chromatyką: **D → Des → C**.","songs":["„The Girl from Ipanema” — Antônio Carlos Jobim","Finały kadencji w lo-fi hip-hopie, neo-soulu i gospel"]},{"id":"blues12","category":"jazz","name":"Dominantowa kadencja bluesowa","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues i rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"Klasyczna teoria rezerwowała septymę małą wyłącznie dla V stopnia. Blues złamał tę regułę i doprawił każdy główny akord (**I7, IV7, V7**) zadziornym tarciem tercji wielkiej i septymy małej — czysty duch bluesa.","songs":["„Johnny B. Goode” — Chuck Berry","„Hound Dog” — Elvis Presley","„Sweet Home Chicago” — Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_PL = {"sec1Tag":"1. Spokój i napięcie","sec1Chip":"Cztery zakończenia","sec1Title":"Dlaczego progresje akordów mają cel","sec1Lead":"W tonacji akordy mają trzy zadania: <strong>tonika</strong> (I) spoczywa, <strong>subdominanta</strong> (IV) prowadzi dalej, <strong>dominanta</strong> (V) ciągnie z powrotem. O tym, jak działa fraza, decyduje przede wszystkim ostatni krok.","sec1Aria":"Zakończenie","sec1Captions":{"authentic":"<strong>V → I: u celu.</strong> Dźwięk prowadzący dominanty wznosi się do prymy i napięcie całkowicie się rozwiązuje.","half":"<strong>… → V: otwarte.</strong> Fraza zatrzymuje się na napięciu jak zdanie na dwukropku. Rozwiązanie (linia przerywana) przychodzi dopiero później.","deceptive":"<strong>V → vi: zmiana kierunku.</strong> Ucho oczekuje I (linia przerywana). Dźwięk prowadzący się rozwiązuje, ale bas idzie do prymy akordu równoległego molowego.","plagal":"<strong>IV → I: łagodnie do domu.</strong> IV nie ma dźwięku prowadzącego. Dlatego to zakończenie brzmi spokojnie i uroczyście, znane jako „Amen”."},"sec2Tag":"2. Leksykon kadencji","sec2Chip":"{n} progresji do posłuchania","sec2Title":"Znane progresje i to, co się w nich kryje","sec2Lead":"Dotknij progresji: usłyszysz ją w C-dur i zobaczysz, dokąd idzie każdy głos. Szerokie pasma to dźwięki, które zostają na miejscu.","sec2GroupAria":"Styl","sec2Aria":"Progresja akordów","sec2Line":"Gruba linia:","sec2Bass":"bas","sec2Inner":"głos środkowy","sec2Top":"głos górny","sec3Tag":"3. Pętle","sec3Chip":"Te same akordy, inny początek","sec3Title":"Pierwszy akord nadaje nastrój","sec3Lead":"Wiele piosenek pop krąży wokół tych samych czterech akordów. Przesuń początek pętli i porównaj.","sec3Aria":"Początek pętli","sec3Major":"Początek w dur","sec3Minor":"Początek w moll","sec3MajorCaption":"<strong>Jasno i otwarcie</strong>, jak w „Let It Be” lub „With or Without You”. Pętla kończy się na IV zamiast na I, nigdy nie uspokaja się do końca i chce zacząć od nowa.","sec3MinorCaption":"<strong>Z zadumą i tęsknotą</strong>, jak w „Zombie” lub „Numb”. Akordy są te same, ale nastrój nadaje molowy akord równoległy vi. Przez I i V energia znów rośnie."};
const CHORDS_ENCYCLOPEDIA_PL = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Trójdźwięk • Poziom 1","formula":"1 – 3 – 5","name":"Trójdźwięk durowy (C / Cmaj)","notesC":"C · E · G","structure":"tercja wielka (4 PT) + tercja mała (3 PT)","character":"Jasny, stabilny, otwarty i spokojny. Akustycznie najbardziej zrównoważony trójdźwięk, ponieważ jego dźwięki odpowiadają pierwszym alikwotom (4:5:6) prymy.","usage":"Akord domowy i zakończenie większości utworów durowych (Tonika I), jasne refreny, hymny i pieśni ludowe.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Trójdźwięk • Poziom 1","formula":"1 – ♭3 – 5","name":"Trójdźwięk molowy (Cm / Cmin)","notesC":"C · Es · G","structure":"tercja mała (3 PT) + tercja wielka (4 PT)","character":"Ciepły, refleksyjny, delikatnie melancholijny lub poważny. Obniżenie środkowego dźwięku o jeden półton całkowicie zmienia nastrój.","usage":"Tonika w tonacjach molowych (i) oraz emocjonalny równoległy stopień (vi) w niezliczonych balladach pop.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Trójdźwięk • Poziom 1","formula":"1 – ♭3 – ♭5","name":"Trójdźwięk zmniejszony (C° / Cdim)","notesC":"C · Es · Ges","structure":"tercja mała (3 PT) + tercja mała (3 PT)","character":"Ciasny, napięty, niespokojny i tajemniczy. Między prymą a ♭5 powstaje tryton (6 PT), który pilnie domaga się rozwiązania.","usage":"Akord dźwięku prowadzącego na VII stopniu w dur (vii°) i II stopniu w moll (ii°) oraz dramatyczny akord przejściowy.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Trójdźwięk • Poziom 1","formula":"1 – 3 – ♯5","name":"Trójdźwięk zwiększony (C+ / Caug)","notesC":"C · E · Gis","structure":"tercja wielka (4 PT) + tercja wielka (4 PT)","character":"Unoszący się, senny, surrealistyczny i lekko niepokojący. Ponieważ oba odstępy są równe (symetryczny podział oktawy na 3), ucho na chwilę traci oparcie.","usage":"Chromatyczne linie wznoszące (np. C → C+ → C6 → C7), ballady Beatlesów („Oh! Darling”), muzyka filmowa i sceny snu.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Zawieszony • Poziom 2","formula":"1 – 4 – 5","name":"Akord zawieszony 4 (Csus4 / Csus)","notesC":"C · F · G","structure":"kwarta czysta (5 PT) + sekunda wielka (2 PT)","character":"Otwarty, wyczekujący i zawieszony — ani durowy, ani molowy, bo tercję zastępuje (opóźnia) kwarta.","usage":"Klasycznie rozwiązuje się w dół na tercję wielką (Csus4 → C). Słynny w riffach rockowych (The Who „Pinball Wizard”), folku i uroczystych finałach.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Zawieszony • Poziom 3","formula":"1 – 2 – 5","name":"Akord zawieszony 2 (Csus2)","notesC":"C · D · G","structure":"sekunda wielka (2 PT) + kwarta czysta (5 PT)","character":"Powietrzny, przestronny, przejrzysty i nowoczesny — jeszcze bardziej otwarty niż sus4, zostawia dużo miejsca dla wokalu.","usage":"Pop akustyczny, indie, ambient i arpeggia gitarowe (The Police, Coldplay, Tom Petty „Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Barwa praktyczna • Dwudźwięk","formula":"1 – 5 (– 8)","name":"Power chord / Akord kwintowy (C5)","notesC":"C · G (· C)","structure":"kwinta czysta (7 PT), celowo bez tercji","character":"Mocny, surowy, bezpośredni i neutralny. Bez tercji alikwoty stapiają się czysto nawet przy mocnym przesterze gitary.","usage":"Podstawa rocka, punka i metalu — jeden układ palców przesuwany po całym gryfie.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Barwa praktyczna • Czterodźwięk","formula":"1 – 3 – 5 – 6","name":"Akord durowy z sekstą (C6)","notesC":"C · E · G · A","structure":"trójdźwięk durowy + seksta wielka (9 PT)","character":"Słoneczny, urokliwy, nostalgiczny i przytulny — bez tarcia septymy. (Zawiera dokładnie te same dźwięki co Am7!)","usage":"Swing, zakończenia Beatlesów („She Loves You”), gitara hawajska i łagodna alternatywa dla maj7 na tonice.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Barwa praktyczna • Czterodźwięk","formula":"1 – ♭3 – 5 – 6","name":"Akord molowy z sekstą (Cm6)","notesC":"C · Es · G · A","structure":"trójdźwięk molowy + seksta wielka (9 PT)","character":"Słodko-gorzki, elegancki i nieco tajemniczy: seksta wielka rozjaśnia moll, a między tercją małą a sekstą leży tryton. (Zawiera dokładnie te same dźwięki co Aø7!)","usage":"Jako molowa subdominanta z sekstą dodaną przed dominantą, jako molowa tonika w jazzie i bossa novie oraz w muzyce filmowej i kryminalnej.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Barwa praktyczna • Czterodźwięk","formula":"1 – 3 – 5 – 9","name":"Akord add9 (Cadd9)","notesC":"C · E · G · D","structure":"trójdźwięk durowy + nona wielka (14 PT), bez 7","character":"Lśniący, świeży, emocjonalny i nowoczesny. W przeciwieństwie do sus2 zachowuje tercję wielką, a w przeciwieństwie do maj9 nie ma jazzowej septymy.","usage":"Jeden z ulubionych akordów popu i singer-songwriterów (Oasis „Wonderwall”, Green Day, ballady akustyczne).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Septymowy • Poziom 2","formula":"1 – 3 – 5 – ♭7","name":"Akord dominantowy 7 (C7)","notesC":"C · E · G · B","structure":"trójdźwięk durowy + septyma mała (10 PT)","character":"Energiczny, bluesowy i popychający naprzód. Między tercją wielką (E) a septymą małą (B) leży tryton przyciągający jak magnes do toniki (F).","usage":"Silnik harmonii zachodniej na V stopniu (V7 → I), a w bluesie surowa barwa wszystkich trzech głównych akordów (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Septymowy • Poziom 2","formula":"1 – 3 – 5 – 7","name":"Akord wielkoseptymowy (Cmaj7 / CΔ7)","notesC":"C · E · G · H","structure":"trójdźwięk durowy + septyma wielka (11 PT)","character":"Jedwabisty, marzycielski, szlachetny, ciepły i unoszący się. Subtelne migotanie między septymą wielką a oktawą od razu dodaje elegancji.","usage":"Bossa nova, neo-soul, lo-fi, ballady jazzowe oraz szlachetne akordy toniki i subdominanty (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Septymowy • Poziom 2","formula":"1 – ♭3 – 5 – ♭7","name":"Akord molowy septymowy (Cm7 / Cmin7)","notesC":"C · Es · G · B","structure":"trójdźwięk molowy + septyma mała (10 PT)","character":"Aksamitny, zrelaksowany, miękki i zaokrąglony. Septyma mała łagodzi ciężar czystego moll i czyni go płynnym.","usage":"Wszechobecny w funku, R&amp;B, soulu, lo-fi i na początku klasycznej kadencji jazzowej ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Septymowy • Poziom 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Akord półzmniejszony (Cm7♭5 / Cø7)","notesC":"C · Es · Ges · B","structure":"trójdźwięk zmniejszony + septyma mała (10 PT)","character":"Słodko-gorzki, tęskny, zadumany i elegancko mroczny. Mniej ostry niż w pełni zmniejszony, pełen jesiennego napięcia.","usage":"Kluczowy II stopień każdej kadencji molowej (iiø7 – V7 – i), słynny z „Autumn Leaves” i ballad filmowych.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Septymowy • Poziom 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Akord zmniejszony septymowy (C°7 / Cdim7)","notesC":"C · Es · Ges · Beses (A)","structure":"3 tercje małe jedna na drugiej (3 + 3 + 3 PT)","character":"Bardzo dramatyczny i teatralny — zawiera dwa splecione trytony. Całkowicie symetryczny: każdy z 4 dźwięków może być prymą!","usage":"Budowanie napięcia w muzyce klasycznej i kinie niemym, chromatyczne przejścia (C → Cis°7 → Dm7) i uniwersalny klucz do modulacji.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Septymowy • Poziom 3","formula":"1 – ♭3 – 5 – 7","name":"Akord molowo-wielkoseptymowy (Cm(maj7))","notesC":"C · Es · G · H","structure":"trójdźwięk molowy + septyma wielka (11 PT)","character":"Tajemniczy, filmowy i pełen napięcia noir. W jego trzech górnych dźwiękach (Es–G–H) kryje się trójdźwięk zwiększony!","usage":"Słynny finałowy akord „Jamesa Bonda” i kina noir oraz chromatyczne linie molowe („Stairway to Heaven”, „My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz i rozszerzenia • Poziom 4","formula":"1 – 3 – 5 – 7 – 9","name":"Akord major-9 (Cmaj9)","notesC":"C · E · G · H · D","structure":"akord maj7 + nona wielka (14 PT)","character":"Bogaty, lśniący, lekki i luksusowy. Na górze unosi się pełny trójdźwięk G-dur (G–H–D) nad ciepłym fundamentem C.","usage":"Neo-soul, fusion, smooth jazz, R&amp;B oraz promienne akordy końcowe nowoczesnych aranżacji.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz i rozszerzenia • Poziom 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominanta 7♭9 (C7♭9)","notesC":"C · E · G · B · Des","structure":"dominanta 7 + nona mała (13 PT)","character":"Ognisty, dramatyczny, korzenny i niezwykle spragniony rozwiązania. Nad prymą C stoi pełny akord zmniejszony 7 (E–G–B–Des)!","usage":"Klasyczna dominanta jazzowa i flamenco przed akordem molowym (V7♭9 → i) — ciągnie nieodparcie do celu.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz i rozszerzenia • Poziom 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominanta 7♯9 • „Akord Hendriksa” (C7♯9)","notesC":"C · E · G · B · Dis","structure":"dominanta 7 + nona zwiększona (15 PT)","character":"Szorstki, funkowy, zadziorny i elektryzujący! Brzmi jak dur i moll naraz, bo na dole tercja wielka (E) zderza się z ♯9 (brzmiącą jak Es) na górze.","usage":"Unieśmiertelniony przez Jimiego Hendriksa („Purple Haze”), funk, blues-rock, soul i nowoczesne dominanty jazzowe.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_PL = {"sec1Tag":"1. Zasada podstawowa","sec1Chip":"Budowa tercjowa","sec1Title":"Czym jest akord i jak go zbudować?","sec1Lead":"<strong>Akord</strong> to co najmniej <strong>trzy różne dźwięki</strong>, które brzmią razem albo szybko jeden po drugim (<em>arpeggio</em>). Klasyczny przepis to układanie <strong>tercji</strong>: weź dźwięk gamy, następny pomiń i dodaj kolejny.","sec1Captions":{"maj":"<strong>Na dole tercja wielka, na górze mała.</strong> Skrajne dźwięki tworzą kwintę czystą, czyli 7 półtonów (PT): jasno, czysto i stabilnie.","min":"<strong>Na dole tercja mała, na górze wielka.</strong> Tylko środkowy dźwięk leży o półton niżej niż w dur. Kwinta pozostaje czysta, ale brzmienie staje się ciepłe i refleksyjne.","dim":"<strong>Dwie tercje małe.</strong> Skrajne dźwięki dzieli tylko 6 półtonów, czyli tryton: ciasno, napięcie i niepokój.","aug":"<strong>Dwie tercje wielkie.</strong> Kwinta rośnie do 8 półtonów. Obie odległości są równe, dlatego brzmienie unosi się bez pewnego oparcia."},"sec1After":"Jeszcze jedna tercja na górze zmienia trójdźwięk w <strong>akord septymowy</strong> (<code>7</code>).","sec1BtnBuild":"▶ Dźwięk po dźwięku","sec1BtnCompare":"▶ Porównaj: Dur ↔ Moll","lexTag":"2. Leksykon akordów","lexChip":"19 typów z odsłuchem","lexTitle":"Wszystkie ważne typy akordów w jednym miejscu","lexIntro":"Dotknij symbolu: usłyszysz akord i zobaczysz, jakich dźwięków potrzebuje nad <code>C</code>.","filterTriad":"Trójdźwięki","filterSus":"Sus i barwy","filterSeventh":"Septymowe","filterExtended":"Jazz i opcje","lblStructure":"Budowa:","lblCharacter":"Charakter:","lblUsage":"Zastosowanie i punkt odniesienia:","btnBlock":"▶ Pełny akord","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Przewroty i Slash Chords","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"Dlaczego najniższy dźwięk zmienia charakter akordu","sec3Lead":"Akord zachowuje nazwę, nawet gdy jego dźwięki zamienią się miejscami. O tym, jak stabilnie brzmi, decyduje <strong>najniższy dźwięk</strong>.","sec3Captions":["<strong>Pryma w basie.</strong> Najbardziej stabilna postać, idealna na początek i zakończenie.","<strong>Tercja w basie</strong> (bas cyfrowany <code>6</code>). Pryma przeszła na górę. Lżejszy i płynniejszy, gładko łączy sąsiednie akordy.","<strong>Kwinta w basie</strong> (bas cyfrowany <code>6/4</code>). Zawieszony, pełen oczekiwania: przed dominantą często przygotowuje kadencję końcową.","<strong>Septyma w basie</strong>, możliwa tylko w akordach septymowych (bas cyfrowany <code>2</code>). Ciągnie o stopień w dół, do tercji akordu docelowego: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Przewroty zamieniają bas w linię","sec3Slash":"<strong>Jak czytać akordy z ukośnikiem:</strong> na lewo od ukośnika stoi akord, na prawo najniższy dźwięk. <code>C/E</code> to przewrót. W <code>F/G</code> bas nie należy do akordu i tak powstaje zawieszone popowe brzmienie <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Schodzący bas (C – G/H – Am – C/G – F)","sec4Tag":"4. Diatoniczne akordy stopni","sec4Chip":"Gama → Akordy","sec4Title":"Jakie akordy kryją się naturalnie w tonacji","sec4Lead":"Ułóż na każdym stopniu gamy dwie tercje <em>wyłącznie z jej własnych dźwięków</em>, a powstanie stały układ. Jest <strong>taki sam we wszystkich tonacjach durowych</strong>, podobnie we wszystkich molowych naturalnych. Duże cyfry rzymskie oznaczają dur, małe moll, a ° akord zmniejszony.","sec4KeyMajor":"C-dur","sec4KeyMinor":"a-moll (naturalne)","sec4Quality":{"major":"trójdźwięk durowy,","minor":"trójdźwięk molowy,","dim":"trójdźwięk zmniejszony,"},"sec4Seventh":"z septymą","sec4MajorNote":"W dwóch miejscach gamy jest tylko półton: E–F i H–C. Dlatego dolna tercja raz jest wielka, a raz mała.","sec4MinorNote":"Te same klawisze co w C-dur, ale od stopnia vi. W moll zamiast v często pojawia się E-dur lub E7: jego Gis jako dźwięk prowadzący wraca do prymy.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Moll","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"H°","sub":"Hm7♭5 • Zmn.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Moll","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"H°","sub":"Hm7♭5 • Zmn.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Dur","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Moll","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (lub E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Dur","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Dur","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Posłuchaj wszystkich 7 stopni w C-dur (I → vii° → I)","sec4BtnMinScale":"▶ Posłuchaj wszystkich 7 stopni w a-moll (i → VII → i)","sec5Tag":"5. Składniki dodatkowe, Voicingi i Prowadzenie głosów","sec5Chip":"9 • 11 • 13 i Voice Leading","sec5Title":"Od prostego chwytu do szlachetnego brzmienia","sec5ExtTitle":"9, 11 i 13: licz dalej za oktawę","sec5ExtText":"Gdy liczysz dalej za oktawę (<code>8</code>), spotykasz 2, 4 i 6 ponownie jako <strong>nonę</strong>, <strong>undecymę</strong> i <strong>tercdecymę</strong>. Tam w górze prawie nie trą się już z prymą, lecz barwią brzmienie.","sec5ExtLow":"na dole","sec5ExtHigh":"wyżej","sec5MixTitle":"sus2, add9, 9 czy maj9?","sec5MixText":"<code>sus2</code> zastępuje tercję, <code>add9</code> ją zachowuje. Gdy jest septyma, decyduje jej wielkość: <code>C9</code> ma małą, a <code>Cmaj9</code> wielką. Dotknij symbolu, aby go usłyszeć.","sec5Guide":"<strong>Guide tones:</strong> tercja i septyma określają prawie cały charakter akordu septymowego. W pełnych voicingach można pominąć kwintę czystą, bo i tak brzmi w alikwotach prymy.","sec5VoiceTitle":"Prowadzenie głosów: małe kroki zamiast skoków","sec5VoiceAria":"Prowadzenie głosów","sec5VoiceJumpy":"Same postacie zasadnicze","sec5VoiceSmooth":"Małe kroki","sec5JumpyCaption":"Skacze cała dłoń: trzy głosy pokonują razem {n} półtony.","sec5SmoothCaption":"Te same akordy: <strong>wspólne dźwięki zostają na miejscu</strong> (szerokie linie), a pozostałe idą do najbliższego dźwięku. Razem to tylko {n} półtonów, a progresja brzmi spokojnie i śpiewnie.","sec6Tag":"6. Ściągawka Lead Sheet","sec6Chip":"Czytanie symboli","sec6Title":"Jak bezbłędnie czytać symbole akordów","sec6Intro":"Ten sam akord często zapisuje się na kilka sposobów. Oto najczęstsze z nich:","sec6Rows":[{"code":"C","meaning":"Trójdźwięk durowy (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Trójdźwięk molowy (1–♭3–5)"},{"code":"C7","meaning":"Dominanta 7 (dur + septyma mała: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Wielkoseptymowy (dur + septyma wielka: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Molowy 7 (moll + septyma mała: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Zmniejszony / Zmniejszony septymowy"},{"code":"Cø7 · Cm7♭5","meaning":"Półzmniejszony (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Trójdźwięk zwiększony (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Zawieszony: tercja zastąpiona przez 4 lub 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Dodana 9 (bez 7) · Trójdźwięk z sekstą wielką · Bas E"}],"sec6Note":"<strong>Wielkie czy małe M?</strong> <code>CM7</code> oznacza <em>major 7</em>, a <code>Cm7</code> <em>minor 7</em>. W zapisie polskim, niemieckim i środkowoeuropejskim międzynarodowe <code>B</code> to zwykle <code>H</code>, a <code>B♭</code> to <code>B</code>. Zapis wybierzesz w Ustawieniach.","sec7Tag":"7. Kompas słuchowy","sec7Chip":"Metoda 4 kroków","sec7Title":"Jak pewnie rozpoznawać akordy ze słuchu","sec7Steps":["<strong>1. Barwa podstawowa:</strong> czy akord brzmi jasno (dur), ciepło (moll), otwarcie (sus2/sus4) czy z napięciem (zmniejszony/zwiększony)?","<strong>2. Kwinta:</strong> czy jest pewna (czysta), ciasna (♭5: zmniejszony, półzmniejszony) czy rozciągnięta (♯5: zwiększony)?","<strong>3. Septyma:</strong> czy słyszysz delikatny połysk (<code>maj7</code>), parcie naprzód (<code>7</code>) czy miękkie, okrągłe brzmienie (<code>m7</code>)?","<strong>4. Przewrót:</strong> zanuć najniższy dźwięk. Czy czujesz pewny grunt (<code>1</code>), lekką tercję (<code>3</code>) czy unoszącą się kwintę (<code>5</code>)?"],"sec7JumpIntervals":"Do Interwałów →","sec7JumpCadences":"Do Kadencji i Harmonii →","sec7JumpCircle":"Do Koła kwintowego →","sec7JumpArranging":"Do Aranżacji →"};
const PRODUCTION_REFERENCE_COPY_PL = {"sec1Tag":"1. Mapa częstotliwości","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Widmo częstotliwości: gdzie mieszka każdy instrument","sec1Lead":"Ludzki słuch obejmuje mniej więcej <strong>20 Hz do 20 kHz</strong>, ale wysokość i częstotliwości odbieramy <strong>logarytmicznie w oktawach</strong>: każde podwojenie (np. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) brzmi jak równy krok w górę. Dlatego trening EQ wykorzystuje <strong>szum różowy</strong>, który daje równą energię na każdą oktawę. Kliknij pasmo, aby usłyszeć porównanie EQ A/B lub czysty ton:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Ton","bands":[{"hz":63,"title":"63 Hz • Subbas","range":"20 – 80 Hz","desc":"Bardziej odczuwalny niż słyszalny: głęboki dół stopy, sub 808 i kinowa potęga. Jego nadmiar błyskawicznie zjada headroom i buczy na małych głośnikach."},{"hz":125,"title":"125 Hz • Bas i Uderzenie","range":"80 – 180 Hz","desc":"Ciepło i fizyczny cios gitary basowej, korpusu stopy i niskiego wokalu. Decyduje, czy fundament jest zwarty, czy rozlazły."},{"hz":250,"title":"250 Hz • Pełnia / Muł","range":"180 – 350 Hz","desc":"Ciało gitar, pianina i głosu — ale też klasyczna <strong>strefa mułu</strong>, gdy nakłada się tam zbyt wiele śladów. Delikatne podcięcie natychmiast oczyszcza miks."},{"hz":500,"title":"500 Hz • Drewno i Karton","range":"350 – 750 Hz","desc":"Drewniane ciepło instrumentów akustycznych; w nadmiarze miks brzmi pusto lub «jak z kartonowego pudła»."},{"hz":1000,"title":"1 kHz • Rdzeń i Nosowość","range":"750 Hz – 1,5 kHz","desc":"Centralny punkt oparcia niemal każdej melodii — czytelny nawet na głośniku telefonu. Nadmiar brzmi nosowo."},{"hz":2000,"title":"2 kHz • Prezencja i Atak","range":"1,5 – 3 kHz","desc":"Zrozumiałość słów, klik kostki i trzask werbla. Ludzkie ucho jest w tym zakresie szczególnie wrażliwe."},{"hz":4000,"title":"4 kHz • Krawędź i Bliskość","range":"3 – 5,5 kHz","desc":"Spółgłoski, pazur gitar i wrażenie bezpośredniości na samym przodzie. Stosuj ostrożnie — nadmiar szybko męczy słuch."},{"hz":8000,"title":"8 kHz • Blask i Świeżość","range":"6 – 10 kHz","desc":"Sybilanty («S» ok. 6–7 kHz), migotanie talerzy i studyjna świeżość gitary akustycznej oraz wokalu."},{"hz":12000,"title":"12 kHz • Powietrze (Air)","range":"10 – 16 kHz","desc":"Jedwabisty, otwarty oddech nad całym miksem — jak uchylenie okna bez dodawania ostrości."}],"sec2Tag":"2. Jak działa korektor (EQ)","sec2Chip":"Filtry • Dobroć Q • Podcinanie vs Podbijanie","sec2Title":"4 kształty filtrów i zasada «Najpierw posprzątaj, potem barw»","sec2Lead":"<strong>Korektor (EQ)</strong> to precyzyjny suwak głośności dla wybranych pasm częstotliwości. Znając cztery podstawowe kształty, natychmiast usłyszysz każdy ruch:","sec2Items":["<strong>Low-Cut (Filtr górnoprzepustowy):</strong> Wycina wszystko poniżej zadanej częstotliwości. Narzędzie nr 1 do porządkowania — usuwa dudnienie i zbędny bas z wokali, gitar, smyczków i talerzy.","<strong>High-Cut (Filtr dolnoprzepustowy):</strong> Łagodzi wszystko powyżej zadanej częstotliwości. Wygładza ostre ślady lub delikatnie cofa tło w głąb.","<strong>Filtr dzwonowy (Bell) i Dobroć Q:</strong> Podbija lub podcina wokół wybranej częstotliwości. <em>Niskie Q</em> (np. <code>0,7</code>) działa szeroko i muzykalnie; <em>wysokie Q</em> (np. <code>4–6</code>) usuwa wąsko i chirurgicznie pojedyncze rezonanse.","<strong>Półka (Low / High Shelf):</strong> Równomiernie podnosi lub obniża cały dół albo górę pasma (np. +2 dB «powietrza» powyżej 10 kHz).","<strong>Najpierw podcinaj i Maskowanie:</strong> Gdy dwa instrumenty walczą o to samo pasmo (np. stopa i bas w 80–120 Hz), delikatne <em>podcięcie</em> roli pobocznej brzmi prawie zawsze czyściej niż ciągłe podbijanie głównej."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Szerokie Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Wąskie Q (4,6)","sec2BtnCutMid":"▶ A/B: Podcięcie środka (−11 dB przy 500 Hz)","sec3Tag":"3. Obraz stereo i Panorama","sec3Chip":"Lewo • Środek • Prawo","sec3Title":"Jak zbudować szerokość bez utraty stabilności","sec3Lead":"Za pomocą <strong>panoramy</strong> rozmieszczamy instrumenty od skrajnej lewej (<code>L 100%</code>) przez środek (<code>C 0%</code>) po skrajną prawą (<code>R 100%</code>). Najlepiej słuchać na słuchawkach lub dwóch głośnikach:","sec3LeftTitle":"Co należy umieścić w środku","sec3LeftText":"<strong>Stopa, bas, werbel i główny wokal</strong> tworzą stabilny kręgosłup w centrum. Niskie częstotliwości niosą dużą energię — ustawione skrajnie z boku zaburzają równowagę i tracą moc w mono.","sec3RightTitle":"Co może otworzyć boki","sec3RightText":"<strong>Gitary rytmiczne, pianino/klawisze, chórki, perkusjonalia i kontrmelodie</strong> robią miejsce dla wokalu. Partnerzy po przeciwnych stronach (np. gitara po lewej, pianino po prawej) trzymają balans.","sec3Note":"<strong>Sprawdzaj zgodność z mono:</strong> Nagłośnienie klubowe, głośniki Bluetooth i telefony często sumują L+R do <em>mono</em>. Jeśli szeroki efekt nagle robi się pusty lub cienki, fazy znoszą się nawzajem.","sec3BtnMono":"▶ 1. Wąski miks mono (wszystko w środku)","sec3BtnStereo":"▶ 2. Szeroki miks stereo (Gitara L · Pianino P)","sec3BtnPanSweep":"▶ 3. Przejazd panoramy (Lewo → Środek → Prawo)","sec4Tag":"4. Głębia (Blisko i Daleko)","sec4Chip":"Pogłos • Delay • Dźwięk bezpośredni","sec4Title":"Trzeci wymiar: na wyciągnięcie ręki czy w głębi sali","sec4Lead":"Żywy miks ma trzy osie: <strong>wysokość</strong> (częstotliwości), <strong>szerokość</strong> (panorama) i <strong>głębię</strong> (przód ↔ tył). Mózg ocenia odległość po trzech wskazówkach:","sec4Steps":["<strong>1. Suchy vs Pogłos (Dry/Wet):</strong> Im więcej bezpośredniego, suchego dźwięku, tym bliżej wydaje się muzyk. Dużo <em>pogłosu (reverb)</em> od razu odsuwa źródło w głąb przestrzeni.","<strong>2. Jasność (tłumienie góry):</strong> Powietrze pochłania wysokie tony na dystansie. Jasny dźwięk brzmi blisko, a lekko przyciemniony (high-cut) wydaje się dalszy.","<strong>3. Pre-Delay i Delay zamiast nadmiaru pogłosu:</strong> Krótki <em>pre-delay</em> (20–50 ms przed ogonem pogłosu) utrzymuje wokal wyraźnie z przodu. Rytmiczny <em>delay</em> często daje głębię bez zamulania miksu."],"sec4BtnDry":"▶ Blisko i bezpośrednio (sucho, z przodu)","sec4BtnWet":"▶ Daleko i miękko (ciszej, duży pogłos)","sec5Tag":"5. Dynamika, Kompresor i Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Okiełznać głośność bez spłaszczania muzyki","sec5Lead":"<strong>Dynamika</strong> to różnica między najcichszymi i najgłośniejszymi miejscami. <strong>Kompresor</strong> działa jak błyskawiczny automatyczny suwak, który delikatnie trzyma szczyty, by ciche detale pozostały czytelne:","sec5Facts":[{"title":"Threshold (Próg)","text":"Poziom (np. −18 dBFS), powyżej którego kompresor zaczyna działać. Wszystko poniżej pozostaje nietknięte."},{"title":"Ratio (Proporcja)","text":"Jak mocno ściska sygnał ponad progiem: <code>2:1</code> łagodnie, <code>4:1</code> zdecydowanie, od <code>10:1</code> działa jak limiter."},{"title":"Attack (Atak)","text":"Szybkość reakcji: <em>szybki</em> (1–5 ms) wygładza ostre szczyty; <em>wolny</em> (20–40 ms) przepuszcza pierwszy cios (punch)."},{"title":"Release (Powrót)","text":"Jak szybko poziom wraca do normy — najmuzykalniej, gdy oddycha w rytmie utworu."}],"sec5Headroom":"<strong>Headroom i przester cyfrowy (<code>0 dBFS</code>):</strong> W domenie cyfrowej <code>0 dBFS</code> to twardy sufit — wszystko powyżej ostro zniekształca (clipping). Zostaw ok. <code>6 dB</code> zapasu podczas miksu, a końcową głośność podnieś czystym <strong>limiterem</strong>.","sec6Tag":"6. Praktyka odsłuchu i Ochrona słuchu","sec6Chip":"Fletcher-Munson i Przerwy","sec6Title":"Dlaczego cichsze słuchanie chroni uszy i poprawia miksy","sec6Steps":["<strong>Pułapka głośności (krzywa Fletchera-Munsona):</strong> Głośniej oznacza dla ucha automatycznie więcej basu i góry. Dlatego «+1 dB głośniej» niemal zawsze wydaje się lepsze — przy porównaniach A/B zawsze wyrównuj głośność!","<strong>Sprawdzaj po cichu:</strong> Ścisz miks do poziomu spokojnej rozmowy. Jeśli wokal, werbel i melodia nadal są wyraźne, proporcje są trafione.","<strong>Przerwy i higiena słuchu:</strong> Po 30–45 minutach skupienia ucho przyzwyczaja się do zbyt ostrej góry lub ciężkiego basu. Już 5 minut prawdziwej ciszy kalibruje słuch na nowo i chroni go na lata."],"sec6JumpArticle":"Artykuł: Rdzeń, Krawędź i Powietrze →","sec6JumpPhysics":"Do Fizyki i Dźwięku →","sec6JumpArranging":"Do Aranżacji →"};
const MELODY_REFERENCE_COPY_PL = {"sec1Tag":"1. Krok, Skok i Kontur","sec1Chip":"Dlaczego melodie wpadają w ucho","sec1Title":"Co sprawia, że melodia zostaje w pamięci","sec1Lead":"Śpiewne melodie zachowują prostą równowagę: wiele <strong>kroków</strong> do sąsiedniego dźwięku i mało celnych <strong>skoków</strong>. Na obrazku wysokość oznacza wysokość dźwięku, a długość czas trwania. Skoki od kwarty wzwyż są narysowane grubo.","sec1Aria":"Rodzaj melodii","sec1Options":{"steps":"Kroki + jeden skok","leaps":"Same skoki"},"sec1Captions":{"steps":"<strong>Kroki niosą, skok wyznacza szczyt.</strong> Krok po kroku ucho śledzi linię jak wypowiadane zdanie. Skok w górę otwiera przestrzeń, a potem równoważą go kroki w przeciwnym kierunku.","leaps":"<strong>Każdy ruch to skok.</strong> Linia brzmi niespokojnie i trudno ją zapamiętać."},"sec1ShapeTitle":"Cztery klasyczne kontury","sec1ShapeAria":"Kontur","sec1ShapeOptions":{"arch":"Łuk","wave":"Fala","rise":"W górę","fall":"W dół"},"sec1ShapeCaptions":{"arch":"<strong>Łuk:</strong> wznosi się do szczytu i spokojnie opada. Ponadczasowy klasyk.","wave":"<strong>Fala:</strong> łagodnie kołysze się w górę i w dół.","rise":"<strong>W górę:</strong> zbiera energię, na przykład przed refrenem.","fall":"<strong>W dół:</strong> brzmi jak westchnienie i rozluźnia napięcie."},"sec2Tag":"2. Motyw, Wariacja i Sekwencja","sec2Chip":"Z 3 dźwięków powstaje piosenka","sec2Title":"Powtórzenie z małą zmianą: sekret przebojowych melodii","sec2Lead":"<strong>Motyw</strong> to najmniejsza rozpoznawalna myśl muzyczna, często tylko 3–5 dźwięków z wyrazistym rytmem, jak <em>ta-ta-ta-taaa</em> z Piątej symfonii Beethovena. Dobre melodie nie przynoszą ciągle nowych pomysłów, lecz <strong>rozwijają jeden</strong>.","sec2Aria":"Co się dzieje z motywem","sec2Options":{"repeat":"Powtórzenie","sequence":"Sekwencja","rhythm":"Nowy rytm","climax":"Kulminacja"},"sec2Captions":{"repeat":"<strong>Dosłowne powtórzenie:</strong> ucho lubi rozpoznawać. Już za drugim razem motyw zostaje w pamięci.","sequence":"<strong>Sekwencja:</strong> ten sam motyw przesuwa się za każdym razem o stopień wyżej, a w dół działa równie dobrze. To pcha naprzód i pozostaje znajome.","rhythm":"<strong>Wariacja rytmiczna:</strong> te same dźwięki, najpierw z kropką, potem synkopowane z pauzą. Brzmi świeżo i nadal jest spokrewniona.","climax":"<strong>Kulminacja:</strong> za trzecim razem melodia wyłamuje się ze schematu i osiąga najwyższy dźwięk."},"sec3Tag":"3. Frazowanie i Pytanie–Odpowiedź","sec3Chip":"Poprzednik • Następnik • Oddech","sec3Title":"Interpunkcja w muzyce: dlaczego pauzy są tak ważne jak dźwięki","sec3Lead":"Bez pauz melodia brzmi jak tekst bez kropek i przecinków. Zwykle 2 lub 4 takty tworzą <strong>frazę</strong>. Dwie frazy często zachowują się jak <strong>pytanie (poprzednik)</strong> i <strong>odpowiedź (następnik)</strong>.","sec3BtnQuestion":"▶ Pytanie","sec3BtnAnswer":"▶ Odpowiedź","sec3BtnPeriod":"▶ Pytanie i odpowiedź","sec3Question":"Pytanie","sec3Answer":"Odpowiedź","sec3Caption":"<strong>Obie zaczynają się tak samo, różni je tylko koniec.</strong> Pytanie zawisa na dźwięku dominanty (V), często Re lub Ti: półkadencja. Pauza pozwala mu wybrzmieć, daje głosowi oddech i miejsce na mały fill. Odpowiedź ląduje na prymie nad I: kadencja doskonała.","sec4Tag":"4. Składniki akordu vs Dźwięki napięciowe","sec4Chip":"Melodia spotyka harmonię","sec4Title":"Jak dźwięki melodii trą o akordy i znajdują rozwiązanie","sec4Lead":"Nad każdym akordem dźwięki gamy mają różne role. Kolorowe pasy pokazują dźwięki C-dur: <code>1</code>, <code>3</code> i <code>5</code>. Dźwięki w ramce nie należą do akordu.","sec4Aria":"Dźwięki melodii nad C-dur","sec4Options":{"chord":"Tylko składniki akordu","passing":"Przejściowy","leaning":"Opóźnienie"},"sec4Captions":{"chord":"<strong>Składniki akordu to stabilne kotwice.</strong> Gdy melodia na nich ląduje, zwłaszcza na mocnych częściach taktu, brzmi jasno i pewnie, ale też prosto.","passing":"<strong>Dźwięk przejściowy i pomocniczy:</strong> D łączy C i E. F tylko na chwilę odchodzi i wraca do E. Oba zwykle wypadają na słabych częściach taktu.","leaning":"<strong>Opóźnienie (appoggiatura):</strong> A stoi dokładnie na mocnej części taktu, poza akordem, i dopiero potem rozwiązuje się o stopień w dół do G. To krótkie tarcie budzi tęsknotę."},"sec5Tag":"5. Formy piosenek i Łuk napięcia","sec5Chip":"Intro • Zwrotka • Refren • Mostek","sec5Title":"Architektura całych utworów","sec5Lead":"Piosenka łączy kontrastujące części w jeden łuk. Dotknij elementu i zobacz, gdzie się znajduje. Im wyższy blok, tym większe napięcie, w dużym uproszczeniu.","sec5Parts":[{"name":"Intro","role":"Otwarcie i Klimat","desc":"Przedstawia tempo, tonację i barwę — często głównym riffem lub pętlą akordów przed wejściem wokalu."},{"name":"Zwrotka (Verse)","role":"Opowieść i Baza","desc":"Prowadzi historię w spokojniejszym, niższym rejestrze, zostawiając zapas na późniejsze otwarcie."},{"name":"Pre-Chorus","role":"Rampa napięcia","desc":"Krótki łącznik (2–4 takty), który zagęszcza harmonię i buduje wyczekiwanie na refren."},{"name":"Refren (Chorus)","role":"Szczyt i Hook","desc":"Emocjonalne serce piosenki: najbardziej chwytliwa melodia, wyższy rejestr i pełniejsza aranżacja."},{"name":"Mostek (Bridge)","role":"Kontrast i Zwrot","desc":"Świadomie przełamuje schemat po 2. refrenie (nowe akordy, nowy kontur), by finał znów zachwycił."},{"name":"Outro","role":"Zakończenie","desc":"Wycisza energię, powtarza motyw przewodni lub stawia wyrazisty akord końcowy."}],"sec5FormLink":"Forma muzyczna","sec5Note":"Współczesne piosenki mają zwykle <strong>formę zwrotka–refren</strong> pokazaną wyżej. Standardy jazzowe, musicale i wiele piosenek Beatlesów (jak „Yesterday”) korzysta z <strong>formy AABA</strong>: dwa razy temat główny, kontrastująca część środkowa (mostek), a potem powrót.","sec5Aria":"Część piosenki","sec5AabaTitle":"AABA: druga wielka forma","sec6Tag":"6. Kompas słuchowy do dyktanda melodycznego","sec6Chip":"Metoda 4 kroków","sec6Title":"Jak pewnie zapamiętywać i rozpoznawać melodie","sec6Steps":["<strong>1. Najpierw kontur:</strong> gdzie linia się wznosi, opada lub skacze? Pojedyncze dźwięki przychodzą później.","<strong>2. Start i cel:</strong> od którego stopnia (<code>Do, Mi, Sol …</code>) zaczyna się fraza po kadencji odniesienia i gdzie ląduje?","<strong>3. Oddziel rytm od wysokości:</strong> najpierw wystukaj lub wypowiedz rytm, potem dodaj dźwięki.","<strong>4. Śpiewaj w myślach:</strong> to, co potrafisz zaśpiewać po cichu, jest zapamiętane. Teraz możesz spokojnie sprawdzić każdy dźwięk."],"sec6JumpSolfege":"Do Solfeżu i Stopni →","sec6JumpIntervals":"Do Interwałów →","sec6JumpRhythm":"Do Rytmu i Metrum →","sec6JumpArranging":"Do Aranżacji →"};
const COUNTERPOINT_REFERENCE_COPY_PL = {"sec1Tag":"1. Czym jest kontrapunkt?","sec1Chip":"Punctus contra punctum","sec1Title":"Gdy dwie melodie prowadzą równorzędną rozmowę","sec1Lead":"<strong>Kontrapunkt</strong> pochodzi od łacińskiego <em>punctus contra punctum</em>, „punkt przeciw punktowi” (punkt = nuta). Zamiast jednej melodii z akompaniamentem splatają się <strong>dwie samodzielne linie lub więcej</strong>. Każdą da się zaśpiewać osobno, a razem tworzą spójną harmonię.","sec1Aria":"Faktura","sec1Options":{"homo":"Homofonia","poly":"Kontrapunkt"},"sec1Captions":{"homo":"<strong>Jedna linia prowadzi (myślenie pionowe).</strong> Pozostałe głosy leżą pod nią jako akordy. Idealne, gdy najważniejszy jest tekst.","poly":"<strong>Dwie równorzędne linie (myślenie poziome, polifonia).</strong> Każda ma własny kontur i rytm. Ucho może śledzić jeden głos albo oba naraz."},"sec2Tag":"2. 4 rodzaje ruchu głosów","sec2Chip":"Abecadło prowadzenia głosów","sec2Title":"Jak dwa głosy mogą poruszać się względem siebie","sec2Lead":"Gdy dwa głosy przechodzą do następnego dźwięku, możliwe są <strong>cztery rodzaje ruchu</strong>. Decydują, czy głosy się zlewają, czy pozostają samodzielne. Liczby na dole nazywają interwał: 3 to tercja, 8 to oktawa.","sec2Aria":"Rodzaj ruchu","sec2Options":{"contrary":"Przeciwny","oblique":"Uboczny","parallel":"Równoległy","similar":"Prosty"},"sec2Captions":{"contrary":"<strong>Jeden się wznosi, drugi opada</strong> (<em>motus contrarius</em>). Serce kontrapunktu: największa samodzielność i przestrzeń.","oblique":"<strong>Jeden stoi, drugi się porusza</strong> (<em>motus obliquus</em>). To daje spokój i orientację, a także podstawę opóźnień.","parallel":"<strong>Ten sam kierunek, ten sam interwał</strong> (<em>motus parallelus</em>). W tercjach i sekstach brzmi to ciepło i pełnie, w kwintach i oktawach głosy zlewają się za mocno.","similar":"<strong>Ten sam kierunek, inny interwał</strong> (<em>motus rectus</em>), tutaj na przemian tercje i seksty. Używany z umiarem zachowuje równowagę."},"sec3Tag":"3. Konsonans i zakaz paraleli","sec3Chip":"Akustyka, nie biurokracja","sec3Title":"Dlaczego unika się równoległych kwint i oktaw","sec3Lead":"Zasady kontrapunktu mają jeden cel: <strong>każdy głos ma być wyraźnie słyszalny i samodzielny.</strong> Porównaj dwa głosy górne nad tym samym głosem dolnym.","sec3Aria":"Głos górny","sec3Options":{"fifths":"Kwinty równoległe","contrary":"Ruch przeciwny"},"sec3Captions":{"fifths":"<strong>Zawsze 5: głos górny staje się kopią.</strong> Ucho na chwilę zlewa obie linie w jeden, pusto brzmiący głos. Wielogłos się rozpada.","contrary":"<strong>Każda linia zachowuje własny profil.</strong> Jedna osiąga najwyższy dźwięk, gdy druga jest na najniższym. Rozdzielić je może też rytm: gdy jeden głos spoczywa na długim dźwięku, drugi może rozkwitnąć."},"sec3OvertoneTitle":"Dlaczego kwinty się zlewają","sec3OvertoneText":"Każdy dźwięk niesie w sobie szereg alikwotów. Im prostszy stosunek częstotliwości dwóch dźwięków, tym więcej alikwotów się pokrywa. Połączone alikwoty się pokrywają, tu w stroju naturalnym nad C.","sec3Groups":{"perfect":"Konsonans doskonały","imperfect":"Konsonans niedoskonały","dissonant":"Dysonans"},"sec3OvertoneLabel":"Alikwoty dźwięków {a} i {b}: liczba wspólnych z {b} wśród pierwszych {max} alikwotów {a}: {n}","sec3OvertoneCaptions":{"perfect":"Pokrywa się wiele alikwotów i dźwięki się zlewają. Dlatego głosy prowadzone równolegle tracą samodzielność.","imperfect":"Pokrywa się tylko niewiele. Tercje i seksty brzmią ciepło i barwnie, a oba głosy pozostają odrębne. To kręgosłup kontrapunktu, także jako tercja mała i seksta mała.","dissonant":"W tym zakresie nic się nie pokrywa. Tarcie dodaje życia i pędu. W stylu ścisłym pojawia się przygotowane, jako dźwięk przejściowy lub przetrzymane opóźnienie, i rozwiązuje się krokiem.","fourth":"Przypadek szczególny: akustycznie kwarta jest konsonansem. Nad najniższym głosem styl ścisły traktuje ją jednak jako dysonans."},"sec4Tag":"4. 5 gatunków według Fuxa","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Krok po kroku do swobodnego kontrapunktu","sec4Lead":"Johann Joseph Fux stworzył metodę, z której uczyli się Haydn, Mozart i Beethoven. Nad spokojną melodią, <strong>cantus firmus</strong>, drugi głos staje się coraz ruchliwszy na pięciu poziomach (<em>gatunkach</em>). Liczby w ramce to dysonanse.","sec4Species":[{"name":"1. gatunek","role":"1 : 1 • Nuta przeciw nucie","desc":"Jedna konsonansowa nuta na każdy dźwięk cantus firmus. Ostrzy wyczucie ruchu przeciwnego i czystych interwałów."},{"name":"2. gatunek","role":"2 : 1 • Dwie przeciw jednej","desc":"Dwie półnuty na jeden dźwięk bazy. Wprowadza płynny ruch i nieakcentowane dysonanse przejściowe."},{"name":"3. gatunek","role":"4 : 1 • Cztery przeciw jednej","desc":"Cztery ćwierćnuty na dźwięk bazy. Tworzy żywe łuki melodyczne z dźwiękami przejściowymi i zamiennymi."},{"name":"4. gatunek","role":"Synkopy i opóźnienia","desc":"Konsonans przetrzymany przez kreskę taktową tworzy krótkie tarcie (np. 7–6 lub 4–3) i łagodnie opada o krok."},{"name":"5. gatunek","role":"Floridus • Kwiatowy","desc":"Swobodnie łączy wszystkie gatunki w śpiewną, giętką kontrmelodię — prawdziwą muzykę!"}],"sec4Aria":"Gatunek","sec4Hint":"Zwróć uwagę na krótkie tarcie przy każdym nowym dźwięku basu: 7, potem 6. Ten efekt <strong>opóźnienia</strong> wywołuje ciarki od Palestriny i Bacha po muzykę filmową.","sec5Tag":"5. Imitacja, Kanon i Fuga","sec5Chip":"Jedna myśl, wiele głosów","sec5Title":"Gdy głosy naśladują się i odbijają jak w lustrze","sec5Lead":"Kontrapunkt staje się szczególnie gęsty, gdy głosy przekazują sobie <strong>ten sam temat</strong>. Gdy głos 2 podejmuje motyw krótko po głosie 1, nazywa się to <strong>imitacją</strong>, często na tej samej wysokości, oktawę niżej lub kwintę wyżej.","sec5Aria":"Forma imitacji","sec5Options":{"canon":"Kanon","fugue":"Fuga"},"sec5Theme":"Temat","sec5Countersubject":"Kontrasubiekt","sec5Captions":{"canon":"<strong>Kanon: ta sama melodia, tylko później.</strong> Najściślejsza forma imitacji, utrzymana przez cały utwór, jak w „Panie Janie”. W Kanonie Pachelbela kanon tworzą trzy skrzypce nad powtarzanym basem.","fugue":"<strong>Fuga: odpowiedź w kwincie.</strong> Jeden głos sam przedstawia temat (<em>dux</em>). Następny odpowiada kwintę wyżej (<em>comes</em>), a pierwszy snuje dalej własną przeciwmelodię (<em>kontrasubiekt</em>). Mistrzem był Jan Sebastian Bach."},"sec5TransformTitle":"Przemiana tematu","sec5TransformAria":"Przemiana","sec5TransformOptions":{"inversion":"Inwersja","retrograde":"Rak","augmentation":"Augmentacja"},"sec5TransformCaptions":{"inversion":"<strong>Do góry nogami:</strong> każda droga w górę staje się taką samą drogą w dół, odbitą względem linii przerywanej.","retrograde":"<strong>Od tyłu:</strong> ostatni dźwięk jest pierwszy.","augmentation":"<strong>W zwolnionym tempie:</strong> każdy dźwięk trwa dwa razy dłużej."},"sec6Tag":"6. Kontrapunkt dziś i kompas słuchowy","sec6Chip":"Od Bacha do popu i filmu","sec6Title":"Gdzie spotykasz kontrapunkt na co dzień — i jak go słuchać","sec6Lead":"<strong>Walking bass</strong> w jazzie, linie basu Paula McCartneya w The Beatles, dwie odpowiadające sobie gitary w rocku, kontrmelodie w popowym refrenie lub muzyce filmowej: wszędzie działają te same zasady.","sec6Steps":["<strong>1. Śledź głosy po kolei:</strong> za pierwszym razem śpiewaj w myślach najwyższą linię, za drugim tylko bas.","<strong>2. Otwieranie i zamykanie:</strong> gdy górna linia się wznosi, a bas opada, słyszysz, jak rozkwita ruch przeciwny.","<strong>3. Poczuj opóźnienia:</strong> krótkie napięcie na mocnych częściach taktu, które rozwiązuje się o stopień niżej.","<strong>4. Wykorzystaj to:</strong> trzymaj jeden głos spokojnie, gdy w melodii dużo się dzieje, i pozwól mu odpowiadać w miejscach na oddech."],"sec6JumpMelody":"Do Melodii i Formy →","sec6JumpIntervals":"Do Interwałów →","sec6JumpChords":"Do Akordów →","sec6JumpArranging":"Do Aranżacji →"};
const INTONATION_REFERENCE_COPY_PL = {"sec1Tag":"1. Czym jest intonacja?","sec1Chip":"Centy i precyzja stroju","sec1Title":"Więcej niż „dobrze czy źle” – sztuka czystego trafiania w dźwięk","sec1Lead":"<strong>Intonacja</strong> to precyzyjne trafienie w wysokość dźwięku w kontekście muzycznym – względem prymy, akordu lub zespołu, a nie w próżni. Drobne odchylenia mierzy się w <strong>centach</strong>: 100 centów to dokładnie jeden półton, a 1200 centów to oktawa.","sec1LeftTitle":"Za nisko (flat, − centy)","sec1LeftText":"Brzmi matowo, ciężko lub „opada”. W chórze, smyczkach i dętych pojawia się często przy słabszym podparciu lub w liniach opadających.","sec1RightTitle":"Za wysoko (sharp, + centy)","sec1RightText":"Brzmi ciasno, napięto lub ostro. Często wynika ze zbyt dużego nacisku, napięcia albo parcia powietrza – szczególnie w wysokim rejestrze i głośnych miejscach.","sec1BtnFlat":"▶ Za nisko (−25 ct)","sec1BtnClean":"▶ Czysto (0 ct)","sec1BtnSharp":"▶ Za wysoko (+25 ct)","sec2Tag":"2. Słyszenie dudnień","sec2Chip":"Akustyczny kompas","sec2Title":"Dlaczego ucho odbiera nieczystość jako „falowanie”","sec2Lead":"Gdy dwa dźwięki są minimalnie rozstrojone, ich fale na przemian się wzmacniają i znoszą, tworząc rytmiczne pulsowanie zwane <strong>dudnieniem</strong>. Im większy błąd, tym szybsze migotanie. Gdy dźwięk zbliża się do czystego miejsca, falowanie zwalnia i znika w spokojnym rezonansie. Tempo zależy też od wysokości: przy a¹ (440 Hz) 30 centów daje ok. 8 dudnień na sekundę, a 10 centów ok. 2,5 – oktawę niżej tylko połowę.","sec2Facts":[{"name":"±30–35 ct (wyraźne)","desc":"Szybkie, niespokojne drżenie – łatwe do usłyszenia i idealne na start."},{"name":"±15–20 ct (średnie)","desc":"Wyraźne pulsowanie przypominające łagodne tremolo w brzmieniu."},{"name":"±5–10 ct (subtelne)","desc":"Powolne, miękkie falowanie – strefa precyzji chóru, orkiestry i studia."},{"name":"0 ct (zaskoczenie)","desc":"Spokojny blask i otwarty rezonans – dźwięk „wskakuje na miejsce”."}],"sec2BtnFast":"▶ Szybkie dudnienie (+30 ct)","sec2BtnSlow":"▶ Wolne falowanie (+10 ct)","sec2BtnLocked":"▶ Czysto w punkt (0 ct)","sec3Tag":"3. Strój czysty a równomiernie temperowany","sec3Chip":"Dlaczego 5 : 4 „zaskakuje”","sec3Title":"W akordzie „czysto” brzmi inaczej niż na fortepianie","sec3Lead":"Fortepian korzysta ze <strong>stroju równomiernie temperowanego</strong> (każdy półton ma równo 100 centów), dzięki czemu wszystkie 24 tonacje działają jednakowo. Głosy, smyczki i dęte mogą korygować każdy dźwięk na żywo i stroić akordy <strong>czysto</strong>, aby alikwoty spotkały się bez dudnień:","sec3Ratios":[{"name":"Oktawa (2 : 1)","offset":"0 ct","desc":"Identyczna w obu systemach – całkowicie spokojna, otwarta i bez tarcia."},{"name":"Czysta kwinta (3 : 2)","offset":"+2 ct","desc":"Zaledwie 2 centy szersza niż na fortepianie – stabilny kręgosłup każdego zespołu."},{"name":"Tercja wielka (5 : 4)","offset":"−14 ct","desc":"Wyraźnie niższa niż na fortepianie! W akordzie durowym właśnie to daje ciepły, świetlisty efekt „zaskoczenia”."},{"name":"Tercja mała (6 : 5)","offset":"+16 ct","desc":"Wyraźnie wyższa niż na fortepianie – daje akordom molowym klarowny spokój zamiast ciężkości."}],"sec3Note":"<strong>Ważne w ćwiczeniu:</strong> W Trenerze intonacji za „czysto” uznaje się właśnie <em>strój czysty</em> względem burdonu lub akordu – tak samo, jak intonują chóry, smyczki i dęte.","sec3BtnThirdEt":"▶ Tercja wielka temperowana (+14 ct)","sec3BtnThirdJust":"▶ Tercja wielka czysta (5 : 4)","sec3BtnChordCompare":"▶ Akord durowy: temperowany → czysty","sec4Tag":"4. Intonacja w kontekście","sec4Chip":"Harmonia i melodia","sec4Title":"Ten sam dźwięk wymaga innego dostrojenia zależnie od roli","sec4Lead":"Dobra intonacja nie jest sztywna – muzycy nieustannie równoważą słyszenie <strong>pionowe</strong> (akordowe) i <strong>poziome</strong> (melodyczne):","sec4Items":["<strong>Tercje akordowe (pionowo):</strong> W trzymanych akordach durowych delikatnie obniż tercję wielką (−14 ct), a w molowych lekko podnieś tercję małą (+16 ct), aż znikną dudnienia.","<strong>Dźwięki prowadzące (poziomo):</strong> W melodii dźwięk prowadzący (np. H przed C) często lekko ciąży w górę ku tonice, wzmacniając napięcie melodyczne.","<strong>Pryma i kwinta jako kotwice:</strong> Bas i kwinta tworzą fundament. Gdy stoją stabilnie, tercje i seksty niemal same odnajdują swoje miejsce.","<strong>Głośność i rejestr:</strong> W crescendo i wysokich dźwiękach łatwo pójść za wysoko – zachowaj swobodę i słuchaj w dół ku basowi."],"sec4BtnChordSharp":"▶ Akord durowy: tercja za wysoko (+18 ct ponad czystą)","sec4BtnChordJust":"▶ Akord durowy: strój czysty","sec4BtnMinorJust":"▶ Akord molowy: strój czysty","sec5Tag":"5. Typowe pułapki w praktyce","sec5Chip":"Głos, smyczki, dęte","sec5Title":"Na co szczególnie zwracają uwagę różne instrumenty","sec5Lead":"Każdy instrument ma własne nawyki intonacyjne – ich znajomość pozwala błyskawicznie korygować strój ze słuchu:","sec5Tips":[{"name":"Śpiew i chór","desc":"Opadające frazy i długie nuty często zjeżdżają w dół; z kolei wielką tercję w akordzie końcowym lepiej rozluźnić, zamiast wypychać ją w górę."},{"name":"Smyczki (skrzypce, wiolonczela …)","desc":"Wykorzystuj puste struny jako czyste kwinty odniesienia i przy zmianie pozycji najpierw usłysz dźwięk w głowie, a potem połóż palec."},{"name":"Dęte (drewniane i blaszane)","desc":"Zadęcie, powietrze i temperatura zmieniają wysokość wybranych dźwięków – ćwiczenie z burdonem uczy odruchowej korekty."},{"name":"Gitara i progi","desc":"Zbyt mocny docisk albo podciąganie struny w bok zawyża dźwięk; dociskaj strunę tuż za progiem lekką ręką."}],"sec6Tag":"6. Kompas ćwiczeń dla wrażliwych uszu","sec6Chip":"Strategia praktyki","sec6Title":"4 kroki do pewnej intonacji","sec6Lead":"Czysta intonacja to nie wrodzony dar, lecz codzienne osłuchanie – już kilka minut dziennie nad spokojnym dźwiękiem odniesienia wyraźnie wyostrza słuch:","sec6Steps":["<strong>1. Najpierw usłysz fundament:</strong> Pozwól burdonowi lub akordowi chwilę wybrzmieć, zanim ocenisz – szukaj spokojnego „zaskoczenia”, nie oderwanej wysokości.","<strong>2. Cicho zanuć:</strong> Gdy masz wątpliwość, zanuć najpierw odniesienie, a potem dźwięk docelowy – ciało często od razu czuje, czy trzeba pójść wyżej czy niżej.","<strong>3. Słuchawki i umiarkowana głośność:</strong> Szczególnie przy ±5–15 centach subtelne dudnienia słychać w słuchawkach znacznie wyraźniej niż z głośnika telefonu.","<strong>4. Łącz Burdon z Trenerem:</strong> Graj lub śpiewaj wolne skale z narzędziem <em>Burdon i dźwięk odniesienia</em>, a potem szlifuj ucho od poziomu 1 do 5 w <em>Trenerze intonacji</em>."],"sec6JumpIntervals":"Do Interwałów →","sec6JumpVocals":"Do Śpiewu i głosu →","sec6JumpPhysics":"Do Fizyki i dźwięku →","sec6JumpTemperament":"Artykuł: Strój i komat →"};
const TABLATURE_REFERENCE_COPY_PL = {"sec1Tag":"1. Sześć linii, sześć strun","sec1Chip":"Wysoka struna na górze","sec1Title":"Obraz gryfu","sec1Lead":"<strong>Tabulatura</strong>, w skrócie <strong>tab</strong>, pokazuje, gdzie położyć palce na gitarze. Każda linia oznacza jedną strunę: na samej górze cienka, wysoka <strong>struna e</strong>, na samym dole gruba, niska <strong>struna E</strong>.","sec1Memory":"<strong>Jak to zapamiętać:</strong> Połóż gitarę płasko na kolanach, strunami do sufitu. Z twojej strony wysoka struna e leży teraz najdalej, czyli na górze, dokładnie jak w tabulaturze.","sec1FigTitle":"Akord C-dur: najpierw dźwięk po dźwięku, potem razem","sec1FigText":"Od lewej: struna A na 3. progu, struna D na 2. progu, pusta struna G, struna {h} na 1. progu, pusta wysoka struna e. Po prawej stronie wszystkie pięć brzmi jednocześnie.","sec1BtnSeq":"Po kolei","sec1BtnAll":"Razem","sec1Points":["Litery po lewej to nazwy strun. Wiele tabulatur je pomija.","„TAB” na początku mówi tylko, że to tabulatura, a nie pięciolinia."],"sec2Tag":"2. Czytanie liczb","sec2Chip":"Próg, nie palec","sec2Title":"Każda liczba to próg","sec2Lead":"Liczba mówi, na którym <strong>progu</strong> docisnąć strunę. Liczą się pola między metalowymi prętami na gryfie. Odlicza się je od główki gitary.","sec2Points":["<strong>3</strong> oznacza: dociśnij na 3. progu. Którym palcem, tego tu nie ma.","<strong>0</strong> oznacza pustą strunę: szarpnij bez dociskania.","<strong>x</strong> oznacza stłumioną strunę: tylko jej dotykasz i słychać kliknięcie.","<strong>Obok siebie</strong> znaczy po kolei, od lewej do prawej. <strong>Jedna nad drugą</strong> znaczy jednocześnie.","Jeśli na linii nie ma liczby, nie grasz tej struny."],"sec2FigTitle":"Krótki riff do śledzenia","sec2FigText":"Zaczyna się tak: dwa razy pusta struna A, struna A na 3. progu, pusta struna D. Na końcu dwie struny brzmią jednocześnie. Znacznik pokazuje, gdzie jesteś.","sec2Btn":"Posłuchaj riffu","sec3Tag":"3. Tabulatura, diagram czy nuty?","sec3Chip":"Trzy sposoby zapisu","sec3Title":"Trzy razy ten sam akord a-moll","sec3Lead":"Tabulatura i nuty pokazują tu akord dźwięk po dźwięku. Diagram pokazuje go od razu w całości.","sec3Btn":"Posłuchaj","sec3TabTitle":"Tabulatura","sec3TabText":"<strong>Pokazuje</strong> strunę, próg i kolejność. <strong>Brakuje</strong> nazw dźwięków i często rytmu.","sec3GripTitle":"Diagram akordu","sec3GripLabel":"Diagram a-moll, od niskiej struny E: nie grać, pusta, 2. próg, 2. próg, 1. próg, pusta","sec3GripText":"<strong>Pokazuje</strong> cały chwyt. Struny biegną pionowo, niska struna E jest po lewej, a x znaczy: nie grać. <strong>Brakuje</strong> kolejności i rytmu.","sec3NotesTitle":"Nuty","sec3NotesText":"<strong>Pokazują</strong> wysokość i długość dźwięku, dla każdego instrumentu. <strong>Brakuje</strong> informacji, na której strunie go zagrać.","sec3Tool":"Na gryfie zobaczysz każdy chwyt także jako tabulaturę. Dotknij tam „Tabulatura”.","sec4Tag":"4. Rytm w tabulaturze","sec4Chip":"Raz jest, raz go nie ma","sec4Title":"Te same liczby, inny rytm","sec4Lead":"Liczby mówią, co zagrać, ale nie, jak długo ma to brzmieć. Spotkasz trzy rozwiązania:","sec4Points":["<strong>Bez rytmu:</strong> Tak wygląda wiele tabulatur w internecie. Odstępy między liczbami to co najwyżej wskazówka.","<strong>Laski przy tabulaturze:</strong> Kreski i belki są tuż przy liczbach albo pod liniami.","<strong>Nuty powyżej:</strong> Pięciolinia pokazuje rytm, tabulatura chwyt."],"sec4LegendTitle":"Tak zapisuje to Lauscher","sec4LegendText":"Od lewej: <strong>ćwierćnuta</strong> z laską, dwie <strong>ósemki</strong> z belką, <strong>półnuta</strong> z kółkiem i laską, <strong>cała nuta</strong> z kółkiem bez laski. Nie ma stałej reguły, inne zeszyty zapisują to inaczej.","sec4ATitle":"Rytm A","sec4AText":"Dwie ćwierćnuty, dwie ósemki, jedna ćwierćnuta.","sec4ABtn":"Posłuchaj rytmu A","sec4BTitle":"Rytm B","sec4BText":"Cztery ósemki, potem półnuta.","sec4BBtn":"Posłuchaj rytmu B","sec4Tip":"<strong>Wskazówka:</strong> Najpierw słuchaj, potem graj. Gdy masz brzmienie w uchu, tabulatura musi ci już tylko pokazać, gdzie je znaleźć.","sec4Article":"Artykuł: Czy ta tabulatura się zgadza? →","sec5Tag":"5. Znaki wykonawcze","sec5Chip":"W druku i w internecie","sec5Title":"Jak zagrać dźwięk","sec5Lead":"Znaki przy liczbach zdradzają technikę gry. Na obrazku widzisz znak drukowany, a obok nazwy zapis z tabulatur internetowych.","sec5Hammer":"Szarpnij tylko pierwszy dźwięk. Drugi zagrasz, uderzając palcem w strunę na gryfie.","sec5Pull":"Szarpnij tylko pierwszy dźwięk. Potem oderwij palec, a zabrzmi niższy dźwięk.","sec5Slide":"Palec ślizga się po strunie do następnej liczby, w górę albo w dół.","sec5Bend":"Podciągnij strunę w bok, aż dźwięk się podniesie. ½ oznacza: o półton wyżej.","sec5Vibrato":"Palec na gryfie lekko porusza struną i dźwięk faluje.","sec5Palm":"Krawędź dłoni leży lekko na strunach przy mostku. Brzmi to krótko i głucho.","sec5MuteName":"Stłumiony dźwięk","sec5Mute":"Dłoń na gryfie tylko dotyka struny. Słychać kliknięcie, bez wyraźnego dźwięku.","sec5Note":"Tabulatury w internecie nie są jednolite. Na początku lub na końcu często jest objaśnienie znaków.","sec6Tag":"6. Strój i kapodaster","sec6Chip":"Zwykle na początku","sec6Title":"Najpierw nastrój, potem graj","sec6Lead":"Jeśli nic nie podano, obowiązuje <strong>strój standardowy</strong>, od najniższej: E A D G {h} e. Inny strój lub kapodaster jest zwykle podany na początku tabulatury.","sec6FigTitle":"Drop D","sec6FigText":"Niską strunę E stroi się o cały ton niżej, do D. Dzięki temu mocne akordy na trzech niskich strunach zagrasz jednym palcem.","sec6Points":["<strong>Z kapodastrem</strong> liczby odlicza się od niego: 0 to struna zaczynająca się przy kapodastrze, 2 to drugi próg za nim.","Gdy kapodaster jest na 2. progu, wszystko brzmi o dwa półtony wyżej. Liczby się nie zmieniają."],"sec7Tag":"7. Bas i inne instrumenty","sec7Chip":"Linie = struny","sec7Title":"Cztery struny, cztery linie","sec7Lead":"Tabulatury istnieją dla wielu instrumentów szarpanych, zwykle z jedną linią na strunę. <strong>Bas</strong> ma cztery: na górze wysoka struna G, na dole niska struna E.","sec7FigTitle":"Linia basu w C-dur","sec7FigText":"Na telefonie niskie dźwięki lepiej słychać w słuchawkach.","sec7Btn":"Posłuchaj linii basu","sec7Points":["<strong>Ukulele:</strong> też cztery linie, od dołu G C E A. Zwykle G jest wysokie, a wtedy najniższa linia nie jest najniższą struną.","<strong>O oktawę niżej:</strong> Gitara i bas brzmią o oktawę niżej, niż zapisano ich nuty. W tabulaturze nie ma to znaczenia, bo pokazuje ona chwyt."],"linkTitle":"Tabulatury na gitarę i bas","linkText":"Oprócz nut jest tabulatura: linie oznaczają struny, a liczby progi.","linkBtn":"Wiedza: tabulatura →"};
const SOLFEGE_STEPS_PL = [{"syllable":"Do","degree":"I stopień (Pryma toniki)","semitones":0,"resolvePath":[0],"resolveDesc":"Już w domu, w tonice (Do potwierdza pełny spokój)","color":"sage","character":"Kamień węgielny, równowaga, powrót do domu","desc":"Wszystkie pozostałe stopnie skali czerpią swoje napięcie wyłącznie z relacji wobec Do. Gdy melodia wraca do Do, ucho odczuwa ulgę."},{"syllable":"Re","degree":"II stopień (Supertonika)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Rozwiązuje się w dół do toniki: Re → Do","color":"peach","character":"Lekkie zawieszenie, pytanie, krok naprzód","desc":"Re zawisa łagodnie między Do a Mi. Zakończenie frazy na Re brzmi otwarcie i pytająco — dźwięk naturalnie chce zejść o stopień w dół na Do."},{"syllable":"Mi","degree":"III stopień (Medianta / tercja wielka)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Spokojnie schodzi po gamie w dół: Mi → Re → Do","color":"sage","character":"Ciepła, pogodna, świetlista i łagodnie stabilna","desc":"Mi nadaje całej skali durową jasność. W drodze do domu schodzi spokojnie przez Re prosto do toniki Do."},{"syllable":"Fa","degree":"IV stopień (Subdominanta)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Ciąży w dół po półtonie do toniki: Fa → Mi → Re → Do","color":"peach","character":"Wyrazista, poważna, skierowana ku dołowi","desc":"Fa leży zaledwie półton nad Mi! Ta ciasna odległość tworzy wyraźne przyciąganie w dół: najpierw Fa opada w Mi, a potem przez Re schodzi do Do."},{"syllable":"Sol","degree":"V stopień (Dominanta)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Wspina się w górę do górnej toniki: Sol → La → Ti → Do","color":"sage","character":"Promienna, otwarta, silna, drugi filar skali","desc":"Począwszy od Sol, górna połowa oktawy dąży do góry w stronę wysokiego Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"VI stopień (Submedianta / moll równoległy)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Prowadzi w górę do górnej toniki: La → Ti → Do","color":"lilac","character":"Liryczna, czuła, lekko nostalgiczna","desc":"La to jednocześnie tonika mola równoległego. W trybie durowym dąży przez dźwięk prowadzący Ti w górę do jasnego Do."},{"syllable":"Ti","degree":"VII stopień (Dźwięk prowadzący)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Bezpośrednie przyciąganie w górę: Ti → Do","color":"peach","character":"Magnetyczna, niepohamowana, ostro dąży wzwyż","desc":"Ti dzieli od górnego Do zaledwie jeden półton. Żaden inny stopień skali nie domaga się rozwiązania tak usilnie jak Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_PL = [{"syllable":"Do","degree":"1. stopień (tonika)","semitones":0,"resolvePath":[0],"resolveDesc":"Spoczywa już na tonice molowej (Do powtarza się dla potwierdzenia)","color":"sage","character":"Poważny dom, ciemny punkt spoczynku","desc":"Także w molu Do pozostaje toniką, do której wszystko wraca. Akord molowy Do – Me – Sol barwi ten dom ciemniej i poważniej niż w durze."},{"syllable":"Re","degree":"2. stopień (supertonika)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Rozwiązanie w dół do toniki: Re → Do","color":"peach","character":"Niespokojny, poszukujący, jak westchnienie","desc":"Re leży cały ton nad Do. Ponieważ tuż nad nim jest niższe Me, w molu Re brzmi ciaśniej i niespokojniej – opada z powrotem do Do."},{"syllable":"Me","degree":"♭3. stopień (tercja mała)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Schodzi w dół po skali: Me → Re → Do","color":"lilac","character":"Melancholijny, ciepło-ciemny, zamyślony","desc":"Me to tercja mała, która czyni tonację molową – dokładnie półton niżej niż Mi w durze. Ten jeden dźwięk barwi całe brzmienie smutkiem lub zadumą."},{"syllable":"Fa","degree":"4. stopień (subdominanta)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Rozwiązanie w dół do toniki: Fa → Me → Re → Do","color":"peach","character":"Ciężki, żałosny, ciągnący w dół","desc":"W molu Fa leży cały ton nad Me. Niesie molową subdominantę (iv) i schodzi przez Me i Re z powrotem do Do."},{"syllable":"Sol","degree":"5. stopień (dominanta)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Wznosi się do górnej toniki: Sol → Le → Te → Do","color":"sage","character":"Stabilny, otwarty, druga kotwica","desc":"Kwinta jest taka sama w durze i w molu. Od Sol linia wznosi się przez górną połowę skali molowej do wysokiego Do."},{"syllable":"Le","degree":"♭6. stopień (seksta mała)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Wznosi się do górnej toniki: Le → Te → Do","color":"lilac","character":"Tęskny, bolesny, dramatyczny","desc":"Le leży tylko półton nad Sol, dlatego mocno ciągnie w dół (Le → Sol) – typowe dla żałosnych melodii molowych. Tutaj słyszysz drogę w górę przez Te do wysokiego Do."},{"syllable":"Te","degree":"♭7. stopień (septyma mała)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Rozwiązanie w górę do górnej toniki: Te → Do","color":"peach","character":"Miękki, modalny, bez napięcia dźwięku prowadzącego","desc":"Te leży cały ton pod górnym Do, więc ciągnie znacznie słabiej niż Ti w durze. Dla mocnego zakończenia mol harmoniczny podwyższa ten stopień z powrotem do Ti – słyszysz go w durowym akordzie V kadencji."}];
const KNOWLEDGE_ARTICLES_PL = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Po co ćwiczyć słuch muzyczny?","subtitle":"Co otwiera wyćwiczone ucho, komu służy i jak zacząć mądrze","tag":"Podstawy i motywacja","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Po co trenować słuch?</span>
        <h2>Most między muzyką w głowie a instrumentem w dłoniach</h2>
        <p class="article-lead">
          Z pewnością znasz to uczucie: słyszysz w głowie melodię albo ulubiony utwór, lecz na instrumencie musisz po omacku szukać właściwych dźwięków. <strong>Kształcenie słuchu</strong> buduje most, dzięki któremu skoki, akordy i groove stają się natychmiast czytelne dla ucha.
        </p>

        <h3>Co dokładnie daje regularne ćwiczenie słuchu?</h3>
        <ul class="article-steps-list">
          <li><strong>Szybsze granie utworów i melodii ze słuchu:</strong> Zamiast szukać dźwięk po dźwięku, od razu rozpoznajesz skoki (<em>„O, to kwinta czysta w górę!”</em>) oraz znajome kadencje (<em>„To przecież I–V–vi–IV!”</em>).</li>
          <li><strong>Większa swoboda w improwizacji i komponowaniu:</strong> Gdy czujesz w uszach brzmienie subdominanty, dźwięku prowadzącego czy synkopy, dżemowanie, pisanie piosenek i praca w DAW idą prosto za Twoimi pomysłami.</li>
          <li><strong>Czystsza intonacja i lepsze zgranie w zespole:</strong> Natychmiast wychwytujesz czyste brzmienie w chórze lub zespole i dokładniej trzymasz wspólny puls.</li>
          <li><strong>Słyszenie nut oczami wyobraźni:</strong> Zapis nutowy i funkcje akordów przestają być suchymi znakami — słyszysz muzykę jeszcze zanim dotkniesz klawiszy.</li>
        </ul>

        <h3>Dla kogo jest taki trening?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Początkujący i ciekawi świata (od 8 lat)</h5>
            <p>Nie musisz znać biegle nut ani teorii z akademii muzycznej. Uczysz się przez uważne słuchanie i bezpośrednie porównywanie, budując muzyczną intuicję od pierwszego dnia.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentaliści i wokaliści</h5>
            <p>Idealne dla gitarzystów, pianistów, dęciaków i chórzystów, którzy chcą uniezależnić się od tabulatur i pewnie trzymać swoją partię.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Songwriterzy, beatmakerzy i producenci</h5>
            <p>Wyostrza słuch w DAW do błyskawicznego rozpoznawania progresji akordów, linii basu, mikrotajmingu i balansu pasm w miksie.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Zaawansowani i przygotowujący się do egzaminów</h5>
            <p>Rozwijaj słuch na substytutach trytonowych, wszystkich interwałach chromatycznych, metrach nieregularnych, wąskich pasmach EQ i modulacjach.</p>
          </div>
        </div>

        <h3>Największy mit: czy trzeba mieć „słuch absolutny”?</h3>
        <p>
          <strong>Absolutnie nie!</strong> Słuch absolutny (nazwanie przypadkowego dźwięku bez żadnego odniesienia) to rzadkość niemal zbędna w praktyce. Cała muzyka opiera się na <strong>słuchu relatywnym (funkcyjnym)</strong> — czyli na tym, jak dźwięki i akordy oddziałują <em>względem siebie nawzajem</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Natychmiastowy dowód: Twoje ucho już słyszy kontekst</h4>
          <p>Niezależnie od tego, czy utwór jest w C-dur czy w F-dur, gdy tylko pojawi się centrum tonalne, od razu wyczuwasz napięcie dominanty (<strong>V</strong>) i ukojenie powrotu na tonikę (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Posłuchaj kadencji doskonałej (I – IV – V7 – I)</button>
        </div>

        <h3>Jak robić stałe postępy (zasada 10 minut)</h3>
        <ul class="article-steps-list">
          <li><strong>Krótko i systematycznie:</strong> 5–10 skupionych minut cztery razy w tygodniu daje wielokrotnie więcej niż dwugodzinny maraton raz w niedzielę.</li>
          <li><strong>Włącz głos i ciało:</strong> Podśpiewuj po cichu szukany dźwięk, wystukuj puls stopą i po każdym błędzie porównaj <strong>Twój wybór</strong> z <strong>Szukane</strong>.</li>
          <li><strong>Ciekawość zamiast presji:</strong> Pomyłka uczy ucho równie mocno jak trafienie — to porównanie dwóch dźwięków obok siebie kalibruje percepcję.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Jak rozmawiać o muzyce?","subtitle":"Jak prosto opisywać nastrój, obrazy i wrażenia ze słuchania — bez żargonu teoretycznego","tag":"Słuchanie i rozmowa","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Percepcja i język</span>
        <h2>Opowiadać o muzyce bez nut, akordów i trudnych terminów</h2>
        <p class="article-lead">
          Utwór głęboko Cię porusza, trzyma w napięciu albo maluje w głowie wyraźny film — lecz gdy ktoś pyta: <em>„I jak Ci się podoba?”</em>, z ust ucieka tylko krótkie <em>„Fajne”</em> lub <em>„Jakoś mi nie siadło”</em>. Dlaczego tak trudno ubrać wrażenia muzyczne w słowa i jak zrobić to lekko?
        </p>

        <p>
          Wiele osób milczy, sądząc, że do rozmowy trzeba znać tonacje, nazwy akordów albo skład orkiestry. To nieprawda. W rozmowie ze znajomymi, na próbie zespołu czy lekcji muzyki liczy się nie techniczne <strong>„dlaczego”</strong>, lecz żywe <strong>„co”</strong>: co dociera do Twojego ucha? Co dzieje się w ciele i nastroju? Jak brzmienie zmienia się z sekundy na sekundę?
        </p>

        <div class="k-song-ref">
          <strong>Warto pamiętać:</strong> Nawet zawodowi dyrygenci, kompozytorzy filmowi, realizatorzy dźwięku i chórmistrzowie na co dzień mówią <em>obrazami zmysłowymi i fizycznymi metaforami</em>. Zdanie <em>„Początek brzmi jak gęsta poranna mgła, a w środku jakby nagle otworzyło się okno”</em> mówi dziesięć razy więcej niż sucha tabela terminów.
        </div>

        <h3>1. Złote przejście: od oceny do obserwacji</h3>
        <p>
          Ogólnikowe etykiety typu <em>„nudne”</em>, <em>„dziwne”</em> albo <em>„genialne”</em> ucina rozmowę, bo rozmówca nadal nie wie, co konkretnie usłyszałeś. Natomiast opisanie <strong>własnego wrażenia</strong> od razu otwiera dialog. Pomaga prosty trzystopniowy mostek:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gdzie dokładnie w utworze?</strong> Zakotwicz spostrzeżenie w czasie: <em>„Na samym początku”</em>, <em>„Gdy wszystko narasta w środku”</em>, <em>„Tuż przed finałem”</em> albo <em>„W momencie tego nagłego przejścia”</em>.</li>
          <li><strong>Co dzieje się ze mną?</strong> Mów w pierwszej osobie: <em>„Mam wrażenie…”</em>, <em>„Czuję, jakby…”</em>, <em>„W tym miejscu robi się we mnie…”</em></li>
          <li><strong>Jaki codzienny obraz pasuje?</strong> Pożyczaj słowa z przestrzeni, światła, dotyku albo ruchu: <em>„ciasno”</em>, <em>„ciepło”</em>, <em>„pędząco”</em>, <em>„jak głęboki oddech ulgi”</em>.</li>
        </ul>

        <h3>2. Sześć prostych wymiarów słuchania</h3>
        <p>
          Nie potrzebujesz słownika muzycznego. Prawie wszystko, co słyszysz, mieści się naturalnie w sześciu zwykłych, intuicyjnych kategoriach:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Nastrój i odcienie uczuć</h5>
            <p>Zajrzyj głębiej niż „wesołe / smutne”: czy brzmi to <em>przytulnie, tęsknie, dumnie, figlarnie, niepokojąco, krucho, uroczyście, ironicznie, kojąco</em> czy <em>słodko-gorzko</em>? Złożone połączenia trafiają w sedno: <em>„Na górze jest jasno, ale pod spodem słychać zmęczenie”</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Przestrzeń, bliskość i gęstość</h5>
            <p>Ile powietrza czuć wokół dźwięku? Pomogą przeciwieństwa: <em>ciasno, ciężko, gęsto, tłoczno</em> kontra <em>szeroko, zwiewnie, przejrzyście, pusto, krucho</em> — albo <em>szept tuż przy samym uchu</em> kontra <em>echo z drugiego końca wielkiej sali</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Barwa, temperatura i faktura</h5>
            <p>Wyobraź sobie dotyk dźwięku dłonią: jest <em>ciepły, złocisty, aksamitny, matowy, ziemisty, przydymiony, miękki</em> — czy <em>chłodny, szklany, srebrzysty, oślepiający, kłujący, ziarnisty, metaliczny</em>? Ciężar też pomaga: <em>ciężki jak ołów</em> albo <em>lekki jak piórko</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Ruch, energia i pęd</h5>
            <p>Wsłuchaj się w reakcję ciała: <em>pędzi naprzód, podskakuje, ciągnie się, potyka, kołysze, krąży w kółko, traci oddech, płynie, waha się</em>. Zapytaj siebie: <em>czy muzyka popycha naprzód, kołysze czy zatrzymuje czas?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Dramaturgia, napięcie i oddech</h5>
            <p>Każdy utwór opowiada przebieg historii: <em>zbieranie sił, wyczekiwanie, punkt zwrotny, nagłe uwolnienie, wyciszenie, długie wybrzmienie, pytanie bez odpowiedzi, powrót do domu</em>. Zdania jak <em>„Tu aż wstrzymuje się oddech”</em> każdy rozumie od razu.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Współpraca głosów i warstw</h5>
            <p>Nawet bez nazw instrumentów łatwo opisać role: <em>„Jeden głos wysuwa się do przodu i opowiada, a reszta kładzie pod spód miękki dywan”</em>, <em>„jakby podawali sobie piłkę”</em> albo <em>„maszerują jak jedna zwarta ściana”</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Test dźwiękowy: usłysz kontrasty na żywo</h4>
          <p>Zapomnij o teorii na dziesięć sekund — po prostu zauważ, jakie <strong>codzienne odczucie</strong> pojawia się w każdej parze:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Ciasno i gęsto</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Szeroko i zwiewnie</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Ciepło i miękko</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Ostro i jasno</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Sprężyście naprzód</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Nieważko i spokojnie</button>
          </div>
        </div>

        <h3>3. Co pomaga rozmowie — a co ją blokuje</h3>
        <p>
          Kilka nawyków potrafi niepostrzeżenie urwać muzyczną rozmowę albo wywołać nieporozumienie — zwłaszcza między osobami o różnym doświadczeniu.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Ślepe uliczki i etykiety</h5>
            <p><strong>Puste oceny:</strong> „Ładne / słabe / kiczowate / profesjonalne / niemuzykalne”. Przybijają pieczątkę, nie zdradzając, co właściwie usłyszałeś.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Konkret i otwartość</h5>
            <p><strong>Opisz zmianę:</strong> „Cichy wstęp od razu mnie wciągnął, ale w połowie zrobiło się dla mnie trochę zbyt nerwowo i ostro na górze”.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Rzucanie terminami na chybił trafił</h5>
            <p>Używanie słów „fałsz”, „atonalne”, „przesterowane” czy „za dużo dynamiki”, gdy masz na myśli „trze o siebie”, „zbyt kłujące” albo „brakuje ciepła” — zawodowcy rozumieją te słowa zupełnie technicznie.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Uczciwe porównanie z życia</h5>
            <p>Zostań naturalny: „Nie znam nazwy z teorii, ale tutaj mam wrażenie, jakby dwa chropowate brzegi ocierały się o siebie, a za chwilę znowu miękły”.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ataki na gust i stereotypy</h5>
            <p>„To nie ma duszy” albo „Typowa muzyka do windy / komercja”. Umniejszanie gatunku od razu gasi ciekawość drugiej strony.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nazwij fakturę i kontrast</h5>
            <p>„Dla mnie ten fragment płynie tak równo i gładko, aż zaczyna mi brakować jakiejś niespodzianki albo wyraźniejszej krawędzi”.</p>
          </div>
        </div>

        <h3>4. Tłumacz zdań: od „no jakoś tak” do sedna</h3>
        <p>
          Często wystarczy zamienić ogólnik na jeden obraz, aby każdy od razu złapał, o co Ci chodzi:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Zamiast: „Brzmi jakoś krzywo / dziwnie”.</strong>
              <span>Spróbuj: „Coś tu niespokojnie zgrzyta — przez moment traci się równowagę pod stopami”.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Zamiast: „Strasznie nudne”.</strong>
              <span>Spróbuj: „Muzyka bardzo długo stoi w jednym nastroju — cały czas czekam na jakąś iskrę lub zmianę”.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Zamiast: „Ale petarda!”</strong>
              <span>Spróbuj: „Ten moment wejścia otwiera się tak szeroko, jakbyś nagle wyszedł na świeże powietrze”.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Zamiast: „To leci za szybko”.</strong>
              <span>Spróbuj: „Tutaj dźwięki jakby wpadają na siebie i gonią się — choć sam puls wcale nie przyspiesza”.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Zamiast: „Za głośno i męcząco!”</strong>
              <span>Spróbuj: „W kulminacji wszystko zbija się w jedną ciasną bryłę i kłuje uszy zbyt ostrą górą”.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Zamiast: „Po prostu smutna piosenka”.</strong>
              <span>Spróbuj: „Nie jest tragiczna — raczej cicha, zamyślona i domowo przytulna, jak późne popołudnie”.</span>
            </div>
          </div>
        </div>

        <h3>5. Wskazówki w różnych sytuacjach</h3>
        <ul class="article-steps-list">
          <li><strong>Po koncercie lub przy wspólnym słuchaniu ze znajomymi:</strong> Zamiast suchego <em>„Podobało się?”</em> zapytaj ciekawiej: <em>„Który moment najbardziej został Ci w głowie?”</em>, <em>„Jaka pogoda albo scena filmowa pasuje do tego numeru?”</em> albo <em>„Gdzie Cię złapało, a gdzie uwaga uciekła?”</em></li>
          <li><strong>W chórze, zespole albo na lekcji:</strong> Najpierw doceń to, co działa (<em>„Początek brzmi niezwykle intymnie i blisko — przy powtórce przydałoby się jeszcze więcej światła i uniesienia”</em>). A jako uczeń mów śmiało: <em>„Tutaj jest mi za ciasno / ciężko / nerwowo”</em> — dobry nauczyciel od razu przełoży to na konkretną wskazówkę techniczną.</li>
          <li><strong>Kiedy dwie osoby słyszą coś zupełnie innego:</strong> Tam, gdzie Ty czujesz <em>spokój</em>, ktoś inny może usłyszeć <em>samotność</em>. Nasze wspomnienia i nastrój zawsze słuchają razem z nami — to właśnie wymiana perspektyw czyni rozmowy o muzyce tak ciekawymi.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ściągawka kieszonkowa (4 proste pytania w każdym momencie)</h4>
          <p>Gdy nagle zabraknie słów, wybierz tylko <strong>jeden</strong> z tych czterech kierunków:</p>
          <ul class="article-steps-list">
            <li><strong>Barwa i temperatura:</strong> Ciepło, miękko i ciemno — czy chłodno, jasno i wyraziście?</li>
            <li><strong>Przestrzeń:</strong> Ciasno i z bliska — czy szeroko, lekko i z oddechem?</li>
            <li><strong>Ruch:</strong> Pcha do przodu, kołysze, potyka się — czy unosi bez ciężaru?</li>
            <li><strong>Punkt zwrotny:</strong> Która jedna chwila zmienia odczucie całego utworu?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Forma muzyczna","subtitle":"Rozpoznaj formę dwuczęściową i trzyczęściową, rondo oraz wariacje","tag":"Słuchanie i analiza","extraCopy":{"sentence":["„Satz” nabiera rozpędu","Te same trzy dźwięki mogą też rozpocząć inną budowę melodii. Po niemiecku nazywa się ona „Satz”, a po angielsku „sentence”. Pomysł od razu się powtarza, często na innej wysokości. Potem cząstki stają się krótsze i prą ku kadencji. Okres pyta i odpowiada, a „Satz” zmierza do celu.","▶ Posłuchaj przykładu „Satz”"],"strophic":["Pieśń zwrotkowa","Każda zwrotka przynosi nowy tekst, ale muzyka pozostaje ta sama. Już po pierwszej możesz śpiewać razem z innymi. Tak zbudowanych jest wiele pieśni ludowych, a także „Heidenröslein” Schuberta."],"through":["Pieśń przekomponowana","Tutaj każda część ma własną muzykę. Dzięki temu pieśń może krok po kroku podążać za opowieścią, jak w „Erlkönig” Schuberta. Całość spaja tam pulsujący fortepian. Słuchaj uważnie na granicach części: czy wraca coś znajomego?"],"bar":["Forma bar AAB","Dwie jednakowe części, zwane „Stollen”, prowadzą do trzeciej, nowej, czyli „Abgesang”. Tak budowali zwrotki już niemieccy minnesingerzy, a później powstało tak wiele chorałów, na przykład „Wachet auf, ruft uns die Stimme”. Inaczej niż w AABA muzyka kończy się tu na B."],"blues":["Blues dwunastotaktowy","Wiele zwrotek bluesowych też ma układ AAB, tutaj jako trzy wersy po cztery takty. Pierwszy się powtarza, trzeci odpowiada. Pod spodem zmieniają się akordy na pierwszym, czwartym i piątym stopniu: I, IV i V. Słuchaj początku każdego wersu. Drugi zaczyna się od IV, trzeci od V."],"aaba":["Forma piosenki AABA","Tak zbudowanych jest wiele standardów jazzowych, a także „Yesterday” Beatlesów. Temat A rozbrzmiewa dwa razy, aż wpadnie ci w ucho. Potem B, czyli mostek, wnosi coś nowego i kończy się otwarcie. Zanuć dalszy ciąg, zanim wróci A. Każda część trwa często osiem taktów. Tutaj ma tylko dwa."],"verseChorus":"W piosenkach popowych i rockowych zwykle przeplatają się zwrotka i refren. Każda zwrotka przynosi nowy tekst, a refren wraca z tymi samymi słowami. Tutaj przeczytasz, jak dołączają do nich intro, pre-chorus i mostek:","sonataKey":"Oto cała część sonaty w miniaturze. 1 to pierwszy temat, 2 to drugi temat, a strzałka oznacza łącznik. 1′ to przekształcony pierwszy temat.","sonataCompare":"Długi dźwięk w pierwszym temacie to C, czyli tonika. Odtwórz ekspozycję i repryzę jedna po drugiej i na końcu każdej zanuć ten dźwięk. W ekspozycji drugi temat kończy się na innym dźwięku, G. W repryzie odnajdziesz swoje C o oktawę niżej."},"render":() => renderMusicalFormArticle({
      heading: "Kiedy wraca początek?",
      lead: "Forma muzyczna mówi o tym, jak łączą się części utworu. Zanuć początek, a potem wsłuchaj się w powtórzenia, zmiany i kontrasty. Co wraca bez zmian? Co się zmienia? Co brzmi zupełnie inaczej?",
      periodTitle: "Od motywu do okresu",
      period: "Motyw to krótki, charakterystyczny pomysł muzyczny. Kilka motywów może utworzyć frazę, którą zaśpiewasz na jednym oddechu. Posłuchaj trzech dźwięków rozpoczynających obie połowy tego okresu. Poprzednik brzmi jak pytanie, a następnik odpowiada na nie wyraźniejszą kadencją.",
      periodPlay: "▶ Posłuchaj pytania i odpowiedzi",
      letters: "Większe części oznaczamy literami. Pierwsza to A. Gdy wraca bez zmian, znów piszemy A. Jej wariant oznaczamy jako A′, a nową część jako B. W tych miniaturach każda część trwa dwa takty.",
      binary: ["Forma dwuczęściowa", "W części A melodia wznosi się dwoma skokami i wraca do pierwszego dźwięku. Część B zaczyna się wysoko i opada trzema dłuższymi dźwiękami. Tu utwór kończy się na B."],
      ternary: ["Forma trzyczęściowa", "Początek jest taki sam. Pod koniec B zanuć pierwsze dźwięki A. Tym razem cała pierwsza część powraca, tworząc ramę dla części środkowej."],
      rondo: ["Rondo", "Część A powraca wielokrotnie jako refren. Przeplatają się z nim różne kuplety. Czy rozpoznajesz część C po trzech szybkich powtórzeniach niskiego dźwięku?"],
      variations: ["Temat z wariacjami", "W każdej wariacji słychać temat A. W A′ zmienia się tylko rytm. W A″ dodatkowe dźwięki wypełniają skoki melodii. Zwróć uwagę na pierwszy i ostatni dźwięk."],
      sonataTitle: "Forma sonatowa",
      sonata: "Sonata może mieć kilka części. Forma sonatowa opisuje budowę jednej z nich. Posłuchaj, w jakiej tonacji wraca znajomy temat.",
      stages: [
        ["Ekspozycja", "Pierwszy temat zaczyna się na przykład w C-dur. Łącznik prowadzi do drugiego tematu, tutaj w G-dur."],
        ["Przetworzenie", "Krótki motyw wędruje przez różne tonacje. Być może rozpoznasz go tylko po rytmie."],
        ["Repryza", "Wraca pierwszy temat. Teraz także drugi brzmi w tonacji głównej C-dur. Całość może zamknąć koda."]
      ],
      tipTitle: "Rozpisz formę ze słuchu",
      tip: "Wybierz ulubioną piosenkę. Za pierwszym razem zaznacz pauzy i wyraźne zakończenia. Za drugim sprawdź, czy po każdym z tych miejsc zaczyna się coś nowego, i zapisz kolejne litery. Jeśli w następnej zwrotce zmienia się tylko tekst, zostaw tę samą literę.",
      more: "Melodia i forma piosenki"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Historia muzyki i epoki","subtitle":"Siedem etapów od średniowiecza do dziś z przykładami i utworami do posłuchania","tag":"Słuch i nauka","render":() => renderMusicHistoryArticle({
      heading: "Ile głosów słyszysz?",
      lead: "Posłuchaj dwóch pierwszych przykładów jeden po drugim. Melodia pozostaje ta sama. Co się zmienia, gdy dołącza drugi głos?",
      examples: "Daty wyznaczają przybliżone granice epok w zachodniej muzyce artystycznej. Style się przenikają. Przyciski odtwarzają krótkie przykłady skomponowane do tego artykułu. Podane tytuły to propozycje do dalszego słuchania.",
      since: "Od 1945",
      listen: "Posłuchaj też",
      medieval: ["Średniowiecze", "Hildegarda z Bingen komponowała w klasztorze śpiewy liturgiczne. Nawet gdy wiele osób śpiewa razem tę samą melodię, słyszysz jedną linię. To jednogłosowość. W średniowieczu rozwijała się też wielogłosowość.", "Jedna melodia"],
      renaissance: ["Renesans", "Druk nut ułatwił rozpowszechnianie utworów. W motetach Josquina des Prez głosy przejmują od siebie pomysły. Posłuchaj, jak niższy głos powtarza początek wyższego. To imitacja.", "Dwa głosy"],
      baroque: ["Barok", "W Wenecji otwarto pierwsze publiczne teatry operowe. Od Vivaldiego po Bacha muzyka często opierała się na basso continuo. Klawesyn lub lutnia grały akordy nad linią basu. Tutaj nad basem krótki motyw schodzi stopniowo w dół. To progresja melodyczna.", "Progresja"],
      classical: ["Klasycyzm wiedeński", "Haydn, Mozart i Beethoven kształtowali życie muzyczne Wiednia. Wsłuchaj się w rozłożone akordy akompaniamentu. Melodia zaczyna się dwa razy tak samo. Które zakończenie brzmi jak pytanie, a które jak odpowiedź?", "Pytanie i odpowiedź"],
      romantic: ["Romantyzm", "W salonach i salach koncertowych fortepian śpiewał. Clara Schumann i Fryderyk Chopin występowali jako pianiści. Śledź górny głos. Opada półtonami, a pod koniec znów się wznosi.", "Linia chromatyczna"],
      modern: ["Wczesny modernizm", "W Paryżu eksperymentowano z barwą i rytmem. W balecie „Święto wiosny” Strawińskiego zaskakują akcenty. Policz tu osiem równych uderzeń. Akcenty dzielą je na dwie grupy po trzy i jedną po dwa.", "Akcenty 3 + 3 + 2"],
      contemporary: ["Od powojnia do dziś", "Muzyka elektroniczna, minimalizm i wiele innych nurtów współistnieją ze sobą. Steve Reich stosuje powtarzane wzory. W Partita for 8 Voices Caroline Shaw łączy śpiew, mowę i szept. W przykładzie przy każdym powtórzeniu dochodzi jeden dźwięk.", "Rosnący motyw"],
      tipTitle: "Jedna wskazówka rzadko wystarcza",
      tip: "Porównaj barok i minimalizm. W obu przykładach słyszysz powtórzenia. Czy motyw zmienia wysokość, czy staje się dłuższy? Najpierw opisz, co słyszysz, a potem spróbuj określić epokę.",
      world: "Systemy muzyczne świata"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Gatunki muzyczne","subtitle":"Od sonaty po requiem. Kto wykonuje muzykę i z jakiej okazji?","tag":"Słuch i nauka","render":() => renderMusicalGenresArticle({
      heading: "Co zdradza obsada?",
      lead: "Skrzypce i fortepian grają razem. Czy to już sonata? Obsada daje pierwszą wskazówkę. W rozpoznaniu gatunku utworu pomagają też okazja, tekst i budowa.",
      exampleTitle: "Jeden utwór, trzy pytania",
      example: "Czym jest Piąta Beethovena? Symfonią, to jej gatunek. Jak zbudowana jest pierwsza część? Ma formę sonatową. Z jakiej epoki pochodzi utwór? Z okresu klasycyzmu wiedeńskiego.",
      demos: "Przyciski odtwarzają krótkie przykłady skomponowane do tego artykułu. Wskazane utwory możesz później poznać w całości.",
      listen: "Posłuchaj też",
      instruments: "Kto prowadzi melodię?",
      sonata: ["Sonata", "Sonata ma często kilka części. Może być napisana na jeden instrument lub na dwa. Tutaj fortepian odpowiada skrzypcom. Na koniec grają razem.", "Skrzypce i fortepian"],
      quartet: ["Kwartet smyczkowy", "Ta nazwa oznacza zarówno zespół, jak i utwór dla niego. Dwoje skrzypiec, altówka i wiolonczela grają osobne partie. Policz wejścia od najniższego do najwyższego głosu.", "Cztery wejścia"],
      symphony: ["Symfonia", "Symfonia to utwór orkiestrowy, zwykle w kilku częściach. Pojedyncze instrumenty mogą na chwilę wysunąć się na pierwszy plan. Posłuchaj, jak instrumenty dęte blaszane przejmują melodię od smyczków.", "Orkiestra"],
      concerto: ["Koncert solowy", "Instrument solowy prowadzi dialog z orkiestrą. Początek jest taki sam jak w przykładzie symfonii. Tym razem fortepian odpowiada szybkim przebiegiem, potem wraca cała orkiestra. Gdy grają wszyscy, mówimy o tutti.", "Solo i tutti"],
      movement: "Jak porusza się muzyka?",
      march: ["Marsz", "Marsz wyznacza równy krok, często w metrum 2/4 lub 4/4. Licz przez cały przykład raz, dwa. Na raz przypada niski dźwięk basu.", "Metrum dwudzielne"],
      waltz: ["Walc", "Walc to taniec na trzy. Melodia ma tu te same dźwięki co w marszu. Ile lekkich akordów słyszysz teraz po każdym dźwięku basu?", "Metrum trójdzielne"],
      suite: ["Suita", "Suita łączy kilka samodzielnych utworów. W suicie barokowej często następują po sobie tańce takie jak allemande, courante, sarabanda i gigue. Suitę można też ułożyć z muzyki baletowej."],
      voices: "Co opowiada głos?",
      lied: ["Pieśń artystyczna", "Często jest to wiersz opracowany na głos i fortepian. Fortepian może ilustrować wydarzenia lub komentować słowa. Tutaj powtarza melodię głosu śpiewającego bez słów.", "Głos i fortepian"],
      opera: ["Opera", "Śpiewacy wcielają się na scenie w bohaterów akcji. Recytatyw często podąża za rytmem mowy. W arii postać może dłużej wyrażać jedno uczucie."],
      oratorio: ["Oratorium", "Soliści, chór i orkiestra często opowiadają historię biblijną, zazwyczaj bez inscenizacji. Są tu również arie i recytatywy. Sama aria rzadko pozwala odróżnić operę od oratorium."],
      texts: "Jaki tekst opracowano muzycznie?",
      cantata: ["Kantata", "Kantata często łączy kilka części na głosy i instrumenty. Może być religijna lub świecka. Bach pisał wiele kantat kościelnych na konkretne niedziele i święta."],
      mass: ["Msza", "Msza to opracowanie tekstów liturgicznych takich jak Kyrie, Gloria, Credo, Sanctus i Agnus Dei. Posłuchaj, jak cztery głosy chóru przechodzą od akordu do akordu w tym samym rytmie.", "Cztery głosy chóru"],
      requiem: ["Requiem", "Requiem to pierwotnie msza za zmarłych. Nazwa pochodzi od pierwszych słów „Requiem aeternam”, czyli „wieczny odpoczynek”. Później powstawały też utwory ku pamięci zmarłych do swobodnie dobranych tekstów."],
      tipTitle: "Posłuchaj jeszcze raz",
      tip: "Porównaj symfonię z koncertem. Kto odpowiada na ten sam początek? W całym utworze zwróć uwagę, czy ten instrument często przejmuje prowadzenie. Krótkie solo nie wystarczy, by rozpoznać koncert.",
      more: "Orkiestry i zespoły"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Fenomen 4 akordów","subtitle":"Dlaczego setki światowych hitów opierają się na jednej sekwencji","tag":"Kadencje i pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonia w popie</span>
        <h2>Dlaczego 4 akordy napędzają 1000 przebojów?</h2>
        <p class="article-lead">
          Od The Beatles (<em>Let It Be</em>) po Adele (<em>Someone Like You</em>), Green Day i Taylor Swift — wciąż ta sama sekwencja wraca na szczyty list: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Posłuchaj formuły od razu (w C-dur: C – G – Am – F):</h4>
          <p>Wsłuchaj się, jak zmienia się emocja w każdym kolejnym takcie:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Posłuchaj popowego obiegu (I – V – vi – IV)</button>
        </div>

        <h3>Psychologia ukryta w czterech taktach</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Takt 1 — Tonika (I):</strong> Wszystko startuje jasno, stabilnie i czytelnie. Ucho natychmiast wie, gdzie jest dom.
          </li>
          <li>
            <strong>Takt 2 — Dominanta (V):</strong> Otwiera horyzont i nadaje sprężysty ruch do przodu.
          </li>
          <li>
            <strong>Takt 3 — Moll równoległy (vi):</strong> To tutaj następuje emocjonalny zwrot! Zamiast wrócić wprost do domu, harmonia skręca w bok przez <em>kadencję zwodniczą</em>, wnosząc ciepłą zadumę.
          </li>
          <li>
            <strong>Takt 4 — Subdominanta (IV):</strong> Zamiast twardej kropki na końcu czwarty takt zostawia uchylone drzwi niczym głęboki wdech — idealnie, by bez szwu zacząć od początku!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Zmiana punktu startowego</h4>
          <p>
            Wielu producentów bierze te same cztery akordy, ale zaczyna pętlę od trzeciego taktu (od mola równoległego: <strong>vi – IV – I – V</strong>), jak Toto w refrenie <em>Africa</em>. Atmosfera od razu staje się mroczniejsza i bardziej dramatyczna (jak w <em>Numb</em> Linkin Park albo <em>Save Tonight</em> Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Porównaj start od mola (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Muzyczny magnetyzm: dźwięk prowadzący i tryton","subtitle":"Jak dwa kroki półtonowe zmuszają mózg do wyczekiwania rozwiązania","tag":"Napięcie i rozwiązanie","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Grawitacja harmoniczna</span>
        <h2>Dlaczego muzyka ciągnie nas do domu niczym magnes?</h2>
        <p class="article-lead">
          Słuchając muzyki tonalnej, nie odbieramy nut jako pojedynczych punktów, lecz czujemy siły przyciągania między nimi. Główną pracę wykonują dwa drobne mechanizmy półtonowe.
        </p>

        <h3>1. Dźwięk prowadzący (VII → I)</h3>
        <p>
          W gamie durowej między VII stopniem (<strong>H</strong> w C-dur) a górną toniką (<strong>C</strong>) jest tylko jeden półton. Zagraj gamę od C do H i zatrzymaj się — ucho niemal fizycznie domaga się ostatniego kroku:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala zatrzymana na H (niedokończona!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Posłuchaj rozwiązania H → C</button>
        </div>

        <h3>2. Rozwiązanie trytonu (V7 → I)</h3>
        <p>
          Dodaj septymę małą (<strong>F</strong>) do dominanty (G-dur) — powstaje <strong>G7</strong>, w którym dwa dźwięki tworzą pełen napięcia <strong>tryton</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (VII stopień) ciśnie o półton w górę do <strong>C</strong>.</li>
          <li><strong>F</strong> (IV stopień) opada o półton w dół do <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Usłysz, jak oba niestabilne dźwięki zamykają się do środka:</h4>
          <p>Najpierw F i H iskrzą razem w ostrym tarciu, po czym nieuchronnie schodzą się do E i C (czysty spokój):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Posłuchaj rozwiązania trytonu (F+H → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Chwyt na gęsią skórkę: molowe iv → I","subtitle":"Od The Beatles po Radiohead i Disneya: jak dur nabiera słodkiej nostalgii","tag":"Sekret songwritingu","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Barwa harmonii</span>
        <h2>Najbardziej wzruszający zwrot akordowy muzyki pop?</h2>
        <p class="article-lead">
          Wyobraź sobie słoneczny letni dzień (durowa tonika <strong>I</strong>), lekką chmurkę na niebie (subdominanta <strong>IV</strong>) — i nagle na krótką chwilę światło staje się złociste i nostalgiczne, zanim znów zaświeci słońce.
        </p>

        <h3>Co dzieje się w progresji IV → iv → I?</h3>
        <p>
          W C-dur subdominanta to <strong>F-dur (F – A – C)</strong>. Obniż środkowe <strong>A</strong> zaledwie o półton do <strong>As</strong> — i dur zmienia się w <strong>f-moll (iv)</strong>. Ta pożyczona nuta <strong>As</strong> (z c-moll) spływa miękko na <strong>G</strong> w C-dur, rysując aksamitną linię chromatyczną: <strong>A → As → G</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Porównaj oba warianty bezpośrednio po sobie:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Klasycznie: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Molowy czar: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Kultowe utwory z tym chwytem</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles — „In My Life”</strong></li>
          <li><strong>Radiohead — „Creep”</strong> (cały fundament zwrotki i refrenu: G – H – C – Cm)</li>
          <li><strong>Oasis — „Don’t Look Back in Anger”</strong> (w pre-chorusie)</li>
          <li><strong>Green Day — „Wake Me Up When September Ends”</strong></li>
          <li>Niezliczone finały filmów <strong>Disneya i Pixara</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonans i dysonans: taniec fal dźwiękowych","subtitle":"Od prostych proporcji liczbowych do pasma krytycznego ucha i kontekstu","tag":"Fizyka i akustyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fizyka i psychoakustyka</span>
        <h2>Dysonans to nie „błąd”, lecz energia ruchu!</h2>
        <p class="article-lead">
          Początkujący często utożsamiają <strong>konsonans</strong> z „ładnym”, a <strong>dysonans</strong> z „brzydkim”. W rzeczywistości to dwa bieguny opowieści: konsonans oznacza <em>spokój i dotarcie do celu</em>, a dysonans — <em>pęd do przodu, wyrazistość i potrzebę zmiany</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Szybki test słuchowy: napięcie dąży do ukojenia</h4>
          <p>Najpierw posłuchaj samej statyki — a potem poczuj, jak ostre opóźnienie czysto rozwiązuje się w tonice:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Sam konsonans (statyka)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Napięcie → Rozwiązanie</button>
          </div>
        </div>

        <h3>1. Bez czarno-białych podziałów: 4 poziomy spektrum</h3>
        <p>
          Już Pitagoras wykazał na monochordzie: im mniejsze liczby całkowite opisują stosunek częstotliwości dwóch dźwięków, tym gładziej łączą się ich fale. Akustyka wyróżnia cztery odcienie:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Konsonans doskonały (Pełne stopienie)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktawa (2:1), kwinta (3:2) i kwarta (4:3): tak przejrzyste i zwarte, że brzmią niemal jak jeden dźwięk — idealne do burdonów, power chordów i monumentalnych finałów.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktawa (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Kwinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Kwarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Konsonans niedoskonały (Ciepły i barwny)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Tercje i seksty wielkie oraz małe: dość wyraziste, by nieść ciepły odcień dur lub moll. Ciekawostka: we wczesnym średniowieczu tercje uchodziły za dysonanse, aż renesans uczynił z nich fundament harmonii!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Tercja w. (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Tercja m. (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Seksta w. (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Łagodny dysonans (Płynność i soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Sekunda wielka i septyma mała wprowadzają miękki ruch i drżenie — nieodłączne w bluesie, soulu i ciepłych akordach jazzowych.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Sekunda w. (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Septyma m. (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Ostry dysonans (Wysoka energia i szorstkość)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Sekunda mała, septyma wielka i tryton zderzają się z szybkim dudnieniem fal — napięcie jak motyw ze „Szczęk” albo dźwięk prowadzący tuż przed toniką.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tryton (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Septyma w. (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Sekunda m. (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Co dzieje się wewnątrz Twojego ucha?</h3>
        <ul class="article-steps-list">
          <li><strong>Pasmo krytyczne ślimaka:</strong> Wzdłuż błony podstawnej w uchu wewnętrznym receptory różnych herców leżą blisko siebie. Gdy dwa dźwięki zbliżą się na mniej niż 15–20% częstotliwości, pobudzają te same komórki rzęsate — mózg odbiera to jako „chropowatość”.</li>
          <li><strong>Pułapka niskiego basu (Lower Interval Limit):</strong> W głębokim basie herce leżą bardzo ciasno! Między <code>C2</code> (65 Hz) a <code>E2</code> (82 Hz) jest ledwie 17 Hz — więc nawet „słodka” tercja wielka brzmi w basie mętnie. Podnieś ją wyżej (<code>C4 + E4</code>, 68 Hz odstępu) — zabrzmi czysto i przejrzyście.</li>
          <li><strong>Starcie alikwotów:</strong> Każdy naturalny dźwięk kryje cichsze składowe wyższe. W parze <code>C4 + H4</code> (septyma wielka) pierwszy alikwot C4 to <code>C5</code>, który ociera się o jeden półton nad <code>H4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Ciasno i mętnie (niski rejestr)</h5>
            <p>Dwa dźwięki tłoczą się w jednym paśmie krytycznym ucha:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Tercja w. w basie (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Sekunda m. w basie (C2+Des2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Przejrzyście i szeroko (środek / duży rozstaw)</h5>
            <p>Ten sam interwał otwiera się natychmiast po podniesieniu lub rozłożeniu:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Tercja w. w środku (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Szeroki rozstaw (C3+Des5)</button>
          </div>
        </div>

        <h3>3. Magia kontekstu: jak tarcie zamienia się w blask</h3>
        <p>
          To, czy współbrzmienie odbieramy jako ostre czy luksusowe, zależy również od otoczenia harmonicznego. Posłuchaj dwóch dźwięków solo, a potem wewnątrz pełnego akordu:
        </p>

        <div class="article-highlight-box">
          <h4>Eksperyment: septyma wielka C + H (15 : 8)</h4>
          <p>Sama para <strong>C4 + H4</strong> brzmi ostro i zaczepnie. Podłóż w środku E4 i G4 (tworząc <strong>Cmaj7</strong>) — ucho otrzymuje wsparcie wspólnych alikwotów i ostrość przemienia się w złoty jazzowy aksamit!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Solo: C4 + H4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ W akordzie: Cmaj7 (C–E–G–H)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Ściągawka melodii do interwałów","subtitle":"Od „Szczęk” po „Gwiezdne wojny” i „Simpsonów”","tag":"Skojarzenia","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Kotwice słuchowe</span>
        <h2>Rozpoznawaj interwały natychmiast dzięki znanym motywom</h2>
        <p class="article-lead">
          Najszybsza droga do zapamiętania każdego skoku to skojarzenie go z początkiem niezapomnianej melodii. W „Happy Birthday”, „Seven Nation Army” i „Twinkle, Twinkle, Little Star” pierwsza nuta najpierw się powtarza, a dopiero potem jest skok. Oto Twoja ściągawka dla interwałów w górę:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Sekunda mała (2m)</strong>
              <span>Motyw „Szczęk” (Jaws) / „Różowa Pantera”</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sekunda wielka (2w)</strong>
              <span>Happy Birthday / Panie Janie</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercja mała (3m)</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercja wielka (3w)</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwarta czysta (P4)</strong>
              <span>Harry Potter / Marsz weselny Wagnera</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tryton (TT)</strong>
              <span>Simpsonowie („The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwinta czysta (P5)</strong>
              <span>Gwiezdne wojny / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Seksta wielka (6w)</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Odtwórz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Oktawa czysta (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Odtwórz</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Słuch relatywny kontra absolutny","subtitle":"Dlaczego wyczucie roli harmonicznej wygrywa w muzyce z suchym nazywaniem tonów","tag":"Metoda","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filozofia słuchu</span>
        <h2>Dlaczego relacje znaczą więcej niż gołe herce</h2>
        <p class="article-lead">
          Często sądzi się, że „świetny słuch” polega na usłyszeniu brzęku filiżanki i zawołaniu: „Fis!” (tzw. <em>słuch absolutny</em>). Tymczasem w muzyce prawdziwe emocje rodzi funkcja dźwięku w tonacji.
        </p>

        <h3>Sam dźwięk nie ma emocji</h3>
        <p>
          Dokładnie ta sama nuta <strong>E</strong> brzmi ciepło, pogodnie i stabilnie w <strong>C-dur</strong> (ponieważ jest tam spokojną tercją wielką, <em>Mi</em>). Zagraj jednak to samo <strong>E</strong> w tonacji <strong>F-dur</strong> — i natychmiast zaczyna niespokojnie ciągnąć w górę (bo stało się ostrym dźwiękiem prowadzącym, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Eksperyment „Eureka”: ta sama nuta E4 w dwóch rolach</h4>
          <p>Usłysz identyczny dźwięk docelowy <strong>E4</strong> dwukrotnie — najpierw po akordzie C-dur (spokój), a potem po akordzie F-dur (napięcie):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 w C-dur (spokojne Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 w F-dur (napięte Ti)</button>
          </div>
        </div>

        <p>
          Dlatego Lauscher rozwija <strong>słuch funkcyjny (relatywny)</strong>: gdy tylko Twoje ucho zacznie rozpoznawać <em>rolę</em> każdego stopnia lub akordu w skali, od razu przeniesiesz tę umiejętność na wszystkie 12 tonacji!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Systemy muzyczne świata: 12 dźwięków, mikrotonalność i kultura","subtitle":"Dlaczego zachodni fortepian to tylko jeden z wielu światów brzmienia","tag":"Muzyka świata i akustyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kultury, strój &amp; mikrotonalność</span>
        <h2>12-stopniowa siatka półtonów to wynalazek — nie prawo natury</h2>
        <p class="article-lead">
          Dorastając przy fortepianie, gitarze czy zachodnim popie, łatwo uznać 12 równych półtonów w oktawie za naturalny fundament wszelkiej muzyki. Tymczasem spojrzenie w głąb kultur świata pokazuje coś zupełnie innego: inne tradycje dzielą oktawę na 22 lub 53 subtelne kroki, naginają wysokość między klawiszami, celowo stroją pary instrumentów z akustycznym dudnieniem albo budują wielogodzinne opowieści bez ani jednej zachodniej progresji akordów.
        </p>

        <h3>1. Zachodni kompromis: dlaczego lekko „rozstroiliśmy” fortepian</h3>
        <p>
          W czystej fizyce fale najbardziej konsonansowych interwałów tworzą proste stosunki liczbowe (<em>strój naturalny / czysty</em>): czysta kwinta drga w proporcji <code>3:2</code> (~701,96 centa), a czysta tercja wielka <code>5:4</code> (386,31 centa). Gdy jednak ułożymy kolejno dwanaście czystych kwint, nie trafimy idealnie siedem oktaw wyżej — pozostanie drobna nadwyżka około <strong>23,5 centa</strong> (tzw. <em>komat pitagorejski</em>). Na instrumencie o sztywnych klawiszach idealne nastrojenie jednej tonacji sprawia, że odległe tonacje brzmią rażąco fałszywie.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Zachodnie rozwiązanie (XIX w. → dziś)</h5>
            <p>Po epoce <em>strojów dobrze temperowanych</em> (jak u Bacha, gdzie każda tonacja zachowywała własny charakter) upowszechnił się <strong>strój równomiernie temperowany (12-TET)</strong>: każdy półton ma dokładnie <code>100 centów</code>. Ucho płaci za to cichą cenę — każda tercja wielka jest za wysoka o ok. <strong>+14 centów</strong>, a kwinta o <strong>−2 centy</strong> węższa — w zamian jednak zyskujemy swobodną modulację we wszystkich 12 tonacjach i potężną harmonię wielogłosową (architektura <em>wertykalna</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Droga wielu tradycji poza Europą</h5>
            <p>Kultury skupione na mistrzowskiej linii melodycznej (architektura <em>horyzontalna</em>) nad stałym dźwiękiem bazowym (<em>burdonem / dronem</em>) nie muszą przenosić akordów przez całe koło kwintowe. Rezygnują więc z równych półtonów, zachowując krystalicznie czyste alikwoty oraz niezliczone mikroodcienie między klawiszami (<em>Makam</em>, <em>Raga</em>, <em>Dastgah</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Porównanie na ucho: Czysty trójdźwięk naturalny vs. strój równomierny 12-TET</h4>
          <p>Posłuchaj najpierw fizycznie czystego trójdźwięku durowego (<code>4:5:6</code> — kwinta <code>3:2</code>, tercja <code>5:4</code>), a zaraz po nim tego samego akordu C-dur w stroju równomiernie temperowanym (12-TET). Zwróć uwagę na lekkie migotanie tercji 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Czysty trójdźwięk (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Strój równomierny 12-TET</button>
          </div>
        </div>

        <h3>2. Czym właściwie jest „mikrotonalność”? (Centy i komaty)</h3>
        <p>
          Aby precyzyjnie mierzyć wysokości poza klawiaturą fortepianu, akustycy dzielą oktawę na równo <strong>1200 centów</strong>. Standardowy zachodni półton to <code>100 centów</code> — ale przestrzeń pomiędzy nimi kryje fascynujące niuanse:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Próg ludzkiego słuchu</strong>
            W średnim rejestrze wyćwiczone ucho odróżnia już różnice rzędu <strong>3–6 centów</strong> — zwłaszcza wobec stałego dronu przez delikatne dudnienie lub zmianę barwy.
          </div>
          <div class="physics-fact-item">
            <strong>Ćwierćtony i stopnie neutralne</strong>
            Prawdziwy <strong>ćwierćton</strong> to <code>50 centów</code>, a neutralny <strong>trzyczwarte-ton</strong> liczy <code>150 centów</code> — leży dokładnie w połowie między półtonem a całym tonem i brzmi zupełnie swoiście.
          </div>
          <div class="physics-fact-item">
            <strong>Komat (ok. 22–24 centów)</strong>
            Turecka teoria Makam dzieli cały ton na <strong>9 komatów Holdera</strong> (po ~22,6 centa) — co daje aż <strong>53 stopnie podziału w oktawie</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Dźwięk jako ruch, nie punkt</strong>
            W wielu kulturach dźwięk nie jest sztywnym uderzeniem klawisza, lecz żywą krzywą złożoną z podciągnięć, wibrat i zawieszeń wokół centrum wysokości.
          </div>
        </div>

        <h3>3. Świat arabski, perski i turecki: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Od Maroka przez Kair, Bagdad i Teheran po Stambuł serce muzyki klasycznej bije nie w zmianach akordów, lecz w precyzyjnych drogach melodycznych: arabskich <strong>Maqamat</strong>, tureckich <strong>Makamlar</strong> czy perskich <strong>Dastgāh</strong> (z mikrotonowymi znakami <em>Koron</em> i <em>Sori</em>). Zamiast traktować 7-dźwiękową gamę jako statyczny zbiór, buduje się tu frazy z małych 3–5-dźwiękowych komórek zwanych <strong>Jins</strong> (l. mn. <em>Ajnas</em>). Każdy Maqam opisuje jednocześnie mikrotonowy strój, kierunek podróży melodycznej (<em>Sayr</em>) oraz nastrój emocjonalny.
        </p>
        <p>
          Najsłynniejszym znakiem rozpoznawczym tej tradycji są <strong>interwały neutralne</strong> — zwłaszcza <em>tercja neutralna</em> około <strong>350 centów</strong> (dokładnie w połowie między zachodnią tercją małą 300 ct a wielką 400 ct!). Na zwykłym fortepianie ten dźwięk nie istnieje, natomiast na bezprogowej lutni <em>Oud</em> lub flecie trzcinowym <em>Ney</em> stanowi świetliste centrum całych epok muzyki.
        </p>

        <div class="article-highlight-box">
          <h4>Laboratorium mikrotonowe: Trzy tercje obok siebie (Maqam Rast &amp; Bayati)</h4>
          <p>Porównaj nad tym samym dźwiękiem podstawowym zachodnią tercję wielką (<code>400 ct</code>), arabską tercję neutralną (<code>350 ct</code>) i tercję małą (<code>300 ct</code>), a następnie posłuchaj zwrotów w <strong>Maqam Rast</strong> i ćwierćtonowego wahadła w <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Wielka vs Neutralna vs Mała tercja</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (stopień 150 ct)</button>
          </div>
        </div>

        <h3>4. Azja Południowa (Pakistan i Indie): Raga, 22 Shruti, Tanpura i Tala</h3>
        <p>
          W klasycznej muzyce hindustańskiej — żywej zarówno w północnych Indiach, jak i w Pakistanie (od śpiewu <em>Khyal</em> i mistycznego <em>Qawwali</em> po sitar, sarangi i flet bansuri) — cała muzyka unosi się nad jednym, nieprzerwanie drgającym fundamentem: pełnym alikwotów burdonem <strong>Tanpury</strong> (zazwyczaj prymą <code>Sa</code> i kwintą <code>Pa</code>). Skoro centrum tonalne nie zmienia się co takt, nie ma potrzeby temperowania skali.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shruti (mikrotonalne punkty odniesienia):</strong> Choć <em>Raga</em> używa zazwyczaj 5, 6 lub 7 stopni (<em>Svara</em>), ich dokładną wysokość wybiera spośród <strong>22 subtelnych pozycji (Shruti)</strong> w oktawie. Bardzo nisko opuszczone <code>Ati-Komal Re</code> w Radze Bhairav leży około 90 centów nad <code>Sa</code>, nieco bliżej niż fortepianowa sekunda mała (100 centów) — nadając jej podniosłą powagę poranka.</li>
          <li><strong>Życie między dźwiękami (Meend, Andolan &amp; Gamak):</strong> Na sitarze lub w głosie prosty, nieruchomy dźwięk wydaje się wręcz nagi. Prawdziwe piękno kryje się w <em>Meend</em> (płynnym ślizgu między tonami), <em>Andolan</em> (łagodnym kołysaniu wokół mikrotonu) i <em>Gamak</em> (energicznych ornamentach). To łuk między nutami opowiada historię.</li>
          <li><strong>Raga i pora dnia:</strong> Raga ma własną ścieżkę wznoszącą (<em>Aroha</em>) i opadającą (<em>Avaroha</em>), główny dźwięk (<em>Vadi</em>) i przypisaną porę doby (poranny <em>Bhairav</em> kontra nocna <em>Darbari Kanada</em>).</li>
          <li><strong>Tala (czas cykliczny):</strong> Zamiast marszowych taktów, bębny <em>Tabla</em> krążą w zamkniętych cyklach — np. 16 uderzeń (<em>Teental</em>), 10 (<em>Jhaptal</em>) lub 7 (<em>Rupak</em>) — stale powracając do namagnetyzowanego pierwszego uderzenia: <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Przykład odsłuchowy: Raga Bhairav nad burdonem Tanpury (Sa–Pa)</h4>
          <p>Wsłuchaj się w bardzo niski drugi stopień (<code>Ati-Komal Re</code>) oraz obniżony szósty stopień (<code>Komal Dha</code>), z którego melodia wraca do kojącego <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (Tanpura + intonacja 22-Shruti)</button>
          </div>
        </div>

        <h3>5. Indonezja (Jawa i Bali): Gamelan, Sléndro, Pélog i morska fala Ombak</h3>
        <p>
          Niewiele tradycji muzycznych tak śmiało przełamuje zachodnie nawyki jak brązowe orkiestry <strong>Gamelan</strong> z Jawy i Bali. Nie obowiązuje tu żaden wspólny kamerton typu <code>A = 440 Hz</code>: <strong>każdy większy zespół Gamelan posiada własny, unikatowy strój!</strong> Z tego powodu dwa odrębne zespoły na ogół nie mogą grać razem — każdy strzeże bowiem własnej tożsamości brzmieniowej.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 niemal równych kroków</h5>
            <p>Dzieli oktawę nie na 12 części, lecz w przybliżeniu na <strong>5 zbliżonych odstępów</strong> po ok. <code>240 centów</code>. W idealnym stroju Sléndro nie ma ani zachodniej tercji wielkiej, ani czystej kwinty czy kwarty — ucho uwalnia się od przyzwyczajeń do trójdźwięków!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak („Morska fala”)</h5>
            <p><strong>Pélog</strong> obejmuje 7 asymetrycznych stopni, z których dobiera się skale pięciodźwiękowe. Na Bali metalofony stroi się dodatkowo parami: jeden instrument (<em>Pengumbang</em>) lekko niżej, a jego bliźniak (<em>Pengisep</em>) o ok. <strong>5–8 Hz wyżej</strong>. Uderzone razem wytwarzają <strong>Ombak</strong> („falę”) — celowe, świetliste falowanie dźwięku będące duszą orkiestry.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Skala Sléndro (~240 ct równomiernie)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Balijskie migotanie Ombak (~7 Hz)</button>
        </div>

        <h3>6. Afryka Subsaharyjska i Azja Wschodnia: polirytmia, Blue Notes i sztuka ciszy</h3>
        <ul class="article-steps-list">
          <li><strong>Afryka Subsaharyjska — Splecione cykle i asymetria:</strong> Tam, gdzie muzyka europejska buduje złożone następstwa akordów, tradycje Afryki Zachodniej i Środkowej wznoszą zapierającą dech architekturę rytmu. Różne głosy łączą przeciwstawne pulsy naraz (<strong>3 przeciw 4</strong> albo <strong>3 przeciw 2</strong> — pełna <em>polirytmia</em>), spinane asymetrycznym wzorem dzwonka zwanym <strong>Bell Timeline</strong> (np. klasyczny schemat 12/8: <code>x . x . x x . x . x . x</code>). Żaden głos nie dominuje w pojedynkę — groove rodzi się ze splatania (<em>Interlocking</em>) i dialogu zawołania z odpowiedzią (<em>Call &amp; Response</em>).</li>
          <li><strong>Od Afryki Zachodniej do Bluesa, Jazzu i Soulu (Blue Notes!):</strong> Gdy zniewoleni muzycy z Afryki zetknęli się w Ameryce Północnej z gitarą, fortepianem i instrumentami dętymi, ich wokalnie obniżane tercje, kwinty i septymy nie mieściły się w sztywnych progach 12-TET. Z tego zderzenia narodziły się mikrotonalne <strong>Blue Notes</strong> — najbardziej poruszająca przestrzeń „pomiędzy” klawiszami w bluesie, gospel, jazzie i rocku.</li>
          <li><strong>Azja Wschodnia — Barwa, nacisk palca i estetyka „Ma”:</strong> Klasyczna muzyka chińska (cytra <em>Guqin</em> z ponad setką technik szarpania i podciągania) czy japońska (bambusowy flet <em>Shakuhachi</em>) często opiera się na pentatonice, ale przenosi kunszt w mikrotonalne przegięcia, szmer oddechu oraz poczucie czasu zwane <strong>Ma (間)</strong> — pełną napięcia ciszę między dźwiękami, ważącą tyle samo co sam ton.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Dzwonek 12/8 Timeline + polirytmia 4-na-3</button>
        </div>

        <h3>7. Cztery osie porównania światowego — i zysk dla Twojego słuchu</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Zasób dźwięków i strój</strong>
              <span>Zachód: 12 stałych kroków po 100 centów (12-TET). Świat: 5-dźwiękowe Sléndro (~240 ct), 22 Shruti, 53-komatowy Makam lub płynne centra wysokości.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Wertykalnie vs. Horyzontalnie</strong>
              <span>Zachodnia muzyka opowiada zmianami akordów. Maqam i Raga budują głębię przez mikrotonową linię i ornamentykę nad jednym fundamentem.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideał brzmienia</strong>
              <span>Czyste stapianie brzmień vs balijskie drżenie <em>Ombak</em>, brzęczący mostek sitaru (<em>Jawari</em>) czy powietrzne alikwoty bambusowych fletów.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Poczucie czasu</strong>
              <span>Liniowe takty 3/4 i 4/4 vs koliste cykle (<em>Tala</em>), asymetryczne wzorce 12/8 albo oddychająca estetyka pauzy (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Co zyskuje na tym Twoje ucho?</strong> Każda tradycja muzyczna kształci inną supermoc: zachodni system rozwija słuchanie funkcji akordowych i modulacji; Maqam oraz Raga wyostrzają Twój <strong>mikrotonalny radar</strong> i czystość intonacji w śpiewie lub grze na smyczkach; Gamelan i afrykańska polirytmia uwalniają od sztywnego liczenia taktów i osadzają rytm w całym ciele. Ćwicząc interwały w Lauscher, uczysz się słyszeć <em>relacje zamiast sztywnych etykiet</em> — a to otwiera drzwi do muzyki z każdego zakątka Ziemi.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Muzyczne mnemotechniki i wierszyki","subtitle":"Najlepsze polskie wierszyki do koła kwintowego, kluczy, strun, interwałów i rytmu","tag":"Wierszyki & Praktyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Wierszyki &amp; Praktyka</span>
        <h2>Muzyczne mnemotechniki: wiedza, która od razu zostaje w głowie</h2>
        <p class="article-lead">
          Dlaczego zabawne zdanie o czarnym gawronie albo hrabinie zapamiętujemy w dziesięć sekund, a suchy ciąg liter ulatuje po pięciu minutach? Nasz mózg uwielbia <strong>obrazy, rymy, historie i rytm</strong>. Oto najpopularniejsze mnemotechniki używane w polskiej edukacji muzycznej.
        </p>

        <h3>1. Koło kwintowe oraz kolejność krzyżyków i bemoli</h3>
        <p>
          W polskich szkołach muzycznych tonacje w kole kwintowym oraz kolejność znaków przykluczowych zapamiętuje się za pomocą kultowych zdań:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Tonacje krzyżykowe (C – G – D – A – E – H – Fis – Cis)</h5>
            <p>
              Wersja szkolna:<br>
              <strong>„<u>C</u>zarny <u>G</u>awron <u>D</u>ziobie <u>A</u>rbuza, <u>E</u>wka <u>H</u>oduje <u>Fis</u>tachy”</strong><br>
              Klasyczna wersja akademicka:<br>
              <em>„<strong>C</strong>elibat <strong>G</strong>wałci <strong>D</strong>ziś <strong>A</strong>mor, <strong>E</strong>kscelencjo <strong>H</strong>rabino (<strong>Fis</strong>, <strong>Cis</strong>)”</em>.<br>
              0 znaków = C-dur → 1♯ = G-dur, 2♯ = D-dur, 3♯ = A-dur, 4♯ = E-dur, 5♯ = H-dur, 6♯ = Fis-dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tonacje bemolowe (F – B – Es – As – Des – Ges)</h5>
            <p>
              <strong>„<u>F</u>ranek <u>B</u>ył <u>Es</u>kimoskim <u>As</u>em <u>Des</u>korolki (<u>Ges</u>)”</strong><br>
              <em>Kolejność 7 krzyżyków przy kluczu:</em> <strong>Fis – Cis – Gis – Dis – Ais – Eis – His</strong>.<br>
              <em>Kolejność 7 bemoli (dokładnie odwrotnie!):</em> <strong>B – Es – As – Des – Ges – Ces – Fes</strong>.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dwa błyskawiczne triki do odczytywania tonacji ze znaków przy kluczu</h4>
          <ul class="article-steps-list">
            <li><strong>Przy krzyżykach (♯):</strong> <em>Ostatni krzyżyk z prawej strony</em> to zawsze <strong>VII stopień (dźwięk prowadzący)</strong>. Przejdź o <strong>półton wyżej</strong> — i masz nazwę gamy durowej! (Przykład: ostatni krzyżyk to <em>Cis</em> → półton wyżej = <strong>D-dur</strong>).</li>
            <li><strong>Przy bemolach (♭):</strong> <em>Przedostatni bemol</em> wprost podaje nazwę gamy durowej! (Przykład: 3 bemole = B, <strong>Es</strong>, As → <strong>Es-dur</strong>. Tylko 1♭ = <strong>F-dur</strong> zapamiętujesz osobno).</li>
            <li><strong>Gama molowa równoległa:</strong> Zejdź o <strong>3 półtony (tercję małą) w dół</strong> od prymy durowej (C-dur → a-moll, G-dur → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Otwórz interaktywne koło kwintowe</button>
        </div>

        <h3>2. Linie i pola pięciolinii (klucz wiolinowy, basowy i altowy)</h3>
        <p>
          Zamiast liczyć linie po kolei, użyj prostych kotwic (zawsze czytanych <strong>od dołu do góry</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Klucz wiolinowy • 4 pola: F – A – C – E</strong>
              <span>Tworzą od dołu do góry angielskie słowo <strong>„FACE”</strong> (twarz) albo zdanie: <em>„<strong>F</strong>ajny <strong>A</strong>lbatros <strong>C</strong>zeka <strong>E</strong>kspresem”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Klucz wiolinowy • 5 linii: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>wa <strong>G</strong>ra <strong>H</strong>ejnał <strong>D</strong>la <strong>F</strong>ranka”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Klucz basowy • 5 linii (G – H – D – F – A) i 4 pola (A – C – E – G)</strong>
              <span>• Linie: <em>„<strong>G</strong>dzie <strong>H</strong>rabia <strong>D</strong>ziś <strong>F</strong>rutti <strong>A</strong>bsorbuje”</em>.<br>• Pola: <em>„<strong>A</strong>le <strong>C</strong>icho <strong>E</strong>cho <strong>G</strong>ra”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Trzy punkty orientacyjne kluczy (G, F oraz C)</strong>
              <span>• <strong>Klucz wiolinowy = klucz G:</strong> Ślimak oplata 2. linię (<strong>g¹</strong>).<br>• <strong>Klucz basowy = klucz F:</strong> Dwie kropki obejmują 4. linię (<strong>f</strong>). <em>Trik:</em> każdą nutę w kluczu basowym czytasz o <strong>dwa stopnie (tercję) wyżej w nazwie</strong> niż w wiolinowym!<br>• <strong>Klucz altowy = klucz C:</strong> Środkowe wcięcie wskazuje dokładnie 3. linię = <strong>c¹ (C dziurki od klucza)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Puste struny: Gitara, Bas, Skrzypce, Altówka, Wiolonczela i Ukulele</h3>
        <p>
          Od najniższej (najgrubszej) do najwyższej (najcieńszej) struny:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitara (6 strun: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>dek <strong>A</strong>lbo <strong>D</strong>arek <strong>G</strong>rają <strong>H</strong>ymn <strong>E</strong>uropy”</em>.</li>
          <li><strong>Gitara basowa i kontrabas (4 struny: E – A – D – G):</strong> Cztery dolne struny gitary o oktawę niżej (strojone w czystych kwartach).</li>
          <li><strong>Skrzypce (4 struny: G – D – A – E):</strong> <em>„<strong>G</strong>rają <strong>D</strong>zieci <strong>A</strong>rię <strong>E</strong>tiudy”</em> — cztery czyste kwinty w górę!</li>
          <li><strong>Altówka i wiolonczela (4 struny: C – G – D – A):</strong> <em>„<strong>C</strong>ałe <strong>G</strong>rono <strong>D</strong>aje <strong>A</strong>plauz”</em> — czyste kwinty w górę od C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>„<strong>G</strong>ram <strong>C</strong>odziennie <strong>E</strong>tiudy <strong>A</strong>kustyczne”</em>. Wyjątek od reguły: struna G jest nastrojona wysoko, a najniższa struna to C.</li>
        </ul>

        <h3>4. Piosenki-kotwice do rozpoznawania interwałów ze słuchu</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Sekunda mała (1 półton) &amp; Sekunda wielka (2 półtony)</strong>
              <span>• <strong>Sekunda mała:</strong> <em>Szczęki (Jaws)</em> w górę / <em>Dla Elizy</em> w dół.<br>• <strong>Sekunda wielka:</strong> <em>Sto lat</em> (po pierwszym skoku) lub początek gamy durowej.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2m</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercja mała (3 półtony) &amp; Tercja wielka (4 półtony)</strong>
              <span>• <strong>Tercja mała:</strong> <em>Hej, sokoły!</em> lub <em>Greensleeves</em> w górę / głos kukułki lub <em>Hey Jude</em> w dół.<br>• <strong>Tercja wielka:</strong> <em>Panie Janie</em> (dwa pierwsze kroki: C–D–E) lub <em>Oh When the Saints</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3w</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwarta czysta (5 półtonów) &amp; Tryton (6 półtonów)</strong>
              <span>• <strong>Kwarta czysta:</strong> <em>Marsz weselny Wagnera</em> lub <em>Amazing Grace</em>.<br>• <strong>Tryton (4zw / 5zm):</strong> <em>Simpsonowie („The Simp-sons”)</em> lub <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tryton</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwinta czysta (7 półtonów), Seksta wielka (9) &amp; Oktawa (12)</strong>
              <span>• <strong>Kwinta czysta:</strong> <em>Gwiezdne wojny (Star Wars)</em> lub <em>Twinkle, Twinkle, Little Star</em> (od pierwszego „twinkle” do drugiego).<br>• <strong>Seksta wielka:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktawa:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ 5cz</button>
          </div>
        </div>

        <h3>5. Skale modalne, trójdźwięki i słowa rytmiczne</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 skal kościelnych (modalnych) w kolejności od C do H</h5>
            <p>
              <strong><u>J</u>ońska – <u>D</u>orycka – <u>F</u>rygijska – <u>L</u>idyjska – <u>M</u>iksolidyjska – <u>E</u>olska – <u>L</u>okrycka</strong><br>
              Zdanie: <em>„<strong>J</strong>ak <strong>D</strong>obrze <strong>F</strong>ilozofować <strong>L</strong>atem <strong>M</strong>iędzy <strong>E</strong>fektownymi <strong>L</strong>asami”</em>.<br>
              <strong>Szybki skrót słuchowy (dźwięk charakterystyczny):</strong><br>
              • Dur + wysoka <strong>♯4</strong> = <strong>Lidyjska</strong><br>
              • Dur + niska <strong>♭7</strong> = <strong>Miksolidyjska</strong><br>
              • Moll + jasna <strong>♮6</strong> = <strong>Dorycka</strong><br>
              • Moll + ciemna <strong>♭2</strong> = <strong>Frygijska</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Słowa rytmiczne &amp; wzór na trójdźwięki</h5>
            <p>
              <strong>Mów rytm sylabami zamiast liczyć:</strong><br>
              • Ćwierćnuta (♩): <em>„Krok”</em> / <em>„Bam”</em><br>
              • Dwie ósemki (♪♪): <em>„Ka-wa”</em> / <em>„Bie-gnij”</em><br>
              • Triola ósemkowa (3 na miarę): <em>„A-na-nas”</em><br>
              • Cztery szesnastki (4 na miarę): <em>„Cze-ko-la-da”</em><br>
              <strong>Budowa trójdźwięków (w półtonach):</strong><br>
              • <strong>Dur = 4 + 3</strong> • <strong>Moll = 3 + 4</strong><br>
              • <strong>Zmniejszony = 3 + 3</strong> • <strong>Zwiększony = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"System liczbowy Nashville","subtitle":"Jak cyfry zamiast nazw akordów pozwalają zespołowi transponować w kilka sekund","tag":"Studio i praktyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktyka studyjna i harmonia</span>
        <h2>System liczbowy Nashville (Nashville Number System)</h2>
        <p class="article-lead">
          Wyobraź sobie sesję nagraniową: pięciu muzyków słyszy piosenkę po raz pierwszy, w trzy minuty zapisuje kartkę z cyframi takimi jak <strong>1 – 5 – 6- – 4</strong>, a gdy wokalista prosi <em>„Zróbmy to cały ton niżej!”</em>, nikt nie zmienia ani jednej cyfry. Do tego właśnie powstał <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Jak powstał ten system?</h3>
        <p>
          Korzenie systemu sięgają <strong>Nashville końca lat 50.</strong> i słynnej ulicy <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. i The Jordanaires (koniec lat 50.):</strong> Jako chórki Elvisa Presleya i gwiazd country codziennie dopasowywali partie wokalne do zmienianych w ostatniej chwili tonacji. Neal Matthews zaczął zapisywać akordy prostymi cyframi stopni skali.
          </li>
          <li>
            <strong>Charlie McCoy i muzycy studyjni (lata 60.):</strong> Multiinstrumentalista <strong>Charlie McCoy</strong> rozwinął zapis dla całej sekcji rytmicznej (gitara, bas, pianino, perkusja). Podczas szybkich 3-godzinnych sesji legendarnego <em>Nashville A-Team</em> nagrywano kilka utworów bez gotowych nut.
          </li>
          <li>
            <strong>Od studyjnego skrótu do światowego standardu:</strong> Jeden zapis działa natychmiast we wszystkich 12 tonacjach, dlatego system przyjął się w popie, rocku, gospel i na scenach całego świata.
          </li>
        </ul>

        <h3>2. Jak to działa?</h3>
        <p>
          Zamiast stałych liter akordów numerujesz <strong>7 stopni skali durowej</strong> od <strong>1 do 7</strong>, a tonację wpisujesz tylko raz u góry (np. <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Trzy akordy durowe (Tonika, Subdominanta, Dominanta)</strong>
              <span>Bez dodatkowego znaku: w C-dur są to <strong>C (1)</strong>, <strong>F (4)</strong> i <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Trzy akordy molowe</strong>
              <span>Minus (<strong>-</strong>) lub <strong>m</strong> oznacza moll: w C-dur są to <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> i <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Stopień zmniejszony (lub 5/7)</strong>
              <span>7. stopień jest zmniejszony (w C-dur: <strong>B° / H°</strong>), a w popie i country często zastępuje go przewrót <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Cyfry arabskie a rzymskie (I – V – vi – IV)</h4>
          <p>
            Harmonicznie oznaczają dokładnie to samo. Cyfry arabskie wygrywają w studiu szybkością zapisu odręcznego i czytelnością z daleka (nikt nie pomyli <code>4</code> z <code>6-</code>, podczas gdy <code>iv</code> i <code>vi</code> wyglądają bardzo podobnie).
          </p>
        </div>

        <h3>3. Najważniejsze symbole w chartach (skróty studyjne)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Minus (lub m) = akord molowy</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Ukośnik = akord z innym basem</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Podkreślenie = 2 akordy w jednym takcie (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Romb = jedno uderzenie i wybrzmienie</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Kółko = trójdźwięk zmniejszony</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = wyprzedzenie rytmiczne (synkopa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 cyfra = 1 pełny takt:</strong> Zwykle 4 miary.</li>
          <li><strong>Utwory molowe:</strong> Często zapisuje się je w tonacji równoległej durowej (start od <strong>6-</strong>), by zachować znane wzorce.</li>
        </ul>

        <h3>4. Typowe barwy studyjne i akordy łamane (Slash)</h3>
        <p>
          Poza 7 stopniami diatonicznymi w studiach najczęściej pojawiają się te sześć rozwiązań (przykład w <strong>C-dur</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Pierwszy przewrót</strong><span>Płynnie łączy <strong>1 → 1/3 → 4</strong> (C → C/E → F) wznoszącą linią basu.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Zawieszenie gospel / pop</strong><span>Ciepłe napięcie tuż przed rozwiązaniem na <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Bas prowadzący do 1</strong><span>Często zastępuje 7° w zejściu <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Barwa rock / country</strong><span>Klasyczne zapożyczenie miksolidyjskie (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Subdominanta molowa</strong><span>Przejście <strong>4 → 4- → 1</strong> od razu dodaje melancholii.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D-dur) — Dominanta wtrącona → 5</strong><span>Bez minusa durowa dwójka silnie ciągnie do <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Wypróbuj w interaktywnym diagramie</h4>
          <p>
            Otwórz <strong>narzędzie Nashville Number System</strong>, aby przeglądać 12 tonacji i odsłuchiwać stopnie, lub osobny <strong>Tłumacz kapodastra</strong> do przeliczania tonacji brzmiącej, progu i chwytów:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Otwórz narzędzie Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Otwórz tłumacz kapodastra</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Dlaczego moje błędy wracają?","subtitle":"Jak Lauscher powtarza to, co mylisz – i dlaczego rozłożona w czasie nauka działa tak dobrze","tag":"Nauka i metoda","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Nauka z systemem</span>
        <h2>Twoje błędy to twój osobisty plan ćwiczeń</h2>
        <p class="article-lead">
          Może już to zauważyłeś: właśnie pomyliłeś sekstę małą z wielką, a kilka zadań później ta sama seksta mała pojawia się znowu. To nie przypadek. Lauscher zapamiętuje, co mylisz, i przywraca to tak długo, aż się utrwali – bez punktów, bez liczników, po cichu w tle.
        </p>

        <h3>Co dzieje się w tle</h3>
        <ul class="article-steps-list">
          <li><strong>Najpierw krótka przerwa:</strong> Pomylony element nigdy nie wraca od razu, lecz najwcześniej 2–3 zadania później. Dzięki temu musisz go naprawdę rozpoznać, a nie tylko przypomnieć sobie ostatnią odpowiedź.</li>
          <li><strong>Potem w rosnących odstępach:</strong> Po pierwszej trafnej odpowiedzi czeka 5–8 zadań, potem 8–11. Każdy odstęp jest nieco dłuższy – dokładnie tak wiedza trafia do pamięci długotrwałej.</li>
          <li><strong>Aż naprawdę się utrwali:</strong> Element uznaje się za opanowany dopiero po 2 trafieniach za pierwszym razem. Jeśli pomyliłeś go kilka razy, potrzeba 3.</li>
          <li><strong>Także druga strona:</strong> Odpowiedź, którą wybrałeś przez pomyłkę, też pojawi się raz. Każda pomyłka ma dwie strony – ćwiczysz obie.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Tak może to wyglądać w jednej sesji:</strong></div>
          <div>Zadanie 4: słyszysz sekstę małą jako wielką. ✗</div>
          <div>Zadanie 7: seksta mała wraca – tym razem dobrze. ✓</div>
          <div>Zadanie 8: dla porównania raz brzmi seksta wielka.</div>
          <div>Zadanie 14: jeszcze raz seksta mała – znowu dobrze. ✓ Opanowane!</div>
        </div>

        <h3>Przez kolejne dni: twoje wagi słabych punktów</h3>
        <p>
          Pamięć bieżącej sesji działa tylko, dopóki aplikacja jest otwarta. Aby trudne elementy nie znikały po ponownym uruchomieniu, Lauscher prowadzi też małe <strong>wagi słabych punktów</strong>: każdy błąd zwiększa wagę elementu, każde trafienie za pierwszym razem ją zmniejsza. Przy zwykłym losowaniu trudne elementy są dzięki temu wybierane nawet cztery razy częściej.
        </p>
        <p>
          A ponieważ postęp jest prawdziwy, wagi same słabną: po czterech dniach stary błąd liczy się już tylko w połowie. To, co w międzyczasie opanowałeś, automatycznie wraca do zwykłej puli.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Gdzie to działa</h5>
            <p>We wszystkich ćwiczeniach ze stałymi odpowiedziami: interwały, akordy, stopnie kadencji, skale modalne, solmizacja, czytanie nut, metrum i pasma częstotliwości.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Gdzie celowo nie</h5>
            <p>Egzaminy pozostają uczciwie losowe, a tryb Tylko słuchanie nie jest oceniany. Wagi są zapisywane tylko lokalnie na twoim urządzeniu i trafiają do kopii zapasowej profilu.</p>
          </div>
        </div>

        <h3>Dlaczego to tak dobrze działa</h3>
        <ul class="article-steps-list">
          <li><strong>Powtórki rozłożone w czasie:</strong> Hermann Ebbinghaus opisał krzywą zapominania już w XIX wieku. Od tamtej pory badania nad pamięcią wciąż to potwierdzają: to, co powtarzamy w rosnących odstępach, pamiętamy znacznie dłużej niż to, czego uczymy się na jeden raz.</li>
          <li><strong>Przypominanie zamiast ponownego słuchania:</strong> Każda powtórka to mały test. Aktywne przypominanie wzmacnia ślad w pamięci bardziej niż samo ponowne słuchanie.</li>
          <li><strong>Potem słuchaj dalej w tle:</strong> Najlepiej działa prawdopodobnie jedno i drugie razem. Po ćwiczeniu włącz „Tylko słuchaj” i niech te same dźwięki pobrzmią jeszcze kilka minut, gdy zajmujesz się czymś innym.</li>
          <li><strong>Kontrast wyostrza słuch:</strong> Słuchanie podobnych dźwięków tuż obok siebie uczy twoje ucho właśnie tej różnicy, która ma znaczenie.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Test słuchowy: typowa pomyłka</h4>
          <p>Seksta mała i wielka różnią się tylko o półton. Posłuchaj obu po kolei i zwróć uwagę na barwę: miękka i tęskna – czy otwarta i jasna?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Seksta mała</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Seksta wielka</button>
          </div>
        </div>

        <h3>Jak wycisnąć z tego najwięcej</h3>
        <ul class="article-steps-list">
          <li><strong>Nie przeskakuj błędów:</strong> Po złej odpowiedzi użyj przycisków porównania A/B i świadomie posłuchaj obu dźwięków.</li>
          <li><strong>Krótko i często:</strong> Kilka krótkich sesji rozłożonych na tydzień idealnie pasuje do rosnących odstępów.</li>
          <li><strong>Słuchaj zamiast zgadywać:</strong> Uczciwy błąd pomaga bardziej niż szczęśliwe trafienie – pokazuje dokładnie, gdzie twoje ucho wciąż potrzebuje pożywki.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Dlaczego skala dorycka brzmi jak Santana?","subtitle":"Jeden dźwięk robi różnicę: tak rozpoznasz skale modalne po ich dźwięku charakterystycznym","tag":"Skale modalne i barwa","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Słuchanie skal modalnych</span>
        <h2>Siedem barw z tych samych siedmiu dźwięków</h2>
        <p class="article-lead">
          Zagraj na fortepianie same białe klawisze – raz od C do C, raz od D do D. To dokładnie te same dźwięki, a jednak jedno brzmi jak dziecięca piosenka, a drugie jak <em>„Oye Como Va”</em> Santany. Powód: gdy przesuwa się tonika, przesuwa się też „dom”, a półtony wypadają w innych miejscach. To właśnie nadaje każdej skali jej barwę.
        </p>

        <h3>Sztuczka: zawsze porównuj z durem lub molem</h3>
        <p>
          Nikt nie uczy się na pamięć siedmiu skal ze słuchu. Wyćwiczone ucho zadaje sobie dwa pytania: <strong>czy akord podstawowy brzmi durowo, czy molowo?</strong> A potem: <strong>który jeden dźwięk odbiega od zwykłego duru lub molu?</strong> Ten dźwięk to <strong>dźwięk charakterystyczny</strong> – cała osobowość skali.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidyjska = dur z ♯4</h5>
            <p>Zwiększona kwarta odrywa dur od ziemi: unoszący się, pełen zachwytu, filmowy. Typowa dla muzyki filmowej Johna Williamsa, czołówki <em>Simpsonów</em> i Joego Satrianiego.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Wahadło I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolidyjska = dur z ♭7</h5>
            <p>Obniżona septyma czyni dur ziemistym, swobodnym i rockowym – bez naglącego dźwięku prowadzącego. Usłyszysz ją w <em>„Sweet Home Alabama”</em>, <em>„Norwegian Wood”</em> i niezliczonych riffach rockowych i folkowych.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Wahadło I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorycka = mol z ♮6</h5>
            <p>Seksta wielka rozjaśnia mol: luzacki, groovy, trochę pełen nadziei. <em>„Oye Como Va”</em>, <em>„So What”</em> Milesa Davisa i <em>„Scarborough Fair”</em> żyją z niej.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Wahadło i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frygijska = mol z ♭2</h5>
            <p>Obniżona sekunda tuż nad toniką brzmi mrocznie, hiszpańsko i groźnie – kochają ją flamenco i metalowe riffy.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Zwrot charakterystyczny</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Wahadło i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Sąsiedzi różniący się jednym dźwiękiem</h3>
        <p>Najwięcej pomyłek zdarza się między dwiema skalami, które różnią się tylko jednym dźwiękiem. Posłuchaj par jedna po drugiej, zawsze od C:</p>
        <p><strong>Jońska ↔ lidyjska:</strong> tylko kwarta (F lub Fis)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jońska</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C lidyjska</button>
        </div>
        <p><strong>Jońska ↔ miksolidyjska:</strong> tylko septyma (H lub B)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C jońska</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C miksolidyjska</button>
        </div>
        <p><strong>Eolska ↔ dorycka:</strong> tylko seksta (As lub A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C eolska</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C dorycka</button>
        </div>
        <p><strong>Eolska ↔ frygijska:</strong> tylko sekunda (D lub Des)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C eolska</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C frygijska</button>
        </div>

        <h3>Od jasnej do ciemnej</h3>
        <p>
          Jeśli uporządkujesz siedem skal według liczby dźwięków obniżonych względem lidyjskiej, powstanie drabina od najjaśniejszego do najciemniejszego brzmienia: <strong>lidyjska → jońska → miksolidyjska → dorycka → eolska → frygijska → lokrycka</strong>. Każdy krok w prawo obniża dokładnie jeden dźwięk. Lokrycka jest na samym dole: z kwintą zmniejszoną nie ma stabilnego akordu podstawowego i pojawia się niemal wyłącznie w metalu i jazzie.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Do przewodnika po skalach modalnych →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Wskazówki do treningu skal modalnych</h4>
          <ul class="article-steps-list">
            <li><strong>Najpierw zdecyduj: dur czy mol:</strong> Tercja nad toniką od razu dzieli wybór na pół.</li>
            <li><strong>Włącz podkład toniki:</strong> Nad trzymaną toniką znacznie wyraźniej słyszysz każde tarcie dźwięku charakterystycznego.</li>
            <li><strong>Nuć tonikę:</strong> Zwróć uwagę, który dźwięk wydaje się „obcy, ale piękny”. To prawie zawsze dźwięk charakterystyczny.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Środek, ostrość i powietrze","subtitle":"Jak realizatorzy dźwięku mówią o częstotliwościach – i co oznaczają pasma w ćwiczeniach z produkcji","tag":"Produkcja i miks","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Słuchanie częstotliwości</span>
        <h2>Mapa od 20 Hz do 20 kHz</h2>
        <p class="article-lead">
          W studiu prawie nikt nie mówi: „Podbij proszę o 3 dB przy 2,5 kHz”. Mówi się raczej: „Gitarze brakuje ostrości”, „Miks jest zamulony” albo „Daj wokalowi trochę powietrza”. Za tymi obrazami kryją się dość dokładne zakresy częstotliwości. Gdy je znasz, od razu rozumiesz wskazówki dotyczące miksu – i szybciej przypisujesz pasma w ćwiczeniach z produkcji.
        </p>

        <p>
          Nasze ucho słyszy mniej więcej od 20 Hz do 20 kHz, a górna granica z wiekiem się obniża. Ponieważ wysokość dźwięku postrzegamy w proporcjach, a nie liniowo, każde podwojenie częstotliwości to oktawa: 63 → 125 → 250 → 500 Hz to dla ucha równe kroki, choć liczby skaczą coraz dalej.
        </p>

        <div class="article-highlight-box">
          <h4>Test słuchowy: raz przez całe pasmo</h4>
          <p>Ton sinusoidalny wędruje dużymi krokami od 63 Hz do 12 kHz. Do skrajnych basów i góry potrzebujesz dobrych słuchawek – głośniki telefonu ledwo je odtwarzają. Zacznij cicho!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Wędrówka sinusa 63 Hz → 12 kHz</button>
        </div>

        <h3>Pasma i ich przydomki</h3>
        <p>Każdy przycisk odtwarza szum różowy, najpierw neutralny, a potem z mocnym podbiciem w danym paśmie – dokładnie jak w ćwiczeniu z korekcji. Zwróć uwagę, co się zmienia, i znajdź na to własne słowo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Niskie tony: fundament i uderzenie</h5>
            <p>Tu mieszkają stopa, bas i dźwięki podstawowe niskich instrumentów. Subbas czujesz raczej ciałem, niż słyszysz. Za dużo: dudniąco. Za mało: cienko i bez mocy.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Niski środek: ciepło albo muł</h5>
            <p>Prawie każdy instrument ma tu energię, więc ten zakres szybko się kumuluje. Trochę brzmi ciepło i pełnie, za dużo – mułowato albo „kartonowo”. Tu w miksie najczęściej się obcina.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Środek: ciało i rdzeń</h5>
            <p>Centrum gitary, fortepianu i głosu. Za dużo brzmi nosowo, blaszanie albo jak telefon, za mało – pusto. Tu rozstrzyga się, czy instrument pozostaje rozpoznawalny.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Prezencja: ostrość i zrozumiałość</h5>
            <p>Tu nasze ucho jest najbardziej czułe. Lekkie podbicie wysuwa głos i gitarę do przodu i wyostrza spółgłoski. Za dużo szybko staje się twarde, agresywne i męczące.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Wysokie tony: blask i powietrze</h5>
            <p>W okolicach 6–8 kHz siedzą sybilanty i talerze (za dużo: ostro i sycząco), wyżej blask i „powietrze”, dzięki któremu miks brzmi otwarcie i szlachetnie.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Dlaczego słowa zamiast liczb?</h3>
        <p>
          Liczby są precyzyjne, słowa opisują to, co słyszysz. Poza tym każda wartość częstotliwości to w rzeczywistości obszar: szeroki korektor (jak na poziomie 1 ćwiczenia z korekcji) działa na prawie oktawę, chirurgiczny (poziom 3) tylko na wąski pasek. Słowo takie jak „ostrość” oznacza więc okolicę, a nie dokładny punkt.
        </p>
        <div class="k-song-ref">
          <strong>Trik zawodowców „boost &amp; sweep”:</strong> Realizatorzy mocno podbijają wąskie pasmo i powoli przesuwają je przez spektrum, aż problem wyraźnie wybije się na wierzch. Dokładnie tam obcinają. Ćwiczenie z korekcji trenuje właśnie takie słuchanie.
        </div>

        <h3>Chroń swój słuch</h3>
        <p>
          Trening częstotliwości najlepiej wychodzi przy niskiej głośności. Przy dużej głośności basy i góra mocniej się wybijają, a ucho szybko się męczy. Ustaw głośność tak, aby obok dało się jeszcze normalnie rozmawiać, i rób przerwę po 20–30 minutach.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Do przewodnika po produkcji →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Dlaczego fortepian jest celowo rozstrojony?","subtitle":"Strój naturalny i równomiernie temperowany, komat pitagorejski i co oznacza „Sweetened” w tunerze","tag":"Strój i akustyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Strój i akustyka</span>
        <h2>Kompromis, który słyszysz codziennie</h2>
        <p class="article-lead">
          Ściśle biorąc, świeżo nastrojony fortepian jest lekko rozstrojony w prawie wszystkich interwałach – i to w pełni celowo. Tylko tak można grać na tej samej klawiaturze we wszystkich 24 tonacjach durowych i molowych. Kryje się za tym problem rachunkowy, który zajmuje muzyków od ponad 2000 lat.
        </p>

        <h3>Czyste interwały: proste proporcje</h3>
        <p>
          Gdy dwa dźwięki brzmią razem szczególnie spokojnie, ich częstotliwości tworzą prostą proporcję: oktawa <strong>2 : 1</strong>, kwinta <strong>3 : 2</strong>, tercja wielka <strong>5 : 4</strong>. Ich alikwoty pokrywają się wtedy dokładnie i nic nie dudni.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Do artykułu „Konsonans i dysonans” →</button>
        </div>

        <h3>Problem: dwanaście kwint się nie domyka</h3>
        <p>
          Ułóż dwanaście czystych kwint jedna na drugiej (C – G – D – A – E – …), a znów dojdziesz do C, siedem oktaw wyżej. Teoretycznie. W rzeczywistości wieża kwint jest odrobinę za wysoka: (3/2)¹² daje około 129,75, a siedem oktaw to dokładnie 2⁷ = 128. Ta różnica około 23,5 centa – prawie ćwierć półtonu – nazywa się <strong>komatem pitagorejskim</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: komat</h4>
          <p>Najpierw zwykłe C, potem oba naraz: C na końcu dwunastu czystych kwint (sprowadzone do wyjściowej oktawy) razem z oryginałem. To falowanie to różnica, która musi gdzieś zniknąć w systemie.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Oryginalne C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C z kwint + oryginalne C</button>
          </div>
        </div>

        <h3>Rozwiązanie: wszystkie półtony równe</h3>
        <p><strong>Strój równomiernie temperowany</strong> sprawiedliwie rozkłada komat na wszystkie dwanaście kwint. Każdy półton ma dokładnie tę samą wielkość (100 centów). Skutki:</p>
        <ul class="article-steps-list">
          <li><strong>Kwinty:</strong> niespełna 2 centy za małe – praktycznie czyste. Słyszysz co najwyżej powolne dudnienie.</li>
          <li><strong>Tercje wielkie:</strong> około 14 centów za duże. Przy uważnym słuchaniu zauważysz w brzmieniu szybkie drżenie.</li>
          <li><strong>W zamian:</strong> każda tonacja brzmi równie dobrze, a modulacja i transpozycja są możliwe bez ograniczeń.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Test słuchowy: czysto kontra równomiernie</h4>
          <p>Zwróć uwagę na szybkie trzepotanie w tercji temperowanej – w czystej tercji brzmienie stoi w miejscu. Przy kwintach różnica jest znacznie mniejsza.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Czysta tercja wielka (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Temperowana tercja wielka</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Czysta kwinta (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Temperowana kwinta</button>
          </div>
        </div>

        <h3>Rzut oka na historię</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagorejski (średniowiecze)</h5>
            <p>Czyste kwinty, ale bardzo ostre tercje – pasujące do muzyki opartej głównie na kwintach i oktawach.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Średniotonowy (renesans i wczesny barok)</h5>
            <p>Czyste tercje wielkie, ale bezużyteczna „wilcza kwinta”. Odległe tonacje brzmiały fałszywie i ich unikano.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dobrze temperowany i równomierny</h5>
            <p><em>Das Wohltemperierte Klavier</em> Bacha (1722) pokazało, że można grać we wszystkich 24 tonacjach – jeszcze z lekkimi różnicami barwy. W pełni równomierny strój upowszechnił się w XIX wieku i jest dziś standardem.</p>
          </div>
        </div>

        <h3>Co ma z tym wspólnego tuner</h3>
        <ul class="article-steps-list">
          <li><strong>Równomierny:</strong> ustawienie domyślne. Każda struna jest strojona na swoją wysokość w stroju równomiernie temperowanym.</li>
          <li><strong>Sweetened (gitara, w „Intonacja”):</strong> Progi są rozmieszczone dla stroju równomiernego, ale przy dociskaniu naprężenie struny i nacisk palca lekko podwyższają wiele dźwięków. Strój Sweetened obniża więc większość strun o 0,5 do nieco ponad 2 centów, a struna H pozostaje odniesieniem. Akordy otwarte w pierwszej pozycji brzmią dzięki temu pełniej.</li>
          <li><strong>Railsback (fortepian, w „Rozciągnięcie”):</strong> Struny fortepianu są sztywne, więc ich alikwoty leżą nieco za wysoko. Stroiciele rozciągają więc oktawy: bas niżej, górę wyżej – na krańcach nawet o 30 centów. Krzywa nosi nazwisko fizyka O. L. Railsbacka.</li>
          <li><strong>Kamerton:</strong> 440 Hz dla dźwięku A to międzynarodowy standard. Wiele orkiestr stroi nieco wyżej, na 442 lub 443 Hz, zespoły barokowe często niżej, na 415 Hz. W tunerze ustawiasz wartość regulatorem A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Otwórz tuner →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Słyszenie voicingów jazzowych","subtitle":"Jak tercja i septyma kształtują brzmienie i kiedy decyduje kwinta","tag":"Harmonia jazzowa","render":() => `
      <div class="article-body">
        <h2>Jeden akord, dwa voicingi</h2>
        <p class="article-lead">Voicing to sposób rozłożenia składników akordu między głosy. Posłuchaj dwukrotnie C7. Pryma C zostaje w basie. Który dźwięk wędruje w górę?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 skupiony</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 rozległy</button>
          <p>Tercja E skacze o oktawę w górę. Teraz septyma mała leży poniżej tercji. Dźwięk ten w zapisie międzynarodowym nazywa się B♭, a w zapisie niemieckim B.</p>
        </div>
        <h3>Co możesz pominąć</h3>
        <p>Oba przykłady obywają się bez kwinty G. Nad dźwiękiem C już sama tercja wielka i septyma mała pozwalają rozpoznać C7. Podnieś septymę o półton, a powstanie Cmaj7. Dodaj D, czyli nonę wielką, aby uzyskać Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 bez kwinty</button>
        <h3>Kiedy decyduje jeden półton</h3>
        <p>Kolejne dwa akordy mają tę samą prymę, tercję małą i septymę małą. Śledź kwintę G pośród pozostałych dźwięków. W drugim przykładzie opada ona o półton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Dopiero ta kwinta zmniejszona sprawia, że akord półzmniejszony staje się wyraźnie słyszalny.</p>
        </div>
        <p>Aby poćwiczyć więcej z maj9, 7♭9 i 7♯9, wypróbuj poziom 4 w trybie „Akordy (Jednoczesne)”.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Słyszenie progresji jazzowych","subtitle":"Od ii–V–I do turnaroundów i substytucji trytonowej","tag":"Harmonia jazzowa","render":() => `
      <div class="article-body">
        <h2>Dwie drogi do C-dur</h2>
        <p class="article-lead">Śledź linię basu. Zaczyna się od D czy od F? Oba połączenia prowadzą przez G7 z powrotem do toniki Cmaj7. Te przykłady słyszysz od razu. W ćwiczeniu najpierw zabrzmi tonika dla orientacji.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 leży na drugim stopniu. Połączenie ii7–V7–Imaj7 nazywamy w skrócie ii–V–I. Dźwięk F z Dm7 zostaje w G7, a potem opada o półton na E. W drugim przykładzie bas startuje na czwartym stopniu.</p>
        </div>
        <h3>W moll</h3>
        <p>Nad dźwiękiem D słyszysz teraz F, As i C. Kwinta zmniejszona As zamienia Dm7 w akord półzmniejszony (iiø7). Porównaj go z Fm7 (iv7). Tutaj G7 rozwiązuje się na zwykły trójdźwięk c-moll.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround prowadzi z powrotem na początek</h3>
        <p>Posłuchaj tej progresji dwa razy z rzędu. Otwarte zakończenie na G7 znów ciągnie do Cmaj7. W drugim przykładzie tercja akordu Am7 podnosi się z C na Cis. Dzięki temu vi7 staje się dominantą wtrąconą A7 (VI7), która dąży do Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Substytucja trytonowa</h3>
        <p>Zastąp G7 akordem Des7 (♭II7). Ich prymy G i Des dzieli tryton. Tercja i septyma z G7 — H i F — nadal brzmią w tym współbrzmieniu. W Des7 dźwięk H zapisujemy jako Ces. Tercja i septyma zamieniają się rolami. Bas schodzi o dwa półtony z D przez Des do C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – Des7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Frazowanie jazzowe i swing","subtitle":"Dźwięki akordu, podejścia chromatyczne, synkopy oraz ósemki równe i swingowe","tag":"Jazz i melodia","render":() => `
      <div class="article-body">
        <h2>Dźwięki akordu i dźwięki docelowe</h2>
        <p class="article-lead">Melodia jazzowa rzadko błądzi przypadkowo po skali. Kieruje się ku wyraźnym punktom oparcia w harmonii — zwłaszcza tercji i septymie. Gdy motyw nad Cmaj7 ląduje na septymie wielkiej H, od razu słyszysz charakterystyczną jazzową barwę.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motyw nad Cmaj7 (dźwięk docelowy H)</button>
          <p>Uchwyć najpierw dźwięk początkowy, a potem sprawdź, na którym składniku akordu fraza odpoczywa.</p>
        </div>
        <h3>Podejścia chromatyczne i synkopy</h3>
        <p>Aby mocniej podkreślić dźwięk docelowy, często poprzedza się go półtonem spoza skali — na przykład Fis przed G albo Es przed E. Jednocześnie frazy jazzowe chętnie akcentują słabe części taktu i łączą je łukiem przez kolejną miarę. Takie synkopy nadają linii napęd.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkopa i podejście chromatyczne</button>
        <h3>Frazowanie nad ii–V–I</h3>
        <p>W połączeniu Dm7 – G7 – Cmaj7 guide tones (tercja i septyma) przechodzą półtonem: F (septyma G7) opada wprost na E (tercję Cmaj7). Śledzenie akordów podczas dyktanda sprawia, że wiele dźwięków docelowych staje się od razu oczywistych.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Równa fraza nad ii–V–I</button>
        <h3>Równe ósemki a swing — ten sam zapis, inne wykonanie</h3>
        <p>W zapisie jazzowym ósemki swingowe niemal zawsze notuje się jako zwykłe równe ósemki. Charakterystyczne wyczucie długa–krótka powstaje dopiero w grze w obrębie jednej miary, a pauzy, łuki, kreski taktowe i akompaniament zachowują stałe miejsca metryczne.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Ta sama fraza: równo</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Ta sama fraza: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Sama melodia w swingu</button>
          <p><strong>Wskazówka praktyczna:</strong> zastosowana tu proporcja 2:1 (jak triola z ćwierćnuty i ósemki) to uproszczony model ćwiczebny do kształcenia słuchu. W żywym jazzie swing nie jest sztywną siatką — zależnie od tempa, stylu i wyrazu bywa lżejszy, głębszy lub bardziej wyrównany. W dyktandzie w obu przypadkach zapisujesz te same ósemki.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonia: czy Fis to to samo co Ges?","subtitle":"Jeden klawisz, dwie nazwy: dlaczego zapis zdradza, dokąd zmierza dźwięk","tag":"Harmonia i notacja","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonia i notacja</span>
        <h2>Jeden klawisz, dwie nazwy</h2>
        <p class="article-lead">
          Między F a G fortepian ma tylko jeden czarny klawisz. Raz nazywa się Fis, raz Ges. Dźwięki, które brzmią tak samo, ale są inaczej zapisane, to dźwięki <strong>enharmonicznie równoważne</strong>. Zastąpienie jednej nazwy drugą to <strong>zamiana enharmoniczna</strong>.
        </p>

        <h3>Te dźwięki dzielą jeden klawisz</h3>
        <ul class="article-steps-list">
          <li><strong>Czarne klawisze:</strong> Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Polskie B to w zapisie międzynarodowym B♭.</li>
          <li><strong>Białe klawisze:</strong> Eis = F, Fes = E, His = C, Ces = H. Białe klawisze też mogą więc mieć znak chromatyczny.</li>
          <li><strong>Podwójne znaki:</strong> Fisis (F z podwójnym krzyżykiem) = G, Heses (H z podwójnym bemolem) = A.</li>
        </ul>

        <h3>Dlaczego jedna nazwa nie wystarcza</h3>
        <p>
          Gamy durowe i molowe używają każdej nazwy literowej dokładnie raz. Dlatego D-dur zapisuje się D – E – <strong>Fis</strong> – G – A – H – Cis. Z Ges gama miałaby dwa różne G i żadnego F. W Des-dur jest odwrotnie: Des – Es – F – <strong>Ges</strong> – As – B – C. Tutaj to Fis zaburzyłoby porządek.
        </p>
        <p>
          To samo dotyczy akordów. Trójdźwięki buduje się z tercji, czyli z co drugiej nazwy literowej. c-moll zapisuje się C – Es – G. C – Dis – G brzmi na fortepianie tak samo, ale nie wygląda już jak trójdźwięk.
        </p>

        <h3>Zapis pokazuje kierunek</h3>
        <p>
          Krzyżyk często wskazuje w górę, bemol często w dół: Gis dąży do A, As do G. Posłuchaj najpierw samego klawisza, a potem w dwóch kontekstach.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: Gis czy As?</h4>
          <p>Środkowy akord za każdym razem zawiera ten sam klawisz. W a-moll jest tercją akordu E7 i jako dźwięk prowadzący ciągnie w górę do A. W C-dur jest tercją akordu f-moll i opada na G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Tylko dźwięk</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Jako Gis: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Jako As: C – Fm – C</button>
          </div>
        </div>
        <p>
          Tak samo zmieniają się nazwy interwałów. F – As to <strong>tercja mała</strong>, F – Gis to <strong>sekunda zwiększona</strong>. Oba interwały mają trzy półtony. Ucho rozstrzyga na podstawie kontekstu, a nuty utrwalają tę decyzję.
        </p>

        <h3>Jeden tryton, dwa cele</h3>
        <p>
          Z trytonem robi się szczególnie ciekawie. Klawisze H i F należą do G7, a zapisane jako Ces i F także do Des7. Oba akordy mają więc wspólny, najbardziej napięty rdzeń, a mimo to rozwiązują się do zupełnie różnych tonacji.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: to samo napięcie, dwa rozwiązania</h4>
          <p>H – F to kwinta zmniejszona, która zwęża się do C – E. Ces – F to kwarta zwiększona, która rozszerza się do B – Ges.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Tylko tryton</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Des7 → Ges</button>
          </div>
        </div>
        <p>
          Kompozytorzy wykorzystują tę dwuznaczność, by niespodziewanie przejść do odległych tonacji. To <strong>modulacja enharmoniczna</strong>. W jazzie często zastępuje się G7 bezpośrednio akordem Des7. To <strong>substytucja trytonowa</strong>.
        </p>

        <h3>Tonacje też mają sobowtóry</h3>
        <p>
          Fis-dur (6 ♯) i Ges-dur (6 ♭) leżą na tych samych klawiszach i spotykają się na dole koła kwintowego. W innych parach zwykle wygrywa zapis z mniejszą liczbą znaków: Des-dur (5 ♭) zamiast Cis-dur (7 ♯), H-dur (5 ♯) zamiast Ces-dur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Do koła kwintowego →</button>
        </div>

        <h3>Czy naprawdę zawsze brzmią tak samo?</h3>
        <p>
          Na fortepianie i keyboardzie tak, bo w stroju równomiernie temperowanym wszystkie półtony są równe. W stroju naturalnym nie: idąc od C o dwie czyste tercje wielkie w górę, dojdziesz do Gis. As leży czystą tercję wielką poniżej górnego C i brzmi o około 41 centów wyżej, czyli prawie o pół półtonu.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: czyste Gis kontra czyste As</h4>
          <p>Najpierw porównaj pojedyncze dźwięki. Razem wyraźnie się ścierają.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Czyste Gis</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Czyste As</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Oba razem</button>
          </div>
        </div>
        <p>
          Dlatego niektóre organy i klawesyny renesansu i baroku miały dzielone czarne klawisze. Kto śpiewa lub gra na instrumencie smyczkowym, do dziś dopasowuje wysokość dźwięku do kontekstu. W melodiach dźwięk prowadzący, taki jak Gis, często jeszcze bardziej zbliża się do celu i brzmi wyżej niż As.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Do artykułu o stroju →</button>
        </div>

        <h3>Jak znaleźć właściwy zapis</h3>
        <ul class="article-steps-list">
          <li><strong>Sprawdź tonację:</strong> Jeśli dźwięk należy do gamy, użyj znaku z tej gamy.</li>
          <li><strong>Sprawdź akord:</strong> Zapisuj trójdźwięki i akordy septymowe tak, by układały się w tercje.</li>
          <li><strong>Sprawdź kierunek:</strong> Chromatyczne dźwięki przejściowe zapisuje się zwykle w górę z ♯ (F – Fis – G), a w dół z ♭ (G – Ges – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Zobacz znaki chromatyczne na pięciolinii →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Czy ta tabulatura się zgadza?","subtitle":"Pięć kroków, by sprawdzić ze słuchu, czy liczby są poprawne","tag":"Praktyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktyka</span>
        <h2>Czy ta tabulatura się zgadza?</h2>
        <p class="article-lead">Tabulatury w internecie często zapisują fani ze słuchu. Niektóre są bardzo dokładne, w innych są błędne liczby. W pięciu krokach sprawdzisz, czy możesz zaufać tabulaturze.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Nasz przykład</h4>
          <p>Tak riff wygląda w tabulaturze. Zagrany brzmi w jednym miejscu inaczej. Znajdziesz je, zanim przeczytasz dalej?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zapisane</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zagrane</span></button>
          </div>
        </div>

        <h3>1. Ustal strój i kapodaster</h3>
        <p>Najpierw spójrz na początek tabulatury. Zwykle podany jest tam strój i próg kapodastra. Jeśli <strong>wszystko brzmi za wysoko lub za nisko o tyle samo</strong>, liczby są pewnie poprawne, a brakuje tylko kapodastra lub stroju.</p>
        <div class="article-highlight-box tab-example">
          <h4>Te same chwyty, z kapodastrem i bez</h4>
          <p>Z kapodastrem na 2. progu cały riff brzmi o cały ton wyżej.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Bez kapodastra</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapodaster na 2. progu</span></button>
          </div>
        </div>

        <h3>2. Porównaj pierwszy dźwięk</h3>
        <p>Zagraj tylko pierwszy dźwięk i zaśpiewaj go. Potem posłuchaj początku nagrania. Czy to ten sam dźwięk? Resztę warto sprawdzać dopiero wtedy, gdy początek się zgadza.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Pierwszy dźwięk</span></button>
        </div>

        <h3>3. Śledź melodię</h3>
        <p>Nuć melodię i przesuwaj palcem po tabulaturze. Gdy palec przechodzi na wyższą strunę lub wyższy próg, melodia zwykle idzie w górę. Uważaj przy zmianie struny: 5. próg struny A brzmi tak samo jak pusta struna D.</p>

        <h3>4. Wystukaj rytm</h3>
        <p>W wielu tabulaturach z internetu brakuje rytmu. Wystukuj go razem z nagraniem i wymawiaj przy tym liczby. Tak zauważysz, które dźwięki są krótkie.</p>
        <div class="article-highlight-box tab-example">
          <h4>Te same liczby, inny rytm</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Nasz riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Inny rytm</span></button>
          </div>
        </div>

        <h3>5. Sprawdź podejrzane miejsca po kolei</h3>
        <p>Jeśli coś brzmi źle, zagraj tylko ten dźwięk i poprzedni. Potem spróbuj jeden próg wyżej i jeden niżej. Często chodzi tylko o jeden próg albo sąsiednią strunę.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Rozwiązanie</h4>
          <p>Trzeci dźwięk był błędny: w tabulaturze był 2. próg struny A, a gra się 3. próg.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Zapisane</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Zagrane</span></button>
          </div>
        </div>

        <h3>Twój chwyt też może być inny</h3>
        <p>Ten sam dźwięk często można zagrać w kilku miejscach. Jeśli ktoś na filmie gra gdzie indziej niż w tabulaturze, oba sposoby mogą być dobre. Liczy się to, co słyszysz.</p>

        <div class="article-highlight-box">
          <h4>Tabulatury są starsze, niż myślisz</h4>
          <p>Lutniści pisali tabulatury już ponad 500 lat temu. W 1507 roku ukazały się w Wenecji pierwsze drukowane księgi lutniowe autorstwa Francesca Spinacina. We Włoszech najwyższa struna była wtedy zwykle <strong>na dole</strong>. We Francji zamiast liczb używano <strong>liter</strong>: a oznaczało pustą strunę, b 1. próg. Hiszpan Luis de Milán w 1536 roku zapisywał liczby i umieścił najwyższą strunę na górze, tak jak dziś.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tabulatura →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Fortepian: od kartki z akordami do piosenki","subtitle":"Dlaczego bas w lewej i trójdźwięk w prawej ręce to jeszcze nie piosenka","tag":"Praktyka fortepianowa","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktyka</span>
        <h2>Od kartki z akordami do piosenki</h2>
        <p class="article-lead">Znasz akordy. Lewą ręką grasz bas, prawą trójdźwięk, a mimo to nie brzmi to jak piosenka. To nie wina twoich chwytów. Na kartce z akordami brakuje większości tego, co słyszysz na nagraniu.</p>
        <p>Brakuje drogi basu, układu dźwięków, rytmu, wstawek i budowania napięcia. Tutaj dochodzą one po kolei, warstwa po warstwie, zawsze na tych samych czterech akordach.</p>
        <div class="article-highlight-box comping-example">
          <h4>Za każdym razem na kartce jest C, G, Am, F</h4>
          <p>Najpierw posłuchaj obu wersji. Na schemacie każdy wiersz to jeden klawisz, od wysokiego do niskiego, a pola pokazują, kiedy brzmi. Dotknij akordu, aby usłyszeć tylko ten takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Jak na kartce</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Jak w piosence</span></button>
          </div>
        </div>
        <h3>1. Najpierw słuchaj: kto co gra?</h3>
        <p>Na nagraniu gra zwykle cały zespół, a ty masz dwie ręce. Nie odtwarzaj więc wszystkiego, tylko przełóż to, co najważniejsze.</p>
        <ul class="article-steps-list">
          <li><strong>Bas i stopa perkusji</strong> stają się lewą ręką.</li>
          <li><strong>Werbel lub klaskanie</strong> stają się akcentami w prawej ręce, zwykle na 2 i 4.</li>
          <li><strong>Hi-hat lub gitara</strong> stają się cichymi dźwiękami pomiędzy, często granymi kciukiem.</li>
          <li><strong>Smyczki i pady</strong> stają się długimi dźwiękami i pedałem.</li>
          <li><strong>Riff, który każdy rozpoznaje,</strong> trafia na górę do prawej ręki.</li>
          <li><strong>Śpiewu</strong> nie grasz. Zostawiasz mu miejsce.</li>
        </ul>
        <p>Posłuchaj refrenu trzy razy: raz tylko basu, raz tylko perkusji i raz tego, co chce się zanucić. Wybierz z tego <strong>jedną linię basu, jeden rytm i jeden znak rozpoznawczy</strong>. Więcej rzadko potrzeba.</p>
        <h3>2. Lewa ręka: bas dokądś zmierza</h3>
        <p>Jeśli stawiasz tylko prymę na 1, masz obok siebie cztery osobne akordy. W piosence bas gra linię, która je łączy. Są na to trzy sposoby:</p>
        <ul class="article-steps-list">
          <li><strong>Przejmij rytm stopy.</strong> Bardzo częsty to 1, „2 i”, 3.</li>
          <li><strong>Idź krokami zamiast skakać.</strong> W akordzie G weź w basie dźwięk B (po polsku H), a linia pójdzie C, B, A. Na kartce zapisuje się to jako G/B.</li>
          <li><strong>Tuż przed zmianą zagraj dźwięk łączący.</strong> Tutaj G prowadzi z A do F, a później z F z powrotem do C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Od prymy do linii</h4>
          <p>Prawa ręka gra bez zmian. Zmienia się tylko lewa.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Same prymy</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Linia basu</span></button>
          </div>
        </div>
        <h3>3. Prawa ręka: brzmienie zamiast trójdźwięku</h3>
        <p>W piosenkach pop goły trójdźwięk słychać rzadziej, niż sugeruje kartka. Różnicę robią trzy rzeczy:</p>
        <ul class="article-steps-list">
          <li><strong>Jeden dźwięk zostaje.</strong> G pasuje tu do wszystkich czterech akordów. Z Am robi się Am7, a F bez swojej tercji A brzmi otwarcie i szeroko (Fsus2).</li>
          <li><strong>Zdwojone dźwięki odpadają.</strong> Jeśli B jest już w basie, nie musisz powtarzać go w prawej ręce.</li>
          <li><strong>Najwyższy dźwięk liczy się najbardziej.</strong> Słychać go jak małą melodię, tutaj C, D, C, C. Jeśli gryzie się ze śpiewem, poszukaj innego układu.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Trójdźwięk czy otwarte brzmienie?</h4>
          <p>Linia basu jest ta sama. W prawej ręce porusza się tylko to, co musi.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Trójdźwięki</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Otwarte brzmienie</span></button>
          </div>
        </div>
        <h3>4. Obie ręce grają jeden groove</h3>
        <p>Tu najczęściej pojawia się kłopot. Wiele osób ćwiczy prawą i lewą rękę osobno, a potem je składa. Ale groove powstaje dopiero <strong>pomiędzy</strong> rękami. Podziel więc prawą rękę: górne dźwięki trafiają na miary, a kciuk gra cicho pomiędzy. Razem z basem daje to ciągłe ósemki, jak na hi-hacie.</p>
        <p>Najpierw wystukaj to na stole i mów: „razem, kciuk, góra, razem, razem, kciuk, góra, kciuk”. Klawisze dołącz dopiero, gdy idzie to płynnie.</p>
        <div class="article-highlight-box comping-example">
          <h4>Trzymane czy w groovie?</h4>
          <p>Te same dźwięki, tylko inaczej rozłożone w takcie.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Akordy trzymane</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Z groove’em</span></button>
          </div>
        </div>
        <h3>5. Akord przychodzi wcześniej, niż myślisz</h3>
        <p>W wielu piosenkach pop akord zmienia się nie na 1, lecz już na „4 i”. Bas i tak wchodzi na 1. To małe przesunięcie dodaje napędu, a bez niego piosenka może brzmieć sztywno. Na schemacie przerywana ramka oznacza dźwięk, który trwa jeszcze z poprzedniego taktu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Na 1 czy wcześniej?</h4>
          <p>Zwróć uwagę na przejście między taktami. Wcześniejszą zmianę ćwicz najpierw tylko w jednym miejscu, na przykład przed F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Zmiana na 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Wcześniej</span></button>
          </div>
        </div>
        <h3>6. Gra w lukach</h3>
        <p>Gdy nikt nie śpiewa, fortepian może odpowiedzieć. Wystarczy od trzech do pięciu dźwięków, a ostatni prowadzi do następnego akordu. W C-dur nad wszystkimi czterema akordami pasują <strong>C, D, E, G i A</strong>. Jeśli piosenka ma znany riff, zagraj go zamiast własnej wstawki. Szybciej niż najpiękniejszy akord powie słuchaczom, co to za piosenka.</p>
        <div class="article-highlight-box comping-example">
          <h4>Czwarty takt odpowiada</h4>
          <p>Schemat pokazuje takt ze wstawką.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Bez wstawki</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Ze wstawką</span></button>
          </div>
        </div>
        <h3>7. Zwrotka i refren to nie to samo</h3>
        <p>Często przez całą piosenkę wracają te same akordy. To, że mimo wszystko coś się rozwija, zależy od czterech rzeczy: ile dźwięków, jak wysoko, jak głośno i jak ruchliwy jest bas.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riff albo same górne dźwięki.</li>
          <li><strong>Zwrotka:</strong> długi bas, mało dźwięków, dużo miejsca na tekst.</li>
          <li><strong>Przed refrenem:</strong> groove wchodzi i robi się głośniejszy. Albo zostawiasz jedną miarę ciszy.</li>
          <li><strong>Refren:</strong> oktawy w lewej (przy małej dłoni pojedyncze dźwięki basu), pełne akordy w prawej, akcenty na 2 i 4.</li>
          <li><strong>Ostatnia zwrotka lub bridge:</strong> jeszcze raz prawie nic. Dzięki temu ostatni refren zadziała.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Cztery takty zwrotki, cztery takty refrenu</h4>
          <p>Obie części mają te same akordy i to samo tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Zwrotka, potem refren</span></button>
          </div>
        </div>
        <h3>8. Jakiego typu jest twoja piosenka?</h3>
        <p>Nie każda piosenka kołysze się w ósemkach. Linię basu i układ zachowujesz, zmienia się tylko rytm. Wymienione piosenki pokazują sposób grania. Przykłady to nasze własne małe wzory.</p>
        <div class="article-highlight-box comping-example">
          <h4>Rozłożone szesnastki</h4>
          <p>Słyszysz równe perlenie, jak w „Someone Like You” Adele. Prawa ręka gra na zmianę dół, góra, środek, góra, a w lewej leży długi bas. Akcentujesz tylko pierwszy dźwięk każdej czwórki.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Rozłożone szesnastki</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Trzy, trzy, dwa</h4>
          <p>Słyszysz krążący wzór, który ciągnie w poprzek taktu, jak w „Clocks” zespołu Coldplay. Podziel osiem ósemek na 3 + 3 + 2 i za każdym razem zaakcentuj najwyższy dźwięk. Stopa wystukuje przy tym równe ćwierćnuty.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Trzy, trzy, dwa</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballada na sześć ósmych</h4>
          <p>Możesz liczyć „1 2 3 4 5 6” i kołyszesz się na 1 i 4, jak w „Hallelujah” Leonarda Cohena. Bas wchodzi na 1 i 4, a prawa ręka idzie po akordzie w górę i z powrotem w dół.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballada na sześć ósmych</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Piosenka gitarowa</h4>
          <p>W oryginale gra głównie gitara. Przenieś jej bicie, zamiast trzymać trójdźwięki. Bardzo popularne jest „dół, dół góra, góra dół góra”: prawa ręka na 1, 2, „2 i”, „3 i”, 4, „4 i”. Na 3 nie ma uderzenia, więc wchodzi tam lewa ręka.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Piosenka gitarowa</span></button>
          </div>
        </div>
        <h3>Jak zabrać się za nową piosenkę</h3>
        <ol class="article-steps-list">
          <li><strong>Słuchanie:</strong> trzy razy refren, jak wyżej. Zaznacz na kartce, gdzie gra bas i czy akord zmienia się na 1, czy wcześniej.</li>
          <li><strong>Bas:</strong> zagraj samą linię basu i nuć do niej melodię.</li>
          <li><strong>Układ:</strong> znajdź dźwięk, który może zostać, i zapisz najwyższe dźwięki.</li>
          <li><strong>Groove:</strong> ćwicz go w kółko na dwóch akordach, powoli, aż będziesz w stanie przy tym rozmawiać.</li>
          <li><strong>Piosenka:</strong> zagraj całość od początku do końca. Potem odchudź zwrotkę, a na końcu dodaj riff i wstawki.</li>
        </ol>
        <h3>Gdy coś nie idzie</h3>
        <ul class="article-steps-list">
          <li><strong>Za dużo naraz:</strong> odejmuj warstwy w tej kolejności: wstawki, wcześniejsze zmiany, kciuk. Bas zostaje.</li>
          <li><strong>Groove zacina się przy zmianie:</strong> ćwicz tylko miejsce łączenia, czyli ostatnią miarę taktu i pierwszą następnego.</li>
          <li><strong>Brzmi sztywno:</strong> sprawdź głośność. Bas i górne dźwięki niosą brzmienie, a kciuk ledwie słychać.</li>
          <li><strong>Brzmi mętnie:</strong> podnieś pedał przy każdym nowym dźwięku basu i zaraz potem wciśnij go ponownie. A nisko w lewej ręce graj pojedyncze dźwięki, kwinty lub oktawy zamiast ciasnych trójdźwięków.</li>
          <li><strong>Przy śpiewaniu wszystko się sypie:</strong> cofnij się o jedną warstwę, aż jedno i drugie pójdzie razem.</li>
          <li><strong>Nikt nie śpiewa:</strong> zagraj melodię na górze prawą ręką, a pod nią na miarach jeden lub dwa dźwięki akordu. Dźwięki pomiędzy przejmuje lewa ręka.</li>
          <li><strong>Mimo wszystko brzmi źle:</strong> ufaj uchu bardziej niż kartce. W akordach z internetu często brakuje dźwięków basu i szybkich zmian.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Narzędzie: Klawiatura →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teoria: Śpiewaj i graj →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artykuł: Fenomen 4 akordów →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Dlaczego melodia chodzi nam po głowie?","subtitle":"Jak powtórzenie, oczekiwanie i pamięć muzyczna wprawiają melodię w niekończącą się pętlę","tag":"Słuch i pamięć","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Słuch i pamięć</span>
        <h2>Pętla bez końca, którą twój mózg układa sam</h2>
        <p class="article-lead">
          Słyszysz przelotem kilka taktów piosenki – a wiele godzin później ta sama linijka nadal krąży w twojej głowie. Psychologia muzyki nazywa to <strong>mimowolnym wyobrażeniem muzycznym</strong>, a na co dzień mówimy po prostu o <strong>melodii, która wpadła w ucho</strong>. To żaden błąd systemu, lecz wspólne działanie <strong>powtórzenia</strong>, <strong>oczekiwania</strong> i <strong>pamięci muzycznej</strong>.
        </p>

        <h3>1. Powtórzenie: dlaczego mózg lubi wzory</h3>
        <p>
          W głowie prawie nigdy nie gra cały utwór, lecz krótki wycinek – najczęściej refren albo motyw trwający dwa do czterech taktów. Takie porcje bez trudu mieszczą się w pamięci roboczej i dają się odtwarzać raz za razem:
        </p>
        <ul class="article-steps-list">
          <li><strong>Krótki, śpiewny kontur:</strong> chwytliwe melodie poruszają się głównie małymi, łatwymi do zaśpiewania krokami i skokami (sekundami i tercjami). Ucho podąża za taką linią równie swobodnie jak za wypowiedzianym zdaniem.</li>
          <li><strong>Jeden wyrazisty haczyk:</strong> zbyt gładka linia szybko się nudzi, a zbyt skoczna trudno zostaje w pamięci. Najbardziej zapada w pamięć spokojna melodia przełamana <em>jednym</em> wyraźnym skokiem albo drobnym przesunięciem rytmicznym.</li>
          <li><strong>Powtórzenie z lekką zmianą:</strong> gdy ten sam motyw wraca od razu po chwili – nieznacznie przesunięty lub z innym dźwiękiem docelowym –, brzmi znajomo, a zarazem wciąż ciekawie.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Posłuchaj i porównaj: co łatwiej zapada w pamięć?</h4>
          <p>Oba przykłady mają tę samą tonację i to samo tempo. Pierwszy opiera się na powtarzanym motywie z wyraźnym skokiem w górę; drugi błądzi szerokimi skokami bez powtórzeń:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Chwytliwa pętla (motyw + haczyk)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Kontrast: bez powtórzeń</button>
          </div>
        </div>

        <h3>2. Oczekiwanie: siła otwartej pętli</h3>
        <p>
          Twój mózg nigdy nie słucha muzyki biernie – cały czas zgaduje kolejny krok. Oczekuje następnego pulsu, kolejnego stopnia skali, a przede wszystkim rozwiązania harmonicznego z powrotem na dźwięk spoczynku (<strong>tonikę</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Niedokończone myśli zostają dłużej:</strong> jeśli znana fraza urywa się na napiętym stopniu – na przykład na dominancie lub dźwięku prowadzącym –, uchu brakuje punktu oparcia. Podobnie jak w <strong>efekcie Zeigarnik</strong> przy niedokończonych zadaniach, mózg dłużej podtrzymuje otwarte myśli muzyczne niż te wyraźnie zamknięte.</li>
          <li><strong>Zaprojektowana do powrotu:</strong> wiele popowych refrenów i czteroakordowych pętli wcale nie zatrzymuje się na spokojnej tonice końcowej, lecz harmonicznie i rytmicznie wraca prosto do pierwszego taktu. Koniec od razu przygotowuje początek.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Poczuj przyciąganie: otwarte czy rozwiązane?</h4>
          <p>Posłuchaj najpierw wersji otwartej: zatrzymuje się na dźwięku prowadzącym <strong>H</strong> nad dominantą, więc głowa niemal sama dopowiada brakujące <strong>C</strong>. Potem posłuchaj tej samej frazy ze spokojnym zakończeniem:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Otwarte zakończenie (ciągnie dalej)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Zamknięte zakończenie (uspokaja)</button>
          </div>
        </div>

        <h3>3. Pamięć muzyczna: wewnętrzna pętla słuchowa</h3>
        <p>
          To, że słyszysz melodię w głowie bez głośników, zawdzięczasz <strong>pętli fonologicznej</strong> w pamięci roboczej. To ten sam podręczny notatnik, w którym powtarzasz w myślach numer telefonu – tyle że tutaj przechowuje wysokości dźwięków, barwę i rytm.
        </p>
        <p>
          Słuch i ruch działają w niej razem: samo ciche podśpiewywanie w myślach uruchamia obszary ruchowe odpowiedzialne za głos, oddech i puls. Gdy melodia utrwali się w pamięci długotrwałej, chętnie wraca zawsze wtedy, gdy twoja uwaga nie jest mocno zajęta – przy myciu zębów, na spacerze, pod prysznicem czy tuż przed snem.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Częste wyzwalacze na co dzień</h5>
            <p>Pojedyncze słowo z tekstu piosenki, podobny rytm kroków lub kierunkowskazu, znajome miejsce albo po prostu spokojna rutyna na luzie.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Twój atut w kształceniu słuchu</h5>
            <p>Ta sama wewnętrzna pętla umożliwia <strong>audiację</strong> – słyszenie interwałów, stopni i melodii w myślach. Jeśli melodie łatwo ci się wkręcają, masz już bardzo czujną pamięć muzyczną.</p>
          </div>
        </div>

        <h3>4. Jak wykorzystać taką melodię – i jak ją odpuścić</h3>
        <p>
          Zamiast złościć się na upartą melodię, potraktuj ją jak krótkie ćwiczenie słuchowe: jaki skok tworzy haczyk? Czy fraza zostaje zawieszona, czy opada spokojnie na tonikę? Często już samo uważne posłuchanie rozplątuje pętlę.
        </p>
        <p>
          Gdy melodia nadal nie chce ustąpić, zazwyczaj pomagają cztery proste sposoby:
        </p>
        <ul class="article-steps-list">
          <li><strong>Wysłuchaj utworu do prawdziwego końca:</strong> daj mózgowi rozwiązanie, którego wypatruje. Wyraźne zakończenie piosenki często zamyka otwarte oczekiwanie.</li>
          <li><strong>Zajmij pamięć roboczą czymś innym:</strong> krótka łamigłówka słowna, czytanie na głos albo proste liczenie w pamięci korzystają z tej samej pętli i delikatnie spychają melodię na bok.</li>
          <li><strong>Włącz inną krótką, zamkniętą melodię:</strong> prosty motyw z wyraźną kadencją końcową potrafi nadpisać zablokowany fragment.</li>
          <li><strong>Nie wypychaj jej na siłę:</strong> gdy zmuszasz się, by <em>nie</em> myśleć o piosence, co chwilę sprawdzasz, czy nadal tam jest – i za każdym razem włączasz ją od nowa.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Do przewodnika po melodii →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artykuł: Muzyczny magnetyzm →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artykuł: Dlaczego moje błędy wracają? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Dlaczego dur czasem brzmi smutno?","subtitle":"Cztery akordy, trzy wersje. Jak tempo i melodia wpływają na nastrój?","tag":"Dur i emocje","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Eksperyment słuchowy</span>
        <h2>Powitanie czy pożegnanie?</h2>
        <p class="article-lead">Dwie osoby machają do siebie na peronie. Pociąg właśnie przyjeżdża czy odjeżdża? Posłuchaj obu wersji. Która według ciebie pasuje do której sceny?</p>

        <div class="article-highlight-box">
          <h3>Co się zmienia za drugim razem?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Żwawo</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Wolno</button>
          </div>
        </div>

        <p>W obu wersjach słyszysz <strong>C-dur, F-dur, G-dur i znów C-dur</strong>. Nawet najwyższe dźwięki wznoszą się tak samo. Ale w wersji B na kolejny akord czekasz dwa i pół raza dłużej. Śpiewaj najwyższy dźwięk każdego akordu. Czujesz przy trzecim akordzie, jak długo czekasz na ostatni dźwięk?</p>

        <h3>Co mówi ci słowo „dur”?</h3>
        <p>Zagraj jednocześnie C, E i G, a usłyszysz trójdźwięk C-dur. E leży o tercję wielką wyżej niż C. Po tym poznasz tu trójdźwięk durowy. To, czy muzyka wydaje ci się radosna, spokojna czy melancholijna, zależy też od tego, <strong>jak poruszają się głosy</strong>.</p>

        <div class="article-highlight-box">
          <h3>Śledź najwyższy dźwięk</h3>
          <p>Porównaj B i C. Obie wersje są równie wolne. Zanuć najpierw jedną linię, potem drugą.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · W górę</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · W dół</button>
          </div>
        </div>

        <p>W wersji B najwyższy głos wznosi się krok po kroku do toniki <strong>(G – A – H – C)</strong>. W wersji C opada <strong>(C – A – G – E)</strong>. Pozostałe głosy się nie zmieniają. Opadająca linia może brzmieć jak westchnienie. Może słyszysz w nim też ulgę?</p>
        <p>Spróbuj użyć własnego głosu. Powiedz dwa razy „Do zobaczenia”, najpierw szybko z intonacją wznoszącą, potem wolno z opadającą. Za drugim razem może już słychać odrobinę smutku pożegnania. Takie znajome zmiany intonacji można usłyszeć także w melodii.</p>
        <h3>Z powrotem na peronie</h3>
        <p>Włącz jeszcze raz wersję C i wyobraź sobie, że ktoś, na kogo czekasz, wreszcie wysiada z pociągu. Potem posłuchaj tej samej wersji i wyobraź sobie odjeżdżający pociąg. Czy zmienia się twoje wrażenie? Na to, co czujesz, wpływa też historia, którą sobie wyobrażasz.</p>
        <p><strong>Gdy następnym razem usłyszysz piosenkę,</strong> najpierw opisz jej nastrój. Potem wsłuchaj się w tempo i zaśpiewaj melodię. Dopiero wtedy sprawdź, czy ostatni akord jest durowy, czy molowy. To pomoże ci rozróżnić te dwie rzeczy, nawet gdy pożegnanie brzmi w tonacji durowej.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Dźwięk, którego nie ma","subtitle":"Co słyszysz, gdy Lauschebär usuwa najniższy ton?","tag":"Psychoakustyka","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Czy nadal możesz nucić ten sam dźwięk?</h2>
        <p class="article-lead">Lauschebär połączył pięć czystych tonów w jeden dźwięk. Za drugim razem pomija najniższy ton. Ustaw umiarkowaną głośność. Jeśli chcesz, użyj słuchawek.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Najpierw posłuchaj, potem zanuć</h3>
          <p>Posłuchaj dźwięku 1 i zanuć to, co zostało ci w uchu. Teraz włącz dźwięk 2. Czy musisz nucić wyżej?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Dźwięk 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Dźwięk 2</button>
          </div>
        </div>

        <p>Drugi dźwięk może wydawać się cieńszy lub jaśniejszy, a mimo to nadal możesz nucić na tej samej wysokości. Wtedy słyszysz głównie zmianę <strong>barwy</strong>. Jeśli słyszysz osobne wysokie tony, posłuchaj najpierw samego niskiego tonu i powtórz porównanie.</p>

        <h3>Którego tonu brakuje?</h3>
        <p>Najniższy ton w dźwięku 1 drga 220 razy na sekundę. To <strong>ton podstawowy</strong>, czyli A o częstotliwości 220 Hz. Powyżej są cztery <strong>alikwoty</strong> o częstotliwościach 440, 660, 880 i 1100 Hz. W dźwięku 2 Lauschebär gra tylko te cztery.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Rozłóż dźwięk 2 na części</h3>
          <p>Posłuchaj najpierw brakującego tonu. Zwróć uwagę, jak wysoko brzmi każdy z czterech alikwotów z osobna. Czy znów słyszysz niskie A, gdy wszystkie brzmią razem?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Samo 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Alikwoty po kolei</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Alikwoty razem</button>
          </div>
        </div>

        <h3>Skąd się bierze niskie A?</h3>
        <p>Wyobraź sobie cztery koła, każde z czerwoną kropką na obwodzie. Na początku wszystkie kropki są na górze. Gdy pierwsze koło wykona dwa obroty, pozostałe wykonają dokładnie trzy, cztery i pięć obrotów. Wszystkie kropki znów są na górze.</p>
        <p>Cztery alikwoty drgają dwa, trzy, cztery i pięć razy szybciej niż brakujący ton podstawowy. Wspólny wzór ich drgań powtarza się <strong>220 razy na sekundę</strong>. Możesz więc słyszeć dźwięk o wysokości 220 Hz, choć aplikacja nie generuje tonu sinusoidalnego o tej częstotliwości. To zjawisko <strong>brakującego tonu podstawowego</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Czy A nadal brzmi tak nisko?</h3>
          <p>Porównaj dźwięki 2 i 3. Najniższy odtwarzany ton wciąż ma 440 Hz. Liczby pod kreskami podają częstotliwości w hercach. Linie przerywane oznaczają brakujące tony.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Dźwięk 2 · Cztery alikwoty
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Dźwięk 3 · Tylko 440 i 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Po usunięciu tonów 660 i 1100 Hz zostają dwa koła. Gdy jedno wykona jeden obrót, drugie wykona dwa. Kropki wracają na górę w czasie o połowę krótszym. Teraz wzór powtarza się 440 razy na sekundę. Jeśli wcześniej było słychać niskie A, możesz teraz usłyszeć skok <strong>o oktawę w górę</strong>.</p>
        <h3>Bas z głośnika telefonu</h3>
        <p>Może znasz ten efekt z małego głośnika. Ledwo odtwarza najniższe dźwięki linii basu, a mimo to możesz ją zanucić. Często wystarczą same alikwoty, żeby śledzić przebieg linii basu.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Dlaczego nie rozpoznaję interwałów w piosenkach?","subtitle":"Znajdź w melodii tercję wielką i zaśpiewaj brakujący dźwięk.","tag":"Interwały w piosenkach","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Gdzie jest skok?</h2>
        <p class="article-lead">Dwa dźwięki, chwila namysłu i znasz odpowiedź. W piosence, zanim się zastanowisz, melodia jest już trzy dźwięki dalej. Sprawdź, co pomoże ci odnaleźć to miejsce.</p>

        <div class="article-highlight-box">
          <h3>Najpierw osobno, potem w melodii</h3>
          <p>Posłuchaj dwóch dźwięków fletu i zanuć je. Od C w górę do E są cztery półtony, czyli <strong>tercja wielka</strong>. Teraz posłuchaj melodii z fortepianem. Unieś palec, gdy usłyszysz ten sam skok we flecie.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Tylko C i E</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flet z fortepianem</button>
          </div>
        </div>

        <h3>Dlaczego jest trudniej?</h3>
        <p>W ćwiczeniu wiesz już, które dwa dźwięki porównać. W piosence trzeba najpierw <strong>śledzić jeden głos</strong> i <strong>wybrać w nim dwa kolejne dźwięki</strong>. Jeśli przeniesiesz uwagę z niskiego dźwięku fortepianu na flet, usłyszysz zupełnie inny interwał.</p>
        <p>Rytm też ma znaczenie. Na początku był czas, żeby zanucić C. W melodii E pojawia się zaledwie ćwierć sekundy po C. Długie E znacznie łatwiej zauważyć. Zacznij od niego.</p>

        <div class="article-highlight-box">
          <h3>Od długiego dźwięku cofnij się o jeden</h3>
          <p>Posłuchaj fletu bez fortepianu. Zaśpiewaj razem z fletem długie E w środku melodii. Posłuchaj jeszcze raz i dodaj krótki dźwięk tuż przed nim.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Sam flet</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>Flet gra E – D – <strong>C – E</strong> – F – D – C. Trzeci i czwarty dźwięk tworzą szukaną tercję wielką.</p>
        </div>

        <h3>Czy słyszysz już kolejny dźwięk?</h3>
        <p>Tym razem flet milknie po C. Wyobraź sobie kolejny dźwięk i zaśpiewaj go na sylabie „la”. Potem włącz całą frazę i śpiewaj razem z fletem przy akompaniamencie fortepianu.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Do C włącznie</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Sprawdź z fortepianem</button>
        </div>

        <h3>Jak pomaga znajoma piosenka?</h3>
        <p>Początek znajomej piosenki może pomóc ci nazwać tercję. Może się jednak zdarzyć, że rozpoznajesz skok tylko wtedy, gdy zgadzają się też rytm i kolejne dźwięki. Zaśpiewaj tylko dwa dźwięki, między którymi jest skok. Zatrzymaj się po drugim. Zaśpiewaj je szybko, potem wolno, a na koniec od innego dźwięku wyjściowego.</p>

        <div class="article-highlight-box">
          <h3>Próba z nowym dźwiękiem wyjściowym</h3>
          <p>Obie melodie zaczynają się od G i F. Posłuchaj skoku od <strong>drugiego do trzeciego dźwięku</strong>. W której melodii flet idzie od F o tercję wielką w górę?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Rozwiązanie próby słuchowej</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> Od F do A są cztery półtony, tak jak od C do E. W melodii A flet przechodzi od F do As, czyli tylko o trzy półtony w górę. To tercja mała. Zaśpiewaj F w obu przykładach i zwróć uwagę, o ile wyżej trzeba potem zaśpiewać.</p>
            </div>
          </details>
        </div>

        <h3>Przy następnej piosence</h3>
        <p>Znajdź długi dźwięk w refrenie. Cofnij nagranie o kilka sekund. Zaśpiewaj tylko dźwięk tuż przed nim, a potem ten długi. Powtórz oba na sylabie „la”, bez słów. Tak z piosenki powstaje twoje własne ćwiczenie interwałów.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Gdzie jest „raz”?","subtitle":"Dołącz w środku groove’u i znajdź początek taktu.","tag":"Puls i takt","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Stopa już wybija puls. Kiedy powiesz „raz”?</h2>
        <p class="article-lead">Włączasz radio. Zespół już gra i po kilku sekundach wystukujesz rytm stopą. Spróbuj powiedzieć „raz” w odpowiedniej chwili. Po czym poznasz początek nowego taktu?</p>
        <div class="article-highlight-box">
          <h3>Zacznij w środku taktu</h3>
          <p>Wystukuj stopą jasne, równe uderzenia hi-hatu. Nie przerywaj ruchu stopy, a dłonią stukaj tylko tam, gdzie twoim zdaniem wypada „raz”. Na cztery stuknięcia stopą przypada jedno dłonią.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Odtwórz</span></button>
          <p>Czy nagranie zaczyna się na raz, dwa, trzy czy cztery? Jeśli chcesz, posłuchaj jeszcze raz przed sprawdzeniem.</p>
        </div>

        <h3>Co podpowiada każdy instrument</h3>
        <p>Tutaj <strong>hi-hat</strong> wyznacza puls. Uderzenia są równomierne. W <strong>takcie 4/4</strong> grupujesz miary po cztery. Pierwsza miara każdej grupy to „raz”.</p>
        <p>Dźwięk <strong>werbla</strong> przypomina mocne klaśnięcie. W tym groovie werbel gra na dwa i cztery. Przy kolejnych klaśnięciach mów na przemian „dwa” i „cztery”. Jeśli zamienisz je miejscami, nadal będą pasować do werbla.</p>
        <p>Teraz posłuchaj niskiego brzmienia <strong>bębna basowego</strong>. Słychać na zmianę pojedyncze uderzenie i dwa szybkie uderzenia. Które z nich zbiega się z wejściem fortepianu?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sprawdź groove A i licz razem z muzyką</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Zaczynasz na <strong>dwa</strong>. Licz „dwa – trzy i – cztery – <strong>raz</strong>”. Drugie niskie uderzenie wypada na „i”. Stopą utrzymuj stałe tempo. Dopiero przy czwartym stuknięciu stopą usłyszysz fortepian razem z pojedynczym uderzeniem bębna basowego.</p>
            <p>Teraz każde „raz” zaznacza jasny stuk drewnianego klocka. Liczby pokazują, w którym miejscu taktu jesteś.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Licz z groovem A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Odtwórz</span></button>
          </div>
        </details>

        <h3>Czy na „raz” musi być najgłośniej?</h3>
        <p>Nie. „Raz” to miejsce w takcie. Zespół może wtedy zagrać cicho albo nawet zrobić pauzę. Policz głośno „raz, dwa, trzy, cztery”. Za drugim razem powiedz „raz” tylko w myślach i wróć do liczenia na głos na „dwa”. Stopa zaznaczy miejsce brakującej miary.</p>

        <div class="article-highlight-box">
          <h3>Spróbuj bez bębna basowego na „raz”</h3>
          <p>Drugie nagranie zaczyna się w innym miejscu. Bęben basowy gra już tylko podwójne uderzenie. Znowu stukaj dłonią na „raz”. Na której mierze zaczyna się nagranie?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Odtwórz</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sprawdź groove B i licz razem z muzyką</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Podwójne uderzenie zdradza <strong>trzecią miarę</strong>. Licz „trzy i – cztery – <strong>raz</strong>”. Fortepian wchodzi już przy trzecim stuknięciu stopą. Tu zaczyna się nowy takt, choć bęben basowy milczy.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Licz z groovem B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Odtwórz</span></button>
          </div>
        </details>

        <h3>A w następnej piosence?</h3>
        <p>Najpierw wystukuj puls bez liczenia. Posłuchaj, kiedy powtarza się figura basu lub zmienia się akord. Spróbuj tam powiedzieć „raz” i licz dalej przez kilka taktów. Czy za kolejnym razem też pasuje? Jeśli słyszysz tylko równy puls, może pasować kilka sposobów liczenia. Poczekaj, aż dołączy kolejny głos.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Jak rozpoznać tonację ze słuchu?","subtitle":"Zanuć pierwszy stopień gamy i odróżnij dur od moll","tag":"Rozpoznawanie tonacji","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Próba słuchowa</span>
        <h2>Jak zakończysz melodię?</h2>
        <p class="article-lead">Flet i fortepian milkną tuż przed końcem. W tej ciszy zanuć dźwięk, na którym utwór mógłby się według ciebie skończyć. Za chwilę poznasz jego nazwę.</p>

        <div class="article-highlight-box">
          <h3>Porównaj swój dźwięk</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia bez zakończenia</button>
          </div>
          <p>Nuć dalej i zagraj kolejno te dźwięki. Który pasuje do twojego? Oktawa wyżej lub niżej też się liczy.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Który dźwięk daje poczucie spoczynku?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flet zatrzymuje się na E. Nadal nucisz E? Spróbuj zejść o cały ton do <strong>D</strong>. Posłuchaj, jak znika napięcie w partii fortepianu. D to <strong>pierwszy stopień</strong> tej tonacji, jej punkt odniesienia.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Sprawdź z zakończeniem</button>
            </div>
          </details>
        </div>

        <h3>Dur czy moll?</h3>
        <p>W obu zakończeniach nuć ten sam dźwięk. Flet za każdym razem dochodzi do D. Zwróć uwagę na najwyższy dźwięk fortepianu w ostatnim akordzie.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ D-dur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ d-moll</button>
        </div>
        <p>Już na początku słychać Fis. W zakończeniu w <strong>D-dur</strong> ten dźwięk powraca. W drugim zakończeniu tylko Fis obniża się o półton do F. Tercja wielka nad D staje się tercją małą. Ostatni akord zmienia barwę, a ty wciąż nucisz ten sam dźwięk.</p>

        <div class="article-highlight-box">
          <h3>Jeszcze raz bez podpowiedzi</h3>
          <p>Flet zaczyna od E. Na jakim dźwięku chcesz zakończyć melodię? Zanuć go i znajdź na instrumencie. Posłuchaj jeszcze raz pierwszego akordu fortepianu. Jest durowy czy molowy?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Druga melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Pokaż tonację</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Od ostatniego dźwięku fletu, Gis, przejdź o półton w górę do <strong>A</strong>. Fortepian wraca do pierwszego akordu. A, C i E tworzą akord <strong>a-moll</strong>. Żeby uzyskać A-dur, wystarczy podwyższyć C do Cis.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Zanuć A z fletem</button>
            </div>
          </details>
        </div>

        <h3>Spróbuj z piosenką</h3>
        <p>Zatrzymaj nagranie tuż przed końcem jednej z fraz refrenu. Zanuć dźwięk, którym chcesz ją zakończyć. Odszukaj go na fortepianie, klawisz po klawiszu. Nie potrzebujesz słuchu absolutnego. Zbuduj na tym dźwięku trójdźwięk durowy i molowy. Porównaj oba z miejscem, w którym napięcie w refrenie ustępuje.</p>
        <p>Spróbuj w innym miejscu. Melodia może się też kończyć na tercji lub kwincie akordu tonicznego. Nawet lista wszystkich dźwięków nie zawsze wystarcza. Gamy C-dur i a-moll naturalna mają te same siedem dźwięków. Do którego ciągle chcesz wracać, do C czy do A?</p>
        <p>Pasują oba? Niektóre zapętlone ciągi akordów pozostawiają tę kwestię otwartą. Jeśli w zwrotce inny dźwięk daje poczucie spoczynku niż w refrenie, być może zmieniła się tonacja.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Dlaczego zawsze słyszę tylko melodię?","subtitle":"Wyłów bas, perkusję i fortepian z brzmienia całego zespołu.","tag":"Słuchanie selektywne","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Co teraz zanucisz?</h2>
        <p class="article-lead">Posłuchaj zespołu jeden raz. Gdy zapadnie cisza, zanuć lub wystukaj to, co od razu wpadło ci w ucho.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Cały zespół</span><span class="demo-action">Odtwórz</span></button>
        <p>Cztery wysokie dźwięki, każdy coraz niższy? To były smyczki. Może twoją uwagę przyciągnęły szybkie dźwięki fortepianu albo dudnienie wielkiego bębna.</p>

        <h3>Jeden głos wśród wielu</h3>
        <p>Wyobraź sobie spotkanie z przyjaciółmi przy dużym stole. Wszyscy mówią naraz. Nagle słyszysz swoje imię i udaje ci się śledzić rozmowę na drugim końcu stołu.</p>
        <p>Słuchając muzyki, też możesz kierować swoją uwagą. Dźwięki o podobnej barwie, które pozostają na tej samej wysokości albo poruszają się małymi krokami, łatwo łączysz w jedną linię. Gdy zaczniesz ją nucić w myślach, zwykle dalej za nią podążasz.</p>
        <p>Jak wyłowić bas? Daj uszom coś, co później rozpoznają. Lauschebär prosi resztę zespołu o chwilę przerwy.</p>

        <div class="article-highlight-box">
          <h3>Najpierw solo, potem razem</h3>
          <p>Wybierz instrument. Po dwóch taktach zacznie grać od początku, a reszta dołączy. Nadal słuchaj wybranego instrumentu. Bas często słychać lepiej w słuchawkach niż przez głośnik telefonu.</p>
          <p><strong>Bas</strong> · Zanuć cztery niskie dźwięki. W którą stronę skacze ostatni?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bas, potem zespół</span><span class="demo-action">Odtwórz</span></button>
          <p><strong>Perkusja</strong> · Przy niskim uderzeniu klepnij się w kolano, a przy jaśniejszym klaśnij. Czy potrafisz robić to na zmianę, gdy dołącza zespół?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Perkusja, potem zespół</span><span class="demo-action">Odtwórz</span></button>
          <p><strong>Fortepian</strong> · Przejdź palcami po stole w rytmie pierwszych czterech dźwięków. Słyszysz, jak kolejna grupa znów zaczyna się niżej?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Fortepian, potem zespół</span><span class="demo-action">Odtwórz</span></button>
        </div>

        <h3>Teraz bez solówki na początek</h3>
        <p>To ten sam miks co na początku. Śledź bas do końca. Czy przy ostatnim dźwięku bas i smyczki poruszają się w tym samym kierunku?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Jeszcze raz cały zespół</span><span class="demo-action">Odtwórz</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Porównaj dwa ostatnie dźwięki</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bas skacze <strong>w górę</strong>. Chwilę później smyczki robią jeszcze jeden krok <strong>w dół</strong>. Odtwórz fragment dwa razy i narysuj dłonią w powietrzu najpierw jeden ruch, potem drugi.</p>
          </div>
        </details>

        <h3>Spróbuj z ulubioną piosenką</h3>
        <p>Wybierz refren, który umiesz zaśpiewać. Za pierwszym razem wystukaj tylko rytm basu. Za drugim zaśpiewaj. Co robi bas, kiedy trzymasz długi dźwięk?</p>
        <p>Kierunek, z którego dochodzi dźwięk, też pomaga odnaleźć instrument. W ćwiczeniu <strong>Scena stereo i Panorama</strong> załóż słuchawki i określ, gdzie między lewą a prawą stroną go słyszysz.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Skala, która nigdy się nie kończy","subtitle":"Posłuchaj skali Sheparda i odkryj, jak trzy głosy tworzą schody bez końca.","tag":"Złudzenie słuchowe","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Eksperyment słuchowy</span>
        <h2>Jak wysoko sięga skala?</h2>
        <p class="article-lead">Lauschebär zbudował schody z dźwięków. Zamknij oczy i przy każdym stopniu przesuń nieco dłoń. Gdzie jest twoja dłoń, gdy wybrzmiewa ostatni dźwięk?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Dźwiękowe schody</span><span class="demo-action">Odtwórz</span></button>
        <p>O ile wyższy wydaje ci się ostatni dźwięk od pierwszego? Spróbuj ocenić odległość. Mały krok, oktawa, a może nawet kilka oktaw?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Tylko początek i koniec</span><span class="demo-action">Odtwórz</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Jak daleko udało ci się dojść?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Jesteś z powrotem w punkcie wyjścia. Po dwunastu półtonach słyszysz dokładnie to samo brzmienie co na początku. W tym przykładzie były trzy okrążenia. Jeśli trzymasz teraz dłoń wysoko w górze, złudzenie zadziałało.</p>
          </div>
        </details>

        <h3>Kto przejmuje kolejną nutę?</h3>
        <p>Wyobraź sobie trzy osoby śpiewające tę samą melodię. Pierwsza śpiewa nisko, druga o oktawę wyżej, a trzecia jeszcze o oktawę wyżej. Wszystkie trzy głosy wznoszą się razem, półton po półtonie.</p>
        <p>Najwyższy głos stopniowo cichnie. Jednocześnie coraz wyraźniej słychać cichy głos dochodzący z dołu. Możesz więc śledzić ruch w górę, choć całość pozostaje w tym samym rejestrze. To złudzenie nazywamy <strong>skalą Sheparda</strong>.</p>

        <div class="article-highlight-box">
          <h3>Posłuchaj trzech warstw</h3>
          <p>Lauschebär używa czystych tonów sinusoidalnych. Każdy słupek oznacza jedno współbrzmienie w cyklu. Jego wysokość pokazuje głośność danej warstwy w miksie. Zacznij od góry.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Góra</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Odtwórz</span></button>
          <p>Dźwięki wznoszą się i zanikają niemal niepostrzeżenie. Kiedy przestajesz je słyszeć?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Dół</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Odtwórz</span></button>
          <p>Tu na początku panuje cisza. Słyszysz, jak niskie dźwięki stopniowo wysuwają się na pierwszy plan?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Środek</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Odtwórz</span></button>
          <p>Ten głos brzmi najgłośniej w połowie drogi. Łączy dwa pozostałe.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Jeden cykl razem</span><span class="demo-action">Odtwórz</span></button>
          <p>Na końcu dolny głos brzmi tak samo wysoko i głośno jak środkowy na początku. Środkowy zajął miejsce górnego. Można rozpocząć kolejny cykl.</p>
        </div>

        <h3>A czy można też zejść?</h3>
        <p>Rusz po schodach w drugą stronę. Na którym końcu musi teraz cichnąć głos, żeby można było schodzić bez końca?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Po schodach w dół</span><span class="demo-action">Odtwórz</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Sprawdź kierunek</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tym razem zanika najniższy głos. Na górze pojawia się nowy. Jeśli słyszysz zmianę, następnym razem skup się tylko na odległości między dwoma kolejnymi współbrzmieniami.</p>
          </div>
        </details>

        <h3>Przy kolejnym słuchaniu muzyki</h3>
        <p>Gdy usłyszysz długi pochód w górę przed refrenem, zwróć uwagę na bas. Czy wznosi się razem z melodią, trzyma jeden dźwięk, a może w pewnym momencie zaczyna od nowa niżej? Posłuchaj fragmentu dwa razy, za każdym razem śledząc inny głos.</p>
        <p>W treningu częstotliwości możesz ćwiczyć rozróżnianie niskiego, średniego i wysokiego rejestru na pojedynczych tonach sinusoidalnych.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Dlaczego słyszę dźwięk, ale nie trafiam w niego głosem?","subtitle":"Zapamiętaj dźwięk i zanuć go bez mikrofonu","tag":"Trafianie w dźwięk","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Próba słuchowa</span>
        <h2>Czy nadal słyszysz dźwięk, gdy zapada cisza?</h2>
        <p class="article-lead">Wybierz dźwięk, który możesz swobodnie zanucić. Pozwól mu wybrzmieć. Odtwórz go jeszcze raz w myślach i dopiero wtedy zanuć na „mmm”. Do tej próby nie potrzebujesz mikrofonu.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Niski dźwięk</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Środkowy dźwięk</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Wysoki dźwięk</button>
        </div>
        <p>Nuć dalej i ponownie dotknij tego samego przycisku. Czy twój głos brzmi wyżej, niżej czy dokładnie na tej samej wysokości? Jeśli trudno ci to ocenić, przesuń głos odrobinę w górę. Jeśli różnica się zwiększy, spróbuj zejść niżej.</p>

        <div class="article-highlight-box">
          <h3>Czy drugi dźwięk jest wyższy czy niższy?</h3>
          <p>Posłuchaj obu par dźwięków. Przy każdej zdecyduj, czy dźwięki idą w górę, czy w dół. Na razie tylko słuchaj. Potem odtwórz każdą parę ponownie i zanuć tylko drugi dźwięk.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Para A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Para B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Na jakim dźwięku kończy się każda para?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>W parze <strong>A</strong> dźwięki idą w górę, a w parze <strong>B</strong> w dół. Obie kończą się na tym samym dźwięku. Nuć dalej drugi dźwięk z pary A i włącz parę B. Pierwszy dźwięk z pary B zabrzmi wyżej od twojego głosu. Jeśli utrzymasz wysokość, drugi zabrzmi równo z twoim głosem.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Porównaj z dźwiękiem docelowym</button>
            </div>
          </details>
        </div>

        <h3>Dlaczego łatwiej usłyszeć dźwięk niż go zaśpiewać?</h3>
        <p>Żeby powiedzieć „wyżej”, wystarczy <strong>porównać</strong> dwa dźwięki. Żeby zaśpiewać usłyszany dźwięk, trzeba też <strong>wyobrazić sobie</strong> jego wysokość w ciszy. A głos musi <strong>zacząć</strong> dokładnie na tej wysokości już od pierwszego „mmm”. Możesz od razu usłyszeć, że zaczynasz za nisko, a mimo to potrzebować chwili, żeby trafić w dźwięk.</p>
        <p>Spróbuj jeszcze raz. Tym razem zacznij nucić, gdy dźwięk jeszcze brzmi. Przerwij na chwilę i zacznij ponownie w ciszy. Gdy pójdzie ci łatwo, przed kolejnym wejściem odczekaj jeszcze jeden oddech.</p>

        <h3>Odrobinę za wysoko czy o całą oktawę wyżej?</h3>
        <p>Oba przykłady zaczynają się od niskiego dźwięku z początku próby. Jak wysoko trzeba za każdym razem przesunąć głos w górę?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Mała różnica</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Jedna oktawa</button>
        </div>
        <p>W pierwszym przykładzie drugi dźwięk jest wyższy o mniej niż półton. Wystarczy niewielka korekta. W drugim dwa razy słyszysz <strong>D</strong>. Wysokie D drga dwa razy szybciej. Te dźwięki tak dobrze ze sobą współbrzmią, że możesz śpiewać o całą oktawę wyżej i z początku tego nie zauważyć.</p>
        <p>Jeśli niskie D jest dla ciebie za niskie, spróbuj trafić w wysokie D. Teraz, w wygodnym dla siebie rejestrze, posłuchaj, czy trzeba jeszcze trochę podnieść lub obniżyć głos.</p>

        <h3>Twoje wejście w refrenie</h3>
        <p>Włącz początek dobrze znanego refrenu i zatrzymaj odtwarzanie zaraz po pierwszym dźwięku. Cofnij nagranie o kilka sekund. Zanuć cicho ten dźwięk, zanim usłyszysz śpiew. W jaki dźwięk trafisz, jeśli spróbujesz jeszcze raz i od razu zaśpiewasz pierwsze słowo?</p>
        <p>Jeśli chcesz sprawdzić swój śpiew za pomocą mikrofonu, wypróbuj ćwiczenie „<strong>Trafiaj stopnie</strong>”.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Metoda Kodálya","subtitle":"Śpiewem, sylabami i gestami dłoni do słyszenia wewnętrznego","tag":"Metoda","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogika muzyczna i kształcenie słuchu</span>
        <h2>Muzyka należy do wszystkich — zacznij od własnego głosu</h2>
        <p class="article-lead">
          <em>„Muzyka należy do wszystkich”</em> — to przekonanie przyświecało węgierskiemu kompozytorowi i pedagogowi <strong>Zoltánowi Kodályowi</strong> (1882–1967). Jego metoda nie zaczyna od instrumentu ani od suchych reguł teorii, lecz od instrumentu, który każdy ma zawsze przy sobie: od <strong>ludzkiego głosu</strong>. Najpierw śpiewaj i słuchaj, dopiero potem nazywaj i czytaj — tak rozwija się <strong>słyszenie wewnętrzne</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Eksperyment słuchowy: od zawołania So–Mi do całej skali</h3>
          <p>
            Kodály nie zaczyna od wszystkich dwunastu półtonów. Punktem wyjścia jest najbardziej naturalny interwał w piosenkach dziecięcych na całym świecie: opadająca tercja mała <strong>So–Mi</strong> (w ćwiczeniach Lauschera nazywana też <strong>Sol–Mi</strong>) — jak w zawołaniu <em>„ku-ku!”</em>. Potem dochodzi <strong>La</strong>, następnie <strong>Do</strong> i <strong>Re</strong> — i powstaje bezpółtonowa <strong>skala pentatoniczna</strong>. Dopiero gdy tych pięć dźwięków brzmi swobodnie, dołączają <strong>Fa</strong> i <strong>Ti</strong> ze swoim półtonowym ciążeniem.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (tercja mała)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonika (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Z Fa i Ti (skala durowa)</button>
          </div>
          <p>
            Zanuć najpierw cicho <strong>So–Mi</strong>. Potem posłuchaj, jak otwarcie i spokojnie brzmi pentatonika — i jak w czwartym przykładzie <strong>Fa</strong> i <strong>Ti</strong> nagle wprowadzają wyraźne napięcie dążące do Mi i Do.
          </p>
        </div>

        <h3>Cztery narzędzia, które się wzmacniają</h3>
        <p>
          Kodály nie wymyślił każdego elementu swojej metody od zera. Wraz z węgierskimi nauczycielami i współpracownikami zebrał sprawdzone pomysły z całej Europy i połączył je w spójną drogę od pierwszych piosenek do biegłego czytania nut głosem.
        </p>

        <h3>1. Solmizacja relatywna (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Sięgając do <em>Guidona z Arezzo</em> i angielskiej metody <em>Tonic Sol-fa</em> (Sarah Glover i John Curwen), solmizacja relatywna zawsze umieszcza <strong>Do</strong> na prymie (tonice) tonacji durowej — niezależnie od tego, czy utwór jest w C-dur, F-dur czy Es-dur. Twoje ucho uczy się <strong>roli</strong> każdego dźwięku w tonacji zamiast oderwanych nazw literowych.
        </p>
        <div class="article-highlight-box">
          <h4>Porównanie słuchowe: inna tonacja, te same sylaby</h4>
          <p>
            Oba przykłady grają dokładnie ten sam motyw <strong>Do–Mi–So–La–So–Mi–Do</strong> — najpierw z C jako Do, potem z F jako Do. Skup się na odczuciu poszczególnych stopni skali, a nie na nazwach literowych dźwięków:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motyw w C-dur (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motyw w F-dur (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>A jak to działa w tonacjach molowych?</strong> W węgierskiej tradycji Kodálya równoległy moll zaczyna się od <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), dzięki czemu w paralelnych tonacjach dur i moll sylaby pozostają te same. W Lauscherze solfeż w języku polskim, angielskim i niemieckim domyślnie używa <strong>moll opartego na Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> z ♭3, ♭6, ♭7), natomiast węgierski, japoński i koreański korzystają z <strong>moll opartego na La</strong>. Oba sposoby kształcą ten sam słuch funkcyjny.
        </p>

        <h3>2. Gesty dłoni Curwena (fonogestyka)</h3>
        <p>
          Opracowane przez Johna Curwena w XIX wieku i spopularyzowane na świecie przez nauczanie Kodálya gesty dłoni łączą każdą sylabę z wyraźnym kształtem dłoni na odpowiedniej wysokości przed ciałem. Możesz dosłownie zobaczyć i poczuć napięcie melodyczne: przy <strong>Fa</strong> kciuk wskazuje w dół ku Mi, natomiast przy <strong>Ti</strong> palec wskazujący celuje w górę ku wysokiemu Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Zamknięta pięść na wysokości pasa — spokojna kotwica</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Płaska dłoń uniesiona ukośnie — łagodne wzniesienie</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Pozioma płaska dłoń — ciepło i równowaga</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Kciuk skierowany w dół — wyraźne ciążenie ku Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Dłoń zwrócona do ciała — otwartość i blask</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Miękko zaokrąglona dłoń — łagodność i zawieszenie</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Palec wskazujący w górę — prowadzi do wysokiego Do</span>
          </div>
        </div>

        <h3>3. Sylaby rytmiczne (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Zaadaptowane z francuskiego systemu Aimé Parisa i Émile’a Chevégo sylaby rytmiczne pozwalają głośno wymawiać rytmy, zanim pojawi się liczenie ułamków. Każda wartość ma własne wyczucie w mowie — na węgierskich lekcjach ćwierćnutę mówi się <em>tá</em>, półnutę się przeciąga (<em>ta-a</em>), a pauzę odczuwa cichym <em>sz</em> lub otwarciem dłoni.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Ćwierćnuta (1 miara)</strong>
              <span>Jeden równy, spokojny krok dokładnie na pulsie.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (ćwierćnuta)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Dwie ósemki (2 na miarę)</strong>
              <span>Dwie równe, sprężyste sylaby mieszczące się w jednej mierze.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (ósemki)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Cztery szesnastki (4 na miarę)</strong>
              <span>Cztery szybkie, równe sylaby w czasie jednego uderzenia pulsu.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (szesnastki)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Połączony wzór: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Wypowiedz sylaby głośno dwa razy na tle równego pulsu.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Odtwórz wzór</button>
          </div>
        </div>

        <h3>4. Najpierw doświadczenie, potem zapis</h3>
        <p>
          W sercu pedagogiki Kodálya leży trzyetapowa kolejność:
        </p>
        <ul class="article-steps-list">
          <li><strong>Przygotowanie:</strong> Śpiewasz, klaszczesz i słyszysz nowy element muzyczny w prostych piosenkach, zanim jeszcze go nazwiesz.</li>
          <li><strong>Uświadomienie:</strong> Gdy twoje ucho zna już brzmienie, dostaje ono swoją nazwę, gest dłoni i zapis graficzny.</li>
          <li><strong>Ćwiczenie i utrwalanie:</strong> Rozpoznajesz, czytasz i śpiewasz ten zwrot w nowych melodiach — często zaczynając od <strong>zapisu laskowego</strong> (same laski rytmiczne z pierwszymi literami sylab <code>d r m s l</code> pod spodem) jako pomostu do pełnej pięciolinii.</li>
        </ul>

        <h3>Pieśni ludowe i cel: słyszenie wewnętrzne</h3>
        <p>
          Wspólnie z <strong>Bélą Bartókiem</strong> Kodály zebrał tysiące pieśni ludowych. Wierzył, że proste melodie ukształtowane przez pokolenia tworzą muzyczny „język ojczysty” — najbardziej naturalny fundament dla śpiewu chóralnego, muzyki artystycznej i harmonii. Jego dwugłosowe ćwiczenia wokalne a cappella rozwijają też czystą, uważną intonację bez podpierania się fortepianem.
        </p>
        <p>
          Każdy krok służy jednemu celowi: <strong>słyszeniu wewnętrznemu</strong> (audiacji). Patrzysz na zapisaną frazę i słyszysz ją w myślach — a gdy słyszysz muzykę, jej stopnie i rytmy od razu nabierają kształtu.
        </p>

        <h3>Jak wykorzystać metodę Kodálya w Lauscherze</h3>
        <ul class="article-steps-list">
          <li><strong>Solfeż i Trafiaj stopnie:</strong> Zanuć najpierw cicho dźwięk na jego sylabie, zanim dotkniesz odpowiedzi.</li>
          <li><strong>Koło Rytmiczne z sylabami Kodálya:</strong> Otwórz dział <strong>Rytm i metrum</strong>, przełącz <strong>Koło Rytmiczne</strong> na tryb <strong>Kodály</strong> i wymawiaj <em>Ta</em>, <em>Ti-ti</em> oraz wszystkie dziewięć figur równo z pulsem.</li>
          <li><strong>Śpiewaj krótkie zwroty w całości:</strong> W ćwiczeniach melodycznych i rytmicznych obejmij krótką frazę jako całość — zaśpiewaj lub wyklaszcz ją w myślach, zanim wpiszesz nuty.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Przejdź do materiału referencyjnego Solfeż i stopnie →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Przejdź do Koła Rytmicznego (sylaby Kodálya) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_PL = {"2,1":"<strong>Oktawa (2 : 1):</strong> Na 2 długie zielone fale dźwięku bazowego przypada dokładnie <strong>4 o połowę krótsze fale pomarańczowe</strong>. Na 3. ścieżce kształt fali powtarza się identycznie na każdej przerywanej linii — dlatego oba tony brzmią niemal jak jeden.","3,2":"<strong>Kwinta czysta (3 : 2):</strong> Gdy dźwięk bazowy robi 2 długie zielone fale, górny zatacza dokładnie <strong>3 fale pomarańczowe</strong>. Co dwa cykle spotykają się idealnie — brzmienie jest stabilne, otwarte i pełne mocy.","4,3":"<strong>Kwarta czysta (4 : 3):</strong> 3 zielone fale schodzą się dokładnie z 4 pomarańczowymi, po czym cały wzór startuje od nowa równo w rytmie.","5,4":"<strong>Tercja wielka (5 : 4):</strong> 4 zielone cykle na 5 pomarańczowych. Na 3. ścieżce fala tworzy miękką, gładką linię — to ciepło akordów durowych.","6,5":"<strong>Tercja mała (6 : 5):</strong> 5 zielonych fal wobec 6 pomarańczowych: nieco ciaśniejsze nakładanie niż w tercji wielkiej, co daje trybowi molowemu jego emocjonalny charakter.","5,3":"<strong>Seksta wielka (5 : 3):</strong> Stosunek 1,67 : 1 — przewrót tercji małej. Szeroka, śpiewna i przyjemnie zrównoważona.","45,32":"<strong>Tryton (45 : 32):</strong> Pomarańczowe szczyty prawie nigdzie nie pasują do zielonej siatki — spójrz na 3. ścieżkę: robi się poszarpana i pełna napięcia!","16,15":"<strong>Sekunda mała (16 : 15):</strong> Obie fale mają niemal identyczne tempo, ale powoli rozjeżdżają się względem siebie — tworząc grube i chude „brzuchy” na 3. ścieżce (dudnienie)."};
const PHYSICS_OVERTONES_PL = [{"num":1,"note":"C","ratio":"1× · Podstawa","freq":65.41,"special":false},{"num":2,"note":"c","ratio":"2× · Oktawa","freq":130.82,"special":false},{"num":3,"note":"g","ratio":"3× · Kwinta","freq":196.23,"special":false},{"num":4,"note":"c¹","ratio":"4× · 2. oktawa","freq":261.64,"special":false},{"num":5,"note":"e¹","ratio":"5× · Tercja w.","freq":327.05,"special":false},{"num":6,"note":"g¹","ratio":"6× · Kwinta","freq":392.46,"special":false},{"num":7,"note":"~b¹*","ratio":"7× · Nat. 7","freq":457.87,"special":true},{"num":8,"note":"c²","ratio":"8× · 3. oktawa","freq":523.28,"special":false},{"num":9,"note":"d²","ratio":"9× · Sek. w.","freq":588.69,"special":false},{"num":10,"note":"e²","ratio":"10× · Tercja w.","freq":654.1,"special":false},{"num":11,"note":"~f²/fis²*","ratio":"11× · Alpej. F","freq":719.51,"special":true},{"num":12,"note":"g²","ratio":"12× · Kwinta","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_PL = {"cadence":{"tagClass":"tag-sage","tag":"Instrukcja • Kadencje","title":"Jak działają ćwiczenia z kadencji","lead":"Zamiast zgadywać pojedyncze akordy w próżni, słyszysz pełny czterotaktowy przebieg ustanawiający tonację — w <strong>dur</strong> i w <strong>moll</strong> — i rozpoznajesz funkcję pod znakiem zapytania. Ćwiczysz też rodzaje kadencji, modulacje, progresje jazzowe i dyktanda.","sections":"\n      <h3>Szukanie brakującego akordu (dur i moll)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Dur • Cel: Takt 4</h5>\n          <p>Takty 1–3 są odkryte i osadzają tonację durową. Posłuchaj czterech taktów i wskaż brakującą funkcję w <strong>4. takcie</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Dur • Losowy takt (1–4)</h5>\n          <p>Znak zapytania ląduje w dowolnym takcie 1–4. Nawet gdy zakryty jest 1. takt, widoczna Tonika (<strong>I</strong>) utrzymuje punkt odniesienia.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Moll • Cel: Takt 4</h5>\n          <p>Takie same zadania w tonacjach molowych (np. <code>i–iv–V</code>): wysłuchaj trzech taktów kontekstu i wskaż akord dla <strong>4. taktu</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Moll • Losowy takt (1–4)</h5>\n          <p>Szukany takt zmienia położenie w obrębie 1–4; co najmniej jedna widoczna Tonika molowa (<strong>i</strong>) zawsze orientuje słuch.</p>\n        </div>\n      </div>\n\n      <h3>Poziomy trudności (dur i moll)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1 — Podstawy (I–V / i–V):</strong> Cztery filary: w dur <code>I, IV, V, vi</code>, w moll <code>i, iv, V, VI</code>.</li>\n        <li><strong>Poziom 2 — Diatonika (ii–vi / ii°–VII):</strong> Kolejne akordy tonacji (w dur także <code>ii</code> i <code>iii</code>; w moll <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Poziom 3 — Rozszerzony (V/V / N6):</strong> Dochodzą <code>V7</code>, dominanta wtrącona <code>V/V</code> oraz w moll akord neapolitański <code>N6</code>.</li>\n        <li><strong>Poziom 4 — Jazz i tryton (♭II7 / iiø7):</strong> Pełny zakres aż po substytut trytonowy <code>♭II7</code> oraz molowe <code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Poziom 5 — Przewroty (I⁶, I⁶₄–V, V⁶₅ …):</strong> rozpoznaj akord <em>i</em> jego przewrót: akordy sekstowe (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), kwintsekstowe (<code>ii⁶₅</code>, <code>V⁶₅</code>) i kwartsekstakord kadencyjny <code>I⁶₄</code> przed dominantą – czterogłosowo z prowadzoną linią basu (moll: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Rozpoznawanie kadencji</h3>\n      <p>Tutaj takty 3 i 4 są zakryte. Ustalasz, <strong>jak kończy się fraza</strong>. <strong>Kadencja doskonała</strong> (<code>V → I</code>, na miejscu), <strong>półkadencja</strong> (<code>… → V</code>, otwarta), <strong>kadencja zwodnicza</strong> (<code>V → vi</code> lub <code>V → VI</code>, niespodzianka) i <strong>kadencja plagalna</strong> (<code>IV → I</code> lub <code>iv → i</code>, jak „Amen”). Poziom 1 zaczyna się od doskonałej i półkadencji, poziom 4 łączy wszystkie cztery z przewrotami i kwartsekstakordem kadencyjnym. W moll zawsze brzmi dominanta durowa z dźwiękiem prowadzącym.</p>\n\n      <h3>Rozpoznaj modulację</h3>\n      <p>Cztery akordy ustalają tonację początkową, a kolejne cztery prowadzą do nowej. Z C-dur dominanta prowadzi do G-dur, subdominanta do F-dur, a tonacja równoległa to a-moll. Z a-moll celami są e-moll, d-moll i C-dur. Ostatnie dwa akordy potwierdzają nową tonikę.</p>\n\n      <h3>Inne ćwiczenia</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kadencje i akordy:</strong> Słyszysz tonikę, a potem kadencję. Najpierw wybierz rodzaj kadencji, potem akordy.</li>\n        <li><strong>Który akord pasuje?</strong> Posłuchaj krótkiej melodii i wybierz akord do każdego taktu. „Odtwórz” gra też twoje akordy. Często pasuje kilka, a po sprawdzeniu możesz posłuchać innego akompaniamentu.</li>\n        <li><strong>Progresje jazzowe:</strong> Posłuchaj toniki, a potem progresji. Uzupełnij brakujące akordy, od <code>ii–V–I</code> po substytucję trytonową.</li>\n        <li><strong>Dyktando pochodów akordów:</strong> Zapisuj czterogłosowe pochody akordów. Na początku wystarczą symbole, później dochodzą przewrót, bas i głos górny.</li>\n      </ul>\n\n      <h3>Stopnie czy funkcje?</h3>\n      <p>Nad listą poziomów (albo w ustawieniach w punkcie „Oznaczenia akordów”) przełączasz między cyframi rzymskimi (<code>I – IV – V</code>) a symbolami funkcji (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, w moll <code>t – s – D</code>). Liczba w indeksie dolnym oznacza bas (<code>T₃</code> = tercja w basie). Twoje postępy pozostają bez zmian.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sterowanie, Tryb słuchania i Egzamin</h4>\n        <p>U góry zmienisz <strong>Tonację</strong> i <strong>Tempo (BPM)</strong>. Poniżej przyciski <strong>Tonika (I)</strong> / <strong>Tonika (i)</strong> oraz <strong>Powtórz akord</strong> dają bezpośrednie oparcie; <strong>Pętla</strong> zapętla odsłuch, a <strong>Tylko słuchaj</strong> prowadzi serię z automatycznym odkryciem odpowiedzi. Po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba akordy, a <strong>Posłuchaj basu</strong> gra sam bas. W <strong>Egzaminie kategorii</strong> masz jedną próbę na pytanie.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Instrukcja • Interwały","title":"Jak działają ćwiczenia z interwałów","lead":"Trenuj rozpoznawanie czystych dwudźwięków — melodycznych w górę, w dół, harmonicznych oraz nad utrzymywaną plamą smyczków. Zadania melodyczne zaczynają się najpierw zawsze od C, a z odrobiną wprawy dźwięk startowy się zmienia. Z plamą zmienia się w każdym zadaniu, zawsze w wygodnym rejestrze średnim. (Akordy i przewroty mają osobny dział <strong>Akordy</strong>!)","sections":"\n      <h3>Słuchanie interwałów</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Interwały melodyczne (w górę)</h5>\n          <p>Dwa dźwięki grają kolejno w górę: w 1. takcie brzmi dźwięk wyjściowy (<code>F3–E4</code>), w 2. rozpoznajesz skok do góry.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Interwały melodyczne (w dół)</h5>\n          <p>Dwa dźwięki opadają kolejno w dół: start z górnej nuty (<code>Fis4–F5</code>) — klasyczny test uważnego ucha! Odległość liczymy od górnego dźwięku. Dur i moll oznaczają tu wielkość interwałów, a nie tonację: wielką tercję poniżej C leży As.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Interwały harmoniczne</h5>\n          <p>Oba dźwięki brzmią jednocześnie. Słuchaj czystości stopienia lub tarcia — po odpowiedzi widzisz oba dźwięki (np. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Interwały nad plamą dźwięku podstawowego (Smyczki ➔ Fortepian)</h5>\n          <p>Ciepła <strong>płaszczyzna smyczkowa</strong> podtrzymuje prymę jako tło. Po krótkiej pauzie <strong>fortepian</strong> gra szukany dźwięk nad nią — a suwaki <strong>Tło prymy</strong> (domyślnie 50%) oraz <strong>Interwał</strong> pozwalają dopasować proporcje głośności.</p>\n        </div>\n      </div>\n\n      <h3>Inne ćwiczenia</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonacja:</strong> Nad trzymanym dźwiękiem brzmi drugi. Jest za nisko, czysto czy za wysoko?</li>\n        <li><strong>Czytanie interwałów:</strong> Na pięciolinii widać dwie nuty. Wybierz pasujący interwał.</li>\n        <li><strong>Trafiaj interwały:</strong> Brzmi dźwięk wyjściowy, a Ty śpiewasz podany interwał. Lauscher słucha przez mikrofon.</li>\n        <li><strong>Graj interwały:</strong> Zagraj podany interwał na swojej klawiaturze lub na klawiaturze ekranowej.</li>\n      </ul>\n\n      <h3>Poziomy: Dur, Moll, Zakres, Chromatyka i Tryb własny</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Początkujący (Poziom 1 w dur / Moll 1):</strong> Cztery punkty oparcia trójdźwięku: pryma czysta (<code>P1</code>), tercja wielka (<code>G3/M3</code> w dur) lub tercja mała (<code>k3/m3</code> w moll), kwinta czysta (<code>P5</code>) i oktawa (<code>P8</code>).</li>\n        <li><strong>Dolna połowa 1–4 (Poziom 2 w dur / Moll 2):</strong> Dolny tetrachord (4 interwały): pryma (<code>P1</code>), sekunda wielka (<code>G2/M2</code>), tercja wielka lub mała (<code>G3/M3</code> / <code>k3/m3</code>) i kwarta czysta (<code>P4</code>).</li>\n        <li><strong>Górna połowa 5–8 (Poziom 3 w dur / Moll 3):</strong> Górny tetrachord (4 interwały): kwinta czysta (<code>P5</code>), seksta wielka lub mała (<code>G6/M6</code> / <code>k6/m6</code>), septyma wielka lub mała (<code>G7/M7</code> / <code>k7/m7</code>) i oktawa (<code>P8</code>).</li>\n        <li><strong>Wszystkie interwały 1–8 (Poziom 4 w dur / Moll 4):</strong> Wszystkie 8 interwałów diatonicznych od prymy do oktawy w dur lub w moll naturalnym.</li>\n        <li><strong>Według zakresu:</strong> Stałe zestawy bez prymy, jak na wielu egzaminach: najpierw do kwinty, potem do oktawy, na końcu z trytonem.</li>\n        <li><strong>Poziom 5 — Chromatyka:</strong> Wszystkie 15 interwałów aż po nonę wielką (<code>G9/M9</code>), wraz z interwałami małymi i trytonem (<code>TT</code>).</li>\n        <li><strong>Dowolna tonacja i tryby (Własny trening interwałów):</strong> Wybierz stały <strong>Dźwięk podstawowy</strong> (<code>C</code> do <code>H</code>) lub <strong>Losowy</strong>, dowolną <strong>Gamę lub tryb kościelny</strong> (<em>Dur/Jońska</em>, <em>Moll naturalny/harmoniczny/melodyczny</em>, <em>Dorycka</em>, <em>Frygijska</em>, <em>Lidyjska</em>, <em>Miksolidyjska</em>, <em>Lokrycka</em>, <em>Chromatyczna</em>), <strong>Zakres</strong> (<em>Początkujący</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) albo włączaj pojedyncze interwały — na stronie wyboru oraz bezpośrednio w ćwiczeniu przez plakietkę u góry po prawej.</li>\n      </ul>\n\n      <h3>Jak czytać skróty interwałów</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Litera = rodzaj (czysta, wielka, mała), cyfra = stopień (<code>1</code>–<code>9</code>):</strong> Cyfra liczy stopnie skali od dolnej nuty (<code>1</code> = pryma, <code>2</code> = sekunda, <code>3</code> = tercja … aż do <code>9</code> = nona), a litera określa dokładną rozpiętość w półtonach.</li>\n        <li><strong><code>P</code> = Czysty (<em>Perfect</em>):</strong> Dotyczy prymy (<code>P1</code>), kwarty (<code>P4</code>), kwinty (<code>P5</code>) i oktawy (<code>P8</code>). Nie dzielą się na wielkie i małe — brzmią krystalicznie i otwarcie.</li>\n        <li><strong><code>G</code> i <code>k</code> (Niemieckie) lub <code>M</code> i <code>m</code> (Międzynarodowe):</strong> Dotyczyć mogą sekund (<code>2</code>), tercji (<code>3</code>), sekst (<code>6</code>), septym (<code>7</code>) i non (<code>9</code>):<br>\n          – <strong>Wielka litera <code>G</code></strong> (<em>Groß</em>, międz. <strong><code>M</code></strong> = <em>Major</em>) oznacza wariant <strong>wielki</strong> (szerszy, jaśniejszy, np. <code>G3</code> / <code>M3</code> = tercja wielka, 4 półtony).<br>\n          – <strong>Mała litera <code>k</code></strong> (<em>klein</em>, międz. <strong><code>m</code></strong> = <em>minor</em>) jest o <strong>1 półton węższa</strong>, cieplejsza lub ostrzejsza (np. <code>k3</code> / <code>m3</code> = tercja mała, 3 półtony). Zwracaj uwagę na wielkość liter <code>m</code> vs. <code>M</code>!</li>\n        <li><strong><code>TT</code> = Tryton:</strong> Elektryczny środek oktawy o rozpiętości 6 półtonów między <code>P4</code> i <code>P5</code>.</li>\n      </ul>\n      <p><em>Zmiana symboli:</em> Możesz w dowolnej chwili przełączać między <strong>Niemieckimi (P / G / k)</strong> a <strong>Międzynarodowymi (P / M / m)</strong> w menu <strong>Ustawienia → Język i notacja → Zapis muzyczny → Symbole interwałów</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Śpiewanie, porównywanie i Egzamin</h4>\n        <p>Przycisk <strong>Śpiewaj</strong> u góry (z opcjonalną pauzą na nucenie) pomaga poczuć odległość głosem. Poniżej <strong>Dźwięk wyjściowy</strong> odtwarza nutę startową; po pomyłce <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba interwały od tej samej nuty i w tym samym kierunku. Przycisk <strong>Pętla</strong> zapętla odsłuch (<strong>Autonastępne</strong> znajdziesz w Ustawieniach), <strong>Tylko słuchaj</strong> prowadzi pasywny odsłuch, a <strong>Egzamin kategorii</strong> sprawdza dur, moll, oba razem, chromatykę, interwały według zakresu lub Twoją własną tonację.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Instrukcja • Akordy","title":"Jak działają ćwiczenia z akordów","lead":"Naucz się błyskawicznie rozpoznawać budowę akordów zarówno rozłożonych (arpeggia w górę i w dół), jak i granych jednocześnie — a także wyławiać ze słuchu, który dźwięk leży najniżej w basie.","sections":"\n      <h3>Ćwiczenia</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Arpeggia akordów (w górę ↗)</h5>\n          <p>Dźwięki akordu grają po kolei od dołu w górę, aby wyraźnie usłyszeć każdą tercję, kwintę i septymę — po trafieniu akord wybrzmiewa jako całość.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Arpeggia akordów (w dół ↘)</h5>\n          <p>Akord rozwija się od najwyższej nuty w dół. Świetnie przełamuje nawyk słuchania tylko od podstawy — po rozwiązaniu słyszysz pełne współbrzmienie.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akordy (jednoczesne)</h5>\n          <p>Od 3 do 5 dźwięków rozbrzmiewa jednym barwnym akordem. Poczuj całościowy nastrój — po odkryciu karta rozpisuje i gra arpeggio w górę (np. <code>C4 · E4 · G4 · H4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Przewroty akordów</h5>\n          <p>Wskaż składnik w basie: <code>Bas: 1</code> (postać zasadnicza), <code>Bas: 3</code> (1. przewrót), <code>Bas: 5</code> (2. przewrót) lub <code>Bas: 7</code> (3. przewrót). Nuta basowa pozostaje w środku rejestru, by ćwiczyć układ interwałów, nie wysokość absolutną.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Rodzaj akordu + przewrót</h5>\n          <p>Określ obie rzeczy naraz: stuknij rodzaj akordu i przewrót w dowolnej kolejności – odpowiedź jest sprawdzana, gdy oba są wybrane. Niemożliwe pary, jak trójdźwięk w 3. przewrocie, są zablokowane; po błędzie poprawna część pozostaje zaznaczona.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Voicingi jazzowe</h5>\n          <p>Wsłuchaj się w tercję, septymę i dźwięki dodane w różnych układach i rozpoznaj rodzaj akordu.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Chwytaj akordy</h5>\n          <p>Zagraj podany akord na swojej klawiaturze lub na klawiaturze ekranowej, później także z przewrotami i akordami septymowymi.</p>\n        </div>\n      </div>\n\n      <h3>Trudność typów akordów</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom wstępny — Dur czy moll:</strong> Tylko te dwie barwy, jasna lub miękka. Idealny, zanim dojdą akordy zmniejszone i zwiększone.</li>\n        <li><strong>Poziom 1 — Podstawowe trójdźwięki:</strong> Cztery fundamenty: durowy (<code>maj</code>), molowy (<code>m</code>), zmniejszony (<code>dim</code>) i zwiększony (<code>aug</code>).</li>\n        <li><strong>Poziom 2 — Septymowe i Sus:</strong> Dochodzą zawieszony <code>sus4</code>, dominanta septymowa (<code>7</code>), wielki durowy (<code>maj7</code>) i mały molowy (<code>m7</code>).</li>\n        <li><strong>Poziom 3 — Rozszerzone czterodźwięki:</strong> Dochodzą <code>sus2</code>, półzmniejszony (<code>m7♭5</code>), zmniejszony (<code>°7</code>) oraz molowo-wielki (<code>m(maj7)</code>).</li>\n        <li><strong>Poziom 4 — Jazz i napięcia:</strong> Wszystkie 15 barw akordowych wraz z bogatymi <code>maj9</code>, <code>7♭9</code> i <code>7♯9</code>.</li>\n        <li><strong>Poziom 5 – Egzaminacyjnie, czterogłosowo:</strong> dur, moll, zwiększony, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> oraz dur i moll z sekstą dodaną (<code>6</code>, <code>m6</code>) – w postaci zasadniczej, czterogłosowo w układzie skupionym między g a c³.</li>\n      </ul>\n\n      <h3>Trudność przewrotów</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1 — Trójdźwięki durowe (3):</strong> Postać zasadnicza (<code>Bas: 1</code>), 1. przewrót (<code>Bas: 3</code>) i 2. przewrót (<code>Bas: 5</code>).</li>\n        <li><strong>Poziom 2 — Dur i Moll (3):</strong> Wszystkie trzy układy w trybie mieszanym dla jasnych akordów dur i ciepłych moll.</li>\n        <li><strong>Poziom 3 — Czterodźwięki (4):</strong> Akordy septymowe (<code>7</code>, <code>maj7</code>, <code>m7</code>) dodające 3. przewrót z septymą w basie (<code>Bas: 7</code>).</li>\n        <li><strong>Poziom 4 – Dur, moll i zmniejszony (3):</strong> teraz także trójdźwięk zmniejszony. Zwiększony jest celowo pominięty: jego przewroty brzmią jak inne trójdźwięki zwiększone w postaci zasadniczej.</li>\n        <li><strong>Poziom 5 – Czterogłosowo, układ skupiony:</strong> bas i trzy górne głosy w obrębie oktawy; podwojony jest dźwięk basu.</li>\n        <li><strong>Poziom 6 – Czterogłosowo, układ rozległy:</strong> górne głosy rozłożone na więcej niż oktawę – jak w zapisie chóralnym.</li>\n      </ul>\n\n      <h3>Trudność rodzaju akordu + przewrotu</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1 – Trójdźwięki:</strong> dur, moll i zmniejszony w postaci zasadniczej, w 1. lub 2. przewrocie.</li>\n        <li><strong>Poziom 2 – Trójdźwięki czterogłosowo:</strong> te same akordy w układzie skupionym i rozległym.</li>\n        <li><strong>Poziom 3 – Akordy septymowe:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> i <code>ø7</code> wraz z 3. przewrotem.</li>\n        <li><strong>Poziom 4 – Trójdźwięki i czterodźwięki:</strong> wszystkie siedem rodzajów akordów wymieszanych, w układzie skupionym i rozległym.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Wskazówki praktyczne</h4>\n        <p>Przycisk <strong>Dźwięk podstawowy</strong> zawsze podaje prymę akordu; po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba akordy na tej samej podstawie, a w przewrotach <strong>Posłuchaj basu</strong> dodatkowo izoluje najniższy głos. Dostępne są też <strong>Pętla</strong>, <strong>Tylko słuchaj</strong> oraz <strong>Egzamin kategorii</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Instrukcja • Melodie","title":"Jak działa trening melodyczny","lead":"Połącz słyszenie stopni w tonacji z pulsem rytmicznym prosto na pięciolinii: po krótkiej kadencji i takcie odliczania słyszysz frazę i rozwiązujesz ją nuta po nucie. Inne ćwiczenia uczą porównywać, śledzić pojedyncze głosy i śpiewać.","sections":"\n      <h3>Melodie ze słuchu</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadencja, odliczanie i prawdziwa pięciolinia:</strong> Progresja (<code>I – vi – IV – V</code> w dur, <code>i – VI – iv – V</code> w moll) osadza tonację, po czym następuje 1 takt odliczania i krótka fraza zapisana na pięciolinii.</li>\n        <li><strong>2. Style melodii do wyboru:</strong> Na stronie kategorii wybierz <strong>Melodia rytmiczna</strong> (wartości nut są już widoczne na pięciolinii, skupiasz się na wysokości), <strong>Dyktando kombi</strong> (określasz wysokość na klawiaturze <em>i</em> długość <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> poniżej w dowolnej kolejności) albo <strong>Równomiernie (Baza)</strong> (równe półnuty na lekki start).</li>\n        <li><strong>3. Odkrywanie krok po kroku:</strong> Po odgadnięciu nuty jej nazwa (<code>Do–Ti</code> lub cyfra stopnia <code>1–7</code>) pojawia się pod pięciolinią, a uwaga przechodzi dalej.</li>\n        <li><strong>4. Odsłuch i dotykanie nut na pięciolinii:</strong> Klikaj <strong>▶ Odtwórz</strong>, aby powtórzyć całą frazę bez utraty postępu. <strong>Powtórz dźwięk</strong> (lub dotknięcie odgadniętej albo aktywnej nuty bezpośrednio na pięciolinii) odtwarza ten jeden dźwięk z krótkim pulsem odniesienia.</li>\n      </ul>\n\n      <h3>Poziomy, tonacje i sterowanie</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1 — Do–Fa:</strong> Krótkie frazy w dolnym tetrachordzie (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Poziom 2 — Sol–Do:</strong> Krótkie frazy w górnym rejestrze (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Poziom 3 — Cała gama:</strong> Wszystkie siedem stopni (od <code>Do</code> do <code>Do</code>).</li>\n        <li><strong>Poziom 4 — Molowa harmoniczna:</strong> Gama molowa z podwyższonym VII stopniem jako dźwiękiem prowadzącym (<code>Ti</code>).</li>\n        <li><strong>Poziomy 5 i 6 — Długie frazy:</strong> Więcej nut i skoki po trójdźwięku, najpierw w dur, potem w moll harmonicznym.</li>\n        <li><strong>Tonacja i zakres:</strong> Nad listą poziomów wybierasz <strong>C-dur / c-moll</strong> lub <strong>Losowe tonacje</strong> oraz <strong>1 oktawa</strong> lub <strong>Wiele oktaw</strong>. Postęp liczy się osobno dla każdej kombinacji. „Ćwiczone też” pokazuje przy każdym poziomie inne kombinacje, które już znasz.</li>\n        <li><strong>Pomoce:</strong> U góry ustawisz <strong>Tonację</strong>, <strong>Puls: Wł./Wył.</strong> i <strong>Tempo (BPM)</strong>; u dołu czekają <strong>Tonika (Do)</strong>, <strong>Autonastępne</strong> (po lewej), <strong>Tylko słuchaj</strong> oraz <strong>Egzamin kategorii</strong>.</li>\n      </ul>\n\n      <h3>Porównywanie fraz i cechy muzyczne</h3>\n      <p><strong>Znajdź zmianę:</strong> Porównaj A z B. Na poziomie 3 każdy takt ma dwa uderzenia. Na poziomie 5 słyszysz jedną wersję. Licz od lewej, aby znaleźć błędną nutę w zapisie.</p>\n      <p><strong>Cechy muzyczne:</strong> Czy głośność rośnie, czy maleje? Przerwy między dźwiękami wskazują artykulację, a odstępy między ich początkami wskazują tempo. Tercja nad ostatnim dźwiękiem pomaga rozróżnić dur i moll.</p>\n\n      <h3>Kilka głosów, jazz i śpiew</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Wyłap głos:</strong> Kilka głosów brzmi razem. Wybierz zapis głosu, o który pyta zadanie.</li>\n        <li><strong>Dwa pytania słuchowe:</strong> Posłuchaj frazy i odpowiedz na oba pytania, zanim sprawdzisz.</li>\n        <li><strong>Frazy jazzowe:</strong> Krótkie motywy jazzowe: rozpoznawanie, uzupełnianie i na końcu dyktando swingowe.</li>\n        <li><strong>Powtórz głos śpiewem:</strong> Posłuchaj kilku głosów, a potem zaśpiewaj ten wskazany bez akompaniamentu. Liczy się tylko kolejność dźwięków.</li>\n        <li><strong>Powtarzaj melodie:</strong> Lauscher gra krótką melodię, a Ty ją powtarzasz głosem. Mikrofon ocenia każdy dźwięk.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Instrukcja • Solfeż","title":"Jak działa solfeż funkcyjny","lead":"Solfeż relatywny (ruchome Do) wyrabia prawdziwy słuch względny w dur i moll: uczysz się rozpoznawać każdy stopień gamy (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te lub cyfry) po jego charakterystycznym ciążeniu w tonacji.","sections":"\n      <h3>Przebieg każdej rundy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadencja kontekstowa:</strong> Krótki przebieg zakotwicza tonację — <code>I – vi – IV – V</code> w dur lub <code>i – VI – iv – V</code> w moll.</li>\n        <li><strong>2. Szukany dźwięk:</strong> Po chwili ciszy wybrzmiewa jedna izolowana nuta z aktywnego zakresu.</li>\n        <li><strong>3. Wybór na klawiaturze:</strong> Oznaczenia (dur: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, moll: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> lub opcjonalnie <em>cyfry stopni</em>) mają tylko aktywne klawisze w czytelnej ramce; pozostałe są wygaszone.</li>\n        <li><strong>4. Ciche błędy i naturalne rozwiązanie:</strong> Błędny klawisz zostaje oznaczony jako błąd bez dźwięku, by nie zaburzać pamięci tonacji. Trafiony klawisz się podświetla i gra rozwiązanie do toniki (<code>Do–Fa</code> w dół, <code>Sol–Ti/Te</code> w górę).</li>\n      </ul>\n\n      <h3>Trafiaj stopnie</h3>\n      <p>Tutaj śpiewasz: po kadencji pojawia się stopień, a Ty trafiasz w niego głosem. Lauscher słucha przez mikrofon.</p>\n\n      <h3>Dur, Moll i Własna tonacja (układ poziomów)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziomy 1 i 2 – Połówki gamy (po 4 dźwięki):</strong> Łagodny start na 4 aktywnych klawiszach: najpierw dolna połowa <code>Do–Fa</code>, potem górna połowa <code>Sol–Do</code> w stałym <code>C-dur</code> lub <code>c-moll</code>.</li>\n        <li><strong>Poziomy 3 i 4 – Cała gama (1 oktawa):</strong> Wszystkie 7 stopni w <code>C-dur</code> / <code>c-moll</code> (poziom 3) albo w jednej losowej tonacji na całą sesję (poziom 4).</li>\n        <li><strong>Poziomy 5 i 6 – Wiele oktaw:</strong> Dźwięki przeskakują w niższe lub wyższe oktawy — w stałym <code>C-dur</code> / <code>c-moll</code> (poziom 5) lub w losowej stałej tonacji (poziom 6).</li>\n        <li><strong>Poziomy 7 i 8 – Modulacje:</strong> Po każdej trafnej odpowiedzi ucho przechodzi do nowej tonacji — w 1 oktawie (poziom 7) i w wielu oktawach (poziom 8).</li>\n        <li><strong>Pełna symetria Dur i Moll:</strong> Wszystkie poziomy są dostępne identycznie dla dur i moll naturalnego.</li>\n        <li><strong>Własna tonacja (Dur i Moll):</strong> Swobodnie wybierz tryb (dur/moll), jedną z 12 tonacji (lub losowo), zakres (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Cała gama</code>) oraz oktawę — przed startem albo w każdej chwili przez klikalną plakietkę u góry po prawej stronie ćwiczenia.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Pomoce, Śpiewanie, Etykiety i Egzamin</h4>\n        <p>U góry <strong>Śpiewaj</strong> (opcjonalnie z <em>Pauzą na nucenie</em>) zachęca do zaśpiewania powrotu do Do / 1, tuż obok regulacji <strong>Tempo (BPM)</strong>. Nad klawiaturą znajdziesz <strong>plakietkę tonacji</strong> (gra akord toniki dur lub moll), <strong>Tonika (Do)</strong> oraz <strong>Powtórz dźwięk</strong>. <strong>Pętla</strong> powtarza szukaną nutę co 3 sekundy, a <strong>Tylko słuchaj</strong> rozwiązuje automatycznie. Przełączaj <strong>Sylaby</strong> vs. <strong>Cyfry</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) i <strong>Autonastępne</strong> w <strong>Ustawieniach</strong> — a <strong>Egzamin kategorii</strong> sprawdza Dur, Moll, Połówki, Dur i Moll naprzemiennie oraz Własną tonację.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Instrukcja • Rytm","title":"Jak działają ćwiczenia rytmiczne","lead":"Ćwicz puls i metrum, dyktando rytmiczne, stukanie ze słuchu i z nut oraz wyczucie groove’u — na jednoliniowej pięciolinii i w wybranym tempie (BPM).","sections":"\n      <h3>Ćwiczenia w skrócie</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Rozpoznaj takt i metrum:</strong> Posłuchaj dwóch taktów perkusji (akcent na <code>1</code>) i rozróżniaj <code>4/4</code> &amp; <code>3/4</code> (Poziom 1), <code>2/4</code> &amp; <code>6/8</code> (Poziom 2) oraz metra nieparzyste <code>5/4</code> &amp; <code>7/8</code> (Poziom 3). <strong>Puls ćwierćnutowy</strong> daje czysty punkt odniesienia.</li>\n        <li><strong>Dyktando rytmiczne:</strong> Po jednym takcie odliczania słyszysz rytm na klawesach. Do poziomu 4 rozwiązujesz wzór miara po mierze: od ćwierćnut, ósemek i pauz przez offbeaty i triole po szesnastki i synkopy. Od poziomu 5 słyszysz kilka taktów i do każdego wybierasz pasujący zapis. Pomagają <strong>Metronom (1–4)</strong>, <strong>Powtórz miarę</strong> lub <strong>Powtórz takt</strong> oraz <strong>Autonastępne</strong>.</li>\n        <li><strong>Puls i echo:</strong> Stukaj w pulsie, aż zapełnią się wszystkie pola. Później rozpoznajesz też metrum albo powtarzasz dwa takty.</li>\n        <li><strong>Powtórz rytm:</strong> Lauscher odlicza i gra wzór, a Ty powtarzasz rytm na <strong>Tap-Padzie</strong> (lub <code>Spacją</code>). Pomagają <strong>Klik</strong> i <strong>Posłuchaj rytmu</strong>; na poziomie 4 (<em>Tryb ślepy</em>) klik milknie w Twojej kolejce.</li>\n        <li><strong>Wystukuj rytmy z nut:</strong> Tu nic nie jest grane wcześniej. Czytasz rytm prosto z pięciolinii i wystukujesz go z metronomem po takcie odliczania (poziom 4: <em>bez metronomu</em>).</li>\n        <li><strong>Oś czasu:</strong> Po stukaniu widzisz przy każdym uderzeniu, czy było <code>dokładnie</code>, <code>blisko</code>, <code>pominięte</code> czy <code>za dużo</code>.</li>\n        <li><strong>Groove, akcenty i mikrotiming:</strong> Poziom 1 to <em>Style groovu</em> (marsz, backbeat, synkopa, swing, 3 na 2), Poziom 2 szuka akcentu cowbella na słabych częściach (<code>1</code>–<code>4+</code>), Poziom 3 ćwiczy <em>Mikrotiming (±55 ms)</em>, a Poziom 4 <em>Pro (±28 ms)</em> (przed klikiem, w punkt lub za klikiem).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Wskazówka treningowa i Egzamin</h4>\n        <p>Rozpocznij <strong>Powtórz rytm</strong> z włączonym <strong>klikiem</strong> przy 80–95 BPM i w razie potrzeby włącz <strong>Autonastępne</strong> w lewym dolnym rogu. Gdy puls okrzepnie, zmierz się z <strong>Trybem ślepym</strong>, czytaniem <strong>z nut bez metronomu</strong>, trybem <strong>Tylko słuchaj</strong> lub <strong>Egzaminem kategorii</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Instrukcja • Produkcja i miks","title":"Jak działa trening produkcji i miksu","lead":"Trenuj słuch studyjny od podstaw aż po miks zespołu: czyste sinusoidy i EQ w szumie różowym, a także scenę stereo, Boost/Cut EQ, balans głośności, głębię pogłosu oraz kompresję na prawdziwych wielościeżkowych groovach.","sections":"\n      <h3>Ćwiczenia</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Rozpoznawaj częstotliwości (czysty ton / sinus):</strong> Słyszysz wyrównany ton sinusowy od subbasu (<code>63 Hz</code>) po pasmo powietrza (<code>12 kHz</code>) w układzie <strong>5 pasm</strong>, <strong>8 pasm oktawowych</strong> lub <strong>12 pasm</strong>. Przycisk <strong>„Ref: 1 kHz”</strong> przypomina ton odniesienia w każdej chwili.</li>\n        <li><strong>Podbicie EQ w szumie różowym:</strong> W <strong>swobodnym treningu</strong> szum różowy startuje od razu w trybie ciągłym <strong>z aktywnym podbiciem EQ</strong> (Poziom 1: Szeroki EQ <code>+10 dB / Q 1,6</code>, Poziom 2: Oktawowy <code>+8,5 dB / Q 2,6</code>, Poziom 3: Chirurgiczny <code>+7 dB / Q 4,2</code>). Płynnie przełączaj na czysty szum poprzez górną kartę <strong>Neutralny</strong> lub przycisk <strong>„Posłuchaj neutralnego”</strong>. W trybie <strong>Tylko słuchaj</strong> najpierw gra krótko <em>szum neutralny</em>, potem dłużej <em>podbicie EQ</em> i po krótkiej pauzie pojawia się pasmo.</li>\n        <li><strong>Scena stereo i Panorama:</strong> Słuchaj krótkich, wielościeżkowych aranżacji (np. <em>Soul-Funk, Pop akustyczny, Jazz-Bossa, Chamber Pop</em>) i wskaż położenie szukanego instrumentu od lewej do prawej: <strong>Poziom 1</strong> to <strong>5 stref</strong> (<code>L 100 %</code> do <code>R 100 %</code>), <strong>Poziom 2</strong> daje <strong>7 niuansów</strong>, <strong>Poziom 3</strong> oferuje <strong>płynny suwak</strong> (tolerancja <code>±15 %</code>), a <strong>Poziom 4</strong> pozwala rozmieścić <strong>3 instrumenty naraz</strong> na scenie. <strong>Pętla (Loop)</strong> włącza się automatycznie, <strong>„Test L / P”</strong> sprawdza słuchawki, a po rozwiązaniu <strong>półkolista scena</strong> oraz <strong>„Pełny miks” / „Solowy”</strong> ułatwiają porównanie.</li>\n        <li><strong>EQ w miksie zespołu (Boost i Cut):</strong> Słuchaj parametrycznych zmian EQ bezpośrednio na sumie zespołu lub pojedynczej ścieżce — od <strong>5 głównych pasm (+Boost)</strong> przez <strong>Boost i Cut</strong> oraz <strong>7 pasm</strong> po <strong>Pojedyncza ścieżka w miksie</strong> (z przełącznikiem A/B na żywo względem <strong>Neutralny</strong> i porównaniem <strong>Solowy</strong> po rozwiązaniu).</li>\n        <li><strong>Balans głośności:</strong> Oceniaj odchyłki poziomu instrumentu w <strong>5 lub 7 strefach dB</strong> albo na <strong>Poziomie 3 i 4</strong> ustaw jeden lub dwa instrumenty dokładnie na zrównoważony miks referencyjny za pomocą <strong>suwaków na żywo</strong> (tolerancja <code>±1,5 dB</code>).</li>\n        <li><strong>Głębia pogłosu i przestrzeń:</strong> Rozpoznawaj trzeci wymiar w miksie — jak blisko lub głęboko w przestrzeni stoi instrument (<strong>3 lub 4 plany głębi</strong>), rozróżniaj <strong>wielkości przestrzeni</strong> (<em>Suchy · Mały pokój · Płyta · Duża sala</em>), a na <strong>Poziomie 4</strong> rozmieść <strong>3 instrumenty</strong> od przodu do tyłu.</li>\n        <li><strong>Kompresja i dynamika:</strong> Trenuj słyszenie dynamiki bez sztuczki z głośnością (z automatycznym wyrównaniem głośności): wskaż skompresowany miks w <strong>porównaniu A/B</strong>, rozróżniaj <strong>siłę kompresji</strong>, <strong>czas ataku</strong> (<em>Szybki / miękki</em> vs. <em>Wolny / sprężysty</em>) oraz <strong>charakter dynamiki</strong> (<em>Punchy · Miękki · Pompujący</em>) — po rozwiązaniu z krzywą przejścia i miernikiem Gain Reduction na żywo.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Słuchawki, ochrona słuchu i Egzamin</h4>\n        <p>Do ćwiczenia <strong>Scena stereo i panorama</strong> najlepiej użyć zamkniętych lub otwartych <strong>słuchawek</strong> (lub dobrze ustawionych monitorów studyjnych); ćwiczenia w miksie zespołu są dodatkowo skalibrowane tak, by różnice były wyraźne także w podróży na urządzeniach mobilnych. Wbudowany limiter ochronny -14 dBFS, wyrównanie głośności wokół 2–4 kHz i miękkie przejścia chronią słuch. Po błędzie pomogą <strong>Dlaczego? (z odpowiedzią)</strong>, bezpośrednie porównanie z <strong>Neutralny</strong> oraz delikatne <strong>podbicie skupienia</strong> na szukanym instrumencie w scenie stereo. Gdy poczujesz się pewnie, sprawdź się w <strong>Egzaminie kategorii</strong> — aż po egzaminy miksu studyjnego <strong>Poziom 5 (EQ i balans)</strong> oraz <strong>Poziom 6 (Przestrzeń i dynamika)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Instrukcja • Skale i tryby","title":"Jak działa trening skal i trybów","lead":"Zapomnij o mechanicznym wkuwaniu schematów: usłysz każdą skalę modalną po jej żywej barwie — od jednego wspólnego dźwięku bazowego lub w transpozycjach, z opcją stałej smyczkowej plamy podstawy.","sections":"\n      <h3>Ćwiczenia w skrócie</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Rozpoznaj tryb / skalę:</strong> Najpierw brzmi neutralna <strong>Kwinta oparcia</strong> (bez tercji), a po niej 8-nutowa skala w górę: Poziom 1 to 4 podstawowe barwy (<code>Joński, Eolski, Dorycki, Miksolidyjski</code>), Poziom 2 obejmuje wszystkie 7 w <code>C</code>, a Poziom 3 zmienia dźwięki bazowe.</li>\n        <li><strong>Dźwięk charakterystyczny i barwa:</strong> Po kwincie oparcia krótki motyw akcentuje stopień tworzący charakter trybu (<code>♯4</code> lidyjski, <code>♭7</code> miksolidyjski, <code>♮6</code> dorycki, <code>♭2</code> frygijski lub dźwięk prowadzący <code>♮7</code> w <strong>Mol harmoniczny</strong>) — w podziale na tryby durowe (Poziom 1), molowe (Poziom 2) oraz Wszystkie + Mol harmoniczny od różnych podstaw (Poziom 3).</li>\n        <li><strong>Kadencje i progresje modalne:</strong> Krótkie następstwa akordów (<code>i – IV</code> dorycka, <code>I – ♭VII</code> miksolidyjska, <code>I – II</code> lidyjska, <code>i – ♭II</code> frygijska): najpierw 4 standardy w <code>C</code> (Poziom 1), potem wszystkie 6 transponowanych progresji (Poziom 2).</li>\n        <li><strong>Graj gamy i skale:</strong> Zagraj podaną gamę krok po kroku w górę, na swojej klawiaturze lub na klawiaturze ekranowej. Po dur i moll przychodzą skale modalne, potem moll harmoniczna i melodyczna oraz pentatonika.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Plama podstawy, Kwinta oparcia i porównywanie</h4>\n        <p>Na początku porównuj tryby od <strong>tej samej podstawy</strong> (np. <strong>C joński</strong> vs <strong>C miksolidyjski</strong>). Przycisk <strong>„Plama podstawy: wł./wył.”</strong> podkłada ciągły smyczkowy burdon pod każde zadanie; kliknięcie <strong>„Kwinty oparcia”</strong> (lub lewej karty) przywołuje neutralną ramę, a po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba tryby na tym samym dźwięku. Dostępne są też <strong>Pętla</strong>, <strong>Tylko słuchaj</strong> i <strong>Egzamin kategorii</strong>.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Instrukcja • Rozgrzewka głosowa","title":"Jak przebiega prowadzona rozgrzewka głosowa","lead":"Stworzona z myślą o próbach chóralnych, lekcjach śpiewu i ćwiczeniu w domu: wybierz jedną z 5 skal głosu (SATB) i uruchom jeden z 5 programów — ze sferą oddechu, żywą klawiaturą i kontrolą półtonów.","sections":"\n      <h3>5 programów do wyboru i 4 etapy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 programów rozgrzewki:</strong> Dobierz do potrzeb <strong>Pełną 5-minutową rozgrzewkę</strong> (4 etapy, 11 ćwiczeń z gamami dur i moll), <strong>Krótką rozgrzewkę (ok. 3 min)</strong>, <strong>Gamy (dur i moll)</strong>, <strong>Arpeggia i wyrównanie rejestrów</strong> lub <strong>Oddech chóralny i intonację</strong>.</li>\n        <li><strong>Etap 1 — Oddech i ciało:</strong> Animowana sfera oddechu na <code>ffff / ssss</code> oraz lekkie impulsy artykulacyjne (<code>P – T – K</code>) budzą podparcie bez ścisku w gardle.</li>\n        <li><strong>Etap 2 — Rezonans i osadzenie:</strong> Miękkie mormorando / wibracja warg (<code>Mmm / Brrrr</code>) i opadające westchnienia kwintowe (<code>5–4–3–2–1</code>) łagodnie łączą rejestry.</li>\n        <li><strong>Etapy 3 i 4 — Gamy, arpeggia i chór:</strong> Pełne gamy oktawowe w <strong>dur oraz moll naturalnym, harmonicznym i melodycznym</strong> oraz arpeggia trójdźwiękowe i oktawowe modulują co półton w rejestrze (<strong>Chór, Sopran, Alt, Tenor lub Bas</strong>), po czym następują przejścia samogłosek (<code>U → O → A → E → I</code>) i akord SATB.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sterowanie na żywo i klawiatura</h4>\n        <p>U góry zmieniasz <strong>Rejestr (SATB)</strong>, <strong>Barwę akompaniamentu</strong> (Fortepian, Fortepian + głos lub Głos) i <strong>Tempo</strong>, a przez <strong>pigułki etapów</strong> przeskakujesz dowolnie między fazami. U dołu działają przyciski <strong>„−1 / +1 półton”</strong> i <strong>„Powtórz”</strong> oraz <strong>interaktywna klawiatura</strong> do grania dźwięków oparcia.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Instrukcja • Czytanie nut","title":"Jak działa trening czytania nut","lead":"Czytaj nuty, interwały i akordy w różnych kluczach, zapisuj je samodzielnie i notuj to, co słyszysz.","sections":"\n      <h3>Czytanie nut</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Pojedyncze nuty:</strong> W kluczu <strong>wiolinowym</strong>, <strong>basowym</strong>, <strong>altowym</strong>, <strong>tenorowym</strong>, w <strong>Miksie kluczy</strong> (zmiana co 3 nuty z podpowiedzią klucza) oraz na <strong>Systemie fortepianowym</strong> (klucz wiolinowy + basowy z klamrą) kolorowe wyróżnienie po lewej wskazuje nutę do zagrania na klawiaturze.</li>\n        <li><strong>Czytanie akordów:</strong> Trójdźwięki i czterodźwięki zapisane pionowo na pięciolinii. Zamiast klawiszy wybierasz pasujące <strong>kafelki symboli</strong> (np. <code>E, Em, E7, Esus4</code>): Poziom 1 (trójdźwięki w wiolinowym), Poziom 2 (trójdźwięki w basowym), Poziom 3 (przewroty w obu kluczach) oraz Poziom 4 (wszystkie typy i septymowe).</li>\n        <li><strong>Czytanie interwałów:</strong> W interwale melodycznym nuty są obok siebie, w harmonicznym jedna nad drugą. Wlicz obie nuty. Od poziomu 3 podaj również jakość interwału. Losowa tonacja zmienia się co osiem par.</li>\n        <li><strong>Czytanie ze znakami przykluczowymi:</strong> Czytaj całe frazy ze znakami przykluczowymi na początku pięciolinii.</li>\n        <li><strong>Śpiewanie z nut:</strong> Słyszysz pierwszy dźwięk i śpiewasz nuty we własnym tempie. Mikrofon sprawdza wysokości.</li>\n        <li><strong>Pomyłki i „Pomiń”:</strong> Błędny klawisz lub kafelek zostaje oznaczony jako błąd i zatrzymuje kolejkę, by spokojnie sprawdzić położenie, klucz lub przewrót. Kliknij <strong>Pomiń</strong>, aby zobaczyć rozwiązanie i przejść dalej.</li>\n      </ul>\n\n      <h3>Samodzielne zapisywanie</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Budowanie interwałów:</strong> Wstaw drugą nutę na pięciolinię, wybierz jej znak i sprawdź.</li>\n        <li><strong>Budowanie akordów:</strong> Uzupełnij brakujące dźwięki nad basem w układzie skupionym. Aby zmienić nutę, wybierz ją na dole.</li>\n        <li><strong>Budowanie gam:</strong> Osiem nut jest już zapisanych. Dodaj brakujące krzyżyki i bemole i posłuchaj swojej gamy, zanim ją sprawdzisz.</li>\n      </ul>\n\n      <h3>Dyktanda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Luki w melodii:</strong> Posłuchaj całej melodii, wybierz lukę i wstaw wysokość na pięciolinię. Rytm jest podany.</li>\n        <li><strong>Zapis rytmu:</strong> Zapisz każdy takt swobodnie na linii rytmicznej: wartości, pauzy, kropki, łuki i triole.</li>\n        <li><strong>Dyktando melodyczne (swobodne):</strong> Wybierz wartość nuty i wstaw wysokość na pięciolinię. Tutaj samodzielnie zapisujesz rytm i dźwięki.</li>\n        <li><strong>Dyktando dwugłosowe:</strong> Dwa głosy brzmią razem. Na początku zapisujesz jeden z nich, później oba.</li>\n      </ul>\n\n      <h3>Teoria muzyki i tabulatura</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Rozpoznaj tonację:</strong> Rozpoznaj tonację po znakach przykluczowych. Te same znaki mogą oznaczać dur lub moll.</li>\n        <li><strong>Rozpoznaj skalę:</strong> Rodzaj zdradzają półtony.</li>\n        <li><strong>Odczytaj metrum:</strong> Każdy nawias oznacza jedno uderzenie. W 2/2 (alla breve) są dwa uderzenia półnutowe, a w 4/4 cztery ćwierćnutowe.</li>\n        <li><strong>Symbole i oznaczenia:</strong> Dynamika, tempo, artykulacja, ozdobniki i znaki przebiegu, takie jak <strong>Segno</strong> i <strong>Coda</strong>. Znajdziesz je w dziale Wiedza pod hasłem <strong>Symbole i oznaczenia</strong>, z przykładami dźwiękowymi.</li>\n        <li><strong>Tabulatura:</strong> Czytaj liczby i akordy na gitarę i bas, ustawiaj chwyty i zapisuj frazy ze słuchu. Tabulatura ma własne instrukcje.</li>\n      </ul>\n\n      <h3>Poziomy trudności i znaki przykluczowe</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Pojedyncze nuty:</strong> Poziom 1 (5 linii i 4 pola), Poziom 2 (<code>±2 linie dodane</code>), Poziom 3 (<code>±3 linie dodane</code>) oraz Poziom 4 z przygodnymi znakami (<code>♯</code>/<code>♭</code>) lub <strong>kasownikami (<code>♮</code>)</strong> przy aktywnej tonacji — w notacji tradycyjnej PL/DE (<code>H / B / Fis</code>) lub międzynarodowej (<code>B / B♭ / F♯</code>).</li>\n        <li><strong>Znaki przykluczowe (1–6 ♯/♭):</strong> Wybierz tonację albo rotacyjny zestaw (Łatwe, Średnie, Wszystkie 12) na stronie Czytania nut lub przyciskiem <strong>Tonacja</strong> w trakcie gry.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Audio, Tylko słuchaj i Egzamin</h4>\n        <p>Nad klawiaturą przełącznik <strong>Dźwięk nuty: Wł./Wył.</strong> pozwala czytać nuty zupełnie bezgłośnie. Na dole <strong>▶ Posłuchaj nuty</strong> / <strong>▶ Posłuchaj akordu</strong> służy za opcjonalną podpowiedź w treningu — natomiast w <strong>Egzaminie kategorii</strong> zmienia się w <strong>▶ Dźwięk oparcia</strong> (<code>g¹</code> / <code>f</code> / <code>c¹</code>), by nie zdradzać odpowiedzi. Po prawej <strong>Tylko słuchaj</strong> uruchamia automatyczne czytanie w wybranym <strong>Tempie</strong> (<em>Bardzo wolno</em> do <em>Bardzo szybko</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Instrukcja • Tabulatura","title":"Jak działa „Czytanie tabulatury”","lead":"Tabulatura pokazuje, gdzie położyć palce. Tutaj uczysz się nazywać strunę i dźwięk.","sections":"\n      <h3>Jak przebiega runda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Spójrz na pierwszą liczbę:</strong> Pytanie dotyczy zawsze pierwszej, wyraźnej liczby. Blade liczby za nią przyjdą później.</li>\n        <li><strong>2. Odpowiedz:</strong> Na poziomie 1 stukasz strunę, od poziomu 2 dźwięk na klawiaturze. Oktawa nie ma znaczenia.</li>\n        <li><strong>3. Posłuchaj:</strong> Po dobrej odpowiedzi słychać dźwięk, a szereg się przesuwa. Przycisk <strong>Posłuchaj nuty</strong> zagra go już wcześniej.</li>\n        <li><strong>4. Błędy:</strong> Scena pokazuje, jak doliczyć się do odpowiedzi. To samo miejsce wróci później.</li>\n      </ul>\n\n      <h3>Cztery poziomy</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Poziom 1, linie i struny:</strong> Na górze jest wysoka struna e, na dole niska struna E. Struna 1 jest najwyższa.</li>\n        <li data-tab-instrument=\"bass\"><strong>Poziom 1, linie i struny:</strong> Na górze jest wysoka struna G, na dole niska struna E. Struna 1 jest najwyższa.</li>\n        <li><strong>Poziom 2, dźwięki do 3. progu:</strong> Licz w górę od pustej struny, każdy próg to półton.</li>\n        <li><strong>Poziom 3, pierwsza pozycja z ♯ i ♭:</strong> Dochodzą wszystkie dźwięki do 4. progu.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Poziom 4, progi od 5 do 12:</strong> 5. próg brzmi jak następna, wyższa pusta struna, a na strunie G już 4. próg. Na 12. progu wraca nazwa struny.</li>\n        <li data-tab-instrument=\"bass\"><strong>Poziom 4, progi od 5 do 12:</strong> 5. próg brzmi jak następna, wyższa pusta struna. Na 12. progu wraca nazwa struny.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ćwiczenie bez dźwięku</h4>\n        <p>Przyciskiem <strong>Dźwięk nuty: Wł./Wył.</strong> nad odpowiedziami wyłączysz dźwięk po odpowiedzi. <strong>Tylko słuchaj</strong> gra liczby po kolei i podaje rozwiązanie.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Instrukcja • Tabulatura","title":"Jak działa „Tabulatura ze słuchu”","lead":"Słyszysz krótką frazę i sprawdzasz, która tabulatura do niej pasuje. Dzięki temu także w tabulaturach z internetu zauważysz, że jakaś liczba się nie zgadza.","sections":"\n      <h3>Jak przebiega runda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Posłuchaj:</strong> Stuknij <strong>Odtwórz</strong>. Wszystkie trzy tabulatury zaczynają się w tym samym miejscu. <strong>Dźwięk startowy</strong> gra tylko pierwszy dźwięk, a <strong>Fraza</strong> wszystko jeszcze raz.</li>\n        <li><strong>2. Porównaj:</strong> Znajdź miejsca, w których tabulatury się różnią, i właśnie tam słuchaj uważnie.</li>\n        <li><strong>3. Odpowiedz:</strong> Stuknij pasującą tabulaturę. Fraza zabrzmi jeszcze raz, a znacznik będzie się przesuwał razem z nią. Stuknięcie od razu przechodzi dalej.</li>\n        <li><strong>4. Błędy:</strong> Liczba, która się różni, dostaje ramkę. Przyciski <strong>Twój wybór</strong> i <strong>Szukane</strong> pozwalają porównać obie wersje. Ta sama fraza wróci później.</li>\n      </ul>\n\n      <h3>Cztery poziomy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1, w górę czy w dół:</strong> Trzy lub cztery dźwięki. Liczy się to, gdzie melodia się wznosi, a gdzie opada.</li>\n        <li><strong>Poziom 2, co do progu:</strong> Pięć dźwięków. Jedna liczba różni się o jeden lub dwa progi albo dwa dźwięki są zamienione miejscami.</li>\n        <li><strong>Poziom 3, riffy z rytmem:</strong> Jeden takt po czterech cichych stuknięciach. Laski i belki pokazują, które dźwięki są krótkie.</li>\n        <li><strong>Poziom 4, szukanie błędu:</strong> Teraz jest tylko jedna tabulatura, a jedna liczba w niej jest błędna. Znajdź dźwięk, który brzmi inaczej. Pierwszy zawsze się zgadza. Po błędzie porównasz <strong>Zapisane</strong> i <strong>Zagrane</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Za szybko?</h4>\n        <p>Ustaw wolniejsze tempo. Pomaga nucenie: gdy śpiewasz dźwięk, łatwiej zauważysz, czy następny jest wyższy, czy niższy.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Jak dobrze słyszeć niskie dźwięki</h4>\n        <p>Najlepiej załóż słuchawki. Głośnik telefonu odtwarza niskie dźwięki basu tylko cicho.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Instrukcja • Tabulatura","title":"Jak działają „Znaki wykonawcze”","lead":"Liczby mówią, gdzie przycisnąć strunę. Znaki mówią, jak zagrać dźwięk. Tutaj poznasz obie formy: drukowaną i taką, jaką widać w tabulaturach internetowych.","sections":"\n      <h3>Jak przebiega runda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Przeczytaj:</strong> Raz widzisz znak i szukasz jego znaczenia, innym razem jest odwrotnie. <strong>Podpowiedź</strong> daje ci wskazówkę.</li>\n        <li><strong>2. Odpowiedz:</strong> Potem na scenie pojawia się nazwa znaku i słyszysz, jak on brzmi. Wcześniej jedno i drugie zdradziłoby rozwiązanie.</li>\n        <li><strong>3. Błędy:</strong> Dowiadujesz się, do którego znaku należy twój wybór, i możesz spróbować jeszcze raz. Oba wrócą później.</li>\n      </ul>\n\n      <h3>Poziom 1: znaki podstawowe</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Pusta struna</strong> <code>0</code>: Grasz strunę bez przyciskania.</li>\n        <li><strong>Stłumiony dźwięk</strong> <code>x</code>: Dłoń na gryfie tylko dotyka struny. Słychać kliknięcie, bez wyraźnego dźwięku.</li>\n        <li><strong>Liczby jedna nad drugą:</strong> Wszystkie dźwięki grasz jednocześnie.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Uderzasz tylko pierwszy dźwięk. Drugi powstaje, gdy palec na gryfie uderza w strunę.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Odrywasz palec i brzmi niższy dźwięk.</li>\n        <li><strong>Slide</strong> <code>5/7</code> i <code>7&#92;5</code>: Palec ślizga się po strunie do następnej liczby, w górę albo w dół.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: Podciągasz strunę w bok, aż dźwięk się podniesie.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Palec na gryfie lekko porusza struną i dźwięk faluje.</li>\n      </ul>\n\n      <h3>Poziom 2: kolejne znaki</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bend o półton</strong> <code>7b8</code>: Przy strzałce stoi ½. Podciągasz o półton, czyli tyle, co jeden próg.</li>\n        <li><strong>Bend o cały ton</strong> <code>7b9</code>: Przy strzałce stoi „full”. Podciągasz o cały ton, czyli tyle, co dwa progi.</li>\n        <li><strong>Bend i release</strong> <code>7b9r7</code>: Podciągasz strunę i puszczasz ją z powrotem.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Krawędź dłoni leży lekko na strunach przy mostku. Brzmi to krótko i głucho. Linia przerywana pokazuje, jak długo.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Dźwięki brzmią dalej i nakładają się na siebie.</li>\n        <li><strong>Flażolet naturalny</strong> <code>&lt;12&gt;</code>: Dotykasz struny dokładnie nad progiem i nie dociskasz jej. Dźwięk jest jasny jak dzwonek.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Palec dłoni uderzającej struny stuka w próg.</li>\n        <li><strong>Tryl</strong> <code>5tr7</code>: Szybko zmieniasz dwa dźwięki.</li>\n        <li><strong>Uderzenie w dół</strong> <code>d</code>: Uderzasz strunę w dół, w stronę podłogi. W druku znak jest kanciasty i otwarty u dołu.</li>\n        <li><strong>Uderzenie w górę</strong> <code>u</code>: Uderzasz strunę w górę. W druku znak wygląda jak V.</li>\n        <li><strong>Liczba w nawiasie</strong> <code>(5)</code>: Dźwięk tylko brzmi dalej albo grasz go cicho. Co z tego obowiązuje, mówi legenda.</li>\n      </ul>\n\n      <h3>Poziom 3: ze słuchu</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Słuchaj:</strong> Wszystkie odpowiedzi zaczynają się na tym samym progu. Posłuchaj uważnie i wybierz pasujący znak.</li>\n        <li><strong>W górę:</strong> Przy hammer-on drugi dźwięk przeskakuje w górę bez ponownego szarpnięcia struny. Przy slide przesuwa się próg po progu, a przy bendzie wznosi się płynnie.</li>\n        <li><strong>W dół:</strong> Słyszysz drugie szarpnięcie? W takim razie struna została szarpnięta dwa razy. Przy pull-off dźwięk od razu przeskakuje w dół. Przy slide przez chwilę słychać dźwięk z pośredniego progu.</li>\n        <li><strong>Jeden dźwięk:</strong> Stoi w miejscu, faluje, czy podnosi się o jeden albo dwa progi?</li>\n        <li><strong>Porównaj:</strong> Po błędzie <strong>Twój wybór</strong> i <strong>Szukane</strong> odtwarzają oba brzmienia.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Brak stałej normy</h4>\n        <p>Tabulatury nie są jednolite. Ten sam znak może wyglądać inaczej albo znaczyć coś innego. Na początku lub na końcu często jest legenda i to ona obowiązuje.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Instrukcja • Tabulatura","title":"Jak działają „Akordy w tabulaturze”","lead":"W tabulaturze akord tworzy układ liczb. Tutaj nauczysz się rozpoznawać go od razu, bez czytania każdej liczby z osobna.","sections":"\n      <h3>Jak przebiega runda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Popatrz:</strong> Liczby jedna nad drugą grasz razem, liczby obok siebie po kolei. Na linii bez liczby struna nie brzmi.</li>\n        <li><strong>2. Posłuchaj, jeśli chcesz:</strong> <strong>Posłuchaj akordu</strong> odtwarza chwyt. Usłyszysz też, czy brzmi durowo, czy mollowo.</li>\n        <li><strong>3. Odpowiedz:</strong> Dotknij pasującej nazwy. Potem scena pokaże dźwięki akordu.</li>\n        <li><strong>4. Błędy:</strong> Scena powie ci, po czym można poznać wybrany przez ciebie akord. Przyciski <strong>Twój wybór</strong> i <strong>Szukane</strong> pozwalają porównać brzmienie obu.</li>\n      </ul>\n\n      <h3>Cztery poziomy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1, otwarte chwyty:</strong> Osiem chwytów z pustymi strunami, najpierw razem, potem dźwięk po dźwięku.</li>\n        <li><strong>Poziom 2, akordy septymowe:</strong> Osiem otwartych chwytów z septymą, która wnosi do brzmienia napięcie.</li>\n        <li><strong>Poziom 3, rozłożone:</strong> Chwyty z poziomów 1 i 2 grane arpeggio. Złóż w myślach liczby z powrotem w jeden chwyt.</li>\n        <li><strong>Poziom 4, barré i powerchordy:</strong> Te układy można przesuwać, a nazwa zmienia się razem z nimi. Powerchord ma tylko dźwięk podstawowy i kwintę, dlatego nie jest ani durowy, ani mollowy.</li>\n      </ul>\n\n      <h3>Na co zwrócić uwagę</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Dolna liczba:</strong> We wszystkich chwytach w tym ćwiczeniu najniższy dźwięk to dźwięk podstawowy.</li>\n        <li><strong>Te same liczby, inne struny:</strong> E i Am mają prawie taki sam układ liczb. W Am leży on o linię wyżej.</li>\n        <li><strong>Dur czy moll:</strong> Różnica to jedna liczba, o jeden próg.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Jeden akord, wiele chwytów</h4>\n        <p>Każdy akord można zagrać w kilku miejscach. Na poziomach 1–3 widzisz zawsze ten sam chwyt, a na poziomie 4 niektóre akordy pojawiają się w dwóch miejscach. Więcej znajdziesz na gryfie w sekcji „Narzędzia”.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Instrukcja • Tabulatura","title":"Jak działa „Ustawianie palców”","lead":"Tutaj ustawiasz samodzielnie: czytasz dźwięk lub akord i dotykasz struny i progu na gryfie.","sections":"\n      <h3>Jak przebiega runda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Przeczytaj:</strong> Scena podaje dźwięk lub akord. Gryf leży tak jak w tabulaturze, z wysoką struną na górze.</li>\n        <li><strong>2. Ustaw:</strong> Dotknij struny i progu. Każdy dźwięk brzmi. Przy akordach drugie stuknięcie zamienia dźwięk w <strong>X</strong>: tej struny nie grasz. Trzecie stuknięcie znów opróżnia pole. Inny próg na tej samej strunie przesuwa palec.</li>\n        <li><strong>3. Sprawdź:</strong> Dźwięki liczą się od razu. Przy akordach stuknij <strong>Sprawdź</strong>, gdy chwyt jest gotowy.</li>\n        <li><strong>4. Błędy:</strong> Zaznaczone jest tylko to, co nie pasuje. Przycisk <strong>Szukane</strong> pozwala wtedy usłyszeć, jak akord ma brzmieć. Przycisk <strong>Dalej</strong> pokazuje rozwiązanie.</li>\n      </ul>\n\n      <h3>Pięć poziomów</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1, jeden dźwięk:</strong> Dźwięki naturalne do 4. progu. Wystarczy jedno dobre miejsce, a kółka pokażą potem pozostałe.</li>\n        <li><strong>Poziom 2, wszystkie miejsca:</strong> Wszystkie dwanaście dźwięków, we fragmentach do 12. progu. Tutaj szukasz każdego miejsca, w którym leży dźwięk.</li>\n        <li><strong>Poziom 3, otwarte chwyty:</strong> Osiem akordów z pustymi strunami.</li>\n        <li><strong>Poziom 4, akordy septymowe:</strong> Osiem otwartych chwytów z septymą.</li>\n        <li><strong>Poziom 5, barré i powerchordy:</strong> Przesuwne układy do 9. progu, bez pustych strun.</li>\n      </ul>\n      <p>Poziomy 1 i 2 są też dla basu, a poziomy z akordami tylko dla gitary.</p>\n\n      <h3>Kiedy chwyt się liczy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tylko dźwięki akordu:</strong> Żaden dźwięk nie jest obcy i żadnego nie brakuje. W akordach septymowych może brakować kwinty, jak w typowym C7.</li>\n        <li><strong>Dźwięk podstawowy na dole:</strong> Najniższy dźwięk to dźwięk podstawowy.</li>\n        <li><strong>Da się zagrać:</strong> Wystarczą cztery palce. Nie musi to być najbardziej znany chwyt, a trzy struny często wystarczą.</li>\n        <li><strong>Nieme struny:</strong> Struna z X i struna niedotknięta liczą się tak samo, żadna nie brzmi. X pomaga w myśleniu, ale nie jest obowiązkowy. Pusta struna, która brzmi, ma 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Z klawiaturą</h4>\n        <p>Strzałki przesuwają cię po gryfie, Enter lub spacja stuka w wybrane pole, a Delete czyści strunę. Gdy skróty klawiszowe są włączone, cyfra od razu ustawia ten próg na bieżącej strunie.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Instrukcja • Tabulatura","title":"Jak działa „Dyktando w tabulaturze”","lead":"Słyszysz krótką frazę i zapisujesz ją w tabulaturze dźwięk po dźwięku. Ćwiczysz dokładnie to, czego potrzeba przy rozpracowywaniu utworów ze słuchu.","sections":"\n      <h3>Jak przebiega runda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Posłuchaj:</strong> Fraza brzmi od razu. Przycisk <strong>Posłuchaj frazy</strong> odtwarza ją tyle razy, ile chcesz. Znacznik przesuwa się po tabulaturze i pokazuje, który dźwięk właśnie brzmi.</li>\n        <li><strong>2. Zapisz:</strong> Dotknij struny i progu na gryfie. Dźwięk zabrzmi, jego liczba pojawi się w zaznaczonym miejscu tabulatury i przyjdzie kolej na następne miejsce.</li>\n        <li><strong>3. Porównaj:</strong> <strong>Mój zapis</strong> odtwarza to, co jest już zapisane. Stuknij miejsce w tabulaturze, aby je usłyszeć i zmienić. Klawisz usuwania zabiera dźwięk.</li>\n        <li><strong>4. Sprawdź:</strong> Liczy się dopiero <strong>Sprawdź</strong>. Poprawne dźwięki dostają znacznik i zostają. Przy pierwszym błędnym dowiesz się, czy jest za wysoki, czy za niski.</li>\n      </ul>\n      <p><strong>Dalej</strong> rozwiązuje zadanie i pokazuje całą tabulaturę.</p>\n\n      <h3>Cztery poziomy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Poziom 1, krótka fraza:</strong> Trzy lub cztery dźwięki. Pierwszy jest podany.</li>\n        <li><strong>Poziom 2, pięć dźwięków:</strong> Krótkie melodie. Pierwszy dźwięk jest podany.</li>\n        <li><strong>Poziom 3, riffy:</strong> Jeden takt. Rytm jest zapisany pod liniami, a ty szukasz dźwięków. Cztery ciche ćwierćnuty odliczają początek.</li>\n        <li><strong>Poziom 4, bez dźwięku startowego:</strong> Melodie i riffy, w których także pierwszy dźwięk znajdujesz samodzielnie.</li>\n      </ul>\n\n      <h3>Kiedy dźwięk się liczy</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Decyduje brzmienie:</strong> Wiele dźwięków leży na kilku strunach. Każde miejsce, które brzmi dokładnie tak samo wysoko, jest poprawne.</li>\n        <li><strong>Wycinek pomaga:</strong> Wszystkie dźwięki frazy leżą w pięciu progach, które widzisz.</li>\n        <li><strong>Liczy się pierwsza próba:</strong> Potem możesz spokojnie poprawiać.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Dla basu</h4>\n        <p>Najlepiej załóż słuchawki. Głośnik telefonu odtwarza niskie dźwięki basu tylko cicho.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Z klawiaturą</h4>\n        <p>Strzałki przesuwają cię po gryfie, Enter lub spacja zapisuje dźwięk, a Delete go usuwa. Gdy skróty klawiszowe są włączone, cyfra od razu zapisuje ten próg na bieżącej strunie.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_PL = [{"category":"drumset","icon":"inst-kick","tag":"Zestaw perkusyjny • Fundament dołu","tagClass":"tag-peach","name":"Bęben basowy / Stopa (Kick / Bass Drum)","role":"Ciężar i uderzenie w klatkę (dół ~50–120 Hz)","earTip":"Głębokie, suche uderzenie odczuwalne w klatce piersiowej na mocnych miarach — razem z basem tworzy fundament utworu.","desc":"Największy bęben zestawu obsługiwany pedałem nożnym. Trzyma główne oparcie taktu (zazwyczaj 1 i 3 albo równy „four-on-the-floor”) i spina się z gitarą basową.","rhythmKey":"inst-kick","btnLabel":"Posłuchaj pulsu stopy"},{"category":"drumset","icon":"inst-snare","tag":"Zestaw perkusyjny • Trzask backbeatu","tagClass":"tag-peach","name":"Werbel (Snare Drum)","role":"Wyrazisty akcent na 2 i 4","earTip":"Krótki, strzelisty trzask sprężyn w samym środku pasma — trzyma w ryzach niemal każdy bit popowy i rockowy.","desc":"Metalowe sprężyny pod dolnym naciągiem drżą przy uderzeniu, dając przenikliwy strzał popu i rocka, delikatne ghost notes oraz gęste werblowe przejścia.","rhythmKey":"inst-snare","btnLabel":"Posłuchaj werbla i przejścia"},{"category":"drumset","icon":"inst-cymbals","tag":"Zestaw perkusyjny • Drobne podziały","tagClass":"tag-peach","name":"Hi-Hat i talerze (Ride / Crash)","role":"Precyzyjny puls i akcenty części","earTip":"Srebrzysty, jasny syk na samej górze pasma — zamknięty krótki i precyzyjny, otwarty szeroko szumiący.","desc":"Para nożnych talerzy (hi-hat) równo odmierza ósemki lub szesnastki. Duży talerz ride niesie jazzowy swing, a wybuchowy crash zaznacza wejście refrenu.","rhythmKey":"inst-hat","btnLabel":"Posłuchaj hi-hata"},{"category":"drumset","icon":"inst-toms","tag":"Zestaw perkusyjny • Melodyjne przejścia","tagClass":"tag-peach","name":"Tomy (wiszące i kocioł)","role":"Przejścia, brejki i zejścia","earTip":"Okrągłe, pełne uderzenia bez brzęku sprężyn, schodzące stopniami od najwyższego do najniższego.","desc":"Stopniowane bębny bez sprężyn. Nastrojone od wysokiego do niskiego, efektownie prowadzą przejścia ze zwrotki do refrenu.","rhythmKey":"inst-toms","btnLabel":"Posłuchaj przejścia na tomach"},{"category":"world","icon":"inst-cajon","tag":"Perkusjonalia ręczne • Wszechstronny","tagClass":"tag-lilac","name":"Cajón","role":"Przenośny akustyczny mini-zestaw","earTip":"Przeplatanie ciepłego, drewnianego basu (środek płyty) z suchym trzaskiem sprężyn jak z werbla (górna krawędź).","desc":"Peruwiańska drewniana skrzynka, na której siada grający: uderzenie bliżej środka daje głęboki bas stopy, a klepnięcie w górną krawędź pobudza sprężyny werbla.","rhythmKey":"inst-cajon","btnLabel":"Posłuchaj groovu na cajónie"},{"category":"world","icon":"inst-congas","tag":"Perkusjonalia ręczne • Latin i pop","tagClass":"tag-lilac","name":"Kongi i bongosy","role":"Płynne groovy i jasne akcenty","earTip":"Ciepłe, wyraźnie rozróżnialne pary wysokości spod dłoni — toczące się i organiczne zamiast metalicznych.","desc":"Pary afrokubańskich bębnów ręcznych. Kongi toczą śpiewny wzór tumbao w niskim rejestrze, a małe bongosy wnoszą ostre akcenty nad zestawem.","rhythmKey":"inst-conga","btnLabel":"Posłuchaj tumbao na kongach"},{"category":"world","icon":"inst-timpani","tag":"Etniczne i orkiestrowe","tagClass":"tag-lilac","name":"Djembe, darbuka i kotły","role":"Dynamika od szeptu do grzmotu","earTip":"Ostre, strzeliste slapy obok głębokiego basowego uderzenia; w kotłach usłyszysz ponadto konkretną wysokość muzyczną.","desc":"Bębny kielichowe jak zachodnioafrykańskie djembe łączą głęboki bas ze strzelistym slapem. W orkiestrze symfonicznej pedałowe kotły wnoszą grzmiące rytmy o określonej wysokości.","rhythmKey":"inst-djembe-timpani","btnLabel":"Posłuchaj djembe i kotłów"},{"category":"world","icon":"inst-mallet","tag":"Sztabkowe • Perkusja melodyczna","tagClass":"tag-lilac","name":"Marimba, ksylofon, wibrafon i dzwonki","role":"Rytm połączony z pełną melodią i akordami","earTip":"Marimba brzmi ciepło, drewniano i krótko; wibrafon lśni miękko i metalicznie z falującym motorycznym tremolem.","desc":"Drewniane lub metalowe sztabki ułożone jak klawiatura, zwykle z rurami rezonansowymi pod spodem (dzwonki obywają się bez nich). <strong>Marimba</strong> (niska, ciepła) i <strong>ksylofon</strong> (jasny, suchy) powstają z twardego drewna; <strong>wibrafon</strong> (z pedałem i silnikowym tremolem, uwielbiany w jazzie) oraz <strong>dzwonki</strong> — z metalu.","demos":[{"label":"Marimba (drewniane arpeggio)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Wibrafon (jazzowy blask)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","icon":"inst-claves","tag":"Kompas czasu • Drewno","tagClass":"tag-sage","name":"Claves i woodblock","role":"Laserowo dokładne odliczanie czasu","earTip":"Niezwykle suchy, wysoki drewniany klik bez pogłosu, który przebija się nawet przez głośną sekcję dętą.","desc":"Dwie twarde drewniane pałeczki. Mieści się w dłoni, lecz ich ostry klik przebija cały big-band — tworząc rytm 3–2 son clave, serce salsy i muzyki latynoskiej.","rhythmKey":"inst-clave","btnLabel":"Posłuchaj 3–2 clave"},{"category":"small","icon":"inst-shaker","tag":"Przeszkadzajki • Pęd powietrza","tagClass":"tag-sage","name":"Shaker, marakasy i tamburyn","role":"Ruch naprzód i świetlisty szelest","earTip":"Równy, drobnoziarnisty szelest w wysokich częstotliwościach — bez wysiłku utrzymuje puls w ruchu.","desc":"Shakery wypełnione ziarnem lub śrutem tkają nieprzerwane fale szesnastkowe, sklejając stopę z werblem i napędzając nawet powolną balladę.","rhythmKey":"inst-shaker","btnLabel":"Posłuchaj ścieżki shakera"},{"category":"small","icon":"inst-cowbell","tag":"Przeszkadzajki • Metal","tagClass":"tag-sage","name":"Cowbell, agogô i trójkąt","role":"Wyraziste offbeaty i dźwięczne iskry","earTip":"Jasny, lekko stłumiony metaliczny atak o charakterystycznej barwie — od razu wyłania się z miksu.","desc":"Dzwoniące metalowe akcenty uwielbiane w funku, disco i sambie — w tym dwutonowy dialog dzwonków agogô.","rhythmKey":"inst-cowbell","btnLabel":"Posłuchaj riffu cowbella"},{"category":"small","icon":"inst-rhythm-section","tag":"Nie zapominaj o nich!","tagClass":"tag-sage","name":"Gitara basowa, kontrabas i gitara rytmiczna","role":"Pomost między rytmem a harmonią","earTip":"Niskie dźwięki basu idealnie zazębiają się ze stopą, a krótkie akordy gitary na 2 i 4 działają jak drugi werbel.","desc":"Groove nie powstaje na samych bębnach! Stopa i bas spinają się w jeden napęd sekcji rytmicznej, a krótkie tłumione uderzenia gitary czy clavinetu działają jak melodyjna perkusja.","ensembleKey":"ens-rhythm-section","btnLabel":"Posłuchaj sekcji rytmicznej razem"}];
const INSTRUMENT_MODULES_PL = {"strings":{"title":"Smyczkowe","subtitle":"Fizyka smyczka, rodzina smyczkowa w orkiestrze, skale i techniki gry","intro":{"tag":"Fizyka i lutnictwo","tagClass":"tag-peach","chip":"Ruch Helmholtza","heading":"Jak smyczek sprawia, że struna śpiewa","body":"Końskie włosie natarte lepką <em>kalafonią</em> setki razy na sekundę chwyta i puszcza strunę w cyklu przyczepienia i poślizgu. Rzeźbiony klonowy <em>podstawek (mostek)</em> przenosi drgania na świerkową płytę wierzchnią, wspieraną wewnątrz przez duszę i belkę basową. Brak progów pozwala smyczkowcom korygować każdy dźwięk na bieżąco do czystego stroju."},"items":[{"name":"Skrzypce","tag":"Sopran wśród smyczków","tagClass":"tag-peach","range":"g – a⁴ (G3 – A7)","tuning":"Kwinty czyste: g – d¹ – a¹ – e²","role":"Główna melodia, blask i wirtuozeria","earTip":"Promienne, śpiewne i zwinne w najwyższym rejestrze smyczków; szybkie pasaże odzywają się lekko jak piórko.","desc":"Najwyższy i najbardziej zwinny głos rodziny. W orkiestrze dzieli się na I skrzypce (często w wysokim rejestrze) oraz II skrzypce (wypełnienie harmoniczne i dialog). Krótkie, lekkie struny reagują błyskawicznie na szybkie pasaże.","demos":[{"label":"Skrzypce smyczkiem (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Skrzypce szarpane (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Altówka","tag":"Alt wśród smyczków","tagClass":"tag-sage","range":"c – e³ (C3 – E6)","tuning":"Kwinty czyste: c – g – d¹ – a¹","role":"Ciepło środka harmonii i aksamitne kontrapunkty","earTip":"Miększa, bardziej aksamitna i lekko przytłumiono-melancholijna niż skrzypce — ciepłe ogniwo w środku zespołu.","desc":"O kwintę niższa od skrzypiec i tradycyjnie zapisywana w <em>kluczu altowym</em>. Pudło jest odrobinę mniejsze niż wymagałaby idealna akustyka jej niskiej skali — właśnie stąd bierze się jej charakterystyczny ciemny, gęsty i śpiewny tembr.","demos":[{"label":"Altówka (aksamitne legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Wiolonczela","tag":"Tenor i baryton","tagClass":"tag-lilac","range":"C – a² (C2 – A5)","tuning":"Kwinty czyste: C – G – d – a","role":"Aksamitny fundament i liryczne partie solowe","earTip":"Zdumiewająco bliska ludzkiemu głosowi — w dole soczysta i głęboka, w górze ciepła i żarliwa.","desc":"O całą oktawę niższa od altówki i zadziwiająco bliska skali ludzkiego głosu. Dolne struny niosą głębokie ciepło, a struna A śpiewa przejmujące solówki w rejestrze tenorowym i barytonowym.","demos":[{"label":"Kantylena wiolonczeli (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrabas","tag":"Subfundament","tagClass":"tag-peach","range":"E₁ (lub C₁ z przedłużką) – g¹","tuning":"Kwarty czyste: E₁ – A₁ – D – G","role":"Bas orkiestrowy i jazzowy walking bass","earTip":"Głębokie, ziemiste mruczenie pod smyczkiem albo okrągły, drewniany puls w szarpanym jazzowym walking basie.","desc":"Strojony <em>kwartami</em> zamiast kwint dla wygodniejszych zasięgów lewej ręki; brzmi o <strong>oktawę niżej</strong> niż w zapisie nutowym. Prowadzony smyczkiem daje orkiestrze potężną głębię, a szarpany pizzicato napędza jazz i swing.","demos":[{"label":"Kontrabas arco (orkiestra)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Jazzowy walking bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, skrzypce Hardanger i skrzypce elektryczne","tag":"Historyczne, folkowe i elektryczne","tagClass":"tag-sage","range":"A₁ – a⁴ (zależnie od odmiany)","tuning":"Gamba: 6–7 strun z progami • Elektryczne: jak skrzypce","role":"Muzyka dawna, nordycki folk oraz rock i pop sceniczny","earTip":"Gamba brzmi srebrzyście, kameralnie i delikatnie; struny rezonansowe Hardangera tworzą lśniącą poświatę; skrzypce elektryczne niosą efekty jak gitara elektryczna.","desc":"Przed współczesną rodziną skrzypcową w renesansie i baroku królowały <em>viole da gamba</em> z 6–7 strunami jelitowymi i progami. W Norwegii <em>skrzypce Hardanger</em> wzbogacają brzmienie dzięki współdrgającym strunom rezonansowym. Nowoczesne <em>skrzypce</em> i <em>wiolonczele elektryczne</em> rezygnują z pudła i korzystają z przetworników oraz pogłosu, delaya lub przesteru.","demos":[{"label":"Posłuchaj eterycznych flageoletów","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Techniki artykulacyjne smyczkowców w porównaniu słuchowym","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> to gra smyczkiem dająca śpiewne, ciągnięte linie; <em>pizzicato</em> to szarpnięcie palcem o krótkim, ciepłym i perkusyjnym ataku."},{"title":"Spiccato i martelé","text":"<em>Spiccato</em> polega na sprężystym podskakiwaniu smyczka dla lekkiej, iskrzącej ruchliwości; <em>martelé</em> to ostre, „kute” uderzenia smyczkiem z wyraźnym akcentem."},{"title":"Tremolo i sul ponticello","text":"Szybkie drżenie smyczka w miejscu buduje napięcie filmowe (<em>tremolo</em>). Gra tuż przy podstawku (<em>sul ponticello</em>) wydobywa szklane, niesamowite brzmienie."},{"title":"Flageolety i con sordino","text":"Lekki dotyk w węzłach fali wyzwala kryształowe alikwoty. Tłumik na podstawku (<em>con sordino</em>) otula brzmienie jedwabistą mgiełką."}],"demos":[{"label":"Arco (smyczkiem)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (skaczące)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (napięcie)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (z tłumikiem)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Dęte drewniane","subtitle":"Krawędź zadęcia, pojedynczy i podwójny stroik, barwy i saksofon","intro":{"tag":"Akustyka słupa powietrza","tagClass":"tag-sage","chip":"3 sposoby wzbudzania","heading":"Dlaczego mosiężny saksofon należy do instrumentów dętych drewnianych","body":"O przynależności nie decyduje materiał korpusu (współczesne flety bywają srebrne lub złote, a saksofony mosiężne), lecz <strong>sposób wzbudzania fali dźwiękowej i system klap</strong>: powietrze rozcina się o ostrą krawędź wargową (flety) albo wprawia w drganie jeden lub dwa elastyczne stroiki trzcinowe."},"items":[{"name":"Flet poprzeczny i piccolo","tag":"Krawędź powietrzna (bez stroika)","tagClass":"tag-peach","range":"c¹ – d⁴ (Piccolo d² – c⁵)","tuning":"Strój w C (Piccolo +1 oktawa)","role":"Srebrzysta góra, tryle i ptasia lekkość","earTip":"Powietrzny, czysty, srebrzysty dźwięk z miękkim szmerem oddechu i bez ostrych przydźwięków — klarowniejszy niż jakikolwiek stroik.","desc":"Strumień powietrza rozbija się o krawędź otworu główki fletu, oscylując szybko do środka i na zewnątrz. Niskie dźwięki brzmią aksamitnie i ciemno, a trzecia oktawa świeci srebrem. Malutkie piccolo przebija nawet potężne tutti orkiestry.","demos":[{"label":"Flet poprzeczny (liryczne legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Flet prosty i fletnia Pana","tag":"Flety szczelinowe i wielopiszczałkowe","tagClass":"tag-sage","range":"f – d⁴ (realne brzmienie, od basowego po sopranowy)","tuning":"Najczęściej C (sopran/tenor) lub F (alt/bas)","role":"Barokowa kameralistyka, folk i pierwszy krok w nauce","earTip":"Bezpośredni, czysto drewniany i prostolinijny bez wibrata — wyraźniejszy niż flet poprzeczny, z delikatnym „pufnięciem” przy zadęciu.","desc":"W <em>flecie prostym</em> drewniany klocek w ustniku kieruje powietrze prosto na krawędź wargową (labium). Cała rodzina sięga od maleńkiego sopranino po dwumetrowy flet subbasowy. W <em>fletni Pana</em> każda wysokość ma własną piszczałkę odpowiedniej długości.","demos":[{"label":"Flet prosty (czyste drewno)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Obój i rożek angielski","tag":"Podwójny stroik (wąski stożek)","tagClass":"tag-lilac","range":"b – a³ (rożek angielski w F: realnie e – c³)","tuning":"Obój w C • Wyznacza strój orkiestry a¹","role":"Kamerton orkiestry i przejmujące melodie","earTip":"Natychmiast rozpoznawalny po skupionym, lekko nosowym i przejmującym rdzeniu, który cienką nicią przebija całą orkiestrę.","desc":"Dwie cienkie sklejone płytki trzciny drgają przeciwko sobie na szczycie wąskiego stożkowego korpusu, dając skupiony, bogaty w alikwoty ton. Ponieważ strój oboju jest stabilny, cała orkiestra stroi się do <strong>jego dźwięku a¹</strong>. Altowy rożek angielski z gruszkowatą czarą brzmi wyjątkowo nostalgicznie.","demos":[{"label":"Obój (legato podwójnego stroika)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarnet i klarnet basowy","tag":"Pojedynczy stroik (cylinder)","tagClass":"tag-sage","range":"d – b³ realnie (klarnet basowy do B₁)","tuning":"Najczęściej w B lub A (transponujący)","role":"Od ciepłego rejestru dolnego po jazz i klezmer","earTip":"W dole aksamitnie pusty i drewniany (prawie same nieparzyste alikwoty), w górze jasny, okrągły i bardzo zwinny.","desc":"Pojedynczy stroik drga przy płaskim ustniku na cylindrycznej rurze. Ciekawostka fizyczna: cylinder zachowuje się jak piszczałka zamknięta z jednej strony! Dlatego ciemny rejestr <em>chalumeau</em> wzmacnia nieparzyste alikwoty, a przy przedęciu klarnet przeskakuje nie o oktawę, lecz o <strong>duodecymę (oktawa + kwinta)</strong>.","demos":[{"label":"Klarnet (chalumeau → góra)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot i kontrafagot","tag":"Podwójny stroik (bas)","tagClass":"tag-peach","range":"B₁ – e² (Kontrafagot do B₂)","tuning":"Strój w C (rura złożona w literę U)","role":"Suche staccato w basie i śpiewny tenor","earTip":"Krótko grany — suchy, sprężysty i figlarny; w legato ciepły i drewniany niczym melancholijny baryton.","desc":"Ponad 2,60 m stożkowej drewnianej rury złożonej w kształt litery U. W krótkim staccato brzmi dowcipnie i wyraziście, natomiast w górnym rejestrze kantylenowym śpiewa ciepło niczym baryton. Kontrafagot brzmi o oktawę niżej niż w zapisie i sięga aż do subkontra B₂.","demos":[{"label":"Fagot staccato (suchy)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Rodzina saksofonów (sopranowy, altowy, tenorowy, barytonowy)","tag":"Nowoczesna hybryda","tagClass":"tag-lilac","range":"Des – es³ (realne brzmienie)","tuning":"Naprzemiennie Es (Alt/Baryton) i B (Sopran/Tenor)","role":"Jazz, big-band, funk, soul i popowe solówki","earTip":"Cieplejszy i bardziej zadziorny niż klarnet, pełniejszy niż obój — z niepowtarzalną śpiewną ostrością.","desc":"Skonstruowany około 1840 r. przez Adolpha Saxa jako pomost akustyczny: zwinny pojedynczy stroik klarnetu + szeroki stożkowy korpus z mosiądzu. Przedęwa klasycznie o oktawę, łącząc ruchliwość drewnianych z mocą blachy — od szeptanego subtone po rockowy pazur.","demos":[{"label":"Saksofon altowy/tenorowy (fraza bluesowa)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Porównanie barw i instrumenty dęte transponujące","facts":[{"title":"Ten sam dźwięk a¹, cztery różne światy","text":"Posłuchaj poniżej po kolei tego samego dźwięku <strong>a¹ (440 Hz)</strong>: <em>flet</em> brzmi powietrznie i czysto, <em>obój</em> skupionie i nosowo, <em>klarnet</em> okrągło i pusto, a <em>saksofon</em> ciepło i soczyście."},{"title":"Dlaczego dęte piszą w B, Es lub F?","text":"Aby saksofonista przechodzący z altu na baryton — lub klarnecista na inny klarnet — zachował identyczne chwyty palców! Zagranie zapisanego <em>C</em> na instrumencie w B daje w rzeczywistości dźwięk <em>B</em> (o sekundę wielką niżej)."},{"title":"Orkiestrowe mieszanie barw","text":"W przeciwieństwie do jednolitej sekcji smyczkowej, każdy instrument drewniany ma odrębną osobowość — kompozytorzy kochają mieszanki: flet + obój łączą srebro ze skupieniem; klarnet + waltornia dają płynny aksamit."}],"demos":[{"label":"Flet na a¹","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Obój na a¹ (kamerton)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Klarnet na a¹","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saksofon na a¹","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Dęte blaszane","subtitle":"Alikwoty naturalne, wentyle, suwak i tłumiki w porównaniu słuchowym","intro":{"tag":"Wibracja warg","tagClass":"tag-lilac","chip":"Alikwoty + długość rury","heading":"Nie drga metal — wibrują Twoje wargi!","body":"Na trąbce, waltorni, puzonie czy tubie napięte wargi grajka pełnią rolę żywego stroika w kociołkowatym ustniku. Bez użycia wentyli blacha gra wyłącznie naturalny <strong>szereg alikwotowy</strong> swojej rury (jak dawny róg myśliwski). <strong>Wentyle</strong> lub wysuwany <strong>suwak</strong> błyskawicznie wydłużają słup powietrza, dając pełną skalę chromatyczną."},"items":[{"name":"Trąbka i skrzydłówka (flugelhorn)","tag":"Wysoka blacha (cylinder vs. stożek)","tagClass":"tag-peach","range":"e – c³ (realnie)","tuning":"Najczęściej w B lub C","role":"Fanfary, lead w big-bandzie i lśniące melodie","earTip":"Trąbka świeci jasno, ostro i sygnałowo; skrzydłówka w tej samej skali brzmi wyraźnie miękcej, ciemniej i bardziej aksamitnie.","desc":"Blisko dwie trzecie rury trąbki pozostają wąsko cylindryczne przed rozszerzeniem czary — dlatego w głośnej dynamice dźwięk błyszczy ostro i przeszywająco. Krewny <em>flugelhorn</em> rozszerza się stożkowo od samego ustnika, otulając tę samą skalę ciepłym jazzowym matem.","demos":[{"label":"Fanfara trąbki (promienna)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Skrzydłówka (miękka i ciemna)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Waltornia / Róg (podwójny F / B)","tag":"Wąski stożek + ręka w czarze","tagClass":"tag-sage","range":"H₁ – f² (realnie)","tuning":"Podwójna waltornia F / B","role":"Epickie tematy filmowe i spoiwo orkiestry","earTip":"Szeroka, szlachetna i okrągła z miękkim początkiem dźwięku — lśni jak złoty pomost między drewnem a blachą.","desc":"Wywodzi się ze zwiniętego rogu myśliwskiego o długości ok. 3,7 m. Granie wysoko w szeregu alikwotów nadaje waltorni szlachetną głębię łączącą drewno z ciężką blachą. Prawa dłoń w czarze ociepla barwę, a pełne zatkanie (<em>cuivré</em>) wyzwala metaliczny warczący efekt.","demos":[{"label":"Zawołanie waltorni (kwinta i tercja)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Puzon (tenorowy i basowy)","tag":"Płynny suwak (7 pozycji)","tagClass":"tag-lilac","range":"E – f² (do C z wentylem kwartowym, puzon basowy do H₁)","tuning":"Zapis nietransponujący w C (podstawa B)","role":"Pełne pedały, płynne glissando i siła w jazzie","earTip":"Potężny, wyrazisty niski środek — i nie do pomylenia, gdy suwak płynnie prześlizguje się w glissando z dźwięku na dźwięk.","desc":"Zamiast wentyli suwak w kształcie litery U wydłuża rurę w 7 pozycjach co półton. Puzonista koryguje strój uchem z dokładnością co do ułamka centa i wykonuje niepowtarzalne płynne <strong>glissando</strong>.","demos":[{"label":"Puzon (niski środek)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Glissando puzonu (suwak)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba i eufonium","tag":"Szeroki stożkowy bas","tagClass":"tag-peach","range":"D₁ – f¹ (tuba kontrabasowa do B₂)","tuning":"Stroje w F, Es, C lub B","role":"Dostojny subbas i miękkie wsparcie orkiestry","earTip":"Pełny, okrągły i aksamitnie głęboki dół bez ostrego brzęczenia — podtrzymuje całą blachę jak miękki fundament.","desc":"Od 3,7 do 5,5 m (tuba F lub B) szeroko rozwartej rury mosiężnej daje zdumiewająco okrągły, miękki i pluszowy bas bez ostrego metalicznego brzęku. W orkiestrach dętych tuba wraz ze śpiewnym <em>eufonium</em> buduje głęboki dół.","demos":[{"label":"Fundament tuby (oktawa + kwinta)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Jak klasyczne tłumiki zmieniają barwę blachy w odsłuchu","facts":[{"title":"Straight Mute (tłumik prosty)","text":"Stożek z aluminium lub fibry: wycina najniższy dół i nadaje trąbce lub puzonowi ostry, metaliczny pazur (jazz i muzyka filmowa)."},{"title":"Harmon (Wah-Wah) Mute","text":"Słynny z nagrań Milesa Davisa: szczelnie zamyka czarę z małym otworem na wylocie — brzmienie jest kameralne, bzyczące, a przysłanianie dłonią daje efekt „łau-łau”. Sam Miles Davis wyjmował środkową rurkę."},{"title":"Cup Mute i Plunger","text":"<em>Cup mute</em> łagodzi górę w aksamitne, zadymione ciepło; w big-bandach grajki potrafią „mówić” instrumentem, poruszając gumowym <em>plungerem</em> przed czarą."}],"demos":[{"label":"Otwarta trąbka","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight Mute (ostry)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / Wah-Wah Mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Klawiszowe","subtitle":"Młoteczki, skoczki szarpiące, piszczałki, elektromechanika i miech","intro":{"tag":"Polifoniczni giganci","tagClass":"tag-peach","chip":"Wspólna klawiatura","heading":"Ten sam układ klawiszy — zupełnie różne światy brzmienia","body":"Fortepian, klawesyn, organy, Fender Rhodes i akordeon dzielą tę samą intuicyjną klawiaturę 12 klawiszy na oktawę (7 białych, 5 czarnych), aby dwie ręce naraz mogły grać bas, harmonię i melodię. Jednak to, co kryje się za klawiszem, wytwarza dźwięk zupełnie inaczej."},"items":[{"name":"Pianino i fortepian koncertowy","tag":"Uderzenie w struny (mechanizm młoteczkowy)","tagClass":"tag-peach","range":"A₂ – c⁵ (88 klawiszy • 27,5 – 4186 Hz)","tuning":"12-TET z rozciągniętym strojem (~230 strun)","role":"Uniwersalny lider klasyki, jazzu, popu i kompozycji","earTip":"Wyraźny, dynamiczny atak młoteczka, po którym następuje naturalne, długie wybrzmiewanie — od szeptu aż po potężne forte.","desc":"Filcowe młoteczki <strong>uderzają</strong> w mocno napięte stalowe struny (nawet 3 na jedną nutę!) i natychmiast odskakują, pozwalając im swobodnie drgać. Prawy <em>pedał sustain</em> podnosi wszystkie tłumiki naraz, wzbudzając bogaty rezonans sąsiednich strun.","demos":[{"label":"Fortepian (arpeggio z pedałem)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Klawesyn","tag":"Szarpnięcie struny (piórko / plektron)","tagClass":"tag-sage","range":"F₁ – f³","tuning":"Często historyczne stroje (Werckmeister / Vallotti)","role":"Barokowe basso continuo i srebrzysty atak","earTip":"Metalicznie srebrzyste, szybkie szarpnięcie z krótkim wybrzmieniem i niemal stałą głośnością — natychmiast barokowe.","desc":"Zamiast młoteczków malutkie piórko (dawniej krucze, dziś z delrynu) <strong>szarpie</strong> strunę podczas nacisku. Siła uderzenia niemal nie zmienia głośności — dynamikę buduje się rejestrami (4′, 8′, sprzęganiem manuałów) i gęstością faktury. Niezwykle bogaty w jasne alikwoty.","demos":[{"label":"Srebrzyste brzmienie klawesynu","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Organy piszczałkowe i fisharmonia","tag":"Aerofon (wiatrownica i głosy)","tagClass":"tag-lilac","range":"Pedał do 32′ (C₂ ≈ 16,4 Hz), głosy do 1′","tuning":"Piszczałki wargowe i języczkowe w stopażach","role":"Monumentalna polifonia z nieskończonym wybrzmieniem","earTip":"Dźwięk nie gaśnie po naciśnięciu klawisza, lecz stoi pełną mocą w przestrzeni, dopóki nie puścisz klawisza.","desc":"Klawisze manuałów i klawiatury nożnej otwierają wentyle, kierując sprężone powietrze do setek lub tysięcy piszczałek. <em>Piszczałki wargowe</em> brzmią jak flety, a <em>języczkowe</em> jak trąbki czy oboje. Dźwięk trwa z pełną mocą tak długo, jak długo trzymasz klawisz! <strong>Fisharmonia</strong> brzmi natomiast dzięki przelotowym metalowym stroikom – jak akordeon i harmonijka ustna.","demos":[{"label":"Organy piszczałkowe (pełna registracja)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes i stage piano","tag":"Elektromechaniczne kamertony","tagClass":"tag-peach","range":"73 do 88 klawiszy (E₁ – e⁴)","tuning":"Metalowe pręciki (tines) nad przetwornikami","role":"Jazz, neo-soul, ballady popowe i lo-fi","earTip":"Dzwoneczkowy, ciepły atak (niczym subtelne metalowe „pling”) nad miękkim tonem podstawowym, często z kołyszącym tremolem.","desc":"Legendarny <strong>Fender Rhodes</strong> uderza filcowo-gumowymi młoteczkami w metalowe kamertony (<em>tines</em>), zbierane elektromagnetycznie jak w gitarze elektrycznej. Grany cicho jest krystaliczny i aksamitny; mocniejszy atak wywołuje słynny ciepły „bark”. Nowoczesne stage piana odwzorowują Rhodesa, Wurlitzera i fortepian na scenie.","demos":[{"label":"Fender Rhodes (akord neo-soul)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 i Clavinet","tag":"Koła tonowe, drawbary i kult funku","tagClass":"tag-sage","range":"2 manuały + pedał basowy (C – c⁴)","tuning":"9 suwaków (drawbars) + głośnik Leslie","role":"Gospel, soul, trio jazzowe, funk i klasyczny rock","earTip":"Krótki perkusyjny klik klawisza przy starcie, kremowe alikwoty organowe i wirujący blask głośnika Leslie.","desc":"<strong>Hammond B3</strong> miesza za pomocą 9 suwaków (<em>drawbars</em>) sinusoidy generowane przez wirujące koła tonowe i przepuszcza je przez obrotową kolumnę <em>Leslie</em>. Elektromechaniczny <strong>Clavinet</strong> uderza gumowymi młoteczkami w prawdziwe struny — to zadziorny klasyk funku znany z nagrań Steviego Wondera.","demos":[{"label":"Drawbary Hammonda (akord jazzowy)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Akordeon i bandoneon","tag":"Stroiki przelotowe + miech","tagClass":"tag-lilac","range":"f – a³ (dyskant; basy brzmią niżej)","tuning":"Chóry stroikowe (często z lekkim odstrojeniem musette)","role":"Tango, chanson, muzyka świata, folk i muzyka nowa","earTip":"Ciepły, oddychający dźwięk miecha z drobnym falowaniem (tremolem) lekko rozstrojonych chórów stroików.","desc":"Rozciąganie i ściskanie <em>miecha</em> kieruje powietrze przez dziesiątki metalowych stroików. Podobnie jak na smyczkach, grający może wzmacniać dźwięk w trakcie jego trwania (crescendo na jednej nucie!). Wynaleziony w Niemczech <em>bandoneon</em> niesie tęskną duszę tanga.","demos":[{"label":"Akordeon (melodia musette)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Jeden klawisz, cztery światy fizyki w bezpośrednim porównaniu","facts":[{"title":"Obwiednia robi całą różnicę","text":"Posłuchaj tego samego akordu C-dur na czterech instrumentach poniżej: <em>fortepian</em> uderza i powoli gaśnie, <em>klawesyn</em> szarpie jasno i krótko, <em>organy</em> trzymają bez końca, a <em>Rhodes</em> śpiewa miękko i dzwoneczkowo."},{"title":"Dynamika z palców vs. z powietrza","text":"W fortepianie i Rhodesie głośność zależy od szybkości uderzenia w klawisz. W klawesynie i organach pełnię zmieniają rejestry, a w akordeonie — nacisk miecha."}],"demos":[{"label":"Fortepian (C-dur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Klawesyn (C-dur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Organy (C-dur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (C-dur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Szarpane i gitary","subtitle":"Nylon, stal, przetworniki, bas, harfa i szarpane instrumenty świata","intro":{"tag":"Impuls szarpnięcia","tagClass":"tag-sage","chip":"Wyraźny atak i naturalne wygaszanie","heading":"Miejsce szarpnięcia całkowicie zmienia barwę","body":"Szarpnięcie struny opuszkiem, paznokciem lub kostką wywołuje sprężysty atak, po którym wyższe alikwoty gasną szybciej niż ton podstawowy. Szarpnij przy samym <strong>mostku</strong> (<em>sul ponticello</em>) — usłyszysz metaliczny, ostry „twang”; szarpnij nad <strong>gryfem</strong> (<em>sul tasto</em>) — uzyskasz ciepło podobne do harfy."},"items":[{"name":"Gitara klasyczna (nylon) i akustyczna (stal)","tag":"Pudła rezonansowe","tagClass":"tag-peach","range":"E – h² (realnie • w nutach o oktawę wyżej)","tuning":"Standard: E – A – d – g – h – e¹","role":"Akompaniament akordowy, fingerstyle, flamenco i poezja śpiewana","earTip":"Nylon brzmi miękko, okrągło i drewniano; struny stalowe lśnią znacznie jaśniej, dłużej i bardziej metalicznie.","desc":"<em>Gitary klasyczne</em> ze strunami nylonowymi oczarowują miękkim ciepłem, przejrzystością głosów i wrażliwością na artykulację. <em>Akustyki stalowe</em> mają wyższy naciąg, błyszczącą górę i łatwo przebijają się w zespole.","demos":[{"label":"Gitara klasyczna (nylon, ciepła)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Gitara akustyczna (stal, jasna)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Gitara elektryczna i tor sygnału","tag":"Przetworniki magnetyczne + wzmacniacz","tagClass":"tag-lilac","range":"E – e³ (realnie • w nutach o oktawę wyżej; plus podciągnięcia i flageolety)","tuning":"E – A – d – g – h – e¹ (oraz obniżone stroje)","role":"Funkowe riffy, krystaliczny clean, crunch i śpiewne solówki","earTip":"Na kanale clean perli się krystalicznie i bezpośrednio; z przesterem alikwoty zagęszczają dźwięk w nośne riffy rockowe.","desc":"Elektryczna deska bez podłączenia ledwo szepcze w pokoju: cewki z magnesami (<em>przetworniki</em>) zamieniają ruch stalowej struny w sygnał elektryczny. <strong>Single-coile</strong> (Strat/Tele) dźwięczą szklisto i klarownie; podwójne <strong>humbuckery</strong> (Les Paul) tłumią brum i dają kremowy środek — rozkwitając przez lampowy wzmacniacz, overdrive, delay i reverb.","demos":[{"label":"Gitara elektryczna clean (akord kwartowy)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Gitara elektryczna overdrive (riff rockowy)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Gitara basowa (4-, 5-strunowa i bezprogowa)","tag":"Pomost między stopą a harmonią","tagClass":"tag-sage","range":"E₁ (lub H₂ w 5-strunowej) – g¹ (realnie • w nutach o oktawę wyżej)","tuning":"E₁ – A₁ – D – G","role":"Fundament groovu z perkusją, wsparcie basu w każdym gatunku","earTip":"Zwarty, klarowny atak oktawę pod gitarą — łączy rytm z prymami akordów.","desc":"Strojona identycznie jak kontrabas i o oktawę niżej od gitary, lecz progi gwarantują precyzyjną intonację. Palcami brzmi tłusto i okrągło; kostką przebija rockowy miks; <strong>slap &amp; pop</strong> (kciuk + szarpnięcie) rozpala funk, a bas <em>bezprogowy (fretless)</em> śpiewa płynnym wokalnym vibrato.","demos":[{"label":"Groove basu elektrycznego (oktawa i kwinta)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Harfa koncertowa (dwupedałowa)","tag":"47 strun i 7 podwójnych pedałów","tagClass":"tag-peach","range":"Ces₁ – ges⁴ (ponad 6,5 oktawy)","tuning":"Diatoniczna (czerwone = C, niebieskie/czarne = F)","role":"Lśniące glissanda, arpeggia i orkiestrowy blask","earTip":"Nieważkie, dzwoneczkowe perlenie z długim wybrzmieniem — niepowtarzalne w szybkich glissandach harfowych.","desc":"Każda z 47 strun harfy koncertowej odpowiada własnemu stopniowi diatonicznemu. Siedem pedałów nożnych o trzech położeniach (♭, ♮, ♯) błyskawicznie przestraja wszystkie oktawy danego dźwięku, dzięki czemu harfa może zagrać olśniewające glissando w obrębie jednego akordu.","demos":[{"label":"Glissando harfy (pentatonika)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolina i banjo","tag":"Kompaktowe barwy folkowe i akustyczne","tagClass":"tag-sage","range":"d – a³ (banjo od d, mandolina od g, ukulele od c¹)","tuning":"Ukulele: g¹–c¹–e¹–a¹ • Mandolina: jak skrzypce","role":"Słoneczny akompaniament, bluegrass, folk i indie pop","earTip":"Ukulele lekkie, wysokie i słoneczne; mandolina srebrzysta z podwójnym tremolem; banjo ostre i perkusyjne dzięki membranie bębnowej.","desc":"Hawajskie <strong>ukulele</strong> ma 4 miękkie nylonowe struny w stroju re-entrant (górna struna brzmi wysoko!). <strong>Mandolina</strong> używa czterech par stalowych strun strojonych jak skrzypce. W <strong>banjo</strong> mostek przekazuje drgania na naciągniętą membranę, dając ostry, bezpośredni twang.","demos":[{"label":"Ukulele (słoneczne szarpanie)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (sprężysty twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Szarpane instrumenty świata: oud, sitar i koto","tag":"Globalne tradycje strunowe","tagClass":"tag-lilac","range":"Ok. D – g² (zależnie od tradycji)","tuning":"Oud: bezprogowy (maqam) • Sitar: struny rezonansowe","role":"Arabska muzyka maqam, indyjskie ragi i klasyka japońska","earTip":"Oud brzmi ciepło, okrągło i drewniano bez progów; sitar wibruje bogactwem alikwotów nad dywanem strun rezonansowych.","desc":"Bezprogowy arabski <strong>oud</strong> jest historycznym przodkiem europejskiej lutni — gładka podstrunnica umożliwia ćwierćtony i neutralne tercje. Indyjski <strong>sitar</strong> posiada do 13 strun rezonansowych tworzących lśniącą poświatę, a japońskie <strong>koto</strong> szarpie 13 długich strun nad ruchomymi podstawkami.","demos":[{"label":"Oud (ciepła figura maqam)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Posłuchaj miejsca szarpnięcia: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (nad gryfem)","text":"Szarpnięcie bliżej środka struny wzmacnia ton podstawowy i ciepłe dolne alikwoty — brzmienie staje się okrągłe, dzwoneczkowe i miękkie."},{"title":"Sul ponticello (tuż przy mostku)","text":"Tuż przy mostku pobudzasz głównie wysokie alikwoty — ten sam dźwięk staje się jasny, metaliczny, smukły i bardzo wyrazisty."}],"demos":[{"label":"Sul tasto (miękko nad gryfem)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (jasno przy mostku)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektronika i studio","subtitle":"Syntezatory, FM, samplery, efekty i miks w DAW","intro":{"tag":"Sound design i produkcja","tagClass":"tag-sage","chip":"Elektrofonia i cyfra","heading":"Od fizycznego rezonansu do rzeźbienia fal dźwiękowych","body":"Instrumenty akustyczne zawdzięczają barwę drewnu, mosiądzowi lub skórze. Instrumenty elektroniczne zaczynają od czystego napięcia lub cyfrowej próbki — pozwalając precyzyjnie kształtować ilość alikwotów, szybkość ataku i ewolucję dźwięku w czasie."},"items":[{"name":"Syntezatory subtraktywne (analogowe i wirtualne)","tag":"Oscylator + Filtr + Obwiednia","tagClass":"tag-sage","range":"Całe słyszalne pasmo (od 20 Hz subbasu po ultragórę)","tuning":"Volt/Octave lub MIDI (aż po mikrotonalność)","role":"Potężne basy, melodyjne leady i ciepłe analogowe pady","earTip":"Gęsta, bogata w alikwoty barwa, która przez otwieranie i przymykanie filtra z rezonansem płynnie przechodzi z matowej w lśniącą.","desc":"Klasyczny schemat Minimooga: <strong>1. Oscylator (VCO)</strong> generuje surowe fale bogate w alikwoty — <em>piłę</em> (wszystkie składowe: tłusto i smyczkowo), <em>prostokąt/kwadrat</em> (kwadrat tylko nieparzyste, wąski impuls także parzyste — od pustego po nosowy) albo <em>trójkąt/sinus</em> (czysto). <strong>2. Filtr (VCF)</strong> rzeźbi jasność przez <em>Cutoff</em> i <em>Resonance</em>! <strong>3. Obwiednia (ADSR)</strong> steruje Attack, Decay, Sustain i Release.","demos":[{"label":"Lead z fali piłokształtnej (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filter sweep (cutoff + rezonans)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Ciepły pad analogowy","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"Synteza FM, wavetable i granularna","tag":"Cyfrowe pejzaże brzmień","tagClass":"tag-lilac","range":"Od szklanych dzwonków po żywe tekstury filmowe","tuning":"Precyzja próbkowa / mikrostrojenie","role":"Dzwoneczkowe piana lat 80., nowoczesny bas i ambient","earTip":"Krystaliczne, dzwoneczkowe lub metalicznie lśniące alikwoty, które błyskawicznie ewoluują w momencie ataku.","desc":"<strong>Synteza FM</strong> (kultowa Yamaha DX7) moduluje częstotliwość jednej fali drugą w paśmie audio — tworząc krystaliczne dzwony, wyraziste e-piana lat 80. i sprężyste basy slap nawet bez filtra. <strong>Wavetable</strong> płynnie morfuje między klatkami fal, a <strong>Synteza granularna</strong> tnie nagranie na mikro-ziarna (10–50 ms), tkając gęste chmury dźwięku.","demos":[{"label":"Dzwony FM / charakter DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Przestronny pad ambientowy","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplery, Mellotron i automaty perkusyjne (808 / 909 / MPC)","tag":"Sampling i sekwencer krokowy","tagClass":"tag-peach","range":"Pełna skala poprzez zmianę prędkości/resampling","tuning":"Chromatyczna gra z klawiatury i padów","role":"Hip-hop, house, techno, bity popowe i makiety orkiestrowe","earTip":"Linię subbasu 808 rozpoznasz po okrągłym, głębokim sinusoidalnym ciśnieniu z krótkim uderzeniem stopy na samym początku.","desc":"<strong>Sampler</strong> nagrywa dowolny dźwięk świata — chór, winylowy break, kroki — i mapuje na klawiaturę (pradziadkiem był taśmowy <em>Mellotron</em>!). Klasyczne maszyny jak Roland <em>TR-808</em> podarowały kultowe werble, klaski i cowbelle — a wydłużona sinusoidalna stopa 808 stała się basową melodią hip-hopu i trapu!","demos":[{"label":"Posłuchaj linii subbasu 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Efekty i kształtowanie brzmienia (reverb, delay, chorus, drive)","tag":"Przestrzeń, ruch i nasycenie","tagClass":"tag-lilac","range":"Za każdym sygnałem — akustycznym i elektronicznym","tuning":"Proporcja dry / wet","role":"Głębia przestrzeni, rytmiczne echa i charakter barwy","earTip":"Pogłos otula dźwięk miękkim ogonem sali; delay powtarza go wyraźnie jako rytmiczne echo.","desc":"Efekty dawno stały się osobnymi instrumentami: <strong>reverb (pogłos)</strong> symuluje pomieszczenia od pokoju po katedrę, <strong>delay (echo)</strong> tworzy rytmiczne powtórzenia, <strong>chorus i phaser</strong> wprowadzają falowanie mikroopóźnieniami, a <strong>saturacja / overdrive</strong> dokłada ciepłe alikwoty.","demos":[{"label":"Surowy (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Pogłos (reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Echo (delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, instrumenty wirtualne i miks studyjny","tag":"Nowoczesne studio w komputerze","tagClass":"tag-sage","range":"Kompletne cyfrowe środowisko produkcji","tuning":"Korekcja wysokości i automatyka w czasie rzeczywistym","role":"Kompozycja, aranżacja, miks i mastering","earTip":"Dobre miksy brzmią przejrzyście, bo korekcja EQ, kompresja i panorama dają każdemu brzmieniu własne miejsce.","desc":"Współczesne <em>Digital Audio Workstation (DAW)</em> mieści magnetofony wielośladowe, racki procesorów i całe wirtualne orkiestry na jednym ekranie. Przez <strong>MIDI</strong> sterujesz syntezatorami i bibliotekami orkiestrowymi; w miksie <strong>korektor (EQ)</strong> porządkuje pasma, <strong>kompresory</strong> panują nad dynamiką, a <strong>automatyka</strong> utrzymuje utwór żywym.","demos":[{"label":"Posłuchaj ciepłej warstwy synth","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"4 podstawowe elementy każdego syntezatora","facts":[{"title":"1. Oscylator (OSC)","text":"Dostarcza surową falę (sinus, trójkąt, piła, prostokąt) i określa wysokość oraz wyjściową liczbę alikwotów."},{"title":"2. Filtr (VCF)","text":"Rzeźbi jasność niczym dłuto: dolnoprzepustowy zdejmuje górę, a <em>rezonans</em> podbija punkt odcięcia."},{"title":"3. Obwiednia (ADSR)","text":"Wyznacza przebieg w czasie: <em>Attack</em> (narastanie), <em>Decay</em> (opadanie), <em>Sustain</em> (poziom podtrzymania), <em>Release</em> (wybrzmienie)."},{"title":"4. LFO (modulacja)","text":"Niesłyszalnie wolny oscylator (0,1–10 Hz), który rytmicznie porusza wysokością (vibrato), głośnością (tremolo) lub filtrem."}]}},"ensembles":{"title":"Orkiestry i zespoły","subtitle":"Dlaczego dziesiątki instrumentów naraz brzmią czytelnie zamiast zamienić się w ścianę hałasu","intro":{"tag":"Aranżacja i przestrzeń pasm","tagClass":"tag-peach","chip":"Dźwiękowy podział pracy","heading":"Sekret udanej orkiestracji: częstotliwość + rola","body":"Gdy 80 muzyków orkiestry lub 5 członków zespołu rockowego gra jednocześnie, każdy instrument musi zająć swoje własne <strong>pasmo częstotliwości</strong> (dół, środek, góra) oraz czytelną <strong>rolę rytmiczną lub harmoniczną</strong>. Wszystkie klasyczne składy wykrystalizowały się jako genialne rozwiązanie tej właśnie zagadki."},"items":[{"name":"Orkiestra symfoniczna (~70–100 muzyków)","tag":"4 klasyczne sekcje","tagClass":"tag-peach","range":"Od subbasu kontrabasów po blask piccolo (~29 Hz – > 4 kHz)","tuning":"Strój koncertowy a¹ = 440–443 Hz","role":"Maksymalna rozpiętość dynamiki i bogactwo barw","earTip":"Szeroki, nośny dywan smyczków jako podstawa, nad nim punktowe barwy drewna i promienne kulminacje blachy.","desc":"Dlaczego naprzeciw 50+ smyczkowców siedzi zaledwie 2–4 trąbki? Bo jedna trąbka potrafi przekrzyczeć dziesięć skrzypiec! Liczne smyczki tkają ciepłą ciągłą <em>kanwę</em>, solowe dęte drewniane rysują giętkie melodie, blacha buduje monumentalne kulminacje, a kotły i perkusja napędzają dramaturgię.","demos":[{"label":"Dywan smyczków + fanfara blachy","ensembleKey":"ens-orchestra"}]},{"name":"Muzyka kameralna (kwartet smyczkowy i kwintet dęty)","tag":"Przejrzystość solowa","tagClass":"tag-sage","range":"4–5 równoprawnych rozmówców","tuning":"Żywa adaptacyjna intonacja zespołowa","role":"Subtelny dialog głosów jak w chórze SATB","earTip":"Każdy pojedynczy głos da się śledzić jak na dłoni — niczym rozmowę czworga równorzędnych partnerów.","desc":"Klasyczny <strong>kwartet smyczkowy</strong> (2 skrzypiec, altówka, wiolonczela) idealnie odwzorowuje chór czterogłosowy: spójny jednorodny timbr, laserowa klarowność i żywy kontrapunkt. <strong>Kwintet dęty</strong> (flet, obój, klarnet, fagot + waltornia!) wybiera odwrotną drogę — pięć kontrastowych głosów, które miękko skleja ciepła waltornia.","demos":[{"label":"Kwartet smyczkowy (4 głosy wchodzą po kolei)","ensembleKey":"ens-quartet"}]},{"name":"Big-band i combo jazzowe","tag":"Sekcja rytmiczna vs. sekcja dęta","tagClass":"tag-lilac","range":"Gęste układy jazzowe (block voicings)","tuning":"Frazowanie swingowe i zawołanie–odpowiedź","role":"Sprężysty walking bass i bębny pod sekcją dętą","earTip":"Nieprzerwany swingowy puls talerza i walking basu pod precyzyjnymi, synkopowanymi wejściami sekcji dętej.","desc":"Big-band dzieli się na dwie drużyny: <strong>sekcja rytmiczna</strong> (perkusja, kontrabas/bas, fortepian, gitara) stale utrzymuje swing i harmonię, a <strong>sekcje dęte</strong> (5 saksofonów, 4 puzony, 4 trąbki) przerzucają się pełnymi akordowymi blokami (np. <em>Drop-2 voicings</em>) w energetycznym dialogu.","demos":[{"label":"Big-band (walking bass + sekcja dęta)","ensembleKey":"ens-bigband"}]},{"name":"Współczesny zespół pop, rock i funk","tag":"Skupione pasma brzmieniowe","tagClass":"tag-peach","range":"Od subbasowego fundamentu po powietrze wokalu","tuning":"Zazębiony „pocket” między stopą a basem","role":"Nośny groove, wyraziste riffy i miejsce na wokal","earTip":"Stopa i bas spajają dół, werbel wyznacza 2 i 4, a klawisze i gitary wypełniają środek, zostawiając przestrzeń dla wokalu.","desc":"<strong>Stopa + gitara basowa (lub 808)</strong> zazębiają się w niskim „pocket” (40–250 Hz). <strong>Werbel i hi-hat</strong> definiują ramę rytmiczną. <strong>Gitary, klawisze i syntezatory</strong> wypełniają środek (300 Hz – 3 kHz), zostawiając w zwrotkach otwarte okno dla <strong>głównego wokalu</strong> (1–4 kHz).","demos":[{"label":"Groove zespołu (perkusja + bas + piano)","ensembleKey":"ens-rockband"}]},{"name":"Chór i zespół wokalny (SATB)","tag":"Głosy jako instrument","tagClass":"tag-lilac","range":"Bas E do sopranu c³ (SATB)","tuning":"Elastyczna czysta intonacja bez stałych klawiszy","role":"Czyste stapianie akordów, tekst i ludzkie ciepło","earTip":"Płynne stopienie sopranu, altu, tenoru i basu — w śpiewie a cappella akordy brzmią często czyściej i jaśniej niż na klawiaturze.","desc":"Chór mieszany dzieli się jak kwartet smyczkowy na cztery głosy (<strong>sopran, alt, tenor, bas</strong>). Ponieważ ludzki głos dostraja wysokość płynnie, czyste tercje i kwinty stapiają się bez dudnień — szczególnie słyszalne w muzyce a cappella i barbershop.","demos":[{"label":"Chór SATB (bas → sopran)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Złote zasady przejrzystego brzmienia zespołowego","facts":[{"title":"Każdy ma własne piętro częstotliwości","text":"Gdy bas, lewa ręka pianisty i puzon grają jednocześnie gęste akordy poniżej 150 Hz, od razu robi się błoto. Dobra aranżacja czysto dzieli dół, środek i górę."},{"title":"Pytanie i odpowiedź (call & response)","text":"Zamiast grać wszyscy naraz, sekcje wymieniają się rolami: gdy wokal prowadzi melodię, dęte milczą — w przerwie wchodzi ich riff."},{"title":"Ustawienie sceniczne i panorama stereo","text":"W sali koncertowej cichsze smyczki siedzą z przodu, a głośna blacha i perkusja z tyłu; w studiu panorama stereo rozkłada instrumenty na lewo, środek i prawo."}]}}};
const MODES_ENCYCLOPEDIA_PL = [{"id":"lydian","name":"Lidyjski","family":"major","familyLabel":"Rodzina dur","brightness":"1 / 7 • Świetlisty i zawieszony","badgeClass":"badge-peach","rootLabel":"C","stammton":"4. modus gamy durowej (jak C-dur grane od dźwięku F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"C – C – C – P – C – C – P","charNote":"Podwyższona (zwiększona) kwarta (♯4, np. Fis w C)","vamp":"I – II (C – D)","desc":"Najjaśniejszy ze wszystkich siedmiu trybów diatonicznych. Podwyższenie 4. stopnia na ♯4 znosi klasyczne półtonowe tarcie z tercją wielką — dając lidyjskiemu brzmieniu unoszący się, marzycielski i filmowy charakter.","usage":"<strong>W muzyce:</strong> Ulubieniec kompozytorów filmowych dla scen zachwytu i fantastyki (John Williams <em>E.T.</em>, temat <em>Simpsonów</em>, Danny Elfman), wirtuozów gitary (Joe Satriani, Steve Vai) oraz jazzmanów nad akordami Maj7(♯11).","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Joński (Dur naturalny)","family":"major","familyLabel":"Rodzina dur","brightness":"2 / 7 • Równowaga i przejrzystość","badgeClass":"badge-sage","rootLabel":"C","stammton":"1. stopień — nasza codzienna gama durowa (C-dur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"C – C – P – C – C – C – P","charNote":"Czysta kwarta (4) + ostry dźwięk prowadzący (7 → 1)","vamp":"I – IV – V – I","desc":"Klasyczny dur. Tryton między IV a VII stopniem czysto ściąga się do prymy i tercji — dając niezawodną stabilność, jasność i poczucie zakończenia.","usage":"<strong>W muzyce:</strong> Fundament zachodniej harmonii funkcyjnej, symfonii klasycznych, pogodnych refrenów popowych i piosenek ludowych wszędzie tam, gdzie króluje radość i klarowność.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Miksolidyjski","family":"major","familyLabel":"Rodzina dur","brightness":"3 / 7 • Ziemisty i zadziorny","badgeClass":"badge-peach","rootLabel":"C","stammton":"5. modus gamy durowej (jak C-dur grane od dźwięku G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"C – C – P – C – C – P – C","charNote":"Obniżona (mała) septyma (♭7, np. B w skali od C)","vamp":"I – ♭VII (C – B)","desc":"Skala durowa, która zamieniła akademicki dźwięk prowadzący na swobodną ♭7 — od razu dodając bluesowego, zbuntowanego rockowego groovu.","usage":"<strong>W muzyce:</strong> Król klasycznego rocka, funku, muzyki celtyckiej i reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) oraz podstawowy tryb jazzowy dla akordów dominantowych (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorycki","family":"minor","familyLabel":"Rodzina moll","brightness":"4 / 7 • Aksamitny i groovujący","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2. modus gamy durowej (jak C-dur grane od dźwięku D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"C – P – C – C – C – P – C","charNote":"Podwyższony wielki VI stopień w molu (♮6, np. A w C-doryckiej)","vamp":"i – IV (Cm – F)","desc":"Dokładnie pośrodku skali jasności: tercja mała i mała septyma rozjaśnione ciepłą wielką sekstą (♮6). Stylowy, elegancki, bez ciężkiego patosu — czysty ruch naprzód.","usage":"<strong>W muzyce:</strong> Niekwestionowany mistrz funku, soulu, jazzu modalnego, rocka progresywnego oraz melodii ludowych (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd).","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eolski (Moll naturalny)","family":"minor","familyLabel":"Rodzina moll","brightness":"5 / 7 • Głęboki i liryczny","badgeClass":"badge-sage","rootLabel":"C","stammton":"6. modus gamy durowej (jak C-dur grane od dźwięku A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"C – P – C – C – P – C – C","charNote":"Seksta mała (♭6, np. As) + septyma mała (♭7)","vamp":"i – ♭VI – ♭VII (Cm – As – B)","desc":"Naturalna skala molowa. Obniżenie VI stopnia do ♭6 zaledwie o półton nad kwintą daje szlachetną głębię, dramatyzm i szczerą liryczną zadumę.","usage":"<strong>W muzyce:</strong> Wszechobecna w balladach rockowych, hitach pop (Adele, <em>All Along the Watchtower</em>), R&B i zwiastunach filmowych. W przeciwieństwie do jasnej doryckiej ♮6, eolska ♭6 miękko opada wzdychając do kwinty.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frygijski","family":"minor","familyLabel":"Rodzina moll","brightness":"6 / 7 • Mroczny i egzotyczny","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3. modus gamy durowej (jak C-dur grane od dźwięku E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"P – C – C – C – P – C – C","charNote":"Sekunda mała zaraz nad toniką (♭2, np. Des → C)","vamp":"i – ♭II (Cm – Des)","desc":"Ostry półton położony tuż nad dźwiękiem podstawowym błyskawicznie wprowadza klimat tajemnicy i hiszpańsko-bliskowschodniego żaru. Ta ♭2 przyciąga jak magnes z powrotem do toniki.","usage":"<strong>W muzyce:</strong> Dusza hiszpańskiego flamenco (z tercją wielką tworzy <em>skalę frygijską dominantową</em>), ciężki metal i djent (Metallica), mroczne bity trap oraz trzymające w napięciu thrillery.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokrycki","family":"minor","familyLabel":"Rodzina moll","brightness":"7 / 7 • Zmniejszony i niestabilny","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7. modus gamy durowej (jak C-dur grane od dźwięku H)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"P – C – C – P – C – C – C","charNote":"Kwinta zmniejszona (♭5, np. Ges) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Des)","desc":"Jedyna skala diatoniczna pozbawiona stabilnej kwinty czystej nad toniką. Sam akord toniki jest zmniejszony lub półzmniejszony (m7♭5), dając wrażenie braku gruntu pod stopami.","usage":"<strong>W muzyce:</strong> Rzadko spotykana jako samodzielna tonacja całego utworu (jak klimat <em>Army of Me</em> Björk lub prog-metal), lecz niezastąpiona w jazzie nad akordami półzmniejszonymi (iiø7 w molowym ii–V–i) i w kinie grozy.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Moll harmoniczny (Wariant bonusowy)","family":"variant","familyLabel":"Odmiana mola","brightness":"Dramatyczny • Klasyka, neoklasyka i Orient","badgeClass":"badge-peach","rootLabel":"C","stammton":"Moll naturalny z podwyższonym VII stopniem prowadzącym (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"C – P – C – C – P – 1½ – P","charNote":"Dźwięk prowadzący (septyma wielka, 7) + sekunda zwiększona (♭6 → 7, aż 3 półtony!)","vamp":"i – V7 (Cm – G7)","desc":"Łączy tęskną ♭6 mola naturalnego z ostrym dźwiękiem prowadzącym (7). Między nimi otwiera się dramatyczny skok półtoratonowy (♭6 → 7), od razu budząc skojarzenia z barokiem, tangiem czy muzyką Bliskiego Wschodu.","usage":"<strong>W muzyce:</strong> Dał molowi prawdziwą durową dominantę V7 (Bach, Mozart, flamenco, metal neoklasyczny jak Yngwie Malmsteen). Jego 5. stopień tworzy słynną <em>skalę frygijską dominantową</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Moll melodyczny (Moll jazzowy)","family":"variant","familyLabel":"Odmiana mola","brightness":"Gładki • Film noir, modern jazz i fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Prawie jak dur, tylko z obniżoną tercją (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"C – P – C – C – C – C – P","charNote":"Mała tercja ♭3 zestawiona z wysokimi ♮6 i 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Powstał historycznie w ruchu w górę, aby wygładzić duży skok mola harmonicznego (w klasyce przy zejściu w dół często wracał do odmiany naturalnej). Współczesny jazz używa podwyższonej formy w obie strony jako niezależnej skali.","usage":"<strong>W muzyce:</strong> Tajemnicze brzmienie kina noir (mMaj7) oraz skala-matka dla takich gwiazd jazzu jak tryb lidyjsko-dominantowy (4. stopień) i skala alterowana (7. stopień).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_PL = [{"id":"key-0","group":"neutral","sigBadge":"0 znaków","majorName":"C-dur","minorName":"a-moll","rootMidi":60,"minorMidi":57,"accidentalList":"Brak krzyżyków i bemoli (tylko białe klawisze)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° H°","instrumentTip":"Klasyczny punkt wyjścia na fortepianie, flecie prostym i w chórze"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G-dur","minorName":"e-moll","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fis (dźwięk prowadzący do G)","chords":"I G · ii Am · iii Hm · IV C · V D · vi Em · vii° Fis°","instrumentTip":"Ulubiona tonacja smyczkowców (puste struny G/D/A/E) i gitary akustycznej"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D-dur","minorName":"h-moll","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fis, Cis","chords":"I D · ii Em · iii Fism · IV G · V A · vi Hm · vii° Cis°","instrumentTip":"Lśniąca, uroczysta tonacja orkiestrowa (trąbki barokowe, skrzypce, wiolonczela)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A-dur","minorName":"fis-moll","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fis, Cis, Gis","chords":"I A · ii Hm · iii Cism · IV D · V E · vi Fism · vii° Gis°","instrumentTip":"Otwarta, nośna i wygodna na gitarze oraz smyczkach"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E-dur","minorName":"cis-moll","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fis, Cis, Gis, Dis","chords":"I E · ii Fism · iii Gism · IV A · V H · vi Cism · vii° Dis°","instrumentTip":"Domowa tonacja gitary elektrycznej, bluesa i klasycznego rocka (pusta basowa struna E)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"H-dur (= Ces-dur)","minorName":"gis-moll (= as-moll)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fis, Cis, Gis, Dis, Ais (enharmonicznie Ces-dur z 7♭)","chords":"I H · ii Cism · iii Dism · IV E · V Fis · vi Gism · vii° Ais°","instrumentTip":"Zaskakująco wygodna pod palcami na fortepianie — angażuje wszystkie 5 czarnych klawiszy"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fis-dur / Ges-dur","minorName":"dis-moll / es-moll","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fis, Cis, Gis, Dis, Ais, Eis) albo 6♭ (B, Es, As, Des, Ges, Ces)","chords":"I Fis/Ges · ii Gism/Asm · iii Aism/Bm · IV H/Ces · V Cis/Des · vi Dism/Esm · vii° Eis°/F°","instrumentTip":"Dokładnie naprzeciw C-dur na kole (biegun trytonu!). Skrzyżowanie enharmoniczne"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Des-dur (= Cis-dur)","minorName":"b-moll (= ais-moll)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: B, Es, As, Des, Ges (enharmonicznie Cis-dur z 7♯)","chords":"I Des · ii Esm · iii Fm · IV Ges · V As · vi Bm · vii° C°","instrumentTip":"Ulubiona tonacja romantycznych pianistów, soulu i ballad jazzowych"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"As-dur","minorName":"f-moll","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: B, Es, As, Des","chords":"I As · ii Bm · iii Cm · IV Des · V Es · vi Fm · vii° G°","instrumentTip":"Częsta w standardach jazzowych, orkiestrach dętych i R&B"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Es-dur","minorName":"c-moll","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: B, Es, As","chords":"I Es · ii Fm · iii Gm · IV As · V B · vi Cm · vii° D°","instrumentTip":"Heroiczna tonacja symfoniczna (Eroica Beethovena); ulubiona dla saksofonów altowych i dętych blaszanych"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"B-dur","minorName":"g-moll","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: B, Es","chords":"I B · ii Cm · iii Dm · IV Es · V F · vi Gm · vii° A°","instrumentTip":"Podstawowa tonacja big-bandów, trąbek, klarnetów i modern jazzu w stroju B"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F-dur","minorName":"d-moll","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: B (czyste H obniżone o półton do B)","chords":"I F · ii Gm · iii Am · IV B · V C · vi Dm · vii° E°","instrumentTip":"Ciepła, pastoralna barwa; bardzo wygodna dla waltorni, fletów i chórów"}];
const CIRCLE_OF_FIFTHS_PL_DATA = {"C":{"sig":"0 znaków","major":"C-dur","minor":"a-moll","enharmonic":"","acc":"Brak krzyżyków i bemoli (tylko białe klawisze fortepianu)","trick":"Punkt zerowy na godzinie 12 na tarczy: czyste dźwięki naturalne bez znaków służą za punkt odniesienia dla reszty koła.","vibe":"Otwarta, neutralna tonacja — idealna na start, do chóru i czytania a vista."},"G":{"sig":"1 krzyżyk (♯)","major":"G-dur","minor":"e-moll","enharmonic":"","acc":"1♯: Fis (dźwięk prowadzący do G)","trick":"Ostatni krzyżyk (Fis) + półton w górę = G-dur.","vibe":"Jasna i dźwięczna na gitarze akustycznej, smyczkach oraz w folku i popie."},"D":{"sig":"2 krzyżyki (♯)","major":"D-dur","minor":"h-moll","enharmonic":"","acc":"2♯: Fis, Cis","trick":"Ostatni krzyżyk = Cis → półton w górę = D-dur.","vibe":"Promienna, uroczysta tonacja smyczków orkiestrowych i rocka."},"A":{"sig":"3 krzyżyki (♯)","major":"A-dur","minor":"fis-moll","enharmonic":"","acc":"3♯: Fis, Cis, Gis","trick":"Ostatni krzyżyk = Gis → półton w górę = A-dur.","vibe":"Otwarta, ciepła i świetlista na gitarze, skrzypcach i w wokalu."},"E":{"sig":"4 krzyżyki (♯)","major":"E-dur","minor":"cis-moll","enharmonic":"","acc":"4♯: Fis, Cis, Gis, Dis","trick":"Ostatni krzyżyk = Dis → półton w górę = E-dur.","vibe":"Naturalne środowisko gitary elektrycznej, bluesa i klasycznego rocka."},"B":{"sig":"5 krzyżyków (♯) / 7♭","major":"H-dur","minor":"gis-moll","enharmonic":"Enharmonicznie: Ces-dur (7♭) / as-moll","acc":"5♯: Fis, Cis, Gis, Dis, Ais","trick":"Ostatni krzyżyk = Ais → półton w górę = H-dur.","vibe":"Zadziwiająco wygodnie leży pod dłonią na fortepianie dzięki wykorzystaniu wszystkich 5 czarnych klawiszy."},"F#":{"sig":"6 krzyżyków / 6 bemoli","major":"Fis-dur","minor":"dis / es-moll","enharmonic":"Most enharmoniczny na godzinie 6: Fis-dur (6♯) brzmi dokładnie tak samo jak Ges-dur (6♭: Ges–As–B–Ces–Des–Es–F).","acc":"6♯: Fis, Cis, Gis, Dis, Ais, Eis  (lub 6♭: B, Es, As, Des, Ges, Ces)","trick":"Naprzeciwko C-dur (biegun trytonu!): dalej wygodniej zazwyczaj czytać w zapisie bemolowym.","vibe":"Lśniąca, bogata barwa — uwielbiana w gospel, R&B i impresjonizmie."},"Db":{"sig":"5 bemoli (♭) / 7♯","major":"Des-dur","minor":"b-moll","enharmonic":"Enharmonicznie: Cis-dur (7♯) / ais-moll","acc":"5♭: B, Es, As, Des, Ges","trick":"Przedostatni bemol to Des → a więc to Des-dur!","vibe":"Aksamitne, romantyczne brzmienie dla pianistów jazzowych i ballad soulowych."},"Ab":{"sig":"4 bemole (♭)","major":"As-dur","minor":"f-moll","enharmonic":"","acc":"4♭: B, Es, As, Des","trick":"Przedostatni bemol = As → As-dur.","vibe":"Miękka i głęboka — klasyk standardów jazzowych, soulu i sekcji dętych."},"Eb":{"sig":"3 bemole (♭)","major":"Es-dur","minor":"c-moll","enharmonic":"","acc":"3♭: B, Es, As","trick":"Przedostatni bemol = Es → Es-dur.","vibe":"Szlachetna i heroiczna tonacja dla blachy, saksofonu altowego i symfonii."},"Bb":{"sig":"2 bemole (♭)","major":"B-dur","minor":"g-moll","enharmonic":"","acc":"2♭: B, Es","trick":"Przedostatni bemol = B → B-dur.","vibe":"Główna tonacja big-bandów, trąbek, klarnetów i modern jazzu."},"F":{"sig":"1 bemol (♭)","major":"F-dur","minor":"d-moll","enharmonic":"","acc":"1♭: B (czyste H obniżone do B)","trick":"Jedyna tonacja bemolowa do zapamiętania osobno: jeden bemol przy kluczu to zawsze F-dur.","vibe":"Ciepła, pastoralna barwa kochana przez chóry, waltornie i ballady folkowe."}};
const CIRCLE_ROLES_PL = {"major":{"I":"Tonika","ii":"Subd. II st.","iii":"Medianta","IV":"Subdominanta","V":"Dominanta","V7":"Dom. septym.","vi":"Moll równol.","vii°":"Prowadzący zmn."},"minor":{"i":"Tonika moll","ii°":"Zmniejszony","III":"Dur równol.","iv":"Subdom. moll","v":"Dom. natur.","V7":"Dom. harm. 7","VI":"Submedianta","VII":"Subtonika"}};
registerKnowledgeBundle("pl",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_PL,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_PL,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_PL,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_PL,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_PL,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_PL,"melodyReferenceCopy":MELODY_REFERENCE_COPY_PL,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_PL,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_PL,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_PL,"solfegeSteps":SOLFEGE_STEPS_PL,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_PL,"knowledgeArticles":KNOWLEDGE_ARTICLES_PL,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_PL,"physicsOvertones":PHYSICS_OVERTONES_PL,"categoryHelpGuides":CATEGORY_HELP_GUIDES_PL,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_PL,"instrumentModules":INSTRUMENT_MODULES_PL,"modesEncyclopedia":MODES_ENCYCLOPEDIA_PL,"keysCircleData":KEYS_CIRCLE_DATA_PL},"renderers":{"arranging":renderArrangingReferenceHTML_PL,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_PL,"instrumentModule":renderInstrumentModuleHTML_PL,"intervalNamingGuide":getIntervalNamingGuideHTML_PL,"keys":renderKeysReferenceHTML_PL,"modes":renderModesReferenceHTML_PL,"notation":renderNotationReferenceHTML_PL,"physics":renderPhysicsReferenceHTML_PL,"rhythmInstruments":renderRhythmInstrumentsHTML_PL,"rhythm":renderRhythmReferenceHTML_PL,"singAndPlay":renderSingAndPlayReferenceHTML_PL,"vocals":renderVocalsReferenceHTML_PL},"circleData":CIRCLE_OF_FIFTHS_PL_DATA,"circleRoles":CIRCLE_ROLES_PL});
