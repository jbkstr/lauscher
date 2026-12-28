// Lauscher • Wissen – references/interval-naming-guide
"use strict";

registerRenderers("intervalNamingGuide", {
  de: function() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Aktiv: P / G / k" : "Aktiv: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Systematik &amp; Kürzel</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Wie Intervalle benannt werden (Buchstabe + Zahl)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Jedes Intervall-Kürzel verrät dir zwei Dinge auf einmal: Die <strong>Zahl</strong> benennt den Schritt in der Tonleiter, der <strong>Buchstabe</strong> davor gibt die exakte Größe in Halbtönen an.</p>
        <ul class="k-physics-list">
          <li><strong>1. Die Zahl (<code>1</code>–<code>9</code>) zählt die Stammton-Schritte:</strong> Von <code>1</code> = Prime (selber Ton), <code>2</code> = Sekunde, <code>3</code> = Terz, <code>4</code> = Quarte, <code>5</code> = Quinte, <code>6</code> = Sexte, <code>7</code> = Septime, <code>8</code> = Oktave bis <code>9</code> = None.</li>
          <li><strong>2. Reine Intervalle (<code>P</code> = <em>Perfect</em>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> und <code>P8</code> gibt es nur einmal – sie schwingen in einfachen Zahlenverhältnissen ohne „groß“ oder „klein“.</li>
          <li><strong>3. Große &amp; kleine Intervalle (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Diese fünf Intervalle existieren jeweils in zwei Varianten mit genau <strong>1 Halbton Unterschied</strong>:<br>
            – <strong>Deutsch (<code>P / G / k</code>):</strong> großes <strong><code>G</code></strong> (<em>Groß</em>) für die weitere/hellere Form, kleines <strong><code>k</code></strong> (<em>klein</em>) für die einen Halbton engere Form (z. B. <code>G2</code> vs. <code>k2</code>, <code>G3</code> vs. <code>k3</code>).<br>
            – <strong>International (<code>P / M / m</code>):</strong> großes <strong><code>M</code></strong> (<em>Major</em>) vs. kleines <strong><code>m</code></strong> (<em>minor</em>) – hier entscheidet allein Groß- vs. Kleinschreibung über 1 Halbton und einen völlig anderen Charakter!</li>
          <li><strong>4. Tritonus (<code>TT</code>):</strong> Teilt die Oktave exakt bei <strong>6 Halbtönen</strong> zwischen <code>P4</code> und <code>P5</code> (übermäßige Quarte / verminderte Quinte).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktive Schreibweise:</strong> Sekunde: <code>${sym("m2")}</code> (1 HT) vs. <code>${sym("M2")}</code> (2 HT) · Terz: <code>${sym("m3")}</code> (3 HT) vs. <code>${sym("M3")}</code> (4 HT)</div>
          <div><strong>Umschalten:</strong> In den <strong>App-Einstellungen → Musikalische Schreibweise → Intervall-Namensgebung</strong> kannst du jederzeit zwischen <strong>Deutsch (P / G / k)</strong> und <strong>International (P / M / m)</strong> wechseln.</div>
        </div>
      </div>
    </details>
  `;
},
  en: function getIntervalNamingGuideHTML_EN() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Active: P / G / k" : "Active: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Naming &amp; Symbols</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>How Interval Symbols Work (Letter + Number)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Every interval shorthand packs two facts into two characters: the <strong>number</strong> counts scale-letter steps, while the <strong>prefix letter</strong> defines its exact semitone size.</p>
        <ul class="k-physics-list">
          <li><strong>1. The Number (<code>1</code>–<code>9</code>) Counts Scale Steps:</strong> From <code>1</code> = Unison (same note), <code>2</code> = 2nd, <code>3</code> = 3rd, <code>4</code> = 4th, <code>5</code> = 5th, <code>6</code> = 6th, <code>7</code> = 7th, <code>8</code> = Octave up to <code>9</code> = 9th.</li>
          <li><strong>2. Perfect Intervals (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code>, and <code>P8</code> occur in only one pure form — open, stable frequency ratios with no major/minor split.</li>
          <li><strong>3. Major &amp; Minor Pairs (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> These five sizes come in two shades separated by <strong>1 semitone</strong>:<br>
            – <strong>International (<code>P / M / m</code>):</strong> uppercase <strong><code>M</code></strong> (<em>Major</em>) marks the wider, brighter interval; lowercase <strong><code>m</code></strong> (<em>minor</em>) sits 1 semitone closer (e.g., <code>M3</code> vs. <code>m3</code>). Case matters completely here!<br>
            – <strong>German (<code>P / G / k</code>):</strong> uppercase <strong><code>G</code></strong> (<em>Groß</em> = major) vs. lowercase <strong><code>k</code></strong> (<em>klein</em> = minor, e.g., <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritone (<code>TT</code>):</strong> Splits the octave cleanly in half at <strong>6 semitones</strong> right between <code>P4</code> and <code>P5</code> (augmented 4th / diminished 5th).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Active Symbols:</strong> 2nds: <code>${sym("m2")}</code> (1 ST) vs. <code>${sym("M2")}</code> (2 ST) · 3rds: <code>${sym("m3")}</code> (3 ST) vs. <code>${sym("M3")}</code> (4 ST)</div>
          <div><strong>Customize:</strong> Switch anytime between <strong>International (P / M / m)</strong> and <strong>German (P / G / k)</strong> in <strong>App Settings → Musical Notation → Interval Naming</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  nl: function getIntervalNamingGuideHTML_NL() {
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
},
  da: function getIntervalNamingGuideHTML_DA() {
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
},
  no: function getIntervalNamingGuideHTML_NO() {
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
},
  fr: function getIntervalNamingGuideHTML_FR() {
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const schemeBadge = useGerman ? "Actif : P / G / k" : "Actif : P / M / m";
  const m2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2";
  const M2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2";
  const m3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3";
  const M3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Abréviations &amp; Noms</span>
            <span class="k-ratio-chip">${schemeBadge}</span>
          </div>
          <h4>Comment lire la notation abrégée (Lettre + Chiffre)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Chaque code d’intervalle concentre deux informations en deux caractères : le <strong>chiffre</strong> indique le nombre de degrés de la gamme, et la <strong>lettre</strong> précise la largeur exacte en demi-tons.</p>
        <ul class="k-physics-list">
          <li><strong>1. Le chiffre (<code>1</code>–<code>9</code>) compte les noms de notes :</strong> De <code>1</code> = Unisson (même note), <code>2</code> = Seconde, <code>3</code> = Tierce, <code>4</code> = Quarte, <code>5</code> = Quinte, <code>6</code> = Sixte, <code>7</code> = Septième, <code>8</code> = Octave jusqu’à <code>9</code> = Neuvième.</li>
          <li><strong>2. Intervalles justes (<code>P</code>) :</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> et <code>P8</code> n’existent que sous une seule forme pure (<em>Perfect</em> / Juste) — pas de variante majeure ou mineure.</li>
          <li><strong>3. Paires Majeur &amp; mineur (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>) :</strong> Ces cinq intervalles existent en deux nuances écartées d’<strong>1 demi-ton</strong> :<br>
            – <strong>International (<code>P / M / m</code>) :</strong> <strong><code>M</code></strong> majuscule (<em>Major</em> / Majeur) désigne le grand intervalle lumineux ; <strong><code>m</code></strong> minuscule (<em>minor</em> / mineur) mesure 1 demi-ton de moins (ex. <code>M3</code> vs <code>m3</code>). La minuscule change donc tout !<br>
            – <strong>Allemand (<code>P / G / k</code>) :</strong> <strong><code>G</code></strong> majuscule (<em>Groß</em> = majeur) vs <strong><code>k</code></strong> minuscule (<em>klein</em> = mineur, ex. <code>G3</code> vs <code>k3</code>).</li>
          <li><strong>4. Triton (<code>TT</code>) :</strong> Coupe exactement l’octave en deux à <strong>6 demi-tons</strong>, pile entre <code>P4</code> et <code>P5</code> (quarte augmentée / quinte diminuée).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Symboles actifs :</strong> 2des : <code>${m2}</code> (1 DT) vs <code>${M2}</code> (2 DT) · 3ces : <code>${m3}</code> (3 DT) vs <code>${M3}</code> (4 DT)</div>
          <div><strong>Personnaliser :</strong> Bascule librement entre <strong>International (P / M / m)</strong> et <strong>Allemand (P / G / k)</strong> dans <strong>Paramètres → Notation musicale → Noms des intervalles</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  es: function getIntervalNamingGuideHTML_ES() {
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const schemeBadge = useGerman ? "Activo: P / G / k" : "Activo: P / M / m";
  const m2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2";
  const M2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2";
  const m3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3";
  const M3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Abreviaturas &amp; nombres</span>
            <span class="k-ratio-chip">${schemeBadge}</span>
          </div>
          <h4>Cómo leer la notación abreviada (letra + número)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Cada código de intervalo concentra dos informaciones en dos caracteres: el <strong>número</strong> indica la cantidad de grados de la escala y la <strong>letra</strong> precisa la anchura exacta en semitonos.</p>
        <ul class="k-physics-list">
          <li><strong>1. El número (<code>1</code>–<code>9</code>) cuenta los nombres de nota:</strong> Desde <code>1</code> = unísono (la misma nota), <code>2</code> = segunda, <code>3</code> = tercera, <code>4</code> = cuarta, <code>5</code> = quinta, <code>6</code> = sexta, <code>7</code> = séptima, <code>8</code> = octava, hasta <code>9</code> = novena.</li>
          <li><strong>2. Intervalos justos (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> y <code>P8</code> solo existen en una forma pura (<em>Perfect</em> / justa): sin variante mayor ni menor.</li>
          <li><strong>3. Parejas mayor &amp; menor (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Estos cinco intervalos existen en dos matices separados por <strong>1 semitono</strong>:<br>
            – <strong>Internacional (<code>P / M / m</code>):</strong> la <strong><code>M</code></strong> mayúscula (<em>Major</em> / mayor) designa el intervalo grande y luminoso; la <strong><code>m</code></strong> minúscula (<em>minor</em> / menor) mide 1 semitono menos (p. ej., <code>M3</code> vs. <code>m3</code>). ¡La minúscula lo cambia todo!<br>
            – <strong>Alemán (<code>P / G / k</code>):</strong> <strong><code>G</code></strong> mayúscula (<em>Groß</em> = mayor) vs. <strong><code>k</code></strong> minúscula (<em>klein</em> = menor, p. ej., <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritono (<code>TT</code>):</strong> Divide la octava exactamente en dos a <strong>6 semitonos</strong>, justo entre <code>P4</code> y <code>P5</code> (cuarta aumentada / quinta disminuida).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Símbolos activos:</strong> 2.as: <code>${m2}</code> (1 st) vs. <code>${M2}</code> (2 st) · 3.as: <code>${m3}</code> (3 st) vs. <code>${M3}</code> (4 st)</div>
          <div><strong>Personalizar:</strong> Alterna libremente entre <strong>Internacional (P / M / m)</strong> y <strong>Alemán (P / G / k)</strong> en <strong>Ajustes → Notación musical → Nombres de los intervalos</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  it: function getIntervalNamingGuideHTML_IT() {
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const schemeBadge = useGerman ? "Attivo: P / G / k" : "Attivo: P / M / m";
  const m2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2";
  const M2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2";
  const m3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3";
  const M3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Abbreviazioni &amp; nomi</span>
            <span class="k-ratio-chip">${schemeBadge}</span>
          </div>
          <h4>Come leggere la notazione abbreviata (lettera + numero)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Ogni codice di intervallo concentra due informazioni in due caratteri: il <strong>numero</strong> indica quanti gradi della scala copre e la <strong>lettera</strong> precisa l’ampiezza esatta in semitoni.</p>
        <ul class="k-physics-list">
          <li><strong>1. Il numero (<code>1</code>–<code>9</code>) conta i nomi delle note:</strong> Da <code>1</code> = unisono (la stessa nota), <code>2</code> = seconda, <code>3</code> = terza, <code>4</code> = quarta, <code>5</code> = quinta, <code>6</code> = sesta, <code>7</code> = settima, <code>8</code> = ottava, fino a <code>9</code> = nona.</li>
          <li><strong>2. Intervalli giusti (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> e <code>P8</code> esistono in una sola forma pura (<em>Perfect</em> / giusto): nessuna variante maggiore o minore.</li>
          <li><strong>3. Coppie maggiore &amp; minore (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Questi cinque intervalli esistono in due sfumature distanti <strong>1 semitono</strong>:<br>
            – <strong>Internazionale (<code>P / M / m</code>):</strong> la <strong><code>M</code></strong> maiuscola (<em>Major</em> / maggiore) indica l’intervallo grande e luminoso; la <strong><code>m</code></strong> minuscola (<em>minor</em> / minore) misura 1 semitono in meno (ad es. <code>M3</code> vs. <code>m3</code>). La minuscola cambia tutto!<br>
            – <strong>Tedesco (<code>P / G / k</code>):</strong> <strong><code>G</code></strong> maiuscola (<em>Groß</em> = maggiore) vs. <strong><code>k</code></strong> minuscola (<em>klein</em> = minore, ad es. <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Tritono (<code>TT</code>):</strong> Divide l’ottava esattamente a metà a <strong>6 semitoni</strong>, proprio tra <code>P4</code> e <code>P5</code> (quarta aumentata / quinta diminuita).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Simboli attivi:</strong> Seconde: <code>${m2}</code> (1 st) vs. <code>${M2}</code> (2 st) · Terze: <code>${m3}</code> (3 st) vs. <code>${M3}</code> (4 st)</div>
          <div><strong>Personalizza:</strong> Passa liberamente tra <strong>Internazionale (P / M / m)</strong> e <strong>Tedesco (P / G / k)</strong> in <strong>Impostazioni → Notazione musicale → Nomi degli intervalli</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  pl: function getIntervalNamingGuideHTML_PL() {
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
},
  cs: function getIntervalNamingGuideHTML_CS() {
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
},
  tr: function getIntervalNamingGuideHTML_TR() {
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const schemeBadge = useGerman ? "Aktif: P / G / k" : "Aktif: P / M / m";
  const m2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2";
  const M2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2";
  const m3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3";
  const M3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Kısaltmalar &amp; adlar</span>
            <span class="k-ratio-chip">${schemeBadge}</span>
          </div>
          <h4>Kısaltılmış gösterim nasıl okunur (harf + rakam)?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Her aralık kodu iki karakterde iki bilgiyi toplar: <strong>rakam</strong> kaç dizi derecesi kapladığını, <strong>harf</strong> ise yarım ton cinsinden tam genişliği belirtir.</p>
        <ul class="k-physics-list">
          <li><strong>1. Rakam (<code>1</code>–<code>9</code>) nota adlarını sayar:</strong> <code>1</code> = birli/ünison (aynı nota), <code>2</code> = ikili, <code>3</code> = üçlü, <code>4</code> = dörtlü, <code>5</code> = beşli, <code>6</code> = altılı, <code>7</code> = yedili, <code>8</code> = sekizli/oktav ve <code>9</code> = dokuzlu.</li>
          <li><strong>2. Tam aralıklar (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> ve <code>P8</code> yalnızca tek bir saf biçimde bulunur (<em>Perfect</em> / tam): büyük veya küçük varyantları yoktur.</li>
          <li><strong>3. Büyük &amp; küçük çiftler (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Bu beş aralık birbirinden <strong>1 yarım ton</strong> farklı iki renkte bulunur:<br>
            – <strong>Uluslararası (<code>P / M / m</code>):</strong> büyük <strong><code>M</code></strong> (<em>Major</em> / büyük) geniş ve parlak aralığı; küçük <strong><code>m</code></strong> (<em>minor</em> / küçük) ise 1 yarım ton daha dar aralığı gösterir (ör. <code>M3</code> vs. <code>m3</code>). Büyük/küçük harf her şeyi değiştirir!<br>
            – <strong>Almanca (<code>P / G / k</code>):</strong> büyük <strong><code>G</code></strong> (<em>Groß</em> = büyük) vs. küçük <strong><code>k</code></strong> (<em>klein</em> = küçük, ör. <code>G3</code> vs. <code>k3</code>).</li>
          <li><strong>4. Triton (<code>TT</code>):</strong> Oktavı <strong>6 yarım tonda</strong> tam ortadan ikiye böler, <code>P4</code> ile <code>P5</code>'in tam ortasındadır (artık dörtlü / eksik beşli).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Aktif semboller:</strong> İkililer: <code>${m2}</code> (1 yt) vs. <code>${M2}</code> (2 yt) · Üçlüler: <code>${m3}</code> (3 yt) vs. <code>${M3}</code> (4 yt)</div>
          <div><strong>Özelleştir:</strong> <strong>Ayarlar → Müzik Notasyonu → Aralık Adları</strong> altından <strong>Uluslararası (P / M / m)</strong> ile <strong>Almanca (P / G / k)</strong> arasında özgürce geçiş yap.</div>
        </div>
      </div>
    </details>
  `;
},
  uk: function getIntervalNamingGuideHTML_UK() {
  const isDeNotation = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : false;
  const sym = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol : k => k;
  const activeLabel = isDeNotation ? "Німецька (P / G / k)" : "Міжнародна (P / M / m)";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Назви й скорочення</span>
            <span class="k-ratio-chip">Активно: ${activeLabel}</span>
          </div>
          <h4>Як працюють позначення інтервалів (Літера + Цифра)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Кожне коротке позначення кодує два факти у двох знаках: <strong>цифра</strong> рахує кількість ступенів від основної ноти, а <strong>літера перед нею</strong> уточнює точну ширину в півтонах.</p>
        <ul class="k-physics-list">
          <li><strong>1. Цифра (<code>1</code>–<code>9</code>) рахує ступені гами:</strong> Від <code>1</code> = Прима (той самий тон), <code>2</code> = Секунда, <code>3</code> = Терція, <code>4</code> = Кварта, <code>5</code> = Квінта, <code>6</code> = Секста, <code>7</code> = Септима, <code>8</code> = Октава до <code>9</code> = Нона.</li>
          <li><strong>2. Чисті інтервали (<code>P</code> = <em>Perfect</em>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> та <code>P8</code> існують в одному чистому вигляді — без поділу на великий чи малий, у максимально відкритих пропорціях.</li>
          <li><strong>3. Великі та малі пари (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Кожен із цих п’яти інтервалів має два варіанти з різницею в <strong>1 півтон</strong>:<br>
            – <strong>Міжнародна (<code>P / M / m</code>):</strong> велика <strong><code>M</code></strong> (<em>Major</em>) позначає ширший, світліший інтервал; мала <strong><code>m</code></strong> (<em>minor</em>) на 1 півтон вужча (напр., <code>M3</code> проти <code>m3</code>). Тут велика чи мала літера вирішує все!<br>
            – <strong>Німецька (<code>P / G / k</code>):</strong> велика <strong><code>G</code></strong> (<em>Groß</em> = великий) проти малої <strong><code>k</code></strong> (<em>klein</em> = малий, напр., <code>G3</code> проти <code>k3</code>).</li>
          <li><strong>4. Тритон (<code>TT</code>):</strong> Ділить октаву точно навпіл на <strong>6 півтонів</strong> між <code>P4</code> та <code>P5</code> (збільшена кварта / зменшена квінта).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Активні скорочення:</strong> Секунди: <code>${sym("m2")}</code> (1 пт) проти <code>${sym("M2")}</code> (2 пт) · Терції: <code>${sym("m3")}</code> (3 пт) проти <code>${sym("M3")}</code> (4 пт)</div>
          <div><strong>Перемикач:</strong> У <strong>Налаштуваннях → Мова та нотація → Музична нотація → Назви інтервалів</strong> будь-коли перемикайся між <strong>Міжнародними (P / M / m)</strong> та <strong>Німецькими (P / G / k)</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  ur: function getIntervalNamingGuideHTML_UR() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : false;
  const activeSchemeLabel = useGerman ? "فعال: P / G / k" : "فعال: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">نام اور علامتیں</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>انٹرول کی علامتیں کیسے کام کرتی ہیں (حرف + عدد)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>ہر انٹرول مخفف دو حرفوں میں دو باتیں سمو دیتا ہے: <strong>عدد</strong> اسکیل کے حروف گنتا ہے، اور <strong>پہلا حرف</strong> سیمی ٹون کی درست قسم بتاتا ہے۔</p>
        <ul class="k-physics-list">
          <li><strong>1. عدد (<code>1</code>–<code>9</code>) اسکیل کے قدم گنتا ہے:</strong> <code>1</code> = یونی سن، <code>2</code> = سیکنڈ، <code>3</code> = تھرڈ، <code>4</code> = فورتھ، <code>5</code> = ففتھ، <code>6</code> = سکستھ، <code>7</code> = سیونتھ، <code>8</code> = آکٹیو تا <code>9</code> = نائنتھ۔</li>
          <li><strong>2. پرفیکٹ انٹرولز (<code>P</code>):</strong> <code>P1</code>, <code>P4</code>, <code>P5</code> اور <code>P8</code> صرف ایک خالص شکل میں آتے ہیں — ان میں میجر/مائنر نہیں ہوتا۔</li>
          <li><strong>3. میجر اور مائنر جوڑے (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong><br>
            – <strong>عالمی نظام (<code>P / M / m</code>):</strong> بڑا حرف <strong><code>M</code></strong> (<em>Major</em>) چوڑے/روشن سُر کے لیے اور چھوٹا <strong><code>m</code></strong> (<em>minor</em>) 1 سیمی ٹون کم کے لیے آتا ہے۔ چھوٹے بڑے حرف کا فرق اہم ہے!<br>
            – <strong>جرمن نظام (<code>P / G / k</code>):</strong> بڑا <strong><code>G</code></strong> (<em>Groß</em>) بمقابلہ چھوٹا <strong><code>k</code></strong> (<em>klein</em>)۔</li>
          <li><strong>4. ٹرائی ٹون (<code>TT</code>):</strong> عین <strong>6 سیمی ٹونز</strong> پر آکٹیو کو آدھا کاٹتا ہے۔</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>موجودہ علامتیں:</strong> سیکنڈز: <code>${sym("m2")}</code> (1 ST) بمقابلہ <code>${sym("M2")}</code> (2 ST) · تھرڈز: <code>${sym("m3")}</code> (3 ST) بمقابلہ <code>${sym("M3")}</code> (4 ST)</div>
          <div><strong>تبدیلی:</strong> <strong>ایپ کی ترتیبات ← موسیقی کی تحریر ← انٹرول کے مخففات</strong> میں کسی بھی وقت بدلیں۔</div>
        </div>
      </div>
    </details>
  `;
},
  ar: function getIntervalNamingGuideHTML_AR() {
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const schemeBadge = useGerman ? "النشط: P / G / k" : "النشط: P / M / m";
  const m2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2";
  const M2 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2";
  const m3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3";
  const M3 = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">الاختصارات والأسماء</span>
            <span class="k-ratio-chip">${schemeBadge}</span>
          </div>
          <h4>كيف تقرأ الرموز المختصرة للمسافات (حرف + رقم)؟</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>يجمع كل رمز مسافة معلومتين في محرفين: يحدد <strong>الرقم</strong> عدد درجات السلم التي يغطيها، ويحدد <strong>الحرف</strong> العرض الدقيق بأنصاف الأبعاد.</p>
        <ul class="k-physics-list">
          <li><strong>1. الرقم (<code>1</code>–<code>9</code>) يعدّ أسماء النغمات:</strong> <code>1</code> = تطابق (النغمة نفسها)، <code>2</code> = ثانية، <code>3</code> = ثالثة، <code>4</code> = رابعة، <code>5</code> = خامسة، <code>6</code> = سادسة، <code>7</code> = سابعة، <code>8</code> = أوكتاف، و<code>9</code> = تاسعة.</li>
          <li><strong>2. المسافات التامة (<code>P</code>):</strong> توجد <code>P1</code> و<code>P4</code> و<code>P5</code> و<code>P8</code> في صورة صافية واحدة فقط (<em>Perfect</em> / تامة): بلا تنويع كبير أو صغير.</li>
          <li><strong>3. أزواج الكبير والصغير (<code>2</code>، <code>3</code>، <code>6</code>، <code>7</code>، <code>9</code>):</strong> تأتي هذه المسافات الخمس بلونين يختلفان بـ<strong>نصف بُعد واحد</strong>:<br>
            – <strong>النظام الدولي (<code>P / M / m</code>):</strong> الحرف الكبير <strong><code>M</code></strong> (<em>Major</em> / كبير) للمسافة الأوسع والأكثر إشراقاً؛ والحرف الصغير <strong><code>m</code></strong> (<em>minor</em> / صغير) للمسافة الأضيق بنصف بُعد (مثل <code>M3</code> مقابل <code>m3</code>). حالة الحرف حاسمة هنا!<br>
            – <strong>النظام الألماني (<code>P / G / k</code>):</strong> الحرف الكبير <strong><code>G</code></strong> (<em>Groß</em> = كبير) مقابل الحرف الصغير <strong><code>k</code></strong> (<em>klein</em> = صغير، مثل <code>G3</code> مقابل <code>k3</code>).</li>
          <li><strong>4. الترايتون (<code>TT</code>):</strong> يشطر الأوكتاف تماماً من المنتصف عند <strong>6 أنصاف أبعاد</strong>، بين <code>P4</code> و<code>P5</code> مباشرة (رابعة زائدة / خامسة ناقصة).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>الرموز النشطة:</strong> الثانيات: <code>${m2}</code> (1 نصف بُعد) مقابل <code>${M2}</code> (نصفا بُعد) · الثالثات: <code>${m3}</code> (3 أنصاف) مقابل <code>${M3}</code> (4 أنصاف)</div>
          <div><strong>التخصيص:</strong> بدّل في أي وقت بين <strong>الدولي (P / M / m)</strong> و<strong>الألماني (P / G / k)</strong> من <strong>الإعدادات → التدوين الموسيقي → تسمية المسافات</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  sv: function getIntervalNamingGuideHTML_SV() {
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
},
  el: function getIntervalNamingGuideHTML_EL() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Ενεργό: P / G / k" : "Ενεργό: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Ονόματα και σύμβολα</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Πώς διαβάζονται τα σύμβολα διαστημάτων (γράμμα + αριθμός)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Κάθε σύμβολο διαστήματος χωρά δύο πληροφορίες σε δύο χαρακτήρες: ο <strong>αριθμός</strong> μετρά τα βήματα στην κλίμακα και το <strong>γράμμα</strong> μπροστά ορίζει το ακριβές μέγεθος σε ημιτόνια.</p>
        <ul class="k-physics-list">
          <li><strong>1. Ο αριθμός (<code>1</code>–<code>9</code>) μετρά βήματα της κλίμακας:</strong> Από <code>1</code> = ταυτοφωνία (ίδια νότα), <code>2</code> = δευτέρα, <code>3</code> = τρίτη, <code>4</code> = τετάρτη, <code>5</code> = πέμπτη, <code>6</code> = έκτη, <code>7</code> = εβδόμη, <code>8</code> = οκτάβα ως <code>9</code> = ενάτη.</li>
          <li><strong>2. Καθαρά διαστήματα (<code>P</code>):</strong> Τα <code>P1</code>, <code>P4</code>, <code>P5</code> και <code>P8</code> υπάρχουν μόνο σε μία καθαρή μορφή, με ανοιχτές, σταθερές αναλογίες και χωρίς χωρισμό σε μεγάλα και μικρά.</li>
          <li><strong>3. Ζευγάρια μεγάλων και μικρών (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> Αυτά τα πέντε μεγέθη έχουν δύο αποχρώσεις που απέχουν <strong>1 ημιτόνιο</strong>:<br> – <strong>Διεθνή (<code>P / M / m</code>):</strong> το κεφαλαίο <strong><code>M</code></strong> (<em>major</em>) δείχνει το μεγάλο, πιο φωτεινό διάστημα, το πεζό <strong><code>m</code></strong> (<em>minor</em>) το μικρό, 1 ημιτόνιο πιο στενό (π.χ. <code>M3</code> και <code>m3</code>). Εδώ τα κεφαλαία και τα πεζά κάνουν όλη τη διαφορά!<br> – <strong>Γερμανικά (<code>P / G / k</code>):</strong> κεφαλαίο <strong><code>G</code></strong> (<em>groß</em> = μεγάλο) και πεζό <strong><code>k</code></strong> (<em>klein</em> = μικρό, π.χ. <code>G3</code> και <code>k3</code>).</li>
          <li><strong>4. Τρίτονο (<code>TT</code>):</strong> Χωρίζει την οκτάβα ακριβώς στη μέση, με <strong>6 ημιτόνια</strong>, ανάμεσα σε <code>P4</code> και <code>P5</code> (αυξημένη τετάρτη / ελαττωμένη πέμπτη).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Ενεργά σύμβολα:</strong> δευτέρες: <code>${sym("m2")}</code> (1 ημ.) και <code>${sym("M2")}</code> (2 ημ.) · τρίτες: <code>${sym("m3")}</code> (3 ημ.) και <code>${sym("M3")}</code> (4 ημ.)</div>
          <div><strong>Προσαρμογή:</strong> Ανάμεσα σε <strong>διεθνή (P / M / m)</strong> και <strong>γερμανική (P / G / k)</strong> γραφή αλλάζεις όποτε θέλεις στις <strong>Ρυθμίσεις εφαρμογής → Μουσική γραφή → Ονομασία διαστημάτων</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  fi: function getIntervalNamingGuideHTML_FI() {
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
},
  pt: function getIntervalNamingGuideHTML_PT() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "Ativo: 5J / 3M / 3m" : "Ativo: P5 / M3 / m3";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">Nomes &amp; símbolos</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>Como funcionam as abreviaturas dos intervalos (número + letra)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>Cada abreviatura junta duas informações em dois caracteres: o <strong>número</strong> conta os nomes de notas da escala, e a <strong>letra</strong> define o tamanho exato em semitons.</p>
        <ul class="k-physics-list">
          <li><strong>1. O número (<code>1</code>–<code>9</code>) conta os graus da escala:</strong> de <code>1</code> = uníssono (mesma nota), <code>2</code> = segunda, <code>3</code> = terça, <code>4</code> = quarta, <code>5</code> = quinta, <code>6</code> = sexta, <code>7</code> = sétima, <code>8</code> = oitava até <code>9</code> = nona.</li>
          <li><strong>2. Intervalos justos (<code>J</code>, internacional <code>P</code>):</strong> <code>1J</code>, <code>4J</code>, <code>5J</code> e <code>8J</code> existem em uma só forma pura: proporções abertas e estáveis, sem divisão em maior e menor.</li>
          <li><strong>3. Pares maior &amp; menor (<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> esses cinco tamanhos têm duas cores, separadas por <strong>1 semitom</strong>:<br> – <strong><code>M</code> maiúsculo</strong> (<em>maior</em>) indica o intervalo mais amplo e claro; <strong><code>m</code> minúsculo</strong> (<em>menor</em>) fica 1 semitom mais estreito. Aqui, a diferença entre maiúscula e minúscula é decisiva!<br> – <strong>Brasileira:</strong> a letra vem depois do número (<code>3M</code> e <code>3m</code>, <code>5J</code>).<br> – <strong>Internacional:</strong> a letra vem antes (<code>M3</code> e <code>m3</code>, <code>P5</code>, de <em>perfect</em>).</li>
          <li><strong>4. Trítono (<code>TT</code>):</strong> divide a oitava exatamente ao meio, com <strong>6 semitons</strong>, bem entre <code>4J</code> e <code>5J</code> (quarta aumentada / quinta diminuta).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>Símbolos ativos:</strong> segundas: <code>${sym("m2")}</code> (1 st) e <code>${sym("M2")}</code> (2 st) · terças: <code>${sym("m3")}</code> (3 st) e <code>${sym("M3")}</code> (4 st)</div>
          <div><strong>Personalizar:</strong> alterne quando quiser entre <strong>Brasileira (5J / 3M / 3m)</strong> e <strong>Internacional (P5 / M3 / m3)</strong> em <strong>Ajustes → Notação musical → Nomes dos intervalos</strong>.</div>
        </div>
      </div>
    </details>
  `;
},
  ja: function getIntervalNamingGuideHTML_JA() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "使用中：P / G / k" : "使用中：P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">名前と記号</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>音程の記号の仕組み（文字＋数字）</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>音程の記号は、2つの情報をまとめたものです。<strong>数字</strong>（度数）は音階の音をいくつ数えるかを、<strong>前の文字</strong>は半音の数、つまり正確な広さを表します。</p>
        <ul class="k-physics-list">
          <li><strong>1. 数字（<code>1</code>〜<code>9</code>）は度数：</strong><code>1</code>＝1度（同じ音）、<code>2</code>＝2度、<code>3</code>＝3度、<code>4</code>＝4度、<code>5</code>＝5度、<code>6</code>＝6度、<code>7</code>＝7度、<code>8</code>＝8度（オクターブ）、<code>9</code>＝9度。</li>
          <li><strong>2. 完全音程（<code>P</code>）：</strong><code>P1</code>（完全1度）、<code>P4</code>（完全4度）、<code>P5</code>（完全5度）、<code>P8</code>（完全8度）には、澄んだ形が1つだけあります。開いた、安定した振動比で、長・短の区別はありません。</li>
          <li><strong>3. 長音程と短音程の組（<code>2</code>、<code>3</code>、<code>6</code>、<code>7</code>、<code>9</code>）：</strong>この5つの度数には、<strong>半音1つ分</strong>違う2つの種類があります。<br> – <strong>国際式（<code>P / M / m</code>）：</strong>大文字の<strong><code>M</code></strong>（<em>major</em>＝長）は、広くて明るいほう。小文字の<strong><code>m</code></strong>（<em>minor</em>＝短）は、半音1つ分狭いほうです（例：<code>M3</code>＝長3度、<code>m3</code>＝短3度）。大文字と小文字の違いが、とても大切です！<br> – <strong>ドイツ式（<code>P / G / k</code>）：</strong>大文字の<strong><code>G</code></strong>（<em>groß</em>＝長）と、小文字の<strong><code>k</code></strong>（<em>klein</em>＝短）で書きます（例：<code>G3</code>と<code>k3</code>）。</li>
          <li><strong>4. トライトーン（<code>TT</code>）：</strong>オクターブを<strong>半音6つ分</strong>ずつ、ちょうど半分に分けます。<code>P4</code>と<code>P5</code>の間にあります（増4度／減5度）。</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>今の記号：</strong>2度：<code>${sym("m2")}</code>（半音1つ）と<code>${sym("M2")}</code>（半音2つ）• 3度：<code>${sym("m3")}</code>（半音3つ）と<code>${sym("M3")}</code>（半音4つ）</div>
          <div><strong>切り替え：</strong><strong>国際式（P / M / m）</strong>と<strong>ドイツ式（P / G / k）</strong>は、<strong>設定 → 音楽の表記 → 音程の記号</strong>でいつでも切り替えられます。</div>
        </div>
      </div>
    </details>
  `;
},
  ko: function getIntervalNamingGuideHTML_KO() {
  const sym = k => (typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(k) : k);
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  const activeSchemeLabel = useGerman ? "지금: P / G / k" : "지금: P / M / m";
  return `
    <details class="knowledge-card k-accordion" id="intervalNamingGuideAccordion" open>
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">이름과 기호</span>
            <span class="k-ratio-chip">${activeSchemeLabel}</span>
          </div>
          <h4>음정 기호의 원리 (글자 + 숫자)</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <p>음정 기호는 두 가지 정보를 한데 모은 것이에요. <strong>숫자</strong>(도수)는 음이름을 몇 개 세는지를, <strong>앞의 글자</strong>는 반음이 몇 개인지, 곧 정확한 크기를 나타내요.</p>
        <ul class="k-physics-list">
          <li><strong>1. 숫자(<code>1</code>~<code>9</code>)는 도수:</strong> <code>1</code> = 1도(같은 음), <code>2</code> = 2도, <code>3</code> = 3도, <code>4</code> = 4도, <code>5</code> = 5도, <code>6</code> = 6도, <code>7</code> = 7도, <code>8</code> = 8도(옥타브), <code>9</code> = 9도.</li>
          <li><strong>2. 완전음정(<code>P</code>):</strong> <code>P1</code>(완전1도), <code>P4</code>(완전4도), <code>P5</code>(완전5도), <code>P8</code>(완전8도)에는 맑은 모양이 하나뿐이에요. 열려 있고 안정된 진동 비율이고, 장·단의 구별이 없어요.</li>
          <li><strong>3. 장음정과 단음정의 짝(<code>2</code>, <code>3</code>, <code>6</code>, <code>7</code>, <code>9</code>):</strong> 이 다섯 도수에는 <strong>반음 하나</strong> 차이인 두 종류가 있어요.<br> – <strong>국제식(<code>P / M / m</code>):</strong> 대문자 <strong><code>M</code></strong>(<em>major</em> = 장)은 더 넓고 밝은 쪽이에요. 소문자 <strong><code>m</code></strong>(<em>minor</em> = 단)은 반음 하나 좁은 쪽이에요(예: <code>M3</code> = 장3도, <code>m3</code> = 단3도). 대문자와 소문자의 차이가 아주 중요해요!<br> – <strong>독일식(<code>P / G / k</code>):</strong> 대문자 <strong><code>G</code></strong>(<em>groß</em> = 장)와 소문자 <strong><code>k</code></strong>(<em>klein</em> = 단)로 써요(예: <code>G3</code>과 <code>k3</code>).</li>
          <li><strong>4. 트라이톤(<code>TT</code>):</strong> 옥타브를 <strong>반음 6개</strong>씩 꼭 절반으로 나눠요. <code>P4</code>와 <code>P5</code> 사이에 있어요(증4도 / 감5도).</li>
        </ul>
        <div class="k-meta-box">
          <div><strong>지금 기호:</strong> 2도: <code>${sym("m2")}</code>(반음 1개)와 <code>${sym("M2")}</code>(반음 2개) • 3도: <code>${sym("m3")}</code>(반음 3개)와 <code>${sym("M3")}</code>(반음 4개)</div>
          <div><strong>바꾸기:</strong> <strong>국제식 (P / M / m)</strong>과 <strong>독일식 (P / G / k)</strong>은 <strong>설정 → 음악 표기법 → 음정 표기</strong>에서 언제든지 바꿀 수 있어요.</div>
        </div>
      </div>
    </details>
  `;
},
  hu: function getIntervalNamingGuideHTML_HU() {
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
});
